import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, TouchEvent as ReactTouchEvent } from 'react'
import {
  requestGyroPermission,
  resetGyroBaseline,
  useGyroscope,
} from '../hooks/useGyroscope'
import { getActiveCard, setActiveCard, useActiveCard } from '../stores/activeCard'
import { createSpring } from '../utils/svelteSpring'
import '../styles/poke'

export interface PokeHoloCardProps {
  /** Unique card key for activeCard tracking */
  uid: string
  id: string
  name: string
  number: string
  set: string
  types?: string | string[]
  subtypes?: string | string[]
  supertype?: string
  rarity: string
  img: string
  back?: string
  foil?: string
  mask?: string
  isTrainerGallery?: boolean
  showcase?: boolean
  /** Disable masks when toggled off in playground */
  useMask?: boolean
}

const DEFAULT_BACK = 'https://tcg.pokemon.com/assets/img/global/tcg-card-back-2x.jpg'

function clamp(v: number, min = 0, max = 100) {
  return Math.min(Math.max(v, min), max)
}

function round(v: number, precision = 3) {
  return parseFloat(v.toFixed(precision))
}

function adjust(
  value: number,
  fromMin: number,
  fromMax: number,
  toMin: number,
  toMax: number,
) {
  return round(toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin))
}

interface CardSprings {
  rotate: ReturnType<typeof createSpring<{ x: number; y: number }>>
  glare: ReturnType<typeof createSpring<{ x: number; y: number; o: number }>>
  background: ReturnType<typeof createSpring<{ x: number; y: number }>>
  rotateDelta: ReturnType<typeof createSpring<{ x: number; y: number }>>
  translate: ReturnType<typeof createSpring<{ x: number; y: number }>>
  scale: ReturnType<typeof createSpring<{ s: number }>>
}

/**
 * 1:1 React port of simeydotme/pokemon-cards-css `Card.svelte`.
 * Uses identical DOM structure, CSS class/data-attribute selectors,
 * Svelte spring physics, 360deg first-pop popover, 500ms delayed settle,
 * and automatic mobile gyroscope orientation.
 */
export function PokeHoloCard({
  uid,
  id,
  name,
  number,
  set,
  types = '',
  subtypes = 'basic',
  supertype = 'pokémon',
  rarity,
  img,
  back = DEFAULT_BACK,
  foil = '',
  mask = '',
  isTrainerGallery = false,
  showcase = false,
  useMask = true,
}: PokeHoloCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const springsRef = useRef<CardSprings | null>(null)
  const firstPopRef = useRef(true)
  const interactingRef = useRef(false)
  const interactEndTimerRef = useRef<number | null>(null)
  const repositionTimerRef = useRef<number | null>(null)
  const showcaseTimersRef = useRef<{ start?: number; end?: number; interval?: number }>({})
  const showcaseRunningRef = useRef(showcase)

  const [loading, setLoading] = useState(true)
  const [interacting, setInteracting] = useState(false)
  const activeCardId = useActiveCard()
  const active = activeCardId === uid

  // Deterministic per-card seed for cosmos background offset
  const cosmosBg = useMemo(() => {
    let hash = 0
    for (let i = 0; i < uid.length; i++) {
      hash = (hash * 31 + uid.charCodeAt(i)) >>> 0
    }
    const x = hash % 734
    const y = (hash * 17) % 1280
    return `${x}px ${y}px`
  }, [uid])

  // Create springs & subscribe to write CSS custom properties directly (0 React re-renders!)
  useEffect(() => {
    const interactCfg = { stiffness: 0.066, damping: 0.25 }
    const popoverCfg = { stiffness: 0.033, damping: 0.45 }
    const s: CardSprings = {
      rotate: createSpring({ x: 0, y: 0 }, interactCfg),
      glare: createSpring({ x: 50, y: 50, o: 0 }, interactCfg),
      background: createSpring({ x: 50, y: 50 }, interactCfg),
      rotateDelta: createSpring({ x: 0, y: 0 }, popoverCfg),
      translate: createSpring({ x: 0, y: 0 }, popoverCfg),
      scale: createSpring({ s: 1 }, popoverCfg),
    }
    springsRef.current = s

    const writeRotate = () => {
      const el = cardRef.current
      if (!el) return
      const r = s.rotate.get()
      const d = s.rotateDelta.get()
      el.style.setProperty('--rotate-x', `${(r.x + d.x).toFixed(3)}deg`)
      el.style.setProperty('--rotate-y', `${(r.y + d.y).toFixed(3)}deg`)
    }

    const writeGlare = () => {
      const el = cardRef.current
      if (!el) return
      const g = s.glare.get()
      const fromCenter = clamp(
        Math.sqrt((g.y - 50) * (g.y - 50) + (g.x - 50) * (g.x - 50)) / 50,
        0,
        1,
      )
      el.style.setProperty('--pointer-x', `${g.x.toFixed(2)}%`)
      el.style.setProperty('--pointer-y', `${g.y.toFixed(2)}%`)
      el.style.setProperty('--pointer-from-center', fromCenter.toFixed(4))
      el.style.setProperty('--pointer-from-top', (g.y / 100).toFixed(4))
      el.style.setProperty('--pointer-from-left', (g.x / 100).toFixed(4))
      el.style.setProperty('--card-opacity', clamp(g.o, 0, 1).toFixed(4))
    }

    const unsubs = [
      s.rotate.subscribe(writeRotate),
      s.rotateDelta.subscribe(writeRotate),
      s.glare.subscribe(writeGlare),
      s.background.subscribe((bg) => {
        const el = cardRef.current
        if (!el) return
        el.style.setProperty('--background-x', `${bg.x.toFixed(2)}%`)
        el.style.setProperty('--background-y', `${bg.y.toFixed(2)}%`)
      }),
      s.translate.subscribe((tr) => {
        const el = cardRef.current
        if (!el) return
        el.style.setProperty('--translate-x', `${tr.x.toFixed(2)}px`)
        el.style.setProperty('--translate-y', `${tr.y.toFixed(2)}px`)
      }),
      s.scale.subscribe(({ s: sc }) => {
        const el = cardRef.current
        if (!el) return
        el.style.setProperty('--card-scale', sc.toFixed(4))
      }),
    ]

    return () => {
      for (const u of unsubs) u()
      s.rotate.destroy()
      s.glare.destroy()
      s.background.destroy()
      s.rotateDelta.destroy()
      s.translate.destroy()
      s.scale.destroy()
      springsRef.current = null
    }
  }, [])

  const endShowcase = useCallback(() => {
    if (showcaseRunningRef.current) {
      const t = showcaseTimersRef.current
      if (t.start) window.clearTimeout(t.start)
      if (t.end) window.clearTimeout(t.end)
      if (t.interval) window.clearInterval(t.interval)
      showcaseRunningRef.current = false
    }
  }, [])

  const updateSprings = useCallback(
    (
      background: { x: number; y: number },
      rotate: { x: number; y: number },
      glare: { x: number; y: number; o: number },
    ) => {
      const s = springsRef.current
      if (!s) return
      const stiff = 0.066
      const damp = 0.25
      s.background.stiffness = stiff
      s.background.damping = damp
      s.rotate.stiffness = stiff
      s.rotate.damping = damp
      s.glare.stiffness = stiff
      s.glare.damping = damp

      s.background.set(background)
      s.rotate.set(rotate)
      s.glare.set(glare)
    },
    [],
  )

  const interactEnd = useCallback((delay = 500) => {
    if (interactEndTimerRef.current !== null) {
      window.clearTimeout(interactEndTimerRef.current)
    }
    interactEndTimerRef.current = window.setTimeout(() => {
      const s = springsRef.current
      if (!s) return
      const snapStiff = 0.01
      const snapDamp = 0.06
      interactingRef.current = false
      setInteracting(false)

      s.rotate.stiffness = snapStiff
      s.rotate.damping = snapDamp
      s.rotate.set({ x: 0, y: 0 }, { soft: 1 })

      s.glare.stiffness = snapStiff
      s.glare.damping = snapDamp
      s.glare.set({ x: 50, y: 50, o: 0 }, { soft: 1 })

      s.background.stiffness = snapStiff
      s.background.damping = snapDamp
      s.background.set({ x: 50, y: 50 }, { soft: 1 })
    }, delay)
  }, [])

  const setCenter = useCallback(() => {
    const el = cardRef.current
    const s = springsRef.current
    if (!el || !s) return
    const rect = el.getBoundingClientRect()
    const view = document.documentElement
    const delta = {
      x: round(view.clientWidth / 2 - rect.x - rect.width / 2),
      y: round(view.clientHeight / 2 - rect.y - rect.height / 2),
    }
    s.translate.set(delta)
  }, [])

  // Popover / Retreat synced with global activeCard store (exact Card.svelte behavior)
  useEffect(() => {
    const s = springsRef.current
    if (!s) return
    if (active) {
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      let delay = 100
      const scaleW = (window.innerWidth / rect.width) * 0.9
      const scaleH = (window.innerHeight / rect.height) * 0.9
      const scaleF = 1.75

      setCenter()
      if (firstPopRef.current) {
        delay = 1000
        s.rotateDelta.set({ x: 360, y: 0 })
      }
      firstPopRef.current = false
      s.scale.set({ s: Math.min(scaleW, scaleH, scaleF) })
      interactEnd(delay)
    } else {
      s.scale.set({ s: 1 }, { soft: true })
      s.translate.set({ x: 0, y: 0 }, { soft: true })
      s.rotateDelta.set({ x: 0, y: 0 }, { soft: true })
      interactEnd(100)
    }
  }, [active, setCenter, interactEnd])

  // Reposition active card on scroll
  useEffect(() => {
    if (!active) return
    const onScroll = () => {
      if (repositionTimerRef.current) window.clearTimeout(repositionTimerRef.current)
      repositionTimerRef.current = window.setTimeout(() => {
        if (getActiveCard() === uid) setCenter()
      }, 300)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (repositionTimerRef.current) window.clearTimeout(repositionTimerRef.current)
    }
  }, [active, uid, setCenter])

  // Showcase intro animation for Hero Pikachu
  useEffect(() => {
    if (!showcase) return
    const timers = showcaseTimersRef.current
    timers.start = window.setTimeout(() => {
      const s = springsRef.current
      if (!s || document.visibilityState !== 'visible') return
      interactingRef.current = true
      setInteracting(true)
      const stiff = 0.02
      const damp = 0.5
      let r = 0
      s.rotate.stiffness = stiff
      s.rotate.damping = damp
      s.glare.stiffness = stiff
      s.glare.damping = damp
      s.background.stiffness = stiff
      s.background.damping = damp

      timers.interval = window.setInterval(() => {
        r += 0.05
        s.rotate.set({ x: Math.sin(r) * 25, y: Math.cos(r) * 25 })
        s.glare.set({
          x: 55 + Math.sin(r) * 55,
          y: 55 + Math.cos(r) * 55,
          o: 0.8,
        })
        s.background.set({
          x: 20 + Math.sin(r) * 20,
          y: 20 + Math.cos(r) * 20,
        })
      }, 20)

      timers.end = window.setTimeout(() => {
        if (timers.interval) window.clearInterval(timers.interval)
        interactEnd(0)
      }, 4000)
    }, 1500)

    return () => endShowcase()
  }, [showcase, interactEnd, endShowcase])

  // Mobile gyroscope automatically drives the active card (exact Card.svelte orientate)
  useGyroscope(active, ({ x, y }) => {
    if (interactingRef.current) return
    const degX = x * 16
    const degY = y * 18
    updateSprings(
      {
        x: adjust(degX, -16, 16, 37, 63),
        y: adjust(degY, -18, 18, 33, 67),
      },
      {
        x: round(degX * -1),
        y: round(degY),
      },
      {
        x: adjust(degX, -16, 16, 0, 100),
        y: adjust(degY, -18, 18, 0, 100),
        o: 1,
      },
    )
  })

  const interactAt = useCallback(
    (clientX: number, clientY: number, target: HTMLElement) => {
      endShowcase()
      const currentActive = getActiveCard()
      if (currentActive && currentActive !== uid) {
        interactingRef.current = false
        setInteracting(false)
        return
      }

      if (interactEndTimerRef.current !== null) {
        window.clearTimeout(interactEndTimerRef.current)
        interactEndTimerRef.current = null
      }

      if (!interactingRef.current) {
        interactingRef.current = true
        setInteracting(true)
      }

      const rect = target.getBoundingClientRect()
      const absolute = {
        x: clientX - rect.left,
        y: clientY - rect.top,
      }
      const percent = {
        x: clamp(round((100 / rect.width) * absolute.x)),
        y: clamp(round((100 / rect.height) * absolute.y)),
      }
      const center = {
        x: percent.x - 50,
        y: percent.y - 50,
      }

      updateSprings(
        {
          x: adjust(percent.x, 0, 100, 37, 63),
          y: adjust(percent.y, 0, 100, 33, 67),
        },
        {
          x: round(-(center.x / 3.5)),
          y: round(center.y / 3.5),
        },
        {
          x: round(percent.x),
          y: round(percent.y),
          o: 1,
        },
      )
    },
    [uid, endShowcase, updateSprings],
  )

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLButtonElement>) => {
      interactAt(e.clientX, e.clientY, e.currentTarget)
    },
    [interactAt],
  )

  const handleTouchMove = useCallback(
    (e: ReactTouchEvent<HTMLButtonElement>) => {
      if (e.touches.length > 0) {
        interactAt(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget)
      }
    },
    [interactAt],
  )

  const handleActivate = useCallback(() => {
    endShowcase()
    if (getActiveCard() === uid) {
      setActiveCard(null)
    } else {
      void requestGyroPermission()
      resetGyroBaseline()
      setActiveCard(uid)
    }
  }, [uid, endShowcase])

  const handleBlur = useCallback(() => {
    if (getActiveCard() === uid) {
      interactEnd()
      setActiveCard(null)
    }
  }, [uid, interactEnd])

  const typesStr = Array.isArray(types) ? types.join(' ').toLowerCase() : types.toLowerCase()
  const subtypesStr = Array.isArray(subtypes)
    ? subtypes.join(' ').toLowerCase()
    : subtypes.toLowerCase()
  const rarityStr = rarity.toLowerCase()
  const supertypeStr = supertype.toLowerCase()
  const numberStr = number.toLowerCase()
  const hasMask = Boolean(useMask && mask)
  const isTG =
    isTrainerGallery ||
    !!numberStr.match(/^[tg]g/i) ||
    id === 'swshp-SWSH076' ||
    id === 'swshp-SWSH077'

  const frontStyle: Record<string, string> = {
    '--cosmosbg': cosmosBg,
    ...(hasMask ? { '--mask': `url("${mask}")` } : {}),
    ...(useMask && foil ? { '--foil': `url("${foil}")` } : {}),
  }

  return (
    <div
      ref={cardRef}
      className={`card ${typesStr} interactive ${active ? 'active' : ''} ${interacting ? 'interacting' : ''} ${loading ? 'loading' : ''} ${hasMask ? 'masked' : ''}`}
      data-number={numberStr}
      data-set={set.toLowerCase()}
      data-subtypes={subtypesStr}
      data-supertype={supertypeStr}
      data-rarity={rarityStr}
      data-trainer-gallery={isTG ? 'true' : 'false'}
    >
      <div className="card__translater">
        <button
          type="button"
          className="card__rotator"
          onClick={handleActivate}
          onPointerMove={handlePointerMove}
          onTouchMove={handleTouchMove}
          onPointerLeave={() => interactEnd(500)}
          onBlur={handleBlur}
          aria-label={`Expand the Pokémon Card: ${name}`}
          tabIndex={0}
        >
          <img
            className="card__back"
            src={back}
            alt="The back of a Pokémon Card"
            loading="lazy"
            width={660}
            height={921}
          />
          <div className="card__front" style={frontStyle}>
            <img
              src={img}
              alt={`Front design of the ${name} Pokémon Card`}
              onLoad={() => setLoading(false)}
              loading="lazy"
              decoding="async"
              width={660}
              height={921}
            />
            <div className="card__shine" />
            <div className="card__glare" />
          </div>
        </button>
      </div>
    </div>
  )
}

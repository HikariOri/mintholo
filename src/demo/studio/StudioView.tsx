import { Check, Copy, Layers, Maximize2, Minimize2, RotateCcw, Search, Upload, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { DragEvent as ReactDragEvent, PointerEvent as ReactPointerEvent } from 'react'
import { PokeHoloCard } from '../../holo'
import {
  ALL_POKE_CARDS,
  POKE_CARD_BACK_URL,
  POKE_SECTIONS,
  POKE_SHOWCASE_CARD,
} from '../data/pokeCards'
import type { PokeCardItem } from '../data/pokeCards'
import { useI18n } from '../i18n/useI18n'
import {
  STUDIO_RARITIES,
  STUDIO_SPECIMEN_IDS,
  STUDIO_TEXTURES,
} from './rarityCatalog'
import type { StudioRaritySpec, StudioTab } from './rarityCatalog'
import './studio.css'

export interface StudioViewProps {
  activeTab: StudioTab
  cardId?: string
  onChangeTab: (tab: StudioTab) => void
  onSelectCard: (cardId: string) => void
  onSendToDissector: (cardId: string) => void
}

function copyToClipboard(text: string, onCopied: () => void) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(onCopied)
      .catch(() => {
        fallbackCopy(text, onCopied)
      })
  } else {
    fallbackCopy(text, onCopied)
  }
}

function fallbackCopy(text: string, onCopied: () => void) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try {
    document.execCommand('copy')
  } catch {
    // ignore
  }
  document.body.removeChild(ta)
  onCopied()
}

function TriptychStrip({
  img,
  maskUrl,
  foilUrl,
  labels,
}: {
  img: string
  maskUrl?: string
  foilUrl?: string
  labels: { art: string; mask: string; foil: string; fallback: string; open: string }
}) {
  const items = [
    { label: labels.art, url: img },
    { label: labels.mask, url: maskUrl },
    { label: labels.foil, url: foilUrl },
  ]
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {items.map((item) => (
        <div
          key={item.label}
          className="overflow-hidden rounded-md border border-[#2a2d34] bg-[#14161a]"
        >
          <div className="mh-checker flex aspect-[63/88] items-center justify-center overflow-hidden">
            {item.url ? (
              <img
                src={item.url}
                alt={item.label}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="px-2 text-center text-[11px] text-[#7e8490]">
                {labels.fallback}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-[#2a2d34] px-2 py-1.5 text-[11px] text-[#b9bec8]">
            <span className="truncate">{item.label}</span>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[#d8c39e] hover:underline"
              >
                {labels.open}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function StudioView({
  activeTab,
  cardId,
  onChangeTab,
  onSelectCard,
  onSendToDissector,
}: StudioViewProps) {
  const { locale, t } = useI18n()
  const st = t.studio

  const setActiveTab = onChangeTab

  // ==================== TAB 1: 3D LAYER DISSECTOR ====================
  const dissectorCard = useMemo<PokeCardItem>(() => {
    if (cardId) {
      const found = ALL_POKE_CARDS.find((c) => c.id === cardId)
      if (found) return found
    }
    return POKE_SHOWCASE_CARD
  }, [cardId])

  const setDissectorCard = useCallback(
    (card: PokeCardItem) => {
      onSelectCard(card.id)
    },
    [onSelectCard],
  )
  const [explodePx, setExplodePx] = useState(0)
  const [orbit, setOrbit] = useState({ y: -34, x: 16 })
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [isDraggingStage, setIsDraggingStage] = useState(false)
  const [isStageExpanded, setIsStageExpanded] = useState(false)
  const [layers, setLayers] = useState({
    art: true,
    mask: true,
    foil: true,
    shine: true,
    glare: true,
  })
  const [isoPointer, setIsoPointer] = useState({ x: 55, y: 38 })
  const isoViewportRef = useRef<HTMLDivElement | null>(null)
  const explodeAnimRef = useRef<number | null>(null)
  const dragRef = useRef<{
    active: boolean
    mode: 'orbit' | 'pan'
    sx: number
    sy: number
    oy: number
    ox: number
    px: number
    py: number
  }>({
    active: false,
    mode: 'orbit',
    sx: 0,
    sy: 0,
    oy: -34,
    ox: 16,
    px: 0,
    py: 0,
  })

  const specimens = useMemo(
    () =>
      STUDIO_SPECIMEN_IDS.map((id) => ALL_POKE_CARDS.find((c) => c.id === id)).filter(
        (c): c is PokeCardItem => Boolean(c),
      ),
    [],
  )

  const animateExplodeTo = useCallback((targetPx: number) => {
    if (explodeAnimRef.current !== null) {
      window.cancelAnimationFrame(explodeAnimRef.current)
      explodeAnimRef.current = null
    }
    const duration = 340
    const startTime = performance.now()
    let startVal: number | null = null

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setExplodePx((prev) => {
        if (startVal === null) startVal = prev
        return Math.round(startVal + (targetPx - startVal) * eased)
      })
      if (progress < 1) {
        explodeAnimRef.current = window.requestAnimationFrame(step)
      } else {
        explodeAnimRef.current = null
      }
    }
    explodeAnimRef.current = window.requestAnimationFrame(step)
  }, [])

  useEffect(() => {
    return () => {
      if (explodeAnimRef.current !== null) {
        window.cancelAnimationFrame(explodeAnimRef.current)
      }
    }
  }, [])

  // Smooth wheel zoom when cursor is over the exploded 3D stage
  useEffect(() => {
    const el = isoViewportRef.current
    if (!el || explodePx <= 0) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const factor = e.deltaY < 0 ? 1.08 : 0.92
      setZoom((prev) => Math.max(0.55, Math.min(1.85, Number((prev * factor).toFixed(3)))))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [explodePx])

  const resetIsoCamera = useCallback(() => {
    setOrbit({ y: -34, x: 16 })
    setPan({ x: 0, y: 0 })
    setZoom(1)
  }, [])

  const handleIsoPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (explodePx === 0) return
      const isPan = e.button === 1 || e.button === 2 || e.shiftKey
      dragRef.current = {
        active: true,
        mode: isPan ? 'pan' : 'orbit',
        sx: e.clientX,
        sy: e.clientY,
        oy: orbit.y,
        ox: orbit.x,
        px: pan.x,
        py: pan.y,
      }
      setIsDraggingStage(true)
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    [explodePx, orbit.x, orbit.y, pan.x, pan.y],
  )

  const handleIsoPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (explodePx === 0) return
      const rect = e.currentTarget.getBoundingClientRect()
      const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
      const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
      setIsoPointer({ x: px, y: py })

      if (!dragRef.current.active) return
      const dx = e.clientX - dragRef.current.sx
      const dy = e.clientY - dragRef.current.sy

      if (dragRef.current.mode === 'pan') {
        setPan({
          x: Math.max(-220, Math.min(220, dragRef.current.px + dx)),
          y: Math.max(-180, Math.min(180, dragRef.current.py + dy)),
        })
      } else {
        // Free 360deg horizontal orbit + wide ±80deg vertical pitch
        const nextY = dragRef.current.oy + dx * 0.55
        const nextX = Math.max(-80, Math.min(80, dragRef.current.ox - dy * 0.45))
        setOrbit({ x: nextX, y: nextY })
      }
    },
    [explodePx],
  )

  const handleIsoPointerUp = useCallback(() => {
    dragRef.current.active = false
    setIsDraggingStage(false)
  }, [])

  // ==================== TAB 2: 22 RARITIES WORKBENCH ====================
  const [wbFilter, setWbFilter] = useState('')
  const [selectedRarityIdx, setSelectedRarityIdx] = useState(2)
  const [wbUseMask, setWbUseMask] = useState(true)
  const [copiedCss, setCopiedCss] = useState(false)

  const filteredRarities = useMemo(() => {
    const q = wbFilter.trim().toLowerCase()
    return STUDIO_RARITIES.map((spec, idx) => ({ spec, idx })).filter(({ spec }) => {
      if (!q) return true
      return (spec.nameZh + spec.nameEn + spec.nameJa + spec.file + spec.rarity)
        .toLowerCase()
        .includes(q)
    })
  }, [wbFilter])

  const activeRarity: StudioRaritySpec = STUDIO_RARITIES[selectedRarityIdx] ?? STUDIO_RARITIES[0]
  const raritySampleCard = useMemo(
    () =>
      ALL_POKE_CARDS.find((c) => c.id === activeRarity.sampleId) ??
      ALL_POKE_CARDS.find(
        (c) => c.resolvedRarity.toLowerCase() === activeRarity.rarity.toLowerCase(),
      ) ??
      POKE_SHOWCASE_CARD,
    [activeRarity],
  )

  const getRarityName = (r: StudioRaritySpec) =>
    locale === 'zh' ? r.nameZh : locale === 'ja' ? r.nameJa : r.nameEn
  const getRaritySummary = (r: StudioRaritySpec) =>
    locale === 'zh' ? r.summaryZh : locale === 'ja' ? r.summaryJa : r.summaryEn

  // ==================== TAB 3: CUSTOM IMPORT SANDBOX ====================
  const [sbRarityIdx, setSbRarityIdx] = useState(2)
  const [sbSubtypes, setSbSubtypes] = useState('basic')
  const [sbDragOver, setSbDragOver] = useState<'art' | 'mask' | 'foil' | null>(null)
  const [copiedJson, setCopiedJson] = useState(false)
  const [sbState, setSbState] = useState({
    isCustomArt: false,
    artUrl: POKE_SHOWCASE_CARD.images.large,
    maskUrl: POKE_SHOWCASE_CARD.maskUrl ?? '',
    foilUrl: POKE_SHOWCASE_CARD.foilTextureUrl ?? '',
    artName: 'pikachu-demo.png',
    maskName: 'default-mask.webp',
    foilName: 'default-foil.webp',
  })

  const applySandboxFile = useCallback((file: File | undefined, kind: 'art' | 'mask' | 'foil') => {
    if (!file || !file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setSbState((prev) => {
      if (kind === 'art') {
        if (!prev.isCustomArt) {
          return {
            isCustomArt: true,
            artUrl: url,
            artName: file.name,
            maskUrl: '',
            maskName: '',
            foilUrl: '',
            foilName: '',
          }
        }
        return { ...prev, artUrl: url, artName: file.name }
      }
      if (kind === 'mask') return { ...prev, maskUrl: url, maskName: file.name }
      return { ...prev, foilUrl: url, foilName: file.name }
    })
  }, [])

  const handleSandboxDrop = useCallback(
    (e: ReactDragEvent<HTMLLabelElement>, kind: 'art' | 'mask' | 'foil') => {
      e.preventDefault()
      setSbDragOver(null)
      applySandboxFile(e.dataTransfer?.files?.[0], kind)
    },
    [applySandboxFile],
  )

  const sbRarity = STUDIO_RARITIES[sbRarityIdx] ?? STUDIO_RARITIES[2]
  const sbSupertype = sbSubtypes === 'supporter' ? 'trainer' : 'pokémon'
  const sbJsonText = useMemo(
    () =>
      JSON.stringify(
        {
          schemaVersion: '1.0',
          id: 'custom-card-001',
          name: 'My Custom Card',
          rarity: sbRarity.rarity,
          supertype: sbSupertype,
          subtypes: sbSubtypes.split(' '),
          isTrainerGallery: sbRarity.tg,
          assets: {
            frontImage: sbState.artName,
            alphaMask: sbState.maskUrl ? sbState.maskName : null,
            foilTexture: sbState.foilUrl ? sbState.foilName : null,
          },
          fallbackMode: sbState.maskUrl ? 'masked-pro' : 'unmasked-auto-fallback',
        },
        null,
        2,
      ),
    [sbRarity, sbSupertype, sbSubtypes, sbState],
  )

  // ==================== TAB 4: 91 CARDS & TEXTURES ====================
  const [matSearch, setMatSearch] = useState('')
  const [matSection, setMatSection] = useState('all')
  const [lightboxCard, setLightboxCard] = useState<PokeCardItem | null>(null)

  useEffect(() => {
    if (!lightboxCard && !isStageExpanded) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxCard) setLightboxCard(null)
        else if (isStageExpanded) setIsStageExpanded(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxCard, isStageExpanded])

  const matrixCards = useMemo(() => {
    const q = matSearch.trim().toLowerCase()
    return ALL_POKE_CARDS.filter((c) => {
      if (matSection !== 'all' && c.sectionId !== matSection) return false
      if (q && !(c.name + c.id + c.resolvedRarity + c.set + c.sectionId).toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [matSearch, matSection])

  const sendToDissector = (card: PokeCardItem) => {
    onSendToDissector(card.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const exploded = explodePx > 0
  const isCommonDissector = dissectorCard.sectionId === 'common'

  // Smooth continuous interpolation between flat card (0px) and exploded 3D stack (24px+)
  const explodeT = Math.min(1, explodePx / 24)
  const explodeEase = explodeT * explodeT * (3 - 2 * explodeT)
  const flatCardOpacity = Math.max(0, 1 - explodePx / 16)
  const stackOpacity = Math.min(1, explodePx / 14)
  const labelOpacity = Math.max(0, Math.min(1, (explodePx - 12) / 14))
  const effOrbitX = orbit.x * explodeEase
  const effOrbitY = orbit.y * explodeEase
  const effPanX = pan.x * explodeEase
  const effPanY = pan.y * explodeEase
  const effZoom = 1 + (zoom - 1) * explodeEase

  return (
    <div className="space-y-8">
      {/* Studio Sub-Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2d34] pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#f3efe6]">{st.title}</h1>
          <p className="mt-1 text-sm text-[#8f95a0]">{st.subtitle}</p>
        </div>

        <div role="tablist" aria-label="Optical Studio Views" className="flex flex-wrap gap-1.5">
          {(
            [
              ['dissector', st.tabs.dissector],
              ['workbench', st.tabs.workbench],
              ['sandbox', st.tabs.sandbox],
              ['matrix', st.tabs.matrix],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                activeTab === id
                  ? 'border-[#d8c39e] bg-[#d8c39e]/14 text-[#f3efe6]'
                  : 'border-[#2a2d34] bg-[#17191d] text-[#9ca3af] hover:border-[#3d424d] hover:text-[#f3efe6]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ==================== TAB 1: 3D LAYER DISSECTOR ==================== */}
      {activeTab === 'dissector' && (
        <div className="space-y-5">
          {/* Specimen quick-switcher */}
          <div className="flex flex-wrap gap-1.5">
            {specimens.map((c) => {
              const active = dissectorCard.id === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setDissectorCard(c)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition ${
                    active
                      ? 'border-[#d8c39e] bg-[#d8c39e]/14 text-[#f3efe6]'
                      : 'border-[#2a2d34] bg-[#17191d] text-[#9ca3af] hover:border-[#3d424d] hover:text-[#f3efe6]'
                  }`}
                >
                  {c.name} ({c.resolvedRarity})
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Backdrop when 3D Viewer is expanded fullscreen */}
            {isStageExpanded && (
              <div
                aria-hidden="true"
                onClick={() => setIsStageExpanded(false)}
                className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
              />
            )}

            {/* Left Stage (supports seamless fullscreen expand) */}
            <section
              className={`mh-lighttable flex flex-col justify-between rounded-xl border border-[#2a2d34] bg-[#16181c] ${
                isStageExpanded
                  ? 'fixed inset-4 z-50 overflow-hidden shadow-2xl sm:inset-6'
                  : 'relative lg:col-span-7'
              }`}
            >
              {/* Top Hint & Expand Bar — isolated above 3D viewport so zoomed cards never cover text */}
              <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[#2a2d34]/80 bg-[#16181c]/90 px-4 py-2.5 backdrop-blur-sm">
                <p className="text-xs text-[#8f95a0]">
                  {exploded ? st.dissector.hintExploded : st.dissector.hintFlat}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (!isStageExpanded && !exploded) {
                      resetIsoCamera()
                      animateExplodeTo(48)
                    }
                    setIsStageExpanded((prev) => !prev)
                  }}
                  title={isStageExpanded ? 'Exit Fullscreen (Esc)' : 'Expand 3D Viewer'}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#2a2d34] bg-[#111214]/90 px-2.5 py-1 text-[11px] text-[#b9bec8] transition hover:border-[#d8c39e]/70 hover:text-[#f3efe6]"
                >
                  {isStageExpanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                  <span>{isStageExpanded ? 'Esc' : 'Expand'}</span>
                </button>
              </div>

              <div
                ref={isoViewportRef}
                className={`studio-iso-viewport ${exploded ? 'is-exploded overflow-hidden' : ''} ${
                  isStageExpanded ? 'is-fullscreen' : ''
                }`}
                onPointerDown={handleIsoPointerDown}
                onPointerMove={handleIsoPointerMove}
                onPointerUp={handleIsoPointerUp}
                onPointerCancel={handleIsoPointerUp}
                onDoubleClick={() => {
                  if (exploded) resetIsoCamera()
                }}
                onContextMenu={(e) => {
                  if (exploded) e.preventDefault()
                }}
              >
                {/* Flat Interactive Card — stays mounted & smoothly cross-fades out over 0..16px */}
                <div
                  className="studio-stage-host studio-flat-host w-[250px] transition-opacity duration-150"
                  style={{
                    opacity: flatCardOpacity,
                    pointerEvents: exploded ? 'none' : 'auto',
                  }}
                  data-hide-art={layers.art ? 'false' : 'true'}
                  data-hide-shine={layers.shine ? 'false' : 'true'}
                  data-hide-glare={layers.glare ? 'false' : 'true'}
                >
                  <PokeHoloCard
                    key={`${dissectorCard.id}-${layers.mask}-${layers.foil}`}
                    uid={`studio-dissector-${dissectorCard.id}`}
                    id={dissectorCard.id}
                    name={dissectorCard.name}
                    number={dissectorCard.number}
                    set={dissectorCard.set}
                    types={dissectorCard.types}
                    subtypes={dissectorCard.subtypes}
                    supertype={dissectorCard.supertype}
                    rarity={isCommonDissector ? 'Common' : dissectorCard.resolvedRarity}
                    img={dissectorCard.images.large}
                    back={POKE_CARD_BACK_URL}
                    foil={layers.foil && !isCommonDissector ? (dissectorCard.foilTextureUrl ?? '') : ''}
                    mask={layers.mask && !isCommonDissector ? (dissectorCard.maskUrl ?? '') : ''}
                    useMask={layers.mask}
                  />
                </div>

                {/* 5-Plane 3D Exploded Stack — never set opacity/will-change:opacity here or preserve-3d flattens! */}
                <div
                  className={`studio-iso-stack ${isDraggingStage ? 'is-dragging' : ''}`}
                  style={
                    {
                      visibility: exploded ? 'visible' : 'hidden',
                      transform: `translate3d(${effPanX.toFixed(1)}px, ${effPanY.toFixed(1)}px, 0) scale(${effZoom.toFixed(3)}) rotateX(${effOrbitX.toFixed(1)}deg) rotateY(${effOrbitY.toFixed(1)}deg)`,
                      '--iso-px': `${isoPointer.x.toFixed(1)}%`,
                      '--iso-py': `${isoPointer.y.toFixed(1)}%`,
                    } as React.CSSProperties
                  }
                >
                  <div
                    className={`studio-iso-plane ${!layers.art ? 'is-hidden' : ''}`}
                    style={{
                      transform: `translateZ(${-explodePx * 2}px)`,
                      opacity: layers.art ? stackOpacity : undefined,
                    }}
                  >
                    <div className="studio-iso-plane-inner">
                      <img src={dissectorCard.images.large} alt={dissectorCard.name} />
                    </div>
                    <div className="studio-iso-label" style={{ opacity: labelOpacity }}>
                      <span className="font-semibold text-[#d8c39e]">L0</span> {st.dissector.l0}
                    </div>
                  </div>

                  <div
                    className={`studio-iso-plane ${!layers.mask ? 'is-hidden' : ''}`}
                    style={{
                      transform: `translateZ(${-explodePx}px)`,
                      opacity: layers.mask ? stackOpacity : undefined,
                    }}
                  >
                    <div className="studio-iso-plane-inner mh-checker">
                      {dissectorCard.maskUrl ? (
                        <img src={dissectorCard.maskUrl} alt="Alpha Mask" />
                      ) : (
                        <span className="px-3 text-center text-xs text-[#7e8490]">
                          {st.dissector.noMask}
                        </span>
                      )}
                    </div>
                    <div className="studio-iso-label" style={{ opacity: labelOpacity }}>
                      <span className="font-semibold text-[#d8c39e]">L1</span> {st.dissector.l1}
                    </div>
                  </div>

                  <div
                    className={`studio-iso-plane ${!layers.foil ? 'is-hidden' : ''}`}
                    style={{
                      transform: 'translateZ(0px)',
                      opacity: layers.foil ? stackOpacity : undefined,
                    }}
                  >
                    <div className="studio-iso-plane-inner mh-checker">
                      {dissectorCard.foilTextureUrl ? (
                        <img src={dissectorCard.foilTextureUrl} alt="Foil Texture" />
                      ) : (
                        <span className="px-3 text-center text-xs text-[#7e8490]">
                          {st.dissector.noFoil}
                        </span>
                      )}
                    </div>
                    <div className="studio-iso-label" style={{ opacity: labelOpacity }}>
                      <span className="font-semibold text-[#d8c39e]">L2</span> {st.dissector.l2}
                    </div>
                  </div>

                  <div
                    className={`studio-iso-plane ${!layers.shine ? 'is-hidden' : ''}`}
                    style={{
                      transform: `translateZ(${explodePx}px)`,
                      opacity: layers.shine ? stackOpacity : undefined,
                    }}
                  >
                    <div className="studio-iso-plane-inner">
                      <div
                        className="studio-iso-shine"
                        style={
                          dissectorCard.maskUrl && layers.mask
                            ? {
                                WebkitMaskImage: `url("${dissectorCard.maskUrl}")`,
                                maskImage: `url("${dissectorCard.maskUrl}")`,
                                WebkitMaskSize: 'cover',
                                maskSize: 'cover',
                              }
                            : undefined
                        }
                      />
                    </div>
                    <div className="studio-iso-label" style={{ opacity: labelOpacity }}>
                      <span className="font-semibold text-[#d8c39e]">L3</span> {st.dissector.l3}
                    </div>
                  </div>

                  <div
                    className={`studio-iso-plane ${!layers.glare ? 'is-hidden' : ''}`}
                    style={{
                      transform: `translateZ(${explodePx * 2}px)`,
                      opacity: layers.glare ? stackOpacity : undefined,
                    }}
                  >
                    <div className="studio-iso-plane-inner">
                      <div className="studio-iso-glare" />
                    </div>
                    <div className="studio-iso-label" style={{ opacity: labelOpacity }}>
                      <span className="font-semibold text-[#d8c39e]">L4</span> {st.dissector.l4}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Camera Presets, Spacing & Zoom Bar — isolated below 3D viewport */}
              <div
                className={`relative z-20 flex w-full flex-wrap items-center justify-between gap-2 border-t border-[#2a2d34]/80 bg-[#16181c]/90 px-4 py-2.5 text-[11px] backdrop-blur-sm transition-opacity duration-200 ${
                  exploded || isStageExpanded ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      ['Iso', -34, 16],
                      ['Side', -74, 6],
                      ['Front', 0, 0],
                      ['Back', 180, 10],
                    ] as const
                  ).map(([name, oy, ox]) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setOrbit({ y: oy, x: ox })
                        setPan({ x: 0, y: 0 })
                      }}
                      className="rounded border border-[#2a2d34] bg-[#111214]/90 px-2 py-0.5 text-[#b9bec8] transition hover:border-[#d8c39e]/70 hover:text-[#f3efe6]"
                    >
                      {name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetIsoCamera}
                    className="inline-flex items-center gap-1 rounded border border-[#2a2d34] bg-[#111214]/90 px-2 py-0.5 text-[#d8c39e] transition hover:border-[#d8c39e]"
                  >
                    <RotateCcw size={10} />
                    <span>Reset</span>
                  </button>
                </div>

                {isStageExpanded && (
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1">
                      {(
                        [
                          ['art', 'L0', st.dissector.l0],
                          ['mask', 'L1', st.dissector.l1],
                          ['foil', 'L2', st.dissector.l2],
                          ['shine', 'L3', st.dissector.l3],
                          ['glare', 'L4', st.dissector.l4],
                        ] as const
                      ).map(([key, code, title]) => {
                        const on = layers[key]
                        return (
                          <button
                            key={key}
                            type="button"
                            title={title}
                            onClick={() =>
                              setLayers((prev) => ({ ...prev, [key]: !prev[key] }))
                            }
                            className={`rounded border px-2 py-0.5 font-mono transition ${
                              on
                                ? 'border-[#d8c39e]/80 bg-[#d8c39e]/16 text-[#f3efe6]'
                                : 'border-[#2a2d34] bg-[#111214]/80 text-[#666c78] line-through hover:text-[#b9bec8]'
                            }`}
                          >
                            {code}
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[#8f95a0]">{st.dissector.spacingLabel}</span>
                      <input
                        type="range"
                        min={0}
                        max={72}
                        step={1}
                        value={explodePx}
                        onChange={(e) => {
                          if (explodeAnimRef.current !== null) {
                            window.cancelAnimationFrame(explodeAnimRef.current)
                            explodeAnimRef.current = null
                          }
                          setExplodePx(Number(e.target.value))
                        }}
                        className="mh-slider w-28"
                      />
                      <span className="w-8 font-mono text-[#d8c39e]">{explodePx}px</span>
                    </div>
                  </div>
                )}

                <span className="font-mono text-[#7e8490]">
                  {Math.round(zoom * 100)}% · Shift/Right-Drag Pan · Wheel Zoom
                </span>
              </div>
            </section>

            {/* Right Controls */}
            <aside className="space-y-4 rounded-xl border border-[#2a2d34] bg-[#17191d] p-5 lg:col-span-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-[#f3efe6]">
                    {dissectorCard.name}{' '}
                    <span className="font-mono text-xs font-normal text-[#d8c39e]">
                      {dissectorCard.resolvedRarity}
                    </span>
                  </h2>
                  <p className="mt-1 font-mono text-[11px] text-[#7e8490]">
                    {dissectorCard.id} | set={dissectorCard.set} | subtypes=
                    {(dissectorCard.subtypes ?? []).join(', ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (exploded) {
                      animateExplodeTo(0)
                    } else {
                      resetIsoCamera()
                      animateExplodeTo(46)
                    }
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#d8c39e] bg-[#d8c39e]/14 px-3 py-1.5 text-xs font-medium text-[#f3efe6] transition hover:bg-[#d8c39e]/22"
                >
                  <Layers size={13} />
                  <span>{exploded ? st.dissector.collapseBtn : st.dissector.explodeBtn}</span>
                </button>
              </div>

              <div className="border-t border-[#2a2d34] pt-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-[#b9bec8]">{st.dissector.spacingLabel}</span>
                  <span className="font-mono text-[#d8c39e]">
                    {exploded ? `${explodePx}px` : '0px'}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={56}
                  step={1}
                  value={explodePx}
                  onChange={(e) => {
                    if (explodeAnimRef.current !== null) {
                      window.cancelAnimationFrame(explodeAnimRef.current)
                      explodeAnimRef.current = null
                    }
                    setExplodePx(Number(e.target.value))
                  }}
                  className="mh-slider"
                />
              </div>

              <div className="space-y-1.5">
                {(
                  [
                    ['art', `L0 · ${st.dissector.l0}`, '<img>'],
                    ['mask', `L1 · ${st.dissector.l1}`, '--mask'],
                    ['foil', `L2 · ${st.dissector.l2}`, '--foil'],
                    ['shine', `L3 · ${st.dissector.l3}`, 'color-dodge'],
                    ['glare', `L4 · ${st.dissector.l4}`, 'overlay'],
                  ] as const
                ).map(([key, label, tag]) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center justify-between rounded-md border border-[#2a2d34] bg-[#14161a] px-3 py-2 text-xs hover:border-[#3d424d]"
                  >
                    <span className="flex items-center gap-2 text-[#f3efe6]">
                      <input
                        type="checkbox"
                        checked={layers[key]}
                        onChange={(e) =>
                          setLayers((prev) => ({ ...prev, [key]: e.target.checked }))
                        }
                        className="h-3.5 w-3.5 accent-[#d8c39e]"
                      />
                      <span>{label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#7e8490]">{tag}</span>
                  </label>
                ))}
              </div>

              <div className="border-t border-[#2a2d34] pt-4">
                <div className="mb-2 text-[11px] text-[#7e8490]">{st.dissector.triptychTitle}</div>
                <TriptychStrip
                  img={dissectorCard.images.large}
                  maskUrl={dissectorCard.maskUrl}
                  foilUrl={dissectorCard.foilTextureUrl}
                  labels={st.triptych}
                />
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: 22 RARITIES WORKBENCH ==================== */}
      {activeTab === 'workbench' && (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <aside className="overflow-hidden rounded-xl border border-[#2a2d34] bg-[#17191d] lg:sticky lg:top-[68px] lg:col-span-4 lg:max-h-[calc(100vh-110px)] lg:flex lg:flex-col">
            <div className="border-b border-[#2a2d34] p-3">
              <div className="relative">
                <Search
                  size={13}
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7e8490]"
                />
                <input
                  type="text"
                  value={wbFilter}
                  onChange={(e) => setWbFilter(e.target.value)}
                  placeholder={st.workbench.searchPlaceholder}
                  className="w-full rounded-md border border-[#2a2d34] bg-[#111214] py-1.5 pl-8 pr-3 text-xs text-[#f3efe6] placeholder-[#686e7a] outline-none focus:border-[#d8c39e]"
                />
              </div>
            </div>
            <div className="max-h-[420px] space-y-0.5 overflow-y-auto p-2 lg:max-h-none">
              {filteredRarities.map(({ spec, idx }) => (
                <button
                  key={spec.file}
                  type="button"
                  onClick={() => setSelectedRarityIdx(idx)}
                  className={`flex w-full flex-col rounded-md border px-3 py-2 text-left transition ${
                    idx === selectedRarityIdx
                      ? 'border-[#d8c39e] bg-[#202329]'
                      : 'border-transparent hover:bg-[#1c1f25]'
                  }`}
                >
                  <span className="text-xs font-medium text-[#f3efe6]">{getRarityName(spec)}</span>
                  <span className="font-mono text-[11px] text-[#7e8490]">{spec.file}</span>
                </button>
              ))}
            </div>
          </aside>

          <section className="space-y-5 rounded-xl border border-[#2a2d34] bg-[#17191d] p-5 lg:col-span-8">
            <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-12">
              <div className="mh-lighttable flex flex-col items-center gap-3 rounded-lg border border-[#2a2d34] bg-[#14161a] p-4 sm:col-span-5">
                <div className="studio-stage-host w-[195px]">
                  <PokeHoloCard
                    key={`wb-${activeRarity.file}-${wbUseMask}`}
                    uid={`studio-wb-${activeRarity.file}`}
                    id={raritySampleCard.id}
                    name={raritySampleCard.name}
                    number={raritySampleCard.number}
                    set={raritySampleCard.set}
                    types={raritySampleCard.types}
                    subtypes={activeRarity.subtypes.split(' ')}
                    supertype={activeRarity.supertype}
                    rarity={activeRarity.rarity}
                    isTrainerGallery={activeRarity.tg}
                    img={raritySampleCard.images.large}
                    back={POKE_CARD_BACK_URL}
                    foil={wbUseMask ? (raritySampleCard.foilTextureUrl ?? '') : ''}
                    mask={wbUseMask ? (raritySampleCard.maskUrl ?? '') : ''}
                    useMask={wbUseMask}
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-[11px] text-[#b9bec8]">
                  <input
                    type="checkbox"
                    checked={wbUseMask}
                    onChange={(e) => setWbUseMask(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#d8c39e]"
                  />
                  <span>{st.workbench.useMaskLabel}</span>
                </label>
              </div>

              <div className="space-y-4 sm:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-[#f3efe6]">
                      {getRarityName(activeRarity)}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#8f95a0]">
                      {getRaritySummary(activeRarity)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => sendToDissector(raritySampleCard)}
                    className="rounded-md border border-[#d8c39e] bg-[#d8c39e]/14 px-3 py-1.5 text-xs text-[#f3efe6] hover:bg-[#d8c39e]/22"
                  >
                    {st.workbench.sendToDissector}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-md border border-[#2a2d34] bg-[#14161a] p-3">
                    <div className="text-[11px] text-[#7e8490]">{st.workbench.selectorLabel}</div>
                    <div className="mt-1 font-mono text-xs text-[#d8c39e]">
                      {activeRarity.file} · &quot;{activeRarity.rarity.toLowerCase()}&quot;
                    </div>
                  </div>
                  <div className="rounded-md border border-[#2a2d34] bg-[#14161a] p-3">
                    <div className="text-[11px] text-[#7e8490]">{st.workbench.blendLabel}</div>
                    <div className="mt-1 font-mono text-xs text-[#f3efe6]">
                      {activeRarity.blendModes.join(', ') || 'overlay'}
                    </div>
                  </div>
                  <div className="rounded-md border border-[#2a2d34] bg-[#14161a] p-3">
                    <div className="text-[11px] text-[#7e8490]">{st.workbench.texturesLabel}</div>
                    <div className="mt-1 font-mono text-xs text-[#f3efe6]">
                      {activeRarity.textures.join(', ') || 'CSS gradients'}
                    </div>
                  </div>
                  <div className="rounded-md border border-[#2a2d34] bg-[#14161a] p-3">
                    <div className="text-[11px] text-[#7e8490]">{st.workbench.importReqLabel}</div>
                    <div className="mt-1 font-mono text-xs text-[#f3efe6]">
                      Art* · Mask({activeRarity.needsMask ? '✓' : '—'}) · Foil(
                      {activeRarity.needsFoil ? '✓' : '—'})
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs text-[#7e8490]">
                  src/holo/styles/poke/{activeRarity.file}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(activeRarity.rawCss, () => {
                      setCopiedCss(true)
                      setTimeout(() => setCopiedCss(false), 1400)
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#2a2d34] bg-[#1e2127] px-2.5 py-1 text-xs text-[#f3efe6] hover:border-[#d8c39e]"
                >
                  {copiedCss ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedCss ? st.copied : st.workbench.copyCss}</span>
                </button>
              </div>
              <pre className="max-h-[340px] overflow-auto rounded-lg border border-[#2a2d34] bg-[#0d0e11] p-4 font-mono text-xs leading-relaxed text-[#d8dee9]">
                {activeRarity.rawCss}
              </pre>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 3: CUSTOM IMPORT SANDBOX ==================== */}
      {activeTab === 'sandbox' && (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="mh-lighttable flex min-h-[520px] flex-col items-center justify-center rounded-xl border border-[#2a2d34] bg-[#16181c] p-6 lg:col-span-6">
            <div className="studio-stage-host w-[285px]">
              <PokeHoloCard
                key={`sb-${sbRarity.file}-${sbSubtypes}-${sbState.artUrl}-${sbState.maskUrl}-${sbState.foilUrl}`}
                uid="studio-sandbox-card"
                id="custom-card-001"
                name="Custom Card"
                number={sbRarity.tg ? 'TG01' : '001'}
                set="custom"
                types={['lightning']}
                subtypes={sbSubtypes.split(' ')}
                supertype={sbSupertype}
                rarity={sbRarity.rarity}
                isTrainerGallery={sbRarity.tg}
                img={sbState.artUrl}
                back={POKE_CARD_BACK_URL}
                foil={sbState.foilUrl}
                mask={sbState.maskUrl}
                useMask={Boolean(sbState.maskUrl)}
              />
            </div>
            <p className="mt-5 max-w-sm text-center text-xs text-[#7e8490]">{st.sandbox.stageHint}</p>
          </section>

          <aside className="space-y-4 rounded-xl border border-[#2a2d34] bg-[#17191d] p-5 lg:col-span-6">
            <div>
              <h2 className="text-base font-semibold text-[#f3efe6]">{st.sandbox.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#8f95a0]">{st.sandbox.desc}</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  ['art', st.sandbox.dropArt, sbState.artName || st.sandbox.dropHint],
                  ['mask', st.sandbox.dropMask, sbState.maskName || st.sandbox.optionalMask],
                  ['foil', st.sandbox.dropFoil, sbState.foilName || st.sandbox.optionalFoil],
                ] as const
              ).map(([kind, title, sub]) => (
                <label
                  key={kind}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setSbDragOver(kind)
                  }}
                  onDragLeave={() => setSbDragOver(null)}
                  onDrop={(e) => handleSandboxDrop(e, kind)}
                  className={`flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-dashed p-3.5 text-center transition ${
                    sbDragOver === kind
                      ? 'border-[#d8c39e] bg-[#d8c39e]/14'
                      : 'border-[#3d424d] bg-[#14161a] hover:border-[#d8c39e]'
                  }`}
                >
                  <Upload size={14} className="text-[#d8c39e]" />
                  <span className="text-xs font-medium text-[#f3efe6]">{title}</span>
                  <span className="max-w-full truncate text-[11px] text-[#7e8490]">{sub}</span>
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => applySandboxFile(e.target.files?.[0], kind)}
                  />
                </label>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setSbState((prev) => ({
                    ...prev,
                    maskUrl: '',
                    maskName: '',
                    foilUrl: '',
                    foilName: '',
                  }))
                }
                className="rounded-md border border-[#2a2d34] bg-[#1e2127] px-3 py-1.5 text-xs text-[#b9bec8] hover:border-[#d8c39e] hover:text-[#f3efe6]"
              >
                {st.sandbox.clearMask}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSbState({
                    isCustomArt: false,
                    artUrl: POKE_SHOWCASE_CARD.images.large,
                    maskUrl: POKE_SHOWCASE_CARD.maskUrl ?? '',
                    foilUrl: POKE_SHOWCASE_CARD.foilTextureUrl ?? '',
                    artName: 'pikachu-demo.png',
                    maskName: 'default-mask.webp',
                    foilName: 'default-foil.webp',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2a2d34] bg-[#1e2127] px-3 py-1.5 text-xs text-[#b9bec8] hover:border-[#d8c39e] hover:text-[#f3efe6]"
              >
                <RotateCcw size={12} />
                <span>{st.sandbox.resetDemo}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs">
                <span className="text-[#7e8490]">{st.sandbox.rarityLabel}</span>
                <select
                  value={sbRarityIdx}
                  onChange={(e) => setSbRarityIdx(Number(e.target.value))}
                  className="rounded-md border border-[#2a2d34] bg-[#111214] px-2.5 py-1.5 text-xs text-[#f3efe6] outline-none focus:border-[#d8c39e]"
                >
                  {STUDIO_RARITIES.map((r, idx) => (
                    <option key={r.file} value={idx}>
                      {getRarityName(r)} ({r.rarity})
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span className="text-[#7e8490]">{st.sandbox.frameLabel}</span>
                <select
                  value={sbSubtypes}
                  onChange={(e) => setSbSubtypes(e.target.value)}
                  className="rounded-md border border-[#2a2d34] bg-[#111214] px-2.5 py-1.5 text-xs text-[#f3efe6] outline-none focus:border-[#d8c39e]"
                >
                  <option value="basic">Basic</option>
                  <option value="stage 1">Stage 1 / 2</option>
                  <option value="supporter">Trainer / Supporter</option>
                  <option value="basic v">V (Full Art)</option>
                  <option value="vmax">VMAX (Full Art)</option>
                  <option value="vstar">VSTAR (Full Art)</option>
                </select>
              </label>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[11px] text-[#7e8490]">{st.sandbox.schemaLabel}</span>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(sbJsonText, () => {
                      setCopiedJson(true)
                      setTimeout(() => setCopiedJson(false), 1400)
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#d8c39e] bg-[#d8c39e]/14 px-2.5 py-1 text-xs text-[#f3efe6]"
                >
                  {copiedJson ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedJson ? st.copied : st.sandbox.copyJson}</span>
                </button>
              </div>
              <pre className="max-h-[240px] overflow-auto rounded-lg border border-[#2a2d34] bg-[#0d0e11] p-3.5 font-mono text-xs text-[#d8dee9]">
                {sbJsonText}
              </pre>
            </div>
          </aside>
        </div>
      )}

      {/* ==================== TAB 4: 91 CARDS & TEXTURES ==================== */}
      {activeTab === 'matrix' && (
        <div className="space-y-8">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-[#f3efe6]">{st.matrix.texturesTitle}</h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {STUDIO_TEXTURES.map((tex) => (
                <div
                  key={tex.filename}
                  className="overflow-hidden rounded-lg border border-[#2a2d34] bg-[#17191d]"
                >
                  <div className="mh-checker flex h-20 items-center justify-center overflow-hidden">
                    <img
                      src={tex.url}
                      alt={tex.filename}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-t border-[#2a2d34] p-2">
                    <div className="truncate font-mono text-[10.5px] text-[#f3efe6]" title={tex.filename}>
                      {tex.filename}
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-[#7e8490]">
                      {locale === 'zh' ? tex.purposeZh : locale === 'ja' ? tex.purposeJa : tex.purposeEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-[#f3efe6]">
                {st.matrix.cardsTitle} ({matrixCards.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={matSearch}
                  onChange={(e) => setMatSearch(e.target.value)}
                  placeholder={st.matrix.searchPlaceholder}
                  className="w-60 rounded-md border border-[#2a2d34] bg-[#17191d] px-3 py-1.5 text-xs text-[#f3efe6] placeholder-[#686e7a] outline-none focus:border-[#d8c39e]"
                />
                <select
                  value={matSection}
                  onChange={(e) => setMatSection(e.target.value)}
                  className="rounded-md border border-[#2a2d34] bg-[#17191d] px-3 py-1.5 text-xs text-[#f3efe6] outline-none focus:border-[#d8c39e]"
                >
                  <option value="all">{st.matrix.allSections}</option>
                  {POKE_SECTIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t.poke.sections[s.id].title} ({s.cards.length})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#2a2d34] bg-[#17191d]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#2a2d34] bg-[#14161a] text-[11px] text-[#7e8490]">
                    <th className="px-3 py-2.5 font-medium">{st.matrix.colArt}</th>
                    <th className="px-3 py-2.5 font-medium">{st.matrix.colName}</th>
                    <th className="px-3 py-2.5 font-medium">{st.matrix.colSection}</th>
                    <th className="px-3 py-2.5 font-medium">{st.matrix.colRarity}</th>
                    <th className="px-3 py-2.5 font-medium">{st.matrix.colAssets}</th>
                    <th className="px-3 py-2.5 font-medium">{st.matrix.colAction}</th>
                  </tr>
                </thead>
                <tbody>
                  {matrixCards.map((c) => (
                    <tr
                      key={`${c.sectionId}-${c.id}`}
                      className="border-b border-[#22252c] hover:bg-white/[0.02]"
                    >
                      <td className="px-3 py-2">
                        <img
                          src={c.images.small}
                          alt={c.name}
                          loading="lazy"
                          className="h-11 w-8 rounded-[3px] bg-[#111] object-cover"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <div className="font-medium text-[#f3efe6]">{c.name}</div>
                        <div className="font-mono text-[11px] text-[#7e8490]">{c.id}</div>
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px] text-[#b9bec8]">
                        {c.sectionId}
                      </td>
                      <td className="px-3 py-2 font-mono text-[11px] text-[#d8c39e]">
                        {c.resolvedRarity}
                      </td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => setLightboxCard(c)}
                          className="rounded border border-[#2a2d34] bg-[#1e2127] px-2.5 py-1 text-[11px] text-[#b9bec8] hover:border-[#d8c39e] hover:text-[#f3efe6]"
                        >
                          {st.matrix.previewTriptych}
                        </button>
                      </td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          onClick={() => sendToDissector(c)}
                          className="rounded border border-[#d8c39e]/70 bg-[#d8c39e]/12 px-2.5 py-1 text-[11px] text-[#f3efe6] hover:bg-[#d8c39e]/22"
                        >
                          {st.matrix.dissectBtn}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tri-Image Lightbox Modal */}
      {lightboxCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setLightboxCard(null)}
        >
          <div
            className="w-full max-w-3xl space-y-4 rounded-xl border border-[#3d424d] bg-[#17191d] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-[#f3efe6]">
                {lightboxCard.name}{' '}
                <span className="font-mono text-xs font-normal text-[#d8c39e]">
                  ({lightboxCard.id}) · {lightboxCard.resolvedRarity}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCard(null)}
                className="inline-flex items-center gap-1 rounded-md border border-[#2a2d34] px-2.5 py-1 text-xs text-[#b9bec8] hover:text-[#f3efe6]"
              >
                <X size={13} />
                <span>Esc</span>
              </button>
            </div>
            <TriptychStrip
              img={lightboxCard.images.large}
              maskUrl={lightboxCard.maskUrl}
              foilUrl={lightboxCard.foilTextureUrl}
              labels={st.triptych}
            />
          </div>
        </div>
      )}
    </div>
  )
}

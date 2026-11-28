import { useMotionValue, useSpring } from 'motion/react'
import { useCallback, useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react'
import type { SpringConfig } from '../types'
import { useGyroscope } from './useGyroscope'

export interface UseCardTiltOptions {
  maxTilt: number
  scaleOnHover: number
  spring: SpringConfig
  active: boolean
  gyroscope: boolean
  disabled: boolean
}

const DEFAULT_SPRING: SpringConfig = {
  stiffness: 120,
  damping: 20,
  mass: 1,
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function adjust(
  value: number,
  fromMin: number,
  fromMax: number,
  toMin: number,
  toMax: number,
) {
  return toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin)
}

/**
 * Zero-re-render 60fps spring physics hook aligned with pokemon-cards-css.
 * Pointer/gyroscope coordinates flow:
 *   Input -> MotionValue -> useSpring -> Direct CSS custom property mutations.
 * Rotation uses pokemon-cards-css convention:
 *   --rotate-x drives rotateY (negative on right -> pushes pressed side inward)
 *   --rotate-y drives rotateX (positive on bottom -> pushes pressed side inward)
 */
export function useCardTilt(
  cardRef: RefObject<HTMLDivElement | null>,
  options: UseCardTiltOptions,
) {
  const {
    maxTilt,
    scaleOnHover,
    spring = DEFAULT_SPRING,
    active,
    gyroscope,
    disabled,
  } = options

  const reducedMotionRef = useRef(false)
  const pointerActiveRef = useRef(false)
  const leaveTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      reducedMotionRef.current = mq.matches
      if (cardRef.current) {
        cardRef.current.dataset.reducedMotion = mq.matches ? 'true' : 'false'
      }
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [cardRef])

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current)
      }
    }
  }, [])

  // Raw target motion values
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawPointerX = useMotionValue(50)
  const rawPointerY = useMotionValue(50)
  const rawBgX = useMotionValue(50)
  const rawBgY = useMotionValue(50)
  const rawOpacity = useMotionValue(active ? 0.85 : 0)
  const rawScale = useMotionValue(1)

  const springConfig = {
    stiffness: spring.stiffness,
    damping: spring.damping,
    mass: spring.mass ?? 1,
  }

  // Spring-interpolated motion values
  const rotateX = useSpring(rawRotateX, springConfig)
  const rotateY = useSpring(rawRotateY, springConfig)
  const pointerX = useSpring(rawPointerX, springConfig)
  const pointerY = useSpring(rawPointerY, springConfig)
  const bgX = useSpring(rawBgX, springConfig)
  const bgY = useSpring(rawBgY, springConfig)
  const opacity = useSpring(rawOpacity, { stiffness: 110, damping: 22 })
  const scale = useSpring(rawScale, { stiffness: 160, damping: 24 })

  // Keep active focused card gently illuminated even before pointer movement
  useEffect(() => {
    if (!pointerActiveRef.current) {
      rawOpacity.set(active ? 0.75 : 0)
    }
  }, [active, rawOpacity])

  // Subscribe once and write directly to CSS custom properties
  useEffect(() => {
    const writePointerDerived = () => {
      const el = cardRef.current
      if (!el) return
      const px = pointerX.get()
      const py = pointerY.get()
      const dx = (px - 50) / 50
      const dy = (py - 50) / 50
      const fromCenter = clamp(Math.hypot(dx, dy), 0, 1)
      el.style.setProperty('--pointer-x', `${px.toFixed(2)}%`)
      el.style.setProperty('--pointer-y', `${py.toFixed(2)}%`)
      el.style.setProperty('--pointer-from-center', fromCenter.toFixed(4))
      el.style.setProperty('--pointer-from-left', (px / 100).toFixed(4))
      el.style.setProperty('--pointer-from-top', (py / 100).toFixed(4))
    }

    const unsubs = [
      rotateX.on('change', (v) => {
        cardRef.current?.style.setProperty('--rotate-x', `${v.toFixed(3)}deg`)
      }),
      rotateY.on('change', (v) => {
        cardRef.current?.style.setProperty('--rotate-y', `${v.toFixed(3)}deg`)
      }),
      pointerX.on('change', writePointerDerived),
      pointerY.on('change', writePointerDerived),
      bgX.on('change', (v) => {
        const val = `${v.toFixed(2)}%`
        cardRef.current?.style.setProperty('--bg-x', val)
        cardRef.current?.style.setProperty('--background-x', val)
      }),
      bgY.on('change', (v) => {
        const val = `${v.toFixed(2)}%`
        cardRef.current?.style.setProperty('--bg-y', val)
        cardRef.current?.style.setProperty('--background-y', val)
      }),
      opacity.on('change', (v) => {
        cardRef.current?.style.setProperty('--card-opacity', clamp(v, 0, 1).toFixed(4))
      }),
      scale.on('change', (v) => {
        cardRef.current?.style.setProperty('--card-scale', v.toFixed(4))
      }),
    ]

    return () => {
      for (const unsub of unsubs) unsub()
    }
  }, [cardRef, rotateX, rotateY, pointerX, pointerY, bgX, bgY, opacity, scale])

  const applyPercent = useCallback(
    (percentX: number, percentY: number, lift: boolean) => {
      if (disabled || reducedMotionRef.current) return
      const px = clamp(percentX, 0, 100)
      const py = clamp(percentY, 0, 100)

      const centerX = (px - 50) / 50 // [-1, 1]
      const centerY = (py - 50) / 50 // [-1, 1]

      // Exact pokemon-cards-css tactile press-inward rotation:
      // rotateY(var(--rotate-x)) rotateX(var(--rotate-y))
      rawRotateX.set(-centerX * maxTilt)
      rawRotateY.set(centerY * maxTilt)

      rawPointerX.set(px)
      rawPointerY.set(py)

      // Exact pokemon-cards-css parallax range: X in [37, 63], Y in [33, 67]
      rawBgX.set(adjust(px, 0, 100, 37, 63))
      rawBgY.set(adjust(py, 0, 100, 33, 67))

      rawOpacity.set(1)
      rawScale.set(lift && !active ? scaleOnHover : 1)
    },
    [
      disabled,
      maxTilt,
      active,
      scaleOnHover,
      rawRotateX,
      rawRotateY,
      rawPointerX,
      rawPointerY,
      rawBgX,
      rawBgY,
      rawOpacity,
      rawScale,
    ],
  )

  const settleToRest = useCallback(() => {
    pointerActiveRef.current = false
    if (cardRef.current) {
      cardRef.current.dataset.interacting = 'false'
    }
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawPointerX.set(50)
    rawPointerY.set(50)
    rawBgX.set(50)
    rawBgY.set(50)
    rawOpacity.set(active ? 0.7 : 0)
    rawScale.set(1)
  }, [
    cardRef,
    active,
    rawRotateX,
    rawRotateY,
    rawPointerX,
    rawPointerY,
    rawBgX,
    rawBgY,
    rawOpacity,
    rawScale,
  ])

  const cancelLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
  }, [])

  const handlePointerEnter = useCallback(() => {
    if (disabled || reducedMotionRef.current) return
    cancelLeaveTimer()
    pointerActiveRef.current = true
    if (cardRef.current) {
      cardRef.current.dataset.interacting = 'true'
    }
  }, [cardRef, disabled, cancelLeaveTimer])

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled || reducedMotionRef.current) return
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      cancelLeaveTimer()
      pointerActiveRef.current = true
      el.dataset.interacting = 'true'

      const px = ((e.clientX - rect.left) / rect.width) * 100
      const py = ((e.clientY - rect.top) / rect.height) * 100
      applyPercent(px, py, e.pointerType !== 'touch')
    },
    [cardRef, disabled, cancelLeaveTimer, applyPercent],
  )

  const handlePointerLeave = useCallback(() => {
    cancelLeaveTimer()
    // Gentle 380ms settle delay like pokemon-cards-css (feels tactile, not twitchy)
    leaveTimerRef.current = window.setTimeout(() => {
      settleToRest()
      leaveTimerRef.current = null
    }, active ? 250 : 380)
  }, [cancelLeaveTimer, settleToRest, active])

  // Mobile gyroscope feed (auto-enabled on active showcase cards or global toggle)
  const gyro = useGyroscope((gyroscope || active) && !disabled, ({ x, y }) => {
    if (pointerActiveRef.current) return
    if (cardRef.current) {
      cardRef.current.dataset.interacting = 'true'
    }
    const px = adjust(x, -1, 1, 0, 100)
    const py = adjust(y, -1, 1, 0, 100)
    applyPercent(px, py, false)
  })

  return {
    handlers: {
      onPointerEnter: handlePointerEnter,
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
      onPointerCancel: handlePointerLeave,
    },
    reset: settleToRest,
    gyro,
  }
}

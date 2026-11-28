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
  stiffness: 180,
  damping: 22,
  mass: 0.8,
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

/**
 * Zero-re-render 60fps spring physics hook for 3D holographic cards.
 * Pointer/gyroscope coordinates flow:
 *   Input -> MotionValue -> useSpring -> Direct CSS custom property mutations.
 * React never re-renders during pointer movement.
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
  const interactingRef = useRef(false)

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

  // Raw target motion values
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawPointerX = useMotionValue(50)
  const rawPointerY = useMotionValue(50)
  const rawBgX = useMotionValue(50)
  const rawBgY = useMotionValue(50)
  const rawOpacity = useMotionValue(active ? 0.65 : 0)
  const rawScale = useMotionValue(1)

  const springConfig = {
    stiffness: spring.stiffness,
    damping: spring.damping,
    mass: spring.mass ?? 0.8,
  }

  // Spring-interpolated motion values
  const rotateX = useSpring(rawRotateX, springConfig)
  const rotateY = useSpring(rawRotateY, springConfig)
  const pointerX = useSpring(rawPointerX, springConfig)
  const pointerY = useSpring(rawPointerY, springConfig)
  const bgX = useSpring(rawBgX, springConfig)
  const bgY = useSpring(rawBgY, springConfig)
  const opacity = useSpring(rawOpacity, { stiffness: 220, damping: 28 })
  const scale = useSpring(rawScale, { stiffness: 260, damping: 24 })

  // Sync active resting state without re-render churn
  useEffect(() => {
    if (!interactingRef.current) {
      rawOpacity.set(active ? 0.55 : 0)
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
        cardRef.current?.style.setProperty('--bg-x', `${v.toFixed(2)}%`)
      }),
      bgY.on('change', (v) => {
        cardRef.current?.style.setProperty('--bg-y', `${v.toFixed(2)}%`)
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

  const applyNormalized = useCallback(
    (nx: number, ny: number, lift: boolean) => {
      if (disabled || reducedMotionRef.current) return
      const cx = clamp(nx, 0, 1)
      const cy = clamp(ny, 0, 1)

      // Offset from center in [-1, 1]
      const dx = (cx - 0.5) * 2
      const dy = (cy - 0.5) * 2

      // Tilt card toward cursor naturally (top edge tilts back, right edge tilts right)
      rawRotateX.set(-dy * maxTilt)
      rawRotateY.set(dx * maxTilt)

      rawPointerX.set(cx * 100)
      rawPointerY.set(cy * 100)

      // Parallax background coordinates shifted subtly in a narrower central band
      rawBgX.set(35 + cx * 30)
      rawBgY.set(35 + cy * 30)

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

  const reset = useCallback(() => {
    interactingRef.current = false
    if (cardRef.current) {
      cardRef.current.dataset.interacting = 'false'
    }
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawPointerX.set(50)
    rawPointerY.set(50)
    rawBgX.set(50)
    rawBgY.set(50)
    rawOpacity.set(active ? 0.55 : 0)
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

  const handlePointerEnter = useCallback(() => {
    if (disabled || reducedMotionRef.current) return
    interactingRef.current = true
    if (cardRef.current) {
      cardRef.current.dataset.interacting = 'true'
    }
  }, [cardRef, disabled])

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (disabled || reducedMotionRef.current) return
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      interactingRef.current = true
      el.dataset.interacting = 'true'

      const nx = (e.clientX - rect.left) / rect.width
      const ny = (e.clientY - rect.top) / rect.height
      applyNormalized(nx, ny, true)
    },
    [cardRef, disabled, applyNormalized],
  )

  const handlePointerLeave = useCallback(() => {
    reset()
  }, [reset])

  // Mobile gyroscope feed when enabled and not currently dragging with pointer
  const gyro = useGyroscope(gyroscope && !disabled, ({ x, y }) => {
    if (interactingRef.current) return
    if (cardRef.current) {
      cardRef.current.dataset.interacting = 'true'
    }
    applyNormalized(0.5 + x * 0.5, 0.5 + y * 0.5, false)
  })

  return {
    handlers: {
      onPointerEnter: handlePointerEnter,
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
      onPointerCancel: handlePointerLeave,
    },
    reset,
    gyro,
  }
}

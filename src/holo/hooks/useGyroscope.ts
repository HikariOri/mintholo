import { useCallback, useEffect, useRef, useState } from 'react'

export type GyroStatus = 'unsupported' | 'prompt' | 'granted' | 'denied'

export interface GyroReading {
  /** Normalized horizontal tilt in [-1, 1] */
  x: number
  /** Normalized vertical tilt in [-1, 1] */
  y: number
}

interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function getInitialStatus(): GyroStatus {
  if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
    return 'unsupported'
  }
  const EventCtor = window.DeviceOrientationEvent as unknown as DeviceOrientationEventiOS
  if (typeof EventCtor?.requestPermission === 'function') {
    return 'prompt'
  }
  return 'granted'
}

/**
 * Listens to mobile DeviceOrientationEvent and maps beta/gamma tilt to [-1, 1].
 * Automatically calibrates a resting baseline when enabled so holding the phone
 * at a natural viewing angle centers the card.
 */
export function useGyroscope(
  enabled: boolean,
  onTilt?: (reading: GyroReading) => void,
) {
  const [status, setStatus] = useState<GyroStatus>(getInitialStatus)
  const baselineRef = useRef<{ beta: number; gamma: number } | null>(null)
  const onTiltRef = useRef(onTilt)
  useEffect(() => {
    onTiltRef.current = onTilt
  }, [onTilt])

  const requestPermission = useCallback(async (): Promise<GyroStatus> => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setStatus('unsupported')
      return 'unsupported'
    }
    const EventCtor = window.DeviceOrientationEvent as unknown as DeviceOrientationEventiOS
    if (typeof EventCtor?.requestPermission === 'function') {
      try {
        const result = await EventCtor.requestPermission()
        const next: GyroStatus = result === 'granted' ? 'granted' : 'denied'
        setStatus(next)
        return next
      } catch {
        setStatus('denied')
        return 'denied'
      }
    }
    setStatus('granted')
    return 'granted'
  }, [])

  const recalibrate = useCallback(() => {
    baselineRef.current = null
  }, [])

  useEffect(() => {
    if (!enabled || status !== 'granted') {
      baselineRef.current = null
      return
    }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null) return

      if (!baselineRef.current) {
        baselineRef.current = { beta: event.beta, gamma: event.gamma }
      }

      const deltaGamma = event.gamma - baselineRef.current.gamma
      const deltaBeta = event.beta - baselineRef.current.beta

      // Map +/- 25 degrees of wrist tilt to full [-1, 1] range
      const x = clamp(deltaGamma / 25, -1, 1)
      const y = clamp(deltaBeta / 25, -1, 1)

      onTiltRef.current?.({ x, y })
    }

    window.addEventListener('deviceorientation', handleOrientation, { passive: true })
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [enabled, status])

  return { status, requestPermission, recalibrate }
}

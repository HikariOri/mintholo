import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'

export type GyroStatus = 'unsupported' | 'prompt' | 'granted' | 'denied'

export interface GyroReading {
  /** Normalized horizontal tilt in [-1, 1] (gamma) */
  x: number
  /** Normalized vertical tilt in [-1, 1] (beta) */
  y: number
}

interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

// ============================================================================
// Global Singleton Orientation Store
// Ensures iOS permission grants & baseline calibration sync across ALL cards
// ============================================================================

let globalStatus: GyroStatus = (() => {
  if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
    return 'unsupported'
  }
  const EventCtor = window.DeviceOrientationEvent as unknown as DeviceOrientationEventiOS
  if (typeof EventCtor?.requestPermission === 'function') {
    return 'prompt'
  }
  return 'granted'
})()

const statusListeners = new Set<() => void>()
const readingListeners = new Set<(reading: GyroReading) => void>()

let baseOrientation: { beta: number; gamma: number } | null = null
let windowListenerAttached = false

function notifyStatus() {
  for (const fn of statusListeners) fn()
}

function handleWindowOrientation(event: DeviceOrientationEvent) {
  if (event.beta === null || event.gamma === null) return

  if (!baseOrientation) {
    baseOrientation = { beta: event.beta, gamma: event.gamma }
  }

  const deltaGamma = event.gamma - baseOrientation.gamma
  const deltaBeta = event.beta - baseOrientation.beta

  // Match pokemon-cards-css limits: gamma ±16deg, beta ±18deg
  const reading: GyroReading = {
    x: clamp(deltaGamma / 16, -1, 1),
    y: clamp(deltaBeta / 18, -1, 1),
  }

  for (const fn of readingListeners) {
    fn(reading)
  }
}

function syncWindowListener() {
  if (typeof window === 'undefined') return
  const shouldAttach = globalStatus === 'granted' && readingListeners.size > 0
  if (shouldAttach && !windowListenerAttached) {
    window.addEventListener('deviceorientation', handleWindowOrientation, true)
    windowListenerAttached = true
  } else if (!shouldAttach && windowListenerAttached) {
    window.removeEventListener('deviceorientation', handleWindowOrientation, true)
    windowListenerAttached = false
    baseOrientation = null
  }
}

export function resetGyroBaseline() {
  baseOrientation = null
}

export async function requestGyroPermission(): Promise<GyroStatus> {
  if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
    globalStatus = 'unsupported'
    notifyStatus()
    return globalStatus
  }

  const EventCtor = window.DeviceOrientationEvent as unknown as DeviceOrientationEventiOS
  if (typeof EventCtor?.requestPermission === 'function') {
    try {
      const result = await EventCtor.requestPermission()
      globalStatus = result === 'granted' ? 'granted' : 'denied'
    } catch {
      globalStatus = 'denied'
    }
  } else {
    globalStatus = 'granted'
  }

  notifyStatus()
  syncWindowListener()
  return globalStatus
}

function subscribeStatus(listener: () => void) {
  statusListeners.add(listener)
  return () => {
    statusListeners.delete(listener)
  }
}

function getStatusSnapshot(): GyroStatus {
  return globalStatus
}

/**
 * Subscribes to the global mobile DeviceOrientation store.
 * Synchronizes iOS permission state and resting baseline across all HoloCards.
 */
export function useGyroscope(
  enabled: boolean,
  onTilt?: (reading: GyroReading) => void,
) {
  const status = useSyncExternalStore<GyroStatus>(
    subscribeStatus,
    getStatusSnapshot,
    () => 'unsupported',
  )
  const onTiltRef = useRef(onTilt)
  useEffect(() => {
    onTiltRef.current = onTilt
  }, [onTilt])

  useEffect(() => {
    if (!enabled || status !== 'granted') return

    const listener = (reading: GyroReading) => {
      onTiltRef.current?.(reading)
    }

    readingListeners.add(listener)
    syncWindowListener()

    return () => {
      readingListeners.delete(listener)
      syncWindowListener()
    }
  }, [enabled, status])

  const requestPermission = useCallback(() => requestGyroPermission(), [])
  const recalibrate = useCallback(() => resetGyroBaseline(), [])

  return { status, requestPermission, recalibrate }
}

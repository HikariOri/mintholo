import type { HoloPreset, SpringConfig } from '../../holo'

export interface PlaygroundSettings {
  presetOverride: HoloPreset | 'default'
  spring: SpringConfig
  maxTilt: number
  shineIntensity: number
  useMask: boolean
  gyroscope: boolean
}

export const DEFAULT_PLAYGROUND_SETTINGS: PlaygroundSettings = {
  presetOverride: 'default',
  spring: { stiffness: 120, damping: 20, mass: 1 },
  maxTilt: 14,
  shineIntensity: 1,
  useMask: true,
  gyroscope: false,
}

import type { HoloPreset, SpringConfig } from '../../holo'

export interface PlaygroundSettings {
  presetOverride: HoloPreset | 'default'
  spring: SpringConfig
  maxTilt: number
  shineIntensity: number
  glare: boolean
  useMask: boolean
  gyroscope: boolean
}

export const DEFAULT_PLAYGROUND_SETTINGS: PlaygroundSettings = {
  presetOverride: 'default',
  spring: { stiffness: 120, damping: 20, mass: 1 },
  maxTilt: 16,
  shineIntensity: 1,
  glare: true,
  useMask: true,
  gyroscope: false,
}

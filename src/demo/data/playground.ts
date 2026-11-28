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
  spring: { stiffness: 180, damping: 22, mass: 0.8 },
  maxTilt: 18,
  shineIntensity: 1,
  glare: true,
  useMask: true,
  gyroscope: false,
}

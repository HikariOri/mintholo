import './styles/base.css'
import './styles/presets/basic.css'
import './styles/presets/prism.css'
import './styles/presets/reverse.css'
import './styles/presets/cosmos.css'
import './styles/presets/gold.css'
import './styles/presets/radiant.css'

export { HoloCard } from './components/HoloCard'
export { HoloShowcase } from './components/HoloShowcase'
export { useCardTilt } from './hooks/useCardTilt'
export { useGyroscope } from './hooks/useGyroscope'
export type {
  HoloCardProps,
  HoloPreset,
  HoloShowcaseLabels,
  HoloShowcaseProps,
  SpringConfig,
  TiltTelemetry,
} from './types'
export type { GyroReading, GyroStatus } from './hooks/useGyroscope'

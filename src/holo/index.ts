import './styles/base.css'
import './styles/presets/basic.css'
import './styles/presets/prism.css'
import './styles/presets/reverse.css'
import './styles/presets/cosmos.css'
import './styles/presets/gold.css'
import './styles/presets/radiant.css'
import './styles/presets/amazing.css'
import './styles/presets/v-regular.css'
import './styles/presets/v-full-art.css'
import './styles/presets/v-star.css'
import './styles/presets/rainbow.css'
import './styles/presets/shiny.css'

export { HoloCard } from './components/HoloCard'
export { HoloShowcase } from './components/HoloShowcase'
export { PokeHoloCard } from './components/PokeHoloCard'
export type { PokeHoloCardProps } from './components/PokeHoloCard'
export { getActiveCard, setActiveCard, useActiveCard } from './stores/activeCard'
export { useCardTilt } from './hooks/useCardTilt'
export {
  requestGyroPermission,
  resetGyroBaseline,
  useGyroscope,
} from './hooks/useGyroscope'
export type {
  HoloCardProps,
  HoloClipVariant,
  HoloPreset,
  HoloShowcaseLabels,
  HoloShowcaseProps,
  SpringConfig,
  TiltTelemetry,
} from './types'
export type { GyroReading, GyroStatus } from './hooks/useGyroscope'

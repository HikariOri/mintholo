import type { ReactNode } from 'react'

export type HoloPreset =
  | 'basic'
  | 'prism'
  | 'reverse'
  | 'cosmos'
  | 'gold'
  | 'radiant'
  | 'amazing'
  | 'v-regular'
  | 'v-full-art'
  | 'v-star'
  | 'rainbow'
  | 'shiny'

export interface SpringConfig {
  /** Spring stiffness (higher = snappier). Default: 180 */
  stiffness: number
  /** Spring damping (higher = less bounce). Default: 22 */
  damping: number
  /** Optional spring mass. Default: 0.8 */
  mass?: number
}

export interface TiltTelemetry {
  rotateX: number
  rotateY: number
  pointerX: number
  pointerY: number
  pointerFromCenter: number
}

export type HoloClipVariant = 'none' | 'basic' | 'stage' | 'trainer'

export interface HoloCardProps {
  /** Holographic material preset */
  preset?: HoloPreset
  /** Card front content (image, custom card layout, etc.) */
  front: ReactNode
  /** Optional card back content shown when flipped 180deg */
  back?: ReactNode
  /** Alpha-channel PNG/SVG mask URL for localized foil sheen (Safari-safe alpha mode) */
  maskUrl?: string
  /** Optional custom foil texture URL override */
  foilTextureUrl?: string
  /** Optional TCG artwork-window clip-path variant for Regular Holo / Cosmos / Reverse / Shiny */
  clipVariant?: HoloClipVariant
  /** Maximum 3D tilt angle in degrees. Default: 16 */
  maxTilt?: number
  /** Hover elevation scale factor. Default: 1.03 */
  scaleOnHover?: number
  /** Motion spring physics configuration */
  spring?: SpringConfig
  /** Flip the card 180deg around Y-axis to reveal the back */
  flipped?: boolean
  /** Perform a 360deg Y-axis spin on mount (used for showcase entrance) */
  spinOnMount?: boolean
  /** Showcase / focused state (keeps foil subtly alive and elevates shadow) */
  active?: boolean
  /** Enable specular glare coating layer. Default: true */
  glare?: boolean
  /** Foil shine intensity multiplier (0 to 1.6). Default: 1 */
  shineIntensity?: number
  /** Enable mobile gyroscope orientation input */
  gyroscope?: boolean
  /** Shared layoutId for Motion seamless showcase zoom transitions */
  layoutId?: string
  /** Standard card aspect ratio. Default: '63 / 88' */
  aspectRatio?: string
  /** Disable all pointer/gyro interactivity */
  disabled?: boolean
  /** Optional click handler */
  onClick?: () => void
  /** Optional double-click handler */
  onDoubleClick?: () => void
  /** Optional accessible label */
  ariaLabel?: string
  /** Extra CSS classes on the root container */
  className?: string
}

export interface HoloShowcaseLabels {
  dialogAriaLabel?: string
  flipCard?: string
  showFront?: string
  close?: string
}

export interface HoloShowcaseProps {
  /** Whether the showcase overlay is open */
  open: boolean
  /** Shared layoutId matching the gallery card */
  layoutId: string
  /** Close handler (backdrop click, Esc key, or Close button) */
  onClose: () => void
  /** Card props rendered inside the enlarged showcase stage */
  cardProps: Omit<HoloCardProps, 'layoutId' | 'active' | 'flipped'>
  /** Optional title & metadata displayed below the focused card */
  caption?: ReactNode
  /** Initial flipped state */
  defaultFlipped?: boolean
  /** Optional localized UI labels for showcase controls */
  labels?: HoloShowcaseLabels
}

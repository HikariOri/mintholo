import { motion } from 'motion/react'
import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { useCardTilt } from '../hooks/useCardTilt'
import type { HoloCardProps, SpringConfig } from '../types'

const DEFAULT_SPRING: SpringConfig = {
  stiffness: 120,
  damping: 20,
  mass: 1,
}

export function HoloCard({
  preset = 'prism',
  front,
  back,
  maskUrl,
  foilTextureUrl,
  clipVariant = 'none',
  maxTilt = 14,
  scaleOnHover = 1.03,
  spring = DEFAULT_SPRING,
  flipped = false,
  spinOnMount = false,
  active = false,
  glare = true,
  shineIntensity = 1,
  gyroscope = false,
  layoutId,
  aspectRatio = '63 / 88',
  disabled = false,
  onClick,
  onDoubleClick,
  ariaLabel,
  className = '',
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)

  const { handlers } = useCardTilt(cardRef, {
    maxTilt,
    scaleOnHover,
    spring,
    active,
    gyroscope,
    disabled,
  })

  const rootStyle: CSSProperties & Record<string, string | number> = {
    aspectRatio,
    '--shine-intensity': shineIntensity,
    ...(maskUrl ? { '--foil-mask': `url("${maskUrl}")` } : {}),
    ...(foilTextureUrl ? { '--foil': `url("${foilTextureUrl}")` } : {}),
  }

  return (
    <motion.div
      ref={cardRef}
      layoutId={layoutId}
      transition={{
        layout: { type: 'spring', stiffness: 220, damping: 28, mass: 0.9 },
      }}
      className={`mh-card ${className}`.trim()}
      data-preset={preset}
      data-clip={clipVariant}
      data-active={active ? 'true' : 'false'}
      data-interacting="false"
      data-flipped={flipped ? 'true' : 'false'}
      data-masked={maskUrl ? 'true' : 'false'}
      data-glare={glare ? 'true' : 'false'}
      style={rootStyle}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onClick()
        }
      }}
      {...handlers}
    >
      <div className="mh-card__translater">
        <div className="mh-card__rotator">
          <motion.div
            className="mh-card__flipper"
            initial={spinOnMount ? { rotateY: -360 } : false}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{
              type: 'spring',
              stiffness: 110,
              damping: 20,
              mass: 0.95,
            }}
          >
            {back && (
              <div className="mh-card__back" aria-hidden={!flipped}>
                <div className="mh-card__content">{back}</div>
                <div className="mh-card__glare mh-card__glare--back" />
              </div>
            )}

            <div className="mh-card__front" aria-hidden={flipped}>
              <div className="mh-card__content">{front}</div>
              <div className="mh-card__shine" aria-hidden="true" />
              {glare && <div className="mh-card__glare" aria-hidden="true" />}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

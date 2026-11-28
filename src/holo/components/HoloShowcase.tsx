import { AnimatePresence, motion } from 'motion/react'
import { RotateCw, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { resetGyroBaseline } from '../hooks/useGyroscope'
import type { HoloShowcaseLabels, HoloShowcaseProps } from '../types'
import { HoloCard } from './HoloCard'

const DEFAULT_LABELS: Required<HoloShowcaseLabels> = {
  dialogAriaLabel: 'Holographic card inspection',
  flipCard: 'Flip Card',
  showFront: 'Show Front',
  glareOn: 'Glare On',
  glareOff: 'Glare Off',
  close: 'Close',
}

function ShowcaseDialog({
  layoutId,
  onClose,
  cardProps,
  caption,
  defaultFlipped = false,
  labels,
}: Omit<HoloShowcaseProps, 'open'>) {
  const [flipped, setFlipped] = useState(defaultFlipped)
  const [glareEnabled, setGlareEnabled] = useState(cardProps.glare ?? true)

  const t = { ...DEFAULT_LABELS, ...labels }

  // Calibrate mobile gyroscope baseline on open
  useEffect(() => {
    resetGyroBaseline()
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'f' || e.key === 'F') setFlipped((prev) => !prev)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  return (
    <div
      className="mh-showcase"
      role="dialog"
      aria-modal="true"
      aria-label={t.dialogAriaLabel}
    >
      <motion.div
        className="mh-showcase__backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        onClick={onClose}
      />

      <div className="mh-showcase__stage" onClick={onClose}>
        {/* Signature pokemon-cards-css 360deg spring spin pop-in */}
        <motion.div
          className="mh-showcase__card-wrap"
          style={{ perspective: 1000 }}
          initial={{ scale: 0.72, rotateY: -360, opacity: 0.6 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          exit={{ scale: 0.82, opacity: 0 }}
          transition={{
            type: 'spring',
            stiffness: 115,
            damping: 20,
            mass: 1,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <HoloCard
            {...cardProps}
            layoutId={layoutId}
            active
            gyroscope
            flipped={flipped}
            glare={glareEnabled}
            maxTilt={Math.max(cardProps.maxTilt ?? 16, 20)}
            onDoubleClick={() => {
              if (cardProps.back) setFlipped((prev) => !prev)
            }}
          />
        </motion.div>

        <motion.div
          className="mh-showcase__hud"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          onClick={(e) => e.stopPropagation()}
        >
          {caption && <div className="mh-showcase__caption">{caption}</div>}

          <div className="mh-showcase__controls">
            {cardProps.back && (
              <button
                type="button"
                className="mh-showcase__btn"
                onClick={() => setFlipped((prev) => !prev)}
              >
                <RotateCw size={15} />
                <span>{flipped ? t.showFront : t.flipCard}</span>
                <kbd className="mh-showcase__kbd">F</kbd>
              </button>
            )}

            <button
              type="button"
              className="mh-showcase__btn"
              data-pressed={glareEnabled ? 'true' : 'false'}
              onClick={() => setGlareEnabled((prev) => !prev)}
            >
              <Sparkles size={15} />
              <span>{glareEnabled ? t.glareOn : t.glareOff}</span>
            </button>

            <button
              type="button"
              className="mh-showcase__btn mh-showcase__btn--close"
              onClick={onClose}
            >
              <X size={15} />
              <span>{t.close}</span>
              <kbd className="mh-showcase__kbd">Esc</kbd>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function HoloShowcase({ open, ...rest }: HoloShowcaseProps) {
  return (
    <AnimatePresence>
      {open && <ShowcaseDialog key={rest.layoutId} {...rest} />}
    </AnimatePresence>
  )
}

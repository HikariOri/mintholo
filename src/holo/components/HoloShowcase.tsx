import { AnimatePresence, motion } from 'motion/react'
import { RotateCw, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { resetGyroBaseline } from '../hooks/useGyroscope'
import type { HoloShowcaseLabels, HoloShowcaseProps } from '../types'
import { HoloCard } from './HoloCard'

const DEFAULT_LABELS: Required<HoloShowcaseLabels> = {
  dialogAriaLabel: 'Holographic card inspection',
  flipCard: 'Flip Card',
  showFront: 'Show Front',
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
        transition={{ duration: 0.24 }}
        onClick={onClose}
      />

      <div className="mh-showcase__stage" onClick={onClose}>
        {/* Clean container without conflicting scale/rotateY so layoutId FLIPs smoothly */}
        <div
          className="mh-showcase__card-wrap"
          onClick={(e) => e.stopPropagation()}
        >
          <HoloCard
            {...cardProps}
            layoutId={layoutId}
            active
            gyroscope
            spinOnMount
            flipped={flipped}
            maxTilt={Math.max(cardProps.maxTilt ?? 14, 18)}
            onDoubleClick={() => {
              if (cardProps.back) setFlipped((prev) => !prev)
            }}
          />
        </div>

        <motion.div
          className="mh-showcase__hud"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, delay: 0.08 }}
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

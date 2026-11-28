import { Expand } from 'lucide-react'
import { HoloCard } from '../../holo'
import type { DemoCardData } from '../data/cards'
import type { PlaygroundSettings } from '../data/playground'
import { useI18n } from '../i18n/useI18n'
import { CardBack, CardFront } from './CardFace'

interface GalleryProps {
  cards: DemoCardData[]
  settings: PlaygroundSettings
  selectedCardId: string | null
  onSelectCard: (card: DemoCardData) => void
}

export function Gallery({
  cards,
  settings,
  selectedCardId,
  onSelectCard,
}: GalleryProps) {
  const { t } = useI18n()

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const effectivePreset =
          settings.presetOverride === 'default' ? card.preset : settings.presetOverride
        const presetInfo = t.presets[effectivePreset]
        const copy = t.cards[card.id] ?? card
        const isSelected = selectedCardId === card.id

        return (
          <article key={card.id} className="group flex flex-col items-center">
            <div className="w-full max-w-[300px]">
              {isSelected ? (
                <div
                  className="w-full rounded-[4.55%/3.5%] border border-dashed border-[#d8c39e]/35 bg-[#181a1e]/40"
                  style={{ aspectRatio: '63 / 88' }}
                />
              ) : (
                <HoloCard
                  layoutId={`mintholo-card-${card.id}`}
                  preset={effectivePreset}
                  front={<CardFront card={card} />}
                  back={<CardBack />}
                  maskUrl={settings.useMask ? card.maskUrl : undefined}
                  maxTilt={settings.maxTilt}
                  spring={settings.spring}
                  shineIntensity={settings.shineIntensity}
                  gyroscope={settings.gyroscope}
                  ariaLabel={`${t.gallery.inspectAriaPrefix} ${copy.name} (${presetInfo.label})`}
                  onClick={() => onSelectCard(card)}
                />
              )}
            </div>

            <div className="mt-3.5 flex w-full max-w-[300px] items-start justify-between gap-2 px-0.5">
              <div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-medium text-[#f3efe6]">{copy.name}</h3>
                  <span className="font-mono text-[11px] text-[#d8c39e]">
                    {presetInfo.label}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#7e8490]">
                  {copy.techniqueNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCard(card)}
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#2a2d34] text-[#8f95a0] transition hover:border-[#d8c39e]/60 hover:text-[#f3efe6]"
                title={t.gallery.inspectTitle}
                aria-label={`${t.gallery.inspectAriaPrefix} ${copy.name}`}
              >
                <Expand size={13} />
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}

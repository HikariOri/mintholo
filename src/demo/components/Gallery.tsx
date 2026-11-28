import { Expand } from 'lucide-react'
import { HoloCard } from '../../holo'
import type { DemoCardData } from '../data/cards'
import { PRESET_META } from '../data/cards'
import { CardBack, CardFront } from './CardFace'
import type { PlaygroundSettings } from '../data/playground'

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
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const effectivePreset =
          settings.presetOverride === 'default' ? card.preset : settings.presetOverride
        const presetInfo = PRESET_META[effectivePreset]
        const isSelected = selectedCardId === card.id

        return (
          <article key={card.id} className="group flex flex-col items-center">
            <div className="relative w-full max-w-[300px]">
              {/* Keep layout slot intact while card flies to Showcase */}
              {isSelected ? (
                <div
                  className="w-full rounded-[5.4%/3.8%] border border-dashed border-emerald-400/25 bg-white/[0.02]"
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
                  glare={settings.glare}
                  shineIntensity={settings.shineIntensity}
                  gyroscope={settings.gyroscope}
                  ariaLabel={`Inspect ${card.name} (${presetInfo.label})`}
                  onClick={() => onSelectCard(card)}
                />
              )}
            </div>

            {/* Card Meta Caption */}
            <div className="mt-4 flex w-full max-w-[300px] items-start justify-between gap-2 px-1">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-white">{card.name}</h3>
                  <span className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    {presetInfo.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {card.techniqueNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCard(card)}
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
                title="Inspect & flip in Showcase"
                aria-label={`Inspect ${card.name}`}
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

import { Expand, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { HoloCard } from '../../holo'
import type { PlaygroundSettings } from '../data/playground'
import {
  ALL_POKE_CARDS,
  POKE_CARD_BACK_URL,
  POKE_SECTIONS,
} from '../data/pokeCards'
import type { PokeCardItem } from '../data/pokeCards'
import { useI18n } from '../i18n/useI18n'

interface PokeGalleryProps {
  settings: PlaygroundSettings
  selectedCardId: string | null
  onSelectCard: (card: PokeCardItem) => void
}

export function PokeCardFace({ card }: { card: PokeCardItem }) {
  return (
    <img
      src={card.images.large}
      alt={`${card.name} (${card.rarity})`}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-full w-full bg-slate-900 object-cover"
    />
  )
}

export function PokeCardBack() {
  return (
    <img
      src={POKE_CARD_BACK_URL}
      alt="Pokémon TCG Card Back"
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-full w-full bg-slate-950 object-cover"
    />
  )
}

export function PokeGallery({
  settings,
  selectedCardId,
  onSelectCard,
}: PokeGalleryProps) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')

  const trimmed = query.trim().toLowerCase()

  const searchResults = useMemo(() => {
    if (trimmed.length < 2) return null
    return ALL_POKE_CARDS.filter((c) => {
      const hay = [
        c.name,
        c.rarity,
        c.set,
        c.number,
        c.supertype,
        ...(c.subtypes ?? []),
        ...(c.types ?? []),
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(trimmed)
    })
  }, [trimmed])

  const renderCardGrid = (cards: PokeCardItem[]) => (
    <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const effectivePreset =
          settings.presetOverride === 'default' ? card.preset : settings.presetOverride
        const presetInfo = t.presets[effectivePreset]
        const isSelected = selectedCardId === card.id

        return (
          <article key={`${card.sectionId}-${card.id}`} className="group flex flex-col items-center">
            <div className="relative w-full max-w-[300px]">
              {isSelected ? (
                <div
                  className="w-full rounded-[5.4%/3.8%] border border-dashed border-emerald-400/25 bg-white/[0.02]"
                  style={{ aspectRatio: '63 / 88' }}
                />
              ) : (
                <HoloCard
                  layoutId={`mintholo-poke-${card.id}`}
                  preset={effectivePreset}
                  clipVariant={settings.presetOverride === 'default' ? card.clipVariant : 'none'}
                  front={<PokeCardFace card={card} />}
                  back={<PokeCardBack />}
                  maskUrl={settings.useMask ? card.maskUrl : undefined}
                  foilTextureUrl={settings.useMask ? card.foilTextureUrl : undefined}
                  maxTilt={settings.maxTilt}
                  spring={settings.spring}
                  shineIntensity={settings.shineIntensity}
                  gyroscope={settings.gyroscope}
                  ariaLabel={`${t.gallery.inspectAriaPrefix} ${card.name} (${presetInfo.label})`}
                  onClick={() => onSelectCard(card)}
                />
              )}
            </div>

            <div className="mt-3 flex w-full max-w-[300px] items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="truncate text-sm font-semibold text-white">{card.name}</h4>
                  <span className="shrink-0 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    {presetInfo.badge}
                  </span>
                </div>
                <p className="truncate font-mono text-[11px] text-slate-400">
                  {card.set.toUpperCase()} #{card.number} · {card.rarity}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCard(card)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
                title={t.gallery.inspectTitle}
                aria-label={`${t.gallery.inspectAriaPrefix} ${card.name}`}
              >
                <Expand size={13} />
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )

  return (
    <div className="space-y-10">
      {/* Search + Quick Section Nav */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/50 p-4 backdrop-blur-md sm:p-5">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.poke.searchPlaceholder}
            className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Jump Pills */}
        {!searchResults && (
          <div className="flex flex-wrap gap-1.5">
            {POKE_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#poke-${section.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200"
              >
                <span>{t.poke.sections[section.id].title}</span>
                <span className="font-mono text-[10px] text-slate-500">
                  {section.cards.length}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Search Results OR Full 18 Categorized Sections */}
      {searchResults ? (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">
              {t.poke.searchResults} ({searchResults.length})
            </h3>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-emerald-300 hover:underline"
            >
              {t.poke.clearSearch}
            </button>
          </div>
          {searchResults.length > 0 ? (
            renderCardGrid(searchResults)
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] py-16 text-center text-sm text-slate-400">
              {t.poke.noResults}
            </div>
          )}
        </section>
      ) : (
        <div className="space-y-16">
          {POKE_SECTIONS.map((section) => {
            const copy = t.poke.sections[section.id]
            return (
              <section
                key={section.id}
                id={`poke-${section.id}`}
                className="scroll-mt-24 space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-xl font-bold tracking-tight text-white">
                        {copy.title}
                      </h3>
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        {t.presets[section.preset].label}
                      </span>
                    </div>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {copy.description}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {section.cards.length} {t.poke.cardsUnit}
                  </span>
                </div>

                {renderCardGrid(section.cards)}
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}

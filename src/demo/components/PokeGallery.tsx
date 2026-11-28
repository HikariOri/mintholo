import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PokeHoloCard } from '../../holo'
import type { PlaygroundSettings } from '../data/playground'
import { ALL_POKE_CARDS, POKE_CARD_BACK_URL, POKE_SECTIONS } from '../data/pokeCards'
import type { PokeCardItem } from '../data/pokeCards'
import { useI18n } from '../i18n/useI18n'

interface PokeGalleryProps {
  settings: PlaygroundSettings
}

export function PokeCardFace({ card }: { card: PokeCardItem }) {
  return (
    <img
      src={card.images.large}
      alt={`${card.name} (${card.rarity})`}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-full w-full bg-[#181a1e] object-cover"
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
      className="h-full w-full bg-[#111214] object-cover"
    />
  )
}

export function PokeGallery({ settings }: PokeGalleryProps) {
  const { t } = useI18n()
  const [query, setQuery] = useState('')

  const trimmed = query.trim().toLowerCase()

  const searchResults = useMemo(() => {
    if (trimmed.length < 2) return null
    return ALL_POKE_CARDS.filter((c) => {
      const hay = [
        c.name,
        c.rarity,
        c.resolvedRarity,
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
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const uid = `${card.sectionId}-${card.id}`
        const isCommon = card.sectionId === 'common'

        return (
          <article key={uid} className="flex flex-col items-center">
            <div className="w-full max-w-[300px]">
              <PokeHoloCard
                uid={uid}
                id={card.id}
                name={card.name}
                number={card.number}
                set={card.set}
                types={card.types}
                subtypes={card.subtypes}
                supertype={card.supertype}
                rarity={isCommon ? 'Common' : card.resolvedRarity}
                img={card.images.large}
                back={POKE_CARD_BACK_URL}
                foil={isCommon ? '' : (card.foilTextureUrl ?? '')}
                mask={isCommon ? '' : (card.maskUrl ?? '')}
                useMask={settings.useMask}
              />
            </div>

            <div className="mt-3 flex w-full max-w-[300px] items-baseline justify-between gap-3 px-0.5">
              <h4 className="truncate text-sm font-medium text-[#f3efe6]">{card.name}</h4>
              <span className="shrink-0 font-mono text-[11px] text-[#7e8490]">
                {card.set.toUpperCase()} {card.number}
              </span>
            </div>
          </article>
        )
      })}
    </div>
  )

  return (
    <div className="space-y-12">
      {/* Quiet Sticky Filter & Section Index Rail */}
      <div className="sticky top-[53px] z-20 -mx-4 border-y border-[#2a2d34] bg-[#111214]/92 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7e8490]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.poke.searchPlaceholder}
              className="w-full rounded-md border border-[#2a2d34] bg-[#181a1e] py-1.5 pl-8 pr-8 text-xs text-[#f3efe6] placeholder-[#686e7a] outline-none transition focus:border-[#d8c39e]/70"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#7e8490] hover:text-[#f3efe6]"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {!searchResults && (
            <nav
              aria-label="Rarity sections"
              className="mh-no-scrollbar flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0"
            >
              {POKE_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#poke-${section.id}`}
                  className="shrink-0 rounded-md px-2.5 py-1 text-xs text-[#9ca3af] transition hover:bg-[#1d2026] hover:text-[#f3efe6]"
                >
                  {t.poke.sections[section.id].title}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Search Results OR Full 18 Categorized Sections */}
      {searchResults ? (
        <section className="space-y-8">
          <div className="flex items-baseline justify-between border-b border-[#2a2d34] pb-3">
            <h3 className="text-lg font-semibold text-[#f3efe6]">
              {t.poke.searchResults} ({searchResults.length})
            </h3>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#d8c39e] hover:underline"
            >
              {t.poke.clearSearch}
            </button>
          </div>
          {searchResults.length > 0 ? (
            renderCardGrid(searchResults)
          ) : (
            <div className="border border-dashed border-[#2a2d34] py-16 text-center text-sm text-[#7e8490]">
              {t.poke.noResults}
            </div>
          )}
        </section>
      ) : (
        <div className="space-y-20">
          {POKE_SECTIONS.map((section) => {
            const copy = t.poke.sections[section.id]
            return (
              <section
                key={section.id}
                id={`poke-${section.id}`}
                className="scroll-mt-32 space-y-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2a2d34] pb-4">
                  <div className="max-w-2xl">
                    <h3 className="text-xl font-semibold tracking-tight text-[#f3efe6]">
                      {copy.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#8f95a0]">
                      {copy.description}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#7e8490]">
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

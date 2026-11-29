import { createFileRoute } from '@tanstack/react-router'
import { PokeHoloCard } from '../holo'
import { PokeGallery } from '../demo/components/PokeGallery'
import { DEFAULT_PLAYGROUND_SETTINGS } from '../demo/data/playground'
import { POKE_CARD_BACK_URL, POKE_SHOWCASE_CARD } from '../demo/data/pokeCards'
import { useI18n } from '../demo/i18n/useI18n'

function PokemonRoutePage() {
  const { t } = useI18n()

  return (
    <>
      {/* Optical Inspection Table Hero */}
      <section className="grid grid-cols-1 items-center gap-10 pb-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="max-w-xl text-3xl font-semibold tracking-[-0.025em] text-[#f3efe6] sm:text-5xl sm:leading-[1.08]">
            {t.hero.titleLead} {t.hero.titleHighlight}
          </h1>

          <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#9ca3af]">
            {t.hero.description}
          </p>

          <p className="mt-6 text-xs text-[#7e8490]">{t.hero.hint}</p>
        </div>

        {/* Dedicated Archival Light-Table Stage for Featured Specimen */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="mh-lighttable relative flex w-full max-w-[370px] items-center justify-center rounded-xl border border-[#2a2d34] bg-[#16181c] p-7 sm:p-9">
            <span className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-[#434854]" />
            <span className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-[#434854]" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[#434854]" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-[#434854]" />

            <div className="w-full max-w-[290px]">
              <PokeHoloCard
                uid="hero-showcase-pikachu"
                id={POKE_SHOWCASE_CARD.id}
                name={POKE_SHOWCASE_CARD.name}
                number={POKE_SHOWCASE_CARD.number}
                set={POKE_SHOWCASE_CARD.set}
                types={POKE_SHOWCASE_CARD.types}
                subtypes={POKE_SHOWCASE_CARD.subtypes}
                supertype={POKE_SHOWCASE_CARD.supertype}
                rarity={POKE_SHOWCASE_CARD.rarity}
                img={POKE_SHOWCASE_CARD.images.large}
                back={POKE_CARD_BACK_URL}
                foil={POKE_SHOWCASE_CARD.foilTextureUrl}
                mask={POKE_SHOWCASE_CARD.maskUrl}
                showcase
                useMask={DEFAULT_PLAYGROUND_SETTINGS.useMask}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collector Gallery */}
      <section id="gallery" className="scroll-mt-20">
        <PokeGallery settings={DEFAULT_PLAYGROUND_SETTINGS} />
      </section>
    </>
  )
}

export const Route = createFileRoute('/pokemon')({
  component: PokemonRoutePage,
})

import { useCallback, useState } from 'react'
import {
  HoloCard,
  HoloShowcase,
  PokeHoloCard,
  requestGyroPermission,
  resetGyroBaseline,
  setActiveCard,
  useActiveCard,
  useGyroscope,
} from '../holo'
import type { HoloPreset } from '../holo'
import { CardBack, CardFront } from './components/CardFace'
import { Gallery } from './components/Gallery'
import { PlaygroundBar } from './components/PlaygroundBar'
import { PokeGallery } from './components/PokeGallery'
import { StudioView } from './studio/StudioView'
import { DEMO_CARDS } from './data/cards'
import type { DemoCardData } from './data/cards'
import { DEFAULT_PLAYGROUND_SETTINGS } from './data/playground'
import type { PlaygroundSettings } from './data/playground'
import { POKE_CARD_BACK_URL, POKE_SHOWCASE_CARD } from './data/pokeCards'
import { LOCALE_OPTIONS } from './i18n/translations'
import { useI18n } from './i18n/useI18n'

type CollectionTab = 'pokemon' | 'originals' | 'studio'

const GITHUB_REPO_URL = 'https://github.com/HikariOri/mintholo'

function GitHubIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

const HERO_PRESETS: HoloPreset[] = [
  'gold',
  'prism',
  'cosmos',
  'rainbow',
  'radiant',
  'v-full-art',
  'reverse',
  'shiny',
]

export function App() {
  const { locale, setLocale, t } = useI18n()
  const [collection, setCollection] = useState<CollectionTab>('pokemon')
  const [settings, setSettings] = useState<PlaygroundSettings>(DEFAULT_PLAYGROUND_SETTINGS)
  const [selectedOriginal, setSelectedOriginal] = useState<DemoCardData | null>(null)
  const [heroPreset, setHeroPreset] = useState<HoloPreset>('prism')
  const [heroFlipped, setHeroFlipped] = useState(false)

  const activePokeId = useActiveCard()
  const { status: gyroStatus } = useGyroscope(false)

  const handleToggleGyro = useCallback(async () => {
    if (settings.gyroscope) {
      setSettings((prev) => ({ ...prev, gyroscope: false }))
      return
    }
    const result = await requestGyroPermission()
    if (result === 'granted') {
      resetGyroBaseline()
      setSettings((prev) => ({ ...prev, gyroscope: true }))
    }
  }, [settings.gyroscope])

  const triggerMobileGyroOnGesture = useCallback(() => {
    if (gyroStatus === 'prompt') {
      void requestGyroPermission()
    }
    resetGyroBaseline()
  }, [gyroStatus])

  const heroOriginal = DEMO_CARDS[0]
  const activeShowcasePreset: HoloPreset = selectedOriginal
    ? settings.presetOverride === 'default'
      ? selectedOriginal.preset
      : settings.presetOverride
    : 'prism'
  const selectedOriginalCopy = selectedOriginal
    ? (t.cards[selectedOriginal.id] ?? selectedOriginal)
    : null

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#111214] text-[#f3efe6]">
      {/* Click-outside backdrop when any PokeHoloCard is zoomed in */}
      {activePokeId !== null && (
        <div
          aria-hidden="true"
          onClick={() => setActiveCard(null)}
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-[3px] transition-opacity"
        />
      )}

      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-[#2a2d34] bg-[#111214]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[53px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <a href="#" className="text-[15px] font-semibold tracking-tight text-[#f3efe6]">
              MintHolo
            </a>

            <div
              role="tablist"
              aria-label="Card collections"
              className="flex items-center gap-1 text-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={collection === 'pokemon'}
                onClick={() => {
                  setSelectedOriginal(null)
                  setCollection('pokemon')
                }}
                className={`rounded-md px-2.5 py-1 transition ${
                  collection === 'pokemon'
                    ? 'bg-[#202329] text-[#f3efe6]'
                    : 'text-[#7e8490] hover:text-[#f3efe6]'
                }`}
              >
                {t.poke.tabPokemon}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={collection === 'originals'}
                onClick={() => {
                  setActiveCard(null)
                  setCollection('originals')
                }}
                className={`rounded-md px-2.5 py-1 transition ${
                  collection === 'originals'
                    ? 'bg-[#202329] text-[#f3efe6]'
                    : 'text-[#7e8490] hover:text-[#f3efe6]'
                }`}
              >
                {t.poke.tabOriginals}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={collection === 'studio'}
                onClick={() => {
                  setActiveCard(null)
                  setSelectedOriginal(null)
                  setCollection('studio')
                }}
                className={`rounded-md px-2.5 py-1 transition ${
                  collection === 'studio'
                    ? 'bg-[#202329] text-[#d8c39e]'
                    : 'text-[#7e8490] hover:text-[#f3efe6]'
                }`}
              >
                {t.poke.tabStudio}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div role="group" aria-label="Language switcher" className="flex items-center gap-0.5">
              {LOCALE_OPTIONS.map((opt) => {
                const active = locale === opt.code
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    title={opt.nativeName}
                    onClick={() => setLocale(opt.code)}
                    className={`rounded px-2 py-1 text-[11px] transition ${
                      active
                        ? 'text-[#d8c39e] underline decoration-[#d8c39e]/60 underline-offset-4'
                        : 'text-[#7e8490] hover:text-[#f3efe6]'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            <span className="h-3.5 w-px bg-[#2a2d34]" aria-hidden="true" />

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MintHolo on GitHub"
              className="inline-flex items-center gap-1.5 text-[#9ca3af] transition hover:text-[#f3efe6]"
            >
              <GitHubIcon />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 sm:pt-14">
        {collection === 'studio' ? (
          <StudioView />
        ) : (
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

            {collection === 'originals' && (
              <div className="mt-7 space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {HERO_PRESETS.map((preset) => {
                    const active = heroPreset === preset
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setHeroPreset(preset)}
                        className={`rounded-md border px-2.5 py-1 text-xs transition ${
                          active
                            ? 'border-[#d8c39e] bg-[#d8c39e]/14 text-[#f3efe6]'
                            : 'border-[#2a2d34] text-[#9ca3af] hover:border-[#434854] hover:text-[#f3efe6]'
                        }`}
                      >
                        {t.presets[preset].label}
                      </button>
                    )
                  })}
                </div>
                <p className="text-xs text-[#7e8490]">{t.presets[heroPreset].description}</p>
              </div>
            )}

            <p className="mt-6 text-xs text-[#7e8490]">{t.hero.hint}</p>
          </div>

          {/* Dedicated Archival Light-Table Stage for Featured Specimen */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="mh-lighttable relative flex w-full max-w-[370px] items-center justify-center rounded-xl border border-[#2a2d34] bg-[#16181c] p-7 sm:p-9">
              {/* Quiet optical corner registration marks */}
              <span className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-[#434854]" />
              <span className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-[#434854]" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[#434854]" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-[#434854]" />

              <div className="w-full max-w-[290px]">
                {collection === 'pokemon' ? (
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
                    useMask={settings.useMask}
                  />
                ) : (
                  <HoloCard
                    preset={heroPreset}
                    front={<CardFront card={heroOriginal} />}
                    back={<CardBack />}
                    maskUrl={
                      heroPreset === 'reverse'
                        ? `${import.meta.env.BASE_URL}masks/reverse-frame.png`
                        : heroPreset === 'gold'
                          ? `${import.meta.env.BASE_URL}masks/gold-etch.png`
                          : undefined
                    }
                    flipped={heroFlipped}
                    maxTilt={settings.maxTilt}
                    spring={settings.spring}
                    shineIntensity={settings.shineIntensity}
                    gyroscope={settings.gyroscope}
                    ariaLabel={t.hero.featuredAriaLabel}
                    onClick={() => setHeroFlipped((prev) => !prev)}
                  />
                )}
              </div>
            </div>

            {collection === 'originals' && (
              <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-[#7e8490]">
                <span>preset=&quot;{heroPreset}&quot;</span>
                <button
                  type="button"
                  onClick={() => setHeroFlipped((prev) => !prev)}
                  className="text-[#d8c39e] underline decoration-[#d8c39e]/50 underline-offset-4 hover:text-[#f3efe6]"
                >
                  {heroFlipped ? t.hero.showFront : t.hero.flipToBack}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Playground Studio Bar (for MintHolo Originals) */}
        {collection === 'originals' && (
          <div className="mb-12">
            <PlaygroundBar
              settings={settings}
              onChange={setSettings}
              gyroStatus={gyroStatus}
              onToggleGyro={handleToggleGyro}
            />
          </div>
        )}

        {/* Collector Gallery */}
        <section id="gallery" className="scroll-mt-20">
          {collection === 'pokemon' ? (
            <PokeGallery settings={settings} />
          ) : (
            <Gallery
              cards={DEMO_CARDS}
              settings={settings}
              selectedCardId={selectedOriginal?.id ?? null}
              onSelectCard={(card) => {
                triggerMobileGyroOnGesture()
                setSelectedOriginal(card)
              }}
            />
          )}
        </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#2a2d34] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#7e8490] sm:flex-row sm:px-6">
          <div>
            MintHolo — {t.footer.coreBefore}{' '}
            <code className="font-mono text-[#d8c39e]">src/holo/</code> {t.footer.coreAfter}
          </div>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#9ca3af] transition hover:text-[#f3efe6]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>HikariOri/mintholo</span>
          </a>
        </div>
      </footer>

      {/* Shared-Element Fullscreen Showcase Modal (for MintHolo Originals) */}
      <HoloShowcase
        open={selectedOriginal !== null}
        layoutId={
          selectedOriginal ? `mintholo-card-${selectedOriginal.id}` : 'mintholo-empty'
        }
        onClose={() => setSelectedOriginal(null)}
        labels={t.showcase}
        cardProps={{
          preset: activeShowcasePreset,
          front: selectedOriginal ? <CardFront card={selectedOriginal} /> : null,
          back: <CardBack />,
          maskUrl: settings.useMask ? selectedOriginal?.maskUrl : undefined,
          maxTilt: Math.max(settings.maxTilt, 18),
          spring: settings.spring,
          shineIntensity: settings.shineIntensity,
          gyroscope: true,
        }}
        caption={
          selectedOriginal &&
          selectedOriginalCopy && (
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-base font-medium text-[#f3efe6]">
                  {selectedOriginalCopy.name}
                </span>
                <span className="font-mono text-xs text-[#d8c39e]">
                  {t.presets[activeShowcasePreset].label}
                </span>
              </div>
              <p className="text-xs text-[#8f95a0]">{selectedOriginalCopy.techniqueNote}</p>
            </div>
          )
        }
      />
    </div>
  )
}

export default App

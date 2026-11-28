import { Globe, Layers, MousePointerClick, Sparkles, Zap } from 'lucide-react'
import { useCallback, useState } from 'react'
import {
  HoloCard,
  HoloShowcase,
  requestGyroPermission,
  resetGyroBaseline,
  useGyroscope,
} from '../holo'
import type { HoloPreset } from '../holo'
import { CardBack, CardFront } from './components/CardFace'
import { Gallery } from './components/Gallery'
import { PlaygroundBar } from './components/PlaygroundBar'
import { PokeCardBack, PokeCardFace, PokeGallery } from './components/PokeGallery'
import { DEMO_CARDS } from './data/cards'
import type { DemoCardData } from './data/cards'
import { DEFAULT_PLAYGROUND_SETTINGS } from './data/playground'
import type { PlaygroundSettings } from './data/playground'
import { POKE_SHOWCASE_CARD } from './data/pokeCards'
import type { PokeCardItem } from './data/pokeCards'
import { LOCALE_OPTIONS } from './i18n/translations'
import { useI18n } from './i18n/useI18n'

type CollectionTab = 'pokemon' | 'originals'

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
  const [selectedPoke, setSelectedPoke] = useState<PokeCardItem | null>(null)
  const [heroPreset, setHeroPreset] = useState<HoloPreset>('gold')
  const [heroFlipped, setHeroFlipped] = useState(false)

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
  const showcaseOpen = selectedOriginal !== null || selectedPoke !== null

  const activeShowcasePreset: HoloPreset = selectedPoke
    ? settings.presetOverride === 'default'
      ? selectedPoke.preset
      : settings.presetOverride
    : selectedOriginal
      ? settings.presetOverride === 'default'
        ? selectedOriginal.preset
        : settings.presetOverride
      : 'prism'

  const selectedOriginalCopy = selectedOriginal
    ? (t.cards[selectedOriginal.id] ?? selectedOriginal)
    : null

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#07090e] text-slate-100">
      {/* Subtle Ambient Background Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 42% at 50% -10%, rgba(16, 185, 129, 0.16), transparent 70%), radial-gradient(ellipse 45% 35% at 85% 25%, rgba(56, 189, 248, 0.08), transparent 70%)',
        }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07090e]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/35 bg-gradient-to-br from-emerald-400/25 to-cyan-400/10 text-emerald-300 shadow-inner">
              <Sparkles size={16} />
            </span>
            <span className="text-base font-bold tracking-tight text-white">
              Mint<span className="text-emerald-400">Holo</span>
            </span>
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
              {t.nav.tag}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300 lg:inline-flex">
              <Zap size={12} />
              {t.nav.perfBadge}
            </span>

            {/* Language Switcher (EN / 中文 / 日本語) */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-0.5 rounded-full border border-white/12 bg-white/[0.04] p-0.5"
            >
              <span className="hidden pl-2 pr-1 text-slate-400 sm:inline-flex">
                <Globe size={12} />
              </span>
              {LOCALE_OPTIONS.map((opt) => {
                const active = locale === opt.code
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    title={opt.nativeName}
                    onClick={() => setLocale(opt.code)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? 'bg-emerald-400/20 text-emerald-200 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            <a
              href="#gallery"
              className="hidden rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/12 hover:text-emerald-200 sm:inline-block"
            >
              {t.nav.gallery}
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MintHolo on GitHub"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-3 py-1.5 font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/12 hover:text-emerald-200"
            >
              <GitHubIcon />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        {/* Hero Stage */}
        <section className="grid grid-cols-1 items-center gap-10 pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Layers size={13} />
              <span>{t.hero.pill}</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.12]">
              {t.hero.titleLead}{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
              {t.hero.description}
            </p>

            {/* Quick Hero Preset Switcher */}
            <div className="mt-6">
              <div className="mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                {t.hero.presetLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {HERO_PRESETS.map((preset) => {
                  const active = heroPreset === preset
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setHeroPreset(preset)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-emerald-400/60 bg-emerald-400/18 text-emerald-200'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/20 hover:bg-white/[0.08]'
                      }`}
                    >
                      {t.presets[preset].label}
                    </button>
                  )
                })}
              </div>
              <p className="mt-2.5 text-xs text-slate-400">
                {t.presets[heroPreset].description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5">
                <MousePointerClick size={13} className="text-emerald-400" />
                {t.hero.hint}
              </span>
            </div>
          </div>

          {/* Interactive Featured Card */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative w-full max-w-[310px]">
              <HoloCard
                preset={heroPreset}
                front={
                  collection === 'pokemon' ? (
                    <PokeCardFace card={POKE_SHOWCASE_CARD} />
                  ) : (
                    <CardFront card={heroOriginal} />
                  )
                }
                back={collection === 'pokemon' ? <PokeCardBack /> : <CardBack />}
                maskUrl={
                  !settings.useMask
                    ? undefined
                    : collection === 'pokemon' && heroPreset === POKE_SHOWCASE_CARD.preset
                      ? POKE_SHOWCASE_CARD.maskUrl
                      : heroPreset === 'reverse'
                        ? `${import.meta.env.BASE_URL}masks/reverse-frame.png`
                        : heroPreset === 'gold'
                          ? `${import.meta.env.BASE_URL}masks/gold-etch.png`
                          : undefined
                }
                foilTextureUrl={
                  settings.useMask &&
                  collection === 'pokemon' &&
                  heroPreset === POKE_SHOWCASE_CARD.preset
                    ? POKE_SHOWCASE_CARD.foilTextureUrl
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
            </div>
            <div className="mt-4 flex items-center gap-3 font-mono text-[11px] text-slate-400">
              <span>preset=&quot;{heroPreset}&quot;</span>
              <span className="text-slate-600">•</span>
              <button
                type="button"
                onClick={() => setHeroFlipped((prev) => !prev)}
                className="text-emerald-300 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-200"
              >
                {heroFlipped ? t.hero.showFront : t.hero.flipToBack}
              </button>
            </div>
          </div>
        </section>

        {/* Playground Studio Bar */}
        <div className="mb-12">
          <PlaygroundBar
            settings={settings}
            onChange={setSettings}
            gyroStatus={gyroStatus}
            onToggleGyro={handleToggleGyro}
          />
        </div>

        {/* Collector Gallery */}
        <section id="gallery" className="scroll-mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                {t.gallery.title}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {t.gallery.subtitleBefore}{' '}
                <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-xs text-emerald-300">
                  HoloShowcase
                </code>{' '}
                {t.gallery.subtitleMiddle}{' '}
                <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">F</kbd>{' '}
                {t.gallery.subtitleAfter}
              </p>
            </div>

            {/* Collection Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Card collections"
              className="inline-flex rounded-full border border-white/12 bg-white/[0.04] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={collection === 'pokemon'}
                onClick={() => setCollection('pokemon')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  collection === 'pokemon'
                    ? 'bg-emerald-400/20 text-emerald-200 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.poke.tabPokemon}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={collection === 'originals'}
                onClick={() => setCollection('originals')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  collection === 'originals'
                    ? 'bg-emerald-400/20 text-emerald-200 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.poke.tabOriginals}
              </button>
            </div>
          </div>

          {collection === 'pokemon' ? (
            <PokeGallery
              settings={settings}
              selectedCardId={selectedPoke?.id ?? null}
              onSelectCard={(card) => {
                triggerMobileGyroOnGesture()
                setSelectedOriginal(null)
                setSelectedPoke(card)
              }}
            />
          ) : (
            <Gallery
              cards={DEMO_CARDS}
              settings={settings}
              selectedCardId={selectedOriginal?.id ?? null}
              onSelectCard={(card) => {
                triggerMobileGyroOnGesture()
                setSelectedPoke(null)
                setSelectedOriginal(card)
              }}
            />
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 bg-black/30 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <div>
            <span className="font-semibold text-slate-300">MintHolo</span> — {t.footer.coreBefore}{' '}
            <code className="text-emerald-400/80">src/holo/</code> {t.footer.coreAfter}
          </div>
          <div className="flex items-center gap-3 font-mono">
            <span>{t.footer.techNote}</span>
            <span className="text-slate-700">•</span>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-emerald-300"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Shared-Element Fullscreen Showcase Modal */}
      <HoloShowcase
        open={showcaseOpen}
        layoutId={
          selectedPoke
            ? `mintholo-poke-${selectedPoke.id}`
            : selectedOriginal
              ? `mintholo-card-${selectedOriginal.id}`
              : 'mintholo-empty'
        }
        onClose={() => {
          setSelectedPoke(null)
          setSelectedOriginal(null)
        }}
        labels={t.showcase}
        cardProps={{
          preset: activeShowcasePreset,
          clipVariant:
            selectedPoke && settings.presetOverride === 'default'
              ? selectedPoke.clipVariant
              : 'none',
          front: selectedPoke ? (
            <PokeCardFace card={selectedPoke} />
          ) : selectedOriginal ? (
            <CardFront card={selectedOriginal} />
          ) : null,
          back: selectedPoke ? <PokeCardBack /> : <CardBack />,
          maskUrl: settings.useMask
            ? (selectedPoke?.maskUrl ?? selectedOriginal?.maskUrl)
            : undefined,
          foilTextureUrl: settings.useMask ? selectedPoke?.foilTextureUrl : undefined,
          maxTilt: Math.max(settings.maxTilt, 20),
          spring: settings.spring,
          shineIntensity: settings.shineIntensity,
          gyroscope: true,
        }}
        caption={
          selectedPoke ? (
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-base font-bold text-white">{selectedPoke.name}</span>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
                  {t.presets[activeShowcasePreset].label}
                </span>
              </div>
              <p className="font-mono text-xs text-slate-400">
                {selectedPoke.set.toUpperCase()} #{selectedPoke.number} · {selectedPoke.rarity}
              </p>
            </div>
          ) : selectedOriginal && selectedOriginalCopy ? (
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-base font-bold text-white">
                  {selectedOriginalCopy.name}
                </span>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
                  {t.presets[activeShowcasePreset].label}
                </span>
              </div>
              <p className="text-xs text-slate-400">{selectedOriginalCopy.techniqueNote}</p>
            </div>
          ) : null
        }
      />
    </div>
  )
}

export default App

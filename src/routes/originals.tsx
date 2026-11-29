import { createFileRoute } from '@tanstack/react-router'
import { useCallback, useState } from 'react'
import {
  HoloCard,
  HoloShowcase,
  requestGyroPermission,
  resetGyroBaseline,
  useGyroscope,
} from '../holo'
import type { HoloPreset } from '../holo'
import { CardBack, CardFront } from '../demo/components/CardFace'
import { Gallery } from '../demo/components/Gallery'
import { PlaygroundBar } from '../demo/components/PlaygroundBar'
import { DEMO_CARDS } from '../demo/data/cards'
import type { DemoCardData } from '../demo/data/cards'
import { DEFAULT_PLAYGROUND_SETTINGS } from '../demo/data/playground'
import type { PlaygroundSettings } from '../demo/data/playground'
import { useI18n } from '../demo/i18n/useI18n'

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

function OriginalsRoutePage() {
  const { t } = useI18n()
  const [settings, setSettings] = useState<PlaygroundSettings>(DEFAULT_PLAYGROUND_SETTINGS)
  const [selectedOriginal, setSelectedOriginal] = useState<DemoCardData | null>(null)
  const [heroPreset, setHeroPreset] = useState<HoloPreset>('prism')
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
  const activeShowcasePreset: HoloPreset = selectedOriginal
    ? settings.presetOverride === 'default'
      ? selectedOriginal.preset
      : settings.presetOverride
    : 'prism'
  const selectedOriginalCopy = selectedOriginal
    ? (t.cards[selectedOriginal.id] ?? selectedOriginal)
    : null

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

          <p className="mt-6 text-xs text-[#7e8490]">{t.hero.hint}</p>
        </div>

        {/* Dedicated Archival Light-Table Stage */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="mh-lighttable relative flex w-full max-w-[370px] items-center justify-center rounded-xl border border-[#2a2d34] bg-[#16181c] p-7 sm:p-9">
            <span className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-[#434854]" />
            <span className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-[#434854]" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[#434854]" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-[#434854]" />

            <div className="w-full max-w-[290px]">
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
            </div>
          </div>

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
        <Gallery
          cards={DEMO_CARDS}
          settings={settings}
          selectedCardId={selectedOriginal?.id ?? null}
          onSelectCard={(card) => {
            triggerMobileGyroOnGesture()
            setSelectedOriginal(card)
          }}
        />
      </section>

      {/* Shared-Element Fullscreen Showcase Modal */}
      <HoloShowcase
        open={selectedOriginal !== null}
        layoutId={selectedOriginal ? `mintholo-card-${selectedOriginal.id}` : 'mintholo-empty'}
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
    </>
  )
}

export const Route = createFileRoute('/originals')({
  component: OriginalsRoutePage,
})

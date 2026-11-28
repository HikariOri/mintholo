import { Compass, RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import type { GyroStatus, HoloPreset } from '../../holo'
import { DEFAULT_PLAYGROUND_SETTINGS } from '../data/playground'
import type { PlaygroundSettings } from '../data/playground'
import { useI18n } from '../i18n/useI18n'

interface PlaygroundBarProps {
  settings: PlaygroundSettings
  onChange: (next: PlaygroundSettings) => void
  gyroStatus: GyroStatus
  onToggleGyro: () => void
}

const PRESET_OPTIONS: Array<HoloPreset | 'default'> = [
  'default',
  'basic',
  'prism',
  'reverse',
  'cosmos',
  'amazing',
  'radiant',
  'v-regular',
  'v-full-art',
  'v-star',
  'rainbow',
  'gold',
  'shiny',
]

export function PlaygroundBar({
  settings,
  onChange,
  gyroStatus,
  onToggleGyro,
}: PlaygroundBarProps) {
  const { t } = useI18n()
  const [expanded, setExpanded] = useState(true)

  const update = <K extends keyof PlaygroundSettings>(
    key: K,
    value: PlaygroundSettings[K],
  ) => {
    onChange({ ...settings, [key]: value })
  }

  return (
    <section
      aria-label={t.playground.ariaLabel}
      className="border-y border-[#2a2d34] bg-[#16181c]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-2.5 text-left"
        >
          <SlidersHorizontal size={15} className="text-[#d8c39e]" />
          <span className="text-sm font-medium text-[#f3efe6]">{t.playground.title}</span>
          <span className="hidden text-xs text-[#7e8490] sm:inline">{t.playground.subtitle}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleGyro}
            disabled={gyroStatus === 'unsupported'}
            title={
              gyroStatus === 'unsupported'
                ? t.playground.gyroUnsupportedTitle
                : t.playground.gyroEnableTitle
            }
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition ${
              settings.gyroscope
                ? 'border-[#d8c39e]/60 bg-[#d8c39e]/15 text-[#f3efe6]'
                : 'border-[#2a2d34] text-[#b9bec8] hover:border-[#434854] hover:text-[#f3efe6] disabled:cursor-not-allowed disabled:opacity-40'
            }`}
          >
            <Compass size={13} />
            <span>
              {gyroStatus === 'unsupported'
                ? t.playground.gyroNA
                : settings.gyroscope
                  ? t.playground.gyroActive
                  : t.playground.gyroEnable}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChange(DEFAULT_PLAYGROUND_SETTINGS)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2a2d34] px-2.5 py-1 text-xs text-[#b9bec8] transition hover:border-[#434854] hover:text-[#f3efe6]"
          >
            <RotateCcw size={12} />
            <span>{t.playground.reset}</span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="rounded-md border border-[#2a2d34] px-2.5 py-1 text-xs text-[#b9bec8] transition hover:border-[#434854] hover:text-[#f3efe6]"
          >
            {expanded ? t.playground.collapse : t.playground.expand}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-[#2a2d34] px-4 py-4 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-[#7e8490]">{t.playground.foilPreset}</span>
            {PRESET_OPTIONS.map((opt) => {
              const active = settings.presetOverride === opt
              const label =
                opt === 'default' ? t.playground.cardDefault : t.presets[opt].label
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update('presetOverride', opt)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition ${
                    active
                      ? 'border-[#d8c39e] bg-[#d8c39e]/15 text-[#f3efe6]'
                      : 'border-[#2a2d34] text-[#9ca3af] hover:border-[#434854] hover:text-[#f3efe6]'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#b9bec8]">{t.playground.stiffness}</span>
                <span className="font-mono text-[#d8c39e]">{settings.spring.stiffness}</span>
              </div>
              <input
                type="range"
                min={60}
                max={380}
                step={10}
                value={settings.spring.stiffness}
                onChange={(e) =>
                  update('spring', {
                    ...settings.spring,
                    stiffness: Number(e.target.value),
                  })
                }
                className="mh-slider"
              />
            </label>

            <label className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#b9bec8]">{t.playground.damping}</span>
                <span className="font-mono text-[#d8c39e]">{settings.spring.damping}</span>
              </div>
              <input
                type="range"
                min={8}
                max={45}
                step={1}
                value={settings.spring.damping}
                onChange={(e) =>
                  update('spring', {
                    ...settings.spring,
                    damping: Number(e.target.value),
                  })
                }
                className="mh-slider"
              />
            </label>

            <label className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#b9bec8]">{t.playground.maxTilt}</span>
                <span className="font-mono text-[#d8c39e]">{settings.maxTilt}°</span>
              </div>
              <input
                type="range"
                min={6}
                max={32}
                step={1}
                value={settings.maxTilt}
                onChange={(e) => update('maxTilt', Number(e.target.value))}
                className="mh-slider"
              />
            </label>

            <label className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#b9bec8]">{t.playground.shineIntensity}</span>
                <span className="font-mono text-[#d8c39e]">
                  {Math.round(settings.shineIntensity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1.5}
                step={0.05}
                value={settings.shineIntensity}
                onChange={(e) => update('shineIntensity', Number(e.target.value))}
                className="mh-slider"
              />
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#2a2d34] pt-3 text-xs text-[#b9bec8]">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={settings.useMask}
                onChange={(e) => update('useMask', e.target.checked)}
                className="h-3.5 w-3.5 rounded border-[#3f444f] bg-[#111214] accent-[#d8c39e]"
              />
              <span>{t.playground.alphaMasks}</span>
            </label>
          </div>
        </div>
      )}
    </section>
  )
}

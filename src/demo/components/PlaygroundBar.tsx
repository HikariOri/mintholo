import { Compass, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { GyroStatus, HoloPreset } from '../../holo'
import { PRESET_META } from '../data/cards'
import { DEFAULT_PLAYGROUND_SETTINGS } from '../data/playground'
import type { PlaygroundSettings } from '../data/playground'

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
  'gold',
  'radiant',
]

export function PlaygroundBar({
  settings,
  onChange,
  gyroStatus,
  onToggleGyro,
}: PlaygroundBarProps) {
  const [expanded, setExpanded] = useState(true)

  const update = <K extends keyof PlaygroundSettings>(
    key: K,
    value: PlaygroundSettings[K],
  ) => {
    onChange({ ...settings, [key]: value })
  }

  return (
    <section
      aria-label="Holographic Physics Playground"
      className="rounded-2xl border border-white/10 bg-slate-900/65 shadow-2xl shadow-black/40 backdrop-blur-xl"
    >
      {/* Bar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
            <SlidersHorizontal size={16} />
          </span>
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-white">
              Physics &amp; Shader Studio
            </h2>
            <p className="text-xs text-slate-400">
              Live-tune spring stiffness, damping, tilt angle, and foil presets
            </p>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleGyro}
            disabled={gyroStatus === 'unsupported'}
            title={
              gyroStatus === 'unsupported'
                ? 'Gyroscope unavailable on this device'
                : 'Enable mobile tilt gyroscope'
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              settings.gyroscope
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40'
            }`}
          >
            <Compass size={14} />
            <span>
              {gyroStatus === 'unsupported'
                ? 'Gyro N/A'
                : settings.gyroscope
                  ? 'Gyro Active'
                  : 'Enable Gyro'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChange(DEFAULT_PLAYGROUND_SETTINGS)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            {expanded ? 'Collapse' : 'Expand'}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-white/10 px-4 py-4 sm:px-5">
          {/* Global Preset Override Pills */}
          <div className="mb-4 flex flex-wrap items-center gap-1.5">
            <span className="mr-1.5 flex items-center gap-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              <Sparkles size={12} className="text-emerald-400" />
              Foil Preset:
            </span>
            {PRESET_OPTIONS.map((opt) => {
              const active = settings.presetOverride === opt
              const label = opt === 'default' ? 'Card Default' : PRESET_META[opt].label
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update('presetOverride', opt)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200 shadow-sm shadow-emerald-500/10'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.08]'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          {/* Sliders Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">Spring Stiffness</span>
                <span className="font-mono text-emerald-300">{settings.spring.stiffness}</span>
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

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">Spring Damping</span>
                <span className="font-mono text-emerald-300">{settings.spring.damping}</span>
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

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">Max Tilt Angle</span>
                <span className="font-mono text-emerald-300">{settings.maxTilt}°</span>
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

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">Shine Intensity</span>
                <span className="font-mono text-emerald-300">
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

          {/* Feature Toggles */}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/8 pt-3 text-xs text-slate-300">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={settings.glare}
                onChange={(e) => update('glare', e.target.checked)}
                className="h-3.5 w-3.5 rounded border-white/20 bg-slate-800 accent-emerald-400"
              />
              <span>Specular Glare Layer</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={settings.useMask}
                onChange={(e) => update('useMask', e.target.checked)}
                className="h-3.5 w-3.5 rounded border-white/20 bg-slate-800 accent-emerald-400"
              />
              <span>Alpha Foil Masks (Reverse / Gold)</span>
            </label>
          </div>
        </div>
      )}
    </section>
  )
}

import type { DemoCardData } from '../data/cards'
import { useI18n } from '../i18n/useI18n'

interface CardFrontProps {
  card: DemoCardData
}

export function CardFront({ card }: CardFrontProps) {
  const { t } = useI18n()
  const copy = t.cards[card.id] ?? card

  if (card.frameStyle === 'framed') {
    return (
      <div className="relative flex h-full w-full flex-col bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-[6.4%] text-slate-100">
        {/* Metallic inner hairline */}
        <div className="pointer-events-none absolute inset-[2.6%] rounded-[4.2%/3%] border border-white/20" />

        {/* Header */}
        <div className="relative z-10 mb-[3.2%] flex items-baseline justify-between px-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[13px] font-bold tracking-tight text-white sm:text-[14px]">
              {copy.name}
            </span>
            <span className="text-[9px] font-medium uppercase tracking-wider text-slate-400">
              {copy.subtitle}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[9px] font-semibold text-emerald-300/80">
              {t.cardFace.powerLabel}
            </span>
            <span className="font-mono text-[13px] font-bold text-white">{card.power}</span>
          </div>
        </div>

        {/* Artwork Window (aligned with /masks/reverse-frame.png cutout) */}
        <div className="relative w-full flex-[1.08] overflow-hidden rounded-[4.2%] border border-white/25 bg-slate-950 shadow-inner">
          <img
            src={card.image}
            alt={`${copy.name} — ${copy.subtitle}`}
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/30" />
        </div>

        {/* Lower Foil Body */}
        <div className="relative z-10 mt-[4.5%] flex flex-[0.78] flex-col justify-between rounded-[4%] border border-white/12 bg-slate-950/65 p-[5.5%] backdrop-blur-[2px]">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span
                className="rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-semibold tracking-widest uppercase"
                style={{
                  borderColor: `${card.accent}55`,
                  color: card.accent,
                  backgroundColor: `${card.accent}18`,
                }}
              >
                {copy.element}
              </span>
              <span className="font-mono text-[9px] tracking-wider text-slate-400">
                {copy.rarity}
              </span>
            </div>
            <p className="text-[10.5px] leading-relaxed text-slate-300/90 sm:text-[11px]">
              {copy.flavor}
            </p>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[8.5px] text-slate-400">
            <span>MINTHOLO // {card.number}</span>
            <span className="text-emerald-300/90">{t.cardFace.firstEdition}</span>
          </div>
        </div>
      </div>
    )
  }

  // Full-Art Collector Layout
  return (
    <div className="relative h-full w-full bg-slate-950 text-white">
      <img
        src={card.image}
        alt={`${copy.name} — ${copy.subtitle}`}
        draggable={false}
        className="h-full w-full object-cover object-center"
      />

      {/* Subtle legibility vignettes */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent via-40% to-black/85" />

      {/* Outer silver-foil micro-bezel */}
      <div className="pointer-events-none absolute inset-[2.6%] rounded-[4.2%/3%] border border-white/25" />

      {/* Top Overlay Header */}
      <div className="absolute inset-x-[6%] top-[4.8%] flex items-start justify-between">
        <div>
          <div className="text-[15px] font-bold leading-none tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-[16px]">
            {copy.name}
          </div>
          <div className="mt-1 text-[9.5px] font-medium tracking-widest text-white/80 uppercase drop-shadow">
            {copy.subtitle}
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 backdrop-blur-md">
          <span className="text-[8.5px] font-semibold tracking-wider text-white/70">
            {t.cardFace.powerLabel}
          </span>
          <span className="font-mono text-[12px] font-bold" style={{ color: card.accent }}>
            {card.power}
          </span>
        </div>
      </div>

      {/* Bottom Glassmorphic Lore Plate */}
      <div className="absolute inset-x-[5.5%] bottom-[4.8%] rounded-[10px] border border-white/15 bg-black/50 p-[4.5%] backdrop-blur-md">
        <div className="mb-1 flex items-center justify-between">
          <span
            className="font-mono text-[8.5px] font-semibold tracking-widest uppercase"
            style={{ color: card.accent }}
          >
            ◆ {copy.rarity}
          </span>
          <span className="font-mono text-[8.5px] text-white/60">{card.number}</span>
        </div>
        <p className="line-clamp-2 text-[10px] leading-snug text-slate-200/90 sm:text-[10.5px]">
          {copy.flavor}
        </p>
      </div>
    </div>
  )
}

export function CardBack() {
  const { t } = useI18n()

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080d14] p-[6%]">
      {/* Deep radial ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(52,211,153,0.22) 0%, rgba(15,23,42,0.85) 55%, #05080d 100%)',
        }}
      />

      {/* Geometric Guilloché Pattern */}
      <svg
        viewBox="0 0 300 420"
        className="relative z-10 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mh-back-grad" x1="0" y1="0" x2="300" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>

        <rect
          x="10"
          y="10"
          width="280"
          height="400"
          rx="16"
          stroke="url(#mh-back-grad)"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <rect
          x="19"
          y="19"
          width="262"
          height="382"
          rx="11"
          stroke="url(#mh-back-grad)"
          strokeWidth="0.75"
          strokeOpacity="0.35"
          strokeDasharray="4 4"
        />

        <circle cx="150" cy="210" r="96" stroke="url(#mh-back-grad)" strokeWidth="0.8" strokeOpacity="0.32" />
        <circle cx="150" cy="210" r="76" stroke="url(#mh-back-grad)" strokeWidth="1.2" strokeOpacity="0.55" />
        <circle cx="150" cy="210" r="56" stroke="url(#mh-back-grad)" strokeWidth="0.75" strokeOpacity="0.35" />

        <line x1="150" y1="42" x2="150" y2="378" stroke="url(#mh-back-grad)" strokeWidth="0.6" strokeOpacity="0.24" />
        <line x1="36" y1="210" x2="264" y2="210" stroke="url(#mh-back-grad)" strokeWidth="0.6" strokeOpacity="0.24" />

        <polygon
          points="150,148 196,210 150,272 104,210"
          fill="rgba(16, 185, 129, 0.14)"
          stroke="url(#mh-back-grad)"
          strokeWidth="1.8"
        />
        <polygon
          points="150,168 180,210 150,252 120,210"
          fill="rgba(52, 211, 153, 0.2)"
          stroke="#a7f3d0"
          strokeWidth="1"
        />
        <circle cx="150" cy="210" r="9" fill="#6ee7b7" />

        <polygon points="36,36 44,44 36,52 28,44" fill="#34d399" fillOpacity="0.65" />
        <polygon points="264,36 272,44 264,52 256,44" fill="#38bdf8" fillOpacity="0.65" />
        <polygon points="36,368 44,376 36,384 28,376" fill="#38bdf8" fillOpacity="0.65" />
        <polygon points="264,368 272,376 264,384 256,376" fill="#a78bfa" fillOpacity="0.65" />

        <text
          x="150"
          y="332"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="14"
          fontWeight="700"
          letterSpacing="6"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          MINTHOLO
        </text>
        <text
          x="150"
          y="350"
          textAnchor="middle"
          fill="#6ee7b7"
          fillOpacity="0.7"
          fontSize="8"
          letterSpacing="3"
          fontFamily="ui-monospace, monospace"
        >
          {t.cardFace.backSubtitle}
        </text>
      </svg>
    </div>
  )
}

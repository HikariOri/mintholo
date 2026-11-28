# MintHolo

**English** | [简体中文](./README.zh-CN.md) | [日本語](./README.ja.md)

Pure CSS holographic foil shaders + spring-physics 3D trading card interaction engine built with **React 19**, **TypeScript**, **Vite**, **Motion**, and **Tailwind CSS** — zero WebGL required.

## Features

- **Zero Re-render 60fps Tilt**: Pointer and gyroscope coordinates flow through `MotionValue -> useSpring -> CSS custom properties` directly on the card DOM node without triggering React re-renders.
- **6 Pure CSS Holographic Presets**:
  - `basic` — Clean satin laminate with diagonal specular sweep
  - `prism` — Dual opposing rainbow diffraction gratings with micro-grain sparkle
  - `reverse` — Reverse Holo using Safari-safe Alpha-channel PNG masks (`mask-mode: alpha`)
  - `cosmos` — Counter-scrolling dual starfield planes over nebula gradients
  - `gold` — Secret Gold obsidian-gold metallic foil with guilloché alpha etch mask
  - `radiant` — Intersecting ±45° diamond prism lattice with chrome cross-flash
- **Shared-Element Showcase & 3D Flip**: Click any gallery card to smoothly zoom into a centered `HoloShowcase` inspection modal (`layoutId`), double-click or press `F` to flip 180°, press `Esc` to dismiss.
- **Live Physics & Shader Studio**: Real-time sliders for spring stiffness, damping, max tilt angle, shine intensity, specular glare, alpha masks, and mobile gyroscope tilt (including iOS 13+ permission handling).
- **Accessible & Library-Ready**: Respects `prefers-reduced-motion: reduce`, avoids `preserve-3d` + `overflow: hidden` flattening pitfalls, and isolates the core engine in `src/holo/` for future npm packaging.

## Project Structure

```text
mintholo/
├── public/
│   ├── cards/        # Full-art collector card illustrations
│   ├── masks/        # Alpha-channel PNG masks (reverse-frame.png, gold-etch.png)
│   └── textures/     # Seamless foil grain & cosmos starfield textures
└── src/
    ├── holo/         # Core engine (decoupled, ready for npm extraction)
    │   ├── components/   # HoloCard.tsx, HoloShowcase.tsx
    │   ├── hooks/        # useCardTilt.ts, useGyroscope.ts
    │   ├── styles/       # base.css + presets/*.css
    │   ├── types.ts
    │   └── index.ts
    └── demo/         # Showcase site (Gallery, PlaygroundBar, CardFace, App)
```

## Quick Start

```bash
pnpm install
pnpm run dev
```

Build & lint:

```bash
pnpm run lint
pnpm run build
```

## Inspiration

Inspired by [simeydotme/pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) and [simeydotme/hover-tilt](https://github.com/simeydotme/hover-tilt).

## License

[MIT](./LICENSE)

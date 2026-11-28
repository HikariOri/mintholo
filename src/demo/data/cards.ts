import type { HoloPreset } from '../../holo'

export interface DemoCardData {
  id: string
  number: string
  name: string
  subtitle: string
  rarity: string
  element: string
  power: number
  preset: HoloPreset
  image: string
  maskUrl?: string
  frameStyle: 'full-art' | 'framed'
  accent: string
  flavor: string
  techniqueNote: string
}

export const PRESET_META: Record<
  HoloPreset,
  { label: string; badge: string; description: string }
> = {
  basic: {
    label: 'Basic Satin',
    badge: 'Satin Coat',
    description: 'Clean laminated finish with a soft diagonal specular sweep.',
  },
  prism: {
    label: 'Prism Grating',
    badge: 'Holo Rare',
    description: 'Dual opposing rainbow diffraction gratings + foil micro-grain.',
  },
  reverse: {
    label: 'Reverse Holo',
    badge: 'Alpha Mask',
    description: 'Safari-safe Alpha PNG mask confines metallic foil to the frame.',
  },
  cosmos: {
    label: 'Cosmos Galaxy',
    badge: 'Cosmos Foil',
    description: 'Counter-scrolling dual starfield planes over nebula gradients.',
  },
  gold: {
    label: 'Secret Gold',
    badge: 'Etched Gold',
    description: 'Obsidian-gold metallic sheen with guilloché alpha etch mask.',
  },
  radiant: {
    label: 'Radiant Diamond',
    badge: 'Radiant',
    description: 'Intersecting ±45° diamond prism bars with chrome cross-flash.',
  },
}

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const DEMO_CARDS: DemoCardData[] = [
  {
    id: 'prism-drake',
    number: 'MH-001',
    name: 'Aurelia',
    subtitle: 'Prism Sovereign',
    rarity: 'HOLO RARE',
    element: 'PRISM',
    power: 320,
    preset: 'prism',
    image: asset('cards/prism-drake.jpg'),
    frameStyle: 'full-art',
    accent: '#34d399',
    flavor: 'Refracts twilight into seven spectral blades before a single wingbeat lands.',
    techniqueNote: 'Dual repeating-linear-gradient + color-dodge + exclusion interference.',
  },
  {
    id: 'cosmos-fox',
    number: 'MH-002',
    name: 'Vespera',
    subtitle: 'Astral Kitsune',
    rarity: 'COSMOS FOIL',
    element: 'ASTRAL',
    power: 290,
    preset: 'cosmos',
    image: asset('cards/cosmos-fox.jpg'),
    frameStyle: 'full-art',
    accent: '#38bdf8',
    flavor: 'Nine tails braided from collapsed nebulae that shimmer as the observer turns.',
    techniqueNote: 'Two counter-scrolling seamless starfield textures + plus-lighter bokeh.',
  },
  {
    id: 'gold-sentinel',
    number: 'MH-003',
    name: 'Solarius',
    subtitle: 'Obsidian Sentinel',
    rarity: 'SECRET GOLD',
    element: 'SOLAR',
    power: 360,
    preset: 'gold',
    image: asset('cards/gold-sentinel.jpg'),
    maskUrl: asset('masks/gold-etch.png'),
    frameStyle: 'full-art',
    accent: '#fbbf24',
    flavor: 'Forged in volcanic glass and gilded with ancient guilloché light-seals.',
    techniqueNote: 'Hammered gold ridges + alpha guilloché filigree mask + amber glare.',
  },
  {
    id: 'reverse-spirit',
    number: 'MH-004',
    name: 'Sylvanus',
    subtitle: 'Verdant Antler',
    rarity: 'REVERSE HOLO',
    element: 'FLORA',
    power: 240,
    preset: 'reverse',
    image: asset('cards/reverse-spirit.jpg'),
    maskUrl: asset('masks/reverse-frame.png'),
    frameStyle: 'framed',
    accent: '#6ee7b7',
    flavor: 'Where moonlight touches the silver bezel, the sanctuary awakens in emerald.',
    techniqueNote: 'Alpha PNG window cutout keeps artwork crisp while the metallic border gleams.',
  },
  {
    id: 'radiant-mantis',
    number: 'MH-005',
    name: 'Valkyrie',
    subtitle: 'Neon Mantis',
    rarity: 'RADIANT PRISM',
    element: 'CYBER',
    power: 310,
    preset: 'radiant',
    image: asset('cards/radiant-mantis.jpg'),
    frameStyle: 'full-art',
    accent: '#f472b6',
    flavor: 'Slices through cross-polarized light beams at sub-millisecond reflexes.',
    techniqueNote: 'Intersecting +45° / -45° diffraction lattice with opposing parallax.',
  },
  {
    id: 'basic-owl',
    number: 'MH-006',
    name: 'Chronos',
    subtitle: 'Astrolabe Owl',
    rarity: 'SATIN EDITION',
    element: 'AETHER',
    power: 210,
    preset: 'basic',
    image: asset('cards/basic-owl.jpg'),
    frameStyle: 'framed',
    accent: '#cbd5e1',
    flavor: 'Keeps silent watch over the brass meridian under a soft satin glaze.',
    techniqueNote: 'Lightweight satin laminate sweep + dynamic radial glare coating.',
  },
]

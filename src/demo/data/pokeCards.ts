import type { HoloClipVariant, HoloPreset } from '../../holo'
import rawCards from './poke-cards.json'

export interface RawPokeCard {
  id: string
  set: string
  name: string
  supertype: string
  subtypes?: string[]
  types?: string[]
  number: string
  rarity: string
  images: {
    small: string
    large: string
  }
}

export interface PokeCardItem extends RawPokeCard {
  preset: HoloPreset
  sectionId: PokeSectionId
  clipVariant: HoloClipVariant
  isReverse?: boolean
  maskUrl?: string
}

export type PokeSectionId =
  | 'common'
  | 'reverse'
  | 'holo'
  | 'cosmos'
  | 'amazing'
  | 'radiant'
  | 'trainer-gallery-holo'
  | 'v'
  | 'v-full-art'
  | 'v-alt'
  | 'v-max'
  | 'v-max-alt'
  | 'v-star'
  | 'trainer-full-art'
  | 'rainbow'
  | 'gold'
  | 'trainer-gallery-v'
  | 'shiny-vault'

export interface PokeSection {
  id: PokeSectionId
  preset: HoloPreset
  cards: PokeCardItem[]
}

export const POKE_CARD_BACK_URL =
  'https://tcg.pokemon.com/assets/img/global/tcg-card-back-2x.jpg'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
const allRaw = rawCards as RawPokeCard[]

function resolveClipVariant(c: RawPokeCard, preset: HoloPreset): HoloClipVariant {
  if (
    preset !== 'prism' &&
    preset !== 'cosmos' &&
    preset !== 'reverse' &&
    preset !== 'radiant' &&
    preset !== 'amazing' &&
    preset !== 'shiny'
  ) {
    return 'none'
  }
  // Full-art Shiny V / VMAX don't clip to small art window
  const subs = (c.subtypes ?? []).map((s) => s.toLowerCase())
  if (subs.includes('v') || subs.includes('vmax') || subs.includes('vstar')) {
    return 'none'
  }
  if (c.supertype.toLowerCase() === 'trainer' || subs.includes('supporter') || subs.includes('item')) {
    return 'trainer'
  }
  if (subs.some((s) => s.startsWith('stage'))) {
    return 'stage'
  }
  return 'basic'
}

function tagCards(
  slice: RawPokeCard[],
  sectionId: PokeSectionId,
  preset: HoloPreset,
  opts?: { isReverse?: boolean; maskPath?: string; noClip?: boolean },
): PokeCardItem[] {
  return slice.map((c) => ({
    ...c,
    sectionId,
    preset,
    clipVariant: opts?.noClip ? 'none' : resolveClipVariant(c, preset),
    isReverse: opts?.isReverse,
    maskUrl: opts?.maskPath ? asset(opts.maskPath) : undefined,
  }))
}

export const POKE_SHOWCASE_CARD: PokeCardItem = {
  ...allRaw[0],
  sectionId: 'gold',
  preset: 'gold',
  clipVariant: 'none',
}

export const POKE_SECTIONS: PokeSection[] = [
  {
    id: 'common',
    preset: 'basic',
    cards: tagCards(allRaw.slice(1, 4), 'common', 'basic'),
  },
  {
    id: 'reverse',
    preset: 'reverse',
    cards: tagCards(
      [...allRaw.slice(4, 7), ...allRaw.slice(70, 76)],
      'reverse',
      'reverse',
      { isReverse: true },
    ),
  },
  {
    id: 'holo',
    preset: 'prism',
    cards: tagCards(allRaw.slice(7, 13), 'holo', 'prism'),
  },
  {
    id: 'cosmos',
    preset: 'cosmos',
    cards: tagCards(allRaw.slice(13, 16), 'cosmos', 'cosmos'),
  },
  {
    id: 'amazing',
    preset: 'amazing',
    cards: tagCards(allRaw.slice(76, 85), 'amazing', 'amazing'),
  },
  {
    id: 'radiant',
    preset: 'radiant',
    cards: tagCards(allRaw.slice(16, 19), 'radiant', 'radiant'),
  },
  {
    id: 'trainer-gallery-holo',
    preset: 'prism',
    cards: tagCards(allRaw.slice(19, 22), 'trainer-gallery-holo', 'prism', { noClip: true }),
  },
  {
    id: 'v',
    preset: 'v-regular',
    cards: tagCards(allRaw.slice(22, 25), 'v', 'v-regular'),
  },
  {
    id: 'v-full-art',
    preset: 'v-full-art',
    cards: tagCards(allRaw.slice(25, 28), 'v-full-art', 'v-full-art'),
  },
  {
    id: 'v-alt',
    preset: 'v-full-art',
    // Includes indices 28..37 so all 91 cards from cards.json are represented
    cards: tagCards(allRaw.slice(28, 37), 'v-alt', 'v-full-art'),
  },
  {
    id: 'v-max',
    preset: 'v-full-art',
    cards: tagCards(allRaw.slice(37, 40), 'v-max', 'v-full-art'),
  },
  {
    id: 'v-max-alt',
    preset: 'rainbow',
    cards: tagCards(allRaw.slice(40, 43), 'v-max-alt', 'rainbow'),
  },
  {
    id: 'v-star',
    preset: 'v-star',
    cards: tagCards(allRaw.slice(43, 46), 'v-star', 'v-star'),
  },
  {
    id: 'trainer-full-art',
    preset: 'v-full-art',
    cards: tagCards(allRaw.slice(46, 52), 'trainer-full-art', 'v-full-art'),
  },
  {
    id: 'rainbow',
    preset: 'rainbow',
    cards: tagCards(allRaw.slice(52, 58), 'rainbow', 'rainbow'),
  },
  {
    id: 'gold',
    preset: 'gold',
    cards: tagCards(allRaw.slice(58, 64), 'gold', 'gold'),
  },
  {
    id: 'trainer-gallery-v',
    preset: 'v-full-art',
    cards: tagCards(allRaw.slice(64, 70), 'trainer-gallery-v', 'v-full-art'),
  },
  {
    id: 'shiny-vault',
    preset: 'shiny',
    cards: tagCards(allRaw.slice(85, 91), 'shiny-vault', 'shiny'),
  },
]

export const ALL_POKE_CARDS: PokeCardItem[] = [
  POKE_SHOWCASE_CARD,
  ...POKE_SECTIONS.flatMap((s) => s.cards),
]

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
  resolvedRarity: string
  isReverse?: boolean
  maskUrl?: string
  foilTextureUrl?: string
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

const POKE_HOLO_CDN = 'https://poke-holo.b-cdn.net'
const allRaw = rawCards as RawPokeCard[]

/**
 * SWSH Promo foil style overrides (mirrors simeydotme/pokemon-cards-css promos.json)
 */
const PROMO_STYLES: Record<string, { style: string; etch: string }> = {
  'swshp-SWSH012': { style: 'Cosmos', etch: 'Holo' },
  'swshp-SWSH127': { style: 'Cosmos', etch: 'Holo' },
  'swshp-SWSH179': { style: 'SunPillar', etch: 'Etched' },
  'swshp-SWSH180': { style: 'SwSecret', etch: 'Etched' },
  'swshp-SWSH181': { style: 'SunPillar', etch: 'Etched' },
  'swshp-SWSH182': { style: 'SwSecret', etch: 'Etched' },
  'swshp-SWSH183': { style: 'SunPillar', etch: 'Etched' },
  'swshp-SWSH184': { style: 'SwSecret', etch: 'Etched' },
  'swshp-SWSH214': { style: 'SunPillar', etch: 'Etched' },
}

/**
 * Alternate Art card IDs (mirrors simeydotme/pokemon-cards-css alternate-arts.json)
 */
const ALTERNATE_ARTS = new Set<string>([
  'swshp-SWSH179',
  'swshp-SWSH180',
  'swshp-SWSH181',
  'swshp-SWSH182',
  'swshp-SWSH183',
  'swshp-SWSH184',
  'swsh7-215',
  'swsh8-245',
  'swsh8-270',
  'swsh8-271',
  'swsh9tg-TG16',
  'swsh9tg-TG17',
  'swsh9tg-TG18',
  'swsh9tg-TG19',
  'swsh10-177',
  'swsh11-186',
  'swsh11tg-TG16',
  'swsh11tg-TG17',
])

/**
 * Resolves per-card foil & alpha-channel mask WebP URLs on poke-holo.b-cdn.net
 * using the exact resolution rules from pokemon-cards-css CardProxy.svelte.
 */
function resolveFoilAndMaskUrls(
  c: RawPokeCard,
  opts?: { isReverse?: boolean; skipMask?: boolean },
): { maskUrl?: string; foilTextureUrl?: string; resolvedRarity: string } {
  if (opts?.skipMask) {
    return { resolvedRarity: c.rarity }
  }

  const { id, number, set, subtypes, supertype } = c
  let rarity = c.rarity

  if (!rarity || !subtypes || !supertype || !set || !number) {
    return { resolvedRarity: rarity }
  }

  const isShiny = number.toLowerCase().startsWith('sv')
  const isGallery = /^[tg]g/i.test(number)
  const isAlternate = ALTERNATE_ARTS.has(id) && !isShiny && !isGallery
  const isPromo = set === 'swshp'

  if (opts?.isReverse) {
    rarity = `${rarity} Reverse Holo`
  }

  if (isGallery) {
    if (rarity.startsWith('Trainer Gallery')) {
      rarity = rarity.replace(/Trainer Gallery\s*/, '')
    }
    if (rarity.includes('Rare Holo V') && subtypes.includes('VMAX')) {
      rarity = 'Rare Holo VMAX'
    }
    if (rarity.includes('Rare Holo V') && subtypes.includes('VSTAR')) {
      rarity = 'Rare Holo VSTAR'
    }
  }

  if (isPromo) {
    if (id === 'swshp-SWSH076' || id === 'swshp-SWSH077') {
      rarity = 'Rare Secret'
    } else if (subtypes.includes('V')) {
      rarity = 'Rare Holo V'
    } else if (subtypes.includes('V-UNION')) {
      rarity = 'Rare Holo VUNION'
    } else if (subtypes.includes('VMAX')) {
      rarity = 'Rare Holo VMAX'
    } else if (subtypes.includes('VSTAR')) {
      rarity = 'Rare Holo VSTAR'
    } else if (subtypes.includes('Radiant')) {
      rarity = 'Radiant Rare'
    }
  }

  let etch = 'holo'
  let style = 'reverse'

  const fRarity = rarity.toLowerCase()
  const fNumber = number.toString().toLowerCase().replace('swsh', '').padStart(3, '0')
  const fSet = set.toString().toLowerCase().replace(/(tg|gg|sv)/, '')

  if (fRarity === 'rare holo') {
    style = 'swholo'
  }

  if (fRarity === 'rare holo cosmos') {
    style = 'cosmos'
  }

  if (fRarity === 'radiant rare') {
    etch = 'etched'
    style = 'radiantholo'
  }

  if (fRarity === 'rare holo v' || fRarity === 'rare holo vunion' || fRarity === 'basic v') {
    etch = 'holo'
    style = 'sunpillar'
  }

  if (fRarity === 'rare holo vmax' || fRarity === 'rare ultra' || fRarity === 'rare holo vstar') {
    etch = 'etched'
    style = 'sunpillar'
  }

  if (fRarity === 'amazing rare' || fRarity === 'rare rainbow' || fRarity === 'rare secret') {
    etch = 'etched'
    style = 'swsecret'
  }

  if (isShiny) {
    etch = 'etched'
    style = 'sunpillar'
    if (fRarity === 'rare shiny v' || (fRarity === 'rare holo v' && fNumber.startsWith('sv'))) {
      rarity = 'Rare Shiny V'
    }
    if (fRarity === 'rare shiny vmax' || (fRarity === 'rare holo vmax' && fNumber.startsWith('sv'))) {
      style = 'swsecret'
      rarity = 'Rare Shiny VMAX'
    }
  }

  if (isGallery) {
    etch = 'holo'
    style = 'rainbow'
    if (fRarity.includes('rare holo v') || fRarity.includes('rare ultra')) {
      etch = 'etched'
      style = 'sunpillar'
    }
    if (fRarity.includes('rare secret')) {
      etch = 'etched'
      style = 'swsecret'
    }
  }

  if (isAlternate) {
    etch = 'etched'
    if (subtypes.includes('VMAX')) {
      style = 'swsecret'
      rarity = 'Rare Rainbow Alt'
    } else {
      style = 'sunpillar'
    }
  }

  if (isPromo) {
    const promoStyle = PROMO_STYLES[id]
    if (promoStyle) {
      style = promoStyle.style.toLowerCase()
      etch = promoStyle.etch.toLowerCase()
      if (style === 'swholo') {
        rarity = 'Rare Holo'
      } else if (style === 'cosmos') {
        rarity = 'Rare Holo Cosmos'
      }
    }
  }

  const filename = `${fNumber}_foil_${etch}_${style}_2x.webp`
  return {
    maskUrl: `${POKE_HOLO_CDN}/foils/${fSet}/masks/upscaled/${filename}`,
    foilTextureUrl: `${POKE_HOLO_CDN}/foils/${fSet}/foils/upscaled/${filename}`,
    resolvedRarity: rarity,
  }
}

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
  opts?: { isReverse?: boolean; noClip?: boolean },
): PokeCardItem[] {
  const skipMask = preset === 'basic'
  return slice.map((c) => {
    const { maskUrl, foilTextureUrl, resolvedRarity } = resolveFoilAndMaskUrls(c, {
      isReverse: opts?.isReverse,
      skipMask,
    })
    return {
      ...c,
      sectionId,
      preset,
      clipVariant: opts?.noClip ? 'none' : resolveClipVariant(c, preset),
      resolvedRarity,
      isReverse: opts?.isReverse,
      maskUrl,
      foilTextureUrl,
    }
  })
}

export const POKE_SHOWCASE_CARD: PokeCardItem = {
  ...allRaw[0],
  sectionId: 'gold',
  preset: 'gold',
  clipVariant: 'none',
  ...resolveFoilAndMaskUrls(allRaw[0]),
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

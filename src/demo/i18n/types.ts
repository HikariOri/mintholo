import type { HoloPreset, HoloShowcaseLabels } from '../../holo'
import type { PokeSectionId } from '../data/pokeCards'

export type Locale = 'en' | 'zh' | 'ja'

export interface LocalizedCardCopy {
  name: string
  subtitle: string
  rarity: string
  element: string
  flavor: string
  techniqueNote: string
}

export interface LocaleDictionary {
  meta: {
    htmlLang: string
    title: string
  }
  nav: {
    tag: string
    perfBadge: string
    gallery: string
  }
  hero: {
    pill: string
    titleLead: string
    titleHighlight: string
    description: string
    presetLabel: string
    hint: string
    flipToBack: string
    showFront: string
    featuredAriaLabel: string
  }
  playground: {
    ariaLabel: string
    title: string
    subtitle: string
    gyroUnsupportedTitle: string
    gyroEnableTitle: string
    gyroNA: string
    gyroActive: string
    gyroEnable: string
    reset: string
    collapse: string
    expand: string
    foilPreset: string
    cardDefault: string
    stiffness: string
    damping: string
    maxTilt: string
    shineIntensity: string
    specularGlare: string
    alphaMasks: string
  }
  gallery: {
    title: string
    subtitleBefore: string
    subtitleMiddle: string
    subtitleAfter: string
    countSuffix: string
    inspectTitle: string
    inspectAriaPrefix: string
  }
  cardFace: {
    powerLabel: string
    firstEdition: string
    backSubtitle: string
  }
  showcase: Required<HoloShowcaseLabels>
  footer: {
    coreBefore: string
    coreAfter: string
    techNote: string
  }
  presets: Record<HoloPreset, { label: string; badge: string; description: string }>
  cards: Record<string, LocalizedCardCopy>
  poke: {
    tabPokemon: string
    tabOriginals: string
    searchPlaceholder: string
    searchResults: string
    clearSearch: string
    noResults: string
    cardsUnit: string
    sections: Record<PokeSectionId, { title: string; description: string }>
  }
}

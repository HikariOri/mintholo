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
    tabStudio: string
    searchPlaceholder: string
    searchResults: string
    clearSearch: string
    noResults: string
    cardsUnit: string
    sections: Record<PokeSectionId, { title: string; description: string }>
  }
  studio: {
    title: string
    subtitle: string
    copied: string
    tabs: {
      dissector: string
      workbench: string
      sandbox: string
      matrix: string
    }
    triptych: {
      art: string
      mask: string
      foil: string
      fallback: string
      open: string
    }
    dissector: {
      hintFlat: string
      hintExploded: string
      explodeBtn: string
      collapseBtn: string
      spacingLabel: string
      l0: string
      l1: string
      l2: string
      l3: string
      l4: string
      noMask: string
      noFoil: string
      triptychTitle: string
    }
    workbench: {
      searchPlaceholder: string
      useMaskLabel: string
      sendToDissector: string
      selectorLabel: string
      blendLabel: string
      texturesLabel: string
      importReqLabel: string
      copyCss: string
    }
    sandbox: {
      title: string
      desc: string
      stageHint: string
      dropArt: string
      dropMask: string
      dropFoil: string
      dropHint: string
      optionalMask: string
      optionalFoil: string
      clearMask: string
      resetDemo: string
      rarityLabel: string
      frameLabel: string
      schemaLabel: string
      copyJson: string
    }
    matrix: {
      texturesTitle: string
      cardsTitle: string
      searchPlaceholder: string
      allSections: string
      colArt: string
      colName: string
      colSection: string
      colRarity: string
      colAssets: string
      colAction: string
      previewTriptych: string
      dissectBtn: string
    }
    blender: {
      exportBtn: string
      exportShort: string
      fetching: string
      converting: string
      packaging: string
      done: string
      error: string
    }
  }
}

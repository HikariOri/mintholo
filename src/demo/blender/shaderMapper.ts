import cosmosBottomTex from '../../holo/assets/textures/cosmos-bottom.png'
import cosmosMiddleTex from '../../holo/assets/textures/cosmos-middle-trans.png'
import cosmosTopTex from '../../holo/assets/textures/cosmos-top-trans.png'
import geometricTex from '../../holo/assets/textures/geometric.png'
import glitterTex from '../../holo/assets/textures/glitter.png'
import grainTex from '../../holo/assets/textures/grain.webp'
import illusionTex from '../../holo/assets/textures/illusion.png'
import metalTex from '../../holo/assets/textures/metal.png'

export type BlenderShaderFamily =
  | 'MH_Basic'
  | 'MH_RegularHolo'
  | 'MH_Cosmos'
  | 'MH_Reverse'
  | 'MH_Radiant'
  | 'MH_SunpillarEtched'
  | 'MH_GlitterSecret'

export interface BlenderCardInput {
  id: string
  name: string
  set: string
  number: string
  supertype: string
  subtypes: string[]
  rarity: string
  frontUrl: string
  maskUrl?: string
  foilUrl?: string
  clipVariant?: 'none' | 'basic' | 'stage' | 'trainer'
}

export interface SharedTextureRef {
  key: string
  filename: string
  url: string
}

export interface BlenderSceneManifest {
  schemaVersion: '1.0'
  generator: 'MintHolo'
  card: {
    id: string
    name: string
    set: string
    number: string
    supertype: string
    subtypes: string[]
    rarity: string
    shaderFamily: BlenderShaderFamily
    clipVariant: 'none' | 'basic' | 'stage' | 'trainer'
  }
  geometry: {
    widthMm: number
    heightMm: number
    thicknessMm: number
    cornerRadiusMm: number
    bevelSegments: number
  }
  textures: {
    front: string
    back: string
    mask: string | null
    foil: string | null
    shared: Record<string, string>
  }
  shaderParams: {
    holoIntensity: number
    foilBumpStrength: number
    coatWeight: number
    coatRoughness: number
    metallic: number
    baseRoughness: number
    rainbowAngleDeg: number
    goldTint: boolean
    pastelRainbow: boolean
  }
  scene: {
    engine: 'CYCLES'
    addStudioLights: boolean
    addCamera: boolean
    addTurntableAnimation: boolean
    animationFrames: number
  }
}

export function resolveBlenderShaderFamily(rarity: string): BlenderShaderFamily {
  const r = rarity.toLowerCase()
  if (r.includes('reverse')) return 'MH_Reverse'
  if (r.includes('cosmos')) return 'MH_Cosmos'
  if (r.includes('radiant')) return 'MH_Radiant'
  if (r.includes('secret') || r.includes('rainbow') || r.includes('amazing')) {
    return 'MH_GlitterSecret'
  }
  if (r.includes('v') || r.includes('ultra') || r.includes('shiny')) {
    return 'MH_SunpillarEtched'
  }
  if (r.includes('holo')) return 'MH_RegularHolo'
  return 'MH_Basic'
}

export function resolveSharedTexturesForFamily(
  family: BlenderShaderFamily,
): SharedTextureRef[] {
  switch (family) {
    case 'MH_Cosmos':
      return [
        { key: 'cosmosBottom', filename: 'cosmos-bottom.png', url: cosmosBottomTex },
        { key: 'cosmosMiddle', filename: 'cosmos-middle-trans.png', url: cosmosMiddleTex },
        { key: 'cosmosTop', filename: 'cosmos-top-trans.png', url: cosmosTopTex },
      ]
    case 'MH_Reverse':
      return [{ key: 'metal', filename: 'metal.png', url: metalTex }]
    case 'MH_Radiant':
      return [{ key: 'glitter', filename: 'glitter.png', url: glitterTex }]
    case 'MH_SunpillarEtched':
      return [
        { key: 'grain', filename: 'grain.png', url: grainTex },
        { key: 'illusion', filename: 'illusion.png', url: illusionTex },
      ]
    case 'MH_GlitterSecret':
      return [
        { key: 'glitter', filename: 'glitter.png', url: glitterTex },
        { key: 'geometric', filename: 'geometric.png', url: geometricTex },
      ]
    default:
      return []
  }
}

export function buildSceneManifest(input: BlenderCardInput): {
  manifest: BlenderSceneManifest
  sharedTextures: SharedTextureRef[]
} {
  const family = resolveBlenderShaderFamily(input.rarity)
  const sharedTextures = resolveSharedTexturesForFamily(family)
  const r = input.rarity.toLowerCase()
  const isGold = r.includes('secret')
  const isRainbow = r.includes('rainbow')
  const isRadiant = r.includes('radiant')

  const sharedMap: Record<string, string> = {}
  for (const t of sharedTextures) {
    sharedMap[t.key] = `textures/${t.filename}`
  }

  const manifest: BlenderSceneManifest = {
    schemaVersion: '1.0',
    generator: 'MintHolo',
    card: {
      id: input.id,
      name: input.name,
      set: input.set,
      number: input.number,
      supertype: input.supertype,
      subtypes: input.subtypes,
      rarity: input.rarity,
      shaderFamily: family,
      clipVariant: input.clipVariant ?? 'none',
    },
    geometry: {
      widthMm: 63.0,
      heightMm: 88.0,
      thicknessMm: 0.35,
      cornerRadiusMm: 3.0,
      bevelSegments: 8,
    },
    textures: {
      front: 'textures/front.png',
      back: 'textures/back.jpg',
      mask: input.maskUrl ? 'textures/mask.png' : null,
      foil: input.foilUrl ? 'textures/foil.png' : null,
      shared: sharedMap,
    },
    shaderParams: {
      holoIntensity: family === 'MH_Basic' ? 0.0 : isGold ? 1.15 : 1.0,
      foilBumpStrength: input.foilUrl ? 0.22 : 0.08,
      coatWeight: family === 'MH_Basic' ? 0.28 : 0.72,
      coatRoughness: family === 'MH_Basic' ? 0.16 : 0.06,
      metallic: family === 'MH_Basic' ? 0.0 : isGold ? 0.92 : 0.82,
      baseRoughness: family === 'MH_Basic' ? 0.42 : 0.22,
      rainbowAngleDeg: isRadiant ? 45 : family === 'MH_RegularHolo' ? 90 : 133,
      goldTint: isGold,
      pastelRainbow: isRainbow,
    },
    scene: {
      engine: 'CYCLES',
      addStudioLights: true,
      addCamera: true,
      addTurntableAnimation: true,
      animationFrames: 180,
    },
  }

  return { manifest, sharedTextures }
}

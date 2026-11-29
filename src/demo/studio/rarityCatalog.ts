import amazingRareCss from '../../holo/styles/poke/amazing-rare.css?raw'
import basicCss from '../../holo/styles/poke/basic.css?raw'
import cosmosHoloCss from '../../holo/styles/poke/cosmos-holo.css?raw'
import radiantHoloCss from '../../holo/styles/poke/radiant-holo.css?raw'
import rainbowAltCss from '../../holo/styles/poke/rainbow-alt.css?raw'
import rainbowHoloCss from '../../holo/styles/poke/rainbow-holo.css?raw'
import regularHoloCss from '../../holo/styles/poke/regular-holo.css?raw'
import reverseHoloCss from '../../holo/styles/poke/reverse-holo.css?raw'
import secretRareCss from '../../holo/styles/poke/secret-rare.css?raw'
import shinyRareCss from '../../holo/styles/poke/shiny-rare.css?raw'
import shinyVCss from '../../holo/styles/poke/shiny-v.css?raw'
import shinyVmaxCss from '../../holo/styles/poke/shiny-vmax.css?raw'
import swshPikachuCss from '../../holo/styles/poke/swsh-pikachu.css?raw'
import trainerFullArtCss from '../../holo/styles/poke/trainer-full-art.css?raw'
import trainerGalleryHoloCss from '../../holo/styles/poke/trainer-gallery-holo.css?raw'
import trainerGallerySecretCss from '../../holo/styles/poke/trainer-gallery-secret-rare.css?raw'
import trainerGalleryVmaxCss from '../../holo/styles/poke/trainer-gallery-v-max.css?raw'
import trainerGalleryVRegCss from '../../holo/styles/poke/trainer-gallery-v-regular.css?raw'
import vFullArtCss from '../../holo/styles/poke/v-full-art.css?raw'
import vMaxCss from '../../holo/styles/poke/v-max.css?raw'
import vRegularCss from '../../holo/styles/poke/v-regular.css?raw'
import vStarCss from '../../holo/styles/poke/v-star.css?raw'

import ancientTex from '../../holo/assets/textures/ancient.png'
import cosmosBottomTex from '../../holo/assets/textures/cosmos-bottom.png'
import cosmosMiddleTex from '../../holo/assets/textures/cosmos-middle-trans.png'
import cosmosTopTex from '../../holo/assets/textures/cosmos-top-trans.png'
import galaxyTex from '../../holo/assets/textures/galaxy.jpg'
import geometricTex from '../../holo/assets/textures/geometric.png'
import glitterTex from '../../holo/assets/textures/glitter.png'
import grainTex from '../../holo/assets/textures/grain.webp'
import illusionMaskTex from '../../holo/assets/textures/illusion-mask.png'
import illusionTex from '../../holo/assets/textures/illusion.png'
import metalTex from '../../holo/assets/textures/metal.png'
import stylishTex from '../../holo/assets/textures/stylish.png'
import trainerbgTex from '../../holo/assets/textures/trainerbg.png'
import vmaxbgTex from '../../holo/assets/textures/vmaxbg.jpg'

export interface StudioTextureItem {
  filename: string
  url: string
  purposeEn: string
  purposeZh: string
  purposeJa: string
}

export const STUDIO_TEXTURES: StudioTextureItem[] = [
  { filename: 'glitter.png', url: glitterTex, purposeEn: 'Sparkle glitter overlay (Gold / Rainbow / Amazing / Radiant)', purposeZh: '星砂闪粉（金卡 / 彩虹 / 奇异 / 光辉）', purposeJa: 'グリッター粒子（金・虹・アメイジング・かがやく）' },
  { filename: 'grain.webp', url: grainTex, purposeEn: 'Fine metallic foil grain (V / VMAX)', purposeZh: '细腻金属微颗粒（V / VMAX）', purposeJa: '微細フォイル粒子（V / VMAX）' },
  { filename: 'cosmos-bottom.png', url: cosmosBottomTex, purposeEn: 'Cosmos galaxy base starfield', purposeZh: '星空闪底层星云贴图', purposeJa: 'コスモスホロ下層星雲' },
  { filename: 'cosmos-middle-trans.png', url: cosmosMiddleTex, purposeEn: 'Cosmos galaxy mid parallax stars', purposeZh: '星空闪中层透明星斑', purposeJa: 'コスモスホロ中層スター' },
  { filename: 'cosmos-top-trans.png', url: cosmosTopTex, purposeEn: 'Cosmos galaxy top bokeh stars', purposeZh: '星空闪顶层前景星光', purposeJa: 'コスモスホロ上層ボケ光' },
  { filename: 'illusion.png', url: illusionTex, purposeEn: 'Unmasked etched foil fallback (V Full Art / Shiny)', purposeZh: '无遮罩雕纹兜底（V 全图 / 异色）', purposeJa: 'マスク無しエッチング代替（V SR / 色違い）' },
  { filename: 'illusion-mask.png', url: illusionMaskTex, purposeEn: 'Unmasked Rainbow Rare etch fallback', purposeZh: '无遮罩彩虹稀有压纹兜底', purposeJa: 'マスク無しレインボー代替' },
  { filename: 'geometric.png', url: geometricTex, purposeEn: 'Unmasked Secret Gold geometric fallback', purposeZh: '无遮罩秘宝金卡几何压纹兜底', purposeJa: 'マスク無し UR ゴールド代替' },
  { filename: 'ancient.png', url: ancientTex, purposeEn: 'Unmasked VSTAR ancient etch fallback', purposeZh: '无遮罩 VSTAR 蚀刻兜底', purposeJa: 'マスク無し VSTAR 代替' },
  { filename: 'trainerbg.png', url: trainerbgTex, purposeEn: 'Unmasked Radiant / Trainer pattern fallback', purposeZh: '无遮罩光辉闪 / 训练家纹理兜底', purposeJa: 'マスク無し かがやく / トレーナー代替' },
  { filename: 'vmaxbg.jpg', url: vmaxbgTex, purposeEn: 'Unmasked VMAX relief pattern fallback', purposeZh: '无遮罩 VMAX 浮雕底图兜底', purposeJa: 'マスク無し VMAX 浮彫り代替' },
  { filename: 'metal.png', url: metalTex, purposeEn: 'Brushed metallic surface texture', purposeZh: '拉丝金属质感纹理', purposeJa: 'ヘアライン金属テクスチャ' },
  { filename: 'stylish.png', url: stylishTex, purposeEn: 'Decorative foil pattern texture', purposeZh: '装饰性箔面纹样', purposeJa: '装飾フォイルパターン' },
  { filename: 'galaxy.jpg', url: galaxyTex, purposeEn: 'Deep space nebula backdrop', purposeZh: '深空星云参考贴图', purposeJa: '深宇宙星雲テクスチャ' },
]

export type StudioTab = 'dissector' | 'workbench' | 'sandbox' | 'matrix'

const VALID_STUDIO_TABS = new Set<StudioTab>(['dissector', 'workbench', 'sandbox', 'matrix'])

export function isValidStudioTab(value: string | undefined): value is StudioTab {
  return Boolean(value && VALID_STUDIO_TABS.has(value as StudioTab))
}

export interface StudioRaritySpec {
  file: string
  nameZh: string
  nameEn: string
  nameJa: string
  rarity: string
  subtypes: string
  supertype: string
  tg: boolean
  sampleId: string
  needsMask: boolean
  needsFoil: boolean
  summaryZh: string
  summaryEn: string
  summaryJa: string
  rawCss: string
  blendModes: string[]
  textures: string[]
}

const RAW_ENTRIES: Array<Omit<StudioRaritySpec, 'blendModes' | 'textures'>> = [
  { file: 'basic.css', nameZh: '普通 / 非普通', nameEn: 'Common / Uncommon', nameJa: 'コモン / アンコモン', rarity: 'Common', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'swsh12pt5-1', needsMask: false, needsFoil: false, summaryZh: '无全息层，仅依赖 3D 倾斜与顶层径向镜面高光（glare）。自定义导入只需单张卡面图。', summaryEn: 'Non-holo card relying on 3D spring tilt and top radial glare. Requires only a single front image.', summaryJa: 'ホロ層なし。3Dチルトとラジアルグレアのみで表現。画像1枚でインポート可能。', rawCss: basicCss },
  { file: 'reverse-holo.css', nameZh: '逆闪（边框镭射）', nameEn: 'Reverse Holo', nameJa: 'リバースホロ', rarity: 'Common Reverse Holo', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'swsh11-001', needsMask: true, needsFoil: true, summaryZh: '画框外金属反光、插画内保持清晰。无遮罩时自动回退到 --clip-invert 反向裁剪。', summaryEn: 'Metallic sheen across the border while artwork stays crisp. Falls back to --clip-invert when unmasked.', summaryJa: '枠部分のみ金属光沢。マスク無し時は --clip-invert でイラスト窓を切り抜きます。', rawCss: reverseHoloCss },
  { file: 'regular-holo.css', nameZh: '经典全息闪', nameEn: 'Rare Holo', nameJa: 'ホロフォイルレア', rarity: 'Rare Holo', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'pgo-12', needsMask: true, needsFoil: false, summaryZh: '1px 细扫描线 + 90° 双向垂直光柱 + luminosity 聚光灯，前景遮罩确保光柱位于角色背后。', summaryEn: '1px scanlines + opposing 90° vertical beams + luminosity spotlight clipped behind the character foreground.', summaryJa: '1px走査線＋双方向垂直光柱＋luminosityスポット。前景マスクでキャラの背後に光を配置。', rawCss: regularHoloCss },
  { file: 'cosmos-holo.css', nameZh: '星空银河闪', nameEn: 'Galaxy / Cosmos Holo', nameJa: 'コスモスホロ', rarity: 'Rare Holo Cosmos', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'swshp-SWSH012', needsMask: true, needsFoil: false, summaryZh: '3 层独立星尘贴图（bottom / middle / top）叠加 82° 彩虹渐变，形成景深星斑。', summaryEn: '3 stacked cosmos starfield planes over 82° rainbow bands for deep parallax bokeh.', summaryJa: '3層の独立星空テクスチャと82°レインボー勾配による奥行きある星斑エフェクト。', rawCss: cosmosHoloCss },
  { file: 'amazing-rare.css', nameZh: '奇异稀有', nameEn: 'Amazing Rare', nameJa: 'アメイジングレア', rarity: 'Amazing Rare', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'swsh4-119', needsMask: true, needsFoil: true, summaryZh: '双层 glitter.png 闪粉叠加 saturation 彩虹色洗与 lighten 箔面高光。', summaryEn: 'Dual glitter.png sparkle layers paired with saturation rainbow wash and lighten foil glow.', summaryJa: '2層 glitter.png と saturation 虹色ウォッシュ、lighten 箔ハイライトの複合表現。', rawCss: amazingRareCss },
  { file: 'radiant-holo.css', nameZh: '光辉闪卡', nameEn: 'Radiant Rare', nameJa: 'かがやくホロ', rarity: 'Radiant Rare', subtypes: 'basic radiant', supertype: 'pokémon', tg: false, sampleId: 'pgo-11', needsMask: true, needsFoil: true, summaryZh: '±45° 阶梯交叉菱格衍射条纹 + glitter.png 闪粉 + 55° 内部棱镜，无遮罩回退 trainerbg.png。', summaryEn: 'Stepped ±45° diamond prism lattice + glitter + 55° inner prism; falls back to trainerbg.png.', summaryJa: '±45°交差ダイヤモンド格子＋グリッター＋55°内部プリズム。代替は trainerbg.png。', rawCss: radiantHoloCss },
  { file: 'trainer-gallery-holo.css', nameZh: '训练家画廊全息', nameEn: 'Trainer Gallery Holo', nameJa: 'トレーナーギャラリー・ホロ', rarity: 'Rare Holo', subtypes: 'basic', supertype: 'pokémon', tg: true, sampleId: 'swsh9tg-TG01', needsMask: true, needsFoil: false, summaryZh: 'data-trainer-gallery="true" 触发的大面积虹彩金属流光与 hard-light 径向高光。', summaryEn: 'Triggered by data-trainer-gallery="true": broad iridescent metallic wash with hard-light radial shimmer.', summaryJa: 'data-trainer-gallery="true" で発動する全面メタリック虹彩と hard-light シマー。', rawCss: trainerGalleryHoloCss },
  { file: 'v-regular.css', nameZh: '宝可梦 V', nameEn: 'Rare Holo V', nameJa: 'ポケモン V', rarity: 'Rare Holo V', subtypes: 'basic v', supertype: 'pokémon', tg: false, sampleId: 'swsh9-17', needsMask: true, needsFoil: false, summaryZh: 'grain.webp 细颗粒 + 133° 对向斜切 Sunpillar 光柱 + soft-light 反向干涉层。', summaryEn: 'grain.webp texture + opposing 133° diagonal sunpillar beams + soft-light counter-interference.', summaryJa: 'grain.webp 粒子＋133°対向斜め光柱＋soft-light干渉層。', rawCss: vRegularCss },
  { file: 'v-full-art.css', nameZh: '宝可梦 V 全图 / 异画', nameEn: 'Rare Ultra (Full Art)', nameJa: 'ポケモン V フルアート', rarity: 'Rare Ultra', subtypes: 'basic v', supertype: 'pokémon', tg: false, sampleId: 'swsh9-154', needsMask: true, needsFoil: true, summaryZh: '133° 彩虹光柱叠加逐卡雕刻箔面与 exclusion 反向视差层；无遮罩回退 illusion.png。', summaryEn: '133° sunpillar beams + etched foil map + exclusion parallax; falls back to illusion.png.', summaryJa: '133°光柱＋専用彫金箔＋exclusion視差層。マスク無し時は illusion.png で代替。', rawCss: vFullArtCss },
  { file: 'v-max.css', nameZh: '宝可梦 VMAX', nameEn: 'Rare Holo VMAX', nameJa: 'ポケモン VMAX', rarity: 'Rare Holo VMAX', subtypes: 'vmax', supertype: 'pokémon', tg: false, sampleId: 'swsh7-18', needsMask: true, needsFoil: true, summaryZh: '宽缓金属渐变光带配合强浮雕感箔面，无遮罩时回退 vmaxbg.jpg 压纹底图。', summaryEn: 'Broader metallic gradient sweep with pronounced foil relief; falls back to vmaxbg.jpg.', summaryJa: 'ゆったりとした金属勾配と立体浮彫り箔。マスク無し時は vmaxbg.jpg で代替。', rawCss: vMaxCss },
  { file: 'v-star.css', nameZh: '宝可梦 VSTAR', nameEn: 'Rare Holo VSTAR', nameJa: 'ポケモン VSTAR', rarity: 'Rare Holo VSTAR', subtypes: 'vstar', supertype: 'pokémon', tg: false, sampleId: 'swsh9-18', needsMask: true, needsFoil: true, summaryZh: '明亮珠光粉彩斜向箔面 + 双重径向渐变遮罩 + exclusion 干涉；无遮罩回退 ancient.png。', summaryEn: 'Pastel pearl diagonal foil + dual radial mask + exclusion interference; falls back to ancient.png.', summaryJa: '明るいパール調斜め箔＋二重マスク＋exclusion干渉。代替は ancient.png。', rawCss: vStarCss },
  { file: 'trainer-full-art.css', nameZh: '训练家全图 SR', nameEn: 'Trainer Full Art', nameJa: 'トレーナー SR', rarity: 'Rare Ultra', subtypes: 'supporter', supertype: 'trainer', tg: false, sampleId: 'swsh10-186', needsMask: true, needsFoil: true, summaryZh: '支援者全图专用：高对比度斜向光柱配合人物前景遮罩，保留人物清晰度。', summaryEn: 'High-contrast diagonal foil tailored for Full Art Supporters with crisp foreground portrait masking.', summaryJa: 'サポートSR専用の高コントラスト斜め箔。人物前景を鮮明に保護。', rawCss: trainerFullArtCss },
  { file: 'rainbow-holo.css', nameZh: '彩虹稀有 HR', nameEn: 'Rare Rainbow', nameJa: 'レインボーレア HR', rarity: 'Rare Rainbow', subtypes: 'vmax', supertype: 'pokémon', tg: false, sampleId: 'swsh10-204', needsMask: true, needsFoil: true, summaryZh: '7 色粉彩彩虹光谱夹层双倍 glitter.png 闪粉 + darken 压纹；无遮罩回退 illusion-mask.png。', summaryEn: '7-stop pastel rainbow sandwiched with dual glitter.png + darken etch; falls back to illusion-mask.png.', summaryJa: '7色パステル虹箔＋2層グリッター＋darken圧紋。代替は illusion-mask.png。', rawCss: rainbowHoloCss },
  { file: 'rainbow-alt.css', nameZh: 'VMAX 彩虹异画', nameEn: 'Rare Rainbow Alt', nameJa: 'VMAX 虹スペシャルアート', rarity: 'Rare Rainbow Alt', subtypes: 'vmax', supertype: 'pokémon', tg: false, sampleId: 'swsh7-215', needsMask: true, needsFoil: true, summaryZh: '满版异画 VMAX 专属的高饱和彩虹闪粉与雕刻箔面复合配方。', summaryEn: 'Vibrant hyper-glitter rainbow overlay tailored for full alternate-art VMAX cards.', summaryJa: 'VMAXスペシャルアート向け高彩度レインボーグリッター＋彫金箔。', rawCss: rainbowAltCss },
  { file: 'secret-rare.css', nameZh: '秘宝金卡 UR', nameEn: 'Rare Secret (Gold)', nameJa: 'シークレットレア UR', rarity: 'Rare Secret', subtypes: 'item', supertype: 'trainer', tg: false, sampleId: 'swsh12pt5-160', needsMask: true, needsFoil: true, summaryZh: 'conic-gradient + 双层反向偏移 glitter.png + 45° 金箔 lighten 层 + hard-light 暖金高光；无遮罩回退 geometric.png。', summaryEn: 'Conic gradient + counter-sliding dual glitter + 45° gold lighten foil + hard-light glare; falls back to geometric.png.', summaryJa: 'conic-gradient＋逆方向2層グリッター＋45°金箔lighten層。代替は geometric.png。', rawCss: secretRareCss },
  { file: 'trainer-gallery-v-regular.css', nameZh: '训练家画廊 V', nameEn: 'Trainer Gallery V', nameJa: 'トレーナーギャラリー V', rarity: 'Rare Holo V', subtypes: 'basic v', supertype: 'pokémon', tg: true, sampleId: 'swsh9tg-TG16', needsMask: true, needsFoil: true, summaryZh: '训练家画廊 V 卡专属斜向棱镜与雕刻箔面调校。', summaryEn: 'Tuned diagonal prism & etched foil shader for Trainer Gallery V cards.', summaryJa: 'トレーナーギャラリー V 専用斜めプリズム＋彫金箔。', rawCss: trainerGalleryVRegCss },
  { file: 'trainer-gallery-v-max.css', nameZh: '训练家画廊 VMAX', nameEn: 'Trainer Gallery VMAX', nameJa: 'トレーナーギャラリー VMAX', rarity: 'Rare Holo VMAX', subtypes: 'vmax', supertype: 'pokémon', tg: true, sampleId: 'swsh9tg-TG17', needsMask: true, needsFoil: true, summaryZh: '训练家画廊 VMAX 专属宽光柱与压纹高光。', summaryEn: 'Broad beam & embossed foil highlight tuned for Trainer Gallery VMAX.', summaryJa: 'トレーナーギャラリー VMAX 専用ワイド光柱＋圧紋ハイライト。', rawCss: trainerGalleryVmaxCss },
  { file: 'trainer-gallery-secret-rare.css', nameZh: '训练家画廊黑金', nameEn: 'Trainer Gallery Secret', nameJa: 'トレーナーギャラリー黒金', rarity: 'Rare Secret', subtypes: 'vmax', supertype: 'pokémon', tg: true, sampleId: 'swsh11tg-TG29', needsMask: true, needsFoil: true, summaryZh: '黑金质感训练家画廊秘宝卡，高对比暗底配强金箔反光。', summaryEn: 'Black-and-gold Trainer Gallery secret rare with high-contrast metallic gleam.', summaryJa: '黒金質感のトレーナーギャラリーUR。高コントラスト金箔反射。', rawCss: trainerGallerySecretCss },
  { file: 'shiny-rare.css', nameZh: '异色宝库基础闪', nameEn: 'Rare Shiny', nameJa: 'シャイニーレア', rarity: 'Rare Shiny', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'swsh45sv-SV001', needsMask: true, needsFoil: true, summaryZh: '专为白底异色卡调校的银铬箔光泽 + multiply 高光 + 画窗裁剪；无遮罩回退 illusion.png。', summaryEn: 'Cool silver-chrome foil tuned for white card frames with multiply glare; falls back to illusion.png.', summaryJa: '白背景向けの銀クローム箔＋multiplyグレア＋窓切り抜き。代替は illusion.png。', rawCss: shinyRareCss },
  { file: 'shiny-v.css', nameZh: '异色宝库 V', nameEn: 'Rare Shiny V', nameJa: 'シャイニー V', rarity: 'Rare Shiny V', subtypes: 'basic v', supertype: 'pokémon', tg: false, sampleId: 'swsh45sv-SV107', needsMask: true, needsFoil: true, summaryZh: '全图异色 V 卡银色金属蚀刻叠加对向彩虹光柱。', summaryEn: 'Full-art Shiny V silver metallic etching paired with opposing sunpillar beams.', summaryJa: 'フルアート色違いVの銀メタリック彫金＋対向レインボー光柱。', rawCss: shinyVCss },
  { file: 'shiny-vmax.css', nameZh: '异色宝库 VMAX', nameEn: 'Rare Shiny VMAX', nameJa: 'シャイニー VMAX', rarity: 'Rare Shiny VMAX', subtypes: 'vmax', supertype: 'pokémon', tg: false, sampleId: 'swsh45sv-SV107', needsMask: true, needsFoil: true, summaryZh: '异色 VMAX 强对比银闪与双层星砂蚀刻。', summaryEn: 'High-contrast Shiny VMAX silver foil with dual sparkle etching.', summaryJa: '高コントラスト銀閃＋2層グリッター彫金のシャイニーVMAX。', rawCss: shinyVmaxCss },
  { file: 'swsh-pikachu.css', nameZh: '限定皮卡丘秘宝', nameEn: 'SWSH12.5 Pikachu Special', nameJa: '限定ピカチュウ UR', rarity: 'Rare Secret', subtypes: 'basic', supertype: 'pokémon', tg: false, sampleId: 'swsh12pt5-160', needsMask: true, needsFoil: true, summaryZh: '针对 swsh12pt5-160 满版群像皮卡丘定制的独立微调规则。', summaryEn: 'Dedicated shader tweaks tailored for the full-art swsh12pt5-160 Pikachu secret rare.', summaryJa: 'swsh12pt5-160 フルアートピカチュウ専用の微調整ルール。', rawCss: swshPikachuCss },
]

export const STUDIO_RARITIES: StudioRaritySpec[] = RAW_ENTRIES.map((entry) => {
  const blendModes = [
    ...new Set(
      [...entry.rawCss.matchAll(/(?:mix|background)-blend-mode:\s*([^;]+);/g)].map((m) =>
        m[1].trim(),
      ),
    ),
  ]
  const textures = [
    ...new Set(
      [...entry.rawCss.matchAll(/assets\/textures\/([^)"']+)/g)].map((m) => m[1]),
    ),
  ]
  if (entry.rawCss.includes('var(--glitter)')) textures.push('glitter.png')
  if (entry.rawCss.includes('var(--grain)')) textures.push('grain.webp')

  return {
    ...entry,
    blendModes,
    textures: [...new Set(textures)],
  }
})

export const STUDIO_SPECIMEN_IDS = [
  'swsh12pt5-160',
  'pgo-12',
  'swshp-SWSH012',
  'swsh10-204',
  'swsh7-215',
  'pgo-11',
  'swsh4-119',
  'swsh11-001',
]

# MintHolo 自定义卡牌素材准备指南（覆盖全部 22 种宝可梦风格）

本文档用于指导你为自己的原创卡牌准备测试素材与元数据，使其可以无缝套用 MintHolo 中完整的 **22 种宝可梦全息着色器**（`src/holo/styles/poke/*.css`）。

---

## 1. 总览：套用这套系统你需要准备什么？

每一张自定义卡牌由 **「最多 3 张对齐图片 + 1 份元数据」** 驱动：

| 资产 | 字段名 | 是否必填 | 作用说明 |
|---|---|---|---|
| **1. 卡面原图** | `img` | **必填** | 卡牌正面完整画面（含背景、角色、文字框、边框） |
| **2. Alpha 遮罩图** | `mask` | 按风格需要（推荐） | 控制「哪里发光、哪里不发光」（用于前景角色抠图保护、画窗抠图） |
| **3. 雕刻箔面图** | `foil` | 高阶风格需要 | 蚀刻纹路、同心圆、网格压纹等细节，让全息光呈现物理浮雕感 |
| **4. 卡背图** | `back` | 可选 | 180° 翻转背面图；不传则使用默认卡背 |
| **5. 风格元数据** | `rarity` / `supertype` / `subtypes` / `isTrainerGallery` | **必填** | 决定命中哪一套 CSS 着色器与画窗裁剪规则 |

> **不需要自己准备的素材**：  
> 项目已在 `src/holo/assets/textures/` 内置了 **14 张公共纹理**（`glitter.png` 星砂、`grain.webp` 细粒、`cosmos-*.png` 3 层星空、`illusion.png`、`geometric.png`、`ancient.png`、`trainerbg.png`、`vmaxbg.jpg` 等），引擎会自动按风格加载。

---

## 2. 图片制作硬性规范（避坑必看）

### 2.1 尺寸与比例
- **标准宽高比**：`0.718`（物理尺寸 `63 × 88 mm`）。
- **推荐分辨率**：**`734 × 1024 px`**（或 `745 × 1040 px`，2x 高清可用 `1468 × 2048 px`）。
- **对齐要求**：同一张卡的 `img`、`mask`、`foil` **必须完全同尺寸、1:1 像素对齐**。
- **圆角处理**：原图保持**直角矩形**即可，CSS 会自动按 `border-radius: 4.55% / 3.5%` 裁切圆角（不要把圆角外导出成白边）。

### 2.2 卡面原图（`img`）
- 格式：`PNG`、`WebP` 或 `JPG`（sRGB 色彩空间）。
- 注意事项：如果准备套用**画窗类风格**（普通闪 / 星空闪 / 逆闪 / 异色基础闪）且不打算自己做 `mask`，插画画窗位置尽量贴近标准宝可梦卡画窗比例（左右边距约 `8%`，顶部约 `11.5% ~ 50.5%`），否则内置的 `--clip` 裁剪框会错位。

### 2.3 Alpha 遮罩图（`mask`）——最容易画反的通道！
- **格式**：必须为带透明通道的 **`PNG`** 或 **`WebP`**。
- **通道语义（CSS `mask-image` 标准）**：
  - **不透明区域（`Alpha = 255`）= 发光区（全息生效）**
  - **全透明区域（`Alpha = 0`）= 保护区（屏蔽全息，原画保持清晰锐利）**
  - **半透明区域（`Alpha = 1..254`）= 柔和过渡发光强度**
- **颜色建议**：RGB 全部填纯白 `#FFFFFF`，只用 Alpha 通道控制透明度（兼容 Safari / Chrome / Firefox）。
- **常见画法**：
  - *画窗全息（Regular / Cosmos）*：画窗背景填不透明白；角色主体、文字区、外边框全透明。
  - *逆闪（Reverse Holo）*：画窗外卡面（文字区/底板）填不透明白；画窗内插画、最外圈细边框全透明。
  - *全图闪（V Full Art / VMAX / VSTAR / Rainbow / Gold）*：满版填不透明白；把角色脸部/主体核心/外边框抠成透明（或半透明保留微弱反光）。

### 2.4 雕刻箔面图（`foil`）
- **格式**：灰度或黑白纹理 **`PNG`** / **`WebP`**（与原图 1:1 对齐）。
- **亮度语义**：`foil` 通过 `hard-light`、`exclusion`、`darken`、`lighten` 与彩虹光栅层混合：
  - **白色 / 亮灰**：增强全息高光与线条反光（如指纹状同心纹、放射线、几何棱线）；
  - **50% 中灰（`#808080`）**：中性基准，不增不减；
  - **黑色 / 深灰**：压暗形成蚀刻凹槽与高对比阴影。
- **不提供 `foil` 时的自动兜底**：若同时未提供 `mask`，引擎会自动使用内置平铺纹理（`illusion.png`、`geometric.png`、`ancient.png`、`trainerbg.png`、`vmaxbg.jpg`）替代；若提供了 `mask` 但未提供 `foil`，蚀刻细节会减弱，建议高阶风格尽量成对提供 `mask + foil`。

---

## 3. 全部 22 种风格素材与元数据对照表

为了方便你分批准备测试数据，以下将全部 22 种 CSS 风格按**素材准备成本**分为 4 个梯队：

### 梯队 0：仅需 1 张卡面原图（1 种）

| 风格名称 | CSS 文件 | `rarity` | `supertype` | `subtypes` | `mask` | `foil` | 说明 |
|---|---|---|---|---|---|---|---|
| **普通 / 非普通** | `basic.css` | `Common` | `pokémon` | `basic` | ❌ | ❌ | 无全息，仅 3D 倾斜 + 顶层径向高光 |

---

### 梯队 1：原图 + Alpha 遮罩（无需 `foil`，4 种）

| 风格名称 | CSS 文件 | `rarity` | `supertype` | `subtypes` | `tg` | `mask` | `foil` | 遮罩绘制要点 / 无遮罩兜底 |
|---|---|---|---|---|---|---|---|---|
| **经典全息闪** | `regular-holo.css` | `Rare Holo` | `pokémon` | `basic` | `false` | 推荐 | ❌ | 画窗背景白、角色透明；无遮罩回退标准画窗 `--clip` |
| **星空银河闪** | `cosmos-holo.css` | `Rare Holo Cosmos` | `pokémon` | `basic` | `false` | 推荐 | ❌ | 画窗背景白、角色透明；自带 3 层星空视差 |
| **训练家画廊全息** | `trainer-gallery-holo.css` | `Rare Holo` | `pokémon` | `basic` | **`true`** | 推荐 | ❌ | 满版全图，角色脸部透明保护；需 `isTrainerGallery: true` |
| **宝可梦 V** | `v-regular.css` | `Rare Holo V` | `pokémon` | `basic v` | `false` | 推荐 | ❌ | 满版斜切光柱，角色主体抠透明；自带 `grain.webp` |

---

### 梯队 2：原图 + 遮罩 + 箔面（特色工艺闪，4 种）

| 风格名称 | CSS 文件 | `rarity` | `supertype` | `subtypes` | `mask` | `foil` | 遮罩与箔面要点 / 无遮罩兜底 |
|---|---|---|---|---|---|---|---|
| **逆闪（边框镭射）** | `reverse-holo.css` | `Common Reverse Holo` | `pokémon` | `basic` | 推荐 | 推荐 | 遮罩仅卡面文字底板白（画窗透明）；箔面为属性/暗纹图；无遮罩回退 `--clip-invert` |
| **光辉闪卡** | `radiant-holo.css` | `Radiant Rare` | `pokémon` | `basic radiant` | 推荐 | 推荐 | 遮罩为「角色身体 + 卡面下半区」白（画窗背景透明）；无遮罩回退 `trainerbg.png` |
| **奇异稀有** | `amazing-rare.css` | `Amazing Rare` | `pokémon` | `basic` | 推荐 | 推荐 | 遮罩突出背景炫彩爆发区；搭配内置双层 `glitter.png` |
| **异色宝库基础闪** | `shiny-rare.css` | `Rare Shiny` | `pokémon` | `basic` | 推荐 | 推荐 | **适合白底卡面**；银铬冷色调光泽；无遮罩回退 `illusion.png` |

---

### 梯队 3：全图高阶蚀刻闪（原图 + 遮罩 + 箔面，13 种）

| 风格名称 | CSS 文件 | `rarity` | `supertype` | `subtypes` | `tg` | 特点与无遮罩兜底纹理 |
|---|---|---|---|---|---|---|
| **宝可梦 V 全图 / 异画** | `v-full-art.css` | `Rare Ultra` | `pokémon` | `basic v` | `false` | 133° 彩虹光柱 + 强蚀刻；无遮罩回退 `illusion.png` |
| **宝可梦 VMAX** | `v-max.css` | `Rare Holo VMAX` | `pokémon` | `vmax` | `false` | 宽缓金属渐变 + 强浮雕；无遮罩回退 `vmaxbg.jpg` |
| **宝可梦 VSTAR** | `v-star.css` | `Rare Holo VSTAR` | `pokémon` | `vstar` | `false` | 明亮珠光粉彩；无遮罩回退 `ancient.png` |
| **训练家全图 SR** | `trainer-full-art.css` | `Rare Ultra` | **`trainer`** | `supporter` | `false` | 人物肖像全图调校，强调人物清晰度与背景光柱 |
| **彩虹稀有 HR** | `rainbow-holo.css` | `Rare Rainbow` | `pokémon` | `vmax` | `false` | 7 色粉彩彩虹 + 双层 `glitter.png`；无遮罩回退 `illusion-mask.png` |
| **VMAX 彩虹异画** | `rainbow-alt.css` | `Rare Rainbow Alt` | `pokémon` | `vmax` | `false` | 满版异画高饱和彩虹闪粉 |
| **秘宝金卡 UR** | `secret-rare.css` | `Rare Secret` | `trainer` | `item` | `false` | 暖金 `conic-gradient` + 双层金粉；无遮罩回退 `geometric.png` |
| **训练家画廊 V** | `trainer-gallery-v-regular.css` | `Rare Holo V` | `pokémon` | `basic v` | **`true`** | TG 系列 V 专属斜向棱镜 |
| **训练家画廊 VMAX** | `trainer-gallery-v-max.css` | `Rare Holo VMAX` | `pokémon` | `vmax` | **`true`** | TG 系列 VMAX 宽光柱 + 压纹 |
| **训练家画廊黑金** | `trainer-gallery-secret-rare.css` | `Rare Secret` | `pokémon` | `vmax` | **`true`** | **适合黑底/暗底卡面**，黑金高对比反光 |
| **异色宝库 V** | `shiny-v.css` | `Rare Shiny V` | `pokémon` | `basic v` | `false` | **适合浅色/白底全图**，银色蚀刻 + 彩虹光柱 |
| **异色宝库 VMAX** | `shiny-vmax.css` | `Rare Shiny VMAX` | `pokémon` | `vmax` | `false` | 强对比银闪 + 双层星砂蚀刻 |
| **限定皮卡丘秘宝** | `swsh-pikachu.css` | `Rare Secret` | `pokémon` | `basic` | `false` | 针对满版群像卡面微调（`number="160"` / `set="swsh12pt5"` 专属选择器） |

> **关于 `subtypes` 对画窗裁剪的影响**：  
> 当不传 `mask` 时，引擎会根据 `subtypes` / `supertype` 自动套用不同画窗裁剪路径：`basic`（基础卡窗）、`stage`（进化卡窗，左上角留出进化框）、`trainer`（训练家宽画窗）。

---

## 4. 最小测试数据集准备建议（4 套素材测完 22 种风格！）

你**不需要**从零画 22 套卡面。只需准备以下 **4 套代表性测试卡**，就能在光学实验室里覆盖全部 22 种效果的极限测试：

### 测试卡 A：标准画窗构图（测普通 / 逆闪 / 经典闪 / 星空闪 / 光辉 / 奇异）
- `card-a-front.png`（`734×1024`，带上方插画窗 + 下方文字区 + 外边框）
- `card-a-mask-holo.png`（仅画窗背景不透明，角色与边框透明 — 测 Regular / Cosmos / Amazing）
- `card-a-mask-reverse.png`（仅画窗外文字底板不透明，画窗透明 — 测 Reverse Holo）
- `card-a-mask-radiant.png`（角色身体 + 下半区底板不透明，画窗背景透明 — 测 Radiant）
- `card-a-foil.png`（灰度斜线 / 暗纹蚀刻图）

### 测试卡 B：满版全图构图（测 V / V Full Art / VMAX / VSTAR / Trainer SR / Rainbow / TG）
- `card-b-front.png`（`734×1024`，无画窗满版角色插画 + 底部技能文字）
- `card-b-mask.png`（满版白，把角色脸部/核心躯干和文字边缘抠透明）
- `card-b-foil.png`（指纹状同心波纹或放射状雕刻灰度图）

### 测试卡 C：浅色 / 白底构图（测 Shiny Rare / Shiny V / Shiny VMAX）
- `card-c-front.png`（`734×1024`，明亮白底/浅灰背景 + 角色）
- `card-c-mask.png`（背景不透明，角色透明）
- `card-c-foil.png`（细密银色斜纹/星芒灰度图）

### 测试卡 D：暗底 / 黑金构图（测 Secret Gold UR / Trainer Gallery 黑金）
- `card-d-front.png`（`734×1024`，深黑/暗金配色，金属描边元素）
- `card-d-mask.png`（暗底与金属纹样不透明，局部细节透明）
- `card-d-foil.png`（高对比几何雕花 / 浮雕线稿灰度图）

---

## 5. 推荐本地测试目录与 JSON 结构

准备测试数据时，建议按以下结构存放，后续做自定义导入功能时可直接批量读取：

```text
custom-cards-test/
├── cards.json
├── card-back.png          # 可选：统一自定义卡背 (734x1024)
├── card-a/
│   ├── front.png
│   ├── mask-holo.png
│   ├── mask-reverse.png
│   ├── mask-radiant.png
│   └── foil.png
├── card-b/
│   ├── front.png
│   ├── mask.png
│   └── foil.png
├── card-c/
│   ├── front.png
│   ├── mask.png
│   └── foil.png
└── card-d/
    ├── front.png
    ├── mask.png
    └── foil.png
```

`cards.json` 单卡数据结构示例（与 `PokeHoloCard` Props 1:1 对齐）：

```json
[
  {
    "id": "custom-001",
    "name": "My Radiant Dragon",
    "number": "001",
    "set": "custom",
    "supertype": "pokémon",
    "subtypes": ["basic", "radiant"],
    "types": ["fire"],
    "rarity": "Radiant Rare",
    "isTrainerGallery": false,
    "img": "./card-a/front.png",
    "mask": "./card-a/mask-radiant.png",
    "foil": "./card-a/foil.png",
    "back": "./card-back.png"
  }
]
```

---

## 6. 如何立刻验收你准备的素材？

素材画好后，无需写任何代码，直接打开 MintHolo 的 **光学实验室 → 自定义导入实验室（`#/studio/sandbox`）**：
1. 将 `front.png`、`mask.png`、`foil.png` 拖入右侧对应的 3 个虚线框；
2. 在「目标稀有度着色器」下拉框中依次切换全部 22 种风格实时预览；
3. 点击「清除遮罩（测试兜底）」对比有/无遮罩的真实表现；
4. 满意后可直接点击「复制 JSON」导出标准配置。

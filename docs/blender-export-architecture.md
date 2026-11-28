# MintHolo — Blender Scene 导出架构调研与演进方案（Pokémon 卡牌篇）

> **定位**：本文档沉淀 MintHolo 将宝可梦全息卡牌导出为 Blender 3D 场景的完整技术调研与架构设计。
> **演进策略**：**当前先落地 方案 A（纯前端生成 `build_scene.py` + 纹理 `.zip`）**，并从第一天起按 **方案 C（服务端 Headless Blender 直出原生 `.blend`）** 的接口契约设计脚本与 Manifest，确保未来从 A 平滑升级到 C 时**核心建模与材质脚本零重写**。

---

## 1. 三种导出方案全景对比

| 维度 | 方案 A（当前首选）：Blender Python 场景包 (`.zip`) | 方案 B（备选补充）：glTF 2.0 模型 (`.glb`) | 方案 C（远期目标）：原生 `.blend` 二进制文件 |
| --- | --- | --- | --- |
| **导出产物** | `<card-id>-blender.zip`（内含 `scene_manifest.json`、`build_scene.py`、`textures/`、`README.txt`） | 单个 `<card-id>.glb` 二进制模型 | 单个 `<card-id>.blend`（已 `pack_all()` 内嵌全部贴图） |
| **运行环境** | **100% 纯前端浏览器**（完美兼容 GitHub Pages 静态托管） | **100% 纯前端浏览器** | 需要后端容器安装 Headless Blender CLI |
| **全息/压纹还原度** | **90%~95%**（完整 Cycles / EEVEE Shader Node 树、视角光栅、星尘视差、Foil 立体 Bump、Alpha Mask 控区） | **55%~70%**（标准 PBR 无法表达 `color-dodge`/`exclusion`/扫描线/视差星尘，仅靠 `KHR_materials_iridescence` + `Clearcoat` 近似） | **95%~100%**（与方案 A 共享同一套 `build_scene.py`，且可预烘焙/内嵌资源） |
| **用户打开成本** | 解压后在 Blender Scripting 点 **Run Script**，或命令行执行 `blender --python build_scene.py` | `File → Import → glTF 2.0` 一键导入，同时兼容 Unity / Unreal / Three.js | 双击直接用 Blender 打开，零操作成本 |
| **开发与运维成本** | 低（纯前端，零服务器费用） | 中（前端需构建 glTF 网格与材质扩展） | 高（需维护 Docker + Blender 渲染队列、防 Abuse 与缓存） |

---

## 2. 方案 A → 方案 C 零重写演进架构

方案 A 与方案 C 的核心资产**完全一致**：一份声明式的 `scene_manifest.json` + 一份无副作用、支持 CLI 参数的 `build_scene.py`。

```mermaid
flowchart LR
    subgraph Shared["共享核心层（Phase 1 即定型）"]
        M["scene_manifest.json<br/>卡面/遮罩/箔面/稀有度/尺寸/灯光"]
        PY["build_scene.py<br/>Blender 3.6 / 4.x 场景构建脚本"]
    end

    subgraph PhaseA["阶段 A（当前：纯前端 GitHub Pages）"]
        UI1["MintHolo 前端导出按钮"] --> ZIP["浏览器 fetch 贴图 + 打包 .zip"]
        ZIP --> User["用户本地 Blender<br/>Run Script / --python build_scene.py"]
    end

    subgraph PhaseC["阶段 C（未来：服务端直出 .blend）"]
        UI2["MintHolo 前端请求 /api/export/blend"] --> Worker["Docker Headless Blender<br/>blender -b --python build_scene.py -- --out card.blend --pack"]
        Worker --> Cache["对象存储 / CDN 缓存<br/>key = cardId + shaderVersion"]
        Cache --> Blend["用户直接下载 .blend"]
    end

    M --> ZIP
    PY --> ZIP
    M --> Worker
    PY --> Worker
```

**关键设计约束（保证 A → C 零重写）**：
1. `build_scene.py` 同时支持两种执行方式：
   - **Blender UI 交互运行（方案 A）**：未传 `--out` 参数时，自动读取同目录下的 `scene_manifest.json` 与 `textures/`，直接在当前 Blender 视口构建场景并切换至 Rendered/Material Preview 视角。
   - **Headless CLI 运行（方案 C）**：支持 `-- --manifest <path> --textures <dir> --out <card.blend> --pack`，构建完成后调用 `bpy.ops.file.pack_all()` 将所有贴图打包进 `.blend` 并 `bpy.ops.wm.save_as_mainfile(filepath=out)` 退出。
2. 兼容 **Blender 3.6 LTS 与 Blender 4.0 / 4.2 LTS**（例如 Principled BSDF 在 4.0 中 `Coat Weight` / `Specular IOR Level` 端口名变化，脚本内通过辅助函数 `set_bsdf_input(bsdf, names, value)` 自动兼容）。

---

## 3. 共享数据契约：`scene_manifest.json` (v1)

```json
{
  "schemaVersion": "1.0",
  "generator": "MintHolo",
  "card": {
    "id": "pgo-12",
    "name": "Moltres",
    "set": "pgo",
    "number": "12",
    "supertype": "pokémon",
    "subtypes": ["basic"],
    "rarity": "Rare Holo",
    "shaderFamily": "MH_RegularHolo",
    "clipVariant": "basic"
  },
  "geometry": {
    "widthMm": 63.0,
    "heightMm": 88.0,
    "thicknessMm": 0.35,
    "cornerRadiusMm": 3.0,
    "bevelSegments": 8
  },
  "textures": {
    "front": "textures/front.png",
    "back": "textures/back.jpg",
    "mask": "textures/mask.png",
    "foil": "textures/foil.png",
    "shared": {
      "glitter": "textures/glitter.png",
      "grain": "textures/grain.webp",
      "cosmosBottom": "textures/cosmos-bottom.png",
      "cosmosMiddle": "textures/cosmos-middle-trans.png",
      "cosmosTop": "textures/cosmos-top-trans.png"
    }
  },
  "shaderParams": {
    "holoIntensity": 1.0,
    "foilBumpStrength": 0.18,
    "coatWeight": 0.65,
    "coatRoughness": 0.08,
    "rainbowAngleDeg": 110
  },
  "scene": {
    "engine": "CYCLES",
    "addStudioLights": true,
    "addCamera": true,
    "addTurntableAnimation": true,
    "animationFrames": 180
  }
}
```

---

## 4. 3D 实体建模与场景搭建规范

1. **卡牌实体网格（Card Mesh）**
   - 真实物理尺寸：`0.063m × 0.088m × 0.00035m`（63mm × 88mm × 0.35mm），四角倒圆半径 `3.0mm`（8 段圆弧平滑），边缘微倒角 `0.06mm` 捕捉真实高光边。
   - **3 个材质槽**：
     - Slot 0：`Card_Front`（正面全息材质，精确 0~1 UV 映射）
     - Slot 1：`Card_Back`（背面卡背材质，精确 0~1 镜像校正 UV）
     - Slot 2：`Card_Edge`（侧面卡边：普通卡哑光白/灰纸芯，金卡/高稀卡微金属香槟金边）
2. **摄影棚灯光与相机**
   - 3 盏 `AREA` 柔光灯（主光 Key Light 斜 45° 触发全息折射、冷色轮廓光 Rim Light 勾勒卡边、弱补光 Fill Light 保证暗部细节）。
   - 暗色哑光背景底板（`#111214`）与 85mm 长焦产品摄影相机（低透视畸变，构图居中）。
3. **默认展示动画（可选开关）**
   - 180 帧（30fps，6 秒循环）柔和左右 ±22° + 上下 ±10° 摆动关键帧，用户按下空格播放即可立刻看到全息光栅随角度流动。

---

## 5. 宝可梦 22 套 CSS 着色器 → 6 个 Blender Shader Node Group 映射

### 5.1 CSS 概念到 Blender 物理节点的映射规则

| CSS 机制（`pokemon-cards-css`） | Blender Cycles / EEVEE 对应节点 | 说明 |
| --- | --- | --- |
| `--pointer-x/y`、`--background-x/y` | `Geometry (Incoming)` + `Texture Coordinate (Reflection)` / `Layer Weight (Facing)` | 真实 3D 视角向量驱动 UV 偏移，转动相机或卡牌自动流光 |
| `<img>` 卡面原图 | `Image Texture (sRGB)` → `Principled BSDF Base Color` | 基础印刷油墨层 |
| `--mask`（Alpha 通道 WebP） | `Image Texture (Non-Color)` 的 `Alpha` 输出 → `Mix` / `Metallic` / `Holo Factor` | 透明区（角色主体）= 低金属哑光卡纸；不透明区 = 激活全息箔层 |
| `--foil`（逐卡雕刻箔面图） | `Image Texture (Non-Color)` → `Bump (Height)` + `Roughness` 调制 | 在真实 3D 光照下产生比 CSS 更立体的压纹法线起伏 |
| `.card__glare`（顶层径向高光） | `Principled BSDF` 的 **`Coat Weight` + `Coat Roughness`** | 真实物理清漆覆膜反光，无需伪造径向渐变 |
| `mix-blend-mode: color-dodge` | `Mix Color (Color Dodge)` / 自发光微叠加（`Emission Strength` 0.15~0.4） | 还原闪卡高亮过曝的炫彩感 |
| `clip-path: var(--clip / --clip-stage / --clip-trainer)` | `Separate XYZ (UV)` 矩形阈值比较（无 `--mask` 时的兜底画窗裁剪） | 兼容无逐卡遮罩的自定义导入卡 |

### 5.2 22 套稀有度收敛为 6 个标准 Node Group

| Blender Node Group | 覆盖的 CSS 文件（共 22 套） | 核心节点配方 | 所需共享纹理 |
| --- | --- | --- | --- |
| **`MH_Basic`** | `basic.css` | 原图 `Base Color` + 低金属度 (`0.0`) + 柔和 `Roughness (0.42)` + 轻微 `Coat (0.25)` | 无 |
| **`MH_RegularHolo`** | `regular-holo.css`、`trainer-gallery-holo.css` | `Mask Alpha` 控区 + `Wave Texture (Bands X)` 垂直光柱 + 细扫描线 + 视角驱动彩虹 `ColorRamp` | 无 |
| **`MH_Cosmos`** | `cosmos-holo.css` | `Mask Alpha` 控区 + 3 层 `cosmos-*.png` 配合 `Incoming` 向量做假深度视差偏移 + 82° 彩虹叠加 | `cosmos-bottom.png`、`cosmos-middle-trans.png`、`cosmos-top-trans.png` |
| **`MH_Reverse`** | `reverse-holo.css` | `Mask Alpha`（无则反向画窗）+ `metal.png` 高金属度 (`0.85`) + `Foil` Bump 压纹 + 低粗糙度 | `metal.png` |
| **`MH_SunpillarEtched`** | `v-regular.css`、`v-full-art.css`、`v-max.css`、`v-star.css`、`trainer-full-art.css`、`radiant-holo.css`、`shiny-rare.css`、`shiny-v.css`、`shiny-vmax.css`、`trainer-gallery-v-regular.css`、`trainer-gallery-v-max.css` | `Foil` 转立体 `Bump` + 133°（Radiant 为 ±45° 交叉）对向彩虹 `ColorRamp` + `Layer Weight` 驱动色相偏移 + 差异化 `Metallic`/`Saturation` 参数 | `grain.webp`、`illusion.png`、`vmaxbg.jpg`、`ancient.png`、`trainerbg.png`（按需） |
| **`MH_GlitterSecret`** | `secret-rare.css`、`rainbow-holo.css`、`rainbow-alt.css`、`amazing-rare.css`、`trainer-gallery-secret-rare.css`、`swsh-pikachu.css` | 双层错位 `glitter.png`（视差微闪粉）+ 金色/7色粉彩 `ColorRamp` + `Foil` 浮雕 `Bump` + 高 `Coat` | `glitter.png`、`geometric.png`、`illusion-mask.png` |

---

## 6. 实测资产获取与 CORS 结论

2026-11-29 实测三大外部图片源的 CORS 响应头（以 `Origin: https://hikariori.github.io` 发起 `HEAD` 请求）：

| 资产来源 | 实测 `Access-Control-Allow-Origin` | 浏览器端 `fetch()` 打包策略 |
| --- | --- | --- |
| `images.pokemontcg.io`（卡面原图 PNG） | **`*`（支持 CORS）** ✅ | 浏览器直接 `fetch` 写入 `textures/front.png` |
| `poke-holo.b-cdn.net`（Mask / Foil WebP） | **`*`（支持 CORS）** ✅ | 浏览器直接 `fetch`，并可通过离屏 `<canvas>` 可选转存为 `.png`（兼容 Blender 3.0+ 所有版本） |
| `tcg.pokemon.com`（官方卡背 JPG） | **无 CORS 头** ❌ | **解决方案**：将卡背图本地静态内置于项目（或 `build_scene.py` 内置降级纯色卡背 + 可选 Python `urllib` 拉取） |

---

## 7. 方案 A（当前阶段）落地计划

1. **引入轻量零依赖 ZIP 打包器**（如 `fflate`，gzip 后仅 ~8KB，或手写 Store-mode ZIP 封装，零额外构建负担）。
2. **新增 `src/holo/blender/`（或 `src/demo/blender/`）导出模块**：
   - `shaderMapper.ts`：将任意 `PokeCardItem` 映射为 `scene_manifest.json`（确定 `shaderFamily`、`shaderParams` 与所需贴图列表）。
   - `buildSceneTemplate.ts`：生成干净、带注释、兼容 Blender 3.6 & 4.x 的 `build_scene.py`（支持 UI 直接 Run Script 及 CLI `--out / --pack` 参数，为方案 C 预留完整钩子）。
   - `exportBlenderZip.ts`：并发 `fetch` 卡面图 + Mask + Foil + 所需本地纹理，WebP→PNG 转换，连同 `scene_manifest.json`、`build_scene.py`、`README.txt` 一起打包为 `<card-id>-blender.zip` 触发浏览器下载。
3. **UI 入口整合**：
   - 在 **光学解剖台（StudioView）** 的「3D 分层解剖台」与「91 卡矩阵」中提供 **「导出 Blender 场景 (.zip)」** 按钮（带进度反馈：Fetching assets → Converting → Zipping）。

---

## 8. 方案 C（未来阶段）平滑迁移计划

当未来决定提供「一键直接下载原生 `.blend`」时：

1. **服务端 Worker**：准备一个轻量 Docker 镜像（基于 `linuxserver/blender` 或官方 `blender:4.2-headless` + FastAPI/Node HTTP 包装层）。
2. **复用完全相同的脚本**：
   ```bash
   blender --background --factory-startup \
     --python build_scene.py -- \
     --manifest /tmp/job/scene_manifest.json \
     --textures /tmp/job/textures \
     --out /tmp/job/card.blend \
     --pack
   ```
3. **缓存与安全**：
   - 对 91 张内置宝可梦卡按 `(cardId, shaderVersion)` 缓存生成的 `.blend` 到 R2 / S3，命中缓存毫秒级直下。
   - 限制自定义上传图片尺寸（如 ≤ 4096px、≤ 10MB）、禁用 Python 任意代码注入（服务端只接收受限 `scene_manifest.json` 数据与图片，运行服务端内置的受信任 `build_scene.py`）。
4. **前端零改动切换**：导出按钮只需将下载器从 `exportBlenderZip(manifest)` 切换为 `POST /api/export/blend` 即可，UI 与 Manifest 结构完全不变。

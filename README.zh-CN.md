# MintHolo

[English](./README.md) | **简体中文** | [日本語](./README.ja.md)

基于 **React 19 + TypeScript + Vite + Motion + Tailwind CSS** 构建的纯 CSS 渲染 + 弹簧物理驱动 3D 全息卡牌交互项目，无需 WebGL / Three.js 即可还原实体集换式闪卡的光栅折射、局部覆膜与实体把玩手感。

## 核心特性

- **零重渲染 60fps 弹簧倾斜**：指针与陀螺仪坐标沿 `MotionValue -> useSpring -> CSS 自定义属性` 链路直接写入 DOM，交互全程不触发 React 重渲染。
- **6 种纯 CSS 全息材质预设**：
  - `basic` — 基础缎面覆膜与柔和斜向反光
  - `prism` — 经典彩虹双层对向光栅干涉 + 金属微颗粒闪烁
  - `reverse` — 局部镭射（Reverse Holo），采用 Safari 兼容的 Alpha 透明通道 PNG 遮罩
  - `cosmos` — 星空闪卡，双层反向视差星尘贴图叠加星云光谱
  - `gold` — 黑金浮雕（Secret Gold），锤纹金光 + 扭索纹 Alpha 蚀刻遮罩
  - `radiant` — 菱格耀光（Radiant），±45° 交叉棱镜光栅与冷白高光闪烁
- **聚焦放大与 3D 翻面**：点击画廊卡牌通过 Motion `layoutId` 平滑飞入屏幕中央聚焦把玩；支持双击或按 `F` 键 180° 翻面查看卡背，按 `Esc` 退出。
- **实时物理与材质调试台**：在线调节弹簧刚度、阻尼、最大倾斜角、光效强度、镜面高光、Alpha 遮罩及移动端陀螺仪（含 iOS 13+ 授权流程）。
- **面向组件化抽离的架构**：严格隔离核心引擎（`src/holo/`）与展示站业务代码（`src/demo/`），并内置 `prefers-reduced-motion` 无障碍降级与 GPU 合成层优化。

## 目录结构

```text
mintholo/
├── public/
│   ├── cards/        # 演示卡面插画
│   ├── masks/        # Alpha 透明通道 PNG 遮罩（reverse-frame.png、gold-etch.png）
│   └── textures/     # 无缝金属微颗粒与星空纹理贴图
└── src/
    ├── holo/         # 核心卡片引擎（零业务耦合，便于后续抽离为独立 npm 包）
    │   ├── components/   # HoloCard.tsx, HoloShowcase.tsx
    │   ├── hooks/        # useCardTilt.ts, useGyroscope.ts
    │   ├── styles/       # base.css + presets/*.css
    │   ├── types.ts
    │   └── index.ts
    └── demo/         # 展示站应用层（Gallery、PlaygroundBar、CardFace、App）
```

## 快速开始

```bash
pnpm install
pnpm run dev
```

代码检查与生产构建：

```bash
pnpm run lint
pnpm run build
```

## 参考与致谢

灵感源自 [simeydotme/pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) 与 [simeydotme/hover-tilt](https://github.com/simeydotme/hover-tilt)。

## 开源协议

[MIT](./LICENSE)

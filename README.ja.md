# MintHolo

[English](./README.md) | [简体中文](./README.zh-CN.md) | **日本語**

**React 19 + TypeScript + Vite + Motion + Tailwind CSS** で構築された、純粋な CSS シェーダーとスプリング物理エンジンによる 3D ホログラフィック・トレーディングカード UI プロジェクトです。WebGL / Three.js を使わずに、実物のキラカードのような回折光・部分箔押し・手触りを再現します。

## 主な機能

- **ゼロ再レンダリング 60fps 物理チルト**：ポインターやジャイロ座標を `MotionValue -> useSpring -> CSS カスタムプロパティ` 経由で直接 DOM に反映し、React の再レンダリングを発生させません。
- **6 種類の純 CSS ホログラムプリセット**：
  - `basic` — 柔らかな斜め光沢を備えたサテンラミネート加工
  - `prism` — 逆方向に干渉する 2 層レインボー回折格子 + マイクログレイン
  - `reverse` — Safari でも安定動作する Alpha チャンネル PNG マスクを用いたリバースホロ
  - `cosmos` — 2 層の逆方向パララックス星屑テクスチャと星雲グラデーション
  - `gold` — シークレットゴールド（黒金メタリック + ギョーシェ彫り Alpha マスク）
  - `radiant` — ±45° で交差するダイヤモンドプリズム格子とクローム閃光
- **ショーケース拡大 & 3D フリップ**：カードをクリックすると Motion の `layoutId` で画面中央へ滑らかにズーム。ダブルクリックまたは `F` キーで 180° 裏面フリップ、`Esc` キーで閉じます。
- **リアルタイム物理・シェーダースタジオ**：スプリング剛性・減衰・最大傾斜角・光沢強度・グレア・Alpha マスク・モバイルジャイロ（iOS 13+ 権限リクエスト対応）を即座に調整可能。
- **ライブラリ化を見据えた疎結合設計**：コアエンジン（`src/holo/`）とデモサイト（`src/demo/`）を明確に分離し、`prefers-reduced-motion` にも対応しています。

## ディレクトリ構成

```text
mintholo/
├── public/
│   ├── cards/        # コレクターカード用イラスト
│   ├── masks/        # Alpha チャンネル PNG マスク（reverse-frame.png, gold-etch.png）
│   └── textures/     # シームレス箔グレイン & 星空テクスチャ
└── src/
    ├── holo/         # コアエンジン（将来の npm パッケージ切り出しに対応）
    │   ├── components/   # HoloCard.tsx, HoloShowcase.tsx
    │   ├── hooks/        # useCardTilt.ts, useGyroscope.ts
    │   ├── styles/       # base.css + presets/*.css
    │   ├── types.ts
    │   └── index.ts
    └── demo/         # ショーケース UI（Gallery, PlaygroundBar, CardFace, App）
```

## クイックスタート

```bash
pnpm install
pnpm run dev
```

リント・ビルド：

```bash
pnpm run lint
pnpm run build
```

## 参考プロジェクト

[simeydotme/pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) および [simeydotme/hover-tilt](https://github.com/simeydotme/hover-tilt) に着想を得ています。

## ライセンス

[MIT](./LICENSE)

# MintHolo 路由架构与未来迁移 Next.js 指南

本文档记录 MintHolo 当前采用的 **TanStack Router 约定式文件系统路由** 架构设计，以及未来若演进为全栈产品时，平滑迁移至 **Next.js App Router**（或 **TanStack Start**）的完整路线图。

---

## 1. 当前架构：Vite + TanStack Router（约定式文件路由）

### 1.1 为什么选择 TanStack Router？
MintHolo 当前的定位是 **纯前端交互展示站 + GitHub Pages 静态托管 + `src/holo/` 独立组件库**。在该定位下，TanStack Router 提供了最佳平衡：
- **约定大于配置**：`src/routes/` 目录结构自动映射为路由树，无需手写 `<Routes>` 配置表。
- **端到端 TypeScript 类型安全**：`@tanstack/router-plugin/vite` 在开发与构建期自动生成 `src/routeTree.gen.ts`，所有 `<Link to="...">`、路径参数 `useParams()`、查询参数 `validateSearch` 均享受编译期类型校验与自动补全。
- **原生兼容 GitHub Pages**：使用 `createHashHistory()`（URL 形如 `#/studio/dissector?card=pgo-11`），刷新页面永不 404，无需服务端 Rewrite 规则。
- **自动按路由代码分割**：`vite.config.ts` 中开启 `autoCodeSplitting: true`，新增页面自动拆包。

### 1.2 目录结构与 URL 映射

```text
src/routes/
├── __root.tsx          → 全局布局（Header 导航、语言切换、放大遮罩层、Footer、<Outlet />）
├── index.tsx           → #/                → 自动重定向至 #/pokemon
├── pokemon.tsx         → #/pokemon         → 宝可梦 91 卡全息图鉴
├── originals.tsx       → #/originals       → MintHolo 6 张原创卡与物理调参台
└── studio/
    ├── index.tsx       → #/studio          → 自动重定向至 #/studio/dissector
    └── $tab.tsx        → #/studio/:tab     → 光学合成实验室（支持 ?card=<id> 强类型查询参数）
```

> **如何新增页面？**  
> 直接在 `src/routes/` 下新建文件（例如 `src/routes/editor.tsx` 或 `src/routes/cards/$cardId.tsx`），Vite 插件会自动更新 `src/routeTree.gen.ts`，在 `__root.tsx` 顶部导航加上 `<Link to="/editor">` 即可。

### 1.3 刻意保持「路由与业务视图解耦」
为了确保未来迁移到任何其他框架时**业务代码零重写**，我们采用 **Thin Route Wrapper（薄路由壳层）** 模式：
- `src/routes/**` 只负责读取路由参数、校验 URL Search Params 与执行跳转；
- 真正的业务页面（如 `src/demo/studio/StudioView.tsx`、`PokeGallery.tsx`、`Gallery.tsx`）以及核心引擎 `src/holo/` **完全不直接 import `@tanstack/react-router`**，而是通过普通 Props（`activeTab`、`cardId`、`onChangeTab` 等）接收状态与回调。

---

## 2. 什么时候应该迁移到 Next.js？

仅当 MintHolo 需要以下**服务端能力**，且部署平台从 GitHub Pages 迁移到 **Vercel / Cloudflare / 自建 Node.js 服务器** 时，才建议切换到 Next.js：
1. **账号体系与云端持久化**：用户登录、云端保存自定义卡牌、个人卡册同步。
2. **公开社区与 SEO**：单卡分享页需要服务端渲染动态 `<meta>` / OpenGraph 预览图（OG Image）。
3. **重计算后端 API**：例如此前调研的「方案 C：服务端 Headless Blender 渲染导出原生 `.blend`」。

> **备选路径**：如果未来只是想在保留 TanStack Router 路由体验的前提下补齐 SSR 和服务端函数，也可以优先考虑官方同源全栈方案 **TanStack Start**（迁移成本比 Next.js 更低）。

---

## 3. 迁移至 Next.js App Router 的具体步骤

由于 MintHolo 已经完成了「路由壳层」与「业务组件/核心库」的解耦，未来迁移到 Next.js App Router 非常直接：

### 3.1 文件路由 1:1 对应表

| 当前 TanStack Router (`src/routes/`) | Next.js App Router (`src/app/`) | 说明 |
|---|---|---|
| `src/routes/__root.tsx` | `src/app/layout.tsx` | 根布局（包裹 `I18nProvider`、Header、Footer） |
| `src/routes/index.tsx` | `src/app/page.tsx` | 调用 `redirect('/pokemon')` |
| `src/routes/pokemon.tsx` | `src/app/pokemon/page.tsx` | 顶部加 `'use client'`，直接复用 `PokeHoloCard` & `PokeGallery` |
| `src/routes/originals.tsx` | `src/app/originals/page.tsx` | 顶部加 `'use client'`，直接复用 `HoloCard` & `Gallery` |
| `src/routes/studio/index.tsx` | `src/app/studio/page.tsx` | 调用 `redirect('/studio/dissector')` |
| `src/routes/studio/$tab.tsx` | `src/app/studio/[tab]/page.tsx` | 用 `useParams` / `useSearchParams` / `useRouter` 替换薄壳层，`StudioView` 本体零改动 |

### 3.2 必须注意的 4 个迁移适配点
1. **`'use client'` 指令**：
   - `src/holo/`（依赖指针事件、陀螺仪、弹簧物理、`window`）、`I18nProvider`、`StudioView` 均为客户端交互模块，在 Next.js 中需在组件或页面入口顶部显式声明 `'use client'`。
2. **静态资源路径替换**：
   - 将代码中 Vite 专属的 `import.meta.env.BASE_URL` 替换为 Next.js 的根路径 `/`（或 `process.env.NEXT_PUBLIC_BASE_PATH`）；
   - 将 `src/demo/studio/rarityCatalog.ts` 中 Vite 专属的 `?raw` 样式文本导入，替换为 `fs.readFileSync`（在 Server Component 读取后作为 Props 传入 `StudioView`）或打包脚本生成 JSON。
3. **链接与路由 API 替换**：
   - `@tanstack/react-router` 的 `<Link to="/studio/$tab" params={{ tab: 'dissector' }}>` → `next/link` 的 `<Link href="/studio/dissector">`；
   - `useNavigate()` → `next/navigation` 的 `useRouter()`。
4. **移除 Vite / Hash 路由配置**：
   - 迁移到 Next.js（服务端部署）后，不再需要 `createHashHistory()`，URL 自动升级为干净的路径模式（`/studio/dissector?card=pgo-11`）；
   - 删除 `vite.config.ts`、`src/routeTree.gen.ts` 与 `@tanstack/router-plugin`。

---

## 4. 关键文件索引
- Vite 插件配置：[vite.config.ts](../vite.config.ts)
- 路由实例与 Hash 历史配置：[src/main.tsx](../src/main.tsx)
- 自动生成的类型路由树：`src/routeTree.gen.ts`（构建/开发时自动维护，切勿手改）
- 解耦后的业务视图示例：[src/demo/studio/StudioView.tsx](../src/demo/studio/StudioView.tsx)

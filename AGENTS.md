# AGENTS.md

## Commands

- `pnpm run build` — 构建库（rslib：ESM + d.ts + css，输出到 `dist/`）
- `pnpm run dev` — Rspress 文档站开发服务器（不是库的 watch 构建），默认端口 4321
- `pnpm run test` — Rstest + Testing Library，单次运行
- `pnpm run test:watch` — Rstest 监听模式
- `pnpm run typecheck` — `tsc --noEmit`
- `pnpm run docs:build` — 构建静态文档站到 `doc_build/`，再执行 `scripts/stamp.mjs` 注入构建戳
- `pnpm run docs:preview` — 本地预览 `doc_build/`（同样使用 4321 端口）
- `pnpm run release` — release-it 发版（需全局 release-it 与 `GITHUB_TOKEN`，配置在 `.release-it.json`）

## 约定

- 单组件库：组件在 `src/react-kbar.tsx`，结果列表在 `src/results.tsx`，样式在 `src/style.css`，由 `src/index.tsx` 导出（默认导出 + 具名导出 `ReactKbar`）。
- 依赖 `kbar@^1.1.0`（timc1/kbar 最新版）。1.x 相对 0.1 beta 移除了 styled-components 依赖，组件 API（KBarProvider/Portal/Positioner/Animator/Search/Results、useMatches）保持兼容；`ActionId`、`Action`、`ActionImpl` 是纯类型，须用 `import type`。
- props 的 JSDoc 会被 `@rspress/plugin-api-docgen` 抽成 API 表格，必须写中文说明；默认值用 `@default`。
- 类名前缀统一用 `react-kbar`，浮层根节点额外把 `className` 追加到 animator 上。
- 测试放 `__tests__/`，用 `@rstest/core` 的 `expect/test`，不要引 vitest；`__tests__/rstest.setup.ts` 里已显式 `afterEach(cleanup)`，别删。配置见 `rstest.config.ts`。
- 文档站根目录是 `__sites__`（不是 `docs/`）。demo 写在 `jsx preview` 代码块里，`export default` 一个无 props 的组件；文档里的包名 import 通过 Rspress 别名指向 `src/`，改源码即时生效。
- 文档站开发/预览端口在 `rspress.config.ts` 的 `builderConfig.server.port` 固定为 4321。
- 文档 demo 使用 Tailwind CSS class 写布局。Tailwind v4 在 `__sites__/tailwind.css` 引入（相对路径 `../src/style.css` 引入组件样式），`rspress.config.ts` 通过 `globalStyles` 与 `pluginTailwindcss()` 接入。Tailwind 直接扫描 `.mdx` 文本，class 要写成完整静态字符串，不要拼接。
- 部署到 GitHub Pages 项目页时必须设 `DOC_BASE=/react-kbar/`：`rspress.config.ts` 用它设置 base 并注入 `__DOC_BASE__`，PWA 的 manifest / icon 绝对路径也依赖它。
- PWA：静态资源在 `__sites__/public`，`__sites__/_pwa-update.tsx` 常驻注册 SW 与更新提示；`scripts/stamp.mjs` 把同一个构建戳写进 HTML 和 `sw.js`。
- PWA 更新提示依赖 SW 字节变化：`scripts/stamp.mjs` 用 `node:crypto` 对 `doc_build/` 内容算指纹（排除 `sw.js`、HTML 先剥旧戳再计入）。**不要用 `@jswork/build-stamp` 的 `computeBuildHash`**——它只认 `name-hash.ext`（连字符），而 Rspress 产物是 `name.hash.ext`（点号），会导致指纹恒定、`sw.js` 永不更新。
- CI：`.github/workflows/docs.yml` 在 push `main` 时依次执行 `pnpm install --frozen-lockfile`、`pnpm docs:build`、上传 `doc_build/` 并部署 Pages。脚本名是 `docs:build`。
- 发版：`.release-it.json` 里 `github.releaseNotes` 用 `${latestTag ? latestTag + '...main' : 'HEAD'}` 兼容仓库无 tag 的首次发版；`after:init` 的 `t2k` 会同步 GitHub topics 到 npm keywords，`after:bump` 会跑 `pnpm run build`。

## Docs

- Rslib: https://rslib.rs/llms.txt
- Rsbuild: https://rsbuild.rs/llms.txt
- Rspress: https://rspress.rs/llms.txt
- Rstest: https://rstest.rs/llms.txt
- kbar: https://github.com/timc1/kbar
- Tailwind CSS: https://tailwindcss.com/docs

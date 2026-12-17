# react-kbar

Command palette for React, powered by [kbar](https://github.com/timc1/kbar).

基于 kbar 1.x 的 React 命令面板（Cmd/Ctrl + K）封装：浮层、搜索框、结果列表开箱即用，样式独立可调。

```jsx
import ReactKbar from '@jswork/react-kbar';
import '@jswork/react-kbar/style.css';

const actions = [
  {
    id: 'blog',
    name: 'Blog',
    shortcut: ['b'],
    keywords: 'writing articles',
    perform: () => (window.location.pathname = 'blog'),
  },
  {
    id: 'contact',
    name: 'Contact',
    shortcut: ['c'],
    keywords: 'email',
    perform: () => (window.location.pathname = 'contact'),
  },
];

export default () => (
  <ReactKbar actions={actions}>
    <button>Cmd + K 打开命令面板</button>
  </ReactKbar>
);
```

同时提供具名导出：`import { ReactKbar } from '@jswork/react-kbar'`。样式是独立产物 `dist/style.css`，通过 `exports["./style.css"]` 暴露，JS 里不带样式副作用。

## Props

| prop | 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 命令面板挂载后页面上的内容（通常是触发按钮或应用根节点） |
| `actions` | `Action[]` | 命令列表，遵循 kbar 的 Action 结构 |
| `options` | `KBarOptions` | kbar 额外配置（动画时长、开关回调等） |
| `className` | `string` | 附加到命令面板浮层的类名，便于自定义样式 |

## 安装

```bash
pnpm add @jswork/react-kbar
```

peer 依赖：`react >= 18`、`react-dom >= 18`。

## 快速开始

```bash
pnpm install
pnpm dev        # 起文档站（改 src 即时热更新，端口 4321）
pnpm test       # 跑测试
pnpm build      # 构建库到 dist/
```

## 命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | Rspress 文档站开发服务器（默认 `http://localhost:4321/`） |
| `pnpm build` | 构建库（ESM + d.ts + css） |
| `pnpm test` / `pnpm test:watch` | Rstest + Testing Library |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm docs:build` | 构建静态文档站到 `doc_build/` |
| `pnpm docs:preview` | 本地预览构建产物（默认端口 4321） |
| `pnpm release` | release-it 发版（打 tag + GitHub Release） |

## 目录

```text
├── src/
│   ├── react-kbar.tsx    组件本体 + props 定义
│   ├── results.tsx       结果列表（KBarResults + useMatches）
│   ├── style.css         组件样式
│   └── index.tsx         对外出口
├── __sites__/            文档站（Rspress root）
│   ├── _meta.json        侧边栏顺序
│   ├── index.mdx         首页
│   └── react-kbar.mdx    组件文档
├── docs/                 AI 协作产出的 markdown，不参与构建
├── __tests__/            用例（Rstest）
├── rslib.config.ts       库构建
└── rspress.config.ts     文档站
```

工程侧：**rslib** 打包，**Rspress** 出文档和可交互 demo，**Rstest** 跑测试。文档里的 `jsx preview` 代码块会被实时编译成组件预览，不需要单独的 example 工程。

## 发版

```bash
pnpm release          # 交互式选择版本号
pnpm release -- --ci  # CI / 非交互
```

`.release-it.json` 会：交互选版本 → 跑 `t2k` → `pnpm run build` → commit + 打 `v<version>` tag → 建 GitHub Release。需要全局 `release-it` 与可用的 `gh` 认证。

## 部署文档站

`pnpm docs:build` 产出的 `doc_build/` 是纯静态站点。仓库自带 `.github/workflows/docs.yml`，push `main` 后自动发布到 GitHub Pages（首次需在仓库 Settings → Pages 把 Source 选成 GitHub Actions）。项目页部署时 `DOC_BASE=/react-kbar/`，workflow 里已填好。

## preview

- https://afeiship.github.io/react-kbar/

## license

Code released under [the MIT license](https://github.com/afeiship/react-kbar/blob/master/LICENSE.txt).

import * as path from 'node:path';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { defineConfig } from '@rspress/core';
import { pluginApiDocgen } from '@rspress/plugin-api-docgen';
import { pluginPreview } from '@rspress/plugin-preview';

const PKG_NAME = '@jswork/react-kbar';
// 部署到 Pages 项目页时把 DOC_BASE 设成 '/<repo-name>/'（对应 Rspress 的 base）
const BASE = process.env.DOC_BASE || '/';

export default defineConfig({
  root: path.join(__dirname, '__sites__'),
  title: 'react-kbar',
  lang: 'zh',
  base: BASE,
  // 文档站自带的 ⌘K/Ctrl+K 搜索会与 react-kbar 组件演示冲突，关掉文档搜索（含快捷键）。
  // 注意：Rspress 2.x 从顶层 search 读取（不是 themeConfig.search），false 时 SearchPanel 不渲染，快捷键监听也不注册。
  search: false,
  head: [
    ['link', { rel: 'manifest', href: `${BASE}manifest.webmanifest` }],
    ['link', { rel: 'icon', type: 'image/png', href: `${BASE}icon-192.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${BASE}icon-192.png` }],
    ['meta', { name: 'theme-color', content: '#0b1020' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'react-kbar' }],
  ],
  // 常驻组件：注册 SW + 挂新版本提示
  globalUIComponents: [path.join(__dirname, '__sites__/_pwa-update.tsx')],
  // 组件不自带样式副作用，文档站自己把样式挂进来（样式文件随站点放 __sites__）
  globalStyles: path.join(__dirname, '__sites__/tailwind.css'),
  builderConfig: {
    server: {
      port: 4321,
    },
    plugins: [pluginTailwindcss()],
    source: {
      define: {
        __DOC_BASE__: JSON.stringify(BASE),
        __DOC_DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
      },
    },
    resolve: {
      alias: {
        // 文档里的 demo 直接 import 包名，走源码，改完即时热更新
        [PKG_NAME]: path.join(__dirname, 'src'),
      },
    },
  },
  plugins: [
    pluginApiDocgen({
      entries: {
        ReactKbar: './src/react-kbar.tsx',
      },
      apiParseTool: 'react-docgen-typescript',
    }),
    pluginPreview(),
  ],
});

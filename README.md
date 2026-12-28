# 大肥鱼怪盗 · AI 游戏开发日志

公开记录用 AI 从零做一款原创怪盗游戏的全过程。Next.js + MDX，部署在 Vercel，没有数据库。

## 写一篇新日志

1. 复制 `templates/log-template.mdx` 到 `content/logs/`，改个文件名（文件名就是网址），例如 `2026-12-01-color-palette.mdx`。
2. 填好开头的 `title`、`date`、`chapter`、`summary`、`tools`，按 目标 / 使用的AI / 提示词 / 踩的坑 / 结果 写正文。
3. 写完把 `draft: true` 删掉（或改成 `false`），提交并推送，Vercel 会自动重新部署。

`chapter` 可选：`style` 风格筛选、`gameplay` 玩法、`script` 剧本、`ui` UI设计、`engine` 引擎、`tools` 工具调用。章节文案在 `lib/chapters.ts`。

图片放进 `public/images/`，在日志里写 `![说明](/images/xxx.png)`。

## 本地运行

```bash
npm install
npm run dev
```

## 看板娘「大肥鱼」

- 立绘：`public/mascot/dafeiyu.webp`（首页和 `/mascot` 页），所有出场都以这张为准。
- 头像：`public/mascot/avatar.webp`（从立绘裁切），组件 `components/Avatar.tsx`，`mood` 可选 `idle` / `happy` / `think` / `oops` / `sleep`（只改动效）。
- 在日志里让她出来提醒一句：`<Tip pose="oops">这里写提醒的话。</Tip>`

## 试玩（游戏构建）

`/play` 嵌入晴空涩谷。在触屏上点「全屏开始」会立即申请全屏并尝试锁定横屏。应用拦截全屏时自动切换到独立的游戏页，避免在窄小的内嵌窗口里操作。手机也可直接打开 `/game/city.html`，点「横屏全屏」或「出门」。部分应用内置浏览器会拦截全屏请求。安卓可在 Chrome 打开，iPhone 或 iPad 可在 Safari 打开。在浏览器菜单中添加到主屏幕，支持的设备会按游戏清单尝试横屏全屏启动。首次进入仍需联网。

当前预览使用 `RukaAtre1/shibuya-night` 的 `fix/jump-glider-grip` 分支，包含 `neo-shibuya` 第四章。在游戏仓库运行 `npm run build`，把 `dist/` 的内容同步到 `public/game/`。保留网站独有的模型查看器和共享资源。只清理新构建已不再引用的 `assets/city-*.js`、`assets/city-*.css`、`assets/summer-*.svg`、`assets/bay-*.svg`、`assets/city/parts/` 和 `assets/characters/whale-girl/parts/` 中的分块。分块名按内容生成，缓存一年。

`character-preview.html` 和 `assets/characters/whale-girl/` 也供角色页使用。鲸鲸的 `.vrm` 供模型查看器读取，游戏按顺序解压同一模型的分块。城市和鲸鲸的整包 `.bin` 只保留在游戏源码库。怪盗面具只保留 `/game/assets/characters/mask/mask-phantom.glb`，原来的两个地址会自动跳转。

提交前运行 `npm run check:game`，检查入口、脚本、样式、标题和加载图、主屏幕图标、分块大小与哈希、解压顺序、模型与面具。运行 `npm run check:game -- ../shibuya-night/dist` 还会逐个比对本次构建文件。检查只读。

更早的试玩（霓虹涩谷、天台球场、折光展馆、序章、雨后中心街、Sky）2026-12-25 从网站上撤下，构建好的文件在本仓库的分支 `archive/older-games`，源码在游戏仓库的同名分支（折光展馆的源码不在那里，只有构建好的文件）。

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

`/play` 只嵌入一个游戏：晴空涩谷（`public/game/city.html`），来自 `RukaAtre1/shibuya-night` 的 `neo-shibuya` 分支。更新方法：在游戏仓库 `npm run build`，把 `dist/` 里的 `city.html`、`assets/city*`、`assets/city/`、`fonts/city-*` 拷进 `public/game/`，删掉旧的 `assets/city-*` 和不再使用的 `assets/city/parts/` 分块。分块名按内容生成，缓存一年。直接玩手机横屏版可打开 `/game/city.html`，点「横屏全屏」。

`character-preview.html` 和 `assets/characters/whale-girl/` 也供角色页使用。鲸鲸的 `.vrm` 供模型查看器读取，游戏读取压缩版 `.vrm.bin`。怪盗面具只保留这个目录里的 `mask-phantom.glb`，原来的 `/characters/mask-phantom.glb` 会自动跳转。

提交前运行 `npm run check:game` 检查入口引用、旧版脚本和样式、模型及面具。有本次游戏的构建目录时，运行 `npm run check:game -- ../shibuya-night/dist` 还能逐个比对构建文件。检查只读，不会删除文件。

更早的试玩（霓虹涩谷、天台球场、折光展馆、序章、雨后中心街、Sky）2026-12-25 从网站上撤下，构建好的文件在本仓库的分支 `archive/older-games`，源码在游戏仓库的同名分支（折光展馆的源码不在那里，只有构建好的文件）。

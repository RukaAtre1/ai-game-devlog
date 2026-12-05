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

`/play` 首个标签和 `/game/act-01.html` 提供折光展馆长卷试玩。从 `C:\Agents\shibuya-night` 运行 `npm run build`，再运行 `node tools/review/package-vercel-scroll.mjs C:/Agents/ai-game-devlog/public/game`。发布时提交新入口、引用的构建输出、长卷贴图和展馆 GLB。字体、网页 VRM 和许可由现有 `public/game/` 提供。

下方是旧入口的镜像方式。更新旧入口时应保留 ACT 01 的独立入口和运行资源，或在镜像后重新运行上述打包脚本。

`/play` 页面嵌入 `public/game/` 里的游戏静态构建，来自 `RukaAtre1/shibuya-night`（当前版本 0ed59a5；`index.html` 是序章，`classic.html` 是原雨夜小街）。更新方法：

```bash
cd shibuya-night && npm ci && npm run build
rm -rf ../ai-game-devlog/public/game && cp -r dist ../ai-game-devlog/public/game
# 不放模型工作台和 4K 原模型
rm -f ../ai-game-devlog/public/game/character-preview.html ../ai-game-devlog/public/game/assets/characters/whale-girl/DeepSeek-chan.vrm ../ai-game-devlog/public/game/assets/character-*
# 也不放街区样板预览
rm -rf ../ai-game-devlog/public/game/block-preview.html ../ai-game-devlog/public/game/assets/environment ../ai-game-devlog/public/game/assets/block-*.js
```

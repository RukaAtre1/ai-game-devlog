import type { Metadata } from "next";
import ModelViewer from "./ModelViewer";
import { ARCHIVE } from "@/lib/models";
import "../spec.css";
import "./models.css";

export const metadata: Metadata = {
  title: "3D 角色模型",
  description: "《大肥鱼异闻录》的角色试装间。转动模型，查看全身、背面和表情。",
};

export default function ModelsPage() {
  return (
    <article className="sp showroom">
      <header className="sp-head">
        <a href="/spec#cast">← 设定集</a>
        <h1>3D 角色模型</h1>
      </header>
      <ModelViewer />
      <details className="mdl-archive">
        <summary>查看早期试装与鲸鲸外套概念图</summary>
        <div className="mdl-grid">
          {ARCHIVE.map(([path, caption]) => (
            <figure key={path}>
              <a href={`/characters/shots/${path}.webp`}><img src={`/characters/shots/${path}.webp`} alt={caption} loading="lazy" /></a>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </details>
      <p className="mdl-credit">
        角色模型仅供非商业审稿。鲸鲸原作上善无形，女仆设计 ZipZipPipe，建模 ニケ（CC BY-NC-SA 4.0）。
        豆包以这个鲸鲸模型为底改制，沿用同一许可。克劳德大小姐、白龙娘和基米妮的模型参照本站 2D 设定图从零制作，没有使用鲸鲸的网格。豆包参考项目提供的头像与表情图，其他造型参考
        <a href="https://space.bilibili.com/4168597"> ZipZipPipe </a>等作者的设定与
        <a href="https://github.com/lmy414/ai-chan-sheets"> AI 娘设定图集</a>（补全稿 CC BY-NC-SA 4.0），发型、服装、配件和材质由 Python 脚本在 Blender 中生成。
        <a href="/logs/2026-12-16-astra-blender-threejs-playbook"> 建模日志 ↗</a>
      </p>
    </article>
  );
}

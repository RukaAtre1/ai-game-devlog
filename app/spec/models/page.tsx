import type { Metadata } from "next";
import ModelViewer from "./ModelViewer";
import { MODELS } from "@/lib/models";
import "../spec.css";
import "./models.css";

export const metadata: Metadata = {
  title: "3D 角色模型",
  description: "《大肥鱼异闻录》角色 3D 模型进度：可在网页里转动查看。",
};

const STATUS = { done: "已完成", wip: "制作中", queued: "排队中" } as const;

export default function ModelsPage() {
  return (
    <article className="sp">
      <header className="sp-head">
        <p className="sp-kicker">设定 · 制作资料</p>
        <h1>3D 角色模型</h1>
        <p className="sp-lead">
          画风：干净日系卡通。保留动画脸和卡通着色，服装和头发像手办一样简洁。模型由 GPT-6.3 Astra 在 Blender 里制作，做法见
          <a href="/logs/2026-12-16-astra-blender-threejs-playbook">日志第 3 篇</a>。<a href="/spec">← 回到设定集</a>
        </p>
      </header>
      {MODELS.map((m) => (
        <section key={m.id} id={m.id} className="sp-sec mdl">
          <h2>
            {m.name} <span className={`mdl-status mdl-${m.status}`}>{STATUS[m.status]}</span>
          </h2>
          <p className="mdl-role">{m.role}</p>
          {m.vrm && <ModelViewer vrm={m.vrm} accessory={m.accessory} />}
          {m.shots.length > 0 && (
            <div className="mdl-grid">
              {m.shots.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={s.caption} loading="lazy" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {m.concepts && (
            <>
              <h3>怪盗外套概念（待选）</h3>
              <div className="mdl-grid">
                {m.concepts.map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={s.caption} loading="lazy" />
                    <figcaption>{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
          {m.notes.length > 0 && (
            <ul className="mdl-notes">
              {m.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <p className="mdl-credit">鲸鲸以外的角色原设来自 ZipZipPipe 等作者的 AI 娘设定图（CC BY-NC-SA 4.0 补全稿），此处仅作非商业展示。</p>
    </article>
  );
}

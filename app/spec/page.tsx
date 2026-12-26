import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import Making from "@/app/story/Making";
import PromptKit from "@/app/story/PromptKit";
import SpecSceneMethods from "@/components/SpecSceneMethods";
import { CHARACTERS, ADRS, CONCEPT_BOARDS, STAGE_SCENES } from "@/lib/spec";
import { KITS, WORLD, VILLAIN_ARC } from "@/lib/canon";
import { anchorOf, episodes, labelOf } from "@/lib/season";
import "@/app/story/story.css";
import "./spec.css";

export const metadata: Metadata = {
  title: "设定",
  description: "《大肥鱼异闻录》的人物、世界观、剧情大纲和制作资料。",
};

const sides = { crew: "鲸天魔盗团", lost: "失物招领处", free: "独立行动" } as const;

export default function SpecPage() {
  const cast = KITS.map((k) => ({ k, c: CHARACTERS.find((c) => c.id === k.id)! })).filter((x) => x.c);
  return (
    <article className="sp">
      <header className="sp-head">
        <p className="sp-kicker">设定 · 第一季《半拍》 · 设定提案</p>
        <h1>设定集</h1>
        <p className="sp-lead">先看人物与世界规则，或去 <a href="/story#outline">故事页</a> 对照每一章的剧情和玩法。</p>
        <nav className="sp-nav" aria-label="设定目录">
          <a href="#cast">人物</a><a href="#world">世界观</a><a href="#outline">剧情大纲</a><a href="#making">制作资料</a><a href="/spec/models">3D 模型</a>
        </nav>
      </header>

      <section id="cast" className="sp-sec">
        <h2>人物</h2>
        <div className="sp-cast">
          {cast.map(({ k, c }) => (
            <div key={k.id} id={k.id} className="sp-card">
              <img src={c.portrait} alt={c.name} loading="lazy" />
              <div className="sp-card-body">
                <span className={`sp-side sp-${k.side}`}>{sides[k.side]}</span>
                <h3>{c.name}</h3>
                <p className="sp-code">{c.codename}</p>
                <p className="sp-quote">{c.quote}</p>
                <p><b>弧光</b>　{k.arc}</p>
                <ul className="sp-skills">
                  {k.skills.map((s) => (
                    <li key={s.name}><b>{s.name}</b><p>{s.play}</p></li>
                  ))}
                </ul>
                <details><summary>外观</summary><p>{c.visualAnchor}</p><a href={c.sheet} target="_blank" rel="noreferrer">{c.id === "doubao" ? "查看原图" : "三视图"} ↗</a></details>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="world" className="sp-sec">
        <h2>世界观</h2>
        <p className="sp-big">{WORLD.logline}</p>
        <div className="sp-two">
          <div><h3>主题</h3><p>{WORLD.theme}</p></div>
          <div><h3>基调</h3><p>{WORLD.tone}</p></div>
        </div>
        <h3>世界规则</h3>
        <dl className="sp-rules">{WORLD.rules.map((r) => <div key={r.name}><dt>{r.name}</dt><dd>{r.line}</dd></div>)}</dl>
        <h3>核心两难</h3>
        <p className="sp-callout">{WORLD.dilemma}</p>
        <h3>Humanoid 集团 · 御堂静</h3>
        <p>{VILLAIN_ARC}</p>
      </section>

      <section id="outline" className="sp-sec">
        <h2>剧情大纲</h2>
        <p>选中章节，前往<a href="/story#outline">故事页</a>查看玩法。</p>
        <ol className="sp-eps">
          {episodes.map(ep => (
            <li key={ep.no}><a href={`/story#${anchorOf(ep)}`}><span>{labelOf(ep)}</span><b>{ep.title}</b><small>{ep.location}</small><em>{ep.story}</em></a></li>
          ))}
        </ol>
      </section>

      <section id="making" className="sp-sec">
        <h2>制作资料</h2>
        <details><summary>旧版场景、分镜与设计记录（供对照）</summary>
        <h3>场景</h3>
        <dl className="sp-rules">{STAGE_SCENES.map((s) => <div key={s.place}><dt>{s.place}</dt><dd>{s.usage}</dd></div>)}</dl>
        <div className="sp-two">{CONCEPT_BOARDS.map((b) => <figure key={b.id}><img src={b.src} alt={b.title} loading="lazy" /><figcaption>{b.caption}</figcaption></figure>)}</div>
        <p><a href="/spec/storyboard">旧版分镜本（60 镜）↗</a></p>
        <div className="st"><Making /><PromptKit book={readFileSync("public/story/blender-prompts.md", "utf8").replace(/\r/g, "")} /></div>
        <SpecSceneMethods />
        <details className="sp-adr"><summary>设计决策记录（ADR）</summary>
          {ADRS.map((a) => <div key={a.id}><b>{a.id} · {a.title}</b><p>{a.decision}</p></div>)}
        </details>
        </details>
      </section>
    </article>
  );
}

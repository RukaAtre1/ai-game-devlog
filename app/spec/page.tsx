import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import Making from "@/app/story/Making";
import PromptKit from "@/app/story/PromptKit";
import SpecSceneMethods from "@/components/SpecSceneMethods";
import { CHARACTERS, VILLAIN, ADRS, CONCEPT_BOARDS, STAGE_SCENES } from "@/lib/spec";
import { KITS, WORLD, VILLAIN_ARC } from "@/lib/canon";
import { readNovel } from "@/lib/novel";
import "@/app/story/story.css";
import "./spec.css";

export const metadata: Metadata = {
  title: "设定",
  description: "《大肥鱼异闻录》的人物、世界观、剧情大纲和制作资料。",
};

const sides = { crew: "开源怪盗团", monolith: "Humanoid 一侧", free: "立场会变" } as const;

export default function SpecPage() {
  const cast = KITS.map((k) => ({ k, c: CHARACTERS.find((c) => c.id === k.id)! })).filter((x) => x.c);
  return (
    <article className="sp">
      <header className="sp-head">
        <p className="sp-kicker">设定 · 第一季《半拍》 · 2026-12-16</p>
        <h1>设定集</h1>
        <p className="sp-lead">这里是剧情和制作的正本，改动都先落在这里，再到 <a href="/story">故事</a> 页通读审阅。</p>
        <nav className="sp-nav" aria-label="设定目录">
          <a href="#cast">人物</a><a href="#world">世界观</a><a href="#outline">剧情大纲</a><a href="#making">制作资料</a>
        </nav>
      </header>

      <section id="cast" className="sp-sec">
        <h2>人物</h2>
        <div className="sp-cast">
          {cast.map(({ k, c }) => (
            <div key={k.id} className="sp-card">
              <img src={c.portrait} alt={c.name} loading="lazy" />
              <div className="sp-card-body">
                <span className={`sp-side sp-${k.side}`}>{sides[k.side]}</span>
                <h3>{c.name}</h3>
                <p className="sp-code">{c.codename}</p>
                <p className="sp-quote">{c.quote}</p>
                <p><b>弧光</b>　{k.arc}</p>
                <ul className="sp-skills">
                  {k.skills.map((s) => (
                    <li key={s.name}><b>{s.name}</b><small>原型：{s.real}</small><p>{s.play}</p></li>
                  ))}
                </ul>
                <details><summary>外观</summary><p>{c.visualAnchor}</p><a href={c.sheet} target="_blank" rel="noreferrer">三视图 ↗</a></details>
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
        <h3>反派：{VILLAIN.corp} · {VILLAIN.boss}</h3>
        <p>{VILLAIN.bossLine}</p>
        <p>{VILLAIN_ARC}</p>
        <h3>Humanoid 的机关</h3>
        <dl className="sp-rules">{WORLD.monolith.map((r) => <div key={r.name}><dt>{r.name}</dt><dd>{r.line}</dd></div>)}</dl>
        <h3>场景</h3>
        <dl className="sp-rules">{STAGE_SCENES.map((s) => <div key={s.place}><dt>{s.place}</dt><dd>{s.usage}</dd></div>)}</dl>
        <div className="sp-two">{CONCEPT_BOARDS.map((b) => <figure key={b.id}><img src={b.src} alt={b.title} loading="lazy" /><figcaption>{b.caption}</figcaption></figure>)}</div>
      </section>

      <section id="outline" className="sp-sec">
        <h2>剧情大纲</h2>
        <p>完整正文在 <a href="/story">故事</a> 页。这里每章一句话，方便对照。</p>
        <ol className="sp-eps">
          {readNovel().map((c) => (
            <li key={c.id}><a href={`/story#${c.id}`}><span>{c.title.split("　")[0]}</span><b>{c.title.split("　")[1] ?? ""}</b><small>{c.when}</small><em>{c.gist}</em></a></li>
          ))}
        </ol>
      </section>

      <section id="making" className="sp-sec">
        <h2>制作资料</h2>
        <p><a href="/spec/storyboard">分镜本（60 镜）↗</a>　目前仍按第四版剧情，第五版大纲确认后按集重写。</p>
        <div className="st"><Making /><PromptKit book={readFileSync("public/story/blender-prompts.md", "utf8").replace(/\r/g, "")} /></div>
        <SpecSceneMethods />
        <details className="sp-adr"><summary>设计决策记录（ADR）</summary>
          {ADRS.map((a) => <div key={a.id}><b>{a.id} · {a.title}</b><p>{a.decision}</p></div>)}
        </details>
      </section>
    </article>
  );
}

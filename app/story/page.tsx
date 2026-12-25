import type { Metadata } from "next";
import type { ReactNode } from "react";
import { readNovel, type Block, type Side } from "@/lib/novel";
import { acts, anchorOf, episodes, premise } from "@/lib/season";
import { CHARACTERS } from "@/lib/spec";
import "./novel.css";
import "./outline.css";

export const metadata: Metadata = {
  title: "故事",
  description: premise,
};

function Outline() {
  const doubao = CHARACTERS.find(c => c.id === "doubao")!;
  return (
    <section className="season" id="outline" aria-labelledby="season-title">
      <header className="season-cover">
        <div>
          <p className="nv-kicker">大肥鱼异闻录　/　第一季　·　剧情与玩法提案</p>
          <h1 id="season-title">半拍</h1>
          <p className="season-lead">{premise}</p>
        </div>
        <div className="season-art" role="img" aria-label="黄昏的街道上空，一头蓝鲸慢慢游过，挡住了太阳" />
      </header>
      <div className="season-loop">
        <a href="/spec#doubao"><img src={doubao.portrait} alt="豆包，穿米色毛衣、系红围巾的广播部搭档" /></a>
        <div>
          <h2>一章怎么玩？</h2>
          <p><b>听</b>街坊说话。谁每次都只说同一句，谁就有一件事被撤回了。<b>偷</b>之前先发预告状，再混进一段不停重放的时间，在两遍之间的那半拍空隙里动手。<b>还</b>之前先问一句要不要，然后等人家说完。每赢一次，天气就变一次：黄昏，雨，夜，最后是雪。</p>
        </div>
      </div>
      <div className="season-index">
        <h2>章节大纲与玩法</h2>
        <span>{acts.length} 幕 · {episodes.length - 1} 章加尾声 · 含结局</span>
        <a href="#manuscript">读全文 ↓</a>
      </div>
      <nav className="season-nav" aria-label="按幕跳转">
        {acts.map((a, i) => <a key={a.name} href={`#act-${i+1}`}>
          <small>{a.episodes[0].no} — {a.episodes[a.episodes.length - 1].no}</small>{a.name}
        </a>)}
      </nav>
      {acts.map((act, i) => (
        <section key={act.name} className="season-act" id={`act-${i+1}`}>
          <header>
            <h3><span>第{"一二三四"[i]}幕</span>{act.name}</h3>
            <p>{act.when}　·　{act.goal}</p>
          </header>
          {act.episodes.map(ep => (
            <section className="season-ep" id={anchorOf(ep)} key={ep.no}>
              <div className="season-synopsis">
                <h4><a href={`#ch-${episodes.indexOf(ep) + 1}`}><span>{ep.no}</span>{ep.title}</a></h4>
                <small>{ep.location}</small>
                <p>{ep.story}</p>
              </div>
              <div className="season-task">
                <h5><span>玩法</span>{ep.action}</h5>
                <p>{ep.play}</p>
              </div>
            </section>
          ))}
          <a className="season-back" href="#outline">回到总览 ↑</a>
        </section>
      ))}
    </section>
  );
}

function SideItem({ s }: { s: Side }) {
  if (s.kind === "play") {
    return (
      <div className="nv-note">
        <span className="nv-tag">玩法</span>
        <b>{s.who}{s.skill && s.skill !== "无" ? ` · ${s.skill}` : ""}</b>
        <p>{s.how}</p>
      </div>
    );
  }
  return (
    <figure className="nv-fig">
      {s.src
        ? <img className="nv-pic" src={s.src} alt="" loading="lazy" />
        : s.sheet < 0
        ? <div className="nv-pic nv-todo"><span>待画</span></div>
        : <div className="nv-pic" role="img" aria-label={s.caption}
            style={{ backgroundImage: `url(/story/reel-${s.sheet}.webp)`, backgroundPosition: `${(s.tile % 2) * 100}% ${Math.floor(s.tile / 2) * 100}%` }} />}
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}

/** **加粗** 之外没有别的标记。 */
const bold = (text: string): ReactNode[] =>
  text.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));

function Text({ b }: { b: Block }) {
  if (b.kind === "break") return <hr className="nv-break" />;
  if (b.kind === "card") return <blockquote className="nv-card">{bold(b.text)}</blockquote>;
  if (b.kind === "when") return <p className="nv-when nv-mid">{b.text}</p>;
  if (b.kind === "head") return <h3 className="nv-h3">{b.text}</h3>;
  return <p>{bold(b.text)}</p>;
}

export default function Story() {
  const chapters = readNovel();
  const words = chapters.reduce((n, c) => n + c.blocks.reduce((m, b) => m + b.text.length, 0), 0);
  return (
    <article className="nv">
      <Outline />
      <section id="manuscript" className="nv-archive">
        <h2 className="nv-full">全文　·　约 {(words / 10000).toFixed(1)} 万字</h2>
        <header className="nv-head">
          <nav className="nv-toc" aria-label="目录">
            {chapters.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
          </nav>
          <p className="nv-legend">正文是剧情本身，从头到尾都有剧透。插图有游戏画面、效果图和早先的分镜，之后会按剧情重画；蓝框 <span className="nv-tag">玩法</span> 标的是这一段在游戏里怎么玩。</p>
        </header>

        {chapters.map((c) => (
          <section key={c.id} id={c.id} className="nv-ch">
            <p className="nv-when">{c.when}</p>
            <h2>{c.title}</h2>
            {c.blocks.map((b, i) => (
              <div key={i} className="nv-row">
                {b.side.length > 0 && <aside className="nv-side">{b.side.map((s, j) => <SideItem key={j} s={s} />)}</aside>}
                <Text b={b} />
              </div>
            ))}
          </section>
        ))}
        <footer className="nv-end">
          <p>（第一季　完）</p>
          <p>人物、技能和世界观见 <a href="/spec">设定</a>。</p>
        </footer>
      </section>
    </article>
  );
}

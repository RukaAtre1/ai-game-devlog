import type { Metadata } from "next";
import { readNovel, type Side } from "@/lib/novel";
import { acts, episodes, premise } from "@/lib/season";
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
        <div className="season-art" role="img" aria-label="夜色里，金井零仰望无数小纸鱼汇成的蓝鲸" />
      </header>
      <div className="season-loop">
        <a href="/spec#doubao"><img src={doubao.portrait} alt="豆包，穿米色毛衣、系红围巾的广播部搭档" /></a>
        <div>
          <h2>一章怎么玩？</h2>
          <p><b>白天</b>跟豆包听录音、问同学，找出今晚该偷的东西。<b>黄昏</b>在工坊折道具、选路线。<b>夜里</b>换上面具，潜入、滑翔、传火。第二天回到同一条街，看看谁搭上了你救回来的车。</p>
        </div>
      </div>
      <div className="season-index">
        <h2>章节大纲与玩法</h2>
        <span>{acts.length} 幕 · {episodes.length} 章 · 含结局</span>
        <a href="#manuscript">旧版正文 ↓</a>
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
            <section className="season-ep" id={`ep-${ep.no}`} key={ep.no}>
              <div className="season-synopsis">
                <h4><a href={`#ep-${ep.no}`}><span>{ep.no}</span>{ep.title}</a></h4>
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
      {s.sheet === null
        ? <div className="nv-pic nv-todo"><span>待画</span></div>
        : <div className="nv-pic" role="img" aria-label={s.caption}
            style={{ backgroundImage: `url(/story/reel-${s.sheet}.webp)`, backgroundPosition: `${(s.tile % 2) * 100}% ${Math.floor(s.tile / 2) * 100}%` }} />}
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}

export default function Story() {
  const chapters = readNovel();
  const words = chapters.reduce((n, c) => n + c.blocks.reduce((m, b) => m + b.text.length, 0), 0);
  return (
    <article className="nv">
      <Outline />
      <details id="manuscript" className="nv-archive">
        <summary>旧版小说《半拍》　·　约 {Math.round(words / 1000)} 千字</summary>
        <header className="nv-head">
          <p className="nv-legend">以下保留上一版的角色名、设定和插图，方便对照。新剧情与玩法见<a href="#outline">第一季总览</a>。</p>
          <nav className="nv-toc" aria-label="目录">
            {chapters.map((c) => <a key={c.id} href={`#${c.id}`}>{c.title}</a>)}
          </nav>
          <p className="nv-legend">正文是剧情本身。右侧的插图只是示意，之后会按剧情重画；蓝框 <span className="nv-tag">玩法</span> 标的是这一段在游戏里怎么玩。</p>
        </header>

        {chapters.map((c) => (
          <section key={c.id} id={c.id} className="nv-ch">
            <p className="nv-when">{c.when}</p>
            <h2>{c.title}</h2>
            {c.blocks.map((b, i) => (
              <div key={i} className="nv-row">
                {b.side.length > 0 && <aside className="nv-side">{b.side.map((s, j) => <SideItem key={j} s={s} />)}</aside>}
                <p>{b.text}</p>
              </div>
            ))}
          </section>
        ))}
        <footer className="nv-end">
          <p>（第一季　完）</p>
          <p>人物、技能和世界观见 <a href="/spec">设定</a>。</p>
        </footer>
      </details>
    </article>
  );
}

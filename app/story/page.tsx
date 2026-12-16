import type { Metadata } from "next";
import { EPISODES, PARTS, WORLD } from "@/lib/canon";
import "./novel.css";

export const metadata: Metadata = {
  title: "故事",
  description: "全城都听见你投降了，你却刚刚登上末班车。从头读一遍《大肥鱼异闻录》第一季。",
};

function Pic({ pic, note }: { pic: { sheet: number; tile: number } | null; note: string }) {
  if (!pic) return <div className="nv-pic nv-todo"><span>{note}</span></div>;
  return (
    <div className="nv-pic" role="img" aria-label={note}
      style={{ backgroundImage: `url(/story/reel-${pic.sheet}.webp)`, backgroundPosition: `${(pic.tile % 2) * 100}% ${Math.floor(pic.tile / 2) * 100}%` }} />
  );
}

export default function Story() {
  return (
    <article className="nv">
      <header className="nv-head">
        <p className="nv-kicker">第一季 · 剧情第五版 · 审阅稿</p>
        <h1>大肥鱼异闻录</h1>
        <p className="nv-log">{WORLD.logline}</p>
        <nav className="nv-toc" aria-label="目录">
          {PARTS.map((part) => (
            <div key={part}>
              <b>{part}</b>
              {EPISODES.filter((e) => e.part === part).map((e) => (
                <a key={e.no} href={`#ep-${e.no}`}>{e.no === "尾声" ? "尾声" : `第 ${e.no} 集`}　{e.title}</a>
              ))}
            </div>
          ))}
        </nav>
        <p className="nv-legend"><span className="nv-tag">玩法</span> 右侧蓝框标的是这一段对应的玩法：谁出场、用哪个技能、玩家要做什么。</p>
      </header>

      {EPISODES.map((e, i) => {
        const newPart = i === 0 || EPISODES[i - 1].part !== e.part;
        return (
          <section key={e.no} id={`ep-${e.no}`} className="nv-ep">
            {newPart && <h2 className="nv-part">{e.part}</h2>}
            <Pic pic={e.pic} note={e.picNote} />
            <div className="nv-grid">
              <div className="nv-text">
                <p className="nv-when">{e.no === "尾声" ? "尾声" : `第 ${e.no} 集`} · {e.when}</p>
                <h3>{e.title}</h3>
                {e.body.map((p, j) => <p key={j}>{p}</p>)}
                {e.hook && <p className="nv-hook">{e.hook}</p>}
              </div>
              <aside className="nv-play" aria-label="玩法批注">
                {e.play.map((n, j) => (
                  <div key={j} className="nv-note">
                    <span className="nv-tag">玩法</span>
                    <b>{n.who}{n.skill !== "—" ? ` · ${n.skill}` : ""}</b>
                    <p>{n.how}</p>
                  </div>
                ))}
              </aside>
            </div>
          </section>
        );
      })}
      <footer className="nv-end">
        <p>人物技能、世界观和完整大纲见 <a href="/spec">设定</a>。</p>
      </footer>
    </article>
  );
}

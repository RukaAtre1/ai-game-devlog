import type { Metadata } from "next";
import { chapters } from "@/lib/chapters";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";
import Avatar from "@/components/Avatar";

export const metadata: Metadata = { title: "关卡" };

export default function ChaptersPage() {
  const logs = getAllLogs();
  return (
    <section className="page">
      <p className="eyebrow" data-reveal>STAGE SELECT</p>
      <h1 data-reveal="1">六个关卡</h1>
      <p className="lead" data-reveal="2">从一个想法到一款能玩的游戏，分成六关。每一关的日志会自动归到这里。</p>
      <div className="route">
        {chapters.map((c) => {
          const list = logs.filter((l) => l.chapter === c.slug);
          return (
            <section key={c.slug} id={c.slug} className={`route-node ${list.length ? "open" : "locked"}`} data-reveal>
              <div className="route-dot"><span>{c.no}</span></div>
              <div className="route-card">
                <div className="route-head">
                  <h2>{c.title}</h2>
                  <span className="route-en">{c.en}</span>
                  <span className={`stage-state ${list.length ? "open" : ""}`}>{list.length ? "CLEARED " + list.length : "LOCKED"}</span>
                </div>
                <p>{c.summary}</p>
                <ul className="objectives">
                  {c.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
                {list.length > 0 ? (
                  <div className="quest-list compact">
                    {list.map((l) => (
                      <LogCard key={l.slug} log={l} />
                    ))}
                  </div>
                ) : (
                  <div className="locked-note">
                    <Avatar size={40} mood="sleep" />
                    <span>这一关还没开始，大肥鱼先摸会儿鱼……</span>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

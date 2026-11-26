import type { Metadata } from "next";
import { chapters } from "@/lib/chapters";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";
import Mascot from "@/components/Mascot";

export const metadata: Metadata = { title: "章节大纲" };

export default function ChaptersPage() {
  const logs = getAllLogs();
  return (
    <section className="page">
      <p className="eyebrow">CHAPTERS</p>
      <h1>章节大纲</h1>
      <p className="lead">从一个想法到一款能玩的游戏，分成六个阶段。每个阶段的日志会归到对应章节下。</p>
      <div className="chapters">
        {chapters.map((c) => {
          const list = logs.filter((l) => l.chapter === c.slug);
          return (
            <section key={c.slug} id={c.slug} className="chapter">
              <div className="chapter-no">{c.no}</div>
              <div className="chapter-body">
                <h2>
                  {c.title} <span className="en">{c.en}</span>
                </h2>
                <p>{c.summary}</p>
                <ul className="questions">
                  {c.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
                {list.length > 0 ? (
                  <div className="log-list compact">
                    {list.map((l) => (
                      <LogCard key={l.slug} log={l} />
                    ))}
                  </div>
                ) : (
                  <div className="empty small-empty"><Mascot pose="sleep" size={64} /><p className="muted small">还没有日志，大肥鱼先睡一会儿……</p></div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

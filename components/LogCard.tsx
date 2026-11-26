import Link from "next/link";
import type { LogMeta } from "@/lib/logs";
import { getChapter } from "@/lib/chapters";

export default function LogCard({ log, index = 0 }: { log: LogMeta; index?: number }) {
  const ch = getChapter(log.chapter);
  return (
    <Link href={`/logs/${log.slug}`} className="quest" data-reveal={index} data-tilt>
      <span className="quest-shine" aria-hidden />
      <div className="quest-meta">
        <span className="quest-type">QUEST LOG</span>
        <time dateTime={log.date}>{log.date}</time>
        {ch && <span className="chip">STAGE {ch.no} · {ch.title}</span>}
      </div>
      <h3>{log.title}</h3>
      {log.summary && <p>{log.summary}</p>}
      <span className="quest-go">阅读 ▶</span>
    </Link>
  );
}

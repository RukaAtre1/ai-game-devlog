import Link from "next/link";
import type { LogMeta } from "@/lib/logs";
import { getChapter } from "@/lib/chapters";

export default function LogCard({ log }: { log: LogMeta }) {
  const ch = getChapter(log.chapter);
  return (
    <Link href={`/logs/${log.slug}`} className="log-card">
      <div className="log-meta">
        <time dateTime={log.date}>{log.date}</time>
        {ch && <span className="tag">{ch.no} {ch.title}</span>}
      </div>
      <h3>{log.title}</h3>
      {log.summary && <p>{log.summary}</p>}
    </Link>
  );
}

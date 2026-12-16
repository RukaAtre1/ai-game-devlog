import type { Metadata } from "next";
import { getAllLogs } from "@/lib/logs";
import { chapters } from "@/lib/chapters";
import LogCard from "@/components/LogCard";

export const metadata: Metadata = { title: "开发日志" };

export default function LogsPage() {
  const logs = getAllLogs();
  return (
    <section className="page">
      <h1 data-reveal="1">开发日志</h1>
      <p className="lead" data-reveal="2">按六个阶段整理。每篇都写目标、用了哪些 AI、提示词原文、踩的坑和结果，提示词可以直接复制去试。</p>
      {chapters.map((c) => {
        const list = logs.filter((l) => l.chapter === c.slug);
        return (
          <section key={c.slug} id={c.slug} className="section" data-reveal>
            <div className="section-head"><h2>{c.no}　{c.title}</h2></div>
            {list.length ? (
              <div className="quest-list">{list.map((l, i) => <LogCard key={l.slug} log={l} index={i} />)}</div>
            ) : (
              <p className="muted small">{c.summary}　还没有日志。</p>
            )}
          </section>
        );
      })}
    </section>
  );
}

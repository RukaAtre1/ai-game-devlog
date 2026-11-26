import type { Metadata } from "next";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";

export const metadata: Metadata = { title: "开发日志" };

export default function LogsPage() {
  const logs = getAllLogs();
  return (
    <section className="page">
      <p className="eyebrow">DEV LOG</p>
      <h1>开发日志</h1>
      <p className="lead">每一篇都按同一个结构写：目标、使用的AI、提示词、踩的坑、结果。</p>
      <div className="log-list">
        {logs.map((l) => (
          <LogCard key={l.slug} log={l} />
        ))}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";
import Tip from "@/components/Tip";

export const metadata: Metadata = { title: "开发日志" };

export default function LogsPage() {
  const logs = getAllLogs();
  return (
    <section className="page">
      <p className="eyebrow" data-reveal>QUEST LOG</p>
      <h1 data-reveal="1">开发日志</h1>
      <p className="lead" data-reveal="2">每一篇都按同一个结构写：目标、使用的AI、提示词、踩的坑、结果。</p>
      <Tip pose="idle">想跟着做？每篇的「提示词」部分都是原样贴出来的，可以直接复制去试。</Tip>
      <div className="quest-list">
        {logs.map((l, i) => (
          <LogCard key={l.slug} log={l} index={i} />
        ))}
      </div>
    </section>
  );
}

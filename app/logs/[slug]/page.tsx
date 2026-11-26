import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllLogs, getLog } from "@/lib/logs";
import { getChapter } from "@/lib/chapters";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllLogs().map((l) => ({ slug: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const log = getLog((await params).slug);
  return log ? { title: log.title, description: log.summary } : {};
}

export default async function LogPage({ params }: Props) {
  const log = getLog((await params).slug);
  if (!log) notFound();
  const ch = getChapter(log.chapter);
  return (
    <article className="page post">
      <Link href="/logs" className="back">← 全部日志</Link>
      <div className="log-meta">
        <time dateTime={log.date}>{log.date}</time>
        {ch && <Link href={`/chapters#${ch.slug}`} className="tag">{ch.no} {ch.title}</Link>}
        {log.tools.map((t) => (
          <span key={t} className="tag ghost">{t}</span>
        ))}
      </div>
      <h1>{log.title}</h1>
      {log.summary && <p className="lead">{log.summary}</p>}
      <div className="prose">
        <MDXRemote source={log.content} />
      </div>
    </article>
  );
}

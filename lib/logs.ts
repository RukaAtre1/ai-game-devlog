import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const LOG_DIR = path.join(process.cwd(), "content", "logs");

export type LogMeta = {
  slug: string;
  title: string;
  date: string;
  chapter: string;
  summary: string;
  tools: string[];
  draft?: boolean;
};

export type Log = LogMeta & { content: string };

function readLog(file: string): Log {
  const raw = fs.readFileSync(path.join(LOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? "未命名"),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    chapter: String(data.chapter ?? ""),
    summary: String(data.summary ?? ""),
    tools: Array.isArray(data.tools) ? data.tools.map(String) : [],
    draft: Boolean(data.draft),
    content,
  };
}

export function getAllLogs(): Log[] {
  if (!fs.existsSync(LOG_DIR)) return [];
  return fs
    .readdirSync(LOG_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readLog)
    .filter((l) => !l.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLog(slug: string): Log | undefined {
  return getAllLogs().find((l) => l.slug === slug);
}

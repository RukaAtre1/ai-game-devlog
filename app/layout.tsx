import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "大肥鱼怪盗 · AI 游戏开发日志", template: "%s · 大肥鱼怪盗开发日志" },
  icons: { icon: "/favicon.svg" },
  description: "用 AI 从零做一款原创怪盗游戏，公开记录每一步：风格、玩法、剧本、UI、引擎和工具。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden>◆</span>
              大肥鱼怪盗<span className="brand-sub">开发日志</span>
            </Link>
            <nav className="nav">
              <Link href="/logs">日志</Link>
              <Link href="/chapters">章节</Link>
              <Link href="/mascot">看板娘</Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>Learning in public · 一边做，一边记录。原创作品，与任何现有游戏无关。</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

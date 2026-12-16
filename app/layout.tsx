import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Ocean from "@/components/Ocean";
import Effects from "@/components/Effects";
import Splash from "@/components/Splash";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "大肥鱼异闻录", template: "大肥鱼异闻录 · %s" },
  description: "用 AI 从零做一款原创怪盗游戏，公开记录每一步：风格、玩法、剧本、UI、引擎和工具。",
};

export const viewport: Viewport = { themeColor: "#060a1c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Ocean />
        <Effects />
        <Splash />
        <header className="hud">
          <div className="wrap hud-inner">
            <Link href="/" className="brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mascot/avatar.webp" alt="" width={34} height={34} className="brand-avatar" />
              <span className="brand-text">
                大肥鱼异闻录<small>用 AI 做游戏的公开记录</small>
              </span>
            </Link>
            <nav className="nav" aria-label="主导航">
              <Link href="/story"><span>故事</span></Link>
              <Link href="/play" className="nav-play"><span>试玩</span></Link>
              <Link href="/spec"><span>设定</span></Link>
              <Link href="/logs"><span>日志</span></Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <span>一边做，一边记录</span>
            <span>看板娘「大肥鱼」立绘由站长提供，原作者如需署名或调整请联系站长。</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

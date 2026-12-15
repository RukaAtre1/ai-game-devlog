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
                大肥鱼怪盗<small>AI GAME DEV LOG</small>
              </span>
            </Link>
            <nav className="nav" aria-label="主导航">
              <Link href="/story"><span>分镜</span><em>STORY</em></Link>
              <Link href="/play" className="nav-play"><span>试玩</span><em>PLAY</em></Link>
              <Link href="/logs"><span>日志</span><em>LOG</em></Link>
              <Link href="/chapters"><span>关卡</span><em>STAGE</em></Link>
              <Link href="/spec"><span>设定</span><em>SPEC</em></Link>
              <Link href="/mascot"><span>看板娘</span><em>CAST</em></Link>
            </nav>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <span>Learning in public · 一边做，一边记录</span>
            <span className="press">PRESS START TO CONTINUE<span className="blink">_</span></span>
          </div>
        </footer>
      </body>
    </html>
  );
}

import Link from "next/link";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";
import HeroStage from "@/components/HeroStage";

export default function Home() {
  const logs = getAllLogs().slice(0, 2);
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow" data-reveal="0">
            <span className="live-dot" /> 公开开发中
          </p>
          <h1 data-reveal="1">
            <span className="glitch" data-text="用 AI 做一款">用 AI 做一款</span>
            <br />
            <span className="shine-text">原创怪盗游戏</span>
          </h1>
          <p className="lead" data-reveal="2">
            《大肥鱼异闻录》是一款日式都市怪盗游戏。全城都看见你投降了，你本人还叼着半根奶油卷。这里公开记录用 AI 把它从零做出来的全过程。
          </p>
          <div className="cta" data-reveal="3">
            <Link href="/story" className="btn primary">
              <span>▶ 看故事</span>
              <small>读第一季剧情</small>
            </Link>
            <Link href="/play" className="btn play-btn">
              <span>◆ 试玩</span>
              <small>开发中版本</small>
            </Link>
            <Link href="/logs" className="btn">
              <span>读日志</span>
              <small>每一步怎么做的</small>
            </Link>
          </div>
        </div>
        <HeroStage />
      </section>

      <section className="section">
        <div className="section-head" data-reveal>
          <h2>最新日志</h2>
          <Link href="/logs" className="more">全部日志 →</Link>
        </div>
        <div className="quest-list">
          {logs.map((l, i) => (
            <LogCard key={l.slug} log={l} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}

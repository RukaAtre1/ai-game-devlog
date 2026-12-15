import Link from "next/link";
import { chapters } from "@/lib/chapters";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";
import HeroStage from "@/components/HeroStage";
import Tip from "@/components/Tip";

export default function Home() {
  const all = getAllLogs();
  const logs = all.slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow" data-reveal="0">
            <span className="live-dot" /> NOW DEVELOPING · 公开开发中
          </p>
          <h1 data-reveal="1">
            <span className="glitch" data-text="用 AI 做一款">用 AI 做一款</span>
            <br />
            <span className="shine-text">原创怪盗游戏</span>
          </h1>
          <p className="lead" data-reveal="2">
            《大肥鱼怪盗》是一款日式都市怪盗题材的原创游戏。这里公开记录我用 AI 把它从零做出来的全过程：用了什么、怎么问、踩了什么坑、最后得到了什么。
          </p>
          <div className="cta" data-reveal="3">
            <Link href="/story" className="btn primary">
              <span>▶ STORY</span>
              <small>看第一季分镜</small>
            </Link>
            <Link href="/play" className="btn play-btn">
              <span>◆ PLAY</span>
              <small>试玩开发中版本</small>
            </Link>
            <Link href="/chapters" className="btn">
              <span>STAGE SELECT</span>
              <small>看六个关卡</small>
            </Link>
          </div>
          <dl className="stats" data-reveal="4">
            <div><dt>日志</dt><dd>{all.length}</dd></div>
            <div><dt>关卡</dt><dd>6</dd></div>
            <div><dt>当前进度</dt><dd>STAGE 01</dd></div>
          </dl>
        </div>
        <HeroStage />
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              风格筛选 ✦ 玩法 ✦ 剧本 ✦ UI 设计 ✦ 引擎 ✦ 工具调用 ✦ PROMPT ✦ DEBUG ✦ SHIP IT ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-head" data-reveal>
          <h2><span className="h-en">STAGE SELECT</span>六个关卡</h2>
          <Link href="/chapters" className="more">全部关卡 →</Link>
        </div>
        <ol className="stage-grid">
          {chapters.map((c, i) => {
            const count = all.filter((l) => l.chapter === c.slug).length;
            return (
              <li key={c.slug} data-reveal={i}>
                <Link href={`/chapters#${c.slug}`} className="stage-card" data-tilt>
                  <span className="stage-no">{c.no}</span>
                  <span className="stage-t">{c.title}</span>
                  <span className="stage-en">{c.en}</span>
                  <span className={`stage-state ${count ? "open" : ""}`}>{count ? `${count} 篇日志` : "LOCKED"}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="section">
        <Tip pose="happy" title="大肥鱼 · 新手引导">
          第一次来？先看 <Link href="/logs">第 0 篇日志</Link>，了解每篇的写法；然后去 <Link href="/chapters">关卡页</Link> 按顺序跟着做。点首页上的我，可以听我多说几句哦。
        </Tip>
      </section>

      <section className="section">
        <div className="section-head" data-reveal>
          <h2><span className="h-en">LATEST QUESTS</span>最新日志</h2>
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

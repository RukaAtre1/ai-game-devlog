import Link from "next/link";
import { chapters } from "@/lib/chapters";
import { getAllLogs } from "@/lib/logs";
import LogCard from "@/components/LogCard";
import MascotHero from "@/components/MascotHero";
import Mascot from "@/components/Mascot";

export default function Home() {
  const logs = getAllLogs().slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="hero-text">
        <p className="eyebrow">AI GAME DEV LOG · LEARNING IN PUBLIC</p>
        <h1>
          用 AI 做一款
          <br />
          <span className="accent">原创怪盗游戏</span>
        </h1>
        <p className="lead">
          《大肥鱼怪盗》是一款日式都市怪盗题材的原创游戏。这里公开记录我用 AI 工具把它从零做出来的全过程：用了什么、怎么问、踩了什么坑、最后得到了什么。
        </p>
        <div className="cta">
          <Link href="/logs" className="btn primary">读开发日志</Link>
          <Link href="/chapters" className="btn">看章节大纲</Link>
        </div>
        </div>
        <MascotHero />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>六个阶段</h2>
          <Link href="/chapters" className="more">全部章节 →</Link>
        </div>
        <ol className="chapter-strip">
          {chapters.map((c) => (
            <li key={c.slug}>
              <Link href={`/chapters#${c.slug}`}>
                <span className="no">{c.no}</span>
                <span className="t">{c.title}</span>
                <span className="en">{c.en}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <Link href="/mascot" className="meet">
          <Mascot pose="cheer" size={96} />
          <div>
            <strong>认识看板娘「大肥鱼」</strong>
            <span>平时穿女仆装，出任务时换上怪盗披风。她会在日志里提醒你重点、陪你踩坑。</span>
          </div>
          <span className="meet-arrow">→</span>
        </Link>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>最新日志</h2>
          <Link href="/logs" className="more">全部日志 →</Link>
        </div>
        <div className="log-list">
          {logs.length ? logs.map((l) => <LogCard key={l.slug} log={l} />) : <div className="empty"><Mascot pose="sleep" size={110} /><p className="muted">第一篇日志正在路上……</p></div>}
        </div>
      </section>
    </>
  );
}

"use client";

import { useRef, useState } from "react";

const builds = [
  { id: "city", label: "晴空涩谷", en: "SUNNY SHIBUYA", src: "/game/city.html", note: "从零重建的白天涩谷，像走进一张画。沿着商店街、天台球场和长阶找回鲸鱼的五段歌，天色会慢慢变成黄昏。" },
  { id: "neo", label: "霓虹涩谷", en: "NEON SHIBUYA", src: "/game/neo.html", note: "一万五千栋楼的赛博涩谷。点一下楼就能钩过去，跳起来能滑翔。从五个天台取回被锁住的声音，再飞进鲸鱼的歌里。" },
  { id: "opening", label: "序 · 天台球场", en: "OPENING", src: "/game/opening.html", note: "回潮街蓝调时刻：从天台跃上高架电车，或走红色螺旋梯进站。鲸鲸的第一夜。" },
  { id: "act-01", label: "折光展馆《中心街百味图》", en: "ACT 01", src: "/game/act-01.html", note: "从雨廊进入折光展馆，带走长卷，再从雨廊或员工通道撤离。" },
  { id: "prologue", label: "序章《潮汐之眼》", en: "PROLOGUE", src: "/game/index.html", note: "灰盒试玩版：深夜电波、咖啡馆的委托、中心街筹备，23:00 潜入折光展馆取回蓝宝石胸针。" },
  { id: "street", label: "雨后中心街", en: "STREET", src: "/game/classic.html", note: "带着 ¥3,000，在末班电车 00:20 开走前逛完五家店、集齐印章。" },
  { id: "sky", label: "涩谷夜景 · Sky", en: "SKY DEMO", src: "/game/sky-demo.html", note: "真实城市数据搭的涩谷夜景，可以坐 Sky 观景台的扶梯、在屋顶漫游。" },
];

export default function GameFrame() {
  const [active, setActive] = useState(builds[0]);
  const [started, setStarted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  const fullscreen = () => {
    const el = box.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().then(() => frame.current?.focus());
  };

  return (
    <div className="console">
      <div className="console-tabs" role="tablist">
        {builds.map((b) => (
          <button
            key={b.id}
            role="tab"
            aria-selected={b.id === active.id}
            className={`console-tab ${b.id === active.id ? "on" : ""}`}
            onClick={() => {
              setActive(b);
              setStarted(false);
            }}
          >
            {b.label}
          </button>
        ))}
        <span className="console-spacer" />
        <button className="console-tool" onClick={fullscreen} disabled={!started}>⛶ 全屏</button>
        <a className="console-tool" href={active.src} target="_blank" rel="noreferrer">↗ 新窗口</a>
      </div>

      <div className="console-screen" ref={box}>
        {started ? (
          <iframe
            ref={frame}
            key={active.id}
            src={active.src}
            title={active.label}
            allow="fullscreen; autoplay; gamepad"
            allowFullScreen
            onLoad={() => frame.current?.focus()}
          />
        ) : (
          <button className="insert-coin" onClick={() => setStarted(true)}>
            <span className="coin-ring" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot/avatar.webp" alt="" width={110} height={110} />
            <strong>▶ 开始</strong>
            <span>{active.note}</span>
            <small>首次加载约 20–40 MB，请稍等片刻</small>
          </button>
        )}
        <span className="scanlines" aria-hidden />
      </div>
    </div>
  );
}

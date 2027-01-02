"use client";

import { useEffect, useRef, useState } from "react";

const games = [
  { id: "city", label: "晴空涩谷", tag: "", src: "/game/city.html", note: "从零重建的白天涩谷，像走进一张画。沿着商店街、天台球场和长阶找回鲸鱼的五段歌，天色会慢慢变成黄昏。", size: "首次加载约 20–40 MB，请稍等片刻", poster: "" },
  { id: "fuji", label: "富士山便利店", tag: "写实新场景", src: "/game/fuji.html", note: "雨刚停的黄昏，富士山脚下的便利店亮着灯。第一人称走过马路，自动门会为你打开，店里和屋后也能逛。", size: "首次加载约 30 MB，请稍等片刻", poster: "/game/assets/fuji/poster.webp" },
];

export default function GameFrame() {
  const [at, setAt] = useState(0);
  const [started, setStarted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const game = games[at];

  // /play#fuji opens with the second tab
  useEffect(() => {
    const i = games.findIndex((g) => g.id === location.hash.slice(1));
    if (i > 0) setAt(i);
  }, []);

  const pick = (i: number) => {
    if (i === at) return;
    setStarted(false);
    setAt(i);
  };

  const fullscreen = () => {
    const el = box.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.().then(() => frame.current?.focus());
  };

  return (
    <div className="console">
      <div className="console-tabs">
        {games.map((g, i) => (
          <button key={g.id} className={i === at ? "console-tab on" : "console-tab"} aria-pressed={i === at} onClick={() => pick(i)}>
            {g.label}
            {g.tag && <em>{g.tag}</em>}
          </button>
        ))}
        <span className="console-spacer" />
        <button className="console-tool" onClick={fullscreen} disabled={!started}>⛶ 全屏</button>
        <a className="console-tool" href={game.src} target="_blank" rel="noreferrer">↗ 新窗口</a>
      </div>

      <div className="console-screen" ref={box}>
        {started ? (
          <iframe
            key={game.id}
            ref={frame}
            src={game.src}
            title={game.label}
            allow="fullscreen; autoplay; gamepad"
            allowFullScreen
            onLoad={() => frame.current?.focus()}
          />
        ) : (
          <button className="insert-coin" onClick={() => setStarted(true)} style={game.poster ? { background: `linear-gradient(#03051a99, #03051acc), url(${game.poster}) center / cover` } : undefined}>
            <span className="coin-ring" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot/avatar.webp" alt="" width={110} height={110} />
            <strong>▶ 开始</strong>
            <span>{game.note}</span>
            <small>{game.size}</small>
          </button>
        )}
        <span className="scanlines" aria-hidden />
      </div>
    </div>
  );
}

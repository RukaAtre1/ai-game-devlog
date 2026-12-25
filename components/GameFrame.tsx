"use client";

import { useRef, useState } from "react";

const game = { label: "晴空涩谷", src: "/game/city.html", note: "从零重建的白天涩谷，像走进一张画。沿着商店街、天台球场和长阶找回鲸鱼的五段歌，天色会慢慢变成黄昏。" };

export default function GameFrame() {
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
      <div className="console-tabs">
        <span className="console-tab on">{game.label}</span>
        <span className="console-spacer" />
        <button className="console-tool" onClick={fullscreen} disabled={!started}>⛶ 全屏</button>
        <a className="console-tool" href={game.src} target="_blank" rel="noreferrer">↗ 新窗口</a>
      </div>

      <div className="console-screen" ref={box}>
        {started ? (
          <iframe
            ref={frame}
            src={game.src}
            title={game.label}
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
            <span>{game.note}</span>
            <small>首次加载约 20–40 MB，请稍等片刻</small>
          </button>
        )}
        <span className="scanlines" aria-hidden />
      </div>
    </div>
  );
}

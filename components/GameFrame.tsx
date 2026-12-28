"use client";

import { useRef, useState } from "react";

const game = { label: "晴空涩谷", src: "/game/city.html", note: "趁天还亮，找回鲸鱼落在街上的五段歌。" };
type MobileOrientation = ScreenOrientation & { lock?: (value: "landscape") => Promise<void> };

export default function GameFrame() {
  const [started, setStarted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  const fullscreen = async () => {
    const el = box.current;
    if (!el) return false;
    try {
      await el.requestFullscreen({ navigationUI: "hide" });
      setBlocked(false);
      frame.current?.focus();
    } catch {
      setBlocked(true);
      return false;
    }
    if (matchMedia("(pointer: coarse)").matches) {
      // Rotation can be locked by the user. Don't delay loading the game for it.
      void (screen.orientation as MobileOrientation)?.lock?.("landscape").catch(() => {});
    }
    return true;
  };

  const start = async () => {
    // Request fullscreen during the tap. The iframe loads after user activation expires.
    if (matchMedia("(pointer: coarse)").matches && !await fullscreen()) {
      // Use the whole browser viewport in webviews that disallow fullscreen.
      window.location.assign(game.src);
      return;
    }
    setStarted(true);
  };

  return (
    <div className="console">
      <div className="console-bar">
        <span className="console-title">{game.label}</span>
        <button className="console-tool" onClick={fullscreen} disabled={!started}>⛶ 全屏</button>
        <a className="console-tool" href={game.src} target="_blank" rel="noreferrer">↗ 新窗口</a>
      </div>
      {blocked && <p className="console-help" role="status">浏览器未允许全屏。请用系统浏览器打开「新窗口」，再点「横屏全屏」。</p>}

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
          <button className="insert-coin" onClick={start}>
            <span className="coin-ring" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot/avatar.webp" alt="" width={110} height={110} />
            <strong>▶ <span className="touch-wide">全屏</span>开始</strong>
            <span>{game.note}</span>
            <small>首次加载约 37 MB，建议使用 Wi-Fi</small>
          </button>
        )}
        {!started && <span className="scanlines" aria-hidden />}
      </div>
    </div>
  );
}

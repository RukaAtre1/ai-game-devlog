"use client";

import { useEffect, useRef, useState } from "react";

const lines = [
  "你好呀，我是大肥鱼！这里记录的是：怎么用 AI，从零做出一款怪盗游戏。",
  "每一篇日志都按同一个格式写：目标、用的 AI、提示词、踩的坑、结果。",
  "提示词都是原样贴出来的，看到好用的，直接复制去试试吧。",
  "踩坑不丢人，写下来就是经验值。今天也一起偷点经验值吧～",
];

export default function HeroStage() {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const text = lines[i];
  const done = shown >= text.length;

  useEffect(() => {
    setShown(0);
  }, [i]);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setI((n) => (n + 1) % lines.length), 4200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), 38);
    return () => clearTimeout(t);
  }, [shown, done]);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.setProperty("--px", String(x));
      el.style.setProperty("--py", String(y));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const next = () => (done ? setI((n) => (n + 1) % lines.length) : setShown(text.length));

  return (
    <div className="stage" ref={stage}>
      <div className="stage-ring r1" />
      <div className="stage-ring r2" />
      <div className="stage-halo" />
      <button type="button" className="stage-art" onClick={next} aria-label="和大肥鱼说话">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot/dafeiyu.webp" alt="看板娘 大肥鱼" width={900} height={1200} />
      </button>
      <span className="sparkle s1">✦</span>
      <span className="sparkle s2">✧</span>
      <span className="sparkle s3">✦</span>

      <div className="dialog hero-dialog" onClick={next} role="button" tabIndex={0} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && next()}>
        <span className="nameplate">大肥鱼</span>
        <p className="dialog-text" aria-live="polite">
          {text.slice(0, shown)}
          <span className="caret" />
        </p>
        <span className={`dialog-next ${done ? "on" : ""}`}>▼</span>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

const lines = [
  "你好呀，我是大肥鱼！这里记录怎么用 AI 做一款怪盗游戏～",
  "每篇日志都有：目标、用的 AI、提示词、踩的坑、结果。",
  "提示词都是原样贴出来的，可以直接抄作业哦。",
  "踩坑不丢人，写下来就是经验值！",
  "戳我一下，我还有话说～",
];

export default function MascotHero() {
  const [i, setI] = useState(0);
  return (
    <div className="hero-mascot">
      <div className="bubble" aria-live="polite" key={i}>
        {lines[i]}
      </div>
      <button
        type="button"
        className="mascot-btn"
        onClick={() => setI((n) => (n + 1) % lines.length)}
        aria-label="和看板娘大肥鱼说话"
      >
        <span className="mascot-backdrop" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot/dafeiyu.webp" alt="看板娘 大肥鱼" width={900} height={1200} className="mascot-img float" />
      </button>
    </div>
  );
}

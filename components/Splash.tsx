"use client";

import { useEffect, useState } from "react";

// 开场加载画面：每次打开网站只出现一次，点击可跳过。
export default function Splash() {
  const [state, setState] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("fy-splash") === "1";
      sessionStorage.setItem("fy-splash", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("gone");
      return;
    }
    const t1 = setTimeout(() => setState("leave"), 1500);
    const t2 = setTimeout(() => setState("gone"), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`splash ${state === "leave" ? "leave" : ""}`} onClick={() => setState("gone")} role="presentation">
      <div className="splash-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot/avatar.webp" alt="" className="splash-avatar" width={120} height={120} />
        <div className="splash-title">大肥鱼怪盗</div>
        <div className="splash-sub">AI GAME DEV LOG</div>
        <div className="splash-bar"><span /></div>
        <div className="splash-hint">NOW LOADING<span className="dots" /></div>
      </div>
    </div>
  );
}

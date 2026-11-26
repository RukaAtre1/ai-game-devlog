"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// 滚动出现 [data-reveal]、卡片 3D 倾斜 [data-tilt]、鼠标光斑。
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    els.forEach((el, i) => el.style.setProperty("--d", `${(Number(el.dataset.reveal) || 0) * 80}ms`));
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));

    const tilts = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    };
    const onLeave = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    if (!reduce) {
      tilts.forEach((el) => {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      });
    }

    const glow = document.querySelector<HTMLElement>(".cursor-glow");
    const onWin = (e: PointerEvent) => {
      if (glow) glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener("pointermove", onWin);

    return () => {
      io.disconnect();
      tilts.forEach((el) => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
      window.removeEventListener("pointermove", onWin);
    };
  }, [pathname]);

  return <div className="cursor-glow" aria-hidden />;
}

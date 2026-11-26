// 全站背景：深海夜色、光柱、上浮的气泡。纯 CSS 动画。
const bubbles = Array.from({ length: 22 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { left: r(1) * 100, size: 4 + r(2) * 14, delay: -r(3) * 18, dur: 12 + r(4) * 14, drift: (r(5) - 0.5) * 60 };
});

export default function Ocean() {
  return (
    <div className="ocean" aria-hidden>
      <div className="ocean-glow" />
      <div className="ocean-rays" />
      <div className="ocean-grid" />
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="bubble-p"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.dur}s`,
            ["--drift" as string]: `${b.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

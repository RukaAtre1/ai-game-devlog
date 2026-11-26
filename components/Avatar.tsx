// 看板娘头像：从立绘裁切。mood 只改变动效，不改画。
export type Mood = "idle" | "happy" | "think" | "oops" | "sleep";

export default function Avatar({ size = 64, mood = "idle", className = "" }: { size?: number; mood?: Mood; className?: string }) {
  return (
    <span className={`avatar mood-${mood} ${className}`} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mascot/avatar.webp" alt="大肥鱼" width={size} height={size} />
      {mood === "sleep" && <span className="avatar-fx">z<i>z</i><b>z</b></span>}
      {mood === "oops" && <span className="avatar-fx">!</span>}
      {mood === "happy" && <span className="avatar-fx">✦</span>}
      {mood === "think" && <span className="avatar-fx">?</span>}
    </span>
  );
}

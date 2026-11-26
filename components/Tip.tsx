import Avatar, { type Mood } from "@/components/Avatar";

type Props = { pose?: Mood | "cheer" | "wave"; title?: string; children: React.ReactNode };

const label: Record<Mood, string> = {
  idle: "大肥鱼",
  happy: "大肥鱼 · 好耶",
  think: "大肥鱼 · 想一想",
  oops: "大肥鱼 · 小心踩坑",
  sleep: "大肥鱼 · 摸鱼中",
};

export default function Tip({ pose = "think", title, children }: Props) {
  const mood: Mood = pose === "cheer" ? "happy" : pose === "wave" ? "idle" : pose;
  return (
    <aside className={`dialog tip tip-${mood}`} data-reveal>
      <Avatar size={64} mood={mood} />
      <div className="dialog-body">
        <span className="nameplate">{title ?? label[mood]}</span>
        <div className="dialog-text">{children}</div>
      </div>
    </aside>
  );
}

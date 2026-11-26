import Mascot, { type MascotPose } from "@/components/Mascot";

type Props = { pose?: MascotPose; title?: string; children: React.ReactNode };

const defaultTitle: Record<MascotPose, string> = {
  idle: "大肥鱼提醒",
  wave: "大肥鱼说",
  cheer: "做得好！",
  think: "想一想",
  oops: "小心踩坑",
  sleep: "摸鱼时间",
};

export default function Tip({ pose = "think", title, children }: Props) {
  return (
    <aside className={`tip tip-${pose}`}>
      <div className="tip-face">
        <Mascot pose={pose} size={64} />
      </div>
      <div className="tip-body">
        <strong className="tip-title">{title ?? defaultTitle[pose]}</strong>
        <div>{children}</div>
      </div>
    </aside>
  );
}

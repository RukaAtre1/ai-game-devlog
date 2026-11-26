import type { Metadata } from "next";
import Mascot, { type MascotPose } from "@/components/Mascot";

export const metadata: Metadata = { title: "看板娘 大肥鱼" };

const poses: { pose: MascotPose; label: string; line: string }[] = [
  { pose: "wave", label: "打招呼", line: "欢迎来玩！今天也一起偷点经验值吧～" },
  { pose: "cheer", label: "成功了", line: "跑通了！这一步记下来，下次就不会忘。" },
  { pose: "think", label: "思考中", line: "这个提示词……是不是可以再具体一点？" },
  { pose: "oops", label: "踩坑了", line: "呜哇，报错了！别慌，踩的坑也是素材。" },
  { pose: "sleep", label: "摸鱼中", line: "这一章还没开始写……先睡一会儿。" },
  { pose: "idle", label: "待机", line: "有问题就看日志，日志里都写着呢。" },
];

export default function MascotPage() {
  return (
    <section className="page">
      <p className="eyebrow">MEET THE MASCOT</p>
      <h1>看板娘「大肥鱼」</h1>
      <div className="profile">
        <div className="profile-art">
          <span className="mascot-backdrop" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mascot/dafeiyu.webp" alt="看板娘 大肥鱼 立绘" width={900} height={1200} className="mascot-img float" />
        </div>
        <dl className="profile-list">
          <div><dt>身份</dt><dd>怪盗团见习生 · 本站看板娘</dd></div>
          <div><dt>种族</dt><dd>鲸鱼（自称“只是骨架大”）</dd></div>
          <div><dt>特征</dt><dd>鲸鳍耳朵、会摇的尾巴、深海蓝长发</dd></div>
          <div><dt>衣柜</dt><dd>平时穿女仆装；出任务时换上红里子的怪盗披风，把眼罩推到头顶</dd></div>
          <div><dt>喜欢</dt><dd>好用的提示词、一次跑通的代码、深夜的涩谷</dd></div>
          <div><dt>讨厌</dt><dd>没写注释的代码、忘记保存的进度</dd></div>
          <div><dt>工作</dt><dd>陪你读日志，在关键处提醒你，在踩坑时安慰你</dd></div>
        </dl>
      </div>

      <h2 className="sub">Q 版表情包 · 怪盗出任务版</h2>
      <p className="muted">日志里的提示框、空页面和 404 都由她来出场。</p>
      <div className="pose-grid">
        {poses.map((p) => (
          <figure key={p.pose} className="pose-card">
            <Mascot pose={p.pose} size={140} />
            <figcaption>
              <strong>{p.label}</strong>
              <span>{p.line}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="muted small credit">立绘：社区流传的「大肥鱼」同人形象，由站长提供。Q 版表情包：本站用代码手绘。如果你是立绘作者，希望署名或调整，欢迎联系站长。</p>
    </section>
  );
}

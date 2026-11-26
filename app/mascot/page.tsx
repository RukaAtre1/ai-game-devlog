import type { Metadata } from "next";
import Avatar, { type Mood } from "@/components/Avatar";

export const metadata: Metadata = { title: "看板娘 大肥鱼" };

const stats = [
  { k: "提示词功力", v: 82 },
  { k: "踩坑抗性", v: 64 },
  { k: "摸鱼技巧", v: 95 },
  { k: "代码直觉", v: 71 },
];

const voice: { mood: Mood; label: string; line: string }[] = [
  { mood: "idle", label: "登场", line: "欢迎来玩！今天也一起偷点经验值吧～" },
  { mood: "happy", label: "成功", line: "跑通了！这一步记下来，下次就不会忘。" },
  { mood: "think", label: "思考", line: "这个提示词……是不是可以再具体一点？" },
  { mood: "oops", label: "踩坑", line: "呜哇，报错了！别慌，踩的坑也是素材。" },
  { mood: "sleep", label: "摸鱼", line: "这一关还没开始写……先睡一会儿。" },
];

export default function MascotPage() {
  return (
    <section className="page">
      <p className="eyebrow" data-reveal>CHARACTER PROFILE</p>
      <h1 data-reveal="1">看板娘「大肥鱼」</h1>
      <div className="profile">
        <div className="profile-art" data-reveal="1">
          <div className="stage-halo" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mascot/dafeiyu.webp" alt="看板娘 大肥鱼 立绘" width={900} height={1200} />
        </div>
        <div className="profile-card" data-reveal="2">
          <div className="profile-title">
            <span className="rarity">★★★★★</span>
            <strong>大肥鱼</strong>
            <span className="muted">鲸鱼女仆 · 本站看板娘</span>
          </div>
          <dl className="profile-list">
            <div><dt>特征</dt><dd>鲸鳍耳朵、鲸鱼尾巴、深海蓝长发、蝴蝶结发饰</dd></div>
            <div><dt>喜欢</dt><dd>好用的提示词、一次跑通的代码、深夜的城市</dd></div>
            <div><dt>讨厌</dt><dd>没写注释的代码、忘记保存的进度</dd></div>
            <div><dt>工作</dt><dd>陪你读日志，在关键处提醒你，在踩坑时安慰你</dd></div>
          </dl>
          <div className="bars">
            {stats.map((s) => (
              <div key={s.k} className="bar">
                <span>{s.k}</span>
                <span className="bar-track"><span className="bar-fill" style={{ ["--v" as string]: `${s.v}%` }} /></span>
                <b>{s.v}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="sub" data-reveal><span className="h-en">VOICE LINES</span>台词</h2>
      <div className="voice-list">
        {voice.map((v, i) => (
          <div key={v.mood} className="dialog voice" data-reveal={i}>
            <Avatar size={52} mood={v.mood} />
            <div className="dialog-body">
              <span className="nameplate">{v.label}</span>
              <p className="dialog-text">{v.line}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="muted small credit">立绘：社区流传的「大肥鱼」同人形象，由站长提供。如果你是作者，希望署名或调整，欢迎联系站长。</p>
    </section>
  );
}

import type { Metadata } from "next";
import GameFrame from "@/components/GameFrame";
import Tip from "@/components/Tip";

export const metadata: Metadata = { title: "试玩" };

const keys = [
  ["W A S D", "移动"],
  ["Shift", "跑"],
  ["鼠标 / 方向键", "转视角（点击画面锁定鼠标）"],
  ["E", "进店 / 互动（长按推、转、拆）"],
  ["Space", "序章：跳，空中再按展开鲸鳍滑翔"],
  ["1 / 2", "序章：使用工具"],
  ["Q", "序章：放下胸针；中心街：离开店铺"],
  ["Tab", "序章：笔记"],
  ["M", "静音"],
];

export default function PlayPage() {
  return (
    <section className="page play">
      <p className="eyebrow" data-reveal>
        <span className="live-dot" /> PLAYABLE BUILD · 开发中版本
      </p>
      <h1 data-reveal="1">试玩《大肥鱼怪盗》</h1>
      <p className="lead" data-reveal="2">
        这是正在开发的版本，每次更新日志时都会顺手更新这里。序章《潮汐之眼》已经能从头玩到尾，但场景还是灰盒（方块和胶囊人），精模正在做。另外两段是早期的独立场景。
      </p>

      <div data-reveal="3">
        <GameFrame />
      </div>

      <div className="play-info">
        <div className="keys" data-reveal>
          <h2 className="sub"><span className="h-en">CONTROLS</span>操作</h2>
          <dl>
            {keys.map(([k, v]) => (
              <div key={k}>
                <dt>{k.split(" / ").map((x, i) => <kbd key={i}>{x}</kbd>)}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal="1">
          <Tip pose="think" title="大肥鱼 · 试玩须知">
            请用电脑上的 Chrome / Edge 打开，需要 WebGL2，手机暂时玩不了。键盘没反应的话，先点一下游戏画面。卡住了就点「新窗口」单独打开。
          </Tip>
          <p className="muted small">
            主角模型为单独署名的第三方角色（已取得使用授权），城市数据来自 PLATEAU，署名与许可见游戏内资源目录。
          </p>
        </div>
      </div>
    </section>
  );
}

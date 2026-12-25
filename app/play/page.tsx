import type { Metadata } from "next";
import GameFrame from "@/components/GameFrame";
import Tip from "@/components/Tip";

export const metadata: Metadata = { title: "试玩" };

const keys = [
  ["W A S D", "移动"],
  ["Shift", "跑"],
  ["鼠标 / 方向键", "转视角（点击画面锁定鼠标）"],
  ["E", "互动 / 取卷 / 撤离"],
  ["R", "折光展馆快卸长卷，触发两星警报"],
  ["Esc", "放开鼠标"],
  ["Space", "跳，空中再按展开鲸鳍滑翔"],
  ["左键 / F", "晴空涩谷、霓虹涩谷：钩索"],
  ["触屏", "晴空涩谷、霓虹涩谷：左手摇杆，右手转镜头，点一下楼出钩索"],
  ["1 / 2", "序章：使用工具"],
  ["Q", "霓虹涩谷：停电；序章：放下胸针；中心街：离开店铺"],
  ["Tab", "序章：笔记"],
  ["M", "静音"],
];

export default function PlayPage() {
  return (
    <section className="page play">
      <p className="eyebrow" data-reveal>
        <span className="live-dot" /> 开发中版本
      </p>
      <h1 data-reveal="1">试玩《大肥鱼异闻录》</h1>
      <p className="lead" data-reveal="2">
        最新试玩是晴空涩谷：一条从零重建的白天街道，可以走路、滑翔、用钩索上楼顶，还能切换到黄昏。霓虹涩谷、天台球场、折光展馆、旧序章、雨后中心街和 Sky 仍可从下方标签打开。
      </p>

      <div data-reveal="3">
        <GameFrame />
      </div>

      <div className="play-info">
        <div className="keys" data-reveal>
          <h2 className="sub">操作</h2>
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
            晴空涩谷和霓虹涩谷可以在平板上用手指玩，横屏最合适。其余几个目前要用电脑上的 Chrome / Edge 打开。都需要 WebGL2。键盘没反应的话，先点一下游戏画面。卡住了就点「新窗口」单独打开。
          </Tip>
          <p className="muted small">
            主角模型为单独署名的第三方角色（已取得使用授权），城市数据来自 PLATEAU，署名与许可见游戏内资源目录。
          </p>
        </div>
      </div>
    </section>
  );
}

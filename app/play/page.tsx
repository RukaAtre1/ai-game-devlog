import type { Metadata } from "next";
import GameFrame from "@/components/GameFrame";
import Tip from "@/components/Tip";

export const metadata: Metadata = { title: "试玩" };

const keys = [
  ["W A S D", "移动"],
  ["Shift", "跑"],
  ["鼠标 / 方向键", "转视角（点击画面锁定鼠标）"],
  ["Space", "跳，空中再按展开鲸鳍滑翔"],
  ["左键 / F", "钩索"],
  ["触屏", "左手摇杆，右手转镜头，点一下楼出钩索"],
  ["M", "静音"],
  ["Esc", "放开鼠标"],
];

export default function PlayPage() {
  return (
    <section className="page play">
      <p className="eyebrow" data-reveal>
        <span className="live-dot" /> 开发中版本
      </p>
      <h1 data-reveal="1">试玩《大肥鱼异闻录》</h1>
      <p className="lead" data-reveal="2">
        晴空涩谷：一座从零重建的白天街区，可以走路、滑翔、用钩索上楼顶，还能切换到黄昏。
        新加的「富士山便利店」是写实场景：雨后黄昏，第一人称走走看看。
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
            平板上可以直接用手指玩，横屏最合适。键盘没反应的话，先点一下游戏画面。卡住了就点「新窗口」单独打开。
          </Tip>
          <p className="muted small">
            主角模型为单独署名的第三方角色（已取得使用授权），署名与许可见游戏内资源目录。街上的行人由 VRoid Project 的 CC0 示例角色改造，走路动作来自 Quaternius 的 CC0 动作库，<a href="/game/assets/city/CREDITS.txt" target="_blank" rel="noreferrer">完整署名</a>。富士山的地形和雪来自 Copernicus 卫星数据，部分地面材质来自 Poly Haven 的 CC0 扫描，<a href="/game/assets/fuji/CREDITS.txt" target="_blank" rel="noreferrer">场景来源</a>。
          </p>
        </div>
      </div>
    </section>
  );
}

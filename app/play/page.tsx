import type { Metadata } from "next";
import GameFrame from "@/components/GameFrame";
import Tip from "@/components/Tip";

export const metadata: Metadata = { title: "试玩" };

const keys = [
  ["WASD / 方向键", "移动"],
  ["Shift", "按住跑步，滑翔时按住俯冲"],
  ["鼠标", "转视角，点击画面锁定鼠标"],
  ["Space", "轻按跳跃，空中再按可二段跳，按住滑翔"],
  ["左键 / F", "瞄准墙面发射钩索"],
  ["R", "回到上一个安全落脚点"],
  ["Esc", "放开鼠标"],
  ["触屏", "左手移动，右手拖动转视角，轻点墙面发射钩索"],
  ["跳 / 滑翔", "点一下起跳，空中再点展开鲸鳍，再点收翼"],
  ["右上角", "开关声音，解锁天气后可切换晴天、黄昏和下雨"],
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
            手机和平板点「全屏开始」，把屏幕横过来。应用内无法全屏时，用系统浏览器打开「新窗口」里的游戏。键盘没反应的话，先点一下游戏画面。
          </Tip>
          <p className="muted small">
            主角模型为单独署名的第三方角色（已取得使用授权），署名与许可见游戏内资源目录。街上的行人由 VRoid Project 的 CC0 示例角色改造，走路动作来自 Quaternius 的 CC0 动作库，<a href="/game/assets/city/CREDITS.txt" target="_blank" rel="noreferrer">完整署名</a>。
          </p>
        </div>
      </div>
    </section>
  );
}

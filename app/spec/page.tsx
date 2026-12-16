import type { Metadata } from "next";
import Tip from "@/components/Tip";
import SpecBoard from "@/components/SpecBoard";
import { SPEC_META } from "@/lib/spec";

export const metadata: Metadata = {
  title: "剧情设定 SPEC",
  description: "《大肥鱼异闻录 / SHIBUYA NIGHT》汐见坂高中与山城双站，第一案《开往昨天的教室》的剧情、玩法与概念图。",
};

export default function SpecPage() {
  return (
    <section className="page spec-page">
      <p className="eyebrow" data-reveal="0">
        <span className="live-dot" /> NARRATIVE &amp; PIPELINE SPEC · {SPEC_META.docId}
      </p>
      <h1 data-reveal="1">大肥鱼异闻录 · 设定与开发总览</h1>
      <p className="lead" data-reveal="2">
        <a href="/story" style={{color:"var(--cyan)"}}>第一季分镜本 · 52 镜 ↗</a>　<a href="/story#prompts">Blender 提示词 ↗</a>　剧情 v4.0 待审（分镜本仍是 v3.3 旧主线，定稿后重写）。<a href="#hillside">查看首案 ↓</a>
      </p>

      <div className="spec-rfc" data-reveal="3">
        <div className="spec-rfc-grid">
          <div>
            <small>文档版本 VERSION</small>
            <b>{SPEC_META.docId} · {SPEC_META.version}</b>
          </div>
          <div>
            <small>评审状态 STATUS</small>
            <b className="spec-status-pill">{SPEC_META.status}</b>
          </div>
          <div>
            <small>最后同步 UPDATED</small>
            <b>{SPEC_META.updated}</b>
          </div>
          <div>
            <small>产品定位 GENRE</small>
            <b>{SPEC_META.genre}</b>
          </div>
        </div>
        <div className="spec-logline">
          <span>一句话高概念 · LOGLINE</span>
          <p>{SPEC_META.logline}</p>
        </div>
      </div>

      <Tip pose="think" title="大肥鱼 · 人机双轨分工说明">
        这一页是<strong>专为你交互拍板的精简工作台</strong>，只保留决策要点；更详细的坐标契约、系统参数与工程细则已存放在 GitHub 仓库的 <code>docs/setting-and-dev-pipeline.md</code>，供各个开发 Agent 直接读取执行。
      </Tip>

      <SpecBoard />
    </section>
  );
}

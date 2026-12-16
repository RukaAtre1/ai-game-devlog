import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import Making from "@/app/story/Making";
import PromptKit from "@/app/story/PromptKit";
import "@/app/story/story.css";
import Tip from "@/components/Tip";
import SpecBoard from "@/components/SpecBoard";
import { SPEC_META } from "@/lib/spec";

export const metadata: Metadata = {
  title: "设定",
  description: "《大肥鱼异闻录 / SHIBUYA NIGHT》汐见坂高中与山城双站，第一案《开往昨天的教室》的剧情、玩法与概念图。",
};

export default function SpecPage() {
  return (
    <section className="page spec-page">
      <p className="eyebrow" data-reveal="0">
        <span className="live-dot" /> 设定与制作 · {SPEC_META.docId}
      </p>
      <h1 data-reveal="1">大肥鱼异闻录 · 设定与开发总览</h1>
      <p className="lead" data-reveal="2">
        <a href="/story" style={{color:"var(--cyan)"}}>第一季分镜本 · 60 镜 ↗</a>　剧情第四版：克劳德「同伴 → 被控制 → 唤醒」。<a href="#making">美术与建模提示词 ↓</a>
      </p>

      <div className="spec-rfc" data-reveal="3">
        <div className="spec-rfc-grid">
          <div>
            <small>文档版本</small>
            <b>{SPEC_META.docId} · {SPEC_META.version}</b>
          </div>
          <div>
            <small>评审状态</small>
            <b className="spec-status-pill">{SPEC_META.status}</b>
          </div>
          <div>
            <small>最后同步</small>
            <b>{SPEC_META.updated}</b>
          </div>
          <div>
            <small>产品定位</small>
            <b>{SPEC_META.genre}</b>
          </div>
        </div>
        <div className="spec-logline">
          <span>一句话概念</span>
          <p>{SPEC_META.logline}</p>
        </div>
      </div>

      <Tip pose="think" title="大肥鱼 · 人机双轨分工说明">
        这一页是<strong>专为你交互拍板的精简工作台</strong>，只保留决策要点；更详细的坐标契约、系统参数与工程细则已存放在 GitHub 仓库的 <code>docs/setting-and-dev-pipeline.md</code>，供各个开发 Agent 直接读取执行。
      </Tip>

      <SpecBoard />
      <section id="making" className="spec-sec st">
        <Making />
        <PromptKit book={readFileSync("public/story/blender-prompts.md", "utf8").replace(/\r/g, "")} />
      </section>
    </section>
  );
}

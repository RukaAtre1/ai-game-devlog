import type { Metadata } from "next";
import Tip from "@/components/Tip";
import SpecBoard from "@/components/SpecBoard";
import { SPEC_META } from "@/lib/spec";

export const metadata: Metadata = {
  title: "剧情设定 SPEC",
  description: "《大肥鱼异闻录》剧情世界观与叙事设计规范（RFC / Narrative Design Bible）。",
};

export default function SpecPage() {
  return (
    <section className="page spec-page">
      <p className="eyebrow" data-reveal="0">
        <span className="live-dot" /> NARRATIVE DESIGN SPEC · {SPEC_META.docId}
      </p>
      <h1 data-reveal="1">剧情与世界观设计规范</h1>
      <p className="lead" data-reveal="2">
        按互联网大厂 RFC 设计规范与游戏工作室 Narrative Bible 标准整理：将「开源 vs 闭源」哲学冲突直接翻译为可玩的 3D 箱庭都市怪盗剧情与系统规则。
      </p>

      {/* Big-Tech RFC / GDD Metadata Header */}
      <div className="spec-rfc" data-reveal="3">
        <div className="spec-rfc-grid">
          <div>
            <small>文档编号 DOC ID</small>
            <b>{SPEC_META.docId} · {SPEC_META.version}</b>
          </div>
          <div>
            <small>评审状态 STATUS</small>
            <b className="spec-status-pill">{SPEC_META.status}</b>
          </div>
          <div>
            <small>最后修订 UPDATED</small>
            <b>{SPEC_META.updated}</b>
          </div>
          <div>
            <small>产品定位 GENRE</small>
            <b>{SPEC_META.genre}</b>
          </div>
        </div>
        <div className="spec-logline">
          <span>一句话核心高概念 · LOGLINE</span>
          <p>{SPEC_META.logline}</p>
        </div>
      </div>

      <Tip pose="think" title="大肥鱼 · 设定文档读法">
        这一页不是零散点子堆砌，而是给策划、编剧、美术和程序共同对齐用的<strong>设计规范（Design Spec）</strong>：从流程、边界、系统循环、角色圣经，一路落到整季节拍、互动分镜和 ADR 决策记录。
      </Tip>

      <SpecBoard />
    </section>
  );
}

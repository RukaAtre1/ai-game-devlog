"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ADRS,
  CHARACTERS,
  COLD_OPEN_SHOTS,
  CONCEPT_BOARDS,
  DAY_NIGHT_LOOP,
  GOALS_SPEC,
  METAPHOR_MAP,
  NON_GOALS_SPEC,
  PIPELINE_PHASES,
  SEASON_BEATS,
  type CharacterDossier,
  type ConceptBoard,
} from "@/lib/spec";

const SECTIONS = [
  { id: "pipeline", no: "01", label: "设计流程" },
  { id: "onepager", no: "02", label: "概念与边界" },
  { id: "loop", no: "03", label: "昼夜循环" },
  { id: "cast", no: "04", label: "角色圣经" },
  { id: "beats", no: "05", label: "整季节拍" },
  { id: "storyboard", no: "06", label: "冷开场分镜" },
  { id: "adr", no: "07", label: "决策记录" },
  { id: "art", no: "08", label: "概念美术" },
];

type FactionFilter = "all" | CharacterDossier["faction"];

export default function SpecBoard() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [faction, setFaction] = useState<FactionFilter>("all");
  const [shotIdx, setShotIdx] = useState(0);
  const [showAllShots, setShowAllShots] = useState(false);
  const [zoomArt, setZoomArt] = useState<ConceptBoard | null>(null);

  useEffect(() => {
    if (!zoomArt) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomArt(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomArt]);

  const activePhase = PIPELINE_PHASES[phaseIdx];
  const filteredCast = faction === "all" ? CHARACTERS : CHARACTERS.filter((c) => c.faction === faction);
  const activeShot = COLD_OPEN_SHOTS[shotIdx];

  return (
    <div className="spec-root">
      {/* Sticky Quick-Jump Nav */}
      <nav className="spec-toc" aria-label="文档目录">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="spec-toc-link">
            <em>{s.no}</em>
            <span>{s.label}</span>
          </a>
        ))}
      </nav>

      {/* 01 · 设计流程 */}
      <section id="pipeline" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">01 · NARRATIVE DESIGN PIPELINE</span>
            大厂级剧情设计流程（5 步工业化交付）
          </h2>
          <span className="chip">PRODUCTION WORKFLOW</span>
        </div>
        <p className="muted spec-intro">
          参考互联网大厂 RFC 设计规范与游戏工作室 Narrative Bible 流程：先锁定隐喻边界与系统耦合，再展开角色、季度节拍和可玩分镜，最后用 ADR 追踪决策变更。点击下方各阶段查看交付物标准。
        </p>

        <div className="spec-pipe-tabs" role="tablist" aria-label="设计流程阶段">
          {PIPELINE_PHASES.map((p, i) => (
            <button
              key={p.step}
              type="button"
              role="tab"
              aria-selected={i === phaseIdx}
              className={`spec-pipe-tab ${i === phaseIdx ? "on" : ""}`}
              onClick={() => setPhaseIdx(i)}
            >
              <span className="spec-pipe-no">PHASE {p.step}</span>
              <strong>{p.phase}</strong>
              <small>{p.en}</small>
            </button>
          ))}
        </div>

        <div className="spec-pipe-detail" role="tabpanel">
          <div className="spec-pipe-meta">
            <div>
              <small>负责人 OWNER</small>
              <b>{activePhase.owner}</b>
            </div>
            <div>
              <small>核心交付物 DELIVERABLE</small>
              <b>{activePhase.deliverable}</b>
            </div>
          </div>
          <p className="spec-pipe-summary">{activePhase.summary}</p>
          <ul className="objectives spec-check">
            {activePhase.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 · 高概念、隐喻映射与设计边界 */}
      <section id="onepager" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">02 · ONE-PAGER: GOALS, NON-GOALS & METAPHOR</span>
            核心隐喻映射与设计边界
          </h2>
          <span className="chip">RFC SCOPE</span>
        </div>

        <div className="spec-split">
          <div className="spec-box spec-box-go">
            <div className="spec-box-tag">GOALS · 核心支柱</div>
            <ul>
              {GOALS_SPEC.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div className="spec-box spec-box-no">
            <div className="spec-box-tag">NON-GOALS · 明确不做</div>
            <ul>
              {NON_GOALS_SPEC.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="spec-sub">「开源 vs 闭源」世界观与系统玩法映射表</h3>
        <div className="spec-table-wrap">
          <table className="spec-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>开源意象 · 怪盗「暗潮」→「鲸落」</th>
                <th>闭源意象 · 「黑盒信托」</th>
                <th>实际游戏规则（Gameplay）</th>
              </tr>
            </thead>
            <tbody>
              {METAPHOR_MAP.map((row) => (
                <tr key={row.concept}>
                  <td><strong>{row.concept}</strong></td>
                  <td>{row.openSource}</td>
                  <td>{row.closedSource}</td>
                  <td className="spec-rule-cell">{row.gameplayRule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 03 · 昼夜双线箱庭循环 */}
      <section id="loop" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">03 · CORE LOOP × NARRATIVE COUPLING</span>
            P5R 式昼夜箱庭双线循环
          </h2>
          <span className="chip">SYSTEMS DESIGN</span>
        </div>
        <p className="muted spec-intro">
          拒绝“跑路模拟器”与割裂的过场剧情。白天在校园与中心街积累资金、身份、人际了解度；夜晚在高密度 3D 黑盒殿堂内以多解法盗回街区记忆；次日直接改变街道与同桌关系。
        </p>

        <div className="spec-loop-grid">
          {DAY_NIGHT_LOOP.map((node, idx) => (
            <div key={node.slot} className={`spec-loop-card tone-${node.color}`}>
              <div className="spec-loop-top">
                <span className="spec-loop-idx">0{idx + 1}</span>
                <div>
                  <span className="spec-loop-slot">{node.slot}</span>
                  <strong>{node.sub}</strong>
                </div>
              </div>
              <ul>
                {node.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="spec-callout">
          <b>双向了解度机制（双面走钢丝）</b>：白天与克劳德大小姐喝红茶、聊吐槽提升的「了解度」，能在夜里提前标出她布防的出口；反之，夜里留下的烟雾罐残骸、移动展板或目击线索会累积「身份线索」，第二天在教室里变成她试探你的推理证据。
        </div>
      </section>

      {/* 04 · 角色圣经 */}
      <section id="cast" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">04 · CHARACTER BIBLE & FACTIONS</span>
            角色圣经与阵营档案
          </h2>
          <div className="spec-filter" role="group" aria-label="按阵营筛选角色">
            {(
              [
                ["all", "全员 (10)"],
                ["whalefall", "开源怪盗团 (5)"],
                ["blackbox", "闭源阵营 (3)"],
                ["neutral", "中立阵营 (1)"],
                ["school", "校园日常 (1)"],
              ] as const
            ).map(([k, text]) => (
              <button
                key={k}
                type="button"
                className={`spec-pill ${faction === k ? "on" : ""}`}
                onClick={() => setFaction(k)}
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        <div className="spec-cast-grid">
          {filteredCast.map((c) => (
            <article key={c.id} className={`spec-char-card faction-${c.faction}`}>
              <header className="spec-char-head">
                <div>
                  <span className="spec-char-faction">{c.factionLabel}</span>
                  <h3>{c.name}</h3>
                  <p className="spec-char-code">{c.codename} · {c.role}</p>
                </div>
              </header>

              <dl className="spec-char-dl">
                <div>
                  <dt>核心隐喻</dt>
                  <dd>{c.metaphor}</dd>
                </div>
                <div>
                  <dt>视觉锚点</dt>
                  <dd>
                    <ul>
                      {c.visualAnchors.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>玩法挂钩</dt>
                  <dd>{c.gameplayHook}</dd>
                </div>
              </dl>

              <blockquote className="spec-char-quote">
                <span>代表台词</span>
                {c.quote}
              </blockquote>
            </article>
          ))}
        </div>
      </section>

      {/* 05 · 整季节拍表 */}
      <section id="beats" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">05 · SEASON BEAT SHEET & LEVEL MATRIX</span>
            整季 5 幕剧情节拍 × 3D 箱庭关卡矩阵
          </h2>
          <span className="chip">CAMPAIGN ARC</span>
        </div>
        <p className="muted spec-intro">
          主线围绕「记忆付费墙（黄金归档）」危机展开，每一章对应一个真实涩谷地标与一种闭源封锁机制，情绪弧光从「针锋相对」走向「揭开白嫖黑幕」，最终在圣诞夜并肩点亮全城。
        </p>

        <div className="spec-beats-list">
          {SEASON_BEATS.map((b) => (
            <div key={b.id} className="spec-beat-row">
              <div className="spec-beat-ep">
                <span className="spec-beat-tag">{b.ep}</span>
                <h3>{b.title}</h3>
                <small>{b.season}</small>
                <div className="spec-beat-map">📍 {b.diorama}</div>
              </div>
              <div className="spec-beat-body">
                <div className="spec-beat-cols">
                  <div>
                    <small>目标信物 TARGET</small>
                    <p>{b.target}</p>
                  </div>
                  <div>
                    <small>闭源封锁机制 CLOSED-SOURCE</small>
                    <p>{b.closedMechanic}</p>
                  </div>
                  <div>
                    <small>开源系统解法 OPEN-SOURCE</small>
                    <p>{b.openCounterplay}</p>
                  </div>
                </div>
                <div className="spec-beat-arc">
                  <b>剧情与关系推进：</b>
                  {b.narrativeArc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 06 · 冷开场分镜 */}
      <section id="storyboard" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">06 · PLAYABLE STORYBOARD · COLD OPEN</span>
            冷开场互动分镜脚本（Shibuya Sky 停机坪）
          </h2>
          <button
            type="button"
            className="spec-pill on"
            onClick={() => setShowAllShots((v) => !v)}
          >
            {showAllShots ? "切换单镜播放器" : "展开完整 5 镜分镜表"}
          </button>
        </div>
        <p className="muted spec-intro">
          开局不废话，3 秒直接进入暴雨夜天台逃亡，由玩家亲手按下冲刺与跳跃触发「展开鲸鳍翼俯冲涩谷」的高光名场面，砸屏后倒流回 7 天前。
        </p>

        {!showAllShots ? (
          <div className="spec-board-player">
            <div className="spec-shot-strip">
              {COLD_OPEN_SHOTS.map((s, i) => (
                <button
                  key={s.shot}
                  type="button"
                  className={`spec-shot-btn ${i === shotIdx ? "on" : ""}`}
                  onClick={() => setShotIdx(i)}
                >
                  <b>{s.shot}</b>
                  <span>{s.timecode}</span>
                </button>
              ))}
            </div>

            <div className="spec-shot-stage">
              <div className="spec-shot-bar">
                <span className="spec-shot-id">{activeShot.shot}</span>
                <span className="spec-shot-tc">{activeShot.timecode}</span>
                <span className="spec-shot-cam">🎥 {activeShot.camera}</span>
              </div>
              <p className="spec-shot-vis">{activeShot.visual}</p>
              <div className="spec-shot-grid">
                <div>
                  <small>对白 / 字幕 DIALOGUE</small>
                  <p>{activeShot.dialogue}</p>
                </div>
                <div>
                  <small>音效与音乐 AUDIO / BGM</small>
                  <p>{activeShot.audio}</p>
                </div>
              </div>
              <div className="spec-shot-input">
                <span>⚡ 交互与系统触发</span>
                <b>{activeShot.inputTrigger}</b>
              </div>
            </div>
          </div>
        ) : (
          <div className="spec-table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>镜号 / 时间码</th>
                  <th>镜头与画面</th>
                  <th>对白 / 音效</th>
                  <th>玩家输入与系统触发</th>
                </tr>
              </thead>
              <tbody>
                {COLD_OPEN_SHOTS.map((s) => (
                  <tr key={s.shot}>
                    <td>
                      <strong>{s.shot}</strong>
                      <br />
                      <small className="muted">{s.timecode}</small>
                      <br />
                      <small>{s.camera}</small>
                    </td>
                    <td>{s.visual}</td>
                    <td>
                      <p>{s.dialogue}</p>
                      <small className="muted">♪ {s.audio}</small>
                    </td>
                    <td className="spec-rule-cell">{s.inputTrigger}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 07 · 架构决策记录 */}
      <section id="adr" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">07 · ARCHITECTURE & NARRATIVE DECISION RECORDS</span>
            决策记录（ADR）与待拍板项
          </h2>
          <span className="chip">CHANGE LOG</span>
        </div>

        <div className="spec-adr-list">
          {ADRS.map((a) => (
            <article key={a.id} className="spec-adr-card">
              <div className="spec-adr-head">
                <span className="spec-adr-id">{a.id}</span>
                <span className={`spec-adr-status st-${a.status.toLowerCase()}`}>{a.status}</span>
                <h3>{a.title}</h3>
              </div>
              <div className="spec-adr-grid">
                <div>
                  <small>背景 CONTEXT</small>
                  <p>{a.context}</p>
                </div>
                <div>
                  <small>结论 DECISION</small>
                  <p>{a.decision}</p>
                </div>
                <div>
                  <small>影响范围 CONSEQUENCE</small>
                  <p>{a.consequence}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 08 · 概念美术参考板 */}
      <section id="art" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">08 · CONCEPT ART BOARDS</span>
            概念美术与场景气氛参考（点击放大）
          </h2>
          <span className="chip">GPT IMAGE CONCEPT</span>
        </div>

        <div className="spec-art-grid">
          {CONCEPT_BOARDS.map((art) => (
            <figure key={art.id} className="spec-art-card">
              <button
                type="button"
                className="spec-art-btn"
                onClick={() => setZoomArt(art)}
                aria-label={`放大查看 ${art.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={art.src} alt={art.title} loading="lazy" />
                <span className="spec-art-zoom">放大查看</span>
              </button>
              <figcaption>
                <span className="spec-art-tag">{art.tag}</span>
                <h3>{art.title}</h3>
                <p>{art.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {zoomArt && typeof document !== "undefined"
        ? createPortal(
            <div
              className="spec-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={zoomArt.title}
              onClick={() => setZoomArt(null)}
            >
              <div className="spec-lightbox-inner" onClick={(e) => e.stopPropagation()}>
                <div className="spec-lightbox-bar">
                  <div>
                    <span>{zoomArt.tag}</span>
                    <strong>{zoomArt.title}</strong>
                  </div>
                  <button type="button" className="spec-pill on" onClick={() => setZoomArt(null)}>
                    关闭
                  </button>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={zoomArt.src} alt={zoomArt.title} />
                <p>{zoomArt.caption}</p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

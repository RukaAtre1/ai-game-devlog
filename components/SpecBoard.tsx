"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import SpecSceneMethods from "@/components/SpecSceneMethods";
import {
  ADRS,
  AGENT_ROLES,
  CHARACTERS,
  CLAUDE_ARC,
  COLD_OPEN_SHOTS,
  CONCEPT_BOARDS,
  DAY_NIGHT_LOOP,
  GOALS_SPEC,
  HILLSIDE_BOARDS,
  METAPHOR_MAP,
  MILESTONES,
  NON_GOALS_SPEC,
  PIPELINE_PHASES,
  SEASON_BEATS,
  SPEC_META,
  STAGE_SCENES,
  TECH_CARDS,
  VILLAIN,
  type CharacterDossier,
  type ConceptBoard,
} from "@/lib/spec";

const SECTIONS = [
  { id: "world", no: "01", label: "世界设定" },
  { id: "cast", no: "02", label: "十人阵容" },
  { id: "story", no: "03", label: "剧情循环" },
  { id: "art", no: "04", label: "场景美术" },
  { id: "pipeline", no: "05", label: "开发流程" },
  { id: "decision", no: "06", label: "确认拍板" },
];

type FactionFilter = "all" | CharacterDossier["faction"];
const HOLD_MILESTONE = "暂仅更新文档与方案，待下一轮确认后再派发写代码任务";

export default function SpecBoard() {
  const [faction, setFaction] = useState<FactionFilter>("all");
  const [shotIdx, setShotIdx] = useState(0);
  const [view, setView] = useState(2);
  const frame = HILLSIDE_BOARDS[view];
  const [showShots, setShowShots] = useState(false);
  const [showAdrs, setShowAdrs] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [zoomArt, setZoomArt] = useState<ConceptBoard | null>(null);

  const [storyChoice, setStoryChoice] = useState(
    `采用 ${SPEC_META.version} 设定（克劳德「同伴 → 被控制 → 唤醒」主线 + 黑碑集团 + 三结局）`,
  );
  const [artChoice, setArtChoice] = useState(
    "采用校园四格风格，回潮街保留球场、双站与红梯，减少招牌",
  );
  const [milestoneChoice, setMilestoneChoice] = useState(HOLD_MILESTONE);
  const [notes, setNotes] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [manualText, setManualText] = useState("");

  useEffect(() => {
    if (!zoomArt) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomArt(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomArt]);

  const filteredCast =
    faction === "all" ? CHARACTERS : CHARACTERS.filter((c) => c.faction === faction);
  const activeShot = COLD_OPEN_SHOTS[shotIdx];
  const activePhase = PIPELINE_PHASES[phaseIdx];

  function addSceneReview(stage: string) {
    const label = `【场景建模 · ${stage}】`;
    setNotes((current) => current.includes(label) ? current : [current.trimEnd(), label].filter(Boolean).join("\n"));
  }

  async function handleConfirmSubmit(e: FormEvent) {
    e.preventDefault();
    const hold =
      storyChoice.includes("批注") ||
      !artChoice.startsWith("采用") ||
      milestoneChoice === HOLD_MILESTONE;
    const lines = [
      `《大肥鱼异闻录 / SHIBUYA NIGHT》${SPEC_META.version} 确认单`,
      `1. 设定与整季剧情：${storyChoice}`,
      `2. 美术基调与山城方案：${artChoice}`,
      `3. 下一步开发授权：${milestoneChoice}`,
    ];
    if (notes.trim()) lines.push(`补充批注：${notes.trim()}`);
    lines.push(
      hold
        ? "结论：请先按批注更新设定与方案，暂不开工。"
        : "结论：仅启动山城白模验证，暂不精修。",
    );
    const out = lines.join("\n");
    try {
      await navigator.clipboard.writeText(out);
      setCopyStatus("确认单已复制到剪贴板，请直接粘贴发回对话。");
      setManualText("");
    } catch {
      setManualText(out);
      setCopyStatus("确认单已生成，请复制下方内容发回对话。");
    }
  }

  return (
    <div className="spec-root">
      {/* 顶部 6 步导航 */}
      <nav className="spec-toc" aria-label="六步审阅目录">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="spec-toc-link">
            <em>{s.no}</em>
            <span>{s.label}</span>
          </a>
        ))}
      </nav>

      <section id="hillside" className="spec-sec hill" aria-labelledby="hill-title">
        <div className="spec-head">
          <h2 id="hill-title"><span className="h-en">ACT 01 · 汐见坂高中 / 六月梅雨</span>我什么时候投降了？</h2>
          <span className="chip">新案草稿</span>
        </div>
        <p className="spec-intro">怪盗暗潮站在楼顶，全城广播正在用她的声音宣布投降。装着原声的黄书包刚从脚下驶过，车里摆着昨天的教室。</p>
        <p><a href="/story#cut-01">看开场追车 ↗</a>　<a href="/story#cut-29">看末班车战争 ↗</a>　旧稿仅供对照地形，建筑密度以新分镜为准。</p>
        <div className="hill-picker" aria-label="山城概念图">
          {HILLSIDE_BOARDS.map((item, i) => <button key={item.id} type="button" aria-pressed={view === i} onClick={() => setView(i)}>{item.tag}</button>)}
        </div>
        <figure className="spec-art-card">
          <button className="spec-art-btn" type="button" onClick={() => setZoomArt(frame)} aria-label={`放大查看${frame.title}`}>
            <img src={frame.src} alt={frame.title} width={1672} height={941} />
            <span className="spec-art-zoom">放大概念图</span>
          </button>
          <figcaption aria-live="polite"><b>GPT Image 概念图 · 非实机</b><p>{frame.caption}</p></figcaption>
        </figure>
        <div className="hill-beats">
          <div><b>01　球场 · 假投降</b><p>第一秒就能跑。沿红梯抄近路，或从球场跃上车顶。冲刺时戴上面具。</p></div>
          <div><b>02　双站 · 截车</b><p>目标车厢即将解编。借鲸鳍切到下站，或从雨棚上车。带黄包撤离，拿到原声。</p></div>
          <div><b>03　次晨 · 重听</b><p>嘚包发现班会里的“不同意”也被剪了。两次造假都有蓝宝怀表的报时音。</p></div>
          <div><b>04　屋顶 · 黑伞</b><p>一周后，暗潮取走了记录剪辑指令的怀表。堵住出口的人，正是那晚帮她起跳的克劳德。</p></div>
        </div>
        <details>
          <summary>回潮街 · 查看 Blender 白模和玩法范围</summary>
          <p>虚构的山海街区，学校是日常据点。山坡上叠着早市、连廊和球场。把《鸣潮》的滑翔落差、《异环》的城市生活和 P5R 的放学时间安排用在同一条街上。</p>
          <a href="/spec-content/assets/hillside-overview.webp" target="_blank" rel="noreferrer">
            <img loading="lazy" src="/spec-content/assets/hillside-overview.webp" alt="Blender 俯视白模，左侧球场经上站和连廊通向右下站台" />
          </a>
          <p>球场 24 米，上站 15 米，下站 4 米。红坡代表楼梯，黄色标记取包点，绿色标记撤离口。先试能否追车、换层和撤离。教室剧情、警备反应及街景细节留待后续制作。</p>
        </details>
        <p className="spec-intro"><a href="#cast">沿用十人阵容 ↓</a>　<a href="#decision">给首案写批注 ↓</a>　<a href="/play">旧版试玩</a>　<a href="/game/character-preview.html">查看鲸井模型 ↗</a></p>
      </section>

      {/* STEP 01 · 世界设定与红线 */}
      <section id="world" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">STEP 01 · WORLD &amp; DESIGN PILLARS</span>
            世界观、开源隐喻与玩法红线
          </h2>
          <span className="chip">STEP 01</span>
        </div>

        <div className="spec-split">
          <div className="spec-box spec-box-go">
            <div className="spec-box-tag">GOALS · 必须做到</div>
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

        <h3 className="spec-sub">「开源 vs 闭源」世界观与规则对照</h3>
        <div className="spec-table-wrap">
          <table className="spec-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>开源阵营 · 暗潮 → 鲸落</th>
                <th>闭源阵营 · 黑盒信托</th>
                <th>游戏内实际规则</th>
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

        <div className="spec-adr-bar">
          <button
            type="button"
            className={`spec-pill ${showAdrs ? "on" : ""}`}
            onClick={() => setShowAdrs((v) => !v)}
          >
            {showAdrs ? `收起 ${ADRS.length} 条架构决策备忘 (ADR)` : `展开工程与设定决策备忘 (${ADRS[0].id}..${ADRS[ADRS.length - 1].id.replace("ADR-", "")})`}
          </button>
        </div>

        {showAdrs ? (
          <div className="spec-adr-list">
            {ADRS.map((a) => (
              <article key={a.id} className="spec-adr-card">
                <div className="spec-adr-head">
                  <span className="spec-adr-id">{a.id}</span>
                  <span className={`spec-adr-status st-${a.status.toLowerCase()}`}>{a.status}</span>
                  <h3>{a.title}</h3>
                </div>
                <div className="spec-adr-grid">
                  <div><small>背景</small><p>{a.context}</p></div>
                  <div><small>结论</small><p>{a.decision}</p></div>
                  <div><small>影响</small><p>{a.consequence}</p></div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </section>

      {/* STEP 02 · 10 人 AI 拟人全阵容 */}
      <section id="cast" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">STEP 02 · CHARACTER BIBLE (10 CAST)</span>
            10 人 AI 拟人阵容与玩法机制
          </h2>
          <div className="spec-filter" role="group" aria-label="按阵营筛选角色">
            {(
              [
                ["all", "全员 (10)"],
                ["whalefall", "开源怪盗团 (5)"],
                ["blackbox", "闭源阵营 (3)"],
                ["neutral", "中立 (1)"],
                ["school", "校园 (1)"],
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
        <p className="muted spec-intro">
          全员中/日/英三语精简命名，每位角色都直接对应一种可组合的玩法机制；Meta（Llama / Muse）暂留第二季观察席位。
        </p>

        <div className="spec-cast-grid">
          {filteredCast.map((c) => (
            <article key={c.id} className={`spec-char-card faction-${c.faction}`}>
              <div className="spec-char-layout">
                <button
                  type="button"
                  className="spec-char-thumb"
                  onClick={() =>
                    setZoomArt({
                      id: `cast-${c.id}`,
                      title: `${c.name} · 3D 建模三视图参考`,
                      tag: c.factionLabel,
                      src: c.sheet,
                      caption: `${c.visualAnchor}｜${c.credit}`,
                    })
                  }
                  aria-label={`放大查看 ${c.name} 三视图参考`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.portrait} alt={`${c.name} 角色立绘`} loading="lazy" />
                  <span className="spec-char-zoom">三视图</span>
                </button>
                <div className="spec-char-body">
                  <header className="spec-char-head">
                    <span className="spec-char-faction">{c.factionLabel}</span>
                    <h3>{c.name}</h3>
                    <p className="spec-char-code">{c.codename} · {c.role}</p>
                  </header>
                  <dl className="spec-char-dl">
                    <div>
                      <dt>视觉锚点</dt>
                      <dd>{c.visualAnchor}</dd>
                    </div>
                    <div>
                      <dt>玩法挂钩</dt>
                      <dd>{c.gameplayHook}</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <blockquote className="spec-char-quote">
                <span>代表台词</span>
                {c.quote}
              </blockquote>
            </article>
          ))}
        </div>

        <p className="spec-callout">
          <b>角色二创参考与建模边界</b>：点击任意人物立绘可放大查看正面/左侧/背面三视图。除主角鲸井 澪已获单独商业授权外，其余二创三视图引自{" "}
          <a href="https://github.com/lmy414/ai-chan-sheets" target="_blank" rel="noreferrer">
            lmy414/ai-chan-sheets
          </a>
          （CC BY-NC-SA 4.0，原设主要归 ZipZipPipe），更多同人图库见{" "}
          <a href="https://xn--pssy23gqgbz2d718b.com/" target="_blank" rel="noreferrer">
            蓝色大肥鱼.com
          </a>
          。后续 3D 建模将保留配色与核心特征，改做本游戏原创校服/怪盗变体（或另取商业授权）。
        </p>
      </section>

      {/* STEP 03 · 昼夜循环与整季主线 */}
      <section id="story" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">STEP 03 · CORE LOOP &amp; SEASON TIMELINE</span>
            昼夜四段循环与整季主线流程
          </h2>
          <span className="chip">STEP 03</span>
        </div>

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
          <b>双方都在学习</b>　听琴让鲸井读懂休止拍，那是终章唤醒她的钥匙。ACT 03 之后，你在夜里走过的每条捷径，被控制的克劳德都会更早封死。
        </div>

        <h3 className="spec-sub">幕后黑手与克劳德弧线（v4.0）</h3>
        <div className="spec-split">
          <div className="spec-box spec-box-no">
            <div className="spec-box-tag">{VILLAIN.corp}</div>
            <ul>
              <li>{VILLAIN.corpLine}</li>
              <li><b>{VILLAIN.boss}</b>：{VILLAIN.bossLine}</li>
              <li><b>{VILLAIN.device}</b>：{VILLAIN.deviceLine}</li>
            </ul>
          </div>
          <div className="spec-box spec-box-go">
            <div className="spec-box-tag">克劳德 · 同伴 → 反派 → 唤醒</div>
            <ul>
              {CLAUDE_ARC.map((a) => (
                <li key={a.phase}><b>{a.phase} · {a.when}</b>　{a.line}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="spec-sub">整季时间线：冷开场 → ACT 01–05 → 终章《鲸落》</h3>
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
                    <small>目标信物</small>
                    <p>{b.target}</p>
                  </div>
                  <div>
                    <small>闭源障碍</small>
                    <p>{b.closedMechanic}</p>
                  </div>
                  <div>
                    <small>开源多解与解锁</small>
                    <p>{b.openCounterplay}</p>
                  </div>
                </div>
                <div className="spec-beat-arc">
                  <b>剧情推进：</b>
                  {b.narrativeArc}
                </div>

                {b.outcomes ? (
                  <div className="spec-outcomes">
                    {b.outcomes.map((o) => (
                      <div key={o.label}>
                        <small>{o.label}</small>
                        <p>{o.line}</p>
                      </div>
                    ))}
                  </div>
                ) : null}

                {b.id === "cold-open" ? (
                  <div className="spec-inline-board">
                    <button
                      type="button"
                      className={`spec-pill ${showShots ? "on" : ""}`}
                      onClick={() => setShowShots((v) => !v)}
                    >
                      {showShots ? "收起 4 镜互动分镜" : "展开冷开场 4 镜分镜脚本（SHOT 01–04）"}
                    </button>

                    {showShots ? (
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
                            <div><small>对白 / 字幕</small><p>{activeShot.dialogue}</p></div>
                            <div><small>音效与音乐</small><p>{activeShot.audio}</p></div>
                          </div>
                          <div className="spec-shot-input">
                            <span>⚡ 玩家输入</span>
                            <b>{activeShot.inputTrigger}</b>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEP 04 · 场景清单与概念美术 */}
      <section id="art" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">STEP 04 · STAGES &amp; CONCEPT ART</span>
            核心场景收敛与 GPT Image 概念对照
          </h2>
          <span className="chip">STEP 04</span>
        </div>

        <p className="spec-intro"><a href="#scene-methods">看场景建模方法与实机基线 ↓</a></p>
        <div className="spec-table-wrap spec-mb">
          <table className="spec-table">
            <thead>
              <tr>
                <th>制作阶段</th>
                <th>核心舞台</th>
                <th>用途与现有资产情况</th>
              </tr>
            </thead>
            <tbody>
              {STAGE_SCENES.map((s) => (
                <tr key={s.place}>
                  <td><strong>{s.stage}</strong></td>
                  <td><strong>{s.place}</strong></td>
                  <td>{s.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
                <span className="spec-art-zoom">点击放大</span>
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

      {/* STEP 05 · 技术栈、6 步流水线与 8-Agent 分工 */}
      <section id="pipeline" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">STEP 05 · TECH STACK &amp; MULTI-AGENT PIPELINE</span>
            大厂门禁 × 8-Agent 工业化开发流程
          </h2>
          <span className="chip">STEP 05</span>
        </div>

        <SpecSceneMethods onReview={addSceneReview} />

        <div className="spec-stack-grid">
          {TECH_CARDS.map((t) => (
            <article key={t.title} className="spec-stack-card">
              <span className="spec-art-tag">{t.kicker}</span>
              <h3>{t.title}</h3>
              <p>{t.summary}</p>
            </article>
          ))}
        </div>

        <h3 className="spec-sub">单轮迭代 6 步工作流（点击步骤查看交付标准）</h3>
        <div className="spec-pipe-tabs spec-pipe-tabs-6" role="tablist" aria-label="开发流水线步骤">
          {PIPELINE_PHASES.map((p, i) => (
            <button
              key={p.step}
              type="button"
              role="tab"
              aria-selected={i === phaseIdx}
              className={`spec-pipe-tab ${i === phaseIdx ? "on" : ""}`}
              onClick={() => setPhaseIdx(i)}
            >
              <span className="spec-pipe-no">STEP {p.step}</span>
              <strong>{p.phase}</strong>
              <small>{p.en}</small>
            </button>
          ))}
        </div>

        <div className="spec-pipe-detail" role="tabpanel">
          <div className="spec-pipe-meta">
            <div><small>负责角色 OWNER</small><b>{activePhase.owner}</b></div>
            <div><small>本步交付物 DELIVERABLE</small><b>{activePhase.deliverable}</b></div>
          </div>
          <p className="spec-pipe-summary">{activePhase.summary}</p>
          <ul className="objectives spec-check">
            {activePhase.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <h3 className="spec-sub">8 个专业 Agent 分工与边界</h3>
        <div className="spec-table-wrap spec-mb">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Agent 角色</th>
                <th>专属负责范围</th>
                <th>契约与红线</th>
              </tr>
            </thead>
            <tbody>
              {AGENT_ROLES.map((r) => (
                <tr key={r.role}>
                  <td><strong>{r.role}</strong></td>
                  <td>{r.scope}</td>
                  <td className="spec-rule-cell">{r.contract}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="spec-sub">M0 → M4 分期里程碑</h3>
        <div className="spec-table-wrap">
          <table className="spec-table">
            <thead>
              <tr>
                <th>里程碑</th>
                <th>对标阶段</th>
                <th>核心目标</th>
                <th>退出门禁（Exit Gate）</th>
              </tr>
            </thead>
            <tbody>
              {MILESTONES.map((m) => (
                <tr key={m.id}>
                  <td><strong>{m.id}</strong></td>
                  <td>{m.stage}</td>
                  <td>{m.goal}</td>
                  <td className="spec-rule-cell">{m.gate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* STEP 06 · 制作确认单 */}
      <section id="decision" className="spec-sec" data-reveal>
        <div className="spec-head">
          <h2>
            <span className="h-en">STEP 06 · APPROVAL &amp; KICKOFF</span>
            制作确认单（选定后发回对话开工）
          </h2>
          <span className="chip">STEP 06</span>
        </div>

        <form className="spec-decision-card" onSubmit={handleConfirmSubmit}>
          <div className="spec-decision-grid">
            <fieldset>
              <legend>1. 设定与整季剧情（Step 01–03）</legend>
              <label>
                <input
                  type="radio"
                  name="story"
                  checked={storyChoice.startsWith("采用")}
                  onChange={() =>
                    setStoryChoice(
                      `采用 ${SPEC_META.version} 设定（克劳德「同伴 → 被控制 → 唤醒」主线 + 黑碑集团 + 三结局）`,
                    )
                  }
                />
                <span>采用 {SPEC_META.version} 新主线（克劳德弧线 + 黑碑集团 + 三结局）</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="story"
                  checked={storyChoice.includes("批注")}
                  onChange={() => setStoryChoice("设定/剧情需按下方批注调整后再定稿")}
                />
                <span>先按批注修改设定</span>
              </label>
            </fieldset>

            <fieldset>
              <legend>2. 美术基调与山城方案（Step 04）</legend>
              <label>
                <input
                  type="radio"
                  name="art"
                  checked={artChoice.startsWith("采用")}
                  onChange={() =>
                    setArtChoice("采用校园四格风格，回潮街保留球场、双站与红梯，减少招牌")
                  }
                />
                <span>沿用校园四格的手作质感</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="art"
                  checked={artChoice.startsWith("只确定")}
                  onChange={() =>
                    setArtChoice("只确定山城高差，街区美术另议")
                  }
                />
                <span>只定地形，画风再调整</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="art"
                  checked={artChoice.includes("批注")}
                  onChange={() => setArtChoice("美术方向需按下方批注重出一轮概念图")}
                />
                <span>按批注重出一轮概念</span>
              </label>
            </fieldset>

            <fieldset>
              <legend>3. 下一步开发授权（Step 05）</legend>
              <label>
                <input
                  type="radio"
                  name="milestone"
                  checked={milestoneChoice.startsWith("批准")}
                  onChange={() =>
                    setMilestoneChoice(
                      "批准先做 M1 山城白模，验证两站截车、取包与撤离",
                    )
                  }
                />
                <span>只做山城白模玩法验证</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="milestone"
                  checked={milestoneChoice === HOLD_MILESTONE}
                  onChange={() => setMilestoneChoice(HOLD_MILESTONE)}
                />
                <span>暂只整理方案，暂不开工</span>
              </label>
            </fieldset>
          </div>

          <div className="spec-notes-wrap">
            <label htmlFor="spec-notes">补充批注（可选）</label>
            <textarea
              id="spec-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="例如：保留日式高中，缩短上站到下站的跑动距离。"
            />
          </div>

          <div className="spec-decision-actions">
            <button type="submit" className="btn primary">
              <span>生成并复制确认单</span>
              <small>复制后粘贴回对话</small>
            </button>
            {copyStatus ? <span className="spec-copy-msg">{copyStatus}</span> : null}
          </div>

          {manualText ? (
            <div className="spec-notes-wrap">
              <label htmlFor="spec-manual">确认单全文（请手动复制）</label>
              <textarea id="spec-manual" rows={6} readOnly value={manualText} />
            </div>
          ) : null}
        </form>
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

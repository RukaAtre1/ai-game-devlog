const stages = [
  {
    title: "概念与空间",
    method: "用 GPT Image 出带角色尺度的入口和侧面参考。沿着现有白模登记门洞、地面、展柜和通路的位置，让建模图能对上玩家实际看见的空间。",
    review: "你会看到同区的两个视角。新场景或美术方向有实质变化时，由你选方向、标出想改的地方。",
  },
  {
    title: "Blender 局部精模",
    method: "用 Python 驱动 Blender，把同一小段从白模做到可近看。雨廊门套做出进深和排水收口，展柜做出玻璃压条、金属框和分段底座。",
    review: "你会看到去掉贴图的近景和单灯图，可以直接指出哪块太薄、太平，或像几块方盒拼在一起。",
  },
  {
    title: "材质与光照",
    method: "在同一机位检查固有色、粗糙度、法线和环境遮蔽（AO）。用 Cycles 渲染目标帧，再与同一资产的 Three.js 画面比对，检查 GLB 导出与游戏材质接入有没有丢失细节。",
    review: "你会看到同机位的目标帧和实机图，可以圈出湿石、金属或木饰面哪里不像，以及卷面在暖光下是否读得清。",
  },
  {
    title: "进游戏走一遍",
    method: "用实际键鼠从雨廊进门、绕看展柜、取卷并撤离。用肩后和侧面画面检查镜头、通行、交互和近景，记录实际加载体积与测试环境。",
    review: "你会看到实机对比和一段可复走的路线，可以直接点出哪个位置的画面或操作需要返工。",
  },
];

export default function SpecSceneMethods({ onReview }: { onReview: (stage: string) => void }) {
  return (
    <section id="scene-methods" className="spec-scene-methods" aria-labelledby="scene-methods-title">
      <div className="spec-scene-methods-heading">
        <h3 id="scene-methods-title">场景建模方法</h3>
        <p>ACT 01 折光展馆 · 从雨廊到长卷展柜</p>
      </div>

      <div className="spec-scene-methods-grid">
        <figure className="spec-scene-baseline">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/spec-content/methods/gallery-baseline.webp"
            alt="现有折光展馆实机画面，鲸井站在长卷展柜前，后方可见夹层和楼梯"
            width={960}
            height={600}
            loading="lazy"
          />
          <figcaption>
            <strong>现有实机 · 可玩基线</strong>
            <p>长卷可以取走并撤离。门洞与展柜的局部精修、同机位材质对照待制作。</p>
          </figcaption>
        </figure>

        <div className="spec-scene-stages">
          {stages.map(({ title, method, review }, index) => (
            <details key={title} name="scene-method-stage" open={index === 0}>
              <summary>{title}</summary>
              <div className="spec-scene-stage-body">
                <p>{method}</p>
                <p>{review}</p>
                <a href="#spec-notes" onClick={() => onReview(title)}>给这一步留批注</a>
              </div>
            </details>
          ))}
        </div>
      </div>

      <footer className="spec-scene-sources">
        <p>分区参考、通行尺寸和单灯复拍参考 <a href="https://github.com/P40-traveler/concept-to-threejs/tree/main/examples/chronotown">Concept to Three.js</a>。Python 建模、材质拆解和成片对照参考 <a href="https://www.bilibili.com/video/BV1Ls13zREJQ/">Pancake_Reserve 的圣城视频</a>。</p>
      </footer>
    </section>
  );
}

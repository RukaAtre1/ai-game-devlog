export default function Making(){
 return <section className="st-making">
  <small>美术定调　 /　 校园四格</small>
  <h2>一间教室，用两次</h2>
  <p>第一遍，把书包挂在靠窗的课桌上。第二遍，把原封不动的课桌搬进车厢。窗外的海湾没有变，玩家却忽然不知道自己在哪一边。</p>
  <a href="/story/reel-1.webp" target="_blank" rel="noreferrer"><img src="/story/reel-1.webp" alt="选定的第一案校园四格原构图" /></a>
  <div className="st-columns">
   <div><h3>白天把空间留给窗光</h3><p>奶白墙、薄荷绿窗框、浅木桌面。画面里只有黄书包抢眼。远景用海面和山脊交代高差，街边留出能看清脚步的空地。</p></div>
   <div><h3>夜里让路自己亮起来</h3><p>红梯负责认方向，车窗负责报位置。空气中只留两层远山和几处窗灯。折纸鲸、表盘和唱片可以近看，背景不铺满招牌。</p></div>
  </div>
  <div className="st-model">
   <img loading="lazy" src="/story/mio.webp" alt="原游戏鲸井 VRM 的三分之四视图" />
   <div><small>角色基准</small><h2>同一个鲸井</h2>
   <p>分镜用手作小偶预演，实机沿用原有身材比例的蓝鲸 VRM。校服与滑翔翼是设计提案，原模型尚未换装。</p>
   <a href="/game/character-preview.html" target="_blank" rel="noreferrer">旋转查看原版 3D 模型 ↗</a>
   <p><small>角色原作　上善无形　 /　 女仆设计　ZipZipPipe　 /　 建模　ニケ</small></p></div>
  </div>
  <h2>起跑就切换怪盗模式</h2>
  <p>白色硬壳包住眉骨和上颧骨，黑色尖纹环绕眼孔。切换只占冲刺中的一拍，日常隐藏。<a href="/spec/storyboard#cut-02">看开场 ↗</a></p>
  <a href="/story/reel-10.webp" target="_blank" rel="noreferrer"><img loading="lazy" src="/story/reel-10.webp" alt="鲸井从球场跃上列车，珍珠白大半面具造型"/></a>
  <h2>一张唱片，能听，能改吗？</h2>
  <p>龙娘愿意免费送唱片，改错还得回她店里。这个关卡借用了<a href="https://opensource.org/ai/open-source-ai-definition">开放源代码促进会对模型、代码和训练资料的区分</a>，以及<a href="https://developers.openai.com/api/docs/deprecations">旧服务下线与迁移</a>的现实问题。车站之争、事故和人物脾气均为虚构。</p>
  <a href="/spec/storyboard#cut-33"><img loading="lazy" src="/story/reel-13.webp" alt="白龙娘、基米妮、开源小鲸和错过末班车的嘚包"/></a>
  <div className="st-columns">
    <div><h3>鲸井 · 鲸群蒸馏</h3><p>把大模型的示范教给小鲸，旧机器也能跑。漏教一班车，整条街一起报错。灵感来自<a href="https://github.com/deepseek-ai/DeepSeek-R1">DeepSeek-R1 蒸馏模型</a>。</p>
    <h3>克劳德 · 全卷通读</h3><p>功课、钢琴、学生会都拿第一。她能从几个月的记录里抓住一句穿帮的台词。没人记下来的事，她也读不到。参考<a href="https://www.anthropic.com/news/100k-context-windows">长上下文阅读</a>。</p></div>
    <div><h3>基米妮 · 猫眼联想</h3><p>一边读图，一边听音轨。缺证据时会补出一座海上车站。她的猜测画成虚线，玩家能实地核对。灵感来自<a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-embedding-2/">多模态检索</a>。</p>
    <h3>白龙娘 · 借你一片鳞</h3><p>她把最强的能力租给两边，旧设备也能立刻用。到期那天，玩家可以续费换时间，或用自制版本保住街区。</p></div>
  </div>
  <h2>从分镜到试玩</h2>
  <ol>
    <li><b>整季故事 · 待审</b><p>先检查开场追车、九月误报、十月回忆、原声带与蓝宝怀表的来历、两位同桌的动机和三种收尾。选中某一镜写批注，可以导出一份改动清单。</p></li>
    <li><b>画面与节奏 · 校园风格已选</b><p>按画面建议秒数连播，听觉内容先用文字标注。检查不看解释能否认出两间教室，关掉字幕能否追到同一只书包。</p></li>
    <li><b>白模验证 · 已有局部试验</b><p>沿用<a href="/spec#hillside">回潮街双站体块</a>验证高差。旧山城图只参考地形。确定剧情后，优先走通广播室、工坊、球场、站台和回到教室的路线。</p></li>
    <li><b>场景制作 · 待确认后开始</b><p>先用<a href="#prompts">双站建模提示词</a>试跑球场到车顶，再验证教室和广播室。复用桌椅与窗框，只给特写物件加细节。先验收同机位网页截图和走动录像，再扩到整城。</p></li>
  </ol>
  <h2>做法从哪里来</h2>
  <p><a href="https://mastersofscale.com/throw-out-your-rules/">Ed Catmull 访谈</a>和<a href="https://freshairarchive.org/segments/pixars-people-play-ideas-toy-story-3">皮克斯团队访谈</a>谈到早期电脑容易表现硬质表面，影响了玩具题材的选择。我们让纸边、木纹和哑光树脂成为明确的材质语言。</p>
  <p><a href="https://x.com/miaboaz/status/1482772430917615620">Mia Boas 的城市微缩作品</a>和<a href="https://www.blendernation.com/2022/02/21/behind-the-scenes-santorini-by-night/">作者制作拆解</a>展示了如何复用建筑，再靠少数道具拉开差异。我们用相同白墙和窗洞，靠琴凳、扬声器、向日葵区分场所。</p>
  <p><a href="https://x.com/op7418/status/2132304924201648321">歸藏的《长风》</a>提供了主体轮廓和触控布局的参考。网页光照另参考<a href="https://tympanus.net/codrops/2025/04/08/3d-world-in-the-browser-with-blender-and-three-js/">Andrew Woan 的 Blender 与 Three.js 制作记录</a>，计划预先算好室内静态光影，保留角色和列车的实时光照。</p>
 </section>
}

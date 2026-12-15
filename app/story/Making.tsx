export default function Making(){
 return <section className="st-making">
  <small>ART DIRECTION　 /　 校园四格定调</small>
  <h2>一间教室，用两次</h2>
  <p>第一遍，把书包挂在靠窗的课桌上。第二遍，把原封不动的课桌搬进车厢。窗外的海湾没有变，玩家却忽然不知道自己在哪一边。</p>
  <a href="/story/reel-1.webp" target="_blank" rel="noreferrer"><img src="/story/reel-1.webp" alt="选定的第一案校园四格原构图" /></a>
  <div className="st-columns">
   <div><h3>白天把空间留给窗光</h3><p>奶白墙、薄荷绿窗框、浅木桌面。画面里只有黄书包抢眼。远景用海面和山脊交代高差，街边留出能看清脚步的空地。</p></div>
   <div><h3>夜里让路自己亮起来</h3><p>红梯负责认方向，车窗负责报位置。空气中只留两层远山和几处窗灯。折纸鲸、表盘和唱片可以近看，背景不铺满招牌。</p></div>
  </div>
  <div className="st-model">
   <img loading="lazy" src="/story/mio.webp" alt="原游戏鲸井 VRM 的三分之四视图" />
   <div><small>CHARACTER　 /　 角色基准</small><h2>同一个鲸井</h2>
   <p>分镜用手作小偶预演，实机沿用原有身材比例的蓝鲸 VRM。校服与滑翔翼是设计提案，原模型尚未换装。</p>
   <a href="/game/character-preview.html" target="_blank" rel="noreferrer">旋转查看原版 3D 模型 ↗</a>
   <p><small>角色原作　上善无形　 /　 女仆设计　ZipZipPipe　 /　 建模　ニケ</small></p></div>
  </div>
  <h2>从分镜到试玩</h2>
  <ol>
    <li><b>整季故事 · 待审</b><p>先检查七天倒叙、原声带与蓝宝怀表的来历、两位同桌的动机和三种收尾。选中某一镜写批注，可以导出一份改动清单。</p></li>
    <li><b>画面与节奏 · 校园风格已选</b><p>按画面建议秒数连播，听觉内容先用文字标注。检查不看解释能否认出两间教室，关掉字幕能否追到同一只书包。</p></li>
    <li><b>白模验证 · 已有局部试验</b><p>沿用<a href="/spec#hillside">回潮街双站体块</a>验证高差。旧山城图只参考地形。确定剧情后，优先走通广播室、工坊、球场、站台和回到教室的路线。</p></li>
    <li><b>场景制作 · 待确认后开始</b><p>Blender 先做一间教室、一段车厢和连接两站的街道。复用桌椅与窗框，只给特写物件加细节。先验收同机位网页截图和走动录像，再扩到整城。</p></li>
  </ol>
  <h2>做法从哪里来</h2>
  <p><a href="https://mastersofscale.com/throw-out-your-rules/">Ed Catmull 访谈</a>和<a href="https://freshairarchive.org/segments/pixars-people-play-ideas-toy-story-3">皮克斯团队访谈</a>谈到早期电脑容易表现硬质表面，影响了玩具题材的选择。我们让纸边、木纹和哑光树脂成为明确的材质语言。</p>
  <p><a href="https://x.com/miaboaz/status/1482772430917615620">Mia Boas 的城市微缩作品</a>和<a href="https://www.blendernation.com/2022/02/21/behind-the-scenes-santorini-by-night/">作者制作拆解</a>展示了如何复用建筑，再靠少数道具拉开差异。我们用相同白墙和窗洞，靠琴凳、扬声器、向日葵区分场所。</p>
  <p><a href="https://x.com/op7418/status/2132304924201648321">歸藏的《长风》</a>提供了主体轮廓和触控布局的参考。网页光照另参考<a href="https://tympanus.net/codrops/2025/04/08/3d-world-in-the-browser-with-blender-and-three-js/">Andrew Woan 的 Blender 与 Three.js 制作记录</a>，计划预先算好室内静态光影，保留角色和列车的实时光照。</p>
 </section>
}

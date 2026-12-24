export type ModelEntry = {
  id: string;
  name: string;
  role: string;
  vrm: string;
  detail: string;
  specs: string;
  stills?: { src: string; label: string }[];
  accessory?: { src: string; node: string; label: string };
};

export const MODELS: ModelEntry[] = [
  { id: "gpt-dragon", name: "白龙娘", role: "订阅沙龙主人", vrm: "/characters/gpt-dragon.web.vrm",
    detail: "第三版改用鲸鲸的脸和骨骼重做。银白长发和开襟长裙，转到背面看翼膜和鳞尾，侧面可以看清龙角的环纹。",
    specs: "80,599 三角面 · 8.0 MB · 27 条弹簧骨链" },
  { id: "jemini", name: "基米妮", role: "车站巡查员", vrm: "/characters/jemini.web.vrm",
    detail: "第三版改用鲸鲸的脸和骨骼重做。留意一红一金的眼睛、发间的四角星，以及从蓝过渡到粉紫的长发和猫尾。",
    specs: "72,114 三角面 · 8.7 MB · 27 条弹簧骨链" },
  { id: "claude", name: "克劳德大小姐", role: "名侦探", vrm: "/characters/claude.web.vrm",
    detail: "第四版重做了服装和头发。百褶衬裙、蕾丝边、黑色裙片与垂坠罩裙层层相叠，长发加入细发丝，发间别一朵菊花。",
    specs: "89,772 三角面 · 9.3 MB · 25 条弹簧骨链",
    stills: [
      { src: "/characters/shots/claude/v4-three.webp", label: "全身" },
      { src: "/characters/shots/claude/v4-bust.webp", label: "半身" },
      { src: "/characters/shots/claude/v4-face.webp", label: "面部" },
      { src: "/characters/shots/claude/v4-back.webp", label: "背面" },
    ] },
  { id: "doubao", name: "豆包", role: "汐见坂高中广播部", vrm: "/characters/doubao.web.vrm",
    detail: "第三版改用鲸鲸的脸和骨骼重做，个子更矮。齐颌短发、宽袖毛衣、卷边长裤，红围巾的两端会随走路摆动。",
    specs: "33,407 三角面 · 6.0 MB · 8 条弹簧骨链" },
  { id: "jingjing", name: "鲸鲸", role: "怪盗「大肥鱼」", vrm: "/game/assets/characters/whale-girl/DeepSeek-chan.web.vrm",
    accessory: { src: "/characters/mask-phantom.glb", node: "mask_phantom", label: "怪盗面具" },
    detail: "保留原版鲸鲸。白壳半面具随头部运动，可以单独开关。外套仍在选稿。",
    specs: "面具 1,952 三角面 · 51 KB" },
];

export const ARCHIVE = [
  ["jingjing-phantom/01-front", "鲸鲸正面"], ["jingjing-phantom/02-expression", "面具表情测试"], ["jingjing-phantom/03-shoulder", "游戏肩后视角"],
  ["jingjing-phantom/concepts/A-cape", "外套概念 A · 潮汐短披风"], ["jingjing-phantom/concepts/B-jacket", "外套概念 B · 立领短外套"], ["jingjing-phantom/concepts/C-glider", "外套概念 C · 折叠鲸鳍翼"],
  ["claude/01-front", "克劳德旧版正面"], ["claude/02-motion", "旧版行走与转身"], ["claude/03-shoulder", "旧版霓虹灯光"],
];

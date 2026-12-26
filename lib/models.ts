export type ModelEntry = {
  id: string;
  name: string;
  role: string;
  vrm: string;
  detail: string;
  specs: string;
  /** Shown before the 3D model loads, and instead of it where 3D doesn't work. */
  poster: string;
  /** The 2D character sheet the model was built from; such models are drawn with the sheet's own look. */
  sheet?: string;
  /** Widest part in metres, used to frame the whole figure. */
  width?: number;
  /** For a head bigger than usual: height of its middle and how much the face view shows, in metres. */
  face?: { y: number; size: number };
  stills?: { src: string; label: string }[];
  accessory?: { src: string; node: string; label: string };
};

const stills = (id: string, version: string) => [["three", "全身"], ["bust", "半身"], ["face", "面部"], ["back", "背面"]]
  .map(([view, label]) => ({ src: `/characters/shots/${id}/${version}-${view}.webp`, label }));

export const MODELS: ModelEntry[] = [
  { id: "claude", name: "克劳德大小姐", role: "名侦探", vrm: "/characters/claude-sheet.vrm",
    detail: "第九版重做了脸、头发和披肩，用 Blender 建模。金色眼睛配长睫毛，嘴角带一点笑；刘海在眉间交叉，两侧发尖弯向脸颊，橙色长发比上一版更明亮。白色圆肩披肩镶着金边，站立时双手交叠在身前；菊花、黑色蝴蝶结、腰封和层叠长裙仍按设定图制作。",
    specs: "141,655 三角面 · 5.3 MB · 20 条弹簧骨链",
    poster: "/characters/shots/claude/v9-poster.webp", sheet: "/spec-content/cast/claude-sheet.webp", width: 1.12, stills: stills("claude", "v9") },
  { id: "gpt-dragon", name: "白龙娘", role: "订阅沙龙主人", vrm: "/characters/gpt-dragon-sheet.vrm",
    detail: "第六版从零重建，用 Blender 建模。银白长发配深蓝长袍、黑色长手套和长袜，冰蓝水晶代替了玫瑰；龙翼从深紫渐变到冰蓝，尾背立着尖鳞，明暗对比更强。",
    specs: "111,176 三角面 · 4.0 MB · 20 条弹簧骨链",
    poster: "/characters/shots/gpt-dragon/v6-poster.webp", sheet: "/spec-content/cast/gpt-dragon-sheet.webp", width: 1.92, stills: stills("gpt-dragon", "v6") },
  { id: "jemini", name: "基米妮", role: "车站巡查员", vrm: "/characters/jemini-sheet.vrm",
    detail: "第六版从零重建，用 Blender 建模。长发由蓝渐变到粉紫，在背后分成两股；猫耳会自己转动。露肩藏青上衣配三层荷边白裙，袖子和衣摆镶金边，坠着四角星，脚上是堆堆袜和渐变厚底鞋。",
    specs: "159,648 三角面 · 5.6 MB · 25 条弹簧骨链",
    poster: "/characters/shots/jemini/v6-poster.webp", sheet: "/spec-content/cast/jemini-sheet.webp", width: 1.55, stills: stills("jemini", "v6") },
  { id: "doubao", name: "豆包", role: "汐见坂高中广播部", vrm: "/characters/doubao-sheet.vrm",
    detail: "第六版从零重建，用 Blender 建模。圆脸大眼，深棕短发偏分，个子依旧圆圆矮矮。自己织的红围巾绕了两圈，米白麻花毛衣上别着小太阳，左臂戴广播部袖标；背后是黄书包，挂着一只小面包。她会踮脚，也会挥手。",
    specs: "130,566 三角面 · 4.3 MB · 11 条弹簧骨链",
    poster: "/characters/shots/doubao/v6-poster.webp", sheet: "/spec-content/cast/doubao-sheet.webp", width: 0.92, face: { y: 0.79, size: 0.84 }, stills: stills("doubao", "v6") },
  { id: "jingjing", name: "鲸鲸", role: "怪盗「大肥鱼」", vrm: "/game/assets/characters/whale-girl/DeepSeek-chan.web.vrm",
    accessory: { src: "/game/assets/characters/mask/mask-phantom.glb", node: "mask_phantom", label: "怪盗面具" },
    detail: "保留原版鲸鲸。白壳半面具随头部运动，可以单独开关。外套仍在选稿。",
    specs: "面具 1,952 三角面 · 51 KB",
    poster: "/characters/shots/jingjing-phantom/01-front.webp" },
];

export const ARCHIVE = [
  ["jingjing-phantom/01-front", "鲸鲸正面"], ["jingjing-phantom/02-expression", "面具表情测试"], ["jingjing-phantom/03-shoulder", "游戏肩后视角"],
  ["jingjing-phantom/concepts/A-cape", "外套概念 A · 潮汐短披风"], ["jingjing-phantom/concepts/B-jacket", "外套概念 B · 立领短外套"], ["jingjing-phantom/concepts/C-glider", "外套概念 C · 折叠鲸鳍翼"],
  ["claude/01-front", "克劳德旧版正面"], ["claude/02-motion", "旧版行走与转身"], ["claude/03-shoulder", "旧版霓虹灯光"],
];

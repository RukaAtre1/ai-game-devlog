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

const stills = (id: string) => [["three", "全身"], ["bust", "半身"], ["face", "面部"], ["back", "背面"]]
  .map(([view, label]) => ({ src: `/characters/shots/${id}/v5-${view}.webp`, label }));

export const MODELS: ModelEntry[] = [
  { id: "gpt-dragon", name: "白龙娘", role: "订阅沙龙主人", vrm: "/characters/gpt-dragon.web.vrm",
    detail: "第五版重做了头发。发丝逐缕分明，发梢自然散开，去掉了塑料般的反光。开衩长裙外罩拖地长袍，裙边层层垂落，腰间系银链、玫瑰与流苏，龙尾鳞片和翼骨也重新塑形。",
    specs: "113,510 三角面 · 9.8 MB · 27 条弹簧骨链",
    stills: stills("gpt-dragon") },
  { id: "jemini", name: "基米妮", role: "车站巡查员", vrm: "/characters/jemini.web.vrm",
    detail: "第五版重做了头发。发丝逐缕分明，发梢自然散开，去掉了塑料般的反光。三层荷边白裙外裹藏青金边短裙，尖角衣摆坠着四角星，搭配堆堆袜和从蓝过渡到粉紫的长发。",
    specs: "105,270 三角面 · 10.5 MB · 27 条弹簧骨链",
    stills: stills("jemini") },
  { id: "claude", name: "克劳德大小姐", role: "名侦探", vrm: "/characters/claude.web.vrm",
    detail: "第五版重做了头发。发丝逐缕分明，发梢自然散开，去掉了塑料般的反光。百褶衬裙、蕾丝边、黑色裙片与垂坠罩裙层层相叠，长发加入细发丝，发间别一朵菊花。",
    specs: "97,416 三角面 · 10.0 MB · 25 条弹簧骨链",
    stills: stills("claude") },
  { id: "doubao", name: "豆包", role: "汐见坂高中广播部", vrm: "/characters/doubao.web.vrm",
    detail: "第五版重做了头发。侧分短发从额前斜扫而过，发丝细密哑光，麻花纹毛衣、罗纹红围巾和车线牛仔裤都有了细节，个子依旧圆圆矮矮。",
    specs: "43,897 三角面 · 6.1 MB · 2 条弹簧骨链",
    stills: stills("doubao") },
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

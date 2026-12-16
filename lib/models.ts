export type ModelEntry = {
  id: string;
  name: string;
  role: string;
  status: "done" | "wip" | "queued";
  vrm?: string;
  accessory?: { src: string; node: string; label: string };
  shots: { src: string; caption: string }[];
  concepts?: { src: string; caption: string }[];
  notes: string[];
};

const WHALE_VRM = "/game/assets/characters/whale-girl/DeepSeek-chan.web.vrm";

export const MODELS: ModelEntry[] = [
  {
    id: "jingjing",
    name: "鲸鲸 · 怪盗形态",
    role: "主角",
    status: "done",
    vrm: WHALE_VRM,
    accessory: { src: "/characters/mask-phantom.glb", node: "mask_phantom", label: "怪盗面具" },
    shots: [
      { src: "/characters/shots/jingjing-phantom/01-front.webp", caption: "正面" },
      { src: "/characters/shots/jingjing-phantom/02-expression.webp", caption: "表情测试" },
      { src: "/characters/shots/jingjing-phantom/03-shoulder.webp", caption: "游戏肩后视角" },
    ],
    concepts: [
      { src: "/characters/shots/jingjing-phantom/concepts/A-cape.webp", caption: "A 潮汐短披风" },
      { src: "/characters/shots/jingjing-phantom/concepts/B-jacket.webp", caption: "B 立领短外套" },
      { src: "/characters/shots/jingjing-phantom/concepts/C-glider.webp", caption: "C 折叠鲸鳍翼" },
    ],
    notes: ["面具 1,952 三角面、51 KB，游戏里按 V 切换", "原有 VRM 未改动", "外套还在概念阶段，选定后再建模"],
  },
  {
    id: "claude",
    name: "克劳德大小姐",
    role: "核心对手",
    status: "done",
    vrm: "/characters/claude.web.vrm",
    shots: [
      { src: "/characters/shots/claude/01-front.webp", caption: "正面、手机宽度、表情" },
      { src: "/characters/shots/claude/02-motion.webp", caption: "行走、转身、背面" },
      { src: "/characters/shots/claude/03-shoulder.webp", caption: "与鲸鲸同框（霓虹灯光）" },
    ],
    notes: [
      "VRoid CC0 底模 AvatarSample_D，重做发型、服装和瞳色",
      "66,198 三角面、6.2 MB、21 条弹簧骨链",
      "待返修：卷发不够大、后脑编发不明显、着色比鲸鲸平",
    ],
  },
  { id: "doubao", name: "豆包", role: "伙伴", status: "wip", shots: [], notes: ["制作中：Codex 额度用完，额度恢复后继续"] },
  { id: "gpt-dragon", name: "白龙娘", role: "核心对手", status: "queued", shots: [], notes: [] },
  { id: "jemini", name: "Gemini 猫猫", role: "伙伴 / 对手", status: "queued", shots: [], notes: [] },
];

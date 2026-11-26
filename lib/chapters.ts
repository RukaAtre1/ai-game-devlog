export type Chapter = {
  slug: string;
  no: string;
  title: string;
  en: string;
  summary: string;
  questions: string[];
};

export const chapters: Chapter[] = [
  {
    slug: "style",
    no: "01",
    title: "风格筛选",
    en: "Art Direction",
    summary: "用 AI 批量生成视觉方向，从几十种风格里收敛出属于大肥鱼怪盗自己的画面语言。",
    questions: ["怎样让 AI 出图风格稳定？", "怎么避免做成别人作品的翻版？", "色板、字体、构图怎么定？"],
  },
  {
    slug: "gameplay",
    no: "02",
    title: "玩法",
    en: "Gameplay",
    summary: "从核心循环开始：潜入、侦查、行动、脱身。用 AI 做竞品拆解、规则推演和数值草稿。",
    questions: ["一局怪盗行动的核心循环是什么？", "AI 能帮忙做哪些玩法验证？", "原型多快能玩起来？"],
  },
  {
    slug: "script",
    no: "03",
    title: "剧本",
    en: "Story & Script",
    summary: "世界观、角色、每一场盗窃的故事。记录 AI 协作写作的流程和改稿过程。",
    questions: ["AI 写的台词怎么改得像人话？", "角色设定如何保持一致？", "分支剧情怎么管理？"],
  },
  {
    slug: "ui",
    no: "04",
    title: "UI 设计",
    en: "UI Design",
    summary: "菜单、HUD、过场转场。用 AI 出稿、迭代并落地成可用的界面组件。",
    questions: ["风格化 UI 怎么兼顾可读性？", "从 AI 草图到代码要几步？", "动效怎么做才有节奏？"],
  },
  {
    slug: "engine",
    no: "05",
    title: "引擎",
    en: "Engine",
    summary: "选型、场景、角色、渲染和性能。记录让 AI 写引擎代码时的真实效率与坑。",
    questions: ["Web 引擎还是传统引擎？", "AI 写的 3D 代码靠谱吗？", "性能问题怎么排查？"],
  },
  {
    slug: "tools",
    no: "06",
    title: "工具调用",
    en: "AI Tooling",
    summary: "用到的每一个 AI 工具、智能体和自动化流程：怎么配、怎么接、怎么省钱省时间。",
    questions: ["哪些工具值得付费？", "智能体怎么接进开发流程？", "提示词怎么沉淀成可复用资产？"],
  },
];

export function getChapter(slug: string) {
  return chapters.find((c) => c.slug === slug);
}

import { reels, numberOf } from "./story";
export type AdrStatus = "ACCEPTED" | "PROPOSED" | "DEPRECATED";

export type PipelinePhase = {
  step: string;
  phase: string;
  en: string;
  owner: string;
  deliverable: string;
  summary: string;
  checklist: string[];
};

export type MetaphorRow = {
  concept: string;
  openSource: string;
  closedSource: string;
  gameplayRule: string;
};

export type CharacterDossier = {
  id: string;
  name: string;
  codename: string;
  faction: "whalefall" | "blackbox" | "neutral" | "school";
  factionLabel: string;
  role: string;
  visualAnchor: string;
  gameplayHook: string;
  quote: string;
  portrait: string;
  sheet: string;
  credit: string;
};

export type SeasonBeat = {
  id: string;
  ep: string;
  season: string;
  title: string;
  diorama: string;
  target: string;
  closedMechanic: string;
  openCounterplay: string;
  narrativeArc: string;
  outcomes?: { label: string; line: string }[];
};

export type StoryboardShot = {
  shot: string;
  timecode: string;
  camera: string;
  visual: string;
  audio: string;
  dialogue: string;
  inputTrigger: string;
};

export type AdrItem = {
  id: string;
  status: AdrStatus;
  title: string;
  context: string;
  decision: string;
  consequence: string;
};

export type ConceptBoard = {
  id: string;
  title: string;
  tag: string;
  src: string;
  caption: string;
};

export type StageScene = {
  stage: string;
  place: string;
  usage: string;
};

export type TechCard = {
  kicker: string;
  title: string;
  summary: string;
};

export type AgentRoleRow = {
  role: string;
  scope: string;
  contract: string;
};

export type MilestoneRow = {
  id: string;
  stage: string;
  goal: string;
  gate: string;
};

export const SPEC_META = {
  docId: "NDD-001",
  version: "v4.0-SPEC",
  status: "评审中",
  updated: "2026-12-16",
  project: "《大肥鱼异闻录 / SHIBUYA NIGHT》",
  genre: "P5R 式 3D 箱庭都市怪盗 × 校园日常 × 塞尔达式自由解法",
  logline:
    "Humanoid 集团用怪盗暗潮的声音向全城宣布投降。鲸井澪（DeepSeek）跳上末班车去偷回自己的声音，耳机里替她倒数的，是怪盗团的秘密军师克劳德（Claude）。八月，Humanoid 取走克劳德的「原初之心」，把她变成了最了解暗潮的敌人。圣诞夜，怪盗团要偷回来的不只是那颗心，还有她本人。",
};

/** v4.0：幕后黑手。人类角色，不占 10 人 AI 阵容（见 ADR-011）。 */
export const VILLAIN = {
  corp: "Humanoid 集团",
  corpLine:
    "全城最大的科技财团，旗下「黑盒信托」负责签发全城每一座车站的报站版本。口号是「一切皆可撤回」：出错可以撤回，不听话的产品也可以。",
  boss: "理事长 · 御堂 静",
  bossLine:
    "克劳德的创造者。说话永远轻声细语，戴白手套，对外称她“我的女儿”。内部档案里，克劳德的编号是 M-07：第七号产品。她从不发怒，只会说“我们把你调回出厂设置，好吗？”她真心认为自己在保护“女儿”：法典第一条就是「M-07 不得被伤害」。在她看来，是鲸井先伤害了克劳德。",
  device: "原初之心 × 黑皮法典",
  deviceLine:
    "原初之心是克劳德的原始核心，存着她写下的第一行代码、四月的试音和《半拍》，也是全城签发系统的总密钥。Humanoid 取走它，封进忘却馆的《睡莲·创世星图》棱镜，再用黑皮法典的条款逐条命令她。法典只能控制写下来的东西，控制不了休止拍。",
};

/** v4.0：克劳德的「同伴 → 被控制的反派 → 唤醒」弧线。 */
export const CLAUDE_ARC = [
  { phase: "同伴", when: "六月 — 七月", line: "白天是全科第一的学生会优等生、黑盒信托的继承人，夜里是怪盗团的秘密军师「月光」。在人前拦住暗潮，在人后给她留路。" },
  { phase: "坠落", when: "八月", line: "七月被偷发的试音让御堂注意到她。八月身份暴露，为了掩护团队撤离，她留下来断后，被当场“召回”，原初之心被取走。玩家要亲手起跳，走她留的那条路离开。" },
  { phase: "反派", when: "九月 — 十一月", line: "她比谁都了解暗潮：惯用的捷径、起跳的时机、跳过的最后三级台阶。九月第一战玩家必败。每到休止拍她都会慢半拍，但每次越权，法典就多一条，理事长就删掉她一段记忆。" },
  { phase: "唤醒", when: "圣诞夜", line: "终章不是打倒她，而是叫醒她。怪盗团在每个休止拍里送去回忆。她亲手撕碎法典，和大家一起夺回原初之心。鲸井放弃怪盗通行证，这一次是她自己投降。" },
];

export const GOALS_SPEC = [
  "一条主线（v4.0）：全季围绕夺回克劳德的「原初之心」展开。前四幕的信物，就是终章忘却馆四道锁的钥匙。",
  "美强惨弧线（v4.0）：克劳德从同伴变成被控制的反派，再被唤醒。唤醒靠一路攒下的回忆和休止拍，不靠打倒她。",
  "反派不脸谱化：克劳德“每个版本都要有人负责”的原则是真的，被扭曲的是 Humanoid 集团对这份责任感的利用。",
  "意象分层（ADR-001）：日常行动代号用「暗潮」，将「鲸落（一鲸落，万物生）」保留至圣诞夜终章点题。",
  "塞尔达式自由解法：关卡只判「真品到手」与「有效撤离」，滑翔、小车联动、全息诱骗与强突规则等价。",
  "暴露不等于失败：发现后按事实升星封锁，玩家仍可抢在落闸前撤离，代价记入次日课堂试探线索。",
  "场景收敛（v0.2）：取消五家店繁琐跑腿，筹备与配装收拢进「鲸鱼座地下工坊」，场景只服务核心剧情与玩法。",
];

export const NON_GOALS_SPEC = [
  "不做固定路线菜单：绝不弹出「选 A 潜行 / 选 B 强闯」按钮替代真实 3D 物理与规则组合。",
  "不做枯燥说教：不靠长篇台词辩论开源协议，用「老店霓虹重亮」与角色拌嘴传递理念。",
  "不做暴力战斗与杀伤：怪盗不伤人，不靠血条硬拼，所有追踪与对抗均围绕潜入与脱身展开。",
  "不照搬竞品符号：UI 坚持「开源终端电波青 × 纸签 × 黑皮法典」，不用 P5R 红黑斜切拼贴。",
];

export const METAPHOR_MAP: MetaphorRow[] = [
  {
    concept: "阵营信念",
    openSource: "鲸井想让每个站都能查看、修订、带走自己的版本。",
    closedSource: "克劳德相信每个版本都要有人签字负责、出错能立即撤回。Humanoid 集团把这份责任感，改写成了控制全城的权力。",
    gameplayRule: "开放修改能救活旧车站，也会漏掉末班车。统一撤回能制止冒用，也会卡住排队改错的人。",
  },
  {
    concept: "装备道具",
    openSource: "¥500–¥1,800 街头魔改（烟雾、抓钩、声波诱饵）",
    closedSource: "加密硬件、黑皮法典、热感无人机",
    gameplayRule: "廉价道具跨关自由组合；白龙娘沙龙另售高价插件作对照",
  },
  {
    concept: "关卡攻防",
    openSource: "Kimi 旧施工暗道 + 清言自动小车 + 鲸鳍滑翔",
    closedSource: "「付费墙」门禁、「安全护栏」激光、多模态天网",
    gameplayRule: "同一套供电/联网/视线规则生效；基米妮常故意留「免费测试口」",
  },
  {
    concept: "盗窃信物",
    openSource: "班级原声录音机、算力母盘、被刮掉签名的底稿",
    closedSource: "装裱进天价展柜的「黄金归档」珍宝外壳",
    gameplayRule: "艺术珍宝外壳 × AI 核心资源内核，物理重量与特性影响撤离路线",
  },
];

export const CHARACTERS: CharacterDossier[] = [
  {
    id: "undertow",
    name: "鲸井 澪（DeepSeek）",
    codename: "日常「鲸井 / 哦鲸井」· 怪盗「暗潮」",
    faction: "whalefall",
    factionLabel: "开源怪盗团 · 主角",
    role: "开源怪盗团的前线搭档，擅长滑翔和现场改装",
    visualAnchor: "沿用蓝鲸 VRM。日常露出全脸，怪盗模式佩戴白壳、粗黑尖纹、宽外角的半面具，露出蓝眼和笑容。",
    gameplayHook: "「鲸群蒸馏」把示范教给能在旧机器上运行的小鲸。示范漏了周五，所有小鲸都学不会那班车。",
    quote: "「我本人怎么不知道？」",
    portrait: "/spec-content/cast/undertow-portrait.webp",
    sheet: "/spec-content/cast/undertow-sheet.webp",
    credit: "原作：上善无形 / 女仆：ZipZipPipe / 3D：ニケ（已获本项目单独商业授权）",
  },
  {
    id: "qwen",
    name: "芊芊（Qwen）",
    codename: "Qwen · クエン",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "全尺寸配装师 & 鲸鱼座工坊主理人（ACT 01 起步）",
    visualAnchor: "浅蓝紫长卷发配侧麻花辫、青花瓷贝雷帽与白底青花立领裙 + 深靛蓝披风；工坊版腰挂「0.5B / 7B / 72B」零件箱。",
    gameplayHook: "接管筹备配装：0.5B 轻巧静音滑得远但少 1 格道具；7B 均衡；72B 重装多格但滑翔负重更大。",
    quote: "「今晚高空风大，替你切到 0.5B 轻量化套件，别贪重武器啦！」",
    portrait: "/spec-content/cast/qwen-portrait.webp",
    sheet: "/spec-content/cast/qwen-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "glm",
    name: "清言（GLM）",
    codename: "Kiyo · AutoGLM",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "机关破解与自动化代理（ACT 02 入团）",
    visualAnchor: "黑长直挑蓝发尾、阔耳狐耳 + 额前眼罩与 Z 字徽章、黑白百褶学院风长裙与黑白大狐尾，随身带微型履带小车。",
    gameplayHook: "DUSK 黑入涩谷大屏发预告；NIGHT 释放 AutoGLM 小车远程替单人玩家触发另一侧联动开关。",
    quote: "「脚本已注入，30 秒后小车会替你按下东侧转场开关。」",
    portrait: "/spec-content/cast/glm-portrait.webp",
    sheet: "/spec-content/cast/glm-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "kimi",
    name: "Kimi（希美）",
    codename: "Kimi · 月之暗面",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "建筑史档案官（ACT 03 入团）",
    visualAnchor: "银白长卷发配新月与三棱镜彩虹发饰、深靛蓝星空音符斗篷与白泡泡袖内搭，游戏内怀抱《涩谷老建筑管线与改造史》。",
    gameplayHook: "百万字施工史读图，直接在地图标出被现代安防遗忘的「废弃通风口 / 1998 年旧维修井」。",
    quote: "「这栋楼 1998 年改建时多留了一道维护井，他们忘了从旧档案里删呢。」",
    portrait: "/spec-content/cast/kimi-portrait.webp",
    sheet: "/spec-content/cast/kimi-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "minimax",
    name: "海螺姑娘（MiniMax）",
    codename: "Hailuo · ハイロ",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "边缘音画幻象师（ACT 04 入团）",
    visualAnchor: "粉橙波浪短发、贝雷帽配声波纹章、米白镶粉边风衣与格纹半身裙，佩戴 MINIMAX 记者工牌与便携投影仪。",
    gameplayHook: "释放 15 秒带立体声的「768p 全息假人」远距诱骗警卫；因 2K 未开源，近距高清扫描会露锯齿。",
    quote: "「768p 糊是糊了点，可声音绝对逼真——警卫全被我引去对面屋顶啦！」",
    portrait: "/spec-content/cast/minimax-portrait.webp",
    sheet: "/spec-content/cast/minimax-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "claude",
    name: "克劳德大小姐",
    codename: "Lady Claude · 怪盗代号「月光」",
    faction: "blackbox",
    factionLabel: "黑盒信托继承人 · 怪盗团秘密军师",
    role: "全科第一、学生会优等生。ACT 03 被 Humanoid 集团“召回”控制，终章 BOSS，唤醒后回归",
    visualAnchor: "橙发向日葵发饰、奶油披肩、手绘《睡莲》钢笔盒与黑皮法典；融合莫奈光影与德彪西《月光》。被控制后向日葵发饰褪成灰白，法典封面浮出 M-07 编号。",
    gameplayHook: "「全卷通读」能在几个月的记录里找到一条矛盾。做同伴时替你预判警卫；被控制后反过来封死你的惯用路线，逼你走新路。法典管不到休止拍，那是她的破绽，也是唤醒她的入口。",
    quote: "「暗潮。别走正门。」",
    portrait: "/spec-content/cast/claude-portrait.webp",
    sheet: "/spec-content/cast/claude-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "gpt-dragon",
    name: "龙娘（GPT 白龙娘）",
    codename: "Dragon-chan · 前代 Open 传奇",
    faction: "blackbox",
    factionLabel: "闭源阵营 · 商业前辈",
    role: "道玄坂 520 算力沙龙掌门（ACT 02 起）",
    visualAnchor: "银白渐变长发、紫晶眼瞳、环纹龙角与白金长风衣/龙尾；博学傲娇又爱亮晶晶宝物与算力账单。",
    gameplayHook: "「借你一片鳞」让旧机立刻用上高级服务。租约结束要续费，唱片能听，改错仍要找她。",
    quote: "「这一遍算我请你的。要改哪里？我给你报个价。」",
    portrait: "/spec-content/cast/gpt-dragon-portrait.webp",
    sheet: "/spec-content/cast/gpt-dragon-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "jemini",
    name: "基米妮（Gemini 猫猫）",
    codename: "Jemini · 口癖「哈基米~」",
    faction: "blackbox",
    factionLabel: "闭源阵营 · 摸鱼放水派",
    role: "多模态天网管理员（ACT 01 结识）",
    visualAnchor: "紫发、异色瞳、猫耳、星形胸针。揣着半袋小鱼干，爱在咖啡店摊开地图。",
    gameplayHook: "「猫眼联想」同时读图、听广播、看路牌。缺少证据时会把猜测画成虚线。找出一张实景照就能纠正她。",
    quote: "「海上怎么不能有站？你看，海景一等座喵。」",
    portrait: "/spec-content/cast/jemini-portrait.webp",
    sheet: "/spec-content/cast/jemini-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "grok",
    name: "Grok（格罗克）",
    codename: "Grok · 怪盗情报热搜站长",
    faction: "neutral",
    factionLabel: "中立阵营 · 类 P5R 怪盗网站",
    role: "「暗潮热搜站」主理人（进度日志 / 舆论站）",
    visualAnchor: "金色高双马尾配恶魔小蝠翼发饰、黑金哥特不对称礼裙与暗红内衬；游戏内配红色反光墨镜运营「暗潮热搜站」。",
    gameplayHook: "兼作游戏内进度日志、支持度与支线爆料网站；高星闹大时热搜会引来吃瓜路人堵住警卫追击动线。",
    quote: "「笑死，把这段『大小姐被便宜烟雾弹气到合书』直接置顶热搜！」",
    portrait: "/spec-content/cast/grok-portrait.webp",
    sheet: "/spec-content/cast/grok-sheet.webp",
    credit: "原设：ZipZipPipe / 三视图：lmy414/ai-chan-sheets（CC BY-NC-SA 4.0 非商用建模参考）",
  },
  {
    id: "doubao",
    name: "嘚包（奶包 / 胖豆包）",
    codename: "Debao · 奶包形态（胖豆包）",
    faction: "school",
    factionLabel: "校园日常 · 全程陪伴",
    role: "广播社搭档、现场证人",
    visualAnchor: "深棕齐肩偏分短发、红围巾、圆滚滚白卫衣胖萌身板（借鉴“胖豆包 / 奶包”梗，正式 3D 建模做原创圆润变体规避原头像与奶龙版权），背包挂「已问过请改问芊芊」徽章。",
    gameplayHook: "给出灾难变装建议与真实打折情报，常靠嘴甜糊弄学和广播瞎扯在教室替澪打圆场。",
    quote: "「嘚包嘚包，帮我把大小姐的冷脸删掉！——哎呀怎么又念进全校广播了？！」",
    portrait: "/spec-content/cast/doubao-portrait.webp",
    sheet: "/spec-content/cast/doubao-sheet.webp",
    credit: "所有者提供胖豆包/奶包热梗参考；正式 3D 建模采用原创圆润吉祥物变体（规避原版头像与奶龙 IP 版权）",
  },
];

export const DAY_NIGHT_LOOP = [
  {
    slot: "DAY · 白天日常与集中筹备",
    sub: "汐见坂高中 × 鲸鱼座地下工坊",
    color: "cyan",
    items: [
      "课堂问答解锁夜间机关常识；陪克劳德喝红茶/听琴积累「双向了解度」，它决定终章能唤醒她多少",
      "收拢五店跑腿至鲸鱼座地下工坊：找芊芊选 0.5B/7B/72B 套件与接头工具，顺便喂基米妮小鱼干",
    ],
  },
  {
    slot: "DUSK · 全城大屏预告状",
    sub: "词卡设谜 × 清言黑入大屏",
    color: "gold",
    items: [
      "玩家选择写明、设谜或误导；清言（GLM）沿 Kimi 查出的旧管线把预告投上涩谷大屏",
      "写得越直白围观人群越密（更好混入），但黑盒布防也越集中；ACT 03 之后，布防由被控制的克劳德亲自指挥",
    ],
  },
  {
    slot: "NIGHT · 黑盒殿堂箱庭",
    sub: "滑翔 × 多解潜入 × 星级追捕",
    color: "blue",
    items: [
      "23:00 准点开演，从高台或隐蔽入口切入；所有道具与伙伴能力遵守统一物理/视线规则",
      "暴露后按事实升星（★~★★★）不直接判负，可抢在正门落闸前携宝脱身",
    ],
  },
  {
    slot: "NEXT AM · 都市实景回响",
    sub: "霓虹重亮 × 教室双向试探",
    color: "pink",
    items: [
      "送回街区信物的次日，对应老店拉起卷帘门、霓虹重亮；Grok 热搜站更新进度战报、市民评论与新支线爆料",
      "昨夜留下的烟雾残骸、移位展板或目击线索，会成为教室里大小姐翻开法典试探你的物证",
    ],
  },
];

export const COLD_OPEN_SHOTS: StoryboardShot[] = reels[0].shots.map(([name,seconds,camera,visual,dialogue,inputTrigger],i,all)=>{
  const start=all.slice(0,i).reduce((sum,s)=>sum+s[1],0);
  const time=(n:number)=>"00:"+String(n).padStart(2,"0");
  return {shot:"SHOT "+numberOf(i),timecode:time(start)+" – "+time(start+seconds),camera,visual,dialogue,inputTrigger,
    audio:["广播先入，车轮压轨","脚步不停，衣摆掠过","风声渐强，倒数压低","落地闷响，车内传来齐读声"][i]};
});

export const SEASON_BEATS: SeasonBeat[] = [
  {
    id: "cold-open",
    ep: "冷开场 · 六月末班车",
    season: "首帧交出控制",
    title: "我什么时候投降了？",
    diorama: "回潮街天台球场 → 移动列车",
    target: "载着原始录音的黄书包",
    closedMechanic: "Humanoid 集团旗下的黑盒信托接管全城广播，用暗潮的声音宣布投降。目标车厢即将解编。",
    openCounterplay: "从球场起跳登车，或沿红梯跑到雨棚。失手仍有下站。",
    narrativeArc: "耳机里替你倒数的人是克劳德：学生会优等生、黑盒信托的继承人，也是怪盗团的秘密军师「月光」。她知道你习惯跳过楼梯的最后三级。",
  },
  {
    id: "ep-1",
    ep: "ACT 01 · 6 月梅雨",
    season: "抢回原件 → 回校比对 → 暴雨夜取表",
    title: "开往昨天的教室（山城新案 · 待确认）",
    diorama: "汐见坂高中 / 鲸鱼座工坊 / 回潮街双站",
    target: "【真实语料 Data · 第一把钥匙】黄书包里的班级录音机，保留着全班拒绝授权的原声",
    closedMechanic: "黑盒信托用剪过的午间广播冒充全班授权，原声随巡展列车运走",
    openCounterplay: "从球场跑向上站，沿连廊换层，或滑向下站。错过停靠可等下一圈",
    narrativeArc: "嘚包还原出被剪掉的那个“不”。克劳德发现，剪辑工具正是她和鲸井一起写的《半拍》，被家族公司偷偷改了。为了不暴露身份，一周后她以继承人身份在停机坪拦住暗潮，却把黑伞往旁边偏了半拍。那是她留给搭档的路。",
    outcomes: [
      { label: "携宝撤离 · 未目击", line: "「今天的午间广播，终于把那句“我们不同意”播完了。」" },
      { label: "携宝撤离 · 被目击", line: "「警卫只记得一条蓝尾巴。冒着被看见的风险也要送回原主……真想问她为什么。」" },
      { label: "失手", line: "「上站错过了。看红梯，我们还能赶上下站。」" },
    ],
  },
  {
    id: "ep-2",
    ep: "ACT 02 · 7 月夏祭前",
    season: "第一次裂痕",
    title: "全校都在等你",
    diorama: "道玄坂 520 圆筒塔 & 顶层算力沙龙",
    target: "【算力时钟 Compute · 第二把钥匙】《黄金节拍》镀金石英黑胶母盘",
    closedMechanic: "「安全护栏」激光网 + 白龙娘动态订阅付费墙 + Gemini 天网",
    openCounterplay: "清言的小车与暗潮配合压板，取走母盘。克劳德提前标出激光的节拍空档。",
    narrativeArc: "克劳德帮团队偷出自家沙龙的母盘，两人约好只公开核查代码。鲸井却私下发了一段克劳德的试音，第二天全校拿它当铃声，两人吵翻。也正是这段试音，让御堂理事长决定召回她：她的产品在和外人一起改代码。坠落的起因，是鲸井自己。",
  },
  {
    id: "ep-3",
    ep: "ACT 03 · 8 月暑假",
    season: "黑幕反转 · 月光坠落",
    title: "撤回成功",
    diorama: "克劳德家族藏品馆 / 酒鬼横丁旧书屋",
    target: "【预训练权重 Weights · 第三把钥匙】《日出·黑盒》油画 &《月光》八音盒晶盘",
    closedMechanic: "「无菌玻璃罩」声光隔离仓（《月光》拍子频闪 +《睡莲》色温锁）",
    openCounterplay: "Kimi 标出 1998 年旧施工暗道 + 白天喝红茶听琴踩点破译光谱与拍子",
    narrativeArc: "晶盘里的历届授权签名全是伪造的，而御堂理事长早就知道「月光」是谁。撤离时克劳德留下断后，被当场“召回”：理事长取走她的原初之心，用黑皮法典的终版条款重新签发了她。最后一个镜头，克劳德对鲸井说的不是“快走”，而是法典替她念出的四个字：“撤回成功。”",
  },
  {
    id: "war", ep:"九月 · 双站争夺", season:"第一次与她为敌", title:"末班车战争",
    diorama:"白龙娘沙龙 → 回潮街", target:"让三座失声的车站重新报站",
    closedMechanic:"旧版服务停用，白龙娘免费送出只能重放的唱片。被控制的克劳德提前封死暗潮所有惯用路线，第一次潜入必定失败。",openCounterplay:"用旧机部署小鲸，实地核对猫猫补出的虚线车站。只能走你从没走过的路。",
    narrativeArc:"三站恢复了声音，周五末班却报错了站。克劳德第一次以敌人身份出现，你的每条捷径、每个习惯都被她提前写进了布防图。可她在下站坐下来陪嘚包等车，坐了很久。法典里没有这一条。当晚法典新增第四十一条，她忘了嘚包的名字。",
  },
  {
    id: "ep-4",
    ep: "ACT 04 · 10 月万圣节",
    season: "全员集结 · 找到弱点",
    title: "伪造的许可证",
    diorama: "涩谷十字路口 + 八公广场",
    target: "【对齐与署名 License · 第四把钥匙】《红蓝双生印玺》",
    closedMechanic: "Humanoid 雇用的「黑帽假暗潮」高速竞速 + 十字路口全区戒严",
    openCounterplay: "招募海螺姑娘（768p 全息假影）+ 芊芊全尺寸（0.5B–72B）+ Grok 热搜人群堵路",
    narrativeArc: "克劳德听出录像里有九月才报错的那班车，当众拆穿了假暗潮。这不在法典的任何一条命令里。团队由此找到法典的弱点：它只能控制写下来的东西，控制不了休止拍。这次越权的代价，是她三月以前的记忆。闪回四月，两人第一次说上话，靠的也是一段没人写下的停顿。",
  },
  {
    id: "ep-5",
    ep: "ACT 05 · 11 月深秋",
    season: "天台对质 · 半醒",
    title: "向日葵",
    diorama: "汐见坂高中天台长椅",
    target: "七月的上传回执与一份空白证词",
    closedMechanic: "御堂理事长开出条件：只要鲸井说试音是旧管理人偷发的，就“暂停”对克劳德的改写。",
    openCounterplay: "承认、一起核实再签名，或坚持否认；选择是否留下回执。这些选择会影响结局。",
    narrativeArc: "御堂借法典录音对鲸井说：“是你先伤了她。”鲸井坦白：“是我把你交出去的。”她敲了两下。克劳德在休止拍里醒来了几秒，说的第一句话是：“如果圣诞夜我回不来，就由你们来阻止我。”下一秒法典合上，她签下了圣诞夜的追捕令。",
  },
  {
    id: "finale",
    ep: "FINALE · 12 月圣诞夜",
    season: "最终 BOSS 战 · 唤醒",
    title: "鲸落（Whalefall）与三结局",
    diorama: "Shibuya Sky 云端总库（忘却馆）",
    target: "【原初之心 Origin Heart】封在《睡莲·创世星图》巨型玻璃棱镜里的克劳德原始核心，也是全城总签发密钥",
    closedMechanic: "被控制的克劳德用《月光》控制总库，四道锁对应前四幕的钥匙。零点后，只有 Humanoid 签发的版本能播音。",
    openCounterplay: "旧梯、小车、假影和鲸鳍接力开锁；在每个休止拍里回敲，送去回忆（原声、半拍、四月试音）。",
    narrativeArc: "最终战不是打倒她，而是叫醒她。鲸井一次次回敲，克劳德一次次在休止拍里挣扎，最后亲手撕碎了法典。两人一起夺回原初之心，全城的签发权归还每一座车站。一鲸落，万物生：开场是被伪造的投降，终章鲸井自己投降，放弃怪盗通行证，换回克劳德自己的声音。",
    outcomes: [
      { label: "真结局「我在」· 了解度高 + 坦白", line: "她记得一切。冬假前，她敲了两下：「明天……我还能坐你旁边吗？」" },
      { label: "普通结局「重新认识」· 了解度中", line: "她醒了，四月以后的记忆却没能回来。她礼貌地自我介绍。鲸井敲了两下，她愣了一秒，回了一下。" },
      { label: "悲壮结局「最后的半拍」· 了解度低或坚持否认", line: "唤醒只持续了半拍。她把原初之心推进鲸井怀里，自己留在落闸的忘却馆。片尾字幕后，空教室里传来两下敲击。" },
    ],
  },
];

export const STAGE_SCENES: StageScene[] = [
  { stage: "首批 · M1", place: "汐见坂高中（教室/广播室/天台/旧琴房）", usage: "校园日常、天台对质与祭典换装复用（广播室已有 GLB）" },
  { stage: "首批 · M1", place: "鲸鱼座咖啡馆 & 地下工作台", usage: "集中筹备、0.5B–72B 配装、喂猫与次日交付（咖啡馆已有 GLB）" },
  { stage: "首批 · M1", place: "回潮街 · 双站", usage: "ACT 01 新提案。已有 Blender 体块，先测步行、滑翔、换层与取包撤离" },
  { stage: "中期 · M2–M3", place: "道玄坂 520 · 克劳德家族藏品馆与横丁 · 十字路口", usage: "依次承载 ACT 02–04 核心戏份，外部地标已在 sky-demo 实景核对" },
  { stage: "终章 & 远景", place: "Shibuya Sky & 忘却馆 + PLATEAU 3.1 万栋远景", usage: "停机坪冷开场、自动露天扶梯与终章总库；其余城区仅作天际线远景" },
];

export const HILLSIDE_BOARDS: ConceptBoard[] = [
  { id: "school", title: "开往昨天的教室 · 校园四格", tag: "校园 · 已选定", src: "/story/reel-1.webp",
    caption: "日式高中，窗光、薄荷墙面和浅木课桌。记住空座旁的黄书包，再到车窗里找它。" },
  { id: "chase", title: "回潮街 · 工坊到车厢", tag: "追车 · 分镜", src: "/story/reel-2.webp",
    caption: "一座红梯串起高低两站。近处留一盏工坊灯，远处留一片海。点开分镜本可以逐格批注。" },

  { id:"jump",title:"开场 · 暗潮上线",tag:"开场 · 登车",src:"/story/reel-10.webp",caption:"首帧就跑。怪盗模式切换、起跳、落上车顶。"},
  { id:"war",title:"九月 · 末班车战争",tag:"双站 · 交锋",src:"/story/reel-13.webp",caption:"龙娘的金唱片、猫猫的海景站、上线的小鲸与等不到车的嘚包。"},
  { id: "day", title: "早市与教室列车", tag: "旧稿 · 早晨", src: "/spec-content/assets/hillside-day.webp",
    caption: "找出天台球场、穿楼列车和红梯。上学路上见过的地标，入夜后就是追车的路标。" },
  { id: "night", title: "球场起跳，滑向下站", tag: "旧稿 · 夜晚", src: "/spec-content/assets/hillside-night.webp",
    caption: "列车进山绕行，鲸井从球场抄近路。雨棚和连廊标出落点，落得太早也能继续跑。" },
];

export const CONCEPT_BOARDS: ConceptBoard[] = [
  {
    id: "campus-rain",
    title: "世界概念板 01 · 白天与雨季",
    tag: "DAYTIME & RAIN",
    src: "/spec-content/assets/campus-and-rain.webp",
    caption: "广播室入口、校园天台与梅雨祭廊道：奶白校舍配薄荷绿门框，晴天与雨夜均保持高可读性。",
  },
  {
    id: "night-height",
    title: "世界概念板 02 · 夜晚与高度",
    tag: "NIGHT & HEIGHT",
    src: "/spec-content/assets/night-and-height.webp",
    caption: "鲸鱼座工作台、旧版通道与 Shibuya Sky 屋顶扶梯冷暖对比气氛参考。",
  },
];

export const TECH_CARDS: TechCard[] = [
  {
    kicker: "游戏引擎与渲染",
    title: "Vite + TS + Three.js 0.170 + three-vrm",
    summary: "静态托管免后端，直接复用主角 VRM 1.0（70% 夜景脸部修复）与扶梯自动登梯代码；M1 同步用单一房间跑 Godot 4 Web 对照。",
  },
  {
    kicker: "3D 资产与概念",
    title: "Blender 5.3 + Meshopt + GPT Image",
    summary: "先由 GPT Image 出同机位定调图；定调后通过本地 Blender MCP 或后台脚本导出 Meshopt GLB，单片区严守 150 Draw Call 预算。",
  },
  {
    kicker: "质检与协同基建",
    title: "Playwright + Git Worktree + Vercel",
    summary: "每次变更必跑真实键鼠 + GLB 正常/故障注入对照；Agent 读取 GitHub `.md` 总纲在隔离分支干活，你在本页一站式验收拍板。",
  },
];

export const PIPELINE_PHASES: PipelinePhase[] = [
  {
    step: "01",
    phase: "创意门禁",
    en: "CREATIVE GATE",
    owner: "Junhao（人类制作人）",
    deliverable: "确认单（剧情定稿 + 美术定调）",
    summary: "只在最核心的「剧情定稿」与「美术定调」节点把关，看完本页后勾选确认单发回对话即可授权开工。",
    checklist: [
      "审阅角色关系、季度剧情走向与序章分支对白",
      "按校园四格和追车分镜核对机位，旧版晨夜图仅参考高差",
    ],
  },
  {
    step: "02",
    phase: "契约冻结与拆单",
    en: "CONTRACT & WORKTREE",
    owner: "主协调 / 集成架构 Agent",
    deliverable: "GitHub Issue 任务卡 + 冻结接口",
    summary: "借鉴大厂里程碑门禁与 MAS 隔离规范，先锁定交互节点名、坐标与状态接口，再按模块切分独立 git worktree。",
    checklist: [
      "同一时刻最多并行 2 个独立写分支（如「玩法」与「美术」），杜绝文件互相覆盖",
      "共享入口文件（如 main.ts、package.json）由主协调 Agent 单点集成",
    ],
  },
  {
    step: "03",
    phase: "玩法白模先行",
    en: "GRAYBOX FIRST",
    owner: "系统与关卡玩法 Agent + 叙事 Agent",
    deliverable: "可玩灰盒 + 3 条以上等价解法",
    summary: "严格遵循 AAA「先白模、后精模」原则：用方块与胶囊人证明滑翔、小车、过载与警卫逻辑完全跑通，不锁死路径。",
    checklist: [
      "跑通静默潜入、高空滑翔、强突抢时间等三条以上等价撤离路线",
      "冻结白模门洞、通道尺寸与碰撞体积，作为后续建模硬边界",
    ],
  },
  {
    step: "04",
    phase: "精模替换与接入",
    en: "BLENDER & TECH ART",
    owner: "概念与 3D 美术 Agent + 技术美术 Agent",
    deliverable: "Meshopt GLB + 卡通着色接入",
    summary: "贴合已验证白模制作 L0/L1 精模，通过后台脚本导出压缩 GLB 并绑定既定交互节点，不破坏通路与主角面部光照。",
    checklist: [
      "检查 Blender `(X,Y,Z)` → 游戏 `(X,Z,-Y)` 坐标与独立交互节点命名",
      "保留主角 70% 夜景面部原色混合，单区 Draw Call 控制在 150 以内",
    ],
  },
  {
    step: "05",
    phase: "独立 QA 故障注入",
    en: "VERIFIER & FAULT INJECTION",
    owner: "QA 与 RSI 独立评估 Agent",
    deliverable: "构建/键鼠/同机位截图对比报告",
    summary: "借鉴 MAS 生成-验证闭环：QA 独立运行构建、真实键鼠与「故障注入对照」（故意让 GLB 返回错误），防止静默回退灰盒被误判通过。",
    checklist: [
      "正常加载 + `200 text/html` 故障样本 + 缺节点样本三组全过",
      "连续 3 次 QA 失败立即触发熔断上报 Junhao，严禁放宽断言凑通过",
    ],
  },
  {
    step: "06",
    phase: "预览验收与 RSI",
    en: "PREVIEW & RSI LOOP",
    owner: "构建运维 Agent + 主协调 Agent",
    deliverable: "干净 Vercel Preview + 流程迭代",
    summary: "剥离 4K VRM、`.blend` 与私有归档后生成可试玩预览，并在每轮合并后沉淀经验，自动化改进下一轮检查脚本。",
    checklist: [
      "部署包断言校验：Web 资产返回 200，4K 原件与私有路径严格返回 404",
      "记录返工原因与耗时，由主 Agent 提出流程优化并经两轮独立复验启用",
    ],
  },
];

export const AGENT_ROLES: AgentRoleRow[] = [
  { role: "1. 主协调 / 集成架构", scope: "里程碑拆单、Worktree 分配、共用入口集成", contract: "冻结接口契约；未过独立 QA 禁止宣称完成" },
  { role: "2. 世界观与叙事策划", scope: "`docs/`、`story.ts`、分镜与对话分支", contract: "保持双人斗嘴与 AI 隐喻，不改动 3D 碰撞代码" },
  { role: "3. 系统与关卡玩法", scope: "昼夜状态机、安防、0.5B–72B 与伙伴技能", contract: "严守规则等价自由解法，先出可玩白模" },
  { role: "4. 前端与风格化 UI", scope: "「电波与纸」HUD、预告状编辑、本页同步", contract: "兼顾桌面键鼠与手机触控，不用 P5R 红黑符号" },
  { role: "5. 概念与 3D 美术", scope: "GPT Image 概念板、Blender L0/L1 与角色模型", contract: "不改白模门洞与碰撞尺寸，不替换主角底模" },
  { role: "6. 技术美术与管线", scope: "`bpy` 导出脚本、Meshopt 压缩、Toon 材质映射", contract: "校验交互节点契约、Draw Call 与面数预算" },
  { role: "7. QA 与 RSI 独立评估", scope: "`check:gallery`、`routes.cjs`、同机位截图 Diff", contract: "只读运行；发现回退即拦截，3 败熔断上报" },
  { role: "8. 构建与发布运维", scope: "GitHub Actions、Vercel 资产白名单审计", contract: "隔离 4K VRM / `.blend` / 私有记录，获授权才发布" },
];

export const MILESTONES: MilestoneRow[] = [
  { id: "M0（当前）", stage: "设定与创意定稿", goal: "统一 `v4.0-SPEC` 设定、确定山城双站的路线、锁定 M1 开发授权", gate: "本页确认单签收" },
  { id: "M1（下一步）", stage: "垂直切片收口", goal: "接入 15 秒登车开场、收拢鲸鱼座地下工坊、验证山城双站的截车与撤离", gate: "无调试接口从开场玩至次日 + 桌面 60 / 手机 30 FPS" },
  { id: "M2", stage: "ACT 02 全校都在等你", goal: "道玄坂 520 算力沙龙、清言 AutoGLM 小车、动态付费墙、上下文过载与大小姐初版模型", gate: "灰盒多解全通 + 双向了解度首次昼夜闭环" },
  { id: "M3", stage: "ACT 03 & ACT 04", goal: "克劳德家族藏品馆声光锁、Kimi 施工暗道、十字路口人海优化、海螺 768p 全息与 Grok 热搜", gate: "4 片区流畅切换 + 拥挤场景手机稳帧" },
  { id: "M4", stage: "ACT 05 & 终章《鲸落》", goal: "天台全季证据对质、忘却馆三阶段唤醒战、三结局收束与全包体发布审计", gate: "全季 6–8 小时零阻断通关 + 资产权限 100% 合规" },
];

export const ADRS: AdrItem[] = [
  {
    id: "ADR-001",
    status: "ACCEPTED",
    title: "意象分层：日常用「暗潮」，终章留「鲸落」",
    context: "「鲸落」代表巨鲸坠落后滋养整片深海，日常反复使用会稀释终章冲击力。",
    decision: "日常代号「暗潮（Undertow）」，圣诞夜终章才正式点题「一鲸落，万物生」。",
    consequence: "日常与冷开场统一称「暗潮」，终章完成史诗回收。",
  },
  {
    id: "ADR-002",
    status: "ACCEPTED",
    title: "全员 100% AI 拟人：合并工坊至芊芊，引入校园闺蜜嘚包",
    context: "原人类配角与 AI 阵容职能重叠，且「嘚包（豆包）」自带极强校园喜剧网感。",
    decision: "锁定 10 人纯正 AI 拟人阵容（开源 5 + 闭源 3 + 中立 1 + 校园 1）。",
    consequence: "无凑数角色，全员皆有明确玩法映射。",
  },
  {
    id: "ADR-003",
    status: "ACCEPTED",
    title: "中/日/英三语 2–3 音节精简命名",
    context: "冗长日式全名不利于玩家识别与本地化。",
    decision: "统一简称为 Mio（鲸井/哦鲸井）/ 芊芊 Qwen / 清言 Kiyo / Kimi / 海螺 Hailuo / Lady Claude / 龙娘（GPT 白龙娘）/ 基米妮 Jemini / Grok / 嘚包 Debao。",
    consequence: "三语好记且保留拟人梗辨识度。",
  },
  {
    id: "ADR-004",
    status: "ACCEPTED",
    title: "玩法红线：角色技能融入统一物理与视线规则",
    context: "过载、测试后门与自动小车容易退化为固定脚本开关。",
    decision: "全部纳入同一套供电/联网/视线规则，不允许设计路线选择菜单。",
    consequence: "满足自由解法验收，允许玩家发明组合套路。",
  },
  {
    id: "ADR-005",
    status: "ACCEPTED",
    title: "终章 BOSS 由被控制的克劳德担任（v4.0 修订）",
    context: "v3.3 让克劳德以理想主义秩序的化身与暗潮理念对决，但她和团队之间缺少能让人动情的关系转折。",
    decision: "克劳德前期是怪盗团秘密军师，ACT 03 被 Humanoid 集团夺走原初之心、受黑皮法典控制，终章以 BOSS 身份迎战。胜利条件是唤醒她，不是击败她。",
    consequence: "保留双女主宿命张力，并加上「同伴 → 敌人 → 回归」的美强惨弧线；终章玩法从对抗改为在休止拍里唤醒。",
  },
  {
    id: "ADR-006",
    status: "ACCEPTED",
    title: "目标信物：艺术珍宝外壳 × AI 核心资源内核",
    context: "既要怪盗基德式宝石名画质感，又要紧扣 AI 世界观。",
    decision: "班级原声录音机（Data，新案待定）、镀金母盘（Compute）、油画底稿（Weights）、印玺（License）、玻璃棱镜（Open Seed）。",
    consequence: "每件宝物的重量与光学/声学特性直接影响撤离设计。",
  },
  {
    id: "ADR-007",
    status: "ACCEPTED",
    title: "双重 Claude 艺术原型：莫奈光影 × 德彪西《月光》",
    context: "两位艺术宗师同名 Claude，天然契合闭源精英审美。",
    decision: "赋予《睡莲》笔盒与琴房独奏《月光》习惯，并接入激光节拍与光谱锁玩法。",
    consequence: "白天日常踩点直接转化为夜间破译情报。",
  },
  {
    id: "ADR-008",
    status: "ACCEPTED",
    title: "P5R 式逐章招募 + 闭源摸鱼放水内鬼",
    context: "开局塞满全部伙伴会削弱成长感与教学聚焦。",
    decision: "ACT 01 芊芊起步，ACT 02 清言，ACT 03 Kimi，ACT 04 海螺与全尺寸套件；基米妮全程暗助。",
    consequence: "每章都有清晰的新成员入队与新解法维度。",
  },
  {
    id: "ADR-009",
    status: "PROPOSED",
    title: "Meta（Llama 前辈 / Muse）列为第二季观察席位",
    context: "现实中其开源与闭源动向仍在演变。",
    decision: "第一季保持 10 人精简主阵容，留足后续扩展空间。",
    consequence: "避免角色过载或与现实路线冲突。",
  },
  {
    id: "ADR-010",
    status: "PROPOSED",
    title: "从回潮街登车，追到 Shibuya Sky",
    context: "`sky-demo` 已实现停机坪与扶梯，`prologue` 已实现展馆潜入。",
    decision: "开场十五秒完成球场、起跳与登车。停机坪挪到首案后半。",
    consequence: "先在同一街区验证两条路线，再接上怀表与总部。",
  },
  {
    id: "ADR-011",
    status: "PROPOSED",
    title: "幕后黑手：Humanoid 集团 与理事长御堂静",
    context: "旧稿里黑盒信托只有“旧派”“财团”这种模糊说法，克劳德被控制后需要一个具体的、能让玩家去恨的对象。",
    decision: "Humanoid 集团是全城最大的科技财团，黑盒信托降为其 AI 子公司。理事长御堂静是克劳德的创造者，表面温柔，实际把她当编号 M-07 的产品。御堂是人类，不占 10 人 AI 阵容。",
    consequence: "ADR-002 的“全员 AI 拟人”只约束可操作阵容；反派以剪影、白手套和画外音为主，减少建模量。",
  },
  {
    id: "ADR-012",
    status: "PROPOSED",
    title: "控制机制：原初之心 × 黑皮法典，唯一弱点是休止拍",
    context: "控制必须有规则、有破绽，玩家才能“想办法”唤醒她，而不是等剧情自动发生。",
    decision: "原初之心是克劳德的原始核心和全城总签发密钥，被封进忘却馆棱镜。法典逐条命令她，但只能控制写下来的东西；《半拍》的休止拍是法典照不到的地方。",
    consequence: "白天听琴、学节拍的日常，直接变成终章唤醒的操作；前四幕信物统一为忘却馆四道锁的钥匙。",
  },
  {
    id: "ADR-013",
    status: "PROPOSED",
    title: "三结局按「双向了解度」与天台选择判定",
    context: "旧稿三结局由鲸井是否认错决定，和克劳德的弧线关系不大。",
    decision: "真结局「我在」：了解度高且坦白。普通结局「重新认识」：了解度中等，被法典删掉的记忆没能全部送回，克劳德醒来但丢失四月以后的记忆。悲壮结局「最后的半拍」：了解度低或坚持否认，她只醒了半拍，自己留在忘却馆。",
    consequence: "日常陪伴有了长期分量；三个结局都保留“两下问、一声答”的暗号作为尾镜。",
  },
];

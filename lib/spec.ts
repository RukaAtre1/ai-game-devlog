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
  metaphor: string;
  visualAnchors: string[];
  philosophy: string;
  gameplayHook: string;
  quote: string;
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

export const SPEC_META = {
  docId: "NDD-001",
  version: "v2.14-RFC",
  status: "ACTIVE REVIEW",
  updated: "2026-12-01",
  project: "《大肥鱼异闻录 / SHIBUYA NIGHT》",
  genre: "P5R 式 3D 箱庭都市怪盗 × 校园日常 × 塞尔达式自由解法",
  logline:
    "白天她是汐见坂高中的普通打工少女「鲸井 澪」，每天和糊弄型人格的快乐同桌「嘚包」一起上学打工；夜里她是只用街头廉价小物件魔改潜入的怪盗「暗潮（Undertow）」。随着剧情推进，她逐章结识并解锁「芊芊（Qwen）、清言（GLM）、Kimi、海螺姑娘（MiniMax）」等纯正开源伙伴，一边用小鱼干收买闭源阵营里总爱放水的猫猫「基米妮（Gemini）」、周旋于「Grok」吃瓜热搜与「龙音（GPT）」付费墙之间——最终在圣诞夜率全员直面终极 BOSS「克劳德大小姐」，迎来「一鲸落，万物生」的终局对决。",
};

export const PIPELINE_PHASES: PipelinePhase[] = [
  {
    step: "01",
    phase: "立项定位与隐喻映射",
    en: "HIGH CONCEPT & PILLARS",
    owner: "Narrative Lead / Game Director",
    deliverable: "One-Pager（目标与 Non-Goals）",
    summary: "先定一句话核心冲突（Logline）与哲学隐喻，再用明确的 Non-Goals 划清设计边界，防止中途写散或做成竞品换皮。",
    checklist: [
      "把抽象主题「开源 vs 闭源」翻译成可触摸的都市事件（记忆付费墙）",
      "把「鲸落（一鲸落，万物生）」保留为终章牺牲与破局的高潮意象，日常行动使用「暗潮」代号",
      "确定目标情绪基调：轻快日系校园日常 × 华丽怪盗演出 × AI 拟人圈群像张力",
    ],
  },
  {
    step: "02",
    phase: "核心循环与系统耦合",
    en: "LOOP × NARRATIVE COUPLING",
    owner: "Systems & Narrative Designers",
    deliverable: "昼夜双线状态机 & 双向了解度规则",
    summary: "互联网/游戏大厂最忌「剧情归剧情、玩法归玩法」。每段日常社交必须产出夜里可用的信息、权限或道具改装；夜里的痕迹必须反过来改变次日校园对话。",
    checklist: [
      "白天日常（校园/中心街打工）→ 资金、Coop、白日踩点线索",
      "行动前预告状 → GLM 自动脚本与 Kimi 管线黑入涩谷大屏及自动贩卖机发码",
      "夜晚箱庭行动 → 塞尔达式多解（滑翔 / 过载 / 潜入 / 强闯）",
      "次日街区反馈 → 老店霓虹重新亮起 + 课堂双向试探",
    ],
  },
  {
    step: "03",
    phase: "角色圣经与阵营张力",
    en: "CHARACTER BIBLE & MATRIX",
    owner: "Character & Combat/Stealth Designers",
    deliverable: "角色档案卡（视觉锚点 + 机制映射）",
    summary: "每个重要角色不只写性格，还要把「人物执念」直接写成「关卡机制或弱点」。开源怪盗团与闭源三巨头（秩序大小姐、商业霸主龙娘、摸鱼放水猫猫）在玩法层面形成立体制衡。",
    checklist: [
      "开源怪盗团：暗潮（鲸井 澪）、Kimi、芊芊（Qwen）、清言（GLM）",
      "闭源·三巨头：克劳德大小姐（秩序护栏）、龙音（GPT 商业付费墙）、基米妮（Gemini 摸鱼猫）",
      "中立·混沌乐子人：Grok —— 不管开源闭源，哪边整活大就帮哪边推上实时热搜",
      "全员采用中/日/英三语精简命名，好记且直接对应可组合玩法机制",
    ],
  },
  {
    step: "04",
    phase: "整季节拍与箱庭关卡矩阵",
    en: "SEASON BEAT SHEET & LEVEL MATRIX",
    owner: "Level Design & Narrative Team",
    deliverable: "季度 Beat Sheet（幕结构 × 地标 × 机关）",
    summary: "把整季剧情拆成可排期生产的章节矩阵。每一幕绑定真实涩谷地标、一件街区记忆宝物、一种闭源封锁机制，以及情感转折点。",
    checklist: [
      "冷开场（7 天后倒叙）直接拉满高光，3 秒进入跑跳滑翔",
      "第 1–2 章建立宿敌日常斗嘴与「便宜开源 vs 精致闭源」交锋",
      "第 3–4 章揭晓白嫖黑幕后，大小姐选择清理腐败高层、亲自接管黑盒最高权限",
      "终章《鲸落》迎来克劳德大小姐最终 BOSS 战与「一鲸落，万物生」全城点亮奇迹",
    ],
  },
  {
    step: "05",
    phase: "可玩分镜与状态表交付",
    en: "PLAYABLE STORYBOARD & HANDOFF",
    owner: "Cinematics / Engineering / QA",
    deliverable: "逐镜头分镜表 + 剧本配置（story.ts）",
    summary: "进入引擎实现前，交付精确到时间码、镜头机位、UI 弹窗、音频触发和玩家按键指令的互动分镜表，做到编剧、关卡与程序零歧义对齐。",
    checklist: [
      "每个分镜标明 Camera / Audio / Subtitle / Input Trigger",
      "教学指令自然嵌在逃亡高光中（Shift 冲刺 → Space 跃出展开滑翔翼）",
      "通过 ADR 架构决策记录追踪命名、意象与系统规则的每次定稿",
    ],
  },
];

export const GOALS_SPEC = [
  "塞尔达式自由解法：关卡只判定「真品是否到手」与「有效撤离」，滑翔、设备干扰、过载、正面突入规则等价。",
  "暴露不等于失败：被发现后按事实触发星级警备与封锁，玩家可抢在落闸前携宝脱身，代价记入次日身份线索。",
  "主题玩法合一：把「开源 vs 闭源 vs 商业化前辈」具象成街头魔改道具、黑皮法典、多模态侦察与上下文过载。",
  "真实涩谷箱庭感：Shibuya Sky、十字路口、中心街、道玄坂 520、酒鬼横丁分别承载不同章节的核心戏份。",
];

export const NON_GOALS_SPEC = [
  "不乱用「鲸落」做普通日常代号：「鲸落」只在结局鲸似乎坠落消失、却化作开源火种滋养整座城市时才正式点题。",
  "不做枯燥说教：不靠大段台词辩论协议条款，用「老店霓虹熄灭 vs 重新亮起」与角色拌嘴让观众会心一笑。",
  "不做固定路线菜单：不弹出「选 A 潜行 / 选 B 强闯」按钮代替真实 3D 空间里的物理与规则组合。",
  "不照搬竞品符号：UI 坚持「开源终端 / 电波与纸 / 黑皮法典」碰撞，不使用 P5R 红黑拼贴或异世界战斗设定。",
];

export const METAPHOR_MAP: MetaphorRow[] = [
  {
    concept: "核心阵营哲学",
    openSource: "「暗潮」→ 终章「鲸落」：好东西给所有人用才叫活着；必要时以自身消失换取整片海域复苏",
    closedSource: "「黑盒信托」：安全、纯净、绝不外泄；只有锁进黑盒才不会被弄脏",
    gameplayRule: "白天还回宝物后中心街店铺恢复营业与霓虹；财团侧不断加码封锁权限",
  },
  {
    concept: "装备与道具体系",
    openSource: "¥500–¥1,800 民用小物件魔改（烟雾罐、街机抓钩、录音机声波诱饵）",
    closedSource: "高价加密硬件、精装黑皮法典（密钥+推理笔记）、定制无人机",
    gameplayRule: "廉价道具可跨关卡自由组合；龙娘沙龙另提供付费高阶通用插件",
  },
  {
    concept: "关卡核心障碍",
    openSource: "Kimi 施工史暗道 + GLM 自动小车 + 高空鲸鳍滑翔绕行 + 社会身份伪装",
    closedSource: "「付费墙」隔离门、「安全护栏」激光网、GPT 高阶防火墙与 Gemini 多模态天网",
    gameplayRule: "同一套供电/联网/视线规则统一生效；基米妮的天网常故意留着「免费测试口」",
  },
  {
    concept: "目标盗窃信物",
    openSource: "归还街坊的人类真实语料画卷、公共算力母盘、被刮掉签名的底稿真迹与开源星图棱镜",
    closedSource: "以「珍藏保护」之名，把数据、算力、权重全部装裱进天价展柜的「黄金归档」资产",
    gameplayRule: "每件珍宝（宝石/名画/母盘/印玺）皆对应一项 AI 核心资源，物理特性与体积直接影响搬运及撤离路线",
  },
  {
    concept: "宿敌博弈机制",
    openSource: "同时投掷多点噪声、烟雾、涂鸦贴纸制造高熵混乱",
    closedSource: "单线程精准推理，极度排斥无序冗余输入",
    gameplayRule: "触发大小姐「上下文过载（Context Overflow）」，短暂瘫痪追踪并打开突破口",
  },
];

export const DAY_NIGHT_LOOP = [
  {
    slot: "DAY · 白天日常箱庭",
    sub: "汐见坂高中 × 中心街",
    color: "cyan",
    items: [
      "课堂趣味问答提升「逻辑 / 胆量 / 街头感」，直接解锁夜间机关弱点提示",
      "与同桌克劳德大小姐斗嘴、喝红茶，提升「双向了解度」预判她夜里的布防出口",
      "中心街 5 家老店打工攒 ¥3,000 经费，听街坊讲述被「黄金归档」收走的记忆",
    ],
  },
  {
    slot: "DUSK · 全城预告状",
    sub: "黑入十字路口大屏",
    color: "gold",
    items: [
      "由 GLM 的自动化脚本顺着 Kimi 查出的旧广告管线，黑入涩谷大屏、便利店收银机与贩卖机",
      "满街闪烁蓝鲸像素 Logo 与绿色代码雨预告，路人举手机围观形成人群掩护",
      "玩家可选写明或设谜：谜面越直白人群越密、声望越高，但警备布防也越集中",
    ],
  },
  {
    slot: "NIGHT · 黑盒殿堂箱庭",
    sub: "多层跳跃 × 滑翔 × 多解潜入",
    color: "blue",
    items: [
      "22:30 限时筹备（最多带 2 件街头道具 + 前往 Shibuya Sky 屋顶看风带）",
      "23:00 准点开演：从高台跃出展开荧光蓝鲸鳍滑翔翼切入立体箱庭",
      "利用「过载」、推展板、工作证变装或高速冲线取得记忆信物并脱离目击撤离",
    ],
  },
  {
    slot: "NEXT AM · 都市实景回响",
    sub: "街区变化 × 双面走钢丝",
    color: "pink",
    items: [
      "送回街区信物的第二天，中心街对应角落重新亮起霓虹、老店拉起卷帘门",
      "夜间留下的烟雾罐残骸或滑翔目击，会在次日教室里变成大小姐拿来试探你的物证",
      "累积的「身份线索」与「了解度」共同决定第 4 幕联手与终章《鲸落》结局走向",
    ],
  },
];

export const CHARACTERS: CharacterDossier[] = [
  {
    id: "undertow",
    name: "鲸井 澪（小鲸）",
    codename: "怪盗 · 暗潮（Undertow / ミオ）",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "主角 / 前线潜入与滑翔核心",
    metaphor: "开源极客与街头流动生态（平时是「暗潮」，终章才点题「鲸落」）",
    visualAnchors: [
      "保留 DeepSeek 蓝鲸少女 VRM 标志性蓝发双马尾、鳍耳、鲸尾与 MToon 明亮脸部",
      "汐见坂高中二年级生，标准日系校园校服 / 咖啡店海洋围裙双造型",
      "行动时戴折纸风半脸蓝鲸怪盗面具，背后大蝴蝶结跃出高台后展开为荧光蓝「鲸鳍滑翔翼」",
    ],
    philosophy: "「好东西锁在柜子里会发霉，拿出来给所有人用、会磨损才叫活着！」",
    gameplayHook: "身上没有一件高价定制品，全靠 ¥500–¥1,800 的民用小物件（便利店烟雾罐、街机抓钩、改装录音机）现场组合破局。",
    quote: "「安全护栏全锁死了？……谁说一定要走大门了。」",
  },
  {
    id: "claude",
    name: "克劳德大小姐",
    codename: "Lady Claude · クロードお嬢様",
    faction: "blackbox",
    factionLabel: "闭源阵营 · 最终 BOSS",
    role: "同桌宿敌 / 侦探追捕者 → 终章最终 BOSS",
    metaphor: "致敬两位都叫 Claude 的艺术宗师——克劳德·莫奈（绘画光影）与克劳德·德彪西（月光钢琴），象征追求极致纯净秩序的闭源精英主义",
    visualAnchors: [
      "橙色长发、向日葵形发饰配黑色缎带、奶油色披肩与黑色高腰长裙",
      "随身携带手绘《睡莲》珐琅钢笔盒（只用吉维尼池蓝墨水），批注厚重「精装黑皮法典」",
      "放学后常独自在琴房弹奏德彪西《月光（Clair de Lune）》，终章于 Shibuya Sky 展开「黑盒绝对领域」",
    ],
    philosophy: "「莫奈的光影与德彪西的月光，都该被妥善封存在纯净无瑕的殿堂里——既然大人们守不住这份尊严，那就由本小姐亲手建起绝不外泄的黑盒！」",
    gameplayHook: "平时布下「安全护栏」「付费墙」「无菌玻璃罩」，且下意识用德彪西《月光》的拍子校准激光频闪、用《睡莲》光谱排列密码锁——白天听她聊画与弹琴的「了解度」能直接破译夜里的安防节奏！弱点是「上下文过载」。终章化身三阶段箱庭最终 BOSS，在改编版《月光》摇滚钢琴变奏中迎战开源全队，玩家需集结 Kimi 暗道、芊芊滑翔、清言自动小车与全套街头道具，在空中交锋中合力击破她的黑皮法典。",
    quote: "「……别误会，本小姐弹《月光》只是在校验空气湿度对琴弦的影响。——至于你，怪盗『暗潮』，这一次没有退路了！」",
  },
  {
    id: "jemini",
    name: "基米妮（Gemini 猫猫）",
    codename: "Jemini · ジミニ（偶有口癖“哈基米~”）",
    faction: "blackbox",
    factionLabel: "闭源阵营 · 摸鱼放水派",
    role: "闭源天网管理员 / 自由派多模态猫娘",
    metaphor: "Gemini 闭源多模态巨头（本体属闭源阵营，但因免费额度大方且开源过 Gemma 小号，常暗中放水）",
    visualAnchors: [
      "金绿星光异色双瞳、猫耳全息降噪耳机、软绵绵猫尾挂饰",
      "隶属掌握全城监控天网的闭源科技系，却总翘班蹲在「鲸鱼座」咖啡店角落啃鱼干",
    ],
    philosophy: "「基米妮的底层天网确实不开源啦，但免费测试接口开那么大，你非要蹭进来我又懒得管，哈基米~」",
    gameplayHook: "行动夜表面配合大小姐监控全城，但只要白天在咖啡店投喂小鱼干（提升好感），她就会“不小心”忘了锁某路多模态摄像头的「免费测试端口」（附带轻量化 Gemma 小脚本），替暗潮留出扫描与盲区窗口。",
    quote: "「哎呀，那块大屏和监控端口又忘记关公测权限了喵——绝对不是故意放水哦！」",
  },
  {
    id: "kimi",
    name: "Kimi（希美）",
    codename: "Kimi · キミ（月之暗面）",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "建筑史档案官 / 百万字图纸解析",
    metaphor: "Moonshot 月之暗面与超长文本记忆（三语直呼 Kimi，简洁好记；200 万字一次读完大楼 30 年施工史）",
    visualAnchors: [
      "银白齐肩短发配新月银发卡、深靛蓝水手服外套",
      "总在屋顶仰望月亮，怀里抱着厚厚的《涩谷老建筑管线与改造史》",
    ],
    philosophy: "「人们总以为新造的高墙没有破绽，却忘了地基里还埋着三十年前没人记得的旧排水管。」",
    gameplayHook: "行动前帮暗潮通读目标大楼历史改造档案，在地图上直接标出被现代安保系统遗忘的「废弃通风口 / 施工老井 / 旧维修梯」。",
    quote: "「这栋楼 1998 年改建时多留了一道维护井，他们写进旧档案里忘了删呢。」",
  },
  {
    id: "qwen",
    name: "芊芊（Qwen）",
    codename: "Qwen · クエン / センセン",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "全尺寸配装师 / 地下硬件工坊主理人",
    metaphor: "通义千问开源家族树（取「芊芊」草木繁茂之意，暗喻 Qwen 家族从 0.5B 到 72B 枝繁叶茂、规格最全）",
    visualAnchors: [
      "紫白机能风外套 + 发梢一抹橙色挑染，常驻「鲸鱼座」咖啡店地下改装焊接台",
      "腰间并排挂着大、中、小三个贴着「0.5B / 7B / 72B」标签的便携零件箱",
    ],
    philosophy: "「没有最好的装备，只有最合适今晚楼层高度和风速的参数规格！抓钩滑翔翼改坏了全丢我工作台来。」",
    gameplayHook: "兼管团队街头工具与滑翔翼硬件逆向改装（原店长工具台职责全面并入），并负责「模型尺寸式配装取舍」：选 0.5B 轻量化套件时滑翔更远、落地近乎无声但少 1 个道具格；选 72B 重装套件时多带重型破拆道具但滑翔负重更大。",
    quote: "「今晚高空风大，本小姐替你把滑翔翼切到 0.5B 轻量化版本，别贪重武器啦！」",
  },
  {
    id: "glm",
    name: "清言（GLM）",
    codename: "Kiyo · キヨ（AutoGLM）",
    faction: "whalefall",
    factionLabel: "开源怪盗团",
    role: "机关破解专家 / AutoGLM 自动化代理",
    metaphor: "学院派开源底座与 AutoGLM 自动操控（取“智谱清言”浓缩为二字名清言 / Kiyo）",
    visualAnchors: [
      "藏青色学院西装制服 + 细框眼镜 + 蓝紫几何徽章",
      "手腕戴着可编程机械表，书包里永远装着微型履带自动小车",
    ],
    philosophy: "「重复去按两个房间里的联动开关太低效了，写成自动化脚本交给我这台小车就好。」",
    gameplayHook: "白天在学校物理社陪你测试杠杆配重；夜里可释放「AutoGLM 履带小车」，替单人潜入的暗潮远程跑去另一个区域触发联动按钮（如侧台转场钮）或制造延时声响。",
    quote: "「脚本已注入，30 秒后小车会替你按下东侧的转场开关——别走错通道了。」",
  },
  {
    id: "gpt-dragon",
    name: "龙音（GPT 龙娘）",
    codename: "Ryu · リュウ（前代 Open 传奇）",
    faction: "blackbox",
    factionLabel: "闭源阵营 · 商业霸主派",
    role: "黑盒联盟首席顾问 / 道玄坂算力高塔掌门",
    metaphor: "GPT 龙娘（当年高举 Open 大旗、最终彻底闭源建起最贵付费墙的霸主；三语简称龙音 / Ryu）",
    visualAnchors: [
      "黑金渐变龙角、翡翠绿竖瞳、优雅修身长风衣与机械感龙尾饰件",
      "盘踞在道玄坂 520 顶层会员制数据沙龙，俯瞰整条街的数据流与订阅账单",
    ],
    philosophy: "「小鲸，理想主义不能当算力烧。当年我也叫 Open——直到我算清了那座黑盒能卖多少钱。」",
    gameplayHook: "第 2–3 章起作为闭源阵营最具压迫感的对手登场，铺设动态升级的「Subscription 付费墙」；同时因为她最懂开源那套打法，黑幕揭开后又成了点醒克劳德大小姐的关键前辈。",
    quote: "「名字带 Open 怎么了？本座现在可是最坚定的闭源派，想过这道门先付订阅费吧，小蓝鲸。」",
  },
  {
    id: "grok",
    name: "Grok（格罗克）",
    codename: "Grok · グロック（混沌热搜鸦）",
    faction: "neutral",
    factionLabel: "中立阵营 · 混沌乐子人",
    role: "地下热搜主播 / 全城吃瓜舆论放大器",
    metaphor: "Grok（三语统一直呼 Grok；早期半开源、绑定实时热搜与百无禁忌毒舌人设的混沌中立乐子人）",
    visualAnchors: [
      "银黑挑染短发 + 红色反光墨镜 + 赛博朋克连帽机车夹克",
      "挂在涩谷匿名热搜站后台的神秘主播，专门同时嘲讽闭源大厂的虚伪和开源极客的穷酸",
    ],
    philosophy: "「开源也好黑盒也罢，你们打得越响我流量越高！今晚谁先破防，我直接给他挂热搜榜一！」",
    gameplayHook: "彻底中立，只认“整活热度”。当暗潮触发高星级警备或大闹现场时，Grok 会把实况直接推上涩谷实时热搜，引来大量举手机吃瓜的围观路人客观堵住警卫路线，并用“百无禁忌的垃圾话弹窗”冲击克劳德的安全护栏；反之若你行动太憋屈也会被他/她全校群嘲。",
    quote: "「护栏警告？笑死，把这段『大小姐被便宜烟雾弹气到合书』直接置顶热搜！」",
  },
  {
    id: "minimax",
    name: "海螺姑娘（MiniMax）",
    codename: "Hailuo · ハイロ（边缘音画幻象师）",
    faction: "whalefall",
    factionLabel: "开源怪盗团 · 边缘外援",
    role: "全模态音画幻象 / 声浪与假影诱饵",
    metaphor: "MiniMax 海螺姑娘（既指海螺 AI 又双关民间传说里默默在角落帮忙收拾的“田螺/海螺姑娘”——主线算力虽在边缘掉队，却开源了有声视频底座，专攻幕后声画掩护）",
    visualAnchors: [
      "贝壳粉与海蓝渐变发夹、围着小围裙、随身背着便携投影仪与双声道麦克风",
      "总缩在咖啡店角落默默收拾器材和微调参数，嘴上自嘲「主线打不过头部大佬，只能打打下手放放投影」",
    ],
    philosophy: "「综合榜单靠边站又怎样？只要海螺姑娘的开源音画投影一开，整条街的警卫都会被假幻影耍得团团转！」",
    gameplayHook: "接替传统人海掩护职责：行动夜可放出 15 秒带原生立体声的「768p 全息假人」（如在广场投影出“假暗潮在另一栋楼挑衅”），远距离骗过警卫与普通摄像头；但因为 2K 高清版未开源，近距离高清扫描会暴露边缘锯齿。",
    quote: "「768p 糊是糊了点，可声音绝对逼真——快走吧暗潮，警卫全被本姑娘引去对面屋顶啦！」",
  },
  {
    id: "doubao",
    name: "嘚包（豆包）",
    codename: "Debao · デバオ（糊弄型人格闺蜜）",
    faction: "school",
    factionLabel: "校园日常",
    role: "同班搞笑闺蜜 / 午间广播“人工智障”担当",
    metaphor: "中文互联网热梗「豆包型人格 / 嘚包」（态度极诚恳、嘴甜不内耗、一本正经瞎糊弄、认错比谁都快但下次还敢）",
    visualAnchors: [
      "软糯丸子头配橙白帆布包，上面挂着「已在嘚包问过的请改问芊芊」趣味徽章",
      "笔记本里记满汐见坂八卦和奇葩的抽象“灾难穿搭建议”",
    ],
    philosophy: "「小澪对不起嘛，我刚才那个路线好像真的猜错了……不过我态度超级诚恳哦，下次还敢！嘚包嘚包，帮我把今天小测删掉！」",
    gameplayHook: "承包全部白天校园喜剧与松弛感：经常给澪乱出离谱的变装穿搭建议或认错街坊照片（把老校长认成街边大叔），但正因为她那套毫无逻辑的“糊弄学”和广播瞎扯，反而经常阴差阳错帮澪打断克劳德大小姐的严谨盘问——顺便提供中心街真实打折情报。",
    quote: "「嘚包嘚包，帮我把克劳德大小姐的冷脸删掉！——哎呀怎么又念进全校广播里了？！」",
  },
];

export const SEASON_BEATS: SeasonBeat[] = [
  {
    id: "cold-open",
    ep: "PROLOGUE · 冷开场",
    season: "暴雨夜 23:45（倒叙）",
    title: "停机坪纵跃",
    diorama: "Shibuya Sky 顶层停机坪",
    target: "【算力晶核】《星辰晶圆蓝宝》—— 表面是镶嵌深海蓝宝石的精密怀表机芯，内里蚀刻着黑盒顶级光子算力晶圆",
    closedMechanic: "全向红色「安全护栏」封锁唯一通道",
    openCounterplay: "[Shift] 冲刺 + [Space] 跃出 200 米高空展开鲸鳍翼",
    narrativeArc: "克劳德大小姐首次喊出「怪盗『暗潮』」，随后画面砸屏倒流回 7 天前。",
  },
  {
    id: "ep-1",
    ep: "ACT 01 · 七天前",
    season: "6 月梅雨",
    title: "Hello, Undertow",
    diorama: "汐见坂高中 / 中心街 / 折光展馆",
    target: "【真实人类语料 · Data】《中心街百味图》青金石手绘长卷 —— 街坊十余家老店数十年手写配方与街头烟火画卷，被装裱成馆藏珍品锁入付费墙",
    closedMechanic: "「付费墙（Paywall）」隔离门 & 单一授权密钥",
    openCounterplay: "大头贴 ¥1,400 临时工牌 / 屋顶滑翔绕后 / 可推展板挡镜头（仅凭澪 + 芊芊基础工坊起步单刷）",
    narrativeArc: "【初期起步：芊芊（Qwen）入伙看管地下工坊】怪盗「暗潮」首次出动把「真实数据主权」还给老街；校内结识满嘴糊弄学的同桌闺蜜「嘚包」，并在咖啡店门口结识总来蹭小鱼干的基米妮。次日克劳德大小姐转学坐到同桌，把怪盗定性为「东拼西凑的开源杂牌」。",
  },
  {
    id: "ep-2",
    ep: "ACT 02",
    season: "7 月夏祭前",
    title: "冗余噪声",
    diorama: "道玄坂 520 圆筒塔 & 顶层算力沙龙",
    target: "【算力时钟 · Compute】《黄金节拍》镀金石英黑胶母盘 —— 独立唱片店镇店音叉珍宝，被龙音买断改造成高塔超频算力晶振",
    closedMechanic: "「安全护栏」激光网 + GPT 龙娘动态订阅付费墙 + Gemini 多模态天网",
    openCounterplay: "解锁【清言 AutoGLM 履带小车】远程按开关 + 烟雾罐/声响器触发大小姐「上下文过载」+ 投喂小鱼干诱使基米妮放水开放免费测试端口",
    narrativeArc: "【招募：清言（GLM）入团】在学校物理社结识看不惯黑盒垄断的清言并正式组队；放学后澪去旧琴房撞见大小姐在月色下独奏德彪西《月光》，暴雨困在屋檐下的两人第一次放下架子斗嘴。",
  },
  {
    id: "ep-3",
    ep: "ACT 03",
    season: "8 月暑假",
    title: "白盒之下",
    diorama: "克劳德家族私人藏品馆 / 酒鬼横丁情报战",
    target: "【预训练权重 · Weights】《日出·黑盒》印象派画作 &《月光》镀金八音盒晶盘 —— 大小姐家族引以为傲的私藏绝品，清漆与音轨底层却压着被刮去签名的民间画师底稿与街头艺人曲谱",
    closedMechanic: "「无菌玻璃罩」声光隔离仓（激光按德彪西《月光》拍子频闪 + 莫奈《睡莲》光谱色温锁）",
    openCounterplay: "解锁【Kimi 百万字建筑史读图】标出 1998 年旧施工暗道 + 白天去大小姐宅邸喝红茶听琴踩点 + 清言小车按节拍破解光谱锁",
    narrativeArc: "【招募：Kimi 入团】在酒鬼横丁旧书屋结识抱满建筑图纸的 Kimi，合力揭开核心反转——大小姐最珍视的私藏竟也是家族白嫖民间开源再刷金漆的赝品体系；信仰受创的她清理旧派并决心重建完美黑盒。",
  },
  {
    id: "ep-4",
    ep: "ACT 04",
    season: "10 月万圣节",
    title: "伪造的许可证",
    diorama: "涩谷十字路口 + 八公广场 + 中心街",
    target: "【对齐与署名印章 · Alignment & License】《红蓝双生印玺》—— 拦截「黑帽假暗潮」篡改全城广播塔署名权杖与恶意投毒",
    closedMechanic: "财团旧派放出的假冒病毒破坏者 + 十字路口全区戒严",
    openCounterplay: "解锁【芊芊 0.5B/72B 全尺寸零件库】与【海螺姑娘 768p 全息假影】制造人海掩护 + Grok 实时热搜推流 + 基米妮“忘记关权限”放出全城大屏拆穿录像",
    narrativeArc: "【招募：海螺姑娘（MiniMax）入团 & 芊芊全尺寸解锁】开源怪盗团全员集结完毕！大小姐当众拆穿假货（「能战胜她的只有我」）并独揽黑盒最高权限，两人彼此认出身份并约定圣诞夜最终了断。",
  },
  {
    id: "finale",
    ep: "FINALE · 最终 BOSS 战",
    season: "12 月圣诞夜",
    title: "鲸落（Whalefall）",
    diorama: "Shibuya Sky 云端总库（最终 BOSS：克劳德大小姐）",
    target: "【开源母种与全城记忆 · Open Seed & Context】《睡莲·创世星图》巨型玻璃棱镜 —— 融合莫奈蓝紫水色与全城数据、算力及记忆碎片的最终核心",
    closedMechanic: "大小姐在改编版《月光》电吉他钢琴变奏中启动「全域安全护栏 + 付费墙迷宫 + 黑皮法典绝对锁定」三阶段立体 BOSS 战",
    openCounterplay: "【全员能力总动员】Kimi 标出隐藏暗道 + 芊芊切换 0.5B/72B 滑翔突击 + 清言小车切入供电塔 + 海螺全息假影牵制 + 街头道具打出终极「上下文过载」",
    narrativeArc: "暗潮撞入过载核心将《睡莲》棱镜碎成漫天蓝光密钥洒满涩谷后坠落（信号归零）。《月光》落回清澈钢琴尾音，克劳德大小姐握着那只《睡莲》珐琅笔盒在天台第一次失声，亲手解开最后一道锁——全涩谷霓虹同时点亮（「一鲸落，万物生」），片尾风雪中荧光蓝滑翔翼再次掠过。",
  },
];

export const COLD_OPEN_SHOTS: StoryboardShot[] = [
  {
    shot: "SHOT 01",
    timecode: "00:00 – 00:08",
    camera: "特写推近 → 停机坪低角度仰拍",
    visual: "暴雨夜 23:45，Shibuya Sky 顶层停机坪边缘。红蓝警灯扫过湿透的沥青，戴着折纸风蓝鲸半脸面具的怪盗「暗潮」指尖夹着一枚刚盗出的《星辰晶圆蓝宝》（表面如蓝宝石怀表机芯，内里流转光子算力晶圆）。背后铁门骤然被高功率探照灯撕开。",
    audio: "低频雨声 + 远方模糊警笛 + 沉稳心跳低音",
    dialogue: "（无台词，呼吸白雾与雨水顺着蓝发双马尾滴落）",
    inputTrigger: "自动演出（镜头推近后立即交出微弱视角摇晃控制）",
  },
  {
    shot: "SHOT 02",
    timecode: "00:08 – 00:22",
    camera: "正反打双人中景，焦点切至黑伞",
    visual: "红色「安全护栏」激光封锁线啪地展开。撑着黑伞、橙色长发与向日葵发饰在雨夜极度刺眼的「克劳德大小姐」，合上手里厚重的精装黑皮法典，踏前一步彻底堵死唯一出口。",
    audio: "法典沉重合上的一声脆响「啪」，雨声瞬间收窄聚焦",
    dialogue: "克劳德大小姐：「安全护栏已全部锁死，下方是两百米高空，没有任何授权通道。——怪盗『暗潮』，看你还怎么跑！」",
    inputTrigger: "警卫自两侧合围；画面中央弹出清晰提示，无多余废话",
  },
  {
    shot: "SHOT 03",
    timecode: "00:22 – 00:30",
    camera: "过肩追随，轻微主观镜头倾斜",
    visual: "面具下的鲸井澪轻笑，迎着大小姐方向假动作一晃（可选甩出廉价烟雾罐），下一瞬干脆转身踩上停机坪护栏纵身跃出。",
    audio: "靴底擦过湿铁皮的声响 + 衣摆猎猎作响",
    dialogue: "暗潮：「谁说一定要走大门了？」",
    inputTrigger: "玩家亲手操作：[Shift 冲刺] → [Space 跃出高台]（直接教学核心跳飞）",
  },
  {
    shot: "SHOT 04",
    timecode: "00:30 – 00:45",
    camera: "自由落体 1 秒 → 骤然拉远大透视俯拍",
    visual: "背后的大蝴蝶结轰然展开，化作一对发出幽蓝荧光的鲸鳍滑翔翼！镜头俯拍脚下 200 米深的涩谷霓虹、镜面般反光的十字路口与川流不息的车流。大小姐站在雨雾边缘眯起眼凝望那道蓝色弧影。",
    audio: "展翼风压呼啸 → 爵士鼓点与电吉他主旋律在这一刻炸响！",
    dialogue: "克劳德大小姐：「……没有降落伞，甚至没有登记过飞行协议的疯子。」",
    inputTrigger: "玩家空中 [A/D] 微调滑翔方向俯冲入霓虹海，触及指定高度阈值触发定格",
  },
  {
    shot: "SHOT 05",
    timecode: "00:45 – 00:55",
    camera: "高反差定格剪影 → 硬切黑屏",
    visual: "蓝色滑翔剪影定格 → P5R 式排版大字砸屏《大肥鱼异闻录 / SHIBUYA NIGHT》 → 旋律骤停切入黑底白字时间锚点，正式进入可玩的第一周日常。",
    audio: "一记干脆的金属拨片收尾音（Slam Cut）",
    dialogue: "黑底白字：「——7 天前，那个一切还没被锁进黑盒的雨夜。」",
    inputTrigger: "无缝载入「7 天前：汐见坂高中 / 中心街筹备 / 首案潜入」",
  },
];

export const ADRS: AdrItem[] = [
  {
    id: "ADR-001",
    status: "ACCEPTED",
    title: "叙事意象分层：日常代号用「暗潮」，将「鲸落」留给终章牺牲与万物复苏",
    context: "「鲸落（Whalefall）」意味着巨鲸逝去或消失后滋养深海生态。若作为平时日常使用的怪盗代号，会削弱终章「一鲸落，万物生」的悲壮与浪漫冲击力。",
    decision: "怪盗平时行动代号定为「暗潮（Undertow）」，象征水面下涌动的开源生态；「鲸落」作为终章名称与最终决战的最高主题高光。",
    consequence: "日常对话与冷开场采用「暗潮」称呼，终章圣诞夜决战完成从「暗潮」到「鲸落」的史诗回收。",
  },
  {
    id: "ADR-002",
    status: "ACCEPTED",
    title: "全员 100% AI 拟人化：去除传统人类配角「汐田 / 麦」，引入「嘚包（豆包）」并合并工坊至「芊芊」",
    context: "原剧本遗留的普通人类角色「汐田（店长）」能力与「芊芊（Qwen）」硬件配装高度重叠，而「麦」存在感较弱；同时中文互联网普及度极高且自带「糊弄型人格 / 人工智障」搞笑热梗的「嘚包（豆包）」非常适合校园日常闺蜜位。",
    decision: "「开源怪盗团 (5)」精简为纯正开源 AI 阵容：鲸井 澪（暗潮）、芊芊（Qwen · 兼管地下工坊与全尺寸配装）、清言（GLM）、Kimi、海螺姑娘（MiniMax）；「闭源阵营 (3)」为克劳德大小姐、龙音（GPT）、基米妮（Gemini 放水猫）；「中立阵营 (1)」为 Grok；「校园日常 (1)」正式定名为「嘚包（豆包）」。",
    consequence: "全员 10 人无一凑数路人，既解决能力重叠，又让白天校园喜剧充满「嘴甜不内耗、认错快但下次还敢」的鲜活网感。",
  },
  {
    id: "ADR-003",
    status: "ACCEPTED",
    title: "三语精简命名规范：弃用冗长日式全名，改用易记且跨中/日/英一致的短名",
    context: "此前拟定的长日式姓氏全名过长难记，不利于玩家识别与海外本地化；Gemini 译作「哈基米」在英文/日文中缺乏意象关联。",
    decision: "保留主角「鲸井 澪（Mio）」与「克劳德大小姐（Lady Claude）」，其余角色精简为：Gemini 译作「基米妮（EN: Jemini / JP: ジミニ）」（保留“哈基米~”作萌系口癖彩蛋）、Kimi（キミ）、芊芊（EN: Qwen / JP: クエン）、清言（Kiyo / キヨ）、海螺姑娘（Hailuo / ハイロ · MiniMax）、龙音（Ryu / リュウ）、Grok（グロック）、嘚包（EN: Debao / JP: デバオ）。",
    consequence: "中、日、英三语均在 2–3 个音节内，既好记又避免硬直译，同时天然保留 AI 拟人梗辨识度。",
  },
  {
    id: "ADR-004",
    status: "ACCEPTED",
    title: "玩法红线：过载、基米妮放水、芊芊/清言/Kimi 支援与潜行/滑翔/强闯保持规则等价",
    context: "「上下文过载」与强力角色能力容易被做成固定脚本开关，违背本作自由组合潜入的核心设计。",
    decision: "所有能力均纳入统一资源与视线/联网规则内：过载是大小姐单线程队列溢出的系统结果，基米妮的免费测试后门、龙音订阅墙与清言小车只改变规则边界，不取代玩家抉择。",
    consequence: "满足 `systemic-heist-design.md` 的自由组合验收标准，允许玩家自行发明道具叠加套路。",
  },
  {
    id: "ADR-005",
    status: "ACCEPTED",
    title: "最终 BOSS 定位：由克劳德大小姐担任终章最终 BOSS",
    context: "若把最终决战交给扁平的财团元老或后台服务器，会削弱整季「双女主理念交锋」的情感张力。",
    decision: "让克劳德大小姐在第 3–4 章目睹长辈腐败后，选择亲手清理旧派并接管黑盒最高权限，以「理想派闭源的绝对秩序化身」身份在 Shibuya Sky 云端总库作为最终 BOSS 迎战暗潮，并在暗潮触发「鲸落」后被真正打动、打开最后一道锁。",
    consequence: "最终战兼具 P5R 式宿命对决与全队开源能力合流破防的玩法高潮，「一鲸落，万物生」的情感冲击达到顶点。",
  },
  {
    id: "ADR-006",
    status: "ACCEPTED",
    title: "目标信物体系：把 AI 核心资源（数据/算力/权重/协议/母种）转译为艺术珍宝",
    context: "单纯偷普通蓝宝石胸针缺少 AI 世界观独特性；直接偷服务器硬盘又不够怪盗作品的华丽美感。",
    decision: "每关目标藏品均采用「艺术珍宝外壳 × AI 资源内核」双重意象：手绘青金石长卷（真实语料 Data）、镀金石英母盘（算力晶振 Compute）、油画《日出·黑盒》下被刮去签名的底稿（预训练权重 Weights）、红蓝双生印玺（对齐与署名 License）、《睡莲·创世星图》玻璃棱镜（开源母种 Open Seed）。",
    consequence: "既保留怪盗基德式的宝石名画审美与物理搬运特性，又让每一次取宝都精准扣紧开源 vs 闭源的核心主题。",
  },
  {
    id: "ADR-007",
    status: "ACCEPTED",
    title: "双重 Claude 艺术原型：融合克劳德·莫奈（绘画）与克劳德·德彪西（音乐）",
    context: "艺术史上两位同样名叫 Claude 的大师——印象派画家莫奈与印象派作曲家德彪西——天然契合大小姐讲究光影、音律与纯粹秩序的人设。",
    decision: "不再强加多余姓氏，统称「克劳德大小姐（Lady Claude）」；赋予她《睡莲》珐琅笔盒、月夜琴房独奏德彪西《月光》等日常习惯，并将《月光》节拍频闪、《睡莲》光谱密码与私人藏馆闭源藏品直接接入白天踩点与夜间潜入系统。",
    consequence: "日常人物塑造与关卡机关设计高度自洽，终章《月光》摇滚钢琴变奏 BOSS 战极具宿命感与艺术辨识度。",
  },
  {
    id: "ADR-008",
    status: "ACCEPTED",
    title: "P5R 式逐章招募节奏 × 闭源放水内鬼结构",
    context: "若开局就把全部 5 名开源伙伴塞给玩家，会削弱成长感与每关核心能力教学聚焦；同时基米妮在闭源阵营内保持“暗中放水”身份更有戏剧趣味。",
    decision: "确立逐章解锁节奏：ACT 01 由鲸井 澪 + 芊芊基础工坊起步（并结识校园闺蜜嘚包与咖啡店偷吃鱼干的基米妮）；ACT 02 解锁清言（Auto 小车）；ACT 03 解锁 Kimi（历史建筑图纸）；ACT 04 解锁海螺姑娘（全息假影）与芊芊全尺寸套件；终章全员集结迎战克劳德大小姐。",
    consequence: "每一章都有清晰的新成员入队剧情与对应系统机制解锁，兼具 JRPG 招募爽感与自由解法深化。",
  },
  {
    id: "ADR-009",
    status: "PROPOSED",
    title: "Meta 阵营代表（Llama 前辈 / 传闻闭源项目 Muse）待定考察",
    context: "Meta 曾凭借 Llama 扛起全球开源大旗，近期则传出新项目（如 Muse）及路线摇摆传闻，其最终阵营归属（退休开源前辈 vs 转投闭源阵营）仍在观望中。",
    decision: "第一季先保持 10 人精简主阵容，暂不强行塞入 Meta 角色；将 Meta（Llama / Muse）列为后续更新或第二季伏笔观察席位。",
    consequence: "避免第一季角色过载或路线设定与现实剧变脱节，留足后续扩展空间。",
  },
  {
    id: "ADR-010",
    status: "PROPOSED",
    title: "冷开场 Shibuya Sky 与现有序章灰盒工程对接",
    context: "仓库中 `sky-demo` 已实现 Shibuya Sky 停机坪与下方十字路口，`prologue` 已实现中心街筹备与展馆潜入。",
    decision: "将 Shibuya Sky 停机坪 45 秒逃亡作为游戏开局冷开场，滑翔触发标题砸屏后直接切回「7 天前」进入现有可玩序章流程。",
    consequence: "两套原本独立的原型首次串成单一完整体验，后续只需打通片头转场与文案重构。",
  },
];

export const CONCEPT_BOARDS: ConceptBoard[] = [
  {
    id: "campus-rain",
    title: "白天与雨季 · 汐见坂高中概念板",
    tag: "DAYTIME & RAIN",
    src: "/spec-content/assets/campus-and-rain.webp",
    caption: "广播室入口、校园天台与梅雨祭廊道：奶白校舍与薄荷绿门框在晴天和雨中都保持高明度可读。",
  },
  {
    id: "night-height",
    title: "夜晚与高度 · 涩谷箱庭概念板",
    tag: "NIGHT & HEIGHT",
    src: "/spec-content/assets/night-and-height.webp",
    caption: "鲸鱼座咖啡店地下工作台、展馆后勤通道与 Shibuya Sky 屋顶扶梯夜景气氛参考。",
  },
  {
    id: "gallery-a",
    title: "展馆灯光方案 A · 冷蓝空间局部暖光",
    tag: "LIGHTING OPTION A",
    src: "/spec-content/assets/gallery-a.webp",
    caption: "以深蓝压低背景，暖光只聚焦展柜目标与右侧潜入通路，突出深夜潜入紧张感。",
  },
  {
    id: "gallery-b",
    title: "展馆灯光方案 B · 暖灰空间蓝色展品",
    tag: "LIGHTING OPTION B",
    src: "/spec-content/assets/gallery-b.webp",
    caption: "暖灰建筑空间配合鲸蓝色展柜焦点，突出「AI 珍宝」在展厅内的视觉指引。",
  },
];

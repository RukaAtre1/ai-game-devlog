// 看板娘「大肥鱼」：本站原创的鲸鱼怪盗见习生。纯 SVG 手绘，不使用任何第三方形象或图片。
// pose 控制表情和动作：idle 平常 / wave 打招呼 / cheer 开心 / think 思考 / sleep 睡觉 / oops 慌张

export type MascotPose = "idle" | "wave" | "cheer" | "think" | "sleep" | "oops";

type Props = {
  pose?: MascotPose;
  size?: number;
  className?: string;
  title?: string;
};

const NAVY = "#24306e";
const HAIR = "#2f3f97";
const HAIR_DARK = "#1d2766";
const SKIN = "#fff1ea";
const LINE = "#1a1f45";
const GOLD = "#f2b84b";
const RED = "#d9503c";

function Eyes({ pose }: { pose: MascotPose }) {
  if (pose === "cheer") {
    return (
      <g stroke={LINE} strokeWidth="3.2" fill="none" strokeLinecap="round">
        <path d="M74 103 Q82 93 90 103" />
        <path d="M110 103 Q118 93 126 103" />
      </g>
    );
  }
  if (pose === "sleep") {
    return (
      <g stroke={LINE} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M74 101 Q82 108 90 101" />
        <path d="M110 101 Q118 108 126 101" />
      </g>
    );
  }
  const open = (cx: number, wink = false) =>
    wink ? (
      <path key={cx} d={`M${cx - 8} 102 Q${cx} 94 ${cx + 8} 102`} stroke={LINE} strokeWidth="3.2" fill="none" strokeLinecap="round" />
    ) : (
      <g key={cx}>
        <ellipse cx={cx} cy={101} rx={pose === "oops" ? 7.5 : 8.5} ry={pose === "oops" ? 8.5 : 11} fill="url(#fy-eye)" stroke={LINE} strokeWidth="2" />
        <ellipse cx={cx} cy={pose === "think" ? 97 : 103} rx="3.6" ry="4.6" fill={LINE} />
        <circle cx={cx - 3} cy={96} r="3" fill="#fff" />
        <circle cx={cx + 3} cy={107} r="1.6" fill="#fff" opacity=".85" />
      </g>
    );
  return (
    <g>
      {open(82)}
      {open(118, pose === "wave")}
      {/* 眉毛 */}
      <g stroke={HAIR_DARK} strokeWidth="2.2" strokeLinecap="round" fill="none">
        {pose === "oops" ? (
          <>
            <path d="M74 86 L88 90" />
            <path d="M126 86 L112 90" />
          </>
        ) : pose === "think" ? (
          <>
            <path d="M75 87 Q82 84 89 87" />
            <path d="M111 85 Q118 89 125 86" />
          </>
        ) : null}
      </g>
    </g>
  );
}

function Mouth({ pose }: { pose: MascotPose }) {
  switch (pose) {
    case "cheer":
      return <path d="M92 115 Q100 127 108 115 Z" fill={RED} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />;
    case "wave":
      return <path d="M94 116 Q100 122 106 116" stroke={LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />;
    case "think":
      return <path d="M96 119 L105 117" stroke={LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />;
    case "sleep":
      return <ellipse cx="100" cy="118" rx="3" ry="2.4" fill={RED} opacity=".8" />;
    case "oops":
      return <ellipse cx="100" cy="119" rx="4.5" ry="5.5" fill={RED} stroke={LINE} strokeWidth="2" />;
    default:
      return <path d="M96 117 Q100 120 104 117" stroke={LINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />;
  }
}

function Arms({ pose }: { pose: MascotPose }) {
  const sleeve = (d: string, key: string) => <path key={key} d={d} fill={NAVY} stroke={LINE} strokeWidth="2.2" strokeLinejoin="round" />;
  const hand = (cx: number, cy: number, key: string) => <circle key={key} cx={cx} cy={cy} r="6" fill={SKIN} stroke={LINE} strokeWidth="2" />;
  const left = sleeve("M76 146 Q64 160 60 176 L70 180 Q74 166 84 154 Z", "ls");
  const leftHand = hand(64, 181, "lh");
  if (pose === "wave") {
    return (
      <g>
        {left}
        {leftHand}
        <g className="fy-wave">
          {sleeve("M124 148 Q138 140 146 124 L137 118 Q130 132 118 140 Z", "rs")}
          {hand(143, 117, "rh")}
        </g>
      </g>
    );
  }
  if (pose === "cheer") {
    return (
      <g>
        {sleeve("M78 148 Q62 140 54 124 L63 118 Q70 132 84 140 Z", "ls")}
        {hand(57, 117, "lh")}
        {sleeve("M122 148 Q138 140 146 124 L137 118 Q130 132 116 140 Z", "rs")}
        {hand(143, 117, "rh")}
      </g>
    );
  }
  if (pose === "think") {
    return (
      <g>
        {left}
        {leftHand}
        {sleeve("M124 148 Q132 140 124 130 L116 134 Q120 140 116 146 Z", "rs")}
        {hand(115, 128, "rh")}
      </g>
    );
  }
  if (pose === "oops") {
    return (
      <g>
        {sleeve("M78 148 Q64 136 66 120 L76 120 Q76 134 84 142 Z", "ls")}
        {hand(70, 116, "lh")}
        {sleeve("M122 148 Q136 136 134 120 L124 120 Q124 134 116 142 Z", "rs")}
        {hand(130, 116, "rh")}
      </g>
    );
  }
  return (
    <g>
      {left}
      {leftHand}
      {sleeve("M124 146 Q136 160 140 176 L130 180 Q126 166 116 154 Z", "rs")}
      {hand(136, 181, "rh")}
    </g>
  );
}

function Extras({ pose }: { pose: MascotPose }) {
  if (pose === "sleep") {
    return (
      <g fill={HAIR} fontFamily="system-ui, sans-serif" fontWeight="700" className="fy-zzz">
        <text x="150" y="58" fontSize="18">Z</text>
        <text x="166" y="40" fontSize="13">z</text>
        <text x="176" y="26" fontSize="10">z</text>
      </g>
    );
  }
  if (pose === "oops") {
    return (
      <g>
        <path d="M150 66 Q156 76 150 82 Q144 76 150 66 Z" fill="#8fd0ff" stroke={LINE} strokeWidth="1.6" />
        <path d="M44 70 l-8 -8 M40 80 l-11 -2 M48 62 l-2 -11" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    );
  }
  if (pose === "think") {
    return (
      <g fill={HAIR} opacity=".85">
        <circle cx="150" cy="62" r="3" />
        <circle cx="160" cy="48" r="4.5" />
        <text x="164" y="34" fontSize="22" fontWeight="800" fontFamily="system-ui, sans-serif">?</text>
      </g>
    );
  }
  if (pose === "cheer") {
    return (
      <g fill={GOLD} stroke={LINE} strokeWidth="1.4" strokeLinejoin="round">
        <path d="M38 64 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" />
        <path d="M162 56 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 z" />
      </g>
    );
  }
  return null;
}

export default function Mascot({ pose = "idle", size = 200, className, title = "看板娘 大肥鱼" }: Props) {
  return (
    <svg
      viewBox="0 0 200 220"
      width={size}
      height={(size * 220) / 200}
      className={["mascot", `mascot-${pose}`, className].filter(Boolean).join(" ")}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="fy-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={HAIR} />
          <stop offset="1" stopColor="#4f86e0" />
        </linearGradient>
        <linearGradient id="fy-eye" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b4fb8" />
          <stop offset="1" stopColor="#7fc3ff" />
        </linearGradient>
        <linearGradient id="fy-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b5fc4" />
          <stop offset="1" stopColor="#7fc3ff" />
        </linearGradient>
      </defs>

      <g className="fy-body">
        {/* 鲸鱼尾巴 */}
        <path
          className="fy-tail"
          d="M120 192 C142 194 156 186 162 170 Q152 162 156 152 Q166 160 174 158 Q172 150 180 142 Q186 156 180 168 Q178 180 168 186 C158 200 138 206 120 204 Z"
          fill="url(#fy-tail)"
          stroke={LINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* 后面的长发 */}
        <path
          d="M48 96 C40 44 160 44 152 96 C156 126 164 150 160 172 Q150 168 148 178 Q138 168 132 176 L68 176 Q62 168 52 178 Q50 168 40 172 C36 150 44 126 48 96 Z"
          fill="url(#fy-hair)"
          stroke={LINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* 怪盗披风 */}
        <path d="M76 142 L52 198 Q64 194 70 202 L84 150 Z" fill={RED} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M124 142 L148 198 Q136 194 130 202 L116 150 Z" fill={RED} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />

        {/* 腿和鞋 */}
        <rect x="88" y="192" width="9" height="16" rx="3" fill="#fff" stroke={LINE} strokeWidth="2" />
        <rect x="103" y="192" width="9" height="16" rx="3" fill="#fff" stroke={LINE} strokeWidth="2" />
        <ellipse cx="92" cy="210" rx="8" ry="5" fill={NAVY} stroke={LINE} strokeWidth="2" />
        <ellipse cx="108" cy="210" rx="8" ry="5" fill={NAVY} stroke={LINE} strokeWidth="2" />

        {/* 裙子 */}
        <path d="M78 140 Q100 132 122 140 L136 192 Q100 202 64 192 Z" fill={NAVY} stroke={LINE} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M66 186 Q100 198 134 186 L136 192 Q100 202 64 192 Z" fill="#fff" stroke={LINE} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M70 182 Q100 192 130 182" stroke={GOLD} strokeWidth="2" fill="none" />
        {/* 领子 + 菱形胸针 */}
        <path d="M86 138 L100 150 L114 138 L108 136 L100 142 L92 136 Z" fill="#fff" stroke={LINE} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M100 146 L106 154 L100 162 L94 154 Z" fill={GOLD} stroke={LINE} strokeWidth="1.8" strokeLinejoin="round" />

        <Arms pose={pose} />

        {/* 鲸鳍耳朵 */}
        <path d="M58 98 Q34 88 22 104 Q36 102 40 110 Q48 104 58 108 Z" fill={HAIR} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 110 Q48 104 58 108" fill="none" stroke="#dfeaff" strokeWidth="3" strokeLinecap="round" />
        <path d="M142 98 Q166 88 178 104 Q164 102 160 110 Q152 104 142 108 Z" fill={HAIR} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M160 110 Q152 104 142 108" fill="none" stroke="#dfeaff" strokeWidth="3" strokeLinecap="round" />

        {/* 脸 */}
        <ellipse cx="100" cy="96" rx="44" ry="40" fill={SKIN} stroke={LINE} strokeWidth="2.2" />
        <ellipse cx="70" cy="113" rx="7" ry="4" fill="#ff9aa5" opacity=".5" />
        <ellipse cx="130" cy="113" rx="7" ry="4" fill="#ff9aa5" opacity=".5" />
        <Eyes pose={pose} />
        <Mouth pose={pose} />

        {/* 刘海 */}
        <path
          d="M54 98 C48 58 74 44 100 44 C126 44 152 58 146 98 Q140 84 136 78 Q134 92 126 96 Q126 80 118 70 Q114 86 104 90 Q106 76 100 66 Q94 80 82 88 Q86 76 82 68 Q74 84 66 88 Q66 80 64 76 Q58 86 54 98 Z"
          fill={HAIR}
          stroke={LINE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M80 56 Q92 50 102 52" stroke="#6f8fe8" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" />

        {/* 呆毛 */}
        <path d="M100 46 C94 26 116 18 120 32 C114 26 104 30 106 46" fill={HAIR} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />

        {/* 推到头上的怪盗眼罩 */}
        <g transform="rotate(-14 76 60)">
          <path d="M58 56 Q66 50 75 56 Q84 50 92 56 Q92 66 84 66 Q78 66 75 61 Q72 66 66 66 Q58 66 58 56 Z" fill="#14172e" stroke={LINE} strokeWidth="1.6" />
          <ellipse cx="66" cy="59" rx="3.6" ry="2.6" fill="#3a4168" />
          <ellipse cx="84" cy="59" rx="3.6" ry="2.6" fill="#3a4168" />
        </g>

        {/* 喷水发夹 */}
        <g transform="translate(130 56)" stroke={LINE} strokeWidth="1.5" strokeLinejoin="round">
          <path d="M0 10 Q-2 2 -8 -2 Q-2 0 0 4 Q2 0 8 -2 Q2 2 0 10 Z" fill="#8fd0ff" />
          <path d="M0 4 Q0 -4 0 -8" stroke="#8fd0ff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="12" r="3.5" fill={GOLD} />
        </g>
      </g>

      <Extras pose={pose} />
    </svg>
  );
}

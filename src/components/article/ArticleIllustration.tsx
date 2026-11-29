/**
 * ArticleIllustration.tsx — 記事の見出しブロックに置く、いしずえオリジナルのイラスト(2026-11-29 デザイン案)
 * 記事ごとに、URL から決まる1点を出す(同じ記事ではいつも同じ絵)。装飾なので読み上げからは外す。
 * 色はいしずえのもの:緑 #8FAF9F / 濃茶 #2C1F14 / 砂色 #E8DCC8
 */

const SAGE = "#8FAF9F";
const SAGE_L = "#CFE0D6";
const SAND = "#E8DCC8";
const SAND_D = "#D6C3A5";
const INK = "#2C1F14";
const BG = "#FAFCFA";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** 積み石と芽(いしずえ=礎) */
function Stones() {
  return (
    <>
      <circle cx="150" cy="58" r="22" fill={SAND} />
      <path d="M52 132 Q100 124 168 132" stroke={INK} strokeOpacity=".25" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="108" cy="118" rx="40" ry="14" fill={SAND_D} />
      <ellipse cx="104" cy="96" rx="30" ry="12" fill={SAGE_L} />
      <ellipse cx="108" cy="78" rx="20" ry="9" fill={SAND} />
      <path d="M108 69 C108 58 108 52 108 46" stroke={SAGE} strokeWidth="3" strokeLinecap="round" />
      <path d="M108 54 C98 50 92 42 94 34 C104 36 109 44 108 54Z" fill={SAGE} />
      <path d="M108 50 C116 44 124 42 130 46 C125 54 116 55 108 50Z" fill={SAGE} fillOpacity=".75" />
    </>
  );
}

/** 湯気の立つカップと小さな鉢植え(ひと息つく) */
function Cup() {
  return (
    <>
      <circle cx="60" cy="60" r="20" fill={SAND} />
      <path d="M48 132 L176 132" stroke={INK} strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
      <path d="M70 92 H122 V112 C122 124 112 132 100 132 H92 C80 132 70 124 70 112 Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M122 98 C134 98 136 116 122 116" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M86 84 C80 76 92 70 86 60" stroke={SAGE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M102 84 C96 74 108 68 102 56" stroke={SAGE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="140" y="112" width="24" height="20" rx="3" fill={SAND_D} />
      <path d="M152 112 C152 100 152 96 152 92" stroke={SAGE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M152 100 C142 98 138 90 140 84 C148 86 152 92 152 100Z" fill={SAGE} />
      <path d="M152 96 C160 92 166 92 170 96 C166 102 158 102 152 96Z" fill={SAGE} fillOpacity=".75" />
    </>
  );
}

/** ひらいたノートとペン(整理する) */
function Notebook() {
  return (
    <>
      <circle cx="156" cy="54" r="18" fill={SAGE_L} />
      <path d="M40 134 L184 134" stroke={INK} strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 70 L104 78 L104 128 L56 120 Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M152 70 L104 78 L104 128 L152 120 Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M66 88 L94 92 M66 98 L94 102 M66 108 L86 111" stroke={SAGE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M114 92 L140 88 M114 102 L134 99" stroke={SAND_D} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M118 116 L160 60" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M118 116 L116 122 L122 118 Z" fill={INK} />
    </>
  );
}

/** 向かい合う2つの椅子と小さな机(話す場所) */
function Chairs() {
  return (
    <>
      <circle cx="112" cy="52" r="22" fill={SAND} />
      <path d="M36 134 L188 134" stroke={INK} strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
      {/* 左の椅子 */}
      <path d="M46 78 C46 72 50 70 56 70 H60 C64 70 66 74 66 80 V104 H46 Z" fill={SAGE_L} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M44 104 H82 V112 H44 Z" fill={SAGE} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 112 V132 M78 112 V132" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {/* 右の椅子 */}
      <path d="M178 78 C178 72 174 70 168 70 H164 C160 70 158 74 158 80 V104 H178 Z" fill={SAND} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M180 104 H142 V112 H180 Z" fill={SAND_D} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M174 112 V132 M146 112 V132" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {/* 机と小さな葉 */}
      <path d="M98 110 H126 M112 110 V132" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M112 110 C112 100 112 96 112 92" stroke={SAGE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M112 100 C104 98 100 92 102 86 C110 88 113 94 112 100Z" fill={SAGE} />
    </>
  );
}

const SCENES = [Stones, Cup, Notebook, Chairs];

export default function ArticleIllustration({ seed, className = "" }: { seed: string; className?: string }) {
  const Scene = SCENES[hash(seed) % SCENES.length];
  return (
    <svg viewBox="0 0 224 160" className={className} aria-hidden="true" focusable="false">
      <rect x="8" y="8" width="208" height="144" rx="40" fill={BG} />
      <Scene />
    </svg>
  );
}

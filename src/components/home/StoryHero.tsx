/**
 * StoryHero.tsx — 最初の画面(場面の切り替え+受付状況カード) 2026-12
 * - 場面の文は松本さんの指定(2026-12-08)。長い場面は、絵はそのままで吹き出しの文だけ順に切り替える
 * - 場面の文はすべてHTMLに残す(検索・読み上げのため)。見た目だけ1枚ずつ切り替える
 * - 動きを減らす設定の端末では、自動で切り替えない(前へ・次へで見る)
 * - 受付状況は ACCEPTING_NEW_CLIENTS(accepting)で表示を切り替える
 * - スクロール後のナビ(sticky)は HeroSection と同じ動き(試作のため複製。採用時に共通化する)
 */
import { useEffect, useRef, useState, type RefObject, type CSSProperties } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, MessageCircle, ClipboardList, Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LINE_SUBTEXT, PAUSED_LINE_URL } from "../../data/siteStatus";

declare function gtag(...args: unknown[]): void;
const track = (name: string) => { try { gtag("event", name); } catch (_) { /* noop */ } };

const SERIF = "'Noto Serif JP', Georgia, serif";
const SAGE = "#8FAF9F";

// 絵は伊藤さん作(2026-12)。img=絵、pos=絵のどこを見せるか(object-position)、voice=吹き出しの話し手
type Voice = "dog" | "owl" | "narr";
// 1枚の絵(場面)に、吹き出し(文)を1つ以上のせる。文が長い場面は、絵はそのままで文だけ順に切り替える
// posLg:PC(1280px以上)で絵の枠が縦長に近くなるときに見せる位置。なければ pos と同じ
type Scene = { lines: string[]; tone: string; img: string; pos: string; posLg?: string; voice: Voice; alt: string };

// 文面は松本さんの指定(2026-12-08)。吹き出し1つは2〜3行に収まる長さで区切る
// 「|」は改行してよい位置(文節の切れ目)。表示では <wbr> に置き換え、それ以外の位置では改行しない(単語の途中で折り返さないため)。読み上げ・HTMLの文には「|」を残さない
const SCENES: Scene[] = [
  { lines: ["仕事が|終わっても、|利用者のことが|頭から|離れない。"], tone: "#EEF1EC", img: "/home-story/scene-1.webp", pos: "50% 55%", voice: "dog", alt: "夜、自宅のソファに座る犬のキャラクター。頭の上には、仕事で関わる利用者の姿が浮かんでいる" },
  { lines: ["以前は|感じていた|仕事の|やりがいが、|少しずつ|薄れてきた。"], tone: "#F1EEEA", img: "/home-story/scene-2.webp", pos: "50% 55%", voice: "dog", alt: "介護や看護の道具が並ぶ机の前で、うつむいて座る犬のキャラクター" },
  { lines: ["同僚には|弱みを|見せられない。|家族に|話しても、|なかなか|伝わらない。"], tone: "#ECEEF1", img: "/home-story/scene-3.webp", pos: "50% 55%", posLg: "75% 50%", voice: "dog", alt: "楽しそうに話す同僚たちから少し離れて、ひとりで立つ犬のキャラクター" },
  { lines: ["休んでいても、|「休んでいて|いいのだろうか」|という|気持ちが|消えない。"], tone: "#EDEBF0", img: "/home-story/scene-4.webp", pos: "50% 55%", voice: "dog", alt: "休みの日、お茶を手にソファに座るが、浮かない顔の犬のキャラクター" },
  { lines: ["それは、|あなたが|弱いから|ではありません。", "支援職という|仕事には、|知らず知らずの|うちに|消耗を|重ねてしまう|構造が|あります。"], tone: "#F3EFE6", img: "/home-story/scene-5.webp", pos: "50% 55%", posLg: "62% 50%", voice: "narr", alt: "フクロウの相談相手と向かい合って座る犬のキャラクター" },
  { lines: ["役割を|引き受けすぎて|いないか。|責任を|一人で|抱え込んで|いないか。", "同じことを|考え続けて|いないか。|仕事と|自分の|生活との|境界が|曖昧に|なって|いないか。", "こうした|負荷の|背景を|一緒に|言葉に|しながら、|何が|消耗に|つながって|いるのかを|整理して|いきます。"], tone: "#EAF0EC", img: "/home-story/scene-6.webp", pos: "50% 42%", voice: "owl", alt: "フクロウの相談相手と一緒に、絡まった毛糸をほどいて並べ直す犬のキャラクター" },
  { lines: ["目指すのは、|もっと|強くなる|ことでは|ありません。|今ある|消耗を|少しずつ|減らしていく|こと。", "「なぜ、|こんなに|疲れてしまうのか」を、|一緒に|整理して|いきます。"], tone: "#EEF1EC", img: "/home-story/scene-7.webp", pos: "50% 60%", voice: "narr", alt: "明るい小道を、フクロウと並んで歩く犬のキャラクター" },
];

const plain = (s: string) => s.split("|").join("");
function Phrased({ text }: { text: string }) {
  const parts = text.split("|");
  return <>{parts.map((p, i) => <span key={i}>{p}{i < parts.length - 1 && <wbr />}</span>)}</>;
}

// 再生の単位(吹き出し1つ)。表示時間は文の長さに合わせる(短い文は4.5秒、長い文はそれ以上)
type Beat = { scene: number; text: string; voice: Voice; ms: number };
const BEATS: Beat[] = SCENES.flatMap((s, si) => s.lines.map((text) => ({ scene: si, text, voice: s.voice, ms: Math.max(4500, 2500 + plain(text).length * 110) })));

function usePrefersReducedMotion() {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setV(q.matches);
    const on = () => setV(q.matches);
    q.addEventListener?.("change", on);
    return () => q.removeEventListener?.("change", on);
  }, []);
  return v;
}

function SceneCarousel() {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false); // 指を置いている・フォーカスがあるあいだは止める
  const running = playing && !reduced && !hold;

  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % BEATS.length), BEATS[idx].ms);
    return () => window.clearTimeout(t);
  }, [running, idx]);
  useEffect(() => {
    const vis = () => setHold(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const go = (d: number) => { setIdx((i) => (i + d + BEATS.length) % BEATS.length); };
  const cur = BEATS[idx];

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-stone-200/70 shadow-sm xl:h-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="支援職の消耗と、ここで整理すること"
      // キーボードで中に入ったとき(:focus-visible)だけ止める。指で押したボタンにフォーカスが残っても止めない
      onFocus={(e) => { if ((e.target as HTMLElement).matches?.(":focus-visible")) setHold(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false); }}
    >
      <ol className="relative h-[250px] [@media(max-width:767px)_and_(max-height:620px)]:h-[200px] md:h-[420px] xl:h-full xl:min-h-[420px] m-0 p-0 list-none" aria-live={running ? "off" : "polite"}>
        {/* 絵:場面ごとに1枚。同じ場面の文が続くあいだは、絵は切り替えない */}
        {SCENES.map((s, i) => (
          <li
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${SCENES.length}`}
            aria-hidden={i !== cur.scene}
            className={`absolute inset-0 ${reduced ? "" : "transition-opacity duration-700"} ${i === cur.scene ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            style={{ background: s.tone }}
          >
            <img src={s.img} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="absolute inset-0 w-full h-full object-cover [object-position:var(--pos)] xl:[object-position:var(--pos-lg)]" style={{ ["--pos" as string]: s.pos, ["--pos-lg" as string]: s.posLg ?? s.pos } as CSSProperties} />
            {/* 文はすべてHTMLに残す(検索・読み上げ用)。見た目は下の吹き出しで1つずつ出す */}
            <p className="sr-only">{s.lines.map(plain).join("")}</p>
          </li>
        ))}
      </ol>
      {/* 吹き出し:1〜4は本人(犬)の心の声、6は相談相手(フクロウ)、5・7はナレーション(しっぽなし) */}
      <div aria-hidden="true">
        {BEATS.map((bt, i) => (
          <div key={i} className={`absolute top-3 left-3 xl:top-5 xl:left-5 max-w-[80%] md:max-w-[62%] ${reduced ? "" : "transition-opacity duration-500"} ${i === idx ? "opacity-100" : "opacity-0"}`}>
            <div className={`relative rounded-2xl px-3.5 py-2.5 shadow-sm border ${bt.voice === "narr" ? "bg-[#FBFAF8]/95 border-stone-200" : "bg-white/95 border-stone-200"}`}>
              <p className="text-stone-800 text-[15px] [@media(max-width:767px)_and_(max-height:620px)]:text-[14px] md:text-lg leading-[1.65] tracking-wide [word-break:keep-all] [overflow-wrap:anywhere]" style={{ fontFamily: SERIF }}><Phrased text={bt.text} /></p>
              {bt.voice !== "narr" && (
                <span aria-hidden="true" className={`absolute -bottom-[7px] ${bt.voice === "owl" ? "right-8" : "left-10"} w-3.5 h-3.5 rotate-45 bg-white border-r border-b border-stone-200`} />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 進み具合と操作 */}
      <div className="absolute inset-x-0 bottom-0 px-3 pb-3 pt-2 flex items-center gap-2">
        <button type="button" onClick={() => go(-1)} aria-label="前の場面" className="w-9 h-9 grid place-items-center rounded-full bg-white/85 border border-stone-200 text-stone-600"><ChevronLeft className="w-4 h-4" /></button>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={!playing}
          aria-label={playing && !reduced ? "自動の切り替えを止める" : "自動で切り替える"}
          disabled={reduced}
          className="w-9 h-9 grid place-items-center rounded-full bg-white/85 border border-stone-200 text-stone-600 disabled:opacity-40"
        >
          {playing && !reduced ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button type="button" onClick={() => go(1)} aria-label="次の場面" className="w-9 h-9 grid place-items-center rounded-full bg-white/85 border border-stone-200 text-stone-600"><ChevronRight className="w-4 h-4" /></button>
        <div className="flex-1 flex items-center gap-1 px-1" aria-hidden="true">
          {BEATS.map((_, i) => (
            <span key={i} className="h-1 flex-1 rounded-full bg-stone-300/60 overflow-hidden">
              <span
                key={`${i}-${idx}-${running}`}
                className="block h-full rounded-full"
                style={{
                  background: SAGE,
                  width: i < idx ? "100%" : i === idx ? (running ? undefined : "100%") : "0%",
                  animation: i === idx && running ? `ishStoryBar ${BEATS[i].ms}ms linear forwards` : undefined,
                }}
              />
            </span>
          ))}
        </div>
        <span className="text-[11px] text-stone-500 tabular-nums w-9 text-right">{idx + 1}/{BEATS.length}</span>
      </div>
      <style>{`@keyframes ishStoryBar{from{width:0}to{width:100%}}`}</style>
    </div>
  );
}

function StatusCard({ accepting, ctaRef }: { accepting: boolean; ctaRef: RefObject<HTMLDivElement> }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white/90 backdrop-blur-sm p-4 [@media(max-width:767px)_and_(max-height:620px)]:p-3 [@media(max-width:767px)_and_(max-height:620px)]:space-y-2 md:p-5 space-y-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full" style={{ background: accepting ? "#06C755" : "#A8A29E" }} aria-hidden="true" />
        <span className="text-[11px] text-stone-500 tracking-wide">新規のご相談</span>
        <span className="text-sm font-medium text-stone-800">{accepting ? "受付中" : "一時休止中"}</span>
      </div>
      {accepting ? (
        <div ref={ctaRef} className="space-y-2.5 [@media(max-width:767px)_and_(max-height:620px)]:space-y-2">
          <p className="text-stone-500 text-xs leading-[1.8]">初回メール相談は無料です。まとまっていなくても大丈夫です。</p>
          <a href="#contact" className="group flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#2C1F14] text-stone-50 text-sm font-medium rounded-full">
            まず、話してみる（初回メール無料）
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="text-stone-400 text-[11px] text-center">勧誘なし ／ うまく言葉にできなくても大丈夫</p>
        </div>
      ) : (
        <div ref={ctaRef} className="space-y-2.5 [@media(max-width:767px)_and_(max-height:620px)]:space-y-2">
          <p className="text-stone-500 text-xs leading-[1.8]">再開のご案内は、LINEで先行してお届けします。</p>
          <div className="grid grid-cols-1 gap-2">
            <a
              href={PAUSED_LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("hero_line_click")}
              className="flex items-center justify-center gap-2 w-full px-6 py-3.5 xl:py-3 text-white text-sm font-bold rounded-full"
              style={{ background: "#06C755" }}
            >
              <MessageCircle className="w-4 h-4" />
              LINEで再開通知を受け取る
            </a>
            <Link to="/articles?tab=tools" className="flex items-center justify-center gap-2 w-full px-6 py-3 border border-stone-300 text-stone-700 text-sm rounded-full">
              <ClipboardList className="w-4 h-4" />
              いまの状態をチェックする（無料）
            </Link>
          </div>
          <p className="text-stone-400 text-[11px] xl:text-[12px] leading-[1.7]">{LINE_SUBTEXT.split(" ／ ").map((s, i) => <span key={i}>{i > 0 && " ／ "}<span className="inline-block">{s}</span></span>)}</p>
          <p className="text-stone-500 text-[11px] xl:text-[12px] leading-[1.7] border-t border-stone-100 pt-2 xl:border-t-0 xl:pt-0 xl:!mt-1 [word-break:keep-all]">
            眠れない、<wbr />食べられないなど<wbr />体調に影響が<wbr />出ているときは、<wbr />医療機関に<wbr />相談してください。
          </p>
        </div>
      )}
    </div>
  );
}

function StickyNav({ accepting, show }: { accepting: boolean; show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          // 後ろの見出しが透けて文字が重なって見えないよう、背景は不透明にし、透明度を変えずに上から出し入れする(2026-12)
          initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 inset-x-0 z-50 bg-white border-b border-stone-100 shadow-sm"
        >
          <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-4 max-[359px]:gap-2">
            <Link to="/" aria-label="トップページへ" className="flex-shrink-0">
              <p className="text-stone-700 text-sm font-medium hidden sm:block" style={{ fontFamily: SERIF }}>こころの相談室 いしずえ</p>
              <img src="/logo.png" alt="こころの相談室 いしずえ" className="sm:hidden" style={{ height: "26px", width: "auto" }} />
            </Link>
            <nav className="flex items-center gap-1 text-xs text-stone-500">
              {[
                { href: "#voices", label: "声", labelMd: "相談された方の声" },
                { href: "#guide", label: "料金", labelMd: "料金・流れ" },
                { href: "#contact", label: accepting ? "相談する" : "受付状況", labelMd: accepting ? "相談する" : "受付状況" },
              ].map(({ href, label, labelMd }) => (
                <a key={href} href={href} className="px-2.5 max-[359px]:px-1.5 py-1.5 rounded-lg hover:bg-stone-100 hover:text-stone-800 transition-colors whitespace-nowrap">
                  <span className="md:hidden">{label}</span>
                  <span className="hidden md:inline">{labelMd}</span>
                </a>
              ))}
            </nav>
            {accepting ? (
              <a href="#contact" className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#2C1F14] text-stone-50 text-xs font-medium rounded-full">
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="md:hidden">相談</span>
                <span className="hidden md:inline">無料のメール相談</span>
              </a>
            ) : (
              <a href={PAUSED_LINE_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("sticky_line_click")} className="inline-flex items-center gap-1.5 px-4 max-[359px]:px-3 whitespace-nowrap py-2.5 text-white text-xs font-bold rounded-full" style={{ background: "#06C755" }}>
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="md:hidden">再開通知</span>
                <span className="hidden md:inline">LINEで再開通知を受け取る</span>
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function StoryHero({ accepting = false }: { accepting?: boolean }) {
  const ctaRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting), { threshold: 0 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <StickyNav accepting={accepting} show={showSticky} />
      <section className="px-4 md:px-8 pt-3 [@media(max-width:767px)_and_(max-height:620px)]:pt-2 pb-8 md:py-14 bg-[#F7F6F3]">
        {/* 並び:スマホは 見出し → 場面 → 受付状況 / PCは 左に見出しと受付状況、右に場面 */}
        <div className="max-w-5xl xl:max-w-[1120px] mx-auto grid grid-cols-1 gap-2.5 [@media(max-width:767px)_and_(max-height:620px)]:gap-2 md:grid-cols-[1fr_1.1fr] xl:grid-cols-[490fr_560fr] md:gap-x-10 xl:gap-x-[60px] md:gap-y-5 md:items-start xl:items-stretch">
          <div className="space-y-2.5 [@media(max-width:767px)_and_(max-height:620px)]:space-y-1.5 md:space-y-5 md:col-start-1 md:row-start-1">
            <div className="flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-stone-200 bg-white text-[10.5px] text-stone-500">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: SAGE }} />公認心理師
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-stone-200 bg-white text-[10.5px] text-stone-500">障害福祉15年 ／ 累計300名以上</span>
            </div>
            <h1 className="text-[1.35rem] leading-[1.6] [@media(max-width:767px)_and_(max-height:620px)]:text-[1.2rem] [@media(max-width:767px)_and_(max-height:620px)]:leading-[1.5] md:text-4xl xl:text-[42px] md:leading-[1.55] font-light text-stone-900 tracking-wide" style={{ fontFamily: SERIF }}>
              支援職の「消耗」を、<br /><span className="text-stone-500">構造から整理する。</span>
            </h1>
            <p className="text-[11px] md:text-sm xl:text-[15px] text-[#6F8F7F] leading-[1.7]">
              {/* 「｜」が行頭に来ないよう、2つの句をそれぞれ途中で折り返さない */}
              <span className="inline-block">看護師・介護士・福祉職・教員など対人援助職の方へ</span><span className="hidden md:inline">｜</span><span className="inline-block">公認心理師によるオンラインカウンセリング</span>
            </p>
          </div>
          {/* PC(1280px以上):絵の上端を見出し「支援職の…」の文字の上端にそろえる(バッジの行の高さ+間隔+行の上の余白 ≒ 60px)。下端は左の列とそろう */}
          <div className="md:col-start-2 md:row-start-1 md:row-span-2 xl:flex xl:flex-col xl:mt-[60px]"><SceneCarousel /></div>
          <div className="md:col-start-1 md:row-start-2"><StatusCard accepting={accepting} ctaRef={ctaRef} /></div>
        </div>
      </section>
    </>
  );
}

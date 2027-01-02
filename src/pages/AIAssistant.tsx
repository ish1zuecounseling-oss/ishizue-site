/**
 * AIAssistant.tsx — いしずえ「AI構造整理アシスタント」
 *
 * Phase 1: API不使用・完全クライアントサイド定型出力
 */

import { useState, useRef, useEffect } from "react";
import { motion, type Variants } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { usePostRecEngagement } from "../lib/usePostRecEngagement";
import { ArrowRight, Sparkles, MessageCircle, RotateCcw, Lock, Compass } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { ACCEPTING_NEW_CLIENTS, PAUSED_LINE_URL, LINE_SUBTEXT } from "../data/siteStatus";

const SAGE = "#8FAF9F";
const LINE_BASE = "https://lin.ee/6H8Pzo6";

declare function gtag(...args: unknown[]): void;

/* 自由記述に、命に関わるつらさを示す言葉が含まれていないか。含まれていたら、結果より先に窓口を出す */
const CRISIS_WORDS = /死にたい|命を絶|死ぬことを考え|いなくなりたくな|生きていくのがつら|生きていける気がしない|自分を痛めつけ|薬を一気に|薬を飲みすぎ|死にたくなる|消えたくなる|生きていけない|自分を傷つけ|odしたい|オーバードーズ|薬を大量に|しにたい|死のう|死んで(しまい|しまえ)|消えたい|消えてしまいたい|いなくなりたい|生きていたくない|生きている意味|生きる意味|生きてる意味|死んだほうが|死んだ方が|いないほうがいい|いない方がいい|終わりにしたい|自殺|自死|自傷|リスカ|リストカット|飛び降り|首をつ|殺したい|傷つけてしまいそう/;

/* 表記ゆれ（全角・大文字・空白）をならしてから照合する。検出は「危険かどうかの判定」ではなく、窓口を先に出すための目印 */
const hasCrisisWords = (text: string) => CRISIS_WORDS.test(text.normalize("NFKC").toLowerCase().replace(/\s+/g, ""));

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05 } },
};

type StateType = "compassion" | "boundary" | "other-axis" | "impostor" | "quit" | "complex";

type CheckItem = {
  text: string;
  weights: Partial<Record<StateType, number>>;
};

type CheckCategory = {
  id: string;
  label: string;
  description: string;
  items: CheckItem[];
};

const CATEGORIES: CheckCategory[] = [
  {
    id: "fatigue",
    label: "疲れ・消耗",
    description: "今、体や心にどんな疲れがありますか?",
    items: [
      { text: "休んでも疲れが取れない",                    weights: { compassion: 2, quit: 1 } },
      { text: "利用者・相手のことが頭から離れない",        weights: { compassion: 3, boundary: 1 } },
      { text: "感情が麻痺している・以前のように感じない",  weights: { compassion: 2, quit: 2 } },
      { text: "仕事のことを考えると眠れない",              weights: { compassion: 2, quit: 1 } },
      { text: "もう仕事を続けられないかもしれない",        weights: { quit: 3 } },
    ],
  },
  {
    id: "boundary",
    label: "抱え込み・断れない",
    description: "他者との関係でどう感じていますか?",
    items: [
      { text: "頼まれると断れない・NOが言えない",                weights: { boundary: 3, "other-axis": 1 } },
      { text: "相手の感情をそのまま受け取ってしまう",            weights: { boundary: 3, compassion: 1 } },
      { text: "「自分が何とかしなければ」という感覚が強い",      weights: { boundary: 2, impostor: 1 } },
      { text: "相手の問題を自分の責任のように感じる",            weights: { boundary: 3, compassion: 1 } },
      { text: "断った後、強い罪悪感が残る",                      weights: { boundary: 2, "other-axis": 2 } },
    ],
  },
  {
    id: "self-loss",
    label: "自分がわからない",
    description: "自分自身についてどう感じていますか?",
    items: [
      { text: "自分が本当はどうしたいのかわからない",            weights: { "other-axis": 3 } },
      { text: "人に合わせすぎて自分の本音が見えない",            weights: { "other-axis": 3, boundary: 1 } },
      { text: "相手の機嫌で自分の気分が決まる",                  weights: { "other-axis": 3 } },
      { text: "「これでいいのか」が常に気になる",                weights: { "other-axis": 2, impostor: 2 } },
      { text: "休んでも何かしなければと焦る",                    weights: { "other-axis": 2, compassion: 1 } },
    ],
  },
  {
    id: "self-doubt",
    label: "自分への不信・自己否定",
    description: "自分の能力や価値について感じていることは?",
    items: [
      { text: "「いつかバレる」「実力がない」と感じる",          weights: { impostor: 3 } },
      { text: "成功しても「運が良かっただけ」と思う",            weights: { impostor: 3 } },
      { text: "褒められても素直に受け取れない",                  weights: { impostor: 2, "other-axis": 1 } },
      { text: "自分だけ「できていない」気がする",                weights: { impostor: 3, quit: 1 } },
      { text: "失敗するたびに「全部ダメな自分」と感じる",        weights: { impostor: 2, quit: 1 } },
    ],
  },
  {
    id: "career",
    label: "仕事・将来",
    description: "仕事や将来についての気持ちは?",
    items: [
      { text: "仕事を辞めたいけど踏み切れない",                  weights: { quit: 3 } },
      { text: "辞めたら次がないという不安が強い",                weights: { quit: 2, impostor: 1 } },
      { text: "辞めるのは「逃げ」のような気がする",              weights: { quit: 2, impostor: 2 } },
      { text: "続けるか辞めるかで頭がいっぱい",                  weights: { quit: 3 } },
      { text: "周りに迷惑をかけるから言えない",                  weights: { quit: 2, boundary: 2 } },
    ],
  },
  {
    id: "relational",
    label: "人間関係・職場",
    description: "職場や周りの人との関係は?",
    items: [
      { text: "上司や同僚の機嫌に振り回される",                  weights: { "other-axis": 2, boundary: 1 } },
      { text: "本音を言える人がいない",                          weights: { "other-axis": 2, boundary: 1 } },
      { text: "職場で孤立している・浮いている感覚",              weights: { boundary: 1, quit: 1 } },
      { text: "誰にも頼れない・弱音を吐けない",                  weights: { boundary: 2, impostor: 1 } },
    ],
  },
];

type TypeResult = {
  badge: string;
  title: string;
  summary: string;
  cause: string;
  current: string;
  nextStep: string;
  relatedArticles: { path: string; label: string }[];
  lineType: string;
  lineMessage: string;
};

const TYPE_RESULTS: Record<StateType, TypeResult> = {
  compassion: {
    badge: "共感疲労タイプ",
    title: "利用者の感情を引き受けすぎている状態",
    summary: "他者の痛みを「自分ごと」として抱え込み続けることで、心理的・身体的に消耗が深まっている状態なのかもしれません。",
    cause: "共感疲労(compassion fatigue)は、支援職に起こりやすい心理的消耗です。1995年にチャールズ・フィグレーが提唱した概念で、英語では「cost of caring(ケアすることの代償)」とも呼ばれます。人と向き合う仕事を続けるなかで起こりやすいもので、性格や能力だけで説明できるものではありません。背景の一つとして、「感情労働」「共感的引き受け」「境界線の曖昧化」といった構造が重なっている可能性があります。",
    current: "今は「休んでも回復しない」「利用者のことが頭から離れない」「感情が麻痺してきた」など、ケアの疲れがたまっているサインが出ている状態かもしれません。この段階で気づけたことは、消耗をこれ以上深めないための大きな分岐点になります。",
    nextStep: "まず、「自分はもう十分にやっている」と認める時間を作ってください。次に、利用者の感情と自分の感情を意識的に分ける練習を始めます。①一日の終わりに「今日引き受けすぎた感情は何か」を書き出す、②「これは私の感情／これは相手の感情」と区別する習慣をつける、③休日に仕事の話を一切しない時間を確保する、の3つから始めるのが現実的です。",
    relatedArticles: [
      { path: "/articles/helper-empathy-check", label: "共感疲労チェックで今の状態を確認" },
      { path: "/articles/compassion-fatigue-complete", label: "共感疲労とは｜なぜ優しい人ほど消耗するのか" },
      { path: "/articles/why-self-care-doesnt-work", label: "セルフケアが効かない理由｜休んでも回復しない構造" },
    ],
    lineType: "compassion",
    lineMessage: "共感疲労タイプの方向けに、回復の段階ごとの整理をLINEで送っています(無料・読むだけOK)",
  },
  boundary: {
    badge: "抱え込み・境界線タイプ",
    title: "「自分と他者の境界線」が薄くなっている状態",
    summary: "自分の責任とそうでないものの区別が曖昧になり、相手の問題まで引き受けてしまう状態なのかもしれません。",
    cause: "境界線(バウンダリー)の薄さは、意志や性格だけで説明できるものではありません。背景の一つとして、「断ると嫌われる」「相手に合わせないと関係が壊れる」といった考え方が関係している場合があります。こうした前提が対人関係の中で無意識に働き、境界線を引くことへの抵抗につながっている可能性もあります。",
    current: "今は「断れない」「相手の感情まで引き受けてしまう」「自分と相手の責任の区別がつかない」という状態が起きているかもしれません。これが続くと、慢性的な消耗・人間関係の疲れにつながっていきます。",
    nextStep: "まず「断る練習」のような行動レベルではなく、構造の理解から始めるのがおすすめです。①4種類の境界線(身体的／感情的／時間的／責任の境界線)のうち、自分はどれが薄いかを見極める、②「これは私の問題か、相手の問題か」と日常的に問い直す習慣を作る、③「断ったら関係が壊れる」という前提が本当に正しいか、小さな場面で検証してみる、の3つです。",
    relatedArticles: [
      { path: "/articles/boundary-check", label: "境界線チェック(15項目)で今の状態を確認" },
      { path: "/articles/boundary-what", label: "境界線とは｜バウンダリーの基本と4つの種類" },
      { path: "/articles/working-model", label: "ワーキングモデルとは｜断れない構造の根本原因" },
    ],
    lineType: "boundary",
    lineMessage: "抱え込みタイプの方向けに、境界線の整理をLINEで段階的に送っています(無料・読むだけOK)",
  },
  "other-axis": {
    badge: "他人軸・自己喪失タイプ",
    title: "自分の判断基準が外側にある状態",
    summary: "自分の感覚や本音より、相手の反応や評価が判断の軸になっている状態なのかもしれません。",
    cause: "他人軸の状態は「気が利く」「優しい」と評価されるため、表面的には問題に見えにくいのが特徴です。背景の一つとして、「自分の感情より、相手の感情を読むこと」が習慣になっている場合があります。それは性格の欠点ではなく、周囲に合わせるための一つの対処パターンとして身についている可能性があります。",
    current: "今は「人に合わせすぎて自分の本音が見えない」「相手の機嫌で自分の気分が決まる」という状態かもしれません。「自分軸を持とう」と言われても動けないのは、意志の問題ではなく、今は自分の感覚に気づく余裕を持ちにくくなっているからかもしれません。",
    nextStep: "他人軸からの回復は、行動を変えるより先に「自分の身体感覚に気づく」ことから始まります。①一日に何度か「今、自分は何を感じているか」を身体感覚レベルで確認する、②「相手はどう思うか」より先に「自分はどうしたいか」と問う順序を意識する、③小さなことで「自分の選択をする」練習(昼食を自分で選ぶなど)から始める、の3つです。",
    relatedArticles: [
      { path: "/articles/other-axis-check", label: "他人軸チェック(15項目)で今の状態を確認" },
      { path: "/articles/other-axis-what", label: "他人軸とは｜抜け出せない理由と原因" },
      { path: "/articles/body-sensation-unknown", label: "身体感覚がわからない｜他人軸から抜ける入口" },
    ],
    lineType: "other-axis",
    lineMessage: "他人軸タイプの方向けに、自分軸を取り戻す段階別ガイドをLINEで送っています(無料・読むだけOK)",
  },
  impostor: {
    badge: "インポスター・自己否定タイプ",
    title: "「自分には実力がない」と感じ続けている状態",
    summary: "周りからは「できている」と見られていても、「いつかバレる」「過大評価されている」と感じる状態なのかもしれません。",
    cause: "インポスター症候群(impostor syndrome)は1978年に心理学者ポーリン・クランスらが提唱した概念です。背景には「役割依存」「自己複雑性の低下」「他人軸」といった構造が関係していることがあります。実際に力のある人にも起こりやすいとされています。",
    current: "今は「いつかバレる」「成功しても運が良かっただけ」という感覚が出ている状態かもしれません。この感覚は自信の問題ではなく、「自己価値の置き場所」が役割や評価に偏っていることが関係しているかもしれません。さらに頑張るだけでは、楽になりにくいことがあります。",
    nextStep: "「自信をつけよう」という方向ではなく、「自己複雑性を増やす」方向が助けになることがあります。①支援者としての自分以外の自己側面(趣味・関係性・身体感覚など)を意識的に増やす、②「役立てない自分」にも価値があるという感覚を小さな場面で体験する、③「成功は実力ではない」という解釈パターンに気づいたら「もう一つの解釈」を並べる練習をする、の3つです。",
    relatedArticles: [
      { path: "/articles/impostor-check-20", label: "インポスター症候群チェック(20項目)で今の状態を確認" },
      { path: "/articles/impostor-syndrome", label: "インポスター症候群とは｜構造から理解する" },
      { path: "/articles/self-complexity", label: "自己複雑性とは｜役割に自己が集中すると何が起きるか" },
    ],
    lineType: "impostor",
    lineMessage: "インポスタータイプの方向けに、自己価値の置き場所を整える段階別ガイドをLINEで送っています(無料・読むだけOK)",
  },
  quit: {
    badge: "辞めたい・限界タイプ",
    title: "「もう続けられないかもしれない」と感じている状態",
    summary: "仕事を辞めたい・休みたいという気持ちが強くなっている状態なのかもしれません。",
    cause: "「辞めたい」という気持ちが強くなるのは、意志の弱さではなく、消耗が積み重なっているサインのことがあります。背景には、共感疲労・抱え込み・自己否定などが重なっている場合もあります。「辞めるのは逃げ」「次がない」という思いが重なると、辞めたいのに動けない状態になりやすくなります。",
    current: "消耗が強いときは、辞めても辞めなくても後悔しやすいことがあります。まず消耗を和らげることを優先するのも一つの方法です。ただし、ハラスメントや心身の危険がある場合は、判断を先延ばしにせず、安全の確保や外部への相談を優先してください。",
    nextStep: "「辞めるかどうか」より先に、3つの判断軸を整理することが有効です。①今は「判断できる状態」にあるか(極度の疲労時には判断しない)、②辞めたい理由は「仕事そのもの」か「今の状態」か、③辞めた後の現実的な選択肢があるか。休職・転職・継続の3つを並列の選択肢として置いてみてください。",
    relatedArticles: [
      { path: "/articles/quit-job-timing", label: "仕事を辞めるタイミングがわからない｜限界サインと判断の軸" },
      { path: "/articles/quit-job-cannot-say", label: "辞めるのが怖い｜次がないという不安の正体" },
      { path: "/articles/helper-counseling-when-quitting", label: "辞めたいときのカウンセリング活用法" },
    ],
    lineType: "quit",
    lineMessage: "辞めたいタイプの方向けに、判断の段階別ガイドをLINEで送っています(無料・読むだけOK)",
  },
  complex: {
    badge: "複合タイプ",
    title: "複数の状態が重なっている状態",
    summary: "複数の要素(消耗・抱え込み・自己否定など)が重なって絡み合っている状態なのかもしれません。",
    cause: "複数の状態が重なっているとき、「どこから手をつけていいかわからない」という感覚になりがちです。共感疲労が他人軸を強化し、他人軸が抱え込みを生み、抱え込みが自己否定を深める、というように、それぞれが互いを強め合うことがあります。",
    current: "今は「あれもこれもしんどい」「何が一番つらいのかわからない」という状態かもしれません。こうしたときは、誰かと一緒に整理すると、絡まりがほどけやすくなることがあります。",
    nextStep: "一人で全部解決しようとしないのが、複合タイプの最も現実的な打ち手です。①最もつらい一つの要素だけを特定して、そこから取り組む、②信頼できる第三者と一緒に状態を言語化する、③「全部解決しなくていい」「順番に整理していい」と自分に許可を出す、の3つです。",
    relatedArticles: [
      { path: "/articles/why-support-workers-lose-themselves", label: "なぜ支援職は自分を見失うのか(総合ピラー)" },
      { path: "/articles/why-self-care-doesnt-work", label: "セルフケアが効かない理由｜休んでも回復しない構造" },
      { path: "/articles/not-enough-for-counseling", label: "「カウンセリングするほどじゃない」と感じる方へ" },
    ],
    lineType: "complex",
    lineMessage: "複数の状態が重なっている方向けに、整理の順序のガイドをLINEで送っています(無料・読むだけOK)",
  },
};

function determineType(checkedItems: CheckItem[]): StateType {
  const scores: Record<StateType, number> = {
    compassion: 0, boundary: 0, "other-axis": 0,
    impostor: 0, quit: 0, complex: 0,
  };
  for (const item of checkedItems) {
    for (const [type, weight] of Object.entries(item.weights)) {
      scores[type as StateType] += weight ?? 0;
    }
  }
  const sorted = (Object.entries(scores) as [StateType, number][])
    .filter(([t]) => t !== "complex")
    .sort((a, b) => b[1] - a[1]);
  const [first, second] = sorted;
  if (checkedItems.length >= 8 && first[1] - second[1] <= 2) return "complex";
  return first[0];
}

export default function AIAssistant() {
  // 記事末尾の推薦から来たときだけ、移動先での読まれ方を計測する(回遊再設計 フェーズ1)
  usePostRecEngagement(useLocation().key);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [freeText, setFreeText] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [result, setResult] = useState<TypeResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const resultHeadingRef = useRef<HTMLParagraphElement>(null);
  const crisisHeadingRef = useRef<HTMLParagraphElement>(null);
  const [showNormalResult, setShowNormalResult] = useState(false);
  const timersRef = useRef<number[]>([]);
  useEffect(() => () => { timersRef.current.forEach((t) => window.clearTimeout(t)); }, []);

  const toggleCheck = (key: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };

  const analyze = () => {
    if (checked.size === 0) return;
    setShowNormalResult(false);
    try {
      gtag("event", "ai_assistant_analyze", {
        check_count: checked.size,
        has_free_text: freeText.trim().length > 0,
      });
    } catch (_) { /* noop */ }

    const checkedItems: CheckItem[] = [];
    for (const cat of CATEGORIES) {
      for (let i = 0; i < cat.items.length; i++) {
        if (checked.has(`${cat.id}-${i}`)) checkedItems.push(cat.items[i]);
      }
    }
    // 定型の集計なので待ち時間は置かない。結果を出したら、見出しへスクロールとフォーカスを移す
    const type = determineType(checkedItems);
    // 集計用:結果のタイプ・チェックが入ったカテゴリ・危機の案内を出したか。
    // 書いた文章や、どの項目にチェックしたかは送らない(カテゴリ単位の有無だけ)
    try {
      const ev = (k: string) => k.replace(/-/g, "_");
      gtag("event", `ai_assistant_result_${ev(type)}`);
      for (const cat of CATEGORIES) {
        if (cat.items.some((_, i) => checked.has(`${cat.id}-${i}`))) gtag("event", `ai_assistant_cat_${ev(cat.id)}`);
      }
      if (hasCrisisWords(freeText)) gtag("event", "ai_assistant_crisis_shown");
    } catch (_) { /* noop */ }
    setResult(TYPE_RESULTS[type]);
    setAnalyzed(true);
    timersRef.current.push(window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      (crisisHeadingRef.current ?? resultHeadingRef.current)?.focus({ preventScroll: true });
    }, 100));
  };

  const reset = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t)); timersRef.current = [];
    setChecked(new Set()); setFreeText(""); setAnalyzed(false); setResult(null); setShowNormalResult(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ▼ マッチング記事クリック計測
  const handleMatchingClick = () => {
    if (!result) return;
    try {
      gtag("event", "ai_assistant_matching_click");
    } catch (_) { /* noop */ }
  };

  const totalChecked = checked.size;
  // 結果のタイプは外部URLに付けない（アクセス解析の外部リンク計測にも残らないように）
  const lineUrl = LINE_BASE;
  const crisis = hasCrisisWords(freeText);

  return (
    <>
      <Helmet>
        <title>AI構造整理アシスタント｜今の状態を3点セットで整理｜こころの相談室 いしずえ</title>
        <meta name="description" content="「何がしんどいか言葉にできない」あなたへ。チェックした項目から、今の状態の原因・現状・次の一歩を整理します。完全無料・登録不要・入力内容は保存されません。公認心理師・松本龍児監修。" />
        <link rel="canonical" href="https://www.ishizue-counseling.jp/ai-assistant" />
      </Helmet>

      <div className="bg-white min-h-screen">

        {/* HERO */}
        <section className="relative bg-[#1A110A] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/50 to-stone-950" />
          <div className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)" }} />
          <div className="relative max-w-3xl mx-auto px-5 md:px-8 py-14 md:py-20">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-5">
              <motion.div variants={fadeUp} className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span className="text-[10px] tracking-[0.3em] uppercase font-medium text-amber-200">AI Assistant ｜ β版</span>
              </motion.div>
              <motion.div variants={fadeUp} className="space-y-3">
                <h1 className="text-2xl md:text-3xl font-light text-white tracking-wide leading-[1.5]" style={{ fontFamily: "'Noto Serif JP', Georgia, serif" }}>
                  「何がしんどいか、言葉にできない」あなたへ
                </h1>
                <p className="text-stone-300 text-sm md:text-base leading-[2]">
                  今の状態をいくつかの項目から選ぶだけで、<br className="hidden md:block" />
                  <strong className="text-amber-100">原因 ／ 現状 ／ 次の一歩</strong>の3点に整理します。
                </p>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  ※ 生成AIによる個別の分析ではなく、選んだ項目にもとづく定型の整理です（β版）。診断ではありません。自由記述は、命に関わるつらさがあるときに窓口を案内するためと、結果画面での表示にだけ使い、内容を個別に解釈することはしません。
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 pt-2">
                {[
                  { icon: Lock, text: "入力内容は保存されません" },
                  { icon: Sparkles, text: "完全無料・登録不要" },
                  { icon: Compass, text: "公認心理師の臨床知見から作成" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] text-stone-300" style={{ background: `${SAGE}15`, border: `1px solid ${SAGE}30` }}>
                      <Icon className="w-3 h-3" style={{ color: SAGE }} />{item.text}
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* メインコンテンツ */}
        <section className="py-8 md:py-12 px-5 md:px-6">
          <div className="max-w-2xl mx-auto">

            {!analyzed && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-2xl border border-stone-200 bg-stone-50"
              >
                <p className="text-xs font-medium text-stone-700 mb-2">使い方</p>
                <ol className="space-y-1.5 text-xs text-stone-600 leading-relaxed">
                  <li>① 6つのカテゴリから、今当てはまるものをタップ(複数選択可)</li>
                  <li>② 任意で、自由記述に状況を追記(空欄でもOK)</li>
                  <li>③ 「整理する」をタップすると、選んだ項目に関係するテーマと、次の一歩の例が表示されます</li>
                </ol>
              </motion.div>
            )}

            {!analyzed && (
              <div className="space-y-6 mb-6">
                {CATEGORIES.map((cat) => (
                  <div key={cat.id} className="space-y-2">
                    <div>
                      <h2 className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>{cat.label}</h2>
                      <p className="text-[11px] text-stone-400 mt-0.5">{cat.description}</p>
                    </div>
                    <div className="space-y-1.5">
                      {cat.items.map((item, i) => {
                        const key = `${cat.id}-${i}`;
                        const isChecked = checked.has(key);
                        return (
                          <button key={key} onClick={() => toggleCheck(key)} type="button" aria-pressed={isChecked}
                            className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${isChecked ? "bg-stone-50 border-stone-300" : "bg-white border-stone-100 hover:border-stone-200"}`}
                          >
                            <div className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${isChecked ? "border-stone-600 bg-stone-700" : "border-stone-200"}`}>
                              {isChecked && (
                                <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="ish-draw-check">
                                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              )}
                            </div>
                            <p className={`text-sm leading-[1.7] ${isChecked ? "text-stone-800" : "text-stone-500"}`}>{item.text}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="space-y-2 pt-2">
                  <div>
                    <h2 className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>もう少し詳しく(任意)</h2>
                    <p className="text-[11px] text-stone-400 mt-0.5">今の状況や気持ちを自由に書いてください。空欄でも大丈夫です。</p>
                  </div>
                  <textarea
                    aria-label="今の状況や気持ち（任意）"
                    value={freeText}
                    onChange={(e) => setFreeText(e.target.value)}
                    placeholder="例:利用者の対応が頭から離れず、休日も気が休まらない。同僚にも本音を言えず…"
                    rows={4}
                    className="w-full p-3 rounded-xl border border-stone-200 text-sm text-stone-700 placeholder-stone-300 bg-white focus:outline-none focus:border-stone-400 transition-colors leading-relaxed"
                    maxLength={500}
                  />
                  <p className="text-[10px] text-stone-300 text-right">{freeText.length} / 500</p>
                  {crisis ? (
                    <div className="p-3 rounded-xl border-2 text-xs leading-relaxed" style={{ borderColor: "#c62828", background: "#fdecea" }} role="alert">
                      <p className="font-bold mb-1" style={{ color: "#c62828" }}>今、とてもつらい状態かもしれません</p>
                      <p className="text-stone-700 mb-1">この整理より先に、すぐに話せる窓口を使ってください。</p>
                      <ul className="text-stone-800 space-y-0.5">
                        <li>命の危険が迫っているとき：<a href="tel:119" className="font-bold underline">119</a></li>
                        <li>こころの健康相談統一ダイヤル：<a href="tel:0570064556" className="font-bold underline">0570-064-556</a>（受付時間は地域で異なります）</li>
                        <li>よりそいホットライン（24時間）：<a href="tel:0120279338" className="font-bold underline">0120-279-338</a>（福島県からは<a href="tel:0120279226" className="font-bold underline">0120-279-226</a>）</li>
                        {/* #いのちSOS の受付時間はここで断定しない(2026-12-26)。最新情報は運営団体の公式ページへ案内する */}
                        <li>#いのちSOS：<a href="tel:0120061338" className="font-bold underline">0120-061-338</a>（無料。受付時間は、<a href="https://www.lifelink.or.jp/inochisos/" target="_blank" rel="noopener noreferrer" className="underline">ライフリンクの公式ページ</a>で最新情報をご確認ください）</li>
                        <li>ほかの窓口は<a href="https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「まもろうよ こころ」</a>で探せます</li>
                      </ul>
                      <p className="text-stone-600 mt-1">通院中の方は、主治医の医療機関にも連絡してください。近くにいる人に今の気持ちを伝えることも助けになります。</p>
                    </div>
                  ) : (
                    /* #いのちSOS の受付時間はここで断定しない(2026-12-26)。最新情報は運営団体の公式ページへ案内する */
                    <p className="text-[10px] text-stone-400 leading-relaxed">命に関わるようなつらさがあるときは、この整理より先に、119番やこころの健康相談統一ダイヤル（<a href="tel:0570064556" className="underline whitespace-nowrap" style={{ padding: "6px 2px" }}>0570-064-556</a>）、よりそいホットライン（<a href="tel:0120279338" className="underline whitespace-nowrap" style={{ padding: "6px 2px" }}>0120-279-338</a>・24時間。福島県からは<a href="tel:0120279226" className="underline whitespace-nowrap" style={{ padding: "6px 2px" }}>0120-279-226</a>）を使ってください。#いのちSOS：<a href="tel:0120061338" className="underline whitespace-nowrap" style={{ padding: "6px 2px" }}>0120-061-338</a>（無料。受付時間は、<a href="https://www.lifelink.or.jp/inochisos/" target="_blank" rel="noopener noreferrer" className="underline">ライフリンクの公式ページ</a>で最新情報をご確認ください）。ほかの窓口は<a href="https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「まもろうよ こころ」</a>で探せます。</p>
                  )}
                </div>

                <div className="pt-2">
                  <button onClick={analyze} disabled={totalChecked === 0} type="button"
                    className={`w-full py-3.5 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${totalChecked === 0 ? "bg-stone-200 text-stone-400 cursor-not-allowed" : "text-white shadow-md"}`}
                    style={totalChecked > 0 ? { background: "#2C1F14" } : {}}
                  >
                    {totalChecked === 0 ? "項目を選んでください" : (
                      <><Sparkles className="w-4 h-4" />選んだ{totalChecked}項目を整理する</>
                    )}
                  </button>
                  {totalChecked > 0 && (
                    <p className="text-[10px] text-stone-400 text-center mt-2 leading-relaxed">※ 入力内容は外部のAIサービスに送られず、このブラウザの中だけで処理されます。書いた文章や個人情報は保存されません（このページで記録するのは、使われた回数・チェックの数・自由記述があったかどうか・ボタンが押されたかだけで、書いた内容や結果の内容は記録しません。このほか、サイト全体のアクセス解析で、見られたページや端末の種類などを匿名で集計しています）</p>
                  )}
                </div>
              </div>
            )}

            {analyzed && result && (
              <motion.div ref={resultRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4" style={{ scrollMarginTop: 80 }}>
                {crisis && (
                  <div className="p-5 rounded-2xl border-2" style={{ borderColor: "#c62828", background: "#fdecea" }} role="alert">
                    <p ref={crisisHeadingRef} tabIndex={-1} className="text-sm font-bold mb-2 focus:outline-none" style={{ color: "#c62828" }}>先に、こちらを読んでください</p>
                    <p className="text-sm text-stone-700 leading-[1.9] mb-3">
                      書いてくださった内容に、命に関わるつらさが含まれているように見えました。今、とてもつらい状態かもしれません。
                      この整理よりも先に、すぐに話せる窓口を使ってください。
                    </p>
                    <ul className="text-sm text-stone-800 leading-[2] space-y-0.5">
                      <li>命の危険が迫っているとき：<a href="tel:119" className="font-bold underline">119</a></li>
                      <li>こころの健康相談統一ダイヤル：<a href="tel:0570064556" className="font-bold underline">0570-064-556</a>（受付時間は地域で異なります）</li>
                      <li>よりそいホットライン（24時間）：<a href="tel:0120279338" className="font-bold underline">0120-279-338</a>（福島県からは<a href="tel:0120279226" className="font-bold underline">0120-279-226</a>）</li>
                      {/* #いのちSOS の受付時間はここで断定しない(2026-12-26)。最新情報は運営団体の公式ページへ案内する */}
                      <li>#いのちSOS：<a href="tel:0120061338" className="font-bold underline">0120-061-338</a>（無料。受付時間は、<a href="https://www.lifelink.or.jp/inochisos/" target="_blank" rel="noopener noreferrer" className="underline">ライフリンクの公式ページ</a>で最新情報をご確認ください）</li>
                      <li>ほかの窓口は<a href="https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「まもろうよ こころ」</a>で探せます</li>
                    </ul>
                    <p className="text-xs text-stone-600 leading-relaxed mt-3">通院中の方は、主治医の医療機関にも連絡してください。ひとりで抱えず、近くにいる人に今の気持ちを伝えることも助けになります。</p>
                    <p className="text-xs text-stone-600 leading-relaxed mt-2">電話が難しいときは、SNSやチャットで相談できる窓口もあります：<a href="https://www.mhlw.go.jp/mamorouyokokoro/" target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「まもろうよ こころ」</a></p>
                    <p className="text-[11px] text-stone-500 leading-relaxed mt-2">※ 書かれた言葉を自動で拾っているため、文脈を読み違えることがあります。</p>
                    <button
                      type="button"
                      onClick={() => setShowNormalResult(true)}
                      className={`mt-4 text-xs underline underline-offset-2 text-stone-500 ${showNormalResult ? "hidden" : ""}`}
                    >
                      相談先はこのまま表示したうえで、チェックの結果も見る
                    </button>
                    <button type="button" onClick={reset} className="mt-2 block text-xs underline underline-offset-2 text-stone-500">
                      入力を消して、最初からやり直す
                    </button>
                  </div>
                )}
                {(!crisis || showNormalResult) && (<>
                {/* 結果ヘッダー */}
                <div className="p-5 rounded-2xl text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, #2C1F14 0%, #3D2B1F 100%)" }}>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-amber-200" />
                      <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-amber-200">整理の結果</span>
                    </div>
                    <p className="text-xs text-amber-100 mb-1.5 font-medium">{result.badge}</p>
                    <p ref={resultHeadingRef} tabIndex={-1} className="text-lg font-light leading-[1.6] focus:outline-none" style={{ fontFamily: "'Noto Serif JP', serif" }}>{result.title}</p>
                    <p className="text-stone-300 text-xs leading-relaxed mt-3">{result.summary}</p>
                  </div>
                  <div className="absolute right-0 top-0 w-32 h-32 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)" }} />
                </div>

                {/* 3点セット */}
                <div className="space-y-3">
                  <div className="p-5 rounded-2xl border border-stone-200 bg-white">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: SAGE }}>①</span>
                      <h3 className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>原因｜背景にあるかもしれないこと</h3>
                    </div>
                    <p className="text-sm text-stone-600 leading-[1.95]">{result.cause}</p>
                  </div>
                  <div className="p-5 rounded-2xl border border-stone-200 bg-white">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: SAGE }}>②</span>
                      <h3 className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>現状｜今どんな状態か</h3>
                    </div>
                    <p className="text-sm text-stone-600 leading-[1.95]">{result.current}</p>
                  </div>
                  <div className="p-5 rounded-2xl border" style={{ background: `${SAGE}07`, borderColor: `${SAGE}40` }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: SAGE }}>③</span>
                      <h3 className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>次の一歩｜具体的に何ができるか</h3>
                    </div>
                    <p className="text-sm text-stone-700 leading-[1.95]">{result.nextStep}</p>
                  </div>
                </div>

                {freeText.trim().length > 0 && !crisis && (
                  <div className="p-4 rounded-2xl border border-stone-100 bg-stone-50">
                    <p className="text-[11px] font-medium text-stone-500 mb-1">入力したメモ</p>
                    <p className="text-xs text-stone-600 leading-relaxed whitespace-pre-wrap">{freeText}</p>
                    <p className="text-[11px] text-stone-500 leading-relaxed mt-2">※ この文章は、結果の分類には使っていません。結果は、チェックした項目だけをもとに表示しています。</p>
                  </div>
                )}

                {!crisis && (<>
                {/* LINE誘導 */}
                <div className="p-5 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(6,199,85,0.08) 0%, rgba(143,175,159,0.08) 100%)", border: "1px solid rgba(6,199,85,0.3)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-[#06C755]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-[#06C755]">LINE で続きを受け取る</span>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed mb-3" style={{ fontFamily: "'Noto Serif JP', serif" }}>{result.lineMessage}</p>
                  <a href={lineUrl} target="_blank" rel="noopener noreferrer"
                    onClick={() => { try { gtag("event", "ai_assistant_line_click"); } catch (_) { /* noop */ } }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-bold text-white"
                    style={{ background: "#06C755" }}
                  >
                    <MessageCircle className="w-4 h-4" />LINEで続きを受け取る
                  </a>
                  <p className="text-[10px] text-stone-500 mt-2">{LINE_SUBTEXT}</p>
                </div>

                </>)}

                {/* 関連記事 */}
                <div className="p-5 rounded-2xl border border-stone-100 bg-white">
                  <p className="text-xs font-medium text-stone-500 mb-3">この状態について詳しく読む</p>
                  <div className="space-y-2">
                    {result.relatedArticles.map((article) => (
                      <Link key={article.path} to={article.path} className="flex items-start gap-2 group">
                        <ArrowRight className="w-3.5 h-3.5 text-stone-300 group-hover:text-[#8FAF9F] mt-1 flex-shrink-0 transition-colors" />
                        <span className="text-sm text-stone-600 group-hover:text-stone-900 group-hover:underline underline-offset-2 transition-colors leading-snug">{article.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {!crisis && (<>
                {/* ▼ 新規追加:マッチング誘導ブロック(全タイプ共通) */}
                <div className="p-5 rounded-2xl" style={{ background: "rgba(245, 158, 11, 0.04)", border: "1px solid rgba(245, 158, 11, 0.2)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Compass className="w-4 h-4" style={{ color: "#c4904a" }} />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-medium" style={{ color: "#c4904a" }}>カウンセリングを検討する前に</span>
                  </div>
                  <p className="text-sm text-stone-800 leading-[1.95] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    いしずえカウンセリングが、あなたに合うかどうか
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed mb-3">
                    カウンセリングは「合う・合わない」がはっきり分かれるサービスです。
                    「自分は申し込むべきか」と迷う前に、10項目で相性を確認できます。
                    合わないと出たら別の選択肢も案内しています。
                  </p>
                  <Link to="/articles/counseling-matching-check"
                    onClick={handleMatchingClick}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all bg-white"
                  >
                    合う人・合わない人チェック(10項目)を見る
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <p className="text-[10px] text-stone-400 mt-2">無料 ／ 1分で確認できます</p>
                </div>

                {(result.lineType === "complex" || result.lineType === "quit") && (
                  <div className="p-5 rounded-2xl" style={{ background: "linear-gradient(135deg, #F5F7F5 0%, #ffffff 50%, #EFF4F1 100%)", border: "1.5px solid rgba(143,175,159,0.35)" }}>
                    <p className="text-sm font-medium text-stone-800 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>一人で整理するのが難しいと感じたら</p>
                    {ACCEPTING_NEW_CLIENTS ? (
                      <>
                        <p className="text-xs text-stone-600 leading-relaxed mb-4">今の状態は、外から一緒に構造を整理することが助けになりやすい段階です。初回のメール相談は無料です。</p>
                        <Link to="/#contact" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium text-white" style={{ background: "#2C1F14" }}>
                          無料のメール相談から始める <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <p className="text-[10px] text-stone-400 mt-2">支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK</p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs text-stone-600 leading-relaxed mb-4">今の状態は、外から一緒に構造を整理することが助けになりやすい段階です。現在、新規のご相談は休止中のため、再開時にLINEで先にお知らせします。</p>
                        <a href={PAUSED_LINE_URL} target="_blank" rel="noopener noreferrer" onClick={() => { try { gtag("event", "ai_assistant_paused_line_click"); } catch (_) { /* noop */ } }} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium text-white" style={{ background: "#2C1F14" }}>
                          再開のお知らせをLINEで受け取る <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <p className="text-[10px] text-stone-400 mt-2">状態タイプ別の解説もLINEで届きます</p>
                      </>
                    )}
                  </div>
                )}

                </>)}

                <div className="pt-2">
                  <button onClick={reset} type="button"
                    className="w-full py-3 rounded-xl border border-stone-200 text-sm text-stone-500 hover:bg-stone-50 transition-all flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />もう一度、最初から
                  </button>
                </div>

                <div className="pt-3">
                  <p className="text-[10px] text-stone-400 leading-relaxed text-center">
                    ※ この分析は診断ではなく、自分の状態を整理するための目安です。<br />
                    医学的・心理学的な判断が必要な場合は専門家への相談をおすすめします。
                  </p>
                </div>
                </>)}
              </motion.div>
            )}

          </div>
        </section>

        <section className="py-10 px-5 md:px-6 bg-stone-50 border-t border-stone-100">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <p className="text-stone-500 text-xs leading-relaxed">
              このアシスタントは、公認心理師の臨床知見をもとに作成された定型分析です。<br />
              AIとの自由対話ではありませんが、構造的な整理に特化しています。
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/articles" className="text-xs text-stone-500 hover:text-stone-800 underline underline-offset-2 transition-colors">心理記事一覧に戻る</Link>
              <Link to="/" className="text-xs text-stone-500 hover:text-stone-800 underline underline-offset-2 transition-colors">トップページへ</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}

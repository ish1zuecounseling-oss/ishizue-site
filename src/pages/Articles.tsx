/**
 * Articles.tsx — いしずえ心理記事一覧
 * UI改善・情報整理版
 *
 * 改修ポイント:
 * - HEROを「3つの入口」に集約(状態を知る/構造を知る/言葉にできない)
 * - タブを「いま整える / 知る / すべて見る」の3グループに再編、内部にサブタブ
 * - お悩みカードはモバイルで縦1列に切り替え可能
 * - LINE誘導の中段帯CTA + モバイルでフローティングLINEボタン
 * - AIアシスタント入口セクション追加
 * - スクロール深度に応じた上部スティッキーミニナビ(モバイル)
 *
 * 改修ポイント(2026-06):
 * - モバイル可読性: カード説明文の文字サイズ・コントラストを引き上げ(10-12px→11.5-13px / stone-400→500)
 * - フローティングLINEボタンを実装(stateのみ存在し未描画だったものを描画)
 * - 受付停止対応: 下部CTAを停止中はLINE再開通知に自動切替(ACCEPTING_NEW_CLIENTSフラグ)
 * - LINE導線5箇所にGA4イベント追加(articles_hero/sticky/midband/floating/bottom_line_click)
 */

import { useState, useRef, useEffect, type MouseEvent } from "react";
import { isFreshDocumentLoad, useBackState } from "../hooks/useBackState";
import { motion, type Variants, AnimatePresence, useReducedMotion } from "motion/react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import {
  ArrowRight, BookOpen, ClipboardList, ChevronRight,
  BatteryLow, LogOut, Layers, Users, Moon, RotateCcw, FlaskConical,
  Search, X as XIcon, MessageCircle, Sparkles, Compass,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import StatePicker from "../components/articles/StatePicker";
import { STATE_PICK_PATHS, pickKind } from "../data/statePicks";
import { articles } from "../data/articles";
import { SEARCH_SYNONYMS } from "../data/searchSynonyms";
import ArticleRequest from "../components/ArticleRequest";
import { ACCEPTING_NEW_CLIENTS, LINE_SUBTEXT } from "../data/siteStatus";

const SAGE = "#8FAF9F";
const LINE_URL = "https://lin.ee/6H8Pzo6";

// 受付ステータス: src/data/siteStatus.ts の ACCEPTING_NEW_CLIENTS で全体を切り替える

// GA4 gtag型宣言
declare function gtag(...args: unknown[]): void;

const trackLine = (eventName: string) => {
  try { gtag("event", eventName); } catch (_) { /* noop */ }
};

// 記事一覧の入口・タブ・記事クリック計測(並べ替え判断用)
const track = (eventName: string, params: Record<string, string>) => {
  try { gtag("event", eventName, params); } catch (_) { /* noop */ }
};

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05 } },
};

// 2026-11-16 更新:運営ダッシュボードの入口ページ・遷移上位(境界線チェック→他人軸、優しすぎる人ほど壊れる理由)に合わせて入れ替え
const STARTER_PATHS = [
  "/articles/compassion-fatigue-complete",
  "/articles/boundary-check",
  "/articles/exhausted-by-being-nice",
  "/articles/helper-empathy-check",
];

/* -------------------------------------------------------------------------- */
/*  新着順 — pathリスト(新しい順に手動管理)                                     */
/* -------------------------------------------------------------------------- */
const NEW_ARTICLE_PATHS: string[] = [
  "/articles/thinker-deci-intrinsic-motivation",
  "/articles/thinker-csikszentmihalyi-flow",
  "/articles/thinker-winnicott-false-self",
  "/articles/thinker-fromm-art-of-loving",
  "/articles/thinker-schmidbauer-helper-syndrome",
  "/articles/thinker-hochschild-feeling-rules",
  "/articles/thinker-diogenes-currency",
  "/articles/thinker-pyrrho-epoche",
  "/articles/thinker-ikemi-alexisomia",
  "/articles/thinker-nishida-pure-experience",
  "/articles/thinker-adler-inferiority",
  "/articles/thinker-horney-shoulds",
  "/articles/thinker-saint-exupery-bond",
  "/articles/thinker-weil-attention",
  "/articles/thinker-takuan-mind",
  "/articles/thinker-kant-dignity",
  "/articles/thinker-epictetus-control",
  "/articles/thinker-socrates-midwife",
  "/articles/thinker-frankl-existential-vacuum",
  "/articles/thinker-james-self-esteem",
  "/articles/thinker-rogers-conditions-of-worth",
  "/articles/thinker-baudelaire-ennui",
  "/articles/thinker-nietzsche-abyss",
  "/articles/thinker-kierkegaard-despair",
  "/articles/thinker-dostoevsky-active-love",
  "/articles/secondary-trauma-check",
  "/articles/messiah-complex-check",
  "/articles/psychosomatic-check",
  "/articles/globus-sensation",
  "/articles/tension-headache",
  "/articles/ibs-stress",
  "/articles/autonomic-dysfunction",
  "/articles/psychosomatic-what",
  "/articles/helper-self-neglect",
  "/articles/self-function-check",
  "/articles/quit-job-cannot-say",
  "/articles/quit-job-timing",
  "/articles/quit-job-no-next",
  "/articles/helper-counseling-when-quitting",
  "/articles/acting-fatigue",
  "/articles/social-camouflage",
  "/articles/communication-fatigue",
  "/articles/impostor-check-20",
  "/articles/impostor-syndrome",
  "/articles/why-support-workers-lose-themselves",
  "/articles/exhausted-by-being-nice",
  "/articles/other-centered-living",
  "/articles/always-tense",
  "/articles/safety-makes-sleepy",
  "/articles/body-sensation-unknown",
  "/articles/safe-base",
  "/articles/why-self-care-doesnt-work",
  "/articles/recovering-feeling",
  "/articles/why-support-workers-cannot-ask-for-help",
  "/articles/not-enough-for-counseling",
  "/articles/afraid-to-leave-role",
  "/articles/self-function-decline",
  "/articles/self-function-what",
  "/articles/self-complexity",
  "/articles/self-value-unknown",
  "/articles/working-model",
  "/articles/anxious-attachment",
  "/articles/avoidant-attachment",
  "/articles/over-adaptation",
  "/articles/infj-living",
  "/articles/ni-ti-loop",
  "/articles/helper-empathy-overload",
  "/articles/beyond-mbti",
  "/articles/helper-brain-fatigue",
  "/articles/emotion-unknown",
  "/articles/feeling-nothing",
  "/articles/tired-but-cannot-rest",
  "/articles/what-do-i-want",
  "/articles/overthinking-needs-sensation",
  "/articles/hsp-compassion-fatigue",
  "/articles/too-considerate",
  "/articles/trying-too-hard",
];

// NEWバッジ:updatedAt が最新の20件に自動で付与
const NEW_BADGE_PATHS = new Set(
  [...articles]
    .filter((a) => (a as { updatedAt?: string }).updatedAt)
    .sort((a, b) => {
      const dateA = (a as { updatedAt?: string }).updatedAt || "";
      const dateB = (b as { updatedAt?: string }).updatedAt || "";
      return dateB.localeCompare(dateA);
    })
    .slice(0, 20)
    .map((a) => a.path)
);

function getSortedByNew() {
  // updatedAt の新しい順に自動ソート（手動管理不要）
  // 同日付の場合：手動リスト（NEW_ARTICLE_PATHS）の順序を優先
  // 手動リストにない場合：path のアルファベット順
  const pathToIndex = new Map(NEW_ARTICLE_PATHS.map((p, i) => [p, i]));
  return [...articles].sort((a, b) => {
    // 1. updatedAt で比較（新しい順）
    const dateA = (a as { updatedAt?: string }).updatedAt || "";
    const dateB = (b as { updatedAt?: string }).updatedAt || "";
    if (dateA !== dateB) {
      return dateB.localeCompare(dateA); // 降順（新しい日付が先）
    }
    // 2. updatedAt が同じ場合、手動リストの順序を優先
    const ia = pathToIndex.has(a.path) ? pathToIndex.get(a.path)! : NEW_ARTICLE_PATHS.length;
    const ib = pathToIndex.has(b.path) ? pathToIndex.get(b.path)! : NEW_ARTICLE_PATHS.length;
    if (ia !== ib) return ia - ib;
    // 3. それでも同じ場合、path のアルファベット順
    return a.path.localeCompare(b.path);
  });
}

const RESEARCH_PATHS = [
  "helper-benefit-finding", "helper-contrast-avoidance", "helper-goal-adjustment",
  "helper-implicit-theory", "helper-mind-wandering", "helper-naive-realism",
  "helper-organization-unsafe", "helper-reality-shock", "helper-reframing-caring",
  "helper-retelling-memory", "helper-self-complexity", "helper-self-criticism-culture",
  "helper-self-effacement-family", "helper-supervision-compassion", "helper-team-communication",
  "helper-wellbeing-not-from", "helper-stress-mindset", "helper-burnout-scale-validity",
  "helper-burnout-occupation", "helper-self-compassion-burnout", "helper-nurse-self-compassion",
  "helper-attachment-self-compassion", "helper-self-compassion-resistance",
  "self-responsibility-thinking",
  "helper-self-compassion-behavior", "helper-msc-program", "helper-self-care-ability",
  "helper-emotional-labor-what", "helper-helplessness", "helper-brain-fatigue",
  "ambivalence-want-to-rest", "emotion-suppression-vs-processing", "fight-flight-freeze",
  "avoidance-maintains-anxiety", "sensitive-to-others-reactions", "thinking-feeling-gap",
  "emotional-granularity", "learned-helplessness-revisited", "ai-verification-fatigue",
  "sudden-bad-memories-intrusive-thoughts", "ai-consultation-psychology", "cbt-support-starting-point",
  "memory-entrance-working-memory", "anger-venting-catharsis", "ego-depletion-willpower",
  "stanford-prison-experiment", "grief-five-stages-model", "maslow-hierarchy-of-needs",
  "true-feelings-unknown",
  "helper-empathy-varies",
  "helper-self-care-reason",
  "helper-self-disclosure",
];

function isResearchArticle(path: string): boolean {
  return RESEARCH_PATHS.some((p) => path.includes(p));
}
/* 偉人・学者から学ぶ:ファイル名を thinker-<人物>-<論点> で作ると自動でこのカテゴリに入る */
function isThinkerArticle(path: string): boolean {
  return path.includes("/articles/thinker-");
}
function isCheckArticle(path: string): boolean {
  // パスが "-check" で終わる、または "-check-" を含むものをチェック系と判定
  // 例: helper-empathy-check, boundary-check, helper-burnout-check
  return /-check(-|$)/.test(path.toLowerCase());
}

type WorryCategory = {
  id: string; phase: string; label: string; desc: string;
  keywords: string[]; exitPath: string; exitLabel: string;
};

const WORRY_CATEGORIES: WorryCategory[] = [
  {
    id: "check", phase: "フェーズ1", label: "まず自分の状態を知りたい",
    desc: "共感疲労チェックやバーンアウトチェックで、今の状態を振り返る",
    keywords: ["empathy", "check", "burnout", "fatigue", "compassion", "diagnosis", "brain"],
    exitPath: "/articles/helper-empathy-check", exitLabel: "共感疲労チェック(20項目・3分)",
  },
  {
    id: "fatigue", phase: "フェーズ1", label: "疲れ・消耗をどうにかしたい",
    desc: "休んでも回復しない、疲れが抜けない",
    keywords: ["fatigue", "burnout", "feels-tired", "case-overload", "night-shift", "brain", "emotional-labor-fatigue"],
    exitPath: "/articles/helper-fatigue-diagnosis", exitLabel: "その疲れ、3タイプのどれ?(10問診断)",
  },
  {
    id: "emotion", phase: "フェーズ2", label: "感情がしんどい・コントロールできない",
    desc: "イライラ・無感情・感情の波が大きい",
    keywords: ["emotional-labor", "labor", "rumination", "irritab", "emotional-labor-fatigue", "decision-fatigue"],
    exitPath: "/articles/emotional-labor-what-pillar", exitLabel: "感情労働が消耗させている理由を知る",
  },
  {
    id: "boundary", phase: "フェーズ2", label: "抱え込み・断れないがつらい",
    desc: "バウンダリーとは?NOが言えない、いつも我慢",
    keywords: ["boundary", "sacrifice", "cannot-say-no", "pulled-by-client", "perfectionism", "boundary-how-to"],
    exitPath: "/articles/helper-cannot-say-no", exitLabel: "断れない人の特徴7つ｜なぜNOが言えないのか",
  },
  {
    id: "quit", phase: "フェーズ3", label: "仕事が限界・辞めたい",
    desc: "辞めていいのか、休職すべきか迷っている",
    keywords: ["quit", "want-to-quit", "resign", "guilty-leave", "guilt-about-leaving", "job-hopping", "complaint-damage", "acting-fatigue", "communication-fatigue", "quit-job"],
    exitPath: "/articles/quit-job-timing", exitLabel: "辞めるタイミングがわからないとき——判断の軸を整理する",
  },
  {
    id: "selfblame", phase: "フェーズ3", label: "自分を責めてしまう",
    desc: "インポスター症候群・自己否定・無力感",
    keywords: ["self-compassion", "helplessness", "self-criticism", "guilt", "self-blame", "impostor"],
    exitPath: "/articles/helper-self-blame-landing", exitLabel: "自分を責めてしまう理由を知る",
  },
  {
    id: "career", phase: "フェーズ4", label: "続けるか・離れるか迷っている",
    desc: "復職・転職・このままでいいのか",
    keywords: ["return", "absence", "consider-leave", "career-stagnation", "aptitude-doubt", "burnout-recovery", "signs-to-rest"],
    exitPath: "/articles/helper-career-decision", exitLabel: "続けるか・離れるかで迷っているときに読む",
  },
  {
    id: "counseling", phase: "フェーズ4", label: "カウンセリングを考えている",
    desc: "相談したいけど迷っている、どんな時間になるか",
    keywords: ["counseling", "counselling", "cannot-seek", "resistance-to-counseling", "receiving-counseling"],
    exitPath: "/articles/helper-counseling-landing", exitLabel: "受ける前に知っておきたいこと",
  },
];

type ShindoCard = { label: string; icon: string; keywords: string[] };

const SHINDO_CARDS: ShindoCard[] = [
  { label: "疲れが取れない",          icon: "BatteryLow",   keywords: ["fatigue", "empathy", "rest", "recovery", "burnout"] },
  { label: "辞めたい",                icon: "LogOut",       keywords: ["quit", "resign", "guilty-leave", "career", "closure", "acting-fatigue", "communication-fatigue", "quit-job"] },
  { label: "利用者を抱え込みすぎる",   icon: "Layers",       keywords: ["overwork", "boundary", "sacrifice", "involve"] },
  { label: "人間関係がつらい",         icon: "Users",        keywords: ["workplace", "team", "boss", "harassment", "human", "boss-stress"] },
  { label: "休みたいのに休めない",     icon: "Moon",         keywords: ["rest", "absence", "leave", "return", "guilt"] },
  { label: "復職・続けるか迷う",       icon: "RotateCcw",    keywords: ["return", "transfer", "repeat", "suitable", "absence", "career-stagnation", "job-hopping", "aptitude-doubt", "consider-leave", "want-to-quit", "counseling-when-quitting", "burnout-vs-depression", "burnout-recovery", "signs-to-rest", "guilt-about-leaving", "social-worker-dilem", "burnout-what-to-do"] },
  { label: "なぜこうなるか理解したい", icon: "FlaskConical",  keywords: ["research"] },
];

/* 状態を選んだときの「はじめの5本」(読む順)。1〜3本目=いま整える、4〜5本目=理由を知る */
type ShindoPick = { path: string; kind: "整える" | "理由を知る" };
const SHINDO_PICKS: Record<string, { lead: string; picks: ShindoPick[] }> = {
  "疲れが取れない": {
    lead: "休んでも疲れが抜けないときは、休み方だけでなく、回復を妨げているものが残っていることがあります。まず今日からできることを3本、そのあとに理由を知る2本です。",
    picks: STATE_PICK_PATHS.fatigue.map((path, i) => ({ path, kind: pickKind(i) })),
  },
  "利用者を抱え込みすぎる": {
    lead: "抱え込みは、性格の問題というより、役割や責任の線があいまいになる構造から起きることがあります。まず手放し方・伝え方を3本、そのあとに構造を知る2本です。",
    picks: STATE_PICK_PATHS.carry.map((path, i) => ({ path, kind: pickKind(i) })),
  },
  "辞めたい": {
    lead: "結論を急がず、まず「何が限界なのか」を分けて考えてみる5本です。職場そのものなのか、働き方や役割なのかで、次の一手は変わります。",
    picks: STATE_PICK_PATHS.quit.map((path, i) => ({ path, kind: pickKind(i) })),
  },
  "なぜこうなるか理解したい": {
    lead: "しんどさを言葉にできないときは、考えが足りないのではなく、整理する枠組みが見つかっていないだけのこともあります。まず今の状態を確かめる3本、そのあとに構造を知る2本です。",
    picks: STATE_PICK_PATHS.lost.map((path, i) => ({ path, kind: pickKind(i) })),
  },
};

type Category = { id: string; label: string; keywords: string[]; isCheck?: boolean; isResearch?: boolean };

const CATEGORIES: Category[] = [
  { id: "research",   label: "研究から読む",   keywords: ["research"],                                        isResearch: true },
  { id: "check",      label: "セルフチェック", keywords: ["check"],                                           isCheck: true },
  { id: "compassion", label: "共感疲労",       keywords: ["empathy", "compassion", "secondary", "fatigue"] },
  { id: "burnout",    label: "バーンアウト",   keywords: ["burnout", "burn-out", "signs"] },
  { id: "labor",      label: "感情労働",       keywords: ["emotional-labor", "labor"] },
  { id: "boundary",   label: "境界線",         keywords: ["boundary", "overwork", "sacrifice"] },
  { id: "workplace",  label: "人間関係",       keywords: ["workplace", "team", "boss", "harassment", "human", "boss-stress"] },
  { id: "quit",       label: "辞めたい",       keywords: ["quit", "resign", "guilty-leave", "quit-job", "acting-fatigue", "communication-fatigue"] },
  { id: "absence",    label: "休職・復職",     keywords: ["absence", "return", "leave"] },
  { id: "career",     label: "キャリア",       keywords: ["career", "closure", "repeat", "suitable"] },
  { id: "recovery",   label: "回復・ケア",     keywords: ["recovery", "rest", "self-care", "coping"] },
  { id: "job",        label: "職種別",         keywords: ["nurse", "caregiver", "teacher", "school", "nursery", "welfare"] },
  { id: "counseling", label: "カウンセリング", keywords: ["counseling", "counselling"] },
];

function getCategoryForArticle(path: string): Category {
  const p = path.toLowerCase();
  if (isResearchArticle(p)) return { id: "research", label: "しんどさの正体", keywords: [], isResearch: true };
  if (isThinkerArticle(p)) return { id: "thinker", label: "偉人・学者から学ぶ", keywords: [] };
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => p.includes(kw))) return cat;
  }
  return { id: "other", label: "支援職", keywords: [] };
}

const TOOLS = [
  { path: "/articles/self-value-check",            title: "条件付き自己価値チェック｜あなたの「存在許可証」を可視化する",                        desc: "「役に立たないと価値がない」「何者かにならないと不安」——あなたが自分に課している条件を4軸24問で可視化。",              tag: "4軸・24問",       color: "#f59e0b" },
  { path: "/articles/self-function-check",         title: "自己機能チェック｜「感じる・望む・選ぶ・気づく」の状態を確認",                        desc: "「自分が何を感じているかわからない」「何がしたいかわからない」——4つの働きを20項目で確認し、弱っている機能がわかります。",  tag: "4機能・20問",     color: "#7EB8A4" },
  { path: "/articles/secondary-trauma-check",       title: "二次受傷チェック｜代理受傷・二次的外傷性ストレスのサインを確認",                    desc: "利用者のつらい話が頭から離れない、ケースを避けたくなる、眠れない——思い出す・避ける・気が張るの3つの反応を15項目で確認します。", tag: "3反応・15問",     color: "#60a5fa" },
  { path: "/articles/messiah-complex-check",       title: "メサイアコンプレックス診断｜救世主症候群の傾向を4タイプで確認",                       desc: "「放っておけない」「自分がやらなければ」「役に立たないと価値がない」——救世主症候群の傾向を20項目で確認し、どこが強いかと緩め方がわかります。", tag: "4傾向・20問",     color: "#f59e0b" },
  { path: "/articles/psychosomatic-check",         title: "ストレスによる体の症状チェック｜心身症のサインを部位別に確認",                        desc: "胃腸・頭と首肩・のどと胸・自律神経と睡眠——ストレスが体のどこに出ているかを20項目で確認。受診を優先したいサインもチェックできます。", tag: "5領域・20問",     color: "#8FAF9F" },
  { path: "/articles/big-five-check",              title: "ビッグファイブ診断｜あなたの「消耗パターン」を知る",                                  desc: "協調性・誠実性・開放性・外向性・感受性の5因子から、今の消耗の構造を解析。10問・レーダーチャート・7タイプ対応。",    tag: "5因子・10問",     color: "#c084fc" },
  { path: "/articles/helper-status-check",         title: "支援職のための現在地チェック",                                                        desc: "感情・抱え込み・職場・体の4軸12項目でトグル式に確認。今の自分の状態をそっと言語化できます。",                      tag: "4軸・12問",       color: "#7EB8A4" },
  { path: "/articles/helper-boundary-board",       title: "境界線・脱フュージョンボード",                                                        desc: "感情の巻き込まれ度と自責・罪悪感をスライダーで調整。ベン図で境界線の状態をリアルタイム可視化。",                    tag: "スライダー式",     color: "#c084fc" },
  { path: "/articles/helper-jdr-balance",          title: "JD-Rバランスシミュレーター",                                                          desc: "仕事の要求と資源のバランスをシーソーで可視化。バーンアウトリスクと具体的な対処法を確認できます。",                  tag: "JD-Rモデル",      color: "#fb923c" },
  { path: "/articles/helper-mabi-radar",           title: "支援職の消耗を4つの領域で振り返るセルフチェック",                                                         desc: "共感疲労・過剰適応・組織葛藤・身体消耗の4つの領域に点数を付け、図で振り返ります。",                tag: "4領域・スライダー式", color: "#60a5fa" },
  { path: "/articles/helper-thinking-check",       title: "「考え方のクセ」現在地チェック",                                                      desc: "完璧主義・すべき思考・自己関連づけなど、支援職に多い8つの認知のクセを24項目で確認。リフレーミング付き。",            tag: "8カテゴリ・24問",  color: "#a78bfa" },
  { path: "/articles/impostor-check-20",           title: "「自分の頑張りを認められない」インポスター症候群チェック",                            desc: "「いつかバレる」「運が良かっただけ」——できているのに自信が持てない状態を20項目・5軸で確認。",                      tag: "5軸・20問",        color: "#c084fc" },
  { path: "/articles/helper-attachment-check",     title: "「人との距離感」現在地チェック",                                                      desc: "見捨てられ不安・自己犠牲・回避・境界線の曖昧さ——支援職に多い愛着スタイルの8パターンを24項目でチェック。",          tag: "愛着スタイル",     color: "#f472b6" },
  { path: "/articles/helper-self-compassion-check",title: "セルフ・コンパッション反応チェック｜8場面で「自分への思いやり」を確認する",           desc: "つらい場面で自分をどう扱うか——支援職の8つの場面で、いちばん近い反応を1つずつ選んで確認。Neff(2003)の3要素を参考に独自作成。", tag: "8場面・選択式",    color: "#8FAF9F" },
  { path: "/articles/helper-empathy-check",        title: "共感疲労チェック｜支援職のための20項目診断",                                          desc: "利用者のことが頭から離れない、仕事後も気持ちが切り替わらない——20項目から共感疲労の消耗度を3分で確認。",                tag: "20問・3分",        color: "#8FAF9F" },
  { path: "/articles/helper-brain-fatigue-check",  title: "脳疲労セルフチェック｜支援職のための20項目診断",                                      desc: "「頭が回らない」「休んでも疲れが抜けない」——脳疲労の症状20項目から今の状態を3分で確認できます。",                      tag: "20問・3分",        color: "#7EB8A4" },
  { path: "/articles/helper-wellbeing-check",   title: "支援職の心の充実度チェック｜5つの軸で「いま少なめなところ」を振り返る",               desc: "気持ち・夢中・つながり・意味・できた感の5つの軸で、いま当てはまりが少なめなところを20項目で振り返ります。",   tag: "5軸・20問",       color: "#c084fc" },
  { path: "/articles/emptiness-check",           title: "空虚感チェック｜心が空っぽな感じはどこから？",                                      desc: "「心が空っぽ」「何も感じない」——感情・意味・身体・自分の4つの側面を16項目で確認。",                     tag: "4側面・16問",     color: "#a78bfa" },
  { path: "/articles/burnout-recovery-stage-check", title: "燃え尽き症候群の回復段階チェック｜今どの段階？",                                 desc: "休養・整理・再構築・維持の4つの段階のうち、いまの自分がどこにいるかを20項目で振り返ります。",           tag: "4段階・20問",     color: "#60a5fa" },
  { path: "/articles/counseling-matching-check", title: "このカウンセリングが合う人・合わない人チェック",                                    desc: "いしずえのカウンセリングが合うかどうかを10項目で確認します。",                                         tag: "10問",            color: "#f59e0b" },
  { path: "/articles/working-os-check",            title: "「働き方のOS」診断",                                                                  desc: "なぜ働いているのに満たされないのか。ライス・ライフ・ライトの3軸で消耗の構造を可視化。レーダーチャート付き・全12問。",  tag: "3軸・12問",        color: "#7EB8A4" },
] as const;

/* -------------------------------------------------------------------------- */
/*  タブ構造を再編:3つの大グループに整理                                        */
/*  - 整える(action指向): しんどさ / ツール / 新着                              */
/*  - 知る(learning指向): テーマ / 研究                                         */
/*  - 全部見る: 一覧                                                            */
/* -------------------------------------------------------------------------- */
type TabGroup = "action" | "learn" | "all";
type TabId = "shindo" | "tools" | "new" | "theme" | "research" | "thinkers" | "all";

const TAB_GROUPS: { id: TabGroup; label: string; desc: string; subs: { id: TabId; label: string }[] }[] = [
  {
    id: "action",
    label: "いま整える",
    desc: "今のしんどさから探す・セルフチェックで状態を可視化",
    subs: [
      { id: "shindo", label: "しんどさから" },
      { id: "tools",  label: "セルフチェック" },
      { id: "new",    label: "新着" },
    ],
  },
  {
    id: "learn",
    label: "知る・理解する",
    desc: "テーマ別の解説・心理学研究・偉人や学者の思想から構造を理解する",
    subs: [
      { id: "theme",    label: "テーマ別" },
      { id: "research", label: "心理学から" },
      { id: "thinkers", label: "偉人・学者から" },
    ],
  },
  {
    id: "all",
    label: "すべて見る",
    desc: "記事一覧",
    subs: [
      { id: "all", label: "すべての記事" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  URL パラメータ(?q=検索語 / ?tab=タブ)                                       */
/*  - q: 記事検索の検索語。共有・ブラウザの戻る/進むで復元できる                      */
/*  - tab: 開くタブ(例: /articles?tab=tools)。既定のタブのときは URL に出さない      */
/* -------------------------------------------------------------------------- */

const SEARCH_DEBOUNCE_MS = 500;   // GA4 の site_search 計測と同じ間隔
const MAX_QUERY_LENGTH = 100;
const DEFAULT_TAB: TabId = "shindo";
const ALL_TABS: string[] = TAB_GROUPS.flatMap((g) => g.subs.map((sub) => sub.id));

/** 検索語を整える(制御文字を空白に・前後の空白を除く・長さの上限) */
const normalizeQuery = (raw: string | null): string =>
  (raw ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, MAX_QUERY_LENGTH).trim();

/** 不明な tab 値は既定のタブに戻す */
const parseTab = (raw: string | null): TabId => (raw !== null && ALL_TABS.includes(raw) ? (raw as TabId) : DEFAULT_TAB);

const groupOfTab = (tab: TabId): TabGroup =>
  TAB_GROUPS.find((g) => g.subs.some((sub) => sub.id === tab))?.id ?? "action";

/** パラメータの中身だけを比べる(順序・エンコード方法の違いは無視) */
const paramsKey = (p: URLSearchParams): string => {
  const c = new URLSearchParams(p);
  c.sort();
  return c.toString();
};

type ThemeSection = { label: string; keywords: string[] };
type ThemeLayer   = { id: string; label: string; desc: string; sections: ThemeSection[] };

const THEME_LAYERS: ThemeLayer[] = [
  {
    id: "check",
    label: "診断・チェック",
    desc: "今の自分の状態を可視化するセルフチェック",
    sections: [
      {
        label: "消耗・疲労のチェック",
        keywords: ["empathy-check", "fatigue-check", "brain-fatigue-check", "burnout-check", "stress-check-tool", "depression-check", "emotional-numbness-check", "emotional-labor-check", "workplace-stress-check"],
      },
      {
        label: "心理パターンのチェック",
        keywords: ["impostor-check", "attachment-check", "thinking-check", "boundary-check", "self-compassion-check", "self-value-check", "self-function-check", "abandonment-anxiety-check", "other-axis-check", "values-mismatch-check"],
      },
      {
        label: "状況・適性のチェック",
        keywords: ["quit-timing-check", "helper-status-check", "big-five-check", "working-os-check", "secondary-trauma-check"],
      },
    ],
  },
  {
    id: "exhaustion", label: "消耗を理解する", desc: "なぜ疲れるのか、消耗の構造を整理した記事",
    sections: [
      { label: "セルフチェック",    keywords: ["check"] },
      { label: "共感疲労・二次受傷",keywords: ["empathy", "secondary", "compassion", "fatigue", "feels-tired", "counselor-exhaustion", "aptitude-doubt"] },
      { label: "バーンアウト",      keywords: ["burnout", "burn-out", "signs"] },
      { label: "感情労働・過重負担", keywords: ["emotional-labor", "labor", "case-overload", "case-manager", "night-shift", "overwork", "emotional-labor-fatigue"] },
      { label: "休息・回復・思考",  keywords: ["rest", "recovery", "self-care", "coping", "rumination", "thinking-patterns", "jdr-balance", "rest-importance", "rest-types"] },
    ],
  },
  {
    id: "relationship", label: "抱え込み・境界線・職場", desc: "断れない、職場の人間関係による消耗を整理した記事",
    sections: [
      { label: "境界線・抱え込み",  keywords: ["boundary", "overwork", "sacrifice", "cannot-say-no", "pulled-by-client", "guilt-about-suffering", "perfectionism", "social-worker-dilem", "boundary-how-to", "helper-cannot-say-no"] },
      { label: "職場・人間関係",    keywords: ["workplace", "team", "boss", "harassment", "human", "boss-stress"] },
      { label: "職種別",            keywords: ["nurse", "caregiver", "teacher", "school", "nursery", "welfare"] },
      { label: "カウンセリング活用", keywords: ["counseling", "counselling", "cannot-seek"] },
    ],
  },
  {
    id: "career", label: "辞めたい・続けられない", desc: "辞めたい・休職・復職の葛藤に向き合う記事",
    sections: [
      { label: "辞めたい・退職",   keywords: ["quit", "resign", "guilty-leave", "guilt-about-leaving", "job-hopping", "complaint-damage", "want-to-quit", "acting-fatigue", "communication-fatigue", "quit-job"] },
      { label: "休職・復職",       keywords: ["absence", "return", "leave", "consider-leave", "signs-to-rest", "counseling-when-quitting", "burnout-recovery", "burnout-what-to-do"] },
      { label: "キャリア・閉塞感", keywords: ["career", "closure", "repeat", "suitable"] },
    ],
  },
];

type ResearchSection = { label: string; desc: string; paths: string[] };

const RESEARCH_SECTIONS: ResearchSection[] = [
  { label: "気持ちと体の反応｜感じ方・向き合い方", desc: "矛盾する気持ち、抑える・整理する、固まる・避ける、突然よみがえる記憶——感情と体の反応を心理学から解説した記事", paths: ["ambivalence-want-to-rest", "emotion-suppression-vs-processing", "fight-flight-freeze", "avoidance-maintains-anxiety", "sensitive-to-others-reactions", "thinking-feeling-gap", "emotional-granularity", "ai-verification-fatigue", "sudden-bad-memories-intrusive-thoughts", "learned-helplessness-revisited", "cbt-support-starting-point", "anger-venting-catharsis", "true-feelings-unknown", "helper-empathy-varies", "helper-self-disclosure"] },
  { label: "消耗の正体｜なぜ疲れるのか", desc: "「なぜこんなに疲れるのか」——消耗が起きる構造を心理学から解説した記事", paths: ["helper-organization-unsafe", "helper-self-complexity", "helper-mind-wandering", "helper-stress-mindset", "helper-team-communication", "helper-emotional-labor-what", "helper-helplessness", "helper-brain-fatigue", "helper-empathy-fatigue", "helper-secondary-trauma", "helper-decision-fatigue", "helper-overwork", "helper-night-shift-mental-health", "helper-case-overload", "emotional-labor-fatigue", "care-worker-mental-fatigue", "empathy-fatigue-vs-secondary-trauma", "ego-depletion-willpower"] },
  { label: "抜け出せない思考｜やめられない・考えすぎ", desc: "「頭から離れない」「自分を責めてしまう」——抜け出せない思考パターンの正体", paths: ["self-responsibility-thinking", "ai-consultation-psychology", "helper-contrast-avoidance", "helper-self-criticism-culture", "helper-implicit-theory", "helper-naive-realism", "helper-self-effacement-family", "helper-wellbeing-not-from"] },
  { label: "辞めたい・休職を考えたとき", desc: "「もう限界かもしれない」「休んでいいのか」——判断を整理するための記事", paths: ["helper-want-to-quit", "helper-consider-leave", "helper-caregiver-burnout", "helper-guilt-about-leaving", "helper-leave-of-absence-hesitation", "helper-signs-to-rest", "helper-return-to-work-fear", "helper-counseling-when-quitting", "helper-career-stagnation"] },
  { label: "回復と立て直し｜どう戻るか", desc: "つらい経験から回復し、意味を見出し、立て直していくプロセス", paths: ["helper-benefit-finding", "helper-retelling-memory", "helper-reframing-caring", "helper-supervision-compassion", "helper-goal-adjustment", "helper-reality-shock", "helper-burnout-scale-validity", "helper-burnout-occupation", "helper-self-compassion-burnout", "helper-nurse-self-compassion", "helper-attachment-self-compassion", "helper-self-compassion-resistance", "helper-self-compassion-behavior", "helper-msc-program", "helper-self-care-ability", "helper-burnout-recovery", "helper-mental-recovery", "helper-rest-types", "helper-rest-importance", "helper-stress-coping", "helper-compassion-fatigue-practice", "empathy-fatigue-recovery", "helper-burnout-what-to-do", "helper-burnout-signs", "compassion-fatigue-coping", "care-worker-burnout", "grief-five-stages-model", "maslow-hierarchy-of-needs", "helper-self-care-reason"] },
  { label: "抱え込み・境界線", desc: "「断れない」「巻き込まれすぎる」——境界線が曖昧になる構造と、抜け出すための方法", paths: ["helper-pulled-by-client", "helper-cannot-say-no", "helper-boundary", "helper-boundary-how-to", "empathy-fatigue-boundary", "helper-guilt-about-suffering", "helper-perfectionism", "helper-social-worker-dilem", "helper-stop-self-sacrifice"] },
  { label: "人間関係・職場ストレス", desc: "上司・同僚・組織との関係で消耗しているとき", paths: ["helper-boss-stress", "helper-complaint-damage", "helper-harassment-gray-zone", "helper-workplace-stress", "helper-team-fatigue", "nursery-teacher-relationship-stress", "welfare-worker-relationship-counseling", "stanford-prison-experiment"] },
  { label: "職種別｜看護師・介護・保育・教師", desc: "職種特有の消耗と、それぞれに合った対処を解説した記事", paths: ["memory-entrance-working-memory", "nurse-compassion-fatigue", "nurse-emotional-exhaustion", "nurse-emotional-labor-hard", "nursery-teacher-limit", "nursery-teacher-self-blame-development", "school-counselor-loneliness", "teacher-mental-health", "teacher-mental-health-limit", "empathy-fatigue-by-job-type", "compassion-fatigue-diagnosis", "helper-aptitude-doubt", "helper-burnout-vs-depression", "compassion-fatigue-vs-depression"] },
  { label: "カウンセリング・相談を考えているとき", desc: "「相談してもいいのか」「どこに行けばいいか」——一歩を踏み出すための記事", paths: ["helper-counseling", "helper-online-counseling", "teacher-online-counseling", "helper-receiving-counseling", "helper-resistance-to-counseling", "helper-cannot-seek"] },
];

function getArticlesForSection(keywords: string[], isCheckSection: boolean = false) {
  return articles.filter((a) => {
    // リサーチ記事・偉人記事は常に除外
    if (isResearchArticle(a.path) || isThinkerArticle(a.path)) return false;
    // チェック記事は「診断・チェック」レイヤーでのみ表示
    if (!isCheckSection && isCheckArticle(a.path)) return false;
    // キーワードマッチ確認
    return keywords.some((kw) => a.path.toLowerCase().includes(kw));
  });
}
type ThinkerSection = { label: string; desc: string; keys: string[] };

/* keys = 記事パスに含まれる人物名(thinker-<key>-...) */
const THINKER_SECTIONS: ThinkerSection[] = [
  { label: "自己と自己価値",       desc: "「本当の自分」と、条件つきの自己価値をめぐる思想",       keys: ["kierkegaard", "rogers", "james", "fromm", "winnicott", "kohut", "pepin", "zhuangzi", "brown"] },
  { label: "空虚と意味",           desc: "満たされなさ、やりがい、生きる意味をめぐる思想",         keys: ["baudelaire", "frankl", "csikszentmihalyi", "deci"] },
  { label: "他人軸・比較・思い込み", desc: "人の目、比較、決めつけから距離をとるための思想",         keys: ["epictetus", "adler", "girard", "diogenes", "horney", "pyrrho", "krishnamurti", "doi", "soseki", "seligman"] },
  { label: "支援と他者",           desc: "人を支えること、他者と向き合うことの難しさをめぐる思想", keys: ["dostoevsky", "nietzsche", "schmidbauer", "hochschild", "saint-exupery", "kant", "weil", "levinas", "derrida", "bourdieu", "marcus", "aristotle"] },
  { label: "疲れ・反芻・休息",     desc: "考えすぎ、眠れなさ、休み方をめぐる思想と研究",           keys: ["russell", "holmes", "dalton-smith", "vanderbilt", "kross", "takuan", "bachelard", "cioran", "pascal", "chomei", "maslach", "seneca", "pieper"] },
  { label: "心とからだ",           desc: "からだの感覚と心のつながりをめぐる思想",                 keys: ["ikemi", "nishida", "upanishad", "merleau-ponty"] },
  { label: "カウンセリングそのもの", desc: "問いを通して考えを引き出す、対話の原点",                 keys: ["socrates"] },
];
function getThinkerArticlesForSection(keys: string[]) {
  return articles.filter((a) => isThinkerArticle(a.path) && keys.some((k) => a.path.includes(`/articles/thinker-${k}`)));
}

function getResearchArticlesForSection(paths: string[]) {
  return articles.filter((a) => paths.some((p) => a.path.includes(p)));
}
function getUnclassified() {
  const all = THEME_LAYERS.flatMap((l) => l.sections.flatMap((s) => s.keywords));
  return articles.filter((a) => !all.some((kw) => a.path.toLowerCase().includes(kw)) && !isResearchArticle(a.path) && !isThinkerArticle(a.path));
}

/**
 * 長い一覧(すべて・新着順・検索結果)を、はじめは30本だけ出し、「もっと見る」で30本ずつ足す(2026-11-29)。
 * 全278本を一度に描くとスマホで開くのが重くなるため。カードの出現アニメーションも付けない。
 */
const LIST_STEP = 30;
function PagedArticleList({ items, showNew = true, storeKey }: { items: typeof articles; showNew?: boolean; storeKey: string }) {
  // 記事を読んで「戻る」で帰ってきたとき、開いていた本数まで出し直す(スクロール位置の復元のため)
  const ssKey = `ishizue_articles_count:${storeKey}`;
  const [count, setCount] = useState(() => {
    try { const v = Number(sessionStorage.getItem(ssKey)); return v > LIST_STEP ? v : LIST_STEP; } catch { return LIST_STEP; }
  });
  useEffect(() => { try { sessionStorage.setItem(ssKey, String(count)); } catch { /* noop */ } }, [ssKey, count]);
  const shown = items.slice(0, count);
  const rest = items.length - shown.length;
  const [flashAt, setFlashAt] = useState(-1); // 「もっと見る」で足された最初のカードの番号
  return (
    <>
      {shown.map((a, i) => i === flashAt
        ? <div key={a.path} className="ish-flash rounded-xl"><ArticleCard article={a} showNew={showNew} plain /></div>
        : <ArticleCard key={a.path} article={a} showNew={showNew} plain />)}
      {rest > 0 && (
        <button
          type="button"
          onClick={() => { setFlashAt(count); setCount((c) => c + LIST_STEP); }}
          className="w-full mt-3 min-h-[48px] rounded-xl border border-stone-200 bg-white text-sm text-stone-600 hover:bg-stone-50 transition-colors"
        >
          もっと見る（残り {rest} 本）
        </button>
      )}
    </>
  );
}

/**
 * 検索0件のときに出す「近い言葉で見つかった記事」。
 * 言い換え辞書(src/data/searchSynonyms.ts、運営者用の本文検索と共通)で、入力した語と同じグループの言葉に広げ、
 * タイトルに一致した記事を最大3本だけ返す(説明文は、ついでに触れているだけの記事まで拾うため使わない)。辞書にない語では何も出さない(関連の薄い記事を無理に出さない)。
 */
function relatedBySynonyms(q: string): { terms: string[]; items: typeof articles } {
  if (q.length < 2) return { terms: [], items: [] };
  const extra = new Set<string>();
  for (const group of SEARCH_SYNONYMS) {
    if (group.some((t) => q.includes(t) || t.includes(q))) group.forEach((t) => { if (t !== q) extra.add(t); });
  }
  const terms = [...extra];
  if (terms.length === 0) return { terms: [], items: [] };
  const hits = articles.filter((a) => a.path.startsWith("/articles/") && terms.some((t) => a.title.includes(t)));
  const used = terms.filter((t) => hits.slice(0, 3).some((a) => a.title.includes(t)));
  return { terms: used, items: hits.slice(0, 3) };
}

function ArticleCard({ article, showNew, plain }: { article: typeof articles[0]; showNew?: boolean; plain?: boolean }) {
  const cat = getCategoryForArticle(article.path);
  const isNew = showNew && NEW_BADGE_PATHS.has(article.path);
  // 記事カードには出現アニメーションを付けない(2026-11-29)。
  // 付けると、出るまでの間(透明のあいだ)タップしても開けず、数が多いとスマホで重くなるため。
  void plain;
  return (
    <div className="art-list-card">
      <Link
        to={article.path}
        // 枠の色の変化は CSS の hover だけで行う(JS のマウス処理を付けない。スマホで1回目のタップが「ホバー」扱いになるのを避けるため)
        className={`group flex items-start gap-3 bg-white border border-stone-100 rounded-xl p-4 hover:shadow-sm transition-all duration-200 ${cat.isResearch ? "hover:border-sky-300" : "hover:border-[#8FAF9F]/60"}`}
        itemScope itemType="https://schema.org/Article"
      >
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
          style={{ background: cat.isResearch ? "#e0f2fe" : cat.isCheck ? `${SAGE}20` : `${SAGE}0d`, color: cat.isResearch ? "#0369a1" : SAGE }}
          aria-hidden="true"
        >
          {cat.isResearch ? <FlaskConical className="w-4 h-4" /> : cat.isCheck ? <ClipboardList className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
        </div>
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-block text-[10px] tracking-[0.15em] font-medium px-2 py-0.5 rounded-full" style={{ color: cat.isResearch ? "#0369a1" : SAGE, background: cat.isResearch ? "#e0f2fe" : `${SAGE}12` }}>
              {cat.label}
            </span>
            {isNew && (
              <span className="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${SAGE}25`, color: SAGE }}>NEW</span>
            )}
          </div>
          <p className="text-[15px] font-medium text-stone-800 group-hover:text-stone-900 leading-snug transition-colors" style={{ fontFamily: "'Noto Serif JP', serif" }} itemProp="name">
            {article.title}
          </p>
          <p className="text-[12.5px] text-stone-500 leading-relaxed line-clamp-2" itemProp="description">{article.description}</p>
        </div>
        <ChevronRight className="flex-shrink-0 w-4 h-4 text-stone-300 group-hover:text-[#8FAF9F] mt-1 transition-colors" />
      </Link>
    </div>
  );
}

let openedBefore = false;   // このタブで、チェックだけのページを一度開いたか(記事から「戻る」と、開いたばかりを見分ける)

export default function Articles() {
  // タブ状態:グループ+サブタブの2階層
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = parseTab(searchParams.get("tab"));
  const initialQuery = normalizeQuery(searchParams.get("q"));
  const [activeGroup, setActiveGroup] = useState<TabGroup>(() => groupOfTab(initialTab));
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
  const [activeShindo, setActiveShindo] = useBackState<ShindoCard | null>("shindo", null);   // 「戻る」で選んでいたカードに戻す
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [worryViewMode, setWorryViewMode] = useBackState<"grid" | "list">("worryView", "grid");
  const [showFloatingLine, setShowFloatingLine] = useState(false);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const reduceMotion = useReducedMotion();
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --- URL(?q= / ?tab=)との同期 ---
  const urlTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const composingRef = useRef(false);                        // IME 変換中
  const syncedQueryRef = useRef(initialQuery);               // URL に書いた(または URL から読んだ)検索語
  const syncedTabRef = useRef<TabId>(initialTab);            // 同じく、タブ
  const setSearchParamsRef = useRef(setSearchParams);
  setSearchParamsRef.current = setSearchParams;

  /** URL の q / tab を書き換える。他のパラメータは残し、履歴は積まない(replace) */
  const writeUrl = (changes: { q?: string; tab?: TabId }) => {
    const current = new URLSearchParams(window.location.search);
    const next = new URLSearchParams(window.location.search);
    if (changes.q !== undefined) {
      next.delete("q");
      if (changes.q) next.set("q", changes.q);
      syncedQueryRef.current = changes.q;
    }
    if (changes.tab !== undefined) {
      next.delete("tab");
      if (changes.tab !== DEFAULT_TAB) next.set("tab", changes.tab);
      syncedTabRef.current = changes.tab;
    }
    if (paramsKey(next) === paramsKey(current)) return;
    setSearchParamsRef.current(next, { replace: true });
  };

  /** 入力のたびに呼ぶ。空になったら q をすぐ消し、入力があれば 500ms 後に URL へ反映する */
  const scheduleQueryUpdate = (raw: string) => {
    if (urlTimerRef.current) { clearTimeout(urlTimerRef.current); urlTimerRef.current = null; }
    const q = normalizeQuery(raw);
    if (!q) { writeUrl({ q: "" }); return; }
    urlTimerRef.current = setTimeout(() => {
      urlTimerRef.current = null;
      if (composingRef.current) return;   // IME 変換中は書かない(確定時にもう一度予約する)
      writeUrl({ q });
    }, SEARCH_DEBOUNCE_MS);
  };

  /** 待機中の URL 更新をすぐ反映する(記事を開く直前に呼び、「戻る」で検索結果を復元できるようにする) */
  const flushQueryUpdate = () => {
    if (urlTimerRef.current) { clearTimeout(urlTimerRef.current); urlTimerRef.current = null; }
    if (!composingRef.current) writeUrl({ q: normalizeQuery(searchQuery) });
  };

  const clearSearch = () => {
    if (urlTimerRef.current) { clearTimeout(urlTimerRef.current); urlTimerRef.current = null; }
    setSearchQuery("");
    writeUrl({ q: "" });
  };

  const selectTab = (tab: TabId) => {
    setActiveTab(tab);
    setActiveGroup(groupOfTab(tab));
    writeUrl({ tab });
  };

  // 読み込み時: 不正な値(空白だけの q、長すぎる q、不明な tab など)を URL からも取り除く
  useEffect(() => {
    writeUrl({ q: initialQuery, tab: initialTab });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // LINEのメニューから来たとき(/articles?tab=tools#self-check)だけ:チェックだけのページとして一番上から始め、記事から「戻る」ときは見ていた位置に戻す
  const { hash: urlHash, key: historyKey } = useLocation();
  const checkOnly = urlHash === "#self-check" && activeTab === "tools" && !searchQuery.trim();
  const [backY] = useState(() => {   // 描画前に読む(描画後は、位置の記録が上書きされるため)
    if (typeof window === "undefined" || urlHash !== "#self-check" || (!openedBefore && isFreshDocumentLoad())) return 0;   // 開いたばかりなら、必ず一番上から
    try { return Number(sessionStorage.getItem(`ishizue_scroll:${historyKey}`)) || 0; } catch { return 0; }
  });
  useEffect(() => {
    if (urlHash !== "#self-check") return;
    openedBefore = true;
    const go = () => window.scrollTo({ top: backY, left: 0, behavior: "instant" });
    go();
    const raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ブラウザの戻る/進む・外部リンクで URL が変わったとき、検索欄とタブを URL に合わせる
  useEffect(() => {
    const urlQuery = normalizeQuery(searchParams.get("q"));
    const urlTab = parseTab(searchParams.get("tab"));
    if (urlQuery !== syncedQueryRef.current) {
      syncedQueryRef.current = urlQuery;
      if (urlTimerRef.current) { clearTimeout(urlTimerRef.current); urlTimerRef.current = null; }
      setSearchQuery(urlQuery);
    }
    if (urlTab !== syncedTabRef.current) {
      syncedTabRef.current = urlTab;
      setActiveTab(urlTab);
      setActiveGroup(groupOfTab(urlTab));
      setActiveShindo(null);
    }
  }, [searchParams]);

  // スクロール監視:フローティングLINE・スティッキーナビ
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowFloatingLine(y > 600 && y < document.body.scrollHeight - 800);
      setShowStickyNav(y > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // グループ切替時のサブタブ初期化
  const switchGroup = (g: TabGroup) => {
    setActiveGroup(g);
    const firstSub = TAB_GROUPS.find((tg) => tg.id === g)?.subs[0]?.id;
    if (firstSub) { setActiveTab(firstSub); writeUrl({ tab: firstSub }); }
    setActiveShindo(null);
  };

  // 一覧内の記事リンククリックを一括計測(どのタブ・絞り込み・検索から開かれたか)
  const onArticleLinkClick = (e: MouseEvent<HTMLDivElement>) => {
    flushQueryUpdate();
    const link = (e.target as HTMLElement).closest("a");
    const href = link?.getAttribute("href") ?? "";
    if (!href.startsWith("/articles/")) return;
    const section = link?.closest("[data-track-section]")?.getAttribute("data-track-section");
    track("articles_list_article_click", {
      article_path: href,
      from_tab: searchQuery.trim() ? "search" : activeTab,
      shindo: activeShindo?.label ?? "",
      section: section ?? (link?.closest("[data-worry]") ? "worry" : "list"),
    });
  };

  const starterArticles = STARTER_PATHS
    .map((p) => articles.find((a) => a.path === p))
    .filter((a): a is NonNullable<typeof a> => !!a);

  const shindoArticles = activeShindo
    ? activeShindo.icon === "FlaskConical"
      ? articles.filter((a) => isResearchArticle(a.path))
      : articles.filter((a) => activeShindo.keywords.some((kw) => a.path.toLowerCase().includes(kw)))
    : [];

  const sortedByNew = getSortedByNew();
  const currentGroup = TAB_GROUPS.find((tg) => tg.id === activeGroup)!;

  return (
    <>
      <Helmet>
        <title>心理記事｜支援職のメンタル・共感疲労・バーンアウト対策｜こころの相談室 いしずえ</title>
        <meta name="description" content="看護師・介護士・福祉職・心理職など支援職向けの心理記事一覧。共感疲労・バーンアウト・境界線・休職判断を構造的に整理。無料セルフチェック・診断ツール多数。公認心理師・松本龍児監修。" />
        <link rel="canonical" href="https://www.ishizue-counseling.jp/articles" />
      </Helmet>

      <div className="bg-white min-h-screen" onClickCapture={onArticleLinkClick}>

        {/* 前もって作ったHTMLだけに入れる目印(画面が動き出すと消える)。#self-check で開いたとき、ブラウザが途中まで勝手に動くのを防ぎ、一覧に変わる前の内容も見せない */}
        {typeof window === "undefined" && (
          <>
            <style>{"#self-check:target~*{visibility:hidden}"}</style>
            <span id="self-check" style={{ position: "absolute", top: 0, scrollMarginTop: 999 }} />
          </>
        )}

        {/* ========== HERO:3つの入口に集約 ========== */}
        {!checkOnly && <section className="relative bg-[#1A110A] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/50 to-stone-950" />
          <div className="relative max-w-5xl mx-auto px-5 md:px-8 py-14 md:py-20">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-6 max-w-3xl">
              <motion.div variants={fadeUp}>
                <span className="text-[10px] tracking-[0.3em] uppercase font-medium" style={{ color: SAGE }}>Articles</span>
              </motion.div>
              <motion.div variants={fadeUp} className="space-y-3">
                <h1 className="text-3xl md:text-4xl font-light text-white tracking-wide leading-[1.5]" style={{ fontFamily: "'Noto Serif JP', Georgia, serif" }}>
                  心理記事
                </h1>
                <p className="text-stone-300 text-sm md:text-base leading-[2]">
                  支援職のための心理記事を、3つの入口から探せます。<br className="hidden md:block" />
                  今の自分に合った入口を選んでください。
                </p>
              </motion.div>

              {/* 3つの入口カード */}
              <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-2">
                {/* 入口1:状態を知る */}
                <a
                  href="#group-action"
                  onClick={() => { track("articles_entry_click", { entry: "state" }); switchGroup("action"); }}
                  className="group flex flex-col gap-2 p-4 rounded-xl transition-all"
                  style={{ background: `${SAGE}18`, border: `1px solid ${SAGE}40` }}
                >
                  <div className="flex items-center gap-2">
                    <ClipboardList className="w-4 h-4" style={{ color: SAGE }} />
                    <span className="text-[10px] tracking-[0.2em] uppercase font-medium" style={{ color: SAGE }}>01 状態を知る</span>
                  </div>
                  <p className="text-white text-sm font-medium leading-snug" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    まず今の自分を可視化
                  </p>
                  <p className="text-stone-400 text-[12px] leading-relaxed">
                    セルフチェック・しんどさ別の入口
                  </p>
                  <span className="text-[11px] mt-auto pt-1 flex items-center gap-1" style={{ color: SAGE }}>
                    入口を開く <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>

                {/* 入口2:構造を知る */}
                <a
                  href="#group-learn"
                  onClick={() => { track("articles_entry_click", { entry: "structure" }); switchGroup("learn"); }}
                  className="group flex flex-col gap-2 p-4 rounded-xl transition-all"
                  style={{ background: "rgba(125,211,252,0.12)", border: "1px solid rgba(125,211,252,0.3)" }}
                >
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-sky-300" />
                    <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-sky-300">02 構造を知る</span>
                  </div>
                  <p className="text-white text-sm font-medium leading-snug" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    なぜこうなるのか理解する
                  </p>
                  <p className="text-stone-400 text-[12px] leading-relaxed">
                    テーマ別・心理学研究からの解説記事
                  </p>
                  <span className="text-[11px] text-sky-300 mt-auto pt-1 flex items-center gap-1">
                    入口を開く <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>

                {/* 入口3:言葉にできない */}
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLine("articles_hero_line_click")}
                  className="group flex flex-col gap-2 p-4 rounded-xl transition-all"
                  style={{ background: "rgba(6,199,85,0.15)", border: "1px solid rgba(6,199,85,0.4)" }}
                >
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#06C755]" />
                    <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#06C755]">03 言葉にできない</span>
                  </div>
                  <p className="text-white text-sm font-medium leading-snug" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    まず話を聞いてもらう
                  </p>
                  <p className="text-stone-400 text-[12px] leading-relaxed">
                    LINEで状態タイプを送ります(無料・読むだけOK)
                  </p>
                  <span className="text-[11px] text-[#06C755] mt-auto pt-1 flex items-center gap-1">
                    LINEで受け取る <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </a>
              </motion.div>

              {/* 補足説明 */}
              <motion.div variants={fadeUp}>
                <p className="text-[12px] text-stone-400 leading-relaxed mt-1">
                  ※ 全記事・全ツールは無料で読めます。今のしんどさを整理するための入口としてご活用ください。
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>}

        {/* ========== スティッキーミニナビ(モバイル) ========== */}
        <AnimatePresence>
          {showStickyNav && !checkOnly && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-b border-stone-100"
            >
              <div className="flex items-center gap-1 px-3 py-2 overflow-x-auto">
                {TAB_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      track("articles_group_click", { group: g.id, place: "sticky" });
                      switchGroup(g.id);
                      document.getElementById(`group-${g.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      activeGroup === g.id ? "text-white" : "text-stone-500 bg-stone-100"
                    }`}
                    style={activeGroup === g.id ? { background: SAGE } : {}}
                  >
                    {g.label}
                  </button>
                ))}
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLine("articles_sticky_line_click")}
                  className="flex-shrink-0 ml-auto px-3 py-1.5 rounded-full text-xs font-bold text-white inline-flex items-center gap-1"
                  style={{ background: "#06C755" }}
                >
                  <MessageCircle className="w-3 h-3" />LINE
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========== フローティングLINEボタン(モバイル) ========== */}
        <AnimatePresence>
          {showFloatingLine && !checkOnly && (
            <motion.a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLine("articles_floating_line_click")}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className="md:hidden fixed bottom-5 right-4 z-40 inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-white text-xs font-bold shadow-lg"
              style={{ background: "#06C755" }}
              aria-label={ACCEPTING_NEW_CLIENTS ? "LINEで受け取る" : "LINEで再開通知を受け取る"}
            >
              <MessageCircle className="w-4 h-4" />
              {ACCEPTING_NEW_CLIENTS ? "LINEで受け取る" : "再開通知を受け取る"}
            </motion.a>
          )}
        </AnimatePresence>

        {/* ========== メインコンテンツ ========== */}
        <section className="py-8 md:py-12 px-5 md:px-6" itemScope itemType="https://schema.org/CollectionPage">
          <div className="max-w-4xl mx-auto">

            {checkOnly && (
              <div className="mb-7">
                <h1 className="text-2xl md:text-3xl text-stone-800 tracking-wide leading-[1.5]" style={{ fontFamily: "'Noto Serif JP', Georgia, serif" }}>セルフチェック</h1>
                <p className="text-sm text-stone-600 leading-[1.9] mt-2">今の状態を振り返るための入口です。気になるものを、1つ選んでください。</p>
                <p className="text-xs text-stone-500 leading-relaxed mt-1">結果は、病気の診断ではありません。</p>
              </div>
            )}

            {!checkOnly && <>
            {/* 状態から選ぶ(おすすめ5本) */}
            <StatePicker
              onPick={(st) => track("articles_state_pick", { state: st })}
              onAiClick={() => track("articles_state_ai_click", { place: "state_picker" })}
            />

            {/* 検索ボックス */}
            <div className="relative mb-5">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                maxLength={MAX_QUERY_LENGTH}
                onCompositionStart={() => { composingRef.current = true; }}
                onCompositionEnd={(e) => { composingRef.current = false; scheduleQueryUpdate(e.currentTarget.value); }}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  scheduleQueryUpdate(val);
                  if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
                  if (val.trim().length >= 2) {
                    searchTimerRef.current = setTimeout(() => {
                      try { gtag("event", "site_search", { search_term: val.trim() }); } catch (_) { /* noop */ }
                    }, 500);
                  }
                }}
                placeholder="記事を検索(例:共感疲労、境界線、辞めたい)"
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-stone-200 text-sm text-stone-700 placeholder-stone-300 bg-white focus:outline-none focus:border-stone-400 transition-colors"
                aria-label="記事を検索"
              />
              {searchQuery && (
                <button
                  onClick={() => clearSearch()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-stone-600 transition-colors"
                  aria-label="検索をクリア"
                  type="button"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* グループタブ(大カテゴリ) */}
            {!searchQuery.trim() && (
              <div className="mb-3">
                <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-stone-50 border border-stone-100">
                  {TAB_GROUPS.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => { track("articles_group_click", { group: g.id, place: "tabs" }); switchGroup(g.id); }}
                      id={`group-${g.id}`}
                      className={`relative px-3 py-2.5 rounded-xl text-xs md:text-sm font-medium transition-colors ${
                        activeGroup === g.id ? "text-white" : "text-stone-500 hover:text-stone-700"
                      }`}
                    >
                      {activeGroup === g.id && (
                        <motion.span layoutId="articles-group-pill" aria-hidden="true" className="absolute inset-0 rounded-xl shadow-sm"
                          style={{ background: SAGE }} transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 40 }} />
                      )}
                      <span className="relative">{g.label}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[12px] text-stone-400 mt-2 text-center md:text-left leading-relaxed">
                  {currentGroup.desc}
                </p>
              </div>
            )}

            </>}

            {/* サブタブ(2階層目) */}
            {!checkOnly && !searchQuery.trim() && currentGroup.subs.length > 1 && (
              <div className="flex gap-0 mb-6 border-b border-stone-100 overflow-x-auto overflow-y-hidden">
                {currentGroup.subs.map((tab) => {
                  const count =
                    tab.id === "all"      ? articles.length :
                    tab.id === "new"      ? articles.length :
                    tab.id === "tools"    ? TOOLS.length :
                    tab.id === "research" ? new Set(RESEARCH_SECTIONS.flatMap((sec) => getResearchArticlesForSection(sec.paths).map((a) => a.path))).size :
                    tab.id === "thinkers" ? articles.filter((a) => isThinkerArticle(a.path)).length :
                    tab.id === "shindo"   ? articles.length :
                    articles.filter((a) => !isResearchArticle(a.path) && !isThinkerArticle(a.path)).length;
                  return (
                    <button key={tab.id} onClick={() => { track("articles_tab_click", { tab: tab.id }); selectTab(tab.id); setActiveShindo(null); }}
                      className={`relative flex-shrink-0 px-2 sm:px-4 py-3 text-sm font-medium transition-colors border-b-2 border-transparent -mb-px whitespace-nowrap focus:outline-none focus-visible:bg-stone-50 ${activeTab === tab.id ? "text-stone-900" : "text-stone-400 hover:text-stone-600"}`}
                    >
                      {activeTab === tab.id && (
                        <motion.span layoutId="articles-sub-line" aria-hidden="true" className="absolute left-0 right-0 -bottom-[2px] h-[2px]"
                          style={{ background: tab.id === "research" ? "#0369a1" : SAGE }} transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 40 }} />
                      )}
                      {tab.label}
                      {tab.id !== "shindo" && (
                        <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full"
                          style={{ background: activeTab === tab.id ? (tab.id === "research" ? "#e0f2fe" : `${SAGE}18`) : "rgb(245,244,243)", color: activeTab === tab.id ? (tab.id === "research" ? "#0369a1" : SAGE) : "rgb(168,162,158)" }}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* ============ いま整える:しんどさから探す ============ */}
            {!searchQuery.trim() && activeTab === "shindo" && !activeShindo && (
              <div className="mb-8">
                {/* お悩みから探す セクション */}
                <div className="mb-7">
                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase font-medium mb-1" style={{ color: SAGE }}>STEP 1 ｜ お悩みから探す</p>
                      <p className="text-xs text-stone-500">今の状態に近いものを選んでください</p>
                    </div>
                    {/* 表示切替(モバイルで見やすく) */}
                    <button
                      onClick={() => setWorryViewMode(worryViewMode === "grid" ? "list" : "grid")}
                      className="md:hidden text-[10px] px-2.5 py-1 rounded-full border border-stone-200 text-stone-500"
                    >
                      {worryViewMode === "grid" ? "リスト表示" : "グリッド表示"}
                    </button>
                  </div>
                  <div className={
                    worryViewMode === "grid"
                      ? "grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                      : "flex flex-col gap-2 md:grid md:grid-cols-4"
                  }>
                    {WORRY_CATEGORIES.map((cat) => (
                      <a key={cat.id} href={cat.exitPath} data-worry={cat.id}
                        onClick={() => track("articles_worry_click", { worry: cat.id })}
                        className="flex flex-col gap-1.5 p-3.5 rounded-xl border border-stone-200 bg-stone-50 hover:bg-white hover:border-stone-300 hover:shadow-sm transition-all text-left"
                      >
                        <p className="text-[13px] font-medium text-stone-800 leading-snug">{cat.label}</p>
                        <p className="text-[11.5px] text-stone-500 leading-relaxed">{cat.desc}</p>
                        <p className="text-[11px] font-medium mt-auto pt-1 border-t border-stone-200" style={{ color: SAGE }}>{cat.exitLabel} →</p>
                      </a>
                    ))}
                  </div>
                </div>

                {/* はじめての方へ */}
                {starterArticles.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                    className="mb-7 p-5 rounded-2xl" style={{ background: `${SAGE}07`, border: `1px solid ${SAGE}40` }}
                    data-track-section="starter"
                  >
                    <p className="text-[10px] tracking-[0.25em] uppercase font-medium mb-3" style={{ color: SAGE }}>STEP 2 ｜ はじめての方へ・まず読んでほしい記事</p>
                    <div className="space-y-2">
                      {starterArticles.map((a, i) => (
                        <Link key={a.path} to={a.path} className="flex items-center gap-3 group">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold" style={{ background: SAGE, color: "white" }}>{i + 1}</span>
                          <span className="text-sm text-stone-700 group-hover:text-stone-900 group-hover:underline underline-offset-2 transition-colors" style={{ fontFamily: "'Noto Serif JP', serif" }}>{a.title}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 中段LINE誘導帯(常時表示) */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
                  className="mb-7 p-4 rounded-2xl flex flex-col md:flex-row md:items-center gap-3 md:gap-5"
                  style={{ background: "linear-gradient(135deg, rgba(6,199,85,0.08) 0%, rgba(143,175,159,0.08) 100%)", border: "1px solid rgba(6,199,85,0.25)" }}
                >
                  <div className="flex-1">
                    <p className="text-xs font-medium text-stone-700 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" style={{ color: "#06C755" }} />
                      記事を読むより先に、今の状態を整理したい方へ
                    </p>
                    <p className="text-[12px] text-stone-500 leading-relaxed">
                      4つの状態タイプ(疲れ/抱え込み/辞めたい/迷い)別の解説をLINEで送っています。読むだけOK。
                    </p>
                  </div>
                  <a
                    href={LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLine("articles_midband_line_click")}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-bold text-white whitespace-nowrap"
                    style={{ background: "#06C755" }}
                  >
                    <MessageCircle className="w-4 h-4" />LINEで受け取る(無料)
                  </a>
                </motion.div>

                {/* AIアシスタント枠(新規追加) */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
                  className="mb-7 p-5 rounded-2xl relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #2C1F14 0%, #3D2B1F 100%)" }}
                >
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-amber-200" />
                      <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-amber-200">AI Assistant ｜ β版</span>
                    </div>
                    <p className="text-base text-stone-50 font-light leading-relaxed mb-1.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                      「何がしんどいか、言葉にできない」あなたへ
                    </p>
                    <p className="text-stone-300 text-xs leading-relaxed mb-4">
                      AIと簡単な対話で、今の状態に合う記事・チェック・対処法を整理します。<br />
                      会話内容は保存されません。誰にも見られません。
                    </p>
                    <Link to="/ai-assistant"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-100 text-stone-900 rounded-lg text-sm font-medium transition-all hover:bg-amber-50"
                    >
                      <MessageCircle className="w-4 h-4" />AIに整理してもらう
                    </Link>
                  </div>
                  <div className="absolute right-0 top-0 w-32 h-32 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)" }} />
                </motion.div>

                {/* 新着・注目記事 */}
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
                  className="mb-7 p-5 rounded-2xl border border-stone-200 bg-stone-50"
                >
                  <p className="text-[10px] tracking-[0.25em] uppercase font-medium mb-3" style={{ color: SAGE }}>新着・注目記事</p>
                  <div className="space-y-2">
                    {sortedByNew.slice(0, 5).map((item) => (
                      <Link key={item.path} to={item.path} className="flex items-center gap-2 group">
                        <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded font-bold" style={{ background: `${SAGE}25`, color: SAGE }}>NEW</span>
                        <span className="text-[13px] text-stone-600 group-hover:text-stone-900 group-hover:underline underline-offset-2 transition-colors leading-snug">{item.title.replace(/【[^】]*】/g, "").trim()}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>

                {/* しんどさカード(より深く絞り込みたい人向け) */}
                <p className="text-[10px] tracking-[0.25em] uppercase font-medium mb-1" style={{ color: SAGE }}>STEP 3 ｜ さらに絞り込む</p>
                <p className="text-xs text-stone-500 mb-3">具体的な悩みのキーワードから記事を探す</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                  {SHINDO_CARDS.map((card) => {
                    const isActive = activeShindo?.label === card.label;
                    const isResearch = card.icon === "FlaskConical";
                    return (
                      <button key={card.label} onClick={() => { if (!isActive) track("articles_shindo_click", { shindo: card.label }); setActiveShindo(isActive ? null : card); }}
                        className="flex flex-col items-start gap-2 p-4 rounded-xl border text-left transition-all"
                        style={{ borderColor: isActive ? (isResearch ? "#0369a1" : SAGE) : "rgb(231,229,228)", background: isActive ? (isResearch ? "#e0f2fe" : `${SAGE}0e`) : "white" }}
                      >
                        {card.icon === "BatteryLow"  && <BatteryLow  className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />}
                        {card.icon === "LogOut"       && <LogOut       className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />}
                        {card.icon === "Layers"       && <Layers       className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />}
                        {card.icon === "Users"        && <Users        className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />}
                        {card.icon === "Moon"         && <Moon         className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />}
                        {card.icon === "RotateCcw"    && <RotateCcw    className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />}
                        {card.icon === "FlaskConical" && <FlaskConical className="w-5 h-5" style={{ color: "#0369a1" }} aria-hidden="true" />}
                        <span className="text-sm font-medium text-stone-700 leading-snug" style={{ fontFamily: "'Noto Serif JP', serif" }}>{card.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* しんどさカード結果表示 */}
            {!searchQuery.trim() && activeTab === "shindo" && activeShindo && SHINDO_PICKS[activeShindo.label] && (
              <motion.div initial="hidden" animate="visible" variants={stagger} className="mb-8 p-5 md:p-6 rounded-2xl border" style={{ background: `${SAGE}10`, borderColor: `${SAGE}40` }} data-track-section="shindo-picks">
                <p className="text-[10px] tracking-[0.2em] uppercase font-medium mb-1" style={{ color: SAGE }}>はじめの5本(読む順)</p>
                <p className="text-sm text-stone-700 leading-[1.9] mb-4">{SHINDO_PICKS[activeShindo.label].lead}</p>
                <ol className="space-y-2">
                  {SHINDO_PICKS[activeShindo.label].picks.map((pk, i) => {
                    const art = articles.find((a) => a.path === pk.path);
                    if (!art) return null;
                    return (
                      <li key={pk.path}>
                        <Link to={pk.path} className="group flex items-start gap-3 p-3.5 rounded-xl bg-white border border-stone-100 hover:border-[#8FAF9F]/60 transition-colors">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full text-xs font-medium grid place-items-center text-white" style={{ background: SAGE }}>{i + 1}</span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-stone-800 leading-snug">{art.title}</span>
                            <span className="inline-block mt-1.5 text-[10px] px-2 py-0.5 rounded-full text-stone-500 bg-stone-100">{pk.kind === "整える" ? "いま整える" : "理由を知る"}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
                <p className="text-xs text-stone-500 leading-relaxed mt-4">全部読まなくて大丈夫です。1本目だけでも十分です。</p>
                <p className="text-xs text-stone-500 leading-relaxed mt-1">
                  5本でも決めきれないときは、
                  <Link to="/ai-assistant" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">AI構造整理アシスタント(無料・登録不要)</Link>
                  で、今の状態を言葉にしてみてください。
                </p>
              </motion.div>
            )}

            {!searchQuery.trim() && activeTab === "shindo" && activeShindo && (
              <motion.div initial="hidden" animate="visible" variants={stagger} className="space-y-2 mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-stone-700">
                    「{activeShindo.label}」に関連する記事
                    <span className="ml-2 text-xs text-stone-400">{shindoArticles.length}本</span>
                  </p>
                  <button onClick={() => setActiveShindo(null)} className="text-xs text-stone-400 hover:text-stone-600 transition-colors">✕ 閉じる</button>
                </div>
                {shindoArticles.length > 0
                  ? shindoArticles.map((a) => <ArticleCard key={a.path} article={a} showNew />)
                  : <p className="text-sm text-stone-400 py-4">関連記事を準備中です。</p>
                }
              </motion.div>
            )}

            {/* ============ いま整える:診断ツール ============ */}
            {!searchQuery.trim() && activeTab === "tools" && (
              <div>
                {!checkOnly && <p className="text-xs text-stone-400 mb-6 leading-relaxed">スライダー・チェック・レーダーチャートなど、インタラクティブな形式で今の状態を可視化できるツールです。</p>}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TOOLS.map((tool) => (
                    <Link key={tool.path} to={tool.path}
                      className="group flex flex-col gap-3 p-5 rounded-2xl border border-stone-100 bg-white hover:shadow-md transition-all duration-200"
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = tool.color + "80"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: tool.color + "18", border: `1.5px solid ${tool.color}30` }}>
                          <div style={{ width: "18px", height: "18px", borderRadius: "4px", background: tool.color, opacity: 0.85 }} />
                        </div>
                        <span className="text-[10px] tracking-[0.15em] font-medium px-2 py-0.5 rounded-full" style={{ color: tool.color, background: tool.color + "15" }}>{tool.tag}</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[15px] font-medium text-stone-800 group-hover:text-stone-900 leading-snug transition-colors" style={{ fontFamily: "'Noto Serif JP', serif" }}>{tool.title}</p>
                        <p className="text-[12.5px] text-stone-500 leading-relaxed">{tool.desc}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-medium mt-auto pt-2 border-t border-stone-50" style={{ color: tool.color }}>
                        ツールを使う <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
                {checkOnly && (
                  <p className="text-center mt-8">
                    <Link to="/articles" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })} className="text-sm text-stone-600 underline underline-offset-4">心理学の記事を見る</Link>
                  </p>
                )}
              </div>
            )}

            {/* ============ いま整える:新着順 ============ */}
            {!searchQuery.trim() && activeTab === "new" && (
              <div className="space-y-2">
                <p className="text-xs text-stone-400 mb-4">最近追加・更新された記事を新しい順に表示しています</p>
                <PagedArticleList items={sortedByNew} storeKey="new" />
              </div>
            )}

            {/* ============ 知る:テーマ別 ============ */}
            {!searchQuery.trim() && activeTab === "theme" && (
              <div>
                {THEME_LAYERS.map((layer) => {
                  const layerArticles = layer.sections.flatMap((s) => getArticlesForSection(s.keywords, layer.id === "check"));
                  const unique = Array.from(new Map(layerArticles.map((a) => [a.path, a])).values());
                  if (unique.length === 0) return null;
                  return (
                    <div key={layer.id} id={`layer-${layer.id}`} className="mb-14 scroll-mt-20">
                      <div className="mb-5 pb-3 border-b border-stone-100">
                        <div className="flex items-baseline gap-2 mb-0.5">
                          <h2 className="text-base md:text-lg font-medium text-stone-900" style={{ fontFamily: "'Noto Serif JP', serif" }}>{layer.label}</h2>
                          <span className="text-xs text-stone-400">{unique.length}本</span>
                        </div>
                        <p className="text-xs text-stone-400">{layer.desc}</p>
                      </div>
                      {layer.sections.map((section) => {
                        const items = getArticlesForSection(section.keywords, layer.id === "check");
                        if (items.length === 0) return null;
                        return (
                          <div key={section.label} className="mb-7">
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-[10px] tracking-[0.2em] uppercase font-medium px-2.5 py-1 rounded-full" style={{ color: SAGE, background: `${SAGE}10`, border: `1px solid ${SAGE}30` }}>{section.label}</span>
                              <span className="text-xs text-stone-400">{items.length}本</span>
                            </div>
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={stagger} className="space-y-2">
                              {items.map((a) => <ArticleCard key={a.path} article={a} showNew />)}
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
                {(() => {
                  const u = getUnclassified();
                  if (u.length === 0) return null;
                  return (
                    <div className="mb-14">
                      <div className="mb-5 pb-3 border-b border-stone-100">
                        <div className="flex items-baseline gap-2">
                          <h2 className="text-base font-medium text-stone-900" style={{ fontFamily: "'Noto Serif JP', serif" }}>その他</h2>
                          <span className="text-xs text-stone-400">{u.length}本</span>
                        </div>
                      </div>
                      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={stagger} className="space-y-2">
                        {u.map((a) => <ArticleCard key={a.path} article={a} showNew />)}
                      </motion.div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ============ 知る:心理学から ============ */}
            {!searchQuery.trim() && activeTab === "research" && (
              <div>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
                  className="mb-5 p-5 rounded-2xl" style={{ background: "#2C1F14" }}
                >
                  <p className="text-xs text-stone-400 mb-1">原因より、今すぐどうにかしたい方へ</p>
                  <p className="text-sm text-stone-200 leading-relaxed mb-4" style={{ fontFamily: "'Noto Serif JP', serif" }}>まず対処法を知りたい方は、こちらをご覧ください。</p>
                  <div className="flex flex-col gap-2">
                    {[
                      { label: "共感疲労の対処法を見る",              path: "/articles/compassion-fatigue-coping" },
                      { label: "バウンダリー(境界線)の作り方を見る", path: "/articles/helper-boundary-how-to" },
                      { label: "今の状態をチェックする",               path: "/articles/helper-empathy-check" },
                    ].map(({ label, path }) => (
                      <Link key={path} to={path} className="group inline-flex items-center gap-1.5 text-sm text-[#7EB8A4] hover:text-[#9fcfbf] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />{label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                  className="mb-8 p-5 rounded-2xl" style={{ background: "#e0f2fe", border: "1px solid #bae6fd" }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <FlaskConical className="w-4 h-4 text-sky-700" />
                    <p className="text-[10px] tracking-[0.25em] uppercase font-medium text-sky-700">心理学研究から読む</p>
                  </div>
                  <p className="text-sm text-sky-900 leading-relaxed">「なぜこうなるのか」を心理学の研究から解説した記事です。<br />現場の感覚を、エビデンスで言語化します。</p>
                </motion.div>
                {RESEARCH_SECTIONS.map((section) => {
                  const items = getResearchArticlesForSection(section.paths);
                  if (items.length === 0) return null;
                  return (
                    <div key={section.label} className="mb-10">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] tracking-[0.2em] uppercase font-medium px-2.5 py-1 rounded-full" style={{ color: "#0369a1", background: "#e0f2fe", border: "1px solid #bae6fd" }}>{section.label}</span>
                        <span className="text-xs text-stone-400">{items.length}本</span>
                      </div>
                      <p className="text-xs text-stone-400 mb-3 ml-1">{section.desc}</p>
                      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={stagger} className="space-y-2">
                        {items.map((a) => <ArticleCard key={a.path} article={a} />)}
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ============ 偉人・学者から ============ */}
            {!searchQuery.trim() && activeTab === "thinkers" && (
              <div>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                  className="mb-8 p-5 rounded-2xl" style={{ background: "#F7F3EA", border: "1px solid #e7dfcf" }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4" style={{ color: "#2C1F14" }} />
                    <p className="text-[10px] tracking-[0.25em] font-medium" style={{ color: "#2C1F14" }}>偉人・学者から学ぶ</p>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    哲学者・作家・心理学者が残した言葉を、支援職の悩みに置き換えて読み解くシリーズです。<br />
                    引用は原典で確かめたものだけを使っています。
                  </p>
                </motion.div>
                {THINKER_SECTIONS.map((section) => {
                  const items = getThinkerArticlesForSection(section.keys);
                  if (items.length === 0) return null;
                  return (
                    <div key={section.label} className="mb-10">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] tracking-[0.2em] font-medium px-2.5 py-1 rounded-full" style={{ color: "#2C1F14", background: "#F7F3EA", border: "1px solid #e7dfcf" }}>{section.label}</span>
                        <span className="text-xs text-stone-400">{items.length}本</span>
                      </div>
                      <p className="text-xs text-stone-400 mb-3 ml-1">{section.desc}</p>
                      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }} variants={stagger} className="space-y-2">
                        {items.map((a) => <ArticleCard key={a.path} article={a} />)}
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ============ すべて見る ============ */}
            {!searchQuery.trim() && activeTab === "all" && (
              <div className="space-y-2">
                <PagedArticleList items={sortedByNew} storeKey="all" />
              </div>
            )}

            {/* 検索結果 */}
            {searchQuery.trim() && (() => {
              const q = searchQuery.trim().toLowerCase();
              const results = articles.filter((a) =>
                a.title.toLowerCase().includes(q) ||
                a.description.toLowerCase().includes(q)
              );
              return (
                <div className="space-y-2">
                  <p className="text-xs text-stone-400 mb-4">
                    「{searchQuery}」の検索結果:<span className="font-medium text-stone-600">{results.length}件</span>
                  </p>
                  {results.length > 0
                    ? <PagedArticleList key={`q:${q}`} items={results} storeKey={`q:${q}`} />
                    : (
                      <div className="py-10 space-y-6">
                        <div className="text-center space-y-2">
                          <Search className="w-8 h-8 text-stone-200 mx-auto" />
                          <p className="text-stone-400 text-sm">「{searchQuery}」に一致する記事はありませんでした。</p>
                        </div>
                        {(() => {
                          const rel = relatedBySynonyms(searchQuery.trim());
                          if (rel.items.length === 0) return null;
                          return (
                            <div className="space-y-2">
                              <p className="text-xs text-stone-500">近い言葉(「{rel.terms.slice(0, 3).join("」「")}」)で見つかった記事</p>
                              {rel.items.map((a) => <div key={a.path}><ArticleCard article={a} /></div>)}
                            </div>
                          );
                        })()}
                        <ArticleRequest query={searchQuery.trim()} />
                        <div className="text-center">
                          <button
                            onClick={() => clearSearch()}
                            className="text-xs underline underline-offset-2 transition-colors"
                            style={{ color: SAGE }}
                            type="button"
                          >
                            検索をクリア
                          </button>
                        </div>
                      </div>
                    )
                  }
                </div>
              );
            })()}

            {!searchQuery.trim() && articles.length === 0 && (
              <div className="text-center py-20 text-stone-400 text-sm">記事は準備中です。</div>
            )}
          </div>
        </section>

        {/* 下部CTA */}
        <section className="py-14 px-5 md:px-6 bg-stone-50 border-t border-stone-100">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-lg mx-auto text-center space-y-5">
            <motion.div variants={fadeUp} className="space-y-2">
              <p className="text-stone-800 text-lg md:text-xl font-light leading-[1.9]" style={{ fontFamily: "'Noto Serif JP', serif" }}>記事を読んで、自分のことかもしれないと思ったら。</p>
              <p className="text-stone-500 text-sm leading-relaxed">言葉にならなくても大丈夫です。今のしんどさを一緒に整理できます。</p>
              {ACCEPTING_NEW_CLIENTS && (
                <p className="text-stone-400 text-xs">話す内容がまとまっていなくても大丈夫です。</p>
              )}
            </motion.div>
            {ACCEPTING_NEW_CLIENTS ? (
              <motion.div variants={fadeUp} className="space-y-3">
                <Link to="/#contact" className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#2C1F14] text-stone-50 text-sm font-medium tracking-[0.08em] rounded-full hover:bg-[#3D2B1F] transition-all shadow-md">
                  初回メール相談（無料）へ <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <p className="text-stone-400 text-xs">1回のみでもOK ／ 勧誘なし ／ 送った後もキャンセル可</p>
                {/* LINE副CTA */}
                <div className="pt-2">
                  <p className="text-stone-400 text-xs mb-2">あるいは、まず読むだけから</p>
                  <a href={LINE_URL} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackLine("articles_bottom_line_click")}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium text-white"
                    style={{ background: "#06C755" }}
                  >
                    <MessageCircle className="w-4 h-4" />LINEで状態タイプを受け取る
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div variants={fadeUp} className="space-y-3">
                <p className="text-stone-400 text-xs leading-relaxed">
                  現在、新規ご相談の受付を一時休止しています。<br />再開のご案内は、LINEで先行してお届けします。
                </p>
                <a href={LINE_URL} target="_blank" rel="noopener noreferrer"
                  onClick={() => trackLine("articles_bottom_line_click")}
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-bold tracking-[0.04em] hover:opacity-90 transition-opacity shadow-md"
                  style={{ background: "#06C755" }}
                >
                  <MessageCircle className="w-4 h-4" />
                  LINEで再開通知を受け取る
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <p className="text-stone-500 text-xs">{LINE_SUBTEXT}</p>
                <div className="pt-1">
                  <Link to="/#contact" className="text-xs text-stone-400 hover:text-stone-600 transition-colors underline underline-offset-2">
                    受付状況の詳細を見る
                  </Link>
                </div>
              </motion.div>
            )}
            <motion.div variants={fadeUp}>
              <Link to="/" className="text-xs text-stone-400 hover:text-stone-600 transition-colors underline underline-offset-2">← トップページに戻る</Link>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </>
  );
}

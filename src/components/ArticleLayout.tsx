/**
 * ArticleLayout.tsx
 * こころの相談室 いしずえ
 * アクセントカラー #8FAF9F に統一 / Layout.tsx・Home.tsx と整合
 */

import { Children, Fragment, cloneElement, isValidElement, useCallback, useRef, type ReactElement, type ReactNode } from "react";
import { motion } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Calendar, User, MessageCircle } from "lucide-react";
import Breadcrumbs from "./Breadcrumbs";
import AudioPlayer from "./AudioPlayer";
import ArticleSchema from "./ArticleSchema";
import RandomArticles from "./RandomArticles";
import FeedbackButton from "./FeedbackButton";
import ArticleIllustration from "./article/ArticleIllustration";
import ArticleToc from "./article/ArticleToc";
import ReadingProgress from "./article/ReadingProgress";
import BackToTop from "./article/BackToTop";
import ArticleTextSize from "./article/ArticleTextSize";
import ArticleTone from "./article/ArticleTone";
import { useEvenLines } from "./article/useEvenLines";
import { pillarMap } from "../lib/pillarMap";
import { articles } from "../data/articles";
import { BookOpen } from "lucide-react";
import { ACCEPTING_NEW_CLIENTS, LINE_SUBTEXT } from "../data/siteStatus";
import { recommendations } from "../data/recommendations";
import { REC_PHASE1_ENABLED } from "../data/recFlags";
import { RecModeContext } from "./rec/RecModeContext";
import ArticleRecArea from "./rec/ArticleRecArea";
import { useRecImpression } from "../lib/useRecImpression";
import { usePostRecEngagement } from "../lib/usePostRecEngagement";
import { handleRecLinkClick } from "../lib/recContext";
import { pageTypeOfPath } from "../lib/recUrl";
import type { RecSlotType } from "../lib/analytics";

const PAUSED_LINE_URL = "https://lin.ee/6H8Pzo6";
declare function gtag(...args: unknown[]): void;

/* チェック記事で、冒頭から最初のチェック項目へ飛ぶ。見出しに「チェック・診断」を含むh2 → .checklist → 本文中の最初のボタン の順に探す */
function jumpToCheck() {
  const body = document.querySelector(".article-body");
  if (!body) return;
  const h2 = Array.from(body.querySelectorAll("h2")).find((h) => /チェック|診断/.test(h.textContent ?? ""));
  const target = (h2 ?? body.querySelector(".checklist") ?? body.querySelector("button")) as HTMLElement | null;
  if (!target) return;
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  try { gtag("event", "check_jump_click"); } catch (_) { /* noop */ }
}

/* -------------------------------------------------------------------------- */
/*  Constants                                                                  */
/* -------------------------------------------------------------------------- */

const SAGE = "#8FAF9F";

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

type FaqItem = { q: string; a: string };

/**
 * 本文を「見出し(h2)ごとのまとまり」に分ける(2026-11-29 デザイン案)。
 * 記事ファイルは変えずに、h2 から次の h2 の手前までを1枚のカードにするため。
 * h2 より前の部分は「導入」のカードになる。h2 が直下にない記事は、全体を1枚にする。
 */
function groupSections(children: ReactNode): { head: ReactNode | null; items: ReactNode[] }[] {
  const flat: ReactNode[] = [];
  Children.toArray(children).forEach((c) => {
    if (isValidElement(c) && c.type === Fragment) Children.toArray((c.props as { children?: ReactNode }).children).forEach((x) => flat.push(x));
    else flat.push(c);
  });
  const groups: { head: ReactNode | null; items: ReactNode[] }[] = [];
  let cur: { head: ReactNode | null; items: ReactNode[] } = { head: null, items: [] };
  for (const c of flat) {
    if (isValidElement(c) && c.type === "h2") {
      if (cur.head || cur.items.length) groups.push(cur);
      cur = { head: c, items: [] };
    } else cur.items.push(c);
  }
  if (cur.head || cur.items.length) groups.push(cur);
  return groups;
}

/**
 * 参考文献の段落を、開閉できる形(初めは閉じる)で包む(2026-11-29)。
 * 記事ファイルは変えない。小さな文字(text-xs)の段落で、「参考文献」で始まる/「参考文献」の小見出しを含むものが対象。
 * 中身は HTML に残るので、検索エンジンからは今までどおり読める。
 */
function isReferences(node: ReactNode): boolean {
  if (!isValidElement(node)) return false;
  const props = node.props as { className?: string; children?: ReactNode };
  if (!/\btext-(xs|\[1[01]px\])/.test(props.className ?? "")) return false;
  const text = extractText(props.children).replace(/\s/g, "");
  return text.slice(0, 200).includes("参考文献");
}
function wrapReferences(items: ReactNode[]): ReactNode[] {
  return items.map((c, i) => {
    if (!isReferences(c) || !isValidElement(c)) return c;
    const props = c.props as { children?: ReactNode };
    const kids = Children.toArray(props.children);
    // まとまりの先頭に「※この記事は…」などの注記があるときは、注記は出したまま、「参考文献」以降だけを閉じる
    const at = kids.findIndex((k) => isValidElement(k) && extractText((k.props as { children?: ReactNode }).children).replace(/\s/g, "").startsWith("参考文献"));
    if (at > 0) {
      return cloneElement(c, { key: `refs-${i}` } as Record<string, unknown>, [
        ...kids.slice(0, at),
        <details key="refs" className="art-refs"><summary>参考文献を見る</summary>{kids.slice(at)}</details>,
      ]);
    }
    return (
      <details key={`refs-${i}`} className="art-refs">
        <summary>参考文献を見る</summary>
        {c}
      </details>
    );
  });
}

/**
 * 「よくある質問」を、質問を押すと答えが開く形にする(2026-12-31)。記事ファイルは変えない。
 * 「Q. …」「A. …」の2つの段落だけでできたカードが対象。形が違うものは、そのまま出す。
 * 答えは閉じていても HTML に残るので、検索エンジンからは今までどおり読める。
 */
function foldFaq(items: ReactNode[]): ReactNode[] {
  return items.map((c, i) => {
    if (!isValidElement(c) || c.type !== "div") return c;
    const cards = Children.toArray((c.props as { children?: ReactNode }).children);
    const qa = cards.map((card) => {
      if (!isValidElement(card)) return null;
      const ps = Children.toArray((card.props as { children?: ReactNode }).children);
      if (ps.length !== 2 || !ps.every((p) => isValidElement(p) && p.type === "p")) return null;
      const [q, a] = ps.map((p) => Children.toArray((p as unknown as { props: { children?: ReactNode } }).props.children));
      if (q[0] !== "Q. " || a[0] !== "A. ") return null;
      return { q: q.slice(1), a: a.slice(1) };
    });
    if (qa.length === 0 || qa.some((x) => !x)) return c;
    return (
      <div key={`faq-${i}`} className="art-faq">
        {qa.map((x, k) => (
          <details key={k}>
            <summary><span className="art-faq-q">Q. </span><span className="art-faq-text">{x!.q}</span></summary>
            <p><span className="art-faq-a">A. </span>{x!.a}</p>
          </details>
        ))}
      </div>
    );
  });
}

/**
 * 本文の見た目を整える(2026-12-31)。記事ファイルと文は変えない。
 * ・長い段落(90字より長いもの)を、文の切れ目で区切って間をあける。前の文を受ける文(「これは」「そのため」など)の前では、なるべく区切らない
 *   並べて挙げている文の途中や、「もう一つは〜です。」のような短い前置きの直後でも、区切らない
 * ・左右の端をそろえる。長い英単語がある段落は、字の間が広がるので、そろえない
 * ・段落の最後の行が1文字だけにならないようにする
 * ・安全案内と相談窓口の段落、小さな文字、もともと改行がある段落は、何もしない
 */
const PARA_LONG = 90, PARA_MIN = 40, PARA_REST = 30, PARA_MAX = 140;
const PARA_KEEP = /消えてしまい|消えたい|いなくなりたい|死にたい|自殺|自傷|傷つけ|いのち|命|119|110|0120|0570|救急|ホットライン|受診/;
const PARA_JOIN = /^(これ|それ|この|その|こう|そう|ここ|そこ|つまり|だから|なので|すると|たとえば|例えば|なぜなら|というのも|同じ|もう|どちらも|どれも|いずれも|あるいは|または)/;
const PARA_NEAR = /^.{0,12}(この(?!記事|ページ|チェック|相談室)|その|これ|それ|こうした|そうした|前者|後者)/;
/** 並べて挙げている文(「〜している。〜がある。」など)が続いているか。途中で切ると、別の話に見えるので区切らない */
function isListing(before: string, after: string): boolean {
  const polite = /(です|ます|ません|ました|でした|ましょう|でしょう|ください|ますか|ですか)[。」』）)]*$/;
  if (!polite.test(before) && !polite.test(after)) return before.length <= 100 && after.length <= 100;
  if (before.length > 60 || after.length > 60) return false;
  if (!polite.test(before) || !polite.test(after)) return before.length <= 45 && after.length <= 45;
  if (/^[「『]/.test(before) && /^[「『]/.test(after)) return true;   // 「…」は〜。「…」は〜。の対
  const tail = (t: string) => t.replace(/[。」』）)\s]+$/, "").slice(-5);
  return tail(before) === tail(after);
}
const TAIL = /[ぁ-んァ-ヶ一-龠ー]{2}[。、！？」』）)]{0,2}\s*$/;
function plainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (isValidElement(node)) return plainText((node.props as { children?: ReactNode }).children);
  return "";
}
function tidyText(el: ReactElement, wide: boolean): ReactNode {
  const props = el.props as { className?: string; children?: ReactNode };
  // 枠のある「※ 消えてしまいたい…」の注意書きには、暗い画面で面の色を付けるための印(art-care)だけを付ける
  if (/\bborder\b/.test(props.className ?? "") && /消えてしまい|いなくなりたい|死にたい|希死念慮|助けを求めて/.test(plainText(props.children))) {
    return cloneElement(el, { className: `${props.className} art-care` } as Record<string, unknown>);
  }
  if (/\btext-(xs|center|right|\[1[01]px\])|\b(flex|grid)\b/.test(props.className ?? "")) return el;
  const kids = Children.toArray(props.children);
  const inline = (k: ReactNode) => !isValidElement(k)
    || (typeof k.type === "string" ? /^(strong|b|em|a|span|sup)$/.test(k.type) : !!(k.props as { to?: string }).to);
  if (!kids.every(inline)) return el;
  const text = plainText(kids);
  if (PARA_KEEP.test(text)) return el;
  if (text.length < 20) return el;

  const out: ReactNode[] = [];
  let n = 0;
  // 「…ます。」の最後の2文字と句点を、ひとまとまりにする
  const put = (t: string, end: boolean) => {
    const at = end ? t.search(TAIL) : -1;
    if (at > 0) out.push(t.slice(0, at), <span key={`t${n++}`} className="art-tail">{t.slice(at)}</span>);
    else if (t) out.push(t);
  };
  let done = 0, run = 0, depth = 0, ready = false;
  const long = el.type === "p" && text.length > PARA_LONG;
  const walk = (t: string, onBreak?: (at: number) => void) => {
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (ready && !/[\s」』）)]/.test(ch)) {
        const rest = text.slice(done);
        const stop = rest.indexOf("。");
        const next = stop < 0 ? rest.length : stop + 1;
        const before = text.slice(0, done).trimEnd();
        const last = before.slice(before.lastIndexOf("。", before.length - 2) + 1).trim();
        const joined = PARA_JOIN.test(rest) || PARA_NEAR.test(rest.slice(0, next));
        if (onBreak && last.length > 14 && !isListing(last, rest.slice(0, next).trim()) && (!joined || run + next > PARA_MAX)) { onBreak(i); run = 0; }
        ready = false;
      }
      if (/[「『（(]/.test(ch)) depth++;
      if (/[」』）)]/.test(ch)) depth = Math.max(0, depth - 1);
      done++; run++;
      if (ch === "。") ready = long && depth === 0 && run >= PARA_MIN && text.length - done >= PARA_REST;
    }
  };
  kids.forEach((k, x) => {
    if (typeof k === "string") {
      let from = 0;
      walk(k, (at) => { put(k.slice(from, at), true); out.push(<span key={`g${n++}`} className="art-gap" />); from = at; });
      put(k.slice(from), x === kids.length - 1);
    } else {
      ready = false;
      walk(plainText(k));
      ready = false;
      out.push(k);
    }
  });
  const even = wide && !/[A-Za-z]{4,}/.test(text);
  return cloneElement(el, even ? { className: `${props.className ?? ""} art-even`.trim() } as Record<string, unknown> : {}, ...out);
}
function tidy(node: ReactNode, wide = true): ReactNode {
  if (!isValidElement(node) || typeof node.type !== "string") return node;
  if (node.type === "p") return tidyText(node, wide);
  if (node.type === "li") {
    const t = tidyText(node, wide);
    if (t !== node) return t;
  }
  if (!/^(div|section|details|blockquote|ul|ol|li|aside)$/.test(node.type)) return node;
  const { children: kids, className = "", style } = node.props as { children?: ReactNode; className?: string; style?: Record<string, unknown> };
  if (kids == null || typeof kids === "string") return node;
  const list = Children.toArray(kids);
  // 横に並ぶせまい枠の中は、字の間が広がりすぎるので、端をそろえない
  const inWide = wide && !/\b(grid|flex|inline-flex|columns-\d)\b/.test(className) && !/grid|flex/.test(String(style?.display ?? ""));
  const next = list.map((x) => tidy(x, inWide));
  return next.every((x, i) => x === list[i]) ? node : cloneElement(node, {}, ...next);
}

type Props = {
  title:       string;
  description: string;
  url:         string;
  date:        string;
  audio?:      string;
  tags?:       string[];
  faq?:        FaqItem[];
  children:    React.ReactNode;
};

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (!node) return "";
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (typeof node === "object" && "props" in (node as object)) {
    return extractText((node as React.ReactElement).props?.children);
  }
  return "";
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric", month: "long", day: "numeric",
  });
}

/**
 * Contact セクションへのスムーズスクロール。
 * Layout.tsx と同一の実装。
 */
function scrollToContact(navigate: ReturnType<typeof useNavigate>) {
  const tryScroll = () => {
    const el = document.getElementById("contact");
    if (el) { el.scrollIntoView({ behavior: "smooth" }); return true; }
    return false;
  };

  navigate("/");

  const timeout = window.setTimeout(() => observer.disconnect(), 2000);
  const observer = new MutationObserver(() => {
    if (tryScroll()) { observer.disconnect(); clearTimeout(timeout); }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

/* 独自作成のセルフチェック記事か(URLが -check で終わる/含むもの)。
   心理尺度ではないものは、各記事で個別に説明しているので除外する */
const SELF_CHECK_EXCLUDE = new Set([
  "counseling-matching-check",    // カウンセリングとの相性確認で、心理尺度ではない
  "helper-empathy-check",         // 同じ理由。相談で伝える文にまとめるチェック
  "helper-depression-check",      // 点数も判定も出さない振り返りシート。独自に作ったことと診断ではないことは、本文の初めに書いている
]);
function isOriginalSelfCheck(url: string): boolean {
  const slug = url.split("/articles/")[1]?.replace(/\/$/, "") ?? "";
  return /-check(-|$)/.test(slug) && !SELF_CHECK_EXCLUDE.has(slug);
}

export default function ArticleLayout({
  title, description, url, date, audio, tags = [], faq = [], children,
}: Props) {
  const path = url.replace(/.*\/articles/, "");
  const navigate = useNavigate();
  const location = useLocation();

  /* 回遊再設計 フェーズ1:パイロットの判定はここだけで行う(推薦データの pilot。推薦の本数は使わない) */
  const recPath = path.startsWith("/articles") ? path : `/articles${path}`;
  const recEntry = recommendations[recPath];
  const isPilot = REC_PHASE1_ENABLED && recEntry?.pilot === true;
  const sourceId = recEntry?.id ?? recPath;
  const articleRef = useRef<HTMLElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  useEvenLines(rootRef, bodyRef);
  useRecImpression(articleRef, { sourceId, structure: isPilot ? "new_3layer" : "legacy", locationKey: location.key });
  usePostRecEngagement(location.key);
  /* 旧構造の推薦リンクのクリック(legacy_pillar / legacy_prev_next / legacy_random) */
  const legacyClick = (slot: RecSlotType, targetPath: string) => () =>
    handleRecLinkClick({
      source_id: sourceId,
      target_id: recommendations[targetPath]?.id ?? targetPath,
      target_type: pageTypeOfPath(targetPath),
      slot_type: slot,
      rec_structure: "legacy",
      href: targetPath,
    });

  const handleContactClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    scrollToContact(navigate);
  }, [navigate]);

  return (
    <>
      {/* ============================================================
          SEO — canonical / Breadcrumb / Person / FAQ Schema
      ============================================================ */}
      <ArticleSchema title={title} description={description} url={url} date={date} />

      <Helmet>
        {/* ① canonical — preview URLによる重複評価を防止 */}
        <link rel="canonical" href={url} />
      </Helmet>

      {/* ② Breadcrumb Schema — 検索結果にパンくずを表示させる */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "ホーム",
                "item": "https://www.ishizue-counseling.jp/",
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "心理記事",
                "item": "https://www.ishizue-counseling.jp/articles",
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": title,
                "item": url,
              },
            ],
          }),
        }}
      />

      {/* ③ Person Schema — 全記事に著者を明示（E-E-A-T強化） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "松本 龍児",
            "alternateName": "まつもと りゅうじ",
            "jobTitle": "公認心理師",
            "url": "https://www.ishizue-counseling.jp/profile",
            "image": "https://www.ishizue-counseling.jp/profile.jpg",
            "sameAs": [
              "https://x.com/ish1zue",
              "https://www.instagram.com/ishizue_counseling/",
              "https://note.com/ryuji_ishizue",
            ],
            "worksFor": {
              "@type": "ProfessionalService",
              "name": "こころの相談室 いしずえ",
              "url": "https://www.ishizue-counseling.jp",
            },
            "hasCredential": {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "国家資格",
              "name": "公認心理師",
            },
            "knowsAbout": [
              "共感疲労", "バーンアウト", "感情労働", "二次受傷",
              "支援職カウンセリング", "境界線", "認知行動療法", "ACT",
              "動機づけ面接", "トラウマインフォームドケア",
            ],
          }),
        }}
      />

      {/* ④ FAQ Schema — faq props がある記事のみ出力 */}
      {faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faq.map(({ q, a }) => ({
                "@type": "Question",
                "name": q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": a,
                },
              })),
            }),
          }}
        />
      )}

      <ReadingProgress bodyRef={bodyRef} />
      <BackToTop />
      <div className="min-h-screen art-v2" ref={rootRef}>
        <div className="art-page max-w-[880px] mx-auto px-4 sm:px-8 pt-8 sm:pt-16 pb-20 text-stone-700 leading-loose">
          <motion.article
            ref={articleRef}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            itemScope
            itemType="https://schema.org/Article"
          >

            {/* ============================================================
                HEADER
            ============================================================ */}
            <header className="art-band mb-6 sm:mb-10">

              {/* Schema hidden metas */}
              <meta itemProp="headline"          content={title} />
              <meta itemProp="datePublished"     content={date} />
              <meta itemProp="dateModified"      content={date} />
              <meta itemProp="mainEntityOfPage"  content={url} />
              <div itemProp="author" itemScope itemType="https://schema.org/Person">
                <meta itemProp="name" content="松本 龍児" />
              </div>
              <div itemProp="publisher" itemScope itemType="https://schema.org/Organization">
                <meta itemProp="name" content="こころの相談室 いしずえ" />
              </div>

              {/* パンくず */}
              <Breadcrumbs title={title} />

              <div className="mt-5 sm:flex sm:items-center sm:gap-8">
                <div className="flex-1 min-w-0">
                  {/* カテゴリ(スマホでは、小さなイラストを右に並べる。題名と本文を早く出すため) */}
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="art-label">COLUMN　<span>心理コラム</span></p>
                    <ArticleIllustration seed={url} className="w-20 flex-shrink-0 sm:hidden" />
                  </div>

                  {/* タイトル */}
                  <h1 className="art-title mb-5 max-sm:text-balance" itemProp="name">
                    {title}
                  </h1>
                </div>
                {/* オリジナルのイラスト(記事ごとに1点) */}
                <ArticleIllustration seed={url} className="hidden sm:block sm:w-52 flex-shrink-0 self-center" />
              </div>

              {/* メタ情報バー */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mb-6">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-5 h-5 rounded-full inline-flex items-center justify-center"
                    style={{ background: `${SAGE}22` }}
                  >
                    <User className="w-3 h-3" style={{ color: SAGE }} aria-hidden="true" />
                  </span>
                  <span className="text-stone-500 font-medium">松本 龍児</span>
                  <span className="text-stone-300">｜公認心理師</span>
                </div>

                <span className="text-stone-200" aria-hidden="true">·</span>

                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-stone-300" aria-hidden="true" />
                  <time dateTime={date}>{formatDate(date)}</time>
                </div>
              </div>

              <ArticleTextSize rootRef={rootRef} />
              <ArticleTone />

              {/* 音声プレイヤー */}
              {audio && <AudioPlayer src={audio} />}

              {/* リード文 — Home.tsx の BlockQuote と同一スタイル */}
              <p className={/[A-Za-z]{4,}/.test(description) || PARA_KEEP.test(description) ? "art-lead" : "art-lead art-even"} itemProp="description">
                {description}
              </p>
              {isOriginalSelfCheck(url) && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={jumpToCheck}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white shadow-sm hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: SAGE }}
                  >
                    チェックへ進む ↓
                  </button>
                </div>
              )}
            </header>

            {/* ============================================================
                BODY — article-body クラスで index.css のスタイルを適用
            ============================================================ */}
            <div className="article-body" itemProp="articleBody" ref={bodyRef}>
              <RecModeContext.Provider value={{ pilot: isPilot }}>
                {(() => {
                  const groups = groupSections(children);
                  const tocAfterFirst = groups.length > 0 && !groups[0].head;
                  return (
                    <>
                      {!tocAfterFirst && <ArticleToc bodyRef={bodyRef} />}
                      {groups.map((g, i) => (
                        <Fragment key={i}>
                          <section className={g.head ? "art-sec" : "art-sec art-sec-intro"}>
                            {g.head}
                            {wrapReferences(foldFaq(g.items)).map((x) => tidy(x))}
                          </section>
                          {i === 0 && tocAfterFirst && <ArticleToc bodyRef={bodyRef} />}
                        </Fragment>
                      ))}
                    </>
                  );
                })()}
              </RecModeContext.Provider>
              {isOriginalSelfCheck(url) && (
                <div className="mt-8 p-4 rounded-xl border border-stone-200 bg-stone-50">
                  <p className="text-xs font-medium text-stone-600 mb-1.5">このチェックについて</p>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    このチェックは、当相談室が臨床経験と心理学の知見をもとに独自に作成したものです。
                    研究で信頼性や妥当性が確かめられた心理尺度ではなく、病気の診断にも使えません。
                    今の状態をふり返るきっかけとしてご利用ください。つらさが強いときや、仕事・生活に支障が出ているときは、続くのを待たずに、医療機関や専門家に相談してください。
                  </p>
                </div>
              )}
            </div>

            {/* 不具合・誤りのお知らせ(本文の外に置き、記事の中身としては扱わない) */}
            <FeedbackButton variant="article" />

            {/* ============================================================
                監修情報（YMYL対策・全記事共通）
            ============================================================ */}
            <div className="art-author mt-10">
              <p className="text-[10px] tracking-[0.2em] uppercase font-medium mb-3" style={{ color: "#8FAF9F" }}>
                この記事を書いた人・監修
              </p>
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-white"
                  style={{ background: "rgba(143,175,159,0.15)" }}
                >
                  <img
                    src="/profile.jpg"
                    alt="松本 龍児"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    松本 龍児（まつもと りゅうじ）
                  </p>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    公認心理師 ／ こころの相談室 いしずえ 代表<br />
                    障害福祉分野15年・累計300名以上6,000時間以上の支援経験。{""}
                    支援職の燃え尽き・共感疲労に特化した「構造整理型カウンセリング」を提供。
                  </p>
                  <p className="text-[11px] text-stone-400 pt-1">
                    ※ 本記事は心理的な理解を深めるための情報提供を目的としており、医療行為・診断に代わるものではありません。気になる症状がある場合は専門機関にご相談ください。
                  </p>
                  <p className="text-[11px] text-stone-400 pt-2 mt-2 border-t border-stone-100">
  この記事は、こころの相談室 いしずえ（公認心理師・松本 龍児）が執筆しています。
</p>
                </div>
              </div>
            </div>

            {/* ============================================================
                記事の終わり：書いた人 → 関連する記事 → 相談の案内(各1つ) 2026-11-29
                (推薦の計測のため、前後の記事 legacy_prev_next も同じカードの中に残す)
            ============================================================ */}
            <div className="art-related mt-10">
              {/* 新しい推薦(パイロット)は自分の見出しを持つので、ラベルは旧構造のときだけ出す */}
              {!isPilot && <p className="art-label mb-1">RELATED<span>次に読む記事</span></p>}
            {/* ============================================================
                王様記事（タグから自動表示）
            ============================================================ */}
            {(() => {
              const currentPath = path.startsWith("/articles") ? path : `/articles${path}`;
              const seen = new Set<string>();
              const prioritySlugs = tags
                .flatMap((tag) => pillarMap[tag] || [])
                .filter((s) => { if (seen.has(s)) return false; seen.add(s); return true; });
              const ordered = prioritySlugs
                .map((slug) => articles.find((a) => a.path === slug))
                .filter((a): a is NonNullable<typeof a> => !!a && a.path !== currentPath);

              if (isPilot || ordered.length === 0) return null;
              return (
                <div data-rec-region="legacy_pillar" className="mt-4 mb-2 p-5 rounded-2xl" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.3)" }}>
                  <p className="text-[10px] tracking-[0.25em] uppercase font-medium mb-3" style={{ color: "#8FAF9F" }}>
                    まず読んでほしい記事
                  </p>
                  <div className="space-y-2">
                    {ordered.map((a) => (
                      <a
                        key={a.path}
                        href={a.path}
                        data-rec-slot="legacy_pillar"
                        onClick={legacyClick("legacy_pillar", a.path)}
                        className="flex items-center gap-2 text-sm text-stone-700 hover:text-stone-900 transition-colors group"
                      >
                        <BookOpen className="w-4 h-4 flex-shrink-0" style={{ color: "#8FAF9F" }} />
                        <span className="group-hover:underline underline-offset-2">{a.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* ============================================================
                Prev / Next ナビ — 回遊率向上
            ============================================================ */}
            {(() => {
              const currentIndex = articles.findIndex((a) => a.path === path || a.path === `/articles${path}`);
              if (currentIndex < 0) return null;
              const prev = currentIndex > 0 ? articles[currentIndex - 1] : null;
              const next = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;
              if (isPilot || (!prev && !next)) return null;
              return (
                <div data-rec-region="legacy_prev_next" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {prev && (
                    <Link
                      to={prev.path}
                      data-rec-slot="legacy_prev_next"
                      onClick={legacyClick("legacy_prev_next", prev.path)}
                      className="group flex flex-col gap-1 p-4 rounded-xl border border-stone-100 hover:shadow-sm transition-all"
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${SAGE}60`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; }}
                    >
                      <span className="text-[10px] tracking-[0.2em] uppercase font-medium" style={{ color: SAGE }}>← 前の記事</span>
                      <span className="text-sm text-stone-700 group-hover:text-stone-900 leading-snug transition-colors line-clamp-2"
                        style={{ fontFamily: "'Noto Serif JP', serif" }}>
                        {prev.title}
                      </span>
                    </Link>
                  )}
                  {next && (
                    <Link
                      to={next.path}
                      data-rec-slot="legacy_prev_next"
                      onClick={legacyClick("legacy_prev_next", next.path)}
                      className="group flex flex-col gap-1 p-4 rounded-xl border border-stone-100 hover:shadow-sm transition-all md:text-right"
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${SAGE}60`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; }}
                    >
                      <span className="text-[10px] tracking-[0.2em] uppercase font-medium" style={{ color: SAGE }}>次の記事 →</span>
                      <span className="text-sm text-stone-700 group-hover:text-stone-900 leading-snug transition-colors line-clamp-2"
                        style={{ fontFamily: "'Noto Serif JP', serif" }}>
                        {next.title}
                      </span>
                    </Link>
                  )}
                </div>
              );
            })()}

            {/* ============================================================
                関連記事（意味ベース優先 → フォールバック: ランダム）
            ============================================================ */}
            {isPilot && recEntry && <ArticleRecArea sourceId={sourceId} entry={recEntry} />}
            {!isPilot && <div data-rec-region="legacy_random" className="mt-6">
              {(() => {
                // タグから意味ベースで関連記事を取得
                const currentPath = path.startsWith("/articles") ? path : `/articles${path}`;
                // 「まず読んでほしい記事」と同じ pillarMap から作るので、そちらに出したものは除く(同じ記事が2回出ないように)
                const shownInPillar = new Set(tags.flatMap((tag) => pillarMap[tag] || []));
                const tagArticles: typeof articles = [];

                // タグ関連記事が足りない場合はランダムで補完
                const needed = 3 - tagArticles.length;
                const randomFill = needed > 0
                  ? articles
                      .filter((a) => a.path !== currentPath && !shownInPillar.has(a.path) && !tagArticles.some((t) => t.path === a.path))
                      .sort(() => Math.random() - 0.5)
                      .slice(0, needed)
                  : [];

                const related = [...tagArticles, ...randomFill];
                if (related.length === 0) return null;

                return (
                  <>
                    <p className="text-[10px] tracking-[0.25em] uppercase font-medium mb-4" style={{ color: SAGE }}>
                      {tagArticles.length > 0 ? "あわせて読みたい記事" : "他の記事"}
                    </p>
                    <div className="space-y-2">
                      {related.map((a) => (
                        <Link
                          key={a.path}
                          to={a.path}
                          data-rec-slot="legacy_random"
                          onClick={legacyClick("legacy_random", a.path)}
                          className="group flex items-center gap-3 p-3 rounded-xl border border-stone-100 hover:shadow-sm transition-all"
                          onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${SAGE}55`; }}
                          onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; }}
                        >
                          <BookOpen className="w-4 h-4 flex-shrink-0" style={{ color: SAGE }} />
                          <span className="text-sm text-stone-700 group-hover:text-stone-900 leading-snug transition-colors line-clamp-2"
                            style={{ fontFamily: "'Noto Serif JP', serif" }}>
                            {a.title}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>}

            </div>

            {/* ============================================================
                CTA（CV導線）
            ============================================================ */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-10"
            >
              {/* 区切り */}
              <div className="flex items-center gap-3 mb-10" aria-hidden="true">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent" />
              </div>

              {/* CTA カード */}
              <div
                className="relative overflow-hidden rounded-2xl border shadow-md px-7 md:px-10 py-10 text-center"
                style={{
                  background: "linear-gradient(135deg, #F5F7F5 0%, #ffffff 50%, #EFF4F1 100%)",
                  borderColor: `${SAGE}33`,
                }}
              >
                {/* 背景装飾円 */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"
                  style={{ backgroundColor: `${SAGE}08` }}
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 left-0 w-32 h-32 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none"
                  style={{ backgroundColor: `${SAGE}08` }}
                  aria-hidden="true"
                />

                {/* アイコン */}
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full mb-5"
                  style={{ backgroundColor: `${SAGE}22` }}
                >
                  <MessageCircle className="w-5 h-5" style={{ color: SAGE }} aria-hidden="true" />
                </div>

                {ACCEPTING_NEW_CLIENTS ? (
                  <>
                <h2
                  className="text-lg sm:text-xl font-medium mb-3 text-stone-900 leading-snug"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  一人で抱え込まず、<br className="sm:hidden" />整理する時間をつくりませんか
                </h2>

                <p className="text-stone-500 text-sm leading-relaxed mb-7 max-w-sm mx-auto">
                  支援職の負担や葛藤について、落ち着いて整理する場として
                  カウンセリングをご利用いただけます。
                </p>

                <a
                  href="/#contact"
                  onClick={handleContactClick}
                  className="inline-flex items-center gap-2 bg-[#2C1F14] text-stone-50 px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#3D2B1F] transition-all shadow-md group"
                >
                  今の状態を整理してみる（初回メール相談無料）
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </a>

                <p className="text-xs text-stone-400 mt-4">
                  1回のみでもOK ／ 勧誘なし ／ 送った後もキャンセル可
                </p>
                  </>
                ) : (
                  <>
                    <h2
                      className="text-lg sm:text-xl font-medium mb-3 text-stone-900 leading-snug"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      受付を再開したら、<br className="sm:hidden" />お知らせします
                    </h2>
                    <p className="text-stone-500 text-sm leading-relaxed mb-7 max-w-sm mx-auto">
                      現在、新規のご相談の受付を休止しています。再開のお知らせは、LINEで先にお送りします。{""}
                      それまでの間も、記事・セルフチェック・AI整理アシスタントはご利用いただけます。
                    </p>
                    <a
                      href={PAUSED_LINE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => { try { gtag("event", "article_bottom_line_click"); } catch (_) { /* noop */ } }}
                      className="inline-flex items-center gap-2 text-white px-7 py-3.5 rounded-full text-sm font-bold hover:opacity-90 transition-opacity shadow-md"
                      style={{ background: "#06C755" }}
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      LINEで再開通知を受け取る
                    </a>
                    <p className="text-xs text-stone-400 mt-3">{LINE_SUBTEXT}</p>
                    <p className="mt-4">
                      <Link to="/ai-assistant" className="text-xs underline underline-offset-2 text-stone-500 hover:text-stone-800">
                        AIで今の状態を整理する（無料・登録不要）
                      </Link>
                    </p>
                  </>
                )}
              </div>
            </motion.section>

          </motion.article>
        </div>
      </div>
    </>
  );
}

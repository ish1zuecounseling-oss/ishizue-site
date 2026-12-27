/**
 * news.ts — お知らせページ(/news)の中身(2026-11-30)
 *
 * お知らせを足すときは、NEWS の一番上に1件足すだけ。新しい順に並べる。
 * - id:       URL の末尾(/news/<id>)。英小文字・数字・ハイフンで、一度決めたら変えない
 * - date:     公開日(YYYY-MM-DD)
 * - category: "status"(受付・ご案内) / "update"(記事・機能) / "line"(LINE)
 * - title:    見出し(1行)
 * - body:     本文(短く。改行したいところは配列で分ける)
 * - link:     関連ページ(任意)。サイト内は "/articles/..."、外は "https://..."
 *
 * 受付状況(休止中/受付中)は、ここではなく siteStatus.ts の ACCEPTING_NEW_CLIENTS で切り替わり、
 * ページの一番上に自動で出る。
 */

export type NewsCategory = "status" | "update" | "line";

export type NewsItem = {
  id: string;
  date: string;
  category: NewsCategory;
  title: string;
  body: string[];
  link?: { href: string; label: string };
};

export const NEWS_CATEGORY_LABEL: Record<NewsCategory, string> = {
  status: "受付・ご案内",
  update: "記事・機能",
  line: "LINE",
};

export const NEWS: NewsItem[] = [
  {
    id: "2026-12-28-article-search-request",
    date: "2026-12-28",
    category: "update",
    title: "記事検索で見つからないとき、読みたい記事をリクエストできるようになりました",
    body: [
      "記事一覧の検索で、入力した言葉に合う記事がなかったとき、近い言葉で見つかった記事があれば表示するようにしました。",
      "あわせて、読みたい記事や知りたいテーマを、匿名でリクエストできるようになりました。いただいた声は、今後の記事づくりの参考にさせていただきます。",
      "リクエストへの返信はできません。ご相談の窓口ではありませんので、ご了承ください。",
    ],
    link: { href: "/articles", label: "記事を検索する" },
  },
  {
    id: "2026-12-28-new-articles",
    date: "2026-12-28",
    category: "update",
    title: "支援する人の気持ちや迷いを考える記事など、4本を公開しました",
    body: [
      "「利用者から自分のことを聞かれたとき｜答えても答えなくても迷いが残るのはなぜか」",
      "「『いい支援のために、自分を大切に』が苦しくなるとき｜自分を大切にする理由と、条件の違い」",
      "「利用者によって、心の動き方が違う｜同じように共感できない自分をどう受け止めるか」",
      "「自分の本音が分からないのはなぜだろう｜本音に気づきにくくなる背景と、人の本音との向き合い方」",
      "いずれも、記事一覧の「新着」からお読みいただけます。",
    ],
    link: { href: "/articles/helper-self-disclosure", label: "いちばん新しい記事を読む" },
  },
  {
    id: "2026-12-20-psychology-myths-series",
    date: "2026-12-20",
    category: "update",
    title: "新しいシリーズ「心理学の“よく聞く話”を確かめる」の記事を5本公開しました",
    body: [
      "よく知られた心理学の説明について、もとの研究で何が確かめられ、何が確かめられていないのかを整理するシリーズです。",
      "1本目「怒りは吐き出せば減るのか」",
      "2本目「意志力は使うと減るのか」",
      "3本目「スタンフォード監獄実験は何を示したのか」",
      "4本目「悲しみに『順番』はあるのか」",
      "5本目「マズローの『ピラミッド』は本人の図ではない」",
    ],
    link: { href: "/articles/anger-venting-catharsis", label: "1本目から読む" },
  },
  {
    id: "2026-12-13-lived-experience",
    date: "2026-12-13",
    category: "update",
    title: "新しい記事「『経験したから分かる』『経験がないから分からない』」を公開しました",
    body: [
      "「当事者経験がある支援者は自分と重ねすぎる」「苦労を知らない支援者には分からない」。正反対に見える二つの声を手がかりに、研究で分かっていることと限界を分けて、支援する力の見方を整理しました。",
      "当事者経験のある方も、ない方も、人を支える仕事をしている方に向けた記事です。",
    ],
    link: { href: "/articles/helper-lived-experience", label: "記事を読む" },
  },
  {
    id: "2026-11-30-line",
    date: "2026-11-30",
    category: "line",
    title: "LINEにご登録いただくと届くもの",
    body: [
      "いしずえのLINEにご登録いただくと、登録の翌日から7日間、1日1通の短い解説が届きます。読むだけで大丈夫で、いつでも解除できます。",
      "新規のご相談の受付を再開するときは、LINEにご登録の方へ先にお知らせします。",
    ],
    link: { href: "https://lin.ee/6H8Pzo6", label: "LINEに登録する" },
  },
  {
    id: "2026-11-30-working-memory",
    date: "2026-11-30",
    category: "update",
    title: "新しい記事「『何度伝えても覚えていない』とき、記憶の入口で起きていること」を公開しました",
    body: [
      "2026年11月に公開された総説論文をもとに、ワーキングメモリと記憶のつながり、支援の場でできる伝え方を整理しました。",
      "高次脳機能障害や認知症のある方を支援している方に向けた記事です。",
    ],
    link: { href: "/articles/memory-entrance-working-memory", label: "記事を読む" },
  },
  {
    id: "2026-11-29-article-design",
    date: "2026-11-29",
    category: "update",
    title: "記事ページと記事一覧を読みやすくしました",
    body: [
      "記事ページのデザインを新しくし、見出しごとの区切り・目次・読んだ量の線を加えました。",
      "記事一覧から記事を開いて「戻る」と、元の位置と選んでいた状態に戻るようになりました。",
    ],
    link: { href: "/articles", label: "記事一覧へ" },
  },
];

/** "2026-11-30" → "2026.11.30" */
export function formatNewsDate(d: string): string {
  return d.replace(/-/g, ".");
}

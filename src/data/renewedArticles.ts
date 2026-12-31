/**
 * src/data/renewedArticles.ts — リニューアル(本文の書き直し)をした記事と、その日付
 *
 * 運営者用の閲覧数ページ(/admin/views)で、リニューアルした記事を分けて見るためだけに使う。
 * 記事の表示・推薦・サイトマップには使わない。
 *
 * - renewedAt は、書き直した本文を本番に上げた日(日本時間)。この日を境に、前後の閲覧数を比べる。
 * - 記事を書き直したら、1行足す。もう一度大きく書き直したときは、日付を新しい日に変える。
 * - 誤字の修正や部品の差し替えなど、本文の書き直しでない変更は入れない。
 *
 * 2026-12-08 時点の一覧は、GitHub の履歴から「1つの記事だけを大きく(50行以上)書き換えた更新」を拾って作った。
 * 新しく追加した記事(書き直しではないもの)は入れていない。
 */

export type RenewedArticle = { path: string; renewedAt: string }

export const RENEWED_ARTICLES: RenewedArticle[] = [
  { path: "/articles/exhausted-by-being-nice", renewedAt: "2026-12-04" },
  { path: "/articles/existential-emptiness", renewedAt: "2026-12-04" },
  { path: "/articles/burnout-recovery-period", renewedAt: "2026-12-05" },
  { path: "/articles/helper-retelling-memory", renewedAt: "2026-12-05" },
  { path: "/articles/helper-goal-adjustment", renewedAt: "2026-12-05" },
  { path: "/articles/empathy-fatigue-by-job-type", renewedAt: "2026-12-05" },
  { path: "/articles/thinker-holmes-time", renewedAt: "2026-12-05" },
  { path: "/articles/thinker-socrates-midwife", renewedAt: "2026-12-05" },
  { path: "/articles/thinker-frankl-existential-vacuum", renewedAt: "2026-12-05" },
  { path: "/articles/counseling-end-timing", renewedAt: "2026-12-05" },
  { path: "/articles/helper-harassment-gray-zone", renewedAt: "2026-12-05" },
  { path: "/articles/helper-stop-self-sacrifice", renewedAt: "2026-12-05" },
  { path: "/articles/helper-self-effacement-family", renewedAt: "2026-12-05" },
  { path: "/articles/caregiver-grief", renewedAt: "2026-12-06" },
  { path: "/articles/compassion-fatigue-complete", renewedAt: "2026-12-06" },
  { path: "/articles/messiah-complex", renewedAt: "2026-12-06" },
  { path: "/articles/helper-case-overload", renewedAt: "2026-12-06" },
  { path: "/articles/helper-night-shift-mental-health", renewedAt: "2026-12-06" },
  { path: "/articles/helper-burnout-vs-depression", renewedAt: "2026-12-06" },
  { path: "/articles/feeling-nothing", renewedAt: "2026-12-06" },
  { path: "/articles/helper-team-fatigue", renewedAt: "2026-12-07" },
  { path: "/articles/helper-workplace-stress", renewedAt: "2026-12-07" },
  { path: "/articles/helper-empathy-overload", renewedAt: "2026-12-07" },
  { path: "/articles/burnout-not-recovering", renewedAt: "2026-12-19" },
  { path: "/articles/moral-injury", renewedAt: "2026-12-19" },
  { path: "/articles/conversation-fatigue", renewedAt: "2026-12-19" },
  { path: "/articles/burnout-recovery-methods", renewedAt: "2026-12-30" },
  { path: "/articles/burnout-back-to-work", renewedAt: "2026-12-30" },
  { path: "/articles/burnout-early-signs", renewedAt: "2026-12-30" },
  { path: "/articles/burnout-syndrome-complete", renewedAt: "2026-12-30" },
  { path: "/articles/helper-burnout-pillar", renewedAt: "2026-12-30" },
  { path: "/articles/quit-job-no-next", renewedAt: "2026-12-30" },
  { path: "/articles/compassion-fatigue-vs-burnout", renewedAt: "2026-12-31" },
  { path: "/articles/compassion-fatigue-vs-depression", renewedAt: "2026-12-31" },
  { path: "/articles/helper-depression-check", renewedAt: "2026-12-31" },
  { path: "/articles/helper-empathy-check", renewedAt: "2026-12-31" },
]

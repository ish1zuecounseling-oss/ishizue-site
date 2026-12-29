// src/pages/RequestPage.tsx
// 記事リクエストとご意見の入口(LINEのメニューから開く。/request)
// ・入力欄と送り先は、もとからある2つの部品(ArticleRequest / FeedbackButton)をそのまま使う
// ・検索に出すページではないので noindex。scripts/verifyHead.ts の NOINDEX_PAGES にも入れてある

import { Helmet } from "react-helmet-async"
import { Link } from "react-router-dom"
import ArticleRequest from "../components/ArticleRequest"
import FeedbackButton from "../components/FeedbackButton"

const CARD = "rounded-2xl p-5"
const CARD_STYLE = { background: "#fbf7ef", border: "1px solid #ece3d3" }
const SERIF = { fontFamily: "'Noto Serif JP', Georgia, serif" }

export default function RequestPage() {
  return (
    <>
      <Helmet>
        <title>記事リクエスト・ご意見｜こころの相談室 いしずえ</title>
        <meta name="description" content="読みたい記事のリクエストと、サイトへのご意見を匿名で送れるページです。" />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://www.ishizue-counseling.jp/request" />
      </Helmet>

      <div className="max-w-md mx-auto px-5 py-10">
        <h1 className="text-2xl text-stone-800 tracking-wide mb-3" style={SERIF}>記事リクエスト・ご意見</h1>
        <p className="text-sm text-stone-600 leading-[1.9] mb-6">読みたいテーマや、感想を送れます。お名前は要りません。</p>

        <div className="space-y-4">
          <section className={CARD} style={CARD_STYLE}>
            <h2 className="text-base font-medium text-stone-800 mb-1">読みたい記事がある</h2>
            <p className="text-[13px] text-stone-600 leading-relaxed mb-4">知りたいことや、困っていることのテーマを教えてください。</p>
            <ArticleRequest query="" standalone />
          </section>

          <section className={CARD} style={CARD_STYLE}>
            <h2 className="text-base font-medium text-stone-800 mb-1">感想や意見を伝えたい</h2>
            <p className="text-[13px] text-stone-600 leading-relaxed mb-4">記事やノートの感想、使いにくいところなどを教えてください。</p>
            <FeedbackButton variant="page" />
          </section>
        </div>

        <p className="text-[13px] text-stone-600 leading-[1.9] mt-6">
          いただいたご意見は、今後の記事やサイトづくりの参考にします。すべてを記事にすることや、返信をお約束するものではありません。
        </p>
        <p className="mt-8 text-center">
          <Link to="/articles" className="text-sm text-stone-600 underline underline-offset-4">心理学の記事を見る</Link>
        </p>
      </div>
    </>
  )
}

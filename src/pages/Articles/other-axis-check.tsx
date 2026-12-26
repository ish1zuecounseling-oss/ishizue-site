import { useBackState } from "../../hooks/useBackState"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { useCheckCompleteOnView } from "../../lib/useCheckCompleteOnView"
import CheckLineInfo from "../../components/CheckLineInfo"
import CheckAfterResult, { CheckCareNote } from "../../components/CheckAfterResult"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const CHECK_NAME = "other-axis-check"

const checkItems = [
  "「自分はどうしたいか」より「相手はどうしたいか」を先に考えてしまう",
  "人の顔色や機嫌が気になって、常に確認してしまう",
  "断ることに強い罪悪感・恐怖感がある",
  "相手が不機嫌だと、自分のせいかと感じる",
  "「本当はどうしたいか」と聞かれると答えが出ない",
  "人に嫌われることへの恐れが強い",
  "会議や話し合いで、自分の意見より場の空気を優先する",
  "「いい人」でいなければという感覚が強い",
  "人と話した後、「あれでよかったか」と振り返ることが多い",
  "感情を出すことへの強い抵抗がある",
  "「迷惑をかけてはいけない」という意識が常にある",
  "自分のニーズより相手のニーズを優先することが習慣になっている",
  "褒められると安心するが、批判されると全否定された気になる",
  "自分の感情より相手の感情の方がいつも大きく感じる",
  "「自分さえ我慢すれば」とよく思う",
]

type Level = "low" | "mid" | "high" | null

function getLevel(score: number): Level {
  if (score === 0) return null
  if (score <= 4) return "low"
  if (score <= 9) return "mid"
  return "high"
}

/* 当てはまった数による区切り(4/5・9/10)は、説明文を分けるための便宜上のもの。
   研究で確かめられた基準ではないため、状態や支援の必要性を数で判定する書き方はしない(A199と同じ方針) */
const resultConfig = {
  low: {
    label: "他人軸の傾向は、比較的少ないのかもしれません",
    message: "自分がどうしたいかを、ある程度大切にできているのかもしれません。支援職では、役割を続けるうちに、相手を優先する場面が増えていくこともあります。",
  },
  mid: {
    label: "相手を優先する場面が、多くなっているのかもしれません",
    message: "自分がどうしたいかより、相手がどう思うかを先に考える場面が増えているのかもしれません。性格だけの問題とは限らず、職場での立場や、今の人間関係が関わっていることもあります。",
  },
  high: {
    label: "相手の反応を基準にする場面が、多いのかもしれません",
    message: "自分の気持ちより、相手の反応のほうが大きく感じられることがあるかもしれません。当てはまる項目が多いことは、あなたが弱いことや、変われないことを示すものではありません。周りに合わせることで、これまで自分を守ってきた面があるのかもしれません。",
  },
}

const LINE_URL = "https://lin.ee/TZxEE00?type=impostor"

const FAQ_ITEMS = [
  {
    q: "他人軸とは何ですか?",
    a: "他人軸とは、自分の行動・感情・価値判断の基準が「相手がどう思うか」に偏っている状態です。自分の感覚や欲求より他者の反応を優先する状態が続くと、自分の感覚や望みが見えにくくなることがあります。病名や診断名ではありません。",
  },
  {
    q: "他人軸は、なぜ変わりにくいのですか？",
    a: "意志の弱さだけが理由とは限りません。これまでの人間関係の中で身についた「役に立つことで価値を保てる」「失望させると関係が終わる」といった見方(ワーキングモデル)が、関わっていることがあります。今の職場での立場や、相手との関係が影響している場合もあります。すぐに変えようとしなくても、どんな場面で起きやすいかに気づくことが手がかりになることがあります。",
  },
  {
    q: "何項目当てはまったら注意が必要ですか?",
    a: "「何項目以上なら注意が必要」という、研究で確かめられた基準はありません。結果の説明は当てはまった数で3つに分けていますが、読みやすくするための区切りです。当てはまる数にかかわらず、眠れない、食事がとれない、気分の落ち込みが続くなど、日常生活に影響が出ているときは、医療機関に相談することもできます。",
  },
  {
    q: "このチェックは診断として使えますか?",
    a: "このチェックは医学的・心理学的な診断ではなく、今の状態に気づくための目安です。結果に関わらず、気になることがあれば専門家への相談をおすすめします。",
  },
]

export default function OtherAxisCheck() {
  const [checked, setChecked] = useBackState<boolean[]>("checked", new Array(15).fill(false))

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = [...prev]
      next[i] = !next[i]
      return next
    })
  }

  const score  = checked.filter(Boolean).length
  const level  = getLevel(score)
  const result = level ? resultConfig[level] : null
  const barPct = Math.round((score / 15) * 100)

  // ▼ GA4イベント送信:結果が画面に表示されて2秒たったときに1回だけ送信(タップのたびに送らない)
  const resultRef = useCheckCompleteOnView(CHECK_NAME, score, level, 15)

  return (
    <ArticleLayout
      title="他人軸チェック｜15項目で「人の目が気になる・断れない」状態を確認"
      description="他人軸のセルフチェック(15項目)。「断れない」「人の顔色が気になる」「自分がどうしたいかわからない」状態を確認できます。結果別に構造的な原因を解説。公認心理師・松本龍児監修。"
      url="https://www.ishizue-counseling.jp/articles/other-axis-check"
      date="2026-05-13"
      tags={["boundary", "burnout", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「また相手に合わせてしまった」「自分がどうしたいかわからない」——そうした感覚には、他人軸と呼ばれる傾向が関わっていることがあります。15項目で、今の自分を振り返ることができます。
      </p>

      <p>
        以下の項目を読んで、当てはまると感じるものをタップしてください。
      </p>

      <h2>他人軸セルフチェック(15項目)</h2>

      {/* スコアバー */}
      <div className="score-header">
        <span className="score-label">選択した項目</span>
        <span className="score-number">
          {score}
          <span className="score-total"> / 15</span>
        </span>
      </div>
      <div className="bar-bg">
        <div
          className="bar-fill bar-low"
          style={{ width: `${barPct}%` }}
        />
      </div>

      <div className="checklist">
        {checkItems.map((text, i) => (
          <div
            key={i}
            className={`check-item${checked[i] ? " checked" : ""}`}
            onClick={() => toggle(i)}
            role="checkbox"
            aria-checked={checked[i]}
            tabIndex={0}
            onKeyDown={(e) => e.key === " " && toggle(i)}
          >
            <div className="checkbox">
              <div className="checkmark" />
            </div>
            <p className="item-text">{text}</p>
          </div>
        ))}
      </div>

      <div className="my-4 p-3 rounded-xl bg-white border border-stone-200 text-xs text-stone-600 leading-[1.8]">
        <p className="font-medium text-stone-700 mb-1">結果の読み方</p>
        <p>結果の説明は、当てはまった数によって3つに分けています(1〜4項目 ／ 5〜9項目 ／ 10項目以上)。読みやすくするための区切りで、研究で確かめられた基準ではありません。支援が必要かどうかを判定するものでもありません。</p>
      </div>

      {result && (
        <div ref={resultRef}>
          {/* 結果ボックス */}
          <div style={{ background: "#f7faf8", border: "1.5px solid #d5e3db", borderRadius: "12px", padding: "1.25rem", margin: "1.25rem 0" }}>
            <p style={{ fontSize: "12px", color: "#78716c", marginBottom: "4px" }}>{score}項目 / 15項目</p>
            <p style={{ fontSize: "16px", fontWeight: 600, color: "#1c1917", marginBottom: "8px", fontFamily: "'Noto Serif JP', serif" }}>{result.label}</p>
            <p style={{ fontSize: "13px", color: "#57534e", lineHeight: 1.8 }}>{result.message}</p>
          </div>

          {/* 関連するテーマの案内 */}
          <div className="p-4 rounded-xl mb-3" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
            <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              他人軸の背景に、<strong>自分と相手の「境界線」のあいまいさ</strong>が関わっていることもあります。<br />
              気になる方は、あわせて読むこともできます。
            </p>
            <Link to="/articles/boundary-what"
              className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900">
              → 境界線とは?「断れない・抱え込む」の背景を読む
            </Link>
          </div>

          {/* 構造理解リンク */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-100 mb-4">
            <p className="text-xs font-medium text-stone-600 mb-2">「なぜこうなるのか」を構造から理解する</p>
            <div className="flex flex-col gap-1.5">
              <Link to="/articles/other-axis-what" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
                → 他人軸とは?抜け出せない理由と原因(ピラー記事)
              </Link>
              <Link to="/articles/working-model" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
                → ワーキングモデルとは?断れない・他人軸の構造的な理由
              </Link>
              <Link to="/articles/boundary-what" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
                → 境界線とは?人間関係で疲れやすい人のためのバウンダリー
              </Link>
              <Link to="/articles/low-self-esteem-why" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
                → 自己肯定感が低い原因｜頑張っても変わらない本当の理由
              </Link>
            </div>
          </div>

          {/* マッチング誘導ブロック(受付休止中は出さない) */}
          {ACCEPTING_NEW_CLIENTS && (
            <div className="p-4 rounded-xl mb-3" style={{ background: "rgba(245, 158, 11, 0.04)", border: "1px solid rgba(245, 158, 11, 0.2)" }}>
              <p className="text-[10px] font-medium mb-1.5 tracking-wider" style={{ color: "#c4904a" }}>カウンセリングを検討する前に</p>
              <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                いしずえカウンセリングが、あなたに合うかどうか
              </p>
              <p className="text-xs text-stone-600 leading-relaxed mb-2.5">
                カウンセリングは「合う・合わない」がはっきり分かれます。
                10項目で相性を確認できます(合わないと出たら別の選択肢も案内しています)。
              </p>
              <Link to="/articles/counseling-matching-check"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all bg-white">
                合う人・合わない人チェック(10項目)を見る →
              </Link>
            </div>
          )}
        </div>
      )}

      <CheckCareNote />

      <h2>他人軸はなぜ起きるのか</h2>
      <p>
        他人軸は、「性格」や「意志の弱さ」だけで起きるものとは限りません。
        <strong><Link to="/articles/working-model" className="underline underline-offset-2 text-stone-600">ワーキングモデル(内的作業モデル)</Link></strong>や、今の職場・人間関係が関わっていることがあります。たとえば、次のような見方です。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・「役に立てる自分だけが受け入れてもらえる」という前提</p>
        <p>・「断ると関係が終わる」という恐れ</p>
        <p>・「素の自分では不十分」という感覚</p>
      </div>
      <p>
        こうした見方は、自分では気づかないうちに働いていることがあります。
        「もっと自分を大切に」と思っても、すぐには変わりにくいことがあるのは、そのためかもしれません。
      </p>
      <p>
        詳しくは→ <Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸とは?抜け出せない理由と原因</Link>
      </p>

      <h2 id="after-result">結果を見たあとに</h2>
      <CheckAfterResult />

      <CheckLineInfo checkName={CHECK_NAME} level={level} url={LINE_URL} />

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <p className="check-disclaimer">
        このチェックは診断ではなく、自分の状態に気づくための目安として活用してください。
      </p>

      <ArticleFooterLinks type="self-function" exclude={["/articles/other-axis-check"]} hidePausedLine />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ(公認心理師・松本 龍児)が執筆しています。
      </div>
    </ArticleLayout>
  )
}

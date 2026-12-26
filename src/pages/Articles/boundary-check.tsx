import { useBackState } from "../../hooks/useBackState"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { useCheckCompleteOnView } from "../../lib/useCheckCompleteOnView"
import CheckLineInfo from "../../components/CheckLineInfo"
import CheckAfterResult, { CheckCareNote } from "../../components/CheckAfterResult"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const CHECK_NAME = "boundary-check"

const checkItems = [
  "頼まれると断れない・NOが言えない",
  "相手が不機嫌だと、自分のせいかと感じる",
  "「迷惑をかけてはいけない」という感覚が強い",
  "相手の感情をそのまま受け取ってしまう",
  "「どこまでが自分の責任か」がわからなくなる",
  "人と関わった後、強い消耗感がある",
  "「NO」と言った後に強い罪悪感が出る",
  "相手の気持ちを優先して、自分の気持ちを後回しにする",
  "利用者・相手の問題を自分の問題のように感じる",
  "「助けなければ」という衝動を止められない",
  "自分のペースで動けないことが多い",
  "「これは自分の問題か、相手の問題か」が区別できない",
  "人に合わせすぎて、自分の本音がわからなくなる",
  "「断ったら関係が壊れる」という恐れが強い",
  "休んでいても「何かしなければ」という感覚が抜けない",
]

/** 項目を「どの領域の境界線か」に分ける(番号は checkItems の並び順) */
const AREAS = [
  { key: "emotion", label: "感情の境界線", items: [1, 3, 5],
    desc: "相手の気分や感情を、自分のものとして受け取りやすいのかもしれません。人と会ったあとの疲れにつながることがあります。",
    link: { to: "/articles/helper-empathy-overload", text: "共感しすぎて疲れる理由" } },
  { key: "responsibility", label: "責任の境界線", items: [4, 8, 9, 11],
    desc: "「どこまでが自分の責任か」が広がりやすいのかもしれません。相手の問題まで背負ってしまうことがあります。",
    link: { to: "/articles/helper-boundary-how-to", text: "境界線の引き方——抱え込まないために" } },
  { key: "refuse", label: "断ることへの恐れ", items: [0, 2, 6, 13],
    desc: "断ると関係が壊れる・迷惑をかけると感じやすいのかもしれません。NOのあとに、罪悪感が残ることがあります。",
    link: { to: "/articles/helper-cannot-say-no", text: "断れない原因とは——NOが言えない心理" } },
  { key: "self", label: "自分の本音", items: [7, 12],
    desc: "相手に合わせることが先に立ち、自分がどうしたいかが見えにくくなっているのかもしれません。",
    link: { to: "/articles/other-axis-what", text: "他人軸とは——抜け出せない理由" } },
  { key: "time", label: "時間・休息の境界線", items: [10, 14],
    desc: "自分のペースや休む時間を、守りにくくなっているのかもしれません。休んでいても「何かしなければ」と感じることがあります。",
    link: { to: "/articles/tired-but-cannot-rest", text: "疲れているのに休めない理由" } },
] as const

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
    label: "境界線は、比較的保てているのかもしれません",
    message: "自分のことと相手のことを、ある程度分けて考えられているのかもしれません。支援職では、仕事を続けるうちに、境界線があいまいになる場面が増えることもあります。",
  },
  mid: {
    label: "境界線があいまいになる場面が、増えているのかもしれません",
    message: "相手の感情を引き受けたり、断ったあとに罪悪感が残ったりする場面が増えているのかもしれません。性格だけの問題とは限らず、仕事の量や、職場での立場が関わっていることもあります。",
  },
  high: {
    label: "境界線があいまいになる場面が、多いのかもしれません",
    message: "相手の感情や責任を、自分のものとして引き受けやすくなっているのかもしれません。当てはまる項目が多いことは、あなたが弱いことや、変われないことを示すものではありません。引き受けることで、これまで周りを支えてきた面があるのかもしれません。",
  },
}

const LINE_URL = "https://lin.ee/6H8Pzo6?type=compassion"

const FAQ_ITEMS = [
  {
    q: "境界線チェックは何項目当てはまったら注意ですか?",
    a: "「何項目以上なら注意が必要」という、研究で確かめられた基準はありません。結果の説明は当てはまった数で3つに分けていますが、読みやすくするための区切りです。当てはまる数にかかわらず、眠れない、食事がとれない、気分の落ち込みが続くなど、日常生活に影響が出ているときは、医療機関に相談することもできます。",
  },
  {
    q: "境界線(バウンダリー)とは何ですか?",
    a: "境界線とは「どこまでが自分で、どこからが他人か」を分ける心理的な感覚です。自分の感情・責任・エネルギー・時間と、他者のそれとを区別する力で、「自他境界」とも呼ばれます。これがあいまいになると、断れない・抱え込む・人の感情を引き受けすぎるといったことが、起きやすくなる場合があります。",
  },
  {
    q: "境界線にはどんな種類がありますか?",
    a: "代表的には4種類あります。①身体的境界線(物理的距離・接触)、②感情的境界線(自分と他人の感情を区別する)、③時間的境界線(自分の時間を守る)、④責任の境界線(自分が負うべき範囲を見極める)。支援職では、②感情的境界線と④責任の境界線があいまいになりやすいと考えられます。",
  },
  {
    q: "境界線が薄いのはなぜですか?",
    a: "意志や性格だけの問題とは限りません。これまでの人間関係の中で身についた「断ると嫌われる」「相手に合わせないと関係が壊れる」といった見方(ワーキングモデル)が、関わっていることがあります。人手不足や、断りにくい立場など、今の環境が影響している場合もあります。",
  },
  {
    q: "境界線と他人軸はどう違いますか?",
    a: "重なり合う概念ですが、視点が異なります。境界線は「自分と他者の領域を分けるライン」を指し、他人軸は「自分の判断基準を相手側に置いている状態」を指します。両方が重なって見られることもあります。",
  },
  {
    q: "境界線は引けるようになりますか?",
    a: "少しずつ引きやすくなっていくことがあります。変わり方や時間には個人差があり、職場や相手との関係によっては、断ることが安全とは限らない場面もあります。「断る練習」だけでなく、どんな場面で引き受けやすいのかを振り返ることが、手がかりになる場合もあります。一人で取り組みづらいときは、信頼できる人や専門家と一緒に整理する方法もあります。",
  },
  {
    q: "このチェックは診断として使えますか?",
    a: "このチェックは医学的・心理学的な診断ではなく、今の状態に気づくための目安です。結果に関わらず、気になることがあれば専門家への相談をおすすめします。",
  },
]

export default function BoundaryCheck() {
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

  // 領域ごとの当てはまり(割合の高い順)。いちばん高い領域を「中心」として示す
  const areaScores = AREAS.map((a) => {
    const hit = a.items.filter((i) => checked[i]).length
    return { ...a, hit, ratio: hit / a.items.length }
  }).sort((a, b) => b.ratio - a.ratio || b.hit - a.hit)
  const topArea = areaScores[0]?.hit ? areaScores[0] : null

  // ▼ GA4イベント送信:結果が画面に表示されて2秒たったときに1回だけ送信(タップのたびに送らない)
  const resultRef = useCheckCompleteOnView(CHECK_NAME, score, level, 15)

  return (
    <ArticleLayout
      title="境界線チェック15項目｜バウンダリー無料セルフ診断【公認心理師監修】"
      description="「断れない」「人の感情を引き受けすぎる」「どこまでが自分の責任かわからない」——境界線(バウンダリー)を15項目・2分で無料セルフチェック。結果別に薄くなる構造的原因(ワーキングモデル・他人軸)を解説。公認心理師・松本龍児監修。"
      url="https://www.ishizue-counseling.jp/articles/boundary-check"
      date="2026-05-15"
      tags={["boundary", "compassion", "check"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「断れない」「人の感情を引き受けすぎる」「どこまでが自分の責任かわからない」——
        それは<strong>境界線(バウンダリー / 自他境界)</strong>が薄くなっているサインかもしれません。
      </p>

      <p>
        境界線(バウンダリー)とは「どこまでが自分で、どこからが他人か」を分ける心理的な感覚で、
        感情・責任・時間・エネルギーを自分と他者で区別する力のことを指します。
        この境界線があいまいになると、人間関係でも仕事でも、気づかないうちに疲れがたまることがあります。
      </p>

      {/* この記事でわかること:ナビ */}
      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・15項目の無料セルフチェック(下にスクロール、約2分)</li>
          <li>・結果の読み方と、結果を見たあとに選べること</li>
          <li>・境界線(バウンダリー)の<strong>4つの種類</strong>(身体・感情・時間・責任)</li>
          <li>・境界線が薄くなる<strong>背景として考えられること</strong>(ワーキングモデル・他人軸)</li>
          <li>・よくある質問(何項目で注意?他人軸との違い?引けるようになる?)</li>
        </ul>
      </nav>

      <p>
        以下の項目を読んで、当てはまると感じるものをタップしてください。直感で構いません。
      </p>

      <h2>境界線セルフチェック(15項目・無料)</h2>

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
          <div style={{ background: "#f7faf8", border: "1.5px solid #d5e3db", borderRadius: "12px", padding: "1.25rem", margin: "1.25rem 0 0.75rem" }}>
            <p style={{ fontSize: "12px", color: "#78716c", marginBottom: "4px" }}>{score}項目 / 15項目</p>
            <p style={{ fontSize: "16px", fontWeight: 600, color: "#1c1917", marginBottom: "8px", fontFamily: "'Noto Serif JP', serif" }}>{result.label}</p>
            <p style={{ fontSize: "13px", color: "#57534e", lineHeight: 1.8 }}>{result.message}</p>
          </div>

          {/* 領域ごとの当てはまった数 */}
          <div className="p-4 rounded-xl bg-white border border-stone-200 mb-3">
            <p className="text-xs font-medium text-stone-600 mb-2.5">領域ごとの当てはまった数</p>
            <div className="space-y-2">
              {areaScores.map((a) => (
                <div key={a.key}>
                  <div className="flex justify-between text-[12px] text-stone-600 mb-0.5">
                    <span style={{ fontWeight: topArea?.key === a.key ? 600 : 400, color: topArea?.key === a.key ? "#2C1F14" : undefined }}>{a.label}</span>
                    <span className="text-stone-400">{a.hit}/{a.items.length}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: "#f0ebe3" }}>
                    <div style={{ width: `${Math.round(a.ratio * 100)}%`, height: 6, borderRadius: 3, background: topArea?.key === a.key ? "#7C9A8A" : "#c9d6cf" }} />
                  </div>
                </div>
              ))}
            </div>
            {topArea && (
              <div className="mt-3 pt-3 border-t border-stone-100">
                <p className="text-sm text-stone-700 leading-[1.9]" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                  今回の回答で、当てはまった割合がいちばん高かったのは<strong>「{topArea.label}」</strong>でした。
                </p>
                <p className="text-xs text-stone-600 leading-[1.9] mt-1">{topArea.desc}</p>
                <Link to={topArea.link.to} className="inline-block text-xs text-stone-600 hover:text-stone-900 underline underline-offset-2 mt-1">
                  → {topArea.link.text}
                </Link>
              </div>
            )}
          </div>

          {/* 他人軸チェックへの連鎖 */}
          <div className="p-4 rounded-xl mb-3" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
            <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              境界線のあいまいさの背景に、自分の感覚より相手の反応を優先する<strong>「他人軸」</strong>が関わっていることもあります。<br />
              気になる方は、別のチェックで振り返ることもできます。
            </p>
            <Link to="/articles/other-axis-check"
              className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900">
              → 他人軸チェック(15項目)を見る
            </Link>
          </div>

          {/* 構造理解リンク */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-100 mb-4">
            <p className="text-xs font-medium text-stone-600 mb-2">「なぜこうなるのか」を構造から理解する</p>
            <div className="flex flex-col gap-1.5">
              <Link to="/articles/boundary-what" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
                → 境界線とは?バウンダリーが薄くなる構造(ピラー記事)
              </Link>
              <Link to="/articles/working-model" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
                → ワーキングモデルとは?断れない・境界線の構造的な理由
              </Link>
            </div>
          </div>

          {/* マッチング誘導ブロック(相談受付中のみ表示) */}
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

      <h2>境界線(バウンダリー)とは——「自他境界」の心理的な感覚</h2>
      <p>
        境界線(バウンダリー / boundary)は、心理学において<strong>「自分と他者の間に引く適切な心理的境界線」</strong>を指します。
        日本語では「境界線」「境界感覚」「自他境界」「限界設定」などと訳されます。
      </p>
      <p>
        境界線がしっかりしていると、自分の感情・思考・時間・身体・エネルギーを守りながら、
        相手の領域も尊重できます。
        逆に境界線が曖昧だと、他者の感情や責任を自分のものとして引き受けすぎ、
        疲れや、人間関係のしんどさにつながることがあります。
      </p>

      <h2>境界線(バウンダリー)の4つの種類</h2>
      <p>
        境界線は領域ごとに次の4種類に整理できます。
        どの境界線が薄くなっているかは人によって異なります。
      </p>
      <div className="card space-y-3 text-sm text-stone-700">
        <div>
          <p className="font-medium mb-1">① 身体的境界線</p>
          <p className="text-stone-600 leading-[1.9]">物理的距離や接触に関する境界線。「近すぎる」「触れられたくない」と感じたときに守れるかどうか。</p>
        </div>
        <div>
          <p className="font-medium mb-1">② 感情的境界線</p>
          <p className="text-stone-600 leading-[1.9]">自分の感情と他者の感情を区別する境界線。相手の不機嫌を自分のせいだと感じやすいときは、ここがあいまいになっているのかもしれません。支援職では、特にあいまいになりやすいと考えられる領域です。</p>
        </div>
        <div>
          <p className="font-medium mb-1">③ 時間的境界線</p>
          <p className="text-stone-600 leading-[1.9]">自分の時間とペースを守る境界線。「頼まれると自分の予定を後回しにする」「休めない」が典型です。</p>
        </div>
        <div>
          <p className="font-medium mb-1">④ 責任の境界線</p>
          <p className="text-stone-600 leading-[1.9]">「どこまでが自分の責任で、どこからが相手の責任か」を区別する境界線。支援職では、利用者・家族・同僚の問題を、自分の責任として抱え込みやすくなることがあります。</p>
        </div>
      </div>

      <h2>境界線が薄くなる理由——「ワーキングモデル」と「他人軸」</h2>
      <p>
        境界線の薄さは、「意志が弱い」「性格の問題」だけで起きるものとは限りません。
        <strong><Link to="/articles/working-model" className="underline underline-offset-2 text-stone-600">ワーキングモデル(内的作業モデル)</Link></strong>
        と<strong><Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600">他人軸</Link></strong>
        が関わっていることがあります。仕事の量や職場での立場など、今の環境が影響している場合もあります。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・「断ると嫌われる」という強い恐れ(ワーキングモデル)</p>
        <p>・「相手に合わせることが当然」という前提(他人軸)</p>
        <p>・「自分のニーズより相手のニーズが優先」という習慣</p>
        <p>・「迷惑をかけてはいけない」という強い罪悪感</p>
      </div>
      <p>
        こうした見方は、これまでの人間関係の中で身についてきたもので、
        意識して変えようとしても、すぐには変わりにくいことがあります。
        <strong>どんな場面で起きやすいかに気づくこと</strong>が、手がかりになる場合があります。
      </p>
      <p>
        詳しくは→ <Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線とは?バウンダリーの基本と構造(ピラー記事)</Link>
      </p>

      <h2 id="after-result">結果を見たあとに</h2>
      <CheckAfterResult />

      <CheckLineInfo checkName={CHECK_NAME} level={level} url={LINE_URL} />

      <h2>境界線についてよくある質問(FAQ)</h2>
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

      <ArticleFooterLinks type="check" exclude={["/articles/boundary-check"]} hidePausedLine />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ(公認心理師・松本 龍児)が執筆しています。
      </div>
    </ArticleLayout>
  )
}

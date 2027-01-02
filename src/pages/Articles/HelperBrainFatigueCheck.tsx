import SafetyCard from "../../components/SafetyContact"
import { useBackState } from "../../hooks/useBackState"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, PAUSED_COPY, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"
import { useCheckCompleteOnView } from "../../lib/useCheckCompleteOnView"
import { useLineClickFromCheck } from "../../lib/useCheckTracking"

const CHECK_NAME = "helper-brain-fatigue-check"

const checkItems = [
  "考えること自体がしんどく感じる",
  "休んでも疲れが回復した感じがしない",
  "同じミスや忘れ物が増えた",
  "ぼーっとする時間が増えた",
  "集中力が続かない、すぐ気が散る",
  "判断や決断に時間がかかるようになった",
  "些細なことでイライラしやすくなった",
  "感情のコントロールが難しいと感じる",
  "やる気が出ない、何もしたくない",
  "仕事が終わっても頭が切り替わらない",
  "夜中に目が覚める、眠りが浅い",
  "食欲の変化がある（食べられない・過食）",
  "頭痛・肩こり・眼精疲労が続いている",
  "休日もだるくて動けない",
  "スマホやSNSをやめられない・依存気味",
  "情報を見ても頭に入ってこない",
  "人と話すのがしんどい",
  "以前楽しかったことに興味がわかない",
  "「このまま続けられるか」と感じることがある",
]

type Level = "low" | "mid" | "high" | null

function getLevel(score: number): Level {
  if (score === 0) return null
  if (score <= 5) return "low"
  if (score <= 12) return "mid"
  return "high"
}

const resultConfig = {
  low: {
    label: "選んだ項目は、少なめです",
    color: "#8FAF9F",
    bg: "#f0f7f4",
    border: "#c5ddd5",
    message: "数が少なくても、つらいときは、医療機関に相談してください。体の症状があるときは、まず内科などで確かめてください。支援職の疲れは気づかないまま蓄積することが多いです。余裕があるうちにセルフケアの習慣を整えておくことが、長く働き続ける土台になります。",
    cvHeading: whenOpen("余裕がある今のうちに、状態を言語化しておく", PAUSED_COPY.light.heading),
    cvBody: whenOpen("余裕があるうちに、今の状態を言葉にしておくこともできます。", PAUSED_COPY.light.body),
    cvButton: `今の状態を整理しておく${FREE_FIRST}`,
    links: [
      { href: "/articles/helper-brain-fatigue", text: "脳疲労とは？原因・症状・回復方法" },
      { href: "/articles/helper-self-care-ability", text: "セルフケア能力とは？「無理をしない」ための視点" },
      { href: "/articles/helper-empathy-check", text: "共感疲労チェック" },
    ],
  },
  mid: {
    label: "脳疲労が蓄積している可能性があります",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
    message: "日常は回せていても、疲れがたまっていることがあります。仕事の量や休み方を、見直すきっかけにしてみてください。つらいときは、医療機関に相談してください。体の症状があるときは、まず内科などで確かめてください。",
    cvHeading: whenOpen("今の状態を、一度整理してみませんか", PAUSED_COPY.mid.heading),
    cvBody: whenOpen("一人で考え続けるのがつらいときは、話しながら整理することもできます。", PAUSED_COPY.mid.body),
    cvButton: `今の状態を整理しておく${FREE_FIRST}`,
    links: [
      { href: "/articles/helper-brain-fatigue", text: "脳疲労の回復方法を見る" },
      { href: "/articles/burnout-syndrome-complete", text: "バーンアウトとは？症状・原因・回復方法" },
      { href: "/articles/emotional-labor-what-pillar", text: "感情労働とは？支援職が疲れる本当の理由" },
    ],
  },
  high: {
    label: "脳疲労がかなり進んでいる可能性があります",
    color: "#9f3a3a",
    bg: "#fef2f2",
    border: "#fecaca",
    message: "一人で何とかしようとしなくてかまいません。仕事の量や休み方のことを、話せる人に相談してみてください。つらいときは、医療機関に相談してください。体の症状があるときは、まず内科などで確かめてください。",
    cvHeading: whenOpen("一人で抱えなくてかまいません", PAUSED_COPY.high.heading),
    cvBody: whenOpen("今の状態を、そのまま話してかまいません。", PAUSED_COPY.high.body),
    cvButton: `今の状態をそのまま話してみる${FREE_FIRST}`,
    links: [
      { href: "/articles/helper-leave-of-absence-hesitation", text: "休職を考えたとき｜判断のための5つのポイント" },
      { href: "/articles/helper-want-to-quit-landing", text: "辞めたいと思ったとき｜気持ちを整理する視点" },
      { href: "/articles/self-compassion-complete", text: "バーンアウトは自己批判で悪化する" },
    ],
  },
}

const FAQ_ITEMS = [
  {
    q: "脳疲労とバーンアウトは違いますか？",
    a: "「脳疲労」は、頭を使い続けたあとの疲れを指す言葉で、病名ではありません。バーンアウトは、仕事のストレスが続いたときの、強い疲れ、仕事から気持ちが離れること、手ごたえのなさを指します。重なることはありますが、必ず一方からもう一方へ進むわけではありません。",
  },
  {
    q: "このチェックは診断として使えますか？",
    a: "このチェックは医学的・心理学的な診断ではなく、今の状態に気づくための目安です。結果に関わらず、気になることがあれば専門家への相談をおすすめします。",
  },
  {
    q: "脳疲労はどれくらいで回復しますか？",
    a: "一律には言えません。疲れの理由、仕事の量、眠り、体の病気があるかどうかで変わります。休んでも戻らないときや、つらいときは、待たずに医療機関に相談してください。体の症状があるときは、まず内科などで確かめてください。",
  },
  {
    q: "休んでも回復しないのはなぜですか？",
    a: "休み方のほかにも、仕事の量、眠り、心配ごと、体の病気など、いくつかの理由が考えられます。スマホを見ても休んだ気がしないときは、画面から離れる時間を作る方法もあります。休んでも戻らないときは、まず内科などで確かめてください。",
  },
]

const PANEL = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 20px" }

export default function HelperBrainFatigueCheck() {
  const [checked, setChecked] = useBackState<boolean[]>("checked", new Array(checkItems.length).fill(false))

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = [...prev]
      next[i] = !next[i]
      return next
    })
  }

  const score = checked.filter(Boolean).length
  const level = getLevel(score)
  const result = level ? resultConfig[level] : null
  // ▼ GA4: 結果が2秒表示されたら完了を1回送る/結果が出たあとのLINEクリックを数える
  const resultRef = useCheckCompleteOnView(CHECK_NAME, score, level, checkItems.length)
  useLineClickFromCheck(CHECK_NAME, level)
  const barPct = Math.round((score / checkItems.length) * 100)

  return (
    <ArticleLayout
      title="脳疲労セルフチェック｜支援職のための19項目診断【3分】"
      description="「頭が回らない」「休んでも疲れが抜けない」——それは脳疲労のサインかもしれません。支援職に多い脳疲労の症状19項目から、今の状態を3分で確認できるセルフチェックです。"
      url="https://www.ishizue-counseling.jp/articles/helper-brain-fatigue-check"
      date="2026-04-24"
      tags={["burnout", "check"]}
      faq={FAQ_ITEMS}
    >

      <p>
        「頭が回らない」「休んでも疲れが抜けない」——<br />
        それは<strong>脳疲労（精神的疲労）</strong>のサインかもしれません。
      </p>
      <p>
        このチェックでは、支援職に多い脳疲労の症状19項目から今の状態を3分で確認できます。
        当てはまると感じるものをタップしてください。
      </p>

      <div style={PANEL}>
        <p style={{ margin: "0 0 10px" }}><strong>体の症状があるときは、先に確かめてください</strong></p>
        <p style={{ margin: "0 0 10px" }}>
          急に息が苦しくなった、胸が強く痛む、胸の真ん中が締め付けられるように痛む、動悸と一緒に気を失った。動悸と一緒に胸の圧迫感や冷や汗がある。こうしたときは、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          急に言葉が出なくなった、ろれつが回らない、顔や手足の片側が動かしにくい、しびれる。こうしたときも、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          動悸がおさまらずに続いているとき、動悸と一緒にふらつきがあるときは、すぐに救急の医療機関を受診してください。短時間でおさまっても、くり返す場合は早めに受診してください。
        </p>
        <p style={{ margin: 0 }}>
          そのほかの体の症状も、脳の疲れのせいと決めずに、まず内科など、症状に合った診療科で、体の病気がないかを確かめてください。
        </p>
      </div>

      {/* スコアバー */}
      <h2>脳疲労セルフチェック（19項目）</h2>

      <div className="score-header">
        <span className="score-label">選択した項目</span>
        <span className="score-number">
          {score}
          <span className="score-total"> / 19</span>
        </span>
      </div>
      <div className="bar-bg">
        <div
          className={`bar-fill ${score <= 5 ? "bar-low" : score <= 12 ? "bar-mid" : "bar-high"}`}
          style={{ width: `${barPct}%` }}
        />
      </div>

      {/* チェックリスト */}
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

      {/* 結果 */}
      {result && (
        <div ref={resultRef}>
          <div
            className="result-box"
            style={{ background: result.bg, border: `1px solid ${result.border}` }}
          >
            <p className="result-score-label">{score}項目 / 19項目</p>
            <p className="result-title" style={{ color: result.color }}>{result.label}</p>
            <p className="result-message">{result.message}</p>
          </div>

          {/* CVブロック */}
          <div style={{
            background: "#2C1F14",
            borderRadius: "14px",
            padding: "1.5rem",
            marginBottom: "1.25rem",
            textAlign: "center",
          }}>
            <p style={{ fontWeight: 600, fontSize: "0.95rem", color: "#f5f0eb", marginBottom: "0.6rem", fontFamily: "'Noto Serif JP', serif" }}>
              {result.cvHeading}
            </p>
            <p style={{ fontSize: "0.8rem", color: "#a8967e", lineHeight: 1.8, marginBottom: "1rem" }}>
              {result.cvBody}
            </p>
            {ACCEPTING_NEW_CLIENTS && (
              <p style={{ fontSize: "0.75rem", color: "#6b5a45", marginBottom: "0.75rem" }}>
                ※まだ申し込むか決めていなくても大丈夫です。今の状態を整理するだけでもOKです。
              </p>
            )}
            <a
              href={CONTACT_HREF} {...CONTACT_LINK_PROPS}
              style={{
                display: "block",
                background: "#7EB8A4",
                color: "#fff",
                borderRadius: "10px",
                padding: "12px 20px",
                fontSize: "0.875rem",
                fontWeight: 600,
                textDecoration: "none",
                marginBottom: "0.5rem",
              }}
            >
              {ctaText(result.cvButton)}
            </a>
            <p style={{ fontSize: "0.7rem", color: "#6b5a45", margin: 0 }}>
              {ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}
            </p>
          </div>

          {/* 関連記事 */}
          <p className="next-section-label">あわせて読みたい記事</p>
          {result.links.map((link) => (
            <a key={link.href} href={link.href} className="next-link">
              {link.text}
              <span className="next-link-arrow">→</span>
            </a>
          ))}
        </div>
      )}

      <SafetyCard />

      {/* 脳疲労が起きる理由 */}
      <h2>脳疲労が支援職に起きやすい理由</h2>
      <div className="card">
        <p className="text-sm text-stone-600 leading-[1.9]">
          「自分が弱いから疲れるのでは？」と感じていませんか？<br />
          実際には、支援職は<strong>構造的に脳疲労が起きやすい環境</strong>にあります。
        </p>
        <ul className="text-sm text-stone-600 space-y-1.5 mt-3">
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>感情に寄り添い続ける感情労働の負荷</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>正解のない判断を繰り返す認知コスト</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>仕事が終わっても頭が切り替わらない構造</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>「弱音を言えない」プレッシャーによる消耗の蓄積</li>
        </ul>
      </div>
      <p>
        脳疲労は意志の問題ではありません。
        真剣に仕事に向き合ってきたからこそ起きる消耗です。
      </p>

      {/* 今日1つだけやること */}
      <h2>今日1つだけやるなら</h2>
      <div className="my-3 p-4 rounded-xl" style={{ background: "#2C1F14" }}>
        <p className="text-xs text-stone-500 mb-1">試せること</p>
        <p className="text-sm font-medium text-stone-100">寝室にスマホを持ち込まない</p>
        <p className="text-xs text-stone-500 mt-1">寝る前の強い光は、寝つきを妨げることがあります（厚生労働省の睡眠ガイド）。できない日があってもかまいません。</p>
      </div>
      <p className="text-sm text-stone-600">
        詳しい回復方法は → <Link to="/articles/helper-brain-fatigue" className="underline underline-offset-2 text-stone-700 hover:text-stone-900">脳疲労の回復方法を解説した記事</Link> をご覧ください。
      </p>

      {/* FAQ */}
      <h2>よくある質問</h2>
      <div className="space-y-5">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <p className="check-disclaimer">
        このチェックは診断ではなく、自分の状態に気づくための目安として活用してください。
        結果に関わらず、気になることがあれば専門家への相談をおすすめします。
      </p>

    </ArticleLayout>
  )
}

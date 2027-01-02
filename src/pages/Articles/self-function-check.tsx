import { useBackState } from "../../hooks/useBackState"
import ArticleLayout from "../../components/ArticleLayout"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaImpostor } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { trackCheckComplete, trackRelatedClickFromCheck } from "../../lib/analytics"
import { ACCEPTING_NEW_CLIENTS, LINE_STEP_ACTIVE, whenOpen } from "../../data/siteStatus"
 
const CHECK_NAME = "self-function-check"
const TOTAL = 20
 
type AxisKey = "feel" | "want" | "choose" | "notice"
 
type Axis = {
  key: AxisKey
  label: string
  short: string
  items: string[]
  /** 当てはまった数がいちばん多かった機能に添える説明(行動の指示は書かない) */
  advice: string
  link: { href: string; text: string }
}
 
/* 自己機能の4要素(感じる・望む・選ぶ・気づく)は self-function-complete の定義に合わせる */
const AXES: Axis[] = [
  {
    key: "feel",
    label: "① 感じる機能",
    short: "感じる",
    items: [
      "「今どんな気持ち?」と聞かれても、すぐに言葉が出てこない",
      "嬉しいことや悲しいことがあっても、感情があまり動かない",
      "空腹・眠気・寒さなど、体の感覚が以前より分かりにくい",
      "楽しいはずの場面でも、どこか他人事のように感じる",
      "泣きたいはずの場面で、気持ちが平らなままになる",
    ],
    advice: "体の感覚や感情の手応えを、感じ取りにくくなっているのかもしれません。忙しさや緊張が続くときにも起こることがあります。",
    link: { href: "/articles/emotion-unknown", text: "感情がわからない——感じる機能が縮むしくみ" },
  },
  {
    key: "want",
    label: "② 望む機能",
    short: "望む",
    items: [
      "「何がしたい?」と聞かれると、答えに詰まる",
      "休日に何をすればいいか分からず、時間を持て余す",
      "好きだったことに、以前ほど興味が持てない",
      "「欲しいもの」が、ほとんど思い浮かばない",
      "「やりたいこと」より「やるべきこと」しか浮かばない",
    ],
    advice: "「やりたい」「欲しい」という感覚が、浮かびにくくなっているのかもしれません。「やるべきこと」が多い時期にも起こることがあります。",
    link: { href: "/articles/what-do-i-want", text: "何がしたいかわからない——望む機能を取り戻す" },
  },
  {
    key: "choose",
    label: "③ 選ぶ機能",
    short: "選ぶ",
    items: [
      "食事や服など、小さなことでも決めるのに時間がかかる",
      "「どっちでもいい」「お任せします」と言うことが多い",
      "自分で決めるより、人の意見や空気に合わせる方が楽だ",
      "決めたあとで「本当にこれでよかったのか」と長く引きずる",
      "大事な決断を、つい先延ばしにしてしまう",
    ],
    advice: "選ぶときの基準が、相手の反応やその場の空気に寄りやすくなっているのかもしれません。",
    link: { href: "/articles/other-axis-what", text: "他人軸とは——選ぶ基準が外にある状態" },
  },
  {
    key: "notice",
    label: "④ 気づく機能",
    short: "気づく",
    items: [
      "限界を超えてから、初めて「疲れていた」と気づく",
      "自分がイライラしていたことに、後になって気づく",
      "人から指摘されて、自分の不調を知ることが多い",
      "「まだ大丈夫」と思っているうちに、体調を崩すことがある",
      "一日を振り返っても、自分が何を感じていたか思い出せない",
    ],
    advice: "自分の疲れや感情に、あとになって気づくことが増えているのかもしれません。",
    link: { href: "/articles/tired-but-cannot-rest", text: "疲れているのに休めない——気づけないまま走り続ける構造" },
  },
]
 
type Level = "low" | "mid" | "high" | null
 
function getLevel(score: number): Level {
  if (score === 0) return null
  if (score <= 6) return "low"
  if (score <= 13) return "mid"
  return "high"
}
 
/* 当てはまった数による区切り(6/7・13/14)は、説明文を分けるための便宜上のもの。
   研究で確かめられた基準ではないため、回復のしやすさや支援の必要性を数で判定する書き方はしない(2026-12-26 松本代表の判断) */
const resultConfig = {
  low: {
    label: "自己機能は比較的保たれている可能性があります",
    message: "いくつか「あれ?」と感じる場面はあっても、自分を感じ、望み、選ぶ働きは、おおむね保たれているのかもしれません。支援職では、役割を続けるうちに、こうした働きが少しずつ見えにくくなることもあります。",
  },
  mid: {
    label: "自己機能が見えにくくなっている場面があるかもしれません",
    message: "「自分が何を感じているか」「何を望んでいるか」が見えにくくなり、選択や行動が、役割や他人の基準で決まりやすくなっているのかもしれません。性格だけの問題とは限らず、消耗や今の環境が関わっていることもあります。",
  },
  high: {
    label: "自己機能が見えにくくなっている場面が多いのかもしれません",
    message: "「自分」という感覚が薄く、ただ日々をこなしているように感じることがあるかもしれません。当てはまる項目が多いことは、あなたが弱いことや、もう戻らないことを示すものではありません。長く自分を後回しにしてきたことが関わっている場合もあります。",
  },
}

/** 当てはまった数にかかわらず、結果を見た全員に同じ文面で出す */
const CARE_NOTE = "当てはまる数にかかわらず、眠れない、食事がとれない、気分が落ち込むなど、日常生活に影響が出ているときは、医療機関に相談することもできます。"

function CareNote() {
  return (
    <div className="p-4 rounded-xl mb-3 bg-white border border-stone-200">
      <p className="text-sm text-stone-700 leading-[1.9] mb-2">{CARE_NOTE}</p>
      <p className="text-xs text-stone-600 leading-[1.9]">
        結果のあとに選べることは、この下の<a href="#after-result" className="underline underline-offset-2">「結果を見たあとに」</a>にまとめています。
      </p>
    </div>
  )
}
 
const FAQ_ITEMS = [
  {
    q: "自己機能とは何ですか?",
    a: "自己機能とは、自分という存在を成り立たせる心理的な働きの総称です。このチェックでは、体や感情を感じ取る「感じる機能」、欲求や好みを感じる「望む機能」、自分の意志で決める「選ぶ機能」、自分の状態を客観的に把握する「気づく機能」の4つに分けて確認します。固定された性格ではなく、ストレスや消耗で見えにくくなったり、戻ってきたりすることがあります。",
  },
  {
    q: "何項目当てはまったら注意が必要ですか?",
    a: "「何項目以上なら注意が必要」という、研究で確かめられた基準はありません。結果の説明は当てはまった数で3つに分けていますが、読みやすくするための区切りです。数よりも、4つの機能のうちどれに当てはまる項目が多いかが、自分を振り返る手がかりになることがあります。当てはまる数にかかわらず、眠れない、食事がとれない、気分が落ち込むなど、日常生活に影響が出ているときは、医療機関に相談することもできます。",
  },
  {
    q: "自己機能が低いのは、性格や甘えの問題ですか?",
    a: "性格や甘えだけの問題とは限りません。感情労働の積み重ねや、役割を優先して自分を後回しにし続けてきたことが、関わっている場合があります。支援職は、相手の感情や必要を優先することが仕事の中心にあるため、自分を感じる・望む・選ぶ働きが後回しになりやすいと考えられます。",
  },
  {
    q: "自己機能と、条件付き自己価値はどう関係していますか?",
    a: "関係していることがあります。「役に立っているときだけ価値がある」という条件付き自己価値が強いと、自分の感覚や欲求より「役割を果たすこと」が優先され、自己機能が見えにくくなることがあります。逆に、自己機能が見えにくくなると、自分の内側に手がかりを見つけにくくなり、外側の条件に頼りやすくなることもあります。両方をあわせて見ると、自分のパターンがつかみやすくなる場合があります。",
  },
  {
    q: "うつ病との違いは何ですか?",
    a: "自己機能の縮小は心理的な働きの状態を説明する考え方で、医学的な診断名ではありません。一方、うつ病は気分の落ち込みや興味の喪失、睡眠や食欲の変化などが2週間以上続く医学的な疾患です。両者は重なることもあります。診断では症状が続く期間なども確認されますが、受診を2週間待つ必要はありません。気分が落ち込む、眠れない、食べられないといった状態があるときは、期間にかかわらず、心療内科・精神科への相談を優先してください。",
  },
  {
    q: "自己機能は回復しますか?",
    a: "休息や環境の変化、人との関わりの中で、少しずつ戻ってくることがあります。戻り方や時間には個人差があり、このチェックの数で「戻りやすい」「戻りにくい」を判断することはできません。体の感覚や小さな好みなど、「感じる」ところから試してみる方法もあります。",
  },
  {
    q: "このチェックは診断として使えますか?",
    a: "このチェックは医学的・心理学的な診断ではなく、今の状態に気づくための目安です。結果に関わらず、気になることがあれば専門家への相談をおすすめします。",
  },
]
 
export default function SelfFunctionCheck() {
  const [checked, setChecked] = useBackState<boolean[]>("checked", new Array(TOTAL).fill(false))
  const [shown, setShown] = useBackState("shown", false)
 
  const toggle = (i: number) => {
    if (shown) return
    setChecked((prev) => {
      const next = [...prev]
      next[i] = !next[i]
      return next
    })
  }
 
  const score = checked.filter(Boolean).length
  const level = getLevel(score)
  const result = level ? resultConfig[level] : null
  const barPct = Math.round((score / TOTAL) * 100)
 
  const axisScores = AXES.map((axis, a) => ({
    axis,
    score: checked.slice(a * 5, a * 5 + 5).filter(Boolean).length,
  }))
  const maxAxisScore = Math.max(...axisScores.map((s) => s.score))
  // 当てはまった数がいちばん多かった機能(同点は最大2つまで)
  const topAxes = maxAxisScore > 0
    ? axisScores.filter((s) => s.score === maxAxisScore).slice(0, 2)
    : []
 
  // 「結果を見る」を押した1回だけ計測する
  const handleShowResult = () => {
    setShown(true)
    if (level) trackCheckComplete(CHECK_NAME, score, level, TOTAL)
  }
 
  const handleReset = () => {
    setChecked(new Array(TOTAL).fill(false))
    setShown(false)
  }
 
  return (
    <ArticleLayout
      title="自己機能チェック20項目｜「感じる・望む・選ぶ・気づく」の状態を3分で無料セルフ診断【公認心理師監修】"
      description="「自分が何を感じているかわからない」「何がしたいかわからない」「決められない」——自己機能の4つの働き(感じる・望む・選ぶ・気づく)を20項目・3分で無料セルフチェック。どの機能が弱っているかと回復の方向を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/self-function-check"
      date="2026-10-09"
      tags={["self-function", "check"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「自分が何を感じているかわからない」「何がしたいかわからない」「決められない」——
        性格だけの問題ではなく、<strong>自己機能</strong>が見えにくくなっているサインかもしれません。
      </p>
 
      {/* ▼ 監修者ボックス */}
      <div className="my-4 p-4 rounded-2xl border border-stone-200 bg-white">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
            <span className="text-[10px] text-stone-500 tracking-wider">監修</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-stone-800 mb-0.5">公認心理師による解説</p>
            <p className="text-[11px] text-stone-500 leading-relaxed">
              障害福祉15年・カウンセリング累計300名以上の臨床経験／こころの相談室いしずえ運営
            </p>
          </div>
        </div>
      </div>
 
      <p>
        自己機能とは、自分という存在を成り立たせる心理的な働きのことです。
        このチェックでは、<strong>感じる・望む・選ぶ・気づく</strong>の4つの働きを20項目で確認し、
        どの働きに当てはまる項目が多いかを見える形にします。
        まずは下の項目で、今の自分を確かめてみてください。
      </p>
 
      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・20項目の無料セルフチェック(下にスクロール、約3分)</li>
          <li>・<strong>4つの機能</strong>(感じる・望む・選ぶ・気づく)のうち、どれに当てはまる項目が多いか</li>
          <li>・結果の読み方と、結果を見たあとに選べること</li>
          <li>・支援職の自己機能が<strong>縮みやすいと考えられる理由</strong>と、条件付き自己価値との関係</li>
          <li>・よくある質問(性格の問題?うつとの違い?回復する?)</li>
        </ul>
      </nav>
 
      <h2>自己機能セルフチェック(20項目・無料)</h2>
      <p className="text-sm text-stone-600">
        最近1〜2か月の自分を思い浮かべて、当てはまると感じるものをタップしてください。直感で構いません。
      </p>
 
      <div className="score-header">
        <span className="score-label">選択した項目</span>
        <span className="score-number">
          {score}
          <span className="score-total"> / {TOTAL}</span>
        </span>
      </div>
      <div className="bar-bg">
        <div
          className="bar-fill bar-low"
          style={{ width: `${barPct}%` }}
        />
      </div>
 
      <div className="checklist">
        {AXES.map((axis, a) => (
          <div key={axis.key}>
            <p className="text-xs font-medium text-stone-400 mt-4 mb-2 px-1">{axis.label}</p>
            {axis.items.map((text, i) => {
              const idx = a * 5 + i
              return (
                <div
                  key={idx}
                  className={`check-item${checked[idx] ? " checked" : ""}`}
                  onClick={() => toggle(idx)}
                  role="checkbox"
                  aria-checked={checked[idx]}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === " " && toggle(idx)}
                >
                  <div className="checkbox"><div className="checkmark" /></div>
                  <p className="item-text">{text}</p>
                </div>
              )
            })}
          </div>
        ))}
      </div>
 
      {!shown && (
        <>
          <div className="my-4 p-3 rounded-xl bg-white border border-stone-200 text-xs text-stone-600 leading-[1.8]">
            <p className="font-medium text-stone-700 mb-1">結果の読み方</p>
            <p>結果の説明は、当てはまった数によって3つに分けています(0〜6項目 ／ 7〜13項目 ／ 14項目以上)。読みやすくするための区切りで、研究で確かめられた基準ではありません。回復のしやすさや、支援が必要かどうかを判定するものでもありません。</p>
          </div>
          <button
            onClick={handleShowResult}
            className="w-full py-3 rounded-xl text-sm font-medium text-white transition-all mb-6 mt-4"
            style={{ background: "#7EB8A4" }}
          >
            結果を見る({score}項目チェック済み)
          </button>
        </>
      )}
 
      {shown && !result && (
        <div>
          <div className="my-4 p-4 rounded-xl text-sm text-stone-600 leading-[1.9]" style={{ background: "#f7faf8", border: "1.5px solid #d5e3db" }}>
            当てはまる項目はありませんでした。今は、自分を感じ、望み、選ぶ働きが保たれているのかもしれません。
          </div>
          <CareNote />
          <button onClick={handleReset} className="text-xs text-stone-500 underline underline-offset-2 mb-6">最初からやり直す</button>
        </div>
      )}
 
      {shown && result && level && (
        <div>
          {/* 結果ボックス */}
          <div style={{ background: "#f7faf8", border: "1.5px solid #d5e3db", borderRadius: "12px", padding: "1.25rem", margin: "1.25rem 0" }}>
            <p style={{ fontSize: "12px", color: "#78716c", marginBottom: "4px" }}>{score}項目 / {TOTAL}項目</p>
            <p style={{ fontSize: "16px", fontWeight: 600, color: "#1c1917", marginBottom: "8px", fontFamily: "'Noto Serif JP', serif" }}>{result.label}</p>
            <p style={{ fontSize: "13px", color: "#57534e", lineHeight: 1.8 }}>{result.message}</p>
          </div>

          <CareNote />
 
          {/* 4機能の内訳 */}
          <div className="card mb-4">
            <p className="text-xs font-medium text-stone-600 mb-3">4つの機能の内訳(当てはまった数)</p>
            {axisScores.map(({ axis, score: s }) => (
              <div key={axis.key} className="flex items-center gap-3 mb-2">
                <span className="text-xs text-stone-500 w-20 flex-shrink-0">{axis.short}機能</span>
                <div className="flex-1 bg-stone-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${s * 20}%`, background: "#8FAF9F" }} />
                </div>
                <span className="text-xs text-stone-500 w-10 text-right">{s}/5</span>
              </div>
            ))}
          </div>
 
          {/* 当てはまった数がいちばん多かった機能 */}
          {topAxes.map(({ axis }) => (
            <div key={axis.key} className="p-4 rounded-xl mb-3" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
              <p className="text-[11px] font-medium mb-1" style={{ color: "#6b8f7f" }}>当てはまった数がいちばん多かった機能</p>
              <p className="text-sm font-medium text-stone-800 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>{axis.label}</p>
              <p className="text-sm text-stone-600 leading-[1.9] mb-2">{axis.advice}</p>
              <Link
                to={axis.link.href}
                onClick={() => trackRelatedClickFromCheck(CHECK_NAME, level, axis.link.href)}
                className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900"
              >
                → {axis.link.text}
              </Link>
            </div>
          ))}
 
          {/* 根っこ(条件付き自己価値)への連鎖 */}
          <div className="p-4 rounded-xl mb-3 bg-stone-50 border border-stone-200">
            <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              自己機能が見えにくくなっている背景に、<strong>「役に立っているときだけ価値がある」という条件付き自己価値</strong>が関わっていることもあります。
              気になる方は、別のチェックで振り返ることもできます。
            </p>
            <Link
              to="/articles/self-value-check"
              onClick={() => trackRelatedClickFromCheck(CHECK_NAME, level, "/articles/self-value-check")}
              className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900"
            >
              → 条件付き自己価値チェック(24問)を見る
            </Link>
          </div>
 
          {/* マッチング誘導ブロック(受付休止中は出さない) */}
          {ACCEPTING_NEW_CLIENTS && (
            <div className="p-4 rounded-xl mb-3" style={{ background: "rgba(245, 158, 11, 0.04)", border: "1px solid rgba(245, 158, 11, 0.2)" }}>
              <p className="text-[10px] font-medium mb-1.5 tracking-wider" style={{ color: "#c4904a" }}>カウンセリングを検討する前に</p>
              <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                いしずえカウンセリングが、あなたに合うかどうか
              </p>
              <p className="text-xs text-stone-600 leading-relaxed mb-2.5">
                自己機能は、評価されず、役に立たなくても受け入れられる関係の中で、少しずつ戻ってくることがあります。
                10項目で相性を確認できます(合わないと出たら別の選択肢も案内しています)。
              </p>
              <Link to="/articles/counseling-matching-check"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all bg-white">
                合う人・合わない人チェック(10項目)を見る →
              </Link>
            </div>
          )}
 
          <button onClick={handleReset} className="text-xs text-stone-500 underline underline-offset-2 mb-6">
            最初からやり直す
          </button>
        </div>
      )}
 
      <h2>自己機能とは——「感じる・望む・選ぶ・気づく」の4つの働き</h2>
      <p>
        自己機能とは、自分という存在を成り立たせる<strong>心理的な働きの総称</strong>です。
        このチェックでは、次の4つに分けて状態を確認しています。
      </p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">① 感じる機能</p>
          <p className="text-stone-600 leading-[1.9]">体の感覚や感情を感じ取る働き。縮むと、「今どんな気持ちか」がわかりにくくなることがあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">② 望む機能</p>
          <p className="text-stone-600 leading-[1.9]">欲求や好みを感じる働き。縮むと、「何がしたいか」「何が欲しいか」が浮かびにくくなることがあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">③ 選ぶ機能</p>
          <p className="text-stone-600 leading-[1.9]">自分の意志で決める働き。縮むと、決めにくい・人に合わせる・決断を先延ばしにする、といったことが増える場合があります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">④ 気づく機能</p>
          <p className="text-stone-600 leading-[1.9]">自分の状態を客観的に把握する働き。縮むと、限界を超えてから初めて疲れに気づく、といったことが起こりやすくなります。</p>
        </div>
      </div>
      <p>
        自己機能は固定された性格ではありません。ストレスや消耗で縮むことがあり、休息や環境の変化で戻ってくることもあります。
        ここでいう「縮む」は、働きがなくなることではなく、見えにくく、使いにくくなることを指しています。
        4つの働きのくわしい解説は、
        <Link to="/articles/self-function-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己機能とは(総合解説)</Link>
        にまとめています。
      </p>
 
      <h2>支援職の自己機能が縮みやすいと考えられる理由</h2>
      <p>
        支援職の仕事は、相手の感情を感じ取り、相手の必要に応え、相手のために選ぶことの連続です。
        そのあいだ、<strong>自分を感じる・望む・選ぶ働きは使われないまま</strong>になりやすく、
        少しずつ見えにくくなっていくことがあります。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・本当の感情を抑えて、相手に合わせた感情を出し続ける(感情労働)</p>
        <p>・「支援者としての自分」が自分全体を占めていく(役割同一化)</p>
        <p>・自分の欲求を後回しにすることが、当たり前の職場文化になっている</p>
      </div>
      <p>
        その背景に、「<strong>役に立っていないと、自分には価値がない</strong>」という
        条件付き自己価値が関わっていることもあります。役割を果たしている自分にしか価値を感じられないと、
        自分の感覚や欲求は、さらに後回しになりやすくなります。
        この構造は
        <Link to="/articles/self-value-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">「自分の価値がわからない(条件付き自己価値)」</Link>
        でくわしく解説しています。
      </p>
 
      <h2>自己機能を取り戻すために試せること</h2>
      <p>
        考えて答えを出そうとするより、<strong>「感じる」ところから少しずつ試す</strong>ほうが、取り組みやすいことがあります。合いそうなものがあれば、ひとつだけでもかまいません。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・「温かい」「重い」「お腹がすいた」など、体の感覚をひとつ拾う</p>
        <p>・「今日の飲み物はどれがいいか」くらいの、間違えても困らない小さな選択を自分でする</p>
        <p>・一日の終わりに「今日いちばん疲れた瞬間」を思い出す</p>
        <p>・評価されず、役に立たなくても受け入れられる関係を持つ</p>
      </div>
      <p>
        くわしくは→ <Link to="/articles/recovering-feeling" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情・感覚を取り戻す方法</Link>
        ／ <Link to="/articles/self-function-decline" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己機能が低下するとどうなるか</Link>
      </p>
 
      <h2 id="after-result">結果を見たあとに</h2>
      <p>
        結果は、今日の答えから見えた傾向です。疲れや時期によっても変わります。結果をどう使うか、使わないかは、あなたが決めてかまいません。
        次のようなことも選べますが、どれも、必ずしなければならないことではありません。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・何もせず、しばらく様子を見る、休む</p>
        <p>・気づいたことを、短くメモに残しておく</p>
        <p>・信頼できる人に、今の様子を話してみる</p>
        <p>・医療機関、職場の相談窓口、お住まいの地域の精神保健福祉センターなど、外部の支援を使う</p>
      </div>
      <p>
        つらい気持ちを今すぐ誰かに話したいときの電話窓口は、このページの下のほうにまとめています。
      </p>

      <LineCtaImpostor
        lead={(LINE_STEP_ACTIVE
          ? "燃え尽き・共感疲労・境界線・自責など、支援職の消耗を整理する短い解説を、LINEで順に届けています。チェックの結果に合わせた内容ではなく、個別の相談やカウンセリングでもありません。"
          : "受付の再開などのお知らせを、LINEで届けています。個別の相談やカウンセリングではありません。")
          + whenOpen("", "現在、新規相談の受付は休止しています。")}
        button={LINE_STEP_ACTIVE ? "7日間の短い解説をLINEで受け取る（無料）" : "お知らせをLINEで受け取る（無料）"}
      />
 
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
 
      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>
 
      <ArticleFooterLinks type="self-function" exclude={["/articles/self-function-check"]} hidePausedLine />
 
      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ(公認心理師・松本 龍児)が執筆しています。
      </div>
    </ArticleLayout>
  )
}

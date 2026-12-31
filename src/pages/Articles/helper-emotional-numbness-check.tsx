import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ReflectList, { SafetyLead, SafetyNotice } from "../../components/ReflectList"

const checkItems = [
  "利用者の話を聞いても、以前のように心が動かない",
  "やりがいや「この仕事をしていて良かった」という感覚が薄れた",
  "感情が平坦で、喜びも悲しみも感じにくくなった",
  "仕事のことを考えると憂鬱だが、感情的にはあまり反応がない",
  "利用者が苦しんでいても、どこか他人事のように感じる",
  "以前は泣けていたのに、今は涙が出ない",
  "嬉しいことがあっても、喜びの感覚が薄い",
  "逆に、些細なことで急に感情が溢れることがある",
  "感情を感じようとしても、どこかふさがっている感じがする",
  "仕事終わりに「何も感じなかった」と気づくことが増えた",
  "人と関わることが億劫になってきた",
  "自分が冷たい人間になったように感じる",
  "以前は感じていた「助けたい」という気持ちが薄れた",
  "感情を感じることへの恐れや回避感がある",
  "自分の感情が正直わからなくなってきた",
]

export default function HelperEmotionalNumbnessCheck() {
  return (
    <ArticleLayout
      title="感情麻痺チェック｜支援職のための15項目セルフチェック【3分】"
      description="利用者の話に心が動かない、感情が麻痺している——支援職のための感情麻痺の15項目セルフチェック。今の状態を振り返れます。点数や判定は出ません。"
      url="https://www.ishizue-counseling.jp/articles/helper-emotional-numbness-check"
      date="2026-05-03"
      tags={["compassion", "check", "burnout"]}
    >
      <SafetyLead />

      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「利用者の話に以前のように心が動かない」「感情が麻痺している感じがする」——それは消耗のサインです。
      </p>

      <p>
        <strong>感情麻痺とは、感情的エネルギーが枯渇することで、喜び・悲しみ・共感などの感情反応が鈍くなった状態</strong>です。
        支援職・医療職・介護職に多く見られ、共感疲労・二次受傷の代表的な症状の一つです。
      </p>
      <p>
        「冷たい人間になった」「向いていない」のではなく、感情的エネルギーが限界を超えたときに起きる<strong>脳の防御反応</strong>です。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">こんな方へ</p>
        <ul className="text-sm text-stone-600 space-y-1">
          <li>・以前のように利用者の話に心が動かなくなった</li>
          <li>・感情が麻痺している・平坦になった感じがする</li>
          <li>・「冷たくなったのかも」と自分を責めている</li>
          <li>・やりがいが薄れて、仕事が義務のようになってきた</li>
        </ul>
      </div>

      <h2 id="tsurasa">つらさが強いとき</h2>
      <SafetyNotice />

      <h2>感情麻痺セルフチェック（15項目）</h2>
      <ReflectList groups={[{ items: checkItems }]} />

      <h2>相談や受診の目安</h2>
      <p>次のようなときは、心療内科・精神科や、かかりつけの医療機関に相談してください。</p>
      <ul>
        <li>眠れない、食べられない</li>
        <li>気分の落ち込みや、楽しめない感じが続いている</li>
        <li>何も感じない、空虚な感じが続いている</li>
        <li>生活や仕事に支障が出ている</li>
      </ul>
      <p>
        「受診するほどではないかも」と迷う段階でも、早めに相談してください。薬を飲んでいる方は、自分の判断でやめず、主治医に相談してください。
      </p>

      <h2>感情麻痺からの回復のポイント</h2>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-1">① 「感じなくていい」を許可する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">「感じられない自分はおかしい」という自己批判をやめることが最初の一歩。感情麻痺は弱さではなく消耗への適応です。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-1">② 感情を管理しない時間を作る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">仕事を離れたら「感情規則のない時間」を意識的に作ることが感情的エネルギーの回復を助けます。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-1">③ 身体感覚から入る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">感情麻痺の状態では感情より先に身体感覚が回復しやすいです。温かいお風呂・好きな食べ物・自然の中での散歩から始めてください。</p>
      </div>

      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
        <p className="text-xs font-medium text-stone-600 mb-3">あわせて読む</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/helper-emotional-numbness" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 感情麻痺とは——原因と回復のアプローチ</Link>
          <Link to="/articles/helper-empathy-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 共感疲労チェック（20項目・3分）</Link>
          <Link to="/articles/secondary-trauma-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 二次受傷チェック（15項目）</Link>
          <Link to="/articles/compassion-fatigue-coping" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 共感疲労からの回復方法</Link>
        </div>
      </div>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）と共感疲労・感情労働に関する心理学的知見をもとに作成しています。医学的な診断ではありません。
      </div>

    </ArticleLayout>
  )
}

import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ReflectList, { SafetyLead, SafetyNotice } from "../../components/ReflectList"

/* -------------------------------------------------------------------------- */
/*  チェック項目(既存15項目 + 新規5項目 = 20項目・3軸構成)                     */
/* -------------------------------------------------------------------------- */

const checkItems = [
  // 情緒的消耗(7項目)
  "以前は好きだった仕事に、やりがいを感じなくなった",
  "朝、仕事に行くのがつらいと感じることが増えた",
  "仕事をこなすだけで精一杯で、丁寧にできていない気がする",
  "休日も仕事のことが頭から離れず、休めた気がしない",
  "体の疲れがとれず、慢性的にだるい",
  "感情が平坦になり、喜怒哀楽が薄くなった気がする",
  "以前より感情的に消耗していると感じる",
  // 脱人格化(6項目)
  "利用者や同僚に対して、以前より冷たくなったと感じる",
  "利用者のことを「面倒だ」と感じてしまい、自己嫌悪になる",
  "仕事上の相手を機械的に処理している感覚がある",
  "職場の人と話すのが億劫になってきた",
  "利用者の問題に感情的に関われなくなってきた",
  "「この人のことはどうでもいい」と感じることがある",
  // 達成感の低下(7項目)
  "達成感や手応えをほとんど感じられなくなった",
  "「どうせ何をやっても変わらない」と感じることがある",
  "小さなミスや指摘で、強く落ち込むようになった",
  "集中力や判断力が低下していると感じる",
  "職場での自分の存在価値がわからなくなってきた",
  "自分の仕事が意味のあるものだと感じにくくなった",
  "この仕事を続けることへの意味が見出せなくなってきた",
]

const catRanges = [
  { label: "情緒的消耗", start: 0, end: 7 },
  { label: "脱人格化", start: 7, end: 13 },
  { label: "達成感の低下", start: 13, end: 20 },
]

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                        */
/* -------------------------------------------------------------------------- */

const FAQ_ITEMS = [
  {
    q: "バーンアウトと共感疲労の違いは?",
    a: "バーンアウトは長期的な職業上の過負荷が主な原因で、情緒的消耗・脱人格化・達成感の低下が中核症状です。共感疲労は他者のトラウマへの共感が主な原因で、侵入症状・回避・過覚醒が特徴的です。両者は重なり合って現れることが多いです。",
  },
  {
    q: "休むと楽になるなら、バーンアウトですか？",
    a: "そうとは限りません。休んで楽になるかどうかだけでは見分けられません。休んでも楽にならないときや、つらさが強いときは、バーンアウトかどうかにかかわらず、相談してください。",
  },
  {
    q: "バーンアウトとうつ病の違いは?",
    a: "WHOはバーンアウトを仕事の文脈に特有の症候群とし、医学的な病気としては分類していません。うつ病は医師が診断する病気で、影響は仕事に限りません。ただし症状は重なりやすく、区別のしかたは研究者の間でも議論があります。自分でどちらかを決める必要はありません。",
  },
]

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function HelperBurnoutCheck() {
  return (
    <ArticleLayout
      title="バーンアウト(燃え尽き症候群)チェック20項目｜支援職の振り返り【公認心理師・3分】"
      description="支援職・看護師・介護士・福祉職のためのバーンアウト(燃え尽き症候群)セルフチェック。20項目から、仕事の消耗を振り返れます。点数や判定は出ません。"
      url="https://www.ishizue-counseling.jp/articles/helper-burnout-check"
      date="2026-03-29"
      faq={FAQ_ITEMS}
    >
      <SafetyLead />

      <p>
        支援職では、長期間にわたって感情を使い続けることで、徐々に心のエネルギーが枯渇していきます。
        これを「バーンアウト(燃え尽き症候群)」と呼びます。
      </p>
      <p>
        バーンアウトは突然起こるのではなく、じわじわと進行するのが特徴です。
        <Link to="/articles/helper-empathy-overload" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感しすぎる消耗</Link>の蓄積や、
        <Link to="/articles/helper-emotional-numbness" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情麻痺</Link>が深まった結果として起きることもあります。
      </p>

      <h2 id="tsurasa">つらさが強いとき</h2>
      <SafetyNotice />

      {/* ── チェックリスト ── */}
      <h2>バーンアウトセルフチェック(20項目)</h2>

      <ReflectList groups={catRanges.map(({ label, start, end }) => ({ label, items: checkItems.slice(start, end) }))} />

      <p>
        だるさが続く原因は、体の病気のこともあります。まず内科などで相談できます。
      </p>

      {/* ── バーンアウトが起こる理由 ── */}
      <h2>バーンアウトが支援職に起こりやすい理由</h2>
      <div className="card">
        <p className="font-medium mb-4">支援職には次のような特有のリスク要因があります。</p>
        <ul className="space-y-2">
          <li>感情労働による継続的な心理的消耗</li>
          <li>成果が見えにくい・報われにくい仕事構造</li>
          <li>「助けなければ」という責任感の強さ</li>
          <li>人手不足による業務過多</li>
          <li>「弱音を言えない」という職場文化</li>
        </ul>
      </div>
      <p>
        バーンアウトは意志の弱さや能力不足が原因ではありません。
        真剣に仕事と向き合ってきたからこそ起こる消耗です。
      </p>

      {/* ── 症状リンク ── */}
      <h2>バーンアウトに伴いやすい症状</h2>
      <div className="card space-y-2">
        {[
          { href: "/articles/cannot-sleep-thinking-work", text: "仕事のことが頭から離れず眠れない" },
          { href: "/articles/helper-cannot-rest-on-days-off", text: "休日も休まらない・仕事のことを考えてしまう" },
          { href: "/articles/helper-irritated-at-client", text: "利用者にイライラしてしまう" },
          { href: "/articles/helper-emotional-numbness", text: "感情が麻痺している・以前のように感じられない" },
          { href: "/articles/helper-client-stuck-in-head", text: "利用者の話が頭から離れない" },
          { href: "/articles/helper-aptitude-doubt", text: "支援職に向いていないと感じる" },
        ].map(({ href, text }) => (
          <Link key={href} to={href} className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900">
            <span className="text-stone-300">→</span>
            <span className="underline underline-offset-2">{text}</span>
          </Link>
        ))}
      </div>

      {/* ── FAQ ── */}
      <h2>バーンアウトについてよくある質問</h2>
      <div className="space-y-5">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      {/* ── ほかのチェック ── */}
      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 mt-6">
        <p className="text-xs font-medium text-stone-600 mb-3">あわせて振り返る</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/helper-empathy-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 共感疲労チェック</Link>
          <Link to="/articles/secondary-trauma-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 二次受傷チェック(15項目)</Link>
          <Link to="/articles/helper-emotional-numbness-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 感情麻痺チェック(15項目)</Link>
          <Link to="/articles/compassion-fatigue-complete" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 共感疲労とは——症状・原因・診断・対処法・回復を総合解説</Link>
        </div>
      </div>

      <p className="check-disclaimer">
        このチェックは診断ではなく、自分の状態に気づくための目安として活用してください。
        選んだ数が少なくても、つらいときは、待たずに、医療機関や専門家に相談してください。
      </p>

    </ArticleLayout>
  )
}

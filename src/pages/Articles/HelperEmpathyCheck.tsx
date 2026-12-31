import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ReflectList, { SafetyLead, SafetyNotice } from "../../components/ReflectList"

const checkItems = [
  "利用者の問題が仕事後も頭から離れない",
  "帰宅しても気持ちが仕事モードのままである",
  "利用者のことを考えて眠れないことがある",
  "仕事の疲れが以前より抜けにくくなった",
  "利用者のつらい話を聞くと気持ちが重くなる",
  "「自分が何とかしなければ」と感じることが多い",
  "支援がうまくいかないと無力感を感じる",
  "利用者の問題を自分の責任のように感じる",
  "断ることに罪悪感を感じる",
  "仕事のことを家族や友人に話すことが増えた",
  "以前よりイライラしやすくなった",
  "小さなことで疲れを感じやすい",
  "利用者の問題に感情的に引き込まれる",
  "ニュースや出来事を利用者と重ねてしまう",
  "人の悩みを聞くことがしんどいと感じる",
  "仕事へのモチベーションが下がってきた",
  "自分の感情が麻痺しているように感じる",
  "以前より共感することが難しくなった",
  "休んでも疲れが回復しにくい",
  "支援の仕事を続けられないかもしれないと感じる",
]

const FAQ_ITEMS = [
  {
    q: "いくつ選んだら、受診したほうがよいですか？",
    a: "数の目安はありません。一つでも、つらさが強いときや、生活や仕事に支障が出ているときは、相談してください。",
  },
  {
    q: "共感疲労は甘えですか?",
    a: "甘えではありません。共感疲労(compassion fatigue)は、1995年にアメリカの心理学者チャールズ・フィグレーが提唱した心理学的概念で、支援職に起こりやすい心理的消耗として研究されています。真剣に利用者と向き合っているからこそ起こるものであり、意志の弱さや能力の問題とは無関係です。「cost of caring(ケアすることの代償)」とも表現されます。",
  },
  {
    q: "共感疲労とうつ病の違いは何ですか?",
    a: "共感疲労は、支援の仕事との関わりで使われる言葉です。うつ病は医療機関で診断される病気で、仕事以外の生活にも影響が及ぶことがあります。休日に少し楽になるかどうかだけでは、見分けられません。つらさが続くときや、生活や仕事に支障が出ているときは、早めに医療機関に相談してください。",
  },
  {
    q: "共感疲労とバーンアウトはどう違いますか?",
    a: "バーンアウトは長期的なストレスによる「燃え尽き」全般を指し、職種を問わず起こります。共感疲労は他者の苦痛に共感し続けることで起きる、より特異的な消耗です。両者は重なる部分もありますが、共感疲労からバーンアウトへと、決まった順番で進むとは確認されていません。",
  },
  {
    q: "共感疲労と二次受傷(代理受傷)は同じですか?",
    a: "近い概念ですが厳密には異なります。二次受傷(secondary traumatic stress / STS)はトラウマを直接体験した人の支援を通じて生じるPTSD様の状態を指し、共感疲労よりも症状が強く侵入症状などが伴います。共感疲労はより広く、トラウマ的でない場面でも起こります。",
  },
  {
    q: "共感疲労は回復できますか?",
    a: "回復できます。ただし「ただ休む」だけでは不十分で、消耗の構造(他人軸・境界線・感情労働)を理解したうえで適切なケアをすることが重要です。早めに気づいて対処するほど回復が早い傾向があります。",
  },
  {
    q: "このチェックは診断として使えますか?",
    a: "このチェックは医学的・心理学的な診断ではなく、今の状態に気づくための目安です。選んだ数に関わらず、気になることがあれば専門家への相談をおすすめします。",
  }
]

export default function HelperEmpathyCheck() {
  return (
    <ArticleLayout
      title="共感疲労チェック20項目｜支援職のための無料の振り返り【公認心理師監修】"
      description="看護師・介護士・福祉職など支援職のための共感疲労セルフチェック。20項目から、今の状態を振り返れます。点数や判定は出ません。消耗の構造(感情労働・他人軸・境界線)と、よくある質問も解説します。公認心理師・松本龍児監修。"
      url="https://www.ishizue-counseling.jp/articles/helper-empathy-check"
      date="2026-03-22"
      tags={["compassion", "check"]}
      faq={FAQ_ITEMS}
    >
      <SafetyLead />

      {/* カニバリ解消:ピラー記事への誘導 */}
      <div className="my-4 p-3.5 rounded-xl bg-stone-50 border border-stone-200">
        <p className="text-[11px] text-stone-500 mb-1.5 tracking-wide">この記事は「共感疲労」シリーズの一部です</p>
        <p className="text-xs text-stone-600 leading-relaxed">
          共感疲労の症状・原因・診断・治し方の全体像は
          <Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-700 hover:text-stone-900 mx-1 font-medium">
            共感疲労とは(総合解説)
          </Link>
          にまとめています。本記事はそのうち「セルフチェック(20項目)」を詳しく扱います。
        </p>
      </div>


      <p>
        利用者のことが頭から離れない、仕事後も気持ちが切り替わらない——
        それは<strong>共感疲労(Compassion Fatigue)</strong>のサインかもしれません。
        共感疲労は<strong>1995年にアメリカの心理学者チャールズ・フィグレー</strong>が提唱した概念で、
        支援職に特に起こりやすい心理的消耗として知られています。
      </p>
      <p>
        この共感疲労チェックでは、<strong>看護師・介護士・福祉職・心理職など支援職に多い20項目</strong>から
        今の状態を振り返れます。
        真剣に仕事に向き合っている人ほど、気づかないうちに深刻化しやすいのが共感疲労の特徴です。
      </p>

      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・20項目の無料セルフチェック(下にスクロール)</li>
          <li>・共感疲労が支援職に起こる<strong>3つの構造</strong>(感情労働・他人軸・境界線)</li>
          <li>・よくある質問(受診の目安?バーンアウトとの違い?二次受傷との違い?)</li>
        </ul>
      </nav>

      <h2 id="tsurasa">つらさが強いとき</h2>
      <SafetyNotice />

      <h2>共感疲労セルフチェック(20項目・無料)</h2>

      <ReflectList groups={[{ items: checkItems }]} />

      <h2>共感疲労とは——支援職に起こる「ケアの代償」</h2>
      <p>
        共感疲労(compassion fatigue / 思いやり疲労)とは、
        他者の苦痛や悲しみに共感し続けることで、支援者自身が情緒的・身体的に消耗していく状態を指します。
        1995年に心理学者チャールズ・フィグレーが、ベトナム戦争帰還兵のPTSD研究の中で
        支援者にも同様の症状が現れることに着目して提唱しました。
        英語では<strong>「cost of caring(ケアすることの代償)」</strong>とも表現されます。
      </p>
      <p>
        近年では、医療従事者・介護職・福祉職・心理職などの<strong>対人援助職</strong>に加え、
        SNSや報道を通じて他者の苦痛に触れ続ける人にも起こりうる現象として知られています。
      </p>

      <h2>共感疲労が支援職に起こる3つの構造</h2>
      <div className="card">
        <p className="font-medium mb-4">
          支援職では次のような構造が重なりやすいとされています。
        </p>
        <ul className="space-y-2">
          <li><strong>① <Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600">感情労働</Link></strong>——表情や声色を整え続ける継続的な心理的消耗</li>
          <li><strong>② 共感的引き受け</strong>——利用者の痛みを「自分ごと」として抱え込む構造</li>
          <li><strong>③ <Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600">境界線(バウンダリー)の曖昧化</Link></strong>——仕事とプライベートの心の区切りが薄れる職場環境</li>
          <li><strong>④ 抱え込み文化</strong>——「弱音を言えない」という無言のプレッシャー</li>
        </ul>
      </div>
      <p>
        共感疲労は、意志の弱さや能力の問題ではありません。
        真剣に利用者と向き合ってきたからこそ起こる消耗です。
      </p>
      <p>
        選んだ数に関わらず、<Link to="/articles/helper-client-stuck-in-head" className="underline underline-offset-2 text-stone-600">利用者の話が頭から離れない</Link>・<Link to="/articles/helper-emotional-numbness" className="underline underline-offset-2 text-stone-600">感情が麻痺している</Link>・<Link to="/articles/cannot-sleep-thinking-work" className="underline underline-offset-2 text-stone-600">眠れない</Link>といった症状が続いている場合は、早めに状態を整理することをおすすめします。
      </p>

      <h2>共感疲労についてよくある質問(FAQ)</h2>
      <div className="space-y-5">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      {/* ハブリンク:症状別・職種別 */}
      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 mt-6">
        <p className="text-xs font-medium text-stone-600 mb-3">チェック後に読む——症状別ガイド</p>
        <div className="flex flex-col gap-2">
          <a href="/articles/helper-client-stuck-in-head" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 利用者の話が頭から離れない(侵入症状)
          </a>
          <a href="/articles/helper-emotional-numbness" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 感情が麻痺している・以前のように感じられない
          </a>
          <a href="/articles/cannot-sleep-thinking-work" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 仕事のことが頭から離れず眠れない
          </a>
          <a href="/articles/secondary-trauma-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 二次受傷チェック(15項目)
          </a>
          <a href="/articles/empathy-fatigue-vs-secondary-trauma" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 二次受傷とは?｜共感疲労・PTSDとの違い
          </a>
          <a href="/articles/compassion-fatigue-complete" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 共感疲労とは——症状・原因・回復を総合解説(ピラー記事)
          </a>
        </div>
        <p className="text-xs font-medium text-stone-600 mt-4 mb-2">職種別ガイド</p>
        <div className="flex flex-col gap-2">
          <a href="/articles/nurse-compassion-fatigue" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 看護師の共感疲労
          </a>
          <a href="/articles/care-worker-compassion-fatigue" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 介護士の共感疲労
          </a>
          <a href="/articles/school-counselor-compassion-fatigue" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → スクールカウンセラーの共感疲労
          </a>
        </div>
      </div>

      <p className="check-disclaimer">
        このチェックは診断ではなく、自分の状態に気づくための目安として活用してください。
        選んだ数に関わらず、気になることがあれば専門家への相談をお勧めします。
      </p>

    </ArticleLayout>
  )
}

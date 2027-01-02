import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import ArticleLayout from "../../components/ArticleLayout"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaSmall } from "../../components/LineCta"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

export default function HelperEmotionalNumbness() {
  return (
    <ArticleLayout
      title="利用者の話に何も感じない｜支援職の感情麻痺の原因と回復のアプローチ"
      description="利用者の話に以前のように心が動かない、感情が麻痺している——支援職に多い感情麻痺の原因・状態・回復方法を解説します。冷たくなったのではなく、共感疲労・二次受傷による消耗のサインです。"
      url="https://www.ishizue-counseling.jp/articles/helper-emotional-numbness"
      date="2026-05-03"
      tags={["compassion", "burnout", "check"]}
    >

      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「利用者の話を聞いても、何も感じなくなった」——これは冷たくなったのではありません。消耗のサインです。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">こんなふうに感じていませんか？</p>
        <ul className="text-sm text-stone-600 space-y-1">
          <li>・利用者の話に以前ほど心が動かない</li>
          <li>・「頑張らなきゃ」と思うのに感情がついてこない</li>
          <li>・仕事以外でも感情が平坦になった感じがする</li>
          <li>・急に涙が出たりイライラすることがある</li>
        </ul>
      </div>

      <p>
        <strong>感情が麻痺している状態とは、以前は感じられていた共感・やりがい・喜びが薄れ、感情的な反応が鈍くなった状態です。</strong>
        支援職・医療職・介護職に多く見られ、共感疲労・二次受傷の代表的な症状の一つです。
      </p>
      <p>
        「自分は冷たい人間になってしまった」「支援職に向いていないのかも」と感じることがありますが、
        性格や適性の問題と決めなくてかまいません。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">こんな状態に心当たりはありますか</p>
        <ul className="text-sm text-stone-600 space-y-1">
          <li>・利用者の話を聞いても、以前のように心が動かない</li>
          <li>・やりがいや「この仕事をしていて良かった」という感覚が薄れた</li>
          <li>・感情が麻痺している感じがする</li>
          <li>・逆に、些細なことで急に感情が崩れることがある</li>
        </ul>
      </div>

      <h2>なぜ感情が麻痺するのか</h2>
      <p>
        強い疲れや、つらい体験のあとに、感情が動きにくくなることがあります。なぜ起きるかは、一つの説明に決まっていません。「冷たい人間になった」と決めなくてかまいません。
      </p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">感情を整え続ける仕事</p>
          <p className="text-stone-600 leading-[1.9]">感情を仕事に合わせて整え続けることが、感じにくさに関わる場合もあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">強いストレスが続くこと</p>
          <p className="text-stone-600 leading-[1.9]">強いストレスのあとに、感情が動きにくくなることがあります。脳や体との関係は研究が続いていて、一人ずつに「脳のここが変わった」と当てはめることはできません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">感じないようにして持ちこたえること</p>
          <p className="text-stone-600 leading-[1.9]">つらすぎる場面で、感じないようにして持ちこたえることがあります。うつ病などの病気が関係している場合もあるので、つらいときは、医療機関に相談してください。</p>
        </div>
      </div>

      <h2>「麻痺」と「過敏」が繰り返される理由</h2>
      <p>
        感情麻痺の状態にある方の多くが、
        「麻痺しているのに、小さなことで急に泣いたり怒ったりする」という経験をします。
      </p>
      <p>
        感情が動きにくいことも、急に涙が出たりイライラしたりすることも、
        どちらも、疲れがたまっているときに起こることがあります。
      </p>

      <p className="text-sm text-stone-500">
        今の状態を振り返る→ <Link to="/articles/helper-empathy-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労チェック</Link>
      </p>

      <LineCtaSmall />

      <h2>試せること（順番は決まっていません）</h2>
      <p>
        無理に感じようとしなくてかまいません。合いそうなものがあれば、試してみてください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 「感じなくていい」を許可する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「感じられない自分はおかしい」と責めなくてかまいません。
          「今は感じなくていい」と考えてもかまいません。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 「感情規則のない時間」を作る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          仕事中は感情を常に管理しています。
          仕事を離れたら、感情を整えなくていい時間を作ってみる方法があります。
          泣いても、笑っても、何も感じなくてもOKな時間です。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 身体感覚から入る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          感情がわからないときは、体の感じに目を向けてみる方法もあります。
          温かいお風呂・好きな食べ物・自然の中での散歩など、心地よいと感じるものを選んでみてください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 安心できる関係の中で少しずつ話す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          安心できる相手に、話せるところから話してみる方法もあります。
          「うまく話せなくていい」「まとまっていなくていい」と考えてかまいません。
        </p>
      </div>

      <h2>医療機関への相談を検討するサイン</h2>
      <div className="card" style={{ borderLeft: "3px solid #9f3a3a" }}>
        <ul className="text-sm text-stone-600 space-y-1.5">
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>感情が動かない状態が続いている</li>
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>日常生活・仕事に大きな支障が出ている</li>
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>死にたい・消えてしまいたいという気持ちがある</li>
        </ul>
        <p className="text-xs text-stone-400 mt-2">該当する場合は、心療内科・精神科の受診を優先してください。つらいときや、悪くなっているときは、続くのを待たずに受診してください。</p>
      </div>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 「消えてしまいたい」「いなくなりたい」と感じているときは、心療内科・精神科などの医療機関に相談してください。<br />
        受診できない時間帯や、まず誰かに話したいときは、<HotlineInline id="yorisoi" />に相談できます。<br />
        今にも自分を傷つけてしまいそうなときは、<a href="tel:119" className="em-tel">119番（救急）</a>に連絡してください。
      </p>

      {/* CV導線 */}
      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <PausedSwap>
        <p className="text-xs text-stone-500 mb-2">「感じられない自分がおかしい」と思わなくていいです。</p>
        <p className="text-sm font-medium text-stone-800 mb-2">感情麻痺の状態を整理したいとき</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          感情麻痺の背景にある消耗を、話しながら整理することもできます。
          支援職として働く中での消耗を前提にした相談を行っています。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>

      {/* 内部リンク */}
      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
        <p className="text-xs font-medium text-stone-600 mb-3">あわせて読む</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/helper-empathy-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 共感疲労チェック</Link>
          <Link to="/articles/helper-client-stuck-in-head" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 利用者の話が頭から離れない——侵入症状の原因と対処</Link>
          <Link to="/articles/compassion-fatigue-coping" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 共感疲労からの回復方法</Link>
          <Link to="/articles/empathy-fatigue-vs-secondary-trauma" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">→ 二次受傷とは？｜共感疲労・PTSDとの違い</Link>
        </div>
      </div>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）と、共感疲労・感情労働に関する心理学的知見をもとに作成しています。医学的な診断ではありません。
      </div>

    </ArticleLayout>
  )
}

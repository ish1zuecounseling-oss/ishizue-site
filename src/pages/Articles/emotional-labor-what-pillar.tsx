import { SafetyContact } from "../../components/SafetyContact"
import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { LineCtaCompassion } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "感情労働とは何ですか？",
    a: "感情労働とは、仕事の中で自分の感情をコントロールし、求められる感情を表現することです。看護・介護・福祉・教育・接客などの職種で特に強く求められます。本音と違う感情を出し続ける「内外のズレ」が積み重なることで、心身の消耗が起きやすくなります。",
  },
  {
    q: "表層演技と深層演技の違いは何ですか？",
    a: "表層演技は、本当の感情はそのままに、表情や態度など外側だけを整えるやり方です。深層演技は、感情そのものを求められる方向に変えようとするやり方です。表層演技は内側と外側のズレが大きく消耗しやすく、深層演技はズレは小さいものの、自分の感情を動かし続けること自体が負担になります。",
  },
  {
    q: "感情労働の具体例を教えてください。",
    a: "利用者に怒鳴られても穏やかに対応する(介護・福祉)、患者の不安に寄り添いながら冷静に処置する(看護)、子どもの問題に感情的にならずに向き合う(教育)、クレームを受けても笑顔を保つ(接客)などです。本当は疲れているのに「大丈夫です」と言い続けることも、感情労働のひとつです。",
  },
  {
    q: "感情労働はなぜつらくなるのですか？",
    a: "感情そのものより「ズレ」が消耗を生みます。本当は疲れているのに笑顔で対応する、違和感があるのに共感し続けるといった状態が続くと、自分の感覚がわからなくなり、消耗が蓄積します。これが共感疲労やバーンアウトにつながります。",
  },
  {
    q: "感情労働と共感疲労の違いは何ですか？",
    a: "感情労働は「仕事上の感情管理の要求」そのものを指します。共感疲労は、他者の苦しみに共感し続けることで生じる消耗状態です。感情労働が長期化すると共感疲労が起きやすくなります。感情労働が原因・共感疲労が結果、という関係です。",
  },
  {
    q: "感情労働による消耗はどう回復しますか？",
    a: "「頑張り方」を変えるだけでは回復しにくいです。なぜその状態になっているのかを構造から整理することが重要です。境界線・他人軸・ワーキングモデルという背景を理解することで、消耗のパターンが変わってきます。",
  },
]

export default function EmotionalLaborWhatPillar() {
  return (
    <ArticleLayout
      title="感情労働とは？意味・具体例・表層演技と深層演技、消耗する理由と回復の考え方【公認心理師】"
      description="感情労働とは、仕事の中で自分の感情をコントロールし、求められる感情を表現し続けることです。意味と具体例、ホックシールドの定義、表層演技・深層演技の違い、支援職が消耗しやすい理由、共感疲労・境界線との関係と回復の考え方を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/emotional-labor-what-pillar"
      date="2026-05-13"
      tags={["emotional-labor", "burnout", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「仕事だから仕方ない」と思いながら、感情を押し殺して働いていませんか？それは感情労働による消耗かもしれません。
      </p>

      <div className="mb-6 p-4 rounded-xl" style={{ background: "#fefce8", border: "1px solid #fde68a" }}>
        <p className="text-sm font-medium mb-2" style={{ color: "#92400e" }}>こんな状態はありますか？</p>
        <ul className="text-xs space-y-1.5" style={{ color: "#b45309" }}>
          <li>・本当はつらいのに笑顔で対応している</li>
          <li>・イライラしても表に出せない</li>
          <li>・相手に合わせ続けて、仕事後に疲れ果てる</li>
          <li>・「なぜこんなに疲れるのか」自分でもわからない</li>
          <li>・休んでも気持ちが回復しない</li>
        </ul>
      </div>

      <p>
        こうした状態は、<strong>感情労働</strong>と呼ばれるものです。
        感情労働は、意識しないまま続けていると、
        <Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労</Link>や
        <Link to="/articles/helper-burnout-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウト</Link>につながります。
      </p>

      <h2>感情労働とは何か</h2>
      <p>
        感情労働とは、<strong>仕事の中で自分の感情をコントロールし、求められる感情を表現すること</strong>です。
        社会学者アーリー・ホックシールドが1983年の著書『管理される心』で提唱した概念で、特に対人援助職で強く求められます。
      </p>
      <div className="card space-y-2 text-sm text-stone-600">
        <div>
          <p className="font-medium text-stone-700">感情労働が求められる場面（例）</p>
          <ul className="space-y-1 mt-1">
            <li>・利用者が怒っていても穏やかに対応する（介護・福祉）</li>
            <li>・患者の不安に共感しながら冷静に処置する（看護）</li>
            <li>・子どもの問題に感情的にならず対応する（教育）</li>
            <li>・クレームを受けながらも笑顔を保つ（接客）</li>
          </ul>
        </div>
      </div>
      <p>
        これらは仕事として必要なことです。ただし、
        <strong>「本音と外に出す感情のズレ」が積み重なること</strong>が消耗の原因になります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">感情労働の3つの条件(ホックシールド, 1983)</p>
        <ul className="space-y-1.5 text-sm text-stone-600">
          <li>① 顔や声で、相手と直接関わる</li>
          <li>② 相手に、何らかの感情(安心・信頼など)を引き起こすことが求められる</li>
          <li>③ そのために、働く人自身の感情が、組織によって管理される</li>
        </ul>
        <p className="text-xs text-stone-500 mt-2">看護・介護・福祉・保育・教育など、支援職のほとんどがこの3つに当てはまります。</p>
      </div>

      <h2>感情労働の2つのやり方——表層演技と深層演技</h2>
      <p>
        ホックシールドは、感情労働のやり方を2つに分けています。どちらも、続けば消耗につながります。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 表層演技(サーフェス・アクティング)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          本当の感情は変えずに、表情や声のトーンなど外側だけを整えるやり方です。
          「笑顔だけ作る」状態で、内側と外側のズレが大きく、消耗がたまりやすいとされています。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 深層演技(ディープ・アクティング)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          感情そのものを、求められる方向に変えようとするやり方です。
          「本当に共感しようとする」「相手の立場で感じようとする」——ズレは小さくなりますが、
          自分の感情を動かし続けること自体が負担になります。支援職に多いやり方です。
        </p>
      </div>

      <h2>なぜ感情労働はつらくなるのか</h2>
      <p>
        感情労働がつらくなるのは、感情そのものよりも<strong>「ズレ」が消耗を生む</strong>からです。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・本当は疲れているのに元気に振る舞う</p>
        <p>・違和感があるのに笑顔で対応する</p>
        <p>・怒りを感じても抑え込む</p>
        <p>・悲しみを感じても「仕事だから」と切り替える</p>
      </div>
      <p>
        この「内側と外側のズレ」が積み重なると、自分の感覚がわからなくなります。
        「なぜこんなに疲れているのか」「何が嫌なのか」がわからなくなる——
        これが<Link to="/articles/emotion-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情がわからなくなる</Link>状態の正体のひとつです。
      </p>

      <h2>支援職が特に消耗しやすい理由</h2>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">相手との距離が近く、関わりが長い</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援職は、利用者や患者と長い時間、身体的にも気持ちの面でも近い距離で関わります。
          そのぶん感情のやりとりが多く深くなり、「良いケアをしたい」という思いから、感情労働を自分から進んで行ってしまう構造があります。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「効率」と「気持ち」の板ばさみ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          職場は効率を求め、ケアは共感や気持ちの通い合いを必要とします。
          「寄り添いたいのに時間がない」「感情を出したいのに出せない」という葛藤に、常にさらされています。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「やりがい」が消耗を隠す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          感情労働は消耗を生む一方で、「この人の力になれた」という充足感も生みます。
          この充足感が続ける支えになる反面、「やりがいがあるから大丈夫」と、消耗のサインを見えにくくします。
          気づいたときには限界、というのが支援職の燃え尽きの典型的なパターンです。
        </p>
      </div>

      <h2>感情労働と共感疲労の関係</h2>
      <p>
        感情労働が続くと、特に対人援助職では<Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労</Link>が起きやすくなります。
      </p>
      <div className="card text-sm">
        <div className="flex gap-4">
          <div className="flex-1">
            <p className="font-medium text-stone-700 mb-1">感情労働</p>
            <p className="text-stone-600 leading-relaxed">仕事の中で感情を管理し続ける「要求」</p>
          </div>
          <div className="text-stone-300 flex items-center">→</div>
          <div className="flex-1">
            <p className="font-medium text-stone-700 mb-1">共感疲労</p>
            <p className="text-stone-600 leading-relaxed">他者の苦しみへの共感による消耗状態（結果）</p>
          </div>
        </div>
      </div>
      <p>
        感情労働が長期化すると、
        利用者・患者・生徒への共感そのものが消耗源になっていきます。
        「以前より共感できなくなった」「感情が麻痺してきた気がする」——
        これは<Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労の初期サイン</Link>かもしれません。
      </p>

      <LineCtaCompassion />

      <h2>感情労働と境界線の関係</h2>
      <p>
        感情労働の負担は、<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線（バウンダリー）</Link>の状態と強く関係しています。
      </p>
      <div className="card text-sm text-stone-600 leading-[1.9]">
        <p className="font-medium text-stone-700 mb-1">境界線が弱い状態では</p>
        <p>相手の感情をそのまま受け取りやすく、感情労働の負担が大きくなります。「どこまでが自分の責任か」がわからなくなり、抱え込みが止まらなくなります。</p>
      </div>
      <p>
        感情労働で消耗している場合、
        <Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線の構造</Link>を理解することが回復の入口になります。
      </p>

      <h2>感情労働と他人軸の関係</h2>
      <p>
        感情労働が続くと、<Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸</Link>が強化されやすくなります。
      </p>
      <p>
        「相手を優先すること」が習慣化すると、
        自分の感覚より他人の期待が優先されます。
        「どこまで頑張ればいいのか」がわからなくなり、消耗が止まりにくくなります。
      </p>
      <div className="card text-sm text-stone-600">
        感情労働 → 他人の感情・期待を優先 → 自分の感覚が後回し → <Link to="/articles/other-axis-what" className="underline underline-offset-2">他人軸の強化</Link> → さらに消耗
      </div>

      <h2>なぜその状態になるのか——構造的な理由</h2>
      <p>
        感情労働のしやすさには、
        これまでの対人関係の経験——<Link to="/articles/working-model" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ワーキングモデル（内的作業モデル）</Link>——が関係しています。
      </p>
      <div className="card text-sm text-stone-600 leading-[1.9]">
        「こう振る舞わないと受け入れてもらえない」という前提が無意識に作動すると、
        仕事の中で感情を調整し続けるパターンが強くなります。
        これが感情労働の疲れやすさの構造的な理由です。
      </div>
      <p>
        <Link to="/articles/working-model" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ワーキングモデル</Link>を理解することで、
        「なぜこんなに感情労働がしんどいのか」の原因が見えてきます。
      </p>

      <h2>感情労働による消耗のサイン</h2>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・仕事後に感情が空っぽになる感覚がある</p>
        <p>・利用者・患者へのやりがいが薄れてきた</p>
        <p>・「笑顔で対応する」ことが苦痛になってきた</p>
        <p>・休日も仕事モードから切り替えられない</p>
        <p>・<Link to="/articles/helper-empathy-check" className="underline underline-offset-2">共感疲労チェック</Link>で高スコアが出る</p>
      </div>

      <h2>回復の考え方</h2>
      <p>
        感情労働による消耗は、<strong>「頑張り方」を変えるだけでは回復しにくい</strong>です。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 消耗の構造を理解する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「なぜこんなに疲れるのか」を
          感情労働→境界線→他人軸→ワーキングモデルという構造から整理します。
          原因が見えると、消耗を減らす方向が見えてきます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 感情の「ズレ」に気づく</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「本当は今どう感じているか」を確認する時間を持つことが、
          感情労働からの回復の基本です。
          感情がわからなくなっている場合は→ <Link to="/articles/recovering-feeling" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情・感覚を取り戻す方法</Link>
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 境界線を意識する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「相手の感情」と「自分の感情」を分ける練習が、
          感情労働の負担を減らす実践的な方向です。
          → <Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線とは何か</Link>
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、考え方だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
        </p>
        <SafetyContact />
      </div>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          感情労働の消耗を構造から整理したいとき
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          「なぜこんなに疲れるのか」を構造から整理することで、消耗を減らす方向が見えてきます。
          まだ決めなくていいです。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="concept" exclude={["/articles/emotional-labor-what-pillar"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ（公認心理師・松本 龍児）が執筆しています。
      </div>
    </ArticleLayout>
  )
}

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
    q: "寝る前に仕事のことが頭から離れません。普通のことですか?",
    a: "短期的には誰にでも起きますが、毎晩のように続く場合は反芻思考(rumination)が定着しているサインです。これは「考えている」のではなく、「同じ場面が頭の中で繰り返し再生されている」状態で、放置すると睡眠の質の低下・抑うつ・自己機能低下につながることがあります。",
  },
  {
    q: "「考えないようにしよう」とすればするほど考えてしまいます",
    a: "これは皮肉過程効果(ironic process)と呼ばれる現象で、「考えないようにする」と意識すること自体が、その内容を意識に上らせます。考えないようにがんばると、かえって浮かびやすくなることがあります。別の方法を試してみてもかまいません。",
  },
  {
    q: "仕事のことを考えて眠れないのは「不眠症」ですか?",
    a: "状況によります。一時的に眠れない夜があるのは正常な範囲です。ただし、週に3日以上・3ヶ月以上続いていて日中の活動に支障が出ているなら、不眠症の診断基準に該当する可能性があります。気になる場合は心療内科・精神科への相談を検討してください。この期間は診断の目安で、相談を待つ期間ではありません。つらいときは、早めに相談してください。",
  },
  {
    q: "睡眠薬を飲めば解決しますか?",
    a: "眠れないつらさには、薬を使う治療もあります。薬を使うか、いつまで使うかは、医師と相談して決めてください。飲んでいる薬を、自分の判断でやめないでください。仕事のことが頭から離れないことも、診察で一緒に伝えてかまいません。",
  },
  {
    q: "支援職に「眠れない・仕事のこと考える」状態が多いのはなぜですか?",
    a: "支援職は利用者の状態を「自分ごと」として引き受けることが多く、仕事を物理的に離れても心理的に離れることが難しい職業構造です。さらに共感疲労による侵入症状(利用者の話・場面が頭から離れない)や、感情労働で抑えていた感情が夜に表出することも、夜の反芻を強めます。",
  },
  {
    q: "どのくらいの期間で改善しますか?",
    a: "変化の出方や時期は、人によって違います。眠れないつらさがあるときは、考える時間が減るのを待たずに、医療機関に相談してください。",
  },
]

const PANEL = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 20px" }

export default function CannotSleepThinkingWork() {
  return (
    <ArticleLayout
      title="眠れない・仕事のことが頭から離れない——反芻思考の構造と抜け方【公認心理師】"
      description="「夜になると仕事のことを考えてしまう」「考えないようにするほど止まらない」——反芻思考の心理メカニズム・支援職に多い理由・睡眠と仕事の関係・ループから抜けるための方法を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/cannot-sleep-thinking-work"
      date="2026-05-18"
      tags={["self-function", "burnout", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「考えないようにしよう」とすればするほど止まらない——これは性格や意志の問題ではなく、反芻思考の心理メカニズムです。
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

      {/* ▼ カニバリ解消:支援職特化記事への誘導 */}
      <p>
        「布団に入った瞬間、仕事のことが頭に浮かんでくる」「あの場面が何度も再生される」「考えないようにするほど止まらない」——
        こうした状態が続いているとしたら、それは<strong>反芻思考(rumination)</strong>という心理メカニズムが作動している可能性が高いです。
      </p>

      <p>
        反芻思考は、性格や意志の弱さの問題ではありません。
        心理学で長く研究されてきたもので、しくみを知ると、対処を選びやすくなることがあります。
      </p>

      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・「夜に仕事のことを考える」の正体——反芻思考のメカニズム</li>
          <li>・「考えないようにする」と、なぜかえって浮かぶのか</li>
          <li>・反芻と睡眠の関係(なぜ夜に強くなるのか)</li>
          <li>・支援職に多い「侵入症状」との重なり</li>
          <li>・反芻ループから抜けるための具体的な方法</li>
        </ul>
      </nav>

      <h2>「夜に仕事のことを考える」の正体——反芻思考</h2>
      <p>
        反芻思考(rumination)とは、過去の出来事や心配ごとを<strong>繰り返し頭の中で再生し続ける</strong>思考パターンのことです。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">反芻思考の特徴</p>
        <div className="space-y-2 text-sm text-stone-600 leading-relaxed mt-2">
          <p>・同じ場面・同じ言葉が何度も再生される</p>
          <p>・「次はこうすべきだった」と過去を振り返り続ける</p>
          <p>・考えても結論が出ないのに、考え続けてしまう</p>
          <p>・「考えないようにしよう」とするほど止まらない</p>
          <p>・夜・寝る前・休日に強くなる傾向がある</p>
        </div>
      </div>

      <p>
        反芻思考は「問題を解決しようとする思考」と表面的には似ていますが、実際には<strong>解決には向かわず、同じ場面を再生し続ける</strong>だけです。
        心理学では<Link to="/articles/zeigarnik-depression" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ツァイガルニク効果</Link>(未完了の課題が記憶に残り続ける現象)とも関連が指摘されています。
      </p>

      <h2>「考えないようにする」と、なぜかえって浮かぶのか</h2>
      <p>
        反芻に苦しむ人がよくやる対処が「考えないようにしよう」と頑張ることです。しかし、<strong>かえって浮かびやすくなる</strong>ことがあります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">皮肉過程効果(ironic process)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「白いクマのことを考えないように」と言われたあとで、かえって多く思い浮かべた、という実験があります。
          31の研究をまとめた分析でも、同じ傾向が見られました（Wangら 2020）。
          <strong>「何を考えないか」を意識する必要があるから</strong>、という説明があります。
        </p>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">
          「仕事のことを考えないようにしよう」とがんばって止めようとすると、かえって気になることがあります。
        </p>
      </div>

      <h2>なぜ夜に反芻が強くなるのか</h2>
      <p>
        反芻思考は<strong>夜・寝る前・休日</strong>に強くなる傾向があります。考えられる理由を、4つ紹介します。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 日中の「気晴らし」がなくなる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          日中は仕事・会話・移動などで意識が外部に向いているため、反芻に気づきにくい状態です。
          夜・寝る前は外部刺激がなくなり、頭の中の活動だけが残ります。
          これにより、抑え込まれていた反芻が表面化します。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 疲れや眠気で、切り替えにくくなる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          夜は疲れや眠気で、考えを切り替えにくく感じることがあります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 「未完了」感覚の蓄積</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          1日の終わりに、未解決の問題・気がかりな出来事が頭の中で「未完了」として浮上します。
          終わっていないことは、気になりやすいものです。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 「解決しなければ」というプレッシャー</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「寝る前に整理しておかなければ」「明日に持ち越せない」というプレッシャーが、かえって考え続けるきっかけになることがあります。
        </p>
      </div>

      <h2>支援職に多い「侵入症状」との重なり</h2>
      <p>
        支援職の場合、通常の反芻に加えて<strong>侵入症状</strong>と呼ばれる現象が重なることがあります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">侵入症状(intrusion)とは</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          利用者のつらい話・場面が、本人の意思と無関係に頭の中に「侵入」してくる状態です。
          PTSDのフラッシュバックに似た現象で、共感疲労・二次受傷の代表的な症状です。
          通常の反芻とは違い、「考えよう」としていないのに浮かんでくる点が特徴です。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">なぜ支援職に侵入症状が起きるのか</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          つらい話に繰り返し触れることが関わると考えられています。なぜ起きるかは、一つの説明に決まっていません。
          <Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労</Link>・<Link to="/articles/empathy-fatigue-vs-secondary-trauma" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">二次受傷</Link>で見られることがあります。
        </p>
      </div>

      <LineCtaCompassion />

      <h2>反芻ループから抜けるための方法</h2>
      <p>
        反芻は「考えないようにする」だけでは、止まりにくいことがあります。
        試せる方法を紹介します。合うものは、人によって違います。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 反芻を「対象」ではなく「現象」として観察する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          反芻が始まったとき、「またこのループが起きている」と<strong>反芻自体を観察する</strong>視点を持ちます。
          内容に飲み込まれるのではなく、「考えている自分」を一歩引いて眺めるイメージです。
          これは認知行動療法・マインドフルネスの基本的なアプローチです。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 「考える時間」を意図的に作る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          反芻を抑え込もうとする代わりに、「夕方の20分だけ徹底的に考える」という時間を作ります。
          「夜まで持ち越さない」と決めることで、夜の反芻が減ることがあります。
          逆説的ですが、「考えていい時間」を作ることで「考えなくていい時間」が生まれます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 物理的に別の活動に切り替える</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          反芻が始まったら、「考えないようにする」のではなく<strong>「別の物理的な活動に移る」</strong>。
          深呼吸・散歩・冷たい水で顔を洗う・好きな音楽を聴く——どれでもOKです。
          気持ちの向きが変わることがあります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 「書き出す」ことで頭の外に出す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          頭の中で考え続けるのではなく、紙やメモに書き出します。
          頭の中だけで考え続けなくてすむことがあります。
          書く内容は整理されていなくて構いません。書き出すこと自体に意味があります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑤ 睡眠衛生を整える</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          眠る前に試せる工夫です。
          一定の時間に寝る・寝る前のスマホを減らす・寝室を暗くする・カフェインを控える——できそうなものを選んでみてください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑥ 外から整理する場を持つ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          反芻している内容を、誰かに話したり、カウンセリングで言葉にしたりすることで、頭の中だけで考え続けなくてすむことがあります。
          夜中にAIに何度も相談してしまうときは、
          「<Link to="/articles/ai-consultation-psychology" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">AIに悩みを相談すると楽になるのはなぜ？</Link>」も読んでみてください。
        </p>
      </div>

      <h2>こんな状態なら相談を検討</h2>
      <div style={PANEL}>
        <p style={{ margin: "0 0 10px" }}><strong>体の症状があるときは、先に確かめてください</strong></p>
        <p style={{ margin: "0 0 10px" }}>
          急に息が苦しくなった、胸が強く痛む、胸の真ん中が締め付けられるように痛む、動悸と一緒に気を失った。動悸と一緒に胸の圧迫感や冷や汗がある。こうしたときは、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          動悸がおさまらずに続いているとき、動悸と一緒にふらつきがあるときは、すぐに救急の医療機関を受診してください。短時間でおさまっても、くり返す場合は早めに受診してください。
        </p>
        <p style={{ margin: 0 }}>
          そのほかの体の症状も、眠れないせいと決めずに、まず内科など、症状に合った診療科で、体の病気がないかを確かめてください。
        </p>
      </div>

      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・眠れない状態が続いている</p>
        <p>・日中の活動に支障が出ている(集中できない・疲労感が抜けない)</p>
        <p>・利用者の話・場面が侵入的に浮かんでくる</p>
        <p>・頭痛や胃痛がある（体の症状は、まず内科などへ）</p>
        <p>・気分の落ち込み・興味の喪失が並行して起きている</p>
      </div>
      <p className="text-xs text-stone-400 mt-3">
        ※眠れない、気分の落ち込みがつらいときは、心療内科や精神科などの医療機関に相談してください。つらいときや、悪くなっているときは、続くのを待たずに受診してください。
      </p>
      <SafetyContact />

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
        <p className="text-[10px] text-stone-500 mb-1">「考えないようにする」では止まらない方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          反芻ループを「外に出す」ための対話を
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          一人で考え続けるのがつらいときは、話すことで整理しやすくなることがあります。支援職特有の侵入症状についても、構造を整理しながらお話しできます。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="self-function" exclude={["/articles/cannot-sleep-thinking-work"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)をもとに作成しています。医学的な診断ではありません。参考文献：Wang, D., Hagger, M. S., & Chatzisarantis, N. L. D.（2020）Ironic effects of thought suppression: A meta-analysis. Perspectives on Psychological Science, 15(3), 778-793．
      </div>
    </ArticleLayout>
  )
}

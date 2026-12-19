import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "モラルインジャリーは病気の名前ですか?",
    a: "いいえ。医学的な診断名ではなく、道徳的に重い出来事のあとに続く苦しさを説明するための概念で、定義も一つに定まっていません。ただし、PTSDやうつ病などと重なることがあるため、生活に支障が出ているときは医療機関に相談してください。",
  },
  {
    q: "職場で話すと、責められそうで怖いです。",
    a: "安全だと感じられない場で、無理に話す必要はありません。まずは信頼できる一人や、職場の外の相談先から始める方法もあります。話す相手と範囲は、自分で選んでかまいません。",
  },
  {
    q: "自分にも責任があると思うと、つらくなります。",
    a: "責任を考えることと、自分を罰し続けることは別です。一人で整理しにくいときは、本文の4つの問いを手がかりに、信頼できる人やスーパービジョンの場で振り返ってみてください。",
  },
]

export default function MoralInjury() {
  return (
    <ArticleLayout
      title="モラルインジャリーとは｜道徳的苦悩・燃え尽きとの違いと、支援職の現場で起きる傷つき【公認心理師】"
      description="してはいけないと思うことに関わった、防げなかった、信頼していた組織に裏切られた。そうした経験のあとに残る罪悪感や恥、怒り、不信を「モラルインジャリー（道徳的負傷）」と呼びます。道徳的苦悩・燃え尽きとの違い、責任の整理の仕方、研究でわかっていること・わかっていないこと、誰とどこで扱うかを公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/moral-injury"
      date="2026-06-11"
      tags={["burnout"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「これでよかったのか」という問いが消えない。その苦しさには、疲れとは別の言葉が当てはまることがあります。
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

      <p>支援の現場では、たとえば次のようなことが起こります。</p>
      <ul>
        <li>人手が足りず、利用者さんを長く待たせる対応を、毎日続けている。</li>
        <li>納得できない方針に従って、本人の希望に沿わない対応をした。</li>
        <li>虐待を疑う場面を上司に報告したのに、取り合ってもらえなかった。</li>
      </ul>
      <p className="text-xs text-stone-500">※説明のための架空の例です。</p>
      <p>
        こうした経験のあとに、罪悪感や恥、怒り、職場への不信が長く残ることがあります。この記事では、その苦しさを「道徳的苦悩」と「モラルインジャリー」という言葉から整理します。自分が当てはまるかを判定するためではなく、経験を言葉にする手がかりとして読んでください。
      </p>

      <h2>モラルインジャリーとは</h2>
      <p>
        モラルインジャリー（moral injury／道徳的負傷）は、退役軍人の研究から生まれた概念です。代表的な見方が二つあります。
      </p>
      <ul>
        <li><strong>自分の行為に関わる見方</strong>:大切にしている道徳的な信念に反する行為を、行った、防げなかった、目撃した、知ったあとに、長く続く影響が生じること(Litz et al., 2009)。</li>
        <li><strong>裏切りに関わる見方</strong>:重大な利害が関わる状況で、正当な権限を持つ人によって「正しいこと」が裏切られる経験(Shay, 2014)。</li>
      </ul>
      <p>
        研究上、定義はまだ一つに定まっておらず、医学的な診断名でもありません(Griffin et al., 2019)。この記事でも、病名ではなく、経験を理解するための言葉として扱います。
      </p>

      <h2>道徳的苦悩（モラルディストレス）との違い</h2>
      <p>
        <strong>道徳的苦悩</strong>は、正しいと思う行動を、何らかの制約によって実行できないときの苦しさとして、看護倫理の分野で示された概念です(Jameton, 1984)。人手不足でケアを急がざるを得ない場面が、これに近いものです。
      </p>
      <p>
        一方、<strong>モラルインジャリー</strong>は、道徳的に重い出来事のあとに、自分への見方、他者や組織への信頼、価値観などに持続的な影響が残る状態を指すことが多い言葉です。
        医療職の研究をまとめたレビューでは、道徳的苦悩が積み重なってモラルインジャリーにつながる場合があると論じられていますが、その境界はまだ実証されていません(Čartolovni et al., 2021)。道徳的苦悩が、必ずモラルインジャリーになるわけではありません。
      </p>

      <h2>燃え尽き・二次受傷との関係</h2>
      <div className="card overflow-x-auto my-6">
        <table className="w-full text-sm text-stone-600" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e7e5e4" }}>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">言葉</th>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">主に注目するもの</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">モラルインジャリー</td>
              <td className="py-2 px-2 align-top">道徳的に重い出来事のあとの罪悪感、恥、怒り、信頼の揺らぎ</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">燃え尽き</td>
              <td className="py-2 px-2 align-top">仕事の慢性的なストレスによる消耗、仕事への距離感、効力感の低下。医学的な疾患ではなく、職業上の現象として分類される(WHO, ICD-11)</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">二次受傷</td>
              <td className="py-2 px-2 align-top">利用者のトラウマ体験に触れ続けることによる影響</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        これらは重なって起こることがあります。職業上の出来事とメンタルヘルスの研究をまとめたメタ分析では、道徳的に重い出来事の経験は、PTSDやうつ症状、自殺念慮と関連していました。ただし、多くは軍人を対象にした一時点の調査で、関連の強さは小〜中程度でした(Williamson et al., 2018)。
        モラルインジャリーはPTSDやうつ病と同じではありませんが、重なることもあるため、つらさが強いときは医療の視点も必要です。
      </p>

      <h2>支援の現場で起きるとき</h2>
      <p>
        医療・社会的ケア職の質的研究49件のレビューでは、きっかけとして本人の価値観や責任感だけでなく、上下関係、業務量、職場の信頼と支え、規則、人員や設備といった組織の要因が挙げられていました。対象は主に欧米の看護職などで、モラルインジャリーに焦点を当てた研究は5件です(Beadle et al., 2024)。
      </p>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>
        福祉や教育の現場でも、制度の枠や人員不足、意思決定に関われない立場が、道徳的な葛藤を生みやすいと感じています。個人の弱さだけで説明しないことが大切です。
      </p>

      <h2>罪悪感・恥・怒りと、責任の整理</h2>
      <p>
        モラルインジャリーをめぐる研究では、自分の行為への関与は罪悪感や自責、権限を持つ人からの裏切りは怒りなどと結びつくことが論じられています(Griffin et al., 2019)。
      </p>
      <p className="text-xs text-stone-500">【実践上の提案】</p>
      <p>
        すべてを自分のせいにも、組織のせいにもせず、次の点を分けて見ると整理しやすくなります。
      </p>
      <div className="card space-y-2 text-sm text-stone-600 leading-[1.9]">
        <p>・その出来事に、自分はどのように関わっていたか。</p>
        <p>・当時、ほかにどんな選択肢があり、それは実際に選べるものだったか。</p>
        <p>・自分には、何を決める権限があったか。</p>
        <p>・組織や制度の、どんな制約があったか。</p>
      </div>
      <p>
        責任を引き受けることと、自分を罰し続けることは同じではありません。引き受けるべき部分が見えたときも、今後の関わりにどう生かすかを考える道があります。
      </p>

      <h2>研究でわかっていること、わかっていないこと</h2>
      <ul>
        <li>研究の多くは軍人・退役軍人を対象にしており、医療・福祉・教育職にそのまま当てはまるとは限りません。</li>
        <li>モラルインジャリーに対する第一選択の治療は、まだ確立していません(Griffin et al., 2019)。</li>
        <li>米国退役軍人省の報告書では、介入研究25件のうち21件が軍人・退役軍人を対象としていました。軍人・退役軍人向けの介入で、有効性を検討できる規模のランダム化比較試験は2件にとどまり、医療従事者を対象とした研究も2件(RCT1件、介入前後の比較研究1件)でした(Beech et al., 2024)。</li>
        <li>Litzらが示した、つながりの回復や償い、自己への赦しを含む支援の考え方は概念的な提案で、効果が確かめられた治療法ではありません(Litz et al., 2009)。</li>
      </ul>
      <p>
        「こうすれば回復する」と言える方法は、まだ示されていません。
      </p>

      <h2>誰と、どこで扱うか</h2>
      <p className="text-xs text-stone-500">【実践上の提案】</p>
      <p>
        一人で考え続けると、自分を責める方向に向かいやすくなります。話す相手や場所には、次のような候補があります。
      </p>
      <ul>
        <li><strong>信頼できる同僚</strong>:事実と気持ちを分けて話す。</li>
        <li><strong>スーパービジョン</strong>:判断の背景や、組織の制約を含めて振り返る(<Link to="/articles/helper-supervision-compassion-fatigue" className={LINK}>スーパービジョンの使い方</Link>)。</li>
        <li><strong>職場の振り返りの場</strong>:ケース検討やカンファレンスで、個人ではなくチームの課題として扱う。</li>
        <li><strong>組織への提起</strong>:繰り返さないための仕組みの問題として伝える。</li>
      </ul>
      <p>
        誰に何を話すかは、あなたが選んでかまいません。安全と感じられない場で無理に打ち明けたり、一人で抗議したりする必要はありません。
      </p>

      <h2>早めに相談してほしいサイン</h2>
      <p>
        次のようなときは、一人で抱えず、医療機関に相談してください。生活や仕事に支障が出ているときは、期間にかかわらず相談してかまいません。
      </p>
      <ul>
        <li>眠れない、食べられない日が続く</li>
        <li>出来事の場面が繰り返しよみがえり、仕事や生活に支障が出ている</li>
        <li>自分を責める気持ちが強く、何も手につかない</li>
        <li>「消えてしまいたい」「いなくなりたい」と感じる</li>
      </ul>
      <p>
        一人で安全を保てないと感じるときは、医療機関の受診を待たずに、身近な人や下の相談窓口にもつながってください。
      </p>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらさが強いときの相談窓口</p>
        <p className="mb-1">自分や他の人の命に差し迫った危険があり、救急車が必要なときは119番、事件や事故など警察の対応が必要なときは110番に連絡してください。以下の電話相談は、気持ちを聞いてもらう窓口です。</p>
        <ul className="space-y-0.5 leading-relaxed">
          <li>・<strong>よりそいホットライン</strong>:0120-279-338(無料・24時間。IP電話からは050-3655-0279)</li>
          <li>・<strong>いのちの電話</strong>:0120-783-556(無料・毎日16時〜21時、毎月10日は8時〜翌8時)／0570-783-556(ナビダイヤル・有料・10時〜22時)</li>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
        </ul>
      </div>

      <h2>まとめ</h2>
      <ul>
        <li>モラルインジャリーは、道徳的に重い出来事のあとに残る苦しさを表す概念で、診断名ではない。</li>
        <li>制約で正しい行動がとれない「道徳的苦悩」とは、重なりつつ区別される。</li>
        <li>自分の行為に関わる入口と、組織などによる裏切りという入口がある。</li>
        <li>責任は、関与・選択肢・権限・制約に分けて整理し、自分を罰し続けることとは区別する。</li>
        <li>確立した治療はまだなく、研究は軍人中心。職場や相談先で扱ってよい。</li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        ※この記事は、研究の知見と臨床の経験をもとにした一般的な情報で、医学的な診断ではありません。<br />
        参考文献:<br />
        Litz, B. T., et al. (2009). Moral injury and moral repair in war veterans: A preliminary model and intervention strategy. Clinical Psychology Review, 29, 695–706.<br />
        Shay, J. (2014). Moral injury. Psychoanalytic Psychology, 31(2), 182–191.<br />
        Jameton, A. (1984). Nursing practice: The ethical issues. Prentice-Hall.(Jameton, A. (2017). AMA Journal of Ethics, 19(6), 617–628. による)<br />
        Griffin, B. J., et al. (2019). Moral injury: An integrative review. Journal of Traumatic Stress, 32, 350–362.<br />
        World Health Organization. Burn-out an "occupational phenomenon": International Classification of Diseases (ICD-11).<br />
        Williamson, V., Stevelink, S. A. M., &amp; Greenberg, N. (2018). Occupational moral injury and mental health: Systematic review and meta-analysis. British Journal of Psychiatry, 212, 339–346.<br />
        Čartolovni, A., et al. (2021). Moral injury in healthcare professionals: A scoping review and discussion. Nursing Ethics, 28(5), 590–602.<br />
        Beadle, E. S., et al. (2024). Triggers and factors associated with moral distress and moral injury in health and social care workers: A systematic review of qualitative studies. PLoS ONE, 19(6), e0303013.<br />
        Beech, E. H., et al. (2024). Moral injury and mental health among US military service members and veterans: A systematic review and evidence overview. VA Evidence Synthesis Program.<br />
        相談窓口の情報:厚生労働省「まもろうよ こころ」電話相談(2026年12月確認)
      </p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <h2>関連する記事</h2>
      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700 mb-2">ほかの消耗との違いを知る</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-pillar" className={LINK}>支援職のバーンアウト(燃え尽き症候群)</Link></li>
          <li>・<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは</Link></li>
          <li>・<Link to="/articles/secondary-trauma-check" className={LINK}>二次受傷チェック</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">職場で扱う</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-supervision-compassion-fatigue" className={LINK}>スーパービジョンは意味ある?</Link></li>
          <li>・<Link to="/articles/helper-organization-unsafe" className={LINK}>職場が危ないと感じるときの対処法</Link></li>
          <li>・<Link to="/articles/work-meaning-lost" className={LINK}>「働く意味がわからない」状態が続くとき</Link></li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「これでよかったのか」と考え続けている方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("出来事と責任を、外から一緒に整理する時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "何があり、何が自分の責任で、何が制約だったのか。一人では整理しにくい経験を、一緒に振り返る時間です。眠れない・食べられない状態が続くときや、消えたい気持ちがあるときは、医療機関への相談を優先してください。",
            "心身の不調が続くときは、かかりつけ医や心療内科・精神科に相談してください。職場の産業医や相談窓口も利用できます。"
          )}
        </p>
        {ACCEPTING_NEW_CLIENTS && (
          <>
            <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
              {ctaText("今の状態を整理してみる" + FREE_FIRST)}
            </a>
            <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし")}</p>
          </>
        )}
      </div>

      <ArticleFooterLinks type="recovery" exclude={["/articles/moral-injury"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)と、モラルインジャリー・道徳的苦悩に関する研究をもとに作成しています。
      </div>
    </ArticleLayout>
  )
}

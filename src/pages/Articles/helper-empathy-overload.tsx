import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "共感しすぎる性格は直したほうがいいですか？",
    a: "直す必要はありません。相手の気持ちに気づけることは、支援の力そのものです。見直したいのは共感の強さではなく、相手のつらさを自分のものとして抱え続けてしまう状態のほうです。",
  },
  {
    q: "共感を抑えると、冷たい支援者になりませんか？",
    a: "目指すのは、共感を抑えることではありません。相手の気持ちに気づいたまま、「この人のために今何ができるか」に注意を向けることです。相手を気遣う気持ちは、そのまま残ります。",
  },
  {
    q: "HSPだから疲れやすいのでしょうか？",
    a: "HSPは気質を表す言葉で、診断名ではありません。気質にかかわらず、人のつらさに毎日関わる仕事では誰でも疲れが出ます。HSPと共感疲労の関係は「HSPと共感疲労の関係」の記事で扱っています。",
  },
  {
    q: "引きずった気持ちを誰かに話したいけれど、守秘義務があります。どうすればいいですか？",
    a: "職場のケース検討やスーパービジョンは、守秘義務を守りながら支援者が気持ちを話せる場です。職場の外で話すときは、名前や地域、細かな経緯を伏せ、個人が特定されない形にしてください。話す内容は、利用者の情報より、自分が何を感じたかを中心にすると扱いやすくなります。",
  },
];

export default function HelperEmpathyFatigue() {
  return (
    <ArticleLayout
      title="共感しすぎて疲れる支援職へ｜相手の気持ちを引きずる理由と、共感をやめずに消耗を減らす方法"
      description="利用者のつらさを受け止めるほど、自分まで苦しくなる。共感しないようにすると冷たくなる気がする——そんな支援職に向けて、共感と『引きずる』ことの違いを研究から整理し、面談中・直後・帰宅後にできる工夫を紹介します。"
      url="https://www.ishizue-counseling.jp/articles/helper-empathy-overload"
      date="2026-05-03"
      tags={["compassion", "burnout", "boundary"]}
      faq={FAQ_ITEMS}
    >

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

      <p>支援の仕事をしていると、こんなことはありませんか。</p>
      <div className="card space-y-2">
        <p>「面談が終わっても、利用者さんのつらさが自分の中に残っている」</p>
        <p>「相手の気持ちを受け止めようとするほど、自分まで苦しくなる」</p>
        <p>「共感しすぎないようにしたら、冷たい支援者になってしまう気がする」</p>
        <p>「次の利用者さんに会う前に、気持ちを切り替えられない」</p>
      </div>
      <p>相手の気持ちに気づけることは、支援の大切な力です。この記事では、その力を手放さずに、自分まで抱え込まないための考え方と工夫を、面談の流れに沿って整理します。</p>
      <p className="text-sm text-stone-600 leading-relaxed">消耗が長く続いている状態の全体像やサインは、<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは</Link>で扱っています。</p>

      <h2>「共感すること」と「引きずること」は同じではない</h2>
      <p>相手のつらさに触れたときの心の動きには、いくつかの種類があります。どれかが良い・悪いというものではなく、誰にでも起こる動きです。</p>
      <ul className="space-y-2">
        <li><strong>情動伝染</strong>：相手の表情や声につられるように、気持ちが自分にも移ってくること。</li>
        <li><strong>共感</strong>：相手の気持ちを理解する面と、相手と同じような気持ちを自分の中でも感じる面があります。この記事で扱うのは、主に後者の気持ちの面です。情動伝染との違いは、相手の気持ちと自分の気持ちを区別できているかどうかにあります。</li>
        <li><strong>共感的苦痛</strong>：相手の苦しみに触れて、自分自身が苦しくなること。苦しさから離れたくなる気持ちも伴いやすい。</li>
        <li><strong>コンパッション</strong>：相手の苦しみを気にかけ、その人が少しでも楽になることを願う気持ち。相手と同じ感情を共有するのとは別の体験とされる。</li>
      </ul>
      <p>共感・共感的苦痛・コンパッションの区別は、Klimeckiらの研究で使われているものです（参考文献）。「共感しすぎて疲れる」と感じるときには、共感的苦痛が関係していることがあります。共感をやめることと、苦しさを抱え込まないことは、別の話です。</p>

      <h2>研究でわかっていること、わかっていないこと</h2>
      <p className="text-xs text-stone-500">【研究で示されていること】</p>
      <p>Klimeckiら（2014）は、成人女性を対象に、短期間の心のトレーニングの前後で、苦しんでいる人の映像を見たときの気持ちと脳の働きを調べました。共感を深めるトレーニングのあとでは、映像を見たときの否定的な気持ちが強くなりました。続けて、相手を思いやるコンパッションのトレーニングをすると、否定的な気持ちは元の程度に戻り、肯定的な気持ちが増えました。</p>
      <p>ただし、対象は女性のみで、トレーニングを受けた人は25人です。実験室で映像を見る課題で調べたもので、支援職の実際の面談で同じことが起きるかは確かめられていません。この研究から言えるのは、共感とコンパッションは区別して考えられる、ということまでです。コンパッションを意識すれば疲れなくなる、とは言えません。</p>

      <h2>支援の場面で起きていること</h2>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>支援の現場では、「相手の気持ちをしっかり受け止めなければ」という責任感が強い人ほど、相手のつらさを自分の中にそのまま運び込みやすいと感じています。相手の話を聞きながら「自分が何とかしなければ」と考え続けると、相手の苦しさと自分の無力感が重なり、面談が終わったあとも重さが残ります。</p>
      <p>以下で紹介するのは、共感をやめるのではなく、注意の向け先を「相手と同じ苦しさを感じること」から「この人のために今できること」へ少し移すための工夫です。研究で効果が確かめられた方法ではなく、筆者の実践上の提案です。合うものを選んで試してください。</p>

      <h2>場面ごとにできること</h2>
      <h3>■ 面談中：巻き込まれそうなとき</h3>
      <p>胸が詰まる、息が浅くなる、肩に力が入るといった自分の体の変化に気づいたら、それを合図にします。ゆっくり息を吐く、座り直すなど、相手に気づかれない小さな動作で一呼吸おくのも選択肢の一つです。</p>
      <p>そのうえで、心の中で三つを整理してみてください。「相手は今、何を感じているか」「自分は今、何を感じているか」「自分の役割として、この時間にできることは何か」。相手の気持ちを切り捨てるのではなく、それぞれを置き場所に戻す、つまり相手の気持ちは相手のもの、自分の気持ちは自分のものとして分けて見る作業です。相手を気にかける気持ちは、そのまま持っていてかまいません。</p>
      <p>面談の最初に終わりの時間を伝え、その時間を守ることも助けになります。時間の枠は、自分を守るだけでなく、相手にとっての安心にもつながります。</p>
      <h3>■ 面談直後</h3>
      <p>次の予定に移る前に、1分でも区切りの時間を取ります。席を立つ、手を洗う、水を飲むなど、何でもかまいません。重い面談が続く日は、間隔の取り方や順番を上司と相談してください。一人の工夫だけで組み立てる必要はありません。</p>
      <h3>■ 記録や次の業務に移るとき</h3>
      <p>記録は、事実と支援の内容に絞ります。自分の気持ちの整理は、記録とは別の場所で行います。メモに残すなら「自分が感じたこと」「次にすること」を一言ずつにし、利用者の氏名など個人が特定できる情報は書かないでください。業務に関わるメモは、職場で決められた記録の方法・保管場所・情報管理のルールに従い、個人のスマートフォンや私物の手帳など、職場の管理外に利用者の情報を残さないようにします。</p>
      <h3>■ 帰宅後</h3>
      <p>帰宅後に思い出したときは、「明日の自分に申し送ること」を1行だけ書いて閉じる方法もあります。それでも頭から離れない日が続くときは、<Link to="/articles/helper-client-stuck-in-head" className={LINK}>利用者の話が頭から離れない</Link>を参考にしてください。</p>

      <h2>工夫だけでは足りないとき</h2>
      <p>担当するケースが多すぎる、重いケースが一人に集中している、振り返る時間がない——こうした負担は、個人の工夫では解決できません。ケース検討の場をつくる、スーパービジョンを受ける、担当の数や組み合わせを調整してもらうなど、職場の運用として求めてよいことです。</p>
      <p>スーパービジョンの使い方は<Link to="/articles/helper-supervision-compassion-fatigue" className={LINK}>スーパービジョンは意味ある？</Link>で紹介しています。今の消耗の程度を確かめたいときは<Link to="/articles/helper-empathy-check" className={LINK}>共感疲労チェック</Link>も使えます。</p>

      <h2>相談を考える目安</h2>
      <p>次のような状態が続くときは、工夫で乗り切ろうとせず、医療機関に相談してください。状態が続いている場合だけでなく、仕事や日常生活に支障が出ているときは、期間にかかわらず相談してかまいません。</p>
      <ul className="space-y-2">
        <li>眠れない、食べられない日が続く</li>
        <li>何を見ても気持ちが動かない、または涙が止まらない</li>
        <li>仕事に行くのがつらく、生活に支障が出ている</li>
      </ul>
      <p>バーンアウトかうつかで迷うときは<Link to="/articles/helper-burnout-vs-depression" className={LINK}>バーンアウトとうつの違い</Link>、受診先に迷うときは<Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき？</Link>を参考にしてください。</p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">HSPについては<Link to="/articles/hsp-compassion-fatigue" className={LINK}>HSPと共感疲労の関係</Link>で扱っています。</p>

      <h2>まとめ</h2>
      <p>共感しすぎて疲れるのは、共感する力が強すぎるからではありません。相手のつらさに触れたとき、それを自分の苦しさとして抱え込んでしまうことがあるからです。相手の気持ち、自分の気持ち、自分の役割を分けて見ることで、共感を手放さずに支援を続ける余地が生まれます。それでも重さが続くなら、それは一人で抱えるものではなく、職場で分け合ってよい負担です。</p>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「共感しすぎる消耗」を整理したい方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("抱え込んでいる重さを、外から一緒に整理する時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "支援の中で抱えている重さを、一緒に整理する時間です。眠れない・食べられない状態が続くときや、消えたい気持ちがあるときは、医療機関への相談を優先してください。",
            "心身の不調が続くときは、かかりつけ医や心療内科・精神科に相談してください。"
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

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの電話相談・相談先</p>
        <p className="mb-1">命の危険が差し迫っているときは、119番（または110番）に連絡してください。以下の電話相談は、気持ちを聞いてもらう窓口です。</p>
        <ul className="space-y-0.5 leading-relaxed">
          <li>・<strong>よりそいホットライン</strong>：0120-279-338（24時間・無料。IP電話からは050-3655-0279）</li>
          <li>・<strong>#いのちSOS</strong>：0120-061-338（無料。当面9:00〜23:00、受付は22:30まで）</li>
          <li>・<strong>いのちの電話</strong>：0570-783-556（10時〜22時・通話料がかかります）</li>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </ul>
      </div>

      <ArticleFooterLinks type="concept" exclude={["/articles/helper-empathy-overload"]} />

      <p className="text-xs text-stone-500 leading-relaxed mt-6">参考文献：Klimecki, O. M., Leiberg, S., Ricard, M., & Singer, T. (2014). Differential pattern of functional brain plasticity after compassion and empathy training. Social Cognitive and Affective Neuroscience, 9(6), 873-879. ／ Klimecki, O. M., & Singer, T. (2015). Compassion. In A. W. Toga (Ed.), Brain Mapping: An Encyclopedic Reference (Vol. 3, pp. 195-199). Academic Press.</p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ(公認心理師・松本 龍児)が執筆しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

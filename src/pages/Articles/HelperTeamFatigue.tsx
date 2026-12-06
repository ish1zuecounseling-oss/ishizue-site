import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "連携が苦手なのは、支援職に向いていないからですか？",
    a: "そうとは限りません。連携のしやすさは、役割の決まり方や情報の流れといった職場の仕組みにも左右されます。苦手なのが「どの仕事の、どんな場面か」を具体的にすると、自分で工夫できることと職場で見直すことを分けられます。",
  },
  {
    q: "会議で意見を言えなくなりました。どうすればいいですか？",
    a: "無理に発言を増やさなくてかまいません。会議の前に考えを誰かに伝えておく、会議のあとに文書で補足する、といった方法もあります。きっかけを振り返ると、会議の進め方の問題か、特定の相手との関係の問題かが見えることがあります。",
  },
  {
    q: "職場の人間関係のストレスとは、どう違いますか？",
    a: "この記事は、会議・申し送り・調整といった連携の仕事の負荷と、そこから生まれる孤立感に絞っています。上司との関係など人間関係全般は「支援職が抱える職場の人間関係ストレスとは」で扱っています。",
  },
  {
    q: "チームの中に相談できる人がいません。誰に相談すればいいですか？",
    a: "職場の中では、直属の上司以外の管理者、産業医や保健師、相談窓口があればそこも選択肢です。職場の外では、外部のスーパービジョンや同じ職種の勉強会、カウンセリングがあります。心身の不調が続くときは医療機関に相談してください。",
  },
];

export default function HelperTeamFatigue() {
  return (
    <ArticleLayout
      title="チーム連携疲れ・孤立感とは｜支援職がチームの中で孤独を感じる理由と、職場で見直せること"
      description="申し送りでは話しているのに、困りごとは言えない。会議や調整のあとに記録が残る——支援職がチームの中で疲れ、孤独を感じる背景を、連携の仕事の見えにくい負荷から整理します。職場で見直せることと、自分でできることも紹介します。"
      url="https://www.ishizue-counseling.jp/articles/helper-team-fatigue"
      date="2026-03-29"
      tags={["burnout", "boundary"]}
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

      <p>支援の現場で、こんなことはありませんか。</p>
      <div className="card space-y-2">
        <p>「申し送りでは毎日話しているのに、自分の困りごとは言えないまま帰る」</p>
        <p>「会議や調整が終わったあと、記録と連絡だけが自分の手元に残る」</p>
        <p>「意見を流されることが続いて、会議で黙るようになった」</p>
      </div>
      <p>チームの中にいるのに疲れて、孤独を感じる。これは協調性や性格の問題とは限りません。連携の仕事には見えにくい負荷があり、それが特定の人に偏りやすいからです。</p>
      <p>この記事では、その負荷と孤立感を整理し、職場で見直せることと自分でできることを紹介します。連携をやめようという話ではありません。</p>
      <p>ここでは、会議や申し送り、調整などの連携業務に伴って生じる疲れを「チーム連携疲れ」と表現します。特定の診断名や専門的な判定基準を指すものではありません。</p>
      <p className="text-sm text-stone-600 leading-relaxed">上司や同僚との関係など、職場の人間関係全般のストレスは<Link to="/articles/helper-workplace-stress" className={LINK}>支援職が抱える職場の人間関係ストレスとは</Link>で扱っています。</p>

      <h2>「連携の仕事」には見えにくい負荷がある</h2>
      <p>支援職の仕事は、利用者への直接の支援だけではありません。会議、申し送り、記録、関係機関との調整、確認の電話やメールの往復。担当の決まっていない隙間を、誰かが埋めていることもあります。</p>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>こうした仕事は支援の質を支える大切な仕事ですが、件数や時間として数えられにくく、「やって当たり前」と見なされやすいと筆者は考えています。疲れの理由を説明しにくいのはこのためです。</p>
      <p className="text-xs text-stone-500">【研究で示されていること】</p>
      <p>Rogelbergら（2006）は、会議の回数や時間だけでなく、会議が有効だと感じられるかどうかが、仕事への満足感などと関連していたと報告しています。</p>

      <h2>チームの中で孤立感が生まれるとき</h2>
      <p>人に囲まれていても、孤立感は生まれます。</p>
      <ul className="space-y-2">
        <li><strong>情報が届かない</strong>：方針の変更を自分だけ後から知る。伝えたことへの反応が返ってこない。</li>
        <li><strong>相談先が分からない</strong>：誰に確認すればよいか決まっていない。主任は忙しそうで声をかけにくい。</li>
        <li><strong>職種ごとに判断の基準が違う</strong>：看護師は安全を、相談員は本人の希望を優先したい。どちらにも理由があり、話し合うたびにすり減る。</li>
        <li><strong>合わせ続けて意見を言わなくなる</strong>：場をまとめるために考えを引っ込めるうち、自分の意見が分からなくなる。</li>
      </ul>
      <p className="text-xs text-stone-500">【公的な整理】</p>
      <p>国の孤独・孤立対策の重点計画では、「孤独」はひとりぼっちと感じる主観的な状態、「孤立」は社会とのつながりや助けがない、または少ない客観的な状態と整理されています。</p>
      <p>職場に限った整理ではありませんが、手がかりになります。「わかってもらえない」つらさ（孤独）と、情報や相談先が実際に欠けている状態（孤立）を分けると、手の入れどころが見えます。</p>
      <p className="text-xs text-stone-500">【研究で示されていること】</p>
      <p>Ozcelik & Barsade（2018）は米国の2組織の調査で、職場で孤独を感じている人は同僚から話しかけにくいと受け止められやすく、上司による業務の評価も低い傾向があったと報告しています。因果は確定できないと著者も述べていますが、職場の孤独感が周囲との関わりと結びついていることを示しています。</p>

      <h2>個人の性格の問題にしないために：負荷が偏る仕組み</h2>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <h3>■ 役割があいまいだと「気づいた人がやる」</h3>
      <p>誰の仕事か決まっていない作業は、気づいた人が引き受けがちです。一度引き受けると「あの人がやってくれる」が前提になり、次も同じ人に回ります。気づきやすく断りにくい人ほど、多く抱えることになります。</p>
      <h3>■ 発言しにくいチームでは、困りごとが表に出ない</h3>
      <p>Edmondson（1999）は、チームの中で対人関係のリスクをとっても安全だという共有された感覚を「心理的安全性」と呼びました。製造企業のチームの調査で、心理的安全性が高いチームほど、助けを求める・失敗について話すといった学習の行動が多いことを示しています。</p>
      <p>心の健康への影響を調べた研究ではありません。ただ、困りごとを言いにくいチームでは、負担が見えないまま特定の人に積み重なりやすいと筆者は考えています。</p>
      <h3>■ 言っても変わらない経験が重なる</h3>
      <p>意見を出しても流され、相談しても変わらない。それが続くと、人は発言を控えるようになります。黙っている人の前には、何度も言ってきた経緯があるのかもしれません。</p>

      <h2>自分の状況を整理する問い</h2>
      <p>判定のためではなく、状況を言葉にするための問いです。書き出してみてください。</p>
      <ul className="space-y-2">
        <li>毎週、どんな連携の仕事を担っていますか（会議、申し送り、記録、調整、確認など）</li>
        <li>それらは誰の役割として決まっていますか。決まっていないまま自分がやっているものはありますか</li>
        <li>困ったとき、職場で確認できる相手はいますか</li>
        <li>意見を言わなくなったとしたら、きっかけになった出来事はありましたか</li>
      </ul>

      <h2>職場で見直せること</h2>
      <p>負荷が仕組みから生まれているなら、仕組みの側で見直せます。</p>
      <ul className="space-y-2">
        <li><strong>役割分担をはっきりさせる</strong>：担当のない作業を洗い出し、誰が担うか決める</li>
        <li><strong>会議の目的・時間・決まったことを共有する</strong>：終わりに決定事項と担当を確認する</li>
        <li><strong>申し送りの形式をそろえる</strong>：伝える項目を決め、聞き返しを減らす</li>
        <li><strong>相談・確認の窓口を決める</strong>：誰に聞けばよいか分かるようにする</li>
        <li><strong>スーパービジョンや事例検討の場をつくる</strong>：判断を一人で抱えない時間をつくる</li>
      </ul>
      <p>上司に伝えるときは、感じているつらさだけでなく、事実・頻度・実際の負担も一緒に伝えると、状況を共有しやすくなります。たとえば、次のような伝え方です。</p>
      <div className="card">
        <p>「先月、ケース会議後の記録と関係機関への連絡を、10件中8件私が担当しました。1件あたり30分ほどかかり、利用者さんと話す時間が削られています。担当の決め方を相談させてください。」</p>
      </div>
      <p>伝えてもすぐには変わらない職場もあります。人手不足などの事情もあります。伝えた内容や日時をメモしておくと、その後の経過を振り返ったり、別の相談先に状況を説明したりする材料になります。管理する側の負担については<Link to="/articles/helper-manager-fatigue" className={LINK}>支援職の管理職がしんどい理由</Link>で扱っています。</p>

      <h2>自分でできること</h2>
      <h3>■ 連携の仕事を記録する</h3>
      <p>1〜2週間、「何をしたか」「誰が決めた仕事か（誰も決めていないか）」「何分かかったか」を書き留めてみてください。見えにくい負荷が数字になり、伝える材料にもなります。利用者の氏名など、個人が特定できる情報は書かないでください。</p>
      <h3>■ 確認できる相手を一人決める</h3>
      <p>何でも話せる人でなくてかまいません。「この件は誰の担当か」「この判断で合っているか」を確認できる相手を一人決めておくと、一人で抱える場面が減ります。声のかけ方は<Link to="/articles/helper-team-communication" className={LINK}>職場の人間関係で疲れるときの対処法</Link>で紹介しています。</p>
      <h3>■ 抱えすぎている仕事を切り分ける</h3>
      <p>書き出した仕事を、自分の役割として決まっているものと、気づいたから引き受けているものに分けます。後者は手放す候補です。考え方は<Link to="/articles/helper-stop-self-sacrifice" className={LINK}>支援職の自己犠牲をやめたいと感じたとき</Link>にまとめています。</p>
      <h3>■ 職場の外で相談する</h3>
      <p>職場で話しにくいことは、外部のスーパービジョンや同じ職種の勉強会で整理できることがあります。<Link to="/articles/helper-supervision-compassion-fatigue" className={LINK}>スーパービジョンは意味ある？</Link>も参考にしてください。</p>

      <h2>相談を考える目安</h2>
      <p>次のようなときは、職場の工夫だけで乗り切ろうとせず、医療機関に相談してください。</p>
      <ul className="space-y-2">
        <li>眠れない、食べられない日が続く</li>
        <li>強い孤立感や、消えたい気持ちが続く</li>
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

      <h2>まとめ</h2>
      <p>チームの中での疲れや孤独は、連携に向かない証拠ではありません。連携の仕事は支援を支える一方で、数えられにくく、気づいた人に集まりやすいものです。自分が何をどれだけ担っているかを言葉にし、職場で共有できる形にすることが出発点になります。</p>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「チームの中での疲れを整理したい」方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("一人で抱えている負荷を、外から一緒に整理する時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "連携の仕事で何を担い、どこで孤立を感じているのかを、一緒に整理する時間です。眠れない・食べられない状態が続くときや、消えたい気持ちがあるときは、医療機関への相談を優先してください。",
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

      <ArticleFooterLinks type="concept" exclude={["/articles/helper-team-fatigue"]} />

      <p className="text-xs text-stone-500 leading-relaxed mt-6">参考文献：Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350-383. ／ Ozcelik, H., & Barsade, S. G. (2018). No employee an island: Workplace loneliness and job performance. Academy of Management Journal, 61(6), 2343-2366. ／ Rogelberg, S. G., Leach, D. J., Warr, P. B., & Burnfield, J. L. (2006). "Not another meeting!" Are meeting time demands related to employee well-being? Journal of Applied Psychology, 91(1), 83-96. ／ 孤独・孤立対策推進本部「孤独・孤立対策に関する施策の推進を図るための重点計画」（令和6年6月11日、令和7年5月27日一部改定）</p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ(公認心理師・松本 龍児)が執筆しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

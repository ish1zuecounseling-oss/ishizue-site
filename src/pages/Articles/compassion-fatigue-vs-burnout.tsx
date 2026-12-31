import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"

const FAQ_ITEMS = [
  {
    q: "共感疲労とバーンアウトの、いちばん大きな違いは何ですか？",
    a: "重点の置き方です。共感疲労は、人の苦痛やトラウマに関わる援助の負担に重点を置いて使われることがあり、バーンアウトは、長く続く仕事のストレスに重点があります。ただし、バーンアウトを共感疲労の一部とする使い方もあり、はっきり分けられないこともあります。",
  },
  {
    q: "共感疲労が進むと、バーンアウトになりますか？",
    a: "共感疲労全体について、決まった順番で進むとは確認されていません。関係する研究は、本文の「両方あると感じるとき」で紹介しています。順番よりも、今の負担を減らすことを考えてください。",
  },
  {
    q: "どちらか分からないままでも、相談してよいですか？",
    a: "相談してかまいません。「何がつらいか」「いつからか」「生活や仕事で困っていること」を伝えられれば十分です。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function CompassionFatigueVsBurnout() {
  return (
    <ArticleLayout
      title="共感疲労とバーンアウトの違いとは？｜重なりと、今の状態の整理のしかた【支援職向け】"
      description="共感疲労とバーンアウトの違いと重なりを、研究をもとに整理します。「どちらか分からない」ときに、今の負担を振り返る4つの問いと、職場や医療機関に相談する目安も紹介します。"
      url="https://www.ishizue-counseling.jp/articles/compassion-fatigue-vs-burnout"
      date="2026-05-17"
      tags={["compassion", "burnout"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        共感疲労とバーンアウトは、重点の置き方が違う言葉です。重なることもあり、どちらか一つに決めなくてかまいません。
      </p>
      <p>
        利用者のつらい話が、家に帰っても頭に残る。仕事に向かう気力も出ない。「これは共感疲労なのか、バーンアウトなのか」と迷う方もいると思います。
      </p>
      <p>
        この記事では、二つの言葉の意味と、今の様子を振り返る手がかりを整理します。診断や判定のためのものではありません。
      </p>
      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※「消えてしまいたい」気持ちがあるときは、先に<a href="#tsurasa" className={LINK}>「つらさが強いとき」</a>をお読みください。
      </p>

      <h2>先に短い答え</h2>
      <ul>
        <li><strong>共感疲労</strong>は、人の苦痛やトラウマに関わる援助の負担に重点を置いて使われることがある言葉です。</li>
        <li><strong>バーンアウト</strong>は、うまく対処しきれないまま長く続く、仕事のストレスに重点を置いた言葉です。</li>
      </ul>
      <p>
        二つは、きれいに分かれるものではありません。両方に当てはまると感じることもあります。
      </p>
      <p>
        名前を決めることより、「何が負担になっているか」「何を減らせそうか」を考えるほうが、次の一歩につながりやすいと筆者は考えています。
      </p>

      <h2>言葉の意味は、研究者によって違います</h2>

      <h3>共感疲労</h3>
      <p>
        共感疲労には、一つに決まった定義がありません。
      </p>
      <p>
        たとえば、支援者の仕事の状態を振り返る質問紙「ProQOL」の手引きでは、共感疲労を、バーンアウトと「二次的外傷性ストレス」の二つからなるものとしています。二次的外傷性ストレスとは、トラウマとなる出来事を経験した人の話や体験に、仕事を通じて間接的に触れることに関連するストレス反応です。怖さや眠りにくさ、場面が頭に浮かぶこと、避けたくなることなどがあります。
      </p>
      <p>
        一方で、看護師の共感疲労について、日本語と英語の文献をまとめて検討した日本の研究では、共感疲労とバーンアウトを別のものとして整理しています。
      </p>
      <p>
        つまり、バーンアウトを「共感疲労の一部」とする使い方と、「別のもの」とする使い方の両方があります。医療分野の文献をまとめたレビューには、共感疲労という言葉そのものを見直すべきだとするものもあります。
      </p>
      <p>
        共感疲労の全体像は、<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは</Link>で説明しています。
      </p>

      <h3>バーンアウト</h3>
      <p>
        世界保健機関（WHO）は、バーンアウトを、うまく対処されないまま続いた職場のストレスによるものとし、次の三つの面を挙げています。
      </p>
      <ul>
        <li>気力や体力が尽きたように感じる</li>
        <li>仕事から気持ちが離れる、仕事に否定的になる</li>
        <li>仕事をうまくやれていないと感じる</li>
      </ul>
      <p>
        WHOは、バーンアウトを病気とは分類していません。仕事との関わりで使う言葉としています。
      </p>

      <h3>重なりについて、研究で言われていること</h3>
      <p>
        トラウマとなる出来事に、仕事を通じて間接的に触れる人を対象にした41の研究をまとめた分析では、バーンアウトと二次的外傷性ストレスに、強い関連がありました。片方の得点が高い人は、もう片方も高い傾向があったということです。
      </p>
      <p>
        ただし、関連が強いことは、二つが同じものだという意味ではありません。どちらかが、もう一方の原因だと示すものでもありません。
      </p>

      <h2>今の様子から考える</h2>
      <p>
        次の問いは、「共感疲労か、バーンアウトか」を判定するものではありません。何が負担になっているかを、言葉にするための手がかりです。答えられるものだけでかまいません。
      </p>
      <p>
        つらい場面を、くわしく思い出す必要はありません。苦しくなったら、ここは読み飛ばしてください。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">どんな場面で、つらさが強くなりますか</p>
        <p className="text-sm text-stone-600 leading-[1.9]">特定の利用者や出来事のあとでしょうか。業務が重なった日や、仕事全体に対してでしょうか。両方のこともあります。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">仕事のあと、何が頭に残りますか</p>
        <p className="text-sm text-stone-600 leading-[1.9]">聞いた話や、見た場面でしょうか。終わらなかった仕事や、職場でのやりとりでしょうか。何も考えられないほど疲れている、ということもあります。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">仕事の量や体制は、どうなっていますか</p>
        <p className="text-sm text-stone-600 leading-[1.9]">人手、担当の数、休憩、夜勤や残業はどうでしょうか。困ったときに相談できる人はいますか。自分の判断で調整できることは、どのくらいありますか。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">休みの日は、どう過ごせていますか</p>
        <p className="text-sm text-stone-600 leading-[1.9]">少し楽になる、あまり変わらない、日によって違う。どれもありえます。「休むと楽になるから、こちら」と決める材料にはしないでください。楽になるときも、負担が続いているなら、仕事の調整を考える理由になります。</p>
      </div>
      <p>
        答えを一つ書いておくと、上司や医療機関に話すときに、そのまま使えます。
      </p>
      <p className="text-stone-600 text-sm leading-relaxed pl-4 border-l-2 border-stone-200">
        例：「つらい場面を担当したあと、2、3日眠りにくくなります。今月は担当が増えて、振り返る時間も取れていません」
      </p>

      <h2>両方あると感じるとき</h2>
      <p>
        「共感疲労が進むと、バーンアウトになる」と説明されることがあります。けれども、<strong>決まった順番で進むとは言えません。</strong>
      </p>
      <p>
        アメリカとポーランドで、支援の仕事をする人を、6か月あけて2回調べた研究があります。この研究では、先にバーンアウトの得点が高かった人ほど、あとで二次的外傷性ストレスの得点も高い傾向がありました。反対の向きは確かめられませんでした。
      </p>
      <p>
        ただし、途中で回答しなくなった人が多く、原因と結果を証明した研究でもありません。調べたのは二次的外傷性ストレスで、共感疲労の全体ではありません。
      </p>
      <p>
        そのため、「今はどの段階か」と考えなくてかまいません。人の苦しみに触れる負担と、仕事の量や体制の負担の、両方を見てみてください。
      </p>

      <h2>負担を減らす手がかり</h2>
      <p>
        二つの言葉に合わせて、対処を分ける必要はありません。減らせそうな負担から、一つ選んでみてください。体調が悪いときは、休むことや相談することを先にしてください。
      </p>

      <h3>人の苦しみに触れる負担</h3>
      <ul>
        <li>つらい場面のあとに、短くてもよいので、一息つく時間や、話す時間をとる</li>
        <li>重い内容のケースが一人に集まっていないか、職場で確かめる</li>
        <li>スーパービジョンや、ケースを振り返る場を使う</li>
      </ul>
      <p>
        話すときは、相手のプライバシーを守り、つらい場面をくわしく話し直さなくてかまいません。
      </p>

      <h3>仕事の量と体制の負担</h3>
      <ul>
        <li>担当の数、夜勤、残業を見直せないか相談する</li>
        <li>「今週、減らせる仕事」「誰かに代われる仕事」を、上司と一緒に決める</li>
        <li>休憩や休みが、実際に取れているかを確かめる</li>
      </ul>
      <p>
        これは、本人の努力だけで解決することではありません。WHOは、多すぎる仕事や人手不足、仕事を自分で調整できないこと、支えの少なさを、働く人の心の健康に関わる職場の問題として挙げ、職場の側の対策をすすめています。
      </p>

      <h3>休むこと</h3>
      <p>
        休む時間を先に決めておくことも、負担を減らす方法の一つです。休んでもつらさが残るときは、「休み方が悪い」と考えず、仕事の調整や受診を考えてください。
      </p>
      <p>
        共感疲労を減らす取り組みについて、13件の介入研究をまとめたレビューでは、検討された方法はいずれも個人に焦点を当てたものでした。ただし、研究の質や規模には限界があり、効果が長く続くかどうかも十分には確かめられていません。一つの方法で楽にならなくても、あなたのやり方が悪いとは限りません。
      </p>
      <p>
        具体的な方法は、<Link to="/articles/compassion-fatigue-coping" className={LINK}>共感疲労の対処法と回復方法</Link>でも紹介しています。
      </p>

      <h2>受診や相談を考える目安</h2>
      <p>
        次のようなときは、共感疲労かバーンアウトかを決めないまま、心療内科・精神科や、かかりつけの医療機関に相談してください。
      </p>
      <ul>
        <li>眠れない、食べられない</li>
        <li>気分の落ち込みや、楽しめない感じが続いている</li>
        <li>何も感じない、空虚な感じが続いている</li>
        <li>つらい場面が何度も浮かび、生活や仕事に支障が出ている</li>
        <li>仕事に行けない、いつもの家事ができない</li>
      </ul>
      <p>
        「受診するほどではないかも」と迷う段階でも、早めに相談してください。職場に産業医や相談窓口がある場合は、そこに話すこともできます。
      </p>
      <p>
        どの科に行くか迷うときは、<Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき？</Link>も参考にしてください。
      </p>

      <h3 id="tsurasa" style={{ scrollMarginTop: 88 }}>つらさが強いとき</h3>
      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">命の危険が差し迫っているとき</p>
        <p className="mb-3"><EmergencyText />近くに頼れる人がいれば、そばにいてもらってください。</p>
        <p className="mb-3">「消えてしまいたい」気持ちがあるときは、心療内科・精神科への受診を優先してください。</p>
        <p className="font-medium text-stone-800 mb-1">つらい気持ちを話したいとき</p>
        <p className="mb-1">以下の電話相談は、気持ちを聞いてもらう窓口です。</p>
        <HotlineList ids={["yorisoi", "inochiFree", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
        </HotlineList>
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

      <h2>合わせて読む</h2>
      <ul>
        <li><Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは（症状・原因・相談先の全体像）</Link></li>
        <li><Link to="/articles/empathy-fatigue-vs-secondary-trauma" className={LINK}>二次受傷とは（つらい体験に触れたあとの反応）</Link></li>
        <li><Link to="/articles/helper-burnout-pillar" className={LINK}>支援職のバーンアウト（回復のために知っておきたいこと）</Link></li>
        <li>今の状態を振り返りたいとき：<Link to="/articles/helper-empathy-check" className={LINK}>共感疲労チェック</Link>／<Link to="/articles/helper-burnout-check" className={LINK}>バーンアウトチェック</Link>（どちらも診断ではありません）</li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献：<br />
        Cieslak R, Shoji K, Douglas A, Melville E, Luszczynska A, Benight CC（2014）A meta-analysis of the relationship between job burnout and secondary traumatic stress among workers with indirect exposure to trauma. Psychological Services, 11(1), 75-86. <br />
        Cocker F, Joss N（2016）Compassion fatigue among healthcare, emergency and community service workers: A systematic review. International Journal of Environmental Research and Public Health, 13(6), 618. <br />
        Nukui Y, Yamada S, Mizuta M, Miyai N（2023）看護師における共感疲労の概念分析. 日本看護科学会誌, 43, 919-929. <br />
        Shoji K, Lesnierowska M, Smoktunowicz E, Bock J, Luszczynska A, Benight CC, Cieslak R（2015）What comes first, job burnout or secondary traumatic stress? Findings from two longitudinal studies from the U.S. and Poland. PLoS ONE, 10(8), e0136730. <br />
        Sinclair S, Raffin-Bouchal S, Venturato L, Mijovic-Kondejewski J, Smith-MacDonald L（2017）Compassion fatigue: A meta-narrative review of the healthcare literature. International Journal of Nursing Studies, 69, 9-24. <br />
        Stamm BH（2010）The Concise ProQOL Manual, 2nd ed. <br />
        World Health Organization. Burn-out an "occupational phenomenon": International Classification of Diseases. <br />
        World Health Organization. Mental health at work（ファクトシート）.
      </p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は、支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）と、公的資料・研究をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

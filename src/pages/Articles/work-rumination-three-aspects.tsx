import { SafetyContact } from "../../components/SafetyContact"
import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { LineCtaFatigue } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "休日に仕事のことを考えてしまう自分は、ストレスに弱いのでしょうか?",
    a: "そうとは限りません。仕事について考えること自体は自然なことで、その中身もさまざまです。考えたあとに気持ちが重くなるだけの状態が長く続く場合は、休み方や抱え方を見直すきっかけにしてみてください。",
  },
  {
    q: "問題解決的に考えているなら、休日に考えても大丈夫ですか?",
    a: "一概には言えません。研究でも、問題解決的思索と疲労・抑うつとの関連ははっきりしていません。前向きな思考でも、休む時間を圧迫していないかを合わせて見ておくとよいでしょう。",
  },
  {
    q: "この尺度で自分の状態を測ってもよいですか?",
    a: "この記事ではお勧めしていません。個人の状態を判定したり、職場でスクリーニングに使ったりするために必要な検証は、まだ十分ではありません。点数の解釈や区切りの点数についても同様です。気になる状態があるときは、続くのを待たずに、医療機関や専門家に相談してください。",
  },
]

const linkClass = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function WorkRuminationThreeAspects() {
  return (
    <ArticleLayout
      title="休日も仕事が頭から離れないのは悪いこと？｜仕事関連反芻の3つの側面【公認心理師】"
      description="休日も仕事のことを考えてしまうのは、悪いことなのでしょうか。日本の働く人を対象にした仕事関連反芻尺度（WRRQ）の研究をもとに、情動的反芻・問題解決的思索・心理的切り離しの3つの側面と、研究からわかること・わからないことを公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/work-rumination-three-aspects"
      date="2026-12-19"
      tags={["recovery", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        仕事について考える時間は、すべてが同じ性質のものではありません。考えるのをやめることより、考え方の中身を少し細かく見てみることから始められます。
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

      <p>
        休みの日に、ふと担当している人の顔が浮かぶ。来週の面談の進め方を考えている。夕食の途中で、あの一言は言い過ぎだったかと思い返す。
      </p>

      <p>
        「休日まで仕事のことを考えてしまうのは、よくないことだ」と感じている人は少なくないかもしれません。ただ、仕事について考えている時間は、すべてが同じ性質のものではありません。
      </p>

      <p>
        この記事では、2026年に発表された日本語版「仕事関連反芻尺度（WRRQ）」の研究をもとに、仕事について考える時間を3つの側面から整理します。目的は「考えるのをやめましょう」と言うことではなく、自分の考え方の中身を少し細かく見られるようにすることです。
      </p>

      <h2>仕事について考えることは、すべて悪いのか</h2>

      <p>
        仕事が終わったあとも仕事のことを考える状態は、研究では「仕事関連反芻（work-related rumination）」と呼ばれています。
      </p>

      <p>
        「反芻」という言葉には、同じことを繰り返し思い悩む、という否定的な響きがあります。しかし、この分野の研究では、仕事後の思考をひとまとめにせず、性質の違う側面に分けて扱ってきました。
      </p>

      <p>
        たとえば、明日の段取りを落ち着いて考えることと、うまくいかなかった場面を何度も思い返して胸が苦しくなることは、どちらも「仕事のことを考えている」状態です。けれども、その体験はかなり違います。
      </p>

      <p>
        ですから、まず手放してよいのは「仕事について考えること自体が悪い」という決めつけです。
      </p>

      <h2>仕事関連反芻の3つの側面</h2>

      <p>
        WRRQは、Cropleyらが開発した15項目の質問紙です（Cropley et al., 2012）。次の3つの側面を、それぞれ5項目で尋ねます。
      </p>

      <h3>1. 情動的反芻（affective rumination）</h3>
      <p>
        仕事のことを考えると、いらだちや不安、落ち着かなさといった感情が伴う状態です。考えが「止めたいのに止まらない」かたちで続きやすい側面です。
      </p>

      <h3>2. 問題解決的思索（problem-solving pondering）</h3>
      <p>
        仕事上の課題について、どうすればよくなるかを考えている状態です。強い感情を伴うとは限らず、考えること自体に前向きな手応えがある場合もあります。
      </p>

      <h3>3. 心理的切り離し（detachment）</h3>
      <p>
        仕事が終わったあと、気持ちのうえで仕事から距離を置けている状態です。3つのうちこの側面だけは、高いほど「離れられている」ことを示します。
      </p>

      <p>
        ここで大切なのは、3つは<strong>同じ人の中に同時にある程度ずつ存在する側面</strong>だということです。「あなたは情動的反芻タイプ」というように、人を分類するためのものではありません。この記事でも、3つを診断分類のように扱うことはしません。
      </p>

      <h2>情動的反芻と問題解決的思索の違い</h2>

      <p>
        以下は説明のための<strong>架空の例</strong>です。尺度の質問項目ではありません。
      </p>

      <p>
        ある相談員が、日曜の午後に利用者との面談を思い出しています。
      </p>

      <ul>
        <li>「あのとき、なぜもっと上手に返せなかったのか」「怒らせてしまったのではないか」と考え、胸がざわつき、ほかのことに集中できなくなる——これは情動的反芻に近い体験です。</li>
        <li>「次回はまず相手の話を最後まで聞いてから提案しよう」「記録の書き方を変えれば共有しやすくなる」と考え、少し見通しが立つ——これは問題解決的思索に近い体験です。</li>
      </ul>

      <p>
        同じ面談についての思考でも、感情の巻き込まれ方と、考えたあとに残るものが違います。
      </p>

      <p>
        ただし、問題解決的思索は「無条件によいもの」ではありません。研究のなかでも、問題解決的思索と疲労や抑うつとの関連ははっきりしない、あるいは一貫しないという結果が出ています（次の節で紹介します）。前向きに考えているつもりでも、その時間が長く続けば、休む時間が削られることもあります。
      </p>

      <h2>日本語版WRRQの研究からわかること</h2>

      <h3>どんな研究か</h3>
      <p>
        労働安全衛生総合研究所（JNIOSH）のKiuchi氏による単著の研究です（Kiuchi, 2026）。日本で働く人を対象に、WRRQを日本語に翻訳し、その性質を3つの研究で確かめました。
      </p>

      <ul>
        <li><strong>研究1</strong>:翻訳の経緯を確認し、就労経験のある日本語母語話者30人（うち28人は調査時点で就業）にウェブ調査で表現のわかりやすさを尋ねました。</li>
        <li><strong>研究2</strong>:ウェブ調査パネルで2回の調査（1回目304人、約1週間後に145人）。</li>
        <li><strong>研究3</strong>:別のウェブ調査パネルで3回の調査を実施しました。各回の回答者は800人、709人、662人で、注意確認などの基準を通過した分析対象者は、それぞれ627人、382人、387人でした。</li>
      </ul>

      <h3>3つの側面に分ける考え方は「比較的」支持された</h3>
      <p>
        3つの側面に分けるモデルは、1つにまとめるモデルや2つに分けるモデルより、データへの当てはまりがよい結果でした。
      </p>

      <p>
        ただし、<strong>当てはまりの絶対的な水準は十分ではありませんでした</strong>。3因子モデルの適合度は次のとおりです。
      </p>

      <div className="card overflow-x-auto my-6">
        <table className="w-full text-sm text-stone-600" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e7e5e4" }}>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top"></th>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">CFI</th>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">TLI</th>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">RMSEA</th>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">SRMR</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">研究2（1回目、304人）</td>
              <td className="py-2 px-2 align-top">.880</td>
              <td className="py-2 px-2 align-top">.855</td>
              <td className="py-2 px-2 align-top">.095</td>
              <td className="py-2 px-2 align-top">.089</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">研究3（1回目、分析対象627人）</td>
              <td className="py-2 px-2 align-top">.845</td>
              <td className="py-2 px-2 align-top">.813</td>
              <td className="py-2 px-2 align-top">.156</td>
              <td className="py-2 px-2 align-top">.089</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        論文は、事前に決めた基準を満たさなかったことを明記し、結果は「比較上のもの」で、想定した構造を確認したものではない、とまとめています。
      </p>

      <h3>信頼性</h3>
      <p>
        各側面の内的一貫性は、研究2でα係数 .745〜.855、ω係数 .773〜.882、研究3でα係数 .823〜.947、ω係数 .867〜.964でした。約1週間の間隔をおいた再検査では、級内相関係数（ICC）が.700〜.816でした。
      </p>

      <h3>疲労・抑うつとの関連</h3>
      <p>
        研究3では、抑うつの尺度（PHQ-9）との相関が、情動的反芻で r = .685、心理的切り離しで r = −.442、問題解決的思索で r = −.041 でした。研究2では、情動的反芻と疲労感の相関が r = .636 でした。
      </p>

      <p>
        研究2では、1回目の情動的反芻が高い人ほど約1週間後の疲労感が高く、問題解決的思索が高い人ほど低いという関連も見られました。ただし、分析方法を変えた確認ではどちらも統計的に有意ではなくなっています。研究3では、のちの抑うつとの関連は一貫しませんでした。
      </p>

      <h3>この研究から言えないこと</h3>
      <p>
        これらは<strong>関連</strong>であって、<strong>原因と結果</strong>ではありません。「情動的反芻が抑うつを引き起こす」とは言えず、論文自身も逆向きの影響がありうることに触れています。
      </p>

      <p>論文が挙げている主な限界は次のとおりです。</p>

      <ul>
        <li>一部の項目で当てはまりの悪さが見られた</li>
        <li>ウェブパネルの参加者で、男性が約7割、50代が最も多いなど、偏りがある</li>
        <li>追跡期間が短い</li>
        <li>研究2の1回目304人から2回目145人への減少は、単純な脱落ではない。1回目の回答者から再調査の対象者（210人）を選んで招待しており、そのうち回答し、注意確認を通過した人が145人だった</li>
        <li>研究3では、1回目の回答者全員を追跡調査に招待した。各回の回答者は800人、709人、662人で、分析対象者が627人、382人、387人と少ないのは、無回答だけでなく、注意確認などの基準による除外も含むためである。論文は、追跡時点で残った人と残らなかった人の違いも限界として挙げている</li>
        <li>すべて自己回答で、同じ方法で測ったことによる偏りが残る</li>
        <li>回答の際に「どの期間について答えるか」が指定されていない</li>
        <li>職種別の分析はなく、医療・福祉・介護などの支援職についての結果は示されていない</li>
      </ul>

      <p>
        また、論文はPHQ-9との関係から探索的に区切りの点数も検討していますが、職場でのスクリーニングに使う前には、別のデータでの評価が必要だとしています。
      </p>

      <p>
        この記事でも、<strong>この尺度を自己診断や職場のスクリーニングに使うことは勧めません</strong>。
      </p>

      <h2>心理的切り離しとは</h2>

      <p>
        心理的切り離しは、「仕事を完全に忘れること」ではありません。
      </p>

      <p>
        休日にふと利用者のことが頭をよぎっても、それだけで切り離しができていないとは言えません。思い浮かんだあとに、また目の前の食事や会話に戻ってこられるか。仕事の考えが、休みの時間の主役になり続けていないか。そのような、気持ちの上での距離感を指す言葉だと理解するとよいでしょう。なお、ここでの食事や会話の例は、尺度の質問項目そのものではなく、日常の場面で理解するための例です。
      </p>

      <p>
        支援職は、人の生活や安全に関わる仕事をしています。気にかかることがあるのは、仕事に誠実に向き合っていることの表れでもあります。
      </p>

      <p>
        また、仕事から離れにくい状態は、個人の責任感や考え方だけで説明できるものではありません。業務量の多さや、職場で相談できる体制・支援の有無など、環境の側の要因も関係し得ます。離れられないことを、自分の性格の問題だけとして抱え込まないことも大切です。
      </p>

      <h2>支援職が自分の考え方を整理する視点</h2>

      <p>
        以下は、研究結果ではなく、臨床の立場からの<strong>整理のための視点</strong>です。採点や判定のためのものではありません。
      </p>

      <ul>
        <li><strong>考えたあとに何が残るか</strong>:見通しが少し立つのか、それとも気持ちが重くなるだけか。</li>
        <li><strong>同じところを回っていないか</strong>:新しい考えが出てくるのか、同じ場面を繰り返し再生しているだけか。</li>
        <li><strong>その考えは、今ここで扱えるものか</strong>:休日にできることがあるのか、職場に戻ってからでないと動かせないことか。</li>
        <li><strong>一人で抱えている内容か</strong>:スーパービジョンやチームで共有できる内容を、自分だけで考え続けていないか。</li>
      </ul>

      <p>
        どれかに当てはまったからといって、問題があるという意味ではありません。自分の思考の性質を、少し距離を置いて眺めるための手がかりです。
      </p>

      <h2>考えを無理に消そうとしなくてよい</h2>

      <p>
        仕事のことが浮かんだときに、「考えてはいけない」と押し込めようとすると、かえって気になってしまうことがあります。
      </p>

      <p>
        大切なのは、考えをゼロにすることではありません。浮かんだ考えに気づき、それが今の自分にとってどんな性質のものかを見て、扱い方を選べることです。課題として扱えるものはメモに残して職場に預け、感情が強く動いているときは、その感情があること自体を認める。そうした小さな選び方の積み重ねが、休みの時間を少しずつ自分の手に戻していきます。
      </p>

      <p>
        仕事のことで苦しい、眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、一人で抱えず、<strong>医療機関に相談してください。</strong>
      </p>
      <SafetyContact />

      <LineCtaFatigue />

      <h2>まとめ</h2>

      <ul>
        <li>仕事について考えることは、それ自体が悪いわけではない。</li>
        <li>仕事後の思考は、情動的反芻・問題解決的思索・心理的切り離しの3つの側面から整理できる。</li>
        <li>日本語版WRRQの研究では、3つに分ける考え方が比較的よく当てはまったが、当てはまりの水準は十分ではなかった。</li>
        <li>情動的反芻は疲労や抑うつと関連していたが、原因とは言えない。問題解決的思索の関連ははっきりしなかった。</li>
        <li>心理的切り離しは、仕事を忘れることではなく、気持ちの上で距離を置けること。</li>
        <li>尺度は自己診断や職場のスクリーニングのためのものではない。</li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        ※この記事は、研究の知見と臨床の経験をもとにした一般的な情報で、特定の人の診断ではありません。<br />
        参考文献:<br />
        Kiuchi, K. (2026). Cross-Cultural Adaptation and Psychometric Evaluation of the Work-Related Rumination Questionnaire in Japanese Workers: A Three-Study Investigation. Occupational Health, 1(4), 58. https://doi.org/10.3390/occuphealth1040058<br />
        Cropley, M., Michalianou, G., Pravettoni, G., &amp; Millward, L. J. (2012). The relation of post-work ruminative thinking with eating behaviour. Stress and Health, 28(1), 23–30. https://doi.org/10.1002/smi.1397
      </p>

      <h2>よくある質問</h2>
      <div className="space-y-3">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <h2>関連する記事</h2>
      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700 mb-2">考え続けてしまうとき</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-rumination" className={linkClass}>仕事のことが頭から離れない｜考え続けてしまう心理の構造と対処法</Link></li>
          <li>・<Link to="/articles/cannot-sleep-thinking-work" className={linkClass}>眠れない・仕事のことが頭から離れない——反芻思考の構造と抜け方</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">休み方と線の引き方</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-cannot-rest-on-days-off" className={linkClass}>支援職は休みの日も休まらない</Link></li>
          <li>・<Link to="/articles/helper-rest-types" className={linkClass}>支援職が知っておきたい「休息に必要な要素」とは</Link></li>
          <li>・<Link to="/articles/helper-boundary" className={linkClass}>支援職の境界線（バウンダリー）とは</Link></li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-[10px] text-stone-500 mb-1">「休みの日も、仕事のことで頭がいっぱい」な方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          考え続けていることの中身を、外から一緒に整理する
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          何を一人で抱えていて、何を職場に預けられるのか。自分では見分けにくいことを、専門家と一緒に整理できます。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="recovery" exclude={["/articles/work-rumination-three-aspects"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は対人援助職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)と、仕事関連反芻に関する心理学的知見をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

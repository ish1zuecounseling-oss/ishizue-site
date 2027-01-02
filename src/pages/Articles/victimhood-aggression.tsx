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
    q: "相手の言い分を聞くと、こちらが悪いと認めたことになりませんか?",
    a: "「つらかった気持ち」を受け止めることと、「相手の解釈や要求をすべて認めること」は別です。「そう感じるほどつらかったのですね」と気持ちを言葉にすることはできますが、事実関係や責任、暴言や過大な要求まで受け入れる必要はありません。気持ちは受け止め、行動には線を引く、という分け方が役に立ちます。",
  },
  {
    q: "利用者さんやご家族からの強い責めに、一人で対応してしまいます",
    a: "一人で受け続ける必要はありません。記録を残し、上司や同僚と共有し、必要なら複数で対応することが、あなたを守り、相手との関係も守ります。2026年10月1日から、労働者を雇用するすべての事業主に、カスタマーハラスメントの防止措置が義務付けられています。職場の方針や相談窓口を確かめてみてください。",
  },
]

export default function VictimhoodAggression() {
  return (
    <ArticleLayout
      title="「自分こそ被害者だ」と責められるとき——被害者意識が攻撃に変わる仕組みと、支援職の受け止め方【公認心理師】"
      description="「こっちは被害者だ」と強く責められて、言い返せずに消耗していませんか。被害者意識が攻撃に変わる仕組みを研究から整理し、気持ちは受け止めても、攻撃は受け入れないための考え方と、一人で抱えないための職場での対応を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/victimhood-aggression"
      date="2026-12-19"
      tags={["boundary", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「傷ついた」という気持ちは本物でも、それが「だから何をしてもいい」に変わると、攻撃になります。気持ちを受け止めることと、攻撃を受け入れることは、分けて考えられます。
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
        「こっちは被害者なんですよ」と、利用者さんのご家族に強い口調で責められる。
        「私ばかり損をしている」と言う同僚が、周りに厳しい言葉を向けている。
        話を聞こうとするほど、いつの間にか自分が「加害者」の役に置かれている——。
      </p>

      <p>
        相手のつらさはわかる。でも、向けられる言葉は痛い。黙っていると、自分がすり減っていく。
      </p>

      <p>
        この記事では、<strong>「被害を受けた」という感覚が、なぜ攻撃に変わることがあるのか</strong>を研究から整理し、
        気持ちは受け止めながら、攻撃は受け入れないための考え方をまとめます。
      </p>

      <h2>「被害者意識」と「被害」は同じではない</h2>

      <p>
        最初に確認しておきたいのは、<strong>実際に被害を受けたことと、被害者として自分を見続ける心の傾向は、別のもの</strong>だということです。
        虐待やハラスメントのように、実際に被害を受けた人がそれを訴えるのは当然のことで、「被害者意識が強い」と片づけてよいものではありません。
      </p>

      <p>
        一方で、心理学では、さまざまな人間関係の中で「自分は被害を受ける側だ」と感じ続ける傾向が研究されています。
        イスラエルの研究者たちは、これを「対人的な被害者意識の傾向(Tendency for Interpersonal Victimhood)」と呼び、
        次の4つの面があると整理しました(Gabay et al., 2020)。
      </p>

      <ul>
        <li><strong>認めてもらいたい気持ち</strong>:自分の被害を、相手や周りにわかってほしいという強い思い</li>
        <li><strong>道徳的な正しさの感覚</strong>:自分は正しく、相手は間違っているという感覚</li>
        <li><strong>相手の痛みへの共感の乏しさ</strong>:自分の傷が大きいぶん、相手のつらさに目が向きにくい</li>
        <li><strong>反すう</strong>:傷ついた出来事を、何度も思い返してしまう</li>
      </ul>

      <p>
        これは診断名ではなく、研究のための考え方です。ただ、知っておくと、相手の言動を「何かを強く求めている状態」として見直す手がかりになります。
      </p>

      <h2>研究からわかること——傷つきが「許される感覚」に変わる</h2>

      <p>
        先ほどの研究では、被害者意識の傾向が強い人ほど、仕返しをしたい気持ちが強いことが示されました。
        曖昧な場面を悪い方向に受け取りやすく、相手の言葉を悪意として解釈しやすいことも報告されています。
        お金を分けるゲームを使った実験では、一部の条件で、傾向が強い人ほど相手の取り分を減らす(仕返しにあたる)傾向も見られました(Gabay et al., 2020)。
      </p>

      <p>
        もう一つ、アメリカで行われた実験があります。
        「人生で不公平な目にあったとき」を思い出して書いた人は、退屈だったときを書いた人に比べて、
        実験の最後に頼まれた任意の追加の作業を引き受ける割合が低くなりました(60%と81%)。
        その背景には、<strong>「自分は損をしたのだから、これくらいは許される」という感覚</strong>(特権意識)がありました(Zitek et al., 2010)。
      </p>

      <p>
        ただし、前者はイスラエルの成人を対象にした複数の調査と実験で、オンラインの質問紙や、架空の場面、お金を分けるゲームを使っています。研究者自身も、対象がイスラエルの人に限られることを限界として挙げています。後者は、アメリカの大学生とオンラインで募った成人を対象にした実験です。どちらも、実際の職場や支援の現場で同じことが起きると直接確かめたものではありません。
        <strong>「被害者意識がある人は攻撃的になる」と言い切れるものではなく、そうなりやすい条件がある、という程度に受け取ってください。</strong>
      </p>

      <h2>支援職が「加害者の役」に置かれやすい理由</h2>

      <p>
        困りごとを抱えた人にとって、制度や組織、そして目の前の支援者は「自分を傷つける側」に見えることがあります。
        一方で支援職は、相手のつらさへの共感を大切にしているぶん、強く責められると「自分が悪かったのかも」と、相手の解釈をそのまま引き受けがちです。
        人は誰でも、自分の見え方が正しいと感じやすいもので(<Link to="/articles/naive-realism-what" className="underline underline-offset-2">ナイーブリアリズム</Link>)、
        相手の見え方と自分の見え方がぶつかると、どちらが正しいかの争いになりやすくなります。
      </p>

      <p>
        こうして、相手の物語の中で「加害者」の役を割り当てられ、その役を断れずに消耗していきます。
      </p>

      <LineCtaCompassion />

      <h2>受け止めることと、受け入れることを分ける</h2>

      <p>
        ここからは、研究というより、臨床の現場で役に立つ考え方です。
        ポイントは、<strong>相手の「気持ち」と「行動」を分けること</strong>です。
      </p>

      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700">受け止められるもの(気持ち)</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・つらかった、悔しかった、わかってもらえなかった、という気持ち</li>
          <li>・「認めてほしい」という思いそのもの</li>
        </ul>
        <p className="font-medium text-stone-700 mt-3">受け入れなくてよいもの(行動・解釈)</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・人格を否定する言葉、怒鳴る、長時間の拘束</li>
          <li>・事実と違う解釈や、こちらにすべての責任があるという決めつけ</li>
          <li>・業務の範囲を超えた要求</li>
        </ul>
      </div>

      <p>
        たとえば、「そう感じるほど、つらい思いをされたのですね」と気持ちを言葉にすることはできます。
        そのうえで、「ただ、大きな声で話されると、お話を続けることが難しくなります」「その点は、私一人では決められないので、確認してお返事します」と、行動や要求には線を引きます。
      </p>

      <p>
        気持ちを受け止めたからといって、相手の説明を事実として確定する必要はありません。何が起きたのか、誰にどのような責任があるのかは、別に確かめていくことができます。
      </p>

      <p>
        認めてもらえないと感じることで、主張がさらに強くなる場合もあります。
        気持ちを受け止めることは、相手に負けることではなく、<strong>感情のぶつけ合いから、具体的な事実や対応を確かめる話し合いに戻す</strong>ための一歩です。
        ただし、受け止めても攻撃が続く場合は、それ以上一人で受け続ける必要はありません。
      </p>

      <h2>一人で抱えない——職場で対応する</h2>

      <div style={{ background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 20px" }}>
        <p style={{ margin: "0 0 10px" }}><strong>身の危険を感じたとき</strong></p>
        <p style={{ margin: 0 }}>
          安全にできる範囲でその場を離れ、人を呼んでください。暴力や事件の危険があるときは<a href="tel:110" className="em-tel">110番（警察）</a>、けがをしているときや救急車が必要なときは<a href="tel:119" className="em-tel">119番（救急）</a>に連絡してください。
        </p>
      </div>

      <p>
        利用者さんやご家族からの強い言動は、個人の対応力の問題ではなく、職場として対応すべきことです。
        2026年10月1日から、労働者を雇用するすべての事業主に、カスタマーハラスメントの防止措置が義務付けられました(厚生労働省)。
        カスタマーハラスメントは、①顧客などの言動で、②社会通念上許される範囲を超え、③働く人の就業環境が害されるもの、とされています。
      </p>

      <p>
        なお、苦情のすべてがカスタマーハラスメントではありません。厚生労働省の指針では、社会通念上許される範囲の苦情は正当な申し入れとされ、言動の内容と、その手段・態様を合わせて判断するとされています。
        障害のある方が、障害を理由とする不当な差別的取扱いをしないよう求めることや、社会的障壁の除去(合理的配慮)を必要とする意思を示すことは、カスタマーハラスメントに当たらないとも明記されています。
        要求の内容と伝え方を分けて確かめることが大切です。
      </p>

      <ul>
        <li><strong>記録を残す</strong>:日時、言われたこと、こちらの対応を、事実として書いておく</li>
        <li><strong>共有する</strong>:上司や同僚に早めに伝え、「自分だけの問題」にしない</li>
        <li><strong>複数で対応する</strong>:次に話すときは同席を頼む、対応する人を決めておく</li>
        <li><strong>職場の方針を確かめる</strong>:相談窓口や、対応の手順があるかを確認する</li>
      </ul>

      <p>
        同僚や上司との関係でも、記録と相談の基本は同じです。我慢し続けて余裕がなくなると、今度は自分が誰かを責めたくなることもあります
        (<Link to="/articles/capacity-over-blame" className="underline underline-offset-2">余裕がないと他責的になる構造</Link>)。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、考え方だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
        </p>
        <SafetyContact />
      </div>

      <h2>相手にラベルを貼らないために</h2>

      <p>
        「あの人は被害者意識が強い人だ」とラベルを貼ると、相手が本当に困っていることや、実際に起きた被害まで見えなくなることがあります。
        「この人は〜な人」と決める代わりに、次の2つに分けて考えてみてください。
      </p>

      <ul>
        <li><strong>今、この人の中で何が起きているか</strong>:何をわかってほしいのか、何に傷ついているのか</li>
        <li><strong>自分はどこまで引き受けるか</strong>:どの気持ちは受け止め、どの行動には線を引くか</li>
      </ul>

      <p>
        相手を変えることはできなくても、自分が引き受ける範囲は決められます。
        境界線の考え方は、<Link to="/articles/boundary-what" className="underline underline-offset-2">境界線(バウンダリー)とは</Link>でも詳しく整理しています。
      </p>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        ※この記事は、研究の知見と臨床の経験をもとにした一般的な情報で、特定の人の診断ではありません。身の危険を感じる場面では、職場の手順に従い、必要に応じて警察などに相談してください。<br />
        参考文献:<br />
        Gabay, R., Hameiri, B., Rubel-Lifschitz, T., &amp; Nadler, A. (2020). The tendency for interpersonal victimhood: The personality construct and its consequences. Personality and Individual Differences, 165, 110134.<br />
        Zitek, E. M., Jordan, A. H., Monin, B., &amp; Leach, F. R. (2010). Victim entitlement to behave selfishly. Journal of Personality and Social Psychology, 98(2), 245–255.<br />
        厚生労働省「カスタマーハラスメント対策の義務化」(厚生労働省ウェブマガジン、令和7年改正労働施策総合推進法による。2026年10月1日施行)<br />
        厚生労働省(2026)「事業主が職場における顧客等の言動に起因する問題に関して雇用管理上講ずべき措置等についての指針」(令和8年厚生労働省告示第51号、2026年10月1日適用)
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
        <p className="font-medium text-stone-700 mb-2">見え方のずれを知る</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/naive-realism-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ナイーブリアリズムとは——「なぜわかってくれないのか」が起きる心理</Link></li>
          <li>・<Link to="/articles/capacity-over-blame" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">キャパオーバーで他人のせいにしてしまう</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">自分を守る線を引く</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線(バウンダリー)とは</Link></li>
          <li>・<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働とは</Link></li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-[10px] text-stone-500 mb-1">「責められ続けて、すり減っている」方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          どこまで引き受けるかを、外から一緒に整理する
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          相手のつらさに向き合い続けてきた人ほど、自分の消耗に気づきにくくなります。引き受ける範囲と線の引き方を、専門家と一緒に整理できます。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="self-function" exclude={["/articles/victimhood-aggression"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は対人援助職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)と、被害者意識・特権意識に関する心理学的知見をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

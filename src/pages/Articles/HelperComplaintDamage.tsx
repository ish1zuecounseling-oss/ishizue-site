import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"

const FAQ_ITEMS = [
  {
    q: "自分に落ち度があったときも、傷ついてよいのでしょうか。",
    a: "はい。直すところがあったことと、傷ついたことは、両方あってもおかしくありません。内容の確認は、上司や同僚と一緒に、少し落ち着いてから行ってください。",
  },
  {
    q: "クレームの言葉を何度も思い出します。病気でしょうか。",
    a: "思い出すことだけで、病気とは決められません。眠れない、怖さが強い、仕事や生活に支障が出ているときは、期間にかかわらず、心療内科や精神科などに相談してください。",
  },
  {
    q: "同じ方の担当を続けなければいけませんか。",
    a: "一人で決めずに、上司に相談してください。同席、窓口の変更、担当の交代など、いくつかの方法があります。できることは職場によって違います。身の危険を感じるときは、まず離れて、職場に知らせてください。",
  },
  {
    q: "上司に「気にしすぎ」と言われました。",
    a: "つらさを感じたことは、その言葉でなくなるものではありません。「次の連絡を一人で受けないようにしたい」など、してほしいことを具体的に伝える方法があります。難しいときは、別の上司や法人の窓口、産業医など、ほかの相談先も考えてください。",
  },
  {
    q: "部下がクレームを受けました。最初に何をすればよいですか。",
    a: "けがや体調、このまま働けるかを先に確かめてください。次の連絡を誰が受けるかも、早めに決めます。経過の確認は、責める聞き方にならないよう、分けて行ってください。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

/** 長い説明を、押すと開く形にする。閉じていても中身はHTMLに残る */
function Fold({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="art-faq">
      <details>
        <summary><span className="art-faq-text">{label}</span></summary>
        <div style={{ paddingBottom: 18 }}>{children}</div>
      </details>
    </div>
  )
}

/** うすい色の面。明るい画面でも暗い画面でも、まわりの文と見分けがつく */
const PANEL = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 14px" }

export default function HelperComplaintDamage() {
  return (
    <ArticleLayout
      title="利用者・保護者からのクレームのあと、つらさが続くとき｜支援職の心に起こることと職場に頼れること"
      description="利用者や家族、保護者からのクレームのあと、言われた言葉が頭から離れない。そんな支援職に向けて、起こりうる反応、傷つきと改善点の分け方、職場に頼んでよいこと、相談の目安を整理します。"
      url="https://www.ishizue-counseling.jp/articles/helper-complaint-damage"
      date="2026-03-29"
      faq={FAQ_ITEMS}
    >
      <p>
        電話を切ったあと、手が冷たくなっている。次の利用者の前では、いつもどおりに話した。けれど、帰りの電車で、言われた言葉がまた浮かんでくる。
      </p>
      <p>
        これは、説明のために作った場面です。クレームを受けたあとに、こうしたことが起こる場合があります。
      </p>
      <p>
        支援者に向いていないという証拠ではありません。
      </p>
      <p>
        この記事では、利用者やご家族、保護者からのクレームのあとに起こりうることと、職場の支えについて整理します。診断や判定のための記事ではありません。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">この記事のまとめ</p>
        <ul>
          <li>クレームのあとの反応は、人によって違います。強く出ることも、あまり出ないこともあります。</li>
          <li>「傷ついたこと」と「直すところがあったか」は、別々に考えられます。両方あっても、おかしくありません。</li>
          <li>立て直しは、本人の努力だけで進めるものではありません。職場の支えも必要です。</li>
          <li>つらいときは、期間にかかわらず相談してください。</li>
        </ul>
      </div>

      <h2>「クレーム」の中には、違うものが混ざっている</h2>
      <p>
        同じ「クレーム」という言葉でも、中身はさまざまです。
      </p>
      <div style={{ marginBottom: 24 }}>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>困りごとや要望</strong></p>
          <p style={{ margin: 0 }}>「連絡がほしかった」「説明が分かりにくい」</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>厳しい批判</strong></p>
          <p style={{ margin: 0 }}>「あなたの対応には失望した」</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>暴言や脅し、行き過ぎた要求</strong></p>
          <p style={{ margin: 0 }}>怒鳴り続ける、人格を否定する、長時間帰さない</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>身の危険を感じる出来事</strong></p>
          <p style={{ margin: 0 }}>殴られそうになる、「家を調べる」と言われる</p>
        </div>
      </div>
      <p>
        認知症などの症状が背景にある暴言や暴力については、<Link to="/articles/client-aggression" className={LINK}>利用者からの暴言・暴力を扱った記事</Link>で整理しています。
      </p>
      <p>
        一つの電話の中で、いくつかが混ざることもあります。もっともな要望が、激しい言い方で伝えられることもあります。
      </p>
      <p>
        静かに言われた一言が、長く残ることもあります。
      </p>
      <p>
        <strong>出来事の分類だけで、つらさの大きさは決まりません。</strong>
      </p>
      <p>
        法律や職場の決まりの上でどう扱われるかは、つらさとは別の問題です。「ハラスメントに当たらないなら、傷つくのはおかしい」とは言えません。
      </p>
      <p>
        言動の線引きや記録の残し方は、<Link to="/articles/helper-harassment-gray-zone" className={LINK}>ハラスメントのグレーゾーン</Link>で整理しています。
      </p>

      <h2>クレームのあとに起こることがある反応</h2>
      <p>
        次のようなことが起こる場合があります。全部が起こるわけではなく、決まった順番もありません。数を数える必要もありません。
      </p>
      <p>
        気になるところだけ、押して開いてください。
      </p>
      <div className="art-faq">
        <details>
          <summary><span className="art-faq-text">直後に、驚きや怒り、怖さが出る</span></summary>
          <div style={{ paddingBottom: 18 }}>
            <p>
              頭が真っ白になる。腹が立つ。悲しくなる。その場では落ち着いていたのに、あとから涙が出ることもあります。
            </p>
            <p>
              怒りを感じても、相手を大切に思っていないということにはなりません。
            </p>
          </div>
        </details>
        <details>
          <summary><span className="art-faq-text">言われた言葉を、何度も思い返す</span></summary>
          <div style={{ paddingBottom: 18 }}>
            <p>
              「あのとき、こう言えばよかった」と考え続けることがあります。
            </p>
            <p>
              中国のコールセンターで働く149人に、毎日の様子を答えてもらった研究があります。
            </p>
            <p>
              客からひどい扱いを受けた日ほど、その夜に思い返すことが多く、翌朝の気分も落ち込みやすいという関連がありました（Wang ほか, 2013）。
            </p>
            <p>
              支援職のクレーム対応を調べた研究ではないため、そのまま当てはめることはできません。
            </p>
            <p>
              ただ、仕事が終わったあとも頭から離れないことが、支援職だけの弱さではないと考える材料になります。
            </p>
          </div>
        </details>
        <details>
          <summary><span className="art-faq-text">名前や電話の音に、体が反応する</span></summary>
          <div style={{ paddingBottom: 18 }}>
            <p>
              着信の表示を見て、胸がどきっとする。来所の予定を見て、おなかが痛くなる。その人に関わる仕事を、後回しにしたくなることもあります。
            </p>
          </div>
        </details>
        <details>
          <summary><span className="art-faq-text">次の仕事で、確かめすぎてしまう</span></summary>
          <div style={{ paddingBottom: 18 }}>
            <p>
              記録を何度も読み返す。短い連絡にも時間がかかる。慎重になることは仕事に役立つ場合もありますが、続くと疲れます。
            </p>
          </div>
        </details>
        <details>
          <summary><span className="art-faq-text">相手の言葉を、勘ぐってしまう</span></summary>
          <div style={{ paddingBottom: 18 }}>
            <p>
              「今の言い方は、怒っているのかもしれない」「また何か言われるのではないか」。何気ない一言の裏を、考えてしまうことがあります。
            </p>
            <p>
              クレームを受けた相手だけでなく、ほかの利用者やご家族と話すときにも、身構えてしまうことがあります。
            </p>
            <p>
              利用者のことが嫌いになった、とは限りません。
            </p>
          </div>
        </details>
        <details>
          <summary><span className="art-faq-text">恥ずかしくて、人に言えない</span></summary>
          <div style={{ paddingBottom: 18 }}>
            <p>
              「クレームを受けたと知られたくない」「自分が悪いのだから、相談する資格がない」。そう感じて、黙ってしまうことがあります。
            </p>
            <p>
              ニュージーランドの医師・看護師・助産師13人に話を聞いた研究があります。公的機関で、苦情についての予備的な調査や、正式な調査を受けた人たちです。
            </p>
            <p>
              そこでは、自信のなさや恥の気持ちが語られました。何年も続いたと話した人もいました（Wilkinson・Marshall, 2021）。
            </p>
            <p>
              公的な調査を受けた人の話で、職場で受ける日々のクレームと同じではありません。恥を感じる支援職がどのくらいいるのかも、この研究からは分かりません。
            </p>
            <p>
              「自分のせいだ」という考えが止まらないときは、<Link to="/articles/helper-self-blame" className={LINK}>支援職の自責感</Link>も読んでみてください。
            </p>
          </div>
        </details>
      </div>

      <h2>思い出すことと、フラッシュバックは同じではない</h2>
      <p>
        嫌な場面を思い出すことは、よくあります。考え続けてしまうことも、それだけで病気とは言えません。
      </p>
      <p>
        フラッシュバックは、過去の出来事が、いま目の前で起きているように感じられる状態を指します。
      </p>
      <p>
        つらい言葉を何度も思い出すことを、すべてフラッシュバックと呼ぶわけではありません。
      </p>
      <Fold label="急性ストレス症という診断について">
        <p>
          急性ストレス症（急性ストレス障害）は、命の危険や重傷、性的暴力に関わる出来事など、診断基準で定められた出来事のあとに、一定の症状や苦痛、生活への支障が生じた場合に、医師が診断するものです。
        </p>
        <p>
          クレームを受けてつらいというだけで、この診断になるわけではありません。
        </p>
      </Fold>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        一方で、暴力や脅しを受け、身の危険を感じたときは、「ただのクレームだから」と小さく扱わないでください。
      </p>
      <p>
        診断に当たるかどうかを、自分で確かめる必要はありません。怖さが強いときや、生活に支障があるときは、そのまま相談してください。
      </p>
      <p>
        思い出し方の違いは、<Link to="/articles/sudden-bad-memories-intrusive-thoughts" className={LINK}>昔の嫌なことを急に思い出すのはなぜ？</Link>で説明しています。
      </p>

      <h2>一度でも、繰り返しでも</h2>
      <p>
        一度の出来事が強く残ることもあれば、小さな苦情が重なってつらくなることもあります。
      </p>
      <Fold label="研究：脅しや暴力と、その後の症状">
        <p>
          デンマークで、障害のある大人を支える職員1,763人を1年間追った研究があります。
        </p>
        <p>
          利用者やご家族からの脅しや暴力が多かった人ほど、1年後に、つらい記憶や緊張などの症状が多い傾向がありました（Pihl-Thingvad ほか, 2019）。
        </p>
        <p>
          これは体への暴力と、暴力の脅しを調べた研究です。普段の苦情が重なった場合も同じだとは言えません。
        </p>
        <p>
          「何回目からが危ない」という回数も、示されていません。
        </p>
      </Fold>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        「一度だけだから」と我慢しなくてかまいません。「いつものことだから」と慣れる必要もありません。
      </p>

      <h2>傷ついたことと、直すところがあるかは、別に考えられる</h2>
      <p>
        「相手が悪い」か「自分が悪い」か。どちらかに決めようとすると、苦しくなることがあります。
      </p>
      <p>
        少し落ち着いてから、次の四つに分けてみる方法があります。
      </p>
      <p>
        くわしく思い出す必要はありません。今は考えたくないなら、読み飛ばしてください。
      </p>
      <p>
        <strong>作った例</strong>
      </p>
      <p>
        ご家族から電話があり、「連絡が遅い。何度言えば分かるんだ。担当を辞めさせろ」と怒鳴られた。
      </p>
      <div style={{ marginBottom: 24 }}>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>内容</strong></p>
          <p style={{ margin: 0 }}>連絡は、実際に遅れたのか。記録で確かめられること。</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>言い方</strong></p>
          <p style={{ margin: 0 }}>怒鳴られた。内容がもっともでも、怒鳴られてよい理由にはならない。</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>要求</strong></p>
          <p style={{ margin: 0 }}>「担当を辞めさせろ」。職員が一人で返事をすることではない。</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>状況</strong></p>
          <p style={{ margin: 0 }}>ご家族は、体調の知らせを受けた直後だった。職場は人手が足りない時間帯だった。</p>
        </div>
      </div>
      <p>
        状況を考えることは、相手の言動を正当化することではありません。
      </p>
      <p>
        この例では、連絡の仕方に直すところがあるかもしれません。それでも、怒鳴られて傷ついたことは変わりません。
      </p>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        <strong>直すところがあったとしても、傷ついてはいけないことにはなりません。</strong>
      </p>
      <p>
        反対に、傷ついたからといって、相手の話が全部間違いだと決める必要もありません。
      </p>
      <p>
        相手の事情が分かっても、許したり、一人で受け止め続けたりしなくてかまいません。
      </p>
      <p>
        内容を確かめるのは、一人でなくてよい作業です。記録を見ながら、上司や同僚と一緒に行ってください。
      </p>

      <h2>職場の支えは、気持ちの問題とは別に必要</h2>
      <p>
        クレームへの対応は、受けた人だけの仕事ではありません。
      </p>
      <p>
        返事の内容や担当の変更は、職員が一人で決められないことも多くあります。職場で決めて、職場で引き受ける部分が必要です。
      </p>
      <h3>職場に頼んでよいこと</h3>
      <ul>
        <li>次の連絡や面談を、一人で受けないようにする</li>
        <li>返事の内容と、誰が返事をするかを、職場で決める</li>
        <li>担当や窓口を、しばらく替われるか相談する</li>
        <li>事実の確認と、本人の体調を気づかう話を、分けて行う</li>
      </ul>
      <p>
        頼むときは、短い言葉で足ります。
      </p>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        「昨日の電話のことで、次の連絡を一人で受けるのが怖いです。同席か、交代をお願いできますか」
      </p>
      <Fold label="管理する立場の人へ">
        <p>
          最初に「何がいけなかったの」と聞かれると、責められたと感じる人もいます。
        </p>
        <p>
          まず、けがや体調、今日このまま働けるかを確かめてください。経過の確認は、そのあとでもできます。
        </p>
        <p>
          介護現場のハラスメント対策の手引きには、ハラスメントを受けた職員に要因を求めることで、新たな精神的苦痛につながる可能性があると書かれています。
        </p>
        <p>
          クレーム全般についての記述ではありませんが、原因を調べることと、職員を支えることを分ける考え方は、参考になります。
        </p>
        <p>
          利用者やご家族の苦情は、支援を見直すきっかけにもなります。苦情を受け止めることと、職員を守ることは、どちらも職場の役割です。
        </p>
      </Fold>
      <p>
        職場に話しても動いてもらえないことがあります。それは、あなたの伝え方が悪いからとは限りません。
      </p>
      <p>
        法人の別の窓口、産業医、労働相談など、職場の外も含めて相談先を考えてください。
      </p>

      <h2>今日、できそうなことがあれば</h2>
      <p>
        どれもしなくてかまいません。読むだけで終えても大丈夫です。
      </p>
      <ul>
        <li>返事を急ぐ前に、職場の誰かに「クレームがあった」とだけ伝える</li>
        <li>日時、言われたこと、対応したことを、覚えている範囲で短く残す</li>
        <li>今日、減らせる仕事を一つ減らす</li>
        <li>話したい相手がいれば話す。話したくなければ、詳しく話さない</li>
      </ul>
      <p>
        くわしく思い出して書くと苦しくなるときは、途中でやめてください。記録が必要なら、誰かに手伝ってもらう方法もあります。
      </p>
      <p>
        時間がたってから振り返りたくなったときは、<Link to="/articles/helper-retelling-memory" className={LINK}>つらかった経験の語り直し</Link>に、無理のない方法をまとめています。
      </p>

      <h2>相談や受診を考えるとき</h2>
      <p>
        「何週間続いたら」と、日数だけで決めなくてかまいません。
      </p>
      <p>
        次のようなときは、心療内科や精神科、かかりつけの医療機関に相談してください。
      </p>
      <ul>
        <li>眠れない、食べられない</li>
        <li>怖さや苦しさが強く、仕事や生活に支障が出ている</li>
        <li>その場面が、いま起きているように感じられる</li>
        <li>仕事に行けない、電話に出られないなど、避けることが増えて困っている</li>
        <li>気分の落ち込みが強い</li>
      </ul>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        つらさが強いときは、出来事の直後でも、時間がたってからでも相談できます。どれにも当てはまらなくても、つらければ相談してください。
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

      <h2>おわりに</h2>
      <p>
        クレームのあとに、傷ついたまま、次の仕事に向かっている人もいると思います。
      </p>
      <p>
        直すところがあったかどうかを、今日決めなくてもかまいません。次の電話を一人で受けなくてすむように、誰かに頼む。それも、仕事の進め方の一つです。
      </p>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献：<br />
        Wang M, Liu S, Liao H, Gong Y, Kammeyer-Mueller J, Shi J（2013）Can&apos;t get it out of my mind: Employee rumination after customer mistreatment and negative mood in the next morning. Journal of Applied Psychology, 98(6), 989-1004. doi:10.1037/a0033656 <br />
        Wilkinson J, Marshall C（2021）Health practitioner experience of Health and Disability Commissioner investigations. Journal of Primary Health Care, 13(3), 213-221. doi:10.1071/HC21026 <br />
        Pihl-Thingvad J, Elklit A, Brandt LLP, Andersen LL（2019）Occupational violence and PTSD-symptoms: A prospective study on the indirect effects of violence through time pressure and non-traumatic strains in the occupational context. Journal of Occupational and Environmental Medicine, 61(7), 572-583. doi:10.1097/JOM.0000000000001612 <br />
        MSDマニュアル「急性ストレス症（ASD）」 <br />
        三菱総合研究所「管理者向け研修のための手引き」（介護現場におけるハラスメント対策。厚生労働省ウェブサイト掲載）
      </p>
    </ArticleLayout>
  )
}

import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"

const FAQ_ITEMS = [
  {
    q: "共感疲労は、うつ病になりますか？",
    a: "必ずなるとは言えません。看護師の研究では、共感疲労と抑うつの症状との関連が報告されていますが、どちらが先か、どちらが原因かは分かっていません。順番を気にするより、今のつらさを相談してください。",
  },
  {
    q: "休みの日に楽になるなら、うつ病ではありませんか？",
    a: "それだけでは決められません。楽になる日があっても、眠れない、仕事に支障が出ているなどのときは、医療機関に相談してください。楽になったことは、仕事の負担を見直す手がかりになります。",
  },
  {
    q: "カウンセリングと医療機関、どちらに相談すればよいですか？",
    a: "眠れない、食べられない、生活や仕事に支障が出ているときは、まず医療機関に相談してください。気持ちや働き方を整理したいときは、心理カウンセリングも選択肢です。どちらか迷うときは、医療機関を先にしてください。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function CompassionFatigueVsDepression() {
  return (
    <ArticleLayout
      title="共感疲労とうつの違いとは？｜「どちらか分からない」ときの考え方と相談の目安【支援職向け】"
      description="共感疲労とうつは、一緒に見られることがあり、自分だけで見分けることはできません。二つの言葉の意味、研究で分かっていること、相談のときに伝えること、受診の目安を、支援職向けに整理します。"
      url="https://www.ishizue-counseling.jp/articles/compassion-fatigue-vs-depression"
      date="2026-04-12"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        共感疲労とうつは、自分だけで見分けることはできません。どちらか分からないままでも、相談してかまいません。
      </p>
      <p>
        利用者のことが頭から離れない。休みの日も、気持ちが重い。「仕事で疲れているだけなのか、うつなのか」と迷う方もいると思います。
      </p>
      <p>
        この記事では、二つの言葉の意味と、研究で分かっていること、相談のときに伝えられることを整理します。どちらかを判定するための記事ではありません。
      </p>
      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※「消えてしまいたい」気持ちがあるときは、この記事を読み進める前に、下の<a href="#tsurasa" className={LINK}>「つらさが強いとき」</a>の案内を確認してください。
      </p>

      <h2>先に短い答え</h2>
      <ul>
        <li><strong>うつ病</strong>は、医師が診断する病気の名前です。</li>
        <li><strong>共感疲労</strong>は、人を支える仕事の消耗を表すときに使われる言葉で、病気の診断名ではありません。</li>
      </ul>
      <p>
        種類の違う言葉なので、「どちらか一つ」とは限りません。共感疲労だと感じている人に、うつ病の治療が必要なこともあります。
      </p>
      <p>
        眠れない、食べられない、生活や仕事に支障が出ている。そんなときは、名前が分からなくても、医療機関に相談してください。
      </p>

      <h2>言葉の意味</h2>

      <h3>共感疲労</h3>
      <p>
        人の苦痛やトラウマに関わる援助の負担に、重点を置いて使われることがある言葉です。研究者や質問紙によって、何を含めるかが違います。
      </p>
      <p>
        くわしくは、<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは</Link>で説明しています。
      </p>

      <h3>うつ病・抑うつ状態・気分の落ち込み</h3>
      <p>
        日常の「うつ」という言葉は、いろいろな意味で使われます。この記事では、次のように分けます。
      </p>
      <ul>
        <li><strong>気分の落ち込み</strong>：悲しいことや疲れがあったときに、誰にでも起こりうる気持ちの変化</li>
        <li><strong>抑うつ状態</strong>：気分の落ち込みなどが続いている状態を表す言葉。それだけで病名が決まるものではない</li>
        <li><strong>うつ病</strong>：強い苦痛や、生活への支障を引き起こす病気。医師が、症状や経過を確かめて診断する</li>
      </ul>
      <p>
        世界保健機関（WHO）も、うつ病は日々の気分の変化とは違うものだと説明しています。
      </p>
      <p>
        この三つを、自分で分ける必要はありません。
      </p>

      <h2>研究で分かっていること</h2>
      <p>
        看護師の共感疲労や関連する職業上の負担について、18の研究をまとめたレビューがあります。その中では、共感疲労と、抑うつや不安の症状との関連も報告されています。ただし、研究によって定義や尺度が異なり、結果を統計的にまとめたものではありません。
      </p>
      <p>
        オーストラリアの病院の看護師132人を対象にした調査でも、バーンアウトや二次的外傷性ストレスの得点が高い人は、抑うつや不安の得点も高い傾向がありました。二次的外傷性ストレスとは、トラウマとなる出来事を経験した人に、仕事を通じて間接的に触れることに関連するストレス反応です。
      </p>
      <p>
        ただし、次の点には注意が必要です。
      </p>
      <ul>
        <li>どちらも看護師の研究で、ほかの支援職にそのまま当てはまるとは限りません。</li>
        <li>レビューに入っている18の研究のうち17は、一つの時点で調べたものです。オーストラリアの調査も同じです。どちらが先か、どちらが原因かは分かりません。</li>
        <li>抑うつの得点は、うつ病の診断ではありません。</li>
      </ul>
      <p>
        「共感疲労が進むと、うつ病になる」と決まっているわけではありません。反対に、「共感疲労だから、うつ病ではない」とも言えません。
      </p>

      <h2>自分で見分けにくい理由</h2>
      <p>
        「休みの日に楽になるなら、うつではない」「仕事の外でもつらいなら、うつだ」。こうした見分け方を、目にすることがあるかもしれません。けれども、一つの様子だけでは決められません。
      </p>
      <p>
        たとえば、連休に少し楽になる人がいます。それは、仕事の負担を見直す手がかりになります。ただ、楽になる日があることは、うつ病ではないと決める材料にはなりません。
      </p>
      <p>
        休みの日に、好きだったことを楽しめない人もいます。疲れがたまっていることも、うつ病のことも、体の病気や飲んでいる薬が関わっていることもあります。医療機関では、そうした点も含めて確かめます。薬は自分の判断でやめず、主治医に相談してください。
      </p>
      <p>
        自分を責める気持ちが、仕事に向くか、自分自身に向くかでも、決めることはできません。
      </p>

      <h2>相談で伝えること</h2>
      <p>
        見分ける代わりに、困っていることを伝えてみてください。次のうち、話せるものが一つあれば十分です。準備をしなくても相談できます。
      </p>
      <ul>
        <li><strong>困っていること</strong>：「眠れない」「仕事でミスが増えた」「朝、動けない」</li>
        <li><strong>いつごろから</strong>：「秋ごろから」「異動してから」。はっきりしなくてもかまいません</li>
        <li><strong>仕事の状況</strong>：「担当が増えた」「夜勤が続いている」「つらい場面が重なった」</li>
      </ul>
      <p>
        話すのが難しいときは、短いメモを見せる方法もあります。
      </p>
      <p className="text-stone-600 text-sm leading-relaxed pl-4 border-l-2 border-stone-200">
        例：「11月ごろから眠りにくいです。担当が増えて、休みの日も疲れが取れません。うつなのかどうかは、自分では分かりません」
      </p>
      <p>
        「消えてしまいたい」気持ちがあるときは、続いているかどうかに関係なく、伝えてください。
      </p>
      <p>
        つらい出来事を、くわしく思い出したり、話したりする必要はありません。利用者の名前や、本人が特定される内容は伏せて話してください。
      </p>

      <h2>職場の負担にも目を向ける</h2>
      <p>
        つらさが続くときに見直したいのは、休み方だけではありません。看護師のレビューでは、長い勤務や、人手の問題、周りの支えの少なさなども、共感疲労に関わるものとして挙げられています。
      </p>
      <p>
        職場に相談できることには、次のようなものがあります。
      </p>
      <ul>
        <li>担当の数や、重い内容のケースの偏りを見直す</li>
        <li>夜勤や残業を調整する</li>
        <li>休憩や休みを、実際に取れるようにする</li>
        <li>困ったときに相談できる人や、ケースを振り返る場をつくる</li>
      </ul>
      <p>
        これらは、本人の努力だけで整えられるものではありません。上司に話しにくいときは、産業医や保健師、職場の相談窓口に話す方法もあります。
      </p>
      <p>
        仕事の負担の振り返り方は、<Link to="/articles/compassion-fatigue-vs-burnout" className={LINK}>共感疲労とバーンアウトの違い</Link>で紹介しています。
      </p>

      <h2>受診や相談の目安</h2>
      <p>
        次のようなときは、心療内科・精神科や、かかりつけの医療機関に相談してください。
      </p>
      <ul>
        <li>眠れない、食べられない</li>
        <li>気分の落ち込みや、楽しめない感じが続いている</li>
        <li>何も感じない、空虚な感じが続いている</li>
        <li>生活や仕事に支障が出ている</li>
      </ul>
      <p>
        つらさが強いときや、生活や仕事に支障が出ているときは、<strong>期間にかかわらず、待たずに相談してください。</strong> 「受診するほどではないかも」と迷う段階でも、早めに相談してください。
      </p>
      <p>
        「2週間」という目安を聞いたことがあるかもしれません。WHOは、抑うつエピソードについて、抑うつ気分や興味・喜びの喪失が、一日の大半、ほぼ毎日、少なくとも2週間続く状態として説明しています。ただし、これは相談や受診を待つ期間ではありません。
      </p>
      <p>
        心理カウンセリングは、気持ちや働き方を整理するための選択肢です。病気の診断や薬の処方は、医療機関で行います。受診と並行して利用することもできます。通院中の方は、主治医にも伝えてください。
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
        <li><Link to="/articles/compassion-fatigue-vs-burnout" className={LINK}>共感疲労とバーンアウトの違い（二つの重なりや、仕事の負担を振り返る）</Link></li>
        <li><Link to="/articles/helper-burnout-vs-depression" className={LINK}>バーンアウトとうつの違い（仕事の燃え尽きとうつで迷うとき）</Link></li>
        <li>困っていることを選んで、相談で伝えたいとき：<Link to="/articles/helper-depression-check" className={LINK}>支援職のこころと体の振り返りシート</Link>（診断ではありません）</li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献：<br />
        Hegney DG, Craigie M, Hemsworth D, Osseiran-Moisson R, Aoun S, Francis K, Drury V（2014）Compassion satisfaction, compassion fatigue, anxiety, depression and stress in registered nurses in Australia: study 1 results. Journal of Nursing Management, 22(4), 506-518. <a href="https://doi.org/10.1111/jonm.12160" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://doi.org/10.1111/jonm.12160</a> <br />
        Mahsoon A, Alharthi Y（2026）Compassion fatigue in general and psychiatric hospital nurses: A systematic review of patterns, determinants, and consequences. Nursing Reports, 16(11), 376. <a href="https://doi.org/10.3390/nursrep16110376" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://doi.org/10.3390/nursrep16110376</a> <br />
        World Health Organization（2026）Depressive disorder (depression)（ファクトシート、2026年9月11日）. <a href="https://www.who.int/en/news-room/fact-sheets/detail/Depression" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://www.who.int/en/news-room/fact-sheets/detail/Depression</a> <br />
        厚生労働省「こころの耳」うつ病. <a href="https://kokoro.mhlw.go.jp/depression" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://kokoro.mhlw.go.jp/depression</a>
      </p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ（公認心理師・松本 龍児）が、公的資料と研究をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

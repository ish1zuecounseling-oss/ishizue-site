import ArticleLayout from "../../components/ArticleLayout"

/*
 * 心理学の“よく聞く話”を確かめる(シリーズ3本目)
 * A241(マスラックと燃え尽き症候群 /articles/thinker-maslach-burnout)への案内は未承認のため、
 * リンクは実装していない。位置は下の「案内候補」のコメントで示す。
 */

const FAQ_ITEMS = [
  {
    q: "スタンフォード監獄実験は、捏造だったのですか？",
    a: "捏造と言える根拠は、この記事では確認していません。問題とされているのは、指示や期待の影響、参加者の集まり方、記録の偏りなど、実験の方法と結果の解釈です。",
  },
  {
    q: "状況が人に影響することは、否定されたのですか？",
    a: "否定されたわけではありません。問われているのは、この実験が「役割を与えられただけで人は残酷になる」ことを示したと言えるかどうかです。状況や周囲の期待が行動に関わりうることは、別の研究でも扱われています。",
  },
  {
    q: "囚人役の参加者が精神的に追い詰められたのは本当ですか？",
    a: "当時の報告書では、5人の囚人役が強い動揺などのため途中で解放されたとされています。そのうち1人については、後の研究者が「苦痛を演じていた可能性が高い」と指摘しており、実験者側はこれを否定しています。どちらが正しいかは、確定できていません。",
  },
  {
    q: "実験は、訪れた研究者の抗議で中止されたのですか？",
    a: "実験者側の記録では、研究者のマスラックの抗議は、中止のきっかけの一つとされています。ただし、夜間に看守役のふるまいがエスカレートしていたことなど、ほかの事情も重なっていたと記されています。",
  },
  {
    q: "授業や研修で、この実験を紹介してもよいのでしょうか？",
    a: "結論だけを紹介するのではなく、実験の方法や、その後の批判と反論もあわせて扱うことが提案されています。研究の方法や倫理を考える題材として扱う方法もあります。",
  },
]

const A = { target: "_blank", rel: "noopener noreferrer" }

export default function StanfordPrisonExperiment() {
  return (
    <ArticleLayout
      title="スタンフォード監獄実験は何を示したのか｜批判と反論から考える「状況の力」"
      description="「役割を与えられると、人は誰でも残酷になる」——その根拠としてよく紹介されてきたスタンフォード監獄実験。実験の方法、当時の解釈、その後の批判と実験者側の反論を整理し、いま何が言えて、何が言えないのかを確かめます。"
      url="https://www.ishizue-counseling.jp/articles/stanford-prison-experiment"
      date="2026-12-20"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        心理学の授業や研修で、こんな話を聞いたことがあるかもしれません。<br />
        大学生を看守役と囚人役に分けて模擬刑務所で過ごしてもらったところ、看守役はしだいに残酷になり、実験は途中で打ち切られた——。
      </p>

      <p>
        この話は、「人は置かれた状況や役割によって変わる」ことの例として、長く語られてきました。
        この記事では、実験が実際にどのように行われ、その後どのような議論が起きたのかを確かめます。
        そのうえで、いま何が言えて、何が言えないのかを整理します。
      </p>

      <p className="text-xs text-stone-400">「心理学の“よく聞く話”を確かめる」シリーズの3本目です。</p>

      <h2>よく知られている説明と、この記事で確かめる問い</h2>
      <p>よく知られている説明は、おおよそ次のようなものです。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・ごく普通の大学生でも、看守という役割を与えられると、囚人役を支配し、残酷にふるまうようになった</li>
          <li>・つまり、人の行動を決めるのは性格よりも状況である</li>
        </ul>
      </div>
      <p>この記事で確かめたいのは、「本当に、役割を与えられただけで人は残酷になったのか」という問いです。</p>

      <h2>実験はどのように行われたのか</h2>
      <p>
        実験は1971年8月、スタンフォード大学で、心理学者のジンバルドーらによって行われました。
        研究の目的は、刑務所での問題行動が、そこにいる人の性格から生まれるのか、それとも刑務所という状況から生まれるのかを調べることでした。
      </p>
      <p>当時の報告書によると、手順は次のとおりです（Haney, Banks &amp; Zimbardo, 1972）。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・新聞広告で、「刑務所生活」の心理学研究に参加する男子学生を募集した（日当15ドル）</li>
          <li>・応募した75人から、心身が安定していて反社会的な傾向が少ないと判断された24人を選んだ</li>
          <li>・選んだ人を、看守役と囚人役に無作為に分けた</li>
          <li>・大学の建物の地下に模擬刑務所をつくり、最長2週間の予定で始めた</li>
        </ul>
      </div>
      <p>
        実験は6日目で中止されました。報告書によると、囚人役のうち5人は、強い精神的な動揺などのため、途中で実験から解放されています。
      </p>

      <h2>当時、研究者は何を示したと考えたのか</h2>
      <p>
        報告書は、看守役の少なくとも3分の1が、事前の予想を超えて攻撃的で、相手を人として扱わないふるまいをするようになったと記しています。
        そして、問題は参加者個人にあったのではなく、状況の心理的な性質にあった、と結論づけました。
      </p>
      <p>
        看守役への指示については、報告書は「最小限」のものだったと説明しています。ただし、これは当時の報告書の記述で、その後の資料との違いは、後で詳しく見ます。
      </p>
      <p>この実験はその後、刑務所や組織で起きる問題を説明する例として、広く引用されるようになりました。</p>
      <p>
        なお、当時の報告書自身も、いくつかの限界を挙げていました。参加者が少ないこと、記録が劇的な場面に偏っていること、実験者が深く関わっていたこと、などです。
      </p>

      <h2>その後、どのような批判が出てきたのか</h2>
      <p>
        批判は、発表から数年後に始まり、2010年代後半に大学の保管資料（アーカイブ）が詳しく調べられたことで、より具体的になりました。
        主な論点と、それぞれが結果の読み方にどう影響するかを見ていきます。
      </p>

      <h3>1. 参加者が「期待される役」を読み取っていた可能性</h3>
      <p>
        1975年、心理学者のバナジジとモヴァヘディは、この実験の状況の説明を大学生に読んでもらい、看守役や囚人役がどうふるまうかを予想してもらう調査を発表しました（Banuazizi &amp; Movahedi, 1975）。
        同じ年に同じ学術誌に掲載されたコメントによると、質問紙に答えたのは大学生185人で、看守役に割り当てられた人は抑圧的・攻撃的にふるまうだろうという予想が、およそ9割を占めました。
        一方、自分自身が看守役になった場合にそのようにふるまうと答えた人は、半数に満たない47.1％でした（Thayer &amp; Saarni, 1975）。
      </p>
      <p>
        <strong>結果の読み方への影響</strong>：多くの人が「看守らしさ」のイメージを共有していたことになります。
        そのため、看守役のふるまいが状況そのものの力によるのか、期待される役を演じた結果なのかを区別しにくくなります。
        また、「看守役の人はそうなるだろう」という一般的なイメージと、「自分ならそうする」という予測は、同じではありませんでした。
        役割についての一般的なイメージが、そのまま一人ひとりの行動を表すわけではない点にも注意が必要です。
        ただし、この調査による指摘には、当時から反論もありました。
      </p>

      <h3>2. 参加者の集まり方</h3>
      <p>
        2007年の研究では、元の実験とほぼ同じ「刑務所生活の心理学研究」という広告と、単に「心理学研究」とした広告で、学生を募集しました（Carnahan &amp; McFarland, 2007）。
        刑務所生活の広告に応募した学生（30人）は、もう一方に応募した学生（61人）よりも、攻撃性や権威主義的な傾向が高く、共感性や利他性が低い傾向がありました。
      </p>
      <p>
        <strong>結果の読み方への影響</strong>：元の実験でも、こうした傾向の人が集まっていた可能性があります。
        もしそうなら、「普通の人が状況で変わった」とは言いにくくなります。
        ただし、これは元の参加者を直接調べたものではなく、著者ら自身も、元の実験への影響は推測にとどまるとしています。
      </p>

      <h3>3. 実験者の指示と関わり</h3>
      <p>
        看守役への指示について、当時の報告書は、秩序の維持と身体的な暴力の禁止を中心とした「最小限の指示」だったと記していました（Haney, Banks &amp; Zimbardo, 1972）。
      </p>
      <p>
        しかし、その後に出てきた資料からは、より具体的な説明や働きかけがあったことがわかっています。
        ジンバルドー自身も2018年の文書で、殴ってはならないが、退屈や恐れ、無力感を与えてよいと看守役に伝えたことを認めています（Zimbardo, 2018）。
      </p>
      <p>2019年に発表されたアーカイブ研究は、さらに次の点を指摘しています（Le Texier, 2019）。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・規則の多くは、それ以前に学生が行った模擬刑務所の取り組みから流用されていた</li>
          <li>・事前の説明で、ジンバルドーは看守役に「囚人役に恐れを抱かせることができる」という趣旨を伝えていた</li>
          <li>・看守役は、自分たちが実験の協力者のような立場にあると受け取っていた</li>
        </ul>
      </div>
      <p>
        同じ年に発表された別の研究は、看守長役と、厳しくふるまうことをためらう看守役との会話の録音を分析しました（Haslam, Reicher &amp; Van Bavel, 2019）。
        看守長役は、研究のため、さらに刑務所改革のために必要だとして、繰り返し「厳しい役」を求めていました。
      </p>
      <p>
        こうした資料を合わせると、「看守役は何の指示もなく自然に残酷になった」という理解は、実験者自身の説明とも合いません。
      </p>
      <p>
        <strong>結果の読み方への影響</strong>：看守役のふるまいは、「役割に自然に染まった」結果ではなく、実験者の期待や働きかけに応えようとした結果である可能性があります。
        ただし、指示や働きかけがあったことと、それが結果をどこまで左右したかは、別の問題です。この点は、次の節で見るように、見解が分かれています。
        後者の研究の著者らは、人を残酷にさせたのは役割そのものではなく、リーダーの働きかけと、それに積極的に応えようとする関係だったのではないかと考えています。
        ただし、著者ら自身も、この実験からは原因を確かめられないとしています。
      </p>

      <h3>4. 記録の偏り</h3>
      <p>
        アーカイブの調査によると、事前のオリエンテーションの日を含む約150時間の実験のうち、記録として残っているのは録画約6時間と録音約15時間で、全体の15％未満でした（Le Texier, 2019）。
      </p>
      <p>
        <strong>結果の読み方への影響</strong>：どのくらいの頻度で、何人が、どの程度残酷にふるまったのかがわかりません。
        印象的な場面が実験全体を代表しているとは限らない、ということです。
      </p>

      <h3>5. 研究倫理の問題</h3>
      <p>
        当時の研究計画書には、囚人役について、緊急の場合を除いて実験から抜けられないと思わせる、という趣旨の記述があったとされています（Le Texier, 2019）。
        参加者の自由や安全の扱いは、研究倫理の面からも議論されてきました。
      </p>

      <h3>異なる設計で行われた関連研究（BBC監獄研究）</h3>
      <p>
        2002年には、イギリスで、刑務所に似た状況をつくった研究が行われました（Reicher &amp; Haslam, 2006）。
        BBC（英国放送協会）が関わり、その様子はテレビ番組としても放送されたため、「BBC監獄研究」と呼ばれています。
      </p>
      <p>
        この研究は、スタンフォード監獄実験をそのまま繰り返した追試ではなく、異なる設計で行われた関連研究です。
        応募者の中から選ばれた男性が看守役と囚人役に分けられ、この研究のためにつくった施設で8日間過ごしました。
        テレビ番組としても放送された点は、スタンフォード監獄実験とは大きく異なります。
      </p>
      <p>
        報告によると、看守役は役割に自動的にはなじまず、権限を使うことをためらいました。
        その後、囚人役が看守役を圧倒し、平等な仕組みをつくりましたが、長続きしませんでした。
        そのあとは、厳しい体制を求める動きへの抵抗が弱まっていったとされています。
      </p>
      <p>
        この結果について、社会心理学者のターナーは、人は割り当てられた役割に自動的に一体化するわけではないことを示したと論じています（Turner, 2006）。
        ターナーは、集団の力は役割を受け入れさせるだけでなく、役割そのものを変えることもある、とも述べています。
      </p>
      <p>
        これに対し、ジンバルドーは、この研究はテレビのために作られたもので、偏りや歪みを含んでいると批判しました（Zimbardo, 2006）。
        一方、BBC監獄研究の研究者側は、この批判は「監獄の条件を再現できたか」という狭い問題に議論を絞り込み、科学的な分析とテレビ番組を混同している、と反論しています（Haslam &amp; Reicher, 2006）。
      </p>
      <p>
        設計が違う以上、この研究の結果から、スタンフォード監獄実験の結果をそのまま否定することはできません。
        ただ、「役割を与えられると人は自動的にそれに染まる」という見方には、少なくとも別の結果もありうることを示した研究、と位置づけられます。
      </p>

      <h2>批判に対して、実験者側はどう説明しているのか</h2>
      <p>ジンバルドーは2018年の文書で、批判に答えています（Zimbardo, 2018）。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・看守役に伝えた内容（前の節で紹介したもの）は認めつつ、残酷にふるまうよう指示したことはないと説明している</li>
          <li>・看守役のふるまいには大きな個人差があった（厳しい人も、穏やかな人もいた）。これは、全員が期待どおりに演じていたという批判とは合わない、と主張している</li>
          <li>・実験を独立して観察する人がいなかったことは認めている</li>
        </ul>
      </div>
      <p>
        2020年には、ジンバルドーとヘイニーが学術誌でも反論しました（Zimbardo &amp; Haney, 2020）。
        この実験は非人間的な環境がもたらす力を示したものだとして、批判を退けています。
      </p>
      <p>これに対して、批判者の側からも再反論が出ており、議論は続いています。</p>
      <p>
        <strong>整理すると</strong>：事前に指示や働きかけがあったことや、独立した観察者がいなかったことは、実験者側も認めています。
        一方で、それらがどこまで結果を左右したのかについては、見解が分かれています。
      </p>

      <h2>現在、どこまで言えるのか・何が言えないのか</h2>
      <div className="card space-y-3 text-sm">
        <p className="font-medium text-stone-700">言いにくいこと</p>
        <div>
          <p className="font-medium text-stone-700 mb-1">「役割を与えられると、人は誰でも残酷になる」ことを示した、とは言えません</p>
          <p className="text-stone-600 leading-[1.9]">実験者の指示や期待、参加者の集まり方、記録の偏りの影響を切り分けられないためです。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">「人間の本性が証明された」とも言えません</p>
          <p className="text-stone-600 leading-[1.9]">参加者を24人選んで行われた1回だけの実験で、比較のための条件（統制群）もありませんでした。</p>
        </div>
      </div>
      <div className="card space-y-3 text-sm">
        <p className="font-medium text-stone-700">それでも残ること</p>
        <div>
          <p className="font-medium text-stone-700 mb-1">状況や役割、周囲の期待が行動に関わりうること</p>
          <p className="text-stone-600 leading-[1.9]">このこと自体は否定されていません。ただし、それは「役割を与えれば人が変わる」という単純な形ではない可能性が、別の研究や再分析から示されています。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">学ぶ教材としての価値</p>
          <p className="text-stone-600 leading-[1.9]">アメリカの入門教科書13冊を調べた研究では、11冊がこの実験を紹介していましたが、批判をほとんど扱っていない本が多くありました（Griggs, 2014）。著者は、研究方法の章で、要求特性や研究倫理などを学ぶ題材として扱うことを提案しています。</p>
        </div>
      </div>
      <p>
        「批判が出たので、この実験には価値がない」と考えるのも、また別の単純化です。
        何が問題で、何が問われてきたのかを含めて知ることに意味がある、と考えられます。
      </p>

      <h2>支援や対人援助の現場で、この実験をどう扱うか</h2>
      <p>ここからは筆者の考察です。この実験から、支援職や利用者のふるまいを予測できるわけではありません。</p>
      <p>この実験を「役割が人を残酷にする」証拠として紹介することは、ここまで見てきた理由から避けたほうがよいと考えます。</p>
      <p>
        一方で、再分析が示した「期待される役割や、上の立場の人の働きかけが、ふるまいに関わっていた可能性」は、考えるきっかけになります。
        職場で誰かのふるまいが気になったとき、すぐに「その人の性格の問題」と決めつける前に、その人がどんな指示や期待の中で動いているのかを見てみる。
        そうした見方の一つとして参考にできるかもしれません。
      </p>
      <p>ただし、これは研究で確かめられたことではありません。実際の職場の状況は、一つひとつ異なります。</p>

      <h2>持ち帰る問い</h2>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・いまのあなたのふるまいのうち、役割や周りの期待から来ているものはどれでしょうか。</li>
          <li>・有名な研究の結論を聞いたとき、それがどのような方法で得られたものか、確かめたことはありますか。</li>
        </ul>
      </div>
      <p>答えは一つではありません。</p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
            {/* 4問目の案内候補: /articles/thinker-maslach-burnout(A241)。未承認のためリンク未実装 */}
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        ※本記事は、公開されている研究資料や論文をもとに、研究で確認できることと議論が続いていることを整理したものです。
        特定の研究者を評価・非難する目的のものではありません。医学的な診断や治療に代わるものでもありません。
      </p>

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        参考文献：Haney, C., Banks, W. C., &amp; Zimbardo, P. G. (1972). <em>Interpersonal dynamics in a simulated prison</em> (Technical Report Z-09). Office of Naval Research. <a href="https://apps.dtic.mil/sti/pdfs/AD0751041.pdf" {...A}>https://apps.dtic.mil/sti/pdfs/AD0751041.pdf</a>／
        Banuazizi, A., &amp; Movahedi, S. (1975). Interpersonal dynamics in a simulated prison: A methodological analysis. <em>American Psychologist</em>, 30(2), 152–160. <a href="https://doi.org/10.1037/h0076835" {...A}>https://doi.org/10.1037/h0076835</a>／
        Carnahan, T., &amp; McFarland, S. (2007). Revisiting the Stanford prison experiment: Could participant self-selection have led to the cruelty? <em>Personality and Social Psychology Bulletin</em>, 33(5), 603–614. <a href="https://doi.org/10.1177/0146167206292689" {...A}>https://doi.org/10.1177/0146167206292689</a>／
        Le Texier, T. (2019). Debunking the Stanford Prison Experiment. <em>American Psychologist</em>, 74(7), 823–839. <a href="https://doi.org/10.1037/amp0000401" {...A}>https://doi.org/10.1037/amp0000401</a>／
        Haslam, S. A., Reicher, S. D., &amp; Van Bavel, J. J. (2019). Rethinking the nature of cruelty: The role of identity leadership in the Stanford Prison Experiment. <em>American Psychologist</em>, 74(7), 809–822. <a href="https://doi.org/10.1037/amp0000443" {...A}>https://doi.org/10.1037/amp0000443</a>／
        Reicher, S., &amp; Haslam, S. A. (2006). Rethinking the psychology of tyranny: The BBC prison study. <em>British Journal of Social Psychology</em>, 45(1), 1–40. <a href="https://research-portal.st-andrews.ac.uk/en/publications/rethinking-the-psychology-of-tyranny-the-bbc-prison-study/" {...A}>https://research-portal.st-andrews.ac.uk/en/publications/rethinking-the-psychology-of-tyranny-the-bbc-prison-study/</a>／
        Thayer, S., &amp; Saarni, C. (1975). Demand characteristics are everywhere (anyway): A comment on the Stanford prison experiment. <em>American Psychologist</em>, 30(10), 1015–1016. <a href="https://www.faculty.umb.edu/siamak_movahedi/Library/comment.pdf" {...A}>https://www.faculty.umb.edu/siamak_movahedi/Library/comment.pdf</a>／
        Haslam, S. A., &amp; Reicher, S. (2006). Debating the psychology of tyranny: Fundamental issues of theory, perspective and science. <em>British Journal of Social Psychology</em>, 45(1), 55–63. <a href="https://doi.org/10.1348/014466605X80686" {...A}>https://doi.org/10.1348/014466605X80686</a>／
        Turner, J. C. (2006). Tyranny, freedom and social structure: Escaping our theoretical prisons. <em>British Journal of Social Psychology</em>, 45(1), 41–46. <a href="https://doi.org/10.1348/014466605X79840" {...A}>https://doi.org/10.1348/014466605X79840</a>／
        Zimbardo, P. G. (2006). On rethinking the psychology of tyranny: The BBC prison study. <em>British Journal of Social Psychology</em>, 45(1), 47–53. <a href="https://doi.org/10.1348/014466605X81720" {...A}>https://doi.org/10.1348/014466605X81720</a>／
        Zimbardo, P. G. (2018). Philip Zimbardo's response to recent criticisms of the Stanford Prison Experiment. <a href="https://academicweb.nd.edu/~rwilliam/ndonly/readings/Methods/01-Experimentation/ZimbardoDefense2018.pdf" {...A}>https://academicweb.nd.edu/~rwilliam/ndonly/readings/Methods/01-Experimentation/ZimbardoDefense2018.pdf</a>／
        Zimbardo, P. G., &amp; Haney, C. (2020). Continuing to acknowledge the power of dehumanizing environments: Comment on Haslam et al. (2019) and Le Texier (2019). <em>American Psychologist</em>, 75(3), 400–402. <a href="https://doi.org/10.1037/amp0000593" {...A}>https://doi.org/10.1037/amp0000593</a>／
        Griggs, R. A. (2014). Coverage of the Stanford Prison Experiment in introductory psychology textbooks. <em>Teaching of Psychology</em>, 41(3), 195–203. <a href="https://doi.org/10.1177/0098628314537968" {...A}>https://doi.org/10.1177/0098628314537968</a>
      </p>
    </ArticleLayout>
  )
}

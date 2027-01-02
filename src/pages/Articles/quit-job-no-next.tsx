import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { Core, FoldGroup, FoldItem, Points } from "../../components/ArticleParts"

const FAQ_ITEMS = [
  {
    q: "次が決まっていなくても、辞めてよいのでしょうか？",
    a: "一律には決められません。暮らせる見通し、体調、今の職場に居続ける負担によって変わります。「退職日を決める前のチェック」を使うと、見通しを立てやすくなります。",
  },
  {
    q: "体調が悪いときは、辞めるのと休むのと、どちらを先に考えますか？",
    a: "体調や会社の決まりによって違います。先に退職すると使えなくなる制度があるため、退職日を決める前に、主治医、会社、加入している健康保険に確かめてください。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function QuitJobNoNext() {
  return (
    <ArticleLayout
      title="仕事を辞めたいけど次がない｜お金・求人・体調を分けて考える、辞める前の整理"
      description="「辞めたいけど次がない」には、求人、お金、体調、やりたいことが見えないことなど、いくつかの理由があります。辞める前に確かめたい制度と、続けながら探す・休む・辞めるといった選択肢を整理します。"
      url="https://www.ishizue-counseling.jp/articles/quit-job-no-next"
      date="2026-05-09"
      tags={["burnout", "compassion", "boundary"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        次が決まるまで動かない。それは、弱さとは限りません。
      </p>
      <p>
        辞めたい気持ちはある。でも、次の仕事が決まっていない。求人を見ては閉じ、また同じ一週間が始まる。
      </p>
      <p>
        収入や家族のことを考えて、いまは動かないと決めている人もいます。動きたいのに、探す時間や力が残っていない人もいます。この2つは、似ているようで、必要なことが違います。
      </p>
      <p>
        この記事では、「次がない」の中身を分けて、辞める前に確かめたいことと、選べる方法を並べます。辞めるほうへも、続けるほうへも、すすめることはしません。
      </p>
      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※「消えてしまいたい」気持ちがあるときは、先に<a href="#tsurasa" className={LINK}>「つらさが強いとき」</a>をお読みください。
      </p>

      <h2>「次がない」には、いくつかの意味がある</h2>
      <p>
        近いものから読んでください。いくつか重なっていてもかまいません。
      </p>
      <Points items={[
        <><strong>求人のこと</strong>：応募したい仕事がない。条件が下がりそう。</>,
        <><strong>お金と生活のこと</strong>：収入が止まるのが怖い。家族や家賃のことがある。</>,
        <><strong>心と体のこと</strong>：疲れていて、探す時間や力が残っていない。</>,
        <><strong>これからのこと</strong>：離れたいけれど、次に何をしたいのかわからない。</>,
      ]} />

      <h2>求人のことで動けないとき</h2>
      <p>
        求人の多さは、職種や地域で大きく違います。たとえば2026年9月の、ハローワークの有効求人倍率（仕事を探す人1人あたりの求人の数）は、介護の仕事で3.94倍、一般事務で0.30倍でした。これは2つの職種を比べた例で、求人サイトなどを含む、すべての求人を表すものではありません。
      </p>
      <p>
        また、倍率が高くても、給与や勤務時間、職場の環境がよいとは限りません。自分の希望に合う求人があるかは、別の話です。介護や福祉の仕事をしている人なら、「求人はある。でも、同じ働き方には戻りたくない」ということもあるでしょう。
      </p>
      <p><strong>今の仕事を続けながらできること</strong></p>
      <Points items={[
        <>ハローワークは、働いている人も登録できます。すぐに応募しなくても、求人の様子を聞いたり、書類の相談をしたりできます。費用はかかりません。</>,
        <>ゆずれない条件を、2つか3つに絞って書いてみます。「夜勤がない」「通勤が40分以内」「手取りがこの額以上」といった形です。</>,
      ]} />

      <h2>お金と生活のことで動けないとき</h2>
      <Core>
        お金の心配は、気持ちの持ち方で消すものではありません。まず、数字にしてみます。
      </Core>
      <Points items={[
        <>毎月、必ず出ていくお金</>,
        <>使ってもよい貯金の額と、それで暮らせる月数</>,
        <>家族と話しておくこと</>,
      ]} />
      <p>
        書き出すのがつらいときは、あとまわしでかまいません。お金のことは、市区町村の窓口でも相談できます。
      </p>
      <p>
        次に、退職したあとの制度です。<strong>手続きの期限が短いものや、退職日によって扱いが変わるものがあるため、退職日を決める前に確かめておくと安心です。</strong>
      </p>

      <FoldGroup>
        <FoldItem heading label="失業給付（雇用保険の基本手当）">
          <p>
            働く意思があり、いつでも働ける状態で、仕事を探している人のための給付です。原則として、辞める前の2年間に、雇用保険に入っていた期間が通算12か月以上必要です。雇用保険の加入期間は、離職日から1か月ごとに区切り、賃金支払いの基礎となった日数が11日以上ある月を1か月と数えます。11日以上ある月が12か月に満たない場合は、賃金支払いの基礎となった時間数が80時間以上ある月も1か月として数えます（<a href="https://www.hellowork.mhlw.go.jp/help/question05.html" target="_blank" rel="noopener noreferrer" className={LINK}>ハローワークの説明</a>）。
          </p>
          <p>
            支給が始まるまでには、次の期間があります。
          </p>
          <ul>
            <li><strong>待期</strong>：ハローワークで求職の申込みをし、受給資格の決定を受けた日から、通算7日間。辞めた理由にかかわらず、全員にあります。</li>
            <li><strong>給付制限</strong>：正当な理由のない自己都合退職では、待期のあと、原則1か月は支給されません（2025年4月1日以降の離職）。離職日からさかのぼって5年間に、正当な理由のない自己都合退職で受給資格の決定を2回以上受けている場合は、3か月になります。</li>
          </ul>
          <p>
            病気、家族の介護、長時間の残業、ハラスメントなどで辞めた場合は、給付制限や、必要な加入期間の条件が変わることがあります。「特定受給資格者」や「特定理由離職者」に当たるとハローワークが判断した場合に限り、加入期間は、辞める前の1年間に通算6か月以上でよいことになっています。診断書や勤務の記録などを残しておくと、相談しやすくなります。
          </p>
        </FoldItem>
      </FoldGroup>

      <h3>健康保険</h3>
      <p>
        おもに3つの方法があります。
      </p>
      <ul>
        <li><strong>任意継続</strong>：今の健康保険を続ける方法です。退職前に続けて2か月以上入っていることが条件で、手続きは<strong>退職日の翌日から20日以内</strong>です。会社が払っていた分も自分で払います。</li>
        <li><strong>国民健康保険</strong>：市区町村で、原則<strong>14日以内</strong>に手続きします。保険料は、前の年の所得などで決まります。減額や減免の制度もあります。</li>
        <li><strong>家族の扶養に入る</strong>：年収の見込みが130万円未満であることなどが、一般的な基準です。年齢や、家族が入っている健康保険によって扱いが違います。失業給付や傷病手当金も、扶養の判定で収入として扱われることがあります。判断基準は、加入先の健康保険に確認してください。</li>
      </ul>
      <p>
        どれが合うかは、保険料と家族の状況で変わります。
      </p>

      <h3>年金と住民税</h3>
      <ul>
        <li><strong>国民年金</strong>：20歳以上60歳未満で、次の会社の厚生年金にも、配偶者の扶養（第3号被保険者）にも入らない人は、原則<strong>14日以内</strong>に市区町村で手続きします。払うのが難しいときは、免除や猶予を申請できます。配偶者や世帯主の所得も審査に入ります。未納のままにすると、障害年金などを受け取れない場合があります。</li>
        <li><strong>住民税</strong>：前の年の所得で決まるため、収入が減ったあとも支払いがあります。
          <ul>
            <li>6〜12月に辞めるとき：残りは、原則として自分で納めます。希望すれば、最後の給与などからまとめて引いてもらえます。</li>
            <li>1〜4月に辞めるとき：残りは、原則として、最後の給与や退職金からまとめて引かれます。手取りが思ったより少なくなることがあります。給与や退職金が残りの税額に足りないときは、引ききれない分を、あとから自分で納めることになります。</li>
            <li>5月に辞めるとき：5月分は、いつもどおり給与から引かれます。</li>
            <li>どの月に辞めても、次の年度の分は、6月ごろに通知が届きます。</li>
          </ul>
        </li>
      </ul>

      <FoldGroup>
        <FoldItem heading label="暮らしを支える、ほかの制度">
          <p>
            無料の職業訓練を受けながら給付金を受けられる「求職者支援制度」や、家賃を補助する「住居確保給付金」があります。どちらも、収入や資産などの条件があり、誰でも使えるわけではありません。求職者支援制度はハローワーク、住居確保給付金は市区町村の相談窓口で確かめられます。
          </p>
        </FoldItem>
      </FoldGroup>

      <h3>退職日を決める前のチェック</h3>
      <div className="card space-y-2 text-sm text-stone-600">
        <p>□ 毎月の支出と、貯金で暮らせる月数を書き出した</p>
        <p>□ 任意継続の保険料を、会社か健康保険に聞いた</p>
        <p>□ 国民健康保険料の見込みを、市区町村に聞いた</p>
        <p>□ 最後の給与から引かれる住民税を、会社に聞いた</p>
        <p>□ 離職票がいつごろ届くかを、会社に聞いた</p>
        <p>□ 失業給付の条件と、自分の離職理由の扱いを、ハローワークに聞いた</p>
        <p>□ 体調が理由のときは、傷病手当金の条件を、健康保険に聞いた</p>
      </div>
      <p>
        全部を一度に確かめなくても大丈夫です。気になるものから、1つずつで十分です。
      </p>

      <h2>疲れていて、探す力が残っていないとき</h2>
      <p>
        ここでは、2つを分けて考えます。
      </p>
      <p><strong>時間や余裕が足りないとき</strong></p>
      <p>
        残業や夜勤で、求人を見る時間がない。休みの日は、家のことで終わる。これは、心の不調とは限りません。有給休暇、残業を減らす相談、担当や勤務時間の変更など、時間をつくる方法から考えられます。
      </p>
      <p><strong>体や心の調子がくずれているとき</strong></p>
      <p>
        眠れない、食べられない、涙が止まらない、朝起き上がれない。こうした変化があるときは、仕事をどうするかとは別に、医療機関に相談してください。「受診するほどではないかも」と迷う段階でも、早めに相談してください。
      </p>

      <h3>辞める前に知っておきたいこと</h3>
      <p>
        病気やけがで働けないときは、退職の前に、休職という方法もあります。休職できるか、期間や給与の扱いはどうかは、会社の決まりによって違います。
      </p>
      <p>
        会社の健康保険に入っている人は、条件を満たすと「傷病手当金」を受けられます。退職したあとも続けて受けるには、退職日までに1年以上続けて加入していることや、退職日に働けない状態であることなどの条件があります。
      </p>
      <p>
        <strong>退職日に出勤すると、退職後の傷病手当金を受けられなくなる場合があります。</strong> あいさつや荷物の整理の予定があるときも、事前に加入先の健康保険へ確認してください。
      </p>
      <p>
        失業給付と傷病手当金は、同じ期間について、原則として両方を受けることはできません。失業給付は働ける人、傷病手当金は働けない人のための制度だからです。
      </p>
      <p>
        病気などで30日以上続けて働けないときは、失業給付を受けられる期間を、最長3年延ばせます。<strong>延ばせるのは「受け取れる期限」で、延ばしている間にお金が出るわけではありません。</strong> 手続きはハローワークで行います。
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

      <h2>次に何をしたいのか、わからないとき</h2>
      <Core>
        「離れたい理由」と「次に望むこと」は、別の問いです。次の希望が決まっていなくても、離れたい理由は書けます。
      </Core>
      <p>
        たとえば、「急な呼び出しがつらい」なら、「休みの日に連絡が来ない職場」が条件になります。「記録に追われる」なら、「記録の時間が勤務に入っているか」を面接で聞けます。
      </p>
      <p>
        転職がうまくいかなかったら、と怖くなるのは自然なことです。その怖さが、確かめておきたいことを教えてくれる場合もあります。
      </p>

      <h2>選べる方法を並べてみる</h2>
      <p>
        支援の現場での経験をもとに、筆者が整理したものです。順番に意味はなく、どれかをすすめるものでもありません。お金、家族、体調、職場の事情に照らして、考える手がかりにしてください。途中で変えてもかまいません。
      </p>
      <FoldGroup>
        <FoldItem label="働きながら探す">
          <p className="text-sm text-stone-600 leading-[1.9]">
            <strong>合いやすい状況</strong>：収入を止められない。今の仕事を、しばらくは続けられる<br />
            <strong>確かめること</strong>：探す時間をどこでつくるか<br />
            <strong>注意点</strong>：疲れが強いときは、負担が重なりやすい
          </p>
        </FoldItem>
        <FoldItem label="今の職場で調整する">
          <p className="text-sm text-stone-600 leading-[1.9]">
            <strong>合いやすい状況</strong>：つらさの理由が、担当や勤務時間、特定の業務にある<br />
            <strong>確かめること</strong>：配置転換や時短などの制度があるか。誰に相談できるか<br />
            <strong>注意点</strong>：希望どおりになるとは限らない
          </p>
        </FoldItem>
        <FoldItem label="休む（有給休暇・休職）">
          <p className="text-sm text-stone-600 leading-[1.9]">
            <strong>合いやすい状況</strong>：体調の変化があり、仕事を続けながらの調整が難しい<br />
            <strong>確かめること</strong>：休職できるかは会社の決まりによる。主治医の意見、傷病手当金の条件<br />
            <strong>注意点</strong>：休んでいる間の収入が減ることがある
          </p>
        </FoldItem>
        <FoldItem label="次を決めてから退職する">
          <p className="text-sm text-stone-600 leading-[1.9]">
            <strong>合いやすい状況</strong>：収入や保険の切れ目をつくりたくない<br />
            <strong>確かめること</strong>：新しい職場の条件を、書面で確かめる<br />
            <strong>注意点</strong>：決まるまでの時間が読みにくい
          </p>
        </FoldItem>
        <FoldItem label="次を決めずに退職する">
          <p className="text-sm text-stone-600 leading-[1.9]">
            <strong>どんな方法か</strong>：退職後の生活費や保険、体調面の見通しを確認したうえで、次の仕事を探す時間を確保する<br />
            <strong>確かめること</strong>：「退職日を決める前のチェック」の項目<br />
            <strong>注意点</strong>：次が決まるまでの長さは、人によって違う
          </p>
        </FoldItem>
      </FoldGroup>
      <p>
        研究では、失業中の人に心の不調が多いことが報告されています。一方、スウェーデンの正規雇用の人を2年間調べた研究では、合わない職場にいて、ほかに仕事もないと感じ続けている人の健康状態がよくないと報告されています。
      </p>
      <p>
        この2つは、調べた人も方法も違います。どちらがよいかを比べることも、一人ひとりがこの先どうなるかを予測することもできません。どちらも、あなたにとっての正解を決めるものではありません。
      </p>

      <h2>相談できる場所</h2>
      <ul>
        <li><strong>ハローワーク</strong>：仕事探し、失業給付、職業訓練。</li>
        <li><strong>総合労働相談コーナー</strong>（労働局・労働基準監督署など）：退職、配置転換、賃金、いじめなどの困りごと。無料で、予約はいりません。</li>
        <li><strong>加入している健康保険・市区町村の窓口</strong>：傷病手当金、保険料、年金、住民税、暮らしの相談。</li>
        <li><strong>会社の人事・産業医</strong>：休職の決まり、勤務の調整。産業医に話すときは、会社に伝わる内容を先に確認しておくとよいです。</li>
        <li><strong>医療機関</strong>：体や心の調子に変化があるとき。</li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        ※制度の内容は2026年12月30日に確認。制度は変わることがあります。手続きの前に、窓口で最新の条件を確かめてください。
      </p>
      <p className="text-xs text-stone-500 leading-relaxed">
        参考文献・参考資料:<br />
        求人倍率：<a href="https://www.mhlw.go.jp/content/11602000/001763944.pdf" target="_blank" rel="noopener noreferrer" className={LINK}>厚生労働省「一般職業紹介状況」職業別（2026年9月）</a><br />
        失業給付：<a href="https://www.hellowork.mhlw.go.jp/help/question05.html" target="_blank" rel="noopener noreferrer" className={LINK}>ハローワーク「雇用保険について」</a>、<a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" target="_blank" rel="noopener noreferrer" className={LINK}>離職理由の範囲</a>、<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html" target="_blank" rel="noopener noreferrer" className={LINK}>給付制限と教育訓練</a><br />
        健康保険：<a href="https://www.kyoukaikenpo.or.jp/benefit/voluntary_continuation/index.html" target="_blank" rel="noopener noreferrer" className={LINK}>協会けんぽ「任意継続」</a>、<a href="https://www.mhlw.go.jp/stf/newpage_21539.html" target="_blank" rel="noopener noreferrer" className={LINK}>厚生労働省「国民健康保険の加入・脱退」</a>、<a href="https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html" target="_blank" rel="noopener noreferrer" className={LINK}>日本年金機構「被扶養者の手続き」</a><br />
        傷病手当金：<a href="https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/" target="_blank" rel="noopener noreferrer" className={LINK}>協会けんぽ「傷病手当金」</a><br />
        国民年金：<a href="https://www.nenkin.go.jp/tokusetsu/taishoku_menjo.html" target="_blank" rel="noopener noreferrer" className={LINK}>日本年金機構「退職後の加入と免除・納付猶予」</a><br />
        住民税：<a href="https://www.pref.ibaraki.jp/somu/shichoson/zeisei/kyuyotokucho/documents/tokubetuchosyutebikir8.pdf" target="_blank" rel="noopener noreferrer" className={LINK}>茨城県・県内全市町村「特別徴収事務の手引」</a><br />
        職業訓練と家賃の補助：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien" target="_blank" rel="noopener noreferrer" className={LINK}>求職者支援制度</a>、<a href="https://sumakoma.mhlw.go.jp/organization/poverty_2-5" target="_blank" rel="noopener noreferrer" className={LINK}>住居確保給付金</a><br />
        相談先：<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className={LINK}>総合労働相談コーナー</a>、<a href="https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/index.html" target="_blank" rel="noopener noreferrer" className={LINK}>まもろうよ こころ</a><br />
        研究：Paul, K. I., & Moser, K. (2009). Unemployment impairs mental health: Meta-analyses. Journal of Vocational Behavior, 74, 264–282.<br />
        研究：Stengård, J., Bernhard-Oettel, C., Berntson, E., Leineweber, C., & Aronsson, G. (2016). Stuck in a job: being "locked-in" or at risk of becoming locked-in at the workplace and well-being over time. Work & Stress, 30(2), 152–172.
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

      <div className="my-4 p-4 rounded-xl bg-stone-50 border border-stone-200">
        <p className="text-xs font-medium text-stone-500 mb-2">合わせて読む</p>
        <ul className="space-y-1.5 text-sm">
          <li>・<Link to="/articles/helper-career-decision" className={LINK}>このまま続けるか、離れるかで迷っているとき</Link></li>
          <li>・<Link to="/articles/quit-job-cannot-say" className={LINK}>仕事を辞めたいのに言えない・引き止めが怖い</Link></li>
          <li>・<Link to="/articles/helper-leave-of-absence-hesitation" className={LINK}>休職するか迷うとき</Link></li>
        </ul>
      </div>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は、支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）と、公的資料・研究をもとに作成しています。医学的な診断や、個別の法律・制度の判断を行うものではありません。
      </div>
    </ArticleLayout>
  )
}

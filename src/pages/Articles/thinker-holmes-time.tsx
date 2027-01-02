import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { LineCtaFatigue } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "キャシー・ホームズとは、どんな人ですか?",
    a: "アメリカのカリフォルニア大学ロサンゼルス校(UCLA)で、時間の使い方と幸福の関係を研究している心理学者・行動科学者です。論文では、キャシー・モギルナー(Cassie Mogilner)の名前でも発表しています。2022年の著書『Happier Hour』で、研究の成果を一般向けに紹介しています。",
  },
  {
    q: "「時間の貧困」とは何ですか?",
    a: "やることが多すぎて、それをする時間が足りないと感じ続けている状態のことです。時間の研究では、時間の貧困は、幸福感の低さや健康、仕事の生産性の低さと関連することが報告されています(Giurge, Whillans, & West, 2020)。仕事だけでなく、家事や育児、家族のケアに追われることでも起こります。",
  },
  {
    q: "自由な時間は、多ければ多いほど幸せなのですか?",
    a: "そうとは限らない、という研究があります。アメリカの大規模な調査では、自由に使える時間が増えるほど幸福感は高まりましたが、1日およそ2時間を過ぎると横ばいになり、一方の調査では5時間を超えるあたりから下がる傾向が見られました(Sharifら, 2021)。ただし、これは平均的な傾向で、著者らも数字はおおよそのものだとしています。「1日2〜5時間を確保しなければならない」という目標ではありません。",
  },
  {
    q: "忙しくて、自分の時間がまったく取れません。どうすればいいですか?",
    a: "まず、時間が取れないのは自分の工夫が足りないからとは限らない、と考えてみてください。業務量や家庭の役割分担など、一人では変えられない条件が重なっていることがあります。そのうえで、余裕があれば、どの時間が自分で選んだ時間で、どの時間が役割のための時間かを、ざっくり振り返ってみてください。職場や家族と、負担の分け方を相談することも一つの方法です。眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、医療機関に相談してください。",
  },
]

const linkCls = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function ThinkerHolmesTime() {
  return (
    <ArticleLayout
      title="いつも時間が足りない支援職へ｜キャシー・ホームズ『Happier Hour』から読む、「時間の貧困」と時間の使い方【公認心理師】"
      description="時間が足りないと感じ続ける「時間の貧困」は、幸福感の低さと関連することが報告されています。自由な時間は多ければよいわけではない、という研究も手がかりに、仕事にも家のことにも追われる人が、時間の満足感を取り戻す視点を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/thinker-holmes-time"
      date="2026-10-21"
      tags={["self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        偉人・学者から学ぶ ｜ キャシー・ホームズ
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
        朝は家族の支度、日中は利用者対応と記録、夕方は残業。
        帰宅すれば家事や子どものこと、ときには親の介護の連絡。気づけばもう寝る時間。
        「自分の時間」と呼べるものが、一日のどこにもない。
        休日も、たまった用事を片づけるうちに終わってしまう——。
      </p>
      <p>
        足りないのは、時間の量だけでしょうか。
        時間はあるはずの休日でも、なぜか満たされない。
        この記事では、時間と幸福の関係を研究してきた心理学者<strong>キャシー・ホームズ</strong>の仕事を手がかりに、
        <strong>「自分のものだと感じられる時間」</strong>について考えます。
      </p>

      <h2>キャシー・ホームズと『Happier Hour』</h2>
      <p>
        ホームズは、カリフォルニア大学ロサンゼルス校(UCLA)で、
        人が時間をどう使い、それが幸福感とどう関わるのかを研究している心理学者・行動科学者です。
        論文では、キャシー・モギルナー(Cassie Mogilner)の名前でも発表しています。
        著書<strong>『Happier Hour』</strong>(2022年)で、研究の成果を一般向けに紹介しました。
      </p>
      <p>
        ホームズ自身も、仕事と子育てに追われ、時間が足りないと感じ続けていたことが、研究の出発点になったと語っています。
      </p>

      <h2>「時間の貧困」——忙しさだけではない、3つの感覚</h2>
      <p>
        やることが多すぎて、それをする時間が足りないと感じ続ける状態は、<strong>時間の貧困</strong>と呼ばれます。
        時間の研究では、時間の貧困が、幸福感の低さや健康、仕事の生産性の低さと関連することが報告されています(Giurge, Whillans, & West, 2020)。
      </p>
      <p>
        ここからは記事としての整理です。時間の貧困は、ただ忙しいことだけを指すのではないように思います。
        次のような感覚に、心当たりはないでしょうか。
      </p>
      <div className="card">
        <ul className="space-y-2 text-sm text-stone-600 leading-[1.9]">
          <li><strong className="text-stone-700">追われている感覚</strong>：一つ終わっても、次のやることがすでに待っている。</li>
          <li><strong className="text-stone-700">選べない感覚</strong>：時間の使い方を決めているのが、自分ではなく、仕事の予定や家族の都合。</li>
          <li><strong className="text-stone-700">休んでも離れない感覚</strong>：横になっていても、明日の段取りや連絡のことが頭から消えない。</li>
        </ul>
      </div>

      <h2>自由な時間は、多ければいいわけではない——研究でわかっていること</h2>
      <p>
        ホームズ(論文の表記はモギルナー)も共著者に加わった研究に、自由に使える時間と幸福感の関係を調べたものがあります(Sharif, Mogilner, & Hershfield, 2021)。
        ここでの「自由に使える時間」は、楽しみや自分にとって価値のあることのために使う時間を指します。
      </p>
      <p>
        アメリカの2つの大規模な調査(働く人約1万4千人、働いていない人も含む約2万2千人)を分析したところ、
        自由な時間が増えるほど幸福感は高まりましたが、<strong>1日およそ2時間を過ぎると横ばいになりました</strong>。
        さらに一方の調査では、<strong>5時間を超えるあたりから、幸福感が下がる傾向</strong>が見られました。
      </p>
      <p>
        続くオンライン実験では、参加者に「毎日の自由時間が15分／3.5時間／7時間ある生活」を想像してもらい、気持ちを答えてもらいました。
        15分の条件では、ストレスの高さとともに満足感が低くなりました。
        7時間の条件でも満足感がやや低い傾向があり、そこには「何かを生み出せていない」という感覚が関わっていました。
        ただし、7時間あっても、その時間を目的のあること(研究では「生産的」な活動と表現)に使うと想像した場合には、満足感の低下は見られませんでした。
        また、調査のデータでは、人と過ごす自由時間は、多くても幸福感が下がる傾向は見られませんでした。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">この研究でわかったこと</p>
        <p className="text-sm text-stone-600 leading-[1.9] mb-3">
          アメリカの人々では、自由な時間が少なすぎても、多すぎても、幸福感がやや低い傾向が見られたこと。
        </p>
        <p className="text-sm font-medium text-stone-700 mb-2">気をつけたいこと</p>
        <ul className="space-y-1 text-sm text-stone-600 leading-[1.9]">
          <li>・「2時間」「5時間」は、著者らもおおよその目安としている数字で、全体の効果は小さいものでした。<strong className="text-stone-700">確保すべき目標の時間ではありません。</strong></li>
          <li>・調査は時間と幸福感の関連を見たもので、実験は「想像した生活」についての回答です。</li>
          <li>・アメリカのデータで、日本の働き方や、支援の仕事にそのまま当てはまるかは確かめられていません。</li>
          <li>・自分で選んだ自由時間と、望まずに増えた時間(仕事を失ったときなど)の違いは、調べられていません。</li>
        </ul>
      </div>

      <h2>足りないのは、「自分で選んだ」と感じられる時間</h2>
      <p>
        ここからは、研究を手がかりにした記事としての考えです。
      </p>
      <p>
        研究が示したのは、時間の量だけで満足感が決まるわけではない、ということでした。
        そう考えると、時間に追われる人に足りないのは、時間そのものだけでなく、
        <strong>「これは自分で選んで使っている」と感じられる時間</strong>なのかもしれません。
        同じ30分でも、頼まれた用事の30分と、自分で選んだ30分とでは、残る感覚が違います。
      </p>
      <p>
        一方で、「自由時間は有意義に使うべき」と受け取る必要はありません。
        研究で「生産的」な使い方が効いていたのは、自由時間がとても多い場合の話です。
        時間が足りない人が、わずかな休みまで成果を求めると、休みが新しい義務になってしまいます。
        (<Link to="/articles/thinker-pieper-leisure" className={linkCls}>休みの日も「役に立つ自分」をやめられない(ピーパーから読む)</Link>も、この点を扱っています)
      </p>

      <h2>支援職に置き換えると——時間の貧困に陥りやすい仕事</h2>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 自分の時間が、他人の時間で埋まる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援の仕事は、利用者の予定、急な対応に合わせて動くことが多い仕事です。
          家に帰っても、家事や育児、家族のケアの段取りが続く。
          職場でも家庭でも、誰かのための時間が一日を埋め、自分で選べる時間がなくなっていきます。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 休日も「用事」で終わる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          やっと取れた休日も、平日にできなかった家事や手続きで終わってしまう。
          体は休んでいても、心が満たされる時間にはなっていません。
          (<Link to="/articles/helper-cannot-rest-on-days-off" className={linkCls}>支援職は休みの日も休まらない</Link>もあわせてどうぞ)
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 時間がないことが、当たり前になる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          忙しさが続くと、時間がないことに慣れてしまい、自分が時間の貧困に陥っていることにさえ気づかなくなります。
          (<Link to="/articles/tired-but-cannot-rest" className={linkCls}>疲れているのに休めない</Link>も参考になります)
        </p>
      </div>

      <LineCtaFatigue />

      <h2>時間の満足感を取り戻す工夫</h2>
      <p>
        時間そのものを増やすのは難しくても、使い方と受け止め方で、満足感が変わる余地はあります。
        ここでは、研究や著作の考え方をもとにした工夫を紹介します。どれも、できそうなものだけで十分です。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① どの時間が「自分で選んだ時間」か、ざっくり見る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          細かく記録しなくてもかまいません。
          昨日一日を思い出して、「自分で選んだ時間」と「役割のための時間」に、おおまかに分けてみます。
          選んだ時間が少ないとわかるだけでも、疲れの理由が少し見えやすくなります。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 休日を「旅行のように」過ごしてみる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          ホームズ(モギルナー)らの実験では、週末を「旅行中のように」過ごすよう意識した人は、そうでない人に比べて、月曜日の幸福感がやや高い結果になりました。
          研究では、目の前のことに気持ちを向けていたことが、違いの中心だったと説明されています(West, Mogilner, & DeVoe, 2021)。
          遠出をしなくても、近所の行ったことのない道を歩くくらいで十分です。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 短い「自分で選ぶ時間」を、先に決めておく</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          空いたら使う、ではなく、短くても先に予定として置いておく方法です。
          確保できない週があっても、失敗ではありません。
        </p>
      </div>

      <h2>この考え方の限界</h2>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">工夫だけでは、時間は生まれない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          業務量そのものが多すぎる職場や、家事・育児・介護の役割が一人に偏っている家庭では、使い方を工夫しても自由な時間は生まれません。
          時間の貧困は、本人の時間管理の問題だけではなく、仕事や家庭の分担の問題でもあります。
          職場の体制や家庭の役割分担を見直すことが、必要になる場合もあります。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">研究の数字は、目標ではない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「1日2時間」といった数字は、アメリカの多くの人のデータから見えたおおよその傾向で、誰にでも当てはまる正解ではありません。
          数字を守ることより、自分で選んだと感じられる時間が少しでもあるかに目を向けてみてください。
        </p>
      </div>
      <p>
        自分の時間を、頼まれるままに人へ差し出してしまう構造については、
        <Link to="/articles/thinker-seneca-time" className={linkCls}>セネカ『人生の短さについて』から読む回</Link>で扱っています。
      </p>

      <h2>明日からできること</h2>
      <p className="text-sm text-stone-500">どれか一つ、気が向いたものだけでかまいません。</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 今日の「自分で選んだ時間」を一つ思い出す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          寝る前に、今日いちばん「自分で選んだ」と感じた時間を一つだけ思い出します。
          なかった日は、なかったと気づくだけで十分です。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 「やらなくていいこと」を一つ決める</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          満足感が低く、やめても大きく困らないことを一つ選び、今週は手放してみます。
          空いた時間は、何もしない時間にしてもかまいません。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 次の休日を、小さな旅行にする</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          近所の行ったことのない道を歩く、いつもと違う店でお茶を飲むなど、休日に小さな「旅気分」を取り入れます。
          (<Link to="/articles/thinker-vanderbilt-beginners" className={linkCls}>ヴァンダービルトの「初心者に戻る」の回</Link>もあわせてどうぞ)
        </p>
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

      <h2>関連する記事</h2>
      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700 mb-2">この記事とつながるテーマ</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-cannot-rest-on-days-off" className={linkCls}>支援職は休みの日も休まらない</Link></li>
          <li>・<Link to="/articles/tired-but-cannot-rest" className={linkCls}>疲れているのに休めない</Link></li>
          <li>・<Link to="/articles/thinker-russell-fatigue" className={linkCls}>「自分がいないと回らない」は疲れのサイン(ラッセルから読む)</Link></li>
          <li>・<Link to="/articles/thinker-frankl-existential-vacuum" className={linkCls}>休日になると心が空っぽになる理由(フランクルから読む)</Link></li>
          <li>・<Link to="/articles/thinker-seneca-time" className={linkCls}>お金は分けないのに、人生は分け与えている(セネカから読む)</Link></li>
        </ul>
        <p className="text-xs text-stone-400 pt-2">
          「偉人・学者から学ぶ」シリーズは、<Link to="/articles" className={linkCls}>心理記事一覧</Link>の「知る・理解する」→「偉人・学者から」にまとめています。
        </p>
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">いつも時間に追われている方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          {whenOpen("自分のための時間を、取り戻す相談を", "自分で選べる時間を、少しずつ取り戻すために")}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          {whenOpen(
            "何に時間を奪われ、何を大切にしたいのか。働き方も含めて、一緒に整理していきます。",
            "現在、いしずえでは新規のご相談を休止しています。時間の負担が続くときは、職場の上司や同僚、家族など、負担の分け方を話せる相手に相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="recovery" exclude={["/articles/thinker-holmes-time"]} />

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：Holmes, C.（2022）Happier Hour: How to Beat Distraction, Expand Your Time, and Focus on What Matters Most. ／ Sharif, M. A., Mogilner, C., & Hershfield, H. E.（2021）Having too little or too much time is linked to lower subjective well-being. Journal of Personality and Social Psychology. https://doi.org/10.1037/pspp0000391 ／ West, C., Mogilner, C., & DeVoe, S. E.（2021）Happiness from treating the weekend like a vacation. Social Psychological and Personality Science. ／ Giurge, L. M., Whillans, A. V., & West, C.（2020）Why time poverty matters for individuals, organisations and nations. Nature Human Behaviour, 4, 993–1003.
      </p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事はホームズらの研究と著作の考え方を筆者が要約したもので、著作や論文からの直接の引用は行っていません。本記事は心理学の研究を手がかりに支援職の心理を解説するもので、医学的な診断や治療に代わるものではありません。
      </div>
    </ArticleLayout>
  )
}

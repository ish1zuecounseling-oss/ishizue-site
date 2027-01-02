import type { ReactNode } from "react"
import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "上司の厳しい指導はパワハラになりますか？",
    a: "厳しいというだけでは決まりません。客観的に見て業務上必要かつ相当な範囲で行われる適正な指導は、パワハラには当たらないとされています。一方で、内容が業務に関することでも、人前での大声の威圧的な叱責を繰り返すなど、言い方や頻度・継続性によっては当たる可能性があります。自分で結論を出さず、起きたことを記録して相談先で整理してもらってください。",
  },
  {
    q: "証拠がなくても相談できますか？",
    a: "できます。厚生労働省の指針は、事業主に対し、パワハラに当たるか微妙な場合でも広く相談に対応するよう求めています。完璧な証拠がそろっていなくても、思い出せる範囲のメモがあれば相談の助けになります。社外の総合労働相談コーナーも、無料・予約不要で相談できます。",
  },
  {
    q: "自分が気にしすぎなだけかもしれません。",
    a: "法律上パワハラに当たるかどうかと、あなたがつらさを感じていることは別の問いです。法的な判断は「平均的な労働者の感じ方」を基準に相談先などが行うもので、あなたが一人で決める必要はありません。体調や仕事に影響が出ているなら、それだけで相談する理由になります。",
  },
  {
    q: "相談したら職場で不利になりませんか？",
    a: "指針は、相談したことなどを理由に解雇その他の不利益な取扱いをされないことを定め、労働者に知らせるよう事業主に求めています。それでも社内では話しにくい場合は、社外の総合労働相談コーナーなどに先に相談してもかまいません。",
  },
  {
    q: "同僚や部下からの言動もハラスメントになりますか？",
    a: "なり得ます。パワハラの「優越的な関係」には、上司だけでなく、業務に必要な知識や経験を持つ同僚・部下の言動や、同僚・部下が集団で行い抵抗しにくいものも含まれるとされています。",
  },
  {
    q: "利用者からの暴言は、どこに相談すればよいですか？",
    a: "まず職場の上司や相談窓口に、一人で抱えずに伝えてください。厚生労働省の介護現場向けマニュアルは、利用者や家族からのハラスメントは職員が我慢するべきものではないとしています。2026年10月からは、顧客等からのハラスメント(カスタマーハラスメント)への対策も事業主の義務になりました。職場で対応されない場合は、総合労働相談コーナーにも相談できます。",
  },
]

const linkCls = "underline underline-offset-2 text-stone-600 hover:text-stone-900"
const extCls = "underline underline-offset-2 text-stone-600 hover:text-stone-900 break-all"

type Scene = {
  title: string
  example: string
  organize: string
  legal: ReactNode
}

const SCENES: Scene[] = [
  {
    title: "「指導」と「叱責」",
    example: "申し送りの場で、記録の不備を毎回ほかの職員の前で大声で指摘される。「何度言えば分かるの」「向いてないんじゃない」と続く。",
    organize: "指摘の中身(業務に関することか)と、言い方(人前か、声の大きさ、時間の長さ、人柄への言及があるか)を分けて書き出します。",
    legal: <>指針は「精神的な攻撃」の該当すると考えられる例に「他の労働者の面前における大声での威圧的な叱責を繰り返し行うこと」を挙げています。一方、該当しないと考えられる例として「遅刻など社会的ルールを欠いた言動が見られ、再三注意してもそれが改善されない労働者に対して一定程度強く注意をすること」も挙げています。中身が業務のことでも、言い方・頻度・継続性が考慮されます。</>,
  },
  {
    title: "「冗談」と「侮辱」",
    example: "容姿や年齢についての「いじり」が続き、笑って流すしかない。やめてほしいと言うと「冗談なのに」と返される。",
    organize: "いつ、誰の前で、何と言われたか。やめてほしいと伝えたことがあるか、その後どうなったか。",
    legal: <>相手が「冗談のつもり」だったかどうかだけでは判断されません。侮辱やひどい暴言は「精神的な攻撃」の類型に含まれます。性的な内容であれば、セクシュアルハラスメントという別の類型として扱われます。</>,
  },
  {
    title: "特定の職員だけへの強い叱責や扱いの差",
    example: "同じミスでも、ほかの職員は口頭の注意で終わるのに、自分だけ別室に呼ばれて長時間叱られる。",
    organize: "同じ立場の人と比べて、どんな差があるかを日付と内容で並べます。自分にも改善を求められている点があれば、それも一緒に書いておいてかまいません。",
    legal: <>判断では、言動の態様・頻度・継続性や、行為者との関係性に加えて、言動を受けた側の問題行動の有無や内容も含めた経緯が総合的に考慮されます。「自分にも非があったから仕方ない」と一人で片付けず、両方を相談先に持っていってください。</>,
  },
  {
    title: "「業務上の指示」と「過大な要求」",
    example: "人が減ったまま補充されず、一人では回らない量の記録や送迎が続く。終わらないと「みんなやっている」と言われる。",
    organize: "業務の量と時間、誰からどんな指示があったか、相談したときの返事を残します。",
    legal: <>「過大な要求」の類型は、業務上明らかに不要なことや遂行不可能なことの強制、仕事の妨害を指します。人手不足による負担がそれに当たるかどうかは状況によりますが、当たらない場合でも、職場の体制の問題として相談してよい事柄です。</>,
  },
  {
    title: "「チームワーク」と同調圧力、情報共有からの除外",
    example: "勤務変更の連絡が自分にだけ届かず、知らずに出勤して注意された。会議のあとの打ち合わせにも呼ばれなくなった。",
    organize: "業務に必要な情報が届かなかった日と内容、誰が知っていたかを書いておきます。",
    legal: <>無視や仲間外し、隔離は「人間関係からの切り離し」の類型です。指針は該当すると考えられる例に「一人の労働者に対して同僚が集団で無視をし、職場で孤立させること」を、該当しないと考えられる例に「新規に採用した労働者を育成するために短期間集中的に別室で研修等の教育を実施すること」を挙げています。</>,
  },
  {
    title: "「関心」と「監視」、休日の連絡や私的なことへの立ち入り",
    example: "休みの日にも業務の連絡が続き、返さないと翌日責められる。家族のことや体調を、職場で詳しく聞かれる。",
    organize: "連絡が来た時間帯と内容、返信を求められた形、私的なことを聞かれた場面を残します。",
    legal: <>私的なことに過度に立ち入ることは「個の侵害」の類型です。指針は該当すると考えられる例として「労働者を職場外でも継続的に監視したり、私物の写真撮影をしたりすること」などを挙げています。</>,
  },
]

export default function HelperHarassmentGrayZone() {
  return (
    <ArticleLayout
      title="支援職が知っておきたいハラスメントのグレーゾーン判断とは｜「これってハラスメント？」と感じたときの整理の仕方"
      description="「これってハラスメント？」と迷うとき、自分で白黒を決めなくて大丈夫です。法律での考え方、場面ごとの整理の問い、記録の残し方、相談先を、支援職の職場の場面に沿ってまとめます。"
      url="https://www.ishizue-counseling.jp/articles/helper-harassment-gray-zone"
      date="2026-03-29"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        白黒を自分で決めなくていい。起きたことを整理して、相談に持っていける形にするための記事です。
      </p>

      <h2>「これってハラスメント？」と迷うとき、まず知っておきたいこと</h2>
      <p>現場で、こんな声を聞くことがあります。</p>
      <div className="card space-y-2">
        <p>「上司の言い方がきつくて傷つくけど、指導の範囲なのかもしれない」</p>
        <p>「同僚の一言が気になるけど、冗談のつもりかもしれないし、自分が気にしすぎなのかも」</p>
        <p>「『みんなのためを思って言っている』と言われると、反論できない」</p>
        <p>「これをハラスメントと言ったら、大げさだと思われそうで言い出せない」</p>
        <p>「はっきりしない分、誰にも相談できなくて一人で抱えてしまっている」</p>
      </div>
      <p>この記事は、あなたが自分でハラスメントかどうかを認定するためのものではありません。起きていることを具体的に整理し、誰かに相談できる形にするためのものです。</p>
      <p>先に一つだけ。<strong>法律上ハラスメントに当たるかどうかと、あなたが傷ついたり消耗したりしていることは、別の問題です。</strong>法的な結論が出るまで、自分のつらさを後回しにする必要はありません。</p>
      <p>厚生労働省の調査では、過去3年間に職場でパワハラを受けたと答えた人は19.3%でした。受けた後の行動は「何もしなかった」が最も多くなっています。迷ったまま一人で抱えることは、珍しいことではありません。</p>

      <h2>法律ではどう考えられているか</h2>
      <p>職場のパワーハラスメントは、厚生労働省の指針で、次の3つの要素を<strong>すべて</strong>満たすものとされています。</p>
      <div className="card">
        <ol className="text-sm text-stone-600 leading-[1.9] space-y-1 list-none pl-0">
          <li><strong className="text-stone-800">①</strong> 優越的な関係を背景とした言動であること</li>
          <li><strong className="text-stone-800">②</strong> 業務上必要かつ相当な範囲を超えたものであること</li>
          <li><strong className="text-stone-800">③</strong> 労働者の就業環境が害されること</li>
        </ol>
      </div>
      <p>「優越的な関係」には、上司だけでなく、業務に必要な知識や経験を持つ同僚・部下や、集団で行われて抵抗しにくい場合も含まれます。また、客観的に見て業務上必要かつ相当な範囲で行われる適正な指導は、パワハラには当たらないとされています。</p>
      <p>判断では、言動の目的や経緯、言い方・頻度・継続性、当事者の関係などが総合的に考慮されます。基準とされるのは「平均的な労働者の感じ方」、つまり同じ状況で社会一般の労働者が、働く上で見過ごせない支障があると感じるかどうかです。相手に悪意があったかどうかは、要件に含まれていません。</p>
      <p>この3つの要素を使って、あなたが自分で結論を出す必要はありません。判断は職場の相談窓口や労働局などが行うものです。ここで知っておきたいのは、「不快だったら必ずパワハラ」でも「はっきりしないなら問題ではない」でもない、ということです。</p>

      <h2>職場でよくある場面と、整理の手がかり</h2>
      <p>次の場面は、考える手がかりとしての例です。同じような場面でも、状況によって判断は変わります。ここに当てはまるから必ずハラスメント、というものではありません。ただ、どれも相談の対象になり得ます。</p>

      <div className="my-5 space-y-3">
        {SCENES.map((s, i) => (
          <div key={s.title} className="rounded-2xl border border-stone-200 overflow-hidden">
            <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
              <p className="text-[11px] text-stone-500 tracking-wider mb-0.5">場面{i + 1}</p>
              <p className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>{s.title}</p>
            </div>
            <div className="p-4 text-sm text-stone-600 leading-[1.9] space-y-3">
              <p className="text-stone-700">たとえば：{s.example}</p>
              <div>
                <p className="text-xs font-medium text-stone-700 mb-1">整理するとよいこと</p>
                <p className="text-xs">{s.organize}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-stone-700 mb-1">法的な判断で考慮される点</p>
                <p className="text-xs">{s.legal}</p>
              </div>
              {i === 2 && (
                <p className="text-xs text-stone-500">チームの中で一人に責めが集まる構造については、<Link to="/articles/thinker-girard-scapegoat" className={linkCls}>「なぜチームの中で一人が責められるのか」</Link>でも扱っています。</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <h2>「気にしすぎかも」と思うとき</h2>
      <p>「大げさだ」「そんなつもりじゃない」と繰り返し言われると、自分の感じ方のほうが間違っているように思えてきます。けれど、法律上どう判断されるかと、あなたが受けている影響は、別々に考えてかまいません。</p>
      <p>その人と会う前に体がこわばる、メッセージの通知を見るだけで気分が沈む、言い返せずに固まってしまう。こうした体や気持ちの反応は、「弱さ」ではなく、今の自分の状態を知るための情報です。その場で固まってしまう反応については<Link to="/articles/fight-flight-freeze" className={linkCls}>「闘争・逃走・凍りつき反応とは？」</Link>で詳しく説明しています。</p>
      <p>また、言いにくさや迷いは、あなた一人の性格だけから来るものではありません。上下関係がはっきりしている、人が足りずに余裕がない、「支援者なら我慢するもの」という空気がある。こうした職場の側の事情も、声を上げにくくします。</p>

      <h2>自分の状況を整理する問い</h2>
      <p>すべてに答える必要はありません。思いついたものだけ書き出すだけでも、相談のときの材料になります。</p>
      <div className="card">
        <ol className="text-sm text-stone-600 leading-[1.9] space-y-2 list-none pl-0">
          <li><strong className="text-stone-800">1.</strong> いつから、どのくらいの頻度で起きていますか。</li>
          <li><strong className="text-stone-800">2.</strong> 何を言われたり、されたりしましたか。どんな言い方でしたか。</li>
          <li><strong className="text-stone-800">3.</strong> 人前でしたか、個別でしたか。どのくらいの時間続きましたか。</li>
          <li><strong className="text-stone-800">4.</strong> 同じ立場のほかの職員と比べて、扱いに差はありますか。</li>
          <li><strong className="text-stone-800">5.</strong> 仕事や体調に、どんな影響が出ていますか(眠り、食欲、出勤前の体の反応など)。</li>
          <li><strong className="text-stone-800">6.</strong> 誰かに相談したことはありますか。そのとき、どんな対応でしたか。</li>
        </ol>
      </div>

      <h2>記録の残し方</h2>
      <p>記録は完璧でなくてかまいません。あとから思い出せる範囲で、残せるときに残しておけば十分です。</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">残しておくとよいこと</p>
        <ul className="text-sm text-stone-600 leading-[1.9] space-y-1">
          <li>・日時と場所</li>
          <li>・相手と、その場にいた人</li>
          <li>・言われたこと、されたこと(できればそのままの言葉で)</li>
          <li>・その場の状況や、前後の経緯</li>
          <li>・自分の反応と、その後の体調や仕事への影響</li>
          <li>・関係するメールやメッセージ(消さずに保存しておく)</li>
          <li>・相談した日時、相手、そのときの対応</li>
        </ul>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">手帳やスマートフォンのメモに、日付を付けて書いておくだけで十分です。録音については扱いに注意が必要な場合もあるため、迷うときは相談先で確かめてください。</p>

      <h2>相談するときに知っておきたいこと</h2>
      <p>パワハラの防止は、個人の我慢に任されているものではありません。事業主には、相談に応じる体制を整えることや、相談したことなどを理由に解雇その他の不利益な取扱いをしないと定めて知らせることが求められています。指針は、パワハラに当たるか微妙な場合であっても広く相談に対応するよう求めています。証拠が完璧にそろっていなくても、相談してかまいません。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">職場の中で</p>
          <p className="text-stone-600 leading-[1.9]">社内の相談窓口、人事担当、信頼できる上司や同僚。相手が直属の上司なら、その上の上司や別部署の窓口でもかまいません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">職場の外で</p>
          <p className="text-stone-600 leading-[1.9]">各都道府県の労働局や労働基準監督署にある<strong>総合労働相談コーナー</strong>では、パワハラやいじめ・嫌がらせを含む相談を、無料・予約不要で、面談か電話で受け付けています(<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className={extCls}>厚生労働省：総合労働相談コーナーのご案内</a>)。公務員の方は、人事委員会などの別の窓口が担当します。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">体や心の不調があるとき</p>
          <p className="text-stone-600 leading-[1.9]">眠れない、食べられない、出勤前に体が動かないといった状態があるときは、期間にかかわらず、医療機関にも相談してください。</p>
        </div>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">相談の順番に決まりはありません。社内で話しにくければ、先に社外に相談してもかまいません。被害が長く続いたときの心の影響や、相談先のくわしい一覧は<Link to="/articles/harassment-prolonged-structure" className={linkCls}>「ハラスメント被害が長期化する構造」</Link>にまとめています。</p>

      <h2>利用者や家族からの言動の場合</h2>
      <p>ここまでの話は、主に上司や同僚からの言動についてです。利用者や家族からの暴言・暴力は、考え方や対応の枠組みが少し違います。</p>
      <p>厚生労働省の介護現場向けのマニュアルは、利用者や家族からのハラスメントは職員が我慢するべきものではなく、少しでも感じたら一人で抱えずに上長に報告・相談するよう伝えています。認知症などの症状による行為は、ハラスメントとしてではなく医療的なケアとして対応する、という考え方も示されています。また2026年10月1日からは、施設の利用者などを含む顧客等からのハラスメント(カスタマーハラスメント)への対策が、事業主の義務になりました。</p>
      <p>支援する立場だからといって、傷つきを我慢しなければならないわけではありません。利用者からの言動でのつらさについては<Link to="/articles/client-aggression" className={linkCls}>「利用者からの暴言・暴力がつらい」</Link>で詳しく扱っています。</p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">相談しても状況が変わらず、職場を離れることを考え始めたときは、<Link to="/articles/helper-guilt-about-leaving" className={linkCls}>「支援職が感じる『辞めることへの罪悪感』とは」</Link>も参考にしてください。</p>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">「これってハラスメント？」を一人で抱えなくて大丈夫です</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          {whenOpen("起きていることを整理したい方へ", "一人で抱えないために")}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          {whenOpen(
            "職場で起きていることや、そのときの気持ちを、言葉にして整理する場としてご利用いただけます。法的な判断や職場との交渉はできませんが、相談先に持っていくための整理をお手伝いします。",
            "現在、いしずえでは新規のご相談を休止しています。今のつらさは、社内の相談窓口や信頼できる人、総合労働相談コーナー、医療機関など、今話せる相手に相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状況を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">命の危険が差し迫っているとき</p>
        <p className="leading-relaxed mb-3"><EmergencyText /></p>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <p className="leading-relaxed mb-1">「消えてしまいたい」と感じるときは、ひとりで抱えずに今すぐ相談してください。</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>

      <p className="text-xs text-stone-400 leading-relaxed mt-6">
        参考：厚生労働省「事業主が職場における優越的な関係を背景とした言動に起因する問題に関して雇用管理上講ずべき措置等についての指針」(令和2年厚生労働省告示第5号) ／ 厚生労働省「令和5年度 職場のハラスメントに関する実態調査」 ／ 厚生労働省「総合労働相談コーナーのご案内」 ／ 厚生労働省「あかるい職場応援団」 ／ 厚生労働省「介護現場におけるハラスメント対策マニュアル」(令和4年3月改訂) ／ 厚生労働省「従業員を守るために ― カスタマーハラスメント対策の新ルール」
      </p>
    </ArticleLayout>
  )
}

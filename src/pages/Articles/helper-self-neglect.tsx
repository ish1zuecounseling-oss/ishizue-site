import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"

const FAQ_ITEMS = [
  {
    q: "忙しくて行けないのは、自分の管理が足りないからですか。",
    a: "それだけで決めることはできません。診療時間に抜けられない、代わりがいないといった、本人だけでは変えられない事情もあります。",
  },
  {
    q: "受診して、たいしたことがなかったら迷惑になりませんか。",
    a: "受診する前に、たいしたことがないかどうかを自分で見分けるのは難しいものです。気になる不調があるときは、受診してください。",
  },
  {
    q: "市販薬で様子を見ていてもいいですか。",
    a: "市販薬を使っても良くならないとき、くり返し必要になるときは、医師か薬剤師に相談してください。薬で楽になっても、原因が分かったわけではありません。",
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

export default function HelperSelfNeglect() {
  return (
    <ArticleLayout
      title="「病院、そのうち行こう」と思ったまま｜支援職が受診まで進めないとき"
      description="具合が悪いことには気づいている。でも、勤務の都合や、受診をためらう気持ちがあり、気づけば次の月になっている。体の不調があるのに受診まで進めない事情を、仕事の条件と本人の気持ちに分けて整理します。急いで受診したほうがよいときの案内もあります。"
      url="https://www.ishizue-counseling.jp/articles/helper-self-neglect"
      date="2026-10-09"
      tags={["burnout", "self-function", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p>
        来月の勤務表が出た。平日の休みは、二日。片方は家の用事で、もう片方は会議が入っている。
      </p>
      <p>
        「病院、そのうち行こう」。そう思って、勤務表を閉じる。先月も、同じことを思っていた。
      </p>
      <p>
        これは、説明のために作った場面です。体の不調に気づいていても、受診まで進まないまま、日が過ぎることがあります。
      </p>
      <p>
        この記事では、そこにある事情を、仕事の条件と本人の気持ちの両方から整理します。診断や治療の代わりになるものではありません。
      </p>

      <h2>急いで受診するとき</h2>
      <div style={{ ...PANEL, marginBottom: 24 }}>
        <p>
          <strong>次のようなときは、仕事の途中でも、すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <ul>
          <li>急に息が切れる、息が苦しい</li>
          <li>胸や背中が、急に激しく痛む</li>
          <li>胸の真ん中が、締めつけられる、押されるように痛み、2〜3分続いている</li>
          <li>動悸と一緒に、胸の痛みや息切れがある、冷や汗が出る、気を失った</li>
          <li>意識がもうろうとしている</li>
          <li>急に、支えなしでは立てないくらいふらつく</li>
        </ul>
        <p>
          ここに書いていなくても、いつもと明らかに様子が違うときは、ためらわないでください。
        </p>
        <p>
          動悸がおさまらずに続いているとき、動悸と一緒にふらつきがあるときは、胸の痛みや息切れがなくても、すぐに救急の医療機関を受診してください。短時間でおさまっても、くり返す場合は早めに受診してください。
        </p>
        <p>
          救急車を呼ぶか迷うときは、<strong>#7119</strong>に電話で相談できます（使えない地域があります）。119番の症状があるときは、#7119に相談せず、すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。
        </p>
      </div>

      <h2>受診まで進まない事情</h2>
      <p>
        「忙しいから」の一言の中に、いくつかの事情が重なっていることがあります。三つに分けてみます。筆者が整理のために分けたもので、研究で決まった分類ではありません。
      </p>
      <div style={{ marginBottom: 24 }}>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>仕事のこと</strong></p>
          <p style={{ margin: 0 }}>病院が開いている時間は、勤務中。途中で抜けると、代わりに入る人がいない。</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>職場のこと</strong></p>
          <p style={{ margin: 0 }}>休みたいと言い出しにくい。受診のために抜けたいとき、誰に言えばよいのか決まっていない。</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>本人のこと</strong></p>
          <p style={{ margin: 0 }}>たいしたことはないと思う。悪い病気が見つかるのが怖い。お金や、待ち時間が気になる。</p>
        </div>
      </div>
      <p>
        どれか一つとは限りません。「たいしたことはない」と思っているうちに、行ける日がなくなることもあります。
      </p>
      <p>
        そう思うのは、健康への意識が足りないからだ、と決めることはできません。
      </p>

      <h2>仕事の条件と、気持ちを分けてみる</h2>
      <p>
        同じ「行けていない」でも、必要なことは違います。
      </p>
      <p>
        たとえば、勤務を抜けられない人に「気持ちを切り替えて」と言っても、抜ける時間は生まれません。検査の結果が怖い人は、休みが取れても、予約の電話の前で止まるかもしれません。
      </p>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        抜ける時間がないことは、本人の気持ちだけでは変えられません。怖さがあることも、責められることではありません。
      </p>
      <p>
        二つは重なることもあります。きれいに分けられなくても、かまいません。
      </p>

      <h2>研究で分かっていること、分からないこと</h2>
      <p>
        受診しなかった理由を聞いた調査では、忙しさも、「たいしたことない」という見方も出てきます。
      </p>
      <p>
        ただ、調査によって、聞いた相手も場面も違います。今回確認した範囲では、日本の介護・福祉の職員を対象に、受診の先延ばしと人手不足の関係を直接調べた研究は、確認できていません。
      </p>
      <Fold label="受診しなかった理由を調べた研究">
        <p style={{ margin: "0 0 4px" }}><strong>日本の18歳以上の人への調査</strong></p>
        <p>
          2017年の全国調査では、受診や治療が必要だと思ったのに、しなかったことがある人に、理由を聞いています。最も多かったのは「仕事など多忙で時間がなかったから」でした。受診しなかったことがある人のうち、6割あまりがこの理由を挙げています。調査に答えた人全体の6割ではありません（国立社会保障・人口問題研究所）。職業ごとの結果ではありません。
        </p>
        <p style={{ margin: "0 0 4px" }}><strong>製造業で働く人への調査</strong></p>
        <p>
          健康診断で再検査などが必要とされた人を対象にした調査では、受診しない理由として「たいしたことない」が最も多く挙がりました。残業の長さと受診には、はっきりした関連が見られていません（鈴木ほか, 2019）。大企業3社の結果で、健診のあとの受診についての調査です。
        </p>
        <p>
          二つは、どちらかが間違いということではありません。相手も、受診の場面も違います。
        </p>
        <p style={{ margin: "0 0 4px" }}><strong>スイスの開業医への調査</strong></p>
        <p>
          過去1年に自分の受診を見送った医師の多くが、仕事量の多さを理由に挙げていました（Cohidon et al., 2022）。国も働き方も違うので、日本の支援職にそのまま当てはめることはできません。
        </p>
      </Fold>

      <h2>受診を考えるとき</h2>
      <p>
        急ぐときに当てはまらなくても、不調が続いている、くり返す、だんだん悪くなる、生活や仕事に支障が出ているときは、医療機関を受診してください。
      </p>
      <p>
        「たいしたことがないかもしれない」という段階で、受診してかまいません。
      </p>
      <p>
        どの科に行けばよいか迷うときは、かかりつけの医療機関か、行こうとしている医療機関に、電話で聞いてみてください。
      </p>
      <p>
        気分の落ち込みや不安が続いているときは、心療内科や精神科も相談先になります。体の症状もある場合の受診先の考え方は、<Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき?</Link> で扱っています。
      </p>

      <h2>受診に向けて、調整できそうなこと</h2>
      <p>
        全部をする必要はありません。できそうなものがあれば、という例です。
      </p>
      <div style={{ ...PANEL, marginBottom: 24 }}>
        <ul>
          <li>勤務や生活の予定を見て、受診できそうな日があれば、候補にしておく</li>
          <li>勤務を調整できる人に、受診したいことを伝える</li>
        </ul>
        <p style={{ margin: "0 0 4px" }}><strong>使える言い方の例</strong></p>
        <p style={{ margin: "0 0 6px" }}>「受診したいので、◯日の午後を外していただけますか」</p>
        <p style={{ margin: "0 0 6px" }}>「通院で抜けたいときは、どなたに言えばよいですか」</p>
      </div>
      <p>
        伝えても、調整してもらえないことがあります。それは、伝え方のせいではありません。人に言い出すこと自体が難しいときは、<Link to="/articles/why-support-workers-cannot-ask-for-help" className={LINK}>支援職がなぜ相談できないのか</Link> で、相談しにくさの背景を扱っています。
      </p>
      <p>
        症状がつらいときや、悪くなっているときは、勤務の調整がつくのを待たずに受診してください。
      </p>

      <h2>職場ができること</h2>
      <p>
        「具合が悪いなら、病院に行ってね」と声をかけても、抜けられる体制がなければ、受診はできません。本人の外側で、変えられることがあります。
      </p>
      <ul>
        <li>受診で抜けるときに、誰が代わるかを先に決めておく</li>
        <li>受診したいときに、誰に言えばよいかを決めて、知らせておく</li>
        <li>病名を細かく聞かなくても、受診に必要な時間を調整できるようにする</li>
        <li>一日休まなくても受診できるように、時間単位の休みを検討する</li>
      </ul>
      <Fold label="休みの制度と、職場が使える相談先">
        <p style={{ margin: "0 0 4px" }}><strong>病気休暇</strong></p>
        <p>
          法律で決められた休みではなく、職場が独自に作る制度です。あるかどうか、給料が出るかどうかは、職場によって違います。就業規則で確認してください。
        </p>
        <p style={{ margin: "0 0 4px" }}><strong>時間単位の年次有給休暇</strong></p>
        <p>
          職場で労使協定が結ばれている場合に、年5日分までを時間単位で使える制度です。どの職場でも使えるわけではありません（厚生労働省）。
        </p>
        <p style={{ margin: "0 0 4px" }}><strong>地域産業保健センター</strong></p>
        <p>
          働く人が50人未満の事業場と、そこで働く人を対象に、健康診断の結果についての相談などを、無料で行っています。事前の申し込みが必要です。申し込み方や、誰が申し込めるかは、地域のセンターに確認してください（厚生労働省「こころの耳」）。
        </p>
      </Fold>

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
        「そのうち行こう」と思ったまま過ぎた日があっても、それだけで、自分を大事にしていない人だとは言えません。
      </p>
      <p>
        行けなかった日に何があったのか。そこには、本人だけでなく、職場が考えることも含まれていると、筆者は思います。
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

      <div className="card mt-6">
        <p className="text-sm font-medium text-stone-700 mb-2">あわせて読みたい記事</p>
        <ul>
          <li>相談を言い出しにくいときの背景を知りたい方へ：<Link to="/articles/why-support-workers-cannot-ask-for-help" className={LINK}>支援職がなぜ相談できないのか</Link></li>
          <li>休むのに理由が要ると感じる方へ：<Link to="/articles/helper-self-care-reason" className={LINK}>「いい支援のために、自分を大切に」が苦しくなるとき</Link></li>
        </ul>
      </div>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献・資料：<br />
        国立社会保障・人口問題研究所（2019）2017年 社会保障・人口問題基本調査 生活と支え合いに関する調査 報告書 <br />
        鈴木真美子・酒井博子・福田吉治（2019）健診結果に基づく事業場労働者の医療機関受診につながる要因. 産業衛生学雑誌, 61(6), 247-255. doi:10.1539/sangyoeisei.2018-042-B <br />
        Cohidon C, et al.（2022）International Journal of Public Health. doi:10.3389/ijph.2021.1604442 <br />
        総務省「救急車利用マニュアル」 <br />
        厚生労働省「上手な医療のかかり方」 <br />
        総務省消防庁「救急安心センター事業（#7119）」 <br />
        MSDマニュアル家庭版「動悸」（2024年8月） <br />
        厚生労働省「病気療養のための休暇」 <br />
        厚生労働省「こころの耳」地域産業保健センター
      </p>
    </ArticleLayout>
  )
}

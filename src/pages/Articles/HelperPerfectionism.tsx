import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"

const FAQ_ITEMS = [
  {
    q: "高い基準を持つのは、悪いことですか。",
    a: "悪いことだとは決められません。丁寧さが、支援の役に立つこともあります。その基準のために、休めない、仕事が終わらないといった困りごとが出ているときは、どこまで必要な仕事なのかを、職場に確認してみてください。",
  },
  {
    q: "ミスが許されない仕事では、完璧を目指すしかないのではないですか。",
    a: "安全に関わる手順は、守る必要があります。ただ、一人がまったく間違えないことだけに頼ると、間違いが起きたときに防げません。二人で確認する、手順を見直す、早めに報告できるようにするなど、職場で防ぐ形も必要です。",
  },
  {
    q: "仕事を人に任せられません。",
    a: "任せる相手や時間がないことも、理由の一つかもしれません。任せられる状況なら、「必ずすること」と「やり方を任せること」を分けて伝える方法があります。任せてよい仕事かどうかは、職場で確認してください。",
  },
  {
    q: "自分が完璧主義かどうか、調べたほうがよいですか。",
    a: "この記事では、判定をすすめていません。名前を決めるより、何に時間がかかり、何に困っているかを言葉にするほうが、職場や医療機関に伝えやすいと筆者は考えています。",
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

export default function HelperPerfectionism() {
  return (
    <ArticleLayout
      title="「これで大丈夫かな」が頭に残るとき｜支援職の仕事、どこまでやれば十分？"
      description="仕事が終わっても「これで大丈夫かな」と気になる支援職に向けて。完璧主義の研究にも触れながら、自分の基準、求められていると感じる基準、職場の基準を分けて、どこまでで十分かを一人で決めないための手がかりを整理します。"
      url="https://www.ishizue-counseling.jp/articles/helper-perfectionism"
      date="2026-03-29"
      faq={FAQ_ITEMS}
    >
      <p>
        記録を書き終えて、保存する。けれど、「もう少し書いたほうがよかったかもしれない」と、もう一度開く。
      </p>
      <p>
        帰り道、「今日はこれでよかった」と自分に言い聞かせる。それでも、すっきりしない。
      </p>
      <p>
        これは、説明のために作った場面です。支援の仕事では、どこまでやれば十分なのか、はっきりしないことがあります。
      </p>
      <p>
        この記事では、「これで大丈夫かな」という気がかりに混ざっている基準を分けて考えます。診断や判定のための記事ではありません。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">この記事のまとめ</p>
        <ul>
          <li>「これで大丈夫かな」と気になるときは、自分の基準、求められていると感じる基準、職場の基準が混ざっていることがあります。</li>
          <li>安全や権利を守る基準は、守る必要があります。</li>
          <li>そのほかの進め方や優先順位は、職場に確認して決められることがあります。</li>
          <li>どこまでで十分かを、一人で決めなくてかまいません。</li>
        </ul>
      </div>

      <h2><span className="inline-block">その「大丈夫」は、</span>誰の基準だろう</h2>
      <p>
        記録を例に、三つに分けてみます。筆者が整理のために分けたもので、研究で決まった分類ではありません。
      </p>
      <div style={{ marginBottom: 24 }}>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>自分の基準</strong></p>
          <p style={{ margin: 0 }}>「読み返して、直すところが一つもない記録にしたい」</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>求められていると感じる基準</strong></p>
          <p style={{ margin: 0 }}>「短い記録だと、手を抜いたと思われるかもしれない」</p>
        </div>
        <div style={PANEL}>
          <p style={{ margin: 0 }}><strong>職場が実際に求めている基準</strong></p>
          <p style={{ margin: 0 }}>「決められた項目と、体調の変化が書かれていること」</p>
        </div>
      </div>
      <p>
        三つは、同じとは限りません。
      </p>
      <p>
        職場が求めているより、ずっと高い所を目指していることがあります。反対に、職場の求める量が、もともと時間内に終わらないこともあります。
      </p>
      <p>
        どちらなのかは、一人で考えていても分かりにくいものです。答えが出なくても、かまいません。
      </p>

      <h2><span className="inline-block">「求められている」と</span>感じるとき</h2>
      <p>
        直接言われていなくても、求められていると感じることがあります。
      </p>
      <p>
        同僚の記録がとても丁寧だった。前に一度、注意された。上司が忙しそうで、何も言ってくれない。そうしたことから、「もっとやらなければ」と受け取る場合があります。
      </p>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        その受け取り方が、間違いだとは限りません。職場の空気が、実際に高い水準を求めていることもあります。
      </p>
      <p>
        大切なのは、どちらが正しいかを決めることより、確かめられる形にすることだと、筆者は考えています。
      </p>
      <Fold label="完璧主義という言葉について">
        <p>
          完璧主義には、一つに決まった定義がありません。高い基準を目指す面と、失敗や人からの評価を気にする面に分けて調べた研究が多くあります。
        </p>
        <p>
          ヒューイットとフレットは、向きの違いから三つに分けました。自分に完璧を求めること、ほかの人に求めること、周りから求められていると感じることです（Hewitt・Flett, 1991）。
        </p>
        <p>
          三つの傾向は、一人の中に重なることもあります。人を「よい完璧主義」と「悪い完璧主義」に分けるものではありません。
        </p>
      </Fold>
      <Fold label="研究：求められていると感じることと、燃え尽き">
        <p>
          英国のソーシャルワーカーを調べた研究では、周りから完璧を求められていると感じる傾向が強い人ほど、燃え尽きの得点も高い傾向がありました（Kinman・Grant, 2022）。職場が実際に求めている量や水準は、この研究では測っていません。
        </p>
        <p>
          ただし、完璧主義のどの面が燃え尽きと関連するかは、研究によって違います。「自分に高い基準を課すことは問題ない」と言えるわけでもありません。
        </p>
        <p>
          また、これらは関連を調べたものです。完璧主義が燃え尽きの原因だと、証明したものではありません。ほかの国や職種に、そのまま当てはめることもできません。
        </p>
      </Fold>

      <h2>性格だけの話ではない</h2>
      <p>
        今回確認した研究からは、支援職に完璧主義の人が多いとは言えません。
      </p>
      <p>
        「これで大丈夫かな」と気になる背景には、仕事の条件が関わっていることもあります。
      </p>
      <ul>
        <li>人手が足りず、やり残しが出る</li>
        <li>どこまでやるかの決まりが、はっきりしない</li>
        <li>人によって、言うことが違う</li>
        <li>できたことより、足りなかったことを言われる</li>
        <li>失敗したときに、一人の責任にされる</li>
      </ul>
      <p>
        こうした条件は、考え方を変えるだけでは、なくなりません。
      </p>

      <h2>守る基準と、確認して決める部分</h2>
      <p>
        「完璧でなくてよい」と言われても、困ることがあると思います。支援には、守らなければならない基準があるからです。
      </p>
      <div style={{ ...PANEL, marginBottom: 24 }}>
        <p style={{ margin: "0 0 8px" }}><strong>守る必要があるもの</strong></p>
        <ul>
          <li>命や体の安全（服薬、事故の防止、体調の急な変化への対応など）</li>
          <li>利用者の状態の変化を、報告し、共有すること</li>
          <li>利用者の権利を守ること、虐待を防ぐこと</li>
          <li>法令や職場の規程で決められた手順と記録</li>
        </ul>
      </div>
      <div style={{ ...PANEL, marginBottom: 24 }}>
        <p style={{ margin: "0 0 8px" }}><strong>職場に確認して、決められることがあるもの</strong></p>
        <ul>
          <li>記録の、決められた内容を除いた細かな書き方</li>
          <li>資料の見た目</li>
          <li>行事の準備を、どこまでするか</li>
          <li>限られた時間の中で、何を先にするか</li>
        </ul>
      </div>
      <p>
        どちらに当たるか迷うときは、自分だけで省かず、先に確認してください。
      </p>
      <p>
        時間が足りず、守る必要がある基準を守れないときは、一人の工夫で埋める問題ではありません。できていないことを、上司に早めに伝えてください。
      </p>

      <h2><span className="inline-block">「ここまでで十分か」を、</span>職場と確認する</h2>
      <p>
        「完璧にできません」と言うのは難しくても、仕事の範囲を聞くことはできる場合があります。
      </p>
      <div style={{ marginBottom: 24 }}>
        <p style={PANEL}>「この記録は、どこまで書けば足りますか」</p>
        <p style={PANEL}>「今日中に全部は終わりません。先にするものを、一緒に決めてもらえますか」</p>
        <p style={PANEL}>「AさんとBさんで、言われたことが違いました。どちらに合わせればよいですか」</p>
      </div>
      <p>
        全部を聞く必要はありません。いちばん時間がかかっている仕事を、一つだけ選んでもかまいません。
      </p>
      <p>
        聞いた答えは、短く残しておくと、次に迷ったときに見返せます。
      </p>
      <Fold label="管理する立場の人へ">
        <p>
          「できる範囲でいいよ」だけでは、どこまでか分からないことがあります。必ずすること、今日しなくてよいこと、迷ったときに聞く相手を、具体的に伝えてください。
        </p>
        <p>
          丁寧さをほめるときは、残業や持ち帰りで支えられていないかも、見てください。
        </p>
        <p>
          人手や時間が足りないときに、職員の工夫だけで埋めようとしないでください。守る基準を満たせる体制かどうかを、職場として確かめる必要があります。
        </p>
        <p>
          「どこまでやるか」を一人で決めさせないことが、職員を守ることにつながります。
        </p>
      </Fold>
      <p>
        聞いても、はっきりした答えが返ってこないことがあります。それは、あなたの聞き方が悪いからとは限りません。別の上司、スーパーバイザー、法人の窓口など、ほかに確認できる相手がいないかも考えてください。
      </p>

      <h2>確認しても、まだ気になるとき</h2>
      <p>
        「それで大丈夫」と言われても、すぐに安心できないことがあります。無理に納得しようとしなくてかまいません。
      </p>
      <p style={{ ...PANEL, marginBottom: 24 }}>
        「十分だと思えないこと」と「実際に足りていないこと」は、同じとは限りません。
      </p>
      <p>
        気になっていることに近い記事があれば、選んでください。
      </p>
      <ul>
        <li>利用者の変化や結果まで、自分の責任だと感じる：<Link to="/articles/thinker-epictetus-control" className={LINK}>変えられないものに消耗しない</Link></li>
        <li>自分を責める考えが止まらない：<Link to="/articles/helper-self-blame" className={LINK}>支援職の自責感</Link></li>
        <li>休むことや、止まることが怖い：<Link to="/articles/trying-too-hard" className={LINK}>頑張りすぎてしまう心理</Link></li>
        <li>認められても、自分に満足できない：<Link to="/articles/thinker-james-self-esteem" className={LINK}>頑張っても自分に満足できない理由</Link></li>
      </ul>

      <h2>相談や受診を考えるとき</h2>
      <p>
        次のようなときは、心療内科や精神科、かかりつけの医療機関に相談してください。
      </p>
      <ul>
        <li>眠れない、食べられない</li>
        <li>確かめることがやめられず、仕事や生活に支障が出ている</li>
        <li>仕事のことを考えると、強い不安や苦しさが出る</li>
        <li>気分の落ち込みが強い、何をしても楽しめない</li>
        <li>仕事に行けない、いつもの家事ができない</li>
      </ul>
      <p>
        日数だけで決めなくてかまいません。どれにも当てはまらなくても、つらければ相談してください。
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
        「これで大丈夫かな」と気になる日が、すぐになくなるとは言えません。
      </p>
      <p>
        それでも、仕事の合格点を、一人で決めて、一人で背負わなくてかまいません。いちばん迷っている仕事を一つ、「どこまでで足りますか」と聞くところからでも始められます。
      </p>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献：<br />
        Hewitt PL, Flett GL（1991）Perfectionism in the self and social contexts: Conceptualization, assessment, and association with psychopathology. Journal of Personality and Social Psychology, 60(3), 456-470. <br />
        Kinman G, Grant L（2022）Being &apos;good enough&apos;: Perfectionism and well-being in social workers. British Journal of Social Work, 52(7). doi:10.1093/bjsw/bcac010 <br />
        Hill AP, Curran T（2016）Multidimensional perfectionism and burnout: A meta-analysis. Personality and Social Psychology Review, 20(3), 269-288. doi:10.1177/1088868315596286
      </p>
    </ArticleLayout>
  )
}

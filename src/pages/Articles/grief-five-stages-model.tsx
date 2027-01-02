import ArticleLayout from "../../components/ArticleLayout"
import { HotlineInline } from "../../components/HotlineList"

/*
 * 心理学の“よく聞く話”を確かめる(シリーズ4本目)
 * A101(支援職の悲嘆 /articles/caregiver-grief)への案内は未承認のため、
 * リンクは実装していない。位置は下の「案内候補」のコメントで示す。
 */

const FAQ_ITEMS = [
  {
    q: "五段階モデルは間違いだったのですか？",
    a: "全部が間違いというわけではありません。誰もが決まった順番で段階を通るという考え方は、研究では支持されていません。一方で、悲しみの中で怒りや落ち込みのような反応が生じうること自体は否定されておらず、自分の気持ちを考える手がかりとして役立つこともあります。",
  },
  {
    q: "いつまでも「受容」に至らないのは、おかしいことですか？",
    a: "受容を「最後にたどり着くゴール」とする前提は、研究者から批判されています。遺族を対象にした研究では、受容は最初の時期から報告されている反応で、思慕などほかの反応と並んで存在していました。悲しみと受け止めが行き来することは、めずらしいことではないと考えられます。",
  },
  {
    q: "悲しみは、どのくらい続くものですか？",
    a: "期間を一律に示すことはできません。悲しみの経過には大きな個人差があります。なお、悲しみやつらさが強い、眠れない、仕事や生活に支障が出ているときは、期間にかかわらず、医療機関に相談してください。これは五段階モデルの研究から導かれた基準ではなく、一般的な目安として書いています。",
  },
  {
    q: "家族や同僚に「いまは怒りの段階だね」と声をかけるのは、よくないのでしょうか？",
    a: "相手を思っての言葉でも、段階を当てはめられると、本人が「自分の悲しみ方は間違っているのでは」と感じることがあります。段階の名前で説明するより、相手がいま何を感じているかを聞くほうが、ずれが少ないかもしれません。",
  },
  {
    q: "二重過程モデルなら正しいのですか？",
    a: "二重過程モデルも、悲しみを理解するための見方の一つです。提唱者自身が、さらに検証が必要だと述べています。どのモデルも、一人ひとりの悲しみをすべて説明できるわけではありません。",
  },
]

const TH = "text-left py-2 px-2 font-medium text-stone-700 align-top"
const TD = "py-2 px-2 align-top"
const ROW = { borderBottom: "1px solid #f0efed" }
const A = { target: "_blank", rel: "noopener noreferrer" }

export default function GriefFiveStagesModel() {
  return (
    <ArticleLayout
      title="悲しみに「順番」はあるのか｜キューブラー＝ロスの五段階モデルの使い方と限界"
      description="否認・怒り・取引・抑うつ・受容——悲しみは五つの段階を順番に進む、という説明はよく知られています。このモデルがもともと何をもとに生まれたのか、研究で何が確かめられ、何が確かめられていないのかを整理し、使うときに気をつけたいことを考えます。"
      url="https://www.ishizue-counseling.jp/articles/grief-five-stages-model"
      date="2026-12-20"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        大切な人を亡くしたあと、「いまは怒りの段階だから」「いずれ受容に至るはず」——そんな言葉を聞いたり、自分に言い聞かせたりしたことがあるかもしれません。
      </p>

      <p>
        悲しみを五つの段階で説明する考え方は、医療者の教育などでも紹介されてきました。この記事では、このモデルがどのように生まれ、研究で何が確かめられてきたのかを見ていきます。
        そのうえで、役立つ使い方と、気をつけたい使い方を分けて考えます。
      </p>

      <p className="text-xs text-stone-400">「心理学の“よく聞く話”を確かめる」シリーズの4本目です。</p>

      <h2>よく知られている五段階の説明</h2>
      <p>一般によく紹介される五段階は、次のようなものです。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">否認</p>
          <p className="text-stone-600 leading-[1.9]">起きたことを信じられない、受け止めきれない</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">怒り</p>
          <p className="text-stone-600 leading-[1.9]">なぜ自分が、なぜあの人が、という怒りがわく</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">取引</p>
          <p className="text-stone-600 leading-[1.9]">「こうしていれば」「こうするから」と、何かと引き換えにしようとする</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">抑うつ</p>
          <p className="text-stone-600 leading-[1.9]">深い悲しみや、気力の落ち込み</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">受容</p>
          <p className="text-stone-600 leading-[1.9]">起きたことを受け止めていく</p>
        </div>
      </div>
      <p>そして、悲しみはこの順番に進み、最後に受容に至る、と説明されることが多くあります。</p>

      <h2>五段階モデルは何をもとに生まれたのか</h2>
      <p>
        このモデルを広めたのは、精神科医のキューブラー＝ロスが1969年に出版した本『On Death and Dying』です。
        2017年に発表された総説によると、その成り立ちは次のようなものでした（Stroebe, Schut &amp; Boerner, 2017）。
      </p>
      <p>
        もとになったのは、死に直面している患者との対話でした。200人を超える患者と関わった経験にもとづくとされています。
        ただし、これは観察から整理されたもので、体系的な調査によって確かめられたものではありませんでした。
      </p>
      <p>
        つまり、このモデルは、最初から「大切な人を亡くした家族の悲しみ」を調べて作られたものではありません。
        のちに家族や遺族の悲しみにも当てはめられるようになり、医療者の教育などでも広く教えられるようになりました（Maciejewski et al., 2007）。
      </p>
      <p>
        同じ総説は、キューブラー＝ロス自身も2005年の共著の本で、すべての人がすべての段階を決まった順番で通るわけではない、という趣旨を書いていることを紹介しています（Stroebe, Schut &amp; Boerner, 2017）。
      </p>

      <h2>五段階は本当に順番に進むのか</h2>
      <p>遺族を対象にして、この点を調べた研究があります（Maciejewski et al., 2007）。</p>
      <p>
        アメリカのコネチカット州で行われた追跡調査で、病気などの自然死で家族を亡くした233人が対象です。
        事故や自殺などによる死別は対象外で、参加者の多くは配偶者を亡くした人でした。
        長引く強い悲嘆（複雑性悲嘆）の基準に当てはまる人も、対象から除かれています。
      </p>
      <p>
        面接は、亡くなってから平均6.3か月、10.9か月、19.7か月の時点で行われました（分析の対象は、亡くなってから1〜24か月の時期です）。
        面接では、次の5つの反応がどのくらいの頻度で生じているかを尋ねました。
      </p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・信じられない気持ち</li>
          <li>・思慕（会いたい、恋しいという気持ち）</li>
          <li>・怒り</li>
          <li>・抑うつ</li>
          <li>・受容</li>
        </ul>
      </div>
      <p>
        ここで注意したいのは、測られたのが、一般的な五段階とは少し違う5項目だったことです。「取引」は測られておらず、代わりに「思慕」が含まれています。
      </p>
      <p>結果は次のとおりでした。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-2 leading-[1.9]">
          <li>・調査の最初の時期から、5つの反応の中で平均の評定が最も高かったのは<strong>受容</strong>だった。これは「最初から大多数の人が受け入れていた」という意味ではなく、5つの反応の頻度の平均を比べたときに、受容が最も高かったということです</li>
          <li>・信じられない気持ちは、最初の時期に最も強く、その後弱まっていった</li>
          <li>・つらい反応の中で中心だったのは、期間を通じて<strong>思慕</strong>だった</li>
          <li>・思慕、怒り、抑うつがそれぞれ最も強くなった時期は、段階説が予想する順番に並んだ</li>
          <li>・受容は、期間を通じて強まっていった</li>
        </ul>
      </div>
      <p>
        著者らは、この結果を、段階説を少なくとも部分的に支持するものと解釈しました。
        一方で、著者ら自身も、各反応の頻度そのものの移り変わりは段階説の想定どおりではなく、順番が一致したのは、反応ごとに最も強くなった時期を比べた場合だったと述べています。
        また、参加者は一般の遺族よりも回復しやすい人に偏っていた可能性も、限界として挙げています。
      </p>
      <p>
        つまり、この研究は、五段階すべてが順番どおりに進むことを確かめたものではありません。
        「取引」は測られておらず、「受容が最後に来る」という説明とも違い、受容は最初から高い頻度で報告されていました。
      </p>
      <p>
        この研究には、設計や方法についての批判も寄せられました。著者らものちに、これを「段階」ではなく、いくつもの側面をもつ「悲嘆の状態」として言い換えています。
        別の研究者は、この結果は段階説の裏付けとも、まったくの矛盾とも言えないと評価しています（いずれも Stroebe, Schut &amp; Boerner, 2017 による紹介）。
      </p>

      <h2>研究から見えてきたことと、見えていないこと</h2>
      <p>段階説に対する批判を整理した論文では、主に次の前提が問題とされています（Stroebe, Schut &amp; Boerner, 2017）。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・悲しみは、一直線に順番どおり進む</li>
          <li>・誰にでも同じように当てはまる</li>
          <li>・受容が終着点である</li>
          <li>・感情と考えが、理論的な裏付けなしに一つの並びにまとめられている</li>
          <li>・もともとは様子を描写するためのものだったのに、実際には「こうあるべき」という基準として使われた</li>
        </ul>
      </div>
      <p>
        悲しみの経過には、大きな個人差があることも報告されています。配偶者を亡くした高齢者を、亡くなる前から追跡した研究では、喪失の前後を通じて抑うつが低いまま大きく変わらなかった人が約46％いました。
        一方、喪失後に抑うつが高まり、1年半後には喪失前の水準に戻るという、従来想定されてきたような経過をたどった人は約11％でした（Bonanno et al., 2002）。
        この研究は悲嘆の段階ではなく抑うつの変化を調べたものですが、経過が人によって大きく違うことを示しています。
      </p>
      <p>ここまでをまとめると、次のように整理できます。</p>
      <div className="card overflow-x-auto my-6">
        <table className="w-full text-sm text-stone-600" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e7e5e4" }}>
              <th className={TH}>区分</th>
              <th className={TH}>内容</th>
            </tr>
          </thead>
          <tbody>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>支持されなかった部分</td>
              <td className={TD}>誰もが決まった順番で段階を通り、最後に受容に至る、という考え方</td>
            </tr>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>検証が難しい部分</td>
              <td className={TD}>感情と考えが混ざった5つの「段階」を、どう測り、どう区切るか</td>
            </tr>
            <tr>
              <td className={`${TD} font-medium`}>説明の手がかりとして残る部分</td>
              <td className={TD}>悲しみの中で、信じられない気持ちや怒り、落ち込みのような反応が生じうること自体</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        一方、文化や亡くなり方による違い、支援職が仕事の中で経験する悲しみなどについては、ここで紹介した研究からは十分にわかっていません。
      </p>

      <h2>別の悲嘆理解——二重過程モデル</h2>
      <p>悲しみを段階ではなく、揺れ動く過程としてとらえる考え方もあります。その一つが、二重過程モデルです（Stroebe &amp; Schut, 1999）。</p>
      <p>このモデルでは、遺族が経験することには、喪失に向き合う側面と、生活を立て直す側面の2つがあると考えます。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">喪失に向き合うこと</p>
          <p className="text-stone-600 leading-[1.9]">亡くなった人のことを思う、悲しみに浸る</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">生活を立て直すこと</p>
          <p className="text-stone-600 leading-[1.9]">変わった生活に対応する、新しい役割や関係をつくる</p>
        </div>
      </div>
      <p>
        そして、人はこの2つの間を行ったり来たりしながら過ごす、と考えます。悲しみから少し離れて過ごす時間も、うまく対処していくための一部とされています（Stroebe &amp; Schut, 2010）。
      </p>
      <p>
        ただし、このモデルも、ほかの研究者による検証がさらに必要だと提唱者自身が述べています。もともとは配偶者を亡くした人を念頭に作られたモデルでもあります。
        悲しみを理解するための「唯一正しい答え」ではなく、別の見方の一つとして参考にできるものです。
      </p>

      <h2>五段階モデルが役立つ場面と、当てはめる危険</h2>
      <div className="card space-y-3 text-sm">
        <p className="font-medium text-stone-700">役立つことがある場面</p>
        <div>
          <p className="font-medium text-stone-700 mb-1">自分の反応に名前をつける手がかりとして</p>
          <p className="text-stone-600 leading-[1.9]">「怒りを感じるのは、おかしなことではないのかもしれない」と思えることがあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">混乱の中で、見通しの感覚を持つために</p>
          <p className="text-stone-600 leading-[1.9]">段階という形が、気持ちを整理する助けになったと感じる人もいます（Stroebe, Schut &amp; Boerner, 2017）。</p>
        </div>
      </div>
      <div className="card space-y-3 text-sm">
        <p className="font-medium text-stone-700">気をつけたい使い方</p>
        <div>
          <p className="font-medium text-stone-700 mb-1">他の人の悲しみに当てはめる</p>
          <p className="text-stone-600 leading-[1.9]">「いまは怒りの段階だね」と言われると、本人の実際の気持ちとずれることがあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">進み具合を評価する</p>
          <p className="text-stone-600 leading-[1.9]">「まだ受容できていない」と考えると、悲しみ方が間違っているように感じてしまうことがあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">順番どおりでないことを心配する</p>
          <p className="text-stone-600 leading-[1.9]">段階を期待することで、本人が「うまく悲しめていない」と感じたり、周りの対応がずれたりするおそれが指摘されています（Stroebe, Schut &amp; Boerner, 2017）。</p>
        </div>
      </div>

      <h2>支援や対人援助の現場でどう扱うか</h2>
      <p>ここからは筆者の考察です。研究で直接確かめられたことではありません。</p>
      <p>
        支援の場で五段階を使うなら、相手の悲しみを測る物差しや、進めていく目標にはしないことが大切だと考えます。
        「次は受容に向かうはず」と考えると、目の前の人が実際に感じていることより、モデルのほうに目が向いてしまうかもしれません。
      </p>
      <p>
        段階の名前よりも、その人がいま何を感じ、何に困っているのかを、本人の言葉で聞くこと。行ったり来たりしても、順番が違っても、それを「遅れ」や「逸脱」と見なさないこと。
        そのうえで、本人が自分の気持ちを言葉にする手がかりとして、五段階の言葉が役立つ場面はあるかもしれません。
      </p>
      <p>
        支援職自身が、利用者や患者の死を経験したときの悲しみについては、別の記事で扱っています。
        {/* 案内候補: /articles/caregiver-grief(A101 支援職の悲嘆)。未承認のためリンク未実装 */}
      </p>

      <h2>持ち帰る問い</h2>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・「まだ受け入れられていない」と感じるとき、あなたは何と比べているでしょうか。</li>
          <li>・悲しみから少し離れている時間を、自分に許せているでしょうか。</li>
        </ul>
      </div>
      <p>答えは一つではありません。悲しみの形も、その人と亡くなった人との関係によって違うはずです。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、一人で何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          悲しみやつらさが強い、眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>（五段階モデルの研究から導かれた基準ではなく、一般的な目安です）
        </p>
      </div>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        「消えてしまいたい」「いなくなりたい」と感じているときは、心療内科・精神科などの医療機関に相談してください。<br />
        受診できない時間帯や、まず誰かに話したいときは、<HotlineInline id="yorisoi" />に相談できます。<br />
        今にも自分を傷つけてしまいそうなときは、<a href="tel:119" className="em-tel">119番（救急）</a>に連絡してください。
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

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        ※本記事は、悲嘆についての研究を整理したもので、医学的な診断や治療に代わるものではありません。
      </p>

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        参考文献：Maciejewski, P. K., Zhang, B., Block, S. D., &amp; Prigerson, H. G. (2007). An empirical examination of the stage theory of grief. <em>JAMA</em>, 297(7), 716–723. <a href="https://doi.org/10.1001/jama.297.7.716" {...A}>https://doi.org/10.1001/jama.297.7.716</a>／
        Bonanno, G. A., Wortman, C. B., Lehman, D. R., Tweed, R. G., Haring, M., Sonnega, J., Carr, D., &amp; Nesse, R. M. (2002). Resilience to loss and chronic grief: A prospective study from preloss to 18-months postloss. <em>Journal of Personality and Social Psychology</em>, 83(5), 1150–1164. <a href="https://doi.org/10.1037/0022-3514.83.5.1150" {...A}>https://doi.org/10.1037/0022-3514.83.5.1150</a>／
        Stroebe, M., Schut, H., &amp; Boerner, K. (2017). Cautioning health-care professionals: Bereaved persons are misguided through the stages of grief. <em>Omega: Journal of Death and Dying</em>, 74(4), 455–473. <a href="https://doi.org/10.1177/0030222817691870" {...A}>https://doi.org/10.1177/0030222817691870</a>／
        Stroebe, M., &amp; Schut, H. (1999). The dual process model of coping with bereavement: Rationale and description. <em>Death Studies</em>, 23(3), 197–224. <a href="https://doi.org/10.1080/074811899201046" {...A}>https://doi.org/10.1080/074811899201046</a>／
        Stroebe, M., &amp; Schut, H. (2010). The dual process model of coping with bereavement: A decade on. <em>Omega: Journal of Death and Dying</em>, 61(4), 273–289. <a href="https://doi.org/10.2190/OM.61.4.b" {...A}>https://doi.org/10.2190/OM.61.4.b</a>
      </p>
    </ArticleLayout>
  )
}

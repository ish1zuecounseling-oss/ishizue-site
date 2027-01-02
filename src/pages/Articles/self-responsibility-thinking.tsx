import { SafetyContact } from "../../components/SafetyContact"
import PausedSwap from "../../components/PausedSwap"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "自責思考は、持たないほうがよいのですか？",
    a: "そうではありません。自分の行動を振り返って、次に変えられることを探す自責は、仕事の質を上げるために役立ちます。苦しさにつながりやすいのは、行動ではなく「自分という人間」を責める形や、自分では変えられないことまで背負う形です。違いを見分けて、改善のための自責に戻すことが大切です。",
  },
  {
    q: "自分を許したら、同じ失敗をくり返しませんか？",
    a: "研究では、むしろ逆の結果が報告されています。失敗のあとに自分へ思いやりを向けた人のほうが、改善しようとする意欲が高く、次に向けた準備にも時間をかけていました。自分を責め続けると、失敗を思い出すこと自体がつらくなり、振り返りから遠ざかってしまうことがあります。",
  },
  {
    q: "職場で「他責にするな」と言われます。どう受け止めればよいですか？",
    a: "「人のせいにして終わらせず、自分にできることを考えよう」という意味なら、改善のための大切な考え方です。ただ、人の配置や時間の余裕、引き継ぎの仕組みなど、一人では変えられない原因まで個人に背負わせる意味で使われているなら、それは仕組みの問題でもあります。自分にできることと、組織で見直すことを分けて考えてみてください。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function SelfResponsibilityThinking() {
  return (
    <ArticleLayout
      title="「自責思考」で自分を追い詰めてしまう支援職へ｜改善のための自責と、自分を責めることの違い"
      description="「他責にするな、自責で考えろ」と言われて苦しくなる支援職へ。改善のための自責と、自分という人間を責める自責は別のものです。行動と性格を分けた研究、仕組みの問題として見る考え方、セルフ・コンパッションの研究をもとに、健全な自責に戻すための問いを公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/self-responsibility-thinking"
      date="2026-11-30"
      tags={["self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「他責にしないで、自責で考えよう」
      </p>

      <p>
        職場で、こう言われたことはありませんか。{""}
        人のせいにせず、自分にできることを考える。それ自体は、まっとうな考え方です。
      </p>
      <p>
        けれど、まじめな人ほど、この言葉をまっすぐに受け取りすぎてしまいます。{""}
        利用者さんの状態が悪くなったのも、チームがうまく回らないのも、「全部、自分のせいだ」。{""}
        そう考えるうちに、振り返るたびに苦しくなり、仕事そのものがつらくなっていきます。
      </p>
      <p>
        この記事では、<strong>改善のための自責</strong>と、<strong>自分を追い詰める自責</strong>の違いを、心理学の研究から整理します。{""}
        そのうえで、健全な自責に戻すための問いを紹介します。
      </p>

      <h2>「自責思考」は、もともと何のためのものか</h2>
      <p>
        自責思考は、起きたことの原因を外だけに求めず、<strong>自分の考え方や行動の中に、次に変えられることを探す</strong>考え方です。{""}
        目的は、明日の自分の仕事を少しよくすることにあります。
      </p>
      <p>
        つまり、自責思考は<strong>改善のための道具</strong>です。{""}
        自分を罰するためのものでも、すべての結果を一人で背負うためのものでもありません。{""}
        道具として使っているうちは役に立ちますが、自分を責める材料になったとたん、苦しさを生むものに変わります。
      </p>

      <h2>2つの自責——「行動」を振り返るか、「自分」を責めるか</h2>
      <p>
        心理学者のジャノフ＝ブルマン（Janoff-Bulman, 1979）は、自分を責めることを2つに分けて考えました。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">行動への自責</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            「あのとき、確認の電話を一本入れればよかった」{""}
            責めているのは、自分がとった<strong>行動</strong>です。行動は次に変えられます。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">性格への自責</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            「自分は支援職に向いていない」「だめな人間だ」{""}
            責めているのは、<strong>自分という人間</strong>そのものです。変えようがないものとして感じられます。
          </p>
        </div>
      </div>
      <p>
        この研究では、落ち込みと結びつきやすかったのは、<strong>性格への自責</strong>のほうでした。{""}
        一方、行動への自責は、「次は防げる」という感覚と結びついていると考えられました。{""}
        その後の研究では、行動への自責でも強すぎれば苦しさにつながるなど、結果がそろわないものもあります。{""}
        それでも、「何を責めているのか」を分けて見ることは、自責を見直す入口になります。
      </p>
      <div className="card my-4">
        <p className="text-xs text-stone-500 mb-1">ポイント</p>
        <p className="text-sm text-stone-700 leading-[1.9]">
          改善につながる自責は、「次に何を変えるか」で終わります。{""}
          自分を追い詰める自責は、「だから自分はだめだ」で終わります。
        </p>
      </div>

      <h2>支援の失敗は、一人の責任とは限らない</h2>
      <p>
        医療安全の分野では、事故やミスを<strong>個人の不注意だけでなく、仕組みの問題としても見る</strong>考え方が広く取り入れられています。{""}
        リーズン（Reason, 2000）は、ミスを個人の責任として扱う見方と、仕組みの問題として扱う見方を比べ、
        防ぐための仕組みのすき間がいくつも重なったときに事故が起こる、と説明しました。
      </p>
      <p>
        支援の場でも同じです。{""}
        人の配置が足りない、引き継ぎの時間がない、一人に担当が集中している。{""}
        こうした条件の中で起きたことを、すべて「自分の力不足」と受け止めるのは、原因の見立てとして正確ではありません。
      </p>
      <p>
        「他責にしない」と「仕組みの問題を見ない」は、別のことです。{""}
        自分にできることを考えつつ、組織で見直すべきことは、言葉にして共有してかまいません。{""}
        それは言い訳ではなく、同じことをくり返さないための情報です。
      </p>

      <h2>責めるより、思いやりのほうが改善につながる</h2>
      <p>
        「自分に甘くしたら、成長しないのでは」と感じる人は多いと思います。{""}
        けれど、研究ではむしろ逆の結果が報告されています。
      </p>
      <p>
        ブレインズとチェン（Breines &amp; Chen, 2012）の実験では、失敗や後悔のある出来事について、
        <strong>自分への思いやり（セルフ・コンパッション）</strong>を向けるよう促された人のほうが、
        自分を高く評価するよう促された人などに比べて、改善しようとする意欲が高くなりました。{""}
        テストに失敗したあとの実験では、次のテストに向けて勉強する時間も長くなっていました。
      </p>
      <p>
        自分を責め続けると、失敗を思い出すこと自体がつらくなり、振り返りから目をそらしたくなります。{""}
        思いやりを向けると、失敗を落ち着いて見直せるようになる。{""}
        責めないことは、改善をあきらめることではなく、改善を続けるための土台です。{""}
        セルフ・コンパッションについては、
        <Link to="/articles/helper-attachment-self-compassion" className={LINK}>「自分を責める癖」はなぜ止まらないのか</Link>
        でもくわしく整理しています。
      </p>

      <h2>健全な自責に戻すための4つの問い</h2>
      <p>
        自分を責める考えが止まらないときは、次の問いを順に当てはめてみてください。{""}
        全部に答えられなくてもかまいません。
      </p>
      <div className="space-y-3 my-4">
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">① それは、自分で変えられることか</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            利用者さんの選択、家族の事情、制度の決まりは、自分では変えられません。{""}
            変えられないことに使う力は、変えられることに回します。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">② 責めているのは、行動か、自分という人間か</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            「向いていない」「だめだ」と人間そのものに向かっていたら、「あのときの、どの行動か」に言い直します。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">③ 仕組みの問題も混ざっていないか</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            人の配置、時間、引き継ぎ、ルールのあいまいさ。{""}
            個人の努力だけでは防ぎにくい原因があれば、それも書き出しておきます。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">④ 次に、1つだけ変えるなら何か</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            振り返りは、小さな1つの行動で終えます。{""}
            「次は、夕方に一度だけ確認の連絡を入れる」のように、明日できる形にします。
          </p>
        </div>
      </div>
      <p className="text-sm text-stone-500 leading-[1.9]">
        ※自分を責める気持ちが強い、眠れない、気分の落ち込みが強い、何も手につかない、仕事や生活に支障が出ているときは、期間にかかわらず、一人で抱えず、<strong>医療機関に相談してください。</strong>
      </p>
      <SafetyContact />

      <h2>まとめ</h2>
      <ul className="list-disc pl-5 space-y-1 my-3 text-sm leading-[1.9]">
        <li>自責思考は、次に変えられることを探すための、改善の道具。</li>
        <li>行動を振り返る自責と、自分という人間を責める自責は別のもの。苦しさにつながりやすいのは後者。</li>
        <li>支援の失敗には、仕組みの問題が混ざっていることが多い。「他責にしない」と「仕組みを見ない」は別のこと。</li>
        <li>自分への思いやりは、改善の意欲を下げるどころか、支えることが研究で示されている。</li>
      </ul>
      <p className="text-sm text-stone-500 leading-[1.9]">
        自分を責めやすくなる職場の構造については、
        <Link to="/articles/helper-self-blame-landing" className={LINK}>支援職が自分を責めてしまう理由</Link>、
        余裕がなくなって人のせいにしてしまうときは、
        <Link to="/articles/capacity-over-blame" className={LINK}>キャパオーバーで他人のせいにしてしまう</Link>
        もあわせて読んでみてください。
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

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          「全部、自分のせい」と感じて、振り返るのがつらいとき
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          何が自分の責任で、何がそうでないのか。{""}
          一人では見分けにくいことを、支援職の消耗の視点から一緒に整理します。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし")}</p>
      </div>

      <ArticleFooterLinks type="concept" exclude={["/articles/self-responsibility-thinking"]} />

      <p className="text-xs text-stone-400 mt-4 leading-relaxed break-words">
        参考文献：Janoff-Bulman, R. (1979). Characterological versus behavioral self-blame: Inquiries into depression and rape. Journal of Personality and Social Psychology, 37(10), 1798–1809.／
        Reason, J. (2000). Human error: Models and management. BMJ, 320(7237), 768–770.／
        Breines, J. G., &amp; Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143. https://pubmed.ncbi.nlm.nih.gov/22645164/
        <br />
        ※「健全な自責に戻すための4つの問い」は、上記の研究と考え方をもとに、筆者が支援の場面に合わせて整理したものです。{""}
        本記事は医学的な診断や治療に代わるものではありません。
      </p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）と、上記の文献をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

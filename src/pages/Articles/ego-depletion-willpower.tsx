import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"

/*
 * 心理学の“よく聞く話”を確かめる(シリーズ2本目)
 * A023(支援職の意思決定疲労とは /articles/helper-decision-fatigue)への案内は未承認のため、
 * リンクは実装していない。位置は下の「案内候補」のコメントで示す。
 */

const FAQ_ITEMS = [
  {
    q: "意志力は存在しない、ということですか？",
    a: "そうではありません。大規模な追試で問われたのは、「意志力は使うと減る燃料のようなもの」という説明です。自分を律することや、疲れを感じること自体が否定されたわけではありません。",
  },
  {
    q: "自我消耗説は完全に否定されたのですか？",
    a: "否定されたとは言えません。以前報告されていたような大きな効果は、大規模な追試で再現されませんでした。一方で、小さな効果があるかどうかは研究によって結果が分かれており、まだ決着していません。",
  },
  {
    q: "夕方に判断が雑になるのは、気のせいですか？",
    a: "気のせいとは限りません。長く頭を使うと、疲れの感覚は強まります。変わったのは、その理由の説明です。疲れ、注意、意欲、状況の負担など、いくつかの観点から研究が続いています。",
  },
  {
    q: "判断を減らす工夫には意味がないのですか？",
    a: "判断を先に決めておく、急がない判断を持ち越すといった工夫は、「燃料が減る」という説明に頼らなくても成り立ちます。ただし、その効果を研究で直接確かめたものではありません。",
  },
  {
    q: "「意志力は限られている」と思わないようにすれば、疲れにくくなりますか？",
    a: "この記事で紹介した研究からは、そうとは言えません。2021年の Vohs らの追試（探索的な分析）では、意志力についての考え方による違いは見られませんでした。Dang らの追試でも、分析の仕方によって結果が変わり、著者らは明確な裏付けにはならないとしています。",
  },
]

const TH = "text-left py-2 px-2 font-medium text-stone-700 align-top"
const TD = "py-2 px-2 align-top"
const ROW = { borderBottom: "1px solid #f0efed" }
const A = { target: "_blank", rel: "noopener noreferrer" }

export default function EgoDepletionWillpower() {
  return (
    <ArticleLayout
      title="意志力は使うと減るのか｜自我消耗の大規模追試と、判断疲れの考え方"
      description="「我慢を続けると、自分をコントロールできなくなる」——自我消耗と呼ばれるこの説明は、大規模な追試で再現性が問われてきました。初期の実験、追試の結果、ほかの説明を整理し、疲れや判断の負担をどう考えればよいかを確かめます。"
      url="https://www.ishizue-counseling.jp/articles/ego-depletion-willpower"
      date="2026-12-20"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        一日中判断を重ねた夕方、簡単なことさえ決められない。我慢を続けたあと、つい甘いものに手が伸びる。<br />
        そんなとき、「意志力は使うと減るから」と説明されることがあります。
      </p>

      <p>
        この記事では、この説明のもとになった心理学の研究を確かめます。先に方向だけ書いておくと、疲れや判断の負担そのものが否定されたわけではありません。
        問われているのは、それを「意志力という燃料が減る」と説明する理論のほうです。
      </p>

      <p className="text-xs text-stone-400">「心理学の“よく聞く話”を確かめる」シリーズの2本目です。</p>

      <h2>「意志力は使うと減る」という説明はどこから来たのか</h2>
      <p>よく知られているのは、1998年にバウマイスターらが発表した実験です（Baumeister et al., 1998）。</p>
      <p>
        大学生67人が参加しました。部屋には焼きたてのチョコレートクッキーと、ラディッシュ（はつか大根）が置かれています。
        参加者は次の3つのグループに分かれました。
      </p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・チョコレートを我慢して、ラディッシュを食べる</li>
          <li>・チョコレートを食べる</li>
          <li>・どちらも食べない</li>
        </ul>
      </div>
      <p>
        その後、実は解けないパズルに取り組んでもらいました。あきらめるまでの時間は、チョコレートを我慢したグループが平均約8分でした。
        チョコレートを食べたグループ（約19分）や、何も食べなかったグループ（約21分）より、はっきり短い結果でした。
      </p>
      <p>
        同じ論文では、感情を表に出さないように抑えながら映画を見たあとに、課題の成績が下がるといった実験も報告されています。
        著者らは、自分を律すること、選ぶこと、能動的に動くことが、共通の限られた資源を使っているのではないか、と提案しました。
      </p>
      <p>ただし、著者ら自身も、その資源を直接測ったわけではなく、行動から推し量ったものだと述べています。</p>

      <h2>自我消耗説とは何か</h2>
      <p>
        この考え方は「自我消耗（ego depletion）」と呼ばれます。自分を律する力には限りがあり、筋肉やエネルギーのように使うと一時的に減る。
        そのため、続けて自己制御が必要な場面では、うまくいかなくなりやすい。時間がたてば回復する——という説明です。
      </p>
      <p>
        わかりやすさもあって、この説明は多くの研究で検証されてきました。2010年には、それまでの研究をまとめた分析（メタ分析）が発表されています（Hagger et al., 2010）。
        この分析は83の研究を対象とし、そこに含まれる198の独立した検証（実験）を合わせて、先に自己制御をしたグループは、次の自己制御の課題で成績が低くなるという、中程度の大きさの効果（d=0.62）を報告しました。
        ここでいう198は、83の研究に含まれていた独立した検証（実験）の数です。
        また、この数値は、後で述べる「発表の偏り」を補正する前の推定値です。
      </p>

      <h2>大規模追試で何が確認されたのか</h2>
      <p>2010年代に入ると、この効果がどこまで確かなのかが問われるようになります。</p>

      <h3>研究のまとめ方を見直した分析</h3>
      <p>
        2015年の分析では、発表されていない研究も含めて調べ直しました（Carter et al., 2015）。効果の出た研究ほど発表されやすい偏りを補正すると、効果はほとんど見られなくなりました。
        例外は、成績を標準化されたテストで測った場合です。
      </p>
      <p>
        この分析には、提唱者側から「補正の方法が、研究数の少ない場合には信頼しにくい」という反論も出されています（Cunningham &amp; Baumeister, 2016）。
      </p>

      <h3>事前に計画を登録した、多施設での追試</h3>
      <p>
        その後、手順や分析方法を事前に登録し、複数の研究機関で同じ実験を行う大規模な追試が、少なくとも3つ行われました。
      </p>
      <div className="card overflow-x-auto my-6">
        <table className="w-full text-sm text-stone-600" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e7e5e4" }}>
              <th className={TH}>研究</th>
              <th className={TH}>規模</th>
              <th className={TH}>結果</th>
            </tr>
          </thead>
          <tbody>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>Hagger ら（2016）</td>
              <td className={TD}>23施設・2,141人</td>
              <td className={TD}>d=0.04（95%CI −0.07〜0.15）。効果はごく小さく、ゼロと区別できなかった</td>
            </tr>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>Dang ら（2021）</td>
              <td className={TD}>12施設・1,775人</td>
              <td className={TD}>事前に決めた分析（全参加者）で、誤答率・反応時間ともに d=0.10。小さいが統計的に意味のある効果があった。ランダムに回答した可能性のある参加者を除いた追加の分析では、反応時間の効果がやや大きく推定された</td>
            </tr>
            <tr>
              <td className={`${TD} font-medium`}>Vohs ら（2021）</td>
              <td className={TD}>36施設・3,531人</td>
              <td className={TD}>事前に登録した基準で約3割の参加者を除いた確認的分析では、d=0.06（95%CI −0.02〜0.14）で、効果は確認されなかった。除外をしない探索的分析では、ごく小さな効果が見られた</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        2021年の Vohs らの追試には、自我消耗説を進めてきた研究者も参加しています。著者らは、この効果は以前考えられていたほど確実なものではなく、あるとしても小さい（ゼロの可能性も含む）とまとめました。
        探索的な分析で見られた小さな効果についても、再現されるまでは暫定的なものとして扱うべきだとしています。
      </p>
      <p>
        疲れの感じ方については、研究によって結果が違いました。2016年の追試では、最初の課題を難しくしたグループは、努力や難しさ、いらだちをより強く報告しましたが、疲労の報告には差がありませんでした。
        2021年の Vohs らの追試では、最初の課題を難しくしたグループのほうが、疲労感もやや高くなりました。
        また、探索的な分析では、疲労感を強く報告した人ほど、次の課題での効果が大きい傾向が見られました。
      </p>
      <p>
        まとめると、「大きな効果」は大規模な追試で再現されませんでした。ただし、小さな効果があるかどうかについては、研究によって結果が分かれています。
        「自我消耗は存在しないと証明された」わけでも、従来の説明が十分に支持されたわけでもありません。
      </p>

      <h2>なぜ研究結果が一致しないのか</h2>
      <p>理由は一つに決まっていませんが、次のような点が指摘されています。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">試された課題が限られている</p>
          <p className="text-stone-600 leading-[1.9]">大規模な追試で使われたのは、それまでの研究で使われてきた多くの課題のうち、ごく一部の組み合わせです。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">最初の課題が短い</p>
          <p className="text-stone-600 leading-[1.9]">多くの追試では、最初の課題は10分に満たない長さでした。負担が小さすぎた可能性を、著者ら自身も挙げています。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">効果が小さいと、見つけるのに非常に多くの人が必要になる</p>
          <p className="text-stone-600 leading-[1.9]">Dang らは、d=0.10程度の効果を80%の確率で検出するには、各条件に約1,571人が必要だと試算しています。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">初期の研究の偏り</p>
          <p className="text-stone-600 leading-[1.9]">効果の出た研究ほど発表されやすかった可能性が指摘されています。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">分析方法をめぐる議論</p>
          <p className="text-stone-600 leading-[1.9]">偏りの補正の仕方によって、推定される効果の大きさが変わります。</p>
        </div>
      </div>
      <p>どれが主な理由なのかは、まだ決着していません。</p>

      <h2>自我消耗説以外にどのような説明があるのか</h2>
      <p>「資源が減る」以外の説明も出されています。</p>

      <h3>注意と意欲が移る、という考え方</h3>
      <p>
        先に自分を律する課題をすると、注意や意欲が一時的に別の方向へ移り、そのために次の自己制御がうまくいかなくなる、という説明が提案されています（Inzlicht &amp; Schmeichel, 2012）。
        燃料が減るのではなく、「何に注意が向き、何に力を向けたいか」が変わる、という見方です。
        これは資源の考え方に代わる確定した理論ではなく、注意と動機づけの変化から説明を試みる提案です。
        提案者自身も、まだ証拠が足りない部分があるとしています。
      </p>

      <h3>疲れと意欲の関係</h3>
      <p>
        20人が約2時間半、記憶を使う課題を続けた実験があります（Herlambang et al., 2019）。疲れの感覚は時間とともに強まりました。
        しかし、成績が下がったのは報酬のない時間帯で、報酬のある時間帯では正答率が保たれていました。
        疲れは本物でも、成績が下がるかどうかには意欲が関わっている、という結果です。
        人数の少ない実験室研究なので、ここから言えることには限りがあります。
      </p>

      <h3>「意志力は限られている」と思うかどうか</h3>
      <p>
        この点は、研究によって結果が分かれています。2021年の Vohs らの追試では、探索的な分析で、意志力についての考え方による結果の違いは見られませんでした。
        Dang らの追試では、全参加者を対象にした分析で、反応時間について違いが見られましたが、ランダムに回答した可能性のある参加者を除くと見られなくなり、著者らは明確な裏付けにはならないとしています。
      </p>

      <h2>疲労や判断の負担をどう考えればよいのか</h2>
      <p>ここまでの研究から、次のように整理できます。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">疲れは本物です</p>
          <p className="text-stone-600 leading-[1.9]">長く頭を使えば、疲れの感覚は強まります。追試で問われたのは、疲れの有無ではなく、「意志力という燃料が減る」という説明です。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">気の持ちようの問題でもありません</p>
          <p className="text-stone-600 leading-[1.9]">意欲が関わるといっても、「やる気を出せばよい」という意味ではありません。課題の意味や報酬、休める時間、置かれた状況などが関わっていると考えられます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">判断疲れという考え方も、研究はまだ途中です</p>
          <p className="text-stone-600 leading-[1.9]">医療現場の判断疲れについて調べたレビューでは、直接測定した研究は1件にとどまり、定義もまだ定まっていないとされています（Grignoli et al., 2025）。</p>
        </div>
      </div>

      <h2>支援職の場面に置き換えると</h2>
      <p>ここからは、研究を支援職の場面に置き換えた筆者の整理です。研究が支援の現場で直接確かめたことではありません。</p>
      <p>
        夕方になると判断が重くなる、ケース会議のあとに何も決められない。こうした経験は、「意志が弱いから」と一言では片づけられません。
        疲れ、注意の向き、その判断に意味を感じられるかどうか、そして状況そのものの負担が重なっている可能性があります。
      </p>
      <p>
        判断をあらかじめ決めておく、急がない判断を持ち越す、といった工夫は、「燃料が減る」という説明が正しくなくても成り立ちます。
        ただし、こうした工夫の効果が研究で直接確かめられたわけではありません。
        支援職の判断の負担と具体的な工夫については、別の記事で扱っています。
        {/* 案内候補: /articles/helper-decision-fatigue(A023 支援職の意思決定疲労とは)。未承認のためリンク未実装 */}
      </p>

      <h2>研究でまだわかっていないこと</h2>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">小さな効果があるかどうか</p>
          <p className="text-stone-600 leading-[1.9]">あるとすれば、どんな条件で生じるのか。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">日常の疲れとの関係</p>
          <p className="text-stone-600 leading-[1.9]">実験室の短い課題と、長時間の勤務や夜勤のような疲れが、同じものとして扱えるのか。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">支援職の場面</p>
          <p className="text-stone-600 leading-[1.9]">今回紹介した研究は、支援職を対象にしたものではありません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">地域と文化</p>
          <p className="text-stone-600 leading-[1.9]">日本の職場にそのまま当てはまるかはわかっていません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">仕組み</p>
          <p className="text-stone-600 leading-[1.9]">注意や意欲の変化で説明できるのか。</p>
        </div>
      </div>

      <h2>持ち帰る問い</h2>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・「もう無理」と感じるとき、力が尽きたのでしょうか。それとも、力を向ける理由や余裕が見えにくくなっているのでしょうか。</li>
          <li>・判断が重く感じる時間帯や場面に、何か共通していることはありますか。</li>
        </ul>
      </div>
      <p>答えは一つではありません。日によっても、状況によっても変わるはずです。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、工夫だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          疲れが強い、眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
        </p>
        <SafetyContact />
      </div>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
            {/* 4問目の案内候補: /articles/helper-decision-fatigue(A023)。未承認のためリンク未実装 */}
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        ※ここで紹介した研究の多くは、大学生や若い成人を対象にした、実験室での短い課題による研究です。支援職に限った研究ではありません。
        本記事は研究を支援職向けに整理したもので、医学的な診断や治療に代わるものではありません。
      </p>

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        参考文献：Baumeister, R. F., Bratslavsky, E., Muraven, M., &amp; Tice, D. M. (1998). Ego depletion: Is the active self a limited resource? <em>Journal of Personality and Social Psychology</em>, 74(5), 1252–1265. <a href="https://pubmed.ncbi.nlm.nih.gov/9599441/" {...A}>https://pubmed.ncbi.nlm.nih.gov/9599441/</a>／
        Hagger, M. S., Wood, C., Stiff, C., &amp; Chatzisarantis, N. L. D. (2010). Ego depletion and the strength model of self-control: A meta-analysis. <em>Psychological Bulletin</em>, 136(4), 495–525. <a href="https://doi.org/10.1037/a0019486" {...A}>https://doi.org/10.1037/a0019486</a>／
        Carter, E. C., Kofler, L. M., Forster, D. E., &amp; McCullough, M. E. (2015). A series of meta-analytic tests of the depletion effect: Self-control does not seem to rely on a limited resource. <em>Journal of Experimental Psychology: General</em>, 144(4), 796–815. <a href="https://doi.org/10.1037/xge0000083" {...A}>https://doi.org/10.1037/xge0000083</a>／
        Cunningham, M. R., &amp; Baumeister, R. F. (2016). How to make nothing out of something: Analyses of the impact of study sampling and statistical interpretation in misleading meta-analytic conclusions. <em>Frontiers in Psychology</em>, 7, 1639. <a href="https://doi.org/10.3389/fpsyg.2016.01639" {...A}>https://doi.org/10.3389/fpsyg.2016.01639</a>／
        Hagger, M. S., Chatzisarantis, N. L. D., et al. (2016). A multilab preregistered replication of the ego-depletion effect. <em>Perspectives on Psychological Science</em>, 11(4), 546–573. <a href="https://doi.org/10.1177/1745691616652873" {...A}>https://doi.org/10.1177/1745691616652873</a>／
        Dang, J., Barker, P., Baumert, A., et al. (2021). A multilab replication of the ego depletion effect. <em>Social Psychological and Personality Science</em>, 12(1), 14–24. <a href="https://doi.org/10.1177/1948550619887702" {...A}>https://doi.org/10.1177/1948550619887702</a>／
        Vohs, K. D., Schmeichel, B. J., et al. (2021). A multisite preregistered paradigmatic test of the ego-depletion effect. <em>Psychological Science</em>, 32(10), 1566–1581. <a href="https://doi.org/10.1177/0956797621989733" {...A}>https://doi.org/10.1177/0956797621989733</a>／
        Inzlicht, M., &amp; Schmeichel, B. J. (2012). What is ego depletion? Toward a mechanistic revision of the resource model of self-control. <em>Perspectives on Psychological Science</em>, 7(5), 450–463. <a href="https://doi.org/10.1177/1745691612454134" {...A}>https://doi.org/10.1177/1745691612454134</a>／
        Herlambang, M. B., Taatgen, N. A., &amp; Cnossen, F. (2019). The role of motivation as a factor in mental fatigue. <em>Human Factors</em>, 61(7), 1171–1185. <a href="https://doi.org/10.1177/0018720819828569" {...A}>https://doi.org/10.1177/0018720819828569</a>／
        Grignoli, N., Manoni, G., Gianini, J., Schulz, P., Gabutti, L., &amp; Petrocchi, S. (2025). Clinical decision fatigue: A systematic and scoping review with meta-synthesis. <em>Family Medicine and Community Health</em>, 13(1), e003033. <a href="https://doi.org/10.1136/fmch-2024-003033" {...A}>https://doi.org/10.1136/fmch-2024-003033</a>
      </p>
    </ArticleLayout>
  )
}

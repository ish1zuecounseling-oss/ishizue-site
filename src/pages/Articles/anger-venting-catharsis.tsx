import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"

/*
 * 心理学の“よく聞く話”を確かめる(シリーズ1本目)
 * 関連記事への案内:A112 感情の粒度・A110 抑えると整理の違い・A144 利用者にイライラ・A044 仕事のことが頭から離れない(2026-12-20 承認)。
 * FAQ の最後の質問(A144)は FAQ 構造化データにも使う文字列のため、リンクにしていない。
 */

const FAQ_ITEMS = [
  {
    q: "怒りは我慢したほうがいいのですか？",
    a: "我慢すればよい、という意味ではありません。感情を押し込める「抑制」には、続けると負担がかかる可能性が指摘されています。ぶつけることと押し込めること以外にも、呼吸を整えて鎮める、気持ちに名前をつける、といった扱い方があります。",
  },
  {
    q: "運動すると怒りは減りますか？",
    a: "一概には言えません。研究をまとめた分析では、球技や体育では怒りが下がる方向の結果が出ていました。一方、ジョギングでは増える方向の結果でした。運動の種類ごとの研究数は少なく、結果にはばらつきがあります。",
  },
  {
    q: "人に話すのは「発散」と同じですか？",
    a: "同じとは限りません。話すことが怒りにどう働くかは、今回紹介した研究では直接調べられていません。相手を責める話を何度も繰り返すのか、自分の気持ちに名前をつけて整理するのかで、意味合いは違ってくると考えられます。",
  },
  {
    q: "物を叩くと、すっきりする気がします。",
    a: "その場で感じる「すっきり感」と、怒りの強さは別のものとして測られています。研究をまとめた分析では、物を叩く・蹴る活動に怒りを下げる効果ははっきりしませんでした。相手のことを考えながら叩いた実験では、怒りが強まりました。",
  },
  {
    q: "怒りやすいのは、支援職に向いていないからですか？",
    a: "この記事で紹介した研究は、性格や適性を調べたものではありません。利用者への苛立ちが増える背景には、疲れや消耗が関わっていることもあります。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"
const TH = "text-left py-2 px-2 font-medium text-stone-700 align-top"
const TD = "py-2 px-2 align-top"
const ROW = { borderBottom: "1px solid #f0efed" }

export default function AngerVentingCatharsis() {
  return (
    <ArticleLayout
      title="怒りは吐き出せば減るのか｜発散・言葉にする・鎮めるの違いと研究でわかっていること"
      description="「怒りはため込まずに吐き出したほうがいい」とよく言われます。サンドバッグを使った実験と、154の研究をまとめた分析から、怒りを「ぶつける」「言葉にする」「鎮める」「抑える」の違いと、研究でまだわかっていないことを整理します。"
      url="https://www.ishizue-counseling.jp/articles/anger-venting-catharsis"
      date="2026-12-20"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        利用者の言葉にカッとした。会議が終わっても、腹立たしさが収まらない。<br />
        そんなとき、「ため込むと体に悪いから、どこかで吐き出したほうがいい」と考える人は少なくないと思います。
      </p>

      <p>
        怒りを感じること自体は、自然な反応です。この記事で確かめたいのは、怒りを感じたあと、どう扱うと落ち着きやすいのか、という点です。
        研究でわかっていることと、まだわかっていないことを分けて見ていきます。
      </p>

      <p className="text-xs text-stone-400">「心理学の“よく聞く話”を確かめる」シリーズの1本目です。</p>

      <h2>「ため込むと爆発する」という説明</h2>
      <p>
        怒りは圧力のように内側にたまり、出さないといつか爆発する。だから、叩く、叫ぶ、思い切り体を動かすといった方法で外に出せば、すっきりして怒りも減る——。
        こうした考え方は、「カタルシス（浄化）」の考え方としてよく知られています。
      </p>
      <p>
        直感的にわかりやすい説明です。ただ、この説明は「怒りを出す」とひとまとめにしていて、出し方の違いを区別していません。
        研究では、この点が大きな分かれ目になりました。
      </p>

      <h2>発散すると怒りはどうなるか——サンドバッグの実験</h2>
      <p>
        心理学者のブッシュマンは、アメリカの大学生600人を対象に実験を行いました（Bushman, 2002）。
      </p>
      <p>
        まず、参加者を怒りを感じる状況に置きました。参加者は短い文章を書き、別の参加者から「今まで読んだ中で最悪の文章の一つだ」と酷評されます（実際には、この相手は架空の人物でした）。
      </p>
      <p>そのうえで、参加者を次の3つのグループに分けました。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・挑発した相手の写真を見て、その人のことを考えながらサンドバッグを叩く</li>
          <li>・体を鍛えることを考えながら、サンドバッグを叩く</li>
          <li>・叩かずに、静かに座って待つ</li>
        </ul>
      </div>
      <p>
        その後、怒りの程度を質問紙で測りました。さらに、相手に大きな音を浴びせることができる課題で、攻撃的な行動を測りました。
      </p>
      <p>結果は、怒りと攻撃的な行動で少し違いました。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">怒りの強さ</p>
          <ul className="text-stone-600 space-y-1 leading-[1.9]">
            <li>・相手のことを考えながら叩いたグループは、ほかの2つのグループより怒りが強くなりました。</li>
            <li>・体を鍛えることを考えながら叩いたグループと、何もしなかったグループの間には、怒りの差がありませんでした。</li>
          </ul>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">攻撃的な行動</p>
          <ul className="text-stone-600 space-y-1 leading-[1.9]">
            <li>・相手のことを考えながら叩いたグループは、何もしなかったグループより攻撃的な行動が多くなりました。</li>
            <li>・体を鍛えることを考えながら叩いたグループは、その中間でした。ほかの2つのグループとの差は、どちらも統計的に意味のある差ではありませんでした。</li>
          </ul>
        </div>
      </div>
      <p>著者は、何もしないほうが発散よりも効果的だったとまとめています。</p>
      <p>
        ただし、これは大学生を対象にした、実験室での一度きりの研究です。効果の大きさも小〜中程度でした。
        この結果だけで、あらゆる場面の「発散」を判断することはできません。
      </p>

      <h2>154の研究から見えたこと——怒りを下げやすかった活動、下げなかった活動</h2>
      <p>
        2024年には、ブッシュマンらが、怒りへの対処として行われた活動の研究をまとめて分析しました（Kjærvik &amp; Bushman, 2024）。
        154研究、184の独立した標本、計10,189人のデータです。
      </p>
      <p>
        対象は大学生だけではありません。学生以外の人、刑事施設の人、知的障害のある人も含まれ、実験室だけでなく現場で行われた研究も多く含まれています。
      </p>
      <p>分析では、活動を大きく2つに分けました。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">覚醒（心身の興奮・高ぶり）を下げる活動</p>
          <p className="text-stone-600 leading-[1.9]">呼吸法、リラクセーション、マインドフルネス、瞑想、ヨガなど</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">覚醒を上げる活動</p>
          <p className="text-stone-600 leading-[1.9]">ジョギング、球技、体育、筋力トレーニング、物を叩く・蹴るなど</p>
        </div>
      </div>
      <p>
        覚醒を下げる活動は、怒り、敵意、攻撃行動のいずれについても、下げる方向の結果がまとまって見られました。
        この傾向は、実験室でも現場でも、専門家が指導した場合でも、機器を使った場合でも、同じように見られました。
      </p>
      <p>
        覚醒を上げる活動は、全体としては怒りを下げる効果が見られませんでした。物を叩いたり蹴ったりする活動についても、怒りを下げる効果ははっきりしませんでした。
      </p>

      <h3>体を動かすことが、すべて逆効果というわけではない</h3>
      <p>一方で、運動の中でも結果は分かれました。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・球技や体育では、怒りが下がる方向の結果が出ていました。</li>
          <li>・覚醒を上げる活動でも、集団で行った場合や現場で行った場合には、怒りが下がる傾向が見られました。</li>
          <li>・ジョギングでは、怒りが増える方向の結果でした。</li>
        </ul>
      </div>
      <p>
        ただし、運動の種類ごとの研究数は少なく、結果にはばらつきがあります。著者ら自身も、この部分の結果は複雑だとしています。
        「この運動なら怒りが減る」と言える段階ではありません。
      </p>

      <h2>「出す」には種類がある——ぶつける・鎮める・言葉にする・抑える</h2>
      <p>
        ここまでの研究から言えるのは、「怒りを出すか、ためるか」という二択では足りない、ということです。
        怒りを感じたあとの扱い方には、少なくとも次のような違いがあります。
      </p>
      <div className="card overflow-x-auto my-6">
        <table className="w-full text-sm text-stone-600" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e7e5e4" }}>
              <th className={TH}>扱い方</th>
              <th className={TH}>例</th>
              <th className={TH}>研究との関係</th>
            </tr>
          </thead>
          <tbody>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>ぶつける（反すうしながら発散する）</td>
              <td className={TD}>相手のことを考え続けながら叩く・叫ぶ・責める</td>
              <td className={TD}>今回の研究では、怒りが下がらない、または強まる結果</td>
            </tr>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>鎮める</td>
              <td className={TD}>呼吸をゆっくりにする、その場を少し離れる、体の緊張をゆるめる</td>
              <td className={TD}>怒りを下げる方向の結果がまとまって見られた</td>
            </tr>
            <tr style={ROW}>
              <td className={`${TD} font-medium`}>言葉にする</td>
              <td className={TD}>「いま腹が立っている」「悔しい」と気持ちに名前をつける</td>
              <td className={TD}>別の研究の流れがある（感情のラベリング）。怒りへの対処法として直接確かめられたものではない</td>
            </tr>
            <tr>
              <td className={`${TD} font-medium`}>抑える</td>
              <td className={TD}>感じていないふりをする、押し込める</td>
              <td className={TD}>続けると負担がかかる可能性が指摘されている</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        感情を言葉にすること（感情のラベリング）については、脳画像を使った研究があります。
        感情を引き起こす刺激に対してその感情を言葉で表すと、脳の扁桃体の反応が弱まったという報告です（Lieberman et al., 2007）。
        ただし、この研究は、怒りを感じたときに「いま腹が立っている」と名づけることを、怒りへの対処法として直接確かめたものではありません。
        怒りへの効果が確かめられた方法、とまでは言えない点に注意が必要です。
        感情を細かく言い分けることについては、<Link to="/articles/emotional-granularity" className={LINK}>別の記事</Link>で詳しく扱っています。
      </p>
      <p>
        感情を押し込める「抑制」と、受け止め方を変える「再評価」の違いも、<Link to="/articles/emotion-suppression-vs-processing" className={LINK}>別の記事</Link>で扱っています。
      </p>
      <p>
        ここで押さえておきたいのは、「発散しない」ことは「我慢する」ことと同じではない、という点です。
        ぶつけない選択肢には、鎮めることも、言葉にすることもあります。
      </p>

      <h2>研究でまだわかっていないこと</h2>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">長く続けたときの効果</p>
          <p className="text-stone-600 leading-[1.9]">分析された研究では、活動の期間がさまざまです。長い期間続けたときの効果は、著者らも今後の課題としています。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">地域と文化</p>
          <p className="text-stone-600 leading-[1.9]">分析の対象は英語で書かれた研究に限られ、欧米などの研究が中心です。日本の職場にそのまま当てはまるかはわかっていません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">支援職の場面</p>
          <p className="text-stone-600 leading-[1.9]">支援の現場での怒りを対象にした研究ではありません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">人に話すこと</p>
          <p className="text-stone-600 leading-[1.9]">信頼できる人に話すことが怒りにどう働くかは、今回紹介した研究では扱われていません。話す内容や相手によって違う可能性もあり、ここでは判断できません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">研究の偏り</p>
          <p className="text-stone-600 leading-[1.9]">運動などの研究では、はっきりした結果が出た研究ほど発表されやすい偏りの影響が大きい、と指摘されています。</p>
        </div>
      </div>

      <h2>支援の場に置き換えると</h2>
      <p>
        ここからは、研究を支援職の場面に置き換えた筆者の整理です。研究が支援の現場で直接確かめたことではありません。
      </p>

      <h3>利用者の前で「出さない」ことは、我慢と同じではない</h3>
      <p>
        利用者の前で怒りをぶつけないことは、支援の場では多くの場合必要です。ただ、それを「押し込める」ことだけで済ませる必要はありません。
      </p>
      <p>
        その場を少し離れる、息を整える、といった「鎮める」動きは、ぶつけることとも押し込めることとも違う、もう一つの選択肢です。
      </p>

      <h3>書く・話すときに気をつけたいこと</h3>
      <p>
        仕事のあとに感じたことを<Link to="/articles/helper-irritated-at-client" className={LINK}>書き出したり、信頼できる人に話したり</Link>することは、怒りを言葉にする機会になります。
      </p>
      <p>
        相手への怒りを何度もなぞり直すような書き方や話し方は、反すうにつながることも考えられます。
        ただし、書くことや人に話すことが、サンドバッグの実験と同じ結果になると確かめられたわけではありません。
      </p>
      <p>
        書いたあと、話したあとに、少し落ち着いたのか、かえって怒りが強まったのか。自分の反応を見てみることが、一つの手がかりになります。
      </p>
      <p>
        考えが止まらなくなる状態については、<Link to="/articles/helper-rumination" className={LINK}>別の記事</Link>で扱っています。
      </p>

      <h2>持ち帰る問い</h2>
      <p>
        怒りは、何かが自分にとって重要だと感じられたときにも生じます。難しくなりやすいのは、怒りそのものより、そのあとの扱い方です。
      </p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・あなたの「発散」は、怒りを鎮めていますか。それとも、温め直していますか。</li>
          <li>・ぶつけることと我慢すること以外に、いまのあなたが取れる選択肢はありますか。</li>
        </ul>
      </div>
      <p>答えは一つではありません。場面や相手によっても変わるはずです。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、怒りの扱い方だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          怒りが強い、眠れない、気分の落ち込みが強い、仕事や生活、人間関係に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
        </p>
        <SafetyContact />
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

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        ※ここで紹介した研究の多くは欧米で行われたもので、支援職に限った研究ではありません。
        本記事は研究を支援職向けに整理したもので、医学的な診断や治療に代わるものではありません。
      </p>

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        参考文献：Bushman, B. J. (2002). Does venting anger feed or extinguish the flame? Catharsis, rumination, distraction, anger, and aggressive responding. <em>Personality and Social Psychology Bulletin</em>, 28(6), 724–731.／
        Kjærvik, S. L., &amp; Bushman, B. J. (2024). A meta-analytic review of anger management activities that increase or decrease arousal: What fuels or douses rage? <em>Clinical Psychology Review</em>, 109, 102414. <a href="https://doi.org/10.1016/j.cpr.2024.102414" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.cpr.2024.102414</a>／
        Lieberman, M. D., Eisenberger, N. I., Crockett, M. J., Tom, S. M., Pfeifer, J. H., &amp; Way, B. M. (2007). Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli. <em>Psychological Science</em>, 18(5), 421–428. <a href="https://doi.org/10.1111/j.1467-9280.2007.01916.x" target="_blank" rel="noopener noreferrer">https://doi.org/10.1111/j.1467-9280.2007.01916.x</a>
      </p>
    </ArticleLayout>
  )
}

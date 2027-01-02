import SafetyCard from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleBottomCTA from "../../components/ArticleBottomCTA"

export default function HelperSelfEffacementFamily() {
  return (
    <ArticleLayout
      title="職場では謙遜するのに、家族には素直に話せる理由｜支援職が負担を伝えにくいとき"
      description="家族には「うまくいった」と言えるのに、職場では「まだまだです」と控えめになる——。成功の語り方が相手によって変わることを示した研究（村本・山口, 2003）を紹介し、そこから支援職が職場で負担を伝えにくいときの見方と、話せる場の持ち方を、筆者の考察として整理します。"
      url="https://www.ishizue-counseling.jp/articles/helper-self-effacement-family"
      date="2026-04-18"
      tags={["burnout", "boundary", "compassion"]}
    >

      <div className="mb-8 p-4 rounded-xl" style={{ background: "#f5f0eb", border: "1px solid #e8ddd4" }}>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium mb-3" style={{ color: "#8FAF9F" }}>この記事でわかること</p>
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>誰に話すかで、成功の語り方が変わる（村本・山口, 2003の研究から）</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>職場で負担まで控えめに伝えてしまうときの見方（筆者の考察）</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>職場でも家庭でも話しにくいときの、話せる場の持ち方</li>
        </ul>
      </div>

      <p className="text-stone-500 text-sm leading-relaxed mb-6 pl-4 border-l-2 border-stone-200">
        職場では、うまくいったことも、しんどいことも、つい控えめに伝えてしまう——そんな経験を扱う記事です。
      </p>
      <p>大変なケースをなんとか乗り越えた。家族に話すときは「今日うまくいった」と素直に言える。でも職場では「いや、まだまだです」「運が良かっただけで」と言ってしまう——</p>
      <p>そして気づくと、忙しさやしんどさについても、職場では「大丈夫です」「たいしたことはありません」と控えめに伝えている。</p>
      <p>この使い分けに心当たりはありませんか。ここではまず、成功の語り方について調べた村本・山口（2003）の研究を紹介します。そのあとで、支援職の職場で負担を伝える場面について、研究から離れて筆者の考えを述べます。どこまでが研究で、どこからが考察かは、それぞれの節で示します。</p>

      <h2>日本人は「誰に話すか」で語り方が変わる</h2>
      <p className="text-xs text-stone-500">【研究で示されたこと】</p>
      <p>村本・山口（2003）は、日本人が自分の成功をどのように語るかを、社会調査で調べました。その結果、次のような傾向が示されています。</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-3">家族に話すとき</p>
        <p className="text-sm text-stone-600 leading-[1.9]">自己奉仕的——「うまくいった」「頑張れた」と素直に喜びを表す傾向。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-3">職場や社会集団に話すとき</p>
        <p className="text-sm text-stone-600 leading-[1.9]">自己卑下的——「まだまだです」「運が良かっただけ」と謙遜して控えめに話す傾向。</p>
      </div>
      <p>同じ出来事でも、誰に話すかによって語り方が変わる——この研究は、そうした語り分けがあることを示しています。研究が扱ったのは、あくまで<strong>成功の語り方</strong>です。</p>

      <h2>なぜ家族には素直に喜べるのか</h2>
      <p className="text-xs text-stone-500">【研究の説明と、筆者の言いかえ】</p>
      <p>研究では、こうした語り分けの違いを、家族や職場といった集団との関係のあり方から説明しています。筆者なりに言いかえると、家族は「一体感の強い関係」といえるかもしれません。家族の誰かが成功すると、ほかのメンバーもそれを我が事のように喜ぶ。個人の成功が家族全体で共有される、という関係です。</p>
      <p>そうした関係では、「相手の面子を守るために自分を控えめに見せる」という配慮の必要が小さくなると考えられます。喜びを素直に表しても、相手の自尊心を傷つけることになりにくいからです。</p>

      <h2>なぜ職場では謙遜するのか</h2>
      <p className="text-xs text-stone-500">【筆者の言いかえ】</p>
      <p>一方、職場は、お互いが独立した個人として、相手の面子と自分の面子を守り合う関係といえるかもしれません。</p>
      <p>そうした関係では、自分の成功を堂々と語ることが、相手の自尊心を傷つけるかもしれないという気がかりにつながります。「まだまだです」と言うことは、相手との関係を円滑に保つための配慮として働いている、と考えることができます。</p>
      <p>この謙遜は、自分を犠牲にしているとはかぎりません。謙遜しながらも、相手から「いや、すごいですね」と返してもらえることをどこかで期待している——そうしたやりとりで、お互いの関係が保たれている面もあると筆者は考えます。謙遜すること自体は、職場の関係を支える自然なふるまいの一つです。</p>

      <h2>職場で負担まで控えめに伝えてしまうとき</h2>
      <p className="text-xs text-stone-500">【ここからは研究の結果ではなく、筆者の考察です】</p>
      <p>村本・山口（2003）が調べたのは成功の語り方で、負担や困りごとの伝え方は、この研究の対象外です。そのうえで、支援職の方の話を聞いてきた筆者の経験から、職場で似たような控えめさが、負担を伝える場面にも出ることがあると感じています。</p>
      <div className="card space-y-2 text-sm text-stone-600 leading-[1.9]">
        <p>・申し送りで「何か困っていることは？」と聞かれ、少し迷ってから「大丈夫です」と答える。</p>
        <p>・上司に「担当が一件増えるけど、いける？」と聞かれ、「はい、なんとか」と返す。</p>
        <p>・体調がすぐれない日も、「たいしたことないので」と前置きしてから少しだけ話す。</p>
      </div>
      <p>「大丈夫です」と言い続けるうちに、周りから負担が見えにくくなり、一人で抱える形になることもあります。</p>
      <p>ただ、どこまで率直に話せるかは、職場の関係性や、話しても安全だと感じられるかどうか、立場の違いによって大きく変わります。控えめに伝えるのは、その職場で身を守るための判断であることも少なくありません。率直に話すことが、いつでも正しいわけではありません。</p>
      <p>そのうえで、負担については、成功のときほど控えめにしなくてよい場面もある、と知っておくことには意味があると考えます。たとえば、気持ちではなく事実だけを短く伝える（「今月は担当が○件で、記録が時間内に終わらない日が週に○回あります」）という伝え方もあります。どの場面で、誰に伝えるかは、あなたが選んでかまいません。</p>
      <p>職場でなぜ相談しにくくなるのか、その構造については<Link to="/articles/why-support-workers-cannot-ask-for-help" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">「支援職がなぜ相談できないのか」</Link>で詳しく扱っています。</p>

      <h2>職場でも家庭でも話しにくいとき</h2>
      <p>職場だけでなく、家族にも素直に話しにくいと感じている人もいるかもしれません。</p>
      <p>家族に話しにくい理由は、人によってさまざまです。心配をかけたくない、仕事の内容を話しにくい、話す時間がとれない——どれも自然なことで、話しにくいこと自体が問題なわけではありません。</p>
      <p>ただ、職場でも家庭でも、しんどさを言葉にする機会がほとんどないと感じるなら、職場や家庭とは別に、安心して話せる相手や場（信頼できる人や専門家など）に話してみることも一つの方法です。</p>
      <p>負担を控えめに伝えることにとどまらず、自分を後回しにする働き方そのものを見直したいときは、<Link to="/articles/helper-stop-self-sacrifice" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">「支援職の自己犠牲をやめたいと感じたとき」</Link>も参考にしてください。</p>

      <SafetyCard />

      <div className="mt-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-sm font-medium text-stone-700 mb-3">関連する記事</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/why-support-workers-cannot-ask-for-help" className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-2 transition-colors">
            → 支援職がなぜ相談できないのか｜「助けを求められない」構造と出口
          </Link>
          <Link to="/articles/helper-self-blame" className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-2 transition-colors">
            → 支援職の自責感｜「自分のせいだ」が止まらない理由と対処法
          </Link>
        </div>
      </div>

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：村本由紀子・山口勧（2003）「"自己卑下"が消えるとき——内集団の関係性に応じた個人と集団の成功の語り方」心理学研究，74(3), 253-262 ／ Muramoto, Y., & Yamaguchi, S.（1997）Another type of self-serving bias. Japanese Journal of Experimental Social Psychology, 37, 65-75 ／ Markus, H. R., & Kitayama, S.（1991）Culture and the self. Psychological Review, 98, 224-253
      </p>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-sm font-medium text-stone-800 mb-3" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          「大丈夫です」が口ぐせのように感じるとき
        </p>
        <ul className="space-y-1.5 mb-4">
          <li className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed"><span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>職場で調子を聞かれると、考える前に「大丈夫です」と答えている</li>
          <li className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed"><span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>負担を話すとき、「たいしたことないんですけど」と前置きしている</li>
          <li className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed"><span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>少し話したあとで、「言いすぎたかな」と気になる</li>
        </ul>
        <p className="text-xs text-stone-500 leading-relaxed">
          どれも、職場の関係を大切にしてきたからこそのふるまいかもしれません。<strong className="text-stone-700">控えめさを無理に変える必要はありません。負担について話せる相手や場面が一つあれば、それで十分です。</strong>
        </p>
      </div>
      <ArticleBottomCTA hideBridgeIntro />
    </ArticleLayout>
  )
}

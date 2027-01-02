import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleBottomCTA from "../../components/ArticleBottomCTA"
import CounselingServiceNotice from "../../components/CounselingServiceNotice"
import { ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

export default function HelperGoalAdjustment() {
  return (
    <ArticleLayout
      title="やめたいのにやめられないときの対処法｜目標調整の心理学"
      description="「続けるか、やめるか」で行き詰まったとき、その間には、目標の水準・方法・内容・期限を調整するという選択肢があります。困難な目標への対処についての研究でわかっていることと、支援の仕事で使える整理の仕方を紹介します。"
      url="https://www.ishizue-counseling.jp/articles/helper-goal-adjustment"
      date="2026-04-18"
      tags={["burnout", "boundary", "compassion"]}
    >

      <div className="mb-8 p-4 rounded-xl" style={{ background: "#f5f0eb", border: "1px solid #e8ddd4" }}>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium mb-3" style={{ color: "#8FAF9F" }}>この記事でわかること</p>
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>「続ける」と「やめる」の間にある、目標を調整するという選択肢</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>困難な目標への対処について、研究でわかっていることとわかっていないこと</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>支援の仕事で、目標を見直すための小さな問い</li>
        </ul>
      </div>

      <p className="text-stone-500 text-sm leading-relaxed mb-6 pl-4 border-l-2 border-stone-200">
        「やめたい」と「やめられない」。どちらも、本当の気持ちかもしれません。
      </p>
      <p>
        「もっと頑張れば利用者の状態が改善するはずだ」<br />
        「こんなことで諦めてはいけない」<br />
        「自分が続けなければ誰がやるのか」——
      </p>
      <p>
        支援の仕事では、諦めないこと・続けることが大切にされがちです。
        その一方で、続けるほどに疲れが重なり、「もうやめたい」と感じることもあります。
      </p>
      <p>
        この記事は、続けるか、やめるかを決めるためのものではありません。
        その手前で、今の目標の持ち方を見直すための視点を紹介します。
      </p>

      <h2>「続ける」か「やめる」かの間に、調整できる部分がある</h2>
      <p>
        目標がうまくいかないとき、「このまま続けるか、きっぱりやめるか」の二択で考えてしまうことがあります。
        でも、目標には、続けながら少しずつ動かせる部分があります。
        ここでは、4つに分けて考えてみます。
      </p>
      <div className="card">
        <ul className="space-y-2 text-sm text-stone-600 leading-[1.9]">
          <li><strong className="text-stone-700">水準</strong>：どこまでを目指すか。目指すレベルを下げる、または区切る。</li>
          <li><strong className="text-stone-700">方法</strong>：どうやって目指すか。やり方や、誰と取り組むかを変える。</li>
          <li><strong className="text-stone-700">内容</strong>：何を目指すか。目指すものの中身を、別のものに置き換える。</li>
          <li><strong className="text-stone-700">期限</strong>：いつまでに目指すか。時間の区切りを延ばす、または決め直す。</li>
        </ul>
      </div>
      <p>
        目標を調整することは、「諦めること」と同じではありません。
        どこを動かし、どこを動かさないかを、自分で選び直すことです。
        なお、「期限」は、次に紹介する研究には含まれていない、この記事独自の視点です。
      </p>

      <h2>研究でわかっていること——困難な目標への5つの対処</h2>
      <p>
        外山・長峯（2022）は大学生を対象に、目標の達成が難しくなったときの対処のしかたを測る尺度をつくり、
        それぞれの対処とwell-being（心理的な健康や幸福感）との関係を調べました。
        尺度は、次の5つの対処に分かれています。
      </p>
      <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9] mb-4">
        <li>・目標水準の調整（目指すレベルを変える）</li>
        <li>・目標達成方略の調整（目指すやり方を変える）</li>
        <li>・目標内容の調整（目指すものの中身を変える）</li>
        <li>・目標断念（目標をあきらめる）</li>
        <li>・目標継続（そのまま続ける）</li>
      </ul>
      <p>結果として、次のような関連が報告されています。</p>
      <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9] mb-4">
        <li>・目標断念は、well-beingと負の関連がありました。</li>
        <li>・目標内容の調整は、well-beingと正の関連がありました。</li>
        <li>・目標水準の調整と目標達成方略の調整では、関連するwell-beingの側面が異なっていました。</li>
        <li>・目標継続は、心理的なwell-beingと関連していた一方で、抑うつとも関連していました。</li>
      </ul>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">この研究でわかったこと</p>
        <p className="text-sm text-stone-600 leading-[1.9] mb-3">
          大学生では、困難な目標への対処のしかたと、well-being・抑うつとの間に関連が見られたこと。
        </p>
        <p className="text-sm font-medium text-stone-700 mb-2">わかっていないこと</p>
        <ul className="space-y-1 text-sm text-stone-600 leading-[1.9]">
          <li>・どの対処が、心の健康をよくしたり悪くしたりするのか（この研究は関連を報告したもので、原因と結果の関係を示したものではありません）</li>
          <li>・社会人や支援職の、仕事の目標にも当てはまるか</li>
          <li>・仕事を続けるか、辞めるかの判断の良し悪し</li>
        </ul>
      </div>
      <p>
        この研究から読み取れることの一つは、困難な目標への向き合い方が、
        「続ける」か「あきらめる」かの2つだけではない、ということです。
      </p>

      <h2>支援の仕事に当てはめると</h2>
      <p>
        ここからは研究の結果ではなく、記事としての考えです。
        支援の仕事でよくある目標を例に、調整の仕方を考えてみます。
        例は正解ではなく、考え方の一つです。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「この利用者を変えられるはず」（水準）</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「変える」を目指し続けると、うまくいかない日が続くたびに自分を責めることになりがちです。
          たとえば「今週、一度でも落ち着いて話せる時間をつくる」のように、目指すところを区切ってみる方法があります。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「全部、自分で対応しなければ」（方法）</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          目指すもの（よい支援）は変えずに、やり方を変えることもできます。
          たとえば、チームで分担する、記録や手順を見直す、相談する相手を決めておく、などです。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「理想の支援をしなければ」（内容）</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「理想の支援」を「自分が無理なく続けられる支援」に置き換えるなど、目指すものの中身を変えることもできます。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「今月中に何とかしなければ」（期限）</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「今月中に」を「半年かけて」に変えるなど、時間の区切りを決め直すこともできます。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">本人だけでは変えられない条件もある</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          人員、業務量、担当の割り当て、制度、組織の方針。
          目標が達成しにくいのは、目標の立て方のせいだけではないことがあります。
          自分で調整できるのは、自分の目標の持ち方までです。
          条件そのものを変えるには、職場との相談が必要になります。
          うまくいかないことを、すべて自分の工夫で埋めようとしなくてかまいません。
        </p>
      </div>

      <h2>自分の目標を整理する、4つの問い</h2>
      <p>
        記事として提案する、整理のための一つの型です。
        研究で効果が確かめられた方法ではありません。
      </p>
      <ol className="space-y-2 text-sm text-stone-600 leading-[1.9] list-decimal pl-5 mb-6">
        <li>今いちばん手放せない目標は何か</li>
        <li>何が、その目標を難しくしているのか（自分の力で変えられること／条件／その両方）</li>
        <li>水準・方法・内容・期限のうち、動かせそうなものはどれか</li>
        <li>動かせないものは何か。それは、誰と相談すれば動く可能性があるか</li>
      </ol>
      <div className="card">
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>・すべてに答えなくてもかまいません。</li>
          <li>・書いても、頭の中で考えるだけでもかまいません。</li>
          <li>・疲れているときは、今は考えない、という選択もあります。</li>
        </ul>
      </div>

      <h2>続けることも、離れることも</h2>
      <p>
        支援の仕事では、続けることへのプレッシャーが強くかかることがあります。
        「あなたがいなければ」「この利用者はどうなる」——
        こうした言葉が、立ち止まることを難しくすることもあります。
      </p>
      <p>
        目標を調整しても、今の仕事や職場を続けるのが難しいと感じることもあります。
        そのとき、離れることを考えるのも一つの選択です。
        反対に、続けると決めることも一つの選択です。
        どちらを選んでも、それは負けではありません。
      </p>
      <p>
        眠れない、気分が落ち込む、仕事や生活に支障が出ているときは、目標を見直すより先に、休むことや、医療機関に相談することを考えてください。休めるかどうかは、職場の体制にもよります。一人で調整しようとせず、職場に伝えることも考えてください。
      </p>
      <SafetyContact />
      <p>
        仕事を辞めるかどうかは、目標の調整とは別に、体調や生活、職場の状況を含めて考える必要があります。
        考え始めるときの材料として、「<Link to="/articles/helper-quit-timing-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">辞め時チェック</Link>」も使えます。
      </p>

      <CounselingServiceNotice>
        <div className="card">
          <p className="text-sm text-stone-600 leading-[1.9]">
            カウンセリングでは、「今の目標が本当に達成可能か」「別の形で意味を見出せないか」を
            一緒に整理することができます。
            諦めることへの罪悪感を丁寧に扱いながら、次の一歩を考える場として活用いただけます。
          </p>
        </div>
      </CounselingServiceNotice>
      {!ACCEPTING_NEW_CLIENTS && (
        <div className="card">
          <p className="text-sm text-stone-600 leading-[1.9]">
            いしずえのカウンセリングでは、「今の目標が本当に達成可能か」「別の形で意味を見出せないか」を一緒に整理することができます。ただ、現在、新規のご相談受付は休止しています。再開時にはLINEでお知らせします。
          </p>
        </div>
      )}

      <div className="card text-sm mb-4">
        <p className="font-medium text-stone-700 mb-1">次の一歩を選ぶなら</p>
        <p className="text-stone-600 leading-[1.9] mb-2">迷ったら、次の3つから一つ選んでみてください。</p>
        <ul className="space-y-3 text-stone-600 leading-[1.9]">
          <li>
            <span className="font-medium text-stone-700">続けるか、離れるかの判断の軸を整理したい方</span><br />
            → <Link to="/articles/helper-career-decision" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">このまま続けるか、離れるかで迷っているときに読むページ</Link>
          </li>
          <li>
            <span className="font-medium text-stone-700">離れることに罪悪感がある方</span><br />
            → <Link to="/articles/helper-guilt-about-leaving" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職が感じる「辞めることへの罪悪感」とは</Link>
          </li>
          <li>
            <span className="font-medium text-stone-700">うまくいかないと、自分を責めてしまう方</span><br />
            → <Link to="/articles/helper-self-blame" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職の自責感｜「自分のせいだ」が止まらない理由</Link>
          </li>
        </ul>
      </div>

      <div className="mt-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-sm font-medium text-stone-700 mb-3">関連する記事・ツール</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/helper-reality-shock" className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-2 transition-colors">
            → 「こんなはずじゃなかった」——リアリティショックと消耗
          </Link>
        </div>
      </div>

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：外山美樹・長峯聖人（2022）「人は困難な目標にどう対処すべきか？——困難な目標への対処方略尺度を作成して——」心理学研究，92(6), 543-553
      </p>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-sm font-medium text-stone-800 mb-3" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          立ち止まりたいのに、立ち止まれないとき
        </p>
        <p className="text-xs text-stone-500 leading-relaxed mb-3">
          頭では理解できていても——
        </p>
        <ul className="space-y-1.5 mb-4">
          <li className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed"><span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>やめたいと思っているのに、「諦めることへの罪悪感」でやめられない</li>
          <li className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed"><span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>続けることで消耗しているのに、止まり方がわからない</li>
          <li className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed"><span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>「もう少し頑張れば」と思い続けて、もう何年も経つ</li>
        </ul>
        <p className="text-xs text-stone-500 leading-relaxed">
          こうした状態はよく起こります。<br />
          これは、理解が足りないからでも、あなたの意志が弱いからでもありません。<strong className="text-stone-700">「諦めてはいけない」という思いが、立ち止まりにくさにつながっているのかもしれません。</strong>
        </p>
      </div>
      <ArticleBottomCTA hideBridgeIntro />
    </ArticleLayout>
  )
}

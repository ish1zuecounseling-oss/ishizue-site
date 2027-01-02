import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function EmpathyFatigueByJobType() {
  return (
    <ArticleLayout
      title="共感疲労が起こる職種別の特徴｜介護・看護・教員・福祉"
      description="共感疲労になりやすい仕事とは？介護・看護・教員・社会福祉士・保育士の仕事で、共感疲労がどんな場面で重なりやすいのか、職種ごとの特徴と、背景にある仕事の構造を公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/empathy-fatigue-by-job-type"
      date="2026-03-30"
    >

      <div className="mb-8 p-4 rounded-xl" style={{ background: "#f5f0eb", border: "1px solid #e8ddd4" }}>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium mb-3" style={{ color: "#8FAF9F" }}>この記事でわかること</p>
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>職種によって、共感疲労の重なり方が違う理由（4つの視点）</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>介護・看護・教員・相談援助・保育で、消耗が重なりやすい場面</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>自分の状態を見るための、3つの問い</li>
        </ul>
      </div>

      <p className="text-stone-500 text-sm leading-relaxed mb-6 pl-4 border-l-2 border-stone-200">
        看取りのあと、すぐ次の利用者のところへ行く。つらい話を聞いた直後に、授業に戻る。
      </p>
      <p>
        人を支える仕事では、誰かの苦しみに触れたあとも、気持ちを切り替える間がないまま次の仕事が続きます。
        共感疲労は、対人援助の仕事であれば職種を問わず起こりえます。
        ただ、<strong>何に共感し続けるのか、何を抱えたまま働くのか</strong>は、職種によって違います。
      </p>
      <p>
        この記事では、職種ごとに消耗が重なりやすい場面と、その背景にある仕事の構造を整理します。
        どの職業がいちばんなりやすいかを比べるものではありません。
        自分の仕事のどこで消耗が重なっているのかを見つける手がかりとして、読んでみてください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">似た言葉の使い分け（この記事での整理）</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>・<strong className="text-stone-700">共感疲労</strong>：相手の苦しみに継続的に関わり、共感し続けることで生じる消耗。Figley（1995）によって、トラウマを抱えた人を支える人の消耗として広く論じられるようになりました。</li>
          <li>・<strong className="text-stone-700">二次受傷（代理受傷）</strong>：相手のトラウマ体験に関わることで、支援者自身にトラウマに似た反応が出ること。共感疲労の一部として扱われる場合と、別の概念として扱われる場合があります。</li>
          <li>・<strong className="text-stone-700">情緒的消耗（バーンアウト）</strong>：長く続く業務の負荷によって、気力が尽きていく状態。共感の有無にかかわらず起こります。</li>
        </ul>
        <p className="text-xs text-stone-500 leading-[1.9] mt-2">
          研究者によって定義は異なり、実際にはこれらが重なって起きることもあります。
          違いを詳しく知りたい方は「<Link to="/articles/empathy-fatigue-vs-secondary-trauma" className={LINK}>二次受傷とは</Link>」「<Link to="/articles/compassion-fatigue-vs-burnout" className={LINK}>共感疲労とバーンアウトの違い</Link>」へ。
        </p>
      </div>

      <h2>職種によって違うのは「何を、どれくらい、抱えたまま働くか」</h2>
      <p>
        ここからは研究の結果ではなく、職種ごとの違いを読むための、この記事としての整理です。
        次の4つの視点で見ると、自分の仕事で消耗が重なりやすい場所が見えやすくなります。
      </p>
      <div className="card">
        <ul className="space-y-2 text-sm text-stone-600 leading-[1.9]">
          <li><strong className="text-stone-700">①触れる苦しみの種類</strong>：死や喪失、虐待、生活の困窮、病気など、日々どんな苦しみに触れるか。</li>
          <li><strong className="text-stone-700">②関わりの長さと深さ</strong>：短い関わりか、生活の全体に何年も関わるか。</li>
          <li><strong className="text-stone-700">③感情を出せるかどうか</strong>：冷静さや明るさを保つことが役割として求められ、自分の感情を表に出しにくいか。</li>
          <li><strong className="text-stone-700">④一人で抱える構造</strong>：守秘義務、職場での孤立、板挟みなど、話せる相手がいない状況があるか。</li>
        </ul>
      </div>
      <p>
        そして、どの職種にも共通して重なるのが、<strong>人員や業務量</strong>です。
        共感疲労は、本人の性格や能力だけで起きるものではなく、こうした仕事の構造と重なって起きることがあります。
      </p>

      <h2>介護職・介護福祉士</h2>
      <div className="card">
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：看取りのあと、気持ちを整える間もなく、次の利用者の食事介助に入る。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          介護職は、利用者の身体のケアと気持ちの支えを同時に担い、「生活の全体」に長く関わります（視点②）。
          関係が深くなりやすい分、利用者が亡くなったときの喪失感が、消耗に重なることがあります（視点①）。
        </p>
      </div>
      <p>
        夜勤や不規則な勤務による身体の疲れが重なると、「疲れているのが体なのか心なのか、わからない」状態になることもあります。
        人手が足りない職場では、一人ひとりの利用者に気持ちを向ける余裕そのものが削られていきます。
      </p>
      <p>
        詳しく：<Link to="/articles/care-worker-compassion-fatigue" className={LINK}>介護士の共感疲労</Link>／<Link to="/articles/care-worker-secondary-trauma" className={LINK}>介護士の二次受傷</Link>
      </p>

      <h2>看護師・医療職</h2>
      <div className="card">
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：急変の対応を終えて、何事もなかったように次の病室に入る。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          看護師は、患者の苦痛や死に日常的に向き合います（視点①）。
          その場では冷静に対応することが求められ、自分の感情を出しにくい場面が続きます（視点③）。
          感情を抑える状態が続くと、気持ちが動きにくくなったと感じる人もいます。
        </p>
      </div>
      <p>
        死の場面や、患者のつらい体験に繰り返し関わることは、二次受傷の観点からも見ておきたい負荷です。
        一方、患者や家族からのきつい言葉への対応は、感情労働としての消耗にあたります。
        どちらも、勤務中に感情を話せる場が少ないほど、一人で抱え込みやすくなります。
      </p>
      <p>
        詳しく：<Link to="/articles/nurse-compassion-fatigue" className={LINK}>看護師の共感疲労</Link>／<Link to="/articles/nurse-secondary-trauma" className={LINK}>看護師の二次受傷</Link>／<Link to="/articles/nurse-emotional-labor-hard" className={LINK}>看護師の感情労働</Link>
      </p>

      <h2>教員・スクールカウンセラー</h2>
      <div className="card">
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：休み時間に生徒の家庭のつらい事情を聞き、そのまま次の授業に戻る。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          教員は、授業・生徒指導・保護者対応・校務など、多くの役割を同時に担います。
          困難な状況にある生徒のことを抱えたまま、他の業務もこなし続けることになります（視点①・人員と業務量）。
        </p>
      </div>
      <p>
        スクールカウンセラーは、学校の中で一人職になりやすい立場です。
        相談内容の守秘義務があるため、聞いた話を誰かに話すことが難しく、一人で抱え込みやすい構造があります（視点④）。
        支援の成果が見えにくいことも、無力感につながることがあります。
      </p>
      <p>
        詳しく：<Link to="/articles/teacher-burnout" className={LINK}>教員のバーンアウト</Link>／<Link to="/articles/school-counselor-compassion-fatigue" className={LINK}>スクールカウンセラーの共感疲労</Link>
      </p>

      <h2>社会福祉士・相談支援専門員</h2>
      <div className="card">
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：本人の困りごとはよくわかるのに、使える制度やサービスがないと伝えなければならない。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          相談援助職は、利用者の複雑な生活課題に、長い期間関わります（視点②）。
          多職種や関係機関の調整役を担うことも多く、「誰かと誰かの間」で板挟みになりやすい立場です（視点④）。
        </p>
      </div>
      <p>
        制度の限界や社会の構造に直面したとき、「どうにもならない」という無力感が、消耗に重なることがあります。
        担当するケースが多い職場では、一人ひとりに十分に関われないことへの罪悪感を抱えることもあります。
      </p>
      <p>
        詳しく：<Link to="/articles/helper-social-worker-dilemma" className={LINK}>社会福祉士が抱えるジレンマ</Link>／<Link to="/articles/counselor-exhaustion" className={LINK}>相談員が「疲れた」と感じる理由</Link>
      </p>

      <h2>保育士・児童福祉職</h2>
      <div className="card">
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：子どもの体のあざに気づいた日も、いつもどおりの保育を続ける。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          保育士は、子どもの発達や気持ちに毎日寄り添う仕事です。
          虐待が疑われるケースや、発達に困難を抱える子どもへの対応は、気持ちの負荷が大きくなりやすい場面です（視点①）。
        </p>
      </div>
      <p>
        保護者との関係が難しくなることもあり、「子どもへの支援」と「保護者への対応」の両方で消耗する、二重の負荷がかかります。
        子どもの人数に対して人手が足りない状況も、その負荷を大きくします。
      </p>
      <p>
        詳しく：<Link to="/articles/nursery-teacher-limit" className={LINK}>保育士が限界を感じる理由</Link>
      </p>

      <h2>職種を超えた共通点——個人の問題だけではない</h2>
      <div className="card">
        <p className="font-medium mb-4">職種は違っても、共感疲労が重なりやすい状況には共通点があります。</p>
        <ul className="space-y-2">
          <li>感情を抑える仕事（感情労働）が続くこと</li>
          <li>「弱音を言えない」職場の雰囲気</li>
          <li>支援の成果が見えにくいことによる無力感</li>
          <li>自分のケアを後回しにせざるを得ない働き方</li>
          <li>人手不足による業務の多さ</li>
        </ul>
      </div>
      <p>
        このうちいくつかは、本人の心がけだけでは変えられない、職場や制度の側の条件です。
        消耗しているのは、あなたの共感の仕方が間違っているからとは限りません。
      </p>
      <p>共感疲労とは何か、近い言葉との違いや、自分でできること・職場に求めてよいこと、相談先までの全体像は、<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは</Link>で整理しています。</p>

      <h2>自分の状態を見るための、3つの問い</h2>
      <p>
        記事として提案する、振り返りのための問いです。答えを出す必要はありません。
      </p>
      <ol className="space-y-2 text-sm text-stone-600 leading-[1.9] list-decimal pl-5 mb-6">
        <li>仕事のあとも頭から離れない相手や場面が、最近増えていないか</li>
        <li>職場に、感じたことを話せる相手や場があるか</li>
        <li>疲れの増え方が、人員の減少や業務量の増加と重なっていないか</li>
      </ol>
      <p>
        3つ目に心当たりがあるときは、セルフケアを増やすことだけで対応しようとしなくてかまいません。
        業務の調整について、職場で相談することも一つの方法です。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、考え方だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
        </p>
        <SafetyContact />
      </div>

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：Figley, C. R.（Ed.）（1995）Compassion fatigue: Coping with secondary traumatic stress disorder in those who treat the traumatized. New York: Brunner/Mazel
      </p>

      <p className="check-disclaimer">
        このページは情報提供を目的としており、診断を目的とするものではありません。
        気になる症状があるときは、医療機関や専門家にご相談ください。
      </p>
    </ArticleLayout>
  )
}

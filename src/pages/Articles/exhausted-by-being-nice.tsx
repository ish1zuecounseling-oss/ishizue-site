import ArticleLayout from "../../components/ArticleLayout"
import { AfterHoursText } from "../../components/EmergencyText"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import RefusalSafetyNote from "../../components/RefusalSafetyNote"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, LINE_STEP_ACTIVE } from "../../data/siteStatus"

// 「次の一歩」のLINE導線。URLは途中のLINE案内(LineCtaCompassion)と同じ。計測は既存の line_cta_click を記事専用ラベルで送る
const NEXT_STEP_LINE_URL = "https://lin.ee/6H8Pzo6?type=compassion"
function trackNextStepLineClick() {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", "line_cta_click", { event_category: "CTA", event_label: "ExhaustedNextStep" })
  }
}

const FAQ_ITEMS = [
  {
    q: "なぜ「優しい人ほど壊れる」のですか?",
    a: "優しさそのものが原因ではなく、優しさを支える心理構造(自己犠牲スキーマ・他人軸・感情労働・境界線の薄さ)が消耗を生み続けるためです。優しい人は自分のニーズより他者のニーズを優先することが習慣化しており、そのパターンが止まらないまま蓄積していくと、ある日突然「壊れる」ように見える状態に至ります。優しさは美徳ですが、その背景にある構造を見ないと、長期的に持続できません。",
  },
  {
    q: "優しすぎる人は病みやすいのですか?",
    a: "優しさそのものが心を病ませるわけではありません。ただ、「断れない」「自分の気持ちより相手を優先する」「つらくても言わない」という状態が長く続くと、疲れが回復しないまま積み重なり、気分の落ち込みや体調不良につながりやすくなります。優しすぎる人が「危ない」と言われるのは、本人が限界に気づきにくく、周りからも気づかれにくいためです。",
  },
  {
    q: "「壊れる」とは具体的にどんな状態ですか?",
    a: "突然の体調不良で動けなくなる・感情が一切動かなくなる・以前は優しくできた相手にイライラしてしまう・「もう誰とも関わりたくない」と人を避けるようになる・「自分が誰なのかわからない」感覚が出る、などの状態を指します。これは「弱くなった」のではなく、長年抱え続けた負荷が限界を超えたサインです。早めに気づくことで、今の負担を見直し、必要な休養や支援につなげることができます。",
  },
  {
    q: "優しさをやめないと壊れますか?",
    a: "優しさをやめる必要はありません。問題は「優しさ」ではなく「優しさが止まらない構造」です。「断れない」「自分を犠牲にしてしまう」「自分のニーズを後回しにする」というパターンを意識して選び直せる状態を作ることが、優しい自分でい続けるための鍵です。「優しい人を辞める」ではなく「優しさの中で自分も守る」が回復の方向です。",
  },
  {
    q: "「いい人をやめる」と言われても、どうやって?",
    a: "急に「いい人をやめる」と振る舞いを変えると、自分も周囲も戸惑います。現実的な方法は段階的です。①小さな場面で「断る」練習をする(忙しい時に頼まれごとを丁寧に断る等)、②自分の本音を「言う前に気づく」習慣を作る、③「いい人」を演じている自覚を持つ、の3ステップから始めます。ただし、断ると不利益や報復が心配な相手や、ハラスメントがある場面では、①を無理に試す必要はありません。詳しくは記事内の「回復への3つのステップ」をご覧ください。",
  },
  {
    q: "優しい人が壊れる前に気づくサインはありますか?",
    a: "あります。①休んでも疲れが取れない、②人と会う前に憂鬱になる、③以前なら気にならなかったことに苛立つ、④「もう誰の役にも立てない」と感じる、⑤身体症状(不眠・頭痛・胃痛)が長期化、⑥楽しいはずの場で消耗を感じる、が代表的なサインです。これらに気づいたら、すでに限界が近づいている可能性があります。早めの整理が必要です。",
  },
  {
    q: "周りの人は気づいてくれますか?",
    a: "気づかれにくいことがあります。優しい人は「いつも気が利く」「頼りになる」「優しい」と評価され、その姿勢を周囲も期待し続けやすいためです。本人が「もう限界」と言葉にしないと、周りに伝わらないこともあります。自分の消耗に自分で気づくことは、自分を守る手がかりになります。",
  },
  {
    q: "壊れてしまった後でも回復できますか?",
    a: "回復していくことはできます。ただし、かかる時間は状態や環境によって人それぞれで、一律の目安は示せません。負担が大きくなる前に、早めに今の状態を見直すことにも意味があります。すでに限界に達している方は、心療内科・精神科への受診と、構造の整理を並行することをおすすめします。一人で回復しようとせず、必ず専門家のサポートを受けてください。",
  },
]

export default function ExhaustedByBeingNice() {
  return (
    <ArticleLayout
      title="優しすぎる人ほど壊れる理由——限界のサイン6つと自分の守り方【公認心理師】"
      description="優しい人・優しすぎる人ほど壊れる、潰れる、病む——それは心が弱いからではありません。断れない、自分を後回しにする、本音を飲み込むといった心理パターンが、消耗を止まらなくするからです。限界が近い危険なサイン6つと、優しさを失わずに自分を守る3ステップを公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/exhausted-by-being-nice"
      date="2026-05-25"
      tags={["boundary", "burnout", "compassion", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「優しい人ほど壊れる」「優しすぎる人は病みやすい」——それは気のせいではありません。ただし原因は優しさそのものではなく、断れない・自分を後回しにする・本音を飲み込むといった、優しさを支える心理パターンです。壊れる前に出るサインと、優しさを失わずに自分を守る方法をまとめました。
      </p>

      {/* ▼ 監修者ボックス */}
      <div className="my-4 p-4 rounded-2xl border border-stone-200 bg-white">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
            <span className="text-[10px] text-stone-500 tracking-wider">監修</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-stone-800 mb-0.5">公認心理師による解説</p>
            <p className="text-[11px] text-stone-500 leading-relaxed">
              障害福祉15年・カウンセリング累計300名以上の臨床経験／こころの相談室いしずえ運営
            </p>
          </div>
        </div>
      </div>

      <p>
        「人に頼まれると断れない」
        「自分のことより、相手のことを優先してしまう」
        「『優しいね』と言われるけど、最近とても疲れる」
        「もう誰の役にも立てないかもしれない」——
      </p>

      <p>
        たとえば、こんな日はないでしょうか。
        仕事の終わりぎわに頼まれごとをされて、「いいですよ」と引き受ける。帰り道、どっと疲れが出てくる。でも、頼んだ相手を責める気にはなれない。むしろ「自分がもっと手際よくやればよかった」と考えている。休みの日に「何がしたい？」と聞かれても、すぐには答えが浮かばない。
      </p>

      <p>
        もし、いくつも重なるところがあったなら、先にお伝えしたいことがあります。
        <strong>疲れて壊れそうになっているのは、優しさが足りないからでも、心が弱いからでもありません。</strong>
        多くの場合、優しさを支えている考え方や習慣——「断るのは悪いこと」「相手が困らないことが先」といったもの——が、本人も気づかないうちに疲れをため込ませています。
        以下では、その背景を<strong>4つの視点</strong>から見ていきます。背景が見えてくると、どこなら選び直せるかも見えてきます。
      </p>

      <p>
        ただ、「<strong>優しい人</strong>」というラベルが強いほど、「<strong>疲れている自分</strong>」「<strong>もう限界の自分</strong>」を認めるのが難しくなります。
        この記事では、「<strong>優しい人ほど壊れる</strong>」という現象を心理学的に解剖し、
        「優しい自分」を保ちながら「自分を守る」道筋を、具体的に示していきます。
      </p>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ すでに「消えてしまいたい」「いなくなりたい」感覚が続いている方は、本記事の内容に関わらず、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。<AfterHoursText />
      </p>

      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・「優しい人ほど壊れる」の<strong>4つの心理構造</strong></li>
          <li>・「壊れる」とは<strong>具体的にどんな状態</strong>か</li>
          <li>・<strong>壊れる前に気づく</strong>6つのサイン</li>
          <li>・「優しさをやめる」のではなく「<strong>構造を変える</strong>」回復の方向</li>
          <li>・<strong>回復への3つのステップ</strong>(段階的アプローチ)</li>
          <li>・優しい人が壊れない関わり方</li>
        </ul>
      </nav>

      {/* チェックリスト:こんな状態はありますか? */}
      <div className="my-5 p-4 rounded-xl" style={{ background: "#fefce8", border: "1px solid #fde68a" }}>
        <p className="text-sm font-medium mb-2" style={{ color: "#92400e" }}>こんな状態はありませんか?</p>
        <ul className="text-xs space-y-1.5" style={{ color: "#b45309" }}>
          <li>・人に頼まれると断れない</li>
          <li>・「自分さえ我慢すれば」とよく思う</li>
          <li>・人のために動いた後、強い消耗感がある</li>
          <li>・「優しすぎる」と言われるが、やめ方がわからない</li>
          <li>・最近、以前のように人に向き合えない</li>
          <li>・休んでも疲れが取れない</li>
        </ul>
        <p className="text-xs mt-2" style={{ color: "#92400e" }}>
          → 当てはまる数は、診断の目安ではありません。いくつも重なると感じたら、今の疲れ方をいちど振り返るきっかけにしてください。
        </p>
      </div>

      <h2>「優しい人ほど壊れる」とはどういうことか</h2>
      <p>
        まず確認したいのは、「<strong>優しい=壊れやすい</strong>」のではない、ということです。
        優しさそのものは美徳であり、それ自体が悪いわけではありません。
      </p>

      <p>
        問題は、優しさを支えている<strong>心理構造</strong>にあります。
        多くの「優しい人」は、自分のニーズより他者のニーズを優先し続ける構造を持っています。
        これが止まらないまま蓄積すると、ある日突然「壊れる」ように見える状態に至ることがあります。
        本人には「突然」でも、引き受けるたびに少しずつ削られていた分が、ある時点で表に出てきていることが多いのです。
      </p>

      <p>
        「壊れる」と表現される状態は、以下のような状態を含みます。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「壊れる」と感じる状態</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>・突然の体調不良で動けなくなる</li>
          <li>・感情が一切動かなくなる(<Link to="/articles/feeling-nothing" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情麻痺</Link>)</li>
          <li>・以前は優しくできた相手にイライラしてしまう</li>
          <li>・「もう誰とも関わりたくない」と人を避けるようになる</li>
          <li>・「自分が誰なのかわからない」感覚が出る</li>
          <li>・以前楽しめたことが、まったく楽しめない</li>
          <li>・「役に立てない自分」に強い無価値感を感じる</li>
        </ul>
      </div>

      <p>
        これは「<strong>弱くなった</strong>」のではなく、長く抱え続けてきた負荷が、心や体の許容量を超え始めているサインと考えられます。
        早めに気づくことで、今の負担を見直し、必要な休養や支援につなげるきっかけになります。
      </p>

      <h2>優しい人・優しすぎる人が壊れる4つの理由</h2>
      <p>
        優しい人が消耗していく背景には、いくつかの心理的なパターンが関係していることがあります。
        ここでは、その背景を理解するための<strong>4つの視点</strong>を紹介します。
        すべての人に当てはまるわけではなく、いくつかが重なっていることもあります。
      </p>

      <p>
        名前に入る前に、日常の言葉で整理しておきます。
        とっさに「いいよ」と言うのは、相手を困らせたくないからであると同時に、断ったあとの気まずさや、関係が変わる不安から自分を守る反応でもあります。
        その場ではうまくいきます。ただ、毎回「自分の疲れ」を後回しにする形で続くと、周りも頼みやすくなり、負担は少しずつ一か所に集まっていきます。
        以下の4つは、この流れを理解するための視点です。自分の経験に近いものがあるか、確かめながら読んでみてください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 自己犠牲スキーマ</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：「いいですよ」と答えたあとで、自分の予定を思い出す。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          心理療法の一つであるスキーマ療法の用語で、自分の欲求を後回しにしてでも、他者の欲求に応えることを優先し続けるパターンを指します。優しい人すべてに当てはまるわけではありません。
          スキーマ療法では、主に子どもの頃の経験の中で形づくられ、その後の経験で強められていくと考えます。頼られる立場が長く続くといった今の環境も、強める要因になりえます。
          「<strong>断ると相手が困る</strong>」「<strong>自分を優先するのは悪いこと</strong>」という感覚が瞬時に作動し、断ることへの強い罪悪感を生みます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 他人軸</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：「何が食べたい？」と聞かれて、自分の好みより先に、相手が何を食べたいかを考えている。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          自分の判断基準が「<strong>自分はどう感じているか</strong>」ではなく「<strong>相手にどう思われるか</strong>」になっている状態を、このサイトでは「他人軸」と呼んでいます。
          優しい人の多くは、相手の表情・声色・反応に敏感で、常に「相手の状態」を読み取ろうとします。
          これは適応として身につけた高度な能力ですが、相手に注意を向け続けるほど自分の感覚への注意は減り、自分が消耗していることに気づきにくくなります。
          詳しくは<Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸とは</Link>を参照してください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 感情労働の蓄積</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：疲れている日でも、相手の前ではいつもどおりの笑顔で話を聞いている。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          疲れていても笑顔を作る、嫌でも穏やかに対応する、興味がなくても興味があるふりをする——。
          社会学者ホックシールドは、仕事として求められるこうした感情の調整を<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働</Link>と名づけ、家族や友人との私生活の中で行う感情の調整（感情作業）と区別しました。
          優しい人は、仕事でも私生活でも、本当の感情を抑えて相手に合わせることを続けやすく、その分の疲れが積み重なっていきます。
          「<strong>気を遣う性格</strong>」と捉えられていることの中には、こうした調整が習慣になり、自動的に続いているものも含まれているかもしれません。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 境界線(バウンダリー)の薄さ</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：相手が不機嫌だと、理由を聞く前に「自分が何かしたかな」と考えている。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「どこまでが自分の責任で、どこからが相手の責任か」の区別が曖昧な状態。
          優しい人は、相手の感情や問題まで「自分のもの」として引き受けやすく、結果として消耗が深まります。
          相手の不機嫌を「自分のせい」と感じる、相手の問題を解決しなければと焦る、相手の感情を「自分が引き受ける」のが当然——
          これらは境界線が薄い状態の特徴です。
          詳しくは<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線(バウンダリー)とは</Link>を参照してください。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        これら4つの背景を、もう少し長い時間軸で見る考え方もあります。
        愛着理論では、身近な人との関わりの積み重ねの中でつくられる、自分・他者・人間関係についての心の中の見取り図を<Link to="/articles/working-model" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ワーキングモデル(内的作業モデル)</Link>と呼びます。
        「困ったとき、人は応えてくれるか」といった予測のもとになる枠組みで、大人になってからの関係の中で変わっていくこともあります。
        この中に「相手に合わせていれば関係は保たれる」という予測が含まれていると、上の4つが続きやすくなることがあります。
        そしてこの4つに共通して流れていることが多いのが、「<strong>優しくしていないと、自分には価値がない</strong>」という感覚です。
        この感覚そのものを掘り下げたのが<Link to="/articles/self-value-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">「自分の価値がわからない(条件つき自己価値)」</Link>で、優しさが止まらない構造の“根っこ”にあたります。あわせて読むと、なぜ優しさをやめられないのかが見えてきます。
      </p>

      <h2>壊れる前に出る6つのサイン</h2>
      <p>
        「優しい人」の多くは、限界に達するまで自分の消耗に気づきません。
        以下のサインに気づいたら、すでに限界が近づいている可能性があります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 休んでも疲れが取れない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          休んでも疲れが取れない状態が続くときは、心身の負担や生活リズム、体の病気など、背景を見直す必要があるかもしれません。「もっと寝れば治る」と、睡眠だけで乗り切ろうとし続けるのは避けたいところです。気になるときは医療機関でも相談してください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 人と会う前に憂鬱になる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          以前は楽しめた人間関係が、義務感や負担感に変わっている状態。優しさを支えるエネルギーが減ってきているサインかもしれません。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 以前なら気にならなかったことに苛立つ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          小さなことに強く反応してしまう自分に気づいたら、心の余裕が少なくなっているサインかもしれません。「自分らしくない」と感じる場面が増えてきます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 「もう誰の役にも立てない」と感じる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「役に立てる自分」に価値を感じやすい人ほど、この感覚は深い無価値感につながりやすくなります。
          自分を支えているものが「役に立つ自分」だけに偏っていると、そこが揺らいだときに、自分全体の価値まで揺らいだように感じやすい——心理学では、これを<Link to="/articles/self-complexity" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己複雑性</Link>という考え方で説明することがあります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑤ 身体症状(不眠・頭痛・胃痛)が長期化</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          心理的な負荷が体に出ていることもあれば、体の病気や生活リズムなど、別の原因によることもあります。長引くときは「気のせい」と放置せず、医療機関で確かめてください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑥ 楽しいはずの場で消耗を感じる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          楽しいはずの場で消耗するときは、気づかないうちに相手に合わせて気持ちを調整し続けていることが、一因になっている場合があります。人の多さや会話そのものの負担、睡眠不足など、ほかの理由も考えられます。詳しくは<Link to="/articles/conversation-fatigue" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">会話が疲れる</Link>を参照してください。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        数はあくまで目安です。<strong>いくつも当てはまる</strong>、あるいは一つでも長く続いてつらいものがあるときは、
        早めに専門家や信頼できる人に相談することを考えてみてください。
      </p>

      <h2>「優しさをやめる」のではなく「構造を変える」</h2>
      <p>
        多くの方が、「壊れない」ために「<strong>優しさをやめる</strong>」「<strong>いい人を辞める</strong>」必要があると思っています。
        しかしこれは正確ではありません。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">本当に変えるべきもの</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          優しさそのものを変える必要はありません。問題は<strong>「優しさが止まらない構造」</strong>です。
          「断れない」「自分を犠牲にしてしまう」「自分のニーズを後回しにする」というパターンを<strong>意識して選び直せる状態</strong>を作ることが、優しい自分でい続けるための鍵です。
          「<strong>優しい人を辞める</strong>」ではなく「<strong>優しさの中で自分も守る</strong>」が回復の方向です。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        「優しさをやめる」を目標にすると、自分の核心まで否定することになり、かえって回復が遠のくことがあります。
        構造を整理することで、優しさはむしろ持続可能な形で発揮できるようになります。
      </p>

      <p className="text-sm text-stone-600 leading-relaxed">
        ただ、選び直すことは、いつも心地よいとは限りません。相手を少しがっかりさせることも、罪悪感が残ることもあります。
        「優しくすること」と「自分を守ること」の両立の形は、人や関係によって違います。自分にとっての形を、少しずつ探していくことになります。
      </p>

      <h2>回復への3つのステップ</h2>
      <p>
        いきなり「優しさが止まる」のは無理です。段階的に進めるのが現実的です。
        3つを順番にすぐ実行する必要はありません。まずは①の「気づく」だけでも、大切な一歩です。今の状態によっては、理解する段階にとどまる時間も必要です。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">ステップ① 構造に気づく</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          まず、自分の「優しさ」を支えている構造を理解します。
          自己犠牲スキーマ・他人軸・感情労働・境界線——どれが自分の中で強く作動しているかを見ていきます。
          上の4つの「こんなとき」の中で、思い当たる場面が多かったものから見ていくと始めやすくなります。
          「自分は弱い」「自分は変な性格」ではなく、「<strong>こういう構造で消耗している</strong>」と捉え直すこと自体が、回復の入口です。
        </p>
      </div>

      <RefusalSafetyNote />

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">ステップ② 小さく断る練習</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          いきなり「全部断る」は不可能です。小さな場面から始めます。
          「忙しい時に丁寧に断る」「興味のない誘いを丁寧に辞退する」「自分のペースを優先する」など、<strong>小さな自己優先</strong>を一つずつ試します。
          断ったことで、相手の態度や関係の形が変わることもあります。大切なのは、関係が変わらないことを目指すより、相手の反応を受け止めながら、自分の希望も大切にできる関係なのかを確かめていくことです。
          試したあとに、相手がどう反応し、自分がどう感じたかを振り返ってみてください。断ったあとに出てくる罪悪感の扱い方は、下の「関わり方」の⑤で取り上げます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">ステップ③ 「自分の感覚」に接続し直す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          他人軸で生きてきた人は、自分の感覚への接続が薄くなっています。
          「<strong>今、自分は何を感じているか</strong>」「<strong>本当はどうしたいか</strong>」を言葉にする習慣を作ります。
          一日の終わりに数分でも、自分に問いかける時間を持つことで、徐々に自分軸が育っていきます。
          詳しくは<Link to="/articles/body-sensation-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">身体感覚がわからない</Link>を参照してください。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        これら3つのステップは、一人で進めるのが難しい場合があります。
        特に「自己犠牲スキーマ」「他人軸」「ワーキングモデル」は、長い時間をかけて身についたパターンであることが多いため、第三者と一緒に整理するほうが進めやすいことがあります。
      </p>

      <h2>優しい人が壊れない関わり方</h2>
      <p>
        3つのステップが「変化の進め方」だとすると、ここで挙げるのは、「優しい自分」でい続けるために日常で意識したい具体的な工夫です。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">① 「100%応える」をやめる</p>
          <p className="text-stone-600 leading-[1.9]">全ての場面で完璧に応えようとしないことです。たとえば「70%応える」くらいを目安にします。70%という数字に根拠があるわけではなく、「全部に全力で応えなくてもいい」という考え方のたとえです。手を抜く場面を意図的に作ることで、本当に応えるべき場面でしっかり関われます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">② 自分の充電時間を死守する</p>
          <p className="text-stone-600 leading-[1.9]">一人時間・休養時間を、誰かのために削らない。「自分のため」が、結果として優しさを持続させる土台になります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">③ 「本当は…」を言える人を持つ</p>
          <p className="text-stone-600 leading-[1.9]">一人でいい。「いい人」を演じなくていい相手を持つことが、優しさを持続させる鍵です。誰にも見せない自分の感情を表現できる場が必要です。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">④ 「役立てない自分」にも価値があると認める</p>
          <p className="text-stone-600 leading-[1.9]">優しい人は「役に立てる自分」に価値を感じやすい。役に立たない時の自分にも価値があると認めることで、無理なく動けるようになります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">⑤ 罪悪感を「事実」と切り分ける</p>
          <p className="text-stone-600 leading-[1.9]">断ったあとに罪悪感が出てきたら、無視するのではなく、一度立ち止まって見分けてみます。それは、実際に相手を傷つけたことによるものでしょうか。それとも、自分を優先したことへの慣れない反応でしょうか。前者なら、謝ったり伝え方を見直したりする手がかりになります。後者なら、自己犠牲スキーマなど、これまでの対人パターンが影響していることもあります。</p>
        </div>
      </div>

      <div className="card text-sm">
        <p className="font-medium text-stone-700 mb-1">身近な「優しい人」に伝えたいこと</p>
        <p className="text-stone-600 leading-[1.9] mb-1.5">読みながら、誰かの顔が浮かんだ方もいるかもしれません。そばにいる側にも、できることがあります。</p>
        <ul className="space-y-1 text-stone-600 leading-[1.9]">
          <li>・「大丈夫」は、本当に大丈夫という意味とは限りません。</li>
          <li>・頼みやすい人ほど、頼まれごとが集まります。頼む前に、ほかの人にも頼めないか考えてみる。</li>
          <li>・断られたときも、相手への態度を変えずに接する。断ることと、関係を大切にすることは両立できます。</li>
        </ul>
      </div>

      <h2>こんな状態なら早めの整理を</h2>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・「壊れる前に気づくサイン」がいくつも重なっている</p>
        <p>・身体症状(不眠・頭痛・胃痛)が長期化している</p>
        <p>・「もう誰の役にも立てない」と感じることが増えた</p>
        <p>・以前は優しくできた相手にイライラする</p>
        <p>・休日も気持ちが切り替わらない</p>
        <p>・「消えてしまいたい」「いなくなりたい」感覚がある</p>
      </div>

      <p className="text-xs text-stone-500 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 特に「消えてしまいたい」「いなくなりたい」感覚が続いている場合は、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。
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

      <h2>関連する記事</h2>
      <div className="card text-sm mb-4">
        <p className="font-medium text-stone-700 mb-1">次の一歩を選ぶなら</p>
        <p className="text-stone-600 leading-[1.9] mb-2">迷ったら、次の3つから一つ選んでみてください。</p>
        <ul className="space-y-3 text-stone-600 leading-[1.9]">
          <li>
            <span className="font-medium text-stone-700">自分の価値と優しさの関係を、もう少し深く理解したい方</span><br />
            → <Link to="/articles/self-value-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己価値とは？自分の価値がわからない理由と条件付き自己価値</Link>
          </li>
          <li>
            <span className="font-medium text-stone-700">相手の反応が気になって、自分の希望が分からなくなりがちな方</span><br />
            → <Link to="/articles/other-axis-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸チェック(15項目)</Link>
          </li>
          <li>
            <span className="font-medium text-stone-700">支援の仕事をしている方（それ以外の方も読めます）</span><br />
            {LINE_STEP_ACTIVE
              ? "LINEで、燃え尽き・共感疲労・境界線・自責など、支援職の消耗を整理する短い解説を7日間お届けしています。"
              : "LINEで、新しい解説記事や受付再開のお知らせをときどきお届けしています。"}
            <br />
            → <a href={NEXT_STEP_LINE_URL} target="_blank" rel="noopener noreferrer" onClick={trackNextStepLineClick} className="underline underline-offset-2 text-stone-600 hover:text-stone-900">
              {LINE_STEP_ACTIVE ? "7日間の短い解説をLINEで受け取る（無料）" : "受付再開のお知らせをLINEで受け取る（無料）"}
            </a>
          </li>
        </ul>
      </div>
      <div className="card space-y-2 text-sm">
        <p className="text-xs text-stone-500 mb-2">さらに詳しく知りたい方へ</p>
        <p className="font-medium text-stone-700 mb-2">構造を理解する</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸とは?抜け出せない理由と原因</Link></li>
          <li>・<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線(バウンダリー)とは</Link></li>
          <li>・<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働とは</Link></li>
          <li>・<Link to="/articles/working-model" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ワーキングモデルとは</Link></li>
          <li>・<Link to="/articles/emotional-labor-unaware" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自分は感情労働していない(気づかない構造)</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">セルフチェック</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/boundary-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線チェック(15項目)</Link></li>
          <li>・<Link to="/articles/helper-empathy-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労チェック(20項目)</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">関連する状態</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/conversation-fatigue" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">会話が疲れる</Link></li>
          <li>・<Link to="/articles/acting-fatigue" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">演じることでの疲れ</Link></li>
          <li>・<Link to="/articles/too-considerate" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">気を使いすぎ</Link></li>
        </ul>
      </div>

      {/* マッチング誘導ブロック */}
      <div className="p-4 rounded-xl mb-3 mt-6" style={{ background: "rgba(245, 158, 11, 0.04)", border: "1px solid rgba(245, 158, 11, 0.2)" }}>
        <p className="text-[10px] font-medium mb-1.5 tracking-wider" style={{ color: "#c4904a" }}>カウンセリングを検討する前に</p>
        <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          いしずえカウンセリングが、あなたに合うかどうか
        </p>
        <p className="text-xs text-stone-600 leading-relaxed mb-2.5">
          カウンセリングは「合う・合わない」がはっきり分かれます。
          10項目で相性を確認できます(合わないと出たら別の選択肢も案内しています)。
        </p>
        <Link to="/articles/counseling-matching-check"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all bg-white">
          合う人・合わない人チェック(10項目)を見る →
        </Link>
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">壊れる前に整理したい方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          一人で抱え続けるより、外から整理する場を
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          優しい人ほど、自分が消耗していることに気づきにくい構造があります。「あなたが抱えている構造はここ」と外から見える形で示すことで、初めて気づける部分があります。一人で抱えず、整理してみませんか。
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>

      <div className="text-xs text-stone-400 mt-6 leading-relaxed break-words">
        <p className="text-xs font-medium text-stone-500 mb-1">参考文献</p>
        <ul className="text-xs text-stone-400 space-y-1">
          <li>Hochschild, A. R. (1983). <em>The managed heart: Commercialization of human feeling</em>. University of California Press.（石川准・室伏亜希 訳『管理される心——感情が商品になるとき』世界思想社, 2000）</li>
          <li>Young, J. E., Klosko, J. S., &amp; Weishaar, M. E. (2003). <em>Schema therapy: A practitioner's guide</em>. Guilford Press.</li>
          <li>Bowlby, J. (1969). <em>Attachment and loss: Vol. 1. Attachment</em>. Hogarth Press.</li>
        </ul>
      </div>

      <ArticleFooterLinks type="concept" exclude={["/articles/exhausted-by-being-nice"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は対人援助職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

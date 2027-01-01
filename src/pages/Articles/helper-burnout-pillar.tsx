import ArticleLayout from "../../components/ArticleLayout"
import { AfterHoursText } from "../../components/EmergencyText"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaCompassion } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "支援職のバーンアウトとは何ですか?",
    a: "支援職のバーンアウト(燃え尽き症候群)とは、看護師・介護士・福祉職・心理職・教員など、人を支える仕事をする人に起こる慢性的な心身の消耗状態です。情緒的消耗・脱人格化・達成感の低下という3つの側面から捉えられ、長期的なストレスと感情労働が背景にあります。一般のバーンアウトと異なり、対人援助職特有の構造(感情労働・共感疲労・「弱音を吐けない」文化)が関わるのが特徴です。",
  },
  {
    q: "バーンアウトは「ただの疲れ」と何が違いますか?",
    a: "一時的な疲労は休めば回復しますが、バーンアウトは「休んでも疲れが取れない」「以前の感覚が戻らない」という特徴があります。情緒の麻痺・相手への冷たさ・達成感の喪失が続き、生活や仕事のパフォーマンスが明らかに落ちます。「疲れた」ではなく「心が動かなくなった」感覚が近いです。",
  },
  {
    q: "「気合いで乗り切る」では本当にダメですか?",
    a: "気合いで乗り切ろうとすると、疲れや不調を後回しにしてしまうことがあります。眠れない、休んでも疲れが取れないなどの変化がないか、自分の状態を確かめてみてください。",
  },
  {
    q: "受診のタイミングはいつですか?",
    a: "眠れない、気分の落ち込みが続く、朝の起床がつらく出勤が困難、「消えてしまいたい」感覚がある、といったときは、心療内科・精神科を受診してください。体の症状があるときは、まず内科などで体の病気がないかを確かめてください。つらいときや、悪くなっているときは、続くのを待たないでください。「受診するほどではないかも」と迷う段階でも、早めに相談してください。",
  },
  {
    q: "休職は「逃げ」になりますか?",
    a: "休職は、逃げかどうかで決めるものではありません。心や体の状態と、職場で負担をどこまで減らせるかを見ながら、主治医などと相談して選ぶ方法の一つです。業務量や担当、勤務時間を変えることで、負担を下げられる場合もあります。負担の調整は、本人だけの努力で進めるものではなく、職場の側にも関わる課題です。職場に話しにくいときは、主治医や社外の相談窓口に先に相談する方法もあります。休む・休まないのどちらが正しいということではなく、そのときの状態に合わせて選ぶことが大切です。",
  },
  {
    q: "バーンアウトから回復するまでどのくらいかかりますか?",
    a: "人によって大きく違い、一律の期間は示せません。症状が軽くなることに加えて、職場の負担や、自分の対処のしかたを見直していくことが、続けられる働き方につながります。詳しくは「燃え尽き症候群の回復期間の目安」で整理しています。",
  },
  {
    q: "支援職を辞めるべきかどうか、どう判断すればいいですか?",
    a: "バーンアウト状態では判断力が低下しているため、その状態で大きな決断をすると後悔につながりやすいです。まず休息と構造の整理を進め、状態が回復してから判断するのが安全です。また「辞めるか・続けるか」の二択ではなく、その間にも休職・部署異動・業務調整・転職など複数の選択肢があります。一人で決めず、専門家と一緒に整理することをおすすめします。",
  },
]

const PANEL = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 20px" }

export default function HelperBurnoutPillar() {
  return (
    <ArticleLayout
      title="支援職のバーンアウト(燃え尽き症候群)——回復のために知っておきたい構造と対処【公認心理師】"
      description="看護師・介護士・福祉職・心理職など支援職のバーンアウト(燃え尽き症候群)を、現場目線で解説。3段階別の特徴・実践的な対処法・受診の目安・休職判断・回復までのロードマップを公認心理師が整理します。「気合いでは乗り切れない」消耗から回復するための実践ガイド。"
      url="https://www.ishizue-counseling.jp/articles/helper-burnout-pillar"
      date="2026-05-21"
      tags={["burnout", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「もしかして燃え尽きかも」と感じているあなたへ。気合いで乗り切るのではなく、今の状態を知り、合った対処を考えるための記事です。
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
        「朝、仕事に行くのがつらい」「以前のように利用者に向き合えない」「休んでも疲れが取れない」「自分は支援職に向いていないのかもしれない」——
        こうした感覚が続いているなら、それは<strong>支援職のバーンアウト(燃え尽き症候群)</strong>が進行している可能性があります。
      </p>

      <p>
        バーンアウトは「気合い」で乗り切れる状態ではありません。
        働けていても、消耗が重なっていることがあります。
        今の状態に近いものを知ることは、対処を考える手がかりになります。
      </p>

      <p>
        この記事では、支援職のバーンアウトについて<strong>現場で実際に使える形</strong>で整理しました。
        構造を知り、自分の段階を把握し、適切な行動を選ぶための実践ガイドです。
      </p>

      <div style={PANEL}>
        <p style={{ margin: "0 0 10px" }}><strong>体の症状があるときは、先に確かめてください</strong></p>
        <p style={{ margin: "0 0 10px" }}>
          急に息が苦しくなった、胸が強く痛む、動悸と一緒に気を失った。こうしたときは、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          動悸がおさまらずに続いているとき、動悸と一緒にふらつきがあるときは、すぐに救急の医療機関を受診してください。短時間でおさまっても、くり返す場合は早めに受診してください。
        </p>
        <p style={{ margin: 0 }}>
          そのほかの体の症状も、燃え尽きのせいと決めずに、まず内科など、症状に合った診療科で、体の病気がないかを確かめてください。
        </p>
      </div>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 「消えてしまいたい」「いなくなりたい」感覚がある方は、本記事の内容に関わらず、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。<AfterHoursText />
      </p>

      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・バーンアウトとは何か(簡潔に)</li>
          <li>・支援職のバーンアウト<strong>3つの特徴</strong>(一般のバーンアウトとの違い)</li>
          <li>・燃え尽き・共感疲労・うつの違いと、<strong>職種による違い</strong></li>
          <li>・バーンアウトの<strong>3段階</strong>(初期・中期・後期)と段階別対処法</li>
          <li>・「気合いで乗り切る」がなぜダメか</li>
          <li>・受診の目安・休職の判断軸</li>
          <li>・回復までの現実的なロードマップ</li>
        </ul>
      </nav>

      <h2>支援職のバーンアウトとは——「燃え尽き」のサイン</h2>
      <p>
        バーンアウト(burnout / 燃え尽き症候群)とは、長期的なストレスにより心身のエネルギーが枯渇した状態を指します。
        1974年に米国の心理学者ハーバート・フロイデンバーガーが提唱した概念で、
        その後マスラックらが、バーンアウトを捉える3つの側面を整理しました。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">バーンアウトを捉える3つの側面</p>
        <ul className="space-y-2 text-sm text-stone-600 leading-[1.9]">
          <li>① <strong>情緒的消耗感</strong>——感情のエネルギーが枯渇し、何も感じなくなる</li>
          <li>② <strong>脱人格化</strong>——利用者・同僚に対して冷たく機械的になる</li>
          <li>③ <strong>達成感の低下</strong>——「何をやっても変わらない」「意味がない」と感じる</li>
        </ul>
      </div>

      <p>
        この3つは<strong>関わり合っていて</strong>、現れ方や順番は人によって違います。
      </p>

      <p className="text-sm text-stone-600 leading-relaxed">
        燃え尽き症候群そのものの定義・歴史・症状・うつ病との違いなど全体像は<Link to="/articles/burnout-syndrome-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群とは（完全ガイド）</Link>にまとめています。本記事は支援職の現場目線での対処に絞って解説します。
      </p>

      <h2>支援職のバーンアウト——3つの特徴</h2>
      <p>
        一般的なバーンアウト(オフィスワーカーや営業職など)と、支援職のバーンアウトには重要な違いがあります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 感情労働の蓄積が背景にある</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援職は仕事中、利用者のために<strong>自分の感情を演じ続ける</strong>必要があります。
          疲れていても穏やかに、悲しくても笑顔で、苛立っていても共感的に。
          この<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働</Link>の蓄積が、バーンアウトの主要な要因です。
          一般のバーンアウトと違い、「がんばればなんとかなる」では解決しない理由がここにあります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 共感疲労と複合する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援職は利用者の苦しみに共感し続ける仕事です。
          この<Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労</Link>が、バーンアウトと重なって進行することが多いです。
          共感疲労だけでもつらいところに、バーンアウトが重なることがあります。
          そのため、仕事の量だけでなく、共感による疲れにも目を向ける必要があります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 「弱音を吐けない」職場文化</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援職の職場には「自分が頑張るべき」「弱音は禁物」という文化が残っています。
          結果、限界が来てもサインを無視し続け、<strong>身体が反応として表現するまで気づけない</strong>構造があります。
          「自分が辛い」と認めること自体が難しい——そのために、休むことや相談することが遅れる場合があります。
        </p>
      </div>

      <p>
        もう一つ見落とされやすいのが<strong>役割との同一化</strong>です。
        「支援者としての自分」が自分の全部になると、仕事でのつまずきが「自分全体の否定」として感じられます。
        趣味や人間関係など、役割以外の自分が縮んでいくほど、消耗から立ち直る足場も小さくなります
        (詳しくは<Link to="/articles/self-complexity" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己複雑性</Link>)。
      </p>

      <h2>燃え尽き・共感疲労・うつの違い</h2>
      <p>
        支援職の消耗には、似ているけれど別の状態がいくつかあります。区別の目安です。
      </p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">燃え尽き(バーンアウト)</p>
          <p className="text-stone-600 leading-[1.9]">長期的な仕事の過負荷が原因。情緒的消耗・脱人格化・達成感の低下が中心です。休みの日に少し楽になるかどうかだけでは、見分けられません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">共感疲労</p>
          <p className="text-stone-600 leading-[1.9]">他者の苦痛に共感し続けることが原因。利用者の場面が頭に浮かぶ・関わりを避けたくなる・気が張り続けるといった反応が特徴です。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">うつ病</p>
          <p className="text-stone-600 leading-[1.9]">症状が、仕事以外の生活にも及ぶことがある。強い落ち込み・興味の喪失・自責が中心です。</p>
        </div>
      </div>
      <p>
        この3つは、はっきり分かれるものではなく、<strong>重なることがあります</strong>。
        ただし、共感疲労から燃え尽き、うつ病へと、決まった順番で進むわけではありません。落ち込みや興味のなさが続くときは、仕事との関係だけで考えず、医療機関に相談してください。
      </p>

      <h2>職種によって違う燃え尽きのかたち</h2>
      <p>
        同じ支援職でも、燃え尽きの進み方には職種ごとの傾向があります。
      </p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">看護師</p>
          <p className="text-stone-600 leading-[1.9]">交代勤務・人手不足・命の重さが重なり、身体と心の疲労が同時に、比較的急に進みやすい。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">介護職</p>
          <p className="text-stone-600 leading-[1.9]">長い関係の積み重ね・看取りの繰り返し・社会的評価の低さが背景。じわじわ進み、本人が気づきにくい(<Link to="/articles/care-worker-compassion-fatigue" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">介護職の燃え尽きと共感疲労</Link>)。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">福祉職(社会福祉士・精神保健福祉士)</p>
          <p className="text-stone-600 leading-[1.9]">「制度では救えない」場面に何度も向き合うことによる無力感が中心。支援の結果が見えにくいことも達成感を削ります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">心理職</p>
          <p className="text-stone-600 leading-[1.9]">トラウマを扱う場面が多く、二次受傷のリスクが高い。スーパービジョンが不足すると孤立しやすい。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">教員・保育士</p>
          <p className="text-stone-600 leading-[1.9]">長時間労働・保護者対応・「子どものために」という規範が、自分のケアを後回しにさせる(<Link to="/articles/teacher-burnout" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">教員の燃え尽き</Link>)。</p>
        </div>
      </div>
      <p>
        職種による差の背景には、<strong>仕事の進め方を自分で決められるかどうか</strong>があります。
        自分のペースや手順をコントロールしやすい職種ほど消耗がたまりにくく、
        資格取得の難しさに比べて報酬や達成感、周囲の支えが少ない職種ほど燃え尽きやすい傾向が報告されています。
        燃え尽きが性格や情熱の問題ではなく、<strong>仕事の構造</strong>に左右されることがわかります。
      </p>

      <p className="text-xs text-stone-400 leading-relaxed">
        参考文献:井川純一・中西大輔・志和資朗(2013)「バーンアウト傾向の職種比較——仕事への情熱に着目して——」心理学研究，84(4), 386-395
      </p>

      <h2>バーンアウトの3段階——今、自分はどこにいるか</h2>
      <p>
        以下の3段階は、対処を考えるために<strong>筆者が整理した目安</strong>です。医学的な重症度の判定ではありません。
        実際の経過は、順番どおりに進むとは限りません。今の状態に近いものを、対処を考える手がかりにしてください。
      </p>

      {/* ▼ 段階表示ブロック */}
      <div className="my-5 space-y-3">
        <div className="rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-500 tracking-wider">STAGE 1</span>
              <span className="text-[11px] text-stone-500">初期段階</span>
            </div>
            <p className="text-sm font-medium text-stone-800 mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              「疲れているけど、まだ大丈夫」
            </p>
          </div>
          <div className="p-4 text-xs text-stone-600 leading-relaxed space-y-1.5">
            <p><strong className="text-stone-700">サイン</strong></p>
            <p>・疲れが翌日に持ち越されることが増えた</p>
            <p>・以前より仕事への意欲が下がった</p>
            <p>・休日も仕事のことが頭から離れない</p>
            <p>・「自分は頑張れている」と思いたい気持ちが強い</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">この段階の対処</strong>:休息の質を上げる(<Link to="/articles/helper-rest-types" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">7つの要素</Link>)・業務量の調整・自分の限界を認める。早めに気づくと、負担を調整しやすくなります。
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-300 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-200 border-b border-stone-300">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-600 tracking-wider font-medium">STAGE 2</span>
              <span className="text-[11px] text-stone-600">中期段階</span>
            </div>
            <p className="text-sm font-medium text-stone-900 mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              「以前のように感じられない」
            </p>
          </div>
          <div className="p-4 text-xs text-stone-700 leading-relaxed space-y-1.5 bg-stone-50/40">
            <p><strong className="text-stone-800">サイン</strong></p>
            <p>・感情が平坦になった・喜怒哀楽が薄い</p>
            <p>・利用者を「面倒だ」と感じる</p>
            <p>・身体症状(頭痛・胃痛・不眠)が出始めた</p>
            <p>・休日も気持ちが切り替わらない</p>
            <p>・「自分は支援職に向いていない」と思う頻度が増えた</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-800">この段階の対処</strong>:個人レベルのセルフケアだけでは不十分。職場での業務調整・外部の専門家との対話(産業医・カウンセラー)を検討。受診を考えるタイミング。
            </p>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-stone-400 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-700 border-b border-stone-700">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-100 tracking-wider font-medium">STAGE 3</span>
              <span className="text-[11px] text-stone-200">後期段階</span>
            </div>
            <p className="text-sm font-medium text-white mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              「もう動けない・続けられない」
            </p>
          </div>
          <div className="p-4 text-xs text-stone-700 leading-relaxed space-y-1.5 bg-stone-50">
            <p><strong className="text-stone-900">サイン</strong></p>
            <p>・朝、出勤前に吐き気や涙が出る</p>
            <p>・「消えてしまいたい」感覚がある</p>
            <p>・布団から出られない・身体が動かない</p>
            <p>・「何のために働いているのか」がわからない</p>
            <p>・利用者・同僚への感情が完全に麻痺している</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-900">この段階の対処</strong>:休職・受診を即時検討。一人で判断せず、医師・カウンセラーと相談しながら進めることが安全。「気合い」では絶対に乗り切れない段階です。
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        今の状態を振り返りたいときは、<Link to="/articles/helper-burnout-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトチェック(20項目)</Link>もご活用ください。
      </p>

      <LineCtaCompassion />

      <h2>「気合いで乗り切る」がなぜダメか</h2>
      <p>
        日本の職場文化では「気合いで乗り切れ」「皆そうやって乗り越えてきた」が美徳のように語られます。
        しかし、このやり方には、次のような見落としやすい点があります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 限界サインを抑え込むほど、症状が深まる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          身体は「限界です」とサインを出しています。それを意志で抑え込んでも、限界自体は消えません。
          無理を続けるうちに、動けなくなるなど、より大きな不調につながることもあります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 「乗り越えた人」のサバイバーバイアス</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「皆乗り越えてきた」という言葉には、乗り越えられず辞めた・倒れた人の存在が含まれていません。
          「乗り越えた人だけが残っている」結果論で語られているため、自分にも当てはまるとは限りません。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 働けていても、消耗していることがある</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          いつもどおりに働けていると、自分でも消耗に気づきにくいことがあります。
          休んでも疲れが取れない、眠れない、気持ちが動きにくいといった変化がないかを、ときどき確かめてみてください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 仕事に影響が出ることもある</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          疲れが強いときは、集中や判断がいつもどおりにいかなかったり、利用者に気持ちを向けにくくなったりすることがあります。
          努力や思いやりが足りないからではありません。業務量や休息のとり方、人員や相談できる体制など、職場の側で整えることも合わせて考える必要があります。
        </p>
      </div>

      <h2>受診の目安——心療内科・精神科に行くべきタイミング</h2>
      <p>
        「受診するほどではないかも」と迷う段階でも、早めに相談してください。
        以下に当てはまる場合は受診を検討してください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">受診を検討する目安</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9] mt-2">
          <li>・体の症状や、眠れない状態が続いている（体の症状は、まず内科などへ）</li>
          <li>・朝の起床がつらく、出勤が困難</li>
          <li>・休日でも体調が回復しない</li>
          <li>・睡眠・食欲に明らかな変化が出ている</li>
          <li>・「消えてしまいたい」「いなくなりたい」感覚がある</li>
          <li>・集中力・判断力が明らかに低下している</li>
        </ul>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        つらいときや、悪くなっているときは、続くのを待たずに受診してください。
      </p>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 特に「消えてしまいたい」「いなくなりたい」感覚があるときは、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。今にも自分を傷つけてしまいそうなときは、119番（救急）に連絡してください。
      </p>

      <p className="text-sm text-stone-600 leading-relaxed">
        気分の落ち込みや、眠れないつらさの受診先は、心療内科や精神科です。体の症状があるときは、先に内科などで確かめてください。初診予約は数日〜数週かかることがあるため、早めの予約をおすすめします。
        「予約だけ取って、行くかどうかは別」でも構いません。予約を取るだけでも心が少し楽になることがあります。
      </p>

      <p>
        予約の日までに悪くなったときは、待たずに、医療機関に電話で相談してください。急な息苦しさ、強い胸の痛み、気を失うなど、急ぐ症状があるときは、予約の日を待たず、すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。
      </p>

      <h2>休職の判断軸</h2>
      <p>
        休職は、心や体の状態を整えるために、いったん仕事の負担から離れる方法の一つです。業務量や担当、勤務時間の調整など、ほかの方法と合わせて考えられます。
        以下のようなことがあるときは、主治医などに相談してみてください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">休職を検討する目安</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9] mt-2">
          <li>・出勤が困難な状態が数日以上続いている</li>
          <li>・身体症状で日常生活に支障が出ている</li>
          <li>・医師が休養を推奨している</li>
          <li>・「このまま続けたら倒れる」と直感している</li>
          <li>・業務上のミスが増え、利用者への影響が出始めている</li>
        </ul>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        休職への抵抗には「迷惑をかける」「戻れなくなる」「評価が下がる」など複数の側面があります。
        どれも自然な心配です。一人で決めようとせず、今の状態を医師やカウンセラー、産業医などに伝えて、一緒に考えてください。
        詳しくは<Link to="/articles/helper-leave-of-absence-hesitation" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">休職をためらう心理</Link>もご覧ください。
      </p>

      <h2>回復までのロードマップ</h2>
      <p>
        ここでは、バーンアウトからの回復を、4つのフェーズに分けて整理します。筆者による整理で、医学的に決まった段階ではありません。
        順番どおりに進むとは限らず、決まった期間もありません。回復期間の考え方は、<Link to="/articles/burnout-recovery-period" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の回復期間の目安</Link>で整理しています。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">フェーズ1:休養・安定化</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          まずは身体と心を休めることが最優先。仕事のことを考えない時間を確保し、睡眠・食事・身体の整えを優先します。
          この段階では「何かしなければ」という焦りが出ることがあります。強い消耗がある時期には、意図的に活動を減らし、休息を優先することが、回復を支える場合があります。
          ただ、何もしないでいることがつらい人もいます。その場合は、無理に続けず、過ごし方を主治医などと相談してください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">フェーズ2:振り返り・整理</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          体力が戻ってきたら、「なぜバーンアウトに至ったのか」を構造的に整理します。
          職業構造・職場環境・個人の対処パターン・関係性——複数の視点から原因を見つめ直します。
          この段階で専門家(カウンセラー・スーパーバイザー)との対話が特に有効です。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">フェーズ3:再構築</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          振り返りで見えた構造を元に、新しい働き方・関わり方を再構築します。
          <Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線</Link>の引き方・<Link to="/articles/self-function-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己機能</Link>の回復・<Link to="/articles/self-compassion-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">セルフコンパッション</Link>の練習など。
          ここで「何が変わったか」を確かめておくと、続けられる働き方を考える手がかりになります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">フェーズ4:復職または転機(必要に応じて)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          回復したら、復職または転職・転機の判断をします。
          「戻る・離れる」の二択ではなく、「同じ職場で働き方を変える」「同職種で別職場」「同領域で別職種」「全く別の道」など複数の選択肢があります。
          判断は急がず、回復した状態で選ぶことが重要です。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        「早く復職しなければ」と焦るときほど、今の状態で何が必要かを、主治医などと確かめてみてください。
      </p>

      <h2>一人で抱え込まないために</h2>
      <p>
        一人で抱えなくて大丈夫です。以下の選択肢を、状態に合わせて組み合わせることができます。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">① 医師(心療内科・精神科)</p>
          <p className="text-stone-600 leading-[1.9]">診断・服薬・休職診断書など、医療的な対応が必要な場合に。体の症状は、まず内科などで確かめてください。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">② カウンセラー(公認心理師など)</p>
          <p className="text-stone-600 leading-[1.9]">バーンアウトの構造整理・関係性の整理・再構築のサポートに。職場の外の専門家を選ぶと、職場では話しにくいことを話しやすい場合があります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">③ 産業医・産業保健スタッフ</p>
          <p className="text-stone-600 leading-[1.9]">産業医には守秘義務がありますが、職場と調整するために、必要な範囲の情報が会社に伝わる場合もあります。何を、誰に伝えてよいかを、面談のときに確認しておくとよいです。職場への配慮事項の伝達も依頼できます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">④ スーパーバイザー(心理職など)</p>
          <p className="text-stone-600 leading-[1.9]">専門職としての悩みを、経験ある同職種から整理してもらえます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">⑤ 同職種のピアサポート</p>
          <p className="text-stone-600 leading-[1.9]">同じ職種の人なら「あるある」を共有できます。SNS・コミュニティ・勉強会など。</p>
        </div>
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

      <h2>関連する記事</h2>
      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700 mb-2">概念を深く理解する</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/burnout-syndrome-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群とは(総合解説)</Link></li>
          <li>・<Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労とは(総合解説)</Link></li>
          <li>・<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働とは</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">セルフチェック</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトチェック(20項目)</Link></li>
          <li>・<Link to="/articles/helper-empathy-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労チェック</Link></li>
          <li>・<Link to="/articles/helper-depression-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職のこころと体の振り返りシート</Link></li>
          <li>・<Link to="/articles/burnout-recovery-stage-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き 回復段階チェック(20項目)</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">回復・対処について</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/burnout-recovery-period" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の回復期間の目安</Link></li>
          <li>・<Link to="/articles/burnout-not-recovering" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群が治らないと感じる支援職へ</Link></li>
          <li>・<Link to="/articles/compassion-fatigue-coping" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労からの回復方法</Link></li>
          <li>・<Link to="/articles/helper-rest-types" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">休息に必要な7つの要素</Link></li>
          <li>・<Link to="/articles/why-self-care-doesnt-work" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">セルフケアが効かない理由</Link></li>
          <li>・<Link to="/articles/helper-leave-of-absence-hesitation" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">休職をためらう心理</Link></li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">バーンアウトに気づいた方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          一人で抱え続けるより、外から整理する場を
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          バーンアウトは「気合い」で乗り切るものではありません。安全な場で「今の状態」を言葉にすることが、回復の最初の一歩です。医療機関への受診と並行して、構造の整理についてはお手伝いできます。
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態をそのまま話してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科(初診予約は数日〜数週かかることがあります)</li>
        </HotlineList>
      </div>

      <ArticleFooterLinks type="burnout" exclude={["/articles/helper-burnout-pillar"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import CounselingServiceNotice from "../../components/CounselingServiceNotice"
import ArticleLayout from "../../components/ArticleLayout"
import { AfterHoursText } from "../../components/EmergencyText"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaCompassion } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"
import LegacyRelated from "../../components/rec/LegacyRelated"

const FAQ_ITEMS = [
  {
    q: "燃え尽き症候群とは何ですか?",
    a: "燃え尽き症候群(バーンアウト)とは、長期的なストレスや過剰な要求にさらされ続けた結果、心身のエネルギーが枯渇した状態を指します。1974年にアメリカの心理学者ハーバート・フロイデンバーガーが提唱し、その後クリスティーナ・マスラックが「情緒的消耗・脱人格化・達成感の低下」の3要素モデルを確立しました。WHOの国際疾病分類(ICD-11)では、医学的な疾患としてではなく、職業上の現象として位置づけられていますが、つらいときは医療機関に相談できます。性格や弱さではなく、構造的な問題として理解することが重要です。",
  },
  {
    q: "燃え尽き症候群とうつ病の違いは?",
    a: "燃え尽きは「職業・役割との関連が強い」のが特徴で、仕事から離れると少し楽になる傾向があります。一方、うつ病は生活全般に気分の落ち込みが及び、休日でも症状が続きます。ただし、両者は重なることがあり、燃え尽きからうつ病へと、決まった順番で進むわけではありません。落ち込みや興味のなさがあるときは、期間にかかわらず、仕事との関係だけで考えず、心療内科・精神科に相談してください。",
  },
  {
    q: "燃え尽き症候群の症状は?",
    a: "代表的な症状は、①身体症状(慢性疲労・不眠・頭痛・胃腸の不調)、②心理症状(意欲低下・無力感・感情の鈍化・イライラ)、③行動症状(欠勤の増加・集中力低下・対人回避)です。Maslachの3要素モデルでは燃え尽きを「情緒的消耗(エネルギー枯渇)」「脱人格化(感情の鈍化)」「達成感の低下」の3つの側面から捉えています。",
  },
  {
    q: "燃え尽き症候群の原因は?",
    a: "「個人の弱さ」ではなく、5つの構造的要因から起きます。①職場環境(人手不足・評価・組織文化)、②役割と自己の同一化(自己複雑性の低下)、③条件付き自己価値(成果と価値の紐付け)、④他人軸・境界線の薄さ、⑤感情労働の慢性的蓄積。これらが組み合わさって構造的に消耗が生じます。",
  },
  {
    q: "どのくらいで治りますか?",
    a: "一律の目安は示せません。燃え尽きの深さ、休める環境、戻る職場の条件などが関わると考えられます。症状だけでなく、消耗につながった負担も合わせて見直していくことが大切です。詳しくは「燃え尽き症候群の回復期間の目安」で整理しています。",
  },
  {
    q: "何科に行けばいいですか?",
    a: "気分の落ち込みや、眠れないことで相談したいときは、心療内科や精神科が相談先です。頭痛、胃の痛みなど、体の症状があるときは、まず内科などで体の病気がないかを確かめてください。動悸、胸の痛み、息苦しさがあるときは、この記事の初めの案内を先に見てください。並行してカウンセラー(公認心理師など)による構造整理、産業医による職場調整を組み合わせることもできます。詳しくは「燃え尽き症候群は何科に行くべき?」を参照してください。",
  },
  {
    q: "「自分は燃え尽きかな?」と思ったらどうすべきですか?",
    a: "セルフチェックで状態を確認することから始めます。本記事内のチェックリスト、または「バーンアウトチェック(20項目)」を活用してください。気になる項目がある場合は、数にかかわらず、医療機関への相談を検討してください。「受診するほどではないかも」と迷う段階でも、早めに相談してください。",
  },
]

const PANEL = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 20px" }

export default function BurnoutSyndromeComplete() {
  return (
    <ArticleLayout
      title="燃え尽き症候群とは——症状・原因・回復まで構造から理解する完全ガイド【公認心理師】"
      description="燃え尽き症候群(バーンアウト)の症状・原因・回復までを構造から理解する完全ガイド。Maslachの3要素・Edelwich&Brodskyの4段階・5つの構造的原因を統合解説。「性格ではなく構造」の視点で、自分の状態を理解し、回復への道筋を見つけるための実用書。公認心理師監修。"
      url="https://www.ishizue-counseling.jp/articles/burnout-syndrome-complete"
      date="2026-05-27"
      tags={["burnout", "compassion", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        燃え尽き症候群を「性格の問題」「弱さ」ではなく、構造から理解するための完全ガイドです。症状・原因・回復までを学術的な根拠に基づいて整理し、自分の状態を客観的に把握できるようにします。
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
        「最近疲れが取れない」
        「以前ほどのやる気が出ない」
        「これは燃え尽き症候群なんだろうか」
        「もし燃え尽きだとしたら、どうすればいいんだろう」——
      </p>

      <p>
        こうした問いを持つ方は、決して少なくありません。
        燃え尽き症候群(バーンアウト)は、現代社会で誰にでも起こりうる状態であり、特に対人援助職・教育職・医療職などの<strong>真面目で責任感のある方</strong>に多く見られます。
      </p>

      <p>
        この記事では、燃え尽き症候群を<strong>「性格の問題」ではなく「構造の問題」</strong>として、症状・原因・回復まで統合的に解説します。
        Maslach(マスラック)の3要素モデル・Edelwich & Brodsky(エーデルウィッチ&ブロドスキー)の4段階モデルなど、学術的な根拠に基づきつつ、構造整理型カウンセリングの視点で実用的にまとめます。
      </p>

      <p>
        この1記事で、燃え尽き症候群の<strong>全体像</strong>がわかるようにしました。
        さらに詳しく知りたい部分は、それぞれの専門記事へのリンクから深掘りできます。
      </p>

      <div style={PANEL}>
        <p style={{ margin: "0 0 10px" }}><strong>体の症状があるときは、先に確かめてください</strong></p>
        <p style={{ margin: "0 0 10px" }}>
          急に息が苦しくなった、胸が強く痛む、胸の真ん中が締め付けられるように痛む、動悸と一緒に気を失った。動悸と一緒に胸の圧迫感や冷や汗がある。こうしたときは、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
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
          <li>・燃え尽き症候群とは何か(<strong>学術的定義</strong>)</li>
          <li>・Maslachの<strong>3要素モデル</strong>(情緒的消耗・脱人格化・達成感低下)</li>
          <li>・Edelwich&Brodskyの<strong>4段階モデル</strong></li>
          <li>・症状の全体像(身体・心理・行動)</li>
          <li>・<strong>5つの構造的原因</strong>と、研究からわかること(要求と裁量)</li>
          <li>・燃え尽きやすい人の特徴</li>
          <li>・うつ病・適応障害との<strong>違い</strong></li>
          <li>・回復までの流れ(方法・受診)</li>
        </ul>
      </nav>

      <h2>燃え尽き症候群とは——学術的定義</h2>
      <p>
        燃え尽き症候群(バーンアウト)は、長期的なストレスや過剰な要求にさらされ続けた結果、心身のエネルギーが枯渇した状態を指します。
        1974年にアメリカの心理学者<strong>ハーバート・フロイデンバーガー(Herbert Freudenberger)</strong>が、麻薬依存者の支援に携わるボランティアの心理的消耗を観察して提唱した概念です。
      </p>

      <p>
        その後、社会心理学者<strong>クリスティーナ・マスラック(Christina Maslach)</strong>が体系的な研究を行い、現在最も広く使われている「3要素モデル」を確立しました。
      </p>

      <p>
        <strong>WHO(世界保健機関)</strong>の国際疾病分類(ICD-11)では、燃え尽きは、医学的な疾患としてではなく、<strong>職業上の現象</strong>として位置づけられています。
        ただし、医療の助けが要らないという意味ではありません。うつ病など、治療が必要な状態が重なっていることもあります。つらいときは、医療機関に相談してください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">WHOの定義(2019年)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          燃え尽き症候群は「<strong>慢性的な職場のストレスがうまく管理されなかった結果として概念化された症候群</strong>」とされ、以下の3つの次元で特徴づけられます:<br />
          ① エネルギーの枯渇または疲弊感<br />
          ② 自分の仕事に対する精神的距離・否定的感情の増加<br />
          ③ 職業的効力感の低下
        </p>
      </div>

      <p>
        重要なポイントは、燃え尽きは「<strong>個人の弱さ</strong>」ではなく「<strong>慢性的なストレス環境への自然な反応</strong>」だということです。
      </p>

      <h2>Maslachの3要素モデル——燃え尽きの中核</h2>
      <p>
        マスラックは燃え尽きを<strong>3つの要素</strong>で整理しました。3つは関わり合っていて、現れ方や順番は人によって違います。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 情緒的消耗(Emotional Exhaustion)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          燃え尽きを捉える中心的な側面の一つです。
          「<strong>もう何も感じる余裕がない</strong>」「<strong>仕事のことを考えるだけで疲れる</strong>」という、エネルギーが完全に枯渇した感覚。
          身体的疲労とは異なり、休んでも回復しにくいのが特徴です。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 脱人格化(Depersonalization)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          利用者・顧客・同僚への共感的な関わりが失われ、機械的・冷淡な対応になる状態。
          「<strong>相手が人ではなく対象に見える</strong>」「<strong>以前のように優しくできない</strong>」という変化が起こります。
          これは「冷たい人になった」のではなく、消耗から自分を守るための<strong>防衛反応</strong>です。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 達成感の低下(Reduced Personal Accomplishment)</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          自分の仕事に意義や成果を感じられなくなる状態。
          「<strong>何のためにやっているのかわからない</strong>」「<strong>自分は役に立っていない</strong>」という無力感が深まります。
          客観的には成果を出していても、本人は感じられなくなります。
        </p>
      </div>

      <h2>Edelwich & Brodskyの4段階モデル——燃え尽きの進行</h2>
      <p>
        1980年に提唱された<strong>Edelwich & Brodsky(エーデルウィッチ&ブロドスキー)の4段階モデル</strong>は、燃え尽きが時間軸でどう進行するかを示しています。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">4段階の概要</p>
        <ul className="space-y-2 text-sm text-stone-600 leading-[1.9]">
          <li><strong>第1段階:熱心期(Enthusiasm)</strong> — 理想に燃え、高い意欲を持つ</li>
          <li><strong>第2段階:停滞期(Stagnation)</strong> — 理想と現実のギャップに気づき始める</li>
          <li><strong>第3段階:欲求不満期(Frustration)</strong> — 葛藤・怒り・無力感が前面に出る</li>
          <li><strong>第4段階:無関心期(Apathy)</strong> — 感情の麻痺・関心の喪失</li>
        </ul>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        この4段階は、今の状態を考える目安の一つです。実際の進み方は、人によって違います。
        詳しくは<Link to="/articles/burnout-early-signs" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の4段階</Link>を参照してください。
      </p>

      <h2>燃え尽き症候群の症状——身体・心理・行動の3軸</h2>
      <p>
        燃え尽きの症状は、<strong>身体・心理・行動</strong>の3軸に分けて整理できます。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">身体症状</p>
        <ul className="space-y-1 text-sm text-stone-600 leading-[1.9]">
          <li>・慢性的な疲労感(休んでも取れない)</li>
          <li>・不眠・睡眠の質の低下</li>
          <li>・頭痛・肩こり・腰痛</li>
          <li>・胃腸の不調(食欲不振・胃痛・下痢など)</li>
          <li>・微熱・倦怠感</li>
          <li>・身体症状の慢性化</li>
        </ul>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">
          こうした体の症状は、体の病気でも起こります。まず内科などで確かめてください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">心理症状</p>
        <ul className="space-y-1 text-sm text-stone-600 leading-[1.9]">
          <li>・意欲・モチベーションの低下</li>
          <li>・無力感・絶望感</li>
          <li>・感情の鈍化(脱人格化)</li>
          <li>・イライラ・怒りやすさ</li>
          <li>・不安・焦り</li>
          <li>・自己否定が強まる</li>
          <li>・「自分らしくない」感覚</li>
        </ul>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">行動症状</p>
        <ul className="space-y-1 text-sm text-stone-600 leading-[1.9]">
          <li>・遅刻・欠勤の増加</li>
          <li>・集中力の低下・ミスの増加</li>
          <li>・対人回避(同僚・友人・家族との関わりを避ける)</li>
          <li>・以前楽しめた活動から離れる</li>
          <li>・過剰飲酒・過食・喫煙の増加</li>
          <li>・「義務感だけで動く」機械的な業務遂行</li>
        </ul>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        <strong>こうした変化が続くとき</strong>や、休んでも戻らないときは、消耗が重なっているサインかもしれません。日数だけで決めず、つらさや、生活・仕事への影響も手がかりにしてください。
        早めに気づくと、負担を調整しやすくなります。詳しくは<Link to="/articles/burnout-early-signs" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の初期症状・前兆</Link>を参照してください。
      </p>

      <LineCtaCompassion />

      <h2>燃え尽き症候群の原因——5つの構造的要因</h2>
      <p>
        燃え尽きの原因は「<strong>個人の性格や弱さ</strong>」ではなく、<strong>5つの構造的要因</strong>が組み合わさって起きます。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">① 職場環境の構造</p>
          <p className="text-stone-600 leading-[1.9]">人手不足・過重労働・評価制度の歪み・「弱音を吐けない」職場文化など、職場の構造的問題。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">② 役割と自己の同一化(<Link to="/articles/self-complexity" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己複雑性</Link>の低下)</p>
          <p className="text-stone-600 leading-[1.9]">「仕事の役割」が「自分の全部」になっている状態。役割でつまずくと「自分全部の否定」と感じる。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">③ <Link to="/articles/self-value-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">条件付き自己価値</Link></p>
          <p className="text-stone-600 leading-[1.9]">成果・役割と自己価値が紐づき、条件が満たされない時に自己価値が消失する。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">④ <Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸</Link>・<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線</Link>の薄さ</p>
          <p className="text-stone-600 leading-[1.9]">自分の判断基準が他者の評価に偏り、相手の問題まで引き受けてしまう。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">⑤ <Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働</Link>の慢性的蓄積</p>
          <p className="text-stone-600 leading-[1.9]">本来の感情を抑えて、相手に合わせた感情を表現し続ける状態が、業務外でも止まらない。</p>
        </div>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        詳しくは<Link to="/articles/burnout-causes" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の原因</Link>を参照してください。
      </p>

      <h2>研究からわかること——「要求」と「裁量」、そして情熱の誤解</h2>
      <p>
        国内の調査研究からは、燃え尽きが「個人の頑張り方」より<strong>仕事の構造</strong>に左右されることが示されています。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">① 要求が高く、裁量が低いと消耗が大きくなる</p>
          <p className="text-stone-600 leading-[1.9]">
            労働時間・業務量・責任といった<strong>仕事の要求度</strong>が高いほど、情緒的消耗感と脱人格化が強くなります。
            さらに「仕事の量や進め方を自分で決められない」(<strong>裁量が低い</strong>)状態は、消耗を深め、達成感を下げることが確認されています。
            要求が高く裁量が低い職場では、本人の強さにかかわらず、消耗しやすくなります。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">② 支援職以外でも起きる</p>
          <p className="text-stone-600 leading-[1.9]">
            久保(2014)は、公共サービス職(看護師・教員・介護職など)、顧客サービス職(小売・飲食・営業など)、非サービス職を比較し、
            公共サービス職と顧客サービス職の両方で燃え尽きの3因子構造が再現されることを示しました。
            <strong>人と日常的に関わる仕事であれば</strong>、職種に関係なく燃え尽きのリスクがあります。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">③ 「情熱があったから燃え尽きた」とは限らない</p>
          <p className="text-stone-600 leading-[1.9]">
            井川・中西・志和(2013)が精神科病院に勤務する781名を調べたところ、
            仕事への情熱が<strong>低かった群の方が</strong>燃え尽き傾向が高いという結果でした。
            燃え尽きは「頑張りすぎた結果」というより、<strong>頑張っても報われない状態が続いた結果</strong>と考えた方が実態に近いと言えます。
          </p>
        </div>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        支援職の職種による違いは、<Link to="/articles/helper-burnout-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職のバーンアウト</Link>で整理しています。
      </p>

      <p className="text-xs text-stone-400 leading-relaxed">
        参考文献:久保真人(2014)「サービス業従事者における日本版バーンアウト尺度の因子的，構成概念妥当性」心理学研究，85(4), 364-372 ／ 井川純一・中西大輔・志和資朗(2013)「バーンアウト傾向の職種比較——仕事への情熱に着目して——」心理学研究，84(4), 386-395 ／ Karasek, R.(1979) Job demands, job decision latitude, and mental strain. Administrative Science Quarterly, 24, 285-307
      </p>

      <h2>燃え尽きやすい人の特徴</h2>
      <p>
        燃え尽きやすい人には共通する<strong>6つの特徴</strong>があります。これらは「悪い性格」ではなく、構造的に消耗を加速させるパターンです。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">6つの特徴</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>① <strong>完璧主義</strong>:「ほどほど」が許せず、常に100%を目指す</li>
          <li>② <strong>自己犠牲</strong>:自分のニーズを後回しにすることが習慣化している</li>
          <li>③ <strong>他者優先</strong>:相手の反応・期待を常に優先する</li>
          <li>④ <strong>弱さを見せられない</strong>:疲れている・できないを言えない</li>
          <li>⑤ <strong>休むことに罪悪感</strong>:何もしない時間が苦痛</li>
          <li>⑥ <strong>成果と自己価値の紐付け</strong>:役に立てない自分に価値を感じられない</li>
        </ul>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        これらは社会的には「誠実」「責任感がある」「優しい」と評価される特徴です。
        だからこそ止まらず、消耗を生み続けます。
      </p>

      <h2>うつ病・適応障害との違い</h2>
      <p>
        燃え尽きと類似する状態として、うつ病・適応障害があります。区別の目安を整理します。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">燃え尽き症候群 vs うつ病</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          <strong>燃え尽き</strong>:職業・役割との関連が強い・仕事から離れると少し楽になる・「働く能力」への絶望が中心<br />
          <strong>うつ病</strong>:生活全般に影響・休日でも症状が続く・意欲や興味の全般的喪失・身体症状が顕著
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">燃え尽き症候群 vs 適応障害</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          <strong>燃え尽き</strong>:長期的な慢性ストレスから起きる・徐々に進行・「真剣に向き合った結果」<br />
          <strong>適応障害</strong>:特定のストレス要因(異動・人間関係など)への反応・原因が明確・原因から離れれば改善
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        これらは重なることがあります。ただし、燃え尽きからうつ病へと、決まった順番で進むわけではありません。
        落ち込みや興味のなさがあるときは、期間にかかわらず、仕事との関係だけで考えず、心療内科・精神科に相談してください。
      </p>

      <h2>「自分は燃え尽き?」セルフチェック</h2>
      <p>
        以下の項目に、当てはまるものがあるか確かめてみてください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">セルフチェック(10項目)</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>□ 朝起きて「仕事に行きたくない」と強く感じる</li>
          <li>□ 休日に休んでも疲れが取れない</li>
          <li>□ 以前は楽しめた仕事が、ただの義務に感じる</li>
          <li>□ 同僚・利用者・顧客への感情が動かない</li>
          <li>□ 自分のミスを過剰に責めてしまう</li>
          <li>□ 「自分は役に立っていない」と感じる</li>
          <li>□ 身体症状(頭痛・胃痛・不眠など)が続いている</li>
          <li>□ 集中力が低下し、簡単なミスが増えた</li>
          <li>□ プライベートでも気持ちが切り替わらない</li>
          <li>□ 「もう辞めたい」「逃げ出したい」が口癖になっている</li>
        </ul>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">
          このチェックは、医学的な診断や重症度の判定ではありません。当てはまる数で、状態の重さが決まるわけでもありません。
          気になる項目があるときや、つらいとき、生活や仕事に支障が出ているときは、数にかかわらず、医療機関などに相談してください。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        より詳細なチェックは<Link to="/articles/helper-burnout-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトチェック(20項目)</Link>を活用してください。
      </p>

      <h2>回復までの流れ</h2>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">回復にかかる時間</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「軽度なら何か月」という確立した目安はありません。回復の経過は一様ではなく、スウェーデンの面接調査に参加した人からは、調子に波があることも語られています(Aronsson et al., 2024)。
          どのくらい消耗しているか、休める環境があるか、戻る職場の負担を調整できるかによって、道のりは変わると考えられます。
          詳しくは<Link to="/articles/burnout-recovery-period" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の回復期間の目安</Link>で整理しています。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">回復の3つの方向</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>① <strong>医療的アプローチ</strong>:心療内科・精神科で症状の管理</li>
          <li>② <strong>心理的アプローチ</strong>:カウンセリングで構造の整理</li>
          <li>③ <strong>セルフケア</strong>:日常的な身体ケア・離れる時間の確保</li>
        </ul>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">
          詳しくは<Link to="/articles/burnout-recovery-methods" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の回復方法</Link>を参照してください。
        </p>
      </div>

      <p className="text-xs text-stone-400 leading-relaxed">
        参考文献:Aronsson, I., Stigsdotter Neely, A., Boraxbekk, C.-J., Eskilsson, T., &amp; Gavelin, H. M. (2024). “Recovery activities are needed every step of the way”—exploring the process of long-term recovery in people previously diagnosed with exhaustion disorder. BMC Psychology, 12, 248.
      </p>

      <h2>受診のタイミング——何科に行くか</h2>
      <p>
        以下の場合、医療機関への受診を検討してください。
      </p>

      <div className="card space-y-1.5 text-sm text-stone-600 leading-[1.9]">
        <p>・体の症状や、眠れない状態が続いている（体の症状は、まず内科などへ）</p>
        <p>・出勤前に吐き気が出る</p>
        <p>・休んでも回復しない感覚が続いている</p>
        <p>・「もう何もしたくない」が続いている</p>
        <p>・「消えてしまいたい」感覚がある</p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        つらいときや、悪くなっているときは、続くのを待たずに受診してください。
      </p>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 特に「消えてしまいたい」「いなくなりたい」感覚があるときは、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。今にも自分を傷つけてしまいそうなときは、119番（救急）に連絡してください。
      </p>

      <p className="text-sm text-stone-600 leading-relaxed">
        気分の落ち込みや、眠れないつらさの受診先は、心療内科や精神科です。体の症状があるときは、先に内科などで確かめてください。詳しくは<Link to="/articles/burnout-which-clinic" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群は何科に行くべき?</Link>を参照してください。
      </p>

      <h2>「治らない」と感じている方へ</h2>
      <p>
        「何ヶ月経っても回復しない」「再発を繰り返している」と感じるときは、「治る・治らない」の二択ではなく、症状、職場の環境、負担の戻り方などに分けて見直すことができます。
        別の病気が重なっていることもあるため、医療機関にも相談してください。
        詳しくは<Link to="/articles/burnout-not-recovering" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群が治らないと感じる支援職へ</Link>で整理しています。
      </p>

      <h2>復職について</h2>
      <p>
        燃え尽きから復職する際は、症状だけでなく、戻ったあとの職場の負担も確かめておくことが大切です。負担が変わらないまま戻ると、また消耗することがあります。
        詳しくは<Link to="/articles/burnout-back-to-work" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群からの復職</Link>を参照してください。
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

      <LegacyRelated>
      <h2>関連する記事——詳細を深掘りする</h2>
      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700 mb-2">燃え尽き×実用シリーズ(8部作)</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/burnout-early-signs" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の初期症状・前兆(10サイン)</Link></li>
          <li>・<Link to="/articles/burnout-causes" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の原因(5つの構造的要因)</Link></li>
          <li>・<Link to="/articles/burnout-recovery-period" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群はどれくらいで治る?(期間)</Link></li>
          <li>・<Link to="/articles/burnout-which-clinic" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群は何科に行くべき?(受診)</Link></li>
          <li>・<Link to="/articles/burnout-recovery-methods" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群の回復方法(7アプローチ)</Link></li>
          <li>・<Link to="/articles/burnout-back-to-work" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群からの復職</Link></li>
          <li>・<Link to="/articles/burnout-not-recovering" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">燃え尽き症候群が治らない(慢性化)</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">対人援助職特化</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職のバーンアウト(回復ガイド)</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">構造を深く理解する</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/structural-counseling-method" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">構造整理型カウンセリングとは</Link></li>
          <li>・<Link to="/articles/self-value-unknown" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自分の価値がわからない(条件付き自己価値)</Link></li>
          <li>・<Link to="/articles/self-complexity" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己複雑性とは</Link></li>
          <li>・<Link to="/articles/other-axis-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">他人軸とは</Link></li>
          <li>・<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線(バウンダリー)とは</Link></li>
          <li>・<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働とは</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">セルフチェック</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトチェック(20項目)</Link></li>
          <li>・<Link to="/articles/helper-empathy-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労チェック</Link></li>
        </ul>
      </div>
      </LegacyRelated>

      {/* マッチング誘導ブロック */}
      <CounselingServiceNotice>
      <div className="p-4 rounded-xl mb-3 mt-6" style={{ background: "rgba(245, 158, 11, 0.04)", border: "1px solid rgba(245, 158, 11, 0.2)" }}>
        <p className="text-[10px] font-medium mb-1.5 tracking-wider" style={{ color: "#c4904a" }}>カウンセリングを検討する前に</p>
        <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          いしずえカウンセリングが、あなたに合うかどうか
        </p>
        <p className="text-xs text-stone-600 leading-relaxed mb-2.5">
          燃え尽きは「症状の改善」だけでなく「構造の整理」が必要です。
          10項目で相性を確認できます(合わないと出たら別の選択肢も案内しています)。
        </p>
        <Link to="/articles/counseling-matching-check"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all bg-white">
          合う人・合わない人チェック(10項目)を見る →
        </Link>
      </div>
      </CounselingServiceNotice>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-[10px] text-stone-500 mb-1">「自分は燃え尽きかも」と感じている方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          一人で抱え続けるより、外から整理する場を
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          燃え尽きは性格ではなく構造の問題です。あなたの状態を、構造を理解した専門家と一緒に整理することで、回復への道筋が見えてきます。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>

      <ArticleFooterLinks type="burnout" exclude={["/articles/burnout-syndrome-complete"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は対人援助職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

import CounselingServiceNotice from "../../components/CounselingServiceNotice"
import ArticleLayout from "../../components/ArticleLayout"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaFatigue } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "燃え尽き症候群はどれくらいで治りますか?",
    a: "回復にかかる時間は人によって大きく異なり、一律の期間は示せません。燃え尽きの深さ、気づいて負荷を下げられた時期、休養と支えの有無、職場環境、個人の対処パターンなどが関わります。十分な休養と、働き方や環境の見直しによって、回復していくことは可能です。一律の期間よりも、今の自分の状態に合わせて考えることが大切です。",
  },
  {
    q: "なぜ「個人差が大きい」のですか?",
    a: "回復期間には、①燃え尽きの深さ、②気づいたタイミング、③休養と専門サポートの有無、④職場環境の整備、⑤個人の対処パターン(完璧主義・抱え込み・自責傾向など)、という5つの要因が複合的に関わります。同じ「燃え尽き」でも、これらの組み合わせで期間が大きく変わります。",
  },
  {
    q: "「気合い」で乗り切ろうとするとどうなりますか?",
    a: "短期的にはしのげても、無理を続けるうちに消耗が深くなることがあります。ただ、すぐに休めない事情がある人もいます。休めない場合でも、仕事量や担当を一時的に減らせないか相談するなど、負荷を少しでも下げることが大切です。",
  },
  {
    q: "「治った」はどう判断すればいいですか?",
    a: "「症状が消えたか」だけでなく、働き方や関わり方が変わってきたかも含めて考えることが大切です。①休息で疲れが取れるようになる、②感情が動き始める、③仕事への関心が戻る、④職場・関係性のパターンが変わってきた、の4つが目安になります。すべてがそろわなければ回復していない、ということではありません。",
  },
  {
    q: "復職までの一般的な期間は?",
    a: "一般的な期間として示せる目安はありません。復職の時期は、症状の回復だけでなく、職場が業務量や勤務時間をどこまで調整できるかによっても変わります。大切なのは、「復職できる」ことと「無理なく働き続けられる」ことが違うという点です。医師・産業医・カウンセラーと相談しながら、段階的に戻る方法も含めて決めてください。",
  },
  {
    q: "再発はしやすいですか?",
    a: "回復したあとも、疲れやすさが残る人はいます。職場環境や個人の対処パターンが変わらないまま元の働き方に戻ると、再び消耗が積み重なりやすくなります。「症状の改善」だけでなく、無理のない働き方をつくっていくことが、回復の大切な部分です。",
  },
  {
    q: "短期で回復する人と長期化する人の違いは?",
    a: "回復の進み方には、早めに負荷を下げられたか、休める環境があるか、仕事の負担を調整できたか、医師・カウンセラー・職場・家族などの支えがあるか、といった条件が関わります。長引くのは、本人の姿勢や努力だけで決まるものではありません。長引いていると感じるときは、自分を責めるより、どの条件が回復を妨げているのかを整理してみてください。",
  },
]

export default function BurnoutRecoveryPeriod() {
  return (
    <ArticleLayout
      title="燃え尽き症候群の回復期間の目安｜人によって違う理由と、いつ治るかに関わる5つの要因【公認心理師】"
      description="燃え尽き症候群(バーンアウト)の回復期間は人によって大きく異なり、一律の数字では示せません。いつ治るか・どのくらい続くかには、燃え尽きの深さ、気づいた時期、休養と支え、職場環境、対処パターンの5つが関わります。回復の4つのフェーズと、「治った」を考える目安を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/burnout-recovery-period"
      date="2026-05-22"
      tags={["burnout", "compassion", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        燃え尽き症候群(バーンアウト)の回復期間は人によって大きく異なり、一律の数字では示せません。実際にいつ治るかには、5つの要因が関わります。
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
        「燃え尽き症候群と診断された/言われた。一体いつ治るのだろう」——
        この問いは、休職中・休養中の方が最も切実に抱える疑問です。
        先が見えないこと自体が、大きな負担になります。
      </p>

      <p>
        先にお伝えすると、燃え尽き症候群の回復期間を、一律の数字で示すことはできません。
        回復にかかる時間は人によって大きく異なり、そこには<strong>5つの要因</strong>が関わります。
      </p>

      <p>
        この記事では、燃え尽き症候群の回復期間について、研究知見と臨床経験から
        <strong>「どんな要因で回復の道のりが変わるのか」「どうすれば、ぶり返しにくい形で回復していけるのか」</strong>を整理します。
      </p>

      <nav className="my-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs">
        <p className="font-medium text-stone-500 mb-2">この記事でわかること</p>
        <ul className="space-y-1 text-stone-600 list-none pl-0">
          <li>・回復期間を<strong>一律に示せない理由</strong></li>
          <li>・回復期間に影響する<strong>5つの要因</strong></li>
          <li>・4フェーズの<strong>回復プロセス</strong>(段階ごとにやること)</li>
          <li>・回復を助けやすい<strong>条件</strong></li>
          <li>・「治った」を考える<strong>目安</strong>(4つの指標)</li>
          <li>・再び消耗しないために</li>
        </ul>
      </nav>

      <div className="my-4 p-4 rounded-xl" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
        <p className="text-sm text-stone-700 leading-[1.9] mb-1.5">自分が今どの段階にいるのか、先に確かめてから読むこともできます。</p>
        <Link to="/articles/burnout-recovery-stage-check" className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900">→ 燃え尽き 回復段階チェック(20項目・3分)</Link>
      </div>

      <h2>回復期間は一律に示せない——人によって違う理由</h2>
      <p>
        燃え尽き症候群(バーンアウト)の回復期間について、「軽度なら何か月」といった目安を見かけることがあります。
        ただ、こうした目安の多くは出典が示されておらず、研究で確かめられたものではありません。
        回復期間を一律に示せないのには、次のような理由があります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-3">回復期間を一律に示せない理由</p>
        <div className="space-y-3 text-sm">
          <div>
            <p className="font-medium text-stone-700 mb-1">重さと期間を結びつける共通の物差しがない</p>
            <p className="text-stone-600 leading-[1.9]">燃え尽きを測る尺度はありますが、「この程度なら何か月」と回復期間を決めるためのものではありません。</p>
          </div>
          <div className="border-t border-stone-100 pt-3">
            <p className="font-medium text-stone-700 mb-1">何をもって「回復」とするかが、人によって違う</p>
            <p className="text-stone-600 leading-[1.9]">症状が軽くなること、仕事に戻ること、以前の働き方に戻ること。どれを回復と呼ぶかで、かかる時間は変わります。</p>
          </div>
          <div className="border-t border-stone-100 pt-3">
            <p className="font-medium text-stone-700 mb-1">本人の状態だけで決まらない</p>
            <p className="text-stone-600 leading-[1.9]">休める環境や支え、戻る先の職場の条件によっても、回復の道のりは変わります。</p>
          </div>
        </div>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        実際に回復にかかる時間は、人によって大きく異なります。
        次のセクションで、その「個人差」に関わる要因を整理します。
      </p>

      <h2>なぜ「個人差が大きい」のか——回復期間に影響する5つの要因</h2>
      <p>
        燃え尽きの回復期間には、以下の5つの要因が関わります。
        同じ「燃え尽き」でも、要因の組み合わせによって、回復の道のりは大きく変わります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 燃え尽きの深さ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          疲れが出始めたばかりの頃と、長く無理を重ね、仕事への気持ちが離れてしまった頃とでは、今の状態も、戻っていく道のりも同じではありません。
          今の自分の状態を知ることが、回復の計画を立てる手がかりになります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 気づいたタイミング</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          気づいて負荷を下げられた時期も、回復の道のりに関わります。
          「まだ大丈夫」と無理を続けるうちに、消耗が深くなっていくこともあります。
          ただ、気づいてもすぐに休めない事情がある人もいます。そのときは、仕事量や担当を一時的に減らせないか相談するなど、負荷を少しでも下げることが助けになります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 休養と専門サポートの有無</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          十分な休養を取れる環境があるか、医師・カウンセラー・産業医などの専門家のサポートを受けられるかで、回復の進み方が変わります。
          一人で抱え込んでいると、同じ考えが頭の中を回り続けやすくなります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 職場環境の整備</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          復職後の職場環境が同じままだと、また同じ負荷がかかります。
          業務量の調整・配置の変更・人間関係の調整など、職場の側の対応があるかどうかは、本人だけでは決められません。
          それでも、回復が続くかどうかに関わります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑤ 個人の対処パターン</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          完璧主義・抱え込み・自責傾向・「弱音を吐けない」といった<strong>個人の対処パターン</strong>が、回復に関わることもあります。
          これらは「性格」ではなく、長年の経験から身についた認知・行動パターンです。
          このパターンを整理しておくと、症状が改善したあと、同じ消耗を繰り返さない手がかりになります。
          詳しくは<Link to="/articles/helper-burnout-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職のバーンアウト</Link>を参照してください。
        </p>
      </div>

      <LineCtaFatigue />

      <h2>4フェーズの回復プロセス——段階ごとにやること</h2>
      <p>
        ここでは、バーンアウトからの回復の流れを<strong>4つのフェーズ</strong>に分けて整理します。
        順番どおりに進むとは限らず、フェーズを行き来することもあります。それぞれのフェーズにも、一律の期間はありません。
        急いで次へ進むより、今のフェーズで必要なことを丁寧に行うほうが、ぶり返しにくい回復につながりやすいと考えられます。
      </p>

      <div className="my-5 space-y-3">
        <div className="rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-500 tracking-wider">PHASE 1</span>
            </div>
            <p className="text-sm font-medium text-stone-800 mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              休養・安定化フェーズ
            </p>
          </div>
          <div className="p-4 text-xs text-stone-600 leading-relaxed space-y-1.5">
            <p><strong className="text-stone-700">目標</strong></p>
            <p>身体と心を安定させる。強い消耗がある時期には、活動を意図的に減らし、休息を優先することが、回復を支える場合があります。ただ、何もしないことがかえってつらい人もいます。自分の状態に合った休み方を考えることが大切です。</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">この時期にやること</strong>
            </p>
            <p>・仕事から完全に離れる(連絡も最小限)</p>
            <p>・睡眠・食事・身体の整え</p>
            <p>・「何かしなければ」と焦っても無理しない</p>
            <p>・医療機関の受診・服薬調整(必要に応じて)</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">注意</strong>:「早く戻りたい」と焦るのは自然な気持ちです。ただ、この時期に仕事などの負荷を戻すと、再び調子を崩すことがあります。今は休息を優先してください。
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-500 tracking-wider">PHASE 2</span>
            </div>
            <p className="text-sm font-medium text-stone-800 mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              振り返り・整理フェーズ
            </p>
          </div>
          <div className="p-4 text-xs text-stone-600 leading-relaxed space-y-1.5">
            <p><strong className="text-stone-700">目標</strong></p>
            <p>「なぜ燃え尽きに至ったのか」を構造的に整理する。</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">この時期にやること</strong>
            </p>
            <p>・職業構造・職場環境を整理する</p>
            <p>・個人の対処パターンを振り返る</p>
            <p>・カウンセラー・スーパーバイザーとの対話</p>
            <p>・複数の要因を「構造」として見える化</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">注意</strong>:振り返りは、自分を責めるためのものではありません。「症状が改善した」だけで終わらせず、何が重なって燃え尽きたのかを見ておくと、同じ消耗を繰り返さない手がかりになります。体力が戻らないうちは、無理に始めなくて大丈夫です。
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-500 tracking-wider">PHASE 3</span>
            </div>
            <p className="text-sm font-medium text-stone-800 mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              再構築フェーズ
            </p>
          </div>
          <div className="p-4 text-xs text-stone-600 leading-relaxed space-y-1.5">
            <p><strong className="text-stone-700">目標</strong></p>
            <p>新しい働き方・関わり方を再構築する。</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">この時期にやること</strong>
            </p>
            <p>・<Link to="/articles/boundary-what" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">境界線</Link>の引き方を整える</p>
            <p>・<Link to="/articles/self-function-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">自己機能</Link>を回復させる</p>
            <p>・セルフコンパッションを練習する</p>
            <p>・小さな実験(短時間業務・部分的復帰)を始める</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">注意</strong>:このフェーズで「何が変わったか」を体感できることが、復職への準備になります。
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-stone-500 tracking-wider">PHASE 4</span>
            </div>
            <p className="text-sm font-medium text-stone-800 mt-0.5" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              復職・維持フェーズ
            </p>
          </div>
          <div className="p-4 text-xs text-stone-600 leading-relaxed space-y-1.5">
            <p><strong className="text-stone-700">目標</strong></p>
            <p>持続可能な働き方を維持する。</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">この時期にやること</strong>
            </p>
            <p>・段階的復職(時短・週数日から)</p>
            <p>・定期的なセルフチェック</p>
            <p>・産業医・カウンセラーとの継続的な対話</p>
            <p>・サイン(疲労・感情の麻痺)が出たら早めに止める</p>
            <p className="pt-2 mt-2 border-t border-stone-200">
              <strong className="text-stone-700">注意</strong>:このフェーズに「終わり」はありません。回復したあとも、疲れやすさが残る人がいます。無理のない働き方を続けるための工夫が、支えになります。
            </p>
          </div>
        </div>
      </div>

      <div className="my-4 p-4 rounded-xl" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
        <p className="text-sm text-stone-700 leading-[1.9] mb-1.5">この4つのうち、自分は今どこにいるのか。20項目で目安を確かめられます。</p>
        <Link to="/articles/burnout-recovery-stage-check" className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900">→ 燃え尽き 回復段階チェック(20項目・3分)</Link>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、休み方だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
        </p>
      </div>

      <h2>回復を助けやすい条件</h2>
      <p>
        回復の進み方は、本人の努力だけで決まるものではありません。臨床の経験から、回復を助けやすい条件として、次のようなものが挙げられます。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 早めに気づいて、負荷を下げられること</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          軽度の段階で気づき、無理せず休養を取れると、消耗が深くなる前に立て直しやすくなります。
          「もう少し頑張れる」と思ったタイミングが、休むことを考える一つの目安です。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 一人で抱え込まずに済むこと</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          医師・カウンセラー・産業医・信頼できる家族や友人など、話せる相手がいることは回復の支えになります。
          状況を一緒に整理してくれる第三者がいると、同じ考えが頭の中を回り続けるのを和らげる助けにもなります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 「治す」だけでなく「変える」に取り組めること</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          症状の改善だけでなく、職場環境や自分の対処パターン、人との関わり方を整理していくことが、無理のない働き方を続けるための土台になります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 焦らずに進められること</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「早く復職しなければ」「迷惑をかけている」と焦るのは、自然なことです。
          ただ、整理や準備が十分でないまま元の働き方に戻ると、また消耗しやすくなります。
          急いで元に戻るより、時間をかけて整えるほうが、ぶり返しにくい回復につながりやすいと考えられます。
        </p>
      </div>

      <h2>「治った」はどう判断するか——4つの指標</h2>
      <p>
        「症状が消えた」かどうかだけでは、回復の様子はつかみきれません。
        以下の<strong>4つの指標</strong>は、回復の進み具合を考えるための目安です。すべてがそろわなければ回復していない、ということではありません。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 休息で疲れが取れるようになる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          燃え尽きているときは、「休んでも疲れが取れない」と感じることがあります。休日に疲れが取れる感覚が戻ってきたかどうかは、回復の様子を考える手がかりの一つです。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 感情が動き始める</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          燃え尽きているときは、感情が平坦に感じられることがあります。喜怒哀楽や、「楽しい」「興味深い」といった気持ちが戻ってきたかどうかも、手がかりになります。
          戻り方や順番は、人によって違います。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 仕事への関心が戻る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          燃え尽きているときは、仕事のことを考えたくないと感じることがあります。「もう一度やってみたい」「あの仕事はどうなっただろう」という関心が戻ってきたかどうかも、手がかりの一つです。ただし、関心が戻ったことだけで、復職の時期が決まるわけではありません。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 職場・関係性のパターンが変わった</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「断れるようになった」「自分の限界を伝えられる」「役割と自分を区別できる」など、<strong>パターンの変化</strong>が感じられると、仕事に戻っても同じ消耗を繰り返しにくくなります。ただ、これは職場の条件にも左右されます。
          この変化がないまま元の働き方に戻ると、また消耗しやすくなります。
        </p>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        ①〜③が戻ってきても、④はまだ、ということもあります。それは回復の途中にいるということです。
        復職の時期を考えるときは、④の変化や職場の条件も合わせて、主治医や産業医と相談してください。
      </p>

      <h2>再び消耗しないために</h2>
      <p>
        回復したあとも、疲れやすさが残ったり、無理が続くとまた消耗しやすかったりする人がいます。
        再び消耗しないために、以下の3つを続けていくことが支えになります。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">① 定期的なセルフチェック</p>
          <p className="text-stone-600 leading-[1.9]">定期的に、<Link to="/articles/helper-burnout-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトチェック</Link>などで自分の状態を確認します。サインに早く気づくことが、再びの消耗を避ける助けになります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">② サインが出たら早めに止める</p>
          <p className="text-stone-600 leading-[1.9]">「疲れが取れない」「感情が平坦になってきた」「仕事への関心が薄れた」といったサインを察知したら、早めに対処します。一度燃え尽きを経験した人は、自分のサインに気づきやすくなっていることもあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">③ 構造的な対処を継続する</p>
          <p className="text-stone-600 leading-[1.9]">境界線・休息・自己機能の維持を、習慣として続けます。「治ったから大丈夫」と元の働き方に一気に戻すと、また消耗しやすくなります。</p>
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
        <p className="font-medium text-stone-700 mb-2">バーンアウトを深く理解する</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職のバーンアウト(回復ガイド)</Link></li>
          <li>・<Link to="/articles/burnout-early-signs" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトのサインを見逃さないために</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">セルフチェック</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">バーンアウトチェック(20項目)</Link></li>
          <li>・<Link to="/articles/helper-empathy-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労チェック</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">回復・対処について</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-rest-types" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">休息に必要な7つの要素</Link></li>
          <li>・<Link to="/articles/helper-leave-of-absence-hesitation" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">休職をためらう心理</Link></li>
          <li>・<Link to="/articles/why-self-care-doesnt-work" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">セルフケアが効かない理由</Link></li>
        </ul>
      </div>

      {/* マッチング誘導ブロック */}
      <CounselingServiceNotice>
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
      </CounselingServiceNotice>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">回復期間が見えなくて不安な方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          {whenOpen("一人で抱え続けるより、外から整理する場を", "一人で抱え続けないために")}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          {whenOpen(
            "バーンアウトの回復は、症状をなくすことだけでなく、無理のない働き方をつくっていくプロセスです。一人で先が見えない不安と向き合うより、第三者と一緒に今の状態を整理する場を持つこともできます。",
            "現在、いしずえでは新規のご相談を休止しています。先が見えない不安が強いときは、主治医や産業医、職場の相談窓口など、今つながれる相手に話してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科(初診予約は数日〜数週かかることがあります)</li>
        </HotlineList>
      </div>

      <ArticleFooterLinks type="burnout" exclude={["/articles/burnout-recovery-period"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事はバーンアウト研究の知見と臨床経験(公認心理師・障害福祉15年・累計300名以上)をもとに作成しています。回復の進み方は、個人の状態によって異なります。医学的な診断は、医療機関での診察に基づきます。
      </div>
    </ArticleLayout>
  )
}

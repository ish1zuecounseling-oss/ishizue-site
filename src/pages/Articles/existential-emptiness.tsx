import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, LINE_STEP_ACTIVE } from "../../data/siteStatus"

// 「次の一歩」のLINE導線。URLは以前の途中のLINE案内(LineCtaSmall)と同じ。計測は既存の line_cta_click を記事専用ラベルで送る
const NEXT_STEP_LINE_URL = "https://lin.ee/NL0PnYR"
function trackNextStepLineClick() {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", "line_cta_click", { event_category: "CTA", event_label: "EmptinessNextStep" })
  }
}

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "空虚感とは何ですか？",
    a: "空虚感（emptiness）とは、「自分の中に何もない」「心が空っぽに感じる」「何をやっても満たされない」という主観的な感覚のことです。それ自体は病名ではなく、疲れやストレス、気分の落ち込みなど、さまざまな状態の中で現れます。",
  },
  {
    q: "空虚感とうつの違いは何ですか？",
    a: "はっきり分けられるものではありません。うつ状態では興味や喜びが感じられなくなることもあり、空虚感がその一部として現れることもあります。「何も感じないだけ」という理由で、うつではないと判断することはできません。続いて生活に影響が出ているときは、医療機関で相談してください。",
  },
  {
    q: "空虚感はいつから始まるものですか？",
    a: "個人差が大きく、きっかけもさまざまです。「気づいたら何も感じなくなっていた」と、明確な始まりがないこともよくあります。",
  },
  {
    q: "空虚感を埋めるためにはどうすればいいですか？",
    a: "「何かで埋める」と、一時的に気がまぎれても、空っぽの感覚が戻ってくることが多いものです。この記事では「感覚を取り戻す」方向をおすすめしています。すぐに変化が出なくても、自分を責める必要はありません。",
  },
  {
    q: "空虚感が続くのは病気ですか？",
    a: "空虚感そのものはDSMやICDの正式な診断名ではありませんが、長期間続く場合は抑うつ・解離・自己機能の重い低下などが背景にある可能性があります。日常生活に支障が出ている場合は、医療機関やカウンセリングへの相談を検討することが助けになります。",
  },
  {
    q: "支援職に空虚感が起きやすいのはなぜですか？",
    a: "支援職に特に多いと言い切れる研究は限られています。ただ、感情を抑えて相手に寄り添うことや、自分のための時間や感覚が後回しになることが続きやすく、こうした背景が重なると、空虚感として感じられることがあります。",
  },
]

export default function ExistentialEmptiness() {
  return (
    <ArticleLayout
      title="空虚感とは｜心が空っぽな感じ・満たされなさが続く原因と、抜け出す方向【公認心理師監修】"
      description="空虚感とは、心が空っぽで、何をしても満たされない感覚が続く状態です。単なる疲れではなく、自己機能が縮んでいるサインのことがあります。空虚さが生まれる原因、疲れ・うつとの違い、埋めようとしてもうまくいかない理由と回復の方向を公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/existential-emptiness"
      date="2026-05-17"
      tags={["self-function", "burnout", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「空虚感」は、性格や気の持ちようの問題とは限りません。現れ方には幅があり、背景もひとつではありません。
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
        休みの日、とくに予定もないまま一日が過ぎていく。好きだったはずの音楽をかけても、どこか遠くで鳴っているように聞こえる。
        人と話して笑ったのに、帰り道には何も残っていない。
      </p>

      <p>
        悲しいわけでも、苦しいわけでもない。それなのに、心が空っぽに感じる——。
        「何をしても満たされない」「自分が何をしたいのか分からない」という形で感じる人もいます。
        この記事では、こうした感覚を<strong>空虚感</strong>と呼び、その現れ方と、戻っていく方向を整理します。
      </p>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 「消えてしまいたい」「自分を傷つけたい」気持ちがあるときは、この記事を読むより先に、相談につながってください。<HotlineInline id="yorisoi" />が利用できます。<EmergencyText />
      </p>

      <h2>空虚感とは——心が空っぽな感じが続く状態</h2>
      <p>
        空虚感（emptiness）とは、「自分の中に何もない」「生きている実感が薄い」という主観的な感覚です。
        それ自体は病名ではなく、疲れやストレス、気分の落ち込みなど、さまざまな状態の中で現れます。
      </p>
      <p>
        現れ方には幅があるため、この記事では理解のために、次の4つの側面から整理します（一般に定まった分類ではなく、いしずえでの整理です）。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">①感情の麻痺</p>
          <p className="text-stone-600 leading-[1.9]">喜び・悲しみ・怒りといった感情が薄くなる。こんなとき：以前は笑えた番組を見ても、何も感じない。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">②意味感覚の喪失</p>
          <p className="text-stone-600 leading-[1.9]">日々の行為に意味や手応えが感じられない。こんなとき：やることはこなしているのに、「何のためだろう」と思う。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">③身体感覚の希薄化</p>
          <p className="text-stone-600 leading-[1.9]">空腹・疲労・痛みなど、体からのサインが届きにくい。こんなとき：気づいたら夕方まで何も食べていなかった。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">④自己感覚の希薄化</p>
          <p className="text-stone-600 leading-[1.9]">自分が何を望んでいるか、何が好きかが分からない。こんなとき：「何がしたい？」と聞かれて、答えが浮かばない。</p>
        </div>
      </div>

      <p>
        このほか、「人と一緒にいても、どこかつながっていない」という孤独に近い形で感じる人もいます。研究でも、つながりのなさは空虚感の要素の一つとされています。
      </p>

      <div className="my-4 p-4 rounded-xl" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
        <p className="text-sm text-stone-700 leading-[1.9] mb-1.5">この4つのうち、自分はどれが薄くなっているのか。16項目で確かめられます。</p>
        <Link to="/articles/emptiness-check" className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900">→ 空虚感チェック(16項目・3分)</Link>
      </div>

      <h2>空虚感と「単なる疲れ」「うつ」との違い</h2>
      <p>
        空虚感は疲れやうつと重なり合うことがあり、はっきり分けられるものではありません。目安として特徴を挙げます。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">疲れ</p>
          <p className="text-stone-600 leading-[1.9]">休むと戻ってくることが多い。休んでも取れない疲れには、気分の不調や体の病気が隠れていることもあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">うつ状態</p>
          <p className="text-stone-600 leading-[1.9]">気分の落ち込みだけでなく、「何にも興味がわかない」「楽しめない」ことが中心になる場合もあります。空虚感が、うつの一部として現れることもあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">空虚感</p>
          <p className="text-stone-600 leading-[1.9]">それ自体は病名ではなく、うつの中でも、疲れやストレス、環境の変化の中でも現れます。</p>
        </div>
      </div>

      <p>
        大切なのは、<strong>「悲しみが強くないから」「何も感じないだけだから」という理由で、うつではないと判断することはできない</strong>という点です。
        続いて生活に影響が出ているときは、心療内科・精神科で相談してください。
        感情が動かない側面は、<Link to="/articles/feeling-nothing" className={LINK}>「何も感じない」状態</Link>で詳しく扱っています。
      </p>

      <h2>支援の仕事と空虚感——重なることがある3つの背景</h2>
      <p>
        ここからは支援の仕事をしている方に向けた話です。支援職だから起きるわけではありませんが、次のような背景が重なることがあります。支援職以外の方も、自分の役割に置き換えて読んでみてください。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">①感情を抑え続けること</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：つらい話を聞いた日も、表情を変えずに記録を書き終える。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          相手のために自分の感情を抑えることが続くと、自分が何を感じているのかが分かりにくくなることがあります。仕事として求められるこうした感情の調整は「感情労働」と呼ばれます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">②役割への偏り</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：休みの日、「支援者」以外の自分が何をしたらいいか分からない。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援者としての自分が生活の大部分を占めると、それ以外の自分が後ろに下がり、役割を降りたときに「何も残っていない」ように感じやすい——心理学では、これを<Link to="/articles/self-complexity" className={LINK}>自己複雑性</Link>という考え方で説明することがあります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③感じる・望む・休む・選ぶ力が後回しになること</p>
        <p className="text-xs text-stone-500 mb-1.5">こんなとき：「どうしたい？」と聞かれても、「どちらでも」と答えてしまう。</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          いしずえでは、感じる・望む・休む・選ぶといった心の働きを「自己機能」と呼んでいます。これが後回しになり続けると、空虚感として感じられることがあると考えています（詳しくは<Link to="/articles/self-function-decline" className={LINK}>自己機能低下</Link>）。空虚感の背景は、これだけではありません。
        </p>
      </div>

      <h2>空虚感を「埋めようとする」がうまくいかない理由</h2>
      <p>
        空虚感を感じると、人はそれを埋めようとします。買い物・食べ物・SNS・お酒・人間関係——「何かで満たそう」とします。けれど、一時的に気がまぎれても、空っぽの感覚が戻ってくることが多いものです。
      </p>

      <p>
        空虚感は、足りないものを外から入れれば埋まる、という種類の感覚とは限らないからです。感じる力そのものが遠くなっているときは、何を入れても手応えが得にくく、「もっと刺激を」「もっと満たそう」と探し続けることになりがちです。
      </p>

      <div className="my-4 p-4 rounded-xl" style={{ background: "rgba(143,175,159,0.06)", border: "1px solid rgba(143,175,159,0.35)" }}>
        <p className="text-sm text-stone-700 leading-[1.9] mb-1.5">どこから戻していくかは、薄くなっている側面によって変わります。</p>
        <Link to="/articles/emptiness-check" className="inline-block text-sm font-medium underline underline-offset-2 text-stone-700 hover:text-stone-900">→ 空虚感チェック(16項目・3分)</Link>
      </div>

      <h2>空虚感からの回復の方向——「埋める」ではなく「感覚を取り戻す」</h2>
      <p>
        回復の方向は「埋める」の反対、つまり<strong>「感じる力を少しずつ取り戻す」</strong>ことです。
        すぐに変化が出るものではなく、何も感じない日があっても自分を責めなくて大丈夫です。気が向いたときに一つ試すくらいで十分です。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">①身体感覚から取り戻す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          お風呂の温度・足の裏が床に触れる感覚・お茶の味——「快・不快」くらいの小さな感覚に注意を向けることが、感じる力を取り戻す入口になります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">②「役割外の小さな好み」を拾う</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「役に立つかどうか」と関係なく、「ちょっといいな」という小さな好みを拾い直します。コーヒーの種類・歩く道・聴く音楽——小さな好みに気づくことが手がかりになります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③「考える」より「感じる」時間を持つ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「これをすべきか」「正しいか」と考え続けるうちに、感覚が遠ざかることがあります。考えるのを少し休んで、ただ感じる時間を持ってみます。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④「外から整理する」場を持つ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          空虚感を一人で言葉にするのは難しいものです。カウンセリングや信頼できる人など、第三者と整理すると、何が起きているのかが見えやすくなることがあります。
        </p>
      </div>

      <h2>空虚感がこのレベルなら相談を検討</h2>
      <p>
        次のような状態が続き、生活に影響が出ているときは、一人で抱え込まず、医療機関やカウンセリングへの相談を考えてください。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・空っぽな感じや興味のなさが、ほぼ毎日、2週間以上続いている</p>
        <p>・眠れない・食べられない、または仕事や家事が回らない</p>
        <p>・以前楽しめたことに反応が起きない</p>
        <p>・自分が何を望んでいるか分からない状態が続いている</p>
      </div>
      <p className="text-xs text-stone-500 leading-relaxed mt-3">
        ※ 2週間はうつ病の診断基準でも使われる期間ですが、期間だけで診断が決まるわけではなく、症状や生活への影響も含めて医師が判断します。2週間たっていなくても、つらいときは相談してかまいません。
      </p>

      <div className="text-xs text-stone-700 mt-4 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">「消えてしまいたい」「自分を傷つけたい」気持ちがあるとき</p>
        <p className="leading-relaxed mb-1.5"><EmergencyText listBelow /></p>
        <p className="leading-relaxed mb-1.5">一人で抱えず、今日のうちに相談してください。</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・心療内科・精神科、お住まいの地域の精神保健福祉センター</li>
        </HotlineList>
        <p className="text-[11px] text-stone-500 mt-1.5">受付時間などは変わることがあります。最新情報は、各窓口の公式ページでご確認ください。</p>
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

      <div className="card text-sm mt-6">
        <p className="font-medium text-stone-700 mb-1">次の一歩を選ぶなら</p>
                <ul className="space-y-3 text-stone-600 leading-[1.9]">
          <li>
            <span className="font-medium text-stone-700">どの側面に出ているか確かめたい方</span><br />
            → <Link to="/articles/emptiness-check" className={LINK}>空虚感チェック(16項目・3分)</Link>
          </li>
          <li>
            <span className="font-medium text-stone-700">取り戻し方をもう少し知りたい方</span><br />
            → <Link to="/articles/recovering-feeling" className={LINK}>感情・感覚を取り戻す方法</Link>
          </li>
          <li>
            <span className="font-medium text-stone-700">支援の仕事をしている方（それ以外の方も読めます）</span><br />
            {LINE_STEP_ACTIVE
              ? "LINEで、燃え尽き・共感疲労・境界線・自責など、支援職の消耗を整理する短い解説を7日間お届けしています。"
              : "LINEで、新しい解説記事や受付再開のお知らせをときどきお届けしています。"}
            <br />
            → <a href={NEXT_STEP_LINE_URL} target="_blank" rel="noopener noreferrer" onClick={trackNextStepLineClick} className={LINK}>
              {LINE_STEP_ACTIVE ? "7日間の短い解説をLINEで受け取る（無料）" : "受付再開のお知らせをLINEで受け取る（無料）"}
            </a>
          </li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-[10px] text-stone-500 mb-1">「何も感じない」段階からでも大丈夫です</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          空虚感を埋めるのではなく、感覚を取り戻す対話を
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          今の空っぽさがどこから来ているのかを一緒に整理します。「何かを足す」のではなく、感じる力を取り戻していくための対話です。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="self-function" exclude={["/articles/existential-emptiness"]} />

      <div className="text-xs text-stone-400 mt-6 leading-relaxed break-words">
        <p className="text-xs font-medium text-stone-500 mb-1">参考文献</p>
        <ul className="text-xs text-stone-400 space-y-1">
          <li>American Psychiatric Association. (2013). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed.). American Psychiatric Publishing.</li>
          <li>D'Agostino, A., Pepi, R., Rossi Monti, M., &amp; Starcevic, V. (2020). The feeling of emptiness: A review of a complex subjective experience. <em>Harvard Review of Psychiatry</em>, 28(5), 287–295.</li>
        </ul>
      </div>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

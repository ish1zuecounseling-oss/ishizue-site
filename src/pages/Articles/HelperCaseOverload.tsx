import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "守秘義務があるのに、職場で相談してもいいのですか？",
    a: "守秘義務は、誰にも相談してはいけないという意味ではありません。たとえば公認心理師法は、秘密を守る義務（第41条）と、関係者との連携を保つ義務（第42条）の両方を定めています。ただし、共有の目的と範囲をはっきりさせ、利用者の同意が必要な場面かどうかを、職場の規程や上司に確認したうえで行ってください。適用される規定は職種によって違います。",
  },
  {
    q: "引き継ぐのが不安で、手放せません。",
    a: "不安があるのは自然なことです。経過、方針、関係者、判断が必要なことをメモにまとめ、引き継いだあとに質問できる時間をとっておくと、不安を一人で抱えずに済みます。方法は職場のルールに従ってください。",
  },
  {
    q: "スーパービジョンを受けられる場がありません。",
    a: "上司や同僚に相談の時間をお願いする、職場の外で探す、といった方法があります。場がないこと自体は、職場の支援体制の課題として伝えてよいことです。",
  },
  {
    q: "担当件数が多すぎて、物理的に抱えきれません。",
    a: "それは努力で解決する問題ではなく、職場の条件の問題です。件数や時間外対応の回数を事実として整理し、上司や管理者に伝えてください。体調に影響が出ているときは、医療機関にも相談してください。",
  },
  {
    q: "抱え込んでしまう自分は、支援職に向いていないのでしょうか？",
    a: "そうとは限りません。抱え込みは、性格だけでなく、担当制や人員、相談できる場があるかどうかとも関係しています。何を抱えているのかを分け、共有できるものを少しずつ手放していくことは、支援を続けるための工夫の一つです。",
  },
]

const HOLDINGS = [
  { name: "情報", ex: "記録、これまでの経過、関係者とのやりとり" },
  { name: "判断", ex: "支援の方針、対応の優先順位、緊急時の判断" },
  { name: "責任", ex: "支援の結果、利用者や家族への説明、対応を続けること" },
  { name: "連絡", ex: "利用者・家族・関係機関からの連絡、時間外の対応" },
]

const SORTING = [
  {
    name: "情報",
    self: "日々の記録を残す",
    share: "経過の要点を、決められた方法で報告する",
    check: "記録の様式、どこまで書くか、誰が見られるか",
  },
  {
    name: "判断",
    self: "担当として、日々の対応を考える",
    share: "方針の変更、迷う判断、リスクのある判断",
    check: "最終的に誰が決めるのか、緊急時の連絡の順番",
  },
  {
    name: "責任",
    self: "自分の担当業務をていねいに行う",
    share: "結果の見通しが立たない場面、説明が難しい場面、苦情への対応",
    check: "事業所としての責任の範囲、説明を誰が担うか",
  },
  {
    name: "連絡",
    self: "勤務時間内の連絡に対応する",
    share: "時間外・休日の連絡の受け方、不在時の代わり",
    check: "時間外対応のルール、休むときの引き継ぎ先",
  },
]

export default function HelperCaseOverload() {
  return (
    <ArticleLayout
      title="ケースを一人で抱え込んでしまう支援職へ｜何を、誰と分ければいいのか"
      description="休むとケースが止まる気がする。上司にどこまで話していいか分からない——ケースを一人で抱えているとき、抱えているのは「情報・判断・責任・連絡」のどれなのか。守秘義務を守りながら共有・相談・引き継ぎをするための考え方と具体例を、公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/helper-case-overload"
      date="2026-04-05"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        ケースを一人で抱えてしまうのは、責任感が強すぎるからとは限りません。抱えているものを分けてみると、一人で持たなくていいものが見えてきます。
      </p>

      <p>こんな場面はありませんか。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-1.5 leading-[1.9]">
          <li>・自分が休むと、ケースが止まってしまう気がする</li>
          <li>・上司に相談したいが、どこまで話してよいか分からない</li>
          <li>・引き継ぎたいのに、相手に十分伝わるか不安で手放せない</li>
          <li>・判断を間違えたら、全部自分の責任になる気がする</li>
          <li>・休日も、ケースの連絡や判断が頭から離れない</li>
        </ul>
      </div>
      <p>こうした状態は、あなたの性格だけで起きているわけではありません。担当の決め方や人員、相談できる場があるかどうかなど、職場の仕組みとも関係しています。この記事では、ケースの何を一人で抱えているのかを分けて、誰と、どう共有できるかを整理します。</p>
      <p className="text-sm text-stone-600">一人の利用者を、気持ちの上で自分の問題のように背負ってしまう感覚については、<Link to="/articles/helper-carrying-clients" className={LINK}>利用者を背負ってしまう</Link>で扱っています。</p>

      <h2>ケースを一人で抱えるとは、何を抱えている状態か</h2>
      <p>「抱え込み」とひとことで言っても、中身は一つではありません。この記事では、次の4つに分けて考えます。</p>
      <div className="card space-y-3 text-sm">
        {HOLDINGS.map(({ name, ex }) => (
          <div key={name} className="flex gap-3">
            <span className="text-xs font-medium text-[#8FAF9F] flex-shrink-0 w-10 pt-0.5">{name}</span>
            <p className="text-stone-600 leading-relaxed">{ex}</p>
          </div>
        ))}
      </div>
      <p>4つ全部を一人で持っている人もいれば、どれか一つだけが重い人もいます。まず、自分がどれをいちばん重く感じているかを見てみてください。</p>

      <h2>一人で抱えなくてよいものを整理する</h2>
      <p className="text-xs text-stone-500">【整理の例】</p>
      <p>次は整理の例です。何を誰が担うかは、職種、事業所、法令や契約によって違います。自分の職場の決まりに置き換えて使ってください。</p>
      {SORTING.map(({ name, self, share, check }) => (
        <div key={name} className="card text-sm">
          <p className="font-medium text-stone-700 mb-2">{name}</p>
          <ul className="space-y-1 text-stone-600 leading-[1.8]">
            <li><span className="text-xs text-stone-500">自分が担うこと：</span>{self}</li>
            <li><span className="text-xs text-stone-500">チーム・上司と共有すること：</span>{share}</li>
            <li><span className="text-xs text-stone-500">確認したいこと：</span>{check}</li>
          </ul>
        </div>
      ))}
      <p>利用者の生活全体に関わることには、他部署や他機関、制度（医療、行政、ほかの福祉サービスなど）と分けて担うものもあります。どこにつなぐかも、一人で決めずにチームで確認してかまいません。「確認したいこと」がはっきりしないときは、それ自体が上司に相談してよいことです。</p>

      <h2>守秘義務と情報共有</h2>
      <p className="text-xs text-stone-500">【法令で確認できたことと、一般的な考え方】</p>
      <p>守秘義務は、「誰にも相談してはいけない」という意味ではありません。ただし、「職場の中なら何でも自由に話してよい」という意味でもありません。</p>
      <p>たとえば公認心理師法は、正当な理由なく業務で知った人の秘密を漏らしてはならないと定める一方で（第41条）、保健医療、福祉、教育などの関係者と連携を保たなければならないとも定めています（第42条第1項）。秘密を守ることと、支援のために連携することは、どちらも求められています。</p>
      <p>また、介護支援専門員の運営基準では、サービス担当者会議などで利用者の個人情報を使う場合、あらかじめ文書で利用者の同意を得ておくことが定められています（指定居宅介護支援等の事業の人員及び運営に関する基準の第23条第3項）。</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">共有する前に確かめたいこと</p>
        <ul className="text-sm text-stone-600 space-y-1.5 leading-[1.9]">
          <li>・自分の職種・事業所に適用される法令や規定（職種によって違います）</li>
          <li>・利用者の同意が必要な場面かどうか</li>
          <li>・何のために、誰と、どこまで共有するのか（目的と範囲）</li>
          <li>・職場の規程や手順（迷うときは上司に確認）</li>
        </ul>
      </div>
      <p className="text-sm text-stone-500">ここで挙げた条文は、確認できた例です。ほかの職種や事業の規定は、それぞれの法令や職場の規程で確かめてください。</p>

      <h2>実際に共有・相談するとき</h2>
      <p className="text-xs text-stone-500">【一般的な例。項目や手続きは、職場のルールに従ってください】</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">上司に相談するとき、整理しておくこと</p>
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・どのケースの、何に困っているか（情報・判断・責任・連絡のどれか）</li>
          <li>・これまでの経過と、自分がしてきたこと</li>
          <li>・自分の見立てと、迷っている点</li>
          <li>・いつまでに、何を決める必要があるか</li>
          <li>・自分の担当件数や、時間外対応の状況</li>
        </ul>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">ケース会議・事例検討で取り上げるとき</p>
        <p className="text-sm text-stone-600 leading-[1.9]">「うまくいっていない報告」ではなく、「一緒に考えたい問い」として出すと話しやすくなります。たとえば「この方針で続けてよいか、意見をください」のように。事例検討では、個人が特定されない形にするなど、職場の手順に従ってください。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">引き継ぎメモに入れたい項目</p>
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・支援の目的と、現在の方針</li>
          <li>・最近の経過と、直近の予定</li>
          <li>・関係者・関係機関と、その連絡先</li>
          <li>・注意したいこと（体調、リスク、本人が大切にしていること）</li>
          <li>・まだ対応していないことと、判断が必要なこと</li>
        </ul>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">全部を完璧に伝えるのは難しいものです。引き継いだあとに質問できる時間をとっておくと、お互いの不安が減ります。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">スーパービジョンを受ける場がないとき</p>
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・職場の中で：上司や経験のある同僚に、定期的に相談する時間をお願いする</li>
          <li>・職場の外で：研修の場や、外部のスーパーバイザーを探す（その場合も、共有できる範囲は確認が必要です）</li>
          <li>・場がないこと自体を、職場の支援体制の課題として上司に伝える</li>
        </ul>
      </div>
      <p>相談すること自体が難しく感じるときは、<Link to="/articles/why-support-workers-cannot-ask-for-help" className={LINK}>支援職がなぜ相談できないのか</Link>で、その背景を扱っています。</p>

      <h2>個人の努力だけでは変えられないこと</h2>
      <p>どれだけ上手に整理しても、一人で抱えるしかない職場の条件があります。</p>
      <ul className="space-y-1.5">
        <li>担当件数が多すぎる</li>
        <li>人員が足りず、代わりがいない</li>
        <li>一人担当制で、ほかの人がケースを知らない</li>
        <li>ケース会議や振り返りの場がない</li>
        <li>相談できる上司がいない、または上司にも余裕がない</li>
      </ul>
      <p>こうした条件は、あなたの相談の仕方で解決するものではありません。件数や時間外対応の回数などを事実として記録し、上司や管理者に伝えることは、仕組みを見直す材料になります。それでも変わらないときは、異動や働き方の見直しも含めて考えてかまいません。自分の時間や体を後回しにしているときは、<Link to="/articles/helper-stop-self-sacrifice" className={LINK}>支援職の自己犠牲をやめたいと感じたとき</Link>も参考にしてください。</p>

      <h2>仕組みを整えても、気持ちが離れないとき</h2>
      <p>分けて、共有しても、ケースのことが心に残ることはあります。休日も利用者のことが頭から離れないときは<Link to="/articles/helper-client-stuck-in-head" className={LINK}>利用者の話が頭から離れない</Link>、「何とかしてあげたいのにできない」が残るときは<Link to="/articles/helper-helplessness" className={LINK}>支援職の無力感・やり残し感</Link>で扱っています。</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、考え方だけで何とかしようとしない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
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

      <h2>まとめ</h2>
      <ul className="space-y-2">
        <li>ケースの抱え込みは、「情報・判断・責任・連絡」に分けると、一人で持たなくていいものが見えてくる</li>
        <li>守秘義務は、相談してはいけないという意味ではない。目的と範囲、同意、職場の規程を確かめて共有する</li>
        <li>担当件数や人員など、個人の努力では変えられない条件もある。事実として伝えてよい</li>
      </ul>
      <p>まずは、今いちばん重いケースについて、「何を」「誰と」分けられそうかを一つだけ考えてみてください。</p>

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：公認心理師法（平成27年法律第68号）第41条・第42条 ／ 指定居宅介護支援等の事業の人員及び運営に関する基準（平成11年厚生省令第38号）第23条
      </p>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「ケースのことを、外で整理したい」方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("抱えているものを、一緒に整理する時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "ケースのことが頭から離れない、職場では話しにくい——そんな状態を、守秘義務に配慮しながら外から整理する時間です。支援職として働く中での消耗を前提にした相談を行っています。",
            "ケースのことは、まず職場の上司や同僚、スーパーバイザーに相談してみてください。眠れない、食べられないなど体調に影響が出ているときは、医療機関に相談してください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100 leading-relaxed">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）をもとに作成した一般向けの解説です。個別の法的判断や、職場の規程の解釈を示すものではありません。
      </div>
    </ArticleLayout>
  )
}

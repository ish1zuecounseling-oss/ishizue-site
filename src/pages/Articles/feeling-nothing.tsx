import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "何も感じないのは病気ですか？",
    a: "それだけで病気かどうかは決まりません。疲れや強いストレスで一時的に起きることもあれば、うつ病などの症状の一つとして現れることもあります。生活に影響が出ている、つらさが強い、続いているといったときは、病名を自分で決めようとせず、医療機関に相談してください。",
  },
  {
    q: "冷たい人間になったのでしょうか？",
    a: "そうとは限りません。感情が動きにくい状態と、他者を大切に思う気持ちは、必ずしも同じではありません。今は感じにくい状態にある、と受け止めるところから始めてかまいません。",
  },
  {
    q: "時間がたてば戻りますか？",
    a: "休息やストレスの軽減とともに、少しずつ戻ってくることもあります。ただし、待っていれば必ず戻るとは限りません。背景にうつ病などがある場合は、治療によって変わることもあります。長引くときや、生活に影響が出ているときは、一人で待ち続けずに相談してください。",
  },
  {
    q: "どこに相談すればいいですか？",
    a: "眠れない、食べられない、仕事や家事が手につかないなど生活に影響が出ているときは、心療内科・精神科、またはかかりつけ医に相談してください。どこに行けばよいか迷うときは、お住まいの地域の精神保健福祉センターに聞く方法もあります。",
  },
];

export default function FeelingNothing() {
  return (
    <ArticleLayout
      title="何も感じない・感情が動かないのはなぜ？｜考えられる背景と、相談の目安"
      description="楽しいはずのことが楽しめない、何をしても心が動かない——そんなとき考えられる背景（疲れ、ストレス、うつ病の症状など）と、相談の目安、今日からできることを公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/feeling-nothing"
      date="2026-05-03"
      tags={["burnout", "compassion", "boundary"]}
      faq={FAQ_ITEMS}
    >
      <p>好きだったドラマを見ても、何も感じない。家族や身近な人の話に、気持ちがついていかない。支援の仕事をしていて、利用者の話に以前ほど心が動かない。</p>
      <p>そんな自分に気づいて、「冷たい人間になったのでは」と不安になる方がいます。けれど、そう決めつける必要はありません。「何も感じない」の背景は一つではなく、疲れやストレスのこともあれば、体調や心の不調のサインのこともあります。</p>
      <p>この記事では、考えられる背景と、相談を考える目安、今日からできることを整理します。自分の状態に近いものがあれば、関連する記事も案内しています。</p>

      <h2>「何も感じない」にもいくつかの形がある</h2>
      <p>同じ「何も感じない」でも、体験の中身は人によって違います。次の例は、当てはまるものを数えるためのものではありません。自分の感じ方を言葉にする手がかりとして読んでください。いくつかが重なっていることもあります。</p>
      <ul className="space-y-3">
        <li><strong>疲れやストレスで、感情が鈍っている感じ。</strong>うれしいことも悲しいことも、薄く遠く感じる。</li>
        <li><strong>楽しいことに、興味や喜びを感じにくい。</strong>以前は楽しめたことが楽しめない。うつ病の症状として現れることもあります（下の「相談を考える目安」も読んでください）。</li>
        <li><strong>現実感が薄い、自分が自分でないように感じる。</strong>感情の鈍さとは別の体験です。次の節で少し詳しく触れます。</li>
        <li><strong>自分の気持ちが何なのか分からない。</strong>→ <Link to="/articles/emotion-unknown" className={LINK}>感情がわからない人の特徴</Link></li>
        <li><strong>心が空っぽで、何をしても満たされない。</strong>→ <Link to="/articles/existential-emptiness" className={LINK}>空虚感とは</Link></li>
        <li><strong>支援職として、利用者の話に心が動かなくなった。</strong>→ <Link to="/articles/helper-emotional-numbness" className={LINK}>利用者の話に何も感じない</Link></li>
      </ul>

      <h2>考えられる背景</h2>
      <h3>■ 疲労・睡眠不足、長く続くストレス</h3>
      <p>疲れがたまっているときや、眠れない日が続いているときは、気持ちの動きも小さくなりがちです。ストレスの多い状態が長く続いたときも同じで、まず体と生活を立て直すことが、気持ちが戻ってくる土台になると筆者は考えています。</p>
      <h3>■ 感情を抑え続ける働き方</h3>
      <p>仕事の中で自分の感情をコントロールし、求められる感情を表すことは「感情労働」と呼ばれます（社会学者ホックシールドが提唱した概念です）。対人援助の仕事では、つらい場面でも落ち着いた表情を保つことが求められます。筆者は臨床の中で、感情を抑える時間が長い人ほど、自分の気持ちに気づきにくくなっていると感じることがあります。詳しくは<Link to="/articles/emotional-labor-what-pillar" className={LINK}>感情労働とは</Link>にまとめています。</p>
      <h3>■ うつ病などに伴う、興味や喜びの低下</h3>
      <p className="text-xs text-stone-500">【公的資料で示されていること】</p>
      <p>厚生労働省の「こころの耳」では、うつ病の主な症状として、憂うつな気分とともに、興味や喜びが失われ、以前は楽しかったことも楽しめなくなることが挙げられています。気分の落ち込みをあまり自覚せず、「何も感じない」「楽しめない」という形で気づく人もいるかもしれません。病名は医師が判断するもので、自分で決める必要はありません。違いや重なりは<Link to="/articles/helper-burnout-vs-depression" className={LINK}>バーンアウトとうつの違い</Link>で整理しています。状態を振り返る材料として<Link to="/articles/helper-depression-check" className={LINK}>うつチェック</Link>もありますが、診断ではありません。</p>
      <h3>■ つらい出来事の後に起きる感覚の変化</h3>
      <p className="text-xs text-stone-500">【医学的な解説で示されていること】</p>
      <p>命の危険を感じるような出来事など、強いストレスの後には、感情が麻痺したように感じたり、周りの人から切り離されたように感じたりすることがあると説明されています（MSDマニュアル）。</p>
      <p>また、自分の体や感情から切り離されているように感じる「離人感」や、周りの世界が夢の中のように現実味なく感じられる「現実感消失」という体験もあります。一時的なものは多くの人が一度は経験するとされ、強い疲労や睡眠不足の後にもみられます。一方で、続いたり繰り返したりして苦痛があるときは、医療機関で相談できる症状です。</p>

      <h2>相談を考える目安</h2>
      <p>次の3つは、当てはまる数で決めるものではありません。一つでも気になれば、相談のきっかけにしてください。</p>
      <ul className="space-y-2">
        <li><strong>日常生活に影響が出ている：</strong>眠れない、食べられない、仕事や家事、身の回りのことが手につかない。</li>
        <li><strong>つらさが強い、続いている：</strong>期間が決まっているわけではありません。つらさが強いときは、日数を待たずに相談してください。</li>
        <li><strong>安全に関わるサインがある：</strong>消えたい、死にたい、自分を傷つけたいと考えることがあるときは、できるだけ早く医療機関や下の電話相談につながってください。今にも自分を傷つけてしまいそうなとき、すでに傷つけてしまったときは、119番（または110番）に連絡し、近くの人にそばにいてもらってください。</li>
      </ul>
      <p>どこに相談すればよいか迷うときは、<Link to="/articles/burnout-which-clinic" className={LINK}>何科に行けばいい？</Link>も参考にしてください。</p>

      <h2>今日からできること</h2>
      <ul className="space-y-2">
        <li><strong>休息と睡眠を優先する：</strong>今夜は早めに横になる、予定を一つ減らす。</li>
        <li><strong>体の感覚に注意を向ける：</strong>温かい飲み物の温度、お風呂のお湯、足の裏が床に触れる感じを、数秒だけ確かめてみる。</li>
        <li><strong>感情を無理に取り戻そうとしない：</strong>「楽しまなければ」と頑張るほど、かえって疲れることがあります。</li>
        <li><strong>自分を責めない：</strong>「今は感じにくい状態にある」と言葉にしてみる。</li>
      </ul>
      <p>感覚を取り戻していく段階的な方法は、<Link to="/articles/recovering-feeling" className={LINK}>感情・感覚を取り戻す方法</Link>にまとめています。</p>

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
        <li>「何も感じない」の背景は一つではない。冷たくなったと決めつけなくてよい</li>
        <li>疲れやストレスのほか、うつ病などの症状のこともある</li>
        <li>生活への影響、つらさの強さ、安全に関わるサインを相談の目安に</li>
        <li>感情を無理に取り戻そうとせず、休息と体の感覚から</li>
      </ul>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「何も感じない」状態を整理したい方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("感じにくくなった背景を、一緒に整理する時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "何が起きているのかを、外から一緒に整理する時間です。生活に影響が出ているときや、消えたい気持ちがあるときは、医療機関への相談を優先してください。",
            "生活に影響が出ているときは、かかりつけ医や心療内科・精神科に相談してみてください。"
          )}
        </p>
        {ACCEPTING_NEW_CLIENTS && (
          <>
            <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
              {ctaText("今の状態を整理してみる" + FREE_FIRST)}
            </a>
            <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし")}</p>
          </>
        )}
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの電話相談・相談先</p>
        <p className="mb-1">命の危険が差し迫っているときは、119番（または110番）に連絡してください。以下の電話相談は、気持ちを聞いてもらう窓口です。</p>
        <ul className="space-y-0.5 leading-relaxed">
          <li>・<strong>よりそいホットライン</strong>：0120-279-338（24時間・無料。IP電話からは050-3655-0279）</li>
          <li>・<strong>#いのちSOS</strong>：0120-061-338（無料。当面9:00〜23:00、受付は22:30まで）</li>
          <li>・<strong>いのちの電話</strong>：0570-783-556（10時〜22時・通話料がかかります）</li>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </ul>
      </div>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">参考文献：厚生労働省 働く人のメンタルヘルス・ポータルサイト「こころの耳」ご存知ですか？うつ病「うつ病の主な症状と原因」 ／ 厚生労働省「こころの耳」うつ病に関してまとめたページ ／ MSDマニュアル家庭版「離人感・現実感消失症」（David Spiegel, 2025年7月更新） ／ MSDマニュアル家庭版「心的外傷後ストレス症（PTSD）」（John W. Barnhill, 2025年11月更新） ／ 厚生労働省「まもろうよ こころ」電話相談窓口（2026年12月確認） ／ 特定非営利活動法人自殺対策支援センターライフリンク「#いのちSOS」<a href="https://www.lifelink.or.jp/inochisos/" target="_blank" rel="noopener noreferrer" className="underline">https://www.lifelink.or.jp/inochisos/</a>（2026年12月確認） ／ 特定非営利活動法人自殺対策支援センターライフリンク「2026/12/01　【重要】電話相談・メール相談を再開しました」<a href="https://lifelink.or.jp/4424" target="_blank" rel="noopener noreferrer" className="underline">https://lifelink.or.jp/4424</a>（2026年12月1日） ／ 名古屋市 自殺対策サイト掲載資料（自殺のリスクが高い人への対応。監修：岩手医科大学神経精神科学講座 大塚耕太郎）<a href="https://www.inochi-akari.city.nagoya.jp/pdf/high-risk-response.pdf" target="_blank" rel="noopener noreferrer" className="underline">https://www.inochi-akari.city.nagoya.jp/pdf/high-risk-response.pdf</a></p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）をもとに作成した一般向けの解説です。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

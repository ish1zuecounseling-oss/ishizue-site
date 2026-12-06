import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "バーンアウトとうつの違いは何ですか？",
    a: "WHOはバーンアウトを仕事の文脈に特有の症候群とし、医学的な病気としては分類していません。うつ病は医師が診断する病気で、影響は仕事に限りません。ただし症状は重なりやすく、区別のしかたは研究者の間でも議論があります。自分でどちらかを決める必要はありません。",
  },
  {
    q: "休むと楽になるなら、バーンアウトですか？",
    a: "そうとは限りません。休んで楽になるかどうかだけでは見分けられません。休んでも戻らない状態が続くときや、つらさが強いときは、どちらかにかかわらず相談してください。",
  },
  {
    q: "バーンアウトを放っておくと、うつ病になりますか？",
    a: "必ずそうなるとはいえません。バーンアウトがその後の抑うつ症状と関連していたという報告はありますが、一つの職業を対象にした調査です。「まだバーンアウトだから」と様子を見続けず、つらさが続くときは早めに相談してください。",
  },
  {
    q: "カウンセリングと医療機関、どちらに相談すればいいですか？",
    a: "眠れない、食べられない、生活に支障が出ている、消えたい・死にたいと思うことがあるときは、まず医療機関に相談してください。気持ちや働き方の整理にはカウンセリングも選択肢で、医療と並行して利用できます。",
  },
];

export default function HelperBurnoutVsDepression() {
  return (
    <ArticleLayout
      title="バーンアウトとうつの違い｜「どっちか分からない」ときの目安と相談先"
      description="バーンアウトとうつの違いと重なりを、WHOの説明と研究をもとに整理します。自分でどちらか見分けられなくても使える相談の目安、職場に相談できること、相談先をまとめました。自己診断のための記事ではありません。"
      url="https://www.ishizue-counseling.jp/articles/helper-burnout-vs-depression"
      date="2026-03-29"
      tags={["burnout", "compassion"]}
      faq={FAQ_ITEMS}
    >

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

      <p>「バーンアウトなのか、うつなのか」。支援職の方からよく聞く迷いです。</p>
      <div className="card space-y-2">
        <p>「最近ずっと疲れていて、これはバーンアウトなのか、うつなのか、自分でもわからない」</p>
        <p>「職場を離れれば楽になるのか、それとも何をしても回復しない感じがある」</p>
        <p>「同僚がどんどん元気をなくしていて、どう理解すればいいのか」</p>
      </div>
      <p>どちらなのかを自分で見分けるのは、簡単ではありません。そして、見分けられないまま相談してかまいません。この記事では、違いと重なりを整理したうえで、切り分けられなくても使える相談の目安と相談先をまとめます。</p>
      <p className="text-sm text-stone-600 leading-relaxed">バーンアウトの全体像は<Link to="/articles/burnout-syndrome-complete" className={LINK}>燃え尽き症候群とは（完全ガイド）</Link>にまとめています。</p>

      <h2>それぞれ何を指す言葉か</h2>
      <h3>■ バーンアウト（燃え尽き症候群）</h3>
      <p>WHO（世界保健機関）は国際疾病分類（ICD-11）の中で、バーンアウトを「職場の慢性的なストレスがうまく管理されなかった結果として生じる症候群」と説明しています。特徴として挙げられているのは、次の3つです。</p>
      <ul className="space-y-2">
        <li>エネルギーが尽きた感じ、消耗感</li>
        <li>仕事との心の距離が広がる、仕事に否定的・冷笑的になる</li>
        <li>仕事をこなせているという感覚（職業上の効力感）が下がる</li>
      </ul>
      <p>WHOは、バーンアウトを医学的な病気としては分類しておらず、仕事の文脈に限って使う言葉だとしています。</p>
      <h3>■ うつ病・抑うつ状態・「うつ」</h3>
      <p>「うつ病」は、医師が診断する病気の名前です。厚生労働省の「こころの耳」では、生活上の著しい苦痛や機能障害を引き起こす精神疾患と説明され、抑うつ気分、興味や関心の欠如、食欲低下、不眠などの症状が挙げられています。</p>
      <p>「抑うつ状態」は、気分の落ち込みなどが続いている状態を表す言葉で、それだけで病名を示すものではありません。日常の「うつ」は、どちらの意味でも使われます。病名は医師が判断するもので、自分で当てはめて決めるものではありません。</p>

      <h2>違いとして挙げられる点と重なる点</h2>
      <p className="text-xs text-stone-500">【研究で示されていること】</p>
      <p>違いとしてよく挙げられるのは範囲です。WHOの説明では、バーンアウトは仕事の文脈に限った概念で、うつ病は生活全体に関わります。</p>
      <p>一方で、両者は重なりも大きいことが報告されています。69の研究をまとめた分析（Koutsimaniら, 2019）では、バーンアウトと抑うつの間に中程度の相関が見られ、著者らは、両者は重なるが同じ概念ではないと結論づけています。ただし分析した研究の約9割は一時点の調査で、どちらが原因かまでは分かりません。</p>
      <p>両者の区別ははっきりしないと、意見論文の中で主張する研究者もいます（Bianchiら, 2015）。</p>
      <p>フィンランドの歯科医師を7年間追った調査（Hakanen & Schaufeli, 2012）では、バーンアウトがその後の抑うつ症状と関連していたと報告されています。ただし一つの職業の調査で、ほかの職業や一人ひとりにそのまま当てはまるとは限りません。</p>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>研究者の間でも境界の引き方に議論があるのですから、自分で線を引けないのは当然です。大切なのは、どちらかを決めることより、今相談が必要かどうかだと筆者は考えています。</p>

      <h2>「どっちか」より大切な3つの目安</h2>
      <p>次の3つは、当てはまる数を数えるチェックではありません。一つでも気になれば、相談のきっかけにしてください。</p>
      <h3>■ 1. 生活全体に影響が出ているか</h3>
      <p>眠れない、食べられない、好きだったことが楽しめない、身の回りのことができない。仕事の外にも影響が出ているときは、相談してほしいサインです。早い段階のサインは<Link to="/articles/burnout-early-signs" className={LINK}>燃え尽き症候群の初期症状・前兆</Link>にもまとめています。</p>
      <h3>■ 2. どのくらい続いているか、どのくらいつらいか</h3>
      <p>何週間も続いている、だんだん重くなっている、休んでも戻らない（<Link to="/articles/burnout-not-recovering" className={LINK}>休んでも治らないとき</Link>）。よく聞く「2週間」を待つ必要はありません。つらさが強いときは、期間にかかわらず相談してください。</p>
      <h3>■ 3. 安全に関わるサインがあるか</h3>
      <p>消えたい、死にたい、自分を傷つけたいと考えることがあるときは、バーンアウトかうつかに関係なく、できるだけ早く医療機関や下の電話相談につながってください。今にも自分を傷つけてしまいそうなとき、すでに傷つけてしまったときは、119番（または110番）に連絡し、近くの人にそばにいてもらってください。</p>
      <p className="text-sm text-stone-600 leading-relaxed">状態を振り返る材料として、<Link to="/articles/helper-depression-check" className={LINK}>うつチェック</Link>や<Link to="/articles/helper-burnout-check" className={LINK}>燃え尽きチェック</Link>もあります。どちらも診断ではありません。</p>

      <h2>職場で起きていることにも目を向ける</h2>
      <p>消耗は、個人の弱さだけで起きるものではありません。次のような点も見直したいところです。</p>
      <ul className="space-y-2">
        <li>業務量や担当件数</li>
        <li>人員の配置や休憩</li>
        <li>仕事の進め方を決める裁量</li>
        <li>上司や同僚の支え</li>
        <li>感情的な負担の大きいケースや困難事例を、一人で抱えない体制</li>
      </ul>
      <p>職場に相談できることとしては、業務量や担当の調整、休暇や休職（就業規則によります）、産業医や産業保健スタッフへの相談（いる職場の場合）があります。希望どおりになるとは限りませんが、相談は遠慮しなくてよいものです。休職後のことは<Link to="/articles/burnout-back-to-work" className={LINK}>燃え尽き症候群からの復職</Link>に、利用者の苦しみに触れ続けることでの消耗は<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労の総合解説</Link>にまとめています。</p>

      <h2>どこに相談すればよいか</h2>
      <ul className="space-y-2">
        <li><strong>医療機関</strong>：精神科・心療内科、またはかかりつけ医。バーンアウトでも、眠れない、体調が崩れているときは受診を考えてください。</li>
        <li><strong>職場</strong>：上司、産業医・産業保健スタッフ。</li>
        <li><strong>公的な窓口</strong>：お住まいの地域の精神保健福祉センターや保健所。</li>
        <li><strong>カウンセリング</strong>：気持ちや働き方の整理に。医療との併用もできます。</li>
      </ul>
      <p>「こころの耳」では、うつ病の治療は休養・薬物療法・精神療法を組み合わせると説明されています。医療か休養か、どちらか一方ではありません。何科に行けばよいか迷うときは<Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき？</Link>を参考にしてください。</p>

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
        <li>バーンアウトとうつ病は別の概念だが、重なりは大きい</li>
        <li>どちらかを自分で決める必要はない</li>
        <li>生活全体への影響、続き方とつらさ、安全に関わるサインを相談の目安に</li>
        <li>職場の業務量や体制も見直してよい</li>
      </ul>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「自分の状態を整理したい」方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("一人で抱え続けるより、外から整理する場を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "バーンアウトかうつかを、一人で見分ける必要はありません。今の状態と働き方を、一緒に整理する時間です。強い落ち込みや、消えたい気持ちがあるときは、医療機関への相談を優先してください。",
            "まずは職場の上司や産業医、かかりつけ医に相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし")}</p>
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

      <ArticleFooterLinks type="burnout" exclude={["/articles/helper-burnout-vs-depression"]} />

      <p className="text-xs text-stone-500 leading-relaxed mt-6">参考文献：World Health Organization (2019). Burn-out an "occupational phenomenon": International Classification of Diseases. ／ Koutsimani, P., Montgomery, A., & Georganta, K. (2019). The relationship between burnout, depression, and anxiety: A systematic review and meta-analysis. Frontiers in Psychology, 10, 284. ／ Bianchi, R., Schonfeld, I. S., & Laurent, E. (2015). Is it time to consider the "burnout syndrome" a distinct illness? [Perspective]. Frontiers in Public Health, 3, 158. ／ Hakanen, J. J., & Schaufeli, W. B. (2012). Do burnout and work engagement predict depressive symptoms and life satisfaction? A three-wave seven-year prospective study. Journal of Affective Disorders, 141(2-3), 415-424. ／ 厚生労働省 働く人のメンタルヘルス・ポータルサイト「こころの耳」うつ病に関してまとめたページ ／ 厚生労働省「まもろうよ こころ」電話相談窓口（2026年12月確認）</p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        この記事は、こころの相談室 いしずえ(公認心理師・松本 龍児)が執筆しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

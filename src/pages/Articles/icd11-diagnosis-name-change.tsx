import PausedSwap from "../../components/PausedSwap"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "2027年1月になったら、今の診断名は自動的に変わるのですか？",
    a: "2027年1月に施行が予定されているのは、国の統計に使う分類（疾病、傷害及び死因の統計分類）のICD-11への切り替えです。診察で使われる病名や、手帳・年金・労災など各制度での扱いがいつ、どう変わるかは、制度ごとに検討・周知が進められている段階です。気になるときは、主治医や各制度の窓口に確かめてください。",
  },
  {
    q: "病名が変わると、病気の中身や治療も変わるのですか？",
    a: "名前が変わっただけで、その人の状態や、それまでの治療が変わるわけではありません。ただし、適応反応症のように診断の要件そのものが見直されたものや、複雑性心的外傷後ストレス症のように新しく加わったものもあります。自分の診断について疑問があるときは、主治医に、その診断の意味や生活への影響を聞いてみてください。",
  },
  {
    q: "燃え尽き症候群は、ICD-11で病気として認められたのですか？",
    a: "いいえ。WHOは、燃え尽き症候群をICD-11に載せましたが、病気（医学的な状態）としてではなく、「職業上の現象」として、健康状態に影響する要因の章に分類しています。仕事の慢性的なストレスがうまく対処されていないことから生じるもの、と説明されています。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function Icd11DiagnosisNameChange() {
  return (
    <ArticleLayout
      title="「障害」が「症」に。ICD-11で精神科の病名はどう変わる？｜支援職と当事者が知っておきたいこと"
      description="2027年1月から、国の統計に使う病気の分類がICD-11に切り替わる予定です。パニック障害はパニック症に、適応障害は適応反応症に。何が変わり、何が変わらないのか、支援の現場で気をつけたいことを公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/icd11-diagnosis-name-change"
      date="2026-11-30"
      tags={["self-function"]}
      faq={FAQ_ITEMS}
    >
      <p>
        「パニック障害が、パニック症になるらしい」{""}
        「適応障害は、適応反応症という名前になる」{""}
        支援者のあいだでも、診断を受けている当事者のあいだでも、こうした話題を耳にするようになりました。
      </p>
      <p>
        きっかけは、WHO（世界保健機関）がつくる病気の分類が、<strong>ICD-10からICD-11へ</strong>新しくなることです。{""}
        日本では、ICD-11に合わせた国の統計の分類が2026年1月に告示され、<strong>2027年1月1日から施行される予定</strong>です。
      </p>
      <p>
        この記事では、何が変わり、何が変わらないのかを整理します。{""}
        そのうえで、支援の現場や、診断を受けている本人が気をつけたいことを考えます。
      </p>

      <h2>ICDとは何か</h2>
      <p>
        ICD（国際疾病分類）は、WHOがつくる、病気やけがの世界共通の分類です。{""}
        死亡の原因や病気の数を国どうしで比べられるように、病気に番号と名前をつけて整理しています。{""}
        日本でも、国の統計や医療の記録などに使われています。
      </p>
      <p>
        精神科の診断には、アメリカ精神医学会の<strong>DSM</strong>という基準も広く使われています。{""}
        DSMの日本語版では、第5版（2014年）以降、「自閉スペクトラム症」のような「症」を使った名前が使われてきたため、
        医療の現場では、新しい名前を先に耳にしていた方もいるかもしれません。
      </p>

      <h2>いつ、何が変わるのか</h2>
      <div className="card my-4">
        <p className="text-xs text-stone-500 mb-1">ポイント</p>
        <p className="text-sm text-stone-700 leading-[1.9]">
          2027年1月に予定されているのは、<strong>国の統計に使う分類</strong>の切り替えです。{""}
          診察で書かれる病名や、精神障害者保健福祉手帳・障害年金・労災などの各制度での扱いは、
          それぞれの制度で検討や周知が進められている段階です。{""}
          たとえば労災では、精神障害の認定基準の対象となる病名を整理する検討会が、2026年1月から開かれています。
        </p>
      </div>
      <p>
        つまり、2027年1月を境に、すべての書類の病名が一斉に書き換わるわけではありません。{""}
        しばらくのあいだは、<strong>古い名前と新しい名前が混ざって使われる時期</strong>が続くと考えておくと、混乱が少なくなります。
      </p>

      <h2>主な病名の変化</h2>
      <p>
        厚生労働省の検討会の資料などから、支援の現場でよく出会う病名を抜き出しました。{""}
        ICD-10とICD-11は1対1で対応しないものもあるので、目安として見てください。
      </p>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-stone-300 text-left">
              <th className="py-2 pr-3 font-medium text-stone-700">これまで（ICD-10）</th>
              <th className="py-2 font-medium text-stone-700">ICD-11</th>
            </tr>
          </thead>
          <tbody className="text-stone-600">
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">うつ病エピソード／反復性うつ病性障害</td><td className="py-2">単一エピソードうつ病／反復性うつ病</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">双極性感情障害</td><td className="py-2">双極症Ⅰ型／双極症Ⅱ型 など</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">適応障害</td><td className="py-2">適応反応症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">心的外傷後ストレス障害（PTSD）</td><td className="py-2">心的外傷後ストレス症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">（なし）</td><td className="py-2">複雑性心的外傷後ストレス症（新設）</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">パニック障害</td><td className="py-2">パニック症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">社会恐怖（社交不安障害）</td><td className="py-2">社交不安症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">強迫性障害</td><td className="py-2">強迫症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">摂食障害（神経性無食欲症 など）</td><td className="py-2">神経性やせ症、神経性過食症 など</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">身体表現性障害</td><td className="py-2">身体的苦痛症 など</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">自閉症、アスペルガー症候群</td><td className="py-2">自閉スペクトラム症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">多動性障害</td><td className="py-2">注意欠如多動症</td></tr>
            <tr className="border-b border-stone-100"><td className="py-2 pr-3">知的障害（精神遅滞）</td><td className="py-2">知的発達症</td></tr>
            <tr><td className="py-2 pr-3">統合失調症</td><td className="py-2">統合失調症（下位の型の分類はなくなる）</td></tr>
          </tbody>
        </table>
      </div>

      <h2>なぜ「障害」から「症」なのか</h2>
      <p>
        英語の disorder は、これまで「障害」と訳されることが多くありました。{""}
        ICD-11の和訳では、これを原則として<strong>「症」</strong>と訳しています。{""}
        厚生労働省の検討会では、「障害」という言葉が、身体の障害と誤解されやすいことなどが理由として説明されています。
      </p>
      <p>
        「障害」という言葉に、変わらない・治らないという印象を持つ人は少なくありません。{""}
        名前の変更が、本人の受け止め方や、周りの見方に与える影響を和らげるかどうかは、これから見ていくことになります。
      </p>

      <h2>名前だけでなく、中身が変わったものもある</h2>
      <ul className="list-disc pl-5 space-y-1 my-3 text-sm leading-[1.9]">
        <li><strong>適応反応症</strong>：名前だけでなく、診断の中心となる要件が見直されました。検討会でも、その影響が論点に挙がっています。</li>
        <li><strong>複雑性心的外傷後ストレス症</strong>：長く続く、逃れにくい心的外傷のあとに起こる状態として、新しく加わりました。</li>
        <li><strong>新しく加わったもの</strong>：遷延性悲嘆症、ゲーム行動症、ためこみ症など。</li>
        <li><strong>精神の章から移ったもの</strong>：不眠症などの睡眠の問題は、独立した「睡眠・覚醒障害」の章へ。性別不合は「性の健康に関連する状態」の章へ移り、精神疾患の章からは外れました。急性ストレス反応は、病気ではなく健康状態に影響する要因の章へ移りました。</li>
      </ul>
      <p>
        支援職にとって身近な<strong>燃え尽き症候群（バーンアウト）</strong>も、ICD-11に載りました。{""}
        ただしWHOは、これを病気ではなく<strong>「職業上の現象」</strong>として分類しています。{""}
        仕事の慢性的なストレスが、うまく対処されていないことから生じるもの、という位置づけです。{""}
        くわしくは、<Link to="/articles/burnout-syndrome-complete" className={LINK}>バーンアウトの記事</Link>で整理しています。
      </p>

      <h2>支援の現場で気をつけたいこと</h2>
      <div className="space-y-3 my-4">
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">名前が変わっても、その人は変わらない</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            「パニック症」と書かれた書類と、「パニック障害」と書かれた以前の書類が並ぶことがあります。{""}
            別の病気になったわけではありません。本人が戸惑っていたら、まずそのことを伝えられると安心につながります。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">制度の手続きは、窓口で確かめる</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            手帳・障害年金・労災・各種の受給者証などで、病名の書き方や扱いがどうなるかは、制度ごとに異なり、検討中のものもあります。{""}
            推測で答えず、主治医や各制度の窓口に確かめることをすすめてください。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">診断名の説明は、主治医に</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            「自分の診断も変わるのか」という質問には、支援者が判断して答えず、主治医に聞いてみるよう伝えるのが安全です。{""}
            診断は、病名の対応表ではなく、症状や経過をふまえて医師が行うものです。
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-stone-800 mb-1">記録や資料の言葉は、少しずつそろえる</p>
          <p className="text-sm text-stone-600 leading-[1.85]">
            支援記録や事業所の資料に、古い名前が残っていても、すぐに誤りになるわけではありません。{""}
            新しい名前を使う場合は、しばらく「パニック症（パニック障害）」のように併記すると、関係者のあいだの混乱を防げます。
          </p>
        </div>
      </div>

      <h2>まとめ</h2>
      <ul className="list-disc pl-5 space-y-1 my-3 text-sm leading-[1.9]">
        <li>ICD-11に合わせた国の統計の分類は、2027年1月1日の施行が予定されている。</li>
        <li>精神科の病名の多くは、「障害」から「症」へ言い換えられる（パニック症、適応反応症など）。</li>
        <li>複雑性心的外傷後ストレス症の新設など、中身が変わったものもある。燃え尽き症候群は病気ではなく「職業上の現象」。</li>
        <li>各制度での扱いは制度ごとに進んでいる。名前が変わっても、その人の状態が変わるわけではない。</li>
      </ul>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <PausedSwap dark>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          制度や名前が変わる時期に、支援者がかかえる負担も
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          説明や手続きの対応が増える時期は、支援者の側も疲れがたまりやすくなります。{""}
          支援職の消耗の視点から、一緒に整理します。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし")}</p>
      </div>

      <ArticleFooterLinks type="concept" exclude={["/articles/icd11-diagnosis-name-change"]} />

      <p className="text-xs text-stone-400 mt-4 leading-relaxed break-words">
        参考文献：厚生労働省「ICD-11の適用に伴う精神障害の認定基準の対象疾病名に関する検討会」第1回（2026年1月29日）議事録・資料2「精神障害の労災補償の現状と論点（案）について」・神庭重信「ICD-11の『精神、行動又は神経発達の疾患』についての理解を深めるために」 https://www.mhlw.go.jp/stf/newpage_72403.html ／
        厚生労働省 令和6年度障害者総合福祉推進事業「ICD-11への改定を踏まえた発達障害者支援のあり方に関する調査 報告書」（2025年3月） https://www.mhlw.go.jp/content/12200000/001514702.pdf ／
        新潟大学医学部 精神医学教室「精神科の病名も変わる？日本で始まるICD-11を知っておきましょう」（2026年10月8日） https://www.med.niigata-u.ac.jp/psy/blog/2026-10-08-icd11-mental-health-japan.html ／
        World Health Organization (2019). Burn-out an "occupational phenomenon": International Classification of Diseases. https://www.who.int/news-room/detail/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases
        <br />
        ※病名の対応は、上記の公表資料にもとづく目安です。ICD-10とICD-11は1対1で対応しないものがあり、和訳の表記は今後変わる可能性があります。{""}
        本記事は医学的な診断や、各制度の手続きの判断に代わるものではありません。
      </p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）と、上記の公表資料をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

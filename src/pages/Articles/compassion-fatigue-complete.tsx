import ArticleLayout from "../../components/ArticleLayout"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "共感疲労は病気ですか？",
    a: "共感疲労は、DSM-5やICD-11の正式な診断名ではありません。状態が重い場合は、医療機関で適応障害やうつ病などと診断されることがあります。診断名がつかないからといって、気のせいということではありません。",
  },
  {
    q: "共感疲労になるのは甘えですか？",
    a: "甘えではありません。人の苦しみに関わり続ける仕事の構造の中で起きうる消耗で、意志や根性の問題ではありません。",
  },
  {
    q: "共感疲労とバーンアウトの違いは何ですか？",
    a: "バーンアウトは、長く続く仕事の負荷で気力が尽きていく状態です。共感疲労は、他者の苦しみに関わることによる消耗に重きを置いた言葉で、バーンアウトを共感疲労の一つの面として扱う使い方もあります。実際には重なって起きることが多く、はっきり分けられないこともあります。",
  },
  {
    q: "共感疲労と二次受傷は同じですか？",
    a: "ほぼ同じ意味で使われることもあれば、二次受傷（二次的外傷性ストレス）を共感疲労の一つの面とする使い方もあります。研究者によって使い方が違います。",
  },
  {
    q: "共感疲労は自然に治りますか？",
    a: "休息や環境の調整で軽くなることもあります。ただ、負担の大きい状況が変わらないままだと、休んでも戻りにくく感じることがあります。一人で抱え込まず、職場や専門家への相談も選択肢にしてください。",
  },
]

export default function CompassionFatiguePillar() {
  return (
    <ArticleLayout
      title="共感疲労とは｜症状・原因・診断・治し方を公認心理師が解説【支援職15年の臨床経験】"
      description="共感疲労（Compassion Fatigue）とは、他者の苦しみに継続的に共感することで生じる心理的・身体的消耗です。症状・原因・バーンアウトとの違い・診断・治し方・何科に相談すべきかまで、公認心理師が支援職向けに総合解説します。"
      url="https://www.ishizue-counseling.jp/articles/compassion-fatigue-complete"
      date="2026-04-29"
      tags={["compassion", "burnout", "boundary"]}
      faq={FAQ_ITEMS}
    >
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

      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「共感疲労という言葉は聞いたことがあるが、自分がそうなのかわからない」——そんな方のために、全体像を整理します。
      </p>

      <p>共感疲労は、「向いていない」から起きるのではありません。真剣に関わろうとする人にも起きうる消耗で、意志の弱さや性格の問題ではありません。</p>

      <div className="card">
        <p className="text-xs font-medium text-[#8FAF9F] mb-2">この記事でわかること</p>
        <ul className="text-sm text-stone-600 space-y-1.5">
          <li>・共感疲労という言葉の使われ方と、出やすいサイン</li>
          <li>・仕事の構造から起きる理由</li>
          <li>・二次受傷・代理受傷・バーンアウトとの違いと重なり</li>
          <li>・自分でできること、職場に求めてよいこと、相談先</li>
        </ul>
      </div>

      <h2 id="what">共感疲労とは——使われ方は一つではない</h2>
      <p className="text-xs text-stone-500">【専門的な説明】</p>
      <p>共感疲労（compassion fatigue）は、人を支える仕事の中で、相手の苦しみに関わり続けることで生じる消耗を表す言葉です。看護領域でも、1992年に共感疲労を扱った文献が発表されています（Joinson, 1992）。心理学者のフィグリー（Figley, 1995）は、トラウマを抱えた人を支える人の問題として広く論じました。</p>
      <p>ただ、この言葉の使い方は、研究者によって違います。</p>
      <div className="card">
        <ul className="space-y-2 text-sm text-stone-600 leading-[1.9]">
          <li>・<strong className="text-stone-700">二次的外傷性ストレスに近い意味で使う</strong>：相手のトラウマ体験に関わることで、支援者自身にトラウマに似た反応が出ること。</li>
          <li>・<strong className="text-stone-700">バーンアウトと二次的外傷性ストレスの両面からとらえる</strong>：支援者の仕事の生活の質を測る尺度 ProQOL では、共感疲労を、バーンアウトと二次的外傷性ストレスの2つからなるものとしています（Stamm, 2010）。</li>
        </ul>
      </div>
      <p>この記事では、どちらかを正解と決めず、<strong>他者の苦しみに継続的に関わる仕事の中で生じる、心と体の消耗</strong>を広く「共感疲労」と呼びます。正式な診断名ではありません。</p>

      <h2 id="symptoms">こんなサインが出ることがある</h2>
      <p>次のようなサインが出ることがあります。いくつ当てはまるかで判定するものではありません。</p>
      <div className="card space-y-4">
        <div>
          <p className="text-xs font-medium text-[#8FAF9F] mb-1">気持ち・考え</p>
          <ul className="text-sm text-stone-600 space-y-1">
            <li>・仕事の後も、利用者のことが頭から離れない</li>
            <li>・以前感じていたやりがいや喜びが薄れた</li>
            <li>・感情が動きにくい、または些細なことで崩れやすい</li>
            <li>・「自分のせいだ」という考えが止まらない</li>
          </ul>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="text-xs font-medium text-[#8FAF9F] mb-1">体・行動</p>
          <ul className="text-sm text-stone-600 space-y-1">
            <li>・休んでも疲れが抜けない</li>
            <li>・眠りにくい、頭痛や胃腸の不調が続く</li>
            <li>・特定のケースや話題を避けたくなる</li>
          </ul>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="text-xs font-medium text-[#8FAF9F] mb-1">ものの見方</p>
          <ul className="text-sm text-stone-600 space-y-1">
            <li>・人を信じることが難しくなった</li>
            <li>・世界の見え方が、以前と変わった</li>
          </ul>
        </div>
      </div>
      <p className="text-sm text-stone-600">今の状態をもう少し詳しく振り返りたいときは、<Link to="/articles/helper-empathy-check" className={LINK}>共感疲労チェック</Link>が使えます。チェックは診断ではなく、自分の状態を整理するための目安です。</p>

      <h2 id="causes">性格ではなく、仕事の構造から起きる</h2>
      <p className="text-xs text-stone-500">【筆者の整理と、研究で挙げられていること】</p>
      <p>共感疲労は、共感力が高すぎる人だけに起きるものではありません。筆者は、次のような仕事の構造が重なるところで起きやすいと考えています。</p>
      {[
        { title: "① 感情を抑えることが求められる", desc: "怒りや悲しみを抑えて、落ち着いた対応を続ける（感情労働）。" },
        { title: "② 他者の苦しみに継続的に触れる", desc: "死や喪失、虐待、生活の困窮などに、日々触れ続ける。" },
        { title: "③ 弱音を言いにくい", desc: "「助ける側が助けを求めてはいけない」という空気が、消耗のサインに気づくことを遅らせる。" },
        { title: "④ 人手・業務量・支えの不足", desc: "人手不足や業務の多さ、相談できる上司やスーパービジョンの不足。" },
      ].map(({ title, desc }) => (
        <div key={title} className="card">
          <p className="text-sm font-medium text-stone-700 mb-1">{title}</p>
          <p className="text-sm text-stone-600 leading-[1.9]">{desc}</p>
        </div>
      ))}
      <p>医療・救急・地域サービスの職員についての系統的レビューでも、業務の密度、勤務の合間の休息の不足、仕事上の裁量の低さ、管理者からの支援の乏しさなどが、リスク要因として挙げられています（Cocker &amp; Joss, 2016）。</p>
      <p>どんな苦しみに触れるか、どれだけ長く関わるかは、職種によって違います。自分の職種での具体的な場面は、<Link to="/articles/empathy-fatigue-by-job-type" className={LINK}>共感疲労が起こる職種別の特徴</Link>で整理しています。</p>

      <h2 id="difference">二次受傷・代理受傷・バーンアウトとの違いと重なり</h2>
      <p className="text-xs text-stone-500">【専門的な説明】</p>
      <p>これらの言葉は重なり合って使われ、はっきり分けられないことも多くあります。下の表は診断のためではなく、理解のための目安です。</p>
      <div className="card">
        <div className="space-y-4 text-sm">
          {[
            { term: "二次受傷", desc: "二次的外傷性ストレスとも。相手のトラウマ体験に関わることで、つらい場面がよみがえる、避けたくなる、緊張が続くなど、トラウマに似た反応が出ること。" },
            { term: "代理受傷", desc: "相手のトラウマ体験に繰り返し関わる中で、支援者自身の世界の見方や、人への信頼などの考え方が変わっていくことがある、という考え方（McCann & Pearlman, 1990）。" },
            { term: "バーンアウト", desc: "長く続く仕事の負荷で気力が尽き、手応えを感じにくくなる状態。ProQOLでは共感疲労の一つの面とされる。" },
            { term: "感情労働", desc: "仕事として感情を抑えたり整えたりすること。状態の名前ではなく、消耗の背景になりうる働き方。" },
            { term: "うつ病・適応障害", desc: "医療機関で診断される状態。気分や意欲の落ち込みが生活全体に及び、続いているときは、受診を考える目安になる。" },
          ].map(({ term, desc }) => (
            <div key={term} className="flex gap-3">
              <span className="text-xs font-medium text-[#8FAF9F] flex-shrink-0 w-24 pt-0.5">{term}</span>
              <p className="text-stone-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-sm text-stone-600">感情労働については<Link to="/articles/emotional-labor-what-pillar" className={LINK}>感情労働とは</Link>、バーンアウトとの関係は<Link to="/articles/compassion-fatigue-vs-burnout" className={LINK}>共感疲労とバーンアウトの違い</Link>で詳しく扱っています。</p>

      <h2 id="coping">回復のために——自分でできること、職場に求めてよいこと</h2>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>共感疲労からの回復は、本人の努力だけで進めるものではありません。自分の側と職場の側、両方から考えてみてください。</p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">自分でできること</p>
        <ul className="text-sm text-stone-600 space-y-1.5 leading-[1.9]">
          <li>・消耗に気づき、「まだ大丈夫」と打ち消さない</li>
          <li>・話せる相手や、振り返る場を持つ</li>
          <li>・仕事との区切りをつけ、休む時間を確保する</li>
        </ul>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">職場に求めてよいこと</p>
        <ul className="text-sm text-stone-600 space-y-1.5 leading-[1.9]">
          <li>・業務量や担当の調整</li>
          <li>・スーパービジョンや、ケースを振り返る機会</li>
          <li>・負担やつらさを話してよい雰囲気</li>
        </ul>
      </div>
      <p>共感疲労を減らす取り組みも研究されていますが、先のレビューでは、効果を報告した研究はあるものの、根拠はまだ弱いとされています（Cocker &amp; Joss, 2016）。一つの方法で解決しようとしなくてかまいません。具体的な方法は<Link to="/articles/compassion-fatigue-coping" className={LINK}>共感疲労の対処法と回復方法</Link>にまとめています。</p>

      <h2 id="where">どこに相談すればいいか</h2>
      <p>相談先は、症状の強さや生活への影響、ご本人の希望に応じて選べます。日常生活が送れていても、医療機関に相談してかまいません。下は、選ぶときの目安です。</p>
      <div className="card">
        <ul className="text-sm text-stone-700 space-y-2">
          <li>・話して整理したい → <strong>カウンセリング</strong>、または<strong>医療機関</strong></li>
          <li>・眠れない、気分の落ち込みが続く → <strong>心療内科・精神科</strong></li>
          <li>・体の症状がある → <strong>まず内科など</strong></li>
          <li>・休職・診断書が必要 → <strong>精神科／心療内科</strong></li>
          <li>・死にたい気持ちがある → <strong>医療機関を優先</strong></li>
        </ul>
      </div>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 「消えてしまいたい」「いなくなりたい」と感じているときは、心療内科・精神科などの医療機関に相談してください。<br />
        受診できない時間帯や、まず誰かに話したいときは、<HotlineInline id="yorisoi" />に相談できます。<br />
        今にも自分を傷つけてしまいそうなときは、<a href="tel:119" className="em-tel">119番（救急）</a>に連絡してください。
      </p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">心療内科</p>
          <p className="text-stone-600 leading-[1.9]">不眠・頭痛・胃腸の不調など、体の症状を伴う心の不調を扱います。体の症状があるときは、先に内科などで体の病気がないかを確かめてください。診断や薬の処方ができます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">精神科</p>
          <p className="text-stone-600 leading-[1.9]">気分・思考・行動の不調全般を扱います。休職の診断書が必要なときにも相談できます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">カウンセリング</p>
          <p className="text-stone-600 leading-[1.9]">診断や処方は行いません。消耗の背景を言葉にして整理します。「しんどさを話して整理したい」ときに向いています。</p>
        </div>
      </div>
      <p className="text-sm text-stone-600">医療機関とカウンセリングは併用できます。</p>

      <h2 id="faq">よくある質問</h2>
      <div className="space-y-2">
        {FAQ_ITEMS.map((item, i) => (
          <details key={i} className="rounded-xl border border-stone-200 overflow-hidden">
            <summary className="px-4 py-3 text-sm font-medium text-stone-700 cursor-pointer hover:bg-stone-50">{item.q}</summary>
            <div className="px-4 pb-4 pt-2 text-sm text-stone-600 leading-[1.9]">{item.a}</div>
          </details>
        ))}
      </div>

      <h2>まとめ</h2>
      <ul className="space-y-2">
        <li>共感疲労は使われ方が一つではない言葉。この記事では、人の苦しみに関わる仕事で生じる消耗を広く指す</li>
        <li>性格や甘えではなく、仕事の構造と重なって起きる</li>
        <li>回復は、自分でできることと、職場に求めてよいことの両方から考える</li>
      </ul>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「相談していいレベルかわからない」という段階からでも大丈夫です。", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("消耗の構造を一緒に整理したいとき", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "「なぜこんなに疲れているのかわからない」「このまま続けていいのか迷っている」——その状態を言語化することが、回復の入口になります。支援職として働く中での消耗を前提にした相談を行っています。",
            "一人で抱えるのがつらいときは、職場の信頼できる人や医療機関など、今話せる相手に相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>

      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
        <p className="text-xs font-medium text-stone-600 mb-3">共感疲労について、テーマ別に読む</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/helper-empathy-check" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 共感疲労チェック
          </Link>
          <Link to="/articles/compassion-fatigue-coping" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 共感疲労の対処法と回復方法
          </Link>
          <Link to="/articles/compassion-fatigue-vs-burnout" className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-2">
            → 共感疲労とバーンアウトの違い
          </Link>
        </div>
      </div>

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：Cocker, F., &amp; Joss, N.（2016）Compassion fatigue among healthcare, emergency and community service workers: A systematic review. International Journal of Environmental Research and Public Health, 13(6), 618. ／ Figley, C. R.（Ed.）（1995）Compassion fatigue: Coping with secondary traumatic stress disorder in those who treat the traumatized. Brunner/Mazel. ／ Joinson, C.（1992）Coping with compassion fatigue. Nursing, 22(4), 116-121. ／ McCann, I. L., &amp; Pearlman, L. A.（1990）Vicarious traumatization: A framework for understanding the psychological effects of working with victims. Journal of Traumatic Stress, 3(1), 131-149. ／ Stamm, B. H.（2010）The concise ProQOL manual（2nd ed.）. ProQOL.org.
      </p>

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100 leading-relaxed">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

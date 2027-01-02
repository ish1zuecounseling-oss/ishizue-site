import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleBottomCTA from "../../components/ArticleBottomCTA"
import { FREE_FIRST, ACCEPTING_NEW_CLIENTS, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

export default function HelperMscProgram() {
  return (
    <ArticleLayout
      title="MSCとは？セルフ・コンパッションを練習する8週間プログラム｜日本の研究でわかったこと、まだわからないこと"
      description="MSC（マインドフル・セルフ・コンパッション）とは、自分への思いやりを体験的に育てる8週間プログラムです。日本の13人を対象にした研究では、受けたあとに自分への思いやりの点数が上がっていました。受けない人と比べた研究ではないため、わかることとわからないことを分けて説明します。"
      url="https://www.ishizue-counseling.jp/articles/helper-msc-program"
      date="2026-04-19"
      tags={["burnout", "compassion", "boundary"]}
    >

      <p className="text-xs text-stone-500 mb-4">
        ※この記事では、日本人を対象としたオンラインMSC研究（菊地ら, 2025）をもとに、MSCというプログラムの内容と、研究でわかっていることを説明しています。
      </p>

      <div className="mb-8 p-4 rounded-xl" style={{ background: "#f5f0eb", border: "1px solid #e8ddd4" }}>
        <p className="text-[10px] tracking-[0.2em] uppercase font-medium mb-3" style={{ color: "#8FAF9F" }}>この記事でわかること</p>
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>MSC（マインドフル・セルフ・コンパッション）とは何か・8週間の内容</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>日本の研究でわかったことと、まだわからないこと</li>
          <li className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed"><span className="flex-shrink-0 mt-0.5" style={{ color: "#8FAF9F" }}>✓</span>「セルフ・コンパッション 効果ない」と感じるときに、知っておきたいこと</li>
        </ul>
      </div>

      {/* 導入：結論先出し＋検索意図回収 */}
      <p>
        「セルフ・コンパッション（自分への思いやり）が大切だとわかった。
        でも、何も変わらない」——この感覚は珍しくありません。
      </p>
      <p>
        MSCは、セルフ・コンパッションを
        <strong>知識として学ぶだけでなく、瞑想やワークで体験しながら練習する</strong>
        プログラムです。
      </p>
      <p className="text-stone-500 text-sm leading-relaxed mb-4 pl-4 border-l-2 border-stone-200">
        8週間のMSCを受けた13人で、セルフ・コンパッションとマインドフルネスに関する尺度の点数が上がり、6か月後もその変化が維持されていました（菊地ら, 2025）。受けない人と比べた研究ではありません。
      </p>

      <p className="text-sm text-stone-600 mb-8 p-3 rounded-lg" style={{ background: "#f5f0eb" }}>
        まずは今のセルフ・コンパッションの状態を確認したい方は → <Link to="/articles/helper-self-compassion-check" className="underline underline-offset-2 text-stone-700 hover:text-stone-900">8場面チェックはこちら</Link>
      </p>

      {/* H2: MSCとは */}
      <h2 id="what-is-msc">MSCとは何か（Mindful Self-Compassionの概要）</h2>
      <p>
        MSC（Mindful Self-Compassion／マインドフル・セルフ・コンパッション）は、
        クリストファー・ガーマーとクリスティン・ネフが開発した、
        セルフ・コンパッションを育てるための8週間プログラムです（Neff & Germer, 2013）。
      </p>
      <p>
        CFT（コンパッション・フォーカスト・セラピー）が臨床群向けの治療技法であるのに対して、
        MSCは<strong>一般成人・支援職・臨床群いずれも対象とするハイブリッドプログラム</strong>です。
        「治療」というよりも、レジリエンスの構築を目的としています。
      </p>

      <div className="my-4 p-4 rounded-xl bg-stone-50 border border-stone-200">
        <p className="text-xs font-medium text-stone-700 mb-2">MSCの基本情報</p>
        <ul className="space-y-1.5 text-sm text-stone-600">
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>週1回・約3時間 × 8週間（＋半日リトリート）</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>瞑想・ワーク・参加者との体験共有を組み合わせた構造</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>フォーマル・プラクティス（瞑想）とインフォーマル・プラクティス（日常実践）の両輪</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>オンラインでも実施可能（本研究はZoom使用）</li>
        </ul>
      </div>

      {/* H2: なぜ知るだけでは変わらないのか */}
      <h2 id="why-knowledge-isnt-enough">MSCで練習すること</h2>
      <p>
        自分を責める癖は、気づかないうちに出ていることがあります。
        「優しくしよう」と頭でわかっていても、うまくいかないことは珍しくありません。
      </p>
      <p>
        MSCでは、<strong>苦しい場面で、自分に別の言葉をかける練習</strong>をします。
      </p>

      <div className="my-4 p-4 rounded-xl" style={{ background: "#f5f0eb", border: "1px solid #e8ddd4" }}>
        <p className="text-xs font-medium text-stone-700 mb-3">たとえば、こんな練習です</p>
        <div className="space-y-2">
          <div className="p-3 rounded-lg bg-white border border-stone-200">
            <p className="text-[10px] text-stone-400 mb-1">自分を責める言葉</p>
            <p className="text-xs text-stone-600">「また失敗した……自分はどうしてこうなんだ」</p>
          </div>
          <div className="p-3 rounded-lg bg-white border border-stone-200">
            <p className="text-[10px] mb-1" style={{ color: "#8FAF9F" }}>別の言葉</p>
            <p className="text-xs text-stone-600">「今つらいよね。でも、これは誰にでも起きること」</p>
          </div>
        </div>
      </div>

      {/* H2: 8週間の内容 */}
      <h2 id="msc-content">MSC8週間プログラムの内容</h2>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">第1〜2週：基礎を学ぶ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          セルフ・コンパッションの概念とマインドフルネスの実践を学びます。
          「バックドラフト」（自分への優しさに触れたときにかえって苦しくなる反応）についても学び、
          安全に実践するための土台を作ります。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">第3〜4週：内なる声に気づく</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          ラビング・カインドネス（慈愛の瞑想）を実践しながら、
          自己批判ではなく優しさで自分を動機づける方法を探ります。
          「批判する声」と「支える声」の違いを体験します。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">第5〜6週：困難と向き合う</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          困難な感情に対処する3つの戦略——感情に気づく・ラベルを貼る・コンパッションを伴う実践——を学びます。
          支援職に特に関連が深い「恥」についても扱います。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">第7〜8週：関係と人生を広げる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          困難な人間関係にコンパッションをもって向き合う方法、
          味わう・感謝する・自分の良さを認めるという3つの実践を学びます。
        </p>
      </div>

      {/* H2: 研究結果 */}
      <h2 id="research-evidence">日本の研究でわかったこと、まだわからないこと</h2>
      <p>
        菊地ら（2025）は、日本人13名を対象にオンラインでMSC8週プログラムを実施し、
        プログラム前・終了後・6ヶ月後の3時点で、尺度（質問紙）の点数を比べました。受けない人との比較はない研究です。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">8週間の前後で、点数が上がったもの（13人）</p>
        <ul className="text-sm text-stone-600 space-y-1">
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>✓</span>セルフ・コンパッション</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>✓</span>セルフ・コンパッション反応（つらい場面での自分への反応）</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>✓</span>マインドフルネス</li>
        </ul>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">6か月後</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          プログラムが終わって6か月たったあとも、点数の変化は維持されていました。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">まだわからないこと</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          受けない人との比較はないので、点数が上がった理由がプログラムだとは言い切れません。
          人数も少ないため、ほかの人にも同じことが起きるかは、まだ分かりません。
        </p>
      </div>

      {/* H2: ベネフィット */}
      <h2 id="benefits">MSCで目指していること</h2>
      <p>
        どこまで変わるかは、人によって違います。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">自分を責める声に気づく</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          つらい場面で、自分を責める声が出ていることに気づき、
          自分にどう言葉をかけるかを練習します。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">「自分だけ」と感じたときに思い出す</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「自分だけが苦しい・ダメだ」と感じたときに、
          つらさや失敗は誰にでもあることを思い出す練習をします。
        </p>
      </div>

      {/* H2: オンライン */}
      <h2 id="online">オンラインでも受けられるか</h2>
      <p>
        上で紹介した研究は、Zoomを使ったオンラインで行われました。自宅から参加できる形です。
        対面と比べた研究ではないため、どちらがよいかは分かりません。
      </p>

      {/* H2: 始め方 */}
      <h2 id="how-to-start">今すぐできるMSCの始め方</h2>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 今の状態を把握する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          自分のセルフ・コンパッションの傾向を8場面のチェックで確認してみてください。
        </p>
        <p className="text-xs text-stone-500 mt-2">→ <Link to="/articles/helper-self-compassion-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">セルフ・コンパッション反応チェック（8場面）</Link></p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 小さな行動から始める</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「なだめる・いたわる・苦痛を緩和しようとする」の3行動を日常で実践することが、MSCの入口になります。
        </p>
        <p className="text-xs text-stone-500 mt-2">→ <Link to="/articles/self-compassion-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">日常でできる4つのセルフ・コンパッション行動</Link></p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 抵抗感があるなら先に理解する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「自分に優しくすることへの恐れ」が強い場合、まず抵抗感の構造を理解することが安全な実践につながります。
        </p>
        <p className="text-xs text-stone-500 mt-2">→ <Link to="/articles/helper-self-compassion-resistance" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">「自分に優しくする」のが怖い理由</Link></p>
      </div>

      {/* H2: FAQ */}
      <h2 id="faq">よくある質問</h2>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">Q. MSCは一人でもできますか？</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          ワークブック（富田監訳, 2019）を使った個人での実践もできます。
          MSCのプログラムは、ほかの参加者と一緒に体験する形で行われます。
          まずは日常での小さな行動実践から始めることをおすすめします。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">Q. 効果はどれくらいで出ますか？</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          人によって違います。上で紹介した研究では、8週間のプログラムが終わったあとに、尺度の点数が上がっていました。
          受けない人との比較はないため、プログラムの効果だとは言い切れません。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">Q. 向いていない人はいますか？</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          「バックドラフト」——自分への優しさに触れたときにかえって苦しくなる反応——が強い方は、
          専門家のサポートのもとで段階的に進めることが推奨されます。
          通院中で、参加してよいか迷う方は、参加する前に、主治医やプログラムの主催者に確認してください。
        </p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">Q. セルフ・コンパッションと自尊感情は違うのですか？</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          異なります。自尊感情は「自分は価値がある」という評価であり、
          失敗時に低下しやすいという弊害があります。
          セルフ・コンパッションは評価ではなく、困難な状況での「自分への向き合い方」です。
          自尊感情の影響を統制してもセルフ・コンパッションが心理的健康と関連することが示されています。
        </p>
      </div>

      {/* まとめ */}
      <h2 id="summary">まとめ</h2>
      <div className="my-4 p-4 rounded-xl" style={{ background: "#f5f0eb", border: "1px solid #e8ddd4" }}>
        <ul className="space-y-2 text-sm text-stone-700">
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>MSCはセルフ・コンパッションを体験的に育てる8週間プログラム</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>日本の13人の研究では、尺度の点数が上がり、6か月後も維持されていた。受けない人との比較はない</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>オンラインでも受けられる。対面との比較はされていない</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span>今すぐできる入口は「チェック→小さな行動実践→抵抗感の理解」</li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <PausedSwap>
        <p className="text-sm font-medium text-stone-800 mb-3" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          セルフ・コンパッションをもっと深めたい方へ
        </p>
        <ul className="space-y-1.5 mb-4">
          {[
            "プログラムに参加する前に、今の消耗の構造を整理しておきたい",
            "自己批判のパターンが深く、一人では変えられない気がする",
            "バーンアウトの手前で、早めに対処したい",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-stone-500 leading-relaxed">
              <span className="flex-shrink-0 mt-0.5 text-stone-300">・</span>{item}
            </li>
          ))}
        </ul>
        <p className="text-xs text-stone-500 leading-relaxed">
          支援職専門のカウンセリングで、セルフ・コンパッションを育てる土台を一緒に作ることができます。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center mt-3 py-2.5 rounded-xl text-sm font-medium text-white transition-all" style={{ background: "#7EB8A4" }}>
          {ctaText("無料のメール相談から始める")}
        </a>
        <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-sm font-medium text-stone-700 mb-3">セルフ・コンパッションのシリーズ記事</p>
        <div className="flex flex-col gap-2">
          <Link to="/articles/helper-self-compassion-check" className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-2 transition-colors">
            → セルフ・コンパッション反応チェック｜8場面で今の状態を確認する
          </Link>
          <Link to="/articles/self-compassion-complete" className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-2 transition-colors">
            → セルフ・コンパッションとは｜「効いている気がしない」理由と研究
          </Link>
          <Link to="/articles/helper-self-compassion-resistance" className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-2 transition-colors">
            → 「自分に優しくする」のが怖い理由｜コンパッションへの抵抗感の正体
          </Link>
        </div>
      </div>

      <p className="text-xs text-stone-400 mt-4 mb-2 leading-relaxed">
        ※筆者は支援職専門カウンセラーとして300名以上・6,000時間以上の相談対応経験があります。
      </p>

      <p className="text-xs text-stone-400 mt-2 leading-relaxed">
        参考文献：菊地創・大宮宗一郎・小林亜希子・富田拓郎（2025）「オンラインによるマインドフル・セルフ・コンパッション（MSC）8週プログラムの前後比較試験による効果」マインドフルネス研究，9(1), 5-17 ／ Neff, K. D., & Germer, C.（2013）A pilot study and randomized control trial of the mindful self-compassion program. Journal of Clinical Psychology, 69, 28-44
      </p>

      <ArticleBottomCTA
        links={[
          { label: "セルフ・コンパッションチェック（8場面）", path: "/articles/helper-self-compassion-check" },
          { label: "行動として続ける方法を知る",              path: "/articles/self-compassion-complete" },
          { label: "今の消耗度をチェックする（3分）",          path: "/articles/helper-burnout-check" },
        ]}
      />
    </ArticleLayout>
  )
}

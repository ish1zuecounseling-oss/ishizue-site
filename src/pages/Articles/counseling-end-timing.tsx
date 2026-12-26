import type { ReactNode } from "react"
import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaSmall } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "カウンセリングをやめるタイミングはいつが正しいですか？",
    a: "決まった正解はありません。「相談したかったことが落ち着いた」「日常で困ることが減った」「自分で対処できる手応えがある」「話したいことが出てこなくなった」といったことが、終結を考えるきっかけになります。すぐに終えるのではなく、間隔をあけて様子を見る形もあります。",
  },
  {
    q: "カウンセラーに「やめたい」と伝えるのは失礼ですか？",
    a: "失礼ではありません。やめたい・休みたいという気持ちは、カウンセリングで話してよい話題のひとつです。面と向かって言いにくければ、メールや予約の連絡で伝えてもかまいません。",
  },
  {
    q: "カウンセラーと合わないと感じたらどうすればいいですか？",
    a: "合わないと感じるのは、カウンセリングの失敗ではありません。違和感を伝えてみる、別のカウンセラーを探す、いったん終えるといった選択肢があります。伝えることが負担なら、伝えずに別の相談先へ移ってもかまいません。",
  },
  {
    q: "効果を感じないからやめたいです。続けるべきですか？",
    a: "変化はゆっくりで、自分では気づきにくいこともあります。話し合える関係なら、「効果を感じにくい」と伝えて一緒に振り返るのも一つの方法です。一方で、続けても得られるものが見込めないと感じるなら、終結や別の相談先を考えることは正当な選択です。続けることにも、やめることにも、一律の正解はありません。",
  },
  {
    q: "途中でやめると意味がなくなりますか？",
    a: "意味がなくなることはありません。それまでに話して整理できたことや気づいたことは、その後も残ります。「途中でやめた」と考えなくても、「今の段階での区切り」と捉えることができます。必要になれば再開もできます。",
  },
  {
    q: "終結後に再開してもいいですか？",
    a: "もちろんです。状況が変わったとき、新しい課題が出てきたときに再開するのは自然なことです。同じカウンセラーに再開を相談することも、別のカウンセラーに新しく相談することもできます。",
  },
]

const linkCls = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

type Pattern = {
  no: string
  name: string
  scene: string
  signs: string[]
  options: string[]
  note?: ReactNode
}

const PATTERNS: Pattern[] = [
  {
    no: "パターン①",
    name: "困っていたことが落ち着いてきた——終結を考える",
    scene: "半年通って、ずいぶん楽になった。最近は毎回、話すことを探している。",
    signs: [
      "以前は気になっていたことが、あまり気にならなくなった",
      "自分の状態を、自分の言葉で説明できるようになった",
      "つらい場面で「前ならこうなっていた」と振り返れる",
      "日常で困ることが少ない状態が続いている",
    ],
    options: [
      "終結を考えていることを伝え、終わり方を一緒に決める",
      "すぐに終えず、間隔をあけて様子を見る",
    ],
  },
  {
    no: "パターン②",
    name: "負担や事情がある——いったん休む（休止）",
    scene: "料金が家計に重くなってきた。でも、話したいことはまだ残っている。",
    signs: [
      "お金や時間の面で、続けるのが難しくなっている",
      "仕事や家庭の事情で、通う余裕がない時期に入った",
      "話したいことはあるが、今は話す気力がない",
    ],
    options: [
      "期間を決めずに、いったんお休みする",
      "間隔をあけて、負担の小さい形で続ける",
      "費用の負担が小さい相談先を探す",
    ],
    note: (
      <>
        ※ 研究で「中断」という場合は、合意のないまま、または目標に届く前に終わることを指すことが多く、ここでいう「休止」とは少し意味が違います。
      </>
    ),
  },
  {
    no: "パターン③",
    name: "カウンセラーとの関係に違和感がある",
    scene: "前回の一言が引っかかって、次の予約を入れられずにいる。",
    signs: [
      "カウンセラーの言葉や態度への違和感が続いている",
      "自分の状況（仕事の特性など）を分かってもらえていない感じがする",
      "何回か話しても、整理されている感じがしない",
      "話す内容が、だんだん表面的になっている",
    ],
    options: [
      "違和感を伝えてみる",
      "別のカウンセラーを探す",
      "いったん終えて、時間を置く",
    ],
  },
  {
    no: "パターン④",
    name: "話すことやカウンセリング自体がつらくなっている",
    scene: "話した翌日は、決まって何も手につかなくなる。",
    signs: [
      "話していて、怖さや強い抵抗が出てくる",
      "面接のあと、しばらく調子が崩れる",
      "行く前から気が重く、予約の日が近づくとつらい",
    ],
    options: [
      "つらくなっていることを、そのまま伝える",
      "扱う話題やペースを変えてもらう",
      "休止する、または別の相談先を考える",
    ],
    note: (
      <>
        話の中身が大切なところに近づいて、つらさが増すこともあります。一方で、関係のあり方や支援の進め方が合っていないために、つらくなっている場合もあります。どちらなのかは、外から一律には決められません。ただし、受けるたびに状態の悪化が続く場合は、下の「すぐに離れてよいとき」も読んでください。
      </>
    ),
  },
]

export default function CounselingEndTiming() {
  return (
    <ArticleLayout
      title="カウンセリングをやめるタイミングはいつ？終結・中断・再開の判断【公認心理師監修】"
      description="「カウンセリングをやめたい」「効果を感じない」「カウンセラーに伝えにくい」——終結・中断・再開のタイミングの考え方を、支援職15年・累計300名以上の公認心理師が解説します。"
      url="https://www.ishizue-counseling.jp/articles/counseling-end-timing"
      date="2026-05-17"
      tags={["counseling", "boundary"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        「もうやめてもいいのか」と感じた時点で、終結のタイミングを考える価値があります。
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
        「もうカウンセリングをやめてもいいのか」「効果を感じないのに、続ける意味はあるのか」「カウンセラーに伝えるのが申し訳ない」——受けているカウンセリングの終わらせ方に迷う方は、少なくありません。
      </p>

      <p>
        この記事では、カウンセリングを<strong>終える・休む・替える・続ける</strong>という選択肢を、自分の状況に照らして考えるための材料を整理します。続けることも、やめることも、どちらか一方が正解というわけではありません。
      </p>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 「消えてしまいたい」「自分を傷つけてしまうかもしれない」という気持ちがある方は、カウンセリングをやめるかどうかを考えるより先に、医療機関や相談窓口への連絡を優先してください。窓口は記事の最後にまとめています。
      </p>

      <h2>カウンセリングを「やめる」には4つのパターンがある</h2>
      <p>
        「やめたい」と一言で言っても、その背景はさまざまです。ここでは、この記事なりの整理として4つのパターンに分けました。研究で決まった分類ではありません。場面は一つの例です。当てはまらなくてもかまいませんし、いくつかが重なることもあります。
      </p>

      <div className="my-5 space-y-3">
        {PATTERNS.map((p) => (
          <div key={p.no} className="rounded-2xl border border-stone-200 overflow-hidden">
            <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
              <p className="text-[11px] text-stone-500 tracking-wider mb-0.5">{p.no}</p>
              <p className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                {p.name}
              </p>
            </div>
            <div className="p-4 text-sm text-stone-600 leading-[1.9] space-y-3">
              <p className="text-stone-700">たとえば：「{p.scene}」</p>
              <div>
                <p className="text-xs font-medium text-stone-700 mb-1">考える手がかり</p>
                <ul className="text-xs space-y-1">
                  {p.signs.map((s) => <li key={s}>・{s}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium text-stone-700 mb-1">選べる対応</p>
                <ul className="text-xs space-y-1">
                  {p.options.map((s) => <li key={s}>・{s}</li>)}
                </ul>
              </div>
              {p.note && <p className="text-xs text-stone-500 leading-relaxed">{p.note}</p>}
            </div>
          </div>
        ))}
      </div>

      <h2>自分の状態を整理する3つの問い</h2>
      <p>
        どのパターンに近いのか分からないときは、次の問いを手がかりにしてみてください。答えが出なくてもかまいません。すぐに結論を出す必要もありません。
      </p>
      <div className="card">
        <ol className="text-sm text-stone-600 leading-[1.9] space-y-2 list-none pl-0">
          <li><strong className="text-stone-800">1.</strong> 始めたときに困っていたことは、今どのくらい変化していますか。</li>
          <li><strong className="text-stone-800">2.</strong> 今つらいのは、話す内容、カウンセラーとの関係、お金や時間のどれでしょうか。</li>
          <li><strong className="text-stone-800">3.</strong> やめた場合、何に困りそうでしょうか。何も浮かばなければ、それも一つの答えです。</li>
        </ol>
      </div>

      <LineCtaSmall />

      <h2>やめる・続ける以外の選択肢</h2>
      <p>
        「やめるか、続けるか」の二択にしなくてもかまいません。間にある選択肢もあります。回数や期間に、誰にでも当てはまる目安はありません。自分の状況に合うものを選んでください。
      </p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">面接の間隔をあける</p>
          <p className="text-stone-600 leading-[1.9]">毎週を隔週や月1回にするなど、間隔を広げて、カウンセリングのない期間の自分の様子を確かめます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">見直す時期を決めておく</p>
          <p className="text-stone-600 leading-[1.9]">「この先どうするかを、○か月後にもう一度考える」と決めておくと、今すぐ結論を出さずに済みます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">期限を区切って考える</p>
          <p className="text-stone-600 leading-[1.9]">「あと数回受けてから決める」など、区切りを決めて様子を見る方法です。区切りの長さは、カウンセラーと相談して決めてもかまいません。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">最終回を設ける</p>
          <p className="text-stone-600 leading-[1.9]">終える日を決め、最後の回でこれまでの経過を振り返ります。くわしくは下の「終わる前の話し合いと、最終回でできること」で触れます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">別のカウンセラーや相談先を考える</p>
          <p className="text-stone-600 leading-[1.9]">今の相談先で扱いにくいことや、費用・通いやすさの問題がある場合は、別の相談先を検討するのも自然な選択です。</p>
        </div>
      </div>

      <h2>すぐに離れてよいとき</h2>
      <p>
        次のような状況では、カウンセラー本人に伝えたり、話し合ったりしてから離れる必要はありません。自分の安全を優先して、距離を取ってかまいません。
      </p>
      <div className="card">
        <ul className="text-sm text-stone-600 leading-[1.9] space-y-1">
          <li>・性的な言動がある、または私的な関係を求められる</li>
          <li>・面接の外での個人的なつき合いを求められるなど、専門職としての関係の境界を越える行為がある</li>
          <li>・責められる、見下されるといった扱いが続く</li>
          <li>・カウンセリングを受けることで、状態の悪化が続いている</li>
        </ul>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">
        ここで挙げているのは、個別の行為や状況についての話です。離れたあとで不安が残るときは、別の専門家や、そのカウンセラーが所属する機関、下にある相談窓口などに相談することもできます。状態が悪化しているときは、医療機関にも相談してください。
      </p>

      <h2>カウンセラーへの伝え方——「言いにくい」を超える</h2>
      <p>
        「やめる」と伝えることに、罪悪感や言いにくさを感じる方は少なくありません。それは自然な感覚です。安全に話し合える関係であれば、次のような言い方があります。
      </p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">伝え方の例</p>
        <div className="space-y-2 text-xs text-stone-600 leading-relaxed mt-2">
          <p><strong className="text-stone-800">終結の場合：</strong>「相談したかったことが整理できたので、一旦終わりにしたいと思っています」</p>
          <p><strong className="text-stone-800">休止の場合：</strong>「今は外の事情で続けるのが難しいので、一旦お休みさせてください」</p>
          <p><strong className="text-stone-800">変更の場合：</strong>「相性のことで悩んでいて、別のカウンセラーを探してみたいと思っています」</p>
          <p><strong className="text-stone-800">迷っている場合：</strong>「やめたい気持ちもあって、整理がついていません。一度この気持ちを話してもいいですか」</p>
        </div>
      </div>

      <p className="text-sm text-stone-600 leading-relaxed">
        やめたいと伝えることは、失礼ではありません。終わり方を一緒に整理することは、カウンセラーの仕事の一部でもあります。面と向かって言いにくければ、メールや予約の連絡で伝えてもかまいません。
      </p>

      <h2>終わる前の話し合いと、最終回でできること</h2>
      <p>
        安全に話し合える関係であれば、終結を考えていることを早めに伝えると、残りの回で次のような整理ができます。
      </p>
      <div className="card">
        <ul className="text-sm text-stone-600 leading-[1.9] space-y-1">
          <li>・始めた頃と比べて、何が変わったか</li>
          <li>・まだ残っている課題は何か</li>
          <li>・今後、困ったときにどう対処するか</li>
          <li>・どんなときに再開や別の相談先を考えるか</li>
        </ul>
      </div>
      <p className="text-sm text-stone-600 leading-relaxed">
        ただし、この話し合いは義務ではありません。話し合わずに終えてもかまいませんし、安全上の心配があるときは、話し合わずに離れてください。
      </p>
      <p className="text-sm text-stone-600 leading-relaxed">
        参考までに、米国心理学会（APA）の心理職向けの倫理綱領では、クライエントにサービスがもう必要ない、益が見込めない、または続けることで害を受けていると明らかになったときに、心理職はセラピーを終えるとされています。また、終える前に話し合い、必要に応じて別の相談先を示すことも求められています（Standard 10.10）。これは米国の心理職のための基準で、日本の公認心理師にそのまま適用される規則ではありませんが、終わりを考えるときの一つの目安になります。
      </p>

      <h2>「合わない」と感じたときの選択肢</h2>
      <p>
        カウンセラーと「合わない」と感じることは、カウンセリングの失敗ではありません。人と人との関係では自然に起こることです。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">①「合わない」感覚を伝える</p>
          <p className="text-stone-600 leading-[1.9]">
            「実は引っかかっていたことがあって」と切り出すと、カウンセラーが進め方を調整できる場合があります。関係のほころびを話し合って修復できることが、よい結果と関連していたという研究のまとめもあります（Eubanks, Muran & Safran, 2018）。ただし、伝えるかどうかはあなたが決めてかまいません。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">②別のカウンセラーを探す</p>
          <p className="text-stone-600 leading-[1.9]">伝えても変わらない、伝えること自体が負担、と感じるときは、別の方を探すのが自然です。合うカウンセラーを探すことは、自分に合う医療機関を探すのと同じく、健全な行動です。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">③いったん終える</p>
          <p className="text-stone-600 leading-[1.9]">新しいカウンセラーを今すぐ探す気力がないときは、いったん終えて時間を置くのも選択肢です。</p>
        </div>
      </div>

      <p className="text-sm text-stone-500 leading-relaxed">
        やめたい気持ちが関係の問題から来ているのか、話の中身によるつらさから来ているのかを、もう少し詳しく整理したいときは
        <Link to="/articles/counseling-quit-want" className={linkCls}>「カウンセリングをやめたい——合わない・効果を感じない・つらいときの整理」</Link>
        も参考にしてください。
      </p>

      <h2>終結後の「再開」もまた選択肢</h2>
      <p>
        終結したあとで、状況が変わって再びサポートが必要になることは珍しくありません。
        <strong>一度終えたからといって、再開できなくなるわけではありません</strong>。
      </p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">同じカウンセラーに再開を相談する</p>
          <p className="text-stone-600 leading-[1.9]">これまでの経過を知っている相手なので、状況の変化を一から説明する必要が少なくて済みます。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">別のカウンセラーに新しく相談する</p>
          <p className="text-stone-600 leading-[1.9]">新しい課題には、違う視点や専門性が合うこともあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">終わること自体が不安なとき</p>
          <p className="text-stone-600 leading-[1.9]">
            楽になってきたのに、終わることを考えると心細くなる。それは、カウンセリングが支えになっていたからこそ起きる、自然な気持ちです。その不安を伝えて一緒に終わり方を考えたり、間隔をあけて少しずつ離れたりすることもできます。
          </p>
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

      <p className="text-xs text-stone-400 leading-relaxed">
        参考：American Psychological Association. Ethical Principles of Psychologists and Code of Conduct（2002年版、2010・2016年改正）, Standard 10.10 ／
        Eubanks, C. F., Muran, J. C., & Safran, J. D. (2018). Alliance rupture repair: A meta-analysis. Psychotherapy, 55(4), 508-519
      </p>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">「やめるか続けるか」を一人で決めなくて大丈夫です</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          {whenOpen("今後の選択肢を整理したい方へ", "一人で抱えないために")}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          {whenOpen(
            "続けるか、休むか、終えるか。決めるのはあなたです。迷っている考えを言葉にしてみたいときの場のひとつとして、ご利用いただけます。今のカウンセラーと話せる関係であれば、まずそちらで整理するのも一つの方法です。",
            "現在、いしずえでは新規のご相談を休止しています。迷っていることは、話せる関係であれば今のカウンセラーに、話しにくければ医療機関や下にある相談窓口などに相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("現状を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">命の危険が差し迫っているとき</p>
        <p className="leading-relaxed mb-3"><EmergencyText /></p>
        <p className="font-medium text-stone-800 mb-1">つらいときの相談窓口</p>
        <HotlineList ids={["yorisoi", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
          <li>・心療内科・精神科</li>
        </HotlineList>
      </div>

      <ArticleFooterLinks type="concept" exclude={["/articles/counseling-end-timing"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験（公認心理師・障害福祉15年・累計300名以上）をもとに作成しています。
      </div>
    </ArticleLayout>
  )
}

import PausedSwap from "../../components/PausedSwap"
import { ctaSub } from "../../data/siteStatus"
import ArticleLayout from "../../components/ArticleLayout"
import { AfterHoursText } from "../../components/EmergencyText"
import HotlineList, { HotlineInline } from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaSmall } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "脳疲労はどれくらいで回復しますか？",
    a: "一律には言えません。疲れの理由、仕事の量、眠り、体の病気があるかどうかで変わります。休んでも戻らないときや、つらいときは、待たずに医療機関に相談してください。体の症状があるときは、まず内科などで確かめてください。",
  },
  {
    q: "バーンアウトと脳疲労は違いますか？",
    a: "「脳疲労」は、頭を使い続けたあとの疲れを指す言葉で、病名ではありません。バーンアウトは、仕事のストレスが続いたときの、強い疲れ、仕事から気持ちが離れること、手ごたえのなさを指します。重なることはありますが、必ず一方からもう一方へ進むわけではありません。",
  },
  {
    q: "脳疲労は寝れば治りますか？",
    a: "眠ることは大切ですが、眠っても疲れが取れないこともあります。仕事の量を減らす、画面から離れる時間を作るなど、合うものを選んでみてください。疲れが取れないときは、まず内科などで確かめてください。",
  },
]

const PANEL = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 20px" }

export default function HelperBrainFatigue() {
  return (
    <ArticleLayout
      title="脳疲労とは何か｜症状・原因・回復方法——「休んでも疲れが取れない」を解説"
      description="脳疲労の症状・原因・回復方法を解説します。「しっかり休んだのに疲れが取れない」「頭が止まらない」「考えすぎる」——「脳疲労」と呼ばれる状態について、わかっていることと、まだわからないことを、支援職向けに解説します。"
      url="https://www.ishizue-counseling.jp/articles/helper-brain-fatigue"
      date="2026-04-24"
      tags={["burnout", "boundary", "compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-xs text-stone-500 mb-4">
        ※この記事では、脳疲労（精神的疲労）についてわかっていることと、支援職に多い原因・回復方法を解説しています。医学的な診断の代替ではありません。
      </p>

      <div style={PANEL}>
        <p style={{ margin: "0 0 10px" }}><strong>体の症状があるときは、先に確かめてください</strong></p>
        <p style={{ margin: "0 0 10px" }}>
          急に息が苦しくなった、胸が強く痛む、胸の真ん中が締め付けられるように痛む、動悸と一緒に気を失った。動悸と一緒に胸の圧迫感や冷や汗がある。こうしたときは、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          急に言葉が出なくなった、ろれつが回らない、顔や手足の片側が動かしにくい、しびれる。こうしたときも、<strong>すぐに<a href="tel:119" className="em-tel">119番</a>に電話してください。</strong>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          動悸がおさまらずに続いているとき、動悸と一緒にふらつきがあるときは、すぐに救急の医療機関を受診してください。短時間でおさまっても、くり返す場合は早めに受診してください。
        </p>
        <p style={{ margin: 0 }}>
          そのほかの体の症状も、脳の疲れのせいと決めずに、まず内科など、症状に合った診療科で、体の病気がないかを確かめてください。
        </p>
      </div>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 「消えてしまいたい」「いなくなりたい」感覚がある方は、本記事の内容に関わらず、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。<AfterHoursText />
      </p>

      <div className="mb-6 p-4 rounded-xl" style={{ background: "#2C1F14" }}>
        <p className="text-sm font-light text-stone-200 leading-relaxed" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          この記事では、<strong className="text-stone-100" style={{ color: "#f5f5f4" }}>頭を使い続けたあとに、集中しにくい、考えるのがしんどいと感じる状態</strong>を「脳疲労」と呼びます。病名ではありません。<br />
          「疲れているのに眠れない」「休んでも回復しない」——それは脳疲労のサインかもしれません。
        </p>
      </div>

      <div className="mb-6 p-4 rounded-xl" style={{ background: "#fefce8", border: "1px solid #fde68a" }}>
        <p className="text-sm font-medium mb-2" style={{ color: "#92400e" }}>こんな状態はありませんか？</p>
        <ul className="text-xs space-y-1.5" style={{ color: "#b45309" }}>
          <li>・集中力が続かない、同じミスを繰り返す</li>
          <li>・些細なことでイライラする、感情のコントロールが難しい</li>
          <li>・休日も疲れが抜けない、ぼーっとしてしまう</li>
          <li>・「考えること」自体がしんどくなってきた</li>
          <li>・人と話した後に強い疲労感がある</li>
          <li>・頭がぼんやりする</li>
        </ul>
        <p className="text-xs mt-3" style={{ color: "#92400e" }}>
          → 意志の問題と決めなくてかまいません。疲れがたまっていることがあります。
        </p>
      </div>

      <p>
        脳疲労は「怠け」ではありません。
        長いあいだ考え続けて、疲れがたまっていることがあります。
      </p>

      <h2 id="what-is">脳疲労とは？</h2>
      <p>
        「脳疲労」は病名ではありません。研究では「精神的疲労（mental fatigue）」として調べられています。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">わかっていること</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          一日を通じて、難しい頭の作業をしたグループでは、やさしい作業をしたグループと比べて、脳の外側前頭前野のグルタミン酸濃度が高くなっていました（Wiehlerら 2022）。研究者は、こうした変化が認知的な疲れに関係する可能性を示しています。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">まだわからないこと</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          この研究は、決まった課題をした人たちの、一日の変化を調べたものです。長く続く仕事の疲れや、一人ひとりの脳の状態を、直接説明するものではありません。どのくらい休めば戻るかも、この研究からは分かりません。
        </p>
      </div>

      <h2 id="symptoms">脳疲労の症状</h2>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">あらわれ方の例</p>
        <ul className="text-sm text-stone-600 space-y-1 mt-1">
          <li>・集中が続かなくなる</li>
          <li>・ミスが増える、判断に時間がかかる</li>
          <li>・眠くなる</li>
        </ul>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">認知・感情・身体面の症状</p>
        <ul className="text-sm text-stone-600 space-y-1 mt-1">
          <li>・集中力・記憶力の低下、普段しないようなミスが増える</li>
          <li>・些細なことでイライラする、感情のコントロールが難しい</li>
          <li>・感情が鈍くなった感じがする</li>
          <li>・睡眠障害（中途覚醒・夜中に目が覚める）</li>
          <li>・頭痛・肩こり・休日のひどいだるさ</li>
        </ul>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">
          頭痛やだるさなどは、体の病気でも起こります。まず内科などで確かめてください。
        </p>
      </div>

      <h2 id="helpers">支援職に脳疲労が多い理由</h2>
      <p className="text-stone-500 text-sm leading-relaxed mb-4 pl-4 border-l-2 border-stone-200">
        「自分が弱いから疲れているのでは…」と感じていませんか？<br />
        実際には、支援職は<strong>構造的に脳疲労が起きやすい環境</strong>にあります。これは意志の問題ではありません。
      </p>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 感情処理の負荷が高い</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          利用者・患者の感情に寄り添いながら、同時に自分の感情を管理し続ける——
          この<Link to="/articles/helper-emotional-labor-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働</Link>は、疲れにつながることがあります。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 判断・決断の連続</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          支援職は一日中「この人に今何が必要か」という判断を繰り返しています。
          正解がない中での判断が多いことも特徴です。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 「切り替えられない」構造</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          仕事が終わっても<Link to="/articles/helper-client-stuck-in-head" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">利用者のことが頭から離れない</Link>——
          こうした状態が続くと、休んだ気がしないことがあります。
        </p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 睡眠の質の低下</p>
        <p className="text-sm text-stone-600 leading-[1.9]">
          ストレスが続くと、眠りにくくなることがあります。
          眠りが足りないと、疲れが次の日に残りやすくなります。
        </p>
      </div>


      <h2>脳疲労になりやすい人の特徴</h2>
      <div className="card">
        <ul className="text-sm text-stone-600 space-y-2">
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span><strong>真面目で責任感が強い</strong>——「自分がやらなければ」が止まらない</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span><strong>人の感情を読みすぎる</strong>——相手の状態に常にアンテナを張っている</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span><strong>休むことに罪悪感がある</strong>——「まだできる」で動き続けてしまう</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span><strong>考え続けるクセがある</strong>——「もっと考えれば解決できる」から抜けられない</li>
          <li className="flex items-start gap-2"><span style={{ color: "#8FAF9F" }}>・</span><strong>「もっとできたはず」を繰り返す</strong>——自責と反省がループする</li>
        </ul>
        <p className="text-xs text-stone-400 mt-3">これらは支援職に多い特徴であり、脳疲労になりやすい構造と深く関連しています。</p>
      </div>

      <h2>支援職はなぜ脳が止まらなくなるのか</h2>
      <p>
        支援職は単に業務量が多いだけではありません。
        「相手の状態を考え続ける」「この対応で良かったのか」「次は何をすべきか」——
        <strong>終わりのない認知処理を日常的に行っています。</strong>
      </p>
      <p>
        さらに「もっと考えれば解決できる」と思うと、考えるのをやめにくくなることがあります。
        問題解決モード・危険予測・他者の感情の常時監視・<Link to="/articles/helper-self-blame" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">ミスへの反省ループ</Link>——
        これらが重なると、仕事のあとも考えが止まりにくくなることがあります。
      </p>

      <h2 id="risks">疲れが続くときに気をつけたいこと</h2>
      <p>
        疲れが続いているときに、次のような状態が重なることがあります。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・<Link to="/articles/helper-emotional-numbness" className="underline underline-offset-2">感情が動かなくなる（感情麻痺）</Link></p>
        <p>・人と関わる気力がなくなる</p>
        <p>・判断力が低下し、些細な決断もできなくなる</p>
        <p>・眠っても回復感がない</p>
        <p>・好きだったことが楽しめなくなる</p>
        <p>・<Link to="/articles/helper-burnout-check" className="underline underline-offset-2">バーンアウト</Link>と重なっていることもある</p>
      </div>
      <p>
        気合いが足りないからではありません。疲れが続くときは、脳の疲れだけで説明できるとは限りません。うつ病などが関係している場合もあります。気になる症状や生活への支障があるときは、医療機関に相談してください。
      </p>

      <h2 id="recovery">今日からできる脳疲労の回復方法</h2>
      <p>
        急いで元に戻そうとしなくてかまいません。合うものを、一つだけ選んでみてください。
      </p>
      <div className="my-3 p-4 rounded-xl" style={{ background: "#2C1F14" }}>
        <p className="text-xs text-stone-400 mb-1">今日1つだけやるなら</p>
        <p className="text-sm font-medium text-stone-100">寝室にスマホを持ち込まない</p>
        <p className="text-xs text-stone-400 mt-1">寝る前の強い光は、寝つきを妨げることがあります（厚生労働省の睡眠ガイド）。できない日があってもかまいません。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 入力刺激を減らす（デジタルデトックス）</p>
        <p className="text-sm text-stone-600 leading-[1.9]">寝室にスマホを持ち込まない、食事中は画面から離れるなど、できそうなものを一つ選んでみてください。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 身体感覚に戻る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">散歩・自然との接触・入浴など、体の感じに目を向けると、気持ちの向きが変わることがあります。<strong>「考えること」</strong>から少し離れる時間を作ってみてください。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 深呼吸・マインドフルネス</p>
        <p className="text-sm text-stone-600 leading-[1.9]">ゆっくり息をしたり、今感じていることに注意を向けたりすると、落ち着く人もいます。合わないときは、やめてかまいません。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 睡眠の質を上げる</p>
        <p className="text-sm text-stone-600 leading-[1.9]">寝る1〜2時間前に入浴すると、寝つきやすくなることがあります（厚生労働省の睡眠ガイド）。就寝・起床時間を一定に保つことも重要です。</p>
      </div>
      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑤ 感情を「外に出す」</p>
        <p className="text-sm text-stone-600 leading-[1.9]">気になっていることを、書く、話すなどで外に出すと、考えを整理しやすくなることがあります。</p>
      </div>

      <LineCtaSmall />

      <h2 id="medical">受診の目安</h2>
      <div className="card" style={{ borderLeft: "3px solid #9f3a3a" }}>
        <ul className="text-sm text-stone-600 space-y-1">
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>睡眠や休息をとっても全く疲れが取れない</li>
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>日常生活（仕事・家事・判断）に明らかな支障が出ている</li>
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>体の症状や、眠れない状態が続いている（体の症状は、まず内科などへ）</li>
          <li className="flex items-start gap-2"><span style={{ color: "#9f3a3a" }}>・</span>「消えてしまいたい」という気持ちが出てきている</li>
        </ul>
      </div>

      <p>
        疲れが取れないときや、体の症状があるときは、まず内科などで確かめてください。気分の落ち込みや、眠れないつらさの受診先は、心療内科や精神科です。つらいときや、悪くなっているときは、続くのを待たずに受診してください。
      </p>

      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※ 特に「消えてしまいたい」「いなくなりたい」感覚があるときは、心療内科・精神科への受診を優先してください。<HotlineInline id="yorisoi" />も利用できます。今にも自分を傷つけてしまいそうなときは、119番（救急）に連絡してください。
      </p>

      <h2 id="faq">よくある質問</h2>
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
          脳疲労の背景にある消耗を整理したいとき
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          「休んでも回復しない」「考えること自体がしんどい」と感じている場合、
          背景にある消耗を、話しながら整理することもできます。
        </p>
        </PausedSwap>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white transition-all" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("支援職専門カウンセリングに相談する" + FREE_FIRST)}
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

      <ArticleFooterLinks type="concept" exclude={["/articles/helper-brain-fatigue"]} />

      <p className="text-xs text-stone-400 mt-4 leading-relaxed">
        参考文献：Wiehler, A., et al.（2022）A neuro-metabolic account of why daylong cognitive work alters the control of economic decisions. Current Biology, 32(16), 3564-3575．／厚生労働省「健康づくりのための睡眠ガイド2023」／渡辺恭良（2007）「疲労の分子神経メカニズムと疲労克服」日本薬理学雑誌，129，94-98．
        ※本記事は疲労の神経科学研究の知見を支援職向けに解説したものです。医学的診断ではありません。
      </p>
    </ArticleLayout>
  )
}

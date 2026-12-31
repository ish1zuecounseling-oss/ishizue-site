import ArticleLayout from "../../components/ArticleLayout"
import { SafetyNotice } from "../../components/ReflectList"
import { useMemoSheet, type MemoGroup } from "../../components/MemoSheet"
import { Link } from "react-router-dom"

/**
 * 利用者と関わる中でのつらさを、相談で伝える文にまとめるチェック(2026-12-31 に作り直し)。
 * 守ることは components/MemoSheet.tsx に書いてある(点数を出さない・選んだ内容を保存も送信もしない など)。
 */

const SCENE = "聞いた話の場面が、急に思い浮かぶ"
const AVOID = "つらい話に関わる話題や、似た場面を避けたくなる"
const CONTINUE = "支援の仕事を続けられないかもしれないと感じる"
const NO_ONE = "仕事のつらさを話せる相手が、職場にいない"

const GROUPS: MemoGroup[] = [
  {
    id: "cf-after", title: "利用者と関わったあとのこと", rows: [
      { kind: "item", label: "利用者の問題が、仕事のあとも頭から離れない", memo: "利用者の問題が、仕事のあとも頭から離れません。" },
      { kind: "item", label: "帰宅しても、気持ちが仕事モードのままである", memo: "帰宅しても、気持ちが仕事モードのままです。" },
      { kind: "item", label: "つらい話を聞いたあと、重い気持ちがしばらく残る", memo: "つらい話を聞いたあと、重い気持ちがしばらく残ります。" },
      { kind: "item", label: "利用者の気持ちに引き込まれて、自分もつらくなる", memo: "利用者の気持ちに引き込まれて、自分もつらくなります。" },
      { kind: "item", label: "利用者の問題を、自分の責任のように感じる", memo: "利用者の問題を、自分の責任のように感じます。" },
      { kind: "item", label: "支援がうまくいかないと、無力感を感じる", memo: "支援がうまくいかないと、無力感を感じます。" },
      { kind: "item", label: "ニュースや出来事を、利用者と重ねてしまう", memo: "ニュースや出来事を、利用者と重ねてしまいます。" },
      { kind: "note", text: "思い出してつらくなりそうなときは、ここは飛ばしてかまいません。途中でやめても大丈夫です。くわしい内容を書く必要はありません。" },
      { kind: "item", label: SCENE, memo: "聞いた話の場面が、急に思い浮かぶことがあります。" },
      { kind: "item", label: AVOID, memo: "つらい話に関わる話題や、似た場面を避けたくなります。" },
      {
        kind: "guide", labels: [SCENE, AVOID],
        body: () => "急に思い浮かんだり、避けたくなったりして、つらいときや、眠れないとき、仕事や生活に支障が出ているときは、待たずに、心療内科・精神科や、心理の専門家に相談してください。",
      },
    ],
  },
  {
    id: "cf-self", title: "心と体のこと", rows: [
      { kind: "item", label: "利用者のことを考えて、眠れないことがある", memo: "利用者のことを考えて、眠れないことがあります。" },
      { kind: "item", label: "休んでも、疲れが回復しにくい", memo: "休んでも、疲れが回復しにくいです。" },
      { kind: "item", label: "仕事のあとも気が張って、くつろげない", memo: "仕事のあとも気が張って、くつろげません。" },
      { kind: "item", label: "以前より、イライラしやすくなった", memo: "以前より、イライラしやすくなりました。" },
      { kind: "item", label: "人の悩みを聞くことが、しんどいと感じる", memo: "人の悩みを聞くことが、しんどいと感じます。" },
      { kind: "item", label: "以前より、共感することが難しくなった", memo: "以前より、共感することが難しくなりました。" },
      { kind: "note", text: "そう感じることだけで、人柄や支援者としての適性が決まるわけではありません。" },
      { kind: "item", label: "何も感じないことがある", memo: "何も感じないことがあります。" },
      { kind: "item", label: "仕事への意欲がわかない", memo: "仕事への意欲がわきません。" },
      { kind: "item", label: CONTINUE, memo: "支援の仕事を続けられないかもしれないと感じます。" },
      {
        kind: "guide", labels: [CONTINUE],
        body: (goSafety) => <>一人で抱えず、早めに相談してください。命の危険が差し迫っているときや、「消えてしまいたい」気持ちがあるときは、上の{goSafety}の案内を先に確認してください。</>,
      },
      { kind: "note", text: "体の病気や飲んでいる薬が関わっていることもあります。薬は自分の判断でやめず、主治医に相談してください。" },
    ],
  },
  {
    id: "cf-work", title: "職場のこと", rows: [
      { kind: "note", text: "つらさは、本人の受け止め方だけで決まるものではありません。職場の状況も、相談で伝えてください。" },
      { kind: "item", label: "つらい相談が続いて、間に休む時間がない", memo: "つらい相談が続いて、間に休む時間がありません。" },
      { kind: "item", label: NO_ONE, memo: "仕事のつらさを話せる相手が、職場にいません。" },
      { kind: "item", label: "仕事の量や勤務の組み方によって、十分に休めていない", memo: "仕事の量や勤務の組み方によって、十分に休めていません。" },
    ],
  },
]

/** 職場の項目は、始めの1つに「職場では、」を付ける。文の中に「職場に」がある項目が始めのときは付けない */
const WORK_LABELS = GROUPS[2].rows.flatMap((r) => r.kind === "item" ? [r.label] : [])
const adjust = (memo: string, label: string, first: boolean) =>
  first && label !== NO_ONE && WORK_LABELS.includes(label) ? `職場では、${memo}` : memo

const FAQ_ITEMS = [
  {
    q: "いくつ選んだら、受診したほうがよいですか？",
    a: "数の目安はありません。一つでも、つらさが強いときや、生活や仕事に支障が出ているときは、相談してください。",
  },
  {
    q: "共感疲労と二次受傷は同じですか？",
    a: "ほぼ同じ意味で使われることもあれば、二次受傷（二次的外傷性ストレス）を共感疲労の一つの面とする使い方もあります。研究者によって使い方が違います。",
  },
  {
    q: "共感疲労は甘えですか？",
    a: "共感疲労を、甘えや意志の弱さと決めつける必要はありません。人の苦しみに関わる仕事の中で、本人の心身だけでなく、仕事の量や職場の支えなど、さまざまな要因が関係して消耗が生じることがあります。",
  },
  {
    q: "選んだ内容を、誰かに見られることはありますか？",
    a: "このチェックで選んだ項目や期間は、いしずえのサーバーやアクセス解析には送信されません。ページを開いている間だけ表示されます。共用のスマホやパソコンで使ったときは、「すべて消す」を押してから閉じてください。コピーした文は、クリップボードや端末の履歴に残ることがあります。必要に応じて確認してください。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function HelperEmpathyCheck() {
  const { choices, result } = useMemoSheet(GROUPS, adjust)

  return (
    <ArticleLayout
      title="共感疲労チェック｜利用者と関わる中でのつらさを、相談で伝える【支援職向け】"
      description="利用者と関わる中で起きていること、心と体のこと、職場のことを選ぶと、相談で伝えるための文にまとまります。点数や判定は出ません。看護師、介護士、福祉職、心理職など、支援の仕事をする方のための共感疲労チェックです。"
      url="https://www.ishizue-counseling.jp/articles/helper-empathy-check"
      date="2026-03-22"
      tags={["compassion", "check"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        利用者と関わる中でのつらさを選んで、相談で伝えるための文にまとめるチェックです。
      </p>
      <p>
        利用者のつらさに関わったあと、気持ちの重さが残ることはありませんか。このチェックは、共感疲労かどうかを判定するものではありません。
      </p>
      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※「消えてしまいたい」気持ちがあるときは、このチェックを使う前に、下の<a href="#tsurasa" className={LINK}>「つらさが強いとき」</a>の案内を確認してください。
      </p>

      <h2>このチェックでできること</h2>
      <ul>
        <li>利用者と関わったあとのこと、心と体のこと、職場のことで、当てはまるものを選ぶ</li>
        <li>選んだ内容を、相談で伝えるための文にまとめる</li>
        <li>まとめた文をコピーして、メモとして使う</li>
      </ul>
      <p>
        このチェックは、いしずえが独自に作ったものです。研究で確かめられた検査ではありません。病気の診断や、つらさの重さの判定はしません。点数も出ません。
      </p>
      <p>
        選べる項目には、バーンアウトや、気分の落ち込みがあるときにも見られるものがあります。選んだ項目だけで、共感疲労だとは言えません。
      </p>
      <p>
        このチェックで選んだ項目や期間は、いしずえのサーバーやアクセス解析には送信されません。ページを開いている間だけ表示され、開き直すと消えます。コピーした場合は、コピー先の端末に文章が残ることがあります。
      </p>
      <p>使わなくても、相談はできます。</p>

      <h2 id="tsurasa">つらさが強いとき</h2>
      <SafetyNotice />

      <h2>当てはまるものを選ぶ</h2>
      <p>
        当てはまるものだけ選んでください。選んだ数で、つらさの重さが決まるわけではありません。選ばなくても、つらいときは相談してください。
      </p>
      <p>
        「消えてしまいたい」気持ちがあるときは、選ばずに、上の案内を先に確認してください。相談では、その気持ちも伝えてください。
      </p>
      {choices}

      <h2>相談で伝える文</h2>
      {result}
      <p>
        この文は、選んだ内容を並べただけのものです。病気かどうかや、つらさの重さは分かりません。メモに貼って、書き足したり、消したりして使ってください。書き足すときは、利用者の名前や、個人が分かる内容は入れないでください。
      </p>
      <p>
        <strong>つらさが強いときや、生活や仕事に支障が出ているときは、期間にかかわらず、待たずに相談してください。</strong>
      </p>

      <h2>相談や受診の目安</h2>
      <p>次のようなときは、心療内科・精神科や、かかりつけの医療機関に相談してください。</p>
      <ul>
        <li>眠れない、食べられない</li>
        <li>気分の落ち込みや、楽しめない感じが続いている</li>
        <li>何も感じない、空虚な感じが続いている</li>
        <li>生活や仕事に支障が出ている</li>
      </ul>
      <p>
        「受診するほどではないかも」と迷う段階でも、早めに相談してください。選んだ数が少なくても、相談してください。
      </p>
      <p>職場のことは、上司のほか、産業医や保健師、職場の相談窓口にも話せます。</p>

      <h2>共感疲労という言葉について</h2>
      <p>
        共感疲労（compassion fatigue）は、人を支える仕事の中で、相手の苦しみに関わることによる消耗を表す言葉です。看護領域では、ジョインソン（Joinson, 1992）が共感疲労を取り上げました。その後、心理学者のフィグリー（Figley, 1995）が、トラウマを抱えた人を支える人に生じる影響として広く論じました。
      </p>
      <p>
        研究者によって、言葉の使い方は違います。病気の診断名ではありません。くわしくは、<Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは</Link>で説明しています。
      </p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <h2>合わせて読む</h2>
      <ul>
        <li>心と体の全体を振り返りたいとき：<Link to="/articles/helper-depression-check" className={LINK}>支援職のこころと体の振り返りシート</Link></li>
        <li>仕事の消耗を振り返りたいとき：<Link to="/articles/helper-burnout-check" className={LINK}>バーンアウトチェック</Link></li>
        <li><Link to="/articles/compassion-fatigue-complete" className={LINK}>共感疲労とは（症状・原因・相談先の全体像）</Link></li>
        <li><Link to="/articles/compassion-fatigue-coping" className={LINK}>共感疲労の対処法と回復方法</Link></li>
      </ul>
      <p>同じことが、いくつものチェックに当てはまることもあります。</p>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献：<br />
        Joinson, C.（1992）Coping with compassion fatigue. Nursing, 22(4), 116-121.<br />
        Figley, C. R.（Ed.）（1995）Compassion fatigue: Coping with secondary traumatic stress disorder in those who treat the traumatized. Brunner/Mazel.
      </p>
    </ArticleLayout>
  )
}

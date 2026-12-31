import { useEffect, useRef, useState } from "react"
import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"

/**
 * 困っていることを選ぶと、相談で伝える文にまとまるシート(2026-12-31 に「うつチェック」から作り直し)。
 *
 * 守ること
 * - 点数・段階・評価を出さない。選んだ数も出さない。
 * - 選んだ項目・数・期間・時刻を、保存も送信もしない。計測の関数(analytics)、localStorage、sessionStorage、履歴の state を使わない。
 *   コピーの回数も数えない。
 * - 外部リンクは、選んだ項目によって出したり消したりしない(押した記録から、何を選んだかが分かってしまうため)。
 * - 安全案内は、選ぶ欄より前に、いつも出す。
 * - 選ぶ欄を <form> で囲まない(アクセス解析の自動計測に、フォームの操作として拾わせないため)。
 */

type Item = { label: string; memo: string }

const BODY: Item[] = [
  { label: "朝、起きるのがつらい", memo: "朝、起きるのがつらいです。" },
  { label: "寝つけない、夜中に目が覚める", memo: "寝つけなかったり、夜中に目が覚めたりします。" },
  { label: "食欲がない、または食べる量が増えた", memo: "食欲がなかったり、食べる量が増えたりしています。" },
  { label: "仕事に向かう前に、吐き気や動悸がすることがある", memo: "仕事に向かう前に、吐き気や動悸がすることがあります。" },
  { label: "頭痛、胃痛、めまいなどが続いている", memo: "頭痛、胃痛、めまいなどが続いています。" },
]

const MOOD: Item[] = [
  { label: "気分が落ち込む", memo: "気分が落ち込みます。" },
  { label: "好きだったことを楽しめない", memo: "好きだったことを楽しめません。" },
  { label: "涙が出る", memo: "涙が出ることがあります。" },
  { label: "何も感じない、空虚な感じがする", memo: "何も感じなかったり、空虚な感じがしたりします。" },
  { label: "自分を責めることがある", memo: "自分を責めることがあります。" },
  { label: "人と話すのがおっくうに感じる", memo: "人と話すのがおっくうに感じます。" },
]

const AFRAID = "利用者や同僚と会うのが怖い"
const LIMIT = "限界だと感じている"

const WORK: Item[] = [
  { label: "集中しにくく、いつもより時間がかかる", memo: "集中しにくく、いつもより時間がかかります。" },
  { label: AFRAID, memo: "利用者や同僚と会うのが怖いです。" },
  { label: "休みの日も、仕事のことが頭から離れない", memo: "休みの日も、仕事のことが頭から離れません。" },
  { label: "仕事の量や勤務の組み方によって、十分に休めていない", memo: "仕事の量や勤務の組み方によって、十分に休めていません。" },
  { label: LIMIT, memo: "限界だと感じています。" },
]

const ALL = [...BODY, ...MOOD, ...WORK]

const SINCE: Item[] = [
  { label: "ここ数日", memo: "ここ数日のことです。" },
  { label: "数週間前から", memo: "数週間前からです。" },
  { label: "数か月以上前から", memo: "数か月以上前からです。" },
  { label: "はっきりしない", memo: "いつからかは、はっきりしません。" },
]

const FAQ_ITEMS = [
  {
    q: "いくつ選んだら、受診したほうがよいですか？",
    a: "数の目安はありません。一つでも、つらさが強いときや、生活や仕事に支障が出ているときは、相談してください。",
  },
  {
    q: "このシートで、うつ病かどうか分かりますか？",
    a: "分かりません。うつ病の診断は、医師が症状や経過を確かめて行います。まとめた文は、受診のときのメモとして使えます。",
  },
  {
    q: "選んだ内容を、誰かに見られることはありますか？",
    a: "このシートで選んだ項目や期間は、いしずえのサーバーやアクセス解析には送信されません。ページを開いている間だけ表示されます。共用のスマホやパソコンで使ったときは、「すべて消す」を押してから閉じてください。コピーした文は、クリップボードや端末の履歴に残ることがあります。必要に応じて確認してください。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"
const NOTE = "text-xs text-stone-700 leading-relaxed p-3.5 rounded-lg bg-stone-50 border border-stone-200"
const BUTTON = "min-h-[44px] px-5 rounded-full text-sm font-medium border"

/** 選ぶボタン。role は checkbox(複数選べる)か radio(一つだけ) */
function Choice({ label, on, onClick, role = "checkbox" }: {
  label: string; on: boolean; onClick: () => void; role?: "checkbox" | "radio"; key?: string
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={on}
      onClick={onClick}
      className={`check-item w-full text-left${on ? " checked" : ""}`}
    >
      <span className="checkbox" aria-hidden="true"><span className="checkmark" /></span>
      <span className="item-text">{label}</span>
    </button>
  )
}

export default function HelperDepressionCheck() {
  const [picked, setPicked] = useState<string[]>([])
  const [since, setSince] = useState<string | null>(null)
  const [copyState, setCopyState] = useState<"" | "ok" | "ng">("")
  const memoRef = useRef<HTMLParagraphElement>(null)

  const clear = () => {
    setPicked([])
    setSince(null)
    setCopyState("")
  }

  /* ほかのサイトから「戻る」で開いたとき、ブラウザが前の画面をそのまま出すことがある。そのときも選択を残さない */
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) clear() }
    window.addEventListener("pageshow", onShow)
    return () => window.removeEventListener("pageshow", onShow)
  }, [])

  const toggle = (label: string) => {
    setCopyState("")
    setPicked((prev) => prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label])
  }
  const chooseSince = (label: string) => {
    setCopyState("")
    setSince((prev) => prev === label ? null : label)
  }

  const memo = picked.length === 0 ? "" :
    ALL.filter((x) => picked.includes(x.label)).map((x) => x.memo).join("") +
    (SINCE.find((x) => x.label === since)?.memo ?? "")

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(memo)
      setCopyState("ok")
    } catch {
      /* コピーが使えないブラウザでは、文を選んだ状態にして、自分でコピーできるようにする */
      const range = document.createRange()
      if (memoRef.current) {
        range.selectNodeContents(memoRef.current)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
      setCopyState("ng")
    }
  }

  const showSafety = () => {
    document.getElementById("tsurasa")?.scrollIntoView({ block: "start" })
  }

  const row = (x: Item) => (
    <Choice key={x.label} label={x.label} on={picked.includes(x.label)} onClick={() => toggle(x.label)} />
  )

  return (
    <ArticleLayout
      title="支援職のこころと体の振り返りシート｜困っていることを選んで、相談で伝える"
      description="眠り、体、気分、仕事のことで、困っていることを選ぶと、相談で伝えるための文にまとまります。点数や診断は出ません。看護師、介護士、福祉職、心理職など、支援の仕事をする方の振り返りシートです。"
      url="https://www.ishizue-counseling.jp/articles/helper-depression-check"
      date="2026-05-18"
      tags={["check", "burnout", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        困っていることを選ぶと、相談で伝えるための文にまとまるシートです。
      </p>
      <p>
        「何がつらいのか、うまく言えない」「相談に行っても、何を話せばいいか分からない」。そんなときに使えます。
      </p>
      <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
        ※「消えてしまいたい」気持ちがあるときは、このシートを使う前に、下の<a href="#tsurasa" className={LINK}>「つらさが強いとき」</a>の案内を確認してください。
      </p>

      <h2>このシートでできること</h2>
      <ul>
        <li>眠り、体、気分、仕事のことで、困っていることを選ぶ</li>
        <li>選んだ内容を、相談で伝えるための文にまとめる</li>
        <li>まとめた文をコピーして、メモとして使う</li>
      </ul>
      <p>
        このシートは、いしずえが独自に作ったものです。研究で確かめられた検査ではありません。病気の診断や、つらさの重さの判定はしません。点数も出ません。
      </p>
      <p>
        このシートで選んだ項目や期間は、いしずえのサーバーやアクセス解析には送信されません。ページを開いている間だけ表示され、開き直すと消えます。コピーした場合は、コピー先の端末に文章が残ることがあります。
      </p>
      <p>使わなくても、相談はできます。</p>

      <h2 id="tsurasa">つらさが強いとき</h2>
      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">命の危険が差し迫っているとき</p>
        <p className="mb-3"><EmergencyText />近くに頼れる人がいれば、そばにいてもらってください。</p>
        <p className="mb-3">「消えてしまいたい」気持ちがあるときは、心療内科・精神科への受診を優先してください。</p>
        <p className="font-medium text-stone-800 mb-1">つらい気持ちを話したいとき</p>
        <p className="mb-1">以下の電話相談は、気持ちを聞いてもらう窓口です。</p>
        <HotlineList ids={["yorisoi", "inochiFree", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
        </HotlineList>
      </div>

      <h2>困っていることを選ぶ</h2>
      <p>当てはまるものだけ選んでください。いくつ選んでも、選ばなくてもかまいません。</p>
      <p>
        「消えてしまいたい」気持ちがあるときは、選ばずに、上の案内を先に確認してください。相談では、その気持ちも伝えてください。
      </p>

      <h3 id="sheet-body">体と眠り</h3>
      <div className="checklist" role="group" aria-labelledby="sheet-body" style={{ margin: "0.75rem 0 0.75rem" }}>
        {BODY.map(row)}
      </div>
      <p className={NOTE}>
        体の病気や飲んでいる薬が関わっていることもあります。薬は自分の判断でやめず、主治医に相談してください。
      </p>

      <h3 id="sheet-mood">気分</h3>
      <div className="checklist" role="group" aria-labelledby="sheet-mood" style={{ margin: "0.75rem 0 0.75rem" }}>
        {MOOD.map(row)}
      </div>

      <h3 id="sheet-work">仕事と休み</h3>
      <div className="checklist" role="group" aria-labelledby="sheet-work" style={{ margin: "0.75rem 0 0.75rem" }}>
        {WORK.map((x) => [
          row(x),
          x.label === AFRAID && (
            <div key="afraid" className={NOTE}>
              <p className="mb-2">
                暴力やハラスメントがあるときは、一人で我慢せず、安全な場所に移ってください。職場に話しにくいときは、外部の相談窓口も利用できます。
              </p>
              <p className="mb-2">
                民間の職場で働く方は、<a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className={LINK}>総合労働相談コーナー</a>に、無料、予約なしで相談できます。受付の曜日や時間は場所によって違うので、先にリンク先で確かめてください。
              </p>
              <p>
                公務員の方は、職種や勤務先によって相談先が異なります。一般職の国家公務員は、人事院または所属府省の人事担当部局等に相談できます。地方公務員は、勤務先の人事担当部局や、人事委員会・公平委員会等に確認してください。公立学校の教員は、教育委員会が相談先となる場合があります。詳しくは、厚生労働省「あかるい職場応援団」の<a href="https://www.no-harassment.mhlw.go.jp/inquiry-counter" target="_blank" rel="noopener noreferrer" className={LINK}>相談窓口の案内</a>で確認してください。
              </p>
            </div>
          ),
          x.label === LIMIT && picked.includes(LIMIT) && (
            <div key="limit" role="status" className="text-xs text-stone-700 leading-relaxed p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
              一人で抱えず、早めに相談してください。命の危険が差し迫っているときや、「消えてしまいたい」気持ちがあるときは、上の<button type="button" onClick={showSafety} className={LINK}>「つらさが強いとき」</button>の案内を先に確認してください。
            </div>
          ),
        ])}
      </div>

      <h3 id="sheet-since">いつごろから（選ばなくてもかまいません）</h3>
      <div className="checklist" role="radiogroup" aria-labelledby="sheet-since" style={{ margin: "0.75rem 0 0.75rem" }}>
        {SINCE.map((x) => (
          <Choice key={x.label} role="radio" label={x.label} on={since === x.label} onClick={() => chooseSince(x.label)} />
        ))}
      </div>

      <h2>相談で伝える文</h2>
      <div className="p-4 rounded-xl bg-white border border-stone-300" aria-live="polite">
        {memo
          ? <p ref={memoRef} id="sheet-memo" className="text-stone-800 leading-[1.9]" style={{ margin: 0 }}>{memo}</p>
          : <p className="text-sm text-stone-600 leading-[1.9]" style={{ margin: 0 }}>選んだ内容が、ここに文になって出ます。選ばなくても、つらいときは相談してかまいません。</p>}
      </div>
      {(memo || since) && (
        <div className="flex flex-wrap gap-3 mt-3">
          {memo && (
            <button type="button" onClick={copy} className={BUTTON} style={{ background: "#2C1F14", borderColor: "#2C1F14", color: "#fff" }}>コピーする</button>
          )}
          <button type="button" onClick={clear} className={`${BUTTON} bg-white border-stone-300 text-stone-700`}>すべて消す</button>
        </div>
      )}
      <p role="status" className="text-xs text-stone-600" style={{ margin: "0.5rem 0 1rem" }}>
        {copyState === "ok" && "コピーしました。"}
        {copyState === "ng" && "コピーできませんでした。上の文を長押しして、コピーしてください。"}
      </p>
      <p>
        この文は、選んだ内容を並べただけのものです。病気かどうかや、つらさの重さは分かりません。メモに貼って、書き足したり、消したりして使ってください。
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
        「受診するほどではないかも」と迷う段階でも、早めに相談してください。このシートで選んだ数が少なくても、相談してかまいません。
      </p>
      <p>職場のことは、上司のほか、産業医や保健師、職場の相談窓口にも話せます。</p>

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
        <li><Link to="/articles/compassion-fatigue-vs-depression" className={LINK}>共感疲労とうつの違い（見分けられないときの考え方と相談の目安）</Link></li>
        <li><Link to="/articles/helper-burnout-vs-depression" className={LINK}>バーンアウトとうつの違い（仕事の燃え尽きとうつで迷うとき）</Link></li>
        <li><Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき？</Link></li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        参考文献：<br />
        World Health Organization（2026）Depressive disorder (depression)（ファクトシート）. <a href="https://www.who.int/en/news-room/fact-sheets/detail/Depression" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://www.who.int/en/news-room/fact-sheets/detail/Depression</a> <br />
        厚生労働省「こころの耳」うつ病. <a href="https://kokoro.mhlw.go.jp/depression" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://kokoro.mhlw.go.jp/depression</a> <br />
        厚生労働省「総合労働相談コーナーのご案内」. <a href="https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html</a> <br />
        厚生労働省「あかるい職場応援団」相談窓口のご案内. <a href="https://www.no-harassment.mhlw.go.jp/inquiry-counter" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 break-all">https://www.no-harassment.mhlw.go.jp/inquiry-counter</a>
      </p>
    </ArticleLayout>
  )
}

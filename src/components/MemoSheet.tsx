import { useEffect, useRef, useState, type ReactNode } from "react"

/**
 * 選んだ項目を、相談で伝える文にまとめる共通部品(2026-12-31)。
 *
 * 守ること
 * - 点数・段階・評価を出さない。選んだ数も出さない。文は、項目の番号順に並べる。
 * - 選んだ項目・数・期間・時刻・コピーしたことを、保存も送信もしない
 *   (計測の関数、localStorage、sessionStorage、履歴の state を使わない)。
 * - 外部リンクは、選んだ項目によって出したり消したりしない(押した記録から、何を選んだかが分かってしまうため)。
 * - 選ぶ欄を <form> で囲まない(アクセス解析の自動計測に、フォームの操作として拾わせないため)。
 * - 安全案内は、この部品の外に、いつも出す(SafetyNotice)。
 */

export type MemoRow =
  | { kind: "item"; label: string; memo: string }
  /** いつも出す文 */
  | { kind: "note"; text: string }
  /** labels のどれかを選んだときだけ出す案内。toSafety なら「つらさが強いとき」へ移るボタンを付ける */
  | { kind: "guide"; labels: string[]; body: (goSafety: ReactNode) => ReactNode }

export type MemoGroup = { id: string; title: string; rows: MemoRow[] }

const SINCE = [
  { label: "ここ数日", memo: "ここ数日のことです。" },
  { label: "数週間前から", memo: "数週間前からです。" },
  { label: "数か月以上前から", memo: "数か月以上前からです。" },
  { label: "はっきりしない", memo: "いつからかは、はっきりしません。" },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"
const NOTE = "text-xs text-stone-700 leading-relaxed p-3.5 rounded-lg bg-stone-50 border border-stone-200"
const BUTTON = "min-h-[44px] px-5 rounded-full text-sm font-medium border"

function Choice({ label, on, onClick, role = "checkbox" }: {
  label: string; on: boolean; onClick: () => void; role?: "checkbox" | "radio"; key?: string
}) {
  return (
    <button type="button" role={role} aria-checked={on} onClick={onClick}
      className={`check-item w-full text-left${on ? " checked" : ""}`}>
      <span className="checkbox" aria-hidden="true"><span className="checkmark" /></span>
      <span className="item-text">{label}</span>
    </button>
  )
}

export function useMemoSheet(groups: MemoGroup[], adjust?: (memo: string, label: string, firstInGroup: boolean) => string) {
  const [picked, setPicked] = useState<string[]>([])
  const [since, setSince] = useState<string | null>(null)
  const [copyState, setCopyState] = useState<"" | "ok" | "ng">("")
  const memoRef = useRef<HTMLParagraphElement>(null)

  const clear = () => { setPicked([]); setSince(null); setCopyState("") }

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

  const body = groups.map((g) => {
    let first = true
    return g.rows.map((row) => {
      if (row.kind !== "item" || !picked.includes(row.label)) return ""
      const out = adjust ? adjust(row.memo, row.label, first) : row.memo
      first = false
      return out
    }).join("")
  }).join("")
  const memo = body && body + (SINCE.find((x) => x.label === since)?.memo ?? "")

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(memo)
      setCopyState("ok")
    } catch {
      /* コピーが使えないブラウザでは、文を選んだ状態にして、自分でコピーできるようにする */
      if (memoRef.current) {
        const range = document.createRange()
        range.selectNodeContents(memoRef.current)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
      setCopyState("ng")
    }
  }

  const goSafety = (
    <button type="button" className={LINK}
      onClick={() => document.getElementById("tsurasa")?.scrollIntoView({ block: "start" })}>「つらさが強いとき」</button>
  )

  /** 選ぶ欄。章の中に置く */
  const choices: ReactNode = (
    <>
      {groups.map((g) => (
        <div key={g.id}>
          <h3 id={g.id}>{g.title}</h3>
          <div className="checklist" role="group" aria-labelledby={g.id} style={{ margin: "0.75rem 0" }}>
            {g.rows.map((row, i) => {
              if (row.kind === "item") return <Choice key={row.label} label={row.label} on={picked.includes(row.label)} onClick={() => toggle(row.label)} />
              if (row.kind === "note") return <p key={i} className={NOTE} style={{ margin: 0 }}>{row.text}</p>
              return row.labels.some((x) => picked.includes(x))
                ? <div key={i} role="status" className={NOTE} style={{ background: "#FFF8E7", borderColor: "#F0E0B0" }}>{row.body(goSafety)}</div>
                : null
            })}
          </div>
        </div>
      ))}
      <h3 id="memo-since">いつごろから（選ばなくてもかまいません）</h3>
      <div className="checklist" role="radiogroup" aria-labelledby="memo-since" style={{ margin: "0.75rem 0" }}>
        {SINCE.map((x) => (
          <Choice key={x.label} role="radio" label={x.label} on={since === x.label}
            onClick={() => { setCopyState(""); setSince((prev) => prev === x.label ? null : x.label) }} />
        ))}
      </div>
    </>
  )

  /** まとまった文と、コピー・消去のボタン */
  const result: ReactNode = (
    <>
      <div className="p-4 rounded-xl bg-white border border-stone-300" aria-live="polite">
        {memo
          ? <p ref={memoRef} id="sheet-memo" className="text-stone-800 leading-[1.9]" style={{ margin: 0 }}>{memo}</p>
          : <p className="text-sm text-stone-600 leading-[1.9]" style={{ margin: 0 }}>選んだ内容が、ここに文になって出ます。選ばなくても、つらいときは相談してください。</p>}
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
    </>
  )

  return { choices, result }
}

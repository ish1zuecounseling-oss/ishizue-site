import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import EmergencyText from "./EmergencyText"
import HotlineList from "./HotlineList"

/**
 * 判定をしない振り返りチェックの共通部品(2026-12-31)。
 * 共感疲労・バーンアウト・感情麻痺のチェックで使う。
 *
 * 守ること
 * - 点数・段階・色分け・選んだ数を出さない。何を選んでも、まわりの表示を変えない。
 * - 選んだ項目・数・割合・時刻を、保存も送信もしない(計測の関数、localStorage、sessionStorage、履歴の state を使わない)。
 * - 安全案内(SafetyNotice)は、選ぶ欄より前に、いつも出す。
 * - 選ぶ欄を <form> で囲まない(アクセス解析の自動計測に、フォームの操作として拾わせないため)。
 */

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

/** 記事の始めに置く、安全案内への誘導 */
export function SafetyLead() {
  return (
    <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200 mt-2">
      ※「消えてしまいたい」気持ちがあるときは、この記事を読み進める前に、下の<a href="#tsurasa" className={LINK}>「つらさが強いとき」</a>の案内を確認してください。
    </p>
  )
}

/** 「つらさが強いとき」の中身。見出し(h2 id="tsurasa")は、記事のほうに書く(目次に出すため) */
export function SafetyNotice() {
  return (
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
  )
}

/** 選ぶ欄。groups に label があるときは、小さな見出しを付ける。前後の文は、何を選んでも変わらない */
export default function ReflectList({ groups }: { groups: { label?: string; items: string[] }[] }) {
  const [picked, setPicked] = useState<string[]>([])

  /* ほかのサイトから「戻る」で開いたとき、ブラウザが前の画面をそのまま出すことがある。そのときも選択を残さない */
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) setPicked([]) }
    window.addEventListener("pageshow", onShow)
    return () => window.removeEventListener("pageshow", onShow)
  }, [])

  const toggle = (text: string) =>
    setPicked((prev) => prev.includes(text) ? prev.filter((x) => x !== text) : [...prev, text])

  const row = (text: string): ReactNode => {
    const on = picked.includes(text)
    return (
      <button key={text} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(text)}
        className={`check-item w-full text-left${on ? " checked" : ""}`}>
        <span className="checkbox" aria-hidden="true"><span className="checkmark" /></span>
        <span className="item-text">{text}</span>
      </button>
    )
  }

  return (
    <>
      <p>
        当てはまるものを選びながら、今の状態を振り返ってください。点数や判定は出ません。病気かどうかや、つらさの重さを判断するものではありません。
      </p>
      <p>
        選んだ項目は、いしずえのサーバーやアクセス解析には送信されません。選択内容はページを開いている間だけ表示され、ページを開き直すと消えます。
      </p>
      {groups.map(({ label, items }, i) => (
        <div key={i} className="checklist" role="group" aria-label={label ?? "当てはまるものを選ぶ"} style={{ margin: "1rem 0" }}>
          {label && <p className="text-xs font-medium text-stone-600 px-1" style={{ margin: "0.5rem 0 0" }}>{label}</p>}
          {items.map(row)}
        </div>
      ))}
      <p>
        <strong>選んだ数が少なくても、相談してください。つらさが強いときや、生活や仕事に支障が出ているときは、期間にかかわらず、待たずに相談してください。</strong>
      </p>
      <p>
        困っていることを、相談で伝える文にまとめたいときは、<Link to="/articles/helper-depression-check" className={LINK}>支援職のこころと体の振り返りシート</Link>を使えます。
      </p>
    </>
  )
}

import type { ReactNode } from "react"
import { ACCEPTING_NEW_CLIENTS } from "../data/siteStatus"

/**
 * 記事の中の「相談の案内」の囲みで、見出しと説明の文を包む部品。
 *
 * - 受付中(siteStatus.ts の ACCEPTING_NEW_CLIENTS が true)は、中身をそのまま出す。
 * - 休止中は、共通の休止の文を出す。記事の文は消さないので、受付を再開すると元の文に戻る。
 *
 * 安全の案内、電話番号、受診の文は、この部品で包まないこと。休止中に見えなくなる。
 * dark … 背景が暗い囲みで使う。
 */
export default function PausedSwap({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  if (ACCEPTING_NEW_CLIENTS) return <>{children}</>
  return (
    <>
      <p className={`text-sm font-medium mb-2 ${dark ? "text-stone-100" : "text-stone-800"}`}>現在、新規のご相談は休止しています。</p>
      <p className={`text-xs leading-relaxed mb-2 ${dark ? "text-stone-400" : "text-stone-600"}`}>一人で抱えるのがつらいときは、職場の信頼できる人や医療機関など、今話せる相手に相談してみてください。</p>
      <p className={`text-xs leading-relaxed mb-4 ${dark ? "text-stone-400" : "text-stone-600"}`}>受付を再開するときは、LINEでお知らせします。</p>
    </>
  )
}

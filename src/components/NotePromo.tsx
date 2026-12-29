// src/components/NotePromo.tsx
// スマホ・タブレットで初めて読む人向けに、LINE登録者限定の「こころノート」を画面の下で小さく知らせるカード
// 読む人の負担にしないための決まり
// ・トップページと記事のページだけ。読む画面はふさがない(背景を暗くしない・スクロールを止めない)
// ・すぐには出さない。記事は半分ほど読んだあと、トップは1画面分ほど見たあと
// ・×かボタンを押した人には、二度と出さない。何も押さなかった人にも、30日あけて、合わせて2回まで
// ・登録している人には出さない。こころノート(LINE版)を開いた人と、LINEから来た人を、このブラウザの中だけで覚える
// ・緊急の連絡先(119番など)を載せている記事や、死別・暴力などの記事には出さない
// ・本文の中のLINEボタンが見えている間は隠す
// パソコンには DesktopLineQr を出すので、こちらは出さない

import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { X } from "lucide-react"
import { LINE_SUBTEXT, PAUSED_LINE_URL } from "../data/siteStatus"

const KEY = "ishizue:note-promo"
const AGAIN_MS = 30 * 86400000
const MAX = 2
export const NOTE_NEWS = "/news/2026-12-29-kokoro-note"

type Memo = { n: number; at: number; done: boolean }

function read(): Memo {
  const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Memo> | null
  return { n: Number(v?.n) || 0, at: Number(v?.at) || 0, done: v?.done === true }
}
/** 覚えておけたら true。覚えておけない環境では、毎回出てしまうのを防ぐため出さない */
function write(m: Memo): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(m)); return true } catch { return false }
}
function allowed(): boolean {
  try {
    const m = read()
    return !m.done && m.n < MAX && Date.now() - m.at > AGAIN_MS
  } catch { return false }
}
/** このブラウザでは、もう出さないことになっているか(登録している人、×やボタンを押した人) */
export function promoDone(): boolean {
  try { return read().done } catch { return false }
}
function finish() {
  try { write({ ...read(), done: true }) } catch { /* noop */ }
}
function track(name: string) {
  try { (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", name) } catch { /* noop */ }
}

/** 緊急の連絡先を載せている記事や、つらい出来事を扱う記事か(登録の案内を出さない) */
export function isSensitivePage(): boolean {
  const title = document.querySelector("h1")?.textContent ?? ""
  if (/死|自殺|自傷|亡くな|看取|暴力|暴言|虐待|トラウマ/.test(title)) return true
  return /119番|110番/.test(document.querySelector("article")?.textContent ?? "")
}

// LINEから開いた人。リッチメニューのリンクには openExternalBrowser が付いている
if (typeof window !== "undefined") {
  try {
    if (/ Line\//i.test(navigator.userAgent) || new URLSearchParams(window.location.search).has("openExternalBrowser")) finish()
  } catch { /* noop */ }
}

export default function NotePromo() {
  const { pathname } = useLocation()
  const [shownOn, setShownOn] = useState("")
  const [lineInView, setLineInView] = useState(false)

  const isHome = pathname === "/"
  const isArticle = /^\/articles\/[^/]+\/?$/.test(pathname)

  // 出してよいときを待つ
  useEffect(() => {
    setShownOn("")
    if (!isHome && !isArticle) return
    if (window.matchMedia?.("(min-width: 1024px) and (pointer: fine)").matches) return
    if (!allowed()) return
    const start = Date.now()
    const check = () => {
      if (Date.now() - start < 15000) return
      const read50 = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight >= 0.5
      if (isHome ? window.scrollY < window.innerHeight : !read50) return
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "")) return
      if (document.querySelector('[role="dialog"]') || lineButtonInView()) return
      stop()
      if (isSensitivePage() || !allowed()) return
      const m = read()
      if (!write({ n: m.n + 1, at: Date.now(), done: false })) return
      setLineInView(false)
      setShownOn(pathname)
      track("note_promo_view")
    }
    const stop = () => window.removeEventListener("scroll", check)
    window.addEventListener("scroll", check, { passive: true })
    return stop
  }, [pathname, isHome, isArticle])

  const show = shownOn !== "" && shownOn === pathname

  // 出ている間、ほかのLINEボタンが見えたら隠す
  useEffect(() => {
    if (!show) return
    const f = () => setLineInView(lineButtonInView())
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [show])

  if (!show || lineInView) return null

  const end = (name: string) => { finish(); setShownOn(""); track(name) }

  return (
    <aside
      aria-label="LINE登録者限定のこころノートのお知らせ"
      data-note-promo
      className="fixed inset-x-3 z-30 mx-auto max-w-md bg-white border border-stone-200 rounded-2xl shadow-lg px-4 pt-3 pb-3"
      style={{ bottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
    >
      <button
        type="button"
        onClick={() => end("note_promo_close")}
        aria-label="閉じる（次からは出しません）"
        className="absolute top-0 right-0 w-11 h-11 flex items-center justify-center text-stone-500"
      >
        <X className="w-5 h-5" />
      </button>
      <p className="text-[11px] font-medium text-[#4f7565] pr-10">LINE登録者限定・無料</p>
      <p className="text-[15px] font-bold text-stone-800 leading-snug pr-10 mt-0.5">1〜2分のセルフケア「こころノート」</p>
      <p className="text-xs text-stone-600 leading-relaxed mt-1">音声でも、文字を読みながらでもできます。</p>
      <div className="flex items-center gap-2 mt-2.5">
        <a
          href={PAUSED_LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => end("note_promo_line_click")}
          className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-full text-sm font-bold text-white"
          style={{ background: "#057a3a" }}
        >
          LINEに登録する
        </a>
        <Link
          to={NOTE_NEWS}
          onClick={() => end("note_promo_more")}
          className="flex-1 min-h-[44px] inline-flex items-center justify-center rounded-full text-sm font-medium text-stone-700 border border-stone-300"
        >
          くわしく見る
        </Link>
      </div>
      <p className="text-[10px] text-stone-500 leading-relaxed mt-2">{LINE_SUBTEXT}</p>
    </aside>
  )
}

function lineButtonInView(): boolean {
  return [...document.querySelectorAll<HTMLElement>('a[href*="lin.ee"]')].some(a => {
    if (a.closest("[data-note-promo]") || a.closest(".fixed")) return false // 上に固定された帯のボタンは数えない
    const r = a.getBoundingClientRect()
    return r.height > 0 && r.bottom > 0 && r.top < window.innerHeight
  })
}

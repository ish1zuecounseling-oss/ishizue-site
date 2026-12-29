// src/components/ArticleRequest.tsx
// 記事一覧の検索が0件のときに出す「読みたい記事をリクエストする」(2026-12)
// ・名前やメールアドレスは聞かない。そのとき検索していた言葉と端末の種類だけを一緒に送る
// ・記事にすることは約束しない(完了の文も「参考にする」まで)
// ・相談の窓口と誤解されないよう、ご意見の入力欄(FeedbackButton)と同じ注意書きを置く
// ・保存先は api/feedback.ts(kind: "request")。一覧は運営ダッシュボードの「ご意見」タブ

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { HotlineInline } from "./HotlineList"

const INK = "#2C1F14"
const SAGE = "#7C9A8A"

function deviceType(): string {
  if (typeof window === "undefined") return "unknown"
  const w = window.innerWidth
  const coarse = window.matchMedia?.("(pointer: coarse)").matches
  if (coarse && w < 768) return "mobile"
  if (coarse) return "tablet"
  return "desktop"
}

/** standalone:検索とは関係なく置くとき(/request)。「見つかりませんでした」の案内を出さず、ボタンだけにする */
export default function ArticleRequest({ query, standalone = false }: { query: string; standalone?: boolean }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState("")
  const [detail, setDetail] = useState("")
  const [website, setWebsite] = useState("") // 機械による送信を見分けるための、見えない欄
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle")
  const [message, setMessage] = useState("")
  const openedAt = useRef(0)
  const sending = useRef(false) // 二重送信を防ぐ(押した直後の連打にも効くよう、状態とは別に持つ)

  useEffect(() => {
    if (!open) return
    openedAt.current = Date.now()
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const start = () => {
    // 送り終えたあとにもう一度開いたときは、新しく書けるように空にする。送信に失敗した内容は残す
    if (status === "done") { setTheme(query.slice(0, 100)); setDetail(""); setStatus("idle") }
    else if (!theme && status !== "error") setTheme(query.slice(0, 100))
    setMessage("")
    setOpen(true)
  }

  const send = async () => {
    if (sending.current) return
    if (theme.trim().length < 2) { setStatus("error"); setMessage("読みたい記事・知りたいテーマを入力してください"); return }
    sending.current = true
    setStatus("sending"); setMessage("")
    try {
      const r = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "request", theme, detail, query: query.slice(0, 100), device: deviceType(), website, elapsed: Date.now() - openedAt.current }),
      })
      const b = (await r.json().catch(() => ({}))) as { ok?: boolean; message?: string }
      if (!r.ok || !b.ok) throw new Error(b.message ?? "送信に失敗しました。時間をおいてもう一度お試しください")
      setStatus("done")
      try { (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "article_request_submit") } catch { /* noop */ }
    } catch (e) {
      setStatus("error"); setMessage(e instanceof Error ? e.message : "送信に失敗しました。時間をおいてもう一度お試しください")
    } finally {
      sending.current = false
    }
  }

  return (
    <>
      <div className={standalone ? "" : "max-w-md mx-auto text-left rounded-2xl p-5 space-y-3"} style={standalone ? undefined : { background: "#fbf7ef", border: "1px solid #ece3d3" }}>
        {!standalone && <>
        <p className="text-sm font-medium" style={{ color: INK }}>お探しの記事は見つかりませんでした。</p>
        <p className="text-[13px] text-stone-600 leading-relaxed">せっかく検索していただいたのに、ごめんなさい。</p>
        <p className="text-[13px] text-stone-600 leading-relaxed">
          もしよろしければ、読みたい記事や知りたいテーマをリクエストしていただけます。
          いただいたリクエストは、今後の記事づくりの参考にさせていただきます。
        </p>
        </>}
        <button type="button" onClick={start}
          className="w-full py-3 rounded-xl text-sm font-medium text-white" style={{ background: INK }}>
          {status === "done" ? "リクエストを送りました(もう一つ送る)" : "読みたい記事をリクエストする"}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-0 sm:p-4" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="読みたい記事をリクエストする"
            className="relative w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-5 max-h-[90vh] overflow-y-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => setOpen(false)} aria-label="閉じる" className="absolute top-3 right-3 p-2 text-stone-400 hover:text-stone-700">
              <X className="w-4 h-4" />
            </button>

            {status === "done" ? (
              <div className="py-6 text-center">
                <svg className="ish-done-circle mx-auto mb-3" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="21" fill="#8FAF9F" />
                  <path d="M14 22.5l5.5 5.5L30 17" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="text-sm font-medium text-stone-800 mb-2">リクエストをお送りいただきありがとうございます。</p>
                <p className="text-xs text-stone-500 leading-relaxed">いただいた声は、今後の記事づくりの参考にさせていただきます。</p>
                <button type="button" onClick={() => setOpen(false)} className="mt-5 px-5 py-2 rounded-lg text-sm border border-stone-300 text-stone-700">閉じる</button>
              </div>
            ) : (
              <>
                <p className="text-sm font-medium text-stone-800 mb-1 pr-8">読みたい記事をリクエストする</p>
                <p className="text-[11px] text-stone-500 leading-relaxed mb-3">
                  匿名で送れます。<strong>返信はできません。</strong>
                </p>
                <p className="text-[11px] text-stone-600 leading-relaxed mb-4 p-2.5 rounded-lg" style={{ background: "#fbf7ef", border: "1px solid #ece3d3" }}>
                  ここではご相談は受け付けていません。つらい気持ちを今すぐ誰かに話したいときは、
                  <HotlineInline id="yorisoi" />や<HotlineInline id="kokoro" />をご利用ください。
                </p>

                <label className="block text-xs text-stone-600 mb-1.5" htmlFor="req-theme">
                  読みたい記事・知りたいテーマ<span className="ml-1 text-[10px] text-red-700">必須</span>
                </label>
                <input
                  id="req-theme"
                  type="text"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value.slice(0, 100))}
                  placeholder="例:夜勤明けに眠れないとき"
                  className="w-full px-3 py-2.5 text-base sm:text-sm rounded-lg border border-stone-200 focus:outline-none focus:border-stone-400"
                />
                <p className="text-[10px] text-stone-400 text-right mb-2">{theme.length}/100</p>

                <label className="block text-xs text-stone-600 mb-1.5" htmlFor="req-detail">
                  補足・具体的に知りたいこと<span className="ml-1 text-[10px] text-stone-400">任意</span>
                </label>
                <textarea
                  id="req-detail"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value.slice(0, 500))}
                  rows={4}
                  placeholder="例:どんな場面で困っているか、どんなことが分かるとよいか"
                  className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-200 focus:outline-none focus:border-stone-400"
                />
                <p className="text-[10px] text-stone-400 text-right">{detail.length}/500</p>

                {/* 見えない欄(人は入力しない) */}
                <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

                <p className="text-[10px] text-stone-400 leading-relaxed mt-1 mb-3">
                  {standalone ? "" : `検索していた言葉(「${query}」)と`}端末の種類(スマホ・パソコンなど)を一緒に送ります。お名前や連絡先は書かないでください。
                </p>

                {status === "error" && <p role="alert" className="text-xs text-red-600 mb-2">{message}</p>}
                <button type="button" onClick={send} disabled={status === "sending"}
                  className="w-full py-2.5 rounded-lg text-sm font-medium text-white disabled:opacity-60" style={{ background: INK }}>
                  {status === "sending" ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <svg className="ish-spinner" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <circle cx="7" cy="7" r="5.5" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
                        <path d="M7 1.5a5.5 5.5 0 0 1 5.5 5.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      送信中…
                    </span>
                  ) : status === "error" ? "もう一度送信する" : "送信する"}
                </button>
                <button type="button" onClick={() => setOpen(false)} className="w-full mt-2 py-2 text-xs" style={{ color: SAGE }}>閉じる</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

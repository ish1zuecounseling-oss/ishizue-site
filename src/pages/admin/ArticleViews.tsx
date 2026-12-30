// src/pages/admin/ArticleViews.tsx
// 運営者用 — 記事ごとの閲覧数(GA4 から取得)
// ルーティング: <Route path="/admin/views" element={<ArticleViews />} />
// データ取得: /api/article-views(閲覧キーがないと数字は返らない)

import { useEffect, useMemo, useState } from "react"
import { adminFetch } from "../../lib/adminFetch"
import { Helmet } from "react-helmet-async"
import { articles } from "../../data/articles"
import { RENEWED_ARTICLES } from "../../data/renewedArticles"

const KEY_STORAGE = "ishizue_views_key"
const SAGE = "#8FB09F"
const INK = "#EDE3D6"
const DARK_CSS = "html,body{background:#1F1812}.ish-skel{background:linear-gradient(90deg,#3A2D22 25%,#4C3D30 50%,#3A2D22 75%);background-size:200% 100%}" // この画面を開いている間だけ効く

type ApiRow = { path: string; views: number; users: number; engagementSec: number; prevViews: number }
type ApiResult = { days: number; fetchedAt: string; rows: ApiRow[] }
type Row = ApiRow & { title: string; date: string; thinker: boolean; check: boolean; renewedAt: string }
type SortKey = "views" | "change" | "date"
type Scope = "all" | "normal" | "check" | "thinker" | "renewed"
/** 閲覧0の一覧での、リニューアル済み/前の絞り込み */
type ZeroFilter = "all" | "done" | "notyet"
type DailyResult = { mode: "daily"; start: string; fetchedAt: string; rows: { path: string; date: string; views: number }[] }
/** リニューアル前後の比較:リニューアル当日を除き、翌日〜昨日(N日)と、前日までの同じN日を比べる。最長90日 */
type Renewal = { days: number; before: number; after: number }

const RENEWED = new Map(RENEWED_ARTICLES.map((r) => [r.path, r.renewedAt]))
const COMPARE_MAX_DAYS = 90

/** セルフチェックの記事か。記事一覧(Articles.tsx)の「セルフチェック」と同じ範囲にする。
 *  URL が -check で終わる(または -check- を含む)ものと、名前に check が付かない3本 */
const CHECK_EXTRA = new Set([
  "/articles/helper-boundary-board",
  "/articles/helper-jdr-balance",
  "/articles/helper-mabi-radar",
])
function isCheckPath(path: string): boolean {
  return /-check(-|$)/.test(path) || CHECK_EXTRA.has(path)
}

/** 日本時間の今日から n 日ずらした日付(YYYY-MM-DD) */
function jstDate(offsetDays: number, from?: string): string {
  const base = from ? Date.parse(from + "T00:00:00Z") : Date.parse(new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10) + "T00:00:00Z")
  return new Date(base + offsetDays * 86400_000).toISOString().slice(0, 10)
}
function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400_000)
}
/** リニューアル日から、比べる2つの期間を決める */
function renewalWindow(renewedAt: string) {
  const yesterday = jstDate(-1)
  const days = Math.min(COMPARE_MAX_DAYS, Math.max(0, daysBetween(renewedAt, yesterday)))
  return {
    days,
    afterFrom: jstDate(1, renewedAt), afterTo: jstDate(days, renewedAt),
    beforeFrom: jstDate(-days, renewedAt), beforeTo: jstDate(-1, renewedAt),
  }
}
/** 前後の比較のラベル(前が0のときは「新規」ではなく「前は0」と出す) */
function renewalLabel(after: number, before: number): { text: string; color: string } {
  if (before === 0 && after > 0) return { text: "前は0", color: "#93C3E6" }
  return changeLabel(after, before)
}
function fmtAvg(n: number): string {
  return n >= 10 ? String(Math.round(n)) : (Math.round(n * 10) / 10).toFixed(1)
}

function readKey(): string {
  try { return localStorage.getItem(KEY_STORAGE) ?? "" } catch { return "" }
}
function saveKey(k: string) {
  try { k ? localStorage.setItem(KEY_STORAGE, k) : localStorage.removeItem(KEY_STORAGE) } catch { /* noop */ }
}

function fmtTime(sec: number): string {
  if (!isFinite(sec) || sec <= 0) return "—"
  const total = Math.round(sec)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, "0")}`
}

function changeLabel(cur: number, prev: number): { text: string; color: string } {
  if (prev === 0 && cur === 0) return { text: "—", color: "#B9A998" }
  if (prev === 0) return { text: "新規", color: "#93C3E6" }
  const pct = Math.round(((cur - prev) / prev) * 100)
  if (pct === 0) return { text: "±0%", color: "#B9A998" }
  return pct > 0 ? { text: `+${pct}%`, color: "#8CCBA3" } : { text: `${pct}%`, color: "#EF9E8E" }
}

function KeyGate({ onSubmit, error }: { onSubmit: (k: string) => void; error: string }) {
  const [v, setV] = useState("")
  return (
    <div className="min-h-screen flex items-center justify-center px-5" style={{ background: "#1F1812", color: INK, colorScheme: "dark" }}>
      <style>{DARK_CSS}</style>
      <div className="w-full max-w-xs space-y-3">
        <p className="text-sm text-[#CBBDAC]">運営者用ページです。閲覧キーを入力してください。</p>
        <input
          type="password" value={v} autoFocus
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && v) onSubmit(v) }}
          className="w-full px-3 py-2.5 rounded-xl border border-[#6A5646] text-sm bg-[#2C221A] focus:outline-none"
          placeholder="閲覧キー"
        />
        {error && <p className="text-xs text-[#EF9E8E]">{error}</p>}
        <button onClick={() => v && onSubmit(v)} className="w-full py-2.5 rounded-xl text-sm text-[#1B1510]" style={{ background: SAGE }}>開く</button>
      </div>
    </div>
  )
}

export default function ArticleViews() {
  const [key, setKey] = useState(readKey)
  const [days, setDays] = useState(28)
  const [data, setData] = useState<ApiResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [scope, setScope] = useState<Scope>("all")
  const [sort, setSort] = useState<SortKey>("views")
  const [q, setQ] = useState("")
  const [zeroOnly, setZeroOnly] = useState(false)
  const [zeroFilter, setZeroFilter] = useState<ZeroFilter>("all")
  const [daily, setDaily] = useState<DailyResult | null>(null)
  const [dailyLoading, setDailyLoading] = useState(false)
  const [dailyError, setDailyError] = useState("")

  useEffect(() => {
    if (!key) return
    let alive = true
    setLoading(true)
    setError("")
    adminFetch(`/api/article-views?days=${days}`, { headers: { "x-admin-key": key } }, "article-views")
      .then(async (r) => {
        const body = await r.json().catch(() => ({}))
        if (r.status === 401) { saveKey(""); if (alive) { setKey(""); setError("閲覧キーが違います") } return }
        if (!r.ok) throw new Error(body.message ?? `エラー(${r.status})`)
        saveKey(key)
        if (alive) setData(body as ApiResult)
      })
      .catch((e) => { if (alive) setError(e instanceof Error ? e.message : "取得に失敗しました") })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [key, days])

  // リニューアル前後の比較用に、日ごとの閲覧数を取る(「リニューアル」を選んだときだけ・1回だけ)
  useEffect(() => {
    if (!key || scope !== "renewed" || daily || !RENEWED_ARTICLES.length) return
    let alive = true
    const start = RENEWED_ARTICLES.map((r) => renewalWindow(r.renewedAt).beforeFrom).sort()[0]
    const paths = RENEWED_ARTICLES.map((r) => r.path).join(",")
    setDailyLoading(true)
    setDailyError("")
    adminFetch(`/api/article-views?mode=daily&start=${start}&paths=${encodeURIComponent(paths)}`, { headers: { "x-admin-key": key } }, "article-views-daily")
      .then(async (r) => {
        const body = await r.json().catch(() => ({}))
        if (r.status === 401) { saveKey(""); if (alive) { setKey(""); setError("閲覧キーが違います") } return }
        if (!r.ok) throw new Error(body.message ?? `エラー(${r.status})`)
        if (alive) setDaily(body as DailyResult)
      })
      .catch((e) => { if (alive) setDailyError(e instanceof Error ? e.message : "前後の比較を取得できませんでした") })
      .finally(() => { if (alive) setDailyLoading(false) })
    return () => { alive = false }
  }, [key, scope, daily])

  // 記事ごとの、リニューアル前後の閲覧数
  const renewal = useMemo(() => {
    const out = new Map<string, Renewal>()
    if (!daily) return out
    for (const r of RENEWED_ARTICLES) {
      const w = renewalWindow(r.renewedAt)
      let before = 0, after = 0
      for (const d of daily.rows) {
        if (d.path !== r.path) continue
        if (d.date >= w.afterFrom && d.date <= w.afterTo) after += d.views
        else if (d.date >= w.beforeFrom && d.date <= w.beforeTo) before += d.views
      }
      out.set(r.path, { days: w.days, before: w.days ? before : 0, after: w.days ? after : 0 })
    }
    return out
  }, [daily])

  // サイトの全記事と GA4 の数字を突き合わせる(閲覧0の記事も出す)
  const rows: Row[] = useMemo(() => {
    const byPath = new Map<string, ApiRow>((data?.rows ?? []).map((r) => [r.path, r]))
    return articles
      .filter((a) => a.path.startsWith("/articles/"))
      .map((a) => {
        const r = byPath.get(a.path)
        return {
          path: a.path,
          title: a.title,
          date: (a as { updatedAt?: string }).updatedAt ?? "",
          thinker: a.path.startsWith("/articles/thinker-"),
          check: isCheckPath(a.path),
          renewedAt: RENEWED.get(a.path) ?? "",
          views: r?.views ?? 0,
          users: r?.users ?? 0,
          engagementSec: r?.engagementSec ?? 0,
          prevViews: r?.prevViews ?? 0,
        }
      })
  }, [data])

  // 絞り込み(閲覧0の切り替え前)。合計や閲覧0の本数はこちらで数える
  const base = useMemo(() => {
    const kw = q.trim()
    const list = rows.filter((r) =>
      (scope === "all" || (scope === "renewed" ? !!r.renewedAt : scope === "thinker" ? r.thinker : scope === "check" ? r.check : !r.thinker && !r.check)) &&
      (!kw || r.title.includes(kw) || r.path.includes(kw))
    )
    const diff = (r: Row) => r.views - r.prevViews
    return list.sort((a, b) =>
      sort === "views" ? b.views - a.views :
      sort === "change" ? diff(b) - diff(a) :
      b.date.localeCompare(a.date)
    )
  }, [rows, scope, sort, q])

  const shown = useMemo(
    () => zeroOnly
      ? base.filter((r) => r.views === 0 && (zeroFilter === "all" || (zeroFilter === "done") === !!r.renewedAt))
      : base,
    [base, zeroOnly, zeroFilter]
  )

  // 表示中の一覧をCSVで保存(Excelで文字化けしないようBOM付き)
  const downloadCsv = () => {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
    const header = ["path", "title", "views", "prev_views", "users", "avg_engagement_sec", "date", "thinker", "renewed_at", "renewal_days", "renewal_before", "renewal_after", "self_check"]
    const lines = shown.map((r) => {
      const rn = renewal.get(r.path)
      return [
        r.path, r.title, r.views, r.prevViews, r.users,
        r.users ? Math.round(r.engagementSec / r.users) : 0, r.date, r.thinker ? 1 : 0,
        r.renewedAt, rn ? rn.days : "", rn ? rn.before : "", rn ? rn.after : "", r.check ? 1 : 0,
      ].map(esc).join(",")
    })
    const blob = new Blob(["\uFEFF" + [header.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `article-views-${days}d${zeroOnly ? (zeroFilter === "all" ? "-zero" : `-zero-${zeroFilter}`) : ""}-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!key) return <KeyGate onSubmit={(k) => setKey(k)} error={error} />

  const total = base.reduce((n, r) => n + r.views, 0)
  const prevTotal = base.reduce((n, r) => n + r.prevViews, 0)
  const zero = base.filter((r) => r.views === 0).length
  const zeroDone = base.filter((r) => r.views === 0 && r.renewedAt).length
  const totalChange = changeLabel(total, prevTotal)
  const checkCount = rows.filter((r) => r.check).length
  // リニューアルした記事の合計(記事ごとに、それぞれの前後N日を足す)
  const renewedShown = base.filter((r) => r.renewedAt)
  const rnTotal = renewedShown.reduce((acc, r) => {
    const rn = renewal.get(r.path)
    if (rn && rn.days > 0) { acc.before += rn.before; acc.after += rn.after; acc.n++ }
    return acc
  }, { before: 0, after: 0, n: 0 })

  const chip = (active: boolean) =>
    active ? { background: SAGE, color: "#2C221A", borderColor: SAGE } : { borderColor: "#6A5646", color: "#CBBDAC" }

  return (
    <div className="min-h-screen" style={{ background: "#1F1812", color: INK, colorScheme: "dark" }}>
      <style>{DARK_CSS}</style>
      <Helmet>
        <title>記事の閲覧数(運営者用)</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] tracking-[0.2em] text-[#B9A998]">記事の閲覧数 ｜ 運営者用</p>
          <button onClick={() => { saveKey(""); setKey(""); setData(null) }} className="text-[11px] text-[#B9A998] underline">キーを消す</button>
        </div>

        {/* 期間 */}
        <div className="flex gap-2 mb-3 text-xs">
          {[7, 28, 90].map((d) => (
            <button key={d} onClick={() => setDays(d)} className="px-3 py-1.5 rounded-full border" style={chip(days === d)}>
              直近{d}日
            </button>
          ))}
        </div>

        {/* 合計 */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-[#2C221A] rounded-xl border border-[#4C3D30] p-3">
            <p className="text-[10px] text-[#B9A998]">閲覧数(合計)</p>
            <p className="text-lg font-medium" style={{ color: INK }}>{loading ? <span className="ish-skel" aria-label="読み込み中" /> : total.toLocaleString()}</p>
          </div>
          <div className="bg-[#2C221A] rounded-xl border border-[#4C3D30] p-3">
            <p className="text-[10px] text-[#B9A998]">前の{days}日との比較</p>
            <p className="text-lg font-medium" style={{ color: totalChange.color }}>{loading ? <span className="ish-skel" aria-label="読み込み中" /> : totalChange.text}</p>
          </div>
          <button
            onClick={() => { setZeroOnly((v) => !v); setZeroFilter("all") }}
            className="text-left rounded-xl border p-3"
            style={zeroOnly ? { background: `${SAGE}33`, borderColor: SAGE } : { background: "#2C221A", borderColor: "#4C3D30" }}
          >
            <p className="text-[10px] text-[#B9A998]">閲覧0の記事{zeroOnly ? "(表示中)" : "(押すと一覧)"}</p>
            <p className="text-lg font-medium" style={{ color: INK }}>{loading ? <span className="ish-skel" aria-label="読み込み中" /> : `${zero}本`}</p>
          </button>
        </div>

        {/* 絞り込み・並べ替え */}
        <input
          type="search" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="タイトルで絞り込む(例:燃え尽き)"
          className="w-full px-3 py-2.5 rounded-xl border border-[#6A5646] bg-[#2C221A] text-sm mb-2 focus:outline-none"
        />
        <div className="flex flex-wrap gap-1.5 mb-2 text-xs">
          {([["all", "すべて"], ["normal", "通常の記事"], ["check", `セルフチェック(${checkCount})`], ["thinker", "偉人・学者"], ["renewed", `リニューアル(${RENEWED_ARTICLES.length})`]] as [Scope, string][]).map(([v, l]) => (
            <button key={v} onClick={() => setScope(v)} className="px-3 py-1 rounded-full border" style={chip(scope === v)}>{l}</button>
          ))}
        </div>
        {zeroOnly && (
          <div className="flex flex-wrap gap-1.5 mb-2 text-xs items-center">
            <span className="text-[#B9A998]">閲覧0:</span>
            {([["all", `すべて(${zero})`], ["done", `リニューアル済み(${zeroDone})`], ["notyet", `リニューアル前(${zero - zeroDone})`]] as [ZeroFilter, string][]).map(([v, l]) => (
              <button key={v} onClick={() => setZeroFilter(v)} className="px-3 py-1 rounded-full border" style={chip(zeroFilter === v)}>{l}</button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-1.5 mb-4 text-xs items-center">
          <span className="text-[#B9A998]">並べ替え:</span>
          {([["views", "閲覧数"], ["change", "増えた順"], ["date", "新しい記事"]] as [SortKey, string][]).map(([v, l]) => (
            <button key={v} onClick={() => setSort(v)} className="px-3 py-1 rounded-full border" style={chip(sort === v)}>{l}</button>
          ))}
          <span className="ml-auto text-[#B9A998]">{shown.length}本</span>
          <button onClick={downloadCsv} disabled={!data || loading} className="px-3 py-1 rounded-full border" style={{ borderColor: "#6A5646", color: "#CBBDAC", opacity: !data || loading ? 0.4 : 1 }}>
            CSVで保存
          </button>
        </div>

        {error && <p className="text-sm text-[#EF9E8E] mb-3">{error}</p>}

        {/* リニューアル前後の比較(「リニューアル」を選んだときだけ) */}
        {scope === "renewed" && (
          <div className="bg-[#2C221A] rounded-xl border border-[#4C3D30] p-3 mb-4">
            <p className="text-[11px] text-[#B9A998] mb-1">リニューアル前後の比較(上の期間ボタンとは別の数え方)</p>
            {dailyLoading ? (
              <p className="text-sm"><span className="ish-skel" aria-label="読み込み中" /></p>
            ) : dailyError ? (
              <p className="text-xs text-[#EF9E8E]">{dailyError}</p>
            ) : daily ? (
              rnTotal.n ? (
                <p className="text-sm" style={{ color: INK }}>
                  前 {rnTotal.before.toLocaleString()} → 後 {rnTotal.after.toLocaleString()}
                  <span className="text-xs ml-2" style={{ color: renewalLabel(rnTotal.after, rnTotal.before).color }}>{renewalLabel(rnTotal.after, rnTotal.before).text}</span>
                  <span className="text-[10px] text-[#B9A998] ml-2">(比べられる{rnTotal.n}本の合計)</span>
                </p>
              ) : (
                <p className="text-xs text-[#B9A998]">まだ比べられる記事がありません(リニューアルの翌日以降の数字が必要です)。</p>
              )
            ) : null}
            <p className="text-[10px] text-[#B9A998] mt-1.5 leading-relaxed">
              記事ごとに、リニューアルした日の翌日から昨日までのN日間(後)と、その日の前日までの同じN日間(前)を比べます。リニューアル当日は含めません。N日は最長{COMPARE_MAX_DAYS}日。日数が少ないうちは、曜日や季節の影響が大きいので参考程度に見てください。
            </p>
          </div>
        )}

        {/* 一覧 */}
        <div className="space-y-2">
          {shown.map((r, i) => {
            const ch = changeLabel(r.views, r.prevViews)
            return (
              <div key={r.path} className="bg-[#2C221A] rounded-xl border border-[#4C3D30] px-3 py-2.5">
                <div className="flex items-start gap-3">
                  <span className="text-[11px] text-[#B9A998] w-6 flex-shrink-0 pt-0.5 text-right">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <a href={r.path} target="_blank" rel="noopener noreferrer" className="block text-[13px] leading-snug hover:underline" style={{ color: INK }}>
                      {r.title}
                    </a>
                    {zeroOnly && (
                      <span
                        className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] border"
                        style={r.renewedAt ? { background: `${SAGE}33`, borderColor: SAGE, color: "#BFD6CA" } : { background: "#2C221A", borderColor: "#6A5646", color: "#CBBDAC" }}
                      >
                        {r.renewedAt ? "リニューアル済み" : "リニューアル前"}
                      </span>
                    )}
                    <p className="text-[10px] text-[#B9A998] mt-1">
                      公開/更新 {r.date || "—"} ／ 閲覧者 {r.users.toLocaleString()} ／ 平均閲覧時間 {fmtTime(r.users ? r.engagementSec / r.users : 0)}
                      {r.renewedAt && <> ／ <span style={{ color: SAGE }}>リニューアル {r.renewedAt}</span></>}
                    </p>
                    {r.renewedAt && scope === "renewed" && (() => {
                      const rn = renewal.get(r.path)
                      if (dailyLoading || !rn) return null
                      if (!rn.days) return <p className="text-[10px] text-[#B9A998] mt-0.5">前後の比較:翌日以降の数字がまだありません</p>
                      const ch2 = renewalLabel(rn.after, rn.before)
                      return (
                        <p className="text-[10px] mt-0.5" style={{ color: "#CBBDAC" }}>
                          前後{rn.days}日:前 {rn.before} → 後 {rn.after}(1日平均 {fmtAvg(rn.before / rn.days)} → {fmtAvg(rn.after / rn.days)})
                          <span className="ml-1" style={{ color: ch2.color }}>{ch2.text}</span>
                        </p>
                      )
                    })()}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium" style={{ color: INK }}>{loading ? <span className="ish-skel" aria-label="読み込み中" /> : r.views.toLocaleString()}</p>
                    <p className="text-[10px]" style={{ color: ch.color }}>{loading ? "" : ch.text}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {data && (
          <p className="text-[10px] text-[#B9A998] mt-4">
            GA4から取得:{new Date(data.fetchedAt).toLocaleString("ja-JP")} ／ 期間は昨日までの{data.days}日間。比較は、その直前の同じ日数との比較です。
          </p>
        )}
      </div>
    </div>
  )
}

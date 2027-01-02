/**
 * scripts/verifySafetyNotice.ts — 「つらいときの相談先」の共通の案内が、決めたとおりに記事に入っているかを、公開前に確かめる。違えば公開を止める。
 *
 * どの記事に出すかは data/safety-notice.csv で決める。記事を足したときは、1行足す。
 *
 *   出す       … 共通の部品(src/components/SafetyContact.tsx)を、見える所に1か所だけ置く
 *   記事の文   … 同じ相談先を、記事の文の中にもう書いている(重ねない)
 *   出さない   … つらさを主に扱わない、または別の形で相談先を案内している
 */
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parse } from "parse5"

const CSV = "data/safety-notice.csv"
const PAGES = "dist/articles"
const KINDS = ["出す", "記事の文", "出さない"]
const HEAD = "受診できない時間帯や、まず誰かに話したいときは"
const TEL = "tel:0120279338"

type Node = { nodeName: string; value?: string; attrs?: { name: string; value: string }[]; childNodes?: Node[] }
const text = (n: Node): string => n.nodeName === "#text" ? n.value ?? "" : (n.childNodes ?? []).map(text).join("")
const attr = (n: Node, name: string) => n.attrs?.find((a) => a.name === name)?.value

const errors: string[] = []
const kinds = new Map<string, string>()
const rows = readFileSync(CSV, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).slice(1).filter((l) => l.trim())
for (const row of rows) {
  const [page, kind] = row.split(",").map((v) => v.trim())
  if (kinds.has(page)) errors.push(`${page} … ${CSV} に2行あります`)
  if (!KINDS.includes(kind)) errors.push(`${page} … 分類「${kind ?? ""}」は使えません(${KINDS.join("・")} のどれか)`)
  kinds.set(page, kind)
}

const pages = readdirSync(PAGES).filter((p) => existsSync(join(PAGES, p, "index.html")))
if (pages.length === 0) errors.push("記事のページが1つもありません")
for (const page of pages) {
  const kind = kinds.get(page)
  if (!kind) { errors.push(`${page} … 分類がありません。${CSV} に「${page},分類」を1行足してください(${KINDS.join("・")} のどれか)`); continue }
  let open = 0, closed = 0, tel = 0
  const walk = (n: Node, hidden: boolean) => {
    const h = hidden || n.nodeName === "details" || attr(n, "hidden") !== undefined
    if (n.nodeName === "p" && text(n).startsWith(HEAD)) { if (h) closed++; else open++ }
    if (n.nodeName === "a" && attr(n, "href") === TEL && !h) tel++
    n.childNodes?.forEach((c) => walk(c, h))
  }
  walk(parse(readFileSync(join(PAGES, page, "index.html"), "utf8")) as unknown as Node, false)
  if (closed) errors.push(`${page} … 共通の案内が、閉じた中にあります`)
  if (kind === "出す" && open !== 1) errors.push(`${page} … 「出す」なのに、見える所の共通の案内が${open}か所です(1か所にしてください)`)
  if (kind === "出さない" && open) errors.push(`${page} … 「出さない」なのに、共通の案内があります`)
  if (kind === "記事の文" && (open || !tel)) errors.push(`${page} … 「記事の文」なのに、${open ? "共通の案内が重なっています" : "相談先の番号が見える所にありません"}`)
}

if (errors.length) {
  console.error(`❌ verifySafetyNotice: ${errors.length}件`)
  errors.forEach((e) => console.error("  - " + e))
  process.exit(1)
}
const gone = [...kinds.keys()].filter((p) => !pages.includes(p))
if (gone.length) console.log(`(お知らせ) ${CSV} にあって、ページがないもの: ${gone.join(", ")}`)
const count = (k: string) => pages.filter((p) => kinds.get(p) === k).length
console.log(`✅ verifySafetyNotice: ${pages.length}記事(${KINDS.map((k) => k + count(k)).join("、")})`)

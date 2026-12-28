/**
 * middleware.ts — こころノート(LINE版)の関所。「確認ずみの印」がない人を、入口へ案内する
 *
 * 対象は LINE 版の1ページだけ。サブスク版・利用ガイド・記録を守るページ・記事には関わらない。
 * 保存先(Upstash)は使わない。印を確かめるだけなので、保存先やLINEが止まっていても、確認ずみの人は開ける。
 */
import { next } from "@vercel/functions"
import { passOk } from "./api/_note-gate/pass.js"

export const config = { runtime: "nodejs", matcher: ["/kokoro-note-line.html"] }

const PRIVATE = { "Cache-Control": "private, no-store" } // 途中の控え(キャッシュ)から、印のない人に出さない

export default function middleware(req: Request): Response {
  if (passOk(req.headers.get("cookie"))) return next({ headers: PRIVATE })
  return new Response(null, { status: 302, headers: { Location: "/note-iriguchi.html", ...PRIVATE } })
}

/**
 * scripts/verifyNoteGate.ts — こころノート(LINE版)の友だち確認が動く状態かを、公開前に確かめる。違えば公開を止める。
 *
 *  1. 設定もれ(このまま公開すると、全員が入れなくなるもの)がないか
 *  2. 鍵の受け取りと関所を実際に動かし、決めたとおりに通す・断るか
 *  3. 2つのページの、通信の制限の指定(CSP)が、<head> の中で最初のプログラムより前にあり、中身と合うか
 */
import { createHash, createPublicKey, generateKeyPairSync, randomBytes, sign } from "node:crypto"
import { readFileSync } from "node:fs"
import { Readable } from "node:stream"
import { parse } from "parse5"

process.exitCode = 1 // 最後まで終わったときだけ 0 にする
const errors: string[] = []
const check = (ok: boolean, message: string) => { if (!ok) errors.push(message) }

// 1. 設定もれ(本番の公開のときだけ見る)
if (process.env.VERCEL_ENV === "production") {
  check((process.env.NOTE_PASS_SECRET ?? "").length >= 32, "環境変数 NOTE_PASS_SECRET がないか、32文字より短いです")
  try { createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x: process.env.NOTE_KEY_PUB ?? "" }, format: "jwk" }) } catch { check(false, "環境変数 NOTE_KEY_PUB(確認ページの公開鍵)がないか、読めません") }
}

async function run() {
  // 2. 動き(この中だけで使う鍵と秘密に差し替える)
  const pair = generateKeyPairSync("ed25519")
  Object.assign(process.env, { NOTE_KEY_PUB: pair.publicKey.export({ format: "jwk" }).x, NOTE_PASS_SECRET: randomBytes(32).toString("hex") })
  delete process.env.NOTE_ORIGIN
  const enter = (await import("../api/note-enter.js")).default
  const gate = await import("../middleware.js")
  const SITE = "https://www.ishizue-counseling.jp"
  const NOTE = "/kokoro-note-line.html"
  const make = (sec = 600, priv = pair.privateKey) => {
    const b = Math.floor(Date.now() / 1000) + sec + "." + randomBytes(16).toString("base64url")
    return b + "." + sign(null, Buffer.from("note-key-v1|" + b), priv).toString("base64url")
  }
  const send = async (raw: string, more: Record<string, string> = {}) => {
    const out = { status: 0, cookie: "", result: "" }
    const res = {
      status: (c: number) => { out.status = c; return res },
      json: (b: unknown) => { out.result = (b as { result: string }).result },
      setHeader: (n: string, v: string) => { if (n === "Set-Cookie") out.cookie = v },
    }
    const req = Object.assign(Readable.from([Buffer.from(raw)]), { method: "POST", headers: { origin: SITE, "content-type": "application/json", ...more } })
    await enter(req, res)
    return out
  }
  const key = (k: unknown) => JSON.stringify({ key: k })

  const good = await send(key(make()))
  check(good.result === "ok" && /^__Host-note_pass=[\w.-]+; Path=\/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax$/.test(good.cookie), "本物の鍵で、30日の印が付きません")
  const cookie = good.cookie.split(";")[0]
  for (const [why, k] of [["空", ""], ["でたらめ", "x"], ["時間切れ", make(-1)], ["期限が先すぎる", make(700)], ["別の鍵で署名", make(600, generateKeyPairSync("ed25519").privateKey)], ["余計な文字", make() + "x"]]) {
    const o = await send(key(k))
    check(o.result !== "ok" && o.cookie === "", "断るはずの鍵を通しています: " + why)
  }
  for (const [why, raw, more] of [["よそのサイトから", key(make()), { origin: "https://example.com" }], ["JSON ではない", key(make()), { "content-type": "text/plain" }], ["大きすぎる", JSON.stringify({ key: make(), x: "a".repeat(2000) }), {}], ["壊れた本文", "{", {}]] as [string, string, Record<string, string>][]) {
    const o = await send(raw, more)
    check(o.status === 400 && o.cookie === "", "断るはずのものを受け取っています: " + why)
  }
  check((await send(key(make(-1)), { cookie })).result === "already", "確認ずみの人が、時間切れの鍵で入れません")

  const go = async (c: string) => await gate.default(new Request(SITE + NOTE, { headers: c ? { cookie: c } : {} }))
  check(JSON.stringify(gate.config.matcher) === JSON.stringify([NOTE]), "関所の対象は、LINE版の1ページだけにしてください")
  check((await go(cookie)).headers.get("x-middleware-next") === "1", "確認ずみの人に、LINE版が開きません")
  for (const c of ["", "__Host-note_pass=1", cookie.slice(0, -4) + (cookie.endsWith("AAAA") ? "BBBB" : "AAAA")]) {
    const r = await go(c)
    check(r.status === 302 && r.headers.get("location") === "/note-iriguchi.html", "印がない人・偽の印の人に、LINE版が開きます")
  }

  // 3. ページ(ブラウザと同じ読み方で、タグの並びを調べる)
  type N = { tagName?: string; attrs?: { name: string; value: string }[]; childNodes?: N[]; value?: string }
  const flat = (n: N): N[] => [n, ...(n.childNodes ?? []).flatMap(flat)]
  for (const f of ["public/note-iriguchi.html", "public/note-enter.html"]) {
    const h = readFileSync(f, "utf-8")
    const all = flat(parse(h) as unknown as N).filter((n) => n.tagName)
    const attr = (n: N, name: string) => n.attrs?.find((a) => a.name === name)?.value ?? ""
    const csp = all.filter((n) => n.tagName === "meta" && attr(n, "http-equiv").toLowerCase() === "content-security-policy")
    const parts = all.filter((n) => n.tagName === "script" || n.tagName === "style")
    const inHead = all.filter((n) => n.tagName === "head").flatMap(flat)
    check(csp.length === 1 && inHead.includes(csp[0]) && all.indexOf(csp[0]) < all.indexOf(parts[0]), f + ": 通信の制限の指定が、<head> の中の、最初のプログラムより前に、1つだけになっていません")
    check(parts.every((n) => !n.attrs?.length), f + ": <script>・<style> に属性があります(外からの読み込みなど)")
    const hash = (tag: string) => parts.filter((n) => n.tagName === tag).map((n) => "'sha256-" + createHash("sha256").update((n.childNodes ?? []).map((c) => c.value ?? "").join("")).digest("base64") + "'").join(" ")
    const want = "default-src 'none'; script-src " + hash("script") + "; style-src " + hash("style") + "; connect-src 'self'; form-action 'none'; base-uri 'none'"
    check(csp.length === 1 && attr(csp[0], "content") === want, f + ": 通信の制限の指定が、中身と合いません。正しい指定: " + want)
    check(!h.includes("__LIFF_ID__"), f + ": LINEの確認ページの番号(LIFF ID)が入っていません")
  }
}

run().catch((e) => { errors.push("検査が途中で止まりました: " + String(e)) }).then(() => {
  if (errors.length) {
    console.error("❌ verifyNoteGate: " + errors.length + " 件\n" + errors.map((e) => "   - " + e).join("\n"))
    process.exit(1)
  }
  console.log("✅ verifyNoteGate: 友だち確認は決めたとおり")
  process.exitCode = 0
})

/**
 * こころノート(LINE版)の友だち確認:30日間の「確認ずみの印」(Cookie)を作る・見分ける。
 * 印に入るのは、期限とランダムな文字だけ。LINEの名前やIDは入らない。書き換えると無効になる。
 * 保存先(Upstash)は使わない。
 *
 * 必要な環境変数:NOTE_PASS_SECRET(この用途だけの秘密。32文字以上)
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto"

const NAME = "__Host-note_pass"
const PASS_SEC = 30 * 86400

const secret = () => {
  const s = process.env.NOTE_PASS_SECRET ?? ""
  return s.length >= 32 ? s : null
}
const now = () => Math.floor(Date.now() / 1000)
const mac = (s: string, k: string) => createHmac("sha256", k).update("note-pass-v1|" + s).digest("base64url")

/** 印を作れる状態か。作れないときは、鍵を使用済みにする前に止める */
export const passReady = () => secret() !== null

/** 新しい印(Set-Cookie の値)。JavaScript からは読めない */
export function newPassCookie(): string {
  const k = secret()
  if (!k) throw new Error("印を作れません")
  const body = now() + PASS_SEC + "." + randomBytes(12).toString("base64url")
  return `${NAME}=${body}.${mac(body, k)}; Path=/; Max-Age=${PASS_SEC}; HttpOnly; Secure; SameSite=Lax`
}

/** 送られてきた Cookie に、本物で期限内の印があるか */
export function passOk(cookie: string | null | undefined): boolean {
  const k = secret()
  const m = /(?:^|;\s*)__Host-note_pass=(\d{10})\.([\w-]{16})\.([\w-]{43})(?:;|$)/.exec(cookie ?? "")
  if (!k || !m) return false
  const a = Buffer.from(m[3])
  const b = Buffer.from(mac(m[1] + "." + m[2], k))
  const until = Number(m[1])
  return a.length === b.length && timingSafeEqual(a, b) && until > now() && until <= now() + PASS_SEC
}

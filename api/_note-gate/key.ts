/**
 * こころノート(LINE版)の友だち確認:LINEの確認ページが作った鍵が、本物で、期限内かを見分ける。
 * 鍵は10分で使えなくなる。どこにも保存しない(同じ鍵は、10分のあいだは何度でも使える)。
 *
 * 必要な環境変数:NOTE_KEY_PUB(確認ページの公開鍵)
 */
import { createPublicKey, verify } from "node:crypto"

/** ok=本物で期限内 / expired=時間切れ / invalid=本物ではない / stopped=設定がおかしく、確かめられない(通さない) */
export type KeyResult = "ok" | "expired" | "invalid" | "stopped"

const KEY_SEC = 600 // 鍵の期限
const SKEW_SEC = 60 // 確認ページとの時計のずれの許容

export function checkKey(input: unknown): KeyResult {
  const m = typeof input === "string" ? /^(\d{10})\.([\w-]{22})\.([\w-]{86})$/.exec(input) : null
  if (!m) return "invalid"
  try {
    const x = process.env.NOTE_KEY_PUB
    if (!x) return "stopped"
    const pub = createPublicKey({ key: { kty: "OKP", crv: "Ed25519", x }, format: "jwk" })
    if (!verify(null, Buffer.from("note-key-v1|" + m[1] + "." + m[2]), pub, Buffer.from(m[3], "base64url"))) return "invalid"
  } catch {
    return "stopped"
  }
  const left = Number(m[1]) - Math.floor(Date.now() / 1000)
  return left > 0 && left <= KEY_SEC + SKEW_SEC ? "ok" : "expired"
}

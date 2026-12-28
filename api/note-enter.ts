/**
 * api/note-enter.ts — こころノート(LINE版):LINEで作った鍵を受け取り、30日間の「確認ずみの印」を付ける
 *
 * 記録するのは、結果の言葉だけ。鍵と印は、記録にも返事にも出さない。
 * ノートの記録は受け取らない。LINEの名前やIDも届かない。
 */
import { checkKey } from "./_note-gate/key.js"
import { newPassCookie, passOk, passReady } from "./_note-gate/pass.js"
import { header, readBody, type Req, type Res } from "./_note-gate/request.js"

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store")
  const body = await readBody(req)
  if (!body) return res.status(400).json({ result: "refused" })
  const result = passReady() ? checkKey(body.key) : "stopped"
  if (result === "ok") res.setHeader("Set-Cookie", newPassCookie())
  // 確認ずみの人は、鍵が時間切れでも開ける
  const shown = result !== "ok" && passOk(header(req, "cookie")) ? "already" : result
  console.log("note_enter " + shown)
  return res.status(200).json({ result: shown })
}

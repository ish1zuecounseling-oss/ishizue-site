/** こころノート(LINE版)の友だち確認:受け取り方。鍵は POST の本文だけで受け取り、URL は見ない */
export type Req = AsyncIterable<Uint8Array> & { method?: string; headers: Record<string, string | string[] | undefined> }
export type Res = {
  status: (code: number) => Res
  json: (body: unknown) => void
  setHeader: (name: string, value: string) => void
}

const SITE = "https://www.ishizue-counseling.jp" // 受け取る相手は、自分のサイトだけ。試験環境だけ NOTE_ORIGIN で変える(本番には入れない)
const MAX_BYTES = 2000 // 鍵だけなので、これで足りる

export const header = (req: Req, name: string) => {
  const v = req.headers[name]
  return (Array.isArray(v) ? v[0] : v) ?? ""
}

/** 自分のサイトのページから、POST の本文(JSON)で送られた、小さなものだけを受け取る。それ以外は null */
export async function readBody(req: Req): Promise<Record<string, unknown> | null> {
  if (req.method !== "POST" || !/^application\/json\s*(;|$)/i.test(header(req, "content-type"))) return null
  if (header(req, "origin") !== (process.env.NOTE_ORIGIN || SITE)) return null
  // 書かれた大きさがおかしければ、読まずに断る
  const size = header(req, "content-length")
  if (size && !(/^\d+$/.test(size) && Number(size) <= MAX_BYTES)) return null
  try {
    // 届いた本文そのものを、バイト数を数えながら読む。書かれた大きさがうそでも、なくても、上限を超えたところで読むのをやめて断る
    const parts: Uint8Array[] = []
    let total = 0
    for await (const part of req) {
      total += part.length
      if (total > MAX_BYTES) return null
      parts.push(part)
    }
    const b: unknown = JSON.parse(Buffer.concat(parts).toString("utf8")) // JSON として読めないと、ここで例外になる
    return b && typeof b === "object" && !Array.isArray(b) ? (b as Record<string, unknown>) : null
  } catch {
    return null
  }
}

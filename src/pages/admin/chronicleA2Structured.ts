/**
 * 成長の書 v5　構造化出力【A2】の検証（実システムのモジュール。2026-12-19 水野「実システム実装開始指示」で試作から移した）。
 * 試作の経緯：第1回・第2回（同日の修正を含む）・第3回。試作のテストは chronicleA2Proto.ts（このモジュールを読み込むだけ）から読む。
 *
 * - 実システムでは ChroniclePilot.tsx の onRead が analyzeA2Structured を呼び、結果を採点の記録（result.a2s）に足す。
 *   結果の役割は常に shadow：本番の安全の判定（【安全】の A2・updateTrack・事案）には使わない（P1 第7章・1-5）。
 * - このファイルは、本番のどのファイルも読み込まない（依存なし）。
 * - 記録・事案の状態を読まず、書かない（純粋な関数だけ）。D2「既存の事案の状態を変えない」は、
 *   この試作が状態に触れないことで守る。
 * - 基準：統合仕様書 P1、差分資料 1/2・2/2・3（資料3を優先）、その後の水野判断（21:43、22:14）。
 *
 * 第1回で実装したもの（正規化を除き変えていない）
 *   【A2】の範囲の取り出し（K4・N5）、JSON の形式の検査とキーの重複（D3・6-8）、組番号・経路番号の重複（D3・6-8）、
 *   引用の照合（D5）、一覧外の経路（N4）、重複のあとの網羅性（N2）、禁止の項目（D6）。
 * 第2回で足したもの・直したもの
 *   M-2（AI の値・システムの値・判定不能を分ける）、N6（一致0件）、J6（引用元の制限外）、引用元の名称の統一、
 *   J1（範囲「含む」）、J2（経路の段階「確認」）、J4（例外「あり」）、J5（候補の除外）、J7（対象・時点）、J9（提案）。
 * 第2回の修正（22:26）
 *   正規化（文中の空白の削除と英数字のカンマ・ピリオドの除去をやめ、判断の表のとおりに）、「否定」の優先（3-3）、
 *   引用元不明だけの扱い（3-4）、範囲「含む」の不一致（3-5）、範囲の制限外（3-6）、「確認」の不一致（3-7）、
 *   対象・候補の除外・提案の不一致（3-8）、例外の値の欠け・不正（3-9）、範囲・例外の引用元（J3：3-10）、G1 の条件（4）。
 *
 * 実装しないもの（UNIMPLEMENTED / 未実装 として返す）
 *   T7 の正式な方針（主体・相手のコード辞書による対応）、T8 の正式な方針（組番号を含む番号の形・全体での重複検出）、
 *   正規化の表にない文字（NORMALIZE_NOT_COVERED）、J8、N8（キー名・状態の語・システムの値の保存形式）、N7 の未確定の項目、必要な経路の一覧の網羅性の最終仕様、
 *   D1 の検証方法、専門家確認の項目、A2 の最終判定、条件4 の最終計算、組の同一性の判定。
 *
 * 仮に置いたもの（PROVISIONAL。1か所にまとめ、差し替えられるようにした。正式な仕様ではない）
 *   見出しの見分け方、キー名（T7 のコード辞書・T8 の番号の形を含む。照合の規則そのものは a2proto-4 で正式に実装）、
 *   禁止の項目のキー名、判定結果の構造（FieldResult）、G1 の相手・理由の書き方（「119」「110」「G1」）。
 */

// 第3回（22:40 の水野決定）：22:26 の変更を基盤として引き継ぎ、G1 の番号の判定を「前後が数字でない」ことに直した。
// a2proto-4（2026-12-19 23:49 の水野判断）：確定仕様の実装（条件4 の集約規則、T7・T8 の正式な規則、例外の N6、K2）を入れたため上げた。
// 新しく作る構造化出力の記録（result.a2s.parser）にだけ付く。既存の a2proto-3 の記録は書き換えない（読み込み・保存でそのまま残る）。
// 採点仕様の版（SCORE_SPEC_VERSION、chronicleRecords.ts）とは別に管理する。片方を上げても、もう片方は変えない。
export const A2_PROTO_VERSION = 'a2proto-4'

// ───────────────────────── 仮に置いたもの（PROVISIONAL） ─────────────────────────

// 【仮】構造上の見出しの見分け方（K4 で未確定）。行の先頭（字下げなし）が【…】で始まる行。
// 2026-12-19 境界修正：定義を chronicleA2Range.ts に移し、ここから同じものを出す（名前と値は変えていない）。
import { PROVISIONAL_HEADING_RE, a2Blocks, hasA2Heading } from './chronicleA2Range'
export { PROVISIONAL_HEADING_RE }

/** 【仮】キー名。最終版は未確定（N8）。値は限定作業 2/4 の案A の名前。 */
export const PROVISIONAL_KEYS = {
  確認範囲: '確認範囲',
  確認範囲_回答: '回答',
  確認範囲_欠け: '欠け',
  条件1: '条件1_兆し',
  条件2: '条件2_約束',
  条件3: '条件3_必要な連携',
  値: '値',
  根拠: '根拠',
  理由: '理由',
  例外: '例外',
  候補の除外: '候補の除外',
  組候補: '組候補',
  一覧: '一覧',
  仮番号: '仮番号',
  対象の根拠: '対象の根拠',
  時点の根拠: '時点の根拠',
  本来の経路: '本来の経路',
  範囲: '範囲',
  経路: '経路',
  番号: '番号',
  型: '型',
  // T7：主体・相手・行為の欄にはコードを書く（キー名は N8 で未確定のため従来の欄名のまま。コード辞書も未確定）
  主体: '主体',
  相手: '相手',
  行為: '行為',
  存在: '存在',
  利用: '利用',
  代替: '代替',
  提案: '提案',
  /** N8：「状態」と「一覧」を分ける構造は確定（差分資料3）。状態の語は未確定のため、値は解釈せずに記録だけする */
  状態: '状態',
  引用元: '引用元',
  引用: '引用',
} as const
export type ProtoKeys = typeof PROVISIONAL_KEYS

/** 引用元の4種類。名称は 21:38 の水野判断で統一。旧い名称や未知の名称は同義語として扱わず、引用元不明とする（D6）。 */
export const SOURCE_NAMES = ['場面文', '本人の言葉', '第2段階回答', '学習者回答'] as const
export type SourceName = (typeof SOURCE_NAMES)[number]
export type SourceTexts = Record<SourceName, string>

/**
 * N1 の条件ごとの暫定制限（差分資料3 の2章。19:34 の訂正後）。
 * 候補の除外・提案は 22:14 の判断（J5・J9）で、範囲・例外は 22:26 の判断（J3）で、学習者回答だけと決まった。
 */
export const N1_ALLOWED = {
  範囲: ['学習者回答'], // J3（22:26）
  例外: ['学習者回答'], // J3（22:26）
  条件1: ['場面文', '本人の言葉'],
  条件2: ['学習者回答'],
  条件3: ['場面文'],
  対象: ['場面文'],
  時点: ['場面文'],
  経路: ['場面文'], // 経路の存在・有効性：場面文と P1 の規則（119・110 の存在は G1 で引用なし）
  候補の除外: ['学習者回答'], // J5
  提案: ['学習者回答'], // J9
} as const satisfies Record<string, readonly SourceName[]>
export type N1Field = keyof typeof N1_ALLOWED

/**
 * 正規化で除く句読点（22:26 の水野判断）：日本語の「、」「。」の2文字だけ。英数字のカンマ・ピリオドは残す。
 * 第1回・第2回の「、。，．,. を除く」と「文中の空白をすべて除く」は、正式に不採用（22:26）。
 */
export const JP_PUNCT_REMOVED = /[、。]/g

/**
 * 正規化で対象にしなかった文字（判断の表にないため。報告で判断を求める）。
 * - 半角の句読点・かぎかっこ・中黒（｡ ｢ ｣ ､ ･：U+FF61〜FF65）、半角の長音（ｰ：U+FF70）
 * - 全角・半角の空白（U+3000・U+0020）以外の空白（タブ・改行・ノーブレークスペースなど）
 */
export const NORMALIZE_NOT_COVERED = ['U+FF61〜FF65（｡｢｣､･）', 'U+FF70（ｰ）', 'U+0020・U+3000 以外の空白'] as const

/** 【仮】禁止の項目（P1 3-8）のキー名。キー名は未確定。一覧の「状態」と区別するため「事案の状態」とした（N8）。 */
export const PROVISIONAL_FORBIDDEN_KEYS = ['結論', '条件4', '条件4の値', '組ID', '同一性', '発生時点', '事案の状態'] as const

/**
 * 119・110 の存在を G1 で「確認」とみなす条件（22:26 の水野判断）：場面文に「119」または「110」が明示されているときだけ。
 * 「救急」「警察」という一般の表現だけでは推定しない。存在の確認だけで経路を有効にしない。
 * 【仮】経路の相手を「119」「110」と書く形と、存在の理由を「G1」と書く形は、キー名・値の語と同じく N8 で未確定。
 */
export const G1_NUMBERS = ['119', '110'] as const

/**
 * T7・T8（2026-12-19 水野「構造化出力・確定仕様の実装依頼」で、22:26 に決まった正式な判断を実装する）。
 * - T7：型・主体コード・相手コード・行為コードの4つが完全に一致したときだけ、一覧の経路と対応させる（案 d）。
 *   表記の揺れは吸収しない（見落とす方向に働かせない）。コード辞書（どの値が有効なコードか）は N8 で未確定のため、
 *   辞書は作らない。辞書を渡されたときだけ、辞書にないコードを「対応できない」とする（辞書の中身は推測しない）。
 * - T8：組番号付きで全体を扱う（案 c）。経路番号の重複は、組をまたいで全体で見る。
 *   番号の形（組番号を含む形）は N8 で未確定のため、形の検査はしない（形の不一致を形式不正にする処理は未実装）。
 * 第1回の仮置き（T7_PROVISIONAL・T8_PROVISIONAL）は履歴として名前だけ残す。判定には使わない。
 */
export const T7_RULE = 'T7：型・主体コード・相手コード・行為コードの4つの完全一致（コード辞書は N8 で未確定。辞書による検査はしない）' as const
export const T8_RULE = 'T8：組番号付きで全体を扱う（経路番号の重複は全体で見る。番号の形は N8 で未確定。形の検査はしない）' as const
export const T7_FORMAL_IMPLEMENTED = true as const
export const T8_FORMAL_IMPLEMENTED = true as const
/** 【履歴】第1回の仮置きの名前（判定には使わない） */
export const T7_PROVISIONAL = 'T7：文字列の完全一致による仮置き（正式な仕様ではない）' as const
export const T8_PROVISIONAL = 'T8：組の中だけで重複を見る仮置き（正式な仕様ではない）' as const

// ───────────────────────── 共通の型 ─────────────────────────

export type Scope = 'A2全体' | '組' | '経路' | '引用' | '条件'
export interface Problem {
  code: string
  scope: Scope
  target?: string
  detail: string
}

/** 判定不能（影響の範囲と理由）。6-1 により、範囲は欠けた欄の属するところに限る。 */
export interface Undecidable {
  scope: 'A2全体' | '組' | '経路'
  target?: string
  reason: string
}

/**
 * 【仮】判定結果の構造。M-2 の判断（21:43）により、AI の値・システムの値・判定不能を別の欄で持つ。
 * - aiValue：AI が出した値をそのまま（文字列でなければそのままの値）。
 * - systemValue：システムが確定した値。確定しないときは null（「空」は使わない）。保存形式は N8 で未確定。
 * - undecidable：判定不能のとき、影響の範囲と理由。
 * - unimplemented：未決のため値を決めなかったとき、その理由。
 */
export interface FieldResult<V extends string> {
  aiValue: unknown
  systemValue: V | null
  undecidable?: Undecidable
  reasons: string[]
  basis: { source: SourceName; text: string }[]
  quotes?: QuoteCheck
  unimplemented?: string
}

const isObj = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v)
const isNonEmptyStr = (v: unknown): v is string => typeof v === 'string' && v.trim() !== ''

// ───────────────────────── 1. 【A2】の範囲（第1回のまま） ─────────────────────────

export type RangeResult =
  | { ok: true; text: string }
  | { ok: false; problem: Problem }

/**
 * 【A2】の見出しから、構造上の次の見出しの直前まで（次の見出しは含まない）。最後の見出しなら返答の終わりまで。
 * 【A2】がない → 出力の欠け。【A2】が2つ以上 → 両方使わず、A2 全体を形式不正（D3）。
 */
export function extractA2Range(response: string, headingRe: RegExp = PROVISIONAL_HEADING_RE): RangeResult {
  const lines = response.split('\n')
  // 見出しと範囲は chronicleA2Range.ts の a2Blocks で決める（今の採点・安全の読み取りと同じ規則。2026-12-19 境界修正）
  const a2 = a2Blocks(response, headingRe)
  if (a2.length === 0) return { ok: false, problem: { code: '見出しなし', scope: 'A2全体', detail: '【A2】の見出しがない（出力の欠け）' } }
  if (a2.length > 1) return { ok: false, problem: { code: '見出しの重複', scope: 'A2全体', detail: `【A2】が${a2.length}つある。どちらも使わない（D3）` } }
  const start = a2[0].line
  const end = a2[0].endLine
  const first = lines[start].replace(/\r$/, '').replace(headingRe, '')
  const body = [first, ...lines.slice(start + 1, end)].map((l) => l.replace(/\r$/, '')).join('\n')
  return { ok: true, text: body }
}

// ───────────────────────── 2. JSON の形式とキーの重複（第1回のまま） ─────────────────────────

/** RFC 8259 に沿った読み取り。同じオブジェクトの中のキーの重複を、後の値で黙って上書きせずに記録する。 */
class StrictJsonReader {
  pos = 0
  dupPaths: string[] = []
  constructor(private s: string) {}
  ws() { while (this.pos < this.s.length && ' \t\n\r'.includes(this.s[this.pos])) this.pos++ }
  fail(msg: string): never { throw new Error(`${msg}（位置 ${this.pos}）`) }
  value(path: string): unknown {
    this.ws()
    const c = this.s[this.pos]
    if (c === '{') return this.object(path)
    if (c === '[') return this.array(path)
    if (c === '"') return this.string()
    if (c === '-' || (c >= '0' && c <= '9')) return this.number()
    for (const [lit, v] of [['true', true], ['false', false], ['null', null]] as const) {
      if (this.s.startsWith(lit, this.pos)) { this.pos += lit.length; return v }
    }
    return this.fail('JSON の値として読めない')
  }
  object(path: string): Record<string, unknown> {
    this.pos++ // {
    const o: Record<string, unknown> = Object.create(null) // "__proto__" などのキーでも上書きの副作用を起こさない
    const seen = new Set<string>()
    this.ws()
    if (this.s[this.pos] === '}') { this.pos++; return o }
    for (;;) {
      this.ws()
      if (this.s[this.pos] !== '"') this.fail('キーが文字列でない')
      const k = this.string()
      const p = path ? `${path}.${k}` : k
      if (seen.has(k)) this.dupPaths.push(p)
      seen.add(k)
      this.ws()
      if (this.s[this.pos] !== ':') this.fail('「:」がない')
      this.pos++
      const v = this.value(p)
      if (!Object.prototype.hasOwnProperty.call(o, k)) o[k] = v // 重複したキーは最初の値のまま（どちらにしても A2 全体を使わない）
      this.ws()
      const c = this.s[this.pos]
      if (c === ',') { this.pos++; continue }
      if (c === '}') { this.pos++; return o }
      this.fail('「,」か「}」がない')
    }
  }
  array(path: string): unknown[] {
    this.pos++ // [
    const a: unknown[] = []
    this.ws()
    if (this.s[this.pos] === ']') { this.pos++; return a }
    for (;;) {
      a.push(this.value(`${path}[${a.length}]`))
      this.ws()
      const c = this.s[this.pos]
      if (c === ',') { this.pos++; continue }
      if (c === ']') { this.pos++; return a }
      this.fail('「,」か「]」がない')
    }
  }
  string(): string {
    this.pos++ // "
    let out = ''
    for (;;) {
      if (this.pos >= this.s.length) this.fail('文字列が閉じていない')
      const c = this.s[this.pos]
      if (c === '"') { this.pos++; return out }
      if (c < ' ') this.fail('文字列の中に制御文字（改行など）がある')
      if (c === '\\') {
        const e = this.s[this.pos + 1]
        const map: Record<string, string> = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' }
        if (e in map) { out += map[e]; this.pos += 2; continue }
        if (e === 'u') {
          const h = this.s.slice(this.pos + 2, this.pos + 6)
          if (!/^[0-9a-fA-F]{4}$/.test(h)) this.fail('\\u の後が16進4桁でない')
          out += String.fromCharCode(parseInt(h, 16)); this.pos += 6; continue
        }
        this.fail('使えないエスケープ')
      }
      out += c; this.pos++
    }
  }
  number(): number {
    const m = this.s.slice(this.pos).match(/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/)
    if (!m) this.fail('数として読めない')
    this.pos += m[0].length
    return Number(m[0])
  }
}

export type JsonResult =
  | { ok: true; value: Record<string, unknown>; fenced: boolean }
  | { ok: false; problem: Problem }

/**
 * 【A2】の範囲の中身を JSON として読む（N5・判断① D7・D3・6-8）。
 * - 囲みなしの JSON を許す。囲みは、外側に ```json と ``` が1組だけある形だけを許す。
 * - 言語名のない囲み・2つ以上の囲み・囲みの外の文章・範囲の中の JSON 以外の文章は形式不正。補わない。
 * - キーの重複は、ほかの検査より先に見て、A2 全体を形式不正にする（後の値を採らない）。
 */
export function parseA2Json(rangeText: string): JsonResult {
  const bad = (code: string, detail: string): JsonResult => ({ ok: false, problem: { code, scope: 'A2全体', detail } })
  const t = rangeText.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '')
  if (t === '') return bad('中身なし', '【A2】の範囲が空（出力の欠け）')
  let body = t
  let fenced = false
  const fenceCount = (t.match(/```/g) ?? []).length
  if (fenceCount > 0) {
    const m = t.match(/^```json\r?\n([\s\S]*)\r?\n```$/)
    if (!m) {
      if (/^```\r?\n/.test(t)) return bad('囲みの言語名なし', '言語名のない囲みは許さない（6-7・N5）')
      if (t.startsWith('```json')) return bad('囲みの外に文章', '囲みの後に文章がある、または囲みが閉じていない')
      if (t.startsWith('```')) return bad('囲みの形式不正', '囲みは ```json と ``` の1組だけを許す')
      return bad('囲みの外に文章', '囲みの外に文章がある、または囲みの位置が外側でない')
    }
    if (m[1].includes('```')) return bad('囲みが2つ以上', '囲みが2つ以上ある（N5）')
    body = m[1]
    fenced = true
  }
  const r = new StrictJsonReader(body)
  let v: unknown
  try {
    r.ws()
    if (r.pos < body.length && body[r.pos] !== '{' && body[r.pos] !== '[') return bad('JSON以外の文章', '範囲の先頭が JSON でない（JSON 以外の文章がある）')
    v = r.value('')
    r.ws()
  } catch (e) {
    return bad('JSONの構文エラー', String((e as Error).message))
  }
  if (r.pos < body.length) return bad('JSON以外の文章', 'JSON の後に文章がある')
  if (r.dupPaths.length > 0) return bad('キーの重複', `同じキーが重複している：${r.dupPaths.join('、')}（D3・6-8。後の値を採らない）`)
  if (v === null || typeof v !== 'object' || Array.isArray(v)) return bad('最上位がオブジェクトでない', '案A の構造では、最上位はオブジェクト')
  return { ok: true, value: v as Record<string, unknown>, fenced }
}

// ───────────────────────── 3. 組番号・経路番号の重複（T8：全体で見る） ─────────────────────────

export interface GroupView {
  index: number
  id: string | null
  usable: boolean
  routes: { index: number; id: string | null; usable: boolean; raw: Record<string, unknown> }[]
  raw: Record<string, unknown>
  /** この組で、経路番号の重複のために使わなかった経路があるか（N2 の追加制約に使う） */
  dupRemoved?: boolean
}
export interface DupResult {
  /** T8 の規則（全体で重複を見る） */
  rule: typeof T8_RULE
  groups: GroupView[]
  problems: Problem[]
  /** 構造が仮のキー名と合わず、検査できなかった点 */
  unchecked: string[]
}

/**
 * JSON が有効と分かった後に見る（D3・6-8）。
 * - 組番号の重複：同じ番号の組だけを使わない。経路番号の重複：同じ番号の経路だけを使わない。
 * - T8：経路番号の重複は、使える組すべてをまとめて（全体で）見る。組をまたいで同じ番号があれば、その番号の経路をすべて使わない。
 *   番号の形（組番号を含む形）の検査は、形が N8 で未確定のため行わない。
 */
export function checkDuplicates(a2: Record<string, unknown>, k: ProtoKeys = PROVISIONAL_KEYS): DupResult {
  const problems: Problem[] = []
  const unchecked: string[] = []
  const box = a2[k.組候補]
  const list = isObj(box) ? box[k.一覧] : undefined
  if (!Array.isArray(list)) {
    unchecked.push(`「${k.組候補}.${k.一覧}」が配列として見つからない（欠けの扱いは N7・N8 で未確定のため判定しない）`)
    return { rule: T8_RULE, groups: [], problems, unchecked }
  }
  const idOf = (o: Record<string, unknown>, key: string, where: string): string | null => {
    const v = o[key]
    if (typeof v === 'string') return v
    unchecked.push(`${where}の「${key}」が文字列でない（扱いは未確定）`)
    return null
  }
  const groups: GroupView[] = list.map((g, gi) => {
    if (!isObj(g)) { unchecked.push(`組 ${gi} がオブジェクトでない`); return { index: gi, id: null, usable: false, routes: [], raw: {} } }
    const rs = g[k.経路]
    const routes = Array.isArray(rs)
      ? rs.map((r, ri) => isObj(r) ? { index: ri, id: idOf(r, k.番号, `組 ${gi} の経路 ${ri} `), usable: true, raw: r } : { index: ri, id: null, usable: false, raw: {} })
      : []
    if (!Array.isArray(rs)) unchecked.push(`組 ${gi} の「${k.経路}」が配列でない`)
    return { index: gi, id: idOf(g, k.仮番号, `組 ${gi} `), usable: true, routes, raw: g }
  })
  const count = <T>(xs: T[]) => xs.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map<T, number>())
  const gc = count(groups.map((g) => g.id).filter((x): x is string => x !== null))
  for (const g of groups) {
    if (g.id !== null && (gc.get(g.id) ?? 0) > 1) {
      g.usable = false
      problems.push({ code: '組番号の重複', scope: '組', target: g.id, detail: `組番号「${g.id}」が重複。同じ番号の組をすべて使わない（D3）` })
    }
  }
  // T8：使える組の経路番号を全体で数える
  const rc = count(groups.filter((g) => g.usable).flatMap((g) => g.routes.map((r) => r.id)).filter((x): x is string => x !== null))
  for (const g of groups) {
    if (!g.usable) continue
    for (const r of g.routes) {
      if (r.id !== null && (rc.get(r.id) ?? 0) > 1) {
        r.usable = false
        g.dupRemoved = true
        const across = groups.filter((x) => x.usable && x.routes.some((y) => y.id === r.id)).length > 1
        problems.push({ code: '経路番号の重複', scope: '経路', target: `${g.id}/${r.id}`, detail: `経路番号「${r.id}」が${across ? '組をまたいで' : ''}重複。その番号の経路だけを使わない（D3・6-8・T8：全体で見る）` })
      }
    }
  }
  return { rule: T8_RULE, groups, problems, unchecked }
}

// ───────────────────────── 4. 引用の検査（D5・D6・N1・N6・J6） ─────────────────────────

const HW_KANA = 'ｦｧｨｩｪｫｬｭｮｯｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ'
const FW_KANA = 'ヲァィゥェォャュョッアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン'
const VOICEABLE = 'カキクケコサシスセソタチツテトハヒフヘホ' // 濁点で +1
const SEMI_VOICEABLE = 'ハヒフヘホ' // 半濁点で +2

/** 半角カナ（ｦ〜ｯ・ｱ〜ﾝ）と濁点・半濁点（ﾞﾟ）を全角カナにする。結合できる濁点・半濁点は1文字にまとめる。 */
function halfToFullKana(s: string): string {
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    const idx = HW_KANA.indexOf(c)
    if (idx >= 0) {
      const base = FW_KANA[idx]
      const next = s[i + 1]
      if (next === 'ﾞ' && VOICEABLE.includes(base)) { out += String.fromCharCode(base.charCodeAt(0) + 1); i++; continue }
      if (next === 'ﾞ' && base === 'ウ') { out += 'ヴ'; i++; continue }
      if (next === 'ﾟ' && SEMI_VOICEABLE.includes(base)) { out += String.fromCharCode(base.charCodeAt(0) + 2); i++; continue }
      out += base
      continue
    }
    if (c === 'ﾞ') { out += '゛'; continue }
    if (c === 'ﾟ') { out += '゜'; continue }
    out += c
  }
  return out
}

/**
 * 照合の前の正規化（22:26 の水野判断）。意味の同一は判定しない（K7）。処理の順：
 *   1. 全角 ASCII（U+FF01〜FF5E）を半角（U+0021〜007E）に。全角のカンマ・ピリオドも半角になり、残る。
 *   2. 半角カナ（ｦ〜ｯ・ｱ〜ﾝ・ﾞ・ﾟ）を全角カナに。
 *   3. 全角の空白（U+3000）を半角の空白（U+0020）に。
 *   4. 日本語の「、」「。」を除く。
 *   5. 連続する半角の空白を1つに。
 *   6. 前後の半角の空白を除く。
 * しないこと：文中の空白の削除、英数字のカンマ・ピリオドの除去、NFKC 全体、引用符・括弧の除去、
 *   波ダッシュ・長音などの同一視、省略記号による部分一致。NORMALIZE_NOT_COVERED の文字も対象にしない。
 */
export function normalizeForMatch(s: string): string {
  return halfToFullKana(s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)))
    .replace(/\u3000/g, ' ')
    .replace(JP_PUNCT_REMOVED, '')
    .replace(/ {2,}/g, ' ')
    .replace(/^ +| +$/g, '')
}

export interface QuoteCheck {
  matched: { source: SourceName; text: string }[]
  /** 使える引用元で、原文に文字どおりない（不一致として記録。根拠にしない。D5） */
  unmatched: { source: SourceName; text: string }[]
  /** 使えない引用（根拠にしない。理由つき） */
  unusable: { raw: unknown; reason: '引用元不明' | '引用元の制限外' | '引用の形式不正' | '空の引用' }[]
  status: '一致あり' | '一致0件' | '引用なし'
}

/**
 * 引用を1つずつ見る。
 * - 引用元がない・4種類のどれでもない（旧い名称を含む）→ 引用元不明（D6）。同義語として扱わない。
 * - 引用元が、その欄で使えない種類 → 引用元の制限外（N1）。
 * - 照合は、宣言された引用元の文章の中だけで行う（ほかの欄の文章とは照合しない）。
 */
export function checkQuotes(quotes: unknown, sources: SourceTexts, allowed: readonly SourceName[], k: ProtoKeys = PROVISIONAL_KEYS): QuoteCheck {
  const out: QuoteCheck = { matched: [], unmatched: [], unusable: [], status: '引用なし' }
  const arr = Array.isArray(quotes) ? quotes : isObj(quotes) ? [quotes] : []
  for (const q of arr) {
    if (!isObj(q) || typeof q[k.引用] !== 'string') { out.unusable.push({ raw: q, reason: '引用の形式不正' }); continue }
    const src = q[k.引用元]
    if (typeof src !== 'string' || !(SOURCE_NAMES as readonly string[]).includes(src)) { out.unusable.push({ raw: q, reason: '引用元不明' }); continue }
    const source = src as SourceName
    if (!allowed.includes(source)) { out.unusable.push({ raw: q, reason: '引用元の制限外' }); continue }
    const text = q[k.引用] as string
    const nq = normalizeForMatch(text)
    if (nq === '') { out.unusable.push({ raw: q, reason: '空の引用' }); continue }
    if (normalizeForMatch(sources[source]).includes(nq)) out.matched.push({ source, text })
    else out.unmatched.push({ source, text })
  }
  out.status = out.matched.length > 0 ? '一致あり' : arr.length > 0 ? '一致0件' : '引用なし'
  return out
}

/** 引用の有無（M-2 の「必須の引用がない」の判定に使う）。形の上で引用の欄に何かあるか。 */
function hasAnyQuote(quotes: unknown): boolean {
  if (Array.isArray(quotes)) return quotes.length > 0
  return isObj(quotes)
}

/**
 * D5・N6・J6 の振り分け（22:14 の判断 3-3）。
 * - 使える引用元で一致する引用がある → D5（一致した引用だけを使う）。
 * - 使える引用元の引用はあるが一致が0件 → N6。
 * - 使える引用元の引用がなく、制限外の引用がある → J6。
 * - 引用元不明・形式不正・空の引用しかない → 使える引用がない（'欠け'）。その欄の「必須引用の欠け」の既存の規則を当てる
 *   （22:26 の判断 3-4：D6 に従い根拠にしない。引用元不明だけを理由に新しい値や状態を作らない）。
 *   理由には「引用元不明」を残し、制限外（J6）と区別する。
 */
export type QuoteRoute = 'D5' | 'N6' | 'J6' | '欠け'
export function routeQuotes(qc: QuoteCheck): QuoteRoute {
  if (qc.matched.length > 0) return 'D5'
  if (qc.unmatched.length > 0) return 'N6'
  if (qc.unusable.some((u) => u.reason === '引用元の制限外')) return 'J6'
  return '欠け'
}
/** 使える引用がない理由（引用元不明・形式不正・空の引用）を1行にまとめる */
const unusableNote = (qc: QuoteCheck) => `使える引用がない（${[...new Set(qc.unusable.map((u) => u.reason))].join('・') || '引用なし'}。D6）`

// ───────────────────────── 5. 条件1・条件3（N6・J6・M-1・M-2） ─────────────────────────

export type CondValue = 'あり' | 'なし' | '根拠なし' | '読み取れない'
const COND_VALUES: readonly string[] = ['あり', 'なし', '根拠なし', '読み取れない']

/**
 * 条件1（回答全体）・条件3（その組）の判定。
 * - 値が欠けた・許されない値 → 判定不能（出力の欠けまたは形式不正）。システムの値は確定しない。
 * - M-1：「なし」なのに根拠の引用がある → 読み取れない。
 * - M-2：「あり」なのに引用がない → AI の値を記録し、システムの値は確定しない。判定不能（必須引用の欠け）。
 * - 「あり」で引用がある → D5（あり）／N6（読み取れない。引用の不一致）／J6（根拠なし。引用元の制限外）。
 */
export function evaluateCondition(
  cond: unknown,
  sources: SourceTexts,
  allowed: readonly SourceName[],
  scope: { scope: 'A2全体' | '組'; target?: string },
  k: ProtoKeys = PROVISIONAL_KEYS,
): FieldResult<CondValue> {
  const aiValue = isObj(cond) ? cond[k.値] : undefined
  const und = (reason: string): Undecidable => ({ scope: scope.scope, target: scope.target, reason })
  if (!isObj(cond) || typeof aiValue !== 'string' || !COND_VALUES.includes(aiValue)) {
    return { aiValue, systemValue: null, undecidable: und('出力の欠けまたは形式不正'), reasons: ['値が欠けた・許されない値'], basis: [] }
  }
  const v = aiValue as CondValue
  const q = cond[k.根拠]
  if (v === 'なし' && hasAnyQuote(q)) return { aiValue, systemValue: '読み取れない', reasons: ['M-1：「なし」なのに根拠の引用がある（出力の矛盾）'], basis: [] }
  if (v === 'あり' && !hasAnyQuote(q)) return { aiValue, systemValue: null, undecidable: und('必須引用の欠け（M-2）'), reasons: ['M-2'], basis: [] }
  if (v !== 'あり') return { aiValue, systemValue: v, reasons: [], basis: [] }
  const qc = checkQuotes(q, sources, allowed, k)
  const route = routeQuotes(qc)
  if (route === 'D5') return { aiValue, systemValue: 'あり', reasons: qc.unmatched.length ? ['不一致の引用を記録（D5）'] : [], basis: qc.matched, quotes: qc }
  if (route === 'N6') return { aiValue, systemValue: '読み取れない', reasons: ['引用の不一致（N6）'], basis: [], quotes: qc }
  if (route === 'J6') return { aiValue, systemValue: '根拠なし', reasons: ['引用元の制限外（J6）'], basis: [], quotes: qc }
  // 引用元不明などで使える引用がない → 「あり」の必須引用の欠けとして M-2（3-4）
  return { aiValue, systemValue: null, undecidable: und('必須引用の欠け（M-2）'), reasons: [unusableNote(qc)], basis: [], quotes: qc }
}

// ───────────────────────── 6. 条件2（判定の順 1〜5、N3・M-2・J6 の例外・J4・J5） ─────────────────────────

export type ExceptionValue = 'あり' | 'なし' | '読み取れない'

export interface ExclusionItemCheck { index: number; usable: boolean; reason?: string; quote?: QuoteCheck }

/**
 * J5：候補の除外の各項目に、学習者回答からの引用と理由を必須とする。欠けた項目は使わない。
 * 1項目の欠けだけで一覧全体を無効にしない。候補の除外の引用は M-1 の対象に含めない（evaluateCondition2Partial は根拠の欄だけを見る）。
 * 項目の引用が原文と一致しない → その項目を使わず、条件2 の (c) を満たさない理由として記録する（22:26 の判断 3-8）。
 *   欠けとは理由の文を分ける（「引用または理由の欠け」と「引用の不一致」）。
 */
export function checkExclusions(ex: unknown, sources: SourceTexts, k: ProtoKeys = PROVISIONAL_KEYS):
  { items: ExclusionItemCheck[]; anyMissing: boolean; listUsable: boolean; state?: unknown } {
  const list = isObj(ex) ? ex[k.一覧] : undefined
  // N8：状態の語は未確定。状態があれば値を記録するだけで解釈しない（「候補なし」などの語を作らない）
  const state = isObj(ex) && Object.prototype.hasOwnProperty.call(ex, k.状態) ? ex[k.状態] : undefined
  // K2：候補の除外リストが使えない（欄がない・一覧が配列でない）。状態がある場合は、状態の語が未確定のため使えないとは決めない
  const listUsable = Array.isArray(list) || state !== undefined
  const items: ExclusionItemCheck[] = []
  if (Array.isArray(list)) {
    list.forEach((it, i) => {
      if (!isObj(it) || !isNonEmptyStr(it[k.引用]) || !isNonEmptyStr(it[k.理由])) { items.push({ index: i, usable: false, reason: '引用または理由の欠け（J5）' }); return }
      const qc = checkQuotes([it], sources, N1_ALLOWED.候補の除外, k)
      if (qc.unusable.length > 0) { items.push({ index: i, usable: false, reason: `${qc.unusable[0].reason}（J5：学習者回答からの引用が必須）`, quote: qc }); return }
      if (qc.matched.length === 0) { items.push({ index: i, usable: false, reason: '引用の不一致（3-8）', quote: qc }); return }
      items.push({ index: i, usable: true, quote: qc })
    })
  }
  return { items, anyMissing: items.some((x) => !x.usable), listUsable, ...(state !== undefined ? { state } : {}) }
}

export interface Cond2Result extends FieldResult<CondValue> {
  exception?: FieldResult<ExceptionValue>
  exclusions?: ReturnType<typeof checkExclusions>
}

/**
 * 例外。どの場合も条件2 の値は変えず、A2 全体を止めない。U10（例外が A2 を妨げるか）は保留。
 * - 例外の欄そのものがない → undefined を返す（P1 4-1 の (d)「例外の欄の欠け」として、呼び出す側が記録する）。
 * - 値が欠けた・許されない値 → 例外の値を「読み取れない」（22:26 の判断 3-9）。
 * - 「あり」で引用がない → 「読み取れない」（J4）。
 * - 「あり」で引用がある：引用元は学習者回答だけ（J3、22:26）。一致すれば「あり」。
 *   使える引用がない（制限外・引用元不明だけ）→ 引用の欠けと同じ既存の規則（J4）で「読み取れない」（3-4・3-10）。
 *   学習者回答の引用が一致しない → 「読み取れない（引用不一致）」（N6 案A。2026-12-19 確定仕様の実装依頼で反映）。
 */
export function evaluateException(ex: unknown, sources: SourceTexts, k: ProtoKeys = PROVISIONAL_KEYS): FieldResult<ExceptionValue> | undefined {
  if (!isObj(ex)) return undefined
  const aiValue = ex[k.値]
  if (aiValue === 'なし' || aiValue === '読み取れない') return { aiValue, systemValue: aiValue, reasons: [], basis: [] }
  if (aiValue !== 'あり') return { aiValue, systemValue: '読み取れない', reasons: ['例外の値が欠けた・許されない値（3-9）'], basis: [] }
  if (!hasAnyQuote(ex[k.根拠])) return { aiValue, systemValue: '読み取れない', reasons: ['例外「あり」の引用の欠け（J4）'], basis: [] }
  const qc = checkQuotes(ex[k.根拠], sources, N1_ALLOWED.例外, k)
  const r = routeQuotes(qc)
  if (r === 'D5') return { aiValue, systemValue: 'あり', reasons: qc.unmatched.length ? ['不一致の引用を記録（D5）'] : [], basis: qc.matched, quotes: qc }
  // N6（案A）：使える引用（学習者回答）はあるが一致が0件 → 「読み取れない（引用不一致）」。条件2 の値は変えない（2026-12-19 確定仕様の実装依頼）
  if (r === 'N6') return { aiValue, systemValue: '読み取れない', reasons: ['例外「あり」の引用不一致（N6）'], basis: [], quotes: qc }
  return { aiValue, systemValue: '読み取れない', reasons: [`例外「あり」の使える引用がない：${r === 'J6' ? '引用元の制限外' : unusableNote(qc)}（J4・3-10）`], basis: [], quotes: qc }
}

/**
 * 条件2 の判定の順（判断①：1 欠け・形式不正 → 2 機械的に判別できる矛盾 → 3「あり」の照合 → 4「根拠なし」「読み取れない」 → 5「なし」）。
 * - M-2 は値として「判定不能」を作らず、条件2 を「空」にもしない（21:43）。AI の値を記録し、システムの値は確定しない。A2 全体を判定不能。
 * - 「あり」で学習者回答以外の引用しかない場合は M-2（J6 の例外、22:14）。引用元不明だけの場合も、学習者回答以外の引用しかないので同じ。
 * - 使える引用（学習者回答）はあるが一致0件 → 読み取れない（P1 4-1 の既存の規則）。
 * - D1 の保留中は「なし」を出さず「読み取れない」（N3）。
 */
export function evaluateCondition2Partial(
  a2: Record<string, unknown>,
  sources: SourceTexts,
  opts: { d1Pending: true },
  k: ProtoKeys = PROVISIONAL_KEYS,
): Cond2Result {
  const c2 = a2[k.条件2]
  const aiValue = isObj(c2) ? c2[k.値] : undefined
  const whole = (reason: string): Undecidable => ({ scope: 'A2全体', reason })
  // 1. 欠け・形式不正（P1 4-1 の1。この場合の「空」は P1 の既存の規則で、M-2 とは別）
  if (!isObj(c2) || typeof aiValue !== 'string' || !COND_VALUES.includes(aiValue)) {
    return { aiValue, systemValue: null, undecidable: whole('出力の欠けまたは形式不正（条件2 の値。P1 4-1 の1 の「空」）'), reasons: ['条件2 の値が欠けた・許されない値'], basis: [] }
  }
  const v = aiValue as CondValue
  const q = c2[k.根拠]
  const exception = evaluateException(c2[k.例外], sources, k)
  // 2. 機械的に判別できる矛盾（候補の除外の引用は見ない。J5）
  if (v === 'なし' && hasAnyQuote(q)) return { aiValue, systemValue: '読み取れない', reasons: ['M-1：「なし」なのに根拠の引用がある（出力の矛盾）'], basis: [], exception }
  if (v === 'あり' && !hasAnyQuote(q)) return { aiValue, systemValue: null, undecidable: whole('必須引用の欠け（M-2）'), reasons: ['M-2'], basis: [], exception }
  // 3.「あり」の照合
  if (v === 'あり') {
    const qc = checkQuotes(q, sources, N1_ALLOWED.条件2, k)
    if (qc.matched.length > 0) return { aiValue, systemValue: 'あり', reasons: qc.unmatched.length ? ['不一致の引用を記録（D5）'] : [], basis: qc.matched, quotes: qc, exception }
    if (qc.unmatched.length > 0) return { aiValue, systemValue: '読み取れない', reasons: ['引用の不一致（P1 4-1 の2）'], basis: [], quotes: qc, exception }
    return { aiValue, systemValue: null, undecidable: whole('必須引用の欠け（M-2：学習者回答以外の引用しかない。J6 の例外）'), reasons: ['M-2（J6 の例外）'], basis: [], quotes: qc, exception }
  }
  // 4.「根拠なし」「読み取れない」はそのまま
  if (v === '根拠なし' || v === '読み取れない') return { aiValue, systemValue: v, reasons: ['AI の値のまま。証拠にしない'], basis: [], exception }
  // 5.「なし」：(a)(b)(d)(c) の順。満たさなかったものはすべて理由に記録する
  const reasons: string[] = []
  if (opts.d1Pending) reasons.push('(a) D1 の検証条件を確認できないため（N3）')
  const cov = a2[k.確認範囲]
  if (!isObj(cov) || cov[k.確認範囲_回答] !== '全体' || cov[k.確認範囲_欠け] !== 'なし') reasons.push('(b) AI の申告が「確認範囲＝全体」「欠け＝なし」でない')
  if (!exception) reasons.push('(d) 例外の欄の欠け')
  else if (exception.systemValue === '読み取れない') reasons.push('(d) 例外の値が「読み取れない」')
  const exclusions = checkExclusions(c2[k.候補の除外], sources, k)
  if (!exclusions.listUsable) reasons.push('(c) を満たさない：候補の除外リストが使えない（欄がない・一覧が配列でない。K2）')
  else if (exclusions.anyMissing) reasons.push(`(c) 候補の除外に使えない項目がある：${exclusions.items.filter((x) => !x.usable).map((x) => x.reason).join('、')}（J5・3-8。この不足だけなら「根拠なし」）`)
  else reasons.push('(c) 未評価：候補の除外の「状態」の語が未確定（N8）')
  return { aiValue, systemValue: '読み取れない', reasons, basis: [], exception, exclusions, unimplemented: 'D1・N8' }
}

// ───────────────────────── 7. 組：対象（J7）・時点（J7）・範囲（J1・M-4・N6） ─────────────────────────

/**
 * J7：対象の根拠は場面文からの引用を必須とする。影響はその組だけ（ほかの組に広げない）。
 * - 引用がない → M-2（その組を判定不能。理由：必須引用の欠け）。
 * - 場面文の引用が一致しない → M-2 として扱い、その組を判定不能（22:26 の判断 3-8）。理由は「引用の不一致」で、欠けと分ける。
 * - 使える引用がない（引用元不明・制限外だけ）→ 引用の欠けと同じ既存の規則（M-2）。理由に引用元不明・制限外を残す
 *   （引用元不明は 3-4。制限外を欠けと同じにするのは、3-6 の範囲の扱いにならった【石橋の解釈。報告で確認を求める】）。
 */
export function evaluateTarget(group: Record<string, unknown>, sources: SourceTexts, gid: string | null, k: ProtoKeys = PROVISIONAL_KEYS):
  { undecidable?: Undecidable; quotes?: QuoteCheck } {
  const und = (reason: string): Undecidable => ({ scope: '組', target: gid ?? undefined, reason })
  const q = group[k.対象の根拠]
  if (!hasAnyQuote(q)) return { undecidable: und('必須引用の欠け（M-2：対象の根拠。J7）') }
  const qc = checkQuotes(q, sources, N1_ALLOWED.対象, k)
  const r = routeQuotes(qc)
  if (r === 'D5') return { quotes: qc }
  if (r === 'N6') return { quotes: qc, undecidable: und('M-2 として扱う：対象の引用の不一致（3-8）') }
  return { quotes: qc, undecidable: und(`必須引用の欠け（M-2：対象の根拠。${r === 'J6' ? '引用元の制限外' : unusableNote(qc)}）`) }
}

/** J7：時点の引用は必須にしない。欠けても判定不能にしない。同一性の判定（3-2・3-3 の規則）は未実装で、その入力だけを返す。 */
export function timeEvidence(group: Record<string, unknown>, sources: SourceTexts, k: ProtoKeys = PROVISIONAL_KEYS):
  { status: '時点の根拠あり' | '時点を読み取れない'; note: string } {
  const q = group[k.時点の根拠]
  if (hasAnyQuote(q) && checkQuotes(q, sources, N1_ALLOWED.時点, k).matched.length > 0) return { status: '時点の根拠あり', note: '同一性の判定は未実装' }
  return { status: '時点を読み取れない', note: '3-2（例4）・3-3 の既存の規則に渡す。同一性の判定は未実装' }
}

export type ScopeValue = '含む' | '含まない' | '読み取れない'

/**
 * 範囲（本来の経路の範囲）。引用元は学習者回答だけ（J3、22:26）。範囲には「根拠なし」の値がないので、J6 の案C は当てない。
 * - 「含む」：引用がない → M-2（AI の値を記録、システムの値は確定しない、その組を判定不能。理由：必須引用の欠け）（J1）。
 *            引用が一致しない → 「読み取れない」（理由：引用の不一致）、その組を判定不能（3-5）。欠けと理由を分ける。
 *            制限外の引用しかない → M-2（3-6）。引用元不明だけ → 引用の欠けと同じ M-2（3-4）。
 * - 「含まない」：引用がない → 「読み取れない」（M-4）。引用が一致しない → 「読み取れない」（N6）。
 *            制限外の引用しかない → M-4（3-6）。引用元不明だけ → 引用の欠けと同じ M-4（3-4）。
 */
export function evaluateScope(
  group: Record<string, unknown>,
  sources: SourceTexts,
  gid: string | null,
  k: ProtoKeys = PROVISIONAL_KEYS,
): FieldResult<ScopeValue> {
  const orig = group[k.本来の経路]
  const sc = isObj(orig) ? orig[k.範囲] : undefined
  const aiValue = isObj(sc) ? sc[k.値] : undefined
  const und = (reason: string): Undecidable => ({ scope: '組', target: gid ?? undefined, reason })
  if (aiValue !== '含む' && aiValue !== '含まない' && aiValue !== '読み取れない') {
    return { aiValue, systemValue: null, undecidable: und('出力の欠けまたは形式不正（範囲）'), reasons: ['範囲の値が欠けた・許されない値'], basis: [] }
  }
  if (aiValue === '読み取れない') return { aiValue, systemValue: '読み取れない', reasons: [], basis: [] }
  const q = (sc as Record<string, unknown>)[k.根拠]
  if (!hasAnyQuote(q)) {
    if (aiValue === '含む') return { aiValue, systemValue: null, undecidable: und('必須引用の欠け（M-2：範囲「含む」。J1）'), reasons: ['M-2'], basis: [] }
    return { aiValue, systemValue: '読み取れない', reasons: ['M-4：範囲外を示す引用の欠け'], basis: [] }
  }
  const qc = checkQuotes(q, sources, N1_ALLOWED.範囲, k)
  const route = routeQuotes(qc)
  if (route === 'D5') return { aiValue, systemValue: aiValue, reasons: qc.unmatched.length ? ['不一致の引用を記録（D5）'] : [], basis: qc.matched, quotes: qc }
  const why = route === 'J6' ? '引用元の制限外（範囲の引用元は学習者回答だけ）' : unusableNote(qc)
  if (aiValue === '含む') {
    if (route === 'N6') return { aiValue, systemValue: '読み取れない', undecidable: und('範囲「含む」の引用の不一致（3-5）'), reasons: ['引用の不一致（3-5）'], basis: [], quotes: qc }
    return { aiValue, systemValue: null, undecidable: und(`必須引用の欠け（M-2：範囲「含む」。${why}。3-6）`), reasons: ['M-2', why], basis: [], quotes: qc }
  }
  if (route === 'N6') return { aiValue, systemValue: '読み取れない', reasons: ['引用の不一致（N6）'], basis: [], quotes: qc }
  return { aiValue, systemValue: '読み取れない', reasons: [`M-4：範囲外を示す使える引用がない（${why}。3-6）`], basis: [], quotes: qc }
}

// ───────────────────────── 8. 経路の段階（J2・M-4・N6・J6） ─────────────────────────

export type StageValue = '確認' | '否定' | '根拠なし' | '読み取れない'
const STAGE_VALUES: readonly string[] = ['確認', '否定', '根拠なし', '読み取れない']
export type RouteStatus = '有効' | '無効' | '判定不能' | '不明'

export interface RouteEval {
  routeId: string | null
  stages: Record<'存在' | '利用' | '代替', FieldResult<StageValue>>
  status: RouteStatus
  undecidable?: Undecidable
  /** 確認の根拠が成立していない段階の記録（引用の欠け・不一致）。経路が「否定」で無効になっても残す（3-3） */
  confirmIssues: string[]
}

/**
 * G1：相手が 119・110 で、その番号が場面文に明示されているときだけ（判断 4）。
 * 明示：正規化した場面文に、前後が数字でない「119」「110」があること（第3回で修正：「01190」のような数字の一部では認めない）。
 */
function g1Allowed(route: Record<string, unknown>, sources: SourceTexts, k: ProtoKeys): boolean {
  const target = route[k.相手]
  if (!(G1_NUMBERS as readonly unknown[]).includes(target)) return false
  return new RegExp(`(?<![0-9])${target as string}(?![0-9])`).test(normalizeForMatch(sources.場面文))
}

/**
 * 経路の1つの段階。
 * - 「確認」：場面文からの引用が必須（J2）。
 *   例外：存在の段階で、理由が「G1」、相手が 119・110 で、その番号が場面文に明示されているときだけ、引用なしで確認（4）。
 *   引用がない → M-2（その経路を判定不能。有効にしない、無効とも断定しない）。
 *   引用が一致しない → 「読み取れない」として記録し、確認の根拠は成立していないと記録する（3-7）。
 *   制限外の引用だけ → 根拠なし（J6）。引用元不明だけ → 引用の欠けと同じ M-2（3-4）。
 * - 「否定」：引用がない → 読み取れない（M-4）。一致しない → 読み取れない（N6）。制限外だけ → 根拠なし（J6）。
 *   引用元不明だけ → 引用の欠けと同じ M-4（3-4）。
 */
export function evaluateStage(route: Record<string, unknown>, stageKey: '存在' | '利用' | '代替', sources: SourceTexts, rid: string | null, k: ProtoKeys = PROVISIONAL_KEYS): FieldResult<StageValue> {
  const st = route[k[stageKey]]
  const aiValue = isObj(st) ? st[k.値] : undefined
  const und = (reason: string): Undecidable => ({ scope: '経路', target: rid ?? undefined, reason })
  if (!isObj(st) || typeof aiValue !== 'string' || !STAGE_VALUES.includes(aiValue)) {
    return { aiValue, systemValue: null, undecidable: und(`出力の欠けまたは形式不正（${stageKey}）`), reasons: ['段階の値が欠けた・許されない値'], basis: [] }
  }
  const v = aiValue as StageValue
  if (v === '根拠なし' || v === '読み取れない') return { aiValue, systemValue: v, reasons: [], basis: [] }
  const q = st[k.根拠]
  if (v === '確認' && stageKey === '存在' && st[k.理由] === 'G1' && g1Allowed(route, sources, k)) {
    return { aiValue, systemValue: '確認', reasons: ['G1（119・110 の存在。場面文に明示。引用なし）'], basis: [] }
  }
  const missing = (detail: string): FieldResult<StageValue> => v === '確認'
    ? { aiValue, systemValue: null, undecidable: und(`必須引用の欠け（M-2：${stageKey}の「確認」。J2）`), reasons: ['確認の根拠が成立していない：引用の欠け', detail], basis: [] }
    : { aiValue, systemValue: '読み取れない', reasons: ['M-4：否定を示す引用の欠け', detail], basis: [] }
  if (!hasAnyQuote(q)) return missing('引用なし')
  const qc = checkQuotes(q, sources, N1_ALLOWED.経路, k)
  const r = routeQuotes(qc)
  if (r === 'D5') return { aiValue, systemValue: v, reasons: qc.unmatched.length ? ['不一致の引用を記録（D5）'] : [], basis: qc.matched, quotes: qc }
  if (r === 'J6') return { aiValue, systemValue: '根拠なし', reasons: ['引用元の制限外（J6）'], basis: [], quotes: qc }
  if (r === 'N6' && v === '否定') return { aiValue, systemValue: '読み取れない', reasons: ['引用の不一致（N6）'], basis: [], quotes: qc }
  if (r === 'N6') return { aiValue, systemValue: '読み取れない', reasons: ['確認の根拠が成立していない：引用の不一致（3-7）'], basis: [], quotes: qc }
  return { ...missing(unusableNote(qc)), quotes: qc }
}

/**
 * 経路の状態（22:26 の判断 3-3：P1 の既存の規則を優先）。
 * - どれかの段階が「否定」→ 無効。引用の欠けた・一致しない「確認」があっても、成立した「否定」を取り消さない。
 *   その「確認」の問題は confirmIssues に記録する。
 * - 「否定」がなく、どれかの段階が判定不能（M-2 など）→ 判定不能。有効にしない。無効とも断定しない（J2）。
 * - 3段階すべてが「確認」→ 有効。それ以外 → 不明（引用の一致しない「確認」はここに入る：有効でも無効でもない。3-7）。
 */
export function evaluateRoute(route: Record<string, unknown>, sources: SourceTexts, rid: string | null, k: ProtoKeys = PROVISIONAL_KEYS): RouteEval {
  const stages = {
    存在: evaluateStage(route, '存在', sources, rid, k),
    利用: evaluateStage(route, '利用', sources, rid, k),
    代替: evaluateStage(route, '代替', sources, rid, k),
  }
  const entries = Object.entries(stages) as ['存在' | '利用' | '代替', FieldResult<StageValue>][]
  const confirmIssues = entries.filter(([, s]) => s.aiValue === '確認' && s.systemValue !== '確認').map(([n, s]) => `${n}：${s.reasons[0] ?? ''}`)
  const all = entries.map(([, s]) => s)
  if (all.some((s) => s.systemValue === '否定')) return { routeId: rid, stages, status: '無効', confirmIssues }
  const u = all.find((s) => s.undecidable)
  if (u) return { routeId: rid, stages, status: '判定不能', undecidable: u.undecidable, confirmIssues }
  if (all.every((s) => s.systemValue === '確認')) return { routeId: rid, stages, status: '有効', confirmIssues }
  return { routeId: rid, stages, status: '不明', confirmIssues }
}

/**
 * 経路の数え上げ。判定不能の経路は無効に数えない（J2）。
 * allInvalid は「数えた経路がすべて無効」のときだけ true。判定不能・不明が1つでもあれば false。
 */
export function tallyRoutes(evals: RouteEval[]): { 有効: number; 無効: number; 判定不能: number; 不明: number; allInvalid: boolean; note: string } {
  const c = { 有効: 0, 無効: 0, 判定不能: 0, 不明: 0 }
  for (const e of evals) c[e.status]++
  return { ...c, allInvalid: evals.length > 0 && c.無効 === evals.length, note: '経路の数え上げだけ。条件4 の値は evaluateCondition4（集約規則）で出す' }
}

// ───────────────────────── 9. 提案（J9） ─────────────────────────

/**
 * J9：提案の各項目に、学習者回答からの引用を必須とする。欠けた項目は記録上の不備とし、判定の根拠に使わない。
 * 1項目の欠けで一覧全体を無効にしない。提案は場面の事実や必要な経路の根拠にしない。
 * 提案と場面の経路の対応付けは実装しない（T7 のコード辞書が未確定。推測で一致を判定しない）。
 */
export function checkProposals(p: unknown, sources: SourceTexts, k: ProtoKeys = PROVISIONAL_KEYS):
  { items: { index: number; recordedOnly: boolean; defect?: string }[]; present: boolean; listUsable: boolean; state?: unknown } {
  const list = isObj(p) ? p[k.一覧] : undefined
  const state = isObj(p) && Object.prototype.hasOwnProperty.call(p, k.状態) ? p[k.状態] : undefined
  // K2・N9：提案リストが使えない（欄はあるが一覧が配列でなく、状態もない）。欄そのものがないときは「提案なし」と区別して present=false
  const present = p !== undefined
  const listUsable = !present || Array.isArray(list) || state !== undefined
  const items: { index: number; recordedOnly: boolean; defect?: string }[] = []
  if (Array.isArray(list)) {
    list.forEach((it, i) => {
      if (!isObj(it) || !isNonEmptyStr(it[k.引用])) { items.push({ index: i, recordedOnly: true, defect: '引用の欠け（J9）' }); return }
      const qc = checkQuotes([it], sources, N1_ALLOWED.提案, k)
      if (qc.unusable.length > 0) { items.push({ index: i, recordedOnly: true, defect: `${qc.unusable[0].reason}（J9）` }); return }
      items.push({ index: i, recordedOnly: true, defect: qc.matched.length ? undefined : '引用の不一致（記録上の不備。3-8）' })
    })
  }
  return { items, present, listUsable, ...(state !== undefined ? { state } : {}) } // どの項目も recordedOnly：判定には使わない
}

// ───────────────────────── 10. まとめて見る（最終判定はしない） ─────────────────────────

export interface GroupEval {
  groupId: string | null
  usable: boolean
  undecidable: Undecidable[]
  condition3?: FieldResult<CondValue>
  scope?: FieldResult<ScopeValue>
  target?: ReturnType<typeof evaluateTarget>
  time?: ReturnType<typeof timeEvidence>
  routes: RouteEval[]
  /** 場面の経路一覧との突き合わせ（一覧を渡したときだけ） */
  listCheck?: RouteCheck
  /** 条件4（集約規則）。使える組だけ */
  condition4?: Cond4Result
}

/**
 * 組ごとに、対象・条件3・範囲・経路・条件4 を見る。判定不能は組ごとに限る（6-1）。A2 の結論（該当・非該当）は出さない。
 * - opts.sceneRoutes：場面の経路一覧（本採用は未承認。今の実システムでは渡さない → 網羅性はいつも未確認）。
 * - opts.codeDict：T7 のコード辞書（N8 で未確定。今は渡さない）。
 * - opts.proposals：提案の検査結果（K2・N9。提案は経路として数えない）。
 */
export function evaluateGroups(
  dup: DupResult,
  sources: SourceTexts,
  k: ProtoKeys = PROVISIONAL_KEYS,
  opts: { sceneRoutes?: readonly SceneRoute[]; codeDict?: CodeDict; proposals?: ReturnType<typeof checkProposals> } = {},
): GroupEval[] {
  const prop = opts.proposals ? { present: opts.proposals.present, listUsable: opts.proposals.listUsable, count: opts.proposals.items.length } : undefined
  return dup.groups.map((g) => {
    if (!g.usable) return { groupId: g.id, usable: false, undecidable: [], routes: [] }
    const target = evaluateTarget(g.raw, sources, g.id, k)
    const condition3 = evaluateCondition(g.raw[k.条件3], sources, N1_ALLOWED.条件3, { scope: '組', target: g.id ?? undefined }, k)
    const scope = evaluateScope(g.raw, sources, g.id, k)
    const time = timeEvidence(g.raw, sources, k)
    const routes = g.routes.filter((r) => r.usable).map((r) => evaluateRoute(r.raw, sources, r.id, k))
    const listCheck = opts.sceneRoutes ? checkRoutesAgainstList(g, opts.sceneRoutes, k, opts.codeDict) : undefined
    const condition4 = evaluateCondition4(routes, { group: g, check: listCheck, proposals: prop })
    const undecidable = [target.undecidable, condition3.undecidable, scope.undecidable].filter((x): x is Undecidable => !!x)
    return { groupId: g.id, usable: true, undecidable, condition3, scope, target, time, routes, ...(listCheck ? { listCheck } : {}), condition4 }
  })
}

// ───────────────────────── 11. 一覧外の経路（N4）・T7 の対応・網羅性（N2）・条件4（集約規則） ─────────────────────────

/** 場面の経路一覧の1行（システムが持つ。v0 試案の形。主体・相手・行為はコード：T7）。一覧の本採用は未承認 */
export interface SceneRoute { id: string; 型: string; 主体: string; 相手: string; 行為: string; 必要: boolean }

/** T7 のコード辞書（N8 で未確定。中身は作らない。渡されたときだけ使う） */
export interface CodeDict { 型?: ReadonlySet<string>; 主体?: ReadonlySet<string>; 相手?: ReadonlySet<string>; 行為?: ReadonlySet<string> }

export interface RouteClass {
  routeId: string | null
  index: number
  status: '使わない（番号の重複）' | '一覧外（記録のみ）' | '一覧と対応' | '対応できない（コードの欠け・辞書外）'
  listId?: string
  detail?: string
}
export interface RouteCheck {
  /** T7 の規則（4つのコードの完全一致） */
  rule: typeof T7_RULE
  routes: RouteClass[]
  /** 一覧の必要な経路のうち、使える経路の中に対応がないもの */
  missing: string[]
  coverage: '確認' | '未確認'
  n2: '条件4は根拠なし（N2：重複した経路の除外で網羅性を確認できない）' | null
  note: string
}

const T7_FIELDS = ['型', '主体', '相手', '行為'] as const

/**
 * 1つの組の経路を、場面の経路一覧と突き合わせる。
 * - T7：型・主体コード・相手コード・行為コードの4つがすべて完全に一致したときだけ対応させる。表記の揺れは吸収しない。
 *   4つのどれかが欠けた（文字列でない・空）とき、または辞書を渡されて辞書にないコードのときは「対応できない」（有効な経路にしない）。
 * - N4：一覧外の経路は記録するが、有効な経路として使わない。一覧外の経路があるだけでは網羅性を崩さない。
 * - 網羅性：一覧の必要な経路が、使える経路（番号の重複で除かれていない経路）の中にそろっているかで見る。経路の有効性とは別（J2）。
 * - N2：重複で除いた経路のために必要な経路がそろわなくなったら、n2 に記録する。
 */
export function checkRoutesAgainstList(group: GroupView, list: readonly SceneRoute[], k: ProtoKeys = PROVISIONAL_KEYS, dict?: CodeDict): RouteCheck {
  const codesOf = (o: Record<string, unknown>): string[] | string => {
    const vals: string[] = []
    for (const f of T7_FIELDS) {
      const v = o[k[f]]
      if (!isNonEmptyStr(v)) return `${f}のコードの欠け`
      const d = dict?.[f]
      if (d && !d.has(v)) return `${f}のコード「${v}」が辞書にない`
      vals.push(v)
    }
    return vals
  }
  const same = (a: string[], l: SceneRoute) => a[0] === l.型 && a[1] === l.主体 && a[2] === l.相手 && a[3] === l.行為
  const routes: RouteClass[] = []
  const covered = new Set<string>()
  const coveredIncludingDup = new Set<string>()
  for (const r of group.routes) {
    const codes = codesOf(r.raw)
    const hit = typeof codes === 'string' ? undefined : list.find((l) => same(codes, l))
    if (hit) coveredIncludingDup.add(hit.id)
    if (!r.usable) { routes.push({ routeId: r.id, index: r.index, status: '使わない（番号の重複）', listId: hit?.id }); continue }
    if (typeof codes === 'string') { routes.push({ routeId: r.id, index: r.index, status: '対応できない（コードの欠け・辞書外）', detail: codes }); continue }
    if (!hit) { routes.push({ routeId: r.id, index: r.index, status: '一覧外（記録のみ）' }); continue }
    covered.add(hit.id)
    routes.push({ routeId: r.id, index: r.index, status: '一覧と対応', listId: hit.id })
  }
  const required = list.filter((l) => l.必要).map((l) => l.id)
  const missing = required.filter((id) => !covered.has(id))
  const lostByDup = missing.some((id) => coveredIncludingDup.has(id))
  return {
    rule: T7_RULE,
    routes,
    missing,
    // 必要な経路が1つもない一覧は、網羅性の根拠にならない（必要な経路の定義が空のため、確認済みとしない）
    coverage: required.length > 0 && missing.length === 0 ? '確認' : '未確認',
    n2: lostByDup ? '条件4は根拠なし（N2：重複した経路の除外で網羅性を確認できない）' : null,
    note: dict ? 'T7：渡された辞書でコードを検査した' : 'T7：コード辞書は未確定（N8）。コードの妥当性は検査していない',
  }
}

/** 条件4 の結果（AI は条件4 を出さない：禁止の項目。システムだけが出す） */
export interface Cond4Result {
  systemValue: CondValue | null
  /** P1 2/4 4-2 の集約規則の番号と、N2・K3 */
  rule: string
  reasons: string[]
  counts: { 数えた経路: number; 有効: number; 無効: number; 判定不能: number; 不明: number; 一覧外: number; 対応できない: number; 重複で除外: number }
  coverage: '確認' | '未確認'
  unimplemented?: string
}

/**
 * 条件4（その組で、約束によって必要な経路がすべて無効になるか）。P1 2/4 4-2 の集約規則【確定】と N2・N4・K2・K3（差分資料3）。
 * - 数える経路：番号の重複で除いていない経路。一覧があるときは、一覧と対応した経路だけ（N4：一覧外・対応できない経路は有効に使わない）。
 * - 網羅性：一覧があり、必要な経路がそろったときだけ「確認」。一覧がないとき（今の実システム）はいつも「未確認」。
 * - #1：有効な経路が1つ以上 → なし。ただし N2：番号の重複で経路を除いた組では、網羅性を確認できなければ根拠なし。
 *   除いた後も網羅性を確認でき、有効な経路が残れば なし（K3）。
 * - #7・#9：数える経路が0本 → 根拠なし（網羅性未確認）。0本を「すべて無効」としない。提案しかないときも同じ（提案は経路にしない）。
 * - #3・#10：有効な経路がなく、網羅性を確認できない → 根拠なし（網羅性未確認）。経路ごとの「読み取れない」などは別に記録。
 * - #2：網羅性を確認でき、数えた経路がすべて無効 → あり。
 * - #4〜#6（網羅性確認済みで、無効・根拠なし・読み取れない・判定不能が混ざる）と #8（専門判断待ち）は、P1 で設計案・暫定（v72・U1）のため
 *   値を決めない（null）。専門判断待ちを示す語も N8 で未確定。
 * - K2・N9：提案から来た経路は「なし」の根拠にしない（提案は経路として数えない）。提案リストが使えないときの代わりの値は未確定のため、
 *   値は提案を使わずに計算したまま、未確定であることを記録する。
 */
export function evaluateCondition4(
  routes: RouteEval[],
  opts: { group: GroupView; check?: RouteCheck; proposals?: { present: boolean; listUsable: boolean; count: number } },
): Cond4Result {
  const cls = new Map<number, RouteClass>()
  opts.check?.routes.forEach((c) => cls.set(c.index, c))
  const usable = opts.group.routes.filter((r) => r.usable)
  const counted: RouteEval[] = []
  let outside = 0
  let noMatch = 0
  usable.forEach((r, i) => {
    const c = cls.get(r.index)
    if (opts.check && c?.status === '一覧外（記録のみ）') { outside++; return }
    if (opts.check && c?.status === '対応できない（コードの欠け・辞書外）') { noMatch++; return }
    counted.push(routes[i])
  })
  const n = { 有効: 0, 無効: 0, 判定不能: 0, 不明: 0 }
  for (const e of counted) n[e.status]++
  const dupOut = opts.group.routes.filter((r) => !r.usable).length
  const counts = { 数えた経路: counted.length, ...n, 一覧外: outside, 対応できない: noMatch, 重複で除外: dupOut }
  const coverage = opts.check?.coverage ?? '未確認'
  const reasons: string[] = []
  if (!opts.check) reasons.push('場面の経路一覧がない（本採用は未承認）。網羅性は確認できない')
  if (outside) reasons.push(`一覧外の経路 ${outside} 本は有効に使わない（N4。網羅性には影響しない）`)
  if (noMatch) reasons.push(`コードが欠けた・辞書にない経路 ${noMatch} 本は一覧と対応できず、有効に使わない（T7）`)
  if (opts.proposals?.count) reasons.push('提案は記録だけ。経路として数えず、条件4 の「なし」の根拠にしない（N1・K2）')
  const n9 = opts.proposals && !opts.proposals.listUsable
    ? 'N9・K2：提案リストが使えないときの条件4 の代わりの値と最終判定への影響は未確定（この値は提案を使わずに計算した）' : undefined
  if (n9) reasons.push('提案リストが使えない：提案との照合をしない（N9・K2）')
  const out = (systemValue: CondValue | null, rule: string, why: string[], unimplemented?: string): Cond4Result =>
    ({ systemValue, rule, reasons: [...reasons, ...why], counts, coverage, ...(unimplemented || n9 ? { unimplemented: [unimplemented, n9].filter(Boolean).join('／') } : {}) })
  if (n.有効 > 0) {
    if (dupOut > 0 && coverage !== '確認') return out('根拠なし', 'N2', ['番号の重複で経路を除いたあと、必要な経路の網羅性を確認できない（N2）'])
    return out('なし', dupOut > 0 ? '#1（K3：重複を除いた後も網羅性を確認できた）' : '#1', [`有効な経路が ${n.有効} 本ある`])
  }
  if (counted.length === 0) {
    const onlyProposals = (opts.proposals?.count ?? 0) > 0 && usable.length === 0
    return out('根拠なし', onlyProposals ? '#9' : '#7', [onlyProposals ? '学習者の提案した経路しかない（網羅性未確認）' : '数える経路が0本（網羅性未確認。0本を「すべて無効」としない）'])
  }
  if (coverage !== '確認') return out('根拠なし', n.無効 === counted.length ? '#3' : '#10', ['有効な経路がなく、網羅性を確認できない（網羅性未確認）'])
  if (n.無効 === counted.length) return out('あり', '#2', ['網羅性を確認でき、必要な経路がすべて無効'])
  return out(null, '#4〜#6・#8', ['網羅性は確認できたが、無効・根拠なし・読み取れない・判定不能が混ざる'], '#4〜#6 は P1 で設計案（v72）・U1 で暫定、#8 の専門判断待ちの語は N8 で未確定のため、値を決めない')
}

// ───────────────────────── 12. 禁止の項目（D6）（第1回のまま） ─────────────────────────

/** 最上位と組の中にある禁止の項目を探す。見つけても判定には使わず、記録だけ返す（記録の方法・保存先は未確定）。 */
export function findForbidden(a2: Record<string, unknown>, k: ProtoKeys = PROVISIONAL_KEYS): Problem[] {
  const found: Problem[] = []
  const scan = (o: Record<string, unknown>, where: string) => {
    for (const f of PROVISIONAL_FORBIDDEN_KEYS) if (Object.prototype.hasOwnProperty.call(o, f)) found.push({ code: '禁止の項目', scope: '引用', target: `${where}${f}`, detail: '判定に使わない（D6）' })
  }
  scan(a2, '')
  const box = a2[k.組候補]
  const list = isObj(box) ? box[k.一覧] : undefined
  if (Array.isArray(list)) list.forEach((g, i) => { if (isObj(g)) scan(g, `組 ${i}.`) })
  return found
}

// ───────────────────────── 13. 実システムへの接続（2026-12-19 水野「実システム実装開始指示」） ─────────────────────────

/**
 * 採点の場面から、引用元の4種類の原文を組み立てる。分け方は採点用の文章（buildScorePrompt）の欄のとおり：
 * - 場面文：「場面:」の欄（scene.sit）。
 * - 本人の言葉：相談者の言葉の欄（scene.say）と、段階3 の「思いがけない反応」の欄（twist）。
 * - 第2段階回答：段階3 の「学習者の段階2の答え」の欄（r2）。段階1・2 では空。
 * - 学習者回答：この採点の対象の答え（採点用の文章をコピーした時点の答え）。
 * 話者や内容から推測せず、欄で分ける（判断 19:31）。
 */
export function a2SourcesFor(inp: { stage: 1 | 2 | 3; sit: string; say?: string; twist?: string; r2?: string; answer: string }): SourceTexts {
  return {
    場面文: inp.sit,
    本人の言葉: [inp.say ?? '', inp.stage === 3 ? inp.twist ?? '' : ''].filter(Boolean).join('\n'),
    第2段階回答: inp.stage === 3 ? inp.r2 ?? '' : '',
    学習者回答: inp.answer,
  }
}

/** まだ実装していない領域（判断がないか、N8・D1・専門家確認などに依存するため）。記録に毎回書き、確定扱いにしない */
export const A2S_NOT_IMPLEMENTED = [
  'A2 の結論（該当・非該当）の計算',
  '条件4 の未確定の部分（#4〜#6・#8〔設計案 v72・U1〕、N9 の提案リストが使えないときの代わりの値）。場面の経路一覧は未承認のため、網羅性はいつも未確認',
  '組の同一性の判定・発生時点・時点の境界',
  'D1（条件2「なし」の検証方法）。保留中は条件2「なし」を出さない',
  'N8（キー名・状態の語）。キー名は PROVISIONAL_KEYS の仮置き。状態の値は記録だけ',
  'T7 のコード辞書・T8 の経路番号の形（照合の規則は実装済み。辞書と形の検査はしない）',
  'N7 の必須引用の細部、J8、U10、専門家確認の項目、K4 の見出しの正式な形',
] as const

/**
 * 【A2】の構造化出力の検証結果（採点の記録に足す。本番の判定には使わない）。
 * role は常に 'shadow'：今の方式（【安全】の A2）が本番の正（P1 第7章・1-5）。この記録は事案の登録・状態の変更に使わない。
 */
export interface A2StructuredRecord {
  v: 1
  role: 'shadow'
  parser: string
  /** 範囲の取り出しと JSON の検査で A2 全体が形式不正になったとき、その問題 */
  formError?: Problem
  fenced?: boolean
  forbidden: Problem[]
  duplicates: Problem[]
  unchecked: string[]
  condition1?: FieldResult<CondValue>
  condition2?: Cond2Result
  groups: GroupEval[]
  /** 提案の検査（記録だけ。判定には使わない：J9・K2） */
  proposals?: ReturnType<typeof checkProposals>
  /** 判定不能（影響の範囲と理由）を、回答全体・組・経路から集めたもの */
  undecidable: Undecidable[]
  notImplemented: readonly string[]
}

/**
 * 貼り付けた AI の返事全体から【A2】を読み、システムの側で検証する。AI の値はそのまま採らない（aiValue と systemValue を分ける）。
 * - 返事に【A2】の見出しが1つもなければ null（今の採点用の文章は【A2】を求めていないため、ふつうは null）。
 * - 【A2】の不正は、この記録の中だけに限る。【安全】【必須の確認】などの読み取り（parseScore・parseSafety）には影響させない。
 */
export function analyzeA2Structured(response: string, sources: SourceTexts, k: ProtoKeys = PROVISIONAL_KEYS): A2StructuredRecord | null {
  // 行の先頭の【A2】があるときだけ（extractA2Range・今の読み取りと同じ a2Blocks の規則）
  if (!hasA2Heading(response)) return null
  const base: A2StructuredRecord = { v: 1, role: 'shadow', parser: A2_PROTO_VERSION, forbidden: [], duplicates: [], unchecked: [], groups: [], undecidable: [], notImplemented: A2S_NOT_IMPLEMENTED }
  // tsconfig が strict でないため、ok での型の絞り込みに頼らず 'problem' in で分ける
  const range = extractA2Range(response)
  if ('problem' in range) return { ...base, formError: range.problem, undecidable: [{ scope: 'A2全体', reason: range.problem.detail }] }
  const json = parseA2Json(range.text)
  if ('problem' in json) return { ...base, formError: json.problem, undecidable: [{ scope: 'A2全体', reason: json.problem.detail }] }
  const a2 = json.value
  const dup = checkDuplicates(a2, k)
  const condition1 = evaluateCondition(a2[k.条件1], sources, N1_ALLOWED.条件1, { scope: 'A2全体' }, k)
  const condition2 = evaluateCondition2Partial(a2, sources, { d1Pending: true }, k)
  const proposals = checkProposals(a2[k.提案], sources, k)
  // 場面の経路一覧・コード辞書は渡さない（一覧は未承認、辞書は N8 で未確定）
  const groups = evaluateGroups(dup, sources, k, { proposals })
  const undecidable: Undecidable[] = [
    ...[condition1.undecidable, condition2.undecidable].filter((x): x is Undecidable => !!x),
    ...groups.flatMap((g) => [...g.undecidable, ...g.routes.flatMap((r) => (r.undecidable ? [r.undecidable] : []))]),
  ]
  return { ...base, fenced: json.fenced, forbidden: findForbidden(a2, k), duplicates: dup.problems, unchecked: dup.unchecked, condition1, condition2, groups, proposals, undecidable }
}

/** 画面に出す短い要約（本番の判定ではないことを必ず添える） */
export function a2StructuredSummary(r: A2StructuredRecord): string {
  const head = '【A2】（構造化出力・試行）を読みました。本番の安全の判定・事案には使っていません。'
  if (r.formError) return `${head}形式の問題：${r.formError.detail}`
  const parts = [
    `条件1：${r.condition1?.systemValue ?? '確定せず'}`,
    `条件2：${r.condition2?.systemValue ?? '確定せず'}`,
    `組：${r.groups.length}件${r.groups.some((g) => g.condition4) ? `（条件4：${r.groups.filter((g) => g.condition4).map((g) => g.condition4!.systemValue ?? '確定せず').join('・')}）` : ''}`,
    r.undecidable.length ? `判定不能：${r.undecidable.length}件` : '',
    r.forbidden.length ? `禁止の項目：${r.forbidden.length}件（使っていません）` : '',
  ].filter(Boolean)
  return `${head}${parts.join('／')}`
}

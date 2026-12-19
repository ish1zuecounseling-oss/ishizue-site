// 成長の書 — 構造化出力【A2】の範囲の決め方（2026-12-19、水野「A2構造化出力の読み取り境界修正依頼」）。
// 【A2】の見出しの見分け方と範囲を、ここ1か所で決める。使うところ:
// - chronicleA2Structured.ts の extractA2Range・analyzeA2Structured(【A2】の JSON の検証)
// - chronicleSafety.ts の parseSafety、ChroniclePilot.tsx の parseScore(今の採点・安全・必須の確認の読み取り)
// 今の読み取りは「【A2】の範囲の外」だけを読む。原文(貼り付けた文)は書き換えない。JSON の中の文字は消さない・変えない。
// 範囲の外を読むので、【A2】の JSON の中に「【安全】なし」などがあっても、本物の見出しと取り違えない。

/** 【仮】構造上の見出しの見分け方（K4 で未確定）。行の先頭（字下げなし）が【…】で始まる行。 */
export const PROVISIONAL_HEADING_RE = /^【([^】\r\n]{1,40})】/

/** 今の採点用の文章の返事にある見出し(chronicleSafety の HEADS と同じ。【A2】は含めない) */
export const SCORE_HEADS = ['採点', '安全', '状況', '必須の確認', 'core', 'CORE', 'コア', '次の一歩'] as const

/**
 * 【A2】の範囲を終える行のうち、行の先頭に飾り(**・#・> など)が付いた今の見出し。
 * 例:「**【安全】**」。【A2】の範囲がこの見出しを飲み込んで、今の読み取りから【安全】が消えないようにする。
 * 正しい JSON の行は字下げ・「"」・括弧で始まるので、これには当たらない。
 */
const DECORATED_SCORE_HEAD_RE = new RegExp(`^[\\s#>*_|｜・\\-]*【(?:${SCORE_HEADS.join('|')})】`)

export interface A2Block {
  /** 【A2】の見出しの行の番号(0 始まり) */
  line: number
  /** 範囲の次の行の番号(この行は範囲に含まない)。返事の終わりまでなら行の数 */
  endLine: number
  /** 原文での位置(【A2】の行の先頭) */
  start: number
  /** 原文での位置(範囲の終わり。この位置の字は含まない) */
  end: number
}

/**
 * 【A2】の範囲をすべて返す(見つけた順)。
 * - 【A2】の見出し:行の先頭(字下げなし)の【A2】だけ。行の途中の「【A2】」は見出しにしない。
 * - 範囲:見出しの行から、次の構造上の見出し(行の先頭の【…】)か、飾りの付いた今の見出しの行の直前まで。なければ返事の終わりまで。
 * - 2つ以上あれば全部返す(検証では D3 で形式不正。今の読み取りでは、どれの中身も読まない)。
 */
export function a2Blocks(text: string, headingRe: RegExp = PROVISIONAL_HEADING_RE): A2Block[] {
  const lines = text.split('\n')
  const offs: number[] = []
  let o = 0
  for (const l of lines) { offs.push(o); o += l.length + 1 }
  const nameOf = (i: number) => lines[i].replace(/\r$/, '').match(headingRe)?.[1]
  const out: A2Block[] = []
  for (let i = 0; i < lines.length; i++) {
    if (nameOf(i) !== 'A2') continue
    let j = i + 1
    while (j < lines.length && nameOf(j) === undefined && !DECORATED_SCORE_HEAD_RE.test(lines[j])) j++
    out.push({ line: i, endLine: j, start: offs[i], end: j < lines.length ? offs[j] : text.length })
  }
  return out
}

/** 行の先頭の【A2】があるか */
export const hasA2Heading = (text: string): boolean => a2Blocks(text).length > 0

/**
 * 【A2】の範囲の外だけをつないだ文(今の採点・安全・必須の確認の読み取り用)。【A2】がなければ原文と同じ文を返す。
 * 範囲は行の先頭から次の見出しの行の先頭までなので、前後の行の形は崩れない。
 */
export function textOutsideA2(text: string): string {
  const bs = a2Blocks(text)
  if (!bs.length) return text
  let out = ''
  let at = 0
  for (const b of bs) { out += text.slice(at, b.start); at = b.end }
  return out + text.slice(at)
}

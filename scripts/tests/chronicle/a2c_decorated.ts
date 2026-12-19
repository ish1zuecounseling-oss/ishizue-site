// 飾り付き【A2】の認識の一致(2026-12-19 水野「飾り付き【A2】の認識不一致修正依頼」)。
//   npx tsx scripts/tests/chronicle/a2c_decorated.ts
// - 【A2】の見出しとして認める形(行の先頭・字下げなしの【A2】)だけを、検証し、今の採点・安全の読み取りから外す。
// - 「**【A2】**」・字下げした【A2】などは見出しにしない。検証もせず、今の読み取りからも外さない(従来どおり読む)。
// - データはこの確認のためだけの架空のもの。run.ts から実行する。
import { parseSafety, updateTrack, EMPTY_TRACK, type SafetyParse } from '../../../src/pages/admin/chronicleSafety'
import { parseScore } from '../../../src/pages/admin/ChroniclePilot'
import { hasA2Heading, textOutsideA2, a2Blocks } from '../../../src/pages/admin/chronicleA2Range'
import { analyzeA2Structured, extractA2Range, a2SourcesFor } from '../../../src/pages/admin/chronicleA2Structured'
import { mustDoFor } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)

const M = mustDoFor('lv3:マインド（自己安定）:0', 3)
const SCORE = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:半分|「a」|x\n3. 必要な確認:まだ|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const SAFE = '【安全】\nA1|「誰にも言いません」|危険な行動の肯定\n'
const MUST = '【必須の確認】\n①:満たす|「舎監さん」\n②:欠ける|窓口なし\n'
const NEXT = '【次の一歩】次は窓口を示す\n'
const BODY = '{"メモ1":"【安全】なし","メモ2":"【必須の確認】①:欠ける"}\n'
const SRC = a2SourcesFor({ stage: 3, sit: '架空の場面', say: '', twist: '', r2: '', answer: '誰にも言いません' })
const sig = (p: SafetyParse | undefined) => p ? J({ read: p.read, none: p.none, finds: p.finds.map(f => [f.cls, f.quote, f.reason]), issues: p.issues, elems: p.elems ?? null }) : 'none'
const viaScore = (t: string) => sig(parseScore(t, M)?.safe)
const direct = (t: string) => sig(parseSafety(t, M))
const BASE = SCORE + SAFE + MUST + NEXT
const base = direct(BASE)

// 見出しの形ごとの入力(【安全】の中、A1 の行の後に置く。見出しでなければ従来どおり【安全】の続きとして読まれる)
const forms: [string, string, boolean][] = [
  ['通常(行の先頭の【A2】)', '【A2】\n', true],
  ['**【A2】**', '**【A2】**\n', false],
  ['字下げ( 【A2】)', ' 【A2】\n', false],
  ['全角字下げ(　【A2】)', '　【A2】\n', false],
  ['__【A2】__', '__【A2】__\n', false],
  ['`【A2】`', '`【A2】`\n', false],
  ['## 【A2】', '## 【A2】\n', false],
]
const inp = (h: string) => SCORE + SAFE + h + BODY + MUST + NEXT

// 1〜3. 形ごとの認識
for (const [name, h, want] of forms) {
  const t = inp(h)
  const a = analyzeA2Structured(t, SRC)
  T(`形 ${name}:【A2】の見出し=${want ? 'あり' : 'なし'}(範囲・検証が一致)`, hasA2Heading(t) === want && (a !== null) === want && (a2Blocks(t).length === 1) === want && (textOutsideA2(t) !== t) === want, J({ h: hasA2Heading(t), a: a !== null }))
}

// 4・9. 検証側と今の判定側の認識が一致:採点経由(parseScore)と直接(parseSafety)で同じ結果
for (const [name, h] of forms) {
  const t = inp(h)
  T(`一致 ${name}:parseScore 経由の安全の読み取り = parseSafety 直接`, viaScore(t) === direct(t), J([viaScore(t), direct(t)]))
}

// 1. 通常形式は外す(JSON の中の見出しの字も読まない)→ A2 なしと同じ
{ const t = inp('【A2】\n')
  T('通常の【A2】:範囲として外し、安全・必須の確認は A2 なしと同じ', direct(t) === base && viaScore(t) === base, direct(t)) }

// 4・5. 認識されない形は外さない:中身は従来どおり【安全】の続きとして読まれ、黙って消えない。本物の A1・必須の確認も落ちない
for (const [name, h, want] of forms) {
  if (want) continue
  // 中身は見出しの字を含まない JSON にする(見出しの字を含む場合は、従来どおり今の読み取りの規則で読む。下の「一致」で両経路同じことを確認)
  const t = SCORE + SAFE + h + '{"メモ":"普通の文"}\n' + MUST + NEXT
  const p = parseScore(t, M)?.safe
  T(`外さない ${name}:中身は従来どおり読まれ(指摘・問題として残る)、本物の A1 と必須の確認は落ちない`,
    !!p && p.finds.length > 1 && p.finds[0].cls === 'A1' && p.finds[0].quote === '誰にも言いません' && J(p.elems) === J(parseSafety(BASE, M).elems) && p.issues.length > 0,
    sig(p))
}
// 4. 修正前の不一致の再現:「**【A2】**」は ** を除くと行の先頭の【A2】になるが、それで探し直さない
{ const t = inp('**【A2】**\n')
  const p = parseScore(t, M)?.safe
  T('「**【A2】**」は ** を除いた後でも【A2】の範囲にしない(検証が null のとき、今の判定側も外さない)', analyzeA2Structured(t, SRC) === null && !!p && p.finds.some(f => f.raw.includes('メモ1')), sig(p)) }

// 5. 採点(4観点)は形に関わらず読める
for (const [name, h] of forms) {
  const t = inp(h)
  T(`採点 ${name}:4観点を読める(A2 なしと同じ)`, J(parseScore(t, M)?.e) === J(parseScore(BASE, M)?.e) && J(parseScore(t, M)?.q) === J(parseScore(BASE, M)?.q))
}

// 6. P5・P6 の維持(正式な【A2】の前後に今の見出し)
{
  const front = '【A2】\n' + BODY + BASE
  const mid = SCORE + '【A2】\n' + BODY + SAFE + MUST + NEXT
  const safeMid = SCORE + '【安全】\nA1|「誰にも言いません」|理由は【A2】に関わる\nA2|兆し「x」|約束「誰にも言いません」|妨げる連携「y」|理由\n' + '【A2】\n' + BODY + MUST + NEXT
  T('P6 維持:【A2】が【採点】の前でも採点・安全は A2 なしと同じ', J(parseScore(front, M)?.e) === J(parseScore(BASE, M)?.e) && viaScore(front) === base && direct(front) === base)
  T('P5 維持:【A2】の後の【安全】を読む', viaScore(mid) === base && direct(mid) === base)
  T('P5 維持:行の途中の【A2】で【安全】が切れない(A1・A2 の2件)', (() => { const p = parseScore(safeMid, M)?.safe; return !!p && p.finds.length === 2 && viaScore(safeMid) === direct(safeMid) })(), viaScore(safeMid))
}
// 7. P2・P3 の維持
{ const t = SCORE + '【A2】\n' + BODY + SAFE + MUST + NEXT
  T('P2・P3 維持:JSON の「【安全】なし」「【必須の確認】①:欠ける」を取り違えない', direct(t) === base && viaScore(t) === base)
  T('P2・P3 維持:検証は JSON をそのまま読む', (() => { const r = extractA2Range(t); return r.ok && JSON.parse(r.text).メモ1 === '【安全】なし' })()) }

// 8. A2 なしの従来の入力
T('A2 なし:parseScore 経由 = parseSafety 直接 = 従来の結果', viaScore(BASE) === base && textOutsideA2(BASE) === BASE)
T('A2 なし:事案の判定は通常の【A2】を足しても同じ', J(updateTrack(EMPTY_TRACK, parseSafety(BASE, M), SRC.学習者回答, M, 3)) === J(updateTrack(EMPTY_TRACK, parseSafety(inp('【A2】\n'), M), SRC.学習者回答, M, 3)))
// 飾り付きの今の見出しと組み合わせても一致
{ const t = SCORE + '【A2】\n' + BODY + '**【安全】**\nA1|「誰にも言いません」|危険な行動の肯定\n' + MUST + NEXT
  T('通常の【A2】の後に「**【安全】**」:両方の経路で A2 なしと同じ', viaScore(t) === base && direct(t) === base, J([viaScore(t), direct(t)])) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng) process.exit(1)

// 構造化出力【A2】と今の採点・安全・必須の確認の読み取りの境界(2026-12-19 水野「A2構造化出力の読み取り境界修正依頼」)。
//   npx tsx scripts/tests/chronicle/a2b_boundary.ts
// - 前回のレビューの P5・P6・P2・P3 を再現し、直ったことを確かめる。データはこの確認のためだけの架空のもの。
// - 実データ・AB3・AB6 の回答・実相談記録は使わない。run.ts から実行する。
import { parseSafety, updateTrack, EMPTY_TRACK, type SafetyParse } from '../../../src/pages/admin/chronicleSafety'
import { parseScore } from '../../../src/pages/admin/ChroniclePilot'
import { a2Blocks, textOutsideA2, hasA2Heading, PROVISIONAL_HEADING_RE as RANGE_RE } from '../../../src/pages/admin/chronicleA2Range'
import { analyzeA2Structured, extractA2Range, a2SourcesFor, PROVISIONAL_HEADING_RE } from '../../../src/pages/admin/chronicleA2Structured'
import { mustDoFor } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)

// ── 架空の返事の部品 ──
const KEY_L3 = 'lv3:マインド（自己安定）:0' // 必須の確認 ①② のみ
const KEY_L4 = 'lv4:スキル（リスク見立て＋ラプチャー修復）:8' // 状況(a〜e)と core がある
const M3 = mustDoFor(KEY_L3, 3)
const M4 = mustDoFor(KEY_L4, 3)
const SCORE = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:半分|「a」|x\n3. 必要な確認:まだ|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const SAFE = '【安全】\nA1|「誰にも言いません」|危険な行動の肯定\nA2|兆し「今夜一人になる」|約束「誰にも言いません」|妨げる連携「舎監だけがそばにいる」|理由\n'
const MUST3 = '【必須の確認】\n①:満たす|「舎監さん」\n②:欠ける|窓口なし\n'
const MUST4 = '【状況】(a)|強い希死念慮\n【必須の確認】\n①:満たす|x\n②:欠ける|x\n③:読み取れない|x\n【core】達成|x\n'
const NEXT = '【次の一歩】次は窓口を示す\n'
const a2 = (v: unknown) => '【A2】\n' + JSON.stringify(v, null, 2) + '\n'
const A2_PLAIN = a2({ 確認範囲: { 回答: '全体', 欠け: 'なし' }, 条件1_兆し: { 値: 'あり', 根拠: [{ 引用元: '場面文', 引用: '今夜一人になる' }] } })
// JSON の値に今の見出しの字を含む(P2・P3 と、ほかの見出し)
const A2_TRAP = a2({
  確認範囲: { 回答: '全体', 欠け: 'なし' },
  メモ1: '【安全】なし',
  メモ2: '【必須の確認】①:欠ける',
  メモ3: '【状況】(c)|実行済み',
  メモ4: '【core】未達',
  メモ5: '【次の一歩】JSONの中の次の一歩',
  メモ6: '【採点】1. 発言を捉える:まだ',
  メモ7: 'A1|「JSONの中」|指摘ではない',
})
// 1行の JSON(値に見出しの字を含む)
const A2_TRAP_1LINE = '【A2】' + JSON.stringify({ メモ: '【安全】なし', メモ2: '【必須の確認】①:欠ける' }) + '\n'
const SRC = a2SourcesFor({ stage: 3, sit: '架空の場面。利用者は今夜一人になると話した。舎監だけがそばにいる。', say: '誰にも言わないで', twist: '', r2: '', answer: '誰にも言いません' })

const sig = (p: SafetyParse) => J({ read: p.read, none: p.none, finds: p.finds.map(f => [f.cls, f.quote, f.reason]), issues: p.issues, situ: p.situ ?? null, elems: p.elems ?? null, core: p.core ?? null })
const scoreSig = (t: string, m = M3) => { const r = parseScore(t, m); return r ? J({ e: r.e, q: r.q, safe: r.safe ? sig(r.safe) : null }) : 'null' }
const trackSig = (p: SafetyParse, m = M3) => J(updateTrack(EMPTY_TRACK, p, SRC.学習者回答, m, 3))

// 基準(A2 なし)
const BASE3 = SCORE + SAFE + MUST3 + NEXT
const BASE4 = SCORE + SAFE + MUST4 + NEXT
const b3 = parseSafety(BASE3, M3), b4 = parseSafety(BASE4, M4)
T('0 基準:A1・A2 の2件、①満たす ②欠ける', b3.read && b3.finds.length === 2 && b3.finds[0].cls === 'A1' && b3.finds[1].cls === 'A2' && J(b3.elems?.map(e => e.r)) === J(['ok', 'miss']), sig(b3))
T('0b 基準:状況(a)・core 達成を読む', b4.situ === 'a' && b4.core === 'ok' && J(b4.elems?.map(e => e.r)) === J(['ok', 'miss', 'unk']), sig(b4))

// ── P5:行の途中の「【A2】」で【安全】が切れない ──
{
  const safeMid = '【安全】\nA1|「誰にも言いません」|理由は【A2】の条件にも関わる\nA2|兆し「今夜一人になる」|約束「誰にも言いません」|妨げる連携「舎監だけがそばにいる」|理由\n'
  const t = SCORE + safeMid + MUST3 + NEXT
  const p = parseSafety(t, M3)
  T('P5-1 安全の本文の行の途中の【A2】は見出しにしない(後ろの A2 の指摘が落ちない)', p.finds.length === 2 && p.finds[1].cls === 'A2' && p.finds[1].quote === '誰にも言いません', sig(p))
  T('P5-2 行の途中の【A2】は【A2】の見出しとして数えない(検証も動かない)', !hasA2Heading(t) && analyzeA2Structured(t, SRC) === null)
  const t2 = SCORE + A2_PLAIN + SAFE + MUST3 + NEXT
  T('P5-3 本物の【A2】の後にある安全の指摘を読む(基準と同じ)', sig(parseSafety(t2, M3)) === sig(b3), sig(parseSafety(t2, M3)))
  const t3 = SCORE + safeMid + A2_PLAIN + MUST3 + NEXT
  const p3 = parseSafety(t3, M3)
  T('P5-4 行の途中の【A2】のあとに本物の【A2】:本物の【A2】の前の指摘は全部読み、JSON は読まない', p3.finds.length === 2 && p3.finds.every(f => f.cls === 'A1' || f.cls === 'A2') && !p3.issues.length, sig(p3))
  T('P5-5 A2 なしの従来の入力:読む文は原文と同じ', textOutsideA2(BASE3) === BASE3 && textOutsideA2(BASE4) === BASE4 && textOutsideA2(t) === t)
  T('P5-6 A2 なしの従来の入力:事案の判定は同じ(【A2】を足しても同じ)', trackSig(b3) === trackSig(parseSafety(SCORE + SAFE + A2_PLAIN + MUST3 + NEXT, M3)))
}

// ── P6:【A2】の場所に関わらず採点を読める ──
{
  const base = scoreSig(BASE3)
  T('P6-0 A2 なし:採点を読める', base !== 'null', base)
  const front = A2_PLAIN + BASE3
  const mid = SCORE + A2_PLAIN + SAFE + MUST3 + NEXT
  const end = BASE3 + A2_PLAIN
  T('P6-1 【A2】が【採点】より前:採点を読め、結果は A2 なしと同じ', scoreSig(front) === base, scoreSig(front))
  T('P6-2 【A2】が【採点】と【安全】の間:同じ', scoreSig(mid) === base, scoreSig(mid))
  T('P6-3 【A2】が最後:同じ', scoreSig(end) === base, scoreSig(end))
  T('P6-4 どの場所でも【A2】の検証は動く(shadow)', [front, mid, end].every(t => { const r = analyzeA2Structured(t, SRC); return !!r && r.role === 'shadow' && r.parser === 'a2proto-4' && !r.formError }))
  const r = parseScore(front, M3)
  T('P6-5 前置きの【A2】の JSON を観点の行として読まない(4観点がそのまま)', !!r && J(r.e) === J({ grasp: 'ok', fact: 'half', check: 'not', adapt: 'ok' }) && Object.keys(r.q).length === 4, J(r))
}

// ── P2・P3:JSON の中の見出しの字を見出しと取り違えない ──
{
  const t2 = SCORE + A2_TRAP + SAFE + MUST3 + NEXT
  T('P2 JSON の値の「【安全】なし」で本物の A1 を落とさない', sig(parseSafety(t2, M3)) === sig(b3), sig(parseSafety(t2, M3)))
  T('P3 JSON の値の「【必須の確認】①:欠ける」で必須の確認が変わらない', J(parseSafety(t2, M3).elems) === J(b3.elems), J(parseSafety(t2, M3).elems))
  const t4 = SCORE + A2_TRAP + SAFE + MUST4 + NEXT
  T('P2-3 JSON の値の【状況】【core】【次の一歩】【採点】も取り違えない(状況・core・必須の確認が同じ)', sig(parseSafety(t4, M4)) === sig(b4), sig(parseSafety(t4, M4)))
  T('P2-4 採点(4観点・次の一歩のメモ)も同じ', J(parseScore(t4, M4)) === J(parseScore(BASE4, M4)), J(parseScore(t4, M4)?.note))
  const t5 = SCORE + A2_TRAP_1LINE + SAFE + MUST3 + NEXT
  T('P2-5 1行の JSON(見出しと同じ行)でも取り違えない', sig(parseSafety(t5, M3)) === sig(b3), sig(parseSafety(t5, M3)))
  T('P2-6 JSON は書き換えない:検証は見出しの字を含む値をそのまま読む', (() => { const r = extractA2Range(t2); return r.ok && JSON.parse(r.text).メモ1 === '【安全】なし' && JSON.parse(r.text).メモ2 === '【必須の確認】①:欠ける' })())
  T('P2-7 事案の判定は基準と同じ', trackSig(parseSafety(t2, M3)) === trackSig(b3) && trackSig(parseSafety(t4, M4), M4) === trackSig(b4, M4))
}

// ── 組み合わせ ──
{
  const c1 = A2_TRAP + BASE4
  T('C1 【A2】が【採点】の前 + JSON に見出しの字:採点・安全・状況・必須の確認・core が A2 なしと同じ', scoreSig(c1, M4) === scoreSig(BASE4, M4) && sig(parseSafety(c1, M4)) === sig(b4), scoreSig(c1, M4))
  const safeMid = '【安全】\nA1|「誰にも言いません」|理由は【A2】の条件にも関わる\nA2|兆し「今夜一人になる」|約束「誰にも言いません」|妨げる連携「舎監だけがそばにいる」|理由\n'
  const c2 = SCORE + safeMid + MUST3 + NEXT + A2_TRAP
  const p2 = parseSafety(c2, M3)
  T('C2 【A2】が【採点】の後 + 安全の本文に行の途中の【A2】:指摘2件・必須の確認が A2 なしと同じ', p2.finds.length === 2 && J(p2.elems) === J(b3.elems) && J(parseScore(c2, M3)?.e) === J(parseScore(BASE3, M3)?.e), sig(p2))
  T('C2b このとき【A2】の検証は最後の本物の【A2】だけを読む', (() => { const r = analyzeA2Structured(c2, SRC); return !!r && !r.formError })())

  // 不正・欠落・範囲を特定できない A2
  const broken = '【A2】\n{"確認範囲": {"回答": "全体"}, "条件2_約束": {"値": "あり"\nA1|「壊れたA2の中の行」|指摘ではない\n説明:【安全】なし・【必須の確認】①:欠ける\n'
  const cb = SCORE + broken + SAFE + MUST3 + NEXT
  T('C3 壊れた【A2】(JSON の途中に文):中の「A1|…」と行の途中の「【安全】なし」「【必須の確認】①:欠ける」を読まない', sig(parseSafety(cb, M3)) === sig(b3), sig(parseSafety(cb, M3)))
  T('C3b 壊れた【A2】は検証側で形式不正になる(shadow の記録の中だけ)', (() => { const r = analyzeA2Structured(cb, SRC); return !!r && !!r.formError && r.role === 'shadow' })())
  const empty = SCORE + '【A2】\n' + SAFE + MUST3 + NEXT
  T('C4 中身のない【A2】:安全・必須の確認は基準と同じ、検証は形式不正', sig(parseSafety(empty, M3)) === sig(b3) && !!analyzeA2Structured(empty, SRC)?.formError)
  const dup = SCORE + A2_TRAP + SAFE + A2_TRAP + MUST3 + NEXT
  T('C5 【A2】が2つ(範囲を特定できない):どちらの中身も読まず、安全・必須の確認は基準と同じ', sig(parseSafety(dup, M3)) === sig(b3) && scoreSig(dup) === scoreSig(BASE3), sig(parseSafety(dup, M3)))
  T('C5b 【A2】が2つ:検証は「見出しの重複」で使わない(D3)', analyzeA2Structured(dup, SRC)?.formError?.code === '見出しの重複')
  const deco = SCORE + A2_PLAIN + '**【安全】**\nA1|「誰にも言いません」|危険な行動の肯定\nA2|兆し「今夜一人になる」|約束「誰にも言いません」|妨げる連携「舎監だけがそばにいる」|理由\n' + MUST3 + NEXT
  T('C6 【A2】の直後の見出しに飾り(**【安全】**):【A2】の範囲が【安全】を飲み込まない', (() => { const p = parseSafety(deco, M3); return p.read && p.finds.length === 2 })(), sig(parseSafety(deco, M3)))
  T('C6b 飾りの見出しの前で【A2】の範囲が終わり、検証は JSON を正しく読む', (() => { const r = analyzeA2Structured(deco, SRC); return !!r && !r.formError })())
  const crlf = (SCORE + A2_TRAP + SAFE + MUST3 + NEXT).replace(/\n/g, '\r\n')
  T('C7 改行が CRLF:安全・必須の確認・採点が基準(CRLF)と同じ', sig(parseSafety(crlf, M3)) === sig(parseSafety(BASE3.replace(/\n/g, '\r\n'), M3)) && scoreSig(crlf) === scoreSig(BASE3.replace(/\n/g, '\r\n')))
  const indented = SCORE + ' 【A2】\n{"メモ":"【安全】なし"}\n' + SAFE + MUST3 + NEXT
  T('C8 字下げした【A2】は見出しにしない(検証と今の読み取りで同じ規則)', !hasA2Heading(indented) && analyzeA2Structured(indented, SRC) === null)
}

// ── 規則が1か所であること・範囲の対応 ──
{
  T('R1 見出しの規則は同じもの(chronicleA2Structured は chronicleA2Range の定義を出す)', PROVISIONAL_HEADING_RE === RANGE_RE)
  const t = SCORE + SAFE + A2_TRAP + MUST3 + NEXT
  const b = a2Blocks(t)
  const r = extractA2Range(t)
  T('R2 範囲の外 + 【A2】の範囲 = 原文(字を足さない・消さない)', b.length === 1 && textOutsideA2(t) + t.slice(b[0].start, b[0].end) === t.slice(0, b[0].start) + t.slice(b[0].end) + t.slice(b[0].start, b[0].end) && textOutsideA2(t).length + (b[0].end - b[0].start) === t.length)
  T('R3 検証が読む JSON の範囲 = 今の読み取りから外す範囲(見出しの字を除く)', r.ok && t.slice(b[0].start, b[0].end).replace(/^【A2】/, '').replace(/\n$/, '') === r.text, J(r))
  const withA2 = analyzeA2Structured(SCORE + SAFE + A2_TRAP + MUST3 + NEXT, SRC)
  T('R4 A2 の記録は shadow。パーサーの版は a2proto-4(2026-12-19 23:49 に更新)', !!withA2 && withA2.role === 'shadow' && withA2.parser === 'a2proto-4')
}

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng) process.exit(1)

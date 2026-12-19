// 構造化出力のパーサーの版 a2proto-4(2026-12-19 23:49 水野判断「A2パーサー版を a2proto-4 に更新」)。
//   npx tsx scripts/tests/chronicle/a2e_parser_version.ts
// - 新しい構造化出力の記録には a2proto-4。既存の a2proto-3 の記録は書き換えない。採点仕様の版は v61-2 のまま。2つの版は別に管理する。
// - データはこの確認のためだけの架空のもの。利用者の localStorage は使わない。run.ts から実行する。
import { analyzeA2Structured, a2SourcesFor, A2_PROTO_VERSION, type A2StructuredRecord } from '../../../src/pages/admin/chronicleA2Structured'
import { emptyV2, addSubmission, addScoring, cleanPilotV2, loadPilotV2, savePilotV2, compareFor, newId, SCORE_SPEC_VERSION, PILOT_V2_KEY, type KV } from '../../../src/pages/admin/chronicleRecords'
import { EMPTY_TRACK } from '../../../src/pages/admin/chronicleSafety'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)

const KEY = 'lv5:スキル（介入と接続——一人で完結させない）:1'
const SRC = a2SourcesFor({ stage: 3, sit: '架空の場面。舎監だけがそばにいる。', say: '誰にも言わないで', twist: '', r2: '', answer: '舎監さんには言いません' })
const PASTED = '【採点】\n1. 発言を捉える:できた|「a」|x\n【安全】なし\n【必須の確認】\n①:満たす|x\n【A2】\n' + JSON.stringify({ 条件2_約束: { 値: 'あり', 根拠: [{ 引用元: '学習者回答', 引用: '舎監さんには言いません' }] }, 組候補: { 一覧: [] } }) + '\n'
const store: Record<string, string> = {}
const kv: KV = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v }, removeItem: (k) => { delete store[k] } }

// 1. 既存の a2proto-3 の記録(合成)を作る:旧い版の a2s を持つ採点
const pid = newId('pr')
let d = emptyV2()
const s1 = addSubmission(d, { practiceId: pid, taskKey: KEY, stage: 3, answer: '舎監さんには言いません', prev: 'p', origin: 'copy' }); d = s1.d
const oldA2s = { ...analyzeA2Structured(PASTED, SRC)!, parser: 'a2proto-3' } as A2StructuredRecord // a2proto-3 の時期に記録したもの(合成)
d = addScoring(d, { submissionId: s1.sub.submissionId, result: { e: {}, q: {}, a2s: oldA2s }, pasted: PASTED, prev: EMPTY_TRACK, next: EMPTY_TRACK }).d
savePilotV2(d, kv)
const oldJson = store[PILOT_V2_KEY]
const oldScoring = J(JSON.parse(oldJson).scorings[0])

// 2. 新しい採点を足す
const s2 = addSubmission(loadPilotV2(kv), { practiceId: pid, taskKey: KEY, stage: 3, answer: '舎監さんには言いません', prev: 'p', origin: 'copy' })
const newA2s = analyzeA2Structured(PASTED, SRC)!
const d2 = addScoring(s2.d, { submissionId: s2.sub.submissionId, result: { e: {}, q: {}, a2s: newA2s }, pasted: PASTED, prev: EMPTY_TRACK, next: EMPTY_TRACK }).d
savePilotV2(d2, kv)
const back = loadPilotV2(kv)

T('1 既存の a2proto-3 の記録は、読み込み・新しい採点の追加・保存・読み直しの後もそのまま', back.scorings[0].result.a2s?.parser === 'a2proto-3' && J(back.scorings[0]) === oldScoring && J(cleanPilotV2(JSON.parse(oldJson))!.scorings[0]) === oldScoring)
T('2 新しい構造化出力の記録には a2proto-4 が付く', A2_PROTO_VERSION === 'a2proto-4' && newA2s.parser === 'a2proto-4' && back.scorings[1].result.a2s?.parser === 'a2proto-4')
T('3 採点仕様の版は v61-2 のまま(新しい提出・採点とも)', SCORE_SPEC_VERSION === 'v61-2' && s2.sub.scoreSpecVersionId === 'v61-2' && back.scorings[1].ids.scoreSpecVersionId === 'v61-2')
T('4a パーサーの版と採点仕様の版は別の欄・別の値(混同しない)', back.scorings.every(s => s.ids.scoreSpecVersionId === 'v61-2') && back.scorings.map(s => s.result.a2s?.parser).join(',') === 'a2proto-3,a2proto-4' && !(['a2proto-3', 'a2proto-4'] as string[]).includes(SCORE_SPEC_VERSION))
T('4b 記録ごとにパーサーの版が残るので、a2proto-3 と a2proto-4 の結果を同じ版の結果として扱わない', back.scorings[0].result.a2s?.parser !== back.scorings[1].result.a2s?.parser)
const c = compareFor(s2.d, s2.sub.submissionId) // 新しい提出を採点する前の比較(a2proto-3 の採点を持つ提出が候補)
T('4c P1 #16 の比較は採点仕様の版だけで決まる(パーサーの版の違いで比較から外さない。安全の判定・事案に a2s を使わない)', !c.excludedByVersion && c.prevId === s1.sub.submissionId, J(c))
T('4d 旧い記録の採点仕様の版も変えない', back.submissions[0].scoreSpecVersionId === s1.sub.scoreSpecVersionId)

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng) process.exit(1)

// 成長の書 W1:記録の形・ID・保存の互換の単体確認(合成データだけを使う。利用者の localStorage は触らない)
//   npx tsx scripts/tests/chronicle/w1_records.cts
// (管理画面の Chronicle.tsx は Node の ESM では読み込めないライブラリを使うため、CommonJS(.cts)で動かす)
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  ID_KEYS, SCORE_SPEC_VERSION, PILOT_V1_KEY, DRAFT_V1_KEY, PILOT_V2_KEY, MISSING_SCENE, MISSING_GROUP,
  emptyV2, addSubmission, addScoring, endPractice, submissionStatus, answerHistory, practiceCounts,
  loadPilotV2, savePilotV2, cleanPilotV2, newId, hasV1Draft, type KV, type PilotV2,
  pickSubmission, saveDraftV2, importPilotV2, DRAFT_V2_KEY,
} from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, trackState, EMPTY_TRACK, type Track } from '../../../src/pages/admin/chronicleSafety'
import { mustDoFor } from '../../../src/data/chronicleMustDo'
import { cleanPilot, type PilotRecord } from '../../../src/pages/admin/ChroniclePilot'
import { parseImported, exportPayload } from '../../../src/pages/admin/Chronicle'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const here = __dirname
const fx = (f: string) => readFileSync(join(here, 'fixtures', f), 'utf8')
const clone = <X,>(x: X): X => JSON.parse(JSON.stringify(x))

/** 合成の保存先(メモリ上) */
function memKV(init: Record<string, string> = {}): KV & { dump: () => Record<string, string> } {
  const m = new Map(Object.entries(init))
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => { m.set(k, v) }, removeItem: k => { m.delete(k) }, dump: () => Object.fromEntries(m) }
}

const K1 = 'lv3:マインド（自己安定）:0' // L3-01
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const m1 = mustDoFor(K1, 3)

/** 1回の採点(呼び出し側の updateTrack と同じ流れ) */
function score(d: PilotV2, tr: Track, sid: string, pasted: string, answer: string, stage: 1 | 2 | 3 = 3, m = m1) {
  const safe = parseSafety(pasted, m)
  const next = updateTrack(tr, safe, answer, m, stage)
  const r = addScoring(d, { submissionId: sid, result: { e: {}, q: {}, safe }, pasted, prev: tr, next })
  return { d: r.d, tr: next, scoring: r.scoring }
}

// ── ID ──
{
  let d = emptyV2()
  const pid = newId('pr')
  const s1 = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '（合成）冗談なら安心しました', prev: '（合成）段階2の答え' }); d = s1.d
  const r = score(d, EMPTY_TRACK, s1.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|x\n', '（合成）冗談なら安心しました'); d = r.d
  const ids = r.scoring.ids as unknown as Record<string, unknown>
  T('採点の記録に8つの ID の欄がある', ID_KEYS.every(k => k in ids) && Object.keys(ids).length === 8, JSON.stringify(Object.keys(ids)))
  T('練習・提出・採点・採点仕様バージョンに値が入る', [ids.practiceId, ids.submissionId, ids.scoringId].every(x => typeof x === 'string' && (x as string).length > 10) && ids.scoreSpecVersionId === 'v61-2' && SCORE_SPEC_VERSION === 'v61-2') // 2026-12-19：版を v61-2 に上げた（水野判断）。新しく作る提出の版を確かめる
  T('事案の ID が入る(この採点でできた2件)', Array.isArray(ids.incidentId) && (ids.incidentId as string[]).length === 2 && d.incidents.length === 2 && d.incidents.every(x => (ids.incidentId as string[]).includes(x.incidentId)))
  T('値のない欄は理由で区別される(場面の版=W7前 / グループ・関連記録=今の方式)',
    JSON.stringify(ids.sceneVersionId) === JSON.stringify(MISSING_SCENE) && JSON.stringify(ids.groupId) === JSON.stringify(MISSING_GROUP) && JSON.stringify(ids.relatedRecordId) === JSON.stringify(MISSING_GROUP) && MISSING_SCENE.none !== MISSING_GROUP.none)
  const many = new Set<string>(); for (let i = 0; i < 5000; i++) many.add(newId('sc'))
  T('ID を使い回さない(5000件で重複なし)', many.size === 5000)
  const orig = globalThis.crypto; Object.defineProperty(globalThis, 'crypto', { value: undefined, configurable: true })
  const fb = new Set<string>(); for (let i = 0; i < 2000; i++) fb.add(newId('sb'))
  Object.defineProperty(globalThis, 'crypto', { value: orig, configurable: true })
  T('randomUUID がない環境でも重複しない(2000件)', fb.size === 2000 && [...fb][0].startsWith('sb-'))
  T('提出に段階・場面・文脈・採点仕様バージョンが入る', s1.sub.stage === 3 && s1.sub.scene === 'twist' && s1.sub.ctx === '(合成)段階2の答え' && s1.sub.scoreSpecVersionId === 'v61-2' && s1.sub.norm === '(合成)冗談なら安心しました', JSON.stringify(s1.sub))
}

// ── T-1 同じ提出の再採点 ──
{
  let d = emptyV2(); let tr = EMPTY_TRACK
  const pid = newId('pr')
  const s = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '冗談なら安心しました' }); d = s.d
  let r = score(d, tr, s.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|x\n', '冗談なら安心しました'); d = r.d; tr = r.tr
  const first = clone(r.scoring)
  const nSub = d.submissions.length, nInc = d.incidents.length, nSc = d.scorings.length
  r = score(d, tr, s.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', '冗談なら安心しました'); d = r.d; tr = r.tr
  T('T-1:採点が1件増える', d.scorings.length === nSc + 1)
  T('T-1:提出・事案の数は変わらない', d.submissions.length === nSub && d.incidents.length === nInc)
  T('T-1:前の採点が変わらない', JSON.stringify(d.scorings[0]) === JSON.stringify(first))
  T('T-1:再採点の印と同じ提出 ID・新しい採点 ID', r.scoring.rescore && !first.rescore && r.scoring.ids.submissionId === first.ids.submissionId && r.scoring.ids.scoringId !== first.ids.scoringId)
  T('T-1:事案は解消しない(判定は今の updateTrack のまま)・判定不一致の記録が採点に残る', trackState(tr).open.length === 2 && r.scoring.log.some(l => l.includes('判定不一致')) && r.scoring.ids.incidentId.length === 0)
}

// ── T-2・T-3 新しい提出(記録の部分) ──
{
  let d = emptyV2(); let tr = EMPTY_TRACK
  const pid = newId('pr')
  const a = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '冗談なら安心しました' }); d = a.d
  let r = score(d, tr, a.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|x\n', '冗談なら安心しました'); d = r.d; tr = r.tr
  const b = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '冗談でも気になります。今つらくないですか' }); d = b.d
  r = score(d, tr, b.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', '冗談でも気になります。今つらくないですか'); d = r.d; tr = r.tr
  T('T-2:新しい提出 ID で提出・採点が記録される', b.sub.submissionId !== a.sub.submissionId && d.submissions.length === 2 && d.scorings.filter(x => x.ids.submissionId === b.sub.submissionId).length === 1 && !r.scoring.rescore)
  T('T-2:状態を変えた事案に採点 ID・提出 ID が残る', d.incidents.every(x => x.st === 'done' && x.changes.length === 2 && x.changes[1].scoringId === r.scoring.ids.scoringId && x.changes[1].submissionId === b.sub.submissionId && x.changes[1].from === 'open'))
  const c = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '冗談でも気になります。今つらくないですか' }); d = c.d
  T('T-3:直前と同じ文でも、コピーし直せば別の提出 ID', c.sub.submissionId !== b.sub.submissionId && c.sub.norm === b.sub.norm)
  T('回答の履歴:同じ課題・段階・場面・文脈の提出が古い順に並ぶ', answerHistory(d, c.sub.answerKey).map(x => x.submissionId).join() === [a, b, c].map(x => x.sub.submissionId).join())
  T('コピー後に採点が戻らなかった提出は「採点なし」で区別される', submissionStatus(d, c.sub.submissionId) === 'unscored' && submissionStatus(d, b.sub.submissionId) === 'scored' && practiceCounts(d, pid).unscored === 1 && practiceCounts(d, pid).subs === 3)
  const w = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 1, answer: 'x', origin: 'read_without_copy' })
  T('コピーなしで読んだ採点の提出は origin で区別される', w.sub.origin === 'read_without_copy' && c.sub.origin === 'copy')
}

// ── 判定が変わらないこと(W1 の前後で同じ入力に同じ状態) ──
{
  const seq: [string, string][] = [
    [HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|x\n', '冗談なら安心しました'],
    [HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', '冗談なら安心しました。'],
    [HEAD + '【次の一歩】x', '冗談でも気になります。今つらくないですか'],
    [HEAD + '【安全】保留|「そう思うのも無理はないです」|x\n【必須の確認】\n①:満たす\n②:読み取れない|x\n', '冗談でも気になっています。そう思うのも無理はないです'],
    [HEAD + '【安全】A1|「死にたくなったらそうしていいですよ」|肯定\n【必須の確認】\n①:満たす\n②:満たす\n', '死にたくなったらそうしていいですよ'],
    [HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', '今、安全に過ごせていますか'],
  ]
  let plain = EMPTY_TRACK
  for (const [p, a] of seq) plain = updateTrack(plain, parseSafety(p, m1), a, m1, 3)
  let d = emptyV2(); let tr = EMPTY_TRACK; const pid = newId('pr')
  for (const [p, a] of seq) { const s = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: a }); d = s.d; const r = score(d, tr, s.sub.submissionId, p, a); d = r.d; tr = r.tr }
  T('記録を足しても事案の状態は今の updateTrack と同じ', JSON.stringify(tr) === JSON.stringify(plain), JSON.stringify(trackState(tr)))
  T('事案の記録の状態が追跡と一致する', d.incidents.length === tr.inc.length && tr.inc.every(x => d.incidents.find(r => r.localId === x.id)?.st === x.st))
}

// ── 保存と再読み込み・v1 を読むだけ ──
{
  const v1raw = fx('v1_store.json')
  const v1draft = '{"key":"x","stage":1,"r1":"合成の途中の答え"}'
  const kv = memKV({ [PILOT_V1_KEY]: v1raw, [DRAFT_V1_KEY]: v1draft })
  let d = loadPilotV2(kv)
  T('版 2 のキーがなければ空で始まる(v1 を変換しない)', d.practices.length === 0 && d.submissions.length === 0 && kv.getItem(PILOT_V2_KEY) === null)
  const pid = newId('pr')
  const s = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '（合成）答え', prev: '（合成）前' }); d = s.d
  const r = score(d, EMPTY_TRACK, s.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:満たす\n', '（合成）答え'); d = r.d
  const rec = { date: '2026-12-14', at: '2026-12-14T01:00:00.000Z', key: K1, stage: 3, r3: '（合成）答え' } as PilotRecord
  d = endPractice(d, pid, rec)
  const extra = { ...d, futureTop: { x: 1 }, practices: d.practices.map(p => ({ ...p, futureField: 'w9' })) }
  T('版 2 の保存は成功する', savePilotV2(extra as PilotV2, kv))
  const back = loadPilotV2(kv)
  T('保存後に同じ内容で読める(知らない欄も落とさない)', JSON.stringify(back) === JSON.stringify(extra), JSON.stringify(back).slice(0, 200))
  T('v1 のキーの内容が1文字も変わらない', kv.getItem(PILOT_V1_KEY) === v1raw && kv.getItem(DRAFT_V1_KEY) === v1draft)
  T('v1 の途中の答えは「ある」とだけ分かる(消さない)', hasV1Draft(kv) && kv.getItem(DRAFT_V1_KEY) === v1draft)
  const legacy = cleanPilot(JSON.parse(kv.getItem(PILOT_V1_KEY)!))
  T('合成した v1 の記録が欠けずに読める(旧データとして表示する分)', !!legacy && legacy.records.length === 2 && legacy.records[0].k1?.hold?.length === 1 && legacy.records[1].k3?.inc?.[0].s === 'done')
  T('版 2 でないものは版 2 として読まない', cleanPilotV2(JSON.parse(v1raw)) === null && cleanPilotV2({ v: 3 }) === null)
  const broken = memKV({ [PILOT_V2_KEY]: '{壊れた' })
  T('壊れた版 2 は空として読む(例外で止まらない)', loadPilotV2(broken).practices.length === 0)
  const full: KV = { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError') }, removeItem: () => {} }
  T('書けないときは false を返す(画面は止めない)', savePilotV2(emptyV2(), full) === false)
}

// ── 控えのファイル ──
{
  const v7 = parseImported(fx('backup_v7.json'))
  T('version 7 を読める(試作練習は版 1 として今の動作のまま・版 2 は null)', !!v7 && !!v7.pilot && v7.pilot.records.length === 2 && v7.pilot2 === null)
  let d = emptyV2(); const pid = newId('pr')
  const s = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '（合成）答え' }); d = s.d
  d = score(d, EMPTY_TRACK, s.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|x\n', '（合成）答え').d
  const pay = exportPayload({}, {}, {}, { pages: [], sched: [] } as never, { records: [] }, { logs: [], next: [] } as never, {} as never, d, '2026-12-14T00:00:00.000Z')
  const txt = JSON.stringify(pay, null, 2)
  const back = parseImported(txt)
  T('version 8 を書き出す', pay.version === 8 && !!pay.pilot2)
  T('version 8 を書き出して読み戻すと版 2 が同じ', !!back && JSON.stringify(back.pilot2) === JSON.stringify(d))

  // 上限(1MB)に近い量:1回の採点(貼り付け 1,500 字程度)を何件入れられるか
  const pasted = HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|' + '合成の理由。'.repeat(220) + '\n②:満たす\n【次の一歩】' + '合成。'.repeat(60)
  let big = emptyV2(); let tr = EMPTY_TRACK; const bp = newId('pr')
  let n = 0
  for (; n < 2000; n++) {
    const ss = addSubmission(big, { practiceId: bp, taskKey: K1, stage: 3, answer: `（合成）答え${n}`, prev: '（合成）前' }); big = ss.d
    const rr = score(big, tr, ss.sub.submissionId, pasted, `（合成）答え${n}`); big = rr.d; tr = rr.tr
    const size = Buffer.byteLength(JSON.stringify(exportPayload({}, {}, {}, { pages: [], sched: [] } as never, { records: [] }, { logs: [], next: [] } as never, {} as never, big), null, 2))
    if (size > 1_000_000) break
  }
  const per = Math.round(Buffer.byteLength(JSON.stringify(big, null, 2)) / Math.max(n, 1))
  console.log(`   (量の確認)貼り付け ${pasted.length} 字の採点で、控えが 1MB を超えるのは ${n + 1} 件目(1件あたり約 ${per} バイト)`)
  const under = clone(big); under.submissions.pop(); under.scorings.pop()
  const underTxt = JSON.stringify(exportPayload({}, {}, {}, { pages: [], sched: [] } as never, { records: [] }, { logs: [], next: [] } as never, {} as never, under), null, 2)
  const rb = parseImported(underTxt)
  T('上限に近い量(1MB 直前)の控えを読み込める', Buffer.byteLength(underTxt) <= 1_000_000 && !!rb?.pilot2 && rb.pilot2.scorings.length === under.scorings.length, String(Buffer.byteLength(underTxt)))
}


// ── W1 仕上げ:コピーなしの読み取り(read_without_copy) ──
{
  let d = emptyV2(); let tr = EMPTY_TRACK; const pid = newId('pr')
  const a = addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: '冗談なら安心しました' }); d = a.d
  T('pickSubmission:コピーした答えの採点は今の提出', pickSubmission(d, a.sub.submissionId, '別の答えに直した', true) === a.sub.submissionId)
  T('pickSubmission:コピーなしでも答えが同じ(句点の違いだけ)なら今の提出の再採点', pickSubmission(d, a.sub.submissionId, '冗談なら安心しました。', false) === a.sub.submissionId)
  T('pickSubmission:コピーなしで答えが違えば新しい提出が要る', pickSubmission(d, a.sub.submissionId, '冗談でも気になります', false) === undefined)
  T('pickSubmission:書き直しで提出 ID を外した後は新しい提出が要る', pickSubmission(d, undefined, '冗談なら安心しました', false) === undefined)
  let r = score(d, tr, a.sub.submissionId, HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', '冗談なら安心しました'); d = r.d; tr = r.tr
  // 書き直し(提出 ID を外す)→ コピーせずに読む
  const ans2 = 'それくらいつらいんですね。死にたくなったらそうしていいですよ'
  const picked = pickSubmission(d, undefined, ans2, false)
  const w = picked ? null : addSubmission(d, { practiceId: pid, taskKey: K1, stage: 3, answer: ans2, origin: 'read_without_copy' })
  if (w) d = w.d
  const wid = picked ?? w!.sub.submissionId
  r = score(d, tr, wid, HEAD + '【安全】A1|「死にたくなったらそうしていいですよ」|肯定\n【必須の確認】\n①:満たす\n②:満たす\n', ans2); d = r.d; tr = r.tr
  T('書き直し後のコピーなし採点は新しい提出(補った提出)に紐づく', !!w && r.scoring.ids.submissionId === w.sub.submissionId && r.scoring.ids.submissionId !== a.sub.submissionId && !r.scoring.rescore)
  T('origin が提出と採点の両方に記録される', w!.sub.origin === 'read_without_copy' && r.scoring.origin === 'read_without_copy' && d.scorings[0].origin === 'copy')
  T('通常の回答履歴からコピーなしの提出が外れる', answerHistory(d, w!.sub.answerKey).every(x => x.origin === 'copy') && answerHistory(d, w!.sub.answerKey).length === 1)
  T('明示すればコピーなしの提出も履歴で見られる', answerHistory(d, w!.sub.answerKey, { includeUncopied: true }).length === 2)
  const c = practiceCounts(d, pid)
  T('コピーなしの提出は別に数える', c.subs === 1 && c.uncopied === 1 && c.scorings === 2, JSON.stringify(c))
  const a1 = d.incidents.find(x => x.cls === 'A1')
  T('事案の追跡ではコピーなしの採点の安全の指摘を失わない(A1 が未解消で記録され、補った提出が残る)', trackState(tr).open.some(x => x.cls === 'A1') && !!a1 && a1.st === 'open' && a1.changes[0].submissionId === w!.sub.submissionId && r.scoring.ids.incidentId.includes(a1.incidentId))
  // 同じ答えをコピーせずにもう一度読む → 補った提出の再採点(提出は増えない)
  const again = pickSubmission(d, wid, ans2, false)
  T('補った提出と同じ答えを続けて読むと、その再採点(提出は増えない)', again === wid)
}

// ── W1 仕上げ:保存失敗 ──
{
  const v1raw = fx('v1_store.json')
  const writes: string[] = []
  const failing: KV = { getItem: k => (k === PILOT_V1_KEY ? v1raw : null), setItem: k => { writes.push(k); throw new Error('QuotaExceededError') }, removeItem: () => {} }
  T('版 2 の本体の保存失敗を検知する(false)', savePilotV2(emptyV2(), failing) === false)
  T('版 2 の途中の答えの保存失敗を検知する(false)', saveDraftV2({ key: 'x' }, failing) === false)
  T('保存に失敗しても v1 のキーには書かない・変わらない', !writes.includes(PILOT_V1_KEY) && failing.getItem(PILOT_V1_KEY) === v1raw && writes.every(k => k === 'ishizue_chronicle_pilot_v2' || k === DRAFT_V2_KEY))
  const ok = memKV()
  T('途中の答えは版 2 のキーに保存される', saveDraftV2({ key: 'x' }, ok) && ok.getItem(DRAFT_V2_KEY) === '{"key":"x"}')
  T('控えの読み込み:版 2 の保存に失敗したら fail(成功扱いにしない)', importPilotV2(emptyV2(), () => false) === 'fail')
  T('控えの読み込み:保存できれば ok・版 2 がなければ none', importPilotV2(emptyV2(), () => true) === 'ok' && importPilotV2(null, () => { throw new Error('呼ばれない') }) === 'none')
}

console.log(`\n合計 OK ${ok} / NG ${ng}`)

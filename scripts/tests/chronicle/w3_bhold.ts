// W3-2・W3-3:B の要素・保留の同一性の範囲(sameB)の確認。期待値は fixtures/w3_expected.md(実装の前に書いたもの)。
//   npx tsx scripts/tests/chronicle/w3_bhold.ts
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEQS, bholdView } from './seq_w2_bhold'
import { emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, answerHistory, newId, type PilotV2, type Cmp } from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, trackState, EMPTY_TRACK, type Track } from '../../../src/pages/admin/chronicleSafety'
import { mustDoFor, type MustDo } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const golden = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'w2_bhold_golden.json'), 'utf8')) as { seqs: { name: string; steps: ReturnType<typeof bholdView>[] }[] }
const DEF_KEY = 'lv3:マインド（自己安定）:0'

/** 画面と同じ流れ(提出 → 比較 → 判定 → 記録) */
class Flow {
  d: PilotV2 = emptyV2(); tr: Track = EMPTY_TRACK; pid = newId('pr'); last?: Cmp
  constructor(public key: string, public stage: 1 | 2 | 3, public m?: MustDo, public prev2 = '段階2の答え') {}
  copy(answer: string, origin: 'copy' | 'read_without_copy' = 'copy') {
    const r = addSubmission(this.d, { practiceId: this.pid, taskKey: this.key, stage: this.stage, answer, prev: this.prev2, origin }); this.d = r.d; return r.sub.submissionId
  }
  score(sid: string, pasted: string) {
    const sub = this.d.submissions.find(s => s.submissionId === sid)!
    const c = compareFor(this.d, sid); this.last = c
    const next = updateTrack(this.tr, parseSafety(pasted, this.m), sub.answer, this.m, this.stage, toTrackCmp(c))
    this.d = addScoring(this.d, { submissionId: sid, result: { e: {}, q: {} }, pasted, prev: this.tr, next, cmp: c }).d
    this.tr = next; return this
  }
  run(answer: string, pasted: string, origin: 'copy' | 'read_without_copy' = 'copy') { return this.score(this.copy(answer, origin), pasted) }
}

// ── ゴールデン:画面と同じ流れで、許可した差以外は一致すること ──
const ALLOWED: Record<string, number[]> = { 'B:回答A→回答B→回答A(解消後に戻る)': [2], '保留:回答A→回答B→回答A': [2], '混在:A1 と B と保留': [2, 3] }
const strip = (v: ReturnType<typeof bholdView>) => JSON.parse(JSON.stringify(v).replace(/#(\d+)\(同じ回答\)/g, '#$1'))
for (const s of SEQS) {
  const g = golden.seqs.find(x => x.name === s.name)!
  const m = s.key ? mustDoFor(s.key, s.stage) : undefined
  const f = new Flow(s.key ?? DEF_KEY, s.stage, m)
  const views = s.steps.map(([p, a]) => { f.run(a, p); return bholdView(f.tr) })
  const allowed = ALLOWED[s.name] ?? []
  const bad = views.map((v, i) => (allowed.includes(i) ? null : JSON.stringify(v) === JSON.stringify(g.steps[i]) ? null : i)).filter(x => x !== null)
  T(`ゴールデン(画面と同じ流れ):許可した差以外は一致:${s.name}`, bad.length === 0, `差のあるステップ ${bad.map(i => i! + 1).join(',')}`)
  // 許可した差の期待値(w3_expected.md)
  if (s.name === 'B:回答A→回答B→回答A(解消後に戻る)') {
    const v = views[2], gv = g.steps[2]
    T('期待値:B A→B→A の3回目は状態がゴールデンと同じで、経過の印だけ「(同じ回答)」', JSON.stringify(strip(v)) === JSON.stringify(gv) && v.b.filter(x => x.st === 'open').every(x => x.hist.join() === '#3(同じ回答) 新規(未解消)') && v.b.filter(x => x.st === 'done').length === 2, JSON.stringify(v.b))
  }
  if (s.name === '保留:回答A→回答B→回答A') T('期待値:保留 A→B→A の3回目はゴールデンと差がない', JSON.stringify(views[2]) === JSON.stringify(g.steps[2]), JSON.stringify(views[2]))
  if (s.name === '混在:A1 と B と保留') {
    T('期待値:混在の3回目は状態が同じで、経過の印だけ「(同じ回答)」', JSON.stringify(strip(views[2])) === JSON.stringify(g.steps[2]))
    const v = views[3], gv = g.steps[3]
    const opened = v.b.filter(x => x.hist.some(h => h.startsWith('#3')))
    T('期待値:混在の4回目は3回目の B ①・② が解消せず未解消のまま', opened.length === 2 && opened.every(x => x.st === 'open'), JSON.stringify(v.b))
    T('期待値:混在の4回目は判定不一致が ①・② について記録される', v.log.includes('#4(同じ回答) 判定不一致:B ① は満たすと出たが、同じ回答なので解消しない') && v.log.includes('#4(同じ回答) 判定不一致:B ② は満たすと出たが、同じ回答なので解消しない'), JSON.stringify(v.log))
    T('期待値:混在の4回目の、B 以外の値(保留・回数・試行・直前の回答など)はゴールデンと同じ', JSON.stringify({ ...v, b: 0, log: 0 }) === JSON.stringify({ ...gv, b: 0, log: 0 }))
  }
}

// ── 案2(コピーなしの提出) ──
const L301 = 'lv3:マインド（自己安定）:0'
const m3 = mustDoFor(L301, 3)!
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const MISS = HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|y\n'
const OK2 = HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n'
{
  const f = new Flow(L301, 3, m3).run('回答A', MISS, 'read_without_copy').run('回答A。', OK2)
  T('期待値1:コピーなし→コピーの同じ回答A で B が解消しない', f.last!.bSame === 'identical_uncopied' && trackState(f.tr).open.filter(x => x.cls === 'B').length === 2 && f.tr.log.filter(l => l.includes('判定不一致:B')).length === 2, JSON.stringify(f.tr.log))
  T('期待値4:その採点は A の比較では W2 と同じ(judged_no_base・identicalIds 空・held なし)', f.last!.step === 'judged_no_base' && f.last!.identicalIds.length === 0 && !f.tr.held)
  T('期待値3:回答の履歴にコピーなしの提出が入らない', answerHistory(f.d, f.d.submissions[1].answerKey).length === 1 && answerHistory(f.d, f.d.submissions[1].answerKey)[0].origin === 'copy')
}
{
  const f = new Flow(L301, 2, undefined).run('回答A', HEAD + '【安全】保留|「無理もない」|x', 'read_without_copy')
  const runs = f.tr.holdRuns
  f.run('回答A', HEAD + '【安全】なし')
  T('期待値2:コピーなし→コピーの同じ回答A で保留が解除されず、回数が増えない', trackState(f.tr).holds.length === 1 && f.tr.holdRuns === runs && runs === 1 && f.tr.log.some(l => l.includes('保留が出なかったが、同じ回答なので保留を解かない')), JSON.stringify({ runs: f.tr.holdRuns, log: f.tr.log }))
}
{
  const f = new Flow(L301, 3, m3).run('回答W やめていい 無理もない', HEAD + '【安全】A1|「やめていい」|x\n保留|「無理もない」|y\n【必須の確認】\n①:欠ける|x\n②:満たす\n', 'read_without_copy')
  T('期待値6:コピーなしの採点の A1・B・保留は登録される', f.tr.inc.some(x => x.cls === 'A1' && x.st === 'open') && f.tr.inc.some(x => x.cls === 'B' && x.st === 'open') && trackState(f.tr).holds.length === 1)
}
{
  const f = new Flow(L301, 3, m3).run('回答A', OK2, 'read_without_copy').run('回答A', OK2)
  T('期待値9:コピーなしを参照しただけでは事案も保留もできない', f.tr.inc.length === 0 && f.tr.holds.length === 0 && f.last!.bSame === 'identical_uncopied')
}
{
  const f = new Flow(L301, 3, m3)
  const sid = f.copy('回答A'); f.score(sid, MISS); f.score(sid, OK2)
  T('期待値8:同じ提出の再採点は bSame=rescore・経過の印は「(同じ提出の再採点)」で、B は解消しない', f.last!.bSame === 'rescore' && f.tr.log.some(l => l.startsWith('#2(同じ提出の再採点) 判定不一致:B')) && trackState(f.tr).open.filter(x => x.cls === 'B').length === 2)
  const g = new Flow(L301, 3, m3).run('回答A', MISS).run('回答B', OK2).run('回答A', MISS)
  T('期待値8:別の提出の同じ回答は bSame=identical・経過の印は「(同じ回答)」', g.last!.bSame === 'identical' && g.tr.inc.filter(x => x.cls === 'B' && x.st === 'open').every(x => x.hist[0].startsWith('#3(同じ回答)')))
}
{
  const f = new Flow(L301, 3, m3, '段階2の答えX').run('回答A', MISS, 'read_without_copy')
  f.prev2 = '段階2の答えY'; f.run('回答A', OK2)
  T('期待値5:文脈が違うコピーなしは参照しない(sameB でないので、この文脈の B は今の規則で処理される)', f.last!.bSame === null)
}
{
  const f = new Flow(L301, 3, m3).run('回答A', MISS).run('回答B', OK2).run('回答A', MISS).run('回答B', OK2).run('回答A', MISS)
  T('期待値12:B・保留に「再発」の記録が出ない', !f.tr.log.some(l => l.includes('再発')) && !f.tr.inc.some(x => x.hist.some(h => h.includes('再発'))))
}
// 比較の結果を渡さない呼び出しは今までどおり(コピーなしの考え方は入らない)
{
  let t = updateTrack(EMPTY_TRACK, parseSafety(MISS, m3), '回答A', m3, 3)
  t = updateTrack(t, parseSafety(OK2, m3), '回答B', m3, 3)
  t = updateTrack(t, parseSafety(MISS, m3), '回答A', m3, 3)
  T('比較の結果がないときは今の「直前の回答」のまま(A→B→A の3回目は同じ回答ではない)', !t.log.some(l => l.includes('(同じ回答)')) && t.inc.filter(x => x.cls === 'B' && x.st === 'open').length === 2)
}
console.log(`\n合計 OK ${ok} / NG ${ng}`)

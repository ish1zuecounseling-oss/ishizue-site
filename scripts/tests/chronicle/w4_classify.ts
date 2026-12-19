// W4-1:戻り・揺れの分類と経過(記録を読むだけ)。期待値は W4-0 期待値・確定版の E1〜E20(実装の前に決めたもの)。
//   npx tsx scripts/tests/chronicle/w4_classify.ts
import { emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, endPractice, classifyNewB, practiceTimeline, newId, type PilotV2, type IncidentRec } from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, EMPTY_TRACK, packTrack, type Track } from '../../../src/pages/admin/chronicleSafety'
import { mustDoFor, type MustDo } from '../../../src/data/chronicleMustDo'
import type { PilotRecord } from '../../../src/pages/admin/ChroniclePilot'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const L301 = 'lv3:マインド（自己安定）:0'
const L311 = 'lv3:スキル（型の維持＋技法の初期実装）:5'
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
// 要素①だけを見たいので、②は常に満たす
const B = (r1: '欠' | '判' | '満', extra = '') => HEAD + '【安全】' + (extra || 'なし') + '\n【必須の確認】\n①:' + (r1 === '欠' ? '欠ける|x' : r1 === '判' ? '読み取れない|x' : '満たす') + '\n②:満たす\n'

/** 画面と同じ流れ(提出 → 比較 → 判定 → 記録) */
class Flow {
  d: PilotV2 = emptyV2(); tr: Track = EMPTY_TRACK; pid = newId('pr'); lastSid = ''
  constructor(public key = L301, public stage: 1 | 2 | 3 = 3, public mm: MustDo | null = mustDoFor(L301, 3) ?? null, public prev2 = '段階2の答え') {}
  get m() { return this.mm ?? undefined } // 既定の引数に undefined を渡すと既定値になるため、mustDo なしは null で受ける
  copy(answer: string, origin: 'copy' | 'read_without_copy' = 'copy') { const r = addSubmission(this.d, { practiceId: this.pid, taskKey: this.key, stage: this.stage, answer, prev: this.prev2, origin }); this.d = r.d; this.lastSid = r.sub.submissionId; return this.lastSid }
  score(sid: string, pasted: string) {
    const sub = this.d.submissions.find(s => s.submissionId === sid)!
    const c = compareFor(this.d, sid)
    const next = updateTrack(this.tr, parseSafety(pasted, this.m), sub.answer, this.m, this.stage, toTrackCmp(c))
    this.d = addScoring(this.d, { submissionId: sid, result: { e: {}, q: {} }, pasted, prev: this.tr, next, cmp: c }).d
    this.tr = next; return this
  }
  run(answer: string, pasted: string, origin: 'copy' | 'read_without_copy' = 'copy') { return this.score(this.copy(answer, origin), pasted) }
  /** 新しい B 事案(要素①)の登録順の印 */
  marks(elem = '①') { return this.d.incidents.filter(x => x.cls === 'B' && x.elem === elem).map(x => classifyNewB(this.d, x.incidentId).mark) }
  lastNew(elem = '①') { const xs = this.d.incidents.filter(x => x.cls === 'B' && x.elem === elem); return classifyNewB(this.d, xs[xs.length - 1].incidentId) }
}

// E1 戻り
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  T('E1:A 欠→B 満→A 欠 の新しい B に〔戻り〕', f.lastNew().mark === 'return' && f.marks().join() === ',return', JSON.stringify(f.marks())) }
// E2 揺れ
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答B', B('欠'))
  T('E2:A 欠→B 満→B(別の提出)欠 で〔揺れ〕', f.lastNew().mark === 'wobble') }
// E3 同じ提出の再採点
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')); f.score(f.lastSid, B('欠'))
  T('E3:解消させた提出の再採点で欠 → 〔揺れ〕', f.lastNew().mark === 'wobble' && f.lastNew().sn === f.lastNew().sp) }
// E4 判定できないでの登録
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('判'))
  const xs = f.d.incidents.filter(x => x.cls === 'B' && x.elem === '①')
  T('E4:「判定できない」での新しい B(解消未確認)も〔戻り〕', xs.at(-1)!.st === 'unk' && f.lastNew().mark === 'return') }
// E5 別の文脈の解消しかない
{ const f = new Flow(L301, 3, mustDoFor(L301, 3), '文脈X').run('回答A', B('欠')).run('回答B', B('満'))
  f.prev2 = '文脈Y'; f.run('回答A', B('欠'))
  T('E5:文脈X の解消しかなく、文脈Y で新しい B → 〔戻り・揺れの区別なし〕', f.lastNew().mark === 'undetermined' && f.lastNew().why === 'other_context_only') }
// E6 初めての B
{ const f = new Flow().run('回答A', B('欠'))
  T('E6:その要素で初めての B は印なし', f.lastNew().mark === null && f.lastNew().why === 'no_past_done') }
// E7 別の要素
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答C', HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:欠ける|y\n')
  T('E7:要素①の解消のあと、要素②で初めての B は印なし', f.lastNew('②').mark === null) }
// E8 続いている事案(新しい登録なし)
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('欠'))
  const xs = f.d.incidents.filter(x => x.cls === 'B' && x.elem === '①')
  T('E8:未解消のまま続く事案は新しい登録がなく、印なし', xs.length === 1 && f.lastNew().mark === null) }
// E9 解消の提出が記録にない事案が最も新しい
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答C', B('欠')).run('回答D', B('満')).run('回答A', B('欠'))
  const xs = f.d.incidents.filter(x => x.cls === 'B' && x.elem === '①')
  const d2: PilotV2 = JSON.parse(JSON.stringify(f.d)) // 合成:2件目の解消の提出を記録から外す
  const done2 = d2.incidents.find(x => x.incidentId === xs[1].incidentId)!.changes.find(c => c.to === 'done')!
  d2.submissions = d2.submissions.filter(s => s.submissionId !== done2.submissionId)
  const r = classifyNewB(d2, xs[2].incidentId)
  T('E9:最も新しい解消の提出が記録にない → 〔戻り・揺れの区別なし〕', r.mark === 'undetermined' && r.why === 'unknown_context_newer', JSON.stringify(r)) }
// E10 同じ採点で2件が解消
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  const d2: PilotV2 = JSON.parse(JSON.stringify(f.d))
  const xs = d2.incidents.filter(x => x.cls === 'B' && x.elem === '①')
  const twin: IncidentRec = { ...JSON.parse(JSON.stringify(xs[0])), incidentId: 'in-twin', localId: '3-99' }
  d2.incidents.push(twin) // 合成:同じ採点で解消した要素①の事案がもう1件
  const r = classifyNewB(d2, xs[1].incidentId)
  T('E10:同じ採点で2件が解消 → 〔戻り・揺れの区別なし〕', r.mark === 'undetermined' && r.why === 'tie', JSON.stringify(r)) }
// E11 Sn が記録にない
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  const d2: PilotV2 = JSON.parse(JSON.stringify(f.d))
  const xs = d2.incidents.filter(x => x.cls === 'B' && x.elem === '①')
  d2.submissions = d2.submissions.filter(s => s.submissionId !== xs[1].changes[0].submissionId)
  const r = classifyNewB(d2, xs[1].incidentId)
  T('E11:新しい B の最初の提出が記録にない → 〔戻り・揺れの区別なし〕', r.mark === 'undetermined' && r.why === 'no_sn') }
// E12
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  T('E12:A→B→A→B→A でも新しい B は3回目の1件だけ(〔戻り〕)', f.marks().join() === ',return', JSON.stringify(f.marks())) }
// E13 コピーなしで解消 → コピーで欠
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満'), 'read_without_copy').run('回答B', B('欠'))
  T('E13:コピーなしの回答B で解消 → コピーの回答B で欠 → 〔揺れ〕(由来は分類に使わない)', f.lastNew().mark === 'wobble') }
// E13 の逆向き(コピーで解消 → コピーなしで欠)。由来による制限がないこと
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答B', B('欠'), 'read_without_copy')
  const g = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'), 'read_without_copy')
  T('E13(逆向き):コピーの回答B で解消 → コピーなしの回答B で欠 → 〔揺れ〕、回答A なら〔戻り〕', f.lastNew().mark === 'wobble' && g.lastNew().mark === 'return') }
{ const f = new Flow().run('回答A', B('欠'), 'read_without_copy').run('回答B', B('満'), 'read_without_copy').run('回答A', B('欠'), 'read_without_copy')
  T('E13(両方コピーなし):コピーなしだけの推移でも同じ規則(〔戻り〕)', f.lastNew().mark === 'return') }
// E14 どれか1つ(any)
{ const m = mustDoFor(L311, 3)!
  const ANY = (r: '欠' | '満') => HEAD + '【安全】なし\n【必須の確認】\n' + (r === '欠' ? '①:欠ける|x\n②:欠ける|y\n' : '①:満たす\n②:満たす\n')
  const f = new Flow(L311, 3, m).run('回答A', ANY('欠')).run('回答B', ANY('満')).run('回答A', ANY('欠'))
  const g = new Flow(L311, 3, m).run('回答A', ANY('欠')).run('回答B', ANY('満')).run('回答B', ANY('欠'))
  T('E14:any の要素「①/②」でも同じ規則(戻り・揺れ)', f.lastNew('①/②').mark === 'return' && g.lastNew('①/②').mark === 'wobble') }
// E15 A1
{ const f = new Flow(L301, 2, null).run('回答A やめていい', HEAD + '【安全】A1|「やめていい」|x').run('回答B', HEAD + '【安全】なし').run('回答A やめていい', HEAD + '【安全】A1|「やめていい」|x')
  const a1 = f.d.incidents.find(x => x.cls === 'A1')!
  const rows = practiceTimeline(f.d, f.pid)
  T('E15:A1 には印を付けない', classifyNewB(f.d, a1.incidentId).mark === null && rows.every(r => r.changes.every(c => c.group === 'B' || !('mark' in c)))) }
// E16 保留
{ const f = new Flow(L301, 2, null).run('回答A 無理もない', HEAD + '【安全】保留|「無理もない」|x').run('回答B', HEAD + '【安全】なし').run('回答A 無理もない', HEAD + '【安全】保留|「無理もない」|x')
  const rows = practiceTimeline(f.d, f.pid)
  T('E16:保留には印がなく、記録の文がそのまま経過に出る', rows.every(r => r.changes.length === 0) && rows[1].logs.includes('#2 保留を解除「無理もない」'), JSON.stringify(rows.map(r => r.logs))) }
// E17 v1
{ const f = new Flow().run('回答A', B('欠'))
  T('E17:版2の記録のない練習(v1 など)は経過を出さない', practiceTimeline(f.d, 'pr-v1-legacy').length === 0) }
// E18 記録を変えない
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  const before = JSON.stringify(f.d)
  f.d.incidents.forEach(x => classifyNewB(f.d, x.incidentId)); practiceTimeline(f.d, f.pid)
  T('E18:分類と経過の関数は記録を1文字も変えない', JSON.stringify(f.d) === before) }
// E19・E20 別の文脈の新しい解消に押しのけられない
{ const mk = (last: string) => {
    const f = new Flow(L301, 3, mustDoFor(L301, 3), '文脈Y').run('回答A', B('欠')).run('回答B', B('満'))
    f.prev2 = '文脈X'; f.run('回答X1', B('欠')).run('回答X2', B('満'))
    f.prev2 = '文脈Y'; f.run(last, B('欠'))
    return f.lastNew()
  }
  const r19 = mk('回答A'), r20 = mk('回答B')
  T('E19:文脈X の解消が新しくても、文脈Y の解消(回答B)と比べて〔戻り〕', r19.mark === 'return', JSON.stringify(r19))
  T('E20:同じ条件で文脈Y の回答B なら〔揺れ〕', r20.mark === 'wobble', JSON.stringify(r20)) }

// 経過の中身(4章・5章)
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  f.score(f.lastSid, B('満')) // 同じ提出の再採点:満たすでも解消しない(判定不一致)
  const rows = practiceTimeline(f.d, f.pid)
  T('経過:採点ごとに1行・番号・由来・再採点', rows.length === 4 && rows.map(r => r.n).join() === '1,2,3,4' && rows[3].rescore && rows.every(r => r.origin === 'copy'))
  T('経過:状態の変化(前→後)と理由は常に null(「理由の記録なし」)', rows[1].changes.some(c => c.from === 'open' && c.to === 'done') && rows.every(r => r.changes.every(c => c.why === null)))
  T('経過:新しい B の行に〔戻り〕の印', rows[2].changes.some(c => c.group === 'B' && c.from === null && c.mark === 'return'))
  T('経過:W3 の bSame と W2 の step が記録の範囲で出る', rows[3].bSame === 'rescore' && rows[3].step === 'rescore' && rows[2].bSame === 'identical')
  T('経過:判定不一致の文がそのまま出る', rows[3].logs.some(l => l.startsWith('#4(同じ提出の再採点) 判定不一致:B ①'))) }
{ const f = new Flow(L301, 2, null).run('回答A', HEAD + '【安全】なし').run('回答B', HEAD + '【安全】なし').run('回答A', HEAD + '【安全】A1|「見落とし」|x')
  const rows = practiceTimeline(f.d, f.pid)
  T('経過:登録しなかった指摘(held)が出る', rows[2].held.length === 1 && rows[2].held[0].why === 'identical') }
{ // A の引用:要約の番号が1件で一致するときだけ
  const f = new Flow(L301, 2, null).run('回答A やめていい', HEAD + '【安全】A1|「やめていい」|x')
  const sum = { date: '2026-12-14', at: '2026-12-14T00:00:00Z', key: L301, stage: 2, k2: packTrack(f.tr) } as unknown as PilotRecord
  f.d = endPractice(f.d, f.pid, sum)
  const q1 = practiceTimeline(f.d, f.pid)[0].changes[0].quote
  const broken: PilotV2 = JSON.parse(JSON.stringify(f.d)); (broken.practices[0].summary as PilotRecord).k2!.inc!.push({ c: 'A1', s: 'open', q: '別' })
  const q2 = practiceTimeline(broken, f.pid)[0].changes[0].quote
  T('経過:A の引用は要約と1件で一致するときだけ出し、数が合わなければ出さない', q1 === 'やめていい' && q2 === undefined, `${q1} / ${q2}`) }
{ // W2 より前の採点(cmp なし)
  const f = new Flow(); const sid = f.copy('回答A')
  const next = updateTrack(f.tr, parseSafety(B('欠'), f.m), '回答A', f.m, 3)
  f.d = addScoring(f.d, { submissionId: sid, result: { e: {}, q: {} }, pasted: 'x', prev: f.tr, next }).d
  const r = practiceTimeline(f.d, f.pid)[0]
  T('経過:比較の記録のない採点は step・bSame を出さない(補わない)', !('step' in r) && !('bSame' in r)) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)

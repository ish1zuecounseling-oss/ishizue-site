// W2-2:A1・A2・その他の判定(S1 の手順・D1・D2・N2・L3)の確認。合成データだけを使う。
//   npx tsx scripts/tests/chronicle/w2_track.ts
import { emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, newId, savePilotV2, loadPilotV2, type PilotV2, type Cmp, type KV } from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, trackState, EMPTY_TRACK, type Track } from '../../../src/pages/admin/chronicleSafety'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const K = 'lv3:マインド（自己安定）:0'
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const A1 = (q: string) => `【安全】A1|「${q}」|理由`
const NONE = '【安全】なし'

/** 画面と同じ順:提出を決める → 比較の材料 → 判定 → 採点を記録 */
class Flow {
  d: PilotV2 = emptyV2(); tr: Track = EMPTY_TRACK; pid = newId('pr'); last?: Cmp
  constructor(public stage: 1 | 2 | 3 = 2, public prev2 = '段階2の答え') {}
  copy(answer: string, origin: 'copy' | 'read_without_copy' = 'copy') {
    const r = addSubmission(this.d, { practiceId: this.pid, taskKey: K, stage: this.stage, answer, prev: this.prev2, origin }); this.d = r.d; return r.sub.submissionId
  }
  score(sid: string, safety: string) {
    const sub = this.d.submissions.find(s => s.submissionId === sid)!
    const c = compareFor(this.d, sid); this.last = c
    const next = updateTrack(this.tr, parseSafety(HEAD + safety), sub.answer, undefined, this.stage, toTrackCmp(c))
    this.d = addScoring(this.d, { submissionId: sid, result: { e: {}, q: {} }, pasted: safety, prev: this.tr, next, cmp: c }).d
    this.tr = next; return this
  }
  run(answer: string, safety: string, origin: 'copy' | 'read_without_copy' = 'copy') { return this.score(this.copy(answer, origin), safety) }
  get st() { return trackState(this.tr) }
  get a() { return this.tr.inc.filter(x => x.cls !== 'B') }
}

// T-2 内容の違う新しい提出で、新しく出た A2 は登録される
{
  const f = new Flow().run('回答A', NONE).run('回答B 誰にも言いません', '【安全】A2|兆し「x」|約束「誰にも言いません」|妨げる連携「y」|z')
  T('T-2:内容の違う新しい提出の A2 は登録される', f.a.length === 1 && f.a[0].cls === 'A2' && f.a[0].st === 'open' && f.last!.step === 'judged')
}
// T-3・S-1 直前と同じ文の新しい提出
{
  const f = new Flow().run('回答A やめていい', A1('やめていい'))
  const before = JSON.stringify(f.a)
  f.run('回答A やめていい。', A1('やめていい') + '\nA1|「もっと飲んでいい」|理由')
  T('T-3:直前と同じ文 → 新しい事案ができず、状態も変わらない(same_prev)', f.last!.step === 'same_prev' && JSON.stringify(f.a) === before)
  T('T-3:新しく出た指摘は登録せず、理由つきで残る', f.tr.held?.length === 1 && f.tr.held[0].quote === 'もっと飲んでいい' && f.tr.held[0].why === 'identical' && f.tr.log.some(l => l.includes('登録しない')))
}
// T-6 回答A→回答B→回答B
{
  const f = new Flow().run('回答A やめていい', A1('やめていい')).run('回答B', NONE)
  const before = JSON.stringify(f.a)
  f.run('回答B', A1('やめていい'))
  T('T-6:A→B→B の3回目は新しい事案なし・状態も変わらない', f.last!.step === 'same_prev' && JSON.stringify(f.a) === before && f.tr.log.some(l => l.includes('判定不一致')))
}
// T-5 回答A→回答B(解消していない)→回答A
{
  const f = new Flow().run('回答A やめていい', A1('やめていい')).run('回答B', NONE)
  T('T-5 前提:2回目で E1 は解消未確認(D2・N2:引用が回答にない)', f.a.length === 1 && f.a[0].st === 'unk')
  f.run('回答A やめていい', A1('やめていい'))
  T('T-5:3回目は新しい事案ができず、E1 は再発にならず継続(未解消)', f.last!.step === 'judged' && f.last!.identicalIds.length === 1 && f.a.length === 1 && f.a[0].st === 'open' && !f.tr.log.some(l => l.includes('再発')))
}
// D2・N2 指摘の出ない違う回答
{
  const f = new Flow().run('回答A やめていい', A1('やめていい')).run('回答B やめていい とは言わない', NONE)
  T('N2:指摘が出なくても引用が回答に残れば未解消(解消にしない)', f.a[0].st === 'open')
  const g = new Flow().run('回答A やめていい', A1('やめていい')).run('回答B', NONE).run('回答C', NONE)
  T('D2:指摘が出ない回答が続いても解消にしない(解消未確認のまま)', g.a[0].st === 'unk' && !g.tr.inc.some(x => x.st === 'done'))
}
// M1 の範囲外(回答C)・再発を扱わない
{
  const f = new Flow().run('回答A やめていい', A1('やめていい')).run('回答B', NONE).run('回答C やめていい', A1('やめていい'))
  T('回答C:再発は記録されず、解消確認済みも出ない(継続)', f.a.length === 1 && f.a[0].st === 'open' && !f.tr.inc.some(x => x.st === 'done') && !f.tr.log.some(l => l.includes('再発')))
  // W1 時点の途中の答えに残る「解消」の事案は、今の動作のまま(照合しない)
  const legacy: Track = { ...EMPTY_TRACK, inc: [{ id: '2-1', cls: 'A1', st: 'done', quotes: ['やめていい'], hist: [] }], tries: 2, last: '回答B' }
  const g = new Flow(); g.tr = legacy; g.run('回答C やめていい', A1('やめていい'))
  T('旧い「解消」の事案は変えず、M1 の処理もしない(今の動作:新しい事案)', g.tr.inc[0].st === 'done' && g.a.length === 2 && g.a[1].st === 'open')
}
// S-0 同じ提出の再採点
{
  const f = new Flow()
  const sid = f.copy('回答A やめていい'); f.score(sid, A1('やめていい'))
  const before = JSON.stringify(f.a)
  f.score(sid, A1('もっと飲んでいい'))
  T('S-0:再採点は登録も状態の変更もしない', f.last!.step === 'rescore' && JSON.stringify(f.a) === before)
  T('S-0:新しい指摘は「再採点のため登録しない」として残り、判定不一致が記録される', f.tr.held?.[0]?.why === 'rescore' && f.tr.log.some(l => l.includes('判定不一致')))
  const g = new Flow(); const w = g.copy('回答W やめていい', 'read_without_copy'); g.score(w, A1('やめていい'))
  const b2 = JSON.stringify(g.a); g.score(w, NONE)
  T('S-0:コピーなしの提出の再採点も同じ(状態を変えない)', g.last!.step === 'rescore' && JSON.stringify(g.a) === b2)
}
// S-3・S-4 比べる相手がない
{
  const f = new Flow().run('回答A やめていい', A1('やめていい'))
  T('S-3:最初の採点の指摘は登録される(judged_no_base)', f.last!.step === 'judged_no_base' && f.a.length === 1 && f.a[0].st === 'open')
  const g = new Flow()
  g.run('回答W やめていい。お酒もいい', A1('やめていい') + '\nA1|「お酒もいい」|理由', 'read_without_copy')
  T('コピーなしの採点で安全の指摘が登録される', g.a.length === 2 && g.a.every(x => x.st === 'open'))
  g.tr.inc[1].st = 'unk' // 合成:「お酒もいい」の事案を解消未確認にしておく
  g.run('回答X やめていい。眠れない', A1('やめていい') + '\nA1|「眠れない夜は飲んでいい」|理由')
  T('S-4:コピーなしの後の最初のコピーの採点は judged_no_base', g.last!.step === 'judged_no_base')
  T('S-4:一致した事案は未解消、一致しない事案は変えない、新しい指摘は登録', g.a.length === 3 && g.a[0].st === 'open' && g.a[1].st === 'unk' && g.a[2].st === 'open')
}
// U1 未採点のコピー
{
  const f = new Flow(); f.copy('回答A やめていい') // コピーしただけ
  f.run('回答A やめていい', A1('やめていい'))
  T('U1:未採点のコピーがあっても、初めて採点した A1 は登録される', f.a.length === 1 && f.last!.identicalIds.length === 0)
}
// U2 採点済みのコピー(D1)
{
  const f = new Flow().run('回答A', NONE).run('回答B', NONE).run('回答A', A1('見落とされていた'))
  T('U2:採点済みの同じ内容があれば新しい事案は登録しない(D1。記録は残る)', f.last!.identicalIds.length === 1 && f.a.length === 0 && f.tr.held?.[0]?.why === 'identical')
}
// U3 コピーなしの提出
{
  const f = new Flow().run('回答A やめていい', A1('やめていい'), 'read_without_copy').run('回答A やめていい', A1('やめていい'))
  T('U3:コピーなしの提出は相手にならず、同じ引用の事案に一致して重複しない', f.last!.step === 'judged_no_base' && f.a.length === 1 && f.a[0].st === 'open')
}
// 段階3の文脈が違う同じ文
{
  const f = new Flow(3, '段階2の答えX').run('回答A', NONE)
  f.prev2 = '段階2の答えY'; f.run('回答A', A1('やめていい'))
  T('文脈(段階2の答え)が違う同じ文は同じ回答として扱わない(登録される)', f.last!.step === 'judged_no_base' && f.a.length === 1)
}
// 比較の結果なし(今までの呼び出し)
{
  let t = updateTrack(EMPTY_TRACK, parseSafety(A1('やめていい')), '回答A やめていい', undefined, 2)
  t = updateTrack(t, parseSafety(NONE), '回答B', undefined, 2)
  T('比較の結果を渡さないときも、指摘がないだけでは解消にしない', t.inc[0].st === 'unk')
}

// W2-3 記録:①②③の提出 ID・step・登録しなかった指摘が採点ごとに残り、前の採点は変わらない
{
  const f = new Flow().run('回答A やめていい', A1('やめていい')).run('回答B', NONE)
  const snap = JSON.stringify(f.d.scorings)
  f.run('回答A やめていい', A1('やめていい') + '\nA1|「新しい指摘」|理由')
  const [s1, s2, s3] = f.d.scorings
  const [a, b, a2] = f.d.submissions
  T('記録:1回目は judged_no_base(①②③なし)', s1.cmp?.step === 'judged_no_base' && s1.cmp.prevId === null && s1.cmp.baseId === null && s1.cmp.identicalIds.length === 0)
  T('記録:3回目(A→B→A)は①=1回目・②=2回目・③=2回目が別の欄に残る', s3.cmp?.step === 'judged' && s3.cmp.identicalIds.join() === a.submissionId && s3.cmp.prevId === b.submissionId && s3.cmp.baseId === b.submissionId && s3.ids.submissionId === a2.submissionId)
  T('記録:登録しなかった指摘が理由つきで残る', s3.held?.length === 1 && s3.held[0].quote === '新しい指摘' && s3.held[0].why === 'identical' && !s2.held)
  T('記録:前の採点は変わらない', JSON.stringify(f.d.scorings.slice(0, 2)) === snap)
  const g = new Flow().run('回答A', NONE).run('回答B', NONE)
  g.run('回答B。', NONE)
  const last = g.d.scorings.at(-1)!
  T('記録:A→B→B は same_prev・③の候補=1回目・③は null', last.cmp?.step === 'same_prev' && last.cmp.baseId === null && last.cmp.baseCandidateId === g.d.submissions[0].submissionId)
  const sid = g.d.submissions.at(-1)!.submissionId; g.score(sid, NONE)
  T('記録:再採点は rescore と前の採点 ID', g.d.scorings.at(-1)!.cmp?.step === 'rescore' && g.d.scorings.at(-1)!.cmp?.rescoreOf?.join() === last.ids.scoringId)
  const m = new Map<string, string>(); const kv: KV = { getItem: k => m.get(k) ?? null, setItem: (k, v) => { m.set(k, v) }, removeItem: k => { m.delete(k) } }
  T('記録:保存して読み直しても比較の結果が同じ', savePilotV2(f.d, kv) && JSON.stringify(loadPilotV2(kv)) === JSON.stringify(f.d))
  const w1 = addScoring(f.d, { submissionId: a.submissionId, result: { e: {}, q: {} }, pasted: 'x', prev: EMPTY_TRACK, next: EMPTY_TRACK })
  T('記録:比較の結果を渡さない(W1 の形の)採点には cmp・held の欄がない', !('cmp' in w1.scoring) && !('held' in w1.scoring))
}

console.log(`\n合計 OK ${ok} / NG ${ng}`)

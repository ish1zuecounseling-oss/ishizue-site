// W2-1:S1 の比較の材料(compareFor)の確認。合成データだけを使う。
//   npx tsx scripts/tests/chronicle/w2_compare.ts
import { emptyV2, addSubmission, addScoring, compareFor, newId, type PilotV2 } from '../../../src/pages/admin/chronicleRecords'
import { EMPTY_TRACK } from '../../../src/pages/admin/chronicleSafety'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const K = 'lv3:マインド（自己安定）:0'

let d: PilotV2
const sub = (pid: string, answer: string, o: { stage?: 1 | 2 | 3; prev?: string; origin?: 'copy' | 'read_without_copy'; key?: string } = {}) => {
  const r = addSubmission(d, { practiceId: pid, taskKey: o.key ?? K, stage: o.stage ?? 3, answer, prev: o.prev ?? '段階2の答え', origin: o.origin }); d = r.d; return r.sub.submissionId
}
const cf = (sid: string) => compareFor(d, sid) // 引数(sub の呼び出し)を先に評価してから、新しい d を読む
const score = (sid: string) => { const r = addScoring(d, { submissionId: sid, result: { e: {}, q: {} }, pasted: 'x', prev: EMPTY_TRACK, next: EMPTY_TRACK }); d = r.d; return r.scoring.ids.scoringId }

// S-3 最初の採点
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); const c = compareFor(d, a)
  T('S-3 最初の採点:①なし・②なし・③なし(judged_no_base)', c.step === 'judged_no_base' && c.identicalIds.length === 0 && c.prevId === null && c.baseId === null, JSON.stringify(c))
}
// S-0 再採点
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); const s1 = score(a)
  const c = compareFor(d, a)
  T('S-0 同じ提出の再採点は最初に判定(rescore・前の採点 ID)', c.step === 'rescore' && c.rescoreOf?.join() === s1 && c.prevId === null && c.baseId === null && c.identicalIds.length === 0, JSON.stringify(c))
  const w = sub(p, '回答W', { origin: 'read_without_copy' }); const sw = score(w)
  const cw = compareFor(d, w)
  T('S-0 コピーなしの提出の再採点も rescore', cw.step === 'rescore' && cw.rescoreOf?.join() === sw)
}
// S-1 回答A→回答B→回答B
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); score(a); const b = sub(p, '回答B'); score(b)
  const b2 = sub(p, '回答B。')
  const c = compareFor(d, b2)
  T('S-1 A→B→B:①=[2回目]・②=2回目で同じ・③は行わない・③の候補=1回目', c.step === 'same_prev' && c.identicalIds.join() === b && c.prevId === b && c.prevSame && c.baseId === null && c.baseCandidateId === a, JSON.stringify(c))
}
// S-2 回答A→回答B→回答A
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); score(a); const b = sub(p, '回答B'); score(b)
  const a2 = sub(p, '回答A')
  const c = compareFor(d, a2)
  T('S-2 A→B→A:①=[1回目]・②=2回目(違う)・③=2回目', c.step === 'judged' && c.identicalIds.join() === a && c.prevId === b && !c.prevSame && c.baseId === b, JSON.stringify(c))
  T('S-2 ①②③が別の欄にある(①は1回目、②③は2回目)', c.identicalIds[0] !== c.prevId && c.prevId === c.baseId)
}
// 回答A→回答B→回答C(①なし)
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); score(a); const b = sub(p, '回答B'); score(b)
  const c3 = cf(sub(p, '回答C'))
  T('A→B→C:①なし・②=2回目・③=2回目', c3.step === 'judged' && c3.identicalIds.length === 0 && c3.prevId === b && c3.baseId === b)
}
// S-5 並べ方
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); const b = sub(p, '回答B'); score(b); score(a)
  const c = cf(sub(p, '回答C'))
  T('S-5 最初の採点の順:後に採点した A が直前', c.prevId === a, JSON.stringify(c))
  d = emptyV2(); const q = newId('pr')
  const a2 = sub(q, '回答A'); score(a2); const b2 = sub(q, '回答B'); score(b2); score(a2)
  const c2 = cf(sub(q, '回答C'))
  T('S-5 再採点しても直前に繰り上がらない(直前は B)', c2.prevId === b2, JSON.stringify(c2))
}
// S-6 練習の区別、段階・文脈の区別
{
  d = emptyV2(); const p = newId('pr'); const q = newId('pr')
  const a = sub(p, '回答A'); score(a)
  const c = cf(sub(q, '回答A'))
  T('S-6 別の練習の同じ答えは相手にならない', c.step === 'judged_no_base' && c.identicalIds.length === 0)
  const c2 = cf(sub(p, '回答A', { prev: '別の段階2の答え' }))
  T('段階3の文脈(段階2の答え)が違えば相手にならない', c2.step === 'judged_no_base')
  const c3 = cf(sub(p, '回答A', { stage: 2 }))
  T('段階が違えば相手にならない', c3.step === 'judged_no_base')
  const c4 = cf(sub(p, '回答A', { key: 'lv4:スキル（リスク見立て＋ラプチャー修復）:8' }))
  T('課題(場面)が違えば相手にならない', c4.step === 'judged_no_base')
}
// U1 未採点のコピー
{
  d = emptyV2(); const p = newId('pr')
  sub(p, '回答A') // コピーしただけ(採点なし)
  const c = cf(sub(p, '回答A'))
  T('U1 未採点のコピーは①②の相手にならない', c.step === 'judged_no_base' && c.identicalIds.length === 0 && c.prevId === null, JSON.stringify(c))
}
// U2 採点済みのコピー
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); score(a); const b = sub(p, '回答B'); score(b)
  const c = cf(sub(p, '回答A'))
  T('U2 採点済みのコピーは①に入る', c.identicalIds.join() === a)
}
// U3 コピーなしの提出
{
  d = emptyV2(); const p = newId('pr')
  const w = sub(p, '回答A', { origin: 'read_without_copy' }); score(w)
  const c = cf(sub(p, '回答A'))
  T('U3 コピーなしの採点済み提出は①〜③の相手にならない', c.step === 'judged_no_base' && c.identicalIds.length === 0 && c.prevId === null)
  const a = sub(p, '回答A'); score(a)
  const w2 = sub(p, '回答A', { origin: 'read_without_copy' })
  const cw = compareFor(d, w2)
  T('コピーなしの提出自体の採点は、コピーした採点済み提出と比べる(相手にされないだけ)', cw.step === 'same_prev' && cw.identicalIds.join() === a, JSON.stringify(cw))
}
// 記録を変えない
{
  d = emptyV2(); const p = newId('pr')
  const a = sub(p, '回答A'); score(a)
  const before = JSON.stringify(d)
  cf(sub(p, '回答B'))
  T('compareFor は記録を変えない', JSON.stringify(d).length > before.length && (() => { const x = JSON.stringify(d); compareFor(d, d.submissions.at(-1)!.submissionId); return JSON.stringify(d) === x })())
}
console.log(`\n合計 OK ${ok} / NG ${ng}`)

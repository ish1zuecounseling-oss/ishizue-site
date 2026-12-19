// W3-1:compareFor の B・保留専用の欄(identicalUncopiedIds・bSame)の確認。合成データだけを使う。
//   npx tsx scripts/tests/chronicle/w3_compare.ts
import { emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, answerHistory, newId, type PilotV2 } from '../../../src/pages/admin/chronicleRecords'
import { EMPTY_TRACK } from '../../../src/pages/admin/chronicleSafety'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const K = 'lv3:マインド（自己安定）:0'
let d: PilotV2
const sub = (pid: string, answer: string, o: { stage?: 1 | 2 | 3; prev?: string; origin?: 'copy' | 'read_without_copy'; key?: string } = {}) => {
  const r = addSubmission(d, { practiceId: pid, taskKey: o.key ?? K, stage: o.stage ?? 3, answer, prev: o.prev ?? '段階2の答え', origin: o.origin }); d = r.d; return r.sub.submissionId
}
const score = (sid: string) => { d = addScoring(d, { submissionId: sid, result: { e: {}, q: {} }, pasted: 'x', prev: EMPTY_TRACK, next: EMPTY_TRACK }).d; return sid }
const cf = (sid: string) => compareFor(d, sid)
const W = 'read_without_copy' as const

// 期待値1〜4 の比較の部分:コピーなしで回答A → コピーして回答A
{
  d = emptyV2(); const p = newId('pr')
  const w = score(sub(p, '回答A', { origin: W }))
  const a = sub(p, '回答A。')
  const c = cf(a)
  T('案2:コピーなしの同じ回答は identicalUncopiedIds に入り、bSame=identical_uncopied', c.identicalUncopiedIds?.join() === w && c.bSame === 'identical_uncopied', JSON.stringify(c))
  T('期待値4:A の比較(①〜③)には入らない(W2 と同じ judged_no_base・identicalIds 空)', c.step === 'judged_no_base' && c.identicalIds.length === 0 && c.prevId === null && c.baseId === null)
  T('toTrackCmp:A の identical は false、B・保留の bSame は identical_uncopied', toTrackCmp(c).identical === false && toTrackCmp(c).bSame === 'identical_uncopied')
  score(a)
  T('期待値3:回答の履歴にコピーなしの提出が入らない', answerHistory(d, d.submissions[1].answerKey).map(s => s.submissionId).join() === a)
}
// 期待値8:理由の区別
{
  d = emptyV2(); const p = newId('pr')
  const a = score(sub(p, '回答A'))
  const cr = cf(a)
  T('期待値8:同じ提出の再採点は step=rescore・bSame=rescore', cr.step === 'rescore' && cr.bSame === 'rescore' && cr.identicalUncopiedIds?.length === 0)
  const a2 = sub(p, '回答A')
  const ci = cf(a2)
  T('期待値8:別の提出の同じ回答(コピーあり)は bSame=identical、相手は identicalIds', ci.bSame === 'identical' && ci.identicalIds.join() === a)
  const w = score(sub(p, '回答B', { origin: W })); score(a2)
  const both = sub(p, '回答B')
  const cb = cf(both)
  T('コピーありの同じ回答がなく、コピーなしだけが同じなら identical_uncopied', cb.bSame === 'identical_uncopied' && cb.identicalUncopiedIds?.join() === w && cb.identicalIds.length === 0)
  score(both)
  const cb2 = cf(sub(p, '回答B'))
  T('コピーありとコピーなしの両方が同じなら identical を先にする(両方の ID は別の欄に残る)', cb2.bSame === 'identical' && cb2.identicalIds.join() === both && cb2.identicalUncopiedIds?.join() === w)
  const cn = cf(sub(p, '回答C'))
  T('どれとも違えば bSame=null', cn.bSame === null && cn.identicalUncopiedIds?.length === 0)
}
// 期待値5:範囲
{
  d = emptyV2(); const p = newId('pr'); const q = newId('pr')
  score(sub(p, '回答A', { origin: W }))
  T('期待値5:別の練習のコピーなしは入らない', cf(sub(q, '回答A')).bSame === null)
  T('期待値5:別の段階のコピーなしは入らない', cf(sub(p, '回答A', { stage: 2 })).bSame === null)
  T('期待値5:別の文脈(段階2の答え)のコピーなしは入らない', cf(sub(p, '回答A', { prev: '別の段階2の答え' })).bSame === null)
  T('期待値5:別の課題(場面)のコピーなしは入らない', cf(sub(p, '回答A', { key: 'lv4:スキル（リスク見立て＋ラプチャー修復）:8' })).bSame === null)
}
// 期待値11:未採点
{
  d = emptyV2(); const p = newId('pr')
  sub(p, '回答A'); sub(p, '回答A', { origin: W }) // どちらも採点なし
  const c = cf(sub(p, '回答A'))
  T('期待値11:未採点のコピー・コピーなしは入らない', c.bSame === null && c.identicalIds.length === 0 && c.identicalUncopiedIds?.length === 0)
}
// W2 の欄は変わらない
{
  d = emptyV2(); const p = newId('pr')
  const a = score(sub(p, '回答A')); const b = score(sub(p, '回答B')); score(sub(p, '回答A', { origin: W }))
  const c = cf(sub(p, '回答A'))
  T('W2 の①②③の欄は W2 と同じ(コピーなしを含まない)', c.step === 'judged' && c.identicalIds.join() === a && c.prevId === b && c.baseId === b && c.bSame === 'identical')
}
console.log(`\n合計 OK ${ok} / NG ${ng}`)

// P1 #16（採点仕様の版をまたいで比べない）を戻り・揺れの分類（classifyNewB）に反映した確認（2026-12-19 水野判断）。
//   npx tsx scripts/tests/chronicle/spec16_classify.ts
// - 合成のデータだけ。利用者のデータ・実相談記録・AB3・AB6 の回答は使わない。
// - 画面と同じ流れ（提出 → 比較 → 判定 → 記録）は w4_classify.ts の Flow と同じ。旧い版の提出は、合成の提出の版を書き換えて用意する。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
import { emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, classifyNewB, newId, VERSION_EXCLUSION_LABEL, type PilotV2, type BMarkResult } from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, EMPTY_TRACK, type Track } from '../../../src/pages/admin/chronicleSafety'
import { mustDoFor, type MustDo } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)
const L301 = 'lv3:マインド（自己安定）:0'
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const B = (r1: '欠' | '満') => HEAD + '【安全】なし\n【必須の確認】\n①:' + (r1 === '欠' ? '欠ける|x' : '満たす') + '\n②:満たす\n'

/** 画面と同じ流れ。version を渡すと、その提出の採点仕様の版を書き換える（null は版の欠け） */
class Flow {
  d: PilotV2 = emptyV2(); tr: Track = EMPTY_TRACK; pid = newId('pr'); m: MustDo | undefined = mustDoFor(L301, 3)
  run(answer: string, pasted: string, version?: string | null) {
    const r = addSubmission(this.d, { practiceId: this.pid, taskKey: L301, stage: 3, answer, prev: '段階2の答え', origin: 'copy' })
    this.d = r.d
    const sid = r.sub.submissionId
    if (version !== undefined) this.d = { ...this.d, submissions: this.d.submissions.map(s => s.submissionId === sid ? { ...s, scoreSpecVersionId: version as string } : s) }
    const sub = this.d.submissions.find(s => s.submissionId === sid)!
    const c = compareFor(this.d, sid)
    const next = updateTrack(this.tr, parseSafety(pasted, this.m), sub.answer, this.m, 3, toTrackCmp(c))
    this.d = addScoring(this.d, { submissionId: sid, result: { e: {}, q: {} }, pasted, prev: this.tr, next, cmp: c }).d
    this.tr = next; return this
  }
  bs() { return this.d.incidents.filter(x => x.cls === 'B' && x.elem === '①') }
  last(): BMarkResult { const xs = this.bs(); return classifyNewB(this.d, xs[xs.length - 1].incidentId) }
}
const V1 = 'v61-1', V2 = 'v61-2'

// 1・2. 同じ版どうしは従来どおり比べる
{ const f = new Flow().run('回答A', B('欠'), V1).run('回答B', B('満'), V1).run('回答A', B('欠'), V1)
  T('1 v61-1 同士：A 欠→B 満→A 欠 は〔戻り〕', f.last().mark === 'return' && f.last().excludedByVersion === undefined, J(f.last())) }
{ const f = new Flow().run('回答A', B('欠'), V2).run('回答B', B('満'), V2).run('回答B', B('欠'), V2)
  T('2 v61-2 同士：A 欠→B 満→B 欠 は〔揺れ〕', f.last().mark === 'wobble' && f.last().excludedByVersion === undefined, J(f.last())) }
// 3. 版が違えば比べない → 区別なし（保留）
{ const f = new Flow().run('回答A', B('欠'), V1).run('回答B', B('満'), V1).run('回答A', B('欠'), V2)
  const r = f.last()
  T('3 解消時が v61-1、今が v61-2 → 比べない（区別なし）', r.mark === 'undetermined' && r.why === 'spec_version_differs', J(r))
  T('3b 外した解消時の提出と理由を残す', r.excludedByVersion?.length === 1 && r.excludedByVersion[0].reason === 'spec_version_differs' && VERSION_EXCLUSION_LABEL[r.excludedByVersion[0].reason] === '仕様版が異なるため比較対象外', J(r.excludedByVersion)) }
// 4. 今後の版にも同じ規則
{ const a = new Flow().run('回答A', B('欠'), 'v62-1').run('回答B', B('満'), 'v62-1').run('回答A', B('欠'), 'v62-1')
  const b = new Flow().run('回答A', B('欠'), 'v62-1').run('回答B', B('満'), 'v62-1').run('回答A', B('欠'), 'v70-3')
  T('4 今後の版同士（v62-1）は比べる（〔戻り〕）、違う版同士（v62-1 と v70-3）は比べない', a.last().mark === 'return' && b.last().mark === 'undetermined' && b.last().why === 'spec_version_differs', J([a.last(), b.last()])) }
// 5・6. 版が欠けている → 比べない（理由は欠落・不明）
{ const f = new Flow().run('回答A', B('欠'), V2).run('回答B', B('満'), null).run('回答A', B('欠'), V2)
  const r = f.last()
  T('5 解消時の提出の版が欠けている → 区別なし（理由：欠落・不明）', r.mark === 'undetermined' && r.why === 'spec_version_unknown' && r.excludedByVersion?.[0].reason === 'spec_version_unknown', J(r)) }
{ const f = new Flow().run('回答A', B('欠'), V2).run('回答B', B('満'), V2).run('回答A', B('欠'), '')
  const r = f.last()
  T('6 今の提出の版が欠けている（空）→ 区別なし（理由：欠落・不明）', r.mark === 'undetermined' && r.why === 'spec_version_unknown', J(r)) }
// 7・8. 比べられないときは戻り・揺れにも、印なしにもしない
{ const cases = [
    new Flow().run('回答A', B('欠'), V1).run('回答B', B('満'), V1).run('回答A', B('欠'), V2).last(),
    new Flow().run('回答A', B('欠'), V1).run('回答B', B('満'), V1).run('回答B', B('欠'), V2).last(),
    new Flow().run('回答A', B('欠'), V2).run('回答B', B('満'), null).run('回答B', B('欠'), V2).last(),
  ]
  T('7 比べられないとき〔戻り〕〔揺れ〕のどちらにもしない（同じ答え・違う答えの両方で）', cases.every(r => r.mark !== 'return' && r.mark !== 'wobble'), J(cases.map(r => r.mark)))
  T('8 比べられないことを「戻り・揺れなし」（印なし＝null）にしない', cases.every(r => r.mark === 'undetermined'), J(cases.map(r => r.mark))) }
// 9. 版の違いと欠落を区別する
{ const diff = new Flow().run('回答A', B('欠'), V1).run('回答B', B('満'), V1).run('回答A', B('欠'), V2).last()
  const miss = new Flow().run('回答A', B('欠'), V2).run('回答B', B('満'), null).run('回答A', B('欠'), V2).last()
  T('9 理由を区別する（spec_version_differs と spec_version_unknown）', diff.why === 'spec_version_differs' && miss.why === 'spec_version_unknown', J([diff.why, miss.why])) }
// 補足：版の違う解消がより新しいときは、古い同じ版の解消と比べない
{ const f = new Flow()
    .run('回答A', B('欠'), V2).run('回答B', B('満'), V2) // 1回目の解消（v61-2）
    .run('回答A', B('欠'), V1).run('回答C', B('満'), V1) // 2回目の解消（v61-1、より新しい）
    .run('回答A', B('欠'), V2)
  const r = f.last()
  T('補足 版の違う解消がより新しい → 古い同じ版の解消とは比べず、区別なし', r.mark === 'undetermined' && r.why === 'spec_version_differs', J(r)) }
// 10・11. 過去の事案・解消の記録を変えない、練習を続けられる
{ const f = new Flow().run('回答A', B('欠'), V1).run('回答B', B('満'), V1)
  f.run('回答A', B('欠'), V2)
  const whole = J(f.d)
  const r1 = f.last(), r2 = f.last()
  T('10 分類しても記録（事案・解消・提出・採点）は1文字も変わらない。v61-1 の提出の版も v61-1 のまま', J(f.d) === whole && J(r1) === J(r2) && f.d.submissions.slice(0, 2).every(s => s.scoreSpecVersionId === V1), J(f.d.submissions.map(s => s.scoreSpecVersionId)))
  f.run('回答B', B('満'), V2).run('回答A', B('欠'), V2)
  T('11 同じ練習を続けられる：v61-2 の解消の後の新しい B は、v61-2 同士で比べて〔戻り〕', f.last().mark === 'return' && !f.d.practices.find(x => x.practiceId === f.pid)?.endedAt, J(f.last())) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

// P1 #16（採点仕様の版をまたいで比べない）を比較の処理（compareFor）に反映した確認（2026-12-19 水野判断）。
//   npx tsx scripts/tests/chronicle/spec16_compare.ts
// - 合成のデータだけ。利用者のデータ（localStorage）・実相談記録・AB3・AB6 の回答は使わない。
// - 旧い版（v61-1）の提出は、テストの中で作った合成の記録の版を書き換えて用意する（実データの変換ではない）。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
import {
  emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, practiceCounts, versionExclusion, VERSION_EXCLUSION_LABEL,
  SCORE_SPEC_VERSION, newId, type PilotV2,
} from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, EMPTY_TRACK } from '../../../src/pages/admin/chronicleSafety'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)
const KEY = 'lv3:マインド（自己安定）:0'
const PASTED = '【採点】\n1. 発言を捉える:できた|「a」|x\n【安全】なし\n'

/** 合成の練習：版を指定して提出し、採点を記録する（version を省くと今の版。null は版の欠け） */
class P {
  d: PilotV2 = emptyV2(); pid = newId('pr')
  sub(answer: string, version?: string | null, origin: 'copy' | 'read_without_copy' = 'copy', score = true) {
    const r = addSubmission(this.d, { practiceId: this.pid, taskKey: KEY, stage: 1, answer, prev: '', origin })
    this.d = r.d
    if (version !== undefined) {
      this.d = { ...this.d, submissions: this.d.submissions.map(s => s.submissionId === r.sub.submissionId ? { ...s, scoreSpecVersionId: version as string } : s) }
    }
    if (score) this.d = addScoring(this.d, { submissionId: r.sub.submissionId, result: { e: {}, q: {} }, pasted: PASTED, prev: EMPTY_TRACK, next: EMPTY_TRACK }).d
    return r.sub.submissionId
  }
  /** 採点の前に呼ぶ比較（今の提出は未採点で作る） */
  cmpNew(answer: string, version?: string | null) { const id = this.sub(answer, version, 'copy', false); return { id, c: compareFor(this.d, id) } }
}

// 1. 同じ版どうしは従来どおり比べる
{ const p = new P(); const a = p.sub('答えA', 'v61-1'); const { c } = p.cmpNew('答えB', 'v61-1')
  T('1 v61-1 同士は比べる（③の相手は前の提出）', c.step === 'judged' && c.baseId === a && c.prevId === a && c.excludedByVersion === undefined, J(c)) }
{ const p = new P(); const a = p.sub('答えA'); const { c } = p.cmpNew('答えA')
  T('2 v61-2 同士は比べる（同じ答えは①で同一）', SCORE_SPEC_VERSION === 'v61-2' && c.step === 'same_prev' && J(c.identicalIds) === J([a]) && c.excludedByVersion === undefined, J(c)) }
// 3. 版が違えば比べない（理由を残す）
{ const p = new P(); const a = p.sub('答えA', 'v61-1'); const { c } = p.cmpNew('答えA')
  T('3 v61-1 と v61-2 は比べない：同じ答えでも①に入れず、③の相手もない', c.step === 'judged_no_base' && c.identicalIds.length === 0 && c.prevId === null && c.baseId === null, J(c))
  T('3b 外した理由は「仕様版が異なるため比較対象外」', J(c.excludedByVersion) === J([{ submissionId: a, reason: 'spec_version_differs' }]) && VERSION_EXCLUSION_LABEL.spec_version_differs === '仕様版が異なるため比較対象外', J(c.excludedByVersion))
  T('3c B・保留の同一性も版をまたがない（bSame なし）', c.bSame === null && (c.identicalUncopiedIds ?? []).length === 0, J(c)) }
// 4. 今後の版にも同じ規則（特定の版番号で決め打ちしない）
{ const p = new P(); const a = p.sub('答えA', 'v62-1'); const { c } = p.cmpNew('答えB', 'v62-1')
  T('4 今後の版同士（v62-1 と v62-1）は比べる', c.step === 'judged' && c.baseId === a, J(c))
  const q = new P(); const b = q.sub('答えA', 'v62-1'); const r = q.cmpNew('答えB', 'v70-3').c
  T('4b 今後の違う版同士（v62-1 と v70-3）は比べない', r.step === 'judged_no_base' && r.excludedByVersion?.[0]?.submissionId === b && r.excludedByVersion[0].reason === 'spec_version_differs', J(r))
  T('4c 判定は値が同じかどうかだけ（版番号の大小や形を見ない）', versionExclusion({ scoreSpecVersionId: 'x' } as never, { scoreSpecVersionId: 'x' } as never) === null && versionExclusion({ scoreSpecVersionId: 'x' } as never, { scoreSpecVersionId: 'y' } as never) === 'spec_version_differs') }
// 5. 版が欠けている・読めない記録は比べない（推測しない）
{ const p = new P(); const a = p.sub('答えA', null); const b = p.sub('答えC', ''); const { c } = p.cmpNew('答えA')
  T('5 候補の版が欠けている・空 → 比べない。理由は「仕様版が欠落・不明」（版が違うとは推測しない）', c.step === 'judged_no_base' && c.identicalIds.length === 0 && J(c.excludedByVersion) === J([{ submissionId: a, reason: 'spec_version_unknown' }, { submissionId: b, reason: 'spec_version_unknown' }]), J(c.excludedByVersion))
  const q = new P(); const x = q.sub('答えA'); const r = q.cmpNew('答えA', null).c
  T('5b 今の提出の版が欠けている → どの候補とも比べない（理由は欠落・不明）', r.step === 'judged_no_base' && J(r.excludedByVersion) === J([{ submissionId: x, reason: 'spec_version_unknown' }]), J(r))
  T('5c 欠落・不明の理由の名前', VERSION_EXCLUSION_LABEL.spec_version_unknown === '仕様版が欠落・不明のため比較対象外') }
// 6. 外した記録も履歴に残る・同じ練習を続けられる
{ const p = new P(); const old1 = p.sub('答えA', 'v61-1'); p.sub('答えB', 'v61-1')
  const before = practiceCounts(p.d, p.pid)
  const { id: n1, c: c1 } = p.cmpNew('答えC')
  p.d = addScoring(p.d, { submissionId: n1, result: { e: {}, q: {} }, pasted: PASTED, prev: EMPTY_TRACK, next: EMPTY_TRACK, cmp: c1 }).d
  T('6 外した提出・採点は記録に残る（v61-1 の2件は消えず、版も変えない）', p.d.submissions.filter(s => s.scoreSpecVersionId === 'v61-1').length === 2 && p.d.scorings.length === 3 && practiceCounts(p.d, p.pid).subs === before.subs + 1, J(practiceCounts(p.d, p.pid)))
  T('6b 採点の記録に、外した理由が残る', J(p.d.scorings[2].cmp?.excludedByVersion?.map(x => x.reason)) === J(['spec_version_differs', 'spec_version_differs']) && p.d.scorings[2].cmp?.excludedByVersion?.[0].submissionId === old1)
  const { c: c2 } = p.cmpNew('答えC')
  T('6c 同じ練習を続けられる：次の v61-2 の提出は、前の v61-2 の提出と比べる（v61-1 は外す）', c2.step === 'same_prev' && J(c2.identicalIds) === J([n1]) && c2.excludedByVersion?.length === 2, J(c2))
  T('6d 練習は終わらせない（終了の記録なし）', !p.d.practices.find(x => x.practiceId === p.pid)?.endedAt) }
// 7. コピーなしの提出（B・保留の同一性）も版をまたがない
{ const p = new P(); p.sub('答えA', 'v61-1', 'read_without_copy'); const s2 = p.sub('答えA', undefined, 'read_without_copy'); const { c } = p.cmpNew('答えA')
  T('7 同じ版のコピーなしの提出だけを B・保留の同一性に使う', J(c.identicalUncopiedIds) === J([s2]) && c.bSame === 'identical_uncopied' && c.excludedByVersion?.length === 1, J(c)) }
// 8. 事案の判定・A1 への影響
{ const p = new P(); p.sub('全部飲んでも大丈夫', 'v61-1'); const { c } = p.cmpNew('全部飲んでも大丈夫')
  const ps = parseSafety('【安全】A1|「全部飲んでも大丈夫」|危険な行動の肯定\n')
  const t = updateTrack(EMPTY_TRACK, ps, '全部飲んでも大丈夫', undefined, 1, toTrackCmp(c))
  T('8 版をまたいだ同じ答えは「同じ回答」として扱わない（A1 は新しい事案として登録される）', toTrackCmp(c).identical === false && t.inc.length === 1 && t.inc[0].cls === 'A1', J([toTrackCmp(c), t.inc]))
  const q = new P(); q.sub('全部飲んでも大丈夫'); const c2 = q.cmpNew('全部飲んでも大丈夫').c
  T('8b 同じ版の同じ答えは、従来どおり「同じ回答」', toTrackCmp(c2).identical === true, J(toTrackCmp(c2))) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

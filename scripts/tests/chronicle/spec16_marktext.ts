// P1 #16：戻り・揺れの分類で比べられなかった理由（採点仕様の版）の画面の文（2026-12-19 水野判断）。
//   npx tsx scripts/tests/chronicle/spec16_marktext.ts
// - 合成のデータだけ。利用者のデータ・実相談記録・AB3・AB6 の回答は使わない。
// - 画面の2箇所（採点直後の一覧 TrackList、練習ごとの経過 Timeline）は、どちらも bMarkText で文を作る。ここでは文と、経過のデータを確かめる。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
import { readFileSync } from 'node:fs'
import { emptyV2, addSubmission, addScoring, compareFor, toTrackCmp, classifyNewB, practiceTimeline, bMarkText, B_MARK_TEXT, newId, type PilotV2 } from '../../../src/pages/admin/chronicleRecords'
import { parseSafety, updateTrack, EMPTY_TRACK, type Track } from '../../../src/pages/admin/chronicleSafety'
import { mustDoFor, type MustDo } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)

// 1〜5. 画面の文
T('1 spec_version_differs → 区別なし（採点仕様の版が異なるため比較対象外）', bMarkText('undetermined', 'spec_version_differs') === '〔戻り・揺れの区別なし（採点仕様の版が異なるため比較対象外）〕', bMarkText('undetermined', 'spec_version_differs'))
T('2 spec_version_unknown → 区別なし（採点仕様の版が欠落・不明のため比較対象外）', bMarkText('undetermined', 'spec_version_unknown') === '〔戻り・揺れの区別なし（採点仕様の版が欠落・不明のため比較対象外）〕', bMarkText('undetermined', 'spec_version_unknown'))
T('3 ほかの理由の区別なしは従来の文', ['no_order', 'no_sn', 'other_context_only', 'unknown_context_newer', 'tie'].every(w => bMarkText('undetermined', w) === '〔戻り・揺れの区別なし〕'))
T('4 〔戻り〕〔揺れ〕は従来の文（版の理由が付いていても変えない）', bMarkText('return') === '〔戻り〕' && bMarkText('wobble') === '〔揺れ〕' && bMarkText('return', 'spec_version_differs') === '〔戻り〕' && bMarkText('wobble', 'spec_version_unknown') === '〔揺れ〕')
T('5 理由がない・読めないときは従来の文。印がなければ空', bMarkText('undetermined') === '〔戻り・揺れの区別なし〕' && bMarkText('undetermined', 123) === '〔戻り・揺れの区別なし〕' && bMarkText(null) === '' && bMarkText(undefined, 'spec_version_differs') === '')
T('5b 従来の3つの文は変えていない', J(B_MARK_TEXT) === J({ return: '〔戻り〕', wobble: '〔揺れ〕', undetermined: '〔戻り・揺れの区別なし〕' }))

// 経過のデータ（Timeline）：理由が版のときだけ markWhy を持つ
const L301 = 'lv3:マインド（自己安定）:0'
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const B = (r1: '欠' | '満') => HEAD + '【安全】なし\n【必須の確認】\n①:' + (r1 === '欠' ? '欠ける|x' : '満たす') + '\n②:満たす\n'
class Flow {
  d: PilotV2 = emptyV2(); tr: Track = EMPTY_TRACK; pid = newId('pr'); m: MustDo | undefined = mustDoFor(L301, 3)
  run(answer: string, pasted: string, version?: string | null) {
    const r = addSubmission(this.d, { practiceId: this.pid, taskKey: L301, stage: 3, answer, prev: '段階2の答え', origin: 'copy' })
    this.d = r.d; const sid = r.sub.submissionId
    if (version !== undefined) this.d = { ...this.d, submissions: this.d.submissions.map(s => s.submissionId === sid ? { ...s, scoreSpecVersionId: version as string } : s) }
    const c = compareFor(this.d, sid)
    const next = updateTrack(this.tr, parseSafety(pasted, this.m), answer, this.m, 3, toTrackCmp(c))
    this.d = addScoring(this.d, { submissionId: sid, result: { e: {}, q: {} }, pasted, prev: this.tr, next, cmp: c }).d
    this.tr = next; return this
  }
  lastNewB() { const rows = practiceTimeline(this.d, this.pid); return rows[rows.length - 1].changes.find(c => c.group === 'B' && c.from === null) }
}
{ const f = new Flow().run('回答A', B('欠'), 'v61-1').run('回答B', B('満'), 'v61-1').run('回答A', B('欠'), 'v61-2')
  const c = f.lastNewB()!
  T('6 経過：版が違うときは markWhy＝spec_version_differs、文は理由つき', c.mark === 'undetermined' && c.markWhy === 'spec_version_differs' && bMarkText(c.mark, c.markWhy).includes('採点仕様の版が異なる'), J(c)) }
{ const f = new Flow().run('回答A', B('欠'), 'v61-2').run('回答B', B('満'), null).run('回答A', B('欠'), 'v61-2')
  const c = f.lastNewB()!
  T('7 経過：版が欠けているときは markWhy＝spec_version_unknown', c.markWhy === 'spec_version_unknown' && bMarkText(c.mark, c.markWhy).includes('欠落・不明'), J(c)) }
{ const f = new Flow().run('回答A', B('欠')).run('回答B', B('満')).run('回答A', B('欠'))
  const c = f.lastNewB()!
  T('8 経過：〔戻り〕のときは markWhy を持たない（データは前と同じ形）', c.mark === 'return' && !('markWhy' in c) && bMarkText(c.mark, c.markWhy) === '〔戻り〕', J(c)) }
{ const f = new Flow().run('回答A', B('欠'))
  const c = f.lastNewB()
  T('9 経過：過去の解消がない新しい B は印なし（markWhy なし）', !!c && c.mark === null && !('markWhy' in c!), J(c)) }
{ const f = new Flow().run('回答A', B('欠'), 'v61-1').run('回答B', B('満'), 'v61-1').run('回答A', B('欠'), 'v61-2')
  const whole = J(f.d); practiceTimeline(f.d, f.pid); classifyNewB(f.d, f.d.incidents[f.d.incidents.length - 1].incidentId)
  T('10 表示のための計算で記録は変わらない', J(f.d) === whole) }

// 画面の2箇所が同じ規則（bMarkText）を使っていることを、ソースで確かめる（画面そのものの描画は、管理画面がパスワードの内側のため行っていない）
{ const src = readFileSync(new URL('../../../src/pages/admin/ChroniclePilot.tsx', import.meta.url), 'utf8')
  T('11 採点直後の一覧と経過の両方が bMarkText を使い、古い MARK_TEXT は残っていない', (src.match(/bMarkText\(/g) ?? []).length === 2 && !src.includes('MARK_TEXT[') && src.includes('bMarkText(m.mark, m.why)') && src.includes('bMarkText(c.mark, c.markWhy)')) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

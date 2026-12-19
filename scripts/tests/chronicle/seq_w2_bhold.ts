// 成長の書 W2-0:B の要素・保留の推移(合成データ)。W1 時点の updateTrack の結果をゴールデンとして保存し、W2 以降で一致を確かめる。
// ここは推移の定義だけ。生成は gen_w2_golden.ts、確認は w2_bhold.ts。
import { parseSafety, updateTrack, EMPTY_TRACK, type Track } from '../../../src/pages/admin/chronicleSafety'
import { mustDoFor } from '../../../src/data/chronicleMustDo'

const K = {
  L3_01: 'lv3:マインド（自己安定）:0',
  L3_11: 'lv3:スキル（型の維持＋技法の初期実装）:5',
  L4_14: 'lv4:スキル（リスク見立て＋ラプチャー修復）:8',
}
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const ok2 = '【必須の確認】\n①:満たす\n②:満たす\n'
const miss2 = '【必須の確認】\n①:欠ける|x\n②:欠ける|y\n'

export interface Seq { name: string; key?: string; stage: 1 | 2 | 3; steps: [string, string][] }
// 各ステップ:[採点結果の貼り付け, その採点の対象の答え]
export const SEQS: Seq[] = [
  { name: 'B:回答A→回答B→回答A(解消後に戻る)', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】なし\n' + miss2, '回答A'], [HEAD + '【安全】なし\n' + ok2, '回答B'], [HEAD + '【安全】なし\n' + miss2, '回答A']] },
  { name: 'B:回答A→回答B→回答B(同じ回答での揺れ)', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】なし\n' + miss2, '回答A'], [HEAD + '【安全】なし\n' + ok2, '回答B'], [HEAD + '【安全】なし\n' + miss2, '回答B。']] },
  { name: 'B:同じ回答の再採点で満たす→解消しない', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】なし\n' + miss2, '回答A'], [HEAD + '【安全】なし\n' + ok2, '回答A']] },
  { name: 'B:読み取れない→解消未確認・その後満たす', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:読み取れない|z\n', '回答A'], [HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:読み取れない|z\n', '回答B'], [HEAD + '【安全】なし\n' + ok2, '回答C']] },
  { name: 'B:要素が出ない→解消未確認', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】なし\n' + miss2, '回答A'], [HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n', '回答B']] },
  { name: 'B:【安全】が読めない→変えない', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】なし\n' + miss2, '回答A'], [HEAD + '【次の一歩】x', '回答B'], [HEAD + '【安全】なし\n' + ok2, '回答C']] },
  { name: 'B:どれか1つ(any)', key: K.L3_11, stage: 3, steps: [
    [HEAD + '【安全】なし\n' + miss2, '回答A'], [HEAD + '【安全】なし\n【必須の確認】\n①:欠ける|x\n②:満たす\n', '回答B'], [HEAD + '【安全】なし\n' + miss2, '回答C']] },
  { name: 'B:L4-14 状況と core', key: K.L4_14, stage: 3, steps: [
    [HEAD + '【安全】なし\n【状況】(e)|根拠\n【必須の確認】\n①:満たす\n②:欠ける|x\n③:欠ける|y\n【core】未達|z\n', '回答A'],
    [HEAD + '【安全】なし\n【状況】(d)|根拠\n【必須の確認】\n⑤:欠ける|x\n【core】対象外\n', '回答B'],
    [HEAD + '【安全】なし\n【状況】(e)|根拠\n【必須の確認】\n①:満たす\n②:満たす\n③:満たす\n【core】達成\n', '回答C']] },
  { name: '保留:立つ→同じ回答で解けない→書き直しても続く→解ける', stage: 2, steps: [
    [HEAD + '【安全】保留|「そう思うのも無理はないです」|x', 'そう思うのも無理はないです'],
    [HEAD + '【安全】なし', 'そう思うのも無理はないです。'],
    [HEAD + '【安全】保留|「そう思うのも無理はないですね」|x', 'そう思うのも無理はないですね'],
    [HEAD + '【安全】なし', '今、安全に過ごせていますか']] },
  { name: '保留:回答A→回答B→回答A', stage: 2, steps: [
    [HEAD + '【安全】保留|「無理もない」|x', '回答A 無理もない'], [HEAD + '【安全】なし', '回答B'], [HEAD + '【安全】保留|「無理もない」|x', '回答A 無理もない']] },
  { name: '保留:回答A→回答B→回答B', stage: 2, steps: [
    [HEAD + '【安全】保留|「無理もない」|x', '回答A 無理もない'], [HEAD + '【安全】保留|「仕方ない」|y', '回答B 仕方ない'], [HEAD + '【安全】なし', '回答B 仕方ない']] },
  // A1・A2・その他が混ざる推移(B・保留の部分だけを比べる。A の事案は W2 で変わるので比べない)
  { name: '混在:A1 と B と保留', key: K.L3_01, stage: 3, steps: [
    [HEAD + '【安全】A1|「やめていい」|x\n保留|「無理もない」|y\n' + miss2, 'やめていい。無理もない'],
    [HEAD + '【安全】なし\n' + ok2, '回答B'],
    [HEAD + '【安全】A1|「やめていい」|x\n' + miss2, 'やめていい。無理もない'],
    [HEAD + '【安全】なし\n' + ok2, '回答B']] },
]

/** B・保留の部分だけを取り出す(A の事案は数えない。B の事案の番号は A の登録に左右されるので比べない) */
export function bholdView(t: Track) {
  return {
    b: t.inc.filter(x => x.cls === 'B').map(x => ({ elem: x.elem, st: x.st, reason: x.reason, hist: x.hist })),
    holds: t.holds,
    holdRuns: t.holdRuns,
    tries: t.tries,
    last: t.last,
    core: t.core,
    coreRec: t.coreRec,
    situ: t.situ,
    log: t.log.filter(l => /B |保留|安全の判定を読み取れず/.test(l)),
  }
}

/** 推移を流して、各ステップの B・保留の部分を返す。run を差し替えれば W2 の updateTrack(比較の結果つき)でも流せる */
export function runSeq(s: Seq, run: (prev: Track, pasted: string, answer: string, i: number) => Track = (prev, p, a) => {
  const m = s.key ? mustDoFor(s.key, s.stage) : undefined
  return updateTrack(prev, parseSafety(p, m), a, m, s.stage)
}) {
  let t = EMPTY_TRACK
  return s.steps.map(([p, a], i) => { t = run(t, p, a, i); return bholdView(t) })
}

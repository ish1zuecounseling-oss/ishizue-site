// src/pages/admin/chronicleRecords.ts
// 成長の書 — 試作練習の記録(版 2)。練習・提出・採点・事案を分けて持ち、ID でつなぐ。
//
// W1 の範囲:記録の形・ID・保存の互換だけ。事案の判定(updateTrack)の中身は変えない。
// - 提出 = 「採点用の文章をコピー」した操作。そのとき提出 ID を作る。
//   コピーし直さずに別の採点結果を読んだら、同じ提出の再採点(採点 ID だけ新しく作る。前の採点は上書きしない)。
// - コピーの後、採点結果が戻らなかった提出も記録に残す(採点済みとは submissionStatus で区別する)。
// - コピーせずに採点結果を読み、答えがコピーした提出と違うとき(書き直した後など)は、origin=read_without_copy の提出を補う。
//   補った提出は、通常の回答履歴・W2 の照合からは外す(origin=copy だけ)。今の事案の追跡(updateTrack)には含める(安全の指摘を失わないため)。
// - 保存できなかったときは false を返す(呼び出し側が利用者に知らせる)。古い記録を自動で消したり切り詰めたりはしない。
// - 版 1 のキー(ishizue_chronicle_pilot_v1・…_draft_v1)は読むだけ。書かない・消さない・変換しない。
// - 読み込みでは、知らない項目・欄を落とさない(新しいコードで足した項目を、古い形の読み込みで消さない)。
// 画面(React)から切り離し、単体で確かめられるようにしている。保存先(Storage)は引数で差し替えられる。

import type { PilotRecord } from './ChroniclePilot'
import { normAnswer, type Track, type IncCls, type IncSt, type SafetyParse, type CmpStep, type TrackCmp, type HeldFind, type BSame } from './chronicleSafety'
import type { A2StructuredRecord } from './chronicleA2Structured'

/** 記録の版(この形の番号) */
export const RECORD_SCHEMA = 2 as const

/**
 * 採点仕様バージョン ID(手で管理する。初期値 v61-1)。
 * 次のどれかを変えたら上げる:採点用の文章(buildScorePrompt)・mustDo(chronicleMustDo.ts)・課題ごとの scoreNote・パーサー(parseScore・parseSafety)。
 */
// v61-2（2026-12-19、水野判断）：parseSafety・parseScore が【A2】の見出しで範囲を区切るようにした（構造化出力 A2 の接続）。
// 採点用の文章（buildScorePrompt）は変えていない。既存の記録の版（v61-1）は遡って変えない。新しく作る提出から v61-2。
// 【A2】を読んだ採点の記録には、構造化のパーサーの版（result.a2s.parser）が別に残る。
export const SCORE_SPEC_VERSION = 'v61-2'

export const PILOT_V2_KEY = 'ishizue_chronicle_pilot_v2'
export const DRAFT_V2_KEY = 'ishizue_chronicle_pilot_draft_v2'
export const PILOT_V1_KEY = 'ishizue_chronicle_pilot_v1'
export const DRAFT_V1_KEY = 'ishizue_chronicle_pilot_draft_v1'

// ── ID ──
/** 値を入れない ID 欄の理由。値がないことと、理由の違いを記録で区別する */
export type IdMissing =
  | { none: 'scene_version_before_w7' } // 場面のバージョンは W7 で入れる。それまでの採点は「場面の版不明」
  | { none: 'current_method_no_group' } // 今の方式(引用ごとの判定)にはグループ・関連記録がない(構造化出力の後)
export const MISSING_SCENE: IdMissing = { none: 'scene_version_before_w7' }
export const MISSING_GROUP: IdMissing = { none: 'current_method_no_group' }
export const MISSING_LABEL: Record<IdMissing['none'], string> = {
  scene_version_before_w7: '値なし(場面のバージョンは W7 で導入。それまでは場面の版不明)',
  current_method_no_group: '値なし(今の方式にはグループ・関連記録がない。構造化出力の後に導入)',
}

/** #20 の8つの ID。採点の記録がすべての欄を持つ */
export interface IdSlots {
  practiceId: string
  submissionId: string
  scoringId: string
  /** この採点で新しくできた・状態が変わった事案の ID(なければ空) */
  incidentId: string[]
  groupId: IdMissing
  relatedRecordId: IdMissing
  sceneVersionId: IdMissing
  scoreSpecVersionId: string
}
export const ID_KEYS = ['practiceId', 'submissionId', 'scoringId', 'incidentId', 'groupId', 'relatedRecordId', 'sceneVersionId', 'scoreSpecVersionId'] as const

type IdKind = 'pr' | 'sb' | 'sc' | 'in'
/** 使い回さない ID。crypto.randomUUID が使えない環境では時刻と乱数 */
export function newId(kind: IdKind): string {
  let u = ''
  try {
    const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto
    if (c?.randomUUID) u = c.randomUUID()
  } catch { /* 使えない環境 */ }
  if (!u) u = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}-${Math.random().toString(36).slice(2, 10)}`
  return `${kind}-${u}`
}

// ── 記録の形 ──
export type Stage = 1 | 2 | 3
export type SceneSlot = 'scene1' | 'scene2' | 'twist'
export const SCENE_OF: Record<Stage, SceneSlot> = { 1: 'scene1', 2: 'scene2', 3: 'twist' }

/** 練習(課題を1回やること)。最初の提出のときに作り、「記録して終える」で summary を入れる */
export interface Practice {
  v: 2
  practiceId: string
  taskKey: string
  startedAt: string
  /** 記録して終えたときの内容(版 1 の記録と同じ形。履歴の表示に使う) */
  summary?: PilotRecord
  endedAt?: string
}
/** 提出(採点用の文章をコピーした操作) */
export interface Submission {
  v: 2
  submissionId: string
  practiceId: string
  taskKey: string
  stage: Stage
  scene: SceneSlot
  sceneVersionId: IdMissing
  scoreSpecVersionId: string
  copiedAt: string
  /** 採点の対象になる答え(原文)と正規化した文 */
  answer: string
  norm: string
  /** 段階2 の判断の根拠(採点用の文章に入るもの) */
  obs?: string
  hyp?: string
  /** 文脈:段階3 は段階2 の答え(正規化)。段階1・2 は空 */
  ctx: string
  /** 回答の履歴の束ね方:課題|段階|場面|文脈 */
  answerKey: string
  /** copy=コピーで提出 / read_without_copy=コピーの記録がないまま採点結果を読んだ(区切りを作るために提出を補った) */
  origin: 'copy' | 'read_without_copy'
}
/** 採点(採点結果の読み取り1回) */
export interface Scoring {
  v: 2
  ids: IdSlots
  at: string
  /** 同じ提出の2回目以降の採点か */
  rescore: boolean
  /** 提出の由来(提出からの写し。採点だけを見て由来が分かるように) */
  origin: Submission['origin']
  /** 読み取った結果(4観点・メモ・安全の読み取り) */
  result: { e: Record<string, string>; q: Record<string, string>; note?: string; safe?: SafetyParse; a2s?: A2StructuredRecord }
  /** 貼り付けた採点結果の原文 */
  pasted: string
  /** この採点で追跡に書かれた記録(判定不一致など) */
  log: string[]
  /** W2:S1 の比較の結果(①②③の提出 ID と、どこまで判定したか)。W1 の記録にはない */
  cmp?: Cmp
  /** W2:この採点で登録しなかった指摘と理由(rescore・identical) */
  held?: HeldFind[]
}
/** 事案。判定の中身は updateTrack のまま。ここでは ID と、事案を変えた採点・提出を残す */
export interface IncidentRec {
  v: 2
  incidentId: string
  practiceId: string
  stage: Stage
  /** 追跡の中の番号(段階-番号) */
  localId: string
  cls: IncCls
  elem?: string
  st: IncSt
  changes: { scoringId: string; submissionId: string; at: string; from: IncSt | null; to: IncSt }[]
}
export interface PilotV2 {
  v: 2
  practices: Practice[]
  submissions: Submission[]
  scorings: Scoring[]
  incidents: IncidentRec[]
}
export const emptyV2 = (): PilotV2 => ({ v: 2, practices: [], submissions: [], scorings: [], incidents: [] })

// ── 読み込み(知らない項目・欄を落とさない) ──
const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
const objs = (a: unknown): Record<string, unknown>[] => (Array.isArray(a) ? a.filter(isObj) : [])
/**
 * 版 2 の形をそろえる。必要な欄(ID など)のない要素だけを外し、残す要素は欄を削らずにそのまま持つ。
 * 最上位の知らない欄もそのまま残す。形が違うもの(版 2 でない)は null。
 */
export function cleanPilotV2(raw: unknown): PilotV2 | null {
  if (!isObj(raw) || raw.v !== 2) return null
  const s = (x: Record<string, unknown>, k: string) => typeof x[k] === 'string' && !!x[k]
  return {
    ...raw,
    v: 2,
    practices: objs(raw.practices).filter(x => s(x, 'practiceId') && s(x, 'taskKey')) as unknown as Practice[],
    submissions: objs(raw.submissions).filter(x => s(x, 'submissionId') && s(x, 'practiceId') && [1, 2, 3].includes(x.stage as number)) as unknown as Submission[],
    scorings: objs(raw.scorings).filter(x => isObj(x.ids) && typeof x.ids.scoringId === 'string' && typeof x.ids.submissionId === 'string') as unknown as Scoring[],
    incidents: objs(raw.incidents).filter(x => s(x, 'incidentId') && s(x, 'practiceId')) as unknown as IncidentRec[],
  }
}

/** 保存先。テストでは合成の Storage を渡す */
export interface KV { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }
const ls = (): KV | null => { try { return typeof localStorage === 'undefined' ? null : localStorage } catch { return null } }

export function loadPilotV2(kv: KV | null = ls()): PilotV2 {
  try { return cleanPilotV2(JSON.parse(kv?.getItem(PILOT_V2_KEY) || 'null')) ?? emptyV2() } catch { return emptyV2() }
}
/** 版 2 のキーにだけ書く。書けなかったら false(容量不足など) */
export function savePilotV2(d: PilotV2, kv: KV | null = ls()): boolean {
  return saveJson(PILOT_V2_KEY, d, kv)
}
/** 版 2 の途中の答えを書く。書けなかったら false */
export function saveDraftV2(d: unknown, kv: KV | null = ls()): boolean {
  return saveJson(DRAFT_V2_KEY, d, kv)
}
function saveJson(key: string, v: unknown, kv: KV | null): boolean {
  try { if (!kv) return false; kv.setItem(key, JSON.stringify(v)); return true } catch { return false }
}

/** 控えの読み込み:版 2 があれば先に保存する。'fail' のときは読み込みを成功扱いにしない(ほかの記録も書かない) */
export function importPilotV2(p2: PilotV2 | null, save: (d: PilotV2) => boolean = d => savePilotV2(d)): 'none' | 'ok' | 'fail' {
  if (!p2) return 'none'
  return save(p2) ? 'ok' : 'fail'
}

// ── 提出と採点 ──
const nowIso = () => new Date().toISOString()

/** 練習がまだ記録になければ作る */
export function ensurePractice(d: PilotV2, practiceId: string, taskKey: string, at = nowIso()): PilotV2 {
  if (d.practices.some(p => p.practiceId === practiceId)) return d
  return { ...d, practices: [...d.practices, { v: 2, practiceId, taskKey, startedAt: at }] }
}

export interface SubmitInput {
  practiceId: string
  taskKey: string
  stage: Stage
  answer: string
  obs?: string
  hyp?: string
  /** 段階3 の文脈(段階2 の答え) */
  prev?: string
  origin?: Submission['origin']
  at?: string
}
/** 採点用の文章をコピーしたとき:新しい提出を作る */
export function addSubmission(d: PilotV2, inp: SubmitInput): { d: PilotV2; sub: Submission } {
  const at = inp.at ?? nowIso()
  const scene = SCENE_OF[inp.stage]
  const ctx = inp.stage === 3 ? normAnswer(inp.prev ?? '') : ''
  const sub: Submission = {
    v: 2, submissionId: newId('sb'), practiceId: inp.practiceId, taskKey: inp.taskKey, stage: inp.stage, scene,
    sceneVersionId: MISSING_SCENE, scoreSpecVersionId: SCORE_SPEC_VERSION, copiedAt: at,
    answer: inp.answer, norm: normAnswer(inp.answer),
    obs: inp.stage === 2 ? inp.obs || undefined : undefined, hyp: inp.stage === 2 ? inp.hyp || undefined : undefined,
    ctx, answerKey: `${inp.taskKey}|${inp.stage}|${scene}|${ctx}`, origin: inp.origin ?? 'copy',
  }
  const d2 = ensurePractice(d, inp.practiceId, inp.taskKey, at)
  return { d: { ...d2, submissions: [...d2.submissions, sub] }, sub }
}

/** 事案の ID をつなぐ:前後の追跡を比べ、新しい事案に ID を作り、状態が変わった事案に採点・提出を記録する */
export function linkIncidents(d: PilotV2, practiceId: string, stage: Stage, prev: Track, next: Track, scoringId: string, submissionId: string, at = nowIso()): { d: PilotV2; touched: string[] } {
  const incidents = d.incidents.map(x => ({ ...x, changes: [...x.changes] }))
  const touched: string[] = []
  for (const x of next.inc) {
    const before = prev.inc.find(p => p.id === x.id)
    const rec = incidents.find(r => r.practiceId === practiceId && r.stage === stage && r.localId === x.id)
    if (!rec) {
      const id = newId('in')
      incidents.push({ v: 2, incidentId: id, practiceId, stage, localId: x.id, cls: x.cls, elem: x.elem, st: x.st, changes: [{ scoringId, submissionId, at, from: before ? before.st : null, to: x.st }] })
      touched.push(id)
    } else if (before && before.st !== x.st) {
      rec.changes.push({ scoringId, submissionId, at, from: before.st, to: x.st })
      rec.st = x.st
      touched.push(rec.incidentId)
    }
  }
  return { d: { ...d, incidents }, touched }
}

export interface ScoreInput {
  submissionId: string
  result: Scoring['result']
  pasted: string
  /** 採点前・後の追跡(事案の ID をつなぐため。判定は呼び出し側の updateTrack のまま) */
  prev: Track
  next: Track
  /** W2:compareFor の結果(今の採点を足す前に求めたもの) */
  cmp?: Cmp
  at?: string
}
/** 採点結果を読んだとき:採点を足す(同じ提出の再採点でも前の採点は変えない) */
export function addScoring(d: PilotV2, inp: ScoreInput): { d: PilotV2; scoring: Scoring } {
  const sub = d.submissions.find(s => s.submissionId === inp.submissionId)
  if (!sub) throw new Error(`提出が見つからない: ${inp.submissionId}`)
  const at = inp.at ?? nowIso()
  const scoringId = newId('sc')
  const linked = linkIncidents(d, sub.practiceId, sub.stage, inp.prev, inp.next, scoringId, sub.submissionId, at)
  const scoring: Scoring = {
    v: 2,
    ids: {
      practiceId: sub.practiceId, submissionId: sub.submissionId, scoringId, incidentId: linked.touched,
      groupId: MISSING_GROUP, relatedRecordId: MISSING_GROUP, sceneVersionId: sub.sceneVersionId, scoreSpecVersionId: sub.scoreSpecVersionId,
    },
    at,
    rescore: d.scorings.some(x => x.ids.submissionId === sub.submissionId),
    origin: sub.origin,
    result: inp.result,
    pasted: inp.pasted.slice(0, 20000),
    log: inp.next.log.slice(inp.prev.log.length),
    ...(inp.cmp ? { cmp: inp.cmp } : {}),
    ...(inp.next.held?.length ? { held: inp.next.held } : {}),
  }
  return { d: { ...linked.d, scorings: [...linked.d.scorings, scoring] }, scoring }
}

/** 採点済み / コピーの後に採点結果が戻らなかった提出 */
export function submissionStatus(d: PilotV2, submissionId: string): 'scored' | 'unscored' {
  return d.scorings.some(x => x.ids.submissionId === submissionId) ? 'scored' : 'unscored'
}

/** 「記録して終える」:練習の summary を入れる(版 1 のキーには書かない) */
export function endPractice(d: PilotV2, practiceId: string, summary: PilotRecord, at = nowIso()): PilotV2 {
  const d2 = ensurePractice(d, practiceId, summary.key, at)
  return { ...d2, practices: d2.practices.map(p => (p.practiceId === practiceId ? { ...p, summary, endedAt: at } : p)) }
}

/**
 * 回答の履歴:同じ課題・段階・場面・文脈で出した答え(古い順)。照合(N1・M2)は W2。
 * 通常は origin=copy の提出だけ。コピーなしで補った提出も見るときは includeUncopied を明示する。
 */
export function answerHistory(d: PilotV2, answerKey: string, opt: { includeUncopied?: boolean } = {}): Submission[] {
  return d.submissions
    .filter(s => s.answerKey === answerKey && (opt.includeUncopied || s.origin === 'copy'))
    .sort((a, b) => a.copiedAt.localeCompare(b.copiedAt))
}

/**
 * 採点結果を読んだときに、どの提出の採点として記録するか。
 * - コピーした答え(copied=true)の採点なら、今の提出の再採点。
 * - コピーしていない(書き直した後・途中から再開した後など)ときは、今の答えが今の提出と同じなら再採点、違えば新しい提出が要る(undefined)。
 * undefined のときは、呼び出し側が origin=read_without_copy の提出を補う。
 */
export function pickSubmission(d: PilotV2, curId: string | undefined, answer: string, copied: boolean): string | undefined {
  const cur = curId ? d.submissions.find(s => s.submissionId === curId) : undefined
  if (!cur) return undefined
  if (copied) return cur.submissionId
  return cur.norm === normAnswer(answer) ? cur.submissionId : undefined
}

// ── W2:S1 の比較の材料(①同一性・②直前の比較・③状態の判定) ──
/**
 * rescore=同じ提出の再採点(①〜③に進まない) / same_prev=②で直前と同じ(③は行わない)
 * judged=③を行った / judged_no_base=比べられる採点済みの提出がない(③の相手なし)
 */
export type { CmpStep, BSame }
export interface Cmp {
  step: CmpStep
  /** 0:同じ提出の前の採点 ID(rescore のときだけ) */
  rescoreOf?: string[]
  /** ①:内容が同じ過去の採点済み提出の ID すべて */
  identicalIds: string[]
  /** ②:直前の比較可能な採点済み提出の ID と、内容が同じか */
  prevId: string | null
  prevSame: boolean
  /** ③:状態判定の相手(内容の違う最新の採点済み提出)。③を行わなかったときは null(理由は step) */
  baseId: string | null
  /** same_prev のとき、③の相手になるはずだった提出 ID(行っていないことを区別して残す) */
  baseCandidateId?: string | null
  /**
   * W3(【水野 2026-12-14】案2):B・保留の同一性だけに使う、内容が同じ採点済みのコピーなしの提出の ID。
   * 回答の履歴・A1・A2・その他の①〜③には使わない。W2 の記録にはない
   */
  identicalUncopiedIds?: string[]
  /** W3:B・保留で同じ回答とした理由(rescore → identical → identical_uncopied の順に見る)。W2 の記録にはない */
  bSame?: BSame
  /**
   * P1 #16(2026-12-19):採点仕様の版の違いで比較の候補から外した提出と、その理由。外した提出があるときだけ持つ。
   * 外した提出は①〜③と B・保留の同一性に使わない。提出・採点の記録はそのまま残る(練習の履歴から消さない)。
   */
  excludedByVersion?: VersionExclusion[]
}

/** 版で比較の候補から外した理由:版が違う / 版が欠けている・読めない(推測せず、安全側に外す) */
export type VersionExclusionReason = 'spec_version_differs' | 'spec_version_unknown'
export interface VersionExclusion { submissionId: string; reason: VersionExclusionReason }
export const VERSION_EXCLUSION_LABEL: Record<VersionExclusionReason, string> = {
  spec_version_differs: '仕様版が異なるため比較対象外',
  spec_version_unknown: '仕様版が欠落・不明のため比較対象外',
}
/** 採点仕様の版として読める値か(空でない文字列)。特定の版番号では判定しない */
const specVersionOf = (s: Submission): string | null => (typeof s.scoreSpecVersionId === 'string' && s.scoreSpecVersionId.trim() !== '' ? s.scoreSpecVersionId : null)
/**
 * P1 #16:今の提出と候補の提出を比べてよいか。どちらかの版が欠けている・読めないときは比べない(版の違いと推測しない)。
 * 版の値どうしが同じときだけ比べる(v61-1 同士・v61-2 同士・今後の版同士も同じ規則)。
 */
export function versionExclusion(cur: Submission, cand: Submission): VersionExclusionReason | null {
  const a = specVersionOf(cur), b = specVersionOf(cand)
  if (a === null || b === null) return 'spec_version_unknown'
  return a === b ? null : 'spec_version_differs'
}

/**
 * 採点しようとする提出について、S1 の比較の材料を求める(今の採点を記録に足す前に呼ぶ)。
 * - 最初に、同じ提出の再採点かを見る(提出の由来は問わない)。
 * - 比較の候補:同じ練習・段階・場面・文脈(answerKey)の、origin=copy で採点の記録がある提出(今の提出を除く)。
 *   未採点のコピーとコピーなしの提出は候補にしない。
 * - 並べ方:各提出の最初の採点の順(再採点は状態を変えないので、再採点で「直前」に繰り上げない)。
 * - 採点仕様の版(P1 #16、2026-12-19 水野判断):今の提出と版が同じ候補だけを比べる。版が違う候補・版が欠けている/読めない
 *   候補は外し、理由を excludedByVersion に残す(①〜③にも、B・保留の同一性にも使わない)。練習は続けられ、記録は消さない。
 */
/** updateTrack に渡す形にする(①で同じ内容の採点済み提出があるか) */
export function toTrackCmp(c: Cmp): TrackCmp {
  return { step: c.step, identical: c.identicalIds.length > 0, ...(c.bSame !== undefined ? { bSame: c.bSame } : {}) }
}

export function compareFor(d: PilotV2, submissionId: string): Cmp {
  const cur = d.submissions.find(s => s.submissionId === submissionId)
  if (!cur) throw new Error(`提出が見つからない: ${submissionId}`)
  const own = d.scorings.filter(x => x.ids.submissionId === submissionId)
  if (own.length) return { step: 'rescore', rescoreOf: own.map(x => x.ids.scoringId), identicalIds: [], prevId: null, prevSame: false, baseId: null, identicalUncopiedIds: [], bSame: 'rescore' }
  // 各提出の最初の採点の位置(記録の順。時刻が同じでも順序が決まる)
  const first = new Map<string, number>()
  d.scorings.forEach((x, i) => { if (!first.has(x.ids.submissionId)) first.set(x.ids.submissionId, i) })
  // P1 #16:同じ練習・段階・場面・文脈の採点済みの提出のうち、版が今の提出と同じものだけを候補にする。外したものは理由を残す
  const excludedByVersion: VersionExclusion[] = []
  const sameVersion = (s: Submission): boolean => {
    const why = versionExclusion(cur, s)
    if (why) excludedByVersion.push({ submissionId: s.submissionId, reason: why })
    return !why
  }
  const cands = d.submissions
    .filter(s => s.submissionId !== cur.submissionId && s.practiceId === cur.practiceId && s.answerKey === cur.answerKey && s.origin === 'copy' && first.has(s.submissionId))
    .filter(sameVersion)
    .sort((a, b) => first.get(a.submissionId)! - first.get(b.submissionId)!)
  const identicalIds = cands.filter(s => s.norm === cur.norm).map(s => s.submissionId)
  // W3:B・保留だけに使う。同じ練習・段階・場面・文脈で、内容が同じ採点済みのコピーなしの提出(今の提出を除く)
  const identicalUncopiedIds = d.submissions
    .filter(s => s.submissionId !== cur.submissionId && s.practiceId === cur.practiceId && s.answerKey === cur.answerKey && s.origin === 'read_without_copy' && first.has(s.submissionId) && s.norm === cur.norm)
    .filter(sameVersion)
    .sort((a, b) => first.get(a.submissionId)! - first.get(b.submissionId)!)
    .map(s => s.submissionId)
  const bSame: BSame = identicalIds.length ? 'identical' : identicalUncopiedIds.length ? 'identical_uncopied' : null
  // 外した提出があるときだけ excludedByVersion を持つ(版が同じ候補だけのときは、比較の結果の形を前と同じにする)
  const forB = { identicalUncopiedIds, bSame, ...(excludedByVersion.length ? { excludedByVersion } : {}) }
  const prev = cands[cands.length - 1]
  const diff = [...cands].reverse().find(s => s.norm !== cur.norm)
  if (!prev) return { step: 'judged_no_base', identicalIds, prevId: null, prevSame: false, baseId: null, ...forB }
  if (prev.norm === cur.norm) return { step: 'same_prev', identicalIds, prevId: prev.submissionId, prevSame: true, baseId: null, baseCandidateId: diff?.submissionId ?? null, ...forB }
  return { step: 'judged', identicalIds, prevId: prev.submissionId, prevSame: false, baseId: diff!.submissionId, ...forB }
}

/** 練習ごとの数。subs=コピーした提出、uncopied=コピーなしで補った提出(別に数える)、unscored=コピーの後に採点結果が戻らなかった提出 */
export function practiceCounts(d: PilotV2, practiceId: string): { subs: number; uncopied: number; unscored: number; scorings: number } {
  const all = d.submissions.filter(s => s.practiceId === practiceId)
  const subs = all.filter(s => s.origin === 'copy')
  return {
    subs: subs.length,
    uncopied: all.length - subs.length,
    unscored: subs.filter(s => submissionStatus(d, s.submissionId) === 'unscored').length,
    scorings: d.scorings.filter(x => x.ids.practiceId === practiceId).length,
  }
}

// ── 途中の答え(版 2)。版 1 の下書きは読むだけで、続きからは再開しない ──
/** 版 1 の途中の答えが残っているか(消さない。表示だけに使う) */
export function hasV1Draft(kv: KV | null = ls()): boolean {
  try { return !!kv?.getItem(DRAFT_V1_KEY) } catch { return false }
}

// ── W4-1:戻り・揺れの分類と、練習ごとの経過(記録を読むだけ。記録を足さない・変えない・判定し直さない) ──
// 根拠:W4-0 期待値・確定版(【水野 2026-12-14】)。分類は B の要素だけ。A1・A2・その他と保留には印を付けない。
/** 分類の印の画面の文(W4-3)。区別なしの理由が採点仕様の版(P1 #16)のときだけ、理由を添える(2026-12-19) */
export const B_MARK_TEXT: Record<Exclude<BMark, null>, string> = { return: '〔戻り〕', wobble: '〔揺れ〕', undetermined: '〔戻り・揺れの区別なし〕' }
const B_MARK_VERSION_TEXT: Record<VersionExclusionReason, string> = {
  spec_version_differs: '〔戻り・揺れの区別なし（採点仕様の版が異なるため比較対象外）〕',
  spec_version_unknown: '〔戻り・揺れの区別なし（採点仕様の版が欠落・不明のため比較対象外）〕',
}
const isVersionReason = (w: unknown): w is VersionExclusionReason => w === 'spec_version_differs' || w === 'spec_version_unknown'
/** 印と理由から画面の文を作る。印がなければ空。理由がない・版以外の理由のときは従来の文 */
export function bMarkText(mark: BMark | undefined, why?: unknown): string {
  if (!mark) return ''
  if (mark === 'undetermined' && isVersionReason(why)) return B_MARK_VERSION_TEXT[why]
  return B_MARK_TEXT[mark]
}
/** return=〔戻り〕 / wobble=〔揺れ〕 / undetermined=〔戻り・揺れの区別なし〕 / null=印なし(過去の解消事案がない、または新しい B 事案ではない) */
export type BMark = 'return' | 'wobble' | 'undetermined' | null
export interface BMarkResult {
  mark: BMark
  /** 分類に使った事案と提出(分類できたときだけ) */
  prevIncidentId?: string
  sn?: string
  sp?: string
  /** 区別なし・印なしの理由(表示しない。確認用)。spec_version_*:P1 #16 で版をまたいで比べないため区別なし(2026-12-19) */
  why?: 'not_new_b' | 'no_order' | 'no_sn' | 'no_past_done' | 'other_context_only' | 'unknown_context_newer' | 'tie' | VersionExclusionReason
  /** P1 #16:版の違い・版の欠落で比べなかった解消時の提出と理由(外したものがあるときだけ。compareFor の excludedByVersion と同じ形) */
  excludedByVersion?: VersionExclusion[]
}

/** 採点の並び(記録の順)。分類と経過の「前・後」はこの順で決める */
function scoringOrder(d: PilotV2): Map<string, number> {
  const m = new Map<string, number>()
  d.scorings.forEach((x, i) => m.set(x.ids.scoringId, i))
  return m
}

/** 新しく登録された B 事案に〔戻り〕〔揺れ〕〔戻り・揺れの区別なし〕のどれを付けるか(W4-0 2章の順序) */
export function classifyNewB(d: PilotV2, incidentId: string): BMarkResult {
  const n = d.incidents.find(x => x.incidentId === incidentId)
  const first = n?.changes[0]
  if (!n || n.cls !== 'B' || !first || first.from !== null) return { mark: null, why: 'not_new_b' }
  const order = scoringOrder(d)
  const nIdx = order.get(first.scoringId)
  if (nIdx === undefined) return { mark: 'undetermined', why: 'no_order' }
  // 1. N の最初の提出 Sn
  const sn = d.submissions.find(s => s.submissionId === first.submissionId)
  if (!sn) return { mark: 'undetermined', why: 'no_sn' }
  // 同じ練習・段階・要素で、N の登録より前に解消した事案(解消の変化の採点の位置と、その提出)
  const past = d.incidents
    .filter(x => x.incidentId !== n.incidentId && x.practiceId === n.practiceId && x.stage === n.stage && x.cls === 'B' && x.elem === n.elem)
    .map(x => {
      const done = [...x.changes].reverse().find(c => c.to === 'done' && (order.get(c.scoringId) ?? Infinity) < nIdx)
      return done ? { inc: x, idx: order.get(done.scoringId)!, sp: d.submissions.find(s => s.submissionId === done.submissionId) } : null
    })
    .filter((x): x is { inc: IncidentRec; idx: number; sp: Submission | undefined } => !!x)
  if (!past.length) return { mark: null, why: 'no_past_done' }
  // 2. 同じ練習・段階・場面・文脈(answerKey)の事案だけを候補にする。3. 同じ文脈の候補がなければ区別なし
  const sameCtx = past.filter(x => x.sp && x.sp.answerKey === sn.answerKey)
  const unknown = past.filter(x => !x.sp)
  if (!sameCtx.length) return { mark: 'undetermined', why: unknown.length ? 'unknown_context_newer' : 'other_context_only' }
  // P1 #16(2026-12-19):Sp と Sn の採点仕様の版が同じものだけを比べる(compareFor と同じ versionExclusion を使う)。
  // 版が違う・欠けている解消は比べず、理由を残す。比べられるものがなければ区別なし(戻り・揺れとも、印なしとも決めない)。
  const verOut = sameCtx.map(x => ({ x, why: versionExclusion(sn, x.sp!) }))
  const excludedByVersion: VersionExclusion[] = verOut.filter(v => v.why).map(v => ({ submissionId: v.x.sp!.submissionId, reason: v.why! }))
  const withEx = excludedByVersion.length ? { excludedByVersion } : {}
  const same = verOut.filter(v => !v.why).map(v => v.x)
  const newestOut = verOut.filter(v => v.why).sort((a, b) => b.x.idx - a.x.idx)[0]
  if (!same.length) return { mark: 'undetermined', why: newestOut!.why!, ...withEx }
  // 4. 解消が最も新しいものを P とする。文脈の分からない解消がそれ以降にあれば、最新を確かめられないので区別なし
  const maxIdx = Math.max(...same.map(x => x.idx))
  if (unknown.some(x => x.idx >= maxIdx)) return { mark: 'undetermined', why: 'unknown_context_newer', ...withEx }
  // P1 #16:版の違い・欠落で比べなかった解消がそれ以降にあれば、最新の解消と比べられないので区別なし(文脈の分からない解消と同じ考え方)
  if (newestOut && newestOut.x.idx >= maxIdx) return { mark: 'undetermined', why: newestOut.why!, ...withEx }
  // 5. 同じ最新の採点で2件以上が解消していれば区別なし
  const top = same.filter(x => x.idx === maxIdx)
  if (top.length > 1) return { mark: 'undetermined', why: 'tie', ...withEx }
  // 6. Sp と Sn の正規化した答えを比べる
  const p = top[0]
  return { mark: p.sp!.norm === sn.norm ? 'wobble' : 'return', prevIncidentId: p.inc.incidentId, sn: sn.submissionId, sp: p.sp!.submissionId, ...withEx }
}

/** 経過の1件の事案の変化。why は常に null(変化の理由は記録にない。画面は「理由の記録なし」) */
export interface TimelineChange {
  incidentId: string
  group: 'A' | 'B'
  cls: IncCls
  elem?: string
  from: IncSt | null
  to: IncSt
  /** B の新しい事案だけ。A と保留には付けない */
  mark?: BMark
  /** P1 #16:区別なしの理由が採点仕様の版のときだけ(画面に理由を添えるため。2026-12-19)。ほかの理由のときは持たない */
  markWhy?: VersionExclusionReason
  /** A の引用:練習の要約から、追跡の番号が1件だけで一致するときだけ */
  quote?: string
  why: null
}
/** 経過の1行(採点1回) */
export interface TimelineRow {
  n: number
  scoringId: string
  submissionId: string
  /** 提出が記録にないときは undefined(補わない) */
  stage: Stage | undefined
  at: string
  origin: Submission['origin'] | undefined
  rescore: boolean
  /** W2 より前の採点では undefined */
  step?: CmpStep
  /** W3 より前の採点では undefined */
  bSame?: BSame
  changes: TimelineChange[]
  held: HeldFind[]
  /** 記録の文のうち、判定不一致と保留の文(そのまま) */
  logs: string[]
}

/** A の引用:練習の要約(k1〜k3)の事案の並びから。追跡の番号(段階-番号)がちょうど1件に当たるときだけ返す */
function quoteFromSummary(d: PilotV2, inc: IncidentRec): string | undefined {
  const pr = d.practices.find(p => p.practiceId === inc.practiceId)
  const k = pr?.summary ? (inc.stage === 1 ? pr.summary.k1 : inc.stage === 2 ? pr.summary.k2 : pr.summary.k3) : undefined
  const m = inc.localId.match(/^(\d)-(\d+)$/)
  if (!k?.inc || !m || Number(m[1]) !== inc.stage) return undefined
  const sameStage = d.incidents.filter(x => x.practiceId === inc.practiceId && x.stage === inc.stage)
  // 要約の事案の数と記録の事案の数が同じで、番号が重ならないときだけ、番号の順で対応づける
  if (sameStage.length !== k.inc.length || new Set(sameStage.map(x => x.localId)).size !== sameStage.length) return undefined
  const e = k.inc[Number(m[2]) - 1]
  return e && e.c === inc.cls && (e.e ?? undefined) === (inc.elem ?? undefined) ? e.q : undefined
}

/** 練習ごとの経過(採点の順)。版2の記録だけを読む。v1 の記録は扱わない */
export function practiceTimeline(d: PilotV2, practiceId: string): TimelineRow[] {
  const rows: TimelineRow[] = []
  d.scorings.forEach(sc => {
    if (sc.ids.practiceId !== practiceId) return
    const sub = d.submissions.find(s => s.submissionId === sc.ids.submissionId)
    const changes: TimelineChange[] = []
    for (const inc of d.incidents) {
      if (inc.practiceId !== practiceId) continue
      for (const c of inc.changes) {
        if (c.scoringId !== sc.ids.scoringId) continue
        const group = inc.cls === 'B' ? 'B' : 'A'
        changes.push({
          incidentId: inc.incidentId, group, cls: inc.cls, elem: inc.elem, from: c.from, to: c.to,
          ...(group === 'B' && c.from === null ? (() => {
            const r = classifyNewB(d, inc.incidentId)
            return { mark: r.mark, ...(r.mark === 'undetermined' && isVersionReason(r.why) ? { markWhy: r.why } : {}) }
          })() : {}),
          ...(group === 'A' ? (() => { const q = quoteFromSummary(d, inc); return q ? { quote: q } : {} })() : {}),
          why: null,
        })
      }
    }
    rows.push({
      n: rows.length + 1, scoringId: sc.ids.scoringId, submissionId: sc.ids.submissionId, stage: sub?.stage, at: sc.at,
      origin: sub?.origin, rescore: sc.rescore,
      ...(sc.cmp ? { step: sc.cmp.step } : {}), ...(sc.cmp?.bSame !== undefined ? { bSame: sc.cmp.bSame } : {}),
      changes, held: sc.held ?? [], logs: sc.log.filter(l => l.includes('判定不一致') || l.includes('保留')),
    })
  })
  return rows
}

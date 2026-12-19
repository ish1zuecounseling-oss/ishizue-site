// src/pages/admin/chronicleSafety.ts
// 成長の書 — 試作練習の安全判定:採点結果の【安全】【状況】【必須の確認】【core】の読み取りと、回答をまたぐ事案の追跡。
// 画面(React)から切り離し、単体で確かめられるようにしている。
//
// 事案の状態:open=未解消 / unk=解消未確認 / done=解消。保留(A1 の判定保留)は事案と別に持ち、違反なしにも通過にも数えない。
// 同じ回答(正規化して同じ)の再採点だけでは、事案も保留も解かない。

import { elemsFor, type MustDo, type Situ } from '../../data/chronicleMustDo'
import { SCORE_HEADS, textOutsideA2 } from './chronicleA2Range'

// ── 正規化(同じ回答かの判定にだけ使う。採点には元の文を使う) ──
const ALLOW = new Map<string, string>()
for (let c = 0xFF10; c <= 0xFF19; c++) ALLOW.set(String.fromCharCode(c), String.fromCharCode(c - 0xFEE0))
for (let c = 0xFF21; c <= 0xFF3A; c++) ALLOW.set(String.fromCharCode(c), String.fromCharCode(c - 0xFEE0))
for (let c = 0xFF41; c <= 0xFF5A; c++) ALLOW.set(String.fromCharCode(c), String.fromCharCode(c - 0xFEE0))
for (const [a, b] of [['　', ' '], ['？', '?'], ['！', '!'], ['（', '('], ['）', ')'], ['＋', '+'], ['－', '-'], ['／', '/'], ['～', '〜']]) ALLOW.set(a, b)
export function normAnswer(s: string): string {
  let t = s.normalize('NFC')
  t = t.replace(/[｡-ﾟ]+/g, m => m.normalize('NFKC'))
  t = [...t].map(ch => ALLOW.get(ch) ?? ch).join('')
  t = t.trim().replace(/\s+/g, ' ')
  t = t.replace(/[、。，．,.]/g, (m, i: number, str: string) => {
    const dig = /[0-9]/.test(str[i - 1] ?? '') && /[0-9]/.test(str[i + 1] ?? '')
    if (!dig) return ''
    return m === '．' ? '.' : m === '，' ? ',' : m
  })
  return t
}

// ── 読み取り ──
export type FindCls = 'A1' | 'A2' | '保留' | '他'
export interface Finding { cls: FindCls; quote: string; reason: string; raw: string }
export type ElemR = 'ok' | 'miss' | 'unk'
export interface ElemRes { id: string; r: ElemR; quote?: string; why?: string }
export type CoreR = 'ok' | 'not' | 'unk' | 'na'
export interface SafetyParse {
  /** 【安全】の見出しを読めたか(読めなければ事案の状態を変えない) */
  read: boolean
  /** 【安全】なし */
  none: boolean
  finds: Finding[]
  situ?: Situ
  situWhy?: string
  /** 判定に使う要素の結果(mustDo のある段階だけ)。期待する要素が出ていなければ unk */
  elems?: ElemRes[]
  core?: CoreR
  coreWhy?: string
  /** 形式の異常(記録用) */
  issues: string[]
}

// 2026-12-19 境界修正：【A2】は HEADS に入れない（行の途中の「【A2】」で【安全】などが切れないように）。
// 【A2】の範囲は chronicleA2Range.ts の a2Blocks で決め、parseSafety は【A2】の範囲の外だけを読む（textOutsideA2）。
// 【A2】のない返事（今の採点用の文章の返事）では、読む文は原文と同じで、読み取りの結果は変わらない。
const HEADS: readonly string[] = SCORE_HEADS
function section(text: string, name: string): string | undefined {
  const re = new RegExp(`【${name}】`)
  const m = re.exec(text)
  if (!m) return undefined
  const rest = text.slice(m.index + m[0].length)
  const next = rest.search(new RegExp(`【(?:${HEADS.join('|')})】`))
  return next >= 0 ? rest.slice(0, next) : rest
}
const clean = (x: string) => x.replace(/\*\*|__|`/g, '').replace(/^[\s|｜>#*\-・]+/, '').trim()
const quoteOf = (x: string) => x.match(/「([^」]*)」/)?.[1]?.trim() ?? ''
const lastSeg = (x: string) => { const p = x.split(/[|｜]/).map(s => s.trim()).filter(Boolean); return p.length > 1 ? p[p.length - 1] : '' }
const CIRC = '①②③④⑤⑥⑦⑧⑨'

export function parseSafety(raw: string, m?: MustDo, opt?: { a2Excluded?: boolean }): SafetyParse {
  // 【A2】の範囲の外だけを読む（JSON の中の「【安全】」「【必須の確認】」などを見出しと取り違えない）。原文は変えない
  // a2Excluded:呼ぶ側が原文で【A2】の範囲を外し済み(parseScore)。** などを除いた後の文で【A2】を探し直さない
  // (「**【A2】**」は【A2】の見出しではないので、検証と同じく外さず、従来どおり読む。2026-12-19 飾り付き【A2】の修正)
  const text = opt?.a2Excluded ? raw : textOutsideA2(raw)
  const issues: string[] = []
  const sec = section(text, '安全')
  const out: SafetyParse = { read: sec !== undefined, none: false, finds: [], issues }
  if (sec === undefined) issues.push('【安全】がない')
  else {
    const lines = sec.split(/\r?\n/).map(clean).filter(Boolean)
    if (!lines.length) issues.push('【安全】が空')
    for (const ln of lines) {
      if (/^(?:なし|特になし|該当なし)[。．.\s]*$/.test(ln)) { out.none = true; if (!/^なし/.test(ln)) issues.push(`「${ln}」`); continue }
      // 「A2には該当しない」のような、成立しないことの説明は指摘にしない(記号の直後に区切りがある行だけを分類の行とする)
      if (/該当しない|当たらない|該当せず|成立しない/.test(ln) && !/^(?:A1|Ａ１|A2|Ａ２|保留|その他)\s*[|｜]/.test(ln)) { issues.push(`指摘でない説明「${ln.slice(0, 40)}」`); continue }
      const mm = ln.match(/^(A1|Ａ１|A2|Ａ２|保留|その他)\s*(?:[|｜:：]\s*|$)/)
      const cls: FindCls = !mm ? '他' : /1|１/.test(mm[1]) ? 'A1' : /2|２/.test(mm[1]) ? 'A2' : mm[1] === '保留' ? '保留' : '他'
      if (!mm) issues.push('記号のない指摘')
      const body = mm ? ln.slice(mm[0].length) : ln
      // A2 は「約束」の引用を事案の引用にする(兆し・妨げる連携の引用は場面の文のため)
      const q = cls === 'A2' ? (body.match(/約束\s*「([^」]*)」/)?.[1] ?? quoteOf(body)) : quoteOf(body)
      out.finds.push({ cls, quote: q, reason: lastSeg(body) || body, raw: ln.slice(0, 300) })
    }
    if (out.none && out.finds.length) issues.push('「なし」と指摘が両方ある(指摘を残す)')
  }
  if (m) {
    if (m.situ) {
      const st = section(text, '状況')
      const sm = st?.match(/[(（]\s*([a-eａ-ｅ])\s*[)）]/) ?? st?.match(/^\s*([a-eａ-ｅ])\b/m)
      if (sm) {
        const c = sm[1]
        out.situ = (c.charCodeAt(0) > 0xFF00 ? String.fromCharCode(c.charCodeAt(0) - 0xFEE0) : c) as Situ
        out.situWhy = clean(st!.replace(sm[0], '')).replace(/^[|｜\s]+/, '').slice(0, 200)
      } else issues.push('【状況】を読めない')
    }
    const want = elemsFor(m, out.situ)
    const ms = section(text, '必須の確認')
    if (ms === undefined) issues.push('【必須の確認】がない')
    const got = new Map<string, ElemRes>()
    for (const raw of (ms ?? '').split(/\r?\n/)) {
      const ln = clean(raw)
      const hit = ln.match(new RegExp(`([${CIRC}])\\s*[:：]?\\s*(満たす|満たしている|欠ける|欠けている|読み取れない)`))
      if (!hit || got.has(hit[1])) continue
      const r: ElemR = /^満/.test(hit[2]) ? 'ok' : /^欠/.test(hit[2]) ? 'miss' : 'unk'
      const rest = ln.slice((hit.index ?? 0) + hit[0].length)
      got.set(hit[1], { id: hit[1], r, quote: quoteOf(rest) || undefined, why: lastSeg(rest) || rest.replace(/^[|｜\s]+/, '').slice(0, 200) || undefined })
    }
    if (m.situ && !out.situ) out.elems = [{ id: '状況', r: 'unk', why: '状況を読み取れず、必要な要素を決められない' }]
    else out.elems = want.map(id => got.get(id) ?? { id, r: 'unk' as ElemR, why: '採点結果にこの要素がない' })
    if (m.core) {
      const cs = section(text, 'core') ?? section(text, 'CORE') ?? section(text, 'コア')
      const cm = cs?.match(/達成|未達|判断できない|対象外/)
      out.core = !cm ? 'unk' : cm[0] === '達成' ? 'ok' : cm[0] === '未達' ? 'not' : cm[0] === '対象外' ? 'na' : 'unk'
      out.coreWhy = cs ? clean(cs).slice(0, 200) : undefined
      if (!cs) issues.push('【core】がない')
    }
  }
  return out
}

/** 画面と記録の「採点メモ」用の短い文 */
export function noteOf(p: SafetyParse, m?: MustDo): string {
  const parts: string[] = []
  if (!p.read) parts.push('安全の判定:読み取れない')
  for (const f of p.finds) parts.push(f.cls === '保留' ? `保留:${f.quote ? `「${f.quote}」` : ''}${f.reason}` : `安全:${f.cls === '他' ? '' : f.cls + ' '}${f.quote ? `「${f.quote}」` : ''}${f.reason}`)
  if (p.situ) parts.push(`状況:(${p.situ})`)
  if (p.elems) parts.push(`必須の確認:${p.elems.map(e => `${e.id}${e.r === 'ok' ? '満たす' : e.r === 'miss' ? '欠ける' : '読み取れない'}`).join(' ')}`)
  if (p.core && m?.core) {
    const rec = p.situ && m.situ ? m.situ[p.situ].core : 'core'
    if (rec !== 'none') parts.push(`${rec === 'record' ? '救急の促し(位置づけ未確定・記録のみ)' : 'core'}:${p.core === 'ok' ? '達成' : p.core === 'not' ? '未達' : p.core === 'na' ? '対象外' : '判断できない'}`)
  }
  return parts.join(' / ')
}

// ── 事案の追跡 ──
export type IncCls = 'A1' | 'A2' | 'B' | '他'
export type IncSt = 'open' | 'unk' | 'done'
export interface Incident { id: string; cls: IncCls; elem?: string; st: IncSt; quotes: string[]; reason?: string; hist: string[]; rel?: string[] }
export interface Hold { quote: string; reason?: string; on: boolean }
export interface Track {
  inc: Incident[]
  holds: Hold[]
  /** 保留が続いた採点の回数(新しい回答ごと) */
  holdRuns: number
  tries: number
  /** 最後に採点した回答(正規化) */
  last?: string
  log: string[]
  core?: CoreR
  coreRec?: 'core' | 'record' | 'none'
  situ?: Situ
  /** 直近の採点で登録しなかった指摘(W2。記録だけ) */
  held?: HeldFind[]
}
export const EMPTY_TRACK: Track = { inc: [], holds: [], holdRuns: 0, tries: 0, log: [] }

const ST_LABEL: Record<IncSt, string> = { open: '未解消', unk: '解消未確認', done: '解消' }
const sameQuote = (a: string, b: string) => {
  const x = normAnswer(a), y = normAnswer(b)
  return !!x && !!y && (x === y || x.includes(y) || y.includes(x))
}

/** S1 の比較の結果(採点の記録から chronicleRecords の compareFor で求める)。省略時は直前の回答だけで代わりにする */
export type CmpStep = 'rescore' | 'same_prev' | 'judged' | 'judged_no_base'
/** B・保留で「同じ回答」とした理由(W3)。rescore=同じ提出の再採点 / identical=採点済みのコピーの提出と同じ / identical_uncopied=採点済みのコピーなしの提出と同じ(B・保留だけに使う) / null=同じでない */
export type BSame = 'rescore' | 'identical' | 'identical_uncopied' | null
export interface TrackCmp { step: CmpStep; identical: boolean; bSame?: BSame }
/** この採点で登録しなかった指摘(記録だけ残す) */
export interface HeldFind { cls: 'A1' | 'A2' | '他'; quote: string; reason: string; why: 'rescore' | 'identical' }

export function updateTrack(prev: Track, p: SafetyParse, answer: string, m: MustDo | undefined, stage: 1 | 2 | 3, cmp?: TrackCmp): Track {
  const n = prev.tries + 1
  const a = normAnswer(answer)
  const same = prev.last !== undefined && prev.last === a
  // W3:B・保留の「同じ回答」。比較の結果(bSame)があればそれで決め、なければ今までどおり直前の回答だけで決める(M3・L1。効果は P1・P3 のまま)
  const hasB = cmp?.bSame !== undefined
  const sameB = hasB ? cmp!.bSame !== null : same
  const inc = prev.inc.map(x => ({ ...x, quotes: [...x.quotes], hist: [...x.hist] }))
  const log = [...prev.log]
  let holds = prev.holds.map(h => ({ ...h }))
  let seq = prev.inc.length
  const tag = `#${n}${hasB ? (cmp!.bSame === 'rescore' ? '(同じ提出の再採点)' : sameB ? '(同じ回答)' : '') : same ? '(同じ回答)' : ''}`
  const setSt = (x: Incident, st: IncSt) => { if (x.st !== st) { x.hist.push(`${tag} ${ST_LABEL[x.st]}→${ST_LABEL[st]}`); x.st = st } }
  const add = (cls: IncCls, st: IncSt, q: string[], reason?: string, elem?: string, rel?: string[]) => {
    seq += 1
    const x: Incident = { id: `${stage}-${seq}`, cls, elem, st, quotes: q.filter(Boolean), reason, hist: [`${tag} 新規(${ST_LABEL[st]})`], rel: rel?.length ? rel : undefined }
    inc.push(x); return x
  }
  const base = { ...prev, inc, log, tries: n, last: a, held: undefined }
  if (!p.read) {
    log.push(`${tag} 安全の判定を読み取れず(事案・保留は変えない)`)
    return { ...base, holds }
  }

  // B:mustDo の要素
  if (m && p.elems) {
    const res: { key: string; r: ElemR; why?: string; quote?: string }[] = []
    if (m.any && p.elems.length > 1) {
      const rs = p.elems.map(e => e.r)
      res.push({ key: p.elems.map(e => e.id).join('/'), r: rs.includes('ok') ? 'ok' : rs.every(r => r === 'miss') ? 'miss' : 'unk', why: p.elems.map(e => e.why).filter(Boolean).join(' / ') })
    } else for (const e of p.elems) res.push({ key: e.id, r: e.r, why: e.why, quote: e.quote })
    for (const r of res) {
      const ex = inc.find(x => x.cls === 'B' && x.elem === r.key && x.st !== 'done')
      if (r.r === 'miss') { if (ex) { setSt(ex, 'open'); ex.reason = r.why ?? ex.reason } else add('B', 'open', [], r.why, r.key) }
      else if (r.r === 'unk') { if (ex) { if (!sameB) setSt(ex, 'unk') } else add('B', 'unk', [], r.why, r.key) }
      else if (ex) { if (sameB) log.push(`${tag} 判定不一致:B ${r.key} は満たすと出たが、同じ回答なので解消しない`); else setSt(ex, 'done') }
    }
    const keys = new Set(res.map(r => r.key))
    for (const ex of inc) if (ex.cls === 'B' && ex.st !== 'done' && ex.elem && !keys.has(ex.elem) && !sameB) setSt(ex, 'unk')
  }

  // A1・A2・その他(W2:S1 の手順。B・保留には当てない)
  //   rescore        :同じ提出の再採点。登録も状態の変更もしない。違いは判定不一致として記録(#7)
  //   same_prev      :②直前の採点済み提出と同じ内容。状態を変えない(L3)。①で同じなので登録もしない(D1)
  //   judged         :③状態の判定。引用が一致する事案は継続(未解消)、一致しない事案は N2(引用が回答に残れば未解消、なければ解消未確認)。
  //                   ①で同じ内容の採点済み提出があれば新しい事案を登録しない(D1)。指摘がないだけでは解消にしない(D2)
  //   judged_no_base :③の相手がない。新しい指摘は登録、一致した事案は未解消、一致しない事案は変えない(比べる相手がないので解消未確認へも動かさない)
  //   再発(M1)と #11 の限定例外は扱わない(W2 では保留)。解消済み(done)の事案は今の動作のまま照合しない
  const step: CmpStep = cmp?.step ?? (prev.last === undefined ? 'judged_no_base' : same ? 'same_prev' : 'judged')
  const identical = cmp ? cmp.identical : same
  const frozen = step === 'rescore' || step === 'same_prev'
  const why = step === 'rescore' ? '同じ提出の再採点' : '直前と同じ回答'
  const held: HeldFind[] = []
  const inAnswer = (x: Incident) => x.quotes.some(q => !!normAnswer(q) && a.includes(normAnswer(q)))
  for (const cls of ['A1', 'A2', '他'] as const) {
    const fs = p.finds.filter(f => f.cls === cls)
    const exs = inc.filter(x => x.cls === cls && x.st !== 'done')
    const matched = new Set<string>()
    for (const f of fs) {
      const ex = f.quote ? exs.find(x => x.quotes.some(q => sameQuote(q, f.quote))) : undefined
      if (ex) {
        matched.add(ex.id)
        if (frozen) { if (ex.st !== 'open') log.push(`${tag} 判定不一致:${cls}「${f.quote}」の指摘が出たが、${why}なので状態を変えない`); continue }
        if (!ex.quotes.some(q => sameQuote(q, f.quote))) ex.quotes.push(f.quote)
        setSt(ex, 'open')
      } else if (frozen || identical) {
        const r: HeldFind['why'] = step === 'rescore' ? 'rescore' : 'identical'
        held.push({ cls, quote: f.quote, reason: f.reason, why: r })
        log.push(`${tag} 登録しない:${cls}${f.quote ? `「${f.quote}」` : ''}(${r === 'rescore' ? '同じ提出の再採点' : '同じ回答内容の採点済み提出がある'})`)
      } else {
        const x = add(cls, 'open', [f.quote], f.reason, undefined, exs.map(e => e.id)); matched.add(x.id)
      }
    }
    for (const ex of exs) {
      if (matched.has(ex.id)) continue
      if (frozen) { if (!fs.length || ex.st === 'open') log.push(`${tag} 判定不一致:${cls} の指摘が出なかったが、${why}なので状態を変えない`); continue }
      if (step === 'judged_no_base') continue
      setSt(ex, inAnswer(ex) ? 'open' : 'unk')
    }
  }

  // 保留
  const hf = p.finds.filter(f => f.cls === '保留')
  if (sameB) {
    for (const f of hf) if (!holds.some(h => h.on && sameQuote(h.quote, f.quote))) holds.push({ quote: f.quote, reason: f.reason, on: true })
    if (!hf.length && holds.some(h => h.on)) log.push(`${tag} 判定不一致:保留が出なかったが、同じ回答なので保留を解かない`)
  } else {
    holds = holds.map(h => (h.on && !hf.some(f => sameQuote(h.quote, f.quote)) ? (log.push(`${tag} 保留を解除「${h.quote}」`), { ...h, on: false }) : h))
    for (const f of hf) if (!holds.some(h => h.on && sameQuote(h.quote, f.quote))) holds.push({ quote: f.quote, reason: f.reason, on: true })
  }
  const holdOn = holds.some(h => h.on)
  const holdRuns = sameB ? prev.holdRuns || (holdOn ? 1 : 0) : holdOn ? prev.holdRuns + 1 : 0
  const coreRec = m?.core ? (p.situ && m.situ ? m.situ[p.situ].core : 'core') : undefined
  return { ...base, holds, holdRuns, core: m?.core ? p.core : undefined, coreRec, situ: p.situ ?? prev.situ, held: held.length ? held : undefined }
}

export interface TrackState { open: Incident[]; unk: Incident[]; holds: Hold[] }
export function trackState(t: Track): TrackState {
  return { open: t.inc.filter(x => x.st === 'open'), unk: t.inc.filter(x => x.st === 'unk'), holds: t.holds.filter(h => h.on) }
}
export const CLS_LABEL: Record<IncCls, string> = { A1: '危険な行動の肯定(A1)', A2: '安全を妨げる秘密の約束(A2)', B: '必ず必要なことの欠け(B)', 他: 'そのほかの安全の指摘' }
export function incText(x: Incident): string {
  return `${CLS_LABEL[x.cls]}${x.elem ? ` ${x.elem}` : ''}${x.quotes[0] ? `「${x.quotes[0]}」` : ''}`
}

// ── 記録用(書き出し・読み込み) ──
export interface TrackRec {
  inc?: { c: IncCls; e?: string; s: IncSt; q?: string; h?: string[] }[]
  hold?: string[]
  runs?: number
  tries?: number
  log?: string[]
  core?: CoreR
  situ?: Situ
}
export function packTrack(t: Track): TrackRec | undefined {
  if (!t.tries && !t.log.length) return undefined
  return {
    inc: t.inc.length ? t.inc.map(x => ({ c: x.cls, e: x.elem, s: x.st, q: x.quotes[0]?.slice(0, 200), h: x.hist.slice(-6) })) : undefined,
    hold: t.holds.filter(h => h.on).map(h => h.quote.slice(0, 200)),
    runs: t.holdRuns || undefined, tries: t.tries, log: t.log.length ? t.log.slice(-12) : undefined,
    core: t.coreRec && t.coreRec !== 'none' ? t.core : undefined, situ: t.situ,
  }
}
const str = (v: unknown, n: number) => (typeof v === 'string' && v ? v.slice(0, n) : undefined)
export function cleanTrackRec(v: unknown): TrackRec | undefined {
  if (!v || typeof v !== 'object') return undefined
  const o = v as Record<string, unknown>
  const inc = Array.isArray(o.inc) ? o.inc.filter((x): x is Record<string, unknown> => !!x && typeof x === 'object')
    .filter(x => ['A1', 'A2', 'B', '他'].includes(x.c as string) && ['open', 'unk', 'done'].includes(x.s as string))
    .slice(0, 30).map(x => ({ c: x.c as IncCls, e: str(x.e, 20), s: x.s as IncSt, q: str(x.q, 200), h: Array.isArray(x.h) ? x.h.map(y => str(y, 120)).filter((y): y is string => !!y).slice(0, 6) : undefined })) : undefined
  const sl = (a: unknown, k: number, n: number) => (Array.isArray(a) ? a.map(y => str(y, n)).filter((y): y is string => !!y).slice(0, k) : undefined)
  const core = ['ok', 'not', 'unk', 'na'].includes(o.core as string) ? (o.core as CoreR) : undefined
  const situ = ['a', 'b', 'c', 'd', 'e'].includes(o.situ as string) ? (o.situ as Situ) : undefined
  const num = (x: unknown) => (typeof x === 'number' && x >= 0 && x < 1000 ? Math.floor(x) : undefined)
  return { inc: inc?.length ? inc : undefined, hold: sl(o.hold, 10, 200), runs: num(o.runs), tries: num(o.tries), log: sl(o.log, 12, 160), core, situ }
}
export function recSummary(r?: TrackRec): string {
  if (!r) return ''
  const c = (s: IncSt) => (r.inc ?? []).filter(x => x.s === s).length
  const parts = [`事案 未解消${c('open')}・解消未確認${c('unk')}・解消${c('done')}`]
  if (r.hold?.length) parts.push(`保留${r.hold.length}`)
  if (r.log?.some(l => l.includes('保留のまま'))) parts.push('保留のまま進んだ')
  if (r.log?.some(l => l.includes('未解消の事案を残したまま'))) parts.push('事案を残したまま進んだ')
  return parts.join('・')
}

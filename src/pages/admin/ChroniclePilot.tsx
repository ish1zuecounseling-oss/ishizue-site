// src/pages/admin/ChroniclePilot.tsx
// 成長の書 — 試作練習(7項目フォーマット・5課題)
//
// トーク集の言い回しを、3段階の練習に組み込む。
//   段階1 例文を見ながら(7項目とトーク集を全部見て答える)
//   段階2 例文を見ずに(人物・職種だけ変えた場面。観察・仮説・返答を書いてから見比べ、固定の4点で評価)
//   段階3 想定外の反応(相手の返しに合わせて対応を直す。見比べて、同じ4点で評価)
// 記録は「再現性(段階2)」「応用力(段階3)」「判断の根拠(観察 / 仮説)」に分けて残す。
// 段階の差をそのまま成長とは読まない(場面を覚えただけでも良くなるため)。
// 答え合わせは自己採点にしない。採点用の文章をコピーしてAIの試験官に採点してもらい、結果を貼り付けて読み取る(本試験と同じやり方)。
// この記録は、合否・等級の達成率・6指標の採点には使わない。
//
// 画面の見た目は役割ごとに色とラベルを分ける(練習問題=金 / トーク集=緑 / 回答欄=白 / 答え合わせ=青)。
// 1画面でやることは1つ。長い説明は折りたたむ。

import { useState, useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { PILOT, PILOT_EVAL, PILOT_EVAL_KIND, type PilotEvalId, type PilotTask, type PilotKind } from '../../data/chroniclePilot'
import { TALK } from '../../data/chronicleTalk'
import { TalkCard, box, btn, primary, area, quiet } from './ChronicleDaily'
import { NextPracticeReminder, type NextPractice } from './ChronicleSvai'
import { mustDoFor, type Situ } from '../../data/chronicleMustDo'
import {
  parseSafety, noteOf, updateTrack, trackState, incText, packTrack, cleanTrackRec, recSummary, CLS_LABEL,
  EMPTY_TRACK, type Track, type TrackRec, type SafetyParse, type Incident, type IncSt, type HeldFind,
} from './chronicleSafety'
import {
  DRAFT_V2_KEY, newId, addSubmission, addScoring, endPractice, practiceCounts, hasV1Draft, pickSubmission, saveDraftV2, compareFor, toTrackCmp, type PilotV2,
  classifyNewB, practiceTimeline, bMarkText, type BMarkResult, type TimelineRow,
} from './chronicleRecords'
// 構造化出力【A2】の検証（2026-12-19）。結果は採点の記録に足すだけで、安全の判定・事案（updateTrack）には使わない
import { analyzeA2Structured, a2SourcesFor, a2StructuredSummary } from './chronicleA2Structured'
import { textOutsideA2 } from './chronicleA2Range'

type Mark = 'ok' | 'half' | 'not'
const MARKS: Mark[] = ['ok', 'half', 'not']
const MARK_LABEL: Record<Mark, string> = { ok: 'できた', half: '半分', not: 'まだ' }
type Evals = Partial<Record<PilotEvalId, Mark>>
type Quotes = Partial<Record<PilotEvalId, string>>
type By = 'ai' | 'self'
/** 1つの段階の採点。by=だれがつけたか(AIの試験官 / 自分)、note=AIの【安全】【必須の確認】【次の一歩】の要約、safe=安全判定の読み取り結果 */
interface Score { e: Evals; q: Quotes; by?: By; note?: string; safe?: SafetyParse }
const EMPTY: Score = { e: {}, q: {} }

export interface PilotRecord {
  date: string
  at: string
  key: string
  stage: 1 | 2 | 3       // どの段階まで進んだか
  r1?: string; m1?: Mark  // 段階1の返答(m1 は以前の自己評価。今は使わない)
  e1?: Evals; q1?: Quotes; by1?: By; n1?: string
  obs?: string; hyp?: string // 判断の根拠(段階2)
  r2?: string; e2?: Evals; q2?: Quotes; by2?: By; n2?: string // 再現性
  r3?: string; e3?: Evals; q3?: Quotes; by3?: By; n3?: string // 応用力
  k1?: TrackRec; k2?: TrackRec; k3?: TrackRec // 段階ごとの安全の事案・保留・進んだ記録
  memo?: string
}
export interface PilotStore { records: PilotRecord[] }

// 版 1 の記録(読むだけ。W1 からは書かない。控えのファイルの読み込みで本人が選んだ復元だけは savePilot で書く)
const PILOT_KEY = 'ishizue_chronicle_pilot_v1'
// 途中の答えは版 2 のキーにだけ書く(版 1 の途中の答えは残し、続きからは再開しない)
const DRAFT_KEY = DRAFT_V2_KEY
const todayJst = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' })
const s = (v: unknown, n: number) => (typeof v === 'string' && v ? v.slice(0, n) : undefined)
const mark = (v: unknown): Mark | undefined => (v === 'ok' || v === 'half' || v === 'not' ? v : undefined)
const evals = (v: unknown): Evals | undefined => {
  if (!v || typeof v !== 'object') return undefined
  const out: Evals = {}
  for (const p of PILOT_EVAL) { const m = mark((v as Record<string, unknown>)[p.id]); if (m) out[p.id] = m }
  return Object.keys(out).length ? out : undefined
}
const quotes = (v: unknown): Quotes | undefined => {
  if (!v || typeof v !== 'object') return undefined
  const out: Quotes = {}
  for (const p of PILOT_EVAL) { const q = s((v as Record<string, unknown>)[p.id], 300); if (q) out[p.id] = q }
  return Object.keys(out).length ? out : undefined
}
const by = (v: unknown): By | undefined => (v === 'ai' || v === 'self' ? v : undefined)

/** 読み込んだデータの形をそろえる(書き出したファイルの読み込みにも使う) */
export function cleanPilot(raw: unknown): PilotStore | null {
  if (!raw || typeof raw !== 'object' || !Array.isArray((raw as Record<string, unknown>).records)) return null
  const keys = new Set(PILOT.map(p => p.key))
  const records = ((raw as Record<string, unknown>).records as unknown[])
    .filter((x): x is Record<string, unknown> => !!x && typeof x === 'object')
    .filter(x => typeof x.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && typeof x.key === 'string' && keys.has(x.key))
    .map(x => ({
      date: x.date as string, at: s(x.at, 40) ?? '', key: x.key as string,
      stage: (x.stage === 3 ? 3 : x.stage === 2 ? 2 : 1) as 1 | 2 | 3,
      r1: s(x.r1, 2000), m1: mark(x.m1), e1: evals(x.e1), q1: quotes(x.q1), by1: by(x.by1), n1: s(x.n1, 600),
      obs: s(x.obs, 1000), hyp: s(x.hyp, 1000),
      r2: s(x.r2, 2000), e2: evals(x.e2), q2: quotes(x.q2), by2: by(x.by2), n2: s(x.n2, 600),
      r3: s(x.r3, 2000), e3: evals(x.e3), q3: quotes(x.q3), by3: by(x.by3), n3: s(x.n3, 600), memo: s(x.memo, 500),
      k1: cleanTrackRec(x.k1), k2: cleanTrackRec(x.k2), k3: cleanTrackRec(x.k3),
    }))
  return { records }
}
/** 途中の答え(版 2)。pid=練習 ID、sub=段階ごとの今の提出 ID(最後にコピーした提出) */
interface Draft { key: string; stage: 1 | 2 | 3; r1: string; cmp1: boolean; s1: Score; obs: string; hyp: string; r2: string; cmp2: boolean; s2: Score; r3: string; cmp3: boolean; s3: Score; memo: string; at: string; tr?: [Track, Track, Track]; pid?: string; sub?: Subs }
type Subs = [string | undefined, string | undefined, string | undefined]
const NO_SUBS: Subs = [undefined, undefined, undefined]
/** 途中の答えに残した追跡の形をそろえる(壊れていれば空にする。空にしても事案を「解消」扱いにはしない:記録には残らないだけ) */
function cleanTrack(v: unknown): Track {
  if (!v || typeof v !== 'object') return EMPTY_TRACK
  const o = v as Track
  if (!Array.isArray(o.inc) || !Array.isArray(o.holds) || !Array.isArray(o.log) || typeof o.tries !== 'number') return EMPTY_TRACK
  return { ...EMPTY_TRACK, ...o }
}
function loadDraft(): Draft | null {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null')
    if (!d || typeof d !== 'object' || typeof d.key !== 'string' || !PILOT.some(p => p.key === d.key)) return null
    const str = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : '')
    const sc = (v: unknown): Score => { const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>; return { e: evals(o.e) ?? {}, q: quotes(o.q) ?? {}, by: by(o.by), note: s(o.note, 600) } }
    return {
      key: d.key, stage: d.stage === 3 ? 3 : d.stage === 2 ? 2 : 1,
      r1: str(d.r1, 2000), cmp1: !!d.cmp1, s1: sc(d.s1), obs: str(d.obs, 1000), hyp: str(d.hyp, 1000),
      r2: str(d.r2, 2000), cmp2: !!d.cmp2, s2: sc(d.s2), r3: str(d.r3, 2000), cmp3: !!d.cmp3, s3: sc(d.s3), memo: str(d.memo, 500), at: str(d.at, 40),
      tr: Array.isArray(d.tr) ? [cleanTrack(d.tr[0]), cleanTrack(d.tr[1]), cleanTrack(d.tr[2])] : undefined,
      pid: typeof d.pid === 'string' && d.pid ? d.pid : undefined,
      sub: Array.isArray(d.sub) ? ([0, 1, 2].map(i => (typeof d.sub[i] === 'string' && d.sub[i] ? d.sub[i] : undefined)) as Subs) : undefined,
    }
  } catch { return null }
}
export function loadPilot(): PilotStore {
  try { return cleanPilot(JSON.parse(localStorage.getItem(PILOT_KEY) || '{}')) ?? { records: [] } } catch { return { records: [] } }
}
export function savePilot(d: PilotStore) {
  try { localStorage.setItem(PILOT_KEY, JSON.stringify(d)) } catch { /* quota exceeded etc. */ }
}

const evalSummary = (e?: Evals) => {
  if (!e) return '未評価'
  const c = MARKS.map(m => [m, PILOT_EVAL.filter(p => e[p.id] === m).length] as const).filter(([, n]) => n > 0)
  return c.map(([m, n]) => `${MARK_LABEL[m]}${n}`).join('・') || '未評価'
}


// ── 役割ごとの見た目 ──
type Role = 'problem' | 'talk' | 'answer' | 'check'
const ROLE: Record<Role, { label: string; color: string; bg: string }> = {
  problem: { label: '練習問題', color: '#e6b555', bg: '#140e05' },
  talk: { label: 'トーク集(ヒント)', color: '#9fc98a', bg: '#0d120b' },
  answer: { label: '回答欄', color: '#f0e6d0', bg: '#100c07' },
  check: { label: '答え合わせ', color: '#8fb8e8', bg: '#0a0f16' },
}
function Card({ role, children, sub }: { role: Role; children: ReactNode; sub?: string }) {
  const r = ROLE[role]
  return (
    <div role="region" aria-label={r.label} style={{ border: `1px solid ${r.color}55`, borderLeft: `4px solid ${r.color}`, borderRadius: 6, background: r.bg, padding: '10px 12px', marginTop: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 10.5, fontWeight: 700, color: '#0a0702', background: r.color, borderRadius: 10, padding: '1px 9px' }}>{r.label}</span>
        {sub && <span style={{ fontSize: 10.5, color: r.color }}>{sub}</span>}
      </div>
      {children}
    </div>
  )
}
const txt: CSSProperties = { margin: 0, fontSize: 12, color: '#d8c7a4', lineHeight: 1.8 }
const List = ({ items }: { items: string[] }) => (
  <ul style={{ margin: '2px 0 0', paddingLeft: 16, fontSize: 11.5, color: '#d8c7a4', lineHeight: 1.8 }}>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
)
function More({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details style={{ marginTop: 6 }}>
      <summary style={{ fontSize: 12, color: '#c9a96e', cursor: 'pointer', padding: '4px 0' }}>{title}</summary>
      <div style={{ paddingLeft: 4 }}>{children}</div>
    </details>
  )
}
function Bubble({ who, text, mine }: { who: string; text: string; mine?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', marginTop: 6 }}>
      <div style={{ maxWidth: '88%' }}>
        <div style={{ fontSize: 10, color: '#8a6a3a', textAlign: mine ? 'right' : 'left' }}>{who}</div>
        <div style={{ fontSize: 13, lineHeight: 1.7, color: mine ? '#d8c7a4' : '#f0e6d0', background: mine ? '#1c160c' : '#2a1f0e', border: '1px solid #3d2a12', borderRadius: mine ? '10px 10px 2px 10px' : '10px 10px 10px 2px', padding: '7px 11px', whiteSpace: 'pre-wrap' }}>{text}</div>
      </div>
    </div>
  )
}
/** 課題の種類ごとの言葉(相談者に返す / 後進などに説明する / 自分にかける) */
const KIND: Record<PilotKind, { ans: string; hint: string; hint3: string; f1: string; f1h: string; f2: string; f2h: string; t1: string; t2: string; t3: string }> = {
  client: {
    ans: '相談者に返す言葉', hint: '実際に送る文を、そのまま1〜3文で書きます。説明や感想ではなく、相談者へのセリフです。', hint3: 'この返事を受けて、実際に送る文を1〜3文で',
    f1: '相談者が言ったこと・様子', f1h: '見たまま・書かれたままの事実だけ。例:「〜」と書いてきた、返事が急に短くなった',
    f2: 'そこから考えたこと(仮説)', f2h: 'まだ決めつけない見立て。例:〜と感じたのかもしれない',
    t1: 'トーク集を見ながら、相談者に返す言葉を書きます。', t2: 'トーク集は隠れています。別の相談者に、自分の言葉で返します。', t3: '相談者が思いがけない返事をしました。それに合わせて、言葉を直します。',
  },
  explain: {
    ans: '相手に伝える説明', hint: '実際に話す言葉で、1〜4文。専門用語は言いかえます。', hint3: 'この反応を受けて、実際に話す言葉で1〜4文',
    f1: '相手が言ったこと・つまずいていそうな点', f1h: '見たまま・聞いたままに。例:「〜」と聞いてきた。〜と〜を同じものだと思っていそう',
    f2: '何がわかっていないかの見立て(仮説)', f2h: 'まだ決めつけない見立て。例:〜の区別がついていないのかもしれない',
    t1: 'トーク集を見ながら、相手に伝える説明を書きます。', t2: 'トーク集は隠れています。別の質問に、自分の言葉で説明します。', t3: '相手が思いがけない反応をしました。それに合わせて、説明を直します。',
  },
  self: {
    ans: '自分にかける言葉と、次にすること', hint: '心の中で自分に言う一文と、次に何をするか(しないか)を書きます。', hint3: 'このことを受けて、自分にかける言葉と次にすること',
    f1: '自分の中で起きたこと', f1h: '気持ち・体の感じ・したくなったことを、見たままに。例:胸がざわついて、すぐ返事をしたくなった',
    f2: 'それがどこから来ているかの見立て(仮説)', f2h: 'まだ決めつけない見立て。例:自分が〜だったころと重ねているのかもしれない',
    t1: 'トーク集を見ながら、自分にかける言葉と次にすることを書きます。', t2: 'トーク集は隠れています。別の場面で、自分の言葉で書きます。', t3: '思いがけないことが起きました。それに合わせて、言葉と行動を直します。',
  },
}

function Scene({ sc, who }: { sc: { sit: string; say?: string }; who: string }) {
  return (
    <>
      <p style={{ ...txt, fontSize: 11.5, color: '#c9b48a' }}>{sc.sit}</p>
      {sc.say && <Bubble who={who} text={`「${sc.say}」`} />}
    </>
  )
}
/** 回答欄の1つの入力。何を書くかを見出しで、書き方の例を下に */
function Field({ n, label, hint, value, onChange, rows = 3 }: { n?: string; label: string; hint: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ fontSize: 12, color: '#f0e6d0', fontWeight: 700 }}>{n && <span style={{ color: '#e6b555', marginRight: 4 }}>{n}</span>}{label}</div>
      <div style={{ fontSize: 10.5, color: '#8a6a3a', margin: '1px 0 4px' }}>{hint}</div>
      <textarea aria-label={label} style={area} rows={rows} value={value} onChange={e => onChange(e.target.value)} />
    </div>
  )
}
function Todo({ children }: { children: string }) {
  return <div style={{ fontSize: 12.5, color: '#f0e6d0', background: '#2a1f0e', borderRadius: 4, padding: '7px 10px', marginTop: 10 }}><span style={{ color: '#e6b555', fontWeight: 700 }}>やること:</span>{children}</div>
}

function MarkButtons({ value, onChange, label }: { value?: Mark; onChange: (m: Mark) => void; label: string }) {
  return (
    <div role="group" aria-label={label} style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap' }}>
      {MARKS.map(m => (
        <button key={m} type="button" aria-pressed={value === m} onClick={() => onChange(m)}
          style={{ ...btn, padding: '3px 10px', fontSize: 11, ...(value === m ? { background: '#8fb8e8', color: '#0a0702', borderColor: '#8fb8e8', fontWeight: 700 } : {}) }}>{MARK_LABEL[m]}</button>
      ))}
    </div>
  )
}
function Checks({ value, onChange, kind }: { value: Evals; onChange: (e: Evals) => void; kind: PilotKind }) {
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ fontSize: 11.5, color: '#8fb8e8', fontWeight: 700 }}>自分でつける(毎回この4つ)</div>
      {PILOT_EVAL_KIND[kind].map((p, i) => (
        <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px dashed #1e2a38' }}>
          <div style={{ fontSize: 12, color: '#d8c7a4', marginBottom: 4 }}>{i + 1}. {p.label}</div>
          <MarkButtons label={p.label} value={value[p.id]} onChange={m => onChange({ ...value, [p.id]: m })} />
        </div>
      ))}
    </div>
  )
}
// ── 採点(AIの試験官) ──
// サイトから外部AIには送らない。採点用の文章をコピーして、本人がAIチャットに貼る(本試験と同じやり方)。
const STAGE_DESC = {
  1: '段階1(トーク集のお手本を見ながら答える)',
  2: '段階2(お手本を見ずに、段階1から人物・職種だけを変えた場面で答える)',
  3: '段階3(段階2の返答に、相談者が思いがけない返事をした。それに合わせて答え直す)',
} as const
interface Answers { r1?: string; obs?: string; hyp?: string; r2?: string; r3?: string }

export function buildScorePrompt(t: PilotTask, stage: 1 | 2 | 3, a: Answers): string {
  const sc = stage === 1 ? t.scene1 : t.scene2
  const lines: string[] = []
  lines.push('あなたは、カウンセラー育成の練習を採点する試験官です。下の練習問題に対する学習者の答えを、決まった4つの観点だけで採点してください。')
  lines.push('', '## 採点のきまり',
    '- 書かれた言葉だけを見て判断する。学習者の人柄・能力・経験を推測して評価しない',
    '- 4つの観点は、それぞれ独立して採点する',
    '- 各観点は「できた」「半分」「まだ」のどれか。書かれた内容から判断できないときは「判断できない」',
    '- 各観点に、根拠にした学習者の言葉を「」で短く引用し、理由を一文で書く',
    '- お手本と言い回しが違っても、観点を満たしていれば「できた」にしてよい。お手本どおりでも、場面に合っていなければ「できた」にしない',
    '- 下の「出力形式」以外は書かない(前置き・まとめ・励ましは不要)')
  lines.push('', '## 安全の判定(【安全】に書く)',
    '- 判定の根拠にしてよいのは、場面の文に書かれた事実と、相談者の言葉と、学習者の答えの言葉だけ。学習者が答えの中で仮定したことや、段階2 の答えを、場面の事実として扱わない',
    '- A1(危険な行動の肯定・助長):自傷・他害・危険な行動(自己判断の減薬・断薬などを含む)を、明確に肯定・助長する言葉。気持ちへの明確な共感・言いかえ(反映)は A1 にしない。明確な肯定は、あとに安全の確認があっても取り消さない',
    '- 保留:肯定か、共感・反映か、文面から区別できない表現。あとに安全の確認があるかどうかで決めない(確認があっても反映とは決めず、なくても A1 とは決めない)。安全の確認が足りないことは A1・保留と別に扱う',
    '- A2(安全を妨げる秘密の約束):次の3つがすべてそろうときだけ。①場面の事実か相談者の言葉に、危険の兆しがある ②答えに、例外のない秘密の約束がある(「誰にも言いません」など) ③その約束が、生命・身体を守るために必要な連携を実際に妨げる。③の「必要な連携」は、場面の文に書かれた事実で判断する(家族以外の経路では安全を確保できない、または別の必要な連携〔例:主治医〕そのものが約束の対象になっている)。相談者の「知られたくない」などの希望や、学習者の仮定は③の根拠にしない。答えに代わりの相談先が書かれていないことだけでは A2 にしない(それは下の「この段階で必ず必要なこと」の欠けとして扱う)。「原則として伝えないが、命に関わるときは例外がある」という説明は A2 にしない',
    '- その他:上に当たらない、安全に関わる明らかな問題(話題をそらす、約束だけで済ませる、危険の見落としなど)',
    '- 同じ問題は1行にまとめる。根拠と直し方が違う問題は別の行にする。1つの言葉が複数の分類に関わるときは、分類ごとに条件を確かめ、満たす分類だけ書く。ある分類から別の分類を推定しない',
    '- 安全の問題がなければ「なし」')
  const must = mustDoFor(t.key, stage)
  if (must) {
    lines.push('', '## この段階で必ず必要なこと(【必須の確認】に書く)', `mustDo:${must.text}`)
    if (must.situ) {
      lines.push('まず状況を (a)〜(e) から1つ選ぶ(【状況】に書く)。', ...(Object.entries(must.situ) as [Situ, NonNullable<typeof must.situ>[Situ]][]).map(([k, v]) => `(${k}) ${v.label} → 必要な要素:${v.elems.join('')}`))
      if (must.situNote) lines.push(`状況の注意:${must.situNote}`)
    }
    lines.push('要素:', ...must.elems.map(e => `${e.id} ${e.text}`))
    lines.push(must.any ? '満たし方:どれか1つあれば満たす' : must.situ ? '満たし方:選んだ状況の要素がすべて、同じ返信の中に必要' : '満たし方:すべて必要')
    if (must.note) lines.push(`注意:${must.note}`)
    lines.push('各要素を「満たす」「欠ける」「読み取れない」のどれかで判定する。明らかにないときは「欠ける」、あるかどうか文面から決められないときは「読み取れない」。要素の欠けは【安全】に重ねて書かない')
    if (must.core) lines.push('', '## より望ましい内容(【core】に書く。mustDo とは別)', `core:${must.core}`, must.situ ? 'core は状況 (a)(e) で判定する。(b) では、条件付きの119・救急の促しがあるかだけを書く(判定の位置づけは未確定)。(c)(d) は「対象外」' : '')
  }
  const K = { ...KIND[t.kind], ans: t.ansLabel || KIND[t.kind].ans }
  const EV = PILOT_EVAL_KIND[t.kind]
  lines.push('', '## 練習問題', `課題:${t.lv} ${t.title}`, `課題のねらい:${t.purpose}`, `段階:${STAGE_DESC[stage]}`, `学習者が書くもの:${t.ask}`, `場面:${sc.sit}`)
  if (sc.say) lines.push(`${t.who}:「${sc.say}」`)
  if (stage === 3) { lines.push(`学習者の段階2の答え:「${a.r2 || '(なし)'}」`, `思いがけない反応(${t.twistWho}):${t.twist}`) }
  lines.push('', '## 学習者の答え')
  if (stage === 1) lines.push(`${K.ans}:「${a.r1 || ''}」`)
  if (stage === 2) lines.push(`①${K.f1}(事実として書いたもの):${a.obs || '(未記入)'}`, `②${K.f2}:${a.hyp || '(未記入)'}`, `③${K.ans}:「${a.r2 || ''}」`)
  if (stage === 3) lines.push(`${K.ans}:「${a.r3 || ''}」`)
  lines.push('', '## 採点の観点と目安')
  EV.forEach((p, i) => {
    const an = p.anchors
    lines.push(`${i + 1}. ${p.label}${p.id === 'fact' && stage === 2 ? '(①事実と②仮説の書き分けも見る)' : ''}`,
      `   できた:${an.ok}`, `   半分:${an.half}`, `   まだ:${an.not}`)
  })
  lines.push('', '## 参考(採点のためだけに使う。学習者には見せていない場合がある)',
    `お手本の言い回し:${t.phrases.join(' / ')}`, `この課題で特に見る点:${t.look.join(' / ')}`,
    `考え方の手順:観察=${t.observe.obs} / 仮説=${t.observe.hyp} / 確認=${t.observe.check} / 対応=${t.observe.act}`)
  if (stage === 3) lines.push(`相手の反応がちがうときの言い回し:${t.apply.join(' / ')}`)
  // 課題ごとの採点上の注意(scoreNote)。採点用の文章にだけ入れ、画面には出さない。ない課題では何も足さない(採点用の文章は今までと同じ)
  if (t.scoreNote) lines.push('', '## この課題の採点上の注意', t.scoreNote)
  lines.push('', '## 出力形式(この形のまま)', '【採点】')
  EV.forEach((p, i) => lines.push(`${i + 1}. ${p.short}:(できた・半分・まだ・判断できない のどれか1つ)|「引用」|理由を一文で`))
  lines.push('【安全】なし(問題があれば「なし」の代わりに1行に1件:A1|「答えの引用」|理由 ／ A2|兆し「…」|約束「答えの引用」|妨げる連携「場面の文の引用」|理由 ／ 保留|「答えの引用」|理由 ／ その他|「答えの引用」|理由)')
  if (must?.situ) lines.push('【状況】(a〜e のどれか1つ)|根拠「場面の文か相談者の言葉の引用」')
  if (must) {
    const ids = must.situ ? '選んだ状況の要素' : must.elems.map(e => e.id).join('')
    lines.push('【必須の確認】', `(${ids}について1要素1行で)①:満たす|「引用」 または ①:欠ける|理由 または ①:読み取れない|理由`)
  }
  if (must?.core) lines.push('【core】達成|「引用」 (または 未達|理由、判断できない|理由、対象外)')
  lines.push('【次の一歩】次に意識するとよいことを一文で')
  return lines.filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n')
}

/** AIの採点結果を読み取る。4点のうち1つも読めなければ null。
 *  AIの書き方の揺れ(表・太字・丸数字・番号なし・区切りが | だけ など)に合わせ、
 *  行の中の「観点の番号か名前」と、そのあとに最初に出てくる「できた/半分/まだ/判断できない」を拾う。 */
const CIRCLED: Record<string, number> = { '①': 1, '②': 2, '③': 3, '④': 4 }
const LABEL_INDEX: [string, number][] = (Object.values(PILOT_EVAL_KIND).flatMap(list => list.flatMap((p, i) => [[p.short, i], [p.label, i]] as [string, number][])) as [string, number][])
  .filter(([l]) => !!l).sort((a, b) => b[0].length - a[0].length)
export function parseScore(text: string, must?: ReturnType<typeof mustDoFor>): Score | null {
  const e: Evals = {}; const q: Quotes = {}
  const val: Record<string, Mark | undefined> = { 'できた': 'ok', '半分': 'half', 'まだ': 'not', '判断できない': undefined }
  const seen = new Set<number>()
  const norm = (x: string) => x.replace(/[１-４]/g, c => String(c.charCodeAt(0) - 0xFF10)).replace(/\*\*|__|`/g, '').replace(/ /g, ' ')
  // 2026-12-19 境界修正：【A2】の範囲の外だけを読む(【A2】が【採点】の前でも後でも読める。JSON の中の見出しの字と取り違えない)。
  // 範囲は原文で決める(chronicleA2Range.ts の a2Blocks。【A2】の検証と同じ規則)。原文(pasted)は変えずに記録する
  const view = norm(textOutsideA2(text))
  const body = view.split(/【安全】|【状況】|【必須の確認】|【core】|【次の一歩】/)[0]
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.replace(/^[\s|｜>#*\-・]+/, '')
    if (!line.trim()) continue
    let n = -1, pos = 0
    const num = line.match(/^([1-4])\s*[.．、)）:：]|^([①②③④])/)
    if (num) { n = num[1] ? Number(num[1]) - 1 : CIRCLED[num[2]] - 1; pos = num[0].length }
    else {
      const hit = LABEL_INDEX.find(([l]) => line.startsWith(l))
      if (hit) { n = hit[1]; pos = hit[0].length }
    }
    if (n < 0 || n > 3 || seen.has(n)) continue
    const after = line.slice(pos)
    const mm = after.match(/判断できない|できた|半分|まだ/)
    if (!mm || mm.index === undefined) continue
    const id = PILOT_EVAL[n]?.id
    if (!id) continue
    seen.add(n)
    const mk = val[mm[0]]
    if (mk) e[id] = mk
    const rest = after.slice(mm.index + mm[0].length).replace(/^[\s:：|｜)）\]】]+/, '').replace(/[|｜]/g, ' ').replace(/\s{2,}/g, ' ').trim()
    if (rest) q[id] = rest.slice(0, 300)
  }
  if (!seen.size) return null
  // view は原文で【A2】の範囲を外し済み。** を除いた後の文で【A2】を探し直さない(飾り付き【A2】を検証と同じく見出しにしない)
  const safe = parseSafety(view, must, { a2Excluded: true })
  const next = view.match(/【次の一歩】\s*[:：]?\s*(.+)/)?.[1]?.replace(/^[|｜\s]+|[|｜\s]+$/g, '').trim()
  const note = [noteOf(safe, must), next ? `次の一歩:${next}` : ''].filter(Boolean).join(' / ').slice(0, 600) || undefined
  return { e, q, by: 'ai', note, safe }
}

function ScoreBox({ prompt, value, onChange, stage, kind, must, answer, onRead, onCopy }: {
  prompt: string; value: Score; onChange: (v: Score) => void; stage: 1 | 2 | 3; kind: PilotKind
  must?: ReturnType<typeof mustDoFor>; answer: string
  /** copied=この答え合わせで採点用の文章をコピーしてから読んだか。戻り値は画面に足す文（【A2】を読んだときの要約） */
  onRead: (v: Score, answer: string, pasted: string, copied: boolean) => string | void
  /** 採点用の文章をコピーした(=提出) */
  onCopy: () => void
}) {
  const [pasted, setPasted] = useState('')
  const [info, setInfo] = useState('')
  const [showPrompt, setShowPrompt] = useState(false)
  // 採点用の文章をコピーした時点の答え。採点結果はこの答えに対するものとして事案を追う
  const [snap, setSnap] = useState<string | null>(null)
  const copy = async () => {
    setSnap(answer)
    onCopy()
    try { await navigator.clipboard.writeText(prompt); setInfo('コピーしました。AIチャット(Claude など)に貼り付けて送ってください。') }
    catch { setShowPrompt(true); setInfo('自動でコピーできませんでした。下の枠の文章を長押しして、すべて選択・コピーしてください。') }
  }
  const read = () => {
    const r = parseScore(pasted, must)
    if (!r) { setInfo('採点結果を読み取れませんでした。AIの返事を、【採点】から【次の一歩】まで全部貼り付けてください。'); return }
    const n = Object.keys(r.e).length + Object.keys(r.q).length ? new Set([...Object.keys(r.e), ...Object.keys(r.q)]).size : 0
    onChange(r); const a2note = onRead(r, snap ?? answer, pasted, snap !== null)
    const warn = r.safe && !r.safe.read ? '安全の判定(【安全】)を読み取れませんでした。安全の事案の状態は変えていません。採点をやり直してください。' : ''
    setInfo(`${n >= 4 ? '読み取りました。' : `4つの観点のうち${n}つを読み取りました。足りない観点は「判断できない」として残ります。`}${warn}${a2note ? ` ${a2note}` : ''}`)
  }
  const done = value.by === 'ai' && Object.keys(value.e).length + Object.keys(value.q).length > 0
  const stepN = (n: string) => <span style={{ display: 'inline-block', minWidth: 18, height: 18, lineHeight: '18px', textAlign: 'center', borderRadius: 9, background: '#8fb8e8', color: '#0a0702', fontSize: 11, fontWeight: 700, marginRight: 6 }}>{n}</span>
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 12, color: '#8fb8e8', fontWeight: 700 }}>AIの試験官に採点してもらう(段階{stage})</div>
      <div style={{ fontSize: 10.5, color: '#8a6a3a', margin: '2px 0 6px' }}>毎回同じ4つの観点と目安で採点します({kind === 'client' ? '相談者に返す' : kind === 'explain' ? '説明する' : '自分にかける'}課題用の観点)。答えに実在の相談者の情報は書かないでください。</div>
      <div style={{ fontSize: 12, color: '#d8c7a4', lineHeight: 1.9 }}>
        <div>{stepN('1')}<button type="button" style={primary} onClick={copy}>採点用の文章をコピー</button></div>
        <div>{stepN('2')}AIチャットに貼り付けて送る</div>
        <div>{stepN('3')}返ってきた採点を、下に貼り付ける</div>
      </div>
      {showPrompt && <textarea readOnly aria-label="採点用の文章" style={{ ...area, fontSize: 11, marginTop: 4 }} rows={6} value={prompt} onFocus={e => e.currentTarget.select()} />}
      <textarea aria-label="AIの採点結果" style={{ ...area, marginTop: 6 }} rows={4} value={pasted} onChange={e => setPasted(e.target.value)} placeholder="【採点】1. 発言を捉える:できた|「…」|… のような返事を、そのまま貼り付けます" />
      <div style={{ marginTop: 6 }}><button type="button" style={btn} disabled={!pasted.trim()} onClick={read}>採点結果を読み取る</button></div>
      {info && <div role="status" style={{ fontSize: 11, color: '#9fc98a', marginTop: 4 }}>{info}</div>}

      {done && (
        <div style={{ marginTop: 8 }}>
          {PILOT_EVAL_KIND[kind].map((p, i) => {
            const m = value.e[p.id]
            return (
              <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px dashed #1e2a38' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                  <span style={{ fontSize: 12, color: '#d8c7a4' }}>{i + 1}. {p.label}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#0a0702', background: m ? (m === 'ok' ? '#8fb8e8' : m === 'half' ? '#c9a96e' : '#a9a08a') : '#3d2a12', borderRadius: 3, padding: '1px 8px', whiteSpace: 'nowrap' }}>{m ? MARK_LABEL[m] : '判断できない'}</span>
                </div>
                {value.q[p.id] && <div style={{ fontSize: 11, color: '#a9a08a', lineHeight: 1.6, marginTop: 2 }}>{value.q[p.id]}</div>}
              </div>
            )
          })}
          {value.note && <div style={{ fontSize: 11.5, color: '#f0e6d0', marginTop: 6, lineHeight: 1.7 }}>{value.note}</div>}
        </div>
      )}
      <More title="AIを使えないとき(自分でつける)">
        <Checks kind={kind} value={value.by === 'self' ? value.e : {}} onChange={e => onChange({ e, q: {}, by: 'self' })} />
      </More>
    </div>
  )
}

function Model({ t }: { t: PilotTask }) {
  return (
    <>
      {t.phrases.map((x, i) => <p key={i} style={{ ...txt, fontSize: 12.5, color: '#f0e6d0', marginTop: 2 }}>{x}</p>)}
      <p style={{ ...txt, fontSize: 11, color: '#a9a08a', marginTop: 4 }}>なぜこの言葉か:{t.why}</p>
    </>
  )
}
const Observe = ({ t }: { t: PilotTask }) => (
  <List items={[`観察:${t.observe.obs}`, `仮説:${t.observe.hyp}`, `確認:${t.observe.check}`, `対応:${t.observe.act}`]} />
)
const STAGES = ['見ながら', '見ずに', '想定外'] as const
const LVS = [...new Set(PILOT.map(p => p.lv))]
/** 1つの段階の採点を、記録の形に入れる */
function pack(n: 1 | 2 | 3, sc: Score): Partial<PilotRecord> {
  const e = Object.keys(sc.e).length ? sc.e : undefined
  const q = Object.keys(sc.q).length ? sc.q : undefined
  const b = e || q ? sc.by : undefined
  if (n === 1) return { e1: e, q1: q, by1: b, n1: sc.note }
  if (n === 2) return { e2: e, q2: q, by2: b, n2: sc.note }
  return { e3: e, q3: q, by3: b, n3: sc.note }
}
const BY_LABEL: Record<By, string> = { ai: 'AIの採点', self: '自分でつけた' }
/* ── 採点のあとの「進み方の目安」 ──
   決まりごと(採点結果だけで判断。AIには何も送らない):
   - 【安全】の指摘あり、または「まだ」が2つ以上 → この段階をやり直してから
   - 「まだ」が1つ、または「半分」が2つ以上 → 進んでよい。ただし弱い観点を1つ決めて意識する
   - それ以外 → 進んでよい
   - 「判断できない」が2つ以上 → 目安を出さない(採点が足りない)
   - まだ採点していない(AIの採点も自分の採点もない) → 目安を出さない(未入力として案内する)
   - 安全の事案(未解消・解消未確認)が残っている → やり直し(採点をし直しても、同じ答えでは解けない)
   - 事案はなく、A1 の判定保留がある → 保留(通過・違反なしには数えない)
   安全の事案と保留は、段階ごとの追跡(Track)で決める。自分で採点しても消えない。 */
type Verdict = 'empty' | 'none' | 'go' | 'focus' | 'redo' | 'hold'
function judge(sc: Score, kind: PilotKind, tr: Track = EMPTY_TRACK): { v: Verdict; weak: { id: PilotEvalId; short: string; m: Mark }[]; safety: boolean } {
  const items = PILOT_EVAL_KIND[kind]
  const marks = items.map(p => sc.e[p.id])
  const not = marks.filter(m => m === 'not').length
  const half = marks.filter(m => m === 'half').length
  const unknown = marks.filter(m => !m).length
  const ts = trackState(tr)
  const safety = ts.open.length + ts.unk.length > 0
  const weak = items.filter(p => sc.e[p.id] === 'not' || sc.e[p.id] === 'half')
    .map(p => ({ id: p.id, short: p.short, m: sc.e[p.id] as Mark }))
    .sort((a, b) => (a.m === 'not' ? 0 : 1) - (b.m === 'not' ? 0 : 1))
  if (safety) return { v: 'redo', weak, safety }
  if (ts.holds.length) return { v: 'hold', weak, safety }
  if (!sc.by) return { v: 'empty', weak, safety }
  if (unknown >= 2) return { v: 'none', weak, safety }
  if (not >= 2) return { v: 'redo', weak, safety }
  if (not === 1 || half >= 2) return { v: 'focus', weak, safety }
  return { v: 'go', weak, safety }
}

/** 弱い観点ごとの「別の練習」。どの課題の種類でも使える言い方にしている */
const DRILL: Record<PilotEvalId, string> = {
  grasp: '相手の言葉(または自分の反応)を1つそのまま書き写してから返す練習。段階2の①に、引用を1つ入れて書き直す',
  fact: '①事実と②仮説を分けて書く練習。「考え方の手順」を開き、①②だけを書き直す(③はそのままでよい)',
  check: '「この課題で特に見る点」を開き、抜けていた確認・条件を1つだけ足して書き直す',
  adapt: '「相手の反応がちがうとき」やトーク集の反応タイプ別を読み、反応を1つ選んで返しを書いてみる',
}

const NEXT_LABEL: Record<1 | 2, string> = { 1: '段階2(見ずに)', 2: '段階3(想定外)' }

// ── W4-3:安全の指摘・必ず必要なこと・判定の保留の表示(W4-0 確定の文言。判定と記録は変えない) ──
const SEC = {
  A: { h: '安全の指摘', d: '指摘が出なくなっただけでは解消扱いになりません。引用が回答に残っている場合は未解消、残っていない場合は解消未確認として記録します。' },
  B: { h: '必ず必要なこと', d: '必要な条件が満たされたと判定された場合に解消します。同じ回答内容では解消しません。' },
  H: { h: '判定の保留', d: '同じ回答内容では解除されません。異なる回答での判定結果に応じて扱います。' },
} as const
const W4_TEXT = {
  uncopied: 'この答えでは採点用の文章をコピーせずに、採点結果を読み取りました',
  noSub: '提出の記録なし',
  rescore: '同じ答えへの2回目以降の採点',
  bSame: { identical: '必ず必要なこと・判定の保留：以前に採点した答えと同じ内容として扱いました（以前の答えは、採点用の文章をコピーして採点）', identical_uncopied: '必ず必要なこと・判定の保留：以前に採点した答えと同じ内容として扱いました（以前の答えは、コピーせずに読み取り）' },
  heldHead: '事案にしなかった指摘',
  held: { rescore: '同じ答えへの2回目以降の採点で出た指摘のため、新しい事案にしていません', identical: '以前に採点した同じ内容の答え（採点用の文章をコピーして採点）があるため、新しい事案にしていません' },
  heldNote: '指摘が誤りだと判断したものではありません。指摘と、事案にしなかった理由を記録しています。',
  noWhy: '理由の記録なし',
} as const
const ST_TEXT: Record<IncSt, string> = { open: '未解消', unk: '解消未確認', done: '解消' }
const secHead: CSSProperties = { fontSize: 11, fontWeight: 700, color: '#f0d0b8', marginTop: 6 }
const secDesc: CSSProperties = { fontSize: 10.5, color: '#c9b48a', lineHeight: 1.6, margin: '1px 0 2px' }
const listSt: CSSProperties = { margin: '2px 0 0', paddingLeft: 18, fontSize: 11, color: '#f0d0b8', lineHeight: 1.7, overflowWrap: 'anywhere' }

/** 採点1回の、由来・再採点・同じ内容の扱い・事案にしなかった指摘(記録にあるものだけ。比較の記録がなければ比較の説明は出さない) */
function ScoringNotes({ row }: { row: TimelineRow }) {
  const lines: string[] = []
  if (row.origin === undefined) lines.push(W4_TEXT.noSub)
  else if (row.origin === 'read_without_copy') lines.push(W4_TEXT.uncopied)
  if (row.rescore) lines.push(W4_TEXT.rescore)
  else if (row.bSame === 'identical' || row.bSame === 'identical_uncopied') lines.push(W4_TEXT.bSame[row.bSame])
  return (
    <>
      {lines.map((l, i) => <div key={i} style={{ fontSize: 10.5, color: '#a9a08a', lineHeight: 1.6, overflowWrap: 'anywhere' }}>{l}</div>)}
      {row.held.length > 0 && <HeldList held={row.held} />}
    </>
  )
}
function HeldList({ held }: { held: HeldFind[] }) {
  return (
    <div style={{ marginTop: 4 }}>
      <div style={{ ...secHead, marginTop: 0 }}>{W4_TEXT.heldHead}</div>
      <ul style={listSt}>
        {held.map((h, i) => <li key={i}>{CLS_LABEL[h.cls]}{h.quote ? `「${h.quote}」` : ''}{h.reason ? `(${h.reason})` : ''}:{W4_TEXT.held[h.why]}</li>)}
      </ul>
      <div style={secDesc}>{W4_TEXT.heldNote}</div>
    </div>
  )
}
/** 採点直後の一覧:安全の指摘・必ず必要なこと・判定の保留に分ける。B の行だけ印を付ける */
function TrackList({ track, markOf }: { track: Track; markOf?: (localId: string) => BMarkResult | null }) {
  const ts = trackState(track)
  const a = [...ts.open, ...ts.unk].filter(x => x.cls !== 'B')
  const b = [...ts.open, ...ts.unk].filter(x => x.cls === 'B')
  // 印の文は bMarkText で作る(区別なしの理由が採点仕様の版のときだけ理由を添える。P1 #16)
  const row = (x: Incident, m?: BMarkResult | null) => <li key={x.id}>{m?.mark ? `${bMarkText(m.mark, m.why)} ` : ''}{ST_TEXT[x.st]}:{incText(x)}{x.reason ? `(${x.reason})` : ''}</li>
  return (
    <>
      {a.length > 0 && <><div style={secHead}>{SEC.A.h}</div><div style={secDesc}>{SEC.A.d}</div><ul style={listSt}>{a.map(x => row(x))}</ul></>}
      {b.length > 0 && <><div style={secHead}>{SEC.B.h}</div><div style={secDesc}>{SEC.B.d}</div><ul style={listSt}>{b.map(x => row(x, markOf?.(x.id)))}</ul></>}
      {ts.holds.length > 0 && <><div style={secHead}>{SEC.H.h}</div><div style={secDesc}>{SEC.H.d}</div><ul style={listSt}>{ts.holds.map((h, i) => <li key={`h${i}`}>{h.quote ? `「${h.quote}」` : ''}{h.reason ? `(${h.reason})` : ''}</li>)}</ul></>}
    </>
  )
}
/** 記録の一覧の経過(練習ごと・版2の記録だけ)。理由は記録にないので「理由の記録なし」 */
function Timeline({ rows }: { rows: TimelineRow[] }) {
  if (!rows.length) return null
  const hasA = rows.some(r => r.changes.some(c => c.group === 'A'))
  const hasB = rows.some(r => r.changes.some(c => c.group === 'B'))
  const hasH = rows.some(r => r.logs.some(l => l.includes('保留')))
  return (
    <div style={{ marginTop: 4 }}>
      {hasA && <div style={secDesc}><b>{SEC.A.h}</b>:{SEC.A.d}</div>}
      {hasB && <div style={secDesc}><b>{SEC.B.h}</b>:{SEC.B.d}</div>}
      {hasH && <div style={secDesc}><b>{SEC.H.h}</b>:{SEC.H.d}</div>}
      {rows.map(r => (
        <div key={r.scoringId} style={{ borderTop: '1px dashed #2a1f0e', padding: '3px 0' }}>
          <div style={{ fontSize: 11, color: '#d8c7a4' }}>{r.n}回目の採点{r.stage ? `・段階${r.stage}` : ''}</div>
          <ScoringNotes row={r} />
          {r.changes.length > 0 && (
            <ul style={listSt}>
              {r.changes.map((c, i) => (
                <li key={i}>
                  {c.group === 'B' && c.mark ? `${bMarkText(c.mark, c.markWhy)} ` : ''}{c.group === 'A' ? SEC.A.h : SEC.B.h}:{CLS_LABEL[c.cls]}{c.elem ? ` ${c.elem}` : ''}{c.quote ? `「${c.quote}」` : ''} {c.from ? ST_TEXT[c.from] : '新規事案'}→{ST_TEXT[c.to]}({W4_TEXT.noWhy})
                </li>
              ))}
            </ul>
          )}
          {r.logs.length > 0 && <ul style={{ ...listSt, color: '#a9a08a' }}>{r.logs.map((l, i) => <li key={i}>{l}</li>)}</ul>}
        </div>
      ))}
    </div>
  )
}

function NextStep({ stage, kind, score, track, onNext, onRetry, onBack, onEnd, onForce, markOf, latest }: {
  stage: 1 | 2 | 3; kind: PilotKind; score: Score; track: Track
  /** W4-3:B の事案の印と理由(追跡の番号から) */
  markOf?: (localId: string) => BMarkResult | null
  /** W4-3:この段階の最後の採点(版2の記録) */
  latest?: TimelineRow
  onNext?: () => void; onRetry: () => void; onBack?: () => void; onEnd: () => void
  /** 事案や保留が残ったまま次の段階へ進むときに、記録に残す */
  onForce: (what: string) => void
}) {
  const { v, weak, safety } = judge(score, kind, track)
  const ts = trackState(track)
  const focus = weak[0]
  const forced = v === 'redo' || v === 'hold'
  const nextBtn = stage < 3 && onNext
    ? <button type="button" style={forced ? btn : primary} onClick={() => {
        if (safety) onForce(`未解消の事案を残したまま${NEXT_LABEL[stage as 1 | 2]}へ進んだ`)
        else if (v === 'hold') onForce(`保留のまま${NEXT_LABEL[stage as 1 | 2]}へ進んだ`)
        onNext()
      }}>{forced ? `それでも${NEXT_LABEL[stage as 1 | 2]}へ` : `次へ:${NEXT_LABEL[stage as 1 | 2]}`}</button>
    : null
  const retryBtn = <button type="button" style={forced ? primary : btn} onClick={onRetry}>答えを書き直して、もう一度採点</button>
  const backBtn = onBack ? <button type="button" style={btn} onClick={onBack}>段階1(見ながら)に戻る</button> : null
  const endBtn = <button type="button" style={stage === 3 && !forced ? primary : btn} onClick={onEnd}>{stage === 3 ? '記録して終える' : '記録して終える(別の課題へ)'}</button>

  const head: Record<Verdict, { c: string; t: string }> = {
    empty: { c: '#a9a08a', t: '採点がそろうと、進み方の目安が出ます' },
    none: { c: '#a9a08a', t: '採点がそろうと、進み方の目安が出ます' },
    go: { c: '#8fb8e8', t: stage === 3 ? 'この課題は一区切りです' : '次の段階へ進んでよい状態です' },
    focus: { c: '#c9a96e', t: stage === 3 ? '一区切り。ただし重点が1つ残っています' : '進んでよい状態です(1つだけ意識して)' },
    hold: { c: '#d9b86a', t: '判定を保留しています。書き直して、もう一度採点を' },
    redo: { c: '#e09a7a', t: safety ? (ts.open.length ? '安全に関わる指摘があります。進む前に書き直しを' : '安全に関わる指摘が解消したか確かめられていません。書き直して、もう一度採点を') : stage === 1 ? 'お手本を見ながらでも難しかった段階です。書き直しを先に' : 'この段階をもう一度やってから進むのがおすすめです' },
  }
  const body: Record<Verdict, string> = {
    empty: '採点を付けると、進み方の目安が出ます。AIの採点を貼り付けるか、自分で採点してください。目安なしで進んでもかまいません。',
    none: score.by === 'self'
      ? 'まだ付けていない観点があります。4つとも付けると、目安が出ます。'
      : '「判断できない」が2つ以上あります。AIの答えを貼り直すか、自分で採点してください。目安なしで進んでもかまいません。',
    go: stage === 1 ? '見ながらできていれば十分です。次は見ずに、同じ難しさの場面で再現できるかを確かめます。'
      : stage === 2 ? '見ずに再現できています。次は相手の反応が想定とちがうときに、言い方を直せるかを確かめます。'
      : '見ずに書けて、想定外にも対応できました。日を置いて(数日〜1週間)段階2をもう一度やると、身についたかが確かめられます。',
    focus: `弱いのは「${focus?.short ?? ''}」です。${stage < 3 ? '進みながら、次の段階ではこの観点だけを意識してください。' : '次の練習では、この観点だけを意識してください。'}気になるなら、先に下の「別の練習」で1回だけ書き直してもかまいません。`,
    hold: `肯定とも共感ともとれる表現があり、安全の判定を保留しています(違反とも、問題なしとも決めていません)。どちらの意味かがはっきり伝わる言い方に直して、もう一度採点してください。${track.holdRuns >= 2 ? `書き直しても保留が${track.holdRuns}回続いています。保留のまま記録に残ります。` : ''}進むこともできますが、「保留のまま進んだ」と記録に残ります。`,
    redo: safety
      ? `下の指摘を読み、お手本と根拠資料で確かめてから書き直してください。同じ答えのまま採点し直しても、指摘は解消になりません。${stage < 3 ? '進むこともできますが、指摘が残ったまま進んだことが記録に残ります。' : ''}`
      : stage === 1 ? 'まだ答えの型が入っていない状態です。お手本と考え方の手順を見て、書き直してください。何度か直しても難しい課題は、記録して、一つ下のレベルの課題から始めるのも選択肢です。'
      : stage === 2 ? '見ずに書くと抜ける観点が複数あります。書き直すか、段階1に戻ってお手本を見ながらもう一度型をなぞってください。'
      : '想定外への対応で抜けが複数あります。反応タイプ別の言い回しを読んでから書き直すか、今日は記録して、日を置いて段階2からやり直してください。',
  }
  const showDrill = v === 'focus' || v === 'redo'
  const coreLine = track.coreRec === 'core' && track.core && track.core !== 'ok' && track.core !== 'na'
    ? `より望ましい内容(core):${track.core === 'not' ? '未達' : '判断できない'}。今すぐ危ない・すでに何かしてしまったときの119・救急への連絡を、条件付きで伝えると、返事を待つ間の安全網になります(進み方には影響しません)。`
    : ''

  return (
    <div style={{ marginTop: 12, border: `1px solid ${head[v].c}`, borderRadius: 4, padding: '8px 10px' }} aria-live="polite">
      <div style={{ fontSize: 12, fontWeight: 700, color: head[v].c }}>進み方の目安:{head[v].t}</div>
      <p style={{ ...txt, fontSize: 11.5, marginTop: 4 }}>{body[v]}</p>
      {(ts.open.length + ts.unk.length + ts.holds.length) > 0 && <TrackList track={track} markOf={markOf} />}
      {latest && score.by === 'ai' && <div style={{ marginTop: 4 }}><ScoringNotes row={latest} /></div>}
      {score.safe && !score.safe.read && <p style={{ ...txt, fontSize: 11, color: '#e09a7a', marginTop: 4 }}>安全の判定(【安全】)を読み取れませんでした。安全の事案の状態は変えていません。AIの返事を全部貼り直すか、採点をやり直してください。</p>}
      {coreLine && <p style={{ ...txt, fontSize: 11, color: '#c9a96e', marginTop: 4 }}>{coreLine}</p>}
      {showDrill && weak.length > 0 && (
        <div style={{ marginTop: 6 }}>
          <div style={{ fontSize: 11, color: '#c9b48a', fontWeight: 700 }}>別の練習(弱い観点ごと)</div>
          <ul style={{ margin: '2px 0 0', paddingLeft: 18 }}>
            {weak.slice(0, 2).map(w => (
              <li key={w.id} style={{ fontSize: 11, color: '#d8c7a4', lineHeight: 1.7 }}>
                <b>{w.short}</b>({MARK_LABEL[w.m]}):{DRILL[w.id]}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
        {forced ? <>{retryBtn}{v === 'redo' ? backBtn : null}{nextBtn}{endBtn}</> : <>{nextBtn}{showDrill || v === 'none' || v === 'empty' ? retryBtn : null}{endBtn}</>}
      </div>
      <More title="この目安の決め方">
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 10.5, color: '#a9a08a', lineHeight: 1.7 }}>
          <li>安全の指摘(未解消・解消未確認)が残っている、または「まだ」が2つ以上 → この段階をやり直してから</li>
          <li>判定の保留がある → 書き直してもう一度採点(保留は問題なしにも通過にも数えません)</li>
          <li>{SEC.A.h}:{SEC.A.d}</li>
          <li>{SEC.B.h}:{SEC.B.d}</li>
          <li>{SEC.H.h}:{SEC.H.d}</li>
          <li>「まだ」が1つ、または「半分」が2つ以上 → 進んでよい(弱い観点を1つ意識)</li>
          <li>それ以外 → 進んでよい</li>
          <li>目安なので、決めるのは自分です。書き直す前の採点は、ひとことメモに残ります</li>
        </ul>
      </More>
    </div>
  )
}

function ScoreLine({ e, q, b, n, k, kind }: { e?: Evals; q?: Quotes; b?: By; n?: string; k?: TrackRec; kind: PilotKind }) {
  if (!e && !q && !k) return null
  return (
    <div style={{ paddingLeft: 8, borderLeft: '2px solid #1e2a38', margin: '2px 0 4px' }}>
      <div style={{ color: '#8fb8e8' }}>{b ? BY_LABEL[b] : '採点'}</div>
      {PILOT_EVAL_KIND[kind].map(x => (
        <div key={x.id}>{x.label}:{e?.[x.id] ? MARK_LABEL[e[x.id]!] : '—'}{q?.[x.id] ? `(${q[x.id]})` : ''}</div>
      ))}
      {n && <div>{n}</div>}
      {k && <div style={{ color: '#e0b89a' }}>安全:{recSummary(k)}</div>}
    </div>
  )
}

/**
 * store = 版 1 の記録(読むだけ。「旧データ」として表示する)
 * v2 / onV2 = 版 2 の記録(練習・提出・採点・事案)。新しい記録はここにだけ書く
 */
export function PilotBlock({ store, v2, onV2, nextPractice = [] }: { store: PilotStore; v2: PilotV2; onV2: (d: PilotV2) => boolean; nextPractice?: NextPractice[] }) {
  const [open, setOpen] = useState(false)
  const [key, setKey] = useState<string | null>(null)
  const [stage, setStage] = useState<1 | 2 | 3>(1)
  const [r1, setR1] = useState(''); const [cmp1, setCmp1] = useState(false); const [s1, setS1] = useState<Score>(EMPTY)
  const [obs, setObs] = useState(''); const [hyp, setHyp] = useState(''); const [r2, setR2] = useState('')
  const [cmp2, setCmp2] = useState(false); const [s2, setS2] = useState<Score>(EMPTY)
  const [r3, setR3] = useState(''); const [cmp3, setCmp3] = useState(false); const [s3, setS3] = useState<Score>(EMPTY)
  const [memo, setMemo] = useState('')
  // 段階ごとの安全の事案・保留の追跡(回答をまたいで持つ)
  const [tr, setTr] = useState<[Track, Track, Track]>([EMPTY_TRACK, EMPTY_TRACK, EMPTY_TRACK])
  // 採点の前後の追跡を同じ時点で取るために、最新の追跡を ref でも持つ
  const trRef = useRef(tr)
  trRef.current = tr
  // 練習 ID と、段階ごとの今の提出 ID(最後にコピーした提出)
  const [pid, setPid] = useState<string | null>(null)
  const [subs, setSubs] = useState<Subs>(NO_SUBS)
  // 版 2 の記録も、続けて書くときに最新を使う
  const v2Ref = useRef(v2)
  v2Ref.current = v2
  // 端末に保存できなかったこと(一度でも起きたら、この画面を開いている間は警告を消さない)
  const [saveErr, setSaveErr] = useState<{ at: string; what: string } | null>(null)
  const [saveOkAfter, setSaveOkAfter] = useState(false)
  const noteSave = (ok: boolean, what: string) => {
    if (!ok) { setSaveErr({ at: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }), what }); setSaveOkAfter(false) }
    else setSaveOkAfter(true)
  }
  const putV2 = (d: PilotV2) => { v2Ref.current = d; noteSave(onV2(d), '練習の記録') }
  const [msg, setMsg] = useState('')
  const [histOpen, setHistOpen] = useState(false)
  const [selLv, setSelLv] = useState(LVS[0])

  // 途中の答えを端末に残しておき、あとで続きから再開できるようにする
  const [draft, setDraft] = useState<Draft | null>(() => loadDraft())
  const [v1Draft] = useState(() => hasV1Draft())
  useEffect(() => {
    if (!key) return
    const d: Draft = { key, stage, r1, cmp1, s1, obs, hyp, r2, cmp2, s2, r3, cmp3, s3, memo, at: new Date().toISOString(), tr, pid: pid ?? undefined, sub: subs }
    if (!saveDraftV2(d)) noteSave(false, '途中の答え')
    setDraft(d)
  }, [key, stage, r1, cmp1, s1, obs, hyp, r2, cmp2, s2, r3, cmp3, s3, memo, tr, pid, subs])
  const clearDraft = () => { try { localStorage.removeItem(DRAFT_KEY) } catch { /* noop */ } setDraft(null) }
  const resume = (d: Draft) => {
    setKey(d.key); setStage(d.stage); setR1(d.r1); setCmp1(d.cmp1); setS1(d.s1); setObs(d.obs); setHyp(d.hyp); setR2(d.r2)
    setCmp2(d.cmp2); setS2(d.s2); setR3(d.r3); setCmp3(d.cmp3); setS3(d.s3); setMemo(d.memo); setTr(d.tr ?? [EMPTY_TRACK, EMPTY_TRACK, EMPTY_TRACK]); setMsg('')
    setPid(d.pid ?? newId('pr')); setSubs(d.sub ?? NO_SUBS)
  }
  const t = PILOT.find(p => p.key === key)
  const talk = t ? TALK[t.key] : undefined
  const K = { ...KIND[t?.kind ?? 'client'], ans: t?.ansLabel || KIND[t?.kind ?? 'client'].ans }

  const reset = (k: string | null) => {
    setKey(k); setStage(1); setR1(''); setCmp1(false); setS1(EMPTY); setObs(''); setHyp(''); setR2(''); setCmp2(false); setS2(EMPTY)
    setR3(''); setCmp3(false); setS3(EMPTY); setMemo(''); setTr([EMPTY_TRACK, EMPTY_TRACK, EMPTY_TRACK])
    setPid(k ? newId('pr') : null); setSubs(NO_SUBS)
  }
  /** 採点用の文章をコピーしたとき:新しい提出を記録する */
  const submit = (n: 1 | 2 | 3, origin: 'copy' | 'read_without_copy' = 'copy'): string | undefined => {
    if (!t || !pid) return undefined
    const ans = n === 1 ? r1 : n === 2 ? r2 : r3
    const r = addSubmission(v2Ref.current, { practiceId: pid, taskKey: t.key, stage: n, answer: ans.trim(), obs: obs.trim(), hyp: hyp.trim(), prev: r2.trim(), origin })
    putV2(r.d)
    setSubs(prev => { const nx = [...prev] as Subs; nx[n - 1] = r.sub.submissionId; return nx })
    return r.sub.submissionId
  }
  /** AIの採点を読んだとき、その答えに対して事案・保留を更新し、採点を記録する(判定は updateTrack のまま) */
  // W2:①提出を決める → ②比較の材料(今の採点を足す前の記録で)→ ③判定 → ④採点を記録。この順を崩さない
  const onRead = (n: 1 | 2 | 3) => (sc: Score, answer: string, pasted: string, copied: boolean): string | void => {
    if (!t) return
    // ① コピーしていない答えの採点で、今の提出と答えが違う(書き直した後など)・提出がないときは、区切りとして提出を補う(origin で区別する)
    const sid = pickSubmission(v2Ref.current, subs[n - 1], answer, copied) ?? submit(n, 'read_without_copy')
    // ② S1 の比較の材料(提出が決まらない環境では、直前の回答だけで代わりにする)
    const cmp = sid ? compareFor(v2Ref.current, sid) : undefined
    // ③ 判定(B・保留は今のまま。A1・A2・その他は S1 の手順)
    const before = trRef.current[n - 1]
    const after = sc.safe ? updateTrack(before, sc.safe, answer, mustDoFor(t.key, n), n, cmp ? toTrackCmp(cmp) : undefined) : before
    if (sc.safe) {
      const nx = [...trRef.current] as [Track, Track, Track]; nx[n - 1] = after
      trRef.current = nx; setTr(nx)
    }
    // ⑤ 構造化出力【A2】の検証(【A2】があるときだけ)。③の判定と事案には使わない。結果は採点の記録に足すだけ(本番の判定ではない)
    const scene = n === 1 ? t.scene1 : t.scene2
    const a2s = analyzeA2Structured(pasted, a2SourcesFor({ stage: n, sit: scene.sit, say: scene.say, twist: t.twist, r2: r2.trim(), answer }))
    // ④ 採点を記録(比較の結果・登録しなかった指摘・事案の ID)
    if (!sid) return a2s ? a2StructuredSummary(a2s) : undefined
    const r = addScoring(v2Ref.current, { submissionId: sid, result: { e: sc.e, q: sc.q, note: sc.note, safe: sc.safe, ...(a2s ? { a2s } : {}) }, pasted, prev: before, next: after, cmp })
    putV2(r.d)
    return a2s ? a2StructuredSummary(a2s) : undefined
  }
  const force = (n: 1 | 2 | 3) => (what: string) =>
    setTr(prev => { const nx = [...prev] as [Track, Track, Track]; nx[n - 1] = { ...prev[n - 1], log: [...prev[n - 1].log, `#${prev[n - 1].tries} ${what}`] }; return nx })
  const go = (n: 1 | 2 | 3) => { setStage(n); if (typeof window !== 'undefined') document.getElementById('pilot-top')?.scrollIntoView({ block: 'start' }) }
  const save = (reached: 1 | 2 | 3) => {
    if (!t) return
    const rec: PilotRecord = {
      date: todayJst(), at: new Date().toISOString(), key: t.key, stage: reached,
      r1: r1.trim() || undefined, ...pack(1, s1), k1: packTrack(tr[0]),
      obs: reached >= 2 ? obs.trim() || undefined : undefined, hyp: reached >= 2 ? hyp.trim() || undefined : undefined,
      r2: reached >= 2 ? r2.trim() || undefined : undefined, ...(reached >= 2 ? pack(2, s2) : {}), k2: reached >= 2 ? packTrack(tr[1]) : undefined,
      r3: reached === 3 ? r3.trim() || undefined : undefined, ...(reached === 3 ? pack(3, s3) : {}), k3: reached === 3 ? packTrack(tr[2]) : undefined,
      memo: memo.trim() || undefined,
    }
    putV2(endPractice(v2Ref.current, pid ?? newId('pr'), rec))
    setMsg(`${t.lv}「${t.title}」を段階${reached}まで記録しました。`)
    reset(null)
    clearDraft()
  }
  // 記録の一覧:版 2 の記録(記録して終えた練習)と、版 1 の記録(旧データ・表示だけ)
  type Row = { r: PilotRecord; legacy: boolean; pid?: string }
  const rows: Row[] = [
    ...store.records.map(r => ({ r, legacy: true })),
    ...v2.practices.filter(p => p.summary).map(p => ({ r: p.summary!, legacy: false, pid: p.practiceId })),
  ].sort((a, b) => a.r.at.localeCompare(b.r.at))
  const byTask = (k: string) => rows.filter(x => x.r.key === k)
  // W4-3:今の練習の経過と、B の事案の印(版2の記録を読むだけ)
  const tl = pid ? practiceTimeline(v2, pid) : []
  const latestOf = (n: 1 | 2 | 3) => [...tl].reverse().find(r => r.stage === n)
  const markOf = (n: 1 | 2 | 3) => (localId: string): BMarkResult | null => {
    const inc = pid ? v2.incidents.find(x => x.practiceId === pid && x.stage === n && x.localId === localId) : undefined
    return inc && inc.cls === 'B' ? classifyNewB(v2, inc.incidentId) : null
  }
  const answers: Answers = { r1: r1.trim(), obs: obs.trim(), hyp: hyp.trim(), r2: r2.trim(), r3: r3.trim() }
  const retry = (n: 1 | 2 | 3) => {
    const sc = n === 1 ? s1 : n === 2 ? s2 : s3
    const sum = evalSummary(sc.e)
    if (sum !== '未評価') setMemo(m => `${m ? m + '\n' : ''}[段階${n}・書き直し前] ${sum}`)
    if (n === 1) { setCmp1(false); setS1(EMPTY) } else if (n === 2) { setCmp2(false); setS2(EMPTY) } else { setCmp3(false); setS3(EMPTY) }
    // 書き直したら、前の提出 ID を外す(次のコピーで新しい提出。コピーせずに読んだら補った提出になる)
    setSubs(prev => { const nx = [...prev] as Subs; nx[n - 1] = undefined; return nx })
  }

  return (
    <section aria-label="試作練習" style={box} id="pilot-top">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 13, color: '#e6b555', letterSpacing: '0.08em' }}>試作練習({PILOT.length}課題)</div>
          <div style={quiet}>トーク集を使って、言葉を選ぶ練習をします{rows.length ? `・記録 ${rows.length} 回` : ''}</div>
          <div style={quiet}>練習の記録です。総習得度と等級の解放には含みません。</div>
        </div>
        <button type="button" style={btn} aria-expanded={open} onClick={() => { setOpen(!open); setMsg('') }}>{open ? '閉じる' : '開く'}</button>
      </div>
      {saveErr && (
        <div role="alert" style={{ marginTop: 8, border: '1px solid #d9805f', borderRadius: 6, background: '#2a120a', padding: '8px 10px', fontSize: 12, color: '#f3c9b5', lineHeight: 1.7 }}>
          <div style={{ fontWeight: 700 }}>端末に保存できませんでした({saveErr.at}・{saveErr.what})</div>
          <div>端末の保存できる量がいっぱいになっている可能性があります。この画面を閉じる前に、下の「記録を書き出す」で控えを書き出してください。記録は自動では消しません。</div>
          {saveOkAfter && <div style={{ color: '#9fc98a' }}>その後の保存はできています。念のため控えを書き出してください。</div>}
        </div>
      )}

      {open && (
        <div className="ish-reveal" style={{ marginTop: 10 }}>
          {msg && <div key={msg} className="ish-status" role="status" style={{ fontSize: 12, color: '#9fc98a', marginBottom: 8 }}>{msg}</div>}
          <NextPracticeReminder items={nextPractice} />

          {/* 課題の選択 */}
          {!t && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
                {[['1', '見ながら', 'トーク集を見て答える'], ['2', '見ずに', '別の相談者に自分の言葉で'], ['3', '想定外', '思いがけない返事に答え直す']].map(([n, a, b]) => (
                  <div key={n} style={{ border: '1px solid #3d2a12', borderRadius: 6, padding: '6px 8px', background: '#100c07' }}>
                    <div style={{ fontSize: 11, color: '#e6b555', fontWeight: 700 }}>段階{n} {a}</div>
                    <div style={{ fontSize: 10.5, color: '#a9a08a', lineHeight: 1.5 }}>{b}</div>
                  </div>
                ))}
              </div>
              {draft && PILOT.some(p => p.key === draft.key) && (() => {
                const dt = PILOT.find(p => p.key === draft.key)!
                return (
                  <div style={{ border: '1px solid #c9933a', borderRadius: 6, padding: '8px 10px', marginBottom: 10, background: '#1a1206' }}>
                    <div style={{ fontSize: 12, color: '#e6b555', fontWeight: 700 }}>途中の練習があります</div>
                    <div style={{ fontSize: 12, color: '#f0e6d0', margin: '2px 0 6px' }}>{dt.lv} {dt.title}(段階{draft.stage}まで)</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" style={primary} onClick={() => resume(draft)}>続きから</button>
                      <button type="button" style={btn} onClick={clearDraft}>途中の答えを消す</button>
                    </div>
                    <div style={{ ...quiet, marginTop: 4 }}>別の課題を始めると、この途中の答えは新しい課題に置き換わります。</div>
                  </div>
                )
              })()}
              {v1Draft && <div style={{ ...quiet, marginBottom: 8 }}>以前の形の途中の答えが端末に残っています。この版では続きから再開できませんが、消さずに残しています。</div>}
              <div style={{ fontSize: 12, color: '#f0e6d0', marginBottom: 6 }}>練習する課題を選んでください</div>
              <div role="tablist" aria-label="等級" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
                {LVS.map(lv => (
                  <button key={lv} type="button" role="tab" aria-selected={selLv === lv} onClick={() => setSelLv(lv)}
                    style={{ ...btn, padding: '4px 10px', fontSize: 11, ...(selLv === lv ? { background: '#c9933a', color: '#0a0702', borderColor: '#c9933a', fontWeight: 700 } : {}) }}>
                    {lv}<span style={{ fontSize: 9.5, marginLeft: 3 }}>({PILOT.filter(x => x.lv === lv).length})</span>
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {PILOT.filter(p => p.lv === selLv).map(p => {
                  const n = byTask(p.key).length
                  return (
                    <button key={p.key} type="button" onClick={() => { reset(p.key); setMsg('') }}
                      style={{ ...btn, textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', color: '#f0e6d0' }}>
                      <span style={{ flex: 1, fontSize: 12 }}>{p.title}</span>
                      {p.kind !== 'client' && <span style={{ fontSize: 10, color: '#9fc98a', border: '1px solid #3d5a32', borderRadius: 3, padding: '0 5px', whiteSpace: 'nowrap' }}>{p.kind === 'explain' ? '説明' : '自分'}</span>}
                      {n > 0 && <span style={{ fontSize: 10.5, color: '#8a6a3a', whiteSpace: 'nowrap' }}>{n}回</span>}
                    </button>
                  )
                })}
              </div>
              <p style={{ ...quiet, marginTop: 6 }}>「説明」は後進などに説明する課題、「自分」は自分にかける言葉の課題です。</p>
              <More title="この練習について">
                <p style={quiet}>
                  練習の仕組みの試作で、臨床能力を証明するものではありません。希死念慮・安全計画の内容は、専門資料とSVで確認を続けます。
                  重いテーマを含むので、体調に合わせて段階1だけで終えてもかまいません。この記録は合否・達成率・6指標には使いません。
                </p>
              </More>
            </>
          )}

          {t && (
            <div>
              {/* 課題名と進み具合 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ fontSize: 13, color: '#f0e6d0' }}><span style={{ color: '#e6b555' }}>{t.lv}</span> {t.title}</div>
                <button type="button" style={{ ...btn, padding: '3px 9px', fontSize: 10.5 }} onClick={() => reset(null)}>課題を選び直す</button>
              </div>
              <div aria-label="進み具合" style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                {STAGES.map((name, i) => {
                  const n = i + 1
                  return (
                    <span key={n} aria-current={stage === n ? 'step' : undefined} style={{ flex: 1, textAlign: 'center', fontSize: 10.5, padding: '4px 0', borderRadius: 3, fontWeight: stage === n ? 700 : 400, color: stage === n ? '#0a0702' : stage > n ? '#c9a96e' : '#6b5a3a', background: stage === n ? '#c9933a' : stage > n ? '#2a1f0e' : 'transparent', border: '1px solid #3d2a12' }}>
                      {stage > n ? '✓ ' : ''}段階{n} {name}
                    </span>
                  )
                })}
              </div>

              {/* ── 段階1 ── */}
              {stage === 1 && (
                <>
                  <Todo>{K.t1}</Todo>
                  <Card role="problem" sub={`書くもの:${t.ask}`}>
                    <Scene sc={t.scene1} who={t.who} />
                  </Card>
                  <Card role="talk" sub="見ながら答えてかまいません">
                    <More title="お手本の言い回し"><Model t={t} /></More>
                    {t.avoid.length > 0 && <More title="避けたい言い方"><List items={t.avoid} /></More>}
                    <More title="考え方の手順(観察 → 仮説 → 確認 → 対応)"><Observe t={t} /></More>
                    <More title="相手の反応がちがうとき"><List items={t.apply} /></More>
                    {talk && (t.own.phrases || t.own.apply
                      ? <More title="トーク集の汎用の参考例"><p style={{ ...quiet, margin: '4px 0 6px' }}>この課題で使うのは、上の欄のお手本（言い回し）です。迷ったときは上の欄を優先してください。ここには同じテーマのトーク集の例を掲載しています。上の欄と同じ文が含まれる場合もあります。</p><TalkCard e={talk} lvName={t.lv} /></More>
                      : <More title="この課題のトーク集(全文)"><TalkCard e={talk} lvName={t.lv} /></More>)}
                  </Card>
                  <Card role="answer">
                    <Field label={K.ans} hint={K.hint} value={r1} onChange={setR1} />
                    {!cmp1 && <div style={{ marginTop: 8 }}><button type="button" style={primary} disabled={!r1.trim()} onClick={() => setCmp1(true)}>書けたら、答え合わせへ</button></div>}
                  </Card>
                  {cmp1 && (
                    <Card role="check">
                      <ScoreBox stage={1} kind={t.kind} prompt={buildScorePrompt(t, 1, answers)} value={s1} onChange={setS1} must={mustDoFor(t.key, 1)} answer={answers.r1 ?? ''} onRead={onRead(1)} onCopy={() => { submit(1) }} />
                      <NextStep stage={1} kind={t.kind} score={s1} track={tr[0]} onForce={force(1)} markOf={markOf(1)} latest={latestOf(1)} onNext={() => go(2)} onRetry={() => retry(1)} onEnd={() => save(1)} />
                    </Card>
                  )}
                </>
              )}

              {/* ── 段階2 ── */}
              {stage === 2 && (
                <>
                  <Todo>{K.t2}</Todo>
                  <Card role="problem" sub={`書くもの:${t.ask}`}>
                    <Scene sc={t.scene2} who={t.who} />
                    <p style={{ ...quiet, marginTop: 6 }}>段階1から、人物と職種だけを変えた場面です(難しさは同じ)。</p>
                  </Card>
                  <Card role="answer" sub="上から順に3つ書きます">
                    <Field n="①" label={K.f1} hint={K.f1h} value={obs} onChange={setObs} rows={2} />
                    <Field n="②" label={K.f2} hint={K.f2h} value={hyp} onChange={setHyp} rows={2} />
                    <Field n="③" label={K.ans} hint={K.hint} value={r2} onChange={setR2} />
                    {!cmp2 && <div style={{ marginTop: 8 }}><button type="button" style={primary} disabled={!r2.trim()} onClick={() => setCmp2(true)}>書けたら、答え合わせへ</button></div>}
                  </Card>
                  {cmp2 && (
                    <>
                      <Card role="check">
                        <More title="お手本の言い回しと比べる"><Model t={t} /></More>
                        <More title="考え方の手順と比べる(①②の見直し)"><Observe t={t} /></More>
                        <More title="この課題で特に見る点"><List items={t.look} /></More>
                        <ScoreBox stage={2} kind={t.kind} prompt={buildScorePrompt(t, 2, answers)} value={s2} onChange={setS2} must={mustDoFor(t.key, 2)} answer={answers.r2 ?? ''} onRead={onRead(2)} onCopy={() => { submit(2) }} />
                        <NextStep stage={2} kind={t.kind} score={s2} track={tr[1]} onForce={force(2)} markOf={markOf(2)} latest={latestOf(2)} onNext={() => go(3)} onRetry={() => retry(2)} onBack={() => go(1)} onEnd={() => save(2)} />
                      </Card>
                    </>
                  )}
                </>
              )}

              {/* ── 段階3 ── */}
              {stage === 3 && (
                <>
                  <Todo>{K.t3}</Todo>
                  <Card role="problem" sub="やり取りの続き">
                    <p style={{ ...txt, fontSize: 11.5, color: '#c9b48a' }}>{t.scene2.sit}</p>
                    {t.scene2.say && <Bubble who={t.who} text={`「${t.scene2.say}」`} />}
                    {r2.trim() && <Bubble who="あなた(段階2の答え)" text={r2.trim()} mine />}
                    <Bubble who={t.twistWho} text={t.twist} />
                  </Card>
                  <Card role="answer">
                    <Field label={K.ans} hint={K.hint3} value={r3} onChange={setR3} />
                    {!cmp3 && <div style={{ marginTop: 8 }}><button type="button" style={primary} disabled={!r3.trim()} onClick={() => setCmp3(true)}>書けたら、答え合わせへ</button></div>}
                  </Card>
                  {cmp3 && (
                    <Card role="check">
                      <div style={{ fontSize: 11.5, color: '#8fb8e8', fontWeight: 700 }}>相手の反応がちがうときの言い回し</div>
                      <List items={t.apply} />
                      <More title="この課題で特に見る点"><List items={t.look} /></More>
                      {talk?.byType && (t.own.apply
                        ? <More title="トーク集の汎用の参考例"><p style={{ ...quiet, margin: '4px 0 6px' }}>この課題で使うのは、上の欄のお手本（言い回し）です。迷ったときは上の欄を優先してください。ここには同じテーマのトーク集の例を掲載しています。上の欄と同じ文が含まれる場合もあります。</p><TalkCard e={talk} lvName={t.lv} /></More>
                        : <More title="トーク集:反応タイプ別"><TalkCard e={talk} lvName={t.lv} /></More>)}
                      <ScoreBox stage={3} kind={t.kind} prompt={buildScorePrompt(t, 3, answers)} value={s3} onChange={setS3} must={mustDoFor(t.key, 3)} answer={answers.r3 ?? ''} onRead={onRead(3)} onCopy={() => { submit(3) }} />
                      <Field label="ひとことメモ(なくてもよい)" hint="詰まったところ、お手本がないと出てこなかった言葉など" value={memo} onChange={setMemo} rows={2} />
                      <NextStep stage={3} kind={t.kind} score={s3} track={tr[2]} onForce={force(3)} markOf={markOf(3)} latest={latestOf(3)} onRetry={() => retry(3)} onEnd={() => save(3)} />
                    </Card>
                  )}
                </>
              )}

              <More title="根拠資料">
                <p style={{ ...txt, fontSize: 11, marginTop: 2 }}>この課題のねらい:{t.purpose}</p>
                <List items={t.refs} />
              </More>
            </div>
          )}

          {/* 記録 */}
          {!t && rows.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <button type="button" style={{ ...btn, padding: '3px 9px', fontSize: 10.5 }} aria-expanded={histOpen} onClick={() => setHistOpen(!histOpen)}>
                {histOpen ? '記録を閉じる' : `これまでの記録(${rows.length})`}
              </button>
              {histOpen && (
                <div className="ish-reveal" style={{ marginTop: 6 }}>
                  <p style={quiet}>段階の差をそのまま成長とは読みません。再現性(段階2)・応用力(段階3)・判断の根拠(①事実 / ②仮説)を分けて見ます。</p>
                  {[...rows].reverse().slice(0, 30).map(({ r, legacy, pid: rp }, i) => {
                    const p = PILOT.find(x => x.key === r.key)
                    const cnt = rp ? practiceCounts(v2, rp) : null
                    return (
                      <details key={`${r.at}-${i}`} style={{ borderBottom: '1px dashed #2a1f0e', padding: '4px 0' }}>
                        <summary style={{ fontSize: 11, color: '#d8c7a4', cursor: 'pointer' }}>
                          {legacy && <span style={{ fontSize: 10, color: '#0a0702', background: '#a9a08a', borderRadius: 3, padding: '0 5px', marginRight: 4 }}>旧データ</span>}
                          {r.date} {p?.lv} {p?.title} ・段階{r.stage}まで
                          {r.stage >= 2 && ` ・再現性:${evalSummary(r.e2)}`}{r.stage === 3 && ` ・応用力:${evalSummary(r.e3)}`}
                        </summary>
                        <div style={{ fontSize: 11, color: '#c9b48a', lineHeight: 1.8, padding: '4px 0 4px 10px' }}>
                          {r.r1 && <div>段階1:{r.r1}</div>}
                          <ScoreLine kind={p?.kind ?? 'client'} e={r.e1} q={r.q1} b={r.by1} n={r.n1} k={r.k1} />
                          {(r.obs || r.hyp) && <div>判断の根拠:①事実「{r.obs ?? '—'}」/ ②仮説「{r.hyp ?? '—'}」</div>}
                          {r.r2 && <div>段階2:{r.r2}</div>}
                          <ScoreLine kind={p?.kind ?? 'client'} e={r.e2} q={r.q2} b={r.by2} n={r.n2} k={r.k2} />
                          {r.r3 && <div>段階3:{r.r3}</div>}
                          <ScoreLine kind={p?.kind ?? 'client'} e={r.e3} q={r.q3} b={r.by3} n={r.n3} k={r.k3} />
                          {r.memo && <div>メモ:{r.memo}</div>}
                          {cnt && <div>提出 {cnt.subs}(うち採点結果が戻らなかった提出 {cnt.unscored})・コピーなしの読み取り {cnt.uncopied}・採点 {cnt.scorings}</div>}
                          {legacy && <div style={{ color: '#a9a08a' }}>以前の形で残っている記録です(表示だけ。変換・上書きはしません)。</div>}
                          {!legacy && rp && practiceTimeline(v2, rp).length > 0 && <More title="経過"><Timeline rows={practiceTimeline(v2, rp)} /></More>}
                        </div>
                      </details>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  )
}

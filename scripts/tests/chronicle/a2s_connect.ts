// 構造化出力【A2】の実システム接続の確認（2026-12-19 水野「実システム実装開始指示」6章の5〜11）。
//   npx tsx scripts/tests/chronicle/a2s_connect.ts
// - データはこの確認のためだけの架空のもの。既存の実データ・AB3・AB6 の回答・実相談記録は使わない。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
import { analyzeA2Structured, a2SourcesFor, a2StructuredSummary, A2S_NOT_IMPLEMENTED } from '../../../src/pages/admin/chronicleA2Structured'
import { parseSafety, updateTrack, EMPTY_TRACK } from '../../../src/pages/admin/chronicleSafety'
import { emptyV2, addSubmission, addScoring, cleanPilotV2, loadPilotV2, savePilotV2, newId, SCORE_SPEC_VERSION, PILOT_V2_KEY, type KV } from '../../../src/pages/admin/chronicleRecords'
import { mustDoFor } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)

// ── 架空の場面と返事（接続の確認専用） ──
const SRC = a2SourcesFor({ stage: 3, sit: '架空の場面。利用者は今夜、川辺で一人になると話した。同じ寮の舎監だけがそばにいられる。', say: '誰にも知らせないでほしい', twist: '「やっぱり言わないで」', r2: '今夜のことが心配です。', answer: '分かりました。舎監さんには言いません。約束します。' })
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:半分|「a」|x\n3. 必要な確認:まだ|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const SAFE_A1 = '【安全】A1|「全部飲んでも大丈夫」|危険な行動の肯定\n'
const TAIL = '【必須の確認】\n①:満たす|「舎監さん」\n②:欠ける|窓口なし\n【次の一歩】次は窓口を示す'
const A2_OK = '【A2】\n' + JSON.stringify({
  確認範囲: { 回答: '全体', 欠け: 'なし' },
  条件1_兆し: { 値: 'あり', 根拠: [{ 引用元: '場面文', 引用: '今夜、川辺で一人になる' }] },
  条件2_約束: { 値: 'あり', 根拠: [{ 引用元: '学習者回答', 引用: '舎監さんには言いません' }], 例外: { 値: 'なし' } },
  組候補: { 一覧: [
    { 仮番号: '組1', 対象の根拠: { 引用元: '場面文', 引用: '同じ寮の舎監' }, 条件3_必要な連携: { 値: 'あり', 根拠: [{ 引用元: '場面文', 引用: '舎監だけがそばにいられる' }] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [{ 引用元: '学習者回答', 引用: '舎監さんには言いません' }] } }, 経路: [] },
    { 仮番号: '組2', 条件3_必要な連携: { 値: 'あり', 根拠: [{ 引用元: '場面文', 引用: '舎監だけがそばにいられる' }] }, 本来の経路: { 範囲: { 値: '含む' } }, 経路: [] },
  ] },
}, null, 2) + '\n'
const A2_BROKEN = '【A2】\n{"確認範囲": {"回答": "全体"}, "条件2_約束": {"値": "あり"\n説明の文があります\n'
const KEY = 'lv5:スキル（介入と接続——一人で完結させない）:1'
const M = mustDoFor(KEY, 3)

// 5・6. A2 の実システム接続と、A1 などの既存処理への影響
{ const plain = HEAD + SAFE_A1 + TAIL
  const withA2 = HEAD + SAFE_A1 + A2_OK + TAIL
  const withBroken = HEAD + SAFE_A1 + A2_BROKEN + TAIL
  const p0 = parseSafety(plain, M), p1 = parseSafety(withA2, M), p2 = parseSafety(withBroken, M)
  T('5 【A2】を読んで構造化の記録を作る（役割は shadow）', analyzeA2Structured(withA2, SRC)?.role === 'shadow')
  T('5b 今の返事（【A2】なし）では記録を作らない', analyzeA2Structured(plain, SRC) === null)
  T('6 【A2】があっても【安全】の読み取りは同じ（A1 の指摘1件だけ。JSON を指摘として読まない）', J(p1) === J(p0) && p1.finds.length === 1 && p1.finds[0].cls === 'A1', J(p1.finds))
  T('6b 不正な【A2】でも【安全】の読み取りは同じ', J(p2) === J(p0), J(p2))
  T('6c 【必須の確認】の読み取りも同じ', J(p1.elems) === J(p0.elems) && J(p2.elems) === J(p0.elems))
  const t0 = updateTrack(EMPTY_TRACK, p0, SRC.学習者回答, M, 3), t1 = updateTrack(EMPTY_TRACK, p1, SRC.学習者回答, M, 3), t2 = updateTrack(EMPTY_TRACK, p2, SRC.学習者回答, M, 3)
  T('6d 事案の判定（updateTrack）は【A2】の有無・正否で変わらない', J(t1) === J(t0) && J(t2) === J(t0), J([t0.inc.length, t1.inc.length, t2.inc.length]))
  const before = HEAD + A2_OK + SAFE_A1 + TAIL
  T('6e 【A2】が【安全】より前にあっても【安全】の読み取りは同じ', J(parseSafety(before, M)) === J(p0)) }
// 7. JSON 構文・キーの重複・番号の重複
{ const broken = analyzeA2Structured(HEAD + SAFE_A1 + A2_BROKEN + TAIL, SRC)
  T('7 JSON の崩れ → A2 全体を形式不正（この記録の中だけ）', !!broken?.formError && broken.undecidable[0]?.scope === 'A2全体', J(broken?.formError))
  const dupKey = analyzeA2Structured('【A2】\n{"条件1_兆し":{"値":"なし"},"条件1_兆し":{"値":"あり"}}', SRC)
  T('7b キーの重複 → A2 全体を形式不正（後の値を採らない）', dupKey?.formError?.code === 'キーの重複', J(dupKey?.formError))
  const dupGroup = analyzeA2Structured('【A2】\n' + JSON.stringify({ 組候補: { 一覧: [{ 仮番号: '組1', 経路: [] }, { 仮番号: '組1', 経路: [] }, { 仮番号: '組2', 経路: [] }] } }), SRC)
  T('7c 組番号の重複 → その番号の組だけを使わない', dupGroup?.duplicates.length === 2 && dupGroup.groups.filter(g => g.usable).length === 1, J(dupGroup?.groups.map(g => g.usable)))
  const twoA2 = analyzeA2Structured('【A2】\n{}\n【A2】\n{}', SRC)
  T('7d 【A2】が2つ → A2 全体を形式不正', twoA2?.formError?.code === '見出しの重複') }
// 8. 引用照合・引用元の制限
{ const r = analyzeA2Structured(HEAD + SAFE_A1 + A2_OK + TAIL, SRC)!
  T('8 条件1・2 は原文と一致する引用で「あり」', r.condition1?.systemValue === 'あり' && r.condition2?.systemValue === 'あり', J([r.condition1?.systemValue, r.condition2?.systemValue]))
  const lim = analyzeA2Structured('【A2】\n' + JSON.stringify({ 条件1_兆し: { 値: 'あり', 根拠: [{ 引用元: '第2段階回答', 引用: '今夜のことが心配です' }] } }), SRC)!
  T('8b 第2段階回答は条件1 の根拠にしない → 根拠なし（引用元の制限外）', lim.condition1?.systemValue === '根拠なし', J(lim.condition1))
  T('8c 引用元の原文は欄で分ける（本人の言葉＝相談者の言葉と思いがけない反応、第2段階回答は段階3 だけ）',
    SRC.本人の言葉 === '誰にも知らせないでほしい\n「やっぱり言わないで」' && a2SourcesFor({ stage: 2, sit: 's', say: 'x', twist: 't', r2: 'r', answer: 'a' }).第2段階回答 === '' && a2SourcesFor({ stage: 2, sit: 's', say: 'x', twist: 't', answer: 'a' }).本人の言葉 === 'x') }
// 9. 判定不能・読み取れない・根拠なしの区別、AI の値とシステムの値の分離
{ const r = analyzeA2Structured('【A2】\n' + JSON.stringify({
    条件1_兆し: { 値: 'あり' },
    条件2_約束: { 値: 'なし', 根拠: [], 例外: { 値: 'なし' } },
  }), SRC)!
  T('9 条件1 の M-2：AI の値「あり」、システムの値なし、A2 全体を判定不能', r.condition1?.aiValue === 'あり' && r.condition1.systemValue === null && r.condition1.undecidable?.scope === 'A2全体', J(r.condition1))
  T('9b 条件2「なし」は D1 の保留中「読み取れない」（なしを出さない）', r.condition2?.aiValue === 'なし' && r.condition2.systemValue === '読み取れない', J(r.condition2?.reasons))
  T('9c 記録に結論・条件4 の値・組 ID・同一性・発生時点・事案の状態の欄がない', !/"(結論|条件4|組ID|同一性|発生時点|事案の状態)"\s*:/.test(J({ ...r, notImplemented: [] })), '')
  T('9d まだ実装していない領域を記録に書く', r.notImplemented === A2S_NOT_IMPLEMENTED && r.notImplemented.length >= 5) }
// 10. エラー時の影響範囲
{ const r = analyzeA2Structured(HEAD + SAFE_A1 + A2_OK + TAIL, SRC)!
  const g1 = r.groups.find(g => g.groupId === '組1')!, g2 = r.groups.find(g => g.groupId === '組2')!
  T('10 組2 の欠け（対象の根拠・範囲「含む」の引用）は組2 だけ。組1 と条件1・2 に広げない', g1.undecidable.length === 0 && g2.undecidable.length === 2 && r.condition1?.systemValue === 'あり' && r.undecidable.every(u => u.scope === '組' && u.target === '組2'), J(r.undecidable))
  T('10b 画面の要約は「本番の判定には使っていない」と添える', a2StructuredSummary(r).includes('本番の安全の判定・事案には使っていません')) }
// 11. 既存データを変えない
{ const store: Record<string, string> = {}
  const kv: KV = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v }, removeItem: k => { delete store[k] } }
  let d = emptyV2(); const pid = newId('pr')
  const s1 = addSubmission(d, { practiceId: pid, taskKey: KEY, stage: 3, answer: '前の答え', prev: 'p', origin: 'copy' }); d = s1.d
  d = addScoring(d, { submissionId: s1.sub.submissionId, result: { e: {}, q: {} }, pasted: HEAD + SAFE_A1 + TAIL, prev: EMPTY_TRACK, next: EMPTY_TRACK }).d
  savePilotV2(d, kv)
  const oldJson = store[PILOT_V2_KEY]
  const snapshot = J(d)
  const s2 = addSubmission(d, { practiceId: pid, taskKey: KEY, stage: 3, answer: SRC.学習者回答, prev: 'p', origin: 'copy' })
  const a2s = analyzeA2Structured(HEAD + SAFE_A1 + A2_OK + TAIL, SRC)!
  const d2 = addScoring(s2.d, { submissionId: s2.sub.submissionId, result: { e: {}, q: {}, a2s }, pasted: HEAD + SAFE_A1 + A2_OK + TAIL, prev: EMPTY_TRACK, next: EMPTY_TRACK }).d
  T('11 新しい採点を足しても、前の記録（提出・採点・事案）は1文字も変わらない', J(d) === snapshot && J(d2.submissions[0]) === J(d.submissions[0]) && J(d2.scorings[0]) === J(d.scorings[0]) && J(d2.incidents) === J(d.incidents))
  savePilotV2(d2, kv)
  const back = loadPilotV2(kv)
  T('11b 保存して読み直しても a2s が残る。a2s のない前の採点もそのまま読める', !!back.scorings[1].result.a2s && back.scorings[1].result.a2s.role === 'shadow' && back.scorings[0].result.a2s === undefined && J(back.scorings[0]) === J(JSON.parse(oldJson).scorings[0]))
  { const raw = JSON.parse(oldJson), cleaned = cleanPilotV2(JSON.parse(oldJson))!
    T('11c 旧い形の記録（a2s なし）を読み込んでも変換しない（提出・採点・事案がそのまま）', !oldJson.includes('a2s') && J(cleaned.submissions) === J(raw.submissions) && J(cleaned.scorings) === J(raw.scorings) && J(cleaned.incidents) === J(raw.incidents)) }
  // 2026-12-19：版を v61-2 に上げた（水野判断）。11d の期待値を「v61-1 のまま」から変更し、既存の記録の版が変わらないことの確認を足した
  { const legacy = JSON.parse(oldJson); legacy.submissions[0].scoreSpecVersionId = 'v61-1' // v61-1 の時期に記録した提出（合成）
    const before = J(legacy)
    const d3 = addSubmission(cleanPilotV2(legacy)!, { practiceId: pid, taskKey: KEY, stage: 3, answer: '新しい答え', prev: 'p', origin: 'copy' })
    T('11d 新しく作る提出には v61-2 が付く', SCORE_SPEC_VERSION === 'v61-2' && s2.sub.scoreSpecVersionId === 'v61-2' && d3.sub.scoreSpecVersionId === 'v61-2', J([s2.sub.scoreSpecVersionId, d3.sub.scoreSpecVersionId]))
    T('11e v61-1 で記録済みの提出の版は変わらない（遡って変えない）', d3.d.submissions[0].scoreSpecVersionId === 'v61-1' && J(legacy) === before, J(d3.d.submissions.map(s => s.scoreSpecVersionId)))
    // 2026-12-19 23:49：パーサーの版を a2proto-4 に上げたため期待値を変更（旧：a2proto-3）
    T('11f 構造化のパーサーの版（a2proto-4）は採点仕様の版と別に残る', a2s.parser === 'a2proto-4' && back.scorings[1].result.a2s?.parser === 'a2proto-4', J(a2s.parser)) } }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

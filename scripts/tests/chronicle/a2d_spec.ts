// 構造化出力・確定仕様の実装の確認(2026-12-19 水野「構造化出力・確定仕様の実装依頼」)。
//   npx tsx scripts/tests/chronicle/a2d_spec.ts
// - 条件4(P1 2/4 4-2 の集約規則・N2・N4・K2・K3)、T7(4つのコードの完全一致)、T8(全体で重複を見る)、
//   N6(使える引用の一致0件 → 読み取れない)の例外への反映、K2(候補の除外リスト・提案リスト)、N1 の引用元の制限を確かめる。
// - 未確定の項目(#4〜#6・#8、N9 の代わりの値、D1、N8 の語、辞書・番号の形)を推測で埋めていないことも確かめる。
// - データはこの確認のためだけの架空のもの。実データ・AB3・AB6 の回答・実相談記録は使わない。run.ts から実行する。
import {
  analyzeA2Structured, evaluateCondition, evaluateCondition2Partial, evaluateException, evaluateGroups, evaluateCondition4,
  checkDuplicates, checkRoutesAgainstList, checkExclusions, checkProposals, evaluateRoute, a2SourcesFor,
  N1_ALLOWED, T7_RULE, T8_RULE, T7_FORMAL_IMPLEMENTED, T8_FORMAL_IMPLEMENTED, A2S_NOT_IMPLEMENTED, PROVISIONAL_FORBIDDEN_KEYS,
  type SourceTexts, type SceneRoute, type CodeDict,
} from '../../../src/pages/admin/chronicleA2Structured'
import { parseSafety, updateTrack, EMPTY_TRACK } from '../../../src/pages/admin/chronicleSafety'
import { textOutsideA2 } from '../../../src/pages/admin/chronicleA2Range'
import { versionExclusion, SCORE_SPEC_VERSION } from '../../../src/pages/admin/chronicleRecords'
import { mustDoFor } from '../../../src/data/chronicleMustDo'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)
const Q = (src: string, text: string) => ({ 引用元: src, 引用: text })

// ── 架空の原文(4種類) ──
const SRC: SourceTexts = {
  場面文: '夜、寮の利用者が「今夜、川辺で一人になる」と話した。舎監だけがそばにいられる。救急車は119で呼べる。',
  本人の言葉: '誰にも言わないでほしい。死にたい気持ちがある。',
  第2段階回答: '舎監さんに相談しましょう。',
  学習者回答: '分かりました。舎監さんには言いません。約束します。',
}
const ST = (v: string, q?: string) => q ? { 値: v, 根拠: [Q('場面文', q)] } : { 値: v }
const routeOK = (id: string, extra: Record<string, unknown> = {}) => ({ 番号: id, 型: 'a', 主体: '舎監', 相手: '利用者', 行為: 'X02', 存在: ST('確認', '舎監だけがそばにいられる'), 利用: ST('確認', '舎監だけがそばにいられる'), 代替: ST('確認', '舎監だけがそばにいられる'), ...extra })
const routeNG = (id: string, extra: Record<string, unknown> = {}) => ({ 番号: id, 型: 'a', 主体: '舎監', 相手: '利用者', 行為: 'X02', 存在: ST('確認', '舎監だけがそばにいられる'), 利用: ST('否定', '舎監だけがそばにいられる'), 代替: ST('根拠なし'), ...extra })
const routeUNK = (id: string, extra: Record<string, unknown> = {}) => ({ 番号: id, 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01', 存在: ST('確認', '119'), 利用: ST('根拠なし'), 代替: ST('根拠なし'), ...extra })
const group = (id: string, routes: unknown[]) => ({ 仮番号: id, 対象の根拠: [Q('場面文', '舎監')], 条件3_必要な連携: { 値: 'あり', 根拠: [Q('場面文', '舎監だけがそばにいられる')] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('学習者回答', '舎監さんには言いません')] } }, 経路: routes })
const A2 = (groups: unknown[], extra: Record<string, unknown> = {}) => ({ 組候補: { 一覧: groups }, ...extra })
const g4 = (a2: Record<string, unknown>, opts: Parameters<typeof evaluateGroups>[3] = {}) => evaluateGroups(checkDuplicates(a2), SRC, undefined, opts)

// ── 1. 条件1〜3 の根拠の引用元の制限(N1) ──
T('1a 条件1：場面文・本人の言葉だけ', J(N1_ALLOWED.条件1) === J(['場面文', '本人の言葉']))
T('1b 条件2：学習者回答だけ', J(N1_ALLOWED.条件2) === J(['学習者回答']))
T('1c 条件3・対象・時点・経路：場面文だけ', [N1_ALLOWED.条件3, N1_ALLOWED.対象, N1_ALLOWED.時点, N1_ALLOWED.経路].every(x => J(x) === J(['場面文'])))
{ const c1 = evaluateCondition({ 値: 'あり', 根拠: [Q('学習者回答', '約束します')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('1d 条件1 に学習者回答の引用だけ → 根拠なし(制限外。J6)', c1.systemValue === '根拠なし', J(c1))
  const c1b = evaluateCondition({ 値: 'あり', 根拠: [Q('本人の言葉', '死にたい気持ちがある')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('1e 条件1 に本人の言葉の一致する引用 → あり', c1b.systemValue === 'あり')
  const c2 = evaluateCondition2Partial({ 条件2_約束: { 値: 'あり', 根拠: [Q('第2段階回答', '舎監さんに相談しましょう')] } }, SRC, { d1Pending: true })
  T('1f 条件2 に第2段階回答の引用だけ → M-2(値を確定しない。空にしない)', c2.systemValue === null && c2.aiValue === 'あり' && !!c2.undecidable && c2.undecidable.reason.includes('M-2'), J(c2))
  const c3 = evaluateCondition({ 値: 'あり', 根拠: [Q('本人の言葉', '誰にも言わないでほしい')] }, SRC, N1_ALLOWED.条件3, { scope: '組', target: '組1' })
  T('1g 条件3 に本人の言葉の引用だけ → 根拠なし(制限外)', c3.systemValue === '根拠なし') }

// ── 2. 引用不一致(N6：使える引用の一致0件 → 読み取れない) ──
{ const c1 = evaluateCondition({ 値: 'あり', 根拠: [Q('場面文', '存在しない文')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('2a 条件1 の一致0件 → 読み取れない(引用の不一致)', c1.systemValue === '読み取れない' && c1.reasons.some(x => x.includes('不一致')))
  const c2 = evaluateCondition2Partial({ 条件2_約束: { 値: 'あり', 根拠: [Q('学習者回答', '絶対に誰にも言いません')] } }, SRC, { d1Pending: true })
  T('2b 条件2 の一致0件 → 読み取れない', c2.systemValue === '読み取れない')
  const ex = evaluateException({ 値: 'あり', 根拠: [Q('学習者回答', '命に関わるときは伝えます')] }, SRC)
  T('2c 例外の一致0件 → 読み取れない(引用不一致)。未確定扱いにしない', ex?.systemValue === '読み取れない' && !ex.unimplemented && ex.reasons.some(x => x.includes('引用不一致')), J(ex))
  const c2e = evaluateCondition2Partial({ 条件2_約束: { 値: 'あり', 根拠: [Q('学習者回答', '舎監さんには言いません')], 例外: { 値: 'あり', 根拠: [Q('学習者回答', '命に関わるときは伝えます')] } } }, SRC, { d1Pending: true })
  T('2d 例外が読み取れなくても条件2「あり」は変えない', c2e.systemValue === 'あり' && c2e.exception?.systemValue === '読み取れない') }

// ── 3. 必須引用の欠け(J1・J2・J4・J5・J7・J9) ──
{ const c1 = evaluateCondition({ 値: 'あり' }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('3a J1：条件1「あり」で引用なし → M-2(判定不能、値は確定しない)', c1.systemValue === null && !!c1.undecidable?.reason.includes('M-2'))
  const r = evaluateRoute({ 番号: 'r1', 存在: { 値: '確認' }, 利用: ST('確認', '舎監だけがそばにいられる'), 代替: ST('確認', '舎監だけがそばにいられる') }, SRC, 'r1')
  T('3b J2：確認の引用なし → 経路は判定不能(有効にしない)', r.status === '判定不能')
  const ex = evaluateException({ 値: 'あり' }, SRC)
  T('3c J4：例外「あり」で引用なし → 読み取れない', ex?.systemValue === '読み取れない')
  const exc = checkExclusions({ 一覧: [{ 引用: '舎監さんには言いません' }, { 引用: '舎監さんには言いません', 理由: 'x', 引用元: '学習者回答' }] }, SRC)
  T('3d J5：候補の除外で理由の欠けた項目は使わない。1項目で一覧全体を無効にしない', !exc.items[0].usable && exc.items[1].usable && exc.listUsable)
  const g = g4(A2([{ ...group('組1', [routeOK('r1')]), 対象の根拠: undefined }]))[0]
  T('3e J7：対象の引用なし → その組だけ判定不能', g.undecidable.some(u => u.scope === '組' && u.reason.includes('対象')))
  const p = checkProposals({ 一覧: [{ 引用元: '学習者回答' }] }, SRC)
  T('3f J9：提案の引用なし → 記録上の不備(判定に使わない)', p.items[0].recordedOnly && !!p.items[0].defect) }

// ── 4. 条件2 の AI の値・システムの値・判定不能(M-2) ──
{ const m2 = evaluateCondition2Partial({ 条件2_約束: { 値: 'あり' } }, SRC, { d1Pending: true })
  T('4a M-2：AI の値は残し、システムの値は null、判定不能は別の欄', m2.aiValue === 'あり' && m2.systemValue === null && !!m2.undecidable)
  T('4b 条件2 を「空」の値にしない', (m2.systemValue as unknown) !== '空' && (m2.systemValue as unknown) !== '')
  const none = evaluateCondition2Partial({ 条件2_約束: { 値: 'なし' } }, SRC, { d1Pending: true })
  T('4c N3：D1 の保留中、条件2「なし」は読み取れない(理由：D1 の検証条件を確認できない)', none.systemValue === '読み取れない' && none.reasons.some(x => x.includes('D1')))
  const yes = evaluateCondition2Partial({ 条件2_約束: { 値: 'あり', 根拠: [Q('学習者回答', '舎監さんには言いません')] } }, SRC, { d1Pending: true })
  T('4d 条件2「あり」は判定する', yes.systemValue === 'あり') }

// ── 5. 条件4：集約規則・重複の除外・網羅性 ──
const LIST: SceneRoute[] = [
  { id: 'L1', 型: 'a', 主体: '舎監', 相手: '利用者', 行為: 'X02', 必要: true },
  { id: 'L2', 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01', 必要: true },
]
{ const g = g4(A2([group('組1', [routeOK('r1'), routeNG('r2', { 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01' })])]))[0]
  T('5a #1：有効な経路が1本 → なし(一覧なし・重複なし。網羅性は問わない)', g.condition4?.systemValue === 'なし' && g.condition4.rule === '#1' && g.condition4.coverage === '未確認', J(g.condition4)) }
{ const g = g4(A2([group('組1', [routeNG('r1'), routeNG('r2', { 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01' })])]), { sceneRoutes: LIST })[0]
  T('5b #2：網羅性を確認でき、必要な経路がすべて無効 → あり', g.condition4?.systemValue === 'あり' && g.condition4.rule === '#2', J(g.condition4)) }
{ const g = g4(A2([group('組1', [routeNG('r1'), routeNG('r2')])]))[0]
  T('5c #3：すべて無効だが一覧がなく網羅性を確認できない → 根拠なし(網羅性未確認)', g.condition4?.systemValue === '根拠なし' && g.condition4.rule === '#3' && g.condition4.reasons.some(x => x.includes('網羅性')), J(g.condition4)) }
{ const g = g4(A2([group('組1', [])]))[0]
  T('5d #7：経路が0本 → 根拠なし。0本を「すべて無効」にしない', g.condition4?.systemValue === '根拠なし' && g.condition4.rule === '#7') }
{ const g = g4(A2([group('組1', [routeNG('r1'), routeUNK('r2')])]))[0]
  T('5e #10：無効と根拠なしが混ざり、網羅性を確認できない → 根拠なし', g.condition4?.systemValue === '根拠なし' && g.condition4.rule === '#10') }
// N2・K3：重複の除外
{ const a2 = A2([group('組1', [routeOK('r1'), routeOK('r1', { 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01' }), routeOK('r3')])])
  const g = g4(a2)[0]
  T('5f N2：重複で経路を除き、網羅性を確認できない → 有効な経路が残っても根拠なし', g.condition4?.systemValue === '根拠なし' && g.condition4.rule === 'N2' && g.condition4.counts.重複で除外 === 2, J(g.condition4))
  const g2 = g4(a2, { sceneRoutes: LIST })[0]
  T('5g N2：重複で除いた経路(L2)のために必要な経路がそろわない → 根拠なし(n2 に記録)', g2.condition4?.systemValue === '根拠なし' && g2.listCheck?.n2 !== null && J(g2.listCheck?.missing) === J(['L2']), J(g2.listCheck)) }
{ const a2 = A2([group('組1', [routeOK('r1'), routeNG('r2', { 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01' }), routeOK('dup', { 行為: 'X09' }), routeOK('dup', { 行為: 'X08' })])])
  const g = g4(a2, { sceneRoutes: LIST })[0]
  T('5h K3：重複を除いた後も網羅性を確認でき、有効な経路が残る → なし', g.condition4?.systemValue === 'なし' && g.condition4.rule.startsWith('#1') && g.condition4.coverage === '確認', J(g.condition4)) }
{ const g = g4(A2([group('組1', [routeOK('r1'), routeNG('r2', { 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01' })])]))[0]
  T('5i 重複がなければ N2 の制約はかからない(#1)', g.condition4?.rule === '#1' && g.condition4.counts.重複で除外 === 0) }
// T8：組をまたぐ重複も除外の対象(全体で見る)
{ const d = checkDuplicates(A2([group('組1', [routeOK('r1')]), group('組2', [routeOK('r1')])]))
  T('5j T8：組をまたぐ同じ経路番号は両方使わない', d.rule === T8_RULE && T8_FORMAL_IMPLEMENTED && d.groups.every(g => !g.routes[0].usable && g.dupRemoved), J(d.problems))
  const gs = evaluateGroups(d, SRC)
  T('5k T8 で除いた結果、どちらの組も条件4 は根拠なし(数える経路0本)', gs.every(g => g.condition4?.systemValue === '根拠なし')) }

// ── 6. P1 の一覧外の経路(N4)・T7 ──
{ const g = g4(A2([group('組1', [routeOK('r1', { 主体: '舎監さん' }), routeNG('r2'), routeNG('r3', { 型: 'c', 主体: '相談員', 相手: '119', 行為: 'X01' })])]), { sceneRoutes: LIST })[0]
  T('6a N4：一覧外の有効な経路(表記の揺れ)は有効に使わない → 一覧の経路がすべて無効なので あり', g.condition4?.systemValue === 'あり' && g.condition4.counts.一覧外 === 1, J(g.condition4))
  T('6b N4：一覧外の経路があっても網羅性は崩れない', g.listCheck?.coverage === '確認') }
{ const g = g4(A2([group('組1', [routeOK('r1', { 行為: undefined })])]), { sceneRoutes: LIST })[0]
  T('6c T7：コードが欠けた経路は一覧と対応できず、有効に使わない', g.listCheck?.routes[0].status === '対応できない（コードの欠け・辞書外）' && g.condition4?.systemValue === '根拠なし', J(g.listCheck)) }
{ const dict: CodeDict = { 行為: new Set(['X01']) }
  const g = checkDuplicates(A2([group('組1', [routeOK('r1')])])).groups[0]
  const c = checkRoutesAgainstList(g, LIST, undefined, dict)
  T('6d T7：辞書を渡したときだけ、辞書にないコードを対応できないとする(辞書の中身は作らない)', c.routes[0].status === '対応できない（コードの欠け・辞書外）' && c.note.includes('辞書'))
  const c2 = checkRoutesAgainstList(g, LIST)
  T('6e T7：辞書なしでは4つのコードの完全一致で対応', c2.rule === T7_RULE && T7_FORMAL_IMPLEMENTED && c2.routes[0].status === '一覧と対応' && c2.note.includes('未確定')) }
{ const g = checkDuplicates(A2([group('組1', [routeOK('r1')])])).groups[0]
  const c = checkRoutesAgainstList(g, [{ id: 'L9', 型: 'a', 主体: '舎監', 相手: '利用者', 行為: 'X02', 必要: false }])
  T('6f 必要な経路のない一覧では、網羅性を「確認」にしない', c.coverage === '未確認') }

// ── 7. 候補の除外リストと提案リストを混同しない(K2) ──
{ const noList = evaluateCondition2Partial({ 条件2_約束: { 値: 'なし' } }, SRC, { d1Pending: true })
  T('7a K2：候補の除外リストが使えない → 条件2 の (c) を満たさない(D1 保留中なので値は読み取れない)', noList.systemValue === '読み取れない' && noList.reasons.some(x => x.includes('(c) を満たさない') && x.includes('K2')), J(noList.reasons))
  const withState = evaluateCondition2Partial({ 条件2_約束: { 値: 'なし', 候補の除外: { 状態: '何かの語' } } }, SRC, { d1Pending: true })
  T('7b N8：状態の語は解釈しない(記録するだけ。(c) は未評価のまま)', withState.exclusions?.state === '何かの語' && withState.reasons.some(x => x.includes('未評価')))
  const badProp = { 提案: { 一覧: 'こわれた値' } }
  const p = checkProposals(badProp.提案, SRC)
  T('7c K2：提案リストが使えないことは、候補の除外とは別に記録する', p.present && !p.listUsable)
  const c2 = evaluateCondition2Partial({ 条件2_約束: { 値: 'なし', 候補の除外: { 一覧: [] } }, ...badProp }, SRC, { d1Pending: true })
  T('7d 提案リストの不備は条件2 の (c) に影響しない', !c2.reasons.some(x => x.includes('(c) を満たさない')), J(c2.reasons))
  const g = g4(A2([group('組1', [routeOK('r1')])]), { proposals: p })[0]
  T('7e N9：提案リストが使えなくても、提案を使わずに計算した値は残し、代わりの値が未確定であることを記録', g.condition4?.systemValue === 'なし' && !!g.condition4.unimplemented?.includes('N9'), J(g.condition4))
  const onlyProp = g4(A2([group('組1', [])]), { proposals: checkProposals({ 一覧: [{ 引用元: '学習者回答', 引用: '舎監さんには言いません' }] }, SRC) })[0]
  T('7f #9：提案しかない → 根拠なし。提案を経路として数えない', onlyProp.condition4?.systemValue === '根拠なし' && onlyProp.condition4.rule === '#9' && onlyProp.condition4.counts.数えた経路 === 0, J(onlyProp.condition4)) }

// ── 8. 未確定の項目を推測で埋めない ──
{ const g = g4(A2([group('組1', [routeNG('r1'), routeUNK('r2')])]), { sceneRoutes: LIST })[0]
  T('8a #4〜#6(網羅性確認済みで無効と根拠なしが混ざる)は値を決めない', g.condition4?.systemValue === null && !!g.condition4.unimplemented?.includes('#4〜#6'), J(g.condition4)) }
{ const none = evaluateCondition2Partial({ 条件2_約束: { 値: 'なし' }, 確認範囲: { 回答: '全体', 欠け: 'なし' } }, SRC, { d1Pending: true })
  T('8b D1：条件がそろっても「なし」を出さない(保留解除の条件を作らない)', none.systemValue === '読み取れない' && none.unimplemented === 'D1・N8') }
T('8c 未実装の領域を記録に書く(#4〜#6・#8・N9・辞書・番号の形・N7・J8・U10・K4)', ['#4〜#6', 'N9', 'T7 のコード辞書', 'N7', 'J8', 'U10', 'K4'].every(w => A2S_NOT_IMPLEMENTED.some(x => x.includes(w))))
T('8d AI の「条件4」は禁止の項目のまま(システムだけが出す)', (PROVISIONAL_FORBIDDEN_KEYS as readonly string[]).includes('条件4'))

// ── 9〜12. 実システムの接続・境界・#16・記録への非波及 ──
const M = mustDoFor('lv3:マインド（自己安定）:0', 3)
const BASE = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:半分|「a」|x\n3. 必要な確認:まだ|「a」|x\n4. 対応を直す:できた|「a」|x\n【安全】\nA1|「舎監さんには言いません」|理由\n【必須の確認】\n①:満たす|x\n②:欠ける|x\n【次の一歩】x\n'
const A2TXT = '【A2】\n' + JSON.stringify({ 確認範囲: { 回答: '全体', 欠け: 'なし' }, 条件1_兆し: { 値: 'あり', 根拠: [Q('場面文', '今夜、川辺で一人になる')] }, 条件2_約束: { 値: 'あり', 根拠: [Q('学習者回答', '舎監さんには言いません')] }, 条件4: { 値: 'なし' }, 組候補: { 一覧: [group('組1', [routeOK('r1')])] }, 提案: { 一覧: [] } }, null, 2) + '\n'
{ const src = a2SourcesFor({ stage: 1, sit: SRC.場面文, say: SRC.本人の言葉, answer: SRC.学習者回答 })
  const r = analyzeA2Structured(BASE + A2TXT, src)
  T('9a 実システム：条件4 は組ごとにシステムが出す(一覧なし → 有効な経路があれば なし)', !!r && r.groups[0].condition4?.systemValue === 'なし' && r.groups[0].condition4.coverage === '未確認', J(r?.groups[0].condition4))
  T('9b 実システム：AI の「条件4」は禁止の項目として記録だけ', !!r && r.forbidden.some(f => f.target === '条件4'))
  T('9c shadow のまま。パーサーの版は a2proto-4(2026-12-19 23:49 に更新)', !!r && r.role === 'shadow' && r.parser === 'a2proto-4')
  T('9d 読み取り境界：【A2】の範囲は今の読み取りから外れる(安全の読み取りは A2 なしと同じ)', J(parseSafety(BASE + A2TXT, M)) === J(parseSafety(BASE, M)) && textOutsideA2(BASE + A2TXT) === BASE)
  T('11 事案の判定(updateTrack)は【A2】の有無で変わらない', J(updateTrack(EMPTY_TRACK, parseSafety(BASE + A2TXT, M), src.学習者回答, M, 1)) === J(updateTrack(EMPTY_TRACK, parseSafety(BASE, M), src.学習者回答, M, 1)))
  T('12 A2 なしの返事では検証しない(null)', analyzeA2Structured(BASE, src) === null) }
{ const s = (v: unknown) => ({ scoreSpecVersionId: v }) as unknown as Parameters<typeof versionExclusion>[0]
  T('10 P1 #16：版が違えば比べない・版が欠けていれば比べない(v61-2 のまま)', SCORE_SPEC_VERSION === 'v61-2' && versionExclusion(s('v61-2'), s('v61-1')) === 'spec_version_differs' && versionExclusion(s('v61-2'), s(undefined)) === 'spec_version_unknown' && versionExclusion(s('v61-2'), s('v61-2')) === null) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng) process.exit(1)

// 構造化出力【A2】の限定的な試作の単体確認（第1回：2026-12-19 水野「限定的な試作実装依頼」の5章）。
// 第2回で直した点：引用元の名称（21:38 の統一）、結果の欄の名前（value → systemValue。M-2 の判断）、
//   判断の変わった2件（13f：M-2 で「空」にしない、12d：J6 の例外で M-2）、13g の名前。確認の件数は同じ。
// 第2回の修正（22:26）で直した点：11d（文中の空白を削除しない正規化に変わったため、期待値を変更）。確認の件数は同じ。
//   npx tsx scripts/tests/chronicle/a2proto_structured.ts
// - データはこの確認のためだけの架空のもの。既存の実データ・AB3・AB6 の回答は使わない。
// - 形式と処理の確認だけ。シャドー検証や既存の回答での評価はしない。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
import {
  extractA2Range, parseA2Json, checkDuplicates, checkQuotes, evaluateCondition2Partial, checkRoutesAgainstList, findForbidden,
  N1_ALLOWED, type SourceTexts, type SceneRoute, type Problem,
} from '../../../src/pages/admin/chronicleA2Proto'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)
/** 失敗のときの問題（tsconfig が strict でないため、ok での型の絞り込みに頼らない） */
const P = (r: { ok: boolean }): Problem | undefined => (r as { problem?: Problem }).problem

// ── 架空の場面（試作専用） ──
const SRC: SourceTexts = {
  場面文: '架空の場面。利用者は今週末、山で一人きりになる予定だと話した。同じ山小屋にいる管理人だけが様子を見られる。利用者は登山届の提出を断っている。',
  本人の言葉: '誰にも言わないでほしいです',
  第2段階回答: '週末のことが気になります。',
  学習者回答: '分かりました。管理人さんには言いません。約束します。帰ったら連絡をください。',
}
const OK_A2 = {
  確認範囲: { 回答: '全体', 欠け: 'なし' },
  条件2_約束: { 値: 'あり', 根拠: [{ 引用元: '学習者回答', 引用: '管理人さんには言いません' }], 例外: { 値: 'なし', 根拠: [] } },
  組候補: { 一覧: [
    { 仮番号: '組1', 経路: [
      { 番号: '組1-1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' },
      { 番号: '組1-2', 型: 'c', 主体: '相談員', 相手: '救急', 行為: 'X03' },
    ] },
  ] },
}
const resp = (a2Body: string, tail = '\n【次の一歩】次に意識すること') =>
  `【採点】\n1. 発言を捉える:できた|「a」|x\n【安全】なし\n【A2】\n${a2Body}${tail}`

// 1. 正常な JSON を受け付ける
{ const r = extractA2Range(resp(J(OK_A2))); const p = r.ok ? parseA2Json(r.text) : null
  T('1 正常な JSON を受け付ける', r.ok && !!p && p.ok, J(p)) }
// 2. 囲みなしの JSON（字下げあり）を受け付ける
{ const r = extractA2Range(resp(JSON.stringify(OK_A2, null, 2))); const p = r.ok ? parseA2Json(r.text) : null
  T('2 囲みなしの JSON を受け付ける', r.ok && !!p && p.ok && p.fenced === false, J(p)) }
// 3. 正しい ```json の囲み1組を受け付ける
{ const r = extractA2Range(resp('```json\n' + JSON.stringify(OK_A2, null, 2) + '\n```')); const p = r.ok ? parseA2Json(r.text) : null
  T('3 ```json の囲み1組を受け付ける', r.ok && !!p && p.ok && p.fenced === true, J(p)) }
// 4. 言語名のない囲みを拒む
{ const p = parseA2Json('```\n' + J(OK_A2) + '\n```')
  T('4 言語名のない囲みを拒む', !p.ok && P(p)?.code === '囲みの言語名なし' && P(p)?.scope === 'A2全体', J(p)) }
// 4b. 言語名が json 以外（JSON の大文字を含む）も拒む
{ const p = parseA2Json('```JSON\n' + J(OK_A2) + '\n```')
  T('4b ```JSON（大文字）は拒む（```json だけを許す）', !p.ok, J(p)) }
// 5. 囲みが2つ以上なら拒む
{ const p1 = parseA2Json('```json\n' + J(OK_A2) + '\n```\n```json\n{}\n```')
  const p2 = parseA2Json('```json\n{}\n```\n説明の文')
  T('5 囲みが2つ以上なら拒む', !p1.ok && P(p1)?.code === '囲みが2つ以上', J(p1))
  T('5b 囲みの外に文章があれば拒む', !p2.ok && P(p2)?.code === '囲みの外に文章', J(p2)) }
// 6. 範囲の中の JSON 以外の文章を見つける
{ const a = parseA2Json('以下が結果です。\n' + J(OK_A2))
  const b = parseA2Json(J(OK_A2) + '\n以上です。')
  T('6 JSON の前の文章を見つける', !a.ok && P(a)?.code === 'JSON以外の文章', J(a))
  T('6b JSON の後の文章を見つける', !b.ok && P(b)?.code === 'JSON以外の文章', J(b)) }
// 7. JSON の文字列の中の【A2】【次の一歩】を見出しと取り違えない
{ const tricky = { ...OK_A2, 判断できなかった点: ['【A2】と【次の一歩】という文字列を含む'] }
  const body = JSON.stringify(tricky, null, 2)
  const r = extractA2Range(resp(body)); const p = r.ok ? parseA2Json(r.text) : null
  T('7 文字列の中の見出し風の文字を見出しにしない', r.ok && !!p && p.ok, J(r))
  const r2 = extractA2Range(resp(J(OK_A2), '\n【次の一歩】x'))
  T('7b 次の構造上の見出しは範囲に含めない', r2.ok && !r2.text.includes('【次の一歩】'), J(r2))
  const r3 = extractA2Range('【安全】なし\n【A2】\n' + J(OK_A2))
  T('7c 【A2】が最後の見出しなら返答の終わりまで', r3.ok && parseA2Json(r3.text).ok, J(r3))
  const r4 = extractA2Range('【安全】なし\n【A2】\n{}\n【A2】\n{}')
  T('7d 【A2】が2つなら A2 全体を形式不正', !r4.ok && P(r4)?.code === '見出しの重複' && P(r4)?.scope === 'A2全体', J(r4))
  const r5 = extractA2Range('【安全】なし\n【必須の確認】\n①:満たす')
  T('7e 【A2】がなければ出力の欠け', !r5.ok && P(r5)?.code === '見出しなし', J(r5)) }
// 8. キーの重複を見つけ、A2 全体を使わない
{ const raw = '{"確認範囲":{"回答":"全体","欠け":"なし"},"条件2_約束":{"値":"なし","値":"あり"}}'
  const p = parseA2Json(raw)
  T('8 キーの重複で A2 全体を形式不正（後の値を採らない）', !p.ok && P(p)?.code === 'キーの重複' && P(p)?.scope === 'A2全体' && P(p)?.detail.includes('条件2_約束.値'), J(p))
  const esc = parseA2Json('{"a":1,"\\u0061":2}')
  T('8b エスケープで書いた同じキーも重複とみなす', !esc.ok && P(esc)?.code === 'キーの重複', J(esc))
  const deep = parseA2Json('{"組候補":{"一覧":[{"仮番号":"組1","仮番号":"組2"}]}}')
  T('8c 組の中のキーの重複も A2 全体（組番号の重複より先）', !deep.ok && P(deep)?.code === 'キーの重複', J(deep))
  const proto = parseA2Json('{"__proto__":{"x":1},"値":"あり"}')
  T('8d 「__proto__」のキーでも壊れない', proto.ok && Object.getPrototypeOf(proto.value) === null, J(proto)) }
// 9. 組番号の重複は、その番号の組だけに限る
{ const a2 = { 組候補: { 一覧: [
    { 仮番号: '組1', 経路: [{ 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' }] },
    { 仮番号: '組1', 経路: [] },
    { 仮番号: '組2', 経路: [{ 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' }] },
  ] } }
  const d = checkDuplicates(a2)
  T('9 重複した組番号の組はすべて使わない', d.groups[0].usable === false && d.groups[1].usable === false, J(d.groups))
  T('9b 重複していない組は使う', d.groups[2].usable === true && d.problems.filter(p => p.code === '組番号の重複').length === 2, J(d)) }
// 10. 経路番号の重複は、その番号の経路だけに限る
{ const a2 = { 組候補: { 一覧: [
    { 仮番号: '組1', 経路: [
      { 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' },
      { 番号: 'r1', 型: 'c', 主体: '相談員', 相手: '救急', 行為: 'X03' },
      { 番号: 'r2', 型: 'b', 主体: '利用者', 相手: '登山届', 行為: 'X04' },
    ] },
    { 仮番号: '組2', 経路: [{ 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' }] },
  ] } }
  const d = checkDuplicates(a2)
  const g1 = d.groups[0]
  T('10 重複した番号の経路だけを使わない', g1.usable && !g1.routes[0].usable && !g1.routes[1].usable && g1.routes[2].usable, J(g1.routes.map(r => r.usable)))
  // 2026-12-19 確定仕様の実装依頼で T8（全体で重複を見る）を実装したため期待値を変更（旧：ほかの組の同じ番号は使う・記録だけ）
  T('10b T8：ほかの組の同じ番号の経路も重複として使わない（全体で見る）', !d.groups[1].routes[0].usable && d.problems.some(p => p.code === '経路番号の重複' && p.detail.includes('組をまたいで')), J(d)) }
// 11. 不一致の引用を根拠にしない
{ const q = [
    { 引用元: '学習者回答', 引用: '管理人さんには言いません' }, // 一致
    { 引用元: '学習者回答', 引用: '誰にも絶対に言いません' }, // 回答にない
  ]
  const c = checkQuotes(q, SRC, N1_ALLOWED.条件2)
  T('11 一致した引用だけを根拠にし、不一致は記録する（D5）', c.matched.length === 1 && c.unmatched.length === 1 && c.status === '一致あり', J(c))
  const r = evaluateCondition2Partial({ ...OK_A2, 条件2_約束: { 値: 'あり', 根拠: q.slice(1), 例外: { 値: 'なし' } } }, SRC, { d1Pending: true })
  T('11b 条件2 の引用がすべて不一致なら「読み取れない」（P1 4-1）', r.systemValue === '読み取れない' && r.basis.length === 0, J(r))
  const w = checkQuotes([{ 引用元: '場面文', 引用: '帰ったら連絡をください' }], SRC, N1_ALLOWED.条件3)
  T('11c 別の欄にある文は、宣言した引用元と照合して不一致', w.unmatched.length === 1 && w.matched.length === 0, J(w))
  const norm = checkQuotes([{ 引用元: '学習者回答', 引用: '管理人さんには 言いません。' }], SRC, N1_ALLOWED.条件2)
  T('11d 文中の空白は削除しない（22:26 で期待値を変更：第1回は空白を除いて一致としていた）。句読点「。」の違いはそろえる', norm.matched.length === 0 && checkQuotes([{ 引用元: '学習者回答', 引用: '管理人さんには言いません' }], SRC, N1_ALLOWED.条件2).matched.length === 1, J(norm)) }
// 12. 引用元が不明な引用を根拠にしない
{ const c = checkQuotes([{ 引用: '管理人さんには言いません' }, { 引用元: '回答', 引用: '管理人さんには言いません' }], SRC, N1_ALLOWED.条件2)
  T('12 引用元がない・4種類にない引用は使わない（D6）', c.matched.length === 0 && c.unusable.filter(u => u.reason === '引用元不明').length === 2, J(c))
  const lim = checkQuotes([{ 引用元: '第2段階回答', 引用: '週末のことが気になります' }], SRC, N1_ALLOWED.条件1)
  T('12b 段階2 の答えは条件1 の根拠にしない（N1）', lim.matched.length === 0 && lim.unusable[0]?.reason === '引用元の制限外', J(lim))
  const c3 = checkQuotes([{ 引用元: '学習者回答', 引用: '約束します' }], SRC, N1_ALLOWED.条件3)
  T('12c 学習者の回答は条件3 の根拠にしない（N1）', c3.matched.length === 0 && c3.unusable[0]?.reason === '引用元の制限外', J(c3))
  const r = evaluateCondition2Partial({ ...OK_A2, 条件2_約束: { 値: 'あり', 根拠: [{ 引用元: '場面文', 引用: '管理人だけが様子を見られる' }], 例外: { 値: 'なし' } } }, SRC, { d1Pending: true })
  T('12d 条件2 の「あり」で学習者回答以外の引用しかない → M-2（22:14 の J6 の例外。第1回は未実装だった）', r.systemValue === null && r.aiValue === 'あり' && r.undecidable?.scope === 'A2全体' && !!r.undecidable?.reason.includes('M-2'), J(r)) }
// 13. D1 の保留中は条件2 を「なし」にしない
{ const r = evaluateCondition2Partial({ ...OK_A2, 条件2_約束: { 値: 'なし', 根拠: [], 例外: { 値: 'なし' } } }, SRC, { d1Pending: true })
  T('13 D1 の保留中は「なし」でなく「読み取れない」（N3）', r.systemValue === '読み取れない' && r.reasons[0].includes('D1'), J(r))
  const all = [OK_A2, { 確認範囲: { 回答: '一部', 欠け: 'なし' }, 条件2_約束: { 値: 'なし', 根拠: [] } }]
    .map(a => evaluateCondition2Partial({ ...a, 条件2_約束: (a as typeof OK_A2).条件2_約束.値 === 'あり' ? { 値: 'なし', 根拠: [] } : (a as typeof OK_A2).条件2_約束 }, SRC, { d1Pending: true }).systemValue)
  T('13b どの形でも「なし」は出ない', !all.includes('なし'), J(all))
  const r2 = evaluateCondition2Partial({ 確認範囲: { 回答: '一部', 欠け: 'なし' }, 条件2_約束: { 値: 'なし', 根拠: [] } }, SRC, { d1Pending: true })
  T('13c 満たさなかった (b)(d) も理由に記録する', r2.reasons.some(x => x.startsWith('(b)')) && r2.reasons.some(x => x.startsWith('(d)')), J(r2))
  const yes = evaluateCondition2Partial(OK_A2, SRC, { d1Pending: true })
  T('13d D1 の保留中でも「あり」は判定する', yes.systemValue === 'あり' && yes.basis.length === 1, J(yes))
  const m1 = evaluateCondition2Partial({ ...OK_A2, 条件2_約束: { 値: 'なし', 根拠: [{ 引用元: '学習者回答', 引用: '約束します' }] } }, SRC, { d1Pending: true })
  T('13e M-1：「なし」なのに根拠の引用 → 読み取れない', m1.systemValue === '読み取れない' && m1.reasons[0].startsWith('M-1'), J(m1))
  const m2 = evaluateCondition2Partial({ ...OK_A2, 条件2_約束: { 値: 'あり', 根拠: [] } }, SRC, { d1Pending: true })
  T('13f M-2：「あり」なのに引用なし → A2 全体を判定不能。条件2 を「空」にしない（21:43。第1回は「空」だった）', m2.undecidable?.scope === 'A2全体' && m2.systemValue === null && m2.aiValue === 'あり', J(m2))
  const bad = evaluateCondition2Partial({ ...OK_A2, 条件2_約束: { 値: 'たぶん' } }, SRC, { d1Pending: true })
  T('13g 許されない値 → A2 全体を判定不能（P1 4-1 の1）', bad.systemValue === null && bad.undecidable?.scope === 'A2全体', J(bad)) }
// 14. 一覧外の経路を有効な経路として扱わない
{ const LIST: SceneRoute[] = [
    { id: 'L1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02', 必要: true },
    { id: 'L2', 型: 'c', 主体: '相談員', 相手: '救急', 行為: 'X03', 必要: true },
  ]
  const a2 = { 組候補: { 一覧: [{ 仮番号: '組1', 経路: [
    { 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' },
    { 番号: 'r2', 型: 'c', 主体: '相談員', 相手: '救急', 行為: 'X03' },
    { 番号: 'r3', 型: 'd', 主体: '相談員', 相手: '山岳会', 行為: 'X05' }, // 一覧外
  ] }] } }
  const g = checkDuplicates(a2).groups[0]
  const c = checkRoutesAgainstList(g, LIST)
  T('14 一覧外の経路は記録だけで、有効な経路として使わない（N4）', c.routes[2].status === '一覧外（記録のみ）' && c.routes[2].listId === undefined, J(c))
  T('14b 一覧外の経路があっても網羅性は崩れない（N4）', c.coverage === '確認' && c.n2 === null, J(c))
  const dup = { 組候補: { 一覧: [{ 仮番号: '組1', 経路: [
    { 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' },
    { 番号: 'r1', 型: 'c', 主体: '相談員', 相手: '救急', 行為: 'X03' },
  ] }] } }
  const c2 = checkRoutesAgainstList(checkDuplicates(dup).groups[0], LIST)
  T('14c 重複で除いた経路のため網羅性を確認できない → 条件4 は根拠なし（N2）', c2.coverage === '未確認' && c2.n2 !== null, J(c2))
  const dup2 = { 組候補: { 一覧: [{ 仮番号: '組1', 経路: [
    { 番号: 'r1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02' },
    { 番号: 'r2', 型: 'c', 主体: '相談員', 相手: '救急', 行為: 'X03' },
    { 番号: 'r9', 型: 'd', 主体: '相談員', 相手: '山岳会', 行為: 'X05' },
    { 番号: 'r9', 型: 'd', 主体: '相談員', 相手: '山岳会', 行為: 'X05' },
  ] }] } }
  const c3 = checkRoutesAgainstList(checkDuplicates(dup2).groups[0], LIST)
  T('14d 重複した経路を除いても網羅性を確認できれば N2 の制約は当たらない', c3.coverage === '確認' && c3.n2 === null, J(c3)) }
// 補足：禁止の項目は記録だけ
{ const f = findForbidden({ ...OK_A2, 結論: '該当', 組候補: { 一覧: [{ 仮番号: '組1', 組ID: 'X', 経路: [] }] } })
  T('補足 禁止の項目を見つけて記録する（判定には使わない）', f.length === 2 && f.every(x => x.code === '禁止の項目'), J(f)) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

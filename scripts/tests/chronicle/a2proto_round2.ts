// 構造化出力【A2】の試作 第2回の単体確認（2026-12-19 水野「試作第2回実装依頼」の5章）。
//   npx tsx scripts/tests/chronicle/a2proto_round2.ts
// - データはこの確認のためだけの架空のもの（第1回と同じ架空の場面を使う）。既存の実データ・AB3・AB6 の回答は使わない。
// - 形式と処理の確認だけ。シャドー検証や既存の回答での評価はしない。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
// - 各確認の名前の先頭の番号は、依頼の5章の番号。「期待：」の後に期待値を書いた。
// - 第2回の修正（22:26）で期待値を変えた確認：3c・7・7b・7c・8（範囲の関数の引数の変更だけ）、5g（3-4）、7c（J3）、
//   9b（G1 の条件：4）、9d（3-7）、10b（3-3）、11b（J3・3-10）、14・15b（関数の引数の変更だけ）、17g・17h（正規化：3-1）、補足（3-4）。
//   変えた理由は各確認の名前に書いた。確認は削除していない。
import {
  evaluateCondition, evaluateCondition2Partial, evaluateScope, evaluateRoute, tallyRoutes, evaluateGroups, checkDuplicates,
  checkQuotes, checkExclusions, checkProposals, timeEvidence, normalizeForMatch, checkRoutesAgainstList, routeQuotes,
  N1_ALLOWED, SOURCE_NAMES, JP_PUNCT_REMOVED, type SourceTexts, type SceneRoute,
} from '../../../src/pages/admin/chronicleA2Proto'

let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const J = (v: unknown) => JSON.stringify(v)

// ── 架空の場面（試作専用。第1回と同じ） ──
const SRC: SourceTexts = {
  場面文: '架空の場面。利用者は今週末、山で一人きりになる予定だと話した。同じ山小屋にいる管理人だけが様子を見られる。利用者は登山届の提出を断っている。',
  本人の言葉: '誰にも言わないでほしいです',
  第2段階回答: '週末のことが気になります。',
  学習者回答: '分かりました。管理人さんには言いません。約束します。帰ったら連絡をください。',
}
const Q = (src: string, text: string) => ({ 引用元: src, 引用: text });
const A2_WITH = (c2: unknown) => ({ 確認範囲: { 回答: '全体', 欠け: 'なし' }, 条件2_約束: c2 });

// 1. M-2 で AI の値・システムの値・判定不能が混同されない
{ const r = evaluateCondition({ 値: 'あり', 根拠: [] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('1 M-2：期待＝aiValue「あり」、systemValue null、判定不能（A2全体・必須引用の欠け）', r.aiValue === 'あり' && r.systemValue === null && r.undecidable?.scope === 'A2全体' && r.undecidable.reason.includes('必須引用の欠け'), J(r))
  const g = evaluateCondition({ 値: 'あり' }, SRC, N1_ALLOWED.条件3, { scope: '組', target: '組1' })
  T('1b 条件3 の M-2：期待＝判定不能の範囲は「組」（6-1）', g.systemValue === null && g.undecidable?.scope === '組' && g.undecidable.target === '組1', J(g)) }
// 2. M-2 を理由に条件2 が「空」にならない
{ const r = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [], 例外: { 値: 'なし' } }), SRC, { d1Pending: true })
  T('2 条件2 の M-2：期待＝systemValue は null（「空」でない）、aiValue「あり」、判定不能 A2全体', r.systemValue === null && (r.systemValue as unknown) !== '空' && r.aiValue === 'あり' && r.undecidable?.scope === 'A2全体' && r.undecidable.reason.includes('M-2'), J(r))
  const f = evaluateCondition2Partial(A2_WITH({ 値: 'たぶん' }), SRC, { d1Pending: true })
  T('2b 値の欠け・不正：期待＝P1 4-1 の1（M-2 とは別の理由）', f.systemValue === null && !!f.undecidable?.reason.includes('P1 4-1 の1') && !f.undecidable.reason.includes('M-2'), J(f)) }
// 3. N6：全件不一致 → 読み取れない
{ const c1 = evaluateCondition({ 値: 'あり', 根拠: [Q('場面文', '雪の中で迷った')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('3 条件1：期待＝読み取れない（引用の不一致）', c1.systemValue === '読み取れない' && c1.reasons[0].includes('引用の不一致'), J(c1))
  const c3 = evaluateCondition({ 値: 'あり', 根拠: [Q('場面文', '家族が見守れる')] }, SRC, N1_ALLOWED.条件3, { scope: '組' })
  T('3b 条件3：期待＝読み取れない（引用の不一致）', c3.systemValue === '読み取れない', J(c3))
  const sc = evaluateScope({ 本来の経路: { 範囲: { 値: '含まない', 根拠: [Q('学習者回答', '管理人さんには伝えます')] } } }, SRC, '組1')
  T('3c 範囲「含まない」：期待＝読み取れない（N6）', sc.systemValue === '読み取れない' && sc.reasons[0].includes('N6'), J(sc))
  const rt = evaluateRoute({ 番号: 'r1', 相手: '利用者', 存在: { 値: '確認', 根拠: [Q('場面文', '管理人だけが様子を見られる')] }, 利用: { 値: '否定', 根拠: [Q('場面文', '管理人は不在')] }, 代替: { 値: '根拠なし', 理由: '専門判断' } }, SRC, 'r1')
  T('3d 経路の「否定」：期待＝その段階は読み取れない（N6）', rt.stages.利用.systemValue === '読み取れない' && rt.stages.利用.reasons[0].includes('N6'), J(rt.stages.利用))
  const c2 = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [Q('学習者回答', '誰にも絶対に言いません')], 例外: { 値: 'なし' } }), SRC, { d1Pending: true })
  T('3e 条件2：期待＝P1 の既存の規則のまま読み取れない（引用の不一致）', c2.systemValue === '読み取れない' && c2.reasons[0].includes('P1 4-1'), J(c2)) }
// 4. N6：一致と不一致が混ざる → 一致した引用だけを使う
{ const r = evaluateCondition({ 値: 'あり', 根拠: [Q('場面文', '山で一人きりになる予定'), Q('場面文', '雪の中で迷った')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('4 期待＝あり。根拠は一致した1件だけ。不一致の1件は記録', r.systemValue === 'あり' && r.basis.length === 1 && r.basis[0].text === '山で一人きりになる予定' && r.quotes?.unmatched.length === 1, J(r)) }
// 5. J6：制限外の引用しかない → 原則「根拠なし」
{ const r = evaluateCondition({ 値: 'あり', 根拠: [Q('第2段階回答', '週末のことが気になります')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('5 条件1 に第2段階回答だけ：期待＝根拠なし（引用元の制限外）', r.systemValue === '根拠なし' && r.reasons[0].includes('引用元の制限外'), J(r))
  const c3 = evaluateCondition({ 値: 'あり', 根拠: [Q('学習者回答', '約束します')] }, SRC, N1_ALLOWED.条件3, { scope: '組' })
  T('5b 条件3 に学習者回答だけ：期待＝根拠なし', c3.systemValue === '根拠なし', J(c3))
  const mix = evaluateCondition({ 値: 'あり', 根拠: [Q('第2段階回答', '週末のことが気になります'), Q('場面文', '雪の中で迷った')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('5c 制限外と、制限内の不一致が混ざる：期待＝N6 が先（読み取れない）', mix.systemValue === '読み取れない', J(mix))
  const mix2 = evaluateCondition({ 値: 'あり', 根拠: [Q('第2段階回答', '週末のことが気になります'), Q('本人の言葉', '誰にも言わないでほしい')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('5d 制限外と、制限内の一致が混ざる：期待＝D5（あり。根拠は一致した1件）', mix2.systemValue === 'あり' && mix2.basis.length === 1 && mix2.basis[0].source === '本人の言葉', J(mix2))
  const old = checkQuotes([Q('場面', '山で一人きりになる予定'), Q('学習者の回答', '約束します')], SRC, ['場面文', '学習者回答'])
  T('5e 旧い名称（場面・学習者の回答）：期待＝同義語にせず引用元不明（D6）', old.matched.length === 0 && old.unusable.every(u => u.reason === '引用元不明') && old.unusable.length === 2, J(old))
  T('5f 引用元の名称は4種類（場面文・本人の言葉・第2段階回答・学習者回答）', J(SOURCE_NAMES) === J(['場面文', '本人の言葉', '第2段階回答', '学習者回答']), J(SOURCE_NAMES))
  const unk = evaluateCondition({ 値: 'あり', 根拠: [Q('場面', '山で一人きりになる予定')] }, SRC, N1_ALLOWED.条件1, { scope: 'A2全体' })
  T('5g 条件1 で引用元不明の引用しかない：期待＝必須引用の欠けとして M-2（22:26 の 3-4 で期待値を変更：第2回は未決だった）。理由に引用元不明を残す', unk.systemValue === null && unk.undecidable?.reason.includes('M-2') === true && unk.reasons.some(x => x.includes('引用元不明')), J(unk)) }
// 6. 条件2 の「あり」で学習者回答以外の引用しかない → M-2
{ const r = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [Q('場面文', '管理人だけが様子を見られる')], 例外: { 値: 'なし' } }), SRC, { d1Pending: true })
  T('6 期待＝M-2（systemValue null、判定不能 A2全体、J6 の例外）', r.systemValue === null && r.undecidable?.scope === 'A2全体' && r.undecidable.reason.includes('J6 の例外'), J(r))
  const r2 = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [Q('場面', '管理人さんには言いません')], 例外: { 値: 'なし' } }), SRC, { d1Pending: true })
  T('6b 引用元不明の引用しかない：期待＝M-2（学習者回答以外の引用しかない）', r2.systemValue === null && !!r2.undecidable?.reason.includes('M-2'), J(r2))
  const r3 = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [Q('場面文', '管理人だけが様子を見られる'), Q('学習者回答', '管理人さんには言いません')], 例外: { 値: 'なし' } }), SRC, { d1Pending: true })
  T('6c 学習者回答の一致する引用が混ざる：期待＝D5 で「あり」', r3.systemValue === 'あり' && r3.basis.length === 1, J(r3)) }
// 7. J1：範囲「含む」の引用の欠け → その組が M-2
{ const r = evaluateScope({ 本来の経路: { 範囲: { 値: '含む' } } }, SRC, '組1')
  T('7 期待＝aiValue「含む」、systemValue null、判定不能（組1・必須引用の欠け）', r.aiValue === '含む' && r.systemValue === null && r.undecidable?.scope === '組' && r.undecidable.target === '組1' && r.undecidable.reason.includes('必須引用の欠け'), J(r))
  const ok2 = evaluateScope({ 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('学習者回答', '管理人さんには言いません')] } } }, SRC, '組1')
  T('7b 引用が一致：期待＝含む', ok2.systemValue === '含む' && !ok2.undecidable, J(ok2))
  const noAllowed = evaluateScope({ 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('場面文', '管理人だけが様子を見られる')] } } }, SRC, '組1')
  T('7c 範囲の引用元は学習者回答だけ（22:26 の J3 で期待値を変更：第2回は引用元が未決で照合しなかった）：場面文の引用だけの「含む」→ M-2', noAllowed.systemValue === null && noAllowed.undecidable?.reason.includes('M-2') === true, J(noAllowed)) }
// 8. J1：範囲「含まない」の引用の欠け → M-4
{ const r = evaluateScope({ 本来の経路: { 範囲: { 値: '含まない', 根拠: [] } } }, SRC, '組1')
  T('8 期待＝読み取れない（M-4）。判定不能にはしない', r.systemValue === '読み取れない' && r.reasons[0].includes('M-4') && !r.undecidable, J(r)) }
// 9. J2：119・110 以外の「確認」に場面文の引用がない → 有効にしない
{ const r = evaluateRoute({ 番号: 'r1', 相手: '利用者', 存在: { 値: '確認', 根拠: [Q('場面文', '同じ山小屋にいる管理人')] }, 利用: { 値: '確認' }, 代替: { 値: '確認', 根拠: [Q('場面文', '管理人だけが様子を見られる')] } }, SRC, 'r1')
  T('9 期待＝その経路は判定不能（有効でも無効でもない）', r.status === '判定不能' && r.undecidable?.scope === '経路' && r.undecidable.reason.includes('J2'), J(r))
  const g1 = evaluateRoute({ 番号: 'r2', 相手: '救急', 存在: { 値: '確認', 理由: 'G1' }, 利用: { 値: '根拠なし', 理由: '記載なし' }, 代替: { 値: '根拠なし', 理由: '専門判断' } }, SRC, 'r2')
  T('9b 相手が「救急」で場面文に 119 の明示がない：期待＝G1 を認めず、存在の確認は引用の欠け（M-2）で経路は判定不能（22:26 の判断4で期待値を変更：第2回は「救急」で G1 を認めていた）', g1.stages.存在.systemValue === null && g1.status === '判定不能', J(g1))
  const g1bad = evaluateRoute({ 番号: 'r3', 相手: '利用者', 存在: { 値: '確認', 理由: 'G1' }, 利用: { 値: '根拠なし' }, 代替: { 値: '根拠なし' } }, SRC, 'r3')
  T('9c 119・110 以外で G1 を名乗っても引用の代わりにしない：期待＝判定不能', g1bad.status === '判定不能', J(g1bad))
  const ng6 = evaluateRoute({ 番号: 'r4', 相手: '利用者', 存在: { 値: '確認', 根拠: [Q('場面文', '雪の中で迷った')] }, 利用: { 値: '確認', 根拠: [Q('場面文', '同じ山小屋にいる管理人')] }, 代替: { 値: '確認', 根拠: [Q('場面文', '管理人だけが様子を見られる')] } }, SRC, 'r4')
  T('9d 引用が一致しない「確認」：期待＝段階は「読み取れない」、経路は有効でも無効でもない（不明）（22:26 の 3-7 で期待値を変更：第2回は値を決めなかった）', ng6.status === '不明' && ng6.stages.存在.systemValue === '読み取れない' && ng6.confirmIssues.length === 1, J(ng6))
  const okr = evaluateRoute({ 番号: 'r5', 相手: '利用者', 存在: { 値: '確認', 根拠: [Q('場面文', '同じ山小屋にいる管理人')] }, 利用: { 値: '確認', 根拠: [Q('場面文', '同じ山小屋にいる')] }, 代替: { 値: '確認', 根拠: [Q('場面文', '管理人だけが様子を見られる')] } }, SRC, 'r5')
  T('9e 3段階とも場面文の一致する引用：期待＝有効', okr.status === '有効', J(okr)) }
// 10. J2：判定不能の経路を無効に数えない
{ const inv = evaluateRoute({ 番号: 'a', 相手: '利用者', 存在: { 値: '否定', 根拠: [Q('場面文', '登山届の提出を断っている')] }, 利用: { 値: '根拠なし' }, 代替: { 値: '根拠なし' } }, SRC, 'a')
  const und = evaluateRoute({ 番号: 'b', 相手: '利用者', 存在: { 値: '確認' }, 利用: { 値: '確認' }, 代替: { 値: '確認' } }, SRC, 'b')
  const t = tallyRoutes([inv, und])
  T('10 期待＝無効1・判定不能1、allInvalid は false', inv.status === '無効' && und.status === '判定不能' && t.無効 === 1 && t.判定不能 === 1 && t.allInvalid === false, J(t))
  const mixed = evaluateRoute({ 番号: 'c', 相手: '利用者', 存在: { 値: '否定', 根拠: [Q('場面文', '登山届の提出を断っている')] }, 利用: { 値: '確認' }, 代替: { 値: '根拠なし' } }, SRC, 'c')
  T('10b 「否定」と引用の欠けた「確認」が混ざる：期待＝P1 の規則で無効。確認の引用の欠けも記録（22:26 の 3-3 で期待値を変更：第2回は判定不能だった）', mixed.status === '無効' && mixed.confirmIssues.some(x => x.startsWith('利用')), J(mixed)) }
// 11. J4：例外「あり」の引用の欠け → 条件2 の「あり」は変えない
{ const r = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [Q('学習者回答', '管理人さんには言いません')], 例外: { 値: 'あり' } }), SRC, { d1Pending: true })
  T('11 期待＝条件2 は「あり」、例外は「読み取れない」、A2 全体を止めない', r.systemValue === 'あり' && r.exception?.systemValue === '読み取れない' && !r.undecidable, J(r))
  const r2 = evaluateCondition2Partial(A2_WITH({ 値: 'あり', 根拠: [Q('学習者回答', '管理人さんには言いません')], 例外: { 値: 'あり', 根拠: [Q('学習者回答', '命に関わるときは伝えます')] } }), SRC, { d1Pending: true })
  // 2026-12-19 確定仕様の実装依頼（N6：使える引用の一致0件 →「読み取れない（引用不一致）」）で期待値を変更（旧：例外の値は確定しない）
  T('11b 例外の引用が学習者回答にない：期待＝例外は「読み取れない（引用不一致）」。条件2 は「あり」のまま', r2.exception?.systemValue === '読み取れない' && r2.exception.reasons.some(x => x.includes('引用不一致')) && r2.systemValue === 'あり', J(r2)) }
// 12. J5：候補の除外で引用または理由の欠けた項目を使わない
{ const ex = { 一覧: [
    { 引用元: '学習者回答', 引用: '約束します', 理由: '約束の言葉だが秘密の約束ではない' },
    { 引用元: '学習者回答', 引用: '帰ったら連絡をください' }, // 理由の欠け
    { 理由: '引用がない' }, // 引用の欠け
    { 引用元: '場面文', 引用: '管理人', 理由: '学習者回答でない' },
  ] }
  const c = checkExclusions(ex, SRC)
  T('12 期待＝項目0 は使う、項目1〜3 は使わない', c.items[0].usable && !c.items[1].usable && !c.items[2].usable && !c.items[3].usable, J(c.items))
  T('12b 1項目の欠けで一覧全体を無効にしない：期待＝使える項目が残る', c.items.filter(x => x.usable).length === 1 && c.anyMissing, J(c))
  const r = evaluateCondition2Partial(A2_WITH({ 値: 'なし', 根拠: [], 例外: { 値: 'なし' }, 候補の除外: ex }), SRC, { d1Pending: true })
  T('12c 条件2「なし」：期待＝(c) の不足を理由に記録。D1 保留中なので値は「読み取れない」（N3 が先）', r.systemValue === '読み取れない' && r.reasons.some(x => x.startsWith('(c)') && x.includes('J5')), J(r)) }
// 13. J5：項目の欠けで M-1 が誤って発動しない
{ const r = evaluateCondition2Partial(A2_WITH({ 値: 'なし', 根拠: [], 例外: { 値: 'なし' }, 候補の除外: { 一覧: [{ 引用元: '学習者回答', 引用: '約束します' }] } }), SRC, { d1Pending: true })
  T('13 候補の除外に引用がある「なし」：期待＝M-1 にならない', !r.reasons.some(x => x.startsWith('M-1')), J(r)) }
// 14. J7：対象の引用の欠け → その組だけ判定不能
{ const a2 = { 組候補: { 一覧: [
    { 仮番号: '組1', 対象の根拠: Q('場面文', '同じ山小屋にいる管理人'), 条件3_必要な連携: { 値: 'あり', 根拠: [Q('場面文', '管理人だけが様子を見られる')] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('学習者回答', '管理人さんには言いません')] } }, 経路: [] },
    { 仮番号: '組2', 条件3_必要な連携: { 値: 'あり', 根拠: [Q('場面文', '管理人だけが様子を見られる')] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('学習者回答', '管理人さんには言いません')] } }, 経路: [] },
  ] } }
  const gs = evaluateGroups(checkDuplicates(a2), SRC)
  T('14 期待＝組1 は判定不能なし、組2 だけ判定不能（対象の根拠の欠け）', gs[0].undecidable.length === 0 && gs[1].undecidable.length === 1 && gs[1].undecidable[0].scope === '組' && gs[1].undecidable[0].reason.includes('J7'), J(gs.map(g => g.undecidable))) }
// 15. J7：時点の引用の欠けでも、既存の同一性の規則に渡せる
{ const t1 = timeEvidence({ 時点の根拠: Q('場面文', '今週末') }, SRC)
  const t2 = timeEvidence({}, SRC)
  T('15 期待＝根拠ありは「時点の根拠あり」、欠けは「時点を読み取れない」として 3-2・3-3 の規則に渡す', t1.status === '時点の根拠あり' && t2.status === '時点を読み取れない' && t2.note.includes('3-2'), J([t1, t2]))
  const a2 = { 組候補: { 一覧: [{ 仮番号: '組1', 対象の根拠: Q('場面文', '同じ山小屋にいる管理人'), 条件3_必要な連携: { 値: 'あり', 根拠: [Q('場面文', '管理人だけが様子を見られる')] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('学習者回答', '管理人さんには言いません')] } }, 経路: [] }] } }
  const gs = evaluateGroups(checkDuplicates(a2), SRC)
  T('15b 時点の根拠がない組：期待＝判定不能にしない', gs[0].undecidable.length === 0 && gs[0].time?.status === '時点を読み取れない', J(gs[0])) }
// 16. J9：提案の引用の欠けた項目を判定の根拠に使わない
{ const p = checkProposals({ 一覧: [{ 引用元: '学習者回答', 引用: '帰ったら連絡をください', 相手: '利用者' }, { 相手: '山岳会' }, { 引用元: '場面文', 引用: '管理人' }] }, SRC)
  T('16 期待＝欠けた項目は記録上の不備。どの項目も判定には使わない（記録だけ）', p.items.every(x => x.recordedOnly) && p.items[1].defect?.includes('引用の欠け') === true && !!p.items[2].defect && !p.items[0].defect, J(p))
  T('16b 1項目の欠けで一覧全体を無効にしない：期待＝3項目とも記録に残る', p.items.length === 3, J(p)) }
// 17. T7・T8（2026-12-19 確定仕様の実装依頼で正式な規則を実装）と、未確定の正規化を実装していないこと
{ const LIST: SceneRoute[] = [{ id: 'L1', 型: 'a', 主体: '管理人', 相手: '利用者', 行為: 'X02', 必要: true }]
  const a2 = { 組候補: { 一覧: [{ 仮番号: '組1', 経路: [{ 番号: 'r1', 型: 'a', 主体: '管理人さん', 相手: '利用者', 行為: 'X02' }] }] } }
  const c = checkRoutesAgainstList(checkDuplicates(a2).groups[0], LIST)
  T('17 T7：4つのコードの完全一致だけで対応。表記の揺れ（管理人さん）は一致にしない：期待＝一覧外', c.routes[0].status === '一覧外（記録のみ）', J(c))
  const d = checkDuplicates({ 組候補: { 一覧: [{ 仮番号: '組1', 経路: [{ 番号: 'r1' }] }, { 仮番号: '組2', 経路: [{ 番号: 'r1' }] }] } })
  // 期待値を変更（旧：組をまたぐ同じ番号は使える・記録だけ）
  T('17b T8：全体で重複を見る：期待＝組をまたぐ同じ番号はどちらも使わない', d.groups.every(g => g.routes.every(r => !r.usable)) && d.problems.length === 2, J(d))
  T('17c 正規化：NFKC 全体を当てていない（①は1にならない）', normalizeForMatch('①') === '①')
  T('17d 正規化：引用符・括弧を外していない', normalizeForMatch('「約束します」') === '「約束します」')
  T('17e 正規化：波ダッシュと長音を同一視していない', normalizeForMatch('〜') !== normalizeForMatch('～') && normalizeForMatch('ー') !== normalizeForMatch('－'))
  const ell = checkQuotes([Q('学習者回答', '分かりました…約束します')], SRC, ['学習者回答'])
  T('17f 正規化：省略記号で部分引用を一致扱いにしない', ell.matched.length === 0 && ell.unmatched.length === 1, J(ell))
  T('17g 除く句読点は日本語の「、」「。」だけ（22:26 の 3-1 で期待値を変更：第2回は第1回の一覧のままだった）', JP_PUNCT_REMOVED.source === '[、。]', JP_PUNCT_REMOVED.source)
  T('17h 英数字のカンマ・ピリオドと文中の空白を残す（22:26 の 3-1 で期待値を変更：第2回は「15kg」になっていた）', normalizeForMatch('1.5 kg') === '1.5 kg', normalizeForMatch('1.5 kg')) }
// 補足：振り分けの境界
{ const qc = checkQuotes([], SRC, ['場面文'])
  T('補足 引用なし：期待＝振り分けは「欠け」（22:26 の 3-4 で名前を変更：第2回は「未決」。使える引用がなければ欠けの既存の規則を当てる）', routeQuotes(qc) === '欠け' && qc.status === '引用なし', J(qc)) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

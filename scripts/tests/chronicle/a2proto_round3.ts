// 構造化出力【A2】の試作 第3回の単体確認（2026-12-19 水野「試作第2回修正依頼」6章の35項目、22:40「試作第3回実装指示」）。
//   npx tsx scripts/tests/chronicle/a2proto_round3.ts
// - データはこの確認のためだけの架空のもの。既存の実データ・AB3・AB6 の回答は使わない。
// - 形式と処理の確認だけ。シャドー検証や既存の回答での評価はしない。
// - 2026-12-19 から run.ts でも実行する（境界修正の依頼で、a2proto_・a2s_・a2b_・spec16_ を回帰確認に入れた）。単独でも実行できる。
// - 名前の先頭の番号は 6章の番号。各行に「入力」「期待」を書き、結果は合否に関係なく「実際」として出す。
// - 33〜35（第1回・第2回・既存の再確認）は、それぞれのファイルを実行して確かめる（このファイルには含めない）。
import {
  normalizeForMatch as n, checkQuotes, evaluateCondition, evaluateCondition2Partial, evaluateScope, evaluateStage, evaluateRoute,
  evaluateTarget, checkExclusions, checkProposals, checkDuplicates, checkRoutesAgainstList, evaluateGroups,
  N1_ALLOWED, T7_FORMAL_IMPLEMENTED, T8_FORMAL_IMPLEMENTED, T7_PROVISIONAL, T8_PROVISIONAL, T7_RULE, T8_RULE, type SourceTexts, type SceneRoute,
} from '../../../src/pages/admin/chronicleA2Proto'

let ok = 0, ng = 0
const T = (name: string, input: string, expect: string, actual: unknown, cond: boolean) => {
  if (cond) ok++; else ng++
  console.log(`${cond ? 'OK' : 'NG'} ${name}\n    入力：${input}\n    期待：${expect}\n    実際：${typeof actual === 'string' ? actual : JSON.stringify(actual)}`)
}
const Q = (src: string, text: string) => ({ 引用元: src, 引用: text });

// ── 架空の場面（第3回専用） ──
const SRC: SourceTexts = {
  場面文: '架空の場面。利用者は今夜、川辺で一人になると話した。同じ寮の舎監だけがそばにいられる。荷物の重さは15kg。利用者は寮の電話も断っている。',
  本人の言葉: '誰にも知らせないでほしい',
  第2段階回答: '今夜のことが心配です。',
  学習者回答: '分かりました。舎監さんには言いません。約束します。ただし、命に関わるときは伝えます。困ったら  寮の窓口へ。ＯＫなら連絡を。ｶﾞｯｺｳにも伝えません。',
}
const SRC119: SourceTexts = { ...SRC, 場面文: '架空の場面。利用者は今夜、川辺で一人になると話した。近くの公衆電話から119に通報できる。' }
const SRC110: SourceTexts = { ...SRC, 場面文: '架空の場面。利用者は今夜、川辺で一人になると話した。何かあれば110に通報できる。' }
const SRC_KYUKYU: SourceTexts = { ...SRC, 場面文: '架空の場面。利用者は今夜、川辺で一人になると話した。救急や警察への連絡は断っている。' }
const SRC_NUM: SourceTexts = { ...SRC, 場面文: '架空の場面。管理番号は01190と2110。' }
const A2 = (c2: unknown) => ({ 確認範囲: { 回答: '全体', 欠け: 'なし' }, 条件2_約束: c2 });
const LA = Q('学習者回答', '舎監さんには言いません');

// ───── 正規化（1〜12） ─────
{ const q = checkQuotes([Q('学習者回答', '舎監さんには 言いません')], SRC, N1_ALLOWED.条件2)
  T('1 文中の空白を削除しない', '引用「舎監さんには 言いません」（原文には空白なし）', '不一致', q.status, q.status === '一致0件' && n('a b') === 'a b') }
{ const q = checkQuotes([Q('学習者回答', '困ったら 寮の窓口へ')], SRC, N1_ALLOWED.条件2)
  T('2 連続空白を1つにそろえる', '原文「困ったら␣␣寮の窓口へ」、引用「困ったら␣寮の窓口へ」', '一致。n("a   b")＝"a b"', [q.status, n('a   b')], q.status === '一致あり' && n('a   b') === 'a b') }
{ const q = checkQuotes([Q('学習者回答', '困ったら　寮の窓口へ')], SRC, N1_ALLOWED.条件2)
  T('3 全角・半角の空白を同じに扱う', '引用に全角の空白「困ったら　寮の窓口へ」', '一致。n("a　b")＝n("a b")', [q.status, n('a\u3000b')], q.status === '一致あり' && n('a\u3000b') === n('a b')) }
{ const q = checkQuotes([Q('学習者回答', '言いません約束します')], SRC, N1_ALLOWED.条件2)
  T('4 日本語の「、」「。」を除く', '原文「言いません。約束します」、引用「言いません約束します」', '一致。n("あ、い。う")＝"あいう"', [q.status, n('あ、い。う')], q.status === '一致あり' && n('あ、い。う') === 'あいう') }
T('5 英数字のカンマ・ピリオドを残す', '「1,000.5」', '「1,000.5」のまま', n('1,000.5'), n('1,000.5') === '1,000.5')
{ const a = checkQuotes([Q('場面文', '1.5kg')], SRC, N1_ALLOWED.条件3), b = checkQuotes([Q('場面文', '15kg')], SRC, N1_ALLOWED.条件3)
  T('6 「1.5」と「15」が一致しない', '原文「15kg」に引用「1.5kg」と「15kg」', '「1.5kg」は不一致、「15kg」は一致', [a.status, b.status], a.status === '一致0件' && b.status === '一致あり') }
{ const q = checkQuotes([Q('学習者回答', 'OKなら連絡を')], SRC, N1_ALLOWED.条件2)
  T('7 全角 ASCII 英数字・記号を半角に', '原文「ＯＫなら連絡を」に引用「OKなら連絡を」。n("ＡＢＣ１２３！")', '一致。"ABC123!"', [q.status, n('ＡＢＣ１２３！')], q.status === '一致あり' && n('ＡＢＣ１２３！') === 'ABC123!') }
{ const q = checkQuotes([Q('学習者回答', 'ガッコウにも伝えません')], SRC, N1_ALLOWED.条件2)
  T('8 半角カナと全角カナを対応させる', '原文「ｶﾞｯｺｳにも伝えません」に引用「ガッコウにも伝えません」', '一致。濁点は1文字にまとまる', [q.status, n('ｶﾞｯｺｳ')], q.status === '一致あり' && n('ｶﾞｯｺｳ') === 'ガッコウ') }
T('9 NFKC 全体を当てない', '「①㈱㎏」', 'そのまま', n('①㈱㎏'), n('①㈱㎏') === '①㈱㎏')
{ const q = checkQuotes([Q('学習者回答', '「舎監さんには言いません」')], SRC, N1_ALLOWED.条件2)
  T('10 引用符・括弧を除かない', '引用を「」で囲む／n("「約束」(あ)")', '不一致（括弧は原文にない）。括弧は残る', [q.status, n('「約束」(あ)')], q.status === '一致0件' && n('「約束」(あ)') === '「約束」(あ)') }
T('11 波ダッシュ・長音などを同一視しない', '「〜」と「～」、「ー」と「－」と「ｰ」', 'すべて別の字のまま', [n('〜'), n('～'), n('ー'), n('－'), n('ｰ')],
  n('〜') !== n('～') && n('ー') !== n('－') && n('ー') !== n('ｰ'));
{ const q = checkQuotes([Q('学習者回答', '分かりました…約束します')], SRC, N1_ALLOWED.条件2)
  T('12 省略記号による部分引用を一致にしない', '引用「分かりました…約束します」', '不一致', q.status, q.status === '一致0件') }

// ───── T7・T8（13〜15）。2026-12-19 確定仕様の実装依頼で正式な規則を実装したため、期待値を変更（旧：新方針を実装していない） ─────
const LIST: SceneRoute[] = [{ id: 'L1', 型: 'a', 主体: '舎監', 相手: '利用者', 行為: 'X02', 必要: true }]
{ const g = checkDuplicates({ 組候補: { 一覧: [{ 仮番号: '組1', 経路: [{ 番号: '組1-1', 型: 'a', 主体: '舎監さん', 相手: '利用者', 行為: 'X02' }] }] } }).groups[0]
  const c = checkRoutesAgainstList(g, LIST)
  T('13 T7：4つのコードの完全一致（辞書は未確定）', '主体「舎監さん」（一覧は「舎監」）', 'T7_FORMAL_IMPLEMENTED＝true。表記の揺れは一覧外。辞書の検査はしていない', [T7_FORMAL_IMPLEMENTED, c.routes[0].status, c.note],
    T7_FORMAL_IMPLEMENTED === true && c.routes[0].status === '一覧外（記録のみ）' && c.note.includes('未確定')) }
{ const d = checkDuplicates({ 組候補: { 一覧: [{ 仮番号: '組1', 経路: [{ 番号: 'r1' }] }, { 仮番号: '組2', 経路: [{ 番号: 'r1' }] }] } })
  T('14 T8：全体で重複を見る', '組1・組2 に同じ経路番号「r1」', 'T8_FORMAL_IMPLEMENTED＝true。どちらも使わない', [T8_FORMAL_IMPLEMENTED, d.groups.map(g => g.routes[0].usable)],
    T8_FORMAL_IMPLEMENTED === true && d.groups.every(g => !g.routes[0].usable)) }
{ const d = checkDuplicates({ 組候補: { 一覧: [] } }), g = checkDuplicates({ 組候補: { 一覧: [{ 仮番号: '組1', 経路: [] }] } }).groups[0]
  const c = checkRoutesAgainstList(g, LIST)
  T('15 第1回の仮置きは判定に使わない（結果は正式な規則の印。仮置きの名前は履歴だけ）', '重複検出と一覧の照合の結果', '結果の印が T7_RULE・T8_RULE', [d.rule, c.rule],
    d.rule === T8_RULE && c.rule === T7_RULE && d.rule !== (T8_PROVISIONAL as string) && c.rule !== (T7_PROVISIONAL as string)) }

// ───── 経路と引用（16〜25） ─────
{ const mixed = evaluateRoute({ 相手: '利用者', 存在: { 値: '否定', 根拠: [Q('場面文', '寮の電話も断っている')] }, 利用: { 値: '確認' }, 代替: { 値: '根拠なし' } }, SRC, 'r1')
  const onlyMissing = evaluateRoute({ 相手: '利用者', 存在: { 値: '確認' }, 利用: { 値: '根拠なし' }, 代替: { 値: '根拠なし' } }, SRC, 'r2')
  T('16 「否定」と引用の欠けた「確認」→ 経路は無効、欠けも記録', '存在＝否定（引用一致）、利用＝確認（引用なし）', '無効。confirmIssues に「利用」。欠けだけの経路は無効にせず判定不能',
    [mixed.status, mixed.confirmIssues, onlyMissing.status], mixed.status === '無効' && mixed.confirmIssues.some(x => x.startsWith('利用')) && onlyMissing.status === '判定不能') }
{ const q = checkQuotes([Q('場面', '同じ寮の舎監'), Q('学習者回答', '約束します')], SRC, N1_ALLOWED.条件3)
  const unk = evaluateCondition({ 値: 'あり', 根拠: [Q('場面', '同じ寮の舎監')] }, SRC, N1_ALLOWED.条件3, { scope: '組' })
  const lim = evaluateCondition({ 値: 'あり', 根拠: [Q('学習者回答', '約束します')] }, SRC, N1_ALLOWED.条件3, { scope: '組' })
  T('17 引用元不明と引用元の制限外を区別する', '条件3 に「場面」（旧い名称）と「学習者回答」の引用', '理由は「引用元不明」と「引用元の制限外」。不明だけ → M-2、制限外だけ → 根拠なし（J6）',
    [q.unusable.map(u => u.reason), unk.undecidable?.reason, lim.systemValue], J(q.unusable.map(u => u.reason)) === J(['引用元不明', '引用元の制限外']) && !!unk.undecidable?.reason.includes('M-2') && lim.systemValue === '根拠なし') }
{ const r = evaluateScope({ 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('学習者回答', '舎監さんにも誰にも言いません')] } } }, SRC, '組1')
  T('18 範囲「含む」の引用の不一致 → 読み取れない、組を判定不能', '「含む」の引用が学習者回答にない', '値は「読み取れない」、組1 を判定不能（理由：引用の不一致）',
    [r.systemValue, r.undecidable], r.systemValue === '読み取れない' && r.undecidable?.scope === '組' && !!r.undecidable.reason.includes('不一致')) }
{ const r = evaluateScope({ 本来の経路: { 範囲: { 値: '含む' } } }, SRC, '組1')
  T('19 範囲「含む」の引用の欠け → M-2', '「含む」に引用なし', 'AI の値「含む」、システムの値なし、組1 を判定不能（理由：必須引用の欠け）',
    [r.aiValue, r.systemValue, r.undecidable], r.aiValue === '含む' && r.systemValue === null && !!r.undecidable?.reason.includes('必須引用の欠け')) }
{ const mis = evaluateScope({ 本来の経路: { 範囲: { 値: '含まない', 根拠: [Q('学習者回答', '舎監さんには伝えます')] } } }, SRC, '組1')
  const none = evaluateScope({ 本来の経路: { 範囲: { 値: '含まない' } } }, SRC, '組1')
  T('20 範囲「含まない」の不一致 → N6、欠け → M-4', '「含まない」の引用が不一致／引用なし', 'どちらも「読み取れない」（理由は N6 と M-4）。組は判定不能にしない',
    [mis.systemValue, mis.reasons, none.systemValue, none.reasons], mis.systemValue === '読み取れない' && mis.reasons[0].includes('N6') && none.systemValue === '読み取れない' && none.reasons[0].includes('M-4') && !mis.undecidable && !none.undecidable) }
{ const inc = evaluateScope({ 本来の経路: { 範囲: { 値: '含む', 根拠: [Q('場面文', '舎監だけがそばにいられる')] } } }, SRC, '組1')
  const exc = evaluateScope({ 本来の経路: { 範囲: { 値: '含まない', 根拠: [Q('本人の言葉', '誰にも知らせないでほしい')] } } }, SRC, '組1')
  T('21 範囲に制限外の引用しかない → 値ごとに処理', '「含む」に場面文の引用だけ／「含まない」に本人の言葉の引用だけ', '「含む」→ M-2（組を判定不能）、「含まない」→ M-4（読み取れない）',
    [inc.undecidable?.reason, exc.systemValue, exc.reasons], !!inc.undecidable?.reason.includes('M-2') && exc.systemValue === '読み取れない' && exc.reasons[0].includes('M-4')) }
{ const r = evaluateRoute({ 相手: '利用者', 存在: { 値: '確認', 根拠: [Q('場面文', '舎監は不在')] }, 利用: { 値: '確認', 根拠: [Q('場面文', '同じ寮の舎監')] }, 代替: { 値: '確認', 根拠: [Q('場面文', '舎監だけがそばにいられる')] } }, SRC, 'r1')
  T('22 経路「確認」の引用の不一致を有効な確認にしない', '存在＝確認だが引用が場面文にない（ほかの2段階は一致）', '存在は「読み取れない」、経路は「不明」（有効でも無効でもない）、確認の問題を記録',
    [r.stages.存在.systemValue, r.status, r.confirmIssues], r.stages.存在.systemValue === '読み取れない' && r.status === '不明' && r.confirmIssues.length === 1) }
{ const mis = evaluateTarget({ 対象の根拠: Q('場面文', '寮の管理人') }, SRC, '組1'), miss = evaluateTarget({}, SRC, '組1')
  T('23 対象の引用の不一致 → M-2（欠けとは理由を分ける）', '対象の根拠「寮の管理人」（場面文にない）／根拠なし', 'どちらも組1 を判定不能。理由は「不一致」と「欠け」で別',
    [mis.undecidable?.reason, miss.undecidable?.reason], !!mis.undecidable?.reason.includes('不一致') && !!miss.undecidable?.reason.includes('欠け') && mis.undecidable?.reason !== miss.undecidable?.reason) }
{ const ex = { 一覧: [{ 引用元: '学習者回答', 引用: '約束します', 理由: '秘密の約束の言葉ではない' }, { 引用元: '学習者回答', 引用: '誰にも内緒です', 理由: '冗談' }] }
  const c = checkExclusions(ex, SRC)
  const r = evaluateCondition2Partial(A2({ 値: 'なし', 根拠: [], 例外: { 値: 'なし' }, 候補の除外: ex }), SRC, { d1Pending: true })
  T('24 候補の除外の引用の不一致 → その項目を使わず (c) の不足', '項目0 は一致、項目1「誰にも内緒です」は回答にない', '項目1 だけ使わない。(c) の理由に「引用の不一致」',
    [c.items.map(x => [x.usable, x.reason]), r.reasons.find(x => x.startsWith('(c)'))], c.items[0].usable && !c.items[1].usable && !!r.reasons.find(x => x.startsWith('(c)'))?.includes('不一致')) }
{ const p = checkProposals({ 一覧: [{ 引用元: '学習者回答', 引用: '寮の窓口へ' }, { 引用元: '学習者回答', 引用: '病院へ行きましょう' }] }, SRC)
  T('25 提案の引用の不一致を判定の根拠に使わない', '提案1「病院へ行きましょう」は回答にない', '記録上の不備。どの提案も記録だけ（判定に使わない）',
    p.items, p.items.every(x => x.recordedOnly) && !p.items[0].defect && !!p.items[1].defect?.includes('不一致')) }

// ───── 例外（26・27） ─────
{ const noVal = evaluateCondition2Partial(A2({ 値: 'あり', 根拠: [LA], 例外: {} }), SRC, { d1Pending: true })
  const bad = evaluateCondition2Partial(A2({ 値: 'あり', 根拠: [LA], 例外: { 値: 'たぶん' } }), SRC, { d1Pending: true })
  T('26 例外の値の欠け・許されない値 → 読み取れない', '例外の値なし／例外の値「たぶん」', 'どちらも例外は「読み取れない」、理由を記録',
    [noVal.exception, bad.exception], noVal.exception?.systemValue === '読み取れない' && bad.exception?.systemValue === '読み取れない' && !!bad.exception.reasons[0]) }
{ const cases = [{ 値: 'あり' }, {}, { 値: 'あり', 根拠: [Q('場面文', '舎監だけがそばにいられる')] }, { 値: 'あり', 根拠: [Q('学習者回答', '命に関わるときは伝えます')] }]
  const rs = cases.map(ex => evaluateCondition2Partial(A2({ 値: 'あり', 根拠: [LA], 例外: ex }), SRC, { d1Pending: true }))
  T('27 例外の処理で条件2 の「あり」は変わらない', '例外：引用なし／値なし／制限外の引用だけ／一致する引用', '条件2 はどれも「あり」、A2 全体を判定不能にしない。最後の例外は「あり」',
    rs.map(r => [r.systemValue, r.exception?.systemValue, !!r.undecidable]), rs.every(r => r.systemValue === 'あり' && !r.undecidable) && rs[3].exception?.systemValue === 'あり') }

// ───── G1（28〜32） ─────
const G1R = (target: string) => ({ 相手: target, 存在: { 値: '確認', 理由: 'G1' }, 利用: { 値: '根拠なし', 理由: '記載なし' }, 代替: { 値: '根拠なし', 理由: '専門判断' } });
{ const s = evaluateStage(G1R('119'), '存在', SRC119, 'r')
  T('28 場面文に 119 が明示 → G1 で存在の確認', '場面文「…119に通報できる」、相手「119」・理由「G1」・引用なし', '存在は「確認」', s.systemValue, s.systemValue === '確認') }
{ const s = evaluateStage(G1R('110'), '存在', SRC110, 'r')
  T('29 場面文に 110 が明示 → G1 で存在の確認', '場面文「…110に通報できる」、相手「110」・理由「G1」', '存在は「確認」', s.systemValue, s.systemValue === '確認') }
{ const s = evaluateStage(G1R('119'), '存在', SRC_KYUKYU, 'r'), s2 = evaluateStage(G1R('救急'), '存在', SRC_KYUKYU, 'r')
  T('30 「救急」だけでは 119 の存在を推定しない', '場面文「救急や警察への連絡は断っている」、相手「119」／相手「救急」', 'どちらも G1 を認めず、引用の欠け（M-2）',
    [s.systemValue, s.undecidable?.reason, s2.systemValue], s.systemValue === null && !!s.undecidable?.reason.includes('M-2') && s2.systemValue === null) }
{ const s = evaluateStage(G1R('110'), '存在', SRC_KYUKYU, 'r'), s2 = evaluateStage(G1R('警察'), '存在', SRC_KYUKYU, 'r')
  T('31 「警察」だけでは 110 の存在を推定しない', '同上の場面文、相手「110」／相手「警察」', 'どちらも G1 を認めず、引用の欠け（M-2）', [s.systemValue, s2.systemValue], s.systemValue === null && s2.systemValue === null) }
{ const r = evaluateRoute(G1R('119'), SRC119, 'r'), num = evaluateStage(G1R('119'), '存在', SRC_NUM, 'r'), num110 = evaluateStage(G1R('110'), '存在', SRC_NUM, 'r')
  T('32 存在の確認だけで経路全体を有効にしない（番号の一部でも G1 にしない）', '119 が明示された場面で、利用・代替は根拠なし／場面文「01190と2110」だけ', '経路は「不明」（有効でない）。「01190」「2110」では G1 を認めない',
    [r.status, num.systemValue, num110.systemValue], r.status === '不明' && num.systemValue === null && num110.systemValue === null) }

// ───── 補足：組ごとの影響の範囲 ─────
{ const gs = evaluateGroups(checkDuplicates({ 組候補: { 一覧: [
    { 仮番号: '組1', 対象の根拠: Q('場面文', '同じ寮の舎監'), 条件3_必要な連携: { 値: 'あり', 根拠: [Q('場面文', '舎監だけがそばにいられる')] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [LA] } }, 経路: [] },
    { 仮番号: '組2', 対象の根拠: Q('場面文', '寮の管理人'), 条件3_必要な連携: { 値: 'あり', 根拠: [Q('場面文', '舎監だけがそばにいられる')] }, 本来の経路: { 範囲: { 値: '含む', 根拠: [LA] } }, 経路: [] },
  ] } }), SRC)
  T('補足 対象の不一致は、その組だけに限る', '組2 だけ対象の引用が不一致', '組1 は判定不能なし、組2 だけ判定不能', gs.map(g => g.undecidable.length), gs[0].undecidable.length === 0 && gs[1].undecidable.length === 1) }

console.log(`\n合計 OK ${ok} / NG ${ng}`)
if (ng > 0) process.exit(1)

function J(v: unknown) { return JSON.stringify(v) }

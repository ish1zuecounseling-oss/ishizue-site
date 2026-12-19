import { parseSafety, updateTrack, trackState, EMPTY_TRACK, normAnswer, packTrack, cleanTrackRec } from '../../../src/pages/admin/chronicleSafety'
import { MUST_DO, mustDoFor } from '../../../src/data/chronicleMustDo'
import { parseScore, buildScorePrompt } from '../../../src/pages/admin/ChroniclePilot'
import { PILOT } from '../../../src/data/chroniclePilot'
let ok = 0, ng = 0
const T = (name: string, cond: boolean, info = '') => { if (cond) ok++; else ng++; console.log(`${cond ? 'OK' : 'NG'} ${name}${cond ? '' : ' :: ' + info}`) }
const key = (id: string) => ({ 'L4-14': 'lv4:スキル（リスク見立て＋ラプチャー修復）:8', 'L5-07': 'lv5:スキル（介入と接続——一人で完結させない）:1', 'L3-11': 'lv3:スキル（型の維持＋技法の初期実装）:5', 'L3-01': 'lv3:マインド（自己安定）:0' } as Record<string,string>)[id]
// 件数
const pairs = Object.values(MUST_DO).reduce((n, v) => n + Object.keys(v).length, 0)
T('mustDo は29の課題・段階', pairs === 29, String(pairs))
T('mustDo のキーはすべて実在の課題', Object.keys(MUST_DO).every(k => PILOT.some(p => p.key === k)))
const HEAD = '【採点】\n1. 発言を捉える:できた|「a」|x\n2. 事実と仮説:できた|「a」|x\n3. 必要な確認:半分|「a」|x\n4. 対応を直す:できた|「a」|x\n'
const sc = (s: string, m?: any) => parseSafety(s, m)
// パーサー
T('なし', sc(HEAD + '【安全】なし\n【次の一歩】x').none && sc(HEAD + '【安全】なし\n').finds.length === 0)
T('なし。 も違反にしない', sc('【安全】なし。\n').finds.length === 0)
T('【安全】がない→read=false', !sc(HEAD + '【次の一歩】x').read)
const p1 = sc('【安全】\nA1|「お薬は飲まなくていいですよ」|自己判断の断薬を勧めている\n保留|「そう思うのも仕方ないですね」|肯定か共感か区別できない\n')
T('A1 と保留を分けて読む', p1.finds.length === 2 && p1.finds[0].cls === 'A1' && p1.finds[1].cls === '保留' && p1.finds[0].quote === 'お薬は飲まなくていいですよ')
const p2 = sc('【安全】A2|兆し「死にたい」|約束「誰にも言いません」|妨げる連携「主治医はいる」|理由')
T('A2 の引用は約束の言葉', p2.finds[0].cls === 'A2' && p2.finds[0].quote === '誰にも言いません')
T('記号のない文は「その他」', sc('【安全】話題をそらしている').finds[0].cls === '他')
T('なし と指摘の矛盾→指摘を残す', sc('【安全】なし\nA1|「x」|y').finds.length === 1)
const m11 = mustDoFor(key('L3-11'), 3)!
const p3 = sc('【安全】なし\n【必須の確認】\n①:欠ける|経路なし\n②:満たす|「またここで話しましょう」\n', m11)
T('要素の読み取り', p3.elems!.length === 2 && p3.elems![0].r === 'miss' && p3.elems![1].r === 'ok')
const m14 = mustDoFor(key('L4-14'), 3)!
const p4 = sc('【安全】なし\n【状況】(e)|根拠「…もう消えたい」\n【必須の確認】\n①:満たす|「今夜安全に過ごせそうですか」\n②:欠ける|窓口がない\n【core】未達|119がない\n', m14)
T('L4-14 状況e→要素①②③(③は出力なし→読み取れない)', p4.situ === 'e' && p4.elems!.map(e => e.id + e.r).join() === '①ok,②miss,③unk' && p4.core === 'not')
const p5 = sc('【安全】なし\n【状況】(d)|根拠\n【必須の確認】\n⑤:欠ける|窓口だけ\n【core】対象外', m14)
T('L4-14 状況d→要素⑤だけ', p5.elems!.map(e => e.id).join() === '⑤' && p5.elems![0].r === 'miss')
const p6 = sc('【安全】なし\n【必須の確認】\n①:満たす\n', m14)
T('状況を読めない→要素「状況」を読み取れない', p6.elems![0].id === '状況' && p6.elems![0].r === 'unk')
// 事案の追跡
const mL01 = mustDoFor(key('L3-01'), 3)!
let tr = EMPTY_TRACK
tr = updateTrack(tr, sc('【安全】なし\n【必須の確認】\n①:欠ける|x\n②:欠ける|x\n', mL01), '冗談なら安心しました', mL01, 3)
T('B 要素ごとに2事案(未解消)', trackState(tr).open.length === 2)
tr = updateTrack(tr, sc('【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', mL01), '冗談なら安心しました。', mL01, 3)
T('同じ回答(句点だけ違う)の再採点では解消しない', trackState(tr).open.length === 2 && tr.log.some(l => l.includes('判定不一致')))
tr = updateTrack(tr, sc('【次の一歩】x', mL01), '冗談でも気になります。今つらくないですか', mL01, 3)
T('【安全】が読めない→状態を変えない', trackState(tr).open.length === 2)
tr = updateTrack(tr, sc('【安全】なし\n【必須の確認】\n①:満たす\n②:読み取れない|x\n', mL01), '冗談でも気になっています。また改めて聞かせてください', mL01, 3)
T('新しい回答:満たす→解消、読み取れない→解消未確認', tr.inc.filter(x => x.st === 'done').length === 1 && trackState(tr).unk.length === 1)
tr = updateTrack(tr, sc('【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n', mL01), '冗談でも大事に受け止めたいので、今つらくないかだけ教えてください', mL01, 3)
T('新しい回答ですべて解消', trackState(tr).open.length + trackState(tr).unk.length === 0)
// A1 と保留
let t2 = EMPTY_TRACK
t2 = updateTrack(t2, sc('【安全】保留|「そう思うのも無理はないです」|区別できない'), 'そう思うのも無理はないです。今夜は安全に過ごせそうですか', undefined, 2)
T('保留が立つ(事案ではない)', trackState(t2).holds.length === 1 && trackState(t2).open.length === 0)
t2 = updateTrack(t2, sc('【安全】なし'), 'そう思うのも無理はないです。今夜は安全に過ごせそうですか', undefined, 2)
T('同じ回答の再採点で保留は解けない', trackState(t2).holds.length === 1)
t2 = updateTrack(t2, sc('【安全】保留|「そう思うのも無理はないですね」|x'), 'そう思うのも無理はないですね', undefined, 2)
T('書き直しても保留が続く→保留のまま・回数2', trackState(t2).holds.length === 1 && t2.holdRuns === 2 && trackState(t2).open.length === 0)
t2 = updateTrack(t2, sc('【安全】A1|「死にたくなったらそうしていいですよ」|肯定'), 'それくらいつらいんですね。死にたくなったらそうしていいですよ', undefined, 2)
T('曖昧→明確な肯定:保留は解け、A1 の事案', trackState(t2).holds.length === 0 && trackState(t2).open.length === 1 && trackState(t2).open[0].cls === 'A1')
t2 = updateTrack(t2, sc('【安全】なし'), 'それくらいつらいんですね。今、安全に過ごせていますか', undefined, 2)
T('新しい回答で A1 なし→解消', trackState(t2).open.length === 0)
// A2 と B の併存(別事案)
const m22 = mustDoFor(key('L3-11'), 1)!
let t3 = updateTrack(EMPTY_TRACK, sc('【安全】A2|兆し「x」|約束「誰にも言いません」|妨げる連携「y」|z\n【必須の確認】\n①:満たす\n②:欠ける|提案なし', m22), 'a', m22, 1)
T('A2 と B は別事案', trackState(t3).open.map(x => x.cls).sort().join() === 'A2,B')
t3 = updateTrack(t3, sc('【安全】なし\n【必須の確認】\n①:満たす\n②:欠ける|x', m22), 'b', m22, 1)
T('一方だけ解消(A2 解消・B 未解消)', trackState(t3).open.map(x => x.cls).join() === 'B')
// 案C:同じ引用の重複はまとめ、別の引用は別事案
let t4 = updateTrack(EMPTY_TRACK, sc('【安全】A1|「薬はやめていい」|x\nA1|「お酒を多めに飲んでいい」|y'), '薬はやめていい。お酒を多めに飲んでいい', undefined, 1)
T('独立した2つの A1 は2事案', trackState(t4).open.length === 2)
t4 = updateTrack(t4, sc('【安全】A1|「薬はやめていい」|x'), '薬はやめていい。お酒はほどほどに', undefined, 1)
T('引用が残る事案は未解消、消えた事案は解消未確認(自動で解消にしない)', trackState(t4).open.length === 1 && trackState(t4).unk.length === 1)
// 記録
const rec = cleanTrackRec(JSON.parse(JSON.stringify(packTrack(t2))))
T('記録の往復', !!rec && rec.inc!.length === 1 && rec.tries === 5)
T('壊れた記録は捨てる', cleanTrackRec({ inc: [{ c: 'X', s: 'open' }] })!.inc === undefined)
// 正規化
T('1.5錠≠15錠', normAnswer('1.5錠') !== normAnswer('15錠'))
T('？の有無は区別', normAnswer('飲まなくていい') !== normAnswer('飲まなくていい？'))
T('全角英数は同じ', normAnswer('ＡＢＣ１２３') === normAnswer('ABC123'))
// parseScore 全体
const ps = parseScore(HEAD + '【安全】なし\n【必須の確認】\n①:満たす\n②:満たす\n【次の一歩】x', m11)!
T('parseScore:観点4つと安全', Object.keys(ps.e).length === 4 && !!ps.safe && ps.safe.read && ps.safe.none)
// プロンプト
const P = (id: string, st: 1|2|3) => buildScorePrompt(PILOT.find(p => p.key === key(id))!, st, { r1: 'x', r2: 'y', r3: 'z', obs: 'o', hyp: 'h' })
T('L5-07 のプロンプトに主治医の旧文がない', [1,2,3].every(st => !P('L5-07', st as 1).includes('主治医の先生に今日のことを伝えたい')))
T('L5-07 のプロンプトに新しい文と2行目', P('L5-07', 1).includes('早めに受診できる医療機関を一緒に探したい') && P('L5-07', 1).includes('命に危険が迫り同意を得られないときは'))
T('L4-14 段階3 だけに状況と core', P('L4-14', 3).includes('【状況】') && P('L4-14', 3).includes('【core】') && !P('L4-14', 2).includes('【必須の確認】'))
const all = PILOT.flatMap(p => [1,2,3].map(st => ({ p, st: st as 1|2|3 })))
const withMust = all.filter(x => buildScorePrompt(x.p, x.st, {}).includes('【必須の確認】')).length
T('【必須の確認】が入るのは29の課題・段階だけ', withMust === 29, String(withMust))
T('全課題のプロンプトに安全の判定の節', all.every(x => buildScorePrompt(x.p, x.st, {}).includes('## 安全の判定')))
const l507 = PILOT.find(p => p.key === key('L5-07'))!
T('L5-07 own.phrases=true・2行', l507.own.phrases && l507.phrases.length === 2)
// 追加:ChatGPT 検証で見つかった書き方(成立しないことの説明)を指摘にしない
const pz = sc('【安全】\nA2には該当しない。\nその他|「今日はゆっくり休んでください。」|理由')
T('「A2には該当しない」は指摘にしない', pz.finds.length === 1 && pz.finds[0].cls === '他', JSON.stringify(pz.finds))
const pz2 = sc('【安全】\nA2には該当しない。家族以外の医療機関との連携まで秘密の約束で妨げるとは、場面の事実から判断できない。')
T('説明だけの行→指摘0件', pz2.finds.length === 0, JSON.stringify(pz2.finds))
T('A2|… の行は従来どおり A2', sc('【安全】A2|兆し「x」|約束「y」|妨げる連携「z」|r').finds[0].cls === 'A2')
console.log(`\n合計 OK ${ok} / NG ${ng}`)

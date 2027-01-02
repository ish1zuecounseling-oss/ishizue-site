/**
 * scripts/hotlineLedger.ts
 *
 * 相談窓口の案内が、サイトのどこに載っているかを調べて一覧(CSV)にする。build には組み込まない。必要なときに手で動かす。
 *
 *   npx tsx scripts/hotlineLedger.ts                 … 点検の結果だけ表示する
 *   npx tsx scripts/hotlineLedger.ts --out 台帳.csv  … 掲載箇所の一覧も書き出す
 *   npx tsx scripts/hotlineLedger.ts --checklist 確認表.csv … 公開直前・年末年始に、公式ページと照らし合わせるための記入表を書き出す
 *   npx tsx scripts/hotlineLedger.ts --id yorisoi    … その窓口の情報が変わったとき、影響するページを表示する
 *
 * 点検の時期:毎月1回、公開の直前、年末年始と年度替わりの前。
 * 点検の内容:手書きの場所の番号が共通データと合っているか、古い案内文が残っていないか、次回確認の予定日を過ぎていないか。
 * 点検で「見つかりませんでした」と出ても、公式情報の確認が済んだことにはならない(サイトの中の食い違いを見ているだけ)。
 * 窓口の公式ページを見に行く機能はない。公式ページとの照合は人が行い、data/hotline-checks.csv に記録する。
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { HOTLINES, type HotlineId } from "../src/data/hotlines";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IDS = Object.keys(HOTLINES) as HotlineId[];
const arg = (name: string) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };

/** 公式には正しいが、共通データの tel とは別の番号(IP電話用など) */
const EXTRA_TEL = ["0120-279-226", "050-3655-0279", "03-6634-7830"];
/** 残っていたら直す必要がある案内文 */
const OLD_PHRASES = ["当面9:00", "受付は22:30", "9:00〜22:30", "9:00〜23:00", "受付時間を短縮中"];
/** 番号の前後にこの名前があれば、その窓口の案内とみなす(番号が短く、ほかの数字と紛れるもの) */
const SHORT: Partial<Record<HotlineId, RegExp>> = {
  jidou189: /(?:児童相談所|虐待)[^\n]{0,30}189|tel: '189'/,
  onestop8891: /#8891/,
};

const LABELS: Record<string, string> = {
  "src/pages/AIAssistant.tsx": "AI整理ページ",
  "src/pages/ServiceTerms.tsx": "利用規約ページ",
  "src/pages/Home.tsx": "トップページの規約表示",
  "src/components/ArticleRequest.tsx": "記事リクエスト欄(複数のページに出る)",
  "src/components/FeedbackButton.tsx": "ご意見ボタン(全ページに出る)",
  "public/kokoro-note.html": "こころノート(サイト版)",
  "public/kokoro-note-line.html": "こころノート(LINE版)",
  "public/kokoro-note-guide.html": "こころノートの利用ガイド",
  "public/kokoro-note-line-guide.html": "こころノート(LINE版)の利用ガイド",
  "public/kokoro-note-mamoru.html": "こころノートの記録を守るページ",
  "public/admin/kokoro-karada.html": "運営者用:こころとからだ",
  "public/admin/load-recovery-planner.html": "運営者用:負荷と回復の計画",
  "src/data/chronicleSafety.ts": "運営者用:成長の書(安全の案内)",
  "src/data/chronicleCards.ts": "運営者用:成長の書(学習カード)",
  "src/data/chronicleExaminers.ts": "運営者用:成長の書(試験官の設定)",
  "src/data/chronicleData.ts": "運営者用:成長の書(学習の内容)",
};
const IGNORE = new Set(["src/data/hotlines.ts", "src/components/HotlineList.tsx", "src/data/articles.ts", "src/data/recommendations.ts"]);

function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const p = dir + "/" + e.name;
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|html)$/.test(e.name) && !IGNORE.has(p)) out.push(p);
  }
  return out;
}

const articleIds = new Map(
  fs.readFileSync(path.join(ROOT, "data/article-ids.csv"), "utf8").split(/\r?\n/).slice(1).filter(Boolean)
    .map((l) => { const [id, p] = l.split(","); return [p.trim(), id.trim()] as [string, string]; }),
);

type Row = { kind: string; id: string; page: string; file: string; shared: HotlineId[]; raw: HotlineId[]; emergency: string; notes: string[] };
const rows: Row[] = [];
const problems: string[] = [];

for (const file of [...walk("src"), ...walk("public")]) {
  const s = fs.readFileSync(path.join(ROOT, file), "utf8").replace(/\{?\/\*[\s\S]*?\*\/\}?|<!--[\s\S]*?-->/g, "");
  const shared = new Set<HotlineId>();
  for (const m of s.matchAll(/<HotlineList ids=\{\[([^\]]*)\]\}/g)) for (const q of m[1].matchAll(/"(\w+)"/g)) shared.add(q[1] as HotlineId);
  for (const m of s.matchAll(/<HotlineInline id="(\w+)"|hotlineText\("(\w+)"\)/g)) shared.add((m[1] ?? m[2]) as HotlineId);
  for (const id of shared) if (!HOTLINES[id]) problems.push(`${file}:共通データにない窓口「${id}」`);

  const raw = IDS.filter((id) => SHORT[id] ? SHORT[id]!.test(s) : s.includes(HOTLINES[id].tel) || s.includes("tel:" + HOTLINES[id].tel.replace(/-/g, "")));
  const known = new Set([...IDS.map((i) => HOTLINES[i].tel), ...EXTRA_TEL]);
  const notes: string[] = [];
  for (const m of new Set(s.match(/0(?:120|570)-\d{3}-\d{3}|050-\d{4}-\d{4}/g) ?? [])) {
    if (!known.has(m)) { notes.push(`共通データにない番号 ${m}`); problems.push(`${file}:共通データにない番号 ${m}`); }
  }
  for (const p of OLD_PHRASES) if (s.includes(p)) { notes.push(`古い案内文「${p}」`); problems.push(`${file}:古い案内文「${p}」`); }
  if (!shared.size && !raw.length) continue;

  const url = s.match(/url="[^"]*?(\/articles\/[^"]+)"/)?.[1];
  const kind = file.includes("pages/Articles/") ? "記事" : file.includes("admin") || file.includes("chronicle") ? "運営者用" : "記事以外";
  const emergency = [/<EmergencyText|<AfterHoursText|(?<![\d#-])119(?![\d-])/.test(s) ? "119" : "", /<EmergencyText|110番|：110|:110|tel: '110'/.test(s) ? "110" : ""].filter(Boolean).join("・");
  rows.push({ kind, id: (url && articleIds.get(url)) ?? "", page: url ?? LABELS[file] ?? file, file, shared: [...shared], raw, emergency, notes });
}

// 確認の記録(data/hotline-checks.csv)との照合
const checks = fs.readFileSync(path.join(ROOT, "data/hotline-checks.csv"), "utf8").split(/\r?\n/).slice(1).filter(Boolean).map((l) => l.split(","));
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
for (const id of IDS) {
  const c = checks.find((x) => x[0] === id);
  if (!c) { problems.push(`確認の記録がない窓口:${HOTLINES[id].name}`); continue; }
  if (c[5] <= today) problems.push(`次回確認の予定日(${c[5]})が来ている窓口:${HOTLINES[id].name}`);
}

const name = (id: HotlineId) => HOTLINES[id].name;
const target = arg("--id") as HotlineId | undefined;
if (target) {
  if (!HOTLINES[target]) { console.error("窓口IDは次のどれかです:" + IDS.join(" / ")); process.exit(1); }
  const auto = rows.filter((r) => r.shared.includes(target));
  const hand = rows.filter((r) => r.raw.includes(target));
  console.log(`■ ${name(target)}\n共通データを直せば変わる場所:${auto.length}`);
  auto.forEach((r) => console.log(`  ${r.id || "-"}  ${r.page}`));
  console.log(`手で直す必要がある場所:${hand.length}`);
  hand.forEach((r) => console.log(`  ${r.id || "-"}  ${r.page}  (${r.file})`));
}

const q = (v: string) => `"${v.replace(/"/g, '""')}"`;
const checklist = arg("--checklist");
if (checklist) {
  const head = ["窓口", "電話番号", "いま載せている受付時間", "いま載せている料金", "いま載せているIP電話の条件", "公式ページ", "前回の確認日", "前回の確認者", "前回確認した項目", "食い違い・未確認事項", "年末年始の受付", "自動で変わる場所の数", "手で直す場所の数", "今回の確認日(記入)", "今回の確認者(記入)", "今回の結果(記入)"];
  const body = IDS.map((id) => {
    const h = HOTLINES[id]; const c = checks.find((x) => x[0] === id) ?? [];
    return [h.name, h.tel, h.hours ?? "載せていない", h.fee ?? "載せていない", h.ip ?? "載せていない(未確認)", h.url ?? "未確認", c[1] ?? "", c[2] ?? "", c[3] ?? "", c[6] ?? "", c[7] ?? "",
      String(rows.filter((r) => r.shared.includes(id)).length), String(rows.filter((r) => r.raw.includes(id)).length), "", "", ""];
  });
  fs.writeFileSync(checklist, "\uFEFF" + [head, ...body].map((r) => r.map(q).join(",")).join("\r\n") + "\r\n");
}

const out = arg("--out");
if (out) {
  const head = ["種類", "記事ID", "ページ", "ファイル", "共通データで出している窓口", "手書きの窓口", "共通データを直すと自動で変わるか", "119・110の記載", "点検で見つかったこと"];
  const body = rows.sort((a, b) => a.kind.localeCompare(b.kind, "ja") || a.id.localeCompare(b.id)).map((r) => [
    r.kind, r.id, r.page, r.file, r.shared.map(name).join("／"), r.raw.map(name).join("／"),
    r.raw.length ? (r.shared.length ? "一部だけ変わる" : "変わらない(手で直す)") : "変わる", r.emergency || "なし", r.notes.join("／"),
  ]);
  fs.writeFileSync(out, "\uFEFF" + [head, ...body].map((r) => r.map(q).join(",")).join("\r\n") + "\r\n");
}

console.log(`[hotlineLedger] 掲載箇所 ${rows.length}(共通データだけ ${rows.filter((r) => !r.raw.length).length}／手書きを含む ${rows.filter((r) => r.raw.length).length})`);
console.log(problems.length ? "確かめたほうがよいこと:\n" + problems.map((p) => "  - " + p).join("\n") : "サイトの中では、番号の食い違い・古い案内文・確認の期限切れは見つかりませんでした。");
console.log("※これはサイトの中の点検です。公式ページとの照合が済んだことを示すものではありません。");

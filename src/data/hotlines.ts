/**
 * 相談窓口の共通データ(表示に使う内容)。
 *
 * - 番号・受付時間・料金・IP電話の扱いは窓口ごとに違う。ほかの窓口の条件を流用せず、窓口ごとの公式情報のとおりに書く。
 * - 確認できていない項目は書かない(省略する)。省略した項目は画面に出ない。
 * - 確認日・確認者・次回確認・食い違いの記録は、画面に出さないので data/hotline-checks.csv に置く。
 *   ここを直したら、同じ窓口の行も更新する。
 * - どのページに載っているか、更新が必要な手書きの場所はどこかは、
 *   `npx tsx scripts/hotlineLedger.ts` で一覧にできる。
 */
export type HotlineId =
  | "yorisoi" | "inochiFree" | "inochiNavi" | "kokoro" | "inochiSos"
  | "jidou189" | "jidouSoudan" | "onestop8891" | "jinken110"

export type Hotline = {
  name: string
  tel: string
  /** 受付時間。確認できたときだけ書く */
  hours?: string
  /** どんなときの窓口か。似た窓口と区別が必要なときだけ書く(箇条書きの先頭に出る) */
  use?: string
  /** 通話料金。確認できたときだけ書く */
  fee?: string
  /** かける地域によって番号が変わるとき。対象の地域を必ず書く(無条件で並べない) */
  region?: string
  /** IP電話などの条件。短く書く */
  ip?: string
  /** 運営団体・公的機関の公式ページ */
  url?: string
  /** 受付時間を載せず、公式ページで確かめてもらう窓口に付ける(公式ページの呼び名) */
  hoursOnOfficial?: string
}

export const HOTLINES: Record<HotlineId, Hotline> = {
  yorisoi: {
    name: "よりそいホットライン", tel: "0120-279-338",
    hours: "24時間", fee: "無料",
    region: "福島県からは0120-279-226",
    ip: "050で始まるIP電話からは050-3655-0279、通話料がかかります",
    url: "https://www.since2011.net/yorisoi/",
  },
  inochiFree: {
    name: "いのちの電話（フリーダイヤル）", tel: "0120-783-556",
    hours: "毎日16時〜21時、毎月10日は8時〜翌日8時", fee: "無料",
    ip: "IP電話から0120の番号につながらないときの代わりの番号は03-6634-7830、通話料がかかります",
    url: "https://www.inochinodenwa.org/",
  },
  inochiNavi: {
    name: "いのちの電話（ナビダイヤル）", tel: "0570-783-556",
    hours: "10時〜22時", fee: "通話料がかかります",
    url: "https://www.inochinodenwa.org/",
  },
  kokoro: {
    name: "こころの健康相談統一ダイヤル", tel: "0570-064-556",
    hours: "受付時間は地域によって異なります", fee: "通話料がかかります",
    ip: "050で始まるIP電話からはつながりません",
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/jisatsu/kokoro_dial.html",
  },
  inochiSos: {
    // 受付時間は公式ページと厚生労働省のページで食い違っているため、サイトでは断定しない(2026-12-26 松本代表の判断)
    name: "#いのちSOS", tel: "0120-061-338",
    fee: "無料",
    url: "https://www.lifelink.or.jp/inochisos/",
    hoursOnOfficial: "ライフリンクの公式ページ",
  },
  jidou189: {
    name: "児童相談所虐待対応ダイヤル", tel: "189",
    use: "虐待かもと思ったとき",
    hours: "24時間", fee: "無料",
    ip: "一部のIP電話からはつながりません",
    url: "https://kodomoshien.cfa.go.jp/no-gyakutai/",
  },
  jidouSoudan: {
    name: "児童相談所相談専用ダイヤル", tel: "0120-189-783",
    use: "出産や子育てに悩んだとき",
    hours: "24時間", fee: "無料",
    url: "https://kodomoshien.cfa.go.jp/no-gyakutai/",
  },
  onestop8891: {
    name: "性犯罪・性暴力被害者のためのワンストップ支援センター", tel: "#8891",
    fee: "無料",
    ip: "一部のIP電話などからはつながりません",
    url: "https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html",
  },
  jinken110: {
    name: "みんなの人権110番（法務省）", tel: "0570-003-110",
    hours: "平日8時30分〜17時15分、祝日・年末年始を除く", fee: "通話料がかかります",
    ip: "一部のIP電話などからは利用できない場合があります",
    url: "https://www.moj.go.jp/JINKEN/jinken20.html",
  },
}

/** 文章だけで書く場所(よくある質問など、検索エンジン向けのデータにも使う文字列)で使う */
export function hotlineText(id: HotlineId): string {
  const h = HOTLINES[id]
  if (h.hoursOnOfficial) return `${h.name}（${h.tel}・${h.fee}。受付時間は、${h.hoursOnOfficial}で最新情報をご確認ください）`
  return `${h.name}（${[h.tel, h.hours, h.fee].filter(Boolean).join("・")}${h.region ? `。${h.region}` : ""}）`
}

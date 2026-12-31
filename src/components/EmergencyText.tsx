import { HOTLINES } from "../data/hotlines"

/**
 * 差し迫ったときの案内(119番・110番)の共通文。
 *
 * 文面は 2026-12-26 松本代表（公認心理師）による確認。別の専門職による確認は未実施。
 * 119番は「けがや体の危険」、110番は「暴力や事件の危険」と役割を分けて書き、どちらにかけるか迷わせない。
 * 全記事に一律には置かない。置く記事は、内容を確かめて決める。
 */

/** listBelow … すぐ下に電話相談の一覧があるときだけ付ける */
export default function EmergencyText({ listBelow = false }: { listBelow?: boolean }) {
  return (
    <>
      自分や他の人の命に差し迫った危険があるとき（今にも自分を傷つけてしまいそうなとき、すでに傷つけてしまったときを含む）は、ためらわずに連絡してください。けがや体の危険があるときは<a href="tel:119" className="em-tel">119番（救急）</a>、暴力や事件の危険があるときは<a href="tel:110" className="em-tel">110番（警察）</a>です。
      {listBelow && "以下の電話相談は、気持ちを聞いてもらう窓口です。"}
    </>
  )
}

/** 受診をすすめる文のすぐ後ろに置く。受診できない時間の相談先と、差し迫ったときの連絡先 */
export function AfterHoursText() {
  return (
    <>
      夜間や休日などで受診できないときは、{HOTLINES.yorisoi.name}（{HOTLINES.yorisoi.hours}）に相談できます。今にも自分を傷つけてしまいそうなときは、<a href="tel:119" className="em-tel">119番（救急）</a>に連絡してください。
    </>
  )
}

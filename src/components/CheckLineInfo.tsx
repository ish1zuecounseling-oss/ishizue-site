import { LINE_STEP_ACTIVE, LINE_SUBTEXT, whenOpen } from "../data/siteStatus"
import { trackLineClickFromCheck } from "../lib/analytics"

/**
 * CheckLineInfo — チェック記事の「本文」に1回だけ置く、LINEの案内。
 * 結果画面には置かない。何が届くかを書き、個別の相談や、結果に応じた助言と受け取られないようにする。
 */
export default function CheckLineInfo({ checkName, level, url }: { checkName: string; level: string | null; url: string }) {
  return (
    <div style={{ borderLeft: "3px solid #8FAF9F", paddingLeft: "1rem", margin: "1.5rem 0", display: "flex", flexDirection: "column", gap: "10px" }}>
      <p style={{ fontSize: "13px", color: "#2C1F14", lineHeight: 1.8, fontFamily: "'Noto Serif JP', serif", margin: 0 }}>
        {LINE_STEP_ACTIVE
          ? "燃え尽き・共感疲労・境界線・自責など、支援職の消耗を整理する短い解説を、LINEで順に届けています。チェックの結果に合わせた内容ではなく、個別の相談やカウンセリングでもありません。"
          : "受付の再開などのお知らせを、LINEで届けています。個別の相談やカウンセリングではありません。"}
        {whenOpen("", "現在、新規相談の受付は休止しています。")}
      </p>
      <a href={url} target="_blank" rel="noopener noreferrer"
        onClick={() => trackLineClickFromCheck(checkName, level ?? "none")}
        className="lc-btn" style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#06C755", color: "#fff", borderRadius: "5px", padding: "9px 16px", fontSize: "13px", fontWeight: 700, textDecoration: "none", fontFamily: "sans-serif", alignSelf: "flex-start" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M12 2C6.48 2 2 5.92 2 10.74c0 3.22 1.97 6.04 4.93 7.72L6 21l3.38-1.77c.84.23 1.73.35 2.62.35 5.52 0 10-3.92 10-8.84C22 5.92 17.52 2 12 2z"/>
        </svg>
        {LINE_STEP_ACTIVE ? "7日間の短い解説をLINEで受け取る（無料）" : "お知らせをLINEで受け取る（無料）"}
      </a>
      <p className="lc-note" style={{ fontSize: "11px", color: "rgba(44,31,20,0.6)", fontFamily: "sans-serif", margin: 0 }}>
        {LINE_SUBTEXT}
      </p>
    </div>
  )
}

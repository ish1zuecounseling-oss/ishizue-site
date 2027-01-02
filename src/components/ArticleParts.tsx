/*
 * ArticleParts.tsx — 記事の中で、必要なところにだけ使う小さな部品
 *
 * ArticleLayout には入れない。使う記事が自分で読み込む。
 * 文は持たない。番号は見た目だけ(CSS)で付けるので、本文の文字は変わらない。
 * 番号付きの要点は、順番や数に意味がある並びにだけ使う(「順番に意味はなく」と書いた並びには使わない)。
 */
import type { CSSProperties, ReactNode } from "react"

/** うすい色の面。明るい画面でも暗い画面でも、まわりの文と見分けがつく */
export const PANEL: CSSProperties = { background: "rgba(126, 184, 164, 0.14)", borderRadius: 12, padding: "14px 16px", margin: "0 0 24px" }

/** 押すと開く項目のまとまり。閉じていても中身はHTMLに残る */
export function FoldGroup({ children }: { children: ReactNode }) {
  return <div className="art-faq">{children}</div>
}

/** 押すと開く項目1つ。open を付けると、はじめから開いている(節の初めに説明がないところの1つ目に使う)。heading を付けると、見出しとしても読める(もとが小見出しだったところに使う) */
export function FoldItem({ label, heading = false, open, children }: { label: ReactNode; heading?: boolean; open?: boolean; children: ReactNode }) {
  return (
    <details open={open}>
      <summary>
        {heading
          ? <h3 className="art-faq-text" style={{ margin: 0, padding: 0, border: 0, fontSize: "inherit", fontWeight: "inherit", lineHeight: "inherit", fontFamily: "inherit", color: "inherit", letterSpacing: "inherit" }}>{label}</h3>
          : <span className="art-faq-text">{label}</span>}
      </summary>
      <div style={{ paddingBottom: 18 }}>{children}</div>
    </details>
  )
}

/** 核心の一文。上下の細い線ではさむ(黄土色。明暗どちらの画面でも見える濃さ) */
export function Core({ children }: { children: ReactNode }) {
  return <p style={{ borderTop: "1px solid #a98250", borderBottom: "1px solid #a98250", padding: "16px 2px", margin: "0 0 24px", fontWeight: 500 }}>{children}</p>
}

const POINT_CSS = `.art-point-num::before{content:attr(data-n);display:block;width:24px;font-size:14px;font-weight:700;letter-spacing:.04em;color:#2f5c48;font-variant-numeric:tabular-nums}html[data-tone="dark"] .art-point-num::before{color:#a9d6be}`

/** 番号付きの要点。番号は読み上げでは「リスト」として伝わり、画面には 01 02 と出る */
export function Points({ items }: { items: ReactNode[] }) {
  return (
    <>
    <style>{POINT_CSS}</style>
    <ol className="list-none" style={{ listStyle: "none", padding: 0, margin: "0 0 24px" }}>
      {items.map((x, i) => (
        <li key={i} className="before:hidden" style={{ display: "flex", gap: 14, padding: "14px 2px", margin: 0, borderTop: "1px solid rgba(169, 130, 80, .45)", borderBottom: i === items.length - 1 ? "1px solid rgba(169, 130, 80, .45)" : undefined }}>
          <span className="art-point-num" data-n={String(i + 1).padStart(2, "0")} aria-hidden="true" />
          <span style={{ minWidth: 0 }}>{x}</span>
        </li>
      ))}
    </ol>
    </>
  )
}

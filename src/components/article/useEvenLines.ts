/**
 * useEvenLines.ts — 本文の左右の端をそろえる(2026-12-31)
 * 端をそろえると、行によって字の間が広がる。段落ごとに行の空きを測り、
 * 空きが大きい行(幅の8%より大きい)が1つでもある段落は、そろえずに自然な折り返しのままにする。
 * 端をそろえても行の切れ目は変わらないので、読んでいる途中で文が動くことはない。保存も送信もしない。
 */
import { useEffect, type RefObject } from "react";

const MAX_GAP = 0.08;

/** 段落の中の、伸ばされる行(まとまりの最後の行を除く)の空きのうち、いちばん大きいもの */
function widestGap(el: HTMLElement): number {
  const box = el.getBoundingClientRect();
  if (box.width === 0) return 1;
  const style = getComputedStyle(el);
  const right = box.right - parseFloat(style.paddingRight) - parseFloat(style.borderRightWidth);
  const width = right - box.left - parseFloat(style.paddingLeft) - parseFloat(style.borderLeftWidth);
  const nodes = [...el.childNodes];
  let worst = 0;
  for (let from = 0; from < nodes.length; from++) {
    let to = from;
    while (to < nodes.length && !(nodes[to] instanceof HTMLElement && (nodes[to] as HTMLElement).className === "art-gap")) to++;
    if (to > from) {
      const range = document.createRange();
      range.setStartBefore(nodes[from]);
      range.setEndAfter(nodes[to - 1]);
      const lines: { mid: number; right: number }[] = [];
      for (const r of range.getClientRects()) {
        if (r.width === 0) continue;
        const mid = (r.top + r.bottom) / 2;
        const line = lines.find((l) => Math.abs(l.mid - mid) < 12);
        if (line) line.right = Math.max(line.right, r.right);
        else lines.push({ mid, right: r.right });
      }
      lines.sort((a, b) => a.mid - b.mid).pop();
      for (const l of lines) worst = Math.max(worst, (right - l.right) / width);
    }
    from = to;
  }
  return worst;
}

export function useEvenLines(rootRef: RefObject<HTMLElement | null>, bodyRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current, body = bodyRef.current;
    if (!root || !body || typeof ResizeObserver === "undefined") return;
    let timer = 0;
    const measure = () => {
      const els = [...root.querySelectorAll<HTMLElement>(".art-even")];
      root.dataset.measuring = "";
      const ok = els.map((el) => widestGap(el) <= MAX_GAP);
      els.forEach((el, i) => { if (ok[i]) el.dataset.even = ""; else delete el.dataset.even; });
      delete root.dataset.measuring;
    };
    const later = () => { window.clearTimeout(timer); timer = window.setTimeout(measure, 60); };
    const watcher = new ResizeObserver(later);   // 画面の向き・文字の大きさ・質問の開閉で、測り直す
    watcher.observe(body);
    document.fonts?.ready.then(later).catch(() => { /* noop */ });
    return () => { watcher.disconnect(); window.clearTimeout(timer); };
  }, [rootRef, bodyRef]);
}

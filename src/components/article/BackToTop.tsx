/**
 * BackToTop.tsx — 記事の下のほうまで読んだときだけ出す「上へ戻る」ボタン(2026-11-29)
 * 下へ読み進めている間は隠し、上へ動かしたときに出す(右下の文字に重ならないように。2026-12-31)。
 * スマホは右下、パソコンは左下(右下にはLINEのQRが出るため)。
 */
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const deep = y > Math.max(1200, window.innerHeight * 2);
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (!deep) setShow(false);
      else if (atEnd || y < last - 8) setShow(true);   // 上へ動かした、またはページの終わりに着いた
      else if (y > last + 8) setShow(false);           // 下へ読み進めている
      else return;                                     // 小さな揺れでは、出し入れしない
      last = y;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  if (!show) return null;
  const toTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button type="button" className="ish-totop" onClick={toTop} aria-label="ページの上へ戻る">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 11l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}

/**
 * ReadingProgress.tsx — 記事の画面の一番上に出す、読んだ量の細い線(2026-11-29)
 * 本文(.article-body)の始まりから終わりまでを 0〜100% として、スクロールに合わせて伸ばす。
 * 装飾なので読み上げからは外す。
 */
import { useEffect, useRef, type RefObject } from "react";

export default function ReadingProgress({ bodyRef }: { bodyRef: RefObject<HTMLElement | null> }) {
  const barRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const body = bodyRef.current; const bar = barRef.current;
      if (!body || !bar) return;
      const r = body.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const done = -r.top + window.innerHeight * 0.4;
      const p = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
      bar.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [bodyRef]);
  return <div className="ish-progress" aria-hidden="true"><span ref={barRef} /></div>;
}

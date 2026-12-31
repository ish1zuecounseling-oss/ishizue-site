/**
 * ArticleTextSize.tsx — 記事の文字の大きさを選ぶ(2026-12-31)
 * 選んだ大きさは、この端末のブラウザの中だけに残す(localStorage)。送信はしない。
 * 大きさそのものは index.css の .art-v2[data-size] で決める。
 */
import { useEffect, useState, type RefObject } from "react";

const KEY = "ishizue_text_size";
const SIZES = [["m", "標準"], ["l", "大"], ["xl", "特大"]] as const;

export default function ArticleTextSize({ rootRef }: { rootRef: RefObject<HTMLElement | null> }) {
  const [size, setSize] = useState<string>("m");

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v && SIZES.some(([k]) => k === v)) setSize(v);
    } catch { /* noop */ }
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (el) el.dataset.size = size;
  }, [rootRef, size]);

  const choose = (v: string) => {
    setSize(v);
    try { localStorage.setItem(KEY, v); } catch { /* noop */ }
  };

  return (
    <div className="art-size" role="group" aria-label="文字の大きさ">
      <span className="art-size-label">文字の大きさ</span>
      {SIZES.map(([k, label]) => (
        <button key={k} type="button" aria-pressed={size === k} onClick={() => choose(k)}>{label}</button>
      ))}
    </div>
  );
}

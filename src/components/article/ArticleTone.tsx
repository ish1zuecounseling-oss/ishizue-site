/**
 * ArticleTone.tsx — 記事の画面の色(明るい／暗い)を選ぶ(2027-01-01)
 * 色そのものは index.css と scripts/darkTone.js が決める。ここは <html data-tone="dark"> を付け外しするだけ。
 * 選んだ色は、この端末のブラウザの中だけに残す(localStorage)。送信はしない。
 * 選んでいない人の初めの色は TONE_DEFAULT で決める(index.html の先頭の指定と、必ず同じにする):
 *   "auto"=端末の設定に合わせる / "dark"=暗い / "light"=明るい
 */
import { useEffect, useLayoutEffect, useState } from "react";

const KEY = "ishizue_tone";
const TONE_DEFAULT: "auto" | "dark" | "light" = "auto";
type Tone = "light" | "dark";
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function saved(): Tone | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "dark" || v === "light" ? v : null;
  } catch { return null; }
}
const prefers = () => window.matchMedia("(prefers-color-scheme: dark)");
function current(): Tone {
  return saved() ?? (TONE_DEFAULT === "auto" ? (prefers().matches ? "dark" : "light") : TONE_DEFAULT);
}
function paint(tone: Tone) {
  if (tone === "dark") document.documentElement.dataset.tone = "dark";
  else delete document.documentElement.dataset.tone;
}

export default function ArticleTone() {
  const [tone, setTone] = useState<Tone>("light");

  useBrowserLayoutEffect(() => {
    const sync = () => { const t = current(); paint(t); setTone(t); };
    // 印刷は、いつも明るい配色にする(暗い配色のままだと、白い紙に薄い字になる)
    const before = () => paint("light");
    const mq = prefers();
    sync();
    mq.addEventListener?.("change", sync);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", sync);
    return () => {
      mq.removeEventListener?.("change", sync);
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", sync);
      paint("light");   // 記事の外のページは、明るい配色のまま
    };
  }, []);

  const choose = (t: Tone) => {
    setTone(t);
    paint(t);
    try { localStorage.setItem(KEY, t); } catch { /* noop */ }
  };

  return (
    <div className="art-size" role="group" aria-label="画面の色">
      <span className="art-size-label">画面の色</span>
      <button type="button" aria-pressed={tone === "light"} onClick={() => choose("light")}>明るい</button>
      <button type="button" aria-pressed={tone === "dark"} onClick={() => choose("dark")}>暗い</button>
    </div>
  );
}

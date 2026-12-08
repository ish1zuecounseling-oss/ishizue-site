/**
 * Fold.tsx — 長いセクションを「要約+くわしく見る」にたたむ(2026-12)
 * - 目印(id)は、この外側の1か所だけに置く。中の元のセクションには anchorId={null} を渡して id を外す(重複させない)
 * - たたんでいるあいだも、元のセクションはHTMLに残す。ブラウザが対応していれば hidden="until-found" にして、
 *   ページ内検索で見つかったときに自動で開く(対応していないブラウザでは、ふつうに隠れる)
 * - ナビやリンクの #id で来たときは、自動で開く
 */
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export default function Fold({
  id, title, label, summary, openLabel, children, className = "bg-white",
}: {
  id?: string;
  title: string;
  label?: string;
  summary: ReactNode;
  openLabel: string;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const bodyId = `fold-${useId().replace(/:/g, "")}`;

  // #id で来たとき(読み込み時・ページ内リンク)に開く
  useEffect(() => {
    if (!id) return;
    const check = () => {
      if (window.location.hash === `#${id}`) {
        setOpen(true);
        window.setTimeout(() => boxRef.current?.scrollIntoView({ block: "start" }), 60);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [id]);

  // 本文の隠し方:閉じているときは hidden="until-found"(React 18 は文字列の hidden を扱えないので属性を直接付ける)
  // 画面に描く前に付ける(useLayoutEffect)。一瞬だけ本文が見えるのを防ぐ
  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (open) { el.removeAttribute("hidden"); return; }
    el.setAttribute("hidden", "until-found");
    const onMatch = () => setOpen(true);
    el.addEventListener("beforematch", onMatch);
    return () => el.removeEventListener("beforematch", onMatch);
  }, [open]);

  return (
    <div ref={boxRef} id={id} className="scroll-mt-16">
      {!open && (
        <section className={`px-5 md:px-6 py-10 md:py-14 ${className}`} aria-label={title}>
          <div className="max-w-3xl mx-auto space-y-4">
            {label && <p className="text-[10px] tracking-[0.2em] uppercase text-[#8FAF9F] font-medium">{label}</p>}
            <h2 className="text-lg md:text-2xl font-light text-stone-900 leading-[1.6] tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>{title}</h2>
            <div className="text-stone-600 text-sm leading-[1.9]">{summary}</div>
            <button
              type="button"
              aria-expanded={false}
              aria-controls={bodyId}
              onClick={() => setOpen(true)}
              className="w-full md:w-auto min-h-[44px] px-6 py-3 rounded-full border border-stone-300 bg-white text-stone-700 text-sm inline-flex items-center justify-center gap-2 hover:bg-stone-50"
            >
              {openLabel}<span aria-hidden="true">▾</span>
            </button>
          </div>
        </section>
      )}
      <div ref={bodyRef} id={bodyId}>
        {children}
        {open && (
          <div className="px-5 pb-8 pt-2 text-center">
            <button
              type="button"
              aria-expanded={true}
              aria-controls={bodyId}
              onClick={() => { setOpen(false); window.setTimeout(() => boxRef.current?.scrollIntoView({ block: "start" }), 30); }}
              className="min-h-[44px] px-6 py-2.5 rounded-full border border-stone-300 text-stone-500 text-sm bg-white"
            >
              「{title}」をたたむ ▴
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * ArticleToc.tsx — 記事の目次(2026-11-29 デザイン案)
 * 本文(.article-body)の h2 を拾って目次にする。記事ごとに書き足す必要はない。
 * 見出しが7つまでの記事では、初めから開いておく。読んでいる見出しに「いまここ」を付ける(2026-12-31)。
 * 見出しが2つ未満の記事では出さない。h2 に id がなければ「sec-1」…を付ける(既存の id はそのまま使う)。
 */
import { useEffect, useState, type RefObject } from "react";

type Item = { id: string; text: string };

export default function ArticleToc({ bodyRef }: { bodyRef: RefObject<HTMLElement | null> }) {
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState("");

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const hs = [...body.querySelectorAll<HTMLHeadingElement>(":scope h2")];
    const list = hs.map((h, i) => {
      if (!h.id) h.id = `sec-${i + 1}`;
      return { id: h.id, text: (h.textContent || "").trim() };
    }).filter((x) => x.text);
    setItems(list);
    setOpen(list.length <= 7);

    // 読んでいる見出し:画面の上から38%の線を、最後に越えた見出し
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.38;
      let cur = "";
      for (const h of hs) if (h.getBoundingClientRect().top <= line) cur = h.id;
      setNow(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [bodyRef]);

  if (items.length < 2) return null;

  return (
    <nav className="art-toc" aria-label="この記事の見出し">
      <button type="button" className="art-toc-head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>
          <span className="art-toc-en">CONTENTS</span>
          <span className="art-toc-title">この記事の見出し</span>
        </span>
        <span className="art-toc-plus" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <ol className="ish-reveal">
          {items.map((it, i) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className={it.id === now ? "is-now" : undefined}
                aria-current={it.id === now ? "true" : undefined}
                onClick={(e) => {
                  const el = document.getElementById(it.id);
                  if (!el) return;
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                  // 着いた見出しを一度だけ淡く光らせる(どこに着いたか分かるように)
                  el.classList.remove("ish-flash"); void el.offsetWidth; el.classList.add("ish-flash");
                  window.setTimeout(() => el.classList.remove("ish-flash"), 2200);
                  history.replaceState(null, "", `#${it.id}`);
                }}
              >
                <span className="art-toc-num">{i + 1}</span>
                <span className="art-toc-text">{it.text}</span>
                {it.id === now && <span className="art-toc-now">いまここ</span>}
              </a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}

/**
 * ScrollToTop.tsx
 * ページ遷移時のスクロール位置を管理する。
 * - 新しくページを開いたとき(リンク・URL入力)：一番上へ。
 * - 「戻る」「進む」で戻ってきたとき：前に見ていた位置に戻す(2026-11-29)。
 *   記事一覧 → 記事 → 戻る で、一覧の先頭に戻されてしまう問題への対応。
 *   一覧は描画に少し時間がかかるので、ページの高さが足りるまで短い間隔で待ってから戻す。
 * - /#contact のような hash 付き URL の場合はスキップ
 *   （Layout.tsx / ArticleLayout.tsx の MutationObserver に任せる）。
 */

import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { isFreshDocumentLoad } from "../hooks/useBackState";

const KEY = (k: string) => `ishizue_scroll:${k}`;

// 新しく読み込んだときは、前の「最初の項目」の位置を消しておく(useBackState.ts と同じ理由)
try { if (typeof window !== "undefined" && isFreshDocumentLoad()) sessionStorage.removeItem(KEY("default")); } catch { /* noop */ }

export default function ScrollToTop() {
  const location = useLocation();
  const navType = useNavigationType();
  const { pathname, hash, key } = location;
  const prevPath = useRef<string | null>(null);

  // ブラウザ任せの復元は、描画前に効いてずれるため、こちらで行う
  useEffect(() => {
    try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch { /* noop */ }
  }, []);

  // いまのページのスクロール位置を、履歴の項目ごとに覚えておく
  useEffect(() => {
    let raf = 0;
    const save = () => {
      raf = 0;
      try { sessionStorage.setItem(KEY(key), String(Math.round(window.scrollY))); } catch { /* noop */ }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(save); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [key]);

  useEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;
    // hash がある場合（例: /#contact）はスクロールしない
    if (hash) return;
    // 同じページの中で URL の ?tab= や ?q= だけを書き換えた場合(replace)は動かさない
    if (samePage && navType !== "POP") return;

    if (navType === "POP") {
      let y = 0;
      try { y = Number(sessionStorage.getItem(KEY(key))) || 0; } catch { /* noop */ }
      if (y > 0) {
        let tries = 0;
        let timer = 0;
        const tick = () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          if (max >= y || tries >= 40) {
            window.scrollTo({ top: Math.min(y, Math.max(0, max)), left: 0, behavior: "instant" });
            return;
          }
          tries += 1;
          timer = window.setTimeout(tick, 50);
        };
        tick();
        return () => window.clearTimeout(timer);
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    // pathname が同じでも、履歴の項目(key)が変わったら判定する
  }, [pathname, key, navType, hash]);

  return null;
}

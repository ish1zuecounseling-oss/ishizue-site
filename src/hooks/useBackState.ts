/**
 * useBackState.ts — 「戻る」で帰ってきたときに、開いていた状態を元に戻す useState(2026-11-29)
 *
 * 記事一覧の「いま、一番近い状態は？」や、セルフチェックの結果のように、
 * 選ぶと下に広がるものは、記事を読んで「戻る」と、ページが作り直されて閉じた状態に戻ってしまう。
 * そこで、選んだ内容を「履歴の項目ごと」にタブの中(sessionStorage)へ覚えておき、戻ってきたときに読み直す。
 *
 * - リンクやメニューから新しく開いたとき：履歴の項目が新しいので、何も選んでいない状態から始まる。
 * - 「戻る」「進む」で帰ってきたとき：そのとき開いていた状態に戻る。
 * - 覚えるのはこの端末のこのタブの中だけ。タブを閉じると消える。サーバーには送らない。
 * - 使えない環境(プライベートモードの制限など)では、普通の useState と同じに動く。
 */
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useLocation } from "react-router-dom";

const PREFIX = "ishizue_view:";

/**
 * ページを最初に読み込んだ項目は、毎回同じ名前("default")になる。
 * そのままだと、同じタブで改めてURLを開き直したときにも前の状態が出てしまうので、
 * 「戻る」や再読み込みではない、新しい読み込みのときだけ、その分を消しておく。
 */
export function isFreshDocumentLoad() {
  try {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    return !nav || nav.type === "navigate";
  } catch { return false; }
}
try {
  if (typeof window !== "undefined" && isFreshDocumentLoad()) {
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const k = sessionStorage.key(i);
      if (k && k.startsWith(`${PREFIX}default:`)) sessionStorage.removeItem(k);
    }
  }
} catch { /* noop */ }

// Set は JSON にそのまま入らないので、印を付けて保存する
const replacer = (_k: string, v: unknown) => (v instanceof Set ? { __set: [...v] } : v);
const reviver = (_k: string, v: unknown) =>
  v && typeof v === "object" && Array.isArray((v as { __set?: unknown }).__set) ? new Set((v as { __set: unknown[] }).__set) : v;

export function useBackState<T>(id: string, init: T): [T, Dispatch<SetStateAction<T>>] {
  const { key, pathname } = useLocation();
  const storeKey = `${PREFIX}${key}:${pathname}:${id}`;

  const [value, setValue] = useState<T>(() => {
    try {
      const s = sessionStorage.getItem(storeKey);
      if (s != null) return JSON.parse(s, reviver) as T;
    } catch { /* noop */ }
    return init;
  });

  useEffect(() => {
    try { sessionStorage.setItem(storeKey, JSON.stringify(value, replacer)); } catch { /* noop */ }
  }, [storeKey, value]);

  return [value, setValue];
}

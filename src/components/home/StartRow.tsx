/**
 * StartRow.tsx — 「まず、ここから始められます」を短くした版 試作 2026-12
 * 中身(行き先・名前)は Home.tsx の BridgeSection と同じ。説明文を短い一行にした
 */
import { Link } from "react-router-dom";
import { Sparkles, ClipboardList, BookOpen, MessageCircle } from "lucide-react";
import { PAUSED_LINE_URL } from "../../data/siteStatus";

declare function gtag(...args: unknown[]): void;
// 計測は BridgeSection と同じ名前(bridge_click+行き先)にそろえる
const track = (destination: string) => { try { gtag("event", "bridge_click", { destination }); } catch (_) { /* noop */ } };

const ITEMS = [
  { icon: Sparkles, label: "AIで整理する", desc: "今の状態を3点で整理", href: "/ai-assistant" },
  { icon: ClipboardList, label: "状態をチェック", desc: "20以上のセルフ診断", href: "/articles?tab=tools" },
  { icon: BookOpen, label: "記事から知る", desc: "支援職の消耗の記事", href: "/articles" },
  { icon: MessageCircle, label: "LINEで繋がる", desc: "解説と再開のお知らせ", href: PAUSED_LINE_URL, external: true },
] as const;

export default function StartRow() {
  return (
    <section className="px-5 md:px-6 py-8 md:py-12 bg-white border-b border-stone-100">
      <div className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-base md:text-xl font-light text-stone-900 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>まず、ここから始められます</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {ITEMS.map((it) => {
            const Icon = it.icon;
            const inner = (
              <>
                <Icon className="w-4 h-4 flex-shrink-0" style={{ color: it.label === "LINEで繋がる" ? "#06C755" : "#8FAF9F" }} />
                <span className="min-w-0">
                  <span className="block text-[13px] font-medium text-stone-800 leading-snug">{it.label}</span>
                  <span className="block text-[11px] text-stone-500 leading-snug mt-0.5">{it.desc}</span>
                </span>
              </>
            );
            const cls = "flex items-start gap-2.5 p-3 rounded-xl border border-stone-200 bg-stone-50 hover:border-[#8FAF9F]/60 transition-colors min-h-[64px]";
            return "external" in it && it.external ? (
              <a key={it.label} href={it.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => track(it.label)}>{inner}</a>
            ) : (
              <Link key={it.label} to={it.href} className={cls} onClick={() => track(it.label)}>{inner}</Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

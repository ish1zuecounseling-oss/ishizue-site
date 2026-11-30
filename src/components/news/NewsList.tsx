/**
 * NewsList.tsx — お知らせの一覧(日付・見出し・矢印)。トップページの欄と /news で共通に使う(2026-11-30)
 */
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { NEWS_CATEGORY_LABEL, formatNewsDate, type NewsItem } from "../../data/news";

export default function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="border-t border-stone-200">
      {items.map((n) => (
        <li key={n.id} className="border-b border-stone-200">
          <Link to={`/news/${n.id}`} className="group flex items-start gap-4 py-5 px-1 hover:bg-white/70 transition-colors rounded-sm">
            <span className="flex-1 min-w-0">
              <span className="flex items-center gap-2.5 mb-2">
                <time dateTime={n.date} className="text-[13px] tracking-[0.06em] text-stone-500 tabular-nums">{formatNewsDate(n.date)}</time>
                <span className="text-[10.5px] px-2 py-0.5 rounded-full border border-[#8FAF9F]/50 text-[#5f8a76]">{NEWS_CATEGORY_LABEL[n.category]}</span>
              </span>
              <span className="block text-[15px] md:text-base font-medium text-stone-800 leading-[1.75]" style={{ wordBreak: "auto-phrase" } as Record<string, string>}>{n.title}</span>
            </span>
            <ArrowUpRight className="w-5 h-5 mt-7 flex-shrink-0 text-stone-400 group-hover:text-[#5f8a76] transition-colors" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

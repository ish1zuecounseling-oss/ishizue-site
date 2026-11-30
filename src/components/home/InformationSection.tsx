/**
 * InformationSection.tsx — トップページの「いしずえからのお知らせ」(最新3件)(2026-11-30)
 * 中身は src/data/news.ts。お知らせが1件もないときは出さない。
 */
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { NEWS } from "../../data/news";
import NewsList from "../news/NewsList";

export default function InformationSection() {
  if (NEWS.length === 0) return null;
  return (
    <section className="py-12 md:py-16 px-4 md:px-6" aria-labelledby="home-info-title">
      <div className="max-w-3xl mx-auto bg-[#F7F9F8] border border-stone-200/80 rounded-[28px] px-6 py-9 md:px-10 md:py-12">
        <p className="text-[11px] tracking-[0.3em] text-[#5f8a76] font-medium mb-3">INFORMATION</p>
        <h2 id="home-info-title" className="text-2xl md:text-[28px] text-stone-800 mb-5 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          いしずえからのお知らせ
        </h2>
        <Link to="/news" className="inline-flex items-center gap-6 pb-2 mb-6 border-b border-stone-400 text-[15px] font-medium text-stone-700 hover:text-stone-900">
          お知らせ一覧
          <ArrowUpRight className="w-5 h-5 text-stone-500" strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <NewsList items={NEWS.slice(0, 3)} />
      </div>
    </section>
  );
}

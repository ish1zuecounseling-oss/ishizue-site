/**
 * News.tsx — お知らせ一覧(/news)と、お知らせ1件のページ(/news/:id)(2026-11-30)
 * 中身は src/data/news.ts。受付状況は siteStatus.ts の ACCEPTING_NEW_CLIENTS から自動で出す。
 */
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { NEWS, NEWS_CATEGORY_LABEL, formatNewsDate } from "../data/news";
import { ACCEPTING_NEW_CLIENTS, LINE_SUBTEXT, PAUSED_LINE_URL, trackPausedLineClick } from "../data/siteStatus";
import HotlineList from "../components/HotlineList";
import NewsList from "../components/news/NewsList";

const SITE = "https://www.ishizue-counseling.jp";
const SERIF = { fontFamily: "'Noto Serif JP', serif" };

function StatusBox() {
  return (
    <div className="mb-8 p-5 rounded-2xl border border-[#8FAF9F]/40 bg-[#EDF3EF]">
      <p className="flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#5f8a76] font-medium mb-2">
        <Info className="w-4 h-4" aria-hidden="true" />現在の受付状況
      </p>
      {ACCEPTING_NEW_CLIENTS ? (
        <p className="text-sm text-stone-700 leading-[1.9]">新規のご相談を受け付けています。初回のメール相談は無料です。</p>
      ) : (
        <p className="text-sm text-stone-700 leading-[1.9]">
          現在、新規のご相談の受付を休止しています。再開するときは、
          <a href={PAUSED_LINE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">LINE</a>
          にご登録の方へ先にお知らせします。
        </p>
      )}
    </div>
  );
}

function NewsIndex() {
  return (
    <>
      <Helmet>
        <title>お知らせ｜こころの相談室 いしずえ</title>
        <meta name="description" content="こころの相談室 いしずえからのお知らせです。受付状況、新しい記事や機能、LINEでのご案内をお知らせします。" />
        <link rel="canonical" href={`${SITE}/news`} />
      </Helmet>
      <div className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <p className="text-[11px] tracking-[0.3em] text-[#5f8a76] font-medium mb-3">INFORMATION</p>
        <h1 className="text-2xl md:text-[28px] text-stone-800 mb-8 tracking-wide" style={SERIF}>いしずえからのお知らせ</h1>
        <StatusBox />
        <NewsList items={NEWS} />
      </div>
    </>
  );
}

function NewsDetail({ id }: { id: string }) {
  const i = NEWS.findIndex((n) => n.id === id);
  const n = NEWS[i];
  if (!n) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16">
        <Helmet><title>お知らせが見つかりません｜こころの相談室 いしずえ</title><meta name="robots" content="noindex" /></Helmet>
        <p className="text-sm text-stone-600 mb-6">このお知らせは見つかりませんでした。</p>
        <Link to="/news" className="text-sm underline underline-offset-2">お知らせ一覧へ</Link>
      </div>
    );
  }
  const external = n.link && /^https?:/.test(n.link.href);
  const newer = NEWS[i - 1];
  const older = NEWS[i + 1];
  return (
    <>
      <Helmet>
        <title>{`${n.title}｜お知らせ｜こころの相談室 いしずえ`}</title>
        <meta name="description" content={n.body[0]} />
        <link rel="canonical" href={`${SITE}/news/${n.id}`} />
      </Helmet>
      <div className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <Link to="/news" className="inline-flex items-center gap-1.5 text-[13px] text-stone-500 hover:text-stone-800 mb-8">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />お知らせ一覧
        </Link>
        <article className="bg-white border border-stone-200/80 rounded-[24px] px-6 py-8 md:px-10 md:py-10">
          <p className="flex items-center gap-2.5 mb-4">
            <time dateTime={n.date} className="text-[13px] tracking-[0.06em] text-stone-500 tabular-nums">{formatNewsDate(n.date)}</time>
            <span className="text-[10.5px] px-2 py-0.5 rounded-full border border-[#8FAF9F]/50 text-[#5f8a76]">{NEWS_CATEGORY_LABEL[n.category]}</span>
          </p>
          <h1 className="text-xl md:text-2xl text-stone-800 leading-[1.6] mb-6" style={{ ...SERIF, wordBreak: "auto-phrase" } as Record<string, string>}>{n.title}</h1>
          <div className="space-y-4 text-[15px] text-stone-700 leading-[2]">
            {n.body.map((t, k) => <p key={k}>{t}</p>)}
          </div>
          {n.sections?.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-lg text-stone-800 leading-[1.7] mb-3" style={{ ...SERIF, wordBreak: "auto-phrase" } as Record<string, string>}>{s.heading}</h2>
              <div className="space-y-3 text-[15px] text-stone-700 leading-[2]">
                {s.body.map((t, k) => <p key={k}>{t}</p>)}
              </div>
              {s.hotlines && <HotlineList ids={["yorisoi", "kokoro", "inochiSos"]} className="mt-5 p-5 rounded-2xl bg-[#fbf7ef] border border-[#ece3d3] space-y-2 text-sm text-stone-700 leading-[1.9]" />}
              {s.image && (
                <figure className="mt-5">
                  <img src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} loading="lazy" className="block w-full max-w-[340px] h-auto mx-auto rounded-2xl border border-stone-200" />
                  {s.image.note && <figcaption className="mt-2 text-center text-xs text-stone-500">{s.image.note}</figcaption>}
                </figure>
              )}
            </section>
          ))}
          {n.link && (
            external ? (
              <a href={n.link.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-white" style={{ background: "#5f8a76" }}>
                {n.link.label}<ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <Link to={n.link.href} className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-white" style={{ background: "#5f8a76" }}>
                {n.link.label}<ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )
          )}
          {n.lineAdd && (
            <div className="mt-8 pt-6 border-t border-stone-200">
              <p className="text-sm text-stone-700 leading-relaxed">まだLINEに登録していない方は、こちらから登録できます。</p>
              <a href={PAUSED_LINE_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackPausedLineClick("NewsLineAdd")} className="mt-3 inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white" style={{ background: "#057a3a" }}>
                LINEに登録する
              </a>
              <p className="mt-2 text-xs text-stone-500 leading-relaxed">{LINE_SUBTEXT}</p>
            </div>
          )}
        </article>
        {(newer || older) && (
          <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="前後のお知らせ">
            {older && <Link to={`/news/${older.id}`} className="block p-4 rounded-xl border border-stone-200 bg-white text-sm text-stone-700 hover:border-[#8FAF9F]"><span className="block text-[11px] text-stone-400 mb-1">前のお知らせ</span>{older.title}</Link>}
            {newer && <Link to={`/news/${newer.id}`} className="block p-4 rounded-xl border border-stone-200 bg-white text-sm text-stone-700 hover:border-[#8FAF9F] sm:col-start-2"><span className="block text-[11px] text-stone-400 mb-1">次のお知らせ</span>{newer.title}</Link>}
          </nav>
        )}
      </div>
    </>
  );
}

export default function News() {
  const { id } = useParams();
  return id ? <NewsDetail id={id} /> : <NewsIndex />;
}

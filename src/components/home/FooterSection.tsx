import { ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus";

/** トップページの末尾。料金・規約へのリンクは、全ページ共通のフッター(Layout.tsx)にある */
export default function FooterSection() {
  return (
    <footer className="py-10 px-5 border-t border-stone-100 bg-stone-50">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-stone-500 text-xs mb-1">
          {ACCEPTING_NEW_CLIENTS
            ? "フォームが難しい場合は、メールでも受け付けています"
            : "サイトや個人情報についてのお問い合わせは、メールで受け付けています"}
        </p>
        <a href="mailto:ish1zue.counseling@gmail.com" className="text-stone-600 text-sm font-medium hover:text-stone-900 transition-colors underline underline-offset-2">
          ish1zue.counseling@gmail.com
        </a>
      </div>
    </footer>
  );
}

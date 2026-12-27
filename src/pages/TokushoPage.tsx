import { Helmet } from "react-helmet-async"
import { Link } from "react-router-dom"
import { CREDIT_NOTE, MAIL_CANCEL, MAIL_LIMIT, MAIL_OUR_SIDE, MAIL_REPLY, ONLINE_CANCEL, ONLINE_OUR_SIDE, ONLINE_RESCHEDULE, REFUND_TIMING, RESCHEDULE_NOTE, UNAVOIDABLE, rowsToText } from "../data/cancelPolicy"

export default function TokushoPage() {
  return (
    <>
      <Helmet>
        <title>特定商取引法に基づく表記｜こころの相談室 いしずえ</title>
        <meta name="description" content="こころの相談室 いしずえの特定商取引法に基づく表記です。" />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://www.ishizue-counseling.jp/tokusho" />
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-xl font-bold text-stone-800 mb-8">特定商取引法に基づく表記</h1>

        <div className="space-y-4">
          {[
            { label: "事業者名", value: "こころの相談室 いしずえ" },
            { label: "運営責任者", value: "松本龍児（公認心理師）" },
            { label: "所在地", value: "請求があった場合、遅滞なく開示します" },
            { label: "電話番号", value: "請求があった場合、遅滞なく開示します" },
            { label: "メールアドレス", value: "ish1zue.counseling@gmail.com" },
            { label: "サービス名", value: "オンラインカウンセリング（メール相談・ビデオ面談）" },
            {
              label: "料金",
              value: "【無料】初回メール相談（1往復）：0円\n【有料】オンライン面談 初回体験（30分）：5,000円\n【有料】オンライン面談（30分）：8,000円\n【有料】オンライン面談（60分）：12,000円\n【有料】メールカウンセリング 2週間プラン（最大週5往復）：8,000円\n【有料】メールカウンセリング 4週間プラン（最大週5往復）：15,000円\n※料金は税込表記。詳細はサービスページをご確認ください"
            },
            { label: "お支払い方法", value: "銀行振込のみ（前払い）" },
            { label: "商品代金以外の必要料金", value: "お振込みの際の振込手数料はお客様のご負担となります\n返金する場合の振込手数料は当方が負担します" },
            { label: "お支払い期限", value: "オンライン面談：面談の2日前まで\nメールカウンセリング：プラン開始前まで\n期限までにお振込みが確認できない場合は、予約を取り消します（料金はかかりません）" },
            { label: "サービス提供時期", value: "お支払い確認後、原則3営業日以内にご案内します\nメールカウンセリング：" + MAIL_REPLY + "。" + MAIL_LIMIT },
            {
              label: "キャンセルポリシー",
              value: [
                "有料のオンライン面談とメールカウンセリングの条件です。初回メール相談は無料のため、キャンセル料の対象ではありません。",
                "【オンライン面談：ご利用者さまのご都合によるキャンセル】\n" + rowsToText(ONLINE_CANCEL),
                "【オンライン面談：残りの50%を次回に充てるとき】\n" + CREDIT_NOTE,
                "【オンライン面談：日程の変更】\n" + rowsToText(ONLINE_RESCHEDULE) + "\n" + RESCHEDULE_NOTE + "\n" + UNAVOIDABLE,
                "【オンライン面談：当方の都合・通信トラブル】\n" + rowsToText(ONLINE_OUR_SIDE),
                "【メールカウンセリング：ご利用者さまのご都合】\n" + rowsToText(MAIL_CANCEL),
                "【メールカウンセリング：当方の側に理由があるとき】\n" + rowsToText(MAIL_OUR_SIDE),
              ].join("\n\n")
            },
            { label: "返品・返金", value: "返金の条件は、上のキャンセルポリシーのとおりです。" + REFUND_TIMING },
            {
              label: "サービス提供方法",
              value: "オンライン（Google Meet・メール）\n※対面カウンセリングは行っておりません"
            },
            { label: "領収書・明細", value: "ご希望の方には発行いたします。上のメールアドレスへご依頼ください" },
          ].map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[112px_1fr] sm:grid-cols-[160px_1fr] gap-4 py-3 border-b border-stone-100">
              <span className="text-sm font-medium text-stone-600">{label}</span>
              <span className="text-sm text-stone-700 whitespace-pre-line min-w-0 [overflow-wrap:anywhere]">{value}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-stone-600 mt-8">
          サービスの内容と料金の詳細は、<Link to="/service" className="underline underline-offset-2">サービス・料金のページ</Link>をご覧ください。
        </p>

        <p className="text-stone-400 text-xs mt-8">
          制定日：2026年4月　最終更新：2026年12月
        </p>
      </div>
    </>
  )
}

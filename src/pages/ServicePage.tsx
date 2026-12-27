/**
 * ServicePage.tsx — サービス・料金のご案内(/service)(2026-12)
 *
 * - 受付状況は siteStatus.ts の ACCEPTING_NEW_CLIENTS から自動で出す。休止中は「受付再開時の内容」と明示し、申し込みへの案内は出さない。
 * - キャンセル・日程変更・途中終了の条件は src/data/cancelPolicy.ts にあり、特定商取引法に基づく表記と同じ文を出している。
 * - 料金・支払いの文言は、特定商取引法に基づく表記(TokushoPage.tsx)と利用規約(ServiceTerms.tsx)にそろえている。
 *   どちらかを直すときは、このページと、トップの料金(Home.tsx / GuideSection.tsx)、/for-helpers のよくある質問も一緒に直す。
 */
import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Info } from "lucide-react";
import { ACCEPTING_NEW_CLIENTS, PAUSED_LINE_URL, trackPausedLineClick } from "../data/siteStatus";
import { CREDIT_NOTE, FREE_ONLY_NOTE, MAIL_CANCEL, MAIL_LIMIT, MAIL_OUR_SIDE, MAIL_REPLY, ONLINE_CANCEL, ONLINE_OUR_SIDE, ONLINE_RESCHEDULE, REFUND_TIMING, RESCHEDULE_NOTE, UNAVOIDABLE } from "../data/cancelPolicy";
import { flowItems } from "../components/home/homeData";
import { HotlineInline } from "../components/HotlineList";

const URL_SELF = "https://www.ishizue-counseling.jp/service";
const TITLE = "サービス・料金のご案内｜こころの相談室 いしずえ";
const DESC =
  "こころの相談室 いしずえのオンラインカウンセリング（面談・メール）の内容、料金、お支払い方法、ご利用開始までの流れ、キャンセル・返金の条件をまとめたページです。" +
  (ACCEPTING_NEW_CLIENTS ? "" : "現在、新規のご相談の受付は休止中です。");
const SERIF = { fontFamily: "'Noto Serif JP', serif" };
const H3 = "text-[15px] font-medium text-stone-800 pt-2";
const LINK = "underline underline-offset-2 hover:text-stone-900";

const TOC = [
  ["about", "サービスの概要"],
  ["target", "対象となるご相談"],
  ["first-mail", "初回メール相談（無料）"],
  ["online", "オンライン面談（有料）"],
  ["mail", "メールカウンセリング（有料）"],
  ["price", "料金"],
  ["payment", "お支払い方法"],
  ["flow", "ご利用開始までの流れ"],
  ["cancel", "キャンセル・日程変更・返金"],
  ["status", "現在の受付状況"],
] as const;

const PRICES = [
  { group: "無料", rows: [["初回メール相談", "1往復", "無料"]] },
  { group: "有料：オンライン面談", rows: [["初回体験", "30分", "5,000円"], ["通常", "30分", "8,000円"], ["通常", "60分", "12,000円"]] },
  { group: "有料：メールカウンセリング", rows: [["2週間プラン", "最大週5往復", "8,000円"], ["4週間プラン", "最大週5往復", "15,000円"]] },
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 pt-10 mt-10 border-t border-stone-200">
      <h2 className="text-lg md:text-xl text-stone-800 mb-5 tracking-wide" style={SERIF}>{title}</h2>
      <div className="space-y-4 text-[15px] text-stone-700 leading-[1.95]">{children}</div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return <ul className="list-disc pl-5 space-y-1.5">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

function Rows({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="border-y border-stone-200 divide-y divide-stone-200">
      {rows.map(([k, v]) => (
        <div key={k} className="py-3 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
          <dt className="text-sm font-medium text-stone-600">{k}</dt>
          <dd className="text-[15px] text-stone-800">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function StatusText() {
  if (ACCEPTING_NEW_CLIENTS) return <p>新規のご相談を受け付けています。初回のメール相談は無料です。</p>;
  return (
    <p>
      現在、新規のご相談の受付を休止しています。このページは、<strong className="font-medium text-stone-900">受付を再開したときのサービス内容と料金</strong>のご案内です。いまは新しいお申し込みをお受けしていません。
    </p>
  );
}

export default function ServicePage() {
  const { hash } = useLocation();
  // ほかのページから /service#cancel のように開いたとき、その見出しまで動かす(ScrollToTop は hash 付きの URL を扱わない)
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={URL_SELF} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={URL_SELF} />
        <meta property="og:site_name" content="こころの相談室 いしずえ" />
        <meta property="og:image" content="https://www.ishizue-counseling.jp/ogp.png" />
      </Helmet>

      <div className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <p className="text-[11px] tracking-[0.3em] text-[#5f8a76] font-medium mb-3">SERVICE</p>
        <h1 className="text-2xl md:text-[28px] text-stone-800 mb-8 tracking-wide" style={SERIF}>サービス・料金のご案内</h1>

        <div className="mb-8 p-5 rounded-2xl border border-[#8FAF9F]/40 bg-[#EDF3EF] text-sm text-stone-700 leading-[1.9]">
          <p className="flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#5f8a76] font-medium mb-2">
            <Info className="w-4 h-4" aria-hidden="true" />{ACCEPTING_NEW_CLIENTS ? "受付中です" : "新規受付は休止中です"}
          </p>
          <StatusText />
        </div>

        <nav aria-label="このページの内容">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 text-sm text-stone-600">
            {TOC.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className={`inline-block py-1.5 ${LINK}`}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <Section id="about" title="サービスの概要">
          <p>支援職の方のための、オンラインのカウンセリングです。公認心理師の松本龍児が担当します。</p>
          <p>「もっと頑張る」ための助言ではなく、なぜ消耗するのかを一緒に整理し、負担を減らすことから始めます。</p>
          <List items={[
            "方法は、オンライン面談（Google Meet）とメールの2つです。対面のカウンセリングは行っていません",
            "1回だけのご利用もできます。続けることを前提にしたご案内はしていません",
            "医療行為ではありません。診断や薬の処方は行わず、症状の改善を保証するものでもありません",
          ]} />
          <p className="text-sm"><Link to="/profile" className={LINK}>カウンセラーの紹介を見る</Link></p>
        </Section>

        <Section id="target" title="対象となるご相談">
          <p>福祉・医療・教育・心理職など、支援の仕事をしている18歳以上の方が対象です。たとえば、次のようなご相談です。</p>
          <List items={[
            "仕事が終わっても、利用者のことが頭から離れない",
            "以前は感じていたやりがいが薄れてきた",
            "同僚にも家族にも、なかなか相談できない",
            "休んでいても、罪悪感が消えない",
            "このまま仕事を続けられるか不安がある",
          ]} />
          <p>何が負担なのか、まだ整理できていない状態でもご相談いただけます。</p>
          <h3 className="text-[15px] font-medium text-stone-800 pt-2">お受けできない場合</h3>
          <List items={[
            "急性期の精神疾患の治療中の方（主治医にご相談ください）",
            "精神科・心療内科に通院中で、主治医の了承が得られていない方",
            "自分や他人を傷つける差し迫った危険がある方",
            "18歳未満の方",
          ]} />
          <p className="text-sm">くわしくは<Link to="/terms" className={LINK}>ご利用規約・緊急時対応について</Link>をご覧ください。</p>
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50 text-sm space-y-1.5">
            <p className="font-medium text-stone-800">いま、命に関わる危険があるとき</p>
            <p>このサービスでは、すぐに対応することができません。救急は119、警察は110へ連絡してください。</p>
            <p>相談窓口：<HotlineInline id="yorisoi" /></p>
          </div>
        </Section>

        <Section id="first-mail" title="初回メール相談（無料）">
          <p>いまの状況を、文章で整理する1往復のやりとりです。料金はかかりません。返信の目安は2営業日以内です。</p>
          <p className="p-4 rounded-xl border border-[#8FAF9F]/40 bg-[#EDF3EF] text-sm text-stone-800">{FREE_ONLY_NOTE}</p>
          <p>初回メール相談のあと、有料のサービスに進むかどうかは、ご自分で決めていただけます。</p>
        </Section>

        <Section id="online" title="オンライン面談（有料）">
          <p>Google Meetを使い、画面越しにお話しします。初めての方には、30分の初回体験（5,000円）があります。続けるかどうかは、そのあとに決めていただけます。</p>
          <List items={[
            "プライバシーが守られる場所からご参加ください",
            "面談の時間は延長しません。開始が遅れた場合も、終了時刻は予定どおりです",
            "録音・文字起こしに同意された方には、整理した内容を面談レポート（PDF）でお送りします。同意しなくても、面談の内容は変わりません",
          ]} />
        </Section>

        <Section id="mail" title="メールカウンセリング（有料）">
          <p>期間を決めて、メールでやりとりを続けるプランです。いきなり話すのが不安な方も、ご自分のペースで文章を書きながら整理できます。1往復だけの「初回メール相談（無料）」とは、別のサービスです。</p>
          <List items={[
            "期間は2週間または4週間です",
            MAIL_REPLY + "。すぐにお返事をすることはできません",
            MAIL_LIMIT,
          ]} />
        </Section>

        <Section id="price" title={ACCEPTING_NEW_CLIENTS ? "料金" : "料金（受付再開時）"}>
          <p>{FREE_ONLY_NOTE}</p>
          {PRICES.map(({ group, rows }) => (
            <div key={group}>
              <h3 className="text-sm font-medium text-stone-600 mb-1">{group}</h3>
              <dl className="border-y border-stone-200 divide-y divide-stone-200">
                {rows.map(([name, unit, price]) => (
                  <div key={name + unit} className="flex justify-between items-baseline gap-3 py-3">
                    <dt>{name}<span className="ml-2 text-[13px] text-stone-500">{unit}</span></dt>
                    <dd className="text-stone-900 font-medium whitespace-nowrap tabular-nums">{price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p className="text-sm text-stone-600">料金はすべて税込です。</p>
        </Section>

        <Section id="payment" title="お支払い方法">
          <Rows rows={[
            ["方法", "銀行振込のみ（前払い）"],
            ["期限：オンライン面談", "面談の2日前まで。振込先は、日程が決まったあとにご案内します"],
            ["期限：メール", "プラン開始前まで"],
            ["期限を過ぎた場合", "お振込みを確認できないときは、予約を取り消します（料金はかかりません）"],
            ["振込手数料", "お振込みのときはご利用者さま、返金のときは当方が負担します"],
            ["領収書・明細", "ご希望の方に発行します"],
          ]} />
        </Section>

        <Section id="flow" title={ACCEPTING_NEW_CLIENTS ? "ご利用開始までの流れ" : "ご利用開始までの流れ（受付再開後）"}>
          {!ACCEPTING_NEW_CLIENTS && <p className="text-sm text-stone-600">受付を再開したあとの流れです。いまはお申し込みいただけません。</p>}
          <ol className="space-y-3">
            {flowItems.map((f) => (
              <li key={f.step} className="p-5 rounded-2xl border border-stone-200 bg-white">
                <p className="text-[11px] tracking-[0.14em] text-[#5f8a76] font-medium mb-1">STEP {f.step}</p>
                <p className="font-medium text-stone-800">{f.title}</p>
                <p className="text-sm text-stone-600 mt-1">{f.desc}</p>
                <p className="text-[13px] text-stone-500 mt-1">{f.note}</p>
              </li>
            ))}
          </ol>
          <p>オンライン面談は、日程が決まったあとに振込先をご案内し、お振込みの確認で予約が確定します。メールカウンセリングは、お振込みのあと、最初のご相談メールを送っていただいたときに始まります。</p>
        </Section>

        <Section id="cancel" title="キャンセル・日程変更・返金">
          <p>ここに書いているのは、有料のオンライン面談とメールカウンセリングの条件です。初回メール相談は無料のため、キャンセル料の対象ではありません。</p>

          <h3 className={H3}>オンライン面談：キャンセルするとき</h3>
          <Rows rows={ONLINE_CANCEL} />
          <p className="text-sm text-stone-600">
            例：金曜日の19時からの面談では、木曜日の19時までのご連絡ならキャンセル料はかかりません。そのあと木曜日のうちは50%、金曜日になってからは100%です。
          </p>
          <p className="text-sm text-stone-600">開始時刻から20分たっても接続やご連絡がない場合は終了し、ご連絡がなかった場合と同じ扱いになります。</p>
          <h3 className={H3}>オンライン面談：残りの50%を次回に充てるとき</h3>
          <p>{CREDIT_NOTE}</p>

          <h3 className={H3}>オンライン面談：日程を変えるとき</h3>
          <Rows rows={ONLINE_RESCHEDULE} />
          <p className="text-sm text-stone-600">{RESCHEDULE_NOTE}</p>
          <p className="text-sm text-stone-600">
            例：60分の面談（12,000円）を、24時間前を過ぎた前日に変更する場合、キャンセル料は6,000円です。残りの6,000円を新しい面談の料金に充てると、追加のお支払いは6,000円です。
          </p>
          <p>{UNAVOIDABLE}</p>

          <h3 className={H3}>オンライン面談：当方の都合・通信トラブルのとき</h3>
          <Rows rows={ONLINE_OUR_SIDE} />
          <p className="text-sm text-stone-600">例：60分の面談（12,000円）を、当方の都合で開始から40分で中断した場合は、行えなかった20分に当たる4,000円を返金します。</p>

          <h3 className={H3}>メールカウンセリング：ご利用者さまのご都合のとき</h3>
          <Rows rows={MAIL_CANCEL} />

          <h3 className={H3}>メールカウンセリング：当方の側に理由があるとき</h3>
          <Rows rows={MAIL_OUR_SIDE} />

          <h3 className={H3}>返金の時期</h3>
          <p>{REFUND_TIMING}</p>
        </Section>

        <Section id="status" title="現在の受付状況">
          <StatusText />
          {ACCEPTING_NEW_CLIENTS ? (
            <Link to="/#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-white" style={{ background: "#5f8a76" }}>
              お問い合わせフォームへ<ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          ) : (
            <p>
              再開するときは、
              <a href={PAUSED_LINE_URL} target="_blank" rel="noopener noreferrer" className={LINK} onClick={() => trackPausedLineClick("service_page")}>LINE</a>
              にご登録の方へ先にお知らせします。
            </p>
          )}
        </Section>

        <nav aria-label="規約など" className="pt-8 mt-10 border-t border-stone-200">
          <p className="text-sm font-medium text-stone-600 mb-2">あわせてご確認ください</p>
          <ul className="text-sm text-stone-600">
            <li><Link to="/terms" className={`inline-block py-1.5 ${LINK}`}>ご利用規約・緊急時対応について</Link></li>
            <li><Link to="/privacy" className={`inline-block py-1.5 ${LINK}`}>プライバシーポリシー</Link></li>
            <li><Link to="/tokusho" className={`inline-block py-1.5 ${LINK}`}>特定商取引法に基づく表記</Link></li>
          </ul>
        </nav>
      </div>
    </>
  );
}

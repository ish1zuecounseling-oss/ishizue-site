import { Helmet } from "react-helmet-async"
import { Link } from "react-router-dom"
import { MAIL_LIMIT, MAIL_REPLY, REFUND_TIMING, UNAVOIDABLE } from "../data/cancelPolicy"
import { HotlineInline } from "../components/HotlineList"

export default function ServiceTerms() {
  return (
    <>
      <Helmet>
        <title>ご利用規約・緊急時対応について｜こころの相談室 いしずえ</title>
        <meta name="description" content="こころの相談室 いしずえのご利用規約・守秘義務・緊急時対応についての説明です。" />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://www.ishizue-counseling.jp/terms" />
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-xl font-bold text-stone-800 mb-8">ご利用規約・緊急時対応について</h1>

        <div className="space-y-8 text-sm text-stone-600 leading-[1.9]">

          {/* 緊急時対応 - 最初に目立たせる */}
          <div className="p-4 rounded-xl border-2 border-stone-200 bg-stone-50">
            <h2 className="text-base font-medium text-stone-800 mb-3">⚠️ 本サービスが対応できないケース</h2>
            <p className="mb-2">以下の状態の方は、本サービスよりも先に医療機関または緊急相談窓口にご連絡ください。</p>
            <ul className="list-disc pl-5 space-y-1 text-stone-600">
              <li>死にたい・消えてしまいたいという気持ちが強く、今すぐ行動しそうな状態</li>
              <li>急性の精神症状（強い幻覚・幻聴・混乱状態など）がある</li>
              <li>自傷・他害の危険性が今すぐある状態</li>
            </ul>
            <div className="mt-3 pt-3 border-t border-stone-200 space-y-1 text-xs text-stone-500">
              <p>🆘 <HotlineInline id="yorisoi" /></p>
              <p>🆘 <HotlineInline id="inochiFree" /></p>
              <p>🆘 救急：119 ／ 警察：110</p>
            </div>
            <p className="mt-3 text-xs text-stone-400">
              ※本サービスはカウンセリングサービスであり、医療機関ではありません。精神科的な診断・処方は行いません。
            </p>
          </div>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">1. 守秘義務</h2>
            <p>
              ご相談内容は、守秘義務のもと厳重に管理いたします。
              ご本人の同意なく第三者に開示することはありません。
            </p>
            <p className="mt-2">ただし、以下の場合は安全確保を優先して例外対応をとる場合があります。</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>ご本人や第三者の生命・身体に危険が及ぶと判断される場合</li>
              <li>法令に基づく情報開示要請があった場合</li>
              <li>児童虐待等、通告義務が生じる場合</li>
            </ul>
            <p className="mt-2 text-stone-500">
              ※守秘義務の範囲・例外については、初回相談時にご説明します。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">2. サービスの性質</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>本サービスはカウンセリング（心理相談）であり、医療行為ではありません</li>
              <li>精神科的診断・薬の処方・病状の診断は行いません</li>
              <li>症状の改善を保証するものではありません</li>
              <li>医療機関との並行利用を妨げるものではありません</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">3. 対象外となる方</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>現在、急性期の精神疾患の治療中の方（主治医にご相談ください）</li>
              <li>精神科・心療内科に通院中で、主治医の了承が得られていない方</li>
              <li>自分や他人を傷つける差し迫った危険がある方（医療機関や相談窓口をご案内します）</li>
              <li>未成年の方（18歳未満）</li>
              <li>カウンセリングを目的としない方（ハラスメント目的等）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">4. 面談環境について</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>オンライン面談にはGoogle Meetを使用します</li>
              <li>プライバシーが確保できる環境でのご参加をお願いします</li>
              <li>通信トラブルで面談を続けられなかった場合は、日程を振り替えて対応します。原因が分からない場合も同じです。原則として返金はいたしません。ただし、当方の回線や機器が原因と確認でき、振替の日程も合わない場合は、全額を返金します（開始後に途中まで行えた場合は、次の項目のとおりです）</li>
              <li>当方の都合で開始前に中止する場合は、日程の振替か、全額の返金をお選びいただけます。開始後に中断する場合（当方の回線や機器の故障による中断を含みます）は、原則として、行えなかった時間に当たる料金を返金します。開始直後など、面談が実質的に成立していない場合は、全額を返金します</li>
              <li>面談の時間は延長しません。開始が遅れた場合も、終了時刻は予定どおりとします</li>
              <li>開始時刻から20分たっても接続やご連絡がない場合は終了し、ご連絡がなかった場合のキャンセルとして扱います（面談料金の100%）</li>
              <li>キャンセル料と日程変更の条件は、<Link to="/service#cancel" className="underline underline-offset-2">サービス・料金のページ</Link>のとおりです。{UNAVOIDABLE}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">5. メールカウンセリングについて</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>{MAIL_REPLY}</li>
              <li>{MAIL_LIMIT}</li>
              <li>メールカウンセリングでは、すぐにお返事をすることができません。命に関わるような緊急のときは、救急（119）や相談窓口をご利用ください</li>
              <li>当方の体調不良などで返信が遅れる場合は、その旨をお知らせし、遅れた日数分だけプランの期間を延長します（当方の通信障害による遅れも同じです）</li>
              <li>プランの開始後に、ご利用者さまのご都合でキャンセル・途中終了される場合、返金はありません</li>
              <li>当方の都合でサービスを続けられなくなった場合は、全額を返金します</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">6. 記録と録音</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>ご相談の記録（面談の録音と文字起こしを含みます）は、最後のご利用から5年間保管し、その後は復元できない方法で消去します</li>
              <li>面談の録音は、ご利用者さまと当方の双方が同意した場合に限り行えます</li>
              <li>ご相談の内容を、ご本人の同意なく、AIサービスや検索サービスなどの外部のサービスに入力することはありません（録音・文字起こしと、当方のパソコンの中だけで動くAIを使った記録の整理は、プライバシーポリシーのとおり、ご同意をいただいた場合に限ります）</li>
              <li>面談レポートは、録音・文字起こしにご同意いただいた方にお送りします</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">7. 緊急時の対応</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>お申し込みの際に、ご住所（建物名・部屋番号まで）と電話番号、緊急連絡先（任意）を伺います</li>
              <li>生命や身体に差し迫った危険があると判断した場合は、ご本人の同意がなくても、救急・警察や緊急連絡先に連絡することがあります（1. 守秘義務の例外）</li>
              <li>主治医がいらっしゃる場合は、ご本人の同意のうえで主治医と連携します</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">8. 支援以外の関係について</h2>
            <p>
              カウンセリングの関係を守るため、個人的な連絡先の交換や、物品の売買・仕事の依頼など、支援以外の関係は持ちません。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">9. 終了・中断</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>ご利用者さまは、いつでもカウンセリングを終えることができます</li>
              <li>医療機関での治療を優先したほうがよいと判断した場合などは、当方から終了や中断をご提案し、適切な相談先をご案内します。メールカウンセリングの場合は、全額を返金します</li>
              <li>注意しても改善されない利用規約の違反や、脅迫などの重大な違反がある場合は、当方からサービスを終了することがあります。この場合は、まだ提供していない分の料金を返金することを基本とします</li>
              <li>症状による混乱や、「死にたい」という気持ちを話されることを、利用規約の違反として扱うことはありません。安全の確保を優先します</li>
              <li>{REFUND_TIMING}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">10. 反社会的勢力の排除</h2>
            <p>
              当事業者は、暴力団等の反社会的勢力との関係を一切持たないことを宣言します。
              反社会的勢力に該当すると判断した場合、サービスの提供を中止し、支払い済み料金を返金することがあります。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-stone-800 mb-3">11. 規約の変更</h2>
            <p>本規約は、必要に応じて変更することがあります。変更後はサイト上に掲載します。</p>
          </section>

          <p className="text-stone-400 text-xs pt-6 border-t border-stone-100">
            制定日：2026年4月　最終更新：2026年12月
          </p>
        </div>
      </div>
    </>
  )
}

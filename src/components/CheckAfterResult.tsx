/**
 * チェック記事で、当てはまった数にかかわらず全員に同じ文面で出す案内。
 *
 * - CheckCareNote   … チェック項目のすぐ下。日常生活に影響が出ているときの医療機関への相談(0項目の人にも出す)
 * - CheckAfterResult … 本文の「結果を見たあとに」。どれも選択肢として示し、行動を指示しない。
 * 公的な相談先の情報提供であり、いしずえへの相談の案内(個別相談への誘導)はここに混ぜない。
 */
export function CheckCareNote() {
  return (
    <div className="p-4 rounded-xl my-4 bg-white border border-stone-200">
      <p className="text-sm text-stone-700 leading-[1.9] mb-2">
        当てはまる数にかかわらず、眠れない、食事がとれない、気分の落ち込みが続くなど、日常生活に影響が出ているときは、医療機関に相談することもできます。
      </p>
      <p className="text-xs text-stone-600 leading-[1.9]">
        結果のあとに選べることは、この下の<a href="#after-result" className="underline underline-offset-2">「結果を見たあとに」</a>にまとめています。
      </p>
    </div>
  )
}

/** 見出し(h2)は、記事のほうに <h2 id="after-result"> で書く(目次と区切りに使われるため) */
export default function CheckAfterResult() {
  return (
    <>
      <p>
        結果は、今日の答えから見えた傾向です。疲れや時期、思い浮かべた相手によっても変わります。結果をどう使うか、使わないかは、あなたが決めてかまいません。
        次のようなことも選べますが、どれも、必ずしなければならないことではありません。
      </p>
      <div className="card space-y-1.5 text-sm text-stone-600">
        <p>・何もせず、しばらく様子を見る、休む</p>
        <p>・気づいたことを、短くメモに残しておく（相手に見られる心配がなければ）</p>
        <p>・信頼できる人に、今の様子を話してみる</p>
        <p>・医療機関、職場の相談窓口、お住まいの地域の精神保健福祉センターなど、外部の支援を使う</p>
      </div>
      <p>
        相手からの暴力や脅し、断ったあとの仕返しが心配なときは、相手への対応を変えることを無理に試す必要はありません。
        電話やSNSの公的な相談先は、厚生労働省の「<a href="https://www.mhlw.go.jp/mamorouyokokoro/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">まもろうよ こころ</a>」で探せます。
      </p>
    </>
  )
}

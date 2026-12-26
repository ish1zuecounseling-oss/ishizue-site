/**
 * RefusalSafetyNote — 断る練習や、いつもと違う対応を勧める箇所の「前」に置く、共通の注意文。
 * 断ることが安全とは限らない場面(評価する立場の相手・ハラスメント・報復など)を先に示す。
 * 文言を変えるときは、このファイルだけを直せば、置いている記事すべてに反映される。
 */
export default function RefusalSafetyNote() {
  return (
    <div className="my-5 p-4 rounded-xl text-sm text-stone-700 leading-[1.9]" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
      <p className="font-medium text-stone-800 mb-1">無理に試す前に</p>
      <p className="mb-2">
        次のような場面では、断る練習や、いつもと違う対応を無理に試す必要はありません。そこで断れないのは、力不足だからではありません。
      </p>
      <ul className="space-y-1 mb-2 list-none pl-0">
        <li>・相手が上司など評価する立場で、断ると評価や仕事上の立場に不利益が出そうなとき</li>
        <li>・ハラスメントや暴力がある、または断ったあとの報復が心配なとき（家族やパートナーとの間でも同じです）</li>
        <li>・断ると、誰かの安全にすぐ影響が出そうなとき</li>
        <li>・心や体が限界に近く、試すこと自体が負担になるとき</li>
      </ul>
      <p>
        こうした場面では、断らずにその場をやり過ごすことも、自分を守る方法のひとつです。（相手に見られる心配がなければ）起きたことを記録しておく、信頼できる人や職場・外部の相談窓口に話す、といった選択肢もあります。どれも、必ずしなければならないことではありません。
      </p>
      {/* 公的な相談先の情報提供。いしずえへの相談の案内ではないので、混ざらないようにここには自サイトの案内を足さない */}
      <p className="mt-2">
        公的な相談先は、厚生労働省の「<a href="https://www.mhlw.go.jp/mamorouyokokoro/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">まもろうよ こころ</a>」で探せます。
      </p>
    </div>
  )
}

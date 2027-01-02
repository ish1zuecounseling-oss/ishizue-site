import { HotlineInline } from "./HotlineList"

/**
 * つらいときの共通の安全案内。文は、ここを直せば、使っている記事すべてに反映される。
 *
 *   SafetyContact … 受診できない時間帯の相談先と、差し迫ったときの119番。受診の案内のすぐ下に置く。
 *   SafetyCard    … 受診の案内が見える所にない記事に、1枚だけ置く。
 *
 * 閉じた中(よくある質問など)や、休止中だけの表示(PausedSwap)の中には置かない。
 */
const TEXT = "text-sm text-stone-600 leading-[1.9]"

export function SafetyContact({ className = "mt-3" }: { className?: string }) {
  return (
    <p className={`${TEXT} ${className}`}>
      受診できない時間帯や、まず誰かに話したいときは、<HotlineInline id="yorisoi" />に相談できます。<br />
      今にも自分を傷つけてしまいそうなときは、<a href="tel:119" className="em-tel">119番（救急）</a>に連絡してください。
    </p>
  )
}

/** by … 見出しの「〇〇だけで何とかしようとしない」に入る言葉 */
export default function SafetyCard({ by = "考え方" }: { by?: string }) {
  return (
    <div className="card" data-safety-card="">
      <p className="text-sm font-medium text-stone-700 mb-2">つらいときは、{by}だけで何とかしようとしない</p>
      <p className={TEXT}>眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong></p>
      <SafetyContact />
    </div>
  )
}

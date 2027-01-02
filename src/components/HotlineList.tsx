import type { ReactNode } from "react"
import { HOTLINES, type HotlineId } from "../data/hotlines"

/**
 * 相談窓口の共通表示。内容は src/data/hotlines.ts だけを直せば、使っている場所すべてに反映される。
 *
 *   箇条書き … <HotlineList ids={["yorisoi", "inochiNavi"]}> 記事に固有の相談先を <li> で足す </HotlineList>
 *   文章の中 … <HotlineInline id="yorisoi" />も利用できます。
 *   文字列   … hotlineText("yorisoi")(よくある質問など)
 *
 * どの窓口を載せるかは、記事ごとに ids で選ぶ。
 * 番号は押すと電話がかかる。記事の中では、窓口ごとに1枚のカードにする(見た目は index.css の .art-v2 .hot-item)。
 * 119番・110番は、命の危険が差し迫っているときの連絡先なので、相談窓口と混ざらないようここには入れない(EmergencyText.tsx)。
 */
const LINK = "underline underline-offset-2"

function Official({ url, children }: { url: string; children: ReactNode }) {
  return <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>{children}</a>
}

/** 文の中にある電話番号を、押すと電話がかかる形にする。行の変わり目で、番号が途中から折れないようにもする */
export function telLinks(text: string): ReactNode[] {
  return text.split(/(\d{2,4}-\d{3,4}-\d{3,4})/).map((part, i) =>
    i % 2 === 1 ? <a key={i} href={`tel:${part.replace(/-/g, "")}`} className={`whitespace-nowrap ${LINK}`} style={{ padding: "6px 2px" }}>{part}</a> : part)
}

function renderItem(id: HotlineId) {
  const h = HOTLINES[id]
  const basic = [h.hours, h.fee].filter(Boolean).join("・")
  const detail = telLinks([h.use, basic, h.region, h.ip].filter(Boolean).join("。"))
  return (
    <li key={id} className="hot-item">
      <span className="hot-mark">・</span><strong>{h.name}</strong><span className="hot-mark">：</span><a href={`tel:${h.tel.replace(/-/g, "").replace("#", "%23")}`} className="hot-tel whitespace-nowrap" aria-label={`${h.name} ${h.tel} に電話`}>{h.tel}</a>
      {h.hoursOnOfficial && h.url
        ? <span className="hot-detail">（{detail}。受付時間は、<Official url={h.url}>{h.hoursOnOfficial}</Official>で最新情報をご確認ください）</span>
        : <>{(h.use || basic || h.region || h.ip) && <span className="hot-detail">（{detail}）</span>}{h.url && <span className="hot-official">{" "}<Official url={h.url}><span className="whitespace-nowrap">公式ページ</span></Official></span>}</>}
    </li>
  )
}

export default function HotlineList({ ids, children, className = "space-y-1 leading-relaxed" }: {
  ids: HotlineId[]
  children?: ReactNode
  className?: string
}) {
  return (
    <ul className={className}>
      {ids.map(renderItem)}
      {children}
    </ul>
  )
}

/** 文章の中に差し込む形。窓口名が公式ページへのリンクになる。IP電話の条件は箇条書きのほうにだけ出す */
export function HotlineInline({ id }: { id: HotlineId }) {
  const h = HOTLINES[id]
  if (h.hoursOnOfficial && h.url) {
    return <>{h.name}（{telLinks(h.tel)}・{h.fee}。受付時間は、<Official url={h.url}>{h.hoursOnOfficial}</Official>で最新情報をご確認ください）</>
  }
  const rest = [h.hours, h.fee].filter(Boolean).join("・")
  return (
    <>
      {h.url ? <Official url={h.url}>{h.name}</Official> : h.name}
      （{telLinks(h.tel)}{rest && `・${rest}`}{h.region && telLinks(`。${h.region}`)}）
    </>
  )
}

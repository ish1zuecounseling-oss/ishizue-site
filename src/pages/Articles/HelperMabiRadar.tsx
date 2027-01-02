import { useBackState } from "../../hooks/useBackState"
import ArticleLayout from "../../components/ArticleLayout"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

type AxisId = "compassion" | "overload" | "moral" | "body"

/* 点数には、研究で確かめられた区切りがない。合計点や領域の点数で、状態・危険度を判定する表示は置かない(2026-12-26 松本代表の判断)。
   以前この道具に付けていた尺度名は、由来を確認できなかったため使わない */
const AXES = [
  {
    id:"compassion" as AxisId, label:"共感疲労 (A)", short:"共感疲労", color:"#c084fc",
    hint: "0＝影響なし　5＝仕事後も引きずることがある　10＝常に相手の感情が頭から離れない　15＝感覚が麻痺し始めている",
    about:"相手のつらさに触れ続ける中で生じる、感情の疲れを振り返る領域です。",
    tip:"「私は今、相手の感情を観察している」と、心の中で言葉にしてみる方法もあります。",
  },
  {
    id:"overload" as AxisId, label:"過剰適応 (B)", short:"過剰適応", color:"#fb923c",
    hint: "0＝影響なし　5＝断れないことがある　10＝常に責任を一人で抱えている　15＝限界を超えても止められない",
    about:"相手や職場に合わせすぎたり、一人で抱えたりしていないかを振り返る領域です。",
    tip:"「支援者」以外の自分でいられる時間を、少し取ってみる方法もあります。断ることは、相手の力を信じることでもあります。",
  },
  {
    id:"moral" as AxisId, label:"組織葛藤 (C)", short:"組織葛藤", color:"#fbbf24",
    hint: "0＝影響なし　5＝ときどき組織への不満がある　10＝環境への怒りや無力感が強い　15＝諦めや冷笑が生じている",
    about:"職場の方針や環境と、自分が大切にしたいことのずれを振り返る領域です。",
    tip:"「変えられること」と「変えられないこと」を、紙に書き出してみる方法もあります。",
  },
  {
    id:"body" as AxisId, label:"身体的消耗 (D)", short:"身体消耗", color:"#60a5fa",
    hint: "0＝影響なし　5＝慢性的な疲労感がある　10＝朝起きるのが辛い・睡眠に問題がある　15＝身体症状が出ている",
    about:"睡眠や疲労感など、体に出ている疲れを振り返る領域です。",
    tip:"考えごとは後に回して、睡眠と食事を先に整えてみる方法もあります。",
  },
]

function RadarChart({ scores }: { scores: Record<AxisId,number> }) {
  const cx=150, cy=140, maxR=100, maxScore=15
  const angles = [-90,0,90,180].map(a=>(a*Math.PI)/180)
  const axisIds: AxisId[] = ["compassion","overload","body","moral"]
  const toXY = (angle:number, r:number) => ({ x: cx+r*Math.cos(angle), y: cy+r*Math.sin(angle) })
  const gridLevels = [3,6,9,12,15]
  const scorePoints = axisIds.map((id,i) => {
    const r=(scores[id]/maxScore)*maxR
    return toXY(angles[i],r)
  })
  const scoreD = scorePoints.map((p,i)=>`${i===0?"M":"L"}${p.x},${p.y}`).join(" ")+" Z"

  return (
    <svg width="100%" height="280" viewBox="0 0 300 280">
      {gridLevels.map(level => {
        const r=(level/maxScore)*maxR
        const pts=angles.map(a=>toXY(a,r))
        const d=pts.map((p,i)=>`${i===0?"M":"L"}${p.x},${p.y}`).join(" ")+" Z"
        return <path key={level} d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      })}
      {angles.map((a,i) => {
        const end=toXY(a,maxR)
        return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      })}
      <path d={scoreD} fill="rgba(143,175,159,0.2)" stroke="#8FAF9F" strokeWidth="2" />
      {scorePoints.map((p,i) => (
        <circle key={i} cx={p.x} cy={p.y} r="5"
          fill={AXES.find(a=>a.id===axisIds[i])?.color ?? "#8FAF9F"}
          stroke="#1e2a3a" strokeWidth="2" />
      ))}
      {axisIds.map((id,i) => {
        const axis=AXES.find(a=>a.id===id)!
        const pos=toXY(angles[i],maxR+26)
        return (
          <text key={id} x={pos.x} y={pos.y} textAnchor="middle" dominantBaseline="middle"
            fontSize="13" fill={axis.color} fontWeight="700">
            {axis.short}
          </text>
        )
      })}
      {[5,10,15].map(v => {
        const r=(v/maxScore)*maxR
        return <text key={v} x={cx+4} y={cy-r+4} fontSize="9" fill="rgba(255,255,255,0.3)">{v}</text>
      })}
    </svg>
  )
}

function MabiRadar() {
  const [scores, setScores] = useBackState<Record<AxisId,number>>("scores", { compassion:0, overload:0, moral:0, body:0 })
  const total   = Object.values(scores).reduce((a,b)=>a+b,0)
  const maxScore = Math.max(...Object.values(scores))
  const topAxes  = AXES.filter(a=>scores[a.id]===maxScore)

  return (
    <div style={{
      background: "linear-gradient(160deg, #1e2a3a 0%, #1a2332 60%, #162030 100%)",
      borderRadius: "20px", padding: "24px 20px",
      color: "#e2e8f0", marginBottom: "2rem", fontFamily: "system-ui, sans-serif",
    }}>

      {/* タイトル */}
      <div style={{ marginBottom: "20px" }}>
        <p style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>
          支援職の消耗を4つの領域で振り返るセルフチェック
        </p>
        <p style={{ fontSize: "12px", color: "#94a3b8" }}>それぞれの領域に、0〜15点を付けます</p>
      </div>

      {/* 合計点(参考)。判定はしない */}
      <div style={{ padding:"12px", background:"rgba(255,255,255,0.05)", marginBottom:"16px",
        border:"1px solid rgba(255,255,255,0.08)", borderRadius:"12px", textAlign:"center" as const }}>
        <p style={{ fontSize:"12px", color:"#94a3b8", marginBottom:"4px" }}>入力した点数の合計（参考）</p>
        <p style={{ fontSize:"28px", fontWeight:700, color:"#cbd5e1", lineHeight:1 }}>{total}<span style={{fontSize:"14px"}}>/60</span></p>
        <p style={{ fontSize:"12px", color:"#94a3b8", marginTop:"8px", lineHeight:1.7 }}>
          点数で、状態や危険度を判定するものではありません。研究で確かめられた区切りもありません。
        </p>
      </div>

      {/* レーダーチャート */}
      <div style={{ background:"rgba(0,0,0,0.25)", borderRadius:"14px", padding:"8px",
        marginBottom:"16px", display:"flex", justifyContent:"center" }}>
        <RadarChart scores={scores} />
      </div>

      {/* いちばん高い点数を付けた領域(同じ点数なら全部出す) */}
      {total > 0 && (
        <div style={{ padding:"14px 16px", background:"rgba(255,255,255,0.06)",
          borderLeft:`4px solid ${topAxes[0].color}`, borderRadius:"12px", marginBottom:"20px" }}>
          <p style={{ fontSize:"12px", color:"#94a3b8", marginBottom:"6px" }}>
            いちばん高い点数を付けた領域
          </p>
          {topAxes.map((axis) => (
            <div key={axis.id} style={{ marginBottom:"8px" }}>
              <p style={{ fontSize:"13px", color:axis.color, fontWeight:700, marginBottom:"4px" }}>
                {axis.label}（{scores[axis.id]}点）
              </p>
              <p style={{ fontSize:"14px", color:"#cbd5e1", lineHeight:1.8 }}>{axis.tip}</p>
            </div>
          ))}
        </div>
      )}

      {/* スライダー 2×2 */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"20px" }}>
        {AXES.map((axis) => (
          <div key={axis.id}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"4px" }}>
              <p style={{ fontSize:"13px", color:axis.color, fontWeight:600 }}>{axis.label}</p>
              <p style={{ fontSize:"15px", color:axis.color, fontWeight:700 }}>{scores[axis.id]}<span style={{fontSize:"12px", color:"#94a3b8"}}>/15</span></p>
            </div>
            <input type="range" min="0" max="15" step="1" value={scores[axis.id]}
              onChange={(e)=>setScores(p=>({...p,[axis.id]:Number(e.target.value)}))}
              style={{ width:"100%", accentColor:axis.color }} />
            <p style={{ fontSize:"12px", color:"#cbd5e1", marginTop:"4px", lineHeight:1.6 }}>{axis.hint}</p>
          </div>
        ))}
      </div>

      {/* ボタン */}
      <div style={{ display:"flex", gap:"10px" }}>
        <button onClick={()=>setScores({compassion:0,overload:0,moral:0,body:0})}
          style={{ padding:"12px 16px", background:"rgba(255,255,255,0.08)", color:"#94a3b8",
            border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", fontSize:"13px", cursor:"pointer" }}>
          リセット
        </button>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} style={{ flex:1, padding:"12px", background:"#2C1F14", color:"#fff",
          borderRadius:"10px", fontSize:"14px", fontWeight:600, textDecoration:"none",
          textAlign:"center" as const, display:"block" }}>
          {ctaText("✉ 今の状態を整理してみる" + FREE_FIRST)}
        </a>
      </div>
    </div>
  )
}

export default function HelperMabiRadar() {
  return (
    <ArticleLayout
      title="支援職の消耗を4つの領域で振り返るセルフチェック"
      description="共感疲労・過剰適応・組織葛藤・身体的消耗の4つの領域に点数を付け、図で振り返るセルフチェックです。診断や危険度の判定をするものではありません。"
      url="https://www.ishizue-counseling.jp/articles/helper-mabi-radar"
      date="2026-04-12"
      tags={["burnout", "check", "compassion", "recovery"]}
    >
      <p>
        この記事では、支援職の消耗を4つの領域に分けて振り返ります。
        スライダーで今の感覚に近い点数を付けると、どの領域の負担を大きく感じているかを、図で見ることができます。
      </p>
      <MabiRadar />
      <h2>4つの領域について</h2>
      <div className="card space-y-4">
        {AXES.map((axis) => (
          <div key={axis.id}>
            <p className="text-sm font-medium mb-1" style={{ color: axis.color }}>{axis.label}</p>
            <p className="text-sm text-stone-600 leading-relaxed">{axis.about}{axis.tip}</p>
          </div>
        ))}
      </div>
      <p className="check-disclaimer">このツールは診断ではなく、自分の状態を振り返るための目安です。点数にかかわらず、眠れない、食事がとれない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>体の症状があるときは、<strong>まず内科などで確かめてください。</strong></p>
    </ArticleLayout>
  )
}

import { useBackState } from "../../hooks/useBackState"
import ArticleLayout from "../../components/ArticleLayout"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText } from "../../data/siteStatus"

const DEMANDS = [
  {
    id: "caseload",  label: "事務作業・業務量", color: "#f87171",
    hint: "0＝余裕がある　5＝こなせてはいる　10＝処理しきれないほど多い",
  },
  {
    id: "emotional", label: "感情労働の負荷",   color: "#fb923c",
    hint: "0＝感情的な負担はほぼない　5＝疲れを感じることがある　10＝毎日感情的に消耗している",
  },
  {
    id: "role",      label: "役割の葛藤・無力感", color: "#fbbf24",
    hint: "0＝役割が明確で迷いがない　5＝ときどき葛藤がある　10＝何をすべきか常に迷っている",
  },
]
const RESOURCES = [
  {
    id: "autonomy",  label: "業務の裁量権",     color: "#7EB8A4",
    hint: "0＝自分では何も決められない　5＝少しは自分で決められる　10＝十分な裁量がある",
  },
  {
    id: "peer",      label: "ピアサポート",      color: "#6BA89A",
    hint: "0＝相談できる人が誰もいない　5＝たまに話せる人がいる　10＝十分なサポートがある",
  },
  {
    id: "selfcare",  label: "睡眠・セルフケア",  color: "#8FAF9F",
    hint: "0＝全く眠れず休めていない　5＝なんとか休めている　10＝十分に休息できている",
  },
]

function JdrBalance() {
  const [demands,    setDemands]    = useBackState<Record<string,number>>("demands", { caseload:5, emotional:5, role:3 })
  const [resources,  setResources]  = useBackState<Record<string,number>>("resources", { autonomy:3, peer:3, selfcare:3 })
  const [showResult, setShowResult] = useBackState("showResult", false)

  const totalD  = Object.values(demands).reduce((a,b)=>a+b,0)
  const totalR  = Object.values(resources).reduce((a,b)=>a+b,0)
  const balance = totalR - totalD
  const tiltDeg = Math.max(-28, Math.min(28, -balance * 2))

  const getType = () => {
    // 要求の特徴を判定
    const maxDval = Math.max(...Object.values(demands))
    const maxDkeys = Object.entries(demands).filter(([,v])=>v===maxDval).map(([k])=>k)
    const topD = maxDkeys.length === 1 ? maxDkeys[0] : "mixed"

    // バランスに応じてタイプを決定。結果の色と印は、危険度の判定に見えないよう段階で変えない(label は画面に出ない)
    if (balance >= 5) return {
      label: "安定型",
      icon: "🌿",
      color: "#7EB8A4",
      type: "安定した支援者",
      desc: "入力した値では、要求と資源のバランスが取れています。日々のセルフケアが、今の状態を保つ助けになることがあります。",
      prescription: "予防的セルフケアとして、週に1回「今週の自分の状態」を5分ほど振り返る時間を作ってみる方法もあります。",
    }
    if (balance >= 0) return {
      label: "均衡型",
      icon: "⚖️",
      color: "#a0c0a0",
      type: "ギリギリ均衡の支援者",
      desc: "今はバランスが保たれていますが、少しの変化で崩れやすいことがあります。余裕のあるうちに資源を増やしておくと、助けになることがあります。",
      prescription: "今週できる小さなセルフケアを、一つだけ決めて試してみる方法もあります。",
    }
    if (balance >= -8) {
      if (topD === "emotional") return {
        label: "要注意",
        icon: "",
        color: "#7EB8A4",
        type: "感情労働消耗型",
        desc: "感情労働の負荷が資源を上回っています。相手の感情を引き受けすぎている可能性があります。",
        prescription: "仕事終わりに「今日感じた感情」を3つだけ紙に書き出してみる方法もあります。感情を外に出すことで、引きずりにくくなることがあります。",
      }
      if (topD === "caseload") return {
        label: "要注意",
        icon: "",
        color: "#7EB8A4",
        type: "業務過多消耗型",
        desc: "業務量の重さが資源を上回っています。こなすだけで精一杯の状態が続いているのかもしれません。",
        prescription: "今日のタスクを「やる・やらない・誰かに頼む」の3つに仕分けしてみる方法もあります。全部を自分でやろうとしないことが、助けになることがあります。",
      }
      if (topD === "role") return {
        label: "要注意",
        icon: "",
        color: "#7EB8A4",
        type: "役割葛藤消耗型",
        desc: "役割の葛藤や無力感が資源を上回っています。「自分の支援でいいのか」という迷いが続いているのかもしれません。",
        prescription: "「自分にできること・できないこと」を紙に書き出してみる方法もあります。できないことを分けて見ることで、葛藤が和らぐことがあります。",
      }
      return {
        label: "要注意",
        icon: "",
        color: "#7EB8A4",
        type: "複合消耗型",
        desc: "複数の要求が重なり、資源を上回っています。一つ一つは小さくても、積み重なると大きな消耗になります。",
        prescription: "今一番「しんどい」と感じる要求を一つだけ選んで、そこに絞って対策を考えてみる方法もあります。",
      }
    }
    return {
      label: "危険",
      icon: "",
      color: "#7EB8A4",
      type: "強い消耗型",
      desc: "入力した値では、要求が資源を大きく上回っています。この状態が続くと、消耗が大きくなることがあります。ひとりで調整するのが難しいときは、職場や外部の支援を使う方法もあります。",
      prescription: "今の状態を、信頼できる人に話してみる方法もあります。話すことで「整理できること」と「助けを求められること」が見えてくることがあります。",
    }
  }
  const currentType = getType()
  const status = { label: currentType.label, color: currentType.color, icon: currentType.icon }

  const getDemandAdvice = (): string | null => {
    // 要求が全て0なら助言不要
    if (totalD === 0) return null
    const maxVal = Math.max(...Object.values(demands))
    // 全て同点なら総合的な助言
    const maxKeys = Object.entries(demands).filter(([,v])=>v===maxVal).map(([k])=>k)
    if (maxKeys.length === 3) return "複数の要求が均等に高い状態です。まず「今週一番しんどいもの」を一つだけ選んで、そこから見直してみる方法もあります。"
    const topKey = maxKeys[0]
    if (topKey==="caseload")  return "業務量が最も高い負荷になっています。タスクの優先順位を見直し、「6割の完成度」で一度見てもらう方法もあります。"
    if (topKey==="emotional") return "感情労働の負荷が最も高い状態です。セッション後に5分間の「感情の切り替えルーティン」を設けてみる方法もあります。"
    return "役割の葛藤が最も強い状態です。「自分にできること・できないこと」を紙に書き出して整理してみる方法もあります。"
  }
  const getResourceAdvice = (): string | null => {
    // 資源が全て最大（10）なら助言不要
    if (totalR >= 30) return null
    const minVal = Math.min(...Object.values(resources))
    const minKeys = Object.entries(resources).filter(([,v])=>v===minVal).map(([k])=>k)
    // 全て同点なら総合的な助言
    if (minKeys.length === 3) return "全体的に資源が少ない状態です。まず「今日できる一番小さなセルフケア」を一つだけ決めて試してみる方法もあります。"
    const bottomKey = minKeys[0]
    if (bottomKey==="autonomy")  return "裁量権が最も少ない状態です。小さな業務でも「自分が決められる部分」を探してみる方法もあります。"
    if (bottomKey==="peer")      return "ピアサポートが最も不足しています。たとえば月1回でも、同職種の仲間と話す場があると、助けになることがあります。"
    return "セルフケアが最も不足しています。まず5分でも良いので、スマホを置いて目を閉じる時間を取ってみる方法もあります。"
  }

  return (
    <div style={{
      background: "linear-gradient(160deg, #1e2a3a 0%, #1a2332 60%, #162030 100%)",
      borderRadius: "20px", padding: "24px 20px",
      color: "#e2e8f0", marginBottom: "2rem", fontFamily: "system-ui, sans-serif",
    }}>

      {/* タイトル */}
      <div style={{ marginBottom: "20px" }}>
        <p style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>
          JD-Rバランス・シミュレーター
        </p>
        <p style={{ fontSize: "12px", color: "#64748b" }}>Job Demands-Resources Model</p>
      </div>

      {/* スコアカード */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "16px" }}>
        {[
          { label: "合計要求", value: totalD.toFixed(1), color: "#f87171" },
          { label: "合計資源", value: totalR.toFixed(1), color: "#7EB8A4" },
          { label: "バランス", value: (balance>0?"+":"")+balance.toFixed(1), color: status.color },
        ].map((s) => (
          <div key={s.label} style={{
            padding: "12px", background: "rgba(255,255,255,0.05)",
            border: `1px solid ${s.color}30`, borderRadius: "12px", textAlign: "center" as const,
          }}>
            <p style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>{s.label}</p>
            <p style={{ fontSize: "24px", fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* タイプ別の結果 — 確定後のみ表示 */}
      {showResult && (
        <div style={{
          padding: "16px", marginBottom: "16px",
          background: currentType.color + "15",
          border: `1px solid ${currentType.color}40`,
          borderLeft: `4px solid ${currentType.color}`,
          borderRadius: "12px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            {currentType.icon && <span style={{ fontSize: "18px" }}>{currentType.icon}</span>}
            <div>
              <p style={{ fontSize: "11px", color: currentType.color, fontWeight: 600, marginBottom: "2px" }}>
                あなたの消耗タイプ
              </p>
              <p style={{ fontSize: "16px", fontWeight: 700, color: "#f1f5f9" }}>
                {currentType.type}
              </p>
            </div>
          </div>
          <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.8, marginBottom: "10px" }}>
            {currentType.desc}
          </p>
          <div style={{
            padding: "10px 12px",
            background: "rgba(0,0,0,0.2)",
            borderRadius: "8px",
          }}>
            <p style={{ fontSize: "11px", color: currentType.color, fontWeight: 600, marginBottom: "4px" }}>
              💡 考えるヒント
            </p>
            <p style={{ fontSize: "13px", color: "#e2e8f0", lineHeight: 1.75 }}>
              {currentType.prescription}
            </p>
          </div>
        </div>
      )}

      {/* シーソー */}
      <div style={{
        background: "rgba(0,0,0,0.25)", borderRadius: "14px",
        padding: "16px", marginBottom: "16px", display: "flex", justifyContent: "center",
      }}>
        <svg width="100%" height="130" viewBox="0 0 280 130">
          <polygon points="140,100 128,115 152,115" fill="#475569" />
          <rect x="120" y="114" width="40" height="6" rx="3" fill="#334155" />
          <g transform={`rotate(${-tiltDeg}, 140, 100)`}>
            <rect x="30" y="95" width="220" height="8" rx="4" fill="#334155" />
            <rect x="30" y="65" width="6" height="32" rx="3" fill="#f87171" opacity="0.8" />
            <text x="44" y="88" fontSize="13" fill="#f87171" fontWeight="700">要求</text>
            <rect x="244" y="78" width="6" height="20" rx="3" fill="#7EB8A4" opacity="0.8" />
            <text x="210" y="88" fontSize="13" fill="#7EB8A4" fontWeight="700">資源</text>
            <text x="213" y="72" fontSize="20" fill="#7EB8A4">🌿</text>
          </g>
        </svg>
      </div>

      {/* アドバイス — 確定後かつ内容がある場合のみ表示 */}
      {showResult && (getDemandAdvice() || getResourceAdvice()) && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
          {getDemandAdvice() && (
            <div style={{
              padding: "14px", background: "rgba(248,113,113,0.1)",
              border: "1px solid rgba(248,113,113,0.25)", borderRadius: "12px",
            }}>
              <p style={{ fontSize: "12px", color: "#f87171", fontWeight: 700, marginBottom: "6px" }}>
                【要求低減の提案】
              </p>
              <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.7 }}>{getDemandAdvice()}</p>
            </div>
          )}
          {getResourceAdvice() && (
            <div style={{
              padding: "14px", background: "rgba(126,184,164,0.1)",
              border: "1px solid rgba(126,184,164,0.25)", borderRadius: "12px",
            }}>
              <p style={{ fontSize: "12px", color: "#7EB8A4", fontWeight: 700, marginBottom: "6px" }}>
                【リソース獲得の提案】
              </p>
              <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.7 }}>{getResourceAdvice()}</p>
            </div>
          )}
          {!getDemandAdvice() && !getResourceAdvice() && (
            <div style={{ gridColumn: "1/-1", padding: "14px", background: "rgba(126,184,164,0.1)",
              border: "1px solid rgba(126,184,164,0.25)", borderRadius: "12px" }}>
              <p style={{ fontSize: "13px", color: "#7EB8A4", lineHeight: 1.7 }}>
                🌿 要求と資源のバランスが取れています。この状態を維持するために、日々のセルフケアを続けましょう。
              </p>
            </div>
          )}
        </div>
      )}
      {/* バランスが良い場合のメッセージ */}
      {showResult && !getDemandAdvice() && !getResourceAdvice() && (
        <div style={{ padding: "14px", background: "rgba(126,184,164,0.1)",
          border: "1px solid rgba(126,184,164,0.25)", borderRadius: "12px", marginBottom: "20px" }}>
          <p style={{ fontSize: "13px", color: "#7EB8A4", lineHeight: 1.7 }}>
            🌿 要求と資源のバランスが取れています。この状態を維持するために、日々のセルフケアを続けましょう。
          </p>
        </div>
      )}

      {/* スライダー */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
        <div>
          <p style={{ fontSize: "13px", color: "#f87171", fontWeight: 600, marginBottom: "10px" }}>
            🔴 仕事の要求
          </p>
          {DEMANDS.map((d) => (
            <div key={d.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <p style={{ fontSize: "12px", color: "#94a3b8" }}>{d.label}</p>
                <p style={{ fontSize: "14px", color: d.color, fontWeight: 700 }}>{demands[d.id].toFixed(1)}</p>
              </div>
              <input type="range" min="0" max="10" step="0.1" value={demands[d.id]}
                onChange={(e) => setDemands(p=>({...p,[d.id]:Number(e.target.value)}))}
                style={{ width: "100%", accentColor: d.color }} />
              <p style={{ fontSize: "10px", color: "#334155", marginTop: "3px", lineHeight: 1.5 }}>{d.hint}</p>
            </div>
          ))}
        </div>
        <div>
          <p style={{ fontSize: "13px", color: "#7EB8A4", fontWeight: 600, marginBottom: "10px" }}>
            🌿 職場・個人の資源
          </p>
          {RESOURCES.map((r) => (
            <div key={r.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <p style={{ fontSize: "12px", color: "#94a3b8" }}>{r.label}</p>
                <p style={{ fontSize: "14px", color: r.color, fontWeight: 700 }}>{resources[r.id].toFixed(1)}</p>
              </div>
              <input type="range" min="0" max="10" step="0.1" value={resources[r.id]}
                onChange={(e) => setResources(p=>({...p,[r.id]:Number(e.target.value)}))}
                style={{ width: "100%", accentColor: r.color }} />
              <p style={{ fontSize: "10px", color: "#334155", marginTop: "3px", lineHeight: 1.5 }}>{r.hint}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ボタン */}
      {!showResult ? (
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => { setDemands({caseload:5,emotional:5,role:3}); setResources({autonomy:3,peer:3,selfcare:3}); setShowResult(false) }}
            style={{ padding: "12px 16px", background: "rgba(255,255,255,0.08)", color: "#94a3b8",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", fontSize: "13px", cursor: "pointer" }}>
            リセット
          </button>
          <button
            onClick={() => setShowResult(true)}
            style={{ flex: 1, padding: "12px", background: "#7EB8A4", color: "#fff",
              border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
            消耗タイプをチェックする
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => { setDemands({caseload:5,emotional:5,role:3}); setResources({autonomy:3,peer:3,selfcare:3}); setShowResult(false) }}
            style={{ padding: "12px 16px", background: "rgba(255,255,255,0.08)", color: "#94a3b8",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", fontSize: "13px", cursor: "pointer" }}>
            やり直す
          </button>
          <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} style={{ flex:1, padding:"12px", background:"#2C1F14", color:"#fff",
            borderRadius:"10px", fontSize:"14px", fontWeight:600, textDecoration:"none",
            textAlign:"center" as const, display:"block" }}>
            {ctaText("✉ バランスを整える相談をする" + FREE_FIRST)}
          </a>
        </div>
      )}
    </div>
  )
}

export default function HelperJdrBalance() {
  return (
    <ArticleLayout
      title="JD-Rバランスシミュレーター｜支援職の消耗タイプ診断と処方箋"
      description="仕事の要求と職場・個人の資源のバランスをシーソーで可視化するインタラクティブツールです。JD-Rモデルに基づく支援職向け消耗診断。"
      url="https://www.ishizue-counseling.jp/articles/helper-jdr-balance"
      date="2026-04-12"
      tags={["burnout", "recovery", "boundary", "check"]}
    >
      <p>
        バーンアウトは「仕事の要求」が「個人・職場の資源」を上回った状態が続くと、起きやすいと考えられています。
        スライダーで今の状態に近づけると、バランスをシーソーで見ることができます。
      </p>
      <JdrBalance />
      <h2>JD-Rモデルとは</h2>
      <div className="card">
        <ul className="space-y-2 text-sm text-stone-600">
          <li><strong className="text-stone-800">仕事の要求</strong>：業務量・感情労働・役割の葛藤など、エネルギーを消耗させるもの</li>
          <li><strong className="text-stone-800">仕事の資源</strong>：裁量権・サポート・セルフケアなど、エネルギーを回復させるもの</li>
          <li>要求が資源を上回る状態が続くと、バーンアウトにつながることがあるとされています</li>
        </ul>
      </div>
      <p className="check-disclaimer">
        このツールは診断ではなく、自分の状態に気づくための目安です。
        表示される結果にかかわらず、眠れない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong>
      </p>
    </ArticleLayout>
  )
}

import ArticleLayout from "../../components/ArticleLayout"
import EmergencyText from "../../components/EmergencyText"
import HotlineList from "../../components/HotlineList"
import { Link } from "react-router-dom"
import { LineCtaFatigue } from "../../components/LineCta"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "一度復職できたのにまた休むことになりました。最初からやり直しでしょうか?",
    a: "そうとは限りません。一度戻れた経験から、何が支えになり、何が戻ったときに崩れたのかという手がかりが得られます。次の復職では、それをもとに業務量や戻り方を主治医や職場と相談できます。",
  },
  {
    q: "「燃え尽き」と言われましたが、病気ではないのですか?",
    a: "WHOの国際疾病分類(ICD-11)では、燃え尽き(バーンアウト)は医学的な病気ではなく、仕事上の慢性的なストレスから生じる「職業上の現象」として位置づけられています。ただし、うつ病など治療が必要な状態が重なっていることもあります。つらさが続くときは、医療機関で評価を受けてください。",
  },
  {
    q: "職場を変えないと回復しないのでしょうか?",
    a: "一律には言えません。同じ職場でも、業務量や担当、配置の調整で負担が変わることがあります。調整が難しい場合は、休職の延長や異動、転職も選択肢です。主治医や産業医と相談しながら考えてかまいません。",
  },
]

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

export default function BurnoutNotRecovering() {
  return (
    <ArticleLayout
      title="燃え尽き症候群が治らないと感じる支援職へ｜長引く・繰り返すときに見直したいこと"
      description="休職や治療をしても調子が戻らない、復職してもまた崩れてしまう。燃え尽きが長引く・繰り返すとき、何が回復を難しくしているのかを、研究でわかっていることと臨床の視点に分けて整理します。「治る・治らない」の二択ではなく、自分の回復の進み方を見るための問いと、相談先の使い方を公認心理師がまとめました。"
      url="https://www.ishizue-counseling.jp/articles/burnout-not-recovering"
      date="2026-05-25"
      tags={["burnout", "compassion", "self-function"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        休んだのに戻らない。戻れたと思ったのに、また崩れた。それは努力不足のせいではありません。
      </p>

      {/* ▼ 監修者ボックス */}
      <div className="my-4 p-4 rounded-2xl border border-stone-200 bg-white">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
            <span className="text-[10px] text-stone-500 tracking-wider">監修</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-stone-800 mb-0.5">公認心理師による解説</p>
            <p className="text-[11px] text-stone-500 leading-relaxed">
              障害福祉15年・カウンセリング累計300名以上の臨床経験／こころの相談室いしずえ運営
            </p>
          </div>
        </div>
      </div>

      <p>
        ある生活支援員が、数か月の休職を経て職場に戻りました。最初の数週間は「戻れた」と感じていました。けれど担当が少しずつ元に戻るにつれて、朝、玄関で足が止まる日が増えてきます。「もう、前のようには戻れないのかもしれない」。
      </p>
      <p className="text-xs text-stone-500">※説明のための架空の例です。</p>

      <p>
        この記事では、燃え尽きが長引く・繰り返すときに何を見直せるのかを、研究でわかっていること、筆者の考え、実践上の提案に分けて整理します。
      </p>

      <h2>「治らない」と感じるとき、起きていること</h2>
      <p>
        「治らない」という言葉には、いくつかの違う出来事が入っていることがあります。次の4つに分けると、今の状態が見えやすくなります。
      </p>
      <ul>
        <li><strong>症状</strong>:眠り、食欲、疲れやすさ、気分。休んで変わったものと、変わらないもの。</li>
        <li><strong>環境</strong>:戻った先の業務量、人員、職場の支え。休む前と比べて何が変わり、何が同じか。</li>
        <li><strong>負担の戻り方</strong>:どの順番で、どのくらいの速さで、仕事が元に戻ったか。</li>
        <li><strong>自分への評価</strong>:「まだ治らない」「迷惑をかけている」という見方が、今の自分をどう追い詰めているか。</li>
      </ul>
      <p>
        回復は「治った」「治っていない」の二択で進むものではありません。「朝はつらいが夕方は少し楽」「以前より早く疲れに気づける」といった変化も回復の一部ですが、二択で見ているとこうした変化が見えなくなります。
      </p>

      <h2>研究でわかっていること、わかっていないこと</h2>
      <h3>燃え尽きの位置づけ</h3>
      <p>
        WHOの国際疾病分類(ICD-11)では、燃え尽き(バーンアウト)は医学的な病気ではなく、「うまく対処されなかった職場の慢性的なストレス」から生じる職業上の現象とされています。
        特徴は、消耗感、仕事への心理的な距離や冷めた見方、仕事上の効力感の低下の3つで、仕事以外の場面には使わない概念です。
        実際には、うつ病や適応障害など、別の診断を受けている場合もあります。
      </p>

      <h3>回復の経過</h3>
      <p>
        燃え尽き(臨床的な水準の消耗状態)への治療的な介入を調べた北欧の8研究(1,192人)のメタ分析では、介入によって職場復帰までの期間が短くなる傾向が見られました。
        ただし研究間のばらつきが大きく、消耗感や抑うつ、不安の症状には、はっきりした効果が見られませんでした。
        比較的うまくいった介入には、職場との話し合いを始める支援が含まれていました。治療を受けない場合の自然な経過は、ほとんど調べられていません(Perski et al., 2017)。
      </p>
      <p>
        つまり、<strong>「何か月で回復する」と決まった目安は、研究では示されていません</strong>。回復期間の考え方は<Link to="/articles/burnout-recovery-period" className={LINK}>燃え尽き症候群の回復期間の目安</Link>で整理しています。
      </p>

      <h3>復職後の経過</h3>
      <p>
        日本のある情報通信企業で、うつ病による病気休暇から復職した540人を追った研究では、うつ病による病気休暇を再び取得した人の累積の割合が、1年で28.3%、5年で47.1%でした(Endo et al., 2013)。
        会社の基準(勤続年数により3か月〜1年)を超えて休み、長期の休職として扱われた人や、適応障害などの人は、この540人に含まれていません。
        1社の、男性が多い集団の結果でもあるため、燃え尽きや支援職、長く休職した人に、そのまま当てはめることはできません。
      </p>
      <p>
        復職したあとに再び休むことを、本人の弱さと決めつける必要はありません。体調に加えて、仕事の負担や職場の状況も、合わせて見直してみてください。
      </p>

      <h2>長引きやすくする要因</h2>
      <p>
        次のようなことが、回復を長引かせる場合があります。
      </p>
      <ul>
        <li><strong>同じ負担に戻ること</strong>:休む前と同じ業務量や人間関係に、そのまま戻る。</li>
        <li><strong>回復を急ぐこと</strong>:「早く戻らなければ」と、体調より予定を優先する。</li>
        <li><strong>焦りや自己否定</strong>:「まだ治らない自分はだめだ」という考えで、休む時間が休まらなくなる。</li>
        <li><strong>一人で抱えること</strong>:つらさや負担を、職場や身近な人に話せないまま過ごす。</li>
      </ul>
      <p>
        医師を対象にした19研究(1,550人)のメタ分析では、燃え尽きを減らす介入の効果は全体として小さく、個人向けの介入より、業務や組織の仕組みに働きかける介入のほうが効果が大きい傾向でした(Panagioti et al., 2017)。
        対象は医師に限られますが、回復を個人の努力だけに任せない視点の手がかりになります。
      </p>

      <h2>支援職で起こりやすいこと</h2>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>
        支援の現場では、人手不足のために、復職してすぐ元の担当数に戻ることがあります。「利用者さんが待っている」と、本人も「大丈夫です」と言いがちです。
      </p>
      <p>
        休んでいる間も「同僚に迷惑をかけている」「あの利用者さんはどうしているだろう」と考え続け、気持ちは職場にいる人もいます。相手を大切にする姿勢と、余裕のない人員体制が重なったところで、燃え尽きは長引きやすいと筆者は感じています。
      </p>

      <h2>休んでも戻りにくいのはなぜか</h2>
      <p>
        休養の長さだけで、回復が決まるわけではありません。見直したいのは、<strong>休んでいる間に、何から離れられていたか</strong>です。
        仕事の連絡が届き続けたり、休むことへの罪悪感が強かったりすると、気持ちは休まりにくくなります。
      </p>
      <p>
        もう一つは、<strong>復職後に、どんな負担が、どの速さで戻ったか</strong>です。厚生労働省の職場復帰支援の手引きでは、主治医の「復帰可能」の判断は日常生活の回復をもとにしていることが多く、職場で求められる業務の力まで回復しているとは限らない、とされています。
        手引きは、産業医による主治医の判断と業務内容のすり合わせや、試し出勤の制度にも触れています。
      </p>
      <p>
        休めないことを、セルフケアの不足だけの問題として抱え込む必要はありません。<Link to="/articles/tired-but-cannot-rest" className={LINK}>疲れているのに休めない</Link>、<Link to="/articles/why-self-care-doesnt-work" className={LINK}>セルフケアが効かない理由</Link>も参考にしてください。
      </p>

      <LineCtaFatigue />

      <h2>自分の回復を見るための問い</h2>
      <p className="text-xs text-stone-500">【実践上の提案】</p>
      <p>
        答えをすぐに出す必要はありません。
      </p>
      <div className="card space-y-2 text-sm text-stone-600 leading-[1.9]">
        <p>・どんなときに、少し楽に過ごせているだろう。</p>
        <p>・何が戻ってくると、また調子を崩しやすいだろう。</p>
        <p>・今の負担について、誰かに話せているだろう。</p>
        <p>・今の目標は、「以前と同じ状態に戻ること」だけになっていないだろうか。</p>
      </div>
      <p>
        「以前と同じ」ではなく、「担当の数を相談できる」「疲れに早めに気づける」といった回復を目指すこともできます。
      </p>

      <h2>医療・産業保健・カウンセリングの使い方</h2>
      <p>
        相談先は、一つに絞る必要はありません。組み合わせて使えます。
      </p>
      <div className="card overflow-x-auto my-6">
        <table className="w-full text-sm text-stone-600" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e7e5e4" }}>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">相談先</th>
              <th className="text-left py-2 px-2 font-medium text-stone-700 align-top">相談できること</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">医療機関(心療内科・精神科)</td>
              <td className="py-2 px-2 align-top">心身の状態の評価と治療、休職・復職の判断、診断書、生活や働き方の助言。</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">産業医・産業保健スタッフ</td>
              <td className="py-2 px-2 align-top">主治医の意見と業務内容のすり合わせ、業務量や配置の調整、復職後のフォロー。</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #f0efed" }}>
              <td className="py-2 px-2 align-top font-medium">カウンセリング(公認心理師など)</td>
              <td className="py-2 px-2 align-top">経過の振り返り、負担がかかる場面や考え方の整理。医療と並行できます。</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        産業医がいない職場では、上司や人事に相談する方法もあります。復職の進め方は<Link to="/articles/burnout-back-to-work" className={LINK}>燃え尽き症候群からの復職</Link>、受診先は<Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき?</Link>で詳しく扱っています。
      </p>

      <h2>早めに相談してほしいサイン</h2>
      <p>
        次のようなときは、一人で様子を見続けず、医療機関に相談してください。生活や仕事に支障が出ているときは、期間にかかわらず相談してかまいません。
      </p>
      <ul>
        <li>眠れない、食べられない日が続く</li>
        <li>朝起き上がれない、家事や身の回りのことができない</li>
        <li>何をしても気持ちが動かない、または涙が止まらない</li>
        <li>「消えてしまいたい」「いなくなりたい」と感じる</li>
      </ul>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらさが強いときの相談窓口</p>
        <p className="mb-1"><EmergencyText listBelow /></p>
        <HotlineList ids={["yorisoi", "inochiFree", "inochiNavi"]}>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
        </HotlineList>
      </div>

      <h2>まとめ</h2>
      <ul>
        <li>「治らない」を、症状・環境・負担の戻り方・自分への評価に分けて見る。</li>
        <li>回復期間に決まった目安はない。再び休むことになっても、弱さと決めつけなくてよい。</li>
        <li>何から離れられていたか、どんな負担がどの速さで戻ったかを見直す。</li>
        <li>目標は「以前と同じ」だけでなくてよい。相談先は組み合わせて使える。</li>
      </ul>

      <p className="text-xs text-stone-500 leading-relaxed mt-6">
        ※この記事は、研究の知見と臨床の経験をもとにした一般的な情報で、医学的な診断ではありません。<br />
        参考文献:<br />
        World Health Organization. Burn-out an "occupational phenomenon": International Classification of Diseases (ICD-11).<br />
        Perski, O., Grossi, G., Perski, A., &amp; Niemi, M. (2017). A systematic review and meta-analysis of tertiary interventions in clinical burnout. Scandinavian Journal of Psychology, 58, 551–561.<br />
        Endo, M., Haruyama, Y., Muto, T., Yuhara, M., Asada, K., &amp; Kato, R. (2013). Recurrence of sickness absence due to depression after returning to work at a Japanese IT company. Industrial Health, 51, 165–171.<br />
        Panagioti, M., Panagopoulou, E., Bower, P., et al. (2017). Controlled interventions to reduce burnout in physicians: A systematic review and meta-analysis. JAMA Internal Medicine, 177(2), 195–205.<br />
        厚生労働省・中央労働災害防止協会「心の健康問題により休業した労働者の職場復帰支援の手引き」<br />
        相談窓口の情報:厚生労働省「まもろうよ こころ」電話相談(2026年12月確認)
      </p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <h2>関連する記事</h2>
      <div className="card space-y-2 text-sm">
        <p className="font-medium text-stone-700 mb-2">回復と復職</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/helper-burnout-pillar" className={LINK}>支援職のバーンアウト(回復ガイド)</Link></li>
          <li>・<Link to="/articles/burnout-recovery-period" className={LINK}>燃え尽き症候群の回復期間の目安</Link></li>
          <li>・<Link to="/articles/burnout-recovery-methods" className={LINK}>燃え尽き症候群の回復方法</Link></li>
          <li>・<Link to="/articles/burnout-back-to-work" className={LINK}>燃え尽き症候群からの復職</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">休めない・戻りにくいとき</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/tired-but-cannot-rest" className={LINK}>疲れているのに休めない</Link></li>
          <li>・<Link to="/articles/why-self-care-doesnt-work" className={LINK}>セルフケアが効かない理由</Link></li>
          <li>・<Link to="/articles/helper-burnout-vs-depression" className={LINK}>バーンアウトとうつの違い</Link></li>
          <li>・<Link to="/articles/burnout-which-clinic" className={LINK}>燃え尽き症候群は何科に行くべき?</Link></li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「長引いている」と感じている方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("回復の経過を、外から一緒に振り返る時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "何が支えになり、何が戻ると崩れるのか。自分一人では見えにくい経過を、一緒に整理する時間です。医療機関での治療と並行して利用できます。",
            "調子が戻らない状態が続くときは、主治医や産業医、かかりつけ医、心療内科・精神科に相談してください。"
          )}
        </p>
        {ACCEPTING_NEW_CLIENTS && (
          <>
            <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
              {ctaText("今の状態を整理してみる" + FREE_FIRST)}
            </a>
            <p className="text-[10px] text-stone-400 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし")}</p>
          </>
        )}
      </div>

      <ArticleFooterLinks type="recovery" exclude={["/articles/burnout-not-recovering"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は対人援助職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)と、燃え尽き・職場復帰に関する研究・公的資料をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

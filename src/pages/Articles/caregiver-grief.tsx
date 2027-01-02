import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "利用者さんが亡くなって泣いてしまうのは、プロ失格ですか?",
    a: "失格ではありません。深く関わった人を失えば、悲しみが生じるのは自然な反応です。苦しさを重くしているのは、その悲しみが『仕事なんだから』と周囲から認められにくいこと（公認されない悲嘆）です。",
  },
  {
    q: "何人看取っても慣れません。おかしいですか?",
    a: "おかしくありません。一人ひとりとの別れは、毎回違います。一方で、すぐに仕事に戻れる人もいて、悲しみの出方に正しい形はありません。看取りが続いてつらいときは、職場で話せる時間を求めてもかまいません。",
  },
  {
    q: "葬儀に参列できず、気持ちの区切りがつきません。",
    a: "参列できないと、気持ちが宙に浮いたままに感じられることがあります。心の中で手を合わせる、思い出を一つ書き留めるなど、自分なりの小さな区切りを作る方法があります。",
  },
  {
    q: "悲しみはいつまで続きますか? どこからが相談すべきラインですか?",
    a: "経過には個人差があり、波がありながら少しずつ和らいでいくことが多いです。ただ、相談するのに決まった期間はありません。つらさが強い、眠れない、生活に影響が出ているときは、いつでも相談してよい時期です。",
  },
  {
    q: "同僚は平気そうなのに、自分だけ引きずっています。",
    a: "「平気そうに見える」と「平気である」は別物です。感情を表に出しにくい現場では、同僚も内側では抱えているかもしれません。悲しみの重さは、関係の深さやその時々の状態でも変わります。比べる必要はありません。",
  },
]

export default function CaregiverGrief() {
  return (
    <ArticleLayout
      title="利用者さんが亡くなったとき｜看取りの悲しみに「慣れない」のは普通です【公認心理師】"
      description="担当していた利用者さんが亡くなった。葬儀には行けず、翌日には通常業務——支援職の悲しみは、周囲から認められにくい「公認されない悲嘆」になりやすいものです。なぜ苦しいのか、「もっと何かできたのでは」という後悔とどう向き合うか、職場に求めてよい支えまで、公認心理師が整理します。"
      url="https://www.ishizue-counseling.jp/articles/caregiver-grief"
      date="2026-06-11"
      tags={["compassion"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        利用者さんの死を悲しむことは、プロ失格ではありません。悲しみの「置き場」が無いことが、苦しさの正体です。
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

      <p>長く担当していた利用者さんが、亡くなった。ご家族ではないから、葬儀には行けない。悲しいのに、翌日には通常通りの業務がある。「仕事なんだから」と、自分にも、周りからも、言われている気がする。</p>

      <p>訪問の予定表から、担当していた人の名前が消える。後日、関係機関からの電話で、亡くなったことを知らされる。急な知らせを受けたまま、気持ちを整理する間もなく次の支援に入る。</p>

      <p>——そんな経験は、ありませんか。</p>

      <p>介護・看護・福祉の現場では、人の死やその知らせが「仕事の一部」とされています。でも、<strong>仕事の一部だからといって、悲しみが生じないわけではありません</strong>。</p>

      <p>この記事では、支援職の看取り後の苦しさを、<strong>「公認されない悲嘆」</strong>という概念から整理し、後悔や、職場に求めてよい支えについても考えます。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">こんな状態はありませんか</p>
        <ul className="text-sm text-stone-600 space-y-1 leading-[1.9]">
          <li>・亡くなった利用者さん・患者さんのことが、ふとした瞬間に浮かぶ</li>
          <li>・「もっと何かできたのでは」と考え続けてしまう</li>
          <li>・悲しいのに、職場では平気な顔をしている</li>
          <li>・葬儀に行けず、気持ちの区切りがついていない</li>
          <li>・何人看取っても慣れず、「自分は向いていないのでは」と思う</li>
          <li>・悲しみを口にすると「仕事なんだから」と言われそうで、言えない</li>
        </ul>
      </div>

      <h2>なぜ支援職の悲しみは「置き場」が無いのか——公認されない悲嘆</h2>
      <p className="text-xs text-stone-500">【専門的な説明と、筆者の整理】</p>
      <p>大切な人を失ったとき、人には忌引きや葬儀があり、「お辛いですね」と声をかけられます。悲しむことが、周囲から認められている状態です。</p>
      <p>ところが、<strong>支援職の悲しみは、これが起きにくい</strong>のです。悲嘆研究者のドーカ（Doka, 1989）は、こうした悲しみを<strong>公認されない悲嘆（disenfranchised grief）</strong>と呼びました。喪失があっても、周囲から認められにくく、表立って悼んだり支えを受けたりしにくい悲嘆のことです。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">支援職の悲嘆が「公認されにくい」理由（筆者の整理）</p>
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>・<strong>家族ではないから</strong>：「遺族」とは扱われず、忌引きもないことが多い</li>
          <li>・<strong>仕事だから</strong>：「プロなんだから割り切るべき」という暗黙の期待がある</li>
          <li>・<strong>儀式に参加できないことがあるから</strong>：葬儀などの区切りの場に、立ち会えないことも多い</li>
          <li>・<strong>日常が止まらないから</strong>：悲しむ間もなく、翌日には次の業務が待っている</li>
        </ul>
      </div>

      <p>悲しみそのものより、<strong>悲しみを認めてもらえず、区切る場も無いこと</strong>が、支援職の喪失体験を重くすると筆者は考えています。</p>

      <h2>支援職特有の、悲嘆が積み重なる構造</h2>
      <p className="text-xs text-stone-500">【筆者の整理】</p>
      <p>支援の現場には、悲しみが区切られる前に積み重なっていく構造もあります。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① 深い関係を築く仕事なのに、別れの場が無い</p>
        <p className="text-sm text-stone-600 leading-[1.9]">生活を支え、ときには何年も関わる——身体介助でも、相談や訪問でも、支援職と利用者の関係は浅くありません。それなのに、別れに区切りをつける場は、多くの職場で用意されていません。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 喪失が「連続」する</p>
        <p className="text-sm text-stone-600 leading-[1.9]">一人の死を悲しみ終える前に、次の看取りが来る。空いた部屋や予定表の枠には、すぐ次の人が入る。区切られないままの悲しみは積み重なり、ある時ふいに重さとして現れることがあります。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 「慣れるべき」という職場文化</p>
        <p className="text-sm text-stone-600 leading-[1.9]">「いちいち引きずっていたら、この仕事はやっていけない」——悲しみを見せることが「未熟さ」のように扱われる職場があります。でも、<strong>慣れないのは未熟さではありません</strong>。一方で、すぐに仕事に戻れる人がいるのも自然なことです。悲しみの出方は、人によっても、その方との関係によっても違います。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 感情を表に出せない</p>
        <p className="text-sm text-stone-600 leading-[1.9]">動揺しても、他の利用者の前では平静を保たなければならない。ご家族の前では、支える側でいなければならない。<Link to="/articles/emotional-labor-what-pillar" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">感情労働</Link>の構造の中で、悲しみを内側に抱えたままになることがあります。抑え込まれた悲嘆は、<Link to="/articles/feeling-nothing" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">何も感じない</Link>という形の麻痺として現れることもあります。</p>
      </div>

      <h2>「もっと何かできたのでは」が離れないとき</h2>
      <p className="text-xs text-stone-500">【筆者の考え】</p>
      <p>看取りのあとに後悔が残るのは、めずらしいことではありません。「あのとき別の声かけをしていれば」「もっと早く気づいていれば」と考え続けることがあります。</p>
      <p>ただ、<strong>亡くなったという結果だけから、あなたの関わりがよかったか悪かったかを判断することはできません</strong>。次の3つを分けてみると、少し整理しやすくなることがあります。</p>

      <div className="card">
        <ul className="space-y-1.5 text-sm text-stone-600 leading-[1.9]">
          <li>・<strong>当時、分かっていたこと</strong>：あとから分かったことではなく、その時点で見えていたこと</li>
          <li>・<strong>当時、実際にできたこと</strong>：その立場、その時間、その人手の中で、できたこと</li>
          <li>・<strong>職場や医療側が判断したこと</strong>：方針や連携など、自分一人では決められなかったこと</li>
        </ul>
      </div>

      <p>分けてみても、後悔がすぐに消えるわけではありません。後悔が残ることを、無理に打ち消す必要も、急いで手放す必要もありません。</p>
      <p>振り返る中で、手順や連携に見直す点が見つかることもあります。それは個人が一人で背負うことではなく、<strong>チームや組織で振り返ること</strong>です。自分の気持ちの整理とは、分けて考えてかまいません。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">急な亡くなり方だったとき</p>
        <p className="text-sm text-stone-600 leading-[1.9]">急変、事故、自死など、予期しない形で亡くなった場合は、悲しみに加えて、強い衝撃や、そのときの場面の記憶が残ることがあります。反応の出方は人によって違い、誰にでも同じことが起きるわけではありません。一人で整理しようとせず、職場に振り返りの場を求めることも、早めに専門家へ相談することも、自然な選択です。</p>
      </div>

      <h2>悲しみと、どう付き合うか</h2>
      <p>目指すのは、悲しみを「消す」ことでも「慣れる」ことでもありません。<strong>悲しみに置き場を作ること</strong>です。</p>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">① まず、悲しんでいいと自分に認める</p>
        <p className="text-sm text-stone-600 leading-[1.9]">「仕事なんだから」という声を、いったん脇に置いてください。悲しみを「あってはいけないもの」として押し込めると、かえって悲嘆が重くなることがあります。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">② 自分なりの「小さなお別れの儀式」を作る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">葬儀に出られない代わりに、自分だけの区切りを作る方法があります。心の中で手を合わせる。思い出をひとつ書き留める。「○○さん、ありがとうございました」と言葉にする。筆者は、こうした小さな儀式には<strong>「ここで一区切り」と自分に伝える働き</strong>があると考えています。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">③ 語れる相手と、語る</p>
        <p className="text-sm text-stone-600 leading-[1.9]">同じ現場の同僚と、その方のことを語る時間は、悲しみの置き場になります。「あの人、こういうところがあったよね」と思い出を共有すること自体が、弔いになります。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">④ 職場やチームに、支えを求めていい</p>
        <p className="text-sm text-stone-600 leading-[1.9] mb-2">悲しみの置き場は、個人の工夫だけで作るものではありません。たとえば次のことは、職場やチームに求めてよい支えです。</p>
        <ul className="space-y-1 text-sm text-stone-600 leading-[1.9] mb-2">
          <li>・関わった職員が、短い時間でも気持ちや経過を話し、振り返れる機会（デスカンファレンスなど）</li>
          <li>・可能な範囲でのお別れの時間や、記録・申し送りに思いを一言残せる余地</li>
          <li>・悲しみの出方を一律に評価せず、話してよいと示す管理者の姿勢</li>
        </ul>
        <p className="text-sm text-stone-600 leading-[1.9]">看護師を対象にした文献レビューでも、同僚などからの支えが対処を助けること、職場の文化が感情を出せるかどうかを左右することが挙げられています（Wilson &amp; Kirshbaum, 2011）。デスカンファレンスは、参加者の相互理解や学びが報告されていますが（和泉ら, 2012）、悲しみを軽くする効果を確かめた研究ではありません。</p>
        <p className="text-sm text-stone-600 leading-[1.9] mt-2">職場にこうした場がないのは、あなたの努力が足りないからではありません。職場の外の信頼できる人や、専門家に話すことも、同じように大切な選択です。</p>
      </div>

      <div className="card">
        <p className="text-sm font-medium text-stone-700 mb-2">⑤ つらさが強いときは、専門的サポートへ</p>
        <p className="text-sm text-stone-600 leading-[1.9]">つらさが強い、眠れない、仕事に集中できない——そんなときは、時間がたっていなくても、医療機関などに相談してかまいません。「このくらいで」と迷う段階で、十分相談に値します。</p>
        <SafetyContact />
      </div>

      <h2>二次受傷・共感疲労との違いと重なり</h2>
      <p className="text-xs text-stone-500">【専門的な説明】</p>
      <p>看取り後の苦しさは、近い概念と重なることがあり、はっきりとは切り分けられません。目安として整理します。</p>
      <div className="card space-y-3 text-sm">
        {[
          { label: "グリーフ（悲嘆）", desc: "喪失への自然な反応。亡くなった方との関係に由来する悲しみ。" },
          { label: "二次受傷", desc: "利用者のトラウマ的な体験や、つらい場面に触れることによる傷つき。一度の強い体験でも起こりうる。" },
          { label: "共感疲労", desc: "他者の苦しみに関わり続けることによる消耗。定義は一つでなく、二次受傷とほぼ同じ意味で使われることもある。" },
        ].map(({ label, desc }) => (
          <div key={label} className="flex gap-3">
            <span className="text-xs font-medium flex-shrink-0 w-32 mt-0.5 text-stone-700">{label}</span>
            <p className="text-stone-600 leading-[1.9]">{desc}</p>
          </div>
        ))}
      </div>
      <p>亡くなった方がふと頭に浮かぶのは、悲嘆として自然に起きることがあります。つらい場面の記憶が、望まないのに繰り返しよみがえるなら、二次受傷として理解したほうがよいこともあります。</p>
      <p className="text-sm text-stone-600">消耗のサインもあるなら、<Link to="/articles/helper-empathy-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労チェック</Link>や<Link to="/articles/secondary-trauma-check" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">二次受傷チェック</Link>で、今の状態を確認できます。</p>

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
        <p className="font-medium text-stone-700 mb-2">近い苦しさを構造から理解する</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/care-worker-secondary-trauma" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">介護士の二次受傷（代理受傷）</Link></li>
          <li>・<Link to="/articles/helper-client-stuck-in-head" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">利用者の話が頭から離れない</Link></li>
          <li>・<Link to="/articles/helper-self-blame" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">支援職の自責感</Link></li>
          <li>・<Link to="/articles/compassion-fatigue-complete" className="underline underline-offset-2 text-stone-600 hover:text-stone-900">共感疲労とは（総合解説）</Link></li>
        </ul>
      </div>

      <p className="text-xs text-stone-400 mt-6 leading-relaxed">
        参考文献：Doka, K. J.（Ed.）（1989）Disenfranchised grief: Recognizing hidden sorrow. Lexington Books. ／ Wilson, J., &amp; Kirshbaum, M.（2011）Effects of patient death on nursing staff: A literature review. British Journal of Nursing, 20(9), 559-563. ／ 和泉典子・秋山美紀・奥山慎一郎・難波幸井・柏倉貢・冨樫清・渋谷美恵・鈴木聡（2012）地域における多施設・多職種デスカンファレンス参加者の体験に関する探索的研究. Palliative Care Research, 7(2), 354-362.
      </p>

      {/* マッチング誘導ブロック（受付中のみ表示） */}
      {ACCEPTING_NEW_CLIENTS && (
      <div className="p-4 rounded-xl mb-3 mt-6" style={{ background: "rgba(245, 158, 11, 0.04)", border: "1px solid rgba(245, 158, 11, 0.2)" }}>
        <p className="text-[10px] font-medium mb-1.5 tracking-wider" style={{ color: "#c4904a" }}>カウンセリングを検討する前に</p>
        <p className="text-sm text-stone-700 leading-[1.9] mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          いしずえカウンセリングが、あなたに合うかどうか
        </p>
        <p className="text-xs text-stone-600 leading-relaxed mb-2.5">
          置き場のない悲しみは、安心して語れる場で言葉にすることが、区切りへの一歩になります。
          10項目で相性を確認できます（合わないと出たら別の選択肢も案内しています）。
        </p>
        <Link to="/articles/counseling-matching-check"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-stone-700 border border-stone-300 hover:border-stone-400 hover:bg-stone-50 transition-all bg-white">
          合う人・合わない人チェック(10項目)を見る →
        </Link>
      </div>
      )}

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">「看取りの悲しみを、誰にも話せない」方へ</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          {whenOpen("悲しみに、置き場を作る時間を", "一人で抱えないために")}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          {whenOpen(
            "職場では言えない悲しみを、「仕事なんだから」と片付けずに扱える場所があります。あの方との関わりを、一緒に振り返って区切りをつける——それも回復の一つの形です。",
            "現在、いしずえでは新規のご相談を休止しています。一人で抱えるのがつらいときは、職場の信頼できる人や医療機関など、今話せる相手に相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状態を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <ArticleFooterLinks type="compassion" exclude={["/articles/caregiver-grief"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は支援職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)と、悲嘆（グリーフ）に関する心理学的知見をもとに作成しています。医学的な診断ではありません。死別による苦痛が強く続く場合は、医療機関にご相談ください。
      </div>
    </ArticleLayout>
  )
}

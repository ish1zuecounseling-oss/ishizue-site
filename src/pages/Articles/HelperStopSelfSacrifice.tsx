import { SafetyContact } from "../../components/SafetyContact"
import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen } from "../../data/siteStatus"

const FAQ_ITEMS = [
  {
    q: "自己犠牲をやめたら、冷たい支援者になりませんか？",
    a: "自分の休憩や体調を守ることは、相手を大切にしないことと同じではありません。手放すのは「相手のための関わり」ではなく、「自分を消すことが前提になっている部分」です。支援を長く続けるための調整と考えることもできます。",
  },
  {
    q: "人手が足りない職場で、自分だけ手を抜くようで申し訳ないです。",
    a: "人員不足や業務の偏りは、一人の頑張りで埋め続けるものではなく、職場や管理する側が向き合う問題です。申し訳なさを感じるのは自然なことですが、それだけで今の働き方を続ける理由にはなりません。",
  },
  {
    q: "断ったら関係が悪くなりそうで怖いです。",
    a: "全部を断る必要はありません。「今は難しいので○時以降なら」「今月はここまで」のように、条件をつけて伝える方法もあります。相手の反応が気になるときは、まず関係が比較的安全な相手や場面から試してみてもかまいません。",
  },
  {
    q: "何から始めればいいか分かりません。",
    a: "やめたときに取り戻しやすい小さなことからで十分です。たとえば、休憩中の連絡にすぐ返事をしない、引き受ける前に一度確認する、などです。何を選ぶかは、職場での立場や状況によって変わります。",
  },
  {
    q: "自己犠牲は性格だから変わらないのでしょうか？",
    a: "「性格だから」と一人で抱える必要はありません。自分の中の思い込みだけでなく、職場の仕組みや、これまで担ってきた役割も重なって続いていることがあります。変えられる部分と、職場と一緒に変える部分を分けると、動ける余地が見えることがあります。",
  },
  {
    q: "職場を辞めるしかないと感じたら、どうすればいいですか？",
    a: "辞めることも、選択肢の一つとして考えてかまいません。その前に、業務量の相談や異動、働き方の変更ができるかを確かめる方法もあります。どれを選んでも、自分を責める理由にはなりません。",
  },
]

const linkCls = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

type Scene = {
  title: string
  example: string
  mine: string
  org: string
  shared: string
  question: string
}

const SCENES: Scene[] = [
  {
    title: "休憩中の電話",
    example: "休憩に入ると、利用者の家族から電話がかかってくる。毎回自分が出て、昼食をとれないまま午後の仕事に入る。",
    mine: "急ぎの用件かどうかを確かめ、折り返せるものは休憩のあとに返すこと。",
    org: "休憩中の電話を誰が受けるか、急ぎのときの連絡のルールを決めること。",
    shared: "家族への案内の仕方や、受付の体制を変えること。",
    question: "その電話のうち、本当にその場で自分が出る必要があったのは、何回くらいでしたか。",
  },
  {
    title: "シフトの穴埋め",
    example: "急な欠員が出るたびに「あなたなら大丈夫」と頼まれ、断れずに月の休みが減っていく。",
    mine: "引き受けるかどうか、引き受けられる回数を自分で決めること。",
    org: "欠員の補充や、穴埋めを特定の人に偏らせない順番を決めること。",
    shared: "人員の配置や、そもそも欠員が出やすい体制の見直し。",
    question: "この1か月で、何回引き受けましたか。ほかの人と比べて、偏りはありますか。",
  },
  {
    title: "記録の持ち帰り",
    example: "退勤後もケースのことが頭から離れず、休日に記録を持ち帰って書いている。",
    mine: "退勤前に「明日やること」を書き出して職場に置いていく、など区切りをつける工夫。",
    org: "記録の時間を勤務時間の中で確保すること。個人情報の持ち出しのルールを示すこと。",
    shared: "担当件数や業務の配分。",
    question: "持ち帰るのは、時間内に終わらない量だからですか。それとも、終わらせておかないと落ち着かないからですか。",
  },
  {
    title: "体調が悪くても出勤する",
    example: "熱っぽいのに「自分が休むと回らない」と出勤し、数日後に寝込んでしまう。",
    mine: "体調が悪いことを、早めに伝えること。",
    org: "誰かが休んでも回るように、代わりの体制を用意しておくこと。",
    shared: "代わりの人の手配や、業務の優先順位の付け直し。",
    question: "以前に休んだとき、実際には何が起きましたか。起きると思っていたことと、違いはありましたか。",
  },
  {
    title: "休日の連絡アプリ",
    example: "休みの日の午後、落ち着かなくなって職場の連絡アプリを開いてしまう。",
    mine: "通知を切る時間を決めるなど、自分の側でできる区切り。",
    org: "休日に連絡してよいこと・しないことのルールや、緊急時の連絡先を決めること。",
    shared: "職場全体の連絡のルール。",
    question: "開いたあと、実際に自分が対応しなければならなかったことはありましたか。",
  },
]

export default function HelperStopSelfSacrifice() {
  return (
    <ArticleLayout
      title="支援職の自己犠牲をやめたいと感じたとき｜「自分を後回しにすること」が当然になっていませんか"
      description="自己犠牲をやめたい。でも申し訳ないし、職場も回らない——そんなとき、何から、どこまで手放せるかを整理します。自分が担うこと・職場が担うこと・自分の中の「こうしなければ」を分けて、場面ごとの問いと伝え方の例を紹介します。"
      url="https://www.ishizue-counseling.jp/articles/helper-stop-self-sacrifice"
      date="2026-04-05"
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        全部をやめなくていい。抱えているものを分けて、何から、どこまで手放せるかを考えるための記事です。
      </p>

      <h2>「自己犠牲をやめたい」と思ったとき、まず知っておきたいこと</h2>
      <p>現場で、こんな声を聞くことがあります。</p>
      <div className="card space-y-2">
        <p>「自分のことを後回しにすることが当たり前になっていて、いつの間にかそれが普通になっていた」</p>
        <p>「利用者のことを優先するのが支援者として正しいと思ってきたけど、もう限界な気がする」</p>
        <p>「断れなくて、気づいたら自分の休息や時間が全くなくなっていた」</p>
        <p>「自己犠牲をやめたいと思うのに、やめると利用者に申し訳ない気がして踏み出せない」</p>
        <p>「誰かのために動いているときだけ自分に価値がある気がして、休むと不安になる」</p>
      </div>
      <p>「やめたい」と思うことは、わがままでも弱さでもありません。そう思うきっかけは人それぞれで、疲れが重なっている人もいれば、ふと違和感に気づいた人もいるはずです。</p>
      <p>また、すべてを一度に変える必要はありません。この記事では、今抱えているものを分けて、<strong>何から、どこまでなら手放せるか</strong>を一緒に整理していきます。</p>

      <h2>自己犠牲と、相手を大切にすることの違い</h2>
      <p>相手を大切にしたい気持ちそのものは、支援の土台です。この記事は、それを手放すことを勧めるものではありません。</p>
      <p>違いが出るのは、「相手のために選んでいること」と、「自分を消すことが前提になっていること」の間です。たとえば、余裕のある日に少し長く話を聴くのは、自分で選んだ関わりです。一方、昼食をとれない日が続いても「それが当然」と思っているなら、自分を後回しにすることが前提になっているのかもしれません。</p>
      <p>自分の時間や体力、生活を差し出すことだけが支援ではありません。自分が倒れてしまえば、関わり続けること自体が難しくなります。自分を大切にすることは、支援を続けるための条件の一つでもあります。</p>
      <p>優しさが自分を追い詰めていくときのサインについては、<Link to="/articles/exhausted-by-being-nice" className={linkCls}>「優しすぎる人ほど壊れる理由」</Link>でまとめています。</p>

      <h2>やめられないのは、意志が弱いからではない</h2>
      <p>「やめたいのにやめられない」とき、そこには次の3つが重なっていることがあります。</p>
      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700">① 自分の中にある条件</p>
          <p className="text-stone-600 leading-[1.9]">「役に立たなければならない」「断ってはいけない」「自分が引き受けなければ相手が困る」。こうした「こうしなければ」が、気づかないうちに行動の前提になっていることがあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">② 職場の構造</p>
          <p className="text-stone-600 leading-[1.9]">人員不足、業務配分の偏り、断りにくい雰囲気。自分が引き受けないと本当に回らない状況が、実際にあることもあります。</p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700">③ 関係の中で担ってきた役割</p>
          <p className="text-stone-600 leading-[1.9]">頼られる人、穴を埋める人、周りの期待に応える人。長く担ってきた役割は、自分も周りも「当たり前」と感じやすくなります。</p>
        </div>
      </div>
      <p>心理療法の一つであるスキーマ療法では、他者の苦しみを防いだり、自分勝手だと感じる罪悪感を避けたりするために、他者のニーズを優先し続ける傾向を「自己犠牲スキーマ」と呼んでいます。これは理論の上での考え方の一つで、誰にでも同じ理由で当てはまるものではありません。</p>
      <p>「役に立っているときだけ価値がある」という感覚については<Link to="/articles/self-value-unknown" className={linkCls}>「自己価値とは？」</Link>と<Link to="/articles/value-from-being-useful" className={linkCls}>「役に立たないと、自分に価値がないと感じる支援職へ」</Link>で詳しく扱っています。</p>
      <p>大切なのは、①だけを自分の課題として抱え込まないことです。②や③は、職場や周りの人と一緒に変えていく部分です。</p>

      <h2>場面で考える：それは誰が抱えるものか</h2>
      <p>よくある場面を、「自分が担う範囲」「職場・組織が担う範囲」「自分だけでは決められないこと」に分けてみます。職場によって仕組みは違うので、自分の職場に置き換えて読んでください。</p>

      <div className="my-5 space-y-3">
        {SCENES.map((s, i) => (
          <div key={s.title} className="rounded-2xl border border-stone-200 overflow-hidden">
            <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200">
              <p className="text-[11px] text-stone-500 tracking-wider mb-0.5">場面{i + 1}</p>
              <p className="text-sm font-medium text-stone-800" style={{ fontFamily: "'Noto Serif JP', serif" }}>{s.title}</p>
            </div>
            <div className="p-4 text-sm text-stone-600 leading-[1.9] space-y-2">
              <p className="text-stone-700">たとえば：{s.example}</p>
              <p className="text-xs"><span className="font-medium text-stone-700">自分が担う範囲：</span>{s.mine}</p>
              <p className="text-xs"><span className="font-medium text-stone-700">職場・組織が担う範囲：</span>{s.org}</p>
              <p className="text-xs"><span className="font-medium text-stone-700">自分だけでは決められないこと：</span>{s.shared}</p>
              <p className="text-xs"><span className="font-medium text-stone-700">整理する問い：</span>{s.question}</p>
            </div>
          </div>
        ))}
      </div>

      <h2>手放す順番の考え方</h2>
      <p>一度にすべてを変えなくてかまいません。考えやすいのは、<strong>小さくて、あとから取り戻せるもの</strong>からです。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 leading-[1.9] space-y-1">
          <li>・時間外や休憩中の連絡に、すぐ返事をしない</li>
          <li>・休憩を、ほかの用事より先に取る</li>
          <li>・頼まれたとき、すぐに返事をせず、一度確認してから答える</li>
        </ul>
      </div>
      <p>伝えるときは、たとえば次のような言い方があります。</p>
      <div className="card space-y-2 text-xs text-stone-600 leading-relaxed">
        <p>「今は休憩中なので、○時に折り返します」</p>
        <p>「今月はもう2回入っているので、今回は難しいです。ほかの方にも当たっていただけますか」</p>
        <p>「引き受ける前に、今持っている仕事と合わせて確認させてください」</p>
      </div>
      <p>実際にどこまでできるかは、職場の仕組みや立場、雇用の形によって違います。ここに挙げたことができないからといって、あなたの努力が足りないわけではありません。断り方や線の引き方をもう少し具体的に知りたいときは、<Link to="/articles/helper-boundary-how-to" className={linkCls}>「支援職のバウンダリーの引き方とは」</Link>を参考にしてください。</p>

      <h2>やめようとしたときに起きること</h2>
      <p>何かを手放そうとすると、次のようなことが起きる場合があります。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 leading-[1.9] space-y-1">
          <li>・申し訳なさや罪悪感がわいてくる</li>
          <li>・周りにどう思われるかが気になる</li>
          <li>・何もしていない時間が落ち着かない</li>
          <li>・以前の役割に戻ったほうが楽な気がしてくる</li>
        </ul>
      </div>
      <p>こうしたことが起きても、それだけで選んだことが間違っていたとはいえません。長く続けてきたやり方を変えるときに、居心地の悪さを感じるのは不自然なことではないからです。もちろん、起きない人もいますし、一度戻ってまた考え直すこともできます。</p>

      <h2>一人では変えられない部分</h2>
      <p>人員不足や業務の配分は、一人の努力だけで解決する問題ではありません。自分の工夫で手放せる範囲には限りがあります。</p>
      <p>上司や管理者に業務量を相談するときは、次のような材料を整理しておくと伝えやすくなります。</p>
      <div className="card">
        <ul className="text-sm text-stone-600 leading-[1.9] space-y-1">
          <li>・担当している件数や業務の内容</li>
          <li>・休憩が取れなかった日や、時間外に対応した回数</li>
          <li>・引き受けたシフトの穴埋めの回数</li>
          <li>・体調への影響(眠り、食欲、疲れが抜けないなど)</li>
        </ul>
      </div>
      <p>職場の中で話しにくいときは、スーパービジョンや、職場の外の相談先を使う方法もあります。眠れない、食べられない、疲れが抜けない、気分の落ち込みが強い、仕事や生活に支障が出ているときは、期間にかかわらず、<strong>医療機関に相談してください。</strong></p>
      <SafetyContact />
      <p>相談しても変わらないときは、異動や働き方の変更、職場を離れることも含めて、選んでいい選択肢は残っています。去ることを考えたときの気持ちについては<Link to="/articles/helper-guilt-about-leaving" className={linkCls}>「支援職が感じる『辞めることへの罪悪感』とは」</Link>で扱っています。</p>

      <h2>よくある質問</h2>
      <div className="space-y-4">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="card">
            <p className="font-medium text-stone-900 mb-2 text-sm">Q. {item.q}</p>
            <p className="text-stone-600 text-sm leading-[1.85]">A. {item.a}</p>
          </div>
        ))}
      </div>

      <div className="my-8 p-5 rounded-2xl" style={{ background: "#2C1F14" }}>
        <p className="text-[10px] text-stone-500 mb-1">何から手放すかを、一人で決めなくて大丈夫です</p>
        <p className="text-sm font-medium text-stone-100 mb-2" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          {whenOpen("抱えているものを整理したい方へ", "一人で抱えないために")}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          {whenOpen(
            "自分が担うこと、職場が担うこと、自分の中の「こうしなければ」。言葉にして分けていく場として、ご利用いただけます。",
            "現在、いしずえでは新規のご相談を休止しています。業務量のことは上司や管理者に、心身の不調は医療機関に、話しやすい人がいればその人に、今話せる相手に相談してみてください。受付を再開するときは、LINEでお知らせします。"
          )}
        </p>
        <a href={CONTACT_HREF} {...CONTACT_LINK_PROPS} className="block text-center py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "#7EB8A4", textDecoration: "none" }}>
          {ctaText("今の状況を整理してみる" + FREE_FIRST)}
        </a>
        <p className="text-[10px] text-stone-500 text-center mt-1.5">{ctaSub("支援職15年・公認心理師 ／ 勧誘なし ／ 1回のみでもOK")}</p>
      </div>

      <p className="text-xs text-stone-400 leading-relaxed mt-6">
        参考：Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema Therapy: A Practitioner's Guide. Guilford Press.(スキーマ療法の提唱者らによる解説書)
      </p>
    </ArticleLayout>
  )
}

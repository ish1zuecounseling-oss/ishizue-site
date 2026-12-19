import ArticleLayout from "../../components/ArticleLayout"
import { Link } from "react-router-dom"
import ArticleFooterLinks from "../../components/ArticleFooterLinks"
import { FREE_FIRST, CONTACT_HREF, CONTACT_LINK_PROPS, ctaText, ctaSub, whenOpen, ACCEPTING_NEW_CLIENTS } from "../../data/siteStatus"

const LINK = "underline underline-offset-2 text-stone-600 hover:text-stone-900"

const FAQ_ITEMS = [
  {
    q: "会話が疲れるのは、人付き合いが苦手だからですか?",
    a: "そうとは限りません。人と話すのが好きな人でも、相手や場所、時間の長さによっては疲れることがあります。苦手かどうかより、どんな条件で疲れやすいかに目を向けてみると、関わり方を選びやすくなります。",
  },
  {
    q: "誘いを断ったり早めに帰ったりすると、関係が悪くなりませんか?",
    a: "全部に応じるか、全部断るかの二択にしなくてもかまいません。短い時間だけ参加する、少人数の集まりを選ぶなど、関わり方には幅があります。どこまでなら無理がないかは、自分の疲れ方を見ながら決めてよいものです。",
  },
  {
    q: "仕事で人と話すことが多く、休みの日は誰とも話したくありません。",
    a: "仕事で長く人と関わったあとに、一人の時間がほしくなるのは自然なことです。ただ、以前は楽しめていた家族や友人との会話まで負担に感じる状態が続くときは、仕事での消耗が大きくなっている可能性があります。関連記事も参考にしてください。",
  },
]

export default function ConversationFatigue() {
  return (
    <ArticleLayout
      title="会話が疲れる——「楽しいはずなのに消耗する」場面と、疲れやすい条件【公認心理師】"
      description="楽しかったはずなのに、帰り道でぐったりする。雑談や飲み会、家族との会話、LINEや電話のあとに疲れが出るのは、おかしなことではありません。場面ごとの疲れ方と、自分が疲れやすい条件を整理するための問い、無理のない関わり方を公認心理師がまとめました。"
      url="https://www.ishizue-counseling.jp/articles/conversation-fatigue"
      date="2026-05-24"
      tags={["compassion", "self-function", "boundary"]}
      faq={FAQ_ITEMS}
    >
      <p className="text-stone-600 text-sm leading-relaxed mb-2 pl-4 border-l-2 border-stone-200">
        楽しかったはずなのに、帰り道でどっと疲れる。その疲れは、気のせいではありません。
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
        久しぶりに友人と会って、たくさん笑った。楽しい時間だったのに、家に着いたとたん何もする気が起きない。飲み会の翌日は一日中ぐったりしている。LINEの返信を考えるだけで、少し気が重くなる。
      </p>
      <p>
        「楽しかったのに、どうして疲れるのだろう」「自分は人付き合いが向いていないのかもしれない」と感じている方もいるかもしれません。
        この記事では、会話のあとに疲れが出る場面を一つずつ見ながら、<strong>自分がどんな条件で疲れやすいのか</strong>を整理していきます。
      </p>

      <h2>楽しいのに疲れることはある</h2>
      <p>
        「楽しい」と「疲れる」は、どちらか一方しか起きないものではありません。楽しい時間でも、人の話を聞き、表情や場の空気に気を配り、言葉を選んでいます。気持ちが満たされていても、そのぶん力は使っています。
      </p>
      <p>
        人によっては、楽しい場でも「場を盛り上げたい」「相手にも楽しんでほしい」と、気づかないうちに力を使っていることがあります。楽しさと疲れが一緒にあるのは、おかしなことではありません。
      </p>
      <p>
        人と関わること全般で疲れやすい状態や、その背景にある気の遣い方については、<Link to="/articles/communication-fatigue" className={LINK}>コミュニケーション疲れ</Link>で詳しく扱っています。この記事では、会話の「場面」に焦点を当てます。
      </p>

      <h2>会話のあとに疲れが出る場面</h2>
      <p>同じ会話でも、場面によって疲れ方は違います。思い当たるものがあるか、眺めてみてください。</p>

      <div className="card space-y-3 text-sm">
        <div>
          <p className="font-medium text-stone-700 mb-1">職場の雑談</p>
          <p className="text-stone-600 leading-[1.9]">
            休憩時間や帰り際の立ち話は、業務ではないのに気が抜けません。誰が聞いているか、どこまで話してよいかを考えながら話すことになりやすいからです。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">飲み会・会食</p>
          <p className="text-stone-600 leading-[1.9]">
            長い時間、複数の人の話を追い続けます。「盛り上げ役」や「聞き役」を引き受けることが多い人は、翌日まで疲れが残ることがあります。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">家族との会話</p>
          <p className="text-stone-600 leading-[1.9]">
            気を遣わなくていいはずの相手でも、昔からの役割や期待が会話の中に顔を出すことがあります。外で頑張ったあとに、家でも「いつもの自分」を続けると、疲れは重なります。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">LINE・SNSのやりとり</p>
          <p className="text-stone-600 leading-[1.9]">
            表情や声がないぶん、「この返事はどういう意味だろう」と考える時間が増えます。いつ返すか、どう書くかを考え続けて、会話が終わらない感覚になることもあります。
          </p>
        </div>
        <div className="border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-700 mb-1">電話</p>
          <p className="text-stone-600 leading-[1.9]">
            相手の表情が見えないのに、その場ですぐに返す必要があります。声だけで相手の様子をつかもうとして、短い電話でも疲れることがあります。
          </p>
        </div>
      </div>

      <p className="text-xs text-stone-500">※ここからは説明のための架空の例です。</p>
      <p>
        たとえば、介護職のAさんは、一日の業務で利用者さんやご家族と話し続けたあと、帰り際に同僚から「ちょっと聞いて」と声をかけられると、相手のことは好きなのに、どっと疲れを感じます。休日に友人と会うのは楽しみなのに、仕事が続いた週は約束の前日から気が重くなります。
      </p>
      <p>
        仕事で人と話すことが多い人は、業務の会話で使った力が、業務後の雑談や休日の会話にも影響することがあります。
      </p>

      <h2>場面によって疲れ方が違うのはなぜか</h2>
      <p>
        場面ごとの違いには、たとえば次のようなものが関わっています。
      </p>
      <ul>
        <li><strong>相手との関係</strong>:気心の知れた相手か、気を遣う相手か。</li>
        <li><strong>人数と場所</strong>:一対一か、大勢か。静かな場所か、にぎやかな場所か。</li>
        <li><strong>時間の長さと時間帯</strong>:短い会話か、長い集まりか。仕事のあとか、休日の昼か。</li>
        <li><strong>自分の役割</strong>:聞き役、盛り上げ役、まとめ役など、その場で何を引き受けているか。</li>
        <li><strong>その日の状態</strong>:睡眠や体調、その日の仕事の忙しさ。</li>
      </ul>
      <p>
        どれが強く影響するかは、人によって違います。人と過ごしたあとに一人の時間が必要になりやすい人もいますが、それも性格だけで決まるものではなく、相手や場面、その日の状態によって変わります。
        相手に合わせることや、本当の気持ちを抑えて話すことが多いと感じる人は、<Link to="/articles/too-considerate" className={LINK}>人に気を遣いすぎて疲れる</Link>や<Link to="/articles/acting-fatigue" className={LINK}>仕事で演技して疲れる</Link>も参考になります。
      </p>

      <h2>自分が消耗する条件を整理する</h2>
      <p>
        最近、楽しかったのに疲れた会話を一つ思い出してみてください。その場面について、次のことを順に考えてみると、自分の疲れ方の手がかりが見えてきます。
      </p>
      <p>
        まず、<strong>誰と</strong>話していたでしょうか。同じ友人でも、二人きりのときと、ほかの人がいるときとで、疲れ方は違ったかもしれません。
        次に、<strong>どこで、何人で</strong>話していたか。店の騒がしさや、人数の多さが負担になっていたこともあります。
      </p>
      <p>
        <strong>どのくらいの時間</strong>話していたかも見てみましょう。最初の一時間は楽しかったのに、後半から急に疲れを感じた、ということもあります。
        そして、疲れは<strong>会話の最中</strong>に出ていたでしょうか。それとも、<strong>終わったあと</strong>に一気に出てきたでしょうか。
      </p>
      <p>
        最後に、その会話の中で<strong>楽しかった部分と、負担だった部分</strong>を分けてみてください。「話の内容は楽しかったけれど、店がうるさくて聞き取るのに疲れた」「相手は好きだけれど、ずっと聞き役だった」など、楽しさと負担は同じ会話の中に並んでいることがあります。
      </p>
      <p>
        答えを一度に出す必要はありません。何度か振り返るうちに、「この条件がそろうと疲れやすい」というパターンが見えてくることがあります。
      </p>

      <h2>無理のない関わり方を選ぶ</h2>
      <p>
        自分の疲れやすい条件が少し見えてきたら、それに合わせて関わり方を選ぶことができます。たとえば、次のような工夫があります。
      </p>
      <ul>
        <li>大勢の集まりは時間を決めて参加し、ゆっくり話したい人とは少人数で会う。</li>
        <li>仕事が続いた週は、休日の予定を詰め込まない。</li>
        <li>LINEは、すぐに返さなくてもよい相手には、自分のペースで返す。</li>
        <li>人と会ったあとに、一人で過ごす時間をあらかじめ取っておく。</li>
      </ul>
      <p>
        どれも、すべての人に合う正解ではありません。自分の条件に合うものを試し、合わなければやめてかまいません。
        人に合わせることで疲れていると感じるときは、<Link to="/articles/other-axis-what" className={LINK}>他人軸とは</Link>や<Link to="/articles/emotional-labor-what-pillar" className={LINK}>感情労働とは</Link>で、その背景を整理することもできます。
      </p>

      <h2>受診や相談を考える目安</h2>
      <p>
        会話の疲れ方によっては、関わり方を調整することで負担が軽くなることがあります。ただ、次のような状態があり、生活や仕事に支障が出ているときは、期間にかかわらず、医療機関に相談してください。
      </p>
      <ul>
        <li>以前は平気だった会話が、急に強い苦痛になった</li>
        <li>人と話す前に、動悸や吐き気、震えが出る</li>
        <li>人を避けるようになり、仕事や生活に困りごとが出ている</li>
        <li>以前楽しめていた会話や集まりが、まったく楽しめなくなった</li>
        <li>「消えてしまいたい」「いなくなりたい」と感じる</li>
      </ul>
      <p>
        仕事での疲れが大きいと感じる支援職の方は、<Link to="/articles/helper-burnout-check" className={LINK}>バーンアウトチェック</Link>で今の状態を振り返ることもできます。
      </p>

      <div className="text-xs text-stone-700 mt-3 p-3.5 rounded-lg" style={{ background: "#FFF8E7", border: "1px solid #F0E0B0" }}>
        <p className="font-medium text-stone-800 mb-1">つらさが強いときの相談窓口</p>
        <p className="mb-1">自分や他の人の命に差し迫った危険があり、救急車が必要なときは119番、事件や事故など警察の対応が必要なときは110番に連絡してください。以下の電話相談は、気持ちを聞いてもらう窓口です。</p>
        <ul className="space-y-0.5 leading-relaxed">
          <li>・<strong>よりそいホットライン</strong>:0120-279-338(無料・24時間。IP電話からは050-3655-0279)</li>
          <li>・<strong>いのちの電話</strong>:0120-783-556(無料・毎日16時〜21時、毎月10日は8時〜翌8時)／0570-783-556(ナビダイヤル・有料・10時〜22時)</li>
          <li>・お住まいの地域の<strong>精神保健福祉センター</strong></li>
        </ul>
      </div>

      <h2>まとめ</h2>
      <ul>
        <li>楽しい会話でも、力は使っている。楽しさと疲れは一緒にあってよい。</li>
        <li>雑談、飲み会、家族、LINE、電話など、場面によって疲れ方は違う。</li>
        <li>相手・人数と場所・時間・自分の役割・その日の状態から、疲れやすい条件を探してみる。</li>
        <li>条件がわかれば、関わり方は選べる。正解は人によって違ってよい。</li>
      </ul>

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
        <p className="font-medium text-stone-700 mb-2">人と関わること全般の疲れ</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/communication-fatigue" className={LINK}>コミュニケーション疲れ｜人と話すと疲れる理由</Link></li>
          <li>・<Link to="/articles/too-considerate" className={LINK}>人に気を遣いすぎて疲れる</Link></li>
        </ul>
        <p className="font-medium text-stone-700 mb-2 mt-4">疲れの背景を知る</p>
        <ul className="space-y-1.5 text-stone-600">
          <li>・<Link to="/articles/other-axis-what" className={LINK}>他人軸とは</Link></li>
          <li>・<Link to="/articles/emotional-labor-what-pillar" className={LINK}>感情労働とは</Link></li>
          <li>・<Link to="/articles/acting-fatigue" className={LINK}>仕事で演技して疲れる</Link></li>
        </ul>
      </div>

      <div className="my-8 p-5 rounded-2xl bg-stone-50 border border-stone-200">
        <p className="text-xs text-stone-500 mb-2">{whenOpen("「会話で消耗する自分」と向き合いたい方へ", "現在、新規のご相談は休止しています。")}</p>
        <p className="text-sm font-medium text-stone-800 mb-2">{whenOpen("疲れやすい条件を、外から一緒に整理する時間を", "一人で抱えないために")}</p>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          {whenOpen(
            "どんな場面で、なぜ疲れるのか。自分では見えにくい消耗の条件を、一緒に整理する時間です。",
            "心身の不調が続くときは、かかりつけ医や心療内科・精神科に相談してください。"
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

      <ArticleFooterLinks type="self-function" exclude={["/articles/conversation-fatigue"]} />

      <div className="text-[11px] text-stone-400 mt-6 pt-4 border-t border-stone-100">
        本記事は対人援助職支援の臨床経験(公認心理師・障害福祉15年・累計300名以上)をもとに作成しています。医学的な診断ではありません。
      </div>
    </ArticleLayout>
  )
}

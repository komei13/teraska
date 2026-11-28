import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <h1>AIと一緒に、未来を照らす。</h1>
        <p className="tagline">
          TERASKAは、AIと協力して未来を切り開くものづくりの会社です。
          <br />
          AIが人の仕事を奪い、生きる意味が薄れていく未来ではなく、AIと一緒に、自分の作りたいものを自分の手で形にできる未来を選びたい。TERASKAという名前には、「未来を照らすか」という意味も込められています。
        </p>
        <p>
          TERASKAはまだ試作の段階です。実物の写真は、試作の完成に合わせて掲載していきます。
        </p>
      </div>

      <section className="block">
        <h2>AIと一緒にやる、3つのものづくり</h2>
        <p>
          TERASKAのものづくりは、最初からAIとの共作で進めています。考えること、体験すること、現場で判断することは人間が担い、計算と試行錯誤の速度はAIが上げる。その分担で、次の3つを柱に活動しています。
        </p>
        <div className="card-grid">
          <div className="card">
            <h3>大型DIY：防音ブース</h3>
            <p>
              設計も、音の計算も、検討の壁打ちもAIと一緒に。人が現場と体験で判断し、AIが計算と試行錯誤の速度を上げる分担で、防音ブースを開発しています。
            </p>
            <p>
              <Link href="/booth" className="more">
                ［最初のプロダクト、防音ブースへ →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>CADジェネレーター</h3>
            <p>
              作りたい形を選んで寸法を決めると、3Dプリント用のデータがその場で作れるツール。CADが使えなくても「考えるのは人間、形にするのは道具」という分担で、誰でも部品づくりを始められる入口を目指しています。
            </p>
            <p>
              <Link href="/cad-generator" className="more">
                ［実際に触ってみる →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>
              ゲーム制作 <span className="badge">構想中</span>
            </h3>
            <p>
              防音ブースの先にある「仮想世界への入口」の構想とあわせて、AIと一緒に作るゲームも柱の一つに据えています。詳細は順次公開予定です。
            </p>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>技術の裏付け：なぜこの構造なのかを、公開する</h2>
        <p>
          TERASKAの代表は、二輪車の音・振動開発に携わるエンジニアです。防音ブースの設計でも、「効くはず」で決めるのではなく、素材の公表値に当たり、押さえる力を計算し、なぜその構造なのかを確かめながら進めています。その検討の記録は、研究ノートで公開しています。
        </p>
        <div className="render-grid">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/joint1-render.png"
              alt="ジョイント材（段差タイプ）のCADレンダー"
            />
            <figcaption>
              ジョイント材（段差タイプ）。アルミフレームにボルトで固定し、へこんだ部分で石膏ボードを押さえつける自作部材です。設計した本人のCADデータからのレンダーです。
            </figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/joint2-render.png"
              alt="ジョイント材（溝タイプ）のCADレンダー"
            />
            <figcaption>
              ジョイント材（溝タイプ）。溝でボードを受ける形です。場所によって使い分けられるよう、2つの形を試作しています。設計した本人のCADデータからのレンダーです。
            </figcaption>
          </figure>
        </div>
        <div className="card-grid">
          <div className="card">
            <h3>押さえる力は、計算で確かめる</h3>
            <p>
              石膏ボードをフレームに押し付けるジョイント材。その押さえは何ミリ厚ければ足りるのか。ボルトの締付力と曲げ応力から計算した記録です。
            </p>
            <p>
              <Link href="/research/joint-press" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>重低音に効く壁は、質量と固定でできている</h3>
            <p>
              低い音を止めるのは、厚い吸音材より重いパネルです。そのパネルをどう固定するか。パネルを構造として働かせる考え方について。
            </p>
            <p>
              <Link href="/research/wall-mass" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>床の防振を、素材から考える</h3>
            <p>
              重低音の振動は床を伝わります。全面に敷くシートは「柔らかければ良い」のか。素材の公表値から検討しました。
            </p>
            <p>
              <Link href="/research/floor-vibration" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>換気口は、音の漏れ口になる</h3>
            <p>
              密閉した箱には空気の出入りが要ります。でも、まっすぐな穴はそのまま音の通り道。空気は通して音は通しにくい換気の形を考えました。
            </p>
            <p>
              <Link href="/research/ventilation" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
        </div>
        <p>
          <Link href="/research" className="more">
            ［研究ノートの一覧へ →］
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>作り手と工場：設計した本人が、作る</h2>
        <p>
          TERASKAの製品は、設計から組み立てまで、代表の寺崎本人が担っています。福井の工場で、部品を設計し、試作し、組み立てて、音を確かめて、直す。大きな会社の製品ではないからこそ、「誰が、どこで、どう作っているか」をそのまま見せることが、安心して選んでもらうための材料になると考えています。
        </p>
        <div className="photo-placeholder">
          試作の様子（写真は、試作の進捗に合わせて掲載していきます）
        </div>
        <h3>試作の現在地</h3>
        <ul>
          <li>防音ブースの体験モック（六面）の試作を進めています</li>
          <li>ジョイント材は、段差タイプと溝タイプの2種を試作中です</li>
          <li>
            2026年12月24日（木）・25日（金）に、福井駅前ハピリンでの展示を予定しています（会場は申込手続き中）
          </li>
        </ul>
        <p>
          <Link href="/about" className="more">
            ［創業者について →］
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>最初のプロダクト：重低音のために作る、防音室</h2>
        <p>
          映画や音楽の重低音を、家で周囲を気にせず、体で感じるために。アルミフレームと質量パネルで組み立てる、TERASKAの防音ブースです。1〜2畳規模で、搬入と組み立てがしやすく、壁を一枚ずつ交換しながら使い手が育てられる空間を目指しています。現在試作中です。
        </p>
        <h3>なぜ、重低音なのか</h3>
        <p>
          家で映画や音楽を楽しむとき、いちばん遠慮してしまうのが重低音です。音量を下げれば迫力は消え、サブウーファーを切れば作品の半分を諦めることになる。しかも重低音は、壁を抜けて伝わりやすく、振動としても響くやっかいな音です。
        </p>
        <p>
          だからTERASKAは、重低音に向き合うことから防音ブースを設計しています。布や軽いパネルで囲うだけの簡易なブースではなく、質量のあるパネルをアルミフレームにしっかり固定し、パネルそのものも構造の一部として働く空間にすること。それが、重低音を思い切り鳴らすための土台になると考えています。
        </p>
        <p>
          もちろん使い道は映画と音楽だけではありません。夜のゲームや通話、歌や楽器の練習など、「音を出したいのに控えている」場面に広く使える空間を目指しています。
        </p>
        <h3>欲しい大きさに、自分の手で組める</h3>
        <p>
          部屋の広さも、使い方も、人によって違います。だからTERASKAのブースは、決まった大きさの完成品ではなく、組み立て式を選びました。壁の石膏ボードを切って、置く場所と用途に合わせた大きさに組むことができます。フレームとパネルに分かれるので搬入しやすく、分解すれば引っ越し先で組み直すことも、壁を替えて広げていくこともできます。
        </p>
        <p>
          素材と構造の考え方は、開発の過程を記録した研究ノートでも公開しています。
        </p>
        <p>
          <Link href="/booth" className="more">
            ［防音ブースについて詳しく →］
          </Link>{" "}
          <Link href="/research" className="more">
            ［研究ノートを読む →］
          </Link>
        </p>
        <p>
          <Link href="/contact" className="cta">
            購入・見積もりの相談をする
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>音を出すことを、我慢していませんか</h2>
        <p>
          家で好きなことに熱中したいのに、音のことが気になって控えてしまう。そんな場面は、思っているより身近にあります。
        </p>
        <div className="card-grid">
          <div className="card">
            <h3>夜は、音量を上げられない</h3>
            <p>
              映画や音楽がいちばん盛り上がる場面で、家族や隣の部屋への音漏れが気になって音量を下げてしまう。サブウーファーは切ったままになっている。
            </p>
          </div>
          <div className="card">
            <h3>練習や配信を、家でできない</h3>
            <p>
              歌や楽器の練習、ゲームの通話や配信。音を出す趣味ほど、家の中では遠慮が先に立ってしまう。
            </p>
          </div>
          <div className="card">
            <h3>外に出るしかなかった</h3>
            <p>
              大きな音で楽しみたいときは、カラオケやスタジオ、ホールに行くしかない。自宅で、好きなときに、思い切りできる場所がない。
            </p>
          </div>
        </div>
        <p>
          音の問題は、そのまま生活の質の問題です。我慢をやめて、家で思い切り熱中できる時間を取り戻すこと。それが、TERASKAの最初のプロダクトが解決したいことです。
        </p>
      </section>

      <section className="block">
        <h2>サイズと価格の目安</h2>
        <p>
          大きさは、450mm幅のモジュールの組み合わせで選べます。価格の目安を公開しているのは2畳タイプのみで、他の大きさは大きさに応じて見積もりします。
        </p>
        <div className="option-grid">
          <div className="option-card">
            <p className="opt-name">1畳タイプ</p>
            <p className="opt-sub">2 × 4 モジュール</p>
            <p className="opt-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>一人で集中するスペースに。</p>
          </div>
          <div className="option-card">
            <p className="opt-name">1.5畳タイプ</p>
            <p className="opt-sub">3 × 4 モジュール</p>
            <p className="opt-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>小さな机を置ける広さに。</p>
          </div>
          <div className="option-card recommended">
            <p className="opt-name">2畳タイプ</p>
            <p className="opt-sub">4 × 4 モジュール</p>
            <p className="opt-price">
              199,000円〜<small>（目安）</small>
            </p>
            <p>映画・音楽のための、最初の製品サイズ。</p>
          </div>
        </div>
        <div className="price-box">
          <p className="price-label">2畳ブース</p>
          <p className="price">
            199,000円〜<small>（目安）</small>
          </p>
          <p>
            価格は目安です。大きさや素材、仕様の選び方によって変わります。まずは置きたい場所と使い方をお聞かせください。
          </p>
          <p>
            <Link href="/booth" className="more">
              ［製品の詳細と、よくある質問へ →］
            </Link>
          </p>
          <p>
            <Link href="/contact" className="cta">
              購入・見積もりの相談をする
            </Link>
          </p>
        </div>
      </section>

      <section className="block">
        <h2>TERASKAの理念</h2>
        <p>
          「理解と創意」把握する楽しさ。工夫できる自由。理論派の時短術
        </p>
        <p>
          シンプルな仕組み、必要最小限の構成、組み替えの自由度。使う人が仕組みを理解し、手を加え、愛着を深められるものづくりを大切にします。
        </p>
        <p>
          <Link href="/philosophy" className="more">
            ［理念と、その原点へ →］
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>製品とシステム</h2>
        <div className="card-grid">
          <div className="card">
            <h3>防音ブース</h3>
            <p>
              重低音の映画・音楽を楽しむために作る、組み立て式の防音ブース。1〜2畳規模で、搬入と組み立てがしやすく、壁を一枚ずつ交換しながら使い手が育てられる空間を目指しています。現在試作中です。
            </p>
            <p>
              <Link href="/booth" className="more">
                ［製品を見る →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>TERASKA ALUMINUM／アルミフレームシステム</h3>
            <p>例：書斎ブース、デスク、棚</p>
            <p>特徴：身近な空間を、自分仕様に組み立てる</p>
            <p>
              <Link href="/system" className="more">
                ［このシステムでできることを見る →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>
              TERASKA STEEL／スチールフレームシステム{" "}
              <span className="badge">開発中</span>
            </h3>
            <p>例：作業台、収納ラック、屋外向け構想</p>
            <p>特徴：用途に合わせて、しっかりした骨格をつくる</p>
            <p>
              <Link href="/system" className="more">
                ［詳しく見る →］
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>活用のイメージ</h2>
        <div className="card-grid">
          <div className="card">
            <h3>防音ブース</h3>
            <p>
              音響設計に基づいたTERASKAの防音ブース。不要な装飾を削ぎ落とし、機能美を追求したプロフェッショナルな空間を目指します。
            </p>
          </div>
          <div className="card">
            <h3>書斎・ワークスペース</h3>
            <p>
              TERASKA
              ALUMINUMシリーズを使用した、書斎・ワークスペースの構築例。集中力を高めるソリッドな質感が特徴です。
            </p>
          </div>
          <div className="card">
            <h3>組み立てて、広げる</h3>
            <p>
              TERASKA
              組立システムは、素材を選び、組み合わせ、広げていく仕組みです。軽トラキャンパーのような「荷台から広がる、自分の空間」も構想しています（構想イメージ）。
            </p>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>体験のご案内</h2>
        <div className="news-item">
          <time dateTime="2026-12-24">2026年12月24日（木）・25日（金）</time>
          <h3>福井駅前ハピリンで試作展示を予定しています</h3>
          <p>
            防音ブースの試作に入って、重低音の映画を実際に体験できる展示を予定しています。会場は現在申込手続き中です。詳細は決まり次第お知らせします。
          </p>
          <p>
            <Link href="/booth" className="more">
              ［体験のご案内・製品について →］
            </Link>{" "}
            <Link href="/news" className="more">
              ［お知らせ一覧 →］
            </Link>
          </p>
          <p>
            展示・体験のこと、購入のご相談は、問い合わせページからどうぞ。
          </p>
          <p>
            <Link href="/contact" className="cta">
              問い合わせページへ
            </Link>
          </p>
        </div>
      </section>

      <section className="block">
        <h2>お問い合わせ</h2>
        <p>
          防音ブースの購入・見積もりの相談、置きたい場所や大きさの相談、展示・体験のことなど、お気軽にお問い合わせください。「自分の部屋に置けるだろうか」という段階のご相談も歓迎です。
        </p>
        <p>
          <Link href="/contact" className="cta">
            問い合わせページへ
          </Link>
        </p>
      </section>
    </div>
  );
}

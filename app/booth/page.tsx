import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "製品：防音ブース",
  description:
    "音を出すことを我慢しなくてよくするために作る、組み立て式のTERASKA防音ブース（試作中）。サイズの選び方、標準構成、素材と構造のこだわり、仕様、価格の目安、よくある質問、体験のご案内。",
};

function SizeDiagram() {
  const panels = [
    { x: 40, cols: 2, name: "1畳タイプ", sub: "2 × 4 モジュール" },
    { x: 330, cols: 3, name: "1.5畳タイプ", sub: "3 × 4 モジュール" },
    { x: 650, cols: 4, name: "2畳タイプ", sub: "4 × 4 モジュール" },
  ];
  const m = 55;
  const y = 15;
  const rows = 4;
  return (
    <svg viewBox="0 0 920 300" role="img" aria-label="モジュールの組み合わせによる大きさの例">
      {panels.map((p) => {
        const w = p.cols * m;
        const h = rows * m;
        const cx = p.x + w / 2;
        return (
          <g key={p.name}>
            <rect x={p.x} y={y} width={w} height={h} fill="#e7f0e9" stroke="#14532d" strokeWidth="2" />
            {Array.from({ length: p.cols - 1 }, (_, i) => (
              <line key={`v${i}`} x1={p.x + (i + 1) * m} y1={y} x2={p.x + (i + 1) * m} y2={y + h} stroke="#b9cbbd" strokeWidth="1" />
            ))}
            {Array.from({ length: rows - 1 }, (_, i) => (
              <line key={`h${i}`} x1={p.x} y1={y + (i + 1) * m} x2={p.x + w} y2={y + (i + 1) * m} stroke="#b9cbbd" strokeWidth="1" />
            ))}
            <text x={cx} y={y + h + 30} textAnchor="middle" fontSize="17" fontWeight="700" fill="#1c2321">
              {p.name}
            </text>
            <text x={cx} y={y + h + 54} textAnchor="middle" fontSize="13" fill="#5c6663">
              {p.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function WallFloorDiagram() {
  return (
    <svg viewBox="0 0 920 250" role="img" aria-label="壁と床の断面構成">
      <text x="40" y="24" fontSize="15" fontWeight="700" fill="#1c2321">壁の断面（外側 → 内側）</text>
      <rect x="40" y="50" width="55" height="130" fill="#e7dcc3" stroke="#b8a888" />
      <rect x="95" y="50" width="60" height="130" fill="#9aa7b1" stroke="#6e7c88" />
      <rect x="155" y="50" width="60" height="130" fill="#3c4441" stroke="#2a302d" />
      <text x="67" y="202" textAnchor="middle" fontSize="12" fill="#1c2321">石膏ボード</text>
      <text x="67" y="220" textAnchor="middle" fontSize="11" fill="#5c6663">（質量パネル）</text>
      <text x="125" y="202" textAnchor="middle" fontSize="12" fill="#1c2321">アルミ</text>
      <text x="125" y="220" textAnchor="middle" fontSize="12" fill="#1c2321">フレーム</text>
      <text x="185" y="202" textAnchor="middle" fontSize="12" fill="#1c2321">吸音材・</text>
      <text x="185" y="220" textAnchor="middle" fontSize="12" fill="#1c2321">黒塗装面</text>

      <text x="500" y="24" fontSize="15" fontWeight="700" fill="#1c2321">床の断面（上 → 下）</text>
      <rect x="500" y="50" width="240" height="16" fill="#7a8b84" stroke="#5c6b64" />
      <rect x="500" y="66" width="240" height="20" fill="#d9b98a" stroke="#b3925e" />
      <rect x="500" y="86" width="240" height="40" fill="#9aa7b1" stroke="#6e7c88" />
      <rect x="500" y="126" width="240" height="12" fill="#14532d" stroke="#0d3a1f" />
      <rect x="500" y="138" width="240" height="30" fill="#565e5a" stroke="#3f4642" />
      <text x="752" y="62" fontSize="12" fill="#1c2321">カーペットタイル</text>
      <text x="752" y="80" fontSize="12" fill="#1c2321">合板（12mm）</text>
      <text x="752" y="110" fontSize="12" fill="#1c2321">アルミフレーム</text>
      <text x="752" y="136" fontSize="12" fill="#1c2321">防振シート</text>
      <text x="752" y="157" fontSize="12" fill="#1c2321">建物の床</text>
    </svg>
  );
}

function JointSectionDiagram() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="ジョイント材がパネルを押さえる仕組みの断面イメージ">
      <text x="20" y="28" fontSize="12" fill="#5c6663">外側（ボードを押さえる側）</text>
      {/* アルミフレーム */}
      <rect x="90" y="90" width="90" height="180" fill="#9aa7b1" stroke="#6e7c88" />
      {/* 石膏ボード */}
      <rect x="180" y="120" width="380" height="37" fill="#e7dcc3" stroke="#b8a888" />
      {/* ジョイント材 */}
      <polygon
        points="70,64 332,64 332,110 228,110 228,118 182,118 182,92 70,92"
        fill="#5b6b78"
        stroke="#43525e"
      />
      {/* ゴム */}
      <rect x="228" y="110" width="104" height="10" fill="#2f3532" />
      {/* ボルト */}
      <line x1="125" y1="44" x2="125" y2="150" stroke="#43525e" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="113" y="34" width="24" height="12" fill="#43525e" />
      <text x="125" y="24" textAnchor="middle" fontSize="13" fill="#1c2321">ボルト</text>
      {/* ラベルと引き出し線 */}
      <line x1="398" y1="66" x2="336" y2="78" stroke="#5c6663" />
      <text x="404" y="70" fontSize="14" fill="#1c2321">ジョイント材</text>
      <line x1="398" y1="128" x2="336" y2="116" stroke="#5c6663" />
      <text x="404" y="132" fontSize="14" fill="#1c2321">ゴム（気密）</text>
      <line x1="398" y1="188" x2="345" y2="142" stroke="#5c6663" />
      <text x="404" y="192" fontSize="14" fill="#1c2321">石膏ボード</text>
      <line x1="398" y1="244" x2="184" y2="238" stroke="#5c6663" />
      <text x="404" y="248" fontSize="14" fill="#1c2321">アルミフレーム</text>
      <text x="20" y="292" fontSize="12" fill="#5c6663">内側（室内側）にはフレームの骨格が見えます</text>
    </svg>
  );
}

export default function BoothPage() {
  return (
    <div className="container">
      <h1 className="page-title">製品：防音ブース</h1>
      <p className="page-lead">
        音を出すことを我慢しなくてよくするために作る、組み立て式の防音ブースです。アルミフレームとパネルで組み立てる1〜2畳規模の空間で、石膏ボードを切って欲しい大きさに組むことができます。現在試作中です。
      </p>

      <div className="price-box">
        <p className="price-label">
          TERASKA 防音ブース <span className="badge">試作中</span>
        </p>
        <p className="price">
          199,000円〜<small>（2畳タイプの目安）</small>
        </p>
        <p>
          組み立て式／サイズが選べる／分解して引っ越し先でも使える。大きさや仕様によって価格は変わります。まずは置きたい場所と使い方をお聞かせください。
        </p>
        <p>
          <Link href="/contact" className="cta">
            購入・見積もりの相談をする
          </Link>
        </p>
      </div>

      <section className="block">
        <h2>重低音を、諦めない</h2>
        <p>
          映画の爆発音も、音楽のベースも、作品の迫力は重低音が担っています。でも家では、周囲への遠慮から音量を絞り、サブウーファーを切ってしまうことが少なくありません。重低音は壁を抜けて伝わりやすく、床や壁を震わせる振動にもなるため、「うるさい」と感じさせやすい音でもあります。
        </p>
        <p>
          TERASKAの防音ブースは、この重低音と正面から向き合うために作っています。狙いは、数値の大きさを競うことではなく、「家で、周囲を気にせず、作品をそのままの迫力で楽しめる」こと。そのために、軽い素材で囲うだけの作りではなく、質量のあるパネルとしっかりしたフレームで空間を作る道を選びました。
        </p>
        <h3>こんな我慢を、していませんか</h3>
        <ul>
          <li>夜になると、家族や隣の部屋への音漏れが気になって音量を下げてしまう</li>
          <li>歌や楽器の練習を、家では思い切りできない</li>
          <li>ゲームの通話や配信で、声の大きさを無意識に抑えている</li>
          <li>大きな音で楽しみたいときは、カラオケやスタジオ、ホールに行くしかなかった</li>
        </ul>
        <p>
          音の問題は、そのまま生活の質の問題です。TERASKAのブースは、こうした我慢をなくし、家で好きなことに熱中できる時間を取り戻すために作っています。重低音はその中でもいちばん遠慮されやすく、いちばん漏れやすい音だからこそ、設計の出発点に置いています。
        </p>
      </section>

      <section className="block">
        <h2>サイズを選ぶ</h2>
        <p>
          ブースの大きさは、450mm幅のモジュールの組み合わせで決まります。壁の石膏ボードを切って組み立てる仕組みなので、置く場所と用途に合わせて大きさを選べます。下の図は組み合わせの例です。
        </p>
        <figure className="diagram">
          <SizeDiagram />
          <figcaption>
            1マスは450mm×450mmのモジュールです。図は平面の組み合わせ例で、実際の寸法はフレームの分を含めて調整します。モジュールの組み合わせ以外の大きさも、ボードのカットで対応できる場合があります。ご相談ください。
          </figcaption>
        </figure>
        <div className="option-grid">
          <div className="option-card">
            <p className="opt-name">1畳タイプ</p>
            <p className="opt-sub">2 × 4 モジュール</p>
            <p className="opt-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>一人で集中するスペースに。ゲームや通話、楽器の練習などに。</p>
          </div>
          <div className="option-card">
            <p className="opt-name">1.5畳タイプ</p>
            <p className="opt-sub">3 × 4 モジュール</p>
            <p className="opt-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>小さな机を置いて、作業や配信もできる広さに。</p>
          </div>
          <div className="option-card recommended">
            <p className="opt-name">2畳タイプ</p>
            <p className="opt-sub">4 × 4 モジュール</p>
            <p className="opt-price">
              199,000円〜<small>（目安）</small>
            </p>
            <p>映画・音楽を体で感じるための、最初の製品サイズ。ソファや画面と組み合わせる想定の広さです。</p>
          </div>
        </div>
        <p>
          価格の目安を公開しているのは2畳タイプのみです。他の大きさは、仕様と合わせて個別に見積もりします。
        </p>
        <p>
          <Link href="/contact" className="cta">
            大きさと価格の相談をする
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>構成とオプションの考え方</h2>
        <p>
          標準構成は、重低音に向き合うために必要なものを一通りそろえた組み合わせです。そのうえで、大きさや内装、後付けの機器などは、使い方に合わせて相談しながら決められます。
        </p>
        <h3>標準構成</h3>
        <div className="table-scroll">
          <table className="spec-table">
            <tbody>
              <tr>
                <th>骨格</th>
                <td>アルミフレーム（溝にナットを入れて部材を固定する仕組み）</td>
              </tr>
              <tr>
                <th>壁</th>
                <td>石膏ボード（質量パネル）を、自作ジョイント材でフレームに固定。内側は吸音材と黒く塗装した面で仕上げ</td>
              </tr>
              <tr>
                <th>ドア</th>
                <td>入れ込み式。ラッチとクランプで本体側のフレームに引き寄せて密着させ、ゴムパーツで気密を取る</td>
              </tr>
              <tr>
                <th>換気</th>
                <td>天井の小さなボックスの内部の吸音材を通して、給気と排気を行う</td>
              </tr>
              <tr>
                <th>床</th>
                <td>建物の床に防振シートを全面に敷き、その上にフレームを置く。床パネルは合板（12mm）、仕上げはカーペットタイル</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>相談できること</h3>
        <ul>
          <li>
            <strong>大きさ</strong>：モジュールの組み合わせとボードのカットで、置く場所に合わせる
          </li>
          <li>
            <strong>内装の仕上げ方</strong>：吸音材の貼り方や内装の素材は、組み立てた実物の音の出方を見て決めていく
          </li>
          <li>
            <strong>機器の後付け</strong>：内側に見えるフレームの骨格に、キーボード台や棚、機器を追加できる
          </li>
          <li>
            <strong>壁パネルの交換・追加</strong>：壁を一枚ずつ交換して、使い方の変化に合わせて育てていける
          </li>
        </ul>
      </section>

      <section className="block">
        <h2>素材と構造のこだわり</h2>
        <p>
          防音ブースの性能は、使う素材と、その組み方で決まります。TERASKAがどんな素材を、なぜ選んでいるかを紹介します。
        </p>

        <h3>床：ブース全体を「浮かせる」</h3>
        <p>
          重低音でいちばん厄介なのは、音そのものより、スピーカーやサブウーファーの振動が床を伝わって家全体に響くことです。そこで床は、建物の床に防振シートを全面に敷き、その上にアルミフレームを置く構造にしました。ブースは建物の床に固定せず、全体が防振シートの上に「浮いた箱」になります。
        </p>
        <p>
          床パネルには合板（厚さ12mm）を使い、室内側はカーペットタイルで仕上げます。質量のある石膏ボードは壁には向きますが、床では椅子のキャスターのような一点に集中する荷重で割れる恐れがあるため、踏む面には割れにくくビスの効く合板を選びました。足元の振動対策と、毎日使う床としての丈夫さの両立を狙った構成です。
        </p>

        <h3>壁：質量パネル（石膏ボード）</h3>
        <p>
          空気を伝わる音を受け止めるには、壁そのものの質量が欠かせません。壁パネルには石膏ボードを使い、アルミフレームにしっかり固定します。ボードの継ぎ目にも必ずフレームが来る配置にし、押さえの効かない場所を作らないようにしています。「低音対策のパネルを貼りました」で終わらせず、質量のあるパネルを空間全体にきちんと置くことが、重低音に向き合う土台だと考えています。
        </p>

        <h3>壁の内側：吸音材と、黒く塗装した面</h3>
        <p>
          壁の内側には、平たい吸音材を部分的に貼り、ブースの中の響きを整えます。全面に貼り詰めるのではなく、貼っていない部分は石膏ボードを黒く塗装した面が見える仕上げです。映画や音楽に集中できる、落ち着いた暗い内装にしています。
        </p>
        <figure className="diagram">
          <WallFloorDiagram />
          <figcaption>
            壁と床の断面構成の図解です。壁は質量パネルをフレームに固定し、床は防振シートの上に全体を浮かせる構成にしています。
          </figcaption>
        </figure>

        <h3>フレームとジョイント材：パネルを面で挟んで固定する</h3>
        <p>
          骨格はアルミフレームです。パネルの固定には、フレームの外側からパネルを押さえる自作のジョイント材を使います。ジョイント材の面とフレームの面でパネルを挟み込むことで、パネル自体も構造の一部として働く設計です。布やパネルを吊る・貼るだけの簡易ブースとは、空間の作り方が根本から異なります。
        </p>
        <p>
          内側にはアルミフレームの骨格が見えるので、そこにキーボード台や棚、機器などを後付けしていけます。壁を一枚ずつ交換し、使い手が育てられる空間にするための仕組みです。
        </p>
        <figure className="diagram">
          <JointSectionDiagram />
          <figcaption>
            ジョイント材が石膏ボードをフレームに押し付ける仕組みの断面イメージです。縁を挟むだけの固定では、ジョイントの無い場所でボードがフレームから浮いて音が漏れるため、「面で押さえる」形にしています。
          </figcaption>
        </figure>
        <p>
          実際に設計したジョイント材は、2つの形を試作しています。段差で押さえるタイプと、溝で受けるタイプです。使う場所によって使い分けられるよう、どちらも実物で確かめながら詰めています。
        </p>
        <div className="render-grid">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/joint1-render.png"
              alt="ジョイント材（段差タイプ）のCADレンダー"
            />
            <figcaption>
              ジョイント材（段差タイプ）。アルミフレームにボルトで固定し、へこんだ部分で石膏ボードを押さえつけます。設計した本人のCADデータからのレンダーです。
            </figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/joint2-render.png"
              alt="ジョイント材（溝タイプ）のCADレンダー"
            />
            <figcaption>
              ジョイント材（溝タイプ）。上面の溝で石膏ボードを受ける形です。設計した本人のCADデータからのレンダーです。
            </figcaption>
          </figure>
        </div>
        <p>
          ジョイント材の押さえる力は、ボルトの締め付けから計算で確かめています。詳しくは研究ノートにまとめています。
        </p>
        <p>
          <Link href="/research/joint-press" className="more">
            ［研究ノート：押さえる力は、計算で確かめる →］
          </Link>{" "}
          <Link href="/research/wall-mass" className="more">
            ［研究ノート：重低音に効く壁は、質量と固定でできている →］
          </Link>
        </p>

        <h3>換気：天井の小さなボックスを通す</h3>
        <p>
          密閉した空間には換気が欠かせませんが、まっすぐ外に抜ける穴は、そのまま音の漏れ道になります。そこで換気は、天井に小さなボックスを置き、給気も排気も、その内部の吸音材を通して行う方式にしました。空気はボックスの中を回って出入りし、音はその途中で吸音材に吸われるため、換気口から音が漏れにくい構造です。「換気のために防音を諦める」のではなく、換気の仕組み自体を防音の一部として設計しています。
        </p>
        <p>
          床の防振、壁の質量、換気、ジョイントの押さえ方など、ここで紹介した考え方の根拠は、開発の過程を記録した研究ノートで公開しています。
        </p>
        <p>
          <Link href="/research" className="more">
            ［研究ノートを読む →］
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>特徴</h2>
        <ul>
          <li>
            <strong>質量パネルをしっかり置く</strong>
            ：重低音に向き合うには、壁そのものの質量が欠かせません。低音対策のパネルだけでなく、質量のあるパネルをフレームに固定して置く空間にしていきます
          </li>
          <li>
            <strong>床から振動を伝えない</strong>
            ：防振シートの上にブース全体を浮かせる構造で、サブウーファーの振動が建物の床へ伝わるのを抑えます
          </li>
          <li>
            <strong>組み立て・搬入がしやすい</strong>
            ：フレームとパネルに分かれるので、部屋への搬入や組み立てがしやすい設計です
          </li>
          <li>
            <strong>欲しい大きさに組める</strong>
            ：壁の石膏ボードを切って、置く場所と用途に合わせた大きさに組むことができます。決まったサイズの完成品に部屋を合わせるのではなく、部屋と使い方に合わせて空間を作る考え方です
          </li>
          <li>
            <strong>分解して、引っ越し先でも使える</strong>
            ：組み立て式なので分解でき、引っ越しの際は移設先で組み直せます。暮らしの変化に合わせて使い続けられることも、組み立て式を選んだ理由です
          </li>
          <li>
            <strong>1〜2畳の広さ</strong>
            ：夜のゲームや通話、映画・音楽鑑賞など、家で周囲への音を気にして控えている楽しみを取り戻すための空間です
          </li>
          <li>
            <strong>壁を替えて育てられる</strong>
            ：壁を一枚ずつ交換し、机や機器を追加しながら、使い手が育てられる空間を目指しています
          </li>
        </ul>
        <p>
          映画・音楽が中心の設計ですが、用途はそれだけに限りません。ゲームや通話、歌、楽器の練習など、音を出す楽しみ全般に使える空間を目指しています。
        </p>
      </section>

      <section className="block">
        <h2>他の防音ブースとの違い</h2>
        <p>
          防音ブースの作り方は、大きく3つに分かれます。性能の数値比べではなく、構造の違いで比べた表です。
        </p>
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th>比べる点</th>
                <th>TERASKA</th>
                <th>大手ユニット式</th>
                <th>簡易ブース</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>作り方</th>
                <td className="hl">アルミフレームの骨格に、質量パネルを面で押さえて固定するフレーム構造</td>
                <td>規格化されたパネルを組み合わせるパネル構造</td>
                <td>布や軽いパネルを吊る・組み立てる</td>
              </tr>
              <tr>
                <th>サイズ</th>
                <td className="hl">ボードを切って、欲しい大きさに組める</td>
                <td>決まったサイズ（畳数）から選ぶ</td>
                <td>決まったサイズのみ</td>
              </tr>
              <tr>
                <th>分解・移設</th>
                <td className="hl">分解して組み直せる。壁を替えて広げることもできる</td>
                <td>大きく重く、移設しにくい</td>
                <td>分解すると壊れやすいものが多い</td>
              </tr>
              <tr>
                <th>価格帯の目安</th>
                <td className="hl">2畳 199,000円〜</td>
                <td>本体だけで70万円台から（大手メーカーの公表価格）</td>
                <td>十数万円〜</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="block">
        <h2>仕様</h2>
        <div className="table-scroll">
          <table className="spec-table">
            <tbody>
              <tr>
                <th>製品名</th>
                <td>TERASKA 防音ブース（試作中）</td>
              </tr>
              <tr>
                <th>構造</th>
                <td>アルミフレーム＋パネルの組み立て式（フレーム構造）</td>
              </tr>
              <tr>
                <th>モジュール</th>
                <td>450mm幅を基準に組み立てる</td>
              </tr>
              <tr>
                <th>サイズ</th>
                <td>1〜2畳規模。石膏ボードを切って大きさに組める</td>
              </tr>
              <tr>
                <th>壁</th>
                <td>石膏ボード（質量パネル）。内側は吸音材と黒く塗装した面</td>
              </tr>
              <tr>
                <th>床</th>
                <td>防振シートの上にフレームを置く「浮いた箱」構造。床パネルは合板（12mm）、仕上げはカーペットタイル</td>
              </tr>
              <tr>
                <th>ドア</th>
                <td>入れ込み式。ラッチとクランプで本体側のフレームに引き寄せ、ゴムパーツで気密を取る</td>
              </tr>
              <tr>
                <th>換気</th>
                <td>天井ボックス方式（内部の吸音材を通して給気・排気）</td>
              </tr>
              <tr>
                <th>ジョイント材</th>
                <td>自作の押さえ部材で、パネルを面で挟んで固定する。1台あたり約30個使用</td>
              </tr>
              <tr>
                <th>価格の目安</th>
                <td>2畳タイプ 199,000円〜。他の大きさは大きさに応じて見積もり</td>
              </tr>
              <tr>
                <th>状態</th>
                <td>試作中。2026年12月24日（木）・25日（金）に福井駅前ハピリンで展示予定（会場は申込手続き中）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="note">
          重量などの詳細な数値スペックは現在準備中です。決まり次第、ここに掲載します。防音性能についても、実測の裏付けが揃うまでは数値での公表はしていません。
        </div>
      </section>

      <section className="block">
        <h2>価格の目安</h2>
        <div className="price-box">
          <p className="price-label">2畳ブース</p>
          <p className="price">
            199,000円〜<small>（目安）</small>
          </p>
          <p>
            価格は目安です。素材や仕様の選び方によって変わります。他の大きさは、大きさに応じて見積もりします。購入のご相談・お見積もりは、問い合わせページから受け付けています。
          </p>
          <p>
            <Link href="/contact" className="cta">
              購入・見積もりの相談をする
            </Link>
          </p>
        </div>
      </section>

      <section className="block">
        <h2>よくある質問</h2>
        <dl>
          <div className="faq-item">
            <dt>組み立ては難しいですか？</dt>
            <dd>
              アルミフレームにパネルを固定していく組み立て式で、仕組み自体はシンプルに設計しています。組み立てで分からない点があれば、問い合わせページからご相談ください。
            </dd>
          </div>
          <div className="faq-item">
            <dt>サイズはどこまで選べますか？</dt>
            <dd>
              1〜2畳規模が基本です。450mm幅のモジュールの組み合わせを基準に、壁の石膏ボードを切って大きさを決める仕組みなので、置く場所と用途に合わせた大きさに組むことができます。具体的な寸法は、置きたい場所の広さに合わせてご相談ください。
            </dd>
          </div>
          <div className="faq-item">
            <dt>賃貸の部屋でも置けますか？</dt>
            <dd>
              ブースは建物の床に固定せず、防振シートの上に置く構造です。床への穴あけや固定工事は要りません。ただし、設置できるかどうかはお住まいの物件の規約もあわせてご確認ください。
            </dd>
          </div>
          <div className="faq-item">
            <dt>分解して引っ越しできますか？</dt>
            <dd>
              できます。フレームとパネルに分解して運び、引っ越し先で組み直せる設計です。壁パネルを替えれば、移設先の部屋に合わせた大きさに組み直すこともできます。
            </dd>
          </div>
          <div className="faq-item">
            <dt>換気はどうなっていますか？</dt>
            <dd>
              天井に置いた小さなボックスの内部の吸音材を通して、給気と排気を行います。まっすぐ外に抜ける穴を作らないので、換気口が音の漏れ道になりにくい構造です。
            </dd>
          </div>
          <div className="faq-item">
            <dt>音はどれくらい防げますか？</dt>
            <dd>
              性能は現在、試作で検証を進めている段階です。実測の裏付けが揃うまでは、数値での公表はしていません。展示では、ブースの中の体験と、ドアの開閉による外への聞こえ方の違いを、実際に確かめていただけます。
            </dd>
          </div>
        </dl>
        <p>
          ここにないご質問は、問い合わせページからどうぞ。
        </p>
        <p>
          <Link href="/contact" className="cta">
            質問・相談をする
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>体験のご案内</h2>
        <p>
          試作ブースは、2026年12月24日（木）・25日（金）に、福井駅前のハピリンで展示する予定です。重低音の映画のシーンを実際にブースの中で体験できるほか、ドアを開けたときと閉めたときで、外への聞こえ方がどう変わるかも確かめられる展示にする予定です。
        </p>
        <p>
          ※ 会場は現在、申込手続き中です。確定しましたら、お知らせページでご案内します。
        </p>
        <p>
          展示・体験のこと、購入のご相談は、問い合わせページからどうぞ。
        </p>
        <p>
          <Link href="/contact" className="cta">
            問い合わせページへ
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>お問い合わせ</h2>
        <p>
          購入・見積もりの相談、置きたい場所や大きさの相談、展示・体験のことなど、お気軽にお問い合わせください。「自分の部屋に置けるだろうか」という段階のご相談も歓迎です。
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

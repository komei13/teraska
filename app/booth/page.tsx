import type { Metadata } from "next";
import Link from "next/link";
import BoothConfigurator from "../components/BoothConfigurator";

export const metadata: Metadata = {
  title: "製品：防音ブース",
  description:
    "新登場、重低音特化の組み立て式防音ブース（試作中）。2畳モデルは199,000円〜。寸法とオプションを選んで、その場で構成と試算が見られるコンフィギュレーター（試作）を公開しています。",
};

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
    <div className="container container-wide">
      <div className="booth-hero">
        <p className="booth-hero-eyebrow">
          新登場 <span className="pop-badge light">試作中</span>
        </p>
        <h1>重低音特化の防音ブース</h1>
        <p className="booth-hero-lead">
          サブウーファーを切らなくていい、組み立て式の防音ブース。
          石膏ボードはTERASKAでカットして発送するので、届いたら組むだけ。
          欲しい大きさに組めて、分解して引っ越し先でも使えます。
        </p>
        <p className="booth-hero-price">
          2畳モデル <strong>199,000円〜</strong>
          <small>（目安）</small>
        </p>
        <p className="booth-hero-actions">
          <a href="#configurator" className="cta cta-pop">
            コンフィギュレーターで試す
          </a>{" "}
          <Link href="/contact" className="cta cta-ghost">
            購入・見積もりの相談
          </Link>
        </p>
      </div>

      <section className="block" id="configurator">
        <h2>防音ブース・コンフィギュレーター（試作）</h2>
        <p>
          モデルと寸法、オプションを選ぶと、平面図・立面図のイメージと、必要な要素（ジョイント個数、ドア、フレーム総長、石膏ボードの枚数）、概算価格がその場で出ます。まずは定番の2畳モデルから触ってみてください。
        </p>
        <BoothConfigurator />
      </section>

      <section className="block">
        <h2>モデルと製品ライン</h2>
        <div className="option-grid">
          <div className="option-card recommended">
            <p className="opt-name">
              2畳モデル <span className="pop-badge">おすすめ</span>
            </p>
            <p className="opt-sub">4 × 4 モジュール（1800 × 1800mm）</p>
            <p className="opt-price">
              199,000円〜<small>（目安）</small>
            </p>
            <p>
              定番の本命モデル。「これを買うだけでいい」防音室です。映画・音楽を体で感じるための広さで、ソファや画面と組み合わせる想定です。
            </p>
          </div>
          <div className="option-card">
            <p className="opt-name">1畳モデル</p>
            <p className="opt-sub">2 × 4 モジュール（900 × 1800mm）</p>
            <p className="opt-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>一人で集中するスペースに。ゲームや通話、楽器の練習などに。</p>
          </div>
          <div className="option-card">
            <p className="opt-name">カスタム寸法</p>
            <p className="opt-sub">幅・奥行・高さをmmで指定</p>
            <p className="opt-price">
              見積もり<small>（試算が出ます）</small>
            </p>
            <p>
              置く場所に合わせて、寸法を指定できます。上のコンフィギュレーターで、構成と試算を確認できます。
            </p>
          </div>
          <div className="option-card" id="box">
            <p className="opt-name">
              防音ボックス <span className="badge">開発中</span>
            </p>
            <p className="opt-sub">うるさいものに被せる、小型の防音カバー</p>
            <p className="opt-price">
              準備中<small>（詳細はお問い合わせ）</small>
            </p>
            <p>
              大きなブースではなく、うるさい機器や装置にポンっと被せる小型の防音カバーです。音の出るものだけを覆って、まわりへの音漏れを抑えます。仕様は順次公開します。
            </p>
          </div>
        </div>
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
      </section>

      <section className="block">
        <h2>素材と構造のこだわり</h2>

        <h3>壁：質量パネル（石膏ボード）を、面で押さえる</h3>
        <p>
          空気を伝わる音を受け止めるには、壁そのものの質量が欠かせません。壁パネルには石膏ボードを使い、ボードの継ぎ目にも必ずフレームが来る配置で、自作のジョイント材がフレームの外側からパネルを面で押さえます。縁を挟むだけの固定では、ジョイントの無い場所でボードが浮いて音が漏れるため、この形にしています。
        </p>
        <figure className="diagram">
          <JointSectionDiagram />
          <figcaption>
            ジョイント材が石膏ボードをフレームに押し付ける仕組みの断面イメージです。内側にはフレームの骨格が見え、キーボード台や棚、機器を後付けできます。
          </figcaption>
        </figure>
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
          ジョイント材は段差タイプと溝タイプの2種を試作中です。押さえる力はボルトの締め付けから計算で確かめています。
        </p>
        <p>
          <Link href="/research/joint-press" className="more">
            ［研究ノート：押さえる力は、計算で確かめる →］
          </Link>{" "}
          <Link href="/research/wall-mass" className="more">
            ［研究ノート：重低音に効く壁は、質量と固定でできている →］
          </Link>
        </p>

        <h3>床：ブース全体を「浮かせる」</h3>
        <p>
          重低音で厄介なのは、音そのものより振動が床を伝わって家全体に響くことです。床は、建物の床に防振シートを全面に敷き、その上にフレームを固定せず置く「浮いた箱」構造。床パネルは合板（12mm）で、キャスターの点荷重で割れる恐れのある石膏ボードは床には使いません。仕上げはカーペットタイルです。
        </p>
        <h3>換気：天井の小さなボックスを通す</h3>
        <p>
          まっすぐ外に抜ける穴は、そのまま音の漏れ道になります。換気は天井の小さなボックスの内部の吸音材を通して給気・排気する方式で、換気口から音が漏れにくい構造にしています。
        </p>
        <figure className="diagram">
          <WallFloorDiagram />
          <figcaption>
            壁と床の断面構成の図解です。壁は質量パネルをフレームに固定し、床は防振シートの上に全体を浮かせる構成にしています。
          </figcaption>
        </figure>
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
            ：低音対策のパネルだけでなく、質量のある石膏ボードをフレームに固定して置く空間にしていきます
          </li>
          <li>
            <strong>床から振動を伝えない</strong>
            ：防振シートの上にブース全体を浮かせる構造で、サブウーファーの振動が建物の床へ伝わるのを抑えます
          </li>
          <li>
            <strong>ボードはカット済みで届く</strong>
            ：石膏ボードはTERASKAでカットして発送します。粉の出る切断作業を自宅でしなくて済みます
          </li>
          <li>
            <strong>欲しい大きさに組める</strong>
            ：決まったサイズの完成品に部屋を合わせるのではなく、部屋と使い方に合わせて空間を作る考え方です
          </li>
          <li>
            <strong>分解して、引っ越し先でも使える</strong>
            ：フレームとパネルに分解して運び、移設先で組み直せます。壁を一枚ずつ交換して育てることもできます
          </li>
        </ul>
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
                <th>製品ライン</th>
                <td>防音ブース（1畳モデル／2畳モデル／カスタム寸法）、防音ボックス（開発中）</td>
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
                <th>壁</th>
                <td>石膏ボード（質量パネル）。サブロク板（910×1820mm）をTERASKAでカットして発送。内側は吸音材と黒く塗装した面</td>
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
                <td>自作の押さえ部材で、パネルを面で挟んで固定する。2畳モデルで約30個使用</td>
              </tr>
              <tr>
                <th>価格の目安</th>
                <td>2畳モデル 199,000円〜。他の大きさは大きさに応じて見積もり</td>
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
        <h2>よくある質問</h2>
        <dl>
          <div className="faq-item">
            <dt>組み立ては難しいですか？</dt>
            <dd>
              アルミフレームにパネルを固定していく組み立て式で、仕組み自体はシンプルに設計しています。石膏ボードはカット済みで届くので、切断作業も要りません。組み立てで分からない点があれば、問い合わせページからご相談ください。
            </dd>
          </div>
          <div className="faq-item">
            <dt>サイズはどこまで選べますか？</dt>
            <dd>
              1〜2畳規模が基本です。450mm幅のモジュールの組み合わせを基準に、壁の石膏ボードを切って大きさを決める仕組みなので、置く場所と用途に合わせた大きさに組むことができます。上のコンフィギュレーターで寸法を指定して、構成と試算を確認できます。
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

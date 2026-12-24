import Link from "next/link";
import HeroSlider from "./components/HeroSlider";
import AddToEstimateButton from "./components/AddToEstimateButton";
import BuyButton from "./components/BuyButton";
import type { EstimateItemInput } from "./components/estimate";

const EST_2JO: EstimateItemInput = {
  name: "TERASKA BASE 2",
  size: "1800 × 1800 × 高さ1800mm",
  options: [],
  summary: [
    "壁パネル8枚＋天井パネル2枚",
    "ジョイント材 約30個",
    "石膏ボードはTERASKAでカットして発送",
  ],
  priceNote: "299,000円（税込）",
};

const EST_1JO: EstimateItemInput = {
  name: "TERASKA BASE 1",
  size: "900 × 1800 × 高さ1800mm",
  options: [],
  summary: ["壁パネル6枚＋天井パネル1枚", "石膏ボードはTERASKAでカットして発送"],
  priceNote: "見積もり",
};

const EST_BOX: EstimateItemInput = {
  name: "MUTE（防音ボックス）",
  size: "60 × 60 × 60cm（標準サイズ）",
  options: [],
  summary: ["被せるカバー型（ドアなし・底面オープン）"],
  priceNote: "見積もり",
};

export default function Home() {
  return (
    <div className="container container-wide home">
      <HeroSlider />

      <p className="brand-strip">
        <strong>AIと一緒に、未来を照らす。</strong>
        TERASKAは、AIと協力してものづくりをする会社です。
        <Link href="/about" className="more">
          ［TERASKAについて →］
        </Link>
      </p>

      <section className="block sec sec-green">
        <h2>製品ラインアップ</h2>
        <p>
          TERASKAアルミフレームシステムの製品です。標準モデルをそのまま買うのが基本で、迷ったらTERASKA BASE 2。置く場所や使い方に合わせて変えたい方は、カスタムも選べます。
        </p>
        <div className="card product-card featured">
          <figure className="product-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/booth-2jo.webp"
              alt="TERASKA BASE 2の製品イメージ"
            />
            <figcaption>
              ※画像は完成イメージです
            </figcaption>
          </figure>
          <div className="product-body">
            <h3>
              TERASKA BASE 2 <span className="pop-badge">おすすめ</span>{" "}
              <span className="badge">試作中</span>
            </h3>
            <p>
              定番の本命モデル（2畳）。<strong>これを買うだけで、最初から完璧に使える</strong>重低音特化の防音室です。フレーム・パネル・ジョイントなど必要なものが揃ったセットで、石膏ボードはカット済みで届くので、届いたら組むだけ。迷ったら、まずこれです。
            </p>
            <p className="product-price">
              299,000円<small>（税込）</small>
            </p>
            <p>
              <BuyButton>カートに追加して購入する</BuyButton>{" "}
              <AddToEstimateButton item={EST_2JO} />{" "}
              <Link href="/booth" className="more">
                ［詳しく見る →］
              </Link>
            </p>
          </div>
        </div>
        <div className="card-grid">
          <div className="card product-card">
            <figure className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/booth-1jo.webp"
                alt="TERASKA BASE 1の製品イメージ"
              />
              <figcaption>
                ※画像は完成イメージです
              </figcaption>
            </figure>
            <h3>
              TERASKA BASE 1 <span className="badge">試作中</span>
            </h3>
            <p>
              一人で集中するスペースに。ゲームや通話、楽器の練習など、省スペースで置けるモデルです。
            </p>
            <p className="product-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>
              <AddToEstimateButton item={EST_1JO} />{" "}
              <Link href="/booth" className="more">
                ［製品ページで詳しく見る →］
              </Link>
            </p>
          </div>
          <div className="card product-card">
            <figure className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sound-box.webp"
                alt="防音ボックスの製品イメージ"
              />
              <figcaption>
                ※画像は完成イメージです
              </figcaption>
            </figure>
            <h3>
              防音ボックス <span className="badge">開発中</span>
            </h3>
            <p>
              うるさいものにポンっと被せる、小型の防音カバー。標準は450×450×450mm、ハイタイプは450×450×900mm。音の出る機器や装置だけを覆って、まわりへの音漏れを抑えます。
            </p>
            <p className="product-price">
              見積もり<small>（詳細はお問い合わせ）</small>
            </p>
            <p>
              <AddToEstimateButton item={EST_BOX} />{" "}
              <Link href="/booth#box" className="more">
                ［製品ページで詳しく見る →］
              </Link>
            </p>
          </div>
        </div>

        <div className="card custom-banner">
          <figure className="product-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/booth-custom.webp"
              alt="カスタム防音室の室内イメージ"
            />
            <figcaption>
              ※画像は完成イメージです
            </figcaption>
          </figure>
          <div className="product-body">
            <h3>
              もっと自分仕様にしたい人へ：カスタム防音室／カスタム防音ボックス{" "}
              <span className="pop-badge">900mm単位で選べる</span>
            </h3>
            <p>
              標準モデルのままでは置く場所に合わない、という方のためのカスタムです。幅・奥行を大判パネル1枚（900mm）単位で選び、換気扇・照明・長板・机などのオプションを足せます。被せるカバー型の防音ボックスも、大きさを選んで作れます。商品ページで、図と構成をその場で確認できます。
            </p>
            <p>
              <Link href="/booth#configurator" className="cta">
                自分でサイズを決めてみる
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="block sec sec-orange">
        <h2>TERASKAの防音ブースのある暮らし</h2>
        <p>
          主役は、ブースの中で起きる体験です。サブウーファーを切らなくていい映画、音量を気にしない夜のゲーム、家の中に生まれる「思い切り音を出せる場所」。周囲を気にせず熱中できる時間が、暮らしの中に戻ってきます。
        </p>
        <figure className="video-figure">
          <video
            className="video-real"
            src="/images/booth-life.mp4"
            poster="/images/booth-2jo.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="防音ブースの中の体験イメージ動画"
          />
          <figcaption>
            ※動画は完成イメージです
          </figcaption>
        </figure>
        <div className="card-grid scene-grid">
          <div className="card">
            <svg viewBox="0 0 48 48" role="img" aria-label="スピーカーのアイコン" className="scene-icon">
              <path d="M8 19v10h7l9 8V11l-9 8H8z" />
              <path d="M29 17c3 3 3 11 0 14M33.5 13.5c5 5.5 5 15.5 0 21" />
            </svg>
            <h3>重低音の映画</h3>
            <p>
              いちばん遠慮してしまう重低音を、体で感じるために。音量を下げず、作品の迫力そのままで観られます。
            </p>
          </div>
          <div className="card">
            <svg viewBox="0 0 48 48" role="img" aria-label="音符のアイコン" className="scene-icon">
              <path d="M19 33V13l16-3v19" />
              <circle cx="14" cy="33" r="5" />
              <circle cx="30" cy="29" r="5" />
            </svg>
            <h3>音楽を、思い切り</h3>
            <p>
              ライブのような音量と低音のうねりを、家の中で。夜でも、好きなときに好きなだけ。
            </p>
          </div>
          <div className="card">
            <svg viewBox="0 0 48 48" role="img" aria-label="ゲームコントローラーのアイコン" className="scene-icon">
              <rect x="6" y="16" width="36" height="18" rx="9" />
              <path d="M15 22v6M12 25h6" />
              <circle cx="31" cy="23" r="1.6" />
              <circle cx="35.5" cy="28" r="1.6" />
            </svg>
            <h3>夜のゲーム・配信</h3>
            <p>
              通話の声も、ゲームの音も、遠慮なしで。歌や楽器の練習にも使える、自分だけの空間です。
            </p>
          </div>
          <div className="card">
            <svg viewBox="0 0 48 48" role="img" aria-label="VRヘッドセットのアイコン" className="scene-icon">
              <rect x="7" y="15" width="34" height="17" rx="6" />
              <path d="M17 32c1.5 2.5 4 4 7 4s5.5-1.5 7-4" />
              <path d="M7 21H3M45 21h-4" />
            </svg>
            <h3>VR・仮想世界への入口</h3>
            <p>
              現実のブースを、仮想世界への入口に。没入のための空間が、そのまま別の世界へつながる場所になります。
            </p>
          </div>
        </div>
        <p>
          <Link href="/booth" className="more">
            ［防音ブースについて詳しく →］
          </Link>
        </p>
        <p>
          <BuyButton>TERASKA BASE 2を購入する</BuyButton>{" "}
          <Link href="/contact" className="more">
            ［Q&A・メールで相談する →］
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>工場と、日々の様子</h2>
        <p>福井の工場で試作しています。作っている様子はInstagramで出しています。</p>
        <p><a href="https://www.instagram.com/teraska.fukui" className="cta">Instagramを見る</a>{" "}
        <Link href="/research" className="cta">研究を見る</Link>{" "}
        <Link href="/booth" className="cta">商品を見る</Link></p>
      </section>

      <section className="block sec sec-blue">
        <h2>お知らせ</h2>
        <div className="news-item">
          <h3>試作を進めています</h3>
          <p>BASE 2の試作と、ジョイント材の検討を進めています。展示の予定が決まりましたら、ここでお知らせします。</p>
        </div>
        <p>
          <Link href="/news" className="more">
            ［お知らせ一覧 →］
          </Link>
        </p>
      </section>

      <section className="block sec sec-violet">
        <h2>研究ノート</h2>
        <p>
          防音ブースの開発で調べ、考えていることは、研究ノートに記録しています。ジョイントの押さえ計算、壁の質量と固定、床の防振、換気について。
        </p>
        <p>
          <Link href="/research" className="more">
            ［研究ノートを読む →］
          </Link>
        </p>
      </section>

      <section className="block sec sec-teal">
        <h2>Q&A・お問い合わせ</h2>
        <p>
          よくある質問はQ&Aページにまとめています。購入・見積もりの相談、置きたい場所や大きさの相談、展示・体験のことなど、ここにない内容はメール（teraska.fukui@gmail.com）でお気軽にどうぞ。「自分の部屋に置けるだろうか」という段階のご相談も歓迎です。
        </p>
        <p>
          <Link href="/contact" className="cta">
            Q&Aページへ
          </Link>
        </p>
      </section>

      <section className="block sec sec-blue service-sec">
        <p className="sec-eyebrow">もう一つのサービス</p>
        <h2>
          CADジェネレーター <span className="badge">開発中</span>
        </h2>
        <p>
          防音ブースという「製品」とは別に提供している、もう一つのサービスです。作りたい形を選んで寸法を決めると、部品の3Dデータがその場で作れます。「自分の欲しい部品を、自分で作る」ためのツールとして開発しています。
        </p>
        <div className="service-body">
          <svg
            viewBox="0 0 320 220"
            role="img"
            aria-label="穴あきプレートの図解"
            className="slide-diagram"
          >
            <rect x="70" y="30" width="180" height="160" rx="10" className="dg-plate" />
            <circle cx="105" cy="65" r="13" className="dg-hole" />
            <circle cx="215" cy="65" r="13" className="dg-hole" />
            <circle cx="105" cy="155" r="13" className="dg-hole" />
            <circle cx="215" cy="155" r="13" className="dg-hole" />
            <line x1="70" y1="110" x2="250" y2="110" className="dg-center" />
            <line x1="160" y1="30" x2="160" y2="190" className="dg-center" />
          </svg>
          <div>
            <p>
              選べる形は、穴あきプレート、L字ブラケット、箱・ケース、円柱・スペーサー、棚板・パネル、丸フランジ。3Dプリント用のデータ（STL）と、FreeCADで開けるスクリプトがダウンロードできます。
            </p>
            <p>
              <Link href="/cad-generator" className="cta">
                CADジェネレーターを使ってみる
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

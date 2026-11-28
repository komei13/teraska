import Link from "next/link";
import HeroSlider from "./components/HeroSlider";

export default function Home() {
  return (
    <div className="container container-wide">
      <HeroSlider />

      <p className="brand-strip">
        <strong>AIと一緒に、未来を照らす。</strong>
        TERASKAは、AIと協力してものづくりをする会社です。
        <Link href="/about" className="more">
          ［TERASKAについて →］
        </Link>
      </p>

      <section className="block">
        <h2>製品</h2>
        <div className="card product-card featured">
          <div className="product-visual">
            <svg
              viewBox="0 0 320 200"
              role="img"
              aria-label="2畳モデル（4×4モジュール）の平面図"
            >
              <rect x="70" y="20" width="180" height="160" className="dg-frame" />
              <line x1="115" y1="20" x2="115" y2="180" className="dg-grid" />
              <line x1="160" y1="20" x2="160" y2="180" className="dg-grid" />
              <line x1="205" y1="20" x2="205" y2="180" className="dg-grid" />
              <line x1="70" y1="60" x2="250" y2="60" className="dg-grid" />
              <line x1="70" y1="100" x2="250" y2="100" className="dg-grid" />
              <line x1="70" y1="140" x2="250" y2="140" className="dg-grid" />
              <rect x="70" y="176" width="90" height="8" className="dg-door" />
            </svg>
          </div>
          <div className="product-body">
            <h3>
              防音ブース 2畳モデル <span className="pop-badge">おすすめ</span>{" "}
              <span className="badge">試作中</span>
            </h3>
            <p>
              定番の本命モデル。「これを買うだけでいい」重低音特化の防音室です。石膏ボードはカット済みで届くので、届いたら組むだけ。寸法とオプションは、製品ページのコンフィギュレーターで試せます。
            </p>
            <p className="product-price">
              199,000円〜<small>（目安）</small>
            </p>
            <p>
              <Link href="/booth" className="cta">
                製品を見る・試算する
              </Link>
            </p>
          </div>
        </div>
        <div className="card-grid">
          <div className="card product-card">
            <div className="product-visual">
              <svg
                viewBox="0 0 320 200"
                role="img"
                aria-label="1畳モデル（2×4モジュール）の平面図"
              >
                <rect x="115" y="20" width="90" height="160" className="dg-frame" />
                <line x1="160" y1="20" x2="160" y2="180" className="dg-grid" />
                <line x1="115" y1="60" x2="205" y2="60" className="dg-grid" />
                <line x1="115" y1="100" x2="205" y2="100" className="dg-grid" />
                <line x1="115" y1="140" x2="205" y2="140" className="dg-grid" />
                <rect x="115" y="176" width="90" height="8" className="dg-door" />
              </svg>
            </div>
            <h3>
              防音ブース 1畳モデル <span className="badge">試作中</span>
            </h3>
            <p>
              一人で集中するスペースに。ゲームや通話、楽器の練習など、省スペースで置けるモデルです。
            </p>
            <p className="product-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>
              <Link href="/booth" className="more">
                ［製品を見る →］
              </Link>
            </p>
          </div>
          <div className="card product-card">
            <div className="product-visual">
              <svg
                viewBox="0 0 320 200"
                role="img"
                aria-label="防音ボックス（被せるカバー）のイメージ図"
              >
                <rect x="95" y="55" width="130" height="105" rx="8" className="dg-frame" />
                <line x1="95" y1="85" x2="225" y2="85" className="dg-grid" />
                <line x1="95" y1="115" x2="225" y2="115" className="dg-grid" />
                <path d="M238 78c7 8 7 20 0 28M248 70c11 13 11 29 0 42" className="dg-sound" />
                <rect x="140" y="160" width="40" height="10" className="dg-door" />
              </svg>
            </div>
            <h3>
              防音ボックス <span className="badge">開発中</span>
            </h3>
            <p>
              うるさいものにポンっと被せる、小型の防音カバー。音の出る機器や装置だけを覆って、まわりへの音漏れを抑えます。
            </p>
            <p className="product-price">
              準備中<small>（詳細はお問い合わせ）</small>
            </p>
            <p>
              <Link href="/booth#box" className="more">
                ［詳しく見る →］
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="block">
        <h2>TERASKAの防音ブースのある暮らし</h2>
        <p>
          主役は、ブースの中で起きる体験です。サブウーファーを切らなくていい映画、音量を気にしない夜のゲーム、家の中に生まれる「思い切り音を出せる場所」。周囲を気にせず熱中できる時間が、暮らしの中に戻ってきます。
        </p>
        <div className="video-frame">
          <span className="video-play" aria-hidden="true">
            ▶
          </span>
          <p className="video-frame-title">体験動画</p>
          <p>
            防音ブースの中で重低音の映画を体験する動画を、試作の完成と12月の展示に合わせて掲載していきます。
          </p>
        </div>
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
          <Link href="/contact" className="cta">
            購入・見積もりの相談をする
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>お知らせ</h2>
        <div className="news-item">
          <time dateTime="2026-12-24">2026年12月24日（木）・25日（金）</time>
          <h3>福井駅前ハピリンで試作展示を予定しています</h3>
          <p>
            防音ブースの試作に入って、重低音の映画を実際に体験できる展示を予定しています。会場は現在申込手続き中です。詳細は決まり次第お知らせします。
          </p>
        </div>
        <p>
          <Link href="/news" className="more">
            ［お知らせ一覧 →］
          </Link>
        </p>
      </section>

      <section className="block">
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

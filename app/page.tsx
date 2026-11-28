import Link from "next/link";
import HeroSlider from "./components/HeroSlider";

export default function Home() {
  return (
    <div className="container">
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
        <div className="card-grid">
          <div className="card product-card">
            <div className="product-visual">
              <svg
                viewBox="0 0 320 200"
                role="img"
                aria-label="450mmモジュールの組み合わせ平面図"
              >
                <rect x="70" y="20" width="180" height="160" className="dg-frame" />
                <line x1="115" y1="20" x2="115" y2="180" className="dg-grid" />
                <line x1="160" y1="20" x2="160" y2="180" className="dg-grid" />
                <line x1="205" y1="20" x2="205" y2="180" className="dg-grid" />
                <line x1="70" y1="60" x2="250" y2="60" className="dg-grid" />
                <line x1="70" y1="100" x2="250" y2="100" className="dg-grid" />
                <line x1="70" y1="140" x2="250" y2="140" className="dg-grid" />
                <rect x="138" y="176" width="44" height="8" className="dg-door" />
              </svg>
            </div>
            <h3>
              防音ブース <span className="badge">試作中</span>
            </h3>
            <p>
              重低音の映画・音楽を、家で周囲を気にせず体で感じるための組み立て式ブース。欲しい大きさに組めて、分解して移設もできます。
            </p>
            <p className="product-price">
              2畳タイプ 199,000円〜<small>（目安）</small>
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
                aria-label="穴あきプレートの図解"
              >
                <rect x="80" y="25" width="160" height="150" rx="10" className="dg-plate" />
                <circle cx="112" cy="57" r="12" className="dg-hole" />
                <circle cx="208" cy="57" r="12" className="dg-hole" />
                <circle cx="112" cy="143" r="12" className="dg-hole" />
                <circle cx="208" cy="143" r="12" className="dg-hole" />
                <line x1="80" y1="100" x2="240" y2="100" className="dg-center" />
                <line x1="160" y1="25" x2="160" y2="175" className="dg-center" />
              </svg>
            </div>
            <h3>
              CADジェネレーター <span className="badge">公開中</span>
            </h3>
            <p>
              作りたい形を選んで寸法を決めると、3Dプリント用のデータがその場で作れるツール。CADが使えなくても、部品づくりを始められます。
            </p>
            <p>
              <Link href="/cad-generator" className="more">
                ［実際に触ってみる →］
              </Link>
            </p>
          </div>
          <div className="card product-card">
            <div className="product-visual">
              <svg
                viewBox="0 0 320 200"
                role="img"
                aria-label="仮想世界への入口のイメージ図"
              >
                <rect x="85" y="20" width="150" height="160" rx="14" className="dg-portal-outer" />
                <rect x="110" y="40" width="100" height="120" rx="10" className="dg-portal-mid" />
                <rect x="133" y="58" width="54" height="84" rx="8" className="dg-portal-inner" />
              </svg>
            </div>
            <h3>
              ゲーム制作 <span className="badge">構想中</span>
            </h3>
            <p>
              防音ブースの先にある「仮想世界への入口」の構想とあわせて、AIと一緒に作るゲームを柱の一つに据えています。詳細は順次公開予定です。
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

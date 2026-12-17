import type { Metadata } from "next";
import Link from "next/link";
import BoothConfigurator from "../components/BoothConfigurator";
import SupportButton from "../components/SupportButton";
import BuyButton from "../components/BuyButton";

export const metadata: Metadata = {
  title: "製品：TERASKA BASE / MUTE",
  description: "TERASKAアルミフレームシステム。おすすめはBASE 2（2畳）299,000円。BASE 1（1畳）199,000円、BASE 0.5、防音ボックスMUTE、カスタムも選べます。",
};
const IMG_NOTE = "※画像は完成イメージです";
const MUTE = [
  { name: "標準", id: "standard", size: "450 × 450 × 450mm", note: "A1 mini級の小型機に被せる基本形です。フィラメントは外置き前提で、対応機種は実機確認後に掲載します。", price: "費用目安：作成中" },
  { name: "ハイタイプ", id: "high", size: "450 × 450 × 900mm", note: "AMSを上置きする人向け。P1S・X2D＋AMS上置きにも対応する高さです。", price: "費用目安：作成中" },
];
export default function BoothPage() {
  return (
    <div className="container container-wide">
      <div className="booth-hero">
        <p className="booth-hero-eyebrow">TERASKAアルミフレームシステム <span className="pop-badge light">試作中</span></p>
        <h1>重低音特化の防音ブース</h1>
        <p className="booth-hero-lead">サブウーファーを切らなくていい、組み立て式の防音ブース。石膏ボードはTERASKAでカットして発送するので、届いたら組むだけ。サイズ展開は主に広さとラッチの違いで、基本はBASE 2がおすすめです。</p>
        <p className="booth-hero-price">TERASKA BASE 2 <strong>299,000円</strong><small>（税込）</small></p>
        <p className="booth-hero-actions"><BuyButton>購入・相談する</BuyButton>{" "}<a href="#lineup" className="cta cta-ghost">製品ラインアップを見る</a></p>
      </div>
      <figure className="hero-photo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/booth-2jo.webp" alt="TERASKA BASE 2の製品イメージ" /><figcaption>{IMG_NOTE}</figcaption></figure>

      <section className="block" id="lineup">
        <h2>製品ラインアップ</h2>
        <p>TERASKAアルミフレームシステムの製品です。迷ったらBASE 2。BASE 1・BASE 0.5は広さとラッチが変わるサイズ展開で、防音ボックスMUTEとカスタムも用意しています。</p>
        <div className="card product-card featured">
          <figure className="product-photo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/booth-2jo.webp" alt="TERASKA BASE 2の製品イメージ" /><figcaption>{IMG_NOTE}</figcaption></figure>
          <div className="product-body">
            <h3>TERASKA BASE 2 <span className="pop-badge">おすすめ</span> <span className="badge">試作中</span></h3>
            <p className="opt-sub">2畳モデル／1800 × 1800mm・標準ラッチ</p>
            <p>定番の本命モデル。<strong>これを買うだけで、最初から完璧に使える</strong>防音室です。ソファと画面を置いて、重低音の映画や音楽を体で感じるための広さです。</p>
            <p className="product-price">299,000円<small>（税込）</small></p>
            <p><BuyButton>購入・相談する</BuyButton></p>
          </div>
        </div>
        <div className="card-grid product-grid">
          <div className="card product-card">
            <figure className="product-photo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/booth-1jo.webp" alt="TERASKA BASE 1の製品イメージ" /><figcaption>{IMG_NOTE}</figcaption></figure>
            <h3>TERASKA BASE 1 <span className="badge">作成中</span></h3>
            <p className="opt-sub">1畳モデル／900 × 1800mm・標準ラッチ</p>
            <p>一人で集中するスペースに。BASE 2との違いは主に広さです。</p>
            <p className="product-price">199,000円<small>（税込）</small></p>
            <p><SupportButton product="base-1" /></p>
          </div>
          <div className="card product-card">
            <figure className="product-photo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/booth-1jo.webp" alt="TERASKA BASE 0.5の製品イメージ" /><figcaption>{IMG_NOTE}</figcaption></figure>
            <h3>TERASKA BASE 0.5 <span className="badge">作成中</span></h3>
            <p className="opt-sub">0.5畳モデル・簡易ラッチ</p>
            <p>一番小さいサイズ展開。簡易ラッチ仕様です。</p>
            <p className="product-price">価格未定</p>
            <p><SupportButton product="base-0.5" /></p>
          </div>
          <div className="card product-card">
            <figure className="product-photo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/booth-custom.webp" alt="カスタムの室内イメージ" /><figcaption>{IMG_NOTE}</figcaption></figure>
            <h3>カスタム</h3>
            <p className="opt-sub">90cm × X／90cm × Y（X・Yは1以上）</p>
            <p>防音ボックスから部屋まで、大きさと設備を選んで作れます。下のコンフィギュレーターで構成と仮価格を確認できます。</p>
            <p><a href="#configurator" className="more">［コンフィギュレーターで試す →］</a></p>
          </div>
        </div>
      </section>

      <section className="block" id="mute">
        <h2>防音ボックス MUTE</h2>
        <p>うるさいものにポンっと被せる小型の防音ボックス。標準は450×450×450mm、ハイタイプは高さ900mmです。ドアと換気（吸気・排気）は選べる形にします（作成中）。</p>
        <div className="card-grid product-grid">
          {MUTE.map((item) => (
            <div className="card product-card" key={item.name}>
              <h3>MUTE {item.name} <span className="badge">作成中</span></h3>
              <p className="opt-sub">{item.size}</p>
              <p>{item.note}</p>
              <p className="product-price">{item.price}</p>
              <p><SupportButton product={`mute-${item.id}`} /></p>
            </div>
          ))}
          <div className="card product-card">
            <h3>MUTE カスタム <span className="badge">作成中</span></h3>
            <p>大きさを選んで作るカスタム仕様です。</p>
            <p><SupportButton product="mute-custom" /></p>
          </div>
        </div>
        <p>必要部材（予定）：アルミフレーム、石膏ボード、ドア、床、取手、吸音材、換気（吸気・排気）、ラッチ、ジョイント材。ドアと換気は用途に合わせて選べる形にし、費用目安は部材確定後に掲載します。</p>
      </section>

      <section className="block" id="configurator">
        <h2>カスタム：コンフィギュレーター（試作）</h2>
        <p>90cm × X、90cm × Yで部屋の大きさを決めると、フレームとパネル数が自動で決まります。吸気・排気、電源タップ、コンセント式ライト、ドア、ラッチ、フレーム色、取手、吸音材、工具を選べます。価格は仮計算で、決済には繋がっていません。</p>
        <BoothConfigurator />
      </section>

      <section className="block">
        <h2>特徴</h2>
        <ul>
          <li><strong>ボードはカット済みで届く</strong>：石膏ボードはTERASKAでカットして発送します</li>
          <li><strong>欲しい大きさに組める</strong>：部屋と使い方に合わせて空間を作る考え方です</li>
          <li><strong>床から振動を伝えない</strong>：防振シートの上にブース全体を浮かせる構造です</li>
          <li><strong>分解して、引っ越し先でも使える</strong>：フレームとパネルに分解して組み直せます</li>
        </ul>
        <p>詳しい話は研究ノートにまとめています。<Link href="/research" className="more">［研究ノートを読む →］</Link></p>
      </section>
      <section className="block">
        <h2>Q&A・お問い合わせ</h2>
        <p>購入・見積もりの相談はメール（teraska.fukui@gmail.com）でお気軽にどうぞ。</p>
        <p><Link href="/contact" className="cta">Q&Aページへ</Link></p>
      </section>
    </div>
  );
}

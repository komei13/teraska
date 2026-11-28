import type { Metadata } from "next";
import Link from "next/link";
import BoothConfigurator from "../components/BoothConfigurator";
import AddToEstimateButton from "../components/AddToEstimateButton";
import BuyButton from "../components/BuyButton";
import type { EstimateItemInput } from "../components/estimate";

const EST_2JO: EstimateItemInput = {
  name: "TERASKA BASE 2",
  size: "1800 × 1800 × 高さ1800mm",
  options: [],
  summary: [
    "壁パネル8枚＋天井パネル2枚",
    "ジョイント材 約30個",
    "石膏ボードはTERASKAでカットして発送",
  ],
  priceNote: "199,000円（税込・送料込み）",
};

const EST_1JO: EstimateItemInput = {
  name: "防音ブース 1畳モデル",
  size: "900 × 1800 × 高さ1800mm",
  options: [],
  summary: ["壁パネル6枚＋天井パネル1枚", "石膏ボードはTERASKAでカットして発送"],
  priceNote: "見積もり",
};

const EST_BOX: EstimateItemInput = {
  name: "防音ボックス",
  size: "60 × 60 × 60cm（標準サイズ）",
  options: [],
  summary: ["被せるカバー型（ドアなし・底面オープン）"],
  priceNote: "見積もり",
};

export const metadata: Metadata = {
  title: "製品：防音ブース",
  description:
    "新登場、重低音特化の組み立て式防音ブース（試作中）。TERASKA BASE 2（2畳）は199,000円（税込・送料込み）で、そのまま購入できます。寸法とオプションを選んで構成がその場で見られるコンフィギュレーター（試作）も公開しています。",
};

const IMG_NOTE = "※画像は完成イメージです";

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
          TERASKA BASE 2 <strong>199,000円</strong>
          <small>（税込・送料込み）</small>
        </p>
        <p className="booth-hero-actions">
          <BuyButton>購入する</BuyButton>{" "}
          <a href="#lineup" className="cta cta-ghost">
            製品ラインアップを見る
          </a>
        </p>
      </div>

      <figure className="hero-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/booth-2jo.webp" alt="TERASKA BASE 2（防音ブース）の製品イメージ" />
        <figcaption>{IMG_NOTE}</figcaption>
      </figure>

      <section className="block" id="lineup">
        <h2>製品ラインアップ</h2>
        <p>
          製品はこの4つです。標準モデルをそのまま買うのが基本で、迷ったらTERASKA BASE 2です。寸法やオプションを変えたい方のために、カスタムも用意しています。
        </p>

        <div className="card product-card featured">
          <figure className="product-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/booth-2jo.webp" alt="TERASKA BASE 2の製品イメージ" />
            <figcaption>{IMG_NOTE}</figcaption>
          </figure>
          <div className="product-body">
            <h3>
              TERASKA BASE 2 <span className="pop-badge">おすすめ</span>{" "}
              <span className="badge">試作中</span>
            </h3>
            <p className="opt-sub">2畳モデル／1800 × 1800mm（壁パネル8枚＋天井2枚）</p>
            <p>
              定番の本命モデル。<strong>これを買うだけで、最初から完璧に使える</strong>防音室です。フレーム・パネル・ジョイントなど必要なものが揃ったセットで、石膏ボードはカット済みで届くので、届いたら組むだけ。ソファと画面を置いて、重低音の映画や音楽を体で感じるための広さです。
            </p>
            <p className="product-price">
              199,000円<small>（税込・送料込み）</small>
            </p>
            <p>
              <BuyButton>購入する</BuyButton>{" "}
              <AddToEstimateButton item={EST_2JO} />{" "}
              <a href="#configurator" className="more">
                ［自分仕様に変えたい方はコンフィギュレーターで →］
              </a>
            </p>
          </div>
        </div>

        <div className="card-grid product-grid">
          <div className="card product-card">
            <figure className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/booth-1jo.webp" alt="防音ブース 1畳モデルの製品イメージ" />
              <figcaption>{IMG_NOTE}</figcaption>
            </figure>
            <h3>
              防音ブース 1畳モデル <span className="badge">試作中</span>
            </h3>
            <p className="opt-sub">900 × 1800mm（壁パネル6枚＋天井1枚）</p>
            <p>
              一人で集中するスペースに。机を置いて、ゲームや通話、楽器の練習に使える省スペースモデルです。
            </p>
            <p className="product-price">
              見積もり<small>（大きさに応じて）</small>
            </p>
            <p>
              <AddToEstimateButton item={EST_1JO} />{" "}
              <Link href="/contact" className="more">
                ［メールで相談する →］
              </Link>
            </p>
          </div>

          <div className="card product-card" id="box">
            <figure className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sound-box.webp" alt="防音ボックスの製品イメージ" />
              <figcaption>{IMG_NOTE}</figcaption>
            </figure>
            <h3>
              防音ボックス <span className="badge">開発中</span>
            </h3>
            <p className="opt-sub">60 × 60 × 60cm（仮の標準サイズ）</p>
            <p>
              うるさいものにポンっと被せる、小型の防音カバー。コンプレッサーなど音の出る機器だけを覆って、まわりへの音漏れを抑えます。
            </p>
            <p className="product-price">
              見積もり<small>（詳細はお問い合わせ）</small>
            </p>
            <p>
              <AddToEstimateButton item={EST_BOX} />{" "}
              <Link href="/contact" className="more">
                ［メールで相談する →］
              </Link>{" "}
              <a href="#configurator" className="more">
                ［大きさを変えたい方はこちら →］
              </a>
            </p>
          </div>

          <div className="card product-card">
            <figure className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/booth-custom.webp" alt="カスタム防音室の室内イメージ" />
              <figcaption>{IMG_NOTE}</figcaption>
            </figure>
            <h3>カスタム防音室</h3>
            <p className="opt-sub">ドアあり・寸法は900mm単位で選択</p>
            <p>
              幅・奥行を大判パネル1枚（900mm）単位で選び、換気扇・照明・長板・机などのオプションを足せます。コンフィギュレーターで、図と構成を確認できます。
            </p>
            <p className="product-price">
              見積もり<small>（内容に応じて）</small>
            </p>
            <p>
              <a href="#configurator" className="more">
                ［コンフィギュレーターで試す →］
              </a>
            </p>
          </div>

          <div className="card product-card">
            <figure className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sound-box.webp" alt="カスタム防音ボックスの製品イメージ" />
              <figcaption>{IMG_NOTE}</figcaption>
            </figure>
            <h3>カスタム防音ボックス</h3>
            <p className="opt-sub">ドアなし・被せるカバー型</p>
            <p>
              覆いたい機器の大きさに合わせて、幅・奥行・高さをスライダーで指定できます。ドアのない、被せるだけの形です。
            </p>
            <p className="product-price">
              見積もり<small>（内容に応じて）</small>
            </p>
            <p>
              <a href="#configurator" className="more">
                ［コンフィギュレーターで試す →］
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="block" id="configurator">
        <h2>もっと自分仕様にしたい人へ：コンフィギュレーター（試作）</h2>
        <p>
          標準モデルをそのまま買うのが基本です。置く場所や使い方に合わせて寸法やオプションを変えたい方は、こちらで構成を試せます。カスタム防音室の寸法は、大判パネル1枚（900mm）単位で選ぶ形です（高さは1,800mm固定）。寸法とオプションを選ぶと、イメージ図と構成がその場で変わります。カスタム防音室（ドアあり）とカスタム防音ボックス（被せるカバー）は、タブで切り替えてください。決めた内容は、そのまま相談に進めます。
        </p>
        <BoothConfigurator />
      </section>

      <section className="block">
        <h2>特徴</h2>
        <ul>
          <li>
            <strong>ボードはカット済みで届く</strong>
            ：石膏ボードはTERASKAでカットして発送します。粉の出る切断作業を自宅でしなくて済みます
          </li>
          <li>
            <strong>欲しい大きさに組める</strong>
            ：決まったサイズの完成品に部屋を合わせるのではなく、部屋と使い方に合わせて空間を作る考え方です
          </li>
          <li>
            <strong>床から振動を伝えない</strong>
            ：防振シートの上にブース全体を浮かせる構造で、サブウーファーの振動が建物の床へ伝わるのを抑えます
          </li>
          <li>
            <strong>分解して、引っ越し先でも使える</strong>
            ：フレームとパネルに分解して運び、移設先で組み直せます。壁を一枚ずつ交換して育てることもできます
          </li>
        </ul>
        <p>
          素材や構造の考え方、ジョイントの計算などの詳しい話は、研究ノートにまとめています。
          <Link href="/research" className="more">
            ［研究ノートを読む →］
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>よくある質問</h2>
        <p>
          組み立てのこと、サイズの選び方、購入・支払い・発送・キャンセルのことは、Q&Aページにまとめています。
        </p>
        <p>
          <Link href="/contact" className="cta">
            Q&Aページを見る
          </Link>
        </p>
      </section>

      <section className="block">
        <h2>体験のご案内</h2>
        <p>
          試作ブースは、2026年12月24日（木）・25日（金）に、福井駅前のハピリンで展示する予定です。重低音の映画のシーンを実際にブースの中で体験できるほか、ドアを開けたときと閉めたときで、外への聞こえ方がどう変わるかも確かめられる展示にする予定です。
        </p>
        <p>※ 会場は現在、申込手続き中です。確定しましたら、お知らせページでご案内します。</p>
        <p>
          <Link href="/contact" className="cta">
            Q&Aページへ
          </Link>
        </p>
      </section>

      <section className="block">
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
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "換気口は、音の漏れ口になる | 研究ノート",
  description:
    "防音ブースの換気をどう作るか。まっすぐな穴は音の通り道になるため、吸音材の中を通す換気ボックス方式を採用した考え方の記録。",
};

export default function VentilationPage() {
  return (
    <div className="container">
      <h1 className="page-title">換気口は、音の漏れ口になる</h1>
      <p className="page-lead">
        研究ノート ― 密閉した箱に、どうやって空気の出入りを作るか。
      </p>

      <figure className="figure-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/research-vent.webp"
          alt="天井の換気ボックス内部を空気が通り、音が弱まる様子のイメージ図"
        />
        <figcaption>
          天井の換気ボックスのイメージ図。空気は吸音材の中の曲がった経路を通って出入りし、音はその途中で吸われて弱まる。
        </figcaption>
      </figure>

      <section className="block">
        <h2>防音ブースには、穴が要る</h2>
        <p>
          防音ブースは気密に作るほど音は漏れません。しかし人が中に入って映画1本、ゲーム数時間を過ごす以上、換気は欠かせません。空気が入れ替わらなければ、快適さも集中力も保てないからです。
        </p>
        <p>
          問題は、換気のために開けた穴が、そのまま音の通り道になることです。壁がどれだけ重くても、まっすぐな穴が1か所あれば、音はそこから抜けていきます。防音ブースの換気は、「穴を開けるな」ではなく「音の抜けにくい穴の作り方」が問われます。
        </p>
      </section>

      <section className="block">
        <h2>空気は通して、音は曲げる</h2>
        <p>
          音は直進性が強く、曲がり角や吸音材に当たるたびに弱まります。一方、空気は多少迂回しても流れ続けます。この性質の差を使います。
        </p>
        <p>
          TERASKAでは、天井に小さな換気ボックスを置き、空気がボックス内部の吸音材の中を通って出入りする方式にしました。吸気も排気も同じボックス方式です。空気の経路は確保しながら、音にとっては「吸音材の中を進まなければならない、抜けにくい経路」にする。これが換気設計の基本的な考え方です。
        </p>
      </section>

      <section className="block">
        <h2>静けさと、風量の両立</h2>
        <p>
          換気の設計では、もう1つ難しい釣り合いがあります。経路を複雑にすれば音は弱まりますが、空気の流れも弱まります。逆に流れを優先すれば、音が抜けやすくなる。ファンの音そのものも、中で過ごす人の耳には近い存在です。
        </p>
        <p>
          だから換気は、ブースの「静かな空間で過ごす」という目的から逆算して決める部分です。試作では、実際に中に入って過ごす体験の中で、空気のよどみやファンの存在感を確かめながら詰めていきます。
        </p>
        <p>
          <Link href="/research" className="more">
            ［研究ノート一覧へ →］
          </Link>
        </p>
      </section>
    </div>
  );
}

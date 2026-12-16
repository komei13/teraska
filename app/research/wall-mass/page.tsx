import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "重低音に効く壁は、質量と固定でできている | 研究ノート",
  description:
    "低い音を止めるのは質量のあるパネルと、それを確実に固定する仕組み。TERASKAのジョイント材と、パネルを構造として働かせる考え方の記録。",
};

export default function WallMassPage() {
  return (
    <div className="container">
      <h1 className="page-title">重低音に効く壁は、質量と固定でできている</h1>
      <p className="page-lead">
        研究ノート ― パネルを「貼る」のではなく「構造にする」という考え方について。
      </p>

      <figure className="figure-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/research-wall.webp"
          alt="アルミフレームの外側に石膏ボードを固定する部分のイメージ図"
        />
        <figcaption>
          壁の固定のイメージ図。アルミフレームの外側に石膏ボードを置き、ボルトで固定したジョイント材でパネルの縁を押さえる。
        </figcaption>
      </figure>

      <section className="block">
        <h2>低い音には、重さが要る</h2>
        <p>
          音を止める基本は質量です。とくに重低音はエネルギーが大きく、軽い素材や薄い吸音材では止まりません。吸音材の仕事は、室内の反射を整えて音の響きをコントロールすることであり、外への漏れを止める主役は、質量のあるパネルです。
        </p>
        <p>
          TERASKAのブースでは外側に石膏ボードを使い、質量パネルとしてしっかり置く構成にしています。吸音材は内側に部分的に使い、残りの面は黒く塗ったボードをそのまま見せる。吸音と遮音の役割を分けて考えるのが基本です。
        </p>
      </section>

      <section className="block">
        <h2>パネルは、固定されて初めて壁になる</h2>
        <p>
          重いパネルも、留め方が甘ければ壁として働きません。振動でパネル自体が揺れれば、音は伝わりますし、隙間があればそこから漏れます。
        </p>
        <p>
          TERASKAでは、アルミフレームにボルトで固定するL字型のジョイント材を自作し、その凹んだ部分で石膏ボードの縁を押さえつけて固定します。短い部材を等間隔に配置し、ボード1枚ごとに必ずフレームの枠が来るようにし、2枚の継ぎ目にもフレームを配置して、押さえの効かない場所を作らない。パネルをフレームと一体化させ、壁全体を構造として働かせる設計です。
        </p>
      </section>

      <section className="block">
        <h2>骨格が見えることは、拡張性でもある</h2>
        <p>
          内側から見ると、隅や縁にアルミフレームの骨格が見える内観になります。これは意匠上の妥協ではなく、意図した姿です。骨格が見えているからこそ、そこにキーボード台や本棚、モニターアームといった装備を後から付け足していける。壁を一枚ずつ交換し、装備を追加しながら、使い手が自分の空間に育てていく。それがTERASKAの目指すブースの姿です。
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

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "研究ノート",
  description:
    "TERASKAの防音ブース開発で調べ、考え、試していることを記録する研究ノート。床の防振、換気、壁の質量と固定について。",
};

export default function ResearchPage() {
  return (
    <div className="container">
      <h1 className="page-title">研究ノート</h1>
      <p className="page-lead">
        防音ブースの開発で調べ、考え、試していることの記録です。
      </p>

      <section className="block">
        <p>
          防音は、材料を並べれば済む話ではありません。同じ素材でも、荷重のかかり方ひとつで効いたり効かなかったりします。TERASKAでは、素材の公表スペックや防振の基礎資料に当たって「なぜ効くのか／なぜ効かないのか」を確かめながら、試作の仕様を決めています。
        </p>
        <p>
          ここには、その過程で得た知見をコラムとしてまとめていきます。製品の性能数値をうたうものではなく、設計の考え方を記録する読み物としてお読みください。
        </p>
      </section>

      <section className="block">
        <h2>コラム一覧</h2>
        <div className="card-grid">
          <div className="card">
            <h3>床の防振を、素材から考える</h3>
            <p>
              重低音の振動は床を伝わります。全面に敷くシートは「柔らかければ良い」のか。荷重の集中、硬いゴムの限界、柔らかい発泡材のへたりを、素材の公表値から検討しました。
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
          <div className="card">
            <h3>押さえる力は、計算で確かめる</h3>
            <p>
              石膏ボードをフレームに押し付けるジョイント材。その押さえは何ミリ厚ければ足りるのか。ボルトの締付力と曲げ応力から計算し、押さえ幅11mm・厚み5mm・長さ60mmを決めるまでの記録です。
            </p>
            <p>
              <Link href="/research/joint-press" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>ジョイント材は、締めて壊れないか</h3>
            <p>
              実際に使うジョイント材の実寸を測り、締め付けで破断しないか、使い続けているうちに緩んだりしないかを計算で確かめた記録です。押さえる部分の厚み17.5mmが要るのか、PETGとアルミでどう結論が分かれるのかを検討しました。
            </p>
            <p>
              <Link href="/research/joint-strength" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>ボードを「押さえる」設計 ― 荷重と公差の考え方</h3>
            <p>
              石膏ボードをジョイント材で押さえる構造では、何が荷重を支配し、公差をどう読むのか。面圧ではなく転倒モーメントと口開きで見る荷重の考え方と、寸法配分の原則を整理しました。
            </p>
            <p>
              <Link href="/research/joint-design" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>石膏ボードの粉を止める ― 木工用ボンド水割りの試験</h3>
            <p>
              ボードの切り口からは、白い粉が落ち続けます。正攻法のシーラーは目的に対して過剰で高くつく。木工用ボンドを水で割って塗る方法を、塗る量と回数で区切った試験片で比べています。
            </p>
            <p>
              <Link href="/research/board-dust" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>重低音に効く壁は、質量と固定でできている</h3>
            <p>
              低い音を止めるのは、厚い吸音材より重いパネルです。そのパネルをどう固定するか。TERASKAのジョイント材と、パネルを構造として働かせる考え方について。
            </p>
            <p>
              <Link href="/research/wall-mass" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
          <div className="card">
            <h3>戸当たりは、シンプルな板でいい</h3>
            <p>
              ドアを受け止める戸当たりの形を、案を並べて検討しました。スナップ固定のトレードオフ、逃げの隙間を潰す構造の問題、爪のある部品の弱点と、リブ＋ボルト固定に落ち着いた理由です。
            </p>
            <p>
              <Link href="/research/door-stop" className="more">
                ［読む →］
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

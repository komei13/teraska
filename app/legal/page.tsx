import type { Metadata } from "next";

/*
 * 特定商取引法に基づく表記
 *
 * ⚠ 所在地・電話番号の実値は公開直前に記入する。
 * それまではこのページ自体を公開しない（GitHubへpushしない）。
 */
export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
  description: "TERASKAの特定商取引法に基づく表記です。",
};

export default function LegalPage() {
  return (
    <div className="container">
      <h1 className="page-title">特定商取引法に基づく表記</h1>

      <table className="spec-table">
        <tbody>
          <tr>
            <th>販売事業者</th>
            <td>TERASKA</td>
          </tr>
          <tr>
            <th>代表者</th>
            <td>寺崎幸明</td>
          </tr>
          <tr>
            <th>所在地</th>
            <td>※実値は公開直前に記入（実家の住所）</td>
          </tr>
          <tr>
            <th>電話番号</th>
            <td>※実値は公開直前に記入</td>
          </tr>
          <tr>
            <th>メールアドレス</th>
            <td>teraska.fukui@gmail.com</td>
          </tr>
          <tr>
            <th>販売価格</th>
            <td>
              各商品ページに表示（TERASKA BASE
              2：199,000円（税込・送料込み））
            </td>
          </tr>
          <tr>
            <th>商品代金以外の必要料金</th>
            <td>
              なし（送料は商品価格に含みます）。決済手数料は当方負担です。
            </td>
          </tr>
          <tr>
            <th>配送範囲</th>
            <td>日本国内のみ</td>
          </tr>
          <tr>
            <th>支払方法</th>
            <td>クレジットカード等（Stripe決済）</td>
          </tr>
          <tr>
            <th>支払時期</th>
            <td>注文確定時に決済（全額前払い）</td>
          </tr>
          <tr>
            <th>商品の引渡し時期</th>
            <td>注文確定後、1週間以内に発送</td>
          </tr>
          <tr>
            <th>返品・キャンセル</th>
            <td>下記のキャンセル・返品ポリシーをご確認ください。</td>
          </tr>
        </tbody>
      </table>

      <section className="block">
        <h2>キャンセル・返品ポリシー</h2>
        <ul>
          <li>
            製作開始前：キャンセルできます。全額返金します。
          </li>
          <li>
            製作開始後：受注生産のため、原則としてキャンセル・返品はお受けできません。
          </li>
          <li>
            商品到着後：お客様都合の返品はお受けできません。不良・破損・品違いの場合は、到着後7日以内にご連絡ください。修理・交換・返金で対応します。
          </li>
        </ul>
        <p>
          注文確定のご連絡の際に製作開始予定日をご案内し、「製作開始前」の境界を明確にします。
        </p>
      </section>
    </div>
  );
}

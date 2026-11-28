import type { Metadata } from "next";
import OrderLookup from "../components/OrderLookup";
import { CONTACT_EMAIL, mailtoUrl } from "../components/estimate";

export const metadata: Metadata = {
  title: "注文照会",
  description:
    "TERASKAで購入した商品の注文状況（出荷準備中・発送済み・追跡番号）を、注文番号とメールアドレスで照会できるページです。",
};

export default function OrderPage() {
  return (
    <div className="container">
      <h1 className="page-title">注文照会</h1>
      <p className="page-lead">
        ご注文の状況（出荷準備中・発送済み）を確認できるページです。注文確認メールに記載の注文番号と、注文時に使ったメールアドレスを入力してください。発送済みの場合は、追跡番号と配送会社の追跡ページへのリンクも表示されます。
      </p>

      <OrderLookup />

      <section className="block">
        <h2>照会できないときは</h2>
        <div className="card">
          <p>
            注文番号が分からない場合や、照会しても注文が見つからない場合は、メールでお問い合わせください。
          </p>
          <p>
            メールアドレス：<strong>{CONTACT_EMAIL}</strong>
          </p>
          <p>
            <a className="cta" href={mailtoUrl("注文照会について", "")}>
              メールで問い合わせる
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

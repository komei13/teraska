"use client";

import { useState } from "react";

/*
 * 注文照会フォーム（注文番号＋メールアドレス）
 *
 * 照会は /api/order-lookup（Vercel Function）経由で Supabase を検索する。
 * Supabase 未接続の間は API が 503 を返すので、
 * 「注文照会は販売開始後にご利用いただけます」と表示する。
 * 実在しない注文のダミーデータは表示しない。
 */

type OrderResult = {
  order_number: string;
  product_name: string;
  amount: number;
  currency: string;
  status: string;
  carrier: string | null;
  tracking_number: string | null;
  tracking_url: string | null;
  created_at: string;
  shipped_at: string | null;
};

type LookupState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "found"; order: OrderResult }
  | { kind: "not_found" }
  | { kind: "not_configured" }
  | { kind: "error" };

const STATUS_LABEL: Record<string, string> = {
  preparing: "出荷準備中",
  shipped: "発送済み",
  cancelled: "キャンセル",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
}

function formatAmount(amount: number, currency: string) {
  if (currency === "jpy") return `${amount.toLocaleString("ja-JP")}円`;
  return `${amount.toLocaleString("ja-JP")} ${currency.toUpperCase()}`;
}

export default function OrderLookup() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<LookupState>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/order-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, email }),
      });
      if (res.status === 200) {
        const data = await res.json();
        setState({ kind: "found", order: data.order as OrderResult });
      } else if (res.status === 404) {
        setState({ kind: "not_found" });
      } else if (res.status === 503) {
        setState({ kind: "not_configured" });
      } else {
        setState({ kind: "error" });
      }
    } catch {
      setState({ kind: "error" });
    }
  }

  const order = state.kind === "found" ? state.order : null;

  return (
    <div>
      <form className="contact-form order-lookup-form" onSubmit={handleSubmit}>
        <label htmlFor="order-number">注文番号</label>
        <input
          id="order-number"
          name="orderNumber"
          type="text"
          autoComplete="off"
          placeholder="例：TSK-20261129-ABC123"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          required
        />
        <label htmlFor="order-email">メールアドレス</label>
        <input
          id="order-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="注文時に使ったメールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={state.kind === "loading"}>
          {state.kind === "loading" ? "照会中…" : "照会する"}
        </button>
      </form>

      {state.kind === "not_configured" && (
        <div className="note">
          注文照会は販売開始後にご利用いただけます。ご注文内容の確認は、注文確認メールをご覧ください。
        </div>
      )}
      {state.kind === "not_found" && (
        <div className="note">
          入力された注文番号・メールアドレスに一致する注文が見つかりませんでした。注文確認メールに記載の注文番号と、注文時に使ったメールアドレスをご確認ください。
        </div>
      )}
      {state.kind === "error" && (
        <div className="note">
          照会中にエラーが発生しました。時間をおいて再度お試しください。解決しない場合は、メールでお問い合わせください。
        </div>
      )}

      {order && (
        <div className="card order-result">
          <h3>
            注文状況{" "}
            <span className="badge">
              {STATUS_LABEL[order.status] ?? order.status}
            </span>
          </h3>
          <div className="table-scroll">
            <table className="spec-table">
              <tbody>
                <tr>
                  <th>注文番号</th>
                  <td>{order.order_number}</td>
                </tr>
                <tr>
                  <th>商品</th>
                  <td>{order.product_name}</td>
                </tr>
                <tr>
                  <th>金額</th>
                  <td>{formatAmount(order.amount, order.currency)}</td>
                </tr>
                <tr>
                  <th>注文日時</th>
                  <td>{formatDate(order.created_at)}</td>
                </tr>
                {order.status === "shipped" && order.shipped_at && (
                  <tr>
                    <th>発送日時</th>
                    <td>{formatDate(order.shipped_at)}</td>
                  </tr>
                )}
                {order.status === "shipped" && order.carrier && (
                  <tr>
                    <th>配送会社</th>
                    <td>{order.carrier}</td>
                  </tr>
                )}
                {order.status === "shipped" && order.tracking_number && (
                  <tr>
                    <th>追跡番号</th>
                    <td>{order.tracking_number}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {order.status === "shipped" && order.tracking_url && (
            <p>
              <a
                className="cta"
                href={order.tracking_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                配送状況を追跡する
              </a>
            </p>
          )}
          {order.status === "preparing" && (
            <p className="note">
              ご注文ありがとうございます。注文確定後、1週間以内に発送します。発送が完了すると、このページで追跡番号が確認できます。
            </p>
          )}
        </div>
      )}
    </div>
  );
}

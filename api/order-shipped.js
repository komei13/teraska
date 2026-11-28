/*
 * 発送メール送信エンドポイント（Vercel Function）
 *
 * 静的エクスポートでは Next の Route Handler が使えないため、
 * 他の受け口と同じくリポジトリ直下の api/ に分離している。
 *
 * 呼ばれる想定：
 * Supabase の Database Webhook（orders テーブルの UPDATE イベント）から
 * POST される。ペイロードは Supabase 形式：
 *   { type: "UPDATE", table: "orders", record: {...変更後の行...},
 *     old_record: {...変更前の行...} }
 *
 * 保護：
 * 共有シークレット（環境変数 ORDER_WEBHOOK_SECRET）を
 * リクエストヘッダー x-order-webhook-secret で照合する。
 * Supabase 側の Webhook 設定でも同じ値をヘッダーに入れること。
 *
 * 送信条件：
 * - status が shipped へ「変わった」時だけ送る
 *   （old_record.status が shipped の場合は送信済みとみなして送らない）
 * - 配送会社と追跡番号が入っていること
 *
 * 環境変数（ORDER_WEBHOOK_SECRET / RESEND_API_KEY）が未設定の間は
 * 200 { sent: false, configured: false } を返し、何もしない。
 * 送信元は ORDER_MAIL_FROM（未設定時は TERASKA の Gmail を名乗る）。
 */

const crypto = require("node:crypto");

/* 配送会社の追跡ページURLを作る（order-lookup と同じロジック） */
function trackingUrl(carrier, trackingNumber) {
  if (!carrier || !trackingNumber) return null;
  const num = encodeURIComponent(trackingNumber);
  if (carrier.includes("ヤマト") || carrier.includes("クロネコ")) {
    return `https://jizen.kuronekoyamato.co.jp/jizen/servlet/crjz.b.NQ0010?id=${num}`;
  }
  if (carrier.includes("佐川")) {
    return `https://k2k.sagawa-exp.co.jp/p/web/okurijosearch.do?okurijoNo=${num}`;
  }
  if (carrier.includes("郵便") || carrier.includes("ゆうパック")) {
    return `https://trackings.post.japanpost.jp/services/srv/search/direct?locale=ja&reqCodeNo1=${num}`;
  }
  return null;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (req.body && typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  if (chunks.length === 0) return null;
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

/* タイミング攻撃を避けた文字列の一致確認 */
function secretMatches(provided, expected) {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/*
 * Resend API でメールを送る（stripe-webhook と同じ送信仕様）。
 * 呼び出し前に RESEND_API_KEY の存在確認は済んでいる前提。
 */
async function sendMail({ to, subject, text }) {
  const from =
    process.env.ORDER_MAIL_FROM || "TERASKA <teraska.fukui@gmail.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, text }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend send failed: ${res.status} ${body}`);
  }
  return true;
}

/* 発送メール（文面の正本：注文メールテンプレート_2026-11-29.md） */
function buildShippedMail(record) {
  const greeting = record.customer_name
    ? `${record.customer_name} 様`
    : "お客様";
  const url = trackingUrl(record.carrier, record.tracking_number);
  const trackingBlock = url
    ? `
配送状況は、配送会社の追跡ページで確認できます。
${url}
`
    : "";
  const subject = `商品を発送しました（注文番号：${record.order_number}）`;
  const text = `${greeting}

TERASKA にご注文いただいた商品を発送しました。

■ 発送内容
注文番号：${record.order_number}
商品：${record.product_name}
配送会社：${record.carrier}
追跡番号：${record.tracking_number}
${trackingBlock}
注文照会ページでも、追跡番号を確認できます。
https://teraska.jp/order

■ 到着後のお願い
商品に不良・破損・品違いがあった場合は、到着後7日以内に
このメールへの返信でご連絡ください。修理・交換・返金で対応します。

組み立てで分からないことがあれば、お気軽にお問い合わせください。
自分で作る時間も含めて、楽しんでいただければ嬉しいです。

TERASKA
メール：teraska.fukui@gmail.com
サイト：https://teraska.jp
`;
  return { subject, text };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }

  const webhookSecret = process.env.ORDER_WEBHOOK_SECRET;
  const resendKey = process.env.RESEND_API_KEY;

  // 未接続の間は安全に 200 を返す（認証も送信もしない）
  if (!webhookSecret || !resendKey) {
    console.log(
      "[order-shipped] 環境変数が未設定のため、送信せずに終了します"
    );
    res.status(200).json({ sent: false, configured: false });
    return;
  }

  const provided = req.headers["x-order-webhook-secret"];
  if (!provided || !secretMatches(String(provided), webhookSecret)) {
    console.error("[order-shipped] シークレットが一致しません");
    res.status(401).json({ error: "unauthorized" });
    return;
  }

  const body = await readJsonBody(req);
  const record = body && body.record ? body.record : null;
  const oldRecord = body && body.old_record ? body.old_record : null;
  if (!record) {
    res.status(400).json({ error: "missing_record" });
    return;
  }

  // shipped への遷移の時だけ送る
  if (record.status !== "shipped") {
    res.status(200).json({ sent: false, reason: "not_shipped" });
    return;
  }
  if (oldRecord && oldRecord.status === "shipped") {
    res.status(200).json({ sent: false, reason: "already_shipped" });
    return;
  }
  if (!record.email) {
    res.status(200).json({ sent: false, reason: "no_email" });
    return;
  }
  if (!record.carrier || !record.tracking_number) {
    res.status(200).json({ sent: false, reason: "missing_shipping_info" });
    return;
  }

  try {
    const mail = buildShippedMail(record);
    await sendMail({ to: record.email, ...mail });
    console.log(
      `[order-shipped] 発送メールを送信しました: ${record.order_number}`
    );
    res.status(200).json({ sent: true, order_number: record.order_number });
  } catch (err) {
    console.error("[order-shipped] 発送メールの送信に失敗しました:", err);
    // 500 を返して Supabase 側の Webhook ログに失敗を残す
    res.status(500).json({ sent: false, error: "send_failed" });
  }
};

/*
 * 注文照会 API（Vercel Function）
 *
 * 静的エクスポートでは Next の Route Handler が使えないため、
 * Webhook 受け口と同じくリポジトリ直下の api/ に分離している。
 *
 * 照会条件は「注文番号＋メールアドレス」の両方一致。
 * Supabase へは service role キーでサーバー側からのみアクセスし、
 * ブラウザに鍵は渡さない。返すのは照会表示に必要な項目だけ。
 *
 * 環境変数（SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY）が未設定の間は
 * 503 { error: "not_configured" } を返し、ページ側は
 * 「注文照会は販売開始後にご利用いただけます」と表示する。
 */

/* 配送会社の追跡ページURLを作る */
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

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    res.status(503).json({ error: "not_configured" });
    return;
  }

  const body = await readJsonBody(req);
  const orderNumber = (body && body.orderNumber ? String(body.orderNumber) : "")
    .trim()
    .toUpperCase();
  const email = (body && body.email ? String(body.email) : "")
    .trim()
    .toLowerCase();
  if (!orderNumber || !email) {
    res.status(400).json({ error: "missing_fields" });
    return;
  }

  const params = new URLSearchParams({
    select:
      "order_number,product_name,amount,currency,status,carrier,tracking_number,created_at,shipped_at",
    order_number: `eq.${orderNumber}`,
    email: `eq.${email}`,
    limit: "1",
  });

  let rows;
  try {
    const headers = { apikey: supabaseKey };
    // 新形式キー（sb_secret_〜）は JWT ではないため、Bearer に入れると
    // PostgREST が拒否する。従来の JWT 形式キー（eyJ〜）の時だけ付ける
    if (supabaseKey.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${supabaseKey}`;
    }
    const r = await fetch(`${supabaseUrl}/rest/v1/orders?${params.toString()}`, {
      headers,
    });
    if (!r.ok) throw new Error(`Supabase query failed: ${r.status}`);
    rows = await r.json();
  } catch (err) {
    console.error("[order-lookup] 照会に失敗しました:", err);
    res.status(500).json({ error: "lookup_failed" });
    return;
  }

  if (!Array.isArray(rows) || rows.length === 0) {
    res.status(404).json({ error: "not_found" });
    return;
  }

  const order = rows[0];
  res.status(200).json({
    order: {
      ...order,
      tracking_url: trackingUrl(order.carrier, order.tracking_number),
    },
  });
};

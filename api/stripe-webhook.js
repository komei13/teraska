/*
 * Stripe Webhook 受け口（Vercel Function）
 *
 * 配置場所について：
 * このサイトは Next.js の静的エクスポート（output: 'export'）であり、
 * リクエスト内容を読む Route Handler / API Routes は使えない
 * （node_modules/next/dist/docs/01-app/02-guides/static-exports.md の
 * Unsupported Features を参照）。
 * そのため Webhook 受け口は Next の外（リポジトリ直下の api/）に置き、
 * Vercel が静的サイトとは別に Serverless Function としてデプロイする。
 *
 * 処理の流れ：
 * 1. Stripe の署名を検証する（STRIPE_WEBHOOK_SECRET）
 * 2. checkout.session.completed（支払い完了）だけを注文として
 *    Supabase の orders テーブルに記録する
 *    （SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY、REST API 経由）
 * 3. 環境変数が未設定の間は、検証・記録をせずログだけ残して 200 を返す
 *    （Stripe ダッシュボードへのエンドポイント登録は接続作業時に行う）
 */

const crypto = require("node:crypto");

// Stripe の署名検証には加工前のリクエストボディが必要なため、
// Vercel の自動ボディパースを無効化して生ボディを読む
module.exports.config = {
  api: { bodyParser: false },
};

const SIGNATURE_TOLERANCE_SEC = 300; // 署名の有効期限は5分

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) =>
      chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk)
    );
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

/* Stripe-Signature ヘッダ（t=...,v1=...）を HMAC-SHA256 で検証する */
function verifyStripeSignature(rawBody, signatureHeader, secret) {
  if (!signatureHeader) return false;
  let timestamp = null;
  const signatures = [];
  for (const part of signatureHeader.split(",")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key === "t") timestamp = value;
    if (key === "v1") signatures.push(value);
  }
  if (!timestamp || signatures.length === 0) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return false;
  if (Math.abs(Date.now() / 1000 - ts) > SIGNATURE_TOLERANCE_SEC) return false;

  const signedPayload = `${timestamp}.${rawBody.toString("utf8")}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(signedPayload, "utf8")
    .digest("hex");
  const expectedBuf = Buffer.from(expected, "utf8");
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, "utf8");
    return (
      sigBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(sigBuf, expectedBuf)
    );
  });
}

/* 注文番号：TSK-YYYYMMDD-XXXXXX（日付は日本時間、末尾はセッションIDのハッシュ） */
function makeOrderNumber(session) {
  const jst = new Date(session.created * 1000 + 9 * 3600 * 1000);
  const ymd =
    `${jst.getUTCFullYear()}` +
    String(jst.getUTCMonth() + 1).padStart(2, "0") +
    String(jst.getUTCDate()).padStart(2, "0");
  const suffix = crypto
    .createHash("sha256")
    .update(session.id)
    .digest("hex")
    .slice(0, 6)
    .toUpperCase();
  return `TSK-${ymd}-${suffix}`;
}

/* Stripe の住所オブジェクトを日本の表記に整える */
function formatAddress(address) {
  if (!address) return null;
  const parts = [];
  if (address.postal_code) parts.push(`〒${address.postal_code}`);
  const line = [address.state, address.city, address.line1, address.line2]
    .filter(Boolean)
    .join(" ");
  if (line) parts.push(line);
  return parts.length > 0 ? parts.join(" ") : null;
}

/*
 * 商品名の解決：
 * STRIPE_SECRET_KEY があれば明細（line_items）から正式名称を取得する。
 * なければ決済リンクのメタデータ、それも無ければ現在の決済リンクの
 * 商品名（TERASKA BASE 2 専用リンク）にフォールバックする。
 */
async function resolveProductName(session) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (secretKey) {
    try {
      const res = await fetch(
        `https://api.stripe.com/v1/checkout/sessions/${session.id}/line_items?limit=10`,
        { headers: { Authorization: `Bearer ${secretKey}` } }
      );
      if (res.ok) {
        const data = await res.json();
        const names = (data.data || [])
          .map((item) => item.description)
          .filter(Boolean);
        if (names.length > 0) return names.join("、");
      }
    } catch (err) {
      console.error("[stripe-webhook] line_items の取得に失敗:", err);
    }
  }
  if (session.metadata && session.metadata.product_name) {
    return session.metadata.product_name;
  }
  return "TERASKA BASE 2";
}

async function insertOrder(order) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const headers = {
    apikey: key,
    "Content-Type": "application/json",
    // Webhook の再送で二重登録しない（stripe_session_id の一意制約と併用）
    Prefer: "resolution=ignore-duplicates,return=minimal",
  };
  // 新形式キー（sb_secret_〜）は JWT ではないため、Bearer に入れると
  // PostgREST が拒否する。従来の JWT 形式キー（eyJ〜）の時だけ付ける
  if (key.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${key}`;
  }
  const res = await fetch(`${url}/rest/v1/orders`, {
    method: "POST",
    headers,
    body: JSON.stringify(order),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase insert failed: ${res.status} ${text}`);
  }
}

/* 金額を「199,000円」の表記にする */
function formatAmount(amount) {
  const n = typeof amount === "number" ? amount : 0;
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}円`;
}

const WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"];
const PRODUCTION_START_DAYS = 3; // 製作開始予定日は注文日の3日後

/* 製作開始予定日（注文日＋3日、日本時間）を「2026年12月3日（木）」形式にする */
function productionStartDate(sessionCreatedSec) {
  const jst = new Date(
    (sessionCreatedSec + PRODUCTION_START_DAYS * 86400) * 1000 +
      9 * 3600 * 1000
  );
  return (
    `${jst.getUTCFullYear()}年${jst.getUTCMonth() + 1}月${jst.getUTCDate()}日` +
    `（${WEEKDAYS_JA[jst.getUTCDay()]}）`
  );
}

/*
 * Resend API でメールを送る。
 * RESEND_API_KEY が未設定なら送信せず false を返す（ログのみ）。
 * 送信元は ORDER_MAIL_FROM（未設定時は TERASKA の Gmail を名乗る）。
 */
async function sendMail({ to, subject, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("[mail] RESEND_API_KEY 未設定のため送信をスキップします");
    return false;
  }
  const from =
    process.env.ORDER_MAIL_FROM || "TERASKA <teraska.fukui@gmail.com>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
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

/* 注文確認メール（文面の正本：注文メールテンプレート_2026-11-29.md） */
function buildConfirmationMail(order, sessionCreatedSec) {
  const greeting = order.customer_name
    ? `${order.customer_name} 様`
    : "お客様";
  const subject = `ご注文ありがとうございます（注文番号：${order.order_number}）`;
  const text = `${greeting}

このたびは TERASKA にご注文いただき、ありがとうございます。
以下の内容でご注文を承りました。

■ ご注文内容
注文番号：${order.order_number}
商品：${order.product_name}
金額：${formatAmount(order.amount)}（税込・送料込み）

■ 発送について
本製品は受注生産のため、注文確定後、1週間以内に発送いたします。
発送が完了しましたら、追跡番号をメールで改めてご連絡します。

■ 製作開始予定日とキャンセルについて
製作開始予定日：${productionStartDate(sessionCreatedSec)}
製作開始前であれば、キャンセル（全額返金）が可能です。
キャンセルをご希望の場合は、製作開始予定日までにこのメールへの返信でご連絡ください。
受注生産のため、製作開始後のキャンセル・返品は原則としてお受けできません。

■ 注文状況の確認
以下のページで、注文番号とメールアドレスを入力すると、
出荷準備中・発送済みなどの状況や、発送後の追跡番号を確認できます。
https://teraska.jp/order

ご不明な点がありましたら、このメールへの返信でお気軽にお問い合わせください。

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

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  // 未接続の間は安全に 200 を返す（検証も記録もしない）
  if (!webhookSecret || !supabaseUrl || !supabaseKey) {
    console.log(
      "[stripe-webhook] 環境変数が未設定のため、記録せずに終了します"
    );
    res.status(200).json({ received: true, configured: false });
    return;
  }

  const rawBody = await readRawBody(req);
  if (
    !verifyStripeSignature(
      rawBody,
      req.headers["stripe-signature"],
      webhookSecret
    )
  ) {
    console.error("[stripe-webhook] 署名検証に失敗しました");
    res.status(400).json({ error: "invalid_signature" });
    return;
  }

  let event;
  try {
    event = JSON.parse(rawBody.toString("utf8"));
  } catch {
    res.status(400).json({ error: "invalid_json" });
    return;
  }

  if (event.type !== "checkout.session.completed") {
    res.status(200).json({ received: true, ignored: event.type });
    return;
  }

  const session = event.data.object;
  // 支払いが完了したセッションだけを注文として記録する
  if (session.payment_status !== "paid") {
    res.status(200).json({ received: true, ignored: "not_paid" });
    return;
  }

  const customer = session.customer_details || {};
  const shipping =
    (session.collected_information &&
      session.collected_information.shipping_details) ||
    session.shipping_details ||
    null;

  const order = {
    order_number: makeOrderNumber(session),
    stripe_session_id: session.id,
    payment_intent_id:
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : null,
    email: customer.email ? customer.email.toLowerCase() : null,
    customer_name: customer.name || null,
    phone: customer.phone || null,
    shipping_name: shipping ? shipping.name || null : customer.name || null,
    shipping_address: formatAddress(
      shipping ? shipping.address : customer.address
    ),
    product_name: await resolveProductName(session),
    amount:
      typeof session.amount_total === "number" ? session.amount_total : 0,
    currency: session.currency || "jpy",
    status: "preparing",
  };

  try {
    await insertOrder(order);
    console.log(`[stripe-webhook] 注文を記録しました: ${order.order_number}`);
    // 注文確認メールを購入者へ送る。
    // 送信に失敗しても注文記録は完了しているため、Webhook 自体は
    // 成功として 200 を返す（メール失敗で Stripe に再送させない）
    if (order.email) {
      try {
        const mail = buildConfirmationMail(order, session.created);
        const sent = await sendMail({ to: order.email, ...mail });
        if (sent) {
          console.log(
            `[stripe-webhook] 注文確認メールを送信しました: ${order.order_number}`
          );
        }
      } catch (mailErr) {
        console.error(
          "[stripe-webhook] 注文確認メールの送信に失敗しました:",
          mailErr
        );
      }
    }
    res.status(200).json({ received: true, order_number: order.order_number });
  } catch (err) {
    console.error("[stripe-webhook] 注文の記録に失敗しました:", err);
    // 500 を返すと Stripe が再送する（冪等性は一意制約で担保）
    res.status(500).json({ error: "insert_failed" });
  }
};

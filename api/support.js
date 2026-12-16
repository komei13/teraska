/* 応援ボタン受け口（Vercel Function）。数は公開せず、GETはSUPPORT_ADMIN_TOKEN必須。
   Supabaseに support_votes(product text, created_at timestamptz default now()) が必要。
   env未設定/テーブル未作成時はログのみで202（フロント先行）。 */
const PRODUCTS = ["base-0.5","base-1","mute-s-low","mute-s-st","mute-s-high","mute-m-low","mute-m-st","mute-m-high","mute-l-low","mute-l-st","mute-l-high","mute-custom"];
module.exports = async (req, res) => {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (req.method === "POST") {
    const product = req.body && req.body.product;
    if (!PRODUCTS.includes(product)) return res.status(400).json({ error: "unknown product" });
    if (url && key) {
      const r = await fetch(`${url}/rest/v1/support_votes`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ product }) });
      if (!r.ok) console.log("support insert failed", r.status);
    } else console.log("support vote (no supabase env)", product);
    return res.status(202).json({ ok: true });
  }
  if (req.method === "GET") {
    if (!process.env.SUPPORT_ADMIN_TOKEN || req.headers["x-support-token"] !== process.env.SUPPORT_ADMIN_TOKEN) return res.status(401).json({ error: "unauthorized" });
    if (!url || !key) return res.status(503).json({ error: "supabase not configured" });
    const r = await fetch(`${url}/rest/v1/support_votes?select=product`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    const rows = await r.json(); const counts = {};
    for (const row of rows) counts[row.product] = (counts[row.product] || 0) + 1;
    return res.status(200).json({ counts });
  }
  return res.status(405).json({ error: "method not allowed" });
};

/*
 * 見積もりリスト（カート相当）の共通ロジック
 *
 * - 追加した製品・構成はブラウザの localStorage に保持する（静的サイトのためサーバーは使わない）
 * - 相談はメール（mailto）で行う：見積もり内容を件名・本文に入れたメール作成画面を開く
 * - TERASKA BASE 2 は価格確定済み（199,000円・税込・送料込み）で、Stripe決済リンクからそのまま購入できる
 * - それ以外の製品・構成の価格は「見積もり」と表記する
 */

export const BASE2_NAME = "TERASKA BASE 2";
/* 旧名称で保存されたリスト項目も BASE 2 として扱う */
export const BASE2_LEGACY_NAME = "防音ブース 2畳モデル";
export const BASE2_PRICE_NOTE = "199,000円（税込・送料込み）";
export const BASE2_BUY_URL =
  "https://buy.stripe.com/6oU7sNam86hbecGcTabII00";
export const CONTACT_EMAIL = "teraska.fukui@gmail.com";

export function isBase2Name(name: string) {
  return name === BASE2_NAME || name === BASE2_LEGACY_NAME;
}

/* 件名・本文を入れたメール作成画面（mailto）のリンクを作る */
export function mailtoUrl(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export type EstimateItem = {
  id: string;
  name: string;
  size: string;
  options: string[];
  summary: string[];
  priceNote: string;
  qty: number;
};

export type EstimateItemInput = Omit<EstimateItem, "id" | "qty">;

const LIST_KEY = "teraska.estimate.v1";
export const ESTIMATE_EVENT = "teraska-estimate-updated";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadEstimate(): EstimateItem[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (it): it is EstimateItem =>
        it && typeof it.name === "string" && typeof it.qty === "number"
    );
  } catch {
    return [];
  }
}

export function saveEstimate(items: EstimateItem[]) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(LIST_KEY, JSON.stringify(items));
  } catch {
    /* 保存できない環境では何もしない */
  }
  window.dispatchEvent(new Event(ESTIMATE_EVENT));
}

function sameItem(a: EstimateItemInput, b: EstimateItem) {
  return (
    a.name === b.name &&
    a.size === b.size &&
    a.options.join("\n") === b.options.join("\n") &&
    a.summary.join("\n") === b.summary.join("\n")
  );
}

export function addToEstimate(input: EstimateItemInput): EstimateItem[] {
  const items = loadEstimate();
  const found = items.find((it) => sameItem(input, it));
  if (found) {
    found.qty += 1;
  } else {
    items.push({
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      qty: 1,
    });
  }
  saveEstimate(items);
  return items;
}

export function estimateCount(items: EstimateItem[]) {
  return items.reduce((s, it) => s + it.qty, 0);
}

/* 相談メールの本文の形に整える */
export function formatItemBlock(it: EstimateItem): string {
  const lines: string[] = [];
  lines.push(`■ ${it.name} × ${it.qty}`);
  lines.push(`寸法：${it.size}`);
  if (it.options.length > 0) {
    lines.push(`オプション：${it.options.join("、")}`);
  }
  for (const s of it.summary) {
    lines.push(`・${s}`);
  }
  lines.push(`価格：${it.priceNote}`);
  return lines.join("\n");
}

export function formatEstimateText(items: EstimateItem[]): string {
  const blocks = items.map(formatItemBlock).join("\n\n");
  return `以下の内容で、見積もり・相談をお願いします。\n\n${blocks}\n\n（ここから下に、置きたい場所や使い方などのご相談があればご記入ください）\n`;
}

export function formatConsultText(
  heading: string,
  item: EstimateItemInput
): string {
  const block = formatItemBlock({ ...item, id: "draft", qty: 1 });
  return `${heading}\n\n${block}\n\n（ここから下に、置きたい場所や使い方などのご相談があればご記入ください）\n`;
}

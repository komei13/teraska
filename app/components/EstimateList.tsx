"use client";

import { useEffect, useState} from "react";
import Link from "next/link";
import {
BASE2_BUY_URL,
formatEstimateText,
isBase2Name,
loadEstimate,
mailtoUrl,
saveEstimate,
type EstimateItem,
} from "./estimate";

/*
* 見積もりリスト画面
* 項目の数量変更・削除と、出口として
* - TERASKA BASE 2 の購入（Stripe決済リンク）
* - メールで相談する（見積もり内容を本文に入れたメール作成画面を開く）
*/
export default function EstimateList() {
const [items, setItems] = useState<EstimateItem[]>([]);
const [loaded, setLoaded] = useState(false);

useEffect(() => {
setItems(loadEstimate());
setLoaded(true);
}, []);

const update = (next: EstimateItem[]) => {
setItems(next);
saveEstimate(next);
};

const changeQty = (id: string, delta: number) => {
update(
items
.map((it) => (it.id === id? {...it, qty: it.qty + delta}: it))
.filter((it) => it.qty > 0)
);
};

const removeItem = (id: string) => {
update(items.filter((it) => it.id!== id));
};

const clearAll = () => update([]);

const hasBase2 = items.some((it) => isBase2Name(it.name));
const mailHref = mailtoUrl(
"見積もり・相談",
formatEstimateText(items)
);

if (!loaded) {
return <p className="est-loading">読み込み中です…</p>;
}

if (items.length === 0) {
return (
<div className="est-empty">
<p>見積もりリストはまだ空です。</p>
<p>
製品カードやコンフィギュレーターの「見積もりに追加」から、気になる製品や構成を入れられます。
</p>
<p>
<Link href="/booth" className="cta">
製品ラインアップを見る
</Link>{" "}
<Link href="/contact" className="more">
［Q&A・メールで相談する →］
</Link>
</p>
</div>
);
}

return (
<div>
<div className="est-list">
{items.map((it) => (
<article className="est-item" key={it.id}>
<div className="est-item-main">
<h2>{isBase2Name(it.name)? "TERASKA BASE 2": it.name}</h2>
<p className="est-size">寸法：{it.size}</p>
{it.options.length > 0 && (
<p className="est-options">
オプション：{it.options.join("、")}
</p>
)}
{it.summary.length > 0 && (
<ul className="est-summary">
{it.summary.map((s) => (
<li key={s}>{s}</li>
))}
</ul>
)}
<p className="est-price">
価格：
{isBase2Name(it.name)
? "199,000円（税込・送料込み）"
: it.priceNote}
</p>
{isBase2Name(it.name) && (
<p>
<a
href={BASE2_BUY_URL}
target="_blank"
rel="noopener noreferrer"
className="cta cta-pop"
>
購入する
</a>
</p>
)}
</div>
<div className="est-item-side">
<div className="est-qty" aria-label={`${it.name}の数量`}>
<button
type="button"
onClick={() => changeQty(it.id, -1)}
aria-label="数量を減らす"
>
−
</button>
<span>{it.qty}</span>
<button
type="button"
onClick={() => changeQty(it.id, 1)}
aria-label="数量を増やす"
>
＋
</button>
</div>
<button
type="button"
className="est-remove"
onClick={() => removeItem(it.id)}
>
削除
</button>
</div>
</article>
))}
</div>

<p className="est-note">
TERASKA BASE
2は199,000円（税込・送料込み）で、そのまま購入できます。その他の製品・構成は個別見積もりです。内容はこのブラウザにだけ保存されます。
</p>

<div className="est-actions">
{hasBase2 && (
<a
href={BASE2_BUY_URL}
target="_blank"
rel="noopener noreferrer"
className="cta cta-pop"
>
TERASKA BASE 2を購入する
</a>
)}
<a href={mailHref} className="cta">
メールで相談する
</a>
<button type="button" className="est-clear" onClick={clearAll}>
リストを空にする
</button>
</div>
<p>
<Link href="/booth" className="more">
［製品ラインアップに戻る →］
</Link>
</p>
</div>
);
}

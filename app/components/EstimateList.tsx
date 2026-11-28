"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  formatEstimateText,
  loadEstimate,
  saveEstimate,
  setConsultDraft,
  type EstimateItem,
} from "./estimate";

/*
 * 見積もりリスト画面
 * 項目の数量変更・削除と、「この内容で問い合わせる」（フォームへ本文を引き継ぐ）
 */
export default function EstimateList() {
  const router = useRouter();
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
        .map((it) => (it.id === id ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  };

  const removeItem = (id: string) => {
    update(items.filter((it) => it.id !== id));
  };

  const clearAll = () => update([]);

  const consult = () => {
    setConsultDraft(formatEstimateText(items));
    router.push("/contact");
  };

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
            ［リストなしで問い合わせる →］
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
              <h2>{it.name}</h2>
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
              <p className="est-price">価格：{it.priceNote}</p>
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
        価格は、2畳モデルの目安（199,000円〜）以外は個別見積もりです。内容はこのブラウザにだけ保存され、送信はされません。
      </p>

      <div className="est-actions">
        <button type="button" className="cta cta-pop" onClick={consult}>
          この内容で問い合わせる
        </button>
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

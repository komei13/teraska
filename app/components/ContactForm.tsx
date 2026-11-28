"use client";

import { useEffect, useState } from "react";
import {
  consumeConsultDraft,
  formatEstimateText,
  loadEstimate,
} from "./estimate";

/*
 * 問い合わせフォーム
 *
 * 送信方式は従来どおり（フォームは準備中・送信機能なし）。
 * 見積もりリストやコンフィギュレーターから進んできた場合は、
 * 本文にその内容を自動で入れた状態にする。
 */
export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const draft = consumeConsultDraft();
    if (draft) {
      setMessage(draft);
      setPrefilled(true);
      return;
    }
    const items = loadEstimate();
    if (items.length > 0) {
      setMessage(formatEstimateText(items));
      setPrefilled(true);
    }
  }, []);

  return (
    <>
      <div className="note">
        このフォームは準備中です。送信機能はまだ実装されていないため、入力しても送信されません。
      </div>

      {prefilled && (
        <p className="contact-prefill-note">
          見積もりリスト／コンフィギュレーターの内容を本文に入れています。内容は自由に書き換えられます。
        </p>
      )}

      <form className="contact-form" aria-label="問い合わせフォーム（準備中）">
        <label htmlFor="name">お名前</label>
        <input id="name" name="name" type="text" placeholder="例：山田 太郎" />

        <label htmlFor="email">メールアドレス</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="例：example@example.jp"
        />

        <label htmlFor="topic">お問い合わせの種類</label>
        <select id="topic" name="topic" defaultValue="estimate">
          <option value="estimate">見積もり相談</option>
          <option value="product">製品について</option>
          <option value="exhibition">展示について</option>
          <option value="other">その他</option>
        </select>

        <label htmlFor="message">お問い合わせ内容</label>
        <textarea
          id="message"
          name="message"
          placeholder="ご相談の内容をご記入ください"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="button" disabled>
          送信する（準備中）
        </button>
      </form>
    </>
  );
}

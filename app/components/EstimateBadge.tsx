"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ESTIMATE_EVENT, estimateCount, loadEstimate } from "./estimate";

/*
 * ヘッダー内の「見積もりリスト」リンク（件数バッジ付き）
 * localStorage の内容と連動して件数を更新する
 */
export default function EstimateBadge() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(estimateCount(loadEstimate()));
    update();
    window.addEventListener(ESTIMATE_EVENT, update);
    window.addEventListener("storage", update);
    window.addEventListener("focus", update);
    return () => {
      window.removeEventListener(ESTIMATE_EVENT, update);
      window.removeEventListener("storage", update);
      window.removeEventListener("focus", update);
    };
  }, []);

  return (
    <li className="nav-estimate">
      <Link href="/estimate">
        見積もりリスト
        {count > 0 && <span className="est-count">{count}</span>}
      </Link>
    </li>
  );
}

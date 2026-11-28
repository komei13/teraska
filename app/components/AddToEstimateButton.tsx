"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  addToEstimate,
  type EstimateItemInput,
} from "./estimate";

/*
 * 「見積もりに追加」ボタン
 * 追加すると、その場でフィードバック（追加済み表示＋リストへのリンク）を出す
 */
export default function AddToEstimateButton({
  item,
  label = "見積もりに追加",
}: {
  item: EstimateItemInput;
  label?: string;
}) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const onClick = () => {
    addToEstimate(item);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 4000);
  };

  return (
    <span className="add-est">
      <button
        type="button"
        className={added ? "add-est-btn added" : "add-est-btn"}
        onClick={onClick}
      >
        {added ? "追加しました" : label}
      </button>
      {added && (
        <Link href="/estimate" className="add-est-link">
          見積もりリストを見る →
        </Link>
      )}
    </span>
  );
}

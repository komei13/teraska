"use client";
import { useEffect, useState } from "react";
export default function SupportButton({ product }: { product: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => { setDone(localStorage.getItem(`support:${product}`) === "1"); }, [product]);
  async function vote() {
    if (done) return;
    setDone(true); localStorage.setItem(`support:${product}`, "1");
    try { await fetch("/api/support", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product }) }); } catch {}
  }
  return <button type="button" className="cta cta-ghost" onClick={vote} disabled={done}>{done ? "応援ありがとう！" : "欲しい！開発者を応援する"}</button>;
}

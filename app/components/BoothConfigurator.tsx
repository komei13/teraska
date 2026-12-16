"use client";
import { useMemo, useState } from "react";
/* TERASKAアルミフレームシステム カスタム・コンフィギュレーター（試作）
   90cm×X / 90cm×Y（X,Y>=1）。価格は仮計算（決済には繋がない）。
   フレーム色の倍率はメーカーズ仕入れ表を参照して確定する想定の仮値。 */
const LATCHES = [
  { key: "simple", name: "簡易ラッチ", price: 3000 },
  { key: "standard", name: "標準ラッチ", price: 12000 },
  { key: "premium", name: "高性能ラッチ", price: 30000 },
];
const COLORS = [
  { key: "silver", name: "シルバー", rate: 1 },
  { key: "black", name: "ブラック", rate: 1.1 },
  { key: "white", name: "ホワイト", rate: 1.1 },
];
const HANDLES = [
  { key: "standard", name: "標準取手", price: 3000 },
  { key: "bar", name: "バーハンドル", price: 8000 },
];
export default function BoothConfigurator() {
  const [x, setX] = useState(2); const [y, setY] = useState(2);
  const [vent, setVent] = useState(true); const [tap, setTap] = useState(true);
  const [light, setLight] = useState(true); const [door, setDoor] = useState(true);
  const [latch, setLatch] = useState("standard"); const [color, setColor] = useState("silver");
  const [handle, setHandle] = useState("standard"); const [absorb, setAbsorb] = useState(true);
  const [tool, setTool] = useState("simple");
  const calc = useMemo(() => {
    const wallPanels = 2 * (x + y); const ceilPanels = x * y;
    const frameBase = 12000 * (x + y) + 8000 * x * y;
    const rate = COLORS.find(c => c.key === color)?.rate ?? 1;
    let price = 60000 + frameBase * rate + 9000 * (wallPanels + ceilPanels);
    if (vent) price += 25000; if (tap) price += 3000; if (light) price += 6000;
    if (door) price += 25000 + (LATCHES.find(l => l.key === latch)?.price ?? 0) + (HANDLES.find(h => h.key === handle)?.price ?? 0);
    if (absorb) price += 12000 * x * y;
    price += tool === "pro" ? 3000 : 500;
    return { wallPanels, ceilPanels, price: Math.round(price / 1000) * 1000 };
  }, [x, y, vent, tap, light, door, latch, color, handle, absorb, tool]);
  const check = (label: string, v: boolean, set: (b: boolean) => void, desc: string) => (
    <label className="cfg-opt"><input type="checkbox" checked={v} onChange={e => set(e.target.checked)} /><span><strong>{label}</strong><small>{desc}</small></span></label>
  );
  const radio = (name: string, items: {key:string;name:string}[], v: string, set: (s:string)=>void) => (
    <div className="cfg-options">{items.map(i => <label key={i.key} className="cfg-opt"><input type="radio" name={name} checked={v===i.key} onChange={()=>set(i.key)} /><span><strong>{i.name}</strong></span></label>)}</div>
  );
  return (
    <div className="cfg"><div className="cfg-controls"><div className="cfg-panel">
      <h3>1. 部屋の大きさ（90cm単位）</h3>
      <p className="cfg-note">幅 90cm × X、奥行 90cm × Y（X・Yは1以上）。フレームとパネル数は自動で決まります。高さは180cm固定です。</p>
      <div className="cfg-custom">
        <label className="cfg-field-label">X（幅）<input type="number" min={1} max={6} value={x} onChange={e=>setX(Math.max(1,Number(e.target.value)||1))} /></label>
        <label className="cfg-field-label">Y（奥行）<input type="number" min={1} max={6} value={y} onChange={e=>setY(Math.max(1,Number(e.target.value)||1))} /></label>
      </div>
      <p>{90*x} × {90*y} × 高さ180cm／壁パネル{calc.wallPanels}枚＋天井パネル{calc.ceilPanels}枚</p>
      <h3>2. 設備</h3>
      <div className="cfg-options">
        {check("吸気・排気を追加", vent, setVent, "天井ボックスで吸気と排気を行います")}
        {check("電源タップを追加", tap, setTap, "室内にコンセントを持ち込みます")}
        {check("コンセント式ライト", light, setLight, "コンセントに挿すだけのライトです")}
        {check("ドアを追加", door, setDoor, "高さより少し小さいドアを自動で組み込みます。ドアなしは防音ボックス型になります")}
        {check("吸音材あり", absorb, setAbsorb, "室内の反響を抑えます")}
      </div>
      {door && <><h3>3. ラッチ（安い〜高い）</h3>{radio("latch", LATCHES, latch, setLatch)}
      <h3>4. 取手</h3>{radio("handle", HANDLES, handle, setHandle)}
      <p className="cfg-note">取手の周りは戸当たりが複雑な形になるため、取手を避ける形で戸当たりを作ります。</p></>}
      <h3>5. フレーム色（軽量タイプのみ）</h3>
      {radio("color", COLORS.map(c=>({key:c.key,name:`${c.name}（×${c.rate}・仮）`})), color, setColor)}
      <p className="cfg-note">色による倍率は仮値です。メーカーズの仕入れ表を参照して確定します。フレームは軽量タイプのみです。</p>
      <h3>6. 工具</h3>
      {radio("tool", [{key:"simple",name:"六角レンチ簡易工具"},{key:"pro",name:"しっかりした工具"}], tool, setTool)}
      <div className="cfg-price-box"><span className="cfg-price-label">仮計算価格（税込目安）</span>
      <span className="cfg-price">{calc.price.toLocaleString("ja-JP")}円</span>
      <p className="cfg-price-note">※仮計算です。決済は繋がっていません。正式価格は相談時に確定します。</p></div>
    </div></div></div>
  );
}

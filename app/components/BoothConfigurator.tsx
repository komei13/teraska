"use client";
import { useMemo, useState } from "react";
/* TERASKAアルミフレームシステム カスタムUI（試作）
   牛丼を頼む感覚で：おすすめの完成形から始めて、大きさ（並盛→大盛り）と
   トッピング（設備）を選ぶと、その場で合計が出る。こだわり詳細は折りたたみ。
   価格は仮計算（決済には繋がない）。フレーム色の倍率は仮値。 */
const LATCHES = [
  { key: "simple", name: "簡易ラッチ", desc: "軽く留める基本形", price: 3000 },
  { key: "standard", name: "標準ラッチ", desc: "おすすめ。しっかり閉まって気密が安定", price: 12000 },
  { key: "premium", name: "高性能ラッチ", desc: "閉まりの質感までこだわる人向け", price: 30000 },
];
const COLORS = [
  { key: "silver", name: "シルバー", rate: 1 },
  { key: "black", name: "ブラック", rate: 1.1 },
  { key: "white", name: "ホワイト", rate: 1.1 },
];
const HANDLES = [
  { key: "standard", name: "標準取手", desc: "基本の取手", price: 3000 },
  { key: "bar", name: "バーハンドル", desc: "握りやすいバー型", price: 8000 },
];
const SIZES = [
  { key: "s", name: "小盛り", sub: "90 × 90cm", x: 1, y: 1 },
  { key: "m", name: "並盛り BASE 1", sub: "90 × 180cm・1畳", x: 1, y: 2 },
  { key: "l", name: "大盛り BASE 2", sub: "180 × 180cm・2畳", x: 2, y: 2 },
];
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const diff = (n: number) => (n === 0 ? "±0円" : n > 0 ? `+${yen(n)}` : `−${yen(-n)}`);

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
    return { wallPanels, ceilPanels, frameBase, price: Math.round(price / 1000) * 1000 };
  }, [x, y, vent, tap, light, door, latch, color, handle, absorb, tool]);

  const sizeKey = SIZES.find(s => s.x === x && s.y === y)?.key ?? "custom";
  const toppings = [
    { label: "吸気・排気", desc: "天井ボックスで空気を入れ替える。長く入るなら必須", price: 25000, v: vent, set: setVent },
    { label: "ドア", desc: "外すと被せるだけの防音ボックス型になる", price: 25000, v: door, set: setDoor },
    { label: "吸音材", desc: "室内の反響を抑えて、音が締まる", price: 12000 * x * y, v: absorb, set: setAbsorb },
    { label: "コンセント式ライト", desc: "挿すだけ。電気工事なしで明るく", price: 6000, v: light, set: setLight },
    { label: "電源タップ", desc: "室内にコンセントを持ち込む", price: 3000, v: tap, set: setTap },
  ];
  const summary = [
    `${90 * x}×${90 * y}×高さ180cm`,
    ...toppings.filter(t => t.v).map(t => t.label),
    door ? LATCHES.find(l => l.key === latch)?.name : null,
    COLORS.find(c => c.key === color)?.name,
  ].filter(Boolean).join("／");
  const mailBody = encodeURIComponent(`この構成で相談したいです。\n${summary}\n仮計算：${yen(calc.price)}（税込目安）`);
  const stepper = (label: string, v: number, set: (n: number) => void) => (
    <div className="cfg-stepper">
      <span>{label}</span>
      <button type="button" aria-label={`${label}を減らす`} onClick={() => set(Math.max(1, v - 1))}>−</button>
      <strong>{90 * v}cm</strong>
      <button type="button" aria-label={`${label}を増やす`} onClick={() => set(Math.min(6, v + 1))}>＋</button>
    </div>
  );
  const radioRow = (name: string, items: { key: string; name: string; desc?: string; priceLabel: string }[], v: string, set: (s: string) => void) => (
    <div className="cfg-options">{items.map(i => (
      <label key={i.key} className={`cfg-opt${v === i.key ? " cfg-opt-on" : ""}`}>
        <input type="radio" name={name} checked={v === i.key} onChange={() => set(i.key)} />
        <span className="cfg-opt-main"><strong>{i.name}</strong>{i.desc && <small>{i.desc}</small>}</span>
        <span className="cfg-opt-price">{i.priceLabel}</span>
      </label>))}</div>
  );
  return (
    <div className="cfg"><div className="cfg-controls"><div className="cfg-panel">
      <p className="cfg-lead">まずは<strong>おすすめの完成形（大盛り BASE 2・全部入り）</strong>から始まります。そのまま相談してもいいし、牛丼を頼むみたいに大きさを変えたり、トッピングを足したり外したりしてみてください。合計はその場で出ます。</p>

      <h3>1. 大きさを選ぶ</h3>
      <div className="cfg-sizes">
        {SIZES.map(s => (
          <button key={s.key} type="button" className={`cfg-size-card${sizeKey === s.key ? " cfg-opt-on" : ""}`}
            onClick={() => { setX(s.x); setY(s.y); }}>
            <strong>{s.name}{s.key === "l" && <span className="pop-badge">おすすめ</span>}</strong>
            <small>{s.sub}</small>
          </button>
        ))}
      </div>
      <div className="cfg-custom">
        {stepper("幅", x, setX)}
        {stepper("奥行", y, setY)}
      </div>
      <p className="cfg-note">{90 * x} × {90 * y} × 高さ180cm／壁パネル{calc.wallPanels}枚＋天井パネル{calc.ceilPanels}枚。90cm単位で、フレームとパネル数は自動で決まります。</p>

      <h3>2. トッピング（設備）</h3>
      <div className="cfg-options">
        {toppings.map(t => (
          <label key={t.label} className={`cfg-opt${t.v ? " cfg-opt-on" : ""}`}>
            <input type="checkbox" checked={t.v} onChange={e => t.set(e.target.checked)} />
            <span className="cfg-opt-main"><strong>{t.label}</strong><small>{t.desc}</small></span>
            <span className="cfg-opt-price">+{yen(t.price)}</span>
          </label>
        ))}
      </div>

      <details className="cfg-details">
        <summary>3. こだわり詳細（ラッチ・取手・色・工具）</summary>
        {door ? <>
          <h4>ラッチ</h4>
          {radioRow("latch", LATCHES.map(l => ({ ...l, priceLabel: diff(l.price - 12000) })), latch, setLatch)}
          <h4>取手</h4>
          {radioRow("handle", HANDLES.map(h => ({ ...h, priceLabel: diff(h.price - 3000) })), handle, setHandle)}
        </> : <p className="cfg-note">ドアなし（防音ボックス型）なので、ラッチと取手は付きません。</p>}
        <h4>フレーム色（軽量タイプのみ・価格差は仮）</h4>
        {radioRow("color", COLORS.map(c => ({ key: c.key, name: c.name, priceLabel: diff(Math.round(calc.frameBase * (c.rate - 1))) })), color, setColor)}
        <h4>工具</h4>
        {radioRow("tool", [
          { key: "simple", name: "六角レンチ簡易工具", desc: "組立はこれで足ります", priceLabel: "±0円" },
          { key: "pro", name: "しっかりした工具", desc: "何回も組み直す人向け", priceLabel: "+2,500円" },
        ], tool, setTool)}
      </details>

      <div className="cfg-total">
        <div className="cfg-total-main">
          <span className="cfg-price-label">こちらで</span>
          <span className="cfg-price">{yen(calc.price)}</span>
          <span className="cfg-total-unit">（税込目安・仮計算）</span>
        </div>
        <p className="cfg-summary">{summary}</p>
        <p className="cfg-price-note">※仮計算です。決済は繋がっていません。正式価格は相談時に確定します。</p>
        <p><a className="cta" href={`mailto:teraska.fukui@gmail.com?subject=${encodeURIComponent("構成の相談")}&body=${mailBody}`}>この構成で相談する</a></p>
      </div>
    </div></div></div>
  );
}

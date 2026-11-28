"use client";

import { useMemo, useState } from "react";
import AddToEstimateButton from "./AddToEstimateButton";
import ConsultButton from "./ConsultButton";
import {
  formatConsultText,
  type EstimateItemInput,
} from "./estimate";

/*
 * 防音ブース・コンフィギュレーター（試作）
 *
 * 2つのコンフィギュレーターをタブで切り替える：
 * - カスタム防音室：ドアあり。モデル（2畳／1畳／カスタム寸法）と
 *   オプション（換気扇・照明・長板・机）を選ぶと、図と構成に反映される
 * - カスタム防音ボックス：ドアなし・被せるカバー型。幅・奥行・高さを
 *   スライダーで選ぶ（基準は 60×60×60cm）
 *
 * 計算ルール（本人の確定事項に基づく）：
 * - カスタム防音室の寸法は、大判パネル1枚（900mm）単位で選ぶ：
 *   幅・奥行は900／1800／2700mmの3択、高さは1800mm固定。自由なmm入力は受けない
 * - 壁パネルは辺ごとに900mm幅で割り付ける（2畳＝壁8枚＋天井2枚）
 * - ジョイント個数は、2畳モデル（壁8枚）＝約30個を基準に壁パネル枚数から換算
 * - アルミフレームは長さのみ積算（単価はページに表示しない）
 * - 石膏ボードはサブロク板（910×1820mm）をTERASKA側でカットして発送する前提
 * - 価格表示は最小限：確定しているのは TERASKA BASE 2（2畳）199,000円（税込・送料込み）のみ。他は「見積もり」
 */

const MAX_PANEL = 900; // パネル1枚の最大幅（mm）
const SIZE_STEPS = [900, 1800, 2700] as const; // カスタム寸法の選択肢（大判パネル1枚＝900mm単位）
const BOARD_W = 910; // サブロク板の幅（mm）
const BOARD_H = 1820; // サブロク板の長さ（mm）
const STD_HEIGHT = 1800; // 標準モデルの高さ（仮置き：サブロク板から割り出せる高さ）
const DOOR_W = 900; // 立面図のドア幅（仮置き：2モジュール分）
const PRICE_2TATAMI = 199000;

function splitRun(run: number) {
  const n = Math.max(1, Math.ceil(run / MAX_PANEL));
  return { n, panel: run / n };
}

function boardsForPanel(w: number, h: number) {
  const a = Math.ceil(w / BOARD_W) * Math.ceil(h / BOARD_H);
  const b = Math.ceil(w / BOARD_H) * Math.ceil(h / BOARD_W);
  return Math.min(a, b);
}

function boardsForFace(w: number, h: number) {
  const r = splitRun(w);
  return r.n * boardsForPanel(r.panel, h);
}

function yen(v: number) {
  return v.toLocaleString("ja-JP");
}

function mm(v: number) {
  return v.toLocaleString("ja-JP");
}

/* ============ カスタム防音室 ============ */

type ModelKey = "m2" | "m1" | "custom";

const MODELS: {
  key: ModelKey;
  name: string;
  sub: string;
  w: number;
  d: number;
  h: number;
}[] = [
  { key: "m2", name: "TERASKA BASE 2", sub: "2畳・標準／おすすめ（1800 × 1800mm）", w: 1800, d: 1800, h: STD_HEIGHT },
  { key: "m1", name: "1畳モデル", sub: "一人用の集中スペース（900 × 1800mm）", w: 900, d: 1800, h: STD_HEIGHT },
  { key: "custom", name: "カスタム寸法", sub: "幅・奥行を900mm単位で選ぶ（高さ1800mm固定）", w: 1800, d: 1800, h: STD_HEIGHT },
];

function RoomConfigurator() {
  const [model, setModel] = useState<ModelKey>("m2");
  const [sizeW, setSizeW] = useState<number>(1800);
  const [sizeD, setSizeD] = useState<number>(1800);
  const [optFan, setOptFan] = useState(false);
  const [optLight, setOptLight] = useState(false);
  const [optLongBoard, setOptLongBoard] = useState(false);
  const [optDesk, setOptDesk] = useState(false);

  const calc = useMemo(() => {
    const base = MODELS.find((m) => m.key === model) ?? MODELS[0];
    const W = model === "custom" ? sizeW : base.w;
    const D = model === "custom" ? sizeD : base.d;
    const H = STD_HEIGHT;

    const runs = [W, D, W, D].map(splitRun);
    const wallPanels = runs.reduce((s, r) => s + r.n, 0);
    const ceil = splitRun(W);
    const ceilPanels = ceil.n;
    const joints = Math.round((30 * wallPanels) / 8);

    const posts = wallPanels * H;
    const rails = 4 * (W + D);
    const ceilMembers = (ceilPanels - 1) * D;
    const frameTotal = posts + rails + ceilMembers;

    let boards = 0;
    for (const r of runs) {
      boards += r.n * boardsForPanel(r.panel, H);
    }
    for (let i = 0; i < ceilPanels; i++) {
      boards += boardsForPanel(ceil.panel, D);
    }

    const tatami = W * D / 1_000_000 / 1.62;
    return { W, D, H, runs, wallPanels, ceilPanels, joints, frameTotal, boards, tatami };
  }, [model, sizeW, sizeD]);

  const { W, D, H } = calc;

  const plan = useMemo(() => {
    const scale = Math.min(560 / W, 380 / D);
    const w = W * scale;
    const h = D * scale;
    const ox = (600 - w) / 2;
    const oy = (420 - h) / 2;
    const gridX: number[] = [];
    for (let x = 900; x < W; x += 900) gridX.push(x);
    const gridY: number[] = [];
    for (let y = 900; y < D; y += 900) gridY.push(y);
    const doorW = Math.min(DOOR_W, W);
    // 机：奥の壁（上辺）に沿って置く想定。幅は部屋幅の55%、奥行600mm
    const deskW = W * 0.55;
    const deskD = Math.min(600, D * 0.4);
    return { w, h, ox, oy, scale, gridX, gridY, doorW, deskW, deskD };
  }, [W, D]);

  const elev = useMemo(() => {
    const scale = Math.min(560 / W, 380 / H);
    const w = W * scale;
    const h = H * scale;
    const ox = (600 - w) / 2;
    const oy = (420 - h) / 2;
    const seams: number[] = [];
    let acc = 0;
    const r = calc.runs[0];
    for (let i = 1; i < r.n; i++) {
      acc += r.panel;
      seams.push(acc);
    }
    const doorW = Math.min(DOOR_W, W) * scale;
    // 机：立面では右側に置く想定（天板高さ720mm、幅は部屋幅の45%）
    const deskW = w * 0.45;
    const deskTopY = oy + h - 720 * scale;
    return { w, h, ox, oy, scale, seams, doorW, deskW, deskTopY };
  }, [W, H, calc.runs]);

  const options = [
    { key: "fan", name: "換気扇", on: optFan, set: setOptFan, desc: "天井の換気ボックスに換気扇を足します" },
    { key: "light", name: "照明", on: optLight, set: setOptLight, desc: "天井の照明を用意します" },
    { key: "longboard", name: "長板", on: optLongBoard, set: setOptLongBoard, desc: "ドアまわりなどに使う長板を1枚追加します" },
    { key: "desk", name: "机", on: optDesk, set: setOptDesk, desc: "室内に置く机を用意します" },
  ] as const;

  // 見積もりリスト追加・問い合わせ引き継ぎ用の構成データ
  const estItem: EstimateItemInput = {
    name:
      model === "m2"
        ? "TERASKA BASE 2"
        : model === "m1"
          ? "防音ブース 1畳モデル"
          : "カスタム防音室",
    size: `${mm(W)} × ${mm(D)} × 高さ${mm(H)}mm`,
    options: [
      "ドア（入れ込み式）",
      "換気ボックス（天井）",
      ...options.filter((o) => o.on).map((o) => o.name),
    ],
    summary: [
      `壁パネル ${calc.wallPanels}枚`,
      `天井パネル ${calc.ceilPanels}枚`,
      `ジョイント材 約${calc.joints}個`,
      `アルミフレーム総長 約${(calc.frameTotal / 1000).toFixed(1)}m`,
      `石膏ボード サブロク板（910×1820mm）${calc.boards}枚（TERASKAでカットして発送）`,
    ],
    priceNote: model === "m2" ? "199,000円（税込・送料込み）" : "見積もり",
  };
  const consultText = formatConsultText(
    "コンフィギュレーターで選んだ構成について、相談をお願いします。",
    estItem
  );

  return (
    <div className="cfg">
      <div className="cfg-controls">
        <div className="cfg-panel">
          <h3>1. 大きさを選ぶ</h3>
          <div className="cfg-models" role="radiogroup" aria-label="モデル選択">
            {MODELS.map((m) => (
              <button
                key={m.key}
                type="button"
                role="radio"
                aria-checked={model === m.key}
                className={model === m.key ? "cfg-model active" : "cfg-model"}
                onClick={() => setModel(m.key)}
              >
                <span className="cfg-model-name">
                  {m.name}
                  {m.key === "m2" && <span className="pop-badge">おすすめ</span>}
                </span>
                <span className="cfg-model-sub">{m.sub}</span>
              </button>
            ))}
          </div>

          {model === "custom" && (
            <div className="cfg-custom">
              {(
                [
                  { key: "w", label: "幅", value: sizeW, set: setSizeW },
                  { key: "d", label: "奥行", value: sizeD, set: setSizeD },
                ] as const
              ).map((f) => (
                <div className="cfg-field" key={f.key}>
                  <span className="cfg-field-label">{f.label}</span>
                  <div
                    className="cfg-steps"
                    role="radiogroup"
                    aria-label={`${f.label}の選択（900mm単位）`}
                  >
                    {SIZE_STEPS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={f.value === s}
                        className={f.value === s ? "cfg-step active" : "cfg-step"}
                        onClick={() => f.set(s)}
                      >
                        {mm(s)}mm
                        <small>パネル{s / 900}枚分</small>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <p className="cfg-note">
                寸法は、大判パネル1枚（900mm）単位で選べます。高さは1,800mmで固定です。数字を入力する必要はありません。
              </p>
            </div>
          )}

          <h3>2. オプションを追加する</h3>
          <div className="cfg-options">
            {options.map((o) => (
              <label className="cfg-opt" key={o.key}>
                <input type="checkbox" checked={o.on} onChange={(e) => o.set(e.target.checked)} />
                <span>
                  <strong>{o.name}を追加</strong>
                  <small>{o.desc}</small>
                </span>
              </label>
            ))}
          </div>
          <p className="cfg-note">オプションは図と「この構成に入っているもの」に反映されます。金額は個別見積もりです。</p>
        </div>
      </div>

      <div className="cfg-result">
        <div className="cfg-chips" aria-label="この構成に入っているもの">
          <span className="cfg-chips-label">この構成に入っているもの：</span>
          <span className="chip on">ドア（入れ込み式）</span>
          <span className="chip on">換気ボックス（天井）</span>
          {optFan && <span className="chip on">換気扇</span>}
          {optLight && <span className="chip on">照明</span>}
          {optLongBoard && <span className="chip on">長板</span>}
          {optDesk && <span className="chip on">机</span>}
        </div>

        <div className="cfg-views">
          <figure className="cfg-view">
            <svg viewBox="0 0 600 420" role="img" aria-label="防音室の平面図イメージ">
              <rect x={plan.ox} y={plan.oy} width={plan.w} height={plan.h} className="cfg-room" />
              {plan.gridX.map((x) => (
                <line key={`gx${x}`} x1={plan.ox + x * plan.scale} y1={plan.oy} x2={plan.ox + x * plan.scale} y2={plan.oy + plan.h} className="cfg-grid" />
              ))}
              {plan.gridY.map((y) => (
                <line key={`gy${y}`} x1={plan.ox} y1={plan.oy + y * plan.scale} x2={plan.ox + plan.w} y2={plan.oy + y * plan.scale} className="cfg-grid" />
              ))}
              {optDesk && (
                <>
                  <rect
                    x={plan.ox + plan.w - plan.deskW * plan.scale - 8}
                    y={plan.oy + 8}
                    width={plan.deskW * plan.scale}
                    height={plan.deskD * plan.scale}
                    className="cfg-desk"
                  />
                  <text
                    x={plan.ox + plan.w - (plan.deskW * plan.scale) / 2 - 8}
                    y={plan.oy + 8 + (plan.deskD * plan.scale) / 2 + 5}
                    textAnchor="middle"
                    className="cfg-label cfg-label-desk"
                  >
                    机
                  </text>
                </>
              )}
              <rect x={plan.ox} y={plan.oy + plan.h - 5} width={plan.doorW * plan.scale} height={5} className="cfg-door" />
              <path
                d={`M ${plan.ox} ${plan.oy + plan.h} A ${plan.doorW * plan.scale} ${plan.doorW * plan.scale} 0 0 1 ${plan.ox + plan.doorW * plan.scale} ${plan.oy + plan.h - plan.doorW * plan.scale}`}
                className="cfg-door-swing"
              />
              <text x={plan.ox + 6} y={plan.oy + plan.h - 12} className="cfg-label">ドア</text>
              <text x={plan.ox + plan.w / 2} y={plan.oy + plan.h + 28} textAnchor="middle" className="cfg-dim">
                幅 {mm(W)}mm × 奥行 {mm(D)}mm
              </text>
            </svg>
            <figcaption>平面図（イメージ）{optDesk && "：机の位置も表示しています"}</figcaption>
          </figure>

          <figure className="cfg-view">
            <svg viewBox="0 0 600 420" role="img" aria-label="防音室の立面図イメージ">
              <rect x={elev.ox} y={elev.oy} width={elev.w} height={elev.h} className="cfg-room" />
              {elev.seams.map((x) => (
                <line key={`es${x}`} x1={elev.ox + x * elev.scale} y1={elev.oy} x2={elev.ox + x * elev.scale} y2={elev.oy + elev.h} className="cfg-seam-v" />
              ))}
              {/* 照明：天井のライトバー */}
              {optLight && (
                <rect x={elev.ox + elev.w * 0.38} y={elev.oy + 8} width={elev.w * 0.24} height={9} className="cfg-light" />
              )}
              {/* 換気扇：天井右のボックスとファン */}
              {optFan && (
                <g>
                  <rect x={elev.ox + elev.w - 74} y={elev.oy + 8} width={56} height={44} className="cfg-fan-box" />
                  <circle cx={elev.ox + elev.w - 46} cy={elev.oy + 30} r={13} className="cfg-fan" />
                  <text x={elev.ox + elev.w - 46} y={elev.oy + 68} textAnchor="middle" className="cfg-label cfg-label-small">換気扇</text>
                </g>
              )}
              {/* 長板：ドアの上に渡す長い板 */}
              {optLongBoard && (
                <rect x={elev.ox + 4} y={elev.oy + 22} width={elev.doorW + 36} height={10} className="cfg-longboard" />
              )}
              {optLongBoard && (
                <text x={elev.ox + 10} y={elev.oy + 16} className="cfg-label cfg-label-small">長板</text>
              )}
              {/* 机：立面の右側 */}
              {optDesk && (
                <g>
                  <rect x={elev.ox + elev.w - elev.deskW - 10} y={elev.deskTopY} width={elev.deskW} height={8} className="cfg-desk" />
                  <rect x={elev.ox + elev.w - elev.deskW - 4} y={elev.deskTopY + 8} width={7} height={elev.oy + elev.h - elev.deskTopY - 8} className="cfg-desk" />
                  <rect x={elev.ox + elev.w - 17} y={elev.deskTopY + 8} width={7} height={elev.oy + elev.h - elev.deskTopY - 8} className="cfg-desk" />
                  <text x={elev.ox + elev.w - elev.deskW / 2 - 10} y={elev.deskTopY - 8} textAnchor="middle" className="cfg-label cfg-label-desk">机</text>
                </g>
              )}
              <rect x={elev.ox} y={elev.oy + 6} width={elev.doorW} height={elev.h - 6} className="cfg-door-face" />
              <text x={elev.ox + elev.doorW / 2} y={elev.oy + elev.h / 2} textAnchor="middle" className="cfg-label">ドア</text>
              {optLight && (
                <text x={elev.ox + elev.w * 0.5} y={elev.oy + 34} textAnchor="middle" className="cfg-label cfg-label-small">照明</text>
              )}
              <text x={elev.ox + elev.w / 2} y={elev.oy + elev.h + 28} textAnchor="middle" className="cfg-dim">
                幅 {mm(W)}mm × 高さ {mm(H)}mm
              </text>
            </svg>
            <figcaption>立面図（イメージ）：選んだオプションが図に反映されます</figcaption>
          </figure>
        </div>

        <div className="cfg-summary">
          <p className="cfg-size">
            内寸イメージ：幅 {mm(W)} × 奥行 {mm(D)} × 高さ {mm(H)}mm（約{calc.tatami.toFixed(1)}畳）
          </p>
          <div className="table-scroll">
            <table className="spec-table cfg-table">
              <tbody>
                <tr><th>壁パネル</th><td>{calc.wallPanels}枚（石膏ボード）</td></tr>
                <tr><th>天井パネル</th><td>{calc.ceilPanels}枚</td></tr>
                <tr><th>ジョイント材</th><td>約{calc.joints}個</td></tr>
                <tr><th>ドア</th><td>入れ込み式 1式（ラッチ＋クランプで密着）</td></tr>
                <tr><th>アルミフレーム</th><td>総長 約{(calc.frameTotal / 1000).toFixed(1)}m（寸法に合わせてカット）</td></tr>
                <tr><th>石膏ボード</th><td>サブロク板（910×1820mm）{calc.boards}枚（TERASKAでカットして発送します）</td></tr>
                {optFan && <tr><th>換気扇（追加）</th><td>1台</td></tr>}
                {optLight && <tr><th>照明（追加）</th><td>1式</td></tr>}
                {optLongBoard && <tr><th>長板（追加）</th><td>1枚</td></tr>}
                {optDesk && <tr><th>机（追加）</th><td>1台</td></tr>}
              </tbody>
            </table>
          </div>

          <div className="cfg-price-box">
            {model === "m2" ? (
              <>
                <p className="cfg-price-label">価格（TERASKA BASE 2）</p>
                <p className="cfg-price">{yen(PRICE_2TATAMI)}円</p>
                <p className="cfg-price-note">税込・送料込みの価格です。オプションの追加分は、内容に合わせて個別に見積もりします。</p>
              </>
            ) : (
              <>
                <p className="cfg-price-label">価格</p>
                <p className="cfg-price">見積もり</p>
                <p className="cfg-price-note">大きさとオプションの内容に合わせて、個別に見積もりします。まずはお気軽にご相談ください。</p>
              </>
            )}
            <p>
              <ConsultButton text={consultText}>この内容で相談する</ConsultButton>{" "}
              <AddToEstimateButton item={estItem} />
            </p>
          </div>

          <p className="cfg-note">
            ※ このコンフィギュレーターは試作ページです。寸法はパネル割り付けの目安で、実際の寸法・価格は仕様の確認後に確定します。
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============ カスタム防音ボックス ============ */

function BoxConfigurator() {
  const [wCm, setWCm] = useState(60);
  const [dCm, setDCm] = useState(60);
  const [hCm, setHCm] = useState(60);

  const calc = useMemo(() => {
    const W = wCm * 10;
    const D = dCm * 10;
    const H = hCm * 10;
    // 面の構成：前面・背面（W×H）、左右面（D×H）、天面（W×D）。底は開口（被せるため）
    const faces: [number, number][] = [
      [W, H],
      [W, H],
      [D, H],
      [D, H],
      [W, D],
    ];
    let panels = 0;
    let boards = 0;
    for (const [fw, fh] of faces) {
      panels += splitRun(fw).n;
      boards += boardsForFace(fw, fh);
    }
    // フレーム総長：縦材4本＋上下の周囲（継ぎ目材は含まない概算）
    const frameTotal = 4 * H + 4 * (W + D);
    return { W, D, H, panels, boards, frameTotal };
  }, [wCm, dCm, hCm]);

  // 立体イメージ（前面＋天面＋右側面）
  const iso = useMemo(() => {
    const scale = Math.min(300 / calc.W, 240 / calc.H, 300 / calc.D);
    const fw = calc.W * scale;
    const fh = calc.H * scale;
    const dx = calc.D * scale * 0.55;
    const dy = calc.D * scale * 0.38;
    const ox = (600 - fw - dx) / 2;
    const oy = (420 - fh - dy) / 2 + dy;
    return { fw, fh, dx, dy, ox, oy };
  }, [calc]);

  const { ox, oy, fw, fh, dx, dy } = iso;

  const sliders = [
    { key: "w", label: "幅", value: wCm, set: setWCm },
    { key: "d", label: "奥行", value: dCm, set: setDCm },
    { key: "h", label: "高さ", value: hCm, set: setHCm },
  ] as const;

  // 見積もりリスト追加・問い合わせ引き継ぎ用の構成データ
  const estItem: EstimateItemInput = {
    name: "カスタム防音ボックス",
    size: `${wCm} × ${dCm} × ${hCm}cm`,
    options: ["カバー本体（底面オープン）", "取っ手"],
    summary: [
      `パネル ${calc.panels}枚（底面はオープン）`,
      `アルミフレーム総長 約${(calc.frameTotal / 1000).toFixed(1)}m`,
      `石膏ボード サブロク板（910×1820mm）${calc.boards}枚（TERASKAでカットして発送）`,
    ],
    priceNote: "見積もり",
  };
  const consultText = formatConsultText(
    "コンフィギュレーターで選んだ構成について、相談をお願いします。",
    estItem
  );

  return (
    <div className="cfg">
      <div className="cfg-controls">
        <div className="cfg-panel">
          <h3>大きさを選ぶ</h3>
          <p className="cfg-note cfg-note-top">
            基準の製品は 60 × 60 × 60cm。覆いたい機器に合わせて、幅・奥行・高さをスライダーで変えられます。
          </p>
          <div className="cfg-custom">
            {sliders.map((s) => (
              <div className="cfg-field" key={s.key}>
                <label htmlFor={`box-${s.key}`}>
                  {s.label}：<strong>{s.value}cm</strong>
                </label>
                <input
                  id={`box-${s.key}`}
                  type="range"
                  min={30}
                  max={150}
                  step={1}
                  value={s.value}
                  onChange={(e) => s.set(parseInt(e.target.value, 10))}
                  className="cfg-range"
                />
                <div className="cfg-range-scale">
                  <span>30cm</span>
                  <span>150cm</span>
                </div>
              </div>
            ))}
          </div>
          <p className="cfg-note">
            ドアはありません。上からポンっと被せるカバー型で、底面は開いています。
          </p>
        </div>
      </div>

      <div className="cfg-result">
        <div className="cfg-chips" aria-label="この構成に入っているもの">
          <span className="cfg-chips-label">この構成に入っているもの：</span>
          <span className="chip on">カバー本体（底面オープン）</span>
          <span className="chip on">取っ手</span>
        </div>

        <div className="cfg-views cfg-views-single">
          <figure className="cfg-view">
            <svg viewBox="0 0 600 420" role="img" aria-label="防音ボックスの立体イメージ">
              {/* 右側面 */}
              <polygon
                points={`${ox + fw},${oy} ${ox + fw + dx},${oy - dy} ${ox + fw + dx},${oy - dy + fh} ${ox + fw},${oy + fh}`}
                className="cfg-box-side"
              />
              {/* 天面 */}
              <polygon
                points={`${ox},${oy} ${ox + dx},${oy - dy} ${ox + fw + dx},${oy - dy} ${ox + fw},${oy}`}
                className="cfg-box-top"
              />
              {/* 前面 */}
              <rect x={ox} y={oy} width={fw} height={fh} className="cfg-box-front" />
              {/* 前面の下部開口（機器が入る側） */}
              <rect x={ox + fw * 0.12} y={oy + fh * 0.62} width={fw * 0.76} height={fh * 0.38} className="cfg-box-open" />
              {/* 取っ手 */}
              <path
                d={`M ${ox + fw / 2 - 26} ${oy - dy / 2 - 4} v -12 a 26 14 0 0 1 52 0 v 12`}
                className="cfg-box-handle"
              />
              <text x={ox + fw / 2} y={oy + fh + 30} textAnchor="middle" className="cfg-dim">
                幅 {wCm}cm
              </text>
              <text x={ox + fw + dx + 14} y={oy - dy + fh / 2} className="cfg-dim">
                奥行 {dCm}cm
              </text>
              <text x={Math.max(10, ox - 52)} y={oy + fh / 2} className="cfg-dim">
                高さ {hCm}cm
              </text>
            </svg>
            <figcaption>立体イメージ：寸法に合わせて形が変わります</figcaption>
          </figure>
        </div>

        <div className="cfg-summary">
          <p className="cfg-size">
            外寸イメージ：幅 {wCm} × 奥行 {dCm} × 高さ {hCm}cm
          </p>
          <div className="table-scroll">
            <table className="spec-table cfg-table">
              <tbody>
                <tr><th>パネル</th><td>{calc.panels}枚（石膏ボード、底面はオープン）</td></tr>
                <tr><th>アルミフレーム</th><td>総長 約{(calc.frameTotal / 1000).toFixed(1)}m（寸法に合わせてカット）</td></tr>
                <tr><th>石膏ボード</th><td>サブロク板（910×1820mm）{calc.boards}枚（TERASKAでカットして発送します）</td></tr>
                <tr><th>ドア</th><td>なし（上から被せるカバー型）</td></tr>
              </tbody>
            </table>
          </div>

          <div className="cfg-price-box">
            <p className="cfg-price-label">価格</p>
            <p className="cfg-price">見積もり</p>
            <p className="cfg-price-note">大きさに合わせて、個別に見積もりします。覆いたい機器の大きさを添えてご相談ください。</p>
            <p>
              <ConsultButton text={consultText}>この内容で相談する</ConsultButton>{" "}
              <AddToEstimateButton item={estItem} />
            </p>
          </div>

          <p className="cfg-note">
            ※ このコンフィギュレーターは試作ページです。寸法は目安で、実際の寸法・価格は仕様の確認後に確定します。
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============ タブ切り替え ============ */

type TabKey = "room" | "box";

export default function BoothConfigurator() {
  const [tab, setTab] = useState<TabKey>("room");
  return (
    <div>
      <div className="cfg-tabs" role="tablist" aria-label="コンフィギュレーターの種類">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "room"}
          className={tab === "room" ? "cfg-tab active" : "cfg-tab"}
          onClick={() => setTab("room")}
        >
          カスタム防音室
          <small>ドアあり・部屋タイプ</small>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "box"}
          className={tab === "box" ? "cfg-tab active" : "cfg-tab"}
          onClick={() => setTab("box")}
        >
          カスタム防音ボックス
          <small>ドアなし・被せるカバー</small>
        </button>
      </div>
      {tab === "room" ? <RoomConfigurator /> : <BoxConfigurator />}
    </div>
  );
}

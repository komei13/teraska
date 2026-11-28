"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

/*
 * 防音ブース・コンフィギュレーター（試作）
 *
 * 計算ルール（本人の確定事項に基づく）：
 * - モジュール幅 450mm。壁パネルは1枚の幅が最大900mmになるよう等分する
 * - ジョイント個数は、2畳モデル（壁8枚）＝約30個を基準に壁パネル枚数から換算
 *   （押さえは下面2個・その他の辺は1個ずつの目安）
 * - アルミフレームは 1mmあたり2円（2m＝4,000円）、カット込み。0.5mm刻みで指定できる前提
 * - 石膏ボードはサブロク板（910×1820mm）をTERASKA側でカットして発送する前提で、
 *   パネル寸法から必要枚数を割り出す
 * - 確定している実価格は2畳 199,000円〜 のみ。他は試算／見積もりとして表示する
 */

const MAX_PANEL = 900; // 壁パネル1枚の最大幅（mm）
const BOARD_W = 910; // サブロク板の幅（mm）
const BOARD_H = 1820; // サブロク板の長さ（mm）
const FRAME_YEN_PER_MM = 2; // フレーム単価（カット込み）
const STD_HEIGHT = 1800; // 標準モデルの高さ（仮置き：サブロク板から割り出せる高さ）
const DOOR_W = 900; // 立面図のドア幅（仮置き：2モジュール分）
const PRICE_2TATAMI = 199000;

type ModelKey = "m2" | "m1" | "custom";

const MODELS: {
  key: ModelKey;
  name: string;
  sub: string;
  w: number;
  d: number;
  h: number;
}[] = [
  { key: "m2", name: "2畳モデル", sub: "標準・おすすめ（4 × 4 モジュール）", w: 1800, d: 1800, h: STD_HEIGHT },
  { key: "m1", name: "1畳モデル", sub: "一人用の集中スペース（2 × 4 モジュール）", w: 900, d: 1800, h: STD_HEIGHT },
  { key: "custom", name: "カスタム寸法", sub: "幅・奥行・高さをmmで指定", w: 1800, d: 1800, h: STD_HEIGHT },
];

function splitRun(run: number) {
  const n = Math.max(1, Math.ceil(run / MAX_PANEL));
  return { n, panel: run / n };
}

function boardsForPanel(w: number, h: number) {
  const a = Math.ceil(w / BOARD_W) * Math.ceil(h / BOARD_H);
  const b = Math.ceil(w / BOARD_H) * Math.ceil(h / BOARD_W);
  return Math.min(a, b);
}

function clamp(v: number, min: number, max: number, fallback: number) {
  if (!Number.isFinite(v)) return fallback;
  return Math.min(max, Math.max(min, v));
}

function yen(v: number) {
  return v.toLocaleString("ja-JP");
}

export default function BoothConfigurator() {
  const [model, setModel] = useState<ModelKey>("m2");
  const [customW, setCustomW] = useState("1800");
  const [customD, setCustomD] = useState("1800");
  const [customH, setCustomH] = useState(String(STD_HEIGHT));
  const [optFan, setOptFan] = useState(false);
  const [optLight, setOptLight] = useState(false);
  const [optLongBoard, setOptLongBoard] = useState(false);

  const calc = useMemo(() => {
    const base = MODELS.find((m) => m.key === model) ?? MODELS[0];
    const W =
      model === "custom"
        ? clamp(parseFloat(customW), 450, 3600, 1800)
        : base.w;
    const D =
      model === "custom"
        ? clamp(parseFloat(customD), 450, 3600, 1800)
        : base.d;
    const H =
      model === "custom"
        ? clamp(parseFloat(customH), 1200, 2400, STD_HEIGHT)
        : base.h;

    // 壁パネル：4辺のランを最大900mm幅で等分
    const runs = [W, D, W, D].map(splitRun);
    const wallPanels = runs.reduce((s, r) => s + r.n, 0);
    // 天井パネル：幅方向を最大900mmで等分
    const ceil = splitRun(W);
    const ceilPanels = ceil.n;

    // ジョイント個数：2畳（壁8枚）＝約30個を基準に換算
    const joints = Math.round((30 * wallPanels) / 8);

    // フレーム総長：縦材（壁パネルの継ぎ目と四隅）＋横材（上下の周囲）＋天井の継ぎ目材
    const posts = wallPanels * H;
    const rails = 4 * (W + D);
    const ceilMembers = (ceilPanels - 1) * D;
    const frameTotal = posts + rails + ceilMembers;
    const frameCost = Math.round(frameTotal * FRAME_YEN_PER_MM);

    // 石膏ボード（サブロク板）の必要枚数
    let boards = 0;
    for (const r of runs) {
      boards += r.n * boardsForPanel(r.panel, H);
    }
    for (let i = 0; i < ceilPanels; i++) {
      boards += boardsForPanel(ceil.panel, D);
    }

    const area = (W * D) / 1_000_000;
    const tatami = area / 1.62;

    return {
      W,
      D,
      H,
      runs,
      wallPanels,
      ceilPanels,
      ceilPanelW: ceil.panel,
      joints,
      frameTotal,
      frameCost,
      boards,
      tatami,
    };
  }, [model, customW, customD, customH]);

  const { W, D, H } = calc;

  // 平面図（SVG）：450mmグリッド＋パネルの継ぎ目＋ドア
  const plan = useMemo(() => {
    const maxW = 560;
    const maxH = 380;
    const scale = Math.min(maxW / W, maxH / D);
    const w = W * scale;
    const h = D * scale;
    const ox = (600 - w) / 2;
    const oy = (420 - h) / 2;
    const gridX: number[] = [];
    for (let x = 450; x < W; x += 450) gridX.push(x);
    const gridY: number[] = [];
    for (let y = 450; y < D; y += 450) gridY.push(y);
    const seamTop: number[] = [];
    {
      let acc = 0;
      const r = calc.runs[0];
      for (let i = 1; i < r.n; i++) {
        acc += r.panel;
        seamTop.push(acc);
      }
    }
    const seamSide: number[] = [];
    {
      let acc = 0;
      const r = calc.runs[1];
      for (let i = 1; i < r.n; i++) {
        acc += r.panel;
        seamSide.push(acc);
      }
    }
    const doorW = Math.min(DOOR_W, W);
    return { w, h, ox, oy, scale, gridX, gridY, seamTop, seamSide, doorW };
  }, [W, D, calc.runs]);

  // 立面図（SVG）：正面の壁とドア
  const elev = useMemo(() => {
    const maxW = 560;
    const maxH = 380;
    const scale = Math.min(maxW / W, maxH / H);
    const w = W * scale;
    const h = H * scale;
    const ox = (600 - w) / 2;
    const oy = (420 - h) / 2;
    const seams: number[] = [];
    {
      let acc = 0;
      const r = calc.runs[0];
      for (let i = 1; i < r.n; i++) {
        acc += r.panel;
        seams.push(acc);
      }
    }
    const doorW = Math.min(DOOR_W, W) * scale;
    return { w, h, ox, oy, scale, seams, doorW };
  }, [W, H, calc.runs]);

  return (
    <div className="cfg">
      <div className="cfg-controls">
        <div className="cfg-panel">
          <h3>1. モデルを選ぶ</h3>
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
              <div className="cfg-field">
                <label htmlFor="cfg-w">幅（mm）</label>
                <input
                  id="cfg-w"
                  type="number"
                  inputMode="decimal"
                  min={450}
                  max={3600}
                  step={0.5}
                  value={customW}
                  onChange={(e) => setCustomW(e.target.value)}
                />
              </div>
              <div className="cfg-field">
                <label htmlFor="cfg-d">奥行（mm）</label>
                <input
                  id="cfg-d"
                  type="number"
                  inputMode="decimal"
                  min={450}
                  max={3600}
                  step={0.5}
                  value={customD}
                  onChange={(e) => setCustomD(e.target.value)}
                />
              </div>
              <div className="cfg-field">
                <label htmlFor="cfg-h">高さ（mm）</label>
                <input
                  id="cfg-h"
                  type="number"
                  inputMode="decimal"
                  min={1200}
                  max={2400}
                  step={0.5}
                  value={customH}
                  onChange={(e) => setCustomH(e.target.value)}
                />
              </div>
              <p className="cfg-note">
                寸法は0.5mm刻みで指定できます。壁パネルは1枚の幅が900mm以下になるよう割り付けます。
              </p>
            </div>
          )}

          <h3>2. オプションを追加する</h3>
          <div className="cfg-options">
            <label className="cfg-opt">
              <input
                type="checkbox"
                checked={optFan}
                onChange={(e) => setOptFan(e.target.checked)}
              />
              <span>
                <strong>換気扇を追加</strong>
                <small>標準の天井ボックス換気に、換気扇を足します</small>
              </span>
            </label>
            <label className="cfg-opt">
              <input
                type="checkbox"
                checked={optLight}
                onChange={(e) => setOptLight(e.target.checked)}
              />
              <span>
                <strong>照明を追加</strong>
                <small>ブース内の照明を用意します</small>
              </span>
            </label>
            <label className="cfg-opt">
              <input
                type="checkbox"
                checked={optLongBoard}
                onChange={(e) => setOptLongBoard(e.target.checked)}
              />
              <span>
                <strong>長板を追加</strong>
                <small>ドアまわりなどに使う長板を1枚追加します</small>
              </span>
            </label>
          </div>
          <p className="cfg-note">
            オプションの金額は個別見積もりです（個数だけ試算に反映しています）。
          </p>
        </div>
      </div>

      <div className="cfg-result">
        <div className="cfg-views">
          <figure className="cfg-view">
            <svg viewBox="0 0 600 420" role="img" aria-label="ブースの平面図イメージ">
              <rect x={plan.ox} y={plan.oy} width={plan.w} height={plan.h} className="cfg-room" />
              {plan.gridX.map((x) => (
                <line
                  key={`gx${x}`}
                  x1={plan.ox + x * plan.scale}
                  y1={plan.oy}
                  x2={plan.ox + x * plan.scale}
                  y2={plan.oy + plan.h}
                  className="cfg-grid"
                />
              ))}
              {plan.gridY.map((y) => (
                <line
                  key={`gy${y}`}
                  x1={plan.ox}
                  y1={plan.oy + y * plan.scale}
                  x2={plan.ox + plan.w}
                  y2={plan.oy + y * plan.scale}
                  className="cfg-grid"
                />
              ))}
              {plan.seamTop.map((x) => (
                <line
                  key={`st${x}`}
                  x1={plan.ox + x * plan.scale}
                  y1={plan.oy}
                  x2={plan.ox + x * plan.scale}
                  y2={plan.oy + 14}
                  className="cfg-seam"
                />
              ))}
              {plan.seamSide.map((y) => (
                <line
                  key={`ss${y}`}
                  x1={plan.ox}
                  y1={plan.oy + y * plan.scale}
                  x2={plan.ox + 14}
                  y2={plan.oy + y * plan.scale}
                  className="cfg-seam"
                />
              ))}
              {/* ドア（正面・下辺） */}
              <rect
                x={plan.ox}
                y={plan.oy + plan.h - 5}
                width={plan.doorW * plan.scale}
                height={5}
                className="cfg-door"
              />
              <path
                d={`M ${plan.ox} ${plan.oy + plan.h} A ${plan.doorW * plan.scale} ${plan.doorW * plan.scale} 0 0 1 ${plan.ox + plan.doorW * plan.scale} ${plan.oy + plan.h - plan.doorW * plan.scale}`}
                className="cfg-door-swing"
              />
              <text x={plan.ox + plan.w / 2} y={plan.oy + plan.h + 28} textAnchor="middle" className="cfg-dim">
                幅 {W.toLocaleString("ja-JP")}mm × 奥行 {D.toLocaleString("ja-JP")}mm
              </text>
              <text x={plan.ox + 6} y={plan.oy + plan.h - 12} className="cfg-label">
                ドア
              </text>
            </svg>
            <figcaption>平面図（イメージ）</figcaption>
          </figure>

          <figure className="cfg-view">
            <svg viewBox="0 0 600 420" role="img" aria-label="ブースの立面図イメージ">
              <rect x={elev.ox} y={elev.oy} width={elev.w} height={elev.h} className="cfg-room" />
              {elev.seams.map((x) => (
                <line
                  key={`es${x}`}
                  x1={elev.ox + x * elev.scale}
                  y1={elev.oy}
                  x2={elev.ox + x * elev.scale}
                  y2={elev.oy + elev.h}
                  className="cfg-seam-v"
                />
              ))}
              <rect
                x={elev.ox}
                y={elev.oy + 6}
                width={elev.doorW}
                height={elev.h - 6}
                className="cfg-door-face"
              />
              <text x={elev.ox + elev.doorW / 2} y={elev.oy + elev.h / 2} textAnchor="middle" className="cfg-label">
                ドア
              </text>
              <text x={elev.ox + elev.w / 2} y={elev.oy + elev.h + 28} textAnchor="middle" className="cfg-dim">
                幅 {W.toLocaleString("ja-JP")}mm × 高さ {H.toLocaleString("ja-JP")}mm
              </text>
            </svg>
            <figcaption>立面図（イメージ）</figcaption>
          </figure>
        </div>

        <div className="cfg-summary">
          <p className="cfg-size">
            内寸イメージ：幅 {W.toLocaleString("ja-JP")} × 奥行 {D.toLocaleString("ja-JP")} × 高さ{" "}
            {H.toLocaleString("ja-JP")}mm（約{calc.tatami.toFixed(1)}畳）
          </p>
          <div className="table-scroll">
            <table className="spec-table cfg-table">
              <tbody>
                <tr>
                  <th>壁パネル</th>
                  <td>{calc.wallPanels}枚（石膏ボード）</td>
                </tr>
                <tr>
                  <th>天井パネル</th>
                  <td>{calc.ceilPanels}枚</td>
                </tr>
                <tr>
                  <th>ジョイント材</th>
                  <td>約{calc.joints}個</td>
                </tr>
                <tr>
                  <th>ドア</th>
                  <td>入れ込み式 1式（ラッチ＋クランプで密着）</td>
                </tr>
                <tr>
                  <th>アルミフレーム</th>
                  <td>
                    総長 約{(calc.frameTotal / 1000).toFixed(1)}m
                    （カット込み単価で試算 {yen(calc.frameCost)}円）
                  </td>
                </tr>
                <tr>
                  <th>石膏ボード</th>
                  <td>
                    サブロク板（910×1820mm）{calc.boards}枚
                    （TERASKAでカットして発送します）
                  </td>
                </tr>
                {optFan && (
                  <tr>
                    <th>換気扇（追加）</th>
                    <td>1台 ※金額は見積もり</td>
                  </tr>
                )}
                {optLight && (
                  <tr>
                    <th>照明（追加）</th>
                    <td>1式 ※金額は見積もり</td>
                  </tr>
                )}
                {optLongBoard && (
                  <tr>
                    <th>長板（追加）</th>
                    <td>1枚 ※金額は見積もり</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="cfg-price-box">
            {model === "m2" ? (
              <>
                <p className="cfg-price-label">概算価格（2畳モデルの目安）</p>
                <p className="cfg-price">{yen(PRICE_2TATAMI)}円〜</p>
                <p className="cfg-price-note">
                  標準モデルの価格は、この目安価格が正です。上の要素試算は、構成の内訳を確認するためのものです。
                </p>
              </>
            ) : (
              <>
                <p className="cfg-price-label">
                  {model === "m1" ? "概算価格（1畳モデル）" : "概算価格（カスタム）"}
                </p>
                <p className="cfg-price">見積もり</p>
                <p className="cfg-price-note">
                  参考試算：アルミフレーム材料費 {yen(calc.frameCost)}円
                  （総長 約{(calc.frameTotal / 1000).toFixed(1)}m × 1mmあたり2円、カット込み）。
                  その他の要素と合わせて、個別に見積もりします。
                </p>
              </>
            )}
            <p>
              <Link href="/contact" className="cta">
                この内容で相談する
              </Link>
            </p>
          </div>

          <p className="cfg-note">
            ※ このコンフィギュレーターは試作ページです。寸法はフレーム分を含まないパネル割り付けの目安で、実際の寸法・価格は仕様の確認後に確定します。石膏ボードは、サブロク板（910×1820mm）をTERASKA側でカットして発送する前提で計算しています。
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";

type Slide = {
  eyebrow: string;
  title: string;
  body: string;
  cta: { href: string; label: string };
  visual: ReactNode;
};

const SLIDES: Slide[] = [
  {
    eyebrow: "防音ブース｜試作中",
    title: "重低音のために作る、防音ブース",
    body: "組み立て式の防音ブースを試作中です。2026年12月24日（木）・25日（金）、福井駅前ハピリンで体験展示を予定しています（会場は申込手続き中）。",
    cta: { href: "/booth", label: "防音ブースを見る" },
    visual: (
      <div className="slide-renders">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/joint1-render.png"
          alt="ジョイント材（段差タイプ）のCADレンダー"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/joint2-render.png"
          alt="ジョイント材（溝タイプ）のCADレンダー"
        />
        <p className="slide-visual-note">
          開発中のジョイント材（本人のCADデータからのレンダー）
        </p>
      </div>
    ),
  },
  {
    eyebrow: "CADジェネレーター｜公開中",
    title: "選んで、寸法を決めるだけ。部品のデータが作れる",
    body: "作りたい形を選んで寸法を決めると、3Dプリント用のデータがその場で作れるツール「CADジェネレーター」を公開しています。",
    cta: { href: "/cad-generator", label: "実際に触ってみる" },
    visual: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="穴あきプレートの図解"
        className="slide-diagram"
      >
        <rect x="70" y="30" width="180" height="160" rx="10" className="dg-plate" />
        <circle cx="105" cy="65" r="13" className="dg-hole" />
        <circle cx="215" cy="65" r="13" className="dg-hole" />
        <circle cx="105" cy="155" r="13" className="dg-hole" />
        <circle cx="215" cy="155" r="13" className="dg-hole" />
        <line x1="70" y1="110" x2="250" y2="110" className="dg-center" />
        <line x1="160" y1="30" x2="160" y2="190" className="dg-center" />
      </svg>
    ),
  },
  {
    eyebrow: "研究ノート｜更新中",
    title: "開発の記録を、研究ノートで公開しています",
    body: "ジョイントの押さえ計算、壁の質量と固定、床の防振、換気。防音ブースの検討過程を、そのまま記録しています。",
    cta: { href: "/research", label: "研究ノートを読む" },
    visual: (
      <svg
        viewBox="0 0 320 220"
        role="img"
        aria-label="ジョイント材がボードを押さえる断面の図解"
        className="slide-diagram"
      >
        <rect x="118" y="30" width="34" height="160" className="dg-frame" />
        <rect x="152" y="30" width="96" height="160" className="dg-board" />
        <path d="M144 18 h112 v20 h-88 v14 h-24 z" className="dg-joint" />
        <circle cx="135" cy="28" r="6" className="dg-bolt" />
        <line x1="135" y1="28" x2="152" y2="28" className="dg-bolt-line" />
      </svg>
    ),
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SLIDES.length;

  const go = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = setInterval(
      () => setIndex((v) => (v + 1) % count),
      6000,
    );
    return () => clearInterval(id);
  }, [paused, count]);

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription="カルーセル"
      aria-label="お知らせスライダー"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="slider-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <div
            className="slide"
            key={slide.title}
            aria-hidden={i !== index}
          >
            <div className="slide-text">
              <p className="slide-eyebrow">{slide.eyebrow}</p>
              <h2>{slide.title}</h2>
              <p>{slide.body}</p>
              <p>
                <Link href={slide.cta.href} className="cta" tabIndex={i === index ? 0 : -1}>
                  {slide.cta.label}
                </Link>
              </p>
            </div>
            <div className="slide-visual">{slide.visual}</div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="slider-arrow prev"
        onClick={() => go(index - 1)}
        aria-label="前のスライド"
      >
        ‹
      </button>
      <button
        type="button"
        className="slider-arrow next"
        onClick={() => go(index + 1)}
        aria-label="次のスライド"
      >
        ›
      </button>
      <div className="slider-dots">
        {SLIDES.map((slide, i) => (
          <button
            type="button"
            key={slide.title}
            className={i === index ? "dot active" : "dot"}
            onClick={() => go(i)}
            aria-label={`スライド${i + 1}：${slide.title}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  );
}

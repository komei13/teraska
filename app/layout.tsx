import type { Metadata } from "next";
import Link from "next/link";
import EstimateBadge from "./components/EstimateBadge";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "新しいDIYの形：TERASKA",
    template: "%s | TERASKA",
  },
  description:
    "AIと協力して未来を切り開くものづくりの会社、TERASKAの公式サイト。最初のプロダクトは、重低音の映画・音楽を家で思い切り楽しむための組み立て式防音ブースです。",
};

const NAV_ITEMS = [
  { href: "/", label: "トップ" },
  { href: "/booth", label: "防音ブース" },
  { href: "/about", label: "TERASKAについて" },
  { href: "/news", label: "お知らせ" },
  { href: "/contact", label: "Q&A" },
];

// フッターは「製品」「サービス」「TERASKA」の3グループに分けて、
// 防音ブース（製品）とCADジェネレーター（別サービス）の区別がつく並びにする
const FOOTER_GROUPS = [
  {
    title: "製品",
    items: [{ href: "/booth", label: "防音ブース" }],
  },
  {
    title: "サービス",
    items: [{ href: "/cad-generator", label: "CADジェネレーター" }],
  },
  {
    title: "TERASKA",
    items: [
      { href: "/about", label: "TERASKAについて" },
      { href: "/news", label: "お知らせ" },
      { href: "/research", label: "研究ノート" },
      { href: "/estimate", label: "見積もりリスト" },
      { href: "/order", label: "注文照会" },
      { href: "/contact", label: "Q&A" },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="site-logo">
              TERASKA
              <small>新しいDIYの形</small>
            </Link>
            <nav className="site-nav" aria-label="メインナビゲーション">
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
                <EstimateBadge />
                <li className="nav-service">
                  <Link href="/cad-generator">
                    <small>サービス</small>CADジェネレーター
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <span className="brand">TERASKA</span>
            <div className="footer-groups">
              {FOOTER_GROUPS.map((group) => (
                <nav
                  key={group.title}
                  className="footer-group"
                  aria-label={`フッター：${group.title}`}
                >
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
            <p className="copyright">© 2026 TERASKA</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

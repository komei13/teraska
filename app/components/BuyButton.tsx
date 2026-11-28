import { BASE2_BUY_URL } from "./estimate";

/*
 * TERASKA BASE 2 の「購入する」ボタン
 * Stripeの決済リンクを別タブで開く
 */
export default function BuyButton({
  className = "cta cta-pop",
  children = "購入する",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={BASE2_BUY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

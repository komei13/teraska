import Link from "next/link";
/* BASE 2価格改定（299,000円）に伴い、旧価格のStripe決済リンクは外した。
   新しい決済リンクが用意できたらここを差し替える。 */
export default function BuyButton({ className = "cta cta-pop", children = "購入・相談する" }: { className?: string; children?: React.ReactNode }) {
  return <Link href="/contact" className={className}>{children}</Link>;
}

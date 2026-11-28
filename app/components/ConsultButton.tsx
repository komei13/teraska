"use client";

import { useRouter } from "next/navigation";
import { setConsultDraft } from "./estimate";

/*
 * 「この内容で相談する」ボタン
 * 現在の構成テキストを問い合わせフォームの下書きに入れて /contact へ進む
 */
export default function ConsultButton({
  text,
  className = "cta",
  children,
}: {
  text: string;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        setConsultDraft(text);
        router.push("/contact");
      }}
    >
      {children}
    </button>
  );
}

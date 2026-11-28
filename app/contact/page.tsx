import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "問い合わせ",
  description:
    "TERASKAへのお問い合わせ・見積もり相談のページ（フォームは準備中）。",
};

export default function ContactPage() {
  return (
    <div className="container">
      <h1 className="page-title">問い合わせ</h1>
      <p className="page-lead">
        製品のこと、見積もりの相談など、お気軽にお問い合わせください。
      </p>

      <ContactForm />
    </div>
  );
}

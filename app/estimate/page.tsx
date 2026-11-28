import type { Metadata } from "next";
import EstimateList from "../components/EstimateList";

export const metadata: Metadata = {
  title: "見積もりリスト",
  description:
    "気になる製品やコンフィギュレーターで決めた構成をまとめて、見積もり相談に進めるページです。",
};

export default function EstimatePage() {
  return (
    <div className="container">
      <h1 className="page-title">見積もりリスト</h1>
      <p className="page-lead">
        追加した製品と構成の一覧です。内容を確認して、そのまま見積もり・相談の問い合わせに進めます。
      </p>
      <EstimateList />
    </div>
  );
}

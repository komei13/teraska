import type { Metadata } from "next";
import EstimateList from "../components/EstimateList";

export const metadata: Metadata = {
  title: "見積もりリスト",
  description:
    "気になる製品やコンフィギュレーターで決めた構成をまとめたページです。TERASKA BASE 2はそのまま購入でき、その他の構成はメールで相談できます。",
};

export default function EstimatePage() {
  return (
    <div className="container">
      <h1 className="page-title">見積もりリスト</h1>
      <p className="page-lead">
        追加した製品と構成の一覧です。TERASKA BASE
        2はそのまま購入手続きに進めます。その他の製品・構成は、内容をそのままメールで相談できます。
      </p>
      <EstimateList />
    </div>
  );
}

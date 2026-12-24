import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お知らせ",
  description: "TERASKAからのお知らせ。展示会などの告知を掲載します。",
};

export default function NewsPage() {
  return (
    <div className="container">
      <h1 className="page-title">お知らせ</h1>
      <p className="page-lead">展示会などの告知をここに掲載します。</p>

      <div className="news-item"><h3>試作を進めています</h3><p>BASE 2の試作と、ジョイント材の検討を進めています。展示の予定が決まりましたら、ここでお知らせします。</p></div>
    </div>
  );
}

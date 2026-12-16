import type { Metadata } from "next";
import { readFileSync } from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "CADジェネレーター",
  description:
    "作りたい形を選んで寸法を決めると、3Dプリント用のSTLがその場で作れるTERASKAの試作ツール。考えるのは人間、形にするのはジェネレーター。",
};

export default function CadGeneratorPage() {
  const generatorHtml = readFileSync(
    path.join(process.cwd(), "app/cad-generator/generator-source.html"),
    "utf-8",
  );
  return (
    <div className="container">
      <h1 className="page-title">CADジェネレーター（試作）</h1>
      <p className="page-lead">
        「何を作りたいか」を選んで寸法を決めるだけで、部品の3Dデータが作れるツールの原型です。CADが使えなくても、考えるところは人間、形にするところはジェネレーター。3Dプリンターや卓上CNCで「自分の欲しい部品」を作るための入口として開発しています。
      </p>
      <iframe
        srcDoc={generatorHtml}
        title="CADジェネレーター試作ツール"
        style={{
          width: "100%",
          height: "calc(100dvh - 80px)",
          minHeight: "560px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          background: "#101312",
        }}
      />
      <section className="block">
        <h2>このツールの位置づけ</h2>
        <p>
          TERASKAは、AIと一緒にものづくりを進めています。このジェネレーターもその一つで、設計の判断（何を・なぜその寸法で作るか）は人間が担い、形をデータにする作業を道具に任せる、という分担の実験です。現在は原型段階で、生成できる形を順次増やしています。
        </p>
      </section>
    </div>
  );
}

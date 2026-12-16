import { mailtoUrl} from "./estimate";

/*
* 「この内容で相談する」ボタン
* 構成テキストを件名・本文に入れたメール作成画面（mailto）を開く
* （問い合わせフォームは廃止し、相談はメールで受け付ける）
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
return (
<a
className={className}
href={mailtoUrl("構成についての相談", text)}
>
{children}
</a>
);
}

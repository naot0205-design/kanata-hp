import type { Metadata } from "next";
import { Zen_Old_Mincho } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, baseOpenGraph } from "./_lib/site";

// サイト全体の書体：Zenオールド明朝（どの端末でも同じ見た目になるよう、サイトから配信する）
const zenOldMincho = Zen_Old_Mincho({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-zen-old-mincho",
});

export const metadata: Metadata = {
  // 各ページの canonical・OGP の URL を相対パスで書けるようにする
  metadataBase: new URL(SITE_URL),
  title: "株式会社kanata | 採用代行・エージェント向けSaaS・転職支援",
  description:
    "株式会社kanataは、採用支援（採用代行・RPO）、キャリアアドバイザー向け AI エージェント「CACLI（カクライ）」、転職支援を手がける会社です。",
  openGraph: {
    title: "株式会社kanata",
    description: "可能性の、その先へ。採用代行・エージェント向けSaaS・転職支援で、企業と個人を次のフェーズへ。",
    url: "/",
    ...baseOpenGraph,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`h-full scroll-smooth ${zenOldMincho.variable}`}>
      <body className="min-h-full antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

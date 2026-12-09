import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, baseOpenGraph } from "./_lib/site";

export const metadata: Metadata = {
  // 各ページの canonical・OGP の URL を相対パスで書けるようにする
  metadataBase: new URL(SITE_URL),
  title: "株式会社kanata | 採用代行・エージェント向けSaaS・転職支援",
  description:
    "株式会社kanataは、採用業務代行（RPO）・エージェント向けSaaS「Folia」・有料職業紹介事業を手がける人材・採用支援会社です。",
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
    <html lang="ja" className="h-full scroll-smooth">
      <body className="min-h-full antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

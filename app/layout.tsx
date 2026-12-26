import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleTagManager, { GoogleTagManagerNoScript } from "./components/GoogleTagManager";
import GoogleAdSense from "./components/GoogleAdSense";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "OpenDroneDiary - オープンソースドローン飛行日誌管理ツール",
    template: "%s | OpenDroneDiary"
  },
  description: "飛行記録・日常点検・点検整備を機体ごとに管理。点検期限の確認、CSV出力、携行用印刷にも対応したオープンソースのドローン飛行日誌です。",
  keywords: ["ドローン", "飛行日誌", "管理ツール", "オープンソース", "記録", "OpenDroneDiary", "UAV", "無人航空機"],
  authors: [{ name: "OpenDroneDiary" }],
  creator: "OpenDroneDiary",
  publisher: "OpenDroneDiary",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://open-drone-diary.com/",
    siteName: "OpenDroneDiary",
    title: "OpenDroneDiary - オープンソースドローン飛行日誌管理ツール",
    description: "飛行記録・日常点検・点検整備を機体ごとに管理。点検期限の確認、CSV出力、携行用印刷にも対応したオープンソースのドローン飛行日誌です。",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OpenDroneDiary - オープンソース ドローン飛行日誌",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenDroneDiary - オープンソースドローン飛行日誌管理ツール",
    description: "飛行記録・日常点検・点検整備を機体ごとに管理。点検期限の確認、CSV出力、携行用印刷にも対応したオープンソースのドローン飛行日誌です。",
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://open-drone-diary.com/"),
  alternates: {
    canonical: "/",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {gtmId && <GoogleTagManagerNoScript gtmId={gtmId} />}
        {adsenseClientId && <GoogleAdSense clientId={adsenseClientId} />}
        {children}
        {gtmId && <GoogleTagManager gtmId={gtmId} />}
      </body>
    </html>
  );
}

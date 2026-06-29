import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "萌宠洗护 · 温柔到家",
  description:
    "宠物洗护、美容、SPA、驱虫护理一站式服务。干净、安心、温柔对待每一只毛孩子。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${notoSansSC.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}

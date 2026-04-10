import type { Metadata } from "next";
import { Noto_Sans_TC, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const notoSansTC = Noto_Sans_TC({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "富盛金融 Prospera Finance",
  description: "值得信賴的數位金融服務",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSansTC.variable} ${dmSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

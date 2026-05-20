import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Claude Code Guide — เรียนรู้ Claude Code ตั้งแต่เริ่มต้น",
  description:
    "คู่มือเรียน Claude Code สำหรับมือใหม่ — ตั้งแต่ติดตั้ง ใช้งาน workflow ที่ดี และเคล็ดลับประหยัด token",
  keywords: ["Claude Code", "AI", "coding", "tutorial", "Thai", "Anthropic"],
  authors: [{ name: "Chiang" }],
  openGraph: {
    title: "Claude Code Guide",
    description: "Learn Claude Code from scratch — bilingual guide for absolute beginners",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansThai.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

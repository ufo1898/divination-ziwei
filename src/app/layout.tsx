import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "灵机 — AI 智能占卜平台",
  description:
    "融合塔罗、八字、占星、六爻等 10 种占卜术，AI 智能解读，探索内心、发现可能。仅供娱乐与文化参考。",
  keywords: ["占卜", "塔罗", "八字", "星座", "AI占卜", "运势", "命理"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 顶部导航 */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <nav className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <span className="text-2xl">🔮</span>
              <span className="cosmic-gradient bg-clip-text text-transparent">
                灵机
              </span>
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/me" className="text-muted-foreground hover:text-primary transition-colors">
                我的
              </Link>
            </div>
          </nav>
        </header>

        {/* 主内容 */}
        <main className="flex-1">{children}</main>

        {/* 底部 */}
        <footer className="bg-gray-50 border-t border-gray-100 py-8 mt-auto">
          <div className="max-w-5xl mx-auto px-4 text-center text-xs text-gray-400 space-y-2">
            <p>
              本平台所有占卜内容基于传统文化整理，仅供娱乐与自我参考，不构成任何
              医疗、投资、法律、婚姻等专业建议，请理性看待。
            </p>
            <p>
              <Link href="/about" className="hover:text-gray-500">
                关于灵机
              </Link>
              {" · "}
              <Link href="/about" className="hover:text-gray-500">
                免责声明
              </Link>
              {" · "}
              <span>© 2026 灵机 LingJi</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

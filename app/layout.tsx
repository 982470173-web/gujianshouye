import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Noto_Serif_SC } from "next/font/google"; // 思源宋体（Google 版本）
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

// 正文字体（保留 Geist 作为英文字体备用，但中文主要依赖系统字体）
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// 思源宋体（用于标题等强调文字）
const songti = Noto_Serif_SC({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-songti", // 自定义 CSS 变量
});

export const metadata: Metadata = {
    title: "古建探秘",
    description: "探寻千年古建之美",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="zh-CN">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
            </head>
            <body
                className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          ${songti.variable} 
          bg-bg-paper text-text-ink 
          antialiased
        `}
                style={{ fontFamily: '"PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif' }}
            >
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}

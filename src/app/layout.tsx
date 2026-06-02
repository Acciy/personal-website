import type { Metadata } from "next";
import "./globals.css";
import { PerformanceProvider } from '@/context/PerformanceContext';

export const metadata: Metadata = {
  title: "陈嘉斌 | 数据分析师 · AI产品运营",
  description: "西南大学（211）信息管理与信息系统专业，擅长Python数据分析、RAG大模型优化、电商ERP系统实施。用数据驱动决策，以AI赋能产品。",
  keywords: ["陈嘉斌", "数据分析师", "AI产品运营", "Python", "简历"],
  openGraph: {
    title: "陈嘉斌 | 数据分析师 · AI产品运营",
    description: "用数据驱动决策，以AI赋能产品",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className="min-h-screen">
        <PerformanceProvider>{children}</PerformanceProvider>
      </body>
    </html>
  );
}
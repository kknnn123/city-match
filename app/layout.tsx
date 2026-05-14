import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "测测你最适合去全球哪个城市玩",
  description: "10 个问题，3 分钟，告诉你下一张机票该买去哪。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0B0B0F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen font-sans antialiased">
        <div className="mx-auto max-w-[480px] min-h-screen relative overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}

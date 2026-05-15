import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "아침 꿈 회고",
  description: "수면, 꿈, 감정, 현실 고민을 연결하는 AI 기반 아침 회고 MVP",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080c18",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto min-h-screen w-full max-w-md px-4 pb-10 pt-5 sm:px-6">
          {children}
        </div>
      </body>
    </html>
  );
}

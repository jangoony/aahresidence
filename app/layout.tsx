import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import ErrorSuppressor from "@/components/ErrorSuppressor";

export const metadata: Metadata = {
  title: "AAH RESIDENCE 원룸텔 - 도심 속 편안한 휴식처",
  description: "편안하고 안전한 원룸텔에서 새로운 생활을 시작하세요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ErrorSuppressor />
        {children}
      </body>
    </html>
  );
}

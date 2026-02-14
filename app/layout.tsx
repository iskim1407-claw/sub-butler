import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/app/components/Navigation';

export const metadata: Metadata = {
  title: '구독비서 — 구독 관리의 모든 것',
  description: '모든 구독 서비스를 한눈에 관리하고 최적 조합을 추천받으세요',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" as="style" crossOrigin="anonymous" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      </head>
      <body className="font-pretendard bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100 min-h-screen antialiased">
        <main className="max-w-lg mx-auto px-4 pt-6 pb-24">
          {children}
        </main>
        <Navigation />
      </body>
    </html>
  );
}

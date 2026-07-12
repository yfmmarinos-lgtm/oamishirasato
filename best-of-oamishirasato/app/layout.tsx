import type { Metadata } from 'next';
import './globals.css';
import { UIProvider } from '@/components/ui/UIProvider';
import Header from '@/components/layout/Header';
import MobileHeader from '@/components/layout/MobileHeader';
import BottomNav from '@/components/layout/BottomNav';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/ui/PageTransition';

export const metadata: Metadata = {
  title: 'BEST OF 大網白里市｜あなたが見つけた、このまちの最高の一枚。',
  description:
    '大網白里市内で撮影したお気に入りの写真を投稿しよう。みんなの「いいね！」でランキングが決まるフォトコンテストサイト（企画提案用デモ）。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-surface-soft font-sans antialiased">
        <UIProvider>
          <Header />
          <MobileHeader />
          <main className="min-h-[60vh]">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <BottomNav />
        </UIProvider>
      </body>
    </html>
  );
}

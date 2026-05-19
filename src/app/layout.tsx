import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: {
    default: '聯盟行銷雷達 AffiliRadar｜台灣聯盟行銷數據觀測第一站',
    template: '%s｜聯盟行銷雷達 AffiliRadar',
  },
  description:
    '每日即時更新！蝦皮爆款帶貨排行、分潤率比較、旅遊票券高佣金榜。創作者查分潤，消費者找優惠，台灣最完整的聯盟行銷趨勢分析工具。',
  keywords: [
    '聯盟行銷', '分潤', '蝦皮聯盟', 'momo點點賺', 'Klook聯盟',
    '電商導購', '網紅帶貨', '聯盟行銷排行', '高分潤商品', 'AffiliRadar',
  ],
  openGraph: {
    type: 'website',
    locale: 'zh_TW',
    url: 'https://affiliradar.com',
    siteName: '聯盟行銷雷達 AffiliRadar',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@affiliradar',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-TW" className="h-full">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-800 py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-600">
            <p>© 2026 AffiliRadar 聯盟行銷雷達・台灣聯盟行銷數據觀測第一站</p>
            <p className="mt-1 text-xs">
              本站資料僅供參考，實際分潤以各聯盟平台公告為準
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

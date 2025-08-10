import './globals.css';
import './tokens.css';
import type { Metadata } from 'next';
import { DirectionProvider } from '@/lib/ui/direction';

export const metadata: Metadata = {
  title: 'Rekaz Offline PWA',
  description: 'Offline-first PWA for Oman Oil WOs and NAMA WNSC tracking',
  manifest: '/manifest.json',
  themeColor: '#0a60ff',
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'mobile-web-app-capable': 'yes'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="ar" dir="rtl">
      <body>
        <DirectionProvider>
          {children}
          <div id="portal" />
        </DirectionProvider>
      </body>
    </html>
  );
}

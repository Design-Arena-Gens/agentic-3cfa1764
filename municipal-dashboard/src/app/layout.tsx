import type { Metadata } from 'next';
import { Cairo, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { LanguageProvider } from '@/contexts/LanguageContext';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-primary',
  display: 'swap',
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-secondary',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'منصة إدارة المشاريع التنموية',
  description:
    'منصة احترافية لإدارة ومتابعة المشاريع التنموية للبلديات مع دعم متكامل للغة العربية والتحليلات التفاعلية.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} ${plexArabic.variable} bg-slate-50 text-slate-900`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

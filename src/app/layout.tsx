import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/ui/Navigation';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { PageLoader } from '@/components/ui/PageLoader';
import { meta } from '@/lib/data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
});

export const metadata: Metadata = {
  title: meta.seoTitle,
  description: meta.seoDescription,
  keywords: meta.seoKeywords,
  authors: [{ name: meta.name }],
  openGraph: {
    title: meta.seoTitle,
    description: meta.tagline,
    type: 'website',
    locale: 'en_US'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={`${inter.variable} ${playfair.variable}`}>
      <body
        style={{
          fontFamily: 'var(--font-inter, Inter, system-ui, sans-serif)'
        }}
      >
        <PageLoader />
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}

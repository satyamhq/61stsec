import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { SiteProvider } from '@/components/providers/SiteProvider';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { EmailPopup } from '@/components/layout/EmailPopup';

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: '400',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: '61st Sec: Home — Non-Alcoholic Beer, 0.0% Alcohol',
    template: '%s',
  },
  description:
    "The 61st second doesn't exist. Drink it anyway. 61st Sec is 0.0% alcohol non-alcoholic beer in three flavours: Original, Red, and Frost.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: '61st Sec — Non-Alcoholic Beer, 0.0% Alcohol',
    description: "The 61st second doesn't exist. Drink it anyway.",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    images: [
      {
        url: IMAGES.IMG_04.src,
        width: 1200,
        height: 630,
        alt: IMAGES.IMG_04.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '61st Sec — Non-Alcoholic Beer, 0.0% Alcohol',
    description: "The 61st second doesn't exist. Drink it anyway.",
    images: [IMAGES.IMG_04.src],
  },
  icons: {
    icon: IMAGES.IMG_03.src,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#0A0A0A] text-white">
        <SiteProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <CookieBanner />
          <EmailPopup />
        </SiteProvider>
      </body>
    </html>
  );
}

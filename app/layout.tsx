import type { Metadata } from 'next';
import { Archivo, Archivo_Black, Anton } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/site-config';
import { IMAGES } from '@/data/images';
import { getGlobalGraphSchema, absUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { SiteProvider } from '@/components/providers/SiteProvider';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { EmailPopup } from '@/components/layout/EmailPopup';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
});

const archivoBlack = Archivo_Black({
  variable: '--font-archivo-black',
  subsets: ['latin'],
  weight: '400',
});

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: '400',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  applicationName: SITE_CONFIG.brandName,
  title: {
    default: '61st Sec: Home — Non-Alcoholic Beer, 0.0% Alcohol',
    template: '%s',
  },
  description:
    "The 61st second doesn't exist. Drink it anyway. 61st Sec is 0.0% alcohol non-alcoholic beer in three flavours: 61st Original, 61st Red, and 61st Frost.",
  keywords: [
    '61st Sec',
    'non-alcoholic beer',
    '0.0% alcohol beer',
    '0.0% ABV beer',
    'alcohol-free beer',
    '61st Original',
    '61st Red',
    '61st Frost',
    'zero proof beer',
  ],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: '61st Sec — Non-Alcoholic Beer, 0.0% Alcohol',
    description: "The 61st second doesn't exist. Drink it anyway.",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: absUrl('/og-image.png'),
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
    images: [absUrl('/og-image.png')],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/assets/logo/watch-icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${archivoBlack.variable} ${anton.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#ffffff] text-[#0a0a0a]">
        <JsonLd data={getGlobalGraphSchema()} />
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

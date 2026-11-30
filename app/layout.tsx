import type { Metadata, Viewport } from 'next';
import { Archivo, Archivo_Black, Anton } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/lib/site-config';
import { absUrl, getGlobalGraphSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { SiteProvider } from '@/components/providers/SiteProvider';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { NotifyModal } from '@/components/forms/NotifyModal';
import { CookieBanner, EmailPopup } from '@/components/layout/Popups';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  applicationName: SITE_CONFIG.brandName,
  title: {
    default:
      '61st Sec: Sparkling Energy — Death to Drowsy | Zero Sugar, 5 Calories, 100mg Caffeine',
    template: '%s',
  },
  description:
    '61st Sec Sparkling Energy is the easy-drinking energy drink: 5 calories, 100mg unextreme caffeine, zero sugar, in four 12 fl oz flavours.',
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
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
    title: '61st Sec: Sparkling Energy — Death to Drowsy',
    description:
      'The Easy-Drinking Energy Drink — zero sugar, 5 calories, 100mg unextreme caffeine across four 12 fl oz flavours.',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: absUrl('/og-image.jpg'),
        width: 1200,
        height: 630,
        alt: '61st Sec Sparkling Energy — Death to Drowsy hero cover banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '61st Sec: Sparkling Energy — Death to Drowsy',
    description:
      'The Easy-Drinking Energy Drink — zero sugar, 5 calories, 100mg unextreme caffeine.',
    images: [absUrl('/og-image.jpg')],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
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
      <body id="top" className="min-h-screen flex flex-col bg-[#ffffff] text-[#0a0a0a]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#000000] focus:text-[#ffffff] focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to main content
        </a>
        <JsonLd data={getGlobalGraphSchema()} />
        <SiteProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <CartDrawer />
          <NotifyModal />
          <CookieBanner />
          <EmailPopup />
        </SiteProvider>
      </body>
    </html>
  );
}

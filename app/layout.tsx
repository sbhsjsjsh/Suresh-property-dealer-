import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const SITE_TITLE =
  'Suresh Property Dealer | 35.507 Kanal Land for Sale in Sidhra, Jammu';
const SITE_DESCRIPTION =
  'Suresh Property Dealer offers 35.507 Kanal land for sale in Sidhra, Jammu, near Jammu-Srinagar National Highway. Featuring 50 ft wide road access, this land is suitable for hospitality, commercial, institutional and long-term investment, subject to land-use permissions. Call 9797167373.';

function getMetadataBase(): URL | undefined {
  const raw = process.env.APP_URL;
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Suresh Property Dealer',
    '35.507 Kanal land for sale in Sidhra Jammu',
    'land for sale in Sidhra Jammu',
    'Jammu-Srinagar National Highway land for sale',
    'commercial land in Sidhra Jammu',
    'hospitality land in Jammu',
    'institutional land in Jammu',
    'investment land in Sidhra Jammu',
  ],
  authors: [{ name: 'Suresh Property Dealer' }],
  creator: 'Suresh Property Dealer',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: 'Suresh Property Dealer',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/hero_sidhra_aerial.jpg',
        width: 1200,
        height: 675,
        alt: '35.507 Kanal land for sale in Sidhra, Jammu by Suresh Property Dealer',
      },
    ],
  },
  verification: {
    google: 'vjXGby_gWv7YCoA4XVg2wFh-GhCDbgFpu2rW3GDD9sE',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/images/hero_sidhra_aerial.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b1320',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-slate-50 text-[#0B1320] antialiased selection:bg-[#B48327]/20 selection:text-[#0B1320]"
      >
        {children}
      </body>
    </html>
  );
}

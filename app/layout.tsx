import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { JsonLd } from '@/components/seo/json-ld';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mbgstudios.com';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MBG Studios | Photography & Videography',
    template: '%s | MBG Studios',
  },
  description:
    'Professional photography and videography in South Africa. Studio shoots, events, construction progress documentation, and podcast production. Over 15 years in the industry.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MBG Studios | Photography & Videography',
    description:
      'Studio, events, and construction progress photography and video in South Africa.',
    url: SITE_URL,
    siteName: 'MBG Studios',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'MBG Studios' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MBG Studios | Photography & Videography',
    description:
      'Studio, events, and construction progress photography and video in South Africa.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full overflow-x-hidden antialiased dark bg-black`}
      >
        <p className="sr-only">
          MBG Studios offers photography and videography in South Africa:
          studio photography, event coverage, construction progress
          documentation, and podcast recording support.
        </p>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { getSiteOrigin, HOMEPAGE_SEO } from './seo';

export const dynamic = 'force-dynamic';

const siteOrigin = getSiteOrigin();

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: HOMEPAGE_SEO.title,
  description: HOMEPAGE_SEO.description,
  keywords: HOMEPAGE_SEO.keywords.split(', '),
  openGraph: {
    siteName: 'Rawal Motor',
    title: HOMEPAGE_SEO.title,
    description: HOMEPAGE_SEO.description,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOMEPAGE_SEO.title,
    description: HOMEPAGE_SEO.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/jpeg" href="/src/assets/images/rawal_motor_logo_1796135553516.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F4F5F7] text-[#141619] antialiased selection:bg-[#EA580C]/15 selection:text-[#141619]">
        {children}
      </body>
    </html>
  );
}

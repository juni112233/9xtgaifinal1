import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://9xtg.com'),
  title: '9XTG Digital Marketing — Websites, apps & AI ads that scale your brand',
  description: 'From code to creative — we craft sites, apps, and AI-driven ads that drive results. Trusted by startups, agencies & founders worldwide.',
  keywords: 'website development, app development, AI video ads, graphic ads, Next.js development, mobile apps, creative agency, digital marketing',
  openGraph: {
    title: '9XTG Digital Marketing — Building brands for the digital age',
    description: 'Websites, apps & AI ads that scale your brand. Full-stack development and AI-powered creative.',
    url: 'https://9xtg.com',
    siteName: '9XTG Digital Marketing',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: '9XTG Digital Marketing',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '9XTG Digital Marketing',
    description: 'Websites, apps & AI ads that scale your brand.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
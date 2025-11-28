import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'IngredientsHub - Best B2B Ingredients & Raw Materials Marketplace',
  description: 'Discover 26+ premium B2B ingredients from verified suppliers. Source organic materials, probiotics, vitamins, minerals, and specialty raw materials for your business. Request quotes today!',
  keywords: 'B2B ingredients, raw materials marketplace, organic ingredients, probiotics, vitamins, minerals, branded ingredients, dietary supplements, nutraceuticals',
  openGraph: {
    title: 'IngredientsHub - Best B2B Ingredients & Raw Materials Marketplace',
    description: 'Source quality ingredients from verified global suppliers. 26+ premium ingredients with complete documentation.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="smooth-scroll">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

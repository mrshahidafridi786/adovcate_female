import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import LoadingScreen from '@/components/loading-screen';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import FloatingActions from '@/components/floating-actions';

const playfair = Playfair_Display({
  variable: '--font-serif',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Advocate Javeria Durrani | Professional Legal Consultant | Peshawar',
  description: 'Professional Lawyer in Peshawar providing legal consultation, litigation, family law, civil law, criminal law, service law, customs and tax court representation.',
  keywords: 'Advocate Javeria Durrani, Advocate High Court Peshawar, Female Lawyer Peshawar, Family Lawyer Peshawar, Civil Suits Peshawar, Peshawar High Court, Service Law Peshawar, Legal Services Peshawar',
  authors: [{ name: 'Advocate Javeria Durrani' }],
  creator: 'Advocate Javeria Durrani',
  openGraph: {
    title: 'Advocate Javeria Durrani | Professional Legal Consultant | Peshawar',
    description: 'Professional Lawyer in Peshawar providing legal consultation, litigation, family law, civil law, criminal law, service law, customs and tax court representation.',
    url: 'https://javeriadurrani.com',
    siteName: 'Advocate Javeria Durrani Portfolio',
    images: [
      {
        url: '/javeria-3.jpg',
        width: 771,
        height: 1024,
        alt: 'Advocate Javeria Durrani - Professional Legal Consultant',
      },
    ],
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advocate Javeria Durrani | Professional Legal Consultant | Peshawar',
    description: 'Professional Lawyer in Peshawar providing legal consultation, litigation, family law, civil law, criminal law, service law, customs and tax court representation.',
    images: ['/javeria-3.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://javeriadurrani.com/#person',
      'name': 'Advocate Javeria Durrani',
      'jobTitle': 'Advocate High Court & Legal Consultant',
      'worksFor': {
        '@type': 'LegalService',
        'name': 'Advocate Javeria Durrani Chambers'
      },
      'image': 'https://javeriadurrani.com/javeria-3.jpg',
      'description': 'Professional Advocate High Court in Peshawar, specializing in litigation, civil suits, family law, criminal defense, service law and taxation.',
      'url': 'https://javeriadurrani.com',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Peshawar',
        'addressRegion': 'Khyber Pakhtunkhwa',
        'addressCountry': 'Pakistan'
      }
    },
    {
      '@type': 'LegalService',
      'name': 'Advocate Javeria Durrani Chambers',
      'image': 'https://javeriadurrani.com/javeria-3.jpg',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Peshawar High Court, Peshawar',
        'addressRegion': 'Khyber Pakhtunkhwa',
        'addressCountry': 'Pakistan'
      },
      'telephone': '+923339136195',
      'priceRange': '$$',
      'openingHours': 'Mo-Fr 09:00-17:00'
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] dark:bg-[#090D16] text-[#1E293B] dark:text-[#F8FAFC]">
        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          {children}
          <Footer />
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/noto-sans-devanagari';
import { Footer, Header } from '@/components/Layout';
import { school } from '@/data/school';
import { images } from '@/data/images';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: { default: school.name, template: `%s | ${school.name}` },
  description: school.introduction,
  robots: process.env.SITE_URL ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: school.officialName,
    url: process.env.SITE_URL,
    logo: process.env.SITE_URL ? new URL(images.logo, process.env.SITE_URL).href : undefined,
    foundingDate: school.established,
    telephone: school.phone,
    email: school.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Nearby Post Office, Chhainsa, Ballabhgarh',
      addressLocality: 'Faridabad',
      addressRegion: 'Haryana',
      postalCode: '121004',
      addressCountry: 'IN',
    },
  };
  return <html lang="en-IN" data-scroll-behavior="smooth"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
  </body></html>;
}

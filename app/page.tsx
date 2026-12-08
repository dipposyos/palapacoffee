import type { Metadata } from 'next';
import SiteHome from './site-home';

export const metadata: Metadata = {
  title: 'Bandung Arabica Green Coffee Exporter',
  description: 'Source Bandung Arabica green coffee from West Java. Explore washed, natural and honey lots, request a sample, or ask for an FOB Tanjung Priok quote.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Bandung Arabica Green Coffee Exporter | Palapa Coffee',
    description: 'Explore Bandung Arabica green coffee, request a sample, or ask for an FOB Tanjung Priok quote.',
    url: '/',
    images: ['/images/bandung-highlands-drying.jpeg'],
  },
};

export default function Home() {
  return <SiteHome initialLocale="en" />;
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Geotech International Analytical Lab Pvt Ltd | Nationwide Strength, Local Precision',
  description: 'Premier certified geotechnical, soil testing, land evaluation, agricultural nutrient profiling, and construction material testing laboratory in Bari Brahmana, Jammu (J&K). 5.0 Star Rated on Justdial.',
  keywords: [
    'Soil Testing Jammu',
    'Geotech International Analytical Lab Pvt Ltd',
    'Bari Brahmana Jammu lab',
    'Geotechnical investigation Jammu',
    'Safe Bearing Capacity test',
    'Concrete cube testing Jammu',
    'Agricultural soil health testing',
    'SPT borehole drilling Jammu',
    'Water quality testing IS 456'
  ],
  authors: [{ name: 'Geotech International Analytical Lab Pvt Ltd' }],
  openGraph: {
    title: 'Geotech International Analytical Lab Pvt Ltd | Nationwide Strength, Local Precision',
    description: 'Premier certified analytical testing laboratory in Bari Brahmana, Jammu. NABL & BIS conforming testing for soil, concrete, steel, and water.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#070d18] text-white font-citadel antialiased selection:bg-[#2563eb] selection:text-white">
        {children}
      </body>
    </html>
  );
}

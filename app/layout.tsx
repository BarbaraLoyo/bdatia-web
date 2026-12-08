import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/site'
import { services } from '@/lib/services'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: '%s | BDatia',
  },
  description: site.description,
  alternates: { canonical: '/' },
  applicationName: 'BDatia',
  keywords: [
    'consultora de datos',
    'dashboard Power BI',
    'Looker Studio',
    'automatizar Excel',
    'tablero de control pymes',
    'limpieza de datos',
    'business intelligence Argentina',
  ],
  authors: [{ name: site.founder.name, url: site.linkedin }],
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: 'BDatia',
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0F172A',
}

/** Datos estructurados para Google: negocio de servicios profesionales + fundadora. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#negocio`,
      name: 'BDatia',
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.city,
        addressRegion: 'CABA',
        addressCountry: 'AR',
      },
      areaServed: [
        { '@type': 'City', name: site.city },
        { '@type': 'State', name: 'Provincia de Buenos Aires' },
        { '@type': 'Country', name: site.areaServed },
      ],
      founder: { '@id': `${site.url}/#fundadora` },
      sameAs: [site.linkedin],
      knowsAbout: ['Análisis de datos', 'Power BI', 'Looker Studio', 'Excel', 'SQL', 'Python', 'Calidad de datos'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios de datos',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.cardTitle, url: `${site.url}/servicios/${s.slug}` },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#fundadora`,
      name: site.founder.name,
      jobTitle: site.founder.role,
      worksFor: { '@id': `${site.url}/#negocio` },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Católica Andrés Bello' },
      sameAs: [site.linkedin],
      ...(site.founder.photo ? { image: `${site.url}${site.founder.photo}` } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#web`,
      url: site.url,
      name: 'BDatia',
      inLanguage: 'es-AR',
      publisher: { '@id': `${site.url}/#negocio` },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}

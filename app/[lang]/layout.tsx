import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Inter } from 'next/font/google'
import '../globals.css'
import { site, siteText } from '@/lib/site'
import { getServices } from '@/lib/services'
import { alternates, isLocale, localeNames, localePath, locales, type Locale } from '@/lib/i18n'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang: Locale = isLocale(params.lang) ? params.lang : 'es'
  const txt = siteText[lang]
  return {
    metadataBase: new URL(site.url),
    title: { default: txt.title, template: '%s | BDatia' },
    description: txt.description,
    alternates: { canonical: localePath(lang, '/'), languages: alternates('/', site.url) },
    applicationName: 'BDatia',
    keywords: txt.keywords,
    authors: [{ name: site.founder.name, url: site.linkedin }],
    openGraph: {
      title: txt.title,
      description: txt.description,
      url: site.url + localePath(lang, '/'),
      siteName: 'BDatia',
      locale: localeNames[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeNames[l].og),
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: txt.title, description: txt.description },
    robots: { index: true, follow: true },
  }
}

export const viewport: Viewport = { themeColor: '#0F172A' }

function jsonLd(lang: Locale) {
  const txt = siteText[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#negocio`,
        name: 'BDatia',
        url: site.url + localePath(lang, '/'),
        logo: `${site.url}/icon.svg`,
        description: txt.description,
        email: site.email,
        ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'CABA', addressCountry: 'AR' },
        areaServed: [
          { '@type': 'City', name: site.city },
          { '@type': 'State', name: 'Provincia de Buenos Aires' },
          { '@type': 'Country', name: site.areaServed },
        ],
        availableLanguage: ['es', 'en', 'pt'],
        founder: { '@id': `${site.url}/#fundadora` },
        sameAs: [site.linkedin],
        knowsAbout: ['Análisis de datos', 'Power BI', 'Looker Studio', 'Excel', 'SQL', 'Python', 'Calidad de datos'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'BDatia',
          itemListElement: getServices(lang).map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.cardTitle, url: site.url + localePath(lang, `/servicios/${s.slug}`) },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#fundadora`,
        name: site.founder.name,
        jobTitle: txt.founderRole,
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
        inLanguage: localeNames[lang].htmlLang,
        publisher: { '@id': `${site.url}/#negocio` },
      },
    ],
  }
}

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound()
  const lang = params.lang
  return (
    <html lang={localeNames[lang].htmlLang}>
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
        {children}
        <WhatsAppButton lang={lang} />
      </body>
    </html>
  )
}

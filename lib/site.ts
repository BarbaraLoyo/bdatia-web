import { localePath, type Locale } from '@/lib/i18n'

/**
 * Configuración central del sitio.
 * Editá acá los datos de contacto: se usan en el header, el footer,
 * el botón de WhatsApp, los datos estructurados para Google y el sitemap.
 */
export const site = {
  name: 'BDatia',
  url: 'https://www.bdatia.com.ar',
  title: 'Consultora de datos en Buenos Aires | Dashboards y Excel | BDatia',
  description:
    'Consultora de datos en Buenos Aires: ordenamos tus Excel, automatizamos reportes y armamos tableros en Power BI o Looker Studio para pymes y empresas. Diagnóstico inicial sin cargo.',
  email: 'info@bdatia.com.ar',
  linkedin: 'https://www.linkedin.com/in/barbara-loyo',

  /**
   * WhatsApp en formato internacional, solo números (ej: '5491112345678').
   * Si queda vacío, el botón de WhatsApp no se muestra.
   */
  whatsapp: '5491124000956',
  whatsappMessage: 'Hola Bárbara, quiero ordenar los datos de mi empresa.',

  /**
   * Link de agenda online (Zoho Bookings, Calendly, etc.).
   * Si queda vacío, los botones "Agendar diagnóstico" llevan al formulario de contacto.
   */
  bookingUrl: '',

  /** Zona de trabajo: aparece en textos y en los datos para Google. */
  city: 'Ciudad Autónoma de Buenos Aires',
  areaServed: 'Argentina',
  locationLabel: 'Buenos Aires (CABA) · trabajo remoto en todo el país',

  founder: {
    name: 'Bárbara Loyo Olivo',
    role: 'Fundadora y consultora en análisis de datos',
    /** Ruta de la foto dentro de /public (ej: '/images/barbara-loyo.jpg'). Vacío = iniciales. */
    photo: '/images/barbara-loyo.webp',
  },
} as const

/** Textos del sitio que cambian según el idioma. */
export const siteText: Record<
  Locale,
  { title: string; description: string; whatsappMessage: string; locationLabel: string; founderRole: string; keywords: string[] }
> = {
  es: {
    title: site.title,
    description: site.description,
    whatsappMessage: site.whatsappMessage,
    locationLabel: site.locationLabel,
    founderRole: site.founder.role,
    keywords: ['consultora de datos', 'dashboard Power BI', 'Looker Studio', 'automatizar Excel', 'tablero de control pymes', 'limpieza de datos', 'business intelligence Argentina'],
  },
  en: {
    title: 'Data consulting in Buenos Aires | Dashboards and Excel automation | BDatia',
    description:
      'Data consulting from Buenos Aires: we clean up your spreadsheets, automate reports and build Power BI or Looker Studio dashboards for small businesses and companies. Free initial call.',
    whatsappMessage: 'Hi Bárbara, I would like to organize my company’s data.',
    locationLabel: 'Buenos Aires, Argentina · working remotely worldwide',
    founderRole: 'Founder and data analytics consultant',
    keywords: ['data consulting', 'Power BI dashboard', 'Looker Studio', 'Excel automation', 'data cleaning', 'business intelligence consultant', 'Argentina'],
  },
  pt: {
    title: 'Consultoria de dados em Buenos Aires | Dashboards e Excel | BDatia',
    description:
      'Consultoria de dados em Buenos Aires: organizamos suas planilhas, automatizamos relatórios e criamos painéis em Power BI ou Looker Studio para pequenas e grandes empresas. Diagnóstico inicial gratuito.',
    whatsappMessage: 'Olá Bárbara, quero organizar os dados da minha empresa.',
    locationLabel: 'Buenos Aires, Argentina · atendimento remoto',
    founderRole: 'Fundadora e consultora em análise de dados',
    keywords: ['consultoria de dados', 'dashboard Power BI', 'Looker Studio', 'automatizar Excel', 'limpeza de dados', 'business intelligence', 'Argentina'],
  },
}

export function whatsappUrl(lang: Locale = 'es', message: string = siteText[lang].whatsappMessage) {
  if (!site.whatsapp) return ''
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

/** Destino del botón principal: agenda si existe, si no el formulario del idioma actual. */
export function bookingHref(lang: Locale = 'es') {
  return site.bookingUrl || localePath(lang, '/#contacto')
}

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

export function whatsappUrl(message: string = site.whatsappMessage) {
  if (!site.whatsapp) return ''
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

/** Destino del botón principal: agenda si existe, si no el formulario. */
export function bookingHref() {
  return site.bookingUrl || '/#contacto'
}

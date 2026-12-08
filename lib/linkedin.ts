/**
 * Datos tomados del perfil de LinkedIn (linkedin.com/in/barbara-loyo).
 * Para agregar una publicación: menú ··· de la publicación → Copiar enlace,
 * y sumala a `linkedinPosts` con un título y un resumen corto.
 */
export type LinkedInPost = {
  url: string
  date: string
  title: string
  excerpt: string
  stats?: string
}

export const linkedinPosts: LinkedInPost[] = [
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7412255989892104192/',
    date: 'Dic 2025',
    title: 'No busquen científico de datos si no saben qué quieren medir',
    excerpt:
      'La mayoría de las organizaciones todavía no necesitan IA: necesitan orden, criterios compartidos y definiciones comunes antes que modelos sofisticados.',
    stats: '+480 reacciones',
  },
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7470477627330490368/',
    date: 'Jun 2026',
    title: 'Lunes 7 a. m.: el dashboard ya está actualizado',
    excerpt:
      'Cómo se arma un pipeline automatizado: extracción con SQL, limpieza con pandas, exportación a Excel y Power BI y ejecución programada.',
  },
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7410337347650748416/',
    date: 'Dic 2025',
    title: 'Roles distintos, problemas distintos',
    excerpt:
      'Analista, científico, arquitecto de datos y analista de marketing no hacen lo mismo. Los resultados fallan cuando se espera que una persona cubra todo.',
  },
]

/** Datos del perfil que se muestran en la sección "Quién soy". */
export const profile = {
  headline: 'Analista de datos · Business Intelligence · SQL · Power BI · ETL',
  bio: [
    'Soy analista de datos con más de 6 años de experiencia transformando datos en información clara para la toma de decisiones. Trabajo con SQL, Power BI, Python y Excel desarrollando tableros, reportes automáticos y análisis que permiten entender qué está pasando, detectar patrones y mejorar resultados.',
    'En el Gobierno de la Ciudad de Buenos Aires lideré un equipo de 22 profesionales en auditoría y validación de datos, diseñé indicadores estratégicos y desarrollé tableros ejecutivos en Power BI para la alta dirección. Antes de dedicarme a los datos, gestioné ventas, stock y proveedores en un comercio: conozco de primera mano los problemas de una pyme.',
  ],
  experience: [
    { role: 'Analista de datos', company: 'Policía de la Ciudad', period: '2025 – 2026' },
    { role: 'Gerente Operativa · Mapa del Delito', company: 'Gobierno de la Ciudad de Buenos Aires', period: '2023 – 2025' },
    { role: 'Analista de datos', company: 'Gobierno de la Ciudad de Buenos Aires', period: '2018 – 2023' },
    { role: 'Responsable de ventas minoristas', company: 'ERCAS', period: '2015 – 2018' },
  ],
  education: [{ title: 'Universidad Católica Andrés Bello', place: '' }],
  highlights: [
    { value: '+6 años', label: 'trabajando con datos' },
    { value: '22', label: 'profesionales liderados' },
    { value: '+1.800', label: 'seguidores en LinkedIn' },
  ],
  skills: [
    'SQL y modelado de datos',
    'Power BI y DAX',
    'Looker Studio',
    'Excel avanzado y Power Query',
    'Python (pandas)',
    'ETL y automatización',
    'Calidad y validación de datos',
    'Diseño de indicadores (KPI)',
    'QGIS y datos georreferenciados',
  ],
}

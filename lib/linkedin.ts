import type { Locale } from '@/lib/i18n'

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

const postsEs: LinkedInPost[] = [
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
const profileEs = {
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

export type Profile = typeof profileEs

const postsEn: LinkedInPost[] = [
  {
    url: postsEs[0].url,
    date: 'Dec 2025',
    title: 'Don’t hire a data scientist if you don’t know what you want to measure',
    excerpt:
      'Most organizations don’t need AI yet: they need order, shared criteria and common definitions before sophisticated models.',
    stats: '480+ reactions',
  },
  {
    url: postsEs[1].url,
    date: 'Jun 2026',
    title: 'Monday, 7 a.m.: the dashboard is already updated',
    excerpt:
      'How an automated pipeline is built: extraction with SQL, cleaning with pandas, export to Excel and Power BI, and scheduled runs.',
  },
  {
    url: postsEs[2].url,
    date: 'Dec 2025',
    title: 'Different roles, different problems',
    excerpt:
      'Analysts, data scientists, data architects and marketing analysts don’t do the same job. Results fail when one person is expected to cover everything.',
  },
]

const postsPt: LinkedInPost[] = [
  {
    url: postsEs[0].url,
    date: 'Dez 2025',
    title: 'Não contratem um cientista de dados se não sabem o que querem medir',
    excerpt:
      'A maioria das organizações ainda não precisa de IA: precisa de ordem, critérios compartilhados e definições comuns antes de modelos sofisticados.',
    stats: '+480 reações',
  },
  {
    url: postsEs[1].url,
    date: 'Jun 2026',
    title: 'Segunda, 7h da manhã: o dashboard já está atualizado',
    excerpt:
      'Como se monta um pipeline automatizado: extração com SQL, limpeza com pandas, exportação para Excel e Power BI e execução programada.',
  },
  {
    url: postsEs[2].url,
    date: 'Dez 2025',
    title: 'Papéis diferentes, problemas diferentes',
    excerpt:
      'Analista, cientista, arquiteto de dados e analista de marketing não fazem a mesma coisa. Os resultados falham quando se espera que uma pessoa cubra tudo.',
  },
]

const profileEn: Profile = {
  headline: 'Data analyst · Business Intelligence · SQL · Power BI · ETL',
  bio: [
    'I’m a data analyst with more than 6 years of experience turning data into clear information for decision-making. I work with SQL, Power BI, Python and Excel to build dashboards, automated reports and analyses that show what is happening, reveal patterns and improve results.',
    'At the Buenos Aires City Government I led a team of 22 professionals in data auditing and validation, designed strategic KPIs and built executive Power BI dashboards for senior management. Before working in data, I managed sales, stock and suppliers in a retail business, so I know small-business problems first-hand.',
  ],
  experience: [
    { role: 'Data analyst', company: 'Buenos Aires City Police', period: '2025 – 2026' },
    { role: 'Operations Manager · Crime Map', company: 'Buenos Aires City Government', period: '2023 – 2025' },
    { role: 'Data analyst', company: 'Buenos Aires City Government', period: '2018 – 2023' },
    { role: 'Retail sales manager', company: 'ERCAS', period: '2015 – 2018' },
  ],
  education: profileEs.education,
  highlights: [
    { value: '6+ years', label: 'working with data' },
    { value: '22', label: 'professionals led' },
    { value: '1,800+', label: 'LinkedIn followers' },
  ],
  skills: [
    'SQL and data modeling',
    'Power BI and DAX',
    'Looker Studio',
    'Advanced Excel and Power Query',
    'Python (pandas)',
    'ETL and automation',
    'Data quality and validation',
    'KPI design',
    'QGIS and geospatial data',
  ],
}

const profilePt: Profile = {
  headline: 'Analista de dados · Business Intelligence · SQL · Power BI · ETL',
  bio: [
    'Sou analista de dados com mais de 6 anos de experiência transformando dados em informações claras para a tomada de decisões. Trabalho com SQL, Power BI, Python e Excel desenvolvendo painéis, relatórios automáticos e análises que mostram o que está acontecendo, revelam padrões e melhoram resultados.',
    'No Governo da Cidade de Buenos Aires liderei uma equipe de 22 profissionais em auditoria e validação de dados, desenhei indicadores estratégicos e desenvolvi painéis executivos em Power BI para a alta direção. Antes de trabalhar com dados, gerenciei vendas, estoque e fornecedores no comércio: conheço de perto os problemas de uma pequena empresa.',
  ],
  experience: [
    { role: 'Analista de dados', company: 'Polícia da Cidade de Buenos Aires', period: '2025 – 2026' },
    { role: 'Gerente Operacional · Mapa do Crime', company: 'Governo da Cidade de Buenos Aires', period: '2023 – 2025' },
    { role: 'Analista de dados', company: 'Governo da Cidade de Buenos Aires', period: '2018 – 2023' },
    { role: 'Responsável por vendas no varejo', company: 'ERCAS', period: '2015 – 2018' },
  ],
  education: profileEs.education,
  highlights: [
    { value: '+6 anos', label: 'trabalhando com dados' },
    { value: '22', label: 'profissionais liderados' },
    { value: '+1.800', label: 'seguidores no LinkedIn' },
  ],
  skills: [
    'SQL e modelagem de dados',
    'Power BI e DAX',
    'Looker Studio',
    'Excel avançado e Power Query',
    'Python (pandas)',
    'ETL e automação',
    'Qualidade e validação de dados',
    'Desenho de indicadores (KPI)',
    'QGIS e dados georreferenciados',
  ],
}

export const profileByLocale: Record<Locale, Profile> = { es: profileEs, en: profileEn, pt: profilePt }
export const postsByLocale: Record<Locale, LinkedInPost[]> = { es: postsEs, en: postsEn, pt: postsPt }

/** Compatibilidad: datos en español. */
export const profile = profileEs
export const linkedinPosts = postsEs

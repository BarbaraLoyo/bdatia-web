/**
 * Contenido de los servicios. Cada servicio tiene su propia página en
 * /servicios/[slug] (mejor para Google) y una tarjeta en la portada.
 */
export type Service = {
  slug: string
  name: string
  cardTitle: string
  cardText: string
  result: string
  seoTitle: string
  seoDescription: string
  h1: string
  intro: string
  pains: string[]
  includes: string[]
  tools: string[]
  timeline: string
  faqs: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: 'dashboards-power-bi',
    name: 'Tableros de control',
    cardTitle: 'Tableros de control (dashboards)',
    cardText:
      'Ventas, stock, gastos y caja en una sola pantalla, actualizados solos. En Power BI, Looker Studio o Excel.',
    result: 'Decidís mirando números del día, no del mes pasado.',
    seoTitle: 'Dashboards en Power BI y Looker Studio para empresas | BDatia',
    seoDescription:
      'Armamos tableros de control en Power BI, Looker Studio o Excel con tus datos reales: ventas, stock, gastos y caja en una pantalla. Pymes y empresas de Argentina.',
    h1: 'Tableros de control en Power BI y Looker Studio',
    intro:
      'Un tablero de control junta en una sola pantalla los números que necesitás para decidir: cuánto vendiste, qué productos rotan, cómo vienen los gastos y la caja. Lo conectamos a tus fuentes (Excel, Google Sheets, tu sistema de gestión o una base de datos) para que se actualice sin copiar y pegar.',
    pains: [
      'Pedís un número y tardan días en armarlo.',
      'Cada área trae su propio Excel y los totales no coinciden.',
      'Te enterás tarde de que un producto se quedó sin stock o un gasto se disparó.',
      'Tenés un Power BI que nadie usa porque no responde las preguntas del negocio.',
    ],
    includes: [
      'Definición de los indicadores que importan para tu negocio (no más de 8–10 por tablero).',
      'Conexión a tus fuentes de datos y actualización automática.',
      'Diseño claro para la dirección y vistas de detalle para cada área.',
      'Alertas cuando un indicador sale de rango.',
      'Capacitación al equipo y documentación de cada indicador.',
    ],
    tools: ['Power BI', 'Looker Studio', 'Excel', 'Google Sheets', 'SQL'],
    timeline: 'Un primer tablero suele estar funcionando en 2 a 4 semanas.',
    faqs: [
      {
        q: '¿Power BI o Looker Studio?',
        a: 'Si tu empresa trabaja con Microsoft 365 y Excel, Power BI suele ser la mejor opción. Si usás Google Workspace, Google Sheets o Google Ads, Looker Studio es más simple y no requiere licencias. Lo definimos en el diagnóstico.',
      },
      {
        q: '¿Necesito tener los datos ordenados antes?',
        a: 'No. Ordenar y unificar las fuentes es parte del trabajo. Si los datos están muy desordenados, empezamos por ahí.',
      },
      {
        q: '¿Qué pasa si después quiero agregar indicadores?',
        a: 'Podés pedir ajustes puntuales o contratar un abono mensual de mantenimiento y mejoras.',
      },
    ],
  },
  {
    slug: 'automatizar-excel',
    name: 'Automatización de reportes',
    cardTitle: 'Automatización de reportes y Excel',
    cardText:
      'Lo que hoy tu equipo arma a mano cada semana, sale solo: consolidación de planillas, reportes y alertas.',
    result: 'Horas de copiar y pegar que pasan a ser minutos.',
    seoTitle: 'Automatizar reportes y planillas de Excel | BDatia',
    seoDescription:
      'Automatizamos reportes y planillas de Excel con Power Query, Python y flujos programados. Menos tareas manuales, menos errores y reportes listos a tiempo.',
    h1: 'Automatización de reportes y planillas de Excel',
    intro:
      'Si cada semana o cada fin de mes alguien de tu equipo descarga archivos, copia columnas, arma tablas dinámicas y manda el reporte por mail, ese proceso se puede automatizar. Lo dejamos funcionando con controles para que no se rompa cuando cambia un dato.',
    pains: [
      'El cierre mensual depende de una persona y de muchas planillas.',
      'Un error de copiar y pegar llega hasta la dirección.',
      'El reporte siempre sale tarde.',
      'Nadie se anima a tocar el Excel “maestro” porque se rompe.',
    ],
    includes: [
      'Relevamiento del proceso actual paso a paso.',
      'Consolidación automática de planillas y exportaciones de sistemas.',
      'Validaciones que avisan si falta un dato o algo no cierra.',
      'Reporte final listo para enviar o publicado en un tablero.',
      'Documentación para que tu equipo pueda mantenerlo.',
    ],
    tools: ['Excel', 'Power Query', 'Python (pandas)', 'SQL', 'Google Sheets'],
    timeline: 'Un reporte recurrente suele quedar automatizado en 1 a 3 semanas.',
    faqs: [
      {
        q: '¿Tengo que cambiar de sistema?',
        a: 'No. Trabajamos con lo que ya usás: Excel, Google Sheets y las exportaciones de tu sistema de gestión.',
      },
      {
        q: '¿Mi equipo va a poder usarlo?',
        a: 'Sí. La idea es que el proceso quede más simple que el actual, documentado y con una capacitación corta.',
      },
      {
        q: '¿Cuánto tiempo se ahorra?',
        a: 'Depende del proceso. En un caso de cierre mensual pasamos de 2 semanas a 3 días. En el diagnóstico estimamos el ahorro para tu caso.',
      },
    ],
  },
  {
    slug: 'limpieza-de-datos',
    name: 'Orden y limpieza de datos',
    cardTitle: 'Orden y limpieza de datos',
    cardText:
      'Unificamos planillas y sistemas en una sola base confiable: sin duplicados, sin errores y con reglas claras.',
    result: 'Una sola versión de la verdad para toda la empresa.',
    seoTitle: 'Limpieza y unificación de datos y planillas Excel | BDatia',
    seoDescription:
      'Unificamos planillas de Excel y datos de sistemas en una base única y confiable: eliminamos duplicados, corregimos errores y dejamos controles de calidad.',
    h1: 'Orden, limpieza y calidad de datos',
    intro:
      'Clientes repetidos, productos con tres nombres distintos, fechas en formatos mezclados: con datos así, cualquier reporte miente. Ordenamos y unificamos tu información y dejamos reglas para que se mantenga limpia.',
    pains: [
      'Tenés la misma información en varias planillas y no coinciden.',
      'Hay clientes o productos duplicados con nombres distintos.',
      'Los reportes dan resultados diferentes según quién los arme.',
      'No sabés de qué fuente sale cada número.',
    ],
    includes: [
      'Inventario de todas las fuentes de datos.',
      'Limpieza: duplicados, formatos, errores y valores faltantes.',
      'Base unificada con códigos y nombres únicos.',
      'Reglas de validación y controles automáticos.',
      'Trazabilidad: de dónde sale cada dato.',
    ],
    tools: ['Excel', 'Power Query', 'SQL', 'Python (pandas)'],
    timeline: 'Depende del volumen; un primer ordenamiento suele llevar 2 a 4 semanas.',
    faqs: [
      {
        q: '¿Se pierden datos en el proceso?',
        a: 'No. Trabajamos sobre copias y documentamos cada regla de limpieza para que puedas revisarla.',
      },
      {
        q: '¿Qué pasa con los datos nuevos?',
        a: 'Dejamos validaciones y plantillas para que la información nueva entre ordenada.',
      },
    ],
  },
  {
    slug: 'diagnostico-de-datos',
    name: 'Diagnóstico de datos',
    cardTitle: 'Diagnóstico de datos e indicadores',
    cardText:
      'Revisamos tus planillas y reportes, definimos qué medir y te damos un plan de prioridades claro.',
    result: 'Sabés por dónde empezar y cuánto te va a llevar.',
    seoTitle: 'Diagnóstico de datos e indicadores de gestión (KPI) | BDatia',
    seoDescription:
      'Revisamos tus datos, planillas y reportes, definimos los indicadores de gestión (KPI) que importan y armamos un plan de acción priorizado para tu empresa.',
    h1: 'Diagnóstico de datos e indicadores de gestión',
    intro:
      'Antes de armar tableros o automatizar, conviene saber en qué estado están tus datos y qué necesitás medir. El diagnóstico te da un mapa claro: qué fuentes tenés, qué problemas hay, qué indicadores mirar y en qué orden resolverlo.',
    pains: [
      'Sabés que tus datos están desordenados pero no por dónde empezar.',
      'Tenés muchos números y pocas respuestas.',
      'Los indicadores se interpretan distinto según quién los lea.',
    ],
    includes: [
      'Reunión inicial para entender el negocio y las decisiones clave.',
      'Revisión de planillas, reportes y sistemas actuales.',
      'Definición de indicadores con fórmula, fuente y responsable.',
      'Informe con problemas encontrados y plan priorizado.',
      'Estimación de plazos y costos de cada mejora.',
    ],
    tools: ['Excel', 'SQL', 'Power BI', 'Looker Studio'],
    timeline: 'Entre 1 y 2 semanas según el tamaño de la empresa.',
    faqs: [
      {
        q: '¿El diagnóstico tiene costo?',
        a: 'La primera reunión de 30 minutos es sin cargo. El diagnóstico completo, con revisión de datos e informe, se cotiza según el tamaño de la empresa.',
      },
      {
        q: '¿Qué necesito preparar?',
        a: 'Solo los reportes o planillas que usan hoy y las preguntas que te gustaría poder responder con datos.',
      },
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

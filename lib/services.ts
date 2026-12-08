import type { Locale } from '@/lib/i18n'

/**
 * Contenido de los servicios (en los tres idiomas). Cada servicio tiene su propia página en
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

const es: Service[] = [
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

const en: Service[] = [
  {
    slug: 'dashboards-power-bi',
    name: 'Dashboards',
    cardTitle: 'Business dashboards',
    cardText:
      'Sales, stock, expenses and cash flow on one screen, updated automatically. In Power BI, Looker Studio or Excel.',
    result: 'You decide based on today’s numbers, not last month’s.',
    seoTitle: 'Power BI and Looker Studio dashboards for businesses | BDatia',
    seoDescription:
      'We build dashboards in Power BI, Looker Studio or Excel with your real data: sales, stock, expenses and cash flow on one screen. For small businesses and companies.',
    h1: 'Dashboards in Power BI and Looker Studio',
    intro:
      'A dashboard brings together on one screen the numbers you need to make decisions: how much you sold, which products move, how expenses and cash flow are trending. We connect it to your sources (Excel, Google Sheets, your management system or a database) so it updates without copying and pasting.',
    pains: [
      'You ask for a number and it takes days to get it.',
      'Each team brings its own spreadsheet and the totals don’t match.',
      'You find out too late that a product ran out of stock or an expense spiked.',
      'You have a Power BI report nobody uses because it doesn’t answer business questions.',
    ],
    includes: [
      'Defining the KPIs that matter for your business (no more than 8–10 per dashboard).',
      'Connecting your data sources with automatic refresh.',
      'A clear design for management and detailed views for each team.',
      'Alerts when a KPI goes out of range.',
      'Team training and documentation of every KPI.',
    ],
    tools: ['Power BI', 'Looker Studio', 'Excel', 'Google Sheets', 'SQL'],
    timeline: 'A first dashboard is usually up and running in 2 to 4 weeks.',
    faqs: [
      {
        q: 'Power BI or Looker Studio?',
        a: 'If your company works with Microsoft 365 and Excel, Power BI is usually the best option. If you use Google Workspace, Google Sheets or Google Ads, Looker Studio is simpler and needs no licenses. We decide during the assessment.',
      },
      {
        q: 'Does my data need to be clean first?',
        a: 'No. Sorting out and unifying the sources is part of the job. If the data is very messy, we start there.',
      },
      {
        q: 'What if I want to add KPIs later?',
        a: 'You can request one-off changes or sign up for a monthly maintenance and improvement plan.',
      },
    ],
  },
  {
    slug: 'automatizar-excel',
    name: 'Report automation',
    cardTitle: 'Report and Excel automation',
    cardText:
      'What your team builds by hand every week now runs on its own: spreadsheet consolidation, reports and alerts.',
    result: 'Hours of copy and paste become minutes.',
    seoTitle: 'Automate Excel reports and spreadsheets | BDatia',
    seoDescription:
      'We automate Excel reports and spreadsheets with Power Query, Python and scheduled workflows. Fewer manual tasks, fewer errors and reports ready on time.',
    h1: 'Automating reports and Excel spreadsheets',
    intro:
      'If every week or every month-end someone on your team downloads files, copies columns, builds pivot tables and emails the report, that process can be automated. We leave it running with checks so it doesn’t break when the data changes.',
    pains: [
      'The month-end close depends on one person and many spreadsheets.',
      'A copy-and-paste error reaches senior management.',
      'The report is always late.',
      'Nobody dares to touch the “master” spreadsheet because it breaks.',
    ],
    includes: [
      'A step-by-step review of the current process.',
      'Automatic consolidation of spreadsheets and system exports.',
      'Validations that warn you when data is missing or something doesn’t add up.',
      'A final report ready to send or published on a dashboard.',
      'Documentation so your team can maintain it.',
    ],
    tools: ['Excel', 'Power Query', 'Python (pandas)', 'SQL', 'Google Sheets'],
    timeline: 'A recurring report is usually automated in 1 to 3 weeks.',
    faqs: [
      {
        q: 'Do I need to change systems?',
        a: 'No. We work with what you already use: Excel, Google Sheets and the exports from your management system.',
      },
      {
        q: 'Will my team be able to use it?',
        a: 'Yes. The goal is a simpler process than today’s, documented and with short training.',
      },
      {
        q: 'How much time does it save?',
        a: 'It depends on the process. In one month-end close project we went from 2 weeks to 3 days. We estimate the savings for your case during the assessment.',
      },
    ],
  },
  {
    slug: 'limpieza-de-datos',
    name: 'Data cleaning',
    cardTitle: 'Data cleaning and organization',
    cardText:
      'We unify spreadsheets and systems into one reliable base: no duplicates, no errors and clear rules.',
    result: 'A single version of the truth for the whole company.',
    seoTitle: 'Data cleaning and spreadsheet consolidation | BDatia',
    seoDescription:
      'We unify Excel spreadsheets and system data into a single reliable base: we remove duplicates, fix errors and set up data quality checks.',
    h1: 'Data cleaning, organization and quality',
    intro:
      'Repeated customers, products with three different names, dates in mixed formats: with data like that, every report lies. We organize and unify your information and set rules so it stays clean.',
    pains: [
      'The same information lives in several spreadsheets and they don’t match.',
      'Customers or products are duplicated under different names.',
      'Reports give different results depending on who builds them.',
      'You don’t know which source each number comes from.',
    ],
    includes: [
      'An inventory of all data sources.',
      'Cleaning: duplicates, formats, errors and missing values.',
      'A unified base with unique codes and names.',
      'Validation rules and automatic checks.',
      'Traceability: where each piece of data comes from.',
    ],
    tools: ['Excel', 'Power Query', 'SQL', 'Python (pandas)'],
    timeline: 'It depends on the volume; a first clean-up usually takes 2 to 4 weeks.',
    faqs: [
      {
        q: 'Is any data lost in the process?',
        a: 'No. We work on copies and document every cleaning rule so you can review it.',
      },
      {
        q: 'What about new data?',
        a: 'We set up validations and templates so new information comes in clean.',
      },
    ],
  },
  {
    slug: 'diagnostico-de-datos',
    name: 'Data assessment',
    cardTitle: 'Data and KPI assessment',
    cardText:
      'We review your spreadsheets and reports, define what to measure and give you a clear list of priorities.',
    result: 'You know where to start and how long it will take.',
    seoTitle: 'Data and KPI assessment for businesses | BDatia',
    seoDescription:
      'We review your data, spreadsheets and reports, define the KPIs that matter and build a prioritized action plan for your company.',
    h1: 'Data and KPI assessment',
    intro:
      'Before building dashboards or automating, it pays to know the state of your data and what you need to measure. The assessment gives you a clear map: which sources you have, what problems exist, which KPIs to track and in what order to fix things.',
    pains: [
      'You know your data is messy but not where to start.',
      'You have lots of numbers and few answers.',
      'KPIs are read differently depending on who looks at them.',
    ],
    includes: [
      'A kickoff meeting to understand the business and the key decisions.',
      'A review of current spreadsheets, reports and systems.',
      'KPI definitions with formula, source and owner.',
      'A report with the problems found and a prioritized plan.',
      'Time and cost estimates for each improvement.',
    ],
    tools: ['Excel', 'SQL', 'Power BI', 'Looker Studio'],
    timeline: 'Between 1 and 2 weeks depending on company size.',
    faqs: [
      {
        q: 'Does the assessment cost anything?',
        a: 'The first 30-minute call is free. The full assessment, with data review and report, is quoted according to the size of the company.',
      },
      {
        q: 'What do I need to prepare?',
        a: 'Just the reports or spreadsheets you use today and the questions you’d like to answer with data.',
      },
    ],
  },
]

const pt: Service[] = [
  {
    slug: 'dashboards-power-bi',
    name: 'Painéis de controle',
    cardTitle: 'Painéis de controle (dashboards)',
    cardText:
      'Vendas, estoque, gastos e caixa em uma única tela, atualizados automaticamente. Em Power BI, Looker Studio ou Excel.',
    result: 'Você decide com os números de hoje, não do mês passado.',
    seoTitle: 'Dashboards em Power BI e Looker Studio para empresas | BDatia',
    seoDescription:
      'Criamos painéis em Power BI, Looker Studio ou Excel com seus dados reais: vendas, estoque, gastos e caixa em uma tela. Para pequenas e grandes empresas.',
    h1: 'Painéis de controle em Power BI e Looker Studio',
    intro:
      'Um painel de controle reúne em uma única tela os números que você precisa para decidir: quanto vendeu, quais produtos giram, como evoluem os gastos e o caixa. Conectamos o painel às suas fontes (Excel, Google Sheets, seu sistema de gestão ou um banco de dados) para que ele se atualize sem copiar e colar.',
    pains: [
      'Você pede um número e leva dias para recebê-lo.',
      'Cada área traz sua própria planilha e os totais não batem.',
      'Você descobre tarde que um produto ficou sem estoque ou que um gasto disparou.',
      'Existe um Power BI que ninguém usa porque não responde às perguntas do negócio.',
    ],
    includes: [
      'Definição dos indicadores que importam para o seu negócio (no máximo 8–10 por painel).',
      'Conexão com suas fontes de dados e atualização automática.',
      'Design claro para a diretoria e visões detalhadas para cada área.',
      'Alertas quando um indicador sai da faixa esperada.',
      'Treinamento da equipe e documentação de cada indicador.',
    ],
    tools: ['Power BI', 'Looker Studio', 'Excel', 'Google Sheets', 'SQL'],
    timeline: 'Um primeiro painel costuma ficar pronto em 2 a 4 semanas.',
    faqs: [
      {
        q: 'Power BI ou Looker Studio?',
        a: 'Se sua empresa trabalha com Microsoft 365 e Excel, o Power BI costuma ser a melhor opção. Se você usa Google Workspace, Google Sheets ou Google Ads, o Looker Studio é mais simples e não exige licenças. Definimos isso no diagnóstico.',
      },
      {
        q: 'Preciso ter os dados organizados antes?',
        a: 'Não. Organizar e unificar as fontes faz parte do trabalho. Se os dados estiverem muito desorganizados, começamos por aí.',
      },
      {
        q: 'E se depois eu quiser adicionar indicadores?',
        a: 'Você pode pedir ajustes pontuais ou contratar um plano mensal de manutenção e melhorias.',
      },
    ],
  },
  {
    slug: 'automatizar-excel',
    name: 'Automação de relatórios',
    cardTitle: 'Automação de relatórios e Excel',
    cardText:
      'O que sua equipe monta à mão toda semana passa a sair sozinho: consolidação de planilhas, relatórios e alertas.',
    result: 'Horas de copiar e colar viram minutos.',
    seoTitle: 'Automatizar relatórios e planilhas de Excel | BDatia',
    seoDescription:
      'Automatizamos relatórios e planilhas de Excel com Power Query, Python e fluxos programados. Menos tarefas manuais, menos erros e relatórios no prazo.',
    h1: 'Automação de relatórios e planilhas de Excel',
    intro:
      'Se toda semana ou todo fechamento de mês alguém da sua equipe baixa arquivos, copia colunas, monta tabelas dinâmicas e envia o relatório por e-mail, esse processo pode ser automatizado. Deixamos tudo funcionando com controles para que não quebre quando um dado muda.',
    pains: [
      'O fechamento mensal depende de uma pessoa e de muitas planilhas.',
      'Um erro de copiar e colar chega até a diretoria.',
      'O relatório sempre atrasa.',
      'Ninguém se arrisca a mexer na planilha “mestra” porque ela quebra.',
    ],
    includes: [
      'Levantamento do processo atual, passo a passo.',
      'Consolidação automática de planilhas e exportações de sistemas.',
      'Validações que avisam se falta um dado ou se algo não fecha.',
      'Relatório final pronto para enviar ou publicado em um painel.',
      'Documentação para que sua equipe possa mantê-lo.',
    ],
    tools: ['Excel', 'Power Query', 'Python (pandas)', 'SQL', 'Google Sheets'],
    timeline: 'Um relatório recorrente costuma ficar automatizado em 1 a 3 semanas.',
    faqs: [
      {
        q: 'Preciso trocar de sistema?',
        a: 'Não. Trabalhamos com o que você já usa: Excel, Google Sheets e as exportações do seu sistema de gestão.',
      },
      {
        q: 'Minha equipe vai conseguir usar?',
        a: 'Sim. A ideia é que o processo fique mais simples que o atual, documentado e com um treinamento curto.',
      },
      {
        q: 'Quanto tempo se economiza?',
        a: 'Depende do processo. Em um caso de fechamento mensal passamos de 2 semanas para 3 dias. No diagnóstico estimamos a economia para o seu caso.',
      },
    ],
  },
  {
    slug: 'limpieza-de-datos',
    name: 'Limpeza de dados',
    cardTitle: 'Organização e limpeza de dados',
    cardText:
      'Unificamos planilhas e sistemas em uma única base confiável: sem duplicados, sem erros e com regras claras.',
    result: 'Uma única versão da verdade para toda a empresa.',
    seoTitle: 'Limpeza e unificação de dados e planilhas | BDatia',
    seoDescription:
      'Unificamos planilhas de Excel e dados de sistemas em uma base única e confiável: eliminamos duplicados, corrigimos erros e deixamos controles de qualidade.',
    h1: 'Organização, limpeza e qualidade de dados',
    intro:
      'Clientes repetidos, produtos com três nomes diferentes, datas em formatos misturados: com dados assim, qualquer relatório mente. Organizamos e unificamos suas informações e deixamos regras para que continuem limpas.',
    pains: [
      'A mesma informação está em várias planilhas e elas não batem.',
      'Há clientes ou produtos duplicados com nomes diferentes.',
      'Os relatórios dão resultados diferentes conforme quem os monta.',
      'Você não sabe de qual fonte vem cada número.',
    ],
    includes: [
      'Inventário de todas as fontes de dados.',
      'Limpeza: duplicados, formatos, erros e valores faltantes.',
      'Base unificada com códigos e nomes únicos.',
      'Regras de validação e controles automáticos.',
      'Rastreabilidade: de onde vem cada dado.',
    ],
    tools: ['Excel', 'Power Query', 'SQL', 'Python (pandas)'],
    timeline: 'Depende do volume; uma primeira organização costuma levar de 2 a 4 semanas.',
    faqs: [
      {
        q: 'Algum dado se perde no processo?',
        a: 'Não. Trabalhamos sobre cópias e documentamos cada regra de limpeza para que você possa revisá-la.',
      },
      {
        q: 'E os dados novos?',
        a: 'Deixamos validações e modelos para que as informações novas já entrem organizadas.',
      },
    ],
  },
  {
    slug: 'diagnostico-de-datos',
    name: 'Diagnóstico de dados',
    cardTitle: 'Diagnóstico de dados e indicadores',
    cardText:
      'Revisamos suas planilhas e relatórios, definimos o que medir e entregamos um plano de prioridades claro.',
    result: 'Você sabe por onde começar e quanto tempo vai levar.',
    seoTitle: 'Diagnóstico de dados e indicadores de gestão (KPI) | BDatia',
    seoDescription:
      'Revisamos seus dados, planilhas e relatórios, definimos os indicadores (KPI) que importam e montamos um plano de ação priorizado para sua empresa.',
    h1: 'Diagnóstico de dados e indicadores de gestão',
    intro:
      'Antes de criar painéis ou automatizar, vale saber em que estado estão seus dados e o que você precisa medir. O diagnóstico entrega um mapa claro: quais fontes existem, quais problemas há, quais indicadores acompanhar e em que ordem resolver.',
    pains: [
      'Você sabe que seus dados estão desorganizados, mas não sabe por onde começar.',
      'Você tem muitos números e poucas respostas.',
      'Os indicadores são interpretados de forma diferente conforme quem os lê.',
    ],
    includes: [
      'Reunião inicial para entender o negócio e as decisões-chave.',
      'Revisão das planilhas, relatórios e sistemas atuais.',
      'Definição de indicadores com fórmula, fonte e responsável.',
      'Relatório com os problemas encontrados e um plano priorizado.',
      'Estimativa de prazos e custos de cada melhoria.',
    ],
    tools: ['Excel', 'SQL', 'Power BI', 'Looker Studio'],
    timeline: 'Entre 1 e 2 semanas, conforme o porte da empresa.',
    faqs: [
      {
        q: 'O diagnóstico tem custo?',
        a: 'A primeira reunião de 30 minutos é gratuita. O diagnóstico completo, com revisão de dados e relatório, é orçado conforme o porte da empresa.',
      },
      {
        q: 'O que preciso preparar?',
        a: 'Apenas os relatórios ou planilhas que vocês usam hoje e as perguntas que gostaria de responder com dados.',
      },
    ],
  },
]

export const servicesByLocale: Record<Locale, Service[]> = { es, en, pt }

/** Servicios en español (los usan el sitemap y los datos estructurados). */
export const services = es

export function getServices(lang: Locale) {
  return servicesByLocale[lang] ?? es
}

export function getService(lang: Locale, slug: string) {
  return getServices(lang).find((s) => s.slug === slug)
}

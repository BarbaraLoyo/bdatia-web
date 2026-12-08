import type { Locale } from '@/lib/i18n'

/**
 * Contenido de las páginas /pymes, /empresas y /privacidad en los tres idiomas.
 * Para publicar un precio, completá `price` en el paquete (ej: 'Desde $ 250.000').
 */
export type Pack = { name: string; for: string; includes: string[]; time: string; price?: string; highlight?: boolean }

type PymesContent = {
  seoTitle: string
  seoDescription: string
  eyebrow: string
  title: string
  intro: string
  book: string
  seePackages: string
  situationsTitle: string
  situations: { t: string; d: string }[]
  outcomeLabel: string
  outcome: string
  packagesTitle: string
  packagesSubtitle: string
  packs: Pack[]
  ctaTitle: string
}

type EmpresasContent = {
  seoTitle: string
  seoDescription: string
  eyebrow: string
  title: string
  intro: string
  book: string
  seeCases: string
  areasTitle: string
  areas: { t: string; d: string }[]
  howTitle: string
  how: string[]
  packsTitle: string
  packs: Pack[]
  ctaTitle: string
  ctaText: string
}

type PrivacyContent = {
  seoTitle: string
  seoDescription: string
  title: string
  updated: string
  sections: { h: string; p: string[] }[]
  rightsTitle: string
  rightsText: (email: string) => string
  unsubscribe: string
  authority: string
}

export const pymes: Record<Locale, PymesContent> = {
  es: {
    seoTitle: 'Ordenar los datos y Excel de tu pyme | Tableros de control',
    seoDescription:
      'Para pymes que manejan todo en Excel: ordenamos tus planillas, armamos un tablero de control de ventas, stock y gastos y automatizamos los reportes. Paquetes con alcance cerrado.',
    eyebrow: 'Para pymes',
    title: 'Tus números claros, sin pasar el fin de semana en Excel',
    intro:
      'Ordenamos las planillas que ya usás, armamos un tablero con lo que necesitás mirar cada semana y automatizamos los reportes. Sin cambiar de sistema y con un precio cerrado desde el principio.',
    book: 'Agendar diagnóstico gratis',
    seePackages: 'Ver paquetes',
    situationsTitle: 'Lo que resolvemos en pymes',
    situations: [
      { t: 'Comercios y distribuidoras', d: 'Ventas, márgenes y stock por producto y sucursal, con alertas de faltantes.' },
      { t: 'Estudios y servicios profesionales', d: 'Horas, facturación y rentabilidad por cliente sin planillas paralelas.' },
      { t: 'Fábricas y talleres', d: 'Costos, producción y pedidos en un solo lugar, actualizados.' },
    ],
    outcomeLabel: 'Lo que obtenés:',
    outcome:
      'un tablero que se actualiza solo, una sola versión de los números y horas libres para tu equipo. Todo documentado y explicado, para que no dependas de nadie.',
    packagesTitle: 'Paquetes para pymes',
    packagesSubtitle: 'Alcance definido, plazos claros y precio cerrado antes de empezar.',
    packs: [
      {
        name: 'Diagnóstico',
        for: 'Para saber por dónde empezar',
        includes: ['Reunión inicial sin cargo', 'Revisión de tus planillas y reportes', 'Informe con prioridades y presupuesto'],
        time: 'Alrededor de 1 semana',
      },
      {
        name: 'Arranque Pyme',
        for: 'Tu primer tablero de control',
        includes: ['Orden y unificación de planillas', 'Un tablero con 6–10 indicadores clave', 'Actualización automática', 'Capacitación al equipo'],
        time: 'Entre 2 y 4 semanas',
        highlight: true,
      },
      {
        name: 'Abono mensual',
        for: 'Para seguir mejorando',
        includes: ['Mantenimiento del tablero', 'Ajustes y nuevos indicadores', 'Soporte por WhatsApp y email'],
        time: 'Mensual, sin permanencia mínima',
      },
    ],
    ctaTitle: 'Empezá por una charla de 30 minutos',
  },
  en: {
    seoTitle: 'Get your small business data and Excel in order | Dashboards',
    seoDescription:
      'For small businesses that run on Excel: we clean up your spreadsheets, build a sales, stock and expenses dashboard and automate your reports. Fixed-scope packages.',
    eyebrow: 'For small businesses',
    title: 'Clear numbers, without spending the weekend in Excel',
    intro:
      'We organize the spreadsheets you already use, build a dashboard with what you need to check every week and automate your reports. No system change, and a fixed price from the start.',
    book: 'Book a free assessment',
    seePackages: 'See packages',
    situationsTitle: 'What we solve for small businesses',
    situations: [
      { t: 'Shops and distributors', d: 'Sales, margins and stock by product and branch, with stock-out alerts.' },
      { t: 'Professional services firms', d: 'Hours, billing and profitability by client without parallel spreadsheets.' },
      { t: 'Factories and workshops', d: 'Costs, production and orders in one place, always up to date.' },
    ],
    outcomeLabel: 'What you get:',
    outcome:
      'a dashboard that updates itself, a single version of the numbers and free hours for your team. Everything documented and explained, so you don’t depend on anyone.',
    packagesTitle: 'Packages for small businesses',
    packagesSubtitle: 'Defined scope, clear timelines and a fixed price before we start.',
    packs: [
      {
        name: 'Assessment',
        for: 'To know where to start',
        includes: ['Free kickoff call', 'Review of your spreadsheets and reports', 'Report with priorities and a quote'],
        time: 'About 1 week',
      },
      {
        name: 'Small Business Starter',
        for: 'Your first dashboard',
        includes: ['Spreadsheet clean-up and consolidation', 'A dashboard with 6–10 key KPIs', 'Automatic refresh', 'Team training'],
        time: '2 to 4 weeks',
        highlight: true,
      },
      {
        name: 'Monthly plan',
        for: 'To keep improving',
        includes: ['Dashboard maintenance', 'Adjustments and new KPIs', 'Support by WhatsApp and email'],
        time: 'Monthly, no minimum term',
      },
    ],
    ctaTitle: 'Start with a 30-minute call',
  },
  pt: {
    seoTitle: 'Organize os dados e o Excel da sua pequena empresa | Painéis',
    seoDescription:
      'Para pequenas empresas que controlam tudo no Excel: organizamos suas planilhas, criamos um painel de vendas, estoque e gastos e automatizamos os relatórios. Pacotes com escopo fechado.',
    eyebrow: 'Para pequenas empresas',
    title: 'Seus números claros, sem passar o fim de semana no Excel',
    intro:
      'Organizamos as planilhas que você já usa, criamos um painel com o que você precisa acompanhar toda semana e automatizamos os relatórios. Sem trocar de sistema e com preço fechado desde o início.',
    book: 'Agendar diagnóstico grátis',
    seePackages: 'Ver pacotes',
    situationsTitle: 'O que resolvemos em pequenas empresas',
    situations: [
      { t: 'Lojas e distribuidoras', d: 'Vendas, margens e estoque por produto e filial, com alertas de falta.' },
      { t: 'Escritórios e serviços profissionais', d: 'Horas, faturamento e rentabilidade por cliente sem planilhas paralelas.' },
      { t: 'Fábricas e oficinas', d: 'Custos, produção e pedidos em um só lugar, sempre atualizados.' },
    ],
    outcomeLabel: 'O que você recebe:',
    outcome:
      'um painel que se atualiza sozinho, uma única versão dos números e horas livres para sua equipe. Tudo documentado e explicado, para você não depender de ninguém.',
    packagesTitle: 'Pacotes para pequenas empresas',
    packagesSubtitle: 'Escopo definido, prazos claros e preço fechado antes de começar.',
    packs: [
      {
        name: 'Diagnóstico',
        for: 'Para saber por onde começar',
        includes: ['Reunião inicial gratuita', 'Revisão das suas planilhas e relatórios', 'Relatório com prioridades e orçamento'],
        time: 'Cerca de 1 semana',
      },
      {
        name: 'Início Pequena Empresa',
        for: 'Seu primeiro painel de controle',
        includes: ['Organização e unificação de planilhas', 'Um painel com 6–10 indicadores-chave', 'Atualização automática', 'Treinamento da equipe'],
        time: 'De 2 a 4 semanas',
        highlight: true,
      },
      {
        name: 'Plano mensal',
        for: 'Para continuar melhorando',
        includes: ['Manutenção do painel', 'Ajustes e novos indicadores', 'Suporte por WhatsApp e e-mail'],
        time: 'Mensal, sem fidelidade mínima',
      },
    ],
    ctaTitle: 'Comece com uma conversa de 30 minutos',
  },
}

export const empresas: Record<Locale, EmpresasContent> = {
  es: {
    seoTitle: 'Consultoría de business intelligence para empresas',
    seoDescription:
      'Modelos de datos, indicadores únicos y tableros en Power BI o Looker para áreas de finanzas, operaciones y comercial. Integración de fuentes, calidad de datos y documentación.',
    eyebrow: 'Para empresas medianas y grandes',
    title: 'Reportes confiables que no dependen de una sola persona',
    intro:
      'Cuando cada área tiene su planilla y su número, las reuniones se van en discutir cuál es el correcto. Construimos una base de datos única, indicadores con una sola definición y tableros que se actualizan solos.',
    book: 'Coordinar una reunión',
    seeCases: 'Ver casos',
    areasTitle: 'Áreas en las que trabajamos',
    areas: [
      { t: 'Finanzas y administración', d: 'Cierre mensual automatizado, conciliaciones con validaciones y reportes de gestión confiables.' },
      { t: 'Operaciones y abastecimiento', d: 'Stock, rotación, niveles de servicio y alertas tempranas en un tablero único.' },
      { t: 'Comercial y dirección', d: 'Ventas, márgenes y presupuesto vs. real con una sola definición de cada indicador.' },
    ],
    howTitle: 'Cómo lo hacemos',
    how: [
      'Diccionario de indicadores: cada KPI con fórmula, fuente y responsable.',
      'Integración de sistemas de gestión, planillas y bases de datos.',
      'Reglas de calidad y controles automáticos sobre los datos.',
      'Tableros por nivel: dirección, gerencias y equipos.',
      'Documentación técnica y transferencia al equipo interno.',
      'Acuerdo de confidencialidad y accesos mínimos necesarios.',
    ],
    packsTitle: 'Formas de trabajo',
    packs: [
      {
        name: 'Diagnóstico de datos',
        for: 'Relevamiento y hoja de ruta',
        includes: ['Entrevistas con las áreas clave', 'Inventario y evaluación de fuentes', 'Hoja de ruta priorizada con estimaciones'],
        time: '1 a 2 semanas',
      },
      {
        name: 'Proyecto a medida',
        for: 'Implementación por etapas',
        includes: ['Modelo de datos e indicadores', 'Tableros e integraciones', 'Automatización de procesos de reporte', 'Validación con usuarios'],
        time: 'Por etapas de 3 a 6 semanas',
        highlight: true,
      },
      {
        name: 'Soporte continuo',
        for: 'Evolución y mantenimiento',
        includes: ['Horas mensuales de mejoras', 'Monitoreo de calidad de datos', 'Atención prioritaria'],
        time: 'Mensual',
      },
    ],
    ctaTitle: 'Contanos el desafío de tu área',
    ctaText: 'Coordinamos una reunión para entender el contexto y proponerte un primer alcance.',
  },
  en: {
    seoTitle: 'Business intelligence consulting for companies',
    seoDescription:
      'Data models, single-definition KPIs and Power BI or Looker dashboards for finance, operations and sales teams. Source integration, data quality and documentation.',
    eyebrow: 'For mid-size and large companies',
    title: 'Reliable reporting that doesn’t depend on a single person',
    intro:
      'When every team has its own spreadsheet and its own number, meetings are spent arguing about which one is right. We build a single data base, KPIs with one definition and dashboards that update themselves.',
    book: 'Schedule a meeting',
    seeCases: 'See case studies',
    areasTitle: 'Areas we work in',
    areas: [
      { t: 'Finance and administration', d: 'Automated month-end close, reconciliations with validations and reliable management reports.' },
      { t: 'Operations and supply', d: 'Stock, turnover, service levels and early alerts in a single dashboard.' },
      { t: 'Sales and management', d: 'Sales, margins and budget vs. actuals with one definition for every KPI.' },
    ],
    howTitle: 'How we do it',
    how: [
      'KPI dictionary: every KPI with its formula, source and owner.',
      'Integration of management systems, spreadsheets and databases.',
      'Quality rules and automatic checks on the data.',
      'Dashboards by level: leadership, managers and teams.',
      'Technical documentation and handover to the internal team.',
      'Confidentiality agreement and minimum necessary access.',
    ],
    packsTitle: 'Ways of working',
    packs: [
      {
        name: 'Data assessment',
        for: 'Discovery and roadmap',
        includes: ['Interviews with key teams', 'Source inventory and evaluation', 'Prioritized roadmap with estimates'],
        time: '1 to 2 weeks',
      },
      {
        name: 'Custom project',
        for: 'Implementation in stages',
        includes: ['Data model and KPIs', 'Dashboards and integrations', 'Reporting process automation', 'User validation'],
        time: 'Stages of 3 to 6 weeks',
        highlight: true,
      },
      {
        name: 'Ongoing support',
        for: 'Evolution and maintenance',
        includes: ['Monthly improvement hours', 'Data quality monitoring', 'Priority support'],
        time: 'Monthly',
      },
    ],
    ctaTitle: 'Tell us about your team’s challenge',
    ctaText: 'We’ll set up a meeting to understand the context and propose a first scope.',
  },
  pt: {
    seoTitle: 'Consultoria de business intelligence para empresas',
    seoDescription:
      'Modelos de dados, indicadores únicos e painéis em Power BI ou Looker para áreas de finanças, operações e comercial. Integração de fontes, qualidade de dados e documentação.',
    eyebrow: 'Para médias e grandes empresas',
    title: 'Relatórios confiáveis que não dependem de uma única pessoa',
    intro:
      'Quando cada área tem sua planilha e seu número, as reuniões viram discussões sobre qual é o certo. Construímos uma base de dados única, indicadores com uma só definição e painéis que se atualizam sozinhos.',
    book: 'Agendar uma reunião',
    seeCases: 'Ver casos',
    areasTitle: 'Áreas em que trabalhamos',
    areas: [
      { t: 'Finanças e administração', d: 'Fechamento mensal automatizado, conciliações com validações e relatórios gerenciais confiáveis.' },
      { t: 'Operações e suprimentos', d: 'Estoque, giro, níveis de serviço e alertas antecipados em um painel único.' },
      { t: 'Comercial e diretoria', d: 'Vendas, margens e orçado vs. realizado com uma única definição de cada indicador.' },
    ],
    howTitle: 'Como fazemos',
    how: [
      'Dicionário de indicadores: cada KPI com fórmula, fonte e responsável.',
      'Integração de sistemas de gestão, planilhas e bancos de dados.',
      'Regras de qualidade e controles automáticos sobre os dados.',
      'Painéis por nível: diretoria, gerências e equipes.',
      'Documentação técnica e transferência para a equipe interna.',
      'Acordo de confidencialidade e acessos mínimos necessários.',
    ],
    packsTitle: 'Formas de trabalho',
    packs: [
      {
        name: 'Diagnóstico de dados',
        for: 'Levantamento e roteiro',
        includes: ['Entrevistas com as áreas-chave', 'Inventário e avaliação das fontes', 'Roteiro priorizado com estimativas'],
        time: '1 a 2 semanas',
      },
      {
        name: 'Projeto sob medida',
        for: 'Implementação por etapas',
        includes: ['Modelo de dados e indicadores', 'Painéis e integrações', 'Automação dos processos de relatório', 'Validação com usuários'],
        time: 'Etapas de 3 a 6 semanas',
        highlight: true,
      },
      {
        name: 'Suporte contínuo',
        for: 'Evolução e manutenção',
        includes: ['Horas mensais de melhorias', 'Monitoramento da qualidade dos dados', 'Atendimento prioritário'],
        time: 'Mensal',
      },
    ],
    ctaTitle: 'Conte o desafio da sua área',
    ctaText: 'Agendamos uma reunião para entender o contexto e propor um primeiro escopo.',
  },
}

export const privacy: Record<Locale, PrivacyContent> = {
  es: {
    seoTitle: 'Política de privacidad',
    seoDescription: 'Cómo BDatia trata los datos personales que recibe a través del sitio web.',
    title: 'Política de privacidad',
    updated: 'Última actualización: diciembre de 2026.',
    sections: [
      {
        h: 'Qué datos recibimos',
        p: [
          'Cuando completás el formulario de contacto o descargás el curso gratuito, recibimos los datos que ingresás: nombre, email y, si los completás, empresa, teléfono, tamaño de la empresa y tu mensaje.',
        ],
      },
      {
        h: 'Para qué los usamos',
        p: [
          'Para responder tu consulta y, solo si lo aceptaste, para enviarte novedades, casos y recursos por email. No vendemos ni cedemos tus datos a terceros.',
        ],
      },
      {
        h: 'Dónde se guardan',
        p: [
          'Los mensajes se reciben por correo electrónico y las suscripciones se gestionan en Zoho Campaigns, que actúa como proveedor de servicio.',
        ],
      },
    ],
    rightsTitle: 'Tus derechos',
    rightsText: (email) => `Podés pedir acceso, rectificación o eliminación de tus datos escribiendo a ${email}.`,
    unsubscribe: 'Cada email del newsletter incluye un enlace para darte de baja.',
    authority:
      'La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley N.° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
  },
  en: {
    seoTitle: 'Privacy policy',
    seoDescription: 'How BDatia handles the personal data it receives through this website.',
    title: 'Privacy policy',
    updated: 'Last updated: December 2026.',
    sections: [
      {
        h: 'What data we receive',
        p: [
          'When you fill in the contact form or download the free course, we receive the data you enter: name, email and, if you provide them, company, phone, company size and your message.',
        ],
      },
      {
        h: 'What we use it for',
        p: [
          'To answer your inquiry and, only if you agreed, to send you news, case studies and resources by email. We never sell or transfer your data to third parties.',
        ],
      },
      {
        h: 'Where it is stored',
        p: [
          'Messages are received by email and subscriptions are managed in Zoho Campaigns, which acts as a service provider.',
        ],
      },
    ],
    rightsTitle: 'Your rights',
    rightsText: (email) => `You can request access to, correction or deletion of your data by writing to ${email}.`,
    unsubscribe: 'Every newsletter email includes a link to unsubscribe.',
    authority:
      'BDatia is based in Argentina. Argentina’s Agency for Access to Public Information, as the authority enforcing Law No. 25,326 on personal data protection, handles complaints from anyone whose rights have been affected by non-compliance with data protection rules.',
  },
  pt: {
    seoTitle: 'Política de privacidade',
    seoDescription: 'Como a BDatia trata os dados pessoais que recebe por meio do site.',
    title: 'Política de privacidade',
    updated: 'Última atualização: dezembro de 2026.',
    sections: [
      {
        h: 'Quais dados recebemos',
        p: [
          'Quando você preenche o formulário de contato ou baixa o curso gratuito, recebemos os dados informados: nome, e-mail e, se você preencher, empresa, telefone, porte da empresa e sua mensagem.',
        ],
      },
      {
        h: 'Para que os usamos',
        p: [
          'Para responder sua consulta e, apenas se você autorizou, para enviar novidades, casos e recursos por e-mail. Não vendemos nem cedemos seus dados a terceiros.',
        ],
      },
      {
        h: 'Onde são armazenados',
        p: [
          'As mensagens são recebidas por e-mail e as inscrições são gerenciadas no Zoho Campaigns, que atua como prestador de serviço.',
        ],
      },
    ],
    rightsTitle: 'Seus direitos',
    rightsText: (email) => `Você pode solicitar acesso, correção ou exclusão dos seus dados escrevendo para ${email}.`,
    unsubscribe: 'Cada e-mail da newsletter inclui um link para cancelar a inscrição.',
    authority:
      'A BDatia está sediada na Argentina. A Agência de Acesso à Informação Pública, como órgão de controle da Lei n.º 25.326 de proteção de dados pessoais, atende às denúncias e reclamações de quem tiver seus direitos afetados pelo descumprimento dessas normas.',
  },
}

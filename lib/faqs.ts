import type { Locale } from '@/lib/i18n'

type Faq = { q: string; a: string }

const es: Faq[] = [
  {
    q: '¿Cuánto cuesta trabajar con BDatia?',
    a: 'Depende del alcance. La primera reunión de 30 minutos es sin cargo; después te enviamos una propuesta con alcance, plazos y precio cerrado. Para pymes tenemos paquetes de alcance definido.',
  },
  {
    q: '¿Trabajan con empresas chicas?',
    a: 'Sí. Trabajamos con pymes que manejan todo en Excel y quieren ordenarse sin contratar un área de sistemas.',
  },
  {
    q: '¿Tengo que cambiar mi sistema de gestión?',
    a: 'No. Trabajamos con lo que ya usás: Excel, Google Sheets, exportaciones de tu sistema o bases de datos.',
  },
  {
    q: '¿Mis datos están seguros?',
    a: 'Trabajamos con los accesos mínimos necesarios, no compartimos información de clientes y podemos firmar un acuerdo de confidencialidad antes de empezar.',
  },
  {
    q: '¿Dónde están? ¿Trabajan de forma remota?',
    a: 'Estamos en la Ciudad de Buenos Aires y trabajamos de forma remota con empresas de todo el país, con reuniones por videollamada.',
  },
  {
    q: '¿Qué pasa cuando termina el proyecto?',
    a: 'Te dejamos todo documentado y capacitamos a tu equipo. Si querés, seguimos con un abono mensual de mantenimiento y mejoras.',
  },
]

const en: Faq[] = [
  {
    q: 'How much does it cost to work with BDatia?',
    a: 'It depends on the scope. The first 30-minute call is free; after that we send you a proposal with a fixed scope, timeline and price. For small businesses we offer fixed-scope packages.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Yes. We work with small businesses that run everything on Excel and want to get organized without hiring an IT department.',
  },
  {
    q: 'Do I need to change my management system?',
    a: 'No. We work with what you already use: Excel, Google Sheets, exports from your system or databases.',
  },
  {
    q: 'Is my data safe?',
    a: 'We work with the minimum access required, we never share client information and we can sign a confidentiality agreement before starting.',
  },
  {
    q: 'Where are you based? Do you work remotely?',
    a: 'We are based in Buenos Aires, Argentina, and work remotely with companies through video calls. Meetings can be held in Spanish, English or Portuguese.',
  },
  {
    q: 'What happens when the project ends?',
    a: 'Everything is documented and your team is trained. If you want, we continue with a monthly maintenance and improvement plan.',
  },
]

const pt: Faq[] = [
  {
    q: 'Quanto custa trabalhar com a BDatia?',
    a: 'Depende do escopo. A primeira reunião de 30 minutos é gratuita; depois enviamos uma proposta com escopo, prazos e preço fechados. Para pequenas empresas temos pacotes com escopo definido.',
  },
  {
    q: 'Vocês trabalham com pequenas empresas?',
    a: 'Sim. Trabalhamos com pequenas empresas que controlam tudo no Excel e querem se organizar sem contratar uma área de TI.',
  },
  {
    q: 'Preciso trocar meu sistema de gestão?',
    a: 'Não. Trabalhamos com o que você já usa: Excel, Google Sheets, exportações do seu sistema ou bancos de dados.',
  },
  {
    q: 'Meus dados estão seguros?',
    a: 'Trabalhamos com os acessos mínimos necessários, não compartilhamos informações de clientes e podemos assinar um acordo de confidencialidade antes de começar.',
  },
  {
    q: 'Onde vocês estão? Trabalham de forma remota?',
    a: 'Estamos em Buenos Aires, Argentina, e trabalhamos de forma remota com empresas por videochamada. As reuniões podem ser em espanhol, português ou inglês.',
  },
  {
    q: 'O que acontece quando o projeto termina?',
    a: 'Deixamos tudo documentado e treinamos sua equipe. Se você quiser, seguimos com um plano mensal de manutenção e melhorias.',
  },
]

export const faqsByLocale: Record<Locale, Faq[]> = { es, en, pt }

export function getFaqs(lang: Locale) {
  return faqsByLocale[lang] ?? es
}

/** Compatibilidad: preguntas en español. */
export const faqs = es

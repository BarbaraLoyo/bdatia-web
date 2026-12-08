import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/page/CtaBand'
import { Packages } from '@/components/page/Packages'
import { PageHero, PageShell } from '@/components/page/PageShell'
import { bookingHref } from '@/lib/site'

const title = 'Consultoría de business intelligence para empresas'
const description =
  'Modelos de datos, indicadores únicos y tableros en Power BI o Looker para áreas de finanzas, operaciones y comercial. Integración de fuentes, calidad de datos y documentación.'

export const metadata: Metadata = {
  title: { absolute: `${title} | BDatia` },
  description,
  alternates: { canonical: '/empresas' },
  openGraph: { title, description, url: '/empresas' },
}

const areas = [
  { t: 'Finanzas y administración', d: 'Cierre mensual automatizado, conciliaciones con validaciones y reportes de gestión confiables.' },
  { t: 'Operaciones y abastecimiento', d: 'Stock, rotación, niveles de servicio y alertas tempranas en un tablero único.' },
  { t: 'Comercial y dirección', d: 'Ventas, márgenes y presupuesto vs. real con una sola definición de cada indicador.' },
]

const how = [
  'Diccionario de indicadores: cada KPI con fórmula, fuente y responsable.',
  'Integración de sistemas de gestión, planillas y bases de datos.',
  'Reglas de calidad y controles automáticos sobre los datos.',
  'Tableros por nivel: dirección, gerencias y equipos.',
  'Documentación técnica y transferencia al equipo interno.',
  'Acuerdo de confidencialidad y accesos mínimos necesarios.',
]

const packs = [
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
]

export default function EmpresasPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Para empresas medianas y grandes"
        title="Reportes confiables que no dependen de una sola persona"
        intro="Cuando cada área tiene su planilla y su número, las reuniones se van en discutir cuál es el correcto. Construimos una base de datos única, indicadores con una sola definición y tableros que se actualizan solos."
      >
        <ButtonLink href={bookingHref()} size="lg">Coordinar una reunión</ButtonLink>
        <ButtonLink href="/#casos" variant="secondary" size="lg">Ver casos</ButtonLink>
      </PageHero>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-dark sm:text-3xl">Áreas en las que trabajamos</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {areas.map((a) => (
              <div key={a.t} className="rounded-xl border border-slate-200 bg-surface p-6">
                <h3 className="font-semibold text-text-dark">{a.t}</h3>
                <p className="mt-2 text-ink-soft">{a.d}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-bold text-text-dark sm:text-3xl">Cómo lo hacemos</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {how.map((h) => (
              <li key={h} className="flex gap-3 rounded-lg bg-surface p-4 text-ink-soft">
                <span className="text-brand" aria-hidden="true">✔</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-text-dark sm:text-3xl">Formas de trabajo</h2>
          <div className="mt-10">
            <Packages packs={packs} />
          </div>
        </div>
      </section>

      <CtaBand title="Contanos el desafío de tu área" text="Coordinamos una reunión para entender el contexto y proponerte un primer alcance." />
    </PageShell>
  )
}

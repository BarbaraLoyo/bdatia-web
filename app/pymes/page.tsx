import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/page/CtaBand'
import { Packages } from '@/components/page/Packages'
import { PageHero, PageShell } from '@/components/page/PageShell'
import { bookingHref } from '@/lib/site'

const title = 'Ordenar los datos y Excel de tu pyme | Tableros de control'
const description =
  'Para pymes que manejan todo en Excel: ordenamos tus planillas, armamos un tablero de control de ventas, stock y gastos y automatizamos los reportes. Paquetes con alcance cerrado.'

export const metadata: Metadata = {
  title: { absolute: `${title} | BDatia` },
  description,
  alternates: { canonical: '/pymes' },
  openGraph: { title, description, url: '/pymes' },
}

const situations = [
  { t: 'Comercios y distribuidoras', d: 'Ventas, márgenes y stock por producto y sucursal, con alertas de faltantes.' },
  { t: 'Estudios y servicios profesionales', d: 'Horas, facturación y rentabilidad por cliente sin planillas paralelas.' },
  { t: 'Fábricas y talleres', d: 'Costos, producción y pedidos en un solo lugar, actualizados.' },
]

const packs = [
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
]

export default function PymesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Para pymes"
        title="Tus números claros, sin pasar el fin de semana en Excel"
        intro="Ordenamos las planillas que ya usás, armamos un tablero con lo que necesitás mirar cada semana y automatizamos los reportes. Sin cambiar de sistema y con un precio cerrado desde el principio."
      >
        <ButtonLink href={bookingHref()} size="lg">Agendar diagnóstico gratis</ButtonLink>
        <ButtonLink href="#paquetes" variant="secondary" size="lg">Ver paquetes</ButtonLink>
      </PageHero>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-dark sm:text-3xl">Lo que resolvemos en pymes</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {situations.map((s) => (
              <div key={s.t} className="rounded-xl border border-slate-200 bg-surface p-6">
                <h3 className="font-semibold text-text-dark">{s.t}</h3>
                <p className="mt-2 text-ink-soft">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border-l-4 border-l-accent bg-surface p-6">
            <p className="text-text-dark">
              <strong>Lo que obtenés:</strong> un tablero que se actualiza solo, una sola versión de los números y horas
              libres para tu equipo. Todo documentado y explicado, para que no dependas de nadie.
            </p>
          </div>
        </div>
      </section>

      <section id="paquetes" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-text-dark sm:text-3xl">Paquetes para pymes</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-ink-soft">Alcance definido, plazos claros y precio cerrado antes de empezar.</p>
          <div className="mt-10">
            <Packages packs={packs} />
          </div>
        </div>
      </section>

      <CtaBand title="Empezá por una charla de 30 minutos" />
    </PageShell>
  )
}

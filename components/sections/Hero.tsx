import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/layout/WhatsAppButton'
import { bookingHref, whatsappUrl } from '@/lib/site'

const bullets = [
  'Unificamos tus Excel y sistemas en una sola fuente confiable',
  'Automatizamos los reportes que hoy se arman a mano',
  'Tableros claros en Power BI, Looker Studio o Excel',
]

const proof = [
  { value: '2 semanas → 3 días', label: 'cierre mensual automatizado' },
  { value: '+40 %', label: 'rotación de inventario con alertas' },
  { value: 'Buenos Aires', label: 'CABA y remoto en todo el país' },
]

export function Hero() {
  const wa = whatsappUrl()
  return (
    <section className="bg-night text-text-light">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-14 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <p className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm text-accent">
              Consultora de datos para pymes y empresas
            </p>
            <div className="space-y-5">
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Ordená tus datos y dejá de perder horas en Excel.
              </h1>
              <p className="max-w-xl text-lg text-slate-300">
                Unificamos tus planillas y sistemas, automatizamos los reportes y armamos tableros de control para
                que decidas con números confiables, todos los días.
              </p>
            </div>

            <ul className="space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={bookingHref()} variant="primary" size="lg">
                Agendar diagnóstico gratis
              </ButtonLink>
              {wa ? (
                <ButtonLink href={wa} variant="whatsapp" size="lg">
                  <WhatsAppIcon /> Escribinos por WhatsApp
                </ButtonLink>
              ) : (
                <ButtonLink href="/#servicios" variant="secondary" size="lg">
                  Ver servicios
                </ButtonLink>
              )}
            </div>
            <p className="text-sm text-slate-400">Primera reunión de 30 minutos sin cargo y sin compromiso.</p>
          </div>

          <DashboardPreview />
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-3">
          {proof.map((p) => (
            <div key={p.label}>
              <dt className="sr-only">{p.label}</dt>
              <dd className="text-2xl font-bold text-white">{p.value}</dd>
              <dd className="mt-1 text-sm text-slate-400">{p.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Vista ilustrativa de un tablero (datos de ejemplo, no de un cliente). */
function DashboardPreview() {
  const months = ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  const sales = [62, 70, 66, 78, 84, 96]
  const max = 100
  return (
    <figure className="relative" aria-label="Ejemplo ilustrativo de un tablero de control">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800/80 to-night p-5 shadow-2xl sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">Tablero comercial</p>
            <p className="text-lg font-semibold text-white">Resumen del mes</p>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-300">Actualizado hoy</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Kpi label="Ventas" value="$ 18,4 M" delta="+12 %" />
          <Kpi label="Margen" value="31 %" delta="+2 pp" />
          <Kpi label="Stock crítico" value="7" delta="productos" warn />
        </div>

        <div className="mt-5 rounded-xl bg-white/5 p-4">
          <p className="mb-3 text-xs text-slate-400">Ventas por mes (millones de $)</p>
          <svg viewBox="0 0 300 120" className="h-36 w-full" role="img" aria-label="Ventas en crecimiento de julio a diciembre">
            {sales.map((v, i) => {
              const h = (v / max) * 92
              const x = 12 + i * 48
              const last = i === sales.length - 1
              return (
                <g key={months[i]}>
                  <rect x={x} y={100 - h} width="28" height={h} rx="4" fill={last ? '#C9A24D' : '#7A1F2B'} opacity={last ? 1 : 0.85} />
                  <text x={x + 14} y="116" textAnchor="middle" fontSize="10" fill="#94A3B8">{months[i]}</text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-sm text-amber-200">
          <span aria-hidden="true">⚠</span> Alerta: 3 productos con menos de 10 días de stock
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-slate-500">Ejemplo ilustrativo con datos ficticios</figcaption>
    </figure>
  )
}

function Kpi({ label, value, delta, warn }: { label: string; value: string; delta: string; warn?: boolean }) {
  return (
    <div className="rounded-xl bg-white/5 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 whitespace-nowrap text-base font-bold text-white sm:text-xl">{value}</p>
      <p className={`text-xs ${warn ? 'text-amber-300' : 'text-emerald-300'}`}>{delta}</p>
    </div>
  )
}

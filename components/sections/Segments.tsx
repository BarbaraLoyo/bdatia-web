import { ButtonLink } from '@/components/ui/Button'

const segments = [
  {
    title: 'Para pymes',
    href: '/pymes',
    text: 'Comercios, distribuidoras, estudios y fábricas que manejan todo en Excel y quieren ver sus números sin depender de nadie.',
    points: ['Paquetes con alcance y precio cerrado', 'Tablero listo en pocas semanas', 'Capacitación para tu equipo'],
  },
  {
    title: 'Para empresas medianas y grandes',
    href: '/empresas',
    text: 'Áreas de finanzas, operaciones o comercial que necesitan reportes confiables, integrados y que no dependan de una sola persona.',
    points: ['Modelo de datos e indicadores únicos', 'Integración de sistemas y fuentes', 'Documentación, confidencialidad y soporte'],
  },
]

export function Segments() {
  return (
    <section id="para-quien" className="py-20 bg-night text-text-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Una forma de trabajo para cada tamaño</h2>
          <p className="mt-4 text-lg text-slate-300">El mismo método, adaptado a tu estructura y presupuesto.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {segments.map((s) => (
            <div key={s.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-slate-300">{s.text}</p>
              <ul className="mt-6 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-slate-200">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href={s.href} variant="secondary">
                  Ver cómo trabajamos <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

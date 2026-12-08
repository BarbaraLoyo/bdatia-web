import Link from 'next/link'
import { services } from '@/lib/services'

export function Services() {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">Servicios</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Desde ordenar las planillas hasta tener la empresa entera en un tablero.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/servicios/${s.slug}`}
              className="group flex h-full flex-col rounded-xl border border-slate-200 bg-surface p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
            >
              <h3 className="text-xl font-semibold text-text-dark group-hover:text-brand">{s.cardTitle}</h3>
              <p className="mt-3 text-ink-soft">{s.cardText}</p>
              <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-medium text-brand">{s.result}</p>
              <span className="mt-4 text-sm font-semibold text-text-dark">
                Ver más <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

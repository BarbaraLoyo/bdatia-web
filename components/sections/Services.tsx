import Link from 'next/link'
import { getServices } from '@/lib/services'
import { localePath, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Services({ lang }: { lang: Locale }) {
  const s = t(lang).services
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">{s.title}</h2>
          <p className="mt-4 text-lg text-ink-soft">{s.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {getServices(lang).map((svc) => (
            <Link
              key={svc.slug}
              href={localePath(lang, `/servicios/${svc.slug}`)}
              className="group flex h-full flex-col rounded-xl border border-slate-200 bg-surface p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
            >
              <h3 className="text-xl font-semibold text-text-dark group-hover:text-brand">{svc.cardTitle}</h3>
              <p className="mt-3 text-ink-soft">{svc.cardText}</p>
              <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-medium text-brand">{svc.result}</p>
              <span className="mt-4 text-sm font-semibold text-text-dark">
                {s.more} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Problems({ lang }: { lang: Locale }) {
  const p = t(lang).problems
  return (
    <section id="problemas" className="py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">{p.title}</h2>
          <p className="mt-4 text-lg text-ink-soft">{p.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {p.items.map((item) => (
            <div key={item.symptom} className="rounded-xl border border-slate-200 border-l-4 border-l-accent bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-text-dark">{item.symptom}</h3>
              <p className="mt-2 text-ink-soft">{item.solution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

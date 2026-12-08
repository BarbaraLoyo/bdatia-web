import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Cases({ lang }: { lang: Locale }) {
  const c = t(lang).cases
  return (
    <section id="casos" className="py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">{c.title}</h2>
          <p className="mt-4 text-lg text-ink-soft">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {c.items.map((item) => (
            <article key={item.tag} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="w-fit rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-amber-800">{item.tag}</span>
              <p className="mt-6 text-5xl font-bold text-brand">{item.metric}</p>
              <p className="text-sm font-medium text-ink-soft">{item.metricLabel}</p>
              <h3 className="mt-6 font-semibold text-text-dark">{c.problemLabel}</h3>
              <p className="mt-1 text-ink-soft">{item.problem}</p>
              <h3 className="mt-4 font-semibold text-text-dark">{c.solutionLabel}</h3>
              <p className="mt-1 text-ink-soft">{item.solution}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

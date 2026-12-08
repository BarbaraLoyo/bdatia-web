import { getFaqs } from '@/lib/faqs'
import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Faq({ lang, items, title }: { lang: Locale; items?: { q: string; a: string }[]; title?: string }) {
  const list = items ?? getFaqs(lang)
  return (
    <section id="preguntas" className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-text-dark sm:text-4xl">{title ?? t(lang).faq.title}</h2>
        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {list.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-text-dark">
                {f.q}
                <span className="text-brand transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

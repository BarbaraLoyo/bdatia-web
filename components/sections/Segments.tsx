import { ButtonLink } from '@/components/ui/Button'
import { localePath, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Segments({ lang }: { lang: Locale }) {
  const s = t(lang).segments
  return (
    <section id="para-quien" className="py-20 bg-night text-text-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{s.title}</h2>
          <p className="mt-4 text-lg text-slate-300">{s.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {s.items.map((item) => (
            <div key={item.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-slate-300">{item.text}</p>
              <ul className="mt-6 space-y-2">
                {item.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-slate-200">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href={localePath(lang, item.href)} variant="secondary">
                  {s.cta} <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

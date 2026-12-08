import type { Pack } from '@/lib/content/pages'
import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

/** Tarjetas de paquetes. Los precios se completan en lib/content/pages.ts (campo `price`). */
export function Packages({ lang, packs }: { lang: Locale; packs: Pack[] }) {
  const labels = t(lang).packages
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {packs.map((p) => (
        <div
          key={p.name}
          className={`flex flex-col rounded-2xl border bg-white p-7 shadow-sm ${p.highlight ? 'border-brand ring-2 ring-brand/20' : 'border-slate-200'}`}
        >
          {p.highlight && <span className="mb-3 w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">{labels.highlight}</span>}
          <h3 className="text-xl font-semibold text-text-dark">{p.name}</h3>
          <p className="mt-1 text-sm text-ink-soft">{p.for}</p>
          <p className="mt-4 text-lg font-bold text-brand">{p.price || labels.priceFallback}</p>
          <ul className="mt-5 flex-1 space-y-2">
            {p.includes.map((i) => (
              <li key={i} className="flex gap-2 text-sm text-ink-soft">
                <span className="text-brand" aria-hidden="true">✔</span>
                {i}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-slate-200 pt-4 text-sm text-slate-500">{p.time}</p>
        </div>
      ))}
    </div>
  )
}

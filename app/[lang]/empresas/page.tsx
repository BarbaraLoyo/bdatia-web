import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/page/CtaBand'
import { Packages } from '@/components/page/Packages'
import { PageHero, PageShell } from '@/components/page/PageShell'
import { bookingHref, site } from '@/lib/site'
import { alternates, isLocale, localeNames, localePath, type Locale } from '@/lib/i18n'
import { empresas } from '@/lib/content/pages'

const getLang = (l: string): Locale => (isLocale(l) ? l : 'es')

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = getLang(params.lang)
  const p = empresas[lang]
  return {
    title: { absolute: `${p.seoTitle} | BDatia` },
    description: p.seoDescription,
    alternates: { canonical: localePath(lang, '/empresas'), languages: alternates('/empresas', site.url) },
    openGraph: { title: p.seoTitle, description: p.seoDescription, url: localePath(lang, '/empresas'), locale: localeNames[lang].og },
  }
}

export default function EmpresasPage({ params }: { params: { lang: string } }) {
  const lang = getLang(params.lang)
  const p = empresas[lang]
  return (
    <PageShell lang={lang}>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro}>
        <ButtonLink href={bookingHref(lang)} size="lg">{p.book}</ButtonLink>
        <ButtonLink href={localePath(lang, '/#casos')} variant="secondary" size="lg">{p.seeCases}</ButtonLink>
      </PageHero>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-dark sm:text-3xl">{p.areasTitle}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {p.areas.map((a) => (
              <div key={a.t} className="rounded-xl border border-slate-200 bg-surface p-6">
                <h3 className="font-semibold text-text-dark">{a.t}</h3>
                <p className="mt-2 text-ink-soft">{a.d}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-bold text-text-dark sm:text-3xl">{p.howTitle}</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {p.how.map((h) => (
              <li key={h} className="flex gap-3 rounded-lg bg-surface p-4 text-ink-soft">
                <span className="text-brand" aria-hidden="true">✔</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-text-dark sm:text-3xl">{p.packsTitle}</h2>
          <div className="mt-10">
            <Packages lang={lang} packs={p.packs} />
          </div>
        </div>
      </section>

      <CtaBand lang={lang} title={p.ctaTitle} text={p.ctaText} />
    </PageShell>
  )
}

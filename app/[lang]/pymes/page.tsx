import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/page/CtaBand'
import { Packages } from '@/components/page/Packages'
import { PageHero, PageShell } from '@/components/page/PageShell'
import { bookingHref, site } from '@/lib/site'
import { alternates, isLocale, localeNames, localePath, type Locale } from '@/lib/i18n'
import { pymes } from '@/lib/content/pages'

const getLang = (l: string): Locale => (isLocale(l) ? l : 'es')

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = getLang(params.lang)
  const p = pymes[lang]
  return {
    title: { absolute: `${p.seoTitle} | BDatia` },
    description: p.seoDescription,
    alternates: { canonical: localePath(lang, '/pymes'), languages: alternates('/pymes', site.url) },
    openGraph: { title: p.seoTitle, description: p.seoDescription, url: localePath(lang, '/pymes'), locale: localeNames[lang].og },
  }
}

export default function PymesPage({ params }: { params: { lang: string } }) {
  const lang = getLang(params.lang)
  const p = pymes[lang]
  return (
    <PageShell lang={lang}>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro}>
        <ButtonLink href={bookingHref(lang)} size="lg">{p.book}</ButtonLink>
        <ButtonLink href="#paquetes" variant="secondary" size="lg">{p.seePackages}</ButtonLink>
      </PageHero>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-dark sm:text-3xl">{p.situationsTitle}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {p.situations.map((s) => (
              <div key={s.t} className="rounded-xl border border-slate-200 bg-surface p-6">
                <h3 className="font-semibold text-text-dark">{s.t}</h3>
                <p className="mt-2 text-ink-soft">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border-l-4 border-l-accent bg-surface p-6">
            <p className="text-text-dark">
              <strong>{p.outcomeLabel}</strong> {p.outcome}
            </p>
          </div>
        </div>
      </section>

      <section id="paquetes" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-text-dark sm:text-3xl">{p.packagesTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-ink-soft">{p.packagesSubtitle}</p>
          <div className="mt-10">
            <Packages lang={lang} packs={p.packs} />
          </div>
        </div>
      </section>

      <CtaBand lang={lang} title={p.ctaTitle} />
    </PageShell>
  )
}

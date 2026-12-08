import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/page/CtaBand'
import { JsonLd, PageHero, PageShell } from '@/components/page/PageShell'
import { Faq } from '@/components/sections/Faq'
import { getService, getServices, services } from '@/lib/services'
import { bookingHref, site } from '@/lib/site'
import { alternates, isLocale, localeNames, localePath, locales, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

type Params = { params: { lang: string; slug: string } }
const getLang = (l: string): Locale => (isLocale(l) ? l : 'es')

export function generateStaticParams() {
  return locales.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug })))
}

export function generateMetadata({ params }: Params): Metadata {
  const lang = getLang(params.lang)
  const s = getService(lang, params.slug)
  if (!s) return {}
  const path = `/servicios/${s.slug}`
  return {
    title: { absolute: s.seoTitle },
    description: s.seoDescription,
    alternates: { canonical: localePath(lang, path), languages: alternates(path, site.url) },
    openGraph: { title: s.seoTitle, description: s.seoDescription, url: site.url + localePath(lang, path), locale: localeNames[lang].og },
  }
}

export default function ServicePage({ params }: Params) {
  const lang = getLang(params.lang)
  const s = getService(lang, params.slug)
  if (!s) notFound()

  const sp = t(lang).servicePage
  const others = getServices(lang).filter((o) => o.slug !== s.slug)
  const url = site.url + localePath(lang, `/servicios/${s.slug}`)

  return (
    <PageShell lang={lang}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: s.h1,
              description: s.seoDescription,
              provider: { '@id': `${site.url}/#negocio` },
              areaServed: site.areaServed,
              inLanguage: localeNames[lang].htmlLang,
              url,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: sp.home, item: site.url + localePath(lang, '/') },
                { '@type': 'ListItem', position: 2, name: sp.servicesCrumb, item: site.url + localePath(lang, '/#servicios') },
                { '@type': 'ListItem', position: 3, name: s.name, item: url },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ],
        }}
      />

      <PageHero eyebrow={sp.eyebrow} title={s.h1} intro={s.intro}>
        <ButtonLink href={bookingHref(lang)} size="lg">{sp.book}</ButtonLink>
        <ButtonLink href={localePath(lang, '/#casos')} variant="secondary" size="lg">{sp.cases}</ButtonLink>
      </PageHero>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-text-dark">{sp.pains}</h2>
            <ul className="mt-6 space-y-3">
              {s.pains.map((p) => (
                <li key={p} className="flex gap-3 text-ink-soft">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-surface p-7">
            <h2 className="text-2xl font-bold text-text-dark">{sp.includes}</h2>
            <ul className="mt-6 space-y-3">
              {s.includes.map((p) => (
                <li key={p} className="flex gap-3 text-ink-soft">
                  <span className="text-brand" aria-hidden="true">✔</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 p-7">
            <h2 className="text-lg font-semibold text-text-dark">{sp.tools}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.tools.map((tool) => (
                <li key={tool} className="rounded-full bg-surface px-3 py-1 text-sm text-text-dark">{tool}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-7">
            <h2 className="text-lg font-semibold text-text-dark">{sp.timeline}</h2>
            <p className="mt-4 text-ink-soft">{s.timeline}</p>
          </div>
        </div>
      </section>

      <Faq lang={lang} items={s.faqs} title={sp.faqTitle(s.name)} />

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-dark">{sp.others}</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={localePath(lang, `/servicios/${o.slug}`)} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-brand/40">
                <h3 className="font-semibold text-text-dark">{o.cardTitle}</h3>
                <p className="mt-2 text-sm text-ink-soft">{o.result}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </PageShell>
  )
}

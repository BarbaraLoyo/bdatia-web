import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/page/CtaBand'
import { JsonLd, PageHero, PageShell } from '@/components/page/PageShell'
import { Faq } from '@/components/sections/Faq'
import { getService, services } from '@/lib/services'
import { bookingHref, site } from '@/lib/site'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug)
  if (!s) return {}
  return {
    title: { absolute: s.seoTitle },
    description: s.seoDescription,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: s.seoTitle, description: s.seoDescription, url: `${site.url}/servicios/${s.slug}` },
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug)
  if (!s) notFound()

  const others = services.filter((o) => o.slug !== s.slug)

  return (
    <PageShell>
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
              url: `${site.url}/servicios/${s.slug}`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
                { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${site.url}/#servicios` },
                { '@type': 'ListItem', position: 3, name: s.name, item: `${site.url}/servicios/${s.slug}` },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ],
        }}
      />

      <PageHero eyebrow="Servicio" title={s.h1} intro={s.intro}>
        <ButtonLink href={bookingHref()} size="lg">Agendar diagnóstico gratis</ButtonLink>
        <ButtonLink href="/#casos" variant="secondary" size="lg">Ver casos</ButtonLink>
      </PageHero>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-text-dark">¿Te suena alguna de estas situaciones?</h2>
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
            <h2 className="text-2xl font-bold text-text-dark">Qué incluye</h2>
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
            <h2 className="text-lg font-semibold text-text-dark">Herramientas</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <li key={t} className="rounded-full bg-surface px-3 py-1 text-sm text-text-dark">{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-7">
            <h2 className="text-lg font-semibold text-text-dark">Plazos</h2>
            <p className="mt-4 text-ink-soft">{s.timeline}</p>
          </div>
        </div>
      </section>

      <Faq items={s.faqs} title={`Preguntas sobre ${s.name.toLowerCase()}`} />

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-dark">Otros servicios</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/servicios/${o.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-brand/40">
                <h3 className="font-semibold text-text-dark">{o.cardTitle}</h3>
                <p className="mt-2 text-sm text-ink-soft">{o.result}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  )
}

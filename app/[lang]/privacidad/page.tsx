import type { Metadata } from 'next'
import { PageShell } from '@/components/page/PageShell'
import { site } from '@/lib/site'
import { alternates, isLocale, localePath, type Locale } from '@/lib/i18n'
import { privacy } from '@/lib/content/pages'

const getLang = (l: string): Locale => (isLocale(l) ? l : 'es')

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = getLang(params.lang)
  const p = privacy[lang]
  return {
    title: p.seoTitle,
    description: p.seoDescription,
    alternates: { canonical: localePath(lang, '/privacidad'), languages: alternates('/privacidad', site.url) },
  }
}

export default function PrivacidadPage({ params }: { params: { lang: string } }) {
  const lang = getLang(params.lang)
  const p = privacy[lang]
  return (
    <PageShell lang={lang}>
      <article className="mx-auto max-w-3xl px-4 py-16 text-ink-soft sm:px-6 lg:px-8 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-text-dark [&_p]:mt-3">
        <h1 className="text-3xl font-bold text-text-dark">{p.title}</h1>
        <p>{p.updated}</p>
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </section>
        ))}
        <h2>{p.rightsTitle}</h2>
        <p>
          {p.rightsText(site.email)}{' '}
          {p.unsubscribe}
        </p>
        <p>{p.authority}</p>
      </article>
    </PageShell>
  )
}

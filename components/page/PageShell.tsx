import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import type { Locale } from '@/lib/i18n'

export function PageShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header lang={lang} />
      <main>{children}</main>
      <Footer lang={lang} />
    </div>
  )
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="bg-night text-text-light">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-6 text-lg text-slate-300">{intro}</p>
        {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div> : null}
      </div>
    </section>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

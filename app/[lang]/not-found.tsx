'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { isLocale, localePath, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export default function NotFound() {
  const first = (usePathname() || '/').split('/')[1]
  const lang: Locale = isLocale(first) ? first : 'es'
  const n = t(lang).notFound
  return (
    <div className="min-h-screen">
      <Header lang={lang} />
      <main>
        <section className="mx-auto max-w-2xl px-4 py-24 text-center">
          <p className="text-sm font-semibold text-brand">{n.code}</p>
          <h1 className="mt-2 text-3xl font-bold text-text-dark">{n.title}</h1>
          <p className="mt-4 text-ink-soft">{n.text}</p>
          <Link href={localePath(lang, '/')} className="mt-8 inline-flex h-11 items-center rounded-xl bg-brand px-5 font-medium text-white hover:bg-brand-dark">
            {n.back}
          </Link>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  )
}

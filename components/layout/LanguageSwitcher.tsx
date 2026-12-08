'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { localeNames, localePath, locales, stripLocale, type Locale } from '@/lib/i18n'

/** Selector ES · EN · PT. Lleva a la misma página en el otro idioma y recuerda la elección. */
export function LanguageSwitcher({ lang, label, className = '' }: { lang: Locale; label: string; className?: string }) {
  const pathname = usePathname() || '/'
  const base = stripLocale(pathname)

  const remember = (l: Locale) => {
    try {
      document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`
    } catch {
      /* sin cookies: el cambio de idioma funciona igual */
    }
  }

  return (
    <div role="group" aria-label={label} className={`inline-flex rounded-lg border border-white/15 bg-white/5 p-0.5 ${className}`}>
      {locales.map((l) => {
        const active = l === lang
        return (
          <Link
            key={l}
            href={localePath(l, base)}
            hrefLang={localeNames[l].hreflang}
            lang={localeNames[l].htmlLang}
            onClick={() => remember(l)}
            aria-current={active ? 'true' : undefined}
            title={localeNames[l].long}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
              active ? 'bg-accent text-night' : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {localeNames[l].short}
          </Link>
        )
      })}
    </div>
  )
}

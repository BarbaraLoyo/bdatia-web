'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/layout/Logo'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { bookingHref } from '@/lib/site'
import { localePath, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Header({ lang }: { lang: Locale }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const close = () => setIsMenuOpen(false)
  const nav = t(lang).nav

  return (
    <header className="sticky top-0 z-50 bg-night/95 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href={localePath(lang, '/')} aria-label={nav.home} onClick={close}>
            <Logo />
          </Link>

          <nav className="hidden xl:flex items-center gap-6" aria-label="Principal">
            {nav.items.map((item) => (
              <Link
                key={item.href}
                href={localePath(lang, item.href)}
                className="text-sm text-slate-300 hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher lang={lang} label={nav.language} />
            <div className="hidden xl:block">
              <ButtonLink href={bookingHref(lang)} variant="primary">
                {nav.cta}
              </ButtonLink>
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden text-text-light hover:text-accent"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? nav.closeMenu : nav.openMenu}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden border-t border-white/10">
            <nav className="px-2 pt-2 pb-4 space-y-1">
              {nav.items.map((item) => (
                <Link
                  key={item.href}
                  href={localePath(lang, item.href)}
                  onClick={close}
                  className="block px-3 py-2 rounded-md text-slate-300 hover:text-white hover:bg-white/5"
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 pt-2">
                <ButtonLink href={bookingHref(lang)} variant="primary" className="w-full" onClick={close}>
                  {nav.cta}
                </ButtonLink>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

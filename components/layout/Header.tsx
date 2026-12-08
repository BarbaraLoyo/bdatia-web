'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/layout/Logo'
import { bookingHref } from '@/lib/site'

const navigation = [
  { name: 'Servicios', href: '/#servicios' },
  { name: 'Pymes', href: '/pymes' },
  { name: 'Empresas', href: '/empresas' },
  { name: 'Casos', href: '/#casos' },
  { name: 'Curso gratis', href: '/#cursos' },
  { name: 'Quién soy', href: '/#quien-soy' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const close = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 bg-night/95 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" aria-label="BDatia, ir al inicio" onClick={close}>
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Principal">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-slate-300 hover:text-white transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href={bookingHref()} variant="primary">
              Diagnóstico gratis
            </ButtonLink>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-text-light hover:text-accent"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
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

        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/10">
            <nav className="px-2 pt-2 pb-4 space-y-1" aria-label="Principal móvil">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={close}
                  className="block px-3 py-2 rounded-md text-slate-300 hover:text-white hover:bg-white/5"
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 pt-2">
                <ButtonLink href={bookingHref()} variant="primary" className="w-full" onClick={close}>
                  Diagnóstico gratis
                </ButtonLink>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

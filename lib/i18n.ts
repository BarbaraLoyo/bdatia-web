/**
 * Idiomas del sitio.
 * Español vive en la raíz (/, /pymes…); inglés en /en y portugués en /pt.
 * El middleware reescribe internamente las rutas sin prefijo a /es.
 */
export const locales = ['es', 'en', 'pt'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'es'

export const localeNames: Record<Locale, { short: string; long: string; htmlLang: string; og: string; hreflang: string }> = {
  es: { short: 'ES', long: 'Español', htmlLang: 'es-AR', og: 'es_AR', hreflang: 'es-AR' },
  en: { short: 'EN', long: 'English', htmlLang: 'en', og: 'en_US', hreflang: 'en' },
  pt: { short: 'PT', long: 'Português', htmlLang: 'pt-BR', og: 'pt_BR', hreflang: 'pt-BR' },
}

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value)
}

/**
 * Arma la ruta en el idioma pedido.
 * localePath('en', '/pymes') → '/en/pymes' · localePath('es', '/#contacto') → '/#contacto'
 */
export function localePath(lang: Locale, path: string = '/') {
  if (/^https?:\/\//.test(path)) return path
  const [base, hash] = path.split('#')
  const clean = base === '' ? '/' : base
  const prefixed = lang === defaultLocale ? clean : clean === '/' ? `/${lang}` : `/${lang}${clean}`
  return hash !== undefined ? `${prefixed}#${hash}` : prefixed
}

/** Quita el prefijo de idioma de una ruta: '/en/pymes' → '/pymes', '/es/pymes' → '/pymes'. */
export function stripLocale(pathname: string) {
  // Quita cualquier prefijo de idioma, también /es: al generar la página en el servidor
  // la ruta llega reescrita internamente como /es/... (ver middleware.ts).
  const parts = pathname.split('/')
  if (isLocale(parts[1])) {
    const rest = '/' + parts.slice(2).join('/')
    return rest === '/' ? '/' : rest.replace(/\/$/, '')
  }
  return pathname || '/'
}

/** URLs alternativas para Google (hreflang) de una misma página. */
export function alternates(path: string, siteUrl: string) {
  const languages: Record<string, string> = {}
  for (const l of locales) languages[localeNames[l].hreflang] = siteUrl + localePath(l, path)
  languages['x-default'] = siteUrl + localePath(defaultLocale, path)
  return languages
}

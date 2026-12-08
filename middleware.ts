import { NextResponse, type NextRequest } from 'next/server'

/**
 * Idiomas: español en la raíz (/), inglés en /en y portugués en /pt.
 * - Las rutas sin prefijo se reescriben internamente a /es/...
 * - /es/... redirige a la ruta sin prefijo (una sola URL por página para Google).
 * - En la primera visita a la portada, si el navegador prefiere inglés o portugués,
 *   se sugiere ese idioma. La elección manual se guarda en la cookie NEXT_LOCALE.
 */
const PREFIXED = ['en', 'pt']

function preferredFromHeader(header: string | null) {
  if (!header) return null
  const langs = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=')
      return { lang: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
  const match = langs.find((l) => ['es', 'en', 'pt'].includes(l.lang))
  return match?.lang ?? null
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const first = pathname.split('/')[1]

  if (first === 'es') {
    const url = req.nextUrl.clone()
    url.pathname = pathname.replace(/^\/es(?=\/|$)/, '') || '/'
    return NextResponse.redirect(url, 308)
  }

  if (PREFIXED.includes(first)) return NextResponse.next()

  if (pathname === '/' && !req.cookies.get('NEXT_LOCALE')) {
    const preferred = preferredFromHeader(req.headers.get('accept-language'))
    if (preferred && PREFIXED.includes(preferred)) {
      const url = req.nextUrl.clone()
      url.pathname = `/${preferred}`
      return NextResponse.redirect(url, 307)
    }
  }

  const url = req.nextUrl.clone()
  url.pathname = `/es${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Todo menos la API, los archivos internos de Next y los archivos con extensión (imágenes, PDFs, sitemap…)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}

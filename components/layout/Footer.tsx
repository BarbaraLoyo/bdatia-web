import Link from 'next/link'
import { Logo } from '@/components/layout/Logo'
import { services } from '@/lib/services'
import { site, whatsappUrl } from '@/lib/site'

export function Footer() {
  const wa = whatsappUrl()
  return (
    <footer className="bg-night text-text-light border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Logo />
            <p className="text-slate-400 text-sm max-w-xs">
              Ordenamos datos, automatizamos reportes y armamos tableros de control para pymes y empresas.
            </p>
            <p className="text-slate-400 text-sm">{site.locationLabel}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Servicios</h2>
            <ul className="space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios/${s.slug}`} className="text-slate-400 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">BDatia</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pymes" className="text-slate-400 hover:text-white">Para pymes</Link></li>
              <li><Link href="/empresas" className="text-slate-400 hover:text-white">Para empresas</Link></li>
              <li><Link href="/#casos" className="text-slate-400 hover:text-white">Casos</Link></li>
              <li><Link href="/#cursos" className="text-slate-400 hover:text-white">Curso gratuito de Excel</Link></li>
              <li><Link href="/#quien-soy" className="text-slate-400 hover:text-white">Quién soy</Link></li>
              <li><Link href="/privacidad" className="text-slate-400 hover:text-white">Política de privacidad</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Contacto</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="text-slate-400 hover:text-white">{site.email}</a>
              </li>
              {wa ? (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">WhatsApp</a>
                </li>
              ) : null}
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-sm text-slate-500">
          © {new Date().getFullYear()} BDatia. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}

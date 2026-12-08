import Link from 'next/link'
import { Logo } from '@/components/layout/Logo'
import { getServices } from '@/lib/services'
import { site, siteText, whatsappUrl } from '@/lib/site'
import { localePath, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function Footer({ lang }: { lang: Locale }) {
  const wa = whatsappUrl(lang)
  const f = t(lang).footer
  return (
    <footer className="bg-night text-text-light border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Logo />
            <p className="text-slate-400 text-sm max-w-xs">{f.tagline}</p>
            <p className="text-slate-400 text-sm">{siteText[lang].locationLabel}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">{f.services}</h2>
            <ul className="space-y-2 text-sm">
              {getServices(lang).map((s) => (
                <li key={s.slug}>
                  <Link href={localePath(lang, `/servicios/${s.slug}`)} className="text-slate-400 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">{f.company}</h2>
            <ul className="space-y-2 text-sm">
              {f.links.map((l) => (
                <li key={l.href}>
                  <Link href={localePath(lang, l.href)} className="text-slate-400 hover:text-white">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider">{f.contact}</h2>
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
          © {new Date().getFullYear()} BDatia. {f.rights}
        </div>
      </div>
    </footer>
  )
}

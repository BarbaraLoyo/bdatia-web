import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { services } from '@/lib/services'
import { alternates, localePath, locales } from '@/lib/i18n'

/** Sitemap con las tres versiones de idioma de cada página (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'monthly' },
    { path: '/pymes', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/empresas', priority: 0.9, changeFrequency: 'monthly' },
    ...services.map((s) => ({ path: `/servicios/${s.slug}`, priority: 0.8, changeFrequency: 'monthly' as const })),
    { path: '/privacidad', priority: 0.2, changeFrequency: 'yearly' },
  ]
  return pages.flatMap((p) =>
    locales.map((lang) => ({
      url: site.url + localePath(lang, p.path),
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: lang === 'es' ? p.priority : Math.round(p.priority * 8) / 10,
      alternates: { languages: alternates(p.path, site.url) },
    }))
  )
}

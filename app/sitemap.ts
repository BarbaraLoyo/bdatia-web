import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { services } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: site.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/pymes`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/empresas`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({
      url: `${site.url}/servicios/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${site.url}/privacidad`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]
}

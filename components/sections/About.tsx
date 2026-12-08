import Image from 'next/image'
import { ButtonLink } from '@/components/ui/Button'
import { postsByLocale, profileByLocale } from '@/lib/linkedin'
import { bookingHref, site } from '@/lib/site'
import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function About({ lang }: { lang: Locale }) {
  const { founder } = site
  const a = t(lang).about
  const profile = profileByLocale[lang]
  const linkedinPosts = postsByLocale[lang]
  const initials = founder.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

  return (
    <section id="quien-soy" className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[280px_1fr]">
          <div className="mx-auto w-full max-w-[280px] text-center md:mx-0">
            {founder.photo ? (
              <Image
                src={founder.photo}
                alt={`${a.photoAlt} ${founder.name}`}
                width={560}
                height={560}
                className="aspect-square w-full rounded-2xl object-cover shadow-md"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-night text-6xl font-bold text-accent shadow-md">
                {initials}
              </div>
            )}
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#0A66C2] hover:underline"
            >
              <LinkedInIcon /> {a.linkedin}
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">{a.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold text-text-dark sm:text-4xl">{founder.name}</h2>
            <p className="mt-2 text-lg text-ink-soft">{profile.headline}</p>

            <dl className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-surface p-4">
              {profile.highlights.map((h) => (
                <div key={h.label}>
                  <dd className="text-2xl font-bold text-brand">{h.value}</dd>
                  <dt className="text-xs text-ink-soft sm:text-sm">{h.label}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-6 space-y-4 text-ink-soft leading-relaxed">
              {profile.bio.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>

            {profile.experience.length > 0 && (
              <div className="mt-8">
                <h3 className="font-semibold text-text-dark">{a.experience}</h3>
                <ul className="mt-3 space-y-2">
                  {profile.experience.map((e) => (
                    <li key={e.role + e.company} className="text-ink-soft">
                      <span className="font-medium text-text-dark">{e.role}</span> · {e.company}{' '}
                      <span className="text-sm text-slate-500">({e.period})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {profile.education.length > 0 && (
              <div className="mt-8">
                <h3 className="font-semibold text-text-dark">{a.education}</h3>
                <ul className="mt-3 space-y-2">
                  {profile.education.map((e) => (
                    <li key={e.title} className="text-ink-soft">
                      <span className="font-medium text-text-dark">{e.title}</span>
                      {e.place ? ` · ${e.place}` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8">
              <h3 className="font-semibold text-text-dark">{a.skills}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <li key={s} className="rounded-full border border-slate-200 bg-surface px-3 py-1 text-sm text-text-dark">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <ButtonLink href={bookingHref(lang)} variant="primary" size="lg">
                {a.cta}
              </ButtonLink>
            </div>
          </div>
        </div>

        {linkedinPosts.length > 0 && (
          <div className="mt-20">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-bold text-text-dark">{a.postsTitle}</h3>
                <p className="mt-1 text-ink-soft">{a.postsSubtitle}{a.postsNote ? ` ${a.postsNote}` : ''}</p>
              </div>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand hover:underline">
                {a.follow}
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {linkedinPosts.map((post) => (
                <a
                  key={post.url}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-xl border border-slate-200 bg-surface p-6 transition hover:border-[#0A66C2]/40 hover:shadow-md"
                >
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    <LinkedInIcon /> {post.date}
                  </span>
                  <h4 className="mt-3 font-semibold text-text-dark">{post.title}</h4>
                  <p className="mt-2 flex-1 text-sm text-ink-soft">{post.excerpt}</p>
                  <span className="mt-4 flex items-center justify-between text-sm">
                    <span className="font-medium text-[#0A66C2]">{a.read}</span>
                    {post.stats ? <span className="text-xs text-slate-500">{post.stats}</span> : null}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#0A66C2" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

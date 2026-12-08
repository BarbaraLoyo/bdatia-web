import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/layout/WhatsAppButton'
import { bookingHref, whatsappUrl } from '@/lib/site'
import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export function CtaBand({ lang, title, text }: { lang: Locale; title?: string; text?: string }) {
  const wa = whatsappUrl(lang)
  const c = t(lang).cta
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{title ?? c.title}</h2>
          <p className="mt-2 text-white/85">{text ?? c.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={bookingHref(lang)} variant="light" size="lg">
            {c.book}
          </ButtonLink>
          {wa && (
            <ButtonLink href={wa} variant="whatsapp" size="lg">
              <WhatsAppIcon /> WhatsApp
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  )
}

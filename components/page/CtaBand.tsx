import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/layout/WhatsAppButton'
import { bookingHref, whatsappUrl } from '@/lib/site'

export function CtaBand({ title = '¿Hablamos de tu caso?', text = 'Primera reunión de 30 minutos sin cargo. Te decimos por dónde empezar y cuánto llevaría.' }: { title?: string; text?: string }) {
  const wa = whatsappUrl()
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-2 text-white/85">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={bookingHref()} variant="light" size="lg">
            Agendar diagnóstico gratis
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

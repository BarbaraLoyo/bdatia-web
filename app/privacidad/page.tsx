import type { Metadata } from 'next'
import { PageShell } from '@/components/page/PageShell'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Cómo BDatia trata los datos personales que recibe a través del sitio web.',
  alternates: { canonical: '/privacidad' },
}

export default function PrivacidadPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-4 py-16 text-ink-soft sm:px-6 lg:px-8 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-text-dark [&_p]:mt-3">
        <h1 className="text-3xl font-bold text-text-dark">Política de privacidad</h1>
        <p>Última actualización: diciembre de 2026.</p>

        <h2>Qué datos recibimos</h2>
        <p>
          Cuando completás el formulario de contacto o descargás el curso gratuito, recibimos los datos que ingresás:
          nombre, email y, si los completás, empresa, teléfono, tamaño de la empresa y tu mensaje.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Para responder tu consulta y, solo si lo aceptaste, para enviarte novedades, casos y recursos por email. No
          vendemos ni cedemos tus datos a terceros.
        </p>

        <h2>Dónde se guardan</h2>
        <p>
          Los mensajes se reciben por correo electrónico y las suscripciones se gestionan en Zoho Campaigns, que actúa
          como proveedor de servicio.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Podés pedir acceso, rectificación o eliminación de tus datos escribiendo a{' '}
          <a href={`mailto:${site.email}`} className="text-brand underline">{site.email}</a>. Cada email del newsletter incluye un
          enlace para darte de baja.
        </p>
        <p>
          La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley N.° 25.326, tiene la
          atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por
          incumplimiento de las normas vigentes en materia de protección de datos personales.
        </p>
      </article>
    </PageShell>
  )
}

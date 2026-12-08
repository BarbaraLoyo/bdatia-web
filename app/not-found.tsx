import Link from 'next/link'
import { PageShell } from '@/components/page/PageShell'

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-sm font-semibold text-brand">Error 404</p>
        <h1 className="mt-2 text-3xl font-bold text-text-dark">Esta página no existe</h1>
        <p className="mt-4 text-ink-soft">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-xl bg-brand px-5 font-medium text-white hover:bg-brand-dark">
          Volver al inicio
        </Link>
      </section>
    </PageShell>
  )
}

'use client'

import { useState } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Input, fieldClasses } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { WhatsAppIcon } from '@/components/layout/WhatsAppButton'
import { site, whatsappUrl } from '@/lib/site'

const empty = { name: '', company: '', email: '', phone: '', size: '', message: '', website: '', newsletter: false }
type FormData = typeof empty
type FormErrors = Partial<Record<keyof FormData, string>>

const sizes = ['1 a 10 personas', '11 a 50 personas', '51 a 200 personas', 'Más de 200 personas']

export function Contact() {
  const [form, setForm] = useState<FormData>(empty)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const wa = whatsappUrl()

  const validate = () => {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = 'Contanos tu nombre'
    if (!form.email.trim()) e.email = 'El email es obligatorio'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    if (form.message.trim().length < 10) e.message = 'Contanos un poco más (mínimo 10 caracteres)'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    setServerError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'No pudimos enviar el mensaje.')
      setStatus('sent')
      setForm(empty)
    } catch (err: any) {
      setServerError(err.message)
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    const next = e.target instanceof HTMLInputElement && e.target.type === 'checkbox' ? e.target.checked : value
    setForm((prev) => ({ ...prev, [name]: next }))
    if (errors[name as keyof FormData]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  return (
    <section id="contacto" className="py-20 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">Contanos qué querés resolver</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Te respondemos a la brevedad. En la primera reunión, sin cargo, revisamos tu situación y te
              decimos por dónde empezar.
            </p>
            <ul className="mt-8 space-y-3 text-ink-soft">
              <li>✔ Reunión de 30 minutos por videollamada</li>
              <li>✔ Sin compromiso de contratación</li>
              <li>✔ Propuesta con alcance, plazos y precio cerrado</li>
            </ul>
            <div className="mt-8 space-y-3">
              {wa && (
                <ButtonLink href={wa} variant="whatsapp" size="lg">
                  <WhatsAppIcon /> Prefiero WhatsApp
                </ButtonLink>
              )}
              <p className="text-ink-soft">
                O escribinos a{' '}
                <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">
                  {site.email}
                </a>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {status === 'sent' ? (
              <div className="py-10 text-center" role="status">
                <h3 className="text-2xl font-bold text-text-dark">¡Gracias por escribirnos!</h3>
                <p className="mt-3 text-ink-soft">Recibimos tu mensaje y te contactamos a la brevedad.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input label="Nombre *" name="name" placeholder="Tu nombre" value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
                  <Input label="Empresa" name="company" placeholder="Nombre de la empresa" value={form.company} onChange={handleChange} autoComplete="organization" />
                  <Input label="Email *" type="email" name="email" placeholder="tu@email.com" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
                  <Input label="WhatsApp o teléfono" type="tel" name="phone" placeholder="+54 9 11 ..." value={form.phone} onChange={handleChange} autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="size" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Tamaño de la empresa
                  </label>
                  <select id="size" name="size" value={form.size} onChange={handleChange} className={`${fieldClasses} h-11`}>
                    <option value="">Elegí una opción</option>
                    {sizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <Textarea
                  label="¿Qué te gustaría resolver? *"
                  name="message"
                  placeholder="Ej: armamos el reporte de ventas a mano todas las semanas y queremos automatizarlo."
                  value={form.message}
                  onChange={handleChange}
                  error={errors.message}
                  rows={5}
                />
                <input type="text" name="website" value={form.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {status === 'error' && (
                  <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                    {serverError} Si el problema sigue, escribinos a {site.email}.
                  </p>
                )}
                <label className="flex items-start gap-3 text-sm text-ink-soft">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={form.newsletter}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#7A1F2B]"
                  />
                  Quiero recibir novedades, casos y recursos gratuitos por email (máximo uno o dos por mes).
                </label>
                <Button type="submit" size="lg" className="w-full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
                </Button>
                <p className="text-xs text-slate-500">
                  Usamos tus datos solo para responder tu consulta. <a href="/privacidad" className="underline">Política de privacidad</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

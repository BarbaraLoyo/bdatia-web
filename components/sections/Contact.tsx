'use client'

import { useState } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Input, fieldClasses } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { WhatsAppIcon } from '@/components/layout/WhatsAppButton'
import { site, whatsappUrl } from '@/lib/site'
import { localePath, type Locale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

const empty = { name: '', company: '', email: '', phone: '', size: '', message: '', website: '', newsletter: false }
type FormData = typeof empty
type FormErrors = Partial<Record<keyof FormData, string>>

export function Contact({ lang }: { lang: Locale }) {
  const c = t(lang).contact
  const [form, setForm] = useState<FormData>(empty)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const wa = whatsappUrl(lang)

  const validate = () => {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = c.errors.name
    if (!form.email.trim()) e.email = c.errors.emailRequired
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = c.errors.emailInvalid
    if (form.message.trim().length < 10) e.message = c.errors.message
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang }),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      setForm(empty)
    } catch {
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
            <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">{c.title}</h2>
            <p className="mt-4 text-lg text-ink-soft">{c.intro}</p>
            <ul className="mt-8 space-y-3 text-ink-soft">
              {c.bullets.map((b) => (
                <li key={b}>✔ {b}</li>
              ))}
            </ul>
            <div className="mt-8 space-y-3">
              {wa && (
                <ButtonLink href={wa} variant="whatsapp" size="lg">
                  <WhatsAppIcon /> {c.preferWhatsapp}
                </ButtonLink>
              )}
              <p className="text-ink-soft">
                {c.orWrite}{' '}
                <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">
                  {site.email}
                </a>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {status === 'sent' ? (
              <div className="py-10 text-center" role="status">
                <h3 className="text-2xl font-bold text-text-dark">{c.thanksTitle}</h3>
                <p className="mt-3 text-ink-soft">{c.thanksText}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input label={c.name} name="name" placeholder={c.namePlaceholder} value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
                  <Input label={c.company} name="company" placeholder={c.companyPlaceholder} value={form.company} onChange={handleChange} autoComplete="organization" />
                  <Input label={c.email} type="email" name="email" placeholder="email@empresa.com" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
                  <Input label={c.phone} type="tel" name="phone" placeholder="+54 9 11 ..." value={form.phone} onChange={handleChange} autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="size" className="mb-1.5 block text-sm font-medium text-slate-700">
                    {c.size}
                  </label>
                  <select id="size" name="size" value={form.size} onChange={handleChange} className={`${fieldClasses} h-11`}>
                    <option value="">{c.sizePlaceholder}</option>
                    {c.sizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <Textarea
                  label={c.message}
                  name="message"
                  placeholder={c.messagePlaceholder}
                  value={form.message}
                  onChange={handleChange}
                  error={errors.message}
                  rows={5}
                />
                <input type="text" name="website" value={form.website} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <label className="flex items-start gap-3 text-sm text-ink-soft">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={form.newsletter}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#7A1F2B]"
                  />
                  {c.newsletter}
                </label>
                {status === 'error' && (
                  <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                    {c.errors.server} {c.errors.fallback} {site.email}.
                  </p>
                )}
                <Button type="submit" size="lg" className="w-full" disabled={status === 'sending'}>
                  {status === 'sending' ? c.sending : c.send}
                </Button>
                <p className="text-xs text-slate-500">
                  {c.privacyNote} <a href={localePath(lang, '/privacidad')} className="underline">{c.privacy}</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

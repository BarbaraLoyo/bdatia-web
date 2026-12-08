import nodemailer from 'nodemailer'

/**
 * Envío de emails por Zoho Mail (SMTP) y alta opcional de contactos
 * en una lista de Zoho Campaigns.
 *
 * Variables de entorno (configurar en Vercel → Settings → Environment Variables):
 *   ZOHO_SMTP_HOST, ZOHO_SMTP_PORT, ZOHO_SMTP_USER, ZOHO_SMTP_PASS
 *   CONTACT_FROM, CONTACT_TO (varios separados por coma)
 *
 * Opcional, para sumar contactos a Zoho Campaigns automáticamente:
 *   ZOHO_CAMPAIGNS_CLIENT_ID, ZOHO_CAMPAIGNS_CLIENT_SECRET, ZOHO_CAMPAIGNS_REFRESH_TOKEN
 *   ZOHO_CAMPAIGNS_LIST_CONTACT   (listkey de la lista "Contactos web")
 *   ZOHO_CAMPAIGNS_LIST_COURSES   (listkey de la lista "Curso Excel")
 *   ZOHO_ACCOUNTS_DOMAIN (por defecto https://accounts.zoho.com)
 *   ZOHO_CAMPAIGNS_DOMAIN (por defecto https://campaigns.zoho.com)
 * Si faltan, el sitio funciona igual y solo envía el email de aviso.
 */

export async function sendNotification(subject: string, text: string, replyTo?: string) {
  const host = process.env.ZOHO_SMTP_HOST
  const port = Number(process.env.ZOHO_SMTP_PORT || '465')
  const user = process.env.ZOHO_SMTP_USER
  const pass = process.env.ZOHO_SMTP_PASS
  const from = process.env.CONTACT_FROM
  const toRaw = process.env.CONTACT_TO

  if (!host || !user || !pass || !from || !toRaw) {
    throw new Error('Faltan variables de entorno SMTP/CONTACT')
  }

  const to = toRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // 465 = SSL; con 587 debe ser false
    auth: { user, pass },
  })

  await transporter.sendMail({ from, to, replyTo, subject, text })
}

type CampaignsContact = {
  email: string
  firstName?: string
  company?: string
  phone?: string
}

let cachedToken: { value: string; expires: number } | null = null

async function getCampaignsToken(): Promise<string | null> {
  const clientId = process.env.ZOHO_CAMPAIGNS_CLIENT_ID
  const clientSecret = process.env.ZOHO_CAMPAIGNS_CLIENT_SECRET
  const refreshToken = process.env.ZOHO_CAMPAIGNS_REFRESH_TOKEN
  if (!clientId || !clientSecret || !refreshToken) return null

  if (cachedToken && cachedToken.expires > Date.now()) return cachedToken.value

  const accounts = process.env.ZOHO_ACCOUNTS_DOMAIN || 'https://accounts.zoho.com'
  const params = new URLSearchParams({
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'refresh_token',
  })
  const res = await fetch(`${accounts}/oauth/v2/token?${params}`, { method: 'POST' })
  const data = await res.json()
  if (!data.access_token) {
    console.error('[zoho] No se pudo renovar el token de Campaigns', data?.error)
    return null
  }
  cachedToken = { value: data.access_token, expires: Date.now() + 50 * 60 * 1000 }
  return cachedToken.value
}

/**
 * Suma un contacto a una lista de Zoho Campaigns.
 * Nunca lanza error: si falla, lo registra y sigue (el formulario no debe romperse).
 */
export async function addToCampaignsList(listKey: string | undefined, contact: CampaignsContact) {
  try {
    if (!listKey) return false
    const token = await getCampaignsToken()
    if (!token) return false

    const campaigns = process.env.ZOHO_CAMPAIGNS_DOMAIN || 'https://campaigns.zoho.com'
    const contactinfo: Record<string, string> = { 'Contact Email': contact.email }
    if (contact.firstName) contactinfo['First Name'] = contact.firstName
    if (contact.company) contactinfo['Company Name'] = contact.company
    if (contact.phone) contactinfo['Phone'] = contact.phone

    const params = new URLSearchParams({
      resfmt: 'JSON',
      listkey: listKey,
      contactinfo: JSON.stringify(contactinfo),
      source: 'Sitio web bdatia.com.ar',
    })

    const res = await fetch(`${campaigns}/api/v1.1/json/listsubscribe?${params}`, {
      method: 'POST',
      headers: { Authorization: `Zoho-oauthtoken ${token}` },
    })
    const data = await res.json().catch(() => ({}))
    if (data?.status !== 'success') {
      console.error('[zoho] Campaigns listsubscribe falló', data)
      return false
    }
    return true
  } catch (err: any) {
    console.error('[zoho] Error en Campaigns', err?.message)
    return false
  }
}

export const isValidEmail = (email: unknown): email is string =>
  typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length < 200

export const clean = (v: unknown, max = 2000) =>
  typeof v === 'string' ? v.trim().slice(0, max) : ''

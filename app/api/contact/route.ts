import { NextResponse } from 'next/server'
import { addToCampaignsList, clean, isValidEmail, sendNotification } from '@/lib/zoho'

export const runtime = 'nodejs' // necesario para nodemailer en Vercel

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))

    // Campo trampa anti-spam: los humanos no lo ven, los bots lo completan.
    if (clean(body.website)) return NextResponse.json({ ok: true })

    const name = clean(body.name, 120)
    const company = clean(body.company, 160)
    const email = clean(body.email, 200)
    const phone = clean(body.phone, 40)
    const size = clean(body.size, 60)
    const message = clean(body.message, 5000)
    const lang = ['es', 'en', 'pt'].includes(body.lang) ? body.lang : 'es'

    if (!name || !isValidEmail(email) || message.length < 10) {
      return NextResponse.json({ ok: false, error: 'Revisá nombre, email y mensaje.' }, { status: 400 })
    }

    await sendNotification(
      `Nueva consulta web — ${name}${company ? ` (${company})` : ''}`,
      [
        `Nombre: ${name}`,
        `Empresa: ${company || '-'}`,
        `Tamaño: ${size || '-'}`,
        `Email: ${email}`,
        `WhatsApp / teléfono: ${phone || '-'}`,
        `Acepta newsletter: ${body.newsletter === true ? 'Sí' : 'No'}`,
        `Idioma del sitio: ${lang.toUpperCase()}`,
        '',
        'Mensaje:',
        message,
      ].join('\n'),
      email
    )

    // Solo se suma al newsletter si la persona marcó la casilla (consentimiento, Ley 25.326).
    if (body.newsletter === true) await addToCampaignsList(process.env.ZOHO_CAMPAIGNS_LIST_CONTACT, {
      email,
      firstName: name,
      company,
      phone,
    })

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    console.error('[/api/contact] Error:', error?.message, error?.code, error?.responseCode)
    return NextResponse.json(
      { ok: false, error: 'No pudimos enviar el mensaje. Escribinos a info@bdatia.com.ar.' },
      { status: 500 }
    )
  }
}

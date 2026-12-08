import { NextResponse } from 'next/server'
import { addToCampaignsList, clean, isValidEmail, sendNotification } from '@/lib/zoho'

export const runtime = 'nodejs'

/**
 * Registra el email de quien descarga un módulo del curso gratuito.
 * Avisa por mail y, si está configurado, lo suma a la lista del curso en Zoho Campaigns.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    if (clean(body.website)) return NextResponse.json({ ok: true })

    const email = clean(body.email, 200)
    const name = clean(body.name, 120)
    const courseName = clean(body.courseName, 200)
    const lang = ['es', 'en', 'pt'].includes(body.lang) ? body.lang : 'es'

    if (!isValidEmail(email)) {
      return NextResponse.json({ ok: false, error: 'Ingresá un email válido.' }, { status: 400 })
    }

    // El aviso por mail no debe impedir la descarga si falla.
    await sendNotification(
      `Nueva descarga del curso — ${email}`,
      `Email: ${email}\nNombre: ${name || '-'}\nMaterial: ${courseName || 'Curso completo'}\nIdioma del sitio: ${lang.toUpperCase()}`,
      email
    ).catch((err) => console.error('[/api/download] Mail error:', err?.message))

    await addToCampaignsList(process.env.ZOHO_CAMPAIGNS_LIST_COURSES, { email, firstName: name })

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    console.error('[/api/download] Error:', error?.message)
    return NextResponse.json({ ok: false, error: 'Algo salió mal. Probá de nuevo.' }, { status: 500 })
  }
}

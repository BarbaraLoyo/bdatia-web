import { ImageResponse } from 'next/og'
import { isLocale } from '@/lib/i18n'
import { t } from '@/lib/content/ui'

export const runtime = 'edge'
export const alt = 'BDatia'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Imagen que aparece al compartir el link en WhatsApp, LinkedIn, etc. (en el idioma de la página). */
export default function OgImage({ params }: { params: { lang: string } }) {
  const og = t(isLocale(params.lang) ? params.lang : 'es').og
  const bars = [140, 190, 170, 240, 280, 340]
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0F172A', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#7A1F2B', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 6, padding: 12 }}>
              <div style={{ width: 9, height: 16, background: '#F9FAFB', borderRadius: 3 }} />
              <div style={{ width: 9, height: 26, background: '#F9FAFB', borderRadius: 3 }} />
              <div style={{ width: 9, height: 36, background: '#C9A24D', borderRadius: 3 }} />
            </div>
            <div style={{ color: '#F9FAFB', fontSize: 44, fontWeight: 700 }}>BDatia</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ color: '#F9FAFB', fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>{og.headline}</div>
            <div style={{ color: '#CBD5E1', fontSize: 28 }}>{og.sub}</div>
          </div>
          <div style={{ color: '#C9A24D', fontSize: 26 }}>www.bdatia.com.ar</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, marginLeft: 'auto', paddingBottom: 20 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ width: 44, height: h, borderRadius: 8, background: i === bars.length - 1 ? '#C9A24D' : '#7A1F2B' }} />
          ))}
        </div>
      </div>
    ),
    size
  )
}

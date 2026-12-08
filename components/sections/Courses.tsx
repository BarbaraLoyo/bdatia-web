'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

/**
 * Curso gratuito "Análisis de Datos — De 0 a Profesional".
 * Para sumar un módulo: subí el PDF a /public/cursos y agregalo a esta lista.
 */
const modules = [
  { id: 1, title: 'Introducción a Excel y al análisis de datos', desc: 'Interfaz de Excel 365, tipos de datos, atajos y buenas prácticas.', file: 'BDATIA_AnalisisDatos_M1.pdf' },
  { id: 2, title: 'Fórmulas para analizar', desc: 'SUMA.SI, PROMEDIO.SI, CONTAR.SI, SI anidado, BUSCARV y BUSCARX.', file: 'BDATIA_AnalisisDatos_M2.pdf' },
  { id: 3, title: 'Limpiar y organizar datos', desc: 'Duplicados, textos, fechas, errores y validación de datos.', file: 'BDATIA_AnalisisDatos_M3.pdf' },
  { id: 4, title: 'Tablas dinámicas', desc: 'Resumí miles de filas en segundos, sin escribir fórmulas.', file: 'BDATIA_AnalisisDatos_M4.pdf' },
  { id: 5, title: 'Gráficos para comunicar datos', desc: 'Cómo elegir el gráfico correcto y armar un dashboard simple.', file: 'BDATIA_AnalisisDatos_M5.pdf' },
  { id: 6, title: 'Power Query: transformá datos sin código', desc: 'Conectá fuentes, limpiá y uní archivos de forma automática.', file: 'BDATIA_AnalisisDatos_M6.pdf' },
]

const STORAGE_KEY = 'bdatia-curso-email'

export function Courses() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [website, setWebsite] = useState('') // anti-spam
  const [unlocked, setUnlocked] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) setUnlocked(true)
    } catch {
      /* almacenamiento no disponible: se pide el email de nuevo */
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresá un email válido.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, website, courseName: 'Curso Análisis de Datos con Excel (M1–M6)' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Algo salió mal')
      try {
        window.localStorage.setItem(STORAGE_KEY, email)
      } catch {
        /* sin almacenamiento: no pasa nada */
      }
      setUnlocked(true)
    } catch (err: any) {
      setError(err.message || 'Error en la solicitud')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="cursos" className="py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Recurso gratuito</p>
          <h2 className="mt-2 text-3xl font-bold text-text-dark sm:text-4xl">
            Curso de Análisis de Datos con Excel: de 0 a profesional
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            {modules.length} módulos en PDF con ejemplos, ejercicios y proyecto práctico. Para que tu equipo
            aprenda a trabajar los datos como un analista.
          </p>
        </div>

        {!unlocked && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mb-12 grid max-w-3xl grid-cols-1 items-end gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-[1fr_1.4fr_auto]"
          >
            <Input label="Nombre" name="curso-nombre" placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
            <Input
              label="Email"
              name="curso-email"
              type="email"
              required
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              disabled={loading}
            />
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <Button type="submit" size="lg" disabled={loading || !email}>
              {loading ? 'Procesando…' : 'Acceder gratis'}
            </Button>
            <p className="text-xs text-slate-500 sm:col-span-3">
              Te sumamos a nuestro newsletter con novedades y recursos. Podés darte de baja cuando quieras.{' '}
              <a href="/privacidad" className="underline">Política de privacidad</a>.
            </p>
            {error && <p className="text-sm text-red-600 sm:col-span-3">{error}</p>}
          </form>
        )}

        {unlocked && (
          <p className="mx-auto mb-10 max-w-3xl rounded-xl bg-emerald-50 px-4 py-3 text-center text-emerald-800">
            ¡Listo! Ya podés descargar todos los módulos.
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div key={m.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <span className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-amber-800">
                  Módulo {m.id}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-text-dark">{m.title}</h3>
                <p className="mt-2 text-ink-soft">{m.desc}</p>
              </div>
              <div className="mt-6">
                {unlocked ? (
                  <a
                    href={`/cursos/${m.file}`}
                    download
                    className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-medium text-white hover:bg-brand-dark"
                  >
                    Descargar PDF
                  </a>
                ) : (
                  <a
                    href="#cursos"
                    className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-slate-300 px-4 text-sm font-medium text-slate-600"
                  >
                    🔒 Dejá tu email para descargar
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

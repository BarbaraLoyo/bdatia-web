const steps = [
  {
    when: 'Semana 1',
    title: 'Diagnóstico',
    description: 'Entendemos tu negocio, revisamos planillas y reportes y acordamos qué decisiones querés tomar con datos.',
  },
  {
    when: 'Semana 1–2',
    title: 'Orden de las fuentes',
    description: 'Mapeamos de dónde sale cada número, lo limpiamos y definimos qué es un “dato confiable”.',
  },
  {
    when: 'Semana 2–4',
    title: 'Tablero y automatización',
    description: 'Construimos los indicadores, el tablero y los procesos automáticos, y los validamos con tu equipo.',
  },
  {
    when: 'Después',
    title: 'Acompañamiento',
    description: 'Documentamos todo, capacitamos al equipo y seguimos ajustando con un abono mensual si lo necesitás.',
  },
]

export function Method() {
  return (
    <section id="metodologia" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">Cómo trabajamos</h2>
          <p className="mt-4 text-lg text-ink-soft">Cuatro etapas, plazos claros y resultados visibles desde las primeras semanas.</p>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-slate-200 bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <span className="text-sm font-medium text-brand">{step.when}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-text-dark">{step.title}</h3>
              <p className="mt-2 text-ink-soft">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

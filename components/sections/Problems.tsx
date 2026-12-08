const problems = [
  {
    symptom: 'Pasás horas copiando y pegando planillas',
    solution: 'Automatizamos la consolidación y el reporte sale solo, sin errores de tipeo.',
  },
  {
    symptom: 'Cada área tiene “su” número y no coinciden',
    solution: 'Unificamos las fuentes en una sola versión de la verdad, con reglas claras.',
  },
  {
    symptom: 'Te enterás tarde de los problemas',
    solution: 'Tableros con alertas: stock bajo, gastos fuera de rango, ventas que caen.',
  },
  {
    symptom: 'Tenés muchos datos y pocas respuestas',
    solution: 'Definimos qué medir y te mostramos la evolución y la comparación que importan.',
  },
]

export function Problems() {
  return (
    <section id="problemas" className="py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">¿Te pasa esto?</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Son los problemas que más vemos en pymes y empresas que crecieron a fuerza de Excel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {problems.map((p) => (
            <div key={p.symptom} className="rounded-xl border border-slate-200 border-l-4 border-l-accent bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-text-dark">{p.symptom}</h3>
              <p className="mt-2 text-ink-soft">{p.solution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

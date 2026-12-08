const cases = [
  {
    tag: 'Administración y finanzas',
    metric: '−85 %',
    metricLabel: 'tiempo de cierre mensual',
    problem: 'Cierre mensual tardío por planillas y datos inconsistentes.',
    solution:
      'Proceso automatizado de consolidación con validaciones. El cierre pasó de 2 semanas a 3 días y se eliminaron los reprocesos por errores.',
  },
  {
    tag: 'Operaciones y stock',
    metric: '+40 %',
    metricLabel: 'rotación de inventario',
    problem: 'Operación sin visibilidad de stock, gastos y ventas; decisiones reactivas.',
    solution:
      'Tablero ejecutivo con indicadores actualizados y alertas automáticas. Mejoró la rotación de inventario y bajaron los gastos no planificados.',
  },
]

export function Cases() {
  return (
    <section id="casos" className="py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-text-dark sm:text-4xl">Casos de éxito</h2>
          <p className="mt-4 text-lg text-ink-soft">Resultados medidos en proyectos reales.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {cases.map((c) => (
            <article key={c.tag} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="w-fit rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-amber-800">{c.tag}</span>
              <p className="mt-6 text-5xl font-bold text-brand">{c.metric}</p>
              <p className="text-sm font-medium text-ink-soft">{c.metricLabel}</p>
              <h3 className="mt-6 font-semibold text-text-dark">El problema</h3>
              <p className="mt-1 text-ink-soft">{c.problem}</p>
              <h3 className="mt-4 font-semibold text-text-dark">Qué hicimos</h3>
              <p className="mt-1 text-ink-soft">{c.solution}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

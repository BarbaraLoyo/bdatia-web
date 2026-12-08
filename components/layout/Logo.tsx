/** Marca de BDatia: tres barras de un gráfico + nombre. */
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#7A1F2B" />
      <rect x="7" y="17" width="4" height="8" rx="1.5" fill="#F9FAFB" />
      <rect x="14" y="12" width="4" height="13" rx="1.5" fill="#F9FAFB" />
      <rect x="21" y="7" width="4" height="18" rx="1.5" fill="#C9A24D" />
    </svg>
  )
}

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xl font-bold ${dark ? 'text-text-light' : 'text-text-dark'}`}>
      <LogoMark />
      BDatia
    </span>
  )
}

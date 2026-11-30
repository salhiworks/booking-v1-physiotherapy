/** The practice's mark: a rising stride line and a small yellow point — abstract, no anatomy. Decorative. */
export function BrandMark({ className = 'h-9 w-9', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill={onDark ? '#FFFFFF' : '#15803D'} />
      <path
        d="M15 44c7-1 11-5 14-11s7-12 20-13"
        fill="none"
        stroke={onDark ? '#15803D' : '#FFFFFF'}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="47" cy="44" r="5" fill="#F2B544" />
    </svg>
  )
}

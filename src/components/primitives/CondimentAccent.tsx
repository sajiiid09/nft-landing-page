type CondimentAccentProps = {
  children: string
  className?: string
}

export function CondimentAccent({ children, className = '' }: CondimentAccentProps) {
  return (
    <span
      className={`font-condiment text-neon mix-blend-exclusion opacity-90 ${className}`}
    >
      {children}
    </span>
  )
}
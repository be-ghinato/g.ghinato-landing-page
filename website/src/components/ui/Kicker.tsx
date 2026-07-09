type KickerProps = {
  children: string
  className?: string
}

export function Kicker({ children, className = '' }: KickerProps) {
  return (
    <p
      className={`font-sans text-xs uppercase tracking-[0.28em] text-ink-mute ${className}`}
    >
      {children}
    </p>
  )
}
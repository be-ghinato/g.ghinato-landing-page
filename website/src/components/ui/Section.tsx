import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  children: ReactNode
  className?: string
  ariaLabel?: string
}

export function Section({ id, children, className = '', ariaLabel }: SectionProps): ReactNode {
  return (
    <section
      id={id}
      aria-label={ariaLabel ?? id}
      className={`py-20 md:py-28 lg:py-36 ${className}`}
    >
      {children}
    </section>
  )
}
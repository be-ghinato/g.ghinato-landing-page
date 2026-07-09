import type { ReactNode } from 'react'

type SectionHeadingProps = {
  kicker?: string
  title: string
  id?: string
  className?: string
}

export function SectionHeading({
  kicker,
  title,
  id,
  className = '',
}: SectionHeadingProps): ReactNode {
  return (
    <header className={`mb-12 md:mb-16 ${className}`}>
      {kicker && (
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-ink-mute mb-5">
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className="text-3xl md:text-4xl lg:text-5xl text-balance text-ink"
      >
        {title}
      </h2>
    </header>
  )
}
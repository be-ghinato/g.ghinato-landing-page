import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
  as?: 'article' | 'div' | 'li'
}

export function Card({ children, className = '', as = 'div' }: CardProps): ReactNode {
  const base = 'group relative border border-line/60 bg-canvas-deep/40 p-7 md:p-8 transition-all duration-500 ease-soft hover:border-line hover:bg-canvas-deep/70'

  if (as === 'article') {
    return <article className={`${base} ${className}`}>{children}</article>
  }
  if (as === 'li') {
    return <li className={`${base} ${className}`}>{children}</li>
  }
  return <div className={`${base} ${className}`}>{children}</div>
}
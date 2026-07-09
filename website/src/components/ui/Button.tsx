import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  href?: string
  ariaLabel?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

const variantClasses: Record<Variant, string> = {
  primary: 'bg-graphite text-canvas hover:bg-ink',
  secondary: 'border border-ink/40 text-ink hover:border-ink',
  ghost: 'text-ink-mute hover:text-ink',
}

export function Button({
  children,
  variant = 'primary',
  href,
  ariaLabel,
  className = '',
  ...rest
}: ButtonProps): ReactNode {
  const classes = `inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-500 ease-soft rounded-none focus-visible:outline-offset-4 ${variantClasses[variant]} ${className}`

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto') || href.startsWith('https')
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} aria-label={ariaLabel} {...rest}>
      {children}
    </button>
  )
}
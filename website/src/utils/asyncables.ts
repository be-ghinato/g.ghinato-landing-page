export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
} as const

export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
} as const

export const standardTransition = {
  duration: 0.7,
  ease: [0.16, 1, 0.3, 1] as const,
} as const
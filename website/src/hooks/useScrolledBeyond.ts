import { useEffect, useState } from 'react'

export function useScrolledBeyond(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false)

  useEffect(() => {
    let ticking = false

    const update = (): void => {
      setScrolled(window.scrollY > threshold)
      ticking = false
    }

    const onScroll = (): void => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
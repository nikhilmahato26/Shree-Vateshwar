import { useEffect, useState } from 'react'

/**
 * Tracks vertical scroll position and returns whether the page has scrolled
 * past a threshold. Used by the navbar (background swap) and scroll-to-top button.
 */
export function useScrollPosition(threshold = 40) {
  const [scrolled, setScrolled] = useState(false)
  const [y, setY] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      setY(current)
      setScrolled(current > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return { scrolled, y }
}

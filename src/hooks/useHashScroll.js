import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to #section links, waiting for lazy-loaded pages to appear
export function useHashScroll() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return undefined
    let tries = 0
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1))
      tries += 1
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      if (el || tries > 20) clearInterval(id)
    }, 100)
    return () => clearInterval(id)
  }, [hash, key])
}

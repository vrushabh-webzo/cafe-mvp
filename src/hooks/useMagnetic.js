import { useEffect, useRef } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from './useMediaQuery'

export function useMagnetic(strength = 0.25) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const isTouch = useMediaQuery('(pointer: coarse)')

  useEffect(() => {
    const node = ref.current
    if (!node || reducedMotion || isTouch) return

    const handleMove = (event) => {
      const rect = node.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      node.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`
    }

    const handleLeave = () => {
      node.style.transform = 'translate3d(0, 0, 0)'
    }

    node.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)'
    node.addEventListener('pointermove', handleMove)
    node.addEventListener('pointerleave', handleLeave)

    return () => {
      node.removeEventListener('pointermove', handleMove)
      node.removeEventListener('pointerleave', handleLeave)
      node.style.transform = ''
      node.style.transition = ''
    }
  }, [strength, reducedMotion, isTouch])

  return ref
}

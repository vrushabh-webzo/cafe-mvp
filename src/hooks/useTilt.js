import { useEffect, useRef } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from './useMediaQuery'

export function useTilt({ maxTilt = 6, scale = 1.015 } = {}) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const isTouch = useMediaQuery('(pointer: coarse)')

  useEffect(() => {
    const node = ref.current
    if (!node || reducedMotion || isTouch) return

    const handleMove = (event) => {
      const rect = node.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      const rotateX = (-y * maxTilt * 2).toFixed(2)
      const rotateY = (x * maxTilt * 2).toFixed(2)
      node.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, 1)`
    }

    const handleLeave = () => {
      node.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    }

    node.style.transition = 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)'
    node.style.willChange = 'transform'
    node.addEventListener('pointermove', handleMove)
    node.addEventListener('pointerleave', handleLeave)

    return () => {
      node.removeEventListener('pointermove', handleMove)
      node.removeEventListener('pointerleave', handleLeave)
      node.style.transform = ''
      node.style.transition = ''
      node.style.willChange = ''
    }
  }, [maxTilt, scale, reducedMotion, isTouch])

  return ref
}

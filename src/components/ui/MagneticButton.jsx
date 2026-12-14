import { useMagnetic } from '../../hooks/useMagnetic'
import { Button } from './Button'

export function MagneticButton({ strength = 0.22, children, ...props }) {
  const magneticRef = useMagnetic(strength)

  return (
    <span ref={magneticRef} className="inline-block">
      <Button {...props}>{children}</Button>
    </span>
  )
}

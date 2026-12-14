import { useState } from 'react'
import { ScrollTrigger } from '../../lib/gsap'

export function SkeletonImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  aspectClass = '',
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleLoad = () => {
    setLoaded(true)
    ScrollTrigger.refresh()
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-matcha-light/70 via-cream to-apricot/30 ${aspectClass} ${className}`}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-matcha-light/60 via-cream/80 to-apricot/25"
        />
      )}

      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={handleLoad}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-500 ease-out ${
            loaded ? 'scale-100 opacity-100 blur-0' : 'scale-[1.03] opacity-0 blur-md'
          } ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-end bg-gradient-to-br from-matcha-light via-cream to-apricot/40 p-4"
        >
          <span className="text-xs font-medium text-ink/60">{alt}</span>
        </div>
      )}
    </div>
  )
}

import { useEffect, useRef, useState, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  from?: 'up' | 'left' | 'right'
  /** Milliseconds to wait before the fade starts */
  delay?: number
  className?: string
}

/** Fades its children in the first time they scroll into view. Styles are in global.ts. */
export function Reveal({ children, from = 'up', delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    if (shown || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown(true)
      },
      { rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [shown])

  return (
    <div
      ref={ref}
      className={`${className} reveal reveal-${from}${shown ? ' shown' : ''}`}
      style={delay ? { transitionDelay: shown ? `${delay}ms` : undefined } : undefined}
    >
      {children}
    </div>
  )
}

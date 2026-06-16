import { useEffect, useRef, useState, type ReactNode } from 'react'

type SectionProps = {
  id?: string
  tone?: 'cream' | 'ink'
  className?: string
  children: ReactNode
}

/**
 * Stacked rounded panel. Each section rounds its top corners and (via CSS)
 * overlaps the previous section by 40px so the previous color shows through
 * the rounded corner notches — the signature "stacked cards" look.
 */
export function Section({ id, tone = 'cream', className = '', children }: SectionProps) {
  const tones =
    tone === 'ink' ? 'bg-ink text-white grain' : 'bg-cream text-ink'
  return (
    <section id={id} className={`stack-section ${tones} ${className}`}>
      <div className="relative z-[1]">{children}</div>
    </section>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={shown ? 'shown' : 'hidden'}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

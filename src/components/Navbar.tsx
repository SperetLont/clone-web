import { useEffect, useState } from 'react'
import { Logo } from './icons'
import { NAV_LINKS } from '../data'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-4 md:top-5">
      <nav
        className={`pointer-events-auto flex items-center gap-1.5 rounded-pill bg-ink p-1.5 transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_16px_40px_-18px_rgba(6,43,34,0.6)]' : ''
        }`}
      >
        <a href="#top" aria-label="Damas home" className="shrink-0">
          <Logo className="h-11 w-11 transition-transform duration-300 hover:rotate-45" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1.5 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-pill">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="nav-pill md:hidden"
        >
          <span className="relative flex h-4 w-5 flex-col justify-between">
            <span className={`h-0.5 w-full rounded bg-ink transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`h-0.5 w-full rounded bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-full rounded bg-ink transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </span>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div className="pointer-events-auto absolute top-[68px] w-[min(92vw,360px)] rounded-[28px] bg-ink p-3 shadow-float md:hidden">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl bg-white/5 px-5 py-3 text-center font-medium text-white transition-colors hover:bg-gold hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

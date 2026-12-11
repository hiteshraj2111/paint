import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Logo from './Logo.jsx'
import { scrollToId } from '../lib/scroll.js'

const LINKS = [
  { label: 'Exterior', href: '#hero' },
  { label: 'Interior', href: '#interior' },
  { label: 'Products', href: '#products' },
  { label: 'Colours', href: '#visualizer' },
]

export default function Nav({ ready }) {
  const barRef = useRef(null)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    if (!ready) return
    gsap.fromTo(
      barRef.current,
      { y: -70, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.15 },
    )
  }, [ready])

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const el = barRef.current
      if (!el) return
      const down = y > lastY.current && y > 220
      gsap.to(el, { y: down ? -110 : 0, duration: 0.45, ease: 'power2.out', overwrite: true })
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => (e) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToId(href), 80)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <div
          ref={barRef}
          className="pointer-events-auto mx-auto flex max-w-[1500px] items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/80 px-4 py-2.5 text-chalk shadow-[0_18px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md sm:px-6 sm:py-3"
        >
          <a href="#hero" onClick={go('#hero')} className="shrink-0">
            <Logo tone="dark" />
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={go(l.href)}
                className="eyebrow text-chalk/70 transition-colors hover:text-ember"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={go('#contact')}
              className="hidden rounded-full bg-ember px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-transform duration-300 hover:scale-[1.04] sm:block"
            >
              Get a quote
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-white/15 md:hidden"
            >
              <span
                className={`block h-[1.5px] w-4 bg-chalk transition-transform duration-300 ${open ? 'translate-y-[3.25px] rotate-45' : ''}`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-chalk transition-transform duration-300 ${open ? '-translate-y-[3.25px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 z-40 bg-ink text-chalk transition-[opacity,visibility] duration-500 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-1 px-7">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={go(l.href)}
              className="font-display display-md border-b border-white/10 py-4 uppercase tracking-tight"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="mr-3 align-super font-sans text-[10px] tracking-[0.3em] text-ember">
                0{i + 1}
              </span>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={go('#contact')}
            className="mt-8 inline-flex w-fit rounded-full bg-ember px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink"
          >
            Get a quote
          </a>
        </div>
      </div>
    </>
  )
}

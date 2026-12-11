import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * Intro: a paint roller sweeps left-to-right across a white screen and reveals
 * the NEXA PAINT wordmark behind it, then the panel slides up.
 */
export default function Loader({ onDone }) {
  const root = useRef(null)
  const roller = useRef(null)
  const reveal = useRef(null)
  const pct = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const seen = sessionStorage.getItem('nexa-loaded') === '1'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (seen || reduce) {
      gsap.set(root.current, { autoAlpha: 0, pointerEvents: 'none' })
      onDone()
      return
    }

    const num = { v: 0 }
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: () => {
        sessionStorage.setItem('nexa-loaded', '1')
        gsap.set(root.current, { display: 'none' })
      },
    })

    tl.fromTo(roller.current, { xPercent: -155 }, { xPercent: 0, duration: 1.25 }, 0)
      .fromTo(
        reveal.current,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25 },
        0,
      )
      .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'none' }, 0)
      .to(
        num,
        {
          v: 100,
          duration: 1.5,
          ease: 'none',
          onUpdate: () => {
            if (pct.current) pct.current.textContent = String(Math.round(num.v)).padStart(3, '0')
          },
        },
        0,
      )
      .to({}, { duration: 0.25 })
      .to(roller.current, { yPercent: -40, opacity: 0, duration: 0.5 }, 'out')
      .to(reveal.current, { scale: 1.04, duration: 0.6 }, 'out')
      .to(root.current, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' }, 'out+=0.35')
      .add(() => onDone(), 'out+=0.55')

    return () => tl.kill()
  }, [onDone])

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-chalk"
    >
      <div className="relative w-full max-w-[820px] px-6">
        <div ref={reveal} className="relative">
          <div className="flex items-baseline justify-center gap-3 sm:gap-5">
            <span className="font-display text-[clamp(3rem,13vw,9rem)] leading-none tracking-tight text-ink">
              NEXA
            </span>
            <span className="mb-[0.35em] h-[0.62em] w-[0.1em] bg-ember" />
            <span className="font-sans text-[clamp(0.9rem,2.6vw,1.9rem)] font-semibold uppercase tracking-[0.42em] text-ink">
              PAINT
            </span>
          </div>
        </div>

        {/* Roller */}
        <div
          ref={roller}
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <div className="relative h-[190px] w-[74px] sm:h-[240px] sm:w-[92px]">
            <div className="absolute left-0 top-0 h-full w-[26px] rounded-full bg-gradient-to-b from-[#FF7A45] via-ember to-[#C43F10] shadow-[0_10px_30px_-8px_rgba(255,90,31,0.6)] sm:w-[32px]" />
            <div className="absolute left-[24px] top-[38%] h-[5px] w-[34px] rounded-sm bg-ink/80 sm:left-[30px] sm:w-[40px]" />
            <div className="absolute left-[54px] top-[38%] h-[5px] w-[16px] rounded-sm bg-ink/80 sm:left-[66px]" />
            <div className="absolute left-[68px] top-[calc(38%+2px)] h-[74px] w-[8px] rounded-b-full bg-ink/80 sm:left-[80px]" />
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="h-px flex-1 origin-left bg-ink/15">
            <div ref={bar} className="h-px origin-left bg-ember" />
          </div>
          <span className="font-sans text-[10px] tabular-nums tracking-[0.3em] text-ink/50">
            <span ref={pct}>000</span>
          </span>
        </div>
        <p className="mt-4 eyebrow text-ink/40">Architectural coatings</p>
      </div>
    </div>
  )
}

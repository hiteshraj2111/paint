import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hero } from '../data/site.js'
import Counter from '../components/Counter.jsx'
import RevealPair from '../components/RevealPair.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ ready }) {
  const root = useRef(null)
  const afterRef = useRef(null)
  const edgeRef = useRef(null)
  const head = useRef(null)
  const [state, setState] = useState(0)
  const stateRef = useRef(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          onUpdate: (self) => {
            // wipe runs across the first 84% of the pin, then holds
            const w = Math.min(1, self.progress / 0.84)
            const i = w > 0.5 ? 1 : 0
            if (i !== stateRef.current) {
              stateRef.current = i
              setState(i)
            }
          },
        },
      })

      // the reveal itself — clip and edge travel together on one timeline
      tl.fromTo(
        afterRef.current,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'none' },
        0,
      )
        .fromTo(edgeRef.current, { left: '0%' }, { left: '100%', duration: 1, ease: 'none' }, 0)
        .to({}, { duration: 0.19 })

      gsap.to('.hero-scrollcue', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '25% top', scrub: true },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        yPercent: 118,
        duration: 1.15,
        stagger: 0.09,
        ease: 'expo.out',
      })
      gsap.from('.hero-meta', {
        opacity: 0,
        y: 18,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.35,
        ease: 'power3.out',
      })
    }, root)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [ready])

  const active = state === 0 ? hero.before : hero.after

  return (
    <section id="hero" ref={root} className="pin-track h-[300svh] bg-ink">
      <div className="pin">
        <RevealPair
          before={hero.before}
          after={hero.after}
          posClass={hero.posClass}
          afterRef={afterRef}
          edgeRef={edgeRef}
        />

        <div className="scrim-t absolute inset-0" />
        <div className="scrim-b absolute inset-0" />

        <div className="relative z-10 flex h-full flex-col justify-between px-5 pb-6 pt-24 text-chalk sm:px-8 sm:pb-9 lg:px-12">
          <div className="hero-meta flex items-start justify-between gap-6">
            <p className="eyebrow hidden max-w-[15ch] text-chalk/70 sm:block sm:max-w-none">{hero.eyebrow}</p>
            <p className="eyebrow hidden text-chalk/50 sm:block">01 — Exterior</p>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 ref={head} className="display-xl min-w-0 flex-1 max-w-[13ch]">
              {hero.title.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span className="hero-line block leading-[0.82]">{line}</span>
                </span>
              ))}
            </h1>

            <div className="hero-meta flex w-full flex-col gap-6 lg:w-[380px] lg:shrink-0 lg:items-end">
              <p className="text-balance text-[13px] leading-relaxed text-chalk/70 sm:text-sm lg:text-right">
                {hero.lede}
              </p>
              <div className="grid w-full grid-cols-3 gap-4 border-t border-white/15 pt-4">
                {hero.counters.map((c) => (
                  <div key={c.label}>
                    <div className="font-display text-xl tabular-nums sm:text-2xl">
                      <Counter value={c.value} suffix={c.suffix} />
                    </div>
                    <div className="mt-1 text-[9px] uppercase leading-tight tracking-[0.16em] text-chalk/45">
                      {c.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-meta mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ember text-[10px] font-semibold text-ink">
                {state + 1}
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  {active.label}
                </div>
                <div className="text-[10px] tracking-wide text-chalk/50">{active.note}</div>
              </div>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="text-[9px] uppercase tracking-[0.2em] text-chalk/40">Before</span>
              <span className="relative h-[3px] w-16 bg-white/20">
                <span
                  className="absolute inset-y-0 left-0 bg-ember transition-[width] duration-300"
                  style={{ width: `${state * 100}%` }}
                />
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-ember">After</span>
            </div>
            <div className="hero-scrollcue hidden items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-chalk/40 sm:flex">
              Scroll
              <span className="inline-block h-6 w-px bg-chalk/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

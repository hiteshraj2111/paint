import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { interior } from '../data/site.js'
import RevealPair from '../components/RevealPair.jsx'

gsap.registerPlugin(ScrollTrigger)

/**
 * Pinned full-screen room. Scrolling wipes the finished photograph over the
 * unfinished one, left to right, behind a thin roller edge. The three stage
 * cards advance with the wipe so the copy narrates what you are looking at.
 */
export default function Interior() {
  const root = useRef(null)
  const afterRef = useRef(null)
  const edgeRef = useRef(null)
  const [stage, setStage] = useState(0)
  const stageRef = useRef(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          onUpdate: (self) => {
            const w = Math.min(1, self.progress / 0.84)
            const i = w < 0.34 ? 0 : w < 0.67 ? 1 : 2
            if (i !== stageRef.current) {
              stageRef.current = i
              setStage(i)
            }
          },
        },
      })

      tl.fromTo(
        afterRef.current,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'none' },
        0,
      )
        .fromTo(edgeRef.current, { left: '0%' }, { left: '100%', duration: 1, ease: 'none' }, 0)
        .to({}, { duration: 0.19 })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="interior" ref={root} className="pin-track h-[340svh] bg-ink">
      <div className="pin text-chalk">
        <RevealPair
          before={interior.before}
          after={interior.after}
          posClass={interior.posClass}
          afterRef={afterRef}
          edgeRef={edgeRef}
        />

        {/* scrim: bottom on phones, left on desktop — keeps the copy readable
            without tinting the photographs themselves */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/10 md:bg-gradient-to-r md:from-ink/95 md:via-ink/45 md:to-transparent" />

        <div className="absolute right-5 top-24 z-10 flex items-center gap-2 sm:right-8 md:top-28 lg:right-12">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
              stage === 2 ? 'bg-ember' : 'bg-white/40'
            }`}
          />
          <span className="text-[9px] uppercase tracking-[0.24em] text-chalk/60">
            {stage === 2 ? 'AFTER' : 'BEFORE'}
          </span>
        </div>

        <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-7 pt-24 sm:px-8 sm:pb-9 md:max-w-[560px] md:justify-center md:px-10 lg:px-12">
          <p className="eyebrow text-ember">{interior.kicker}</p>
          <h2 className="display-lg mt-3 max-w-[11ch]">
            {interior.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-[42ch] text-[13px] leading-relaxed text-chalk/65 md:mt-5">
            {interior.lede}
          </p>

          <div className="mt-5 flex gap-1.5 md:mt-7">
            {interior.stages.map((s, i) => (
              <span
                key={s.n}
                className={`h-[3px] flex-1 transition-all duration-500 ${
                  i <= stage ? 'bg-ember' : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          <div className="mt-4 grid gap-2 md:mt-6 md:gap-3">
            {interior.stages.map((s, i) => {
              const on = i === stage
              return (
                <div
                  key={s.n}
                  className={`flex items-start gap-3 border-l-2 pl-3 transition-all duration-500 ${
                    on ? 'border-ember opacity-100' : 'border-white/15 opacity-40'
                  }`}
                >
                  <span className="mt-[2px] font-sans text-[10px] font-semibold tracking-[0.2em] text-ember">
                    {s.n}
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                      {s.label}
                    </div>
                    <p
                      className={`max-w-[38ch] text-[11.5px] leading-relaxed text-chalk/60 transition-all duration-500 md:text-xs ${
                        on
                          ? 'max-h-24 opacity-100'
                          : 'max-h-0 overflow-hidden opacity-0 md:max-h-24 md:opacity-60'
                      }`}
                    >
                      {s.body}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div
            className={`mt-4 flex items-center gap-2 transition-opacity duration-500 md:mt-6 ${
              stage === 2 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" />
            <span className="text-[10px] uppercase tracking-[0.24em] text-ember">
              {interior.finishNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

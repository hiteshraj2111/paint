import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { delivery, images } from '../data/site.js'
import Counter from '../components/Counter.jsx'
import SampleTag from '../components/SampleTag.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Delivery() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dv-line', {
        yPercent: 110,
        duration: 1.05,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.dv-head', start: 'top 84%', once: true },
      })

      // The truck drives in from the left as the plate enters
      gsap.fromTo(
        '.dv-truck',
        { xPercent: -26, filter: 'blur(9px)' },
        {
          xPercent: 0,
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.dv-plate',
            start: 'top 95%',
            end: 'top 38%',
            scrub: 0.8,
          },
        },
      )

      gsap.from('.dv-stat', {
        opacity: 0,
        y: 26,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.dv-stats', start: 'top 88%', once: true },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="delivery" ref={root} className="relative overflow-hidden bg-bone py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 border-b border-ink/10 pb-5">
          <p className="eyebrow text-ember">{delivery.kicker}</p>
          <SampleTag className="text-ink" />
        </div>

        <div className="dv-head mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display-lg col-span-full lg:col-span-7">
            {delivery.title.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span className="dv-line block">{line}</span>
              </span>
            ))}
          </h2>
          <p className="col-span-full max-w-[44ch] text-[13px] leading-relaxed text-ink/60 lg:col-span-5 lg:pb-2">
            {delivery.body}
          </p>
        </div>
      </div>

      {/* Truck plate */}
      <div className="dv-plate relative mt-10 overflow-hidden sm:mt-14">
        <div className="relative h-[46svh] min-h-[280px] w-full sm:h-[54svh]">
          <div className="dv-truck absolute inset-0 will-change-transform">
            <img
              src={images.truck}
              alt="A NEXA PAINT delivery truck on the road"
              className="h-full w-full object-cover object-[62%_58%]"
              loading="lazy"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bone/45 via-transparent to-bone/10" />
          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-ink/85 px-3.5 py-2 text-chalk backdrop-blur-sm sm:left-8">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.22em]">
              NEXA fleet · Unit 04
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="dv-stats mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-8 sm:mt-12 lg:grid-cols-4">
          {delivery.stats.map((s) => (
            <div key={s.label} className="dv-stat">
              <div className="font-display text-4xl tabular-nums sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-[10px] uppercase leading-tight tracking-[0.16em] text-ink/45">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink/35">
          <SampleTag className="text-ink" /> Figures are illustrative until audited numbers are supplied.
        </p>
      </div>
    </section>
  )
}

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { colorLasts, images } from '../data/site.js'
import Marquee from '../components/Marquee.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function ColorLasts() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading lines rise
      gsap.from('.cl-line', {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.cl-head', start: 'top 82%', once: true },
      })

      // Orange band wipes across
      gsap.fromTo(
        '.cl-band',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.cl-head', start: 'top 78%', once: true },
        },
      )

      // Spray machine plate slides in from the right
      gsap.fromTo(
        '.cl-plate',
        { xPercent: 16, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.cl-plate',
            start: 'top 92%',
            end: 'top 45%',
            scrub: 0.6,
          },
        },
      )
      gsap.fromTo(
        '.cl-plate img',
        { scale: 1.18, xPercent: 4 },
        {
          scale: 1,
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.cl-plate',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.from('.cl-fact', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cl-facts', start: 'top 88%', once: true },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="durability"
      ref={root}
      className="relative overflow-hidden bg-ink py-20 text-chalk sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 border-b border-white/10 pb-5">
          <p className="eyebrow text-ember">{colorLasts.kicker}</p>
          <p className="eyebrow hidden text-chalk/40 sm:block">Salt · Sun · Monsoon</p>
        </div>

        <div className="cl-head mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <h2 className="display-xl relative col-span-full lg:col-span-8">
            <span
              aria-hidden="true"
              className="absolute left-[-2%] top-[40%] z-0 h-[0.05em] w-[104%] -rotate-[3deg]"
            >
              <span className="cl-band block h-full w-full origin-left bg-ember/55" />
            </span>
            {colorLasts.title.map((line, i) => (
              <span key={line} className="relative z-10 block overflow-hidden">
                <span className={`cl-line block ${i === 1 ? 'text-ember' : ''}`}>{line}</span>
              </span>
            ))}
          </h2>

          <div className="col-span-full flex flex-col justify-end gap-6 lg:col-span-4">
            <p className="max-w-[40ch] text-[13px] leading-relaxed text-chalk/60">{colorLasts.body}</p>
            <div className="cl-facts grid grid-cols-3 gap-3 border-t border-white/10 pt-5 lg:grid-cols-1 lg:gap-4">
              {colorLasts.facts.map((f) => (
                <div key={f.k} className="cl-fact">
                  <div className="font-display text-lg text-chalk sm:text-xl">{f.k}</div>
                  <div className="mt-0.5 text-[9.5px] uppercase leading-tight tracking-[0.14em] text-chalk/40">
                    {f.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Spray machine plate */}
        <figure className="cl-plate relative mt-12 overflow-hidden lg:mt-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/8]">
            <img
              src={images.sprayer}
              alt="A painter applying a NEXA coat to an interior wall with a spray gun"
              className="h-full w-full object-cover object-[50%_42%] will-change-transform"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-6">
              <span className="max-w-[34ch] text-[11px] leading-relaxed text-chalk/70">
                Airless application, back-rolled on site — a uniform film thickness the roller alone
                will not give you.
              </span>
              <span className="eyebrow text-ember">Spray applied</span>
            </figcaption>
          </div>
        </figure>
      </div>

      <Marquee items={colorLasts.marquee} className="mt-14 text-chalk/70 sm:mt-16" />
    </section>
  )
}

import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { products } from '../data/site.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Full-screen product panels. Each incoming panel is revealed with a colour
 * wipe (clip-path bottom -> top) carrying its accent edge.
 */
export default function Products() {
  const root = useRef(null)
  const panels = useRef([])
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          onUpdate: (self) => {
            const t = self.progress * 2.62
            const i = t < 0.62 ? 0 : t < 1.62 ? 1 : t < 2.62 ? 2 : products.length - 1
            if (i !== activeRef.current) {
              activeRef.current = i
              setActive(i)
            }
          },
        },
      })

      products.forEach((p, i) => {
        if (i === 0) return
        tl.to(
          panels.current[i],
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.62, ease: 'none' },
          i - 1,
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="products" ref={root} className="pin-track h-[440svh] bg-ink">
      <div className="pin text-chalk">
        {products.map((p, i) => (
          <div
            key={p.id}
            ref={(el) => (panels.current[i] = el)}
            className="absolute inset-0 will-change-[clip-path,transform]"
            style={{
              zIndex: i + 1,
              clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
            }}
          >
            <img
              src={p.image}
              alt={`${p.title} — ${p.sub}`}
              className="h-full w-full object-cover"
              style={{ filter: 'brightness(1.14) contrast(1.02)' }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

            {/* wipe edge */}
            {i > 0 && (
              <div
                className="absolute inset-x-0 top-0 h-[5px]"
                style={{ background: p.accent }}
                aria-hidden="true"
              />
            )}

            <div className="absolute inset-0 z-10 flex flex-col justify-end px-5 pb-8 pt-24 sm:px-8 sm:pb-10 lg:px-12">
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div className="max-w-[30ch]">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-semibold tracking-[0.24em] text-ember">
                      {p.index}
                    </span>
                    <span className="h-px w-8 bg-ember/60" />
                    <span className="eyebrow text-chalk/60">{p.sub}</span>
                  </div>
                  <h2 className="display-lg mt-3">{p.title}</h2>
                  <p className="mt-4 max-w-[38ch] text-[13px] leading-relaxed text-chalk/65">
                    {p.body}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2">
                  {p.specs.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-chalk/75"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Index rail */}
        <div className="pointer-events-none absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 lg:right-8 lg:flex">
          {products.map((p, i) => (
            <div key={p.id} className="flex items-center justify-end gap-2.5">
              <span
                className={`text-[9px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                  i === active ? 'text-chalk opacity-100' : 'text-chalk opacity-0'
                }`}
              >
                {p.title}
              </span>
              <span
                className={`h-px transition-all duration-500 ${
                  i === active ? 'w-8 bg-ember' : 'w-4 bg-white/30'
                }`}
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-5 z-20 text-[9px] uppercase tracking-[0.2em] text-chalk/40 sm:left-8 lg:left-12">
          05 — Products · {String(active + 1).padStart(2, '0')} / 04
        </div>
      </div>
    </section>
  )
}

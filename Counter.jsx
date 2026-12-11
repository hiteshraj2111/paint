import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Counts up from 0 when scrolled into view. */
export default function Counter({ value, suffix = '', duration = 1.8, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const obj = { v: 0 }
    const fmt = (n) => Math.round(n).toLocaleString('en-IN')

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: value,
          duration,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = fmt(obj.v) + suffix
          },
        })
      },
    })

    el.textContent = '0' + suffix
    return () => st.kill()
  }, [value, suffix, duration])

  return <span ref={ref} className={className} aria-label={`${value}${suffix}`} />
}

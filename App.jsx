import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useSmoothScroll } from './lib/scroll.js'
import Loader from './sections/Loader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Interior from './sections/Interior.jsx'
import ColorLasts from './sections/ColorLasts.jsx'
import Delivery from './sections/Delivery.jsx'
import Products from './sections/Products.jsx'
import Visualizer from './sections/Visualizer.jsx'
import Contact, { Footer } from './sections/Contact.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  useSmoothScroll()

  const onLoaded = useCallback(() => setReady(true), [])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const t = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(t)
  }, [ready])

  return (
    <div className="grain">
      <Loader onDone={onLoaded} />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Interior />
        <ColorLasts />
        <Delivery />
        <Products />
        <Visualizer />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

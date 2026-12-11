import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const OUT = '/scratch/work/shots'
fs.mkdirSync(OUT, { recursive: true })

const URL = process.env.URL || 'http://127.0.0.1:8099/'
const exe = process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/local/bin/chromium'
const mobile = process.argv[2] === 'mobile'
const prefix = mobile ? 'm' : 'd'

const browser = await puppeteer.launch({
  executablePath: exe,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb'],
})

const page = await browser.newPage()
const errors = []
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('console: ' + m.text())
})
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()))

if (mobile) {
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
} else {
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
}

await page.goto(URL, { waitUntil: 'load', timeout: 60000 })

await new Promise((r) => setTimeout(r, 780))
await page.screenshot({ path: `${OUT}/${prefix}-00-loader.png` })

await new Promise((r) => setTimeout(r, 3200))

const geom = await page.evaluate(() => {
  const g = {}
  for (const id of ['hero', 'interior', 'durability', 'delivery', 'products', 'visualizer', 'contact']) {
    const el = document.getElementById(id)
    if (el) g[id] = { top: el.offsetTop, h: el.offsetHeight }
  }
  g.docHeight = document.body.scrollHeight
  return g
})
console.log(JSON.stringify(geom))

const shoot = async (name, y) => {
  await page.evaluate((yy) => {
    if (window.__lenis) window.__lenis.scrollTo(yy, { immediate: true, force: true })
    else window.scrollTo(0, yy)
  }, y)
  await new Promise((r) => setTimeout(r, 1300))
  await page.screenshot({ path: `${OUT}/${prefix}-${name}.png` })
}

const at = (id, f) => geom[id].top + geom[id].h * f

if (mobile) {
  await shoot('01-hero-before', at('hero', 0.04))
  await shoot('02-hero-wipe', at('hero', 0.38))
  await shoot('03-hero-after', at('hero', 0.66))
  await shoot('04-interior-before', at('interior', 0.18))
  await shoot('05-interior-wipe', at('interior', 0.45))
  await shoot('06-interior-after', at('interior', 0.7))
  await shoot('07-durability', geom.durability.top + 200)
  await shoot('08-delivery', geom.delivery.top + 300)
  await shoot('09-products', at('products', 0.55))
  await shoot('10-visualizer', geom.visualizer.top + 40)
  await shoot('11-contact', geom.contact.top + 200)
} else {
  await shoot('01-hero-before', at('hero', 0.04))
  await shoot('02-hero-wipe', at('hero', 0.36))
  await shoot('03-hero-after', at('hero', 0.62))
  await shoot('04-interior-before', at('interior', 0.12))
  await shoot('05-interior-wipe', at('interior', 0.42))
  await shoot('06-interior-after', at('interior', 0.66))
  await shoot('07-durability', geom.durability.top + 190)
  await shoot('08-delivery', geom.delivery.top + 320)
  await shoot('09-products', at('products', 0.4))
  await shoot('10-visualizer', geom.visualizer.top + 30)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('#visualizer button')].find((x) =>
      (x.getAttribute('aria-label') || '').startsWith('Ember'),
    )
    if (b) b.click()
  })
  await new Promise((r) => setTimeout(r, 800))
  await page.screenshot({ path: `${OUT}/${prefix}-10b-visualizer-ember.png` })
  await shoot('11-contact', geom.contact.top + 120)
  await shoot('12-footer', geom.docHeight)
}

console.log('ERRORS:', errors.length ? errors.join('\n') : 'none')
await browser.close()

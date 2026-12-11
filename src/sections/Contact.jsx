import { useState } from 'react'
import { contact } from '../data/site.js'
import SampleTag from '../components/SampleTag.jsx'
import Logo from '../components/Logo.jsx'

const SURFACES = ['Interior walls', 'Exterior / facade', 'Waterproofing', 'Wood finish', 'Not sure yet']

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', city: '', surface: SURFACES[0], brief: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Please tell us your name.'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10) e.phone = 'A 10-digit phone number, please.'
    if (form.city.trim().length < 2) e.city = 'Which city is the site in?'
    return e
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  const field =
    'w-full border-b border-white/20 bg-transparent py-3 text-[15px] text-white placeholder:text-white/25 focus:border-ember focus:outline-none transition-colors'

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-20 text-chalk sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 border-b border-white/10 pb-5">
          <p className="eyebrow text-ember">{contact.kicker}</p>
          <SampleTag />
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="col-span-full lg:col-span-5">
            <h2 className="display-lg max-w-[12ch]">
              {contact.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-[40ch] text-[13px] leading-relaxed text-chalk/60">
              {contact.lede}
            </p>

            <dl className="mt-10 grid gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">
              {contact.details.map((d) => (
                <div key={d.label}>
                  <dt className="text-[9px] uppercase tracking-[0.22em] text-chalk/35">{d.label}</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-chalk/85">{d.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-chalk/30">
              <SampleTag /> Contact details are placeholders.
            </p>
          </div>

          <div className="col-span-full lg:col-span-7">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col justify-center border border-ember/40 bg-ember/[0.06] p-8">
                <span className="font-display text-2xl text-ember">Request received</span>
                <p className="mt-3 max-w-[42ch] text-[13px] leading-relaxed text-chalk/70">
                  Thanks {form.name.split(' ')[0] || 'there'} — we would call you on {form.phone}{' '}
                  about the {form.city} site within two working days.
                </p>
                <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-chalk/35">
                  Demo form — nothing was sent anywhere. Wire it to your CRM or inbox before launch.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-7 w-fit border-b border-chalk/40 pb-1 text-[11px] uppercase tracking-[0.2em] text-chalk/70 transition-colors hover:text-ember"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-7 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="eyebrow text-chalk/40">
                    Name
                  </label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Your name"
                    className={field}
                    style={{ color: '#fff' }}
                    autoComplete="name"
                  />
                  {errors.name && <p className="mt-1.5 text-[10.5px] text-ember">{errors.name}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="phone" className="eyebrow text-chalk/40">
                    Phone
                  </label>
                  <input
                    id="phone"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+91 ..."
                    inputMode="tel"
                    className={field}
                    style={{ color: '#fff' }}
                    autoComplete="tel"
                  />
                  {errors.phone && <p className="mt-1.5 text-[10.5px] text-ember">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="city" className="eyebrow text-chalk/40">
                    City
                  </label>
                  <input
                    id="city"
                    value={form.city}
                    onChange={set('city')}
                    placeholder="Pune"
                    className={field}
                    style={{ color: '#fff' }}
                    autoComplete="address-level2"
                  />
                  {errors.city && <p className="mt-1.5 text-[10.5px] text-ember">{errors.city}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="surface" className="eyebrow text-chalk/40">
                    Surface
                  </label>
                  <select
                    id="surface"
                    value={form.surface}
                    onChange={set('surface')}
                    className={`${field} appearance-none`}
                    style={{ color: '#fff' }}
                  >
                    {SURFACES.map((s) => (
                      <option key={s} value={s} className="bg-ink text-chalk">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="brief" className="eyebrow text-chalk/40">
                    What are we coating?
                  </label>
                  <textarea
                    id="brief"
                    rows={3}
                    value={form.brief}
                    onChange={set('brief')}
                    placeholder="3BHK, interior + one terrace, handover in March…"
                    className={`${field} resize-none`}
                    style={{ color: '#fff' }}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-full bg-ember px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-transform duration-300 hover:scale-[1.03]"
                  >
                    Request a quote
                  </button>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-chalk/30">
                    No spam. No reseller calls.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const stamp =
    typeof __BUILD_TIME__ !== 'undefined' ? new Date(__BUILD_TIME__) : new Date()
  const when = stamp.toISOString().replace('T', ' ').slice(0, 16) + ' UTC'

  return (
    <footer className="bg-ink pb-8 pt-14 text-chalk">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="dark" />
            <p className="mt-4 max-w-[28ch] text-[11.5px] leading-relaxed text-chalk/40">
              Architectural coatings, mixed and tinted in our own plant.
            </p>
          </div>
          {[
            { h: 'Products', items: ['Interior Silk', 'Ultima exterior', 'Shield waterproofing', 'Timber Coat'] },
            { h: 'Company', items: ['About', 'Dealers', 'Careers', 'Shade card'] },
            { h: 'Contact', items: ['+91 90000 00000', 'hello@nexapaint.example', 'Pune, Maharashtra'] },
          ].map((col) => (
            <div key={col.h}>
              <p className="eyebrow text-chalk/35">{col.h}</p>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((it) => (
                  <li key={it} className="text-[12px] text-chalk/60">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[10px] text-chalk/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NEXA PAINT. Sample brand site — content is illustrative.</p>
          <p className="font-mono uppercase tracking-[0.12em]">
            build v1.0.0 · {when} · <span id="build-stamp">{when}</span>
          </p>
        </div>
        <p className="mt-3 text-[9.5px] leading-relaxed text-chalk/20">
          Photography: before/after pairs supplied by the client, plus Pexels free licence
          (6474346, 29687996, 18041820, 4626268, 8858714, 8337527, 4832510).
        </p>
      </div>
    </footer>
  )
}

import { useState } from 'react'
import { shades, images } from '../data/site.js'

/**
 * The wall is recoloured inside an SVG that draws the photograph itself, so the
 * mask coordinates live in the same 1500 x 1000 space as the pixels and can
 * never drift. Only the wall planes are masked — floor, ceiling, fireplace,
 * windows and joinery are untouched. Two blended passes (multiply + soft-light)
 * keep the photograph's own shading and texture.
 */
const WALLS = [
  '806,372 1500,106 1500,876 806,660', // right wall
  '0,170 288,268 288,588 0,878', // left wall (stops before the door frame)
]
const MASK_ID = 'nexa-wall-mask'

export default function Visualizer() {
  const [shade, setShade] = useState(shades[3])

  return (
    <section id="visualizer" className="relative bg-chalk py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 border-b border-ink/10 pb-5">
          <p className="eyebrow text-ember">06 — Colour visualizer</p>
          <p className="eyebrow hidden text-ink/40 sm:block">12 shades · live</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="display-lg col-span-full lg:col-span-6">
            <span className="block">TAP A SHADE.</span>
            <span className="block text-ink/35">WATCH THE WALL.</span>
          </h2>
          <div className="col-span-full lg:col-span-6">
            <p className="max-w-[46ch] text-[13px] leading-relaxed text-ink/60">
              Only the wall changes — the flooring, ceiling, fireplace and joinery are left exactly
              as the camera saw them.
            </p>
          </div>
        </div>

        {/* Stage */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-full lg:col-span-8">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-bone">
              <svg
                viewBox="0 0 1500 1000"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label={`Empty living room with the wall painted ${shade.name}`}
              >
                <defs>
                  <filter id="nexa-wall-blur" x="-5%" y="-5%" width="110%" height="110%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                  <linearGradient id="nexa-wall-shade" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#000" stopOpacity="0.34" />
                    <stop offset="45%" stopColor="#000" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0" />
                  </linearGradient>
                  <mask id={MASK_ID} maskUnits="userSpaceOnUse" x="0" y="0" width="1500" height="1000">
                    {WALLS.map((pts, i) => (
                      <polygon
                        key={i}
                        points={pts}
                        fill="#fff"
                        filter="url(#nexa-wall-blur)"
                      />
                    ))}
                  </mask>
                </defs>
                <image
                  href={images.visualizerRoom}
                  width="1500"
                  height="1000"
                  preserveAspectRatio="xMidYMid slice"
                />
                <g mask={`url(#${MASK_ID})`} style={{ transition: 'color 400ms linear' }}>
                  <rect
                    width="1500"
                    height="1000"
                    fill={shade.hex}
                    style={{ mixBlendMode: 'multiply' }}
                  />
                  <rect
                    width="1500"
                    height="1000"
                    fill={shade.hex}
                    opacity="0.42"
                    style={{ mixBlendMode: 'soft-light' }}
                  />
                  {/* ambient falloff so the paint has depth rather than a flat fill */}
                  <rect width="1500" height="1000" fill="url(#nexa-wall-shade)" />
                </g>
              </svg>
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-ink/85 px-3 py-1.5 text-chalk backdrop-blur-sm">
                <span
                  className="h-3 w-3 rounded-full ring-1 ring-white/40"
                  style={{ backgroundColor: shade.hex }}
                />
                <span className="text-[10px] font-medium uppercase tracking-[0.18em]">
                  {shade.name}
                </span>
                <span className="font-mono text-[9px] uppercase text-chalk/50">{shade.hex}</span>
              </div>
            </div>
          </div>

          <div className="col-span-full lg:col-span-4">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-ink/40">Shades</p>
              <p className="text-[10px] tabular-nums tracking-[0.18em] text-ink/30">
                {String(shades.indexOf(shade) + 1).padStart(2, '0')} / 12
              </p>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-4">
              {shades.map((s) => {
                const on = s.hex === shade.hex
                return (
                  <button
                    key={s.hex}
                    type="button"
                    onClick={() => setShade(s)}
                    aria-pressed={on}
                    aria-label={`${s.name} ${s.hex}`}
                    title={s.name}
                    className={`group relative aspect-square w-full overflow-hidden ring-1 transition-all duration-300 ${
                      on ? 'ring-2 ring-ink' : 'ring-ink/10 hover:ring-ink/40'
                    }`}
                    style={{ backgroundColor: s.hex }}
                  >
                    <span className="sr-only">{s.name}</span>
                    {on && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                          <path
                            d="M5 13l4 4L19 7"
                            fill="none"
                            stroke="#FF5A1F"
                            strokeWidth="2.6"
                            strokeLinecap="square"
                          />
                        </svg>
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <p className="mt-4 text-[10px] leading-relaxed tracking-wide text-ink/40">
              Screen colours are indicative. Ask for a physical shade card before you commit — paint
              always reads darker on a large wall than on a 20 mm chip.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

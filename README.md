# NEXA PAINT

A scroll-animated brand site for a premium wall paint company.
React 18 + Vite, Tailwind, GSAP ScrollTrigger, Lenis smooth scroll.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Node 20 or newer.

## The single file preview

`preview.html` is the whole site — CSS, JS, images and fonts — inlined into one
file. Double-click it; no server, no build step. Regenerate it after a change:

```bash
npm run build && python3 tools/inline_preview.py
```

---

## Replacing the before / after photographs

The Hero and Interior sections each use a **matched pair**: two photographs of
the same subject from the same camera position.

1. Drop both files into `src/assets/images/` — keep them the same aspect ratio.
2. Open `src/data/site.js` and point `hero.before` / `hero.after` (or
   `interior.before` / `interior.after`) at the new imports.

That is all. Both frames are drawn with the same `object-fit` and
`object-position`, so they line up exactly and the wipe stays seamless.

### Framing on phones

A 16:9 frame cropped to a phone screen loses its edges, so each pair carries a
`posClass` — the Tailwind object-position used for that pair:

```js
posClass: 'object-[30%_50%] md:object-[44%_50%]'
```

The room pair is biased left so the window stays in frame on a phone; the house
pair stays centred. Adjust these two values if your photographs have the subject
off-centre.

### The wipe

`src/components/RevealPair.jsx` stacks the "after" frame over the "before" frame
and clips it with `clip-path: inset(0 X% 0 0)`. As X goes 100 → 0 the finished
photograph is revealed left to right, and a thin ember edge travels with it.
Both the clip and the edge are driven by one GSAP timeline on one ScrollTrigger,
so they can never drift apart. Nothing is painted over either photograph.

---

## Other imagery

All other photos are from Pexels (free licence) and live in
`src/assets/images/`. Photo ids are listed in the site footer.

- `sprayer.jpg` — 6474346
- `truck.jpg` — 29687996
- `product-interior.jpg` — 18041820
- `product-exterior.jpg` — 4626268
- `product-waterproof.jpg` — 8858714
- `product-wood.jpg` — 8337527
- `visualizer-room.jpg` — 4832510

### The colour visualizer

`src/sections/Visualizer.jsx` recolours the wall inside an SVG that draws the
photograph itself, so the mask coordinates live in the same 1500 × 1000 space as
the pixels and cannot drift at any screen size. Two blended passes (multiply +
soft-light) keep the photo's own shading.

The wall outlines are the `WALLS` array at the top of that file. If you swap the
room photograph, re-trace those polygons to the new walls.

---

## What is sample content

Marked in the UI with a `SAMPLE DATA` tag and in `src/data/site.js` with a
comment:

- All four delivery stats (shades, cities, projects, repeat customers)
- Phone, email and plant address in the contact section
- The quote form does **not** send anywhere — it validates and shows a success
  state. Wire it to your CRM or inbox before launch.

## Structure

```
src/
  App.jsx                  section order, smooth scroll, ScrollTrigger refresh
  data/site.js             all copy + image slots
  lib/scroll.js            Lenis + ScrollTrigger wiring
  components/
    RevealPair.jsx         before/after wipe
    Nav.jsx  Logo.jsx  Counter.jsx  Marquee.jsx  SampleTag.jsx
  sections/
    Loader.jsx             roller sweep intro
    Hero.jsx               pinned exterior before -> after
    Interior.jsx           pinned room before -> after, 3 stage cards
    ColorLasts.jsx         "COLOR THAT LASTS." + spray application
    Delivery.jsx           truck drive-in + stats
    Products.jsx           four full-screen panels, colour wipe
    Visualizer.jsx         wall-only shade swatch
    Contact.jsx            quote form + footer
```

## Performance notes

- Images are compressed progressive JPEGs, 1600–2200 px wide, 100–420 KB each.
- Everything below the fold is `loading="lazy"`.
- Animations only touch `transform`, `opacity`, `clip-path` and `filter`.
- `prefers-reduced-motion` skips Lenis and the intro loader.

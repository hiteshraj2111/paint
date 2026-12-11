/**
 * ---------------------------------------------------------------------------
 * NEXA PAINT — single source of truth for copy and imagery.
 * ---------------------------------------------------------------------------
 * BEFORE / AFTER PHOTOGRAPHY
 * The Hero and Interior sections each take a matched pair of photographs shot
 * from the same camera position. On scroll the "after" frame is revealed over
 * the "before" frame by a left-to-right roller wipe. Because both frames are the
 * same size and framing, they line up exactly.
 *
 * To use different photos: drop them into src/assets/images/ and point the
 * `before` / `after` fields below at them. Keep both files the same aspect ratio
 * (they are cropped to fill, never stretched). Nothing else needs changing.
 *
 * `posClass` is the object-position for each pair — tune it so the subject stays
 * framed on narrow screens, where a 16:9 frame is cropped hard at the sides.
 * ---------------------------------------------------------------------------
 */

import heroBefore from '../assets/images/hero-before.jpg'
import heroAfter from '../assets/images/hero-after.jpg'
import roomBefore from '../assets/images/room-before.jpg'
import roomAfter from '../assets/images/room-after.jpg'
import sprayer from '../assets/images/sprayer.jpg'
import truck from '../assets/images/truck.jpg'
import productInterior from '../assets/images/product-interior.jpg'
import productExterior from '../assets/images/product-exterior.jpg'
import productWaterproof from '../assets/images/product-waterproof.jpg'
import productWood from '../assets/images/product-wood.jpg'
import visualizerRoom from '../assets/images/visualizer-room.jpg'

export const images = {
  heroBefore,
  heroAfter,
  roomBefore,
  roomAfter,
  sprayer,
  truck,
  productInterior,
  productExterior,
  productWaterproof,
  productWood,
  visualizerRoom,
}

export const brand = {
  name: 'NEXA PAINT',
  established: '2019',
  tagline: 'Architectural coatings for a hard climate.',
}

/* ---------------------------------------------------------------- 01 HERO */
export const hero = {
  eyebrow: 'NEXA PAINT — ARCHITECTURAL COATINGS',
  title: ['THE FINISH', 'IS THE', 'STATEMENT'],
  lede:
    'Premium exterior and interior systems, built coat by coat for homes that are meant to be looked at twice.',
  before: {
    src: heroBefore,
    label: 'BARE STRUCTURE',
    note: 'Concrete, scaffolding, no protection.',
    alt: 'The same house during construction: bare concrete, bamboo scaffolding and building material in the yard at dusk',
  },
  after: {
    src: heroAfter,
    label: 'PREMIUM FINISH',
    note: 'NEXA Ultima exterior system.',
    alt: 'The finished house at dusk in NEXA exterior paint, with warm facade lighting and a paved driveway',
  },
  // Keeps the building centred when a 16:9 frame is cropped on a phone.
  posClass: 'object-[50%_52%] sm:object-[50%_50%]',
  counters: [
    { value: 1240, suffix: '+', label: 'Curated shades' },
    { value: 98, suffix: '%', label: 'Colour retention' },
    { value: 12, suffix: ' yr', label: 'Weather warranty' },
  ],
}

/* ------------------------------------------------------------ 02 INTERIOR */
export const interior = {
  kicker: '02 — INTERIOR',
  title: ['INSIDE, THE', 'SAME DISCIPLINE'],
  lede:
    'A wall is only as good as the layer under it. Three stages, checked and signed off before a single brush opens.',
  before: {
    src: roomBefore,
    label: 'BEFORE',
    alt: 'The room before painting: bare plaster walls, a bare concrete floor, a step ladder and paint buckets',
  },
  after: {
    src: roomAfter,
    label: 'AFTER',
    alt: 'The same room finished: painted walls with panelling, oak flooring, a green sofa and the same window',
  },
  // The window sits on the left of the frame — bias the crop towards it on phones.
  posClass: 'object-[30%_50%] md:object-[44%_50%]',
  stages: [
    {
      n: '01',
      label: 'PUTTY',
      body:
        'Two passes of polymer wall putty, sanded between coats. This is the layer that decides whether you see a seam in five years.',
    },
    {
      n: '02',
      label: 'PRIMER',
      body:
        'A water-based primer seals the putty, locks the alkalinity in and gives the topcoat a uniform surface to bond to.',
    },
    {
      n: '03',
      label: 'PAINT',
      body:
        'Two coats of NEXA Interior Silk, sprayed and back-rolled. Washable, low sheen, low VOC.',
    },
  ],
  finishNote: 'Final coat signed off',
}

/* --------------------------------------------------------- 03 COLOR LASTS */
export const colorLasts = {
  kicker: '03 — DURABILITY',
  title: ['COLOR', 'THAT', 'LASTS.'],
  body:
    'Every exterior system is tested for 4,000 hours of accelerated UV, 200 hours of salt spray and 50 freeze-thaw cycles before it earns the NEXA name.',
  facts: [
    { k: '4,000 hrs', v: 'Accelerated UV testing' },
    { k: '200 hrs', v: 'Salt spray resistance' },
    { k: '12 years', v: 'Weather warranty' },
  ],
  marquee: ['UV STABLE', 'LOW VOC', 'ANTI-FUNGAL', 'SCRUB RESISTANT', '12 YEAR WARRANTY'],
}

/* ---------------------------------------------------------- 04 DELIVERY */
export const delivery = {
  kicker: '04 — DELIVERY',
  title: ['MIXED IN OUR', 'PLANT. ON SITE', 'IN 48 HOURS.'],
  body:
    'Tinted at the plant, sealed, and dispatched in NEXA livery to 180 cities. No third-party mixing, no colour drift.',
  // Sample numbers — replace with your own audited figures.
  stats: [
    { value: 1240, suffix: '+', label: 'Shades in the system' },
    { value: 180, suffix: '', label: 'Cities served' },
    { value: 24000, suffix: '+', label: 'Projects completed' },
    { value: 96, suffix: '%', label: 'Repeat customers' },
  ],
}

/* ---------------------------------------------------------- 05 PRODUCTS */
export const products = [
  {
    id: 'interior',
    index: '01',
    title: 'INTERIOR',
    sub: 'NEXA Interior Silk',
    body:
      'A washable low-sheen emulsion with a 6-year interior warranty. Spray or roller, dries in 30 minutes, no odour after an hour.',
    specs: ['Washable', 'Low VOC', '6 yr warranty'],
    accent: '#FF5A1F',
    image: productInterior,
  },
  {
    id: 'exterior',
    index: '02',
    title: 'EXTERIOR',
    sub: 'NEXA Ultima',
    body:
      'Silicone-modified acrylic that stays colour-fast through monsoon and summer. Self-cleaning surface, dirt sheets off in rain.',
    specs: ['UV stable', 'Self cleaning', '12 yr warranty'],
    accent: '#C8D6E5',
    image: productExterior,
  },
  {
    id: 'waterproofing',
    index: '03',
    title: 'WATERPROOFING',
    sub: 'NEXA Shield',
    body:
      'Elastomeric coating that bridges hairline cracks up to 2 mm and keeps the wall breathing. For terraces, parapets and wet areas.',
    specs: ['Crack bridging', 'Breathable', '10 yr warranty'],
    accent: '#2F6D5A',
    image: productWaterproof,
  },
  {
    id: 'wood',
    index: '04',
    title: 'WOOD FINISH',
    sub: 'NEXA Timber Coat',
    body:
      'A penetrating PU system that moves with the grain instead of sitting on it. Deep matte, satin or gloss, with UV blockers built in.',
    specs: ['PU system', 'UV blockers', '3 sheen levels'],
    accent: '#8A5A34',
    image: productWood,
  },
]

/* -------------------------------------------------------- 06 VISUALIZER */
export const shades = [
  { name: 'Chalk White', hex: '#F2EFE9' },
  { name: 'Monsoon Slate', hex: '#33403F' },
  { name: 'Ember', hex: '#FF5A1F' },
  { name: 'Deccan Sand', hex: '#D9C4A3' },
  { name: 'Indigo Ink', hex: '#24314A' },
  { name: 'Sage Plaster', hex: '#9EAC8F' },
  { name: 'Charcoal', hex: '#232323' },
  { name: 'Jaipur Rose', hex: '#C98B93' },
  { name: 'Mint Lime', hex: '#CFE0C3' },
  { name: 'Cobalt', hex: '#2F5DA8' },
  { name: 'Warm Ochre', hex: '#C98A2E' },
  { name: 'Terracotta', hex: '#B4552D' },
]

/* ------------------------------------------------------------ 07 CONTACT */
export const contact = {
  kicker: '07 — GET A QUOTE',
  title: ['TELL US WHAT', "YOU'RE COATING."],
  lede: 'Send the room count and we will come back with a shade card, a site visit and a fixed quote within two working days.',
  // Sample contact details — replace before going live.
  details: [
    { label: 'Phone', value: '+91 90000 00000' },
    { label: 'Email', value: 'hello@nexapaint.example' },
    { label: 'Plant', value: 'Plot 14, MIDC Industrial Area, Pune 411019' },
    { label: 'Hours', value: 'Mon–Sat, 9:00 – 18:30 IST' },
  ],
}

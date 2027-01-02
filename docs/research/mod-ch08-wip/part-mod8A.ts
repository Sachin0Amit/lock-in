import type { Lesson, Block } from '../../../src/data/library/types'

/**
 * SEAT A — lesson 8.1 "The Duality Ledger" (id mod-the-duality-ledger,
 * export lessonMod8A). EXAM-GAP LANE RUN 68 whole-chapter swarm, modern-physics
 * ch.8 'The Modern Synthesis', THE BOOK CLOSE. Part file for the orchestrator
 * to assemble into ch-08.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch08-wip/GROUND.md
 * (the census of pin_check_mod8.py, 152/152 GREEN pre-prose) and recomputed by
 * docs/research/mod-ch08-wip/v-mod8A.ts (44/44 GREEN) — the engine wins over
 * prose. The SEAT A register: hc = 1239.841984 eV·nm with the price ladder
 * 500 nm → 2.479684 eV, 400 nm → 3.099605, 700 nm → 1.771203, 250 nm →
 * 4.959368; photon momentum p = h/λ = 1.32521403e-27 kg·m/s at 500 nm; the
 * Duane-Hunt floor λ_min(50 kV) = 24.796840 pm; the Compton witness
 * λ_C = 2.426310238683092e-12 m; the electron ladder λ(Å) = 12.264260/√V with
 * 1 V → 12.264260, 10 V → 3.878299, 54 V → 1.668954, 100 V → 1.226426,
 * 150 V → 1.001373, 1000 V → 0.387830, λ = 1 Å at 150.412 V; the DG re-read:
 * d = 0.91 Å rows, 2d = 1.82 Å ceiling, onset 45.408 V, 44 V → 1.848907 (no
 * first order), 48 V → 1.770193 (first order back), 54 V → 1.668954 against
 * the Bragg read 1.649480 Å (about 1.2 percent gap) at the 50-degree detector;
 * proton 1 V → 0.286211 Å (√(m_p/m_e) = 42.850352), 100 V → 2.862114 pm;
 * thermal (E = kT at 300 K = 4.141947e-21 J): proton 1.780081 Å, neutron
 * 1.778856 Å. SYNTHESIS HONESTY: every duality claim names its experiment;
 * the numbers are re-pricings of the ALREADY-SHIPPED ch.2/ch.5 registers.
 *
 * Quiz key PINNED [2,1,3,3,4] (seat A, free vs the live census). Prerequisites:
 * mod-photons-have-momentum (ch.2), mod-thought-experiments (ch.5). Sources:
 * codata-2018, jee-main-2026-syllabus, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR OWN
 * engine-checked arithmetic on OUR OWN values; the CODATA-2018 constants and
 * the standard registers are cited and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m8Apal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, bars
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, angle marks
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // the over-the-ceiling wave, warnings
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, dashed helpers
  white: '#ffffff',
  paper: '#fffdf5',
}
const m8Afont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m8Ar = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m8A SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no caret ^, no hyphen-minus inside text content; superscripts are   */
/* Unicode, multiplication is ×, arrows are →)                         */
/* ------------------------------------------------------------------ */
const m8Asvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m8Atxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m8Apal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m8Apal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m8Ar(x)}" y="${m8Ar(y)}" font-family="${m8Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m8Aline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m8Apal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m8Ar(x1)}" y1="${m8Ar(y1)}" x2="${m8Ar(x2)}" y2="${m8Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m8Adot = (x: number, y: number, color = m8Apal.ink, r = 3.5): string =>
  `<circle cx="${m8Ar(x)}" cy="${m8Ar(y)}" r="${r}" fill="${color}"/>`

const m8Aopen = (x: number, y: number, color = m8Apal.ink, r = 3.5): string =>
  `<circle cx="${m8Ar(x)}" cy="${m8Ar(y)}" r="${r}" fill="${m8Apal.white}" stroke="${color}" stroke-width="1.8"/>`

const m8Arect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m8Ar(x)}" y="${m8Ar(y)}" width="${m8Ar(w)}" height="${m8Ar(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m8Aarrow = (x1: number, y1: number, x2: number, y2: number, color = m8Apal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return m8Aline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m8Ar(x2)},${m8Ar(y2)} ${m8Ar(bx + px * 4.2)},${m8Ar(by + py * 4.2)} ${m8Ar(bx - px * 4.2)},${m8Ar(by - px * 4.2)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m8A figure builders (body figures F1..F4)                           */
/* ------------------------------------------------------------------ */

/* F1 — the double experiment: one beam, two machines, two faces */
const m8AFig1 = (): string => {
  return m8Asvg(700, 400, 'One light beam split into two machines: the photoelectric door shows the particle face, the two slit bench shows the wave face, and both readings are honest', [
    m8Atxt(350, 26, 'One beam, two machines, two honest faces', 15, m8Apal.greenInk, 'middle', '700'),
    m8Arect(25, 44, 315, 300, m8Apal.paper, m8Apal.sep, 1.6, 8),
    m8Atxt(182, 68, 'the particle face', 13.5, m8Apal.ink, 'middle', '700'),
    m8Atxt(182, 86, 'light arrives in packets', 11.5, m8Apal.greenInk, 'middle', '600'),
    m8Arect(150, 120, 16, 110, m8Apal.panel2, m8Apal.greenInk, 2),
    m8Aarrow(48, 175, 144, 175, m8Apal.orange, 2.4),
    m8Atxt(90, 148, 'the light beam', 11, m8Apal.ink, 'middle', '600'),
    m8Atxt(95, 197, 'λ = 500 nm', 11.5, m8Apal.amber, 'middle', '700'),
    m8Aarrow(172, 150, 214, 132, m8Apal.teal, 2),
    m8Aarrow(172, 175, 220, 175, m8Apal.teal, 2),
    m8Aarrow(172, 200, 214, 218, m8Apal.teal, 2),
    m8Adot(218, 130, m8Apal.teal, 3.2),
    m8Adot(224, 175, m8Apal.teal, 3.2),
    m8Adot(218, 220, m8Apal.teal, 3.2),
    m8Atxt(262, 195, 'electrons pop out', 11, m8Apal.tealInk, 'middle', '600'),
    m8Arect(250, 236, 74, 48, m8Apal.panel, m8Apal.sep, 1.8, 5),
    m8Atxt(287, 256, 'the counter', 11, m8Apal.ink, 'middle', '600'),
    m8Atxt(287, 272, 'step jumps', 11, m8Apal.ink, 'middle', '600'),
    m8Atxt(182, 312, '500 nm pays 2.479684 eV', 12.5, m8Apal.orange, 'middle', '700'),
    m8Atxt(182, 332, 'the energy arrives in lumps', 11, m8Apal.tealInk, 'middle', '600'),
    m8Arect(360, 44, 315, 300, m8Apal.paper, m8Apal.sep, 1.6, 8),
    m8Atxt(517, 68, 'the wave face', 13.5, m8Apal.ink, 'middle', '700'),
    m8Atxt(517, 86, 'the same beam lands in stripes', 11.5, m8Apal.greenInk, 'middle', '600'),
    m8Adot(396, 200, m8Apal.orange, 4.2),
    m8Atxt(396, 184, 'source', 11, m8Apal.ink, 'middle', '600'),
    m8Arect(460, 115, 10, 62, m8Apal.panel, m8Apal.greenInk, 1.8),
    m8Arect(460, 243, 10, 62, m8Apal.panel, m8Apal.greenInk, 1.8),
    m8Aarrow(402, 200, 456, 192, m8Apal.amber, 2),
    m8Aarrow(402, 200, 456, 224, m8Apal.amber, 2),
    m8Aline(476, 192, 614, 136, m8Apal.teal, 1.4),
    m8Aline(476, 192, 614, 168, m8Apal.teal, 1.4),
    m8Aline(476, 192, 614, 202, m8Apal.teal, 1.4),
    m8Aline(476, 224, 614, 202, m8Apal.teal, 1.4),
    m8Aline(476, 224, 614, 238, m8Apal.teal, 1.4),
    m8Aline(476, 224, 614, 268, m8Apal.teal, 1.4),
    m8Arect(620, 110, 10, 190, m8Apal.panel, m8Apal.greenInk, 1.8),
    m8Arect(633, 128, 9, 14, m8Apal.amber, m8Apal.amber, 1),
    m8Arect(633, 178, 9, 14, m8Apal.amber, m8Apal.amber, 1),
    m8Arect(633, 228, 9, 14, m8Apal.amber, m8Apal.amber, 1),
    m8Arect(633, 272, 9, 14, m8Apal.amber, m8Apal.amber, 1),
    m8Atxt(540, 330, 'stripes, not a smear: waves add and cancel', 11, m8Apal.tealInk, 'middle', '600'),
    m8Atxt(350, 376, 'the ledger rule: every face we claim names the bench that showed it', 11.5, m8Apal.greenInk, 'middle', '700'),
  ])
}

/* F2 — the electron ladder, drawn on log rows */
const m8AFig2 = (): string => {
  const bar = (y: number, lam: number, fill: string, stroke: string): string =>
    m8Arect(150, y, Math.log10(lam / 0.1) * 120, 30, fill, stroke, 2, 5)
  return m8Asvg(700, 340, 'The electron ladder drawn on log rows: at 1 volt the wave is 12.264260 angstrom, at 10 volts 3.878299, at 100 volts 1.226426, at 1000 volts 0.387830', [
    m8Atxt(350, 26, 'The electron ladder: λ = 12.264260/√V Å', 15, m8Apal.greenInk, 'middle', '700'),
    m8Aline(148, 60, 148, 290, m8Apal.ink, 1.4),
    bar(66, 12.264260, m8Apal.panel2, m8Apal.orange),
    m8Atxt(420, 86, '1 V: 12.264260 Å', 12, m8Apal.orange, 'start', '700'),
    bar(128, 3.878299, m8Apal.panel, m8Apal.green),
    m8Atxt(352, 148, '10 V: 3.878299 Å', 12, m8Apal.greenInk, 'start', '700'),
    bar(190, 1.226426, m8Apal.panel, m8Apal.teal),
    m8Atxt(292, 210, '100 V: 1.226426 Å', 12, m8Apal.tealInk, 'start', '700'),
    bar(252, 0.387830, m8Apal.panel2, m8Apal.amber),
    m8Atxt(232, 272, '1000 V: 0.387830 Å', 12, m8Apal.amber, 'start', '700'),
    m8Atxt(148, 48, 'λ (Å)', 11, m8Apal.ink, 'middle', '600'),
    m8Atxt(350, 322, 'the rows follow the log of λ; each 10× step in voltage cuts the wave by √10 (about 3.16)', 11.5, m8Apal.tealInk, 'middle', '600'),
  ])
}

/* F3 — the Davisson Germer geometry, re-read from ch.5 */
const m8AFig3 = (): string => {
  return m8Asvg(700, 380, 'The Davisson Germer geometry: the beam strikes the nickel rows at the glancing angle 65 degrees, the detector reads 50 degrees, and the Bragg read gives 1.649480 angstrom', [
    m8Atxt(350, 26, 'The Davisson Germer geometry, read again from ch.5', 15, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(350, 46, '2d = 1.82 Å is the ceiling: 44 V gives 1.848907 Å (no peak), 48 V gives 1.770193 Å (peak back)', 11.5, m8Apal.ink, 'middle', '600'),
    m8Aline(200, 300, 420, 260, m8Apal.greenInk, 2.2),
    m8Aline(196, 318, 416, 278, m8Apal.greenInk, 2.2),
    m8Aarrow(120, 120, 306, 276, m8Apal.ink, 2.4),
    m8Atxt(100, 105, 'the 54 V beam', 12, m8Apal.ink, 'middle', '700'),
    m8Adot(310, 280, m8Apal.orange, 4.2),
    m8Atxt(225, 160, 'φ = 65°', 12.5, m8Apal.amber, 'middle', '700'),
    m8Aarrow(314, 276, 514, 132, m8Apal.teal, 2.4),
    m8Atxt(385, 168, 'out to the detector', 11, m8Apal.tealInk, 'middle', '600'),
    m8Arect(520, 96, 88, 46, m8Apal.panel, m8Apal.sep, 1.8, 5),
    m8Atxt(564, 114, 'detector', 11.5, m8Apal.ink, 'middle', '600'),
    m8Atxt(564, 130, 'the 50° mark', 11.5, m8Apal.orange, 'middle', '700'),
    m8Atxt(230, 342, 'rows: d = 0.91 Å', 11.5, m8Apal.amber, 'middle', '700'),
    m8Atxt(490, 342, 'the deeper row adds 2d sinφ', 11.5, m8Apal.amber, 'middle', '700'),
    m8Atxt(350, 368, 'the Bragg read: λ = 2 × 0.91 × sin65° = 1.649480 Å ≈ 1.65 Å', 12, m8Apal.greenInk, 'middle', '700'),
  ])
}

/* F4 — the four-entry ledger as a 2×2 map */
const m8AFig4 = (): string => {
  return m8Asvg(700, 400, 'The duality ledger as a two by two map: light and matter each hold a particle face and a wave face, one experiment and one number per quadrant', [
    m8Atxt(350, 26, 'The duality ledger: four entries, one world', 15, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(280, 60, 'the particle face', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(520, 60, 'the wave face', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(85, 146, 'light', 13, m8Apal.ink, 'middle', '700'),
    m8Atxt(85, 296, 'matter', 13, m8Apal.ink, 'middle', '700'),
    m8Arect(120, 72, 260, 140, m8Apal.panel, m8Apal.greenInk, 1.8, 6),
    m8Atxt(250, 98, 'the photoelectric door', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(250, 120, 'E = hc/λ', 12, m8Apal.mid, 'middle', '700'),
    m8Atxt(250, 142, '500 nm → 2.479684 eV', 12, m8Apal.orange, 'middle', '700'),
    m8Atxt(250, 196, 'named in ch.2', 11, m8Apal.tealInk, 'middle', '600'),
    m8Arect(390, 72, 260, 140, m8Apal.panel2, m8Apal.greenInk, 1.8, 6),
    m8Atxt(520, 98, 'the two slit bench', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(520, 120, 'slits a few hundred nm wide', 11.5, m8Apal.ink, 'middle', '600'),
    m8Atxt(520, 142, 'the beam lands in stripes', 11.5, m8Apal.ink, 'middle', '600'),
    m8Atxt(520, 196, 'named in ch.5', 11, m8Apal.tealInk, 'middle', '600'),
    m8Arect(120, 222, 260, 140, m8Apal.panel2, m8Apal.greenInk, 1.8, 6),
    m8Atxt(250, 248, 'the cathode track', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(250, 270, 'mₑ = 9.1093837015 × 10⁻³¹ kg', 11.5, m8Apal.orange, 'middle', '700'),
    m8Atxt(250, 292, 'a straight, charged line', 11.5, m8Apal.ink, 'middle', '600'),
    m8Atxt(250, 346, 'priced from ch.2 onward', 11, m8Apal.tealInk, 'middle', '600'),
    m8Arect(390, 222, 260, 140, m8Apal.panel, m8Apal.greenInk, 1.8, 6),
    m8Atxt(520, 248, 'Davisson Germer, 1927', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(520, 270, '48 V → λ = 1.770193 Å', 12, m8Apal.orange, 'middle', '700'),
    m8Atxt(520, 292, '2d = 1.82 Å: the ceiling', 11.5, m8Apal.ink, 'middle', '600'),
    m8Atxt(520, 346, 'named in ch.5', 11, m8Apal.tealInk, 'middle', '600'),
    m8Atxt(350, 388, 'each quadrant prices one face; no bench has ever priced two faces at once', 11.5, m8Apal.greenInk, 'middle', '700'),
  ])
}

/* ------------------------------------------------------------------ */
/* m8A body section 1 — the ledger opens                               */
/* ------------------------------------------------------------------ */
const m8Ab1: Block[] = [
  { kind: 'heading', text: 'One world, two faces: the ledger opens' },
  { kind: 'para', text: 'Chapter 7 closed the devices door, and the whole walk is nearly done. Hot boxes, light packets, atom lines, X rays, matter waves, the nucleus, the chip — seven chapters of receipts. Now the book steps back for one last look at the map. This lesson opens the ledger that every chapter has been writing without saying so. It is called **the duality ledger**, and you already know every line in it.' },
  { kind: 'para', text: 'Try a tiny game before any physics. Imagine a coin and two machines. Drop the coin in machine one: it reads heads. Drop the very same coin in machine two: it reads tails. Both machines work perfectly. Both readings are honest. The coin is not lying to anyone. Each machine simply asks the coin a different question. Light and matter behave exactly like that coin, and the whole strangeness of modern physics fits inside that game.' },
  { kind: 'callout', tone: 'definition', title: 'Wave-particle duality', text: 'A quantum entity — light or matter — is said to show wave-particle duality when different experiments reveal it either as a localized particle or as an extended wave, each experiment measuring one face completely, and no experiment measuring both faces at once; the two accounts never quarrel because each is earned by its own bench. In five-year-old words: one coin, two machines. Ask the packet question and you get a pellet. Ask the spread question and you get ripples. Both answers are true, and the coin never promised to be only one thing.' },
  { kind: 'figure', caption: 'One beam, two machines: split the same 500 nm light and the photoelectric door prices it in packets (2.479684 eV each) while the two slit bench lands it in stripes. The beam does not choose a side. The question does.', svg: m8AFig1() },
  { kind: 'para', text: 'Read the panel slowly, because it is the whole lesson in one card. Left machine: light lands on a metal plate and electrons pop out. The counter jumps in steps, not in a smooth slide. That stepped jump is the particle face talking. Right machine: the same kind of beam squeezes through two slits and lands in stripes — bright, dark, bright, dark. Stripes mean adding and cancelling, and that is the wave face talking. One beam. Two honest readings. No argument between them.' },
  { kind: 'para', text: 'Here is the plan, gently. We price light\'s particle face and show light\'s wave face. We price matter\'s two faces the same way, including the ladder your exam papers run on. Then we lay all four entries in one table — the ledger\'s spine — and walk the two registers where the faces touch: Compton\'s ruler and the X-ray floor. Every number below already lives in chapters 2 and 5. This lesson is the reading, not new physics.' },
  { kind: 'para', text: 'Why call it a ledger at all? Because a ledger is where honest records live. A shop ledger never guesses and never argues. Every line names its receipt. Our ledger keeps the same discipline: every entry carries its experiment\'s name and its measured number, and a claim that cannot name its bench does not get a line. Show the receipt. That habit is the whole craft of this closing chapter, and it is the habit the exercises will drill.' },
]

/* ------------------------------------------------------------------ */
/* m8A body section 2 — light's two faces                              */
/* ------------------------------------------------------------------ */
const m8Ab2: Block[] = [
  { kind: 'heading', text: 'Light\'s two faces: the double experiment' },
  { kind: 'para', text: 'Start with light, the older half of the story. Ask it the packet question and it answers in prices. Shine 500 nm light on a metal and electrons come out, one packet\'s worth of kick each — that is the photoelectric door of chapter 2, and the whole price list hangs on one constant: $hc = 1239.841984$ eV·nm. Divide the constant by the wavelength and the price appears. No lab work needed here; the register is already shipped.' },
  { kind: 'para', text: 'Run the ladder once, slowly, so your hands learn it. At 500 nm a packet pays 2.479684 eV. At 400 nm it pays 3.099605 eV: bluer light, dearer packets. At 700 nm it pays only 1.771203 eV: redder light, cheaper packets. At 250 nm, deep in the ultraviolet, the price climbs to 4.959368 eV. Same shop, one price rule, four rungs — and every rung is a re-pricing of chapter 2\'s register, recomputed by this book\'s engine.' },
  { kind: 'callout', tone: 'insight', title: 'One constant runs both faces', text: 'The same h that sets the packet price E = hc/λ also sets the packet\'s shove, p = h/λ. At 500 nm the shove reads 1.32521403e-27 kg·m/s — a number so small that a trillion trillion packets would still carry less momentum than a thrown ball. Yet it is real, and chapter 2\'s Compton billiard caught it in the act: bounce a packet off an electron and the wavelength lengthens by exactly the amount the shove demands. Price and shove, one constant, two faces of one entry.' },
  { kind: 'example', title: 'Price one beam two ways at 500 nm', steps: [
    'Sol. One beam, two bills: the energy bill and the shove bill.',
    'Take the price list: hc = 1239.841984 eV·nm.',
    'Now, the energy bill: E = 1239.841984/500 = 2.479684 eV.',
    'Now, the shove bill: p = h/λ = 6.62607015e-34/5.0e-7 = 1.32521403e-27 kg·m/s.',
    'Hence the 500 nm packet carries 2.479684 eV and 1.32521403e-27 kg·m/s — two faces, one receipt, both from the same h.',
  ], answer: 'E = 2.479684 eV and p = 1.32521403e-27 kg·m/s at 500 nm — one receipt, both bills' },
  { kind: 'table', caption: 'Light answers different questions with different faces. Each row is one question, one bench, one honest reading — no row argues with another.', head: ['the question', 'the face', 'the bench', 'the number it prices'], rows: [
    ['how much kick per packet?', 'particle', 'the photoelectric door (ch.2)', '2.479684 eV at 500 nm'],
    ['how hard does one packet shove?', 'particle', 'Compton scattering (ch.2)', 'p = 1.32521403e-27 kg·m/s at 500 nm'],
    ['where does the beam land?', 'wave', 'the two slit bench (ch.5)', 'stripes: slits a few hundred nm wide'],
  ] },
  { kind: 'para', text: 'Now ask light the spread question. Send the same beam through two slits a few hundred nanometres wide — a machinist can cut those. On the far screen the light lands in stripes: bright, dark, bright, dark. No packet bookkeeping draws that pattern. Ripples draw it. Overlapping crests add where they meet in step and cancel where they meet out of step. The stripes are the wave face saying, in its own handwriting: I spread, I add, I cancel.' },
  { kind: 'para', text: 'So the double experiment is the whole exam story of light in one afternoon. Split one beam into two machines. The photoelectric door prices the packets; the two slit bench draws the ripples. Neither reading edits the other, and neither is a trick of the instrument. The ledger simply keeps both lines, each with its bench named — and when a paper asks which face a setup shows, you will read the setup, not the philosophy.' },
]

/* ------------------------------------------------------------------ */
/* m8A body section 3 — matter's two faces                             */
/* ------------------------------------------------------------------ */
const m8Ab3: Block[] = [
  { kind: 'heading', text: 'Matter\'s two faces: tracks, then fringes' },
  { kind: 'para', text: 'Matter plays the same coin game, and you have already seen one of its faces. Ask an electron the packet question. It answers like a marble: a small charged ball that sails in a straight line and bends in a magnetic field. In old tubes that bent, glowing trail was named the **cathode ray**, and it is the electron\'s particle face. Its mass card reads mₑ = 9.1093837015 × 10⁻³¹ kg, and every device chapter since has spent that card freely. Tracks and mass: matter\'s particle face, priced and banked.' },
  { kind: 'para', text: 'Now ask the electron the spread question. The answer waited until 1927, and the wait had a plain reason: the wave is tiny. The ladder rule says λ(Å) = 12.264260/√V. At 100 volts the wave is 1.226426 Å. At 1000 volts it is 0.387830 Å. Those are angstrom scales — the size of atom spacings, ten thousand times narrower than the few hundred nanometre slits that light needed. No machinist cuts them. That is why no bench before 1927 saw an electron fringe, and why nature had to lend one.' },
  { kind: 'figure', caption: 'The electron ladder, drawn on log rows: each 10× step up in voltage cuts the wave by √10. At Davisson-Germer voltages the wave sits near 1.7 Å — exactly the size of atom-row spacings, which is why a crystal could serve as the slits.', svg: m8AFig2() },
  { kind: 'para', text: 'Read the ladder ends, because exams love both of them. At 1 volt the electron\'s wave stretches to 12.264260 Å — wider than most atom spacings, too floppy to resolve a lattice. Climb to 150.412 volts and the wave hits exactly 1 Å. Push to 1000 volts and it shrinks to 0.387830 Å. The dial turns wavelength with voltage, and the constant 12.264260 is not a magic number: it is h, mₑ and e folded together once, as the derivation below shows from the CODATA register.' },
  { kind: 'derivation', title: 'The ladder constant: 12.264260 from the CODATA register', statement: 'Claim: an electron pulled through V volts carries kinetic energy eV, so its de Broglie wave is λ = h/√(2 mₑ eV); fold the constants once and the shipped ladder appears.', steps: [
    { label: 'The energy the pull buys', formula: '\\text{KE} = eV', explanation: 'One electron crossing a potential difference V gains kinetic energy eV — charge times pull. That is the whole first step, straight from the definition of voltage.' },
    { label: 'Momentum from energy', formula: 'p = \\sqrt{2 m_e\\,\\text{KE}} = \\sqrt{2 m_e e V}', explanation: 'Classic mechanics: KE = p²/2m, so p = √(2 m KE). Wave or not, the electron carries this momentum into the crystal.' },
    { label: 'De Broglie closes it', formula: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2 m_e e V}}', explanation: 'Chapter 5\'s law, λ = h/p. The voltage sits inside the square root, so the wave shrinks as √V grows — the ladder shape is already visible.' },
    { label: 'Fold the constants once', formula: '\\frac{h}{\\sqrt{2 m_e e}} = 1.2264259661581493 \\times 10^{-9}\\ \\text{m} \\cdot \\sqrt{\\text{V}} = 12.264260\\ \\text{Å} \\cdot \\sqrt{\\text{V}}', explanation: 'Feed the CODATA register — h = 6.62607015e-34 J·s, mₑ = 9.1093837015e-31 kg, e = 1.602176634e-19 C — and the family constant falls out. Convert metres to angstroms and the shipped card is in your hand.' },
  ], result: '$\\lambda(\\text{Å}) = \\dfrac{12.264260}{\\sqrt{V}}$ (V in volts) — the shipped ch.5 ladder, standing on three CODATA constants' },
  { kind: 'figure', caption: 'The Davisson-Germer geometry, re-read from ch.5: the beam strikes nickel rows spaced d = 0.91 Å at the glancing angle φ = 65°, the detector rides its arc, and the peak sits at the 50° register. The Bragg read gives 1.649480 Å; the desk prediction at 54 V is 1.668954 Å — desk and bench agree to about 1.2 percent.', svg: m8AFig3() },
  { kind: 'para', text: 'Now price matter\'s wave face properly. Davisson and Germer fired 54 volt electrons at nickel, and the detector read a sharp peak at the 50-degree register. The Bragg arithmetic on the rows said λ = 2 × 0.91 × sin65° = 1.649480 Å. The de Broglie desk said 12.264260/√54 = 1.668954 Å. Two roads, one number, about 1.2 percent apart, built from nothing shared — geometry on one side, constants on the other. The electron had shown its fringes.' },
  { kind: 'para', text: 'The ceiling makes the whole voltage scan a game you can replay. The first Bragg order exists only while λ stays under 2d = 1.82 Å. At 44 volts the wave runs 1.848907 Å: past the ceiling, no first order, a flat curve. The crossover sits at 45.408 volts, where the wave and the ceiling cross. At 48 volts the wave is 1.770193 Å: back under the ceiling, and the peak walks in. Chapter 5 scanned that dial honestly; the ledger here just carries its lines.' },
  { kind: 'para', text: 'And the wave face is not an electron privilege. Warm anything to 300 K and its particles wander with about kT = 4.141947e-21 J of energy — 0.025852 eV, the register chapter 7 priced twice. A thermal neutron carrying that budget rides a wave of 1.778856 Å, nearly the DG wave. Atom rows are exactly the right grating, which is why reactor labs diffract neutrons off crystals to this day. Its heavier cousin, the thermal proton, rides 1.780081 Å — the same story with a different mass card.' },
  { kind: 'callout', tone: 'historical', title: 'The bottle that broke the right way', text: 'At Bell Labs in 1925 a liquid-air bottle burst and heated the nickel target; its slow cooling let the atoms settle into one neat single crystal. Before the accident the electrons bounced dull in every direction. After it, a sharp 50-degree peak. Davisson and Germer did not order a wave demonstration — the crystal handed them one, and the 1927 paper closed the particle-wave bet for electrons. The lesson keeps: sometimes the bench is luckier than the plan, but only a prepared ledger knows what it is looking at.' },
]

/* ------------------------------------------------------------------ */
/* m8A body section 4 — the ledger's four entries                      */
/* ------------------------------------------------------------------ */
const m8Ab4: Block[] = [
  { kind: 'heading', text: 'The ledger\'s four entries' },
  { kind: 'para', text: 'Everything the book has priced now fits one card. Two rows: light, matter — the only players this book has met. Two columns: the particle face, the wave face — the only questions you can ask. Four quadrants, four entries. No entry is a metaphor. Each names its bench and its number, and every bench shipped in chapters 2 and 5.' },
  { kind: 'para', text: 'Read the map by its axes before you read the numbers. The columns split the question: packet questions price lumps, spread questions price stripes. The rows split the player: light on top, matter below. Where a row meets a column, a bench lives. Four benches, four numbers, one world — and the map is small enough to carry in your head into any exam hall.' },
  { kind: 'figure', caption: 'The ledger as a map: the photoelectric door prices light\'s particle face at 2.479684 eV per 500 nm packet; the two slit bench shows light\'s wave face; the cathode track carries matter\'s particle face (mₑ = 9.1093837015 × 10⁻³¹ kg); Davisson-Germer prices matter\'s wave face at 1.770193 Å for 48 volt electrons.', svg: m8AFig4() },
  { kind: 'table', caption: 'The chapter\'s spine: four faces, five bench-named entries (the shove is the particle face\'s second receipt) — re-pricings of shipped registers, never new physics.', head: ['entry', 'the bench that ships it', 'the number it prices', 'home chapter'], rows: [
    ['light, particle face', 'the photoelectric door', '2.479684 eV per packet at 500 nm', 'ch.2'],
    ['light, particle face (the shove)', 'Compton scattering', 'p = 1.32521403e-27 kg·m/s at 500 nm', 'ch.2'],
    ['light, wave face', 'the two slit bench', 'stripes from slits a few hundred nm wide', 'ch.5'],
    ['matter, particle face', 'the cathode track', 'mₑ = 9.1093837015 × 10⁻³¹ kg', 'ch.2'],
    ['matter, wave face', 'Davisson-Germer', '1.770193 Å at 48 V (ceiling 2d = 1.82 Å)', 'ch.5'],
  ] },
  { kind: 'list', marker: 'roman', items: [
    'every entry names its experiment: no bench, no line;',
    'every number is a re-pricing of a ch.2 or ch.5 register, recomputed by the engine before prose;',
    'the two faces of one entry never appear in one experiment — 8.2 prices that trade with a real bound;',
    'the ledger closes the book: every deep door in 8.3 is a wider copy of one of these four lines.',
  ] },
  { kind: 'para', text: 'Notice what the card does to the whole book. Nothing on it is new. The packet price is chapter 2\'s register; the shove is Compton\'s; the stripes are the wave sentence chapter 5 re-read; the track and the DG wave are chapter 5\'s own numbers. What is new is only the arrangement: four lines, one card, no quarrel between them. That arrangement is this chapter\'s whole gift, and 8.3 will spend it door by door.' },
]

/* ------------------------------------------------------------------ */
/* m8A body section 5 — the Compton witness and the X-ray door         */
/* ------------------------------------------------------------------ */
const m8Ab5: Block[] = [
  { kind: 'heading', text: 'The Compton witness and the X-ray door' },
  { kind: 'para', text: 'Two registers deserve their own stop, because they price the particle face of light with a ruler made of wave language. That ruler is the **Compton wavelength**, λ_C = h/(mₑc) = 2.426310238683092e-12 m. Name it and gloss it in one line: it is the wavelength a photon has when its shove equals the electron\'s own momentum scale — the packet\'s push written in wave letters. Every photon carries a wave length built from its momentum; λ_C is the special value where photon and electron speak the same size.' },
  { kind: 'para', text: 'Chapter 2\'s Compton billiard used the ruler as a natural step. Bounce an X-ray packet off an electron and the wavelength lengthens by λ_C times an angle factor — one full λ_C at a 90-degree bounce, the register chapter 2 shipped as 2.4263102389 pm. That shift is the packet\'s shove caught moving something real. The wave face supplies the measure; the particle face supplies the knock. One register, both faces named, and neither could tell the story alone.' },
  { kind: 'equation', latex: 'E = \\frac{hc}{\\lambda}, \\qquad p = \\frac{h}{\\lambda}, \\qquad \\lambda = \\frac{h}{p} \\tag{8.1}', note: 'The packet\'s two bills and the bridge between faces: the same h prices light\'s packets, carries light\'s shove, and draws matter\'s waves. Every number in this lesson hangs on it.' },
  { kind: 'example', title: 'Two doors, one register: 50 kV against 48 V', steps: [
    'Sol. Put the X-ray door and the DG door side by side and look for the shared engine.',
    'Take the X-ray door: at 50 kV the Duane-Hunt floor is λ_min = 1239.841984/50000 nm = 0.02479684 nm = 24.796840 pm.',
    'Now, the DG door: at 48 V the electron wave is 12.264260/√48 = 1.770193 Å, and the first order fits because 1.770193 ≤ 2d = 1.82.',
    'Now, the shared engine: both doors run on the same h — the packet price hc/λ on one side, the ladder h/√(2 mₑ eV) on the other.',
    'Hence 24.796840 pm and 1.770193 Å are two readings of one constant: the ledger keeps both lines and names each bench.',
  ], answer: 'λ_min(50 kV) = 24.796840 pm and λ(48 V) = 1.770193 Å — one h, two doors' },
  { kind: 'para', text: 'The X-ray door itself is a particle-face win measured by wave arithmetic. Tube electrons smash into the target with kinetic energy eV; the hardest packet they can buy takes the whole budget, so its wavelength has a floor, λ_min = hc/(eV). At 50 kV that floor is 24.796840 pm — chapter 4\'s register, re-priced here from the same price list. Below the floor no packet appears at all: the tube cannot pay it. The floor is the ledger\'s honesty line for the hardest bargain in the tube.' },
  { kind: 'para', text: 'Now stand back and look at the three wave scales this lesson has priced: light at 500 nm, X rays at 24.796840 pm, electrons at 1.770193 Å. The numbers walk across thousands of times in size, and the grammar never moves: ask a packet question, get a particle reading; ask a spread question, get a wave reading. Same two faces, same one h, at every scale the book has visited. That scale-free repetition is the quiet proof that the ledger is about the world, not about any one machine.' },
]

/* ------------------------------------------------------------------ */
/* m8A body section 6 — the exam register                              */
/* ------------------------------------------------------------------ */
const m8Ab6: Block[] = [
  { kind: 'heading', text: 'The exam register: which face does the paper show?' },
  { kind: 'para', text: 'Papers do not ask "is light a wave or a particle?". They hand you one bench and ask for that bench\'s number. The whole skill is reading the setup: which face is on the table? Photoelectric wording means the packet price. Fringe wording means wave geometry. Track wording means charged-particle motion. Davisson-Germer wording means the ladder against Bragg. Read the setup first, and the number follows.' },
  { kind: 'para', text: 'The trap shape is where the ledger earns its keep. A paper may say: in the photoelectric effect light behaves as X, in interference as Y — name both. That is not a debate invitation. X is the packet face; Y is the ripple face; each is the honest reading of its own bench. Say it exactly that way, name the benches, and the mark is yours. The exercises and quiz below drill this reading until it is reflex.' },
  { kind: 'callout', tone: 'exam', title: 'The JEE and NEET register for 8.1', text: 'JEE Main prices the unit "Dual Nature of Radiation and Matter" and NEET draws from the same pool, so expect five shapes. Shape one: photon arithmetic — E = hc/λ or p = h/λ with hc = 1239.841984 eV·nm (2.479684 eV and 1.32521403e-27 kg·m/s at 500 nm). Shape two: the ladder — λ(Å) = 12.264260/√V, so 100 V gives 1.226426 Å and 1000 V gives 0.387830 Å. Shape three: DG logic — compare λ with the 2d = 1.82 Å ceiling before claiming any first order. Shape four: the Duane-Hunt floor — λ_min = hc/(eV), 24.796840 pm at 50 kV. Shape five: the trap — a question that names both faces and asks which the setup shows; answer with the bench, not with a philosophy.' },
  { kind: 'callout', tone: 'warn', title: 'The two ditches of 8.1', text: 'Ditch one: mixing faces inside one setup. If the question shows the photoelectric door, the fringe geometry is not in play — price the packets and stop. Dragging Bragg into a photoelectric calculation (or packets into a fringe spacing) reads the wrong receipt. Ditch two: quoting the ladder without its register. The constant is 12.264260 with V in volts and λ in angstroms; mixing in pm, eV or joules breaks every digit. Write the register down first — hc = 1239.841984 eV·nm, λ(Å) = 12.264260/√V, ceiling 2d = 1.82 Å — and only then compute.' },
]

/* ------------------------------------------------------------------ */
/* m8A body section 7 — the honesty beat, terms, formulas              */
/* ------------------------------------------------------------------ */
const m8Ab7: Block[] = [
  { kind: 'heading', text: 'The honesty beat: exhibits, not metaphors' },
  { kind: 'para', text: 'One last habit, and it is the deepest one this book owns. In these pages the two faces are exhibits, not decorations. An exhibit is something you can point at: the packet price at 500 nm, the stripes behind two slits, the bent cathode track, the DG peak at 50 degrees. Every duality claim above pointed at one. None needed a mood, a metaphor, or a mood board. Physics here is a census of benches, and the census is complete.' },
  { kind: 'para', text: 'That is why this lesson never says light is "really" a wave or "really" a particle. Really is the wrong question. The right question is: which bench? Ask it, name it, price it, and the two faces stop quarrelling — because they were never fighting. They are two honest readings of one world, the coin reads heads in one machine and tails in the other, and the ledger holds both lines without a single erasure. Carry that habit into 8.2, which prices the trade between the faces, and into every door beyond.' },
  { kind: 'callout', tone: 'insight', title: 'What 8.1 leaves in your hands', text: 'Four entries, each with its bench and number: the packet price (2.479684 eV at 500 nm), the fringes, the track (mₑ = 9.1093837015 × 10⁻³¹ kg), the DG wave (1.770193 Å at 48 V). Two registers that tie the faces together: λ_C = 2.426310238683092e-12 m and λ_min(50 kV) = 24.796840 pm. One discipline: no claim without its experiment. 8.2 names the grammar that keeps the faces from ever appearing together; 8.3 opens the four deep doors. The map is drawn — now you can read it.' },
  { kind: 'terms', items: [
    { term: 'wave-particle duality', def: 'One world, two faces: experiments asking the packet question get particle readings, experiments asking the spread question get wave readings, and both readings are honest.' },
    { term: 'the duality ledger', def: 'This lesson\'s four-entry card — light and matter, each with a particle face and a wave face — every entry priced by a named experiment from chapters 2 and 5.' },
    { term: 'photon momentum', def: 'The packet\'s shove, p = h/λ. At 500 nm it reads 1.32521403e-27 kg·m/s; Compton\'s wavelength shift caught it red-handed in ch.2.' },
    { term: 'matter wave', def: 'The de Broglie wave of a moving particle, λ = h/p. For an electron pulled through V volts it shrinks as 12.264260/√V Å.' },
    { term: 'the electron ladder constant', def: '12.264260 Å·√V, folded once from h, mₑ and e of the CODATA-2018 register; the ladder is this constant over √V, and λ = 1 Å lands at 150.412 V.' },
    { term: 'the Compton wavelength', def: 'λ_C = h/(mₑc) = 2.426310238683092e-12 m: the photon\'s own wavelength as its momentum\'s ruler, the natural step of Compton\'s shift (one λ_C at a 90-degree bounce).' },
    { term: 'the Duane-Hunt floor', def: 'The hardest packet an X-ray tube can pay: λ_min = hc/(eV). At 50 kV the floor is 24.796840 pm — below it, no photon at all.' },
    { term: 'thermal neutron wave', def: 'A neutron at 300 K carries E = kT = 4.141947e-21 J and rides a wave of 1.778856 Å — crystal-sized, which is why crystals diffract neutrons too.' },
  ] },
  { kind: 'formula', name: 'The photon price', latex: 'E = \\frac{hc}{\\lambda}, \\qquad hc = 1239.841984\\ \\text{eV}\\cdot\\text{nm}', note: 'One price list for every packet: 500 nm → 2.479684 eV; 400 nm → 3.099605 eV; 700 nm → 1.771203 eV; 250 nm → 4.959368 eV.' },
  { kind: 'formula', name: 'The photon shove', latex: 'p = \\frac{h}{\\lambda}', note: 'h = 6.62607015e-34 J·s. At 500 nm: p = 1.32521403e-27 kg·m/s — the Compton witness in motion.' },
  { kind: 'formula', name: 'The electron ladder', latex: '\\lambda(\\text{Å}) = \\frac{12.264260}{\\sqrt{V}}', note: 'V in volts: 1 V → 12.264260; 100 V → 1.226426; 1000 V → 0.387830; λ = 1 Å at 150.412 V. The constant folds h, mₑ, e (CODATA-2018).' },
  { kind: 'formula', name: 'The Compton ruler', latex: '\\lambda_C = \\frac{h}{m_e c} = 2.426310238683092 \\times 10^{-12}\\ \\text{m}', note: 'The photon\'s momentum written as a wave; the natural unit of Compton\'s shift — one λ_C at a 90-degree bounce (ch.2).' },
  { kind: 'formula', name: 'The Duane-Hunt floor', latex: '\\lambda_{\\min} = \\frac{hc}{eV}', note: 'The hardest packet an electron of energy eV can buy. At 50 kV: 24.796840 pm (ch.4\'s register, re-priced).' },
]

/* ------------------------------------------------------------------ */
/* m8A solution figures (exactly 3, on 3 distinct questions)           */
/* ------------------------------------------------------------------ */

/* S1 — the price list at work (rides the L2 photon-price question) */
const m8ASol1 = (): string => {
  return m8Asvg(660, 240, 'The price list does the work: hc equals 1239.841984 eV nm, so the 500 nm packet pays 2.479684 eV and carries a shove of 1.32521403e-27 kg m/s', [
    m8Atxt(330, 26, 'The price list does the work: hc = 1239.841984 eV·nm', 14.5, m8Apal.greenInk, 'middle', '700'),
    m8Aarrow(60, 90, 246, 90, m8Apal.orange, 2.4),
    m8Atxt(150, 74, 'light at 500 nm', 11.5, m8Apal.ink, 'middle', '600'),
    m8Arect(268, 66, 330, 48, m8Apal.panel, m8Apal.sep, 1.8, 5),
    m8Atxt(433, 88, 'E = 1239.841984/500', 12.5, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(433, 106, 'E = 2.479684 eV', 12.5, m8Apal.orange, 'middle', '700'),
    m8Atxt(330, 150, 'and the shove: p = h/λ = 1.32521403 × 10⁻²⁷ kg·m/s', 12, m8Apal.tealInk, 'middle', '700'),
    m8Atxt(330, 190, 'one constant prices both bills of the particle face', 11.5, m8Apal.ink, 'middle', '600'),
    m8Atxt(330, 216, 'the same h that priced the photoelectric door draws the matter waves later', 11, m8Apal.tealInk, 'middle', '600'),
  ])
}

/* S2 — the DG ceiling comparison (rides the L3 DG 48 V question) */
const m8ASol2 = (): string => {
  return m8Asvg(660, 260, 'At 48 volts the wave of 1.770193 angstrom fits under the ceiling 2d = 1.82 angstrom, while the 44 volt wave of 1.848907 angstrom overshoots and shows no peak', [
    m8Atxt(330, 26, 'At 48 V the wave fits under the ceiling', 14.5, m8Apal.greenInk, 'middle', '700'),
    m8Aline(80, 90, 580, 90, m8Apal.red, 2.4),
    m8Atxt(330, 78, 'the ceiling 2d = 1.82 Å', 12, m8Apal.red, 'middle', '700'),
    m8Arect(80, 118, 486, 26, m8Apal.panel, m8Apal.green, 2, 4),
    m8Atxt(320, 136, 'λ at 48 V = 1.770193 Å', 12, m8Apal.greenInk, 'middle', '700'),
    m8Arect(80, 168, 508, 26, m8Apal.panel2, m8Apal.red, 2, 4),
    m8Atxt(330, 186, 'λ at 44 V = 1.848907 Å: past the ceiling, no first order', 11.5, m8Apal.red, 'middle', '700'),
    m8Atxt(330, 226, 'the first order exists only while λ ≤ 2d', 12, m8Apal.ink, 'middle', '600'),
    m8Atxt(330, 246, '48 V: yes. 44 V: no. The crossover sits at 45.408 V.', 11.5, m8Apal.tealInk, 'middle', '600'),
  ])
}

/* S3 — the census card in mini (rides the L5 four-entry exam question) */
const m8ASol3 = (): string => {
  return m8Asvg(660, 250, 'The census answer in one picture: four quadrants, each with one face, one bench and one shipped number for light and matter', [
    m8Atxt(330, 26, 'The census answer in one picture', 14.5, m8Apal.greenInk, 'middle', '700'),
    m8Arect(60, 50, 270, 90, m8Apal.panel, m8Apal.greenInk, 1.8, 5),
    m8Atxt(195, 72, 'light · particle', 12, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(195, 94, '2.479684 eV at 500 nm', 12, m8Apal.orange, 'middle', '700'),
    m8Atxt(195, 116, 'photoelectric, ch.2', 11, m8Apal.ink, 'middle', '600'),
    m8Arect(330, 50, 270, 90, m8Apal.panel2, m8Apal.greenInk, 1.8, 5),
    m8Atxt(465, 72, 'light · wave', 12, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(465, 94, 'stripes from two slits', 12, m8Apal.tealInk, 'middle', '700'),
    m8Atxt(465, 116, 'the two slit bench, ch.5', 11, m8Apal.ink, 'middle', '600'),
    m8Arect(60, 150, 270, 90, m8Apal.panel2, m8Apal.greenInk, 1.8, 5),
    m8Atxt(195, 172, 'matter · particle', 12, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(195, 194, 'mₑ = 9.1093837015 × 10⁻³¹ kg', 11.5, m8Apal.orange, 'middle', '700'),
    m8Atxt(195, 216, 'the track, ch.2 onward', 11, m8Apal.ink, 'middle', '600'),
    m8Arect(330, 150, 270, 90, m8Apal.panel, m8Apal.greenInk, 1.8, 5),
    m8Atxt(465, 172, 'matter · wave', 12, m8Apal.greenInk, 'middle', '700'),
    m8Atxt(465, 194, '1.770193 Å at 48 V', 12, m8Apal.orange, 'middle', '700'),
    m8Atxt(465, 216, 'Davisson Germer, ch.5', 11, m8Apal.ink, 'middle', '600'),
  ])
}

/* ------------------------------------------------------------------ */
/* m8A quiz (pinned key [2,1,3,3,4]) — LAST content block before the   */
/* exercises; the pinned index always holds the semantically correct   */
/* option and `answer` points at that same index                       */
/* ------------------------------------------------------------------ */
const m8Ab8: Block[] = [
  { kind: 'quiz', title: 'Check your grip on the ledger', items: [
    {
      q: 'The photoelectric door shines 400 nm light on a metal. In the ledger\'s grammar, which face is on show, and at what price per packet?',
      options: [
        'The wave face: the fringes set the price, about 1.226426 Å',
        'The particle face at 1.771203 eV — the 700 nm price quoted against a 400 nm beam',
        'The particle face: one packet of 400 nm light pays 1239.841984/400 = 3.099605 eV',
        'The wave face at 24.796840 pm — the X-ray floor quoted for visible light',
        'The particle face at 2.479684 eV — the 500 nm price, one rung off the ladder',
      ],
      answer: 2,
      explain: 'Photoelectric wording means the packet question, and the packet price is E = hc/λ = 1239.841984/400 = 3.099605 eV. Option 0 borrows the electron ladder (1.226426 Å is the 100 V rung) and the wave face, neither of which this setup shows; option 1 quotes the 700 nm price 1.771203 eV against a 400 nm beam; option 3 quotes the Duane-Hunt floor 24.796840 pm, which belongs to a 50 kV tube, not to visible light; option 4 quotes the 500 nm price 2.479684 eV, one rung off.',
    },
    {
      q: 'An electron is pulled through 100 volts. Its de Broglie wavelength is closest to which register value?',
      options: [
        '12.264260 Å, the 1 V value, quoted as if voltage never entered',
        '1.226426 Å, from 12.264260/√100',
        '0.387830 Å, the 1000 V rung',
        '1.770193 Å, the DG 48 V wave quoted as a 100 V wave',
        '2.862114 pm, the proton\'s 100 V wave handed to the electron',
      ],
      answer: 1,
      explain: 'The ladder is λ(Å) = 12.264260/√V and √100 = 10, so λ = 1.226426 Å. Option 0 forgets to divide at all; option 2 quotes the 1000 V rung, ten times smaller than the true wave; option 3 is the 48 V DG wave (12.264260/√48), the wrong rung of the same ladder; option 4 belongs to the PROTON at 100 V (0.286211/10 Å) — the proton is 42.850352 times heavier, its wave is 42.850352 times shorter, and handing it to the electron inverts the physics.',
    },
    {
      q: 'At 44 volts the DG detector shows no first-order peak, but at 48 volts the peak returns. Which arithmetic explains the return?',
      options: [
        'The lattice spacing d grows with voltage, opening a wider door for the wave',
        'The electron wave at 48 V is longer (1.848907 Å) and wraps the rows more gently',
        'The detector angle moves from 50 degrees to 65 degrees, where the peak hides',
        'The wave shortens from 1.848907 Å to 1.770193 Å, slipping back under the 2d = 1.82 Å ceiling, so the first order exists again',
        'The electrons gain charge at higher voltage and hit the crystal harder',
      ],
      answer: 3,
      explain: 'The ceiling is 2d = 1.82 Å: a first Bragg order exists only while λ ≤ 2d. At 44 V the wave is 12.264260/√44 = 1.848907 Å, past the ceiling — no solution, a flat curve. At 48 V it is 12.264260/√48 = 1.770193 Å, back under 1.82, so the peak returns. Option 0 invents a moving lattice; option 1 runs the voltage backwards (higher V, shorter wave); option 2 moves the detector instead of the wavelength; option 4 invents a charge change — charge never enters the ladder.',
    },
    {
      q: 'Reactor labs diffract thermal neutrons off crystals. Which ledger line makes that possible?',
      options: [
        'Neutrons carry no wave; the crystal sorts them by charge',
        'Their thermal wave is 24.796840 pm, matching the X-ray floor exactly',
        'Their wave at 300 K is 12.264260 Å, wide enough to bend around whole crystals',
        'Their thermal wave is 1.778856 Å (E = kT = 4.141947e-21 J at 300 K), the size of atom-row spacings, so a crystal is the right grating',
        'Their wave is 1.770193 Å, identical to the 48 V electron wave, so the same bench works',
      ],
      answer: 3,
      explain: 'Warm neutrons wander with about kT of energy: 4.141947e-21 J at 300 K. Feed that into λ = h/√(2 mₙ E) and the wave reads 1.778856 Å — angstrom scale, the size of atom rows, so crystals diffract them just as they diffracted 54 V electrons. Option 0 is the particle-only mistake this whole chapter buried; option 1 grabs the X-ray floor, far too small; option 2 quotes the 1 V electron rung, ten times too wide; option 4 is close but not honest — 1.770193 Å is the 48 V electron register, while the neutron rides 1.778856 Å.',
    },
    {
      q: 'Which sentence is the honest ledger reading of the double experiment?',
      options: [
        'Light is really a wave; the particle readings are approximations the wave picture can absorb',
        'Light is really a stream of packets; the fringes are packets agreeing with each other',
        'Electrons are waves; the cathode track is an illusion of the measurement',
        'The two faces quarrel, so one of the four ledger entries must be wrong',
        'Each experiment prices one face completely; the two faces never appear in one experiment, and the ledger keeps both lines without quarrel',
      ],
      answer: 4,
      explain: 'The exhibits rule: every face is priced by a named bench, no bench has ever priced both faces at once, and no reading edits another — that is exactly option 4, and 8.2 prices the trade with a real bound. Options 0 and 1 each crown one face as the only reality, which the double experiment refuses; option 2 denies the track, which carries mₑ = 9.1093837015 × 10⁻³¹ kg of honest particle physics; option 3 invents a quarrel the ledger was built to end.',
    },
  ] },
]

/* ------------------------------------------------------------------ */
/* m8A exercises — 15 questions, L1:2 L2:3 L3:3 L4:3 L5:2 L6:2,        */
/* >= 4 exam-style, exactly 3 solution figures on 3 distinct questions */
/* ------------------------------------------------------------------ */
const m8Ab9: Block[] = [
  { kind: 'exercises', title: 'The ledger yardstick', sets: [
    { level: 'L1', questions: [
      {
        q: 'In one breath: what does the duality ledger hold, and what does every honest entry carry?',
        solution: [
          'Sol. Open the card and read its four lines.',
          'Take the rows: light and matter, the only players the book has met.',
          'Now, the columns: each player shows a particle face and a wave face — four entries in all.',
          'Now, the honesty rule: every entry carries its experiment\'s name and its measured number, the way a shop ledger carries receipts.',
          'Hence the ledger holds four bench-named entries: the packet price 2.479684 eV at 500 nm, the two slit stripes, the cathode track with mₑ = 9.1093837015 × 10⁻³¹ kg, and the DG wave 1.770193 Å at 48 V.',
        ],
        answer: 'four entries (light and matter, each × particle and wave faces), every one carrying a named experiment and its measured number',
      },
      {
        q: 'Why are the two faces honest readings rather than a contradiction? Give the ledger\'s reason, not a philosophy.',
        solution: [
          'Sol. Ask what a contradiction would need: one experiment giving two disagreeing readings.',
          'Take the setup: one experiment prices one face — the photoelectric door prices packets, the two slit bench prices ripples.',
          'Now, the check: no bench has ever shown both faces at once, so no two readings have ever been forced to disagree about one experiment.',
          'Now, the receipt habit: each number is a re-pricing of a ch.2 or ch.5 register — 2.479684 eV, the stripes, the track, 1.770193 Å at 48 V — every one engine-checked.',
          'Hence the faces never quarrel because they never share a bench: the coin reads heads in one machine and tails in the other, and both machines work.',
        ],
        answer: 'each face is priced by its own experiment, no experiment shows both faces, so both readings stand — no quarrel',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'exam-style (JEE Main register): Price the packet and the shove of 500 nm light. Give E and p with full register digits.',
        solution: [
          'Sol. One beam, two bills, one constant.',
          'Take the price list: hc = 1239.841984 eV·nm.',
          'Now, the energy bill: E = 1239.841984/500 = 2.479684 eV.',
          'Now, the shove bill: p = h/λ = 6.62607015e-34/5.0e-7 = 1.32521403e-27 kg·m/s.',
          'Check the pair: E/c = 2.479684 × 1.602176634e-19/2.99792458e8 = 1.32521403e-27 — the two bills agree to the digit.',
          'Hence E = 2.479684 eV and p = 1.32521403e-27 kg·m/s: the particle face of light, priced at the register.',
        ],
        answer: 'E = 2.479684 eV; p = 1.32521403e-27 kg·m/s at 500 nm',
        figures: [{ svg: m8ASol1(), caption: 'The solution picture: one price list, two bills — E = 1239.841984/500 = 2.479684 eV and p = 1.32521403 × 10⁻²⁷ kg·m/s, both carried by the same h.' }],
      },
      {
        q: 'A red beam at 700 nm and a near ultraviolet beam at 250 nm shine together. Quote both packet prices and say how many times the 250 nm packet outprices the 700 nm one.',
        solution: [
          'Sol. Two rungs of one price ladder.',
          'Take the ladder: E = 1239.841984/λ.',
          'Now, the red rung: E(700) = 1239.841984/700 = 1.771203 eV.',
          'Now, the ultraviolet rung: E(250) = 1239.841984/250 = 4.959368 eV.',
          'Now, the comparison: the ratio is 700/250 = 2.8 exactly, since prices run inverse to wavelength — and 4.959368/1.771203 confirms it.',
          'Hence 1.771203 eV against 4.959368 eV: the 250 nm packet outprices the 700 nm packet exactly 2.8 times.',
        ],
        answer: 'E(700 nm) = 1.771203 eV; E(250 nm) = 4.959368 eV; ratio 2.8 exactly (700/250)',
      },
      {
        q: 'The 500 nm packet carries a shove of 1.32521403e-27 kg·m/s. The 250 nm packet carries twice the energy. What shove does it carry, and which register rule did you use?',
        solution: [
          'Sol. Momentum runs the inverse law: p = h/λ — not the energy law.',
          'Take the register: h = 6.62607015e-34 J·s and λ = 250 nm = 2.5e-7 m.',
          'Now, the shove: p = 6.62607015e-34/2.5e-7 = 2.65042806e-27 kg·m/s.',
          'Now, the cross-check: halving the wavelength doubles the shove, and 2 × 1.32521403e-27 = 2.65042806e-27 — consistent.',
          'Hence p(250 nm) = 2.65042806e-27 kg·m/s: the inverse law runs momentum, even when the energy doubling tempts you otherwise.',
        ],
        answer: 'p = 2.65042806e-27 kg·m/s (p = h/λ with λ = 250 nm — twice the 500 nm shove)',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Run the ladder for an electron at 100 V and at 1000 V. Quote both wavelengths and state how many times the 100 V wave beats the 1000 V wave.',
        solution: [
          'Sol. One constant, two square roots.',
          'Take the ladder: λ(Å) = 12.264260/√V.',
          'Now, the 100 V rung: √100 = 10, so λ = 1.226426 Å.',
          'Now, the 1000 V rung: √1000 = 31.6228, so λ = 0.387830 Å.',
          'Now, the ratio: 1.226426/0.387830 = 3.1623 = √10 — ten times the voltage, √10 times the shrink.',
          'Hence 1.226426 Å and 0.387830 Å: the ladder never bends, it only takes square roots.',
        ],
        answer: 'λ(100 V) = 1.226426 Å; λ(1000 V) = 0.387830 Å; ratio √10 = 3.1623',
      },
      {
        q: 'exam-style (JEE Main register): DG electrons are pulled through 48 V against nickel rows with 2d = 1.82 Å. Does the first Bragg order exist? Price the wave and justify with the ceiling.',
        solution: [
          'Sol. Price the wave, then compare with the ceiling.',
          'Take the ladder: λ = 12.264260/√48.',
          'Now, the square root: √48 = 6.9282, so λ = 1.770193 Å.',
          'Now, the ceiling check: the first order needs λ ≤ 2d = 1.82 Å, and 1.770193 ≤ 1.82 — it fits.',
          'Now, the contrast: at 44 V the wave is 1.848907 Å, past the ceiling, so no first order there; the crossover sits at 45.408 V.',
          'Hence the 48 V wave is 1.770193 Å and the first order exists — the peak that walked back in.',
        ],
        answer: 'λ(48 V) = 1.770193 Å ≤ 2d = 1.82 Å: the first order exists (at 44 V, 1.848907 Å, it does not)',
        figures: [{ svg: m8ASol2(), caption: 'The solution picture: the 48 V wave (1.770193 Å) fits under the 2d = 1.82 Å ceiling while the 44 V wave (1.848907 Å) overshoots — the whole DG scan in one comparison.' }],
      },
      {
        q: 'A proton and an electron each fall through 1 volt. Quote both waves and verify the 42.850352 divider from the mass ratio.',
        solution: [
          'Sol. Same pull, heavier rider, shorter wave.',
          'Take the mass ratio: m_p/m_e = 1.67262192369e-27/9.1093837015e-31 = 1836.15267.',
          'Now, the divider: √1836.15267 = 42.850352 — the proton wave is that many times shorter.',
          'Now, the two waves: electron 12.264260 Å; proton 12.264260/42.850352 = 0.286211 Å.',
          'Hence 12.264260 Å against 0.286211 Å: same charge, 1836.15267 times the mass, 42.850352 times the shrink.',
        ],
        answer: 'electron λ = 12.264260 Å; proton λ = 0.286211 Å (divider √(m_p/m_e) = 42.850352)',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'Build the ladder constant 12.264260 from the CODATA register: show the fold h/√(2 mₑ e) step by step, with the unit conversion, and end at the Å·√V card.',
        solution: [
          'Sol. Fold three constants into one card.',
          'Take the register: h = 6.62607015e-34 J·s, mₑ = 9.1093837015e-31 kg, e = 1.602176634e-19 C.',
          'Now, the fold: h/√(2 mₑ e) = 1.2264259661581493e-9 m·√V — the ladder in metres per square root of volt.',
          'Now, the unit step: 1 m = 1e10 Å, so the same fold reads 12.264260 Å·√V.',
          'Check the card: 12.264260/√54 = 1.668954 Å, the DG register — the constant reproduces the shipped rungs.',
          'Hence the card λ(Å) = 12.264260/√V stands on three CODATA constants and one conversion, nothing else.',
        ],
        answer: 'h/√(2 mₑ e) = 1.2264259661581493e-9 m·√V = 12.264260 Å·√V — the ladder constant',
      },
      {
        q: 'Compute the Compton wavelength λ_C from h, mₑ and c, and read it as the photon\'s momentum ruler: what shove does a photon of wavelength λ_C carry?',
        solution: [
          'Sol. The ruler and the shove it measures.',
          'Take the fold: λ_C = h/(mₑ c) = 6.62607015e-34/(9.1093837015e-31 × 2.99792458e8).',
          'Now, the denominator: mₑ c = 2.730925e-22 kg·m/s — the electron\'s own momentum scale.',
          'Now, the ruler: λ_C = 2.426310238683092e-12 m = 2.4263102389 pm, the ch.2 register.',
          'Now, the read: a photon riding λ_C carries p = h/λ_C = mₑ c = 2.730925e-22 kg·m/s — the ruler is the momentum written as a wave.',
          'Hence λ_C = 2.426310238683092e-12 m, and its photon shove is mₑ c = 2.730925e-22 kg·m/s: wave language, particle meaning.',
        ],
        answer: 'λ_C = 2.426310238683092e-12 m (2.4263102389 pm); the photon there carries p = mₑ c = 2.730925e-22 kg·m/s',
      },
      {
        q: 'exam-style (board register): A Coolidge tube runs at 50 kV. Price the hardest packet it can buy and quote the Duane-Hunt floor in pm.',
        solution: [
          'Sol. The hardest packet takes the whole electron budget.',
          'Take the budget: eV = 50000 eV for every electron crossing the tube.',
          'Now, the floor: λ_min = hc/eV = 1239.841984/50000 nm = 0.02479684 nm.',
          'Now, the unit step: 1 nm = 1000 pm, so λ_min = 24.796840 pm — ch.4\'s register, re-priced here.',
          'Check the faces: the floor is particle bookkeeping (energy conservation) measured by wave arithmetic (a wavelength) — both faces, one line.',
          'Hence λ_min(50 kV) = 24.796840 pm: the ledger\'s honesty line for the X-ray door.',
        ],
        answer: 'λ_min(50 kV) = 24.796840 pm (1239.841984/50000 nm × 1000)',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): Lay the four-entry census on the table. For each of the photoelectric effect, two slit interference, the cathode track and Davisson-Germer, name the face shown and quote the register number this book ships for it.',
        solution: [
          'Sol. Walk the card quadrant by quadrant.',
          'Take light\'s particle face: the photoelectric door prices 500 nm light at E = 1239.841984/500 = 2.479684 eV a packet (ch.2).',
          'Now, light\'s wave face: the two slit bench lands the beam in stripes when the slits are a few hundred nm wide (ch.5).',
          'Now, matter\'s particle face: the cathode track — a straight, charged, field-bent line carrying mₑ = 9.1093837015 × 10⁻³¹ kg (ch.2 onward).',
          'Now, matter\'s wave face: Davisson-Germer, 48 V → λ = 1.770193 Å under the 2d = 1.82 Å ceiling (ch.5).',
          'Hence four entries, four benches, four numbers — every one a re-pricing of a register the book already shipped.',
        ],
        answer: 'photoelectric: light, particle face, 2.479684 eV at 500 nm; two slit: light, wave face, stripes; track: matter, particle face, mₑ = 9.1093837015 × 10⁻³¹ kg; DG: matter, wave face, 1.770193 Å at 48 V',
        figures: [{ svg: m8ASol3(), caption: 'The solution picture: the census answer as the 2 × 2 card — one face, one bench, one shipped number per quadrant.' }],
      },
      {
        q: 'exam-style (NEET register): Thermal neutrons leave a reactor at 300 K. Price their wave from E = kT and explain why crystal rows make the right grating.',
        solution: [
          'Sol. The heat budget is the voltage budget\'s cousin.',
          'Take the budget: kT at 300 K = 1.380649e-23 × 300 = 4.141947e-21 J (0.025852 eV).',
          'Now, the wave: λ = h/√(2 mₙ E) with mₙ = 1.67492749804e-27 kg.',
          'Now, the register: λ = 1.778856 Å — nearly the DG electron wave at 48 V (1.770193 Å).',
          'Now, the grating: atom rows sit at angstrom spacings, and 1.778856 Å is an angstrom wave — the crystal is the right size gate.',
          'Hence the thermal neutron rides 1.778856 Å and crystals diffract it: the wave face is not an electron privilege.',
        ],
        answer: 'λ = 1.778856 Å at 300 K (E = kT = 4.141947e-21 J); angstrom waves meet angstrom rows, so crystals diffract neutrons',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Research move: derive λ = 12.264260/√V Å from the CODATA register end to end — energy, momentum, de Broglie, the fold, the unit step — and verify two rungs of the shipped ladder.',
        solution: [
          'Sol. Four steps from constants to card.',
          'Take the energy: one electron through V volts gains KE = eV.',
          'Now, the momentum: KE = p²/2mₑ gives p = √(2 mₑ e V).',
          'Now, the wave: λ = h/p = h/√(2 mₑ e V) — the voltage lives inside the root.',
          'Now, the fold: h/√(2 mₑ e) = 1.2264259661581493e-9 m·√V = 12.264260 Å·√V (1 m = 1e10 Å).',
          'Check rung one: λ(1 V) = 12.264260 Å; check rung two: λ(54 V) = 12.264260/7.348469 = 1.668954 Å, the DG register.',
          'Hence the card λ(Å) = 12.264260/√V stands on three CODATA constants and nothing else.',
        ],
        answer: 'λ = h/√(2 mₑ eV) = (12.264260/√V) Å, with 1 V → 12.264260 Å and 54 V → 1.668954 Å verified',
      },
      {
        q: 'Research move: no bench before 1927 saw electron fringes. Diagnose why — walk the wave size, the grating size, and the gift the crystal gave at the 1.65 Å scale.',
        solution: [
          'Sol. The failure was a ruler problem, not a stubbornness problem.',
          'Take the wave: at bench voltages the electron wave is 12.264260/√V Å — about 1.7 Å near 50 V, the 1.65 Å scale of the DG read.',
          'Now, the grating: interference needs slits spaced like the wavelength. Light needed only a few hundred nm — machinable. Electrons needed about 1.65 Å — no tool cuts that.',
          'Now, the gift: nature already builds angstrom gratings — atom rows in crystals. Nickel rows at d = 0.91 Å, with the 2d = 1.82 Å pair, took the job.',
          'Now, the bench: after the 1925 accident made one neat crystal, the 50-degree peak appeared, and 1927 closed the bet.',
          'Hence no pre-1927 bench could see electron fringes: the grid had to be atoms, and only a crystal supplied it.',
        ],
        answer: 'electron waves near 1.65 Å need angstrom gratings; no tool cuts them, but crystal atom rows (d = 0.91 Å, 2d = 1.82 Å) are the grating — hence 1927',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod8A: Lesson = {
  id: 'mod-the-duality-ledger',
  number: '8.1',
  title: 'The Duality Ledger',
  concepts: [
    'one ledger, four entries: light and matter each show a particle face and a wave face',
    'the photon price E = hc/λ with hc = 1239.841984 eV·nm (500 nm → 2.479684 eV)',
    'photon momentum p = h/λ: 1.32521403e-27 kg·m/s at 500 nm',
    'the electron ladder λ(Å) = 12.264260/√V (1 V → 12.264260, 100 V → 1.226426)',
    'Davisson-Germer: 48 V → 1.770193 Å against the 2d = 1.82 Å ceiling',
    'the Compton wavelength λ_C = 2.426310238683092e-12 m as the photon\'s momentum ruler',
    'the Duane-Hunt floor λ_min(50 kV) = 24.796840 pm',
    'thermal neutron wave 1.778856 Å at 300 K (E = kT)',
  ],
  objectives: [
    'recompute the photon price and the photon shove for any wavelength from hc = 1239.841984 eV·nm and h = 6.62607015e-34 J·s',
    'run the electron ladder λ = 12.264260/√V and the proton and thermal registers from the CODATA constants',
    'read the DG register: the 2d = 1.82 Å ceiling, 44 V → no first order, 48 V → the peak back at 1.770193 Å',
    'sort any experiment into its ledger entry (light or matter, particle or wave face) and quote its shipped number',
    'state the honesty rule — every duality claim names its experiment — and apply it to exam traps',
  ],
  prerequisites: ['mod-photons-have-momentum', 'mod-thought-experiments'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [...m8Ab1, ...m8Ab2, ...m8Ab3, ...m8Ab4, ...m8Ab5, ...m8Ab6, ...m8Ab7, ...m8Ab8, ...m8Ab9],
}

export { lessonMod8A }

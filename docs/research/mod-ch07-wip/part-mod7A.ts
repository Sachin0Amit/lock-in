import type { Lesson, Block } from '../../../src/data/library/types'

/**
 * SEAT A — lesson 7.1 "Doping and Carriers" (id mod-doping-and-carriers,
 * export lessonMod7A). EXAM-GAP LANE RUN 67 whole-chapter swarm, modern-physics
 * ch.7 'Semiconductor Devices', part file for the orchestrator to assemble
 * into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/GROUND.md
 * (the census of pin_check_mod7.py, 139/139 GREEN pre-prose) and recomputed by
 * docs/research/mod-ch07-wip/v-mod7A.ts (42/42 GREEN) — the engine wins over
 * prose. The SEAT A register: kT = 0.025852 eV at 300 K (V_T = 25.852 mV);
 * the band-gap register Si 1.12 eV (exam 1.1 named), Ge 0.72 (exam 0.7 named);
 * n_i(Si) published 1.0e10 /cm³ (Misiakos/Green), the naive √(NcNv)exp(−Eg/2kT)
 * register 6.6759e9 (prose 6.676e9 — about 33 percent low: the formula misses
 * the temperature-dependent gap), the textbook 1.5e10 exam currency (1.5× the
 * published register), Ge 2.4e13 (2400× the published Si, 1600× the textbook
 * Si); the mass-action ladder at n_i² = 2.25e20: N_D = 1e16 → p = 2.25e4,
 * N_D = 5e16 → p = 4.5e3, N_A = 1e15 → n = 2.25e5; the mobility register
 * µn = 1350, µp = 480 cm²/V·s (µn/µp = 2.8125); conductivity at N_D = 1e16:
 * σ = 2.162938 (Ω·cm)⁻¹ → ρ = 0.462334 Ω·cm; intrinsic σ = 4.3979749e-6 →
 * ρ = 227377.4 Ω·cm (the ~2.3e5 register; doping multiplies conductivity by
 * about 492,000); copper 5.96e5 (Ω·cm)⁻¹ → ρ = 1.677852e-6 (figure label
 * 1.7e-6 rounded), 275551× the doped Si, about 1.36e11× the intrinsic Si;
 * donor P rung 0.045 eV below Ec, acceptor B rung 0.045 eV above Ev,
 * kT/level = 0.5745 (ionization near-complete at 300 K); the transistor 1947,
 * the Nobel 1956.
 *
 * Quiz key [2,4,0,1,0] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-size-of-nuclei,
 * mod-the-series-census. Sources: codata-2018, openstax-up3-semiconductors,
 * jee-main-2026-syllabus, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the CODATA-2018 constants
 * and the standard semiconductor register are cited and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Apal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, band bars
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, rung lines
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // the too-small share, warnings, slivers
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, dashed rungs
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Afont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Ar = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7A SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no caret ^, no hyphen-minus inside text content; superscripts are   */
/* Unicode, multiplication is ×, arrows are →)                         */
/* ------------------------------------------------------------------ */
const m7Asvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Atxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Apal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m7Apal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Ar(x)}" y="${m7Ar(y)}" font-family="${m7Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Aline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Apal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Ar(x1)}" y1="${m7Ar(y1)}" x2="${m7Ar(x2)}" y2="${m7Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Adot = (x: number, y: number, color = m7Apal.ink, r = 3.5): string =>
  `<circle cx="${m7Ar(x)}" cy="${m7Ar(y)}" r="${r}" fill="${color}"/>`

const m7Aopen = (x: number, y: number, color = m7Apal.ink, r = 3.5): string =>
  `<circle cx="${m7Ar(x)}" cy="${m7Ar(y)}" r="${r}" fill="${m7Apal.white}" stroke="${color}" stroke-width="1.8"/>`

const m7Arect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m7Ar(x)}" y="${m7Ar(y)}" width="${m7Ar(w)}" height="${m7Ar(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Atri = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<polygon points="${m7Ar(x)},${m7Ar(y)} ${m7Ar(x - w / 2)},${m7Ar(y + h)} ${m7Ar(x + w / 2)},${m7Ar(y + h)}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`

const m7Aarrow = (x1: number, y1: number, x2: number, y2: number, color = m7Apal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return m7Aline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Ar(x2)},${m7Ar(y2)} ${m7Ar(bx + px * 4.2)},${m7Ar(by + py * 4.2)} ${m7Ar(bx - px * 4.2)},${m7Ar(by - py * 4.2)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m7A figure builders (body figures F1..F4)                           */
/* ------------------------------------------------------------------ */

/* F1 — the three doors: metal, semiconductor, insulator */
const m7AFig1 = (): string => {
  const band = (x: number, y: number, fill: string): string =>
    m7Arect(x, y, 165, 34, fill, m7Apal.greenInk, 2)
  return m7Asvg(700, 368, 'Three doors: the metal door has no step, the silicon door is a 1.12 eV step, the insulator door is many times taller', [
    m7Atxt(350, 26, 'Three doors and one key: the band gap decides who conducts', 15, m7Apal.greenInk, 'middle', '700'),
    m7Arect(25, 44, 205, 292, m7Apal.paper, m7Apal.sep, 1.6, 8),
    m7Atxt(127, 68, 'metal', 13.5, m7Apal.ink, 'middle', '700'),
    band(45, 158, m7Apal.panel2),
    band(45, 192, m7Apal.panel),
    m7Atxt(127, 180, 'conduction band: full of free riders', 11, m7Apal.greenInk, 'middle', '600'),
    m7Atxt(127, 214, 'valence band: packed hand in hand', 11, m7Apal.ink, 'middle', '600'),
    m7Atxt(127, 250, 'no gap: the bands touch,', 11.5, m7Apal.amber, 'middle', '700'),
    m7Atxt(127, 266, 'so the door is always open', 11.5, m7Apal.amber, 'middle', '700'),
    m7Arect(247, 44, 205, 292, m7Apal.paper, m7Apal.sep, 1.6, 8),
    m7Atxt(349, 68, 'semiconductor', 13.5, m7Apal.ink, 'middle', '700'),
    band(267, 96, m7Apal.panel2),
    band(267, 250, m7Apal.panel),
    m7Atxt(349, 118, 'conduction band', 11, m7Apal.greenInk, 'middle', '600'),
    m7Atxt(349, 272, 'valence band', 11, m7Apal.ink, 'middle', '600'),
    m7Aarrow(349, 132, 349, 244, m7Apal.amber, 2.2),
    m7Atxt(349, 192, 'Si: 1.12 eV', 12.5, m7Apal.orange, 'middle', '700'),
    m7Aline(275, 173, 423, 173, m7Apal.grid, 1.6, '5 4'),
    m7Atxt(275, 167, 'Ge: 0.72 eV', 11, m7Apal.tealInk, 'start', '700'),
    m7Atxt(349, 308, 'a small fee: some riders', 11.5, m7Apal.amber, 'middle', '700'),
    m7Atxt(349, 324, 'have the energy to pay it', 11.5, m7Apal.amber, 'middle', '700'),
    m7Arect(469, 44, 205, 292, m7Apal.paper, m7Apal.sep, 1.6, 8),
    m7Atxt(571, 56, 'insulator', 13.5, m7Apal.ink, 'middle', '700'),
    band(489, 62, m7Apal.panel2),
    band(489, 302, m7Apal.panel),
    m7Atxt(571, 84, 'conduction band', 11, m7Apal.greenInk, 'middle', '600'),
    m7Atxt(571, 324, 'valence band', 11, m7Apal.ink, 'middle', '600'),
    m7Aarrow(571, 98, 571, 296, m7Apal.red, 2.2),
    m7Atxt(571, 190, 'many eV: a wall', 12, m7Apal.red, 'middle', '700'),
    m7Atxt(571, 206, 'almost nobody climbs', 12, m7Apal.red, 'middle', '700'),
    m7Atxt(350, 356, 'the fee is the band gap: 1.12 eV for Si, 0.72 eV for Ge (drawn to scale); the insulator wall is drawn taller with no number claimed', 11.5, m7Apal.tealInk, 'middle', '600'),
  ])
}

/* F2 — doping before/after, the rungs drawn to scale */
const m7AFig2 = (): string => {
  const band = (x: number, y: number, fill: string): string =>
    m7Arect(x, y, 270, 30, fill, m7Apal.greenInk, 2)
  return m7Asvg(720, 388, 'Before doping the crystal has almost no carriers; after doping a phosphorus rung sits 0.045 eV below Ec and a boron rung 0.045 eV above Ev', [
    m7Atxt(360, 26, 'Doping, before and after: the rungs hug the band edges', 15, m7Apal.greenInk, 'middle', '700'),
    m7Arect(30, 44, 320, 316, m7Apal.paper, m7Apal.sep, 1.6, 8),
    m7Atxt(190, 68, 'before: pure crystal', 13.5, m7Apal.ink, 'middle', '700'),
    band(55, 92, m7Apal.panel2),
    band(55, 322, m7Apal.panel),
    m7Atxt(190, 112, 'Ec', 12.5, m7Apal.greenInk, 'start', '700'),
    m7Atxt(190, 342, 'Ev', 12.5, m7Apal.greenInk, 'start', '700'),
    m7Aarrow(175, 124, 175, 320, m7Apal.amber, 2.2),
    m7Atxt(175, 226, '1.12 eV (Si)', 12.5, m7Apal.orange, 'middle', '700'),
    m7Adot(255, 107, m7Apal.orange, 4),
    m7Atxt(255, 146, 'the rare free electron', 11, m7Apal.orange, 'middle', '600'),
    m7Aopen(255, 316, m7Apal.teal, 4),
    m7Atxt(255, 300, 'the rare hole', 11, m7Apal.tealInk, 'middle', '600'),
    m7Atxt(190, 372, 'n = p = nᵢ: a sea almost empty', 11.5, m7Apal.tealInk, 'middle', '700'),
    m7Arect(370, 44, 320, 316, m7Apal.paper, m7Apal.sep, 1.6, 8),
    m7Atxt(530, 68, 'after: doped crystal', 13.5, m7Apal.ink, 'middle', '700'),
    band(395, 92, m7Apal.panel2),
    band(395, 322, m7Apal.panel),
    m7Atxt(530, 112, 'Ec', 12.5, m7Apal.greenInk, 'start', '700'),
    m7Atxt(530, 342, 'Ev', 12.5, m7Apal.greenInk, 'start', '700'),
    m7Aline(425, 128, 545, 128, m7Apal.amber, 2.2, '6 4'),
    m7Atxt(547, 132, 'P donor rung: 0.045 eV below Ec', 11, m7Apal.amber, 'start', '700'),
    m7Adot(470, 128, m7Apal.orange, 4),
    m7Aarrow(470, 126, 470, 121, m7Apal.orange, 2.2),
    m7Atxt(470, 152, 'the spare electron hops up', 11, m7Apal.orange, 'middle', '600'),
    m7Aline(425, 316, 545, 316, m7Apal.teal, 2.2, '6 4'),
    m7Atxt(712, 296, 'B acceptor rung: 0.045 eV above Ev', 11, m7Apal.tealInk, 'end', '700'),
    m7Aopen(530, 316, m7Apal.teal, 4),
    m7Aarrow(530, 314, 530, 319, m7Apal.teal, 2.2),
    m7Atxt(530, 278, 'an electron hops out of Ev: a hole is born', 11, m7Apal.tealInk, 'middle', '600'),
    m7Atxt(530, 372, 'kT = 0.025852 eV is 0.5745 of the rung fee', 11.5, m7Apal.greenInk, 'middle', '700'),
  ])
}

/* F3 — the mass-action seesaw */
const m7AFig3 = (): string => {
  return m7Asvg(700, 320, 'The mass action seesaw: push the electron side down with donors and the hole side rises, while the product stays n_i squared', [
    m7Atxt(350, 26, 'The mass action seesaw: the product n × p never moves', 15, m7Apal.greenInk, 'middle', '700'),
    m7Atri(350, 196, 120, 62, m7Apal.panel, m7Apal.green),
    m7Aline(140, 216, 560, 168, m7Apal.greenInk, 3),
    m7Aline(170, 220, 170, 252, m7Apal.amber, 2),
    m7Arect(110, 252, 120, 46, m7Apal.panel2, m7Apal.amber, 2, 6),
    m7Atxt(170, 271, 'n: 10¹⁶ per cm³', 12, m7Apal.greenInk, 'middle', '700'),
    m7Atxt(196, 238, 'the donor crowd', 11, m7Apal.ink, 'middle', '600'),
    m7Aline(530, 172, 530, 204, m7Apal.teal, 2),
    m7Arect(470, 204, 120, 46, m7Apal.panel, m7Apal.teal, 2, 6),
    m7Atxt(530, 223, 'p: 2.25 × 10⁴ per cm³', 12, m7Apal.tealInk, 'middle', '700'),
    m7Atxt(530, 240, 'the rare holes', 11, m7Apal.ink, 'middle', '600'),
    m7Atxt(350, 130, 'push more donors in → n rises → p sinks', 12.5, m7Apal.orange, 'middle', '700'),
    m7Atxt(350, 316, 'the balance: n × p = 2.25 × 10²⁰ = nᵢ² at 300 K (the 1.5e10 register)', 12, m7Apal.greenInk, 'middle', '700'),
    m7Atxt(350, 290, 'the plank tilts, the pans move, yet the multiplication table holds', 11.5, m7Apal.tealInk, 'middle', '600'),
  ])
}

/* F4 — the conductivity ladder */
const m7AFig4 = (): string => {
  const bar = (y: number, w: number, fill: string, stroke: string): string =>
    m7Arect(150, y, w, 30, fill, stroke, 2, 5)
  return m7Asvg(700, 330, 'The conductivity ladder: copper nearly fills the bar, doped silicon reaches about half, intrinsic silicon is a sliver', [
    m7Atxt(350, 26, 'The conductivity ladder: one doping step, about half a million fold', 15, m7Apal.greenInk, 'middle', '700'),
    bar(66, 472, m7Apal.panel2, m7Apal.orange),
    m7Atxt(386, 86, 'copper: σ = 5.96 × 10⁵ (Ω·cm)⁻¹', 12, m7Apal.greenInk, 'middle', '700'),
    m7Atxt(150, 114, 'ρ = 1.7 × 10⁻⁶ Ω·cm (1.677852 × 10⁻⁶ rounded); it carries 275551× more than the doped Si', 11, m7Apal.orange, 'start', '600'),
    bar(150, 328, m7Apal.panel, m7Apal.green),
    m7Atxt(314, 170, 'doped Si, N_D = 10¹⁶ per cm³', 12, m7Apal.greenInk, 'middle', '700'),
    m7Atxt(150, 198, 'σ = 2.162938 (Ω·cm)⁻¹, ρ = 0.462334 Ω·cm', 11.5, m7Apal.greenInk, 'start', '700'),
    bar(234, 44, m7Apal.panel2, m7Apal.red),
    m7Atxt(204, 254, 'intrinsic Si: a sliver', 11.5, m7Apal.red, 'start', '700'),
    m7Atxt(150, 282, 'σ = 4.3979749 × 10⁻⁶ (Ω·cm)⁻¹, ρ = 227377.4 Ω·cm', 11.5, m7Apal.red, 'start', '700'),
    m7Atxt(350, 316, 'bar length follows the log of conductivity; every label is the honest engine number', 11.5, m7Apal.tealInk, 'middle', '600'),
  ])
}

/* ------------------------------------------------------------------ */
/* m7A body section 1 — the floodgate                                  */
/* ------------------------------------------------------------------ */
const m7Ab1: Block[] = [
  { kind: 'heading', text: 'The floodgate: from the nucleus into the crystal' },
  { kind: 'para', text: 'Chapter 6 ended deep inside the nucleus. We counted protons and neutrons. We weighed the glue that holds them. Now step back out. Take a breath. The next story happens in a material you can hold in your hand: a grey, shiny crystal of silicon. It looks boring. It is not. This quiet crystal runs every phone, laptop and solar panel on Earth.' },
  { kind: 'para', text: 'Here is a door story first. Some materials are like doors with no lock. Touch the handle and they swing open: current flows. Those are conductors. Other materials are doors welded shut. No handle works: no current ever flows. Those are insulators. And one family sits in between, and it is the family you must fall in love with this year. Its door opens only when you pay a small, fixed fee. Pay the fee and the door opens wide. Skip the fee and it stays shut. That family is called a semiconductor.' },
  { kind: 'para', text: 'The fee has a name: the band gap. Gloss it like this: the band gap is the smallest energy an electron must buy to climb out of the packed crowd of bound electrons and onto the free highway where current can flow. In silicon the fee is 1.12 eV. In germanium it is only 0.72 eV. In a typical insulator the fee is many times taller. In a metal there is no fee at all.' },
  { kind: 'callout', tone: 'definition', title: 'Semiconductor', text: 'A semiconductor is said to be a solid whose electrons are separated from free conduction by a small fixed energy fee, the band gap, so that it conducts neither as freely as a metal nor as poorly as an insulator, and whose conduction can be tuned on purpose by adding chosen impurity atoms. In five-year-old words: it is a door with a small step in front of it. Most electrons wait politely at the step. Warm them, or build them a little stair of the right height, and suddenly crowds of them can climb over and carry the current for you.' },
  { kind: 'figure', caption: 'The three doors: a metal has no step at all, silicon charges a 1.12 eV fee (germanium only 0.72 eV, drawn to scale inside the same door), and an insulator builds a wall many times taller. One small fee is the whole secret of the chip age.', svg: m7AFig1() },
  { kind: 'para', text: 'Read the panel once more, because it carries the whole lesson on its back. The metal door is always open: its bands touch, so electrons need no fee. The insulator door is a wall: the fee is so tall that room heat can never pay it. The semiconductor door is the interesting one. Its fee is small enough that some electrons can pay it, and small enough that we can cheat it with tricks. That is why exam papers quote silicon at 1.12 eV and germanium at 0.72 eV as the working registers.' },
  { kind: 'para', text: 'One exam note, so you never lose a mark. Many textbooks and question banks round these fees: they say 1.1 eV for silicon and 0.7 eV for germanium. The careful engine register says 1.12 and 0.72. Both are the same fact in two clothes. When a paper gives you 1.1, work with 1.1. When it gives you 1.12, work with 1.12. Know which register you are standing in, and name it, and the numbers will never trip you.' },
  { kind: 'para', text: 'Why does a small fee matter so much? Because a fee you can pay is a fee you can trick. You can warm the crystal to shake more electrons over the step. You can shine light to kick them over. And, best of all, you can rebuild the doorstep itself by sprinkling in a pinch of chosen atoms. That last trick is called doping, and it is the hero of this lesson. Everything from the diode in 7.2 to the transistor in 7.5 is a story about who pays the fee and when.' },
]

/* ------------------------------------------------------------------ */
/* m7A body section 2 — the intrinsic crystal                          */
/* ------------------------------------------------------------------ */
const m7Ab2: Block[] = [
  { kind: 'heading', text: 'The intrinsic crystal: a sea almost empty' },
  { kind: 'para', text: 'Before we sprinkle anything in, meet the crystal in its birthday suit. A pure crystal, with no chosen atoms added on purpose, is called an intrinsic semiconductor. Gloss: intrinsic means the material does it all by itself, from its own heat, with no help from us. Think of a swimming pool at dawn. The pool is the crystal. The swimmers are free electrons. In a metal the pool is packed. In an insulator the pool is bone dry. In pure silicon at room temperature? A handful of swimmers in a huge pool. Almost empty, yet not quite.' },
  { kind: 'para', text: 'Why is it almost empty? Every silicon atom holds four outer electrons, and in the crystal each one is busy holding hands with a neighbour, two shared hands per bond. To become a swimmer, an electron must break out of its handshake and climb the 1.12 eV fee. Room heat can pay that fee, but only rarely. When it does, two things happen at once: a free electron appears above the step, and a missing handshake, a hole, appears below it. They come in pairs, always.' },
  { kind: 'para', text: 'Now meet the number that names this pool: the intrinsic carrier density, written nᵢ. Gloss: nᵢ is the count of free electrons (and it equals the count of holes) in one cubic centimetre of the pure crystal at that temperature. For silicon the published register says 1.0e10 per cm³ at 300 K. For germanium, whose fee is only 0.72 eV, the pool is far busier: 2.4e13 per cm³. A smaller fee, a much fuller pool. That is the whole physics of the next table.' },
  { kind: 'table', caption: 'The band-gap and carrier register at 300 K (the engine numbers this lesson ships)', head: ['quantity', 'Si', 'Ge'], rows: [
    ['band gap (the register)', '1.12 eV', '0.72 eV'],
    ['band gap (the exam rounding, named)', '1.1 eV', '0.7 eV'],
    ['nᵢ (published register)', '1.0e10 per cm³', '2.4e13 per cm³'],
    ['nᵢ (the textbook exam currency)', '1.5e10 per cm³', '—'],
  ] },
  { kind: 'para', text: 'The table hides one honesty beat, and you deserve it straight. There is a famous school formula for nᵢ: take the square root of Nc times Nv, the two effective level counts, and multiply by exp(−Eg/2kT). Feed it the room-temperature gap of 1.12 eV and it spits out 6.676e9 per cm³. Compare with the published 1.0e10: the formula lands about 33 percent low. Why? Because the true band gap is not frozen. It shrinks as the crystal warms, and the naive formula never learns that. This temperature-dependent gap is the name of the missing piece. Hold that thought: it returns as a research exercise at the end.' },
  { kind: 'para', text: 'So which number do exams use? The textbook register: 1.5e10 per cm³ for silicon. It is older than the published 1.0e10, and it is 1.5 times bigger, but it is the currency the arithmetic actually runs on. Papers pick it because its square is a friendly 2.25e20, and friendly squares make friendly questions. The honest move is to know all three registers and never to mix them mid-problem.' },
  { kind: 'callout', tone: 'warn', title: 'Three registers, one crystal', text: 'Silicon at 300 K carries three nᵢ values, and each has a job. The naive formula register, 6.676e9 per cm³, is what the frozen-gap formula predicts; it is about 33 percent low and it exists to teach you that the gap moves with temperature. The published register, 1.0e10 per cm³ (Misiakos and Green), is what careful measurement says. The textbook register, 1.5e10 per cm³, is what exam arithmetic runs on, and its square 2.25e20 is the ladder this lesson climbs. Ditch one: quoting 6.676e9 or 1.0e10 where a paper built its answer on 1.5e10 will cost you the mark. Ditch two: never average the registers or blend them halfway through a solution.' },
  { kind: 'para', text: 'Can you guess which register our exercises use? The textbook one, always, because that is where the exam lives. But the engine behind this lesson checks every register, so when we say 2.25e20 you can trace it to 1.5e10 squared, digit by digit. That traceability is the difference between memorizing a number and owning it.' },
]

/* ------------------------------------------------------------------ */
/* m7A body section 3 — the mass-action ladder                         */
/* ------------------------------------------------------------------ */
const m7Ab3: Block[] = [
  { kind: 'heading', text: 'The mass-action ladder: np = nᵢ²' },
  { kind: 'para', text: 'Put two kids on a seesaw. Push one down and the other rises. You control the tilt, but you never control the plank length: that is fixed. Carriers play the same game. Call the free-electron count n and the hole count p. Doping can push one of them almost anywhere you like. But the product n times p is the plank: it refuses to change while the crystal sits at one temperature.' },
  { kind: 'para', text: 'That product has a name: the mass-action law. In symbols, np = nᵢ². Gloss: whatever you do to the electron crowd, the hole crowd adjusts so that the multiplication always returns the intrinsic square. For silicon on the exam register, that square is (1.5e10)² = 2.25e20 per cm⁶. Write 2.25e20 on a sticky note. Half of this lesson is that one number wearing different hats.' },
  { kind: 'figure', caption: 'The mass-action seesaw: donors pile the electron pan down to 10¹⁶ per cm³, so the hole pan rises to 2.25 × 10⁴ per cm³. The plank (n × p = 2.25 × 10²⁰) never moves, because the fulcrum is the crystal itself.', svg: m7AFig3() },
  { kind: 'para', text: 'Look at the seesaw and read both pans at once. The electron pan carries 10¹⁶ per cm³ because donors were added. The hole pan carries just 2.25 × 10⁴ per cm³, because the product must stay 2.25 × 10²⁰. Sixteen minus four: check the powers of ten yourself. The seesaw is not a metaphor here; it is the actual bookkeeping, and the fulcrum is the crystal temperature.' },
  { kind: 'derivation', title: 'Why the product stays fixed: the mass-action law', statement: 'Claim: for any silicon sample in equilibrium at temperature T, electron count n times hole count p equals nᵢ², no matter how the crystal is doped.', steps: [
    { label: 'Write each crowd from its band edge', formula: 'n = N_c\\,e^{-(E_c - E_F)/kT}, \\qquad p = N_v\\,e^{-(E_F - E_v)/kT}', explanation: 'Each crowd is a Boltzmann pinch: the effective level counts Nc and Nv times a tail that fades with the climb from the band edge to the Fermi level EF. Doping moves EF; that is its whole job.' },
    { label: 'Multiply the two crowds', formula: 'n\\,p = N_c N_v\\, e^{-(E_c - E_F)/kT}\\, e^{-(E_F - E_v)/kT} = N_c N_v\\, e^{-(E_c - E_v)/kT}', explanation: 'Watch the Fermi level walk out of the story: the EF terms sit with opposite signs and cancel exactly. The bookkeeper leaves the room, and what stays depends only on the band edges, that is, on the gap Eg = Ec − Ev.' },
    { label: 'Name the constant', formula: 'n_i^2 \\equiv N_c N_v\\, e^{-E_g/kT}', explanation: 'For the pure crystal, symmetry pins n = p = nᵢ, so the constant deserves the name nᵢ squared. It depends only on the material and the temperature — never on the doping.' },
    { label: 'Read the law both ways', formula: 'n\\,p = n_i^2 \\;\\Rightarrow\\; p = \\frac{n_i^2}{n}, \\quad n = \\frac{n_i^2}{p}', explanation: 'This is the ladder: fix one side and the other is decided. Doping sets the majority; the mass-action law delivers the minority. One division, every time.' },
  ], result: 'So np = nᵢ² holds at every doping: raise n and p must fall, raise p and n must fall, because the product is welded to the crystal and its temperature, not to us.' },
  { kind: 'example', title: 'The mass-action ladder, worked in one breath', steps: [
    'Take the register: the exam currency nᵢ = 1.5e10 per cm³ for Si at 300 K, so the plank is nᵢ² = 2.25e20.',
    'Now, the first rung: donors at N_D = 1e16 per cm³ make n ≈ 1e16, so p = 2.25e20 / 1e16 = 2.25e4 per cm³.',
    'Now, the second rung: five times the donors, N_D = 5e16, so p = 2.25e20 / 5e16 = 4.5e3 per cm³ — five times fewer holes.',
    'Now, the flipped rung: acceptors at N_A = 1e15 per cm³ make p ≈ 1e15, so n = 2.25e20 / 1e15 = 2.25e5 per cm³.',
    'Check the pattern: every rung is one division by the majority count, and every answer keeps the product at 2.25e20.',
  ], answer: 'N_D = 1e16 gives p = 2.25e4; N_D = 5e16 gives p = 4.5e3; N_A = 1e15 gives n = 2.25e5 — one plank, nᵢ² = 2.25e20, rules all three' },
  { kind: 'para', text: 'Learn the language the ladder forces on you. The crowd you doped in is called the majority carrier. The crowd the seesaw squeezed is the minority carrier. In the first rung, electrons are the majority and holes the minority; in the flipped rung the roles swap. Do not dismiss the minority as a rounding error. It is tiny, yes, but in 7.2 the whole p-n junction runs on minority carriers crossing the line. The rare swimmers run the pool.' },
]

/* ------------------------------------------------------------------ */
/* m7A body section 4 — doping: donors and acceptors                   */
/* ------------------------------------------------------------------ */
const m7Ab4: Block[] = [
  { kind: 'heading', text: 'Doping: the donor rung and the acceptor rung' },
  { kind: 'para', text: 'Here is the trick that built the information age, and it starts in a place you know: a dance floor. Every silicon atom brings four hands and every hand finds a partner, so the dance is full and nobody is free to wander. Now swap in one dancer with five hands. Four hands find partners. One hand is left waving in the air, holding nothing, free to go. That swap is called doping: adding a tiny, chosen pinch of foreign atoms to the crystal on purpose, roughly one in a million or fewer.' },
  { kind: 'para', text: 'The five-handed guest is phosphorus, and it earns the name donor. Gloss: a donor is an impurity atom with one electron more than the crystal needs, which it can give away. In the band picture, its spare electron does not sit down in the valence crowd. It waits on a little ledge just below the conduction band, called the donor level, and in silicon that ledge is 0.045 eV below Ec. Compare the ledge with the wall: the full climb is 1.12 eV, the ledge to highway hop is 0.045 eV. The guest built you a shortcut of 4 percent of the wall.' },
  { kind: 'para', text: 'The three-handed guest is boron, and it earns the name acceptor. Gloss: an acceptor is an impurity atom with one electron too few, which grabs an electron from a neighbour and leaves a hole behind. Its ledge sits just above the valence band, 0.045 eV above Ev in silicon. A valence electron hops up onto the ledge, the handshake it leaves becomes a mobile hole, and the crystal gains a movable positive rider. Donors gift electrons; acceptors manufacture holes.' },
  { kind: 'figure', caption: 'Before and after: the pure crystal holds only its heat-born pairs; after doping, the phosphorus rung sits 0.045 eV under Ec and the boron rung 0.045 eV over Ev, both drawn to scale. The rungs are the shortcuts that make carriers by the million.', svg: m7AFig2() },
  { kind: 'para', text: 'Now ask the question the picture begs: does room heat actually pay the hop? The thermal budget at 300 K is kT = 0.025852 eV. The fee is 0.045 eV. Divide: 0.025852 / 0.045 = 0.5745. Room heat carries 57 percent of the fee, and the ledge is so close to the band that the Boltzmann tail finishes the job. The upshot: at 300 K essentially every donor has donated and every acceptor has accepted. Physicists say the dopants are ionized to near completion.' },
  { kind: 'callout', tone: 'insight', title: 'Why n ≈ N_D is safe arithmetic', text: 'The 0.045 eV rung fee and the 0.025852 eV thermal budget give the ratio kT/level = 0.5745 — room heat is more than half the climb, and the exponential tail does the rest. So at 300 K you may write n ≈ N_D for a donor-doped crystal and p ≈ N_A for an acceptor-doped one, without apology. The one ditch to avoid: this near-completion is a temperature statement. Freeze the crystal toward 0 K and the donors hold their electrons; the frozen regime is real, it is just not where exam arithmetic lives.' },
  { kind: 'para', text: 'With the rungs in place, the vocabulary snaps together. Dope with donors and electrons become the majority: the sample is n-type. Dope with acceptors and holes take the majority seat: the sample is p-type. The letters n and p simply name the sign of the crowd you fed. And in every case the minority follows from the seesaw law, so one pinch of atoms plus one division paints the whole carrier picture.' },
  { kind: 'terms', items: [
    { term: 'Semiconductor', def: 'A solid whose conduction is gated by a small fixed energy fee, the band gap (Si 1.12 eV, Ge 0.72 eV): between the always-open metal and the welded-shut insulator.' },
    { term: 'Intrinsic semiconductor', def: 'The pure crystal, no added atoms; its carriers come from its own heat, n = p = nᵢ (Si published 1.0e10 per cm³, exam register 1.5e10, Ge 2.4e13 at 300 K).' },
    { term: 'Band gap', def: 'The energy fee between the valence band and the conduction band; the exam rounds Si to 1.1 eV and Ge to 0.7 eV, and the register says 1.12 and 0.72.' },
    { term: 'Doping', def: 'Adding a chosen pinch of impurity atoms (about one in a million) to set the carrier crowds on purpose; the crystal trick that turns sand into devices.' },
    { term: 'Donor', def: 'A five-hand impurity such as phosphorus: its spare electron waits 0.045 eV below Ec and hops up at room heat, giving conduction electrons (n-type).' },
    { term: 'Acceptor', def: 'A three-hand impurity such as boron: its ledge sits 0.045 eV above Ev, it captures a valence electron and leaves a mobile hole (p-type).' },
    { term: 'Majority and minority carriers', def: 'The doped-in crowd (n ≈ N_D or p ≈ N_A) and the squeezed crowd the seesaw delivers (p = nᵢ²/n or n = nᵢ²/p); both matter, the minority runs 7.2.' },
    { term: 'Mass-action law', def: 'The fixed plank: np = nᵢ² at equilibrium; for Si on the exam register, nᵢ² = 2.25e20 per cm⁶, whatever the doping.' },
  ] },
]

/* ------------------------------------------------------------------ */
/* m7A body section 5 — the conductivity ledger                        */
/* ------------------------------------------------------------------ */
const m7Ab5: Block[] = [
  { kind: 'heading', text: 'The conductivity ledger: counting the crowd and their stride' },
  { kind: 'para', text: 'Carriers exist; now make them earn wages. Picture a long corridor. The flow of walkers depends on two dials: how many walkers there are, and how fast each one moves when a breeze pushes them. Electricity plays the same game. The count dial is n and p. The stride dial is the mobility, written µ. Gloss: mobility is how easily a carrier drifts through the crystal when an electric field tugs it, measured in cm² per volt-second.' },
  { kind: 'para', text: 'Silicon has a firm mobility register: electrons drift with µₙ = 1350 cm²/V·s and holes with µₚ = 480 cm²/V·s. Divide: 1350 / 480 = 2.8125. An electron strides about 2.8 times easier than a hole. Why? The hole is not a particle at all; it is a missing handshake that moves by neighbours shuffling into it, and that relay race is slower than one rider running free. Keep the 2.8 in your pocket: it explains why n-type samples conduct better than p-type samples at the same doping.' },
  { kind: 'equation', latex: '\\sigma = e\\,(n\\mu_n + p\\mu_p)', note: 'Conductivity = charge e (1.602176634e-19 C) times each crowd times its stride. With n, p in per cm³ and µ in cm²/V·s, σ comes out in (Ω·cm)⁻¹. Resistivity is the flip side: ρ = 1/σ.' },
  { kind: 'example', title: 'The full ledger at N_D = 1e16 per cm³', steps: [
    'Take the majority: donors at N_D = 1e16 per cm³ are ionized at 300 K, so n ≈ 1e16.',
    'Now, the minority from the seesaw: p = nᵢ²/n = 2.25e20 / 1e16 = 2.25e4 per cm³.',
    'Now, the electron share: e·n·µₙ = 1.602176634e-19 × 1e16 × 1350 = 2.162938 (Ω·cm)⁻¹ to six figures.',
    'Now, the hole share: e·p·µₚ = 1.602176634e-19 × 2.25e4 × 480 ≈ 1.7e-12 (Ω·cm)⁻¹ — vanishingly small against the electron share.',
    'So, the total: σ = e(nµₙ + pµₚ) = 2.162938 (Ω·cm)⁻¹, and the flip side is ρ = 1/σ = 0.462334 Ω·cm.',
    'Check the bookkeeping: the hole term changes nothing at six decimal places — yet you must write it, because the examiner is grading the habit.',
  ], answer: 'σ = 2.162938 (Ω·cm)⁻¹ and ρ = 0.462334 Ω·cm at N_D = 1e16 per cm³, µₙ = 1350, µₚ = 480' },
  { kind: 'para', text: 'That ledger is the exam question, verbatim, in three parts: find the minority, add the two shares, flip for the resistivity. Notice what carried the day: not the fee, not the gap, but the crowd. One doping step of 1e16 per cm³ multiplied the conductivity by roughly half a million over the pure crystal. To see that leap honestly, put the three conductivities on one ladder and let the log scale do the squashing.' },
  { kind: 'para', text: 'The pure crystal first. Its conductivity is σᵢ = e·nᵢ(µₙ + µₚ) = 1.602176634e-19 × 1.5e10 × 1830 = 4.3979749e-6 (Ω·cm)⁻¹. Flip it: ρᵢ = 227377.4 Ω·cm, the famous 2.3e5 register. A one-centimetre cube of pure silicon at room temperature is, for practical purposes, an insulator with delusions. Then drop in the 1e16 donors: ρ crashes from 227377.4 to 0.462334 Ω·cm. Same crystal, one pinch of atoms, half a million times more conductive.' },
  { kind: 'figure', caption: 'The conductivity ladder: copper nearly fills the bar, the doped crystal reaches about half, and the pure crystal is a sliver — bar lengths follow the log of σ, while every printed label stays the honest engine value.', svg: m7AFig4() },
  { kind: 'para', text: 'Now put copper on the same ladder to keep your feet on the ground. Copper conducts with σ = 5.96e5 (Ω·cm)⁻¹, so its resistivity is 1.677852e-6 Ω·cm, which the figure rounds to 1.7e-6. Divide it out: copper carries 275551 times better than our doped silicon, and about 1.36e11 times better than the pure crystal. Even doped, silicon is nowhere near a metal. And that is exactly the point: a metal has one personality, but silicon has a dial. Layers that block, layers that pass, layers that block only from one side — the dial is what devices are made of.' },
  { kind: 'list', marker: 'roman', items: [
    'Name the register first: which nᵢ does the question run on (the exam currency 1.5e10 for Si)?',
    'Fix the majority with the ionization rule: n ≈ N_D for donors, p ≈ N_A for acceptors at 300 K.',
    'Pull the minority from the plank: the mass-action law np = nᵢ² = 2.25e20 gives it in one division.',
    'Cash the two shares into σ = e(nµₙ + pµₚ) with µₙ = 1350 and µₚ = 480 cm²/V·s.',
    'Flip for the resistivity ρ = 1/σ, and check the units before you box the answer.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'The three ditches of the ledger', text: 'Ditch one: centimetres versus metres. This register lives in per cm³ and cm²/V·s, and it pays in (Ω·cm)⁻¹; convert before mixing in SI-only numbers. Ditch two: swapped mobilities. µₙ = 1350 rides electrons and µₚ = 480 rides holes; pairing each crowd with the wrong stride flips your answer by 2.8125. Ditch three: σ quoted where ρ was asked. The pair 2.162938 (Ω·cm)⁻¹ and 0.462334 Ω·cm is one fact in two clothes; a paper asking resistivity wants the flip, and writing the conductivity loses the mark.' },
]

/* ------------------------------------------------------------------ */
/* m7A body section 6 — the exam register and the history              */
/* ------------------------------------------------------------------ */
const m7Ab6: Block[] = [
  { kind: 'heading', text: 'The exam register: where this lesson lives in the papers' },
  { kind: 'para', text: 'Both big syllabi, JEE Main and NEET, carry a unit called Semiconductor Electronics, and this lesson is its base camp. The question bank, year after year, asks the same four moves: spot the donor or acceptor from the element and its hands; pull the minority from np = nᵢ²; rank conductivities with the mobility register; and catch the trap where σ and ρ are swapped. Master the four moves here and the rest of the unit is a victory lap.' },
  { kind: 'para', text: 'The numbers the papers love are all on the table now: the gaps 1.12 and 0.72 eV (or their 1.1 and 0.7 exam roundings), the registers 1.0e10, 1.5e10 and 2.4e13 per cm³, the plank 2.25e20, the rungs 0.045 eV, the ratio 0.5745, the mobilities 1350 and 480, the ledger pair 2.162938 and 0.462334, the intrinsic 227377.4 Ω·cm, the copper 275551. Every one of them traces back to the engine in this chapter. None of them needs memorizing twice.' },
  { kind: 'callout', tone: 'exam', title: 'The JEE and NEET register for 7.1', text: 'Expect four question shapes. Shape one: identify the dopant — phosphorus and friends with five outer electrons are donors, boron and friends with three are acceptors. Shape two: minority arithmetic — with nᵢ² = 2.25e20, one division from N_D or N_A; check that the paper states (or implies) the 1.5e10 register. Shape three: conductivity — σ = e(nµₙ + pµₚ) with the 1350/480 register, then ρ = 1/σ. Shape four: the honesty trap — the naive frozen-gap formula undershoots nᵢ by about 33 percent because the true gap shrinks with temperature; quoting the register the paper uses is the craft. Marks die in the ditches named in this lesson: mixed registers, swapped mobilities, σ for ρ.' },
  { kind: 'para', text: 'Close with the birthday. In December 1947, at Bell Labs, the first transistor was demonstrated — a point-contact device built on a doped germanium crystal. The pinch of dopants in a sliver of semiconductor amplified a signal, and the world changed gear. In 1956 the Nobel Prize in Physics went to the three men behind it. Every lesson in this chapter, from the junction to the configurations, is a walk through what those researchers unlocked: control of the fee, control of the crowd, control of the current.' },
  { kind: 'callout', tone: 'historical', title: '1947: the pinch that ran the world', text: 'The transistor was demonstrated in 1947 on doped germanium, and the 1956 Nobel Prize crowned the discovery. Notice what made it possible: not a new element, but a new control over an old one. Doping turned silicon and germanium from curiosities into programmable matter — the same crystal blocking or conducting depending on a pinch of atoms laid down by design. The 2020s chip on your desk is still this lesson, repeated a billion times at smaller scale: donors here, acceptors there, rungs 0.045 eV tall, seesaws balanced at nᵢ².' },
  { kind: 'formula', name: 'The mass-action law', latex: 'n\\,p = n_i^2', note: 'The fixed plank at equilibrium. For Si on the exam register: nᵢ = 1.5e10 per cm³, so nᵢ² = 2.25e20 per cm⁶. One division delivers the minority from the majority.' },
  { kind: 'formula', name: 'The conductivity law', latex: '\\sigma = e\\,(n\\mu_n + p\\mu_p), \\qquad \\rho = \\frac{1}{\\sigma}', note: 'e = 1.602176634e-19 C; the Si mobility register µₙ = 1350, µₚ = 480 cm²/V·s; with densities in per cm³, σ lands in (Ω·cm)⁻¹.' },
  { kind: 'formula', name: 'The ionization ratio', latex: '\\frac{kT}{\\text{level}} = \\frac{0.025852\\ \\text{eV}}{0.045\\ \\text{eV}} = 0.5745', note: 'kT at 300 K is 0.025852 eV (V_T = 25.852 mV); against the 0.045 eV rung fee it means donors and acceptors are ionized to near completion — n ≈ N_D, p ≈ N_A.' },
  { kind: 'formula', name: 'The intrinsic registers (Si, 300 K)', latex: 'n_i = 1.5\\times 10^{10}\\ \\text{cm}^{-3}, \\quad \\sigma_i = 4.3979749\\times 10^{-6}\\ (\\Omega\\cdot\\text{cm})^{-1}, \\quad \\rho_i = 227377.4\\ \\Omega\\cdot\\text{cm}', note: 'The exam currency and its conductivity consequences; the published register says 1.0e10 and the naive frozen-gap formula gives 6.676e9 (about 33 percent low). Ge: nᵢ = 2.4e13 per cm³.' },
]

/* ------------------------------------------------------------------ */
/* m7A solution figures (exactly 3, on 3 distinct questions)           */
/* ------------------------------------------------------------------ */

/* S1 — the seesaw at N_D = 1e16 (rides the L2 mass-action question) */
const m7ASol1 = (): string => {
  return m7Asvg(660, 280, 'The seesaw that answers the question: donors set n to ten to the sixteen, the plank stays at 2.25e20, so p reads 2.25 times ten to the four per cm3', [
    m7Atxt(330, 26, 'The balance that answers it: n = 10¹⁶, so p = 2.25 × 10⁴', 14.5, m7Apal.greenInk, 'middle', '700'),
    m7Atri(330, 172, 110, 56, m7Apal.panel, m7Apal.green),
    m7Aline(140, 190, 520, 146, m7Apal.greenInk, 3),
    m7Aline(170, 194, 170, 226, m7Apal.amber, 2),
    m7Arect(110, 226, 120, 44, m7Apal.panel2, m7Apal.amber, 2, 6),
    m7Atxt(170, 245, 'n = 10¹⁶ per cm³', 12, m7Apal.greenInk, 'middle', '700'),
    m7Atxt(170, 262, 'the donors set this pan', 11, m7Apal.ink, 'middle', '600'),
    m7Aline(490, 150, 490, 182, m7Apal.teal, 2),
    m7Arect(430, 182, 120, 44, m7Apal.panel, m7Apal.teal, 2, 6),
    m7Atxt(490, 201, 'p = 2.25 × 10⁴ per cm³', 12, m7Apal.tealInk, 'middle', '700'),
    m7Atxt(490, 218, 'the plank delivers this pan', 11, m7Apal.ink, 'middle', '600'),
    m7Atxt(330, 124, 'one division on the plank: p = 2.25 × 10²⁰ / 10¹⁶', 12.5, m7Apal.orange, 'middle', '700'),
    m7Atxt(330, 262, 'the check: 10¹⁶ × 2.25 × 10⁴ = 2.25 × 10²⁰ = nᵢ², the product holds', 11.5, m7Apal.tealInk, 'middle', '600'),
  ])
}

/* S2 — the conductivity ledger bar (rides the L3 conductivity question) */
const m7ASol2 = (): string => {
  return m7Asvg(680, 240, 'The conductivity ledger at donor doping ten to the sixteen: the electron share fills the bar at 2.162938 and the hole share is a fat drawn sliver', [
    m7Atxt(340, 26, 'The conductivity ledger at N_D = 10¹⁶ per cm³', 14.5, m7Apal.greenInk, 'middle', '700'),
    m7Arect(40, 70, 556, 44, m7Apal.panel, m7Apal.green, 2, 5),
    m7Atxt(318, 97, 'electron share: e n µₙ ≈ 2.162938 (Ω·cm)⁻¹', 12.5, m7Apal.greenInk, 'middle', '700'),
    m7Arect(596, 70, 8, 44, m7Apal.red, m7Apal.red, 1.6, 2),
    m7Atxt(600, 136, 'hole share: drawn fat; true width ≈ 1.7 × 10⁻¹² of the ledger', 11, m7Apal.red, 'middle', '600'),
    m7Aarrow(604, 76, 648, 76, m7Apal.teal, 2),
    m7Atxt(340, 172, 'σ = 2.162938 (Ω·cm)⁻¹  →  ρ = 1/σ = 0.462334 Ω·cm', 13, m7Apal.orange, 'middle', '700'),
    m7Atxt(340, 206, 'the stride µₙ = 1350 did the work; the count 10¹⁶ set the scale', 11.5, m7Apal.tealInk, 'middle', '600'),
  ])
}

/* S3 — the copper contrast (rides the L5 exam-style question) */
const m7ASol3 = (): string => {
  return m7Asvg(680, 290, 'The copper contrast: the doped crystal resists 0.462334 ohm cm while copper resists about 1.7e-6 ohm cm, a 275551 fold conductivity gap', [
    m7Atxt(340, 26, 'The copper contrast: 275551× the doped crystal', 14.5, m7Apal.greenInk, 'middle', '700'),
    m7Arect(40, 60, 328, 36, m7Apal.panel, m7Apal.green, 2, 5),
    m7Atxt(204, 83, 'doped Si: ρ = 0.462334 Ω·cm', 12, m7Apal.greenInk, 'middle', '700'),
    m7Arect(40, 150, 472, 36, m7Apal.panel2, m7Apal.orange, 2, 5),
    m7Atxt(276, 173, 'copper: ρ = 1.7 × 10⁻⁶ Ω·cm (1.677852 × 10⁻⁶ rounded)', 12, m7Apal.orange, 'middle', '700'),
    m7Aarrow(368, 78, 512, 150, m7Apal.teal, 2.2),
    m7Atxt(470, 120, '× 275551 conductivity', 12, m7Apal.tealInk, 'middle', '700'),
    m7Atxt(340, 232, '5.96 × 10⁵ / 2.162938 = 275551 — the metal still wins by six orders of ten', 12, m7Apal.greenInk, 'middle', '700'),
    m7Atxt(340, 260, 'yet only the semiconductor offers the dial from 227377.4 down to 0.462334 Ω·cm', 11.5, m7Apal.tealInk, 'middle', '600'),
  ])
}

/* ------------------------------------------------------------------ */
/* m7A quiz (pinned key [2,4,0,1,0]) — LAST content block before the   */
/* exercises; the pinned index always holds the semantically correct   */
/* option and `answer` points at that same index                       */
/* ------------------------------------------------------------------ */
const m7Ab7: Block[] = [
  { kind: 'quiz', title: 'Check your grip on the carriers', items: [
    {
      q: 'Phosphorus is doped into silicon. In the band picture at 300 K, what does each phosphorus guest become?',
      options: [
        'An acceptor: it grabs an electron from the valence band and manufactures extra holes',
        'A neutral impurity: its extra electron stays parked and never joins the conduction crowd',
        'A donor: its spare electron waits 0.045 eV below Ec and hops up, making electrons the majority',
        'A trap: it catches electrons and holes in pairs and slows the crystal down',
        'A donor whose extra electron immediately turns into a second hole inside the gap',
      ],
      answer: 2,
      explain: 'Phosphorus brings five outer hands where silicon needs four, so it is a donor: the spare electron sits on a rung 0.045 eV under Ec and room heat (kT = 0.025852 eV, which is 0.5745 of that fee) pops it into the conduction band, so n ≈ N_D. Option 0 describes boron, the three-handed acceptor; option 1 denies the donation, which the 0.5745 ratio refutes; option 3 invents a trap that plays no role in this lesson; option 4 mangles the story — a donor makes an electron, and holes come only from the mass-action seesaw p = nᵢ²/n.',
    },
    {
      q: 'A Si sample at 300 K carries donors at N_D = 5e16 per cm³. Using the textbook register nᵢ = 1.5e10 per cm³, the hole density p is closest to which value?',
      options: [
        '5e16 per cm³ (the donor count handed back as the hole count)',
        '2.25e20 per cm³ (nᵢ² quoted raw, the division never done)',
        '2.25e4 per cm³ (the minority of a 1e16 sample, not this one)',
        '1.5e10 per cm³ (the intrinsic register quoted as if doping did nothing)',
        '4.5e3 per cm³',
      ],
      answer: 4,
      explain: 'The plank is np = nᵢ² = 2.25e20 per cm⁶ and the majority is n ≈ N_D = 5e16, so p = 2.25e20 / 5e16 = 4.5e3 per cm³. Option 0 confuses majority with minority; option 1 forgets to divide; option 2 is the answer for N_D = 1e16 — five times too big here; option 3 quotes the intrinsic crystal, ignoring the doping entirely. Five times the donors, five times fewer holes: 4.5e3 it is.',
    },
    {
      q: 'For the donor-doped Si sample with n ≈ 1e16 per cm³ (µₙ = 1350, µₚ = 480 cm²/V·s), the resistivity ρ is closest to which value?',
      options: [
        '0.462334 Ω·cm',
        '227377.4 Ω·cm (the intrinsic register)',
        '2.162938 Ω·cm (the conductivity wearing resistivity units)',
        '1.7e-6 Ω·cm (copper, not silicon)',
        '2.25e20 Ω·cm (the mass-action plank quoted as a resistivity)',
      ],
      answer: 0,
      explain: 'Run the ledger: σ = e(nµₙ + pµₚ) = 1.602176634e-19 × (1e16 × 1350 + 2.25e4 × 480) = 2.162938 (Ω·cm)⁻¹, then flip: ρ = 1/σ = 0.462334 Ω·cm. Option 1 is the pure crystal, 227377.4 Ω·cm — no donors were added there; option 2 quotes σ with ρ units, the classic swap the ledger warns about; option 3 belongs to copper (1.677852e-6 rounded); option 4 misquotes the plank nᵢ² = 2.25e20 as an ohmic quantity.',
    },
    {
      q: 'At 300 K, kT = 0.025852 eV and the phosphorus donor rung sits 0.045 eV below the conduction band edge. What follows for the crystal?',
      options: [
        'The donors stay seated on their rungs: ionization needs far more heat than rooms provide',
        'kT covers more than half the 0.045 eV fee, so donors ionize almost completely and n ≈ N_D',
        'The donor level actually sits above Ec, so electrons fall down onto it',
        'Each donation costs the full 1.12 eV gap, so donors are as stubborn as bonds',
        'Ionization completes only near 1000 K, so n is far below N_D at room temperature',
      ],
      answer: 1,
      explain: 'Divide the budget by the fee: kT/level = 0.025852 / 0.045 = 0.5745 — room heat already carries 57 percent of the climb and the Boltzmann tail finishes it, so at 300 K the donation is done and n ≈ N_D. Option 0 describes the frozen regime, which belongs near 0 K, not 300 K; option 3 forgets the whole point of the shortcut rung inside the gap; option 2 reverses the geometry, the rung is BELOW Ec; option 4 is defeated by the 0.5745 ratio itself.',
    },
    {
      q: 'Which statement about silicon\'s intrinsic carrier counts is the honest one?',
      options: [
        'The published register is 1.0e10 per cm³, exam arithmetic runs on the 1.5e10 register, and the naive frozen-gap formula lands at 6.676e9 — about 33 percent low',
        'The registers disagree so badly that none of them may be used in arithmetic; only fresh measurements work',
        'The naive formula with the gap frozen at 1.12 eV reproduces the published register exactly',
        'Germanium has a smaller intrinsic count than silicon because its gap is smaller',
        'Doping a crystal raises its nᵢ, since more atoms inside mean more heat-born pairs',
      ],
      answer: 0,
      explain: 'Three registers, three jobs: the naive √(NcNv)·exp(−Eg/2kT) with Eg frozen at 1.12 eV gives 6.6759e9 (prose 6.676e9), about 33 percent under the published 1.0e10 because the real gap shrinks with temperature; and the exam currency is 1.5e10 with its friendly square 2.25e20. Option 1 surrenders arithmetic no one surrendered; option 2 is exactly the failure the honesty beat names; option 3 has the fee backwards — a smaller gap means a BIGGER nᵢ, and Ge runs 2.4e13, some 2400 times Si on the published register; option 4 breaks the definition, nᵢ belongs to the pure crystal and doping never touches it.',
    },
  ] },
]

/* ------------------------------------------------------------------ */
/* m7A exercises — 15 questions, L1:2 L2:3 L3:3 L4:3 L5:2 L6:2,        */
/* >= 4 exam-style, exactly 3 solution figures on 3 distinct questions */
/* ------------------------------------------------------------------ */
const m7Ab8: Block[] = [
  { kind: 'exercises', title: 'The carrier yardstick', sets: [
    { level: 'L1', questions: [
      {
        q: 'In one breath: what does doping buy you that pure heat cannot, and why is a pinch of atoms enough to change everything?',
        solution: [
          'Sol. Split the two carrier factories apart.',
          'Take the pure crystal: heat must pay the full 1.12 eV gap to free an electron, so the crowd is only nᵢ = 1.5e10 per cm³ on the exam register.',
          'Now, the doped crystal: a donor builds a rung 0.045 eV below Ec — a shortcut of about 4 percent of the wall — and kT = 0.025852 eV already covers 0.5745 of that fee.',
          'Now, the reach: every ionized guest hands the highway one carrier on demand, and the mass-action seesaw np = nᵢ² delivers the opposite crowd in one division.',
          'Check the control: you choose the crowd (donors for n, acceptors for p) and the plank keeps the product — that is a dial, which heat never offers.',
          'Hence doping buys control: carriers at a 0.045 eV rung fee instead of a 1.12 eV wall, with the minority still owed to nᵢ² = 2.25e20.',
        ],
        answer: 'doping buys control: a 0.045 eV rung feeds carriers that heat alone must pay 1.12 eV for, and np = nᵢ² hands you the minority',
      },
      {
        q: 'Why is the intrinsic carrier crowd in pure silicon so tiny at room temperature? Walk it through with the fee, the thermal budget, and the register numbers.',
        solution: [
          'Sol. Stack the fee against the heat budget.',
          'Take the fee: freeing one electron from a bond and lifting it over the gap costs 1.12 eV in Si (the exam rounding is 1.1).',
          'Now, the budget: kT at 300 K is just 0.025852 eV — about 2.3 percent of the fee.',
          'So, the Boltzmann tail: only an exponentially small fraction of electrons ever holds that much energy, and pairs appear only where the tail still reaches — n = p = nᵢ.',
          'Now, the registers: the published count is 1.0e10 per cm³, the exam currency 1.5e10 — a crowd of swimmers so thin the crystal acts nearly insulating (ρᵢ = 227377.4 Ω·cm).',
          'Check the contrast: a donor rung charges 0.045 eV, about 4 percent of the wall, which is why one pinch of guests outdoes all the heat in the room.',
          'Hence the tiny crowd: a 1.12 eV wall against a 0.025852 eV budget leaves nᵢ at 1.5e10 per cm³ (1.0e10 published).',
        ],
        answer: 'the 1.12 eV gap dwarfs kT = 0.025852 eV (about 2.3 percent of the fee), so only the Boltzmann tail pays: nᵢ = 1.5e10 exam register, 1.0e10 published',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'A silicon sample at 300 K is doped with donors at N_D = 1e16 per cm³ (exam register nᵢ = 1.5e10). Find the hole density p.',
        solution: [
          'Sol. Set the majority, then divide on the plank.',
          'Take the majority: the donors ionize at 300 K (kT/level = 0.5745), so n ≈ N_D = 1e16 per cm³.',
          'Now, the plank: the mass-action law says np = nᵢ² = (1.5e10)² = 2.25e20 per cm⁶.',
          'Now, the division: p = 2.25e20 / 1e16 = 2.25e4 per cm³.',
          'Check the seesaw: 1e16 × 2.25e4 = 2.25e20 — the product holds, so the read is honest.',
          'Hence p = 2.25e4 per cm³: the hole pan sits twelve powers of ten under the electron pan.',
        ],
        answer: 'p = 2.25e4 per cm³ (np = 2.25e20 with n ≈ N_D = 1e16)',
        figures: [{ svg: m7ASol1(), caption: 'The solution picture: the seesaw at work — donors set n = 10¹⁶ per cm³, the plank np = 2.25 × 10²⁰ stays put, and the hole pan reads 2.25 × 10⁴ per cm³.' }],
      },
      {
        q: 'exam-style (JEE Main register): Five times the donors. With N_D = 5e16 per cm³ in Si at 300 K on the 1.5e10 register, compute the hole density and say how it compares with the 2.25e4 of a 1e16 sample.',
        solution: [
          'Sol. Divide the same plank by the bigger crowd.',
          'Take the majority: n ≈ N_D = 5e16 per cm³, ionized at 300 K like every rung in this register.',
          'Now, the plank: np = nᵢ² = 2.25e20 per cm⁶, unchanged by the doping.',
          'Now, the division: p = 2.25e20 / 5e16 = 4.5e3 per cm³.',
          'Check the compare: 2.25e4 / 4.5e3 = 5 — five times the donors, one fifth the holes, the product constant.',
          'Hence p = 4.5e3 per cm³: every extra donor sinks the hole pan fivefold.',
        ],
        answer: 'p = 4.5e3 per cm³ — five times the donors, one fifth the holes of the 1e16 sample, the plank 2.25e20 unmoved',
      },
      {
        q: 'exam-style (NEET register): The sample is flipped: acceptors at N_A = 1e15 per cm³ in Si at 300 K. Find the electron density n and name the majority and minority carriers.',
        solution: [
          'Sol. Flip the seesaw: holes take the big pan.',
          'Take the majority: acceptors ionize at 300 K (the 0.045 eV rung above Ev, kT/level = 0.5745), so p ≈ N_A = 1e15 per cm³.',
          'Now, the plank: np = nᵢ² = 2.25e20 per cm⁶ still.',
          'Now, the division: n = 2.25e20 / 1e15 = 2.25e5 per cm³.',
          'Now, the naming: holes are the majority and the sample is p-type; electrons are the minority.',
          'Hence n = 2.25e5 per cm³ — the rare swimmers again, the very crowd that will cross the junction in 7.2.',
        ],
        answer: 'n = 2.25e5 per cm³; holes are the majority (p-type), electrons the minority',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'The donor-doped Si sample at 300 K carries n ≈ 1e16 per cm³ (so p = 2.25e4 per cm³). With µₙ = 1350 and µₚ = 480 cm²/V·s, compute σ and ρ, and state which share did the work.',
        solution: [
          'Sol. Add the two shares, then flip the total.',
          'Take the electron share: e·n·µₙ = 1.602176634e-19 × 1e16 × 1350 = 2.162938 (Ω·cm)⁻¹.',
          'Now, the hole share: e·p·µₚ = 1.602176634e-19 × 2.25e4 × 480 ≈ 1.7e-12 (Ω·cm)⁻¹ — vanishingly small.',
          'Now, the total: σ = e(nµₙ + pµₚ) = 2.162938 (Ω·cm)⁻¹, the hole term invisible at six decimals.',
          'Now, the flip: ρ = 1/σ = 0.462334 Ω·cm.',
          'Check the habit: write the hole term anyway — the examiner grades the full ledger, not just the lucky share.',
          'Hence σ = 2.162938 (Ω·cm)⁻¹ and ρ = 0.462334 Ω·cm: the electron stride carried the ledger.',
        ],
        answer: 'σ = 2.162938 (Ω·cm)⁻¹, ρ = 0.462334 Ω·cm — the electron share did the work; the hole share is ≈ 1.7e-12 (Ω·cm)⁻¹',
        figures: [{ svg: m7ASol2(), caption: 'The solution picture: the conductivity ledger at N_D = 10¹⁶ per cm³ — the electron share fills the bar at 2.162938 (Ω·cm)⁻¹ and the hole share is drawn fat, though its true width is microscopic.' }],
      },
      {
        q: 'exam-style (JEE Main register): Intrinsic silicon at 300 K. Compute σᵢ from nᵢ = 1.5e10 per cm³ and the mobility register, then the resistivity, and say what the pure crystal behaves like.',
        solution: [
          'Sol. Both crowds ride at once: n = p = nᵢ.',
          'Take the register: nᵢ = 1.5e10 per cm³, µₙ = 1350, µₚ = 480 cm²/V·s.',
          'Now, the stride sum: µₙ + µₚ = 1830 cm²/V·s.',
          'Now, the cash: σᵢ = e·nᵢ(µₙ + µₚ) = 1.602176634e-19 × 1.5e10 × 1830 = 4.3979749e-6 (Ω·cm)⁻¹.',
          'Now, the flip: ρᵢ = 1/σᵢ = 227377.4 Ω·cm — the famous 2.3e5 register.',
          'Hence σᵢ = 4.3979749e-6 (Ω·cm)⁻¹ and ρᵢ = 227377.4 Ω·cm: the pure crystal behaves like an insulator with delusions.',
        ],
        answer: 'σᵢ = 4.3979749e-6 (Ω·cm)⁻¹, ρᵢ = 227377.4 Ω·cm (≈ 2.3e5): practically an insulator',
      },
      {
        q: 'The same doped crystal next to the pure one: ρ = 0.462334 Ω·cm against ρᵢ = 227377.4 Ω·cm. Compute the factor the one doping step bought, and verify it through both doors (resistivities and conductivities).',
        solution: [
          'Sol. Divide the comparison twice: once by ρ, once by σ.',
          'Take the resistivity door: 227377.4 / 0.462334 = 491803.3 — call it about 492,000.',
          'Now, the conductivity door: 2.162938 / 4.3979749e-6 = 491803.3 — the same factor, as it must be, since ρ = 1/σ point for point.',
          'Now, the read: one pinch of donors multiplied the conduction by about half a million.',
          'Check the physics: the crystal changed by roughly one guest atom per million host atoms, yet ρ crashed from 227377.4 to 0.462334 Ω·cm — the dial, not the material, moved.',
          'Hence the factor is about 492,000, and both doors agree to the digit.',
        ],
        answer: 'about 492,000× (227377.4 / 0.462334 = 2.162938 / 4.3979749e-6 = 491803.3) — both doors agree',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'exam-style (board register): Three textbooks quote silicon\'s intrinsic carriers as 6.676e9, 1.0e10 and 1.5e10 per cm³. Sort the registers — which is the naive formula, which is the published one, which is the exam currency — and state the rule for which to use in a given problem.',
        solution: [
          'Sol. Name each register by its maker.',
          'Take the naive one: 6.676e9 per cm³ — the frozen-gap formula √(NcNv)·exp(−Eg/2kT) with Eg held at 1.12 eV; it lands about 33 percent low because the true gap shrinks with temperature.',
          'Now, the published one: 1.0e10 per cm³ — the careful measured register (Misiakos and Green).',
          'Now, the exam one: 1.5e10 per cm³ — 1.5 times the published register, the currency the arithmetic runs on, with the friendly plank 2.25e20.',
          'Check the rule: run your arithmetic on the register the paper states; if it says 1.5e10, divide 2.25e20 — and never blend registers mid-solution.',
          'Hence: 6.676e9 naive, 1.0e10 published, 1.5e10 exam — three registers, one crystal, and the paper picks the pair.',
        ],
        answer: '6.676e9 = naive frozen-gap formula (about 33 percent low); 1.0e10 = published register (Misiakos/Green); 1.5e10 = exam currency with plank 2.25e20 — use whatever register the paper states',
      },
      {
        q: 'A phosphorus guest sits in silicon. Its donor level lies 0.045 eV below Ec, while the full gap is 1.12 eV. Express the rung fee as a fraction of the wall, and explain why the guest built a shortcut rather than a second highway.',
        solution: [
          'Sol. Compare the two vertical distances.',
          'Take the wall: from the valence band to the conduction band costs 1.12 eV (the exam rounding is 1.1).',
          'Now, the rung: the spare electron waits 0.045 eV below Ec, so the hop it must make is 0.045 eV.',
          'Now, the fraction: 0.045 / 1.12 = 0.0402 — the rung fee is about 4 percent of the wall.',
          'Check the band picture: the donor level is a ledge INSIDE the gap, not a new band; the guest borrowed the existing highway and parked one short hop beneath it.',
          'Hence the shortcut: 0.045 eV against 1.12 eV — 4 percent of the climb, which is how one pinch of guests outdoes the room\'s heat.',
        ],
        answer: 'the rung fee is 0.045/1.12 = 0.0402 — about 4 percent of the 1.12 eV wall — a ledge inside the gap, not a new band',
      },
      {
        q: 'Room heat at 300 K carries the budget kT = 0.025852 eV against the 0.045 eV rung fee. Compute kT/level, state the ionization conclusion, and name the condition where that conclusion fails.',
        solution: [
          'Sol. Divide the budget by the fee, then read the verdict.',
          'Take the ratio: kT/level = 0.025852 / 0.045 = 0.5745.',
          'Now, the verdict: room heat is more than half the fee and the Boltzmann tail finishes the climb, so donors and acceptors are ionized to near completion at 300 K.',
          'Now, the bookkeeping: n ≈ N_D for donor doping and p ≈ N_A for acceptor doping — safe arithmetic at this temperature.',
          'Check the edge: cool the crystal toward 0 K and kT collapses toward nothing; the guests hold their electrons — the frozen regime.',
          'Hence 0.5745 buys near-complete ionization at 300 K, and the regime flips only in the deep cold.',
        ],
        answer: 'kT/level = 0.025852/0.045 = 0.5745 → near-complete ionization at 300 K (n ≈ N_D, p ≈ N_A); it fails toward 0 K, the frozen regime',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): Copper conducts with σ = 5.96e5 (Ω·cm)⁻¹. Against this lesson\'s N_D = 1e16 silicon sample (σ = 2.162938 (Ω·cm)⁻¹), compute how many times better copper carries, and quote both resistivities.',
        solution: [
          'Sol. Divide the conductivities, then flip each for ρ.',
          'Take the ratio: 5.96e5 / 2.162938 = 275551 — copper carries 275551 times better than the doped crystal.',
          'Now, the silicon flip: ρ = 1/2.162938 = 0.462334 Ω·cm.',
          'Now, the copper flip: ρ = 1/5.96e5 = 1.677852e-6 Ω·cm, quoted as 1.7e-6 in short figures.',
          'Check the scale: six orders of magnitude still separate the metal from the doped crystal — and the crystal, unlike the metal, also knows how to be 227377.4 Ω·cm when the donors leave.',
          'Hence 275551×, with ρ = 0.462334 Ω·cm against 1.7e-6 Ω·cm: the metal conducts, the semiconductor obeys.',
        ],
        answer: '275551× (5.96e5 / 2.162938); ρ = 0.462334 Ω·cm for the doped Si against 1.677852e-6 Ω·cm (quoted 1.7e-6) for copper',
        figures: [{ svg: m7ASol3(), caption: 'The solution picture: the copper contrast — the doped crystal at 0.462334 Ω·cm against copper at 1.7 × 10⁻⁶ Ω·cm, a 275551× conductivity gap that keeps metals and semiconductors in different jobs.' }],
      },
      {
        q: 'exam-style (NEET register): Germanium\'s intrinsic register is 2.4e13 per cm³ against silicon\'s 1.0e10. Compare the two pools, name the fee difference that explains the gap, and say which crystal the 7.2 junction would rather build from.',
        solution: [
          'Sol. Divide the pools, then bill the fees.',
          'Take the ratio: 2.4e13 / 1.0e10 = 2400 — germanium\'s pure pool is 2400 times busier than silicon\'s on the published register (1600 times on the 1.5e10 textbook register).',
          'Now, the fee bill: Ge charges 0.72 eV where Si charges 1.12 eV; the smaller fee is exponentially easier for room heat to pay.',
          'Now, the consequence: a busier intrinsic pool means more heat-born leakage, so the p-n junction of 7.2 prefers the emptier pool.',
          'Check the register habit: quote the comparison on one register at a time — 2400 on 1.0e10, 1600 on 1.5e10 — never blend.',
          'Hence Ge runs 2400× the carriers because 0.72 < 1.12 eV, and silicon\'s quieter pool is why the junction era chose silicon.',
        ],
        answer: '2.4e13 / 1.0e10 = 2400× (1600× on the textbook register); the 0.72 eV vs 1.12 eV fee explains it, and silicon\'s emptier pool wins for junctions',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Research move: build σ = e(nµₙ + pµₚ) from a corridor picture of drifting carriers, then walk the full ρ ladder for Si at 300 K — intrinsic, donor-doped at 1e16, and copper — quoting every resistivity on the way.',
        solution: [
          'Sol. Derive the law first, then climb the ladder.',
          'Take the corridor: current density J = charge × count × drift speed, and drift speed per field is the mobility, so J = e·n·µₙE + e·p·µₚE.',
          'Now, the ohm read: J = σE defines σ, so σ = e(nµₙ + pµₚ) — the count dial and the stride dial in one line.',
          'Now, rung one, intrinsic: n = p = 1.5e10, σᵢ = 1.602176634e-19 × 1.5e10 × 1830 = 4.3979749e-6, so ρᵢ = 227377.4 Ω·cm.',
          'Now, rung two, doped: n = 1e16 and p = 2.25e4, σ = 2.162938, so ρ = 0.462334 Ω·cm — about 492,000 times the pure rung.',
          'Now, rung three, copper: σ = 5.96e5, so ρ = 1.677852e-6 Ω·cm (quoted 1.7e-6) — 275551 times the doped rung.',
          'Check the ladder: 227377.4 → 0.462334 → 1.7e-6 Ω·cm; three rungs, one law, every digit engine-checked.',
          'Hence σ = e(nµₙ + pµₚ) with the ρ ladder 227377.4 → 0.462334 → 1.7e-6 Ω·cm.',
        ],
        answer: 'σ = e(nµₙ + pµₚ); the ρ ladder: intrinsic 227377.4 Ω·cm → doped 0.462334 → copper 1.677852e-6 (quoted 1.7e-6)',
      },
      {
        q: 'Research move: the naive formula nᵢ = √(NcNv)·exp(−Eg/2kT), fed the gap frozen at 1.12 eV, predicts 6.676e9 per cm³ — about 33 percent under the published 1.0e10. Diagnose the failure precisely: what did the formula freeze, and what does the real crystal do?',
        solution: [
          'Sol. Autopsy the formula: two inputs, one frozen.',
          'Take the shape: √(NcNv) sets the scale and exp(−Eg/2kT) sets the suppression — the exponential does nearly all the talking.',
          'Now, the freeze: the naive move holds Eg at its room-temperature value, 1.12 eV, as if the crystal never changed.',
          'Now, the reality: silicon\'s gap shrinks as the crystal warms — the temperature-dependent gap — so the true exponential suppression is gentler than the frozen one.',
          'Now, the ledger: with 1.12 eV frozen the formula lands at 6.6759e9, which is 0.66759 of the published 1.0e10 — the missing 33.2 percent is the gap shrinkage the formula never heard about.',
          'Check the fix: track Eg(T) from band-structure data and the prediction rises to the published register; the exam sidesteps the whole story by running the 1.5e10 currency.',
          'Hence the naive formula undershoots because it freezes a gap the crystal keeps moving; quote the register the paper uses and never the frozen formula\'s bare output.',
        ],
        answer: 'the formula freezes Eg at 1.12 eV; the real gap shrinks with temperature, so the exponential suppresses too hard — 6.6759e9 vs 1.0e10, about 33.2 percent low',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod7A: Lesson = {
  id: 'mod-doping-and-carriers',
  number: '7.1',
  title: 'Doping and Carriers',
  concepts: [
    'the band-gap fee: Si 1.12 eV, Ge 0.72 eV (exam roundings 1.1 and 0.7)',
    'intrinsic carrier density nᵢ: 1.0e10 published, 1.5e10 exam register, Ge 2.4e13',
    'the mass-action plank np = nᵢ² = 2.25e20 per cm⁶',
    'the donor rung: phosphorus 0.045 eV below Ec',
    'the acceptor rung: boron 0.045 eV above Ev',
    'the ionization ratio kT/level = 0.5745 at 300 K',
    'conductivity σ = e(nµₙ + pµₚ) with µₙ = 1350, µₚ = 480 cm²/V·s',
    'the ρ ladder: 227377.4 → 0.462334 → 1.7e-6 Ω·cm (copper 275551×)',
  ],
  objectives: [
    'read the band-gap fee from the three-door picture and convert between the register (1.12, 0.72 eV) and the exam roundings (1.1, 0.7 eV)',
    'sort the three nᵢ registers for Si — naive 6.676e9, published 1.0e10, exam currency 1.5e10 — and never mix them mid-problem',
    'use the mass-action plank np = nᵢ² = 2.25e20 to deliver the minority carrier from any majority count in one division',
    'justify n ≈ N_D and p ≈ N_A at 300 K from the 0.045 eV rung fee and the kT/level = 0.5745 ratio',
    'run the full conductivity ledger σ = e(nµₙ + pµₚ) to ρ = 1/σ, including the intrinsic 227377.4 Ω·cm and the copper 275551× contrast',
  ],
  prerequisites: ['mod-size-of-nuclei', 'mod-the-series-census'],
  sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [...m7Ab1, ...m7Ab2, ...m7Ab3, ...m7Ab4, ...m7Ab5, ...m7Ab6, ...m7Ab7, ...m7Ab8],
}

export { lessonMod7A }

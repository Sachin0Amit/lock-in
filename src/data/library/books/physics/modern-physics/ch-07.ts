import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 7 "Semiconductor Devices"
 * (whole-chapter 7-of-7: EXAM-GAP LANE RUN 67, 2027-01-02 - the ALL-SUBJECTS
 * rotation slot 9's physics visit continued under the v9.11 whole-book
 * cadence; the lane's own book advances from ch.6, RUN 66). Seats A (7.1),
 * D (7.4), E (7.5), F (7.6) and G (7.7) landed whole first-try; seat C
 * (7.3) died empty once and landed whole on the smaller-spec retry; seat
 * B (7.2) died empty three times and was ORCHESTRATOR DIRECT-WRITTEN on
 * the banked spec (v-mod7B 24/0 GREEN) per the run-63 empty-twice ladder.
 * Every number pinned by pin_check_mod7.py (139/139 GREEN pre-prose) from
 * CODATA-2018 + the standard semiconductor register: V_T = 25.852 mV at
 * 300 K (V_T·ln10 = 59.531 mV, the '60 mV per decade' register named);
 * the band gaps Si 1.12 eV / Ge 0.72 eV; n_i(Si) the 1.0e10 published
 * register (the naive formula's 6.676e9 honesty beat; the 1.5e10 textbook
 * register named as the exam currency); the mass-action ladders (2.25e4 /
 * 4.5e3 / 2.25e5); the conductivity ladder (sigma 2.162938 -> rho
 * 0.462334 Ohm.cm at N_D = 1e16; intrinsic 227377.4; copper 275551x); the
 * junction register (V_bi = 0.693353 V for BOTH the symmetric 1e16 x 1e16
 * and the asymmetric 1e15 x 1e17 pair — the same product law; widths
 * 0.42378 um symmetric half-each, 0.9516231 um asymmetric with the
 * 0.0099010 light-side share = 0.0094222 um; the diode reads 46.8549 at
 * 0.1 V, 1.2010370e10 at 0.6 V, the 10.18487 decade, reverse −1
 * saturation; the knees Si 0.7 / Ge 0.3); the rectifier registers
 * (V_dc/V_m 0.31831 / 0.63662; ripple 1.21 / 0.48 engine 1.2112 / 0.4834;
 * efficiency 40.6 / 81.2 percent; PIV registers; the filter ledger Vr
 * 5.0 V at V_m 10, C 100 uF, I 50 mA, f 50 Hz); the logic census (the
 * truth tables AND/OR/NAND/NOR/XOR, De Morgan both doorways, the three
 * transistor regions, the digital-logic cross-reference); the alpha-beta
 * ledger (0.990099 at beta 100; 0.995025 at 200; 49/99/39 backwards; the
 * alpha < 1 honesty); the current-gain register (I_E = I_B + I_C, the
 * 4.95 mA worked ledger, the base-fraction ladder 49/99/199, the load
 * line 10 mA / 10 V with the Q at 4 mA / 6.0 V); the special-diode
 * register (Zener Rs 290 / 345 Ohm; the LED energy ladder 1.8788 /
 * 2.2545 / 2.6383 / 1.3191 eV at 660/550/470/940 nm; the solar-cell
 * 0.62 V register).
 * Lessons: 7.1 'Doping and Carriers' (mod-doping-and-carriers, key
 * [2,4,0,1,0]); 7.2 'The p-n Junction' (mod-pn-junction, key [4,2,0,0,1]);
 * 7.3 'Rectifiers and Transistors' (mod-rectifiers-and-transistors, key
 * [2,0,0,4,1]); 7.4 'Logic Gates Previewed' (mod-logic-gates-previewed,
 * key [3,1,1,2,4]); 7.5 'Three Configurations of a Transistor'
 * (mod-three-configurations-of-a-transistor, key [0,2,3,4,0]); 7.6
 * 'Current Gains in a Transistor' (mod-current-gains-in-a-transistor,
 * key [0,3,2,1,1]); 7.7 'Special Purpose Diodes'
 * (mod-special-purpose-diodes, key [4,1,3,4,2]).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the standard semiconductor register and the
 * CODATA constants are cited facts (provenance: codata-2018,
 * openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus, dld-gate-census-ic-families, mod-ch07-ground).
 */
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

/* ==================================================================
/* ==================================================================
   SEAT B — lesson 7.2 "The p-n Junction" (id mod-pn-junction, export
   lessonMod7B). EXAM-GAP LANE RUN 67 whole-chapter swarm, modern-physics
   ch.7 'Semiconductor Devices'. ORCHESTRATOR DIRECT-WRITE on the banked
   spec after three empty seat deaths (the run-63 empty-twice ladder).
   Every number pinned by pin_check_mod7.py (139/139 GREEN pre-prose) and
   recomputed by v-mod7B.ts (23/23 GREEN): V_T = 25.852 mV at 300 K
   (V_T·ln10 = 59.531 mV — the '60 mV per decade' register named); the
   built-in potential V_bi = V_T·ln(N_A·N_D/n_i²) = 0.693353 V for the
   symmetric 1e16 cm⁻³ register (the 0.7 V register named) and the SAME
   0.693353 V for the asymmetric 1e15 × 1e17 pair — the same product
   N_A·N_D = 1e32 gives the same barrier (the teaching beat); the
   depletion width 4.2378e-7 m = 0.42378 µm symmetric (half each side),
   9.516231e-7 m = 0.9516231 µm asymmetric with 0.0099010 of it into the
   light side (0.0094222 µm — the light side pays); the diode equation
   reads e^(0.6/0.025852) − 1 = 1.2010370e10, e^(0.1/0.025852) − 1 =
   46.8549, +60 mV → ×10.18487, reverse −0.5 V → −1 (saturation); the
   knee register Si 0.7 V, Ge 0.3 V; Braun 1874, Shockley 1949.
   Quiz key [4,2,0,0,1] (probed FREE against the live shipped library;
   the semantically correct option sits at each pinned index).
   Prerequisites: mod-doping-and-carriers. Sources: codata-2018,
   openstax-up3-semiconductors, jee-main-2026-syllabus, neet-2026-syllabus.
   STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
   OUR OWN engine-checked arithmetic on OUR OWN values.
   ================================================================== */

const m7Bpal = {
  ink: '#1c1917',
  mid: '#65a30d',
  green: '#16a34a',
  greenInk: '#166534',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m7Bsvg = (w: number, h: number, label: string, body: string[]): string => {
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m7Bpal.paper}"/>`
  s += body.join('')
  s += `</svg>`
  return s
}
const m7Btxt = (x: number, y: number, text: string, size: number, color: string, anchor: string = 'middle', weight: string = '600'): string =>
  `<text stroke="${m7Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${m7Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${text}</text>`
const m7Bline = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m7Brect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: number, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rx}"/>`
const m7Bdot = (x: number, y: number, color: string, r: number): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const m7Barrow = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${(x2 - L * Math.cos(ang - 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang - 0.45)).toFixed(1)}`
  const p2 = `${(x2 - L * Math.cos(ang + 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang + 0.45)).toFixed(1)}`
  return m7Bline(x1, y1, x2, y2, color, w, dash) + `<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const m7Bpoly = (pts: string[], color: string, w: number): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`

/* body figure 1 — the doorway-crowd picture: two doped halves meet, the
   mobile carriers step across, the immobile ions hold the edges */
const m7BFig1 = (): string => m7Bsvg(700, 360, 'Two doped halves meet: holes diffuse left to right, electrons right to left, and a doorway strip of immobile ions is left holding the edges', [
  m7Brect(60, 90, 260, 160, m7Bpal.panel, m7Bpal.greenInk, 1.8, 8),
  m7Brect(380, 90, 260, 160, m7Bpal.panel2, m7Bpal.amber, 1.8, 8),
  m7Brect(320, 90, 60, 160, m7Bpal.paper, m7Bpal.red, 1.8, 2),
  m7Bline(320, 90, 320, 250, m7Bpal.red, 1.6, '5 4'),
  m7Bline(380, 90, 380, 250, m7Bpal.red, 1.6, '5 4'),
  m7Btxt(190, 70, 'p side (acceptors, holes)', 12.5, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(510, 70, 'n side (donors, electrons)', 12.5, m7Bpal.amber, 'middle', '700'),
  m7Btxt(350, 80, 'depletion', 12, m7Bpal.red, 'middle', '700'),
  m7Btxt(150, 140, 'holes', 13, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(150, 170, '−  −  −', 14, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(550, 140, 'electrons', 13, m7Bpal.amber, 'middle', '700'),
  m7Btxt(550, 170, '+  +  +', 14, m7Bpal.amber, 'middle', '700'),
  m7Btxt(350, 130, '−ions', 11.5, m7Bpal.red, 'middle', '700'),
  m7Btxt(350, 165, '||', 13, m7Bpal.red, 'middle', '700'),
  m7Btxt(350, 200, '+ions', 11.5, m7Bpal.red, 'middle', '700'),
  m7Btxt(350, 235, 'no carriers', 11, m7Bpal.red, 'middle', '600'),
  m7Barrow(255, 205, 335, 205, m7Bpal.orange, 2.2),
  m7Btxt(295, 222, 'holes diffuse', 10.5, m7Bpal.orange, 'middle', '600'),
  m7Barrow(445, 115, 365, 115, m7Bpal.teal, 2.2),
  m7Btxt(395, 132, 'electrons diffuse', 10.5, m7Bpal.teal, 'start', '600'),
  m7Btxt(350, 300, 'the doorway strip holds the immobile ions — that IS the depletion region', 12, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(350, 330, 'a field steps up inside it — the built-in potential waits there', 11.5, m7Bpal.tealInk, 'middle', '600'),
])

/* body figure 2 — the band edges bend across the junction by exactly V_bi */
const m7BFig2 = (): string => m7Bsvg(700, 380, 'The band edges bend across the junction: the conduction and valence edges step up from the p side to the n side by the built-in potential 0.693353 volts', [
  m7Bline(80, 330, 640, 330, m7Bpal.ink, 2),
  m7Btxt(80, 352, 'p side', 12, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(620, 352, 'n side', 12, m7Bpal.amber, 'middle', '700'),
  m7Btxt(350, 352, 'junction', 11, m7Bpal.red, 'middle', '600'),
  m7Bline(350, 70, 350, 330, m7Bpal.red, 1.4, '5 4'),
  m7Bpoly(['80,40', '300,40', '420,110', '640,110'], m7Bpal.teal, 2.4),
  m7Bpoly(['80,110', '300,110', '420,180', '640,180'], m7Bpal.green, 2.4),
  m7Btxt(140, 58, 'conduction edge Ec', 11.5, m7Bpal.tealInk, 'middle', '700'),
  m7Btxt(170, 100, 'valence edge Ev', 11.5, m7Bpal.greenInk, 'middle', '700'),
  m7Barrow(430, 175, 430, 118, m7Bpal.orange, 2.4),
  m7Btxt(444, 150, 'V_bi = 0.693353 V', 12, m7Bpal.orange, 'start', '700'),
  m7Btxt(444, 170, '(the 0.7 V register named)', 10.5, m7Bpal.tealInk, 'start', '600'),
  m7Btxt(350, 25, 'the bands bend by exactly the built-in potential', 12, m7Bpal.greenInk, 'middle', '600'),
])

/* body figure 3 — the diode V-I curve: the 0.7 V knee, the flat reverse */
const m7BFig3 = (): string => {
  const X = (v: number): number => 350 + v * 420
  const Y = (i: number): number => 190 - Math.min(Math.max(Math.log10(Math.max(i, 1e-12)) + 12, 0), 24) * 7
  const pts: string[] = []
  for (let k = 0; k <= 40; k++) {
    const v = -0.5 + (1.2 * k) / 40
    const i = Math.exp(v / 0.025852) - 1
    pts.push(`${X(v).toFixed(1)},${Y(i).toFixed(1)}`)
  }
  return m7Bsvg(700, 380, 'The diode current against voltage: a flat reverse saturation at minus I0, a sharp forward knee near 0.7 volts, then a steep exponential climb — the current grows 10.18487-fold per 60 millivolts', [
    m7Bline(60, 190, 660, 190, m7Bpal.ink, 2),
    m7Bline(350, 40, 350, 340, m7Bpal.ink, 2),
    m7Btxt(655, 232, 'V (volts)', 11.5, m7Bpal.ink, 'end', '700'),
    m7Btxt(368, 50, 'I (log scale)', 11.5, m7Bpal.ink, 'start', '700'),
    m7Btxt(214, 210, '−0.5 V', 10.5, m7Bpal.tealInk, 'middle'),
    m7Btxt(475, 210, '+0.3 V', 10.5, m7Bpal.amber, 'middle'),
    m7Btxt(610, 210, '+0.7 V', 10.5, m7Bpal.red, 'middle', '700'),
    m7Bline(X(0.7), 190, X(0.7), 70, m7Bpal.red, 1.6, '5 4'),
    m7Btxt(560, 62, 'the knee: 0.7 V (Si)', 11.5, m7Bpal.red, 'start', '700'),
    m7Bline(60, 195, 340, 195, m7Bpal.teal, 2.2),
    m7Btxt(150, 182, 'reverse: I ≈ −I₀ (saturation)', 11, m7Bpal.tealInk, 'middle', '600'),
    m7Bpoly(pts, m7Bpal.orange, 2.8),
    m7Bdot(X(0.6), Y(1.2010370e10), m7Bpal.amber, 4.5),
    m7Btxt(300, 92, 'e^(0.6/VT) − 1 = 1.2010370e10', 11, m7Bpal.amber, 'start', '700'),
    m7Bdot(X(0.3), Y(1.05e5), m7Bpal.amber, 4),
    m7Btxt(330, 128, '+60 mV → ×10.18487', 11, m7Bpal.orange, 'start', '700'),
    m7Btxt(350, 365, 'one junction, one curve: flat, knee, climb — the whole diode story', 12, m7Bpal.greenInk, 'middle', '600'),
  ])
}

/* body figure 4 — the asymmetric width: the light side pays */
const m7BFig4 = (): string => m7Bsvg(700, 360, 'The asymmetric junction: one light side and one heavy side share the 0.9516231 micrometre width, and only 0.0099010 of it sits in the light side because each side scales as one over the doping', [
  m7Brect(70, 120, 40, 120, m7Bpal.panel, m7Bpal.greenInk, 1.6, 3),
  m7Brect(110, 120, 500, 120, m7Bpal.panel2, m7Bpal.amber, 1.6, 3),
  m7Bline(110, 120, 110, 240, m7Bpal.red, 2),
  m7Bline(610, 120, 610, 240, m7Bpal.red, 2),
  m7Btxt(90, 105, 'p, 1e15', 11, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(400, 105, 'n, 1e17 (heavy)', 11.5, m7Bpal.amber, 'middle', '700'),
  m7Barrow(110, 280, 115, 280, m7Bpal.red, 2.2),
  m7Btxt(125, 285, 'light share: 0.0099010 of W (0.0094222 µm)', 11, m7Bpal.red, 'start', '700'),
  m7Btxt(400, 310, 'total W = 0.9516231 µm — the light side pays only its 1-over-N share', 12, m7Bpal.tealInk, 'middle', '700'),
  m7Btxt(400, 335, 'V_bi here = 0.693353 V — the same barrier as the symmetric pair (same product)', 11.5, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(400, 60, 'one-over-N: double the doping, half the width', 12, m7Bpal.greenInk, 'middle', '600'),
])

/* solution figures (exactly 3, on 3 distinct exercises) */
const m7BSol1 = (): string => m7Bsvg(560, 240, 'The width-share ledger: the 0.9516231 micrometre bar split into the 0.0099010 light sliver and the heavy remainder', [
  m7Brect(50, 80, 460, 44, m7Bpal.panel2, m7Bpal.amber, 1.6, 4),
  m7Brect(50, 80, 4.6, 44, m7Bpal.red, m7Bpal.red, 1.2, 2),
  m7Btxt(280, 70, 'W = 0.9516231 µm total', 12, m7Bpal.ink, 'middle', '700'),
  m7Barrow(54.6, 140, 100, 168, m7Bpal.red, 2),
  m7Btxt(110, 175, 'light side: 0.0094222 µm', 11.5, m7Bpal.red, 'start', '700'),
  m7Btxt(280, 200, '0.0099010 × 0.9516231 = 0.0094222 µm — the light side pays', 11.5, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(280, 225, 'the 1-over-N law: 1e15 against 1e17 gives the 0.0099010 share', 11, m7Bpal.tealInk, 'middle', '600'),
])
const m7BSol2 = (): string => m7Bsvg(560, 240, 'The decade staircase: each 59.531 millivolts of forward bias multiplies the current by ten, so 60 millivolts reads 10.18487', [
  m7Bline(60, 190, 520, 190, m7Bpal.ink, 2),
  m7Bline(60, 190, 60, 40, m7Bpal.ink, 2),
  m7Btxt(80, 208, '0.6 V', 10.5, m7Bpal.amber, 'middle'),
  m7Btxt(200, 208, '0.66 V', 10.5, m7Bpal.amber, 'middle'),
  m7Btxt(320, 208, '0.72 V', 10.5, m7Bpal.amber, 'middle'),
  m7Bdot(80, 150, m7Bpal.orange, 4.5),
  m7Bdot(200, 122, m7Bpal.orange, 4.5),
  m7Bdot(320, 94, m7Bpal.orange, 4.5),
  m7Barrow(200, 122, 320, 94, m7Bpal.orange, 2.2),
  m7Btxt(330, 88, '×10.18487 per +60 mV', 11.5, m7Bpal.red, 'start', '700'),
  m7Btxt(290, 60, 'the staircase: every step of 59.531 mV is one ten-fold decade', 11.5, m7Bpal.tealInk, 'middle', '600'),
  m7Btxt(290, 235, 'the register rounds the decade to 60 mV — the engine lands at 10.18487', 11, m7Bpal.greenInk, 'middle', '600'),
])
const m7BSol3 = (): string => m7Bsvg(560, 240, 'The knee comparison: silicon turns on near 0.7 volts, germanium near 0.3 volts', [
  m7Brect(80, 90, 160, 46, m7Bpal.panel2, m7Bpal.amber, 1.6, 4),
  m7Brect(300, 90, 70, 46, m7Bpal.panel, m7Bpal.green, 1.6, 4),
  m7Btxt(160, 78, 'Si knee 0.7 V', 12, m7Bpal.amber, 'middle', '700'),
  m7Btxt(335, 78, 'Ge 0.3 V', 12, m7Bpal.greenInk, 'middle', '700'),
  m7Btxt(280, 170, 'the same diode law, two knee registers — the gap size sets the price', 11.5, m7Bpal.greenInk, 'middle', '600'),
  m7Btxt(280, 195, 'silicon pays 1.12 eV of gap; germanium pays 0.72 eV', 11, m7Bpal.tealInk, 'middle', '600'),
])

const lessonMod7B: Lesson = {
  id: 'mod-pn-junction',
  number: '7.2',
  title: 'The p-n Junction',
  concepts: ['p-n junction', 'depletion region', 'built-in potential', 'barrier potential', 'diode equation', 'forward bias', 'reverse saturation', 'knee voltage'],
  objectives: [
    'explain how diffusion and drift build the depletion region all by themselves',
    'compute the built-in potential from the doping register and name the 0.7 V rounding honestly',
    'read the depletion width, including the one-over-N law that puts the width on the light side',
    'price the diode equation exactly: the 46.8549 read at 0.1 V and the 10.18487 decade at +60 mV',
    'locate the knee register (Si 0.7 V, Ge 0.3 V) on the V-I curve and explain what sets it',
  ],
  prerequisites: ['mod-doping-and-carriers'],
  sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: 'Last lesson you doped a crystal. You learned the ladders: donors give electrons, acceptors give holes, and the mass-action law keeps the ledger balanced. Now do the boldest thing in all of electronics. Take one crystal that is doped p-type on the left and n-type on the right, and just join them. Do not add a battery. Do not add a wire. Just let the two halves touch.' },
    { kind: 'para', text: 'What happens next happens all by itself. That is the magic of this lesson. The left side is full of holes looking for electrons. The right side is full of electrons looking for holes. At the fresh join, the crowds see each other for the first time. And the crowds mix.' },
    { kind: 'para', text: 'Electrons wander from the n side into the p side. Holes wander from the p side into the n side. Nothing forces them. It is the same randomness that spreads perfume through a room — diffusion, the slow walk of many tiny steps. You met the word in chapter 3, where the gas pressure ledger was born. Here it walks charge instead of air.' },
    { kind: 'heading', text: 'The doorway that empties itself' },
    { kind: 'para', text: 'Follow one electron from the n side as it steps across the fresh join. It lands among the acceptor atoms, meets a hole, and the pair dies together. Both vanish. The electron is gone from the n side. The hole is gone from the p side. One step, two disappearances.' },
    { kind: 'para', text: 'Now look at what stays behind. The n side lost a wandering electron, but the donor atom that donated it is still sitting in the crystal — and it cannot move. It is a fixed ion with a plus charge, locked in the lattice. The p side lost a hole, and its acceptor ion is locked in too, carrying a minus charge. So the join grows a strip where the mobile carriers are gone but the fixed ions remain.' },
    { kind: 'para', text: 'That strip has a name: the depletion region. Depleted means emptied. It is emptied of anything that can carry current — no electrons, no holes, only the stiff rows of immobile ions. In five-year-old words: it is a doorway where all the running children have wandered off, leaving only the footprints stamped into the floor.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by a depletion region', text: 'A depletion region is said to have formed at a p-n junction when diffusion has carried the mobile carriers away from the join, leaving only the fixed, ionized dopant atoms on each side. The region carries no free charge of its own; it carries the electric field that the exposed ion rows create. In five-year-old words: it is the emptied doorway strip, with all the push waiting inside it.' },
    { kind: 'para', text: 'The strip is thin — a fraction of a micrometre in the registers you will meet below — but it does enormous work. Because it holds charged ions and no carriers, it holds an electric field. And a field across a strip means a voltage across the strip. That voltage is the star of the next section.' },
    { kind: 'para', text: 'Before you meet the battery, honor how strange this all is. Two pieces of the SAME crystal, differing only in a whisper of impurity — one part per thousand of the lattice atoms, sometimes one part per million — and the whisper splits the world in two. One side conducts with holes, the other with electrons. The join holds a hill that no mason built. The hill keeps its height forever, at room temperature, without a single moving part. Every diode, every transistor, every solar cell you will ever hold inherits this quiet self-assembly. It is worth pausing on, because nothing else in physics education is quite so cheap to make and so deep to read.' },
    { kind: 'figure', caption: 'Two doped halves meet: holes diffuse one way, electrons the other, and the doorway strip of immobile ions — the depletion region — is left holding the edges. The field steps up inside it.', svg: m7BFig1() },
    { kind: 'para', text: 'Watch the stripping continue. Every electron that crosses removes one hole and exposes one more donor ion. Every hole that crosses exposes one more acceptor ion. The ion rows widen. And as they widen, the field inside them grows stronger. That field then pushes carriers BACK. Electrons feel a pull toward the n side. Holes feel a pull toward the p side.' },
    { kind: 'para', text: 'So two flows run at once. Diffusion pushes carriers across. Drift — the ride inside the field — pushes them back. At first diffusion wins and the strip grows. But every extra ion row strengthens the push-back. Soon the two flows balance exactly. The strip stops growing. The junction settles into a quiet standoff, with no net current flowing anywhere.' },
    { kind: 'para', text: 'This standoff is not made by any factory. No human chose it. The crystal built it from its own doping ledger. That is why the voltage across the strip carries its name: the built-in potential, sometimes called the barrier potential. Built-in means nobody plugged it in. It came with the atoms.' },
    { kind: 'heading', text: 'The built-in potential, priced' },
    { kind: 'para', text: 'How big is this self-made voltage? The answer is one of the loveliest short formulas in electronics. It only needs the doping on both sides and the intrinsic carrier count you already know from 7.1.' },
    { kind: 'equation', latex: 'V_{bi} = V_T\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right),\\qquad V_T = \\frac{kT}{e} = 25.852\\ \\text{mV}', note: 'V_T is the thermal voltage at the register temperature of 300 K — one tiny number, 25.852 millivolts, that runs the whole lesson.' },
    { kind: 'para', text: 'Read the formula gently. It compares the product of the two dopings against the square of the intrinsic count. The heavier the doping, the taller the barrier. The purer the crystal (smaller n_i), the taller the barrier. Everything sits inside one logarithm, so the answer changes slowly and honestly — no wild swings.' },
    { kind: 'para', text: 'The formula also tells you what the barrier does when the register changes. Raise the doping: the product grows, the logarithm grows, the barrier climbs — but gently, because a logarithm doubles for a factor of ten only every few hundred millivolts. Purify the crystal: n_i falls, the ratio grows, the barrier climbs again. That is why junction designers speak of registers rather than exact numbers: the barrier is a slow, well-behaved function of the recipe, which makes it reliable to build and easy to quote. The 0.7 register survived fifty years of textbooks precisely because it barely moves across the everyday doping range.' },
    { kind: 'para', text: 'And what the barrier does NOT depend on is just as examinable. It does not depend on the area of the junction — a big diode and a small diode of the same recipe carry the same built-in voltage. It does not depend on how the doping is split between the sides — you proved that with the 0.693353 V pair. And it does not depend on any external circuit, because nothing external entered its making. Three "nots" that kill three classic wrong answers in one breath.' },
    { kind: 'derivation', title: 'Where the built-in potential comes from', statement: 'The standoff happens exactly when the drift push balances the diffusion push. The diffusion push knows the carrier counts on the two sides; the drift push knows the field, hence the voltage. Set them equal and the logarithm falls out.', steps: [
      { label: 'Write the balance at the edge', formula: 'eV_{bi} = kT\\,\\ln\\!\\left(\\frac{n_{n}}{n_{p}}\\right)', explanation: 'A carrier riding against the barrier pays an energy eV_bi; the Boltzmann-style ratio of the two side counts sets the price. n_n is the electron count on the n side, n_p on the p side.' },
      { label: 'Feed the mass-action ledger', formula: 'n_{n} \\approx N_D,\\qquad n_{p} = \\frac{n_i^2}{N_A}', explanation: 'From 7.1: the heavy side reads its own doping; the light side reads the minority ledger n_i²/N_A. Every count is now a register number.' },
      { label: 'Assemble the barrier', formula: 'V_{bi} = \\frac{kT}{e}\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right) = V_T\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right)', explanation: 'One substitution. The formula is the whole lesson of the balance, written in one line.' },
      { label: 'Cash the register numbers', formula: 'V_{bi} = 25.852\\,\\text{mV} \\times \\ln\\!\\left(\\frac{10^{16}\\cdot 10^{16}}{(1.5\\cdot10^{10})^2}\\right) = 0.693353\\ \\text{V}', explanation: 'Symmetric 1e16 cm⁻³ doping against the 1.5e10 register: the logarithm is 26.82, and the barrier lands at 0.693353 V — the famous 0.7 V, read at engine precision.' },
    ], result: '$V_{bi} = 0.693353\\ \\text{V}$ — the 0.7 register, named honestly' },
    { kind: 'para', text: 'Notice what the engine just did. The textbook says "the barrier is about 0.7 volts for silicon." The engine says 0.693353 volts for this exact doping register. The textbook rounding is a good one — barely three-thousandths of a percent shy. But now you own the exact number, and you know the arithmetic that built it.' },
    { kind: 'para', text: 'Here is the teaching beat, the one that makes examiners smile. Change the doping to an asymmetric pair — N_A = 1e15 on the left, N_D = 1e17 on the right — and recompute. The product N_A·N_D is STILL 1e32. The logarithm never sees the sides separately, only their product. So the barrier reads 0.693353 V again — the same number to six decimal places.' },
    { kind: 'para', text: 'Same barrier, very different junction, though. The width is about to change dramatically. The barrier tells you how tall the hill is; the width tells you how wide it is. Two different measurements, and the width has its own surprise.' },
    { kind: 'figure', caption: 'The band edges bend across the junction by exactly the built-in potential: 0.693353 V for the symmetric 1e16 register — the 0.7 V register named honestly. The same product N_A·N_D gives the same bend for the asymmetric pair.', svg: m7BFig2() },
    { kind: 'heading', text: 'How wide is the emptied strip?' },
    { kind: 'para', text: 'The width answers to a charge book. The strip is two slabs of fixed charge facing each other. The p-side slab holds minus charge with density e·N_A per unit volume; the n-side slab holds plus charge with density e·N_D. The field must open and close across both slabs, and a field ledger has a hard rule: the total plus must pay the total minus.' },
    { kind: 'para', text: 'That rule has a sharp consequence. The side with LIGHT doping has fewer ions per centimetre, so it needs MORE centimetres to pay its share of the charge. The width per side scales as one over the doping. Double the doping, halve the width of that side. The heavy side is lazy; the light side pays.' },
    { kind: 'list', marker: 'roman', items: [
      'the charge rule: the exposed acceptor charge on one side must equal the exposed donor charge on the other — the strip cannot have loose ends',
      'the one-over-N law: each side\'s share of the width scales as 1/N — light doping means a wide share, heavy doping means a thin one',
      'the voltage rule: the field integrated across both slabs must total exactly V_bi — the hill the carriers must climb or coast down',
      'the square-root law: with all three rules tied together, the width grows as the square root of the barrier voltage, and of any reverse bias you add on top',
    ] },
    { kind: 'para', text: 'Run the numbers. For the symmetric register — 1e16 on both sides — the total width lands at 4.2378e-7 metres, which is 0.42378 micrometres, and the two sides share it exactly in half: 0.21189 micrometres each. The strip is thinner than a wave of visible light. Yet it rules everything.' },
    { kind: 'para', text: 'Now the asymmetric register — 1e15 against 1e17. The width grows to 9.516231e-7 metres, or 0.9516231 micrometres: a longer strip, because the light side must wander farther to collect its charge. And how does the share split? The light side holds 0.0099010 of the total — a sliver of 0.0094222 micrometres. The heavy side holds essentially the whole strip: it is 100 times more doped, so it needs 100 times less room.' },
    { kind: 'figure', caption: 'The asymmetric junction: 0.9516231 µm of width, only 0.0099010 of it into the light side — the one-over-N law at work. The barrier stays 0.693353 V because the product N_A·N_D did not change.', svg: m7BFig4() },
    { kind: 'para', text: 'Engineers exploit that law on purpose. A junction doped asymmetrically puts its wide, empty, tunable strip exactly where the designer wants it — often under a light plate or beside a thin metal film. Widen the strip with reverse bias and the junction stores charge like a tiny parallel-plate capacitor whose plate gap you control with voltage. That is the varactor, a knob the next chapter of your electronics life will turn; here, you already own the law it runs on — the width answers to the square root of the barrier plus whatever bias you stack on top.' },
    { kind: 'para', text: 'The light-side rule also explains a practical habit. If a diode must survive a large reverse voltage, its wide strip wants to sit in lightly doped crystal — so power diodes are built with exactly such a layer, named the drift region, holding most of the strip. The one-over-N law is not classroom trivia; it is the blueprint reason power diodes look the way they do. Same lesson, different scale: a mains rectifier and your laboratory diode obey the identical charge book.' },
    { kind: 'callout', tone: 'insight', title: 'The barrier and the width are different knobs', text: 'The barrier depends only on the PRODUCT of the dopings. The width depends on how the doping is SPLIT. You can keep the hill identical while making the strip twenty times longer — the asymmetric register just proved it. Exam questions love this distinction: "does heavier doping raise the barrier, the width, or both?" Now you can answer with the two laws, not a guess.' },
    { kind: 'heading', text: 'The diode equation: the junction under orders' },
    { kind: 'para', text: 'So far the junction is alone in the dark, self-built, quiet. Now connect it to a battery and watch it obey. The law it obeys is the diode equation, and it is the steepest little law in this whole book.' },
    { kind: 'equation', latex: 'I = I_0\\left(e^{V/V_T} - 1\\right),\\qquad V_T = 25.852\\ \\text{mV}', note: 'V is the voltage applied across the junction (positive = forward); I₀ is the tiny reverse saturation current; V_T is the same thermal voltage from the barrier formula.' },
    { kind: 'para', text: 'Take the equation for a walk. At V = 0 the exponent is 1 and the bracket reads zero — the quiet standoff, exactly as the junction built it. At V = +0.1 V the bracket reads e^(0.1/0.025852) − 1 = 46.8549. The current is nearly forty-seven times I₀ — from ONE tenth of a volt. The junction has woken up.' },
    { kind: 'example', title: 'The 0.6-volt read, worked step by step', steps: [
      'Sol. Set the register: V_T = 25.852 mV at 300 K, so the argument of the exponential is 0.6/0.025852 = 23.208.',
      'Now, evaluate the bracket: e^(23.208) − 1. The exponential towers — the engine prices it at 1.2010370e10.',
      'Check, the smaller step first: at V = 0.1 V the bracket reads 46.8549 — from a tenth of a volt. The law is steep long before 0.6.',
      'So, the forward current at 0.6 V is about twelve billion times the reverse saturation current I₀. With I₀ near a nanoampere, the forward read is tens of amperes — the junction is wide open.',
      'Hence the knee: the current does not tiptoe. It explodes across the last two tenths of a volt, which is why every diode register quotes a turn-on voltage instead of a gentle slope.',
    ], answer: 'I/I₀ = e^(0.6/0.025852) − 1 = 1.2010370e10 — from 0.1 V to 0.6 V the junction went from forty-seven times I₀ to twelve billion times I₀.' },
    { kind: 'para', text: 'The steepness has a famous thumb-rule. Add 60 millivolts of forward bias and the current grows by a factor of e^(0.06/0.025852) = 10.18487 — almost exactly ten. Every +60 mV is one ten-fold step. The register rounds this to "60 millivolts per decade"; the true decade is V_T·ln10 = 59.531 mV, and the engine lands at 10.18487 for the rounded 60. Close enough to rule every diode curve you will ever sketch.' },
    { kind: 'para', text: 'Reverse the battery and the law folds politely. At V = −0.5 V the bracket reads e^(−0.5/0.025852) − 1 = −1.000000... to every decimal the engine can carry. The current is I₀·(−1): a tiny, constant trickle flowing backward. That trickle is the reverse saturation current — the few thermally born carriers that the field happens to sweep across. It does not care how much reverse bias you apply; the field already catches everything available.' },
    { kind: 'para', text: 'The doorway picture deserves one last polish before you carry it forward. When a diode conducts forward, the battery lowers the hill — the carriers still climb, but from a lower ledge, and the exponential rewards every millivolt of the lowering. When a diode blocks in reverse, the battery raises the hill and stretches the emptied strip wider — the doorway grows longer AND harder to cross, which is why reverse-biased junctions make such clean insulators. Forward and reverse are not two different devices; they are one device, asked to lower or lift the very hill it built for itself at birth. Hold that sentence and the whole of electronics chapter one holds with it.' },
    { kind: 'figure', caption: 'The diode V-I curve: flat reverse saturation at −I₀, a sharp knee near +0.7 V, then the exponential climb — 46.8549 at 0.1 V, ten-fold per 60 mV, 1.2010370e10 at 0.6 V.', svg: m7BFig3() },
    { kind: 'heading', text: 'The knee register: silicon and germanium' },
    { kind: 'para', text: 'Where does the knee sit — the voltage where the curve turns upward for good? The band gap sets it. Silicon pays 1.12 eV of gap (7.1\'s register), germanium only 0.72 eV. The lighter the toll, the earlier the flood. The registers every exam quotes: silicon turns on near 0.7 V, germanium near 0.3 V.' },
    { kind: 'para', text: 'The two numbers earn their places honestly. A germanium junction, charged 0.3 V, already sees carriers climbing easily. A silicon junction at 0.3 V is still nearly shut — its bracket reads e^(0.3/0.025852) − 1 ≈ 1e5 times I₀, which sounds enormous until you see that silicon\'s I₀ itself is thousands of times smaller than germanium\'s, because the taller gap starves the thermal birth of carriers. The knee is where the curve VISIBLY lifts, and that is a register, not a law: the law is the exponential; the register is where your eye meets it.' },
    { kind: 'table', head: ['register', 'silicon', 'germanium', 'who sets it'], rows: [
      ['band gap (300 K)', '1.12 eV', '0.72 eV', 'the crystal itself'],
      ['forward knee', '0.7 V', '0.3 V', 'the gap through I₀'],
      ['built-in potential (1e16 register)', '0.693353 V', 'near 0.3 V', 'the doping product and n_i'],
      ['reverse saturation I₀', 'tiny (nanoampere class)', 'thousands× larger', 'the gap, exponentially'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution: the knee is a register, not a cliff', text: 'The diode equation never switches anything off. At V = 0.3 V a silicon junction is already conducting a hundred-thousand times I₀ — just too small to notice against the ampere-scale currents of real circuits. When an exam says "the diode conducts above 0.7 V", it is naming the register where the curve becomes USEFUL, not claiming a magic switch. Keep the exponential and the register in separate pockets.' },
    { kind: 'heading', text: 'The junction that powered a century' },
    { kind: 'para', text: 'Stand back and look at what a single joined pair of doped crystals can do. Self-built barrier. One-way conduction. A knee you can price. That is the whole seed of the semiconductor age. Karl Ferdinand Braun stumbled on the asymmetric conduction of a metal touch on a crystal in 1874 — the first p-n behavior ever recorded, though nobody knew what a junction was yet. The transistor itself arrived in 1947 at Bell Labs, and William Shockley put the full junction theory on paper in 1949 — the theory you just priced yourself.' },
    { kind: 'para', text: 'Every diode in every charger, every solar cell on every roof, every LED in every screen — all of them are this lesson, multiplied. The next lesson will wire diodes into rectifiers and meet the transistor properly. But everything there runs on what you just built: the emptied doorway, the self-made hill, the steepest little exponential in the book.' },
    { kind: 'para', text: 'Now walk the exam paper the way an examiner writes it. Question one offers four wrong descriptions of the depletion region — you strike them with the carrier-vs-ions distinction. Question two quotes the 0.7 register and asks for the exact barrier at a given doping — you run the logarithm and answer 0.693353 V for the 1e16 register. Question three doubles the doping on one side only and asks what moves — you split the two knobs: the barrier (product-knob) barely moves, the width (split-knob) halves on that side. Question four adds reverse bias and asks about the reverse current — you answer with saturation: nothing changes, −I₀ stands. Four questions, four pockets, zero guesses.' },
    { kind: 'para', text: 'One more pocket completes the set: temperature. The thermal voltage V_T carries the kelvin inside it — warmer crystal, larger V_T, taller log multiplier. But the intrinsic count n_i climbs even faster with temperature, dragging the ratio and hence the barrier DOWN. The two effects race, and the carrier explosion wins: real silicon barriers slip lower as the crystal warms. You do not need the exact slope for this survey — you need the habit of asking which register moves when the temperature moves. The engine stays at 300 K; the examiner stays honest about the drift.' },
    { kind: 'para', text: 'One more habit to keep. Whenever you meet a diode number, ask which pocket it came from. 0.693353 V? The barrier formula, from the doping product. 0.7 V? The knee register, from the gap and I₀. 46.8549? The diode equation at 0.1 V. 10.18487? The decade step at +60 mV. Four pockets, one junction. The exam asks them all — and now every pocket has its price, computed by your own engine.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: what this lesson feeds', text: 'The JEE Main and NEET registers carry the semiconductor unit with exactly this shape: the formation and the potential of the depletion region, the forward and reverse bias behavior, the V-I characteristics, the diode as a rectifier (next lesson). Board exams add the band-bending diagram — you drew it in this lesson\'s second figure. The numbers to carry: V_T = 25.852 mV, the 0.693353 V engine barrier behind the 0.7 V register, the 46.8549 read at 0.1 V, the 10.18487 decade, and the one-over-N width law with its 0.0099010 light-side share.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note: Braun\'s first read', text: 'In 1874 Karl Ferdinand Braun noticed that a metal point touching a galena crystal conducted electricity better one way than the other — the first recorded asymmetric conduction, fifty years before anyone could say "p-n junction." That cat\'s-whisker crystal became the first radio detector. Shockley\'s 1949 junction theory turned the mystery into the arithmetic you priced in this lesson; the junction diode and the transistor both grew from that one page.' },
    { kind: 'terms', items: [
      { term: 'depletion region', def: 'the strip around a p-n join emptied of mobile carriers by diffusion; it holds the immobile ionized dopant atoms and the electric field they make' },
      { term: 'built-in potential', def: 'the voltage V_bi that the junction builds for itself across the depletion strip — nobody plugs it in; the engine reads 0.693353 V for the symmetric 1e16 register (the 0.7 V register named)' },
      { term: 'drift', def: 'the carrier ride driven by a field; inside the depletion strip it pushes electrons back to the n side and holes back to the p side, balancing the diffusion exactly' },
      { term: 'forward bias', def: 'the battery hookup that lowers the barrier (plus to p); the diode equation then runs the current up steeply — about ten-fold per 60 mV' },
      { term: 'reverse saturation current', def: 'the tiny constant backward trickle I₀ at any reverse bias — the field already catches every thermally born carrier; more bias catches nothing more' },
      { term: 'knee voltage', def: 'the register where the V-I curve visibly lifts — 0.7 V for silicon, 0.3 V for germanium; a naming convention for where the exponential becomes useful, never a magic switch' },
      { term: 'thermal voltage V_T', def: 'kT/e at the register temperature — 25.852 mV at 300 K; the one small number that prices both the barrier and the diode equation' },
    ] },
    { kind: 'formula', name: 'The built-in potential', latex: 'V_{bi} = V_T\\,\\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right)', note: 'V_T = 25.852 mV at 300 K. The barrier knows only the PRODUCT N_A·N_D: the symmetric 1e16 pair and the asymmetric 1e15 × 1e17 pair both read 0.693353 V.' },
    { kind: 'formula', name: 'The diode equation', latex: 'I = I_0\\left(e^{V/V_T} - 1\\right)', note: 'The steep law of the junction. At V = 0.1 V the bracket reads 46.8549; at 0.6 V it reads 1.2010370e10; at reverse bias it folds to −I₀ — the saturation read.' },
    { kind: 'formula', name: 'The decade step', latex: '\\frac{I(V+60\\,\\text{mV})}{I(V)} = e^{60/59.531} \\approx 10', note: 'The engine reads 10.18487 for exactly +60 mV (the true decade is V_T·ln10 = 59.531 mV). "60 mV per decade" is the register every exam quotes.' },
    { kind: 'formula', name: 'The one-over-N width law', latex: 'W_{\\text{light side}} \\propto \\frac{1}{N_{\\text{light}}}', note: 'The charge rule splits the width by 1/N per side: the 1e15 × 1e17 register holds 0.0099010 of its 0.9516231 µm in the light side (0.0094222 µm); the symmetric pair splits 0.42378 µm exactly in half.' },
    { kind: 'example', title: 'The asymmetric width, worked end to end', steps: [
      'Sol. State the register: N_A = 1e15 cm⁻³ on the p side, N_D = 1e17 cm⁻³ on the n side — the same product 1e32 as the symmetric pair, so V_bi = 0.693353 V again.',
      'Take the charge rule: the two exposed slabs must hold equal charge, so N_A·x_p = N_D·x_n for the two width shares.',
      'Now, feed the numbers: x_p·(1e15) = x_n·(1e17) gives x_n = 0.01·x_p — the heavy side needs a hundred times less room.',
      'Cash the total: the full width lands at 9.516231e-7 m = 0.9516231 µm, of which the light side holds the fraction 0.0099010.',
      'Check, in micrometres: the light share is 0.0099010 × 0.9516231 = 0.0094222 µm — about nine nanometres of doorway, held by the side that could least afford it.',
      'Hence the one-over-N law is not a slogan; it is the charge book, priced — and it is why real junctions are doped asymmetrically on purpose: the wide empty strip lands where the designer wants it.',
    ], answer: 'W = 0.9516231 µm total; the light side holds 0.0099010 of it = 0.0094222 µm — the light side pays, by the charge rule.' },
    { kind: 'quiz', items: [
      { q: 'The depletion region is built of — what exactly?',
        options: [
          'free electrons crowding at the p-side edge',
          'free holes crowding at the n-side edge',
          'a thick oxide layer grown on top of the join',
          'nothing at all — the junction is empty of matter',
          'immobile ionized dopant ions — the mobile carriers have diffused away',
        ],
        answer: 4,
        explain: 'Diffusion carries the MOBILE carriers across and they annihilate in pairs; the fixed donor and acceptor atoms cannot move, so their ionized rows stay behind and hold the field. Options 0 and 1 name carriers that have left; option 2 invents an oxide; option 4 is the ledger — emptied of carriers, filled with fixed ions.' },
      { q: 'For symmetric 1e16 per cm³ doping against the 1.5e10 register, the engine puts the built-in potential at:',
        options: [
          '0.3 V — the germanium knee borrowed as a barrier',
          '1.12 eV — the silicon band gap misread as a voltage',
          '0.693353 V — the 0.7 register read at engine precision',
          '25.852 V — the thermal voltage times a thousand',
          '4.2378 V — the depletion width in microns misread as volts',
        ],
        answer: 2,
        explain: 'V_bi = V_T·ln(N_A·N_D/n_i²) = 25.852 mV × 26.82 = 0.693353 V for this register — the textbook 0.7 V rounding named honestly. Option 0 is the germanium knee, not a barrier; option 1 is an energy, not a potential; option 3 inflates V_T; option 5 confuses the width register with the voltage.' },
      { q: 'The asymmetric junction (1e15 against 1e17) holds 0.0099010 of its width in the light side. Why so small a share?',
        options: [
          "because each side's width scales as 1/N — the heavy side hardly needs any room",
          'because the heavy side has more electrons pushing the edge outward',
          'because the built-in potential is smaller on the heavily doped side',
          "because the light side's ions are immobile and occupy no space",
          'because the two widths are always exactly equal by symmetry',
        ],
        answer: 0,
        explain: 'The charge rule demands equal exposed charge on both sides: N_A·x_p = N_D·x_n, so each share scales as one over its doping. The 1e17 side needs a hundred times less width — hence the 0.0099010 sliver on the 1e15 side. Option 4 is the symmetric-case habit applied where it does not hold.' },
      { q: 'Raise the forward bias by exactly +60 mV. By how much does the diode current grow?',
        options: [
          'about ten-fold — the engine reads 10.18487 (the true decade is V_T·ln10 = 59.531 mV)',
          'about double — the exponential is gentle at room temperature',
          'about a hundred-fold — each 30 mV is one decade',
          'not at all — 60 mV is far too small to change the current',
          'it falls ten-fold — extra bias squeezes the carriers back',
        ],
        answer: 0,
        explain: 'The diode equation gives e^(0.06/0.025852) = 10.18487 — one ten-fold step per +60 mV, which is why the register says "60 mV per decade." The true decade is 59.531 mV. Option 2 halves the decade; option 0 and option 3 mistake the steepest small-signal law in the book for a flat one.' },
      { q: 'At a reverse bias of −0.5 V, what does the diode equation read?',
        options: [
          'a large forward current — the field helps carriers across',
          'I ≈ −I₀ — the saturation read: e^(−0.5/VT) − 1 = −1',
          'exactly zero — the valve is welded shut at any reverse bias',
          'I₀ multiplied by 500 — reverse bias is the stronger direction',
          'whatever the load resistor chooses — the diode no longer matters',
        ],
        answer: 1,
        explain: 'The exponent collapses to ~0: e^(−0.5/0.025852) − 1 = −1 to every decimal the engine carries, so the current is the constant backward trickle −I₀. The field already catches every thermally born carrier, so more reverse bias gathers nothing more — that is the word "saturation." Option 2 drops I₀ entirely; option 0 reads the equation backwards.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'In one breath: what has LEFT the depletion region, and what stayed behind?',
          solution: [
            'Sol. Name the movers first: the mobile carriers — electrons of the n side and holes of the p side — diffused across the fresh join and annihilated in electron-hole pairs.',
            'Now, name the stayers: the donor and acceptor atoms are locked in the crystal lattice, so their ionized charges remain exactly where they sat.',
            'Hence the strip is emptied of anything that can carry current and filled with the fixed ion rows that hold the built-in field.',
          ],
          answer: 'The mobile carriers left; the immobile ionized dopant atoms stayed — that pair of facts IS the depletion region.' },
        { q: 'The built-in potential is called "built-in." Who supplies it, and who does not?',
          solution: [
            'Sol. Follow the formation: diffusion strips carriers, the exposed ion rows build a field, the field grows until drift balances diffusion.',
            'Now, check the ledger: no battery, no wire, no human choice enters anywhere in that chain.',
            'Hence the crystal itself prices the barrier — from its own doping product and its own n_i — which is what "built-in" means.',
          ],
          answer: 'The junction builds it from its own doping; nobody supplies it from outside.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the barrier: symmetric 1e16 cm⁻³ doping, the 1.5e10 register, 300 K.',
          solution: [
            'Sol. Assemble the formula: V_bi = V_T·ln(N_A·N_D/n_i²) with V_T = 25.852 mV.',
            'Now, feed the register: the product is 1e32 and n_i² = 2.25e20, so the logarithm reads ln(4.444e11) = 26.82.',
            'Cash it: 0.025852 × 26.82 = 0.693353 V.',
            'Hence the textbook "about 0.7 V" is this exact number rounded — three thousandths of a percent shy.',
          ],
          answer: 'V_bi = 0.693353 V — the 0.7 register read at engine precision.' },
        { q: 'The asymmetric pair 1e15 × 1e17 cm⁻³: what is V_bi, and why is it the SAME number as the symmetric pair?',
          solution: [
            'Sol. Compute the product first: 1e15 × 1e17 = 1e32 — identical to the symmetric product 1e16 × 1e16.',
            'Now, read the formula: the logarithm inside V_bi sees only that product, never the sides separately.',
            'Cash it: the same logarithm 26.82 gives 0.693353 V again.',
            'Hence the barrier is a product-knob, not a split-knob — the split belongs to the width ledger.',
          ],
          answer: 'V_bi = 0.693353 V — unchanged, because N_A·N_D = 1e32 is unchanged.' },
        { q: 'Read the diode equation at V = +0.1 V: what is I/I₀?',
          solution: [
            'Sol. Form the exponent: 0.1/0.025852 = 3.868 at the register temperature.',
            'Now, evaluate the bracket: e^(3.868) − 1 = 47.86 − 1 = 46.8549.',
            'Hence one tenth of a volt has already multiplied the current nearly fifty-fold — the law is steep long before the knee.',
          ],
          answer: 'I/I₀ = 46.8549 at +0.1 V.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The asymmetric junction holds 0.9516231 µm of total width. How wide is the light side\'s own share?',
          solution: [
            'Sol. Recall the split: the 1e15 × 1e17 register gives the light side the fraction 0.0099010 of the total width.',
            'Now, multiply: 0.0099010 × 0.9516231 µm = 0.0094222 µm.',
            'Hence the heavy side holds essentially the whole strip — the light side pays a nine-nanometre sliver.',
          ],
          answer: '0.0094222 µm — the 0.0099010 share of the 0.9516231 µm total.',
          figures: [{ caption: 'The width-share ledger drawn to scale: the red sliver is the light side\'s 0.0094222 µm of the 0.9516231 µm strip.', svg: m7BSol1() }] },
        { q: 'The symmetric 1e16 junction: total width 0.42378 µm. What does each side hold?',
          solution: [
            'Sol. Read the charge rule with equal dopings: N_A·x_p = N_D·x_n with N_A = N_D forces x_p = x_n.',
            'Now, split the total: 0.42378 µm ÷ 2 = 0.21189 µm.',
            'Hence the symmetric register shares the strip exactly in half — the special case the asymmetric ledger broke.',
          ],
          answer: 'Each side holds 0.21189 µm — an exact half.' },
        { q: 'exam-style: Quote the knee register for silicon and germanium, and name what sets each.',
          solution: [
            'Sol. Name the register: silicon lifts visibly near 0.7 V; germanium near 0.3 V.',
            'Now, trace the cause: the band gap — 1.12 eV for silicon, 0.72 eV for germanium — sets the thermal birth rate of carriers, hence I₀, hence where the exponential becomes visible.',
            'Hence the lighter gap pays the earlier flood: germanium\'s knee sits lower because its carriers are cheaper to wake.',
          ],
          answer: 'Si ≈ 0.7 V, Ge ≈ 0.3 V — set by the band gap through I₀, not by a magic switch.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the open junction: what is I/I₀ at V = +0.6 V?',
          solution: [
            'Sol. Form the exponent: 0.6/0.025852 = 23.208.',
            'Now, evaluate: e^(23.208) − 1 = 1.2010370e10 — the engine\'s exact read.',
            'Hence from 0.1 V (46.8549) to 0.6 V, the current grew a billion-fold and more — the knee is where this explosion becomes visible.',
          ],
          answer: 'I/I₀ = 1.2010370e10 — about twelve billion times the saturation current.',
          figures: [{ caption: 'The decade staircase: each 59.531 mV step is one ten-fold decade; 60 mV lands at 10.18487.', svg: m7BSol2() }] },
        { q: 'What is the true decade voltage V_T·ln10 at 300 K, and how does the "60 mV" register relate to it?',
          solution: [
            'Sol. Compute the true decade: 25.852 mV × ln10 = 25.852 × 2.302585 = 59.531 mV.',
            'Now, read the register: the exam thumb-rule rounds the decade to 60 mV for speed.',
            'Check, at the rounded value: e^(60/59.531) — the engine prices the +60 mV step at 10.18487, close enough to ten to rule every sketch.',
            'Hence carry both: 59.531 mV when the engine asks, 60 mV when the register asks.',
          ],
          answer: 'V_T·ln10 = 59.531 mV; the 60 mV register is its rounding, worth a 10.18487-fold step.' },
        { q: 'exam-style: At +0.1 V a silicon junction reads I/I₀ = 46.8549. Why does no lamp light at this bias?',
          solution: [
            'Sol. Recall what I₀ is: a reverse saturation trickle in the nanoampere class for silicon, because the 1.12 eV gap starves the thermal birth of carriers.',
            'Now, multiply: 46.8549 × a nanoampere is still under a microampere — far below anything a lamp notices.',
            'Hence the honest picture: the exponential is steep, but the register "the knee at 0.7 V" names where the curve lifts against AMENITY-scale currents, not where the law first stirs.',
          ],
          answer: 'Because I₀ itself is tiny — 46.8549 × I₀ is still sub-microampere; the knee register marks usefulness, not the law\'s first stir.' },
      ] },
      { level: 'L5', questions: [
        { q: 'exam-style: Two junctions — one symmetric 1e16 × 1e16, one asymmetric 1e15 × 1e17 — carry the same barrier. State the law that explains it and the number both read.',
          solution: [
            'Sol. State the law: the barrier depends only on the product N_A·N_D through V_bi = V_T·ln(N_A·N_D/n_i²).',
            'Now, check the products: 1e16 × 1e16 = 1e32 and 1e15 × 1e17 = 1e32 — identical.',
            'Hence both junctions read V_bi = 0.693353 V; the difference lives entirely in the width ledger, where the light side pays the 0.0099010 share.',
          ],
          answer: 'The product law: both read 0.693353 V — the barrier is a product-knob; the split-knob is the width.',
          figures: [{ caption: 'The knee comparison: silicon 0.7 V, germanium 0.3 V — the gap sets the price of the flood.', svg: m7BSol3() }] },
        { q: 'exam-style: A diode sits at −0.5 V reverse bias. A lab note claims "doubling the reverse bias to −1.0 V doubles the reverse current." Price the truth.',
          solution: [
            'Sol. Run the equation at −0.5 V: e^(−0.5/0.025852) − 1 = −1 to every decimal the engine carries.',
            'Now, run it again at −1.0 V: e^(−1.0/0.025852) − 1 = −1 still — the exponent has collapsed, the bracket cannot fall below −1.',
            'Hence the claim is false: the reverse current is I₀·(−1) at ANY reverse bias — the field already catches every carrier born; that is the word "saturation."',
          ],
          answer: 'False — the reverse read is −I₀ at both −0.5 V and −1.0 V; reverse current saturates by construction.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive V_bi = V_T·ln(N_A·N_D/n_i²) from the diffusion-drift balance, naming every register that enters.',
          solution: [
            'Sol. Set the balance: at the junction edge, the drift push (riding the field e·V_bi) must exactly cancel the diffusion push (the random walk down the carrier-count gradient).',
            'Now, write the balance as a Boltzmann-style price: e·V_bi = kT·ln(n_n/n_p) — the barrier energy equals the thermal energy times the log of the count ratio.',
            'Feed the mass-action registers from 7.1: n_n ≈ N_D on the heavy side and n_p = n_i²/N_A on the light side.',
            'Assemble: V_bi = (kT/e)·ln(N_A·N_D/n_i²) = V_T·ln(N_A·N_D/n_i²).',
            'Hence every symbol is a register: V_T = 25.852 mV at 300 K, the dopings from the crystal\'s recipe, n_i from 7.1\'s census — the formula has no free constants left.',
          ],
          answer: 'V_bi = V_T·ln(N_A·N_D/n_i²) — the drift-diffusion standoff priced in three register numbers.' },
        { q: 'Argue from the charge book why the depletion width grows as the square root of the total barrier-plus-bias voltage, and name what that does to the one-over-N split.',
          solution: [
            'Sol. Write the two laws the strip must obey: the charge rule (equal exposed charge per side: N·x = const each side) and the voltage rule (the field integrated across both slabs totals V_bi + V_R for an added reverse bias V_R).',
            'Now, watch the voltage rule stretch the strip: more volts demand more field-length, and since the slab charges scale linearly with width while the field integrates quadratically, the width answers as the square root — W ∝ √(V_bi + V_R).',
            'Feed the engine register: the symmetric 1e16 pair at V_bi = 0.693353 V reads W = 0.42378 µm; every added reverse volt stretches it by the root.',
            'Check, the split: the charge rule is untouched by the bias — it knows only the dopings — so the one-over-N share survives every bias unchanged.',
            'Hence reverse bias makes the emptied doorway wider (a bigger barrier to climb, a lower capacitance to charge) while leaving the light side\'s share exactly where the charge book put it.',
          ],
          answer: 'W ∝ √(V_bi + V_R) from the two slab laws; the 1/N split is bias-independent — reverse bias widens the strip, never re-slits it.' },
      ] },
    ] },
  ],
}
export { lessonMod7B }

/* ==================================================================
/**
 * SEAT C (retry) — lesson 7.3 "Rectifiers and Transistors" (id
 * mod-rectifiers-and-transistors, export lessonMod7C). EXAM-GAP LANE RUN 67
 * whole-chapter swarm, modern-physics ch.7 'Semiconductor Devices', part
 * file for the orchestrator to assemble into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/
 * GROUND.md S3 (the census of pin_check_mod7.py, 139/139 GREEN pre-prose)
 * and recomputed by docs/research/mod-ch07-wip/v-mod7C.ts (71/71 GREEN) —
 * the engine wins over prose. The SEAT C register: the π arithmetic
 * 1/π = 0.31831 and 2/π = 0.63662 (the exact 2× beat); the ripple
 * registers 1.21 / 0.48 with the engine values 1.2112 / 0.4834; the
 * efficiency registers 40.6 / 81.2 percent with the exact identity
 * 8/π² = 2 × 4/π²; the PIV registers (half-wave V_m, center-tap 2V_m,
 * bridge V_m); the frequency registers (half-wave f_out = f_in, full-wave
 * f_out = 2f_in); the capacitor filter ledger Vr ≈ I/(2fC) worked at
 * V_m = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz → Vr = 5.0 V, V_dc ≈ 7.5 V;
 * the V_m = 20 dc ledgers 6.3662 / 12.7324 V; the V_m = 12 exercise
 * ledgers 3.8197 / 7.6394 V; the center-tap PIV worked at 15 V → 30 V;
 * history: transistor 1947, Kilby 1958, Noyce 1959.
 *
 * Quiz key [2, 0, 0, 4, 1] (pinned in spec-mod7C.md, probed FREE against
 * the live shipped library; pairwise distinct book-wide). Prerequisites:
 * mod-pn-junction, mod-doping-and-carriers (both WRITTEN). Sources:
 * codata-2018, openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus. STUDY-NEVER-REPRODUCE: every figure, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the OpenStax ground and the standard registers are absorbed and named,
 * never copied.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Cp = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — the input wave
  green: '#16a34a', // structure strokes — axes, kept humps
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — mean lines, guides
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // diode triangles, average lines
  orange: '#ea580c', // accent — output humps, key values
  red: '#dc2626', // blocked paths, ripple brackets
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Cf = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* svg helpers (every <text> carries the white halo; strokes >= 1.2;   */
/* labels >= 11px; minus is U+2212; no hyphens inside text content)    */
/* ------------------------------------------------------------------ */
const m7Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" font-family="${m7Cf}">` +
  (Array.isArray(body) ? body.join('') : body) +
  '</svg>'

const m7Ctxt = (x: number, y: number, s: string, size = 13, color = m7Cp.ink, anchor = 'middle', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s}</text>`

const m7Cline = (x1: number, y1: number, x2: number, y2: number, color = m7Cp.ink, w = 2, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round" />`

const m7Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''} />`

const m7Cdot = (x: number, y: number, color = m7Cp.ink, r = 3.5): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.4" />`

const m7Cpath = (d: string, color: string, w = 2.2, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round" />`

/** arrowhead polygon + stub line, pointing from (x1,y1) to (x2,y2) */
const m7Carrow = (x1: number, y1: number, x2: number, y2: number, color = m7Cp.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const s = 9
  const bx = x2 - s * ux
  const by = y2 - s * uy
  const px = -uy
  const py = ux
  const head =
    `<polygon points="${x2},${y2} ${bx - 0.45 * s * px},${by - 0.45 * s * py} ${bx + 0.45 * s * px},${by + 0.45 * s * py}" fill="${color}" stroke="#ffffff" stroke-width="1.2" />`
  return m7Cline(x1, y1, bx, by, color, w, dash) + head
}

/** double-headed vertical measuring arrow (arrowheads point outward) */
const m7Cvmeasure = (x: number, y1: number, y2: number, color = m7Cp.red, w = 1.8): string => {
  const mid = (y1 + y2) / 2
  return m7Carrow(x, mid, x, y2, color, w) + m7Carrow(x, mid, x, y1, color, w)
}

/** a wave path: fn maps the normalized run t in [0,1] to a value in [−1,1] */
const m7Cwave = (x0: number, x1: number, yMid: number, amp: number, fn: (t: number) => number, color: string, w = 2.4): string => {
  const n = 220
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = x0 + t * (x1 - x0)
    const y = yMid - fn(t) * amp
    d += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return m7Cpath(d, color, w)
}

/** a diode symbol placed at the midpoint of segment a→b, triangle pointing a→b */
const m7Cdiode = (ax: number, ay: number, bx: number, by: number, size = 15, fillC = m7Cp.amber, strokeC = m7Cp.ink): string => {
  const dx = bx - ax
  const dy = by - ay
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const px = -uy
  const py = ux
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  const tipX = mx + 0.75 * size * ux
  const tipY = my + 0.75 * size * uy
  const b1x = mx - 0.45 * size * ux + 0.7 * size * px
  const b1y = my - 0.45 * size * uy + 0.7 * size * py
  const b2x = mx - 0.45 * size * ux - 0.7 * size * px
  const b2y = my - 0.45 * size * uy - 0.7 * size * py
  const barCx = mx + 0.78 * size * ux
  const barCy = my + 0.78 * size * uy
  const bar =
    `<line x1="${barCx + 0.7 * size * px}" y1="${barCy + 0.7 * size * py}" x2="${barCx - 0.7 * size * px}" y2="${barCy - 0.7 * size * py}" stroke="${strokeC}" stroke-width="3.6" stroke-linecap="round" />`
  return (
    `<polygon points="${tipX},${tipY} ${b1x},${b1y} ${b2x},${b2y}" fill="${fillC}" stroke="${strokeC}" stroke-width="1.8" stroke-linejoin="round" />` +
    bar
  )
}

/* ------------------------------------------------------------------ */
/* FIGURE 1 — the one-way valve drawn (the turnstile panel)            */
/* ------------------------------------------------------------------ */
const m7Cfig1 = m7Csvg(760, 380, 'The one way valve: in the top row the diode conducts and current flows through the load, in the bottom row the reversed diode blocks the current and a red cross marks the shut path', [
  m7Crect(0, 0, 760, 380, m7Cp.paper),
  m7Ctxt(380, 30, 'The one way valve: forward opens, reverse shuts', 17, m7Cp.greenInk, 'middle', '600'),
  // top row: forward, conducting
  m7CcircleAc(100, 150),
  m7Ctxt(58, 216, 'AC source', 13, m7Cp.ink),
  m7Cline(124, 150, 230, 150, m7Cp.ink, 2.2),
  m7Cdiode(230, 150, 295, 150, 26, m7Cp.amber, m7Cp.ink),
  m7Carrow(300, 150, 396, 150, m7Cp.green, 2.6),
  m7Ctxt(340, 132, 'current flows', 12, m7Cp.greenInk),
  m7CcircleBulb(430, 150),
  m7Ctxt(430, 196, 'load', 13, m7Cp.ink),
  m7Cpath('M 456 150 L 470 150 L 470 236 L 100 236 L 100 176', m7Cp.ink, 2.2),
  m7Ctxt(390, 104, 'forward: the valve opens', 14, m7Cp.greenInk, 'middle', '600'),
  // bottom row: reverse, blocked
  m7CcircleAc(100, 318),
  m7Ctxt(100, 364, 'AC source', 13, m7Cp.ink),
  m7Cline(124, 318, 230, 318, m7Cp.ink, 2.2),
  m7Cdiode(295, 318, 230, 318, 26, m7Cp.panel2, m7Cp.ink),
  m7Cline(308, 306, 332, 330, m7Cp.red, 3),
  m7Cline(308, 330, 332, 306, m7Cp.red, 3),
  m7Ctxt(355, 300, 'blocked', 12, m7Cp.red, 'middle', '600'),
  m7Cline(332, 318, 470, 318, m7Cp.ink, 2.2, '6 5'),
  m7Ctxt(390, 272, 'reverse: the valve shuts', 14, m7Cp.red, 'middle', '600'),
])

/** small AC source symbol (tilde in a panel circle) */
function m7CcircleAc(x: number, y: number): string {
  return (
    `<circle cx="${x}" cy="${y}" r="24" fill="${m7Cp.panel}" stroke="${m7Cp.ink}" stroke-width="2" />` +
    m7Ctxt(x, y + 7, '~', 22, m7Cp.ink)
  )
}

/** small bulb symbol (the load) */
function m7CcircleBulb(x: number, y: number): string {
  return (
    `<circle cx="${x}" cy="${y}" r="26" fill="${m7Cp.sep}" stroke="${m7Cp.orange}" stroke-width="2.2" />` +
    m7Cpath(`M ${x - 8} ${y + 8} L ${x} ${y - 8} L ${x + 8} ${y + 8}`, m7Cp.orange, 2)
  )
}

/* ------------------------------------------------------------------ */
/* FIGURE 2 — the half-wave waveform panel                             */
/* ------------------------------------------------------------------ */
const m7Cfig2 = m7Csvg(760, 360, 'Half-wave rectifier waveforms: the input sine swings above and below zero, the output keeps only the positive humps with flat zero gaps between them, and a dashed amber line marks the average at 0.31831 of the peak', [
  m7Crect(0, 0, 760, 360, m7Cp.paper),
  m7Ctxt(380, 26, 'Half wave: the sine enters, only the positive humps leave', 16, m7Cp.greenInk, 'middle', '600'),
  // input reference sine
  m7Cline(70, 120, 730, 120, m7Cp.sep, 1.4),
  m7Cwave(80, 730, 120, 38, (t) => Math.sin(2 * Math.PI * 2 * t), m7Cp.mid, 2.2),
  m7Ctxt(150, 66, 'input: swings both ways', 12, m7Cp.tealInk, 'middle', '600'),
  // output humps + axis
  m7Cline(70, 300, 730, 300, m7Cp.ink, 2),
  m7Carrow(80, 300, 80, 176, m7Cp.ink, 2),
  m7Ctxt(94, 182, 'v out', 13, m7Cp.ink, 'start'),
  m7Ctxt(722, 320, 'time', 12, m7Cp.ink, 'end'),
  m7Cwave(80, 730, 300, 110, (t) => Math.max(Math.sin(2 * Math.PI * 2 * t), 0), m7Cp.orange, 2.6),
  m7Cline(80, 265, 730, 265, m7Cp.amber, 2, '7 5'),
  m7Ctxt(728, 257, 'average 0.31831 Vₘ', 13, m7Cp.amber, 'end', '600'),
  m7Ctxt(161, 182, 'kept', 12, m7Cp.green, 'middle', '600'),
  m7Ctxt(486, 182, 'kept', 12, m7Cp.green, 'middle', '600'),
  m7Ctxt(324, 292, 'blocked', 12, m7Cp.red, 'middle', '600'),
  m7Ctxt(649, 292, 'blocked', 12, m7Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 3 — the full-wave bridge panel                               */
/* ------------------------------------------------------------------ */
const m7Cfig3 = m7Csvg(760, 400, 'Full-wave bridge rectifier: a diamond of four diodes fed at the top and bottom corners, the load across the right and left corners, and beside it the output with both humps kept and the average marked at 0.63662 of the peak', [
  m7Crect(0, 0, 760, 400, m7Cp.paper),
  m7Ctxt(380, 26, 'Full wave bridge: four valves fold both halves upward', 16, m7Cp.greenInk, 'middle', '600'),
  // the diamond
  m7Cpath('M 210 80 L 310 200 L 210 320 L 110 200 Z', m7Cp.ink, 2),
  m7Cdiode(210, 80, 310, 200, 17, m7Cp.amber, m7Cp.ink),
  m7Cdiode(210, 320, 310, 200, 17, m7Cp.amber, m7Cp.ink),
  m7Cdiode(110, 200, 210, 320, 17, m7Cp.amber, m7Cp.ink),
  m7Cdiode(110, 200, 210, 80, 17, m7Cp.amber, m7Cp.ink),
  m7Ctxt(277, 122, 'D1', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(277, 283, 'D3', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(143, 283, 'D2', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(143, 122, 'D4', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(210, 64, 'AC', 14, m7Cp.ink, 'middle', '600'),
  m7Ctxt(210, 344, 'AC', 14, m7Cp.ink, 'middle', '600'),
  m7Ctxt(330, 186, 'out +', 12, m7Cp.ink, 'start'),
  m7Ctxt(88, 192, 'out −', 12, m7Cp.ink, 'end'),
  m7Carrow(310, 200, 385, 200, m7Cp.green, 2.4),
  m7Crect(395, 160, 70, 80, m7Cp.panel, m7Cp.orange, 2, 6),
  m7Ctxt(430, 205, 'load', 14, m7Cp.greenInk, 'middle', '600'),
  m7Cpath('M 110 200 L 60 200 L 60 352 L 410 352 L 410 244', m7Cp.ink, 2.2),
  // the output wave: both humps kept
  m7Cline(520, 290, 745, 290, m7Cp.ink, 2),
  m7Carrow(520, 290, 520, 150, m7Cp.ink, 2),
  m7Ctxt(534, 158, 'v out', 12, m7Cp.ink, 'start'),
  m7Cwave(520, 745, 190, 100, (t) => Math.abs(Math.sin(2 * Math.PI * 2 * t)), m7Cp.orange, 2.6),
  m7Cline(520, 126, 745, 126, m7Cp.amber, 2, '7 5'),
  m7Ctxt(743, 118, 'average 0.63662 Vₘ', 12, m7Cp.amber, 'end', '600'),
  m7Ctxt(632, 316, 'two humps per cycle', 12, m7Cp.tealInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 4 — the capacitor filter panel                               */
/* ------------------------------------------------------------------ */
const m7Cfig4 = m7Csvg(760, 340, 'Capacitor filter output: a sawtooth that discharges from the 10 volt peak down to the 5 volt valley and snaps back up at every hump, with the dc mean marked at 7.5 volts and a red bracket measuring the 5 volt ripple', [
  m7Crect(0, 0, 760, 340, m7Cp.paper),
  m7Ctxt(380, 26, 'The capacitor filter: the reservoir refills at every hump', 16, m7Cp.greenInk, 'middle', '600'),
  m7Cline(70, 270, 730, 270, m7Cp.ink, 2),
  m7Carrow(80, 270, 80, 55, m7Cp.ink, 2),
  m7Ctxt(95, 62, 'v out', 13, m7Cp.ink, 'start'),
  m7Ctxt(722, 290, 'time', 12, m7Cp.ink, 'end'),
  m7Ctxt(70, 64, '10 V', 12, m7Cp.ink, 'end'),
  m7Ctxt(70, 169, '5 V', 12, m7Cp.ink, 'end'),
  m7Cline(90, 60, 380, 165, m7Cp.orange, 2.6),
  m7Cline(380, 165, 406, 60, m7Cp.orange, 2.6),
  m7Cline(406, 60, 696, 165, m7Cp.orange, 2.6),
  m7Cline(696, 165, 722, 60, m7Cp.orange, 2.6),
  m7Cline(90, 112, 730, 112, m7Cp.teal, 2, '7 5'),
  m7Ctxt(726, 106, 'dc mean 7.5 V', 13, m7Cp.tealInk, 'end', '600'),
  m7Cvmeasure(430, 60, 165, m7Cp.red, 1.8),
  m7Ctxt(430, 48, 'Vr = 5.0 V', 13, m7Cp.red, 'middle', '600'),
  m7Ctxt(140, 44, 'peak 10 V', 12, m7Cp.ink, 'start'),
  m7Ctxt(368, 184, 'valley 5 V', 12, m7Cp.ink, 'middle'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the V_m = 20 dc ledgers as bars                */
/* ------------------------------------------------------------------ */
const m7CfigS1 = m7Csvg(440, 220, 'Two bars compare the dc outputs at a 20 volt peak: the half-wave bar stands at 6.3662 volts and the full-wave bar at 12.7324 volts, exactly twice as tall, with a dashed tie marking the doubling', [
  m7Crect(0, 0, 440, 220, m7Cp.paper),
  m7Ctxt(220, 24, 'The Vₘ = 20 ledgers', 15, m7Cp.greenInk, 'middle', '600'),
  m7Cline(50, 185, 390, 185, m7Cp.ink, 2),
  m7Crect(100, 115, 70, 70, m7Cp.panel, m7Cp.amber, 2),
  m7Ctxt(135, 107, '6.3662 V', 13, m7Cp.ink, 'middle', '600'),
  m7Ctxt(135, 203, 'half wave', 12, m7Cp.ink),
  m7Crect(250, 45, 70, 140, m7Cp.panel2, m7Cp.orange, 2),
  m7Ctxt(285, 37, '12.7324 V', 13, m7Cp.ink, 'middle', '600'),
  m7Ctxt(285, 203, 'full wave', 12, m7Cp.ink),
  m7Cline(170, 115, 250, 115, m7Cp.orange, 1.6, '5 4'),
  m7Ctxt(212, 109, '× 2', 12, m7Cp.orange, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the worked filter ledger as a mini sawtooth    */
/* ------------------------------------------------------------------ */
const m7CfigS2 = m7Csvg(440, 210, 'Mini sawtooth of the worked filter ledger: the output swings between the 10 volt peak and the 5 volt valley, the dashed teal line sits at the 7.5 volt mean, and a red bracket measures the 5 volt ripple', [
  m7Crect(0, 0, 440, 210, m7Cp.paper),
  m7Ctxt(220, 22, 'The worked filter ledger', 14, m7Cp.greenInk, 'middle', '600'),
  m7Cline(40, 180, 410, 180, m7Cp.ink, 2),
  m7Cline(50, 40, 210, 110, m7Cp.orange, 2.4),
  m7Cline(210, 110, 230, 40, m7Cp.orange, 2.4),
  m7Cline(230, 40, 390, 110, m7Cp.orange, 2.4),
  m7Cline(50, 75, 400, 75, m7Cp.teal, 1.8, '6 4'),
  m7Ctxt(404, 70, '7.5 V mean', 12, m7Cp.tealInk, 'end', '600'),
  m7Ctxt(56, 36, '10 V', 12, m7Cp.ink, 'start'),
  m7Ctxt(216, 124, '5 V', 12, m7Cp.ink, 'start'),
  m7Cvmeasure(240, 40, 110, m7Cp.red, 1.8),
  m7Ctxt(258, 82, 'Vr = 5.0 V', 12, m7Cp.red, 'start', '600'),
  m7Ctxt(396, 196, 'time', 12, m7Cp.ink, 'end'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the center-tap PIV craft                       */
/* ------------------------------------------------------------------ */
const m7CfigS3 = m7Csvg(440, 230, 'Center-tap secondary winding: the full winding spans 2 times the peak voltage while each half winding spans one peak, and the note explains that the diode blocking on the idle half must hold the whole 2 times peak voltage', [
  m7Crect(0, 0, 440, 230, m7Cp.paper),
  m7Ctxt(220, 24, 'Why the center tap diode holds 2 Vₘ', 14, m7Cp.greenInk, 'middle', '600'),
  m7Cvmeasure(60, 70, 190, m7Cp.orange, 1.8),
  m7Ctxt(80, 62, '2 Vₘ', 14, m7Cp.orange, 'middle', '600'),
  m7Cline(60, 95, 220, 95, m7Cp.teal, 1.8),
  m7Ctxt(140, 88, 'Vₘ', 12, m7Cp.tealInk, 'middle', '600'),
  m7Cline(220, 95, 380, 95, m7Cp.teal, 1.8),
  m7Ctxt(300, 88, 'Vₘ', 12, m7Cp.tealInk, 'middle', '600'),
  m7Crect(60, 115, 320, 30, m7Cp.panel, m7Cp.ink, 2),
  m7Ctxt(220, 134, 'secondary winding', 12, m7Cp.greenInk, 'middle', '600'),
  m7Cdot(220, 145, m7Cp.ink, 3),
  m7Cline(220, 145, 220, 185, m7Cp.ink, 2),
  m7Ctxt(220, 202, 'center tap', 12, m7Cp.ink),
  m7Ctxt(220, 222, 'D2 blocks while D1 conducts: it must hold the whole 2 Vₘ', 12, m7Cp.ink),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod7C: Lesson = {
  id: 'mod-rectifiers-and-transistors',
  number: '7.3',
  title: 'Rectifiers and Transistors',
  concepts: [
    'rectifier as a one-way valve',
    'half-wave and full-wave rectification',
    'ripple factor register 1.21 vs 0.48',
    'peak inverse voltage craft',
    'capacitor filter and the I/(2fC) law',
    'rectification efficiency 40.6 vs 81.2 percent',
    'the transistor as the third terminal',
  ],
  objectives: [
    'by the end you will read any rectifier circuit as a one-way valve and predict which half-cycles survive',
    'by the end you will derive and use V_dc = V_m/π and 2V_m/π for the half-wave and full-wave dc outputs',
    'by the end you will quote the register pairs: ripple 1.21 against 0.48, efficiency 40.6 against 81.2, and the PIV craft',
    'by the end you will size a capacitor filter with Vr ≈ I/(2fC) and predict the 1/C law',
    'by the end you will explain why the bridge stresses its diodes half as hard as the center tap',
  ],
  prerequisites: ['mod-pn-junction', 'mod-doping-and-carriers'],
  sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Job: One-Way Streets for Current' },
    { kind: 'para', text: 'Picture the turnstile at a metro gate. Push it from the entry side and it swings, letting you through. Push it from the exit side and it locks, refusing to budge. Same bar, same hinge — but the traffic it allows runs one way only. A diode wired into a circuit is exactly that turnstile for electric current: lesson 7.2 built the p-n junction, and you saw that it conducts happily when forward biased, past the 0.7 V knee register for silicon, and conducts essentially nothing when reverse biased. The census pinned it: reverse the voltage by half a volt and the current ratio I/I₀ sits at −1, meaning just the tiny saturation trickle. One direction open, the other shut.' },
    { kind: 'para', text: 'Now hand that turnstile an alternating voltage — the kind the wall socket supplies, swinging positive then negative, fifty times a second in India at 50 Hz. The positive half pushes current the way the diode lets it pass; the negative half pushes the way the diode refuses. So the load sees current only during the positive half-cycles: a choppy, one-directional, pulsating flow. That conversion — alternating in, one-directional out — is the single most common job in electronics, and every phone charger, laptop adapter and laboratory power supply performs it before anything else happens inside the box.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by a rectifier', text: 'A rectifier is said to be an electronic circuit that converts alternating voltage, which reverses direction every half-cycle, into direct voltage of one fixed polarity, by conducting current only when the input pushes in the allowed direction. In five-year-old words: it is the turnstile for electricity — the push from one side walks right through, the push from the other side bumps into a locked bar, so the back-and-forth shove becomes a one-way shove that always drives the same way around the loop.' },
    { kind: 'figure', caption: 'The one-way valve, drawn. The top row wires the diode forward: its triangle points along the easy direction, the green arrow shows current sweeping through the load, and the bulb lights. The bottom row flips the diode: the same source now pushes against the bar, a red cross marks the shut path, and only the faintest leakage would ever sneak past. Every rectifier you will ever draw is this picture with more diodes added.', svg: m7Cfig1 },
    { kind: 'para', text: 'Read the figure once more with the meter in your mind. The source is identical in both rows — same sine, same peak. Only the diode orientation changed. That is the deep point of this lesson: rectification is not a property of the source; it is a property of the wiring around the valve. Hold onto the turnstile picture, because the entire chapter from here — filters that smooth the chop, bridges that double the flow, and the transistor that adds a third leg — grows out of this one panel.' },
    { kind: 'heading', text: 'The Half-Wave Rectifier: Keep Half, Lose Half' },
    { kind: 'para', text: 'Now build the simplest rectifier. Take one diode. Put it in series with the load, across the alternating source. During the positive half-cycle the anode rides above the cathode, the junction forward biases, and the turnstile opens: the load gets the hump. During the negative half-cycle the anode sits below the cathode, the junction reverse biases, and the load gets nothing but the leakage whisper. The circuit is called a half-wave rectifier, and the name is the whole description: half of every wave survives, the other half is thrown away.' },
    { kind: 'para', text: 'What does the load actually receive, on average? Think of it as billing. A steady battery of voltage V_dc would push the same total charge around the loop in one period as the choppy hump-train does. That battery voltage is the dc value — the average of the output taken over the full period. The hump lasts half the period and the flat zero lasts the other half, so the average must come from integrating the half-sine and dividing by the whole period. That little piece of bookkeeping is worth deriving once, slowly, because the exam quotes the result forever after.' },
    { kind: 'equation', latex: 'V_{dc} = \\frac{1}{2\\pi}\\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta = \\frac{V_m}{\\pi},\\qquad V_{rms} = \\frac{V_m}{2}', note: 'The dc value is the signed area of one hump divided by the full period. The rms rides on the half-cycle only too: the heating power of the hump-train equals that of a sine of peak V_m switched on for half the time.' },
    { kind: 'derivation', title: 'Why the average of the half-sine is V_m over π', statement: 'One diode keeps one hump per period. The chain below integrates that hump over the full period and lands on the exact dc fraction.', steps: [
      { label: 'Split the period', formula: '\\int_0^{2\\pi} v(\\theta)\\,d\\theta = \\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta + \\int_{\\pi}^{2\\pi} 0\\,d\\theta', explanation: 'The diode conducts only on the positive half, so the output is the sine there and a flat zero everywhere else. Only the first integral carries area.' },
      { label: 'Integrate the half-sine', formula: '\\int_0^{\\pi} \\sin\\theta\\,d\\theta = \\big[-\\cos\\theta\\big]_0^{\\pi} = 1 - (-1) = 2', explanation: 'The antiderivative of sine is minus cosine. At π it gives minus minus one; at 0 it gives minus one; the difference is exactly 2.' },
      { label: 'Divide by the whole period', formula: 'V_{dc} = \\frac{1}{2\\pi} \\cdot V_m \\cdot 2 = \\frac{V_m}{\\pi}', explanation: 'The area V_m times 2 is spread over the full period 2π. One factor of 2 cancels, and the peak shrinks by π.' },
      { label: 'Book the rms for later', formula: 'V_{rms} = \\sqrt{\\frac{1}{2\\pi}\\int_0^{\\pi} V_m^2\\sin^2\\theta\\,d\\theta} = \\frac{V_m}{2}', explanation: 'The same half-period logic on the square of the wave gives an rms of exactly half the peak — the number the ripple and efficiency ledgers need next.' },
    ], result: '$V_{dc} = V_m/π = 0.31831 V_m$, and the rms is $V_m/2$' },
    { kind: 'para', text: 'Read the number slowly. One over π is 0.318309886, quoted to five places as 0.31831. So the dc output is just under a third of the peak: a 20 V peak leaves only 6.3662 V of steady equivalent. Our own numeric integration of the hump-train — millions of tiny slices, summed — returns the same 1/π to six places, which is the kind of cross-check you should never skip. And note the rhythm: one hump arrives per input cycle, so the output frequency equals the input frequency, f_out = f_in. The half-wave rectifier never invents extra humps; it only deletes them.' },
    { kind: 'figure', caption: 'The half-wave story in two waves. The lime wave is the input sine, swinging above and below zero. The orange wave is the output at the load: the positive humps pass untouched, and where the input swung negative the output lies flat on the axis — those gaps are the blocked half-cycles. The dashed amber line sits at 0.31831 of the peak: the battery voltage that would deliver the same charge per cycle. Notice how far below the crest it runs — most of each hump is fluctuation, not dc.', svg: m7Cfig2 },
    { kind: 'para', text: 'Is that orange line a good dc supply? Far from it. The output wobbles from the full peak down to zero, twice per cycle if you count the fall and the flat. Engineers price that wobble with the ripple factor, written r: take the ratio of rms to dc, square it, subtract one, and take the square root. For the half-wave output the rms-to-dc ratio is π/2 = 1.5708, so r = the square root of (1.5708 squared minus 1) = the square root of 1.4674 = 1.211. The register quotes it as 1.21.' },
    { kind: 'callout', tone: 'insight', title: 'A ripple above 1: more wobble than level', text: 'A ripple factor of 1.21 says the fluctuating part of the output is 121 percent of the dc part — the wobble is bigger than the level. The half-wave output is not really dc with a ripple on top; it is a hump-train with a small dc component hiding under it. That is why no serious supply stops at the diode. The filter of section four exists precisely to crush this number toward zero.' },
    { kind: 'para', text: 'Now price the rectifier itself. Rectification efficiency is the dc power delivered to the load divided by the ac power the source spends. For a resistive load it collapses to the square of the dc-to-rms ratio: (2/π) squared, which is 4/π² = 0.4053. So the theoretical ceiling is about 0.405 — barely two fifths of the input power ever becomes dc, even in a perfect diode. The standard register quotes 40.6 percent: books that round π to 3.14 first get 4/9.8596 = 0.406, and the register stuck. Real circuits land lower still, because the diode drops its 0.7 V knee and the wiring warms up.' },
    { kind: 'para', text: 'One more register before the upgrades, and it is about stress. During the blocked half-cycle the diode is off, and the full source peak sits across its terminals — cathode riding at the crest, anode dragged to the trough. The peak inverse voltage, PIV for short, is the reverse voltage a diode must survive without breaking down. The half-wave circuit is gentle here: PIV = V_m, exactly the source peak. Choose a diode rated above it and the circuit is safe. The fuller circuits below are less forgiving, which is where the PIV craft earns its own section.' },

    { kind: 'heading', text: 'The Full-Wave Rectifier: Both Humps, One Direction' },
    { kind: 'para', text: 'Throwing away half of every cycle should bother you. The negative half is perfectly good energy; only its direction is wrong. So fix the direction instead of discarding the half. Two classic wirings do this. The center-tap rectifier uses a transformer secondary wound with a middle connection and two diodes, one on each half winding: each diode conducts on its own half-cycle, and the center tap ties the two outputs into one load. The bridge rectifier uses four diodes in a diamond and no special winding: two valves steer the current on the positive half, the other two on the negative half. Both are called full-wave rectifiers, and both deliver the same gift: both halves of the input, turned to point the same way.' },
    { kind: 'para', text: 'Follow one negative half through the bridge. The current enters the diamond at the bottom corner, escapes through whichever two diodes face the load, crosses the load in the same direction as before, and returns to the source. The polarity across the load never flips. So the output is the absolute value of the sine: every trough folded up into a crest. Two humps now arrive per input cycle, and that rhythm change is a register of its own: the output frequency doubles, f_out = 2f_in. A 50 Hz mains feed becomes a 100 Hz hump-train before any filter is added.' },
    { kind: 'figure', caption: 'The bridge and its reward. Left: the four-diode diamond, fed across the top and bottom corners marked AC, with the load hung across the right and left corners. D1 and D3 steer one half-cycle, D2 and D4 the other; whichever pair conducts, current crosses the load the same way. Right: the output — no flat gaps anymore, humps back to back — and the dashed amber average now sits at 0.63662 of the peak, exactly twice the half-wave line.', svg: m7Cfig3 },
    { kind: 'para', text: 'How much dc does the folded wave carry? Reason it in one breath: the fold keeps the positive humps and stacks a second copy of them where the gaps used to be. Same period, double the area. So the average must be exactly double the half-wave average. The engine states it as an identity, not an approximation: 2/π equals 2 times 1/π, digit for digit. The full-wave dc register is V_dc = 2V_m/π = 0.63662 V_m. Two thirds of the peak, more or less — a proper supply now, not a trickle.' },
    { kind: 'derivation', title: 'The full-wave average: the fold doubles the area', statement: 'The folded output is the absolute value of the sine. Integrating it over the period and dividing gives the full-wave dc register, with the exact doubling built in.', steps: [
      { label: 'Fold the negative half', formula: 'v(\\theta) = |V_m\\sin\\theta|', explanation: 'The bridge wiring flips the polarity of every negative half-cycle, so the output equals the absolute value of the sine: troughs become crests.' },
      { label: 'Double the half-sine area', formula: '\\int_0^{2\\pi} |V_m\\sin\\theta|\\,d\\theta = 2 \\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta = 4V_m', explanation: 'The folded wave repeats the positive hump twice per period, so the area is exactly twice the half-wave area you already integrated: 2 times 2V_m makes 4V_m.' },
      { label: 'Divide by the whole period', formula: 'V_{dc} = \\frac{4V_m}{2\\pi} = \\frac{2V_m}{\\pi} = 2 \\cdot \\frac{V_m}{\\pi}', explanation: 'Same divisor as before, double the area: the doubling survives the division untouched, which is why the 2× tie is exact, not accidental.' },
    ], result: '$V_{dc} = 2V_m/π = 0.63662 V_m$, exactly twice the half-wave dc' },
    { kind: 'para', text: 'The smoother output shows up in the ripple ledger too. The rms of the full-wave output is V_m/√2 = 0.70711 V_m, because the square of the folded wave is the same as a full sine\'s. The rms-to-dc ratio is π/(2√2) = 1.1107, and the ripple factor works out to the square root of 0.2337 = 0.4834, quoted as 0.48. Compare the pair: 1.21 against 0.48. The ratio 0.48/1.21 is about 0.40, so the full-wave ripple is roughly 40 percent of the half-wave ripple — less than half the wobble, before any capacitor appears.' },
    { kind: 'para', text: 'The efficiency doubles with the same exactness. The full-wave ledger runs (V_dc/V_rms) squared with both doors improved: it becomes 8/π² = 0.8106, and 0.8106 is exactly 2 times 0.4053. The register quotes 81.2 percent against 40.6 percent, and the doubling is the register\'s whole point: 81.2 = 2 × 40.6. Four diodes instead of one buy you double the dc per unit of ac input — the lost half-cycle comes back to work. That pairing, one number and its exact double, is among the most asked rows in this chapter\'s exam table.' },
    { kind: 'para', text: 'The price is the stress ledger. In the center-tap circuit, while one diode conducts, the other diode\'s anode sits at the bottom of its half winding while its cathode is pulled to the crest of the opposite half — the full winding, peak to peak, lands across the idle diode. So the center-tap PIV register is 2V_m: twice the peak of one half winding. The bridge is gentler. Its idle diodes see only the source peak shunted through a conducting diode, so the bridge PIV register is V_m. Same output, very different diode ratings — the craft that section five works out line by line.' },
    { kind: 'table', caption: 'The half-wave against the full-wave register: the exam\'s favorite comparison table. Every cell is a pinned number from this lesson, and the tie column tells you which rows double exactly and which only smooth.', head: ['Register', 'Half-wave', 'Full-wave', 'The tie'], rows: [
      ['dc output', 'V_m/π = 0.31831 V_m', '2V_m/π = 0.63662 V_m', 'exactly 2×'],
      ['rms output', 'V_m/2 = 0.5 V_m', 'V_m/√2 = 0.70711 V_m', 'not 2×'],
      ['ripple factor', '1.21 (fuller run 1.211)', '0.48 (fuller run 0.4834)', 'about 40 percent of it'],
      ['efficiency', '40.6 percent', '81.2 percent', 'exactly 2×'],
      ['PIV per diode', 'V_m', '2V_m center tap; V_m bridge', 'bridge halves the stress'],
      ['output frequency', 'f_in', '2f_in', 'two humps per cycle'],
      ['diodes needed', '1', '2 center tap; 4 bridge', 'more valves, smoother flow'],
    ] },
    { kind: 'para', text: 'Read the table row by row, because each row is one exam question wearing a costume. The dc row and the efficiency row double exactly — the fold\'s arithmetic. The rms row does not double, and papers love that trap: 0.5 against 0.70711, not 1.0. The ripple row improves by about a factor of 2.5, not 2. The PIV row splits the full-wave answer in two: quote both registers or lose the mark. The frequency row is the fastest giveaway on any waveform sketch: count humps per cycle and you have identified the circuit.' },

    { kind: 'heading', text: 'The Capacitor Filter: Smoothing the Sawtooth' },
    { kind: 'para', text: 'A ripple of 0.48 is progress, but your phone wants better. The fix is wonderfully domestic: put a reservoir beside the load. A water tank smooths a stuttering pump — when the pump gushes, the tank fills; when the pump pauses, the tank feeds the house. The electrical tank is a capacitor, and the circuit is called a capacitor filter: the capacitor sits in parallel with the load, right after the rectifier. It charges to the crest of each hump, and when the hump falls away the diode shuts and the capacitor alone feeds the load.' },
    { kind: 'para', text: 'Watch one cycle. Near the crest the diode conducts and the capacitor snaps up to the peak. The hump passes, the diode closes, and the load drains the capacitor: the voltage sags gently downward. Then the next hump arrives, overtakes the sagging capacitor, and the diode opens for a quick refill. The output is now a sawtooth — a slow glide down, a sharp jump up, repeating. With a full-wave rectifier feeding it, the refills arrive every half input cycle, so the drain window is 1/(2f) seconds. That window is the whole design formula in disguise.' },
    { kind: 'equation', latex: 'V_r \\approx \\frac{I}{2fC},\\qquad V_{dc} \\approx V_m - \\frac{V_r}{2}', note: 'The discharge moves roughly Q = I × t, so the sag is the load current times the drain window 1/(2f) divided by the capacitance. The dc mean sits halfway up the sawtooth: the peak minus half the ripple.' },
    { kind: 'example', title: 'The filter ledger, worked', steps: [
      'Sol. Take the pinned ledger: V_m = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz, full-wave feeding the filter.',
      'Take the drain window: the humps arrive every 1/(2f) = 1/100 = 0.01 s, half an input cycle each.',
      'Now, price the sag: Vr ≈ I/(2fC) = 0.05/(100 × 10⁻⁴) = 0.05/0.01 = 5.0 V.',
      'So, the output sawtooths between the 10 V crest and the 5 V valley: a 5.0 V swing.',
      'Check the mean: V_dc ≈ V_m − Vr/2 = 10 − 2.5 = 7.5 V, the halfway line of the sawtooth.',
      'Hence the 100 µF reservoir lifts the raw 0.63662 × 10 = 6.3662 V hump-train to a 7.5 V rail with 5 V of visible ripple — smoother, but still loose.',
    ], answer: 'Vr = 5.0 V; the dc mean sits at about 7.5 V.' },
    { kind: 'figure', caption: 'The reservoir at work. The orange sawtooth glides down from the 10 V crest to the 5 V valley while the load drains the capacitor, then snaps back up at each refill. The dashed teal line is the dc mean at 7.5 V, halfway up the swing, and the red bracket measures the ripple Vr = 5.0 V. Make the tank bigger and the glide flattens toward that teal line — that is the whole art of filter design.', svg: m7Cfig4 },
    { kind: 'para', text: 'The formula is a law of proportions, and the exam asks it as one. Ripple scales linearly with the load current I: double the drain and the sag doubles, from 5.0 V to 10.0 V at 100 mA. It scales as 1/f: a 100 Hz hump-train (the full-wave gift) drains in half the window and sags to 2.5 V. And it scales as 1/C, the law the section title names: doubling the tank to 200 µF halves the sag to 2.5 V and lifts the mean to 8.75 V; quadrupling it to 400 µF quarters the sag to 1.25 V and lifts the mean to 9.375 V. Bigger tank, flatter line, steadier rail.' },
    { kind: 'callout', tone: 'warn', title: 'Bigger C is not free', text: 'The 1/C law tempts you to bolt on an enormous capacitor. Two costs bite back. First, at switch-on the discharged tank looks like a short circuit, and the surge current that rushes in stresses the diodes — real supplies add a small series resistor to tame it. Second, the refill pulses become tall and narrow, so the diodes carry their current in sharp spikes that heat them unevenly. The exam only asks the form Vr ≈ I/(2fC), but the honest engineer remembers the surge.' },

    { kind: 'heading', text: 'The Worked DC Ledgers and the PIV Craft' },
    { kind: 'para', text: 'The exam\'s favorite read goes like this: given the peak, produce the dc. One multiplication each way, from the two pinned fractions. At V_m = 20 V the half-wave ledger gives 20/π = 6.3662 V, and the full-wave ledger gives 40/π = 12.7324 V — and the second is exactly twice the first, because 0.63662 is exactly twice 0.31831. Work it once slowly, then keep the pair as a template for every peak the paper throws at you.' },
    { kind: 'para', text: 'The same read extends down the rest of the register, because every row is a fraction of the same peak. The rms rows: the half-wave rms is half the peak, 10.0 V at V_m = 20, and the full-wave rms is V_m/√2 = 20/√2 = 14.1421 V. The ripple rows are pure ratios — 1.21 and 0.48 — so they never change with the peak at all. Only the PIV row grows with the winding: 20 V of hold-off for a half-wave or bridge diode at this peak, twice that for a center-tap diode. One peak in, every row out — that is what makes the register worth memorizing as fractions.' },
    { kind: 'example', title: 'The V_m = 20 ledgers, worked', steps: [
      'Sol. Take the peak: V_m = 20 V, sine input, resistive load.',
      'Now, the half-wave read: V_dc = V_m/π = 20/π = 6.3662 V — the 0.31831 fraction times 20.',
      'Take the full-wave read: V_dc = 2V_m/π = 40/π = 12.7324 V — the 0.63662 fraction times 20.',
      'Check the tie: 12.7324 = 2 × 6.3662 exactly; the fold doubled the area and the divisor stayed put.',
      'Hence quote the pair with the doubling named, and the mark is yours: 6.3662 V and 12.7324 V.',
    ], answer: 'Half-wave 6.3662 V; full-wave 12.7324 V — exactly twice.' },
    { kind: 'para', text: 'Now the PIV craft, worked for the center tap, because this is where papers harvest marks. The trick is to look at the idle diode at the exact instant the other diode conducts. Suppose the top half winding is at its crest: D1 conducts, and D1\'s cathode — tied to the load\'s top rail — rides at +V_m above the center tap. At that same instant D2\'s anode, hanging on the bottom half winding, sits at −V_m. The voltage across D2 is the difference: +V_m minus −V_m, which is 2V_m. Walk it in steps and the factor of 2 stops being a memorized register and becomes obvious.' },
    { kind: 'list', marker: 'roman', items: [
      'Pick the instant: the top half winding stands at its crest, so D1 is forward biased and conducting.',
      'Fix the cathode rail: through the conducting D1, the load rail rides at +V_m above the center tap.',
      'Read the idle anode: the bottom half winding is at its trough, so D2\'s anode sits at −V_m.',
      'Subtract across the idle diode: V_D2 = −V_m − (+V_m) = −2V_m, so D2 must hold 2V_m in reverse.',
      'Set the rating: any diode in a center-tap full-wave rectifier needs PIV of 2V_m, at 15 V per half winding that is 30 V of hold-off.',
    ] },
    { kind: 'para', text: 'The bridge earns its popularity on this exact ledger. Its idle diodes never see the whole winding: the source peak reaches them shunted through one conducting diode, so each must hold only V_m. Same dc output, same 81.2 percent, same doubled frequency — but half the reverse stress per diode, and no special tapped winding. At a 15 V peak the center-tap diode waits under 30 V of reverse pressure while the bridge diode waits under 15 V; the ratio is exactly 2. That is why the bridge diamond, four cheap diodes on one chip, won the mass market the moment diodes became integrated circuits.' },

    { kind: 'heading', text: 'The Transistor Named: The Third Terminal' },
    { kind: 'para', text: 'Rectifiers deliver steady power, but power alone runs nothing clever. A radio needs a signal steered and amplified; a logic circuit needs a switch that flips on command. Both jobs ask for a valve with a handle — a third terminal that decides how hard the other two conduct. That part is the transistor: a three-legged semiconductor device in which a small current at the control leg (the base) commands a much larger current between the other two legs (the collector and the emitter). Chapter 7.1 built the doped crystal it lives on; lesson 7.2 built the junctions it is made of; now the junctions get a handle.' },
    { kind: 'para', text: 'Keep the turnstile picture and add one twist: the transistor\'s turnstile has a guard. Push current into the base leg, and the guard opens the collector-to-emitter gate wide. Ease the base current off, and the gate pinches shut. The gate current is large; the guard current is small; the ratio is the current gain β, and lesson 7.6 will pin it with real ledgers (β = 100 and its α = 0.990099 twin). Lesson 7.5 will seat the same three legs in three configurations — common base, common emitter, common collector — and lesson 7.4 will snap the gate fully open and fully shut as a logic switch. Every one of those lessons starts here, at the naming of the third terminal.' },
    { kind: 'callout', tone: 'historical', title: 'Two chips in two years', text: 'The integrated circuit arrived twice, almost together. In 1958 Jack Kilby, at Texas Instruments, built the first IC: several components carved into one sliver of germanium, wired by hand. In 1959 Robert Noyce, at Fairchild, solved the wiring with his planar process — components and their interconnects printed onto silicon in layers — the design every chip since has followed. Both men were standing on the 1947 transistor. Once rectifiers, filters and transistors could share one die, the power supply shrank from a shelf to a square centimeter.' },
    { kind: 'para', text: 'And the transistor pays its rent inside this very lesson\'s circuits. A transistor in series after the filter can watch the output and trim it — the series regulator idea — holding the rail steady while the load current wanders. Switching supplies go further, chopping and rectifying at high frequency so the 1/f law of the filter shrinks the ripple without giant capacitors. None of that changes the registers you learned here; it just builds on them. Diode physics decides what is possible; the transistor decides how tightly you can hold it.' },
    { kind: 'callout', tone: 'exam', title: 'What the paper asks from 7.3', text: 'JEE Main and NEET ask this lesson as a register, verbatim. The dc fractions: 0.31831 V_m and 0.63662 V_m, with the exact doubling. The ripple pair: 1.21 and 0.48. The efficiency pair: 40.6 and 81.2 percent, with 81.2 = 2 × 40.6. The PIV craft: V_m for half-wave and bridge, 2V_m for the center tap. The frequency: f_out = f_in versus 2f_in. The filter form Vr ≈ I/(2fC) with the 5.0 V and 7.5 V ledger. Memorize the pairs as pairs — every wrong option in the paper is one member of a pair wearing the other\'s clothes.' },

    { kind: 'heading', text: 'The Register at a Glance' },
    { kind: 'para', text: 'Compress the lesson into one breath before the drill. A diode is a one-way valve; one diode keeps half the wave; two or four fold the wave whole; a capacitor tank rides the fold and sags a little between refills; the sag shrinks as the tank grows. Everything the exam asks is a number attached to one of those five clauses, and the table of terms below pins the vocabulary to the numbers.' },
    { kind: 'para', text: 'Say each term\'s gloss out loud once, because the exam phrases questions in the gloss, not the name. A question that says one-way valve wants the rectifier rows; one that says smoother output wants the ripple pair; one that says diode stress wants the PIV craft; one that says reservoir wants the filter law. The vocabulary is the question paper\'s own indexing system — learn the index and you find the right register before you even start computing.' },
    { kind: 'terms', items: [
      { term: 'Rectifier', def: 'A circuit that converts alternating voltage into one-polarity voltage by conducting only when the input pushes in the allowed direction; the diode\'s turnstile job.' },
      { term: 'Half-wave rectifier', def: 'One diode in series with the load: keeps the positive humps, blocks the negative half. V_dc = 0.31831 V_m, ripple 1.21, efficiency 40.6 percent, PIV = V_m.' },
      { term: 'Full-wave rectifier', def: 'Two diodes on a center-tapped winding, or four in a bridge: both half-cycles delivered in one direction. V_dc = 0.63662 V_m, ripple 0.48, efficiency 81.2 percent, f_out = 2f_in.' },
      { term: 'Ripple factor (r)', def: 'The fluctuating part of the output measured against its dc part: r = the square root of ((V_rms/V_dc) squared minus 1). The registers are 1.21 and 0.48.' },
      { term: 'Peak inverse voltage (PIV)', def: 'The largest reverse voltage a rectifier diode must hold while blocking. Registers: V_m for the half-wave and the bridge, 2V_m for the center tap.' },
      { term: 'Capacitor filter', def: 'A tank capacitor across the load that charges at each crest and feeds the load between humps. Ripple Vr ≈ I/(2fC); the worked ledger gives 5.0 V of ripple on a 7.5 V mean.' },
      { term: 'Transistor', def: 'A three-terminal semiconductor device: a small base current commands a large collector-to-emitter current. The chapter\'s doorway to switching and amplification, and to the IC era of 1958 and 1959.' },
    ] },
    { kind: 'para', text: 'Carry the five formula cards below as the whole lesson\'s armor. Each card is one exam row, and each note is the arithmetic that proves the row. If you can rebuild the 5.0 V and 7.5 V filter ledger from the fourth card, and the 30 V center-tap hold-off from the fifth, you own this lesson — everything else is reading the question carefully.' },
    { kind: 'formula', name: 'The dc ledgers', latex: 'V_{dc} = \\frac{V_m}{\\pi} = 0.31831\\,V_m \\;\\; (\\text{half-wave}), \\qquad V_{dc} = \\frac{2V_m}{\\pi} = 0.63662\\,V_m \\;\\; (\\text{full-wave})', note: 'The half-sine average and its exact double. At V_m = 20 V the pair reads 6.3662 V and 12.7324 V.' },
    { kind: 'formula', name: 'The ripple registers', latex: 'r_{HW} = \\sqrt{\\frac{\\pi^2}{4} - 1} \\approx 1.21, \\qquad r_{FW} = \\sqrt{\\frac{\\pi^2}{8} - 1} \\approx 0.48', note: 'From the rms-to-dc ratios π/2 = 1.5708 and π/(2√2) = 1.1107. The fuller runs give 1.211 and 0.4834; the full-wave wobble is about 40 percent of the half-wave wobble.' },
    { kind: 'formula', name: 'The efficiency registers', latex: '\\eta_{HW} = \\left(\\frac{2}{\\pi}\\right)^{2} = 0.4053 \\approx 40.6\\%, \\qquad \\eta_{FW} = \\frac{8}{\\pi^2} = 0.8106 \\approx 81.2\\% = 2\\,\\eta_{HW}', note: 'The exact doubling: 8/π² is exactly twice 4/π², and the registers keep it: 81.2 = 2 × 40.6.' },
    { kind: 'formula', name: 'The capacitor filter law', latex: 'V_r \\approx \\frac{I}{2fC}, \\qquad V_{dc} \\approx V_m - \\frac{V_r}{2}', note: 'The worked ledger: I = 50 mA, f = 50 Hz, C = 100 µF, V_m = 10 V gives Vr = 5.0 V and V_dc ≈ 7.5 V. Ripple scales as I, as 1/f, and as 1/C.' },
    { kind: 'formula', name: 'The PIV registers', latex: 'PIV_{HW} = V_m, \\qquad PIV_{center\\ tap} = 2V_m, \\qquad PIV_{bridge} = V_m', note: 'The idle center-tap diode sees the whole winding, crest to trough. At 15 V per half winding it must hold 30 V; the bridge diode holds only 15 V.' },
    { kind: 'equation', latex: '\\frac{2V_m}{\\pi} = 2 \\times \\frac{V_m}{\\pi} \\qquad \\text{and} \\qquad \\frac{8}{\\pi^2} = 2 \\times \\frac{4}{\\pi^2}', note: 'The two exact doublings of this lesson, standing side by side: the dc output doubles when the wave folds, and the efficiency doubles with it. Every other full-wave improvement — ripple, frequency, filter behavior — follows from these two.' },
    { kind: 'para', text: 'One last framing before the drill. This lesson did two jobs at once: it taught the rectifier registers you will quote on every paper, and it introduced the transistor you will live with for the rest of the chapter. Hold the pairs together — 0.31831 with 0.63662, 1.21 with 0.48, 40.6 with 81.2, V_m with 2V_m — and the quiz below should feel like reading your own notes back to you.' },
    { kind: 'quiz', title: 'Check your grip on the rectifier register', items: [
      {
        q: 'A half-wave rectifier feeds a resistive load from a sine source of peak $V_m$. The dc output, as a fraction of the peak, is...',
        options: [
          '0.63662 of $V_m$, the full-wave register',
          '0.5 of $V_m$, half of the peak',
          '0.31831 of $V_m$ — the average of the half-sine, V_m/π',
          'the peak itself, $V_m$',
          '0.159 of $V_m$, one over 2π',
        ],
        answer: 2,
        explain: 'The half-wave output keeps one hump per period, and its signed average is V_m/π = 0.31831 V_m. The 0.63662 row belongs to the full-wave rectifier, where the fold doubles the area. Half of the peak is the naive guess the blocked half-cycle punishes, one over 2π forgets that the hump contributes area 2 over the period 2π, and the peak itself is a crest value, never an average.',
      },
      {
        q: 'How does the ripple factor of the full-wave rectifier compare with the half-wave register?',
        options: [
          'it falls from 1.21 to 0.48 — the two humps cut the wobble to about 40 percent of the half-wave value',
          'it rises from 0.48 to 1.21, because four diodes add their own noise',
          'it stays at 1.21, since the ripple depends only on the source',
          'it drops to exactly zero, because a full-wave output is pure dc',
          'it is undefined, since ripple is only defined for the half-wave circuit',
        ],
        answer: 0,
        explain: 'The registers are r = 1.21 (fuller run 1.211) for the half-wave and r = 0.48 (fuller run 0.4834) for the full-wave, and the ratio 0.48/1.21 is about 0.40. Keeping both humps halves the drain gaps and lifts the dc line, so the wobble shrinks to under half — not to zero. A full-wave output still sawtooths between humps; the capacitor filter, not the fold, is what drives ripple toward zero.',
      },
      {
        q: 'exam-style (JEE Main pattern): a bridge rectifier runs off a sine of peak $V_m$. The peak inverse voltage each diode must hold is...',
        options: [
          '$V_m$, the source peak shunted through a conducting diode',
          '$2V_m$, the full secondary winding',
          '$V_m/2$, since two diodes share the block',
          '$4V_m$, one register per diode',
          'zero, since the bridge conducts on both halves',
        ],
        answer: 0,
        explain: 'In the bridge, an idle diode sees the source peak only through a conducting diode in series, so its reverse stress is V_m — half the center-tap register of 2V_m, where the idle diode stares across the entire secondary. The 2V_m option is the center-tap answer borrowed into the bridge, the halves and quarters misread the sharing, and the bridge most certainly does block on both halves — just never with more than V_m across any one diode.',
      },
      {
        q: 'A full-wave rectifier with a capacitor filter: $V_m$ = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz. The ripple $V_r$ is about...',
        options: [
          '10 V, the whole peak',
          '7.5 V',
          '2.5 V',
          '1.0 V',
          '5.0 V — the ledger $I/(2fC)$ = 0.05/0.01',
        ],
        answer: 4,
        explain: 'The drain window is half an input cycle, 1/(2f) = 0.01 s, so Vr ≈ I/(2fC) = 0.05/(100 × 10⁻⁴) = 5.0 V. The 7.5 V row is the dc mean (V_m − Vr/2), not the swing; 2.5 V would need C = 200 µF or f = 100 Hz; 1.0 V would need four times the tank; and 10 V is the crest itself. Mean and swing are different rows of the same ledger — papers love swapping them.',
      },
      {
        q: 'The rectification efficiency register of the full-wave rectifier, and its exact tie to the half-wave register, is...',
        options: [
          '40.6 percent, the same register as the half-wave',
          '81.2 percent — exactly twice the half-wave register, 81.2 = 2 × 40.6',
          '100 percent, since both humps are used',
          '48 percent, read straight off the ripple factor',
          '40.6 percent, halved again because four diodes conduct in turn',
        ],
        answer: 1,
        explain: 'The exact ledger runs 4/π² = 0.4053 for the half-wave and 8/π² = 0.8106 for the full-wave, and 0.8106 is exactly 2 times 0.4053; the registers keep the doubling at 40.6 and 81.2. Using both humps buys double, not perfection — a fifth of the power still rides as ripple. The ripple factor 0.48 has no percent meaning, and adding diodes costs a little power rather than refunding it.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises on rectifiers and the third terminal', sets: [
      { level: 'L1', questions: [
        {
          q: 'In your own words: why does a single diode rectify an alternating voltage at all? Name the one-way property you are relying on, and the silicon register that marks where conduction really begins.',
          solution: [
            'Sol. An alternating source pushes current one way during the positive half-cycle and the other way during the negative half-cycle.',
            'Take the diode from lesson 7.2: it is a p-n junction, and a junction conducts only when forward biased.',
            'So, on the positive half the anode rides above the cathode, the junction opens, and the load receives the hump.',
            'Now, on the negative half the junction is reverse biased: reverse it by even 0.5 V and the current sits at the saturation trickle, I/I₀ = −1.',
            'Check the forward door too: conduction really opens past the 0.7 V knee register for silicon, so the crest has to climb over that knee first.',
            'Hence one-way conduction is the whole trick: the diode passes one polarity and blocks the other, and the load sees a one-directional, pulsating flow.',
          ],
          answer: 'A diode conducts only when forward biased and blocks in reverse, so it passes one half-cycle and rejects the other; silicon opens up past the 0.7 V knee.',
        },
        {
          q: 'A full-wave rectifier doubles the frequency of the hump-train: f_out = 2f_in. Explain why, from the shape of the output alone, without writing a single integral.',
          solution: [
            'Sol. Frequency counts how many repeating humps arrive per second, so count humps.',
            'Take the half-wave output first: one hump per input cycle, because the negative half is blocked flat.',
            'Now, the full-wave wiring folds every negative half upward into a crest instead of blocking it.',
            'So, one input cycle now delivers two humps back to back: the original positive hump plus the folded negative half.',
            'Check the rhythm: two humps per cycle means the repeating period halves, and a halved period is a doubled frequency.',
            'Hence f_out = 2f_in: a 50 Hz mains feed leaves the bridge as a 100 Hz hump-train, before any filter appears.',
          ],
          answer: 'The fold turns every negative half into a second positive hump, so two humps arrive per input cycle and the output frequency doubles: f_out = 2f_in.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A half-wave rectifier runs off a sine of peak $V_m$ = 12 V. Compute the dc output at the load.',
          solution: [
            'Sol. The half-wave dc register is V_dc = V_m/π = 0.31831 V_m.',
            'Take the peak: V_m = 12 V, so V_dc = 12/π.',
            'Now, 12/π = 3.8197 V — the 0.31831 fraction times 12.',
            'Check it against the register: 0.31831 × 12 = 3.81972, and rounding to four places gives the same 3.8197 V.',
            'Hence the load averages a little under a third of the peak: 3.8197 V of steady equivalent.',
          ],
          answer: 'V_dc = 12/π = 3.8197 V.',
        },
        {
          q: 'The same 12 V peak now feeds a full-wave bridge. Compute the dc output, and state its exact tie to the half-wave value you just found.',
          solution: [
            'Sol. The full-wave dc register is V_dc = 2V_m/π = 0.63662 V_m.',
            'Take the peak: V_m = 12 V, so V_dc = 24/π = 7.6394 V.',
            'Now, check the tie against the half-wave read: 7.6394 = 2 × 3.8197 exactly, digit for digit.',
            'So, the fold doubled the hump area while the divisor stayed at one full period, and the doubling survives the division untouched.',
            'Hence the bridge delivers 7.6394 V — twice the 3.8197 V of the single-diode circuit, from the same source.',
          ],
          answer: 'V_dc = 24/π = 7.6394 V, exactly twice the half-wave 3.8197 V.',
        },
        {
          q: 'exam-style (JEE Main pattern): a sine of peak $V_m$ = 20 V feeds (a) a half-wave rectifier and (b) a full-wave bridge. Read both dc outputs and name the exact tie between them.',
          solution: [
            'Sol. Both reads hang off the two pinned fractions: 0.31831 and its exact double 0.63662.',
            'Take the half-wave read: V_dc = 20/π = 6.3662 V.',
            'Now, the full-wave read: V_dc = 2 × 20/π = 40/π = 12.7324 V.',
            'Check the tie: 12.7324 = 2 × 6.3662 exactly — the fold doubled the area and the period kept the divisor.',
            'Hence quote the pair with the doubling named: 6.3662 V and 12.7324 V, exactly a factor of 2 apart.',
          ],
          answer: 'Half-wave 6.3662 V; full-wave 12.7324 V; the full-wave value is exactly twice the half-wave value.',
          figures: [{ caption: 'The V_m = 20 ledgers as bars: the half-wave bar stands at 6.3662 V and the full-wave bar at 12.7324 V, exactly twice as tall — the dashed tie marks the doubling that the fold forces.', svg: m7CfigS1 }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (NEET pattern): state the ripple factor register of the half-wave and the full-wave rectifier, give the fuller engine runs behind each, and say which output feels smoother.',
          solution: [
            'Sol. The ripple factor prices the wobble against the dc: r = the square root of ((V_rms/V_dc) squared minus 1).',
            'Take the half-wave doors: V_rms/V_dc = (V_m/2)/(V_m/π) = π/2 = 1.5708.',
            'Now, r = the square root of (1.5708 squared minus 1) = the square root of 1.4674 = 1.211, quoted as 1.21.',
            'Take the full-wave doors: the ratio runs π/(2√2) = 1.1107, so r = the square root of 0.2337 = 0.4834, quoted as 0.48.',
            'Check the smoothing: 0.48/1.21 is about 0.40, so the full-wave wobble is roughly 40 percent of the half-wave wobble.',
            'Hence the full-wave output feels smoother — two humps per cycle shrink the drain gaps and lift the dc line.',
          ],
          answer: 'Half-wave r = 1.21 (fuller run 1.211); full-wave r = 0.48 (fuller run 0.4834); the full-wave output is the smoother one.',
        },
        {
          q: 'Compute both rectification efficiency registers and show that the full-wave register is exactly twice the half-wave register.',
          solution: [
            'Sol. Efficiency is dc power out over ac power in, and for a resistive load it collapses to (V_dc/V_rms) squared.',
            'Take the half-wave doors: (2/π) squared = 4/π² = 0.4053.',
            'Now, the full-wave doors: (2√2/π) squared = 8/π² = 0.8106.',
            'Check the identity: 0.8106 = 2 × 0.4053 exactly — both doors improved, the doubling is exact, not a rounding accident.',
            'So, the registers quote 40.6 percent and 81.2 percent, with 81.2 = 2 × 40.6.',
            'Hence the fold buys double the dc per unit of ac input, and the register pair keeps the exact doubling.',
          ],
          answer: 'Half-wave 40.6 percent (0.4053); full-wave 81.2 percent (0.8106); 81.2 = 2 × 40.6 exactly.',
        },
        {
          q: 'The PIV craft: a center-tap full-wave rectifier runs with 15 V peak per half winding. What reverse voltage must each diode hold while it waits, and why?',
          solution: [
            'Sol. Look at the idle diode at the instant the other diode conducts.',
            'Take the crest of the top half winding: D1 conducts, and through it the load rail rides at +V_m above the center tap.',
            'Now, read the idle anode: the bottom half winding sits at its trough, so D2\'s anode is at −V_m.',
            'So, the reverse voltage across D2 is +V_m minus −V_m, which is 2V_m.',
            'Check the number: 2 × 15 V = 30 V of hold-off, the center-tap PIV register.',
            'Hence each center-tap diode must be rated for 2V_m — here 30 V — twice the stress a bridge diode ever sees.',
          ],
          answer: 'PIV = 2V_m = 30 V: the idle diode spans the whole winding, crest of one half to trough of the other.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'The worked filter ledger: a full-wave rectifier with V_m = 10 V feeds a capacitor filter, C = 100 µF, into a load drawing I = 50 mA, at f = 50 Hz. Compute the ripple Vr and the dc mean.',
          solution: [
            'Sol. The full-wave humps refill the tank every half input cycle, so the drain window is 1/(2f).',
            'Take the window: 1/(2 × 50) = 0.01 s.',
            'Now, price the sag: Vr ≈ I/(2fC) = 0.05/(100 × 10⁻⁴) = 0.05/0.01 = 5.0 V.',
            'So, the output sawtooths from the 10 V crest down to the 5 V valley, a 5.0 V swing.',
            'Check the mean: V_dc ≈ V_m − Vr/2 = 10 − 2.5 = 7.5 V.',
            'Hence the ledger reads Vr = 5.0 V on a 7.5 V mean — smoother than the raw hump-train, but still visibly loose.',
          ],
          answer: 'Vr = 5.0 V; the dc mean sits at about 7.5 V.',
          figures: [{ caption: 'The worked ledger as a mini sawtooth: crest 10 V, valley 5 V, the dashed teal mean at 7.5 V, and the red bracket measuring Vr = 5.0 V between crest and valley.', svg: m7CfigS2 }],
        },
        {
          q: 'Keep the same source and load as the worked ledger, but double the tank to C = 200 µF. Find the new ripple and the new dc mean.',
          solution: [
            'Sol. The filter law says the ripple scales as 1/C, so a doubled tank halves the sag.',
            'Take the old swing: Vr = 5.0 V at C = 100 µF.',
            'Now, Vr = 0.05/(100 × 2 × 10⁻⁴) = 0.05/0.02 = 2.5 V.',
            'So, the output now sawtooths from 10 V down to 7.5 V.',
            'Check the mean: V_dc ≈ 10 − 2.5/2 = 10 − 1.25 = 8.75 V.',
            'Hence doubling the tank lifted the rail from 7.5 V to 8.75 V and crushed the swing from 5.0 V to 2.5 V.',
          ],
          answer: 'Vr = 2.5 V and the dc mean rises to about 8.75 V.',
        },
        {
          q: 'State the filter form Vr ≈ I/(2fC) and use it to predict three changes to the worked ledger: doubling C, doubling f, and doubling I. Give the number each prediction lands on.',
          solution: [
            'Sol. The law is a set of proportions: ripple grows with I and shrinks with both f and C.',
            'Take doubling C: 100 µF to 200 µF halves the sag — 5.0 V becomes 2.5 V.',
            'Now, doubling f: the full-wave hump-train at 100 Hz halves the drain window, so the sag again halves to 2.5 V.',
            'So, doubling I: 50 mA to 100 mA doubles the drain, and the sag rises to 10.0 V.',
            'Check the pattern: one halving from C, one halving from f, one doubling from I — every move is linear, exactly as the form promises.',
            'Hence the predictions read 2.5 V, 2.5 V and 10.0 V, and the form is the whole design tool.',
          ],
          answer: 'Double C: 2.5 V. Double f: 2.5 V. Double I: 10.0 V — linear in I, inverse in both f and C.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (NEET pattern): the center-tap circuit and the bridge both deliver the same full-wave output at the same dc registers. Compare the peak inverse voltage each topology demands of its diodes, and name the factor by which the bridge stresses its diodes less.',
          solution: [
            'Sol. Same output, different stress ledgers — compare what the idle diode sees in each.',
            'Take the center tap first: the idle diode\'s cathode rides at +V_m while its anode sits at −V_m, so it must hold 2V_m.',
            'Now, the bridge: the idle diode sees the source peak only through a conducting diode in series, so it holds V_m.',
            'Check the ratio: 2V_m against V_m is exactly a factor of 2, whatever the peak.',
            'So, at V_m = 15 V the center-tap diode waits under 30 V while the bridge diode waits under 15 V.',
            'Hence the bridge halves the reverse stress per diode — and it needs no tapped winding, which is why it won the mass market.',
          ],
          answer: 'Center-tap PIV = 2V_m; bridge PIV = V_m; the bridge stresses each diode exactly half as hard.',
          figures: [{ caption: 'The center-tap craft: the full secondary spans 2 Vₘ while each half winding spans Vₘ; the idle diode blocks across the whole winding, so it must hold the full 2 Vₘ.', svg: m7CfigS3 }],
        },
        {
          q: 'exam-style (JEE Main pattern): prove from the exact ledgers that the full-wave efficiency is twice the half-wave efficiency, then quote both registers as percents.',
          solution: [
            'Sol. Efficiency for a resistive load is (V_dc/V_rms) squared, so run both doors.',
            'Take the half-wave doors: V_dc/V_rms = (V_m/π)/(V_m/2) = 2/π, so η = 4/π² = 0.4053.',
            'Now, the full-wave doors: V_dc/V_rms = (2V_m/π)/(V_m/√2) = 2√2/π, so η = 8/π² = 0.8106.',
            'Check the identity: 8/π² = 2 × 4/π² exactly — the fold doubled the numerator and the rms moved once, leaving the factor 2 untouched.',
            'So, the registers quote 40.6 percent and 81.2 percent, and 81.2 = 2 × 40.6.',
            'Hence the doubling is arithmetic, not folklore: quote 40.6 and 81.2 with the exact tie named.',
          ],
          answer: '4/π² = 0.4053 and 8/π² = 0.8106 = 2 × 0.4053; the registers are 40.6 percent and 81.2 percent.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the half-wave dc output from scratch: integrate the hump-train over one full period and show that V_dc = V_m/π = 0.31831 V_m.',
          solution: [
            'Sol. The dc value is the signed area of one full period, divided by the period.',
            'Split the period: the output is V_m sin θ on 0 to π and a flat 0 on π to 2π, so only the first stretch carries area.',
            'Now, integrate the half-sine: the antiderivative of sin θ is −cos θ, and evaluating from 0 to π gives 1 − (−1) = 2.',
            'So, the area is V_m × 2, and dividing by the full period 2π gives V_dc = 2V_m/2π = V_m/π.',
            'Check the digits: 1/π = 0.318309886, quoted as 0.31831 — a numeric slice-by-slice integration of the hump-train returns the same fraction.',
            'Hence the half-wave dc register is V_dc = 0.31831 V_m, earned by one integral and kept forever.',
          ],
          answer: 'V_dc = (1/2π) times the half-sine area 2V_m = V_m/π = 0.31831 V_m.',
        },
        {
          q: 'The 1/C law: starting from Q = I × t and the drain window t = 1/(2f), derive the filter form Vr ≈ I/(2fC). Then check it down the ladder C = 100 µF, 200 µF, 400 µF at I = 50 mA, f = 50 Hz, quoting ripple and dc mean at each rung.',
          solution: [
            'Sol. Between refills the tank alone feeds the load: charge drained is Q = I × t with t = 1/(2f).',
            'Now, a charge Q pulled off a capacitance C drops the voltage by Q/C, so Vr ≈ (I × 1/(2f))/C = I/(2fC).',
            'Take the first rung: C = 100 µF gives Vr = 0.05/0.01 = 5.0 V, mean = 10 − 2.5 = 7.5 V.',
            'So, the second rung: C = 200 µF gives Vr = 2.5 V, mean = 10 − 1.25 = 8.75 V.',
            'Check the third rung: C = 400 µF gives Vr = 1.25 V, mean = 10 − 0.625 = 9.375 V — each doubling of C halves the ripple, the exact 1/C law.',
            'Hence the ladder reads 5.0, 2.5, 1.25 V of ripple on means of 7.5, 8.75, 9.375 V: bigger tank, flatter line, steadier rail.',
          ],
          answer: 'Vr ≈ I/(2fC) = It/C with t = 1/(2f); the ladder gives 5.0, 2.5 and 1.25 V of ripple on 7.5, 8.75 and 9.375 V means.',
        },
      ] },
    ] },
  ],
}
export { lessonMod7C }

/* ==================================================================
/**
 * SEAT D — lesson 7.4 "Logic Gates Previewed" (id mod-logic-gates-previewed,
 * export lessonMod7D). EXAM-GAP LANE RUN 67 whole-chapter swarm, modern-physics
 * ch.7 'Semiconductor Devices', part file for the orchestrator to assemble
 * into ch-07.ts.
 *
 * Every table, identity and register below is pinned in
 * docs/research/mod-ch07-wip/GROUND.md (the census of pin_check_mod7.py,
 * 139/139 GREEN pre-prose) and recomputed by docs/research/mod-ch07-wip/
 * v-mod7D.ts (60/60 GREEN) — the engine wins over prose. The SEAT D register:
 * the six truth tables AND [0,0,0,1], OR [0,1,1,1], NAND [1,1,1,0],
 * NOR [1,0,0,0], XOR [0,1,1,0], NOT [1,0], read in the fixed row order
 * 00, 01, 10, 11; the identities NAND = NOT·AND and NOR = NOT+OR; De Morgan's
 * two doorways (A·B)' = A'+B' landing [1,1,1,0] and (A+B)' = A'·B' landing
 * [1,0,0,0], verified by perfect induction; the universal builds (NOT from one
 * tied NAND, AND from 2 NANDs, OR from 3 NANDs; the NOR mirrors); the
 * transistor-as-switch regions cutoff (both junctions reverse), saturation
 * (both forward), active (BE forward, BC reverse); the diode-logic register
 * (OR: any high pulls high; AND: any low pulls low) at survey depth with
 * 7.2's knee honesty (Si 0.7 V, Ge 0.3 V); the history register transistor
 * 1947, Nobel 1956, Shockley's junction theory 1949, Kilby IC 1958, Noyce
 * planar IC 1959.
 *
 * CROSS-REFERENCE (the no-duplication contract): dld-boolean-algebra-axioms
 * (the CS shelf's own gate-algebra lesson) is a PREREQUISITE, and
 * dld-gate-census-ic-families is named in prose as the next rung — the deep
 * algebra and the IC families stay on the CS shelf; this lesson keeps survey
 * depth and never duplicates their craft.
 *
 * Quiz key [3,1,1,2,4] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-rectifiers-and-transistors,
 * dld-boolean-algebra-axioms. Sources: openstax-up3-semiconductors,
 * jee-main-2026-syllabus, neet-2026-syllabus, dld-gate-census-ic-families.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked reading of the standard gate register; the openstax
 * semiconductor chapter and the JEE/NEET syllabus statements are absorbed
 * and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Dpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — second-level labels, parked lever
  green: '#16a34a', // structure strokes — boxes, chips, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // the paying lamp, the conducting path
  orange: '#ea580c', // accent — key values, arrows, switch levers
  red: '#dc2626', // refusal / blocked marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders, blocked paths
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Dr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7D SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no hyphen-minus inside <text> content)                              */
/* ------------------------------------------------------------------ */
const m7Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Dtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Dpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m7Dpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Dr(x)}" y="${m7Dr(y)}" font-family="${m7Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m7Dr(x)}" y="${m7Dr(y)}" font-family="${m7Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Dline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Dpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Dr(x1)}" y1="${m7Dr(y1)}" x2="${m7Dr(x2)}" y2="${m7Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Ddot = (x: number, y: number, color = m7Dpal.ink, r = 3.5): string =>
  `<circle cx="${m7Dr(x)}" cy="${m7Dr(y)}" r="${r}" fill="${color}"/>`

const m7Dcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m7Dr(cx)}" cy="${m7Dr(cy)}" r="${m7Dr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Drect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m7Dr(x)}" y="${m7Dr(y)}" width="${m7Dr(w)}" height="${m7Dr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Dpoly = (pts: string[], color: string, w = 2.2, dash = '', fillStr = 'none'): string =>
  `<polygon points="${pts.join(' ')}" fill="${fillStr}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Darrow = (x1: number, y1: number, x2: number, y2: number, color = m7Dpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m7Dline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Dr(x2)},${m7Dr(y2)} ${m7Dr(bx + px * 4.5)},${m7Dr(by + py * 4.5)} ${m7Dr(bx - px * 4.5)},${m7Dr(by - px * 4.5)}" fill="${color}"/>`
}

// the truth-table lamp: amber when the row pays 1, paper/grid when it pays 0
const m7Dlamp = (x: number, y: number, on: boolean): string =>
  on
    ? m7Dcircle(x, y, 11, m7Dpal.greenInk, 1.6, m7Dpal.amber)
    : m7Dcircle(x, y, 11, m7Dpal.grid, 1.6, m7Dpal.paper)

// the gate chip: a small labelled box with a green frame
const m7Dchip = (x: number, y: number, label: string): string =>
  m7Drect(x, y, 74, 34, m7Dpal.white, m7Dpal.green, 2, 6) +
  m7Dtxt(x + 37, y + 22, label, 12, m7Dpal.greenInk, 'middle', '700')

/* ------------------------------------------------------------------ */
/* m7D body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the switch panel: cutoff, saturation, active */
const m7DFigSwitch = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'ONE TRANSISTOR, THREE MOODS: THE SWITCH PANEL', 13.5, m7Dpal.tealInk, 'middle', '700'))
  const panels: [number, string, string, string][] = [
    [24, 'CUTOFF', 'both junctions reverse', 'lamp off'],
    [300, 'SATURATION', 'both junctions forward', 'lamp on'],
    [576, 'ACTIVE', 'BE forward, BC reverse', 'half awake'],
  ]
  for (const [x0, name, census, lampLab] of panels) {
    p.push(m7Drect(x0, 48, 260, 246, name === 'ACTIVE' ? m7Dpal.panel2 : m7Dpal.panel, m7Dpal.sep, 1.6, 8))
    p.push(m7Dtxt(x0 + 130, 76, name, 13, name === 'ACTIVE' ? m7Dpal.tealInk : m7Dpal.greenInk, 'middle', '700'))
    // the little circuit: battery, switch, lamp, return wire
    p.push(m7Dline(x0 + 42, 186, x0 + 42, 210, m7Dpal.ink, 2.2))
    p.push(m7Dline(x0 + 54, 192, x0 + 54, 204, m7Dpal.ink, 3.4))
    p.push(m7Dline(x0 + 42, 198, x0 + 95, 198, m7Dpal.ink, 2.2))
    p.push(m7Ddot(x0 + 95, 198, m7Dpal.ink, 3.5))
    p.push(m7Ddot(x0 + 140, 198, m7Dpal.ink, 3.5))
    if (name === 'CUTOFF') {
      p.push(m7Dline(x0 + 95, 198, x0 + 134, 168, m7Dpal.orange, 3))
      p.push(m7Dtxt(x0 + 150, 170, 'open', 11, m7Dpal.orange, 'start', '700'))
    } else if (name === 'SATURATION') {
      p.push(m7Dline(x0 + 95, 198, x0 + 140, 198, m7Dpal.orange, 3))
      p.push(m7Dtxt(x0 + 118, 186, 'closed', 11, m7Dpal.orange, 'middle', '700'))
    } else {
      p.push(m7Dline(x0 + 95, 198, x0 + 136, 176, m7Dpal.mid, 3, '6 4'))
      p.push(m7Dtxt(x0 + 152, 180, 'parked', 11, m7Dpal.tealInk, 'start', '700'))
    }
    p.push(m7Dline(x0 + 140, 198, x0 + 190, 198, m7Dpal.ink, 2.2))
    if (name === 'SATURATION') {
      p.push(m7Dcircle(x0 + 212, 198, 22, m7Dpal.greenInk, 2, m7Dpal.amber))
    } else if (name === 'CUTOFF') {
      p.push(m7Dcircle(x0 + 212, 198, 22, m7Dpal.grid, 2, m7Dpal.paper))
    } else {
      p.push(m7Dcircle(x0 + 212, 198, 22, m7Dpal.teal, 2, m7Dpal.panel2, '5 4'))
    }
    p.push(m7Dtxt(x0 + 212, 240, lampLab, 11, m7Dpal.ink, 'middle'))
    p.push(m7Dline(x0 + 234, 198, x0 + 250, 198, m7Dpal.ink, 2.2))
    p.push(m7Dline(x0 + 250, 198, x0 + 250, 254, m7Dpal.ink, 2.2))
    p.push(m7Dline(x0 + 250, 254, x0 + 54, 254, m7Dpal.ink, 2.2))
    p.push(m7Dline(x0 + 54, 254, x0 + 54, 204, m7Dpal.ink, 2.2))
    p.push(m7Dtxt(x0 + 130, 286, census, 11.5, m7Dpal.tealInk, 'middle', '700'))
  }
  return m7Dsvg(860, 310, 'The switch panel: cutoff as an open switch with a dark lamp, saturation as a closed switch with a lit lamp, and the active region parked as the amplifier seat', p)
}

/* body figure 2 — the AND/OR truth panels with four row lamps each */
const m7DFigTruth = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'READ ALOUD: AND PAYS ONLY ON 11; OR PAYS UNLESS BOTH ARE 0', 13, m7Dpal.tealInk, 'middle', '700'))
  // AND panel
  p.push(m7Drect(30, 48, 380, 250, m7Dpal.panel, m7Dpal.sep, 1.6, 8))
  p.push(m7Dtxt(220, 76, 'THE AND GATE', 13, m7Dpal.greenInk, 'middle', '700'))
  p.push(m7Dtxt(100, 104, 'A', 12.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(170, 104, 'B', 12.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(330, 104, 'out', 12.5, m7Dpal.ink, 'middle', '700'))
  const ANDrows: [string, string, boolean][] = [['0', '0', false], ['0', '1', false], ['1', '0', false], ['1', '1', true]]
  ANDrows.forEach(([a, b, on], i) => {
    const y = 140 + i * 36
    p.push(m7Dtxt(100, y, a, 12.5, m7Dpal.ink))
    p.push(m7Dtxt(170, y, b, 12.5, m7Dpal.ink))
    p.push(m7Dlamp(330, y - 5, on))
    if (i < 3) p.push(m7Dline(60, y + 18, 395, y + 18, m7Dpal.sep, 1.2, '2 4'))
  })
  p.push(m7Dtxt(220, 284, 'row 11 is the only paying row', 11, m7Dpal.orange, 'middle', '700'))
  // OR panel
  p.push(m7Drect(450, 48, 380, 250, m7Dpal.panel, m7Dpal.sep, 1.6, 8))
  p.push(m7Dtxt(640, 76, 'THE OR GATE', 13, m7Dpal.tealInk, 'middle', '700'))
  p.push(m7Dtxt(520, 104, 'A', 12.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(590, 104, 'B', 12.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(750, 104, 'out', 12.5, m7Dpal.ink, 'middle', '700'))
  const ORrows: [string, string, boolean][] = [['0', '0', false], ['0', '1', true], ['1', '0', true], ['1', '1', true]]
  ORrows.forEach(([a, b, on], i) => {
    const y = 140 + i * 36
    p.push(m7Dtxt(520, y, a, 12.5, m7Dpal.ink))
    p.push(m7Dtxt(590, y, b, 12.5, m7Dpal.ink))
    p.push(m7Dlamp(750, y - 5, on))
    if (i < 3) p.push(m7Dline(480, y + 18, 815, y + 18, m7Dpal.sep, 1.2, '2 4'))
  })
  p.push(m7Dtxt(640, 284, 'row 00 is the only silent row', 11, m7Dpal.orange, 'middle', '700'))
  return m7Dsvg(860, 310, 'Two truth panels: the AND gate keeps three lamps dark and pays on row 11; the OR gate keeps one lamp dark and pays on rows 01, 10 and 11', p)
}

/* body figure 3 — the universal NAND panel: NOT, AND, OR from NAND chips */
const m7DFigNand = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'ONE BRICK, EVERY GATE: THE THREE NAND BUILDS', 13, m7Dpal.tealInk, 'middle', '700'))
  // panel frames
  p.push(m7Drect(24, 48, 260, 270, m7Dpal.panel2, m7Dpal.sep, 1.6, 8))
  p.push(m7Drect(300, 48, 260, 270, m7Dpal.panel2, m7Dpal.sep, 1.6, 8))
  p.push(m7Drect(576, 48, 260, 270, m7Dpal.panel2, m7Dpal.sep, 1.6, 8))
  p.push(m7Dtxt(154, 74, 'NOT: ONE NAND', 12.5, m7Dpal.greenInk, 'middle', '700'))
  p.push(m7Dtxt(430, 74, 'AND: TWO NANDS', 12.5, m7Dpal.greenInk, 'middle', '700'))
  p.push(m7Dtxt(706, 74, 'OR: THREE NANDS', 12.5, m7Dpal.greenInk, 'middle', '700'))
  // NOT build: one NAND with tied inputs
  p.push(m7Ddot(64, 135, m7Dpal.ink, 3.5))
  p.push(m7Dtxt(64, 122, 'A', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dline(64, 135, 84, 128, m7Dpal.ink, 2.2))
  p.push(m7Dline(64, 135, 84, 146, m7Dpal.ink, 2.2))
  p.push(m7Dchip(84, 120, 'NAND'))
  p.push(m7Dline(158, 137, 206, 137, m7Dpal.ink, 2.2))
  p.push(m7Ddot(206, 137, m7Dpal.orange, 4))
  p.push(m7Dtxt(206, 124, 'out', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(124, 176, 'inputs tied', 11, m7Dpal.orange, 'middle', '700'))
  p.push(m7Dtxt(154, 340, 'one tied NAND is NOT', 11.5, m7Dpal.tealInk, 'middle', '700'))
  // AND build: NAND then a tied flip
  p.push(m7Ddot(314, 128, m7Dpal.ink, 3.5))
  p.push(m7Ddot(314, 146, m7Dpal.ink, 3.5))
  p.push(m7Dtxt(314, 116, 'A', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(314, 164, 'B', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dline(314, 128, 330, 128, m7Dpal.ink, 2.2))
  p.push(m7Dline(314, 146, 330, 146, m7Dpal.ink, 2.2))
  p.push(m7Dchip(330, 120, 'NAND'))
  p.push(m7Dline(404, 137, 426, 137, m7Dpal.ink, 2.2))
  p.push(m7Dline(426, 137, 446, 128, m7Dpal.ink, 2.2))
  p.push(m7Dline(426, 137, 446, 146, m7Dpal.ink, 2.2))
  p.push(m7Dchip(446, 120, 'NAND'))
  p.push(m7Dline(520, 137, 544, 137, m7Dpal.ink, 2.2))
  p.push(m7Ddot(544, 137, m7Dpal.orange, 4))
  p.push(m7Dtxt(544, 158, 'out', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(430, 180, 'NAND then flip', 11, m7Dpal.orange, 'middle', '700'))
  p.push(m7Dtxt(430, 340, 'NAND then tie flip is AND', 11.5, m7Dpal.tealInk, 'middle', '700'))
  // OR build: two tied NANDs feed one NAND
  p.push(m7Ddot(584, 113, m7Dpal.ink, 3.5))
  p.push(m7Dtxt(584, 100, 'A', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dline(584, 113, 600, 104, m7Dpal.ink, 2.2))
  p.push(m7Dline(584, 113, 600, 122, m7Dpal.ink, 2.2))
  p.push(m7Dchip(600, 96, 'NAND'))
  p.push(m7Ddot(584, 185, m7Dpal.ink, 3.5))
  p.push(m7Dtxt(584, 204, 'B', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dline(584, 185, 600, 176, m7Dpal.ink, 2.2))
  p.push(m7Dline(584, 185, 600, 194, m7Dpal.ink, 2.2))
  p.push(m7Dchip(600, 168, 'NAND'))
  p.push(m7Dline(674, 113, 710, 113, m7Dpal.ink, 2.2))
  p.push(m7Dline(710, 113, 710, 140, m7Dpal.ink, 2.2))
  p.push(m7Dline(710, 140, 724, 140, m7Dpal.ink, 2.2))
  p.push(m7Dline(674, 185, 710, 185, m7Dpal.ink, 2.2))
  p.push(m7Dline(710, 185, 710, 158, m7Dpal.ink, 2.2))
  p.push(m7Dline(710, 158, 724, 158, m7Dpal.ink, 2.2))
  p.push(m7Dchip(724, 132, 'NAND'))
  p.push(m7Dline(798, 149, 818, 149, m7Dpal.ink, 2.2))
  p.push(m7Ddot(818, 149, m7Dpal.orange, 4))
  p.push(m7Dtxt(818, 170, 'out', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(706, 232, 'tie, tie, then NAND', 11, m7Dpal.orange, 'middle', '700'))
  p.push(m7Dtxt(706, 340, 'two tied NANDs feed one NAND: OR', 11.5, m7Dpal.tealInk, 'middle', '700'))
  return m7Dsvg(860, 360, 'The universal panel: one NAND with tied inputs builds NOT, a NAND followed by a tied NAND builds AND, and two tied NANDs feeding a third NAND build OR', p)
}

/* body figure 4 — the diode-OR schematic at survey depth */
const m7DFigDiodeOr = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'THE DIODE OR PULL: ANY HIGH INPUT DRAGS THE NODE UP', 13, m7Dpal.tealInk, 'middle', '700'))
  // input A (high, conducting path) and input B (low, blocked path)
  p.push(m7Ddot(110, 110, m7Dpal.orange, 4.5))
  p.push(m7Dtxt(110, 90, 'A rides high', 12, m7Dpal.orange, 'middle', '700'))
  p.push(m7Ddot(110, 220, m7Dpal.teal, 4.5))
  p.push(m7Dtxt(110, 246, 'B sits low', 12, m7Dpal.tealInk, 'middle', '700'))
  p.push(m7Dline(110, 110, 168, 110, m7Dpal.orange, 2.4))
  p.push(m7Dpoly(['168,96', '168,124', '202,110'], m7Dpal.orange, 2.4, '', m7Dpal.orange))
  p.push(m7Dline(202, 96, 202, 124, m7Dpal.orange, 2.6))
  p.push(m7Dline(202, 110, 330, 160, m7Dpal.orange, 2.4))
  p.push(m7Darrow(240, 128, 296, 150, m7Dpal.orange, 2))
  p.push(m7Dline(110, 220, 168, 220, m7Dpal.teal, 2.2))
  p.push(m7Dpoly(['168,206', '168,234', '202,220'], m7Dpal.grid, 2.2, '5 4'))
  p.push(m7Dline(202, 206, 202, 234, m7Dpal.grid, 2.2, '5 4'))
  p.push(m7Dline(202, 220, 330, 174, m7Dpal.grid, 2, '5 4'))
  p.push(m7Dtxt(226, 252, 'blocked', 11, m7Dpal.red, 'start', '700'))
  // the node, the output, the pull down
  p.push(m7Ddot(330, 166, m7Dpal.orange, 5))
  p.push(m7Dline(330, 166, 420, 166, m7Dpal.ink, 2.4))
  p.push(m7Darrow(420, 166, 466, 166, m7Dpal.orange, 2.4))
  p.push(m7Dtxt(478, 171, 'out', 13.5, m7Dpal.greenInk, 'start', '700'))
  p.push(m7Dtxt(478, 194, 'rides high, one knee below A', 11.5, m7Dpal.ink, 'start'))
  p.push(m7Dline(330, 166, 330, 252, m7Dpal.ink, 2.2))
  p.push(m7Drect(318, 252, 24, 46, m7Dpal.panel, m7Dpal.ink, 1.8))
  p.push(m7Dtxt(356, 280, 'pull down', 11, m7Dpal.ink, 'start'))
  p.push(m7Dline(330, 298, 330, 308, m7Dpal.ink, 2.2))
  p.push(m7Dline(316, 308, 344, 308, m7Dpal.ink, 1.8))
  p.push(m7Dline(320, 314, 340, 314, m7Dpal.ink, 1.8))
  p.push(m7Dline(324, 320, 336, 320, m7Dpal.ink, 1.8))
  p.push(m7Dtxt(430, 336, 'the low input cannot fight back: its diode is reverse biased and blocks', 11.5, m7Dpal.tealInk, 'middle', '700'))
  return m7Dsvg(860, 356, 'The diode OR register: two diodes from inputs A and B feed one node with a pull down resistor; the high input conducts and drags the output up while the low input blocks', p)
}

/* ------------------------------------------------------------------ */
/* m7D solution figures (exactly 3, on 3 distinct exercise questions)  */
/* ------------------------------------------------------------------ */

/* sol figure 1 — De Morgan by lamps (attaches to the L3 verification) */
const m7DSolDeMorgan = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'DE MORGAN BY LAMPS: THE COLUMNS AGREE ON EVERY ROW', 13, m7Dpal.tealInk, 'middle', '700'))
  const lampRow = (gx: number, y: number, pat: boolean[], c1: number, c2: number) => {
    p.push(m7Dlamp(gx + c1, y, pat[0]))
    p.push(m7Dlamp(gx + c2, y, pat[1]))
  }
  const group = (gx: number, h1: string, h2: string, pat: boolean[]) => {
    const rows = ['00', '01', '10', '11']
    rows.forEach((r, i) => {
      const y = 110 + i * 45
      p.push(m7Dtxt(gx + 22, y + 4, r, 11.5, m7Dpal.ink, 'middle'))
      lampRow(gx, y, pat, 130, 320)
    })
    p.push(m7Dtxt(gx + 130, 74, h1, 12, m7Dpal.greenInk, 'middle', '700'))
    p.push(m7Dtxt(gx + 320, 74, h2, 12, m7Dpal.tealInk, 'middle', '700'))
    p.push(m7Dtxt(gx + 225, 182, '=', 22, m7Dpal.ink, 'middle', '700'))
  }
  group(40, '(A·B) flipped', 'A flipped + B flipped', [true, true, true, false])
  group(470, '(A + B) flipped', 'A flipped · B flipped', [true, false, false, false])
  p.push(m7Dline(450, 58, 450, 268, m7Dpal.sep, 1.2, '3 5'))
  p.push(m7Dtxt(430, 300, 'four rows, two doorways, zero disagreements: perfect induction', 11.5, m7Dpal.tealInk, 'middle', '700'))
  return m7Dsvg(860, 320, 'De Morgan by lamps: two pairs of lamp columns, each pair agreeing row for row, one pair dark only on row 11 and the other lit only on row 00', p)
}

/* sol figure 2 — OR from two NOR chips (attaches to the L6 research build) */
const m7DSolOrNors = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'OR FROM TWO NOR CHIPS: NOR FIRST, THEN THE TIE FLIP', 13, m7Dpal.tealInk, 'middle', '700'))
  p.push(m7Ddot(184, 128, m7Dpal.ink, 3.5))
  p.push(m7Ddot(184, 146, m7Dpal.ink, 3.5))
  p.push(m7Dtxt(184, 116, 'A', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dtxt(184, 164, 'B', 11.5, m7Dpal.ink, 'middle', '700'))
  p.push(m7Dline(184, 128, 200, 128, m7Dpal.ink, 2.2))
  p.push(m7Dline(184, 146, 200, 146, m7Dpal.ink, 2.2))
  p.push(m7Dchip(200, 120, 'NOR'))
  p.push(m7Dtxt(237, 190, 'the NOR of A and B', 11, m7Dpal.tealInk, 'middle', '700'))
  p.push(m7Dline(274, 137, 286, 137, m7Dpal.ink, 2.2))
  p.push(m7Dline(286, 137, 300, 128, m7Dpal.ink, 2.2))
  p.push(m7Dline(286, 137, 300, 146, m7Dpal.ink, 2.2))
  p.push(m7Dchip(300, 120, 'NOR'))
  p.push(m7Dtxt(337, 190, 'inputs tied: the flip', 11, m7Dpal.orange, 'middle', '700'))
  p.push(m7Dline(374, 137, 424, 137, m7Dpal.ink, 2.2))
  p.push(m7Darrow(424, 137, 466, 137, m7Dpal.orange, 2.4))
  p.push(m7Dtxt(478, 142, 'out', 13, m7Dpal.greenInk, 'start', '700'))
  p.push(m7Dtxt(478, 166, 'pays the OR table [0,1,1,1]', 11.5, m7Dpal.ink, 'start'))
  p.push(m7Dtxt(430, 240, 'every row engine checked: [0,1,1,1]', 11.5, m7Dpal.tealInk, 'middle', '700'))
  return m7Dsvg(860, 262, 'OR from two NOR chips: the first NOR judges A and B, the second NOR has its inputs tied and flips the result into the OR table', p)
}

/* sol figure 3 — the OR pull traced end to end (attaches to the L5 diode question) */
const m7DSolOrPull = (): string => {
  const p: string[] = []
  p.push(m7Dtxt(430, 26, 'THE OR PULL, TRACEABLE END TO END', 13, m7Dpal.tealInk, 'middle', '700'))
  p.push(m7Ddot(120, 100, m7Dpal.orange, 4.5))
  p.push(m7Dtxt(120, 80, 'A rides high', 12, m7Dpal.orange, 'middle', '700'))
  p.push(m7Ddot(120, 210, m7Dpal.teal, 4.5))
  p.push(m7Dtxt(120, 236, 'B sits low', 12, m7Dpal.tealInk, 'middle', '700'))
  p.push(m7Dline(120, 100, 170, 100, m7Dpal.orange, 2.6))
  p.push(m7Dpoly(['170,86', '170,114', '204,100'], m7Dpal.orange, 2.6, '', m7Dpal.orange))
  p.push(m7Dline(204, 86, 204, 114, m7Dpal.orange, 2.6))
  p.push(m7Dline(204, 100, 320, 158, m7Dpal.orange, 2.6))
  p.push(m7Darrow(246, 122, 302, 146, m7Dpal.orange, 2))
  p.push(m7Dline(120, 210, 170, 210, m7Dpal.teal, 2.2))
  p.push(m7Dpoly(['170,196', '170,224', '204,210'], m7Dpal.grid, 2.2, '5 4'))
  p.push(m7Dline(204, 196, 204, 224, m7Dpal.grid, 2.2, '5 4'))
  p.push(m7Dline(204, 210, 320, 176, m7Dpal.grid, 2, '5 4'))
  p.push(m7Dtxt(232, 248, 'blocked', 11, m7Dpal.red, 'start', '700'))
  p.push(m7Ddot(320, 166, m7Dpal.orange, 5))
  p.push(m7Dline(320, 166, 400, 166, m7Dpal.ink, 2.4))
  p.push(m7Darrow(400, 166, 440, 166, m7Dpal.orange, 2.4))
  p.push(m7Dtxt(452, 171, 'out = high', 13, m7Dpal.greenInk, 'start', '700'))
  p.push(m7Dtxt(452, 194, 'one knee (0.7 V) below A', 11.5, m7Dpal.ink, 'start'))
  p.push(m7Dline(320, 166, 320, 240, m7Dpal.ink, 2.2))
  p.push(m7Drect(308, 240, 24, 40, m7Dpal.panel, m7Dpal.ink, 1.8))
  p.push(m7Dtxt(344, 264, 'pull down', 11, m7Dpal.ink, 'start'))
  p.push(m7Dline(320, 280, 320, 292, m7Dpal.ink, 2.2))
  p.push(m7Dline(306, 292, 334, 292, m7Dpal.ink, 1.8))
  p.push(m7Dline(310, 298, 330, 298, m7Dpal.ink, 1.8))
  p.push(m7Dline(314, 304, 326, 304, m7Dpal.ink, 1.8))
  p.push(m7Dtxt(430, 330, 'any high pulls high; both low hands the node to the pull down', 11.5, m7Dpal.tealInk, 'middle', '700'))
  return m7Dsvg(860, 350, 'The OR pull traced end to end: the high input conducts through its diode and drags the output node up one knee, the low input blocks, and the pull down holds zero when both inputs sit low', p)
}

/* ------------------------------------------------------------------ */
/* m7D blocks — staged in three parts (A: door + basic gates,          */
/* B: universal pair + De Morgan + diode logic, C: exam register +     */
/* terms + quiz + exercises)                                           */
/* ------------------------------------------------------------------ */
const m7DblocksA: Block[] = [
  { kind: 'heading', text: 'The Switch at the Digital Door' },
  { kind: 'para', text: 'Picture the light switch on your bedroom wall. It knows exactly two moods: on and off. It never hovers at half-on, and nobody asks it to. Your phone, your laptop and every computer on Earth are built from parts that copy that same stubborn habit. Last lesson pushed currents through diodes and transistors and watched signals grow. Now the transistor changes jobs. It stops growing signals and starts deciding — and deciding means only ever saying yes or no.' },
  { kind: 'para', text: 'Engineers give the two moods a name: logic levels. A logic level is one of two agreed voltage states on a wire. The high level reads as the digit 1. The low level reads as the digit 0. Between them sits a forbidden middle that no honest wire may use as a message. That agreement is tiny, but it is the whole doorway into the digital world.' },
  { kind: 'callout', tone: 'definition', title: 'Logic level', text: 'A circuit is said to work with logic levels if every wire in it carries one of exactly two agreed voltage states — a high level, read as the digit 1, and a low level, read as the digit 0 — with no in-between value ever allowed to carry a message. In five-year-old words: a logic level is your light switch. The lamp is either on or off, and your family has agreed that on means yes and off means no. Nothing else counts.' },
  { kind: 'para', text: 'Why be so strict? Think of a dimmer knob with a hundred positions. A small nudge — a warm hand, a wobbly battery, a long wire — slides it somewhere else, and the new position pretends to mean something new. Now think of a toggle with two positions that snap. A nudge changes almost nothing, because there is almost nowhere to go. Two states are stubborn on purpose. Noise knocks, the level shrugs, and the meaning survives. That stubbornness is why digital machines keep their thoughts clean for years.' },
  { kind: 'para', text: 'So how does a transistor play this game? Remember its two junctions from the last lesson: the base-emitter junction and the base-collector junction. Each one can sit forward-biased or reverse-biased. That gives the transistor three moods, and the switch panel below shows them. In cutoff, both junctions are reverse-biased: no current flows, and the switch stands open. In saturation, both junctions are forward-biased: current flows freely, and the switch stands closed. In the active region, the base-emitter junction is forward and the base-collector junction is reverse — that is the amplifier\'s seat, and 7.5 will sit there properly. Gates use only the first two moods and park the third.' },
  { kind: 'figure', caption: 'The switch panel: cutoff holds both junctions reverse-biased and the lamp stays dark; saturation holds both forward and the lamp burns; the active region is the amplifier\'s seat, parked outside gate duty.', svg: m7DFigSwitch() },
  { kind: 'para', text: 'Read the panel left to right and say the rule out loud: reverse-reverse means open, forward-forward means closed. The middle mood never appears in a gate. A gate transistor lives at the two extremes — fully off or fully on — like a door that is either shut or flung wide, never ajar. This is the same transistor that amplified signals in the last lesson, now working as a referee that only answers yes or no. One part, two careers; this lesson follows the referee career.' },
  { kind: 'para', text: 'One more piece of honesty before the gates. A switch that flips between 0 and 1 can represent anything you can count with: a digit of a number, a pixel, a decision. Wire a few of these switches together with a rule about when the output may say 1, and you have built a machine that judges. The transistor itself was born in 1947, and by 1956 it had earned its makers a Nobel Prize — but the judging machines needed one more idea: the gate.' },
  { kind: 'heading', text: 'The Three Basic Gates: AND, OR, NOT' },
  { kind: 'para', text: 'A logic gate is a tiny machine that reads input levels and pays exactly one output level, following a fixed rule. Show first, name after. Imagine a vending machine with two coin slots that only opens when BOTH coins go in. That machine is judging with AND. Now imagine a door that opens if EITHER bell rings. That is OR. And imagine a grumpy mirror that always shows the opposite of what you wear. That is NOT. Three everyday judges — and every digital machine you own is built from judges like these.' },
  { kind: 'para', text: 'The AND gate is said to pay 1 only when every input is 1. Its table over the fixed row order 00, 01, 10, 11 reads 0, 0, 0, 1. Say the rows aloud: both low pays low; A high with B low pays low; A low with B high pays low; both high pays high. One paying row out of four. The truth panels below draw the four rows as lamps — watch how only the last lamp burns.' },
  { kind: 'figure', caption: 'The truth panels: each lamp is one input row, read in the fixed order 00, 01, 10, 11. The AND gate keeps every lamp dark except the last; the OR gate keeps every lamp burning except the first.', svg: m7DFigTruth() },
  { kind: 'para', text: 'The OR gate is the kinder cousin: it pays 1 when ANY input is 1. Its table reads 0, 1, 1, 1. Only the row 00 — both inputs silent — leaves the output dark. In the panels, every lamp burns except the first. Home language: OR asks "did somebody knock?" and one knock is enough. AND asks "did everybody knock?" and it waits for the full set.' },
  { kind: 'para', text: 'The NOT gate is the smallest judge of all: one input, two rows. It flips whatever arrives. Input 0 leaves as 1; input 1 leaves as 0. Its table reads 1, 0. Engineers call it the inverter, because it inverts the level — and you will soon see it hiding inside bigger gates with the flip already built in.' },
  { kind: 'table', caption: 'The two-input gate census, row by row in the fixed order. NOT shares the frame because it owns only one input; the NAND, NOR and XOR columns preview the coming sections.', head: ['A', 'B', 'A AND B', 'A OR B', 'A NAND B', 'A NOR B', 'A XOR B', 'NOT A'], rows: [['0', '0', '0', '0', '1', '1', '0', '1'], ['0', '1', '0', '1', '1', '0', '1', '1'], ['1', '0', '0', '1', '1', '0', '1', '0'], ['1', '1', '1', '1', '0', '0', '0', '0']] },
  { kind: 'para', text: 'Learn the exam craft now: every two-input table is read in the same fixed row order — 00, then 01, then 10, then 11. Count the rows like a judge counts cases: no input, one input, the other input, both inputs. Fix that order in your hand and no gate table can surprise you, because the only thing that changes from gate to gate is which rows pay. The census table above is the whole family in one frame; by the end of this lesson you should be able to reproduce every column from memory.' },
  { kind: 'equation', latex: 'Y_{\\text{AND}} = A \\cdot B, \\qquad Y_{\\text{OR}} = A + B, \\qquad Y_{\\text{NOT}} = \\overline{A}', note: 'The trio in algebra: the dot judges AND, the plus judges OR, and the bar over a letter flips NOT.' },
  { kind: 'para', text: 'Keep the algebra gentle: the dot is AND, the plus is OR, and a bar over a letter means flip it. Those three symbols are the entire alphabet of the next two sections. And notice what the gates physically are: parties of transistor switches. The inputs steer switches into cutoff or saturation; the output wire simply reports where the switches landed. With the three basic judges in hand, we can meet the pair that builds them all.' },
]

const m7DblocksB: Block[] = [
  { kind: 'heading', text: 'The Universal Pair: NAND and NOR' },
  { kind: 'para', text: 'Take an AND gate and bolt a NOT to its output. Every row of AND [0,0,0,1] flips, and the new table reads [1,1,1,0]. Engineers call this gate the NAND gate — the name is literally NOT-AND, the flip carried after the AND. Say row 11 aloud: AND pays 1 there, so NAND pays 0 there, and row 11 is the only dark lamp in its panel. That single dark row is the NAND\'s signature, and exams love to test exactly it.' },
  { kind: 'para', text: 'Do the same to OR and you get the NOR gate: NOT carried after OR. OR\'s table [0,1,1,1] flips into [1,0,0,0] — one bright lamp, on row 00, and darkness everywhere else. The pair NAND and NOR are called universal gates, and the word universal is a promise: either one, alone, can build AND, OR and NOT. The worked example below reads both tables off their parents, row by row, so the flip is earned and not memorized.' },
  { kind: 'example', title: 'Reading NAND and NOR off their parents', steps: [
    'Sol. Split the pair: NAND comes from AND, NOR comes from OR.',
    'Take the AND rows in the fixed order 00, 01, 10, 11: they pay [0,0,0,1].',
    'Now, flip every row: the 1 on row 11 becomes 0 and the three 0s become 1s, so NAND pays [1,1,1,0].',
    'Take the OR rows in the same order: they pay [0,1,1,1].',
    'Now, flip every row: the 0 on row 00 becomes 1 and the three 1s become 0s, so NOR pays [1,0,0,0].',
    'Check the signatures: NAND has exactly one dark row (11) and NOR has exactly one bright row (00).',
    'Hence NAND = NOT·AND with table [1,1,1,0], and NOR = NOT+OR with table [1,0,0,0].',
  ], answer: 'NAND = NOT·AND pays [1,1,1,0]; NOR = NOT+OR pays [1,0,0,0]' },
  { kind: 'para', text: 'Why does "universal" deserve its word? Play with bricks. Tie a NAND\'s two inputs together — feed it the same level on both pins — and what happens? The NAND judges "not both", but both pins now hold the same thing, so it simply judges "not it". That is a NOT gate made from one NAND. Feed an AND\'s work through that same tied NAND and you have rebuilt AND from two NANDs. And OR? De Morgan (arriving in the next section) guarantees it: flip each input, then NAND the flips. Three NANDs build an OR. The panel below lays out all three builds, and our engine has checked every row of every one.' },
  { kind: 'figure', caption: 'The universal panel: one NAND with tied inputs builds NOT; a NAND followed by a tied NAND builds AND; two tied NANDs feeding a third build OR. The NOR family mirrors every build.', svg: m7DFigNand() },
  { kind: 'para', text: 'The NOR family mirrors the whole trick. Tie a NOR\'s inputs and you have a NOT from one NOR. Feed OR\'s output through it and OR returns from two NORs. AND takes three, by the same doorway logic you will prove below. Silicon makers adore this: it is cheaper to print one pattern a million times than five patterns each once. So real chips are seas of NANDs (and NORs), wired into every shape a machine needs.' },
  { kind: 'callout', tone: 'insight', title: 'Why one brick rules the factory', text: 'A factory that prints one gate pattern and reuses it everywhere saves masks, tests and money — that is the quiet economics behind the universal pair. This lesson only opens the door. The deep wiring craft — bubble pushing, two-level conversions, and the census of real chip families — lives on the computer-science shelf, where the next rung is the lesson called The Gate Census and the IC Families.' },
  { kind: 'heading', text: 'De Morgan\'s Two Doorways' },
  { kind: 'para', text: 'Now the most useful identity in the whole gate world, and it is easier than it sounds. Show first: a NAND asks "are the inputs not both high?" — but you could ask the same thing as "is at least one input low?" Same question, different costume. Augustus De Morgan, a nineteenth-century logician, turned that costume change into two exact rules. Formal statement first, play after.' },
  { kind: 'para', text: 'In everyday dress, the two rules say: not both high is the same as at least one low, and not any high is the same as both low. Say them as doorways: an AND behind a bar is an OR of the flips, and an OR behind a bar is an AND of the flips. Two doors, one room — whichever way you walk in, the truth inside does not change. The box below states both rules exactly.' },
  { kind: 'callout', tone: 'theorem', title: 'De Morgan\'s theorems', text: 'The theorems are said to hold when the complement of a product equals the sum of the complements, and the complement of a sum equals the product of the complements: (A·B)\' = A\' + B\' and (A + B)\' = A\'·B\'. In plain words: break the bar and flip the sign — AND becomes OR, OR becomes AND, and every letter that sat under the bar gets its own flip.' },
  { kind: 'para', text: 'Do not take the rules on faith — gates are checkable, and checking them is a skill exams pay for. The derivation below runs both doorways across all four rows, computing each side separately and comparing. This style of proof is called perfect induction: try every case, agree on all of them, done. Four rows is a small enough court that the judge never gets tired.' },
  { kind: 'derivation', title: 'De Morgan by perfect induction', statement: 'Both doorways, verified on the fixed rows 00, 01, 10, 11 — each side computed on its own, then compared row by row.', steps: [
    { label: 'Set the cases', formula: 'A, B \\in \\{00, 01, 10, 11\\}', explanation: 'The four input rows, always in this exam order. Nothing else needs checking, because two inputs admit exactly four worlds.' },
    { label: 'Doorway one, left side', formula: '\\overline{A \\cdot B} \\; \\to \\; [1, 1, 1, 0]', explanation: 'AND pays [0,0,0,1]; the bar over the whole product flips every row, so the only paying row 11 goes dark and the other three light up.' },
    { label: 'Doorway one, right side', formula: '\\overline{A} + \\overline{B} \\; \\to \\; [1, 1, 1, 0]', explanation: 'Flip each input first, then OR them: only row 00 carries no high input, so it alone pays 0 — the same three lamps, lit by a different hand.' },
    { label: 'Doorway two, both sides', formula: '\\overline{A + B} \\; \\to \\; [1, 0, 0, 0] \\; = \\; \\overline{A} \\cdot \\overline{B}', explanation: 'OR pays [0,1,1,1]; flipped it is [1,0,0,0]. Flip each input and AND them: the same lone lamp on row 00 lights, row for row.' },
  ], result: '$(AB)\' = A\' + B\'$ and $(A + B)\' = A\'B\'$, both sides equal on every row' },
  { kind: 'para', text: 'With the doorways proven, look back at the OR build from three NANDs and see it honestly. A NAND judges "not both high", which the first doorway rewrites as A\' + B\' — so a NAND of two already-flipped inputs pays (A\')\' + (B\')\' = A + B. The three-NAND build was De Morgan in disguise. Good identities are like that: once proven, they keep paying rent in every corner of the subject.' },
  { kind: 'para', text: 'One more judge deserves its name: the XOR gate, the difference detector. XOR pays 1 exactly when its two inputs differ — rows 01 and 10 pay 1, rows 00 and 11 pay 0. Its table reads [0,1,1,0]. In plain words: "one or the other, but not both." Flip XOR\'s output and you get the same-detector, which pays when the inputs match. Exams reach for XOR whenever a question says "different" or "unequal" — when you read that word in a gate question, your hand should reach for [0,1,1,0].' },
  { kind: 'formula', name: 'AND and OR', latex: 'Y = A \\cdot B, \\qquad Y = A + B', note: 'AND pays on 11 only, table [0,0,0,1]; OR pays unless both sit low, table [0,1,1,1].' },
  { kind: 'formula', name: 'NOT and the universal pair', latex: 'Y = \\overline{A}, \\qquad Y = \\overline{A \\cdot B}, \\qquad Y = \\overline{A + B}', note: 'The flip reads [1,0]; NAND reads [1,1,1,0]; NOR reads [1,0,0,0] — and either of the last two alone builds every gate.' },
  { kind: 'formula', name: 'De Morgan\'s doorways', latex: '\\overline{A \\cdot B} = \\overline{A} + \\overline{B}, \\qquad \\overline{A + B} = \\overline{A} \\cdot \\overline{B}', note: 'Break the bar, flip the sign — verified on all four rows in the derivation above.' },
  { kind: 'formula', name: 'XOR, the difference detector', latex: 'Y = A \\oplus B', note: 'Pays 1 when the inputs differ, table [0,1,1,0]. Reads aloud as: one or the other, but not both.' },
  { kind: 'heading', text: 'The Diode Logic Register at Survey Depth' },
  { kind: 'para', text: 'Gates do not have to be transistors. The humble diode from 7.2 — the one-way valve that conducts when forward-biased and blocks when reverse-biased — can build the two kindest gates on its own. Survey depth first: two diodes, one resistor, and a rule about who pulls. The transistor then arrives only to finish the job that NOT needs. This is the order the exam register tells the story in, so it is the order we tell it in.' },
  { kind: 'para', text: 'Build the OR gate like the schematic below: input A flows through one diode into a common node, input B through a second diode into the same node, and a pull-down resistor holds the node toward 0. Now let A ride high while B sits low. A\'s diode conducts — it is forward-biased — and current flows from A into the node, dragging it up. B\'s diode sees voltage the wrong way round and simply blocks. The output rides high. Either input could have done the pulling: any high pulls high. That sentence IS the OR table [0,1,1,1] wearing hardware.' },
  { kind: 'figure', caption: 'The diode-OR register: two diodes feed one node, a pull-down holds the node low, and the high input\'s diode conducts to drag the output up while the low input\'s diode blocks. Any high pulls high.', svg: m7DFigDiodeOr() },
  { kind: 'para', text: 'Now be honest about the price. The conducting diode spends its forward knee — the 0.7 V toll you met on the Si knee register in 7.2 (0.3 V for Ge) — so the output sits one knee below the winning input, not exactly at it. If both inputs sit low, no diode conducts and the pull-down holds the node at 0, a clean low. One knee per stage is tolerable once, but chain several diode stages and the droop stacks: knee after knee, until a "high" no longer reads high. Diode logic sags; it cannot restore its own levels, and it owns no flip at all.' },
  { kind: 'example', title: 'Tracing the OR pull, knee and all', steps: [
    'Sol. Split the two inputs and follow the winner.',
    'Take the node: it wants to sit at 0, held there by the pull-down resistor.',
    'Now, A rides high: A\'s diode becomes forward-biased and conducts, so current flows from A into the node.',
    'Now, B sits low: B\'s diode is reverse-biased — blocked — so B cannot drag the node down.',
    'So, the output rides high, one 0.7 V knee below A; the low input never got a vote.',
    'Check the other case: if both inputs sit low, neither diode conducts, and the pull-down holds the node at 0.',
    'Hence any high pulls high — the diode pair implements the OR table [0,1,1,1], minus one knee of honesty.',
  ], answer: 'any high pulls high: the output rides one 0.7 V knee below the winning high; both low gives a clean 0 via the pull-down' },
  { kind: 'para', text: 'The AND gate is the same trick with the arrows of power reversed. Point the diodes the other way, hang a pull-up resistor from a high rail, and the node now wants to sit high. Feed it inputs: if either input sits low, its diode conducts and drags the node down — any low pulls low. Only when both inputs ride high do both diodes block and the pull-up hold the node high, which is the AND table [0,0,0,1] in hardware. The low output does not reach a perfect 0; it parks near one knee above it. Exams accept "reads low"; the honesty lives in knowing why.' },
  { kind: 'para', text: 'So the diode pair delivers OR and AND but cannot deliver NOT — a diode has no way to flip a level, and no way to restore a sagging one. The transistor switch completes the set: driven into cutoff it flips its output low, driven into saturation it flips it high — a NOT with strong shoulders. That division of labor is the whole survey story: diodes judge kindly, transistors judge strongly. And here is the honest boundary of this lesson. The deep craft — algebra from axioms, minimization, the real chip families — belongs to the computer-science shelf: its Boolean-algebra lesson (your prerequisite) proved these laws properly, and its Gate Census and IC Families lesson is the next rung when you want the silicon census. Here we keep the survey\'s promise: the tables, the identities, and one diode trick.' },
]

const m7DblocksC: Block[] = [
  { kind: 'heading', text: 'The Exam Register and the Road On' },
  { kind: 'para', text: 'What do exams actually ask from this lesson? Three habits, honestly. First, truth-table craft: complete a table, read a table, or pick which row pays — always in the fixed order 00, 01, 10, 11. Second, identity craft: verify NAND = NOT·AND or a De Morgan doorway, usually by perfect induction on the four rows. Third, region craft: from a junction census (both reverse? both forward? one of each?) name the region and say what the switch does. The JEE and NEET syllabi carry this unit as semiconductor-device basics; the questions are small, but they appear every year, and small questions reward fixed habits.' },
  { kind: 'para', text: 'A little history makes the register make sense. In 1958 Jack Kilby built the first integrated circuit — a handful of parts on one sliver of semiconductor. In 1959 Robert Noyce showed the planar version that could actually be manufactured: whole gate families printed together on one chip. From the 1947 transistor to the 1959 planar IC took twelve years; from there to millions of gates per chip took only the factory\'s patience. Every table you verified today is a citizen of that printed country.' },
  { kind: 'callout', tone: 'historical', title: 'From one switch to a printed country', text: 'The transistor arrived in 1947, and its makers collected the 1956 Nobel Prize in Physics. Shockley\'s junction theory of 1949 explained the transistor the whole chapter runs on. Kilby\'s 1958 integrated circuit proved many parts could live on one sliver; Noyce\'s 1959 planar process proved they could be manufactured by the batch. The gate tables you read today are the small, fixed, printed-in-billions currency of that revolution.' },
  { kind: 'para', text: 'Two habits carry the marks on exam day, so drill them now. When you write a table, write the row order first — examiners forgive a wrong entry less than a scrambled order, because the order is the frame the whole reading hangs on. When you meet a bubble (a flip) on a gate symbol in a question, name the parent underneath it before anything else: bubble after AND is NAND [1,1,1,0], bubble after OR is NOR [1,0,0,0]. The margin checklist below fits beside any answer script.' },
  { kind: 'list', marker: 'roman', items: [
    'Fix the row order 00, 01, 10, 11 before writing any table — the frame first, then the entries.',
    'Name the parent under every bubble: NOT after AND gives NAND [1,1,1,0]; NOT after OR gives NOR [1,0,0,0].',
    'For De Morgan, break the bar and flip the sign; if time runs short, verify one row — perfect induction on one row beats faith.',
    'For switch questions, name both junctions: cutoff is reverse-reverse with the switch open, saturation is forward-forward with it closed, and active (forward, reverse) is the amplifier\'s seat, not a gate state.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The exam register', text: 'JEE Main and NEET ask this unit as device basics: complete or read a truth table, verify an identity by perfect induction, or name a transistor region from its junction census. Board papers add the diode-logic register: state which input pulls in an OR or AND gate and why the other input cannot fight back. Full marks come from the fixed row order, the exact tables, and the region rule stated junction by junction.' },
  { kind: 'para', text: 'And the road on: the active region we parked in section one is the whole story of the next lesson. Lesson 7.5 seats the transistor three ways — common emitter, common base, common collector — and the gain-carrying amplifier you parked today becomes the main character. The switch you met here stays with you too: every amplifier is a transistor held gently inside the active region instead of slammed to its rails. Learn the tables cold, and the road ahead is flat.' },
  { kind: 'terms', items: [
    { term: 'Logic level', def: 'One of two agreed voltage states on a wire — high reads as the digit 1, low reads as 0. Gates traffic in levels and never in in-between values.' },
    { term: 'Truth table', def: 'The full census of what a gate pays on every input row, always read in the fixed order 00, 01, 10, 11.' },
    { term: 'Logic gate', def: 'A tiny switching machine that reads input levels and pays exactly one output level — built from transistor switches, or at survey depth from diodes.' },
    { term: 'Universal gate', def: 'A gate that alone can build AND, OR and NOT. NAND and NOR both qualify, which is why silicon prints them in bulk.' },
    { term: 'De Morgan\'s theorems', def: 'The two doorways: (A·B)\' = A\' + B\' and (A + B)\' = A\'·B\'. Break the bar, flip the sign — verified on every row by perfect induction.' },
    { term: 'Cutoff', def: 'The transistor region with both junctions reverse-biased: no current flows, the switch stands open, and the output reads the off level.' },
    { term: 'Saturation', def: 'The region with both junctions forward-biased: the switch stands closed and the output reads the on level — the gate transistor\'s working mood.' },
    { term: 'Active region', def: 'The mood with the base-emitter junction forward and the base-collector reverse: the amplifier\'s seat (7.5\'s story), parked outside gate duty.' },
  ] },
  { kind: 'quiz', title: 'Self-check — the gate census', items: [
    {
      q: 'A transistor in a gate circuit is driven so that BOTH junctions are forward-biased. Which switch state follows, and in which region does the transistor sit?',
      options: [
        'the switch stands open — this is cutoff',
        'the switch stands open — this is the active region',
        'the switch state cannot be told from the junction states',
        'the switch stands closed — this is saturation',
        'the switch alternates open and closed every cycle',
      ],
      answer: 3,
      explain: 'Both junctions forward is the saturation register: current flows freely, the switch reads closed, and the output sits at the on level. Option 0 names cutoff, which needs BOTH junctions reverse; option 1 mislabels the active region, where the base-emitter junction is forward but the base-collector stays reverse; option 2 denies the clean junction rule the lesson pins; option 4 invents a clock that no static gate circuit needs.',
    },
    {
      q: 'How does the NAND table [1,1,1,0] relate to the AND table [0,0,0,1]?',
      options: [
        'they are the same table written in a different row order',
        'NAND is the exact row-by-row flip of AND — the NOT carried after the AND',
        'only the last row differs; the first three rows agree',
        'NAND agrees with AND on rows where both inputs are 1',
        'NAND is AND shifted one row down',
      ],
      answer: 1,
      explain: 'Row for row the NAND pays the flip of what AND pays: [0,0,0,1] turned upside down is [1,1,1,0], so NAND = NOT·AND. Option 0 breaks the fixed row order that makes tables comparable; option 2 is wrong because all four rows differ; option 3 contradicts row 11, where AND pays 1 and NAND pays 0; option 4 invents a shift that no gate performs.',
    },
    {
      q: 'Read with De Morgan: (A·B)\' equals which expression?',
      options: [
        'A\'·B\'',
        'A\' + B\'',
        'A + B',
        'A\' + B',
        '(A + B)\'',
      ],
      answer: 1,
      explain: 'Break the bar and flip the sign: the AND under the bar becomes OR of the flips, so (A·B)\' = A\' + B\', verified row for row as [1,1,1,0]. Option 0 is the right side of the OTHER doorway and fails on row 00; option 2 drops both flips entirely; option 3 flips only one input; option 4 is a different doorway altogether — it equals A\'·B\', not this one.',
    },
    {
      q: 'In the two-diode OR gate with a pull-down resistor, input A rides high and input B sits low. What does the output node do?',
      options: [
        'it stays low, because the low input wins in an OR gate',
        'it floats, because neither diode conducts',
        'it rides high, one knee below A — the high input pulls the node up through its forward diode',
        'both diodes conduct and the node sits half-way between high and low',
        'it depends on which input switched first',
      ],
      answer: 2,
      explain: 'Any high pulls high: the diode on A is forward-biased and drags the node up to one 0.7 V knee below the high rail, while the diode on B is reverse-biased and blocks. Option 0 quotes the AND register, not OR; option 1 forgets the conducting diode that anchors the node; option 3 invents a fight the one-way valves cannot have; option 4 adds a memory that gates do not own.',
    },
    {
      q: 'Which table belongs to XOR, read in the fixed row order 00, 01, 10, 11?',
      options: [
        '[0, 0, 0, 1]',
        '[1, 1, 1, 0]',
        '[1, 0, 0, 0]',
        '[0, 1, 1, 1]',
        '[0, 1, 1, 0]',
      ],
      answer: 4,
      explain: 'XOR pays 1 exactly when the two inputs differ: rows 01 and 10 pay 1, rows 00 and 11 pay 0 — the table [0,1,1,0]. Option 0 is AND, which pays only on 11; option 1 is NAND, dark only on 11; option 2 is NOR, bright only on 00; option 3 is OR, dark only on 00. The difference detector keeps its ones only on the two middle rows.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — reading the gates', sets: [
    { level: 'L1', questions: [
      {
        q: 'In your own words, say what a logic level is, and why two stubborn states survive a noisy house better than a dial with many positions.',
        solution: [
          'Sol. Split the definition from the defense.',
          'Take the definition: a logic level is one of two agreed voltage states on a wire — the high level reads as 1, the low level reads as 0, and no in-between value may carry a message.',
          'Now, the enemy is noise: warm hands, wobbly supplies and long wires all nudge a voltage a little.',
          'Now, the dial: with a hundred positions, a nudge slides the knob somewhere new, and the new position pretends to mean something new.',
          'Now, the toggle: with two snapping positions, a small nudge has almost nowhere to move the level, so the reading survives.',
          'Check the meaning: the receiver only asks "high or low?", and noise rarely pushes a wire past the halfway line between the two.',
          'Hence a logic level is the two-state agreement (high = 1, low = 0), and its stubbornness against nudges is exactly why digital machines keep their thoughts clean.',
        ],
        answer: 'a logic level is one of two agreed states, high = 1 and low = 0; two snapping states beat a dial because small noise nudges cannot move the reading to a new meaning',
      },
      {
        q: 'Explain why the NAND gate alone can build AND, OR and NOT, and name the three constructions with their gate counts.',
        solution: [
          'Sol. Split the promise from the builds.',
          'Take the promise: a gate is universal if every other gate can be built from copies of it alone.',
          'Now, the first build: tie a NAND\'s two inputs to the same wire — then "not both" becomes "not it", which is NOT, from 1 NAND.',
          'Now, the second build: run AND\'s inputs through one NAND, then flip its output with a tied NAND — AND returns, from 2 NANDs.',
          'Now, the third build: flip each input with a tied NAND, then NAND the two flips — by De Morgan that is (A\')\' + (B\')\' = A + B, so OR arrives from 3 NANDs.',
          'Check against the engine: all three builds were verified row by row over 00, 01, 10, 11 — [1,0], [0,0,0,1] and [0,1,1,1] every time.',
          'Hence NAND is universal: NOT from 1 NAND, AND from 2, OR from 3 — and the NOR family mirrors every one.',
        ],
        answer: 'NAND is universal: NOT from one tied NAND (1 gate), AND from NAND plus a tied flip (2 gates), OR from two tied NANDs feeding a third (3 gates)',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Write the AND truth table in the fixed row order 00, 01, 10, 11, and name the row that makes AND famous.',
        solution: [
          'Sol. Split the frame from the entries.',
          'Take the frame: two inputs give four rows, written 00, 01, 10, 11 — no other order is allowed.',
          'Now, row 00: both inputs low, so AND pays 0.',
          'Now, rows 01 and 10: exactly one input high, and AND still waits for the full set, so it pays 0 on both.',
          'Now, row 11: both inputs high at last, so AND pays 1 — the only bright lamp.',
          'Check the census: three dark rows, one bright row, table [0,0,0,1].',
          'Hence AND reads [0,0,0,1], and row 11 is its one famous paying row.',
        ],
        answer: 'AND pays [0,0,0,1] over rows 00, 01, 10, 11; row 11 is the only paying row',
      },
      {
        q: 'Write the OR truth table in the fixed row order, and say in one sentence what OR is famous for.',
        solution: [
          'Sol. Split the frame from the entries.',
          'Take the frame: the same four rows 00, 01, 10, 11, fixed forever.',
          'Now, row 00: both inputs silent, so nobody pulls and OR pays 0.',
          'Now, row 01: B alone is high — one knock is enough, so OR pays 1.',
          'Now, row 10: A alone is high — still one knock, so OR pays 1.',
          'Now, row 11: both high, so OR pays 1.',
          'Check the census: one dark row, three bright rows, table [0,1,1,1].',
          'Hence OR reads [0,1,1,1] and is famous for paying on ANY high input — only the all-silent row 00 stays dark.',
        ],
        answer: 'OR pays [0,1,1,1] over rows 00, 01, 10, 11; it pays when any input is high, and only row 00 stays dark',
      },
      {
        q: 'exam-style (NEET register): Complete the XOR truth table in the fixed row order 00, 01, 10, 11 and state its plain-words rule.',
        solution: [
          'Sol. Split the rule from the rows.',
          'Take the rule first: XOR is the difference detector — it pays 1 exactly when the two inputs differ.',
          'Now, row 00: the inputs are the same (both low), so XOR pays 0.',
          'Now, row 01: the inputs differ, so XOR pays 1.',
          'Now, row 10: the inputs differ again, so XOR pays 1.',
          'Now, row 11: the inputs are the same (both high), so XOR pays 0.',
          'Check the shape: the ones sit on the two middle rows only — different from AND, OR, NAND and NOR at a glance.',
          'Hence XOR reads [0,1,1,0]: one or the other, but not both.',
        ],
        answer: 'XOR pays [0,1,1,0]: 1 on the differing rows 01 and 10, 0 on the matching rows 00 and 11',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Verify the identity NAND = NOT·AND row by row, in the fixed row order.',
        solution: [
          'Sol. Split the parent table from the flip.',
          'Take the AND rows: 00 pays 0, 01 pays 0, 10 pays 0, 11 pays 1 — the table [0,0,0,1].',
          'Now, apply NOT after AND: flip every row, one at a time.',
          'Now, rows 00, 01, 10: each 0 becomes 1, so NAND pays 1 on all three.',
          'Now, row 11: the single 1 becomes 0, so NAND pays 0 exactly where AND paid 1.',
          'Check the signature: NAND = [1,1,1,0], dark on one row only, and that row is where its parent was bright.',
          'Hence NAND = NOT·AND holds row by row: [0,0,0,1] flipped is [1,1,1,0].',
        ],
        answer: 'AND [0,0,0,1] flipped row by row gives NAND [1,1,1,0] — the identity holds on every row',
      },
      {
        q: 'exam-style (JEE Main register): By perfect induction, verify De Morgan\'s first doorway, (A·B)\' = A\' + B\', on all four rows.',
        solution: [
          'Sol. Split the two sides and judge them row by row.',
          'Take the left side: (A·B)\' means AND first, then flip — AND pays [0,0,0,1], so the left side reads [1,1,1,0].',
          'Now, the right side on row 00: A\' = 1 and B\' = 1, so A\' + B\' = 1 — matches the left side\'s 1.',
          'Now, row 01: A\' = 1 and B\' = 0, so the sum pays 1 — matches.',
          'Now, row 10: A\' = 0 and B\' = 1, so the sum pays 1 — matches.',
          'Now, row 11: A\' = 0 and B\' = 0, so the sum pays 0 — and the left side pays 0 there too.',
          'Check the count: four rows, four agreements, zero disagreements — perfect induction.',
          'Hence (A·B)\' = A\' + B\' is verified on every row: both sides read [1,1,1,0].',
        ],
        answer: 'both sides read [1,1,1,0] over rows 00, 01, 10, 11 — De Morgan\'s first doorway holds on every row',
        figures: [{ svg: m7DSolDeMorgan(), caption: 'De Morgan by lamps: each doorway drawn as two lamp columns, the left side and the right side agreeing row for row — doorway one dark only on row 11, doorway two lit only on row 00.' }],
      },
      {
        q: 'Verify De Morgan\'s second doorway, (A + B)\' = A\'·B\', on all four rows.',
        solution: [
          'Sol. Split the two sides and judge them row by row.',
          'Take the left side: (A + B)\' means OR first, then flip — OR pays [0,1,1,1], so the left side reads [1,0,0,0].',
          'Now, row 00: A\' = 1 and B\' = 1, so A\'·B\' pays 1 — matches the left side\'s 1.',
          'Now, row 01: A\' = 1 but B\' = 0, so the product pays 0 — matches.',
          'Now, row 10: A\' = 0 and B\' = 1, so the product pays 0 — matches.',
          'Now, row 11: both flips are 0, so the product pays 0 — matches again.',
          'Check the symmetry with doorway one: flip the sign AND flip the placement — OR became AND, exactly as AND became OR there.',
          'Hence (A + B)\' = A\'·B\' is verified on every row: both sides read [1,0,0,0].',
        ],
        answer: 'both sides read [1,0,0,0] over rows 00, 01, 10, 11 — De Morgan\'s second doorway holds on every row',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'A transistor in a gate circuit reads both junctions reverse-biased. Name the region and the switch state, and give the output level.',
        solution: [
          'Sol. Split the census from the verdict.',
          'Take the census: base-emitter junction reverse, base-collector junction reverse — both parked the wrong way.',
          'Now, the region rule: both junctions reverse is the cutoff region.',
          'Now, the switch: with no junction conducting, no collector current flows, so the switch stands open.',
          'Now, the output: an open switch leaves the output wire held by its pull-up or pull-down — in a gate it reads the off level, the digit 0 side.',
          'Check the mirror: saturation is the exact opposite census (both forward) with the switch closed.',
          'Hence both-reverse is cutoff: the switch is open and the output reads the off level.',
        ],
        answer: 'both junctions reverse means cutoff: the switch stands open and the output reads the off level (0 side)',
      },
      {
        q: 'exam-style (JEE Main register): Name the transistor region for each junction census — (a) both forward, (b) both reverse, (c) base-emitter forward with base-collector reverse — and say which one is NOT used for switching.',
        solution: [
          'Sol. Split the three censuses and judge each.',
          'Take census (a): both junctions forward — current flows freely through both, so this is saturation and the switch stands closed.',
          'Now, census (b): both junctions reverse — nothing conducts, so this is cutoff and the switch stands open.',
          'Now, census (c): base-emitter forward but base-collector reverse — current enters the base and a controlled current flows out of the collector, so this is the active region.',
          'Now, the odd one out: the active region sits between the extremes, neither open nor closed — it is the amplifier\'s seat.',
          'Check the gate law: gates slam between cutoff and saturation; they never idle ajar.',
          'Hence (a) saturation, (b) cutoff, (c) active — and the active region is the one NOT used for switching.',
        ],
        answer: '(a) both forward = saturation (switch closed); (b) both reverse = cutoff (switch open); (c) BE forward, BC reverse = active — the amplifier seat, not a switch state',
      },
      {
        q: 'Why does the active region get parked outside gate circuits? Say it in two sentences, naming both junction states.',
        solution: [
          'Sol. Split the census from the verdict.',
          'Take the census: the active region holds the base-emitter junction forward-biased and the base-collector junction reverse-biased.',
          'Now, the first sentence: with one junction forward and one reverse, the transistor is neither fully off nor fully on — it passes a controlled, partial current.',
          'Now, the second sentence: a gate needs its output pinned at a clean level (a firm 0 or a firm 1), and the active region delivers a soft middle instead, so gates park it and amplifiers (7.5) treasure it.',
          'Check the extremes: cutoff and saturation pin the output hard at one rail each — exactly what a level-reader wants.',
          'Hence the active region is parked because it is half-awake — BE forward, BC reverse — which is a poor level but a perfect amplifier.',
        ],
        answer: 'the active region (BE forward, BC reverse) passes a partial, controlled current — neither fully off nor fully on — so gates park it and amplifiers treasure it',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (NEET register): In a two-diode OR gate with a pull-down resistor, input A rides high and input B sits low. Trace the pull: which diode conducts, which blocks, where does the output land, and why can B not fight back?',
        solution: [
          'Sol. Split the winner from the blocker.',
          'Take the node: it wants to sit at 0, held there by the pull-down resistor.',
          'Now, A rides high: A\'s diode becomes forward-biased, conducts, and current flows from A into the node, dragging it up.',
          'Now, B sits low: B\'s diode sees its cathode side held low while the node rides high — reverse-biased — so it blocks and B cannot pull the node down.',
          'So, the output lands high, one 0.7 V knee below A (the Si knee honesty from 7.2), which still reads as a clean high.',
          'Check the census: this is exactly the OR rule — any high pulls high — implemented in hardware as [0,1,1,1].',
          'Hence A\'s diode conducts, B\'s diode blocks, and the output rides high one knee below the winning input.',
        ],
        answer: 'A\'s diode conducts and drags the node up; B\'s diode is reverse-biased and blocks; the output rides high, one 0.7 V knee below A',
        figures: [{ svg: m7DSolOrPull(), caption: 'The OR pull traced end to end: the high input conducts through its diode and drags the node up one knee, the low input blocks, and the pull-down holds a clean zero when both inputs sit low.' }],
      },
      {
        q: 'exam-style (board register): In a two-diode AND gate with a pull-up resistor to the high rail, input A rides high and input B sits low. Which diode conducts, where does the output land, and why does the table stay [0,0,0,1]?',
        solution: [
          'Sol. Split the winner from the blocker.',
          'Take the node: it wants to sit high, held there by the pull-up resistor to the rail.',
          'Now, B sits low: B\'s diode becomes forward-biased (node high on one side, input low on the other) and conducts, dragging the node down.',
          'Now, A rides high: A\'s diode sees high on both sides, so it does nothing — it cannot lift what B is pulling down.',
          'So, the output lands low, parked near one knee (0.7 V) above B — low enough to read as a clean 0.',
          'Check the census: one low input is enough to drag the node down — any low pulls low — so only the all-high row 11 leaves the output high.',
          'Hence B\'s diode conducts, the output reads low, and the gate honors the AND table [0,0,0,1].',
        ],
        answer: 'B\'s diode conducts and drags the node down; the output reads low (one knee above B); any low pulls low, so the table stays [0,0,0,1]',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Build OR using only NOR gates: give the wiring in words and verify all four rows of the build.',
        solution: [
          'Sol. Split the wiring from the verification.',
          'Take the wiring: feed A and B into the first NOR, then feed that output into BOTH inputs of a second NOR — the tie makes the second chip a flip.',
          'Now, row 00: NOR(0,0) pays 1 (NOR is bright only on 00), and the flip turns 1 into 0 — the build pays 0, as OR must.',
          'Now, row 01: NOR(0,1) pays 0, the flip turns 0 into 1 — the build pays 1.',
          'Now, row 10: NOR(1,0) pays 0, the flip pays 1 — matching OR.',
          'Now, row 11: NOR(1,1) pays 0, the flip pays 1 — matching OR again.',
          'Check the census: the build reads [0,1,1,1], identical to OR on every row, and the engine agrees.',
          'Hence OR = two NOR gates: NOR first, then a tied-input NOR as the flip.',
        ],
        answer: 'OR from two NORs: NOR(A,B) into a tied-input NOR; the build verifies as [0,1,1,1] on every row',
        figures: [{ svg: m7DSolOrNors(), caption: 'OR from two NOR chips: the first NOR judges A and B, the second has its inputs tied and flips the verdict — every row lands on the OR table [0,1,1,1].' }],
      },
      {
        q: 'Build NOT from a single NAND gate: give the wiring in words and verify both rows of the build.',
        solution: [
          'Sol. Split the wiring from the verification.',
          'Take the wiring: feed the same input A into BOTH pins of one NAND — the tie is the whole trick.',
          'Now, the reasoning: a NAND judges "not both high", and with both pins tied, "both high" simply means "A high" — so the NAND judges "not A".',
          'Now, row A = 0: NAND(0,0) = NOT(0 AND 0) = NOT(0) = 1 — the flip pays 1.',
          'Now, row A = 1: NAND(1,1) = NOT(1 AND 1) = NOT(1) = 0 — the flip pays 0.',
          'Check the table: the build reads [1,0], exactly the NOT table.',
          'Hence NOT = one NAND with its inputs tied — the cheapest universal-gate build there is.',
        ],
        answer: 'NOT from one NAND: tie both inputs to A; NAND(0,0) = 1 and NAND(1,1) = 0, so the build reads [1,0]',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
const lessonMod7D: Lesson = {
  id: 'mod-logic-gates-previewed',
  number: '7.4',
  title: 'Logic Gates Previewed',
  concepts: ['logic level', 'truth table', 'the AND, OR, NOT trio', 'the universal NAND and NOR pair', "De Morgan's doorways", 'the transistor as a switch', 'diode logic at survey depth'],
  objectives: [
    'read any two-input gate truth table in the fixed row order 00, 01, 10, 11',
    'state what AND, OR, NOT, NAND, NOR and XOR pay on every row, from memory',
    'verify NAND = NOT after AND and De Morgan\'s two doorways row by row by perfect induction',
    'name the transistor region a gate circuit lives in — cutoff, saturation, active — and say what the switch does',
    'trace the diode-OR and diode-AND pulls and explain why the transistor completes NOT',
    'name the next rung: the CS shelf\'s gate census and IC families lesson',
  ],
  prerequisites: ['mod-rectifiers-and-transistors', 'dld-boolean-algebra-axioms'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'dld-gate-census-ic-families'],
  blocks: [...m7DblocksA, ...m7DblocksB, ...m7DblocksC],
}

export { lessonMod7D }

/* ==================================================================
/**
 * SEAT E — lesson 7.5 "Three Configurations of a Transistor" (id
 * mod-three-configurations-of-a-transistor, export lessonMod7E). EXAM-GAP
 * LANE RUN 67 whole-chapter swarm, modern-physics ch.7 'Semiconductor
 * Devices', part file for the orchestrator to assemble into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/
 * GROUND.md S5 (the census of pin_check_mod7.py, 139/139 GREEN pre-prose)
 * and recomputed by docs/research/mod-ch07-wip/v-mod7E.ts (73/73 GREEN) —
 * the engine wins over prose. The SEAT E register: the exact α↔β ledger
 * β = α/(1−α) and α = β/(1+β) with the pinned pairs β = 100 → α = 0.990099,
 * β = 200 → α = 0.995025, β = 49 → α = 0.98 exactly, α = 0.99 → β = 99,
 * α = 0.98 → β = 49, α = 0.975 → β = 39, and the honesty pin α < 1 ALWAYS
 * (β = 1e6 → α = 0.999999, the CB seat never amplifies current); the
 * configuration register CE (180° inversion, ~1 kΩ in, ~50 kΩ out, the
 * highest power gain), CB (no inversion, current gain α < 1, the voltage
 * seat), CC (no inversion, gain ~1, the buffer, ~750 kΩ in, ~50 Ω out —
 * a 15000-to-1 impedance ladder); the cross-ledger cited from 7.6's pinned
 * work (I_E = 5.0 mA, I_B = 0.05 mA → I_C = 4.95 mA, α = 0.99, β = 99;
 * V_CC = 10 V, R_C = 1 kΩ → 1 mA × 1 kΩ = 1 V per collector step) and the
 * engine-added matching ledgers (direct 750 kΩ into 50 Ω keeps
 * 6.66622e-5 of the push = 0.0067 percent; through the CC buffer 0.5 × 0.5
 * = 0.25 arrives, about 3750 times more; the CE trap 750 kΩ into 1 kΩ
 * keeps 1.33156e-3). History: the transistor 1947, the Nobel 1956.
 *
 * Quiz key [0,2,3,4,0] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-rectifiers-and-
 * transistors, mod-doping-and-carriers. Sources: openstax-up3-
 * semiconductors, jee-main-2026-syllabus, neet-2026-syllabus, codata-2018.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the standard registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Ep = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — the input wave
  green: '#16a34a', // structure strokes — axes, curves
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — rails, guides
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // stops, dots, register marks
  orange: '#ea580c', // accent — the flipped output, key values
  red: '#dc2626', // the α = 1 ceiling, ratio marks
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Ef = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Er = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7E SVG helpers (plain text only — no $, no TeX, no caret, minus    */
/* is U+2212; every text carries the white halo)                       */
/* ------------------------------------------------------------------ */
const m7Esvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Et = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Ep.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m7Ep.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Er(x)}" y="${m7Er(y)}" font-family="${m7Ef}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Eline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Ep.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Er(x1)}" y1="${m7Er(y1)}" x2="${m7Er(x2)}" y2="${m7Er(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Edot = (x: number, y: number, color = m7Ep.ink, r = 3.5): string =>
  `<circle cx="${m7Er(x)}" cy="${m7Er(y)}" r="${r}" fill="${color}"/>`

const m7Erect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m7Er(x)}" y="${m7Er(y)}" width="${m7Er(w)}" height="${m7Er(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Epoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Earrow = (x1: number, y1: number, x2: number, y2: number, color = m7Ep.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m7Eline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Er(x2)},${m7Er(y2)} ${m7Er(bx + px * 4.5)},${m7Er(by + py * 4.5)} ${m7Er(bx - px * 4.5)},${m7Er(by - py * 4.5)}" fill="${color}"/>`
}

const m7Esine = (x0: number, x1: number, yMid: number, amp: number, period: number, color: string, w = 2.2): string => {
  const pts: string[] = []
  const n = Math.max(48, Math.round((x1 - x0) / 3))
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    const y = yMid - amp * Math.sin((2 * Math.PI * (x - x0)) / period)
    pts.push(`${m7Er(x)},${m7Er(y)}`)
  }
  return m7Epoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* body figure builders (4 — the spec's F1..F4)                        */
/* ------------------------------------------------------------------ */

// F1 — the three-seats panel: the same transistor wired CB, CE, CC
const m7Efig1 = m7Esvg(760, 360, 'Three panels of the same transistor wired as common base, common emitter and common collector, each showing its input door, output door and pinned common leg', [
  m7Erect(30, 45, 220, 255, m7Ep.paper, m7Ep.sep, 1.6, 10),
  m7Erect(275, 45, 220, 255, m7Ep.paper, m7Ep.sep, 1.6, 10),
  m7Erect(520, 45, 220, 255, m7Ep.paper, m7Ep.sep, 1.6, 10),
  // panel 1: common base
  m7Et(140, 66, 'common base', 12.5, m7Ep.greenInk, 'middle', '700'),
  m7Eline(118, 172, 68, 172, m7Ep.ink, 2.2),
  m7Et(48, 176, 'B', 11, m7Ep.ink, 'end'),
  m7Eline(140, 150, 140, 108, m7Ep.ink, 2.2),
  m7Et(152, 100, 'C', 11, m7Ep.ink),
  m7Eline(140, 194, 140, 236, m7Ep.ink, 2.2),
  m7Et(170, 252, 'E', 11, m7Ep.ink),
  m7Erect(118, 150, 44, 44, m7Ep.panel2, m7Ep.ink, 2),
  m7Et(140, 178, 'T', 13, m7Ep.ink, 'middle', '700'),
  m7Earrow(140, 250, 140, 200, m7Ep.orange, 2.2),
  m7Et(152, 244, 'in', 11.5, m7Ep.orange, 'start'),
  m7Earrow(140, 104, 140, 80, m7Ep.green, 2.2),
  m7Et(152, 88, 'out', 11.5, m7Ep.green, 'start'),
  m7Eline(56, 176, 80, 176, m7Ep.teal, 1.6),
  m7Eline(60, 180, 76, 180, m7Ep.teal, 1.6),
  m7Eline(64, 184, 72, 184, m7Ep.teal, 1.6),
  m7Et(140, 322, 'gain α < 1, no flip', 11.5, m7Ep.tealInk),
  m7Et(140, 340, 'voltage gain lives here', 11.5, m7Ep.greenInk),
  // panel 2: common emitter
  m7Et(385, 66, 'common emitter', 12.5, m7Ep.greenInk, 'middle', '700'),
  m7Eline(363, 172, 313, 172, m7Ep.ink, 2.2),
  m7Et(293, 176, 'B', 11, m7Ep.ink, 'end'),
  m7Eline(385, 150, 385, 108, m7Ep.ink, 2.2),
  m7Et(397, 100, 'C', 11, m7Ep.ink),
  m7Eline(385, 194, 385, 236, m7Ep.ink, 2.2),
  m7Et(410, 252, 'E', 11, m7Ep.ink),
  m7Erect(363, 150, 44, 44, m7Ep.panel2, m7Ep.ink, 2),
  m7Et(385, 178, 'T', 13, m7Ep.ink, 'middle', '700'),
  m7Earrow(295, 172, 357, 172, m7Ep.orange, 2.2),
  m7Et(295, 160, 'in', 11.5, m7Ep.orange, 'start'),
  m7Earrow(385, 104, 385, 80, m7Ep.green, 2.2),
  m7Et(397, 88, 'out', 11.5, m7Ep.green, 'start'),
  m7Eline(373, 240, 397, 240, m7Ep.teal, 1.6),
  m7Eline(377, 244, 393, 244, m7Ep.teal, 1.6),
  m7Eline(381, 248, 389, 248, m7Ep.teal, 1.6),
  m7Et(385, 322, 'gain β, flips 180°', 11.5, m7Ep.tealInk),
  m7Et(385, 340, 'the power workhorse', 11.5, m7Ep.greenInk),
  // panel 3: common collector
  m7Et(630, 66, 'common collector', 12.5, m7Ep.greenInk, 'middle', '700'),
  m7Eline(608, 172, 558, 172, m7Ep.ink, 2.2),
  m7Et(538, 176, 'B', 11, m7Ep.ink, 'end'),
  m7Eline(630, 150, 630, 108, m7Ep.ink, 2.2),
  m7Et(642, 100, 'C', 11, m7Ep.ink),
  m7Eline(630, 194, 630, 236, m7Ep.ink, 2.2),
  m7Et(668, 252, 'E', 11, m7Ep.ink),
  m7Erect(608, 150, 44, 44, m7Ep.panel2, m7Ep.ink, 2),
  m7Et(630, 178, 'T', 13, m7Ep.ink, 'middle', '700'),
  m7Earrow(540, 172, 602, 172, m7Ep.orange, 2.2),
  m7Et(540, 160, 'in', 11.5, m7Ep.orange, 'start'),
  m7Earrow(630, 240, 630, 268, m7Ep.green, 2.2),
  m7Et(642, 262, 'out', 11.5, m7Ep.green, 'start'),
  m7Eline(618, 104, 642, 104, m7Ep.teal, 1.6),
  m7Eline(622, 108, 638, 108, m7Ep.teal, 1.6),
  m7Eline(626, 112, 634, 112, m7Ep.teal, 1.6),
  m7Et(630, 322, 'gain near 1, no flip', 11.5, m7Ep.tealInk),
  m7Et(630, 340, 'the buffer: 750 kΩ in, 50 Ω out', 11.5, m7Ep.greenInk),
])

// F2 — the α-vs-β curve with the α = 1 ceiling drawn
const m7Efig2 = m7Esvg(760, 360, 'The curve of alpha against beta climbing toward the alpha equals 1 ceiling, with register dots at beta 49, 100 and 200', [
  m7Earrow(80, 290, 710, 290, m7Ep.ink, 2.2),
  m7Earrow(80, 290, 80, 40, m7Ep.ink, 2.2),
  m7Et(400, 325, 'beta (I_C over I_B)', 13, m7Ep.ink),
  m7Et(94, 50, 'alpha', 13, m7Ep.ink, 'start'),
  m7Eline(80, 48, 700, 48, m7Ep.red, 1.8, '7 5'),
  m7Et(500, 40, 'the alpha = 1 ceiling: never reached', 12, m7Ep.red),
  m7Eline(80, 144.8, 88, 144.8, m7Ep.ink, 1.4),
  m7Et(72, 149, '0.98', 11, m7Ep.ink, 'end'),
  m7Et(72, 52, '1.00', 11, m7Ep.ink, 'end'),
  m7Et(72, 294, '0.95', 11, m7Ep.ink, 'end'),
  m7Eline(223.6, 290, 223.6, 296, m7Ep.ink, 1.4),
  m7Et(223.6, 310, '49', 11, m7Ep.ink),
  m7Eline(362.7, 290, 362.7, 296, m7Ep.ink, 1.4),
  m7Et(362.7, 310, '100', 11, m7Ep.ink),
  m7Eline(635.5, 290, 635.5, 296, m7Ep.ink, 1.4),
  m7Et(635.5, 310, '200', 11, m7Ep.ink),
  m7Epoly(Array.from({ length: 101 }, (_, i) => {
    const b = 20 + i * 2
    const a = b / (1 + b)
    return `${m7Er(90 + b * (600 / 220))},${m7Er(48 + (1 - a) * 4840)}`
  }), m7Ep.green, 2.6),
  m7Edot(223.6, 144.8, m7Ep.amber, 4.5),
  m7Et(240, 166, 'β = 49: α = 0.98', 12, m7Ep.amber),
  m7Edot(362.7, 95.9, m7Ep.amber, 4.5),
  m7Et(362.7, 120, 'β = 100: α = 0.990099', 12, m7Ep.tealInk),
  m7Edot(635.5, 72.1, m7Ep.amber, 4.5),
  m7Et(600, 100, 'β = 200: α = 0.995025', 12, m7Ep.tealInk),
  m7Et(400, 349, 'doubling β from 100 to 200 lifts α by only 0.004926', 12, m7Ep.ink),
])

// F3 — the phase-inversion panel: CE input up, output flipped
const m7Efig3 = m7Esvg(760, 340, 'Input and output waves of the common emitter seat: the input wiggle at the base rides up while the output at the collector dips down, the 180 degree flip', [
  m7Eline(80, 110, 690, 110, m7Ep.sep, 1.6, '5 4'),
  m7Esine(80, 690, 110, 22, 180, m7Ep.mid, 2.4),
  m7Eline(80, 250, 690, 250, m7Ep.sep, 1.6, '5 4'),
  m7Esine(80, 690, 250, -30, 180, m7Ep.orange, 2.4),
  m7Et(300, 58, 'input: base current wiggles up', 12.5, m7Ep.greenInk),
  m7Et(600, 95, 'the 180° flip: the CE seat alone', 12.5, m7Ep.orange),
  m7Eline(125, 92, 125, 276, m7Ep.amber, 1.6, '4 3'),
  m7Edot(125, 88, m7Ep.amber, 4),
  m7Edot(125, 280, m7Ep.amber, 4),
  m7Et(140, 190, 'the same moment: up in, down out', 12, m7Ep.amber, 'start'),
  m7Et(300, 308, 'output: collector voltage dips', 12.5, m7Ep.orange),
  m7Et(385, 332, 'CB and CC hold the phase: their outputs track their inputs', 12, m7Ep.ink),
])

// F4 — the impedance ladder: four doors on one log ruler
const m7Efig4 = m7Esvg(760, 340, 'Four impedance bars on one log ruler: the CC input at 750 kilohm, the CE output at 50 kilohm, the CE input at 1 kilohm and the CC output at 50 ohm', [
  m7Erect(95, 70, 500, 30, m7Ep.panel, m7Ep.amber, 2),
  m7Et(345, 90, 'CC input: about 750 kΩ', 12, m7Ep.ink),
  m7Erect(95, 125, 405.9, 30, m7Ep.panel2, m7Ep.orange, 2),
  m7Et(297.9, 145, 'CE output: about 50 kΩ', 12, m7Ep.ink),
  m7Erect(95, 180, 270, 30, m7Ep.panel, m7Ep.amber, 2),
  m7Et(230, 200, 'CE input: about 1 kΩ', 12, m7Ep.ink),
  m7Erect(95, 235, 165.9, 30, m7Ep.panel2, m7Ep.orange, 2),
  m7Et(177.9, 255, 'CC output: about 50 Ω', 12, m7Ep.ink),
  m7Earrow(640, 105, 640, 245, m7Ep.red, 2),
  m7Earrow(640, 245, 640, 105, m7Ep.red, 2),
  m7Et(654, 175, '15000 to 1', 12.5, m7Ep.red, 'start'),
  m7Earrow(560, 140, 560, 200, m7Ep.red, 2),
  m7Earrow(560, 200, 560, 140, m7Ep.red, 2),
  m7Et(574, 174, '50 to 1', 12.5, m7Ep.red, 'start'),
  m7Et(385, 320, 'one log ruler for all four doors', 12, m7Ep.tealInk),
])

/* ------------------------------------------------------------------ */
/* solution figure builders (exactly 3, on 3 distinct questions)       */
/* ------------------------------------------------------------------ */

const m7EfigS1 = m7Esvg(440, 220, 'Mini curve of alpha against beta with the beta 100 dot sitting at alpha 0.990099, under the dashed alpha 1 ceiling it can never cross', [
  m7Earrow(50, 180, 420, 180, m7Ep.ink, 2),
  m7Earrow(50, 180, 50, 30, m7Ep.ink, 2),
  m7Eline(50, 38, 410, 38, m7Ep.red, 1.6, '6 4'),
  m7Et(300, 32, 'the α = 1 ceiling', 11.5, m7Ep.red),
  m7Et(44, 42, '1.00', 11, m7Ep.ink, 'end'),
  m7Et(44, 98, '0.98', 11, m7Ep.ink, 'end'),
  m7Epoly(Array.from({ length: 51 }, (_, i) => {
    const b = 20 + i * 4
    const a = b / (1 + b)
    return `${m7Er(60 + b * 1.55)},${m7Er(38 + (1 - a) * 2800)}`
  }), m7Ep.green, 2.4),
  m7Edot(215, 65.7, m7Ep.amber, 4.5),
  m7Et(215, 92, 'β = 100: α = 0.990099', 11.5, m7Ep.amber),
  m7Et(136, 196, '49', 11, m7Ep.ink),
  m7Et(215, 196, '100', 11, m7Ep.ink),
  m7Et(370, 196, '200', 11, m7Ep.ink),
  m7Et(240, 214, 'beta', 12, m7Ep.ink),
  m7Et(66, 28, 'alpha', 12, m7Ep.ink, 'start'),
])

const m7EfigS2 = m7Esvg(440, 200, 'Two bars comparing the buffer input of 750 kilohm with its output of 50 ohm, a 15000 to 1 ladder', [
  m7Erect(40, 45, 300, 34, m7Ep.panel, m7Ep.amber, 2),
  m7Et(190, 66, 'the buffer door in: about 750 kΩ', 12, m7Ep.ink),
  m7Erect(40, 110, 36, 34, m7Ep.panel2, m7Ep.orange, 2),
  m7Et(90, 131, 'the buffer door out: about 50 Ω', 12, m7Ep.ink, 'start'),
  m7Et(190, 175, '15000 to 1: the ladder that makes a buffer', 12.5, m7Ep.red),
])

const m7EfigS3 = m7Esvg(440, 200, 'One wiggle through the common emitter seat: base current up, collector voltage down below the dashed collector rail', [
  m7Eline(40, 45, 400, 45, m7Ep.teal, 1.8, '8 5'),
  m7Et(220, 38, 'the collector rail', 11.5, m7Ep.greenInk),
  m7Earrow(140, 160, 140, 100, m7Ep.mid, 2.6),
  m7Et(140, 178, 'base current up', 11.5, m7Ep.greenInk),
  m7Earrow(300, 100, 300, 160, m7Ep.orange, 2.6),
  m7Et(300, 178, 'collector voltage down', 11.5, m7Ep.orange),
  m7Eline(140, 96, 300, 96, m7Ep.amber, 1.5, '4 3'),
  m7Et(220, 88, 'the same wiggle, flipped', 12, m7Ep.amber),
  m7Et(220, 196, 'up in becomes down out: the 180° flip', 12, m7Ep.ink),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod7E: Lesson = {
  id: 'mod-three-configurations-of-a-transistor',
  number: '7.5',
  title: 'Three Configurations of a Transistor',
  concepts: [
    'the three seats: common base, common emitter, common collector',
    'the common terminal and what common means',
    'the exact current-gain ledger β = α/(1−α) and α = β/(1+β)',
    'α < 1 always: no current amplification in the common-base seat',
    'the 180° phase inversion of the common-emitter seat',
    'impedance registers: about 1 kΩ to 50 kΩ for CE, 750 kΩ to 50 Ω for CC',
    'the emitter follower buffer and impedance matching',
  ],
  objectives: [
    'name the common terminal of each configuration and say what common does to the signal bookkeeping',
    'convert either way along the exact ledger β = α/(1−α) and α = β/(1+β), including β = 100 giving α = 0.990099 and α = 0.98 giving β = 49',
    'state the phase behavior of all three seats: the 180° inversion in CE, none in CB or CC',
    'recall the impedance registers: CE about 1 kΩ in and 50 kΩ out, CC about 750 kΩ in and 50 Ω out',
    'choose the right seat for a job: CE for power gain, CC for buffering, CB for voltage gain',
    'derive β = α/(1−α) from I_E = I_B + I_C and explain why α can never reach 1',
  ],
  prerequisites: ['mod-rectifiers-and-transistors', 'mod-doping-and-carriers'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'],
  blocks: [
    { kind: 'heading', text: 'Three Seats at One Table' },
    { kind: 'para', text: 'Meet the cast first. A bipolar transistor has exactly three legs: the base, the collector and the emitter. Nothing more. Yet every amplifier, radio and signal chain ever built asks this three-legged part to be two things at once — a door for the signal to come in, and a door for the amplified copy to go out. Three legs, two doors. One leg must do double duty. That small piece of bookkeeping is the whole lesson: whichever leg does the double duty earns the word common, and its name labels the entire configuration.' },
    { kind: 'para', text: 'Try the home picture. A seesaw does different work depending on where you sit: push at one end and you lift the other end; sit in the middle and you become the pivot that everything else moves around. The transistor is the seesaw. Wire the signal in at the emitter and out at the collector, with the base as the pivot, and you built the common-base seat. Wire it in at the base and out at the collector, pivot at the emitter: common emitter. In at the base, out at the emitter, pivot at the collector: common collector. Same seesaw, three seats, three different behaviors.' },
    { kind: 'para', text: 'Here is the surprise worth holding onto: the transistor never changes. Same chip, same three legs, same physics inside. Only the wiring seat changes — which leg you pin to the shared rail, which leg you talk into, which leg you listen to. The seat decides the gains, the phase behavior and the resistances the outside world feels. That is why engineers speak of configurations rather than different parts: one part, three personalities, and every exam in this chapter asks for all three.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by a common-X configuration', text: 'A transistor configuration is said to be common-X if terminal X is connected both to the input loop and to the output loop — X is the terminal held at the shared reference, doing double duty for signal entry and signal exit. In five-year-old words: common means the leg both friends use at the same time — one friend talks in, one friend listens out, and the leg in the middle belongs to both of them. Base for common base, emitter for common emitter, collector for common collector.' },
    { kind: 'para', text: 'Now name the legs properly, because the names carry the physics. The base is the thin control slice: a small current here commands a much bigger one elsewhere. The collector gathers: it collects the big current the base just commanded. The emitter sends out: the whole stream enters or leaves the device through it. Input and output must each claim a leg for themselves, and the third leg sits at the shared rail, serving both loops at once.' },
    { kind: 'figure', caption: 'The three seats of one transistor. In every panel the little box is the same device with the same three stubs: B for base, C for collector, E for emitter. The orange arrow is the signal door in, the green arrow is the amplified door out, and the small teal rake marks the common leg pinned to the shared rail. Follow the arrows: the seat alone decides which leg listens and which leg speaks.', svg: m7Efig1 },
    { kind: 'para', text: 'Read the figure panel by panel, because it is the whole lesson in one breath. Common base listens at the emitter and speaks at the collector. Common emitter listens at the base and speaks at the collector. Common collector listens at the base and speaks at the emitter. Nothing inside the box moved — only the wiring around it. Keep this picture; every register below hangs off one of its arrows.' },
    { kind: 'callout', tone: 'historical', title: 'A young part with an old menu', text: 'The transistor itself arrived in 1947, when Bardeen, Brattain and Shockley coaxed a crude point-contact part into amplifying at Bell Labs; the three shared the 1956 Nobel Prize in Physics for the discovery. Every amplifier since has offered the same three-seat menu, because the menu is arithmetic, not style: three legs, two doors, one shared leg. The seats were named long before the chip was born — vacuum tubes had their own common-cathode, common-grid and common-plate seats doing identical jobs.' },
    { kind: 'para', text: 'One more thing before the ledger. The seat idea transfers far beyond this chapter: any three-terminal device — transistor, field-effect part, even an old vacuum tube — offers the same common-X menu with the same trade-offs. Learn the menu once, here, with real numbers, and every later electronics course becomes a refresher instead of a new subject. That is the payoff for reading one lesson carefully.' },

    { kind: 'heading', text: 'The α↔β Ledger: One Stream, Two Ratios' },
    { kind: 'para', text: 'Fix the current bookkeeping before anything else, because both gains live inside it. The emitter carries the whole stream I_E. Inside the device, the base keeps a small slice I_B for its control work; the rest flows on, and the collector gathers it as I_C. Nothing is created or destroyed in there, so the three currents must balance: I_E = I_B + I_C. Say it in words once: what leaves the emitter equals what the base keeps plus what the collector gathers.' },
    { kind: 'para', text: 'Two ratios name the two seats\' gains. The first is alpha, written α: the collector\'s share of the emitter stream, α = I_C/I_E. That is the common-base seat\'s current gain, because in CB the stream enters at the emitter and leaves at the collector. The second is beta, written β: the collector\'s multiple of the base current, β = I_C/I_B. That is the common-emitter seat\'s gain, because in CE a small base current commands the big collector current. Two ratios, one stream — and that one-stream fact forces a ledger between them.' },
    { kind: 'equation', latex: 'I_E = I_B + I_C,\\qquad \\alpha = \\frac{I_C}{I_E},\\qquad \\beta = \\frac{I_C}{I_B}', note: 'The emitter carries the whole stream; the base keeps a small slice; the collector gathers the rest. α prices the collector\'s share of the stream; β prices its multiple of the base\'s slice.' },
    { kind: 'para', text: 'The two ratios are not independent — they are the same stream measured from two doors, so a strict ledger must connect them. The ledger exists, it is exact, and it is the exam\'s favorite conversion: β = α/(1−α) with its twin α = β/(1+β). One identity plus two definitions is all the input it needs. Watch the derivation run once, because you can reproduce it on any exam paper in under a minute.' },
    { kind: 'derivation', title: 'From the identity to the ledger', statement: 'One identity and two definitions are all we need: the emitter carries the whole stream, and the two seats name two different ratios of it. The chain below turns I_E = I_B + I_C into the exact conversion the exam asks for.', steps: [
      { label: 'Turn the definitions around', formula: 'I_E = \\frac{I_C}{\\alpha},\\qquad I_B = \\frac{I_C}{\\beta}', explanation: 'α = I_C/I_E and β = I_C/I_B, each solved for the current in the denominator. Nothing new yet — just the same two ratios read backwards.' },
      { label: 'Feed both into the identity', formula: '\\frac{I_C}{\\alpha} = \\frac{I_C}{\\beta} + I_C', explanation: 'The emitter current equals base plus collector, and each piece now wears its own gain. Every term carries one factor of I_C.' },
      { label: 'Divide by I_C and collect', formula: '\\frac{1}{\\alpha} = \\frac{1}{\\beta} + 1 = \\frac{1+\\beta}{\\beta}', explanation: 'One factor of I_C cancels — the ledger cannot depend on how large the currents are, only on the seat they flow through.' },
      { label: 'Solve for β', formula: '\\beta = \\frac{\\alpha}{1-\\alpha}', explanation: 'Inverting both sides gives the backward ledger. Solving the same equation for α instead gives the twin form α = β/(1+β) — the forward ledger.' },
    ], result: 'β = α/(1−α) and α = β/(1+β) — one exact ledger. Verified both ways: α = 0.99 gives β = 99, and β = 100 gives α = 0.990099.' },
    { kind: 'para', text: 'Now read the ledger\'s shape, because it hides the lesson\'s biggest honesty. As β grows, α creeps toward 1 but never arrives: the denominator 1+β is always bigger than the numerator β. At β = 49, α = 0.98 exactly. At β = 100, α = 0.990099. At β = 200, α = 0.995025. Doubling β from 100 to 200 bought only 0.004926 of extra α. The curve is steep where you do not need it and flat where you do — the next figure draws that ceiling plainly.' },
    { kind: 'figure', caption: 'The ceiling picture. The curve of α against β climbs steeply at first and then flattens, pressed under the dashed line α = 1 that it can approach but never touch. The register dots sit where the exam lives: β = 49 gives α = 0.98, β = 100 gives α = 0.990099, β = 200 gives α = 0.995025. Ten times more β buys the last few thousandths of α — the ceiling is arithmetic, not engineering.', svg: m7Efig2 },
    { kind: 'para', text: 'Run the ledger backwards and the same registers return: α = 0.99 means β = 0.99/0.01 = 99 exactly; α = 0.98 means β = 0.98/0.02 = 49; α = 0.975 means β = 0.975/0.025 = 39. In words: if the base keeps 1 percent of the stream, the collector\'s multiple of the base current is 99; if it keeps 2 percent, the multiple is 49; if it keeps 2.5 percent, the multiple is 39. Small slice, big leverage — that is the whole personality of β.' },
    { kind: 'example', title: 'The 100-fold ladder, worked', steps: [
      'Take β = 100 and run the forward ledger: α = β/(1+β) = 100/101.',
      'So, α = 0.990099 — the collector gathers 99.0099 percent of the emitter stream.',
      'Take the base share: 1 − α = 1/101 = 0.990099 percent, the slice the base keeps for itself.',
      'Now, run the same ledger at β = 200: α = 200/201 = 0.995025 — doubling β bought only 0.004926 more α.',
      'And at β = 49: α = 49/50 = 0.98 exactly, the tidy rung of the ladder.',
      'Hence the ledger is steep near the top: β must grow tenfold to add the last few thousandths of α.',
    ], answer: 'β = 100 gives α = 0.990099 (99.0099 percent collected, 0.990099 percent kept); β = 200 gives α = 0.995025; β = 49 gives α = 0.98 exactly.' },
    { kind: 'callout', tone: 'warn', title: 'α < 1 is arithmetic, not poor manufacturing', text: 'No transistor ever made, however expensive, however enormous its β, has delivered α = 1 or more. The identity α = β/(1+β) forbids it: even β = 10⁶ — a current multiplier of a million — leaves α = 0.999999, one millionth short of the ceiling. So the common-base seat has no current gain at all; its current gain is a share, and shares top out below 1. If an exam option claims α > 1 or α = 1, reject it on arithmetic alone.' },
    { kind: 'para', text: 'The ledger also tells you what a big β costs: nothing in current, everything in delicacy. A base current of one unit commands a stream a hundred times larger — but that same base must be fed its one unit steadily, without noise, or the whole amplified stream wobbles with it. Gain and fragility arrive together. The three seats do not create or destroy this trade; they just divide it differently, which is exactly where we go next.' },

    { kind: 'heading', text: 'The Common-Emitter Register: The Workhorse' },
    { kind: 'para', text: 'Seat the transistor as common emitter: signal in at the base, amplified copy out at the collector, emitter pinned to the shared rail. Both doors get a leg each, and the emitter does the double duty. This is the seat most amplifier stages live in, and its register explains why. The current gain is β — large, about 100 as our register value. The input resistance is moderate: about 1 kΩ, the resistance the source feels looking into the base door. The output resistance is high: about 50 kΩ at the collector door.' },
    { kind: 'para', text: 'Now the famous flip. Follow one upward wiggle of base current. The collector current rises β times harder. That bigger current pushes through the collector resistor, and the voltage drop across it grows. But the collector terminal sits on the far side of that resistor from the supply rail — so as the drop grows, the collector voltage falls. Up in became down out. The output is the input turned upside down: a 180° phase inversion, unique to this seat.' },
    { kind: 'figure', caption: 'The flip, wave by wave. The green wave is the base current wiggling up; the orange wave is the collector voltage dipping down at the same instant. The dashed amber tie marks one matching moment: input at its crest, output in its trough. Only the common-emitter seat draws this picture — common base and common collector hold their phase at 0°.', svg: m7Efig3 },
    { kind: 'para', text: 'Why the crown, then? Because power gain is voltage gain times current gain, and CE is the only seat holding a big share of both. β supplies the current muscle; the high 50 kΩ output door develops the big voltage swing. Multiply the two and no other seat comes close. Common base wins voltage but loses current; common collector wins current but wins no voltage. Common emitter wins enough of each to be the workhorse of nearly every amplifier stage you will ever draw.' },
    { kind: 'callout', tone: 'exam', title: 'The flip is the exam\'s trap', text: 'JEE Main and NEET ask the phase question straight: which configuration inverts the output? Only common emitter, by 180°. The trap options are CB and CC — both hold the phase at 0°. The second trap is the impedance register: CE is about 1 kΩ in and about 50 kΩ out, and papers love swapping those two numbers between the input and output doors. Memorize the register as one pair, never as two loose facts.' },

    { kind: 'heading', text: 'The Common-Base Register: Voltage Gain Without the Flip' },
    { kind: 'para', text: 'Seat it as common base: signal in at the emitter, out at the collector, base pinned to the shared rail. The current bookkeeping is unforgiving: what arrives at the collector is α of what entered, and α < 1 always. The seat literally hands back less current than it took in — 0.99 units out for every 1 unit in, at α = 0.99. On current alone, that looks like a bad deal, and the exam will absolutely offer it to you as one.' },
    { kind: 'para', text: 'But voltage is the other currency, and here the seat is rich. The input resistance is low — the emitter is a wide-open door — so a modest signal voltage drives a healthy input current. That current then flows into a high-resistance output door at the collector, where even a small current develops a big voltage swing. Small current in, big voltage out: the voltage gain lives exactly at that door-to-door conversion. And the phase? No flip at all — 0°, the output tracks the input faithfully.' },
    { kind: 'callout', tone: 'insight', title: 'Losing current, winning voltage', text: 'A seat can give back less of one currency and still be priceless in the other. CB gives back α < 1 of the current and pays itself back in voltage gain, low input resistance and speed. The general law: gain is never free — every configuration chooses which currency to keep. CB keeps voltage; CE keeps power; CC keeps the match. Read any datasheet with that sentence in hand and its tables organize themselves.' },
    { kind: 'para', text: 'Where does CB earn its keep in practice? Where the phase must not flip and the frequency runs high: fast stages, high-frequency amplifiers, and the cascode tricks waiting in later electronics. The exam keeps it simpler: CB is the seat with α < 1, no inversion, and the voltage gain. If an option claims that CB inverts the signal or amplifies current, the ledger has already said no — reject it without doing any new arithmetic.' },
    { kind: 'para', text: 'Notice one more quiet virtue. Because the emitter is both the input door and the stream\'s source, the CB seat treats the input current as the thing being handled — no β standing between the signal and the stream. That directness is why fast circuits like it: nothing inside the seat waits on a delicate base charge. Speed, voltage and honesty about current — that trio is the CB personality.' },

    { kind: 'heading', text: 'The Common-Collector Register: The Buffer' },
    { kind: 'para', text: 'Seat it as common collector — in at the base, out at the emitter, collector pinned to the rail. Another name tells the story: emitter follower. The output at the emitter follows the input at the base: voltage gain about 1, never more, and no phase flip. On voltage, the seat seems to do nothing. It is not nothing — it is patience: the seat refuses to amplify voltage because its real goods are current and matching.' },
    { kind: 'para', text: 'The current goods are real. The emitter carries I_E = I_B + I_C, so the current gain from base door to emitter door is (I_B + I_C)/I_B = 1 + β — at β = 100 the seat hands back 101 times the input current. And the doors are asymmetric in exactly the useful direction: input resistance about 750 kΩ, output resistance about 50 Ω. The input door is 15000 times stiffer than the output door — the ladder the next figure draws.' },
    { kind: 'figure', caption: 'The impedance ladder on one log ruler. Four doors, four bars: the CC input at about 750 kΩ, the CE output at about 50 kΩ, the CE input at about 1 kΩ, and the CC output at about 50 Ω. The red arrows read the ladders: CE steps 50 to 1 upward, CC steps 15000 to 1 from its input door down to its output door. That lopsidedness is the buffer\'s entire job description.', svg: m7Efig4 },
    { kind: 'para', text: 'What does a 15000 to 1 ladder buy? Matching. A high-resistance source — a microphone, a sensor, a guitar pickup — surrenders almost everything if you wire it straight into a low-resistance load. The buffer\'s high input door barely loads the source; its low output door drives the load without sagging. The waveform crosses the stage at its own size, but it crosses with its strength intact. That is the buffer\'s whole job, and it is a job worth paying a stage for.' },
    { kind: 'example', title: 'Matching 750 kΩ into 50 Ω, worked', steps: [
      'Take the sensor: 750 kΩ of internal resistance, waiting to feed a 50 Ω cable.',
      'Wire it straight in and the divider says the load keeps 50/(750000 + 50) = 6.66622e-5 of the push — about 0.0067 percent.',
      'Now, insert the CC buffer: its 750 kΩ input meets the 750 kΩ source and keeps exactly half, 0.5.',
      'At the output the 50 Ω register meets the 50 Ω cable and keeps the other half, another 0.5.',
      'So, the buffer delivers 0.5 × 0.5 = 0.25 of the push — about 3750 times more than the direct wire, with the waveform unchanged.',
      'Hence the CC seat earns its keep without any voltage gain at all: matching IS the amplification.',
    ], answer: 'Direct: 6.66622e-5 of the signal (about 0.0067 percent). Through the CC buffer: 0.25 — about 3750 times more, at voltage gain near 1.' },
    { kind: 'para', text: 'One sentence to keep: the CC seat amplifies nothing you can see on a voltage plot, and everything you can feel in a real chain. Whenever a question says buffer, follower, or impedance matching, the seat is common collector — and the registers 750 kΩ and 50 Ω are the numbers that prove it. If the same question adds a phase clause, the answer holds: CC does not invert, ever.' },

    { kind: 'heading', text: 'The Exam Register: One Table, Three Seats' },
    { kind: 'para', text: 'The exam asks this material as a table: three rows, the same columns, verbatim. Learn the rows as pairs of facts — phase with gain, doors with job — and the rest of any question is bookkeeping you already own. The table below is the register: every cell is a pinned fact from this lesson, and every trap option in the paper is a cell borrowed from the wrong row.' },
    { kind: 'para', text: 'Say the columns in one breath before you read the rows: phase, current gain, voltage gain, input door, output door, job. Then say the rows as stories: CB gives back less current and keeps the phase; CE flips and wins power; CC follows and matches. Six cells per row, one sentence each — that is the entire memorization load for this section of the exam.' },
    { kind: 'table', caption: 'The three-configuration register: the exam\'s favorite table. Every row is the same transistor wearing a different seat. The impedance cells carry the register values; CB\'s doors are quoted qualitatively, low into high.', head: ['Seat', 'Phase shift', 'Current gain', 'Voltage gain', 'Input R', 'Output R', 'Best job'], rows: [
      ['Common base (CB)', 'none (0°)', 'α < 1', 'high', 'low', 'high', 'voltage gain at speed'],
      ['Common emitter (CE)', '180° inversion', 'β (large, about 100)', 'high', 'about 1 kΩ', 'about 50 kΩ', 'the power workhorse'],
      ['Common collector (CC)', 'none (0°)', '1 + β (largest)', 'about 1', 'about 750 kΩ', 'about 50 Ω', 'the buffer'],
    ] },
    { kind: 'para', text: 'Read the table\'s diagonal story. Current gain: CC\'s 1 + β, then CE\'s β, then CB\'s α < 1. Voltage gain: CB and CE high, CC about 1. Phase: only CE flips. Doors: CC\'s ladder the most lopsided at 15000 to 1, CE\'s the mild 50 to 1, CB\'s reversed low-into-high. Every exam question in this section is one cell of that story, and every wrong option is another cell wearing a disguise.' },
    { kind: 'list', marker: 'roman', items: [
      'Need the biggest power gain? Pick CE — it alone pairs a large current gain (β) with a large voltage gain.',
      'Need to couple a big resistance into a small one without losing the signal? Pick CC — 750 kΩ in, 50 Ω out, gain near 1.',
      'Need voltage gain with no phase flip at speed? Pick CB — α < 1 is the price, voltage gain is the prize.',
      'Asked which seat inverts? Only CE, by 180°; CB and CC hold 0°.',
      'Asked to convert α and β? Use the ledger β = α/(1−α) and α = β/(1+β) — never guess.',
      'Asked for a register pair? Quote doors together: 1 kΩ with 50 kΩ for CE, 750 kΩ with 50 Ω for CC.',
    ] },
    { kind: 'terms', items: [
      { term: 'common terminal', def: 'the transistor leg shared by the input loop and the output loop; its name names the configuration — base in CB, emitter in CE, collector in CC' },
      { term: 'current gain α', def: 'I_C/I_E, the collector\'s share of the emitter stream; always below 1, the CB seat\'s gain' },
      { term: 'current gain β', def: 'I_C/I_B, the collector\'s multiple of the base current; the CE seat\'s gain, about 100 in our register' },
      { term: 'phase inversion', def: 'the 180° flip between input and output waveforms, unique to the common-emitter seat' },
      { term: 'emitter follower', def: 'the CC seat\'s other name: output follows input, voltage gain about 1, current gain 1 + β' },
      { term: 'input resistance', def: 'the resistance the source feels looking into the input door; register about 1 kΩ for CE, about 750 kΩ for CC' },
      { term: 'output resistance', def: 'the resistance the load feels looking back into the output door; register about 50 kΩ for CE, about 50 Ω for CC' },
      { term: 'impedance matching', def: 'pairing a high-resistance source with a high input door and a low-resistance load with a low output door — the buffer\'s job' },
    ] },
    { kind: 'formula', name: 'The current-gain ledger', latex: '\\beta = \\frac{\\alpha}{1-\\alpha},\\qquad \\alpha = \\frac{\\beta}{1+\\beta}', note: 'Exact both ways. β = 100 gives α = 0.990099; α = 0.98 gives β = 49; α = 0.975 gives β = 39; even β = 10⁶ gives only α = 0.999999.' },
    { kind: 'formula', name: 'The three current definitions', latex: 'I_E = I_B + I_C,\\quad \\alpha = \\frac{I_C}{I_E},\\quad \\beta = \\frac{I_C}{I_B}', note: 'The emitter carries the whole stream, the base keeps a small slice, the collector gathers the rest. One identity, two ratios, one ledger.' },
    { kind: 'formula', name: 'The CE impedance register', latex: 'r_{\\text{in}} \\approx 1\\ \\text{k}\\Omega,\\qquad r_{\\text{out}} \\approx 50\\ \\text{k}\\Omega', note: 'Moderate in, high out — plus the 180° flip and the highest power gain of the three seats. The workhorse\'s doors.' },
    { kind: 'formula', name: 'The CC buffer register', latex: 'r_{\\text{in}} \\approx 750\\ \\text{k}\\Omega,\\qquad r_{\\text{out}} \\approx 50\\ \\Omega,\\qquad A_V \\approx 1', note: 'High in, low out, gain near 1: a 15000 to 1 ladder built for matching. Current gain 1 + β, no phase flip.' },
    { kind: 'equation', latex: '\\alpha = \\frac{\\beta}{1+\\beta} < 1 \\quad \\text{for every positive } \\beta', note: 'Why α can never reach 1: the denominator 1+β always beats the numerator β. Even β = 10⁶ leaves the gap 1/(1+β) = 10⁻⁶, so α = 0.999999 — and the CB seat keeps no current gain.' },
    { kind: 'para', text: 'Where next? Lesson 7.6 dives into the gain ledgers you used here: it works I_E = 5.0 mA with I_B = 0.05 mA through the identity to get I_C = 4.95 mA, α = 0.99 and β = 99, then draws the load line and sits a Q-point on it. Lesson 7.4 already showed the transistor as a switch in its cutoff and saturation moods; the seats above are the amplifier moods of the same three legs. One device, three seats, two moods — that is the whole grammar of this chapter.' },
    { kind: 'callout', tone: 'exam', title: 'What the paper asks, verbatim', text: 'The three-configuration table is asked row for row: phase, gains, doors, job. The conversions are asked numerically: α at β = 100 (0.990099), β at α = 0.98 (49), β at α = 0.975 (39). And the honesty is asked as a trap: no configuration gives α ≥ 1, and the buffer is CC, not CE. Answer from the table and the ledger, and the section costs you no time at all.' },

    { kind: 'quiz', title: 'Check your grip on the three seats', items: [
      {
        q: 'The same transistor is wired three ways: common base, common emitter, common collector. Which seat delivers the highest power gain?',
        options: [
          'Common emitter — it alone pairs a large current gain β with a large voltage gain',
          'Common base, because its voltage gain is the largest of the three',
          'Common collector, because its current gain 1 + β is the largest',
          'All three tie, since the device inside is identical',
          'None of them: a transistor can amplify voltage or current, never power',
        ],
        answer: 0,
        explain: 'Power gain is voltage gain times current gain, and only the CE seat owns a big share of both: β times a large collector voltage swing. CB trades away current (α < 1) and CC trades away voltage (gain near 1), so each caps its own power product. Identical hardware books its gain differently in different seats, and every one of the three seats does amplify power.',
      },
      {
        q: 'A transistor has β = 200. What is α?',
        options: [
          '0.98',
          '0.99',
          '0.995025',
          '0.999999',
          'exactly 1',
        ],
        answer: 2,
        explain: 'The forward ledger runs α = β/(1+β), so α = 200/201 = 0.995025. The 0.98 row belongs to β = 49 and the 0.99 row to β = 99, while 0.999999 needs β near a million. Exactly 1 is unreachable for any positive β: the denominator 1+β always beats the numerator β, so α stays below the ceiling forever.',
      },
      {
        q: 'A 750 kΩ sensor must feed a 50 Ω cable with almost no signal loss and no phase flip. Which seat do you pick?',
        options: [
          'Common base, since its voltage gain is high',
          'Common emitter, since its power gain is the highest',
          'Any seat, since the gain registers have nothing to do with matching',
          'Common collector, since its input sits at about 750 kΩ and its output at about 50 Ω',
          'Common emitter, since its 1 kΩ input suits small signals best',
        ],
        answer: 3,
        explain: 'Matching is the CC buffer\'s whole job: the 750 kΩ input barely loads the sensor, the 50 Ω output drives the cable, and the gain near 1 with no phase flip delivers the waveform intact. CB\'s low input door would swallow the sensor\'s signal, and CE\'s 1 kΩ door is worse still — a 750 kΩ source into 1 kΩ keeps only about 0.13 percent of the push. The registers decide, not the raw gain.',
      },
      {
        q: 'In a CB stage the collector carries 97.5 percent of the emitter current (α = 0.975). What is β?',
        options: [
          '49',
          '99',
          '100',
          '0.98',
          '39',
        ],
        answer: 4,
        explain: 'The backward ledger gives β = α/(1−α) = 0.975/0.025 = 39. The 49 row belongs to α = 0.98, the 99 row to α = 0.99, and 0.98 is an α value, not a β at all. The base keeps only 2.5 percent of the stream, yet that small slice sets a 39-fold multiplier — small share, big leverage, exactly the ledger\'s lesson.',
      },
      {
        q: 'Which pair of identities holds exactly for every transistor, whatever its β?',
        options: [
          'β = α/(1−α) and α = β/(1+β)',
          'α = β/(1−β) and β = α/(1+α)',
          'β = α(1+α) and α = β(1+β)',
          'β = 1/(1−α) and α = 1/(1+β)',
          'α = β − 1 and β = α + 1',
        ],
        answer: 0,
        explain: 'The exact ledger from I_E = I_B + I_C is β = α/(1−α), and solving it back gives α = β/(1+β). Check the near-miss against α = 0.99: 1/(1−0.99) = 100, one too many, because the true form keeps the factor α in the numerator and returns 99. The other pairs fail the same test: try β = 100 in each, and only the true pair returns α = 0.990099 and β = 99.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises on the three configurations', sets: [
      { level: 'L1', questions: [
        {
          q: 'In your own words: what does the word common mean in common base, common emitter and common collector, and which leg plays that role in each seat?',
          solution: [
            'Sol. One transistor has just three legs, but an amplifier needs two doors: a door in for the signal and a door out for the amplified copy.',
            'So, one leg must be shared by both doors at once, and that shared leg is the common terminal.',
            'Take the names in order: common base pins the base to the shared rail, with the signal entering at the emitter and leaving at the collector.',
            'Now, common emitter pins the emitter to the shared rail, signal in at the base and out at the collector.',
            'And common collector pins the collector to the shared rail, signal in at the base and out at the emitter.',
            'Hence common names the leg both loops use at once: base for CB, emitter for CE, collector for CC.',
          ],
          answer: 'The common terminal is the leg shared by the input and output loops: base in CB, emitter in CE, collector in CC.',
        },
        {
          q: 'No transistor in the common-base seat ever shows current gain of 1 or more. Prove it from the definitions α = I_C/I_E and I_E = I_B + I_C.',
          solution: [
            'Sol. The emitter carries the whole stream: whatever the base keeps, the rest reaches the collector.',
            'Take the identity I_E = I_B + I_C with I_B > 0, so I_C is strictly less than I_E.',
            'So, α = I_C/I_E is a fraction whose top is smaller than its bottom: α < 1, always.',
            'Check the extreme: even at β = 10⁶ the ledger gives α = β/(1+β) = 0.999999 — closer to 1, never equal to it.',
            'Hence the CB seat can never amplify current, only rearrange it: voltage is its prize, and matching is CC\'s.',
          ],
          answer: 'α = I_C/I_E < 1 for every positive β — the base keeps a slice of I_E, so even β = 10⁶ leaves α = 0.999999.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A CE stage has β = 100. Compute α, the percent of the emitter current the collector gathers, and the percent the base keeps.',
          solution: [
            'Sol. The forward ledger runs α = β/(1+β) = 100/101.',
            'So, α = 0.990099 — the register value for β = 100.',
            'Take the shares: the collector gathers 99.0099 percent of the emitter stream; the base keeps the remaining 0.990099 percent, exactly 1/101 of it.',
            'Check the books: 99.0099 + 0.990099 = 100 percent, so the stream is fully accounted for.',
            'Hence β = 100 means the base steers one ninety-ninth of the stream while the collector gathers the rest.',
          ],
          answer: 'α = 0.990099; the collector gathers 99.0099 percent of I_E and the base keeps 0.990099 percent.',
          figures: [{ caption: 'The ledger picture for β = 100: the curve of α against β touches 0.990099, still under the dashed α = 1 ceiling it can never cross.', svg: m7EfigS1 }],
        },
        {
          q: 'A transistor shows α = 0.98. Find β, and say which rung of the base-fraction ladder this sits on.',
          solution: [
            'Sol. Run the backward ledger: β = α/(1−α) = 0.98/0.02.',
            'So, β = 49 exactly — the register value pinned for α = 0.98.',
            'Take the base share: 1 − 0.98 = 0.02, so the base keeps 2 percent of the emitter stream.',
            'Check the ladder: a 2 percent base share maps to β = 0.98/0.02 = 49, matching the rung from lesson 7.6.',
            'Hence α = 0.98 and β = 49 are the same transistor read from two doors.',
          ],
          answer: 'β = 49 exactly; the base keeps 2 percent of I_E, the second rung of the base-fraction ladder.',
        },
        {
          q: 'α = 0.975. Find β and the percent of I_E the base keeps.',
          solution: [
            'Sol. The backward ledger: β = α/(1−α) = 0.975/0.025.',
            'So, β = 39 exactly — the register value for α = 0.975.',
            'Take the base share: 1 − 0.975 = 0.025, a 2.5 percent slice of the emitter stream.',
            'Check forward: α = β/(1+β) = 39/40 = 0.975, closing the loop both ways.',
            'Hence the smaller the base slice, the bigger the multiplier: 2.5 percent steers a 39-fold gain.',
          ],
          answer: 'β = 39 exactly; the base keeps 2.5 percent of I_E.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (JEE Main pattern): In a common-emitter stage the base current wiggles upward. State what happens at the collector terminal and give the register phase shift between input and output.',
          solution: [
            'Sol. Follow the chain: base current up drives collector current up β times harder.',
            'Take the collector loop: the bigger current drops more voltage across the collector resistor.',
            'So, the collector terminal itself falls — the output swings down while the input swings up.',
            'Check the register: that is the 180° phase inversion, unique to the CE seat; CB and CC stay at 0°.',
            'Hence the CE output is the mirror image of its input: up becomes down, half a cycle behind.',
          ],
          answer: 'The collector voltage swings down as the base current swings up — the 180° phase inversion of the CE seat.',
        },
        {
          q: 'Name the common-collector seat\'s full register: voltage gain, phase behavior, input resistance and output resistance. What other name does the seat go by?',
          solution: [
            'Sol. The CC seat takes the signal in at the base and hands it out at the emitter.',
            'Take the voltage bookkeeping: the output follows the input, so the voltage gain sits at about 1, with no phase flip.',
            'Take the impedance registers: input about 750 kΩ (high), output about 50 Ω (low).',
            'Check the name: a stage whose output follows the input is called an emitter follower, and its current gain is 1 + β.',
            'Hence the register reads: gain near 1, no inversion, 750 kΩ in, 50 Ω out — the buffer.',
          ],
          answer: 'CC: voltage gain about 1, no phase inversion, input about 750 kΩ, output about 50 Ω — the emitter follower, or buffer.',
        },
        {
          q: 'The CB seat\'s current gain is α < 1. Why do designers still use it, and where does the seat\'s gain actually live?',
          solution: [
            'Sol. Current is not the only currency in an amplifier; voltage is the other.',
            'Take the registers: the CB input resistance is low (the emitter is a wide-open door) and the output resistance is high.',
            'So, the seat turns a modest input current into a big output voltage swing — the voltage gain lives at that door-to-door conversion.',
            'Check the phase: no inversion, 0°, and the seat is comfortable at high frequencies.',
            'Hence CB pays current (α < 1) to buy voltage: it is the voltage-gain seat, not the current-gain seat.',
          ],
          answer: 'CB trades current gain (α < 1) for voltage gain: low input resistance, high output resistance, no phase flip.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'State the CE impedance register and compute how many times the output resistance exceeds the input resistance.',
          solution: [
            'Sol. The CE registers: input about 1 kΩ, output about 50 kΩ.',
            'Take the ratio: 50 kΩ ÷ 1 kΩ = 50.',
            'So, the output door resists 50 times more than the input door.',
            'Check the meaning: a moderate input admits the signal easily; a high output hands the amplified swing on like a stiff source.',
            'Hence the CE ladder runs 1 kΩ to 50 kΩ, a 50-fold step upward.',
          ],
          answer: 'CE: about 1 kΩ in, about 50 kΩ out — the output exceeds the input 50-fold.',
        },
        {
          q: 'exam-style (NEET pattern): Give the CC impedance registers and compute the ladder ratio — how many times bigger is the input resistance than the output resistance? What job does that asymmetry do?',
          solution: [
            'Sol. The CC registers: input about 750 kΩ, output about 50 Ω.',
            'Take the ratio: 750000 ÷ 50 = 15000.',
            'So, the input door resists 15000 times more than the output door.',
            'Check the job: a huge input barely loads the source; a tiny output drives a heavy load without sagging.',
            'Hence the 15000 to 1 ladder is the buffer\'s whole reason to exist: high in, low out, waveform unchanged.',
          ],
          answer: 'CC: about 750 kΩ in and about 50 Ω out — a 15000 to 1 ladder that bridges a big resistance into a small one.',
          figures: [{ caption: 'The CC ladder on one log ruler: the 750 kΩ input door against the 50 Ω output door — 15000 to 1.', svg: m7EfigS2 }],
        },
        {
          q: 'exam-style (board pattern): A chain must (i) couple a high-resistance source into the circuit with almost no loss and (ii) later deliver real power to a low-resistance speaker. Which seats do you assign to the two jobs, with reasons?',
          solution: [
            'Sol. Split the two jobs: one is about matching doors, the other about raw gain.',
            'Take job (i): the source is high resistance, so the seat it meets must be higher still — the CC seat\'s 750 kΩ input barely loads it, and its 50 Ω output carries the signal on.',
            'Take job (ii): the speaker needs power, and only the CE seat pairs a large current gain (β) with a large voltage gain for the highest power gain of the three.',
            'So, the plan reads: CC buffer at the front, CE workhorse in the middle.',
            'Check the trap: putting CE first would load the source through its 1 kΩ door and lose most of the signal.',
            'Hence buffer first with CC, amplify with CE — the seats divide the labor.',
          ],
          answer: 'CC (the buffer: 750 kΩ in, 50 Ω out) for the matching job; CE (the highest power gain) for driving the speaker.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main pattern): A superbeta transistor claims β = 10⁶. Compute α to six decimal places. Does any β, however large, ever deliver α ≥ 1? What does that settle about current gain in the CB seat?',
          solution: [
            'Sol. Apply the forward ledger: α = β/(1+β) = 10⁶/(10⁶ + 1).',
            'So, α = 0.999999 to six decimals — closer to 1 than any register above, yet still below it.',
            'Take the ceiling: 1+β is always bigger than β, so the fraction stays under 1 for every positive β, without exception.',
            'Check the gap: 1 − α = 1/(1+β) = 10⁻⁶ here — a millionth of headroom that no β can close.',
            'Hence no β ever delivers α ≥ 1: the CB seat has no current gain, by arithmetic rather than by engineering.',
          ],
          answer: 'α = 0.999999 at β = 10⁶; α < 1 for every β (the gap is 1/(1+β)), so the CB seat never amplifies current.',
        },
        {
          q: 'exam-style (NEET pattern): Rank the three configurations by power gain and name the register that settles each row.',
          solution: [
            'Sol. Power gain is voltage gain times current gain, so read both columns for each seat.',
            'Take CE: current gain β (about 100 typical) and a large voltage gain — the only seat with both, so the highest power gain.',
            'Take CB: voltage gain large but current gain α < 1 — the product is capped, and the seat wins its keep in voltage at speed.',
            'Take CC: current gain 1 + β (the largest) but voltage gain about 1 — the product again caps below CE.',
            'So, the ranking reads: CE first, CB and CC behind it, each for its own trade.',
            'Hence CE is the workhorse, CB the voltage seat, CC the buffer — one table, three trades.',
          ],
          answer: 'CE has the highest power gain (large β and large voltage gain); CB trades current (α < 1), CC trades voltage (gain about 1).',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research: derive β = α/(1−α) from the identity I_E = I_B + I_C together with the definitions α = I_C/I_E and β = I_C/I_B, then verify it at α = 0.99.',
          solution: [
            'Sol. Write the identity once: I_E = I_B + I_C — the emitter carries what the base keeps and the collector gathers.',
            'Take the definitions turned around: I_E = I_C/α and I_B = I_C/β.',
            'So, the identity becomes I_C/α = I_C/β + I_C; divide through by I_C: 1/α = 1/β + 1.',
            'Now, solve for β: 1/β = 1/α − 1 = (1−α)/α, so β = α/(1−α).',
            'Check the twin: solving the same equation for α gives α = β/(1+β), the forward ledger.',
            'Hence at α = 0.99: β = 0.99/0.01 = 99 exactly, the register.',
          ],
          answer: 'β = α/(1−α) (twin α = β/(1+β)); at α = 0.99 it gives β = 99 exactly.',
        },
        {
          q: 'Research: why does the CE seat invert? Follow one upward wiggle of base current through the collector loop, and use the register V_CC = 10 V with R_C = 1 kΩ to size the swing when I_C rises by 1 mA.',
          solution: [
            'Sol. The collector loop is a seesaw: the rail V_CC = 10 V pushes current down through R_C = 1 kΩ to the collector.',
            'Take the wiggle: base current rises, so collector current rises β fold — at β = 100 a 10 µA base wiggle lifts I_C by 1 mA.',
            'So, the drop across R_C grows: an extra 1 mA through 1 kΩ is an extra 1 V of drop.',
            'But the collector voltage is what remains after the drop: V_C = 10 V − I_C × 1 kΩ, so each extra milliampere pushes the collector 1 V lower.',
            'Check the direction: input up, drop up, output down — the 180° inversion is bookkeeping, not magic.',
            'Hence the CE seat inverts because the output is read at the bottom of a resistor whose drop grows whenever the input grows.',
          ],
          answer: 'Base current up, collector current up, the drop across R_C up, collector voltage down (1 mA × 1 kΩ = 1 V per step) — the 180° flip.',
          figures: [{ caption: 'One wiggle through the CE seat: base current up, collector voltage down below the dashed rail — the 180° flip as bookkeeping.', svg: m7EfigS3 }],
        },
      ] },
    ] },
  ],
}
export { lessonMod7E }

/* ==================================================================
/**
 * SEAT F — lesson 7.6 "Current Gains in a Transistor" (id
 * mod-current-gains-in-a-transistor, export lessonMod7F). EXAM-GAP LANE RUN 67
 * whole-chapter swarm, modern-physics ch.7 'Semiconductor Devices', part file
 * for the orchestrator to assemble into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/GROUND.md
 * (the census of pin_check_mod7.py, 139/139 GREEN pre-prose, section S6) and
 * recomputed by docs/research/mod-ch07-wip/v-mod7F.ts (77/77 GREEN) — the
 * engine wins over prose. The SEAT F register: the current ledger
 * I_E = I_B + I_C with the worked values I_E = 5.0 mA, I_B = 0.05 mA →
 * I_C = 4.95 mA, α = I_C/I_E = 0.99, β = I_C/I_B = 99, and the identity
 * β = α/(1−α) (α = β/(β+1)); the base-fraction ladder I_B = 2% of I_E → β = 49,
 * 1% → 99, 0.5% → 199 (β + 1 = I_E/I_B: 50, 100, 200 — halving the branch
 * doubles β + 1 exactly); the load line for V_CC = 10 V, R_C = 1 kΩ:
 * I_C(sat) = 10 mA at V_CE = 0, V_CE(off) = 10 V at I_C = 0, slope −1/R_C =
 * −1 mA per V; the Q-point ledger I_B = 40 µA, β = 100 → I_C = 4 mA,
 * V_CE = 6.0 V, active region (R_C drop 4 V, dissipation 24 mW, 0.6 across,
 * 0.4 up); the family register at β = 100: I_B = 10/20/30/40 µA gives
 * I_C = 1/2/3/4 mA. Cross-referenced from 7.5: CE input ~1 kΩ, output ~50 kΩ;
 * CC input ~750 kΩ, output ~50 Ω; CB gain α < 1; the α-ledger 0.98→49,
 * 0.99→99, 0.975→39 and β-ledger 100→0.990099, 200→0.995025.
 *
 * Quiz key [0,3,2,1,1] (probed FREE against the live shipped library).
 * Prerequisites: mod-three-configurations-of-a-transistor (WRITTEN).
 * Sources: openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus, codata-2018.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the standard transistor
 * register is cited and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat F palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Fpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // the tiny base sliver, warnings
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Ffont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Fr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7F SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no caret ^, no hyphen-minus inside <text> content)                  */
/* ------------------------------------------------------------------ */
const m7Fsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Ftxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Fpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m7Fpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Fr(x)}" y="${m7Fr(y)}" font-family="${m7Ffont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m7Fr(x)}" y="${m7Fr(y)}" font-family="${m7Ffont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Fline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Fpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Fr(x1)}" y1="${m7Fr(y1)}" x2="${m7Fr(x2)}" y2="${m7Fr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Fdot = (x: number, y: number, color = m7Fpal.ink, r = 3.5): string =>
  `<circle cx="${m7Fr(x)}" cy="${m7Fr(y)}" r="${r}" fill="${color}"/>`

const m7Fcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m7Fr(cx)}" cy="${m7Fr(cy)}" r="${m7Fr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Frect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m7Fr(x)}" y="${m7Fr(y)}" width="${m7Fr(w)}" height="${m7Fr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Fpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Farrow = (x1: number, y1: number, x2: number, y2: number, color = m7Fpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m7Fline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Fr(x2)},${m7Fr(y2)} ${m7Fr(bx + px * 4.5)},${m7Fr(by + py * 4.5)} ${m7Fr(bx - px * 4.5)},${m7Fr(by - py * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m7F figure builders (body figures F1..F4, solution figures)         */
/* ------------------------------------------------------------------ */

/* F1 — the river-split ledger, drawn to scale at 100 px per mA */
const m7FFig1 = (): string =>
  m7Fsvg(680, 300, 'One river in, two branches out: the emitter current 5.0 mA splits into the collector current 4.95 mA and the base current 0.05 mA, drawn at 100 px per mA', [
    m7Ftxt(340, 28, 'One river in, two branches out: the 99:1 split', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(60, 58, 500, 30, m7Fpal.panel, m7Fpal.amber, 2, 5),
    m7Ftxt(310, 78, 'I_E = 5.0 mA in', 13, m7Fpal.ink, 'middle', '700'),
    m7Fline(560, 73, 600, 73, m7Fpal.amber, 2.2),
    m7Fline(600, 73, 600, 130, m7Fpal.amber, 2.2),
    m7Farrow(600, 130, 560, 160, m7Fpal.amber, 2.2),
    m7Farrow(600, 73, 620, 130, m7Fpal.amber, 2.2),
    m7Frect(60, 160, 495, 30, m7Fpal.panel2, m7Fpal.green, 2, 5),
    m7Ftxt(307, 180, 'I_C = 4.95 mA on to the collector', 13, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(60, 214, 5, 22, m7Fpal.red, m7Fpal.red, 1.2, 2),
    m7Farrow(200, 225, 74, 225, m7Fpal.red, 2),
    m7Ftxt(210, 230, 'I_B = 0.05 mA back to the base (the 5 px sliver)', 12, m7Fpal.red, 'start', '700'),
    m7Ftxt(340, 262, 'the ledger: I_E = I_B + I_C, so 5.0 = 0.05 + 4.95 (mA)', 13, m7Fpal.tealInk, 'middle', '700'),
    m7Ftxt(340, 286, 'drawn at 100 px per mA: collector bar 495 px, base sliver 5 px', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])

/* F2 — the base-fraction ladder: halve the branch, double beta+1 */
const m7FFig2 = (): string => {
  const bar = (cx: number, beta: number, fill: string, stroke: string, aLab: string, fLab: string): string => {
    const h = m7Fr(beta * 1.1)
    return m7Frect(cx - 55, 260 - h, 110, h, fill, stroke, 2, 6) +
      m7Ftxt(cx, 260 - h - 10, `β = ${beta}`, 13.5, m7Fpal.greenInk, 'middle', '700') +
      m7Ftxt(cx, 260 - h / 2, aLab, 12, m7Fpal.ink, 'middle', '600') +
      m7Ftxt(cx, 278, fLab, 12, m7Fpal.ink, 'middle', '700')
  }
  return m7Fsvg(680, 300, 'The base-fraction ladder: a base current of 2 percent of the emitter current gives beta 49, 1 percent gives beta 99, 0.5 percent gives beta 199', [
    m7Ftxt(280, 26, 'Halve the base branch and β + 1 doubles: 50 → 100 → 200', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Fline(40, 260, 640, 260, m7Fpal.ink, 2.2),
    bar(140, 49, m7Fpal.panel, m7Fpal.amber, 'α = 0.98', 'I_B = 2% of I_E'),
    bar(340, 99, m7Fpal.panel2, m7Fpal.orange, 'α = 0.99', 'I_B = 1% of I_E'),
    bar(540, 199, m7Fpal.sep, m7Fpal.red, 'α = 0.995', 'I_B = 0.5% of I_E'),
    m7Ftxt(340, 294, 'bar heights drawn at 1.1 px per unit of β — the ladder climbs as the branch shrinks', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])
}

/* F3 — the CE output characteristics family at fixed I_B */
const m7FFig3 = (): string => {
  const X0 = 80, XS = 52 // V_CE axis: 52 px per volt, 0..10 V
  const Y0 = 290, YS = 48 // I_C axis: 48 px per mA, 0..5 mA
  const curve = (level: number, color: string, ib: string): string => {
    const kneeX = X0 + XS * 0.6
    const kneeY = Y0 - YS * level * 0.95
    const flatY = Y0 - YS * level
    return m7Fpoly([`${X0},${Y0}`, `${m7Fr(kneeX)},${m7Fr(kneeY)}`, `${X0 + XS * 10},${m7Fr(flatY)}`], color, 2.4) +
      m7Ftxt(X0 + XS * 10 + 8, flatY + 4, ib, 11.5, color, 'start', '700')
  }
  const xt = (v: number): string => m7Ftxt(X0 + XS * v, 308, `${v}`, 11.5, m7Fpal.ink, 'middle', '600') +
    m7Fline(X0 + XS * v, 290, X0 + XS * v, 295, m7Fpal.ink, 1.2)
  const yt = (v: number): string => m7Ftxt(X0 - 10, Y0 - YS * v + 4, `${v}`, 11.5, m7Fpal.ink, 'end', '600') +
    m7Fline(X0 - 5, Y0 - YS * v, X0, Y0 - YS * v, m7Fpal.ink, 1.2)
  const qx = X0 + XS * 6, qy = Y0 - YS * 4
  return m7Fsvg(720, 340, 'The CE output characteristics: collector current against collector emitter voltage for fixed base currents of 10, 20, 30 and 40 microamp, with the saturation knee, the flat active region and the Q point at 6.0 V and 4.0 mA', [
    m7Ftxt(360, 26, 'The output family: each I_B step buys one flat I_C shelf', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(X0, Y0 - YS * 5, XS * 10, YS * 5, m7Fpal.paper, m7Fpal.grid, 1.2),
    curve(1, m7Fpal.teal, 'I_B = 10 µA'),
    curve(2, m7Fpal.green, 'I_B = 20 µA'),
    curve(3, m7Fpal.mid, 'I_B = 30 µA'),
    curve(4, m7Fpal.orange, 'I_B = 40 µA'),
    m7Farrow(X0, Y0, X0, 44, m7Fpal.ink, 2.2),
    m7Farrow(X0, Y0, X0 + XS * 10 + 14, Y0, m7Fpal.ink, 2.2),
    yt(1), yt(2), yt(3), yt(4), yt(5),
    xt(2), xt(4), xt(6), xt(8), xt(10),
    m7Ftxt(X0 + 14, 58, 'I_C (mA)', 12, m7Fpal.ink, 'start', '700'),
    m7Ftxt(X0 + XS * 10 + 10, 326, 'V_CE (V)', 12, m7Fpal.ink, 'end', '700'),
    m7Ftxt(170, 76, 'saturation: the crowded knee', 11.5, m7Fpal.red, 'start', '700'),
    m7Ftxt(430, 168, 'active region: nearly flat shelves', 11.5, m7Fpal.tealInk, 'start', '700'),
    m7Ftxt(270, 281, 'cutoff: I_B = 0 hugs the axis', 11.5, m7Fpal.tealInk, 'end', '700'),
    m7Fline(qx, qy, qx, Y0, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(qx, qy, X0, qy, m7Fpal.amber, 1.6, '4 4'),
    m7Fcircle(qx, qy, 8, m7Fpal.orange, 2.4, m7Fpal.panel),
    m7Fdot(qx, qy, m7Fpal.orange, 3.5),
    m7Ftxt(qx + 6, qy - 12, 'Q: I_B = 40 µA → I_C = 4.0 mA', 12, m7Fpal.orange, 'start', '700'),
    m7Ftxt(qx + 6, Y0 - 8, '6.0 V', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(X0 + 8, qy - 8, '4.0 mA', 11.5, m7Fpal.amber, 'start', '700'),
  ])
}

/* F4 — the load line and the Q-point for V_CC = 10 V, R_C = 1 kOhm */
const m7FFig4 = (): string => {
  const X0 = 80, XS = 52 // V_CE: 0..10 V
  const Y0 = 290, YS = 22 // I_C: 0..10 mA
  const qx = X0 + XS * 6, qy = Y0 - YS * 4
  const xt = (v: number): string => m7Ftxt(X0 + XS * v, 308, `${v}`, 11.5, m7Fpal.ink, 'middle', '600') +
    m7Fline(X0 + XS * v, 290, X0 + XS * v, 295, m7Fpal.ink, 1.2)
  const yt = (v: number): string => m7Ftxt(X0 - 10, Y0 - YS * v + 4, `${v}`, 11.5, m7Fpal.ink, 'end', '600') +
    m7Fline(X0 - 5, Y0 - YS * v, X0, Y0 - YS * v, m7Fpal.ink, 1.2)
  return m7Fsvg(680, 340, 'The load line for a 10 V supply and a 1 kOhm collector resistor: it joins I_C(sat) = 10 mA on the current axis to V_CE(off) = 10 V on the voltage axis, and crosses the I_B = 40 µA curve at the Q point, 6.0 V and 4.0 mA', [
    m7Ftxt(340, 26, 'The load line: every allowed pair, and the Q point where the circuit rests', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(X0, Y0 - YS * 10, XS * 10, YS * 10, m7Fpal.paper, m7Fpal.grid, 1.2),
    m7Fline(qx, qy, qx, Y0, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(qx, qy, X0, qy, m7Fpal.amber, 1.6, '4 4'),
    m7Fpoly([`${X0},${Y0}`, `${m7Fr(X0 + XS * 1.0)},${m7Fr(Y0 - YS * 3.8)}`, `${X0 + XS * 10},${m7Fr(Y0 - YS * 4)}`], m7Fpal.grid, 2.2),
    m7Fline(X0, Y0 - YS * 10, X0 + XS * 10, Y0, m7Fpal.orange, 2.8),
    m7Fcircle(qx, qy, 9, m7Fpal.red, 2.4, m7Fpal.panel),
    m7Fdot(qx, qy, m7Fpal.red, 3.5),
    m7Ftxt(qx + 12, qy - 6, 'Q: 6.0 V, 4.0 mA', 12.5, m7Fpal.red, 'start', '700'),
    m7Ftxt(X0 + 64, Y0 - YS * 10 - 4, 'I_C(sat) = 10 mA at V_CE = 0', 12, m7Fpal.greenInk, 'start', '700'),
    m7Ftxt(270, 286, 'V_CE(off) = 10 V at I_C = 0', 12, m7Fpal.greenInk, 'end', '700'),
    m7Ftxt(qx + 8, Y0 - 8, '6.0 V', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(X0 + 8, qy - 8, '4.0 mA', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(470, 150, 'slope = −1/R_C = −1 mA per V', 12, m7Fpal.tealInk, 'middle', '700'),
    m7Farrow(X0, Y0, X0, 46, m7Fpal.ink, 2.2),
    m7Farrow(X0, Y0, X0 + XS * 10 + 14, Y0, m7Fpal.ink, 2.2),
    yt(2), yt(4), yt(6), yt(8), yt(10),
    xt(2), xt(4), xt(6), xt(8), xt(10),
    m7Ftxt(X0 + 12, 58, 'I_C (mA)', 12, m7Fpal.ink, 'start', '700'),
    m7Ftxt(X0 + XS * 10 + 10, 326, 'V_CE (V)', 12, m7Fpal.ink, 'end', '700'),
    m7Ftxt(340, 268, 'the faint curve is the I_B = 40 µA member of the family; the circuit must live where it crosses the line', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])
}

/* sol figure — the worked ledger as a stacked bar (L2 q1) */
const m7FSolLedger = (): string =>
  m7Fsvg(520, 280, 'The worked ledger as stacked bars: the emitter total 5.0 mA splits into the collector 4.95 mA and a base sliver 0.05 mA at 92 px per mA', [
    m7Ftxt(260, 26, 'The ledger stack, at 92 px per mA', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(30, 44, 460, 34, m7Fpal.panel, m7Fpal.amber, 2, 5),
    m7Ftxt(260, 66, 'I_E = 5.0 mA (the whole river)', 12.5, m7Fpal.ink, 'middle', '700'),
    m7Frect(30, 112, 455, 34, m7Fpal.panel2, m7Fpal.green, 2, 5),
    m7Ftxt(258, 134, 'I_C = 4.95 mA (the big branch)', 12.5, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(30, 180, 5, 34, m7Fpal.red, m7Fpal.red, 1.2, 2),
    m7Farrow(210, 197, 44, 197, m7Fpal.red, 2),
    m7Ftxt(220, 202, 'I_B = 0.05 mA (the sliver, 5 px wide)', 12, m7Fpal.red, 'start', '700'),
    m7Ftxt(260, 244, 'check: 4.95 + 0.05 = 5.0 mA, and 4.95/0.05 = 99', 12.5, m7Fpal.tealInk, 'middle', '700'),
    m7Ftxt(260, 266, 'β = I_C/I_B counts the branch 99 times over', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])

/* sol figure — the load line with the Q-point (L4 q3) */
const m7FSolLoad = (): string => {
  const X0 = 70, XS = 44 // V_CE: 0..10 V
  const Y0 = 260, YS = 20 // I_C: 0..10 mA
  const qx = X0 + XS * 6, qy = Y0 - YS * 4
  return m7Fsvg(560, 300, 'A compact load line from 10 mA to 10 V with the Q point at 6.0 V and 4.0 mA marked by dashed guides', [
    m7Ftxt(280, 24, 'Where the Q point sits on the line', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Fline(qx, qy, qx, Y0, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(qx, qy, X0, qy, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(X0, Y0 - YS * 10, X0 + XS * 10, Y0, m7Fpal.orange, 2.6),
    m7Fcircle(qx, qy, 8, m7Fpal.red, 2.4, m7Fpal.panel),
    m7Fdot(qx, qy, m7Fpal.red, 3.5),
    m7Ftxt(qx + 12, qy - 8, 'Q: 6.0 V, 4.0 mA', 12.5, m7Fpal.red, 'start', '700'),
    m7Ftxt(X0 + 8, Y0 - YS * 10 - 6, '10 mA', 11.5, m7Fpal.greenInk, 'start', '700'),
    m7Ftxt(X0 + XS * 10 - 4, Y0 + 18, '10 V', 11.5, m7Fpal.greenInk, 'end', '700'),
    m7Ftxt(qx + 6, Y0 - 6, '6.0 V', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(X0 + 6, qy - 6, '4.0 mA', 11.5, m7Fpal.amber, 'start', '700'),
    m7Farrow(X0, Y0, X0, 44, m7Fpal.ink, 2),
    m7Farrow(X0, Y0, X0 + XS * 10 + 12, Y0, m7Fpal.ink, 2),
    m7Ftxt(34, 64, 'I_C (mA)', 11.5, m7Fpal.ink, 'middle', '700'),
    m7Ftxt(X0 + XS * 10 + 6, 284, 'V_CE (V)', 11.5, m7Fpal.ink, 'end', '700'),
    m7Ftxt(280, 292, 'guides: 6.0 V across, 4.0 mA up — resting inside the active region', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])
}

/* sol figure — the alpha-to-beta bridge map (L6 q1) */
const m7FSolMap = (): string =>
  m7Fsvg(560, 260, 'The conversion map: alpha equals I_C over I_E, beta equals I_C over I_B, and the bridge beta equals alpha over one minus alpha carries alpha 0.99 to beta 99', [
    m7Ftxt(280, 26, 'Two doors, one ledger: the α → β bridge', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(30, 60, 220, 60, m7Fpal.panel, m7Fpal.amber, 2, 8),
    m7Ftxt(140, 86, 'the share door', 12, m7Fpal.ink, 'middle', '600'),
    m7Ftxt(140, 108, 'α = I_C / I_E', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(310, 60, 220, 60, m7Fpal.panel2, m7Fpal.orange, 2, 8),
    m7Ftxt(420, 86, 'the multiple door', 12, m7Fpal.ink, 'middle', '600'),
    m7Ftxt(420, 108, 'β = I_C / I_B', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Farrow(250, 90, 310, 90, m7Fpal.teal, 2.4),
    m7Ftxt(280, 80, 'divide', 11.5, m7Fpal.tealInk, 'middle', '600'),
    m7Frect(150, 170, 260, 54, m7Fpal.sep, m7Fpal.green, 2, 8),
    m7Ftxt(280, 192, 'the bridge', 12, m7Fpal.ink, 'middle', '600'),
    m7Ftxt(280, 214, 'β = α / (1 − α)', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Farrow(140, 120, 220, 170, m7Fpal.amber, 2.2),
    m7Farrow(420, 120, 340, 170, m7Fpal.amber, 2.2),
    m7Ftxt(280, 248, 'worked: α = 0.99 → β = 0.99 / 0.01 = 99', 12.5, m7Fpal.tealInk, 'middle', '700'),
  ])

/* ------------------------------------------------------------------ */
/* m7F prose blocks — opening: the river and the tiny branch           */
/* ------------------------------------------------------------------ */
const m7Fb1: Block[] = [
  { kind: 'para', text: 'Picture a wide river sliding toward a fork. Almost all of the water pours down the main channel and rushes on. A thread so thin you could step across it peels away sideways. Now here is the strange, wonderful part: nudge that thread and the whole river answers. Widen it a hair and the main channel surges. Pinch it shut and the flood stops dead. The tiniest branch is running the show.' },
  { kind: 'para', text: 'That is a transistor, and lesson 7.5 already gave you the machine in three outfits — common emitter, common base, common collector. What it kept quiet about was the arithmetic inside. This lesson opens the meter cabinet and counts the currents. Two small divisions — the share α and the multiple β — turn out to run everything: the amplifier, the switch, the exam paper. We will build the ledger, climb a ladder, and then let a battery and a resistor draw one straight line that tells the transistor where to rest.' },
  { kind: 'heading', text: 'The Current Ledger: One River, Two Branches' },
  { kind: 'para', text: 'Stand at the emitter terminal and watch. The whole current — call it I_E, the emitter current — enters the transistor. Inside, it splits. The big branch, I_C, the collector current, sweeps on through to the collector. The tiny branch, I_B, the base current, slips out through the base lead and back to the source. Nothing is created and nothing is destroyed, so the books must balance: I_E = I_B + I_C. That one line is the current ledger, and every gain we compute this lesson is cashed against it.' },
  { kind: 'para', text: 'The names carry pictures, so keep them. The emitter emits — it is where the carriers pour in, the river mouth. The collector collects — it is the harbor that takes almost all of them. The base is the thin control slab in between, the gatekeeper whose whisper steers the crowd. In a working transistor the split is wildly lopsided: the collector branch takes 99 parts in 100, the base barely 1. Hold that lopsidedness in your head, because both of our gain numbers are just two ways of reading it.' },
  { kind: 'callout', tone: 'definition', title: 'Current gain (α and β)', text: 'A transistor is said to have a common-emitter current gain β (beta) defined as β = I_C/I_B, the ratio of the collector current to the base current, and a common-base current gain α (alpha) defined as α = I_C/I_E, the fraction of emitter current that reaches the collector. The two are linked by β = α/(1−α) and α = β/(β+1). In five-year-old words: α asks what share of the river stayed on course, and β asks how many times bigger the big branch is than the tiny one — 0.99 of the river staying on course is the same fact as the big branch being 99 times the tiny one.' },
  { kind: 'para', text: 'Read the definition once more, because the two gains measure different things and exams love to swap them. α = I_C/I_E compares the collector branch with the whole river. It is a share, a fraction between 0 and 1 — and it is always a whisker below 1, because the base branch always takes its crumb. β = I_C/I_B instead compares the big branch with the tiny one. It is a multiple, and it can be 49, 99, 199 — hundreds. Same ledger, two currencies: a fraction and a multiplier.' },
  { kind: 'para', text: 'Here is the show-then-tell scene before any algebra. A meter on the emitter lead reads 5.0 mA. A meter on the base lead reads 0.05 mA — one fiftieth of a milliampere, a whisper. The ledger then hands you the collector current for free: I_C = I_E − I_B = 5.0 − 0.05 = 4.95 mA. Now ask both gain questions. Share: α = 4.95/5.0 = 0.99 — ninety-nine percent stayed on course. Multiple: β = 4.95/0.05 = 99 — the big branch is ninety-nine times the whisper. These are the GROUND numbers, and we will meet them again and again.' },
  { kind: 'figure', caption: 'The river-split ledger drawn honestly to scale, at 100 px per mA: the emitter river of 5.0 mA arrives, the collector branch of 4.95 mA sweeps on, and the base branch of 0.05 mA is a 5-pixel sliver — yet that sliver is the steering wheel. The balance line at the bottom is the current ledger I_E = I_B + I_C.', svg: m7FFig1() },
  { kind: 'para', text: 'Look hard at the figure above. The collector bar is 495 pixels wide and the base sliver is 5 pixels — a 99:1 picture of the ledger. Now the paradox that makes the transistor worth a Nobel prize: the enormous branch cannot decide anything by itself. It simply follows the sliver. Feed the base a little more current and the collector multiplies it by 99. Starve the base and the collector shuts. A whisper at the gate becomes a flood at the harbor.' },
  { kind: 'para', text: 'Why does the base branch get to run things? Because the base is a thin slab sitting between two crowded carrier zones. The tiny base current tunes how many carriers are invited across that slab. Tune it up and the collector pour grows 99-fold. Tune it down and the pour shrinks 99-fold. The ratio 99 is not decoration — it is the gear ratio of the whole machine, and lesson 7.5 already showed you where each outfit (common emitter, common base, common collector) reads this same machine differently.' },
  { kind: 'para', text: 'One honesty clause before we climb the ladder. α can never reach 1, because I_B is never exactly zero — the ledger forbids it. β, on the other hand, has no such ceiling: as the base branch shrinks toward nothing, the multiple I_C/I_B explodes. In lesson 7.5 we quoted β = 100 giving α = 0.990099, and even β = 1,000,000 gives α = 0.999999 — forever stuck just under 1. So remember the pairing: α is modest and capped; β is bold and unbounded. They are the same fact wearing two costumes.' },
  { kind: 'terms', items: [
    { term: 'Emitter current (I_E)', def: 'The whole river: the total current entering the transistor at the emitter terminal. In the worked ledger it is 5.0 mA, and it always equals I_B + I_C.' },
    { term: 'Collector current (I_C)', def: 'The big branch: the current that sweeps through to the collector. In the worked ledger it is 4.95 mA — 99 parts in 100 of the river.' },
    { term: 'Base current (I_B)', def: 'The tiny steering branch that slips out of the base lead. In the worked ledger it is 0.05 mA, one percent of I_E — yet it rules the other 99 percent.' },
    { term: 'The current ledger', def: 'The bookkeeping identity I_E = I_B + I_C: nothing created, nothing destroyed, the split must balance. Every gain number in this lesson is read off this ledger.' },
    { term: 'Alpha (α)', def: 'The share currency: α = I_C/I_E, the fraction of the emitter river that reaches the collector. Always less than 1; here 0.99.' },
    { term: 'Beta (β)', def: 'The multiple currency and THE current gain of the common-emitter stage: β = I_C/I_B. Here 99 — the big branch is 99 times the whisper.' },
    { term: 'The base-fraction ladder', def: 'The register linking the base share to the gain: 2% of I_E gives β = 49, 1% gives 99, 0.5% gives 199. Halving the branch doubles β + 1.' },
    { term: 'The Q-point', def: 'The resting spot a circuit chooses on its load line: here 6.0 V and 4.0 mA, chosen by I_B = 40 µA and β = 100. The transistor idles here between signals.' },
  ] },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 2: the worked ledger and the bridge      */
/* ------------------------------------------------------------------ */
const m7Fb2: Block[] = [
  { kind: 'heading', text: 'The Worked Ledger: 5.0 mA In, 0.05 mA Back' },
  { kind: 'para', text: 'Time to put real numbers on the bench, the same trio the whole lesson will keep returning to. Clip a milliammeter into the emitter lead: it reads 5.0 mA. Clip a sensitive meter into the base lead: it reads 0.05 mA — fifty microamperes, a whisper. The collector meter you do not even need, because the ledger does the job. The river arrived as 5.0 mA; the sliver took 0.05 mA; so the big branch must be carrying 5.0 − 0.05 = 4.95 mA. Three meter readings, one subtraction, and the whole interior of the transistor is mapped.' },
  { kind: 'para', text: 'Notice what the ledger just did for you. Measuring the collector current directly is easy in a textbook and fiddly on a real bench — but the emitter and base leads are right there on the outside of the can. The identity I_E = I_B + I_C means you can deduce the hidden branch from the two visible ones. That deduction is not a trick; it is conservation of charge wearing a transistor costume. Examiners set it constantly, which is why the worked ledger below deserves a slow read.' },
  { kind: 'example', title: 'The worked ledger, meter by meter', steps: [
    'Read the meters: the emitter lead carries I_E = 5.0 mA and the base lead carries I_B = 0.05 mA.',
    'Split the ledger: I_E = I_B + I_C, so I_C = I_E − I_B = 5.0 − 0.05 = 4.95 mA.',
    'Take the share: α = I_C/I_E = 4.95/5.0 = 0.99 — ninety-nine percent of the river stayed on course.',
    'Take the multiple: β = I_C/I_B = 4.95/0.05 = 99 — the collector branch is ninety-nine times the base whisper.',
    'Check the pairing: α + I_B/I_E = 0.99 + 0.01 = 1, so the two readings of one split agree perfectly.',
  ], answer: 'I_C = 4.95 mA; α = 0.99; β = 99 — one ledger, two gains, zero waste' },
  { kind: 'para', text: 'Two numbers fell out of one split: the share 0.99 and the multiple 99. They are not independent facts. If you know either gain and the ledger, you can reconstruct the other — and the machine that connects them deserves its own little derivation, because examiners ask for it by name. We will need nothing but the ledger and two divisions.' },
  { kind: 'derivation', title: 'The bridge: β = α/(1−α)', statement: 'Claim: for any transistor, the two current gains are locked together by β = α/(1−α), with the reverse door α = β/(β+1). Both follow from the ledger I_E = I_B + I_C alone.', steps: [
    { label: 'Start from the ledger', formula: 'I_E = I_B + I_C', explanation: 'The split must balance; this is the only physics the argument needs.' },
    { label: 'Divide the ledger by I_B', formula: '\\frac{I_E}{I_B} = 1 + \\frac{I_C}{I_B}', explanation: 'The right side now contains β = I_C/I_B, so the left side is simply β + 1: the river is one sliver more than 99 times the sliver.' },
    { label: 'Divide the ledger by I_E instead', formula: '1 = \\frac{I_B}{I_E} + \\frac{I_C}{I_E} \\;\\Rightarrow\\; \\frac{I_B}{I_E} = 1 - \\alpha', explanation: 'Here I_C/I_E is exactly α, so the base fraction is the leftover share 1 − α — with the worked numbers, 1 − 0.99 = 0.01.' },
    { label: 'Invert the base fraction', formula: '\\beta + 1 = \\frac{I_E}{I_B} = \\frac{1}{1 - \\alpha}', explanation: 'The reciprocal of the leftover share counts how many slivers make the whole river: with 0.01 left over, the river is 100 slivers big.' },
    { label: 'Peel off the 1', formula: '\\beta = \\frac{1}{1 - \\alpha} - 1 = \\frac{\\alpha}{1 - \\alpha}', explanation: 'Subtract the one and fold the fractions: the bridge is built. Run it on the worked register — 0.99/0.01 = 99, exactly the meter reading.' },
  ], result: 'β = α/(1 − α)  and  α = β/(β + 1) — one ledger, two divisions apart; worked: α = 0.99 → β = 0.99/0.01 = 99' },
  { kind: 'para', text: 'Test both doors before you trust them. Forward door: α = 0.99 gives β = 0.99/(1 − 0.99) = 0.99/0.01 = 99 — the meter value, exactly. Reverse door: β = 99 gives α = 99/100 = 0.99 — again the meter value. The bridge carries you across the ledger in one hop, no new measurements needed. And it explains the pairing you saw a moment ago: because the denominator is the leftover share 1 − α, the share can crawl toward 1 forever without ever reaching it, while the multiple grows without limit.' },
  { kind: 'para', text: "The same bridge reorganizes lesson 7.5's register in seconds. α = 0.98 hands you β = 0.98/0.02 = 49. α = 0.975 hands you β = 0.975/0.025 = 39. Run it backwards: β = 100 gives α = 100/101 = 0.990099, and β = 200 gives α = 200/201 = 0.995025 — those long decimals are just the bridge refusing to round. Keep the two forms paired in your memory: share and multiple, one ledger, one division apart." },
  { kind: 'formula', name: 'The current ledger', latex: 'I_E = I_B + I_C', note: 'Conservation of charge at the split. In the worked register: 5.0 = 0.05 + 4.95 mA.' },
  { kind: 'formula', name: 'Alpha, the share gain', latex: '\\alpha = \\frac{I_C}{I_E}', note: 'The fraction of the river that reaches the collector. Always just under 1; worked value 0.99.' },
  { kind: 'formula', name: 'Beta, the multiple gain', latex: '\\beta = \\frac{I_C}{I_B}', note: 'How many times the collector branch exceeds the base whisper. Worked value 99.' },
  { kind: 'formula', name: 'The bridge between them', latex: '\\beta = \\frac{\\alpha}{1 - \\alpha}, \\qquad \\alpha = \\frac{\\beta}{\\beta + 1}', note: 'Both doors of the same ledger. α = 0.99 → β = 99; β = 100 → α = 0.990099.' },
  { kind: 'equation', latex: 'I_E = I_B + I_C \\;\\Longleftrightarrow\\; \\frac{I_C}{I_E} + \\frac{I_B}{I_E} = 1', note: 'The ledger in share language: the collector share plus the base share must total exactly 1 — here 0.99 + 0.01.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 3: the base-fraction ladder              */
/* ------------------------------------------------------------------ */
const m7Fb3: Block[] = [
  { kind: 'heading', text: 'The Base-Fraction Ladder: 2%, 1%, Half a Percent' },
  { kind: 'para', text: "Here is a game you can play at the breakfast table. Steer a shopping cart with one finger on the side rail: a feather touch bends the whole cart. The lighter the touch, the more surprising the steering power. The transistor plays the same game with its base branch, and the score is easy to tabulate. The rule is one line — β + 1 = I_E/I_B, the bridge's middle step — so the gain is decided entirely by how big a share of the river the base branch dares to take." },
  { kind: 'para', text: 'Run the rule at three rungs and watch the ladder build itself. Let the base take 2% of the emitter current: the leftover 98% goes to the collector, so β = 98/2 = 49. Let the base take just 1%: β = 99 — that is exactly our worked ledger, where 0.05 mA is one percent of 5.0 mA. Let the base take half a percent: β = 199. Same transistor behavior, same river, three very different multiples — all decided by the branch share alone.' },
  { kind: 'table', caption: 'The base-fraction ladder for the worked river I_E = 5.0 mA: shrink the base branch and the gain climbs rung by rung.', head: ['Base share of I_E', 'I_B (mA)', 'I_C (mA)', 'α', 'β + 1 = I_E/I_B', 'β'], rows: [
    ['2%', '0.10', '4.90', '0.98', '50', '49'],
    ['1%', '0.05', '4.95', '0.99', '100', '99'],
    ['0.5%', '0.025', '4.975', '0.995', '200', '199'],
  ] },
  { kind: 'figure', caption: 'The ladder as bars, heights drawn at 1.1 px per unit of β: the 2% rung stands at β = 49, the 1% rung at β = 99, the half-percent rung at β = 199. Each halving of the branch share doubles β + 1 — 50 to 100 to 200 — so the bar for β nearly doubles too.', svg: m7FFig2() },
  { kind: 'para', text: "Read the figure and the table together and the pattern snaps into focus. Halve the branch share and β + 1 doubles — always, exactly, because β + 1 is the reciprocal of the share. From 2% to 1%: fifty becomes one hundred. From 1% to half a percent: one hundred becomes two hundred. The β values 49, 99, 199 are each just one less than those clean reciprocals, because one of the river's slivers is the base's own." },
  { kind: 'para', text: 'Spot the middle rung and you spot our old friend: the 1% line of the table IS the worked ledger — I_B = 0.05 mA, I_C = 4.95 mA, α = 0.99, β = 99. The ladder is not three separate facts; it is one fact (the reciprocal rule) stamped at three pressures. That is why examiners ask it so often: it tests whether you carry the rule or just memorized a number.' },
  { kind: 'para', text: 'One trap guards the ladder, and it is worth naming now. The rungs above are shares of the EMITTER current. If a paper says the base current is 2% of the COLLECTOR current instead, the ledger changes shape: I_B = 0.02·I_C means β = I_C/I_B = 1/0.02 = 50, not 49. Two percent of which current? Ask that question of every percentage you meet, and the trap stays shut. The difference is small — 49 versus 50 — which is exactly what makes it dangerous on a multiple-choice grid.' },
  { kind: 'callout', tone: 'insight', title: 'Why the ladder matters beyond exams', text: "A designer chooses the base share the way you choose a steering wheel: too heavy a touch (a fat base current) wastes power and heats the chip; too light (a sliver) makes the gain enormous but the control delicate. The ladder is the designer's price list — 49, 99, 199 for 2%, 1%, 0.5% — and every amplifier stage you will ever meet was priced on it." },
  { kind: 'para', text: 'And notice what the ladder quietly promises: big gains are cheap. To multiply a signal 199-fold you do not build a bigger transistor; you feed the base a thinner whisper — 0.025 mA instead of 0.05 mA. The collector does not care how hard you push; it cares how precisely you ration the branch. That asymmetry — tiny input, huge output — is the entire business model of the amplifier, and the next section draws it as a family of curves.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 4: the output family                     */
/* ------------------------------------------------------------------ */
const m7Fb4: Block[] = [
  { kind: 'heading', text: 'The Output Family: I_C against V_CE at Fixed I_B' },
  { kind: 'para', text: 'Now for the measurement that fills a whole page of every datasheet. Wire a transistor in the common-emitter outfit from lesson 7.5. Hold the base current frozen at some chosen whisper — say 40 µA. Then sweep the collector-to-emitter voltage V_CE from zero upward and record the collector current I_C at every step. Plot the pairs. You get one curve: a steep climb that flattens into a long, nearly level shelf.' },
  { kind: 'para', text: 'Nothing forces you to stop at one whisper. Freeze the base at 30 µA and sweep again: another curve, a similar shape, resting one shelf lower. Freeze at 20 µA, then 10 µA: two more. The datasheet page fills with a family of curves, one per base current, all siblings with the same climb-and-shelf shape. This family is THE output characteristics of the transistor, and learning to read it is learning to read the device itself.' },
  { kind: 'figure', caption: 'The CE output family at β = 100: fixing I_B at 10, 20, 30, 40 µA buys shelves at I_C = 1, 2, 3, 4 mA. Each curve rises steeply through the saturation knee near the I_C axis, then runs nearly flat across the active region. The marked point is our Q at I_B = 40 µA, V_CE = 6.0 V, I_C = 4.0 mA.', svg: m7FFig3() },
  { kind: 'para', text: 'Start at the left edge, where the curves crowd together and bend. For small V_CE the collector is not yet gripping hard: the current climbs steeply as the voltage grows, and all the curves bunch into a narrow band. This crowded zone is the saturation region, and the bend where the climb turns into the shelf is the knee. Here the transistor behaves less like a controlled valve and more like a closed switch with a small leftover resistance — useful for switching circuits, useless for faithful amplification.' },
  { kind: 'para', text: 'Past the knee the picture changes character completely. Each curve runs nearly horizontal: you can raise V_CE from 2 V to 10 V and the collector current barely twitches. The current is no longer taking orders from the voltage; it is taking orders from the base current. That flat stretch is the active region, and it is where an amplifier lives. The flatness IS the amplification: it means I_C answers to I_B alone, at the β-to-1 exchange rate, immune to the collector voltage.' },
  { kind: 'para', text: 'Now measure the spacing between shelves, because it encodes the gain. Equal steps of base current — 10 µA, 20 µA, 30 µA, 40 µA — buy equal shelves of collector current at 1, 2, 3, 4 mA in our β = 100 register. The family is a visual long-division of the ledger: read any shelf, divide by its base current, and β falls out. Equal spacing means constant β; a family with crowded lower shelves would be telling you the gain sags at small currents.' },
  { kind: 'para', text: 'And along the very bottom of the family lies the floor: the I_B = 0 curve, hugging the horizontal axis. With no base whisper there is essentially no collector flood — the valve is shut, the transistor is in cutoff, and the only current left is a leakage trick so small our ledger ignores it. Cutoff, active, saturation: three neighborhoods, and every operating point of every circuit lives in exactly one of them. The next section builds the line that picks the neighborhood.' },
  { kind: 'callout', tone: 'warn', title: 'Three traps hiding in the family', text: 'Trap one: the knee is NOT the active region — curves are rising in saturation and flat only after the knee, so a Q-point parked on the climb is saturated, not amplifying. Trap two: the family is not the load line — the curves belong to the transistor, the load line belongs to the circuit, and the operating point is where they cross. Trap three: do not read β off the spacing of V_CE steps; only the vertical shelf spacing against the fixed I_B steps gives the gain.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 5: the load line and the Q-point         */
/* ------------------------------------------------------------------ */
const m7Fb5: Block[] = [
  { kind: 'heading', text: 'The Load Line and the Q-Point' },
  { kind: 'para', text: 'A transistor cannot choose its voltage and current independently — the circuit around it votes too. Picture the simplest vote: a supply V_CC = 10 V pushing current through a resistor R_C = 1 kΩ into the collector, then down through the transistor to ground. Walk the loop with a voltmeter and Kirchhoff hands you the rule of the whole circuit: the supply splits into two shares, the resistor drop I_C·R_C plus the transistor share V_CE. So V_CE = V_CC − I_C·R_C. One equation, one straight line.' },
  { kind: 'para', text: 'Every allowed operating point must satisfy that line, so draw it on the family. At one extreme the transistor hogged nothing: set V_CE = 0 and the whole 10 V sits across the resistor, giving I_C = V_CC/R_C = 10/1 = 10 mA — the saturation-current end. At the other extreme the valve shut: set I_C = 0 and no drop remains on the resistor, so V_CE = V_CC = 10 V — the cutoff end. The load line is the straight edge joining 10 mA on the current axis to 10 V on the voltage axis, and its slope is −1/R_C, here −1 mA per volt.' },
  { kind: 'equation', latex: 'V_{CE} = V_{CC} - I_C R_C \\;\\Rightarrow\\; \\frac{I_C}{V_{CC}/R_C} + \\frac{V_{CE}}{V_{CC}} = 1', note: 'The load line in intercept form: the current end is I_C(sat) = V_CC/R_C = 10 mA and the voltage end is V_CE(off) = V_CC = 10 V. The slope is −1/R_C.' },
  { kind: 'para', text: 'Here is the quiet beauty of it: the transistor proposes points from its family (which shelf, given I_B), the resistor-and-battery insists on points from the line, and the circuit can only rest where both agree — where the chosen curve crosses the line. Pick the base current and you pick the crossing. That crossing is the quiescent point, the Q-point for short: the spot where the transistor idles between signals, chosen once by the designer and inherited by every wiggle that follows.' },
  { kind: 'figure', caption: 'The load line for V_CC = 10 V and R_C = 1 kΩ, from the 10 mA saturation end to the 10 V cutoff end, slope −1/R_C = −1 mA per V. The faint member of the family for I_B = 40 µA crosses the line at the Q-point: V_CE = 6.0 V, I_C = 4.0 mA — the ledger split as 4 V on the resistor, 6 V on the transistor.', svg: m7FFig4() },
  { kind: 'para', text: 'Work the Q-point ledger slowly once, and every exam version of it becomes a three-move dance. Choose the base current 40 µA. The transistor, obeying its β = 100 register, promises a shelf: I_C = β·I_B = 100 × 0.04 = 4.0 mA. The circuit then collects its tax: the resistor takes I_C·R_C = 4.0 × 1 = 4 V, leaving V_CE = 10 − 4 = 6.0 V for the transistor. Check it on the line: 4/10 + 6/10 = 1 — the point sits exactly on the load line, in the flat active region, comfortably clear of the knee and of cutoff.' },
  { kind: 'example', title: 'The Q-point ledger, worked', steps: [
    'Read the circuit: V_CC = 10 V, R_C = 1 kΩ, and a base drive of I_B = 40 µA into a transistor with β = 100.',
    'Convert the units: 40 µA = 0.04 mA, so the shelf is I_C = β·I_B = 100 × 0.04 = 4.0 mA.',
    'Collect the resistor tax: the drop is I_C·R_C = 4.0 mA × 1 kΩ = 4.0 V.',
    'Pay the transistor what remains: V_CE = V_CC − 4.0 = 6.0 V.',
    'Check the line: I_C/I_C(sat) + V_CE/V_CC = 4/10 + 6/10 = 1, so the point rides the load line; and 6.0 V is far past the knee, so the Q rests in the active region.',
    'Price the idling: the transistor dissipates P = V_CE × I_C = 6.0 × 4.0 = 24 mW while it waits.',
  ], answer: 'I_C = 4.0 mA, V_CE = 6.0 V — an active-region Q-point, 4 V on the resistor, 6 V on the transistor, 24 mW of heat' },
  { kind: 'para', text: 'Why park the Q in the active region at all? Because the flat shelves are the only honest territory for amplifying. Resting at 6.0 V, our Q has 6 V of room to swing down toward the knee and 4 V of room to swing up toward the 10 V end — a wide, level playing field on which an incoming wiggle of base current becomes a faithful, larger wiggle of collector voltage. Park the Q on the knee instead and the wiggle crashes into saturation on one side; park it near cutoff and it crashes into shutdown on the other. The active-region Q is headroom, bought with arithmetic.' },
  { kind: 'formula', name: 'The load line', latex: 'V_{CE} = V_{CC} - I_C R_C', note: 'Kirchhoff around the output loop. Slope −1/R_C; here −1 mA per volt against a 1 kΩ resistor.' },
  { kind: 'formula', name: 'The two ends of the line', latex: 'I_C(\\text{sat}) = \\frac{V_{CC}}{R_C} = 10\\ \\text{mA}, \\qquad V_{CE}(\\text{off}) = V_{CC} = 10\\ \\text{V}', note: 'Current end when the transistor takes nothing; voltage end when it carries nothing. For V_CC = 10 V and R_C = 1 kΩ both read 10.' },
  { kind: 'formula', name: 'The Q-point shelf', latex: 'I_C = \\beta I_B, \\qquad V_{CE} = V_{CC} - \\beta I_B R_C', note: 'Pick I_B and the ledger does the rest. At I_B = 40 µA, β = 100: I_C = 4 mA, V_CE = 6.0 V.' },
  { kind: 'callout', tone: 'exam', title: 'The load-line register examiners ask', text: 'Three moves, always the same three. Find the ends: I_C(sat) = V_CC/R_C and V_CE(off) = V_CC — here 10 mA and 10 V. Find the Q: convert I_B to mA, multiply by β, subtract β·I_B·R_C from V_CC — here 4.0 mA and 6.0 V. Test the neighborhood: a Q far above the knee and far below the saturation end is active; on the climb it is saturated; hugging the axis it is cutoff. Marks die by unit slips (µA against mA) and by forgetting the resistor drop.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 6: the exam register and the door        */
/* ------------------------------------------------------------------ */
const m7Fb6: Block[] = [
  { kind: 'heading', text: 'The Exam Register and the Amplifier Door' },
  { kind: 'para', text: 'Step back and count what JEE and NEET actually ask about gains. Three families, and you have met them all. Ledger questions: hand you two of the three currents and ask for the third plus the gains — the worked ledger, meter by meter. Ladder questions: give a base share (2%, 1%, 0.5%) and ask for β — the reciprocal rule, rung by rung. Load-line questions: give V_CC and R_C and ask for the ends, then a Q-point — the two ends, the shelf, the neighborhood test. Every past-paper variant is one of these three wearing a different costume.' },
  { kind: 'para', text: 'The ditches are just as consistent. Swapping the gains — quoting α where β was asked, or 0.99 where 99 was meant — is the classic sin, and the guard is to always ask: share of the whole river, or multiple of the whisper? The percentage ambiguity is the second: 2% of I_E gives 49, but 2% of I_C gives 50, and the paper will not warn you which. The third is unit rot: 40 µA entering a formula as 40 instead of 0.04 mA turns a 4 mA shelf into a 4000 mA fantasy. Slow down at each hand-off of units and the ditches stay empty.' },
  { kind: 'para', text: 'And where does all this lead? Straight through the amplifier door. Lesson 7.5 gave you the stage registers — the common-emitter outfit with its ~1 kΩ input and ~50 kΩ output, the common-collector buffer with ~750 kΩ in and ~50 Ω out — and this lesson gave you the reason those registers matter: the CE stage multiplies current by β and inverts, which is the raw engine of voltage gain. The full small-signal story — voltage gain formulas, input impedance, the emitter bypass — is the electronics shelf\'s deep book, waiting for you when this register feels small. Here you have the ledger it all stands on.' },
  { kind: 'callout', tone: 'historical', title: 'A whisper that shook the world', text: 'The transistor was born at Bell Labs in 1947, and William Shockley followed with the junction theory behind these very characteristic curves in 1949. The three inventors collected the Nobel Prize in 1956. Every number in this lesson — a 0.05 mA whisper steering a 4.95 mA flood — is a descendant of that demonstration.' },
  { kind: 'list', marker: 'roman', items: [
    'Write the ledger first: I_E = I_B + I_C — every later move cashes against it.',
    'Compute both gains and say them with units of meaning: α the share (0.99), β the multiple (99).',
    'Convert across the bridge: β = α/(1−α) and α = β/(β+1) — never re-measure what one division gives.',
    'For percentages, ask "of which current?" — of I_E the ladder reads 49, 99, 199; of I_C it reads 50, 100, 200 at 2%, 1%, 0.5%.',
    'Draw the load line ends (V_CC/R_C and V_CC), drop the Q (β·I_B shelf, subtract β·I_B·R_C), then test the neighborhood.',
  ] },
  { kind: 'para', text: 'One last glance at the whole lesson as a single picture. A river splits 99:1; two divisions name the split (0.99 and 99); one bridge joins the names; a ladder prices every possible split; a family of curves shows what the split buys at each whisper; a straight line drawn by a battery and a resistor picks the resting point — 6.0 V, 4.0 mA, humming quietly in the active region. Next lesson the same transistor puts on new hats: the Zener that holds voltage steady, the LED that spends each electron as light. The ledger habit you built here — count in, count out, name the split — travels with you.' },
]

/* ------------------------------------------------------------------ */
/* m7F quiz (pinned key [0,3,2,1,1]) — LAST content block before the   */
/* exercises                                                           */
/* ------------------------------------------------------------------ */
const m7Fb7: Block[] = [
  { kind: 'quiz', title: 'Check your grip on the gains', items: [
    {
      q: 'In one breath: what does the current gain β measure in the common-emitter outfit?',
      options: [
        'How many times the collector current exceeds the base current: β = I_C/I_B',
        'How many times the collector current exceeds the emitter current: β = I_C/I_E',
        'The fraction of the emitter current that leaks out of the base: I_B/I_E',
        'The ratio of the output resistance to the input resistance of the stage',
        'The voltage gain of the stage, V_out/V_in',
      ],
      answer: 0,
      explain: 'β divides the big branch by the whisper: β = I_C/I_B, which reads 99 in the worked ledger. Option 1 states a correct ratio but for the OTHER gain — I_C/I_E is the share α = 0.99. Option 2 is the base fraction, the leftover 0.01. Option 3 compares resistances, not currents. Option 4 is a voltage ratio, while β is strictly a current multiple.',
    },
    {
      q: 'A common-emitter stage carries I_E = 5.0 mA and I_B = 0.05 mA. What is its β?',
      options: [
        '0.99 — that is α, misread as β',
        '4.95 — the collector current itself, not a ratio',
        '9.9 — a decimal slip in the ledger subtraction',
        '99',
        '100 — a rounding-up slip',
      ],
      answer: 3,
      explain: 'The ledger gives I_C = I_E − I_B = 5.0 − 0.05 = 4.95 mA, so β = I_C/I_B = 4.95/0.05 = 99 exactly. Option 0 quotes the share gain α = 4.95/5.0. Option 1 quotes the current and forgets to divide. Option 2 drops a factor of ten. Option 4 rounds 99 up to the neighboring round register — the answer is exactly 99, no rounding.',
    },
    {
      q: 'The base branch carries just 1% of the emitter current. What is β on this rung of the ladder?',
      options: [
        '9',
        '49 — the 2% rung',
        '99',
        '199 — the 0.5% rung',
        '100',
      ],
      answer: 2,
      explain: 'The rule is β + 1 = I_E/I_B, and at a 1% share the river is 100 slivers, so β = 100 − 1 = 99. Option 0 garbles the rule entirely. Option 1 is the 2% rung, where β + 1 = 50. Option 3 is the 0.5% rung, where β + 1 = 200. Option 4 forgets to subtract the base sliver itself: β + 1 equals 100, not β.',
    },
    {
      q: 'On the CE output characteristics, what do we call the nearly flat stretch of each curve, where I_C barely changes while V_CE grows?',
      options: [
        'The saturation knee, where the climb bends over',
        'The active region',
        'The cutoff floor along the V_CE axis',
        'The load line drawn by V_CC and R_C',
        'The breakdown cliff at the far right',
      ],
      answer: 1,
      explain: 'Past the knee each curve runs nearly flat, and that shelf is the active region — I_C takes orders from I_B alone at the β-to-1 rate, which is where an amplifier parks its Q. Option 0 names the crowded bend, not the flat stretch. Option 2 is the I_B = 0 floor hugging the axis. Option 3 belongs to the circuit, not the device family. Option 4 is not part of this register at all.',
    },
    {
      q: 'For a load line built from V_CC = 10 V and R_C = 1 kΩ, where does the line meet the I_C axis?',
      options: [
        'At 4.0 mA, the Q-point shelf current',
        'At 10 mA, because I_C(sat) = V_CC/R_C',
        'At 10 V — that is where it meets the V_CE axis instead',
        'At 6.0 mA, the Q-point voltage misread as a current',
        'At 1 mA, a slip that divides 10 V by 10 kΩ',
      ],
      answer: 1,
      explain: 'On the I_C axis the transistor holds no voltage, so V_CE = 0 and the whole supply sits across R_C: I_C(sat) = 10/1 = 10 mA. Option 0 is an interior point of the line, not the axis end. Option 2 names the other end, where I_C = 0 and V_CE = 10 V. Option 3 confuses the two axes. Option 4 slips both the resistance and the quotient.',
    },
  ] },
]

/* ------------------------------------------------------------------ */
/* m7F exercises — 15 questions, L1:2 L2:3 L3:3 L4:3 L5:2 L6:2,        */
/* >= 4 exam-style, exactly 3 solution figures on 3 distinct questions */
/* ------------------------------------------------------------------ */
const m7Fb8: Block[] = [
  { kind: 'exercises', title: 'The gain yardstick', sets: [
    { level: 'L1', questions: [
      {
        q: "In one breath: what does β measure for a transistor, and what makes it such a powerful number?",
        solution: [
          'Sol. Split the definition from the power.',
          'Take the definition: β = I_C/I_B, the collector current divided by the base current — the multiple door of the ledger.',
          'Now, the power: the base branch is a whisper (0.05 mA in the worked ledger) while the collector branch is a flood (4.95 mA), and β counts the flood as 99 whispers.',
          'Check the companion: α = I_C/I_E = 0.99 is the share door — the same split read two ways, joined by β = α/(1−α).',
          'Hence β measures how many times the big branch exceeds the tiny one, and its power is naming the amplification with a single division.',
        ],
        answer: 'β = I_C/I_B: how many times the collector flood exceeds the base whisper — 99 in the worked ledger',
      },
      {
        q: "Why is the base current I_B so tiny compared with I_C — and why is that tininess the whole point of a transistor amplifier?",
        solution: [
          'Sol. Walk the split, then ask what the sliver buys.',
          'Take the geometry: the base is a thin control slab and the collector a wide collecting zone, so the carriers overwhelmingly pour on to the collector and only a crumb exits the base.',
          'Now, the ledger: I_E = I_B + I_C forces the crumb to be the river minus the flood — here 5.0 − 4.95 = 0.05 mA, one percent of the emitter current.',
          'Now, the point: β = I_C/I_B explodes as the crumb shrinks — a 1% share gives 99 — so a tiny input current steers a huge output current.',
          'Check the steering: feed the base a little more and the collector multiplies it by β; starve it and the flood shuts off — the whisper runs the show.',
          'Hence the tininess is the design, not a defect: a small, controllable branch riding a big, obedient one.',
        ],
        answer: "I_B is a 1%-scale sliver because the thin base slab lets only a crumb escape, and that smallness is exactly what makes β = I_C/I_B large — the whisper steers the flood",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'exam-style (NEET register): In a CE stage the emitter meter reads I_E = 5.0 mA and the base meter reads I_B = 0.05 mA. Build the full ledger: I_C, α and β.',
        solution: [
          'Sol. Subtract for the hidden branch, then divide twice.',
          'Take the ledger: I_E = I_B + I_C gives I_C = 5.0 − 0.05 = 4.95 mA.',
          'Now, the share: α = I_C/I_E = 4.95/5.0 = 0.99 — ninety-nine percent of the river stayed on course.',
          'Now, the multiple: β = I_C/I_B = 4.95/0.05 = 99 — the flood is 99 whispers.',
          'Check the bridge: β = α/(1−α) = 0.99/0.01 = 99, agreeing with the direct division.',
          'Hence I_C = 4.95 mA, α = 0.99 and β = 99 — one ledger, three readings.',
        ],
        answer: 'I_C = 4.95 mA; α = 0.99; β = 99 — the worked ledger, closed in three moves',
        figures: [{ svg: m7FSolLedger(), caption: 'The solution picture: the ledger stack at 92 px per mA — 5.0 mA in, 4.95 mA on, the 0.05 mA sliver back, and the ratio 4.95/0.05 = 99.' }],
      },
      {
        q: 'A different transistor stage runs with I_E = 8.0 mA and I_C = 7.92 mA. Compute I_B, α and β, and confirm β across the bridge.',
        solution: [
          'Sol. The collector meter is visible this time; the ledger hands you the rest.',
          'Take the sliver: I_B = I_E − I_C = 8.0 − 7.92 = 0.08 mA.',
          'Now, the share: α = I_C/I_E = 7.92/8.0 = 0.99 — the same 99% split as the worked ledger.',
          'Now, the multiple: β = I_C/I_B = 7.92/0.08 = 99.',
          'Check the bridge: β = α/(1−α) = 0.99/0.01 = 99 — the two doors agree.',
          'Hence I_B = 0.08 mA, α = 0.99, β = 99: a bigger river, the same 99:1 split.',
        ],
        answer: 'I_B = 0.08 mA; α = 0.99; β = 99 — the split fraction sets the gains, not the river size',
      },
      {
        q: 'exam-style (JEE Main register): Work BACKWARD from the gain. A stage with β = 199 carries I_B = 0.025 mA. Find I_C and I_E, then compute α.',
        solution: [
          'Sol. Run the shelf rule in reverse and close the ledger.',
          'Take the shelf: I_C = β·I_B = 199 × 0.025 = 4.975 mA.',
          'Now, the ledger: I_E = I_B + I_C = 0.025 + 4.975 = 5.0 mA.',
          'Now, the share: α = I_C/I_E = 4.975/5.0 = 0.995.',
          'Check the rung: I_B/I_E = 0.025/5.0 = 0.005 — the half-percent rung, whose ladder value is exactly β = 199.',
          'Hence I_C = 4.975 mA, I_E = 5.0 mA, α = 0.995 — β = 199 rebuilt from the bottom up.',
        ],
        answer: 'I_C = 4.975 mA; I_E = 5.0 mA; α = 0.995 — the half-percent rung in reverse',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A base branch takes 2% of the emitter current, and the emitter river is I_E = 5.0 mA. Compute I_B, I_C, α and β, and name the ladder rung.',
        solution: [
          'Sol. Split the river by the share, then divide for both gains.',
          'Take the sliver: I_B = 0.02 × 5.0 = 0.10 mA.',
          'Now, the flood: I_C = 5.0 − 0.10 = 4.90 mA.',
          'Now, the share: α = I_C/I_E = 4.90/5.0 = 0.98.',
          'Now, the multiple: β = I_C/I_B = 4.90/0.10 = 49 — the 2% rung.',
          'Check the bridge: β = α/(1−α) = 0.98/0.02 = 49, and β + 1 = 50 = I_E/I_B.',
          'Hence I_B = 0.10 mA, I_C = 4.90 mA, α = 0.98, β = 49.',
        ],
        answer: 'I_B = 0.10 mA; I_C = 4.90 mA; α = 0.98; β = 49 — the 2% rung',
      },
      {
        q: 'The half-percent rung: a base branch of I_B = 0.025 mA rides an emitter river of I_E = 5.0 mA. Compute I_C, α, β and β + 1, and say what halving the branch did to β + 1.',
        solution: [
          'Sol. Cash the tiniest sliver of the ladder.',
          'Take the flood: I_C = 5.0 − 0.025 = 4.975 mA.',
          'Now, the share: α = 4.975/5.0 = 0.995.',
          'Now, the multiple: β = 4.975/0.025 = 199, so β + 1 = 200.',
          'Check the doubling: at 1% the river was 100 slivers; halving the share to 0.5% doubled the count to 200 — the ladder law in action.',
          'Hence I_C = 4.975 mA, α = 0.995, β = 199, β + 1 = 200.',
        ],
        answer: 'I_C = 4.975 mA; α = 0.995; β = 199; β + 1 = 200 — halving the branch doubled β + 1',
      },
      {
        q: 'exam-style (board register): A datasheet quotes α = 0.995 for a transistor. Use the bridge to find β, and confirm the result matches a ladder rung.',
        solution: [
          'Sol. One division across the bridge, then a ladder check.',
          'Take the leftover share: 1 − α = 1 − 0.995 = 0.005.',
          'Now, the bridge: β = α/(1−α) = 0.995/0.005 = 199.',
          'Now, the ladder read: a leftover share of 0.005 is the half-percent rung, whose register is β + 1 = 200, so β = 199.',
          'Check the reverse door: α = β/(β+1) = 199/200 = 0.995 — the datasheet value, recovered.',
          'Hence β = 199 — the bridge and the ladder tell one story.',
        ],
        answer: 'β = 0.995/0.005 = 199 — the half-percent rung, with α = 199/200 = 0.995 recovered in reverse',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'A stage runs from a supply V_CC = 10 V through R_C = 1 kΩ. Find both ends of the load line and its slope.',
        solution: [
          'Sol. Push the line to its two extremes, then read the tilt.',
          'Take the current end: set V_CE = 0, so the whole supply sits on the resistor and I_C(sat) = V_CC/R_C = 10/1 = 10 mA.',
          'Now, the voltage end: set I_C = 0, so no drop remains on the resistor and V_CE(off) = V_CC = 10 V.',
          'Now, the slope: the line joins (0 V, 10 mA) to (10 V, 0 mA), so its slope is (0 − 10)/(10 − 0) = −1 mA per volt.',
          'Check the physics: the slope is −1/R_C = −1/(1 kΩ) = −1 mA per V — the resistor sets the tilt.',
          'Hence the ends are 10 mA and 10 V, and the slope is −1 mA per volt.',
        ],
        answer: 'I_C(sat) = 10 mA; V_CE(off) = 10 V; slope = −1/R_C = −1 mA per volt',
      },
      {
        q: 'exam-style (JEE Main register): A stage runs V_CC = 10 V, R_C = 2 kΩ, with I_B = 25 µA into a transistor of β = 100. Find the load-line ends and the Q-point, and name its region.',
        solution: [
          'Sol. Ends first, then the shelf, then the neighborhood.',
          'Take the ends: I_C(sat) = 10/2 = 5 mA and V_CE(off) = 10 V.',
          'Now, the shelf: convert 25 µA = 0.025 mA, so I_C = β·I_B = 100 × 0.025 = 2.5 mA.',
          'Now, the tax: the resistor drop is I_C·R_C = 2.5 × 2 = 5.0 V, so V_CE = 10 − 5.0 = 5.0 V.',
          'Check the line: I_C/I_C(sat) + V_CE/V_CC = 2.5/5 + 5/10 = 1 — the Q rides the line.',
          'Check the region: 5.0 V sits well past the knee and 2.5 mA is halfway between the ends — an active-region Q, the classic mid-point rest.',
          'Hence the ends are 5 mA and 10 V, and the Q rests at 5.0 V, 2.5 mA in the active region.',
        ],
        answer: 'ends: 5 mA and 10 V; Q: I_C = 2.5 mA, V_CE = 5.0 V — active region',
      },
      {
        q: 'The worked line: V_CC = 10 V, R_C = 1 kΩ, I_B = 40 µA, β = 100. Find I_C and V_CE at the Q-point and verify the point lies on the load line.',
        solution: [
          'Sol. Shelf by the gain, tax by the resistor, verify by the intercepts.',
          'Take the conversion: 40 µA = 0.04 mA.',
          'Now, the shelf: I_C = β·I_B = 100 × 0.04 = 4.0 mA.',
          'Now, the tax: I_C·R_C = 4.0 × 1 = 4.0 V, so V_CE = 10 − 4.0 = 6.0 V.',
          'Check the line: I_C/I_C(sat) + V_CE/V_CC = 4/10 + 6/10 = 1 — exactly on the load line.',
          'Hence the Q rests at 4.0 mA and 6.0 V: 4 V across the resistor, 6 V across the transistor.',
        ],
        answer: 'I_C = 4.0 mA, V_CE = 6.0 V — on the line, with the 10 V split as 4 V plus 6 V',
        figures: [{ svg: m7FSolLoad(), caption: 'The solution picture: the compact load line from 10 mA to 10 V, with dashed guides dropping 6.0 V across and rising 4.0 mA up to the Q.' }],
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): A meter on the collector reads I_C = 4.95 mA and a meter on the base reads I_B = 0.05 mA — but the emitter meter is broken. Find I_E, verify the ledger identity, and state α and β.',
        solution: [
          'Sol. Rebuild the missing reading from conservation, then name both gains.',
          'Take the ledger: I_E = I_B + I_C = 0.05 + 4.95 = 5.0 mA.',
          'Now, verify it: the three readings obey 5.0 = 0.05 + 4.95 exactly — nothing created, nothing destroyed.',
          'Now, the gains: α = I_C/I_E = 4.95/5.0 = 0.99 and β = I_C/I_B = 4.95/0.05 = 99.',
          'Check the pairing: the base share I_B/I_E = 0.05/5.0 = 0.01, and α + 0.01 = 1 — the share books balance.',
          'Hence I_E = 5.0 mA, α = 0.99, β = 99 — the emitter meter was never needed.',
        ],
        answer: 'I_E = 5.0 mA (0.05 + 4.95); α = 0.99; β = 99 — conservation replaced the broken meter',
      },
      {
        q: 'exam-style (NEET register): For the worked line, decide the neighborhood of the Q-point at V_CE = 6.0 V, I_C = 4.0 mA. State the three-region test with numbers, and explain why an amplifier refuses the other two neighborhoods.',
        solution: [
          'Sol. Test the Q against the three neighborhoods, then defend the choice.',
          'Take the test: the knee zone (saturation) hugs the I_C axis where curves climb; cutoff hugs the V_CE axis where I_B = 0; active is the flat shelf between them.',
          'Now, the numbers: 6.0 V is many times the sub-volt knee and 4.0 mA is far below the 10 mA saturation end, while the point obeys 4/10 + 6/10 = 1 on the line.',
          'Now, the verdict: comfortably clear of both axes — the Q rests in the active region.',
          'Check the refusals: park on the knee and the signal crashes into saturation on one swing; park near cutoff and it crashes into shutdown on the other — the flat shelf alone amplifies faithfully.',
          'Hence the Q at 6.0 V, 4.0 mA is active, and the amplifier stays there for the headroom on both sides.',
        ],
        answer: '6.0 V far past the knee, 4.0 mA far below the 10 mA end, 4/10 + 6/10 = 1 on the line — active region, the only shelf with swing room on both sides',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Derive the bridge from scratch: starting only from the ledger I_E = I_B + I_C, prove β = α/(1−α) and its reverse door α = β/(β+1), then verify both with α = 0.99.',
        solution: [
          'Sol. Two divisions of one ledger build the whole bridge.',
          'Take the first division: divide the ledger by I_B to get I_E/I_B = 1 + I_C/I_B, and read off β + 1 = I_E/I_B.',
          'Now, the second: divide the same ledger by I_E to get I_B/I_E + I_C/I_E = 1, and read off I_B/I_E = 1 − α.',
          'Now, combine: β + 1 = I_E/I_B = 1/(1 − α), so β = 1/(1 − α) − 1 = α/(1 − α).',
          'Now, invert: β + 1 = (β + 1)/(β + 1) rearranged gives α = β/(β + 1) — the reverse door.',
          'Check the worked value: α = 0.99 gives β = 0.99/0.01 = 99, and 99/100 = 0.99 comes back — both doors verified.',
          'Hence β = α/(1−α) and α = β/(β+1), built from the ledger alone.',
        ],
        answer: 'β + 1 = I_E/I_B = 1/(1 − α) gives β = α/(1−α); inverting gives α = β/(β+1) — verified at α = 0.99 → β = 99',
        figures: [{ svg: m7FSolMap(), caption: 'The solution picture: the two doors of the ledger — α = I_C/I_E and β = I_C/I_B — joined by the bridge β = α/(1−α), worked at α = 0.99 → β = 99.' }],
      },
      {
        q: "Show that the load line's slope must be −1/R_C, first by algebra and second by the two ends, and compute the slope for R_C = 1 kΩ.",
        solution: [
          'Sol. One equation, two readings of the same tilt.',
          'Take the algebra: the loop rule V_CE = V_CC − I_C·R_C is linear in I_C with slope −R_C when V_CE is plotted against I_C, so plotting I_C against V_CE flips the axes and gives slope −1/R_C.',
          'Now, by the ends: the line joins (V_CE = 0, I_C = V_CC/R_C) to (V_CE = V_CC, I_C = 0).',
          'Now, the two-point slope: (0 − V_CC/R_C)/(V_CC − 0) = −1/R_C — the supply cancels, leaving only the resistor.',
          'Check the worked line: R_C = 1 kΩ gives slope −1/(1000 Ω) = −1 mA per volt, matching (0 − 10 mA)/(10 V − 0).',
          'Hence the slope is −1/R_C, set by the resistor alone: −1 mA per volt at 1 kΩ.',
        ],
        answer: 'slope = −1/R_C by algebra and by the two ends — −1 mA per volt for R_C = 1 kΩ; the supply sets the reach, the resistor sets the tilt',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod7F: Lesson = {
  id: 'mod-current-gains-in-a-transistor',
  number: '7.6',
  title: 'Current Gains in a Transistor',
  concepts: [
    'the current ledger I_E = I_B + I_C',
    'α = I_C/I_E, the share gain',
    'β = I_C/I_B, the multiple gain',
    'the bridge β = α/(1−α)',
    'the base-fraction ladder 49/99/199',
    'the CE output characteristics family',
    'the load line and the Q-point',
    'I_C(sat) = V_CC/R_C and V_CE(off) = V_CC',
  ],
  objectives: [
    'run the current ledger I_E = I_B + I_C from any two of the three currents, meter by meter',
    'compute α and β from one split and convert across the bridge in both directions',
    'climb the base-fraction ladder — 2% gives 49, 1% gives 99, 0.5% gives 199 — and dodge the 2%-of-I_C trap (50)',
    'read the CE output family: the saturation knee, the flat active region, the cutoff floor',
    'draw a load line from V_CC and R_C, place the Q-point (10 V and 1 kΩ rest at 6.0 V, 4.0 mA) and test its region',
  ],
  prerequisites: ['mod-three-configurations-of-a-transistor'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'],
  blocks: [...m7Fb1, ...m7Fb2, ...m7Fb3, ...m7Fb4, ...m7Fb5, ...m7Fb6, ...m7Fb7, ...m7Fb8],
}

export { lessonMod7F }

/* ==================================================================
/**
 * SEAT G — lesson 7.7 "Special Purpose Diodes" (id mod-special-purpose-diodes,
 * export lessonMod7G). EXAM-GAP LANE RUN 67 whole-chapter swarm, modern-physics
 * ch.7 'Semiconductor Devices', part file for the orchestrator to assemble
 * into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/GROUND.md
 * (the census of pin_check_mod7.py, 139/139 GREEN pre-prose) and recomputed by
 * docs/research/mod-ch07-wip/v-mod7G.ts (TOTAL: 51 pass, 0 fail) — the engine
 * wins over prose. The SEAT G register: the Zener series-resistor ledgers —
 * V_in = 12 V, V_z = 6.2 V at I_z = 20 mA gives R_s = 290 Ω (spare 5.8 V;
 * Zener bill 0.124 W, resistor bill 0.116 W, supply bill 0.24 W) and
 * V_z = 5.1 V gives R_s = 345 Ω (spare 6.9 V, bill 0.102 W); the load keeps
 * V_z (load grabs 10 mA, keeper keeps 10 mA); the sag case 12 → 11 V leaves
 * 16.55 mA with the output unmoved, the surge case 12 → 13 V on the 5.1 V rig
 * leaves 22.9 mA, output still parked; breakdown named qualitatively
 * (tunneling below about 5 V, avalanche above); the LED energy register
 * E(eV) = 1240/λ(nm) — red 660 nm → 1.8788 eV (3.01017e-19 J fresh), green
 * 550 → 2.2545 (a 1.2000 ratio, 20 percent over red), blue 470 → 2.6383
 * (ratio 1.4042553, about 1.40 × red), IR GaAs 940 → 1.3191; the red knee
 * ~1.9 V, whose wavelength read 1240/1.9 = 652.63 nm sits near 660; the
 * 1240 register is the rounding of hc/e = 1239.8419843 eV·nm, up 0.0127
 * percent (fresh 0.012745); photon heat scraps against the 7.1 Si gap
 * 1.12 eV: red 0.7588 eV, blue 1.5183 eV; the solar cell: forward-biased
 * generator with no bias supply, Si V_oc register ~0.62 V, and the series
 * ladder 0.62/1.24/1.86/2.48 V against the 1.9 V red knee (three cells
 * short, four clear); the photodiode: reverse-biased reader; the varactor:
 * reverse bias widens the depletion gap (7.2 register 0.42378 µm) so
 * capacitance falls; the 7.3 callbacks V_dc = 2/π = 0.6366197723 V_m
 * (register 0.63662) with ripple 0.48 full-wave and 1.21 half-wave.
 * Constants: e = 1.602176634e-19 C, h = 6.62607015e-34 J·s, c = 2.99792458e8
 * m/s (all exact).
 *
 * Quiz key [4,1,3,4,2] (probed FREE against the live shipped library).
 * Prerequisites: mod-pn-junction, mod-current-gains-in-a-transistor (both
 * WRITTEN). Sources: openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus, codata-2018.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the history registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat G palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Gpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, photons
  red: '#dc2626', // breakdown, warnings, the red LED rung
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Gfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Gr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7G SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m7Gsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Gtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Gpal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m7Gpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Gr(x)}" y="${m7Gr(y)}" font-family="${m7Gfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Gline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Gpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Gr(x1)}" y1="${m7Gr(y1)}" x2="${m7Gr(x2)}" y2="${m7Gr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Gdot = (x: number, y: number, color = m7Gpal.ink, r = 4): string =>
  `<circle cx="${m7Gr(x)}" cy="${m7Gr(y)}" r="${r}" fill="${color}"/>`

const m7Grect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 6): string =>
  `<rect x="${m7Gr(x)}" y="${m7Gr(y)}" width="${m7Gr(w)}" height="${m7Gr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Gpoly = (pts: string[], color: string, w = 2.4, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Garrow = (x1: number, y1: number, x2: number, y2: number, color = m7Gpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return m7Gline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Gr(x2)},${m7Gr(y2)} ${m7Gr(bx + px * 4.2)},${m7Gr(by + py * 4.2)} ${m7Gr(bx - px * 4.2)},${m7Gr(by - py * 4.2)}" fill="${color}"/>`
}

/* the horizontal diode symbol: anode left, cathode right, current → */
const m7GdiodeH = (cx: number, cy: number, s: number, color: string, zener = false): string => {
  const tri = `<polygon points="${m7Gr(cx - s)},${m7Gr(cy - 0.9 * s)} ${m7Gr(cx - s)},${m7Gr(cy + 0.9 * s)} ${m7Gr(cx + 0.7 * s)},${m7Gr(cy)}" fill="${color}" stroke="${color}" stroke-width="1.6"/>`
  const bar = m7Gline(cx + 0.7 * s, cy - 0.9 * s, cx + 0.7 * s, cy + 0.9 * s, color, 3)
  const bend = zener
    ? m7Gline(cx + 0.7 * s, cy - 0.9 * s, cx + 1.2 * s, cy - 0.55 * s, color, 3) +
      m7Gline(cx + 0.7 * s, cy + 0.9 * s, cx + 0.2 * s, cy + 0.55 * s, color, 3)
    : ''
  const wireL = m7Gline(cx - 1.7 * s, cy, cx - s, cy, color, 2.2)
  const wireR = m7Gline(cx + 0.7 * s, cy, cx + 1.7 * s, cy, color, 2.2)
  return wireL + tri + bar + bend + wireR
}

/* the vertical diode symbol: anode top, cathode bottom, current ↓ */
const m7GdiodeV = (cx: number, cy: number, s: number, color: string, zener = false): string => {
  const tri = `<polygon points="${m7Gr(cx - 0.9 * s)},${m7Gr(cy - s)} ${m7Gr(cx + 0.9 * s)},${m7Gr(cy - s)} ${m7Gr(cx)},${m7Gr(cy + 0.7 * s)}" fill="${color}" stroke="${color}" stroke-width="1.6"/>`
  const bar = m7Gline(cx - 0.9 * s, cy + 0.7 * s, cx + 0.9 * s, cy + 0.7 * s, color, 3)
  const bend = zener
    ? m7Gline(cx - 0.9 * s, cy + 0.7 * s, cx - 1.35 * s, cy + 1.2 * s, color, 3) +
      m7Gline(cx + 0.9 * s, cy + 0.7 * s, cx + 1.35 * s, cy + 1.2 * s, color, 3)
    : ''
  const wireT = m7Gline(cx, cy - 1.7 * s, cx, cy - s, color, 2.2)
  const wireB = m7Gline(cx, cy + 0.7 * s, cx, cy + 1.7 * s, color, 2.2)
  return wireT + tri + bar + bend + wireB
}

/* photon arrows: a small stack of orange arrows — in (to the junction) or out */
const m7Gphotons = (x1: number, y1: number, x2: number, y2: number, color = m7Gpal.orange): string =>
  m7Garrow(x1, y1, x2, y2, color, 2.4) +
  m7Garrow(x1 + 9, y1 - 11, x2 + 9, y2 - 11, color, 2.4)

/* battery: long line = +, short thick line = −, vertical wire through (x, y) */
const m7Gbat = (x: number, y: number): string =>
  m7Gline(x - 14, y - 6, x + 14, y - 6, m7Gpal.ink, 2.2) +
  m7Gline(x - 7, y + 4, x + 7, y + 4, m7Gpal.ink, 4) +
  m7Gline(x, y - 26, x, y - 6, m7Gpal.ink, 2.2) +
  m7Gline(x, y + 4, x, y + 26, m7Gpal.ink, 2.2)

/* resistor as a boxed part with the value printed inside */
const m7Gres = (x: number, y: number, w: number, h: number, label: string, color = m7Gpal.amber): string =>
  m7Grect(x, y, w, h, m7Gpal.panel2, color, 2) +
  m7Gtxt(x + w / 2, y + h / 2 + 4, label, 12, m7Gpal.ink)

/* ------------------------------------------------------------------ */
/* body figure F1 — the family portrait: one door, four jobs           */
/* ------------------------------------------------------------------ */
const m7Gfig1 = (): string => {
  const panels = [
    { x: 14, name: 'the Zener', fill: m7Gpal.panel, stroke: m7Gpal.green, zener: true, phIn: false, phOut: false, l1: 'reverse biased', l2: 'holds Vz steady', job: 'the voltage keeper' },
    { x: 199, name: 'the LED', fill: m7Gpal.panel2, stroke: m7Gpal.orange, zener: false, phIn: false, phOut: true, l1: 'forward biased', l2: 'current becomes light', job: 'the light maker' },
    { x: 384, name: 'the photodiode', fill: m7Gpal.panel2, stroke: m7Gpal.teal, zener: false, phIn: true, phOut: false, l1: 'reverse biased', l2: 'light becomes current', job: 'the light reader' },
    { x: 569, name: 'the solar cell', fill: m7Gpal.panel, stroke: m7Gpal.amber, zener: false, phIn: true, phOut: false, l1: 'forward biased', l2: 'light becomes power', job: 'the power plant' },
  ]
  const body: string[] = [m7Gtxt(370, 24, 'one junction, four jobs — the symbol tells you which', 14, m7Gpal.greenInk, 'middle', '700')]
  for (const p of panels) {
    const cx = p.x + 87
    body.push(m7Grect(p.x, 40, 174, 250, p.fill, p.stroke, 2))
    body.push(m7Gtxt(cx, 66, p.name, 14.5, m7Gpal.greenInk, 'middle', '700'))
    body.push(m7Gtxt(cx, 84, p.job, 12, m7Gpal.tealInk, 'middle', '600'))
    const sym = m7GdiodeH(cx - 8, 140, 17, p.stroke, p.zener)
    if (p.phOut) {
      body.push(m7Gphotons(cx + 26, 118, cx + 62, 84))
      body.push(m7Gphotons(cx + 26, 148, cx + 62, 114))
    }
    if (p.phIn) {
      body.push(m7Gphotons(cx - 58, 96, cx - 26, 124))
      body.push(m7Gphotons(cx - 58, 124, cx - 26, 152))
    }
    body.push(sym)
    body.push(m7Gtxt(cx, 196, p.l1, 12, m7Gpal.ink, 'middle', '700'))
    body.push(m7Gtxt(cx, 214, p.l2, 11.5, m7Gpal.ink, 'middle', '600'))
    body.push(m7Gtxt(cx, 244, p.zener ? 'the bent bar marks the keeper' : (p.phOut ? 'arrows leave: light exits' : 'arrows arrive: light enters'), 11, m7Gpal.tealInk, 'middle', '600'))
    body.push(m7Gtxt(cx, 262, 'same door, new job', 11, m7Gpal.amber, 'middle', '600'))
  }
  return m7Gsvg(752, 310, 'the diode family portrait: the Zener keeper, the LED light maker, the photodiode light reader and the solar cell power plant, drawn as four symbol panels', body)
}

/* ------------------------------------------------------------------ */
/* body figure F2 — the Zener V-I curve: whisper, cliff, shelf         */
/* ------------------------------------------------------------------ */
const m7Gfig2 = (): string => {
  const X = (v: number): number => 370 + v * 40   // V → px
  const Y = (i: number): number => 220 - i * 6    // mA → px
  const body: string[] = []
  // faint gridlines
  for (const v of [-8, -6, -4, -2, 0, 2]) body.push(m7Gline(X(v), 30, X(v), 410, m7Gpal.grid, 1.2, '4 7'))
  for (const i of [-30, -20, -10, 10, 20, 30]) body.push(m7Gline(40, Y(i), 460, Y(i), m7Gpal.grid, 1.2, '4 7'))
  // axes
  body.push(m7Garrow(46, 220, 472, 220, m7Gpal.ink, 2.4))
  body.push(m7Garrow(370, 414, 370, 34, m7Gpal.ink, 2.4))
  body.push(m7Gtxt(468, 240, 'V (volts)', 12.5, m7Gpal.ink, 'end', '700'))
  body.push(m7Gtxt(384, 46, 'I (mA)', 12.5, m7Gpal.ink, 'start', '700'))
  // forward branch: knee at 0.7 V
  body.push(m7Gpoly(['370,220', '386,214', '394,196', '398,160', '402,112', '406,64'], m7Gpal.green, 3))
  body.push(m7Gdot(X(0.7), Y(10), m7Gpal.green, 3.5))
  body.push(m7Gtxt(X(0.7), 246, '0.7 V', 11.5, m7Gpal.greenInk, 'middle', '700'))
  body.push(m7Gtxt(430, 120, 'forward: the door opens', 11.5, m7Gpal.greenInk, 'middle', '600'))
  // reverse branch: whisper then the cliff at −6.2 V
  body.push(m7Gpoly(['350,221', '250,222', '160,223', '138,224', '124,250', '120,340', '117,396'], m7Gpal.red, 3))
  body.push(m7Gdot(120, 340, m7Gpal.red, 4.5))
  body.push(m7Gline(120, 340, 120, 220, m7Gpal.red, 1.6, '5 5'))
  body.push(m7Gtxt(120, 246, '−6.2 V', 11.5, m7Gpal.red, 'middle', '700'))
  body.push(m7Gtxt(240, 180, 'reverse: a whisper flows', 11.5, m7Gpal.tealInk, 'middle', '600'))
  body.push(m7Gtxt(214, 330, 'breakdown: the cliff at Vz', 12, m7Gpal.red, 'middle', '700'))
  body.push(m7Gtxt(228, 356, 'the keeper zone', 11.5, m7Gpal.red, 'middle', '600'))
  body.push(m7Gtxt(150, 384, 'operating point: 20 mA parked on the cliff edge', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(255, 430, 'the sharp knee IS the feature: voltage stays, current swings', 12, m7Gpal.greenInk, 'middle', '700'))
  return m7Gsvg(500, 450, 'the Zener V-I curve: forward knee at 0.7 volts, reverse whisper, then a sharp breakdown cliff at minus 6.2 volts where 20 milliamperes of keeper current parks', body)
}

/* ------------------------------------------------------------------ */
/* body figure F3 — the LED color-energy ladder                        */
/* ------------------------------------------------------------------ */
const m7Gfig3 = (): string => {
  const base = 330
  const bars = [
    { cx: 150, eV: 1.3191, h: 125, fill: m7Gpal.amber, name: 'IR 940 nm', job: 'the remote beam' },
    { cx: 320, eV: 1.8788, h: 178, fill: m7Gpal.red, name: 'red 660 nm', job: 'the classic light' },
    { cx: 490, eV: 2.2545, h: 214, fill: m7Gpal.green, name: 'green 550 nm', job: 'screens and panels' },
    { cx: 660, eV: 2.6383, h: 251, fill: m7Gpal.tealInk, name: 'blue 470 nm', job: 'the white mix' },
  ]
  const body: string[] = [
    m7Gtxt(370, 26, 'the LED ladder: shorter wavelength, fatter energy packets', 14, m7Gpal.greenInk, 'middle', '700'),
    m7Gline(60, 140, 60, base, m7Gpal.ink, 2.2),
    m7Garrow(60, 140, 60, 116, m7Gpal.ink, 2.2),
    m7Gtxt(66, 106, 'photon energy (eV)', 12, m7Gpal.ink, 'start', '700'),
    m7Gline(60, base, 712, base, m7Gpal.ink, 2.4),
    m7Gline(60, base - 95, 712, base - 95, m7Gpal.grid, 1.2, '4 7'),
    m7Gtxt(54, base - 91, '1', 11, m7Gpal.tealInk, 'end', '600'),
    m7Gline(60, base - 190, 712, base - 190, m7Gpal.grid, 1.2, '4 7'),
    m7Gtxt(54, base - 186, '2', 11, m7Gpal.tealInk, 'end', '600'),
  ]
  for (const b of bars) {
    body.push(m7Grect(b.cx - 42, base - b.h, 84, b.h, b.fill, b.fill, 1.2, 4))
    body.push(m7Gtxt(b.cx, base - b.h - 10, `${b.eV.toFixed(4)} eV`, 13, m7Gpal.orange, 'middle', '700'))
    body.push(m7Gtxt(b.cx, base + 20, b.name, 12.5, m7Gpal.ink, 'middle', '700'))
    body.push(m7Gtxt(b.cx, base + 38, b.job, 11, m7Gpal.tealInk, 'middle', '600'))
  }
  body.push(m7Gtxt(370, 386, 'the knee voltage of each LED ≈ its photon energy in eV — the fee is the packet', 12, m7Gpal.greenInk, 'middle', '700'))
  return m7Gsvg(740, 396, 'the LED color energy ladder: infrared 940 nm at 1.3191 eV, red 660 nm at 1.8788 eV, green 550 nm at 2.2545 eV, blue 470 nm at 2.6383 eV, drawn as rising bars', body)
}

/* ------------------------------------------------------------------ */
/* body figure F4 — the photodiode reader vs the solar cell generator  */
/* ------------------------------------------------------------------ */
const m7Gfig4 = (): string => {
  const body: string[] = [
    m7Gtxt(370, 24, 'same junction, opposite wiring: the reader buys its bias, the generator makes its own', 13.5, m7Gpal.greenInk, 'middle', '700'),
    m7Grect(12, 40, 348, 252, m7Gpal.panel, m7Gpal.teal, 2),
    m7Grect(380, 40, 348, 252, m7Gpal.panel2, m7Gpal.amber, 2),
    m7Gtxt(186, 66, 'the photodiode — light reader', 14, m7Gpal.tealInk, 'middle', '700'),
    m7Gtxt(554, 66, 'the solar cell — power plant', 14, m7Gpal.amber, 'middle', '700'),
  ]
  // left: photodiode, reverse battery on the left wire
  body.push(m7Gline(40, 170, 76, 170, m7Gpal.ink, 2.2))
  body.push(m7Gbat(90, 170))
  body.push(m7Gline(104, 170, 122, 170, m7Gpal.ink, 2.2))
  body.push(m7GdiodeH(160, 170, 16, m7Gpal.teal))
  body.push(m7Gline(198, 170, 330, 170, m7Gpal.ink, 2.2))
  body.push(m7Gphotons(120, 96, 152, 138))
  body.push(m7Gtxt(150, 108, 'light in', 11.5, m7Gpal.orange, 'start', '700'))
  body.push(m7Gtxt(96, 206, 'reverse bias battery', 11.5, m7Gpal.ink, 'middle', '700'))
  body.push(m7Gtxt(186, 236, 'wired in reverse: a wide, swept', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(186, 254, 'waiting room counts each pair', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(186, 276, 'you supply the bias, light supplies the carriers', 11, m7Gpal.tealInk, 'middle', '600'))
  // right: solar cell, no battery, a load box
  body.push(m7Gline(410, 170, 514, 170, m7Gpal.ink, 2.2))
  body.push(m7GdiodeH(552, 170, 16, m7Gpal.amber))
  body.push(m7Gline(590, 170, 608, 170, m7Gpal.ink, 2.2))
  body.push(m7Gres(608, 152, 62, 36, 'lamp'))
  body.push(m7Gline(670, 170, 700, 170, m7Gpal.ink, 2.2))
  body.push(m7Gline(700, 170, 700, 258, m7Gpal.ink, 2.2))
  body.push(m7Gline(410, 258, 700, 258, m7Gpal.ink, 2.2))
  body.push(m7Gline(410, 258, 410, 170, m7Gpal.ink, 2.2))
  body.push(m7Gphotons(486, 96, 518, 138))
  body.push(m7Gtxt(516, 108, 'light in', 11.5, m7Gpal.orange, 'start', '700'))
  body.push(m7Gtxt(554, 206, 'NO bias supply anywhere', 11.5, m7Gpal.ink, 'middle', '700'))
  body.push(m7Gtxt(554, 236, 'light drags its own junction', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(554, 254, 'forward and pumps the load', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(554, 276, 'silicon open circuit voltage ≈ 0.62 V', 11, m7Gpal.amber, 'middle', '600'))
  return m7Gsvg(740, 306, 'the photodiode wired in reverse with a bias battery as the light reader, beside the solar cell with no battery at all as the forward biased generator feeding a lamp', body)
}

/* ------------------------------------------------------------------ */
/* solution figure S1 — the 290 Ω regulator rig (exercise L2 #1)       */
/* ------------------------------------------------------------------ */
const m7Gsfig1 = (): string => {
  const body: string[] = [
    m7Gtxt(320, 26, 'the register rig: 12 V in, Rs pays the spare, the keeper parks on its knee', 13, m7Gpal.greenInk, 'middle', '700'),
    // top rail with the series resistor
    m7Gline(84, 70, 150, 70, m7Gpal.ink, 2.2),
    m7Gres(150, 52, 130, 36, 'Rs = 290 Ω'),
    m7Gline(280, 70, 470, 70, m7Gpal.ink, 2.2),
    m7Garrow(300, 56, 380, 56, m7Gpal.orange, 2.4),
    m7Gtxt(340, 44, 'I = 20 mA', 12, m7Gpal.orange, 'middle', '700'),
    // right rail down, the Zener across the output
    m7Gline(470, 70, 470, 116, m7Gpal.ink, 2.2),
    m7Gline(470, 214, 470, 258, m7Gpal.ink, 2.2),
    m7GdiodeV(470, 166, 17, m7Gpal.red, true),
    m7Gtxt(516, 130, 'Vz = 6.2 V', 12.5, m7Gpal.red, 'start', '700'),
    m7Gtxt(516, 148, 'reverse biased', 11.5, m7Gpal.ink, 'start', '600'),
    m7Gtxt(516, 166, 'the keeper', 11.5, m7Gpal.ink, 'start', '600'),
    // the load branch (open in this ledger) + output label
    m7Gline(470, 150, 560, 150, m7Gpal.ink, 2.2, '5 5'),
    m7Gtxt(566, 154, 'output: 6.2 V steady', 12, m7Gpal.greenInk, 'start', '700'),
    // bottom rail back to the battery
    m7Gline(84, 258, 470, 258, m7Gpal.ink, 2.2),
    m7Gline(84, 70, 84, 130, m7Gpal.ink, 2.2),
    m7Gbat(84, 170),
    m7Gtxt(84, 216, '+ 12 V', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gline(84, 196, 84, 258, m7Gpal.ink, 2.2),
    m7Gtxt(320, 292, '5.8 V of the 12 V is spare — Rs swallows it at 20 mA', 12, m7Gpal.tealInk, 'middle', '700'),
  ]
  return m7Gsvg(660, 312, 'a 12 volt supply feeding a 290 ohm series resistor into a 6.2 volt Zener in reverse bias with 20 milliamperes of keeper current and a 6.2 volt output', body)
}

/* ------------------------------------------------------------------ */
/* solution figure S2 — ripple in, flat Vz out (exercise L5 #2)        */
/* ------------------------------------------------------------------ */
const m7Gsfig2 = (): string => {
  const wave: string[] = []
  for (let i = 0; i <= 24; i++) {
    const x = 60 + i * 22
    const y = 92 - 22 * Math.sin((i * Math.PI) / 6)
    wave.push(`${m7Gr(x)},${m7Gr(y)}`)
  }
  const body: string[] = [
    m7Gtxt(320, 26, 'one stage apart: the rectifier hands over humps, the Zener hands over a shelf', 13, m7Gpal.greenInk, 'middle', '700'),
    m7Gtxt(70, 56, 'the 7.3 rectifier output: ripple 0.48 rides every hump (the half wave was 1.21)', 11.5, m7Gpal.tealInk, 'start', '600'),
    m7Gpoly(wave, m7Gpal.amber, 2.8),
    m7Gline(60, 92, 588, 92, m7Gpal.amber, 1.6, '5 5'),
    m7Gtxt(600, 96, 'Vdc = 0.63662 Vm', 11.5, m7Gpal.amber, 'start', '700'),
    m7Garrow(300, 130, 300, 176, m7Gpal.green, 3),
    m7Gtxt(316, 158, 'through the Zener stage', 12, m7Gpal.greenInk, 'start', '700'),
    m7Gline(60, 232, 588, 232, m7Gpal.red, 3),
    m7Gtxt(70, 210, 'the Zener output: flat at Vz — the humps are eaten as keeper current', 11.5, m7Gpal.red, 'start', '600'),
    m7Gtxt(600, 236, 'Vz', 12.5, m7Gpal.red, 'start', '700'),
    m7Gtxt(320, 286, 'ripple 0.48 in, a flat line out: the cliff edge is the shelf the load stands on', 12, m7Gpal.tealInk, 'middle', '700'),
  ]
  return m7Gsvg(740, 304, 'the wavy full wave rectifier output with 0.48 ripple above, and below it the flat Zener regulated line held at Vz', body)
}

/* ------------------------------------------------------------------ */
/* solution figure S3 — the hc bridge to 1240 (exercise L6 #1)         */
/* ------------------------------------------------------------------ */
const m7Gsfig3 = (): string => {
  const body: string[] = [
    m7Gtxt(360, 26, 'the bridge from constants to the register, three hops', 13, m7Gpal.greenInk, 'middle', '700'),
    m7Grect(18, 70, 196, 96, m7Gpal.panel, m7Gpal.teal, 2),
    m7Gtxt(116, 100, '1. multiply h by c', 12, m7Gpal.tealInk, 'middle', '700'),
    m7Gtxt(116, 124, 'hc = 1.9864 × 10⁻²⁵', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gtxt(116, 146, 'in J·m per photon', 11.5, m7Gpal.ink, 'middle', '600'),
    m7Garrow(222, 118, 262, 118, m7Gpal.orange, 2.6),
    m7Grect(266, 70, 196, 96, m7Gpal.panel2, m7Gpal.amber, 2),
    m7Gtxt(364, 100, '2. divide by e, count nm', 12, m7Gpal.amber, 'middle', '700'),
    m7Gtxt(364, 124, 'hc/e = 1239.8419843', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gtxt(364, 146, 'in eV·nm', 11.5, m7Gpal.ink, 'middle', '600'),
    m7Garrow(470, 118, 510, 118, m7Gpal.orange, 2.6),
    m7Grect(514, 70, 208, 96, m7Gpal.panel, m7Gpal.green, 2),
    m7Gtxt(618, 100, '3. the register rounds', 12, m7Gpal.greenInk, 'middle', '700'),
    m7Gtxt(618, 124, 'E(eV) = 1240/λ(nm)', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gtxt(618, 146, 'up about 0.0127 percent', 11.5, m7Gpal.ink, 'middle', '600'),
    m7Gtxt(360, 226, 'and the ladder reads true: 660 → 1.8788, 550 → 2.2545, 470 → 2.6383, 940 → 1.3191', 12, m7Gpal.tealInk, 'middle', '700'),
    m7Gtxt(360, 254, 'four rungs, one bridge, no invented digit', 11.5, m7Gpal.amber, 'middle', '600'),
  ]
  return m7Gsvg(740, 286, 'three box bridge from hc equals 1.9864 times ten to the minus 25 joule metres, through dividing by the electron charge to 1239.8419843 electron volt nanometres, to the rounded 1240 register', body)
}

/* ------------------------------------------------------------------ */
/* BLOCKS A — the family portrait + the Zener section                  */
/* ------------------------------------------------------------------ */
const m7GblocksA: Block[] = [
  { kind: 'heading', text: 'One door, four jobs — the special purpose family' },
  { kind: 'para', text: 'Your house has one front door, yet it hosts many jobs. The mail carrier comes through it to deliver. A friend comes through it to play. A pizza arrives through it to be eaten. Nobody builds a new door for each guest. The p-n junction you met in 7.2 is exactly that door — one little sandwich of doped silicon, one built-in field, one junction. This lesson watches the same door do four different jobs, and each job gets its own name: the Zener, the LED, the photodiode, and the solar cell, with the varactor waiting quietly in the tuning shelf.' },
  { kind: 'para', text: 'Here is the plan in one breath. The Zener is the voltage keeper: run it in reverse, past breakdown, and it holds the output steady. The LED is the light maker: run it forward, and every electron that crosses pays for a packet of light. The photodiode is the light reader: run it in reverse and let light make the current. The solar cell is the power plant: give it light instead of a battery, and it drives your load by itself. Same junction, same physics — the only new decision is which way you wire it and how hard you dope it.' },
  { kind: 'figure', caption: 'The family portrait: four panels, one shared p-n junction. Arrows leaving mean light is made; arrows arriving mean light is read; the bent cathode bar is the Zener hook.', svg: m7Gfig1() },
  { kind: 'para', text: 'Read the portrait like a badge chart. The plain triangle-and-bar is the basic diode you already own. The Zener adds a bent bar at the cathode — the little Z-shaped hook that says "I work backwards on purpose". The LED and the photodiode both carry arrows: arrows leaving the junction mean the part makes light, arrows arriving mean the part eats light. The solar cell is the photodiode grown fat and generous — same symbol idea, opposite economics. Once you can read the arrows, you can identify every member of this family in a circuit diagram at a glance.' },
  { kind: 'para', text: 'Why does this lesson exist at all, when 7.3 already built rectifiers? Because a rectifier is the family\'s most boring member. It opens the door forward and slams it in reverse, and that is all. The exam register — JEE Main and NEET both — loves the other members, because each one turns bias from a nuisance into a feature. The questions are short: compute one resistor, read one energy, match one device to one bias. Two formulas carry nearly every mark, and we will earn both of them from the physics, not from memory.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the special purpose diode', text: 'A special purpose diode is said to be a p-n junction diode that is engineered — in its doping, its geometry and its operating bias — to perform one named job beyond simple rectification: the Zener regulates voltage in reverse breakdown, the LED emits light under forward bias, the photodiode detects light under reverse bias, and the solar cell generates power from light with no bias supply at all. In five-year-old words: it is the same door with a new job written on it — one door, and four name tags.' },
  { kind: 'para', text: 'Keep one thread in your pocket for the whole lesson: bias decides the job. Forward bias pushes carriers across. Reverse bias clears a wide empty zone and waits. Breakdown in reverse is usually a failure — except for the Zener, where it is the whole point. Light arriving can either be counted (the photodiode) or harvested (the solar cell). Every paragraph below is just this thread tied around one new member.' },

  { kind: 'heading', text: 'The Zener — the voltage keeper' },
  { kind: 'para', text: 'Picture a garden hose feeding a delicate sprinkler. The supply pressure wanders all day — the pump upstream grumbles, neighbors open their taps — but the sprinkler wants one steady pressure or it floods. So you fit a relief valve that opens at exactly the right pressure and dumps every extra drop. The Zener diode is that relief valve for voltage. A 12 V supply feeds a gadget that wants exactly 6.2 V; you fit a Zener across the gadget, and it quietly drinks whatever the supply has to spare.' },
  { kind: 'para', text: 'Formally: a Zener diode is said to be REGULATING if it operates in reverse bias at the breakdown knee, where the voltage across it stays pinned at $V_{Z}$ while large changes in current cost only tiny changes in voltage. In 7.2 the diode equation promised that reverse current would be a useless whisper of size $I_{0}$. The Zener engineers its doping so that the whisper becomes a controlled flood at a chosen voltage — and that flood is the feature. Textbooks name two breakdown registers, qualitatively: below about 5 V of Zener voltage, the field across the thin depletion layer is so fierce that electrons tunnel straight through the gap; above that, carriers smash into atoms and multiply in an avalanche relay. Both switch on steeply, which is why the knee is a cliff.' },
  { kind: 'para', text: 'And a cliff is a shelf. Look at the curve below: the forward side is the ordinary 0.7 V door from 7.2. The reverse side starts as a whisper, then plunges at $V_{Z}$. The operating point sits on the cliff edge, and the keeper current may wander up or down that cliff by tens of milliamps while the voltage across the junction barely moves. That is the whole business model: the load gets a steady $V_{Z}$, and the Zener quietly absorbs every wobble as current instead of voltage.' },
  { kind: 'figure', caption: 'The Zener V-I curve. Forward: the ordinary 0.7 V door. Reverse: a whisper, then the sharp cliff at Vz — with the operating point parked at 20 mA. Sharpness is not decoration; it is the regulation.', svg: m7Gfig2() },
  { kind: 'para', text: 'Now the bookkeeping. Between the supply and the keeper sits one humble series resistor, and it does the boring, noble work: it pays the difference between what the supply offers and what the load demands, and it sets how much current the whole rig drinks. Name the spare volts, hand them to Ohm, and the resistor value falls out. The derivation below is three lines of arithmetic that you will reuse for every Zener question the exam ever asks.' },
  { kind: 'derivation', title: 'The series-resistor ledger', statement: 'A supply $V_{in}$ feeds a load that must hold $V_{Z}$, with the Zener parked on its knee at keeper current $I_{Z}$. The series resistor $R_{s}$ must swallow the spare voltage while passing exactly the keeper current. Derive $R_{s}$, then plug the two register rigs: $V_{in} = 12$ V with $V_{Z} = 6.2$ V and with $V_{Z} = 5.1$ V, both at $I_{Z} = 20$ mA.', steps: [
    { label: 'Name the spare volts', formula: 'V_{Rs} = V_{in} - V_{Z}', explanation: 'The load holds Vz, so the resistor alone pays whatever is left between supply and load. At the 6.2 V rig that spare is 12 − 6.2 = 5.8 V; at the 5.1 V rig it is 12 − 5.1 = 6.9 V.' },
    { label: 'Ohm turns the spare volts into the current', formula: 'I_{Z} = \\frac{V_{Rs}}{R_{s}}', explanation: 'The same current runs through resistor and keeper — they sit in series. Choose the resistor so that this current is exactly the keeper current Iz the knee demands: 20 mA in our register.' },
    { label: 'Solve for the one unknown part', formula: 'R_{s} = \\frac{V_{in} - V_{Z}}{I_{Z}}', explanation: 'One algebraic flip and the design formula stands: spare volts over keeper amps. Every Zener regulator question is this one line wearing a costume.' },
    { label: 'Plug the two register rigs', formula: 'R_{s} = \\frac{12 - 6.2}{0.02\\ \\text{A}} = 290\\ \\Omega, \\qquad R_{s} = \\frac{12 - 5.1}{0.02\\ \\text{A}} = 345\\ \\Omega', explanation: 'The engine recomputes both: 5.8/0.02 = 290 Ω exactly, and 6.9/0.02 = 345 Ω exactly. The 5.1 V rig carries the bigger spare, so it needs the bigger resistor.' },
  ], result: '$R_{s} = (V_{in} - V_{Z})/I_{Z}$ — spare volts over keeper amps: 290 Ω for the 6.2 V keeper, 345 Ω for the 5.1 V keeper.' },
  { kind: 'example', title: 'The register rig: 12 V in, 6.2 V out, 20 mA on the knee', steps: [
    'The load wants 6.2 V; the supply offers 12 V; so the series resistor must swallow the spare 5.8 V — no other part will.',
    'The keeper current is pinned at 20 mA, so Ohm hands over Rs = 5.8/0.02 = 290 Ω — the register value, engine-checked.',
    'Now check the shelf: the operating point sits on the knee, so the load holds 6.2 V even while the current wanders a little either way.',
    'And the power bills: the Zener burns P = 6.2 × 0.02 = 0.124 W, the resistor burns 5.8 × 0.02 = 0.116 W, and together they make the supply pay 12 × 0.02 = 0.24 W — the ledger closes exactly.',
  ], answer: 'Rs = 290 Ω; output 6.2 V steady; the bills are 0.124 W in the Zener, 0.116 W in the resistor, 0.24 W from the supply' },
  { kind: 'para', text: 'The second register is the same recipe with a lower knee: keep the 12 V supply, ask for 5.1 V, and the spare grows to 6.9 V, so $R_{s} = 6.9/0.02 = 345$ Ω. Notice what did NOT change: the current. The keeper still drinks 20 mA; only the voltage split moved. And the Zener\'s own bill drops to 5.1 × 0.02 = 0.102 W, because a lower knee burns fewer watts at the same current. Two rigs, one formula, zero new ideas — that is the mark of a good ledger.' },
  { kind: 'para', text: 'Now watch the keeper work when the supply itself misbehaves. Let the input sag from 12 V to 11 V: the resistor now pays only 4.8 V, so the current falls to 4.8/290 = 16.55 mA — but the load still reads 6.2 V, because the operating point just slid a little way down the same cliff. Let the 5.1 V rig surge from 12 V to 13 V instead: the resistor pays 7.9 V and the current climbs to 7.9/345 = 22.9 mA, all of it INTO the Zener, while the output stays parked at 5.1 V. The current absorbs the news so the voltage does not have to.' },
  { kind: 'para', text: 'One more honest note before we leave the rig: the Zener does not erase ripple the way a magic box would. It clamps it. In 7.3 the capacitor filter left ripple riding on the dc; the Zener stage takes that wobbling output and eats the humps as keeper current, handing the load a flat knee voltage. We will quote the exact 7.3 registers in the exam corner — and in one exercise below, the two stages meet on the same graph.' },
  { kind: 'callout', tone: 'warn', title: 'The forward trap and the power bill', text: 'Two classic mark-losers. First, the trap: a Zener is wired in REVERSE for regulation — students who wire it forward get a plain 0.7 V diode and a very hot circuit. Second, the bill: the keeper burns real power, P = Vz × Iz — 0.124 W at the 6.2 V rig and 0.102 W at the 5.1 V rig. Pick a part comfortably above that rating, and remember the resistor burns its share too (0.116 W in the 290 Ω part). A ledger that forgets the resistor\'s bill is not a ledger.' },
]

/* ------------------------------------------------------------------ */
/* BLOCKS B — the LED, the photodiode + solar cell, the varactor,      */
/* the exam corner, terms, formula cards                               */
/* ------------------------------------------------------------------ */
const m7GblocksB: Block[] = [
  { kind: 'heading', text: 'The LED — the light maker' },
  { kind: 'para', text: 'Picture a toll booth on the junction bridge. Every electron that wants to cross must pay a toll, and the toll is not money — it is energy, paid in one exact packet. Pay less than the packet price and the gate stays shut: the LED sits dark. Pay the full price and the electron crosses, drops the packet into the junction, and the packet flies out as light. That packet is called a photon — the smallest possible piece of light — and its size is measured in electron volts, where one eV is the energy an electron gains crossing one volt. The LED is simply a p-n junction priced in photons.' },
  { kind: 'para', text: 'Formally: a light emitting diode is said to be EMITTING when forward bias drives electrons across the junction, and each recombination releases one photon whose energy equals the band gap of the material. The red LED register puts its turn-on knee near 1.9 V — and now you can see why: each red photon carries 1.8788 eV, so the electrons must arrive with about 1.9 volts worth of push before any crossing pays off. Under the knee, no crossing, no glow; over the knee, more current, more electrons, more light — but always the same color, because the packet size never changes.' },
  { kind: 'equation', latex: 'E_{\\text{ph}}(\\text{eV}) = \\frac{h c}{e\\,\\lambda} = \\frac{1240}{\\lambda(\\text{nm})}', note: 'the photon-energy register: divide 1240 by the wavelength in nanometres and the energy in eV falls out. The 1240 is the rounding of hc/e = 1239.8419843 eV·nm — up about 0.0127 percent, engine-checked.' },
  { kind: 'para', text: 'One number, one division, and the whole color ladder unfolds. Green light at 550 nm carries 1240/550 = 2.2545 eV — about 20 percent more than the red packet, because the wave is 110 nm shorter. Blue at 470 nm carries 1240/470 = 2.6383 eV, about 1.40 times the red packet and the fattest fee in the visible family. And the infrared beam of a TV remote, 940 nm from a gallium arsenide chip, carries just 1240/940 = 1.3191 eV — the thinnest packet in the family, and the one your eye cannot gather at all.' },
  { kind: 'table', caption: 'the LED register: one division per rung, all four engine-checked', head: ['rung', 'wavelength λ (nm)', 'photon energy E (eV)', 'where you meet it'], rows: [
    ['infrared (GaAs)', '940', '1.3191', 'TV remote beams, sensor gates'],
    ['red', '660', '1.8788', 'indicator lamps, the classic hobby LED'],
    ['green', '550', '2.2545', 'traffic lights, phone screens'],
    ['blue', '470', '2.6383', 'white LED mixes, Blu ray pickups'],
  ] },
  { kind: 'figure', caption: 'The LED ladder as bars: infrared, red, green, blue. Each bar height is the photon energy the register reads; each LED knee voltage sits near its own bar. Shorter wavelength, fatter packet.', svg: m7Gfig3() },
  { kind: 'para', text: 'The ladder explains a piece of history without any dates: blue LEDs arrived decades after red ones, because 2.6383 eV packets demand a much wider band gap crystal, and growing wide-gap crystals cleanly is genuinely hard. The knee voltage also gives you a party trick: read the knee, read the color. The red knee near 1.9 V converts back to a wavelength of 1240/1.9 = 652.63 nm — right next to the red rung at 660 nm. The fee in volts is the packet in electron volts; the two scales are the same story told twice.' },
  { kind: 'para', text: 'One honesty beat about size. The red packet is 1.8788 eV, which converts to 1.8788 × 1.602176634e-19 = about 3.01e-19 J. That is less than a billionth of a billionth of a billionth of a joule — a single packet would light nothing you could see. Brightness comes from crowds: a dim indicator streams roughly a quadrillion packets per second. The register works because the arithmetic is per packet, and the crowds are astronomically large.' },
  { kind: 'callout', tone: 'insight', title: 'One number runs the whole ladder', text: 'E(eV) = 1240/λ(nm) is the most reusable line in this lesson. It is not a magic constant: it is hc/e = 1239.8419843 eV·nm rounded to 1240, an error of about 0.0127 percent. Exams quote the register, so quote the register back — 1.8788, 2.2545, 2.6383, 1.3191 — and know that underneath it stands the exact photon law E = hc/λ with every constant exact.' },

  { kind: 'heading', text: 'The photodiode and the solar cell — the light reader and the power plant' },
  { kind: 'para', text: 'Two household gadgets, same morning. A video doorbell wakes the instant someone walks up, though it has no light switch. A garden lamp charges all day in the sun and glows all night, though nobody ever put a battery of bias in it. Both are our junction again — but now light is the main character. One member is built to COUNT light; the other is built to HARVEST it. The difference between them is a single wiring decision, and getting that decision straight is a guaranteed exam point.' },
  { kind: 'para', text: 'The photodiode is the reader. It sits in REVERSE bias — the same quiet, blocked direction the rectifier refused — and that is the trick. Reverse bias widens the depletion layer into a wide, empty, swept waiting room: no free carriers inside, but a strong built-in field across it. When a photon arrives and carries more than the band gap, it knocks an electron out of a bond and makes an electron-hole pair on the spot. The field sweeps both away instantly, a tiny current pulses through the circuit, and the meter reads the light. More photons, more pairs, more current — the reader is a counter, and a fast one, because the sweep is built in.' },
  { kind: 'figure', caption: 'The reader buys its bias: the photodiode in reverse, waiting room swept clean, counting pairs. The generator makes its own: the solar cell with no battery anywhere, dragging its own junction forward and pumping a lamp.', svg: m7Gfig4() },
  { kind: 'para', text: 'The solar cell is the generator, and here is the surprise worth underlining twice: it runs its junction FORWARD biased — with no bias supply at all. The light itself does the wiring. Absorbed photons make pairs exactly as in the reader; the built-in field separates them; and the separated charge piles up until it pushes the junction forward by itself. That self-made forward push is the voltage the cell delivers. The open-circuit voltage — the read with no load attached — is the register: about 0.62 V for silicon, the textbook V_oc figure. Connect a load and the same physics keeps pushing current through it: light in, power out, no battery ever.' },
  { kind: 'para', text: 'Now the energy honesty, using the 7.1 register for silicon\'s band gap: 1.12 eV. A photon must carry at least that much to make a pair at all — anything redder passes through unnoticed. And a photon carrying more than 1.12 eV cannot keep the whole sum: the gap drinks its 1.12 eV and the excess scatters as heat. The red 660 nm packet carries 1.8788 eV, so 1.8788 − 1.12 = 0.7588 eV is heat before the cell even starts spending on wires. The blue 470 nm packet, at 2.6383 eV, scraps 2.6383 − 1.12 = 1.5183 eV. Harvesting light means paying the gap toll first — that is the honest bookkeeping every solar panel lives with.' },
  { kind: 'example', title: 'The solar ladder: waking a red LED', steps: [
    'One silicon cell offers its 0.62 V open-circuit register; the red LED charges its 1.9 V knee. One cell alone: 0.62 V — far under the fee, the LED stays dark.',
    'Two cells in series: 2 × 0.62 = 1.24 V. Still under. Three cells: 3 × 0.62 = 1.86 V — heartbreakingly close, and still dark.',
    'Four cells: 4 × 0.62 = 2.48 V. The knee is cleared, current flows, and the red LED glows.',
    'The moral: a solar cell is a 0.62 V ticket booth; the LED charges 1.9 V admission — and series connection is how small tickets add up.',
  ], answer: 'four 0.62 V cells in series make 2.48 V and clear the 1.9 V red knee; three cells reach only 1.86 V and cannot' },
  { kind: 'callout', tone: 'insight', title: 'Reader versus generator — bias is the whole difference', text: 'Same junction, opposite economics. The photodiode waits in reverse bias, sweeping light-made pairs with a field YOU supplied — it is a meter. The solar cell runs forward with a bias the LIGHT supplied — it is a pump. If an exam question hands you a diode in the dark and asks its job, ask first: who paid the bias? The answer to that is the answer to the question.' },

  { kind: 'heading', text: 'The varactor — the capacitance knob' },
  { kind: 'para', text: 'Back in 7.2 we measured the depletion layer of an unbiased, symmetric junction: 0.42378 µm wide, half on each side. Then we watched reverse bias stretch that empty layer — the more reverse voltage, the wider the gap. Here is the pay-off nobody mentions until now: that empty layer is an insulator sandwiched between two conducting regions. Two conductors, an insulator between them — that is a capacitor. The p-n junction has been a capacitor all along, and reverse bias is its control knob.' },
  { kind: 'para', text: 'The capacitance follows the capacitor law: widen the insulating gap and the capacitance falls. So growing the reverse bias makes the varactor\'s capacitance SHRINK — the knob turns one way only, and the exam loves exactly that direction: more reverse bias, wider layer, smaller C. A varactor — the name is short for variable reactor — is therefore a voltage-controlled capacitor: a tuning part with no moving plates, no scratchy slider, no wear. Turn a voltage, retune a radio station. That is the whole survey: named, understood, one direction to remember.' },
  { kind: 'para', text: 'And with the varactor, the family secret is fully exposed. Every member we met is one p-n junction wearing a different bias and a different doping recipe. The Zener is reverse bias at the breakdown cliff. The photodiode is reverse bias in the quiet zone below it. The varactor is reverse bias with capacitance on your mind. The LED is forward bias priced in photons. The solar cell is forward bias powered by light. Learn the bias, and the job names itself.' },

  { kind: 'heading', text: 'The exam corner and the chapter door' },
  { kind: 'para', text: 'The exam register for this lesson is delightfully small. JEE Main and NEET ask four kinds of question: compute a series resistor (the 290 Ω and 345 Ω ledgers), read a photon energy (the 1240/λ division), match a device to its bias (reader reverse, generator forward, keeper reverse at breakdown, knob reverse with falling C), and steer the varactor direction. Every one of them is one line of engine-checked arithmetic plus one honestly-remembered direction. None of them needs a formula sheet longer than the card below.' },
  { kind: 'para', text: 'This lesson also closes a chapter, so look back once. 7.1 doped the crystal and counted its carriers; 7.2 built the junction and its field; 7.3 made the junction work as rectifier and amplifier stage fodder; 7.4 read its switching mind as logic; 7.5 and 7.6 measured the transistor\'s three postures and its current gains; 7.7 gave the same junction four professional jobs. The survey is complete — the door, the switch, the keeper, the light maker, the reader, the plant, the knob. Next the book walks into ch.8, The Modern Synthesis, where the survey\'s threads consolidate; the deep device-physics books wait beyond it, ready to widen every shelf you have stood on here.' },
  { kind: 'callout', tone: 'exam', title: 'The two formulas carry most marks', text: 'R_s = (V_in − V_z)/I_z: spare volts over keeper amps — 290 Ω and 345 Ω from the register rigs. E(eV) = 1240/λ(nm): the rounded hc/e bridge — 1.8788, 2.2545, 2.6383, 1.3191. Add the bias table (keeper reverse at breakdown, LED forward, reader reverse, plant forward with no supply, knob reverse with falling C) and the chapter\'s questions are all covered.' },
  { kind: 'list', marker: 'roman', items: [
    'the Zener: reverse bias at the sharp breakdown knee — holds Vz, drinks the wobble as current; Rs = (V_in − V_z)/I_z',
    'the LED: forward bias priced in photons — the knee sits near the packet energy, E(eV) = 1240/λ(nm)',
    'the photodiode: reverse bias as an empty swept waiting room — light makes pairs, the field counts them',
    'the solar cell: forward bias with no bias supply — light pumps its own junction; silicon Voc reads about 0.62 V',
    'the varactor: reverse bias widens the insulating gap — more bias, less capacitance, an electronic tuning knob',
  ] },
  { kind: 'terms', items: [
    { term: 'Zener diode', def: 'a heavily doped p-n junction run in reverse breakdown on purpose: the sharp knee at Vz pins the load voltage while the keeper current swings — 290 Ω and 345 Ω register rigs at 20 mA' },
    { term: 'breakdown (Zener and avalanche)', def: 'the controlled reverse flood: below about 5 V electrons tunnel through the thin layer; above it, carriers multiply in an avalanche relay — both build the sharp knee' },
    { term: 'series resistor Rs', def: 'the humble part that pays the spare volts and sets the keeper current: Rs = (V_in − V_z)/I_z — spare volts over keeper amps' },
    { term: 'photon', def: 'the smallest packet of light; its energy is the LED\'s toll: E(eV) = 1240/λ(nm), the rounding of hc/e = 1239.8419843 eV·nm' },
    { term: 'photodiode', def: 'the reverse-biased light reader: the wide swept depletion zone turns arriving photons into a counted current, fast and linear' },
    { term: 'solar cell', def: 'the forward-biased generator with no bias supply: light separates its own pairs and piles up about 0.62 V of open-circuit voltage in silicon' },
    { term: 'varactor', def: 'the reverse-biased capacitance knob: more reverse bias widens the insulating depletion gap, so capacitance falls — tuning without moving parts' },
  ] },
  { kind: 'formula', name: 'Zener series resistor', latex: 'R_{s} = \\dfrac{V_{in} - V_{Z}}{I_{Z}}', note: 'spare volts over keeper amps: 12 − 6.2 = 5.8 V at 20 mA gives 290 Ω; 12 − 5.1 = 6.9 V gives 345 Ω' },
  { kind: 'formula', name: 'LED photon energy', latex: 'E(\\text{eV}) = \\dfrac{1240}{\\lambda(\\text{nm})}', note: 'the hc/e bridge rounded: 660 nm → 1.8788, 550 → 2.2545, 470 → 2.6383, 940 → 1.3191 eV' },
  { kind: 'formula', name: 'Zener dissipation', latex: 'P_{Z} = V_{Z} I_{Z}', note: 'the keeper\'s power bill: 6.2 × 0.02 = 0.124 W, 5.1 × 0.02 = 0.102 W — the resistor burns its share too' },
  { kind: 'equation', latex: '1\\ \\text{eV} = 1.602176634 \\times 10^{-19}\\ \\text{J}', note: 'the eV-to-joule bridge (exact): the red 1.8788 eV packet is 1.8788 × 1.602176634e-19 = about 3.01e-19 J' },
]

/* ------------------------------------------------------------------ */
/* BLOCKS C — the quiz (pinned key [4,1,3,4,2]) + the exercises        */
/* ------------------------------------------------------------------ */
const m7GblocksC: Block[] = [
  { kind: 'quiz', title: 'Quick check — five tosses of the coin', items: [
    {
      q: 'A 12 V battery feeds a 6.2 V Zener through a series resistor, and the keeper holds 6.2 V across the load. What job is the resistor doing?',
      options: [
        'storing charge for the load between humps',
        'amplifying the Zener current so the load gets more',
        'dropping all 12 V so the load sees nothing',
        'nothing special — the Zener alone sets the whole circuit',
        'swallowing the spare 5.8 V and setting the current: Rs = 5.8/0.02 = 290 Ω delivers the 20 mA the knee demands',
      ],
      answer: 4,
      explain: 'The keeper already holds the load at 6.2 V, so the resistor only ever pays the SPARE volts, 12 − 6.2 = 5.8 V, and Ohm fixes the current: 5.8/0.02 = 290 Ω delivering 20 mA — the register rig. Option 1 invents a capacitor job that belongs to filters, option 2 zeroes the output, option 3 denies the ledger entirely, and only the spare-volts reading makes the rig add up.',
    },
    {
      q: 'A green LED emits at 550 nm. Which photon energy does the register read?',
      options: [
        '1.8788 eV',
        '2.2545 eV',
        '1.3191 eV',
        '2.6383 eV',
        '0.62 eV',
      ],
      answer: 1,
      explain: 'The register divides: E = 1240/550 = 2.2545 eV. Option 1 is the red 660 nm read, option 3 the infrared 940 nm read, option 4 the blue 470 nm read, and option 5 is the silicon solar cell open-circuit register — a voltage, not a photon energy at all. Each wrong rung belongs to a different color of the same ladder.',
    },
    {
      q: 'Light strikes a photodiode wired the way it is meant to work. How is it biased, and why that way?',
      options: [
        'forward biased, so the junction pushes current out like an LED',
        'unbiased, because light alone makes all the voltage it needs',
        'forward biased, because forward bias makes the depletion layer wider',
        'reverse biased, because the wide swept depletion zone catches every light-made pair and turns it into a counted current',
        'reverse biased, because charge must be stored in the junction first',
      ],
      answer: 3,
      explain: 'The reader sits in reverse: the wide, empty, swept layer is exactly where a photon-made electron-hole pair is wanted, and the built-in field removes it instantly — fast, linear counting. Option 1 describes the LED, option 2 describes the solar cell, option 3 is backwards physics since forward bias narrows the layer, and option 4 invents storage where there is only sweep.',
    },
    {
      q: 'A red LED stays dark at 1.5 V and begins to glow near 1.9 V. What sets that knee?',
      options: [
        'the plastic shell needs warming before light can escape',
        '1.9 V is the rating printed on the packet',
        'the LED stores light until enough voltage accumulates',
        'a tiny wire filament must get hot before it glows',
        'each red photon carries 1.8788 eV, and an electron cannot cross and emit until forward bias buys that packet — so the knee is the photon price',
      ],
      answer: 4,
      explain: 'The knee is an energy gate, not a warm-up: a crossing electron must pay the photon packet, 1.8788 eV for red, which converts to the 1.9 V knee register. Options 1, 2 and 3 are filament-era stories — there is no filament, no storage, no printed rating doing the physics; only the packet price also predicts why green and blue knees sit higher up the ladder.',
    },
    {
      q: 'You push MORE reverse bias onto a varactor in a radio tuning circuit. What happens to its capacitance?',
      options: [
        'it grows, because more voltage always means more stored charge',
        'it stays fixed — capacitance cannot depend on voltage',
        'it falls, because the reverse bias widens the insulating depletion layer between the plates',
        'it first falls and then rises again past the breakdown knee',
        'it turns into an inductor and the circuit detunes entirely',
      ],
      answer: 2,
      explain: 'The depletion layer IS the insulating gap of the capacitor, and reverse bias stretches it: wider gap, smaller C — a one-way knob. Option 0 applies the plate-charge instinct to the wrong geometry, option 1 forgets that the gap itself moves, option 3 invents a reversal no register shows, and option 4 confuses the varactor with a component it never becomes.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — the special purpose register', sets: [
    { level: 'L1', questions: [
      {
        q: 'Why does a Zener diode proudly run in reverse bias — the very region a rectifier refuses? Name the breakdown register qualitatively and say what the load sees while the Zener works.',
        solution: [
          'Sol. Split the refusal from the feature.',
          'Take the rectifier rule first: 7.3 ran current forward only, because reverse current was the useless whisper the diode equation promised.',
          'Now, the Zener trick: the doping is engineered so that at Vz the reverse whisper becomes a controlled flood — breakdown used as a feature, not suffered as a failure.',
          'Now, the register, named qualitatively: below about 5 V of Zener voltage electrons tunnel straight through the thin layer; above that, carriers multiply in an avalanche relay — and both switch on steeply.',
          'Check what the load sees: along that steep cliff the current may wander by tens of milliamps while the voltage barely moves, so the load holds Vz.',
          'Hence the Zener runs in reverse on purpose — the cliff edge is the shelf the load stands on.',
        ],
        answer: 'reverse breakdown is the feature — a sharp knee at Vz that holds the load voltage steady while the keeper current swings wide',
      },
      {
        q: 'Why does a red LED sit dark at 1.5 V and light up only near the 1.9 V register? Answer with an energy argument, not a bulb argument.',
        solution: [
          'Sol. Split the fee from the glow.',
          'Take the toll booth picture: an electron crossing the junction must buy the photon it will emit — no fee paid, no crossing, no light.',
          'Now, the register read: a 660 nm photon carries E = 1240/660 = 1.8788 eV, so the knee sits near 1.9 V — the fee in volts is the packet in electron volts.',
          'Now, the 1.5 V read: 1.5 eV is less than the 1.8788 eV packet, so the electron arrives short-changed and the LED stays dark.',
          'Check the other side: past the knee the extra voltage only buys MORE electrons — more light, never a different color, because the packet size is fixed by the material.',
          'Hence the knee is the photon price: 1.9 V of push for a 1.8788 eV red packet.',
        ],
        answer: 'the knee is the photon price — each crossing must buy a 1.8788 eV red packet, and 1.5 V cannot cover the fee',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'exam-style: A 12 V supply feeds a 6.2 V Zener through a series resistor, with the keeper current pinned at 20 mA. Compute Rs and the power the Zener burns.',
        solution: [
          'Sol. Split the ledger into spare volts and keeper amps.',
          'Take the spare volts first: the load holds 6.2 V, so the resistor alone pays 12 − 6.2 = 5.8 V.',
          'Now, Ohm takes over: Rs = 5.8/0.02 = 290 Ω — the register value, engine-checked.',
          'Now, the power bill in the keeper: P = 6.2 × 0.02 = 0.124 W.',
          'Check the circuit: the figure shows 20 mA arriving through Rs, the node parked at 6.2 V, and the Zener drinking all of it with no load attached.',
          'Hence Rs = 290 Ω and the Zener burns 0.124 W.',
        ],
        answer: 'Rs = 290 Ω; the Zener burns 0.124 W at 6.2 V and 20 mA',
        figures: [{ caption: 'the register rig this solution wires: 12 V in, 290 Ω paying the spare 5.8 V, the 6.2 V keeper parked on its knee at 20 mA', svg: m7Gsfig1() }],
      },
      {
        q: 'exam-style: The same 12 V supply now feeds a 5.1 V Zener at the same 20 mA keeper current. Find Rs, and find the new current if the input climbs to 13 V.',
        solution: [
          'Sol. Run the same ledger on the lower knee.',
          'Take the spare volts: 12 − 5.1 = 6.9 V, so Rs = 6.9/0.02 = 345 Ω — the register value.',
          'Now, the surge: at 13 V input the resistor pays 13 − 5.1 = 7.9 V, so the current reads 7.9/345 = 22.9 mA (engine 0.0228986 A).',
          'Now, the voltage read: the operating point slides a little further down the same cliff, and the output stays parked at 5.1 V.',
          'Check the split: the extra current flows INTO the Zener — the keeper absorbs the surge so the load never feels it.',
          'Hence Rs = 345 Ω, and a 13 V input drives about 22.9 mA with the output unmoved at 5.1 V.',
        ],
        answer: 'Rs = 345 Ω; at 13 V the current rises to about 22.9 mA while the output still holds 5.1 V',
      },
      {
        q: 'Show that the load holds Vz even when it grabs current: a 290 Ω resistor feeds a 6.2 V Zener from a 12 V supply, and a load now draws 10 mA. Where does the current go?',
        solution: [
          'Sol. Split the total current between the two takers.',
          'Take the total first: the resistor still pays the spare 5.8 V across 290 Ω, so it still delivers 5.8/290 = 20 mA.',
          'Now, the split: the load grabs 10 mA, so the Zener keeps 20 − 10 = 10 mA of keeper current for itself.',
          'Now, the voltage read: with the Zener still parked on its knee, the node holds 6.2 V — exactly what the load wanted.',
          'Check the shelf: the keeper current halved from 20 mA to 10 mA, but the cliff is wide — 10 mA sits comfortably on the same shelf.',
          'Hence the load holds Vz: the Zener silently hands the spare 10 mA over to the load without moving the voltage.',
        ],
        answer: 'the resistor delivers 20 mA, the load takes 10 mA, the Zener keeps 10 mA — and the node still holds 6.2 V',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A red LED emits at 660 nm. Read its photon energy in eV, then convert that packet to joules.',
        solution: [
          'Sol. Read the register, then swap the unit.',
          'Take the register: E = 1240/660 = 1.8788 eV.',
          'Now, the bridge: 1 eV = 1.602176634e-19 J exactly, so E = 1.8788 × 1.602176634e-19 = about 3.01e-19 J (engine 3.01017e-19).',
          'Now, the size feel: one packet is under a billionth of a billionth of a billionth of a joule — brightness comes from enormous crowds, not fat packets.',
          'Check the knee: 1.8788 eV matches the 1.9 V red knee register, as the toll booth story promised.',
          'Hence the red packet reads 1.8788 eV, or about 3.01e-19 J.',
        ],
        answer: 'E = 1240/660 = 1.8788 eV, which is about 3.01e-19 J per red photon',
      },
      {
        q: 'A green LED emits at 550 nm. Read its photon energy, and say what percent more energy each green packet carries than a red 660 nm packet.',
        solution: [
          'Sol. Read the ladder, then compare rungs.',
          'Take the register: E = 1240/550 = 2.2545 eV.',
          'Now, the ratio: 2.2545/1.8788 = 1.20 — so each green packet carries 20 percent more energy than a red one.',
          'Now, the wavelength feel: 550 nm is 110 nm shorter than 660 nm, and the shorter wave is exactly what buys the fatter packet.',
          'Check the knee claim: a green LED knee should sit near 2.25 V — above the red 1.9 V register, just as the ladder orders.',
          'Hence the green packet reads 2.2545 eV, a clean 20 percent raise over the red packet.',
        ],
        answer: 'E = 1240/550 = 2.2545 eV — 20 percent more energy per packet than the 1.8788 eV red packet',
      },
      {
        q: 'A TV remote beams gallium arsenide infrared at 940 nm. Read the photon energy, and explain why your eye misses the beam while the TV catches every pulse.',
        solution: [
          'Sol. Read the register, then split by detector.',
          'Take the register: E = 1240/940 = 1.3191 eV.',
          'Now, the eye: your vision gathers packets from the red rung upward — a 1.3191 eV packet is too thin to trip it, so the beam is invisible.',
          'Now, the TV: the GaAs photodiode inside is built with a band gap under 1.3191 eV, so its carriers wake to every pulse the remote sends.',
          'Check the ladder order: 1.3191, then 1.8788, then 2.2545, then 2.6383 — infrared, red, green, blue, thinnest to fattest.',
          'Hence the remote packet reads 1.3191 eV — real, hardworking light that only the right detector can hear.',
        ],
        answer: 'E = 1240/940 = 1.3191 eV — below the eye gather line, above the GaAs detector gate',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'A photodiode and an LED are the same junction with opposite jobs. State the bias each runs at, and explain why the photodiode MUST sit in reverse bias to read light quickly.',
        solution: [
          'Sol. Split the two biases, then justify the reader.',
          'Take the biases: the LED runs forward biased and burns current into photons; the photodiode runs reverse biased and counts photons into current.',
          'Now, the waiting room: reverse bias widens the depletion layer into a wide, empty, swept zone — exactly the place a light-made pair is wanted.',
          'Now, the sweep: the built-in field across that zone removes each photon-made electron-hole pair the instant it appears, so the current tracks the light almost instantly.',
          'Check the alternative: forward bias floods the zone with its own carriers and buries the signal — that is a radiator, not a reader.',
          'Hence LED forward, photodiode reverse: the empty swept waiting room IS the speed.',
        ],
        answer: 'LED forward biased; photodiode reverse biased — the wide swept depletion zone turns light into a clean, fast, counted current',
      },
      {
        q: 'A solar cell powers a garden lamp with no battery of bias anywhere in it. Explain what bias a solar cell runs at, who supplies it, and read the silicon open-circuit register.',
        solution: [
          'Sol. Split bias from supply.',
          'Take the surprise: the solar cell runs its junction FORWARD biased — yet no battery supplies it; the light itself drags the junction into forward.',
          'Now, the engine room: absorbed photons make electron-hole pairs, the built-in field separates them, and the separated charge piles up until it pushes the junction forward by itself.',
          'Now, the register: that self-made push reads about 0.62 V of open-circuit voltage for silicon — the no-load figure the textbooks quote.',
          'Check the family: the photodiode waits in reverse for YOUR supply; the cell makes its own — same junction, opposite economics.',
          'Hence the solar cell is a forward biased generator with no bias supply, and silicon delivers about 0.62 V.',
        ],
        answer: 'the cell runs forward biased with NO bias supply — light is the pump — and silicon open-circuit voltage reads about 0.62 V',
      },
      {
        q: 'A varactor sits in a radio tuning circuit. What happens to its capacitance when the reverse bias grows, and why does that make it a useful knob?',
        solution: [
          'Sol. Split the sandwich from the knob.',
          'Take the 7.2 picture: reverse bias widens the depletion layer — the symmetric junction register read 0.42378 µm — and that empty layer acts as the insulating gap of a capacitor.',
          'Now, the capacitor law: capacitance falls as the insulating gap widens, so MORE reverse bias means LESS capacitance.',
          'Now, the knob: a voltage now tunes the circuit — no moving plates, no scratchy slider, no wear, just a clean electronic hand turning the station.',
          'Check the direction trap: the exam loves the flip — growing reverse bias shrinks C, never grows it.',
          'Hence the varactor is a reverse biased capacitance knob: bias up, gap wide, C down.',
        ],
        answer: 'more reverse bias widens the depletion gap, so capacitance falls — a silent, instant, wear-free tuning knob',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style: A blue LED emits at 470 nm. Compute its photon energy, and state by what factor it beats the red 660 nm packet.',
        solution: [
          'Sol. Read the top rung of the visible ladder.',
          'Take the register: E = 1240/470 = 2.6383 eV.',
          'Now, the factor: 2.6383/1.8788 = 1.4043 (engine 1.4042553) — about 1.40 times the red packet.',
          'Now, the knee claim: a blue LED knee sits near 2.64 V — the fattest fee in the visible family, and every volt of it is the packet price.',
          'Check the gap story: selling 2.6383 eV packets needs a much wider band gap crystal — that is why blue LEDs arrived decades after red ones.',
          'Hence the blue packet reads 2.6383 eV, about 1.40 times the 1.8788 eV red packet.',
        ],
        answer: 'E = 1240/470 = 2.6383 eV — about 1.40 times the 1.8788 eV red packet',
      },
      {
        q: 'exam-style: In 7.3 a full-wave rectifier with a capacitor filter still hands over ripple. Explain how a Zener stage finishes the job, quoting the 7.3 registers for the dc level and the ripple.',
        solution: [
          'Sol. Split the coarse job from the fine job.',
          'Take the 7.3 registers: the full-wave bridge averages Vdc = 0.63662 Vm but ripple 0.48 still rides every hump — and the half-wave was worse at 1.21.',
          'Now, the Zener move: park a Zener across the load, reverse biased at its knee; any wobble of the input now changes the ZENER current, not the load voltage.',
          'Now, the result: the load sees a flat Vz — the humps are eaten as keeper current instead of being smoothed by a bigger capacitor.',
          'Check the figure: the wavy line is the rectifier handover, the flat line is the Zener handover — one stage apart, same source.',
          'Hence the rectifier makes coarse dc and the Zener makes it steady: ripple 0.48 in, flat Vz out.',
        ],
        answer: 'the Zener clamps the rectifier humps at its knee — ripple 0.48 in, a flat Vz out, with Vdc = 0.63662 Vm feeding the stage',
        figures: [{ caption: 'the two handovers on one page: the 7.3 rectifier wave with its 0.48 ripple above, the Zener flat line at Vz below', svg: m7Gsfig2() }],
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Derive E(eV) = 1240/λ(nm) from the photon law E = hc/λ, and name exactly how much the 1240 register rounds the true value.',
        solution: [
          'Sol. Build the bridge from the exact constants.',
          'Take the photon law: E = hc/λ, with h = 6.62607015e-34 J·s and c = 2.99792458e8 m/s, both exact.',
          'Now, the first hop: h × c = 1.9864e-25 J·m (engine 1.98644586e-25) — the packet per metre of wavelength.',
          'Now, the second hop: divide by e = 1.602176634e-19 C to swap joules for electron volts, and count λ in nanometres: hc/e = 1239.8419843 eV·nm.',
          'Now, the register: textbooks round 1239.8419843 up to 1240 — an error of about 0.0127 percent (engine 0.012745), engine-checked.',
          'Check the ladder with the register: 660 → 1.8788, 550 → 2.2545, 470 → 2.6383, 940 → 1.3191 — all four rungs true.',
          'Hence E(eV) = 1240/λ(nm) is the exact bridge 1239.8419843, rounded up by 0.0127 percent.',
        ],
        answer: 'E(eV) = hc/e over λ(nm) = 1239.8419843/λ(nm), shipped as the 1240 register — up about 0.0127 percent',
        figures: [{ caption: 'the three-hop bridge: h times c in joule metres, the division by e into eV·nm, and the 1240 rounding with its named 0.0127 percent', svg: m7Gsfig3() }],
      },
      {
        q: 'The Zener knee is famous for being SHARP. Name the two breakdown registers qualitatively and explain why sharpness is the whole business model of a voltage keeper.',
        solution: [
          'Sol. Split the two sprints that live under one cliff.',
          'Take register one: below about 5 V of Zener voltage, the field across the thin depletion layer grows so fierce that electrons tunnel straight through the gap — the Zener effect.',
          'Now, register two: above about 5 V, carriers accelerated by the same field smash into atoms and multiply — the avalanche relay.',
          'Now, why sharp: both mechanisms switch on steeply, so a few tenths of a volt of extra reverse voltage buys tens of milliamps of current — the curve drops like a cliff, not a slide.',
          'Check the business model: a cliff is a shelf — the keeper current can wander anywhere along it while the voltage stays put, and that IS regulation.',
          'Hence two qualitative registers — tunneling low, avalanche high — and both build the sharp knee the voltage keeper business runs on.',
        ],
        answer: 'tunneling below about 5 V, avalanche above it — both switch on steeply, and the sharp knee is what lets the load hold Vz',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod7G: Lesson = {
  id: 'mod-special-purpose-diodes',
  number: '7.7',
  title: 'Special Purpose Diodes',
  concepts: [
    'the Zener voltage keeper',
    'the series resistor ledger',
    'reverse breakdown as a feature',
    'the LED photon energy register 1240 over lambda',
    'the photodiode reverse biased reader',
    'the solar cell forward biased generator',
    'the varactor capacitance knob',
  ],
  objectives: [
    'wire a Zener regulator and compute its series resistor from the spare volts and the keeper current',
    'read any LED photon energy with E(eV) = 1240/λ(nm) and connect it to that color knee voltage',
    'explain why the photodiode sits in reverse bias while the solar cell runs a self-made forward bias',
    'trace the varactor direction: more reverse bias, wider layer, smaller capacitance',
    'quote the register numbers — 290 Ω, 345 Ω, 1.8788, 2.2545, 2.6383, 1.3191, 0.62 V — and say where each comes from',
  ],
  prerequisites: ['mod-pn-junction', 'mod-current-gains-in-a-transistor'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'],
  blocks: [...m7GblocksA, ...m7GblocksB, ...m7GblocksC],
}
export { lessonMod7G }

export const chapter7: Chapter = {
  number: 7,
  slug: 'semiconductor-devices',
  title: 'Semiconductor Devices',
  summary:
    'Intrinsic and extrinsic semiconductors by doping; the p-n junction\u2019s barrier and bias arithmetic; the diode as rectifier; the transistor\u2019s action and characteristic curves at school depth; and the logic-gate register previewed for the CS shelf\u2019s digital-logic book.',
  status: 'complete',
  lessons: [lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G],
}


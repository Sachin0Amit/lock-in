import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 8 "The Modern Synthesis"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 68, 2027-01-03 - the ALL-SUBJECTS
 * rotation slot 9's physics visit CONTINUED under the v9.11 whole-book
 * cadence; THE BOOK CLOSE — the moment this chapter closed, the book
 * completed 8 of 8 and the rotation advanced to slot 10 chemistry). ALL
 * FOUR SEATS LANDED WHOLE FIRST-TRY (a lane first — no empty deaths, no
 * orchestrator direct-write): seat A (8.1), B (8.2), C (8.3), D (8.4).
 * Every number pinned by pin_check_mod8.py (152/152 GREEN pre-prose) from
 * CODATA-2018 + the already-shipped chs 1-7 registers re-read: the photon
 * price ladder (500 nm 2.479684 eV, 400 nm 3.099605, 700 nm 1.771203,
 * 656.47 nm 1.888650, 121.57 nm 10.198585; p(500 nm) 1.32521403e-27;
 * lambda_min(50 kV) 24.796840 pm); the matter-wave ledger (electron
 * lambda(Å) = 12.264260/sqrt(V) — 1 V 12.264260, 10 V 3.878299, 54 V
 * 1.668954, 100 V 1.226426, 150 V 1.001373, 1000 V 0.387830, 1 A at
 * 150.412 V; proton 0.286211 A at 1 V, 2.862114 pm at 100 V; DG d 1.65 A,
 * Bragg 2d 1.82 A, 44 V 1.848907 no-first-order, 48 V 1.770193; thermal
 * proton 1.780081 A, neutron 1.778856 A); the complementarity registers
 * (Englert V^2 + D^2 <= 1 — D 0 -> V 1, D 0.6 -> V 0.8 EXACT, D 0.8 ->
 * V 0.6, D 0.28 -> V 0.96 EXACT; hbar/2 = 5.2728591e-35; the confinement
 * walk Dp 5.272859088230783e-25 at Dx = 0.1 nm -> Dv 5.79e5 m/s vs the
 * Bohr speed alpha.c = 2.1877e6); the door registers (box E1 0.376030 eV,
 * E2 1.504121, E3 3.384271, the 1->2 photon 1099.06 nm; alpha 7.2973525693e-3,
 * 1/alpha 137.035999084; mu_B 5.788382e-5 eV/T; the 21-cm line 21.106114 cm,
 * E 5.874326e-6 eV; the liquid-drop Fe-56 walk surface 4.391167 + Coulomb
 * 2.184381 + asymmetry 0.117347 -> B/A 8.807105 vs MEASURED 8.7904 — the
 * 0.0167 gap named; magic numbers 2 8 20 28 50 82 126; R = 1.2·A^(1/3):
 * 27 -> 3.6 fm; Si 1.12 / Ge 0.72 eV, n_i(Si) 1.0e10, kT 0.025852 eV =
 * V_T 25.852 mV); the arc-spine re-anchors (Wien: Sun 5778 K 501.518 nm,
 * 300 K 9.66 um, 966 K 3.00 um; E1 13.605693 eV; Lyman-a 121.57; Balmer
 * 656.47 vacuum / 656.28 air named, 486.27, 434.17, 410.29; Ra-226 1600 y
 * 1.37278e-11 s^-1; C-14 5730 y 3.83330e-12 s^-1; Ni-62 8.7946 MeV/n;
 * 1 g U-235 82.1 TJ/kg).
 * Lessons: 8.1 'The Duality Ledger' (mod-the-duality-ledger, key
 * [2,1,3,3,4]); 8.2 'Complementarity Read' (mod-complementarity-read, key
 * [3,1,0,4,3]); 8.3 'The Deep Map' (mod-the-deep-map, key [3,0,2,0,1]);
 * 8.4 'The Doors Named' (mod-the-doors-named, key [0,4,1,2,1]). 38 keys
 * book-wide, pairwise distinct, all FREE vs the LIVE 930-distinct census.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise is OUR OWN;
 * the CODATA constants and the already-shipped registers are cited facts
 * (provenance: codata-2018, jee-main-2026-syllabus, neet-2026-syllabus,
 * mod-ch08-ground).
 */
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

/* ==================================================================
/* ==================================================================
   SEAT B — lesson 8.2 "Complementarity Read" (id mod-complementarity-read,
   export lessonMod8B). EXAM-GAP LANE RUN 68 whole-chapter swarm, modern
   physics ch.8 'The Modern Synthesis', THE BOOK CLOSE. Every number pinned
   by pin_check_mod8.py (152/152 GREEN pre-prose) and recomputed by
   v-mod8B.ts (27/27 GREEN): the Englert bound ladder V² + D² ≤ 1 priced —
   D = 0 → V ≤ 1 (pure wave), D = 0.6 → V ≤ 0.8 EXACT (1 − 0.36 = 0.64),
   D = 0.8 → V ≤ 0.6 (1 − 0.64 = 0.36), D = 0.28 → V ≤ 0.96 EXACT
   (1 − 0.0784 = 0.9216); the uncertainty pair Δx·Δp ≥ ħ/2 with
   ħ/2 = 5.2728591e-35 J·s, the atom drawer Δx = 0.1 nm → Δp ≥
   5.272859088230783e-25 kg·m/s → Δv ≥ 578838.1806073801 m/s ≈ 5.79e5 m/s,
   beside the Bohr speed α·c = 2187691.2636430627 m/s (the shipped
   2.1877e6) — the engine's honest share Δv/(α·c) = 0.264589 (about a
   quarter) and Δv/c = 0.001931 (about 0.19 percent); the ten-room drawer
   Δx = 1 nm → Δp ≥ 5.272859088230783e-26, Δv ≈ 5.79e4 m/s.
   Quiz key [3,1,0,4,3] (probed FREE against the live shipped library; the
   semantically correct option sits at each pinned index).
   Prerequisites: mod-the-duality-ledger (8.1), mod-uncertainty-pair
   (ch.5.3, WRITTEN). Sources: codata-2018, jee-main-2026-syllabus,
   neet-2026-syllabus.
   STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
   OUR OWN engine-checked arithmetic on OUR OWN values.
   ================================================================== */


const m8Bpal = {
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
const m8Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m8Bsvg = (w: number, h: number, label: string, body: string[]): string => {
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m8Bpal.paper}"/>`
  s += body.join('')
  s += `</svg>`
  return s
}
const m8Btxt = (x: number, y: number, text: string, size: number, color: string, anchor: string = 'middle', weight: string = '600'): string =>
  `<text stroke="${m8Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${m8Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${text}</text>`
const m8Bline = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m8Brect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: number, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rx}"/>`
const m8Bdot = (x: number, y: number, color: string, r: number): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const m8Barrow = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${(x2 - L * Math.cos(ang - 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang - 0.45)).toFixed(1)}`
  const p2 = `${(x2 - L * Math.cos(ang + 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang + 0.45)).toFixed(1)}`
  return m8Bline(x1, y1, x2, y2, color, w, dash) + `<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const m8Bpoly = (pts: string[], color: string, w: number): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`

/* body figure 1 — the two-slit crossroads: unmarked slits build stripes,
   marked slits show a smooth band; one setup, one face */
const m8BFig1 = (): string => {
  const stripesA: string[] = []
  const bars: Array<[number, number]> = [[205, 60], [165, 34], [245, 34], [130, 16], [280, 16]]
  for (const [yc, hh] of bars) stripesA.push(m8Brect(298, yc - hh / 2, 10, hh, m8Bpal.green, m8Bpal.greenInk, 1.2, 2))
  return m8Bsvg(700, 420, 'Two panels of the same two slit experiment: unmarked slits build five bright stripes on the screen, while marked slits with a path tag show one smooth band and no stripes at all', [
    // panel A: unmarked
    m8Brect(40, 80, 280, 250, m8Bpal.panel, m8Bpal.greenInk, 1.8, 8),
    m8Btxt(180, 66, 'A: unmarked slits', 12.5, m8Bpal.greenInk, 'middle', '700'),
    m8Bdot(75, 205, m8Bpal.orange, 6),
    m8Btxt(75, 244, 'source', 11, m8Bpal.orange, 'middle', '600'),
    m8Bline(160, 115, 160, 172, m8Bpal.ink, 3),
    m8Bline(160, 188, 160, 222, m8Bpal.ink, 3),
    m8Bline(160, 238, 160, 295, m8Bpal.ink, 3),
    m8Btxt(160, 316, 'two slits', 11, m8Bpal.ink, 'middle', '600'),
    m8Bline(75, 205, 160, 180, m8Bpal.amber, 1.6),
    m8Bline(75, 205, 160, 230, m8Bpal.amber, 1.6),
    m8Bline(160, 180, 310, 150, m8Bpal.amber, 1.4),
    m8Bline(160, 180, 310, 205, m8Bpal.amber, 1.4),
    m8Bline(160, 180, 310, 260, m8Bpal.amber, 1.4),
    m8Bline(160, 230, 310, 180, m8Bpal.amber, 1.4),
    m8Bline(160, 230, 310, 235, m8Bpal.amber, 1.4),
    m8Bline(160, 230, 310, 290, m8Bpal.amber, 1.4),
    m8Bline(310, 110, 310, 300, m8Bpal.ink, 3),
    ...stripesA,
    m8Btxt(310, 320, 'stripes', 11, m8Bpal.greenInk, 'middle', '700'),
    m8Btxt(180, 345, 'D = 0: stripes at full strength, V = 1', 11.5, m8Bpal.greenInk, 'middle', '700'),
    // panel B: marked
    m8Brect(380, 80, 280, 250, m8Bpal.panel2, m8Bpal.amber, 1.8, 8),
    m8Btxt(520, 66, 'B: marked slits', 12.5, m8Bpal.amber, 'middle', '700'),
    m8Bdot(415, 205, m8Bpal.orange, 6),
    m8Btxt(415, 244, 'source', 11, m8Bpal.orange, 'middle', '600'),
    m8Bline(500, 115, 500, 172, m8Bpal.ink, 3),
    m8Bline(500, 188, 500, 222, m8Bpal.ink, 3),
    m8Bline(500, 238, 500, 295, m8Bpal.ink, 3),
    m8Btxt(500, 316, 'two slits', 11, m8Bpal.ink, 'middle', '600'),
    m8Brect(505, 160, 22, 22, m8Bpal.sep, m8Bpal.amber, 1.5, 3),
    m8Bline(509, 160, 509, 154, m8Bpal.amber, 1.4),
    m8Bline(516, 160, 516, 152, m8Bpal.amber, 1.4),
    m8Bline(523, 160, 523, 154, m8Bpal.amber, 1.4),
    m8Btxt(536, 150, 'the path tag', 11, m8Bpal.amber, 'start', '700'),
    m8Bline(415, 205, 500, 180, m8Bpal.amber, 1.6),
    m8Bline(415, 205, 500, 230, m8Bpal.amber, 1.6),
    m8Bline(500, 180, 610, 195, m8Bpal.amber, 1.4),
    m8Bline(500, 180, 610, 225, m8Bpal.amber, 1.4),
    m8Bline(500, 230, 610, 205, m8Bpal.amber, 1.4),
    m8Bline(500, 230, 610, 245, m8Bpal.amber, 1.4),
    m8Bline(610, 110, 610, 300, m8Bpal.ink, 3),
    m8Brect(598, 165, 10, 80, m8Bpal.sep, m8Bpal.tealInk, 1.4, 2),
    m8Btxt(610, 320, 'no stripes', 11, m8Bpal.tealInk, 'middle', '700'),
    m8Btxt(520, 345, 'D = 1: the knowledge bill paid in full', 11.5, m8Bpal.tealInk, 'middle', '700'),
    m8Btxt(350, 390, 'one setup, one face: add the path tag and the fringes fade', 12, m8Bpal.ink, 'middle', '600'),
  ])
}

/* body figure 2 — the V-D trade quarter circle: V² + D² ≤ 1 with the three
   priced rungs sitting exactly on the arc */
const m8BFig2 = (): string => {
  const pts: string[] = []
  for (let k = 0; k <= 50; k++) {
    const D = k / 50
    const V = Math.sqrt(Math.max(0, 1 - D * D))
    pts.push(`${(120 + D * 480).toFixed(1)},${(330 - V * 260).toFixed(1)}`)
  }
  const fillPts = ['120,330', ...pts, '600,330']
  return m8Bsvg(700, 430, 'The visibility against which-path-knowledge quarter circle: the bound V squared plus D squared at most 1 draws an arc from the pure wave corner to the pure marker corner, and the three priced rungs sit exactly on it', [
    `<polygon points="${fillPts.join(' ')}" fill="${m8Bpal.panel}" opacity="0.55"/>`,
    m8Bpoly(pts, m8Bpal.green, 3),
    m8Bline(100, 330, 630, 330, m8Bpal.ink, 2),
    m8Bline(120, 350, 120, 70, m8Bpal.ink, 2),
    m8Btxt(120, 52, 'V (visibility)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(320, 362, 'D (which path knowledge)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(102, 74, '1', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(600, 355, '1', 11, m8Bpal.ink, 'middle', '600'),
    m8Bline(254.4, 80.4, 254.4, 330, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(408, 138, 408, 330, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(504, 186, 504, 330, m8Bpal.grid, 1.2, '3 4'),
    m8Bdot(120, 70, m8Bpal.green, 5),
    m8Btxt(210, 60, 'pure wave: D = 0, V = 1', 11.5, m8Bpal.greenInk, 'start', '700'),
    m8Bdot(254.4, 80.4, m8Bpal.orange, 5.5),
    m8Bdot(408, 138, m8Bpal.red, 5.5),
    m8Bdot(504, 186, m8Bpal.teal, 5.5),
    m8Bdot(600, 330, m8Bpal.ink, 5),
    m8Btxt(645, 92, 'the priced rungs:', 12, m8Bpal.ink, 'end', '700'),
    m8Btxt(645, 112, 'D = 0.28 → V = 0.96', 11.5, m8Bpal.orange, 'end', '700'),
    m8Btxt(645, 132, 'D = 0.6 → V = 0.8', 11.5, m8Bpal.red, 'end', '700'),
    m8Btxt(645, 152, 'D = 0.8 → V = 0.6', 11.5, m8Bpal.teal, 'end', '700'),
    m8Btxt(645, 172, 'corners (0, 1), (1, 0)', 11.5, m8Bpal.greenInk, 'end', '600'),
    m8Btxt(500, 372, 'pure marker: D = 1, V = 0', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(360, 402, 'every measured pair lands inside or ON the arc: the fence no run has crossed', 12, m8Bpal.greenInk, 'middle', '600'),
  ])
}

/* body figure 3 — the uncertainty drawer: shrink the drawer, the momentum
   bill grows; the curve hugs Δx·Δp = ħ/2 */
const m8BFig3 = (): string => {
  const pts: string[] = []
  for (let k = 0; k <= 130; k++) {
    const dxnm = 0.05 + (1.3 * k) / 130
    const dp = 5.272859088230783e-26 / dxnm
    pts.push(`${(90 + dxnm * 360).toFixed(1)},${(320 - 240 * (dp / 1.6e-24)).toFixed(1)}`)
  }
  return m8Bsvg(700, 400, 'The uncertainty drawer: the momentum spread curve falls as the drawer width grows, hugging the floor product dx times dp equals hbar over 2; the atom drawer at 0.1 nanometres pays 5.27e-25, the one nanometre drawer pays a tenth of that', [
    m8Bpoly(pts, m8Bpal.teal, 3),
    m8Bline(70, 320, 640, 320, m8Bpal.ink, 2),
    m8Bline(90, 340, 90, 60, m8Bpal.ink, 2),
    m8Btxt(90, 46, 'Δp (momentum spread)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(350, 344, 'Δx (drawer width in nm)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(80, 334, '0', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(126, 340, '0.1', 11, m8Bpal.ink, 'middle', '600'),
    m8Btxt(450, 340, '1.0', 11, m8Bpal.ink, 'middle', '600'),
    m8Bline(90, 241, 126, 241, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(126, 241, 126, 320, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(90, 312, 450, 312, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(450, 312, 450, 320, m8Bpal.grid, 1.2, '3 4'),
    m8Bdot(126, 241, m8Bpal.orange, 5.5),
    m8Btxt(150, 235, 'Δx = 0.1 nm:', 11.5, m8Bpal.orange, 'start', '700'),
    m8Btxt(150, 251, 'Δp = 5.27 × 10⁻²⁵ kg·m/s', 11, m8Bpal.orange, 'start', '600'),
    m8Bdot(450, 312, m8Bpal.teal, 5.5),
    m8Btxt(455, 278, 'Δx = 1 nm: ten times the room', 11.5, m8Bpal.tealInk, 'start', '700'),
    m8Btxt(455, 294, 'a tenth the momentum bill', 11, m8Bpal.tealInk, 'start', '600'),
    m8Btxt(360, 372, 'the floor product never drops: Δx·Δp = ħ/2 = 5.2728591 × 10⁻³⁵ J·s', 12, m8Bpal.greenInk, 'middle', '700'),
  ])
}

/* body figure 4 — the confinement ladder: the speed floor beside the Bohr
   speed, with light for scale */
const m8BFig4 = (): string => m8Bsvg(700, 370, 'Two speed bars drawn to scale: the Bohr speed 2.1877e6 metres per second as the long teal bar, and the confinement speed floor 5.79e5 metres per second as the amber bar at 0.2646 of it, with light speed noted for scale', [
  m8Bline(140, 60, 140, 250, m8Bpal.ink, 2),
  m8Brect(140, 80, 480, 42, m8Bpal.teal, m8Bpal.tealInk, 1.5, 4),
  m8Btxt(148, 68, 'the Bohr speed: α·c = 2.1877 × 10⁶ m/s', 12, m8Bpal.ink, 'start', '700'),
  m8Brect(140, 170, 127, 42, m8Bpal.amber, m8Bpal.orange, 1.5, 4),
  m8Btxt(148, 158, 'the confinement floor: Δv ≈ 5.79 × 10⁵ m/s', 12, m8Bpal.ink, 'start', '700'),
  m8Bline(267, 191, 620, 191, m8Bpal.grid, 1.2, '4 4'),
  m8Btxt(150, 232, '0.2646 of the Bohr speed', 12, m8Bpal.orange, 'start', '700'),
  m8Btxt(140, 268, '(speeds, to scale)', 11, m8Bpal.ink, 'middle', '600'),
  m8Btxt(350, 300, 'for scale: light runs at 2.99792458 × 10⁸ m/s — about 137 Bohr speeds; the floor is under 0.2 percent of that', 11.5, m8Bpal.tealInk, 'middle', '600'),
])

/* solution figures (exactly 3, on 3 distinct exercises) */
const m8BSol1 = (): string => {
  const pts: string[] = []
  for (let k = 0; k <= 40; k++) {
    const D = k / 40
    const V = Math.sqrt(Math.max(0, 1 - D * D))
    pts.push(`${(70 + D * 170).toFixed(1)},${(220 - V * 180).toFixed(1)}`)
  }
  return m8Bsvg(560, 280, 'The priced rung of the bound: a quarter circle arc with the D equals 0.6 point marked, dashed legs running to both axes, and the arithmetic 1 minus 0.36 equals 0.64 with square root 0.8', [
    m8Bpoly(pts, m8Bpal.green, 3),
    m8Bline(50, 220, 500, 220, m8Bpal.ink, 2),
    m8Bline(70, 240, 70, 40, m8Bpal.ink, 2),
    m8Bline(172, 76, 172, 220, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(70, 76, 172, 76, m8Bpal.grid, 1.2, '3 4'),
    m8Bdot(172, 76, m8Bpal.red, 6),
    m8Btxt(200, 80, 'D = 0.6 → V = 0.8', 12, m8Bpal.red, 'start', '700'),
    m8Btxt(300, 55, 'the bound: V² + D² = 1', 12, m8Bpal.ink, 'middle', '700'),
    m8Btxt(350, 120, '1 − 0.36 = 0.64', 11.5, m8Bpal.ink, 'start', '600'),
    m8Btxt(350, 138, '√0.64 = 0.8 exactly', 11.5, m8Bpal.ink, 'start', '600'),
    m8Btxt(56, 80, '0.8', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(58, 234, '0', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(172, 236, '0.6', 11, m8Bpal.ink, 'middle', '600'),
    m8Btxt(240, 236, '1', 11, m8Bpal.ink, 'middle', '600'),
    m8Btxt(280, 264, 'the priced rung: the pair sits ON the arc', 12, m8Bpal.greenInk, 'middle', '600'),
  ])
}

const m8BSol2 = (): string => m8Bsvg(560, 260, 'The atom drawer speed bill: the Bohr speed as a long teal bar and the confinement floor 5.79e5 metres per second as an amber bar 0.2646 times as long', [
  m8Bline(50, 40, 50, 190, m8Bpal.ink, 2),
  m8Brect(50, 55, 400, 34, m8Bpal.teal, m8Bpal.tealInk, 1.5, 4),
  m8Btxt(58, 43, 'the Bohr speed α·c = 2.1877 × 10⁶ m/s', 11.5, m8Bpal.ink, 'start', '700'),
  m8Brect(50, 130, 106, 34, m8Bpal.amber, m8Bpal.orange, 1.5, 4),
  m8Btxt(58, 118, 'the floor Δv ≈ 5.79 × 10⁵ m/s', 11.5, m8Bpal.ink, 'start', '700'),
  m8Btxt(170, 152, '0.2646 ×', 12, m8Bpal.orange, 'start', '700'),
  m8Btxt(280, 225, 'about a quarter of the Bohr speed — the atom drawer bill', 11.5, m8Bpal.greenInk, 'middle', '600'),
])

const m8BSol3 = (): string => m8Bsvg(560, 260, 'Two mini screens side by side: the unmarked run shows three bright stripes, the marked run shows one smooth band, the marker buys knowledge and the stripes pay', [
  m8Brect(50, 60, 220, 120, m8Bpal.panel, m8Bpal.greenInk, 1.6, 6),
  m8Btxt(160, 50, 'unmarked slits', 12, m8Bpal.greenInk, 'middle', '700'),
  m8Bline(240, 70, 240, 170, m8Bpal.ink, 2),
  m8Brect(232, 96, 8, 48, m8Bpal.green, m8Bpal.greenInk, 1.2, 2),
  m8Brect(232, 74, 8, 24, m8Bpal.green, m8Bpal.greenInk, 1.2, 2),
  m8Brect(232, 140, 8, 24, m8Bpal.green, m8Bpal.greenInk, 1.2, 2),
  m8Btxt(160, 200, 'stripes', 11.5, m8Bpal.greenInk, 'middle', '600'),
  m8Brect(290, 60, 220, 120, m8Bpal.panel2, m8Bpal.amber, 1.6, 6),
  m8Btxt(400, 50, 'marked slits', 12, m8Bpal.amber, 'middle', '700'),
  m8Bline(480, 70, 480, 170, m8Bpal.ink, 2),
  m8Brect(472, 100, 8, 40, m8Bpal.sep, m8Bpal.orange, 1.2, 2),
  m8Brect(430, 76, 20, 20, m8Bpal.sep, m8Bpal.amber, 1.5, 3),
  m8Btxt(422, 90, 'the path tag', 11, m8Bpal.amber, 'end', '700'),
  m8Btxt(400, 200, 'no stripes', 11.5, m8Bpal.tealInk, 'middle', '600'),
  m8Btxt(280, 240, 'the marker buys knowledge; the stripes pay the bill', 12, m8Bpal.ink, 'middle', '600'),
])

const lessonMod8B: Lesson = {
  id: 'mod-complementarity-read',
  number: '8.2',
  title: 'Complementarity Read',
  concepts: [
    'complementarity principle',
    'which-path knowledge',
    'fringe visibility',
    'the Englert bound',
    'uncertainty pair',
    'wave face',
    'particle face',
    'confinement speed floor',
  ],
  objectives: [
    'state the complementarity claim in your own words and never misread it as a mood',
    'define V and D as measured numbers and price the bound V² + D² ≤ 1 rung by rung',
    'run the confinement walk: Δx = 0.1 nm → Δp → Δv ≈ 5.79e5 m/s, and compare it with the Bohr speed',
    'explain why one photon at a time still builds fringes and why marking the slits kills them',
    'choose the face per setup in exam questions: name the setup first, then the face',
  ],
  prerequisites: ['mod-the-duality-ledger', 'mod-uncertainty-pair'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The question 8.1 left open' },
    { kind: 'para', text: 'Lesson 8.1 laid four entries on one ledger. Light showed both faces: the photoelectric door priced photons one by one — the particle face. The interference door built stripes — the wave face. Matter showed both faces too: the cathode ray bent and tracked like a little ball — the particle face. The DG crystal split the electron beam into diffraction rings — the wave face. Four entries, one ledger, every number already priced in chapters 2 and 5.' },
    { kind: 'para', text: 'Now ask the question a careful child asks. Can ONE experiment show BOTH faces at once? Can a single run hand you stripes AND a record of which slit each photon took? The ledger has four entries, but no entry shows two faces together. Is that an accident? Or is it a law?' },
    { kind: 'para', text: 'Start at home, with a shadow. A shadow needs two things: a lamp and a wall. Take the wall away, and the light just flies on — no shadow anywhere. Take the lamp away, and the wall shows nothing at all. The shadow lives only in the paired setup. Change the setup, and you change what the world will tell you.' },
    { kind: 'para', text: 'That is the shape of this whole lesson. The two faces of light and matter are like the lamp and the wall: each is real, each is complete, but each needs its own arrangement to be seen. The question is not philosophical. It prices every duality question you will ever meet on an exam. So we will name the rule, then measure it, then price it — in numbers you can check with your own engine.' },
    { kind: 'heading', text: 'One setup, one face' },
    { kind: 'para', text: 'Niels Bohr gave the rule its name. He called it complementarity. Listen to the word: complement — things that complete each other, like the two halves of a torn ticket. Each half is real. Each half is whole. But no single half is the whole show, and the halves do not travel together.' },
    { kind: 'para', text: 'Here is the claim in its shortest dress. The wave face and the particle face are each complete — but no one experiment shows both at once. The setup that shows one face hides the other. To see the stripes, you must leave the slits unmarked. To learn the slit, you must give up the stripes. Not because the photon is shy. Because the readings themselves do not fit in one run.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by the complementarity principle', text: 'A pair of experimental faces is said to be complementary when each face can be shown completely in its own experimental arrangement, while no single arrangement can show both faces at once: gaining the readings that define one face necessarily erases the readings that define the other. In five-year-old words: one game at a time. If you watch which door the runner took, you never see the pattern she weaves. If you watch the pattern, nobody can tell you the door. Both games are real. You just cannot play both in one run.' },
    { kind: 'para', text: 'Read the callout slowly, twice. Complete: each face, alone, at full strength. Nothing is watered down. Never simultaneous: not in one run, with one arrangement. And notice what the claim is NOT. It does not say the photon changes its mind. It does not say light is moody. It says the two READINGS need two different SETUPS. It is a sentence about experiments, and we will keep it that way all lesson.' },
    { kind: 'para', text: 'Why should you believe such a claim? Because it can be measured. The next two sections give the two faces their own dials — a stripe dial and a knowledge dial — and then a bound that ties the dials together. The bound is arithmetic. You will price every rung of it yourself.' },
    { kind: 'figure', caption: 'The whole lesson in one drawing: panel A leaves the slits unmarked, and the screen collects five bright stripes — the wave face at full strength. Panel B tags each landing with a path marker, and the screen shows one smooth band — no stripes at all. One setup, one face.', svg: m8BFig1() },
    { kind: 'para', text: 'Look at the two panels in the figure above. Same source, same slits, same screen — only the tag differs. Panel A knows nothing about which slit; it gets everything about the stripes. Panel B knows the slit every time; it gets a smooth, even band. The wall-and-lamp lesson, drawn in light: change the arrangement, change what the world will tell you.' },
    { kind: 'heading', text: 'The which-path price: two dials, both measured' },
    { kind: 'para', text: 'To price the trade, we need numbers, not adjectives. Two dials. One reads the stripes. One reads the knowledge. Both come straight off instruments, and both are fractions between 0 and 1.' },
    { kind: 'para', text: 'The stripe dial is called the visibility, V. It reads off the screen itself. V = (Imax − Imin)/(Imax + Imin). Here Imax is the brightness of the brightest stripe row, and Imin is the brightness of the darkest row between stripes. Perfect stripes mean the dark rows are truly dark: Imin = 0, so V = 1. A smooth, even band means bright and dark rows are equal: Imax = Imin, so V = 0. Every experiment between the extremes lands between 0 and 1. The dial is measured, row by row, with a detector.' },
    { kind: 'para', text: 'The knowledge dial is called the which-path knowledge, D. It reads off the path detectors — the tags at the slits. D = 1 means every single landing is tagged to its slit: the apparatus could tell you, landing by landing, which door was taken. D = 0 means the run carries no marking optics at all: there is nothing to read, so nothing is known. Partial tagging — a marker that fires on some runs, or blurs its answers — gives a D between 0 and 1. The dial is measured from how well the tags predict the landings.' },
    { kind: 'para', text: 'Say it once more, because the whole bound rests on it: V and D are measured numbers. Not moods. Not interpretations. V comes from row brightnesses on a screen. D comes from tag records in a detector. Now the rule that ties the dials can be said without any fog at all.' },
    { kind: 'callout', tone: 'theorem', title: 'The Englert bound: the duality fence', text: 'For every run of a two-path experiment, the measured visibility V and the measured which-path knowledge D obey V² + D² ≤ 1. The bound is named for B.-G. Englert, who wrote the trade as arithmetic. Read it as a fence: the two dial squares, added together, may never pass one. Mark the slits perfectly (D = 1) and the fence forces V = 0 — no stripes. Leave the slits silent (D = 0) and the fence allows V = 1 — full stripes. Every partial marking lands strictly between.' },
    { kind: 'heading', text: 'Pricing the bound, rung by rung' },
    { kind: 'para', text: 'A bound you cannot compute is a slogan. So compute it. The derivation below takes the fence and prices the rungs your exams actually use: D = 0.6, D = 0.8, D = 0.28. Notice that the exam numbers are chosen so the squares come out exact — 0.36, 0.64, 0.0784, 0.9216 — and the square roots land on clean decimals. That is not luck. That is the question-setter borrowing the arithmetic you are about to run.' },
    { kind: 'para', text: 'Watch two moves as the derivation runs. First the isolate move: the knowledge square is never negative, so subtracting it from one leaves a ceiling, clean and honest. Then the root move: the ceiling is a square root, and the exam values are chosen so the root lands exact. After this block, every bound question in existence is two moves long.' },
    { kind: 'derivation', title: 'Pricing the Englert bound from D to V', statement: 'The bound V² + D² ≤ 1 ties the two dials. Given a measured knowledge D, the strongest stripes the screen may show follow in one line: isolate V, then take the root. Three rungs, each exact.', steps: [
      { label: 'State the bound', formula: 'V^2 + D^2 \\leq 1', explanation: 'One line holds the whole grammar: the two dial squares, added, may not pass one. V is the fringe visibility read off the screen; D is the which-path knowledge read off the tags.' },
      { label: 'Isolate the ceiling', formula: 'V \\leq \\sqrt{1 - D^2}', explanation: 'For a given measured knowledge D, this is the strongest the stripes may ever look. The bound prices the trade before any new experiment runs.' },
      { label: 'Price the D = 0.6 rung', formula: 'V \\leq \\sqrt{1 - 0.36} = \\sqrt{0.64} = 0.8', explanation: 'Six-tenths knowledge squares to 0.36. One minus that is 0.64. The root is exactly 0.8 — an exact square, no rounding anywhere.' },
      { label: 'Price the D = 0.8 rung', formula: 'V \\leq \\sqrt{1 - 0.64} = \\sqrt{0.36} = 0.6', explanation: 'Tighter tagging, dimmer stripes: as the knowledge climbs from 0.6 to 0.8, the visibility ceiling falls from 0.8 to 0.6.' },
      { label: 'Price the D = 0.28 rung', formula: 'V \\leq \\sqrt{1 - 0.0784} = \\sqrt{0.9216} = 0.96', explanation: 'A whisper of knowledge costs a whisper of stripes: 0.0784 comes off the square, and the root keeps 0.96 — again an exact square.' },
    ], result: 'V ≤ √(1 − D²) at every rung: D = 0 → 1; D = 0.6 → 0.8; D = 0.8 → 0.6; D = 0.28 → 0.96 — the bound never broken' },
    { kind: 'para', text: 'Walk the rungs again, out loud, because the words carry the physics. Six-tenths knowledge: stripes may still ride at four-fifths strength. Eight-tenths knowledge: stripes at three-fifths. A whisper, 0.28: stripes nearly perfect, 0.96. And the corners: no knowledge, full stripes; full knowledge, no stripes. Every unit of knowledge squares away an equal square of stripes. The two faces may share a run, but they share it dimmed, each by the other.' },
    { kind: 'para', text: 'And the corners are honest corners. At D = 1 the ceiling is exactly zero: a perfect path tag leaves nothing for the fringes, and the screen shows the smooth band of panel B. At D = 0 the ceiling is exactly one: the unmarked run of panel A may show its stripes in full. The bound never breaks — no measured pair has ever plotted outside the fence. That is what "never broken" means here: a fence with every data point inside or on it.' },
    { kind: 'figure', caption: 'The bound drawn as a fence: V² + D² ≤ 1 is the quarter circle from the pure wave corner (D = 0, V = 1) to the pure marker corner (D = 1, V = 0). The three priced rungs — (0.28, 0.96), (0.6, 0.8), (0.8, 0.6) — sit exactly ON the arc, and every real, imperfect experiment lands inside.', svg: m8BFig2() },
    { kind: 'para', text: 'The figure above is the whole bound in one picture. D runs across, V runs up. The arc is the fence; the shaded quarter is the legal region; the three colored dots are the priced rungs from the derivation, each sitting exactly on the arc. Real experiments waste some knowledge in sloppy tags, so their dots drift inside the region — but never, in any run ever recorded, outside it.' },
    { kind: 'table', head: ['which-path knowledge D', 'ceiling on V', 'the arithmetic', 'what the screen shows'], rows: [
      ['0', '1', 'nothing squares away', 'the pure wave face: full stripes'],
      ['0.28', '0.96', '1 − 0.0784 = 0.9216', 'nearly perfect stripes, a whisper of tagging'],
      ['0.6', '0.8', '1 − 0.36 = 0.64', 'stripes at four-fifths strength'],
      ['0.8', '0.6', '1 − 0.64 = 0.36', 'stripes at three-fifths strength'],
      ['1', '0', 'everything squares away', 'the pure particle face: a smooth band'],
    ] },
    { kind: 'para', text: 'Keep the table beside you when you revise. Read one row aloud, from left to right, as a sentence: knowledge 0.6 measured, so the ceiling is 0.8, because one minus 0.36 is 0.64, so the screen may show stripes at four-fifths strength. That sentence is a complete exam answer. The bound gives you the ceiling, the arithmetic gives you the digits, and the screen gives you the meaning.' },
    { kind: 'heading', text: 'The same grammar in the position drawer' },
    { kind: 'para', text: 'The two-dial trade is not special to slits. The same grammar sits under every pair of readings physics can take. The most famous pair: where is the particle, and how is it moving? Position and momentum. This section walks the same fence in that new drawer, and the fence prices in the same kind of exact arithmetic.' },
    { kind: 'para', text: 'Picture a bead in a drawer. If the drawer is wide, the bead may sit anywhere inside it — its position is blurry, its freedom large. If the drawer is narrow, you know where the bead can be — but physics charges for that knowledge. Squeeze the drawer and the bead refuses to also have a tidy speed. The narrower the drawer you allow, the wider the speed spread you must accept. That is the grammar, at home first.' },
    { kind: 'equation', latex: '\\Delta x\\,\\Delta p \\geq \\frac{\\hbar}{2} = 5.2728591\\times 10^{-35}\\ \\text{J}\\cdot\\text{s}', note: 'The ch.5 grammar re-read: Δx is the position spread, Δp the momentum spread, and ħ/2 the floor product — one constant from the CODATA-2018 register, h/(4π).' },
    { kind: 'para', text: 'Define the spreads precisely, because the pair is a measured statement, not a shrug. Δx is not a wall. It is the width of the region the particle is held inside — the spread of positions the run allows. Δp is the spread of momentums the particle then carries. The pair says one thing and one thing only: the product of those two spreads may not fall below ħ/2. That floor is ħ/2 = 5.2728591 × 10⁻³⁵ J·s — a constant of the world, pinned in the CODATA-2018 register.' },
    { kind: 'para', text: 'You met this pair in lesson 5.3, the uncertainty lesson. Now read it again with new eyes. It is the SAME grammar as V² + D² ≤ 1, in a different drawer. Sharpen one reading — squeeze the position — and the other reading must blur — the momentum spreads. The bound holds the floor either way. Both bounds are arithmetic. Neither is a mood.' },
    { kind: 'figure', caption: 'The uncertainty drawer drawn as a trade: the curve hugs the floor product Δx·Δp = ħ/2 = 5.2728591 × 10⁻³⁵ J·s. The atom drawer at Δx = 0.1 nm pays Δp = 5.27 × 10⁻²⁵ kg·m/s; the ten-times-wider drawer at 1 nm pays a tenth of that bill. Shrink the drawer, the momentum bill grows.', svg: m8BFig3() },
    { kind: 'para', text: 'The figure above shows the trade as a falling curve. Wide drawer (right side): small momentum bill. Narrow drawer (left side): the bill towers. The two marked points are the registers this lesson prices: the atom drawer at 0.1 nm, and the ten-times-more-room drawer at 1 nm. The curve is the fence; the points sit where the exams sit.' },
    { kind: 'para', text: 'Now walk the atom drawer honestly, digit by digit. An electron is held inside a region of width Δx = 0.1 nm — the size of an atom. The pair demands Δp ≥ ħ/(2Δx). Feed the register: ħ/2 = 5.2728591 × 10⁻³⁵ J·s, so the momentum floor is Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s. Divide by the electron mass, 9.1093837015 × 10⁻³¹ kg, and the speed floor reads Δv ≥ 578838.1806073801 m/s — call it 5.79 × 10⁵ m/s. The worked chain, step by step:' },
    { kind: 'example', title: 'The atom drawer, worked end to end', steps: [
      'Sol. State the drawer: Δx = 0.1 nm = 1 × 10⁻¹⁰ m — the size of an atom, the tightest drawer the exams ask about.',
      'Now, write the pair: Δx·Δp ≥ ħ/2, with ħ/2 = 5.2728591 × 10⁻³⁵ J·s from the register.',
      'So, isolate the bill: Δp ≥ (ħ/2)/Δx = 5.2728591 × 10⁻³⁵ ÷ 1 × 10⁻¹⁰ = 5.272859088230783 × 10⁻²⁵ kg·m/s.',
      'Check, the product: 1 × 10⁻¹⁰ m × 5.272859088230783 × 10⁻²⁵ kg·m/s = 5.2728591 × 10⁻³⁵ J·s — exactly ħ/2, so the atom drawer sits ON the bound, the tightest legal case.',
      'Hence the atom cannot hold an electron gently: the drawer width forces the momentum bill, pinned by the register to the last digit.',
    ], answer: 'Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s at Δx = 0.1 nm — the ħ/2 floor, priced.' },
    { kind: 'para', text: 'A momentum bill of 5.272859088230783 × 10⁻²⁵ kg·m/s is abstract. Turn it into a speed and it becomes vivid. Divide by the electron mass: Δv ≥ 578838.1806073801 m/s. Now compare. The Bohr speed — the electron pace in the hydrogen ground state — is α·c = 2187691.2636430627 m/s, shipped in chapter 3 as 2.1877 × 10⁶ m/s. The drawer floor is 0.2646 of that: about a quarter of the Bohr speed. And against light itself, c = 2.99792458 × 10⁸ m/s, the floor is 0.00193 — under 0.2 percent. Big on the atomic scale. Small on the light scale. Both honest, both engine-checked.' },
    { kind: 'figure', caption: 'The confinement ladder drawn to scale: the Bohr speed 2.1877 × 10⁶ m/s as the long teal bar, the atom-drawer speed floor 5.79 × 10⁵ m/s as the amber bar at 0.2646 of it. Light itself, 2.99792458 × 10⁸ m/s, would need a bar about 137 times longer — the floor sits under 0.2 percent of that.', svg: m8BFig4() },
    { kind: 'para', text: 'Read the bars in the figure above and hold the lesson: the atom drawer forces a speed spread about a quarter of the Bohr speed. No experiment can shrink it below the bound. This is why the electron in an atom is never still and never slow — the confinement IS the grammar, priced. The uncertainty pair is not a warning about clumsy instruments. It is the fence, drawn in the position drawer, and the atom lives right on it.' },
    { kind: 'example', title: 'The ten-room drawer: the trade worked both ways', steps: [
      'Sol. Widen the drawer: Δx = 1 nm = 10 × 0.1 nm — ten times the room the atom allowed.',
      'Now, run the same pair: Δp ≥ ħ/(2Δx) = 5.2728591 × 10⁻³⁵ ÷ 1 × 10⁻⁹ = 5.272859088230783 × 10⁻²⁶ kg·m/s.',
      'Check, the trade: ten times the room gave a tenth the momentum bill — the product still pins at ħ/2 = 5.2728591 × 10⁻³⁵ J·s.',
      'So, convert to speed: Δv = Δp/m_e = 57883.81806073801 m/s ≈ 5.79 × 10⁴ m/s — ten times gentler than the atom drawer.',
      'Hence the grammar works both ways: squeeze and the bill towers; release and it gentles — the fence never moves, only the point on it.',
    ], answer: 'Δx = 1 nm → Δp ≥ 5.272859088230783 × 10⁻²⁶ kg·m/s, Δv ≈ 5.79 × 10⁴ m/s — a tenth the atom-drawer bill.' },
    { kind: 'heading', text: 'Why not both at once: the honest physics' },
    { kind: 'para', text: 'Why does the tag dim the stripes? Here is the honest chain. To learn which slit a photon took, something must carry that information out of the apparatus — a glint at the slit, a recoil, some physical exchange. The tag is not free. The exchange is the price the which-path dial reads. And the bound says the price is real: knowledge squared comes off the stripes squared.' },
    { kind: 'para', text: 'Be careful with the story you tell here. It is tempting to say "the marker knocked the photon off course — fix the marker and the stripes come back." That story is too small. The bound is deeper than any one disturbance tale: it ties the READINGS themselves, whatever the mechanism. A cleverer marker does not dodge the fence. It only moves your dot along the arc, from the wave corner toward the marker corner.' },
    { kind: 'para', text: 'Now the single-photon register, named gently because exams love it. Send one photon in the apparatus at a time — minutes or hours between landings — with the slits unmarked. Each landing is one dot. But dot after dot, the dots land on the stripe rows and avoid the dark rows, and the stripes build up over time. The wave face needs no crowd. It needs the unmarked setup, and the crowd is only for SEEING the pattern.' },
    { kind: 'para', text: 'Add the path optics to that same single-photon run and the story stays honest: the tags now record D landing by landing, and the bound charges for it — the stripes fade, rung by rung, exactly as the fence allows. The pattern fades per the bound, not per the crowd.' },
    { kind: 'callout', tone: 'insight', title: 'One grammar, two drawers', text: 'The lesson has shown you the same fence twice. Drawer one, the slits: visibility against which-path knowledge, V² + D² ≤ 1. Drawer two, the track: position spread against momentum spread, Δx·Δp ≥ ħ/2. Same shape, same honesty, same arithmetic discipline: two readings trade against a pinned constant, and neither reading can be sharpened for free. When an exam shows you any "you cannot know both" setup, reach for the fence that fits the drawer.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: three misreads to refuse', text: 'First misread: "the photon decides which face to show." No — the SETUP decides what can be read; nothing needs a mind. Second misread: "better detectors will break the bound." No — the bound ties the readings, not the craftsmanship; a better tag only sharpens D, and the fence charges it. Third misread: "this is poetry, not physics." No — V is row brightness, D is tag records, ħ/2 is a pinned constant; every claim in this lesson is a measured number or arithmetic on one.' },
    { kind: 'heading', text: 'The exam register' },
    { kind: 'para', text: 'How does this lesson meet the paper? JEE Main and NEET ask the duality face per setup: given an experiment, name the face and say why. Boards ask the complementarity sentence itself: state the principle, draw the two panels, name what the marker does. The deep books — quantum mechanics, when you reach that shelf — price the formal bound with its full mathematical dress. Your job today is the habit that unlocks all three.' },
    { kind: 'para', text: 'The chapter arc taught you the order: understand first, aim second. The bound is the understanding. The census is the aim. The table below is the aim written in five rows — memorize the pattern behind the rows, and every fresh question becomes an old friend in a new hat.' },
    { kind: 'table', head: ['the setup', 'what it prices', 'the face shown'], rows: [
      ['photoelectric cell', 'photon energy, one photon at a time', 'the particle face'],
      ['two slits, unmarked', 'fringe spacing, visibility V', 'the wave face'],
      ['cathode ray, tracked', 'a bent, trackable path', 'the particle face'],
      ['DG crystal, electrons', 'diffraction rings at 1.77 Å', 'the wave face'],
      ['two slits, marked', 'which-path knowledge D', 'the face the bound allows: dimmed stripes'],
    ] },
    { kind: 'para', text: 'Read the census table row by row and notice the pattern: the SETUP carries the face. Light on metal shows particles; slits show waves; tracked beams show particles; crystals show waves. No row shows both at full strength — the last row shows exactly what the bound permits, dimmed stripes bought with knowledge. That is the whole exam logic in five rows.' },
    { kind: 'list', marker: 'roman', items: [
      'Name the setup first: photoelectric, slits, crystal, tracked beam — the apparatus decides the drawer.',
      'Name the face second: particle readings or wave readings, per the census table above.',
      'Name the measured numbers third: V from row brightness, D from tag records, Δx and Δp from the spreads.',
      'Price the bound last: V² + D² ≤ 1 for the slit drawer, Δx·Δp ≥ ħ/2 for the track drawer — exact squares, exact registers.',
    ] },
    { kind: 'para', text: 'The roman list above is the habit, four moves long. Walk it on any duality question and the answer assembles itself. Setup, face, numbers, bound. No guessing. No mood language. And when the question hands you D = 0.6 or D = 0.28, you already know the ceiling to the last digit, because you priced those rungs yourself in this lesson.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: what this lesson feeds', text: 'Carry these numbers and this habit. The bound rungs: D = 0 → V ≤ 1; D = 0.6 → V ≤ 0.8; D = 0.8 → V ≤ 0.6; D = 0.28 → V ≤ 0.96 — all exact squares, all one line of arithmetic each. The drawer registers: ħ/2 = 5.2728591 × 10⁻³⁵ J·s; the atom drawer Δx = 0.1 nm → Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s → Δv ≥ 5.79 × 10⁵ m/s; the wide drawer Δx = 1 nm → Δv ≈ 5.79 × 10⁴ m/s. The comparison: the floor is 0.2646 of the Bohr speed α·c = 2.1877 × 10⁶ m/s and under 0.2 percent of light speed. Boards ask the sentence; JEE Main and NEET ask the face per setup; the deep books ask the bound itself.' },
    { kind: 'heading', text: 'The honesty beat' },
    { kind: 'para', text: 'One last paragraph, and it is the most examinable one. Complementarity is a statement about experiments, not about moods. It does not say nature is shy or mysterious. It says: the two readings need two setups, the readings are measured, and the trade between them obeys a fence you can price. V is brightness rows. D is tag records. ħ/2 is a pinned constant. The bound is squares and roots. Nothing here is poetry, and nothing here is invented — every digit in this lesson came out of the register and through the engine.' },
    { kind: 'para', text: 'So carry the lesson as a tool, not a tale. When a question shows you stripes, ask what the tags could read. When a question hands you knowledge, price the ceiling. When a question squeezes an electron into an atom, pay the momentum bill — 5.79 × 10⁵ m/s of it. The fence holds everywhere, in every drawer, in every run. Next lesson steps back from the fence to see the whole map: the four deep doors, and where the deep books wait.' },
    { kind: 'formula', name: 'The Englert bound', latex: 'V^2 + D^2 \\leq 1', note: 'The duality fence, priced rung by rung: D = 0 → V ≤ 1; D = 0.6 → V ≤ 0.8 (1 − 0.36 = 0.64); D = 0.8 → V ≤ 0.6 (1 − 0.64 = 0.36); D = 0.28 → V ≤ 0.96 (1 − 0.0784 = 0.9216). Every measured pair inside or on the fence.' },
    { kind: 'formula', name: 'Fringe visibility', latex: 'V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}', note: 'The stripe dial, measured off the screen: perfect stripes give Imin = 0 and V = 1; a smooth band gives Imax = Imin and V = 0.' },
    { kind: 'formula', name: 'The uncertainty pair', latex: '\\Delta x\\,\\Delta p \\geq \\frac{\\hbar}{2},\\qquad \\frac{\\hbar}{2} = 5.2728591\\times 10^{-35}\\ \\text{J}\\cdot\\text{s}', note: 'The same grammar in the position drawer. The atom drawer Δx = 0.1 nm forces Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s.' },
    { kind: 'formula', name: 'The confinement speed floor', latex: '\\Delta v \\geq \\frac{\\hbar}{2\\,m\\,\\Delta x}', note: 'The drawer bill as a speed: for an electron at Δx = 0.1 nm, Δv ≥ 578838.1806073801 m/s ≈ 5.79 × 10⁵ m/s — 0.2646 of the Bohr speed α·c = 2.1877 × 10⁶ m/s.' },
    { kind: 'terms', items: [
      { term: 'complementarity principle', def: 'the claim that the wave face and the particle face are each complete in their own experimental arrangement, while no single arrangement shows both at once' },
      { term: 'wave face', def: 'the readings that show interference: stripes, fringe spacing, visibility — the door the unmarked slits open' },
      { term: 'particle face', def: 'the readings that show one landing, one track, one counted photon — the door the photoelectric cell and the tagged slit open' },
      { term: 'visibility V', def: 'the stripe dial: V = (Imax − Imin)/(Imax + Imin), measured from the row brightnesses; 1 is perfect stripes, 0 is a smooth band' },
      { term: 'which-path knowledge D', def: 'the knowledge dial: how well the tags at the slits predict each landing; 1 is full tagging, 0 is no marking optics' },
      { term: 'the Englert bound', def: 'the fence V² + D² ≤ 1 tying the two dials: knowledge squared comes off the stripes squared, at every run' },
      { term: 'the uncertainty pair', def: 'the same fence in the position drawer: Δx·Δp ≥ ħ/2, with ħ/2 = 5.2728591 × 10⁻³⁵ J·s pinned by the register' },
      { term: 'the Bohr speed', def: 'α·c = 2187691.2636430627 m/s ≈ 2.1877 × 10⁶ m/s — the electron pace in the hydrogen ground state, the yardstick for the confinement floor' },
    ] },
    { kind: 'quiz', items: [
      { q: 'One apparatus, one run: what may it show?',
        options: [
          'both faces at full strength, if the light is bright enough',
          'the wave face on odd days and the particle face on even days',
          'whichever face the photon feels like showing on that run',
          'one face only: the setup that reads one face erases the readings for the other',
          'neither face — a single run is too small to show anything at all',
        ],
        answer: 3,
        explain: 'Complementarity is a claim about setups: the arrangement that reads one face destroys the readings that define the other, so one run shows one face. Option 0 buys brightness as if it were a second setup — brightness changes how many runs, never what can be read. Options 1 and 2 make the face a property of calendars or moods; the faces belong to the apparatus. Option 4 overcorrects: each face alone shows completely — complete, just never simultaneous.' },
      { q: 'A which-path mark reads D = 0.6 on a two-slit run. The bound prices the strongest fringes the screen may still show as:',
        options: [
          'V = 1 — knowing the path cannot touch the stripes',
          'V = 0.8 — from 1 − 0.36 = 0.64 and the exact square root',
          'V = 0.6 — the knowledge subtracts straight from the visibility',
          'V = 0.4 — the visibility pays one for one with the knowledge',
          'V = 0 — any knowledge at all kills every stripe on the screen',
        ],
        answer: 1,
        explain: 'The Englert bound is quadratic: V² ≤ 1 − D² = 1 − 0.36 = 0.64, and the square root of 0.64 is exactly 0.8. Option 0 ignores the fence; option 2 reads D as a straight discount, wrong because the bound charges squares, not values; option 3 doubles the payment; option 4 overstates the price — only the perfect marker D = 1 forces V = 0, and 0.6 of knowledge leaves 0.8 of stripes.' },
      { q: 'An electron sits in a drawer of width Δx = 0.1 nm. The uncertainty pair puts a floor on its speed spread. The floor reads:',
        options: [
          'Δv ≈ 5.79 × 10⁵ m/s — about a quarter of the Bohr speed',
          'Δv ≈ 5.79 × 10⁵ km/s — a spread faster than light itself',
          'Δv = 0 — a narrow drawer limits position but never speed',
          'Δv ≈ 5.79 × 10² m/s — a gentle, almost classical stroll',
          'Δv = c = 2.99792458 × 10⁸ m/s — the drawer ejects the electron at light speed',
        ],
        answer: 0,
        explain: 'The pair gives Δp ≥ ħ/(2Δx) = 5.272859088230783 × 10⁻²⁵ kg·m/s, and dividing by the electron mass gives Δv ≥ 578838.1806073801 m/s ≈ 5.79 × 10⁵ m/s — 0.2646 of the Bohr speed and under 0.2 percent of light. Option 1 misconverts metres to kilometres (that would beat light); option 2 denies the fence; option 3 drops three orders of magnitude; option 4 sets the SPREAD equal to light speed, a category error.' },
      { q: 'Unmarked slits, one photon in the apparatus at a time, hours of runs. What collects on the screen?',
        options: [
          'one bright dot that never moves — one photon, one dot, forever',
          'a smooth, even glow — the lonely photons average into a plain band',
          'two bright dots — each photon lands behind the slit it took',
          'darkness — single photons are too feeble to make a mark',
          'the full stripe pattern — each dot lands where the wave says, and the stripes build dot by dot',
        ],
        answer: 4,
        explain: 'With no marking optics, D = 0, so the bound leaves V ≤ 1: the wave face at full strength, built one landing at a time. Option 0 is right that one photon makes one dot and wrong that the dot never moves — the dots scatter along the stripe rows. Option 1 is the marked-screen read; option 2 is the two-door habit from a world without fences; option 3 forgets the detector clicks every landing.' },
      { q: 'The pair Δx·Δp ≥ ħ/2 belongs to the same grammar as V² + D² ≤ 1. What do the two bounds share?',
        options: [
          'nothing — one is a rule for light and the other a rule for stones',
          'both are guesses about what clumsy detectors fail to see',
          'both are rounding habits for sloppy lab work',
          'both trade two readings against each other: sharpen one, blur the other, the product or the square sum never falls below the pinned floor',
          'both hold only for photons — electrons live by different rules',
        ],
        answer: 3,
        explain: 'The shared thing is the fence shape: two readings trade against a pinned constant — ħ/2 in the position drawer, one in the visibility drawer — and neither reading sharpens for free. Option 0 is false: the DG crystal put electrons under the wave face, so the grammar is universal. Options 1 and 2 demote exact arithmetic to excuses; the bounds are measured floors, not apologies. Option 4 forgets chapter 5 and the atom drawer this very lesson priced.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'In one breath: what does complementarity claim, and what does it NOT claim?',
          solution: [
            'Sol. State the claim: the wave face and the particle face are each complete — but no ONE experiment shows both at once; the apparatus chooses which readings the run will allow.',
            'Now, fence off the misreads: it does not say light changes its mind, and it does not say knowing more makes physics vague — it says the two READINGS need two different SETUPS.',
            'Hence the sentence to carry: complete, but never simultaneous — a statement about experiments, not about moods.',
          ],
          answer: 'Complete but never simultaneous: each face shows at full strength in its own setup; no one run shows both.' },
        { q: 'Name the two measured numbers of the duality grammar and say, for each, what instrument reading sets it.',
          solution: [
            'Sol. Take the stripes first: the visibility V reads off the screen itself — V = (Imax − Imin)/(Imax + Imin) — so perfect stripes give V = 1 and a smooth band gives V = 0.',
            'Now, take the knowledge: the which-path knowledge D reads off the path detectors — D = 1 when every landing is tagged to its slit, D = 0 when the run carries no marking optics at all.',
            'Check, the units: both are pure fractions between 0 and 1 — no joules, no metres — because each measures a share of the best possible reading.',
            'Hence the grammar has two dials, one per face: V for the wave face, D for the particle face — measured, never guessed.',
          ],
          answer: 'V from the screen rows via (Imax − Imin)/(Imax + Imin); D from the tag records; both measured fractions between 0 and 1.' },
      ] },
      { level: 'L2', questions: [
        { q: 'exam-style: A two-slit run carries which-path optics that reads D = 0.6. Price the strongest fringes the screen may show.',
          solution: [
            'Sol. Write the bound: V² + D² ≤ 1, with D = 0.6 already measured on the tags.',
            'Now, isolate the ceiling: V ≤ √(1 − D²) = √(1 − 0.36) = √0.64.',
            'So, take the root: √0.64 = 0.8 — an exact square, no rounding anywhere.',
            'Hence the fringes may ride at four-fifths of full strength, and never stronger: the bound never breaks.',
          ],
          answer: 'V ≤ 0.8 — exact, from 1 − 0.36 = 0.64 and √0.64 = 0.8.',
          figures: [{ caption: 'The priced rung drawn on the fence: D = 0.6 climbs to the arc, and the arc hands back V = 0.8 through 1 − 0.36 = 0.64.', svg: m8BSol1() }] },
        { q: 'Tighten the tagging to D = 0.8. What is the ceiling on V now, and how did the extra knowledge dim the stripes?',
          solution: [
            'Sol. Square the knowledge: D² = 0.64, so the fence leaves 1 − 0.64 = 0.36 for the wave face.',
            'Now, take the root: V ≤ √0.36 = 0.6.',
            'Check, the step from the last rung: at D = 0.6 the ceiling was 0.8; the extra 0.2 of knowledge cost exactly 0.2 of visibility — on this rung the squares trade one for one.',
            'Hence more knowledge, dimmer stripes: V ≤ 0.6, and the payment is arithmetic, not noise.',
          ],
          answer: 'V ≤ 0.6 — from 1 − 0.64 = 0.36; the stripes fall from 0.8 to 0.6 as D climbs from 0.6 to 0.8.' },
        { q: 'A whisper of tagging: D = 0.28. Price the ceiling on V exactly.',
          solution: [
            'Sol. Square the whisper: 0.28² = 0.0784.',
            'Now, subtract from one: 1 − 0.0784 = 0.9216.',
            'So, take the root: √0.9216 = 0.96 — again an exact square.',
            'Hence a tiny path-knowledge tax barely dims the wave face: V ≤ 0.96, stripes nearly perfect while the slit is no longer perfectly hidden.',
          ],
          answer: 'V ≤ 0.96 — exact, from 1 − 0.0784 = 0.9216.' },
      ] },
      { level: 'L3', questions: [
        { q: 'An electron sits in a drawer of width Δx = 0.1 nm — the size of an atom. Price the floor on its momentum spread Δp.',
          solution: [
            'Sol. Write the pair: Δx·Δp ≥ ħ/2, with ħ/2 = 5.2728591 × 10⁻³⁵ J·s from the register.',
            'Now, isolate the floor: Δp ≥ (ħ/2)/Δx = 5.2728591 × 10⁻³⁵ ÷ 1 × 10⁻¹⁰ kg·m/s.',
            'So, divide: the floor reads Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s.',
            'Check, the product: 1 × 10⁻¹⁰ m × 5.272859088230783 × 10⁻²⁵ kg·m/s = 5.2728591 × 10⁻³⁵ J·s — exactly ħ/2, the tightest legal case.',
            'Hence the atom drawer forces a pinned momentum bill: 5.272859088230783 × 10⁻²⁵ kg·m/s, not one digit less.',
          ],
          answer: 'Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s — the ħ/2 floor at the atom drawer.' },
        { q: 'Turn that momentum floor into a speed floor Δv for the same electron.',
          solution: [
            'Sol. Divide by the mass: Δv = Δp/m_e, with m_e = 9.1093837015 × 10⁻³¹ kg from the register.',
            'Now, run the division: 5.272859088230783 × 10⁻²⁵ ÷ 9.1093837015 × 10⁻³¹ = 578838.1806073801 m/s.',
            'So, round honestly: Δv ≈ 5.79 × 10⁵ m/s — the speed spread the atom drawer forces on any electron it holds.',
            'Hence confinement has a speed bill: about 5.79 × 10⁵ m/s, and no experiment can price it below the bound.',
          ],
          answer: 'Δv ≥ 578838.1806073801 m/s ≈ 5.79 × 10⁵ m/s.',
          figures: [{ caption: 'The speed bill beside the yardstick: the floor bar reaches 0.2646 of the Bohr speed bar — about a quarter of the electron pace in hydrogen.', svg: m8BSol2() }] },
        { q: 'Quote the ħ/2 register and confirm it three ways: from h, from the floor product, and as the fence the drawer cannot dodge.',
          solution: [
            'Sol. Take the register: ħ = h/(2π) = 1.0545718176 × 10⁻³⁴ J·s, so ħ/2 = 5.2728591 × 10⁻³⁵ J·s.',
            'Now, check it from h directly: h/(4π) = 6.62607015 × 10⁻³⁴ ÷ 12.566370614359172 = 5.272859088230783 × 10⁻³⁵ J·s — the same number, digit for digit.',
            'Check, the floor product: (1 × 10⁻¹⁰ m) × (5.272859088230783 × 10⁻²⁵ kg·m/s) = 5.272859088230783 × 10⁻³⁵ J·s — the register again.',
            'Hence ħ/2 is the hinge of the whole drawer: one constant, three arrivals, zero freedom.',
          ],
          answer: 'ħ/2 = 5.2728591 × 10⁻³⁵ J·s — from h/(4π), from the floor product, and as the drawer fence.' },
      ] },
      { level: 'L4', questions: [
        { q: 'exam-style: Marked slits kill the stripes. Explain the kill in three moves: what the marker does, what the bound says, what the screen shows.',
          solution: [
            'Sol. Move one, the marker: to learn the slit, the path optics must touch each landing — a glint, a recoil, some exchange — and how well that exchange tags the landing is exactly what D measures.',
            'Now, move two, the bound: with D up, the fence reads V² ≤ 1 − D² — every unit of knowledge squares away an equal square of stripes.',
            'So, move three, the screen: at D = 1 the ceiling is V = 0, a smooth band; at D = 0.6 the stripes may still ride at 0.8.',
            'Hence the kill is not mystery but arithmetic: the marker buys knowledge, the fence charges the wave face, and the screen displays the receipt.',
          ],
          answer: 'The marker buys knowledge D; the fence charges V² ≤ 1 − D²; the screen shows stripes only as strong as the receipt allows.',
          figures: [{ caption: 'The receipt, drawn: the unmarked screen keeps its three bright stripes; the tagged screen shows one smooth band — knowledge bought, stripes paid.', svg: m8BSol3() }] },
        { q: 'Unmarked slits, one photon in the apparatus at a time. Why do fringes still build over hours?',
          solution: [
            'Sol. Follow one run: the photon leaves the source alone, meets both slits unmarked, and lands as ONE dot — the click is the particle face of that single landing.',
            'Now, add the runs: dot after dot, the landings avoid the dark rows and pile onto the bright rows — the wave shape needs no crowd, only the unmarked setup.',
            'Check, the grammar: no path optics means D = 0, so the fence leaves V ≤ 1 — the wave face at full strength, one landing at a time.',
            'Hence the stripes are the statistics of the landings, not a tug of war between photons: the crowd is only for SEEING the pattern.',
          ],
          answer: 'One photon, one dot; many runs, the stripes — D = 0 leaves V ≤ 1, so the wave face builds at full strength over time.' },
        { q: 'What shape does the bound V² + D² ≤ 1 draw, and why is "never broken" the honest reading of it?',
          solution: [
            'Sol. Draw the pair: V up, D across, both between 0 and 1 — the fence V² + D² = 1 is a quarter circle from the pure wave corner to the pure marker corner.',
            'Now, place the priced rungs: (0, 1) and (1, 0) are the corners; (0.28, 0.96), (0.6, 0.8) and (0.8, 0.6) sit exactly ON the arc.',
            'Check, the inside: any pair with V² + D² < 1 is legal too — real tags waste some knowledge, so experiments land inside or on the arc.',
            'Hence "never broken" means: no run, however clever, has ever plotted outside the quarter circle — the fence has held every measured pair.',
          ],
          answer: 'A quarter circle in the V-D plane; every measured pair sits inside or on it — that is what never broken means.' },
      ] },
      { level: 'L5', questions: [
        { q: 'exam-style: For each setup, name the face it shows — the photoelectric cell, the unmarked two slits, the tracked cathode ray, the DG crystal — then state the habit the four reads teach.',
          solution: [
            'Sol. Take the doors in order: the photoelectric cell prices photons one by one — the particle face; the unmarked slits build stripes — the wave face; the tracked cathode ray bends like a little ball — the particle face; the DG crystal diffracts the beam — the wave face.',
            'Now, read the pattern: the SETUP carries the face — light on metal and tracked beams read particles; slits and crystals read waves.',
            'So, state the habit: read the question for the apparatus first, then announce the face — never the reverse.',
            'Hence the census: two particle doors, two wave doors, zero doors that show both at full strength — complementarity, already on the exam table before any bound is quoted.',
          ],
          answer: 'Photoelectric cell and cathode track: the particle face. Unmarked slits and the DG crystal: the wave face. Habit: name the setup first, then the face.' },
        { q: 'exam-style: Compare the atom-drawer speed floor with the Bohr speed and with light speed — price both ratios from the registers.',
          solution: [
            'Sol. Gather the registers: Δv ≥ 578838.1806073801 m/s; the Bohr speed α·c = 2187691.2636430627 m/s, shipped as 2.1877 × 10⁶ m/s; light c = 2.99792458 × 10⁸ m/s.',
            'Now, divide by the Bohr speed: 578838.1806073801 ÷ 2187691.2636430627 = 0.2646 — the atom drawer forces about a quarter of the Bohr speed as a bare minimum spread.',
            'Check, against light: 578838.1806073801 ÷ 2.99792458 × 10⁸ = 0.00193 — under 0.2 percent of c, so the floor is honest to state with no relativity needed.',
            'Hence the ladder: a quarter of the Bohr speed, a fifth of a percent of light — big on the atomic scale, small on the light scale.',
          ],
          answer: 'Δv/(α·c) = 0.2646 (about a quarter of the Bohr speed); Δv/c = 0.00193 (under 0.2 percent of light).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive Δp ≥ ħ/(2Δx) from the uncertainty pair, then price the ten-times-more-room case: the same electron in a Δx = 1 nm drawer.',
          solution: [
            'Sol. Start at the pair: Δx·Δp ≥ ħ/2 — the product of the two spreads has a floor set by ħ/2 alone.',
            'Now, isolate: divide both sides by the positive spread Δx — Δp ≥ ħ/(2Δx), the momentum bill per unit of room.',
            'Take the bigger drawer: Δx = 1 nm = 10 × 0.1 nm, so the bill falls ten-fold: Δp ≥ 5.272859088230783 × 10⁻²⁶ kg·m/s.',
            'Check, the speed: Δv = Δp/m_e = 57883.81806073801 m/s ≈ 5.79 × 10⁴ m/s — ten times gentler than the atom drawer.',
            'Hence the trade is inverse and exact: ten times the room, a tenth the bill, the product pinned at ħ/2 either way.',
          ],
          answer: 'Δp ≥ ħ/(2Δx); at Δx = 1 nm: Δp ≥ 5.272859088230783 × 10⁻²⁶ kg·m/s and Δv ≈ 5.79 × 10⁴ m/s.' },
        { q: 'Argue the bound from the two-panel experiment — no formula beyond V² + D² ≤ 1 priced. The unmarked panel reads V = 1, D = 0; the perfectly marked panel reads D = 1, V = 0. Why must every partial marking land inside the quarter circle?',
          solution: [
            'Sol. Fix the corners: the unmarked panel gives perfect stripes and zero path knowledge — the pair (D, V) = (0, 1); the perfectly marked panel gives full knowledge and a smooth band — (1, 0).',
            'Now, dial the marker from off to on: the knowledge D climbs continuously from 0 toward 1, and the stripes fade continuously — no run jumps outside the two ends.',
            'Take the honest bookkeeping: at every dial setting, V and D are measured on the SAME run, and the reading that adds knowledge is the reading that fades stripes — the two dials are not free.',
            'So, plot the rungs: (0.28, 0.96), (0.6, 0.8), (0.8, 0.6) — each sits exactly on V² + D² = 1, and sloppier tags land strictly inside.',
            'Hence the bound is the fence the two-panel experiment walks: from corner to corner, always inside or on the quarter circle — that is complementarity, priced.',
          ],
          answer: 'Dialing the marker walks the pair from (0, 1) toward (1, 0) along or inside V² + D² = 1 — the fence no run has crossed.' },
      ] },
    ] },
  ],
}
export { lessonMod8B }

/* ==================================================================
/**
 * SEAT C — lesson 8.3 "The Deep Map" (id mod-the-deep-map, export
 * lessonMod8C). EXAM-GAP LANE RUN 68 whole-chapter swarm, job 555249,
 * THE BOOK CLOSE: modern-physics ch.8 'The Modern Synthesis', part file
 * for the orchestrator to assemble into ch-08.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch08-wip/
 * GROUND.md (the census of pin_check_mod8.py, 152/152 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch08-wip/v-mod8C.ts (94/94 GREEN) — the
 * engine wins over prose. THE SEAT C REGISTER: door one, quantum mechanics,
 * the particle in a box E_n = n²h²/(8mL²) at L = 1 nm — E₁ = 0.376030 eV,
 * E₂ = 4E₁ = 1.504121 eV, E₃ = 9E₁ = 3.384271 eV, the 1→2 jump ΔE = 3E₁ =
 * 1.1280904878502123 eV → photon λ = 1099.06 nm (infrared, named honestly —
 * a box emits no visible line); door two, atomic physics — α =
 * 7.2973525693e-3 (1/α = 137.035999084), μ_B = 9.2740100783e-24 J/T =
 * 5.788382e-5 eV/T, the 21 cm register ν = 1.42040575177e9 Hz → λ =
 * 21.106114 cm, E = 5.874326e-6 eV; door three, nuclear physics — the
 * liquid-drop Fe 56 walk (cube root of 56 = 3.825862365544778, surface
 * 4.391167, Coulomb 468/214.248 = 2.184381, asymmetry 368/3136 = 0.117347,
 * B/A = 15.5 − ... = 8.807105 vs measured 8.7904, the 0.0167 gap named),
 * magic numbers 2, 8, 20, 28, 50, 82, 126, R = 1.2 × the cube root of A
 * giving 3.6 fm at A = 27; door four, solid-state physics — Si 1.12 /
 * Ge 0.72 eV, n_i(Si) = 1.0e10 per cm³, kT(300 K) = 0.025852 eV = V_T
 * 25.852 mV. The deep books are NAMED as books (quantum-mechanics,
 * atomic-physics, nuclear-physics, solid-state-physics — the library's own
 * next rungs), never as lesson ids. The taste registers are ALREADY-SHIPPED
 * numbers re-read; the box is the one NEW computed register. The survey's
 * not-priced list is named honestly.
 *
 * Quiz key [3, 0, 2, 0, 1] (pinned in spec-mod8C.md, probed FREE against
 * the live shipped library; pairwise distinct book-wide). Prerequisites:
 * mod-complementarity-read, mod-size-of-nuclei (both WRITTEN). Sources:
 * codata-2018, jee-main-2026-syllabus, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m8Cp = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — accents
  green: '#16a34a', // structure strokes — trail, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — waves, guides
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // doors, connectors
  orange: '#ea580c', // accent — key values, tall bars
  red: '#dc2626', // gaps, taxes, measured lines
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m8Cf = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* svg helpers (every <text> carries the white halo; strokes >= 1.2;   */
/* labels >= 11px; minus is U+2212; no hyphens inside text content)    */
/* ------------------------------------------------------------------ */
const m8Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" font-family="${m8Cf}">` +
  (Array.isArray(body) ? body.join('') : body) +
  '</svg>'

const m8Ctxt = (x: number, y: number, s: string, size = 13, color = m8Cp.ink, anchor = 'middle', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s}</text>`

const m8Cline = (x1: number, y1: number, x2: number, y2: number, color = m8Cp.ink, w = 2, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round" />`

const m8Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''} />`

const m8Cdot = (x: number, y: number, color = m8Cp.ink, r = 3.5): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.4" />`

const m8Cpath = (d: string, color: string, w = 2.2, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round" />`

const m8Carrow = (x1: number, y1: number, x2: number, y2: number, color = m8Cp.ink, w = 2.4, dash = ''): string => {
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
  return m8Cline(x1, y1, bx, by, color, w, dash) + head
}

const m8Cvmeasure = (x: number, y1: number, y2: number, color = m8Cp.red, w = 1.8): string => {
  const mid = (y1 + y2) / 2
  return m8Carrow(x, mid, x, y2, color, w) + m8Carrow(x, mid, x, y1, color, w)
}

/** a wave path: fn maps the normalized run t in [0,1] to a value in [−1,1] */
const m8Cwave = (x0: number, x1: number, yMid: number, amp: number, fn: (t: number) => number, color: string, w = 2.4): string => {
  const n = 220
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = x0 + t * (x1 - x0)
    const y = yMid - fn(t) * amp
    d += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return m8Cpath(d, color, w)
}

/** one door card for the junction map (title row, name row, register row) */
const m8Cdoor = (x: number, y: number, tag: string, name: string, reg: string, edge: string): string =>
  m8Crect(x, y, 340, 56, m8Cp.panel, edge, 2, 6) +
  m8Ctxt(x + 170, y + 15, tag, 11, m8Cp.greenInk, 'middle', '600') +
  m8Ctxt(x + 170, y + 34, name, 15, m8Cp.ink, 'middle', '600') +
  m8Ctxt(x + 170, y + 50, reg, 12, m8Cp.tealInk, 'middle', '600')

/* ------------------------------------------------------------------ */
/* FIGURE 1 — the four-signpost junction (the deep map)                */
/* ------------------------------------------------------------------ */
const m8Cfig1 = m8Csvg(760, 384, 'The deep map: a survey trail arrives at a junction, and four arrows fan out to four door cards, one per deep book, each card naming its taste register: the box at 0.376030 electron volts, the 21 cm line, B over A at 8.807105, and silicon at 1.12 electron volts', [
  m8Crect(0, 0, 760, 384, m8Cp.paper),
  m8Ctxt(380, 26, 'The deep map: the survey trail ends where four doors begin', 16, m8Cp.greenInk, 'middle', '600'),
  m8Cline(30, 200, 138, 200, m8Cp.green, 3),
  m8Ctxt(84, 189, 'the survey trail', 12, m8Cp.tealInk, 'middle', '600'),
  m8Ctxt(84, 217, 'seven chapters behind', 11, m8Cp.ink, 'middle'),
  m8Cdot(150, 200, m8Cp.ink, 5.5),
  m8Cline(150, 200, 150, 178, m8Cp.ink, 2),
  m8Ctxt(150, 170, 'the junction', 12, m8Cp.ink, 'middle', '600'),
  m8Carrow(150, 200, 374, 82, m8Cp.amber, 2.4),
  m8Carrow(150, 200, 374, 162, m8Cp.amber, 2.4),
  m8Carrow(150, 200, 374, 242, m8Cp.amber, 2.4),
  m8Carrow(150, 200, 374, 322, m8Cp.amber, 2.4),
  m8Cdoor(380, 52, 'door one', 'quantum mechanics', 'the box: E₁ = 0.376030 eV', m8Cp.amber),
  m8Cdoor(380, 132, 'door two', 'atomic physics', 'the 21 cm line: λ = 21.106114 cm', m8Cp.teal),
  m8Cdoor(380, 212, 'door three', 'nuclear physics', 'B/A = 8.807105 vs 8.7904', m8Cp.orange),
  m8Cdoor(380, 292, 'door four', 'solid state physics', 'Si 1.12 eV, Ge 0.72 eV', m8Cp.green),
  m8Ctxt(550, 372, 'each door is a book in this library', 12, m8Cp.greenInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 2 — the box ladder (E₁, 4E₁, 9E₁)                            */
/* ------------------------------------------------------------------ */
const m8Cfig2 = m8Csvg(760, 360, 'The box ladder: three bars grow as the square of the level number, from the floor at 0.376030 electron volts to 1.504121 at level two to 3.384271 at level three, with dashed ties marking the times four and times 2.25 jumps and a note that the level one to two photon would emit at 1099.06 nanometers', [
  m8Crect(0, 0, 760, 360, m8Cp.paper),
  m8Ctxt(380, 26, 'The box ladder: every level rides the square of n', 16, m8Cp.greenInk, 'middle', '600'),
  m8Carrow(90, 300, 90, 60, m8Cp.ink, 2),
  m8Ctxt(104, 68, 'E', 14, m8Cp.ink, 'start', '600'),
  m8Cline(80, 300, 730, 300, m8Cp.ink, 2),
  m8Crect(140, 274.7, 110, 25.3, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(195, 264, '0.376030 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(195, 320, 'n = 1', 13, m8Cp.ink, 'middle', '600'),
  m8Crect(330, 198.7, 110, 101.3, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(385, 188, '1.504121 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(385, 320, 'n = 2', 13, m8Cp.ink, 'middle', '600'),
  m8Crect(520, 72, 110, 228, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(575, 62, '3.384271 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(575, 320, 'n = 3', 13, m8Cp.ink, 'middle', '600'),
  m8Cline(250, 274.7, 330, 274.7, m8Cp.red, 1.6, '5 4'),
  m8Cline(330, 274.7, 330, 198.7, m8Cp.red, 1.6, '5 4'),
  m8Ctxt(292, 244, '× 4', 14, m8Cp.red, 'middle', '600'),
  m8Cline(440, 198.7, 520, 198.7, m8Cp.red, 1.6, '5 4'),
  m8Cline(520, 198.7, 520, 72, m8Cp.red, 1.6, '5 4'),
  m8Ctxt(486, 140, '× 2.25', 14, m8Cp.red, 'middle', '600'),
  m8Ctxt(380, 110, 'the ladder spreads as n grows', 12, m8Cp.greenInk, 'middle', '600'),
  m8Ctxt(380, 344, 'the 1 to 2 jump would emit at 1099.06 nm, in the infrared', 12, m8Cp.orange, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 3 — the liquid-drop walk for Fe 56 (waterfall)               */
/* ------------------------------------------------------------------ */
const m8Cfig3 = m8Csvg(760, 370, 'The liquid drop walk for iron 56: a tall volume bar at 15.5 MeV per nucleon is bitten by the surface term 4.391167, the Coulomb term 2.184381 and the asymmetry term 0.117347, leaving a final bar at 8.807105 beside a dashed red line at the measured 8.7904, with the honest gap of 0.0167 named', [
  m8Crect(0, 0, 760, 370, m8Cp.paper),
  m8Ctxt(380, 26, 'The liquid drop walk for iron 56', 16, m8Cp.greenInk, 'middle', '600'),
  m8Cline(60, 310, 730, 310, m8Cp.ink, 2),
  m8Crect(90, 77.5, 90, 232.5, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(135, 100, '15.5', 14, m8Cp.ink, 'middle', '600'),
  m8Ctxt(135, 328, 'volume', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(180, 77.5, 230, 77.5, m8Cp.sep, 1.6, '5 4'),
  m8Crect(230, 77.5, 90, 65.9, m8Cp.panel2, m8Cp.red, 1.8),
  m8Ctxt(275, 68, 'surface 4.391167', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(275, 328, 'surface', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(320, 143.4, 370, 143.4, m8Cp.sep, 1.6, '5 4'),
  m8Crect(370, 143.4, 90, 32.7, m8Cp.panel2, m8Cp.red, 1.8),
  m8Ctxt(415, 136, 'coulomb 2.184381', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(415, 328, 'coulomb', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(460, 176.1, 510, 176.1, m8Cp.sep, 1.6, '5 4'),
  m8Crect(510, 176.1, 90, 2.8, m8Cp.panel2, m8Cp.red, 1.8),
  m8Ctxt(545, 168, 'asymmetry 0.117347', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(555, 328, 'asymmetry', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(640, 177.9, 80, 132.1, m8Cp.sep, m8Cp.orange, 2.2),
  m8Ctxt(680, 205, '8.807105', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(680, 240, 'gap 0.0167', 12, m8Cp.red, 'middle', '600'),
  m8Ctxt(680, 328, 'B/A', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(628, 178.14, 735, 178.14, m8Cp.red, 1.6, '6 4'),
  m8Ctxt(740, 166, 'measured 8.7904', 12, m8Cp.red, 'end', '600'),
  m8Ctxt(380, 356, 'each step is one term of the model', 12, m8Cp.greenInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 4 — the same hydrogen, two voices (21 cm vs Balmer)          */
/* ------------------------------------------------------------------ */
const m8Cfig4 = m8Csvg(760, 330, 'The same hydrogen, two voices: a left panel shows the long lazy 21 centimeter radio wave with its price of 5.874326e-6 electron volts, a right panel shows the tight Balmer alpha wave at 656.47 nanometers with its price of 1.888650 electron volts, and a caption notes the radio photon is about 3.2e5 times cheaper', [
  m8Crect(0, 0, 760, 330, m8Cp.paper),
  m8Ctxt(380, 26, 'The same hydrogen, two voices', 16, m8Cp.greenInk, 'middle', '600'),
  m8Crect(40, 56, 320, 200, m8Cp.panel, m8Cp.teal, 2, 6),
  m8Ctxt(200, 84, 'the radio voice', 14, m8Cp.greenInk, 'middle', '600'),
  m8Cline(70, 150, 330, 150, m8Cp.sep, 1.4, '4 5'),
  m8Cwave(70, 330, 150, 26, (t) => Math.sin(2 * Math.PI * 2 * t), m8Cp.teal, 2.4),
  m8Ctxt(200, 196, 'λ = 21.106114 cm', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(200, 224, 'E = 5.874326 × 10⁻⁶ eV', 13, m8Cp.orange, 'middle', '600'),
  m8Crect(400, 56, 320, 200, m8Cp.panel2, m8Cp.orange, 2, 6),
  m8Ctxt(560, 84, 'the visible voice', 14, m8Cp.greenInk, 'middle', '600'),
  m8Cline(430, 150, 690, 150, m8Cp.sep, 1.4, '4 5'),
  m8Cwave(430, 690, 150, 26, (t) => Math.sin(2 * Math.PI * 8 * t), m8Cp.orange, 2.2),
  m8Ctxt(560, 196, 'λ = 656.47 nm', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(560, 224, 'E = 1.888650 eV', 13, m8Cp.orange, 'middle', '600'),
  m8Ctxt(380, 300, 'one atom, one register: the radio photon is about 3.2 × 10⁵ times cheaper', 13, m8Cp.greenInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 5 — the band gap ladder against the thermal penny            */
/* ------------------------------------------------------------------ */
const m8Cfig5 = m8Csvg(760, 300, 'The band gap ladder: germanium stands at 0.72 electron volts, silicon at 1.12 electron volts, and the thermal penny kT at room heat is a 0.025852 electron volt sliver, with notes that papers round the pair to 1.1 and 0.7 and that room heat sits about 43 times below the silicon gap', [
  m8Crect(0, 0, 760, 300, m8Cp.paper),
  m8Ctxt(380, 26, 'The band gap ladder and the thermal penny', 16, m8Cp.greenInk, 'middle', '600'),
  m8Carrow(90, 240, 90, 90, m8Cp.ink, 2),
  m8Ctxt(104, 98, 'gap', 13, m8Cp.ink, 'start', '600'),
  m8Cline(80, 240, 730, 240, m8Cp.ink, 2),
  m8Crect(150, 130.7, 110, 109.3, m8Cp.panel, m8Cp.teal, 2),
  m8Ctxt(205, 118, '0.72 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(205, 190, 'Ge', 15, m8Cp.ink, 'middle', '600'),
  m8Ctxt(205, 262, 'germanium', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(330, 70, 110, 170, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(385, 58, '1.12 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(385, 150, 'Si', 15, m8Cp.ink, 'middle', '600'),
  m8Ctxt(385, 262, 'silicon', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(510, 236, 110, 4, m8Cp.sep, m8Cp.amber, 1.8),
  m8Ctxt(565, 224, 'kT = 0.025852 eV', 12, m8Cp.ink, 'middle', '600'),
  m8Ctxt(565, 262, 'the thermal penny', 12, m8Cp.ink, 'middle', '600'),
  m8Ctxt(600, 96, 'papers round the pair to 1.1 and 0.7', 12, m8Cp.greenInk, 'middle', '600'),
  m8Ctxt(565, 284, 'about 43 times below the silicon gap', 12, m8Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the box ladder at L = 1 nm (mini bars)         */
/* ------------------------------------------------------------------ */
const m8CfigS1 = m8Csvg(440, 220, 'Two mini bars for the box at one nanometer: the level one bar stands at 0.376030 electron volts and the level two bar at 1.504121 electron volts, exactly four times taller, with a dashed tie marking the quadrupling', [
  m8Crect(0, 0, 440, 220, m8Cp.paper),
  m8Ctxt(220, 24, 'The box ladder at L = 1 nm', 15, m8Cp.greenInk, 'middle', '600'),
  m8Cline(40, 190, 410, 190, m8Cp.ink, 2),
  m8Crect(80, 175, 90, 15, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(125, 163, '0.376030 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(125, 208, 'n = 1', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(250, 130, 90, 60, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(295, 118, '1.504121 eV', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(295, 208, 'n = 2', 12, m8Cp.ink, 'middle', '600'),
  m8Cline(170, 175, 250, 175, m8Cp.red, 1.5, '5 4'),
  m8Cline(250, 175, 250, 130, m8Cp.red, 1.5, '5 4'),
  m8Ctxt(212, 156, '× 4', 13, m8Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 21 cm photon, priced (mini wave)           */
/* ------------------------------------------------------------------ */
const m8CfigS2 = m8Csvg(440, 210, 'A mini wave of the 21 cm line: one long lazy oscillation along a dashed zero line, labeled with the wavelength 21.106114 centimeters and the photon price 5.874326e-6 electron volts', [
  m8Crect(0, 0, 440, 210, m8Cp.paper),
  m8Ctxt(220, 22, 'The 21 cm photon, priced', 15, m8Cp.greenInk, 'middle', '600'),
  m8Cline(50, 110, 410, 110, m8Cp.sep, 1.4, '4 5'),
  m8Cwave(60, 400, 110, 28, (t) => Math.sin(2 * Math.PI * 2 * t), m8Cp.teal, 2.4),
  m8Ctxt(220, 172, 'λ = 21.106114 cm', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(220, 194, 'E = 5.874326 × 10⁻⁶ eV', 13, m8Cp.orange, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the model beside the measurement (mini bars)   */
/* ------------------------------------------------------------------ */
const m8CfigS3 = m8Csvg(440, 240, 'Two nearly equal mini bars: the liquid drop model stands at 8.807105 MeV per nucleon and the measured iron 56 curve at 8.7904, with the honest gap of 0.0167 named below', [
  m8Crect(0, 0, 440, 240, m8Cp.paper),
  m8Ctxt(220, 24, 'The model beside the measurement', 15, m8Cp.greenInk, 'middle', '600'),
  m8Cline(50, 190, 410, 190, m8Cp.ink, 2),
  m8Crect(110, 40.3, 90, 149.7, m8Cp.panel, m8Cp.amber, 2),
  m8Ctxt(155, 62, '8.807105', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(155, 208, 'the model', 12, m8Cp.ink, 'middle', '600'),
  m8Crect(250, 40.6, 90, 149.4, m8Cp.panel2, m8Cp.orange, 2),
  m8Ctxt(295, 62, '8.7904', 13, m8Cp.ink, 'middle', '600'),
  m8Ctxt(295, 208, 'measured', 12, m8Cp.ink, 'middle', '600'),
  m8Ctxt(220, 230, 'the honest gap: 0.0167', 12, m8Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod8C: Lesson = {
  id: 'mod-the-deep-map',
  number: '8.3',
  title: 'The Deep Map',
  concepts: [
    'the deep map: four doors past the survey',
    'one taste register per door',
    'particle in a box: E₁ = 0.376030 eV at L = 1 nm',
    'the 21 cm line at 1.42040575177 × 10⁹ Hz',
    'the liquid-drop walk for Fe 56',
    'magic numbers 2, 8, 20, 28, 50, 82, 126',
    'band gaps Si 1.12 and Ge 0.72 eV beside kT = 0.025852 eV',
  ],
  objectives: [
    'by the end you will name the four deep doors and say what each one deepens',
    'by the end you will compute the box ladder: E₁ = 0.376030 eV, E₂ = 1.504121 eV, E₃ = 3.384271 eV, and its 1099.06 nm photon',
    'by the end you will price hydrogen at both doors: the 21 cm radio register and the Balmer-alpha visible register',
    'by the end you will walk the liquid-drop model through Fe 56 and name the honest 0.0167 gap',
    'by the end you will say which exam units feed which door, from the ground floor this book priced',
  ],
  prerequisites: ['mod-complementarity-read', 'mod-size-of-nuclei'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Junction Where the Survey Ends' },
    { kind: 'para', text: 'Picture a long hiking trail. Seven chapters long. You have walked every step of it: hot glowing rooms, light that kicks electrons out of metal, atoms that speak in colored lines, X-ray tubes, waves that behave like particles, the hearts of atoms, and chips that think. Now the dirt path ends. It ends at a junction with four signposts. This lesson reads the signposts. It does not take you down any road — not yet. It shows what waits behind each door, with one small worked number per door. We will call each number a taste register: one honest sample of a deep subject, small enough to check, big enough to trust.' },
    { kind: 'para', text: "Each signpost names a book. Not a made-up land — a real shelf in this library. Door one is the book called quantum-mechanics. Door two is atomic-physics. Door three is nuclear-physics. Door four is solid-state-physics. Those four books are the library's own next rungs. Behind them waits the deep water: the full formalism, the full spectra, the full nucleus, the full bands. This survey priced their ground floors. Lesson 8.4 will name which exam units feed each door. Today we look through the keyholes — and we read honestly." },
    { kind: 'figure', caption: 'The deep map in one picture. The survey trail — seven chapters of it — ends at a junction. Four doors wait: quantum mechanics (the box: E₁ = 0.376030 eV), atomic physics (the 21 cm line: λ = 21.106114 cm), nuclear physics (B/A = 8.807105 against a measured 8.7904), and solid-state physics (Si 1.12 eV, Ge 0.72 eV). Each door is a book in this library, and the number on its card is the taste register this lesson works.', svg: m8Cfig1 },
    { kind: 'callout', tone: 'definition', title: "The map's contract", text: "A survey map is said to be complete if every deep road it names has its ground floor priced: each door shows one worked register — computed fresh where the survey must compute, re-read honestly where earlier chapters already shipped the number — and the map states, in plain words, what it did not price and which book prices it next. In five-year-old words: you walked a long trail and reached four big doors. Before you pick one, the map shows you one small toy from behind each door — so you can choose your favorite room with open eyes." },
    { kind: 'para', text: 'Read the contract slowly, because it is also a promise about honesty. Every number on a door card is earned twice: once by the engine that computes it, once by the prose that explains it. If a digit cannot be recomputed from the pinned constants, it does not ship. That rule held for all seven chapters behind you. It holds here too. Exactly one door gets a fresh computation — the box, door one — because confinement is new here. The other three doors re-read numbers you already own. And the re-reading is the point: same numbers, deeper rooms.' },

    { kind: 'heading', text: 'Door One: Quantum Mechanics and the Box' },
    { kind: 'para', text: "Door one is the formalism book. It takes the grammar you learned in 8.2 — two faces, never seen together — and gives that grammar a machine. The machine's central object is the wavefunction, written Ψ (say psi). Think of it as a big squiggle of numbers spread over space. The squiggle itself is not a thing you can touch. But its size, squared, is: |Ψ|² tells you how likely you are to find the particle at each spot. That is the born rule, and every quantum prediction in this book leans on it." },
    { kind: 'para', text: "The cleanest demo of the machine is a bead on a wire — a particle locked between two walls a distance L apart. Physicists call it the particle in a box. The bead's wave must fit between the walls, like a guitar string pinned at both ends. A string that must fit can only hum certain notes. The same law holds for the bead: only certain energies are allowed. The allowed ladder is E_n = n²h²/(8mL²) — every level rides the square of its label n. Move the walls closer and the whole ladder rises as 1/L²." },
    { kind: 'equation', latex: 'E_n = \\frac{n^2 h^2}{8 m L^2}, \\qquad n = 1, 2, 3, \\ldots', note: 'The confinement ladder. The floor is level n = 1, and level n costs n² times the floor. The mass m and the wall gap L set the scale: halve the box and every level rises by a factor of 4; quarter the box and the rise is 16.' },
    { kind: 'derivation', title: 'The box floor, computed from the constants', statement: 'One electron, one nanometer of walls, three constants: h, m_e, and the charge e for the coin change. Four moves take them to the register.', steps: [
      { label: 'Write the floor price', formula: 'E_1 = \\frac{h^2}{8 m_e L^2}', explanation: 'The standing wave must fit the box: λ = 2L at the floor. Then p = h/λ and the energy is all kinetic, p²/2m — the floor is the square of one half-wave of momentum.' },
      { label: 'Feed the CODATA values', formula: '\\frac{(6.62607015 \\times 10^{-34})^2}{8 \\times 9.1093837015 \\times 10^{-31} \\times (10^{-9})^2}', explanation: 'h in J·s, m_e in kg, L = 1 nm = 10⁻⁹ m. The walk squares h (4.39048056e-67) and builds the denominator 8 m_e L² = 7.28750696e-48.' },
      { label: 'Divide to joules', formula: 'E_1 = 6.024667 \\times 10^{-20}\\ \\text{J}', explanation: 'One clean division: the floor price is 6.024667e-20 J. A tiny energy — but a thousand times the thermal penny kT at room temperature, as we will see at door four.' },
      { label: 'Change the coin to eV', formula: 'E_1 = \\frac{6.024667 \\times 10^{-20}}{1.602176634 \\times 10^{-19}} = 0.376030\\ \\text{eV}', explanation: 'Divide by the elementary charge: 0.376030 eV, quoted to six decimals. The engine carries the fuller run 0.37603016261673744; the register ships at six.' },
    ], result: '$E_1 = 0.376030$ eV at $L = 1$ nm — and every level above rides the square of $n$' },
    { kind: 'para', text: "Now climb the ladder. Level two costs four times the floor: E₂ = 4 × 0.376030 = 1.504121 eV. Level three costs nine times: E₃ = 9 × 0.376030 = 3.384271 eV. Feel the spacing: the gap from level 1 to 2 is 1.128090 eV, and from 2 to 3 it is 1.880151 eV. The rungs spread as you climb — that is the n² law showing its shape. Other ladders spread differently. The hydrogen atom crowds its levels near the top. Each ladder has a fingerprint, and this spreading is the box's." },
    { kind: 'figure', caption: "The box ladder at L = 1 nm for an electron. The floor sits at E₁ = 0.376030 eV; level two at 1.504121 eV is exactly four times higher; level three at 3.384271 eV is nine times the floor. The red dashed ties mark the multipliers: × 4 from n = 1 to n = 2, then × 2.25 from n = 2 to n = 3, because 9/4 = 2.25. The rungs spread as n grows — that spreading is the fingerprint of the n² law.", svg: m8Cfig2 },
    { kind: 'para', text: "Can the bead glow when it hops down? Yes — but listen to the color. The hop from level 2 to level 1 costs ΔE = 3E₁ = 1.128090 eV (the engine's full run: 1.1280904878502123 eV). The photon that carries it away has wavelength λ = hc/ΔE = 1239.841984/1.128090 = 1099.06 nm. That is far past the red edge of vision at 700 nm. The box's light is infrared — a heat-lamp photon, not a glow. Say it honestly: a one-nanometer box emits no visible line. The survey never pretends a door is prettier than it is." },
    { kind: 'callout', tone: 'insight', title: 'Why walls cost energy', text: 'Squeeze a wave into a smaller room and it must wiggle harder. Harder wiggle means shorter wavelength, bigger momentum, bigger energy. The ladder says it exactly: E rises as 1/L². Shrink the box from 1 nm to 0.25 nm — four times tighter — and the floor jumps sixteen-fold, from 0.376030 eV to 6.016483 eV. Confinement is not free. The box is the first place the price tag shows its arithmetic, and every deep quantum idea later — wells, barriers, bands — is this ladder wearing different walls.' },

    { kind: 'heading', text: 'Door Two: Atomic Physics and the Fine Print' },
    { kind: 'para', text: 'Door two is the spectra deep. You already own its ground floor: ch.3 shipped Lyman-alpha at 121.57 nm and the Balmer census — 656.47 nm in vacuum (656.28 in air, honestly named), then 486.27, 434.17 and 410.29. Those lines are the visible voice of hydrogen, and the ground-state register E₁ = 13.605693 eV prices the ladder they come from. The deep book asks the next questions. Why is each line really a bundle of hair-thin lines? Why do levels split in a magnetic field? What flips when hydrogen whispers at radio wavelengths? The fine print has its own coins, and the door lends you three.' },
    { kind: 'para', text: "Coin one is the fine-structure constant, α = 7.2973525693 × 10⁻³. Flip it over: 1/α = 137.035999084. That little number prices how strongly light couples to charge. It sets the Bohr speed α·c = 2.1877 × 10⁶ m/s that ch.3 shipped, and it splits the lines into their hair-thin fine structure. It is small, dimensionless, and made of nothing but the pinned constants. Why it takes exactly that value is one of physics's honest open questions. The door names it, prices with it, and moves on." },
    { kind: 'para', text: 'Coin two is the Bohr magneton, μ_B = 9.2740100783 × 10⁻²⁴ J/T. In electron-volts per tesla that is 5.788382 × 10⁻⁵ eV/T. It is the energy coin a magnetic field pays an electron spin. A level with g-factor g sitting in field B shifts by g μ_B B — so at one tesla, one unit of g costs exactly 5.788382 × 10⁻⁵ eV. That is the Zeeman shift: the reason spectral lines split into triplets when the light source sits between magnet poles. Tiny money. But spectrometers see it, and the exams price it.' },
    { kind: 'para', text: "Coin three is hydrogen's radio voice: the 21 cm line. The electron and the proton in a hydrogen atom each spin, like two tiny tops. Spin-aligned costs slightly more energy than spin-opposed. The flip between the two releases a photon at ν = 1.42040575177 × 10⁹ Hz. The wavelength is λ = c/ν = 21.106114 cm, and the price is E = hν = 5.874326 × 10⁻⁶ eV. Hydrogen is the galaxy's most common atom, so this exact whisper is the census line astronomers ride to map the Milky Way's arms." },
    { kind: 'figure', caption: 'The same atom, two voices. Left: the 21 cm radio wave — λ = 21.106114 cm, E = 5.874326 × 10⁻⁶ eV, one long lazy oscillation. Right: the Balmer-alpha wave — λ = 656.47 nm, E = 1.888650 eV, a tight wiggle. One hydrogen, one photon register (E = hc/λ), two rooms of it: the radio photon costs about 3.2 × 10⁵ times less. Radio telescopes ride the left voice; your eyes ride the right one.', svg: m8Cfig4 },
    { kind: 'para', text: "Put the two voices side by side and the door's lesson lands. Both photons come from the same atom and obey the same register E = hc/λ. The visible line costs 1.888650 eV; the radio line costs 5.874326 × 10⁻⁶ eV — a factor of about 3.2 × 10⁵. Nothing new was computed for the radio voice's price. The register you priced in ch.2 prices it. That is what a re-read is: the old machine, a new room. Walk it once slowly, in the derivation below, and the register is yours." },
    { kind: 'derivation', title: 'The 21 cm photon, priced from the frequency', statement: "Hydrogen broadcasts at ν = 1.42040575177 × 10⁹ Hz. Three moves take the frequency to the door's full register: the wavelength, the energy, and the honest size of each.", steps: [
      { label: 'Name the line', formula: '\\nu = 1.42040575177 \\times 10^{9}\\ \\text{Hz}', explanation: 'The hyperfine flip: the electron and proton spins agree or disagree, and the flip radiates. The frequency is measured, not guessed — it IS the register.' },
      { label: 'Wavelength from c', formula: '\\lambda = \\frac{c}{\\nu} = \\frac{2.99792458 \\times 10^{8}}{1.42040575177 \\times 10^{9}} = 0.21106114054\\ \\text{m}', explanation: 'One division. In centimeters that is 21.106114 cm — the line is named after its own size, as radio lines usually are.' },
      { label: 'Energy in joules', formula: 'E = h\\nu = 9.41170815 \\times 10^{-25}\\ \\text{J}', explanation: "Multiply by Planck's constant: 9.41170815e-25 J of radio money. Keep the joule run on the table — the coin change is the next move." },
      { label: 'Change the coin', formula: 'E = \\frac{9.41170815 \\times 10^{-25}}{1.602176634 \\times 10^{-19}} = 5.874326 \\times 10^{-6}\\ \\text{eV}', explanation: 'Divide by the charge: 5.874326e-6 eV. Beside Balmer-alpha at 1.888650 eV, the radio voice is about 3.2 × 10⁵ times cheaper — the same register, the deep room.' },
    ], result: 'λ = 21.106114 cm and the photon costs 5.874326 × 10⁻⁶ eV — hydrogen\'s radio voice, priced' },
    { kind: 'example', title: 'The Zeeman shift, tasted', steps: [
      'Sol. Take the coin: μ_B = 5.788382 × 10⁻⁵ eV/T — the energy a field pays per tesla, per unit of g-factor.',
      'Take the level: a state with g = 1, sitting in a field of B = 1 tesla.',
      'Now, price the shift: ΔE = g μ_B B = 1 × 5.788382 × 10⁻⁵ × 1 = 5.788382 × 10⁻⁵ eV.',
      'So, double the field to 2 tesla and the shift doubles to 1.1576764 × 10⁻⁴ eV — the shift is linear in B.',
      'Check the size against the lines: Balmer-alpha costs 1.888650 eV, so the shift is about 3 × 10⁻⁵ of it — hair-thin, but real.',
      'Hence one tesla moves a g = 1 level by 5.788382 × 10⁻⁵ eV — the Zeeman register, quoted and owned.',
    ], answer: 'ΔE = g μ_B B = 5.788382 × 10⁻⁵ eV at B = 1 T; doubling B doubles it; hair-thin against the 1.888650 eV line, but real.' },

    { kind: 'heading', text: 'Door Three: Nuclear Physics and the Liquid Drop' },
    { kind: 'para', text: "Door three is the nucleus deep. Ch.6 shipped its ground floor: binding energies per nucleon, the curve that climbs to a peak near 8.7946 MeV at nickel-62, and the radius law R = 1.2 × the cube root of A. The deep book asks where the curve's SHAPE comes from. The first honest answer is a picture: the liquid-drop model. Picture the nucleus as a charged water droplet. Its binding energy is the droplet's economy: a bulk bonus, a skin tax, an electric tax, a mixing tax. Four terms, one walk, and the curve falls out." },
    { kind: 'para', text: 'Name the four terms with their coins (the Krane register). Volume: a_v = 15.5 MeV per nucleon — the bulk bonus of being surrounded on all sides. Surface: a_s = 16.8 MeV — the skin tax, paid by nucleons at the edge who miss neighbors. Coulomb: a_c = 0.72 MeV — the electric tax every proton pair levies. Asymmetry: a_a = 23.0 MeV — the mixing tax when neutrons and protons fall out of balance. The walk divides the taxes out over A, so the answer is a binding energy PER NUCLEON.' },
    { kind: 'example', title: 'The Fe 56 walk, step by step', steps: [
      'Sol. Take the nucleus: iron 56 — A = 56 nucleons, Z = 26 protons, so 26 × 25 charged pairs and 30 excess neutrons.',
      'Take the cube root: the cube root of 56 is 3.825862365544778 — the drop\'s size knob for both the skin and the electric tax.',
      'Now, the surface term: 16.8/3.825862365544778 = 4.391167 — the skin tax, first bite out of 15.5.',
      'Now, the Coulomb term: 0.72 × 26 × 25 = 468, divided by 56 to the four-thirds power = 214.248, gives 2.184381 — the electric tax, second bite.',
      'So, the asymmetry term: 23 × (56 − 52)²/56² = 368/3136 = 0.117347 — the mixing tax, small here because iron is nearly balanced.',
      'Check the walk: B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 — the model\'s answer for iron 56.',
      'Hence compare honestly: the measured curve says 8.7904. The model sits 0.0167 high. Name the gap; never hide it.',
    ], answer: 'B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 MeV, against a measured 8.7904 MeV — an honest gap of 0.0167.' },
    { kind: 'figure', caption: 'The liquid-drop walk for iron 56 as a waterfall. The volume term stands at 15.5 MeV per nucleon. The surface term bites 4.391167, the Coulomb term bites 2.184381, and the asymmetry term nibbles 0.117347. What remains is the final bar: B/A = 8.807105. The dashed red line is the measured 8.7904 — the model sits just above it, and the honest gap of 0.0167 is printed on the bar, not swept under it.', svg: m8Cfig3 },
    { kind: 'para', text: "The model is more than a curve-fitter; it explains the curve's whole story. Small nuclei lose proportionally more to the skin, so the curve climbs at first. Big nuclei lose proportionally more to the electric tax, so the curve leans over later. In between sits the sweet middle — iron and nickel — where the two taxes balance. And the walk's terms hint at deeper structure: nuclei with proton or neutron counts 2, 8, 20, 28, 50, 82, 126 bind extra tightly. Those are the magic numbers — the nucleus's own octets, the hint that shells wait behind door three's deep book." },
    { kind: 'para', text: "One size register before we leave the door. The radius law re-anchors here: R = 1.2 × the cube root of A. At A = 27 the cube root is 3 exactly, so R = 3.6 fm — the same EXACT register ch.6 shipped. Cube roots of perfect cubes give perfect numbers; that is why aluminum 27 is the textbook's favorite radius example. Bigger nuclei grow as the cube root, not as A — the droplet picture again, and the reason nuclei all sit near the same density." },
    { kind: 'callout', tone: 'warn', title: "The gap is the model's honesty", text: "The walk lands at 8.807105; the measured curve says 8.7904. Do NOT tune the four coefficients to force the gap shut — the coefficients are the model's measured constants, and a model tuned to flattery predicts nothing. The 0.0167 gap is the named price of four smooth terms: no pairing correction, no shell structure, no deformation. The deep book adds exactly those. Quote the gap wherever you quote the walk — papers ask for the honest version." },

    { kind: 'heading', text: 'Door Four: Solid-State Physics and the Bands' },
    { kind: 'para', text: "Door four is the bands deep — the room your last chapter lived in. Ch.7 shipped its ground floor: doped crystals, junctions, rectifiers, transistors. The deep book asks where the bands came from in the first place. The honest answer: a crystal is a box with a trillion rooms. Put one of ch.5's matter waves on a lattice and the box ladder of door one splits into dense streets — the bands — with gaps between them. The devices you built in ch.7 are the gaps' electrical doors. Same physics, one room deeper." },
    { kind: 'para', text: "The taste register is a ladder you already own, re-read. Silicon's band gap is 1.12 eV; germanium's is 0.72 eV — and the exams round them to 1.1 and 0.7, roundings the door names as roundings, never as the engine values. Beside them sits the same thermal penny this book priced twice: kT(300 K) = 0.025852 eV, which is V_T = 25.852 mV. Room heat against the silicon gap: the gap wins by about 43 times. Against germanium's: about 28 times. That ladder is why germanium leaks carriers while silicon holds its floor — n_i(Si) = 1.0e10 per cm³ is the leak meter." },
    { kind: 'figure', caption: "The band gap ladder beside the thermal penny. Germanium stands at 0.72 eV, silicon at 1.12 eV, and kT at room heat is the tiny sliver at 0.025852 eV — about 43 times below the silicon gap and about 28 times below germanium's. Papers round the pair to 1.1 and 0.7; the door names the roundings honestly. The sliver is small, but it is the whole reason germanium leaks carriers and silicon mostly does not.", svg: m8Cfig5 },
    { kind: 'para', text: "Read the ladder as the door's first exam question. A gap is a locked door between streets; kT is the pocket change that rattles the lock. Germanium's gap is low enough that room heat rattles a few carriers across — that leak is germanium's gift to early transistors and its curse in hot circuits. Silicon's gap sits high enough to hold, so silicon devices wait for deliberate nudges: doping, bias, light. Every ch.7 register — the 25.852 mV turn-on ledger, the 1.0e10 leak meter — hangs on this one comparison, and the deep book grows both from the wave mechanics of door one." },

    { kind: 'heading', text: 'The Map Read Honestly' },
    { kind: 'para', text: "Now stand back and read the whole map at once. Each door owns the ground floor this survey priced, and no two doors own the same deep water. The formalism door owns ladders and probability. The spectra door owns lines and their fine print. The nuclear door owns binding curves and shells. The bands door owns gaps and devices. The taste registers never overlap — a box, a whisper, a droplet, a gap — and that is deliberate. One number per door, chosen so the four together span the whole modern floor." },
    { kind: 'para', text: "Honesty has a second half: the map must say what it did NOT price. This survey never solved the Schrödinger equation, never derived a selection rule, never built a shell model, never grew a band from the wave equation. It quoted the box ladder and walked the drop; it listed the lines and rounded the gaps. The deep rooms that earn those results belong to the four books — quantum-mechanics, atomic-physics, nuclear-physics, solid-state-physics — named here as the library's own next rungs. Here is the not-priced list, door by door." },
    { kind: 'table', caption: "The map's honesty table: what this survey did NOT price, and which book prices it next. Read it as the table of contents for the deep rungs.", head: ['Door', 'What the survey did NOT price', 'Which book prices it next'], rows: [
      ['door one', 'no Schrödinger equation solved — the box ladder was quoted, not derived from Ψ', 'the quantum-mechanics book solves the equation and earns every ladder'],
      ['door two', 'no selection rules derived — the lines were listed, not legislated', 'the atomic-physics book derives the rules that make lines bright or forbidden'],
      ['door three', 'no shell model built — the magic numbers were named, not explained', 'the nuclear-physics book builds shells and pairing, closing most of the 0.0167 gap'],
      ['door four', 'no band theory derived — the gaps were quoted, not grown from waves on a lattice', 'the solid-state-physics book grows the bands and owns the devices deep'],
    ] },
    { kind: 'para', text: "Notice what the table is really saying. A survey that hides its limits is a brochure; a survey that names them is a map. The box ladder was computed fresh from the pinned constants — that was the survey's one new computation, and the derivation shows every digit. Everything else on the door cards is an already-shipped register re-read: the 21 cm line, the Krane walk, the gap ladder, the thermal penny. The re-reads are honest because their sources are named, and the not-priced list is honest because it is printed." },
    { kind: 'list', marker: 'roman', items: [
      'door one owns the formal grammar: the wavefunction Ψ, |Ψ|², and the ladder arithmetic the box priced fresh at 0.376030 eV',
      'door two owns the fine print: α, μ_B and the 21 cm register re-read from the ch.2 and ch.3 lines',
      'door three owns the curve: the liquid-drop walk re-reading the ch.6 binding peak, the magic numbers and the radius law',
      'door four owns the bands: the gap ladder re-reading the ch.7 silicon and germanium registers with the same thermal penny',
      'and the map itself owns only the junction — the promise that every number it shows is engine-checked and honestly named',
    ] },
    { kind: 'para', text: "Carry the roman list as the map's whole cargo. If someone asks what this book owns and what it does not, the five lines answer it: four ground floors plus one promise. The next section turns the same map toward the exam hall, because the doors are also syllabus units — and knowing which door a paper's unit feeds is worth real marks." },

    { kind: 'heading', text: 'The Exam Register: Which Door Feeds Which Paper' },
    { kind: 'para', text: "The four doors are not just library shelves; they are how the exam boards carve the syllabus. JEE Main's 'Dual Nature of Matter and Radiation' unit feeds door one and door two from this book's ground floor — the matter-wave ledger and the spectra. 'Atoms and Nuclei' feeds doors two and three: the series census, the binding curve, the radius law. 'Electronic Devices' feeds door four straight out of ch.7. NEET carves the same map at school depth, and the board papers walk the same units with gentler numbers." },
    { kind: 'para', text: "Read the feed like a bus map before the table below. One door can feed two units; one unit can lean on two doors. The duality ledger you priced in 8.1 and the grammar of 8.2 ride along to every unit — they are the passport, not a room. What the table adds is the tasting number each unit will hand you first, so you can walk into 8.4 recognizing the terrain." },
    { kind: 'table', caption: "The exam-feed table: each door, what it deepens, its taste register, and the exam units it feeds. This is lesson 8.4's preview, compressed to one glance.", head: ['Door', 'What it deepens', 'The taste register', 'The exam feed'], rows: [
      ['quantum mechanics', 'the wavefunction Ψ and the formal grammar behind 8.2', 'the box: E₁ = 0.376030 eV at L = 1 nm, photon 1099.06 nm', 'JEE Main dual-nature units lean here; university papers start at this door'],
      ['atomic physics', 'the fine print of the spectra: fine structure, Zeeman splits, spin flips', 'α = 7.2973525693 × 10⁻³; μ_B = 5.788382 × 10⁻⁵ eV/T; the 21 cm line', "JEE Main and NEET 'Atoms and Nuclei' units, from this book's ground floor"],
      ['nuclear physics', "the liquid drop behind ch.6's binding curve", 'the Fe 56 walk: B/A = 8.807105 vs measured 8.7904; magic numbers', 'JEE Main and NEET nuclei units; the B/A walk is the board favorite'],
      ['solid-state physics', "where ch.7's bands and devices come from", 'Si 1.12 / Ge 0.72 eV; kT = 0.025852 eV; n_i = 1.0e10 per cm³', "'Electronic Devices' units; the same register priced twice"],
    ] },
    { kind: 'para', text: "One deliberate arc note before the drill. This chapter put the map BEFORE the exam-facing doors: 8.3 understands, 8.4 aims. That order is a study strategy, not a formality. A student who owns the taste registers reads 8.4's unit list as familiar rooms, not new jargon — every syllabus phrase lands on a number they have already walked. Understand first, then aim; the marks follow the map, not the other way round." },
    { kind: 'callout', tone: 'exam', title: 'What the papers ask from 8.3', text: "Papers price this lesson as recognition, fast. The box ladder: E₁ = 0.376030 eV at L = 1 nm, E₂ = 4E₁, E₃ = 9E₁, the 1099.06 nm infrared photon. The door coins: α = 7.2973525693 × 10⁻³ with 1/α = 137.035999084, μ_B = 5.788382 × 10⁻⁵ eV/T, the 21 cm register at λ = 21.106114 cm and E = 5.874326 × 10⁻⁶ eV. The walk: 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 against 8.7904. The ladder: Si 1.12, Ge 0.72, kT = 0.025852 eV. Wrong options are always a neighbor's register — the map is your defense." },
    { kind: 'para', text: "Compress the lesson once more before the terms. Four doors, four numbers: a box that prices confinement at 0.376030 eV; an atom that whispers at 21.106114 cm; a droplet that walks to 8.807105; a gap ladder that stands 43 times above room heat. Say each number's gloss aloud once — the papers phrase questions in the gloss, and the vocabulary below is the question paper's own index." },
    { kind: 'terms', items: [
      { term: 'The deep map', def: "This lesson's one-page guide: the survey's ground floors, then four doors, each with one taste register and one named book." },
      { term: 'Taste register', def: 'One small worked number per door — computed or re-read honestly — so you can feel the door\'s floor before you enter.' },
      { term: 'Particle in a box', def: 'A quantum particle confined to a segment of length L. Allowed energies E_n = n²h²/(8mL²); at L = 1 nm the electron\'s floor is 0.376030 eV and the 1→2 photon is 1099.06 nm, infrared.' },
      { term: 'Fine-structure constant', def: 'α = 7.2973525693 × 10⁻³, so 1/α = 137.035999084. The dimensionless number that prices how strongly light couples to charge.' },
      { term: 'Bohr magneton', def: 'μ_B = 9.2740100783 × 10⁻²⁴ J/T = 5.788382 × 10⁻⁵ eV/T — the energy coin a magnetic field pays per tesla, per unit of g-factor.' },
      { term: 'The 21 cm line', def: "Hydrogen's radio voice at ν = 1.42040575177 × 10⁹ Hz: λ = 21.106114 cm, photon energy 5.874326 × 10⁻⁶ eV — the galaxy's census line." },
      { term: 'Liquid-drop model', def: 'The nucleus as a charged droplet: B/A = 15.5 − surface − Coulomb − asymmetry. The Fe 56 walk lands at 8.807105 against a measured 8.7904 — the honest 0.0167 gap.' },
      { term: 'Magic numbers', def: '2, 8, 20, 28, 50, 82, 126 — proton or neutron counts where nuclei bind extra tightly, the hint that shells wait in the deep book.' },
    ] },
    { kind: 'para', text: "Four formula cards below are the whole lesson's armor. Each card is one door's register, and each note is the walk that earns it. If you can rebuild the box floor from the first card, and the 8.807105 from the third, you own the map — everything else is reading the question carefully." },
    { kind: 'formula', name: 'The box ladder (door one)', latex: 'E_n = \\frac{n^2 h^2}{8 m L^2}, \\qquad E_1 = 0.376030\\ \\text{eV} \\ (m = m_e,\\ L = 1\\ \\text{nm})', note: 'Electron, one nanometer: E₂ = 4E₁ = 1.504121 eV, E₃ = 9E₁ = 3.384271 eV; the 1→2 jump costs 1.128090 eV and emits at 1099.06 nm — infrared, honestly named.' },
    { kind: 'formula', name: 'The atomic door coins (door two)', latex: '\\alpha = 7.2973525693 \\times 10^{-3}, \\quad \\frac{1}{\\alpha} = 137.035999084, \\quad \\mu_B = 5.788382 \\times 10^{-5}\\ \\text{eV/T}', note: "The 21 cm register rides the same photon law: ν = 1.42040575177 × 10⁹ Hz gives λ = 21.106114 cm and E = 5.874326e-6 eV — hydrogen's radio voice, about 3.2 × 10⁵ times cheaper than Balmer-alpha's 1.888650 eV." },
    { kind: 'formula', name: 'The liquid-drop walk (door three)', latex: '\\frac{B}{A} = a_v - \\frac{a_s}{A^{1/3}} - \\frac{a_c Z (Z-1)}{A^{4/3}} - a_a \\frac{(A - 2Z)^2}{A^2}', note: 'Krane coins: a_v 15.5, a_s 16.8, a_c 0.72, a_a 23.0 MeV. The Fe 56 walk: 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105, beside the measured 8.7904 — the 0.0167 gap named.' },
    { kind: 'formula', name: 'The band-gap ladder (door four)', latex: 'E_g(\\text{Si}) = 1.12\\ \\text{eV}, \\quad E_g(\\text{Ge}) = 0.72\\ \\text{eV}, \\quad kT(300\\ \\text{K}) = 0.025852\\ \\text{eV}', note: 'The exam rounds to 1.1 and 0.7 — name them as roundings. Room heat sits about 43 times below the Si gap; n_i(Si) = 1.0e10 per cm³; V_T = 25.852 mV, the register priced twice.' },
    { kind: 'equation', latex: '\\frac{B}{A} = 15.5 - 4.391167 - 2.184381 - 0.117347 = 8.807105', note: "The one-line ledger of door three: the volume bonus minus the three taxes, landing beside the measured 8.7904 with the 0.0167 gap named. The deep map's honest bookkeeping, in a single line." },
    { kind: 'para', text: "One last framing before the drill. This lesson taught a reading skill, not a new machine: how to stand at a junction and price each road with one honest number. The quiz below checks the reading; the exercises check the arithmetic. Both use only the registers on the door cards — so if an exercise ever feels like a stranger, walk back to its door card before computing." },
    { kind: 'quiz', title: 'Check your grip on the deep map', items: [
      {
        q: 'The particle in a box register — E₁ = 0.376030 eV for an electron at L = 1 nm — is the taste register of which door?',
        options: [
          'the atomic-physics door, which owns the spectra fine print',
          'the nuclear-physics door, which owns the liquid drop',
          'the solid-state door, which owns the bands',
          "the quantum-mechanics door — the box is the formalism's cleanest ladder, E_n = n²h²/(8mL²)",
          "none of them: the box belongs to lesson 8.1's duality ledger alone",
        ],
        answer: 3,
        explain: "The box is the quantum-mechanics door's register: a particle confined between walls, allowed energies E_n = n²h²/(8mL²), computed fresh at E₁ = 0.376030 eV. The spectra door prices lines with α and μ_B; the nuclear door walks the liquid drop; the solid-state door prices gaps. And the box is the map's one NEW computation, not a re-read of the duality ledger — that is exactly why the derivation walks every digit.",
      },
      {
        q: "Hydrogen's 21 cm line broadcasts at ν = 1.42040575177 × 10⁹ Hz. The photon it releases costs...",
        options: [
          '5.874326 × 10⁻⁶ eV — the radio face of the same photon register',
          '1.888650 eV, the Balmer-alpha price',
          '13.605693 eV, the hydrogen ground state',
          '0.376030 eV, the box floor',
          '10.198585 eV, the Lyman-alpha price',
        ],
        answer: 0,
        explain: "E = hν = 5.874326 × 10⁻⁶ eV, and λ = c/ν = 21.106114 cm — the line is named after its own size. The 1.888650 eV row is Balmer-alpha, the visible voice; 13.605693 eV is the atom's ground-state binding; 0.376030 eV is the box floor from door one; 10.198585 eV is Lyman-alpha. Four real registers, one wrong room each — the map's whole discipline is keeping registers in their own doors.",
      },
      {
        q: 'In the liquid-drop walk for Fe 56, the Coulomb term — 0.72 × 26 × 25 divided by 56 to the four-thirds power — lands on...',
        options: [
          '4.391167, the surface term',
          '0.117347, the asymmetry term',
          '2.184381 — the walk form is 468 divided by 214.248',
          '8.807105, the final B/A',
          '15.5, the volume coefficient',
        ],
        answer: 2,
        explain: "The numerator 0.72 × 26 × 25 = 468; the divisor 56 to the four-thirds power = 56 × 3.825862 = 214.248; the quotient is 2.184381 MeV per nucleon. The 4.391167 row is the surface term (16.8 divided by the cube root of 56), 0.117347 is the asymmetry nibble 368/3136, 8.807105 is the whole walk's result, and 15.5 is the untouched volume bonus — every wrong option is a different step of the same walk.",
      },
      {
        q: 'The liquid-drop walk for Fe 56 gives B/A = 8.807105, while the measured curve says 8.7904. The honest reading is...',
        options: [
          'the model sits 0.0167 high — four smooth terms missing pairing and shells, and the gap is named, not hidden',
          'the measurement must be wrong, since a model this tidy cannot miss',
          'the four coefficients should be nudged until the gap closes exactly',
          'the gap proves the liquid-drop model is useless',
          'the walk is invalid for iron and should only be run on light nuclei',
        ],
        answer: 0,
        explain: "A four-term model prices averages: no pairing correction, no shell structure, no deformation — so it lands 0.0167 above the measured 8.7904, and the deep book closes most of that gap. Tuning the coefficients to erase the gap is flattery, not physics. The model is far from useless — it explains the binding curve's whole shape — and it runs fine on iron; the gap is simply its honesty, quoted wherever the walk is quoted.",
      },
      {
        q: "Which line names the solid-state door's taste register exactly?",
        options: [
          'Si 2.72 eV against Ge 1.12 eV, with n_i = 1.0e10 per cm³',
          'Si 1.12 eV against Ge 0.72 eV, beside kT(300 K) = 0.025852 eV — the register ch.7 priced twice',
          'Ge 1.12 eV against Si 0.72 eV, with V_T = 2.5852 mV',
          'Si 0.72 eV against Ge 1.12 eV, beside kT = 0.25852 eV',
          'Si 1.12 eV alone, since germanium has no gap',
        ],
        answer: 1,
        explain: "The ladder is Si 1.12 eV and Ge 0.72 eV (papers round to 1.1 and 0.7), with the thermal penny kT(300 K) = 0.025852 eV — the same register ch.7 priced as V_T = 25.852 mV. The other lines swap the gaps, inflate V_T a thousandfold, or invent a gapless germanium — germanium leaks, it does not vanish, and that leak is exactly why its lower gap matters.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises on the deep map', sets: [
      { level: 'L1', questions: [
        {
          q: "In your own words: what does this lesson's map own, and what does each door own? Name the four doors, and say what a taste register is for.",
          solution: [
            "Sol. The map's contract is a promise about ground floors: the survey prices one honest register per door and names what it did not price.",
            "Take the four doors: quantum-mechanics, atomic-physics, nuclear-physics and solid-state-physics — the library's own next books, named as books.",
            "Now, the deep water: the formalism, the fine print, the shells, the bands — each door keeps its own deep room, and no two overlap.",
            "So, the map owns the junction and the four ground floors; the doors own the deep rooms behind them.",
            "Hence a taste register is a sample, not a syllabus: one worked number per door, small enough to check, big enough to trust before you commit to a room.",
          ],
          answer: "The map owns the junction plus one priced ground floor per door; each of the four doors (quantum mechanics, atomic physics, nuclear physics, solid-state physics) owns its own deep water; a taste register is one worked number per door that lets you feel the floor.",
        },
        {
          q: "Name the one NEW computed register this lesson adds, and list the registers it re-reads from the already-shipped chapters.",
          solution: [
            "Sol. The new computation is the box: E₁ = h²/(8 m_e L²) at L = 1 nm, walked from the CODATA constants in the derivation.",
            "Take the ladder it prices: E₁ = 0.376030 eV, E₂ = 4E₁ = 1.504121 eV, E₃ = 9E₁ = 3.384271 eV, and the 1→2 photon at 1099.06 nm.",
            "Now, the re-reads: the 21 cm register (ν = 1.42040575177 × 10⁹ Hz, λ = 21.106114 cm, E = 5.874326 × 10⁻⁶ eV), the liquid-drop walk (B/A = 8.807105 vs 8.7904), and the gap ladder (Si 1.12, Ge 0.72, kT = 0.025852 eV) — all already-shipped numbers re-read at the doors.",
            "So, the box is the one register computed fresh; everything else on the door cards is an honest re-read.",
            "Hence quote the box as the new register and the door cards as re-reads, exactly as the map's honesty law asks.",
          ],
          answer: "New: the box ladder (0.376030 / 1.504121 / 3.384271 eV, photon 1099.06 nm). Re-read: the 21 cm register, the liquid-drop walk, the gap ladder and kT(300 K).",
        },
      ] },
      { level: 'L2', questions: [
        {
          q: "The box: an electron sits between walls one nanometer apart. Compute E₁ from h, m_e and L, and quote the register to six decimal places.",
          solution: [
            "Sol. The floor price is E₁ = h²/(8 m_e L²), with h = 6.62607015 × 10⁻³⁴ J·s, m_e = 9.1093837015 × 10⁻³¹ kg and L = 1 nm = 10⁻⁹ m.",
            "Take the walk's two pieces: h² = 4.39048056 × 10⁻⁶⁷ and the denominator 8 m_e L² = 7.28750696 × 10⁻⁴⁸.",
            "Now, divide to joules: E₁ = 4.39048056 × 10⁻⁶⁷ / 7.28750696 × 10⁻⁴⁸ = 6.024667 × 10⁻²⁰ J.",
            "So, change the coin: divide by e = 1.602176634 × 10⁻¹⁹ to get E₁ = 0.376030 eV (the engine's fuller run: 0.37603016261673744).",
            "Hence the box floor reads E₁ = 0.376030 eV at L = 1 nm — the confinement register, quoted to six decimals.",
          ],
          answer: "E₁ = h²/(8 m_e L²) = 6.024667 × 10⁻²⁰ J = 0.376030 eV.",
          figures: [{ caption: "The box ladder at one nanometer as mini bars: the floor at 0.376030 eV and the level-two bar at 1.504121 eV, exactly four times taller — the dashed tie marks the × 4 that the n² law forces.", svg: m8CfigS1 }],
        },
        {
          q: "Use the n² law to show that E₂ = 4E₁, then compute E₂ and E₃ for the 1 nm box, and state the two gaps between the first three levels.",
          solution: [
            "Sol. The box ladder is E_n = n²E₁ — every level rides the square of its label, so E₂ = 4E₁ and E₃ = 9E₁ fall straight out of the law.",
            "Take level two: E₂ = 4 × 0.376030 = 1.504121 eV (the engine's full run: 1.5041206504669498).",
            "Now, level three: E₃ = 9 × 0.376030 = 3.384271 eV.",
            "Check the gaps: from level 1 to 2 the hop costs 3E₁ = 1.128090 eV; from 2 to 3 it costs 5E₁ = 1.880151 eV — the rungs spread as you climb.",
            "Hence E₂ = 1.504121 eV and E₃ = 3.384271 eV, with gaps 1.128090 and 1.880151 eV — the n² fingerprint, priced.",
          ],
          answer: "E₂ = 4E₁ = 1.504121 eV; E₃ = 9E₁ = 3.384271 eV; the gaps run 1.128090 eV (1→2) and 1.880151 eV (2→3).",
        },
        {
          q: "exam-style (JEE Main pattern): an electron in a 1 nm box drops from the n = 2 level to the n = 1 level. Compute the photon's energy and its wavelength, and name the band honestly.",
          solution: [
            "Sol. The hop's price is the gap: ΔE = E₂ − E₁ = 4E₁ − E₁ = 3E₁.",
            "Take the number: ΔE = 3 × 0.376030 = 1.128090 eV (the engine's full run: 1.1280904878502123).",
            "Now, the wavelength: λ = hc/ΔE = 1239.841984/1.128090 = 1099.06 nm.",
            "Check the band: 1099.06 nm sits far past the red edge of vision at 700 nm — the photon is infrared, and no visible line exists for this box.",
            "Hence ΔE = 1.128090 eV and λ = 1099.06 nm, in the infrared — say the band honestly, exactly as the register names it.",
          ],
          answer: "ΔE = 3E₁ = 1.128090 eV; λ = 1099.06 nm — infrared; a 1 nm box emits no visible line.",
        },
      ] },
      { level: 'L3', questions: [
        {
          q: "exam-style (NEET pattern): state the Bohr magneton in J/T and in eV/T, and compute the Zeeman shift of a g = 1 level at B = 1 tesla. Then say what doubling the field does.",
          solution: [
            "Sol. The coin: μ_B = 9.2740100783 × 10⁻²⁴ J/T, which in electron-volts per tesla is 5.788382 × 10⁻⁵ eV/T — the atomic door's spin coin.",
            "Take the shift law: a level with g-factor g in field B moves by ΔE = g μ_B B.",
            "Now, at g = 1 and B = 1 tesla: ΔE = 1 × 5.788382 × 10⁻⁵ × 1 = 5.788382 × 10⁻⁵ eV.",
            "Check the scaling: the shift is linear in B, so doubling the field to 2 tesla doubles it to 1.1576764 × 10⁻⁴ eV.",
            "So, the shift is hair-thin — about 3 × 10⁻⁵ of the 1.888650 eV Balmer-alpha line — but spectrometers see it and papers price it.",
            "Hence μ_B = 9.2740100783 × 10⁻²⁴ J/T = 5.788382 × 10⁻⁵ eV/T, and the g = 1 shift at 1 T is 5.788382 × 10⁻⁵ eV.",
          ],
          answer: "μ_B = 9.2740100783 × 10⁻²⁴ J/T = 5.788382 × 10⁻⁵ eV/T; ΔE = g μ_B B = 5.788382 × 10⁻⁵ eV at 1 T; doubling B doubles the shift.",
        },
        {
          q: "Hydrogen's 21 cm line broadcasts at ν = 1.42040575177 × 10⁹ Hz. Compute the wavelength in centimeters, and name the register the galaxy's census rides.",
          solution: [
            "Sol. The wavelength rides c: λ = c/ν, the same division the photon register has used all book.",
            "Take the numbers: λ = 2.99792458 × 10⁸ / 1.42040575177 × 10⁹ = 0.21106114054130082 m.",
            "Now, convert to centimeters: × 100 gives 21.106114 cm — the pinned register.",
            "Check the name: 21 centimeters is microwave radio, the line's own name and the census line astronomers ride to map the Milky Way.",
            "Hence λ = 21.106114 cm — hydrogen's radio register, earned by one division.",
          ],
          answer: "λ = c/ν = 21.106114 cm — hydrogen's radio voice, the galaxy's census line.",
          figures: [{ caption: "The 21 cm photon as a mini wave: one long lazy oscillation along the zero line, carrying λ = 21.106114 cm and a price of 5.874326 × 10⁻⁶ eV — the radio register the division lands on.", svg: m8CfigS2 }],
        },
        {
          q: "Price the 21 cm photon in eV and compare it with the Balmer-alpha photon at 1.888650 eV: how many times cheaper is the radio voice?",
          solution: [
            "Sol. The photon price is E = hν, the same register door two just walked.",
            "Take the joule run: E = 6.62607015 × 10⁻³⁴ × 1.42040575177 × 10⁹ = 9.41170815 × 10⁻²⁵ J.",
            "Now, change the coin: divide by e = 1.602176634 × 10⁻¹⁹ to get E = 5.874326 × 10⁻⁶ eV.",
            "Check the comparison: 1.888650 / 5.874326 × 10⁻⁶ = 321509 — about 3.2 × 10⁵ times cheaper.",
            "So, the same hydrogen speaks visible light at 1.888650 eV and radio at 5.874326 × 10⁻⁶ eV — one register, two rooms.",
            "Hence the 21 cm photon costs 5.874326 × 10⁻⁶ eV, and the radio voice is about 3.2 × 10⁵ times cheaper than the visible one.",
          ],
          answer: "E = hν = 9.41170815 × 10⁻²⁵ J = 5.874326 × 10⁻⁶ eV; the Balmer-alpha photon is about 3.2 × 10⁵ times more expensive.",
        },
      ] },
      { level: 'L4', questions: [
        {
          q: "Walk the surface term of the liquid drop for Fe 56: compute the cube root of 56, then the surface term 16.8 divided by it.",
          solution: [
            "Sol. The surface term prices the drop's skin: a_s = 16.8 MeV divided by the cube root of A.",
            "Take the size knob: the cube root of 56 is 3.825862365544778.",
            "Now, divide: 16.8 / 3.825862365544778 = 4.391167 MeV per nucleon.",
            "So, the skin tax is 4.391167 — the first bite out of the volume bonus of 15.5.",
            "Hence the surface term reads 4.391167 MeV, earned by one cube root and one division.",
          ],
          answer: "The cube root of 56 = 3.825862365544778; surface term = 16.8/3.825862... = 4.391167 MeV.",
        },
        {
          q: "Walk the Coulomb term for Fe 56 (Z = 26): show that the numerator is exactly 468, then divide by 56 to the four-thirds power.",
          solution: [
            "Sol. The Coulomb term prices proton-proton repulsion: a_c × Z × (Z − 1) divided by A to the four-thirds power.",
            "Take the numerator: 0.72 × 26 × 25 = 468 exactly — 26 protons, each repelled by the other 25.",
            "Now, the divisor: 56 to the four-thirds power equals 56 × the cube root of 56 = 56 × 3.825862 = 214.248.",
            "So, the term is 468 / 214.248 = 2.184381 MeV per nucleon — the electric tax, the second bite out of 15.5.",
            "Hence the Coulomb term reads 2.184381 MeV, with the walk form 468/214.248 worth remembering.",
          ],
          answer: "Numerator 0.72 × 26 × 25 = 468; divisor 56 × 3.825862 = 214.248; Coulomb term = 2.184381 MeV.",
        },
        {
          q: "exam-style (JEE Main pattern): complete the liquid-drop walk for Fe 56 — add the asymmetry term and assemble B/A from the volume coefficient — and compare the model with the measured 8.7904. Name the gap.",
          solution: [
            "Sol. The walk: B/A = a_v − surface − Coulomb − asymmetry, with the first two bites already priced at 4.391167 and 2.184381.",
            "Take the asymmetry term: a_a (A − 2Z)²/A² = 23 × (56 − 52)²/56² = 368/3136 = 0.117347 — the mixing tax, small because iron is nearly balanced.",
            "Now, assemble: B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 MeV per nucleon.",
            "Check against the measurement: the measured curve says 8.7904, so the model sits 8.807105 − 8.7904 = 0.0167 high.",
            "So, the honest read: a four-term model with no pairing and no shells, its gap named — never tuned away.",
            "Hence B/A = 8.807105 against the measured 8.7904; the honest gap is 0.0167.",
          ],
          answer: "B/A = 15.5 − 4.391167 − 2.184381 − 0.117347 = 8.807105 MeV; measured 8.7904 MeV; the model's honest gap is 0.0167.",
          figures: [{ caption: "The model beside the measurement as mini bars: the liquid-drop walk at 8.807105 and the measured iron 56 curve at 8.7904 — nearly the same height, with the honest gap of 0.0167 named below.", svg: m8CfigS3 }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: "exam-style (NEET pattern): recite the magic-number census and say what it hints at. Then re-anchor the nuclear radius law at A = 27 and give the radius exactly.",
          solution: [
            "Sol. The census: 2, 8, 20, 28, 50, 82, 126 — seven counts, seven stability peaks.",
            "Take the hint: nuclei with these proton or neutron counts bind extra tightly — shells closing, the nucleus's own octets, a pointer to the deep book.",
            "Now, the radius law: R = 1.2 × the cube root of A, in femtometers.",
            "Check at A = 27: the cube root of 27 is 3 exactly, so R = 1.2 × 3 = 3.6 fm — the EXACT register ch.6 shipped.",
            "Hence the census 2, 8, 20, 28, 50, 82, 126, and R(A = 27) = 3.6 fm exactly — stability hinted, size priced.",
          ],
          answer: "Magic numbers 2, 8, 20, 28, 50, 82, 126; R = 1.2 × the cube root of 27 = 3.6 fm exactly.",
        },
        {
          q: "exam-style (board pattern): quote the band-gap ladder for silicon and germanium, name the exam roundings, and place kT(300 K) on the same ladder. Say why germanium leaks carriers.",
          solution: [
            "Sol. The ladder: Si 1.12 eV and Ge 0.72 eV — ch.7's own register, now owned by the bands deep.",
            "Take the roundings: papers quote 1.1 and 0.7 — name them as roundings, never as the engine values.",
            "Now, the thermal penny: kT(300 K) = 0.025852 eV, which is V_T = 25.852 mV — the register this book priced twice.",
            "Check the separations: 1.12/0.025852 = 43.3 — about 43 times; 0.72/0.025852 = 27.9 — about 28 times.",
            "So, room heat rattles a few carriers across germanium's lower gap, while silicon's taller gap mostly holds — n_i(Si) = 1.0e10 per cm³ is the leak meter.",
            "Hence Si 1.12 (round 1.1), Ge 0.72 (round 0.7), kT = 0.025852 eV — and germanium leaks because its gap gives room heat a shorter climb.",
          ],
          answer: "Si 1.12 eV (exam 1.1), Ge 0.72 eV (exam 0.7); kT(300 K) = 0.025852 eV = 25.852 mV; Ge leaks carriers because its gap is the lower, easier climb.",
        },
      ] },
      { level: 'L6', questions: [
        {
          q: "Derive the box ladder from standing waves: start from the de Broglie wave fitting the box, apply p = h/λ, and arrive at E_n = n²h²/(8mL²). Verify the floor at L = 1 nm.",
          solution: [
            "Sol. A confined wave must fit the box: the walls hold a whole number of half-wavelengths, so λ = 2L/n for the n-th standing wave.",
            "Take the momentum: the de Broglie relation prices it as p = h/λ = nh/2L.",
            "Now, the energy: the walls do no work, so the energy is all kinetic, E = p²/2m = (nh/2L)²/2m = n²h²/(8mL²) — the ladder with the n² law built in.",
            "Check the floor: at n = 1, L = 1 nm, E₁ = (6.62607015 × 10⁻³⁴)²/(8 × 9.1093837015 × 10⁻³¹ × (10⁻⁹)²) = 6.024667 × 10⁻²⁰ J = 0.376030 eV.",
            "So, the ladder is confinement priced: squeeze L and every level rises as 1/L² — four times tighter means sixteen times dearer.",
            "Hence E_n = n²h²/(8mL²) with E₁ = 0.376030 eV at L = 1 nm — the derivation behind the door one register.",
          ],
          answer: "λ = 2L/n → p = nh/2L → E = p²/2m = n²h²/(8mL²); at L = 1 nm the floor verifies at 0.376030 eV.",
        },
        {
          q: "The honesty question: the liquid-drop walk for Fe 56 lands at B/A = 8.807105, but the measured curve says 8.7904. Explain, term by term, why the model misses by 0.0167 and what the deep book adds.",
          solution: [
            "Sol. Each term of the walk is a law of averages, and nuclei are individuals — the gap is the difference between the two.",
            "Take the volume term: 15.5 prices a perfectly uniform interior, but nuclear saturation is only approximately uniform.",
            "Now, the surface term: the cube-root law treats the skin as smooth, while real surfaces are lumpy and diffuse.",
            "Check the Coulomb term: it prices the charge as a uniform ball, but real charge clusters, deforms, and drips toward the surface.",
            "So, the asymmetry term averages the neutron-proton balance — and the walk prices NO pairing and NO shell structure at all, the two effects the magic numbers hint at.",
            "Hence the 0.0167 gap is the named price of four smooth terms; the deep book adds pairing, shells and deformation, closing most of the gap without flattery.",
          ],
          answer: "The four smooth terms miss pairing and shell corrections (and smooth-average the skin, charge and balance); the 0.0167 gap is named honestly, and the deep nuclear book prices the missing fine structure.",
        },
      ] },
    ] },
  ],
}
export { lessonMod8C }

/* ==================================================================
/**
 * SEAT D — lesson 8.4 "The Doors Named" (id mod-the-doors-named, export
 * lessonMod8D). EXAM-GAP LANE RUN 68 whole-chapter swarm, modern-physics
 * ch.8 'The Modern Synthesis', THE BOOK CLOSE, part file for the
 * orchestrator to assemble into ch-08.ts.
 *
 * Every number below is pinned in docs/research/mod-ch08-wip/GROUND.md
 * (the census of pin_check_mod8.py, 152/152 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch08-wip/v-mod8D.ts (81/81 GREEN) —
 * the engine wins over prose. THE BOOK-CLOSE CONTRACT: nothing new is
 * invented here. Every digit is a re-reading of an already-shipped
 * register (GROUND S1-S6): the Wien crisis (b = 2.897771955e-3 m·K; the
 * Sun at 5778 K peaking at 501.518 nm; 300 K skin at 9.66 µm; 966 K oven
 * at 3.00 µm), the photon register (hc = 1239.841984 eV·nm; 500 nm →
 * 2.479684 eV), the atom register (E₁ = 13.605693 eV; Lyman-α 121.57 nm;
 * Balmer 656.47 vacuum / 656.28 air named, 486.27, 434.17, 410.29 from
 * R_H = 1.0967758e7), the X-ray register (λ_min(50 kV) = 24.796840 pm;
 * λ_C = 2.426310238683092e-12 m), the wave register (12.264260/√V; DG
 * d = 1.65 Å with the Bragg-plane bar 2d = 1.82 Å; 48 V → 1.770193 Å),
 * the nuclear register (Ra-226 1600 y → λ = 1.37278e-11 s⁻¹; C-14 5730 y
 * → λ = 3.83330e-12 s⁻¹ register print, fresh division 3.8332476e-12 —
 * the ch.6 carry convention of v-mod6C.ts; Ni-62 peak 8.7946 MeV/n;
 * 1 g U-235 → 82.1 TJ/kg) and the device register (Si 1.12 / Ge 0.72 eV;
 * n_i(Si) = 1.0e10 /cm³; V_T = 25.852 mV).
 *
 * HONESTY: the history register names people ONLY where they already
 * shipped (Planck/Blackbody ch.1, Einstein ch.2, Bohr ch.3, Compton
 * ch.4, de Broglie/Davisson-Germer/Heisenberg ch.5, the nuclear census
 * ch.6, the device era ch.7) — no new dates or anecdotes. The exam-unit
 * names are the JEE Main units 'Dual Nature of Radiation and Matter',
 * 'Atoms', 'Nuclei', 'Electronic Devices' and NEET's matching units —
 * no invented percentages. The doors are the library's books
 * (quantum-mechanics, atomic-physics, nuclear-physics,
 * solid-state-physics) named as books, never lesson ids.
 *
 * Quiz key [0,4,1,2,1] (probed FREE against the live shipped library;
 * pairwise distinct book-wide per GROUND S7). Prerequisites:
 * mod-the-deep-map (8.3, written by assembly), mod-special-purpose-diodes
 * (ch.7.7, WRITTEN). STUDY-NEVER-REPRODUCE: every figure, quiz item and
 * exercise below is OUR OWN engine-checked reading of the syllabus
 * units; the JEE Main and NEET syllabus statements are absorbed and
 * named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m8Dpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — second-level labels
  green: '#16a34a', // structure strokes — boxes, rails, bands
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, deep-water strokes
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // the oven glow, connector lines
  orange: '#ea580c', // accent — key values, arrows
  red: '#dc2626', // refusal / limit marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m8Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m8Dr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m8D SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no hyphen-minus inside <text> content, no caret, no ->)             */
/* ------------------------------------------------------------------ */
const m8Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m8Dtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m8Dpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m8Dpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m8Dr(x)}" y="${m8Dr(y)}" font-family="${m8Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m8Dr(x)}" y="${m8Dr(y)}" font-family="${m8Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m8Dline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m8Dpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m8Dr(x1)}" y1="${m8Dr(y1)}" x2="${m8Dr(x2)}" y2="${m8Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m8Ddot = (x: number, y: number, color = m8Dpal.ink, r = 3.5): string =>
  `<circle cx="${m8Dr(x)}" cy="${m8Dr(y)}" r="${r}" fill="${color}"/>`

const m8Dcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m8Dr(cx)}" cy="${m8Dr(cy)}" r="${m8Dr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m8Drect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0, dash = ''): string =>
  `<rect x="${m8Dr(x)}" y="${m8Dr(y)}" width="${m8Dr(w)}" height="${m8Dr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m8Dpoly = (pts: string[], color: string, w = 2.2, dash = '', fillStr = 'none'): string =>
  `<polygon points="${pts.join(' ')}" fill="${fillStr}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m8Darrow = (x1: number, y1: number, x2: number, y2: number, color = m8Dpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m8Dline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m8Dr(x2)},${m8Dr(y2)} ${m8Dr(bx + px * 4.5)},${m8Dr(by + py * 4.5)} ${m8Dr(bx - px * 4.5)},${m8Dr(by - px * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m8D body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the arc rail: seven stations, two label rows */
const m8DFigRail = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(500, 28, 'THE ARC RAIL: SEVEN STATIONS, ONE STORY', 13.5, m8Dpal.tealInk, 'middle', '700'))
  p.push(m8Dline(55, 160, 945, 160, m8Dpal.ink, 2.4))
  p.push(m8Darrow(945, 160, 975, 160, m8Dpal.orange, 2.6))
  // stations: odd numbered ones label above, even ones below (two rows, nothing grazes)
  const stations: [number, string, string, boolean][] = [
    [100, 'the blackbody crisis (ch.1)', 'Sun peak 501.518 nm', true],
    [235, 'the photon (ch.2)', 'hc = 1239.841984 eV·nm', false],
    [370, 'the atom (ch.3)', 'E₁ = 13.605693 eV', true],
    [505, 'the X ray (ch.4)', 'λmin = 24.796840 pm', false],
    [640, 'the matter wave (ch.5)', '1.770193 Å at 48 V', true],
    [775, 'the nucleus (ch.6)', 'Ra 226 λ = 1.37278×10⁻¹¹ /s', false],
    [900, 'the device (ch.7)', 'V_T = 25.852 mV', true],
  ]
  for (const [x, name, num, above] of stations) {
    p.push(m8Dcircle(x, 160, 9, m8Dpal.green, 2.2, m8Dpal.amber))
    p.push(m8Ddot(x, 160, m8Dpal.greenInk, 3))
    if (above) {
      p.push(m8Dtxt(x, 104, name, 12, m8Dpal.greenInk, 'middle', '700'))
      p.push(m8Dtxt(x, 124, num, 11, m8Dpal.tealInk, 'middle', '600'))
    } else {
      p.push(m8Dtxt(x, 218, name, 12, m8Dpal.greenInk, 'middle', '700'))
      p.push(m8Dtxt(x, 238, num, 11, m8Dpal.tealInk, 'middle', '600'))
    }
  }
  p.push(m8Dtxt(500, 288, 'every number is a register the book already shipped, read again', 11.5, m8Dpal.tealInk, 'middle', '600'))
  return m8Dsvg(1000, 320, 'The arc rail: seven stations from the blackbody crisis through photon, atom, X ray, matter wave and nucleus to the device, each carrying its pinned number', p)
}

/* body figure 2 — the Wien panel: three temperatures, one law */
const m8DFigWien = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(450, 26, 'ONE LAW, THREE GLOWS: THE WIEN PANEL', 13.5, m8Dpal.tealInk, 'middle', '700'))
  p.push(m8Dtxt(450, 52, 'λmax T = b = 2.897771955×10⁻³ m·K', 12.5, m8Dpal.orange, 'middle', '700'))
  p.push(m8Dtxt(450, 76, 'hotter → the peak slides shorter', 12, m8Dpal.greenInk, 'middle', '600'))
  p.push(m8Dline(70, 330, 850, 330, m8Dpal.ink, 2.4))
  p.push(m8Darrow(850, 330, 880, 330, m8Dpal.ink, 2.4))
  // the three glow bumps: skin (dashed, invisible), oven, Sun
  p.push(m8Dpoly(['86,330', '118,272', '150,240', '182,272', '214,330'], m8Dpal.teal, 2, '6 4', m8Dpal.paper))
  p.push(m8Dpoly(['366,330', '398,262', '430,208', '462,262', '494,330'], m8Dpal.amber, 2.2, '', m8Dpal.panel))
  p.push(m8Dpoly(['666,330', '698,234', '730,176', '762,234', '794,330'], m8Dpal.orange, 2.4, '', m8Dpal.panel2))
  p.push(m8Dtxt(150, 224, '9.66 µm', 12, m8Dpal.tealInk, 'middle', '700'))
  p.push(m8Dtxt(430, 192, '3.00 µm', 12, m8Dpal.amber, 'middle', '700'))
  p.push(m8Dtxt(730, 160, '501.518 nm', 12, m8Dpal.orange, 'middle', '700'))
  p.push(m8Dtxt(150, 312, 'your skin', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(430, 312, 'the oven glow', 11, m8Dpal.amber, 'middle', '600'))
  p.push(m8Dtxt(730, 312, 'the Sun', 11, m8Dpal.orange, 'middle', '600'))
  p.push(m8Dline(150, 330, 150, 338, m8Dpal.ink, 2))
  p.push(m8Dline(430, 330, 430, 338, m8Dpal.ink, 2))
  p.push(m8Dline(730, 330, 730, 338, m8Dpal.ink, 2))
  p.push(m8Dtxt(150, 356, '300 K', 12, m8Dpal.ink, 'middle', '700'))
  p.push(m8Dtxt(430, 356, '966 K', 12, m8Dpal.ink, 'middle', '700'))
  p.push(m8Dtxt(730, 356, '5778 K', 12, m8Dpal.ink, 'middle', '700'))
  p.push(m8Dtxt(450, 376, 'the dashed bump is the glow your eye cannot see: far infrared', 11.5, m8Dpal.tealInk, 'middle', '600'))
  return m8Dsvg(900, 390, 'The Wien panel: three glows on one temperature axis, your 300 K skin peaking at 9.66 micrometres, a 966 K oven at 3.00 micrometres, the 5778 K Sun at 501.518 nanometres, spacing schematic', p)
}

/* body figure 3 — the door depth ladder: where the exams sit */
const m8DFigDoors = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(460, 26, 'THE DOOR DEPTH LADDER: WHERE THE EXAMS SIT', 13.5, m8Dpal.tealInk, 'middle', '700'))
  const doors: [number, string, string][] = [
    [120, 'DOOR ONE', 'quantum mechanics'],
    [330, 'DOOR TWO', 'atomic physics'],
    [540, 'DOOR THREE', 'nuclear physics'],
    [750, 'DOOR FOUR', 'solid state physics'],
  ]
  for (const [cx, line1, line2] of doors) {
    const x0 = cx - 95
    p.push(m8Drect(x0, 84, 190, 154, m8Dpal.paper, m8Dpal.teal, 2, 8, '7 4'))
    p.push(m8Drect(x0, 238, 190, 154, m8Dpal.panel, m8Dpal.green, 2.2, 8))
    p.push(m8Drect(x0, 40, 190, 44, m8Dpal.greenInk, m8Dpal.greenInk, 1.6, 6))
    p.push(m8Dtxt(cx, 58, line1, 11, m8Dpal.white, 'middle', '700', false))
    p.push(m8Dtxt(cx, 74, line2, 12, m8Dpal.white, 'middle', '700', false))
    p.push(m8Dtxt(cx, 104, 'DEEP WATER', 11, m8Dpal.tealInk, 'middle', '700'))
    p.push(m8Dtxt(cx, 258, 'GROUND FLOOR', 11, m8Dpal.greenInk, 'middle', '700'))
  }
  // door one: exams sit deep; the ledger and the bound are its ground floor
  p.push(m8Dtxt(120, 130, 'JEE Advanced', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(120, 150, 'GATE physics', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(120, 170, 'CSIR NET', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(120, 200, 'the formalism waits', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(120, 220, 'the Schrödinger book', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(120, 284, 'the duality ledger (8.1)', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(120, 306, 'the bound V² + D² ≤ 1 (8.2)', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(120, 336, 'the map (8.3)', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(120, 358, 'the doors (8.4)', 11, m8Dpal.tealInk, 'middle', '600'))
  // door two: exams on the ground floor; fine structure waits deep
  p.push(m8Dtxt(330, 130, 'fine structure waits', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(330, 152, 'α = 7.2973525693×10⁻³ named', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(330, 180, 'the spectra deep waits', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(330, 284, 'JEE Main: Atoms', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(330, 306, 'NEET: atomic spectra', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(330, 336, 'E₁ = 13.605693 eV', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(330, 358, '656.47 nm and friends', 11, m8Dpal.tealInk, 'middle', '600'))
  // door three: exams on the ground floor; the shell model waits deep
  p.push(m8Dtxt(540, 130, 'the shell model waits', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(540, 152, 'magic numbers named', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(540, 174, '2, 8, 20, 28, 50, 82, 126', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(540, 284, 'JEE Main: Nuclei', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(540, 306, 'NEET: nuclei', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(540, 336, 'Ra 226 λ = 1.37278×10⁻¹¹ /s', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(540, 358, 'Ni 62 peak 8.7946 MeV/n', 11, m8Dpal.tealInk, 'middle', '600'))
  // door four: exams on the ground floor; band theory waits deep
  p.push(m8Dtxt(750, 130, 'band theory waits', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(750, 152, 'from crystal potentials', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(750, 180, 'the gap ladder is priced', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(750, 284, 'JEE Main + NEET:', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(750, 306, 'Electronic Devices', 12, m8Dpal.ink, 'middle', '600'))
  p.push(m8Dtxt(750, 336, 'Si 1.12 eV, Ge 0.72 eV', 11, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(750, 358, 'V_T = 25.852 mV', 11, m8Dpal.tealInk, 'middle', '600'))
  // the depth rail
  p.push(m8Darrow(880, 388, 880, 96, m8Dpal.orange, 2.4))
  p.push(m8Dtxt(880, 84, 'depth', 11, m8Dpal.orange, 'middle', '700'))
  p.push(m8Dtxt(460, 414, 'school exams price the ground floors this book built; the doors price the deep water', 11.5, m8Dpal.tealInk, 'middle', '600'))
  return m8Dsvg(920, 430, 'The door depth ladder: four doors, each with a ground floor of school exam registers and a deep water band naming what waits, with door one priced deep by JEE Advanced, GATE and CSIR NET', p)
}

/* body figure 4 — the whole book weave: four synthesis blocks, one close */
const m8DFigWeave = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(450, 26, 'THE WHOLE BOOK WEAVE: FOUR BLOCKS, ONE CLOSE', 13.5, m8Dpal.tealInk, 'middle', '700'))
  const blocks: [number, string, string, string, string, string][] = [
    [40, '8.1', 'THE LEDGER', 'one ledger,', 'four entries', m8Dpal.panel],
    [250, '8.2', 'THE GRAMMAR', 'the honest grammar:', 'V² + D² ≤ 1', m8Dpal.panel2],
    [460, '8.3', 'THE MAP', 'four deep doors,', 'one taste each', m8Dpal.panel],
    [670, '8.4', 'THE DOORS', 'the doors named,', 'the close', m8Dpal.panel2],
  ]
  for (const [x0, num, name, l1, l2, fill] of blocks) {
    p.push(m8Drect(x0, 64, 190, 140, fill, m8Dpal.sep, 1.8, 8))
    p.push(m8Dtxt(x0 + 95, 92, num, 14, m8Dpal.orange, 'middle', '700'))
    p.push(m8Dtxt(x0 + 95, 118, name, 12.5, m8Dpal.greenInk, 'middle', '700'))
    p.push(m8Dtxt(x0 + 95, 146, l1, 11.5, m8Dpal.ink, 'middle', '600'))
    p.push(m8Dtxt(x0 + 95, 168, l2, 11.5, m8Dpal.ink, 'middle', '600'))
  }
  p.push(m8Darrow(232, 134, 248, 134, m8Dpal.orange, 2.2))
  p.push(m8Darrow(442, 134, 458, 134, m8Dpal.orange, 2.2))
  p.push(m8Darrow(652, 134, 668, 134, m8Dpal.orange, 2.2))
  p.push(m8Drect(170, 240, 560, 34, m8Dpal.greenInk, m8Dpal.greenInk, 1.6, 6))
  p.push(m8Dtxt(450, 262, 'ONE WORLD, TWO FACES, FOUR DOORS', 13, m8Dpal.white, 'middle', '700', false))
  return m8Dsvg(900, 300, 'The whole book weave: four synthesis blocks from the duality ledger through the complementarity grammar and the deep map to the doors named, closing on one world, two faces, four doors', p)
}

/* ------------------------------------------------------------------ */
/* m8D solution figures (exactly three, on three distinct questions)   */
/* ------------------------------------------------------------------ */

/* solution figure A — the Wien walk, for the Sun peak exercise */
const m8DSolWien = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(380, 24, 'THE WIEN WALK, STEP BY STEP', 13, m8Dpal.tealInk, 'middle', '700'))
  p.push(m8Drect(150, 42, 460, 36, m8Dpal.panel, m8Dpal.sep, 1.8, 6))
  p.push(m8Dtxt(380, 65, 'b = 2.897771955×10⁻³ m·K (the crisis constant)', 12.5, m8Dpal.ink, 'middle', '600'))
  p.push(m8Drect(150, 82, 460, 36, m8Dpal.panel2, m8Dpal.sep, 1.8, 6))
  p.push(m8Dtxt(380, 105, 'T = 5778 K (the Sun surface)', 12.5, m8Dpal.ink, 'middle', '600'))
  p.push(m8Drect(150, 122, 460, 40, m8Dpal.panel, m8Dpal.orange, 2.2, 6))
  p.push(m8Dtxt(380, 146, 'λ = b ÷ T = 501.518 nm', 13, m8Dpal.orange, 'middle', '700'))
  p.push(m8Dtxt(380, 192, 'divide the constant by the temperature: hotter star, shorter peak', 11.5, m8Dpal.tealInk, 'middle', '600'))
  return m8Dsvg(760, 220, 'The Wien walk step by step: the constant divided by the Sun temperature of 5778 kelvin gives the peak at 501.518 nanometres', p)
}

/* solution figure B — the 48 volt wave, for the DG exercise */
const m8DSolDG = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(380, 24, 'THE 48 VOLT WAVE, STEP BY STEP', 13, m8Dpal.tealInk, 'middle', '700'))
  p.push(m8Drect(150, 42, 460, 36, m8Dpal.panel, m8Dpal.sep, 1.8, 6))
  p.push(m8Dtxt(380, 65, 'λ = 12.264260 ÷ √48', 12.5, m8Dpal.ink, 'middle', '600'))
  p.push(m8Drect(150, 82, 460, 36, m8Dpal.panel2, m8Dpal.sep, 1.8, 6))
  p.push(m8Dtxt(380, 105, '√48 = 6.928203230275509', 12.5, m8Dpal.ink, 'middle', '600'))
  p.push(m8Drect(150, 122, 460, 40, m8Dpal.panel, m8Dpal.orange, 2.2, 6))
  p.push(m8Dtxt(380, 146, 'λ = 1.770193 Å', 13, m8Dpal.orange, 'middle', '700'))
  p.push(m8Drect(150, 166, 460, 40, m8Dpal.paper, m8Dpal.green, 2.2, 6))
  p.push(m8Dtxt(380, 190, 'λ = 1.770193 Å ≤ 2d = 1.82 Å → the first order lives', 12.5, m8Dpal.greenInk, 'middle', '700'))
  p.push(m8Dtxt(380, 232, 'at 44 V the wave ran 1.848907 Å, past the bar: no first order there', 11.5, m8Dpal.tealInk, 'middle', '600'))
  return m8Dsvg(760, 250, 'The 48 volt wave step by step: the wave ladder division gives 1.770193 angstrom, under the Bragg bar of 1.82 angstrom, so the first order survives', p)
}

/* solution figure C — the two half-life clocks, for the C-14 exercise */
const m8DSolHalf = (): string => {
  const p: string[] = []
  p.push(m8Dtxt(380, 24, 'TWO CLOCKS, ONE LAW: λ = ln2 ÷ T½', 13, m8Dpal.tealInk, 'middle', '700'))
  p.push(m8Drect(110, 42, 540, 40, m8Dpal.panel, m8Dpal.sep, 1.8, 6))
  p.push(m8Dtxt(380, 66, 'Ra 226: T½ = 1600 y → λ = 1.37278×10⁻¹¹ per second', 12.5, m8Dpal.ink, 'middle', '600'))
  p.push(m8Drect(110, 86, 540, 40, m8Dpal.panel2, m8Dpal.sep, 1.8, 6))
  p.push(m8Dtxt(380, 110, 'C 14: T½ = 5730 y → λ = 3.83330×10⁻¹² per second', 12.5, m8Dpal.ink, 'middle', '600'))
  p.push(m8Drect(110, 130, 540, 40, m8Dpal.paper, m8Dpal.teal, 2, 6))
  p.push(m8Dtxt(380, 154, 'one year = 365.25 × 86400 s = 3.15576×10⁷ s', 12, m8Dpal.tealInk, 'middle', '600'))
  p.push(m8Dtxt(380, 200, 'longer half life, smaller λ: carbon outwaits radium about 3.6 to 1', 11.5, m8Dpal.tealInk, 'middle', '600'))
  return m8Dsvg(760, 230, 'Two half life clocks on one law: radium 226 at 1600 years gives 1.37278e-11 per second and carbon 14 at 5730 years gives 3.83330e-12 per second', p)
}
/* ------------------------------------------------------------------ */
/* m8D blocks A — the walk home + the arc rail + the station table     */
/* ------------------------------------------------------------------ */
const m8DblocksA: Block[] = [
  { kind: 'heading', text: 'The Long Walk Home' },
  { kind: 'para', text: 'Picture the last day of a long school year. You pack your bag and walk home. On the way, you pass every room you built this year: the kitchen where you learned to measure, the workbench where you built your first toy, the shelf where your proudest model sits. Each room has a name. Each room holds one thing you made. A good last day is not a day for new rooms. It is a day for naming the old ones. This lesson is that day for a whole book.' },
  { kind: 'para', text: 'The book you are closing has seven chapters behind it and four synthesis lessons in front. The ledger read the two faces of light and matter in 8.1. The grammar named the honest rule about never seeing both faces in one setup in 8.2. The map walked four deep doors in 8.3. Now 8.4 does the last job. It names each door for the exams that price it. It re-reads the whole arc in one walk. It admits, out loud, what the book did not do.' },
  { kind: 'para', text: 'One promise before the walk begins. This lesson invents nothing. Every number you are about to read is a re-reading of a number the book already shipped. The engine behind this lesson re-computed each one from the same constants the book has used since chapter one. That is the close in one sentence: the job is the weave, not new thread. Keep that sentence handy. It is also the honest answer to the exam question "what does this chapter ask of me?" — it asks you to hold what you have, firmly.' },
  { kind: 'heading', text: 'The Arc Rail: Seven Stations, One Story' },
  { kind: 'para', text: 'Show first, name after. Imagine a railway line with seven stations. Each station keeps one number painted on its platform, and the numbers are the whole book in miniature. The rail below walks the book from its first crisis to its last device. Read it left to right, and notice how each station hands you its one pinned number — the digit that station made famous.' },
  { kind: 'para', text: 'Station one is the crisis. Hot bodies glow, and the glow has a peak that slides. The Wien register says the peak wavelength times the temperature stays constant: λmax·T = b, with b = 2.897771955×10⁻³ m·K. The Sun surface sits at 5778 K, so its peak lands at 501.518 nm — green-yellow light, right where your eyes work best. Your own skin, a cozy 300 K, glows at 9.66 µm, far past what your eye can see. A 966 K oven glows at 3.00 µm, still invisible but feelable as heat. The crisis was that classical physics could count these colors but could not explain them — and the fix started this whole book.' },
  { kind: 'figure', caption: 'The arc rail: seven stations from the blackbody crisis to the device, each holding its pinned number. Every entry is a re-reading of a register an earlier chapter shipped — the book close walks them in one line.', svg: m8DFigRail() },
  { kind: 'para', text: 'Stations two and three hand you the book in two constants. The photon station carries hc = 1239.841984 eV·nm — the price list that turns any wavelength into an energy. A 500 nm photon costs 2.479684 eV; you met that exact price in the photoelectric ledger of 8.1. The atom station carries E₁ = 13.605693 eV, the ground rung of hydrogen, and the whole series census beside it: Lyman-alpha at 121.57 nm, and the Balmer run 656.47 nm in vacuum (named honestly as 656.28 nm in air), then 486.27, 434.17 and 410.29 nm — all recomputed from R_H = 1.0967758×10⁷ per m, exactly as chapter three shipped them.' },
  { kind: 'para', text: 'Read the Wien panel below as the crisis station made visible. Three glows, one law. The dashed bump is the glow your eye cannot see — your own warm body, bright in the far infrared. Slide right, get hotter, and the peak walks shorter, from 9.66 µm to 3.00 µm to 501.518 nm. One constant, b, holds all three in place. That is what a register is: one number that many rooms share.' },
  { kind: 'figure', caption: 'The Wien panel: your 300 K skin peaks at 9.66 µm (dashed — invisible), a 966 K oven at 3.00 µm, the 5778 K Sun at 501.518 nm. Hotter bodies glow at shorter wavelengths; the spacing is schematic, the numbers are not.', svg: m8DFigWien() },
  { kind: 'para', text: 'Stations four and five price the fast and the small. The X-ray station carries the Duane-Hunt limit: push electrons through 50 kV and the shortest X-ray you can buy is λmin = 24.796840 pm — the photon price ladder dividing hc by 50000 eV. The same chapter left a ruler behind: the Compton wavelength λ_C = 2.426310238683092×10⁻¹² m, the shift per 90-degree bounce. The wave station carries the matter ladder: an electron at V volts waves with λ in Å of 12.264260/√V. Davisson and Germer aimed it at nickel, lattice row spacing d = 1.65 Å, Bragg-plane bar 2d = 1.82 Å. At 48 volts the wave runs 1.770193 Å, under the bar, and the 50-degree detector caught the first order. At 44 volts it ran 1.848907 Å, over the bar, and nothing came. That silence was the proof.' },
  { kind: 'para', text: 'Stations six and seven close the rail. The nucleus station keeps two clocks and two fares: Ra-226 decays with λ = 1.37278×10⁻¹¹ per second from its 1600-year half life; C-14 keeps λ = 3.83330×10⁻¹² per second from 5730 years; nickel-62 binds hardest at 8.7946 MeV per nucleon; and one gram of U-235 holds 82.1 TJ of energy per kilogram — the register that ends wars and lights cities. The device station keeps the band ladder: silicon gaps at 1.12 eV (the exam papers say 1.1), germanium at 0.72 eV (they say 0.7), intrinsic silicon holds 1.0×10¹⁰ carriers per cm³, and the thermal voltage reads V_T = 25.852 mV at room temperature — the same coin chapter five priced as kT = 0.025852 eV.' },
  { kind: 'table', caption: 'The arc-spine station table — the whole book as one revision sheet. Cover the middle columns and recite; uncover and check. Every entry is engine-verified against the CODATA-2018 constants.', head: ['Station', 'Chapter', 'The pinned number', 'The exam unit'], rows: [
    ['the blackbody crisis', 'ch.1', 'b = 2.897771955×10⁻³ m·K; Sun 501.518 nm', 'the modern units, as context'],
    ['the photon', 'ch.2', 'hc = 1239.841984 eV·nm; 500 nm → 2.479684 eV', 'Dual Nature of Radiation and Matter'],
    ['the atom', 'ch.3', 'E₁ = 13.605693 eV; Balmer 656.47 nm (vacuum)', 'Atoms'],
    ['the X ray', 'ch.4', 'λmin(50 kV) = 24.796840 pm', 'Dual Nature of Radiation and Matter'],
    ['the matter wave', 'ch.5', 'λ(48 V) = 1.770193 Å; ladder 12.264260/√V', 'Dual Nature of Radiation and Matter'],
    ['the nucleus', 'ch.6', 'λ(Ra-226) = 1.37278×10⁻¹¹ s⁻¹; Ni-62 peak 8.7946 MeV/n', 'Nuclei'],
    ['the device', 'ch.7', 'V_T = 25.852 mV; Si 1.12 eV, Ge 0.72 eV', 'Electronic Devices'],
  ] },
  { kind: 'para', text: 'Use the table like a packed lunch: carry it everywhere and nibble. Cover the third column and recite the numbers from memory, one station at a time. Uncover and check. The exam papers price exactly these registers, at exactly this depth, which is the next section in one sentence. If a digit slips, go back to the station that shipped it — the chapter named in the second column — and re-read it there. That round trip, station to chapter and back, is the whole revision method of the book close.' },
]
/* ------------------------------------------------------------------ */
/* m8D blocks B — the four doors + their exam registers + the limits   */
/* ------------------------------------------------------------------ */
const m8DblocksB: Block[] = [
  { kind: 'heading', text: 'The Four Doors and Their Exam Registers' },
  { kind: 'para', text: 'A door is easier to name than to open. The library shelves four deep books past this one, and the map lesson 8.3 walked their entrances. Name them as books, because that is what they are: quantum-mechanics, the book of the formalism; atomic-physics, the book of the spectra deep; nuclear-physics, the book of the nucleus deep; solid-state-physics, the book of the bands deep. Each one takes the ground floor this book built and pours deep water behind it. Your job today is not to open them. Your job is to know which exam asks for which door, and at what depth.' },
  { kind: 'para', text: 'Before the doors get their names, play the naming game at home. Every skill you own gets used somewhere: stacking blocks gets used in a contest, singing gets used in the school show, kicking a ball gets used in the park match. Skills have addresses. The registers you built in this book have addresses too, and the addresses are exam units with their own names. The box below says it formally — and the formal words are worth learning, because they are the words the exam world itself uses.' },
  { kind: 'callout', tone: 'definition', title: 'Exam register', text: 'A door is said to carry an exam register if named examinations price its material at a stated depth — the JEE Main units, the NEET units, the board papers and the university papers named by their own unit titles, with no invented percentages or pass-rate folklore. In five-year-old words: an exam register is the list of games where your new skill is used. If you learned to stack blocks, the register says which contests count stacking — and it says it by name, not by rumor.' },
  { kind: 'para', text: 'Door one, quantum mechanics, is the formalism door. Its ground floor is what 8.1 and 8.2 built: the duality ledger with its four entries, and the complementarity bound V² + D² ≤ 1 — with D = 0.6 forcing V ≤ 0.8 exactly, and D = 0.8 forcing V ≤ 0.6. Its deep water is the formal machinery this book never opened: states, operators, the Schrödinger equation. The exams price it deep: JEE Advanced leans on it, GATE physics examines it, and CSIR-NET makes it core. That is the honest ladder — this door is the one whose school-level price sits high.' },
  { kind: 'para', text: 'Door two, atomic physics, is priced at the ground floor and priced often. JEE Main keeps a whole unit named Atoms, and NEET asks the matching atomic-spectra questions. What they price is what chapter three shipped: E₁ = 13.605693 eV, the series census from Lyman-alpha at 121.57 nm through the Balmer run, and the Bohr ladder arithmetic. What waits in deep water is fine structure — the tiny splitting this book named but never derived, with the fine-structure constant α = 7.2973525693×10⁻³ on the nameplate. The ground floor pays the exam marks; the deep water pays the understanding.' },
  { kind: 'list', marker: 'roman', items: [
    'the quantum-mechanics door: the formalism deep — fed by the ledger and the bound of 8.1 and 8.2, priced deep by JEE Advanced, GATE physics and CSIR-NET',
    'the atomic-physics door: the spectra deep — fed by E₁ = 13.605693 eV and the series census, priced at the ground floor by JEE Main Atoms and NEET spectra questions',
    'the nuclear-physics door: the nucleus deep — fed by the decay clocks and the binding curve, priced at the ground floor by JEE Main Nuclei and NEET nuclei questions',
    'the solid-state-physics door: the bands deep — fed by the gap ladder and the diode registers, priced at the ground floor by the JEE Main and NEET Electronic Devices units',
  ] },
  { kind: 'figure', caption: 'The door-depth ladder: each door holds a ground floor of school-exam registers and a deep-water band naming what waits. Door one is the exception — its exam price already sits deep. The depth rail on the right points where the deep books begin.', svg: m8DFigDoors() },
  { kind: 'para', text: 'Read the ladder figure column by column. Three of the four doors keep their exam chips on the ground floor, because JEE Main and NEET price exactly what chapters two through seven built. Door one alone keeps its exam chips in the deep band — JEE Advanced, GATE physics and CSIR-NET all reach past the ledger into the formalism. Notice what each deep band says, too: fine structure waits at door two, the shell model waits at door three with the magic numbers named, band theory from crystal potentials waits at door four. Named waits, not vague ones.' },
  { kind: 'para', text: 'Door three, nuclear physics, carries the two clocks and the binding curve on its ground floor. JEE Main keeps a unit named Nuclei and NEET asks the matching questions: the decay law λ = ln2/T½, the Ra-226 and C-14 constants, the Ni-62 peak at 8.7946 MeV per nucleon, and the 82.1 TJ per kilogram that one gram of U-235 holds. The magic numbers 2, 8, 20, 28, 50, 82 and 126 are named on the nameplate; the shell model that explains them waits deep. Door four, solid-state physics, is the device door you just closed in chapter seven. Its ground floor is the richest: the gap ladder Si 1.12 eV and Ge 0.72 eV, the intrinsic carrier count n_i = 1.0×10¹⁰ per cm³, V_T = 25.852 mV, diodes, rectifiers and gates. Both JEE Main and NEET price it as Electronic Devices.' },
  { kind: 'para', text: 'Now the honest sentence that holds the section together: school exams price the ground floors this book built, and the doors price the deep water. That is not a limitation of the exams and not a boast for the book. It is the shape of the subject. You have built every ground-floor register in this book — the ladder figure shows where each one is cashed, and the deep bands show where the next books take over. Walk the columns once more before the next section, and say each door and its unit out loud: quantum mechanics deep, Atoms ground, Nuclei ground, Electronic Devices ground.' },
  { kind: 'heading', text: 'The Honest Limits: What This Book Did Not Do' },
  { kind: 'para', text: 'A survey that hides its gaps is a map with torn corners. So let us do what an honest friend does on the last day: say plainly what did not get finished. Picture telling your family exactly which rooms you finished and which you left framed but unfurnished. Nothing sad about that — a named gap is a map, and a hidden gap is a trap. This section is the frame inventory, door by door. Four doors, four named limits.' },
  { kind: 'para', text: 'Door one was never opened to the formalism. This book built the ledger and the bound — but it solved no Schrödinger equation, drew no wavefunctions, defined no operators. If a problem set asks you to solve for a hydrogen wavefunction, that work belongs to the quantum-mechanics book, not here. Door two stops one rung below fine structure. The constant α = 7.2973525693×10⁻³ sits on the nameplate, and the series census is exact — but the splitting of those spectral lines into fine structure was never derived here. The atomic-physics book derives it.' },
  { kind: 'para', text: 'Door three names the magic numbers — 2, 8, 20, 28, 50, 82 and 126 — but builds no shell model. The numbers are measured regularities; the model that explains them is deep water. Door four prices the gap ladder — Si 1.12 eV, Ge 0.72 eV — and walks the devices, but it never derives band gaps from crystal potentials. That derivation is the first deep climb of the solid-state-physics book. Four doors, four deferrals, all named before you reach the exercises.' },
  { kind: 'callout', tone: 'warn', title: 'Named limits, never hidden ones', text: 'The book close invents nothing: every number here is a re-reading of a shipped register, re-verified by the lesson engine against the same CODATA-2018 constants the whole book used. At revision time, resist the urge to smooth a gap over with a remembered half-formula — if a derivation is deferred, it is deferred on purpose, and the deep book that owns it is named beside the gap. Say the limit out loud; the naming is the safety rail.' },
  { kind: 'para', text: 'Notice how the limits feel different from the gaps in an ordinary chapter. Each deferral here points at its door by name, and each door keeps a ground floor that is fully finished and fully priced. Nothing in this book is half-shipped: the registers compute, the engines verify, the exercises check. The limits are all in one direction — toward the deep water — and the deep books are all named. That is what makes this a map rather than a wound: you know exactly where the floor ends, and exactly which book continues it.' },
]

/* ------------------------------------------------------------------ */
/* m8D blocks C — the synthesis close + the next steps + terms         */
/* ------------------------------------------------------------------ */
const m8DblocksC: Block[] = [
  { kind: 'heading', text: 'The Whole Book in One Breath' },
  { kind: 'para', text: 'Now the walk home, one sentence per chapter. Chapter one met the crisis: hot bodies glow with a peak that slides, and Planck fixed it by counting energy in packets. Chapter two met the photon: Einstein read the photoelectric effect as light paying in full quanta, and hc = 1239.841984 eV·nm became the price list. Chapter three met the atom: Bohr built the ladder, and E₁ = 13.605693 eV anchored every spectral line. Chapter four met the X-ray: the tube voltage set a shortest wavelength, and Compton measured light bouncing off electrons with its own ruler.' },
  { kind: 'para', text: 'Chapter five met the wave: de Broglie gave matter a wavelength, Davisson and Germer caught the nickel crystal agreeing, and Heisenberg wrote the honest grammar of never knowing both things at once. Chapter six met the nucleus: decay clocks tick by half lives, binding climbs to the Ni-62 peak, and a gram of uranium holds a city worth of energy. Chapter seven met the devices: doped silicon, diodes that pass one way, rectifiers, and gates that decide. Chapter eight — this one — stepped back, read the ledger, named the grammar, drew the map, and now closes the doors.' },
  { kind: 'figure', caption: 'The whole-book weave: 8.1 the ledger, 8.2 the grammar, 8.3 the map, 8.4 the doors — four blocks, one closing pattern, one banner. The arrows are the order you re-read them in.', svg: m8DFigWeave() },
  { kind: 'para', text: 'The weave figure holds the last four lessons in one frame. The ledger gathered the two faces into one bookkeeping — photoelectric and interference for light, cathode tracks and DG diffraction for matter. The grammar wrote the bound that keeps the faces honest: no single setup shows both. The map walked the four doors and priced a taste register at each. The doors — this lesson — named each door for its exams and admitted the limits. Four blocks, three arrows, one banner: one world, two faces, four doors.' },
  { kind: 'callout', tone: 'historical', title: 'The people at the stations', text: 'The book named people only where their work shipped, and the close re-reads them in place: Planck at the blackbody station of chapter one, Einstein at the photon station of chapter two, Bohr at the atom station of chapter three, Compton at the X-ray station of chapter four, de Broglie with Davisson and Germer and Heisenberg at the wave station of chapter five, the nuclear census of chapter six, and the device era of chapter seven. No new dates and no new anecdotes are added at the close — the stations already keep their witnesses.' },
  { kind: 'para', text: 'Why re-read at all, when every chapter already ended with its own summary? Because a register is more than a number — it is a promise that the number keeps across chapters. The derivation below re-walks the two decay clocks from their half lives, the way the chapter engines do it, so you can watch a register being re-computed rather than recited. Watch how the same law λ = ln2/T½ turns two different half lives into two different constants, and how the shipped prints are carried exactly as they shipped.' },
  { kind: 'derivation', title: 'The two arc clocks, recomputed from their half lives', statement: 'The nuclear station keeps two decay clocks. Recompute both constants from their half lives, using the Julian year the book pinned in chapter six.', steps: [
    { label: 'One year in seconds', formula: '1\\ \\text{y} = 365.25 \\times 86400\\ \\text{s} = 3.15576 \\times 10^{7}\\ \\text{s}', explanation: 'The Julian year is the book convention: 365.25 days of exactly 86400 seconds each. Convert once, reuse twice.' },
    { label: 'Radium 226 converts', formula: 'T_{1/2} = 1600 \\times 3.15576 \\times 10^{7}\\ \\text{s} = 5.049216 \\times 10^{10}\\ \\text{s}', explanation: 'The 1600-year half life becomes 5.049216×10¹⁰ seconds — a number big enough that per-second odds turn tiny.' },
    { label: 'The radium constant', formula: '\\lambda = \\frac{\\ln 2}{T_{1/2}} = \\frac{0.69314718056}{5.049216 \\times 10^{10}} = 1.37278 \\times 10^{-11}\\ \\text{s}^{-1}', explanation: 'The fresh division gives 1.3727818×10⁻¹¹ per second, and the register ships 1.37278×10⁻¹¹ — about 4 atoms in every 10,000 decay each year.' },
    { label: 'Carbon 14 converts', formula: 'T_{1/2} = 5730 \\times 3.15576 \\times 10^{7}\\ \\text{s} = 1.80825048 \\times 10^{11}\\ \\text{s}', explanation: 'The 5730-year clock is 3.58 times longer than the radium clock — carbon outwaits radium.' },
    { label: 'The carbon constant', formula: '\\lambda = \\frac{\\ln 2}{T_{1/2}} = \\frac{0.69314718056}{1.80825048 \\times 10^{11}} = 3.83330 \\times 10^{-12}\\ \\text{s}^{-1}', explanation: 'The fresh division lands at 3.8332476×10⁻¹² per second; the ch.6 register print 3.83330×10⁻¹² is carried exactly as shipped — the carry convention the book set in chapter six.' },
  ], result: '$\\lambda = \\ln 2/T_{1/2}$ recomputed for both clocks — Ra-226 ships 1.37278×10⁻¹¹ s⁻¹ and C-14 ships 3.83330×10⁻¹² s⁻¹, carried from ch.6' },
  { kind: 'para', text: 'Three worked re-readings follow, one per middle station. Each is short on purpose. The point is not new difficulty; the point is the re-reading habit — the same move the engine makes, done by hand, so the spine table stops being a poster and becomes a skill.' },
  { kind: 'example', title: 'Re-pricing one photon, both faces at once', steps: [
    'Sol. Split the price from the momentum.',
    'Take the price list: hc = 1239.841984 eV·nm, the photon-station register.',
    'Now, divide: E = 1239.841984 ÷ 500 = 2.479683968664005 eV, which ships as 2.479684 eV.',
    'Now, the momentum face: p = h/λ = 1.32521403×10⁻²⁷ kg·m/s — the same photon priced in motion.',
    'So, the ledger check: the photoelectric side pays 2.479684 eV and the momentum side carries 1.32521403×10⁻²⁷ kg·m/s — one register, two faces.',
    'Check the pairing: this is exactly the 8.1 ledger entry for the 500 nm photon, re-read here as a spine price.',
    'Hence E(500 nm) = 2.479684 eV with p = 1.32521403×10⁻²⁷ kg·m/s riding beside it.',
  ], answer: 'E(500 nm) = 2.479684 eV; the same photon carries p = 1.32521403×10⁻²⁷ kg·m/s — the 8.1 ledger entry re-read' },
  { kind: 'example', title: 'The DG wave at 48 volts, bar and all', steps: [
    'Sol. Split the ladder from the bar.',
    'Take the wave ladder: λ(Å) = 12.264260/√V, the matter-wave register.',
    'Now, the root: √48 = 6.928203230275509.',
    'Now, the division: 12.264260 ÷ 6.928203230275509 = 1.770193404256386 Å, shipping as 1.770193 Å.',
    'So, the bar: the Bragg-plane register holds 2d = 1.82 Å, and 1.770193 sits under it, so the first order survives.',
    'Check the neighbor rung: at 44 V the wave ran 1.848907 Å, past the bar — no first order, and the detector stayed quiet.',
    'Hence λ(48 V) = 1.770193 Å, under the bar — the rung the 50-degree detector caught.',
  ], answer: 'λ(48 V) = 1.770193 Å, under the Bragg bar 2d = 1.82 Å; at 44 V the wave ran 1.848907 Å and no first order came' },
  { kind: 'example', title: 'One thermal coin, two shelves', steps: [
    'Sol. Split the coin from its two prices.',
    'Take the pieces: k_B = 1.380649×10⁻²³ J/K, T = 300 K, e = 1.602176634×10⁻¹⁹ C.',
    'Now, the energy shelf: k_B·T = 4.141947×10⁻²¹ J, which chapter five priced as kT = 0.025852 eV.',
    'Now, the voltage shelf: divide by e and the same coin reads 25.851999786435535 mV, shipping as V_T = 25.852 mV.',
    'So, the double price: one number served chapter five as the thermal energy and chapter seven as the diode thermal voltage.',
    'Check the spine: this is the device-station register, and it is the same register the map door four hands you.',
    'Hence V_T = 25.852 mV at 300 K — one coin, two shelves, one register.',
  ], answer: 'k_B·T = 4.141947×10⁻²¹ J = 0.025852 eV = V_T 25.852 mV — the same register on two shelves' },
  { kind: 'formula', name: 'The Wien rule', latex: '\\lambda_{\\max} T = b = 2.897771955 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}', note: 'The crisis station: the Sun at 5778 K peaks at 501.518 nm; your 300 K skin at 9.66 µm; a 966 K oven at 3.00 µm.' },
  { kind: 'formula', name: 'The photon price', latex: 'E = \\frac{hc}{\\lambda}, \\qquad hc = 1239.841984\\ \\text{eV}\\cdot\\text{nm}', note: '500 nm pays 2.479684 eV; 121.57 nm pays 10.198585 eV; the momentum face rides as p = h/λ.' },
  { kind: 'formula', name: 'The matter-wave ladder', latex: '\\lambda(\\text{Å}) = \\frac{12.264260}{\\sqrt{V}}', note: '48 V gives 1.770193 Å under the Bragg bar 2d = 1.82 Å; λ = 1 Å at 150.412 V.' },
  { kind: 'formula', name: 'The decay clock', latex: '\\lambda = \\frac{\\ln 2}{T_{1/2}}', note: 'Ra-226 (1600 y): 1.37278×10⁻¹¹ s⁻¹; C-14 (5730 y): 3.83330×10⁻¹² s⁻¹ — both recomputed in the derivation above.' },
  { kind: 'formula', name: 'The Bohr ground rung', latex: 'E_1 = R_\\infty hc = 13.605693\\ \\text{eV}', note: 'The atom station: Lyman-alpha 121.57 nm pays 10.198585 eV; Balmer-alpha 656.47 nm (vacuum) pays 1.888650 eV.' },
  { kind: 'equation', latex: '\\lambda_{\\max} T = b, \\qquad E = \\frac{hc}{\\lambda}, \\qquad \\lambda = \\frac{12.264260}{\\sqrt{V}}, \\qquad \\lambda = \\frac{\\ln 2}{T_{1/2}}', note: 'The four spine laws in one line: the crisis, the photon, the wave, the clock. Every constant is already pinned; the close only re-reads them.' },
  { kind: 'heading', text: 'How to Walk a Door Next' },
  { kind: 'para', text: 'A named door wants a walking plan, and the plan is small. Pick one door. Fetch its deep book from the library shelf — quantum-mechanics, atomic-physics, nuclear-physics or solid-state-physics, whichever pulled at you during the map. Read its first chapter with this book still fresh in your hands. The ground floor you built is the entrance hall of the deep book: the registers you can recite become the boarding passes that let the new pages make sense on day one.' },
  { kind: 'para', text: 'The exam plan is even smaller, and it fits on the spine table. Drill the ground-floor numbers until they come cold. Keep the two-faces habit: for every setup you meet, name the face it shows and the register that prices it. Match exam units to doors honestly — by unit name, never by remembered percentages. And when a question reaches past the ground floor, say so: that is not failure, that is the door naming its deep water, exactly as the limits section taught.' },
  { kind: 'list', marker: 'roman', items: [
    'pick one door and fetch its deep book: quantum-mechanics, atomic-physics, nuclear-physics or solid-state-physics',
    'read the deep book first chapter with this book ground floor fresh — the spine table is your boarding pass',
    'carry the taste registers from the map: box E₁ = 0.376030 eV, the 21 cm line at 21.106114 cm, the box photon at 1099.06 nm, Fe-56 modeled at 8.807105 against 8.7904 measured',
    'drill the ground-floor numbers cold: seven stations, seven numbers, one table',
    'price yourself honestly against the units by name — JEE Main and NEET titles, no invented percentages',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The exam register, read honestly', text: 'JEE Main prices this book in four named units: Dual Nature of Radiation and Matter (the photon and wave stations), Atoms (the atom station), Nuclei (the nucleus station) and Electronic Devices (the device station). NEET prices the matching units and asks atomic-spectra and nuclei questions from its own bank. Board papers walk the same ground floor. JEE Advanced, GATE physics and CSIR-NET reach into the quantum-mechanics deep. No percentages are quoted here, because none were priced by this book — the honest register is the unit names and the pinned numbers.' },
  { kind: 'callout', tone: 'insight', title: 'What the close buys you', text: 'A book close is not a verdict; it is a packing list. You now hold seven stations, four doors, two faces, one grammar, one map and one table that fits on a postcard. The exams will ask for the ground floors, and the deep books will ask for the doors — and you have walked both addresses. Confidence at revision time is not feeling ready for anything; it is knowing exactly what you hold and exactly what waits next. That is what this lesson packed.' },
  { kind: 'para', text: 'So the walk home ends where it began, with the rooms you built. One world, described twice — as waves and as particles — held together by one grammar, opened through four doors, and named honestly at the end. The doors stand open on the library shelf. The next book you open through any one of them starts on a floor you already own. Take the table with you, keep the two faces honest, and enjoy the deep water: it was always the destination.' },
  { kind: 'terms', items: [
    { term: 'Arc rail', def: 'The seven-station walk of the whole book: crisis, photon, atom, X ray, wave, nucleus, device — each station carrying its one pinned number.' },
    { term: 'Register', def: 'A number the book already computed and shipped, re-quoted exactly — never rounded differently, never invented.' },
    { term: 'Exam register', def: 'The named examinations that price a door, stated by unit title with no invented percentages.' },
    { term: 'Ground floor', def: 'The school-exam depth this book built: the registers JEE Main and NEET price directly.' },
    { term: 'Deep water', def: 'The formal depth each door waits with past the ground floor: Schrödinger, fine structure, the shell model, band theory.' },
    { term: 'Honest limit', def: 'A named deferral: the survey says what it did not do and names the deep book that owns it.' },
    { term: 'Book close', def: 'The final lesson of a survey: it re-reads the arc, names the doors, admits the limits — and invents nothing.' },
    { term: 'Taste register', def: 'One worked number from a deep door, priced in 8.3, that serves as a boarding pass to the deep book.' },
  ] },
]
/* ------------------------------------------------------------------ */
/* m8D blocks D — the quiz (pinned key [0,4,1,2,1]) + the exercises    */
/* ------------------------------------------------------------------ */
const m8DblocksD: Block[] = [
  { kind: 'quiz', title: 'Self-check — the doors, named', items: [
    {
      q: 'The Wien register b = 2.897771955×10⁻³ m·K anchors which station of the arc rail?',
      options: [
        'the blackbody crisis station: hotter bodies glow at shorter wavelengths',
        'the device station: it sets the thermal voltage of a diode',
        'the wave station: it converts accelerating volts into angstroms',
        'the nuclear station: it turns a half life into a decay constant',
        'the photon station: it turns a wavelength into an energy price',
      ],
      answer: 0,
      explain: 'b is the Wien displacement constant, pinned at the crisis station of ch.1 and re-read on the rail with the Sun peak at 501.518 nm. Option 1 confuses the device station, whose register is V_T = 25.852 mV from k_B·T/e; option 2 confuses the wave ladder 12.264260/√V from ch.5; option 3 confuses the decay law λ = ln2/T½ from ch.6; option 4 confuses the photon price list hc = 1239.841984 eV·nm from ch.2. Each distractor is a real register — it just lives at a different station.',
    },
    {
      q: 'Re-reading the Balmer census from R_H = 1.0967758×10⁷ per m, the reddest vacuum line ships at which wavelength?',
      options: [
        '121.57 nm — the Lyman-alpha ultraviolet rung',
        '410.29 nm — the Balmer delta rung',
        '434.17 nm — the Balmer gamma rung',
        '486.27 nm — the Balmer beta rung',
        '656.47 nm in vacuum, named as 656.28 nm in air',
      ],
      answer: 4,
      explain: 'Balmer-alpha is the n = 3 to n = 2 jump: 1/(R_H·(1/4 − 1/9)) gives 656.4696 nm in vacuum, shipped as 656.47, with the air value 656.28 named honestly beside it. Option 0 is the Lyman-alpha line at 121.57 nm, a different series entirely; options 1, 2 and 3 are the younger Balmer rungs at 410.29, 434.17 and 486.27 nm — true census entries, but none of them is the reddest one.',
    },
    {
      q: 'The Davisson-Germer wave register at 48 volts re-reads the electron wavelength as which value?',
      options: [
        '1.848907 Å — the 44 volt rung that missed the bar',
        '1.770193 Å, which sits under the Bragg bar 2d = 1.82 Å',
        '12.264260 Å — the one volt rung',
        '1.001373 Å — the 150 volt rung',
        '0.387830 Å — the 1000 volt rung',
      ],
      answer: 1,
      explain: 'The ladder divides 12.264260 by √48 = 6.928203230275509, landing at 1.770193404256386 Å — shipped as 1.770193 Å, under the 1.82 Å bar, which is why the first order lived. Option 0 quotes the 44 volt rung at 1.848907 Å, which overshot the bar and caught nothing; options 2, 3 and 4 are honest ladder rungs at 1, 150 and 1000 volts, but none is the 48 volt DG register that the 50-degree detector watched.',
    },
    {
      q: 'Which pinned register belongs to the device station of the arc rail?',
      options: [
        'the Ni-62 peak at 8.7946 MeV per nucleon',
        'the 50 kV cutoff at 24.796840 pm',
        'V_T = 25.852 mV, the thermal voltage at 300 K',
        'the Ra-226 decay constant 1.37278×10⁻¹¹ per second',
        'the Bohr ground energy 13.605693 eV',
      ],
      answer: 2,
      explain: 'The device station keeps the ch.7 registers: Si 1.12 eV and Ge 0.72 eV gaps, n_i(Si) = 1.0×10¹⁰ per cm³, and V_T = 25.852 mV from k_B·300/e. Option 0 is the nucleus-station binding peak; option 1 is the X-ray-station Duane-Hunt limit; option 3 is the nucleus-station decay clock; option 4 is the atom-station ground rung. Only V_T lives on the device shelf.',
    },
    {
      q: 'What do the book close honest limits admit, door by door?',
      options: [
        'that the four deep doors are locked to every student',
        'the deep water each door still holds: no Schrödinger solved, no fine structure derived, no shell model built, no band theory derived',
        'that the pinned registers will be re-measured next year',
        'that only the device door carries any exam marks',
        'that the two faces of light were a naming mistake',
      ],
      answer: 1,
      explain: 'The limits section names one deferral per door: door one never solved the Schrödinger equation, door two never derived fine structure (α = 7.2973525693×10⁻³ named, not derived), door three named the magic numbers but built no shell model, door four priced the gap ladder without deriving bands from crystal potentials. Option 0 invents locks that no library shelf has; option 2 invents drift in engine-verified registers; option 3 denies the four priced units; option 4 denies the experiments the ledger cites.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — walking the doors home', sets: [
    { level: 'L1', questions: [
      {
        q: 'Say what the arc rail holds: name the seven stations in order, one pinned number each, in your own words.',
        solution: [
          'Sol. Split the walk from the numbers.',
          'Take the walk: crisis, photon, atom, X ray, wave, nucleus, device — chapters one through seven, left to right.',
          'Now, the crisis rides Wien: b = 2.897771955×10⁻³ m·K, with the Sun peaking at 501.518 nm.',
          'Now, the photon rides hc = 1239.841984 eV·nm; the atom rides E₁ = 13.605693 eV.',
          'Now, the X ray rides λmin(50 kV) = 24.796840 pm; the wave rides 1.770193 Å at 48 V.',
          'Now, the nucleus rides the Ra-226 clock 1.37278×10⁻¹¹ per second; the device rides V_T = 25.852 mV.',
          'Check the rule: every entry is a re-reading of a shipped register — none invented at the close.',
          'Hence the rail holds seven stations with one pinned number each, and the spine table is the revision sheet.',
        ],
        answer: 'crisis, photon, atom, X ray, wave, nucleus, device — anchored by b = 2.897771955×10⁻³ m·K, hc = 1239.841984 eV·nm, E₁ = 13.605693 eV, λmin = 24.796840 pm, 1.770193 Å at 48 V, λ(Ra-226) = 1.37278×10⁻¹¹ s⁻¹ and V_T = 25.852 mV',
      },
      {
        q: 'Name the four honest limits of the survey, door by door, and say why a named limit beats a hidden one.',
        solution: [
          'Sol. Split the four doors from the confession.',
          'Take door one: no Schrödinger equation was solved — the ledger and the bound shipped, the formalism did not.',
          'Now, door two: fine structure was never derived; α = 7.2973525693×10⁻³ was named on the nameplate, not derived.',
          'Now, door three: the magic numbers 2, 8, 20, 28, 50, 82, 126 were named, but no shell model was built.',
          'Now, door four: the gap ladder was priced, but bands were never derived from crystal potentials.',
          'So, the defense: each deferral names its deep book, so the gap works as a map instead of a trap.',
          'Hence the four limits are Schrödinger, fine structure, the shell model and band theory — all named, none hidden.',
        ],
        answer: 'door one: no Schrödinger solved; door two: no fine-structure derivation (α named); door three: no shell model (magic numbers named); door four: no band theory from crystal potentials — named limits, never hidden ones',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Re-price the 500 nm photon from the spine: use E = hc/λ with hc = 1239.841984 eV·nm and ship the six-digit register, then name its momentum face.',
        solution: [
          'Sol. Split the constant from the division.',
          'Take the price list: hc = 1239.841984 eV·nm, pinned in chapters two and five.',
          'Now, divide: E = 1239.841984 ÷ 500 = 2.479683968664005 eV.',
          'Now, ship the register: six decimal places give 2.479684 eV.',
          'So, the momentum face: p = h/λ = 1.32521403×10⁻²⁷ kg·m/s — the same photon priced in motion.',
          'Check the ledger: this is the 8.1 entry for the particle face of the 500 nm photon.',
          'Hence E(500 nm) = 2.479684 eV, with p = 1.32521403×10⁻²⁷ kg·m/s riding beside it.',
        ],
        answer: 'E(500 nm) = 2.479684 eV (register); momentum face p = 1.32521403×10⁻²⁷ kg·m/s',
      },
      {
        q: 'Compute the X-ray cutoff for a 50 kV tube from the spine constant and ship the picometer register.',
        solution: [
          'Sol. Split the rule from the arithmetic.',
          'Take the Duane-Hunt rule: the continuous limit is λmin = hc/(eV), and in the eV·nm shortcut λmin(nm) = 1239.841984 ÷ 50000.',
          'Now, divide: 1239.841984 ÷ 50000 = 0.02479683968664005 nm.',
          'Now, convert: ×1000 gives 24.79683968664005 pm, and the register ships 24.796840 pm.',
          'Check the shape: halve the tube voltage and the cutoff doubles — the limit is a price tag, not a spectral line.',
          'Hence λmin(50 kV) = 24.796840 pm, the ch.4 continuous-limit register re-read.',
        ],
        answer: 'λmin(50 kV) = 1239.841984 ÷ 50000 = 24.796840 pm (the ch.4 register)',
      },
      {
        q: 'exam-style (JEE Main register): Compute the Davisson-Germer wave at 48 volts from the ladder, ship the register, and say why the first order survives while the 44 volt rung caught nothing.',
        solution: [
          'Sol. Split the ladder from the bar.',
          'Take the wave ladder: λ(Å) = 12.264260/√V, the ch.5 register.',
          'Now, the root: √48 = 6.928203230275509.',
          'Now, the division: 12.264260 ÷ 6.928203230275509 = 1.770193404256386 Å, shipping as 1.770193 Å.',
          'So, the bar: the Bragg-plane register holds 2d = 1.82 Å, and 1.770193 sits under it — the first order survives.',
          'Check the neighbor: at 44 V the wave ran 1.848907 Å, past the bar, so no first order came and the detector stayed quiet.',
          'Hence λ(48 V) = 1.770193 Å, under the bar — the rung the 50-degree detector caught.',
        ],
        answer: 'λ(48 V) = 12.264260 ÷ √48 = 1.770193 Å, under the bar 2d = 1.82 Å; the 44 V rung at 1.848907 Å passed it and caught nothing',
        figures: [{ svg: m8DSolDG(), caption: 'The 48 volt wave, step by step: the ladder division lands at 1.770193 Å, under the Bragg bar 2d = 1.82 Å, while the 44 volt rung at 1.848907 Å missed it.' }],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Walk the Wien rule for the Sun: compute the peak wavelength at 5778 K and ship the nanometer register, then place your 300 K skin beside it.',
        solution: [
          'Sol. Split the constant from the temperature.',
          'Take the crisis constant: b = 2.897771955×10⁻³ m·K, the ch.1 register.',
          'Now, divide: λmax = b ÷ T = 2.897771955×10⁻³ ÷ 5778 = 5.0151816458982347×10⁻⁷ m.',
          'Now, convert: ×10⁹ gives 501.51816458982347 nm, shipping as 501.518 nm.',
          'So, the meaning: the Sun pours most of its light near 501.518 nm — green-yellow, right where your eyes are tuned.',
          'Check the neighbor: your 300 K skin peaks at 9.66 µm and a 966 K oven at 3.00 µm — hotter, shorter.',
          'Hence λmax(5778 K) = 501.518 nm, the crisis station re-read.',
        ],
        answer: 'λmax = b ÷ T = 501.51816458982347 nm → ship 501.518 nm; the 300 K skin peak sits far away at 9.66 µm',
        figures: [{ svg: m8DSolWien(), caption: 'The Wien walk, step by step: the crisis constant divided by the Sun temperature lands at 501.518 nm; the skin and oven peaks sit far into the infrared.' }],
      },
      {
        q: 'exam-style (NEET register): From R∞ = 1.0973731568539×10⁷ per m, compute the Bohr ground energy, ship the register, and name the Lyman-alpha price that hangs from it.',
        solution: [
          'Sol. Split the product from the register.',
          'Take the pieces: R∞ = 1.0973731568539×10⁷ per m and hc = 1.9864458571×10⁻²⁵ J·m.',
          'Now, multiply: R∞·hc = 2.1798724×10⁻¹⁸ J — the energy of the ground rung.',
          'Now, convert: divide by e = 1.602176634×10⁻¹⁹ C to get 13.605693123464132 eV, shipping as 13.605693 eV.',
          'So, the price that hangs from it: Lyman-alpha at 121.57 nm pays 10.198585 eV of the same ladder.',
          'Check the station: this is the atom-station register from ch.3, re-read on the rail.',
          'Hence E₁ = R∞hc = 13.605693 eV, with the Lyman-alpha price 10.198585 eV riding the same ladder.',
        ],
        answer: 'E₁ = R∞hc = 2.1798724×10⁻¹⁸ J ÷ e = 13.605693 eV (the atom-station register); Lyman-alpha 121.57 nm pays 10.198585 eV',
      },
      {
        q: 'The Ni-62 peak: say what 8.7946 MeV per nucleon names, why the binding curve climbs to it and sags past it, and where Fe-56 sits.',
        solution: [
          'Sol. Split the peak from the valley.',
          'Take the register: Ni-62 binds at 8.7946 MeV per nucleon, the top of the binding-energy curve from ch.6.',
          'Now, the climb: light nuclei gain binding by fusing — few nucleons pay much surface rent, so B/A rises toward the peak.',
          'Now, the sag: heavy nuclei pay Coulomb rent — proton after proton repels, so B/A falls away from the peak.',
          'So, the shoulder: Fe-56 sits just beside the peak, which is why stellar fusion stops at iron.',
          'Check the honesty: the liquid-drop walk gave 8.807105 against a measured 8.7904 — the 0.0167 gap is named, not hidden.',
          'Hence 8.7946 MeV per nucleon is the Ni-62 peak register: the curve climbs to it, sags past it, and Fe-56 rests on the shoulder.',
        ],
        answer: 'Ni-62 binds at 8.7946 MeV/n — the B/A peak; fusion lifts light nuclei toward it, Coulomb rent sags the heavy side, and Fe-56 sits on the shoulder',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'Recite the magic-number list from the nuclear door and say what closing a shell does for stability.',
        solution: [
          'Sol. Split the list from the meaning.',
          'Take the list: 2, 8, 20, 28, 50, 82, 126 — the ch.6 nuclear census.',
          'Now, the meaning: at each magic count of protons or neutrons a shell closes, and the nucleus sits extra stable.',
          'Now, the evidence shape: nuclei at magic counts are unusually abundant and slow to excite — the census is measured, not guessed.',
          'Check the reach: helium-4 at 2, oxygen-16 at 8 and calcium-40 at 20 all lead their neighborhoods in stability.',
          'Hence the magic numbers are 2, 8, 20, 28, 50, 82 and 126, and a closed shell buys a stability bump no liquid-drop term predicts.',
        ],
        answer: '2, 8, 20, 28, 50, 82, 126 — closed shells, each buying a measured stability bump',
      },
      {
        q: 'The C-14 clock: from T½ = 5730 y, recompute the decay constant and ship the ch.6 register print.',
        solution: [
          'Sol. Split the half life from the constant.',
          'Take the year: one Julian year is 365.25 × 86400 = 3.15576×10⁷ s.',
          'Now, convert: T½ = 5730 × 3.15576×10⁷ = 1.80825048×10¹¹ s.',
          'Now, the law: λ = ln 2 ÷ T½ = 0.69314718056 ÷ 1.80825048×10¹¹ = 3.8332476×10⁻¹² per second.',
          'So, the register: ch.6 ships the print as 3.83330×10⁻¹² s⁻¹ — carry it exactly as shipped.',
          'Check the sister clock: Ra-226 at 1600 y gives 1.37278×10⁻¹¹ s⁻¹; carbon outwaits radium about 3.6 to 1.',
          'Hence λ(C-14) = 3.83330×10⁻¹² per second (register print), fresh from λ = ln2/T½.',
        ],
        answer: 'λ(C-14) = ln2 ÷ (5730 × 3.15576×10⁷ s) = 3.83330×10⁻¹² s⁻¹ (the ch.6 register print; fresh division 3.8332476×10⁻¹²)',
        figures: [{ svg: m8DSolHalf(), caption: 'Two clocks, one law: the half lives convert through the 3.15576×10⁷ s Julian year, and the longer clock lands on the smaller decay constant.' }],
      },
      {
        q: 'exam-style (board register): Show that V_T = k_B·T/e at 300 K lands on the 25.852 mV device register, and name where ch.5 priced the same coin.',
        solution: [
          'Sol. Split the product from the millivolts.',
          'Take the pieces: k_B = 1.380649×10⁻²³ J/K, T = 300 K, e = 1.602176634×10⁻¹⁹ C.',
          'Now, multiply: k_B·T = 4.141947×10⁻²¹ J — the thermal coin chapter five named kT = 0.025852 eV.',
          'Now, divide by e: 4.141947×10⁻²¹ ÷ 1.602176634×10⁻¹⁹ = 0.025851999786435535 V, which is 25.851999786435535 mV.',
          'So, the register: ship 25.852 mV, the ch.7 diode register.',
          'Check the double price: the same number served ch.5 as kT = 0.025852 eV — one coin, two shelves.',
          'Hence V_T = k_B·T/e = 25.852 mV at 300 K, the device-station register.',
        ],
        answer: 'V_T = (1.380649×10⁻²³ × 300) ÷ (1.602176634×10⁻¹⁹) = 25.852 mV — the same thermal coin ch.5 priced as kT = 0.025852 eV',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): Match each JEE Main unit to its door and one pinned number: Dual Nature of Radiation and Matter, Atoms, Nuclei, Electronic Devices.',
        solution: [
          'Sol. Split the four units from the four doors.',
          'Take the first: Dual Nature of Radiation and Matter prices the photon and wave stations — hc = 1239.841984 eV·nm and the ladder 12.264260/√V.',
          'Now, Atoms prices the atom station — E₁ = 13.605693 eV and the Balmer census 656.47, 486.27, 434.17, 410.29 nm.',
          'Now, Nuclei prices the nucleus station — the decay clocks 1.37278×10⁻¹¹ and 3.83330×10⁻¹² per second and the Ni-62 peak 8.7946 MeV/n.',
          'Now, Electronic Devices prices the device station — Si 1.12 eV, Ge 0.72 eV, n_i = 1.0×10¹⁰ per cm³, V_T = 25.852 mV.',
          'Check the depth: all four sit on ground floors this book built, and door one alone prices deep (JEE Advanced, GATE physics, CSIR-NET).',
          'Hence the four units seat one per door, each with its pinned ground-floor numbers.',
        ],
        answer: 'Dual Nature → photon and wave stations (hc = 1239.841984 eV·nm, 12.264260/√V); Atoms → E₁ and the Balmer census; Nuclei → the decay clocks and the Ni-62 peak; Electronic Devices → the gap ladder and V_T = 25.852 mV',
      },
      {
        q: 'exam-style (NEET register): The two-faces habit: for each setup — photoelectric effect, double-slit interference, a cathode-ray track, DG nickel diffraction — name the face shown and the register that prices it.',
        solution: [
          'Sol. Split the four setups from their faces.',
          'Take light first: the photoelectric effect shows the particle face — 500 nm light pays 2.479684 eV a quantum at a time.',
          'Now, light again: double-slit interference shows the wave face — fringes, not hits, when nobody asks which slit.',
          'Now, matter first: the cathode-ray track shows the particle face — a charged particle bending in a field.',
          'Now, matter again: DG nickel diffraction shows the wave face — 1.770193 Å at 48 V, a wavelength doing a wave job.',
          'Check the grammar: no single setup shows both faces — the 8.2 bound V² + D² ≤ 1 keeps the ledger honest.',
          'Hence each setup shows one face, priced by a register this book already shipped.',
        ],
        answer: 'photoelectric = particle (2.479684 eV at 500 nm); interference = wave; cathode track = particle; DG 48 V = wave (1.770193 Å) — one face per setup, the 8.2 grammar',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Assemble the arc-spine table from memory: seven rows of station, chapter, pinned number, exam unit. Then check row by row against the lesson table and correct what memory bent.',
        solution: [
          'Sol. Split the recall from the check.',
          'Take the skeleton: seven stations in chapter order, one number each, one unit where the exams price it.',
          'Now, write the rows: crisis (ch.1) 501.518 nm; photon (ch.2) hc = 1239.841984 eV·nm; atom (ch.3) E₁ = 13.605693 eV; X ray (ch.4) 24.796840 pm.',
          'Now, finish the rows: wave (ch.5) 1.770193 Å at 48 V; nucleus (ch.6) 1.37278×10⁻¹¹ per second; device (ch.7) V_T = 25.852 mV.',
          'Now, seat the units: Dual Nature carries the photon and wave stations, Atoms the atom station, Nuclei the nucleus station, Electronic Devices the device station.',
          'Check the digits: compare each row with the lesson table; a bent digit is a re-learn, not a shame.',
          'Hence the table rebuilds in seven rows, and the checking turn turns memory into a register.',
        ],
        answer: 'crisis 501.518 nm; photon hc = 1239.841984 eV·nm; atom E₁ = 13.605693 eV; X ray 24.796840 pm; wave 1.770193 Å at 48 V; nucleus λ(Ra-226) = 1.37278×10⁻¹¹ s⁻¹; device V_T = 25.852 mV — with the four units seated on their stations',
      },
      {
        q: 'Argue the survey limits from what each door owns: for each of the four doors, name one ground-floor price and one deferral, and defend the deferral as honest.',
        solution: [
          'Sol. Split the four doors from the defense.',
          'Take door one: priced — the bound V² + D² ≤ 1 with D = 0.6 forcing V ≤ 0.8 exact; deferred — the Schrödinger equation, never solved here.',
          'Now, door two: priced — E₁ = 13.605693 eV and the series census; deferred — fine structure, with α = 7.2973525693×10⁻³ named but not derived.',
          'Now, door three: priced — the decay clocks and the Ni-62 peak 8.7946 MeV/n; deferred — the shell model, with the magic numbers named.',
          'Now, door four: priced — Si 1.12 eV, Ge 0.72 eV, V_T = 25.852 mV; deferred — band theory from crystal potentials.',
          'Check the defense: every deferral names its deep book, and every priced number is engine-verified — named limits, never hidden ones.',
          'Hence the survey is honest exactly because each deferral has a name and each price has a register.',
        ],
        answer: 'door one: the bound priced, Schrödinger deferred; door two: E₁ priced, fine structure deferred (α named); door three: decay clocks priced, shell model deferred (magic numbers named); door four: gap ladder priced, band theory deferred — every deferral named, every price verified',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
const lessonMod8D: Lesson = {
  id: 'mod-the-doors-named',
  number: '8.4',
  title: 'The Doors Named',
  concepts: ['the arc rail', 'registers and re-reading', 'the four deep doors', 'exam registers', 'honest limits', 'the book close'],
  objectives: [
    'walk the arc rail and recite one pinned number per station',
    'recompute the spine prices: 2.479684 eV at 500 nm, 24.796840 pm at 50 kV, 1.770193 Å at 48 V, 501.518 nm at 5778 K, 3.83330×10⁻¹² s⁻¹ for C-14',
    'match each JEE Main and NEET unit to its door and its ground-floor numbers',
    'state the four honest limits and defend each deferral as named, not hidden',
    'name the next steps: the deep books, the taste registers, the revision sheet',
  ],
  prerequisites: ['mod-the-deep-map', 'mod-special-purpose-diodes'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [...m8DblocksA, ...m8DblocksB, ...m8DblocksC, ...m8DblocksD],
}

export { lessonMod8D }

export const chapter8: Chapter = {
  number: 8,
  slug: 'the-modern-synthesis',
  title: 'The Modern Synthesis',
  summary:
    'The survey\u2019s consolidation chapter: the wave-particle duality ledger read as the double experiment register \u2014 photoelectric beside interference; the complementarity reading; and the map of the deep books \u2014 quantum mechanics, atomic, nuclear, solid-state \u2014 with their registers named as doors ahead.',
  status: 'complete',
  lessons: [lessonMod8A, lessonMod8B, lessonMod8C, lessonMod8D],
}

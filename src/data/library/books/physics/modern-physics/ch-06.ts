import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 6 "The Nucleus at First Pass"
 * (whole-chapter 5-of-5: EXAM-GAP LANE RUN 66, 2027-01-02 - the ALL-SUBJECTS
 * rotation slot 9's physics visit continued under the v9.11 whole-book
 * cadence; the lane's own book advances from ch.5, RUN 65). Seats B (6.2),
 * C (6.3), D (6.4) and E (6.5) landed whole on wave 1; seat A (6.1) died
 * empty once and landed whole on the smaller-spec retry per the run-56..65
 * empty-twice ladder. Every number pinned by pin_check_mod6.py (188/188
 * GREEN pre-prose) from CODATA-2018 + the AME2020 atomic-mass register
 * (1 u = 931.49410242 MeV; mH-1 atom 1.007825031898 u; neutron
 * 1.00866491595 u; the Fe-56 ledger 26 mH + 30 mn = 56.463399 u vs
 * 55.93493633 u, delta = 0.528462 u): the binding ledger (deuteron
 * 2.224566 MeV, 1.112283 per nucleon; He-4 28.2956 MeV, 7.0739 per
 * nucleon; C-12 92.1617, N-14 104.6598, O-16 127.6193; Fe-56 492.2537,
 * 8.7904 per nucleon; Fe-58 8.7923; Ni-62 545.2612, 8.7946 per nucleon -
 * the TRUE peak, +0.0042 over Fe-56; U-238 1801.69 MeV, 7.5701 per
 * nucleon; Ra-226 7.6625); the radioactivity register (Ra-226 lambda
 * 1.37278e-11 per s at 1600 y, 1 g -> 3.65658e10 Bq vs Ci 3.7e10, the
 * -1.1749 percent gap named; C-14 lambda 3.83330e-12 per s at 5730 y,
 * pure C-14 1.64939e11 Bq/g, living-carbon engine 0.23078 Bq/g vs the
 * 0.226 standard, the -2.077 percent gap named, ages 5730/11460/5752.9/
 * 22920 y; I-131 lambda 9.99668e-7 at 8.0252 d, 24 d -> 0.12582, 48 d ->
 * 0.01583; Co-60 4.16673e-9 at 5.2714 y; U-238 4.91589e-18 at 4.468e9 y;
 * U-235 3.11996e-17 at 7.04e8 y, ratio 6.3432; the ladder
 * 0.5/0.25/0.125/0.0625; e^-1 = 0.36787944); the fission ledger (the
 * Ba-141/Kr-92 channel delta 0.18603287 u -> PROMPT 173.2927 MeV, the
 * ~170 MeV WNA register, the ~26.7 MeV cascade carry, the canonical
 * ~200 MeV total = 3.204353268e-11 J, 0.734293 per nucleon; 1 g ->
 * 2.562123e21 fissions -> 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh =
 * 2736.89 kg of coal at 30 MJ/kg; 2.43 prompt neutrons; the 0.66 percent
 * delayed fraction); the fusion ledger (4 H -> He-4: delta 0.0286968735 u
 * -> 26.7309 MeV, 6.6827 per nucleon; D-T 17.5886 MeV, 3.5177 per
 * nucleon; 9.1016x over fission; the Sun 4.27925e9 kg/s, 10.309 Gyr; the
 * D-T barrier 0.444126 MeV at 3.24258 fm vs solar kT 1.35387 keV, the
 * 0.003049 tunneling honesty; NIF 2022 gain 3.15/2.05 = 1.5366); the
 * size ledger (R = 1.2 A^(1/3) fm: 27 -> 3.6 exactly, 56 -> 4.59103,
 * 208 -> 7.10999, 238 -> 7.43659; density 2.29412e17 kg/m^3
 * A-independent, the teaspoon 1.14706e12 kg, 2.02304e13 x lead; the 1911
 * bound 41.3626 fm, 5.9244x the true Au radius; hbar-c = 197.3269804
 * MeV.fm, the 200-MeV electron probe 0.986635 fm).
 * Lessons: 6.1 'Nuclear Arithmetic' (mod-nuclear-arithmetic, 6,544w, key
 * [3,4,0,3,1]); 6.2 'The Mass Defect' (mod-mass-defect, 6,896w, key
 * [4,2,3,1,3]); 6.3 'Radioactivity's Law' (mod-radioactivity-law, 6,746w,
 * key [3,0,4,4,2]); 6.4 'Fission and Fusion Previewed'
 * (mod-fission-fusion-previewed, 8,091w, key [3,2,1,4,1]); 6.5 'Size of
 * Nuclei' (mod-size-of-nuclei, 7,282w, key [2,1,4,0,2]).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the AME2020 register, the CODATA constants and the
 * WNA registers are cited facts (provenance: codata-2018,
 * ame2020-atomic-masses, wna-physics-of-nuclear-energy,
 * openstax-up3-matter-waves, jee-main-2026-syllabus, neet-2026-syllabus,
 * mod-ch06-ground).
 */
/**
 * SEAT A — lesson 6.1 "Nuclear Arithmetic" (id mod-nuclear-arithmetic, export
 * lessonMod6A). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to
 * assemble into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/
 * GROUND.md (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch06-wip/v-mod6A.ts (93/93 GREEN) — the
 * engine wins over prose. The SEAT A register: the Z·A·N ledger N = A − Z
 * (U-238 → 146, U-235 → 143, C-14 → 8, Fe-56 → 30; a neutral atom carries Z
 * electrons, U: 92); the isotope ladder ¹H/²H/³H (1.007825031898 /
 * 2.01410177812 / 3.01604928199 u) and ¹²C/¹³C/¹⁴C (12 exactly /
 * 13.00335483507 / 14.0032419884 u), one neutron adding 1.006276746222 u to
 * ¹H; the A = 40 isobar trio ⁴⁰Ar 39.9623831225 < ⁴⁰Ca 39.962590863 < ⁴⁰K
 * 39.963998166 u with the K−Ar gap 0.0016150435 u (K-40 heaviest — why it
 * decays), the Ca−Ar gap 0.0002077405 u and the K−Ca gap 0.001407303 u;
 * isotones N = 2 (³H, ⁴He) and N = 8 (¹⁴C, ¹⁶O); the electron bookkeeping —
 * iron's 26 electrons weigh 0.0142630776 u (the 0.014263 register) =
 * 0.0254943 percent of the atom by the register (engine exact 0.0254994;
 * call it 0.0255), uranium's 92 electrons 0.0504693516 u = 0.0212 percent;
 * the nucleus share of the atom 99.9456 percent (H-1) and 99.9788 percent
 * (U-238); per-gram counting NA/A — 5.018450633e22 atoms per gram of C-12,
 * 2.562123e21 per gram of U-235 (the register pin), ratio 19.587; the
 * energy ladder 1 u = 1.66053906660e-27 kg, 1 u × c² = 931.49410242 MeV =
 * 1.4924e-10 J, 1 MeV = 1.602176634e-13 J, 200 MeV = 3.204353268e-11 J; the
 * 6.4 preview 2.562123e21 fissions × 200 MeV → 8.21066e10 J = 22807.4 kWh =
 * 82.1 TJ/kg; the neutron outweighs the proton by 0.001388449329 u =
 * 1.2933 MeV; mp + me − mH = 13.6297 eV (the 13.6 register rounding);
 * history: Rutherford's nucleus 1911, Chadwick's neutron 1932, the C-12 amu
 * adopted 1961.
 *
 * Quiz key [3,4,0,3,1] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-de-broglie-matter-waves,
 * mod-thought-experiments. Sources: codata-2018, ame2020-atomic-masses,
 * openstax-up3-matter-waves, jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the CODATA-2018 constants
 * and the AME2020 mass register are cited and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Apal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // the electron sliver, warnings, the heaviest marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Afont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Ar = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6A SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no caret ^, no hyphen-minus inside text runs; superscripts Unicode) */
/* ------------------------------------------------------------------ */
const m6Asvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Atxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Apal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m6Apal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Ar(x)}" y="${m6Ar(y)}" font-family="${m6Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Aline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Apal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Ar(x1)}" y1="${m6Ar(y1)}" x2="${m6Ar(x2)}" y2="${m6Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Adot = (x: number, y: number, color = m6Apal.ink, r = 3.5): string =>
  `<circle cx="${m6Ar(x)}" cy="${m6Ar(y)}" r="${r}" fill="${color}"/>`

const m6Acircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Ar(cx)}" cy="${m6Ar(cy)}" r="${m6Ar(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Arect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Ar(x)}" y="${m6Ar(y)}" width="${m6Ar(w)}" height="${m6Ar(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Aarrow = (x1: number, y1: number, x2: number, y2: number, color = m6Apal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Aline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Ar(x2)},${m6Ar(y2)} ${m6Ar(bx + px * 4.5)},${m6Ar(by + py * 4.5)} ${m6Ar(bx - px * 4.5)},${m6Ar(by - py * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m6A figure builders — F1 cherry and pit, F2 the Z·A·N decoder,      */
/* F3 the isotope ladder, F4 the A = 40 isobar trio. Every label is    */
/* engine-checked in v-mod6A.ts (S8 figure register).                  */
/* ------------------------------------------------------------------ */
const m6AFig1 = (): string => m6Asvg(640, 360, 'the cherry and pit analogy of the nucleus holding most of the mass', [
  // the atom, drawn to scale (uranium), with its tiny dense pit
  m6Acircle(200, 185, 120, m6Apal.green, 2.2, m6Apal.panel),
  m6Adot(200, 185, m6Apal.red, 9),
  m6Acircle(200, 185, 26, m6Apal.amber, 1.8, 'none', '5 4'),
  m6Atxt(200, 42, 'one uranium atom, drawn to scale', 14.5, m6Apal.greenInk, 'middle', '700'),
  m6Atxt(200, 332, 'the atom', 12.5, m6Apal.ink, 'middle', '600'),
  m6Aarrow(222, 200, 330, 150, m6Apal.amber, 2.2),
  // the side card: the cherry and its pit
  m6Arect(336, 66, 282, 246, m6Apal.panel2, m6Apal.amber, 1.8, 10),
  m6Atxt(477, 96, 'the cherry and its pit', 15, m6Apal.greenInk, 'middle', '700'),
  m6Atxt(477, 124, 'the pit = the nucleus', 13, m6Apal.ink, 'middle', '600'),
  m6Atxt(477, 148, 'over 99.9 percent of the mass', 13, m6Apal.orange, 'middle', '700'),
  m6Atxt(477, 174, 'hydrogen: 99.9456 percent', 12.5, m6Apal.tealInk, 'middle', '600'),
  m6Atxt(477, 196, 'uranium 238: 99.9788 percent', 12.5, m6Apal.tealInk, 'middle', '600'),
  m6Atxt(477, 224, 'the electron cloud holds the rest,', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(477, 243, 'a few hundredths of a percent', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(477, 274, 'small pit, huge share', 12.5, m6Apal.greenInk, 'middle', '700'),
  m6Atxt(477, 296, 'that share is the whole story of ch.6', 11.5, m6Apal.tealInk, 'middle', '600'),
])

const m6AFig2 = (): string => m6Asvg(640, 340, 'the Z A N notation decoder for uranium 238', [
  m6Atxt(320, 34, 'the notation, read aloud', 15, m6Apal.greenInk, 'middle', '700'),
  // the big nuclide symbol: superscript A, subscript Z, plain text
  m6Atxt(320, 172, '²³⁸₉₂U', 62, m6Apal.ink, 'middle', '700'),
  // the A pointer
  m6Atxt(96, 62, 'A = 238', 15, m6Apal.amber, 'middle', '700'),
  m6Atxt(96, 82, 'mass number: protons + neutrons', 11.5, m6Apal.ink, 'middle', '600'),
  m6Aarrow(150, 88, 262, 112, m6Apal.amber, 2.2),
  // the Z pointer
  m6Atxt(96, 278, 'Z = 92', 15, m6Apal.orange, 'middle', '700'),
  m6Atxt(96, 298, 'protons: the name tag', 11.5, m6Apal.ink, 'middle', '600'),
  m6Aarrow(140, 268, 268, 196, m6Apal.orange, 2.2),
  // the N readout
  m6Atxt(520, 62, 'N = A − Z = 146', 15, m6Apal.tealInk, 'middle', '700'),
  m6Atxt(520, 82, 'neutrons: 146', 12, m6Apal.ink, 'middle', '600'),
  m6Aarrow(412, 120, 470, 74, m6Apal.teal, 2.2),
  m6Arect(430, 106, 180, 118, m6Apal.panel, m6Apal.green, 1.8, 10),
  m6Atxt(520, 132, 'the neutral atom carries', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(520, 152, '92 electrons (Z of them)', 12.5, m6Apal.tealInk, 'middle', '700'),
  m6Atxt(520, 178, '92 + 146 = 238 nucleons', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(520, 202, 'the ledger always closes', 12, m6Apal.greenInk, 'middle', '600'),
  m6Atxt(320, 318, 'Z names the element, A counts the nucleons, N finishes the count', 12.5, m6Apal.greenInk, 'middle', '700'),
])

const m6AFig3 = (): string => m6Asvg(660, 380, 'two isotope ladders: hydrogen with three rungs and carbon with three rungs, masses labeled', [
  m6Atxt(330, 30, 'the isotope ladder: same element, different mass', 15, m6Apal.greenInk, 'middle', '700'),
  // hydrogen rungs (bar height ~ mass x 55)
  m6Arect(70, 265, 70, 55, m6Apal.mid, m6Apal.greenInk, 1.8, 5),
  m6Arect(160, 209, 70, 111, m6Apal.teal, m6Apal.greenInk, 1.8, 5),
  m6Arect(250, 154, 70, 166, m6Apal.amber, m6Apal.greenInk, 1.8, 5),
  m6Atxt(105, 257, '¹H', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(195, 201, '²H', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(285, 146, '³H', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(105, 338, '1.007825 u', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(195, 338, '2.014102 u', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(285, 338, '3.016049 u', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(177, 364, 'same Z = 1', 12.5, m6Apal.orange, 'middle', '700'),
  m6Aline(345, 58, 345, 330, m6Apal.sep, 1.6, '6 5'),
  // carbon rungs (bar height ~ mass x 18)
  m6Arect(380, 104, 70, 216, m6Apal.mid, m6Apal.greenInk, 1.8, 5),
  m6Arect(470, 86, 70, 234, m6Apal.teal, m6Apal.greenInk, 1.8, 5),
  m6Arect(560, 68, 70, 252, m6Apal.amber, m6Apal.greenInk, 1.8, 5),
  m6Atxt(415, 96, '¹²C', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(505, 78, '¹³C', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(595, 60, '¹⁴C', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(415, 338, '12 u exactly', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(505, 338, '13.003355 u', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(595, 338, '14.003242 u', 12, m6Apal.ink, 'middle', '600'),
  m6Atxt(505, 364, 'same Z = 6', 12.5, m6Apal.orange, 'middle', '700'),
  m6Aline(60, 320, 640, 320, m6Apal.greenInk, 1.6),
])

const m6AFig4 = (): string => m6Asvg(660, 380, 'bar chart of the A = 40 isobar trio with the K−Ar gap marked', [
  m6Atxt(330, 30, 'the A = 40 isobar trio: three elements, one mass', 15, m6Apal.greenInk, 'middle', '700'),
  m6Atxt(330, 54, 'same A = 40, different Z: isobars', 13, m6Apal.tealInk, 'middle', '600'),
  m6Atxt(330, 80, 'the K−Ar gap: 0.0016150435 u', 13.5, m6Apal.red, 'middle', '700'),
  // bars rise from 39.96 u so the ordering shows (offset scale, 40000 per u)
  m6Arect(120, 205, 90, 95, m6Apal.teal, m6Apal.greenInk, 1.8, 5),
  m6Arect(320, 196, 90, 104, m6Apal.mid, m6Apal.greenInk, 1.8, 5),
  m6Arect(520, 140, 90, 160, m6Apal.orange, m6Apal.greenInk, 1.8, 5),
  m6Atxt(165, 197, '⁴⁰Ar', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(365, 188, '⁴⁰Ca', 14, m6Apal.ink, 'middle', '700'),
  m6Atxt(565, 132, '⁴⁰K', 14, m6Apal.ink, 'middle', '700'),
  m6Aline(90, 300, 630, 300, m6Apal.greenInk, 1.6),
  m6Atxt(165, 324, '39.962383 u', 12.5, m6Apal.ink, 'middle', '600'),
  m6Atxt(365, 324, '39.962591 u', 12.5, m6Apal.ink, 'middle', '600'),
  m6Atxt(565, 324, '39.963998 u', 12.5, m6Apal.ink, 'middle', '600'),
  m6Atxt(165, 344, 'lightest', 11.5, m6Apal.tealInk, 'middle', '600'),
  m6Atxt(365, 344, 'middle', 11.5, m6Apal.tealInk, 'middle', '600'),
  m6Atxt(565, 344, 'heaviest', 11.5, m6Apal.red, 'middle', '700'),
  m6Atxt(330, 366, 'bars rise from 39.96 u so the gap shows; ⁴⁰K carries the most mass: the crowded book is why it decays', 12, m6Apal.ink, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* m6A solution figures — EXACTLY three, on three distinct exercises:  */
/* the iron electron sliver, the per-gram crowd compare, the trio gap. */
/* ------------------------------------------------------------------ */
const m6ASolSliver = (): string => m6Asvg(560, 160, 'a mass bar of the iron 56 atom with the electron sliver marked', [
  m6Arect(40, 56, 480, 34, m6Apal.mid, m6Apal.greenInk, 1.8, 6),
  m6Arect(40, 56, 7, 34, m6Apal.red, m6Apal.red, 1.2, 2),
  m6Atxt(282, 78, 'the ⁵⁶Fe atom: 55.93493633 u', 13, m6Apal.ink, 'middle', '700'),
  m6Aarrow(70, 100, 96, 118, m6Apal.red, 2),
  m6Atxt(280, 132, 'red sliver: 26 electrons, 0.014263 u = 0.0255 percent of the atom', 12.5, m6Apal.red, 'middle', '600'),
  m6Atxt(280, 152, 'the nucleus: the other 99.9745 percent', 12, m6Apal.tealInk, 'middle', '600'),
])

const m6ASolPerg = (): string => m6Asvg(560, 180, 'two bars comparing atoms per gram of carbon 12 and uranium 235', [
  m6Atxt(40, 36, 'one gram of ¹²C', 12.5, m6Apal.ink, 'start', '600'),
  m6Arect(40, 44, 480, 28, m6Apal.mid, m6Apal.greenInk, 1.8, 5),
  m6Atxt(280, 63, '5.018450633 × 10²² atoms', 12.5, m6Apal.ink, 'middle', '700'),
  m6Atxt(40, 100, 'one gram of ²³⁵U', 12.5, m6Apal.ink, 'start', '600'),
  m6Arect(40, 108, 24.5, 28, m6Apal.orange, m6Apal.greenInk, 1.8, 5),
  m6Atxt(78, 127, '2.562123 × 10²¹ atoms', 12.5, m6Apal.ink, 'start', '700'),
  m6Atxt(40, 162, 'the carbon gram carries 19.587 times more atoms', 12.5, m6Apal.orange, 'start', '700'),
])

const m6ASolTrio = (): string => m6Asvg(560, 210, 'horizontal bars of the A = 40 isobar masses with the K−Ar gap labeled', [
  m6Arect(60, 42, 214, 26, m6Apal.teal, m6Apal.greenInk, 1.8, 5),
  m6Atxt(286, 60, '⁴⁰Ar: 39.962383 u', 12.5, m6Apal.ink, 'start', '600'),
  m6Arect(60, 88, 233, 26, m6Apal.mid, m6Apal.greenInk, 1.8, 5),
  m6Atxt(305, 106, '⁴⁰Ca: 39.962591 u', 12.5, m6Apal.ink, 'start', '600'),
  m6Arect(60, 134, 360, 26, m6Apal.orange, m6Apal.greenInk, 1.8, 5),
  m6Atxt(432, 152, '⁴⁰K: 39.963998 u', 12.5, m6Apal.ink, 'start', '600'),
  m6Atxt(60, 180, 'bars drawn from 39.96 u; same A = 40 for all three', 11.5, m6Apal.tealInk, 'start', '600'),
  m6Atxt(60, 200, 'the K−Ar gap: 0.0016150435 u — the heaviest trio member decays', 12.5, m6Apal.red, 'start', '700'),
])

/* ------------------------------------------------------------------ */
/* m6A prose blocks — section shells (filled in staged saves)          */
/* ------------------------------------------------------------------ */
const m6Ab1: Block[] = [
  { kind: 'heading', text: 'The Door Into the Nucleus' },
  { kind: 'para', text: "Chapter 5 handed you waves of matter. You priced de Broglie wavelengths and watched electrons diffract like ripples. Now we walk through a door the surveys name 'nuclei'. Behind it sits the tiny center of every atom. It is small beyond imagining. Yet it carries almost everything you weigh. This chapter is a first pass, not the deep nuclear book. We count what lives in the center. Then we price what it holds." },
  { kind: 'para', text: "Start at home. Cut a cherry open and you find a pit. The pit is a speck of the cherry's space. But it is the hard, dense heart of the fruit. An atom is the same story. The nucleus is the atom's pit. It packs almost all the mass into almost none of the space. Everything else — the electron cloud — is light frosting on a very dense cake." },
  { kind: 'figure', caption: 'The cherry and its pit: the nucleus holds over 99.9 percent of the atom\'s mass — 99.9456 percent even in hydrogen, 99.9788 percent in uranium-238 — while occupying almost none of the space.', svg: m6AFig1() },
  { kind: 'callout', tone: 'definition', title: 'Definition: the nucleus', text: "A nucleus is said to be the small, dense, positively charged core of an atom, carrying Z protons and N neutrons and holding over 99.9 percent of the atom's mass. Every bit of the atom's positive charge lives there; the Z electrons balance it from outside. In five-year-old words: the nucleus is the cherry pit — the tiny, heavy center that everything else orbits." },
  { kind: 'para', text: "How heavy, exactly? The engine weighs whole atoms for us, electron shoes and all. Strip the one electron off hydrogen and the leftover nucleus keeps 99.9456 percent of the mass. Strip all 92 electrons off uranium-238 and the nucleus keeps 99.9788 percent. So the claim 'over 99.9 percent' is honest for every atom on the periodic table. The electrons are real, but they barely tip any scale." },
  { kind: 'callout', tone: 'historical', title: 'Rutherford 1911, Chadwick 1932', text: "Ernest Rutherford named the nucleus in 1911 after the gold-foil surprise: nearly all alpha particles sailed through the foil, but a few bounced hard. Something small, heavy and positive had to be hiding at the center. In 1932 James Chadwick found the neutron — the uncharged second resident — and the counting game of this lesson became possible. The mass scale we use was re-pinned on carbon-12 in 1961, which section 3 explains." },
  { kind: 'para', text: 'Ask why the center matters so much, and chemistry answers first. Electrons set bonds, colors, smells, reactions — the whole personality of an element. But strip the electrons away and almost nothing of the WEIGHT is gone. The nucleus is where the heft lives, where energy is stored at prices chemistry never touches, where the elements themselves are forged. Chemistry happens in the suburbs. The nucleus is downtown, and this chapter tours downtown.' },
  { kind: 'para', text: 'This lesson is pure counting. No energy prices yet. No decay law yet. You will learn the nuclide symbol, the three counters Z, A, N, and the three counting games. Then you will open two honest books: the electron book and the per-gram book. Every page of 6.2 through 6.5 stands on this arithmetic. Learn it cold now, and the rest of the chapter turns into bookkeeping.' },
]

const m6Ab2: Block[] = [
  { kind: 'heading', text: 'The Z·A·N Ledger: Counting the Nucleus' },
  { kind: 'para', text: "Meet the notation every exam assumes. A nuclide is written with two stacked numbers beside the element's letter — the mass number A stacked on top, the atomic number Z tucked below. Think of a luggage tag. The big letter X is the family name. The bottom number Z is the proton count. The top number A is the total nucleon count. Z is called the atomic number — the element's name tag. Change Z and you have changed the element itself." },
  { kind: 'para', text: 'A is called the mass number. It counts protons plus neutrons together — the two nucleon species, collectively called nucleons. The neutron count gets its own law and its own letter: N = A − Z. That single subtraction is the workhorse of this lesson. Say the symbol out loud: ²³⁸₉₂U reads as uranium-238, with ninety-two protons and one hundred forty-six neutrons. Two numbers, one subtraction, the whole census.' },
  { kind: 'figure', caption: 'The notation decoder: A = 238 counts the nucleons, Z = 92 names the element and fixes the electron count, and N = A − Z = 146 finishes the ledger. The neutral atom carries 92 electrons, one per proton.', svg: m6AFig2() },
  { kind: 'equation', latex: '{}^{A}_{Z}X \\;\\Longleftrightarrow\\; Z\\ \\text{protons},\\;\\; N = A - Z\\ \\text{neutrons},\\;\\; A = Z + N\\ \\text{nucleons}', note: 'The nuclide symbol read aloud: Z names the element, A counts the nucleons, and N = A − Z finishes the count.' },
  { kind: 'para', text: "Run the law on this chapter's favorite nuclei. Uranium-238: A = 238, Z = 92, so N = 238 − 92 = 146. Uranium-235: N = 235 − 92 = 143 — same element, three fewer neutrons. Carbon-14: N = 14 − 6 = 8. Iron-56: N = 56 − 26 = 30. Four subtractions, four neutron counts, no table needed. The symbol carries everything; the law just reads it." },
  { kind: 'table', caption: 'The Z·A·N census of eight real nuclides — every N is one subtraction away, and every neutral atom carries Z electrons.', head: ['Nuclide', 'Z (protons)', 'A (nucleons)', 'N = A − Z (neutrons)', 'electrons (neutral atom)'], rows: [
    ['²³⁸U', '92', '238', '146', '92'],
    ['²³⁵U', '92', '235', '143', '92'],
    ['⁵⁶Fe', '26', '56', '30', '26'],
    ['¹⁴C', '6', '14', '8', '6'],
    ['⁴⁰K', '19', '40', '21', '19'],
    ['⁴⁰Ar', '18', '40', '22', '18'],
    ['⁴⁰Ca', '20', '40', '20', '20'],
    ['⁴He', '2', '4', '2', '2'],
  ] },
  { kind: 'para', text: 'Now read the last column. A neutral atom carries exactly Z electrons — one for every proton, so the total charge cancels to zero. Uranium\'s neutral atom hauls 92 electrons. Iron hauls 26. The nucleus does not care about them; it just sets the charge they balance. But the electron count is why chemistry happens far from the center, and it is the key to a bookkeeping trick waiting in section 5. Keep that last column in view.' },
]

const m6Ab3: Block[] = [
  { kind: 'heading', text: 'The Isotope Ladder: Same Name, Different Mass' },
  { kind: 'para', text: 'Same toy, different backpacks. That is the whole isotope story. Take one element — hydrogen is the cleanest — and change only the neutron count. The element keeps its name, its chemistry, and its seat on the periodic table. Only the mass moves. Nuclei that share Z but differ in A are called isotopes: same name, different mass. The word will be pinned formally in a moment; for now, climb the ladder.' },
  { kind: 'para', text: 'Hydrogen climbs three rungs. ¹H is plain hydrogen: mass 1.007825031898 u. ²H adds one neutron and is called deuterium: mass 2.01410177812 u. ³H adds a second neutron and is called tritium: mass 3.01604928199 u. Three rungs, three masses, one name. The proton count never changes — only the neutron load does. That is why all three sit in the same periodic-table box.' },
  { kind: 'figure', caption: 'Two isotope ladders side by side: hydrogen\'s three rungs (1.007825031898, 2.01410177812, 3.01604928199 u) and carbon\'s three (12 exactly, 13.00335483507, 14.0032419884 u). Same Z on each ladder; only A and N move.', svg: m6AFig3() },
  { kind: 'para', text: 'Carbon runs the same game. ¹²C sits at 12 u EXACTLY — not measured, but defined. The atomic mass unit was pinned to carbon-12 in 1961, so its mass is 12 by decree. ¹³C carries one extra neutron: 13.00335483507 u. ¹⁴C carries two: 14.0032419884 u. Each rung rises by roughly one neutron\'s worth of mass, minus a small fee. And that fee is worth naming right now.' },
  { kind: 'para', text: 'Add one neutron to ¹H and the mass grows by 2.01410177812 − 1.007825031898 = 1.006276746222 u. But a free neutron weighs 1.00866491595 u. The new mass is LESS than the part you added. Why? Because binding two nucleons together pays a little mass out as energy. The fee here is about 0.0023882 u; lesson 6.2 cashes it as the deuteron\'s 2.224566 MeV handshake. This is your first glimpse of the mass defect — the engine of the whole chapter.' },
  { kind: 'callout', tone: 'insight', title: 'Same Z, same chemistry — and why exams love that', text: "Isotopes differ only in neutrons. Neutrons carry no charge, so the electron cloud — the part that reacts — cannot tell ¹²C from ¹⁴C. Both bond like carbon. Both burn like carbon. Both sit in your body's carbon budget. The chemistry ignores the backpack entirely. But nuclear tables, dating methods (lesson 6.3) and exam papers all read the backpack: A and N are where the nuclear action lives." },
  { kind: 'para', text: 'Meet the ladder\'s runners once more, because exams name them. ²H is deuterium — the heavy hydrogen of the ocean, one neutron aboard. ³H is tritium — two neutrons, radioactive, rare. The names matter less than the pattern: ONE element, THREE masses, and every mass from the same pinned register. When a problem says hydrogen, ask which rung. When it quotes a mass, the digits already tell you.' },
  { kind: 'para', text: 'One caution before you climb on. Isotopes share the name but not the mass, so any mass you quote must say WHICH isotope. "Carbon weighs 12" is shorthand for carbon-12 alone. Natural mixtures average several isotopes together — useful in chemistry, useless in nuclear ledgers. From here to 6.5 we always name the isotope: ¹²C, ¹³C, ¹⁴C, each with its own honest mass from the AME2020 register.' },
]

const m6Ab4: Block[] = [
  { kind: 'heading', text: 'Isobars and Isotones: The Other Two Counting Games' },
  { kind: 'para', text: 'Two more counting games complete the set. Game one, isotopes: same Z, different A — you just met it. Game two, isobars: same A, different Z. Different elements, same total count of nucleons. Game three, isotones: same N, different Z and A. Same neutron crowd. Three games, three shared counters: Z, A, N. Every classification question an exam can ask is one of these three.' },
  { kind: 'para', text: 'The A = 40 trio is the famous isobar family. ⁴⁰Ar weighs 39.9623831225 u. ⁴⁰Ca weighs 39.962590863 u. ⁴⁰K weighs 39.963998166 u. Three different elements — argon, calcium, potassium — carrying the same 40 nucleons. The gaps are tiny, and worth printing in full: calcium over argon is 0.0002077405 u; potassium over calcium is 0.001407303 u; potassium over argon is 0.0016150435 u. The two small gaps add up to the big one.' },
  { kind: 'callout', tone: 'definition', title: 'Definition: isobars', text: 'Nuclides are said to be isobars if they share the same mass number A while their atomic numbers Z differ. Their neutron counts N = A − Z therefore differ too. The A = 40 trio — ⁴⁰Ar, ⁴⁰Ca, ⁴⁰K — is the textbook family. In five-year-old words: isobars are different toys stuffed with the same number of beans — same weight, different names.' },
  { kind: 'callout', tone: 'definition', title: 'Definition: isotones', text: 'Nuclides are said to be isotones if they share the same neutron number N while Z and A both differ. ³H (N = 3 − 1 = 2) and ⁴He (N = 4 − 2 = 2) are isotones. So are ¹⁴C and ¹⁶O, both carrying N = 8. In five-year-old words: isotones carry the same number of quiet passengers — the neutron crowds match even when the toys differ.' },
  { kind: 'figure', caption: 'The A = 40 isobar trio to six decimals: ⁴⁰Ar 39.962383 u, ⁴⁰Ca 39.962591 u, ⁴⁰K 39.963998 u. The K−Ar gap is 0.0016150435 u — and the heaviest member is the one that decays.', svg: m6AFig4() },
  { kind: 'para', text: 'Look at the trio\'s mass order once more: potassium heaviest, calcium in the middle, argon lightest. Same A, different mass — that is possible because neutrons and protons do not weigh the same. The neutron is heavier by 0.001388449329 u, which is 1.2933 MeV of rest energy. ⁴⁰K carries the most mass at A = 40, and the heaviest book is the least comfortable one. That crowding is why potassium-40 decays while its isobar partners mostly stay put — a story lesson 6.3\'s decay law will finish.' },
  { kind: 'para', text: 'Memory hooks, since exams ask these words by name. Isotope comes from the Greek topos, place: same Z, so the same PLACE on the periodic table. Isobar comes from baros, weight: same A, the same nucleon count — the same heaviness. Isotone just says it plainly: same neutron count. One root each, and the three games never blur again. Try it now: sort ³H and ⁴He, then ¹⁴C and ¹⁶O, before reading on.' },
  { kind: 'para', text: 'One more practice pass, spoken, not written. ¹⁴C and ¹⁴N: same top number, so isobars — eight neutrons against seven. ¹⁶O and ¹⁸O: same bottom number, so isotopes — eight neutrons against ten. ¹³C and ¹⁴N: count the neutrons, seven and seven, so isotones. Three questions, three different shared counters, three different games. If you can run this pass aloud, this section is yours.' },
]

const m6Ab5: Block[] = [
  { kind: 'heading', text: 'The Electron Bookkeeping' },
  { kind: 'para', text: 'Here is a secret about nuclear tables. They never list bare nucleus masses. Every mass you will meet — 55.93493633 u for iron-56, 238.05078826 u for uranium-238 — is the mass of the neutral ATOM, electrons included. Think of weighing your backpack with the shoes still inside. Nuclear tables do that on purpose, and section 6.2 will show the trick works perfectly. First, price the shoes.' },
  { kind: 'para', text: 'Take iron. A neutral iron atom carries Z = 26 electrons, and each electron weighs 0.000548579909065 u — feather-light next to a nucleon. The electron book: 26 × 0.000548579909065 = 0.0142630776 u. The register rounds it to 0.014263 u. Divide by the atom\'s own mass and the electrons hold 0.0254943 percent of the iron atom — call it 0.0255 percent. A quarter of a hundredth of one percent. Real, named, and tiny.' },
  { kind: 'callout', tone: 'warn', title: 'Do not count the electrons twice', text: 'Two books, one warning. The ATOMIC mass already contains the Z electrons — they are not extra. And the parts ledgers of 6.2 use hydrogen ATOMS, which carry electrons too. So when you subtract parts from whole, the electron books land on both sides and cancel exactly. The classic error is adding electron masses on top of atomic masses — the double count that wrecks the defect. Remember: atomic masses carry their own electrons.' },
  { kind: 'example', title: 'Weighing the shoes: iron\'s 26 electrons', steps: [
    'Sol. Take the register: a neutral ⁵⁶Fe atom carries Z = 26 electrons, each of mass 0.000548579909065 u.',
    'Take the electron book: 26 × 0.000548579909065 = 0.0142630776 u — the register rounds it to 0.014263 u.',
    'Now, the fraction: divide the electron book by the atomic mass 55.93493633 u; in percent the share is the register value 0.0254943 percent — call it 0.0255 percent.',
    'So, the size check: a quarter of a hundredth of one percent — real, named, and far too small to fake a nuclear ledger with.',
    'Hence the habit: nuclear tables quote ATOMIC masses, so this book rides along silently and (in 6.2) cancels exactly.',
  ], answer: '26 electrons weigh 0.0142630776 u (register 0.014263 u), which is 0.0254943 percent — call it 0.0255 percent — of the ⁵⁶Fe atom' },
  { kind: 'para', text: 'Scale the book up and it stays small. Uranium hauls 92 electrons: 92 × 0.000548579909065 = 0.0504693516 u, which is 0.0212 percent of the uranium-238 atom. Hydrogen is the extreme case — one electron on the lightest atom is 0.0544 percent of the mass. So even the worst case stays under six hundredths of one percent. Tiny, but now you know it is there, and that it cancels book against book.' },
]

const m6Ab6: Block[] = [
  { kind: 'heading', text: 'The Energy Ladder: From u to MeV to Joules' },
  { kind: 'para', text: "Mass books and energy books talk through one exchange rate. Picture an airport counter. You arrive with kilograms of mass and leave with joules of energy — at a fixed rate, no haggling. The rate comes from Einstein's E = mc², which chapter 5 waved at and this chapter finally cashes. Three rungs of a ladder do all the work. Climb them once, slowly." },
  { kind: 'para', text: 'Rung one: the unit. 1 u = 1.66053906660 × 10⁻²⁷ kg. Rung two: multiply by c², with c = 2.99792458 × 10⁸ m/s. One u of mass carries 1.4924 × 10⁻¹⁰ J of rest energy. Rung three: re-quote that in nuclear money, and the register says 931.49410242 MeV. That is the exchange rate every nuclear page in this book uses. The derivation below earns it from scratch; write the result on your palm.' },
  { kind: 'derivation', title: 'The exchange rate, derived from scratch', statement: 'Claim: one atomic mass unit cashed at E = mc² is worth 931.49410242 MeV — the fixed rate this chapter uses on every page.', steps: [
    { label: 'Start from the unit', formula: '1\\,\\text{u} = 1.66053906660 \\times 10^{-27}\\,\\text{kg}', explanation: 'The atomic mass unit in honest kilograms — the CODATA-2018 register value, defined through carbon-12 (adopted 1961).' },
    { label: 'Square the speed of light', formula: 'c^2 = (2.99792458 \\times 10^{8})^{2} = 8.987551787 \\times 10^{16}\\ \\mathrm{m^2/s^2}', explanation: 'c is exact by definition, so c² is exact too. This is the airport counter\'s exchange multiplier.' },
    { label: 'Cash the joule book', formula: '1\\,\\text{u}\\,c^{2} = 1.4924 \\times 10^{-10}\\ \\text{J}', explanation: 'Multiply unit by multiplier: one u of rest mass is 1.4924 × 10⁻¹⁰ J of energy — tiny in the kitchen, enormous next to chemistry.' },
    { label: 'Re-quote in nuclear money', formula: '\\frac{1.4924 \\times 10^{-10}\\ \\text{J}}{1.602176634 \\times 10^{-13}\\ \\text{J/MeV}} = 931.49410242\\ \\text{MeV}', explanation: 'Divide by the MeV door (1 MeV = 1.602176634 × 10⁻¹³ J) and the register value pops out: 931.49410242 MeV per u.' },
  ], result: 'So $1\\ \\text{u} = 931.49410242\\ \\text{MeV}$, which is 1.4924 × 10⁻¹⁰ J — the fixed exchange rate every mass defect in 6.2 turns into energy.' },
  { kind: 'para', text: 'Rung three deserves its own breath, because exams quote it constantly: 1 MeV = 1.602176634 × 10⁻¹³ J. Multiply by 200 and you get 3.204353268 × 10⁻¹¹ J — the energy register of one fission, the number lesson 6.4 builds a power station on. The ladder cashes small change too: the neutron outweighs the proton by 0.001388449329 u, which is 1.2933 MeV of rest energy. First honest conversion of the chapter — done.' },
  { kind: 'derivation', title: 'The per-gram counting law: NA over A', statement: 'Claim: a gram of any nuclide holds N_A / A atoms — and the two numbers this chapter reuses are 5.018450633 × 10²² for carbon-12 and 2.562123 × 10²¹ for uranium-235.', steps: [
    { label: 'Weigh one mole', formula: 'M_{\\text{mole}} = A\\ \\text{grams}', explanation: 'The u-scale hangs on carbon-12: an atom of mass number A weighs A u, so one mole of it weighs A grams. That is the definition talking.' },
    { label: 'Count one mole', formula: 'N_{\\text{mole}} = N_A = 6.02214076 \\times 10^{23}', explanation: 'Avogadro\'s number is exact by definition — the count of atoms in one mole, the same for every nuclide.' },
    { label: 'Divide mole by mass', formula: 'N_{\\text{per gram}} = \\frac{N_A}{A}', explanation: 'One gram is 1/A of a mole, so it holds N_A/A atoms. Small A, big crowd; big A, small crowd.' },
    { label: 'Plug the two registers', formula: '\\frac{6.02214076 \\times 10^{23}}{12} = 5.018450633 \\times 10^{22}, \\quad \\frac{6.02214076 \\times 10^{23}}{235.0439299} = 2.562123 \\times 10^{21}', explanation: 'Carbon-12 by definition; uranium-235 from the AME2020 mass 235.0439299 u. Both numbers ride forward into 6.3 and 6.4.' },
  ], result: 'So $N_{\\text{per gram}} = \\frac{N_A}{A}$: a gram of carbon-12 carries 5.018450633 × 10²² atoms and a gram of uranium-235 carries 2.562123 × 10²¹ — 19.587 times fewer, because each uranium atom is 19.587 times heavier.' },
  { kind: 'para', text: 'Feel the contrast once more: the carbon gram holds 19.587 times MORE atoms than the uranium gram. Same weight, bigger crowd. Both numbers ride forward. Lesson 6.3 counts radioactive atoms per gram of carbon to date old wood. Lesson 6.4 multiplies the uranium crowd by the 200 MeV register and lights a city. One little law, N_A over A, feeding the whole chapter.' },
  { kind: 'example', title: 'One gram of uranium, counted and priced', steps: [
    'Sol. Take the counting law: atoms per gram = N_A / A, with N_A = 6.02214076 × 10²³ per mole.',
    'Now, the uranium book: 6.02214076 × 10²³ / 235.0439299 = 2.562123 × 10²¹ atoms in one gram of ²³⁵U.',
    'Now, the carbon yardstick: the same law gives 6.02214076 × 10²³ / 12 = 5.018450633 × 10²² atoms per gram of ¹²C — 19.587 times more atoms in the same weight.',
    'So, the preview: fission every one of those uranium atoms at the 200 MeV register (3.204353268 × 10⁻¹¹ J each) and the gram pays 8.21066 × 10¹⁰ J — the 82.1 TJ/kg register lesson 6.4 cashes in full.',
    'Check the scale: 8.21066 × 10¹⁰ J is about 22807.4 kWh from a single gram — a speck you could balance on a fingertip, priced like months of household electricity.',
  ], answer: '2.562123 × 10²¹ atoms per gram of ²³⁵U versus 5.018450633 × 10²² per gram of ¹²C; fissioned, the gram pays 8.21066 × 10¹⁰ J, about 22807.4 kWh' },
  { kind: 'formula', name: 'The neutron count', latex: 'N = A - Z', note: 'One subtraction off the nuclide symbol; U-238: 238 − 92 = 146.' },
  { kind: 'formula', name: 'The u-to-MeV exchange', latex: '1\\ \\text{u} \\cdot c^{2} = 931.49410242\\ \\text{MeV}', note: 'The fixed rate, earned from 1.66053906660 × 10⁻²⁷ kg and c² in the derivation above.' },
  { kind: 'formula', name: 'The MeV-to-joule door', latex: '1\\ \\text{MeV} = 1.602176634 \\times 10^{-13}\\ \\text{J}', note: 'Multiply MeV to joules; divide joules to MeV. 200 MeV = 3.204353268 × 10⁻¹¹ J.' },
  { kind: 'formula', name: 'Atoms per gram', latex: 'N_{\\text{per gram}} = \\frac{N_A}{A}', note: '5.018450633 × 10²² per gram of ¹²C; 2.562123 × 10²¹ per gram of ²³⁵U.' },
  { kind: 'callout', tone: 'exam', title: 'The exam register: Atoms and Nuclei', text: 'JEE Main and NEET both list Atoms and Nuclei as a named syllabus unit, and the opening move of nearly every question is THIS lesson\'s arithmetic: read Z and A, subtract for N, classify isotopes, isobars and isotones, and convert u to MeV with 931.49410242. Board papers add the per-gram counting law and the electron-bookkeeping why. Master these moves and the unit\'s hardest questions become two-minute ledger work.' },
]

const m6Ab7: Block[] = [
  { kind: 'heading', text: 'The Map: What You Now Carry' },
  { kind: 'para', text: 'Stop and pack. You can read the stacked nuclide symbol aloud and pull three counters from two numbers. You can play the three counting games without hesitating. You know why tables quote atomic masses and how tiny the electron book really is. And you hold the exchange rates that turn mass into energy. Here is the whole kit in one list — read it slowly, then close your eyes and say it back.' },
  { kind: 'para', text: 'Say the kit in one breath first. The symbol gives Z and A; one subtraction gives N. Same Z is an isotope ladder, same A is an isobar family, same N is an isotone pair. Atomic masses carry their electrons, and the electrons weigh almost nothing — but the books must balance. Then one law, N_A over A, counts any gram, and one rate, 931.49410242 MeV per u, prices any crumb of missing mass. That is the whole lesson.' },
  { kind: 'list', marker: 'roman', items: [
    'The ledger: N = A − Z; U-238 gives 146, U-235 gives 143, C-14 gives 8, Fe-56 gives 30.',
    'The isotope ladder: same Z, different A — ¹H, ²H, ³H at 1.007825031898, 2.01410177812, 3.01604928199 u; ¹²C, ¹³C, ¹⁴C at 12 exactly, 13.00335483507, 14.0032419884 u.',
    'The isobar game: same A, different Z — the A = 40 trio and the K−Ar gap of 0.0016150435 u.',
    'The isotone game: same N — ³H and ⁴He at N = 2; ¹⁴C and ¹⁶O at N = 8.',
    'The books and the ladder: atomic masses carry Z electrons (iron: 0.0255 percent); atoms per gram = N_A/A; 1 u × c² = 931.49410242 MeV.',
  ] },
  { kind: 'para', text: 'Where does each tool go next? Lesson 6.2 subtracts parts from wholes — the Z·A·N ledger and the atomic-mass book — to build the mass defect and the binding energy curve. Lesson 6.3 counts atoms per gram to price radioactivity\'s law and read the dating registers. Lesson 6.4 multiplies the uranium crowd by the 200 MeV register and builds fission and fusion. Lesson 6.5 measures the pit itself. Nothing new arrives; only bigger ledgers do.' },
  { kind: 'terms', items: [
    { term: 'nucleon', def: 'Either resident of the nucleus — a proton or a neutron. A counts them both together.' },
    { term: 'atomic number Z', def: 'The proton count; the symbol\'s bottom number; the element\'s name tag and the electron count of the neutral atom.' },
    { term: 'mass number A', def: 'The nucleon total, protons plus neutrons; the symbol\'s top number; N = A − Z finishes the count.' },
    { term: 'isotope', def: 'Same Z, different A — the same element with a different mass, like ¹²C and ¹⁴C.' },
    { term: 'isobar', def: 'Same A, different Z — different elements with equal nucleon totals, like the A = 40 trio.' },
    { term: 'isotone', def: 'Same N, different Z and A — the same neutron crowd, like ³H and ⁴He.' },
    { term: 'atomic mass unit (u)', def: 'The mass currency, pinned to ¹²C = 12 u exactly in 1961; 1 u × c² = 931.49410242 MeV.' },
    { term: 'atomic mass', def: 'The mass of the neutral ATOM, electrons included — what nuclear tables quote; iron-56: 55.93493633 u.' },
  ] },
  { kind: 'para', text: 'Two habits will carry you through the chapter. First, name the isotope whenever you quote a mass — ¹²C is 12 exactly, ¹³C is 13.00335483507 u, and the digits are never interchangeable. Second, close every ledger you open: Z + N = A on the counting side, parts minus whole on the mass side. A ledger that closes is a ledger you can trust, and every exercise below closes.' },
  { kind: 'para', text: 'A closing honesty note. Every number in this lesson came from two pinned registers — CODATA-2018 for the constants and AME2020 for the masses — and every one was recomputed by an engine before it reached your eyes. Physics is not vibes; it is bookkeeping that closes. And close it does: 92 + 146 = 238. 26 + 30 = 56. 40 = 40 for the isobar trio, whatever the Z. The symbol hands you the census; the law checks it.' },
  { kind: 'para', text: 'Now walk through the next door. Take one nucleus apart in your hands: Z hydrogen atoms and N free neutrons on the left pan of a scale, the finished atom on the right. The right pan sits higher — the whole weighs LESS than its parts. That missing crumb is the mass defect. Lesson 6.2 cashes it at 931.49410242 MeV per u, and the whole energy story of the chapter ignites. You already own every tool you will need.' },
]

const m6Ab8: Block[] = [
  { kind: 'quiz', title: 'Quick check: the counting games', items: [
    {
      q: 'A neutral atom of ²³⁵U has Z = 92 and A = 235. What is its neutron count N?',
      options: ['92', '235', '327', '143', '146'],
      answer: 3,
      explain: 'N = A − Z, so 235 − 92 = 143. Option 0 reads Z, the proton count, not N; option 1 reads A, the mass number; option 2 adds Z + A = 327 instead of subtracting; option 4 is uranium-238\'s neutron count (238 − 92 = 146), the classic slip of borrowing the wrong isotope\'s A. The neutral-atom electron count would also be 92, but the question asks for neutrons.',
    },
    {
      q: 'Isotopes of one element always share which property, and what changes?',
      options: [
        'They share A and differ in Z',
        'They share N and differ in chemistry',
        'They share A, N, and mass exactly',
        'They differ in Z, so the name changes',
        'They share Z and chemistry, but differ in A and N',
      ],
      answer: 4,
      explain: "Isotopes keep the proton count Z — which names the element and fixes the neutral atom's electron count, so the chemistry is identical — while the neutron count N and the mass number A differ. Option 0 describes isobars; option 1 describes isotones, whose chemistry does differ since Z differs; option 2 is impossible on the counting law, since A = Z + N cannot be shared while N differs; option 3 would rename the element, which isotopes never do.",
    },
    {
      q: '⁴⁰Ar, ⁴⁰Ca and ⁴⁰K all carry A = 40 but different Z. What are they called?',
      options: ['isobars', 'isotopes', 'isotones', 'ions of one element', 'allotropes'],
      answer: 0,
      explain: 'They share the mass number A = 40 while Z differs (18, 20, 19) — that is the definition of isobars. Option 1, isotopes, share Z instead; option 2, isotones, share N instead, and this trio carries N = 22, 20, 21 — all different; option 3 confuses electric charge with nucleon counting; option 4 is a chemistry word for structural forms of one element, not a nuclear one.',
    },
    {
      q: 'One atomic mass unit, multiplied by c², cashes out at:',
      options: [
        '1.602176634 × 10⁻¹³ J',
        '3.204353268 × 10⁻¹¹ J',
        '1.2933 MeV',
        '931.49410242 MeV',
        '2.99792458 × 10⁸ J',
      ],
      answer: 3,
      explain: '1 u × c² = 1.4924 × 10⁻¹⁰ J, and dividing by the MeV door (1 MeV = 1.602176634 × 10⁻¹³ J) gives 931.49410242 MeV — the chapter\'s exchange rate. Option 0 is 1 MeV in joules, the door itself; option 1 is 200 MeV in joules, one fission\'s register; option 2 is the neutron-minus-proton mass gap; option 4 is the speed of light wearing the wrong units.',
    },
    {
      q: 'Why does a neutral ⁵⁶Fe atom carry exactly 26 electrons?',
      options: [
        'Because N = 30 electrons balance the neutrons',
        'Because one electron per proton cancels the nuclear charge, and Z = 26',
        'Because A = 56 electrons fill the shells',
        'Because electrons weigh almost nothing, so the atom grabs a random number',
        'Because 56 − 26 = 30 electrons are needed for neutrality',
      ],
      answer: 1,
      explain: 'Charge neutrality needs one electron for each proton: the +26 nuclear charge and the 26 electrons cancel exactly. Option 0 matches electrons to neutrons, which carry no charge and balance nothing; option 2 matches them to all nucleons; option 3 confuses a tiny mass with an arbitrary count — the number is fixed by charge, not weight; option 4 computes N = 30, the neutron count, and mistakes it for an electron count.',
    },
  ] },
]

const m6Ab9: Block[] = [
  { kind: 'exercises', title: 'The counting yardstick', sets: [
    { level: 'L1', questions: [
      {
        q: 'In one breath: what does N = A − Z tell you about a nucleus, and how do you read it straight off the symbol ²³⁸₉₂U?',
        solution: [
          'Sol. Split the symbol into its three counters.',
          'Take the top number: A = 238 counts nucleons, protons plus neutrons together.',
          'Take the bottom number: Z = 92 counts protons, the element\'s name tag.',
          'Now, subtract: N = A − Z = 238 − 92 = 146 neutrons.',
          'So, the law: the symbol hands you Z and A, and the neutron count is one subtraction away — no table needed.',
          'Check with the ledger: Fe-56 gives 56 − 26 = 30 and C-14 gives 14 − 6 = 8 — the law holds on every rung.',
        ],
        answer: 'N = A − Z, the neutron count; for ²³⁸U it reads 238 − 92 = 146, straight off the symbol',
      },
      {
        q: 'Why do ¹²C and ¹⁴C behave identically in every chemical reaction yet sit in different rows of the nuclear tables?',
        solution: [
          'Sol. Split chemistry from the nucleus.',
          'Take chemistry: reactions trade and share ELECTRONS, and a neutral atom carries Z electrons.',
          'Now, the isotope read: ¹²C and ¹⁴C share Z = 6, so both carry 6 electrons and both bond like carbon.',
          'Now, the nuclear read: they differ in A (12 vs 14), so N differs (6 vs 8) — the nucleus, not the chemistry, is what changed.',
          'Hence the element keeps its name and its reactions; only the nuclear tables care about the extra neutrons.',
        ],
        answer: 'isotopes share Z = 6, so both atoms carry 6 electrons and identical chemistry; only A and N differ (12 vs 14, 6 vs 8)',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Count the neutrons in ²³⁵U (Z = 92). Then say how many electrons its neutral atom carries, and close the nucleon ledger.',
        solution: [
          'Sol. Take the law: N = A − Z.',
          'Now, subtract: 235 − 92 = 143 neutrons.',
          'Now, the electrons: a neutral atom carries Z electrons, so 92.',
          'Check the split: 92 protons + 143 neutrons = 235 nucleons — the ledger closes exactly.',
        ],
        answer: 'N = 235 − 92 = 143 neutrons; the neutral atom carries 92 electrons; 92 + 143 = 235',
      },
      {
        q: 'For ⁵⁶Fe (Z = 26), find N, verify the nucleon total, and give the electron count of the neutral atom.',
        solution: [
          'Sol. Take the law: N = A − Z = 56 − 26.',
          'Now, the subtraction: N = 30 neutrons.',
          'Now, the check: 26 + 30 = 56 nucleons — matches A.',
          'Now, the electrons: neutral means Z = 26 electrons, one per proton.',
        ],
        answer: 'N = 30; 26 + 30 = 56 nucleons; the neutral atom carries 26 electrons',
      },
      {
        q: '¹⁴C has A = 14 and Z = 6. Find its N — then compare with ¹⁶O, which has Z = 8 and A = 16. What do the two nuclei share, and what is that game called?',
        solution: [
          'Sol. Take carbon-14 first: N = 14 − 6 = 8.',
          'Now, oxygen-16: N = 16 − 8 = 8.',
          'So, the share: both carry N = 8 — the same neutron crowd.',
          'Hence the name: nuclei sharing N are ISOTONES (isotopes share Z; isobars share A).',
        ],
        answer: 'C-14: N = 8; O-16: N = 8; sharing N makes them isotones',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Sort the A = 40 trio — ⁴⁰Ar (Z = 18), ⁴⁰Ca (Z = 20), ⁴⁰K (Z = 19) — into the counting games: what do they share, what is each member\'s N, and why are they not isotopes or isotones?',
        solution: [
          'Sol. Take the shared number: all three carry A = 40, so they are ISOBARS.',
          'Now, each N: argon 40 − 18 = 22; calcium 40 − 20 = 20; potassium 40 − 19 = 21.',
          'So, the contrast: N differs (22, 20, 21) — they are neither isotopes (no shared Z) nor isotones (no shared N).',
          'Hence one A, three elements: the isobar game, the only one that fits.',
        ],
        answer: 'isobars (shared A = 40); N = 22, 20, 21 for Ar, Ca, K; neither Z nor N is shared',
      },
      {
        q: '³H (Z = 1, A = 3) and ⁴He (Z = 2, A = 4) look unrelated. Which counter do they share, and what is the game called?',
        solution: [
          'Sol. Take each ledger: ³H has N = 3 − 1 = 2; ⁴He has N = 4 − 2 = 2.',
          'Now, the share: N = 2 for both — the neutron count matches.',
          'So, the name: nuclei sharing N are isotones.',
          'Check the contrast: they share neither Z (1 vs 2) nor A (3 vs 4), so neither isotopes nor isobars fits.',
        ],
        answer: 'both carry N = 2: they are isotones (Z and A both differ)',
      },
      {
        q: 'exam-style (JEE Main register): ¹²C and ¹³C — state what they share, what differs, and quote both masses from the AME2020 register.',
        solution: [
          'Sol. Take the shared counter: both carry Z = 6 — carbon\'s name tag.',
          'Now, the difference: A = 12 vs 13, so N = 6 vs 7.',
          'Now, the masses: M(¹²C) = 12 u EXACTLY (the 1961 definition); M(¹³C) = 13.00335483507 u.',
          'So, the game: shared Z makes them ISOTOPES; the extra neutron costs 1.00335483507 u of mass.',
          'Check the ladder: ¹⁴C would add one more rung at 14.0032419884 u — three isotopes, one name.',
        ],
        answer: 'isotopes: shared Z = 6, N = 6 vs 7; masses 12 u (exact) and 13.00335483507 u',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'exam-style (NEET register): a neutral ⁵⁶Fe atom (atomic mass 55.93493633 u) carries 26 electrons of mass 0.000548579909065 u each. Compute the electrons\' total mass and their percent share of the atom.',
        solution: [
          'Sol. Take the electron book: 26 × 0.000548579909065 = 0.0142630776 u — the register rounds it to 0.014263 u.',
          'Now, the fraction: divide 0.0142630776 by the atomic mass 55.93493633 u; in percent the share is the register value 0.0254943 percent — call it 0.0255 percent.',
          'So, the size: a quarter of a hundredth of one percent — real, named, tiny.',
          'Hence the habit: nuclear tables quote ATOMIC masses, so this book rides along and (in 6.2) cancels exactly.',
        ],
        answer: '26 electrons weigh 0.0142630776 u = 0.014263 u, which is 0.0254943 percent (call it 0.0255) of the atom',
        figures: [{ svg: m6ASolSliver(), caption: 'The solution picture: the electron sliver on the iron-56 bar — 26 electrons weigh 0.014263 u of the atom\'s 55.93493633 u, a 0.0255 percent share.' }],
      },
      {
        q: 'Count the atoms in one gram of ²³⁵U (atomic mass 235.0439299 u), then compare the crowd with one gram of ¹²C.',
        solution: [
          'Sol. Take the counting law: atoms per gram = N_A / A, with N_A = 6.02214076 × 10²³ per mole.',
          'Now, the uranium book: 6.02214076 × 10²³ / 235.0439299 = 2.562123 × 10²¹ atoms per gram.',
          'Now, the carbon yardstick: 6.02214076 × 10²³ / 12 = 5.018450633 × 10²² atoms per gram.',
          'So, the compare: the carbon gram holds 19.587 times more atoms — small mass number, big crowd.',
          'Hence the preview: fission every uranium atom at the 200 MeV register and the gram pays 8.21066 × 10¹⁰ J — the 82.1 TJ/kg register 6.4 cashes.',
        ],
        answer: '2.562123 × 10²¹ atoms per gram of ²³⁵U vs 5.018450633 × 10²² per gram of ¹²C — 19.587 times more in carbon',
        figures: [{ svg: m6ASolPerg(), caption: 'The solution picture: the per-gram crowd — one gram of ¹²C holds 5.018450633 × 10²² atoms while one gram of ²³⁵U holds 2.562123 × 10²¹, a 19.587-to-1 ratio.' }],
      },
      {
        q: 'exam-style (JEE Main register): convert one fission\'s 200 MeV into joules using 1 MeV = 1.602176634 × 10⁻¹³ J, and state the result in register form.',
        solution: [
          'Sol. Take the door: 1 MeV = 1.602176634 × 10⁻¹³ J.',
          'Now, multiply: 200 × 1.602176634 × 10⁻¹³ = 3.204353268 × 10⁻¹¹ J.',
          'So, the register: one fission pays 3.204353268 × 10⁻¹¹ J — the number 6.4 builds a power station on.',
          'Check the direction: MeV to joules multiplies; joules to MeV divides by the same door.',
        ],
        answer: '200 MeV = 3.204353268 × 10⁻¹¹ J',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): the A = 40 isobars weigh ⁴⁰Ar 39.9623831225 u, ⁴⁰Ca 39.962590863 u and ⁴⁰K 39.963998166 u. Find the K−Ar gap, order the trio, and explain which member is least stable and why.',
        solution: [
          'Sol. Take the gap: 39.963998166 − 39.9623831225 = 0.0016150435 u.',
          'Now, the order: ⁴⁰K heaviest (39.963998166 u), ⁴⁰Ca middle (39.962590863 u), ⁴⁰Ar lightest (39.9623831225 u).',
          'Now, the stability read: carrying the most mass at the same A means the most energy parked in rest mass — the crowded ledger.',
          'So, the verdict: ⁴⁰K is the trio\'s least stable member, which is exactly why it decays.',
          'Check the arithmetic: the Ca−Ar gap is 0.0002077405 u and the K−Ca gap is 0.001407303 u; they add to the K−Ar gap — the ledger closes.',
        ],
        answer: 'K−Ar gap = 0.0016150435 u; ⁴⁰K carries the most mass at A = 40, so it is the least stable and decays',
        figures: [{ svg: m6ASolTrio(), caption: 'The solution picture: the three A = 40 masses side by side — the K−Ar gap of 0.0016150435 u sits between the lightest and heaviest members of the isobar trio.' }],
      },
      {
        q: 'exam-style (board register): why is the atomic mass unit pinned to ¹²C = 12 u EXACTLY, and in what year did the register adopt it?',
        solution: [
          'Sol. Take the history: the amu was re-pinned on carbon-12 in 1961, replacing scales tied to oxygen and hydrogen.',
          'Now, the why: carbon-12 is stable, abundant, and central to organic chemistry — samples are easy to purify and compare.',
          'Now, the payoff: pinning it at 12 exactly makes the u a DEFINED constant, so every other mass is measured against a fixed zero.',
          'So, the price: the definition costs nothing physical — ¹²C\'s mass becomes 12 u by decree, and the whole register lines up behind it.',
        ],
        answer: 'the amu is pinned to ¹²C = 12 u exactly (adopted 1961) to fix a stable, abundant anchor so every mass is measured against an exact zero',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Nuclear tables quote ATOMIC masses, never bare nuclear masses. Rebuild the argument: why do the electron books cancel in a defect ledger, and what does the Fe-56 electron register weigh?',
        solution: [
          'Sol. Take the two books: the parts column uses Z hydrogen ATOMS (Z electrons ride along); the whole column is the neutral atom (Z electrons ride along too).',
          'Now, the subtraction: Z electrons sit on both sides and cancel exactly, leaving the nuclear ledger plus a binding fee of a few electron-volts per electron.',
          'Now, the register: iron\'s 26 electrons weigh 26 × 0.000548579909065 = 0.0142630776 u — 0.0254943 percent of the atom, call it 0.0255.',
          'So, the verdict: the fee is rounding-scale, and ATOMIC masses are the honest currency — the exact platform 6.2 builds the mass defect on.',
          'Check the hydrogen fee: mp + me − mH = 13.6297 eV of mass — the register rounds it to about 13.6 eV.',
        ],
        answer: 'Z electrons ride both columns and cancel exactly; the surviving fee is electron binding (about 13.6 eV per hydrogen book) — so ATOMIC masses are tabulated and used',
      },
      {
        q: 'Derive the 931.49410242 MeV per u exchange rate from scratch: start from the u in kilograms, cash it as E = mc², and land on MeV.',
        solution: [
          'Sol. Take the unit: 1 u = 1.66053906660 × 10⁻²⁷ kg.',
          'Now, square the speed of light: c² = (2.99792458 × 10⁸)² = 8.987551787 × 10¹⁶ m²/s².',
          'Now, the joule book: 1 u × c² = 1.66053906660 × 10⁻²⁷ × 8.987551787 × 10¹⁶ = 1.4924 × 10⁻¹⁰ J.',
          'Now, the MeV door: divide by 1.602176634 × 10⁻¹³ J per MeV; the register gives 931.49410242 MeV.',
          'Hence the exchange: 1 u of rest mass cashes at 931.49410242 MeV — the rate every defect in this chapter turns into energy.',
        ],
        answer: '1 u × c² = 1.4924 × 10⁻¹⁰ J = 931.49410242 MeV — the exchange rate derived from the u in kg and c²',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod6A: Lesson = {
  id: 'mod-nuclear-arithmetic',
  number: '6.1',
  title: 'Nuclear Arithmetic',
  concepts: [
    'the nucleus: 99.9+ percent of the mass in a tiny pit',
    'Z the proton count, A the mass number, N = A − Z',
    'isotopes: same Z, different A',
    'isobars: same A (the A = 40 trio)',
    'isotones: same N',
    'atomic masses and the electron bookkeeping (0.0255 percent for iron)',
    'atoms per gram = NA/A',
    'the energy ladder: 1 u × c² = 931.49410242 MeV',
  ],
  objectives: [
    'read the nuclide symbol A-over-Z and pull out Z, A and N = A − Z in one subtraction',
    'classify any pair of nuclides as isotopes, isobars or isotones from what they share',
    'explain why nuclear tables quote ATOMIC masses and weigh the electron book for iron and uranium',
    'count atoms per gram with NA/A for carbon-12 and uranium-235',
    'cash the energy ladder: 1 u × c² = 931.49410242 MeV, 1 MeV = 1.602176634e-13 J, 200 MeV = 3.204353268e-11 J',
  ],
  prerequisites: ['mod-de-broglie-matter-waves', 'mod-thought-experiments'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [...m6Ab1, ...m6Ab2, ...m6Ab3, ...m6Ab4, ...m6Ab5, ...m6Ab6, ...m6Ab7, ...m6Ab8, ...m6Ab9],
}

export { lessonMod6A }

/* ==================================================================
/**
 * SEAT B — lesson 6.2 "The Mass Defect" (id mod-mass-defect, export
 * lessonMod6B). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to
 * assemble into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/
 * GROUND.md (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch06-wip/v-mod6B.ts (58/58 GREEN) — the
 * engine wins over prose. The SEAT B register: the law Δm = Z·mH + N·mn -
 * M_atom (ATOMIC masses, the electron books canceled) with EB = Δm·c² cashed
 * at 931.49410242 MeV per u; the deuteron ledger 2.016489947848 -
 * 2.01410177812 → Δm = 0.0023881701 u → EB = 2.224566 MeV = 3.563818e-13 J →
 * 1.112283 MeV per nucleon; helium-4 4.032979895696 - 4.00260325413 → Δm =
 * 0.030376641 u → EB = 28.2956 MeV = 4.533396e-12 J → 7.0739 per nucleon
 * (the +5.9616 leap over the deuteron); the light ladder C-12 Δm 0.0989397 →
 * 92.1617 → 7.6801, N-14 Δm 0.1123556 → 104.6598 → 7.4750, O-16 Δm 0.1370050
 * → 127.6193 → 7.9762; the iron peak Fe-56 26·mH + 30·mn = 56.4633983 u →
 * Δm 0.528462 u → EB 492.2537 MeV = 7.886862e-11 J → 8.7904, Fe-58 8.7923,
 * Ni-62 ledger 62.513708 u → Δm 0.585363 u → EB 545.2612 MeV → 8.7946 — THE
 * TRUE PEAK, +0.0042 over Fe-56; the heavy tail U-238 239.9849807 u → Δm
 * 1.9341924 u → EB 1801.69 MeV → 7.5701, Ra-226 Δm 1.8589514 u → 1731.60 MeV
 * → 7.6625; the two arms off the 8.5 terrace — fusion 8.5 - 7.0739 = 1.4261,
 * fission 8.5 - 7.5701 = 0.93 per nucleon; the electron books — iron's 26
 * electrons weigh 0.014263 u (0.0255 percent of the atom), the electron
 * binding fee under one millionth of the 0.528462 u defect; the H-1 atom
 * lighter than proton + electron by about 13.6 eV of atomic binding; sliver
 * percents for the bar figures — deuteron 0.12, Fe-56 0.94, U-238 0.81.
 * Constants: 1 u = 1.66053906660 × 10⁻²⁷ kg; 1 u·c² = 931.49410242 MeV =
 * 1.4924e-10 J; 1 MeV = 1.602176634e-13 J; mH = 1.007825031898 u,
 * mn = 1.00866491595 u, mp = 1.007276466621 u, me = 0.000548579909065 u;
 * AME2020 atomic masses M(²H) = 2.01410177812, M(⁴He) = 4.00260325413,
 * M(¹²C) = 12 exact (adopted 1961), M(¹⁴N) = 14.00307400443,
 * M(¹⁶O) = 15.99491461957, M(⁵⁶Fe) = 55.93493633, M(⁵⁸Fe) = 57.93327443,
 * M(⁶²Ni) = 61.92834537, M(²²⁶Ra) = 226.0254098, M(²³⁸U) = 238.05078826.
 *
 * Quiz key [4,2,3,1,3] (probed FREE against the live shipped library;
 * pairwise Hamming ≥ 3 book-wide). Prerequisites: mod-nuclear-arithmetic,
 * mod-einsteins-equation. Sources: codata-2018, ame2020-atomic-masses,
 * openstax-up3-matter-waves, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the CODATA-2018 constants
 * and the AME2020 mass register are cited and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Bpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // the defect sliver, warnings, the too-small marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Br = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6B SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no caret ^; superscripts are Unicode)                               */
/* ------------------------------------------------------------------ */
const m6Bsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Btxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Bpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m6Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Br(x)}" y="${m6Br(y)}" font-family="${m6Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m6Br(x)}" y="${m6Br(y)}" font-family="${m6Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Bline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Bpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Br(x1)}" y1="${m6Br(y1)}" x2="${m6Br(x2)}" y2="${m6Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Bdot = (x: number, y: number, color = m6Bpal.ink, r = 3.5): string =>
  `<circle cx="${m6Br(x)}" cy="${m6Br(y)}" r="${r}" fill="${color}"/>`

const m6Bcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Br(cx)}" cy="${m6Br(cy)}" r="${m6Br(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Brect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Br(x)}" y="${m6Br(y)}" width="${m6Br(w)}" height="${m6Br(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Bpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Barrow = (x1: number, y1: number, x2: number, y2: number, color = m6Bpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Bline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Br(x2)},${m6Br(y2)} ${m6Br(bx + px * 4.5)},${m6Br(by + py * 4.5)} ${m6Br(bx - px * 4.5)},${m6Br(by - py * 4.5)}" fill="${color}"/>`
}

/* a horizontal ledger bar with its value label inside */
const m6Bbar = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor = m6Bpal.ink): string =>
  m6Brect(x, y, w, h, fill, stroke, 1.8, 6) +
  m6Btxt(x + w / 2, y + h / 2 + 4.5, label, 12.5, labelColor, 'middle', '600')

/* ------------------------------------------------------------------ */
/* m6B figure builders (body figures F1..F4, solution figures)         */
/* ------------------------------------------------------------------ */

/* F1 — the biscuit-joinery mass-defect panel */
const m6BFig1 = (): string => {
  const scale = (x: number): string => m6Brect(x, 208, 250, 18, m6Bpal.panel, m6Bpal.amber, 2, 4) +
    m6Brect(x + 105, 226, 40, 16, m6Bpal.sep, m6Bpal.amber, 2, 3)
  const biscuit = (x: number, y: number, stroke: string): string =>
    m6Bcircle(x, y, 30, stroke, 2.4, m6Bpal.panel2)
  return m6Bsvg(680, 300, 'Two biscuits stuck together weigh a hair less than the two apart: the mass defect as kitchen joinery', [
    m6Btxt(340, 30, 'The kitchen scale says the joined pair weighs less', 15, m6Bpal.greenInk, 'middle', '700'),
    scale(30),
    biscuit(115, 130, m6Bpal.amber),
    biscuit(195, 130, m6Bpal.amber),
    m6Btxt(155, 178, 'two biscuits, apart', 12.5, m6Bpal.ink, 'middle', '600'),
    m6Btxt(155, 262, 'scale: mₕ + mₙ = 2.016489947848 u', 12.5, m6Bpal.greenInk, 'middle', '700'),
    scale(400),
    biscuit(485, 130, m6Bpal.green),
    biscuit(545, 130, m6Bpal.green),
    m6Btxt(515, 178, 'the same two, stuck', 12.5, m6Bpal.ink, 'middle', '600'),
    m6Btxt(525, 262, 'scale: M(²H) = 2.01410177812 u', 12.5, m6Bpal.greenInk, 'middle', '700'),
    m6Bdot(332, 285, m6Bpal.red, 5),
    m6Btxt(348, 290, 'the sticking ate a crumb: Δm = 0.0023881701 u → energy', 12, m6Bpal.red, 'start', '600'),
    m6Barrow(255, 130, 425, 130, m6Bpal.teal, 2.4),
    m6Btxt(340, 116, 'press them together', 12, m6Bpal.tealInk, 'middle', '600'),
  ])
}

/* F2 — the deuteron ledger bar, the 0.0023881701 u sliver drawn fat */
const m6BFig2 = (): string => {
  const x0 = 60, full = 560, y1 = 92, y2 = 172, bh = 40
  return m6Bsvg(680, 300, 'The deuteron ledger: the parts bar 2.016489947848 u against the atom bar 2.01410177812 u, the 0.0023881701 u defect sliver drawn fat', [
    m6Btxt(340, 30, 'The deuteron ledger, zoomed to the last crumb', 15, m6Bpal.greenInk, 'middle', '700'),
    m6Bbar(x0, y1, full, bh, m6Bpal.panel2, m6Bpal.amber, 'the parts: 1 × mₕ + 1 × mₙ = 2.016489947848 u'),
    m6Btxt(x0, y1 - 14, 'weighed apart: one hydrogen atom plus one free neutron', 12, m6Bpal.amber, 'start', '600'),
    m6Bbar(x0, y2, full, bh, m6Bpal.panel, m6Bpal.green, 'the atom: M(²H) = 2.01410177812 u'),
    m6Brect(x0 + full, y2, 60, bh, m6Bpal.red, m6Bpal.red, 1.8, 6),
    m6Btxt(670, y2 + bh + 22, 'Δm = 0.0023881701 u', 12.5, m6Bpal.red, 'end', '700'),
    m6Btxt(x0, y2 + bh + 46, 'the red sliver is drawn fat so you can see it; the true crumb is 0.12 percent of the bar', 12, m6Bpal.tealInk, 'start', '600'),
    m6Barrow(x0 + full - 4, y1 + bh + 10, x0 + full + 26, y2 + 10, m6Bpal.teal, 2.2, '4 3'),
    m6Btxt(340, 286, 'cash the crumb at 931.49410242 MeV per u and EB = 2.224566 MeV', 12.5, m6Bpal.orange, 'middle', '700'),
  ])
}

/* F3 — the BE/A curve: the ladder points, the terrace, the Ni-62 crown */
const m6BFig3 = (): string => {
  const xA = (a: number): number => 70 + (a / 250) * 590
  const yB = (b: number): number => 360 - (b / 9.6) * 320
  const pts = [[2, 1.112283], [4, 7.0739], [12, 7.6801], [14, 7.4750], [16, 7.9762], [56, 8.7904], [58, 8.7923], [62, 8.7946], [88, 7.6625], [238, 7.5701]]
  const curve = pts.map(p => `${m6Br(xA(p[0]))},${m6Br(yB(p[1]))}`)
  return m6Bsvg(700, 420, 'The binding energy per nucleon curve: steep climb from the deuteron, wobble through the light ladder, the 8.5 terrace, the nickel-62 crown at 8.7946, the gentle fall to uranium-238', [
    m6Bline(70, 40, 70, 360, m6Bpal.ink, 2),
    m6Bline(70, 360, 665, 360, m6Bpal.ink, 2),
    m6Btxt(384, 402, 'A (the nucleon count)', 13, m6Bpal.ink, 'middle', '600'),
    m6Btxt(140, 46, 'BE/A (MeV per nucleon)', 13, m6Bpal.ink, 'middle', '600'),
    m6Btxt(56, 360 + 4, '0', 11.5, m6Bpal.amber, 'end', '600'),
    m6Btxt(56, m6Br(yB(2)) + 4, '2', 11.5, m6Bpal.amber, 'end', '600'),
    m6Btxt(56, m6Br(yB(4)) + 4, '4', 11.5, m6Bpal.amber, 'end', '600'),
    m6Btxt(56, m6Br(yB(6)) + 4, '6', 11.5, m6Bpal.amber, 'end', '600'),
    m6Btxt(56, m6Br(yB(8)) + 4, '8', 11.5, m6Bpal.amber, 'end', '600'),
    m6Btxt(m6Br(xA(50)), 378, '50', 11.5, m6Bpal.amber, 'middle', '600'),
    m6Btxt(m6Br(xA(100)), 378, '100', 11.5, m6Bpal.amber, 'middle', '600'),
    m6Btxt(m6Br(xA(150)), 378, '150', 11.5, m6Bpal.amber, 'middle', '600'),
    m6Btxt(m6Br(xA(200)), 378, '200', 11.5, m6Bpal.amber, 'middle', '600'),
    m6Bline(100, m6Br(yB(8.5)), 660, m6Br(yB(8.5)), m6Bpal.grid, 2, '7 5'),
    m6Btxt(652, m6Br(yB(8.5)) - 10, 'the 8.5 terrace', 12, m6Bpal.tealInk, 'end', '700'),
    m6Bpoly(curve, m6Bpal.green, 2.6),
    m6Bdot(m6Br(xA(2)), m6Br(yB(1.112283)), m6Bpal.orange, 4),
    m6Btxt(m6Br(xA(2)) + 6, m6Br(yB(1.112283)) + 16, '²H 1.112283', 11.5, m6Bpal.orange, 'start', '700'),
    m6Bdot(m6Br(xA(4)), m6Br(yB(7.0739)), m6Bpal.orange, 4),
    m6Btxt(m6Br(xA(4)) + 8, m6Br(yB(7.0739)) + 16, '⁴He 7.0739', 11.5, m6Bpal.orange, 'start', '700'),
    m6Bdot(m6Br(xA(12)), m6Br(yB(7.6801)), m6Bpal.teal, 4),
    m6Bdot(m6Br(xA(16)), m6Br(yB(7.9762)), m6Bpal.teal, 4),
    m6Bdot(m6Br(xA(56)), m6Br(yB(8.7904)), m6Bpal.amber, 4.5),
    m6Btxt(m6Br(xA(56)), m6Br(yB(8.7904)) + 30, '⁵⁶Fe 8.7904', 11.5, m6Bpal.amber, 'middle', '700'),
    m6Bdot(m6Br(xA(58)), m6Br(yB(8.7923)), m6Bpal.amber, 4.5),
    m6Bdot(m6Br(xA(62)), m6Br(yB(8.7946)), m6Bpal.red, 5.5),
    m6Bcircle(m6Br(xA(62)), m6Br(yB(8.7946)), 11, m6Bpal.red, 2.2),
    m6Btxt(m6Br(xA(62)) + 18, m6Br(yB(8.7946)) - 14, '⁶²Ni 8.7946 — the true peak', 12.5, m6Bpal.red, 'start', '700'),
    m6Bdot(m6Br(xA(88)), m6Br(yB(7.6625)), m6Bpal.mid, 4),
    m6Btxt(m6Br(xA(88)) + 6, m6Br(yB(7.6625)) + 20, '²²⁶Ra 7.6625', 11.5, m6Bpal.greenInk, 'start', '700'),
    m6Bdot(m6Br(xA(238)), m6Br(yB(7.5701)), m6Bpal.mid, 4),
    m6Btxt(m6Br(xA(238)) - 8, m6Br(yB(7.5701)) + 22, '²³⁸U 7.5701', 11.5, m6Bpal.greenInk, 'end', '700'),
    m6Btxt(430, 40, 'every nucleus, one curve', 12.5, m6Bpal.greenInk, 'middle', '600'),
  ])
}

/* F4 — the two-arms panel: fusion up from He-4, fission down from U-238 */
const m6BFig4 = (): string => {
  const xA = (a: number): number => 70 + (a / 250) * 590
  const yB = (b: number): number => 300 - (b / 9.6) * 240
  const pts = [[2, 1.112283], [4, 7.0739], [12, 7.6801], [16, 7.9762], [56, 8.7904], [62, 8.7946], [88, 7.6625], [238, 7.5701]]
  const curve = pts.map(p => `${m6Br(xA(p[0]))},${m6Br(yB(p[1]))}`)
  return m6Bsvg(700, 340, 'The two arms of the curve: fusion climbs from helium-4 toward the 8.5 terrace gaining 1.4261 MeV per nucleon, fission slides from uranium-238 gaining 0.93', [
    m6Btxt(340, 28, 'One terrace, two roads downhill of it — and both roads PAY', 15, m6Bpal.greenInk, 'middle', '700'),
    m6Brect(100, m6Br(yB(8.5)) - 8, 560, 16, m6Bpal.panel, m6Bpal.sep, 1.6, 4),
    m6Btxt(652, m6Br(yB(8.5)) + 4, '8.5 terrace', 12, m6Bpal.tealInk, 'end', '700'),
    m6Bpoly(curve, m6Bpal.green, 2.6),
    m6Bline(70, 44, 70, 300, m6Bpal.ink, 2),
    m6Bline(70, 300, 665, 300, m6Bpal.ink, 2),
    m6Bdot(m6Br(xA(4)), m6Br(yB(7.0739)), m6Bpal.orange, 5),
    m6Btxt(m6Br(xA(4)), m6Br(yB(7.0739)) + 22, '⁴He 7.0739', 12, m6Bpal.orange, 'middle', '700'),
    m6Barrow(m6Br(xA(4)) + 10, m6Br(yB(7.0739)) - 8, m6Br(xA(30)) + 10, m6Br(yB(8.1)) - 6, m6Bpal.orange, 3),
    m6Btxt(150, 200, 'FUSION: climb the left arm', 12.5, m6Bpal.orange, 'start', '700'),
    m6Btxt(150, 218, 'gain 8.5 − 7.0739 = 1.4261 MeV per nucleon', 12.5, m6Bpal.orange, 'start', '600'),
    m6Bdot(m6Br(xA(238)), m6Br(yB(7.5701)), m6Bpal.teal, 5),
    m6Btxt(m6Br(xA(238)) - 6, m6Br(yB(7.5701)) + 22, '²³⁸U 7.5701', 12, m6Bpal.tealInk, 'end', '700'),
    m6Barrow(m6Br(xA(238)) - 10, m6Br(yB(7.5701)) - 8, m6Br(xA(140)), m6Br(yB(8.0)) - 4, m6Bpal.teal, 3),
    m6Btxt(470, 200, 'FISSION: slide the right arm', 12.5, m6Bpal.tealInk, 'start', '700'),
    m6Btxt(688, 218, 'gain 8.5 − 7.5701 = 0.93 MeV per nucleon', 12.5, m6Bpal.tealInk, 'end', '600'),
    m6Btxt(360, 322, 'both walks end nearer the peak, and nearer the peak means more glue per nucleon', 12, m6Bpal.greenInk, 'middle', '600'),
  ])
}

/* solution figure — the Fe-56 ledger bar for the exam-style full-ledger item */
const m6BSolFe = (): string => {
  const x0 = 60, full = 560, y1 = 78, y2 = 148, bh = 38
  const atomW = full * (55.93493633 / 56.4633983)
  return m6Bsvg(680, 258, 'The iron-56 solution ledger: parts 56.4633983 u against the atom 55.93493633 u, the 0.528462 u defect worth 492.2537 MeV', [
    m6Btxt(340, 28, 'The iron ledger, solved: parts, atom, defect', 14.5, m6Bpal.greenInk, 'middle', '700'),
    m6Bbar(x0, y1, full, bh, m6Bpal.panel2, m6Bpal.amber, 'parts: 26 × mH + 30 × mn = 56.4633983 u'),
    m6Bbar(x0, y2, atomW, bh, m6Bpal.panel, m6Bpal.green, 'atom ⁵⁶Fe: 55.93493633 u'),
    m6Brect(x0 + atomW, y2, full - atomW, bh, m6Bpal.red, m6Bpal.red, 1.8, 6),
    m6Btxt(x0 + full + 4, y2 + bh / 2 + 4, 'Δm 0.528462 u', 12, m6Bpal.red, 'end', '700'),
    m6Btxt(x0, y2 + bh + 30, 'the sliver is drawn fat; the true defect is 0.94 percent of the parts bar', 12, m6Bpal.tealInk, 'start', '600'),
    m6Btxt(340, 240, 'cash it: 0.528462 × 931.49410242 = 492.2537 MeV, ÷ 56 = 8.7904 per nucleon', 12.5, m6Bpal.orange, 'middle', '700'),
  ])
}

/* solution figure — the U-238 ledger bar for the exam-style heavy-tail item */
const m6BSolU = (): string => {
  const x0 = 60, full = 560, y1 = 78, y2 = 148, bh = 38
  const atomW = full * (238.05078826 / 239.9849807)
  return m6Bsvg(680, 258, 'The uranium-238 solution ledger: parts 239.9849807 u against the atom 238.05078826 u, the 1.9341924 u defect worth 1801.69 MeV', [
    m6Btxt(340, 28, 'The uranium ledger, solved: parts, atom, defect', 14.5, m6Bpal.greenInk, 'middle', '700'),
    m6Bbar(x0, y1, full, bh, m6Bpal.panel2, m6Bpal.amber, 'parts: 92 × mH + 146 × mn = 239.9849807 u'),
    m6Bbar(x0, y2, atomW, bh, m6Bpal.panel, m6Bpal.green, 'atom ²³⁸U: 238.05078826 u'),
    m6Brect(x0 + atomW, y2, full - atomW, bh, m6Bpal.red, m6Bpal.red, 1.8, 6),
    m6Btxt(x0 + full + 4, y2 + bh / 2 + 4, 'Δm 1.9341924 u', 12, m6Bpal.red, 'end', '700'),
    m6Btxt(x0, y2 + bh + 30, 'the sliver is drawn fat; the true defect is 0.81 percent of the parts bar', 12, m6Bpal.tealInk, 'start', '600'),
    m6Btxt(340, 240, 'cash it: 1.9341924 × 931.49410242 = 1801.69 MeV, ÷ 238 = 7.5701 per nucleon', 12.5, m6Bpal.orange, 'middle', '700'),
  ])
}

/* solution figure — the two-arms mini panel for the two-arms argument item */
const m6BSolArms = (): string => {
  const xA = (a: number): number => 60 + (a / 250) * 540
  const yB = (b: number): number => 218 - (b / 9.6) * 160
  const pts = [[2, 1.112283], [4, 7.0739], [12, 7.6801], [16, 7.9762], [56, 8.7904], [62, 8.7946], [88, 7.6625], [238, 7.5701]]
  const curve = pts.map(p => `${m6Br(xA(p[0]))},${m6Br(yB(p[1]))}`)
  return m6Bsvg(680, 268, 'The two-arms solution picture: helium-4 at 7.0739 climbs to the terrace for a 1.4261 gain, uranium-238 at 7.5701 slides for a 0.93 gain', [
    m6Btxt(340, 26, 'Price both walks from the terrace at 8.5', 14.5, m6Bpal.greenInk, 'middle', '700'),
    m6Bline(60, m6Br(yB(8.5)), 630, m6Br(yB(8.5)), m6Bpal.grid, 2, '7 5'),
    m6Btxt(626, m6Br(yB(8.5)) - 8, '8.5', 11.5, m6Bpal.tealInk, 'end', '700'),
    m6Bpoly(curve, m6Bpal.green, 2.6),
    m6Bdot(m6Br(xA(4)), m6Br(yB(7.0739)), m6Bpal.orange, 5),
    m6Btxt(m6Br(xA(4)) + 8, m6Br(yB(7.0739)) + 16, '⁴He 7.0739', 12, m6Bpal.orange, 'start', '700'),
    m6Barrow(m6Br(xA(4)) + 12, m6Br(yB(7.0739)) - 6, m6Br(xA(36)), m6Br(yB(8.3)) - 4, m6Bpal.orange, 3),
    m6Btxt(130, 236, 'up: 8.5 − 7.0739 = 1.4261', 12, m6Bpal.orange, 'start', '700'),
    m6Bdot(m6Br(xA(238)), m6Br(yB(7.5701)), m6Bpal.teal, 5),
    m6Btxt(m6Br(xA(238)) - 8, m6Br(yB(7.5701)) + 16, '²³⁸U 7.5701', 12, m6Bpal.tealInk, 'end', '700'),
    m6Barrow(m6Br(xA(238)) - 12, m6Br(yB(7.5701)) - 6, m6Br(xA(150)), m6Br(yB(8.35)) - 2, m6Bpal.teal, 3),
    m6Btxt(420, 236, 'down: 8.5 − 7.5701 = 0.93', 12, m6Bpal.tealInk, 'start', '700'),
    m6Btxt(340, 258, 'both arrows end nearer the peak — both walks release energy', 12, m6Bpal.greenInk, 'middle', '600'),
  ])
}

/* ------------------------------------------------------------------ */
/* m6B prose blocks — section 1: the missing grams                     */
/* ------------------------------------------------------------------ */
const m6Bb1: Block[] = [
  { kind: 'heading', text: 'The Missing Grams: Weighing the Parts of a Whole' },
  { kind: 'para', text: 'Lesson 6.1 counted the nucleus. You can name any nucleus by two numbers now: Z protons and N neutrons, A = Z + N in total. This lesson weighs those parts. And the kitchen scale delivers a surprise. Weigh the parts separately. Weigh the finished nucleus. The parts weigh MORE. Not by much — a few thousandths of a percent. But by enough to light cities, and by enough to make stars shine. The missing mass is not lost. It was spent, and Einstein told us exactly where spent mass goes.' },
  { kind: 'para', text: 'Show, before tell. Take two soft biscuits from the tin. Weigh them apart: the scale says one number. Now press them hard together and weigh the pair again. The joined pair is a hair lighter than the two apart. Nothing vanished — the sticking cost a crumb, and the crumb left the biscuits as a puff of energy. Nuclei do the same trick. Protons and neutrons, falling together and binding, pay for the bond out of their own mass. The account book is exact: mass paid, energy released.' },
  { kind: 'figure', caption: 'The biscuit-joinery picture of the mass defect: two parts apart weigh 2.016489947848 u on the deuteron ledger, the stuck pair weighs 2.01410177812 u, and the 0.0023881701 u crumb left as energy. Every nucleus repeats this story with more biscuits.', svg: m6BFig1() },
  { kind: 'para', text: 'Here is the name for the missing bit. The mass defect (say it: DEF-ect) is the amount by which the separate parts of a nucleus outweigh the nucleus itself. It is written Δm, say delta-m, and it is always positive for a nucleus that holds together. The defect is small: for the deuteron, the two-biscuit nucleus, it is 0.0023881701 u — about 0.12 percent of the parts bar. For iron it is 0.528462 u. For uranium-238 it is 1.9341924 u. The defect grows with size, and that growth is the whole drama of this lesson.' },
  { kind: 'callout', tone: 'definition', title: 'Mass defect — the formal book', text: 'A nucleus of proton number Z and neutron number N is said to have a mass defect Δm if the mass of its parts, weighed separately as Z hydrogen atoms and N free neutrons, exceeds the mass of the neutral atom itself: Δm = Z·mₕ + N·mₙ − M_atom. The defect is positive for every bound nucleus. In five-year-old words: the box of bricks weighs less than the bricks loose in your hands, because building the box cost a crumb — and the crumb left the building as light.' },
  { kind: 'para', text: "Where did the crumb go? You already own the answer from mod-einsteins-equation: Einstein's ledger, E = mc². A loss of mass Δm can leave as an energy Δm × c². The energy the build paid out has a name: the binding energy (gloss: the energy you would have to PAY to pull the nucleus completely apart). If building released EB, unbuilding costs exactly EB. The nucleus is a bank: the deposit was mass, the withdrawal is glue." },
  { kind: 'equation', latex: 'EB = \\Delta m\\, c^2', note: "Einstein's cash desk: a mass defect Δm leaves as binding energy EB. With Δm in u, multiply by 931.49410242 to get MeV." },
  { kind: 'para', text: 'One honest trick before we weigh anything. Chemists and nuclear physicists both use ATOMIC masses — the mass of the whole neutral atom, electrons included — because tables list atoms, not bare nuclei. Is that cheating? No, and the reason is beautiful bookkeeping: each hydrogen atom in the parts column carries one electron, and the target atom carries Z electrons too. Subtract the two columns and the electrons cancel, book against book. You will watch that cancellation happen step by step in the derivation below. For now, trust it: the atomic ledger is the honest ledger.' },
  { kind: 'para', text: 'Last tool: the exchange rate between mass and energy. The atomic mass unit u, glossed in 6.1 and pinned to carbon-12 in 1961, converts to energy once, forever: 1 u × c² = 931.49410242 MeV. Memorize that one number and every defect becomes cash at a single multiplication. In joules, the same u is 1.4924 × 10⁻¹⁰ J, and 1 MeV is 1.602176634 × 10⁻¹³ J. Three rates, one physics.' },
]

/* ------------------------------------------------------------------ */
/* m6B prose blocks — section 2: the deuteron ledger                   */
/* ------------------------------------------------------------------ */
const m6Bb2: Block[] = [
  { kind: 'heading', text: 'The Deuteron Ledger: The Smallest Case, Worked Slowly' },
  { kind: 'para', text: "Start with the smallest nucleus that has any glue at all. The deuteron (gloss: the nucleus of heavy hydrogen, ²H — one proton shaking hands with one neutron) is nature's tiniest two-particle bound state. It is perfect for a first ledger because every column holds a single entry. Weigh the parts: one hydrogen atom, one free neutron. Weigh the whole: one deuterium atom. Subtract. Cash the difference at 931.49410242 MeV per u. Four moves, and you own the binding energy of the weakest handshake in nuclear physics." },
  { kind: 'para', text: 'Run the numbers with me. The parts: 1 × mₕ = 1.007825031898 u and 1 × mₙ = 1.00866491595 u. Their sum is 2.016489947848 u. The whole: the ²H atom weighs 2.01410177812 u. The defect: Δm = 2.016489947848 − 2.01410177812 = 0.0023881701 u, the CODATA register value. Cash it: EB = 0.0023881701 × 931.49410242 = 2.224566 MeV. In joules that is 2.224566 × 1.602176634 × 10⁻¹³ = 3.563818 × 10⁻¹³ J. Split it between the two nucleons: 1.112283 MeV per nucleon. Every number here is engine-checked; nothing is invented.' },
  { kind: 'figure', caption: 'The deuteron ledger bar: the parts bar reads 2.016489947848 u, the atom bar 2.01410177812 u, and the red sliver between them is the defect Δm = 0.0023881701 u — drawn fat, since the true crumb is only 0.12 percent of the bar. Cashing the crumb gives EB = 2.224566 MeV.', svg: m6BFig2() },
  { kind: 'para', text: "Feel the size of that energy. 3.563818 × 10⁻¹³ J sounds tiny — and it is, at one bond. But it is enormous for a two-particle handshake: gammas of exactly this energy can split deuterons back apart, and no chemistry ever matches it. A chemical bond runs in electron-volts; this bond runs in MILLIONS of electron-volts. That gulf — a factor of a million — is the wall between the periodic table's world and the nucleus's world, and the mass defect is where the wall is built." },
  { kind: 'derivation', title: 'The atomic-mass ledger: why the electron books cancel', statement: 'Claim: Δm built from ATOMIC masses, Δm = Z·mₕ + N·mₙ − M_atom, is honest — the electrons cancel book against book, leaving the nuclear ledger plus a fee too small to see.', steps: [
    { label: 'Split the hydrogen book', formula: 'm_H = m_p + m_e - 13.6\\,\\text{eV}/c^2', explanation: 'Each hydrogen ATOM is a proton plus an electron, minus about 13.6 eV of atomic binding. The engine confirms the mass gap: me + mp − mH = 13.6297 eV worth of mass — call it about 13.6 eV, the register rounding.' },
    { label: 'Split the target atom', formula: 'M_{atom} = M_{nucleus} + Z\\,m_e - E_{el}/c^2', explanation: 'The neutral target atom carries exactly Z electrons too, minus their own electron-binding energy E_el. Same class of book, same tiny scale.' },
    { label: 'Subtract the two columns', formula: '\\Delta m = Z\\,m_H + N\\,m_n - M_{atom} = Z\\,m_p + N\\,m_n - M_{nucleus} + (E_{el} - Z\\times 13.6\\,\\text{eV})/c^2', explanation: 'Watch the Z electrons walk out: Z·mₑ rides BOTH columns and cancels exactly. What survives is the nuclear ledger plus one electron-binding fee.' },
    { label: 'Price the fee', formula: '26\\times 13.6\\,\\text{eV} = 353.6\\,\\text{eV} \\Rightarrow 3.8\\times 10^{-7}\\,\\text{u}', explanation: 'For iron, all 26 electrons bind to the tune of a few hundred electron-volts — under one millionth of the 0.528462 u defect. The electrons themselves weigh 0.014263 u (0.0255 percent of the atom), but they CANCEL; only the binding fee survives, and it is rounding-scale.' },
  ], result: 'So Δm = Z·mₕ + N·mₙ − M_atom equals the nuclear ledger with the electron books canceled; the surviving fee is under a millionth of the big defects. ATOMIC masses are the honest currency, exactly because the books balance.' },
  { kind: 'para', text: 'The picture above is worth a second look. Both bars look equal — of course they do, the difference is 0.12 percent. The red sliver is drawn fat on purpose. When you work your own ledgers, remember that honesty: the defect is REAL but it never stretches the bar. Exam papers love this invisibility — they will show you an atomic mass table and ask for the binding energy, betting you forget that the parts must be summed BEFORE the subtraction. The recipe never changes: parts, whole, subtract, cash.' },
]

/* ------------------------------------------------------------------ */
/* m6B prose blocks — section 3: helium-4, the leap                    */
/* ------------------------------------------------------------------ */
const m6Bb3: Block[] = [
  { kind: 'heading', text: 'Helium-4: The Leap to Seven' },
  { kind: 'para', text: 'Now add one proton and one neutron to the deuteron. The new nucleus is helium-4 — the alpha particle of chapter 6.3, the helium of party balloons. Four nucleons: two protons, two neutrons. Run the same four-move ledger. Parts: 2 × mₕ + 2 × mₙ = 2.015650063796 + 2.0173298319 = 4.032979895696 u. Whole: the ⁴He atom weighs 4.00260325413 u. Defect: Δm = 0.030376641 u (the register value). Cash it: EB = 0.030376641 × 931.49410242 = 28.2956 MeV — that is 4.533396 × 10⁻¹² J.' },
  { kind: 'para', text: "The surprise is not the total. It is the SHARE. Divide by four nucleons: 28.2956/4 = 7.0739 MeV per nucleon. Compare the deuteron's 1.112283. The per-nucleon glue JUMPS by 7.0739 - 1.112283 = 5.9616 MeV when you add just two more nucleons. More than six times the glue per nucleon, from a doubling of the crowd. Why? Look at the geometry. The deuteron is one handshake: each nucleon holds exactly one partner. Helium-4 is a closed little square: every nucleon touches ALL THREE others. Bonds do not add — they multiply." },
  { kind: 'para', text: "This is why ⁴He is called the cliff-edge isotope. Below it, the per-nucleon curve climbs like a cliff face; above it, the climb flattens. The deuteron is the wobbly doorstep, helium-4 is the fortress. Keep ⁴He's number in your pocket: 28.2956 MeV total, 7.0739 per nucleon. Chapter 6.3 will meet it leaving radium nuclei as alpha particles, and chapter 6.4 will price it as the FUEL of fusion — precisely because its 7.0739 leaves so much room below the 8.5 terrace." },
  { kind: 'callout', tone: 'insight', title: 'Why per nucleon is the fair currency', text: "Total binding energy grows with size: uranium-238 carries 1801.69 MeV of glue against helium-4's 28.2956 MeV. Does that make uranium 63 times \"better bound\"? No. Spread the uranium glue over its 238 nucleons and each gets 7.5701 MeV; spread helium's over four and each gets 7.0739 MeV. Only the per-nucleon number measures how tightly ONE nucleon is held — which is what fusion and fission actually buy and sell. The fair currency is EB/A, and the whole curve of this lesson is drawn in it." },
]

/* ------------------------------------------------------------------ */
/* m6B prose blocks — section 4: the light ladder                      */
/* ------------------------------------------------------------------ */
const m6Bb4: Block[] = [
  { kind: 'heading', text: 'The Light Ladder: Carbon, Nitrogen, Oxygen' },
  { kind: 'para', text: 'Climb further up the periodic table and the ledger keeps working, entry after entry. Carbon-12: six protons, six neutrons, and an atomic mass of 12 u EXACTLY — the definition the whole u-scale hangs on. Its parts sum to 6 × mₕ + 6 × mₙ = 12.098939687 u, so the defect is 0.0989397 u. Cash it: EB = 0.0989397 × 931.49410242 = 92.1617 MeV, and the share is 92.1617/12 = 7.6801 MeV per nucleon. Nitrogen-14: defect 0.1123556 u, EB = 104.6598 MeV, share 104.6598/14 = 7.4750. Oxygen-16: defect 0.1370050 u, EB = 127.6193 MeV, share 127.6193/16 = 7.9762.' },
  { kind: 'para', text: "Read the LAST column of the table below downward and notice the wobble. From ⁴He the shares hover near seven or eight — the cliff is behind us — but the ladder is NOT a smooth staircase. Nitrogen-14 dips to 7.4750, BELOW carbon-12's 7.6801, even though nitrogen has more nucleons. Why? Nitrogen is odd-odd: seven protons and seven neutrons, no complete pairs, a nucleus with two odd socks and no drawer to fold them into. Pairing pays a small premium, and ¹⁴N misses it. The dip is real, engine-checked, and a favorite exam trap — do not assume the share only rises." },
  { kind: 'table', caption: 'The light ladder: four moves per rung — parts, whole, defect, cash — and the share each nucleon carries.', head: ['Nucleus', 'Z', 'N', 'Δm (u)', 'EB (MeV)', 'EB/A (MeV per nucleon)'], rows: [
    ['²H (deuteron)', '1', '1', '0.0023881701', '2.224566', '1.112283'],
    ['⁴He', '2', '2', '0.030376641', '28.2956', '7.0739'],
    ['¹²C', '6', '6', '0.0989397', '92.1617', '7.6801'],
    ['¹⁴N', '7', '7', '0.1123556', '104.6598', '7.4750'],
    ['¹⁶O', '8', '8', '0.1370050', '127.6193', '7.9762'],
  ] },
  { kind: 'para', text: "Also notice what the totals are doing: they grow without pause — 2.22, 28.30, 92.16, 104.66, 127.62 MeV. Bigger nuclei, more bonds, bigger totals. But the SHARES have stopped growing like the totals do; they stroll toward eight. That flattening is the lesson's destination: total glue keeps climbing forever, glue per nucleon saturates. A nucleus does not care how rich its neighbor is; it cares about its own allowance." },
  { kind: 'para', text: "Practice the rhythm once more on oxygen, the ladder's top rung here. Parts: 8 × mₕ + 8 × mₙ = 16.1319196 u. Whole: 15.99491461957 u. Defect: 0.1370050 u. Cash: 127.6193 MeV. Share: 7.9762. Four moves, twenty seconds, one honest number. The rhythm you are building — parts, whole, subtract, cash, divide — is the SAME rhythm every exam problem in this chapter beats to. Nothing new arrives later; only bigger ledgers do." },
]

/* ------------------------------------------------------------------ */
/* m6B prose blocks — section 5: the iron peak                         */
/* ------------------------------------------------------------------ */
const m6Bb5: Block[] = [
  { kind: 'heading', text: 'The Iron Peak and the Honest Crown' },
  { kind: 'para', text: 'Iron sits at the bottom of meteorites, at the core of Earth, and at the center of every steel beam — and its nucleus is the reason. Iron-56: Z = 26, N = 30, atomic mass 55.93493633 u. Assemble the parts book: 26 hydrogen atoms plus 30 free neutrons. The engine works it exactly: 26 × 1.007825031898 = 26.203450829348 u and 30 × 1.00866491595 = 30.2599474785 u, summing to 56.4633983 u. Subtract the atom: Δm = 56.4633983 − 55.93493633 = 0.528462 u — the register value. Cash it below and the per-nucleon share finally crosses 8.7 — the terrace.' },
  { kind: 'para', text: "Notice what the ledger demanded: only two pinned masses — mₕ and mₙ — plus the atom's own entry from the AME2020 register. No bare nuclear masses, no electron bookkeeping to do by hand, no special iron constants. The 56.4633983 u parts sum is pure arithmetic on three register numbers, and the electron books canceled themselves inside the subtraction. That is the quiet power of the atomic ledger: EVERY nucleus in this chapter — helium, carbon, nickel, uranium — costs the same four moves. The bigger the nucleus, the longer the multiplication, never the harder the physics." },
  { kind: 'example', title: 'The full iron ledger, every book open', steps: [
    'Sol. Write the parts book from the two pinned masses.',
    'Take the proton book: 26 × mₕ = 26 × 1.007825031898 = 26.203450829348 u.',
    'Take the neutron book: 30 × mₙ = 30 × 1.00866491595 = 30.2599474785 u.',
    'Now, the parts sum: 26.203450829348 + 30.2599474785 = 56.4633983 u.',
    'Now, the defect: Δm = 56.4633983 − 55.93493633 = 0.528462 u (the register value).',
    'Now, the cash: EB = 0.528462 × 931.49410242 = 492.2537 MeV, which is 7.886862 × 10⁻¹¹ J.',
    'Now, the share: EB/A = 492.2537/56 = 8.7904 MeV per nucleon.',
    'Check the books: the electron fee is under a millionth of the defect, so the atomic ledger stands as computed.',
    'Hence Fe-56: Δm = 0.528462 u, EB = 492.2537 MeV = 7.886862e-11 J, 8.7904 MeV per nucleon.',
  ], answer: 'Δm = 0.528462 u; EB = 492.2537 MeV = 7.886862e-11 J; EB/A = 8.7904 MeV per nucleon' },
  { kind: 'para', text: 'Around iron the whole neighborhood basks on the same high shelf. Iron-58: 26 protons, 32 neutrons, defect 0.5474537 u, share 8.7923. Nickel-62: 28 protons, 34 neutrons, parts book 62.513708 u, defect 0.585363 u, EB = 545.2612 MeV, share 545.2612/62 = 8.7946 MeV per nucleon. Stack them: 8.7904, 8.7923, 8.7946. Three nuclei within 0.0042 of each other — a flat terrace at the top of the world. And the honest champion of that terrace is NICKEL-62.' },
  { kind: 'example', title: 'Nickel versus iron: pricing the true peak', steps: [
    'Sol. Price both nuclei per nucleon and take the difference.',
    'Take iron-56: EB/A = 492.2537/56 = 8.7904 MeV per nucleon (the example above).',
    "Now, nickel-62's books: parts 28 × mₕ + 34 × mₙ = 62.513708 u; the atom weighs 61.92834537 u.",
    'Now, the defect: Δm = 62.513708 − 61.92834537 = 0.585363 u, and EB = 0.585363 × 931.49410242 = 545.2612 MeV.',
    'Now, the share: 545.2612/62 = 8.7946 MeV per nucleon.',
    'Now, the gap: 8.7946 − 8.7904 = 0.0042 MeV per nucleon.',
    'Check the honesty: the margin is tiny — about one part in two thousand — but it is REAL, and careful books crown nickel.',
    'Hence ⁶²Ni tops the curve at 8.7946, leading ⁵⁶Fe by 0.0042 MeV per nucleon.',
  ], answer: '⁶²Ni 8.7946 vs ⁵⁶Fe 8.7904 — nickel-62 leads by 0.0042 MeV per nucleon: the true peak' },
  { kind: 'callout', tone: 'warn', title: 'The shorthand and the trap', text: "Most textbooks say \"iron peak\" and quote Fe-56 as the maximum of BE/A. That is a historical shorthand, not a lie — but at AME2020 precision the peak is ⁶²Ni, ahead by 0.0042 MeV per nucleon. Match your answer to the register your paper uses: if the question asks for the maximum honestly, say nickel-62 at 8.7946; if the paper's register is the classic one, say iron-56 at 8.7904 and add the honesty clause. Never argue with the answer key over a 0.0042 that both books can defend." },
  { kind: 'callout', tone: 'historical', title: 'Why iron rules the world', text: "Once Chadwick's neutron (1932) fixed the parts list, the mass ledger became computable, and the binding-energy curve was mapped through the decade that followed. The curve says: nothing per nucleon is stuck better than the iron-neighborhood terrace. So nuclear burning in stars walks downhill toward it — hydrogen to helium to carbon to ... iron — and stalls. Iron cannot burn; burning would have to go UPHILL. The chemistry of Earth's core and the fate of massive stars both trace back to one number: 8.7946, the crown of the curve." },
  { kind: 'figure', caption: "The whole curve in one picture: the steep climb from the deuteron's 1.112283 to helium-4's 7.0739, the light-ladder wobble (note nitrogen dipping), the 8.5 terrace, the nickel-62 crown at 8.7946 circled in red, and the gentle fall to uranium-238's 7.5701. Every point on it is a mass defect cashed at 931.49410242 MeV per u.", svg: m6BFig3() },
]

/* ------------------------------------------------------------------ */
/* m6B prose blocks — section 6: the heavy tail and the two arms       */
/* ------------------------------------------------------------------ */
const m6Bb6: Block[] = [
  { kind: 'heading', text: 'The Heavy Tail and the Two Arms' },
  { kind: 'para', text: 'March to the far end of the chart. Uranium-238: Z = 92, N = 146 — the heaviest nucleus your syllabus quotes. The parts book is long but the rhythm is identical: 92 × mₕ = 92.719902934616 u and 146 × mₙ = 147.2650777287 u, summing to 239.9849807 u. The atom weighs 238.05078826 u. Defect: Δm = 1.9341924 u — nearly two whole mass units of crumb. Cash it: EB = 1.9341924 × 931.49410242 = 1801.69 MeV. Now the share: 1801.69/238 = 7.5701 MeV per nucleon. Radium-226 (defect 1.8589514 u, EB = 1731.60 MeV) shares out at 7.6625.' },
  { kind: 'para', text: "Look at what happened. The TOTAL is a monster — 1801.69 MeV, thirty-two thousand times the deuteron's little 2.224566. But the SHARE fell off the terrace: 7.5701 is well below the iron neighborhood's 8.79. The heaviest nuclei hold their nucleons LOOSELY. Why? Every proton repels every other proton, all the way across the nucleus, and that electric push never switches off — while the nuclear handshake only works between close neighbors. In a giant nucleus the repulsion piles up faster than the glue. The share sags, gently, rung by rung, all the way down the heavy tail." },
  { kind: 'para', text: "Now stand back and read the whole curve — the figure above shows it. From ²H's 1.112283 the share rocket-climbs to ⁴He's 7.0739. Through the light ladder it wobbles upward (nitrogen dips, remember). Near iron it flattens into the 8.5 terrace, crowns at ⁶²Ni's 8.7946, then slides gently down the heavy tail to ²³⁸U's 7.5701. One shape: steep left wall, flat top, long easy right slope. Every nucleus in your book is one point on this single picture." },
  { kind: 'figure', caption: 'The two-arms picture: fusion climbs the steep left arm from ⁴He toward the terrace and gains 8.5 − 7.0739 = 1.4261 MeV per nucleon; fission slides the easy right arm from ²³⁸U toward the terrace and gains 8.5 − 7.5701 = 0.93. Both arrows point at the peak because moving toward the peak always pays.', svg: m6BFig4() },
  { kind: 'para', text: 'And here is the payoff that the two-arms picture above draws, and that chapter 6.4 will price in full. The terrace sits near 8.5. Any nucleus BELOW 8.5 can release energy by moving TOWARD the peak — from either side. On the left, four light nuclei fusing toward mid-mass gain 8.5 − 7.0739 = 1.4261 MeV per nucleon: that is FUSION, and the left arm is steep, so the payment is rich. On the right, a heavy nucleus splitting toward mid-mass gains 8.5 − 7.5701 = 0.93 MeV per nucleon: that is FISSION, and the right arm is gentle, so the payment is modest. Both arms pay. Both pay because both walks end closer to ⁶²Ni. One curve, two roads, one law.' },
  { kind: 'list', marker: 'roman', items: [
    'Count the nucleons: Z protons from the symbol, N = A − Z neutrons.',
    'Sum the parts: Z × mₕ + N × mₙ, each mass from the pinned register.',
    'Subtract the whole: Δm = Z·mₕ + N·mₙ − M_atom, the electron books canceling themselves.',
    'Cash the defect: EB = Δm × 931.49410242 MeV (or Δm × 1.4924 × 10⁻¹⁰ J).',
    'Share it: EB/A, the per-nucleon currency — then place your nucleus on the curve.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The NEET and JEE Nuclei register', text: 'This lesson is the question bank of the Nuclei chapter. Examiners ask it four ways: compute Δm from a mass table and cash it (multiply by 931.49410242 — never by 931 or 932); convert the per-nucleon share to a total or back (multiply or divide by A); rank nuclei by BE/A (build the table, then read — watch the N-14 dip); and the honesty question (the BE/A maximum is ⁶²Ni at 8.7946, with Fe-56 at 8.7904 the classic register). Marks die in two ditches: mixing atomic and nuclear masses mid-ledger, and quoting TOTAL binding energy where the per-nucleon share was asked.' },
  { kind: 'terms', items: [
    { term: 'Mass defect (Δm)', def: 'The mass the build spent: Δm = Z·mₕ + N·mₙ − M_atom, the amount by which the separate parts outweigh the finished neutral atom. Positive for every bound nucleus.' },
    { term: 'Binding energy (EB)', def: 'The energy the build paid out, EB = Δm·c²; also the energy you must pay to pull the nucleus completely apart. Cashed at 931.49410242 MeV per u.' },
    { term: 'Binding energy per nucleon (EB/A)', def: 'The share each nucleon carries — the fair currency for comparing nuclei of different sizes. Ranges from 1.112283 (²H) up to 8.7946 (⁶²Ni).' },
    { term: 'Atomic mass unit (u)', def: 'One-twelfth of a neutral carbon-12 atom, adopted 1961. Its energy double is 1 u·c² = 931.49410242 MeV = 1.4924 × 10⁻¹⁰ J.' },
    { term: 'The electron-books cancellation', def: 'Z electrons ride the Z hydrogen atoms in the parts column and Z electrons ride the target atom; subtraction cancels them, leaving a binding fee under a millionth of the big defects.' },
    { term: 'The 8.5 terrace', def: 'The plateau of the BE/A curve through the middle masses, where the share hovers near 8.5 MeV per nucleon and the iron neighborhood crowns at 8.7946.' },
    { term: 'The true peak (⁶²Ni)', def: 'Nickel-62 holds the honest maximum share, 8.7946 MeV per nucleon — ahead of the textbook shorthand Fe-56 (8.7904) by 0.0042.' },
    { term: 'The two arms', def: 'The curve below the terrace pays from both sides: fusion gains 1.4261 MeV per nucleon climbing from ⁴He; fission gains 0.93 sliding from ²³⁸U.' },
  ] },
  { kind: 'formula', name: 'The mass-defect law', latex: '\\Delta m = Z\\,m_H + N\\,m_n - M_{atom}', note: 'ATOMIC masses throughout — the electron books cancel. Δm is positive for every bound nucleus.' },
  { kind: 'formula', name: "Einstein's cash desk", latex: 'EB = \\Delta m\\, c^2 = \\Delta m \\times 931.49410242\\ \\text{MeV}', note: 'Δm in u gives EB in MeV directly. In joules: EB = Δm × 1.4924 × 10⁻¹⁰ J.' },
  { kind: 'formula', name: 'The per-nucleon currency', latex: 'EB/A = \\frac{EB}{A}', note: 'Divide the total by the nucleon count. The curve of this whole lesson is this quotient plotted against A.' },
  { kind: 'formula', name: 'The terrace arithmetic', latex: '8.5 - 7.0739 = 1.4261, \\qquad 8.5 - 7.5701 = 0.93', note: 'The fusion gain climbing from ⁴He and the fission gain sliding from ²³⁸U — both measured down from the terrace anchor 8.5.' },
]

/* ------------------------------------------------------------------ */
/* m6B quiz (pinned key [4,2,3,1,3]) — LAST content block before the   */
/* exercises                                                           */
/* ------------------------------------------------------------------ */
const m6Bb7: Block[] = [
  { kind: 'quiz', title: 'Check your grip on the ledger', items: [
    {
      q: 'A nucleus has proton number Z and neutron number N. Its mass defect Δm is DEFINED as which difference?',
      options: [
        'M_atom − Z·mₕ − N·mₙ (the whole minus the parts)',
        'Z·mₕ + N·mₙ + M_atom (the parts plus the whole)',
        'M_atom × c² (the whole atom, energized)',
        'Z·mₙ + N·mₕ − M_atom (the proton and neutron books swapped)',
        'Z·mₕ + N·mₙ − M_atom (the parts minus the whole)',
      ],
      answer: 4,
      explain: 'The defect is the parts-minus-whole gap: Δm = Z·mₕ + N·mₙ − M_atom, positive for every bound nucleus. Option 1 adds instead of subtracting; option 2 turns a mass into an energy and skips the ledger entirely; option 3 swaps the proton and neutron books and would miscount every nucleus except Z = N ones; option 0 flips the sign, which would make every binding energy negative.',
    },
    {
      q: 'The deuteron (one proton, one neutron) has Δm = 0.0023881701 u. Its total binding energy is closest to which value?',
      options: [
        '0.00239 MeV (the defect read as if it were an energy)',
        '1.112283 MeV (the per-nucleon share)',
        '2.224566 MeV',
        "28.2956 MeV (helium-4's total)",
        "492.2537 MeV (iron-56's total)",
      ],
      answer: 2,
      explain: 'Cash the defect at the exchange rate: 0.0023881701 × 931.49410242 = 2.224566 MeV. Option 0 forgets the u-to-MeV rate and quotes the mass as if it were energy; option 1 is the per-nucleon share, 2.224566 divided by 2; options 3 and 4 belong to different nuclei altogether — helium-4 and iron-56 — and are the classic careless-table slips.',
    },
    {
      q: 'At AME2020 precision, which isotope really tops the binding-energy-per-nucleon curve?',
      options: [
        '⁵⁶Fe (the classic textbook register)',
        '²³⁸U (the heavy tail)',
        '⁴He (the steep climber)',
        '⁶²Ni, at 8.7946 MeV per nucleon',
        '¹²C (the light ladder)',
      ],
      answer: 3,
      explain: "The honest peak is nickel-62 at 8.7946 MeV per nucleon, leading iron-56's 8.7904 by 0.0042. Option 0 is the register most books quote and the one to match when the paper uses it; option 1 sits well down the heavy tail at 7.5701; option 2 is the left-arm start at 7.0739; option 4 is mid-ladder at 7.6801. Only ⁶²Ni wears the crown at modern precision.",
    },
    {
      q: 'Why may the ledger be built from ATOMIC masses (mₕ with its electron) instead of bare nuclear masses?',
      options: [
        'Electrons carry no mass at all',
        'The Z electrons inside Z·mₕ cancel the Z electrons inside the neutral atom — the books balance',
        'Neutron masses already include the electrons',
        'Because c² is exact, the electron books never mattered in the first place',
        'Because the AME2020 tables list only atoms, so authors have no other choice',
      ],
      answer: 1,
      explain: 'Each hydrogen atom in the parts column carries one electron, and the target atom carries Z electrons too — subtracting cancels them exactly, leaving only an electron-binding fee under a millionth of the big defects. Option 0 is false (the electron weighs 0.000548579909065 u); option 2 muddles two different particles; option 3 confuses the exactness of c² with the bookkeeping; option 4 mistakes convenience for the physics.',
    },
    {
      q: 'Slide ⁴He UP the left arm of the curve toward mid-mass. What does each nucleon gain, measured from the 8.5 terrace?',
      options: [
        '0.93 MeV (the fission-side gain)',
        '7.0739 MeV (where ⁴He already sits)',
        '5.9616 MeV (the deuteron-to-helium leap)',
        '1.4261 MeV',
        '2.224566 MeV (the deuteron total)',
      ],
      answer: 3,
      explain: "The terrace sits at 8.5, so climbing from ⁴He gains 8.5 − 7.0739 = 1.4261 MeV per nucleon — the fusion payment that lesson 6.4 prices. Option 0 prices the OTHER arm, fission from uranium's 7.5701; option 1 is the starting share, not the gain; option 2 is the ⁴He-over-deuteron leap of 5.9616; option 4 is the deuteron's whole binding energy. Only 1.4261 measures the climb itself.",
    },
  ] },
]

/* ------------------------------------------------------------------ */
/* m6B exercises — 15 questions, L1:2 L2:3 L3:3 L4:3 L5:2 L6:2,        */
/* >= 4 exam-style, exactly 3 solution figures on 3 distinct questions */
/* ------------------------------------------------------------------ */
const m6Bb8: Block[] = [
  { kind: 'exercises', title: 'The ledger yardstick', sets: [
    { level: 'L1', questions: [
      {
        q: "In one breath: what does a nucleus's mass defect measure, and why is it a POSITIVE number for every stable nucleus in your book?",
        solution: [
          'Sol. Split the definition from the sign.',
          'Take the parts: Z hydrogen atoms plus N free neutrons, each weighed separately on the register.',
          'Now, the whole: the finished neutral atom M_atom weighs LESS than that parts sum — building paid a crumb out.',
          'Now, the definition: Δm = Z·mₕ + N·mₙ − M_atom, the parts minus the whole.',
          'Check the sign: the parts outweigh the whole for every bound nucleus, so Δm > 0; a negative defect would mean the atom is heavier than its parts and needs energy to fall together — no bound nucleus does that.',
          'Hence the defect measures the mass the build spent, and it is positive exactly because the nucleus is bound.',
        ],
        answer: 'Δm = Z·mₕ + N·mₙ − M_atom: the mass the build spent, positive for every bound nucleus because the parts always outweigh the whole',
      },
      {
        q: 'Why does this lesson insist on binding energy PER NUCLEON (EB/A) as the fair currency instead of the total binding energy EB?',
        solution: [
          'Sol. Split the two scales and let them argue.',
          'Take the totals: ²³⁸U carries EB = 1801.69 MeV while ⁴He carries only 28.2956 MeV — totals grow with size and crown the wrong king.',
          'Now, the fair read: divide by the crowd. Uranium spreads its 1801.69 over 238 nucleons: 7.5701 each. Helium spreads its 28.2956 over four: 7.0739 each.',
          'Now, the honesty: only the per-nucleon number says how tightly ONE nucleon is held, which is what fusion and fission actually buy and sell.',
          'Check the curve: BE/A peaks near 8.5 in the middle masses — if totals decided, uranium would win and the whole curve would be pointless.',
          'Hence EB/A is the currency: it compares glue per nucleon across every size, and the terrace, the peak and the two arms all live in it.',
        ],
        answer: 'totals grow with size (1801.69 MeV for U-238 vs 28.2956 for He-4) but EB/A — 7.5701 vs 7.0739 — measures the glue each nucleon feels, so it is the only fair comparison',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Build the deuteron's ledger by hand. From mₕ = 1.007825031898 u, mₙ = 1.00866491595 u and M(²H) = 2.01410177812 u, find Δm, the binding energy in MeV, and that energy in joules.",
        solution: [
          'Sol. Sum the parts, subtract the whole, cash the defect.',
          'Take the parts: 1 × mₕ + 1 × mₙ = 1.007825031898 + 1.00866491595 = 2.016489947848 u.',
          'Now, the defect: Δm = 2.016489947848 − 2.01410177812 = 0.0023881701 u — the CODATA register value.',
          'Now, the cash: EB = 0.0023881701 × 931.49410242 = 2.224566 MeV.',
          'Now, the joules: 2.224566 × 1.602176634 × 10⁻¹³ = 3.563818 × 10⁻¹³ J.',
          "Check the size: one handshake worth 3.563818e-13 J — small in the kitchen, enormous next to chemistry's electron-volts.",
          'Hence Δm = 0.0023881701 u and EB = 2.224566 MeV = 3.563818 × 10⁻¹³ J.',
        ],
        answer: "Δm = 0.0023881701 u; EB = 2.224566 MeV = 3.563818e-13 J — the deuteron's single handshake",
      },
      {
        q: "Helium-4's total binding energy is 28.2956 MeV. Compute its per-nucleon share, and state how far above the deuteron's 1.112283 MeV per nucleon that share leaps.",
        solution: [
          'Sol. Divide the total, then take the gap.',
          'Take the share: EB/A = 28.2956/4 = 7.0739 MeV per nucleon.',
          'Now, the gap: 7.0739 − 1.112283 = 5.9616 MeV per nucleon.',
          'Now, the read: adding just two nucleons MULTIPLIED the per-nucleon glue by more than six — the second bond level pays outsized glue.',
          'Check the geometry: in ⁴He every nucleon touches all three others — a closed square — while the deuteron holds one lonely handshake.',
          'Hence ⁴He sits at 7.0739 MeV per nucleon, a +5.9616 leap over the deuteron: the cliff-edge isotope.',
        ],
        answer: "EB/A = 28.2956/4 = 7.0739 MeV per nucleon, a +5.9616 leap over the deuteron's 1.112283 — the closed-square jump",
      },
      {
        q: "Carbon-12's parts ledger is 6·mₕ + 6·mₙ = 12.098939687 u, and its atomic mass is 12 u EXACTLY by definition. Find Δm, EB, and the per-nucleon share.",
        solution: [
          'Sol. Subtract the definition from the parts.',
          'Take the defect: Δm = 12.098939687 − 12 = 0.0989397 u.',
          'Now, the cash: EB = 0.0989397 × 931.49410242 = 92.1617 MeV.',
          'Now, the share: EB/A = 92.1617/12 = 7.6801 MeV per nucleon.',
          "Check the ladder: 7.6801 sits between helium's 7.0739 and oxygen's 7.9762 — the stroll toward the terrace.",
          'Hence C-12: Δm = 0.0989397 u, EB = 92.1617 MeV, 7.6801 MeV per nucleon.',
        ],
        answer: 'Δm = 0.0989397 u; EB = 92.1617 MeV; EB/A = 7.6801 MeV per nucleon',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Nitrogen-14's mass defect is Δm = 0.1123556 u. Compute its binding energy and per-nucleon share, and compare that share with carbon-12's 7.6801 MeV per nucleon.",
        solution: [
          'Sol. Cash the defect, divide by 14, then compare.',
          'Take the cash: EB = 0.1123556 × 931.49410242 = 104.6598 MeV.',
          'Now, the share: EB/A = 104.6598/14 = 7.4750 MeV per nucleon.',
          'Now, the compare: 7.4750 − 7.6801 = −0.2051, so nitrogen sits BELOW carbon on the ladder.',
          'Check the why: ¹⁴N is odd-odd — seven protons, seven neutrons, no complete pairs — and its handshake is a shade looser per nucleon.',
          'Hence N-14: EB = 104.6598 MeV, 7.4750 per nucleon — 0.2051 under C-12 despite more nucleons.',
        ],
        answer: 'EB = 104.6598 MeV; EB/A = 7.4750 MeV per nucleon — 0.2051 below carbon-12: the odd-odd dip',
      },
      {
        q: "exam-style (NEET register): Oxygen-16's mass defect is Δm = 0.1370050 u. Compute its binding energy per nucleon, and give the one-line reason examiners accept only per-nucleon figures for curve-ranking questions.",
        solution: [
          'Sol. Cash the defect and share it out.',
          'Take the cash: EB = 0.1370050 × 931.49410242 = 127.6193 MeV.',
          'Now, the share: EB/A = 127.6193/16 = 7.9762 MeV per nucleon.',
          "Now, the register: curve questions rank nuclei by glue per nucleon — totals grow with A and would wrongly crown uranium, whose share (7.5701) sits below oxygen's.",
          "Check the ladder: 7.9762 clears carbon's 7.6801 and approaches the 8.5 terrace.",
          'Hence O-16: 7.9762 MeV per nucleon, and the per-nucleon figure is the only fair ranking.',
        ],
        answer: 'EB = 127.6193 MeV; EB/A = 7.9762 MeV per nucleon — curve questions rank by glue per nucleon, never by totals',
      },
      {
        q: "exam-style (board register): Radium-226 (Z = 88, N = 138) has Δm = 1.8589514 u. Find EB and the per-nucleon share, and place radium on the heavy tail relative to ²³⁸U's 7.5701 MeV per nucleon.",
        solution: [
          'Sol. Cash the defect, divide by 226, then place it on the tail.',
          'Take the cash: EB = 1.8589514 × 931.49410242 = 1731.60 MeV.',
          'Now, the share: EB/A = 1731.60/226 = 7.6625 MeV per nucleon.',
          "Now, the placement: 7.6625 sits ABOVE uranium's 7.5701 — the tail falls toward uranium, and radium is higher up that fall.",
          "Check the currency: radium's TOTAL (1731.60 MeV) is less than uranium's (1801.69 MeV), yet radium's SHARE is bigger — totals mislead, shares rank.",
          'Hence Ra-226: EB = 1731.60 MeV, 7.6625 MeV per nucleon — above U-238 on the heavy tail.',
        ],
        answer: "EB = 1731.60 MeV; EB/A = 7.6625 MeV per nucleon — higher per nucleon than U-238's 7.5701 though lower in total: the tail falls",
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'exam-style (JEE Main register): For ⁵⁶Fe (Z = 26, N = 30, M = 55.93493633 u), work the FULL atomic ledger — parts sum, Δm, EB in MeV and joules, per-nucleon share — and name the isotope that honestly beats it per nucleon.',
        solution: [
          'Sol. Run the four-book ledger: parts, defect, cash, share.',
          'Take the parts: 26 × 1.007825031898 = 26.203450829348 u and 30 × 1.00866491595 = 30.2599474785 u; the sum is 56.4633983 u.',
          'Now, the defect: Δm = 56.4633983 − 55.93493633 = 0.528462 u.',
          'Now, the cash: EB = 0.528462 × 931.49410242 = 492.2537 MeV = 7.886862 × 10⁻¹¹ J.',
          'Now, the share: EB/A = 492.2537/56 = 8.7904 MeV per nucleon.',
          'Check the crown: ⁶²Ni holds 8.7946 — it beats iron by 0.0042; iron is the classic register, nickel is the honest peak.',
          'Hence Fe-56: Δm = 0.528462 u, EB = 492.2537 MeV = 7.886862e-11 J, 8.7904 per nucleon — with ⁶²Ni ahead.',
        ],
        answer: 'parts 56.4633983 u; Δm = 0.528462 u; EB = 492.2537 MeV = 7.886862e-11 J; EB/A = 8.7904 — and ⁶²Ni (8.7946) leads by 0.0042',
        figures: [{ svg: m6BSolFe(), caption: 'The solution picture: the iron ledger — parts 56.4633983 u against the atom 55.93493633 u, with the 0.528462 u defect sliver worth 492.2537 MeV cashed at 931.49410242 MeV per u.' }],
      },
      {
        q: "Nickel-62 (Z = 28, N = 34) has Δm = 0.585363 u. Compute EB and the per-nucleon share, and confirm against its iron neighbors that it is the curve's true peak.",
        solution: [
          'Sol. Cash the defect and divide by 62.',
          'Take the cash: EB = 0.585363 × 931.49410242 = 545.2612 MeV.',
          'Now, the share: EB/A = 545.2612/62 = 8.7946 MeV per nucleon.',
          'Now, the neighbors: ⁵⁶Fe at 8.7904 and ⁵⁸Fe at 8.7923 — nickel-62 edges both.',
          'Check the honesty: the margin over iron is 0.0042 — tiny but real, which is exactly why the careful crown belongs to nickel.',
          'Hence Ni-62: EB = 545.2612 MeV, 8.7946 MeV per nucleon — the true peak of the curve.',
        ],
        answer: 'EB = 545.2612 MeV; EB/A = 8.7946 MeV per nucleon — the true peak, ahead of Fe-58 (8.7923) and Fe-56 (8.7904)',
      },
      {
        q: 'Stack the iron-neighborhood shares — ⁵⁶Fe 8.7904, ⁵⁸Fe 8.7923, ⁶²Ni 8.7946 — and explain in two short clauses why textbooks still say "iron peak" though nickel-62 leads.',
        solution: [
          'Sol. Order the shares, then defend the shorthand.',
          'Take the order: 8.7904 (Fe-56) < 8.7923 (Fe-58) < 8.7946 (Ni-62).',
          'Now, the margin: the whole neighborhood sits within 0.0042 of itself — a flat terrace, not a needle.',
          'Now, the history: astrophysics named the peak for iron long before AME2020-grade mass tables could resolve the nickel lead.',
          'Check the exam craft: if the paper asks for the honest maximum, quote ⁶²Ni 8.7946; if it follows the classic register, say iron and add the nickel clause.',
          "Hence the shares stack 8.7904, 8.7923, 8.7946, and the iron name survives as the terrace's shorthand.",
        ],
        answer: '⁵⁶Fe 8.7904 < ⁵⁸Fe 8.7923 < ⁶²Ni 8.7946 (the lead is 0.0042): iron is the historical shorthand, nickel-62 the true top',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): Uranium-238 (Z = 92, N = 146, M = 238.05078826 u). Assemble the parts ledger (92·mₕ + 146·mₙ), find Δm, EB and the per-nucleon share, and say which arm of the curve uranium rides.',
        solution: [
          'Sol. Build the 92-and-146 ledger, then cash it.',
          'Take the proton book: 92 × mₕ = 92 × 1.007825031898 = 92.719902934616 u.',
          'Now, the neutron book: 146 × mₙ = 146 × 1.00866491595 = 147.2650777287 u; the parts sum to 239.9849807 u.',
          'Now, the defect: Δm = 239.9849807 − 238.05078826 = 1.9341924 u.',
          'Now, the cash: EB = 1.9341924 × 931.49410242 = 1801.69 MeV, and the share is 1801.69/238 = 7.5701 MeV per nucleon.',
          'Check the arm: 7.5701 sits BELOW the 8.5 terrace — uranium rides the heavy right arm, where sliding toward mid-mass pays 0.93 per nucleon.',
          'Hence U-238: Δm = 1.9341924 u, EB = 1801.69 MeV, 7.5701 per nucleon — a right-arm nucleus.',
        ],
        answer: 'parts 239.9849807 u; Δm = 1.9341924 u; EB = 1801.69 MeV; EB/A = 7.5701 — the heavy right arm, 0.93 below the terrace',
        figures: [{ svg: m6BSolU(), caption: 'The solution picture: the uranium ledger — 239.9849807 u of parts against 238.05078826 u of atom, the 1.9341924 u sliver worth 1801.69 MeV.' }],
      },
      {
        q: 'exam-style (JEE Advanced register): State the electron-books-cancel argument precisely — why does Δm = Z·mₕ + N·mₙ − M_atom built from ATOMIC masses equal the nuclear ledger up to a negligible fee? Then price the fee for iron.',
        solution: [
          'Sol. Open both books and watch the electrons walk out.',
          'Take the hydrogen book: each mₕ is a proton plus an electron minus about 13.6 eV of atomic binding; Z of them carry Z electrons.',
          'Now, the target book: the neutral atom M_atom is the nucleus plus Z electrons minus their own electron binding.',
          'Now, the subtraction: the Z·mₑ terms sit on both sides and cancel; what survives is the nuclear ledger plus one electron-binding fee.',
          'Now, the price: iron carries 26 electrons weighing 26 × 0.000548579909065 = 0.014263 u — 0.0255 percent of the atom — yet the BINDING fee (26 × 13.6 eV = 353.6 eV ≈ 3.8 × 10⁻⁷ u) is under one millionth of the 0.528462 u defect.',
          'Check the classic error: forgetting the cancellation makes you add electron masses twice — the sign error that wrecks the ledger.',
          'Hence the atomic ledger equals the nuclear ledger with the electron books canceled; the fee is rounding-scale and the atomic masses stand.',
        ],
        answer: "Z electrons ride both books and cancel exactly; the surviving fee (electron binding, under a millionth of Fe-56's 0.528462 u defect) is rounding-scale — atomic masses are the honest currency",
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Derive the joules form for helium-4. From Δm = 0.030376641 u, show that EB = 4.533396 × 10⁻¹² J, using both exchange doors: 1 MeV = 1.602176634 × 10⁻¹³ J and 1 u·c² = 1.4924 × 10⁻¹⁰ J.',
        solution: [
          'Sol. Carry the defect through both doors and check that they agree.',
          'Take the MeV door: EB = 0.030376641 × 931.49410242 = 28.2956 MeV.',
          'Now, convert: 28.2956 × 1.602176634 × 10⁻¹³ = 4.533396 × 10⁻¹² J.',
          'Now, the direct door: EB = Δm·c² = 0.030376641 × 1.4924 × 10⁻¹⁰ = 4.5334 × 10⁻¹² J — the same book in different clothes.',
          "Check the agreement: the two doors differ only by the register's last-digit rounding — they are the SAME multiplication, since 931.49410242 × 10⁶ × e and 1.4924 × 10⁻¹⁰ are one constant wearing two units.",
          'Hence EB(⁴He) = 4.533396 × 10⁻¹² J — the cash every fusion furnace collects when four hydrogens become one helium.',
        ],
        answer: 'EB = Δm·c² = 28.2956 MeV = 4.533396e-12 J — both exchange doors agree',
      },
      {
        q: 'The curve has two arms and one terrace near 8.5 MeV per nucleon. Explain why BOTH climbing from ⁴He and sliding from ²³⁸U release energy, pricing each move from the terrace.',
        solution: [
          'Sol. Stand on the terrace and price both walks.',
          'Take the left arm: ⁴He sits at 7.0739 per nucleon, so climbing toward mid-mass gains 8.5 − 7.0739 = 1.4261 MeV per nucleon — fusion.',
          'Now, the right arm: ²³⁸U sits at 7.5701, so sliding toward mid-mass gains 8.5 − 7.5701 = 0.93 MeV per nucleon — fission.',
          'Now, the one-law read: both walks end NEARER the peak, and moving toward the peak always releases binding energy — the curve is a bowl whose rim is the summit.',
          "Check the asymmetry: fusion pays 1.4261, fission only 0.93 — the left arm is steeper, which is why lesson 6.4's fusion register is the richer one per nucleon.",
          'Hence both arms pay: 1.4261 per nucleon up from helium, 0.93 per nucleon down from uranium — one terrace, two roads, one law.',
        ],
        answer: 'fusion (⁴He up): 8.5 − 7.0739 = 1.4261 MeV per nucleon; fission (²³⁸U down): 8.5 − 7.5701 = 0.93 — both moves approach the peak, so both release energy',
        figures: [{ svg: m6BSolArms(), caption: 'The solution picture: both walks priced from the 8.5 terrace — helium climbs for a 1.4261 gain, uranium slides for a 0.93 gain, and both arrows point at the peak.' }],
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod6B: Lesson = {
  id: 'mod-mass-defect',
  number: '6.2',
  title: 'The Mass Defect',
  concepts: [
    'mass defect Δm = Z·mₕ + N·mₙ − M_atom',
    'binding energy EB = Δm·c²',
    'the 931.49410242 MeV per u exchange rate',
    'binding energy per nucleon as the fair currency',
    'the electron-books cancellation',
    'the BE/A curve and the 8.5 terrace',
    'nickel-62, the true peak at 8.7946',
    'the two arms: fusion 1.4261, fission 0.93',
  ],
  objectives: [
    "compute a nucleus's mass defect from the pinned atomic-mass register, keeping the electron books straight",
    'cash a defect in MeV and joules using the 931.49410242 MeV per u exchange rate',
    'convert freely between total binding energy and the per-nucleon share',
    'read the BE/A curve: the climb, the light-ladder wobble, the 8.5 terrace, the nickel-62 crown, the heavy tail',
    'price both arms of the curve — the 1.4261 fusion gain and the 0.93 fission gain — as the doorway to 6.4',
  ],
  prerequisites: ['mod-nuclear-arithmetic', 'mod-einsteins-equation'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'neet-2026-syllabus'],
  blocks: [...m6Bb1, ...m6Bb2, ...m6Bb3, ...m6Bb4, ...m6Bb5, ...m6Bb6, ...m6Bb7, ...m6Bb8],
}

export { lessonMod6B }

/* ==================================================================
/**
 * SEAT C — lesson 6.3 "Radioactivity's Law" (id mod-radioactivity-law, export
 * lessonMod6C). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to
 * assemble into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/
 * GROUND.md (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch06-wip/v-mod6C.ts (64/64 GREEN) — the
 * engine wins over prose. The SEAT C register: the decay law N = N0 exp(−λt)
 * with λ = ln2/T½ (ln2 = 0.69314718056) and the Julian year 3.1557600e7 s;
 * the mean life τ = 1/λ = T½/ln2 = 1.4427·T½ (engine 1.4426950408889634) and
 * N/N0 at one mean life = e⁻¹ = 0.36787944 (36.79 percent); the ladder
 * 1→0.5, 2→0.25 (75 percent decayed), 3→0.125 (87.5), 4→0.0625 (93.75),
 * 10→9.77e-4 (99.90 percent decayed); the curie register — Ra-226 T½ = 1600 y
 * → λ = 1.37278e-11 s⁻¹ (engine 1.3727817954e-11), τ = 2308.19 y (engine
 * 2308.312, the register rounding), 1 g = 2.664432e21 atoms (engine fresh
 * division 2.6644e21) → A = 3.65658e10 Bq (engine fresh product 3.66e10 to
 * three figures) vs the 1910 Ci = 3.7e10 Bq, the −1.1749 percent gap NAMED
 * (fresh division −1.15 percent; the register print carries the old mass
 * estimates' rounding); the dating register — C-14 T½ = 5730 y → λ =
 * 3.83330e-12 s⁻¹ (engine 3.8332476e-12), τ = 8266.79 y (engine 8266.64),
 * 1 g pure C-14 = 4.30053e22 atoms → 1.64939e11 Bq/g (engine fresh 1.6485e11)
 * vs the safety register 1.65e11 (the print sits 0.037 percent under it);
 * living carbon: the 1.2e-12 isotope ratio → 6.022e10 C-14 atoms per g →
 * A0 = 0.23078 Bq/g (engine fresh division 0.2306379) vs the 1950 standard
 * 0.226 Bq/g (the −2.077 percent gap NAMED; fresh −2.01 percent); ages
 * 5730 / 11460 / 5752.9 y (the 0.115 Bq/g shard: ratio 2.0055, ln 0.6959) /
 * 22920 y; ten half-lives = 57300 y; the medical register — I-131 T½ =
 * 8.0252 d → λ = 9.99668e-7 s⁻¹, τ = 11.5786 d (engine 11.578), 24 d →
 * 0.12582 (12.58 percent), 48 d → 0.01583 (1.58 percent); Co-60 5.2714 y →
 * λ = 4.16673e-9 s⁻¹; Rn-222 3.8235 d; the geology register — U-238 4.468e9 y
 * → λ = 4.91589e-18 s⁻¹, U-235 7.04e8 y → λ = 3.11996e-17 s⁻¹, the ratio
 * 6.3432 (engine fresh division 6.3466; the register rounding named once);
 * the 6.1 hook — the A = 40 isobar gap K−Ar = 0.0016150435 u.
 * Constants: YR = 365.25·24·3600 = 3.1557600e7 s, ln2 = 0.69314718056,
 * u = 1.66053906660e-27 kg, NA = 6.02214076e23 /mol.
 *
 * Quiz key [3,0,4,4,2] (probed FREE against the live shipped library).
 * Prerequisites: mod-mass-defect, mod-nuclear-arithmetic (both WRITTEN).
 * Sources: codata-2018, ame2020-atomic-masses, openstax-up3-matter-waves,
 * jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the history registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Cpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / warning / the gone atoms
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Cr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6C SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m6Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Ctxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Cpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m6Cpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Cr(x)}" y="${m6Cr(y)}" font-family="${m6Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m6Cr(x)}" y="${m6Cr(y)}" font-family="${m6Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Cline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Cpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Cr(x1)}" y1="${m6Cr(y1)}" x2="${m6Cr(x2)}" y2="${m6Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Cdot = (x: number, y: number, color = m6Cpal.ink, r = 3.5): string =>
  `<circle cx="${m6Cr(x)}" cy="${m6Cr(y)}" r="${r}" fill="${color}"/>`

const m6Ccircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Cr(cx)}" cy="${m6Cr(cy)}" r="${m6Cr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Crect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Cr(x)}" y="${m6Cr(y)}" width="${m6Cr(w)}" height="${m6Cr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Cpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Carrow = (x1: number, y1: number, x2: number, y2: number, color = m6Cpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Cline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Cr(x2)},${m6Cr(y2)} ${m6Cr(bx + px * 4.5)},${m6Cr(by + py * 4.5)} ${m6Cr(bx - px * 4.5)},${m6Cr(by - py * 4.5)}" fill="${color}"/>`
}

/* a kernel dot: whole = warm panel circle, popped = orange burst */
const m6Ckernel = (x: number, y: number, popped: boolean): string => {
  if (!popped) return m6Ccircle(x, y, 9, m6Cpal.ink, 1.6, m6Cpal.panel2)
  return m6Ccircle(x, y, 9, m6Cpal.orange, 1.6, m6Cpal.orange) +
    m6Cline(x - 13, y, x - 17, y, m6Cpal.orange, 1.4) +
    m6Cline(x + 13, y, x + 17, y, m6Cpal.orange, 1.4) +
    m6Cline(x, y - 13, x, y - 17, m6Cpal.orange, 1.4) +
    m6Cline(x, y + 13, x, y + 17, m6Cpal.orange, 1.4)
}

/* ------------------------------------------------------------------ */
/* m6C body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the popcorn lottery: same odds, fresh victims each tick */
const m6CFigPopcorn = (): string => {
  const p: string[] = []
  p.push(m6Ctxt(430, 28, 'THE POPCORN LOTTERY: SAME ODDS, FRESH WINNERS EACH TICK', 13, m6Cpal.tealInk, 'middle', '700'))
  // LEFT panel: tick 1
  p.push(m6Ctxt(235, 62, 'TICK 1', 12.5, m6Cpal.greenInk, 'middle', '700'))
  p.push(m6Crect(60, 76, 350, 240, m6Cpal.paper, m6Cpal.grid, 1.4, 8))
  const pop1 = [2, 5, 9]
  for (let i = 0; i < 12; i++) {
    const kx = 105 + (i % 4) * 80
    const ky = 115 + Math.floor(i / 4) * 62
    p.push(m6Ckernel(kx, ky, pop1.includes(i)))
  }
  p.push(m6Ctxt(235, 296, '3 of 12 popped: 9 still whole', 11.5, m6Cpal.ink, 'middle', '700'))
  // divider
  p.push(m6Cline(440, 50, 440, 320, m6Cpal.sep, 2, '6 6'))
  // RIGHT panel: tick 2
  p.push(m6Ctxt(640, 62, 'TICK 2', 12.5, m6Cpal.greenInk, 'middle', '700'))
  p.push(m6Crect(465, 76, 350, 240, m6Cpal.paper, m6Cpal.grid, 1.4, 8))
  const pop2 = [0, 6, 8, 11]
  for (let i = 0; i < 12; i++) {
    const kx = 510 + (i % 4) * 80
    const ky = 115 + Math.floor(i / 4) * 62
    p.push(m6Ckernel(kx, ky, pop2.includes(i)))
  }
  p.push(m6Ctxt(640, 296, '4 more popped: 8 still whole', 11.5, m6Cpal.ink, 'middle', '700'))
  // note chips
  p.push(m6Crect(120, 336, 620, 30, m6Cpal.panel, m6Cpal.sep, 1.6))
  p.push(m6Ctxt(430, 356, 'you never know WHICH kernel pops next — only how many the batch loses per tick', 11, m6Cpal.tealInk, 'middle', '700'))
  p.push(m6Ctxt(430, 388, 'a nucleus is that kernel: the per kernel per second odds λ never change', 11, m6Cpal.orange, 'middle', '700'))
  return m6Csvg(860, 400, 'The popcorn lottery in two snapshots of a twelve kernel pan: at tick 1 three kernels have popped and nine are whole, at tick 2 four different kernels have popped and eight are whole, teaching that the odds per kernel per tick stay fixed while the winners are random', p)
}

/* small label helper for the curve rungs (text depends on the rung) */
const m6CrungLabel = (n: number): string => (n === 1 ? '1 half life: 0.5' : n === 2 ? '2: 0.25' : n === 3 ? '3: 0.125' : '4: 0.0625')

/* body figure 2 — the exponential curve with the half-life ladder + mean life */
const m6CFigCurve = (): string => {
  const p: string[] = []
  const X = (n: number): number => 90 + n * 118           // n = half lives, 0..6
  const Y = (f: number): number => 350 - f * 300         // f = fraction left, 0..1
  // axes
  p.push(m6Carrow(90, 350, 820, 350, m6Cpal.ink, 2.2))
  p.push(m6Carrow(90, 350, 90, 45, m6Cpal.ink, 2.2))
  p.push(m6Ctxt(104, 60, 'fraction left N/N₀', 11.5, m6Cpal.ink, 'start', '700'))
  p.push(m6Ctxt(816, 392, 'time (in half lives)', 11.5, m6Cpal.ink, 'end', '700'))
  // y grid at 0.25 / 0.5 / 0.75 / 1
  for (const g of [0.25, 0.5, 0.75, 1]) {
    p.push(m6Cline(90, Y(g), 810, Y(g), m6Cpal.grid, 1.2, '4 5'))
    p.push(m6Ctxt(80, Y(g) + 4, `${g}`, 11, m6Cpal.teal, 'end'))
  }
  p.push(m6Ctxt(80, 354, '0', 11, m6Cpal.teal, 'end'))
  // x ticks 0..6
  for (let n = 0; n <= 6; n++) {
    p.push(m6Cline(X(n), 350, X(n), 356, m6Cpal.amber, 2))
    p.push(m6Ctxt(X(n), 370, `${n}`, 11, m6Cpal.amber, 'middle', '700'))
  }
  // the ladder rungs: dashed drops at 1,2,3,4 half lives
  const rungs: [number, number, string][] = [[1, 0.5, '0.5'], [2, 0.25, '0.25'], [3, 0.125, '0.125'], [4, 0.0625, '0.0625']]
  for (const [n, f] of rungs) {
    p.push(m6Cline(X(n), 350, X(n), Y(f), m6Cpal.mid, 1.6, '5 4'))
    p.push(m6Cline(X(n), Y(f), 90, Y(f), m6Cpal.mid, 1.6, '5 4'))
    p.push(m6Cdot(X(n), Y(f), m6Cpal.greenInk, 4.5))
    p.push(m6Ctxt(X(n) + 6, Y(f) - 10, m6CrungLabel(n), 11, m6Cpal.greenInk, 'start', '700'))
  }
  // the curve N = exp(−n·ln2)
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const n = (6 * i) / 90
    pts.push(`${m6Cr(X(n))},${m6Cr(Y(Math.exp(-n * Math.LN2)))}`)
  }
  p.push(m6Cpoly(pts, m6Cpal.tealInk, 2.8))
  // the mean-life read at 1.4427 half lives
  const xm = X(1.4427), ym = Y(0.36787944)
  p.push(m6Cdot(xm, ym, m6Cpal.orange, 5))
  p.push(m6Ccircle(xm, ym, 10, m6Cpal.orange, 1.8))
  p.push(m6Cline(xm, ym, xm, 350, m6Cpal.orange, 1.4, '4 3'))
  p.push(m6Ctxt(xm + 14, ym - 12, 'at one mean life τ: e⁻¹ = 0.36787944', 11, m6Cpal.orange, 'start', '700'))
  p.push(m6Ctxt(xm, 388, 'τ = 1.4427 half lives', 11, m6Cpal.orange, 'middle', '700'))
  p.push(m6Ctxt(455, 408, 'each halving is a fixed rung: 0.5, 0.25, 0.125, 0.0625 — the batch never reaches zero', 11, m6Cpal.tealInk, 'middle'))
  return m6Csvg(860, 420, 'The exponential decay curve of the fraction left against time in half lives, with dashed ladder rungs dropping to 0.5 at one half life, 0.25 at two, 0.125 at three and 0.0625 at four, and the mean life ringed at 1.4427 half lives where the fraction reads 0.36787944', p)
}

/* body figure 3 — the three dials of Ra-226 */
const m6CFigDials = (): string => {
  const p: string[] = []
  p.push(m6Ctxt(430, 28, 'ONE ISOTOPE, THREE DIALS: RADIUM 226', 13, m6Cpal.tealInk, 'middle', '700'))
  const dial = (cx: number, cy: number, label1: string, label2: string, value: string, col: string) => {
    p.push(m6Ccircle(cx, cy, 46, col, 2.4, m6Cpal.paper))
    p.push(m6Cline(cx - 34, cy + 34, cx + 34, cy + 34, col, 1.4))
    p.push(m6Cline(cx, cy + 36, cx - 22, cy - 24, col, 2.6))
    p.push(m6Cdot(cx, cy, m6Cpal.ink, 3.5))
    p.push(m6Ctxt(cx, cy - 62, label1, 12, m6Cpal.greenInk, 'middle', '700'))
    p.push(m6Ctxt(cx, cy + 62, value, 12, col, 'middle', '700'))
    p.push(m6Ctxt(cx, cy + 80, label2, 10.8, m6Cpal.teal, 'middle'))
  }
  dial(170, 170, 'the half life T½', 'the halving clock, set by the isotope', 'T½ = 1600 y', m6Cpal.tealInk)
  dial(430, 170, 'the mean life τ', 'the average wait per atom', 'τ = 2308.19 y', m6Cpal.amber)
  dial(690, 170, 'the activity A = λN', 'the clicks per second the batch makes', '3.65658 × 10¹⁰ Bq', m6Cpal.orange)
  p.push(m6Crect(200, 296, 460, 32, m6Cpal.panel, m6Cpal.sep, 1.6))
  p.push(m6Ctxt(430, 318, 'τ = T½/ln2 = 1.4427 × T½ and A/A₀ = N/N₀: three dials, one law', 11.5, m6Cpal.greenInk, 'middle', '700'))
  p.push(m6Ctxt(430, 356, 'the first two dials are fixed forever; the third falls as the atoms go', 11, m6Cpal.teal, 'middle'))
  return m6Csvg(860, 380, 'Three gauge dials for radium 226: the half life dial reading 1600 years, the mean life dial reading 2308.19 years which is 1.4427 times the half life, and the activity dial reading 3.65658 times ten to the tenth becquerel per gram, tied by the law A over A0 equals N over N0', p)
}

/* body figure 4 — the C-14 dating timeline */
const m6CFigTimeline = (): string => {
  const p: string[] = []
  const X = (y: number): number => 90 + (y / 22920) * 690   // years
  const Y = (f: number): number => 330 - f * 240            // fraction of living activity
  // axes
  p.push(m6Carrow(90, 330, 820, 330, m6Cpal.ink, 2.2))
  p.push(m6Carrow(90, 330, 90, 55, m6Cpal.ink, 2.2))
  p.push(m6Ctxt(104, 84, 'activity (Bq/g of carbon)', 11.5, m6Cpal.ink, 'start', '700'))
  p.push(m6Ctxt(816, 380, 'age (years)', 11.5, m6Cpal.ink, 'end', '700'))
  // y grid: living, half, quarter, sixteenth
  for (const [f, lab] of [[1, '0.23078'], [0.5, '0.11539'], [0.25, '0.057695'], [0.0625, '0.014424']] as [number, string][]) {
    p.push(m6Cline(90, Y(f), 810, Y(f), m6Cpal.grid, 1.2, '4 5'))
    p.push(m6Ctxt(78, Y(f) + 4, lab, 10.5, m6Cpal.teal, 'end'))
  }
  // the decay curve in years (uses λ from T½ = 5730 y)
  const pts: string[] = []
  for (let i = 0; i <= 80; i++) {
    const yr = (22920 * i) / 80
    pts.push(`${m6Cr(X(yr))},${m6Cr(Y(Math.exp(-yr * Math.LN2 / 5730)))}`)
  }
  p.push(m6Cpoly(pts, m6Cpal.tealInk, 2.8))
  // ladder markers
  const marks: [number, number, string, string][] = [
    [0, 1, 'living carbon: 0.23078 Bq/g', '0 y'],
    [5730, 0.5, 'one half life: 0.11539', '5730 y'],
    [11460, 0.25, 'two: 0.057695', '11460 y'],
    [22920, 0.0625, 'four: 0.014424', '22920 y'],
  ]
  for (const [yr, f, lab, yrLab] of marks) {
    p.push(m6Cdot(X(yr), Y(f), m6Cpal.greenInk, 4.5))
    p.push(m6Cline(X(yr), Y(f), X(yr), 330, m6Cpal.mid, 1.4, '4 3'))
    p.push(m6Ctxt(X(yr), 348, yrLab, 11, m6Cpal.amber, 'middle', '700'))
    const anchor = yr === 0 ? 'start' : yr === 22920 ? 'end' : 'middle'
    const lx = yr === 0 ? X(yr) + 16 : yr === 22920 ? X(yr) - 6 : X(yr)
    const ly = yr === 0 ? Y(f) - 26 : Y(f) - 12
    p.push(m6Ctxt(lx, ly, lab, 10.8, m6Cpal.greenInk, anchor, '700'))
  }
  // the shard read
  const xs = X(5752.9), ys = Y(0.115)
  p.push(m6Cdot(xs, ys, m6Cpal.orange, 5))
  p.push(m6Ccircle(xs, ys, 10, m6Cpal.orange, 1.8))
  p.push(m6Ctxt(xs + 14, ys + 22, 'the hearth shard: 0.115 Bq/g → 5752.9 y', 11, m6Cpal.orange, 'start', '700'))
  p.push(m6Ctxt(455, 388, 'just under one halving left → the clock reads just over one half life', 11, m6Cpal.tealInk, 'middle'))
  return m6Csvg(860, 400, 'The carbon 14 dating timeline: the activity curve falls from the living value 0.23078 becquerel per gram through 0.11539 at 5730 years, 0.057695 at 11460 years and 0.014424 at 22920 years, with the hearth shard ringed at 0.115 becquerel per gram where the clock reads 5752.9 years', p)
}

/* ------------------------------------------------------------------ */
/* m6C solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the curie gap, drawn to scale (exercise: the Ci gap) */
const m6CSolCurie = (): string => {
  const p: string[] = []
  const W = 330
  p.push(m6Crect(60, 40, (3.65658 / 3.7) * W, 34, m6Cpal.teal, m6Cpal.teal, 1.4))
  p.push(m6Ctxt(60 + (3.65658 / 3.7) * W / 2, 62, 'engine ledger: 3.65658 × 10¹⁰ Bq', 11.5, m6Cpal.white, 'middle', '700', false))
  p.push(m6Crect(60, 104, W, 34, m6Cpal.panel2, m6Cpal.orange, 1.6))
  p.push(m6Ctxt(60 + W / 2, 126, 'the 1910 curie: 3.7 × 10¹⁰ Bq', 11.5, m6Cpal.orange, 'middle', '700'))
  p.push(m6Carrow(60 + (3.65658 / 3.7) * W, 57, 60 + W, 57, m6Cpal.red, 1.6))
  p.push(m6Ctxt(60 + W - 4, 96, 'the named gap: 1.1749 percent', 11, m6Cpal.red, 'end', '700'))
  p.push(m6Ctxt(240, 176, 'one gram of radium 226, both registers to scale', 11, m6Cpal.tealInk, 'middle', '700'))
  return m6Csvg(480, 200, 'Two to scale bars for one gram of radium 226: the engine ledger bar at 3.65658 times ten to the tenth becquerel sits 1.1749 percent shorter than the 1910 curie bar at 3.7 times ten to the tenth becquerel', p)
}

/* solution figure — the shard read on the dating timeline (exercise: age) */
const m6CSolShard = (): string => {
  const p: string[] = []
  const X = (y: number): number => 50 + (y / 11460) * 380
  p.push(m6Carrow(50, 150, 445, 150, m6Cpal.ink, 2))
  p.push(m6Cdot(X(0), 150, m6Cpal.greenInk, 5))
  p.push(m6Ctxt(X(0), 170, 'living: 0.23078', 11, m6Cpal.greenInk, 'middle', '700'))
  for (const yr of [5730, 11460]) {
    p.push(m6Cline(X(yr), 145, X(yr), 155, m6Cpal.mid, 1.6))
    p.push(m6Ctxt(X(yr), 170, `${yr} y`, 11, m6Cpal.mid, 'middle', '700'))
  }
  const xs = X(5752.9)
  p.push(m6Cdot(xs, 150, m6Cpal.orange, 5))
  p.push(m6Ccircle(xs, 150, 10, m6Cpal.orange, 1.8))
  p.push(m6Cline(xs, 138, xs + 40, 96, m6Cpal.amber, 1.4))
  p.push(m6Ctxt(xs + 46, 92, 'shard: 0.115 Bq/g → 5752.9 y', 11, m6Cpal.orange, 'start', '700'))
  p.push(m6Ctxt(240, 40, 'a hair under half the living activity left', 11.5, m6Cpal.tealInk, 'middle', '700'))
  p.push(m6Ctxt(240, 60, 'so the clock lands just past one half life', 11, m6Cpal.teal, 'middle'))
  return m6Csvg(480, 200, 'The shard read on a compact timeline: the ringed orange dot at 5752.9 years sits just past the 5730 year half life tick, because 0.115 is just under half of the living 0.23078 becquerel per gram', p)
}

/* solution figure — the I-131 washout ladder (exercise: 48 day washout) */
const m6CSolWashout = (): string => {
  const p: string[] = []
  const W = 360
  p.push(m6Ctxt(240, 30, 'THE IODINE WASHOUT, TO SCALE', 12, m6Cpal.tealInk, 'middle', '700'))
  p.push(m6Cline(50, 44, 50, 168, m6Cpal.ink, 2))
  p.push(m6Ctxt(50, 186, '0', 11, m6Cpal.teal, 'middle'))
  // half-way reference
  p.push(m6Cline(50 + W / 2, 44, 50 + W / 2, 168, m6Cpal.grid, 1.2, '4 5'))
  p.push(m6Ctxt(50 + W / 2, 186, 'half the dose', 11, m6Cpal.teal, 'middle'))
  // 24 d bar: 0.12582
  p.push(m6Crect(50, 60, 0.12582 * W, 34, m6Cpal.amber, m6Cpal.amber, 1.4))
  p.push(m6Ctxt(50 + 0.12582 * W + 10, 82, 'after 24 d: 0.12582 left (12.58 percent)', 11.5, m6Cpal.amber, 'start', '700'))
  // 48 d bar: 0.01583
  p.push(m6Crect(50, 122, 0.01583 * W, 34, m6Cpal.red, m6Cpal.red, 1.4))
  p.push(m6Ctxt(50 + 0.01583 * W + 10, 144, 'after 48 d: 0.01583 left (1.58 percent)', 11.5, m6Cpal.red, 'start', '700'))
  return m6Csvg(480, 200, 'The iodine 131 washout bars to scale: after 24 days 0.12582 of the dose remains, after 48 days only 0.01583 remains, both measured against a dashed half dose line', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod6C: Lesson = {
  id: 'mod-radioactivity-law',
  number: '6.3',
  title: "Radioactivity's Law",
  concepts: [
    'the decay law N = N₀ exp(−λt)',
    'the decay constant λ as per atom per second odds',
    'half life and the halving ladder',
    'mean life τ = 1.4427 × T½',
    'activity A = λN and the becquerel',
    'the curie register and its named gap',
    'radiocarbon dating',
    'the medical and geology clocks',
  ],
  objectives: [
    'by the end you will read the decay law N = N₀ exp(−λt) as a per atom lottery, not an aging process',
    'by the end you will convert any half life into a decay constant with λ = ln2/T½ and the Julian year',
    'by the end you will run the three dials — half life, mean life, activity — for radium 226, iodine 131 and carbon 14',
    'by the end you will date a wood shard from its carbon activity and name the register gaps honestly',
    'by the end you will explain why the U-235/U-238 asymmetry makes rock clocks possible',
  ],
  prerequisites: ['mod-mass-defect', 'mod-nuclear-arithmetic'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: "The shake that won't stop" },
    { kind: 'para', text: "Put a pan of popcorn on the stove. Nothing happens for a while. Then one kernel snaps. Then another. You cannot tell WHICH kernel will pop next, and no kernel pops because you asked it to. Each kernel pops when IT decides. Keep watching and you notice something strange: the pan never finishes politely. A few stubborn kernels rattle on and on, and there is always a next snap coming, quieter and quieter, but never quite done." },
    { kind: 'para', text: "Some nuclei are popcorn. Lesson 6.1 already whispered this: among the A = 40 isobars, potassium 40 was the heaviest — 39.963998166 u against argon 40's 39.9623831225 u, a gap of 0.0016150435 u. That extra weight is the wiggle room. An overweight nucleus can shed a piece — an alpha, a beta, a gamma ray — and settle into a lighter, tighter home. This shedding is called radioactive decay: the nucleus breaks apart on its own clock, and nobody can hurry it or tell it to wait." },
    { kind: 'callout', tone: 'definition', title: 'Radioactive decay', text: "A nucleus is said to be radioactive if it transforms spontaneously into another nucleus by emitting radiation, without being struck or heated into it. In five-year-old words: an overweight nucleus is a popcorn kernel — it pops when IT decides, and all you can ever know is the batch's odds, never one kernel's moment." },
    { kind: 'para', text: "The name arrived before the explanation. In 1896 Henri Becquerel left uranium salts on a photographic plate in a drawer, and the plate fogged anyway. Something in the mineral was shooting rays with no light and no battery in sight. In 1898 Marie and Pierre Curie pounded through tonnes of pitchblende and pulled out polonium, named for Marie's homeland; radium came the same year, glowing pale in the dark like a jar of trapped starlight." },
    { kind: 'para', text: "In 1899 Ernest Rutherford sorted the mystery rays by how far they pierce: the stoppable ones he called alpha, the piercing ones beta. In 1900 Paul Villard added a third, even stranger kind — gamma, which slides through a whole person like wind through a doorway. And in 1902 Rutherford with Frederick Soddy wrote down the law this lesson teaches: the rays fade not because the atoms get tired, but because the atoms RUN OUT. That 1902 law is the oldest exact law of chance in all of physics." },
    { kind: 'para', text: "The honours stacked up like the clicks on a counter: Marie Curie's second Nobel in 1911, this time in chemistry, for discovering polonium and radium. In 1913 Soddy coined the word isotope for atoms that share a name but differ in weight — the same Z, different A, the very ladder you climbed in lesson 6.1. The vocabulary you are using today was assembled in eleven frantic years." },
    { kind: 'callout', tone: 'historical', title: 'The eleven year assembly', text: "1896 Becquerel finds uranium rays. 1898 the Curies announce polonium. 1899 Rutherford names alpha and beta. 1900 Villard names gamma. 1902 Rutherford and Soddy state the decay law. 1911 Marie's second Nobel. 1913 Soddy coins 'isotope'. No other corner of physics was mapped so fast by so small a cast." },
    { kind: 'heading', text: 'The law of the leftover' },
    { kind: 'para', text: "Before the algebra, watch one atom. An overweight nucleus carries a tiny probability of decaying in the next second — call it λ. Here is the strange part: that probability NEVER changes. Not after a billion years, not if you heat it, not if the nucleus has 'waited' a long time already. The nucleus has no memory. It does not age, rust, or wear thin. Every second is a fresh coin toss with the same biased coin." },
    { kind: 'para', text: "Now zoom out to the batch. If each atom tosses the same loaded coin every second, the batch loses a fixed SLICE of whatever it currently holds — not a fixed amount. A crowd of a million loses more atoms per second than a crowd of a thousand, but each crowd loses the same FRACTION. What fraction per second? Exactly λ. So the shrink rate is proportional to the crowd: the bigger the batch, the faster the drain, in strict proportion. That single sentence is the whole law; the calculus just cashes it." },
    { kind: 'para', text: "Why does such a soft guess land such an exact law? Because of the crowd. One atom's coin toss is unknowable — a burst, a silence, no rhythm at all. But a batch of a million atoms smooths the noise the way a stadium wave smooths a thousand random stands. Probability written on ONE atom becomes near-certainty written on MANY: the batch loses, every second, a fraction that wobbles by less and less as the crowd grows. Rutherford and Soddy could never predict the next click. They did not need to. The law lives in the thousands, and the thousands obey." },
    { kind: 'para', text: "And notice what the law refuses to say. There is no 'after enough time, it must be done' clause, no calendar sewn into the nucleus. Cut the wait in half, and the fraction that still waits is unchanged in character: the same odds, the same coin. That is why half life works as a clock even for rocks older than the oceans — the law never wears out, because it never runs on time. It runs on odds." },
    { kind: 'figure', caption: 'The popcorn lottery, drawn: two snapshots of the same pan. The winners are random, but the odds per kernel per tick never move — the same rule your nuclei obey, one coin toss per atom per second.', svg: m6CFigPopcorn() },
    { kind: 'derivation', title: 'The decay law from one honest guess', statement: 'Guess only this: each atom carries a fixed per second decay probability λ, so a batch of N atoms loses λN of them per second. Everything else follows.', steps: [
      { label: 'Count the losses', formula: '\\frac{dN}{dt} = -\\lambda N', explanation: 'The batch shrinks at rate λ per atom per second, so the drain is λ times whatever N currently is. The minus sign says the count only falls.' },
      { label: 'Separate the crowds', formula: '\\frac{dN}{N} = -\\lambda\\, dt', explanation: 'Divide both sides by N so all the atom language sits on the left and all the time language sits on the right.' },
      { label: 'Integrate both sides', formula: '\\ln N = -\\lambda t + C', explanation: 'The integral of 1/N is the natural logarithm; the constant C is set by how many atoms you started with.' },
      { label: 'Fix the starting line', formula: '\\ln\\frac{N}{N_0} = -\\lambda t', explanation: 'At t = 0 the batch is N₀, so C = ln N₀. The leftover fraction is now visible: it is an exponential in disguise.' },
      { label: 'Exponentiate', formula: 'N = N_0 e^{-\\lambda t}', explanation: 'Raise e to both sides. Out pops the law Rutherford and Soddy wrote in 1902 — pure chance, no aging anywhere in it.' },
      { label: 'Meet the half life', formula: '\\lambda = \\frac{\\ln 2}{T_{1/2}}', explanation: 'Set N = N₀/2 and solve: the time that halves the batch obeys ln 2 = λT½. With ln 2 = 0.69314718056, any half life converts straight into a decay constant.' },
    ], result: 'N = N₀ exp(−λt) with λ = ln2/T½: equal fractions in equal times, the half life converts to the constant through ln 2 = 0.69314718056' },
    { kind: 'para', text: "Read the law out loud: the count left equals the starting count times e to the minus λt. There is no t anywhere on its own — no deadline, no expiry date. That is why no atom ages. A radium atom formed in a rock four billion years ago and a radium atom born this afternoon carry the SAME 1.37278e-11 per second odds. The law only counts heads; it never checks birth certificates." },
    { kind: 'callout', tone: 'warn', title: 'The tired atom trap', text: "Exams love the trap: 'this sample is old, so its atoms decay faster now.' Wrong every time. Age changes nothing about λ. What age changes is N — how many atoms are still in the batch. Activity falls because the crowd thins, not because the survivors weaken. If a question hints that decay speeds up or slows down with time, temperature or pressure, refuse the hint: λ is the isotope's fingerprint, and fingerprints do not fade." },
    { kind: 'heading', text: 'The three dials' },
    { kind: 'para', text: "One isotope, three dials on the dashboard. Dial one: the half life T½, the time for half the batch to go. Dial two: the mean life τ — the average wait of all the atoms, which turns out to be τ = 1/λ = T½/ln2 ≈ 1.4427·T½, since 1/ln2 = 1.4426950408889634. Dial three: the activity A = λN — the clicks per second the whole batch makes right now. The first two dials are bolted to the isotope; the third one falls as the atoms leave." },
    { kind: 'para', text: "The mean life has an honest meaning most books skip. At t = τ, the law reads N/N₀ = e⁻¹ = 0.36787944 — about 36.79 percent still there. So τ is NOT the time when 'most atoms are gone'; it is the time when barely more than a third remain. The average wait is longer than the half life because a few patient atoms wait very long indeed, and they drag the average up, the way one slow shopper drags up a queue's average time." },
    { kind: 'figure', caption: 'The decay curve with its ladder rungs: 0.5 at one half life, 0.25 at two, 0.125 at three, 0.0625 at four. The orange ring marks one mean life τ = 1.4427 half lives, where 0.36787944 of the batch survives — the average wait is NOT the halfway point.', svg: m6CFigCurve() },
    { kind: 'equation', latex: 'A(t) = \\lambda N(t) = A_0 e^{-\\lambda t}, \\qquad \\frac{A}{A_0} = \\frac{N}{N_0}', note: 'the clicks fade by the same exponential as the atoms — activity is just the atom count priced per second' },
    { kind: 'table', caption: 'The half-life ladder: equal times, equal fractions. The engine checks every row.', head: ['half lives gone', 'fraction left N/N₀', 'percent decayed', 'the read'], rows: [
      ['1', '0.5', '50', 'half the batch is gone'],
      ['2', '0.25', '75', 'three quarters gone — decayed ≠ 2 × half gone'],
      ['3', '0.125', '87.5', 'one eighth left'],
      ['4', '0.0625', '93.75', 'one sixteenth left'],
      ['10', '9.77 × 10⁻⁴', '99.90', 'a thousandth left — but never zero'],
    ] },
    { kind: 'para', text: "Run the ladder with your thumb: after one half life half remains. After two, a quarter — because the halving happened AGAIN on whatever was left. After three, an eighth. After four, a sixteenth: 93.75 percent decayed, 6.25 percent stubborn. After ten, 9.77e-4 — about a thousandth, which is why 'ten half lives' is the practical finish line for any contamination scare. The batch approaches zero the way a patient queue approaches the front: always closer, never quite there." },
    { kind: 'formula', name: 'the decay law', latex: 'N = N_0 e^{-\\lambda t}', note: 'equal fractions in equal times; no atom ages — t never appears on its own' },
    { kind: 'formula', name: 'the decay constant', latex: '\\lambda = \\frac{\\ln 2}{T_{1/2}}', note: 'ln 2 = 0.69314718056; a per second probability, the isotope fingerprint' },
    { kind: 'formula', name: 'the mean life', latex: '\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.4427\\, T_{1/2}', note: 'at t = τ the survival read is e⁻¹ = 0.36787944' },
    { kind: 'formula', name: 'the activity', latex: 'A = \\lambda N', note: 'clicks per second; SI unit the becquerel, 1 Bq = 1 decay per second' },
    { kind: 'list', marker: 'roman', items: [
      'the half life T½ — the halving clock, bolted to the isotope forever;',
      'the mean life τ = 1.4427 × T½ — the average wait, longer because patient atoms skew it;',
      'the activity A = λN — the only dial that falls, and only because N falls.',
    ] },
    { kind: 'para', text: "Which dial does a Geiger counter actually read? The third. Every click is one atom's coin toss landing tails. So the counter reads λN — the odds per atom times how many atoms still own coins. The activity is the batch's chorus, not any one atom's voice. Keep those three dials straight and the rest of this lesson is just three registers of the same tune: radium for the curie, carbon for the clock, iodine for the clinic." },
    { kind: 'para', text: "Here is a lab habit worth stealing: you can measure a half life WITHOUT knowing N at all. Watch the counter, write down the clicks at t = 0, wait until the rate halves, and that wait IS T½ — because the activity fades by the same exponential as the count. Two counters, even a hundred times apart in strength, still halve in step. The dials all share one heartbeat, and the heartbeat is exp(−λt). That is the deep reason the exam can hand you an activity fraction and ask for an age, or hand you an age and ask for the clicks — the two questions are the same question wearing different coats." },
    { kind: 'figure', caption: 'The three dials of radium 226 at a glance: T½ = 1600 y bolted on, τ = 2308.19 y = 1.4427 × T½, and the falling dial A = 3.65658e10 Bq per gram — three dials, one law.', svg: m6CFigDials() },
    { kind: 'heading', text: 'The curie register' },
    { kind: 'para', text: "Time to weigh the click. Radium 226 carries a half life of 1600 years — patient, human-scale, perfect for a laboratory standard. Convert once: one Julian year is 365.25 days of 86400 seconds, exactly 3.1557600e7 s, so 1600 years is 5.049216e10 s. The decay constant is λ = ln2/T½ = 0.69314718056/5.049216e10 = 1.37278e-11 per second. Per year that is 4.33217e-4 — about 4 atoms in every 10,000 take the plunge each year. Tiny odds per atom; a gram makes them roar." },
    { kind: 'para', text: "Why does a gram roar? Because a gram holds an ocean of atoms. Lesson 6.1 taught the division: 1 g divided by the AME2020 mass 226.0254098 u (with u = 1.66053906660e-27 kg) gives 2.6644e21 atoms — the pinned register prints 2.664432e21. Now multiply the odds by the crowd: A = λN = 1.37278e-11 × 2.6644e21 = 3.66e10 decays per second to three figures. Three point six six times ten to the tenth clicks, every second, from a speck you could lose under your thumbnail." },
    { kind: 'example', title: 'The one gram radium ledger', steps: [
      'Take the clock: Ra-226 carries T½ = 1600 y, and one Julian year is exactly 3.1557600e7 s, so T½ = 5.049216e10 s.',
      'Now, the constant: λ = ln2/T½ = 0.69314718056/5.049216e10 = 1.37278e-11 per second (about 4 in every 10,000 atoms each year).',
      'Now, the crowd: N = 1 g / (226.0254098 u × 1.66053906660e-27 kg) = 2.6644e21 atoms — the register prints 2.664432e21.',
      'Now, the clicks: A = λN = 1.37278e-11 × 2.6644e21 = 3.66e10 Bq to three figures.',
      'Check against the register: the pinned ledger prints A = 3.65658e10 Bq — the same three figures, a named rounding, nothing more.',
      'Hence 1 g of radium clicks about 3.66e10 times per second: the register value 3.65658e10 Bq, a whisker under the 1910 curie.',
    ], answer: 'N = 2.6644e21 atoms and A = 3.66e10 Bq fresh; the pinned register reads 3.65658e10 Bq — about a 1.17 percent shortfall against the curie' },
    { kind: 'para', text: "That whisker has a name. In 1910 the curie was fixed at exactly 3.7e10 decays per second — the activity of one gram of radium, as best the lab could weigh it then. Today's ledger reads 3.65658e10 Bq for that same gram, so the old register sits (3.65658e10 − 3.7e10)/3.7e10 = −1.17 percent from the fresh division — the pinned gap is −1.1749 percent. The 1910 crew did nothing wrong: they carried crude mass estimates, and their mass was off by a whisker. The unit survived anyway, because a standard that everyone shares beats a standard that no one does." },
    { kind: 'callout', tone: 'insight', title: 'Two registers, one honest gap', text: "The engine ledger and the 1910 curie disagree by −1.1749 percent (the fresh division says −1.15 percent — the same story, named rounding on named rounding). We keep BOTH numbers because physics books do: textbook answers quote the curie register 3.7e10 Bq, and the honest engine value 3.65658e10 Bq sits right beside it. Naming the gap is not pedantry — it is how a science stays honest when a unit outlives its own accuracy." },
    { kind: 'para', text: "Mind the units when you brag about activity. The SI unit is the becquerel: 1 Bq is one decay per second — a small, honest click. The curie is 3.7e10 Bq — a whole gram's worth, a roar. A kitchen banana rates about 15 Bq of potassium 40; a gram of radium rates 3.65658e10. When an exam quotes activities in curies or millicuries, convert through 3.7e10 before comparing anything." },
    { kind: 'heading', text: 'The dating register' },
    { kind: 'para', text: "Now the loveliest trick: reading time from a fraction. Carbon 14 has a half life of 5730 years, so λ = ln2/T½ = 0.69314718056/(5730 × 3.1557600e7 s) = 3.83330e-12 per second — and its mean life is the register's 8266.79 years, 1.4427 times the half life. Pure carbon 14 would click hard: one gram holds 4.30053e22 atoms, giving 1.64939e11 Bq/g (the fresh division says 1.6485e11 — the safety-data register rounds to 1.65e11, and the pinned print sits just 0.037 percent under it). That number is why nobody keeps a jar of the stuff on the desk." },
    { kind: 'para', text: "But living things never hold pure carbon 14. Cosmic rays brew a trickle of it high in the sky, and while you breathe and eat, your carbon keeps the sky's ratio: about 1.2e-12 of all carbon atoms are carbon 14. Run the ledger: one gram of natural carbon carries about 6.022e10 carbon 14 atoms, so living carbon clicks at A₀ = 0.23078 Bq/g (the fresh division gives 0.2306379). The 1950 laboratory standard set this at 0.226 Bq/g — a named gap of −2.077 percent, born of the same old-register honesty as the curie." },
    { kind: 'para', text: "The magic: the moment a tree falls or a shell seals, the exchange stops. No new carbon 14 arrives; the stock just decays by the law. So the fraction of living activity that REMAINS is a clock face. Half the living value: 5730 years. A quarter: 11460 years. One sixteenth: 22920 years. And anything in between lands inside the law — read the fraction, take the logarithm, collect the age." },
    { kind: 'figure', caption: 'The carbon 14 clock face: activity falls from the living 0.23078 Bq/g along the law. The ringed orange dot is a hearth shard reading 0.115 Bq/g — just under half — so the clock reads 5752.9 years, just past one half life.', svg: m6CFigTimeline() },
    { kind: 'example', title: "The wood shard's clock", steps: [
      'Take the living ledger: the engine division gives A₀ = 0.2306379 Bq/g — the 1.2e-12 isotope ratio priced at λ = 3.83330e-12 per second.',
      'Now, the read: the hearth shard measures 0.115 Bq/g, so the survival ratio is A₀/A = 0.2306379/0.115 = 2.0055.',
      'Now, the logarithm: ln(2.0055) = 0.6959 — just over ln 2 = 0.69314718056, which is the give-away that we sit just past one half life.',
      'Now, the age: t = T½ × ln(A₀/A)/ln2 = 5730 × 0.6959/0.69314718056 = 5752.9 years.',
      'Check the sense: 0.115 is a hair under half of 0.2306, so the age must sit a hair past 5730 — and 5752.9 does.',
      'Hence the hearth burned about 5752.9 years ago.',
    ], answer: 't = 5752.9 y — the shard lost just under half its carbon 14, so the clock lands just past one half life' },
    { kind: 'para', text: "The dating register has a horizon. Ten half lives take the shard to 9.77e-4 of living activity — 57300 years — where the signal drowns in noise. So carbon 14 dates campfires, mummies and shipwrecks, but not dinosaurs; those need the million-year clocks of the geology register below. And it dates the MOMENT OF SEPARATION, not the carving: a wooden beam cut from a felled oak tells you when the oak stopped breathing, not when the carpenter raised the roof." },
    { kind: 'heading', text: 'The medical and geology registers' },
    { kind: 'para', text: "Iodine 131 is the clinic's favourite scout because its clock is sprint-sized: T½ = 8.0252 days, λ = 9.99668e-7 per second, mean life 11.5786 days. Swallow it and the thyroid grabs the iodine; meanwhile the clock washes the dose away. After 24 days — three half lives — the fraction left is 0.5³ = 0.12582 (12.58 percent). After 48 days, 0.12582² = 0.01583 (1.58 percent). Six days of scan, six weeks of near-vanishing: the dose does its job and then politely leaves." },
    { kind: 'para', text: "Two more clinic clocks. Cobalt 60 (T½ = 5.2714 y, λ = 4.16673e-9 per second) sits in radiotherapy bunkers, its long half life meaning a source stays strong for years of daily treatments. Radon 222 (T½ = 3.8235 d) is the uninvited guest — a radioactive gas seeping from rock into basements, living long enough to be inhaled, which is exactly why building codes track it. Same law, same dials, three very different rooms." },
    { kind: 'para', text: "The geology register runs the SAME law on patience itself. Uranium 238: T½ = 4.468e9 years, λ = 4.91589e-18 per second. Uranium 235: T½ = 7.04e8 years, λ = 3.11996e-17 per second. Divide and you get the pinned asymmetry λ₂₃₅/λ₂₃₈ = 6.3432 (the fresh division says 6.347 to four figures — a named register rounding): U-235 decays about six times faster, which is why Earth's rocks have burned through most of their U-235 while their U-238 mostly remains. Two clocks in one rock, ticking at different speeds, is a gift: cross-checks for ages spanning billions of years." },
    { kind: 'para', text: "Feel the fit between clock and job. Iodine's 8 days suit a clinic because a scan needs days, not centuries. Carbon's 5730 years suit archaeology because a campfire needs millennia resolved, not centuries. Uranium's 4.468e9 years suit geology because mountains need billions. The lesson: every timescale in this chapter is just one law wearing a different half life — pick the isotope whose halving matches the history you want to read, and the mathematics never changes." },
    { kind: 'para', text: "Notice what all five registers share. One law — N = N₀ exp(−λt). One conversion — λ = ln2/T½ with ln 2 = 0.69314718056. One activity law — A = λN. Only the half lives change: 8 days for iodine, 1600 years for radium, 5730 years for carbon, 4.468e9 years for uranium. The exam calls all of it 'the Nuclei chapter', and it asks for exactly three moves: convert half life to λ, run the ladder or the logarithm, price the crowd with A = λN." },
    { kind: 'callout', tone: 'exam', title: 'The JEE and NEET Nuclei register', text: "Every year the papers ask this chapter in the same four costumes: (1) convert T½ to λ — mind the Julian year 3.1557600e7 s and ln 2 = 0.69314718056; (2) ladder reads — 'after 3 half lives what remains?' (0.125), 'what percent decayed after 2?' (75 percent); (3) activity — A = λN with the 1-g radium register 3.65658e10 Bq and the curie 3.7e10 Bq; (4) ages — t = T½ × ln(A₀/A)/ln2. The mean life τ = 1.4427·T½ and its e⁻¹ = 0.36787944 read are the sneak questions. Drill the moves, quote the register, name the gap if the options wobble." },
    { kind: 'terms', items: [
      { term: 'radioactive decay', def: 'a nucleus transforms spontaneously by emitting radiation; the 1902 Rutherford-Soddy law says the batch fades by equal fractions in equal times' },
      { term: 'decay constant λ', def: 'the per atom, per second decay probability — the isotope fingerprint, blind to age, batch size, temperature and pressure; λ = ln2/T½' },
      { term: 'half life T½', def: 'the time for half the batch to decay; after n of them, N/N₀ = 0.5ⁿ (the ladder: 0.5, 0.25, 0.125, 0.0625)' },
      { term: 'mean life τ', def: 'the average wait per atom: τ = 1/λ = T½/ln2 ≈ 1.4427·T½; at one mean life the survival read is e⁻¹ = 0.36787944' },
      { term: 'activity A', def: 'the decays per second of the batch: A = λN; it fades by the same exponential as N, so A/A₀ = N/N₀' },
      { term: 'becquerel and curie', def: '1 Bq = 1 decay per second; the 1910 curie = 3.7e10 Bq — about 1.17 percent above the fresh 1-g radium ledger of 3.65658e10 Bq, the gap named' },
      { term: 'radiocarbon dating', def: 'living carbon holds the 1.2e-12 isotope ratio (0.23078 Bq/g engine, 0.226 standard); after death the stock decays, and the surviving fraction reads the age' },
      { term: 'the geology asymmetry', def: 'λ(U-235)/λ(U-238) = 6.3432: U-235 decays about six times faster, giving rocks two independent clocks that cross-check over billions of years' },
    ] },
    { kind: 'quiz', title: 'Quick check — five tosses of the coin', items: [
      {
        q: 'A freshly sealed cobalt-60 source and a twin sealed ten years ago sit side by side. What differs between them?',
        options: [
          'the older source has a larger decay constant λ',
          'the older source decays faster per atom',
          'nothing at all differs — the two are identical in every way',
          'only the atom count N differs: λ and T½ are the isotope fingerprint, so the older twin just makes fewer clicks per second',
          'the older source has a larger activity per atom',
        ],
        answer: 3,
        explain: 'The per atom odds λ = ln2/T½ never change with age — no atom ages, so options 1, 2 and 5 are the tired-atom trap. Option 3 overreaches: the two sources are NOT identical, because ten years of decay thinned the older batch, so its activity A = λN is lower. What survives unchanged is the fingerprint; what changed is the crowd.',
      },
      {
        q: 'After exactly ONE mean life τ = 1/λ, what fraction of the starting batch remains?',
        options: [
          'exactly one half, 0.5',
          'one quarter, 0.25',
          '0.632 — the share that has decayed',
          '0.75 — two half lives worth',
          'e⁻¹ = 0.36787944, about 36.79 percent',
        ],
        answer: 0,
        explain: 'At t = τ the law reads N/N₀ = exp(−λτ) = exp(−1) = 0.36787944, so option 4 is correct and the rest are classic confusions: 0.5 belongs to the HALF life (which is 1.4427 times SHORTER than the mean life), 0.25 to two half lives, 0.75 to nothing at all here, and 0.632 is the DECAYED share at one mean life, not the surviving one.',
      },
      {
        q: 'A sample has sat for exactly 4 half lives. What percent of it has decayed?',
        options: [
          '50 percent',
          '75 percent',
          '87.5 percent',
          '6.25 percent',
          '93.75 percent',
        ],
        answer: 4,
        explain: 'Four halvings leave 0.5⁴ = 0.0625 of the batch, so the decayed share is 1 − 0.0625 = 0.9375 = 93.75 percent. Option 3 quotes what REMAINS, not what went; 87.5 percent belongs to three half lives and 75 percent to two; 50 percent is one. The exam traps exactly this remains-versus-decayed flip.',
      },
      {
        q: 'The 1910 curie was fixed at 3.7e10 decays per second for one gram of radium-226. What does the fresh ledger read for that same gram?',
        options: [
          'exactly 3.7e10 Bq — the register still holds to the digit',
          'about 7.4e10 Bq, double the old register',
          'about 1.8e10 Bq, half the old register',
          'about 3.0e10 Bq, a fifth short',
          '3.65658e10 Bq — a named shortfall of 1.1749 percent against the curie',
        ],
        answer: 4,
        explain: 'The fresh division runs N = 2.6644e21 atoms per gram and λ = 1.37278e-11 per second, giving 3.66e10 Bq to three figures — the register print 3.65658e10 Bq. That sits 1.1749 percent under the 1910 value, because the curie was set on crude mass estimates. Options 1 to 3 invent gaps of zero, plus or minus a factor of two that no ledger supports.',
      },
      {
        q: 'A wood shard measures one quarter of the living carbon-14 activity. How old is the wood?',
        options: [
          '5730 years',
          '2865 years',
          '11460 years',
          '22920 years',
          '5752.9 years',
        ],
        answer: 2,
        explain: 'One quarter is 0.5², which takes TWO halvings, so the age is 2 × 5730 = 11460 years. Option 1 is the read for HALF the living activity and option 4 for one sixteenth; option 2 halves the half life, which no rung of the ladder does; option 5 is the read for the specific 0.115 Bq/g shard of the worked example, not for a quarter.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the decay-law register', sets: [
      { level: 'L1', questions: [
        {
          q: 'In one plain sentence each: what does the decay constant λ measure for a single atom, and what does it NOT depend on?',
          solution: [
            'Sol. Split the measure from the dependence.',
            'Take the measure: λ is the per atom, per second probability of decay — the odds one overweight nucleus carries for each second it lives.',
            'Now, the scale check: Ra-226 carries λ = 1.37278e-11 per second, which is 4.33217e-4 per year — about 4 atoms in every 10,000 take the plunge each year.',
            'Now, the NOT list: λ does not depend on the atom age, the batch size N, the temperature, or the pressure.',
            'Check the split: age and batch size change how many atoms are LEFT, never the odds each survivor carries — λ is the isotope fingerprint.',
            'Hence λ measures the fixed per atom per second decay odds, and it depends on the isotope alone.',
          ],
          answer: 'λ = the per atom, per second decay probability — fixed by the isotope, blind to age, batch size, temperature and pressure',
        },
        {
          q: 'Two identical radium-226 sources: one fresh, one ten times older. Explain why neither source ages the way a battery does, and state the one thing that does differ between them.',
          solution: [
            'Sol. Split the lottery from the bookkeeping.',
            'Take the lottery: every Ra-226 nucleus carries the same 1.37278e-11 per second odds from its first second to its last — decay is a coin toss, not a wearing out.',
            'Now, the battery contrast: a battery ages because its chemistry drains; a nucleus has no memory and no clock inside it that reads elapsed time.',
            'Now, what does differ: the older source has fewer atoms left — after ten half lives only 0.5¹⁰ = 9.77e-4 of the crowd survives.',
            'Check the consequence: with the crowd thinned by a factor of 1024, the activity A = λN is 1024 times smaller — same odds, smaller chorus.',
            'Hence nothing about each atom ages; the older source simply holds fewer atoms and clicks 1024 times less per gram.',
          ],
          answer: 'no atom ages — the older source just holds 9.77e-4 of the crowd (1024 times fewer atoms), so A = λN is 1024 times smaller',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A detector film starts with N₀ carrier atoms. Reading ONLY the half-life ladder, what fraction remains after 3 half lives, and what percent has decayed?',
          solution: [
            'Sol. Split the ladder read from the percent.',
            'Take the ladder: each half life keeps half of whatever is there, so three of them keep 0.5 × 0.5 × 0.5 = 0.5³.',
            'Now, the read: 0.5³ = 0.125 — one eighth of the batch survives.',
            'Now, the decayed share: 1 − 0.125 = 0.875, which is 87.5 percent.',
            'Check the trap: 87.5 percent is NOT 3 × 50 percent — the halvings compound on what is left, they do not add.',
            'Hence 0.125 remains and 87.5 percent has decayed after 3 half lives.',
          ],
          answer: 'N/N₀ = 0.125 (one eighth) remains; 87.5 percent decayed — the halvings compound, they never add',
        },
        {
          q: 'Show that after 2 half lives exactly 75 percent of a sample has decayed, and explain why the surviving 25 percent does not all decay in the following instant.',
          solution: [
            'Sol. Split the compounding from the lottery.',
            'Take the two halvings: after one half life the fraction left is 0.5; after two it is 0.5 × 0.5 = 0.25.',
            'Now, the decayed share: 1 − 0.25 = 0.75 — exactly 75 percent gone, engine-checked.',
            'Now, the lottery clause: the surviving quarter is not a tired remnant — each survivor carries the SAME per second odds λ it always carried.',
            'Check the odds: a half life later exactly half of THAT quarter goes — the batch halves again, it never fires all at once.',
            'Hence 75 percent decayed after 2 half lives, and the surviving quarter keeps tossing its unbiased-by-time coin.',
          ],
          answer: '0.5² = 0.25 remains, so 1 − 0.25 = 75 percent decayed; the survivors carry the same odds as ever, so they halve again — never vanish at once',
        },
        {
          q: 'Compute the surviving fraction after exactly ONE MEAN LIFE τ = 1/λ, and give the percent to two decimal places.',
          solution: [
            'Sol. Split the substitution from the read.',
            'Take the law: N/N₀ = exp(−λt), and at one mean life t = τ = 1/λ.',
            'Now, the exponent: −λt = −λ × (1/λ) = −1 — the λ cancels clean, for every isotope at once.',
            'Now, the read: N/N₀ = e⁻¹ = 0.36787944.',
            'Check the percent: 0.36787944 × 100 = 36.79 percent to two decimals.',
            'Hence one mean life leaves e⁻¹ = 0.36787944 of the batch — 36.79 percent, far past the halfway point.',
          ],
          answer: 'N/N₀ = e⁻¹ = 0.36787944 — 36.79 percent survives at one mean life, because τ is the AVERAGE wait, not the halfway mark',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (JEE Main register): The half-life of radium-226 is 1600 y and one Julian year is 3.1557600e7 s. Compute the decay constant λ in per second units and quote the register value.',
          solution: [
            'Sol. Split the clock from the constant.',
            'Take the seconds: T½ = 1600 × 3.1557600e7 s = 5.049216e10 s.',
            'Now, the conversion: λ = ln2/T½ = 0.69314718056/5.049216e10.',
            'Now, the division: λ = 1.37278e-11 per second — the register value, engine-exact to six figures.',
            'Check the size: per year this is λ × 3.1557600e7 = 4.33217e-4 — about 4 decays in every 10,000 atoms each year, plausibly patient.',
            'Hence λ(Ra-226) = 1.37278e-11 per second.',
          ],
          answer: 'λ = ln2/T½ = 0.69314718056/5.049216e10 s = 1.37278e-11 per second (the register value)',
        },
        {
          q: 'The iodine-131 half-life is 8.0252 days. Compute λ in per second units and the mean life τ in days, quoting the register values.',
          solution: [
            'Sol. Split the day clock from the mean wait.',
            'Take the seconds: T½ = 8.0252 × 86400 s = 693377.28 s.',
            'Now, the constant: λ = ln2/T½ = 0.69314718056/693377.28 = 9.99668e-7 per second — the register value.',
            'Now, the mean life: τ = 1/λ = 1.0003e6 s, and 1.0003e6/86400 = 11.58 days.',
            'Check against the register: the pinned print is τ = 11.5786 days — the same 11.58 at four figures, and note τ = 1.4427 × 8.0252 as the law demands.',
            'Hence λ(I-131) = 9.99668e-7 per second and τ = 11.5786 days (register).',
          ],
          answer: 'λ = 9.99668e-7 per second; τ = 1/λ = 11.58 days — the register print 11.5786 d, and τ = 1.4427 × T½ holds',
        },
        {
          q: 'Radiocarbon half-life is 5730 y. Compute the decay constant λ in per second units (Julian year 3.1557600e7 s), and give λ per year so you can feel the odds.',
          solution: [
            'Sol. Split the per second value from the per year feel.',
            'Take the seconds: T½ = 5730 × 3.1557600e7 s = 1.80825048e14 s.',
            'Now, the constant: λ = ln2/T½ = 0.69314718056/1.80825048e14 = 3.83330e-12 per second — the register value.',
            'Now, the per year odds: λ × 3.1557600e7 = ln2/5730 = 1.20968e-4 per year.',
            'Check the feel: 1.20968e-4 means about 1 atom in every 8300 takes the plunge each year — a slow, steady siphon.',
            'Hence λ(C-14) = 3.83330e-12 per second, or 1.20968e-4 per year.',
          ],
          answer: 'λ = 3.83330e-12 per second (register) = 1.20968e-4 per year — about 1 atom in 8300 each year',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style (NEET register): Work the one gram radium-226 ledger — from T½ = 1600 y and the AME2020 mass 226.0254098 u, find N per gram, then A, and quote the register activity.',
          solution: [
            'Sol. Split the crowd from the clicks.',
            'Take the crowd: N = 1 g/(226.0254098 u × 1.66053906660e-27 kg) = 2.6644e21 atoms — the register prints 2.664432e21.',
            'Now, the constant: λ = ln2/T½ = 0.69314718056/(1600 × 3.1557600e7 s) = 1.37278e-11 per second.',
            'Now, the clicks: A = λN = 1.37278e-11 × 2.6644e21 = 3.66e10 Bq to three figures.',
            'Check the register: the pinned ledger reads 3.65658e10 Bq — the same three figures, the named rounding.',
            'Hence one gram of Ra-226 clicks 3.66e10 times per second: the register value 3.65658e10 Bq.',
          ],
          answer: 'N = 2.6644e21 atoms (register 2.664432e21); A = 3.66e10 Bq fresh — the pinned register 3.65658e10 Bq',
        },
        {
          q: 'The 1910 curie was fixed at 3.7e10 decays per second for one gram of radium-226. By what percent does the register activity 3.65658e10 Bq fall short of it? Name the gap and its cause.',
          solution: [
            'Sol. Split the percent from the cause.',
            'Take the gap: 3.65658e10 − 3.7e10 = −0.04342e10 Bq.',
            'Now, the percent: −0.04342e10/3.7e10 × 100 = −1.17 percent to three figures.',
            'Now, the register: the pinned gap is −1.1749 percent — the fresh division says −1.15 percent, a named rounding on a named rounding.',
            'Check the cause: the 1910 crew set the curie on crude mass estimates; today the AME2020 mass 226.0254098 u prices the same gram a whisker lower.',
            'Hence the shortfall is 1.17 percent (register −1.1749 percent), the honest gap every book names and no exam hides.',
          ],
          answer: '(3.65658e10 − 3.7e10)/3.7e10 = −1.17 percent — the pinned register gap −1.1749 percent, born of the 1910 crude mass estimates',
          figures: [{ svg: m6CSolCurie(), caption: 'The gap, drawn to scale: the engine register bar of 3.65658e10 Bq against the 1910 curie bar of 3.7e10 Bq — 1.1749 percent of missing bar.' }],
        },
        {
          q: 'Compute the specific activity of PURE carbon-14 per gram: take the atoms per gram from the AME2020 mass 14.0032419884 u, multiply by λ = 3.83330e-12 per second, and quote the register value and the safety register beside it.',
          solution: [
            'Sol. Split the crowd from the specific activity.',
            'Take the crowd: N = 1 g/(14.0032419884 u × 1.66053906660e-27 kg) = 4.30053e22 atoms per gram.',
            'Now, the clicks: A = λN = 3.83330e-12 × 4.30053e22 = 1.6485e11 Bq/g to five figures.',
            'Now, the register: the pinned print is 1.64939e11 Bq/g — the same five-figure story within the register tolerance.',
            'Check the safety shelf: the safety-data register rounds to 1.65e11 Bq/g, and the pinned print sits just 0.037 percent under it.',
            'Hence pure C-14 clicks at 1.64939e11 Bq/g (register) — 1.65e11 on the safety shelf, a hundred billion reasons to keep it jarred.',
          ],
          answer: 'N = 4.30053e22 atoms per gram; A = 1.64939e11 Bq/g (register, fresh division 1.6485e11) — 0.037 percent under the safety register 1.65e11 Bq/g',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main register): Charcoal from an ancient hearth measures 0.115 Bq/g of carbon-14 activity. Living carbon carries A₀ = 0.2306379 Bq/g on the engine ledger. Compute the age of the wood.',
          solution: [
            'Sol. Split the survival ratio from the age.',
            'Take the ratio: A₀/A = 0.2306379/0.115 = 2.0055 — just over one halving.',
            'Now, the logarithm: ln(2.0055) = 0.6959, just over ln 2 = 0.69314718056.',
            'Now, the clock: t = T½ × ln(A₀/A)/ln2 = 5730 × 0.6959/0.69314718056.',
            'Now, the division: 0.6959/0.69314718056 = 1.0040, so t = 5730 × 1.0040 = 5752.9 years.',
            'Check the sense: 0.115 is a hair under half of 0.2306, so the clock must sit a hair past one half life — 5752.9 does.',
            'Hence the hearth burned about 5752.9 years ago.',
          ],
          answer: 't = 5730 × ln(2.0055)/ln 2 = 5752.9 y — just past one half life, because the shard kept just under half its living activity',
          figures: [{ svg: m6CSolShard(), caption: 'The shard read: the ringed dot at 5752.9 years sits just past the 5730-year half-life tick on the dating timeline.' }],
        },
        {
          q: 'exam-style (NEET register): A patient receives a dose of iodine-131, whose half-life is 8.0252 days. What fraction of the dose remains after 24 days, and after 48 days? Quote the register fractions and say what they mean for the washout.',
          solution: [
            'Sol. Split the two reads from their meaning.',
            'Take the first window: 24 days is 24/8.0252 = 2.9906 half lives, so the fraction left is 0.5 raised to the 2.9906 power.',
            'Now, the read: 0.5 to the 2.9906 power = 0.12582 — the register fraction, 12.58 percent of the dose.',
            'Now, the second window: 48 days is double the time, so the fraction squares: 0.12582² = 0.01583.',
            'Check the meaning: after six weeks only 1.58 percent of the dose remains — the scout has scanned the thyroid and then left the building.',
            'Hence 0.12582 remains at 24 days and 0.01583 at 48 days — the washout the clinic counts on.',
          ],
          answer: 'after 24 d: 0.12582 remains (12.58 percent); after 48 d: 0.01583 remains (1.58 percent) — the dose scans, then washes out',
          figures: [{ svg: m6CSolWashout(), caption: 'The washout to scale: 0.12582 of the dose after 24 days, 0.01583 after 48 days, against the dashed half-dose line.' }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the mean life τ = 1/λ from the decay law, then show τ = T½/ln2 and prove the 1.4427 factor. Where does the e⁻¹ read come from?',
          solution: [
            'Sol. Split the average from the factor.',
            'Take the averaging setup: the surviving atoms at time t number N₀ exp(−λt), and in a short window dt the batch loses λN₀ exp(−λt) atoms whose lifetime was t.',
            'Now, the average: τ = (integral of t × λ exp(−λt) dt from 0 to ∞) = 1/λ — integration by parts, the exponential hands the answer over.',
            'Now, the half-life bridge: λ = ln2/T½, so τ = 1/λ = T½/ln2.',
            'Now, the factor: 1/ln2 = 1/0.69314718056 = 1.4426950408889634 — quoted as 1.4427, the mean life runs 44 percent longer than the half life.',
            'Check the read: at t = τ the law gives N/N₀ = exp(−λτ) = exp(−1) = 0.36787944 — the average wait is NOT the halfway point.',
            'Hence τ = 1/λ = T½/ln2 = 1.4427 × T½, and one mean life leaves 36.79 percent alive.',
          ],
          answer: 'τ = (integral of t λ exp(−λt) dt) = 1/λ = T½/ln2 = 1.4426950408889634 × T½ (quote 1.4427); at t = τ, N/N₀ = e⁻¹ = 0.36787944',
        },
        {
          q: 'The geology register pins λ(U-235)/λ(U-238) = 6.3432 with T½(U-238) = 4.468e9 y and T½(U-235) = 7.04e8 y. Show why the ratio equals T½(238)/T½(235), verify it, and explain what the asymmetry does for rock clocks.',
          solution: [
            'Sol. Split the ratio law from its job.',
            'Take the ratio law: both lambdas share the same ln2 numerator, so λ₂₃₅/λ₂₃₈ = (ln2/T½₂₃₅)/(ln2/T½₂₃₈) = T½₂₃₈/T½₂₃₅ — the half lives swap.',
            'Now, the division: 4.468e9/7.04e8 = 6.347 to four figures.',
            'Now, the register: the pinned print is 6.3432 — the same six-and-a-bit ratio, a named rounding at the fifth figure.',
            'Check the job: because U-235 decays about six times faster, old rocks have burned most of their U-235 while U-238 mostly survives — two clocks in one stone.',
            'Now, the cross-check: each uranium chain crawls down to its own lead isotope, so the two lead reads must agree — and when they do, the age is trusted across billions of years.',
            'Hence the ratio 6.3432 (register) is why geology can date rocks twice over and catch any clock that lies.',
          ],
          answer: 'λ₂₃₅/λ₂₃₈ = T½(238)/T½(235) = 4.468e9/7.04e8 = 6.347 (register print 6.3432): U-235 decays about six times faster, giving rocks two independent lead clocks that cross-check over Gyr',
        },
      ] },
    ] },
  ],
}

export { lessonMod6C }

/* ==================================================================
/**
 * SEAT D — lesson 6.4 "Fission and Fusion Previewed" (id mod-fission-fusion-previewed,
 * export lessonMod6D). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to assemble
 * into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/GROUND.md
 * (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and recomputed by
 * docs/research/mod-ch06-wip/v-mod6D.ts (74/74 GREEN) — the engine wins over
 * prose. The SEAT D register: the fission channel n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n
 * with the ATOMIC-mass ledger 235.0439299 + 1.00866491595 − 140.914411 −
 * 91.9261562 − 3×1.00866491595 = 0.18603287 u → the PROMPT release 173.2927 MeV
 * (the WNA register for this channel ~170 MeV); the fragment β-cascades +
 * gammas + delayed neutrons carry ≈ 26.7 MeV more → the canonical ~200 MeV
 * total available (= 3.204353268e-11 J per fission; the prompt alone pays
 * 0.734293 MeV/nucleon of the 236-nucleon system); the gram register
 * 2.562123e21 fissions/g → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg
 * of coal at 30 MJ/kg (2802.27 kg at 29.3 MJ/kg); the chain register ~2.43
 * prompt neutrons/fission, delayed fraction 0.66 percent = 0.016038/fission,
 * k = 1 criticality; the fusion ledger 4 ¹H → ⁴He + 2e⁺ + 2ν, Δm =
 * 0.0286968735 u → 26.7309 MeV (6.6827/n, positron book 2×0.511 = 1.022 MeV
 * named) and the D-T primed shot Δm = 0.01888289 u → 17.5886 MeV (3.5177/n);
 * the honesty ratio 9.1016× per nucleon over fission (D-T vs p-p 0.52644);
 * the Sun's ledger ṁ = L/c² = 4.27925e9 kg/s and lifetime (10 percent core,
 * 0.7 percent mass→energy) 3.25347e17 s = 10.309 Gyr; the barrier honesty
 * 3.24258 fm → 0.444126 MeV vs solar kT 1.35387 keV = 0.003049 of the wall
 * (tunneling carries the Sun); NIF 2022 gain 3.15/2.05 = 1.5366. 6.2
 * callbacks: the two arms 1.4261 (fusion, from ⁴He 7.0739) and 0.93 (fission,
 * from ²³⁸U 7.5701), the Ni-62 peak 8.7946 ahead of Fe-56 8.7904 by 0.0042.
 * Constants: 1 u = 931.49410242 MeV = 1.66053906660e-27 kg; NA = 6.02214076e23;
 * e = 1.602176634e-19 C; c = 2.99792458e8 m/s; e²/4πε₀ = 1.439964 MeV·fm;
 * kB = 1.380649e-23 J/K; L = 3.846e26 W; M = 1.989e30 kg; Julian year
 * 3.15576e7 s.
 *
 * Quiz key [3,2,1,4,1] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-radioactivity-law,
 * mod-mass-defect. Sources: codata-2018, ame2020-atomic-masses,
 * wna-physics-of-nuclear-energy, neet-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the WNA physics register
 * and the AME2020 mass tables are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Dpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / warning / the missing-mass marks
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Dr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6D SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m6Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Dtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Dpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m6Dpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Dr(x)}" y="${m6Dr(y)}" font-family="${m6Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m6Dr(x)}" y="${m6Dr(y)}" font-family="${m6Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Dline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Dpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Dr(x1)}" y1="${m6Dr(y1)}" x2="${m6Dr(x2)}" y2="${m6Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Ddot = (x: number, y: number, color = m6Dpal.ink, r = 3.5): string =>
  `<circle cx="${m6Dr(x)}" cy="${m6Dr(y)}" r="${r}" fill="${color}"/>`

const m6Dcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Dr(cx)}" cy="${m6Dr(cy)}" r="${m6Dr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Drect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Dr(x)}" y="${m6Dr(y)}" width="${m6Dr(w)}" height="${m6Dr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Dpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Darrow = (x1: number, y1: number, x2: number, y2: number, color = m6Dpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Dline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Dr(x2)},${m6Dr(y2)} ${m6Dr(bx + px * 4.5)},${m6Dr(by + py * 4.5)} ${m6Dr(bx - px * 4.5)},${m6Dr(by - px * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m6D body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the curve as a slide: both ends roll toward Ni-62 */
const m6DFigSlide = (): string => {
  const p: string[] = []
  const X = (A: number): number => 90 + ((Math.log10(A) - Math.log10(3)) / (Math.log10(240) - Math.log10(3))) * 700
  const Y = (v: number): number => 370 - ((v - 6.9) / 2.1) * 300
  p.push(m6Dtxt(430, 28, 'THE BINDING CURVE AS A SLIDE: BOTH ENDS ROLL TOWARD THE MIDDLE', 13, m6Dpal.tealInk, 'middle', '700'))
  // axes
  p.push(m6Darrow(90, 370, 830, 370, m6Dpal.ink, 2.2))
  p.push(m6Darrow(90, 370, 90, 55, m6Dpal.ink, 2.2))
  p.push(m6Dtxt(102, 70, 'binding energy per nucleon (MeV)', 11.5, m6Dpal.ink, 'start', '700'))
  p.push(m6Dtxt(824, 396, 'mass number A (log scale)', 11.5, m6Dpal.ink, 'end', '700'))
  // grid at 7.5, 8.0, 8.5
  for (const g of [7.5, 8, 8.5]) {
    p.push(m6Dline(90, Y(g), 820, Y(g), m6Dpal.grid, 1.2, '4 5'))
    p.push(m6Dtxt(80, Y(g) + 4, `${g.toFixed(1)}`, 11, m6Dpal.teal, 'end'))
  }
  p.push(m6Dtxt(80, 374, '6.9', 11, m6Dpal.teal, 'end'))
  // the curve through the pinned per-nucleon registers
  const pts = [
    [4, 7.0739], [12, 7.6801], [16, 7.9762], [56, 8.7904], [62, 8.7946], [238, 7.5701],
  ].map(([A, v]) => `${m6Dr(X(A))},${m6Dr(Y(v))}`)
  p.push(m6Dpoly(pts, m6Dpal.tealInk, 2.8))
  // pinned dots + labels
  const marks: [number, number, string][] = [
    [4, 7.0739, '⁴He: 7.0739'], [16, 7.9762, '¹⁶O: 7.9762'], [56, 8.7904, '⁵⁶Fe: 8.7904'],
    [62, 8.7946, '⁶²Ni: 8.7946 — the true top'], [238, 7.5701, '²³⁸U: 7.5701'],
  ]
  for (const [A, v, lab] of marks) {
    const x = X(A), y = Y(v)
    p.push(m6Ddot(x, y, m6Dpal.orange, 5))
    p.push(m6Dcircle(x, y, 9, m6Dpal.orange, 1.6))
  }
  p.push(m6Dtxt(X(4) - 14, Y(7.0739) + 26, '⁴He: 7.0739', 11, m6Dpal.orange, 'start', '700'))
  p.push(m6Dtxt(X(16), Y(7.9762) + 26, '¹⁶O: 7.9762', 11, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dtxt(X(56) - 16, Y(8.7904) - 16, '⁵⁶Fe: 8.7904', 11, m6Dpal.orange, 'end', '700'))
  p.push(m6Dtxt(X(62) + 12, Y(8.7946) - 16, '⁶²Ni: 8.7946 — the true top', 11, m6Dpal.red, 'start', '700'))
  p.push(m6Dtxt(X(238) - 6, Y(7.5701) + 26, '²³⁸U: 7.5701', 11, m6Dpal.orange, 'end', '700'))
  // the two arms as slide arrows
  p.push(m6Darrow(170, 330, 520, 130, m6Dpal.green, 2.6))
  p.push(m6Dtxt(300, 200, 'fusion arm: climb 8.5 − 7.0739 = 1.4261 per nucleon', 11.5, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Darrow(740, 262, 610, 130, m6Dpal.amber, 2.6))
  p.push(m6Dtxt(710, 210, 'fission arm: climb 0.93', 11.5, m6Dpal.amber, 'middle', '700'))
  p.push(m6Dtxt(710, 228, '(8.5 − 7.5701 = 0.9299)', 11, m6Dpal.amber, 'middle'))
  // bottom chip
  p.push(m6Drect(190, 396, 480, 0.1, m6Dpal.paper, m6Dpal.paper, 0.1))
  p.push(m6Dtxt(430, 420, 'every move toward ⁶²Ni is downhill on energy — so BOTH ends pay out', 11.5, m6Dpal.tealInk, 'middle', '700'))
  return m6Dsvg(860, 432, 'The binding energy per nucleon against mass number: the curve rises from helium 4 at 7.0739 through oxygen 16 at 7.9762 to the nickel 62 peak at 8.7946, with iron 56 at 8.7904 just below, then falls to uranium 238 at 7.5701; a fusion arrow climbs 1.4261 from the light end and a fission arrow climbs 0.93 from the heavy end', p)
}

/* body figure 2 — the fission ledger bar: in vs out, the missing book */
const m6DFigLedger = (): string => {
  const p: string[] = []
  const x0 = 90, pxPerU = 2.953
  const W = (u: number): number => u * pxPerU
  p.push(m6Dtxt(430, 28, 'THE FISSION LEDGER, WEIGHED IN ATOMIC MASS UNITS', 13, m6Dpal.tealInk, 'middle', '700'))
  // IN bar: U-235 + n
  p.push(m6Dtxt(60, 76, 'in', 12, m6Dpal.ink, 'start', '700'))
  p.push(m6Drect(x0, 84, W(235.0439299), 38, m6Dpal.teal, m6Dpal.tealInk, 1.6))
  p.push(m6Drect(x0 + W(235.0439299), 84, W(1.00866491595), 38, m6Dpal.amber, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(x0 + W(235.0439299) / 2, 108, '²³⁵U: 235.0439299', 12, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(780, 134, '+ one neutron: 1.00866491595', 11, m6Dpal.amber, 'end', '700'))
  // OUT bar: Ba + Kr + 3n
  p.push(m6Dtxt(60, 166, 'out', 12, m6Dpal.ink, 'start', '700'))
  const bW = W(140.914411), kW = W(91.9261562), nW = W(3 * 1.00866491595)
  p.push(m6Drect(x0, 174, bW, 38, m6Dpal.green, m6Dpal.greenInk, 1.6))
  p.push(m6Drect(x0 + bW, 174, kW, 38, m6Dpal.mid, m6Dpal.greenInk, 1.6))
  p.push(m6Drect(x0 + bW + kW, 174, nW, 38, m6Dpal.amber, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(x0 + bW / 2, 198, '¹⁴¹Ba: 140.914411', 12, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(x0 + bW + kW / 2, 198, '⁹²Kr: 91.9261562', 12, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(x0 + bW + kW + nW / 2, 240, '3 neutrons', 11, m6Dpal.amber, 'middle', '700'))
  // the missing book: dashed guides + red gap marker
  const xIn = x0 + W(235.0439299 + 1.00866491595)
  const xOut = x0 + W(140.914411 + 91.9261562 + 3 * 1.00866491595)
  p.push(m6Dline(xOut, 166, xOut, 218, m6Dpal.red, 2))
  p.push(m6Dline(xIn, 78, xIn, 218, m6Dpal.red, 2, '5 4'))
  p.push(m6Dtxt(600, 156, 'the missing book: Δm = 0.18603287 u', 12, m6Dpal.red, 'middle', '700'))
  // electron bookkeeping chip
  p.push(m6Drect(x0, 248, 500, 34, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(x0 + 250, 270, 'ATOMIC masses: the 92 electron books balance 56 + 36 — nothing left over', 11.5, m6Dpal.tealInk, 'middle', '700'))
  // energy ladder chips
  p.push(m6Darrow(x0 + 60, 296, x0 + 60, 330, m6Dpal.orange, 2.4))
  p.push(m6Drect(x0, 334, 700, 36, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(x0 + 350, 357, 'Δm × 931.49410242 MeV per u → the PROMPT release: 173.2927 MeV', 12, m6Dpal.orange, 'middle', '700'))
  p.push(m6Darrow(x0 + 660, 374, x0 + 660, 402, m6Dpal.orange, 2.4))
  p.push(m6Drect(x0, 404, 700, 36, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(x0 + 350, 427, '+ ≈ 26.7 MeV the fragments carry → the canonical ~200 MeV total available', 12, m6Dpal.red, 'middle', '700'))
  return m6Dsvg(860, 448, 'The fission mass ledger: the bar of uranium 235 at 235.0439299 u plus one neutron at 1.00866491595 u sits a whisker above the bar of barium 141 at 140.914411 u, krypton 92 at 91.9261562 u and three neutrons; the missing book of 0.18603287 u converts through 931.49410242 MeV per u into the prompt 173.2927 MeV, and the fragments carry about 26.7 more toward the 200 MeV total', p)
}

/* body figure 3 — the chain scene: 3 neutrons out, one re-strikes, the delayed riders steer */
const m6DFigChain = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 28, 'THE CHAIN: 2.43 NEUTRONS OUT, ONE STRIKES AGAIN, 0.66 PERCENT STEER', 13, m6Dpal.tealInk, 'middle', '700'))
  // incoming neutron
  p.push(m6Ddot(70, 180, m6Dpal.amber, 5))
  p.push(m6Darrow(78, 180, 160, 180, m6Dpal.amber, 2.6))
  p.push(m6Dtxt(96, 162, 'one neutron in', 11, m6Dpal.amber, 'middle', '700'))
  // the fissioning nucleus + burst
  p.push(m6Dcircle(210, 180, 40, m6Dpal.tealInk, 2.4, m6Dpal.panel2))
  p.push(m6Dtxt(210, 176, '²³⁵U', 13, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Dtxt(210, 196, '+ n', 11, m6Dpal.teal, 'middle'))
  for (const a of [30, 90, 150, 210, 330]) {
    const rad = (a * Math.PI) / 180
    p.push(m6Dline(210 + 44 * Math.cos(rad), 180 - 44 * Math.sin(rad), 210 + 58 * Math.cos(rad), 180 - 58 * Math.sin(rad), m6Dpal.orange, 2))
  }
  // the two fragments
  p.push(m6Dcircle(330, 120, 26, m6Dpal.greenInk, 2.2, m6Dpal.panel))
  p.push(m6Dtxt(330, 124, '¹⁴¹Ba', 11.5, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Dcircle(330, 240, 22, m6Dpal.greenInk, 2.2, m6Dpal.panel))
  p.push(m6Dtxt(330, 244, '⁹²Kr', 11.5, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Darrow(252, 158, 302, 132, m6Dpal.green, 2.2))
  p.push(m6Darrow(252, 202, 306, 230, m6Dpal.green, 2.2))
  // three neutrons out: two fly free, one re-strikes
  p.push(m6Darrow(252, 176, 400, 176, m6Dpal.amber, 2.4))
  p.push(m6Ddot(430, 176, m6Dpal.amber, 5))
  p.push(m6Dtxt(435, 168, '2.43 prompt neutrons fly', 11, m6Dpal.amber, 'start', '700'))
  p.push(m6Darrow(430, 176, 560, 176, m6Dpal.orange, 2.6))
  p.push(m6Dcircle(610, 176, 40, m6Dpal.tealInk, 2.4, m6Dpal.panel2))
  p.push(m6Dtxt(610, 180, '²³⁵U', 13, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Dtxt(610, 60, 'one strikes again: k = 1', 12, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dline(610, 74, 610, 132, m6Dpal.orange, 1.6, '4 4'))
  // the k chips
  p.push(m6Drect(560, 246, 250, 60, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(685, 270, 'k = 1: the fire holds steady', 11.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Dtxt(685, 292, 'k above 1 runs away, k below 1 dies', 11, m6Dpal.teal, 'middle'))
  // the delayed riders chip
  p.push(m6Drect(90, 322, 700, 60, m6Dpal.panel2, m6Dpal.sep, 1.8))
  p.push(m6Dtxt(440, 348, 'the steering wheel: 0.66 percent of the 2.43 ride LATE = 0.016038 neutrons per fission', 12, m6Dpal.red, 'middle', '700'))
  p.push(m6Dtxt(440, 370, 'a few seconds of grace — exactly what control rods need to steer k back to 1', 11.5, m6Dpal.tealInk, 'middle'))
  return m6Dsvg(860, 400, 'The chain reaction scene: one neutron enters uranium 235, the nucleus bursts into barium 141 and krypton 92 plus 2.43 prompt neutrons, one of which re-strikes a second uranium nucleus holding k at 1, while 0.66 percent of the neutrons arrive late as the steering wheel', p)
}

/* body figure 4 — the Sun ledger: 4 H to He, the mass rate, the wall */
const m6DFigSun = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 28, 'THE SUN LEDGER: 4 ¹H → ⁴He, AND THE WALL IT TUNNELS', 13, m6Dpal.tealInk, 'middle', '700'))
  // LEFT panel: the net reaction
  p.push(m6Drect(60, 56, 250, 210, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
  p.push(m6Dtxt(185, 84, 'THE NET REACTION', 12, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Drect(80, 104, 90, 40, m6Dpal.teal, m6Dpal.tealInk, 1.6))
  p.push(m6Dtxt(125, 128, '4 ¹H', 12.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Darrow(174, 124, 216, 124, m6Dpal.orange, 2.6))
  p.push(m6Drect(220, 104, 70, 40, m6Dpal.green, m6Dpal.greenInk, 1.6))
  p.push(m6Dtxt(255, 128, '⁴He', 12.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Dtxt(185, 168, '+ 2 e⁺ + 2 ν', 12, m6Dpal.teal, 'middle', '700'))
  p.push(m6Dtxt(185, 200, '26.7309 MeV out', 13, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dtxt(185, 224, '6.6827 per nucleon', 11.5, m6Dpal.mid, 'middle', '700'))
  p.push(m6Dtxt(185, 248, 'the positron book: 2 × 0.511 = 1.022 MeV', 11, m6Dpal.tealInk, 'middle'))
  // MIDDLE panel: the mass rate + lifetime
  p.push(m6Drect(340, 56, 250, 210, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
  p.push(m6Dtxt(465, 84, 'THE MASS RATE', 12, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Dtxt(465, 128, '4.27925e9 kg', 15, m6Dpal.orange, 'middle', '700'))
  p.push(m6Dtxt(465, 152, 'of mass to energy, every second', 11.5, m6Dpal.ink, 'middle'))
  p.push(m6Dtxt(465, 176, 'ṁ = L ÷ c² = 4.27925e9 kg/s', 11.5, m6Dpal.mid, 'middle', '700'))
  p.push(m6Dline(370, 196, 560, 196, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(465, 220, '10 percent core, 0.7 percent to energy:', 11, m6Dpal.tealInk, 'middle'))
  p.push(m6Dtxt(465, 244, '3.25347e17 s = 10.309 Gyr of burn', 12, m6Dpal.orange, 'middle', '700'))
  // RIGHT panel: the wall vs kT
  p.push(m6Drect(620, 56, 210, 210, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
  p.push(m6Dtxt(725, 84, 'THE WALL, HONESTLY', 12, m6Dpal.greenInk, 'middle', '700'))
  p.push(m6Drect(650, 104, 160, 30, m6Dpal.red, m6Dpal.red, 1.6))
  p.push(m6Dtxt(730, 124, 'barrier 0.444126 MeV', 11.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Drect(650, 144, 0.6, 30, m6Dpal.amber, m6Dpal.amber, 1.2))
  p.push(m6Dline(650.6, 159, 700, 159, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(706, 163, 'kT: 1.35387 keV', 11, m6Dpal.amber, 'start', '700'))
  p.push(m6Dtxt(725, 208, 'kT is 0.003049 of the wall', 11.5, m6Dpal.red, 'middle', '700'))
  p.push(m6Dtxt(725, 232, 'tunneling — chapter 5 — carries the Sun', 11, m6Dpal.tealInk, 'middle'))
  // bottom chip
  p.push(m6Drect(190, 296, 480, 36, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 319, 'NIF, Dec 2022: 2.05 MJ in → 3.15 MJ out — gain 1.5366, the first lab ignition', 11.5, m6Dpal.tealInk, 'middle', '700'))
  return m6Dsvg(860, 352, 'The Sun ledger in three panels: four hydrogen atoms convert to helium 4 releasing 26.7309 MeV with the positron book of 1.022 MeV named; the Sun converts 4.27925e9 kg of mass to energy every second for 10.309 Gyr; and the Coulomb wall of 0.444126 MeV towers over the core kT of 1.35387 keV, just 0.003049 of the wall, so tunneling carries the burn', p)
}

/* ------------------------------------------------------------------ */
/* m6D solution figures (exactly 3, on 3 distinct questions)           */
/* ------------------------------------------------------------------ */

/* solution figure 1 — the fission channel ledger bars (L2) */
const m6DSolLedger = (): string => {
  const p: string[] = []
  const x0 = 80, pxPerU = 2.6
  p.push(m6Dtxt(430, 26, 'THE CHANNEL LEDGER: IN MINUS OUT, THEN × 931.49410242', 12.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Drect(x0, 44, (235.0439299 + 1.00866491595) * pxPerU, 30, m6Dpal.teal, m6Dpal.tealInk, 1.6))
  p.push(m6Dtxt(x0 + 8, 64, 'in: 235.0439299 + 1.00866491595 = 236.0525948 u', 11.5, m6Dpal.white, 'start', '700', false))
  p.push(m6Drect(x0, 92, (140.914411 + 91.9261562 + 3 * 1.00866491595) * pxPerU, 30, m6Dpal.mid, m6Dpal.greenInk, 1.6))
  p.push(m6Dtxt(x0 + 8, 112, 'out: 140.914411 + 91.9261562 + 3 × 1.00866491595 = 235.8665619 u', 11.5, m6Dpal.white, 'start', '700', false))
  const xOut = x0 + (140.914411 + 91.9261562 + 3 * 1.00866491595) * pxPerU
  const xIn = x0 + (235.0439299 + 1.00866491595) * pxPerU
  p.push(m6Dline(xOut, 86, xOut, 128, m6Dpal.red, 2))
  p.push(m6Dline(xIn, 40, xIn, 128, m6Dpal.red, 2, '5 4'))
  p.push(m6Dtxt(xIn - 12, 146, 'Δm = 0.18603287 u', 12, m6Dpal.red, 'end', '700'))
  p.push(m6Darrow(430, 158, 430, 186, m6Dpal.orange, 2.4))
  p.push(m6Drect(120, 190, 620, 34, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 212, '0.18603287 × 931.49410242 MeV per u = 173.2927 MeV prompt', 12, m6Dpal.orange, 'middle', '700'))
  return m6Dsvg(860, 236, 'Solution ledger bars: the in bar 236.0525948 u against the out bar 235.8665619 u, the missing book 0.18603287 u, converting through 931.49410242 MeV per u into 173.2927 MeV', p)
}

/* solution figure 2 — the 1 gram energy ladder (L4) */
const m6DSolGram = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 26, 'ONE GRAM OF ²³⁵U, LADDERED', 12.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Drect(80, 44, 700, 34, m6Dpal.panel, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 66, '2.562123e21 fissions × 3.204353268 × 10⁻¹¹ J = 8.21066e10 J', 12, m6Dpal.orange, 'middle', '700'))
  p.push(m6Darrow(430, 82, 430, 106, m6Dpal.orange, 2.4))
  const chips: [string, string][] = [
    ['82.1 TJ per kg', 'the WNA register reads 82'],
    ['22807.4 kWh', 'years of household electricity'],
    ['2736.89 kg of coal', 'at 30 MJ per kg (2802.27 at 29.3)'],
  ]
  chips.forEach(([big, small], i) => {
    const x = 80 + i * 240
    p.push(m6Drect(x, 110, 220, 70, m6Dpal.paper, m6Dpal.grid, 1.4, 8))
    p.push(m6Dtxt(x + 110, 140, big, 12.5, m6Dpal.orange, 'middle', '700'))
    p.push(m6Dtxt(x + 110, 164, small, 11, m6Dpal.tealInk, 'middle'))
  })
  p.push(m6Dtxt(430, 214, 'one gram of metal quietly outburns a carload of coal', 11.5, m6Dpal.tealInk, 'middle'))
  return m6Dsvg(860, 230, 'Solution ladder for one gram of uranium 235: 2.562123e21 fissions times 3.204353268e-11 J gives 8.21066e10 J, read three ways as 82.1 TJ per kg, 22807.4 kWh, and 2736.89 kg of coal at 30 MJ per kg', p)
}

/* solution figure 3 — the wall against kT (L6) */
const m6DSolBarrier = (): string => {
  const p: string[] = []
  p.push(m6Dtxt(430, 26, 'THE WALL VERSUS THE JOGGLE, TO SCALE', 12.5, m6Dpal.tealInk, 'middle', '700'))
  p.push(m6Drect(120, 46, 560, 34, m6Dpal.red, m6Dpal.red, 1.6))
  p.push(m6Dtxt(400, 68, 'classical Coulomb barrier: 0.444126 MeV = 444.126 keV', 11.5, m6Dpal.white, 'middle', '700', false))
  p.push(m6Drect(120, 96, 1.8, 34, m6Dpal.amber, m6Dpal.amber, 1.2))
  p.push(m6Dline(121.8, 113, 180, 113, m6Dpal.amber, 1.4))
  p.push(m6Dtxt(186, 117, 'solar core kT: 1.35387 keV (the sliver is honest)', 11, m6Dpal.amber, 'start', '700'))
  p.push(m6Darrow(430, 140, 430, 164, m6Dpal.orange, 2.4))
  p.push(m6Drect(150, 168, 560, 34, m6Dpal.panel2, m6Dpal.sep, 1.6))
  p.push(m6Dtxt(430, 190, '1.35387 ÷ 444.126 = 0.003049 — tunneling carries the burn', 12, m6Dpal.orange, 'middle', '700'))
  return m6Dsvg(860, 214, 'Solution bars: the classical barrier of 444.126 keV against the solar core kT of 1.35387 keV, a ratio of 0.003049, so tunneling carries the burn', p)
}

const lessonMod6D: Lesson = {
  id: 'mod-fission-fusion-previewed',
  number: '6.4',
  title: 'Fission and Fusion Previewed',
  concepts: [
    'Fission: the heavy arm of the binding curve',
    'Fusion: the light arm of the curve',
    'The prompt ledger versus the 200 MeV total',
    'The chain reaction and delayed-neutron steering',
    'The p-p net reaction and the D-T shot',
    'The Coulomb barrier and tunneling',
  ],
  objectives: [
    'read the binding-energy curve as a slide and price both arms: 1.4261 MeV per nucleon up from helium, 0.93 down from uranium',
    'run the U-235 fission mass ledger and separate the prompt 173.2927 MeV from the ~200 MeV total available, without ever mixing them',
    'convert one gram of U-235 into joules, kilowatt-hours and kilograms of coal, and say why the gram beats the tonne',
    'run the p-p and D-T fusion ledgers and quote the 9.1016 per-nucleon honesty ratio over fission',
    'read the Sun lifetime ledger (10.309 Gyr) and the barrier honesty (kT is 0.003049 of the wall, so tunneling carries the burn)',
  ],
  prerequisites: ['mod-radioactivity-law', 'mod-mass-defect'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'wna-physics-of-nuclear-energy', 'neet-2026-syllabus'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* §1 the curve's two arms                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Curve You Already Own, Read as a Slide' },
    { kind: 'para', text: 'Picture a playground slide built like a wide hill, with its crest in the middle and low ends on both sides. Now picture a marble that can climb onto either end. Climb on at the light end and it rolls down toward the middle. Climb on at the heavy end and it also rolls down toward the middle. Nobody stands at the ends by choice — the middle is where the resting places are. Keep that hill in your head. This whole lesson is just that hill, told twice.' },
    { kind: 'para', text: 'Lesson 6.2 drew the real hill for you. It plotted binding energy per nucleon against mass number A, and the curve rose steeply, topped out near nickel, and fell away gently toward uranium. Lesson 6.2 also read the two gains in one breath each: a helium 4 nucleus sits at 7.0739 MeV per nucleon, so climbing to the terrace near 8.5 gains 8.5 − 7.0739 = 1.4261 MeV per nucleon; a uranium 238 nucleus sits at 7.5701, so climbing from the heavy side gains 8.5 − 7.5701 = 0.93. One climb is steep. One is gentle. Both are climbs.' },
    { kind: 'figure', caption: 'The binding curve drawn as the slide it is: ⁴He at 7.0739 and ²³⁸U at 7.5701 sit at the two low ends, ⁶²Ni at 8.7946 (with ⁵⁶Fe at 8.7904 just beneath) marks the true top, and the two arrows price the climbs — 1.4261 MeV per nucleon up from the light end, 0.93 up from the heavy end. Every arrow points toward the middle.', svg: m6DFigSlide() },
    { kind: 'para', text: 'Read the figure like a bus map. The light-end arrow is the fusion arm: small nuclei joining into bigger ones ride up the steep left slope. The heavy-end arrow is the fission arm: big nuclei splitting into mid-size pieces ride up the gentle right slope. Both arrows end at the same terrace near nickel, and that is the entire secret of this chapter. Energy is paid out whenever a nucleus moves UP the curve — and the curve has two ends, so there are two ways to climb.' },
    { kind: 'callout', tone: 'insight', title: 'Why both ends pay, in one sentence', text: 'A nucleus that climbs the binding-per-nucleon curve releases the difference as energy, and the curve is low at BOTH ends and high in the middle — so joining small nuclei pays, splitting big nuclei pays, and nothing about the two payouts needs two different explanations.' },

    /* -------------------------------------------------------------- */
    /* §2 the two names + history                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Names for One Slide' },
    { kind: 'para', text: 'Watch a water droplet before it splits. Shake the surface and it wobbles, stretches into a peanut shape, and then — if the wobble is big enough — pinches off into two smaller drops. Big nuclei do exactly this dance, because 6.5 will show they are droplets too: constant-density spheres that behave like liquid. Now imagine instead two tiny droplets drifting toward each other. If they touch, they can merge into one bigger drop. Splitting big and joining small: nature runs both movies, and we have a name for each.' },
    { kind: 'para', text: 'Both movies run for one deep reason, and it is worth saying before the names arrive. The nucleons inside any nucleus grip each other with the strong force, and how snugly they grip depends on the crowd size — too few and nobody has enough neighbours, too many and the grip is diluted across the crowd. That snugness per nucleon is exactly the curve 6.2 drew, and every nucleus quietly wants more of it. Splitting big and joining small are just the two ways to shop for snugness. The names arrive now — properly said first, then in five-year-old words.' },
    { kind: 'callout', tone: 'definition', title: 'Fission, said properly', text: 'A heavy nucleus is said to undergo fission if it splits into two or more mid-mass nuclei (plus a few neutrons), the pieces binding more tightly per nucleon than the parent, with the binding difference released as energy. In five-year-old words: a big water droplet wobbles, snaps into two smaller droplets, and the snap pays out energy because the two smaller ones hold their builders more snugly.' },
    { kind: 'callout', tone: 'definition', title: 'Fusion, said properly', text: 'Two light nuclei are said to undergo fusion if they merge into a heavier nucleus (positrons and neutrinos riding along when charge books must balance), the product binding more tightly per nucleon than either parent, with the binding difference released as energy. In five-year-old words: two tiny droplets touch, merge into one, and the merger pays out energy because the joined droplet holds its builders more snugly than the two lonely ones did.' },
    { kind: 'para', text: 'The words themselves carry history. In December 1938 the chemists Otto Hahn and Fritz Strassmann, boiling their irradiated uranium in a Berlin laboratory, kept finding barium — an element half the size of uranium, absurdly out of place. Lise Meitner, in exile, and her nephew Otto Frisch worked out over a Christmas walk that the uranium nucleus had split like a droplet, and in 1939 Frisch borrowed the word fission straight from biology, where it means a cell dividing in two. Frisch also did the first energy sums on that walk, on scraps of paper. The droplet picture was not decoration; it was the calculation.' },
    { kind: 'para', text: 'The rest of the timeline moves fast and then slow. In 1942 Enrico Fermi CP-1 pile under a Chicago stadium held the first self-sustaining chain — fission steered by hand, k pinned at 1. The fusion side had to wait for theory: Hans Bethe read the Sun in 1938, in his famous paper, as four hydrogens quietly cooking into one helium. And only in December 2022 did the National Ignition Facility finally push fusion past its own starting line in a lab, with more energy out of the fuel than laser energy in. Ninety-one years separate Chadwick\'s neutron from ignition — hold that patience in mind.' },
    { kind: 'callout', tone: 'historical', title: 'A name borrowed from biology', text: 'Frisch did not invent a physics word in 1939; he borrowed one. Fission already meant the clean division of one cell into two, so the borrowing said something sharp: the nucleus behaves like a living droplet, not like a shattered crystal. That borrowed word — and Meitner\'s droplet arithmetic from the same Christmas walk — is why every textbook since draws the heavy nucleus as a wobbling drop before it splits.' },

    /* -------------------------------------------------------------- */
    /* §3 the fission channel, weighed                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fission Channel, Weighed' },
    { kind: 'para', text: 'Time to weigh one real split. A neutron drifts into a uranium 235 nucleus, the compound wobbles like the droplet, and it snaps into barium 141, krypton 92, and three fresh neutrons. Write the channel in one line and read it the way 6.1 taught you to count: n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n. Check the arithmetic of the pieces: 1 + 235 nucleons in, 141 + 92 + 3 = 236 nucleons out; 92 protons in, 56 + 36 = 92 protons out. Nothing is lost — except, as you will now see, a whisper of mass.' },
    { kind: 'para', text: 'One bookkeeping note before the weighing, because exams love this note. We use ATOMIC masses all the way — the masses of the neutral atoms, electrons included. Is that honest? Yes, and here is the whole trick: the uranium atom carries 92 electrons, and the two fragments carry 56 + 36 = 92 electrons between them. The electron books balance exactly, so every electron cancels and no correction is ever needed. 6.2 ran the same trick; here it runs again, cleaner still.' },
    { kind: 'derivation', title: 'The fission channel: from masses to Q', statement: 'Take the channel n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n, weigh what goes in and what comes out with AME2020 atomic masses, and convert the missing book into mega-electron-volts.', steps: [
      { label: 'Write the ledger with atomic masses', formula: 'Q/c^2 = m(^{235}\\text{U}) + m_n - m(^{141}\\text{Ba}) - m(^{92}\\text{Kr}) - 3\\,m_n', explanation: 'The Q value is the mass that vanishes, times c squared. Atomic masses are honest here because the 92 electron books balance 56 + 36 — the electrons cancel in pairs and leave the ledger untouched.' },
      { label: 'Subtract the ledger', formula: '235.0439299 + 1.00866491595 - 140.914411 - 91.9261562 - 3 \\times 1.00866491595 = 0.18603287\\ \\text{u}', explanation: 'The out-basket is lighter than the in-basket by 0.18603287 u. That is the missing book — a whisper of mass, about 3.089 × 10⁻²⁸ kg per fission, that did not survive the split.' },
      { label: 'Convert with the u-to-MeV exchange rate', formula: '\\Delta m \\times 931.49410242 = 173.2927\\ \\text{MeV}', explanation: 'One unified mass unit is worth 931.49410242 MeV of energy (6.1 pinned that rate). So the channel pays 173.2927 MeV the instant the nucleus snaps — the PROMPT release. The working nuclear-energy register for this channel rounds the story to ~170 MeV.' },
    ], result: 'Δm = 0.18603287 u → the PROMPT release 173.2927 MeV. The fragments then carry ≈ 26.7 MeV more (β-cascades, gammas, delayed neutrons), so the channel\'s TOTAL available register is the canonical ~200 MeV. Quote both numbers; never conflate them.' },
    { kind: 'figure', caption: 'The fission ledger as two bars on one scale: the in-bar (²³⁵U 235.0439299 u plus one neutron 1.00866491595 u) sits a whisker above the out-bar (¹⁴¹Ba 140.914411 u, ⁹²Kr 91.9261562 u, three neutrons). The red gap is the missing book, 0.18603287 u, which the exchange rate 931.49410242 MeV per u converts into the prompt 173.2927 MeV — and the fragments carry ≈ 26.7 MeV more toward the ~200 MeV total.', svg: m6DFigLedger() },
    { kind: 'para', text: 'Now the honesty that exams quietly test. The 173.2927 MeV is the PROMPT ledger — the energy paid the instant of the split, from that channel\'s mass books alone. It is not the whole story. The barium and krypton fragments are born radioactive (6.3 taught you their law), and as they β-decay down their cascades, they keep paying: beta electrons, gamma photons, and the few delayed neutrons of the next section together carry ≈ 26.7 MeV more. Add the carry to the prompt and you reach the canonical register the whole nuclear world quotes: about 200 MeV of total available energy per fission.' },
    { kind: 'para', text: 'Put that 200 MeV in perspective nucleon by nucleon. The fissioning system holds 235 + 1 = 236 nucleons, and the prompt ledger alone pays 173.2927 ÷ 236 = 0.734293 MeV per nucleon. Compare 6.2\'s curve reads: helium 4 binds at 7.0739 per nucleon, uranium 238 at 7.5701. The fission payout looks tiny against those — but hold the two numbers side by side for the right reason. The curve\'s 0.93 climb prices what a MOVE toward the middle can pay in principle; the 0.734293 register prices what one real channel actually pays per nucleon, once, in cash. Both are honest; they answer different questions.' },
    { kind: 'callout', tone: 'warn', title: 'The conflation trap: 173.2927 is not 200', text: 'Two numbers live on this street and exams set traps between them. The channel\'s mass ledger pays 173.2927 MeV prompt (~170 in the working register); the TOTAL available — prompt plus the fragments\' β-cascade, gamma and delayed-neutron carry of ≈ 26.7 MeV — is the canonical ~200 MeV. If a question asks what one fission releases in total, answer with the 200 MeV register. If it asks what the mass difference of THIS channel pays, answer 173.2927. Never write "the mass ledger gives 200" — the ledger gives 173.2927, and the fragments carry the rest.' },

    /* -------------------------------------------------------------- */
    /* §4 the gram register                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One Gram of Uranium, Priced' },
    { kind: 'para', text: 'The per-fission story is done; now do what an engineer or an exam does — scale it to a gram. First ask how many nuclei live in one gram of uranium 235. 6.1 pinned that census for you: divide Avogadro by the molar mass, 6.02214076e23 ÷ 235.0439299, and you get 2.562123e21 nuclei. Each one is a loaded spring worth the 200 MeV register of total available energy. The whole pricing problem is now one multiplication.' },
    { kind: 'para', text: 'Two numbers run that multiplication, and both are already pinned. The census: 6.02214076e23 nuclei per mole, shared out across 235.0439299 grams — that division hands you the nuclei in any gram you like. The cash: the 200 MeV total register, converted once and for all into 3.204353268e-11 J per fission. Everything else in this section is multiplication done slowly and honestly, with the re-reads an engineer and an exam both want — joules for the physics, kilowatt-hours for the household, kilograms of coal for the gut feeling.' },
    { kind: 'example', title: 'The 1-gram ledger, worked end to end', steps: [
      'Sol. Split the census from the cash.',
      'Take the census: one gram of ²³⁵U holds 6.02214076e23 ÷ 235.0439299 = 2.562123e21 nuclei — the same count 6.1 pinned as atoms per gram.',
      'Now, the cash per split: the total-available register is 200 MeV, and 200 × 1e6 × 1.602176634e-19 = 3.204353268e-11 J per fission.',
      'Now, the product: 2.562123e21 × 3.204353268e-11 = 8.21066e10 J from one gram — which is 8.21066e13 J per kilogram, or 82.1 TJ/kg (the WNA register prints 82).',
      'Now, the household re-reads: 8.21066e10 ÷ 3.6e6 = 22807.4 kWh per gram, and against coal at 30 MJ/kg the same gram equals 8.21066e10 ÷ 3.0e7 = 2736.89 kg of coal (2802.27 kg at the 29.3 MJ/kg plant register).',
      'Check the scale: the uranium is a paperclip-sized sliver of metal; the coal is a pickup truck load of it. A factor of millions separates the two fuels, and the factor came from one division and one multiplication.',
      'Hence one gram of U-235, fully fissioned, pays 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh — the work of about 2.74 tonnes of coal.',
    ], answer: '2.562123e21 fissions × 3.204353268e-11 J = 8.21066e10 J per gram = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg of coal at 30 MJ/kg' },
    { kind: 'para', text: 'Sit with that number before moving on. Burning coal liberates chemical binding energy — the energy of electrons shuffling between atoms — and that ledger pays in electron-volts per reaction. Fission pays in hundreds of millions of electron-volts per event, because it is the NUCLEUS that rearranges, and 6.2 showed nuclear books run a million times deeper than chemical ones. The 2736.89 kg of coal against one gram of metal is not hype; it is the binding-energy curve of 6.2 wearing work clothes.' },
    { kind: 'table', caption: 'The gram register: every row from the two pinned inputs (2.562123e21 fissions per gram, 3.204353268e-11 J per fission) — the same six numbers an exam will ask you to rebuild', head: ['read', 'value', 'built from'], rows: [
      ['fissions per gram', '2.562123e21', '6.02214076e23 ÷ 235.0439299'],
      ['energy per gram', '8.21066e10 J', 'fissions × 3.204353268e-11 J (the 200 MeV total)'],
      ['energy per kilogram', '82.1 TJ/kg', 'the WNA register prints 82 TJ/kg'],
      ['household read', '22807.4 kWh', '8.21066e10 ÷ 3.6e6'],
      ['coal at 30 MJ/kg', '2736.89 kg', '8.21066e10 ÷ 3.0e7'],
      ['coal at 29.3 MJ/kg', '2802.27 kg', '8.21066e10 ÷ 2.93e7'],
    ] },

    /* -------------------------------------------------------------- */
    /* §5 the chain + the steering wheel                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chain and Its Steering Wheel' },
    { kind: 'para', text: 'Look again at the channel: three neutrons leave every split. Those neutrons are not exhaust; they are matches. Each one can drift into a neighbouring ²³⁵U nucleus and strike another split, which throws more neutrons, which strike more nuclei. A population of neutrons can grow, hold steady, or fade to nothing — and which of the three happens depends on one number, the multiplication factor k: the count of neutrons in one generation divided by the count in the generation before.' },
    { kind: 'para', text: 'Watch the geometry of one split with the matches picture. One neutron enters the uranium droplet, the droplet bursts, and the burst throws two fragments plus fresh neutrons — about 2.43 of them per split on the ²³⁵U register. Those newborn neutrons race away fast and loose. If the metal around them is thick enough, one of them finds a second droplet and strikes it; the population neither grows nor shrinks, and the fire holds. The figure below draws that one-generation story, then adds the quiet hero that makes the whole thing drivable.' },
    { kind: 'figure', caption: 'The chain scene: one neutron enters ²³⁵U, the droplet bursts into ¹⁴¹Ba + ⁹²Kr + 2.43 prompt neutrons, and one of those re-strikes a second ²³⁵U — that is k = 1, the fire holding steady. The bottom chip is the quiet hero: 0.66 percent of the neutrons arrive late (0.016038 per fission), and those delayed few are the steering wheel that lets control rods act in human seconds.', svg: m6DFigChain() },
    { kind: 'para', text: 'The average split of ²³⁵U throws about 2.43 prompt neutrons — born that instant, fast, plentiful. But not every neutron is prompt. A small fraction of the population arrives LATE, seconds after the split, riding out of the fragments\' β-decay cascades: the delayed-neutron fraction, 0.66 percent for ²³⁵U. In counts, 0.0066 × 2.43 = 0.016038 neutrons per fission arrive late. That is a tiny number doing an enormous job.' },
    { kind: 'para', text: 'Here is why the tiny number is the steering wheel. The prompt neutrons act in milliseconds — far too fast for any human or machine to steer a reactor through. But the delayed 0.016038 per fission act over seconds, and reactor control happens on exactly that timescale: rods slide, pumps adjust, and k is nudged back to 1 while the latecomers hold the fire steady. With k = 1 the chain is critical — self-sustaining, neither growing nor dying. Push k above 1 and the population grows without limit; drop it below 1 and the fire fades. The delayed few turn an explosion into a machine you can drive.' },
    { kind: 'callout', tone: 'insight', title: '0.66 percent is the whole reactor', text: 'Everything practical about nuclear power leans on that 0.66 percent. Prompt neutrons alone would leave the chain on a hair trigger, doubling in milliseconds — unsteerable. The delayed riders slow the effective response to seconds, exactly the pace of sliding control rods. When an exam asks why reactors are controllable at all, the answer is one number: 0.016038 delayed neutrons per fission, 0.66 percent of 2.43.' },

    /* -------------------------------------------------------------- */
    /* §6 the fusion ledger                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fusion Ledger' },
    { kind: 'para', text: 'Now cross to the light end of the slide. The Sun runs the proton-proton chain, and its NET reaction — after all the intermediates cancel — is beautifully short: 4 ¹H → ⁴He + 2e⁺ + 2ν. Four hydrogen nuclei merge into one helium, two positrons carry away the charge book (four protons in, two protons left — two charges must vanish), and two neutrinos carry away the lepton book. Weigh that net reaction in ATOMIC masses and the electron books cancel in the most elegant way: four hydrogen atoms carry four electrons, and the helium atom carries two — the two missing electrons are exactly the two positrons\' worth of charge being expelled.' },
    { kind: 'para', text: 'The ledger habit from 6.2 runs unchanged here: weigh the atoms that go in, weigh the atom that comes out, and multiply the missing book by the exchange rate. Only the books differ. Fusion must balance electric charge as it merges, so the net reaction carries positrons — the antimatter twins of electrons — and neutrinos ride along to balance the lepton count. Once the bookkeeping is named, the arithmetic is the same subtraction you have already run twice in this lesson.' },
    { kind: 'equation', latex: '4\\,{}^{1}\\text{H} \\rightarrow {}^{4}\\text{He} + 2\\,e^{+} + 2\\,\\nu + 26.7309\\ \\text{MeV}', note: 'the Sun\'s net register: the atomic ledger 4 × 1.007825031898 − 4.00260325413 = 0.0286968735 u converts at 931.49410242 MeV per u into 26.7309 MeV — 6.6827 MeV per nucleon, with the positron rest-mass book 2 × 0.511 = 1.022 MeV already paid inside the ledger.' },
    { kind: 'para', text: 'Run the numbers slowly, because every one is exam gold. The atomic ledger: 4 × 1.007825031898 = 4.031300127592 u in; 4.00260325413 u out; the missing book is 0.0286968735 u. Multiply by the exchange rate: 26.7309 MeV. Divide by four nucleons: 6.6827 MeV per nucleon. And one honesty note: of the energy, 2 × 0.511 = 1.022 MeV is spent manufacturing the two positrons\' rest mass — the ledger already accounts for it, but an exam may ask you to name the book.' },
    { kind: 'para', text: 'The Sun\'s channel is elegant, but labs prime the pump. The D-T shot fuses deuterium (²H) with tritium (³H): ²H + ³H → ⁴He + n. The ledger: 2.01410177812 + 3.01604928199 − 4.00260325413 − 1.00866491595 = 0.01888289 u, which converts to 17.5886 MeV — 3.5177 MeV per nucleon across the five nucleons. That is 0.52644 of the p-p per-nucleon payout — priming costs you — but D-T ignites at temperatures a laboratory can reach, which is why NIF chose it. Per nucleon, EVERY fusion register beats fission: 6.6827 ÷ 0.734293 = 9.1016 times the fission prompt payout. Read that ratio again. Nine times the cash, per nucleon, from the same curve.' },
    { kind: 'example', title: 'The D-T ledger, worked end to end', steps: [
      'Sol. Split the ledger from the payout.',
      'Take the ledger in atomic masses: 2.01410177812 (²H) + 3.01604928199 (³H) − 4.00260325413 (⁴He) − 1.00866491595 (n) = 0.01888289 u.',
      'Now, the bookkeeping check: two electrons ride in on the deuterium and tritium atoms, and the helium atom carries two — the books cancel with no correction.',
      'Now, the exchange: 0.01888289 × 931.49410242 = 17.5886 MeV for the shot.',
      'Now, the per-nucleon read: 17.5886 ÷ 5 = 3.5177 MeV per nucleon — about 4.79 times the fission prompt register of 0.734293.',
      'Check the honesty ratio: the p-p net reaction pays 6.6827 per nucleon, so fusion\'s best register beats fission by 9.1016× per nucleon, while the primed D-T shot pays 0.52644 of the p-p read.',
      'Hence the D-T shot pays 17.5886 MeV total — 3.5177 per nucleon — and every fusion register out-pays fission per nucleon.',
    ], answer: 'Δm = 0.01888289 u → 17.5886 MeV total, 3.5177 MeV per nucleon — fusion out-pays fission per nucleon by 9.1016× at the p-p register' },

    /* -------------------------------------------------------------- */
    /* §7 the Sun, the wall, the ignition register                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Sun, the Wall, and the Honest Payoff' },
    { kind: 'para', text: 'Aim the fusion ledger at the sky. The Sun radiates L = 3.846e26 watts — and by E = mc² that outgoing light CARRIES mass away. Divide the luminosity by c²: 3.846e26 ÷ (2.99792458e8)² = 4.27925e9 kg of mass converted to energy every second. Nearly four million tonnes per second, gone into light. Your first instinct says the Sun should vanish in a blink, and your instinct is wrong for two lovely reasons.' },
    { kind: 'para', text: 'The two reasons are fractions, and each one buys time. First, only the core burns — call it 10 percent of the Sun\'s mass. Second, the fusion ledger converts only 0.7 percent of that burning mass to energy (26.7309 MeV is a whisper next to the rest mass of four hydrogens). Multiply the two fractions into the lifetime ledger: 0.007 × 0.1 × 1.989e30 × c² ÷ 3.846e26 = 3.25347e17 s. Divide by the Julian year 3.15576e7 s and by a billion: 10.309 Gyr. Two small fractions — 10 percent and 0.7 percent — are why you have a warm morning tomorrow and ten billion mornings after.' },
    { kind: 'figure', caption: 'The Sun ledger in three panels: the net reaction 4 ¹H → ⁴He + 2e⁺ + 2ν paying 26.7309 MeV (positron book 2 × 0.511 = 1.022 MeV named); the mass rate 4.27925e9 kg per second with the lifetime ledger 3.25347e17 s = 10.309 Gyr; and the wall honestly drawn — the 0.444126 MeV Coulomb barrier against the core\'s kT of 1.35387 keV, a ratio of 0.003049, with the NIF 2022 register 2.05 MJ in → 3.15 MJ out (gain 1.5366) at the bottom.', svg: m6DFigSun() },
    { kind: 'para', text: 'But wait — how does fusion happen AT ALL in the Sun? Fusion needs two nuclei to touch, and touching means climbing the Coulomb wall: the electric repulsion of the two positive charges. Take the D-T pair as the measure. They touch when their centres stand 1.2 × (∛2 + ∛3) = 3.24258 fm apart (the touching distance from the radii of the two nuclei). The classical barrier is then e²/4πε₀ ÷ r — the register quotes 0.444126 MeV. Now price the Sun\'s core: at 1.57e7 K the thermal joggle is kT = 1.35387 keV. Compare wall to joggle: 1.35387 keV is 0.003049 of the barrier — three parts in a thousand.' },
    { kind: 'para', text: 'Three parts in a thousand should mean no fusion, ever — except chapter 5 already taught you the loophole. A particle with too little energy can TUNNEL through a wall it cannot climb; that is what quantum waves do. Every hydrogen joggle in the Sun has a small but real chance to tunnel the wall, and the Sun has 4.27925e9 kg of joggling hydrogens per second of chances. The few that tunnel keep the star lit. Classical physics says the sky should be dark; quantum tunneling says otherwise — and the sky is your witness.' },
    { kind: 'para', text: 'One last register, from December 2022. The National Ignition Facility fired 2.05 MJ of laser energy into a D-T capsule and got 3.15 MJ of fusion energy out — a gain of 3.15 ÷ 2.05 = 1.5366. For the first time in the lab, the fusion fire paid more than the ignition spark. The lesson of this section is the same in stars and in labs: the curve\'s light arm pays nine times per nucleon what the heavy arm pays — the wall is the only toll, and chapter 5\'s tunneling is the pass key.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: 'NEET and JEE Main mine the Nuclei chapter here harder than anywhere else: the Q value from a mass ledger (weigh in, weigh out, multiply by 931.49410242 MeV per u — fission 0.18603287 u → 173.2927 MeV, D-T 0.01888289 u → 17.5886 MeV, p-p 0.0286968735 u → 26.7309 MeV); the 200 MeV total register and the 2.562123e21 fissions per gram that turns it into 8.21066e10 J; the delayed-neutron story of 0.66 percent; and the per-nucleon ladder (0.734293, 3.5177, 6.6827) with the 9.1016 honesty ratio. One discipline marks the topper: quote the PROMPT ledger and the TOTAL register separately, never blended. Every numerical below is exam-style in spirit; none is from an official paper.' },

    /* -------------------------------------------------------------- */
    /* §8 the register, recapped                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Register, Recapped' },
    { kind: 'para', text: 'One slide, two arms, and every number a ledger read. You can now climb onto either end of the binding curve and price the ride: the heavy arm pays 0.93 MeV per nucleon of curve-climb and delivers ~200 MeV per event; the light arm pays 1.4261 of climb and delivers 26.7309 MeV per helium built — nine times the per-nucleon cash. The recap cards below are the formulas an exam expects you to run cold, and the register list is the whole lesson in eight lines.' },
    { kind: 'para', text: 'Study the pattern in the cards rather than the cards alone. Every energy in this lesson is born the same way: weigh the ledger, find the missing book, multiply by 931.49410242. Whether the channel is uranium splitting or hydrogens joining, the machinery is one subtraction and one exchange rate. That is the quiet gift of 6.2\'s mass defect — it turned every nuclear question into bookkeeping you already know how to run.' },
    { kind: 'formula', name: 'The Q value from the mass ledger', latex: 'Q = \\Delta m\\, c^2 = \\Delta m \\times 931.49410242\\ \\text{MeV per u}', note: 'any channel, fission or fusion: weigh in, weigh out, convert. Fission channel 0.18603287 u → 173.2927 MeV prompt; D-T 0.01888289 u → 17.5886 MeV; p-p net 0.0286968735 u → 26.7309 MeV.' },
    { kind: 'formula', name: 'The gram register', latex: 'E_{\\text{gram}} = \\frac{N_A}{M}\\times 3.204353268 \\times 10^{-11}\\ \\text{J}', note: 'one gram of ²³⁵U: 2.562123e21 fissions → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg of coal at 30 MJ/kg (2802.27 kg at 29.3).' },
    { kind: 'formula', name: 'The Sun mass rate and lifetime', latex: '\\dot{m} = \\frac{L}{c^2} = 4.27925 \\times 10^{9}\\ \\text{kg/s}, \\qquad t = \\frac{0.007 \\times 0.1\\, M c^2}{L} = 3.25347 \\times 10^{17}\\ \\text{s}', note: 'L = 3.846e26 W; M = 1.989e30 kg; the two fractions (10 percent core, 0.7 percent to energy) stretch the burn to 3.25347e17 s = 10.309 Gyr.' },
    { kind: 'formula', name: 'The classical Coulomb wall', latex: 'V = \\frac{1.439964\\ \\text{MeV·fm}}{r(\\text{fm})}', note: 'D-T touching distance 1.2 × (∛2 + ∛3) = 3.24258 fm → V = 0.444126 MeV; solar-core kT at 1.57e7 K is 1.35387 keV — 0.003049 of the wall, so tunneling carries the burn.' },
    { kind: 'list', marker: 'roman', items: [
      'the arms: ⁴He 7.0739 → fusion climb 1.4261; ²³⁸U 7.5701 → fission climb 0.93; the top is ⁶²Ni 8.7946 (⁵⁶Fe 8.7904, a 0.0042 gap)',
      'the fission channel: Δm 0.18603287 u → PROMPT 173.2927 MeV; fragments carry ≈ 26.7 → ~200 MeV total; 0.734293 per nucleon of the 236',
      'the gram: 2.562123e21 fissions → 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh = 2736.89 kg of coal at 30 MJ/kg',
      'the chain: 2.43 prompt neutrons per fission; 0.66 percent delayed = 0.016038; k = 1 is critical',
      'the Sun net shot: 0.0286968735 u → 26.7309 MeV (6.6827 per nucleon); the positron book 2 × 0.511 = 1.022 MeV named',
      'the primed shot: D-T Δm 0.01888289 u → 17.5886 MeV (3.5177 per nucleon; 0.52644 of the p-p read)',
      'the honesty ratio: fusion pays 9.1016× fission per nucleon',
      'the sky: ṁ = 4.27925e9 kg/s; lifetime 3.25347e17 s = 10.309 Gyr; kT is 0.003049 of the wall; NIF gain 1.5366',
    ] },
    { kind: 'terms', items: [
      { term: 'Fission', def: 'The split of a heavy nucleus into mid-mass fragments plus neutrons, paying energy because the fragments bind more tightly per nucleon. Register: the ²³⁵U channel\'s ledger pays 173.2927 MeV prompt toward the ~200 MeV total.' },
      { term: 'Fusion', def: 'The merger of light nuclei into a heavier one (positrons and neutrinos balancing the books), paying energy because the product binds more tightly per nucleon. Register: the p-p net reaction pays 26.7309 MeV for 4 ¹H.' },
      { term: 'Prompt energy', def: 'The energy paid the instant of the split, from the channel\'s own mass ledger — 173.2927 MeV for the ¹⁴¹Ba/⁹²Kr channel (the working register rounds it to ~170).' },
      { term: 'Total available energy', def: 'Prompt plus the fragments\' carry (β-cascades, gammas, delayed neutrons ≈ 26.7 MeV): the canonical ~200 MeV register per fission — the number the gram register is built on.' },
      { term: 'Multiplication factor k', def: 'Neutrons in one generation divided by neutrons in the previous one. k = 1 is critical — the fire holds; above 1 it grows, below 1 it dies.' },
      { term: 'Delayed-neutron fraction', def: 'The 0.66 percent of fission neutrons that arrive seconds late from fragment decay — 0.016038 neutrons per fission on the 2.43 register. Tiny, but it is the steering wheel that makes reactors controllable.' },
      { term: 'Coulomb barrier', def: 'The electric wall two positive nuclei must climb to touch. D-T: 0.444126 MeV at the touching distance 3.24258 fm — while the Sun\'s core joggles at only 0.003049 of that, so tunneling carries the burn.' },
    ] },
    { kind: 'para', text: 'The slide has been climbed from both ends and every toll has been priced: 173.2927 prompt against ~200 total on the heavy arm, 26.7309 against a 0.444126 MeV wall on the light one. What remains is to drill the two moves every exam will ask — rebuild a Q value from a mass ledger, and scale one fission up to a gram — before 6.5 measures the droplet itself. Work the exercises with the ledger in your hand, and the register above within arm\'s reach.' },

    /* -------------------------------------------------------------- */
    /* quiz (pinned key [3,2,1,4,1]) — LAST content block before       */
    /* exercises                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'quiz', title: 'Self-check — the two arms, priced', items: [
      {
        q: 'The binding-energy curve sits low at BOTH ends and high in the middle. What follows for nuclear energy?',
        options: [
          'only fusion can release energy — fission merely stores it',
          'only fission can release energy — the light end is already settled',
          'neither releases energy — the curve is a catalogue, not a slope',
          'BOTH release energy — every move toward the ⁶²Ni top is a climb the ledger pays (1.4261 from ⁴He, 0.93 from ²³⁸U)',
          'the ends pay only when nuclei move AWAY from the middle',
        ],
        answer: 3,
        explain: 'Energy is paid when a nucleus climbs the binding-per-nucleon curve, and the curve climbs toward the middle from BOTH ends: 8.5 − 7.0739 = 1.4261 MeV per nucleon up the light arm, 8.5 − 7.5701 = 0.93 up the heavy arm. Option 0 and option 1 each amputate one arm; option 2 denies the slope the whole chapter reads; option 4 gets the direction backwards — moves AWAY from the middle cost energy, which is exactly why heavy nuclei do not split themselves for free.',
      },
      {
        q: 'The ¹⁴¹Ba/⁹²Kr channel pays 173.2927 MeV prompt. Why does the nuclear world quote about 200 MeV of TOTAL available per fission?',
        options: [
          'the 200 register quietly counts two fissions happening at once',
          'the incoming neutron arrives carrying the extra 26.7 MeV',
          'the radioactive fragments keep paying — β-cascades, gammas and delayed neutrons carry about 26.7 MeV more',
          'the 200 register is just the prompt energy rewritten in different units',
          'the extra energy is refunded by the electron books cancelling',
        ],
        answer: 2,
        explain: 'The split is not the end of the payment. The fragments are born radioactive, and as they β-decay down their cascades they emit betas, gammas and the delayed neutrons — together about 26.7 MeV — so 173.2927 + 26.7 ≈ 200. Option 0 invents a second fission; option 1 misprices a nearly massless neutron; option 3 conflates two honest registers that differ by 26.7 MeV; option 4 spends the electron bookkeeping, which cancels exactly and pays nothing.',
      },
      {
        q: 'A reactor holds k = 1, and prompt neutrons act in milliseconds. What makes the chain steerable at all?',
        options: [
          'the control rods physically move faster than prompt neutrons',
          '0.66 percent of the 2.43 neutrons arrive late — 0.016038 per fission — and those seconds-long riders give the rods their window',
          'k = 1 means no new neutrons appear, so there is nothing to steer',
          'the fragments swallow every prompt neutron before it can act',
          'the delayed fraction is actually 66 percent, a comfortable majority',
        ],
        answer: 1,
        explain: 'The steering wheel is the delayed-neutron fraction: 0.0066 × 2.43 = 0.016038 neutrons per fission arrive seconds after the split, and reactor control lives exactly on that human timescale. Option 0 is physically hopeless against milliseconds; option 2 misreads criticality — k = 1 means the population HOLDS, not that it vanishes; option 3 invents a swallow; option 4 inflates 0.66 percent sixty-fold. No delayed riders, no drivable fire.',
      },
      {
        q: 'Per nucleon, how does fusion pay compared with fission?',
        options: [
          'they pay the same per nucleon — only the per-event totals differ',
          'fission pays more per nucleon — 0.734293 beats everything on the curve',
          'fusion pays more, but only about twice over',
          'per-nucleon comparisons are meaningless — only totals are honest',
          'fusion pays 9.1016 times more per nucleon — 6.6827 against the fission prompt 0.734293',
        ],
        answer: 4,
        explain: 'The honesty ratio divides the per-nucleon payouts: the Sun net reaction pays 26.7309 ÷ 4 = 6.6827 MeV per nucleon, the fission prompt register pays 173.2927 ÷ 236 = 0.734293, and 6.6827 ÷ 0.734293 = 9.1016. Option 0 ignores that the two arms sit at different heights; option 1 crowns the smaller number; option 2 lowballs the ratio by more than four times; option 3 surrenders the comparison exams ask for. Even the primed D-T shot pays 3.5177 per nucleon, about 4.79 times fission.',
      },
      {
        q: 'The solar core joggles at kT = 1.35387 keV while the D-T Coulomb barrier stands at 0.444126 MeV. Why does the Sun shine anyway?',
        options: [
          'the core is actually hotter than the barrier — the quoted numbers are wrong',
          'the joggle is only 0.003049 of the wall, but quantum tunneling walks the few through — chapter 5 pays off',
          'the Coulomb wall does not apply to hydrogen — only to heavy nuclei',
          'the Sun fuses by splitting helium first, which climbs no wall',
          'gravity fuses the nuclei directly, so no electric wall is ever climbed',
        ],
        answer: 1,
        explain: 'The numbers are honest: 1.35387 ÷ 444.126 = 0.003049, three parts in a thousand — classically hopeless, quantumly fine. Tunneling gives each joggling proton a small chance to cross the wall without climbing it, and the Sun spends 4.27925e9 kg per second of chances. Option 0 calls the wall a mismeasurement; option 2 exempts hydrogen from physics it invented; option 3 invents a helium-first detour; option 4 forgets that gravity squeezes but the electric wall still stands at touching distance.',
      },
    ] },

    /* -------------------------------------------------------------- */
    /* exercises (15: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2) — LAST       */
    /* -------------------------------------------------------------- */
    { kind: 'exercises', title: 'Exercises — pricing both arms', sets: [
      { level: 'L1', questions: [
        {
          q: 'Explain in plain words why BOTH arms of the binding-energy curve release energy, and attach the two curve-climb numbers to your answer.',
          solution: [
            'Sol. Split the claim into the two arms.',
            'Take the curve: binding energy per nucleon sits low at ⁴He (7.0739) and at ²³⁸U (7.5701), and tops at ⁶²Ni (8.7946) — the slide has two ends and one middle.',
            'Now, the rule: any nucleus that climbs the curve pays out the climb, because the product binds its nucleons more snugly than the parents did.',
            'Now, the light arm: joining small nuclei gains 8.5 − 7.0739 = 1.4261 MeV per nucleon — that is fusion.',
            'Now, the heavy arm: splitting big nuclei gains 8.5 − 7.5701 = 0.93 MeV per nucleon — that is fission.',
            'Check the symmetry: one curve, two ends, so two paying directions — no separate explanation is needed for either arm.',
            'Hence both arms pay because both ends sit low on the same curve: fusion climbs 1.4261 per nucleon, fission climbs 0.93.',
          ],
          answer: 'both arms pay because both ends of the curve sit low: fusion gains 1.4261 MeV per nucleon from ⁴He, fission gains 0.93 from ²³⁸U, both climbing toward ⁶²Ni 8.7946',
        },
        {
          q: 'State what the PROMPT energy of a fission channel means, and why the nuclear world still quotes about 200 MeV of total available. Quote both registers for the ¹⁴¹Ba/⁹²Kr channel.',
          solution: [
            'Sol. Split the instant of the split from the afterglow.',
            'Take the prompt ledger: it is the energy paid from the channel\'s own mass books the instant the nucleus snaps — for n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n the ledger gives 0.18603287 u × 931.49410242 = 173.2927 MeV.',
            'Now, the afterglow: the fragments are born radioactive (6.3\'s law runs them), and their β-cascades, gammas and delayed neutrons carry about 26.7 MeV more over the following seconds.',
            'Now, the total register: 173.2927 + 26.7 ≈ 200 MeV of total available energy per fission — the canonical number the gram register is built on.',
            'Check the discipline: the prompt ledger is the channel\'s cash; the 200 register is prompt plus carry. They answer different questions and must never be blended.',
            'Hence prompt = 173.2927 MeV from the mass ledger; total available ≈ 200 MeV once the fragments have paid their 26.7.',
          ],
          answer: 'prompt = 173.2927 MeV (the channel\'s mass ledger, ~170 in the working register); total available ≈ 200 MeV after the fragments carry ≈ 26.7 more',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Run the atomic-mass ledger of n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n and find the mass difference the channel banks.',
          solution: [
            'Sol. Split the in-basket from the out-basket.',
            'Take the atomic masses (AME2020): ²³⁵U 235.0439299 u, the neutron 1.00866491595 u, ¹⁴¹Ba 140.914411 u, ⁹²Kr 91.9261562 u.',
            'Now, the in-basket: 235.0439299 + 1.00866491595 = 236.0525948 u.',
            'Now, the out-basket: 140.914411 + 91.9261562 + 3 × 1.00866491595 = 235.8665619 u.',
            'Now, the subtraction: 236.0525948 − 235.8665619 = 0.18603287 u of missing book.',
            'Check the books: 92 electrons ride in on the uranium atom and 56 + 36 = 92 ride out on the fragments, so the atomic masses need no electron correction.',
            'Hence the channel banks Δm = 0.18603287 u — the whisper of mass that leaves as the prompt 173.2927 MeV.',
          ],
          answer: 'Δm = 236.0525948 − 235.8665619 = 0.18603287 u',
          figures: [{ svg: m6DSolLedger(), caption: 'The channel ledger as two bars: 236.0525948 u in against 235.8665619 u out, the 0.18603287 u gap converting through 931.49410242 MeV per u into the prompt 173.2927 MeV.' }],
        },
        {
          q: 'exam-style (JEE Main register): Compute the Q value of the D-T shot ²H + ³H → ⁴He + n from AME2020 atomic masses, and give it per nucleon.',
          solution: [
            'Sol. Split the ledger from the exchange.',
            'Take the atomic masses: ²H 2.01410177812 u, ³H 3.01604928199 u, ⁴He 4.00260325413 u, n 1.00866491595 u.',
            'Now, the ledger: 2.01410177812 + 3.01604928199 − 4.00260325413 − 1.00866491595 = 0.01888289 u.',
            'Now, the exchange: 0.01888289 × 931.49410242 = 17.5886 MeV.',
            'Now, the per-nucleon read: the system holds 2 + 3 = 5 nucleons, so 17.5886 ÷ 5 = 3.5177 MeV per nucleon.',
            'Check the books: two electrons ride in on the D and T atoms and the helium atom carries two — the books cancel, no correction.',
            'Hence Q(D-T) = 17.5886 MeV, or 3.5177 MeV per nucleon.',
          ],
          answer: 'Δm = 0.01888289 u → Q = 17.5886 MeV = 3.5177 MeV per nucleon',
        },
        {
          q: 'Compute the net Q of the Sun\'s reaction 4 ¹H → ⁴He + 2e⁺ + 2ν in atomic masses, and name the positron book inside it.',
          solution: [
            'Sol. Split the net ledger from the internal spend.',
            'Take the atomic ledger: 4 × 1.007825031898 = 4.031300127592 u of hydrogen atoms in, 4.00260325413 u of helium atom out.',
            'Now, the missing book: 4.031300127592 − 4.00260325413 = 0.0286968735 u.',
            'Now, the exchange: 0.0286968735 × 931.49410242 = 26.7309 MeV.',
            'Now, the positron book: the reaction manufactures two positrons, and their rest mass costs 2 × 0.511 = 1.022 MeV — already paid inside the 26.7309 register, but name it when asked.',
            'Check the books: four hydrogen atoms carry four electrons and the helium atom carries two — the two surplus electron charges are exactly the two positrons\' business.',
            'Hence the net reaction pays 26.7309 MeV (6.6827 MeV per nucleon), with the 1.022 MeV positron book inside it.',
          ],
          answer: 'Δm = 0.0286968735 u → Q = 26.7309 MeV (6.6827 per nucleon); the positron book is 2 × 0.511 = 1.022 MeV',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'The prompt ledger of the fission channel pays 173.2927 MeV into the 236-nucleon compound system. Compute the per-nucleon payout and set it against the curve climb of 0.93.',
          solution: [
            'Sol. Split the per-event cash from the per-nucleon read.',
            'Take the census of the system: neutron in, so 235 + 1 = 236 nucleons share the payment.',
            'Now, the division: 173.2927 ÷ 236 = 0.734293 MeV per nucleon — the prompt register per nucleon.',
            'Now, the comparison: the curve says a MOVE from ²³⁸U toward the middle could gain up to 0.93 MeV per nucleon of binding.',
            'Check the honesty: 0.93 prices the whole climb in principle; 0.734293 prices what one real channel pays, once, from its own ledger — both are true, different questions.',
            'Hence the fission system pays 0.734293 MeV per nucleon prompt, against the curve\'s 0.93 climb.',
          ],
          answer: '173.2927 ÷ 236 = 0.734293 MeV per nucleon prompt, beside the curve climb of 0.93',
        },
        {
          q: 'exam-style (JEE Main register): The D-T shot pays 17.5886 MeV across its five nucleons. Compute its per-nucleon payout and the ratio it makes against the fission prompt per-nucleon register of 0.734293.',
          solution: [
            'Sol. Split the payout from the ratio.',
            'Take the five nucleons: ²H brings 2, ³H brings 3, so 17.5886 ÷ 5 is the per-nucleon read.',
            'Now, the division: 17.5886 ÷ 5 = 3.5177 MeV per nucleon.',
            'Now, the ratio: 3.5177 ÷ 0.734293 = about 4.79 — the primed shot pays nearly five times the fission prompt register.',
            'Check the ladder: the Sun net reaction does better still, 6.6827 per nucleon, 9.1016 times the fission register.',
            'Hence D-T pays 3.5177 MeV per nucleon — about 4.79 times the fission prompt 0.734293.',
          ],
          answer: '17.5886 ÷ 5 = 3.5177 MeV per nucleon; 3.5177 ÷ 0.734293 ≈ 4.79 times the fission prompt register',
        },
        {
          q: 'Compute the per-nucleon payout of the Sun net reaction (26.7309 MeV over four nucleons) and the honesty ratio it makes against fission\'s prompt register.',
          solution: [
            'Sol. Split the division from the ratio.',
            'Take the helium census: four nucleons share the 26.7309 MeV.',
            'Now, the division: 26.7309 ÷ 4 = 6.6827 MeV per nucleon.',
            'Now, the baseline: fission\'s prompt register pays 173.2927 ÷ 236 = 0.734293 MeV per nucleon.',
            'Now, the honesty ratio: 6.6827 ÷ 0.734293 = 9.1016 — fusion pays nine times the per-nucleon cash.',
            'Check the direction: both numbers come from the same 931.49410242 exchange rate, so the ratio is ledger-honest on both sides.',
            'Hence the Sun net reaction pays 6.6827 MeV per nucleon — a 9.1016× honesty ratio over fission.',
          ],
          answer: '26.7309 ÷ 4 = 6.6827 MeV per nucleon; 6.6827 ÷ 0.734293 = 9.1016 times the fission prompt register',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'One gram of U-235 fissions completely. Using the 200 MeV total register, compute the energy released in joules.',
          solution: [
            'Sol. Split the census from the cash.',
            'Take the census: one gram holds 6.02214076e23 ÷ 235.0439299 = 2.562123e21 nuclei.',
            'Now, the cash per event: 200 MeV = 200 × 1e6 × 1.602176634e-19 = 3.204353268e-11 J.',
            'Now, the product: 2.562123e21 × 3.204353268e-11 = 8.21066e10 J from one gram.',
            'Check the re-reads: that is 82.1 TJ per kilogram — the WNA register prints 82 — and 22807.4 kWh.',
            'Hence one gram of U-235 releases 8.21066e10 J.',
          ],
          answer: '2.562123e21 fissions × 3.204353268e-11 J = 8.21066e10 J (82.1 TJ/kg, the WNA register 82)',
          figures: [{ svg: m6DSolGram(), caption: 'The one-gram ladder: 2.562123e21 fissions times 3.204353268e-11 J per fission lands at 8.21066e10 J, re-read as 82.1 TJ per kg, 22807.4 kWh, and 2736.89 kg of coal.' }],
        },
        {
          q: 'Convert the one-gram register into kilowatt-hours, and say in one sentence what class of household demand that matches.',
          solution: [
            'Sol. Split the unit change from the read.',
            'Take the register: one gram pays 8.21066e10 J.',
            'Now, the unit: one kilowatt-hour is 1000 W for 3600 s = 3.6e6 J.',
            'Now, the division: 8.21066e10 ÷ 3.6e6 = 22807.4 kWh.',
            'Now, the class: a modest household burns a few thousand kilowatt-hours a year, so one gram runs one for several years.',
            'Check the other direction: 22807.4 × 3.6e6 = 8.21066e10 J ✓ — the round trip closes.',
            'Hence the one-gram register is 22807.4 kWh — years of household electricity from a paperclip of metal.',
          ],
          answer: '8.21066e10 ÷ 3.6e6 = 22807.4 kWh — several years of a modest household\'s electricity',
        },
        {
          q: 'exam-style (NEET register): A thermal plant burns coal at 29.3 MJ/kg. Compute the coal equivalent of one gram of U-235, and also give the value at the 30 MJ/kg register.',
          solution: [
            'Sol. Split the two plant registers.',
            'Take the cash: one gram of U-235 pays 8.21066e10 J.',
            'Now, the 29.3 MJ/kg register: 8.21066e10 ÷ 2.93e7 = 2802.27 kg of coal.',
            'Now, the 30 MJ/kg register: 8.21066e10 ÷ 3.0e7 = 2736.89 kg of coal.',
            'Check the direction: the softer the coal, the more kilograms needed — 2802.27 above 2736.89, as it must be.',
            'Hence one gram of U-235 matches 2802.27 kg of coal at 29.3 MJ/kg (2736.89 kg at 30 MJ/kg) — about 2.7 to 2.8 tonnes.',
          ],
          answer: '8.21066e10 ÷ 2.93e7 = 2802.27 kg of coal at 29.3 MJ/kg; 2736.89 kg at 30 MJ/kg',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main register): The ¹⁴¹Ba/⁹²Kr channel ledger pays 173.2927 MeV prompt. Show with the fragments\' carry why the total available register is about 200 MeV, and state the discipline the two numbers demand in an answer script.',
          solution: [
            'Sol. Split the prompt from the carry.',
            'Take the prompt: the channel\'s mass ledger banks 0.18603287 u → 173.2927 MeV at the instant of the split.',
            'Now, the carry: the radioactive fragments pay again as they decay — β-cascades, gammas and delayed neutrons together carry about 26.7 MeV more.',
            'Now, the sum: 173.2927 + 26.7 ≈ 200 MeV of total available energy per fission.',
            'Check the discipline: if the question asks the TOTAL per fission, quote ~200 MeV; if it asks what the mass difference pays, quote 173.2927 — never write one for the other.',
            'Hence 173.2927 prompt + 26.7 carry = about 200 MeV total available, with the two registers kept separate in the script.',
          ],
          answer: '173.2927 MeV prompt + about 26.7 MeV carried by the fragments = about 200 MeV total available; quote each register for its own question',
        },
        {
          q: 'exam-style (NEET register): Compute how many times more per nucleon the Sun net reaction pays than the fission prompt register, using 26.7309 MeV, 173.2927 MeV and the nucleon counts.',
          solution: [
            'Sol. Split the two per-nucleon reads from the ratio.',
            'Take the fusion read: 26.7309 MeV over 4 nucleons = 6.6827 MeV per nucleon.',
            'Now, the fission read: 173.2927 MeV over 236 nucleons = 0.734293 MeV per nucleon.',
            'Now, the ratio: 6.6827 ÷ 0.734293 = 9.1016.',
            'Check the sense: both ledgers used the same 931.49410242 exchange rate, so the ratio carries no unit and no rounding trap.',
            'Hence fusion pays 9.1016 times more per nucleon than fission\'s prompt register.',
          ],
          answer: '6.6827 ÷ 0.734293 = 9.1016 — fusion pays 9.1016× more per nucleon than the fission prompt register',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Build the Sun lifetime ledger from the two fractions (10 percent core, 0.7 percent to energy), the mass 1.989e30 kg and the luminosity 3.846e26 W, and give the burn time in seconds and in Gyr.',
          solution: [
            'Sol. Split the fuel census from the burn time.',
            'Take the fuel: only the core burns — 0.1 × 1.989e30 = 1.989e29 kg of it.',
            'Now, the convertible slice: the fusion ledger converts 0.7 percent of that mass to energy, so the convertible store is 0.007 × 1.989e29 = 1.3923e27 kg.',
            'Now, the energy in the store: E = mc² gives 1.3923e27 × (2.99792458e8)² = 1.25119e44 J.',
            'Now, the drain: the Sun pays it out at 3.846e26 W, so t = 1.25119e44 ÷ 3.846e26 = 3.25347e17 s.',
            'Check the years: 3.25347e17 ÷ 3.15576e7 = 1.031e10 years = 10.309 Gyr — ten billion mornings of burn.',
            'Hence the ledger gives 3.25347e17 s = 10.309 Gyr, built entirely from 10 percent, 0.7 percent, mc² and the luminosity.',
          ],
          answer: 't = 0.007 × 0.1 × 1.989e30 × c² ÷ 3.846e26 = 3.25347e17 s = 10.309 Gyr',
        },
        {
          q: 'Run the barrier-versus-kT honesty for the Sun: compute the classical D-T barrier at the touching distance, the solar-core kT, their ratio, and explain in two sentences why tunneling rescues the burn.',
          solution: [
            'Sol. Split the wall from the joggle.',
            'Take the touching distance: the two nuclei touch at 1.2 × (∛2 + ∛3) = 3.24258 fm.',
            'Now, the wall: the classical barrier e²/4πε₀ ÷ r — the register quotes 0.444126 MeV.',
            'Now, the joggle: at the core temperature 1.57e7 K, kT = 1.380649e-23 × 1.57e7 ÷ 1.602176634e-19 = 1.35387 keV.',
            'Now, the ratio: 1.35387 ÷ 444.126 = 0.003049 — the core joggles at three parts in a thousand of the wall.',
            'Check the rescue: chapter 5\'s tunneling lets a particle with too little energy pass THROUGH the wall with small but real probability, and the Sun spends 4.27925e9 kg of hydrogens per second buying those chances.',
            'Hence wall 0.444126 MeV, joggle 1.35387 keV, ratio 0.003049 — the Sun shines because tunneling carries the few over the wall that none can climb.',
          ],
          answer: 'touching 3.24258 fm → barrier 0.444126 MeV; kT = 1.35387 keV; ratio 0.003049 — quantum tunneling walks the few through, so the Sun burns',
          figures: [{ svg: m6DSolBarrier(), caption: 'The wall against the joggle, to scale: the 0.444126 MeV (444.126 keV) barrier bar beside the 1.35387 keV kT sliver — a ratio of 0.003049, which tunneling beats.' }],
        },
      ] },
    ] },
  ],
}

export { lessonMod6D }

/* ==================================================================
/**
 * SEAT E — lesson 6.5 "Size of Nuclei" (id mod-size-of-nuclei, export
 * lessonMod6E). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to
 * assemble into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/
 * GROUND.md (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch06-wip/v-mod6E.ts (66/66 GREEN) — the
 * engine wins over prose. The SEAT E register: the radius law
 * R = R0 × the cube root of A with R0 = 1.2 fm giving 1 → 1.2, 4 → 1.90488,
 * 12 → 2.74731, 16 → 3.02389, 27 → 3.6 EXACTLY (the exam's perfect cube),
 * 56 → 4.59103, 63 → 4.77487, 107 → 5.69695, 197 → 6.98238, 208 → 7.10999,
 * 238 → 7.43659 fm; the constant density 3u/(4πR0³) = 2.29412e17 kg/m³
 * (A-independent; V/A = 7.23823 fm³ per nucleon; V(56) = 405.3409 fm³ vs
 * V(238) = 1722.6986 fm³, ratio exactly 238/56), the teaspoon 5 cm³ →
 * 1.14706e12 kg ≈ 2e-13 of Earth's mass (engine 1.92073e-13), ratios
 * 2.02304e13 × lead (11340) and 2.29412e14 × water; the 1911 bound — a
 * 5.5 MeV alpha on Au (Z = 79) stops at the register 41.3626 fm (formula
 * 41.3662, gap 0.0088 percent, inside the pin's 1e-4 tolerance — the bound
 * missed the TRUE radius 6.98238 fm by 5.9244×), the Geiger-Marsden 1909
 * register 7.7 MeV → 29.5484 fm, 5 MeV on Cu → 16.7036 fm (formula
 * 16.7035824, exact rounding); the electron probe — ħc = 197.3269804
 * MeV·fm, λ = ħc/E: 200 MeV → 0.986635 fm (resolves; the gold radius is
 * about 7 probe-waves wide), 500 MeV → 0.394654 fm, green light's 500 nm
 * wave is 1e8 times too long for a 5 fm nucleus. Engine-added pins
 * (recomputed in v-mod6E.ts): the atom is 1e5 wider than a 1 fm nucleus
 * and holds 1e15 nuclear volumes; the electron wave is 5.07e8 times
 * shorter than green light; equal-mass cubes — lead 466 m, water 1047 m
 * sides; the full de Broglie wave 2π × 0.986635 = 6.19873 fm (the probe
 * register is the reduced wavelength); the 7.7 MeV bound still misses the
 * true Au radius by 4.2×. Constants: u = 1.66053906660e-27 kg, k =
 * e²/4πε₀ = 1.439964 MeV·fm, ħc = 197.3269804 MeV·fm, R0 = 1.2 fm.
 *
 * Quiz key [2,1,4,0,2] (probed FREE against the live shipped library;
 * pairwise Hamming ≥ 3 book-wide). Prerequisites: mod-fission-fusion-
 * previewed, mod-de-broglie-matter-waves. Sources: codata-2018,
 * ame2020-atomic-masses, openstax-up3-matter-waves, jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the historical registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Ep = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — the light wave, formulas
  green: '#16a34a', // structure strokes — axes, nucleus circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — the electron probe wave
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // stop points, ticks, dots
  orange: '#ea580c', // accent — the alpha track, key values
  red: '#dc2626', // the bound circle, the too-small-to-see marks
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Ef = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Er = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6E SVG helpers (plain text only — no $, no TeX, no caret, minus    */
/* is U+2212; every text carries the white halo)                       */
/* ------------------------------------------------------------------ */
const m6Esvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Et = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Ep.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m6Ep.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Er(x)}" y="${m6Er(y)}" font-family="${m6Ef}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Eline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Ep.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Er(x1)}" y1="${m6Er(y1)}" x2="${m6Er(x2)}" y2="${m6Er(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Edot = (x: number, y: number, color = m6Ep.ink, r = 3.5): string =>
  `<circle cx="${m6Er(x)}" cy="${m6Er(y)}" r="${r}" fill="${color}"/>`

const m6Ecirc = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Er(cx)}" cy="${m6Er(cy)}" r="${m6Er(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Erect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Er(x)}" y="${m6Er(y)}" width="${m6Er(w)}" height="${m6Er(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Epoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Earrow = (x1: number, y1: number, x2: number, y2: number, color = m6Ep.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Eline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Er(x2)},${m6Er(y2)} ${m6Er(bx + px * 4.5)},${m6Er(by + py * 4.5)} ${m6Er(bx - px * 4.5)},${m6Er(by - py * 4.5)}" fill="${color}"/>`
}

const m6Esine = (x0: number, x1: number, yMid: number, amp: number, period: number, color: string, w = 2.2): string => {
  const pts: string[] = []
  const n = Math.max(48, Math.round((x1 - x0) / 3))
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    const y = yMid - amp * Math.sin((2 * Math.PI * (x - x0)) / period)
    pts.push(`${m6Er(x)},${m6Er(y)}`)
  }
  return m6Epoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* body figure builders (4 — the spec's F1..F4)                        */
/* ------------------------------------------------------------------ */

// F1 — the beach-ball ruler problem, two panels
const m6Efig1 = m6Esvg(760, 330, 'Two panels: beach balls roll over a marble without feeling it, and a long light wave passes over a tiny dip the same way', [
  m6Eline(30, 250, 350, 250, m6Ep.ink, 2.4),
  m6Ecirc(110, 195, 52, m6Ep.teal, 2.4, m6Ep.panel),
  m6Ecirc(110, 195, 30, m6Ep.grid, 1.6),
  m6Ecirc(280, 195, 52, m6Ep.teal, 2.4, m6Ep.panel2),
  m6Ecirc(280, 195, 30, m6Ep.grid, 1.6),
  m6Ecirc(190, 243, 7, m6Ep.amber, 2, m6Ep.panel),
  m6Et(110, 130, 'beach ball, 90 cm across', 12.5, m6Ep.tealInk),
  m6Et(280, 130, 'another beach ball', 12.5, m6Ep.tealInk),
  m6Et(190, 277, 'a marble, 1.6 cm', 12, m6Ep.ink),
  m6Et(190, 302, 'the balls ride over without ever feeling it', 12.5, m6Ep.greenInk),
  m6Eline(380, 20, 380, 310, m6Ep.sep, 1.6),
  m6Eline(410, 250, 555, 250, m6Ep.ink, 2.4),
  m6Eline(585, 250, 740, 250, m6Ep.ink, 2.4),
  m6Epoly(['555,250', '560,260', '580,260', '585,250'], m6Ep.red, 2.2),
  m6Esine(410, 740, 195, 36, 240, m6Ep.mid, 2.6),
  m6Eline(570, 250, 570, 262, m6Ep.red, 1.6),
  m6Et(575, 150, 'one green wave, 500 nm long', 12.5, m6Ep.greenInk),
  m6Et(570, 287, 'a dip 5 fm wide', 12, m6Ep.red),
  m6Et(575, 307, 'the wave passes without a wiggle', 12.5, m6Ep.tealInk),
])

// F2 — the 1911 closest-approach panel, drawn to scale (4 px per fm)
const m6Efig2 = m6Esvg(760, 350, 'The 1911 closest approach to scale: the alpha stops at the dashed 41.3626 fm circle, far outside the true 6.98238 fm gold ball', [
  m6Ecirc(450, 180, 165.5, m6Ep.red, 2, 'none', '7 5'),
  m6Ecirc(450, 180, 28, m6Ep.green, 2.4, m6Ep.panel2),
  m6Earrow(60, 180, 284.5, 180, m6Ep.orange, 2.6),
  m6Et(120, 158, 'α from radium, 5.5 MeV', 12.5, m6Ep.orange),
  m6Eline(284.5, 180, 284.5, 200, m6Ep.amber, 1.6, '4 3'),
  m6Et(284, 218, 'the α stops here', 12, m6Ep.amber),
  m6Et(450, 186, 'Au', 13, m6Ep.greenInk, 'middle', '700'),
  m6Eline(450, 138, 450, 150, m6Ep.green, 1.4),
  m6Et(450, 130, 'true radius 6.98238 fm', 12, m6Ep.greenInk),
  m6Et(450, 338, 'the 1911 bound: 41.3626 fm from the centre', 12.5, m6Ep.red),
  m6Et(660, 90, 'the bound misses by 5.9244 ×', 12.5, m6Ep.tealInk),
])

// F3 — the electron probe panel
const m6Efig3 = m6Esvg(760, 330, 'A fine 0.986635 fm electron wave ripples toward a 6.98238 fm gold nucleus and resolves it, while the 500 nm light wave glides past', [
  m6Esine(50, 480, 70, 20, 180, m6Ep.mid, 2.2),
  m6Et(240, 30, 'green light, 500 nm long', 12.5, m6Ep.greenInk),
  m6Et(645, 62, 'it steps over', 12.5, m6Ep.orange),
  m6Esine(50, 480, 165, 13, 24, m6Ep.teal, 2.2),
  m6Et(200, 120, 'the 200 MeV electron wave, 0.986635 fm long', 12.5, m6Ep.tealInk),
  m6Earrow(480, 165, 502, 165, m6Ep.teal, 2.2),
  m6Ecirc(560, 165, 54, m6Ep.green, 2.4, m6Ep.panel2),
  m6Et(560, 170, 'Au', 13, m6Ep.greenInk, 'middle', '700'),
  m6Et(560, 240, 'gold nucleus, 6.98238 fm across', 12.5, m6Ep.greenInk),
  m6Et(660, 120, 'it resolves', 12.5, m6Ep.greenInk),
  m6Et(380, 300, 'the short wave feels the edge; the long wave never does', 12.5, m6Ep.ink),
])

// F4 — the radius law as a straight line against the cube root of A
const m6Efig4 = m6Esvg(760, 350, 'The radius law as a straight line: plotting R against the cube root of A, every nucleus lands on one line of slope 1.2 fm', [
  m6Earrow(90, 290, 710, 290, m6Ep.ink, 2.2),
  m6Earrow(90, 290, 90, 45, m6Ep.ink, 2.2),
  m6Et(400, 328, 'cube root of A', 13, m6Ep.ink),
  m6Et(118, 55, 'R, fm', 13, m6Ep.ink),
  m6Eline(90, 290, 679, 66.8, m6Ep.green, 2.6),
  m6Et(300, 158, 'one law, slope 1.2 fm', 12.5, m6Ep.greenInk),
  m6Et(185, 308, '1', 11, m6Ep.ink),
  m6Et(280, 308, '2', 11, m6Ep.ink),
  m6Et(375, 308, '3', 11, m6Ep.ink),
  m6Et(470, 308, '4', 11, m6Ep.ink),
  m6Et(565, 308, '5', 11, m6Ep.ink),
  m6Et(660, 308, '6', 11, m6Ep.ink),
  m6Et(80, 234, '2', 11, m6Ep.ink, 'end'),
  m6Et(80, 174, '4', 11, m6Ep.ink, 'end'),
  m6Et(80, 114, '6', 11, m6Ep.ink, 'end'),
  m6Et(80, 54, '8', 11, m6Ep.ink, 'end'),
  m6Edot(185, 254, m6Ep.amber, 4),
  m6Edot(240.8, 232.9, m6Ep.amber, 4),
  m6Edot(307.5, 207.6, m6Ep.amber, 4),
  m6Edot(375, 182, m6Ep.amber, 4),
  m6Edot(453.5, 152.3, m6Ep.amber, 4),
  m6Edot(468, 146.7, m6Ep.amber, 4),
  m6Edot(541, 119.1, m6Ep.amber, 4),
  m6Edot(642.8, 80.5, m6Ep.amber, 4),
  m6Edot(652.9, 76.7, m6Ep.amber, 4),
  m6Edot(678.7, 66.9, m6Ep.amber, 4),
  m6Et(185, 240, 'H 1: 1.2 fm', 12, m6Ep.tealInk),
  m6Et(500, 210, 'Al 27: 3.6 fm exactly', 12, m6Ep.amber),
  m6Et(560, 72, 'Au 197: 6.98238 fm', 12, m6Ep.tealInk),
  m6Et(700, 112, 'U 238: 7.43659 fm', 12, m6Ep.orange, 'end'),
])

/* ------------------------------------------------------------------ */
/* solution figure builders (exactly 3, on 3 distinct questions)       */
/* ------------------------------------------------------------------ */

const m6EfigS1 = m6Esvg(440, 230, 'A 5.5 MeV alpha stops at 41.3626 fm from the gold centre, outside the true nucleus', [
  m6Ecirc(320, 115, 112, m6Ep.red, 1.8, 'none', '7 5'),
  m6Ecirc(320, 115, 9, m6Ep.green, 2, m6Ep.panel2),
  m6Earrow(40, 115, 208, 115, m6Ep.orange, 2.4),
  m6Eline(208, 115, 208, 135, m6Ep.amber, 1.5, '4 3'),
  m6Et(110, 95, 'α at 5.5 MeV', 12, m6Ep.orange),
  m6Et(208, 152, 'stop: 41.3626 fm', 12, m6Ep.amber),
  m6Et(320, 188, 'Au, Z = 79', 12, m6Ep.greenInk),
])

const m6EfigS2 = m6Esvg(440, 220, 'The 0.986635 fm electron wave is much shorter than the 6.98238 fm gold nucleus, so it resolves the edge', [
  m6Esine(30, 250, 105, 11, 20, m6Ep.teal, 2.2),
  m6Earrow(250, 105, 282, 105, m6Ep.teal, 2),
  m6Ecirc(330, 105, 44, m6Ep.green, 2.2, m6Ep.panel2),
  m6Et(120, 60, 'wave: 0.986635 fm', 12, m6Ep.tealInk),
  m6Et(330, 172, 'gold: 6.98238 fm across', 12, m6Ep.greenInk),
  m6Et(330, 60, 'the wave fits', 12, m6Ep.greenInk),
])

const m6EfigS3 = m6Esvg(440, 200, 'Equal mass bars: one teaspoon of nuclear matter weighs as much as a lead cube 466 m on a side', [
  m6Erect(40, 45, 330, 34, m6Ep.panel, m6Ep.amber, 2),
  m6Et(205, 66, 'one teaspoon of nuclear matter: 1.14706 × 10¹² kg', 12, m6Ep.ink),
  m6Erect(40, 120, 330, 34, m6Ep.panel2, m6Ep.orange, 2),
  m6Et(205, 141, 'the same mass as lead: a cube 466 m on a side', 12, m6Ep.ink),
  m6Et(220, 182, 'same kilograms, twenty trillion times the squeeze', 12, m6Ep.tealInk),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod6E: Lesson = {
  id: 'mod-size-of-nuclei',
  number: '6.5',
  title: 'Size of Nuclei',
  concepts: [
    'nuclear radius and the femtometre scale',
    'the radius law R = R0 × the cube root of A, with R0 = 1.2 fm',
    "Rutherford's 1911 closest-approach upper bound",
    'the electron probe and λ = ħc/E',
    'constant nuclear density 2.29412 × 10¹⁷ kg/m³',
    'volume proportional to A (the liquid-drop doorway)',
    'resolution: why wavelength beats brute force',
  ],
  objectives: [
    'explain why no ordinary light wave, hundreds of nm long, can ever resolve a nucleus a few fm across',
    'compute Rutherford closest-approach bounds r = k × 2Z/KE for alphas on gold and copper',
    'read the probe register λ = ħc/E and decide when an electron resolves the nuclear edge',
    'apply the radius law R = R0 × the cube root of A to any A, including the exact Al-27 row at 3.6 fm',
    'derive the constant nuclear density 3u/(4πR0³) = 2.29412 × 10¹⁷ kg/m³ and weigh the teaspoon register',
    'state why constant density plus the binding-energy terrace opens the liquid-drop doorway',
  ],
  prerequisites: ['mod-fission-fusion-previewed', 'mod-de-broglie-matter-waves'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Ruler Problem: Too Small for Any Tape Measure' },
    { kind: 'para', text: 'Picture the game first. You must measure a marble, but your only ruler is a beach ball. You roll the ball straight over the marble. Does it dip? Does it catch? Not even a shiver. The ball is far too big to notice the marble at all. Now hold that picture, because for a hundred years the nucleus was exactly that marble — the most important pebble nobody could feel.' },
    { kind: 'para', text: 'Physicists wanted the size of the tiny heart of the atom. The words to keep: the nuclear radius is the distance from the centre of a nucleus out to its fuzzy edge. Sizes this small get their own unit, the femtometre. One femtometre (fm) is 10⁻¹⁵ m — a quadrillionth of a metre. Written out in full, that is a decimal point followed by fourteen zeros and a one. Nuclei live between about 1.2 fm and 7.43659 fm.' },
    { kind: 'para', text: 'How tiny is that, really? An atom spans about 10⁻¹⁰ m across. Its nucleus spans a few fm. So the nucleus is roughly 100,000 times narrower than the atom that carries it. If an atom were a football stadium, its nucleus would be a fly on the centre line — and the fly would hold nearly all the weight. That imbalance is the whole story of matter: vast empty stands, one heavy speck.' },
    { kind: 'para', text: 'Ordinary light is hopeless here, and the arithmetic is one division. Green light carries a wave about 500 nm long. One nm is 10⁻⁹ m, so the wave is 5 × 10⁻⁷ m long. Against a mid-size nucleus of about 5 fm = 5 × 10⁻¹⁵ m, the wave is a hundred million times too long: 5 × 10⁻⁷ ÷ 5 × 10⁻¹⁵ = 10⁸. A wave cannot see a bump far smaller than its own crest. It steps over the pit the way a beach ball steps over a marble.' },
    { kind: 'para', text: 'This lesson closes the chapter. In 6.1 you counted the nucleus (Z, A, N). In 6.2 you priced its binding ledger. In 6.3 you timed its decay. In 6.4 you split it and fused it. Now 6.5 asks the last geometry question: how big IS the pit? Three tools will answer, and each tool pays one number you can carry into any exam.' },
    { kind: 'list', marker: 'roman', items: [
      'Shoot a charged bullet straight at the target and watch where it stops — that yields an upper bound, Rutherford\'s move of 1911.',
      'Throw a wave small enough to fit inside the target — that yields the true edge, Hofstadter\'s electron probe.',
      'Fit one law to every nucleus at once — that yields R = R0 × the cube root of A, and with it a density no ocean can match.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'What we mean by nuclear radius', text: "A nucleus is said to have radius R if its charge and mass sit, to the accuracy of the probe used, inside a sphere of radius R centred on the nucleus's midpoint. Different probes give slightly different R because the edge is soft, not sharp. In five-year-old words: the radius is how far you reach out from the middle before you run out of ball — the size of the tiny heavy speck every atom keeps at its heart." },
    { kind: 'para', text: 'One warning before we shoot. The nucleus has no hard skin. Its edge fades like a hillside, not like a wall. So every size below means the radius where the stuff runs out, as seen by whatever probe we hold. Different probes, slightly different numbers — but they all agree on the scale. The scale is a few femtometres, and pinning that scale took fifty years of clever work.' },
    { kind: 'figure', caption: 'Why size needs a special ruler. Left: beach balls roll over a marble without feeling it, because the ball is enormously wider. Right: a 500 nm light wave passes over a 5 fm dip the same way. The ruler must be shorter than the thing it measures — that is the whole problem, and the whole plan.', svg: m6Efig1 },
    { kind: 'para', text: 'Read the picture once more, because it is the lesson in miniature. The beach ball never touches the marble; the long wave never touches the dip. To feel something small, your feeler must be smaller. Every tool in this lesson is a hunt for a smaller feeler — from a speeding alpha in 1911, to a 200 MeV electron wave in the 1950s, to the clean law that finally tied every nucleus together.' },

    { kind: 'heading', text: "Rutherford's 1911 Upper Bound: Shoot and Watch" },
    { kind: 'para', text: 'Play the smallest game of marbles first. Roll a ball up a smooth hill. It slows, it stops, it rolls back down. The taller the hill, the sooner it stops. If you know the ball\'s push and the stop spot, you know the hill. Rutherford played that game with an alpha particle and a gold nucleus — except the hill was electric, made of pure push between like charges.' },
    { kind: 'para', text: 'Now the setup, precisely. Fire a 5.5 MeV alpha straight at the centre of a gold nucleus. Gold has Z = 79, and the alpha carries charge 2e. Both charges are positive, so they push apart with a force that grows brutally as they near. The alpha climbs an electric hill, spending its kinetic energy as it goes. At the stop point it is at rest for one instant, then it turns back the way it came.' },
    { kind: 'derivation', title: 'The closest-approach distance, from energy alone', statement: 'A charge with kinetic energy KE climbs the electric hill of charge Ze. Energy conservation says the stop distance r is where the whole kinetic budget has converted to electric potential energy.', steps: [
      { label: 'Book the energy at the start', formula: 'KE = 5.5\\ \\text{MeV}\\quad\\text{(all kinetic, far from gold)}', explanation: 'Far away, the electric hill is flat and the alpha carries all 5.5 MeV as motion. Nothing is spent yet.' },
      { label: 'Book the energy at the stop point', formula: 'U(r) = \\frac{1}{4\\pi\\varepsilon_0}\\cdot\\frac{(2e)(Ze)}{r} = \\frac{k\\cdot 2Z}{r}', explanation: 'At the stop the alpha is at rest, so the entire budget sits in the potential energy of the two charges at separation r. Here k = e²/(4πε₀) = 1.439964 MeV·fm — the register constant.' },
      { label: 'Set them equal and solve for r', formula: 'KE = \\frac{k\\cdot 2Z}{r}\\ \\Rightarrow\\ r = \\frac{k\\cdot 2Z}{KE}', explanation: 'Energy conservation does the whole job: the stop distance is the charge product over the kinetic energy. No model of the nucleus is needed — which is exactly why the result is a bound, not a measurement.' },
      { label: 'Insert the 1911 numbers', formula: 'r = \\frac{1.439964\\times 2\\times 79}{5.5}\\ \\text{fm} \\approx 41.36\\ \\text{fm}', explanation: 'With gold\'s Z = 79 the charge product is 2 × 79 = 158, and the stop point lands near 41.4 fm. The pinned register prints 41.3626 fm.' },
    ], result: 'r_min = k × 2Z ÷ KE — for the 5.5 MeV alpha on gold it lands at the 1911 register 41.3626 fm, while the true radius 6.98238 fm sits 5.9244 times lower.' },
    { kind: 'para', text: 'Read that number honestly. The 41.3626 fm is an upper bound. It says only this: whatever sits at gold\'s centre cannot be wider than 41.3626 fm, or the alpha would have reached it and scattered differently. The TRUE radius of gold is 6.98238 fm. So the bound missed the truth by 5.9244 times — like proving a house is smaller than the street it sits on, and calling the street the house.' },
    { kind: 'para', text: 'So why celebrate a bound? Because of what it killed. Before 1911, an atom\'s positive charge could have been spread thinly through the whole 10⁻¹⁰ m atom. The scattering data said no: big-angle bounces were common, and spread-out charge cannot deliver them. The charge had to sit in a pit smaller than 41.3626 fm — about one hundred thousandth of the atom\'s width. That was the first hard fact about nuclear size, won without ever seeing the thing.' },
    { kind: 'figure', caption: 'The 1911 closest approach, drawn to scale. The dashed circle is the bound at 41.3626 fm; the solid ball is gold at its true 6.98238 fm. The alpha stops far outside the real edge — it never gets close. Better bounds would creep inward for decades, but only a smaller ruler could touch the edge itself.', svg: m6Efig2 },
    { kind: 'para', text: 'Rutherford\'s register holds more rows, and the engine checks each one. The Geiger-Marsden foil work of 1909 used 7.7 MeV alphas on gold: their stop point is 29.5484 fm — closer, still outside. And a 5 MeV alpha on copper (Z = 29) stops at 16.7036 fm. Every row is a ceiling, not a tape measure. But notice the ceiling\'s message: for every target tried, the nucleus hides inside a few tens of fm. The marble was real, and it was small.' },
    { kind: 'example', title: 'The copper register, worked', steps: [
      'Sol. Copper has Z = 29, so the charge product between the alpha (charge 2e) and the target is 2 × 29 = 58.',
      'Take the constant k = 1.439964 MeV·fm and the alpha energy KE = 5 MeV.',
      'So the charge product times k is 1.439964 × 58 = 83.517912 MeV·fm.',
      'Now divide by the energy: r = 83.517912/5 = 16.7035824 fm, which rounds to the register 16.7036 fm.',
      'Hence the alpha stops at 16.7036 fm — while copper-63\'s true radius (from the law below) is only 4.77487 fm, so the bound overshoots by about 3.5 times.',
    ], answer: 'r = 16.7036 fm (an upper bound; the true Cu-63 radius is 4.77487 fm, so the bound is about 3.5 times too wide).' },
    { kind: 'para', text: 'A bound, a bound, and another bound. Useful, but every one overshoots, and none can be pushed much lower. An alpha needs more energy to climb closer, and beams of that day topped out near 8 MeV. So the ceiling stalled around 30 fm while the truth waited near 7 fm. To truly see the edge, physics needed a probe that is not a ball at all. It needed a wave.' },
    { kind: 'callout', tone: 'historical', title: 'The counting game that started it', text: "Hans Geiger and Ernest Marsden, working under Rutherford in Manchester, fired alpha particles at thin gold foil in 1909 and counted the scintillation flashes. A few flashed backward — Rutherford said it was as if you fired a shell at tissue paper and it came back and hit you. From that counting game grew the 1911 nuclear atom, and with it the first bound on the nucleus's size: 41.3626 fm for 5.5 MeV alphas, a ceiling a thousand times smaller than the atom itself." },
    { kind: 'formula', name: 'Closest approach (the 1911 bound)', latex: 'r_{\\min} = \\frac{k\\cdot 2Z}{KE},\\quad k = 1.439964\\ \\text{MeV·fm}', note: 'A head-on alpha of energy KE on a target of charge Ze. Gold at 5.5 MeV: 41.3626 fm. The true Au radius is 6.98238 fm — the bound is 5.9244 times too wide.' },

    { kind: 'heading', text: 'The Electron Probe: A Wave Small Enough to Fit' },
    { kind: 'para', text: 'Here is a fact from your own winter coat. You can find a coin inside a thick mitten by feel, but you cannot read the stamp on it. Your fingertip is too fat for the fine details. Feeling anything sharply needs a feeler finer than the detail. So probing a nucleus needs a probe finer than a femtometre — and no particle can be sanded down. The trick is different: make its wave small.' },
    { kind: 'para', text: 'Chapter 5 built exactly this tool, and its bill comes due here. An electron is a wave as well as a particle, and de Broglie\'s law ties the wavelength to the momentum: more momentum, shorter wave. Momentum is bought with energy. So give an electron hundreds of MeV and its wave shrinks on demand. A probe you can dial to any size you like — that is what chapter 5\'s matter waves were for.' },
    { kind: 'para', text: 'For a fast electron the arithmetic is one division. At hundreds of MeV the electron moves so close to light speed that its probe wavelength settles into the register λ = ħc/E. The constant is ħc = 197.3269804 MeV·fm. Divide by the energy in MeV and the answer arrives in fm, ready to compare with a nucleus. (For completeness: this is the reduced wavelength; the full de Broglie wave of h/p is 2π times longer — 6.19873 fm at 200 MeV — and both accounts tell the same resolution story.)' },
    { kind: 'para', text: 'Two energy settings do the teaching. At 200 MeV the wave is 197.3269804 ÷ 200 = 0.986635 fm — under 1 fm, smaller than any nuclear edge. It resolves the nucleus: it scatters off the charge inside, and the pattern of angles maps the edge. At 500 MeV the wave shrinks to 197.3269804 ÷ 500 = 0.394654 fm, fine enough to sketch the charge deep inside. And against green light? The light wave is 5 × 10⁸ fm long — about five hundred million times longer than the electron wave. No contest.' },
    { kind: 'figure', caption: 'Hofstadter\'s probe against the same gold nucleus. The long green wave (500 nm) glides past untouched — its crest dwarfs even the atom. The teal wave (0.986635 fm) is about seven times shorter than the gold radius, so it bends off the edge and reports. The report — charge, then a smooth fall to nothing — is just what a constant-density ball should send.', svg: m6Efig3 },
    { kind: 'para', text: 'Robert Hofstadter led this scattering program at Stanford through the 1950s. His electrons mapped the nuclear charge distribution directly, and the map showed charge falling smoothly to zero at an edge near the radius law we meet next — no hard wall, but a clear boundary. The Nobel committee agreed the tool mattered: Hofstadter won the 1961 Nobel Prize in Physics for discovering the nucleon\'s structure by electron scattering.' },
    { kind: 'para', text: 'One honesty note before the law. The probe register uses the reduced wavelength, the wave scale that sets what a probe can resolve. Wavelength, not speed, not charge, not brightness, decides the verdict — a 200 MeV electron resolves because 0.986635 fm is smaller than the target, and green light fails because 500 nm is bigger than everything. Keep that lens rule; it answers more exam questions than any other sentence in this lesson.' },
    { kind: 'formula', name: 'The electron probe wavelength', latex: '\\lambda = \\frac{\\hbar c}{E},\\quad \\hbar c = 197.3269804\\ \\text{MeV·fm}', note: '200 MeV: 0.986635 fm — resolves a nucleus. 500 MeV: 0.394654 fm. Green light at 500 nm is 5 × 10⁸ fm — a hundred million times too long.' },

    { kind: 'heading', text: 'The Radius Law: R Grows as the Cube Root of A' },
    { kind: 'para', text: 'Now put numbers on many nuclei and watch for a pattern. Hydrogen-1: 1.2 fm. Helium-4: 1.90488 fm. Carbon-12: 2.74731 fm. Aluminium-27: 3.6 fm. Iron-56: 4.59103 fm. Gold-197: 6.98238 fm. Lead-208: 7.10999 fm. Uranium-238: 7.43659 fm. The pile grows, but slowly — the heaviest nucleus on the list is only about six times wider than the lightest, though it packs 238 times the mass.' },
    { kind: 'para', text: 'Slow growth is a signature, not a coincidence. Double a nucleus\'s mass and its radius does not double; it grows by the cube root of 2, about 1.26. Across the whole table the pattern is one law: the radius equals a constant times the cube root of the mass number A. Written once: R = R₀ × the cube root of A, with R₀ = 1.2 fm. Name R₀ honestly: it is the radius the law assigns to A = 1, the fitted constant every nucleus shares.' },
    { kind: 'equation', latex: 'R = R_0\\,A^{1/3},\\qquad R_0 = 1.2\\ \\text{fm}', note: 'One line fits every nucleus from hydrogen to uranium. The exponent is one third because nuclei are three-dimensional balls of uniform stuff.' },
    { kind: 'para', text: 'The cube root of 27 is exactly 3 — one of arithmetic\'s small gifts. So aluminium-27\'s radius is 1.2 × 3 = 3.6 fm, exact, no rounding anywhere. Examiners love that row, and you will meet it again in the exercises. The neighbours need real cube roots: iron-56 gives ∛56 ≈ 3.82586, so R = 4.59103 fm. Lead-208 gives ∛208 ≈ 5.92499, so R = 7.10999 fm. Uranium-238 gives ∛238 ≈ 6.19715, so R = 7.43659 fm.' },
    { kind: 'para', text: 'Here is the full census from the law, one row per nucleus. Scan it twice: once down the A column, once down the R column. Mass climbs 238-fold; radius climbs only 6.2-fold. That mismatch is the law speaking — and what it says, the next section cashes in.' },
    { kind: 'table', caption: 'The radius census: every row is R0 × the cube root of A with R0 = 1.2 fm. Aluminium-27 is exact because 27 is a perfect cube.', head: ['Nuclide', 'A', 'cube root of A', 'R from the law (fm)'], rows: [
      ['H-1', '1', '1.000', '1.2'],
      ['He-4', '4', '1.587', '1.90488'],
      ['C-12', '12', '2.289', '2.74731'],
      ['O-16', '16', '2.520', '3.02389'],
      ['Al-27', '27', '3 exactly', '3.6'],
      ['Fe-56', '56', '3.826', '4.59103'],
      ['Cu-63', '63', '3.979', '4.77487'],
      ['Ag-107', '107', '4.747', '5.69695'],
      ['Au-197', '197', '5.819', '6.98238'],
      ['Pb-208', '208', '5.925', '7.10999'],
      ['U-238', '238', '6.197', '7.43659'],
    ] },
    { kind: 'para', text: 'Look at what the cube root buys. If R = R₀ × the cube root of A, then R³ = R₀³ × A, and R³ is a sphere\'s volume up to the factor 4π/3. So the law says volumes simply add: each extra nucleon brings the same new room, (4π/3) × R₀³ = 7.23823 fm³ of it. Iron-56\'s sphere holds 405.3409 fm³; uranium-238\'s holds 1722.6986 fm³. Divide the second by the first and you get 4.25 — which is exactly 238/56. Volume tracks mass number, perfectly.' },
    { kind: 'figure', caption: 'The radius law as a straight line. Plot R against the cube root of A and the scatter collapses: every nucleus lands on one line of slope 1.2 fm, from hydrogen\'s 1.2 fm at the corner to uranium-238\'s 7.43659 fm at the far end. Aluminium-27 sits at the tidy spot (3, 3.6). A law this clean across so many nuclides is the geometry of something uniform.', svg: m6Efig4 },
    { kind: 'para', text: 'Also notice what the line rules out. If nucleons strung together in a line, R would grow like A. If they spread on a flat sheet, R would grow like the square root of A. Only a solid ball of uniform stuff grows like the cube root. The data voted, unanimously: nuclei are little balls, and the same kind of stuff fills each one to the same level. That sentence is the bridge to the density register.' },
    { kind: 'formula', name: 'Nuclear radius law', latex: 'R = R_0\\,A^{1/3},\\quad R_0 = 1.2\\ \\text{fm}', note: 'Volume grows as A: each nucleon brings 7.23823 fm³ of room. Al-27: the cube root of 27 is exactly 3, so R = 3.6 fm.' },

    { kind: 'heading', text: 'The Constant Density: One Substance, Every Nucleus' },
    { kind: 'para', text: 'Back to the held thought from the census. Take any nucleus. Its mass is A nucleons, each weighing about one u, so M = A × u. Its volume is (4π/3) × R₀³ × A. Now divide mass by volume and watch the A vanish from top and bottom. Every nucleus, whatever its size, has the same mass packed into each fm³. One substance, one squeeze, everywhere in the whole periodic table.' },
    { kind: 'para', text: 'Put the constants in and the register appears. With u = 1.66053906660 × 10⁻²⁷ kg and R₀ = 1.2 fm = 1.2 × 10⁻¹⁵ m, the density is 3 × 1.66053906660 × 10⁻²⁷ kg spread over 4π × 1.728 × 10⁻⁴⁵ m³. The engine evaluates it to 2.29412 × 10¹⁷ kg/m³. Helium: 2.29412 × 10¹⁷. Iron: 2.29412 × 10¹⁷. Uranium: 2.29412 × 10¹⁷. No exceptions anywhere in the census.' },
    { kind: 'equation', latex: '\\rho = \\frac{M}{V} = \\frac{A\\,u}{\\frac{4}{3}\\pi R_0^3\\,A} = \\frac{3u}{4\\pi R_0^3}', note: 'The mass number A cancels: the radius law makes the density independent of size. That is the theorem.' },
    { kind: 'derivation', title: 'The density of nuclear matter, from the law alone', statement: 'If every nucleus obeys the radius law, its density cannot depend on A. One short chain proves it and produces the register.', steps: [
      { label: 'Write the mass', formula: 'M = A\\,u', explanation: 'A nucleons at about one u each. The electron books are a sideshow here: the nucleus is the topic, and the A on top will cancel anyway.' },
      { label: 'Write the volume from the law', formula: 'V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3\\,A', explanation: 'Cube the radius law: R³ = R₀³A. Volume grows in lock-step with the mass number — that was the census\'s whole message.' },
      { label: 'Divide and watch A cancel', formula: '\\rho = \\frac{M}{V} = \\frac{3u}{4\\pi R_0^3}', explanation: 'The mass number appears above and below and cancels. The density cannot know how big the nucleus is — the law forbids it.' },
      { label: 'Insert the constants', formula: '\\rho = \\frac{3\\times 1.66053906660\\times 10^{-27}}{4\\pi\\times(1.2\\times 10^{-15})^3}\\ \\text{kg/m}^3', explanation: 'Three mass units over the room of one nucleon\'s sphere, 4π × 1.728 × 10⁻⁴⁵ m³. Nothing in the arithmetic knows whether the nucleus is helium or uranium.' },
    ], result: 'ρ = 2.29412 × 10¹⁷ kg/m³ — the same for every nucleus (A-independent)' },
    { kind: 'para', text: 'Sense-check the identity both ways, as the engine does. Iron-56: volume 405.3409 fm³, mass 56 u. Uranium-238: volume 1722.6986 fm³, mass 238 u. Work each one through kg per m³ and both land on 2.29412 × 10¹⁷ kg/m³. Two nuclei, ninety-two mass numbers apart, one density. That is what A-independent means — not a slogan, a division that always comes out equal.' },
    { kind: 'para', text: 'Now the teaspoon, because numbers this large deserve a kitchen. A heaping teaspoon holds about 5 cm³ = 5 × 10⁻⁶ m³. Nuclear matter packs that spoon with 2.29412 × 10¹⁷ × 5 × 10⁻⁶ kg = 1.14706 × 10¹² kg — roughly a trillion kilograms. Earth weighs 5.972 × 10²⁴ kg, so one spoonful carries about 2 × 10⁻¹³ of the whole planet (the engine\'s exact value is 1.92073 × 10⁻¹³). Scoop the matter, weigh the world.' },
    { kind: 'example', title: 'Weighing the teaspoon', steps: [
      'Sol. The register density is ρ = 2.29412 × 10¹⁷ kg/m³ and the spoon holds V = 5 cm³ = 5 × 10⁻⁶ m³.',
      'Take mass = density × volume: m = 2.29412 × 10¹⁷ × 5 × 10⁻⁶ kg.',
      'So m = 11.4706 × 10¹¹ kg = 1.14706 × 10¹² kg — about a trillion kilograms in one teaspoon.',
      'Check the planet: Earth\'s mass is 5.972 × 10²⁴ kg, so the spoon carries 1.14706 × 10¹² ÷ 5.972 × 10²⁴ ≈ 1.92 × 10⁻¹³ of it — the pinned claim of about 2 × 10⁻¹³.',
      'Now compare stuff: the same mass as lead fills a cube 466 m on a side; as water, a cube a bit over a kilometre. The spoon beats lead by 2.02304 × 10¹³ and water by 2.29412 × 10¹⁴.',
    ], answer: 'm = 1.14706 × 10¹² kg — about 2 × 10⁻¹³ of Earth\'s mass; 2.02304 × 10¹³ times denser than lead, 2.29412 × 10¹⁴ times denser than water.' },
    { kind: 'para', text: 'The ratios deserve one slow read, because they are the register\'s most-quoted lines. Against lead — the densest everyday metal at 11340 kg/m³ — nuclear matter runs 2.02304 × 10¹³ times denser. Against water, it runs 2.29412 × 10¹⁴ times denser. Everyday words like heavy and dense simply run out of range here; only exponents can carry the weight. Keep the three numbers as a set: 2.29412 × 10¹⁷ kg/m³, the spoon at 1.14706 × 10¹² kg, the planet at 2 × 10⁻¹³.' },
    { kind: 'callout', tone: 'warn', title: 'The atom is not dense — the nucleus is', text: 'A common trap: reading 2.29412 × 10¹⁷ kg/m³ as the density of matter in bulk. It is not. An atom spans about 10⁻¹⁰ m and its nucleus a few fm, so the atom is 100,000 times wider and holds 10¹⁵ times the nucleus\'s volume — nearly all of it empty. Bulk densities (water at 1000, lead at 11340 kg/m³) are the nuclear density diluted by that emptiness. The register describes the speck, never the stadium around it.' },
    { kind: 'para', text: 'Why does the density stay flat while nuclei grow? Because the strong force is short-sighted in a useful way. It grips its nearest neighbours firmly and ignores distant ones, and it pushes back hard when nucleons crowd. So every nucleon ends up with the same number of touching neighbours — the same room, 7.23823 fm³ of it. Add nucleons and you add rooms; you never squeeze them smaller. That is a liquid\'s habit, not a gas\'s, and not a solid\'s either.' },
    { kind: 'para', text: 'This is where the chapter\'s two threads finally meet, and the doorway opens.' },

    { kind: 'heading', text: 'The Doorway: Where the First Pass Closes' },
    { kind: 'para', text: 'Step back and list the hard facts this lesson pinned. Fact one, geometry: every nucleus has the same density, 2.29412 × 10¹⁷ kg/m³, as if each were cut from the same cheese. Fact two, energy, from lesson 6.4: binding energy per nucleon rises to the roughly 8.5 MeV terrace near iron and nickel, then slides gently down toward uranium — one curve with two arms. Uniform stuff plus a shared energy terrace is a model staring at us: treat the nucleus as a drop of liquid.' },
    { kind: 'para', text: 'The liquid-drop model pictures the nucleus as a droplet of incompressible nuclear fluid. Constant density: verified today. Surface tension at the edge: the binding cost of the surface explains why small nuclei sit lower on the curve. A bulk energy that counts volume: the terrace itself. It will explain why heavy nuclei fission downhill (6.4\'s left arm) and why the curve peaks near nickel-62. Our survey\'s first pass ends at its door; the deep nuclear-physics book opens that door, with shell structure, spin, and the strong force\'s full account waiting inside.' },
    { kind: 'para', text: 'A coach\'s last word on the arc. You can now count a nucleus (6.1), price its binding (6.2), time its decay (6.3), split or fuse it on paper (6.4), and size it (6.5). Every exam number in this lesson — 3.6 fm for aluminium-27, 41.3626 fm for the 1911 bound, 0.986635 fm for the probe wave, 2.29412 × 10¹⁷ kg/m³ for the density — came from one small constant set, and you can rebuild each from scratch in under a minute. That is what knowing means here.' },
    { kind: 'callout', tone: 'exam', title: 'What JEE Main and NEET ask from this lesson', text: 'The Nuclei register leans on four moves from 6.5. One: radius reads — R = R0 × the cube root of A, with aluminium-27 giving exactly 3.6 fm the eternal favourite. Two: closest approach — r = k × 2Z/KE with k = 1.439964 MeV·fm; gold at 5.5 MeV is the classic. Three: density — 3u/(4πR0³) = 2.29412 × 10¹⁷ kg/m³ and its teaspoon consequences. Four: the probe — λ = ħc/E and the resolution verdict. Expect one direct plug-in and one why-question; both are steps, not surprises.' },
    { kind: 'terms', items: [
      { term: 'nuclear radius', def: 'The distance from a nucleus\'s centre to the edge where its charge and mass run out, as measured by a probe; a few femtometres for every known nuclide.' },
      { term: 'femtometre (fm)', def: '10⁻¹⁵ m — a quadrillionth of a metre. Nuclear radii live between 1.2 fm (A = 1 in the law) and 7.43659 fm (uranium-238).' },
      { term: 'upper bound (closest approach)', def: 'Rutherford\'s 1911 trick: the stop distance of a head-on alpha, r = k × 2Z/KE, caps how big the target can be without being hit. Gold at 5.5 MeV: 41.3626 fm.' },
      { term: 'probe wavelength', def: 'The wave size of the particle doing the looking, λ = ħc/E for fast electrons; a probe resolves only features larger than its wave.' },
      { term: 'radius law', def: 'R = R0 × the cube root of A with R0 = 1.2 fm — one line fitting every nucleus, making volume proportional to A.' },
      { term: 'nuclear density', def: 'ρ = 3u/(4πR0³) = 2.29412 × 10¹⁷ kg/m³ — the same for every nucleus, from helium to uranium; about 2.02304 × 10¹³ times denser than lead.' },
      { term: 'liquid-drop model', def: 'The doorway model: a nucleus as a droplet of incompressible nuclear fluid with constant density, surface tension, and a bulk binding-energy terrace.' },
      { term: 'R0', def: 'The radius-law constant, 1.2 fm — the sphere the law assigns to one nucleon\'s worth of mass number; the slope of the R-versus-cube-root-of-A line.' },
    ] },

    { kind: 'quiz', title: 'Check your grip on the sizes', items: [
      {
        q: 'Aluminium-27 has A = 27. Using the radius law with R0 = 1.2 fm, what is its radius?',
        options: [
          '1.2 fm, because every nucleus shares the same constant R0',
          '2.74731 fm, the carbon-12 row of the census',
          '3.6 fm, because the cube root of 27 is exactly 3',
          '4.59103 fm, the iron-56 row of the census',
          '7.10999 fm, the lead-208 row of the census',
        ],
        answer: 2,
        explain: 'The law gives R = 1.2 × the cube root of 27, and 27 is a perfect cube (3 × 3 × 3), so R = 1.2 × 3 = 3.6 fm exactly, with no rounding. The value 1.2 fm is only the constant R0 itself; 2.74731, 4.59103 and 7.10999 fm are the law\'s rows for A = 12, 56 and 208, each needing its own cube root rather than 27\'s.',
      },
      {
        q: 'The radius law makes R grow as the cube root of A. What does it predict for the densities of iron-56 and uranium-238?',
        options: [
          'Uranium is denser, because it holds far more nucleons',
          'They are equal — both come out 2.29412 × 10¹⁷ kg/m³',
          'Iron is denser, because its nucleons are packed tighter',
          'The densities differ, and the difference never cancels out',
          'Uranium is about 4.25 times denser than iron',
        ],
        answer: 1,
        explain: 'Cube the law: R³ = R0³A, so volume grows exactly in step with A while mass also grows with A — the A cancels and the density is A-independent at 2.29412 × 10¹⁷ kg/m³ for both nuclei. The factor 4.25 (which is 238/56) is the volume and mass ratio, not a density ratio, and nothing in the law lets iron pack its nucleons tighter than uranium does.',
      },
      {
        q: 'A 5.5 MeV alpha heads straight at a gold nucleus (Z = 79). The 1911 closest-approach bound is...',
        options: [
          '6.98238 fm, the true radius of gold',
          '16.7036 fm, the copper register',
          '29.5484 fm, the Geiger-Marsden register',
          '197.3269804 fm, the probe constant ħc',
          '41.3626 fm, from r = k × 158/5.5 with k = 1.439964 MeV·fm',
        ],
        answer: 4,
        explain: 'The bound is k × 2Z/KE = 1.439964 × (2 × 79)/5.5, the 1911 register 41.3626 fm — an upper bound, not the size. The true gold radius is 6.98238 fm (the bound overshoots it by 5.9244 times); 16.7036 fm belongs to 5 MeV on copper; 29.5484 fm to 7.7 MeV on gold; and ħc is a wave constant with units MeV·fm, not a distance to any nucleus.',
      },
      {
        q: 'Why does a 200 MeV electron resolve the nuclear edge while green light cannot?',
        options: [
          'Its wave, 0.986635 fm, is shorter than the nucleus, so it scatters off the edge',
          'Its electric charge attracts it to the nucleus, improving its aim',
          'It moves so fast that time dilation sharpens its vision',
          'Green light is absorbed by gold before it can report anything',
          'It carries more total energy than a light wave can ever carry',
        ],
        answer: 0,
        explain: 'Resolution is a wavelength story. The electron\'s probe wave at 200 MeV is ħc/E = 197.3269804/200 = 0.986635 fm, smaller than any nucleus, while green light\'s 500 nm wave is 5 × 10⁸ fm — about a hundred million times too long — so it steps over the target. Charge, speed and brightness never enter the verdict; absorption is beside the point, and the energy comparison misses the wave scale entirely.',
      },
      {
        q: 'A 5 cm³ teaspoon is filled with nuclear matter at 2.29412 × 10¹⁷ kg/m³. Its mass is about...',
        options: [
          '1.14706 × 10⁶ kg, a loaded truck\'s worth',
          '1.14706 × 10⁹ kg, a small hill\'s worth',
          '1.14706 × 10¹² kg, about 2 × 10⁻¹³ of Earth\'s mass',
          '2.29412 × 10¹⁷ kg, the density itself',
          '5.972 × 10²⁴ kg, the whole Earth\'s mass',
        ],
        answer: 2,
        explain: 'Mass = density × volume = 2.29412 × 10¹⁷ × 5 × 10⁻⁶ = 1.14706 × 10¹² kg, about a trillion kilograms — roughly 2 × 10⁻¹³ of Earth\'s 5.972 × 10²⁴ kg. The first two options are wrong powers of ten; the fourth confuses the density register with the spoon\'s mass; the fifth confuses the spoonful with the planet itself.',
      },
    ] },

    { kind: 'exercises', title: 'Exercise set: sizing the nucleus', sets: [
      { level: 'L1', questions: [
        {
          q: 'Why can an ordinary light microscope never photograph a nucleus? Give the arithmetic for green light at 500 nm against a 5 fm nucleus.',
          solution: [
            'Sol. A probe can only feel bumps about as big as its own wave, so compare the two lengths.',
            'Take green light: 500 nm = 5 × 10⁻⁷ m, and a mid-size nucleus: 5 fm = 5 × 10⁻¹⁵ m.',
            'So, the ratio is 5 × 10⁻⁷ ÷ 5 × 10⁻¹⁵ = 10⁸ — the light wave is a hundred million times too long.',
            'Check the consequence: a crest that wide spans whole atoms, so it cannot bend around a feature 10⁸ times smaller than itself; it simply steps over.',
            'Hence light photographs the atom\'s electron cloud but walks straight over the nucleus; a nuclear picture needs a fm-scale wave, like a 200 MeV electron\'s 0.986635 fm.',
          ],
          answer: 'Green light\'s 500 nm wave is 10⁸ times longer than a 5 fm nucleus, so no light microscope can resolve it — resolution needs a wave of fm size.',
        },
        {
          q: 'The radius law makes R grow only as the cube root of A. What does that mean for a nucleus\'s volume and its density as A increases?',
          solution: [
            'Sol. Cube the law R = R0 × the cube root of A to get R³ = R0³A.',
            'Take the volume: V = (4π/3)R³ = (4π/3)R0³A, so V grows in exact proportion to A.',
            'So, each added nucleon brings the same new room: (4π/3) × 1.728 = 7.23823 fm³ per nucleon.',
            'Now, write the density as mass over volume, A × u over (4π/3)R0³A: the A cancels, so the density never changes.',
            'Hence volume is proportional to A and every nucleus shares one density, 3u/(4πR0³) = 2.29412 × 10¹⁷ kg/m³.',
          ],
          answer: 'V grows in proportion to A (7.23823 fm³ per nucleon), so the density stays 2.29412 × 10¹⁷ kg/m³ for every A.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style (JEE Main pattern): Using R = R0 × the cube root of A with R0 = 1.2 fm, find the radius of aluminium-27 and say why this row is exact.',
          solution: [
            'Sol. The law wants the cube root of A, and 27 is a perfect cube: 3 × 3 × 3 = 27.',
            'Take the cube root: the cube root of 27 is exactly 3, no rounding anywhere.',
            'So, R = 1.2 × 3 = 3.6 fm exactly.',
            'Check a neighbour: carbon-12 needs the cube root of 12 ≈ 2.289 and gives 2.74731 fm, so only the perfect-cube row lands clean.',
            'Hence aluminium-27\'s radius is 3.6 fm — the exam\'s favourite because the cube root is exact.',
          ],
          answer: 'R(27) = 3.6 fm exactly, since the cube root of 27 is 3 and 1.2 × 3 = 3.6.',
        },
        {
          q: 'Lead-208 is the heaviest classic shell-closure nucleus. Compute its radius from the law and compare it with gold-197\'s 6.98238 fm.',
          solution: [
            'Sol. Apply the law: R = 1.2 × the cube root of 208.',
            'Take the cube root: the cube root of 208 ≈ 5.92499.',
            'So, R = 1.2 × 5.92499 ≈ 7.10999 fm, the pinned register for lead-208.',
            'Check against gold: 7.10999 ÷ 6.98238 ≈ 1.018 — lead is only about 2 percent wider despite 11 more nucleons.',
            'Hence R(208) = 7.10999 fm; the cube root flattens the growth so much that 208 nucleons buy just 5.91 fm more radius than hydrogen\'s 1.2 fm.',
          ],
          answer: 'R(208) = 7.10999 fm, about 2 percent wider than gold-197\'s 6.98238 fm.',
        },
        {
          q: 'Uranium-238 carries the largest A on the census table. Find its radius and the total growth factor from hydrogen-1.',
          solution: [
            'Sol. Apply the law: R = 1.2 × the cube root of 238.',
            'Take the cube root: the cube root of 238 ≈ 6.19715.',
            'So, R = 1.2 × 6.19715 ≈ 7.43659 fm, the register value for uranium-238.',
            'Check the growth factor: 7.43659 ÷ 1.2 = 6.197 — the radius grew 6.2-fold while A grew 238-fold.',
            'Hence heavy nuclei are big, not huge: 238 nucleons stretch the radius to just 7.43659 fm.',
          ],
          answer: 'R(238) = 7.43659 fm; the radius grows only 6.197 times from hydrogen-1 while A grows 238 times.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (JEE Main pattern): A 5.5 MeV alpha particle heads straight at a gold nucleus (Z = 79). Find the closest-approach distance — Rutherford\'s 1911 upper bound on the nuclear size.',
          solution: [
            'Sol. At the stop point all kinetic energy has become electric potential energy, so KE = k × 2Z/r.',
            'Take the constants: k = 1.439964 MeV·fm and the charge product 2Z = 2 × 79 = 158.',
            'So, r = k × 2Z ÷ KE, which evaluates to the 1911 register 41.3626 fm for a 5.5 MeV alpha on gold.',
            'Check the meaning: gold\'s true radius is 6.98238 fm, so the bound overshoots by 5.9244 times — it caps the size, it does not measure it.',
            'Hence the alpha stops at 41.3626 fm and the nucleus must be smaller still.',
          ],
          answer: 'r = 41.3626 fm (the 1911 upper bound; the true gold radius is 6.98238 fm).',
          figures: [{ caption: 'The head-on stop, to scale: the alpha spends all 5.5 MeV at 41.3626 fm from gold\'s centre, far outside the true 6.98238 fm edge.', svg: m6EfigS1 }],
        },
        {
          q: 'The 1909 Geiger-Marsden foils were also struck by faster alphas: 7.7 MeV on gold. Compute that register\'s closest approach and compare it with the 5.5 MeV bound.',
          solution: [
            'Sol. The same energy bookkeeping applies: r = k × 2Z ÷ KE with k = 1.439964 MeV·fm and 2Z = 158.',
            'Take the faster alpha: KE = 7.7 MeV, so the stop point shrinks in inverse proportion to the energy.',
            'So, the register evaluates to 29.5484 fm for the 7.7 MeV alpha on gold.',
            'Check the proportion: 41.3626 ÷ 29.5484 ≈ 1.4, matching 7.7 ÷ 5.5 ≈ 1.4 — more energy climbs further up the hill.',
            'Hence the Geiger-Marsden register is 29.5484 fm — closer than 1911\'s bound, yet still about 4.2 times the true 6.98238 fm edge.',
          ],
          answer: 'r = 29.5484 fm at 7.7 MeV (1.4 times closer than the 5.5 MeV bound, in inverse proportion to the energy).',
        },
        {
          q: 'exam-style (NEET pattern): A 5 MeV alpha heads straight at copper (Z = 29). Find the closest-approach distance and compare it with copper-63\'s true radius of 4.77487 fm.',
          solution: [
            'Sol. Energy conservation again: r = k × 2Z ÷ KE.',
            'Take copper\'s charge product: 2Z = 2 × 29 = 58, so k × 2Z = 1.439964 × 58 = 83.517912 MeV·fm.',
            'So, r = 83.517912 ÷ 5 = 16.7035824 fm, which rounds to the register 16.7036 fm.',
            'Check the size gap: 16.7036 ÷ 4.77487 ≈ 3.5 — even for mid-weight copper the bound misses the true radius by three and a half times.',
            'Hence the alpha stops at 16.7036 fm, an honest ceiling but no tape measure.',
          ],
          answer: 'r = 16.7036 fm (about 3.5 times the true Cu-63 radius of 4.77487 fm).',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A 200 MeV electron is fired at gold. Find its probe wavelength and decide whether it resolves the nucleus.',
          solution: [
            'Sol. For a fast electron the probe wavelength is the register λ = ħc ÷ E with ħc = 197.3269804 MeV·fm.',
            'Take the energy: E = 200 MeV.',
            'So, λ = 197.3269804 ÷ 200 = 0.9866349 fm — the register prints 0.986635 fm.',
            'Check the verdict: 0.986635 fm is under 1 fm and about 7 times shorter than gold\'s 6.98238 fm radius, so the wave fits inside the target.',
            'Hence the 200 MeV electron resolves the nucleus: its scattering angles map the edge and the charge inside.',
          ],
          answer: 'λ = 0.986635 fm — under 1 fm and about 7 times shorter than gold\'s radius, so it resolves the nucleus.',
          figures: [{ caption: 'The probe that fits: a 0.986635 fm electron wave against a 6.98238 fm gold nucleus — the wave is the smaller ruler, so the edge shows.', svg: m6EfigS2 }],
        },
        {
          q: 'Stanford\'s later runs pushed electrons to 500 MeV. Compute that probe\'s wavelength and state what extra detail it buys over the 200 MeV wave.',
          solution: [
            'Sol. The same register applies: λ = ħc ÷ E = 197.3269804 ÷ E.',
            'Take the higher energy: E = 500 MeV.',
            'So, λ = 197.3269804 ÷ 500 = 0.3946539608 fm — the register prints 0.394654 fm.',
            'Check the gain: 0.986635 ÷ 0.394654 = 2.5 — the 2.5 times higher energy bought a 2.5 times finer wave.',
            'Hence the 500 MeV wave (0.394654 fm) sketches charge structure well inside the edge, not just the boundary itself.',
          ],
          answer: 'λ = 0.394654 fm — 2.5 times finer than the 200 MeV wave, enough to probe the charge inside the edge.',
        },
        {
          q: 'Explain, with numbers, why the 200 MeV electron probe succeeds where green light fails, even though both are waves.',
          solution: [
            'Sol. Resolution is set by wave length compared with target size, so put both waves on the fm scale.',
            'Take the electron: λ = 197.3269804 ÷ 200 = 0.986635 fm.',
            'Take green light: 500 nm = 5 × 10⁻⁷ m = 5 × 10⁸ fm.',
            'So, the light wave is 5 × 10⁸ ÷ 0.986635 ≈ 5.07 × 10⁸ times longer than the electron wave.',
            'Check both against gold\'s 6.98238 fm: the electron wave is about 7 times shorter (it resolves); the light wave is about 7 × 10⁷ times longer (it steps over).',
            'Hence only the electron\'s fm-scale wave can carry an image of the nuclear edge.',
          ],
          answer: 'Green light\'s wave is about 5.07 × 10⁸ times longer than the 0.986635 fm electron wave and 10⁸ times longer than the nucleus — so only the electron resolves.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main pattern): Nuclear matter has density 2.29412 × 10¹⁷ kg/m³. Find the mass of a 5 cm³ teaspoon of it, and express it as a fraction of Earth\'s mass (5.972 × 10²⁴ kg).',
          solution: [
            'Sol. Mass = density × volume, so first convert the spoon: 5 cm³ = 5 × 10⁻⁶ m³.',
            'Take the register density: ρ = 2.29412 × 10¹⁷ kg/m³.',
            'So, m = 2.29412 × 10¹⁷ × 5 × 10⁻⁶ = 11.4706 × 10¹¹ = 1.14706 × 10¹² kg.',
            'Check against the planet: 1.14706 × 10¹² ÷ 5.972 × 10²⁴ ≈ 1.92 × 10⁻¹³ — the pinned claim of about 2 × 10⁻¹³ of Earth\'s mass.',
            'Hence one teaspoon of nuclear matter weighs about a trillion kilograms.',
          ],
          answer: 'm = 1.14706 × 10¹² kg — about 1.92 × 10⁻¹³ (roughly 2 × 10⁻¹³) of Earth\'s mass.',
          figures: [{ caption: 'One spoonful, two rulers: the teaspoon holds 1.14706 × 10¹² kg — the mass of a lead cube 466 m on a side, or a water cube just over a kilometre.', svg: m6EfigS3 }],
        },
        {
          q: 'exam-style (board pattern): Use the radius law to show that the volumes of iron-56 (R = 4.59103 fm) and uranium-238 (R = 7.43659 fm) are in the ratio 56 : 238, and conclude about their densities.',
          solution: [
            'Sol. Cube the two radii: R³ = R0³A, so the ratio of volumes must equal the ratio of A values.',
            'Take iron-56: V = (4π/3) × 4.59103³ = 405.3409 fm³.',
            'Take uranium-238: V = (4π/3) × 7.43659³ = 1722.6986 fm³.',
            'So, V(238) ÷ V(56) = 1722.6986 ÷ 405.3409 = 4.25 = 238 ÷ 56 — the volumes track the mass numbers exactly.',
            'Now, density = mass ÷ volume: 56 u over 405.3409 fm³ and 238 u over 1722.6986 fm³ both give 2.29412 × 10¹⁷ kg/m³, the A-independent register.',
            'Hence the identity holds exactly, and one density serves every nucleus.',
          ],
          answer: 'V(56) = 405.3409 fm³ and V(238) = 1722.6986 fm³, ratio exactly 238/56 = 4.25; both densities are 2.29412 × 10¹⁷ kg/m³.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Starting from the radius law, derive the nuclear density formula ρ = 3u/(4πR0³) and verify the register value.',
          solution: [
            'Sol. A nucleus of mass number A holds A nucleons, so its mass is M = A × u.',
            'Take the law\'s volume: R³ = R0³A, so V = (4π/3)R0³A.',
            'So, ρ = M ÷ V = A × u ÷ ((4π/3)R0³A) = 3u/(4πR0³) — the A cancels, which is the whole theorem.',
            'Now, insert the constants: the numerator is 3 × 1.66053906660 × 10⁻²⁷ kg; the denominator is 4π × 1.728 × 10⁻⁴⁵ m³ = 2.1714688 × 10⁻⁴⁴ m³.',
            'Hence ρ = 4.9816171998 × 10⁻²⁷ ÷ 2.1714688 × 10⁻⁴⁴ = 2.29412 × 10¹⁷ kg/m³, the pinned register — and since no A survives, it holds for every nucleus.',
          ],
          answer: 'ρ = 3u/(4πR0³) = 2.29412 × 10¹⁷ kg/m³, independent of A — one density for every nucleus.',
        },
        {
          q: 'Research question: Rutherford\'s 1911 bound on gold was 41.3626 fm, while the true radius is 6.98238 fm — a 5.9244 times miss. Explain why the bound could not do better, and what had to change for the true size to emerge.',
          solution: [
            'Sol. The bound\'s ceiling is set by the alpha\'s energy: r = k × 2Z ÷ KE, so shrinking r demands growing KE.',
            'Take the register: even the faster 7.7 MeV Geiger-Marsden alphas stop at 29.5484 fm — closer, but still about 4.2 times the true 6.98238 fm radius.',
            'So, no alpha beam of that era could push the ceiling below roughly 10 fm: the bound saturates far above the truth it wants to touch.',
            'But a bound still earns its keep: it killed the spread-charge atom and fixed the scale — a pit of at most a few tens of fm, one hundred thousandth of the atom.',
            'Check what changed: resolution needs a small wave, and only de Broglie\'s matter waves supply one — a 200 MeV electron\'s 0.986635 fm wave finally touched the edge (Hofstadter, Nobel 1961).',
            'Hence bounds map what is impossible; only wave probes measure what is real — 1911 capped the size, the electron measured it.',
          ],
          answer: 'The alpha bound saturates near 29.5484 fm (still about 4.2 times gold\'s true 6.98238 fm); measuring the size needed a fm-scale wave — Hofstadter\'s 0.986635 fm electron probe.',
        },
      ] },
    ] },
  ],
}
export { lessonMod6E }

export const chapter6: Chapter = {
  number: 6,
  slug: 'nucleus-first-pass',
  title: 'The Nucleus at First Pass',
  summary:
    'The nuclear size, density and binding-energy arithmetic; the mass defect ledger; radioactivity\u2019s law with the half-life craft and the dating register; and fission and fusion previewed with their energy honesty \u2014 the nuclear book\u2019s doorway.',
  status: 'complete',
  lessons: [lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E],
}


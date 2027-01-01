import type { Lesson, Block } from '../../../src/data/library/types'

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

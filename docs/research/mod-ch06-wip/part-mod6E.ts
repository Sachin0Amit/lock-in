import type { Lesson } from '../../../src/data/library/types'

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

import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT A — lesson 4.1 "Production Register" (id mod-production-register,
 * export lessonMod4A). EXAM-GAP LANE RUN 52 whole-chapter swarm,
 * modern-physics ch.4 'X-Rays and the Compton Craft', part file for the
 * orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (116/116 GREEN, run BEFORE any prose) — the engine
 * wins over prose. The SEAT A pinned register: the Duane-Hunt edge
 * λ_min(50 kV) = 24.80 pm (engine 24.796840) and the S1 register
 * (87 kV → 14.25 pm, 100 kV → 12.40 pm, 17.5 kV → 70.85 pm); the
 * photon-split ledger λ(pm) = 1239.84/E(keV): 20 keV → 61.99 pm,
 * 15 keV → 82.66 pm, 10 keV → 123.98 pm, 17.48 keV (Mo Kα) → 70.93 pm;
 * the intensity law I ∝ Z·i·V² and the efficiency law f = 10⁻⁹·Z·V:
 * tungsten at 100 kV → 0.0074 (0.74%), at 87 kV → 0.006438, molybdenum
 * at 50 kV → 0.0021; the power ledgers: 87 kV × 100 mA → 8700 W beam →
 * 56 W X-rays + 8643.99 W heat, 60 kV × 5 mA → 300 W beam → 1.33 W
 * X-rays + 298.67 W heat (and the 40 kJ beam at 100 kV → 0.296 kJ +
 * 39.704 kJ exposure split); the rotating anode: 15 cm track at
 * 3000 rpm → 23.56 m/s, at 9000 rpm → 70.69 m/s; the L6 flux estimate
 * 1.332 W ÷ (50 × 10³ × 1.602 × 10⁻¹⁹ J) → 1.66 × 10¹³ photons/s.
 * The 50 kV molybdenum spectrum read: cutoff 24.80 pm, Mo Kα 17.48 keV
 * = 70.93 pm riding the continuum, K lines only above the K-shell
 * threshold V > 17.5 kV, the soft end with no sharp limit.
 * Constants: hc = 1239.84 keV·pm (CODATA-2018 1239.841984 eV·nm),
 * e = 1.602176634 × 10⁻¹⁹ C.
 *
 * Quiz key [0,4,4,1,2] (probed FREE against the live shipped library;
 * pairwise Hamming ≥ 3 book-wide). Prerequisites: mod-einsteins-equation,
 * mod-the-series-census. Sources: codata-2018, coolidge-1913,
 * jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the OpenStax/Coolidge ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the BOOK_FORMAT vivid table)          */
/* ------------------------------------------------------------------ */
const m4Apal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / warning / the heat that must be carried
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m4Afont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Ar = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4A SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m4Asvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Atxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Apal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m4Apal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Ar(x)}" y="${m4Ar(y)}" font-family="${m4Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m4Ar(x)}" y="${m4Ar(y)}" font-family="${m4Afont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Aline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Apal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Ar(x1)}" y1="${m4Ar(y1)}" x2="${m4Ar(x2)}" y2="${m4Ar(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Adot = (x: number, y: number, color = m4Apal.ink, r = 3.5): string =>
  `<circle cx="${m4Ar(x)}" cy="${m4Ar(y)}" r="${r}" fill="${color}"/>`

const m4Acircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Ar(cx)}" cy="${m4Ar(cy)}" r="${m4Ar(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Arect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m4Ar(x)}" y="${m4Ar(y)}" width="${m4Ar(w)}" height="${m4Ar(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m4Abar = (x: number, y: number, w: number, h: number, fill: string): string =>
  `<rect x="${m4Ar(x)}" y="${m4Ar(y)}" width="${m4Ar(w)}" height="${m4Ar(h)}" fill="${fill}"/>`

const m4Apoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Aarrow = (x1: number, y1: number, x2: number, y2: number, color = m4Apal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Aline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Ar(x2)},${m4Ar(y2)} ${m4Ar(bx + px * 4.5)},${m4Ar(by + py * 4.5)} ${m4Ar(bx - px * 4.5)},${m4Ar(by - py * 4.5)}" fill="${color}"/>`
}

/* a wave trail along an ARBITRARY segment (photon = wave packet) */
const m4Awave = (x1: number, y1: number, x2: number, y2: number, amp: number, cycles: number, color: string, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const px = -dy / len, py = dx / len
  const n = Math.max(24, Math.round(cycles * 12))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const off = amp * Math.sin((2 * Math.PI * cycles * i) / n)
    pts.push(`${m4Ar(x1 + dx * t + px * off)},${m4Ar(y1 + dy * t + py * off)}`)
  }
  return m4Apoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* m4A body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the 50 kV molybdenum spectrum: continuum + needles */
const m4AFigSpec = (): string => {
  const p: string[] = []
  // axes
  p.push(m4Aarrow(70, 320, 842, 320, m4Apal.ink, 2.2))
  p.push(m4Aarrow(70, 320, 70, 46, m4Apal.ink, 2.2))
  p.push(m4Atxt(82, 62, 'X-ray intensity', 11.5, m4Apal.ink, 'start', '700'))
  p.push(m4Atxt(838, 346, 'wavelength λ (pm) →', 11.5, m4Apal.ink, 'end', '700'))
  // the cutoff cliff at λ_min = 24.80 pm
  p.push(m4Aline(229, 320, 229, 120, m4Apal.teal, 1.6, '5 4'))
  p.push(m4Atxt(229, 108, 'the single-step stop', 10.5, m4Apal.teal, 'middle', '700'))
  p.push(m4Atxt(229, 344, '24.80 pm', 11, m4Apal.orange, 'middle', '700'))
  p.push(m4Atxt(229, 360, '(λ_min, the cutoff)', 10, m4Apal.teal, 'middle'))
  // the bremsstrahlung continuum
  p.push(m4Apoly(['229,318', '252,178', '300,104', '360,90', '430,106', '520,134', '620,166', '720,198', '830,230'], m4Apal.greenInk, 2.6))
  p.push(m4Atxt(324, 66, 'bremsstrahlung — the braking continuum', 11, m4Apal.tealInk, 'middle', '700'))
  // Kβ needle (unnumbered — its register is lesson 4.3's)
  p.push(m4Apoly(['449,110', '455,50', '461,112'], m4Apal.amber, 2.2))
  p.push(m4Atxt(455, 40, 'Kβ', 11, m4Apal.amber, 'middle', '700'))
  // Kα needle at 70.93 pm (17.48 keV)
  p.push(m4Apoly(['500,124', '506,32', '512,126'], m4Apal.orange, 2.6))
  p.push(m4Atxt(520, 26, 'Kα — 17.48 keV → 70.93 pm', 11, m4Apal.orange, 'start', '700'))
  p.push(m4Atxt(645, 60, 'the characteristic needles — vacancy lines,', 10.5, m4Apal.amber, 'middle'))
  p.push(m4Atxt(645, 74, 'fixed by the target element', 10.5, m4Apal.amber, 'middle'))
  // the soft end: no sharp limit
  p.push(m4Aarrow(640, 292, 830, 292, m4Apal.teal, 2, '6 4'))
  p.push(m4Atxt(735, 280, 'the soft end: no sharp limit', 11, m4Apal.teal, 'middle', '700'))
  // threshold note
  p.push(m4Atxt(450, 386, 'the needles exist only above the K-shell threshold: Mo needs V > 17.5 kV', 10.5, m4Apal.mid, 'middle'))
  return m4Asvg(860, 400, 'The 50 kV molybdenum-target X-ray spectrum: a bremsstrahlung continuum rising from the 24.80 pm cutoff, carrying the K-alpha spike at 70.93 pm (17.48 keV) and a smaller K-beta needle, fading to the right with no sharp soft limit', p)
}

/* body figure 2 — the tube cross-section: filament to focal spot */
const m4AFigTube = (): string => {
  const p: string[] = []
  // the evacuated envelope
  p.push(m4Arect(130, 64, 600, 252, 'none', m4Apal.teal, 2.4, 110))
  p.push(m4Atxt(430, 50, 'evacuated glass envelope (high vacuum)', 12, m4Apal.tealInk, 'middle', '700'))
  p.push(m4Atxt(430, 90, 'the electron runway — air would stop the beam in millimetres', 10.5, m4Apal.teal, 'middle'))
  // cathode stem, focusing cup, filament
  p.push(m4Aline(36, 196, 148, 196, m4Apal.teal, 3))
  p.push(m4Apoly(['176,152', '160,166', '152,196', '160,226', '176,240'], m4Apal.greenInk, 2.6))
  p.push(m4Atxt(162, 264, 'focusing cup', 10.5, m4Apal.greenInk, 'middle'))
  p.push(m4Apoly(['180,196', '186,187', '192,205', '198,187', '204,205', '210,196'], m4Apal.amber, 2.4))
  p.push(m4Atxt(196, 138, 'filament (cathode)', 11, m4Apal.amber, 'middle', '700'))
  // the electron beam converging on the focal spot
  p.push(m4Aarrow(222, 186, 618, 220, m4Apal.green, 2.2))
  p.push(m4Aarrow(222, 196, 618, 226, m4Apal.green, 2.2))
  p.push(m4Aarrow(222, 206, 618, 232, m4Apal.green, 2.2))
  p.push(m4Atxt(420, 170, 'electron beam', 11.5, m4Apal.tealInk, 'middle', '700'))
  // the slanted anode target face
  p.push(m4Apoly(['610,96', '640,96', '686,352', '656,352', '610,96'], m4Apal.panel2))
  p.push(m4Aline(625, 96, 671, 352, m4Apal.amber, 3))
  p.push(m4Aline(676, 130, 734, 122, m4Apal.amber, 1.4))
  p.push(m4Atxt(740, 122, 'anode (target)', 11.5, m4Apal.amber, 'start', '700'))
  // the focal spot
  p.push(m4Adot(643, 196, m4Apal.orange, 5.5))
  p.push(m4Aline(652, 186, 647, 192, m4Apal.orange, 1.4))
  p.push(m4Atxt(660, 182, 'focal spot', 11, m4Apal.orange, 'start', '700'))
  // X-rays out through the window side
  p.push(m4Aarrow(650, 206, 800, 252, m4Apal.amber, 2.2))
  p.push(m4Aarrow(652, 212, 812, 286, m4Apal.amber, 2.2))
  p.push(m4Aarrow(648, 200, 778, 228, m4Apal.amber, 2.2))
  p.push(m4Atxt(796, 312, 'X-rays out', 11.5, m4Apal.amber, 'start', '700'))
  // cooling + high tension
  p.push(m4Aline(668, 340, 700, 368, m4Apal.red, 1.8))
  p.push(m4Aline(660, 348, 686, 376, m4Apal.red, 1.8))
  p.push(m4Aline(676, 332, 712, 356, m4Apal.red, 1.8))
  p.push(m4Atxt(540, 388, 'cooling: oil bath, fins — or the spinning disc', 10.5, m4Apal.red, 'middle'))
  p.push(m4Atxt(430, 338, 'high tension: tens of kV, cathode → anode (the hardness dial)', 11, m4Apal.mid, 'middle'))
  return m4Asvg(860, 400, 'Coolidge tube cross-section: heated filament and focusing cup inside an evacuated glass envelope, electron beam flying to the slanted anode target face, focal spot emitting X-rays, cooling paths and the high-tension supply labelled', p)
}

/* body figure 3 — the 87 kV × 100 mA heat ledger, drawn to one scale */
const m4AFigHeat = (): string => {
  const p: string[] = []
  p.push(m4Atxt(430, 26, 'THE 87 kV × 100 mA POWER LEDGER (TUNGSTEN TARGET, Z = 74)', 12.5, m4Apal.tealInk, 'middle', '700'))
  // beam bar: 8700 W → 700 px
  p.push(m4Abar(80, 54, 700, 48, m4Apal.amber))
  p.push(m4Atxt(430, 84, 'beam power: 8700 W — 87 kV × 100 mA', 13, m4Apal.white, 'middle', '700', false))
  // X-ray sliver: 56 W → 4.5 px
  p.push(m4Abar(80, 132, 5, 48, m4Apal.orange))
  p.push(m4Aline(85, 156, 150, 156, m4Apal.amber, 1.4))
  p.push(m4Atxt(158, 160, 'X-rays: 56 W — 0.64% of the beam (f = 0.006438)', 11.5, m4Apal.orange, 'start', '700'))
  // heat bar: 8643.99 W → 695 px
  p.push(m4Abar(80, 210, 695, 48, m4Apal.red))
  p.push(m4Atxt(427, 240, 'heat: 8643.99 W — the rest of the beam', 13, m4Apal.white, 'middle', '700', false))
  p.push(m4Atxt(430, 288, 'f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 87 000 = 0.006438 — the tube is a heater that leaks light', 11, m4Apal.mid, 'middle'))
  return m4Asvg(860, 300, 'The 87 kV 100 mA power ledger drawn to one scale: the 8700 W beam bar, a 56 W X-ray sliver of 0.64 percent, and the 8643.99 W heat bar that is the rest of the beam', p)
}

/* body figure 4 — the photon-split cascade of one 50 keV electron */
const m4AFigCascade = (): string => {
  const p: string[] = []
  // the electron in
  p.push(m4Aarrow(30, 190, 110, 190, m4Apal.green, 2.6))
  p.push(m4Atxt(105, 210, 'one 50 keV electron in', 11.5, m4Apal.greenInk, 'start', '700'))
  // the stopping zig-zag
  p.push(m4Apoly(['110,190', '210,148', '300,224', '390,158', '480,214', '570,168', '660,204', '745,188'], m4Apal.teal, 2.2))
  p.push(m4Adot(745, 188, m4Apal.teal, 4.5))
  p.push(m4Atxt(745, 232, 'the stop: the last 5 keV drains as soft crumbs', 10.5, m4Apal.teal, 'end'))
  // photon 1: 20 keV → 61.99 pm
  p.push(m4Awave(218, 138, 336, 78, 8, 5, m4Apal.orange, 2.2))
  p.push(m4Aarrow(336, 78, 368, 62, m4Apal.orange, 2.2))
  p.push(m4Atxt(374, 58, '20 keV → 61.99 pm', 11.5, m4Apal.orange, 'start', '700'))
  // photon 2: 15 keV → 82.66 pm
  p.push(m4Awave(398, 148, 516, 88, 8, 5, m4Apal.amber, 2.2))
  p.push(m4Aarrow(516, 88, 548, 72, m4Apal.amber, 2.2))
  p.push(m4Atxt(554, 68, '15 keV → 82.66 pm', 11.5, m4Apal.amber, 'start', '700'))
  // photon 3: 10 keV → 123.98 pm
  p.push(m4Awave(578, 158, 676, 102, 8, 5, m4Apal.teal, 2.2))
  p.push(m4Aarrow(676, 102, 706, 88, m4Apal.teal, 2.2))
  p.push(m4Atxt(712, 84, '10 keV → 123.98 pm', 11.5, m4Apal.tealInk, 'start', '700'))
  // the conversion chip + the ensemble note
  p.push(m4Arect(300, 300, 260, 30, m4Apal.panel, m4Apal.sep, 1.6))
  p.push(m4Atxt(430, 320, 'λ = hc/E,  hc = 1239.84 keV·pm', 11.5, m4Apal.tealInk, 'middle', '700'))
  p.push(m4Atxt(430, 358, 'one stopping, one photon — a trillion different stoppings paint the continuum', 10.5, m4Apal.mid, 'middle'))
  return m4Asvg(860, 380, 'The photon-split cascade: one 50 keV electron zig-zags to a stop shedding 20, 15 and 10 keV photons of wavelengths 61.99, 82.66 and 123.98 pm, with the last 5 keV draining as soft crumbs', p)
}

/* ------------------------------------------------------------------ */
/* m4A solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the 40 kJ exposure split at W/100 kV (0.74%) */
const m4ASolEff = (): string => {
  const p: string[] = []
  p.push(m4Abar(28, 16, 380, 30, m4Apal.amber))
  p.push(m4Atxt(218, 36, 'beam: 40 kJ', 12, m4Apal.white, 'middle', '700'))
  p.push(m4Abar(28, 74, 3, 30, m4Apal.orange))
  p.push(m4Aline(31, 89, 84, 89, m4Apal.amber, 1.4))
  p.push(m4Atxt(90, 93, 'X-rays: 0.296 kJ (0.74%)', 11, m4Apal.orange, 'start', '700'))
  p.push(m4Abar(28, 132, 377, 30, m4Apal.red))
  p.push(m4Atxt(216, 152, 'heat: 39.704 kJ', 12, m4Apal.white, 'middle', '700'))
  p.push(m4Atxt(220, 182, 'one scale for all three bars: 0.74% became light', 10.5, m4Apal.mid, 'middle'))
  return m4Asvg(440, 190, 'The 40 kJ beam split drawn to one scale: a 0.296 kJ X-ray sliver of 0.74 percent beside the 39.704 kJ heat bar', p)
}

/* solution figure — the three-photon cascade with its λ reads */
const m4ASolCascade = (): string => {
  const p: string[] = []
  p.push(m4Aarrow(16, 110, 60, 110, m4Apal.green, 2.4))
  p.push(m4Apoly(['60,110', '130,80', '200,124', '270,78', '340,112', '400,92'], m4Apal.teal, 2))
  p.push(m4Aarrow(130, 80, 168, 40, m4Apal.orange, 2))
  p.push(m4Atxt(174, 36, '20 keV · 61.99 pm', 10.5, m4Apal.orange, 'start', '700'))
  p.push(m4Aarrow(270, 78, 308, 38, m4Apal.amber, 2))
  p.push(m4Atxt(314, 34, '15 keV · 82.66 pm', 10.5, m4Apal.amber, 'start', '700'))
  p.push(m4Aarrow(400, 92, 438, 52, m4Apal.teal, 2))
  p.push(m4Atxt(444, 48, '10 keV · 123.98 pm', 10.5, m4Apal.tealInk, 'start', '700'))
  p.push(m4Atxt(300, 170, 'one 50 keV electron, three stopping photons', 10.5, m4Apal.teal, 'middle'))
  return m4Asvg(600, 190, 'The cascade solution map: a 50 keV electron sheds 20, 15 and 10 keV photons of 61.99, 82.66 and 123.98 pm', p)
}

/* solution figure — the 60 kV × 5 mA ledger, drawn to one scale */
const m4ASolLedger = (): string => {
  const p: string[] = []
  p.push(m4Abar(28, 20, 400, 32, m4Apal.amber))
  p.push(m4Atxt(228, 42, 'beam: 300 W (60 kV × 5 mA)', 12, m4Apal.white, 'middle', '700'))
  p.push(m4Abar(28, 84, 2, 32, m4Apal.orange))
  p.push(m4Aline(30, 100, 86, 100, m4Apal.amber, 1.4))
  p.push(m4Atxt(92, 104, 'X-rays: 1.33 W (0.444%)', 11, m4Apal.orange, 'start', '700'))
  p.push(m4Abar(28, 140, 399, 32, m4Apal.red))
  p.push(m4Atxt(227, 162, 'heat: 298.67 W', 12, m4Apal.white, 'middle', '700'))
  p.push(m4Atxt(228, 186, 'one scale: the light is a 1.33 W leak in a 300 W heater', 10.5, m4Apal.mid, 'middle'))
  return m4Asvg(480, 190, 'The 60 kV 5 mA ledger drawn to one scale: the 300 W beam bar, a 1.33 W X-ray sliver of 0.444 percent, and the 298.67 W heat bar', p)
}

/* solution figure — the rotating anode track speed register */
const m4ASolTrack = (): string => {
  const p: string[] = []
  p.push(m4Acircle(140, 104, 64, m4Apal.teal, 2.4))
  p.push(m4Acircle(140, 104, 9, m4Apal.amber, 2, m4Apal.amber))
  p.push(m4Aline(140, 40, 140, 168, m4Apal.grid, 1.4, '4 4'))
  p.push(m4Atxt(140, 190, 'track diameter 15 cm', 10.5, m4Apal.mid, 'middle'))
  p.push(m4Adot(140, 40, m4Apal.orange, 5))
  p.push(m4Aarrow(250, 8, 148, 36, m4Apal.green, 2.2))
  p.push(m4Atxt(258, 12, 'beam', 11, m4Apal.greenInk, 'start'))
  p.push(m4Aarrow(152, 26, 268, 26, m4Apal.orange, 2.4))
  p.push(m4Atxt(274, 30, '3000 rpm → 23.56 m/s', 11, m4Apal.orange, 'start', '700'))
  p.push(m4Aarrow(152, 10, 296, 10, m4Apal.amber, 2.2, '6 4'))
  p.push(m4Atxt(302, 14, '9000 rpm → 70.69 m/s', 11, m4Apal.amber, 'start', '700'))
  return m4Asvg(600, 200, 'The rotating anode register: a 15 cm track disc with the beam striking a fixed focal spot, track speed 23.56 m/s at 3000 rpm and 70.69 m/s at 9000 rpm', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonMod4A: Lesson = {
  id: 'mod-production-register',
  number: '4.1',
  title: 'Production Register',
  concepts: [
    'bremsstrahlung continuum',
    'characteristic lines Kα and Kβ',
    'the Coolidge tube anatomy',
    'efficiency law f = 10⁻⁹·Z·V',
    'the rotating anode',
    'the photon-split cascade',
    'the Duane-Hunt cutoff λ_min',
    'the power ledger V·i',
  ],
  objectives: [
    'name the two production mechanisms — bremsstrahlung continuum and characteristic lines — and point to each on a real 50 kV molybdenum spectrum',
    'label every part of a Coolidge tube — filament, focusing cup, evacuated envelope, anode, focal spot — and state the job of each in one clause',
    'run the intensity law I ∝ Z·i·V² and the efficiency law f = 10⁻⁹·Z·V to split any beam power into X-rays and heat (8700 W → 56 W + 8643.99 W)',
    'explain the rotating anode: compute the 23.56 m/s track speed at 3000 rpm on a 15 cm track and say why spreading the heat beats conducting it',
    'follow one 50 keV electron through its stopping cascade and convert each fraction-photon to a wavelength (61.99, 82.66, 123.98 pm)',
    'read a full spectrum: the 24.80 pm cutoff at 50 kV, the 70.93 pm Kα spike riding the continuum, and the unbounded soft end',
  ],
  prerequisites: ['mod-einsteins-equation', 'mod-the-series-census'],
  sources: ['codata-2018', 'coolidge-1913', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Chapter 3 read light that atoms emit; this chapter reads light that electrons emit when a machine makes them stop. An X-ray tube is the simplest idea in experimental physics — boil electrons off a filament, accelerate them across a high voltage, slam them into a metal target — yet what comes out of that collision is two kinds of light at once, layered on one spectrum: a smooth continuum called bremsstrahlung, and a handful of sharp spikes called characteristic lines. This lesson is the production register: the two mechanisms, the machine that runs them, and the brutal power ledger that decides what the tube can survive." },
    { kind: 'para', text: "The road runs in six stations. First, one spectrum — a 50 kV molybdenum-target read — dissected into its two mechanisms. Second, the tube itself, part by part: filament, focusing cup, evacuated envelope, anode, focal spot. Third, the intensity and efficiency ledger, I ∝ Z·i·V² and f = 10⁻⁹·Z·V, with real stations totted up: 8700 watts in at 87 kV, 56 watts out as X-rays, 8643.99 watts to carry away as heat. Fourth, the heat problem and the rotating anode that answers it. Fifth, the photon-split cascade — one electron, three photons, three wavelengths. Sixth, the whole spectrum read end to end: the 24.80 pm cutoff, the 70.93 pm Kα spike riding the continuum, and a soft end with no sharp limit at all." },

    { kind: 'heading', text: 'Two Mechanisms on One Spectrum' },
    { kind: 'para', text: "Start from the finished object and work backwards. Figure 1 shows the intensity of the X-rays leaving a molybdenum-target tube running at 50 kV, plotted against wavelength in picometres. Two features share the page, and mechanically they have nothing to do with each other. There is a smooth hill — rising steeply from a knife-edge cutoff at λ_min = 24.80 pm, peaking, then sliding away slowly to the right: the bremsstrahlung continuum. And riding that hill, two needle spikes at fixed wavelengths: the taller at 70.93 pm (the Kα line of molybdenum, photons of 17.48 keV) and a smaller one just to its left (Kβ): the characteristic lines. Every X-ray spectrum ever taken is these two stories printed on top of each other, and every number on a tube's specification sheet — target material, voltage, current, filtration — is a lever on one story or the other." },
    { kind: 'figure', caption: 'The 50 kV molybdenum-target spectrum, our anchor read: the bremsstrahlung continuum rises from the single-step cutoff at λ_min = 24.80 pm and fades rightward with no sharp soft limit, while the vacancy lines needle through it — Kα at 17.48 keV, wavelength 70.93 pm, with Kβ beside it. The needles exist only because 50 kV exceeds the K-shell threshold of 17.5 kV.', svg: m4AFigSpec() },
    { kind: 'para', text: "The continuum is the braking story — the word is German for 'braking radiation', which is exactly the mechanism. An electron arriving at the target carries 50 keV of kinetic energy (a 50 kV acceleration, one electron). It does not usually stop in one step: it dives into the electric fields of the target's atoms and nuclei, is deflected and slowed piece by piece, and at every deflection it sheds a photon carrying some fraction of the energy it still holds. One electron might emit twenty soft photons and one medium one; another might lose half its endowment in a single hard jolt. The photon bookkeeping of a stopping electron is arbitrary — any fraction of the remaining energy can go at any step — so across the billions of electrons the beam delivers each second, every fraction gets taken somewhere, and the spectrum fills in smoothly from the sharpest possible photon up to the softest the window will let out." },
    { kind: 'para', text: "One number on that hill is not arbitrary: the left edge. The sharpest photon possible is the one that takes the electron's entire energy in a single stop — the whole 50 keV in one lump, no deflection left over. Convert the bookkeeping directly: a photon of energy E has wavelength λ = hc/E with hc = 1239.84 keV·pm, so the whole-endowment photon sits at λ = 1239.84/50 = 24.80 pm. That edge is exactly the cutoff λ_min at 50 kV — the Duane-Hunt limit, named for its 1915 measurement. Its full derivation and its register (14.25 pm at 87 kV, 12.40 pm at 100 kV) belong to lesson 4.2; here it does one job: the cutoff is the tube voltage written in wavelengths, and no photon of the continuum can sit to its left." },
    { kind: 'para', text: "The spikes are the atomic story, and it is a chapter-3 story wearing new clothes. An incoming electron that passes close to a target atom can knock one of the atom's innermost (K-shell) electrons clean out, leaving a vacancy at the bottom of the energy ladder. An outer electron — from the L shell or the M shell — falls into the hole, and the fall ships a photon of exactly the gap energy, by the same frequency condition h·ν = E_i − E_f that Bohr's ladder runs on. L→K falls print the Kα line; M→K falls print Kβ, at slightly higher energy and shorter wavelength. Because the gaps are fixed by the target atom itself, the spikes sit at wavelengths that fingerprint the target — swap molybdenum for copper and the needles move, while the continuum barely notices. The full vacancy census, Moseley's law and the fingerprint table are lesson 4.3's register; this lesson needs the mechanism and one number: molybdenum's Kα at 17.48 keV, wavelength 70.93 pm." },
    { kind: 'para', text: "Read the two stories off the one page of Figure 1. The Kα spike does not replace the continuum at 70.93 pm — it rides on top of it: at that wavelength the braking story is already producing photons, and the vacancy story adds a needle on the hill. And the spike only exists above a threshold. A 17.48 keV photon demands an incoming electron energetic enough to knock out a K electron in the first place, so the tube voltage must exceed 17.48 kV — the register rounds this to V > 17.5 kV. Run the same tube at 15 kV and the needles vanish entirely, leaving pure continuum. Examination questions love this threshold; the honest model behind it (the hydrogenic ladder puts molybdenum's Kα near 17.15 keV against the measured 17.48 — the model's wavelength runs about 1.7% long, a drift that grows with Z) is lesson 4.3's business to name and tame." },
    { kind: 'para', text: "The right-hand tail has no mirror-image cliff. The cutoff at 24.80 pm is sharp because energy has a ceiling — no electron carries more than eV, so no braking photon can be sharper than the whole-endowment stop. The soft end has no floor in the same sense: nothing prevents an electron from losing a laughably small fraction at its first deflection, so photons hundreds of times softer than the cutoff are produced in principle without limit. In practice the soft end is sculpted, not cut: the tube's window and any added filtration absorb the softest photons before they escape, which is why real spectra fade smoothly and why 'no sharp limit' is a statement about production, not about what reaches the detector. Lesson 4.5 makes the filtration quantitative." },
    { kind: 'callout', tone: 'insight', title: 'Two dials, two stories', text: "The tube current i (the filament's emission rate) and the anode voltage V split their influence cleanly. Raising i scales every photon rate linearly — more electrons per second means proportionally more of both continuum and needles — while V reshapes the continuum, moves the cutoff, and decides whether the characteristic spikes exist at all. Keep the division of labour in mind: i is the dimmer switch, V is the hardness switch and the spike key. Lesson 4.5 works the two dials at engineering depth." },

    { kind: 'heading', text: 'The Tube: Anatomy of a Production Machine' },
    { kind: 'para', text: "The mechanisms need a machine, and the machine is the one W. D. Coolidge perfected in 1913: a hot-cathode vacuum tube in which the electrons are boiled, not struck, off the cathode — a genuinely controllable source, replacing gas-tube tinkering with dial settings. Every part of Figure 2 exists for a reason, and the reason is always one of three: get electrons out cleanly, get them across at full speed, or survive the collision. Walk the parts in the order the electrons do." },
    { kind: 'list', marker: 'roman', items: [
      "the filament (cathode): a tungsten coil heated by its own small current until electrons evaporate off its surface — thermionic emission, the same physics as a vacuum valve. The filament current is the tube's intensity dial: hotter filament, more electrons per second, more X-ray output of every kind.",
      'the focusing cup: a shallow metal hood around the filament, held at cathode potential, whose electric field squeezes the boiled-off cloud into a narrow beam — the optics that decides how small the focal spot will be.',
      "the evacuated envelope: the glass (or metal-ceramic) shell pumped to high vacuum. Air would stop the electrons within millimetres and ionise; the vacuum is what lets a 50 keV electron fly centimetres unimpeded — the same vacuum discipline as chapter 2's photoelectric tubes, held here at industrial scale.",
      "the anode (target): the metal block held at high positive potential — tens of kilovolts relative to the cathode — whose face takes the impact. The target's material sets the characteristic lines (molybdenum for the 17.48 keV Kα of our spectrum; tungsten, Z = 74, for general radiography), and its atomic number feeds the continuum's brightness.",
      'the focal spot: the coin-sized patch where the focused beam lands. All the interesting physics — the braking, the vacancies — happens in the first micrometres of that patch, and all the boring power (the heat ledger of the next section) is dumped into it too, which is why its size and its management dominate tube engineering.',
      'the cooling: every watt the beam delivers that does not leave as light leaves as heat in the anode — conducted to oil, radiated from fins, or (the modern answer) outrun on a spinning disc. The next two sections are about nothing else.',
    ] },
    { kind: 'para', text: "Two electric circuits cross inside the envelope, and it is worth keeping them separate in the head. The filament circuit is a low-voltage, few-ampere loop that only heats the cathode; the high-tension circuit spans cathode to anode and does the real work — it is what '50 kV' names. Between them they set the tube's two operating dials: the filament current fixes i, the electron delivery rate, and the anode voltage V fixes both the energy per electron and the spectrum's hardness (the cutoff position). Chapter 2 taught what one electron of energy eV can do to a metal surface; this chapter is the same single-electron energy bookkeeping, applied trillions of times per second to a metal block. Lesson 4.5 returns to the tube at engineering depth — filament materials, window choices, oil baths, CT-scale machines — and every one of them shares the skeleton drawn here." },
    { kind: 'figure', caption: 'The Coolidge tube, part by part: the heated filament boils electrons off inside its focusing cup; the evacuated envelope gives them a centimetre-scale runway; the slanted anode face takes the impact at the focal spot and ships X-rays out through the window side; the cooling paths carry away what does not leave as light. The high-tension circuit spanning cathode to anode is the hardness dial; the filament circuit is the intensity dial.', svg: m4AFigTube() },
    { kind: 'terms', items: [
      { term: 'Bremsstrahlung', def: "German for braking radiation: the X-ray continuum made when electrons decelerate in the target's electric fields, shedding an arbitrary fraction of their remaining energy as a photon at each deflection. The ensemble of many stoppings paints the smooth hill above the cutoff." },
      { term: 'Characteristic lines', def: 'The sharp spikes of an X-ray spectrum: photons of fixed energy emitted when outer-shell electrons fall into inner-shell vacancies knocked open by the beam. Their wavelengths fingerprint the target element — molybdenum Kα at 70.93 pm, copper Kα elsewhere.' },
      { term: 'Focal spot', def: 'The small patch of the target face where the focused electron beam lands; birthplace of both production mechanisms and dump for essentially the whole heat ledger.' },
      { term: 'Thermionic emission', def: 'The boiling of electrons off a hot metal surface — the filament mechanism, and the reason the tube current i tracks the filament current: hotter filament, more electrons per second.' },
    ] },
    { kind: 'heading', text: 'The Intensity and Efficiency Ledger' },
    { kind: 'para', text: "Now put numbers on the production. Three laws carry the whole ledger, and all three are one-sentence laws. Intensity first: the rate at which the tube produces X-ray energy of every kind scales as I ∝ Z·i·V² — proportional to the target's atomic number Z (more protons, stronger fields, harder braking), proportional to the tube current i (more electrons per second, proportionally more of everything), and proportional to the square of the tube voltage V (faster electrons brake harder — double the voltage at fixed current and the continuum roughly quadruples). The Z-leverage is why tungsten (Z = 74) outshines molybdenum (Z = 42) as a general-purpose target at the same settings: at equal i and V the tungsten continuum runs 74/42 = 1.76 times brighter." },
    { kind: 'equation', latex: 'I \\propto Z\\, i\\, V^2', note: 'the intensity law of the bremsstrahlung continuum: atomic number Z (field strength at the braking), tube current i (electrons per second), voltage squared (energy and deflection strength per electron). The characteristic needles scale with i too, and ride on this continuum.' },
    { kind: 'para', text: "Brightness is not the same as efficiency, and the difference is the whole engineering story. The beam power the high-tension circuit delivers is simply P = V·i; the question is what fraction of it leaves as X-rays. The braking photons carry energy out at a rate proportional to Z·i·V² (the intensity law), so the fraction f = P_X-rays/P_beam scales as (Z·i·V²)/(V·i) = Z·V — linear in Z, linear in V, and independent of i. Calibrating that proportionality against measured tubes gives one of the most compact laws in experimental physics: f = 10⁻⁹·Z·V, with V in volts. The derivation below walks it honestly, and the numbers it prints are the ones every tube calculation in this chapter will use." },
    { kind: 'derivation', title: 'The efficiency law f = 10⁻⁹·Z·V', statement: 'For a target of atomic number Z at tube voltage V (in volts) and current i, show that the fraction of beam power converted to X-rays is f = 10⁻⁹·Z·V, and evaluate it for tungsten at 100 kV.', steps: [
      { label: 'Beam power', formula: 'P_{\\text{beam}} = V\\, i', explanation: 'Each electron of charge e accelerated through V volts arrives with eV joules, and i/e electrons arrive per second, so the beam delivers V·i watts. The 87 kV × 100 mA station below runs 8700 W on exactly this line.' },
      { label: 'Braking output scales as Z·i·V²', formula: 'P_{\\text{X}} \\propto Z\\, i\\, V^2', explanation: 'The intensity law says the continuum carries energy out at a rate proportional to the field strength (Z), the electron rate (i) and the square of the per-electron energy (V²).' },
      { label: 'Take the ratio — i cancels', formula: 'f = \\frac{P_{\\text{X}}}{P_{\\text{beam}}} \\propto Z\\, V', explanation: 'Dividing the output law by V·i leaves Z·V: the efficiency is independent of the current — a hotter filament makes a brighter tube but not a better one.' },
      { label: 'Calibrate the constant on the measured register', formula: 'f = 10^{-9}\\, Z\\, V', explanation: 'Measured tungsten tubes at 100 kV convert 0.0074 of the beam, and 0.0074 ÷ (74 × 10⁵ V) = 10⁻⁹ exactly. The law is approximate — a ten-percent-class rule that bends at very high Z and V — but it is the working ledger.' },
    ], result: 'f = 10⁻⁹·Z·V (V in volts): tungsten at 100 kV → 0.74%, at 87 kV → 0.644%; molybdenum at 50 kV → 0.21% — a tube is a heater that leaks light.' },
    { kind: 'para', text: "Totted up, the law is brutal. Run the workhorse tungsten station through the full ledger, one line at a time:" },
    { kind: 'example', title: 'The 87 kV × 100 mA power ledger: 8700 watts in, 56 watts out as X-rays', steps: [
      'Sol. Split the beam power from the efficiency fraction.',
      'Take the beam power: P = V·i = 87 × 10³ V × 0.100 A = 8700 W.',
      'Now, the efficiency: f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 87 000 = 0.006438 — 0.644% of the beam.',
      'Now, the split: the X-rays carry 8700 × 0.006438 = 56 W (engine value 56.01 W), and the heat carries the rest, 8700 − 56.01 = 8643.99 W.',
      'Check the arithmetic two ways: 56.01 + 8643.99 = 8700 ✓, and 0.644% of 8700 lands on 56 ✓.',
      'Hence the ledger: 8700 W in → 56 W of X-rays + 8643.99 W of heat — for every watt of light, more than a hundred watts of heat must be carried away.',
    ], answer: '8700 W beam → 56 W X-rays + 8643.99 W heat (f = 0.006438 at W/87 kV)' },
    { kind: 'table', caption: 'The power ledger register for a tungsten target (Z = 74): beam in, X-rays and heat out, at three stations of the same two-line law', head: ['station', 'beam power', 'X-rays', 'heat', 'f = 10⁻⁹·Z·V'], rows: [
      ['60 kV × 5 mA', '300 W', '1.33 W', '298.67 W', '0.444%'],
      ['87 kV × 100 mA', '8700 W', '56 W', '8643.99 W', '0.644%'],
      ['40 kJ of beam at 100 kV (one exposure)', '40 kJ', '0.296 kJ', '39.704 kJ', '0.74%'],
    ] },
    { kind: 'para', text: "Read the table across and down. Down the last column, efficiency grows linearly with voltage — a 100 kV tube converts nearly twice the fraction a 50 kV one does, which is one reason high-voltage tubes dominate radiography despite their harder spectra. Across each row, the heat column is the story: at every station the X-ray figure is a rounding error in the cooling budget. Figure 3 draws the biggest station to a single scale — the light bar is a sliver inside the heat bar — and the picture is the honest portrait of the machine: this is why tube engineering is heat engineering, and the next section is the machine's answer." },
    { kind: 'figure', caption: 'The 87 kV × 100 mA ledger drawn to one scale: the 8700 W beam bar, the 56 W X-ray sliver (0.64% of the beam, f = 0.006438 on tungsten) and the 8643.99 W heat bar. The X-ray bar is drawn at its true width — five pixels against seven hundred.', svg: m4AFigHeat() },
    { kind: 'callout', tone: 'warn', title: 'The tube is a heater that happens to leak X-rays', text: "The efficiency law's most punishing reading is its humility: at the best station in the register, all but 0.74% of the beam power becomes heat inside the anode. A tube quoted as '87 kV, 100 mA' is really an 8643.99 W heater with a 56 W light leak — design the cooling for the heater, and treat the X-rays as the by-product. Examiners test the split (beam V·i, X-rays f·V·i with f = 10⁻⁹·Z·V, heat as the remainder); engineers re-test it with every machine they build." },

    { kind: 'heading', text: 'The Heat Problem and the Rotating Anode' },
    { kind: 'para', text: "A focal spot the size of a coin receiving 8643.99 watts continuously would destroy any metal face put in front of it — nothing melts slowly enough to survive it. The stationary-anode tubes of Coolidge's era managed a few hundred watts by conducting the heat away through a thick copper stem into an oil bath or fins, and the ceiling of that design is still the ceiling of portable machines today. The clinical and industrial answer, from the 1930s on, is not to conduct the heat but to spread it: spin the anode." },
    { kind: 'para', text: "The rotating anode is a beveled disc — tungsten or a tungsten alloy, tens of centimetres across — spun by an induction motor through the vacuum wall (stator outside, rotor inside). The beam hits a fixed point in space on the disc's beveled rim — the focal spot — but the material under that point changes every instant: each revolution brings fresh, cool track past the beam. The heat load is smeared over a ring instead of dumped into a point, and the load the tube survives rises by factors no conducting stem could deliver. The register that measures the trick is the track speed, and it is worth computing once." },
    { kind: 'example', title: "The rotating anode's track speed: 3000 rpm on a 15 cm track", steps: [
      'Sol. Split the revolution rate from the track length.',
      'Take the spin rate: 3000 rpm = 3000/60 = 50 revolutions per second.',
      'Now, the track: one revolution carries a rim point around a circle of diameter 15 cm — a distance π·d = π × 0.15 m ≈ 0.471 m.',
      'Now, the speed: v = π × 0.15 × 50 = 23.56 m/s — the track sweeps past the beam at highway speed.',
      'Check the upgrade: at 9000 rpm the same track runs v = π × 0.15 × 150 = 70.69 m/s — three times the cooling refresh rate.',
      'Hence the register: 23.56 m/s at 3000 rpm and 70.69 m/s at 9000 rpm — the focal spot never sits on the same metal twice in a row.',
    ], answer: 'track speed 23.56 m/s at 3000 rpm and 70.69 m/s at 9000 rpm (15 cm track: v = π·d × rev/s)' },
    { kind: 'callout', tone: 'insight', title: 'Why spreading beats conducting', text: 'Conducting moves heat out at a rate set by the material and the stem; spreading moves the heat source over fresh material at a rate set by the rim speed. At 23.56 m/s the metal under the beam is replaced 50 times a second, so the dwell time on any one patch of track — and with it the peak temperature the spot reaches — shrinks by the same factor. The spin solves the spot survival problem; the whole 8643.99 W bill still has to leave the machine through oil and cooling air between exposures. Lesson 4.5 visits the machines that push this register harder.' },
    { kind: 'para', text: "The ledger and the anode together define the tube's character: a machine that spends kilowatts to leak watts of the most useful light ever manufactured. The last piece of the production register is microscopic — what one electron actually does inside the focal spot, one fraction at a time." },

    { kind: 'heading', text: 'The Photon-Split Cascade' },
    { kind: 'para', text: "Follow one electron. It arrives at the focal spot with 50 keV — the 50 kV tube's full endowment — and begins to stop. Its first hard jolt sheds a 20 keV photon; a second interaction takes 15 keV more; a third takes 10 keV; the remaining 5 keV drains away in crumbs too soft to escape the window. Each photon's wavelength follows from its energy alone — λ = hc/E with hc = 1239.84 keV·pm — so the three main photons of this cascade ride at 61.99 pm, 82.66 pm and 123.98 pm. Figure 4 draws the ledger; the Illustration runs the first conversion, and the exercise set works the other two." },
    { kind: 'example', title: "One 50 keV electron stops in steps: the 20 keV photon's wavelength", steps: [
      'Sol. Split the energy ledger from the one conversion the register needs.',
      'Take the cascade: 20 + 15 + 10 = 45 keV in three photons, with 5 keV left in soft crumbs.',
      'Now, the one division: λ = hc/E = 1239.84/20 = 61.99 pm.',
      'Check the placement: 61.99 pm sits well right of the 50 kV cutoff at 24.80 pm — a cascade photon can never cross its own edge.',
      'Hence the first photon of the cascade rides at 61.99 pm; the 15 keV and 10 keV siblings work out to 82.66 pm and 123.98 pm (the exercise set runs them).',
    ], answer: 'λ = 1239.84/20 = 61.99 pm for the 20 keV photon of the 50 keV cascade' },
    { kind: 'table', caption: 'The photon-split register: fractions a 50 keV electron might shed, each converted by λ = hc/E (hc = 1239.84 keV·pm); the Mo Kα row is not a braking photon — it is the vacancy line riding the continuum', head: ['photon energy', 'wavelength λ', 'how it was made'], rows: [
      ['50 keV (the whole endowment in one stop)', '24.80 pm', 'the single-step stop — the Duane-Hunt cutoff, the sharpest photon the tube can make'],
      ['20 keV', '61.99 pm', 'first step of the cascade — the hardest photon of the three-step ledger'],
      ['17.48 keV (Mo Kα)', '70.93 pm', 'not a stopping photon at all: the vacancy line, riding the continuum'],
      ['15 keV', '82.66 pm', 'second step of the cascade'],
      ['10 keV', '123.98 pm', 'third step — deep in the soft tail'],
    ] },
    { kind: 'figure', caption: 'The photon-split cascade of one 50 keV electron: a zig-zag stop shedding photons of 20, 15 and 10 keV (61.99, 82.66 and 123.98 pm), the last 5 keV draining as soft crumbs, and the one-division law λ = hc/E that converts every fraction. Another electron would stop differently — another set of fractions.', svg: m4AFigCascade() },
    { kind: 'para', text: "Two electrons never stop the same way. The one above shed 20, then 15, then 10; its neighbour might go almost all at once; a third might dribble away in dozens of soft crumbs. Multiply by the trillion electrons per second the beam delivers and every fraction of 50 keV is being taken somewhere in the focal spot at every instant — which is precisely the smooth continuum of Figure 1. The cascade is the mechanism; the continuum is the ensemble. That is also why the continuum carries no lines of its own: nothing in the braking story picks a special fraction — only the vacancy story does." },

    { kind: 'heading', text: 'Reading the Spectrum, End to End' },
    { kind: 'para', text: "Assemble the whole register on the one spectrum of Figure 1, and every quantitative fact of this lesson has a home. From the left: the cutoff at λ_min = 24.80 pm, the single-step photon, the voltage's signature — move the tube to 87 kV and the cliff moves to 14.25 pm, to 12.40 pm at 100 kV. Then the continuum hill, the ensemble of a trillion stopping patterns, its height set by Z, i and V². Then the Kβ needle and the taller Kα needle at 70.93 pm — the vacancy lines, present only because 50 kV clears the 17.5 kV threshold that opens molybdenum's K shell. And to the right, the long soft tail, fading without a floor: production has no soft limit, and only filtration writes one." },
    { kind: 'example', title: 'Reading the 50 kV molybdenum spectrum: the cutoff, the spike and the threshold', steps: [
      'Sol. Split the three reads the spectrum offers.',
      'Take the cutoff: the sharpest photon a 50 keV electron can make is the whole-energy stop, λ_min = 1239.84/50 = 24.80 pm — the cliff on the left of the continuum.',
      'Now, the spike: Mo Kα is a 17.48 keV photon, λ = 1239.84/17.48 = 70.93 pm — riding the hill, not replacing it.',
      'Now, the threshold: the needle exists only because 50 kV > 17.5 kV — run the tube at 15 kV and the spikes vanish, leaving pure continuum with its cutoff at 82.66 pm (15 keV, the same register).',
      'Check the edge case: at 17.5 kV the cutoff sits at 70.85 pm, just left of the Kα line at 70.93 pm — the threshold world where cliff and needle nearly kiss.',
      'Hence the 50 kV read: cutoff 24.80 pm, braking hill, Kα needle at 70.93 pm (Kβ beside it), soft tail fading rightward without a floor.',
    ], answer: 'λ_min = 24.80 pm at 50 kV; Mo Kα = 17.48 keV = 70.93 pm riding the continuum; K lines live only above the 17.5 kV threshold' },
    { kind: 'para', text: 'Three closing habits make the register durable in an examination hall:' },
    { kind: 'list', marker: 'roman', items: [
      'convert energies to wavelengths with one division: λ(pm) = 1239.84/E(keV) — 50 keV → 24.80 pm, 20 keV → 61.99 pm, 17.48 keV → 70.93 pm, 15 keV → 82.66 pm, 10 keV → 123.98 pm;',
      'split any power ledger in two lines: beam V·i, X-rays f·V·i with f = 10⁻⁹·Z·V, heat as the remainder — 8700 W → 56 W + 8643.99 W, 300 W → 1.33 W + 298.67 W;',
      'sort every spectral feature into its mechanism before computing anything: smooth → bremsstrahlung (the ensemble of stoppings); needle at fixed λ → characteristic (vacancies); sharp left edge → the single-step stop (the cutoff).',
    ] },
    { kind: 'formula', name: 'The intensity law', latex: 'I \\propto Z\\, i\\, V^2', note: 'continuum brightness: atomic number × current × voltage squared; doubling V at fixed i and Z roughly quadruples it; 74/42 = 1.76 is the tungsten-over-molybdenum ratio at equal settings' },
    { kind: 'formula', name: 'The efficiency law', latex: 'f = 10^{-9}\\, Z\\, V \\quad (V\\ \\text{in volts})', note: 'fraction of beam power leaving as X-rays: tungsten at 100 kV → 0.74%, at 87 kV → 0.644%, molybdenum at 50 kV → 0.21%; the rest of the beam is heat' },
    { kind: 'formula', name: 'The power ledger', latex: 'P_{\\text{beam}} = V\\, i, \\qquad P_{\\text{X}} = f\\, V\\, i, \\qquad P_{\\text{heat}} = (1 - f)\\, V\\, i', note: '87 kV × 100 mA → 8700 W → 56 W X-rays + 8643.99 W heat; 60 kV × 5 mA → 300 W → 1.33 W + 298.67 W; 40 kJ at 100 kV → 0.296 kJ + 39.704 kJ' },
    { kind: 'formula', name: 'The wavelength one-division', latex: '\\lambda(\\text{pm}) = \\frac{1239.84}{E(\\text{keV})}', note: 'hc = 1239.84 keV·pm: 50 keV → 24.80 pm, 20 keV → 61.99 pm, 17.48 keV → 70.93 pm, 15 keV → 82.66 pm, 10 keV → 123.98 pm' },
    { kind: 'formula', name: 'The rotating-anode track speed', latex: 'v = \\pi\\, d \\times \\frac{\\text{rpm}}{60}', note: 'a 15 cm track at 3000 rpm → 23.56 m/s; at 9000 rpm → 70.69 m/s — the focal spot samples fresh metal dozens of times a second' },
    { kind: 'terms', items: [
      { term: 'Duane-Hunt cutoff', def: 'The sharp short-wavelength edge of the continuum, λ_min = hc/(eV): the wavelength of a photon that takes the whole eV of one electron in a single stop. 24.80 pm at 50 kV — the tube voltage written in wavelengths.' },
      { term: 'Rotating anode', def: 'A beveled tungsten disc spun at thousands of rpm so the focal spot samples fresh, cool track continuously — 23.56 m/s at 3000 rpm on a 15 cm track — spreading the heat that would destroy a stationary face.' },
      { term: 'Photon-split cascade', def: "One electron's stopping pattern: a sequence of photons each carrying an arbitrary fraction of the energy still aboard. The ensemble of a trillion such cascades is the bremsstrahlung continuum." },
      { term: 'K-shell threshold', def: 'The tube voltage above which characteristic lines appear: eV must exceed the K-shell knockout energy, so molybdenum needs V > 17.5 kV. Below it, the spectrum is pure continuum.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: 'JEE Main 2026 prices X-ray production exactly as this lesson runs it: one-liners on the two mechanisms and the tube parts, the efficiency split f = 10⁻⁹·Z·V with a V·i beam power, and λ = hc/E conversions at the pinned energies (24.80, 61.99, 82.66, 123.98 pm for 50, 20, 15, 10 keV). NEET asks the mechanism pair and the cutoff idea more gently. Every numerical below is exam-style unless stated otherwise; none is from an official paper.' },
    { kind: 'quiz', title: 'Self-check — the production register', items: [
      {
        q: 'The bremsstrahlung continuum fills every wavelength above the cutoff because',
        options: [
          'each stopping electron may shed any fraction of its remaining energy at each step, and the beam of a trillion electrons takes every fraction',
          'electrons falling into K-shell vacancies emit photons of all energies at once',
          "the filament's thermal glow is spread across the spectrum by the target",
          'X-rays bounce around inside the glass envelope and smear their wavelengths',
          "the target's atoms vibrate at many frequencies and radiate each one",
        ],
        answer: 0,
        explain: 'The continuum is the ensemble of a trillion different stopping patterns: each deflection can take any fraction of the energy still aboard, so across the beam every fraction of eV is taken somewhere — a smooth fill from λ_min upward. Vacancy falls make the sharp characteristic needles, not the continuum (option 1 confuses the two mechanisms); the filament only supplies electrons and never reaches X-ray temperatures; no envelope-smearing or vibration story survives — braking physics alone paints the hill.',
      },
      {
        q: 'In a Coolidge tube, the tube current i — the electron delivery rate — is set by',
        options: [
          'the anode voltage V, which accelerates the electrons harder',
          'the size of the focal spot',
          'the atomic number of the target',
          'the thickness of the glass envelope',
          'the filament current, which controls how many electrons boil off the cathode',
        ],
        answer: 4,
        explain: 'Thermionic emission is a temperature story: hotter filament, more electrons evaporated per second, larger i — the filament circuit is the intensity dial. The anode voltage V sets the energy per electron (and with it λ_min and whether the needles exist), not the number of electrons; the focal spot is downstream of the beam; the target Z feeds the brightness law but cannot change the electron supply; and the envelope is a vacuum-and-window matter, unrelated to emission.',
      },
      {
        q: 'A tungsten-target tube (Z = 74) runs at 87 kV. The efficiency law f = 10⁻⁹·Z·V says the X-ray share of the beam is about',
        options: [
          '74%',
          '7.4%',
          '64%',
          '6.4%',
          '0.64% — an 8700 W beam splits into about 56 W of X-rays and 8643.99 W of heat',
        ],
        answer: 4,
        explain: 'f = 10⁻⁹ × 74 × 87 000 = 0.006438 ≈ 0.64%: the decimal trap is the whole question. Multiply by the beam power V·i = 8700 W and the split reads 56 W of X-rays against 8643.99 W of heat. The tempting options are just the fraction misplaced by powers of ten — 74% confuses Z with the fraction, and even 6.4% is ten times too generous: an X-ray tube is a heater that leaks light.',
      },
      {
        q: 'A 50 keV electron stops in steps, shedding photons of 20 keV, 15 keV and 10 keV. Taking hc = 1239.84 keV·pm, the 10 keV photon rides at',
        options: [
          '61.99 pm — the same wavelength as the 20 keV photon',
          '123.98 pm — twice the 20 keV photon of 61.99 pm, since λ = hc/E',
          '24.80 pm — the cutoff of the 50 kV tube',
          '70.93 pm — the Kα line of the target',
          '82.66 pm — the same as the 15 keV photon',
        ],
        answer: 1,
        explain: 'λ = 1239.84/10 = 123.98 pm, and the inverse law checks it: half the energy, twice the wavelength — exactly 2 × 61.99 pm. Option 0 denies λ ∝ 1/E; 24.80 pm belongs to the full 50 keV single-step stop; 70.93 pm is the vacancy line, not a braking photon; and 82.66 pm is the 15 keV sibling. Every cascade wavelength is one division away — learn 1239.84 keV·pm as the constant.',
      },
      {
        q: 'On the 50 kV molybdenum spectrum of this lesson, the Kα spike sits at 70.93 pm. The cutoff λ_min sits at',
        options: [
          '70.93 pm — the same wavelength, since the spike rides the continuum',
          '17.48 pm — one picometre per keV of the Kα energy',
          '24.80 pm — the wavelength of a photon taking the whole 50 keV in one stop',
          '123.98 pm — the softest photon the cascade makes',
          '12.40 pm — cutoffs do not depend on the tube voltage',
        ],
        answer: 2,
        explain: 'The cutoff is the single-step photon: λ_min = hc/E_max = 1239.84/50 = 24.80 pm, the sharpest photon 50 kV can buy. The Kα needle rides ON the continuum at its own wavelength — the two features are independent, so option 0 welds them wrongly; the 17.48 in 17.48 keV is an energy, not a picometre count; 123.98 pm is deep in the soft tail, far right of the edge; and option 4 contradicts the whole register — 100 kV puts the cliff at 12.40 pm, 87 kV at 14.25 pm.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the production register', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the two mechanisms that make X-rays in a Coolidge tube, and for each say in one clause what it contributes to the spectrum.',
          solution: [
            'Sol. Split the mechanisms and their spectral signatures.',
            'Take mechanism one: bremsstrahlung — braking radiation. Electrons decelerate in the fields of the target and shed an arbitrary fraction of their remaining energy at each deflection; the ensemble of a trillion such stoppings is the smooth continuum from the cutoff λ_min upward.',
            'Now, mechanism two: the characteristic lines. The beam knocks a K-shell electron out of a target atom, an outer electron falls into the vacancy, and the fall ships one photon of the exact gap energy — a needle at a wavelength fixed by the target element (Mo Kα: 17.48 keV, 70.93 pm).',
            'Check the division of labour: the continuum carries the smooth hill and the sharp left edge; the needles sit at wavelengths that fingerprint the target and vanish below the K-shell threshold voltage.',
            'Hence continuum = braking (any fraction, every wavelength above λ_min); needles = vacancies (fixed wavelengths, the fingerprint of the element).',
          ],
          answer: 'bremsstrahlung continuum (braking: any fraction of eV per step, smooth hill above λ_min) + characteristic lines (vacancy falls: fixed-λ needles that fingerprint the target)',
        },
        {
          q: "Walk a Coolidge tube's parts in the order the electrons meet them — filament, focusing cup, evacuated envelope, anode, focal spot — and give each one's job in a clause.",
          solution: [
            "Sol. Split the anatomy along the electrons' path.",
            'Take the filament (cathode): heated by its own circuit until electrons boil off — thermionic emission; its current is the tube intensity dial.',
            'Now, the focusing cup: a hood at cathode potential whose field squeezes the cloud into a narrow beam.',
            'Now, the evacuated envelope: high vacuum, so the electrons fly centimetres unimpeded — air would stop them in millimetres.',
            'Now, the anode (target): the positive block at tens of kilovolts whose material sets the characteristic lines and whose Z feeds the continuum.',
            'Now, the focal spot: the patch where the focused beam lands — birthplace of the X-rays and dump of essentially all the heat.',
            'Hence the chain: boil → aim → fly → slam → radiate (and cool).',
          ],
          answer: 'filament: thermionic source; focusing cup: aims the beam; envelope: vacuum runway; anode/target: the slam and the fingerprint; focal spot: where light and heat are born',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A tungsten-target tube runs at 100 kV and delivers 40 kJ of beam energy during an exposure. Using f = 0.74%, split the energy into X-rays and heat.',
          solution: [
            'Sol. Split the beam energy by the efficiency fraction.',
            'Take the fraction: f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 100 000 = 0.0074 — 0.74% at 100 kV on tungsten.',
            'Now, the X-ray share: 40 kJ × 0.0074 = 0.296 kJ.',
            'Now, the heat share: 40 − 0.296 = 39.704 kJ.',
            'Check: 0.296 + 39.704 = 40 kJ ✓ — and the X-ray share is a rounding error in the cooling budget.',
            'Hence 0.296 kJ leaves as X-rays and 39.704 kJ must be carried away as heat.',
          ],
          answer: 'X-rays 0.296 kJ; heat 39.704 kJ (f = 0.0074 at W/100 kV)',
          figures: [{ svg: m4ASolEff(), caption: 'The 40 kJ exposure split drawn to one scale: the 0.296 kJ X-ray sliver against the 39.704 kJ heat bar.' }],
        },
        {
          q: 'Two tubes run at identical current and voltage, one with a tungsten target (Z = 74), one with molybdenum (Z = 42). Compare their continuum intensities, and say what else the same comparison buys.',
          solution: [
            'Sol. Split the intensity law into its ratio.',
            'Take the law: I ∝ Z·i·V², and i and V are identical for the pair — only Z differs.',
            'Now, the ratio: I_W/I_Mo = 74/42 = 1.76.',
            'Check the reading: the stronger fields around the heavier nucleus brake the electrons harder. And since the efficiency law also scales as Z, the tungsten tube converts a 1.76-times-larger fraction of its beam too — Z buys brightness and efficiency together.',
            'Hence the tungsten continuum runs 1.76 times brighter at equal settings.',
          ],
          answer: 'I_W/I_Mo = 74/42 = 1.76 — tungsten is 1.76 times brighter (and 1.76 times more efficient) at equal i and V',
        },
        {
          q: 'Show from the intensity law I ∝ Z·i·V² that doubling the tube voltage at fixed current and target roughly quadruples the continuum output, and state one second consequence of the same doubling for the shape of the spectrum.',
          solution: [
            'Sol. Split the ratio argument from the shape consequence.',
            'Take the law and form the ratio: I(2V)/I(V) = Z·i·(2V)²/(Z·i·V²) = 4 — the Z and i factors cancel exactly.',
            'Now, the shape consequence: the cutoff is set by the full eV per electron, so doubling V halves λ_min — the whole continuum stretches its span leftward (50 kV → 24.80 pm; 100 kV → 12.40 pm).',
            'Check the register pair: 24.80/12.40 = 2.00 ✓ — the cutoff inverse law on full display.',
            'Hence doubling V quadruples the continuum intensity and moves the cutoff to half the wavelength.',
          ],
          answer: 'I(2V)/I(V) = 4 (quadruple); λ_min halves — 24.80 pm at 50 kV → 12.40 pm at 100 kV',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A 50 keV electron sheds a 20 keV photon in its first stopping step. Compute the wavelength of that photon.',
          solution: [
            'Sol. Split the single conversion the register needs.',
            'Take the constant: hc = 1239.84 keV·pm.',
            'Now, divide: λ = hc/E = 1239.84/20 = 61.99 pm.',
            'Check the placement: 61.99 pm sits well right of the 50 kV cutoff at 24.80 pm — a cascade photon can never cross its own edge.',
            'Hence the 20 keV photon rides at 61.99 pm.',
          ],
          answer: 'λ = 1239.84/20 = 61.99 pm',
          figures: [{ svg: m4ASolCascade(), caption: 'The cascade map for THIS solution: the 50 keV electron and its three stopping photons, the 20 keV one leading at 61.99 pm.' }],
        },
        {
          q: "The same electron's second step sheds 15 keV. Compute that photon's wavelength, and check it against the 20 keV photon's 61.99 pm using the inverse law.",
          solution: [
            'Sol. Split the division from the inverse-law check.',
            'Take the division: λ = 1239.84/15 = 82.66 pm.',
            'Now, the check: 15 keV is 3/4 of 20 keV, so the wavelength should be 4/3 of 61.99 pm: (4/3) × 61.99 = 82.65 ≈ 82.66 pm ✓.',
            'Hence the 15 keV photon rides at 82.66 pm — softer photon, longer wave, exactly as λ ∝ 1/E demands.',
          ],
          answer: 'λ = 1239.84/15 = 82.66 pm (4/3 of the 20 keV photon of 61.99 pm)',
        },
        {
          q: "The electron's third step sheds 10 keV. Compute the wavelength, and state where this photon lands relative to the 50 kV cutoff.",
          solution: [
            'Sol. Split the division from the placement.',
            'Take the division: λ = 1239.84/10 = 123.98 pm.',
            'Now, the placement: 10 keV is a fifth of the 50 keV endowment, so the wavelength is five times the cutoff — 123.98 pm against 24.80 pm, deep in the soft tail.',
            'Check the inverse law: a fifth of the energy, five times the wavelength — 5 × 24.80 = 124.0 ≈ 123.98 ✓.',
            'Hence the 10 keV photon rides at 123.98 pm, five cutoff-wavelengths out in the soft tail.',
          ],
          answer: 'λ = 1239.84/10 = 123.98 pm — in the soft tail, five times the 24.80 pm cutoff',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A tungsten-target tube runs at 60 kV × 5 mA. Split the beam power into X-rays and heat.',
          solution: [
            'Sol. Split the beam power from the efficiency fraction.',
            'Take the beam power: P = V·i = 60 000 V × 0.005 A = 300 W.',
            'Now, the efficiency: f = 10⁻⁹ × 74 × 60 000 = 0.00444 — 0.444%.',
            'Now, the split: X-rays 300 × 0.00444 = 1.33 W; heat 300 − 1.33 = 298.67 W.',
            'Check: 1.33 + 298.67 = 300 ✓ — a dental-class tube is a 300 W heater with a 1.33 W leak.',
            'Hence 300 W in → 1.33 W of X-rays + 298.67 W of heat.',
          ],
          answer: '300 W beam → 1.33 W X-rays + 298.67 W heat (f = 0.00444 at W/60 kV)',
          figures: [{ svg: m4ASolLedger(), caption: 'The 300 W ledger drawn to one scale: the 1.33 W X-ray sliver inside the 298.67 W heat bar.' }],
        },
        {
          q: 'The workhorse radiography station: 87 kV × 100 mA on tungsten. Run the full ledger — beam, X-rays, heat.',
          solution: [
            'Sol. Split the three ledger lines in order.',
            'Take the beam: P = V·i = 87 000 V × 0.100 A = 8700 W.',
            'Now, the efficiency: f = 10⁻⁹ × 74 × 87 000 = 0.006438 — 0.644%.',
            'Now, the split: X-rays 8700 × 0.006438 = 56 W; heat 8700 − 56.01 = 8643.99 W.',
            'Check the addition: 56.01 + 8643.99 = 8700 ✓ — the heat column dominates at every station of the register.',
            'Hence 8700 W in → 56 W of X-rays + 8643.99 W of heat — the workhorse is a 8643.99 W heater with a 56 W light leak.',
          ],
          answer: '8700 W beam → 56 W X-rays + 8643.99 W heat (f = 0.006438 at W/87 kV)',
        },
        {
          q: 'A rotating anode has a 15 cm track diameter. Compute the track speed at 3000 rpm and at 9000 rpm, and say in one sentence what the speed buys.',
          solution: [
            'Sol. Split the revolution rate from the track length.',
            'Take the rates: 3000 rpm = 50 rev/s; 9000 rpm = 150 rev/s.',
            'Now, the track: one revolution sweeps a rim point through π·d = π × 0.15 m ≈ 0.471 m.',
            'Now, the speeds: v(3000) = π × 0.15 × 50 = 23.56 m/s; v(9000) = π × 0.15 × 150 = 70.69 m/s.',
            'Check the ratio: 9000/3000 = 3 and 70.69/23.56 = 3 ✓ — track speed tracks the rpm exactly.',
            'Hence 23.56 m/s at 3000 rpm and 70.69 m/s at 9000 rpm: the focal spot samples fresh, cool track dozens of times a second, smearing the heat over a ring.',
          ],
          answer: '23.56 m/s (3000 rpm) and 70.69 m/s (9000 rpm) — v = π·d × rev/s on the 15 cm track',
          figures: [{ svg: m4ASolTrack(), caption: 'The rotating-anode register for THIS solution: a fixed beam on a 15 cm spinning track, 23.56 m/s at 3000 rpm and 70.69 m/s at 9000 rpm.' }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'State the Duane-Hunt cutoff for a tube at 50 kV and compute it from the single-step argument (hc = 1239.84 keV·pm).',
          solution: [
            'Sol. Split the argument from the arithmetic.',
            'Take the argument: the sharpest possible photon takes the electron of 50 keV whole, in a single stop — anything less is a fraction, and fractions live to the right of the edge.',
            'Now, the division: λ_min = hc/E_max = 1239.84/50 = 24.80 pm.',
            'Check the register: this is the pinned left edge of the 50 kV spectrum — no continuum photon sits to its left, and the Kα needle at 70.93 pm sits well right of it.',
            'Hence λ_min = 24.80 pm at 50 kV — the tube voltage written in wavelengths.',
          ],
          answer: 'λ_min = hc/E_max = 1239.84/50 = 24.80 pm at 50 kV',
        },
        {
          q: "Molybdenum's Kα line is a 17.48 keV photon (λ = 70.93 pm). Explain why a tube below about 17.5 kV produces no K lines at all, and what the spectrum looks like there.",
          solution: [
            'Sol. Split the threshold logic from the spectral picture.',
            'Take the mechanism: a Kα photon needs a K-shell vacancy, and a vacancy needs an incoming electron with at least the K-shell knockout energy.',
            'Now, the energy bookkeeping: an electron accelerated through V volts carries eV of energy, so K lines need eV ≥ 17.48 keV — a tube voltage above about 17.5 kV.',
            'Now, the sub-threshold spectrum: pure continuum — the smooth hill from a softer cutoff upward, no needles: the braking mechanism never shuts off, only the vacancy mechanism switches on.',
            'Check with the register: at 17.5 kV the cutoff sits at 70.85 pm, just left of the Kα line at 70.93 pm — the threshold world where cliff and needle nearly kiss.',
            'Hence below about 17.5 kV: continuum only; above it, the 70.93 pm needle switches on and grows with voltage.',
          ],
          answer: 'K lines need eV ≥ the K-shell energy, so V > about 17.5 kV; below it the spectrum is pure continuum (cutoff 70.85 pm at 17.5 kV), above it the 70.93 pm Kα needle appears',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The 60 kV × 5 mA station delivers 1.33 W of X-rays whose photons average 50 keV. Estimate the photon emission rate (e = 1.602 × 10⁻¹⁹ C).',
          solution: [
            "Sol. Split the energy-per-photon from the rate division.",
            'Take one photon of 50 keV: E = 50 × 10³ eV × 1.602 × 10⁻¹⁹ J/eV = 8.01 × 10⁻¹⁵ J.',
            'Now, the rate: N = 1.332/(8.01 × 10⁻¹⁵) = 1.66 × 10¹³ photons per second.',
            'Now, the reading: 1.33 W of light is sixteen trillion photons a second — each photon is tiny, the torrent is not.',
            'Check the ledger: 8.01 × 10⁻¹⁵ × 1.66 × 10¹³ = 1.33 W ✓ — the estimate closes.',
            'Hence about 1.66 × 10¹³ photons/s stream out of the 1.33 W leak.',
          ],
          answer: 'about 1.66 × 10¹³ photons/s (1.332 W ÷ 8.01 × 10⁻¹⁵ J per 50 keV photon)',
        },
        {
          q: 'A stationary tungsten face fails under the 87 kV × 100 mA station of 8643.99 W, yet the same load runs for years on a spinning disc. Give the rotating-anode rationale in three moves: what the spin changes, the register that measures it, and the limit it finally hits.',
          solution: [
            'Sol. Split the rationale into change, register and limit.',
            'Take the change: the beam aims at a fixed point in space, but the spinning anode keeps feeding fresh, cool metal under that point — the heat is smeared over a ring instead of dumped into a coin-sized patch.',
            'Now, the register: the track speed v = π·d × rev/s — 23.56 m/s at 3000 rpm on a 15 cm track, 70.69 m/s at 9000 rpm — sets how fast the hot patch is replaced.',
            'Now, the limit: the ring itself must still shed its accumulated heat between exposures — through rotor, oil bath and cooling air — so the duty cycle is the residual bottleneck even when the spot never melts.',
            'Check the honesty of the ledger: the spin solves the spot survival problem (8643.99 W concentrated), not the total heat — the whole 8643.99 W still leaves the machine, just on a slower clock.',
            'Hence the rationale: outrun the heat on the spot, then pay the whole bill at leisure — the rotating anode buys time, not free energy.',
          ],
          answer: 'the spin feeds fresh cool track under a fixed focal spot (23.56 m/s at 3000 rpm, 70.69 m/s at 9000 rpm), smearing the 8643.99 W over a ring; the residual limit is the duty cycle — the ring still has to shed the whole heat between exposures',
        },
      ] },
    ] },
  ],
}

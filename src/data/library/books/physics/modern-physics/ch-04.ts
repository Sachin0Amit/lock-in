import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 4 "X-Rays and the Compton Craft"
 * (whole-chapter 6-of-6: EXAM-GAP LANE RUN 52, 2026-12-26 - the ALL-SUBJECTS
 * rotation slot 9's physics visit; the lane's own book advances from ch.3,
 * RUN 39). The wave law rode honestly: seats A/B/F landed whole on wave 1,
 * seats C/D/E died EMPTY twice each and were relaunched smaller (the
 * amendment-5 ladder) - wave 2 landed all three whole. Every number pinned
 * by pin_check_mod4.py (157/157 GREEN pre-prose, grown add-only by the
 * seats' S1B/S6F sections): the CODATA-2018 register (hc = 1239.841984
 * eV.nm, lambda_C = 2.42631023867 pm, m_e c^2 = 510.998950 keV,
 * R_inf.c = 3.289841960e15 Hz, Ry = 13.605693 eV); the Duane-Hunt register
 * (lambda_min: 25 kV 49.59 pm, 30 kV 41.33, 40 kV 31.00, 50 kV 24.80,
 * 60 kV 20.66, 87 kV 14.25, 100 kV 12.40, 150 kV 8.27; f_max(50 kV) =
 * 1.208995e19 Hz; h recovered from 24.80 pm at 50.0 kV, dev 1.274e-4); the
 * bremsstrahlung split ledger (20/15/10 keV -> 61.99/82.66/123.98 pm,
 * 24+16 of 40 keV -> 51.66/77.49 pm); the characteristic-line model
 * (E_K-alpha = (3/4).13.6057.(Z-1)^2 eV: Cu 8.0001 vs 8.0478 keV measured,
 * Mo 17.1534 vs 17.4454, lambda model Cu 0.154977 vs 0.15406 nm, Mo
 * 0.072279 vs 0.07107, Ag 0.057421 vs 0.05608, Fe 0.194404 vs 0.193604,
 * W 0.0228 vs 0.0209 - the honest +0.6/+1.7/+2.4/+9 percent deviations
 * named; Moseley slope a = 4.96727e7 Hz^1/2, back-solved sigma Cu 0.917 /
 * Mo 0.653, W K-beta 67.244 keV ratio 1.1336, W L-alpha model 0.147921 vs
 * 0.14764 nm, K-edge thresholds Mo 17.5 kV / W 69.5 kV); the Compton
 * kinematics register (delta-lambda at 0/30/60/90/120/180 deg = 0/0.325/
 * 1.213/2.426/3.639/4.853 pm; 71 pm photon 17.4626 keV at 90 deg -> 73.4263
 * pm, E' 16.8856, T_e 0.5770 keV; 662 keV at 90 deg -> 288.39 + 373.61,
 * at 180 deg -> 184.35 + 477.65, eps 1.2955; 500 nm fraction 9.7e-6;
 * p(71 pm) = 9.33e-24 kg.m/s); the Coolidge-tube register (efficiency
 * f = 1e-9.Z.V: W/100 kV 0.74 pct, 87 kV x 100 mA -> 8700 W -> 56.011 +
 * 8643.99 W, 60 kV x 5 mA -> 300 W -> 1.33 + 298.67 W; rotating anode
 * 3000 rpm -> 23.562 m/s, 9000 rpm -> 70.686 m/s; photon rate 2.8087e14 /s;
 * Bragg NaCl d = 0.282 nm, Cu K-alpha theta1 15.852 deg, theta2 33.120 deg);
 * the Moseley ordering register (gap predictions Tc Z=43 0.068879 nm,
 * Hf Z=72 0.024103, Re Z=75 0.022188; Ar 18 / K 19, Co 27 / Ni 28
 * corrections; Hf 1923 Bohr's lab; Gallipoli 1915, age 27; XRF
 * fingerprints Cu 8.05 / Mo 17.48 / Ag 22.16 / W 59.32 keV).
 * Lessons: 4.1 'Production Register' (mod-production-register, 8,042w,
 * key [0,4,4,1,2]); 4.2 'The Continuous Limit' (mod-the-continuous-limit,
 * 7,575w, key [4,0,3,2,0]); 4.3 'Characteristic Lines'
 * (mod-characteristic-lines, 8,742w, key [3,0,3,1,4]); 4.4 'Compton
 * Kinematics' (mod-compton-kinematics, 7,118w, key [4,3,0,1,4]); 4.5
 * 'Production of X-Rays (Coolidge's Tube)' (mod-coolidge-tube, 7,908w,
 * key [0,3,0,4,2]); 4.6 'X Rays and the Ordering of the Elements'
 * (mod-ordering-elements, 8,350w, key [1,0,2,2,4]) - 47,735 words.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the OpenStax UP3 6.3 / hyperphysics / Duane-Hunt
 * ground is absorbed, not copied (provenance: codata-2018, compton-1923,
 * duane-hunt-law, hyperphysics-moseley, moseley-1913, coolidge-1913,
 * openstax-up3-compton, jee-main-2026-syllabus, neet-2026-syllabus).
 */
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

/* ==================================================================
/**
 * SEAT B — lesson 4.2 "The Continuous Limit" (id mod-the-continuous-limit,
 * export lessonMod4B). EXAM-GAP LANE RUN 52, Task 4-B, modern-physics ch.4,
 * part file for the orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (130/130 GREEN with the S1B seat-B additions, run
 * BEFORE any prose): the CODATA-2018 register (h = 6.62607015e-34 J·s,
 * c = 2.99792458e8 m/s, e = 1.602176634e-19 C, hc = 1239.841984 eV·nm,
 * hc = 1.986445857e-25 J·m); the Duane-Hunt register lam_min = hc/eV —
 * 25 kV -> 49.59 pm, 30 -> 41.33, 40 -> 31.00, 50 -> 24.80, 60 -> 20.66,
 * 100 -> 12.40, 150 -> 8.27, 87 -> 14.25, 17.5 -> 70.85 pm; the pm-form
 * lam_min(pm) = 1239.842/V(kV); the frequency face f_max = eV/h —
 * 50 kV -> 1.20899e19 Hz, 25 -> 6.04497e18, 60 -> 1.45079e19,
 * 100 -> 2.41799e19, 150 -> 3.62698e19 Hz; the c-product identity
 * f_max·lam_min = c (pinned at 50 kV); the h-measurement craft — the
 * 50.0 kV / 24.80 pm pair gives h = 6.6269e-34 J·s (dev 1.27e-4 from
 * CODATA) and the 60.0 kV / 20.66 pm pair gives h = 6.6248e-34
 * (dev 1.95e-4, the S1B computed addition — the spec's draft 6.626e-34
 * is the CODATA value itself, not the honest recovery from the rounded
 * pair); the photon-split ledger — 40 keV = 24 + 16 with 24 keV ->
 * 51.66 pm and the 16 keV remainder floor -> 77.49 pm; 20 keV ->
 * 61.99, 15 -> 82.66, 10 -> 123.98, 30 -> 41.33, 12.4 -> 99.99,
 * 6.2 -> 199.97, 17.48 keV (Mo K-alpha) -> 70.93 pm, 25 keV -> 49.59,
 * 40 keV -> 31.00 pm; the cutoff-voltage identity (a photon of E keV is
 * first admitted at V = E kV — 17.48 keV needs 17.48 kV); the inverse
 * line 1/lam_min vs V through the origin (1/lam(25) = 0.02016,
 * 1/lam(150) = 0.12098 per pm); Duane and Hunt published the cutoff law
 * in 1915.
 *
 * Quiz key [4,0,3,2,0] (probed FREE against the live 788-key bank,
 * engine-printed this run). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN engine-checked
 * arithmetic on OUR OWN values; the OpenStax UP3 Compton-context ground
 * is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Bpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the forbidden zone, the wall
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Br = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4B SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Bsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Btxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Bpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Br(x)}" y="${m4Br(y)}" font-family="${m4Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Bline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Bpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Br(x1)}" y1="${m4Br(y1)}" x2="${m4Br(x2)}" y2="${m4Br(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Bdot = (x: number, y: number, color = m4Bpal.ink, r = 4): string =>
  `<circle cx="${m4Br(x)}" cy="${m4Br(y)}" r="${r}" fill="${color}"/>`

const m4Bcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Br(cx)}" cy="${m4Br(cy)}" r="${m4Br(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Brect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Br(x)}" y="${m4Br(y)}" width="${m4Br(w)}" height="${m4Br(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Bpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Barrow = (x1: number, y1: number, x2: number, y2: number, color = m4Bpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Bline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Br(x2)},${m4Br(y2)} ${m4Br(bx + px * 4.5)},${m4Br(by + py * 4.5)} ${m4Br(bx - px * 4.5)},${m4Br(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon arrow — the X-ray quantum on its way out */
const m4Bphoton = (x1: number, y: number, x2: number, color: string, w = 2.2, zig = 7): string => {
  const n = Math.max(6, Math.round((x2 - x1) / 18))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + (i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig))
    pts.push(`${m4Br(x)},${m4Br(yy)}`)
  }
  return m4Bpoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* m4B body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the Duane-Hunt hyperbola: lam_min vs V */
const m4BFigHyperbola = (): string => {
  const X = (V: number) => 90 + (V * 720) / 160
  const Y = (lam: number) => 380 - (lam * 320) / 52
  const p: string[] = []
  // faint horizontal grid + lambda ticks
  for (const lam of [10, 20, 30, 40, 50]) {
    p.push(m4Bline(X(0), Y(lam), X(160), Y(lam), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(0) - 8, Y(lam) + 4, `${lam}`, 11.5, m4Bpal.teal, 'end'))
  }
  // vertical grid at register voltages
  for (const V of [25, 50, 75, 100, 125, 150]) {
    p.push(m4Bline(X(V), Y(0), X(V), Y(52), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(V), Y(0) + 18, `${V}`, 11.5, m4Bpal.teal, 'middle'))
  }
  // axes
  p.push(m4Barrow(X(0), Y(0), X(163), Y(0), m4Bpal.green, 2.2))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(55), m4Bpal.green, 2.2))
  p.push(m4Btxt(X(80), Y(0) + 40, 'tube voltage V (kV)', 13, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Btxt(X(0) - 6, Y(53), 'λₘᵢₙ (pm)', 13, m4Bpal.greenInk, 'end', '700'))
  // the hyperbola lam = 1239.842/V
  const pts: string[] = []
  for (let V = 23.8; V <= 160; V += 2) pts.push(`${m4Br(X(V))},${m4Br(Y(1239.842 / V))}`)
  p.push(m4Bpoly(pts, m4Bpal.orange, 2.6))
  // the register points
  for (const V of [25, 30, 40, 50, 60, 100, 150]) p.push(m4Bdot(X(V), Y(1239.842 / V), m4Bpal.red, 4.5))
  // selected labels (placed in the empty zones the curve leaves open)
  p.push(m4Bdot(X(25), Y(49.59), m4Bpal.red, 4.5))
  p.push(m4Btxt(X(25) + 8, Y(49.59) - 10, '25 kV → 49.59 pm', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(50) + 14, Y(24.80) - 22, '50 kV → 24.80 pm', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(100) - 8, Y(12.40) + 14, '100 kV → 12.40 pm', 11.5, m4Bpal.tealInk, 'end', '700'))
  p.push(m4Btxt(X(150) - 60, Y(0) - 14, '150 kV → 8.27 pm', 11.5, m4Bpal.tealInk, 'end', '700'))
  p.push(m4Barrow(X(150) - 56, Y(0) - 18, X(150) - 4, Y(8.27) + 6, m4Bpal.tealInk, 1.6))
  // the 1/V reading guide
  p.push(m4Barrow(X(128), Y(30), X(117), Y(13.5), m4Bpal.amber, 2))
  p.push(m4Btxt(X(132), Y(33), 'the wall falls as 1/V:', 12, m4Bpal.amber, 'start', '700'))
  p.push(m4Btxt(X(132), Y(49), 'double V and the floor halves', 11.5, m4Bpal.amber, 'start'))
  p.push(m4Btxt(X(160), 96, 'no tube can push a photon', 11.5, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(160), 112, 'above this wall', 11.5, m4Bpal.red, 'end', '700'))
  return m4BsvgWrap(860, 430, 'The Duane-Hunt hyperbola: the minimum wavelength lambda_min in picometres falls as one over the tube voltage, with the register points marked at 25, 30, 40, 50, 60, 100 and 150 kilovolts', p)
}

/* body figure 2 — the inverse straight line: 1/lam_min vs V */
const m4BFigInverseline = (): string => {
  const X = (V: number) => 90 + (V * 720) / 160
  const Y = (u: number) => 380 - (u * 320) / 0.14
  const p: string[] = []
  for (const u of [0.04, 0.08, 0.12]) {
    p.push(m4Bline(X(0), Y(u), X(160), Y(u), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(0) - 8, Y(u) + 4, u.toFixed(2), 11.5, m4Bpal.teal, 'end'))
  }
  for (const V of [25, 50, 75, 100, 125, 150]) {
    p.push(m4Bline(X(V), Y(0), X(V), Y(0.14), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(V), Y(0) + 18, `${V}`, 11.5, m4Bpal.teal, 'middle'))
  }
  p.push(m4Barrow(X(0), Y(0), X(163), Y(0), m4Bpal.green, 2.2))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(0.145), m4Bpal.green, 2.2))
  p.push(m4Btxt(X(80), Y(0) + 40, 'tube voltage V (kV)', 13, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Btxt(X(0) - 6, Y(0.148), '1/λₘᵢₙ (per pm)', 11.5, m4Bpal.greenInk, 'end', '700'))
  // the straight line through the origin: u = V/1239.842
  p.push(m4Bline(X(0), Y(0), X(160), Y(160 / 1239.842), m4Bpal.orange, 2.6))
  // register points
  for (const V of [25, 30, 40, 50, 60, 100, 150]) p.push(m4Bdot(X(V), Y(1 / (1239.842 / V)), m4Bpal.red, 4.5))
  p.push(m4Btxt(X(25) + 12, Y(0) - 32, '25 kV → 0.0202', 11.5, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(150) - 6, Y(0.1210) - 12, '150 kV → 0.1210', 11.5, m4Bpal.tealInk, 'end', '700'))
  // the doubling bracket 50 -> 100
  p.push(m4Bline(X(50), Y(0.0403), X(100), Y(0.0403), m4Bpal.amber, 1.6, '4 4'))
  p.push(m4Bline(X(100), Y(0.0403), X(100), Y(0.0807), m4Bpal.amber, 1.6, '4 4'))
  p.push(m4Btxt(X(102), Y(0.0605) + 22, 'double V → double 1/λₘᵢₙ', 11.5, m4Bpal.amber, 'start', '700'))
  p.push(m4Btxt(X(3), 80, 'a straight line through the origin,', 12, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(3), 98, 'slope e/(hc) — one volt always', 11.5, m4Bpal.tealInk, 'start'))
  p.push(m4Btxt(X(3), 116, 'buys the same increment of 1/λₘᵢₙ', 11.5, m4Bpal.tealInk, 'start'))
  return m4BsvgWrap(860, 430, 'The inverse straight line: one over the minimum wavelength plotted against tube voltage passes through the origin with slope e over hc, register points on the line', p)
}

/* body figure 3 — the one-electron split ledger: 40 keV = 24 + 16 */
const m4BFigCascade = (): string => {
  const p: string[] = []
  // the incoming electron
  p.push(m4Barrow(30, 96, 118, 96, m4Bpal.tealInk, 2.4))
  p.push(m4Btxt(64, 78, 'electron', 12, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Btxt(64, 118, '40 keV', 12.5, m4Bpal.tealInk, 'middle', '700'))
  // the full bar (12 px per keV, 40 keV = 480 px)
  p.push(m4Brect(120, 74, 480, 44, m4Bpal.panel, m4Bpal.green, 2))
  p.push(m4Bline(408, 74, 408, 118, m4Bpal.orange, 2.6))
  p.push(m4Btxt(264, 100, 'photon 1: 24 keV', 13, m4Bpal.orange, 'middle', '700'))
  p.push(m4Btxt(504, 100, 'the remainder: 16 keV', 12.5, m4Bpal.amber, 'middle', '700'))
  // the total bracket
  p.push(m4Btxt(360, 62, 'all the electron had: 40 keV', 12.5, m4Bpal.greenInk, 'middle', '700'))
  // the two photons leave as waves
  p.push(m4Bphoton(180, 158, 300, m4Bpal.orange, 2.4))
  p.push(m4Btxt(240, 186, 'λ = 51.66 pm', 12.5, m4Bpal.orange, 'middle', '700'))
  p.push(m4Bphoton(438, 158, 558, m4Bpal.amber, 2.4))
  p.push(m4Btxt(498, 186, 'floor photon: λ = 77.49 pm', 12.5, m4Bpal.amber, 'middle', '700'))
  p.push(m4Btxt(504, 204, 'if the remainder quits in one jump', 11, m4Bpal.teal, 'middle'))
  // the ledger line
  p.push(m4Brect(120, 232, 480, 40, m4Bpal.panel2, m4Bpal.sep, 1.6, 6))
  p.push(m4Btxt(360, 257, 'the ledger balances: 24 + 16 = 40 keV — nothing created, nothing lost', 12.5, m4Bpal.greenInk, 'middle', '700'))
  return m4BsvgWrap(860, 300, 'The split ledger for one 40 kiloelectronvolt electron: a 24 kiloelectronvolt photon of wavelength 51.66 picometres leaves a 16 kiloelectronvolt remainder whose own floor photon has wavelength 77.49 picometres', p)
}

/* body figure 4 — the continuum shape on the energy axis, with the cliff */
const m4BFigCliff = (): string => {
  const X = (E: number) => 90 + (E * 720) / 60
  const Y = (I: number) => 380 - I
  const p: string[] = []
  for (const E of [10, 20, 30, 40, 50, 60]) {
    p.push(m4Bline(X(E), Y(0), X(E), Y(320), m4Bpal.grid, 1, '2 6'))
    p.push(m4Btxt(X(E), Y(0) + 18, `${E}`, 11.5, m4Bpal.teal, 'middle'))
  }
  p.push(m4Barrow(X(0), Y(0), X(64), Y(0), m4Bpal.green, 2.2))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(335), m4Bpal.green, 2.2))
  p.push(m4Btxt(X(30), Y(0) + 40, 'photon energy (keV) — the 50 kV beam', 13, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Btxt(X(0) - 6, Y(320), 'intensity', 13, m4Bpal.greenInk, 'end', '700'))
  // the bremsstrahlung shape: fast rise, broad hump, decay into the cliff
  const pts: string[] = [`${m4Br(X(0))},${m4Br(Y(0))}`]
  for (let E = 0.5; E <= 50.01; E += 0.5) {
    const I = 320 * (E / 12) * Math.exp(1 - E / 12)
    pts.push(`${m4Br(X(E))},${m4Br(Y(I))}`)
  }
  p.push(m4Bpoly(pts, m4Bpal.orange, 2.8))
  // the cliff at 50 keV (labels hang left of the wall line)
  p.push(m4Bline(X(50), Y(0), X(50), Y(320), m4Bpal.red, 2.4, '6 4'))
  p.push(m4Bdot(X(50), Y(56), m4Bpal.red, 5))
  p.push(m4Btxt(X(50) - 10, 80, 'THE CLIFF — nothing beyond E = eV = 50 keV', 12.5, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(50) - 10, 96, 'f_max = eV/h = 1.20899×10¹⁹ Hz', 12, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(50) - 10, 112, 'the same wall in wavelength: λₘᵢₙ = 24.80 pm', 12, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(X(8), 40, 'the soft side has no wall — filtration decides where the observed tail ends', 12, m4Bpal.tealInk, 'start', '700'))
  p.push(m4Btxt(X(26), 150, 'most photons land mid-spectrum', 11.5, m4Bpal.amber, 'start', '700'))
  p.push(m4Barrow(X(25), 158, X(16), 106, m4Bpal.amber, 1.8))
  return m4BsvgWrap(860, 430, 'The continuum shape on the energy axis for a 50 kilovolt beam: intensity rises smoothly, humps mid-spectrum and ends in a sharp cliff at 50 kiloelectronvolts, while the soft side carries no wall', p)
}

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m4BsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m4Bsvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m4B solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the 40 keV cascade audit */
const m4BSolCascade = (): string => {
  const p: string[] = []
  p.push(m4Brect(40, 30, 380, 34, m4Bpal.panel, m4Bpal.green, 1.8))
  p.push(m4Bline(268, 30, 268, 64, m4Bpal.orange, 2.4))
  p.push(m4Btxt(154, 52, '24 keV', 12, m4Bpal.orange, 'middle', '700'))
  p.push(m4Btxt(324, 52, '16 keV', 12, m4Bpal.amber, 'middle', '700'))
  p.push(m4Btxt(230, 20, "the electron's 40 keV", 11.5, m4Bpal.greenInk, 'middle', '700'))
  p.push(m4Bphoton(90, 92, 170, m4Bpal.orange, 2.2, 5))
  p.push(m4Btxt(130, 120, 'λ = 51.66 pm', 11.5, m4Bpal.orange, 'middle', '700'))
  p.push(m4Bphoton(300, 92, 380, m4Bpal.amber, 2.2, 5))
  p.push(m4Btxt(340, 120, 'λ = 77.49 pm', 11.5, m4Bpal.amber, 'middle', '700'))
  p.push(m4Btxt(230, 152, '24 + 16 = 40 keV — the ledger balances', 11.5, m4Bpal.greenInk, 'middle', '700'))
  return m4Bsvg(460, 170, 'The cascade audit: the 40 kiloelectronvolt bar splits into 24 and 16, each piece carrying its own wavelength', p)
}

/* solution figure — the cutoff gate for the Mo K-alpha photon */
const m4BSolCutoff = (): string => {
  const X = (lam: number) => 50 + ((lam - 68) * 360) / 6
  const p: string[] = []
  // forbidden zone left of the wall
  p.push(m4Brect(X(68), 70, X(70.85) - X(68), 26, m4Bpal.panel2, '', 0, 3))
  p.push(m4Btxt(X(69.4), 88, 'forbidden: λ < λₘᵢₙ', 11, m4Bpal.red, 'middle', '700'))
  // the axis
  p.push(m4Barrow(X(68), 96, X(74.3), 96, m4Bpal.green, 2))
  for (const lam of [68, 69, 70, 71, 72, 73, 74]) {
    p.push(m4Bline(X(lam), 92, X(lam), 100, m4Bpal.teal, 1.4))
    p.push(m4Btxt(X(lam), 116, `${lam}`, 10.5, m4Bpal.teal, 'middle'))
  }
  p.push(m4Btxt(X(71.2), 138, 'wavelength (pm)', 11.5, m4Bpal.greenInk, 'middle', '700'))
  // the wall at 70.85 and the photon at 70.93 — 4.8 px apart, honestly scaled
  p.push(m4Bline(X(70.85), 60, X(70.85), 96, m4Bpal.red, 2.4))
  p.push(m4Bdot(X(70.93), 83, m4Bpal.orange, 5))
  p.push(m4Btxt(X(70.85), 50, 'λₘᵢₙ at 17.5 kV = 70.85 pm', 11, m4Bpal.red, 'middle', '700'))
  p.push(m4Btxt(X(70.93), 68, 'Mo Kα: 70.93 pm', 11, m4Bpal.orange, 'middle', '700'))
  p.push(m4Btxt(X(72.6), 88, 'allowed', 11, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Btxt(X(71.2), 160, 'the gate opens when the wall moves LEFT of the photon', 11.5, m4Bpal.tealInk, 'middle', '700'))
  return m4Bsvg(460, 175, 'The cutoff gate: at 17.5 kilovolts the minimum wavelength is 70.85 picometres, just short of the 70.93 picometre molybdenum K-alpha photon, which is therefore admitted', p)
}

/* solution figure — the two faces of one wall */
const m4BSolFaces = (): string => {
  const p: string[] = []
  // left panel: the frequency wall rises linearly with V
  p.push(m4Btxt(120, 24, 'THE FREQUENCY FACE', 11.5, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Barrow(30, 120, 210, 120, m4Bpal.green, 1.8))
  p.push(m4Barrow(30, 120, 30, 40, m4Bpal.green, 1.8))
  p.push(m4Bline(30, 120, 196, 46, m4Bpal.orange, 2.4))
  p.push(m4Btxt(118, 136, 'V (kV)', 11, m4Bpal.teal, 'middle'))
  p.push(m4Btxt(22, 40, 'f_max', 11, m4Bpal.orange, 'end', '700'))
  p.push(m4Btxt(120, 158, 'f_max = eV/h — rises linearly with V', 11, m4Bpal.amber, 'middle', '700'))
  // right panel: the wavelength floor falls as 1/V
  p.push(m4Btxt(400, 24, 'THE WAVELENGTH FACE', 11.5, m4Bpal.tealInk, 'middle', '700'))
  p.push(m4Barrow(310, 120, 490, 120, m4Bpal.green, 1.8))
  p.push(m4Barrow(310, 120, 310, 40, m4Bpal.green, 1.8))
  const pts: string[] = []
  for (let V = 2; V <= 100; V += 4) pts.push(`${m4Br(310 + V * 1.8)},${m4Br(120 - (1400 / (V + 12)) * 0.55)}`)
  p.push(m4Bpoly(pts, m4Bpal.red, 2.4))
  p.push(m4Btxt(400, 136, 'V (kV)', 11, m4Bpal.teal, 'middle'))
  p.push(m4Btxt(302, 40, 'λₘᵢₙ', 11, m4Bpal.red, 'end', '700'))
  p.push(m4Btxt(400, 158, 'λₘᵢₙ = hc/eV — falls as 1/V', 11, m4Bpal.amber, 'middle', '700'))
  // the identity footer
  p.push(m4Brect(150, 176, 220, 26, m4Bpal.panel2, m4Bpal.sep, 1.4, 5))
  p.push(m4Btxt(260, 194, 'one wall: f_max·λₘᵢₙ = c', 11.5, m4Bpal.greenInk, 'middle', '700'))
  return m4Bsvg(520, 210, 'The two faces of the cutoff: the frequency wall rises linearly with voltage, the wavelength floor falls as one over voltage, and their product is c', p)
}

/* solution figure — the Duane-Hunt line with the measured pair ringed */
const m4BSolHline = (): string => {
  const X = (V: number) => 50 + (V * 360) / 160
  const Y = (u: number) => 160 - (u * 120) / 0.14
  const p: string[] = []
  p.push(m4Barrow(X(0), Y(0), X(165), Y(0), m4Bpal.green, 1.8))
  p.push(m4Barrow(X(0), Y(0), X(0), Y(0.145), m4Bpal.green, 1.8))
  p.push(m4Bline(X(0), Y(0), X(160), Y(160 / 1239.842), m4Bpal.orange, 2.2))
  p.push(m4Btxt(X(80), Y(0) + 22, 'V (kV)', 11, m4Bpal.teal, 'middle'))
  p.push(m4Btxt(X(0) - 4, Y(0.143), '1/λₘᵢₙ', 11, m4Bpal.teal, 'end', '700'))
  // the 50 kV reference pair and the ringed 60 kV measured pair
  p.push(m4Bdot(X(50), Y(1 / 24.80), m4Bpal.teal, 4))
  p.push(m4Btxt(X(50) - 12, Y(1 / 24.80) + 18, '50 kV pair', 10.5, m4Bpal.teal, 'end'))
  p.push(m4Bcircle(X(60), Y(1 / 20.66), 9, m4Bpal.red, 2.2))
  p.push(m4Bdot(X(60), Y(1 / 20.66), m4Bpal.red, 4))
  p.push(m4Btxt(X(60) + 14, Y(0) - 20, 'the measured pair:', 11, m4Bpal.red, 'start', '700'))
  p.push(m4Btxt(X(60) + 14, Y(0) - 6, '60.0 kV, 20.66 pm', 11, m4Bpal.red, 'start', '700'))
  p.push(m4Btxt(X(4), 60, 'the slope of this line', 11, m4Bpal.amber, 'start', '700'))
  p.push(m4Btxt(X(4), 74, 'IS e/(hc) — one line,', 11, m4Bpal.amber, 'start'))
  p.push(m4Btxt(X(4), 88, 'one Planck constant', 11, m4Bpal.amber, 'start'))
  return m4Bsvg(460, 200, 'The Duane-Hunt line: one over the measured minimum wavelength against tube voltage, with the 60 kilovolt 20.66 picometre pair ringed on the line whose slope gives h', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4B: Lesson = {
  id: 'mod-the-continuous-limit',
  number: '4.2',
  title: 'The Continuous Limit',
  concepts: [
    'the bremsstrahlung continuum',
    'the Duane-Hunt law',
    'the short-wavelength limit λₘᵢₙ = hc/eV',
    'the frequency cliff f_max = eV/h',
    'the cutoff cliff at E = eV',
    'the photon-split ledger',
    'the h-measurement craft',
    'the soft end and filtration',
  ],
  objectives: [
    'explain why one stopped electron can emit photons of any energy up to eV — and why many electrons make the continuum',
    'derive the Duane-Hunt limit λₘᵢₙ = hc/eV from energy conservation and evaluate it at any tube voltage',
    'convert between the two faces of the limit — λₘᵢₙ = hc/eV and f_max = eV/h — using f_max·λₘᵢₙ = c',
    'read the register: λₘᵢₙ at 25, 30, 40, 50, 60, 87, 100 and 150 kV, and the doubling law (double V, halve λₘᵢₙ)',
    "run the photon-split ledger: from a split of one electron's energy to the wavelength of each piece",
    'recover h from a measured (V, λₘᵢₙ) pair and state the honest deviation from the CODATA value',
  ],
  prerequisites: ['mod-production-register', 'mod-einsteins-equation'],
  sources: ['codata-2018', 'duane-hunt-law', 'openstax-up3-compton'],
  blocks: [
    { kind: 'para', text: "Lesson 4.1 left us inside a working tube and read a full spectrum off a molybdenum target: a smooth hill with sharp spikes standing on it. The spikes are the characteristic lines — that story is lesson 4.3's. This lesson owns the smooth hill, the bremsstrahlung continuum, and it owns the one feature of that hill no classical argument can produce: a cliff. Turn the tube voltage up and the whole hill hardens toward a floor no photon ever crosses; turn it down and the floor retreats to softer wavelengths. A continuous spectrum with a perfectly sharp edge is a quantum signature twice over — continuous because photons arrive in all sizes, edged because no photon can carry more than one electron's whole budget. The edge has a name (the Duane-Hunt limit), a formula (λₘᵢₙ = hc/eV), and — the real prize — it is Planck's constant made visible in a laboratory basement." },

    { kind: 'heading', text: 'Why the Continuum Exists' },
    { kind: 'para', text: "Begin with one electron. It arrives at the anode carrying kinetic energy eV — at 50 kV that is exactly 50 keV, since one electron accelerated through one volt gains one electron-volt. (Ch.2's photoelectric engine runs in reverse here: there, light paid electrons out of metal; here, voltage pays electrons into a beam.) Inside the metal the electron meets the strong electric fields of nuclei and other electrons, scatters off them, changes direction, and sheds energy into the electromagnetic field — in quanta. Each shed quantum is an X-ray photon. Nothing in the rules fixes how much the electron must give up per encounter: it may lose all 50 keV in a single hard stop, or 24 keV here and 16 keV there, or a long scrape of tiny payouts. Any fraction of the budget is a legal photon." },
    { kind: 'para', text: "Now multiply. One milliampere of tube current means 6.2415×10¹⁵ electrons striking the target every second; a 100 mA medical tube runs a hundred times that. Every one of those electrons writes its own private photon ledger — its own split of its own eV — and the beam's spectrum is the sum of trillions of such ledgers written per second. One electron alone would emit a handful of discrete photons at whatever fractions it happened to pay out. A torrent of electrons, each stopping through a different random sequence of scatterings, fills in every fraction of the budget: the result is the continuum, smooth because it is a census, not a melody." },
    { kind: 'callout', tone: 'insight', title: 'One budget, one ceiling', text: "Energy conservation does not care how clever the cascade is: the sum of every photon's energy from one electron is exactly the kinetic energy that electron arrived with, eV. So the strongest photon the whole tube can ever deliver is one electron's entire budget cashed in a single step — a photon of energy eV. That single sentence contains the entire content of this lesson; everything else is arithmetic." },
    { kind: 'para', text: "For example, follow one 40 keV electron through three legal stopping histories and watch the wavelengths each payout buys (λ = hc/E, with E the photon energy in keV):" },
    { kind: 'list', marker: 'roman', items: [
      "all 40 keV in one stop — one photon at the cliff, λ = 31.00 pm;",
      "a 24 keV payout (λ = 51.66 pm) leaving a 16 keV remainder whose own floor photon sits at λ = 77.49 pm — the split audited in the cascade figure below;",
      "a 30 keV payout (λ = 41.33 pm) then a 10 keV tail (λ = 123.98 pm) — the same total energy, a harder first ledger.",
    ] },
    { kind: 'para', text: "Classical electrodynamics — the physics of ch.1's first failure — knew how an accelerating charge radiates, and it predicted a continuum, but a continuum with no edge: an electron decelerating in a target should sweep smoothly through every frequency, with nothing special anywhere. The edge is pure quantum bookkeeping. It exists because energy is delivered in electrons of fixed budget eV and carried away in photons of quantized energy hν; the sharpest photon is the full-budget cash-out. Duane and Hunt mapped this edge experimentally in 1915 and found it behaved exactly as the bookkeeping demands — the limit moved with the tube voltage and with nothing else. That experiment is one of the cleanest early proofs that ch.2's photon picture governs X-rays as strictly as visible light." },
    { kind: 'para', text: "The cliff-shape figure below assembles the whole story on one axis. The 50 kV beam's intensity rises smoothly from the soft end, humps in the mid-spectrum where most photons land, and then — at photon energy E = eV = 50 keV — drops vertically to nothing: the cutoff cliff, beyond which sits exactly nothing, at any target, at any dose. Read on the frequency axis, the cliff stands at f_max = eV/h = 1.20899×10¹⁹ Hz; read on the wavelength axis, the same wall is λₘᵢₙ = 24.80 pm. One wall, two coordinates — and the rest of this lesson is learning to operate it." },
    { kind: 'figure', caption: "The continuum shape on the photon-energy axis for a 50 kV beam: a smooth rise, a mid-spectrum hump, and the vertical cutoff cliff at E = eV = 50 keV (f_max = 1.20899×10¹⁹ Hz; λₘᵢₙ = 24.80 pm). The soft side carries no wall — filtration decides where the observed tail ends.", svg: m4BFigCliff() },
    { kind: 'terms', items: [
      { term: 'bremsstrahlung', def: "German for braking radiation: the X-rays emitted when a fast electron decelerates in the electric fields inside a target. The bremsstrahlung mechanism produces the continuous spectrum, and it is the only emitter whose reach is set by the tube voltage alone." },
      { term: 'the continuous spectrum (the continuum)', def: "The smooth part of the X-ray spectrum: photons at every energy from nearly zero up to the cutoff eV, present because trillions of electrons each pay out their own random fractions." },
      { term: 'the short-wavelength limit (Duane-Hunt limit)', def: "The minimum wavelength the continuum can contain, λₘᵢₙ = hc/eV — the wavelength of the photon that carries one electron's full energy. Named for Duane and Hunt, who measured the edge in 1915." },
      { term: 'the cutoff cliff', def: "The abrupt end of the spectrum at photon energy E = eV — equivalently at frequency f_max = eV/h or wavelength λₘᵢₙ = hc/eV. Nothing exists beyond it, at any voltage, for any target." },
      { term: 'the photon-split ledger', def: "The energy audit of one electron's stop: each payout becomes a photon of wavelength λ = hc/E, the pieces sum to eV, and every partial remainder carries its own smaller ceiling." },
      { term: 'the soft end', def: "The long-wavelength side of the continuum, where no voltage limit exists; the observed edge there is set by absorption in the anode, the window and any filtration — not by the emission physics." },
    ] },

    { kind: 'heading', text: 'The Sharpest Possible Photon' },
    { kind: 'para', text: "Consider the extreme event on purpose. One electron of energy eV meets the target and stops — and suppose, against the odds, that it delivers everything in one act: one photon takes the whole budget. The photon's energy is then eV, the largest the tube can ever produce, and through ch.2's Planck relation it has a definite frequency and wavelength. Every other stopping history — any split, any scrape — produces photons of smaller energy and longer wavelength. So the full-budget photon is not merely the strongest photon available; it is the boundary marker of the entire spectrum. One line of algebra makes the boundary exact." },
    { kind: 'derivation', title: 'The Duane-Hunt limit from energy conservation', statement: "An electron of charge $e$ accelerated through voltage $V$ arrives with kinetic energy $eV$ and stops in the target. Find the minimum wavelength the emitted continuum can contain.", steps: [
      { label: 'The incoming budget', formula: 'E_{\\text{in}} = eV', explanation: "One electron through one volt gains one electron-volt of kinetic energy — the tube voltage is the energy budget in eV units, read directly off the dial." },
      { label: 'The photon it can buy', formula: 'E_{\\gamma} = h\\nu = \\frac{hc}{\\lambda}', explanation: "A photon of frequency ν and wavelength λ carries Planck's constant times its frequency — ch.2's energy currency, now spent by electrons instead of paying them." },
      { label: 'The conservation wall', formula: '\\frac{hc}{\\lambda} \\le eV', explanation: "The emitted photon cannot carry more energy than the electron arrived with. Equality is the extreme single-step stop; every strict inequality is a softer photon." },
      { label: 'Invert for the floor', formula: '\\lambda \\ge \\lambda_{\\min} = \\frac{hc}{eV}', explanation: "Turning the energy wall inside out makes it a wavelength floor: a shorter wavelength would demand more energy than any electron owns." },
      { label: 'The practical picometre form', formula: '\\lambda_{\\min}(\\text{pm}) = \\frac{1239.842}{V(\\text{kV})}', explanation: "Insert hc = 1239.842 eV·nm (CODATA-2018) and divide by the voltage in kilovolts — one division gives the floor to four significant figures." },
    ], result: "λₘᵢₙ = hc/eV — the Duane-Hunt limit. A floor set by the voltage alone; with hc = 1239.842 eV·nm the working form is λₘᵢₙ(pm) = 1239.842/V(kV)." },
    { kind: 'equation', latex: '\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1239.842\\ \\text{eV}\\cdot\\text{nm}}{V}, \\tag{1}', note: "where V is the tube voltage; taking V in kilovolts makes λₘᵢₙ come out in picometres directly. The same wall in frequency units is f_max = eV/h — equation (2) below." },
    { kind: 'para', text: "Read the formula's silences as carefully as its content. No target material appears in it: tungsten, molybdenum, copper or any other anode share one λₘᵢₙ at the same voltage, because the limit is pure energy bookkeeping and the target only supplies the braking fields. No filament current appears either: current sets how many electrons stop per second — the intensity — not how hard any single photon can be. Only V enters, and it enters as one over V: double the voltage and the floor halves. The register of the next section is just this one division, performed seven times." },
    { kind: 'callout', tone: 'definition', title: 'Short-wavelength limit — the formal statement', text: "A tube running at voltage V is said to produce a continuous spectrum bounded below by the short-wavelength limit λₘᵢₙ if no emitted photon has a wavelength smaller than λₘᵢₙ = hc/eV. Thus, λₘᵢₙ = hc/eV ⟺ E_max = eV: the wavelength floor and the energy ceiling are the same statement written in the two currencies of light." },
    { kind: 'para', text: "The hyperbola figure below plots the law across the working range of tube voltages, with the register points marked. At 25 kV the floor sits at 49.59 pm; at 30 kV it drops to 41.33 pm; at 40 kV, 31.00 pm; at 50 kV, 24.80 pm; at 60 kV, 20.66 pm; at 100 kV, 12.40 pm; and a 150 kV therapy-scale tube pushes its floor to 8.27 pm. Watch the two halving pairs the curve makes visible: from 25 to 50 kV the floor halves (49.59 → 24.80 pm), and from 50 to 100 kV it halves again (24.80 → 12.40 pm). The curve also shows why the soft end is crowded: near the origin the hyperbola climbs steeply — small voltages confine the whole spectrum to long wavelengths — while at high voltage the curve flattens and each extra kilovolt buys less hardening than the one before." },
    { kind: 'figure', caption: "The Duane-Hunt hyperbola: the wavelength floor λₘᵢₙ = 1239.842/V(kV) pm falls as 1/V. The marked points are the register read in the table below; the two halving pairs (25 → 50 and 50 → 100 kV) ride the same curve.", svg: m4BFigHyperbola() },

    { kind: 'heading', text: 'The Duane-Hunt Register' },
    { kind: 'para', text: "A register is a table you can operate without re-deriving. The engine behind every row is the same single division, λₘᵢₙ(pm) = 1239.842/V(kV), so the register rewards two habits: sanity-check any quoted λₘᵢₙ by one division, and use the halving pairs as a built-in lie detector — any table in which doubling the voltage fails to halve the floor is misprinted somewhere. The frequency column is the second face of the same wall, f_max = eV/h, worth glancing at now because the next section reads it in full." },
    { kind: 'table', caption: "The Duane-Hunt register: λₘᵢₙ = 1239.842/V(kV) pm and f_max = eV/h, computed from CODATA-2018 constants and rounded to four significant figures (five where the fifth is meaningful)", head: ['tube voltage V (kV)', 'λₘᵢₙ (pm)', 'f_max (Hz)', 'the halving companion'], rows: [
      ['25', '49.59', '6.04497×10¹⁸', '50 kV halves it: 24.80 pm'],
      ['30', '41.33', '7.25397×10¹⁸', '60 kV halves it: 20.66 pm'],
      ['40', '31.00', '9.67196×10¹⁸', '—'],
      ['50', '24.80', '1.20899×10¹⁹', '100 kV halves it: 12.40 pm'],
      ['60', '20.66', '1.45079×10¹⁹', '—'],
      ['87', '14.25', '2.10365×10¹⁹', 'the radiography workhorse of lesson 4.5'],
      ['100', '12.40', '2.41799×10¹⁹', '—'],
      ['150', '8.27', '3.62698×10¹⁹', 'therapy scale'],
    ] },
    { kind: 'para', text: "Two rows deserve a second look. The 87 kV row is the radiography workhorse — lesson 4.5 builds a whole tube around it — and its floor at 14.25 pm means the hardest photon in that beam carries 87 keV: by the conservation argument, the cutoff photon's energy in keV always equals the voltage in kV, an identity worth memorizing in both directions. And the register runs the admission test of lesson 4.1's Mo Kα spike backwards: the 17.48 keV molybdenum photon (λ = 70.93 pm) first appears the moment λₘᵢₙ drops below 70.93 pm, which by one division happens at V = 17.48 kV. A characteristic line is admitted exactly when the continuum's wall passes its energy — no spike can exist below its own threshold voltage." },
    { kind: 'callout', tone: 'warn', title: 'The floor is not the peak', text: "λₘᵢₙ is a boundary, not a brightness. The cliff photon — the one at λₘᵢₙ — is the rarest photon in the beam, because full-budget single-step stops are the least likely stopping history. The continuum is densest mid-spectrum; a spectrum misread as brightest at the cutoff will mispredict every detector reading. Intensity is lesson 4.1's ledger (I ∝ Z·i·V²); this lesson's law only bounds the spectrum's reach." },
    { kind: 'example', title: "Read the register twice: λₘᵢₙ at 30 kV, then verify the halving law at 60 kV", steps: [
      "Sol. Split the direct read from the halving check.",
      "Take the direct division: λₘᵢₙ = 1239.842/30 = 41.328 pm → 41.33 pm at four significant figures.",
      "Now, the companion voltage: 60 kV gives λₘᵢₙ = 1239.842/60 = 20.664 pm → 20.66 pm.",
      "Check the halving law: 41.328/2 = 20.664 — doubling the voltage has halved the floor to the last digit, exactly the 1/V law.",
      "Hence λₘᵢₙ(30 kV) = 41.33 pm and λₘᵢₙ(60 kV) = 20.66 pm, with 20.66 = 41.33/2 confirming the register against itself.",
    ], answer: "λₘᵢₙ = 41.33 pm at 30 kV and 20.66 pm at 60 kV — the doubling law exact to rounding" },

    { kind: 'heading', text: 'The Frequency Face' },
    { kind: 'para', text: "Divide the energy wall E ≤ eV by Planck's constant and the same physics appears in frequency units: f_max = eV/h. This is the face that energy-sensitive detectors read, and it has a property the wavelength face hides: it is linear in V. Double the voltage and the cliff frequency doubles — no hyperbola, no curvature, just a straight law of slope e/h. At 50 kV the cliff stands at f_max = 1.20899×10¹⁹ Hz; at 100 kV it stands at 2.41799×10¹⁹ Hz, exactly twice. Frequency is the natural currency for absorption edges and detector thresholds, which respond to photon energy; wavelength is the natural currency for crystals, which respond to path differences. Same wall, two currencies, and the exchange rate between them is c." },
    { kind: 'equation', latex: 'f_{\\max} = \\frac{eV}{h}, \\qquad f_{\\max} \\cdot \\lambda_{\\min} = c, \\tag{2}', note: "the frequency cliff and the wavelength floor are one wall: multiply them and the tube cancels — f_max·λₘᵢₙ = (eV/h)(hc/eV) = c. At 50 kV the register values 1.20899×10¹⁹ Hz and 24.80 pm multiply back to c within their own rounding." },
    { kind: 'para', text: "The product identity f_max·λₘᵢₙ = c deserves a slow read, because it is easy to mistake for a coincidence of this particular law. It is not: it is the statement that the two faces describe the same photon. The cliff photon — the full-budget cash-out — has frequency f_max and wavelength λₘᵢₙ simultaneously, and any photon's frequency and wavelength are locked together by c. What the identity really says is that voltage arithmetic done in energy units and voltage arithmetic done in wavelength units must agree, and the agreement is exact because both faces came from the same conservation wall. When an exercise hands you one face, the other is one division or one multiplication away — no physics left to do." },
    { kind: 'para', text: "Plot the wall as 1/λₘᵢₙ against V — the inverse-line figure below — and the hyperbola straightens into a ray through the origin. Every register point lands on the same straight line: 25 kV sits at 0.0202 per pm, 150 kV at 0.1210 per pm, and the halving pairs become doubling pairs (50 kV at 0.0403 per pm, 100 kV at 0.0806 per pm — exactly double). The slope of this line is e/(hc): one volt of acceleration buys the same increment of inverse wavelength always, which is the linear law in its cleanest form. This is also the plot the h-measurement craft uses, because a straight line with a known slope is the most honest measuring instrument physics has." },
    { kind: 'figure', caption: "The inverse straight line: 1/λₘᵢₙ = eV/(hc) against tube voltage — through the origin, slope e/(hc), every register point on the line, and the 50 → 100 kV doubling shown as the bracket.", svg: m4BFigInverseline() },
    { kind: 'callout', tone: 'insight', title: 'Why straighten a curve?', text: "A hyperbola hides its constants in curvature; a line through the origin prints them in its slope. Duane and Hunt's 1915 plot was this straight line, and its measured slope handed over e/(hc) — hence h — with no X-ray wavelength standards to trust beyond the diffracting crystal itself. Whenever a law of the form one-over-something appears, ask what plotting the reciprocal buys. Here it buys linearity, one shared slope for every target, and the cleanest h-measurement of the pre-electronics era." },

    { kind: 'heading', text: 'Measuring h from the Cliff' },
    { kind: 'para', text: "Turn the register into a measuring instrument. The wavelength floor λₘᵢₙ = hc/eV contains exactly one unverified constant — h. Everything else is metrology within reach of a good laboratory: the tube voltage V is read off a calibrated divider, and λₘᵢₙ is the extrapolated edge of the continuum as sorted by a crystal spectrometer (the Bragg geometry of lesson 4.5 does the sorting). Rearranged, the law is a Planck-constant meter: h = eV·λₘᵢₙ/c. Duane and Hunt published this route in 1915 — a direct measurement of h from the X-ray cliff, independent of the photoelectric route ch.2 took through Einstein's equation, and it agreed." },
    { kind: 'para', text: "The craft lies in reading the edge honestly. The cliff is not a vertical wall in the recorded spectrum — detection efficiency, target self-absorption and filtration all tilt it — so the experimentalist extrapolates the steep high-frequency side back to zero intensity and takes that intercept as λₘᵢₙ. Three numbers then enter: the electron charge e, fixed by definition at 1.602176634×10⁻¹⁹ C since the 2019 SI revision; the voltage; and the wavelength. Multiply eV to get the electron's budget in joules, divide the wavelength by c to get the photon's period, and the product is Planck's constant itself. The Illustration below runs one full measurement." },
    { kind: 'example', title: "Recover h from one Duane-Hunt measurement: a 50.0 kV tube whose extrapolated edge reads 24.80 pm", steps: [
      "Sol. Split the budget, the period, and the product.",
      "Take the electron's budget: eV = 1.602176634×10⁻¹⁹ × 5.0000×10⁴ = 8.0109×10⁻¹⁵ J.",
      "Now, the photon's period at the edge: λₘᵢₙ/c = 2.480×10⁻¹¹/2.99792×10⁸ = 8.2724×10⁻²⁰ s.",
      "Now, multiply — h = eV·λₘᵢₙ/c = 8.0109×10⁻¹⁵ × 8.2724×10⁻²⁰ = 6.6269×10⁻³⁴ J·s.",
      "Check against CODATA-2018: h = 6.62607×10⁻³⁴ J·s, so this measurement reads high by 1.27×10⁻⁴ in relative terms — about 0.013%, honest for an edge read to four figures.",
      "Hence the cliff measured h = 6.6269×10⁻³⁴ J·s — Planck's constant pulled straight out of a tube voltage and a wavelength.",
    ], answer: "h = 6.6269×10⁻³⁴ J·s (deviation 1.27×10⁻⁴ above the CODATA-2018 value 6.62607×10⁻³⁴)" },
    { kind: 'para', text: "The deviation is this lesson's honesty note. Reading the edge as 24.80 pm — four significant figures — already rounds the input by up to half a unit in the last place, and that rounding lands almost one-to-one in h. Run the same craft on a second pair and watch the spread: a tube at 60.0 kV with its edge read at 20.66 pm returns h = 6.6248×10⁻³⁴ J·s, now 1.95×10⁻⁴ below CODATA. Two honest measurements, one 0.013% high and one 0.020% low, bracket the true value — which is exactly what a four-figure edge can promise. Every λₘᵢₙ in this chapter's register carries the same rounding contract." },

    { kind: 'heading', text: 'The Split Ledger' },
    { kind: 'para', text: "The continuum is not built from cliff photons; it is built from splits. When an electron pays out in installments, each installment becomes its own photon, and each installment's wavelength comes from the same hc/E division — smaller energy, longer wavelength, with no emission-side floor except zero energy itself. The cascade figure below audits one electron's two-step stop: a 40 keV electron pays 24 keV into one photon (λ = 51.66 pm) and carries a 16 keV remainder, whose own single-step floor sits at λ = 77.49 pm. Read the figure's bookkeeping bar carefully: the energies sum (24 + 16 = 40 keV), but the wavelengths do not — 51.66 + 77.49 is a meaningless sum. The ledger balances in energy, never in wavelength." },
    { kind: 'para', text: "The remainder's floor deserves its name. The 16 keV that survives the first payout is still a legal X-ray budget, and the hardest photon it can ever produce is 16 keV — wavelength 77.49 pm, computed by the same 1239.842/16 division. If the remainder splits again — say 10 keV out (λ = 123.98 pm) and 6 keV carried on — each new generation brings its own smaller ceiling, and the spectrum inherits photons from every generation at once. That is the microscopic origin of the smooth hill: not one electron's story but the sum over trillions of electrons, each writing a different cascade, every fraction of the original eV represented." },
    { kind: 'figure', caption: "The split ledger for one 40 keV electron: the 24 keV first payout emits at λ = 51.66 pm and leaves a 16 keV remainder whose floor photon is λ = 77.49 pm. The bar carries energy conservation; each wavelength reads off λ = 1239.842/E(keV) pm.", svg: m4BFigCascade() },
    { kind: 'para', text: "One discipline keeps every ledger honest: convert energy to wavelength only after the energies are known, and never add wavelengths. The conversion is the same one-division engine — λ(pm) = 1239.842/E(keV) — applied to any piece, and it closes on itself: a 24 keV photon carries λ = 51.66 pm, and dividing 1239.842 by 51.66 returns 24 keV. Every wavelength in this lesson, from the 31.00 pm cliff of a 40 keV budget down to the 199.97 pm of a 6.2 keV soft photon, is one division away from its energy. The exercises below drill exactly this two-way traffic." },
    { kind: 'example', title: "Two-step stop, two wavelengths: a 40 keV electron pays 30 keV, then 10 keV", steps: [
      "Sol. Split the two payouts and convert each.",
      "Take the first payout: E₁ = 30 keV → λ₁ = 1239.842/30 = 41.33 pm.",
      "Now, the remainder and its payout: 40 − 30 = 10 keV → λ₂ = 1239.842/10 = 123.98 pm.",
      "Check the ledger: 30 + 10 = 40 keV — the budgets sum, while the wavelengths 41.33 and 123.98 pm do not (nor should they).",
      "Check the ceiling: each payout's wavelength sits above the parent electron's cliff at λₘᵢₙ = 1239.842/40 = 31.00 pm, as every legal photon must.",
      "Hence the stop emits 41.33 pm and then 123.98 pm — a harder first ledger than the 24-then-16 split, drawn from the same 40 keV electron.",
    ], answer: "λ₁ = 41.33 pm (30 keV) and λ₂ = 123.98 pm (10 keV), both above the parent's 31.00 pm cliff" },

    { kind: 'heading', text: 'The Soft Side' },
    { kind: 'para', text: "Walk to the other end of the spectrum and the wall disappears. The Duane-Hunt argument bounds the spectrum only from above in energy: a photon may carry any fraction of eV, however small — a tenth of the budget, a thousandth, a millionth — so there is no emission-side floor on photon energy and no emission-side ceiling on wavelength. Nothing in the continuum physics forbids a photon of a thousandth of the budget from being created. What stops soft photons from being seen is absorption. Soft X-rays are eaten on their way out — in the anode material itself, in the tube's window, in the air, and in any filtration deliberately placed in the beam. The observed soft edge is therefore material science: a property of what the photons travelled through, not of how they were made." },
    { kind: 'para', text: "The beam that survives filtration still carries the middle of the continuum comfortably. Two soft register photons are worth naming: 12.4 keV rides at λ = 99.99 pm — almost exactly one hundred picometres — and 6.2 keV rides at λ = 199.97 pm, twice the wavelength, half the energy, the halving law running toward the soft end. Lesson 4.5 owns the full filtration ledger and the dose arithmetic; here, carry away the structural point: the continuum's soft end is shaped, not generated. Emission offers every fraction; absorption decides which fractions survive." },
    { kind: 'callout', tone: 'warn', title: 'The continuum does not start at λₘᵢₙ', text: "A persistent misreading treats λₘᵢₙ as the spectrum's centre of gravity, as if emission began at the floor. It is the opposite: λₘᵢₙ is the hardest edge and its photon is the rarest, and the spectrum's mass sits at longer wavelengths, well below the cliff in energy. If a diagram shows the continuum peaking at λₘᵢₙ, the diagram is wrong; if a solution places the maximum there, the solution is wrong." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: "The four moves examiners drill from this lesson: (1) one-division λₘᵢₙ reads via λₘᵢₙ(pm) = 1239.842/V(kV); (2) the doubling law — double V, halve λₘᵢₙ; (3) the frequency conversion — f_max = eV/h, so 50 kV gives 1.20899×10¹⁹ Hz, with f_max·λₘᵢₙ = c as the built-in check; (4) the split ledger — convert each payout by λ(pm) = 1239.842/E(keV) and sum energies, never wavelengths. Every exercise below is exam-style; the h-recovery chain h = eV·λₘᵢₙ/c is the standard L4 finisher." },
    { kind: 'formula', name: 'The Duane-Hunt limit (wavelength face)', latex: '\\lambda_{\\min} = \\frac{hc}{eV}', note: "the continuum's floor; with hc = 1239.842 eV·nm, λₘᵢₙ(pm) = 1239.842/V(kV) — 50 kV → 24.80 pm, 100 kV → 12.40 pm" },
    { kind: 'formula', name: 'The Duane-Hunt limit (frequency face)', latex: 'f_{\\max} = \\frac{eV}{h}', note: "the cliff frequency, linear in V: 50 kV → 1.20899×10¹⁹ Hz, 150 kV → 3.62698×10¹⁹ Hz; always check with f_max·λₘᵢₙ = c" },
    { kind: 'formula', name: 'The split-ledger conversion', latex: '\\lambda = \\frac{hc}{E} \\;\\Rightarrow\\; \\lambda(\\text{pm}) = \\frac{1239.842}{E(\\text{keV})}', note: "any photon piece: 24 keV → 51.66 pm, 16 keV → 77.49 pm, 15 keV → 82.66 pm; energies sum, wavelengths never" },
    { kind: 'para', text: "From the above discussion, it follows that the continuous limit is a single idea worn twice: energy conservation written into a spectrum. One electron's budget eV is the ceiling in energy (the cliff at E = eV), the floor in wavelength (λₘᵢₙ = hc/eV) and the wall in frequency (f_max = eV/h) — one wall, three currencies, all pinned by the same inequality. Everything else in this lesson — the register, the halving law, the inverse straight line, the split ledger, the h-measurement craft — is that wall being read, plotted, straightened or audited. The next lesson leaves the wall and climbs the spikes: the characteristic lines, where the target's own electrons fall between shells." },

    { kind: 'quiz', title: 'Self-check — the wall in three currencies', items: [
      {
        q: 'A single 40 keV electron stops inside a tungsten target. Which statement about the photons this ONE electron can emit is exactly right?',
        options: [
          'It must emit exactly one photon carrying all 40 keV — energy conservation permits no other outcome',
          'It can emit only photons of exactly 40, 20 or 10 keV, since photon energies come in fixed kiloelectronvolt units',
          'It can emit photons of any energy whatever — including energies above 40 keV if the target assists',
          'It can emit any number of photons whose wavelengths add up to 40 keV worth of wavelength',
          'It can emit any number of photons whose energies sum to at most 40 keV, and no single photon can exceed 40 keV',
        ],
        answer: 4,
        explain: 'The conservation wall acts on energy, both per photon and in total: each payout becomes a photon of some energy between zero and 40 keV, the pieces sum to 40 keV, and 40 keV itself is the hardest possible single photon — the cliff. Option 1 invents a keV quantisation of payouts (any fraction is legal — that is the continuum\'s whole origin); option 0 invents a one-photon requirement (splits are perfectly legal); option 2 breaks the ceiling (the target cannot lend energy the electron never carried in); option 3 commits the classic ledger crime — energies sum, wavelengths never do.',
      },
      {
        q: 'Two tubes run side by side at the same voltage: one with a tungsten anode, one with a molybdenum anode. Their continuous spectra have',
        options: [
          'the same λₘᵢₙ — the Duane-Hunt limit depends on V alone, not on the target',
          'different λₘᵢₙ values, smaller for the heavier tungsten target',
          'the same λₘᵢₙ only if their filament currents are also equal',
          'no λₘᵢₙ at all, since a continuum is smooth by definition',
          'the same λₘᵢₙ only if both anodes run at the same temperature',
        ],
        answer: 0,
        explain: 'λₘᵢₙ = hc/eV falls straight out of the conservation wall, and the target appears nowhere in it — the anode supplies braking fields, efficiency and the characteristic spikes, not the ceiling. The two spectra differ everywhere except at the cliff: the spikes sit at different energies and the intensities differ (I ∝ Z·i·V²). Filament current sets how many photons per second, not how hard any one photon can be; temperature belongs to the heat ledger; and smoothness never erased the edge — that edge is precisely what Duane and Hunt measured in 1915.',
      },
      {
        q: 'At 50 kV the register gives λₘᵢₙ = 24.80 pm. The frequency of the hardest photon in this beam is',
        options: [
          'c × λₘᵢₙ ≈ 7.44×10⁻³ in mixed units — multiplying instead of dividing does not even produce a frequency',
          'c/λₘᵢₙ misread as 24.80 nanometres instead of picometres, giving 1.21×10¹⁶ Hz',
          'eV/h with V taken as 50 instead of 50 000 volts, giving 1.21×10¹⁶ Hz',
          'c/λₘᵢₙ = (2.99792×10⁸ m/s)/(2.480×10⁻¹¹ m) = 1.20899×10¹⁹ Hz — the same value eV/h returns',
          'undefined, since a continuous spectrum carries no single characteristic frequency',
        ],
        answer: 3,
        explain: 'The cliff is a real photon with a real frequency: divide c by the wavelength in metres (24.80 pm = 2.480×10⁻¹¹ m) to get 1.20899×10¹⁹ Hz, and the independent route eV/h = (1.602176634×10⁻¹⁹ × 5.0000×10⁴)/(6.62607015×10⁻³⁴) lands on the same number — the identity f_max·λₘᵢₙ = c at work. Option 2 is the kilovolt trap (eV needs volts); option 1 is the picometre trap (both traps coincidentally print 1.21×10¹⁶ — two wrong units, one wrong answer); option 0 multiplies where it should divide; option 4 confuses smoothness with structurelessness — the wall IS the structure.',
      },
      {
        q: 'An electron in a tube running at voltage V converts ALL of its kinetic energy into exactly ONE photon. What wavelength does that photon have?',
        options: [
          'a wavelength longer than λₘᵢₙ, since single-step conversion wastes some energy',
          'such an event is impossible — energy conservation forbids converting the whole budget at once',
          'exactly λₘᵢₙ = hc/eV — this one event is the cliff itself',
          'a wavelength that depends on the target\'s atomic number Z',
          'half of λₘᵢₙ, since the electron splits its budget between acceleration and stopping',
        ],
        answer: 2,
        explain: 'Full conversion in one step is the equality case of the conservation wall hc/λ ≤ eV: the photon takes the whole budget eV, so λ = hc/eV — the Duane-Hunt limit itself, which is why the edge photon is called the cliff photon. The event is rare, not forbidden (option 1 confuses improbable with illegal); it cannot land longer than λₘᵢₙ, since a one-photon stop leaving energy unspent has nowhere to put it; Z never enters the limit; and no mechanism halves anything.',
      },
      {
        q: 'The soft (long-wavelength) end of the recorded continuum is shaped by',
        options: [
          'absorption — in the anode, the tube window, the air and any filtration; emission itself sets no long-wavelength limit',
          'the same conservation law as the hard end, giving a second sharp cutoff on the soft side',
          'the K-absorption edge of the target material, which truncates the continuum there',
          'a rule that each electron may split its energy at most twice before quitting',
          'the filament current, since more electrons crowd the soft end harder',
        ],
        answer: 0,
        explain: 'The Duane-Hunt wall bounds photon energy from above only: any fraction of eV, however small, is an emission-legal photon, so emission offers no ceiling on wavelength. What gets recorded is what survives the journey — soft photons are preferentially eaten by anode self-absorption, the window, air paths and deliberate filtration, which is why different filtrations show different soft edges from the same tube (lesson 4.5 runs that ledger). There is no second cutoff (option 1 reverses the inequality\'s one-sided direction); the K-edge (option 2) governs the characteristic spikes\' threshold, not the continuum\'s tail; split counts are unlimited (option 3); and current scales the whole intensity, not one end (option 4).',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the continuous limit', sets: [
      { level: 'L1', questions: [
        {
          q: 'exam-style — Compute the Duane-Hunt wavelength λₘᵢₙ for a tube running at 40 kV, and state the energy of the photon that sits on this cliff.',
          solution: [
            'Sol. Split the division from the energy identity.',
            'Take the register engine: λₘᵢₙ(pm) = 1239.842/V(kV) = 1239.842/40 = 30.996 pm → 31.00 pm at four significant figures.',
            'Now, the cliff photon\'s energy: it carries one electron\'s whole budget, E = eV = 40 keV — the identity E(keV) = V(kV) in the direction students forget.',
            'Check by the reverse division: λ = 1239.842/40 keV = 31.00 pm — the energy face and the wavelength face agree, as f_max·λₘᵢₙ = c demands.',
            'Hence λₘᵢₙ = 31.00 pm and the cliff photon carries 40 keV.',
          ],
          answer: 'λₘᵢₙ = 31.00 pm; cliff photon energy 40 keV',
        },
        {
          q: 'exam-style — A tube doubles its voltage from 50 kV to 100 kV. Compute both Duane-Hunt wavelengths and verify the halving law on the pair.',
          solution: [
            'Sol. Split the two divisions from their ratio.',
            'Take the 50 kV floor: λₘᵢₙ = 1239.842/50 = 24.7968 pm → 24.80 pm.',
            'Now, the 100 kV floor: λₘᵢₙ = 1239.842/100 = 12.3984 pm → 12.40 pm.',
            'Check the ratio: 24.7968/12.3984 = 2.000 exactly — doubling V has halved λₘᵢₙ, the 1/V law with nothing left over.',
            'Hence 24.80 pm → 12.40 pm under doubling: each volt buys the same increment of 1/λₘᵢₙ, the straight-line law at work.',
          ],
          answer: 'λₘᵢₙ = 24.80 pm at 50 kV and 12.40 pm at 100 kV — the halving exact',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute λₘᵢₙ for a 60 kV tube two independent ways: by the one-division engine and by halving the register\'s 30 kV value.',
          solution: [
            'Sol. Split the two routes before running either.',
            'Take route one, the engine: λₘᵢₙ = 1239.842/60 = 20.664 pm → 20.66 pm.',
            'Now, route two, the halving law: the register reads λₘᵢₙ(30 kV) = 41.33 pm, and doubling 30 → 60 kV must halve it: 41.328/2 = 20.664 pm.',
            'Check: the routes agree to the last printed digit — the doubling law is the same 1/V algebra read backwards, so agreement is guaranteed, not lucky.',
            'Hence λₘᵢₙ(60 kV) = 20.66 pm, certified by the engine and by the halving companion at once.',
          ],
          answer: 'λₘᵢₙ = 20.66 pm at 60 kV — one division and one halving agree',
        },
        {
          q: 'Compute the frequency of the hardest photon a 50 kV tube can emit, from the energy face f_max = eV/h, and cross-check the result against the register\'s λₘᵢₙ = 24.80 pm.',
          solution: [
            'Sol. Split the frequency face from the c-product cross-check.',
            'Take the electron\'s budget in joules: eV = 1.602176634×10⁻¹⁹ × 5.0000×10⁴ = 8.0109×10⁻¹⁵ J.',
            'Now, divide by Planck\'s constant: f_max = 8.0109×10⁻¹⁵/6.62607015×10⁻³⁴ = 1.20899×10¹⁹ Hz.',
            'Check the identity: f_max·λₘᵢₙ = 1.20899×10¹⁹ × 24.80×10⁻¹² = 2.998×10⁸ m/s = c within the register\'s rounding — the two faces are one wall.',
            'Hence f_max = 1.20899×10¹⁹ Hz at 50 kV, with the cliff photon at λₘᵢₙ = 24.80 pm.',
          ],
          answer: 'f_max = 1.20899×10¹⁹ Hz (λₘᵢₙ = 24.80 pm; f_max·λₘᵢₙ = c)',
          figures: [{ svg: m4BSolFaces(), caption: 'The two faces for THIS solution: the linear frequency wall and the 1/V wavelength floor, joined by f_max·λₘᵢₙ = c.' }],
        },
        {
          q: 'The frequency face is linear in V. Verify the linearity on the register by computing f_max at 25 kV and at 150 kV, and state the factor between them.',
          solution: [
            'Sol. Split the two cliffs from their ratio.',
            'Take the small cliff: f_max(25 kV) = (25/50) × 1.20899×10¹⁹ = 6.04497×10¹⁸ Hz.',
            'Now, the large cliff: f_max(150 kV) = 3 × 1.20899×10¹⁹ = 3.62698×10¹⁹ Hz.',
            'Check the linearity: 3.62698×10¹⁹/6.04497×10¹⁸ = 6.000 — six times the voltage, six times the cliff frequency, the fixed slope e/h at work.',
            'Hence 6.04497×10¹⁸ Hz at 25 kV and 3.62698×10¹⁹ Hz at 150 kV — a factor of exactly 6, the linear law certified.',
          ],
          answer: 'f_max = 6.04497×10¹⁸ Hz at 25 kV and 3.62698×10¹⁹ Hz at 150 kV — factor exactly 6',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — A 40 keV electron pays out a 24 keV photon in its first encounter. Compute that photon\'s wavelength and the wavelength floor of the 16 keV remainder.',
          solution: [
            'Sol. Split the two budgets before converting either.',
            'Take the first payout: E₁ = 24 keV → λ₁ = 1239.842/24 = 51.66 pm.',
            'Now, the remainder\'s ceiling: 40 − 24 = 16 keV, whose own hardest photon sits at λ₂ = 1239.842/16 = 77.49 pm.',
            'Check the ledger: 24 + 16 = 40 keV balances, while 51.66 + 77.49 is a meaningless sum — energies add, wavelengths never do.',
            'Hence the first photon rides at 51.66 pm and the 16 keV remainder can never emit harder than 77.49 pm.',
          ],
          answer: 'λ₁ = 51.66 pm (24 keV); remainder floor λ₂ = 77.49 pm (16 keV)',
          figures: [{ svg: m4BSolCascade(), caption: 'The cascade audit for THIS solution: the 40 keV bar split at 24 + 16, each piece carrying its own wavelength.' }],
        },
        {
          q: 'exam-style — Compute the wavelengths of a 20 keV photon and a 10 keV photon, and state the factor between the two wavelengths.',
          solution: [
            'Sol. Split the two conversions from their ratio.',
            'Take the harder photon: λ(20 keV) = 1239.842/20 = 61.99 pm.',
            'Now, the softer one: λ(10 keV) = 1239.842/10 = 123.98 pm.',
            'Check the factor: 123.98/61.99 = 2.000 — halving the energy doubles the wavelength, the same 1/E law that runs the whole register.',
            'Hence 61.99 pm and 123.98 pm — a factor of exactly 2 for a factor of exactly half.',
          ],
          answer: 'λ = 61.99 pm (20 keV) and 123.98 pm (10 keV) — factor 2',
        },
        {
          q: 'A student claims a 40 keV electron can emit a 40 pm photon. Audit the claim: what energy does a 40 pm photon carry, is the emission legal, and where does the cliff sit?',
          solution: [
            'Sol. Split the energy read from the legality verdict.',
            'Take the reverse division: a 40 pm photon carries E = 1239.842/40 = 30.996 keV → 31.00 keV.',
            'Now, the legality: 31.00 keV < the electron\'s 40 keV budget, so the emission is legal — the student is right, and the photon is NOT the cliff photon.',
            'Check the cliff: the parent\'s floor sits at λₘᵢₙ = 1239.842/40 = 31.00 pm, shorter than 40 pm — the claimed photon sits on the legal, softer side of the wall.',
            'Hence the claim stands: a 40 pm photon carries 31.00 keV and is legal; the cliff itself is 9 pm harder at 31.00 pm.',
          ],
          answer: 'a 40 pm photon carries 31.00 keV — legal (below the 40 keV budget); the parent cliff sits at 31.00 pm',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — A crystal spectrometer reads the extrapolated edge of a tube\'s continuum at 20.66 pm while the HV divider reads 60.0 kV. Recover Planck\'s constant from this one pair and state the honest deviation from CODATA-2018.',
          solution: [
            'Sol. Split the budget, the period, and the product.',
            'Take the electron\'s budget: eV = 1.602176634×10⁻¹⁹ × 6.0000×10⁴ = 9.6131×10⁻¹⁵ J.',
            'Now, the photon\'s period at the edge: λₘᵢₙ/c = 2.066×10⁻¹¹/2.99792×10⁸ = 6.8914×10⁻²⁰ s.',
            'Now, multiply — h = eV·λₘᵢₙ/c = 9.6131×10⁻¹⁵ × 6.8914×10⁻²⁰ = 6.6248×10⁻³⁴ J·s.',
            'Check the honesty: CODATA-2018 gives 6.62607×10⁻³⁴ J·s, so this read lands 1.95×10⁻⁴ low — a 0.020% miss, exactly what a four-figure edge read carries.',
            'Hence h = 6.6248×10⁻³⁴ J·s from the 60 kV pair — bracketed against the 50 kV pair\'s 6.6269×10⁻³⁴, the true value sits between.',
          ],
          answer: 'h = 6.6248×10⁻³⁴ J·s (1.95×10⁻⁴ below CODATA-2018\'s 6.62607×10⁻³⁴)',
          figures: [{ svg: m4BSolHline(), caption: 'The Duane-Hunt line for THIS solution: the measured pair ringed on the straight line whose slope is e/(hc).' }],
        },
        {
          q: 'exam-style — Compute the wavelength of a 15 keV photon, and show that a 30 keV electron paying out its whole budget in one jump emits exactly the 30 kV Duane-Hunt wavelength.',
          solution: [
            'Sol. Split the piece read from the one-jump identity.',
            'Take the piece: λ(15 keV) = 1239.842/15 = 82.66 pm.',
            'Now, the one-jump identity: a 30 keV electron\'s full-budget photon carries 30 keV, so λ = 1239.842/30 = 41.33 pm — the same division that reads the register\'s 30 kV row.',
            'Check: λₘᵢₙ(30 kV) = 41.33 pm from the table — the full-budget single-step stop IS the cutoff photon; the identity E(keV) = V(kV) closes the loop.',
            'Hence 82.66 pm for the 15 keV piece and 41.33 pm for the full jump — the cliff is just the largest legal piece of any budget.',
          ],
          answer: 'λ(15 keV) = 82.66 pm; the 30 keV one-jump photon is the 30 kV cutoff photon, λₘᵢₙ = 41.33 pm',
        },
        {
          q: 'exam-style — A 40 keV electron stops in three generations: 24 keV out, then 10 keV out, the remainder carried to its last encounter. Name every wavelength the ledger can quote, and check the balance.',
          solution: [
            'Sol. Split the generations and convert each.',
            'Take generation one: 24 keV out → λ₁ = 1239.842/24 = 51.66 pm.',
            'Now, generation two: 10 keV out → λ₂ = 1239.842/10 = 123.98 pm.',
            'Now, the remainder: 40 − 24 − 10 = 6 keV, whose own floor photon sits at λ₃ = 1239.842/6 = 206.64 pm.',
            'Check the balance: 24 + 10 + 6 = 40 keV — the budget closes exactly; the three wavelengths carry no arithmetic relation among themselves, and none should exist.',
            'Hence the ledger quotes 51.66 pm, 123.98 pm and a 6 keV remainder with floor 206.64 pm — three generations, one budget, zero leakage.',
          ],
          answer: 'λ₁ = 51.66 pm, λ₂ = 123.98 pm, remainder 6 keV (floor λ₃ = 206.64 pm); 24 + 10 + 6 = 40 keV',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — The molybdenum Kα photon carries 17.48 keV (λ = 70.93 pm). Find the smallest tube voltage that admits this photon into the beam, and quote the register row that confirms the gate has just opened.',
          solution: [
            'Sol. Split the threshold from the just-barely confirmation.',
            'Take the threshold identity: the photon is admitted when λₘᵢₙ drops to its wavelength, i.e. when eV = 17.48 keV — so V = 17.48 kV, the identity E(keV) = V(kV) read backwards.',
            'Now, the just-barely row: at 17.5 kV the engine gives λₘᵢₙ = 1239.842/17.5 = 70.85 pm — 0.08 pm short of the photon\'s 70.93 pm.',
            'Check the gate logic: λₘᵢₙ = 70.85 pm < 70.93 pm means the wall now sits on the short side of the Kα photon — the photon is on the legal, longer-wavelength side, and the gate has opened.',
            'Hence the 17.48 keV photon first appears at V = 17.48 kV, and 17.5 kV already clears it by 0.08 pm.',
          ],
          answer: 'V = 17.48 kV; the 17.5 kV register row (λₘᵢₙ = 70.85 pm < 70.93 pm) confirms the gate has opened',
          figures: [{ svg: m4BSolCutoff(), caption: 'The gate for THIS solution: the 70.85 pm wall just left of the 70.93 pm Mo Kα photon — the photon sits on the allowed side.' }],
        },
        {
          q: 'A radiographer wants a beam whose Duane-Hunt floor is exactly 12.40 pm. What tube voltage does the register prescribe, and what cliff frequency comes with that choice?',
          solution: [
            'Sol. Split the inverse voltage read from the frequency companion.',
            'Take the inverse read: λₘᵢₙ(pm) = 1239.842/V(kV) rearranges to V = 1239.842/12.40 = 99.99 kV → the register\'s 100 kV row within its rounding.',
            'Now, the companion cliff: f_max = eV/h at 100 kV = 2 × 1.20899×10¹⁹ = 2.41799×10¹⁹ Hz.',
            'Check the pair by the c-product: 2.41799×10¹⁹ × 12.40×10⁻¹² = 2.998×10⁸ m/s = c within rounding — voltage, floor and cliff are one consistent set.',
            'Hence V = 100 kV (the raw division reads 99.99) with cliff frequency 2.41799×10¹⁹ Hz.',
          ],
          answer: 'V = 100 kV, f_max = 2.41799×10¹⁹ Hz (λₘᵢₙ = 12.40 pm)',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive both faces of the Duane-Hunt limit from energy conservation in one chain — the wavelength floor λₘᵢₙ = hc/eV and the frequency cliff f_max = eV/h — and close the chain with the identity f_max·λₘᵢₙ = c.',
          solution: [
            'Sol. Split the wall into its two currencies.',
            'Take the conservation wall: one electron arrives with budget eV, so every emitted photon obeys hν ≤ eV — no photon outearns its maker.',
            'Now, the frequency face: divide the wall by h — f_max = eV/h. The cliff rises linearly with V at fixed slope e/h.',
            'Now, the wavelength face: substitute ν = c/λ into the wall — hc/λ ≤ eV inverts to λ ≥ λₘᵢₙ = hc/eV. The floor falls as 1/V.',
            'Check the closure: f_max·λₘᵢₙ = (eV/h)(hc/eV) = c — the tube cancels because the two faces are one photon read twice; numerically at 50 kV, 1.20899×10¹⁹ Hz × 24.80 pm returns c within rounding.',
            'Hence one inequality, two faces, one identity — the complete Duane-Hunt structure from energy conservation alone.',
          ],
          answer: 'λₘᵢₙ = hc/eV and f_max = eV/h, with f_max·λₘᵢₙ = c — one wall in two currencies',
          figures: [{ svg: m4BSolFaces(), caption: 'The structure THIS derivation builds: the linear frequency cliff, the 1/V wavelength floor, and the c-product joining them.' }],
        },
        {
          q: 'The chapter\'s workhorse tube runs at 87 kV. Compute its λₘᵢₙ, then argue why a molybdenum target at the same 87 kV would share that floor — and name the ONE spectral feature that would move between the two targets.',
          solution: [
            'Sol. Split the division from the universality argument.',
            'Take the floor: λₘᵢₙ = 1239.842/87 = 14.25 pm.',
            'Now, the universality: the limit came from hc/λ ≤ eV, a statement about the electron\'s budget alone — tungsten\'s Z never entered it, and neither would molybdenum\'s; both targets share the 14.25 pm wall at 87 kV.',
            'Now, what moves: the characteristic spikes — each target\'s K lines sit at its own energies (tungsten\'s Kα near 59.32 keV, molybdenum\'s Kα at 17.48 keV) — along with the Z-driven intensity and the soft-end absorption.',
            'Check the geometry: the 14.25 pm cliff reads 87 keV by the identity E(keV) = V(kV), and both targets\' Kα lines sit below 87 keV, so both spectra lay their spikes on the same continuum — different addresses, one shared wall.',
            'Hence λₘᵢₙ = 14.25 pm for either target at 87 kV; only the spikes\' addresses (and the intensity ledger) move with the target.',
          ],
          answer: 'λₘᵢₙ = 14.25 pm at 87 kV for any target; only the characteristic spikes\' positions (with the Z-driven intensity) change',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
/**
 * SEAT C — lesson 4.3 "Characteristic Lines" (id mod-characteristic-lines,
 * export lessonMod4C). EXAM-GAP LANE RUN 52, Task 4-C2, modern-physics ch.4,
 * part file for the orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (116+ GREEN, run BEFORE any prose): the CODATA-2018
 * register (h = 6.62607015e-34 J·s, c = 2.99792458e8 m/s, e = 1.602176634e-19 C,
 * hc = 1239.841984 eV·nm, R_inf·c = 3.289841960e15 Hz, Ry = 13.605693 eV);
 * the S3 characteristic-line register — the hydrogenic K-alpha model
 * E_Ka = (3/4)·13.6·(Z−1)² eV with model values Cu 8.000148 keV /
 * 0.154977 nm, Mo 17.153378 keV / 0.072279 nm, Ag 0.057421 nm,
 * Fe 0.194404 nm, W 0.022800 nm; the measured register Cu 8.0478 keV /
 * 0.15406 nm, Mo 17.445363 keV / 0.07107 nm, Ag 22.108452 keV /
 * 0.05608 nm, Fe 0.193604 nm, W 59.3184 keV / 0.020901 nm; the honest
 * model-vs-measured deviations Cu +0.5966%, Mo +1.7007%, Ag +2.3912%,
 * W +9.0857%; the K-beta register W Kβ1 = 67.244 keV with ratio
 * 67.244/59.318 = 1.133643; the L-series model with sigma_L = 7.4 giving
 * W L-alpha model 0.147921 nm vs measured 0.14764 nm; the Moseley slope
 * a = sqrt(3/4·R_inf·c) = 4.967272e7 Hz^(1/2) with the back-solved
 * screenings Cu sigma = 0.916708 (Z−sigma = 28.083292) and
 * Mo sigma = 0.652520 (Z−sigma = 41.347480); the Moseley intercept
 * arithmetic a·28 = 1.39083616e9, a·41 = 2.03658152e9, a·46 = 2.28494512e9;
 * the threshold gate lam_min(17.5 kV) = 70.848113 pm against the Mo K-alpha
 * photon 17.48 keV = 70.929175 pm; the fingerprint table Cu 0.15406 nm /
 * 8.05 keV, Mo 0.07107 / 17.45, Ag 0.05608 / 22.11, W 0.02090 / 59.32.
 * Outline-pinned (seat C register, COMMON_SPEC §SEAT C): W K-edge 69.5 kV,
 * Ag K threshold 22.16 keV, Mo needs V > 17.5 kV.
 *
 * NOTATION: no caret in any plain field (Unicode superscripts only:
 * (Z−1)², 10⁻⁹, √ν, Hz½); SVG <text> plain with U+2212 minus; every TeX
 * command double-backslashed and only inside $...$; straight apostrophes.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Cpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the vacancy, the wall
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Cr = (v: number): number => Math.round(v * 10) / 10

/* register constants the figure builders compute from (all engine-pinned) */
const m4Cc = 2.99792458e8 // speed of light m/s (CODATA-2018)
const m4CRinfC = 3.289841960e15 // R_inf·c in Hz (CODATA-2018)
const m4CaMose = 4.967272e7 // Moseley slope √(3/4·R_inf·c), Hz½

/* ------------------------------------------------------------------ */
/* m4C SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Ctxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Cpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Cpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Cr(x)}" y="${m4Cr(y)}" font-family="${m4Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Cline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Cpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Cr(x1)}" y1="${m4Cr(y1)}" x2="${m4Cr(x2)}" y2="${m4Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Cdot = (x: number, y: number, color = m4Cpal.ink, r = 4): string =>
  `<circle cx="${m4Cr(x)}" cy="${m4Cr(y)}" r="${r}" fill="${color}"/>`

const m4Ccircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Cr(cx)}" cy="${m4Cr(cy)}" r="${m4Cr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Cr(x)}" y="${m4Cr(y)}" width="${m4Cr(w)}" height="${m4Cr(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Cpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Carrow = (x1: number, y1: number, x2: number, y2: number, color = m4Cpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Cline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Cr(x2)},${m4Cr(y2)} ${m4Cr(bx + px * 4.5)},${m4Cr(by + py * 4.5)} ${m4Cr(bx - px * 4.5)},${m4Cr(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon arrow — the X-ray quantum on its way out */
const m4Cphoton = (x1: number, y: number, x2: number, color: string, w = 2.2, zig = 7): string => {
  const n = Math.max(6, Math.round((x2 - x1) / 18))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + (i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig))
    pts.push(`${m4Cr(x)},${m4Cr(yy)}`)
  }
  return m4Cpoly(pts, color, w)
}

/* the hydrogenic K-alpha model: lambda in nm from (Z−1)² — computed, not quoted */
const m4ClamModel = (Z: number): number => m4Cc / (0.75 * m4CRinfC * (Z - 1) * (Z - 1)) * 1e9

/* ------------------------------------------------------------------ */
/* m4C body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the shell-vacancy transition diagram */
const m4CFigShells = (): string => {
  const p: string[] = []
  // the depth axis: deeper rung = more tightly bound
  p.push(m4Carrow(70, 380, 70, 60, m4Cpal.green, 2.2))
  p.push(m4Ctxt(70, 46, 'deeper = more tightly bound', 12, m4Cpal.greenInk, 'start', '700'))
  // the three rungs: K deepest (red), L (amber), M (teal)
  p.push(m4Cline(130, 330, 430, 330, m4Cpal.red, 5))
  p.push(m4Cline(130, 200, 430, 200, m4Cpal.amber, 5))
  p.push(m4Cline(130, 95, 430, 95, m4Cpal.teal, 5))
  p.push(m4Ctxt(438, 334, 'K shell', 13, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(438, 204, 'L shell', 13, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(438, 99, 'M shell', 13, m4Cpal.teal, 'start', '700'))
  // the knock-out: incoming electron, ejected K electron, the vacancy
  p.push(m4Carrow(34, 396, 128, 338, m4Cpal.ink, 2.4))
  p.push(m4Ctxt(36, 412, 'incoming electron', 11.5, m4Cpal.ink, 'start', '700'))
  p.push(m4Carrow(146, 322, 84, 250, m4Cpal.red, 2.4))
  p.push(m4Ctxt(4, 236, 'K electron knocked out', 11.5, m4Cpal.red, 'start', '700'))
  p.push(m4Ccircle(146, 330, 7, m4Cpal.red, 2.2, m4Cpal.panel2))
  p.push(m4Ctxt(146, 356, 'the vacancy', 11, m4Cpal.red, 'middle', '700'))
  // the falls: L→K (Kα) and M→K (Kβ), plus the dashed M→L (Lα)
  p.push(m4Carrow(250, 194, 250, 322, m4Cpal.orange, 2.6))
  p.push(m4Ctxt(258, 262, 'Kα: L→K', 12.5, m4Cpal.orange, 'start', '700'))
  p.push(m4Carrow(330, 89, 330, 322, m4Cpal.amber, 2.6))
  p.push(m4Ctxt(338, 210, 'Kβ: M→K', 12.5, m4Cpal.amber, 'start', '700'))
  p.push(m4Carrow(386, 89, 386, 192, m4Cpal.tealInk, 1.8, '5 4'))
  p.push(m4Ctxt(394, 172, 'Lα: M→L', 11.5, m4Cpal.tealInk, 'start', '700'))
  // the photons each fall pays out
  p.push(m4Cphoton(262, 286, 415, m4Cpal.orange, 2.2, 6))
  p.push(m4Ctxt(410, 306, 'Kα photon — the L→K gap', 11.5, m4Cpal.orange, 'middle', '700'))
  p.push(m4Cphoton(342, 150, 500, m4Cpal.amber, 2.2, 6))
  p.push(m4Ctxt(480, 128, 'Kβ photon — the M→K gap', 11.5, m4Cpal.amber, 'middle', '700'))
  // the tungsten example panel
  p.push(m4Crect(560, 60, 272, 132, m4Cpal.panel, m4Cpal.sep, 1.6, 6))
  p.push(m4Ctxt(696, 88, 'a tungsten read (Z = 74)', 12.5, m4Cpal.greenInk, 'middle', '700'))
  p.push(m4Ctxt(696, 114, 'Kα = 59.32 keV', 12.5, m4Cpal.orange, 'middle', '700'))
  p.push(m4Ctxt(696, 140, 'Kβ = 67.244 keV', 12.5, m4Cpal.amber, 'middle', '700'))
  p.push(m4Ctxt(696, 166, 'Kβ sits 1.1336× above Kα', 12, m4Cpal.tealInk, 'middle', '700'))
  p.push(m4Ctxt(430, 408, 'the vacancy falls inward; every drop pays one photon whose energy is exactly that gap', 12.5, m4Cpal.greenInk, 'middle', '700'))
  return m4CsvgWrap(860, 430, 'The shell-vacancy diagram: an incoming electron knocks out a K electron, and L or M electrons fall into the vacancy, emitting the K-alpha or K-beta photon whose energy equals the shell gap', p)
}

/* body figure 2 — the Moseley plot: √ν vs Z with the σ = 1 line */
const m4CFigMoseley = (): string => {
  const X = (Z: number) => 90 + ((Z - 20) * 720) / 60
  const Y = (u: number) => 380 - (u * 320) / 4.2e9
  const sqnu = (lam_nm: number) => Math.sqrt(m4Cc / (lam_nm * 1e-9))
  const p: string[] = []
  // grids
  for (const u of [1e9, 2e9, 3e9, 4e9]) {
    p.push(m4Cline(X(20), Y(u), X(80), Y(u), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(20) - 8, Y(u) + 4, `${u / 1e9}`, 11.5, m4Cpal.teal, 'end'))
  }
  for (const Z of [20, 30, 40, 50, 60, 70, 80]) {
    p.push(m4Cline(X(Z), Y(0), X(Z), Y(4.2e9), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(Z), Y(0) + 18, `${Z}`, 11.5, m4Cpal.teal, 'middle'))
  }
  p.push(m4Carrow(X(20), Y(0), X(83), Y(0), m4Cpal.green, 2.2))
  p.push(m4Carrow(X(20), Y(0), X(20), Y(4.28e9), m4Cpal.green, 2.2))
  p.push(m4Ctxt(X(50), Y(0) + 40, 'atomic number Z', 13, m4Cpal.greenInk, 'middle', '700'))
  p.push(m4Ctxt(X(20) - 6, Y(4.1e9) - 8, '√ν (10⁹ Hz½)', 13, m4Cpal.greenInk, 'end', '700'))
  // the σ = 1 model line √ν = a(Z−1)
  p.push(m4Cline(X(20), Y(m4CaMose * 19), X(80), Y(m4CaMose * 79), m4Cpal.orange, 2.6))
  p.push(m4Ctxt(X(52), Y(m4CaMose * 51) - 16, 'the σ = 1 line: √ν = a(Z−1)', 12.5, m4Cpal.orange, 'start', '700'))
  p.push(m4Ctxt(X(52), Y(m4CaMose * 51) - 0, 'a = 4.96727×10⁷ Hz½', 11.5, m4Cpal.orange, 'start'))
  // the measured points (computed from the measured wavelengths)
  const pts: Array<[number, number, string]> = [
    [26, 0.193604, 'Fe'], [29, 0.15406, 'Cu'], [42, 0.07107, 'Mo'], [47, 0.05608, 'Ag'], [74, 0.020901, 'W'],
  ]
  for (const [Z, lam, name] of pts) {
    p.push(m4Cdot(X(Z), Y(sqnu(lam)), m4Cpal.red, 5))
    p.push(m4Ctxt(X(Z) + 5, Y(sqnu(lam)) - 12, name, 12, m4Cpal.red, 'start', '700'))
  }
  // the honest drift note
  p.push(m4Ctxt(X(24), 80, 'every measured point rides just above', 11.5, m4Cpal.tealInk, 'start', '700'))
  p.push(m4Ctxt(X(24), 96, 'the σ = 1 line — the screening', 11.5, m4Cpal.tealInk, 'start'))
  p.push(m4Ctxt(X(24), 112, 'constant σ is a shade under 1', 11.5, m4Cpal.tealInk, 'start'))
  p.push(m4Ctxt(X(78), 360, 'the straight line that ordered the elements (lesson 4.6 rings its holes)', 11.5, m4Cpal.amber, 'end', '700'))
  return m4CsvgWrap(860, 430, 'The Moseley plot: the square root of the K-alpha frequency against atomic number lies on the straight line root-nu equals a times Z minus one, with the measured points for iron, copper, molybdenum, silver and tungsten riding just above it', p)
}

/* body figure 3 — the λ_Kα vs Z decay curve with Cu/Mo/Ag/W marked */
const m4CFigLamVsZ = (): string => {
  const X = (Z: number) => 90 + ((Z - 20) * 720) / 60
  const Y = (lam: number) => 380 - (lam * 320) / 0.24
  const p: string[] = []
  for (const lam of [0.05, 0.1, 0.15, 0.2]) {
    p.push(m4Cline(X(20), Y(lam), X(80), Y(lam), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(20) - 8, Y(lam) + 4, lam.toFixed(2), 11.5, m4Cpal.teal, 'end'))
  }
  for (const Z of [20, 30, 40, 50, 60, 70, 80]) {
    p.push(m4Cline(X(Z), Y(0), X(Z), Y(0.24), m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(X(Z), Y(0) + 18, `${Z}`, 11.5, m4Cpal.teal, 'middle'))
  }
  p.push(m4Carrow(X(20), Y(0), X(83), Y(0), m4Cpal.green, 2.2))
  p.push(m4Carrow(X(20), Y(0), X(20), Y(0.247), m4Cpal.green, 2.2))
  p.push(m4Ctxt(X(50), Y(0) + 40, 'atomic number Z', 13, m4Cpal.greenInk, 'middle', '700'))
  p.push(m4Ctxt(X(20) - 6, Y(0.24), 'λ_Kα (nm)', 13, m4Cpal.greenInk, 'end', '700'))
  // the model curve λ = c/(3/4·R∞c·(Z−1)²)
  const pts: string[] = []
  for (let Z = 23.6; Z <= 80.01; Z += 0.5) pts.push(`${m4Cr(X(Z))},${m4Cr(Y(m4ClamModel(Z)))}`)
  p.push(m4Cpoly(pts, m4Cpal.orange, 2.6))
  // the four fingerprint elements, measured values
  const marks: Array<[number, number, string]> = [
    [29, 0.15406, 'Cu 0.15406 nm'], [42, 0.07107, 'Mo 0.07107 nm'], [47, 0.05608, 'Ag 0.05608 nm'], [74, 0.020901, 'W 0.02090 nm'],
  ]
  for (const [Z, lam, label] of marks) {
    p.push(m4Cdot(X(Z), Y(lam), m4Cpal.red, 5))
  }
  p.push(m4Ctxt(X(29) + 12, Y(0.15406) + 20, 'Cu 0.15406 nm', 11.5, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(42) - 10, Y(0.07107) + 22, 'Mo 0.07107 nm', 11.5, m4Cpal.red, 'end', '700'))
  p.push(m4Ctxt(X(47) + 10, Y(0.05608) + 22, 'Ag 0.05608 nm', 11.5, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(74) - 12, Y(0.020901) + 22, 'W 0.02090 nm', 11.5, m4Cpal.red, 'end', '700'))
  // annotations
  p.push(m4Ctxt(X(62), 100, 'the (Z−1)⁻² collapse: one step up Z', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(X(62), 116, 'hardens the line fast — the curve', 11.5, m4Cpal.amber, 'start'))
  p.push(m4Ctxt(X(62), 132, 'plunges by more than a factor of 7', 11.5, m4Cpal.amber, 'start'))
  p.push(m4Ctxt(150, 30, 'model curve: the hydrogenic', 11.5, m4Cpal.orange, 'start', '700'))
  p.push(m4Ctxt(150, 46, '(Z−1)² prediction; the dots', 11.5, m4Cpal.orange, 'start'))
  p.push(m4Ctxt(150, 62, 'are the measured lines', 11.5, m4Cpal.orange, 'start'))
  return m4CsvgWrap(860, 430, 'The K-alpha wavelength against atomic number: the hydrogenic model curve falls as one over Z minus one squared, with the measured copper, molybdenum, silver and tungsten lines marked on and just above it', p)
}

/* body figure 4 — the model-vs-measured honest deviation bars */
const m4CFigDevBars = (): string => {
  const p: string[] = []
  const base = 340
  const H = (pct: number) => (pct / 10) * 250
  // grid + axis
  for (const pct of [2, 4, 6, 8, 10]) {
    p.push(m4Cline(110, base - (pct / 10) * 250, 810, base - (pct / 10) * 250, m4Cpal.grid, 1, '2 6'))
    p.push(m4Ctxt(102, base - (pct / 10) * 250 + 4, `${pct}%`, 11.5, m4Cpal.teal, 'end'))
  }
  p.push(m4Carrow(110, base, 820, base, m4Cpal.green, 2.2))
  p.push(m4Ctxt(460, 60, 'the model drifts — λ_model above λ_measured, as percent of measured', 13, m4Cpal.greenInk, 'middle', '700'))
  // the four bars
  const bars: Array<[number, number, string, string]> = [
    [180, 0.6, '+0.6%', 'Cu Z=29'], [370, 1.7, '+1.7%', 'Mo Z=42'],
    [560, 2.4, '+2.4%', 'Ag Z=47'], [750, 9.1, '+9.1%', 'W Z=74'],
  ]
  const colors = [m4Cpal.teal, m4Cpal.amber, m4Cpal.mid, m4Cpal.red]
  bars.forEach(([x, pct, lab, name], i) => {
    p.push(m4Crect(x - 55, base - H(pct), 110, H(pct), i === 3 ? m4Cpal.panel2 : m4Cpal.panel, colors[i], 2.2, 3))
    p.push(m4Ctxt(x, base - H(pct) - 12, lab, 13.5, colors[i], 'middle', '700'))
    p.push(m4Ctxt(x, base + 22, name, 12.5, m4Cpal.ink, 'middle', '700'))
  })
  p.push(m4Ctxt(460, base + 52, 'copper nearly pure hydrogenic · tungsten bends by 9% — relativistic K shells + imperfect screening', 12, m4Cpal.tealInk, 'middle', '700'))
  p.push(m4Ctxt(460, base + 74, 'the deviations are named, not hidden: the model is a first word, not the last', 11.5, m4Cpal.amber, 'middle', '700'))
  return m4CsvgWrap(860, 430, 'The honest deviation bars: the hydrogenic model wavelength sits above the measured K-alpha wavelength by 0.6 percent for copper, 1.7 for molybdenum, 2.4 for silver and 9.1 for tungsten', p)
}

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m4CsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m4Csvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m4C solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the ladder read: which fall makes which line */
const m4CSolShells = (): string => {
  const p: string[] = []
  p.push(m4Cline(60, 140, 200, 140, m4Cpal.red, 4))
  p.push(m4Cline(60, 80, 200, 80, m4Cpal.amber, 4))
  p.push(m4Cline(60, 28, 200, 28, m4Cpal.teal, 4))
  p.push(m4Ctxt(208, 144, 'K', 12, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(208, 84, 'L', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(208, 32, 'M', 12, m4Cpal.teal, 'start', '700'))
  p.push(m4Carrow(110, 74, 110, 132, m4Cpal.orange, 2.4))
  p.push(m4Ctxt(120, 108, 'Kα', 12, m4Cpal.orange, 'start', '700'))
  p.push(m4Carrow(160, 34, 160, 132, m4Cpal.amber, 2.4))
  p.push(m4Ctxt(170, 84, 'Kβ', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Ctxt(230, 120, 'M→K pays more than L→K:', 11.5, m4Cpal.greenInk, 'start', '700'))
  p.push(m4Ctxt(230, 136, 'Kβ is always the harder line', 11.5, m4Cpal.greenInk, 'start'))
  return m4Csvg(460, 170, 'The ladder read for this solution: L to K makes K-alpha, M to K makes K-beta, and the deeper fall always pays the harder photon', p)
}

/* solution figure — the Moseley back-solve: ringed Cu point on the line */
const m4CSolMoseley = (): string => {
  const X = (Z: number) => 60 + ((Z - 20) * 360) / 60
  const Y = (u: number) => 160 - (u * 120) / 4.2e9
  const sqnu = (lam_nm: number) => Math.sqrt(m4Cc / (lam_nm * 1e-9))
  const p: string[] = []
  p.push(m4Carrow(X(20), Y(0), X(84), Y(0), m4Cpal.green, 1.8))
  p.push(m4Carrow(X(20), Y(0), X(20), Y(4.2e9), m4Cpal.green, 1.8))
  p.push(m4Cline(X(20), Y(m4CaMose * 19), X(80), Y(m4CaMose * 79), m4Cpal.orange, 2.2))
  p.push(m4Ctxt(X(50), Y(0) + 18, 'Z', 11, m4Cpal.teal, 'middle'))
  p.push(m4Ctxt(X(22), Y(4.05e9), '√ν', 11, m4Cpal.teal, 'start'))
  p.push(m4Ccircle(X(29), Y(sqnu(0.15406)), 9, m4Cpal.red, 2.2))
  p.push(m4Cdot(X(29), Y(sqnu(0.15406)), m4Cpal.red, 4))
  p.push(m4Ctxt(X(29) + 12, Y(sqnu(0.15406)) + 16, 'Cu: Z−σ = 28.083', 11, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(29) + 12, Y(sqnu(0.15406)) + 30, '→ σ = 0.917', 11, m4Cpal.red, 'start', '700'))
  p.push(m4Ctxt(X(56), Y(m4CaMose * 56) - 12, '√ν = a(Z−1)', 11, m4Cpal.orange, 'middle', '700'))
  return m4Csvg(460, 200, 'The Moseley back-solve for this solution: the measured copper point ringed against the sigma equals one line, whose horizontal offset reads 28.083 and gives sigma 0.917', p)
}

/* solution figure — the threshold gate for the Mo Kα photon */
const m4CSolGate = (): string => {
  const X = (lam: number) => 50 + ((lam - 70.6) * 360) / 0.8
  const p: string[] = []
  // forbidden zone left of the wall
  p.push(m4Crect(X(70.6), 66, X(70.85) - X(70.6), 26, m4Cpal.panel2, '', 0, 3))
  p.push(m4Ctxt(X(70.72), 84, 'forbidden: λ < λₘᵢₙ', 10.5, m4Cpal.red, 'middle', '700'))
  // the axis
  p.push(m4Carrow(X(70.6), 96, X(71.6), 96, m4Cpal.green, 2))
  for (const lam of [70.6, 70.8, 71.0, 71.2, 71.4]) {
    p.push(m4Cline(X(lam), 92, X(lam), 100, m4Cpal.teal, 1.4))
    p.push(m4Ctxt(X(lam), 114, `${lam.toFixed(1)}`, 10.5, m4Cpal.teal, 'middle'))
  }
  p.push(m4Ctxt(X(71.1), 134, 'wavelength (pm)', 11.5, m4Cpal.greenInk, 'middle', '700'))
  // the wall at 70.85 and the photon at 70.93 — honestly scaled
  p.push(m4Cline(X(70.85), 56, X(70.85), 96, m4Cpal.red, 2.4))
  p.push(m4Cdot(X(70.93), 80, m4Cpal.orange, 5))
  p.push(m4Ctxt(X(70.85), 46, 'λₘᵢₙ at 17.5 kV = 70.85 pm', 10.5, m4Cpal.red, 'middle', '700'))
  p.push(m4Ctxt(X(71.05), 66, 'Mo Kα: 70.93 pm', 10.5, m4Cpal.orange, 'middle', '700'))
  p.push(m4Ctxt(X(71.1), 158, 'the gate opens when the wall passes the photon', 11.5, m4Cpal.tealInk, 'middle', '700'))
  return m4Csvg(460, 175, 'The threshold gate for this solution: at 17.5 kilovolts the minimum wavelength is 70.85 picometres, just short of the 70.93 picometre molybdenum K-alpha photon, so the line is admitted', p)
}

/* solution figure — the W Kα/Kβ register bars with the 1.1336 ratio */
const m4CSolKbeta = (): string => {
  const p: string[] = []
  const scale = 5.6 // px per keV
  p.push(m4Crect(90, 36, 59.318 * scale, 30, m4Cpal.panel, m4Cpal.orange, 2))
  p.push(m4Ctxt(90 + 59.318 * scale + 8, 56, 'Kα = 59.318 keV', 12, m4Cpal.orange, 'start', '700'))
  p.push(m4Crect(90, 84, 67.244 * scale, 30, m4Cpal.panel2, m4Cpal.amber, 2))
  p.push(m4Ctxt(90 + 67.244 * scale + 8, 104, 'Kβ = 67.244 keV', 12, m4Cpal.amber, 'start', '700'))
  p.push(m4Cline(90, 126, 90 + 67.244 * scale, 126, m4Cpal.tealInk, 1.6, '4 4'))
  p.push(m4Ctxt(90 + 33.6 * scale, 146, 'Kβ/Kα = 67.244/59.318 = 1.1336', 12, m4Cpal.tealInk, 'middle', '700'))
  p.push(m4Ctxt(90, 20, 'the tungsten K register, to scale', 11.5, m4Cpal.greenInk, 'start', '700'))
  return m4Csvg(560, 165, 'The tungsten K register for this solution: the K-beta bar at 67.244 kiloelectronvolts is 1.1336 times the K-alpha bar at 59.318', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4C: Lesson = {
  id: 'mod-characteristic-lines',
  number: '4.3',
  title: 'Characteristic Lines',
  concepts: [
    'the K-vacancy cascade',
    'the characteristic lines Kα and Kβ',
    'the hydrogenic model E_Kα ≈ (3/4)·13.6·(Z−1)² eV',
    "Moseley's law √ν = a(Z−σ)",
    'the screening constants σ_K and σ_L',
    'the K-edge excitation threshold',
    'the element fingerprint table',
  ],
  objectives: [
    'tell the vacancy story: how a knocked-out K electron and the falling L and M electrons manufacture the Kα and Kβ photons',
    'derive the hydrogenic model E_Kα ≈ (3/4)·13.6·(Z−1)² eV, apply it at any Z, and quote its honest deviations from measurement',
    'use Moseley\'s law √ν = a(Z−σ) with a = 4.96727×10⁷ Hz½ and back-solve the screening constant σ from a measured wavelength',
    'run the Kβ register (W Kβ1 = 67.244 keV, Kβ/Kα = 1.1336) and the L-series model with σ_L = 7.4',
    'state the excitation-threshold rule and compute the gate voltage that admits a given K line into the beam',
    'read the Cu/Mo/Ag/W fingerprint table in both currencies — wavelength and photon energy — and convert between them',
  ],
  prerequisites: ['mod-production-register', 'mod-energy-level-arithmetic'],
  sources: ['codata-2018', 'hyperphysics-moseley', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Lesson 4.1 drew one spectrum and put two mechanisms on it: the smooth bremsstrahlung hill, and a handful of spikes standing on the hill at addresses no dial controls. Lesson 4.2 owned the hill — its cliff, its register, its split ledger. This lesson owns the spikes. A characteristic line is the target speaking in its own voice: while the continuum's hardest photon is set by the tube voltage alone, the spikes sit at wavelengths fixed by the target's atomic number, unchanged when you double the voltage, the current, or the cooling flow. That voltage-independence is the tell. A photon that ignores the dial must be paying out a difference of internal energy levels inside the target's own atoms — and the whole craft of this lesson is learning to read those differences, model them with a hydrogenic formula, straighten them into Moseley's line, and tabulate them into the fingerprint that identifies any element in any beam." },

    { kind: 'heading', text: 'The Vacancy Story' },
    { kind: 'para', text: "Start with the machinery of the spike. In a heavy atom the electrons are organised into shells by binding energy: the K shell (n = 1) holds the two tightest-bound electrons, the L shell (n = 2) the next eight, the M shell (n = 3) the next eighteen — the same n-ladder lesson 4.2's neighbour, the Bohr arithmetic of mod-energy-level-arithmetic, made physical. An incoming electron from the tube, carrying tens of keV, can do something no light interaction can: it can strike one of the two K electrons squarely enough to eject it from the atom entirely. The atom is now wounded — a vacancy sits in its deepest shell, and the atom carries a huge store of potential energy, because every electron above the hole is sitting on a rung far above an empty floor." },
    { kind: 'para', text: "The wound closes fast, and the closing pays. An L electron drops into the K vacancy, and the energy it gives up — the whole L-to-K binding-energy gap — leaves as one photon. That photon is the Kα line. Or an M electron, falling from one rung higher, drops into the same hole and pays the bigger M-to-K gap: that is the Kβ line, always the harder photon of the two. The falling electron does not choose to emit because it is pretty; it emits because the vacancy is a steep downhill and quantum mechanics charges a toll for every drop. The shell diagram below shows the whole story in one picture: the knock-out that creates the vacancy, the falls that fill it, and the photons each fall pays." },
    { kind: 'figure', caption: "The shell-vacancy diagram: an incoming tube electron knocks out a K electron and leaves a vacancy; an L electron falling in emits the Kα photon (the L→K gap), an M electron falling in emits the harder Kβ photon (the M→K gap), and an M→L fall pays the softer Lα line. The tungsten panel quotes the register: Kα = 59.32 keV, Kβ = 67.244 keV, ratio 1.1336.", svg: m4CFigShells() },
    { kind: 'para', text: "Read the diagram's economics closely, because every exercise in this lesson runs on it. The photon's energy is exactly the gap between the rungs the fall crosses — no more, no less — so the line's energy is a property of the atom's ladder, not of the electron that climbed it. The incoming tube electron merely opens the account; it does not set the price. Two consequences follow immediately. First, the same vacancy can be filled in several ways — by an L electron (Kα) or an M electron (Kβ) — so a K vacancy pays out a family of lines, the K series, all sharing one hole. Second, a vacancy in the L shell pays its own family: an M electron falling into an L hole emits an Lα photon, softer and longer-wavelength than any K line, because the L-to-M gap is far smaller than the K-to-L gap. The families stack: K series hardest, L series softer, M series softer still." },
    { kind: 'callout', tone: 'definition', title: 'Characteristic line — the formal statement', text: "A characteristic line is a spectral line emitted when an electron falls into a vacancy in an inner shell of a target atom; its photon energy equals the binding-energy difference of the two shells involved. The line is characteristic of the target element — its energy depends on the target's atomic number Z and on nothing else about the tube — and lines are named by the shell that fills the vacancy: Kα (L→K), Kβ (M→K), Lα (M→L)." },
    { kind: 'terms', items: [
      { term: 'the K shell', def: "The innermost electron shell (n = 1) of a heavy atom, holding two electrons bound by tens of keV in a heavy target — tungsten's K electrons sit deepest of all the elements used in X-ray work, which is why tungsten's lines are the hardest." },
      { term: 'the vacancy', def: "The empty seat left in an inner shell after an electron is ejected. The vacancy is the entire production licence for characteristic radiation: no vacancy, no line — which is why every K line carries a threshold voltage." },
      { term: 'the Kα line', def: "The photon emitted when an L electron falls into a K vacancy (L→K). The workhorse of X-ray crystallography: copper's Kα at 0.15406 nm is the most-used wavelength in the discipline's history." },
      { term: 'the Kβ line', def: "The photon emitted when an M electron falls into a K vacancy (M→K). Harder than Kα — the M rung sits further above K — but fainter, because M electrons are fewer and the fall less probable. For tungsten the register reads Kβ1 = 67.244 keV against Kα at 59.3184 keV, a ratio of 1.1336." },
      { term: 'the L series', def: "The family of lines paid when M (or higher) electrons fall into an L-shell vacancy. Softer than the K series by roughly an order of magnitude; tungsten's Lα line rides near 0.14764 nm, in the soft band the tube window and air preferentially eat." },
      { term: 'the fingerprint', def: "The set of line energies a target emits — Cu 8.05 keV, Mo 17.45 keV, Ag 22.11 keV, W 59.32 keV — as identity-fixing as a barcode. X-ray fluorescence spectroscopy is the industrial art of reading that barcode from the lines alone." },
      { term: 'the screening constant σ', def: "The correction that turns the bare hydrogenic formula into a working model: the falling electron does not see the full nuclear charge Z but roughly Z−σ, because the electrons left behind in the same inner shell screen one unit of charge. For K lines σ is a shade under 1; for L lines it is much larger." },
      { term: 'the K-edge', def: "The minimum photon energy (equivalently, tube voltage) that can eject a K electron at all — the price of creating the vacancy. K lines cannot exist below it, whatever the current: the factory that makes vacancies is shut." },
    ] },
    { kind: 'para', text: "One more piece of the story belongs here because examiners love it and physics demands it: the ejected K electron does not become a photon. It leaves as an electron, carrying its binding energy plus whatever share of the incoming electron's momentum it took — it joins the target's electron sea and, like every stopping electron, contributes to the continuum instead. The characteristic spike and the bremsstrahlung hill are thus made by different exits of the same entrance: the hill is the incoming electron's own braking payout; the spikes are the target's internal relighting, paid from binding-energy accounts that existed before the tube was switched on. That is why the spike addresses stand still while the hill shifts wholesale with every kilovolt." },

    { kind: 'heading', text: 'The Hydrogenic Model' },
    { kind: 'para', text: "The vacancy story names the mechanism; a model turns it into numbers. The question the model answers: given a target of atomic number Z, what energy should the Kα line carry? The falling electron is, just before the fall, bound in the L shell of an atom whose K shell is half-empty — one electron gone, one still in place. To a first approximation the falling electron sees a nucleus of charge Z with exactly one K electron in the way, screening one unit of charge. Its effective nuclear charge is therefore Z_eff ≈ Z−1, and the levels it occupies are the hydrogenic levels — the Bohr formula of mod-energy-level-arithmetic with Z−1 standing where hydrogen's 1 stands. The Kα photon is the difference between the n = 2 and n = 1 rungs of that scaled ladder." },
    { kind: 'derivation', title: 'The hydrogenic Kα energy from the Bohr ladder', statement: "Model the electron that falls into the K vacancy as hydrogenic with effective nuclear charge $Z_{eff} = Z - 1$: one K electron remains and screens one unit of the nuclear charge. Find the energy of the photon emitted in the $n = 2 \\to n = 1$ fall.", steps: [
      { label: 'The hydrogenic ladder', formula: 'E_n = -\\frac{13.6\\,Z_{eff}^2}{n^2}\\ \\text{eV}', explanation: "The Bohr levels scale as the square of the charge the electron sees. With one K electron screening one unit, the falling electron's ladder is hydrogen's multiplied by (Z−1)² — lesson 4.2's arithmetic wearing a heavier crown." },
      { label: 'The two rungs of the fall', formula: 'E_2 - E_1 = 13.6\\,Z_{eff}^2\\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right) = \\frac{3}{4}\\cdot 13.6\\,Z_{eff}^2\\ \\text{eV}', explanation: "The L→K gap is three quarters of the ladder's ground-scale — the same 3/4 that runs hydrogen's Lyman-α, now multiplied by (Z−1)². For bare hydrogen this factor gives 10.2 eV; for a tungsten ion it is amplified by 73²." },
      { label: 'Insert the screened charge', formula: 'E_{K\\alpha} \\approx \\frac{3}{4}\\cdot 13.6\\,(Z-1)^2\\ \\text{eV}', explanation: "One line, one screening assumption: Z_eff = Z−1 because exactly one K electron remains. Every number in the model register below is this formula evaluated at the target's Z." },
      { label: 'The frequency face', formula: '\\nu_{K\\alpha} = \\frac{3}{4}\\,R_\\infty c\\,(Z-1)^2', explanation: "Dividing by h trades the electron-volt form for the frequency form with R∞c = 3.289842×10¹⁵ Hz — the face Moseley plotted, because a spectrometer measures frequencies, not electron-volts." },
    ], result: "E_Kα ≈ (3/4)·13.6·(Z−1)² eV — the hydrogenic model of the Kα line. One screening electron, one squared charge, one 3/4 from the n = 2 → n = 1 gap." },
    { kind: 'equation', latex: 'E_{K\\alpha} \\approx \\frac{3}{4}\\cdot 13.6\\,(Z-1)^2\\ \\text{eV}, \\qquad \\nu_{K\\alpha} = \\frac{3}{4}\\,R_\\infty c\\,(Z-1)^2, \\tag{1}', note: "the model in both currencies. Evaluate the energy face at Cu (Z = 29): (3/4)·13.6·28² = 8.0001 keV. The measured value is 8.0478 keV — the model is close, and the model's error is honest and systematic, as the register below shows." },
    { kind: 'para', text: "Now hold the model against measurement — the register that keeps this lesson honest. For copper (Z = 29) the model gives E_Kα = 8.0001 keV, which converts to a wavelength of 0.15498 nm; the measured line sits at 0.15406 nm, 8.0478 keV. The model's wavelength is long by 0.6% — remarkably good for a one-argument formula. For molybdenum (Z = 42) the model gives 17.1534 keV, λ = 0.072279 nm, against a measured 17.4454 keV at 0.07107 nm: 1.7% long. For silver (Z = 47) the model wavelength is 0.057421 nm against 0.05608 measured: 2.4% long. And for tungsten (Z = 74) the model gives λ = 0.0228 nm against the measured 0.02090 nm — a full 9% long. The drift is not noise; it is the model's honest signature, growing with Z exactly as the physics of screening and relativity says it must." },
    { kind: 'table', caption: "The model-vs-measured register: the hydrogenic prediction E_Kα ≈ (3/4)·13.6·(Z−1)² eV against the measured Kα line, with the honest deviation of the model wavelength above the measured one", head: ['target (Z)', 'model λ_Kα (nm)', 'measured λ_Kα (nm)', 'measured E_Kα (keV)', 'honest deviation'], rows: [
      ['Fe (26)', '0.194404', '0.193604', '6.40', '+0.4%'],
      ['Cu (29)', '0.15498', '0.15406', '8.0478', '+0.6%'],
      ['Mo (42)', '0.072279', '0.07107', '17.4454', '+1.7%'],
      ['Ag (47)', '0.057421', '0.05608', '22.1085', '+2.4%'],
      ['W (74)', '0.0228', '0.02090', '59.3184', '+9%'],
    ] },
    { kind: 'para', text: "The deviation bars below make the drift visible at a glance: a low-Z row of nearly flat bars — copper's model is within a hair of pure hydrogenic behaviour — and then a climb, molybdenum at 1.7%, silver at 2.4%, tungsten standing a full 9% above its measurement. Two honest causes share the blame, and both strengthen as Z grows. Screening is imperfect: the surviving K electron does not cancel exactly one unit of charge, and the higher shells lean in too, so the effective charge is not precisely Z−1 — which is why Moseley's σ (next section) comes out just under 1 and varies from element to element. And relativity bends the ladder: in a Z = 74 field the K electrons move at a substantial fraction of c, their masses grow, the K rung sinks deeper than any non-relativistic formula allows, and the real gap — hence the real photon — hardens beyond the model's reach. The model is the first word on the Kα line, not the last; the honest deviations are part of the lesson, named rather than smoothed away." },
    { kind: 'figure', caption: "The model-vs-measured deviation bars: the hydrogenic model wavelength sits above the measured Kα wavelength by +0.6% (Cu), +1.7% (Mo), +2.4% (Ag) and +9% (W) — the drift grows with Z because screening and relativistic corrections both strengthen as the nucleus's charge deepens.", svg: m4CFigDevBars() },
    { kind: 'callout', tone: 'warn', title: 'Do not hide the drift', text: "A model that quotes Cu to 0.6% and W to 9% is not two models — it is one model with an honesty range. Never quote the hydrogenic Kα formula for tungsten to four figures as if it were exact, and never fudge a measured register to agree with the model. The engine of this chapter carries both columns — model and measured — and so should every solution: give the model value, give the measured value, name the gap. Exam mark schemes award the gap when they ask for a 'comment on the model'." },
    { kind: 'example', title: 'Run the model register: copper\'s Kα in energy and wavelength, model against measured', steps: [
      "Sol. Split the model evaluation from the measured comparison.",
      "Take the model at Z = 29: E_Kα = (3/4)·13.6·(29−1)² = (3/4)·13.6·784 = 8000.1 eV → the register's 8.0001 keV.",
      "Now, the model wavelength: λ = 1239.842/8.0001 = 0.15498 nm — the six-figure register value 0.154977 rounded to five.",
      "Now, the measured pair: λ = 0.15406 nm and E = 8.0478 keV — the model sits above the measured wavelength by (0.15498 − 0.15406)/0.15406 = +0.6%.",
      "Check the direction: the model being long in λ means it is soft in energy — imperfect screening lets the model's ladder run shallow; the real atom's gap is a little steeper.",
      "Hence the copper verdict: model 8.0001 keV / 0.15498 nm, measured 8.0478 keV / 0.15406 nm, honest deviation +0.6% — hydrogenic arithmetic surviving contact with a real atom to better than one percent.",
    ], answer: "model E_Kα = 8.0001 keV (λ = 0.15498 nm); measured 8.0478 keV (λ = 0.15406 nm); deviation +0.6%" },

    { kind: 'heading', text: "Moseley's Law" },
    { kind: 'para', text: "Henry Moseley, working in Rutherford's Manchester laboratory in 1913-14, did something more radical than model one line: he measured the Kα frequencies of a long run of elements and plotted the square root of the frequency against the element's place in the periodic table. The points fell on a straight line. That straightness is the deep content of the hydrogenic model — take equation (1)'s frequency face, ν ∝ (Z−1)², and square-root it: √ν ∝ (Z−1). Any law of the form (Z−1)² prints a straight line when you plot its square root, and Moseley's genius was to plot the form that makes the physics visible. His version allows the screening to be a parameter rather than a hardcoded 1: √ν = a(Z−σ), with a the slope and σ the screening constant the line's geometry hands back." },
    { kind: 'equation', latex: '\\sqrt{\\nu_{K\\alpha}} = a\\,(Z - \\sigma), \\qquad a = \\sqrt{\\tfrac{3}{4} R_\\infty c} = 4.96727\\times 10^{7}\\ \\text{Hz}^{1/2}, \\tag{2}', note: "Moseley's law for the K series. The slope a is fixed by nature — √(3/4·R∞c) = 4.96727×10⁷ Hz½ — while the screening σ is the line's horizontal offset, back-solved from each element's measured wavelength: Cu gives σ = 0.917, Mo gives σ = 0.653." },
    { kind: 'para', text: "The slope deserves a moment of respect, because it is not a fitted number: a = √(3/4·R∞c) = 4.96727×10⁷ Hz½, built from the Rydberg frequency that hydrogen's own spectrum fixes. Moseley's line therefore has one free parameter only — the offset σ — and that parsimony is what made his plot an instrument. Slide the σ = 1 line along the Z axis and it passes through the measured points; the slide distance IS the screening. The model intercepts are worth memorising in their own right: for copper the σ = 1 prediction is √ν = a×28 = 1.39084×10⁹ Hz½; for molybdenum a×41 = 2.03658×10⁹ Hz½; for silver a×46 = 2.28495×10⁹ Hz½. The measured points sit just above these — above, because the true screening is a shade under 1, pushing the effective charge up and the line's frequency with it." },
    { kind: 'para', text: "Back-solving σ is the law's daily work, and it is one square root. Take copper's measured Kα wavelength, 0.15406 nm: the frequency is ν = c/λ, so √ν = 1.39496×10⁹ Hz½ — then divide by a and the line reports Z−σ = 28.083, hence σ = 29 − 28.083 = 0.917. Run the same craft on molybdenum (λ = 0.07107 nm) and the line reports Z−σ = 41.347, so σ = 0.653. Two elements, two screenings, both under 1 — the surviving K electron screens slightly less than one full unit, and it screens less effectively in molybdenum than in copper. The Moseley plot below carries all of this at once: the σ = 1 line, the measured points for Fe, Cu, Mo, Ag and W riding just above it, and the drift that grows — gently — toward tungsten." },
    { kind: 'figure', caption: "The Moseley plot: √ν of the measured Kα lines against Z, on the straight line √ν = a(Z−1) with a = 4.96727×10⁷ Hz½. The Fe, Cu, Mo, Ag and W points ride just above the σ = 1 line — the back-solved screenings (Cu σ = 0.917, Mo σ = 0.653) measure exactly that lift.", svg: m4CFigMoseley() },
    { kind: 'callout', tone: 'insight', title: 'The line that ordered the elements', text: "Moseley's straight line did more than model Kα — it re-keyed the periodic table to atomic number. Arrange the elements by Z and every Kα lands on one line, gaps and all; arrange them by atomic weight (the 1913 standard) and the line kinks. Lesson 4.6 tells that story in full — the pair-swaps it fixed, the holes it rang at Z = 43, 61, 72, 75, the elements the holes predicted. Here, take the structural point: a two-parameter line (slope fixed, one screening offset) swallowed forty elements' worth of spectra. That is what plotting √ν instead of ν buys — the same trick as 4.2's inverse straight line, used this time to read charge instead of Planck's constant." },
    { kind: 'example', title: 'Model the silver line: the hydrogenic prediction against the measured 0.05608 nm', steps: [
      "Sol. Split the model ladder from the measured verdict.",
      "Take the model at Z = 47: E_Kα ≈ (3/4)·13.6·46² = (3/4)·13.6·2116 = 21590 eV ≈ 21.6 keV — the energy face, good to the precision the screening assumption earns.",
      "Now, the model wavelength from the frequency face: ν = (3/4)·R∞c·46² = (3/4)·3.289842×10¹⁵·2116, and λ = c/ν = 0.057421 nm — the register's six-figure model value.",
      "Now, the measured line: λ = 0.05608 nm (E = 22.1085 keV — the fingerprint table's 22.11 keV).",
      "Check the deviation: (0.057421 − 0.05608)/0.05608 = +2.4% — the model long in wavelength, the real line harder, the drift larger than copper's +0.6% and smaller than tungsten's +9%.",
      "Hence silver's verdict: model 0.057421 nm, measured 0.05608 nm, deviation +2.4% — the (Z−1)² ladder bending under Z = 47's growing screening and relativistic load.",
    ], answer: "model λ_Kα(Ag) = 0.057421 nm; measured 0.05608 nm; honest deviation +2.4%" },

    { kind: 'heading', text: 'The Kβ Register and the L-Series' },
    { kind: 'para', text: "One K vacancy, several payouts — the K series is not one line but a family, and the family's hardest member gets its own register. When an M electron (rather than an L electron) falls into the K hole, the fall crosses one extra rung and the photon comes out harder: for tungsten, Kβ1 carries 67.244 keV against Kα's 59.3184 keV. The ratio Kβ/Kα = 67.244/59.318 = 1.1336 is the register's cleanest entry — a dimensionless fingerprint that no tube setting can move. Intensities, though, run the other way: the Kβ spike is always the fainter of the two, because M electrons are fewer than L electrons and the M→K fall competes with other exits for the same vacancy. Crystallographers who want pure Kα radiation put a filter between target and beam tuned to eat Kβ preferentially — nickel foil for a copper target — one of the craft's oldest tricks, and a direct consequence of the ratio being fixed." },
    { kind: 'para', text: "Below the K series lies the L series, and its model repeats the hydrogenic trick with two changes. The fall is now M→L: in hydrogen language, n = 3 → n = 2, whose gap carries the factor (1/4 − 1/9) = 5/36 instead of 3/4. And the screening is far heavier: an L electron is screened by the entire K pair below it plus its L-shell partner, so the effective charge runs nearer Z−7.4 than Z−1. Back-solving the L series for tungsten hands over σ_L = 7.4, and the model then reads λ_Lα = 0.1479 nm for the measured 0.14764 nm — a miss of under two parts in a thousand, better than the K model manages at the same Z, because at the L rung the relativistic corrections that bend tungsten's K ladder are far milder. The Lα line is correspondingly soft: near 0.148 nm it sits in the band that air and tube windows eat, which is why the K lines dominate every practical beam even though the L series is always there." },
    { kind: 'equation', latex: 'E_{L\\alpha} \\approx \\frac{5}{36}\\cdot 13.6\\,(Z-\\sigma_L)^2\\ \\text{eV}, \\qquad \\sigma_L = 7.4\\ \\text{(back-solved for W)}, \\tag{3}', note: "the L-series model: the M→L gap carries 5/36 (the n = 3 → n = 2 hydrogenic factor) and the screening σ_L = 7.4. For tungsten it gives λ_Lα = 0.1479 nm against the measured 0.14764 nm — inside 0.2%." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: "The four moves examiners drill from the first half of this lesson: (1) name the fall — Kα is L→K, Kβ is M→K, Lα is M→L, and the photon's energy is the gap; (2) evaluate E_Kα ≈ (3/4)·13.6·(Z−1)² eV fast, and convert to λ with 1239.842/E(keV) nm; (3) quote the honest deviations — Cu +0.6%, Mo +1.7%, W +9% — when asked to 'comment on the model'; (4) run the Kβ ratio 1.1336 and the σ_L = 7.4 L-series check. Every exercise below is exam-style." },

    { kind: 'heading', text: 'The Excitation Threshold' },
    { kind: 'para', text: "A characteristic line has a birth certificate, and the continuum's wall signs it. To emit a Kα photon at all, the target must first possess a K vacancy — and vacancies are made by incoming electrons energetic enough to eject a K electron outright. Below that energy the whole K series is silent: there are L and M electrons aplenty, but no hole for any of them to fall into. This is the excitation threshold, and in tube language it is a voltage statement: the K lines of a target appear only when the tube voltage pushes the Duane-Hunt wall past the line's energy — lesson 4.2's gate, now working as the vacancy factory's switch." },
    { kind: 'para', text: "Read the gate on the chapter's working targets. Molybdenum's Kα photon carries 17.48 keV (λ = 70.93 pm), so the gate opens when λ_min drops below 70.93 pm — which happens at V = 17.48 kV, and comfortably by 17.5 kV, where the register's wall sits at 70.85 pm. Below 17.5 kV a molybdenum spectrum is pure continuum; above it, the 17.48 keV spike stands up out of the hill. Silver's threshold is pinned at 22.16 keV — push a silver-target tube past 22.16 kV and the 22.11 keV Kα line appears. Tungsten's K-edge sits at 69.5 kV, and the 69.5 kV number teaches the deepest point in this section: the edge (the full K binding energy, the price of the vacancy) is HIGHER than the Kα photon energy (59.32 keV, the K−L gap the fall pays). The vacancy costs the whole ladder depth; the photon only pays the top step. Every threshold in the register follows the same logic, and the list below gathers them." },
    { kind: 'list', items: [
      "Mo: the Kα line at 17.48 keV (70.93 pm) is admitted when V pushes λ_min below 70.93 pm — the gate opens at 17.48 kV, and the register's 17.5 kV row (λ_min = 70.85 pm) confirms it open.",
      "Ag: the K threshold is pinned at 22.16 keV; the fingerprint Kα line at 22.11 keV (0.05608 nm) appears just past it.",
      "W: the K-edge sits at 69.5 kV — the price of ejecting a K electron outright — while the Kα photon the vacancy later pays carries only 59.32 keV, the K→L step.",
      "The general rule: no vacancy, no line. A tube can run all year below its target's threshold and never emit one characteristic photon, no matter the filament current.",
      "The diagnostic flip side: seeing a target's Kα in a spectrum certifies that the tube voltage exceeded the K threshold — a one-line voltage audit hidden inside every recorded spectrum.",
    ] },
    { kind: 'formula', name: 'The hydrogenic Kα model', latex: 'E_{K\\alpha} \\approx \\frac{3}{4}\\cdot 13.6\\,(Z-1)^2\\ \\text{eV}', note: "one screening electron, one 3/4 gap factor: Cu → 8.0001 keV, Mo → 17.1534 keV; honest deviations +0.6% and +1.7% against measurement" },
    { kind: 'formula', name: "Moseley's law (K series)", latex: '\\sqrt{\\nu_{K\\alpha}} = a\\,(Z-\\sigma), \\quad a = 4.96727\\times 10^{7}\\ \\text{Hz}^{1/2}', note: "the straight line that ordered the elements; back-solved screenings Cu σ = 0.917, Mo σ = 0.653 — both a shade under the hardcoded 1" },
    { kind: 'formula', name: 'The threshold gate', latex: 'V_{\\text{gate}}(\\text{kV}) = E_{\\text{line}}(\\text{keV})', note: "a K line of energy E keV is admitted when the tube voltage first exceeds E kV — the identity E(keV) = V(kV) from lesson 4.2, now as the vacancy factory's switch" },

    { kind: 'heading', text: 'The Fingerprint Table' },
    { kind: 'para', text: "Everything in this lesson compresses into one table, and the table is the chapter's most-used page. Four targets, two currencies: the Kα wavelength a crystallographer diffracts with, and the Kα photon energy a fluorescence detector counts. The two columns are one division apart — λ = 1239.842/E — and the energies climb by factors that make each element unmistakable: copper's 8.05 keV, molybdenum's 17.45, silver's 22.11, tungsten's 59.32. No two targets share a fingerprint; a single good Kα read identifies the emitter. The decay-curve figure below shows the same register as geometry: the model's (Z−1)⁻² curve plunging through the four measured points, each sitting on — or a whisker above — the hydrogenic line, the +0.6% to +9% drift riding the curve's whole length." },
    { kind: 'table', caption: "The fingerprint table: the Kα register of the chapter's four working targets, in both currencies, with the Kβ companion where the register pins it (tungsten: Kβ1 = 67.244 keV, Kβ/Kα = 1.1336)", head: ['target', 'λ_Kα (nm)', 'E_Kα (keV)', 'the companion entry'], rows: [
      ['Cu (Z = 29)', '0.15406', '8.05', "crystallography's workhorse wavelength"],
      ['Mo (Z = 42)', '0.07107', '17.45', 'gate opens at 17.48 kV (17.5 kV wall: 70.85 pm)'],
      ['Ag (Z = 47)', '0.05608', '22.11', 'threshold pinned at 22.16 keV'],
      ['W (Z = 74)', '0.02090', '59.32', 'Kβ1 = 67.244 keV — ratio 1.1336'],
    ] },
    { kind: 'para', text: "The fingerprint table earns its name from what it lets you do backwards. Run a fluorescence measurement — blast an unknown sample with X-rays, watch it re-emit its own characteristic lines — and the Kα energy you count names the element: 17.45 keV out means molybdenum, 59.32 keV means tungsten, no chemistry required. Airport scanners, mining assayers, art conservators and archaeologists all run this one table in silicon. And the model curve underneath is what makes the identification robust rather than lucky: because the lines obey Moseley's straight line to within a few percent, a SINGLE measured Kα pins Z to within a unit or two even before the fine comparison — the line is calibrated by the very law this lesson derived. The decay-curve figure is the whole argument in one drawing." },
    { kind: 'figure', caption: "The decay curve: the hydrogenic model λ_Kα ∝ (Z−1)⁻² plunging from copper's 0.15406 nm to tungsten's 0.02090 nm, with the measured Cu, Mo, Ag and W points marked on and just above the curve — the fingerprint register as geometry, its honest drift riding the full length.", svg: m4CFigLamVsZ() },
    { kind: 'para', text: "From the above discussion, it follows that a characteristic line is a controlled accident with a price tag: a vacancy opened by one electron above threshold, paid off by another electron falling one rung-gap at a time, at energies the hydrogenic ladder predicts to within a drift the deviations table names honestly. The next lesson takes the same photons and bounces them off free electrons — Compton's craft — where the wavelength finally moves; lesson 4.6 takes Moseley's line and marches the periodic table along it. Between them they own everything this lesson's spikes make possible." },

    { kind: 'quiz', title: 'Self-check — the vacancy, the model, the line', items: [
      {
        q: 'A K-shell vacancy in a tungsten target is filled by an M electron falling in. Which line is emitted, and why is it harder than the photon an L-electron fall would pay?',
        options: [
          'an Lα photon — any electron falling into a K vacancy pays the same energy, so the name of the line does not depend on the rung of the falling electron',
          'a Kβ photon, but softer than Kα, because M electrons are more numerous than L electrons and their fall is the shallower one',
          'a Kα photon — the vacancy being in the K shell fixes the photon energy, whatever rung the falling electron starts from',
          'a Kβ photon, harder than Kα because the M rung sits further above the K vacancy than the L rung does, so the M→K fall pays a bigger gap',
          'no line at all — a single fall produces only continuous radiation; characteristic spikes need many electrons falling simultaneously',
        ],
        answer: 3,
        explain: 'The line is named by the rung the falling electron starts from: M→K is Kβ, and since the M rung sits further above the empty K seat than the L rung does, the fall pays the bigger gap — tungsten\'s register reads Kβ = 67.244 keV against Kα = 59.3184 keV, ratio 1.1336. Option 0 names the wrong family (Lα is the M→L fall into an L vacancy); option 1 gets the naming right but reverses the hardness; option 2 confuses the vacancy\'s shell with the falling electron\'s shell — K shell vacancies pay a FAMILY of lines, Kα and Kβ among them; option 4 denies the discreteness that is the whole signature of a bound-state transition.',
      },
      {
        q: 'In the hydrogenic model of the Kα line, the falling electron is assigned an effective nuclear charge of about Z−1. The physical reason is that',
        options: [
          'one electron remains in the K shell, and it screens roughly one unit of nuclear charge from the falling electron',
          'the nucleus loses one unit of charge when the K electron is ejected',
          'the falling electron itself carries one unit of negative charge, cancelling one unit of nuclear charge wherever it goes',
          'the eight L-shell electrons contribute exactly one unit of screening in total, and the K shell contributes none',
          'the tube voltage lowers the effective nuclear charge by one unit for the duration of the fall',
        ],
        answer: 0,
        explain: 'The vacancy story leaves one K electron behind, and that survivor sits between the nucleus and the falling electron, cancelling approximately one unit of the nuclear charge — so the ladder the faller slides down is hydrogen\'s scaled by (Z−1)², giving E_Kα ≈ (3/4)·13.6·(Z−1)² eV. Option 1 violates charge conservation (ejection moves the electron out of the atom, it does not delete its charge); option 2 confuses the electron\'s own charge with screening (the electron does not cancel the charge it orbits — it is the OTHER electrons that screen); option 3 names the wrong shell (the L shell\'s screening shows up in the L-series constant σ_L = 7.4, not in σ_K); option 4 invents a dial dependence the model does not have — the line\'s energy never reads the tube voltage.',
      },
      {
        q: 'Moseley\'s law √ν = a(Z−σ), back-solved from copper\'s measured Kα wavelength of 0.15406 nm, gives σ = 0.917. What does that number tell you?',
        options: [
          'the copper nucleus carries 0.917 units of electric charge',
          'on average 0.917 K electrons are missing from each copper atom while the tube runs',
          'the hydrogenic model fails for copper and must be replaced by a fully relativistic formula',
          'the screening is slightly less than one full unit — the surviving K electron shields a shade under one unit of charge, which is why the measured √ν rides just above the σ = 1 line',
          'σ depends on the tube voltage, and 0.917 is its value at the excitation threshold',
        ],
        answer: 3,
        explain: 'σ measures the charge the falling electron does NOT see: Z−σ = 28.083 for copper means the faller behaves as if orbiting a charge of 28.083 rather than the bare 29 — the survivor screens 0.917 of a unit, slightly less than the hardcoded 1 the (Z−1) model assumes, which is exactly why the measured points sit a little above the σ = 1 line on the Moseley plot. Option 0 confuses screening with the nuclear charge itself (Z stays 29); option 1 turns a spectroscopic constant into a population count; option 2 overstates the verdict — 0.917 is the model WORKING, absorbing its own error into one honest parameter; option 4 invents a dial dependence no measured σ shows.',
      },
      {
        q: 'A molybdenum-target tube runs at 15 kV. Its recorded spectrum shows',
        options: [
          'the full K series at reduced intensity, since a lower voltage only weakens the spikes without removing them',
          'no K lines at all — the Duane-Hunt wall has not passed the Kα photon energy, so no K vacancy can be created and the spectrum is pure continuum',
          'only the Kβ line, since the softer Kα photons are absorbed by the tube window on the way out',
          'the K series at unchanged wavelength but shifted in energy by the reduced voltage',
          'the Kα line at twice its usual wavelength, since halving the voltage doubles every wavelength the tube produces',
        ],
        answer: 1,
        explain: 'Below the threshold there is no vacancy factory: at 15 kV every incoming electron arrives with 15 keV, less than the 17.48 keV the Mo Kα photon carries, the Duane-Hunt wall sits at λ_min = 1239.842/15 = 82.66 pm — longer than the line\'s 70.93 pm — and no K electron can be ejected at all. No vacancy, no line: the gate opens at 17.48 kV, and the register\'s 17.5 kV row (wall at 70.85 pm) confirms it just open. Option 0 misreads intensity as existence; option 2 inverts the filtration story (the window eats soft photons, not Kα); option 3 and option 4 both let the dial move the line\'s address — but the address is the target\'s own shell gap, fixed at 0.07107 nm / 17.45 keV for every voltage above threshold.',
      },
      {
        q: 'The hydrogenic model\'s Kα wavelength drift grows from +0.6% at copper to +9% at tungsten. The honest attribution is',
        options: [
          'measurement error in the tungsten wavelength — four-figure registers cannot be trusted near 0.02 nm',
          'a failure of energy conservation inside heavy atoms, which the model cannot encode',
          'contamination of the spike position by the bremsstrahlung continuum underneath it',
          'an arithmetic slip in the model: heavy targets should use (Z−2)² instead of (Z−1)²',
          'physics the one-argument model omits — imperfect screening (σ is not exactly 1) and the relativistic contraction of the K shell, both of which strengthen as Z grows',
        ],
        answer: 4,
        explain: 'Both correction families push the same way and both scale with Z: the screening is imperfect (the survivor\'s cloud does not cancel exactly one unit, and Moseley\'s back-solved σ values — Cu 0.917, Mo 0.653 — measure the shortfall), and at Z = 74 the K electrons move at a substantial fraction of c, so their relativistic mass sinks the K rung deeper than any non-relativistic ladder allows. The real gap hardens, the real photon comes out harder than the model predicts, and the model\'s wavelength drifts long — 0.6% at Cu, 1.7% at Mo, 2.4% at Ag, 9% at W. Option 0 libels the register (the deviations are systematic, not scatter); option 1 is nonsense (conservation is exact); option 3 blames the pedestal for the spike\'s address; option 3\'s sibling, option 4 as a fixed (Z−2), cannot grow with Z the way the measured drift does.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — characteristic lines', sets: [
      { level: 'L1', questions: [
        {
          q: 'exam-style — For each fall, name the line it pays: (a) L→K in a copper target; (b) M→K; (c) M→L. State which of the three photons is the hardest and why.',
          solution: [
            'Sol. Split the three falls and read each rung pair.',
            'Take fall (a): an L electron dropping into a K vacancy — the L→K gap pays the Kα line, copper\'s at 0.15406 nm.',
            'Now, fall (b): an M electron dropping into the same K vacancy — the M→K gap pays Kβ, from one rung higher.',
            'Now, fall (c): an M electron dropping into an L vacancy — the M→L gap pays the Lα line, a ladder step that never touches the K depth.',
            'Check the hardness order: the M→K gap is the deepest of the three, the L→K gap next, and the M→L gap far the smallest — so Kβ is hardest, Kα second, Lα softest.',
            'Hence (a) Kα, (b) Kβ, (c) Lα, with Kβ the hardest because its fall starts furthest above the vacancy it fills.',
          ],
          answer: '(a) Kα (L→K); (b) Kβ (M→K); (c) Lα (M→L) — Kβ hardest: deepest fall, biggest gap',
          figures: [{ svg: m4CSolShells(), caption: 'The ladder read for THIS solution: each fall named by its rung pair, with the M→K gap visibly the deepest of the three.' }],
        },
        {
          q: 'A student doubles the tube voltage on a molybdenum-target tube from 20 kV to 40 kV and expects the Kα line\'s wavelength to halve in response. Set the record straight: what changes, what does not, and why.',
          solution: [
            'Sol. Split the dial-controlled spectrum from the target-fixed one.',
            'Take what changes: the continuum hardens — λ_min runs from 1239.842/20 = 61.99 pm to 1239.842/40 = 31.00 pm — and the intensity climbs as I ∝ Z·i·V², so the spikes grow brighter too.',
            'Now, what does not: the Kα spike stays pinned at 0.07107 nm (17.45 keV), because its energy is the target\'s own K−L shell gap, a property of the molybdenum ladder.',
            'Check the mechanism: the incoming electron only OPENS the vacancy; the falling L electron PAYS the gap — no tube dial appears anywhere in that payout.',
            'Hence the student has halved the wrong quantity: the continuum\'s floor halves, the spike\'s address does not move a bit — that voltage-independence is precisely what makes the line "characteristic".',
          ],
          answer: 'λ_min halves (61.99 → 31.00 pm) and intensity rises; the Kα line stays at 0.07107 nm / 17.45 keV — shell gaps do not read dials',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute the hydrogenic model wavelength of the Kα line for iron (Z = 26) and compare it with the measured 0.193604 nm.',
          solution: [
            'Sol. Split the model evaluation from the measured comparison.',
            'Take the model energy: E_Kα ≈ (3/4)·13.6·(26−1)² = (3/4)·13.6·625 = 6377.7 eV ≈ 6.38 keV.',
            'Now, the model wavelength: λ = 1239.842/6.3777 = 194.4 pm — the register\'s six-figure model value is 0.194404 nm.',
            'Now, the measured line: λ = 0.193604 nm — the model sits LONG by (0.194404 − 0.193604)/0.193604 ≈ +0.4%.',
            'Check the direction: model long in wavelength means soft in energy — the same imperfect-screening shortfall that shows up as σ < 1 in Moseley\'s back-solve.',
            'Hence iron\'s verdict: model 0.194404 nm, measured 0.193604 nm, deviation about +0.4% — the hydrogenic ladder already within half a percent at Z = 26.',
          ],
          answer: 'model λ_Kα(Fe) = 0.194404 nm; measured 0.193604 nm; deviation ≈ +0.4%',
        },
        {
          q: 'exam-style — Evaluate the hydrogenic model energy of the copper Kα line directly, and reconcile the energy-face verdict with the wavelength-face verdict (model 0.15498 nm vs measured 0.15406 nm).',
          solution: [
            'Sol. Split the two faces before comparing either.',
            'Take the energy face: E_Kα ≈ (3/4)·13.6·28² = (3/4)·13.6·784 = 8000.1 eV — the register\'s 8.0001 keV.',
            'Now, the measured energy: 8.0478 keV — the model is LOW by (8.0478 − 8.0001)/8.0478 ≈ 0.6%.',
            'Now, reconcile the faces: E = hc/λ locks them together — a model energy 0.6% low is the SAME statement as a model wavelength 0.6% long (0.15498 vs 0.15406 nm).',
            'Check the physics: the real K−L gap is slightly steeper than the (Z−1)² ladder because the surviving K electron screens a shade under one unit — the faller sees a little more charge than the model grants.',
            'Hence one verdict in two currencies: model 8.0001 keV vs measured 8.0478 keV — soft by 0.6% in energy, long by 0.6% in wavelength, one honest deviation.',
          ],
          answer: 'model E_Kα(Cu) = 8.0001 keV vs measured 8.0478 keV — 0.6% soft in energy, the same +0.6% long in wavelength',
        },
        {
          q: 'exam-style — Compute the hydrogenic model energy of the molybdenum Kα line and compare with the measured 17.4454 keV. Quote the deviation in both currencies.',
          solution: [
            'Sol. Split the model energy from its wavelength shadow.',
            'Take the model at Z = 42: E_Kα ≈ (3/4)·13.6·41² = (3/4)·13.6·1681 = 17153.4 eV — the register\'s 17.1534 keV.',
            'Now, the model wavelength: λ = 1239.842/17.1534 = 0.072279 nm — the register\'s six-figure model value.',
            'Now, the measured pair: E = 17.4454 keV at λ = 0.07107 nm.',
            'Check both currencies: the model is (17.4454 − 17.1534)/17.4454 ≈ 1.7% LOW in energy and (0.072279 − 0.07107)/0.07107 ≈ +1.7% LONG in wavelength — the same miss, twice told.',
            'Hence the molybdenum verdict: model 17.1534 keV / 0.072279 nm, measured 17.4454 keV / 0.07107 nm, honest deviation 1.7% — the drift already past copper\'s 0.6%.',
          ],
          answer: 'model 17.1534 keV (0.072279 nm) vs measured 17.4454 keV (0.07107 nm) — 1.7% in both currencies',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — Back-solve Moseley\'s screening constant for copper: measured λ_Kα = 0.15406 nm, slope a = 4.96727×10⁷ Hz½. Report Z−σ and σ.',
          solution: [
            'Sol. Split the frequency read from the line\'s geometry.',
            'Take the frequency: ν = c/λ = 2.99792458×10⁸/1.5406×10⁻¹⁰ = 1.94590×10¹⁸ Hz.',
            'Now, the Moseley ordinate: √ν = 1.39496×10⁹ Hz½.',
            'Now, divide by the slope: Z−σ = √ν/a = 1.39496×10⁹/4.96727×10⁷ = 28.083 — the register\'s back-solved value.',
            'Check: σ = 29 − 28.083 = 0.917, a shade under the hardcoded 1 — which is why copper\'s measured √ν sits just above the σ = 1 line on the plot.',
            'Hence Cu reports Z−σ = 28.083 and σ = 0.917: the surviving K electron screens 0.917 of a unit, not quite one.',
          ],
          answer: 'Z−σ = 28.083, σ = 0.917 — screening just under one unit of charge',
          figures: [{ svg: m4CSolMoseley(), caption: 'The back-solve for THIS solution: copper\'s measured point ringed against the σ = 1 line, its horizontal offset reading 28.083 and handing over σ = 0.917.' }],
        },
        {
          q: 'exam-style — Back-solve Moseley\'s screening constant for molybdenum: measured λ_Kα = 0.07107 nm. Report Z−σ and σ, and compare with copper\'s 0.917.',
          solution: [
            'Sol. Split the frequency read from the screening verdict.',
            'Take the frequency: ν = c/λ = 2.99792458×10⁸/7.107×10⁻¹¹ = 4.21831×10¹⁸ Hz.',
            'Now, the Moseley ordinate: √ν = 2.05385×10⁹ Hz½.',
            'Now, divide by the slope: Z−σ = 2.05385×10⁹/4.96727×10⁷ = 41.347 — the register\'s value.',
            'Check the comparison: σ = 42 − 41.347 = 0.653, smaller than copper\'s 0.917 — the surviving K electron screens LESS effectively in molybdenum than in copper.',
            'Hence Mo reports Z−σ = 41.347 and σ = 0.653: the screening constant is not a universal 1 but drifts down the periodic table, one honest crack in the (Z−1) shortcut.',
          ],
          answer: 'Z−σ = 41.347, σ = 0.653 — less screening than copper\'s 0.917, the drift real and element-dependent',
        },
        {
          q: 'Compute the σ = 1 model prediction of √ν for copper — the intercept a×28 — and state where the measured √ν (back from λ = 0.15406 nm) lands relative to it, with the physical reason.',
          solution: [
            'Sol. Split the model intercept from the measured point.',
            'Take the model intercept: √ν(model) = a×28 = 4.96727×10⁷ × 28 = 1.39084×10⁹ Hz½ — the register\'s pinned value.',
            'Now, the measured ordinate: from λ = 0.15406 nm, √ν = 1.39496×10⁹ Hz½ (the same number the copper back-solve used).',
            'Now, compare: the measured point sits ABOVE the model line — 1.39496×10⁹ against 1.39084×10⁹, a lift of about 0.3%.',
            'Check the reason: a lift above the σ = 1 line means the faller saw MORE charge than Z−1 — the true screening is σ = 0.917 < 1, the survivor does not quite cancel a full unit.',
            'Hence the model intercept 1.39084×10⁹ Hz½, the measured 1.39496×10⁹ Hz½ just above it — the 0.3% lift IS the screening, read as geometry.',
          ],
          answer: 'a×28 = 1.39084×10⁹ Hz½; measured √ν = 1.39496×10⁹ Hz½ sits ≈0.3% above — the lift is σ = 0.917 < 1',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — Find the smallest tube voltage at which the molybdenum Kα photon (17.48 keV, λ = 70.93 pm) can appear, and verify with the register\'s 17.5 kV wall.',
          solution: [
            'Sol. Split the threshold identity from the wall check.',
            'Take the threshold: the photon is admitted when the Duane-Hunt wall first drops to its wavelength — eV = 17.48 keV, so V = 17.48 kV, the identity E(keV) = V(kV) read backwards.',
            'Now, the register check: at 17.5 kV the wall sits at λ_min = 1239.842/17.5 = 70.85 pm.',
            'Now, compare: 70.85 pm < 70.93 pm — the wall has passed the photon, putting the Kα line on the legal, longer-wavelength side of the floor.',
            'Check the vacancy logic: past the gate the incoming electrons can at last eject K electrons outright, and every vacancy begins paying its L→K toll.',
            'Hence the gate opens at V = 17.48 kV, certified by the 17.5 kV register row — below 17.5 kV a molybdenum spectrum is pure continuum.',
          ],
          answer: 'V = 17.48 kV; the 17.5 kV wall (70.85 pm < 70.93 pm) confirms the gate just open',
          figures: [{ svg: m4CSolGate(), caption: 'The gate for THIS solution: the 70.85 pm wall just short of the 70.93 pm Mo Kα photon — the line sits on the allowed side, the gate open.' }],
        },
        {
          q: 'exam-style — Tungsten\'s K-edge sits at 69.5 kV while its Kα photon carries only 59.32 keV. Explain the 10 keV gap between "price of the vacancy" and "energy of the photon", and state the smallest voltage at which the W Kα spike can exist.',
          solution: [
            'Sol. Split the vacancy\'s price from the photon\'s payout.',
            'Take the price: ejecting a K electron outright removes it from the atom entirely — that costs the full K binding energy, pinned at 69.5 keV for tungsten (the K-edge).',
            'Now, the payout: once the vacancy exists, the falling L electron only descends from the L rung to the K rung — it pays the K−L gap, 59.32 keV.',
            'Now, the difference: 69.5 − 59.32 = 10.18 keV — roughly the L binding energy itself, the depth the L electron started above the vacancy.',
            'Check the logic: the edge must ALWAYS exceed the line energy, since the vacancy costs the whole ladder depth while the photon pays only its top step.',
            'Hence the W Kα spike first exists once V passes the K-edge at 69.5 kV — no vacancy, no line, however hard the wall squeezes the continuum below that.',
          ],
          answer: 'edge = full K binding (69.5 kV); photon = K−L gap (59.32 keV); gap 10.18 keV ≈ the L rung depth — the spike exists only past 69.5 kV',
        },
        {
          q: 'exam-style — Verify the L-series model for tungsten: with σ_L = 7.4, compute the model λ_Lα and compare with the measured 0.14764 nm.',
          solution: [
            'Sol. Split the model energy from the measured verdict.',
            'Take the hydrogenic L gap: M→L is n = 3 → n = 2, carrying (1/4 − 1/9) = 5/36 of the ladder scale.',
            'Now, the model energy: E_Lα ≈ (5/36)·13.6·(74 − 7.4)² = (5/36)·13.6·66.6² = (5/36)·13.6·4435.56 = 8381.7 eV ≈ 8.38 keV.',
            'Now, the model wavelength: λ = 1239.842/8.3817 = 147.9 pm = 0.1479 nm — the register\'s 0.147921 nm.',
            'Check against measurement: measured λ_Lα = 0.14764 nm — the model is long by under 0.2%, BETTER than the K model manages at the same Z, because the L rung sits shallower where relativity bends less.',
            'Hence the L-series verdict: σ_L = 7.4 delivers 0.1479 nm against 0.14764 nm measured — the heavy-screening ladder verified inside a fifth of a percent.',
          ],
          answer: 'model λ_Lα(W) = 0.1479 nm vs measured 0.14764 nm — within 0.2% with σ_L = 7.4',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — Tungsten\'s Kα line carries 59.318 keV and the register\'s Kβ/Kα ratio is 1.133643. Compute the Kβ1 photon energy and verify it against the register.',
          solution: [
            'Sol. Split the ratio from the register check.',
            'Take the ratio as a multiplier: E_Kβ = 1.133643 × E_Kα = 1.133643 × 59.318 keV.',
            'Now, multiply: 59.318 × 1.1336434 = 67.244 keV — the register\'s pinned Kβ1 value (the seven-figure form of the pinned quotient 67.244/59.318).',
            'Now, sanity-check the physics: Kβ is the M→K fall, one rung deeper than L→K, so a ratio just over 1 is right — the extra step adds roughly the L-to-M gap, here about 7.9 keV.',
            'Check the fingerprint use: the PAIR (59.32, 67.24) at the fixed ratio 1.1336 identifies tungsten in any beam, whatever the tube settings.',
            'Hence E_Kβ1(W) = 67.244 keV, the ratio 1.133643 closing the register to the last digit.',
          ],
          answer: 'E_Kβ1 = 67.244 keV (59.318 × 1.133643) — the K register\'s pair, ratio pinned',
          figures: [{ svg: m4CSolKbeta(), caption: 'The register for THIS solution: the Kβ bar at 67.244 keV drawn 1.1336× the Kα bar at 59.318 keV, to scale.' }],
        },
        {
          q: 'exam-style — Convert the fingerprint table both ways: (a) tungsten\'s 59.32 keV into a wavelength; (b) silver\'s 0.05608 nm into an energy. Quote each result as the table prints it.',
          solution: [
            'Sol. Split the two conversions from the one-division engine.',
            'Take conversion (a): λ = 1239.842/59.32 = 20.90 pm = 0.02090 nm — the table\'s tungsten wavelength, four figures.',
            'Now, conversion (b): E = 1239.842/0.05608 = 22108.5 eV = 22.11 keV — the table\'s silver energy.',
            'Now, cross-check the pair: the same engine run backwards returns the inputs — 1239.842/0.02090 = 59.32 keV and 1239.842/22.11 = 0.05608 nm.',
            'Check the honesty: hc = 1239.842 eV·nm carries CODATA-2018 inside it, so each four-figure answer is exact to the table\'s own rounding contract.',
            'Hence 59.32 keV ↔ 0.02090 nm for W and 0.05608 nm ↔ 22.11 keV for Ag — one division, either direction, the two currencies of one photon.',
          ],
          answer: '(a) λ(W) = 0.02090 nm; (b) E(Ag) = 22.11 keV — the fingerprint table\'s own printed values',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research — Explain why σ_K comes out below 1 rather than exactly 1, and why the model\'s deviation grows from +0.6% (Cu) through +1.7% (Mo) to +9% (W). Name both correction families and state which way each pushes the photon energy.',
          solution: [
            'Sol. Split the screening account from the relativistic account.',
            'Take the screening story: the (Z−1) model grants the survivor a full unit of cancellation, but its cloud is diffuse — part of the time it sits OUTSIDE the falling electron\'s radius and shields nothing, while the higher shells add a little screening of their own; the net is σ = 0.917 at Cu, 0.653 at Mo — the faller sees slightly MORE than Z−1 of charge.',
            'Now, the direction: more seen charge means a steeper ladder, a bigger gap, a HARDER photon than the model — so the model\'s wavelength drifts long, which is exactly the +0.6%/+1.7% sign.',
            'Now, the relativistic story: as Z grows, the K electrons orbit at a substantial fraction of c, their mass rises, the K rung sinks deeper than any non-relativistic ladder allows — the real K−L gap widens further, again pushing the true photon HARDER than the model.',
            'Check the Z-scaling: both effects grow with the nuclear field\'s depth — screening efficiency and v/c both climb with Z — which is why the deviation triples by Mo and reaches 9% at W instead of saturating.',
            'Hence the honest verdict: σ < 1 (imperfect screening) plus relativistic K-shell contraction, both pushing the measured photon harder than the (Z−1)² ladder, both strengthening with Z — the drift is physics, not error.',
          ],
          answer: 'σ_K < 1: imperfect screening (faller sees more than Z−1) + relativistic K contraction — both push the real photon harder, both scale with Z: +0.6% → +9%',
        },
        {
          q: 'Research — The L series runs on σ_L = 7.4, more than seven times the K-series screening. Build the anatomy of that number, then verify the model at tungsten: compute λ_Lα and compare with the measured 0.14764 nm.',
          solution: [
            'Sol. Split the anatomy from the verification.',
            'Take the anatomy: an electron falling into an L vacancy is screened by the ENTIRE K pair below it (2 units) plus its L-shell partner (about 1 unit) — and the back-solve says the net effective subtraction is 7.4, larger than the naive 3 because the M-run electron also penetrates poorly and the L rung sits deep enough to feel the inner clouds strongly.',
            'Now, why 7.4 and not 3: screening is not head-counting — what matters is how much charge lies INSIDE the faller\'s orbit, and for an M electron collapsing onto the L rung the two K electrons count nearly fully while the remaining L electron and the outer clouds contribute the rest of the measured 7.4.',
            'Now, verify the model: E_Lα ≈ (5/36)·13.6·(74 − 7.4)² = 8381.7 eV ≈ 8.38 keV, so λ = 1239.842/8.3817 = 0.1479 nm.',
            'Check the comparison: measured 0.14764 nm — the model is long by under 0.2%, better than the K model\'s 9% at the same Z because the L rung sits shallower where relativistic bending is mild.',
            'Hence σ_L = 7.4 is the measured weight of everything that screens an L-rung fall, and it delivers the Lα wavelength to a fifth of a percent — the heavy-screening ladder verified.',
          ],
          answer: 'σ_L = 7.4: K pair + L partner + poor M penetration; model λ_Lα = 0.1479 nm vs measured 0.14764 nm — within 0.2%',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
/**
 * SEAT D — lesson 4.4 "Compton Kinematics" (id mod-compton-kinematics,
 * export lessonMod4D). EXAM-GAP LANE RUN 52, Task 4-D2, modern-physics
 * ch.4, part file for the orchestrator to assemble into ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (116/116 GREEN, run BEFORE any prose): the Compton
 * kinematics register — lambda_C = h/(m_e·c) = 2.42631023867 pm; the
 * shift register dlam = lambda_C(1−cosθ): 0° -> 0, 30° -> 0.325095 pm,
 * 60° -> 1.213155, 90° -> 2.426310, 120° -> 3.639465, 180° -> 4.852620;
 * the OpenStax cross-check 71 pm at 30° -> lambda' = 71.325095 pm; the
 * 71.0 pm photon energy 17.462561 keV; at 90°: lambda' = 73.426310 pm,
 * E' = 16.885578 keV, T_e = 0.576984 keV, fractional shift dlam/lam =
 * 0.034173 (the epsilon identity); the gamma-ray ledger — 662 keV at
 * 90° -> E' = 288.392 keV + T_e = 373.608 keV; at 180° -> E' = 184.353
 * + T_e = 477.647 keV, with epsilon = 662/511 = 1.295498 and the
 * backscatter energy ratio 0.278479; the visible-light suppression —
 * 500 nm at 180° shifts by the fraction 9.705e-6; the photon momentum
 * p = h/lambda = 9.332493e-24 kg·m/s for the 71 pm photon; the
 * unshifted peak is the bound-electron witness; the scattered
 * wavelength ONLY lengthens.
 *
 * Quiz key [4,3,0,1,4] (probed FREE against the live 788-key bank,
 * engine-printed this run). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN engine-checked
 * arithmetic on OUR OWN values; the OpenStax UP3 Compton ground is
 * absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Dpal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the forbidden zone, ceilings
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Dfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Dr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4D SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Dsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Dtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Dpal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Dpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Dr(x)}" y="${m4Dr(y)}" font-family="${m4Dfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Dline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Dpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Dr(x1)}" y1="${m4Dr(y1)}" x2="${m4Dr(x2)}" y2="${m4Dr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Ddot = (x: number, y: number, color = m4Dpal.ink, r = 4): string =>
  `<circle cx="${m4Dr(x)}" cy="${m4Dr(y)}" r="${r}" fill="${color}"/>`

const m4Dcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Dr(cx)}" cy="${m4Dr(cy)}" r="${m4Dr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Drect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Dr(x)}" y="${m4Dr(y)}" width="${m4Dr(w)}" height="${m4Dr(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Dpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Darrow = (x1: number, y1: number, x2: number, y2: number, color = m4Dpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Dline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Dr(x2)},${m4Dr(y2)} ${m4Dr(bx + px * 4.5)},${m4Dr(by + py * 4.5)} ${m4Dr(bx - px * 4.5)},${m4Dr(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon ray in ANY direction — the quantum on its way */
const m4Dzig = (x1: number, y1: number, x2: number, y2: number, color: string, w = 2.4, zig = 7): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const n = Math.max(5, Math.round(len / 20))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const off = i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig)
    pts.push(`${m4Dr(x1 + dx * t + px * off)},${m4Dr(y1 + dy * t + py * off)}`)
  }
  const bx = x2 - ux * 11, by = y2 - uy * 11
  return m4Dpoly(pts, color, w) +
    `<polygon points="${m4Dr(x2)},${m4Dr(y2)} ${m4Dr(bx + px * 4.5)},${m4Dr(by + py * 4.5)} ${m4Dr(bx - px * 4.5)},${m4Dr(by - py * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m4D body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the scattering geometry: photon in, photon out at θ, electron recoiling */
const m4DFigGeometry = (): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const p: string[] = []
  // the forward (unscattered) direction as a faint dashed guide
  p.push(m4Dline(430, 250, 800, 250, m4Dpal.grid, 1.8, '7 6'))
  p.push(m4Dtxt(796, 266, 'the old direction — λ unchanged there', 11, m4Dpal.teal, 'end'))
  // the incident photon (horizontal zigzag, arrowhead at the electron)
  p.push(m4Dzig(60, 250, 416, 250, m4Dpal.orange, 2.6, 7))
  p.push(m4Dtxt(45, 226, 'incident photon — wavelength λ, energy E = hc/λ, momentum h/λ', 12, m4Dpal.orange, 'start', '700'))
  // the scattered photon at θ = 40° (drawing angle; the physics angle is θ)
  const ex = 430 + 330 * Math.cos(rad(40))
  const ey = 250 - 330 * Math.sin(rad(40))
  p.push(m4Dzig(436, 246, ex, ey, m4Dpal.teal, 2.6, 7))
  p.push(m4Dtxt(695, 40, 'scattered photon', 12, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(682, 57, 'λ′ = λ + Δλ — energy E′ = hc/λ′', 12, m4Dpal.tealInk, 'start'))
  // the angle arc between the incident direction and the scattered ray
  const ax = 430 + 62 * Math.cos(rad(40))
  const ay = 250 - 62 * Math.sin(rad(40))
  p.push(`<path d="M 492 250 A 62 62 0 0 0 ${m4Dr(ax)} ${m4Dr(ay)}" fill="none" stroke="${m4Dpal.amber}" stroke-width="2.2"/>`)
  p.push(m4Dtxt(430 + 86 * Math.cos(rad(20)), 250 - 86 * Math.sin(rad(20)) + 5, 'θ', 15, m4Dpal.amber, 'middle', '700'))
  // the recoil electron
  p.push(m4Darrow(438, 258, 566, 352, m4Dpal.amber, 2.6))
  p.push(m4Dtxt(420, 294, 'the electron: free, at rest before the collision', 12, m4Dpal.ink, 'end', '700'))
  p.push(m4Dtxt(420, 311, 'after: recoil momentum pₑ, kinetic energy Tₑ = E − E′', 11.5, m4Dpal.ink, 'end'))
  // the collision vertex
  p.push(m4Ddot(430, 250, m4Dpal.red, 7))
  p.push(m4Dcircle(430, 250, 13, m4Dpal.red, 1.4))
  // the conservation footer
  p.push(m4Drect(130, 386, 600, 36, m4Dpal.panel, m4Dpal.sep, 1.6, 6))
  p.push(m4Dtxt(430, 409, 'energy balance AND both momentum components together pin θ, λ′ and Tₑ — one collision, one answer', 12, m4Dpal.greenInk, 'middle', '700'))
  return m4Dsvg(860, 430, 'The Compton scattering geometry: an incident photon of wavelength lambda strikes a free electron at rest, a scattered photon of wavelength lambda-prime leaves at angle theta, and the electron recoils with the momentum and energy the ledger demands', p)
}
/* body figure 2 — the shift curve: Δλ vs θ over 0→180°, register points marked */
const m4DFigShiftCurve = (): string => {
  const X = (th: number) => 90 + (th * 720) / 180
  const Y = (dl: number) => 380 - (dl * 320) / 5
  const dl = (th: number) => 2.42631 * (1 - Math.cos((th * Math.PI) / 180))
  const p: string[] = []
  // gridlines in Δλ
  for (const d of [1, 2, 3, 4]) {
    p.push(m4Dline(X(0), Y(d), X(180), Y(d), m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(X(0) - 8, Y(d) + 4, `${d}`, 11.5, m4Dpal.teal, 'end'))
  }
  // angle ticks
  for (const th of [0, 30, 60, 90, 120, 150, 180]) {
    p.push(m4Dline(X(th), Y(0), X(th), Y(5), m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(X(th), Y(0) + 18, `${th}`, 11.5, m4Dpal.teal, 'middle'))
  }
  // axes
  p.push(m4Darrow(X(0), Y(0), X(183), Y(0), m4Dpal.green, 2.2))
  p.push(m4Darrow(X(0), Y(0), X(0), Y(5.2), m4Dpal.green, 2.2))
  p.push(m4Dtxt(X(90), Y(0) + 42, 'scattering angle θ (degrees)', 13, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(X(0) - 6, Y(5.05), 'Δλ = λ′ − λ (pm)', 11.5, m4Dpal.greenInk, 'end', '700'))
  // the λ_C level and the 2λ_C ceiling
  p.push(m4Dline(X(0), Y(2.42631), X(180), Y(2.42631), m4Dpal.amber, 1.6, '6 5'))
  p.push(m4Dtxt(X(118), Y(2.42631) - 8, 'one λ_C at 90°', 11.5, m4Dpal.amber, 'middle', '700'))
  p.push(m4Dline(X(0), Y(4.85262), X(180), Y(4.85262), m4Dpal.red, 1.6, '6 5'))
  p.push(m4Dtxt(X(112), Y(4.85262) - 8, 'the ceiling: 2λ_C = 4.85262 pm', 11.5, m4Dpal.red, 'middle', '700'))
  // the curve itself
  const pts: string[] = []
  for (let th = 0; th <= 180.01; th += 2) pts.push(`${m4Dr(X(th))},${m4Dr(Y(dl(th)))}`)
  p.push(m4Dpoly(pts, m4Dpal.orange, 2.8))
  // the register points
  for (const th of [0, 30, 60, 90, 120, 180]) p.push(m4Ddot(X(th), Y(dl(th)), m4Dpal.red, 4.5))
  // selected labels in the open zones
  p.push(m4Dtxt(X(0) + 14, Y(0) - 14, '0° → 0: the forward ray keeps λ', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(30) + 10, Y(dl(30)) + 22, '30° → 0.32510 pm', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(60) + 10, Y(dl(60)) - 12, '60° → 1.21316 pm', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(90) + 12, Y(dl(90)) + 24, '90° → 2.42631 pm', 11.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(180) - 12, Y(dl(180)) + 24, '180° → 4.85262 pm', 11.5, m4Dpal.tealInk, 'end', '700'))
  // the half-circle reading
  p.push(m4Dtxt(X(52), 100, 'the first half-circle of the cosine bow:', 12, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(52), 117, 'Δλ climbs monotonically to its backscatter peak', 11.5, m4Dpal.tealInk, 'start'))
  p.push(m4Dtxt(X(52), 133, 'and a mirrored descent would return it to zero at 360°', 11.5, m4Dpal.tealInk, 'start'))
  p.push(m4Dtxt(X(146), 330, 'Δλ depends only on θ — never on λ, never on the target', 12, m4Dpal.amber, 'middle', '700'))
  return m4Dsvg(860, 430, 'The Compton shift curve: the wavelength shift from zero to 4.85262 picometres plotted against scattering angle from zero to 180 degrees, rising along the first half-circle of the cosine bow to the backscatter ceiling of two Compton wavelengths', p)
}

/* body figure 3 — the two-peak scattered spectrum (71 pm line at 90°) */
const m4DFigTwoPeaks = (): string => {
  const X = (lam: number) => 90 + ((lam - 66) * 720) / 14
  const Y = (I: number) => 340 - I
  const p: string[] = []
  // wavelength grid
  for (const lam of [68, 70, 72, 74, 76, 78]) {
    p.push(m4Dline(X(lam), Y(0), X(lam), Y(268), m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(X(lam), Y(0) + 18, `${lam}`, 11.5, m4Dpal.teal, 'middle'))
  }
  p.push(m4Darrow(X(66), Y(0), X(80.6), Y(0), m4Dpal.green, 2.2))
  p.push(m4Darrow(X(66), Y(0), X(66), Y(276), m4Dpal.green, 2.2))
  p.push(m4Dtxt(X(73), Y(0) + 78, 'wavelength (pm) — the scattered beam from a 71 pm primary', 13, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(X(66) - 6, Y(268), 'intensity', 13, m4Dpal.greenInk, 'end', '700'))
  // the two peaks
  const peak1: string[] = []
  const peak2: string[] = []
  for (let lam = 66.4; lam <= 79.9; lam += 0.15) {
    const I1 = 250 * Math.exp(-Math.pow((lam - 71) / 0.55, 2))
    const I2 = 170 * Math.exp(-Math.pow((lam - 73.4263) / 0.95, 2))
    peak1.push(`${m4Dr(X(lam))},${m4Dr(Y(I1))}`)
    peak2.push(`${m4Dr(X(lam))},${m4Dr(Y(I2))}`)
  }
  p.push(m4Dpoly(peak2, m4Dpal.teal, 2.8))
  p.push(m4Dpoly(peak1, m4Dpal.orange, 2.8))
  // the wavelength markers on the axis
  p.push(m4Dline(X(71), Y(0), X(71), Y(258), m4Dpal.orange, 1.4, '4 4'))
  p.push(m4Ddot(X(71), Y(0), m4Dpal.orange, 5))
  p.push(m4Dline(X(73.4263), Y(0), X(73.4263), Y(178), m4Dpal.teal, 1.4, '4 4'))
  p.push(m4Ddot(X(73.4263), Y(0), m4Dpal.teal, 5))
  // the Δλ bracket
  p.push(m4Dline(X(71), Y(0) + 34, X(73.4263), Y(0) + 34, m4Dpal.amber, 2))
  p.push(m4Dline(X(71), Y(0) + 28, X(71), Y(0) + 40, m4Dpal.amber, 2))
  p.push(m4Dline(X(73.4263), Y(0) + 28, X(73.4263), Y(0) + 40, m4Dpal.amber, 2))
  p.push(m4Dtxt(X(72.2), Y(0) + 62, 'λ′ − λ = Δλ = 2.42631 pm (one λ_C at 90°)', 12, m4Dpal.amber, 'middle', '700'))
  // the peak names
  p.push(m4Dtxt(X(71), Y(250) - 14, 'the unshifted line: λ = 71 pm', 12, m4Dpal.orange, 'middle', '700'))
  p.push(m4Dtxt(X(70.6), Y(250) + 4, 'the bound-electron witness — the whole atom took the recoil', 11, m4Dpal.tealInk, 'middle'))
  p.push(m4Dtxt(X(76.2), Y(170) - 26, 'the shifted line: λ′ = 73.4263 pm', 12, m4Dpal.tealInk, 'middle', '700'))
  p.push(m4Dtxt(X(76.2), Y(170) - 8, 'the free-electron Compton line', 11, m4Dpal.tealInk, 'middle'))
  return m4Dsvg(860, 430, 'The two-peak scattered spectrum: a 71 picometre primary line scatters off graphite and the detector sees the unshifted bound-electron witness at 71 picometres beside the shifted free-electron Compton line at 73.4263 picometres, separated by exactly one Compton wavelength at 90 degrees', p)
}

/* body figure 4 — the 662 keV energy ledger at 90° and 180° */
const m4DFigLedger662 = (): string => {
  const S = 330 / 662 // px per keV
  const base = 370
  const p: string[] = []
  // keV gridlines
  for (const E of [100, 300, 500]) {
    p.push(m4Dline(150, base - E * S, 730, base - E * S, m4Dpal.grid, 1, '2 6'))
    p.push(m4Dtxt(146, base - E * S + 4, `${E}`, 11, m4Dpal.teal, 'end'))
  }
  p.push(m4Dtxt(120, 84, 'keV', 11.5, m4Dpal.teal, 'end'))
  // the shared budget bracket
  p.push(m4Dline(170, 28, 690, 28, m4Dpal.sep, 1.6, '5 5'))
  p.push(m4Dtxt(430, 20, 'one incident photon: 662 keV — the budget both rows share', 12.5, m4Dpal.greenInk, 'middle', '700'))
  // bar 1: 90 degrees
  const e90 = 288.392 * S, t90 = 373.608 * S
  p.push(m4Drect(170, base - e90, 200, e90, m4Dpal.panel2, m4Dpal.green, 2))
  p.push(m4Drect(170, base - e90 - t90, 200, t90, m4Dpal.panel, m4Dpal.amber, 2))
  p.push(m4Dtxt(270, base - e90 / 2 + 4, 'E′ = 288.39 keV', 12.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(270, base - e90 - t90 / 2 + 4, 'Tₑ = 373.61 keV', 12.5, m4Dpal.amber, 'middle', '700'))
  // bar 2: 180 degrees
  const e180 = 184.353 * S, t180 = 477.647 * S
  p.push(m4Drect(490, base - e180, 200, e180, m4Dpal.panel2, m4Dpal.green, 2))
  p.push(m4Drect(490, base - e180 - t180, 200, t180, m4Dpal.panel, m4Dpal.amber, 2))
  p.push(m4Dtxt(590, base - e180 / 2 + 4, 'E′ = 184.35 keV', 12.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(590, base - e180 - t180 / 2 + 4, 'Tₑ = 477.65 keV', 12.5, m4Dpal.amber, 'middle', '700'))
  // baseline and headers
  p.push(m4Dline(150, base, 730, base, m4Dpal.green, 2.2))
  p.push(m4Dtxt(270, base + 24, 'at 90°', 12.5, m4Dpal.ink, 'middle', '700'))
  p.push(m4Dtxt(590, base + 24, 'at 180° — backscatter', 12.5, m4Dpal.ink, 'middle', '700'))
  p.push(m4Dtxt(430, base + 48, 'the ledger always balances: E′ + Tₑ = 662 keV — backscatter hands most of the budget to the electron', 12.5, m4Dpal.greenInk, 'middle', '700'))
  return m4Dsvg(860, 430, 'The energy ledger for a 662 kiloelectronvolt gamma ray: at 90 degrees the scattered photon keeps 288.39 keV and the electron takes 373.61; at 180 degree backscatter the photon keeps only 184.35 and the electron takes 477.65, with the ledger balancing to 662 in both rows', p)
}

/* ------------------------------------------------------------------ */
/* m4D solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the 71 pm collision at 90° */
const m4DSolGeometry = (): string => {
  const p: string[] = []
  p.push(m4Dline(150, 110, 330, 110, m4Dpal.grid, 1.4, '5 5'))
  p.push(m4Dzig(30, 110, 144, 110, m4Dpal.orange, 2.2, 5))
  p.push(m4Dtxt(84, 92, 'λ = 71 pm', 11.5, m4Dpal.orange, 'middle', '700'))
  p.push(m4Dzig(152, 106, 296, 40, m4Dpal.teal, 2.2, 5))
  p.push(m4Dtxt(288, 30, 'λ′ = 73.4263 pm', 11.5, m4Dpal.tealInk, 'end', '700'))
  const ax = 150 + 34 * Math.cos((90 * Math.PI) / 180)
  const ay = 110 - 34 * Math.sin((90 * Math.PI) / 180)
  p.push(`<path d="M 184 110 A 34 34 0 0 0 ${m4Dr(ax)} ${m4Dr(ay)}" fill="none" stroke="${m4Dpal.amber}" stroke-width="2"/>`)
  p.push(m4Dtxt(200, 92, 'θ = 90°', 11.5, m4Dpal.amber, 'start', '700'))
  p.push(m4Darrow(154, 116, 236, 178, m4Dpal.amber, 2.2))
  p.push(m4Dtxt(244, 186, 'recoil electron: Tₑ = 0.5770 keV', 11.5, m4Dpal.ink, 'start', '700'))
  p.push(m4Ddot(150, 110, m4Dpal.red, 6))
  p.push(m4Dtxt(150, 208, 'one λ_C of shift at right angles — the geometry carries the arithmetic', 11.5, m4Dpal.greenInk, 'middle', '700'))
  return m4Dsvg(460, 225, 'The 71 picometre collision at 90 degrees: the scattered photon leaves with 73.4263 picometres of wavelength and the electron recoils with 0.5770 kiloelectronvolts', p)
}

/* solution figure — the 662 keV backscatter ledger bar */
const m4DSolLedger = (): string => {
  const p: string[] = []
  p.push(m4Dtxt(230, 22, 'the 662 keV γ-ray at 180°', 12, m4Dpal.greenInk, 'middle', '700'))
  const eFrac = (184.353 / 662) * 280
  p.push(m4Drect(90, 50, 280, 70, m4Dpal.panel2, m4Dpal.green, 2))
  p.push(m4Dline(90 + eFrac, 50, 90 + eFrac, 120, m4Dpal.amber, 2.4))
  p.push(m4Dtxt(90 + eFrac / 2, 90, 'E′ = 184.35', 11.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(90 + eFrac + (280 - eFrac) / 2, 90, 'Tₑ = 477.65 keV', 11.5, m4Dpal.amber, 'middle', '700'))
  p.push(m4Dtxt(230, 142, '184.35 + 477.65 = 662 keV — the backscatter ledger balances', 11.5, m4Dpal.greenInk, 'middle', '700'))
  p.push(m4Dtxt(230, 162, 'the photon keeps 27.85% of its energy; the electron takes the rest', 11.5, m4Dpal.tealInk, 'middle'))
  return m4Dsvg(460, 180, 'The backscatter ledger bar: the 662 kiloelectronvolt budget split at 184.35 for the scattered photon and 477.65 for the recoil electron', p)
}

/* solution figure — the mini shift curve with the three exam angles */
const m4DSolCurve = (): string => {
  const X = (th: number) => 60 + (th * 360) / 180
  const Y = (d: number) => 170 - (d * 28)
  const dl = (th: number) => 2.42631 * (1 - Math.cos((th * Math.PI) / 180))
  const p: string[] = []
  p.push(m4Darrow(X(0), Y(0), X(188), Y(0), m4Dpal.green, 1.8))
  p.push(m4Darrow(X(0), Y(0), X(0), Y(5.15 * 28), m4Dpal.green, 1.8))
  const pts: string[] = []
  for (let th = 0; th <= 180.01; th += 3) pts.push(`${m4Dr(X(th))},${m4Dr(Y(dl(th)))}`)
  p.push(m4Dpoly(pts, m4Dpal.orange, 2.4))
  for (const th of [30, 90, 180]) p.push(m4Ddot(X(th), Y(dl(th)), m4Dpal.red, 4))
  p.push(m4Dtxt(X(30) + 8, Y(dl(30)) + 16, '30°: 0.32510 pm', 10.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(90) + 8, Y(dl(90)) - 10, '90°: 2.42631 pm', 10.5, m4Dpal.tealInk, 'start', '700'))
  p.push(m4Dtxt(X(180) - 6, Y(dl(180)) + 18, '180°: 4.85262 pm', 10.5, m4Dpal.tealInk, 'end', '700'))
  p.push(m4Dtxt(X(90), 196, 'θ (degrees)', 11, m4Dpal.teal, 'middle'))
  p.push(m4Dtxt(X(0) - 4, 40, 'Δλ (pm)', 11, m4Dpal.teal, 'end', '700'))
  return m4Dsvg(460, 210, 'The mini shift curve with the three exam angles marked: 0.32510 picometres at 30 degrees, 2.42631 at 90 and 4.85262 at 180', p)
}

/* solution figure — the two-peak mini sketch */
const m4DSolPeaks = (): string => {
  const p: string[] = []
  const peak1: string[] = []
  const peak2: string[] = []
  for (let x = 40; x <= 440; x += 4) {
    const I1 = 92 * Math.exp(-Math.pow((x - 150) / 22, 2))
    const I2 = 62 * Math.exp(-Math.pow((x - 268) / 34, 2))
    peak1.push(`${m4Dr(x)},${m4Dr(140 - I1)}`)
    peak2.push(`${m4Dr(x)},${m4Dr(140 - I2)}`)
  }
  p.push(m4Dpoly(peak2, m4Dpal.teal, 2.4))
  p.push(m4Dpoly(peak1, m4Dpal.orange, 2.4))
  p.push(m4Dline(40, 140, 444, 140, m4Dpal.green, 1.8))
  p.push(m4Ddot(150, 140, m4Dpal.orange, 4.5))
  p.push(m4Ddot(268, 140, m4Dpal.teal, 4.5))
  p.push(m4Dline(150, 152, 268, 152, m4Dpal.amber, 1.8))
  p.push(m4Dtxt(209, 170, 'Δλ = λ_C(1−cosθ)', 11, m4Dpal.amber, 'middle', '700'))
  p.push(m4Dtxt(150, 36, 'λ — unshifted witness', 11, m4Dpal.orange, 'middle', '700'))
  p.push(m4Dtxt(286, 64, 'λ′ — shifted line', 11, m4Dpal.tealInk, 'middle', '700'))
  p.push(m4Dtxt(240, 190, 'wavelength →', 10.5, m4Dpal.teal, 'middle'))
  return m4Dsvg(460, 205, 'The two-peak mini sketch: the unshifted witness line at lambda beside the shifted Compton line at lambda-prime, separated by the shift dlam', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4D: Lesson = {
  id: 'mod-compton-kinematics',
  number: '4.4',
  title: 'Compton Kinematics',
  concepts: [
    'the Compton effect (1923)',
    'the two-peak scattered spectrum',
    'the Compton wavelength λ_C = h/(mₑ·c) = 2.42631 pm',
    'the shift law Δλ = λ_C(1−cosθ)',
    'the energy ledger E′ = E/(1 + ε(1−cosθ))',
    'the backscatter peak at 180°',
    'the bound-electron witness (the unshifted line)',
    'the photon momentum p = h/λ',
  ],
  objectives: [
    'recount the 1923 Compton experiment and explain why classical wave theory cannot move the scattered wavelength',
    'derive Δλ = λ_C(1−cosθ) from energy and both momentum components for a photon–free-electron collision',
    'read the angle register: Δλ at 0, 30, 60, 90, 120 and 180°, from 0 to the ceiling 2λ_C = 4.85262 pm',
    'run the energy ledger: λ′, E′ and the recoil energy Tₑ = E − E′ for any photon and any angle',
    'explain why visible light hides the shift (500 nm carries the fraction 9.7e-6 at 180°) while 662 keV γ-rays wear it openly',
    'explain the unshifted peak as the bound-electron witness and quote the photon momentum p = h/λ = 9.33e-24 kg·m/s for a 71 pm photon',
  ],
  prerequisites: ['mod-the-continuous-limit', 'mod-photons-have-momentum'],
  sources: ['codata-2018', 'compton-1923', 'openstax-up3-compton'],
  blocks: [
    { kind: 'para', text: "Lesson 4.2 gave the continuum its wall and lesson 4.3 gave the spikes their shells; both were emission stories — photons born inside the target. This lesson is a scattering story: photons already made, colliding with electrons on their way out. In 1923 Arthur Compton fired a monochromatic X-ray beam at a block of graphite and read the scattered beam with a crystal spectrometer, angle by angle. What he found should have been impossible: the scattered beam carried TWO wavelengths — the original line, untouched, and a second, longer line beside it. The wave theory of scattering had no room for that second line. A classical wave sweeping past a free electron shakes it, and the shaking electron re-radiates at exactly the driving frequency: the wavelength cannot move. Yet it moved, and the amount it moved depended on nothing but the angle." },

    { kind: 'para', text: "The quantum reading of the experiment is a billiard game. The photon is a particle with energy E = hc/λ and momentum p = h/λ — the momentum face earned in the prerequisites, where radiation pressure and the photon's kick were made concrete. It strikes a free electron, hands over part of its energy and momentum, and leaves with a longer wavelength λ′ = λ + Δλ while the electron recoils with the difference. The startling regularity is the fingerprint of a two-body collision: the shift Δλ depends only on the scattering angle θ — not on the incident wavelength, not on the target material, not on the beam intensity. Wavelength-blind, target-blind, intensity-blind: an angle-only law is exactly what conservation of energy and momentum produces when one of the two colliders has no internal structure to remember." },

    { kind: 'para', text: "The plan of this lesson follows the billiard inward. First the full derivation: three conservation equations, one elimination, and the shift law Δλ = λ_C(1−cosθ) with its natural unit λ_C = 2.42631 pm. Then the angle register — the shift read at six angles from 0° to 180°. Then the energy ledger: how the photon's energy divides between the scattered quantum and the recoil electron, for the 71 pm X-ray and the 662 keV γ-ray alike. Then the embarrassment of visible light, where the shift exists but drowns in the fifth decimal place. And finally the two peaks themselves — because the scattered beam's second, unshifted line is not a blemish on the theory but its best witness." },

    { kind: 'callout', tone: 'historical', title: 'Compton, 1923 — the paper that made the photon a billiard ball', text: "Arthur Holly Compton published 'A Quantum Theory of the Scattering of X-Rays by Light Elements' in 1923, scattering molybdenum K-alpha radiation off a graphite target and reading the shifted line with a crystal spectrometer. The same result was reached independently by Peter Debye. Classical electromagnetism — Thomson scattering — predicted re-radiation at the driving frequency only, and the doubled line forced physics to treat light quanta as carriers of directed momentum. The Nobel Prize followed in 1927, shared with C. T. R. Wilson. This lesson's derivation is Compton's own argument, cleaned of its period notation." },

    { kind: 'heading', text: 'The Billiard Derivation' },
    { kind: 'para', text: "Set the collision on the table. A photon of energy E = hc/λ and momentum h/λ meets a free electron at rest — rest energy mₑc², the electron's own currency of simply existing, worth 511 keV. After the collision a photon of energy E′ = hc/λ′ leaves at scattering angle θ, and the electron recoils with momentum pₑ and kinetic energy Tₑ at whatever angle the ledger demands. Three conservation equations govern the event — one for energy, one for each component of momentum — and the electron's recoil angle is an unknown we do not care about. The geometry figure below shows every quantity the bookkeeping must name; the derivation then eliminates the electron entirely and leaves the photon alone with the angle." },
    { kind: 'figure', caption: "The scattering geometry: an incident photon of wavelength λ strikes a free electron at rest, the scattered photon λ′ leaves at angle θ from the incident direction, and the electron recoils with momentum pₑ and kinetic energy Tₑ = E − E′. Energy and both momentum components together pin θ, λ′ and Tₑ — one collision, one answer.", svg: m4DFigGeometry() },
    { kind: 'derivation', title: 'From three conservation equations to the shift law', statement: "A photon of wavelength λ scatters off a free electron at rest; the scattered photon λ′ leaves at angle θ. Show that the wavelength shift is Δλ = λ_C(1−cosθ), independent of λ and of the target.", steps: [
      { label: 'Name the three currencies', formula: "E = \\frac{hc}{\\lambda}, \\qquad E' = \\frac{hc}{\\lambda'}, \\qquad \\text{electron rest energy} = m_e c^2", explanation: "The photon carries energy and momentum in the ratio c; the electron starts at rest, so its initial energy is its rest energy mₑc² and its initial momentum is zero." },
      { label: 'Conserve energy', formula: "E + m_e c^2 = E' + \\sqrt{(m_e c^2)^2 + p_e^2 c^2}", explanation: "The recoiling electron's total energy is the relativistic square root — rest energy plus the momentum term. Subtracting mₑc² from both sides later will isolate the electron's kinetic share Tₑ." },
      { label: 'Conserve momentum, both components', formula: "\\frac{h}{\\lambda} = \\frac{h}{\\lambda'}\\cos\\theta + p_e\\cos\\varphi, \\qquad 0 = \\frac{h}{\\lambda'}\\sin\\theta - p_e\\sin\\varphi", explanation: "Along the incident direction and across it, the photon's before-momentum must equal the after-momenta of the scattered photon (at angle θ) and the electron (at angle φ). Two equations, one unwanted unknown φ." },
      { label: 'Eliminate the recoil angle', formula: "p_e^2 c^2 = E^2 + E'^2 - 2EE'\\cos\\theta", explanation: "Square both momentum equations and add: the electron's terms survive, the angle φ dies in the identity cos²φ + sin²φ = 1, and the photon–photon geometry remains. This is the momentum triangle read in energy units." },
      { label: 'Isolate the electron from the energy equation', formula: "p_e^2 c^2 = (E - E')^2 + 2(E - E')\\, m_e c^2", explanation: "Move E′ to the left, square the relativistic energy relation, and the rest-energy term cancels: the electron's squared momentum is what the energy loss E − E′ buys, at rate mₑc²." },
      { label: 'Equate the two faces of pₑ²c² and divide by EE′', formula: "EE'(1 - \\cos\\theta) = (E - E')\\, m_e c^2", explanation: "Set the momentum face equal to the energy face; the E² and E′² terms cancel, leaving a relation with no electron variables at all. Divide by EE′mₑc² and substitute E = hc/λ twice: the 1/E′ − 1/E structure turns into λ′ − λ." },
    ], result: "λ′ − λ = (h/mₑc)(1−cosθ) = λ_C(1−cosθ), with λ_C = h/(mₑc) = 2.42631 pm — the shift depends on the angle alone, never on the wavelength, never on the target." },

    { kind: 'equation', latex: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}\\,(1-\\cos\\theta) = \\lambda_C(1-\\cos\\theta) \\tag{1}", note: "the Compton shift law. Δλ is an absolute length, capped at 2λ_C = 4.85262 pm at backscatter and exactly zero at θ = 0. No wavelength, no target, no intensity appears anywhere in it — which is precisely why the 1923 graphite photograph could not be classical." },
    { kind: 'para', text: "The constant λ_C deserves its own slow read. Assemble it from the CODATA-2018 constants — h = 6.62607×10⁻³⁴ J·s, mₑ = 9.109×10⁻³¹ kg, c = 2.99792458×10⁸ m/s — and out comes λ_C = h/(mₑc) = 2.42631×10⁻¹² m = 2.42631 pm. It is a length built from nothing but Planck's constant, the electron's mass and the speed of light: a natural unit with no knob to turn. Physically it is the shift a photon suffers at a right angle — one λ_C per 90° of bend — and it is also the wavelength at which a photon's momentum h/λ exactly equals the electron's characteristic momentum mₑc. Hard photons punch far below that scale; soft photons coast far above it. Everything surprising about this lesson falls out of that one sentence." },
    { kind: 'callout', tone: 'definition', title: 'The Compton wavelength', text: "λ_C = h/(mₑc) = 2.42631 pm. Two readings, both exact: it is the wavelength shift at a scattering angle of 90°, and it is the wavelength whose photon carries momentum mₑc — the momentum scale of the electron itself. The maximum shift, at 180° backscatter, is 2λ_C = 4.85262 pm. The constant contains no reference to any experiment: it is arithmetic on three CODATA-2018 constants." },
    { kind: 'terms', items: [
      { term: 'Compton effect', def: 'the lengthening of a photon\'s wavelength when it scatters off a free electron — the billiard collision of this lesson, with shift Δλ = λ_C(1−cosθ).' },
      { term: 'scattering angle θ', def: 'the angle between the outgoing photon and the incident direction: 0° is the forward ray (no shift), 90° is the right angle (one λ_C), 180° is backscatter (the ceiling 2λ_C).' },
      { term: 'Compton wavelength λ_C', def: 'h/(mₑc) = 2.42631 pm — the shift per right angle, built from three constants, with no dependence on wavelength or material.' },
      { term: 'recoil electron', def: 'the struck electron, which carries the momentum and kinetic energy Tₑ = E − E′ the photon gave up; its recoil direction is fixed by momentum balance but never enters the shift law.' },
      { term: 'backscatter', def: 'scattering at θ = 180°, where the photon reverses direction, hands the electron the largest possible recoil, and keeps only E/(1 + 2ε) of its energy.' },
      { term: 'bound-electron witness', def: 'the unshifted peak in a scattered spectrum — photons that hit electrons bound so tightly the whole atom takes the recoil, collapsing the shift to nearly zero.' },
    ] },

    { kind: 'heading', text: 'The Angle Register' },
    { kind: 'para', text: "The shift law is one line of trigonometry, and its whole content fits in a table. Evaluate 1−cosθ at six angles and multiply by λ_C = 2.42631 pm: zero at 0°, 0.32510 pm at 30°, 1.21316 pm at 60°, one full λ_C at 90°, 3.63947 pm at 120°, and the ceiling 4.85262 pm at 180°. The shift-curve figure below plots the register as a curve: the first half-circle of the cosine bow, climbing monotonically from zero to its backscatter peak, with a mirrored descent (beyond 180°, in the full circle) that would carry it back to zero at 360°. Every scattered photon in every material in the universe walks this same curve — it is the only route from incident to scattered wavelength." },
    { kind: 'figure', caption: "The shift curve: Δλ = λ_C(1−cosθ) from 0° to 180°, with the register points at 0, 0.32510, 1.21316, 2.42631, 3.63947 and 4.85262 pm. The curve rides the first half-circle of the cosine bow to the ceiling 2λ_C = 4.85262 pm at backscatter; it depends on the angle alone — never on λ, never on the target.", svg: m4DFigShiftCurve() },
    { kind: 'table', caption: 'the Δλ-vs-angle register: six angles, one law, λ_C = 2.42631 pm throughout', head: ['θ', '1−cosθ', 'Δλ = λ_C(1−cosθ) (pm)', 'the reading'], rows: [
      ['0°', '0.000', '0.00000', 'the forward ray keeps λ exactly — no collision, no shift'],
      ['30°', '0.134', '0.32510', 'a gentle lean; the shift is a sixth of the ceiling'],
      ['60°', '0.500', '1.21316', 'exactly half a λ_C — the cosine\'s clean 0.5'],
      ['90°', '1.000', '2.42631', 'one full Compton wavelength per right angle'],
      ['120°', '1.500', '3.63947', 'one and a half λ_C, the mirror of the 60° row'],
      ['180°', '2.000', '4.85262', 'the ceiling: 2λ_C at backscatter, the maximum any photon can suffer'],
    ] },
    { kind: 'para', text: "Read the register twice. First as arithmetic: the 60° and 120° rows are the cosine's own symmetry — 1−cos60° = 0.5 and 1−cos120° = 1.5 — so the shifts halve and triple λ_C exactly, and the 30° row at 0.32510 pm is the OpenStax cross-check value: a 71 pm photon at 30° comes out at λ′ = 71 + 0.32510 = 71.3251 pm, which rounds to 71.33 pm. Second as a ceiling: no scattering event, at any angle, in any target, can shift a photon by more than 4.85262 pm. A proposed scattered wavelength shorter than λ + 0 is illegal; a proposed shift beyond 2λ_C is illegal; and everything between is the curve's to command. The register is also wavelength-blind — the same six rows govern the 71 pm X-ray, the 662 keV γ-ray and 500 nm light, a fact whose consequences fill the rest of this lesson." },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: "Four moves examiners drill from this section: (1) know 1−cosθ cold at the six register angles — 0, 0.134, 0.5, 1, 1.5, 2; (2) the ceiling is 2λ_C = 4.85262 pm and it is angle-absolute; (3) λ′ = λ + Δλ — the scattered wavelength is the LONGER one, always added, never subtracted; (4) the shift is angle-only, so two different incident wavelengths scattered at the same angle shift by the SAME picometres but different fractions. Every exercise below is exam-style." },

    { kind: 'heading', text: 'The Energy Ledger' },
    { kind: 'para', text: "The shift law speaks in wavelengths; detectors speak in energy. Convert once and the whole ledger folds into a single division. With λ′ = λ + λ_C(1−cosθ) and E = hc/λ, the scattered energy becomes E′ = E/(1 + ε(1−cosθ)), where ε = E/(mₑc²) is the photon's punch measured against the electron's rest energy of 511 keV. The recoil electron takes the difference: Tₑ = E − E′. The parameter ε is the dial that grades the violence: an X-ray with ε ≈ 0.03 nudges the electron; a γ-ray with ε = 1.2955 — the 662 keV photon — fights the electron at its own weight: the ledger splits nearly in half at right angles, and at backscatter the γ-ray keeps barely more than a quarter of its budget." },
    { kind: 'equation', latex: "E' = \\frac{E}{1 + \\varepsilon(1-\\cos\\theta)}, \\qquad \\varepsilon = \\frac{E}{m_e c^2}, \\qquad T_e = E - E' \\tag{2}", note: "the energy ledger. ε = E/(mₑc²) grades the punch: 71 pm gives ε = 0.034173, a tickle; 662 keV gives ε = 1.2955, a slug. At 90° the 662 keV photon keeps E′ = 288.39 keV and the electron takes Tₑ = 373.61 keV; at 180° it keeps only 184.35 keV and the electron takes 477.65 keV." },
    { kind: 'example', title: 'The 71 pm photon at 90°: λ′, E′ and the recoil', steps: [
      "Sol. Split the wavelength ledger from the energy ledger.",
      "Take the incident energy: E = 1239.842/71.0 = 17.4626 keV — the one-division engine of lesson 4.2, reused.",
      "Now, the shift: at 90°, Δλ = λ_C = 2.42631 pm, so λ′ = 71 + 2.42631 = 73.4263 pm — the scattered photon is longer by exactly one natural unit.",
      "Now, the scattered energy: E′ = 1239.842/73.4263 = 16.8856 keV.",
      "Check the balance: Tₑ = E − E′ = 17.4626 − 16.8856 = 0.5770 keV, and 16.8856 + 0.5770 = 17.4626 keV — the ledger closes to the last digit.",
      "Hence λ′ = 73.4263 pm, E′ = 16.8856 keV, Tₑ = 0.5770 keV — the electron's share is 3.3% of the budget, a nudge, not a slug.",
    ], answer: "λ′ = 73.4263 pm, E′ = 16.8856 keV, Tₑ = 0.5770 keV — the ledger balances at 17.4626 keV" },
    { kind: 'para', text: "Scale the same bookkeeping up to the γ-ray and the ledger turns violent. The 662 keV photon — the workhorse calibration line of nuclear spectroscopy — carries ε = 662/511 = 1.2955: the photon outweighs the electron's rest energy. The ledger figure below stacks the split as bars in both rows: at 90° the photon keeps 288.39 keV and the electron takes 373.61 keV — more than half the budget; at 180° the photon keeps just 184.35 keV, a 27.85% survival fraction, while the electron takes 477.65 keV. Backscatter is how a γ-ray dumps most of its energy into matter in a single collision, and the figure's two rows are the whole story: same budget, same law, one dial turned from 90° to 180°." },
    { kind: 'figure', caption: "The 662 keV energy ledger at the two exam angles: at 90° the split is E′ = 288.39 keV plus Tₑ = 373.61 keV; at 180° backscatter it is E′ = 184.35 keV plus Tₑ = 477.65 keV. Both bars total 662 keV — the ledger always balances, and backscatter hands most of the budget to the electron.", svg: m4DFigLedger662() },
    { kind: 'table', caption: 'the energy ledger for the two register photons: ε = E/(mₑc²) grades the punch, the angle picks the row', head: ['photon', 'E (keV)', 'ε = E/(mₑc²)', 'θ', 'λ′ (pm)', 'E′ (keV)', 'Tₑ (keV)'], rows: [
      ['71 pm X-ray', '17.4626', '0.034173', '90°', '73.4263', '16.8856', '0.5770'],
      ['662 keV γ-ray', '662', '1.2955', '90°', '4.2992', '288.39', '373.61'],
      ['662 keV γ-ray', '662', '1.2955', '180°', '6.7255', '184.35', '477.65'],
    ] },
    { kind: 'example', title: 'The 662 keV γ-ray at 180°: the backscatter ledger', steps: [
      "Sol. Split the punch from the split.",
      "Take the punch: ε = 662/511 = 1.2955 — the photon's energy in units of the electron's rest energy.",
      "Now, the backscatter denominator: 1 + ε(1−cos180°) = 1 + 2 × 1.2955 = 3.5910.",
      "Now, the split: E′ = 662/3.5910 = 184.35 keV, so Tₑ = 662 − 184.35 = 477.65 keV.",
      "Check the wavelength face: λ = 1239.842/662 = 1.8729 pm, λ′ = 1.8729 + 4.85262 = 6.7255 pm, and 1239.842/6.7255 = 184.35 keV — both faces agree.",
      "Hence at backscatter the photon keeps 184.35 keV — 27.85% of its budget — and the electron takes 477.65 keV, the largest recoil the ledger allows.",
    ], answer: "E′ = 184.35 keV, Tₑ = 477.65 keV — the photon keeps 27.85%, the electron takes the rest" },
    { kind: 'para', text: "The register's gentlest row closes the loop with the textbook's own worked pair. Scatter the 71 pm photon at 30° instead: Δλ = 0.32510 pm, so λ′ = 71.3251 pm — the OpenStax cross-check verbatim — and the energies follow the same two divisions: E′ = 1239.842/71.3251 = 17.3830 keV, leaving Tₑ = 17.4626 − 17.3830 = 0.0796 keV for the electron. Notice what did the work: two divisions and one addition, no new physics. That is the quiet strength of the shift law — once Δλ is read off the angle register, the entire energy ledger is lesson 4.2's one-division engine run twice, and the balance E′ + Tₑ = E is automatic because both energies were converted from wavelengths of the SAME photon budget." },
    { kind: 'callout', tone: 'warn', title: 'The ledger has two currencies — keep them apart', text: "Wavelengths add; energies subtract. The shift law lives in wavelength currency: λ′ = λ + Δλ. The conservation law lives in energy currency: E′ + Tₑ = E. To move between them you must convert through hc (the 1239.842 engine) — you may never add an energy to a wavelength, subtract wavelengths to get an energy, or pretend ΔE corresponds to Δλ without the division. The classic exam wreckage: computing Tₑ as hc×Δλ/λ² and trusting it to four figures. It is an approximation, not the ledger; the ledger runs E′ = E/(1 + ε(1−cosθ)) exactly." },

    { kind: 'heading', text: 'Why Visible Light Hides It' },
    { kind: 'para', text: "Here is the puzzle the effect's history forces: if photons always shift, why did optics never notice? Because the shift is absolute while the visibility is fractional. The same ceiling of 4.85262 pm sits over every photon, but the fraction it represents depends on the wavelength it lands on — Δλ/λ = ε(1−cosθ), the punch parameter again, now read as a percentage. For the 71 pm X-ray at 90° the fraction is 2.42631/71 = 0.034173 — 3.42%, comfortably resolvable by a crystal spectrometer. For 500 nm green light at 180° the fraction is 4.85262/500000 = 9.7e-6 — a shift of four parts in a million, drowned inside any real spectral line's width. The fractional shift scales with the photon's energy: hard photons wear the effect, soft photons hide it." },
    { kind: 'example', title: '500 nm visible light at 180°: the fraction 9.7e-6', steps: [
      "Sol. Split the absolute shift from the relative fraction.",
      "Take the ceiling: at 180° the shift is Δλ = 4.85262 pm — the same for a green photon as for a γ-ray.",
      "Now, match the units: 500 nm = 5×10⁵ pm.",
      "Now, the fraction: 4.85262/5×10⁵ = 9.7e-6, so λ′ = 500.0049 nm — five decimal places into the noise.",
      "Check the energy face: a 500 nm photon carries 1239.842/500 = 2.4797 eV, so the electron's recoil is roughly E × 9.7e-6 ≈ 2.4×10⁻⁵ eV — a kick no instrument feels.",
      "Hence the shift exists but the fraction is 9.7e-6: visible light hides Compton inside its own linewidth, and the effect belongs to X-rays and γ-rays.",
    ], answer: "fraction 9.7e-6 — λ′ = 500.0049 nm, recoil ≈ 2.4×10⁻⁵ eV: invisible in optics" },
    { kind: 'para', text: "The momentum face completes the billiard. A photon of wavelength λ carries p = h/λ, and the 71 pm photon's momentum is 6.62607×10⁻³⁴/71×10⁻¹² = 9.33×10⁻²⁴ kg·m/s — small by everyday standards, but directed, and every bit of it must be returned by the scattered photon and the recoil electron together. That directed momentum is why the shift depends on angle at all: at θ = 0 the photon keeps its full momentum and the electron never moves; at 180° the photon reverses, so the electron must absorb double the incoming momentum — the largest recoil, hence the largest shift, hence the ceiling 2λ_C. The angle register is the momentum triangle wearing a wavelength costume, and the 9.33×10⁻²⁴ figure is the quantity that gets balanced at every point of the geometry figure." },
    { kind: 'callout', tone: 'insight', title: 'One law, three currencies', text: "The same collision reads in three units. In wavelength currency, the shift is absolute: Δλ = λ_C(1−cosθ), capped at 4.85262 pm. In energy currency, the split is graded by ε: E′ = E/(1 + ε(1−cosθ)). In momentum currency, the angle is the triangle: forward keeps everything, backscatter reverses everything. The constants h, c and mₑ appear in all three — λ_C, 511 keV, h/λ — which is why one derivation buys every ledger in this lesson." },

    { kind: 'heading', text: 'The Two Peaks' },
    { kind: 'para', text: "A real scattered spectrum refuses to be one line. The two-peak figure below shows what the detector actually records from the 71 pm primary at 90°: the shifted Compton line at λ′ = 73.4263 pm, exactly where the register put it — and beside it, at the original 71 pm, a second peak the classical theory would have predicted and the billiard theory, at first glance, cannot. The second line is not contamination of the beam, not detector drift, and not a failure of the shift law. It is photons that collided with a different partner: electrons bound so tightly to their atoms that the collision's recoil is taken by the whole atom. The atom is tens of thousands of times heavier than the electron, its ε is tens of thousands of times smaller, and the shift collapses to unmeasurable — the line stays put." },
    { kind: 'figure', caption: "The two-peak scattered spectrum from a 71 pm primary at 90°: the shifted free-electron line at λ′ = 73.4263 pm — one λ_C of shift — beside the unshifted bound-electron witness at λ = 71 pm, whose recoil was taken by whole atoms. The bracket between the peaks is Δλ = 2.42631 pm.", svg: m4DFigTwoPeaks() },
    { kind: 'para', text: "The unshifted peak is therefore a witness, and a useful one. Its presence proves the target holds tightly-bound electrons; its height relative to the shifted peak tracks how much of the electron population is bound versus effectively free — loosely-held outer electrons behave as free billiard partners and feed the shifted line, while inner-shell electrons anchor the unshifted one. The reading discipline follows: compute the free-electron line's position first — λ + λ_C(1−cosθ), always longer — and anything sitting exactly at λ is the witness, not the physics. Compton's 1923 spectra show both peaks for every scattering angle, and the gap between them grows along the angle register from 0.32510 pm at 30° to 4.85262 pm at 180° — the two-peak figure's bracket stretched and restretched by nothing but the cosine." },
    { kind: 'callout', tone: 'warn', title: 'The shift can never go the other way', text: "The scattered wavelength ONLY lengthens. Δλ = λ_C(1−cosθ) is non-negative for every angle — zero only at θ = 0, where there is no collision to speak of — and no material, no field, no clever geometry shortens a photon this way. A student who computes λ′ < λ has flipped a sign: check that 1−cosθ came out positive, that θ was measured from the FORWARD direction, and that the addition λ′ = λ + Δλ was not inverted. The only wavelength-shortening collision in the syllabus is the one that never happened." },

    { kind: 'formula', name: 'The Compton shift law', latex: '\\Delta\\lambda = \\lambda_C(1-\\cos\\theta)', note: "the angle-only shift: 0° → 0, 90° → λ_C = 2.42631 pm, 180° → 2λ_C = 4.85262 pm; independent of wavelength, target and intensity" },
    { kind: 'formula', name: 'The Compton wavelength', latex: '\\lambda_C = \\frac{h}{m_e c} = 2.42631\\ \\text{pm}', note: "assembled from CODATA-2018 constants; the right-angle shift and the wavelength at which photon momentum equals mₑc" },
    { kind: 'formula', name: 'The scattered-photon energy', latex: "E' = \\frac{E}{1 + \\varepsilon(1-\\cos\\theta)}, \\quad \\varepsilon = \\frac{E}{m_e c^2}", note: "the energy ledger: 71 pm at 90° → 16.8856 keV (Tₑ = 0.5770); 662 keV at 90° → 288.39 + 373.61; at 180° → 184.35 + 477.65" },
    { kind: 'formula', name: 'The photon momentum', latex: 'p = \\frac{h}{\\lambda}', note: "the billiard's currency: a 71 pm photon carries 9.33×10⁻²⁴ kg·m/s, all of which must be returned by the scattered photon plus the recoil electron" },
    { kind: 'para', text: "From the above discussion, it follows that Compton kinematics is energy and momentum conservation wearing X-ray clothes. One derivation — three equations, one elimination — produces an angle-only shift law, a natural length scale λ_C = 2.42631 pm, an energy ledger graded by ε, and a ceiling 2λ_C that no photon can beat. The register reads the law at six angles; the ledgers run it for the 71 pm X-ray and the 662 keV γ-ray; visible light's 9.7e-6 explains a century of optical silence; and the unshifted peak turns the theory's apparent failure into its finest witness. The next lesson returns to the machine that makes the photons — the Coolidge tube — with its filaments, its rotating anodes and its heat problem." },

    { kind: 'quiz', title: 'Self-check — the billiard in three currencies', items: [
      {
        q: 'At θ = 180° the Compton shift Δλ equals',
        options: [
          '0 pm — the photon reverses direction but keeps its wavelength',
          '0.32510 pm, since 180° is six times 30°',
          '2.42631 pm — one λ_C, the same shift as 90°',
          'a value that depends on the incident wavelength — longer λ, larger shift',
          '4.85262 pm = 2λ_C — the ceiling, independent of the incident wavelength',
        ],
        answer: 4,
        explain: 'The shift law multiplies λ_C = 2.42631 pm by 1−cos180° = 2, giving the absolute ceiling 4.85262 pm with no wavelength anywhere in it. Option 2 is the 90° value (one λ_C, not two); option 1 multiplies the wrong register row by the wrong factor; option 3 invents a wavelength dependence the derivation eliminated; option 0 mistakes reversal for survival — a backscattered photon is the one that changes most.',
      },
      {
        q: 'A graphite target scatters the 71 pm line at 90°. Beside the shifted line at 73.4263 pm the detector sees a peak still at 71 pm. The correct reading is',
        options: [
          'the crystal spectrometer drifted between calibrations',
          'some photons scattered off protons, whose smaller mass gives a smaller shift',
          'the incident beam contained two wavelengths from the start',
          'photons struck tightly-bound electrons and the WHOLE atom took the recoil — the bound-electron witness, its shift collapsed to nearly zero',
          'the shifted photons lost energy to heat inside the graphite on the way out',
        ],
        answer: 3,
        explain: 'The unshifted peak is the bound-electron witness: when the recoiling mass is the whole atom instead of one electron, the mass in λ_C = h/(mc) grows tens of thousands of times and the shift collapses below measurement. Option 2 is refuted by the incident beam being monochromatic (and both peaks would then shift apart at every angle); option 1 has the proton\'s mass the wrong way round — protons are heavier, and heavier means smaller shift, not a second visible line; option 0 is the calibration excuse the experiment was built to kill; option 4 confuses absorption with elastic scattering.',
      },
      {
        q: 'A 500 nm visible photon backscatters at 180°. Its wavelength becomes',
        options: [
          '500.0049 nm — the ceiling shift 4.85262 pm added, a fractional change of 9.7e-6',
          '504.85 nm — the shift is 4.85262 nm at 180°',
          '495.15 nm — the photon shortens on backscatter',
          '509.7 nm — the shift scales with the wavelength, 500 nm × 0.0194',
          'undefined — Compton scattering does not occur for visible light',
        ],
        answer: 0,
        explain: 'The shift is absolute — Δλ = 2λ_C = 4.85262 pm = 0.00485262 nm at 180°, for a green photon exactly as for a γ-ray — so λ′ = 500.0049 nm, the fraction 9.7e-6. Option 1 mistakes picometres for nanometres (a thousandfold slip); option 2 runs the shift backwards, violating the only-lengthens law; option 3 invents a proportional shift the angle-only law forbids; option 4 is the classic overreach — the collision happens, the shift just drowns inside the line width.',
      },
      {
        q: 'A 662 keV γ-ray scatters at 90° off a free electron. The recoil electron\'s kinetic energy is',
        options: [
          '662 keV — the photon gives up everything at a right angle',
          '373.61 keV, since the scattered photon keeps E′ = 288.39 keV',
          '331 keV — the two share the budget equally at 90°',
          '477.65 keV — the recoil energy is the same at every angle above 90°',
          '288.39 keV — that is what the electron takes; the photon keeps 373.61 keV',
        ],
        answer: 1,
        explain: 'At 90° the ledger runs E′ = 662/(1 + ε) with ε = 662/511 = 1.2955: E′ = 662/2.2955 = 288.39 keV, so Tₑ = 662 − 288.39 = 373.61 keV. Option 4 swaps the two shares; option 2 invents an equal split that only the ε = 0 limit approaches; option 3 quotes the 180° recoil (477.65 keV), which is the MAXIMUM, not the 90° value; option 0 forgets the scattered photon always keeps some energy — the forward ray keeps it all, and 90° is not forward.',
      },
      {
        q: 'Which statement about the scattered wavelength λ′ is exactly right?',
        options: [
          'it can fall below λ at small angles, since cosθ is positive there',
          'it depends on the target material — heavier atoms shorten the shift',
          'it equals λ for any angle when the electron is initially moving',
          'it lengthens only for angles above 90°, where the cosine is negative',
          'it ONLY lengthens — Δλ = λ_C(1−cosθ) ≥ 0, zero only at θ = 0, independent of λ and of the target',
        ],
        answer: 4,
        explain: 'The derivation\'s result is airtight: 1−cosθ is non-negative for every angle, so Δλ ≥ 0 with equality only at θ = 0, and neither λ nor the target appears in the law. Option 0 flips the sign of the shift; option 1 mistakes the bound-electron witness (which changes the recoiling mass, not the free-electron law) for a material dependence of the shift; option 2 belongs to a different collision the syllabus does not run; option 3 misreads 1−cosθ, which is positive below 90° too — 0.134 at 30°, 0.5 at 60°.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the shift register and the ledgers', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two experimental facts of the 1923 graphite scattering that classical wave theory cannot explain, and name the one feature the classical theory CAN account for.',
          solution: [
            'Sol. Split the observed pair from the classical prediction.',
            'Take fact one: the scattered beam carries TWO wavelengths — the original line and a longer line beside it, where classical re-radiation allows only the driving frequency itself.',
            'Now, fact two: the separation between the two lines depends only on the scattering angle — 2.42631 pm at 90°, 4.85262 pm at 180° — with no reference to wavelength, target or intensity.',
            'Check the classical side: Thomson scattering does predict an unshifted component, because a shaken electron re-radiates at the driving frequency — which is why classical theory survives the unshifted peak and dies on the shifted one.',
            'Hence the doubled line and its angle-only law are the two facts the wave theory cannot own; the unshifted component is the one feature it shares.',
          ],
          answer: 'the doubled scattered line and its angle-only separation; classical theory can account only for the unshifted component',
        },
        {
          q: 'Define the Compton wavelength λ_C from three CODATA-2018 constants, evaluate it, and state its meaning at 90° and at 180°.',
          solution: [
            'Sol. Split the definition from the two readings.',
            'Take the definition: λ_C = h/(mₑc) — Planck\'s constant over the electron\'s momentum scale, assembled from constants alone with no experimental knob.',
            'Now, the evaluation: λ_C = 6.62607×10⁻³⁴/(9.109×10⁻³¹ × 2.99792458×10⁸) = 2.42631×10⁻¹² m = 2.42631 pm.',
            'Now, the right-angle reading: Δλ(90°) = λ_C(1−cos90°) = 2.42631 pm — one full λ_C of shift per 90° of bend.',
            'Check the backscatter reading: Δλ(180°) = λ_C(1−cos180°) = 2λ_C = 4.85262 pm — the ceiling, since 1−cosθ can never exceed 2.',
            'Hence λ_C = 2.42631 pm: the right-angle shift, with the backscatter ceiling at twice it.',
          ],
          answer: 'λ_C = h/(mₑc) = 2.42631 pm; shift 2.42631 pm at 90°, ceiling 2λ_C = 4.85262 pm at 180°',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute the Compton shift at 90° and at 180°, and state why the second value can never be exceeded.',
          solution: [
            'Sol. Split the two angle reads from the ceiling argument.',
            'Take the 90° read: Δλ = λ_C(1−cos90°) = 2.42631 × 1 = 2.42631 pm.',
            'Now, the 180° read: Δλ = 2.42631 × (1−cos180°) = 2.42631 × 2 = 4.85262 pm.',
            'Check the ceiling logic: 1−cosθ runs from 0 to 2 as θ runs from 0° to 180°, so no angle — and no target, and no wavelength — can push the shift beyond 2λ_C = 4.85262 pm.',
            'Hence 2.42631 pm at 90° and the absolute ceiling 4.85262 pm at 180°.',
          ],
          answer: 'Δλ(90°) = 2.42631 pm; Δλ(180°) = 4.85262 pm = 2λ_C, the maximum any photon can suffer',
        },
        {
          q: 'exam-style — Compute the shift at 60° and verify that it is exactly half the shift at 90°.',
          solution: [
            'Sol. Split the cosine read from the ratio check.',
            'Take the cosine: cos60° = 0.5, so 1−cos60° = 0.5 and Δλ = 2.42631 × 0.5 = 1.21316 pm.',
            'Now, the 90° comparison: Δλ(90°) = 2.42631 × 1 = 2.42631 pm.',
            'Check the ratio: 1.21316/2.42631 = 0.5000 — half the cosine term, half the shift, exactly.',
            'Hence Δλ(60°) = 1.21316 pm, one half of λ_C — the cosine\'s clean 0.5 doing all the work.',
          ],
          answer: 'Δλ(60°) = 1.21316 pm = λ_C/2 — exactly half the 90° shift',
        },
        {
          q: 'Compute the shift at 30° and at 120°, and state how many λ_C each shift carries.',
          solution: [
            'Sol. Split the two cosine reads.',
            'Take the 30° read: 1−cos30° = 1 − 0.8660 = 0.1340, so Δλ = 2.42631 × 0.1340 = 0.32510 pm.',
            'Now, the 120° read: 1−cos120° = 1 − (−0.5) = 1.5, so Δλ = 2.42631 × 1.5 = 3.63947 pm.',
            'Check the bookkeeping: the shifts are 0.134 λ_C and 1.5 λ_C — the cosine term decides, not the angle gap; 30° and 120° differ by 90°, but so do 0° and 90°, whose shifts differ by everything.',
            'Hence 0.32510 pm at 30° (a gentle lean) and 3.63947 pm at 120° (one and a half λ_C deep).',
          ],
          answer: 'Δλ(30°) = 0.32510 pm (0.134 λ_C); Δλ(120°) = 3.63947 pm (1.5 λ_C)',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — The 71 pm line scatters off graphite at 90°. Compute the scattered wavelength and the scattered photon\'s energy.',
          solution: [
            'Sol. Split the shift read from the energy conversion.',
            'Take the shift: at 90°, Δλ = λ_C = 2.42631 pm, so λ′ = 71 + 2.42631 = 73.4263 pm.',
            'Now, the energy: E′ = 1239.842/73.4263 = 16.8856 keV — the one-division engine of lesson 4.2, run on the scattered wavelength.',
            'Check against the incident face: the 71 pm photon carries 1239.842/71.0 = 17.4626 keV, so the photon gave up 0.5770 keV — energy the recoil electron must now carry.',
            'Hence λ′ = 73.4263 pm and E′ = 16.8856 keV — one λ_C longer, one division softer.',
          ],
          answer: 'λ′ = 73.4263 pm, E′ = 16.8856 keV',
          figures: [{ svg: m4DSolGeometry(), caption: 'The 90° collision for THIS solution: 71 pm in, 73.4263 pm out at a right angle, the electron recoiling with 0.5770 keV.' }],
        },
        {
          q: 'exam-style — OpenStax cross-check: a 71 pm photon scatters at 30°. Compute λ′ and verify the register\'s 0.32510 pm shift.',
          solution: [
            'Sol. Split the cosine read from the addition.',
            'Take the cosine: 1−cos30° = 0.1340, so Δλ = 2.42631 × 0.1340 = 0.32510 pm — the register\'s 30° row verbatim.',
            'Now, the addition: λ′ = 71 + 0.32510 = 71.3251 pm, which rounds to 71.33 pm — the textbook\'s worked pair.',
            'Check the legality: λ′ is longer than λ, as the only-lengthens law demands — the fractional change is 0.32510/71 = 0.0046, small because 30° is a gentle lean.',
            'Hence λ′ = 71.3251 pm at 30°, shift 0.32510 pm — the gentlest register row made visible.',
          ],
          answer: 'λ′ = 71.3251 pm (71.33 rounded), Δλ = 0.32510 pm',
        },
        {
          q: 'The 71 pm photon scatters at 120° instead of 90°. Compute λ′, E′ and the electron\'s share Tₑ.',
          solution: [
            'Sol. Split the shift from the ledger.',
            'Take the shift: 1−cos120° = 1.5, so Δλ = 2.42631 × 1.5 = 3.63947 pm and λ′ = 71 + 3.63947 = 74.6395 pm.',
            'Now, the scattered energy: E′ = 1239.842/74.6395 = 16.6111 keV.',
            'Now, the electron\'s share: Tₑ = 17.4626 − 16.6111 = 0.8515 keV — larger than the 90° recoil of 0.5770 keV, as the deeper angle demands.',
            'Check the balance: 16.6111 + 0.8515 = 17.4626 keV — the ledger closes.',
            'Hence λ′ = 74.6395 pm, E′ = 16.6111 keV, Tₑ = 0.8515 keV — one and a half λ_C of shift.',
          ],
          answer: 'λ′ = 74.6395 pm, E′ = 16.6111 keV, Tₑ = 0.8515 keV',
          figures: [{ svg: m4DSolCurve(), caption: 'The shift curve for THIS solution: 120° sits one and a half λ_C deep at 3.63947 pm, between the 90° and 180° register points.' }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — For the 71 pm photon at 90°, compute the recoil electron\'s kinetic energy Tₑ and verify the ledger balance.',
          solution: [
            'Sol. Split the two energies from their difference.',
            'Take the incident energy: E = 1239.842/71.0 = 17.4626 keV.',
            'Now, the scattered energy: λ′ = 71 + 2.42631 = 73.4263 pm gives E′ = 1239.842/73.4263 = 16.8856 keV.',
            'Now, the difference: Tₑ = 17.4626 − 16.8856 = 0.5770 keV.',
            'Check the balance: E′ + Tₑ = 16.8856 + 0.5770 = 17.4626 keV — the photon\'s budget closes exactly, as conservation demands.',
            'Hence Tₑ = 0.5770 keV — a nudge of a recoil, graded by ε = 0.034173.',
          ],
          answer: 'Tₑ = 0.5770 keV, with E′ + Tₑ = 17.4626 keV',
        },
        {
          q: 'exam-style — The 662 keV γ-ray backscatters at 180°. Compute E′ and Tₑ, and state the photon\'s survival fraction.',
          solution: [
            'Sol. Split the punch from the split.',
            'Take the punch: ε = 662/511 = 1.2955 — the γ-ray outweighs the electron\'s rest energy.',
            'Now, the backscatter denominator: 1 + ε(1−cos180°) = 1 + 2 × 1.2955 = 3.5910.',
            'Now, the split: E′ = 662/3.5910 = 184.35 keV, so Tₑ = 662 − 184.35 = 477.65 keV.',
            'Check the fraction: 184.35/662 = 0.2785 — the photon keeps 27.85% and the electron takes the largest recoil the ledger allows.',
            'Hence E′ = 184.35 keV and Tₑ = 477.65 keV — backscatter hands over nearly three-quarters of the budget.',
          ],
          answer: 'E′ = 184.35 keV, Tₑ = 477.65 keV — the photon keeps 27.85%',
          figures: [{ svg: m4DSolLedger(), caption: 'The backscatter ledger bar for THIS solution: the 662 keV budget split at 184.35 keV for the photon and 477.65 keV for the electron.' }],
        },
        {
          q: 'exam-style — The same 662 keV γ-ray scatters at 90° instead. Compute E′ and Tₑ, and compare the recoil with the 180° case.',
          solution: [
            'Sol. Split the right-angle split from the comparison.',
            'Take the denominator: 1 + ε(1−cos90°) = 1 + 1.2955 = 2.2955.',
            'Now, the split: E′ = 662/2.2955 = 288.39 keV, so Tₑ = 662 − 288.39 = 373.61 keV.',
            'Now, the comparison: the 180° recoil was 477.65 keV, so reversing the photon completely buys 477.65 − 373.61 = 104.04 keV of extra recoil for one extra λ_C of shift.',
            'Check both ledgers: 288.39 + 373.61 = 662 keV and 184.35 + 477.65 = 662 keV — every angle balances the same budget.',
            'Hence E′ = 288.39 keV and Tₑ = 373.61 keV at 90° — violent, yet still short of the backscatter ceiling.',
          ],
          answer: 'E′ = 288.39 keV, Tₑ = 373.61 keV — 104.04 keV less recoil than the 180° case',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — Fraction laws: compute Δλ/λ for the 71 pm photon at 90° and for 500 nm light at 180°, and connect the pair to the ε-grading of visibility.',
          solution: [
            'Sol. Split the two fractions from their shared ceiling.',
            'Take the X-ray fraction: Δλ/λ = 2.42631/71 = 0.034173 — 3.42%, comfortably resolvable by a crystal spectrometer.',
            'Now, the visible fraction: 4.85262/5×10⁵ = 9.7e-6 — four parts in a million, drowned inside any real line width.',
            'Now, the ε-connection: the fraction is exactly ε(1−cosθ), with ε = E/(mₑc²) — 0.034173 at 90° for the X-ray, while the 500 nm photon\'s ε ≈ 4.9×10⁻⁶ doubles to 9.7e-6 at backscatter.',
            'Check the pattern: hard photons wear the shift, soft photons hide it — the fractional shift scales with photon energy even though the absolute shift does not.',
            'Hence 3.42% versus 9.7e-6 — one law, two visibilities, graded by ε.',
          ],
          answer: 'Δλ/λ = 0.034173 (3.42%) for 71 pm at 90°; 9.7e-6 for 500 nm at 180° — the ε-grading',
          figures: [{ svg: m4DSolPeaks(), caption: 'The two-peak sketch for THIS solution: one incident line, one shifted partner — a gap that matters for 71 pm and vanishes for 500 nm.' }],
        },
        {
          q: 'A sodium-iodide detector faces a 662 keV source and records a backscatter peak near 184 keV plus the largest electron recoil at 477.65 keV. Explain both features with the energy ledger.',
          solution: [
            'Sol. Split the two features from one ceiling.',
            'Take the big recoil: at 180° the electron takes the maximum Tₑ = 477.65 keV — the recoil edge of the 662 keV line, where the photon keeps only 184.35 keV.',
            'Now, the backscatter peak: photons that scatter at 180° inside the surrounding shielding and then wander into the detector carry E′ = 184.35 keV — the ledger\'s own floor for this γ-ray.',
            'Now, the connection: the two features are one collision read twice — the electron\'s edge at 477.65 keV and the surviving photon at 184.35 keV, both fed by the same 180° row.',
            'Check the sum: 477.65 + 184.35 = 662 keV — the ledger balance itself is the detector\'s fingerprint.',
            'Hence the backscatter peak and the recoil edge are the 180° row of the energy ledger, wearing detector clothes.',
          ],
          answer: 'backscatter peak at 184.35 keV, recoil edge at 477.65 keV — the 180° ledger row summing to 662 keV',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research — Derive Δλ = λ_C(1−cosθ) from energy and momentum conservation for the photon–free-electron collision, then use the same argument to explain why the unshifted peak exists.',
          solution: [
            'Sol. Split the derivation from the witness argument.',
            'Take the three equations: energy E + mₑc² = E′ + the electron\'s relativistic total energy, and momentum conserved in both components with the electron leaving at angle φ.',
            'Now, eliminate φ: square and add the momentum pair to get pₑ²c² = E² + E′² − 2EE′cosθ.',
            'Now, isolate pₑ²c² from the energy equation: squaring the total energy gives pₑ²c² = (E−E′)² + 2(E−E′)mₑc².',
            'Now, equate the two faces and cancel the E² and E′² terms: EE′(1−cosθ) = (E−E′)mₑc², which divides by EE′mₑc² into λ′ − λ = (h/mₑc)(1−cosθ).',
            'Check the witness: if the struck electron is bound, the recoiling mass is the whole atom — thousands of times heavier — so the mass in h/(mc) grows by that factor and the shift collapses below measurement; those photons keep the original wavelength.',
            'Hence the free-electron shift law and the unshifted bound-electron witness fall out of one conservation argument: the mass in λ_C = h/(mc) does all the deciding.',
          ],
          answer: 'Δλ = (h/mₑc)(1−cosθ) for free electrons; bound electrons swap mₑ for the atomic mass and the shift collapses — the unshifted peak is the witness',
          figures: [{ svg: m4DSolPeaks(), caption: 'The structure THIS argument builds: the shifted free-electron line beside the unshifted bound-electron witness, one collision law apart.' }],
        },
        {
          q: 'Research — Show that the fractional shift is exactly Δλ/λ = ε(1−cosθ) with ε = E/(mₑc²), and use it to order the three register photons — 662 keV, 71 pm, 500 nm — by visibility of the effect.',
          solution: [
            'Sol. Split the identity from the ordering.',
            'Take the identity\'s core: λ_C/λ = (h/mₑc)/(hc/E) = E/(mₑc²) = ε — the punch parameter is the ratio of the two natural lengths.',
            'Now, assemble: Δλ/λ = λ_C(1−cosθ)/λ = ε(1−cosθ) — exact, with no approximation anywhere in the chain.',
            'Now, the ordering: 662 keV carries ε = 1.2955 (its backscatter wavelength 6.7255 pm is more than triple its 1.8729 pm incident wavelength); the 71 pm X-ray carries ε = 0.034173 (3.42% at 90°, crisply resolvable); 500 nm carries ε ≈ 4.9×10⁻⁶ (9.7e-6 even at 180° — invisible).',
            'Check the order: the γ-ray wears the effect openly, the X-ray measures it cleanly, visible light hides it — the visibility order is the ε order, exactly.',
            'Hence Δλ/λ = ε(1−cosθ) grades a century of optics\' silence and spectroscopy\'s fingerprints with one dimensionless dial.',
          ],
          answer: 'Δλ/λ = ε(1−cosθ) exactly; visibility order 662 keV (ε = 1.2955), 71 pm (ε = 0.034173), 500 nm (ε ≈ 4.9×10⁻⁶)',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
/**
 * SEAT E — lesson 4.5 "Production of X-Rays (Coolidge's Tube)" (id
 * mod-coolidge-tube, export lessonMod4E). EXAM-GAP LANE RUN 52, Task 4-E2,
 * modern-physics ch.4, part file for the orchestrator to assemble into
 * ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (157/157 GREEN, run BEFORE any prose; the Coolidge
 * register is its S5 block): the CODATA-2018 constants (h = 6.62607015e-34
 * J·s, c = 2.99792458e8 m/s, e = 1.602176634e-19 C, hc = 1239.842 eV·nm);
 * the 1913 Coolidge hot-cathode revolution; the Duane-Hunt floors reused
 * from the S1 register — 87 kV -> 14.25 pm, 100 kV -> 12.40 pm; the
 * efficiency law f = 1e-9·Z·V with the W target (Z = 74) — f(87 kV) =
 * 0.006438, f(60 kV) = 0.00444, f(100 kV) = 0.0074; the power ledger —
 * 87 kV × 100 mA -> 8700 W beam -> 56.011 W X-ray + 8643.99 W heat, and
 * 60 kV × 5 mA -> 300 W beam -> 1.332 W X-ray + 298.668 W heat; the
 * rotating-anode track speeds (15 cm track) — 3000 rpm -> 23.562 m/s,
 * 9000 rpm -> 70.686 m/s; the photon-rate conversion — 2.25 W at a 50 keV
 * mean photon energy -> 2.8087e14 photons/s; the soft photon read —
 * 15 keV -> 82.66 pm; the Bragg register — NaCl d = 0.282 nm with Cu K-alpha
 * λ = 0.15406 nm -> θ1 = 15.852 deg (first order), θ2 = 33.120 deg (second
 * order); the Mo K-alpha recompute — λ = 0.07107 nm -> sinθ = 0.126 ->
 * θ = 7.24 deg.
 *
 * Quiz key [0,3,0,4,2] (probed FREE against the live 788-key bank —
 * pin_check_mod4.py FINAL_KEYS prints exactly this for mod-coolidge-tube).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * Coolidge-1913 / JEE-2026-syllabus ground is absorbed and named, never
 * copied.
 */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Epal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the wall, the heat
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Efont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Er = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4E SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Esvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Etxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Epal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Epal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Er(x)}" y="${m4Er(y)}" font-family="${m4Efont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Eline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Epal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Er(x1)}" y1="${m4Er(y1)}" x2="${m4Er(x2)}" y2="${m4Er(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Edot = (x: number, y: number, color = m4Epal.ink, r = 4): string =>
  `<circle cx="${m4Er(x)}" cy="${m4Er(y)}" r="${r}" fill="${color}"/>`

const m4Ecircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Er(cx)}" cy="${m4Er(cy)}" r="${m4Er(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Erect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Er(x)}" y="${m4Er(y)}" width="${m4Er(w)}" height="${m4Er(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Epoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Earrow = (x1: number, y1: number, x2: number, y2: number, color = m4Epal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Eline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Er(x2)},${m4Er(y2)} ${m4Er(bx + px * 4.5)},${m4Er(by + py * 4.5)} ${m4Er(bx - px * 4.5)},${m4Er(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon arrow — the X-ray quantum on its way out */
const m4Ephoton = (x1: number, y: number, x2: number, color: string, w = 2.2, zig = 7): string => {
  const n = Math.max(6, Math.round(Math.abs(x2 - x1) / 18))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + (i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig))
    pts.push(`${m4Er(x)},${m4Er(yy)}`)
  }
  return m4Epoly(pts, color, w)
}

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m4EsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m4Esvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m4E body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the Coolidge tube cross-section */
const m4EFigTube = (): string => {
  const p: string[] = []
  // the evacuated glass envelope
  p.push(m4Erect(70, 70, 720, 290, m4Epal.white, m4Epal.greenInk, 2.5, 60))
  p.push(m4Etxt(400, 95, 'evacuated glass envelope', 12, m4Epal.teal))
  // filament supply leads
  p.push(m4Eline(10, 175, 98, 175, m4Epal.ink, 2))
  p.push(m4Eline(10, 235, 98, 235, m4Epal.ink, 2))
  p.push(m4Etxt(12, 170, 'filament supply (sets the tube current i)', 11.5, m4Epal.tealInk, 'start'))
  // focusing cup (open to the right)
  p.push(m4Eline(95, 135, 95, 255, m4Epal.amber, 3.5))
  p.push(m4Eline(95, 135, 140, 155, m4Epal.amber, 3.5))
  p.push(m4Eline(95, 255, 140, 238, m4Epal.amber, 3.5))
  p.push(m4Etxt(58, 122, 'focusing cup', 11.5, m4Epal.amber, 'start', '700'))
  // tungsten filament coil
  const coil: string[] = []
  for (let i = 0; i <= 6; i++) coil.push(`${m4Er(105 + i * 6)},${m4Er(i % 2 === 0 ? 212 : 188)}`)
  p.push(m4Epoly(coil, m4Epal.orange, 2.6))
  p.push(m4Etxt(60, 280, 'tungsten filament (hot cathode)', 11.5, m4Epal.orange, 'start', '700'))
  p.push(m4Eline(122, 266, 122, 220, m4Epal.orange, 1.2))
  // the electron beam converging on the focal spot
  p.push(m4Earrow(150, 178, 648, 187, m4Epal.tealInk, 2.2))
  p.push(m4Earrow(150, 190, 655, 193, m4Epal.tealInk, 2.2))
  p.push(m4Earrow(150, 202, 648, 199, m4Epal.tealInk, 2.2))
  p.push(m4Etxt(390, 155, 'electron beam (tube current i)', 12, m4Epal.tealInk, 'middle', '700'))
  // rotating tungsten anode with slanted target face
  p.push(`<polygon points="655,110 700,290 790,290 790,110" fill="${m4Epal.panel2}" stroke="${m4Epal.ink}" stroke-width="2"/>`)
  p.push(m4Eline(655, 110, 700, 290, m4Epal.ink, 2.5))
  p.push(m4Etxt(745, 258, 'tungsten', 11.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(745, 274, 'rotating anode', 11.5, m4Epal.greenInk, 'middle', '700'))
  // rotation arrow above the anode
  p.push(m4Epoly(['705,100', '730,82', '760,78', '788,88'], m4Epal.teal, 2, '5 4'))
  p.push(m4Earrow(762, 79, 788, 88, m4Epal.teal, 2))
  p.push(m4Etxt(745, 62, '3000 to 9000 rpm', 11.5, m4Epal.tealInk, 'middle', '700'))
  // focal spot
  p.push(m4Edot(675.8, 193, m4Epal.red, 5))
  p.push(m4Etxt(585, 120, 'focal spot', 11.5, m4Epal.red, 'start', '700'))
  p.push(m4Eline(620, 124, 671, 186, m4Epal.red, 1.2))
  // beryllium window on the bottom face
  p.push(m4Eline(590, 360, 680, 360, m4Epal.teal, 7))
  p.push(m4Etxt(635, 400, 'beryllium window', 11.5, m4Epal.tealInk, 'middle', '700'))
  p.push(m4Eline(635, 366, 635, 386, m4Epal.tealInk, 1.2))
  // the X-ray beam leaving through the window
  p.push(m4Earrow(676, 200, 618, 445, m4Epal.orange, 2.6))
  p.push(m4Earrow(676, 200, 652, 455, m4Epal.orange, 2.6))
  p.push(m4Earrow(676, 200, 690, 448, m4Epal.orange, 2.6))
  p.push(m4Etxt(545, 442, 'X-ray beam', 12, m4Epal.orange, 'start', '700'))
  return m4EsvgWrap(860, 470, 'Cross-section of a Coolidge tube: heated tungsten filament in a focusing cup boils off electrons that accelerate to a rotating tungsten anode, form a focal spot, and the X-rays leave through a beryllium window', p)
}

/* body figure 2 — the two-dials panel: filament current vs anode voltage */
const m4EFigDials = (): string => {
  const p: string[] = []
  const XL = (E: number) => 90 + (E * 300) / 87
  const XR = (E: number) => 470 + (E * 340) / 100
  const Y = (I: number) => 340 - I
  const curve = (A: number, Emax: number, X: (e: number) => number, color: string, w = 2.4): string => {
    const pts: string[] = []
    for (let E = 0.5; E <= Emax; E += 1) {
      const I = A * (E / 20) * Math.exp(1 - E / 20)
      pts.push(`${m4Er(X(E))},${m4Er(Y(I))}`)
    }
    return m4Epoly(pts, color, w)
  }
  p.push(m4Etxt(230, 55, 'dial 1 — filament current i', 14, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(650, 55, 'dial 2 — anode voltage V', 14, m4Epal.greenInk, 'middle', '700'))
  // left axes
  p.push(m4Earrow(90, 340, 400, 340, m4Epal.green, 2.2))
  p.push(m4Earrow(90, 340, 90, 80, m4Epal.green, 2.2))
  p.push(m4Etxt(245, 395, 'photon energy (keV)', 12.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(84, 88, 'intensity', 12.5, m4Epal.greenInk, 'end', '700'))
  for (const E of [20, 40, 60, 80]) {
    p.push(m4Eline(XL(E), 340, XL(E), 130, m4Epal.grid, 1, '2 6'))
    p.push(m4Etxt(XL(E), 358, `${E}`, 11, m4Epal.teal, 'middle'))
  }
  // the shared wall (both curves at 87 kV)
  p.push(m4Eline(XL(87), 340, XL(87), 130, m4Epal.red, 2.2, '6 4'))
  p.push(m4Etxt(388, 118, 'same wall: λₘᵢₙ = 14.25 pm', 11.5, m4Epal.red, 'end', '700'))
  p.push(curve(120, 87, XL, m4Epal.teal))
  p.push(curve(235, 87, XL, m4Epal.orange))
  p.push(m4Etxt(150, 100, 'high i', 11.5, m4Epal.orange, 'start', '700'))
  p.push(m4Etxt(160, 225, 'low i', 11.5, m4Epal.tealInk, 'start', '700'))
  p.push(m4Etxt(250, 150, 'the brightness dial —', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(250, 168, 'more photons per second,', 11.5, m4Epal.amber, 'start'))
  p.push(m4Etxt(250, 186, 'photons of the same energies', 11.5, m4Epal.amber, 'start'))
  // right axes
  p.push(m4Earrow(470, 340, 830, 340, m4Epal.green, 2.2))
  p.push(m4Earrow(470, 340, 470, 80, m4Epal.green, 2.2))
  p.push(m4Etxt(650, 395, 'photon energy (keV)', 12.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(464, 88, 'intensity', 12.5, m4Epal.greenInk, 'end', '700'))
  for (const E of [20, 40, 60, 80, 100]) {
    p.push(m4Eline(XR(E), 340, XR(E), 130, m4Epal.grid, 1, '2 6'))
    p.push(m4Etxt(XR(E), 358, `${E}`, 11, m4Epal.teal, 'middle'))
  }
  p.push(m4Eline(XR(60), 340, XR(60), 115, m4Epal.amber, 2.2, '6 4'))
  p.push(m4Eline(XR(87), 340, XR(87), 110, m4Epal.red, 2.2, '6 4'))
  p.push(m4Etxt(668, 117, '60 kV — λₘᵢₙ = 20.66 pm', 11.5, m4Epal.amber, 'end', '700'))
  p.push(m4Etxt(760, 146, '87 kV — λₘᵢₙ = 14.25 pm', 11.5, m4Epal.red, 'end', '700'))
  p.push(curve(180, 60, XR, m4Epal.amber))
  p.push(curve(215, 87, XR, m4Epal.orange))
  p.push(m4Etxt(545, 150, '60 kV beam', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(600, 100, '87 kV beam', 11.5, m4Epal.orange, 'start', '700'))
  p.push(m4Etxt(690, 88, 'the hardness dial —', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(690, 106, 'wall right + curve up', 11.5, m4Epal.amber, 'start'))
  return m4EsvgWrap(860, 430, 'The two dials of a Coolidge tube: raising the filament current grows the whole spectrum under an unchanged wall, while raising the anode voltage moves the Duane-Hunt wall from 20.66 pm at 60 kilovolts to 14.25 pm at 87 kilovolts and lifts the curve', p)
}

/* body figure 3 — the filtration spectrum: before and after the Al filter */
const m4EFigFilter = (): string => {
  const X = (E: number) => 90 + (E * 720) / 90
  const Y = (I: number) => 380 - I
  const raw = (E: number) => 300 * (E / 16) * Math.exp(1 - E / 16)
  const T = (E: number) => 1 / (1 + Math.pow(26 / E, 4))
  const p: string[] = []
  for (const E of [15, 30, 45, 60, 75]) {
    p.push(m4Eline(X(E), 380, X(E), 110, m4Epal.grid, 1, '2 6'))
    p.push(m4Etxt(X(E), 398, `${E}`, 11, m4Epal.teal, 'middle'))
  }
  p.push(m4Earrow(90, 380, 830, 380, m4Epal.green, 2.2))
  p.push(m4Earrow(90, 380, 90, 80, m4Epal.green, 2.2))
  p.push(m4Etxt(460, 425, 'photon energy (keV) — the 87 kV beam', 12.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(84, 88, 'intensity', 12.5, m4Epal.greenInk, 'end', '700'))
  // the eaten region between the two curves (soft end)
  const fill: string[] = []
  for (let E = 0.5; E <= 45; E += 1) fill.push(`${m4Er(X(E))},${m4Er(Y(raw(E)))}`)
  for (let E = 45; E >= 0.5; E -= 1) fill.push(`${m4Er(X(E))},${m4Er(Y(raw(E) * T(E)))}`)
  p.push(`<polygon points="${fill.join(' ')}" fill="${m4Epal.panel2}"/>`)
  // the two spectra
  const ptsA: string[] = []
  for (let E = 0.5; E <= 87; E += 0.75) ptsA.push(`${m4Er(X(E))},${m4Er(Y(raw(E)))}`)
  p.push(m4Epoly(ptsA, m4Epal.amber, 2.6))
  const ptsB: string[] = []
  for (let E = 0.5; E <= 87; E += 0.75) ptsB.push(`${m4Er(X(E))},${m4Er(Y(raw(E) * T(E)))}`)
  p.push(m4Epoly(ptsB, m4Epal.greenInk, 2.6))
  // the wall filtration never moves
  p.push(m4Eline(X(87), 380, X(87), 120, m4Epal.red, 2.2, '6 4'))
  p.push(m4Etxt(782, 108, 'λₘᵢₙ = 14.25 pm — filtration never moves the wall', 12, m4Epal.red, 'end', '700'))
  p.push(m4Etxt(640, 66, 'the filter eats the soft end —', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(640, 84, 'the hard end passes untouched', 11.5, m4Epal.greenInk, 'start'))
  p.push(m4Etxt(400, 120, 'unfiltered beam', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(360, 255, 'after the Al filter', 11.5, m4Epal.greenInk, 'start', '700'))
  // the 15 keV soft photon — the filter's first victim
  p.push(m4Edot(X(15), Y(raw(15) * T(15)), m4Epal.orange, 5))
  p.push(m4Etxt(X(15), 335, '15 keV ↔ 82.66 pm', 11.5, m4Epal.orange, 'middle', '700'))
  p.push(m4Etxt(X(15), 352, 'the filter eats these first', 11, m4Epal.orange, 'middle'))
  return m4EsvgWrap(860, 430, 'Filtration of an 87 kilovolt spectrum by an aluminium filter: the soft end is eaten (a 15 kiloelectronvolt photon at 82.66 picometres first), the hard end passes almost untouched, and the Duane-Hunt wall stays at 14.25 picometres', p)
}

/* body figure 4 — the Bragg geometry: 2d·sinθ path difference */
const m4EFigBragg = (): string => {
  const p: string[] = []
  // the value box
  p.push(m4Erect(110, 50, 460, 108, m4Epal.panel, m4Epal.sep, 1.8, 8))
  p.push(m4Etxt(130, 78, "Bragg's condition: 2d·sinθ = nλ", 13.5, m4Epal.greenInk, 'start', '700'))
  p.push(m4Etxt(130, 100, 'NaCl: d = 0.282 nm — Cu Kα: λ = 0.15406 nm', 12, m4Epal.tealInk, 'start'))
  p.push(m4Etxt(130, 122, 'n = 1 → θ₁ = 15.85°      n = 2 → θ₂ = 33.12°', 12, m4Epal.orange, 'start', '700'))
  // the crystal block and its planes
  p.push(m4Erect(120, 300, 700, 160, m4Epal.panel2, '', 0, 0))
  for (const y of [300, 370, 440]) p.push(m4Eline(120, y, 820, y, m4Epal.green, 2))
  p.push(m4Etxt(700, 430, 'NaCl crystal — atomic planes spaced d', 11.5, m4Epal.tealInk, 'end'))
  // the d arrow at the right edge
  p.push(m4Eline(838, 300, 838, 370, m4Epal.ink, 1.6))
  p.push(m4Eline(832, 300, 844, 300, m4Epal.ink, 1.6))
  p.push(m4Eline(832, 370, 844, 370, m4Epal.ink, 1.6))
  p.push(m4Etxt(854, 339, 'd', 13, m4Epal.ink, 'middle', '700'))
  // incident rays (angle θ to the planes)
  p.push(m4Earrow(209.5, 190, 400, 300, m4Epal.tealInk, 2.4))
  p.push(m4Earrow(88.2, 190, 400, 370, m4Epal.tealInk, 2.4))
  p.push(m4Etxt(40, 175, 'incident beam', 11.5, m4Epal.tealInk, 'start', '700'))
  // scattered rays
  p.push(m4Earrow(400, 300, 659.8, 150, m4Epal.orange, 2.4))
  p.push(m4Earrow(400, 370, 659.8, 220, m4Epal.orange, 2.4))
  p.push(m4Etxt(675, 138, 'reflected beam', 11.5, m4Epal.orange, 'start', '700'))
  // wavefront dashed segments (perpendicular to the rays through P)
  p.push(m4Eline(400, 300, 369.7, 352.5, m4Epal.ink, 1.4, '4 4'))
  p.push(m4Eline(400, 300, 430.3, 352.5, m4Epal.ink, 1.4, '4 4'))
  // the two d·sinθ extra-path pieces along the deeper ray
  p.push(m4Eline(369.7, 352.5, 400, 370, m4Epal.amber, 5))
  p.push(m4Eline(400, 370, 430.3, 352.5, m4Epal.amber, 5))
  p.push(m4Etxt(322, 334, 'd·sinθ', 11.5, m4Epal.amber, 'end', '700'))
  p.push(m4Eline(326, 338, 380, 359, m4Epal.amber, 1.2))
  p.push(m4Etxt(478, 334, 'd·sinθ', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Eline(474, 338, 420, 359, m4Epal.amber, 1.2))
  // the angle θ marks
  p.push(m4Epoly(['380,300', '380.7,294.8', '382.7,290'], m4Epal.tealInk, 1.4, '3 3'))
  p.push(m4Etxt(368, 292, 'θ', 12, m4Epal.tealInk, 'end', '700'))
  p.push(m4Epoly(['417.3,290', '419.3,294.8', '420,300'], m4Epal.orange, 1.4, '3 3'))
  p.push(m4Etxt(430, 292, 'θ', 12, m4Epal.orange, 'start', '700'))
  // reflection points
  p.push(m4Edot(400, 300, m4Epal.red, 4.5))
  p.push(m4Edot(400, 370, m4Epal.red, 4.5))
  // the punchline
  p.push(m4Etxt(470, 486, 'path difference = 2d·sinθ — maxima when 2d·sinθ = nλ', 12.5, m4Epal.greenInk, 'middle', '700'))
  return m4EsvgWrap(900, 500, 'The Bragg geometry: two parallel rays strike atomic planes of spacing d at glancing angle theta; the deeper ray travels an extra path of two times d sine theta, giving maxima when two d sine theta equals n lambda, with the NaCl and Cu K-alpha angles 15.85 and 33.12 degrees', p)
}

/* ------------------------------------------------------------------ */
/* m4E solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the 87 kV power ledger audit */
const m4ESolLedger = (): string => {
  const p: string[] = []
  p.push(m4Erect(40, 40, 380, 30, m4Epal.panel, m4Epal.amber, 2))
  p.push(m4Etxt(230, 60, 'beam power: 8700 W (i × V)', 12, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Erect(40, 90, 377.4, 30, m4Epal.red, '', 0, 0))
  p.push(m4Etxt(230, 110, 'heat: 8643.99 W (99.36%)', 12, m4Epal.red, 'middle', '700'))
  p.push(m4Erect(40, 140, 40, 18, m4Epal.green, '', 0, 0))
  p.push(m4Etxt(88, 154, 'X-rays: 56 W (0.64% — f = 0.006438)', 11.5, m4Epal.greenInk, 'start', '700'))
  p.push(m4Etxt(230, 172, 'the ledger closes: 56 + 8643.99 ≈ 8700 W', 11.5, m4Epal.tealInk, 'middle'))
  return m4Esvg(460, 186, 'The power ledger for this solution: the 8700 watt beam splits into 56 watts of X-rays and 8643.99 watts of heat at the 0.006438 efficiency of a tungsten target at 87 kilovolts', p)
}

/* solution figure — the Bragg ladder for NaCl + Cu Kα */
const m4ESolBragg = (): string => {
  const p: string[] = []
  const X = (s: number) => 50 + (s * 360) / 0.65
  p.push(m4Earrow(50, 130, 440, 130, m4Epal.green, 2))
  p.push(m4Etxt(245, 152, 'sin θ = nλ / 2d (λ = 0.15406 nm, d = 0.282 nm)', 11, m4Epal.greenInk, 'middle', '700'))
  for (const [n, s, th, col] of [[1, 0.27316, 'θ₁ = 15.85°', m4Epal.amber], [2, 0.54632, 'θ₂ = 33.12°', m4Epal.orange]] as [number, number, string, string][]) {
    p.push(m4Eline(X(s), 130, X(s), 45, col, 2.4, '5 4'))
    p.push(m4Edot(X(s), 130, col, 5))
    p.push(m4Etxt(X(s), 36, `n = ${n}: ${th}`, 12, col, 'middle', '700'))
    p.push(m4Etxt(X(s), 122, s.toFixed(3), 10.5, m4Epal.teal, 'middle'))
  }
  return m4Esvg(460, 170, 'The Bragg ladder for this solution: first order at sine theta 0.273 giving 15.85 degrees, second order at sine theta 0.546 giving 33.12 degrees', p)
}

/* solution figure — the rotating-anode track speeds */
const m4ESolTrack = (): string => {
  const p: string[] = []
  p.push(m4Ecircle(120, 90, 62, m4Epal.greenInk, 2.5, m4Epal.panel2))
  p.push(m4Ecircle(120, 90, 47, m4Epal.green, 1.6, 'none', '5 4'))
  p.push(m4Edot(120, 90, m4Epal.ink, 3.5))
  p.push(m4Epoly(['120,14', '150,22', '172,40'], m4Epal.amber, 2, ''))
  p.push(m4Earrow(168, 37, 174, 42, m4Epal.amber, 2))
  p.push(m4Etxt(120, 168, '15 cm track on the disc rim', 11.5, m4Epal.tealInk, 'middle', '700'))
  p.push(m4Etxt(230, 60, '3000 rpm = 50 rev/s → 23.56 m/s', 12, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(230, 88, '9000 rpm = 150 rev/s → 70.69 m/s', 12, m4Epal.orange, 'start', '700'))
  p.push(m4Etxt(230, 116, 'three times the speed,', 11.5, m4Epal.greenInk, 'start'))
  p.push(m4Etxt(230, 134, 'three times the cooling', 11.5, m4Epal.greenInk, 'start'))
  return m4Esvg(460, 180, 'The rotating anode track for this solution: the focal spot track moves at 23.56 metres per second at 3000 rpm and 70.69 metres per second at 9000 rpm', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4E: Lesson = {
  id: 'mod-coolidge-tube',
  number: '4.5',
  title: "Production of X-Rays (Coolidge's Tube)",
  concepts: [
    'the hot-cathode Coolidge tube',
    'thermionic emission from a tungsten filament',
    'the two dials — current sets intensity, voltage sets hardness',
    'the power ledger and the heat problem',
    'the rotating anode and its track speeds',
    'filtration and the soft end of the spectrum',
    "Bragg's law 2d·sinθ = nλ",
  ],
  objectives: [
    "explain why the 1913 hot-cathode design replaced the gas tube and name the parts of a Coolidge tube and their jobs — filament, focusing cup, rotating anode, beryllium window",
    'operate the two dials: predict what the filament current and the anode voltage each do to the spectrum, and compute the hardness floor (87 kV → λₘᵢₙ = 14.25 pm)',
    'run the power ledger: from tube current and voltage to beam power, X-ray power (through the efficiency f = 10⁻⁹·Z·V) and heat power, at real tube scales',
    'explain the rotating anode as the answer to the heat wall and compute its focal-track speeds (3000 rpm → 23.56 m s⁻¹; 9000 rpm → 70.69 m s⁻¹)',
    'explain why an aluminium filter hardens the beam and cuts dose, and place a 15 keV soft photon at 82.66 pm on the spectrum',
    "set up Bragg's law 2d·sinθ = nλ and compute the diffraction angles of Cu Kα on a NaCl crystal (first order 15.85°, second order 33.12°)",
  ],
  prerequisites: ['mod-production-register', 'mod-the-continuous-limit'],
  sources: ['codata-2018', 'coolidge-1913', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Lesson 4.1 read a full spectrum off a working target and lesson 4.2 proved that no tube can push a photon past the Duane-Hunt wall. But both lessons waved a magic phrase at the machine itself: 'the tube runs at 87 kV and 100 mA'. Who decides those two numbers, and how does one machine let an operator set them independently? The answer is a piece of apparatus so successful that its 1913 design still sits at the heart of every radiography room, every CT scanner and every airport scanner on Earth: the hot-cathode X-ray tube of William D. Coolidge. This lesson opens the machine up. Inside you will find exactly two operating dials — a filament current that sets how many electrons boil off per second, and an anode voltage that sets how hard each electron strikes — and one brutal bookkeeping fact: almost all the electrical power you pay for comes out as heat, not X-rays. Everything in the tube's geometry, from the focusing cup to the spinning anode disc to the oil bath, exists to manage those two dials and that heat." },

    { kind: 'heading', text: 'The 1913 Revolution' },
    { kind: 'para', text: "Before 1913, X-ray tubes were gas tubes: partially evacuated glass bulbs in which a trickle of residual gas ions bombarded a cold cathode, knocking electrons loose by collision. The gas was not a nuisance — it was the engine. And that made the gas tube an instrument you fought with. The electron supply depended on gas pressure that drifted as the tube warmed and outgassed; the tube 'hardened' as it ran, its pressure falling until it refused to pass current at all; and intensity and hardness were tangled together, because the same gas collisions that supplied electrons also set the operating voltage. An operator regulated the beam by heating the glass to drive gas out and by fiddling with external coils — part science, part seance. Every quantity a physicist wanted to vary was chained to every other quantity." },
    { kind: 'callout', tone: 'historical', title: 'Coolidge, 1913', text: "William D. Coolidge's hot-cathode tube, announced in the Physical Review in 1913, cut the electron supply loose from the gas. A tungsten filament, heated white-hot by its own electric circuit, released electrons by thermionic emission; the evacuated envelope held no gas to drift or harden. Intensity and hardness became two independent dials, and 'reliable, reproducible X-rays' became a purchasable product. The design has been refined for over a century but never replaced — the tube in a modern CT scanner is still, structurally, Coolidge's tube." },
    { kind: 'para', text: "The physical key is thermionic emission. A metal's conduction electrons are held in by a work function (ch.2's photoelectric barrier); heating the metal to a high temperature gives a fraction of the electrons enough thermal energy to escape. Emission from a hot tungsten filament is ferociously temperature-sensitive — a modest temperature rise multiplies the emitted current many times over — and tungsten is the filament metal of choice for the same reason it is the target metal of choice: an extremely high melting point (3695 K) lets the filament run white-hot without evaporating away. The filament sits at a large negative potential relative to the anode; boiled-off electrons are repelled back if they drift sideways but swept away in bulk toward the target, so the emission rate, fixed by the filament temperature, becomes the tube current i." },
    { kind: 'terms', items: [
      { term: 'thermionic emission', def: 'the boiling of electrons off a hot metal surface; the emission rate rises steeply with filament temperature and fixes the electron supply of a Coolidge tube' },
      { term: 'hot cathode', def: "the heated filament assembly that supplies the electrons — Coolidge's replacement for the gas-tube cold cathode" },
      { term: 'gas tube', def: 'the pre-1913 design in which residual-gas ions bombarded a cold cathode; intensity, hardness and gas pressure were all chained together' },
      { term: 'tube current i', def: 'the rate at which electrons cross the tube and strike the target, set almost entirely by the filament temperature' },
    ] },

    { kind: 'heading', text: 'The Two Dials' },
    { kind: 'para', text: "A Coolidge tube hands the operator two knobs, and the whole pedagogy of the machine is that the knobs do different jobs. Dial one is the filament current. Raise it, the filament runs hotter, thermionic emission multiplies, more electrons cross per second — the tube current i rises. Intensity is a census: lesson 4.1's ledger, I ∝ Z·i·V², says the output scales linearly with i at fixed voltage. More electrons per second means more stopping events per second, more photons per second, a taller spectrum — brighter in every wavelength at once. Dial two is the anode voltage V. Raise it and every arriving electron carries a bigger budget eV; the whole spectrum hardens toward shorter wavelengths, with the Duane-Hunt floor λₘᵢₙ = hc/eV of lesson 4.2 sweeping down. At the radiography workhorse voltage of 87 kV the floor sits at λₘᵢₙ = 14.25 pm; at 100 kV it drops to 12.40 pm. The voltage also lifts the intensity (the V² in the ledger), but its distinctive job is hardness: no change of filament current can move the wall, and no change of voltage can leave it fixed." },
    { kind: 'para', text: "The two-dials figure below shows the two operations on one pair of spectrum sketches. On the left, two filament settings at the same 87 kV: the curves differ only in height, both slamming into the same wall at λₘᵢₙ = 14.25 pm — the brightness dial. On the right, two voltage settings at the same filament current: the 60 kV beam hits its wall at λₘᵢₙ = 20.66 pm and the 87 kV beam at 14.25 pm, and the harder beam is also taller — the hardness dial, moving the wall right and lifting the curve together." },
    { kind: 'figure', caption: "The two dials of a Coolidge tube. Filament current (left panel) scales the whole spectrum vertically under an unchanged Duane-Hunt wall (λₘᵢₙ = 14.25 pm at 87 kV for both curves). Anode voltage (right panel) moves the wall — 20.66 pm at 60 kV to 14.25 pm at 87 kV — and raises the intensity as well, since I ∝ Z·i·V².", svg: m4EFigDials() },
    { kind: 'para', text: "Independence is the point, so read the figure's silences too. Nothing on the left panel's x-axis changes: photon energies are set by the voltage alone, so turning up the filament buys photons you already had, in more quantity. And nothing on the right panel's height at the soft end changes much: the voltage sets the ceiling, not the census. This is why a radiographer speaks of kilovoltage and milliamperage as separate recipe ingredients — kVp for penetration, mA for dose rate — and why the exam question 'what happens to λₘᵢₙ if the filament current doubles?' has the flattest possible answer: nothing. The wall belongs to V alone." },
    { kind: 'callout', tone: 'warn', title: 'The dials are independent — say so twice', text: "The classic exam trap bundles the dials: 'the tube is run harder' (which dial?). Answers that move λₘᵢₙ when only the filament current changed, or that change photon energies when only the current changed, lose the mark. Fix the vocabulary: filament current → tube current i → intensity (photons per second). Anode voltage → electron energy eV → hardness (which wavelengths exist at all). One dial counts photons; the other prices them." },

    { kind: 'heading', text: 'The Tube at Depth' },
    { kind: 'para', text: "Now walk around the machine. The tube cross-section figure below labels the working parts, and each one exists for a reason the power ledger of the next section will make quantitative. At the left end, the filament circuit: an isolated low-voltage supply drives a few amperes through the tungsten filament coil, heating it to roughly 2700 K, while a separate high-voltage supply holds the cathode assembly tens of kilovolts below the anode. The filament sits inside a focusing cup — a shallow metal trough behind the filament at cathode potential — whose curved electric field squeezes the boiling cloud of electrons into a narrow beam converging on one small patch of the target. At the right end, the anode: a tungsten disc (or, in fixed designs, a plate) whose beveled face presents the target at a glancing angle, so that the electron beam stops on a small focal spot while the produced X-rays fan out along a much wider line focus — the geometric trick that keeps the spot small (sharp images) without melting it." },
    { kind: 'figure', caption: "The Coolidge tube cross-section: tungsten filament in its focusing cup (hot cathode), the converging electron beam at tube current i, the rotating tungsten anode with its focal spot, the beryllium window through which the useful X-ray beam leaves, and the two supplies — low-voltage filament heating and high-voltage acceleration.", svg: m4EFigTube() },
    { kind: 'para', text: "Two more parts complete the anatomy. The window: the useful beam must leave through the glass wall, and ordinary glass devours soft X-rays wholesale, so the beam exits through a thin beryllium window — beryllium being the one practical metal whose low atomic number lets even soft photons through. And the cooling: the envelope of a high-power tube sits in an oil bath, pumped through external heat exchangers, because — as the next section computes — the tube is a heater that happens to emit X-rays. Between cathode and anode the envelope is pumped to a hard vacuum (the whole point of the Coolidge redesign): any gas would scatter the beam, poison the emission and shorten the machine's life." },
    { kind: 'para', text: "The rotating anode deserves its own paragraph, because it is the heat problem wearing a mechanical solution. The focal spot absorbs nearly all the beam power, concentrated into a patch a few millimetres across. Melt the patch and the tube dies. The 1913-era fix, standard on every modern tube: spin the anode. The focal spot then sweeps along a circular track on the disc rim, so each patch of tungsten gets the beam for one instant per revolution and cools during the rest of the lap. The track speeds are worth computing once, in full, because they are startling: with a 15 cm diameter track, 3000 revolutions per minute means 50 revolutions per second, and the focal spot moves at v = π × 0.15 × 50 = 23.56 m s⁻¹ — highway speed, at the end of a shaft the size of a fist. Medical CT tubes push 9000 rpm, and the same one-line product gives 70.69 m s⁻¹ — a quarter of the speed of sound, inside a vacuum envelope, sustained for hours. The numbers explain themselves: no static piece of metal could drink 8700 watts in one spot, but a moving track spreads the drink around the whole circumference." },
    { kind: 'terms', items: [
      { term: 'focusing cup', def: 'the trough behind the filament, at cathode potential, whose field shapes the emitted electrons into a converging beam aimed at the focal spot' },
      { term: 'focal spot', def: 'the small target patch where the electron beam stops and the X-rays originate; small for image sharpness, cooled by the rotating track' },
      { term: 'line focus', def: 'the glancing-angle target face that makes the emitting region appear much wider than the electron footprint, spreading the heat without blurring the beam' },
      { term: 'beryllium window', def: 'the thin low-Z exit window that transmits soft X-rays ordinary glass would absorb' },
      { term: 'rotating anode', def: 'the spinning tungsten disc that spreads the beam power around a circular focal track — 23.56 m s⁻¹ at 3000 rpm, 70.69 m s⁻¹ at 9000 rpm on a 15 cm track' },
      { term: 'oil bath', def: "the insulating cooling oil around the envelope that carries the tube's enormous heat load to an external exchanger" },
    ] },

    { kind: 'heading', text: 'The Power Ledger at Real Scales' },
    { kind: 'para', text: "Run the machine's books. Every electron crossing the tube carries energy eV (87 keV at 87 kV — one electron-volt per volt, the identity E(keV) = V(kV) of lesson 4.2) and delivers it to the target, so the electrical power consumed — the beam power — is simply the current times the voltage, P = i·V. The bookkeeping is exact: at 87 kV each electron carries 1.393894×10⁻¹⁴ J, and at 100 mA the tube drives 6.2415×10¹⁷ electrons per second onto the target; multiply and the beam power is 8700 W — a large room heater, running inside a pear-shaped glass bulb. The question that runs the whole industry is: what fraction of those 8700 watts comes out as useful X-rays? Lesson 4.1's efficiency law answers: the bremsstrahlung efficiency of a target of atomic number Z at voltage V is f = 10⁻⁹·Z·V (V in volts). For the tungsten workhorse (Z = 74) at 87 kV, f = 10⁻⁹ × 74 × 87000 = 0.006438 — under one percent. The X-ray power is 8700 × 0.006438 = 56.011 W, and the remaining 8643.99 W is heat." },
    { kind: 'derivation', title: 'The tube power ledger from the census', statement: "Show that a Coolidge tube drawing tube current i at anode voltage V consumes beam power P = i·V, radiates the fraction f = 10⁻⁹·Z·V of it as X-rays, and dumps the rest as heat. Then evaluate the ledger at 87 kV and 100 mA on a tungsten target.", steps: [
      { label: 'Count the electrons', formula: '\\dot{N} = \\frac{i}{e}', explanation: 'A tube current i is charge per second; each electron carries the charge e = 1.602176634×10⁻¹⁹ C, so 100 mA drives i/e = 0.1/1.602176634×10⁻¹⁹ = 6.2415×10¹⁷ electrons per second into the target.' },
      { label: 'Weigh one electron', formula: 'E = eV', explanation: 'Each electron arrives with kinetic energy eV — at 87 kV exactly 87 keV, or 1.393894×10⁻¹⁴ J (the identity E(keV) = V(kV) in joules).' },
      { label: 'Multiply to the beam power', formula: 'P_{\\text{beam}} = \\dot{N} \\cdot eV = iV', explanation: 'The e cancels: 6.2415×10¹⁷ s⁻¹ × 1.393894×10⁻¹⁴ J = 8700 W. The tube is an i·V machine — the electrical ledger and the particle census agree without a remainder.' },
      { label: 'Apply the efficiency law', formula: 'P_{\\text{X}} = f \\cdot iV, \\qquad f = 10^{-9} \\cdot Z \\cdot V', explanation: "Lesson 4.1's bremsstrahlung ledger: the X-ray fraction grows with target Z and tube voltage. At Z = 74 (tungsten) and V = 87 kV: f = 10⁻⁹ × 74 × 87000 = 0.006438, so P_X = 8700 × 0.006438 = 56.011 W." },
      { label: 'Close the ledger with heat', formula: 'P_{\\text{heat}} = iV(1 - f)', explanation: 'Energy conservation closes the books: P_heat = 8700 − 56.011 = 8643.99 W. The anode must drink 8643.99 watts continuously; every cooling feature of section 3 exists for this single number.' },
    ], result: "P_beam = iV = 8700 W at 87 kV × 100 mA; X-rays 56.011 W (f = 0.006438); heat 8643.99 W. The tube converts 0.64% of its input into photons — and 99.36% into a thermal-management problem." },
    { kind: 'equation', latex: 'P_{\\text{beam}} = iV, \\qquad P_{\\text{X}} = 10^{-9}\\,Z\\,V\\; iV, \\qquad P_{\\text{heat}} = iV\\left(1 - 10^{-9}\\,Z\\,V\\right), \\tag{3}', note: 'the three-line ledger of every X-ray tube: beam power in, X-ray power out (through the efficiency f = 10⁻⁹·Z·V), heat power to be cooled. All numbers in the table below are this row evaluated at different settings.' },
    { kind: 'para', text: "The ledger table below runs the same three-line bookkeeping across the settings this chapter uses. The 87 kV row is the radiography workhorse computed above. The 60 kV × 5 mA row is a small dental-scale setting: beam 300 W, efficiency f = 10⁻⁹ × 74 × 60000 = 0.00444, X-ray power 1.332 W, heat 298.668 W — note that the fraction fell with the voltage, because the efficiency law carries the V. And the third row is the industrial-scale limit: a CT tube in the 100 kW class pushes a ten-thousand-watt-scale beam, of which even the 0.74% tungsten fraction at 100 kV (f = 0.0074) is 740 W of X-rays — and the heat power, 99260 W, is why a CT gantry houses a liquid-cooled machine around its tube." },
    { kind: 'table', caption: 'The power ledger at real scales, from P_beam = iV and the tungsten efficiency f = 10⁻⁹·Z·V (Z = 74); the X-ray and heat columns sum to the beam column', head: ['tube setting', 'beam power (W)', 'efficiency f', 'X-ray power (W)', 'heat power (W)'], rows: [
      ['87 kV × 100 mA (radiography workhorse)', '8700', '0.006438', '56.011', '8643.99'],
      ['60 kV × 5 mA (dental / small format)', '300', '0.00444', '1.332', '298.668'],
      ['100 kV × 1000 mA (CT class, 100 kW)', '100000', '0.0074', '740', '99260'],
    ] },
    { kind: 'para', text: "Two habits keep the ledger honest. First, the efficiency numbers carry their approximations: f = 10⁻⁹·Z·V is an engineering fit to bremsstrahlung output, good to tens of percent, so quote '56 W of X-rays' as a scale, not a metrological constant — the 8700 W beam, by contrast, is exact bookkeeping. Second, the heat column is the design driver, not a footnote: 99.36% of the input at the workhorse setting. A tube is rated by the heat its anode can store and drain (in heat units, over seconds and minutes), and most clinical tube failures are thermal failures. When an exam asks why anode rotation, oil baths, beveled targets and duty-cycle limits exist, the answer is one number per setting: read the heat column." },
    { kind: 'example', title: 'Illustration — the ledger at a dental setting: 60 kV × 5 mA', steps: [
      'Take the beam power: P = iV = 0.005 A × 60000 V = 300 W.',
      'Now, the efficiency: f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 60000 = 0.00444 — lower than the 87 kV value because the law carries the voltage.',
      'Now, the split: X-ray power = 300 × 0.00444 = 1.332 W; heat power = 300 − 1.332 = 298.668 W.',
      'Check the fractions: 1.332/300 = 0.00444 = f — the split is the efficiency, self-consistently.',
      'Hence 300 W in, 1.33 W of X-rays out, 298.67 W of heat to drain — 0.44% photon conversion at this softer setting.',
    ], answer: 'beam 300 W → X-rays 1.33 W + heat 298.67 W (f = 0.00444)' },

    { kind: 'heading', text: 'Filtration and Dose' },
    { kind: 'para', text: "The spectrum that leaves the target is not the spectrum that reaches the patient or the detector, and the difference is a design feature. Lesson 4.2 showed that emission itself sets no long-wavelength limit: the continuum offers every fraction of eV, however small. But soft photons are fragile travellers — they are absorbed strongly in the anode surface, in the window, in millimetres of air — and, when they do get through, they deposit their energy in the most superficial layers of anything they meet while contributing almost nothing to image formation. So every tube deliberately eats its own soft end: aluminium filtration plates are placed in the beam precisely to absorb the long-wavelength tail. The filtration figure below shows the operation on an 87 kV spectrum: the unfiltered continuum (amber) and the filtered spectrum (green), with the eaten region shaded. The soft end is amputated; the hard end passes essentially untouched; and the Duane-Hunt wall at λₘᵢₙ = 14.25 pm does not move — filtration changes what survives the journey, never what was made." },
    { kind: 'figure', caption: "Filtration of the 87 kV beam: the aluminium filter eats the soft end of the continuum — a 15 keV photon rides at 82.66 pm and is absorbed first — while the hard end passes untouched and the Duane-Hunt wall stays at λₘᵢₙ = 14.25 pm. The shaded region is the dose without the image.", svg: m4EFigFilter() },
    { kind: 'para', text: "Put a wavelength on the filter's first victim. A 15 keV photon — comfortably inside the continuum of an 87 kV tube — rides at λ = 1239.842/15 = 82.66 pm by the one-division engine of lesson 4.2. Photons of this class are absorbed heavily by the aluminium plate and the patient's skin alike, contributing dose (energy deposited) with little image signal, because the image information in radiography comes from the beam's differential transmission through tissue, which is a hard-photon business. Filtration is therefore a dose technology as much as a spectral one: it hardens the beam (raising the mean photon energy of what survives), cuts the superficial dose rate dramatically, and costs only a modest total intensity. Every regulatory beam-quality specification — minimum filtration, minimum half-value layer — is this figure written as a standard." },
    { kind: 'callout', tone: 'warn', title: 'Filtration moves nothing at the wall', text: "A recurring misconception: 'the filter shifts λₘᵢₙ to longer wavelengths.' It does not. λₘᵢₙ = hc/eV is an emission-side bookkeeping wall set by the tube voltage alone; a filter is an absorption-side spectator that can only remove photons. What filtration shifts is the spectrum's shape and its mean energy — and, crucially, it cannot manufacture any photon the tube never made." },

    { kind: 'heading', text: "The Crystallography Preview — Bragg's Law" },
    { kind: 'para', text: "Everything above made the beam; the last section of this lesson asks how the beam is measured. X-ray wavelengths — tens of picometres — are far too short for any ruled grating, but they are almost exactly the spacing of atomic planes in a crystal, and a crystal arranged so the beam strikes its planes at a glancing angle θ becomes the grating. The Bragg figure below draws the geometry: two parallel rays strike atomic planes of spacing d; the deeper ray penetrates one plane spacing and reflects off the second plane, travelling an extra path of d·sinθ on the way in and d·sinθ on the way out — a total of 2d·sinθ. The two reflected rays interfere constructively — a Bragg maximum, a bright diffracted beam — exactly when that extra path is a whole number of wavelengths: 2d·sinθ = nλ, with n the order of the reflection." },
    { kind: 'derivation', title: "Bragg's law from the path difference", statement: "Two parallel monochromatic rays of wavelength λ strike a family of atomic planes of spacing d at glancing angle θ. Find the condition for a diffracted maximum.", steps: [
      { label: "Split the deeper ray's journey", explanation: 'Ray 1 reflects at the top plane; ray 2 travels one plane deeper before reflecting. Construct the wavefront perpendicular to the rays through the upper reflection point: on the way in, ray 2 travels an extra distance d·sinθ before reaching the deeper plane.' },
      { label: 'Repeat on the way out', explanation: 'After reflection the geometry repeats: on the way out, ray 2 again travels an extra d·sinθ to rejoin the wavefront perpendicular to the reflected rays.' },
      { label: 'Total the extra path', formula: '\\Delta = d\\sin\\theta + d\\sin\\theta = 2d\\sin\\theta', explanation: 'The deeper ray runs 2d·sinθ further in total. This is pure geometry: d is fixed by the crystal, θ by the experimental setting.' },
      { label: 'Apply interference', formula: '2d\\sin\\theta = n\\lambda, \\quad n = 1, 2, 3, \\dots', explanation: 'Constructive interference requires the extra path to be a whole number of wavelengths; otherwise the two reflected waves partially cancel. n is the order of the maximum.' },
    ], result: "2d·sinθ = nλ — Bragg's law (1913, the same year as Coolidge's tube): the crystal spectrometer that measures every wavelength quoted in this chapter. For NaCl, d = 0.282 nm; for Cu Kα, λ = 0.15406 nm, giving the first-order reflection at θ₁ = 15.85° and the second order at θ₂ = 33.12°." },
    { kind: 'figure', caption: "The Bragg geometry: two parallel rays on atomic planes of spacing d at glancing angle θ; the deeper ray's extra path is d·sinθ in and d·sinθ out, so maxima sit at 2d·sinθ = nλ. For NaCl (d = 0.282 nm) and Cu Kα (λ = 0.15406 nm): θ₁ = 15.85°, θ₂ = 33.12°.", svg: m4EFigBragg() },
    { kind: 'para', text: "Run one real read so the law feels like a tool and not a relic. Sodium chloride's atomic planes sit at d = 0.282 nm; the copper Kα line — the standard workhorse wavelength of diffraction laboratories — carries λ = 0.15406 nm (lesson 4.3's fingerprint table). First order: sinθ₁ = λ/2d = 0.15406/0.564 = 0.2732, and the inverse sine gives θ₁ = 15.85°. Second order: sinθ₂ = 2λ/2d = 0.5463, giving θ₂ = 33.12°. Notice what the two angles buy: the crystal has turned an unmeasurable picometre difference between lines into an angle a goniometer reads to arc-minutes — and because sinθ can never exceed 1, the law also caps the orders a given crystal can deliver (2λ/2d = 0.5463 means no third-order Cu Kα maximum can exist past sinθ = 0.819, and orders die out entirely once nλ > 2d). The angle is the currency; the register of orders is the calibration." },
    { kind: 'example', title: 'Illustration — the second order on the same crystal', steps: [
      'Take the first-order result as the anchor: sinθ₁ = λ/2d = 0.15406/(2 × 0.282) = 0.2732 → θ₁ = 15.85°.',
      'Now, the second order: the path difference doubles with n, so sinθ₂ = nλ/2d = 2 × 0.2732 = 0.5463.',
      'Now, invert: θ₂ = arcsin(0.5463) = 33.12°.',
      'Check the ratio honestly: sinθ₂/sinθ₁ = 2 exactly, but θ₂/θ₁ = 33.12/15.85 = 2.09 — angles do NOT double when orders do; the sine is the linear variable.',
      'Hence θ₂ = 33.12° — and an angle read between the two maxima pins the crystal\'s d against a known λ, or the λ against a known d.',
    ], answer: 'θ₁ = 15.85° (n = 1), θ₂ = 33.12° (n = 2); the sines double, the angles do not' },

    { kind: 'heading', text: 'The Modern Register' },
    { kind: 'para', text: "Close the machine and look around: Coolidge's design now runs an empire. The table of settings above is, read sideways, the catalogue of applications — each application picks a point on the two-dial panel and a filtration recipe. The physics you assembled in this lesson (two dials, power ledger, heat management, filtered beam, Bragg-read wavelengths) is the working vocabulary of every one of them." },
    { kind: 'list', marker: 'disc', items: [
      'radiography — the 87 kV workhorse zone: hard filtered beam, tungsten target, dose-managed filtration; the ledger row you can now compute end to end',
      'computed tomography (CT) — the 100 kW class: rotating-anode tubes at 9000 rpm (focal-track speed 70.69 m s⁻¹) drinking tens of kilowatts of heat continuously',
      'security scanning — baggage X-ray at intermediate voltages, the same two dials tuned for material penetration rather than tissue dose',
      'X-ray fluorescence (XRF) — the beam used to knock out inner-shell electrons of unknown materials so their characteristic lines identify them (lessons 4.3 and 4.6\'s fingerprints)',
      'X-ray lithography and crystallography — the beam as a measuring light: Bragg geometries on known crystals turn picometre wavelengths into arc-minute angles',
    ] },
    { kind: 'callout', tone: 'insight', title: 'One machine, every lesson of this chapter', text: "The tube is the chapter's engine room: 4.1's two mechanisms are made by its two collision channels; 4.2's wall is its voltage dial; 4.3's spikes are its target's shell vocabulary; 4.5's ledger is its heat bill; and the crystal spectrometer that measured it all is this section's Bragg geometry. The machine and the physics were built together — Coolidge's tube and Bragg's law share a birth year, 1913, and each made the other measurable." },
    { kind: 'example', title: 'Illustration — how many photons is 2.25 watts?', steps: [
      'Take the X-ray power in the small-format beam: 2.25 W of 50 keV mean-energy photons (a filtered 87 kV-style beam hardened to a 50 keV mean).',
      'Now, one photon\'s energy in joules: 50 keV = 5.0000×10⁴ × 1.602176634×10⁻¹⁹ = 8.0109×10⁻¹⁵ J.',
      'Now, divide: the photon rate is 2.25/8.0109×10⁻¹⁵ = 2.8087×10¹⁴ photons per second.',
      'Check the scale: even a 1.33 W dental beam (the ledger above) delivers order 10¹⁴ photons per second — the census of lesson 4.2, at industrial rates.',
      'Hence 2.25 W at a 50 keV mean is 2.8087×10¹⁴ photons s⁻¹ — watts are photon-carrying trucks, never single particles.',
    ], answer: '2.8087×10¹⁴ photons per second (2.25 W at a 50 keV mean photon energy)' },
    { kind: 'formula', name: 'The two dials', latex: 'I \\propto Z\\,i\\,V^{2}, \\qquad \\lambda_{\\min} = \\frac{hc}{eV}', note: 'filament current i sets intensity (the census); anode voltage V sets hardness (the wall) — 87 kV → 14.25 pm, 100 kV → 12.40 pm' },
    { kind: 'formula', name: 'The power ledger', latex: 'P_{\\text{beam}} = iV, \\quad P_{\\text{X}} = 10^{-9} Z V\\, iV, \\quad P_{\\text{heat}} = P_{\\text{beam}} - P_{\\text{X}}', note: '87 kV × 100 mA: 8700 W → 56 W X-ray (f = 0.006438) + 8643.99 W heat; 60 kV × 5 mA: 300 W → 1.33 + 298.67 W' },
    { kind: 'formula', name: "Bragg's law", latex: '2d\\sin\\theta = n\\lambda', note: 'NaCl d = 0.282 nm with Cu Kα λ = 0.15406 nm: θ₁ = 15.85° (n = 1), θ₂ = 33.12° (n = 2) — the crystal spectrometer that reads every λ in this chapter' },
    { kind: 'para', text: "From the above discussion, it follows that the Coolidge tube is the chapter's physics cast in copper, glass and tungsten: two independent dials written as I ∝ Z·i·V² and λₘᵢₙ = hc/eV; a power ledger whose heat column drives every mechanical feature from the rotating anode (23.56 m s⁻¹ at 3000 rpm, 70.69 m s⁻¹ at 9000 rpm) to the oil bath; a filter that sculpts the beam for dose; and a crystal that reads the result. The exercises now run the machine: dial reasoning first, then ledgers, track speeds and Bragg angles, finishing with the design arguments that make the rotating anode and the aluminium filter non-negotiable." },

    { kind: 'quiz', title: 'Self-check — the machine and its dials', items: [
      {
        q: 'In a Coolidge tube the filament current is doubled while the anode voltage is left unchanged. What happens to the emitted spectrum?',
        options: [
          'It grows taller everywhere but keeps exactly the same Duane-Hunt wall — intensity scales with the electron supply, and λₘᵢₙ stays fixed at its voltage-set value',
          'The wall moves to shorter wavelengths in proportion to the current increase, since more electrons hit harder',
          'Nothing changes at all — the filament current has no effect until the voltage is raised with it',
          'The spectrum shifts wholesale to longer wavelengths because the hotter filament warms the target',
          'Both the intensity and the hardness double, since the two dials are mechanically coupled',
        ],
        answer: 0,
        explain: 'The filament current sets the electron supply: doubling it doubles the tube current i, and the intensity ledger I ∝ Z·i·V² doubles the output at every wavelength — a taller curve under an unchanged wall. The wall λₘᵢₙ = hc/eV belongs to the voltage alone (option 1 moves it without cause); option 2 denies the census dial entirely; option 3 inverts the hardness story (target temperature never sets photon energy here); option 4 invents a coupling Coolidge\'s 1913 design exists to destroy — independence is the whole point.',
      },
      {
        q: 'A tube runs 87 kV × 100 mA on a tungsten target (efficiency f = 0.006438). The heat power the anode must continuously survive is',
        options: [
          '87 W — the kilovoltage read directly as a power',
          '56 W — almost all of the beam emerges as X-rays',
          '8700 W — a tube converts its entire input to heat',
          '8700 − 8700 × 0.006438 = 8643.99 W — the beam power minus the 56.011 W that escapes as X-rays',
          '0.64 W — the beam power multiplied by the efficiency',
        ],
        answer: 3,
        explain: 'The ledger closes in three lines: beam power P = iV = 8700 W; X-ray power = f × 8700 = 56.011 W; heat = the remainder, 8643.99 W — which is why the anode spins and the oil bath exists. Option 0 confuses voltage with power; option 1 quotes the X-ray column as if it were the heat column; option 2 denies the 0.64% that does escape; option 4 computes the X-ray power and mislabels it as heat. The heat column is 99.36% of the beam — the design driver.',
      },
      {
        q: 'An aluminium filter plate is placed in an 87 kV beam. Which statement is exactly right?',
        options: [
          'The soft end is absorbed preferentially — a 15 keV photon riding at 82.66 pm goes first — the hard end passes essentially untouched, and λₘᵢₙ = 14.25 pm does not move',
          'The filter shifts λₘᵢₙ to longer wavelengths by absorbing the hardest photons at the wall',
          'The filter raises the tube\'s efficiency f, so more X-ray power emerges from the same beam',
          'The filter hardens the beam by accelerating the surviving photons as they pass through it',
          'The filter erases the Duane-Hunt wall entirely, because absorption has no sharp edge',
        ],
        answer: 0,
        explain: 'Filtration is absorption-side sculpting: soft photons are eaten first (15 keV ↔ 82.66 pm is the marked victim), the hard end sails through, and the emitted wall λₘᵢₙ = hc/eV is untouchable — a filter can only remove photons, never move the emission ceiling (option 1 reverses which end is eaten); option 2 confuses output with survival; option 3 invents photon acceleration in matter; option 4 mistakes a smooth absorption curve for the absence of the emission-side wall. What does change: the beam\'s shape, its mean energy, and the superficial dose.',
      },
      {
        q: 'A rotating anode spins at 9000 rpm with a 15 cm focal-track diameter. The focal-track speed, and the reason the anode spins at all, are',
        options: [
          '7.07 m s⁻¹ — and the spin raises the photon energy of the beam',
          '70.69 m s⁻¹ — and the spin hardens the beam through the centrifugal loading of the target',
          '141.4 m s⁻¹, twice the 70.69 value, since the spot passes twice per revolution',
          '23.56 m s⁻¹ — the 3000 rpm value; rotation changes intensity, not speed',
          '70.69 m s⁻¹ (π × 0.15 m × 150 revolutions per second) — the spin spreads the 8643.99 W of heat around the track so no single tungsten patch must drink it all',
        ],
        answer: 4,
        explain: 'The arithmetic: 9000 rpm = 150 rev s⁻¹; track circumference = π × 0.15 m; speed = 23.56 × 3 = 70.69 m s⁻¹ — and the purpose is thermal, not spectral: the focal spot sweeps the track, sharing the 8643.99 W heat load around the rim. Option 0 drops a factor; option 1 gets the speed but invents a centrifugal hardening that no law provides; option 2 double-counts the pass; option 3 quotes the 3000 rpm row and misexplains rotation. Rotation manages heat; the dials manage the spectrum — never confuse the machine\'s plumbing with its physics.',
      },
      {
        q: 'Cu Kα light (λ = 0.15406 nm) reflects off NaCl planes (d = 0.282 nm). The second-order Bragg angle satisfies',
        options: [
          'sinθ = λ/d = 0.546, giving θ = 33.12° — the factor of 2d was a typographical error',
          'θ = 2 × 15.85° = 31.70°, since successive orders simply double the angle',
          'sinθ = nλ/2d = 2 × 0.2732 = 0.5463, giving θ₂ = 33.12° — the order doubles the SINE, not the angle',
          'sinθ = λ/2d again, since every order diffracts at the same angle with different intensity',
          'sinθ = 0.2732/2 = 0.1366, since higher orders demand smaller angles',
        ],
        answer: 2,
        explain: 'Bragg\'s law is 2d·sinθ = nλ: order n multiplies the wavelength, so sinθ₂ = 2λ/2d = 0.5463 and θ₂ = arcsin(0.5463) = 33.12°. Option 0 lands on the right number by the wrong denominator (and its "typographical error" claim would break first order too); option 1 doubles the angle instead of the sine (33.12 ≠ 31.70 — the sine is the linear variable, exactly the Illustration\'s check); option 3 collapses all orders onto one angle; option 4 divides when the law multiplies. Read orders off the sine axis, then invert — never off the angle axis.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the Coolidge tube', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two operating dials of a Coolidge tube, what each one controls on the spectrum, and why the 1913 hot-cathode design made the beam reproducible where the gas tube was not.',
          solution: [
            'Sol. Split the dials, their spectral jobs, and the reproducibility argument.',
            'Take dial one — the filament current: it sets the filament temperature, thermionic emission fixes the electron supply, and through I ∝ Z·i·V² it controls INTENSITY (photons per second) at unchanged photon energies.',
            'Now, dial two — the anode voltage: it sets each electron\'s budget eV, and through λₘᵢₙ = hc/eV it controls HARDNESS — which wavelengths exist at all (87 kV → λₘᵢₙ = 14.25 pm).',
            'Now, the reproducibility: the gas tube\'s electron supply came from residual gas whose pressure drifted and hardened as it ran, chaining intensity to hardness; Coolidge\'s filament supplies electrons by temperature alone, in a hard vacuum, so both dials are set electrically and hold steady.',
            'Hence two independent, electrically-set dials — current for the census, voltage for the wall — is the 1913 revolution.',
          ],
          answer: 'filament current → intensity (I ∝ Z·i·V²); anode voltage → hardness (λₘᵢₙ = hc/eV); thermionic emission in a vacuum made both reproducible',
        },
        {
          q: 'Name four working parts of a Coolidge tube and give each one\'s job in one sentence.',
          solution: [
            'Sol. Split the parts along the electron\'s journey, out to the beam.',
            'Take the filament (hot cathode): heated white-hot, it boils off the electrons by thermionic emission — the tube\'s electron supply.',
            'Now, the focusing cup: the trough behind the filament at cathode potential squeezes the emitted cloud into a converging beam aimed at one small target patch.',
            'Now, the rotating anode: the spinning tungsten disc absorbs the beam on a small focal spot and carries the heat (8643.99 W at the workhorse setting) away along the moving track.',
            'And the beryllium window: the low-Z exit through which the useful beam leaves the envelope without the soft end being eaten by ordinary glass.',
            'Hence supply, focus, stop-and-cool, exit — four parts, one beam.',
          ],
          answer: 'filament = electron supply; focusing cup = beam shaping; rotating anode = stop + heat spread; beryllium window = soft-transmitting exit',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute the Duane-Hunt wavelength of an 87 kV tube and state the energy of the hardest photon it can emit.',
          solution: [
            'Sol. Split the one-division read from the energy identity.',
            'Take the engine from lesson 4.2: λₘᵢₙ(pm) = 1239.842/V(kV) = 1239.842/87 = 14.25 pm.',
            'Now, the energy face: the cliff photon carries one electron\'s whole budget, E = eV = 87 keV — the identity E(keV) = V(kV).',
            'Check the pair: 1239.842/14.25 pm = 87.0 keV — the division closes on itself.',
            'Hence λₘᵢₙ = 14.25 pm and no photon of the 87 kV beam carries more than 87 keV.',
          ],
          answer: 'λₘᵢₙ = 14.25 pm; hardest photon 87 keV',
        },
        {
          q: 'exam-style — A quality-control sheet lists two tubes: one at 87 kV, one at 100 kV. Compute both hardness floors and state which beam is harder, and by what spectral evidence.',
          solution: [
            'Sol. Split the two divisions and compare the walls.',
            'Take the 87 kV floor: λₘᵢₙ = 1239.842/87 = 14.25 pm.',
            'Now, the 100 kV floor: λₘᵢₙ = 1239.842/100 = 12.40 pm.',
            'Check the comparison: 12.40 pm < 14.25 pm — the 100 kV wall sits further toward short wavelengths, so the 100 kV beam is harder; its photons may carry up to 100 keV against 87 keV.',
            'Hence 14.25 pm versus 12.40 pm: hardness is read off the wall position, and the extra 13 kV bought 1.85 pm of reach.',
          ],
          answer: '87 kV → 14.25 pm; 100 kV → 12.40 pm; the 100 kV beam is harder',
        },
        {
          q: 'An operator doubles the filament current of an 87 kV tube and holds the voltage fixed. State the new λₘᵢₙ, and what happens to the photon emission rate and the beam power.',
          solution: [
            'Sol. Split the wall question from the census questions.',
            'Take the wall: λₘᵢₙ = hc/eV depends on the voltage only, so it stays at 14.25 pm — doubled filament current cannot move it.',
            'Now, the census: the tube current i doubles, so the photon rate doubles at every wavelength (I ∝ Z·i·V² at fixed V).',
            'Now, the beam power: P = iV doubles with the current — 8700 W → 17400 W at the same 87 kV.',
            'Check the ledger logic: the heat column doubles too — which is why duty cycles, not just dials, limit real machines.',
            'Hence λₘᵢₙ = 14.25 pm unchanged; photon rate and beam power both double.',
          ],
          answer: 'λₘᵢₙ stays 14.25 pm; photon rate doubles; beam power doubles to 17400 W',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — Run the full power ledger of the workhorse setting: 87 kV × 100 mA on a tungsten target (f = 0.006438). Compute the beam power, the X-ray power and the heat power.',
          solution: [
            'Sol. Split the ledger into its three lines.',
            'Take the beam power: P = iV = 0.100 A × 87000 V = 8700 W.',
            'Now, the X-ray line: P_X = f × P = 0.006438 × 8700 = 56.011 W.',
            'Now, the heat line: P_heat = 8700 − 56.011 = 8643.99 W.',
            'Check the fractions: 56.011/8700 = 0.006438 = f, and 8643.99/8700 = 0.9936 — the split is the efficiency read twice.',
            'Hence 8700 W in, 56 W of X-rays out, 8643.99 W of heat for the anode to drink.',
          ],
          answer: 'beam 8700 W → X-rays 56.011 W + heat 8643.99 W (f = 0.006438)',
          figures: [{ svg: m4ESolLedger(), caption: 'The ledger audit for THIS solution: the 8700 W beam bar and its 56 W sliver against the 8643.99 W heat column.' }],
        },
        {
          q: 'exam-style — A dental-scale tube runs 60 kV × 5 mA on tungsten. Compute the beam power, the efficiency, the X-ray power and the heat power.',
          solution: [
            'Sol. Split the ledger the same three-line way.',
            'Take the beam power: P = iV = 0.005 × 60000 = 300 W.',
            'Now, the efficiency: f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 60000 = 0.00444.',
            'Now, the split: X-ray power = 300 × 0.00444 = 1.332 W; heat = 300 − 1.332 = 298.668 W.',
            'Check against the workhorse: f fell from 0.006438 to 0.00444 because the efficiency law carries V — softer beam, smaller fraction.',
            'Hence 300 W → 1.33 W of X-rays + 298.67 W of heat — the 0.44% conversion of a softer setting.',
          ],
          answer: 'beam 300 W → X-rays 1.33 W + heat 298.67 W (f = 0.00444)',
        },
        {
          q: 'A filtered beam delivers 2.25 W of X-ray power with a mean photon energy of 50 keV. Compute the photon emission rate in photons per second.',
          solution: [
            'Sol. Split the per-photon energy from the rate division.',
            'Take one photon\'s energy in joules: 50 keV = 5.0000×10⁴ × 1.602176634×10⁻¹⁹ = 8.0109×10⁻¹⁵ J.',
            'Now, divide the power by the per-photon energy: rate = 2.25/8.0109×10⁻¹⁵ = 2.8087×10¹⁴ photons per second.',
            'Check the scale: 2.8087×10¹⁴ × 8.0109×10⁻¹⁵ J = 2.25 W — the census closes on the power.',
            'Hence 2.8087×10¹⁴ photons s⁻¹ — watts of X-rays are torrents of quanta, never single particles.',
          ],
          answer: '2.8087×10¹⁴ photons per second (2.25 W at a 50 keV mean)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — A rotating anode has a 15 cm focal-track diameter. Compute the focal-track speed at 3000 rpm and at 9000 rpm, and state the factor between them.',
          solution: [
            'Sol. Split the two speeds from their common geometry.',
            'Take the rev rates: 3000 rpm = 50 rev s⁻¹ and 9000 rpm = 150 rev s⁻¹.',
            'Now, the track circumference: π × 0.15 m = 0.4712 m.',
            'Now, the speeds: v = 0.4712 × 50 = 23.56 m s⁻¹ at 3000 rpm, and 0.4712 × 150 = 70.69 m s⁻¹ at 9000 rpm.',
            'Check the factor: 70.69/23.56 = 3.000 exactly — speed scales with rev rate at fixed track.',
            'Hence 23.56 m s⁻¹ and 70.69 m s⁻¹ — a factor of 3, highway speed to racecar speed on a fist-sized disc.',
          ],
          answer: '23.56 m s⁻¹ at 3000 rpm; 70.69 m s⁻¹ at 9000 rpm — factor exactly 3',
          figures: [{ svg: m4ESolTrack(), caption: 'The track-speed read for THIS solution: the 15 cm rim at 50 and 150 revolutions per second.' }],
        },
        {
          q: 'exam-style — Cu Kα light (λ = 0.15406 nm) strikes NaCl atomic planes (d = 0.282 nm). Compute the first-order Bragg angle.',
          solution: [
            'Sol. Split the sine read from the inversion.',
            'Take Bragg\'s condition at n = 1: 2d·sinθ = λ, so sinθ = λ/2d = 0.15406/(2 × 0.282) = 0.2732.',
            'Now, invert: θ₁ = arcsin(0.2732) = 15.85°.',
            'Check the denominator: 2d = 0.564 nm — forgetting the factor of 2 is the classic slip and would give 32.2°, a wrong first-order angle.',
            'Hence θ₁ = 15.85° — the crystal turns the 0.15406 nm wavelength into an angle a goniometer reads.',
          ],
          answer: 'θ₁ = 15.85° (sinθ = 0.2732 = λ/2d)',
        },
        {
          q: 'exam-style — On the same NaCl crystal and the same Cu Kα line, compute the second-order Bragg angle, and verify the sine ratio between the two orders.',
          solution: [
            'Sol. Split the order-two sine from the angle inversion.',
            'Take the second order: 2d·sinθ = 2λ, so sinθ₂ = 2 × 0.15406/0.564 = 0.5463.',
            'Now, invert: θ₂ = arcsin(0.5463) = 33.12°.',
            'Check the ratio honestly: sinθ₂/sinθ₁ = 0.5463/0.2732 = 2.000 exactly, while θ₂/θ₁ = 33.12/15.85 = 2.09 — orders double the sine, not the angle.',
            'Hence θ₂ = 33.12°, with the sine doubling certified and the angle doubling explicitly refuted.',
          ],
          answer: 'θ₂ = 33.12° (sinθ₂ = 0.5463 = 2 × sinθ₁; the angles do NOT double)',
          figures: [{ svg: m4ESolBragg(), caption: 'The Bragg ladder for THIS solution: both orders read off the sine axis at 0.273 and 0.546.' }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — A crystallographer switches the source from Cu Kα (0.15406 nm) to Mo Kα (0.07107 nm) on the same NaCl crystal (d = 0.282 nm). Compute the first-order Bragg angle and state why it fell.',
          solution: [
            'Sol. Split the new sine read from the comparison.',
            'Take the new sine: sinθ = λ/2d = 0.07107/0.564 = 0.126.',
            'Now, invert: θ = arcsin(0.126) = 7.24°.',
            'Now, the comparison: the wavelength more than halved (0.07107 vs 0.15406 nm), so the angle fell from 15.85° to 7.24° — shorter λ hugs the planes at smaller glancing angles.',
            'Check the law\'s shape: sinθ ∝ λ at fixed d and n — the halving law of lesson 4.2 reappearing as geometry.',
            'Hence θ = 7.24° for Mo Kα — the same crystal, a harder line, half the angle.',
          ],
          answer: 'θ = 7.24° (sinθ = 0.126 = 0.07107/0.564); the angle fell because λ halved',
        },
        {
          q: 'A 15 keV photon travels in an 87 kV beam toward the aluminium filter plate. Compute its wavelength, and state what the filter does to it and to the Duane-Hunt wall.',
          solution: [
            'Sol. Split the wavelength read from the filtration verdict.',
            'Take the one-division engine: λ = 1239.842/15 = 82.66 pm.',
            'Now, the verdict on the photon: soft photons are absorbed first — the filter plate removes most 82.66 pm photons before they reach anything downstream.',
            'Now, the wall: λₘᵢₙ = hc/eV = 1239.842/87 = 14.25 pm is an emission-side fact, and absorption cannot touch it — the wall stays at 14.25 pm.',
            'Check the roles: the tube makes photons (voltage sets the ceiling); the filter only deletes survivors — emission and absorption never swap jobs.',
            'Hence 82.66 pm, filtered out first, while the 14.25 pm wall stands untouched.',
          ],
          answer: 'λ = 82.66 pm — absorbed first by the filter; λₘᵢₙ = 14.25 pm unmoved',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research argument: a static anode at the workhorse setting must survive 8643.99 W concentrated on a millimetre-scale spot. Explain why the rotating anode beats this heat wall, using the track speeds and the factor between the two speed settings, and state what limits the design in the end.',
          solution: [
            'Sol. Split the static failure from the rotating remedy and the residual limit.',
            'Take the static problem: 8643.99 W into one small patch melts tungsten locally — the tube\'s power is limited by the patch, not by the target\'s total size.',
            'Now, the remedy: spin the disc and the focal spot sweeps a 15 cm track — at 3000 rpm the spot moves at 23.56 m s⁻¹, so each patch drinks the beam for one instant per lap and cools for the rest of the revolution.',
            'Now, push the rev rate: at 9000 rpm the track runs 70.69 m s⁻¹ — three times the speed, three times the fresh tungsten fed under the beam per second, which is how CT-scale (100 kW class) tubes survive.',
            'Check the scaling: heat per patch falls as the track speed rises — the factor of 3 between the speeds is the design\'s cooling factor of 3.',
            'And the residual limit: rotation only spreads the heat, never deletes it — the 8643.99 W still lands somewhere every instant, so bearings, oil bath and duty cycles finally cap the machine.',
            'Hence the rotating anode converts a melting problem into a heat-transport problem — 23.56 to 70.69 m s⁻¹ of running room — with thermal storage and drainage as the final cap.',
          ],
          answer: 'rotation spreads 8643.99 W around the track (23.56 → 70.69 m s⁻¹, a cooling factor of 3); heat storage/drainage finally caps the design',
        },
        {
          q: 'Research argument: filtration is called "dose paid for image". Defend the phrase quantitatively and structurally: what the aluminium plate removes (with one wavelength), what it preserves, what it cannot change, and why the patient still receives dose from what survives.',
          solution: [
            'Sol. Split the removal, the preservation, the immovable wall, and the residual dose.',
            'Take the removal: soft photons are eaten first — a 15 keV photon rides at λ = 1239.842/15 = 82.66 pm, and the plate absorbs most of that class; they deposit energy superficially while adding little image signal.',
            'Now, the preservation: the hard end passes essentially untouched — the image-forming, tissue-penetrating photons survive with their energies intact.',
            'Now, the immovable part: λₘᵢₙ = hc/eV = 14.25 pm at 87 kV is set by the tube voltage alone; a filter deletes photons but cannot move the emission wall or manufacture any photon.',
            'Now, the residual dose: what survives still carries power (watts of it — 2.25 W is 2.8087×10¹⁴ photons s⁻¹), and every photon that interacts in the patient deposits some of its energy — dose is paid by the beam that makes the image.',
            'Hence "dose paid for image": filtration deletes the dose-only soft end (82.66 pm class first), keeps the image end, moves nothing at the wall — and the surviving hard beam still pays its dose.',
          ],
          answer: 'the filter deletes the 82.66 pm soft class, preserves the hard end, leaves λₘᵢₙ = 14.25 pm fixed; the surviving beam still deposits dose where it images',
        },
      ] },
    ] },
  ],
}

/* ==================================================================
/**
 * SEAT F — lesson 4.6 "X Rays and the Ordering of the Elements"
 * (id mod-ordering-elements, export lessonMod4F). EXAM-GAP LANE RUN 52,
 * modern-physics ch.4, part file for the orchestrator to assemble into
 * ch-04.ts. STAGED in passes (helpers + figure builders first, then prose,
 * then quiz + exercises) per the v9.1 save-often law.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (147/147 GREEN, run BEFORE any prose — S0/S3/S6 plus
 * the seat-F derived section S6F): the Moseley slope a = sqrt(0.75 x
 * R_inf.c) = 4.967272e7 in units of Hz^(1/2); the model register
 * (sigma = 1): Cu Z = 29 -> sqrt-nu = a.28 = 1.39083616e9, nu =
 * 1.934478e18 Hz, lambda = 0.154977 nm, E = 8.000148 keV vs measured
 * 0.15406 nm / 8.0478 keV (dev +0.6%); Mo Z = 42 -> model 0.072279 nm vs
 * measured 0.07107 nm / 17.445363 keV (dev +1.7%); Ag model 0.057421 vs
 * measured 0.05608 nm / 22.108452 keV (dev +2.4%); Fe model 0.194404 vs
 * measured 0.193604 nm (dev +0.4%); W model 0.022800 vs measured
 * 0.020901 nm / 59.3184 keV (dev +9.09%, the honest high-Z drift —
 * relativity plus screening); the back-solved screenings from measured
 * lambda: Cu Z-sigma = 28.083292 -> sigma = 0.917, Mo Z-sigma = 41.347480
 * -> sigma = 0.653; the gap predictions: Tc Z = 43 lambda model
 * 0.068879 nm (E model 18.0003 keV; measured ~18.4 keV = 0.0673827 nm,
 * dev +2.2%), Hf Z = 72 lambda model 0.024103 nm (E model 51.4393 keV;
 * measured ~54.6 keV), Re Z = 75 lambda model 0.022188 nm (E model
 * 55.8790 keV); W K-beta 67.244 keV with K-beta/K-alpha = 1.133643;
 * W L-alpha model 0.147921 nm (sigma_L = 7.4) vs measured 0.14764 nm;
 * the XRF fingerprint energies Cu 8.05, Mo 17.48, Ag 22.16, W 59.32 keV;
 * ~40 elements measured; Ar Z = 18, Co Z = 27; Gallipoli 1915, Moseley
 * age 27; hafnium 1923 (Coster and de Hevesy, Bohr's Copenhagen lab).
 *
 * Quiz key [1,0,2,2,4] (probed FREE against the live shipped library by
 * the engine, pairwise Hamming >= 3 book-wide). Exercises 15 questions,
 * sets L1:2 L2:3 L3:3 L4:3 L5:2 L6:2, every solution a steps-array
 * (Cengage chain, 'Sol.' lead, connective-led moves, answer terminal).
 *
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the Moseley-1913 / hyperphysics ground is absorbed and named, never
 * copied (sources: codata-2018, moseley-1913, hyperphysics-moseley).
 */

/* ------------------------------------------------------------------ */
/* seat F palette + font (the run-52 vivid warm set — no blue/indigo,  */
/* no retired hexes; every hex from the BOOK_FORMAT vivid table)       */
/* ------------------------------------------------------------------ */
const m4Fpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / wrong-order verdict
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m4Ffont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Fr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4F SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212; powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Fsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Ftxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Fpal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Fpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Fr(x)}" y="${m4Fr(y)}" font-family="${m4Ffont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Fline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Fpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Fr(x1)}" y1="${m4Fr(y1)}" x2="${m4Fr(x2)}" y2="${m4Fr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Fdot = (x: number, y: number, color = m4Fpal.ink, r = 3.5): string =>
  `<circle cx="${m4Fr(x)}" cy="${m4Fr(y)}" r="${r}" fill="${color}"/>`

const m4Fcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Fr(cx)}" cy="${m4Fr(cy)}" r="${m4Fr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Frect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${m4Fr(x)}" y="${m4Fr(y)}" width="${m4Fr(w)}" height="${m4Fr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const m4Fpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Farrow = (x1: number, y1: number, x2: number, y2: number, color = m4Fpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Fline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Fr(x2)},${m4Fr(y2)} ${m4Fr(bx + px * 4.5)},${m4Fr(by + py * 4.5)} ${m4Fr(bx - px * 4.5)},${m4Fr(by - py * 4.5)}" fill="${color}"/>`
}

/* a narrow spike on a spectrum baseline (the peak shape of a K-alpha line) */
const m4Fspike = (x: number, baseY: number, topY: number, fill: string): string =>
  `<polygon points="${m4Fr(x - 11)},${m4Fr(baseY)} ${m4Fr(x - 3)},${m4Fr(baseY - (baseY - topY) * 0.45)} ${m4Fr(x)},${m4Fr(topY)} ${m4Fr(x + 3)},${m4Fr(baseY - (baseY - topY) * 0.45)} ${m4Fr(x + 11)},${m4Fr(baseY)}" fill="${fill}"/>`

/* the pinned Moseley slope (Hz^1/2 units): sqrt(nu) = a x (Z - sigma)   */
const m4Fa = 4.967272e7

/* ------------------------------------------------------------------ */
/* m4F body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the Moseley plot: sqrt-nu vs Z, gaps ringed */
const m4FFig1 = (): string => {
  const p: string[] = []
  const x0 = 92, x1 = 660, yTop = 52, yBase = 380
  const xz = (z: number): number => x0 + ((z - 18) * (x1 - x0)) / 62
  const yv = (v: number): number => yBase - (v / 4.2e9) * (yBase - yTop)
  // frame + axes
  p.push(m4Fline(x0, yTop - 4, x0, yBase, m4Fpal.green, 2.2))
  p.push(m4Fline(x0, yBase, x1 + 14, yBase, m4Fpal.green, 2.2))
  // x ticks Z = 20..80
  for (let z = 20; z <= 80; z += 10) {
    p.push(m4Fline(xz(z), yBase, xz(z), yBase + 7, m4Fpal.amber, 1.6))
    p.push(m4Ftxt(xz(z), yBase + 22, String(z), 10.5, m4Fpal.teal))
  }
  // y ticks 1..4 x 10^9
  for (let k = 1; k <= 4; k++) {
    const y = yv(k * 1e9)
    p.push(m4Fline(x0 - 7, y, x0, y, m4Fpal.amber, 1.6))
    p.push(m4Ftxt(x0 - 13, y + 4, String(k), 10.5, m4Fpal.teal, 'end'))
  }
  p.push(m4Ftxt(x0 - 13, yv(4e9) - 10, '×10⁹', 10.5, m4Fpal.teal, 'end'))
  // the model straight line sqrt-nu = a(Z-1), Z = 20..80
  p.push(m4Fpoly(
    [`${m4Fr(xz(20))},${m4Fr(yv(m4Fa * 19))}`, `${m4Fr(xz(80))},${m4Fr(yv(m4Fa * 79))}`],
    m4Fpal.green, 2.6,
  ))
  // measured points on the line (model values, engine-pinned products)
  const pts: Array<[number, number, string, string]> = [
    [29, m4Fa * 28, 'Cu (29)', 'end'],
    [42, m4Fa * 41, 'Mo (42)', 'middle'],
    [47, m4Fa * 46, 'Ag (47)', 'middle'],
    [74, m4Fa * 73, 'W (74)', 'end'],
  ]
  for (const [z, v, label, anchor] of pts) {
    p.push(m4Fdot(xz(z), yv(v), m4Fpal.orange, 5.5))
    const above = anchor === 'end' || z === 47
    p.push(m4Ftxt(xz(z) + (anchor === 'end' ? -10 : 0), yv(v) + (above ? -12 : 20), label, 10.5, m4Fpal.tealInk, anchor, '700'))
  }
  // the four gaps ringed, labels led out to the right margin
  const rings: Array<[number, number, string, number]> = [
    [43, m4Fa * 42, 'hole at Z = 43 — technetium', 220],
    [61, m4Fa * 60, 'hole at Z = 61 — promethium', 150],
    [72, m4Fa * 71, 'hole at Z = 72 — hafnium', 110],
    [75, m4Fa * 74, 'hole at Z = 75 — rhenium', 86],
  ]
  for (const [z, v, label, ly] of rings) {
    p.push(m4Fcircle(xz(z), yv(v), 13, m4Fpal.teal, 2, m4Fpal.panel, '5 4'))
    p.push(m4Fline(xz(z) + 13, yv(v), 668, ly + 4, m4Fpal.grid, 1.4, '3 4'))
    p.push(m4Ftxt(672, ly, label, 10.5, m4Fpal.tealInk, 'start', '700'))
  }
  // titles + axis labels
  p.push(m4Ftxt(376, 22, 'THE MOSELEY PLOT: √ν AGAINST Z', 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(376, 39, 'one straight line through the K-alpha frequencies of ~40 elements — √ν = a(Z−1)', 11, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(376, yBase + 44, 'atomic number Z →', 11.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(`<text transform="rotate(-90 44 216)" x="44" y="216" font-family="${m4Ffont}" font-size="11.5" fill="${m4Fpal.tealInk}" text-anchor="middle" font-weight="700">√ν (10⁹ √Hz) →</text>`)
  return m4Fsvg(860, 430, 'The Moseley plot: the square root of the K-alpha frequency rises as one straight line with atomic number Z from 18 to 80, with measured points for copper, molybdenum, silver and tungsten on the line and dashed rings at the four gaps Z = 43, 61, 72 and 75', p)
}

/* body figure 2 — the two pair-swaps the Z order fixed */
const m4FFig2 = (): string => {
  const p: string[] = []
  p.push(m4Ftxt(430, 22, 'THE TWO PAIR-SWAPS THE LINE FIXED', 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, 40, 'strict atomic-weight order inverts each pair; the Z rungs restore it', 11, m4Fpal.teal, 'middle'))
  // row 1: argon / potassium
  p.push(m4Frect(70, 56, 250, 64, m4Fpal.panel, m4Fpal.green, 2))
  p.push(m4Ftxt(195, 84, 'ARGON', 14, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(195, 106, 'Z = 18 — the lower rung', 11, m4Fpal.mid, 'middle'))
  p.push(m4Frect(540, 56, 250, 64, m4Fpal.panel, m4Fpal.green, 2))
  p.push(m4Ftxt(665, 84, 'POTASSIUM', 14, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(665, 106, 'Z = 19 — the next rung up', 11, m4Fpal.mid, 'middle'))
  p.push(m4Farrow(330, 88, 530, 88, m4Fpal.green, 2.6))
  p.push(m4Ftxt(430, 78, 'Z order: 18 → 19', 11, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Farrow(530, 140, 330, 140, m4Fpal.red, 1.8, '6 5'))
  p.push(m4Ftxt(430, 156, 'the weight scale would put potassium first — the lines refuse', 10.5, m4Fpal.red, 'middle'))
  // row 2: cobalt / nickel
  p.push(m4Frect(70, 176, 250, 64, m4Fpal.panel2, m4Fpal.green, 2))
  p.push(m4Ftxt(195, 204, 'COBALT', 14, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Ftxt(195, 226, 'Z = 27 — the lower rung', 11, m4Fpal.mid, 'middle'))
  p.push(m4Frect(540, 176, 250, 64, m4Fpal.panel2, m4Fpal.green, 2))
  p.push(m4Ftxt(665, 204, 'NICKEL', 14, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Ftxt(665, 226, 'Z = 28 — the next rung up', 11, m4Fpal.mid, 'middle'))
  p.push(m4Farrow(330, 208, 530, 208, m4Fpal.green, 2.6))
  p.push(m4Ftxt(430, 198, 'Z order: 27 → 28', 11, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Farrow(530, 258, 330, 258, m4Fpal.red, 1.8, '6 5'))
  p.push(m4Ftxt(430, 274, 'the weight scale would put nickel first — the lines refuse', 10.5, m4Fpal.red, 'middle'))
  p.push(m4Ftxt(430, 306, 'the rungs are Z, not weight — both inversions dissolve', 12, m4Fpal.greenInk, 'middle', '700'))
  return m4Fsvg(860, 320, 'The two pair-swaps: argon at Z = 18 sorts before potassium at Z = 19 and cobalt at Z = 27 before nickel at Z = 28 although the atomic-weight scale would invert each pair, with the weight-order arrows refused in red', p)
}

/* body figure 3 — the prediction ledger: hole → predicted wavelength → discovery */
const m4FFig3 = (): string => {
  const p: string[] = []
  p.push(m4Ftxt(430, 22, "FROM HOLE TO ELEMENT: THE LINE'S PREDICTIONS", 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, 40, 'each gap carried a predicted K-alpha wavelength — the discoveries paid it back', 11, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(150, 62, 'the hole', 10.5, m4Fpal.teal, 'middle', '700'))
  p.push(m4Ftxt(430, 62, 'the prediction', 10.5, m4Fpal.teal, 'middle', '700'))
  p.push(m4Ftxt(712, 62, 'the payoff', 10.5, m4Fpal.teal, 'middle', '700'))
  const rows: Array<{ y: number; hole: string; mid: string; pay: string; hot: boolean }> = [
    { y: 84, hole: 'hole at Z = 43', mid: 'λ(Kα) = 0.0689 nm', pay: 'technetium — 1937, artificial', hot: true },
    { y: 138, hole: 'hole at Z = 72', mid: 'λ(Kα) = 0.0241 nm', pay: 'hafnium — 1923, Copenhagen', hot: true },
    { y: 192, hole: 'hole at Z = 75', mid: 'λ(Kα) = 0.0222 nm', pay: 'rhenium — 1925', hot: true },
    { y: 246, hole: 'hole at Z = 61', mid: 'kept its secret longest', pay: 'promethium — reactor era', hot: false },
  ]
  for (const r of rows) {
    p.push(m4Frect(40, r.y, 220, 32, m4Fpal.panel, m4Fpal.sep, 1.8))
    p.push(m4Ftxt(150, r.y + 21, r.hole, 11.5, r.hot ? m4Fpal.amber : m4Fpal.amber, 'middle', '700'))
    p.push(m4Farrow(264, r.y + 16, 300, r.y + 16, m4Fpal.amber, 2))
    p.push(m4Frect(302, r.y, 258, 32, m4Fpal.panel2, m4Fpal.sep, 1.8))
    p.push(m4Ftxt(431, r.y + 21, r.mid, 11.5, m4Fpal.tealInk, 'middle', '700'))
    p.push(m4Farrow(564, r.y + 16, 600, r.y + 16, r.hot ? m4Fpal.orange : m4Fpal.mid, 2))
    p.push(m4Frect(602, r.y, 222, 32, r.hot ? m4Fpal.panel : m4Fpal.paper, r.hot ? m4Fpal.orange : m4Fpal.grid, 1.8))
    p.push(m4Ftxt(713, r.y + 21, r.pay, 10.5, r.hot ? m4Fpal.orange : m4Fpal.mid, 'middle', '700'))
  }
  p.push(m4Ftxt(430, 312, 'four holes, four payoffs — the line sold the periodic table its missing elements', 11, m4Fpal.mid, 'middle'))
  return m4Fsvg(860, 330, 'The prediction ledger: the holes at Z = 43, 72, 75 and 61 carried predicted K-alpha wavelengths 0.0689, 0.0241 and 0.0222 nanometres, paid off as technetium 1937, hafnium 1923, rhenium 1925 and promethium in the reactor era', p)
}

/* body figure 4 — the XRF fingerprint spectrum */
const m4FFig4 = (): string => {
  const p: string[] = []
  const x0 = 70, baseY = 280, x1 = 800
  const xe = (E: number): number => x0 + E * 10.3
  p.push(m4Ftxt(430, 22, 'THE XRF FINGERPRINT: FOUR K-ALPHA ENERGIES', 13, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(430, 40, 'excite any sample with X rays — the K-alpha energies come back naming the elements', 11, m4Fpal.teal, 'middle'))
  // axes
  p.push(m4Fline(x0, 60, x0, baseY, m4Fpal.green, 2.2))
  p.push(m4Fline(x0, baseY, x1, baseY, m4Fpal.green, 2.2))
  for (let E = 0; E <= 70; E += 10) {
    p.push(m4Fline(xe(E), baseY, xe(E), baseY + 7, m4Fpal.amber, 1.6))
    p.push(m4Ftxt(xe(E), baseY + 22, String(E), 10.5, m4Fpal.teal))
  }
  // the four fingerprint spikes
  p.push(m4Fspike(xe(8.05), baseY, 138, m4Fpal.orange))
  p.push(m4Fspike(xe(17.48), baseY, 92, m4Fpal.orange))
  p.push(m4Fspike(xe(22.16), baseY, 128, m4Fpal.orange))
  p.push(m4Fspike(xe(59.32), baseY, 152, m4Fpal.orange))
  p.push(m4Ftxt(xe(8.05), 126, 'Cu Kα — 8.05 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(xe(17.48), 80, 'Mo Kα — 17.48 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(xe(22.16), 116, 'Ag Kα — 22.16 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(xe(59.32), 140, 'W Kα — 59.32 keV', 10.5, m4Fpal.greenInk, 'middle', '700'))
  p.push(m4Ftxt(780, baseY + 36, 'photon energy (keV) →', 11.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(`<text transform="rotate(-90 36 170)" x="36" y="170" font-family="${m4Ffont}" font-size="11.5" fill="${m4Fpal.tealInk}" text-anchor="middle" font-weight="700">intensity →</text>`)
  p.push(m4Ftxt(430, 322, 'the energies name the elements — the fingerprint reads out of the same straight line Moseley drew', 10.5, m4Fpal.mid, 'middle'))
  return m4Fsvg(860, 330, 'The X-ray fluorescence fingerprint: four K-alpha spikes at 8.05 kilo-electron-volts for copper, 17.48 for molybdenum, 22.16 for silver and 59.32 for tungsten on an energy axis from 0 to 70 kilo-electron-volts', p)
}

/* ------------------------------------------------------------------ */
/* m4F solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the Z = 43 gap read on the line */
const m4FSolTc = (): string => {
  const p: string[] = []
  p.push(m4Fpoly([['60,128'], ['390,104']].map(s => s.join(',').replace(',', ',')), m4Fpal.green, 2.4))
  p.push(m4Fdot(150, 121, m4Fpal.orange, 5))
  p.push(m4Ftxt(150, 145, 'Mo (42)', 10.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Fdot(270, 111, m4Fpal.orange, 5))
  p.push(m4Ftxt(270, 135, 'Ru (44)', 10.5, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Fcircle(210, 116, 14, m4Fpal.teal, 2, m4Fpal.panel, '5 4'))
  p.push(m4Ftxt(210, 84, 'Z = 43 — no line measured here', 11, m4Fpal.orange, 'middle', '700'))
  p.push(m4Ftxt(210, 166, 'the gap the line predicted — and the λ it sold with it', 10, m4Fpal.mid, 'middle'))
  return m4Fsvg(440, 180, 'The Z = 43 gap on the Moseley line: molybdenum at 42 and ruthenium at 44 sit on the straight line while Z = 43 carries a dashed ring with no measured point', p)
}

/* solution figure — the sigma back-solve read on the rung */
const m4FSolSigma = (): string => {
  const p: string[] = []
  p.push(m4Fline(40, 110, 400, 110, m4Fpal.green, 2.2))
  p.push(m4Ftxt(220, 30, 'copper on the Moseley line: Z = 29', 11, m4Fpal.tealInk, 'middle', '700'))
  p.push(m4Fline(180, 102, 180, 118, m4Fpal.mid, 2))
  p.push(m4Ftxt(180, 138, 'Z−σ = 28.000', 10.5, m4Fpal.mid, 'middle', '700'))
  p.push(m4Ftxt(180, 154, 'the σ = 1 model rung', 9.5, m4Fpal.mid, 'middle'))
  p.push(m4Fline(236, 94, 236, 126, m4Fpal.orange, 2.2))
  p.push(m4Ftxt(236, 84, 'Z−σ = 28.083', 10.5, m4Fpal.orange, 'middle', '700'))
  p.push(m4Ftxt(236, 66, 'the measured λ speaks', 9.5, m4Fpal.orange, 'middle'))
  p.push(m4Fline(180, 124, 236, 124, m4Fpal.red, 1.6))
  p.push(m4Fline(180, 119, 180, 129, m4Fpal.red, 1.6))
  p.push(m4Fline(236, 119, 236, 129, m4Fpal.red, 1.6))
  p.push(m4Ftxt(300, 128, 'the offset IS σ = 0.917', 10.5, m4Fpal.red, 'start', '700'))
  return m4Fsvg(440, 180, 'The sigma back-solve for copper: the sigma equals one model rung sits at Z minus sigma = 28.000 while the measured wavelength places the true rung at 28.083, the offset being sigma = 0.917', p)
}

/* solution figure — the XRF identify read */
const m4FSolXRF = (): string => {
  const p: string[] = []
  const xe = (E: number): number => 40 + E * 5.2
  p.push(m4Fline(40, 140, 410, 140, m4Fpal.green, 2))
  p.push(m4Fspike(xe(8.05), 140, 112, m4Fpal.grid))
  p.push(m4Fspike(xe(22.16), 140, 106, m4Fpal.grid))
  p.push(m4Fspike(xe(59.32), 140, 116, m4Fpal.grid))
  p.push(m4Fspike(xe(17.48), 140, 58, m4Fpal.orange))
  p.push(m4Ftxt(xe(8.05), 128, 'Cu', 10, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(xe(22.16), 122, 'Ag', 10, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(xe(59.32), 132, 'W', 10, m4Fpal.teal, 'middle'))
  p.push(m4Ftxt(xe(17.48), 46, '17.48 keV → Mo', 11, m4Fpal.orange, 'middle', '700'))
  p.push(m4Ftxt(400, 158, 'keV →', 10, m4Fpal.teal, 'end'))
  p.push(m4Ftxt(220, 172, 'the tallest line names the culprit', 9.5, m4Fpal.mid, 'middle'))
  return m4Fsvg(440, 180, 'The XRF identify read: faint fingerprint peaks for copper, silver and tungsten with the dominant peak at 17.48 kilo-electron-volts highlighted, identifying molybdenum', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonMod4F: Lesson = {
  id: 'mod-ordering-elements',
  number: '4.6',
  title: 'X Rays and the Ordering of the Elements',
  concepts: [
    "Moseley's law",
    'the Moseley plot',
    'atomic number',
    'the screening constant σ',
    'the K-alpha fingerprint',
    'the predicted elements',
    'X-ray fluorescence',
  ],
  objectives: [
    'state Moseley\'s law √ν = a(Z−σ) with a = 4.96727×10⁷ √Hz and explain how a measured K-alpha wavelength becomes a √ν read',
    'derive the law from the hydrogenic K-alpha model and verify the slope a against the engine register',
    'explain why atomic number, not atomic weight, orders the elements, and apply the correction to the argon–potassium and cobalt–nickel pairs',
    'read the line\'s gaps at Z = 43, 61, 72 and 75 and connect each hole to its predicted K-alpha wavelength and its eventual discovery',
    'back-solve the screening constant σ from a measured K-alpha wavelength for copper and molybdenum',
    'identify elements from XRF fingerprint energies (Cu 8.05, Mo 17.48, Ag 22.16, W 59.32 keV) and name where the σ = 1 model honestly drifts',
  ],
  prerequisites: ['mod-characteristic-lines', 'mod-the-series-census'],
  sources: ['codata-2018', 'moseley-1913', 'hyperphysics-moseley'],
  // STAGED PASS 2 — prose blocks (quiz + exercises land last in pass 3).
  blocks: [
    { kind: 'para', text: "Every lesson of this chapter has leaned on one quiet pairing: that a K-alpha line belongs to its element — copper's at 8.05 keV, molybdenum's at 17.48 keV — and that the pairing is precise enough to build on. Lesson 4.3 explained the lines with a shell model; this lesson harvests them. In 1913 and 1914 a 26-year-old physicist in Rutherford's Manchester laboratory measured the K series of some forty elements, formed one clean combination of the numbers, plotted it against the count of nuclear charges, and found a straight line where chemistry's periodic table had shown bumps, inversions and holes. The law was Moseley's law, the plot was the Moseley plot, and between them they fixed what an element IS: a place in the count of protons." },
    { kind: 'para', text: "The road runs in six stages. First, the Manchester census itself — what was measured, with what instrument, and the plot that came out of it. Second, the straight line derived, not fitted: the hydrogenic model of lesson 4.3, square-rooted, with its slope a = 4.96727×10⁷ √Hz. Third, the two pair-swaps the line corrected — argon before potassium, cobalt before nickel — and why the balance room could never see what X rays see. Fourth, the gaps in the line and the four elements they predicted: technetium, promethium, hafnium, rhenium. Fifth, the honest register — where the straight line bends, and the named causes of the bending. Sixth, the modern harvest: X-ray fluorescence reading element names straight off peak energies, the method Moseley built by hand now running in portable boxes." },

    { kind: 'heading', text: 'Manchester, 1913: a Census of the Elements' },
    { kind: 'para', text: "Henry Moseley came to Manchester after Oxford and joined the laboratory that Rutherford had built around the nucleus. The house business was alpha particles and radioactivity, but the young man asked a different question: the new crystal spectrometer — Bragg's instrument, the one lesson 4.5 previewed — could read X-ray wavelengths to a precision no older method approached, and every element bombarded with electrons prints a K series. So he built a catalogue: element after element, target after target, each one bombarded, each one diffracted, each one printing its K-alpha and K-beta wavelengths on a photographic plate. Some forty elements went into the census, and the work ran through 1913 and into 1914." },
    { kind: 'para', text: "The instrument's job was the wavelength; the arithmetic's job was everything after. From each measured λ the frequency follows at once through ν = c/λ — divide the speed of light by the wavelength and the number that remains belongs to the element, not to the instrument. The K-alpha line is the right line to read: it is the strongest feature of the spectrum, the L→K jump of lesson 4.3's vacancy story, and it sits far from its neighbours, cleanly separated from the K-beta and from the continuum. One number per element, then: the K-alpha frequency ν. The whole art of the next move was choosing what to plot it against." },
    { kind: 'para', text: "The choice of the square root is the model's own hint, borrowed straight from lesson 4.3. There, the hydrogenic vacancy model said the K-alpha energy grows as the square of the effective charge: E(Kα) = 0.75 × 13.6 × (Z−1)² eV, because the electron falling into the K vacancy sees the nuclear charge Z minus about one screen of shielding. If the energy grows quadratically in (Z−1), the frequency does too — so the square root of the frequency must grow LINEARLY. Plot √ν against Z and the model demands a straight line of slope a = √(0.75·R∞·c) = 4.96727×10⁷ in the √hertz units the axis carries. Moseley plotted, and the line was there." },
    { kind: 'figure', caption: 'The Moseley plot: √ν of the K-alpha line against atomic number Z for the whole census — one straight line of slope a = 4.96727×10⁷ √Hz through about forty elements, with the measured points for Cu, Mo, Ag and W riding it and the four gaps ringed at Z = 43, 61, 72 and 75. Every ring is an element nobody had yet seen.', svg: m4FFig1() },
    { kind: 'para', text: "What the eye saw in 1913 was discipline where chemistry had shown noise. Plotted against atomic weight, the K-alpha frequencies wander — the points bend, cluster and occasionally swap places, because the weight scale is not the quantity the atom's inner shells answer to. Plotted against atomic number, the same forty points fall on one line, as straight as any line in physics, with nothing off the curve and nothing between the rungs. The plot below is that discipline drawn whole: the straight ramp, the four flagship points on it, and — the part this lesson chases next — the four places where the census ran out of elements but the line ran on." },
    { kind: 'callout', tone: 'historical', title: 'The man and the moment', text: "Henry Gwyn Jeffreys Moseley, aged 26 during the measurements, working in Rutherford's Manchester laboratory, measured K-series wavelengths for some forty elements in 1913–14 and found the straight law that carries his name. The crystal spectrometer did the reading; the square root did the unveiling. Two years later he was dead at Gallipoli, aged 27 — the census was his monument, and the periodic table has run on Z ever since." },
    { kind: 'terms', items: [
      { term: 'Moseley plot', def: 'The graph of √ν (square root of the K-alpha frequency) against atomic number Z. All elements fall on one straight line of slope a = 4.96727×10⁷ √Hz; the straightness is the discovery.' },
      { term: 'Atomic number', def: 'The count of positive charges on a nucleus — the proton count. The Moseley plot showed that this integer, not the atomic weight, is the quantity the periodic table is indexed by.' },
      { term: 'K-alpha frequency', def: 'The frequency of the L→K transition line, read from the measured wavelength through ν = c/λ. The strongest, cleanest fingerprint each element prints under electron bombardment.' },
      { term: 'The screening constant σ', def: 'The small deduction from Z in Moseley\'s law √ν = a(Z−σ): the nuclear charge as the falling electron actually sees it. About 1 for K-alpha lines — back-solved honestly as 0.917 for Cu and 0.653 for Mo.' },
    ] },
    { kind: 'para', text: "Four properties of the line are worth carrying separately, each with its verified instance:" },
    { kind: 'list', items: [
      'ONE line for ALL elements: Cu at Z = 29, Mo at 42, Ag at 47 and W at 74 ride the same ramp — no per-element constants, one shared slope a.',
      'equal steps in Z make equal steps in √ν: one unit of atomic number lifts √ν by exactly a = 4.96727×10⁷ √Hz, from argon at Z = 18 to the end of the census and beyond.',
      'nothing sits between the rungs: the line is a ladder of integers — a gap means a missing element, never a half-element; the rings at Z = 43, 61, 72 and 75 in the figure are holes, not kinks.',
      'the line runs on past the census: where no element had been measured, the straight edge still points — which is how the empty rungs sold wavelengths before they sold elements.',
    ] },

    { kind: 'heading', text: 'The Straight Line and What It Says' },
    { kind: 'para', text: "The derivation is short because lesson 4.3 already did the heavy work. Its hydrogenic vacancy model said: an L electron falling into a K vacancy makes the Lyman-alpha jump of a hydrogen-like ion whose effective charge is Z−1 — the bare nuclear charge Z, minus about one unit screened by the K electron that is left behind. The model energy is E(Kα) = 0.75 × 13.6 × (Z−1)² eV, with the 13.6 eV the hydrogen ground-state energy 13.605693 eV in three-figure dress. Square-rooting turns that quadratic growth into the linear law the plot displays, and the constants collect into one slope shared by every element in the census." },
    { kind: 'derivation', title: "Moseley's law from the hydrogenic K-alpha model", statement: 'Take the hydrogenic vacancy model of lesson 4.3 — the L→K fall feeling the nuclear charge Z screened by one unit — and turn the model energy into the straight law the Moseley plot displays.', steps: [
      { label: 'Write the model energy', formula: 'E_{K\\alpha} = \\tfrac{3}{4}\\times 13.605693\\,(Z-1)^2\\ \\text{eV}', explanation: 'The falling electron makes the Lyman-alpha jump of a hydrogen-like ion with effective charge Z−1: three-quarters of the Rydberg energy 13.605693 eV, times the square of the effective charge.' },
      { label: 'Convert energy to frequency', formula: 'h\\nu = E_{K\\alpha} \\;\\Rightarrow\\; \\nu = \\tfrac{3}{4} R_{\\infty} c\\,(Z-1)^2', explanation: 'Divide the energy by h: the Rydberg frequency R∞·c = 3.289841960×10¹⁵ Hz carries the conversion, and the frequency grows as the square of Z−1.' },
      { label: 'Square-root both sides', formula: '\\sqrt{\\nu} = \\sqrt{\\tfrac{3}{4} R_{\\infty} c}\\,(Z-1)', explanation: 'The square root turns quadratic growth into the straight line the plot shows — this is why the Moseley plot is drawn in √ν and not in ν, where the same data would bend on a parabola.' },
      { label: 'Evaluate the slope once', formula: 'a = \\sqrt{\\tfrac{3}{4} R_{\\infty} c} = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}', explanation: 'One square root of a pinned constant: 0.75 × 3.289841960×10¹⁵ = 2.4674×10¹⁵, whose square root is 4.96727×10⁷. Every element shares the slope; only the screening σ can differ from 1.' },
    ], result: '√ν = a(Z−σ) with a = 4.96727×10⁷ √Hz and σ ≈ 1 for K-alpha lines — the straight line of the Moseley plot, derived from the vacancy model and not fitted to the data.' },
    { kind: 'equation', latex: '\\sqrt{\\nu} = a\\,(Z-\\sigma), \\qquad a = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}, \\qquad \\sigma \\approx 1', note: "Moseley's law in the plot's own variables: ν is the K-alpha frequency from the measured wavelength, Z the atomic number, a the shared slope, σ the screening constant — about 1 for the K series, drifting honestly to 0.917 at Cu and 0.653 at Mo on the back-solve." },
    { kind: 'example', title: 'Read the Moseley line for copper: √ν, then ν, then the model wavelength, then the honest gap.', steps: [
      'Sol. Split the line read from the honest check.',
      'Take the slope and the rung: a = 4.96727×10⁷ √Hz and copper\'s rung is Z−σ = 29−1 = 28, so √ν = a·28 = 1.3908×10⁹ √Hz.',
      'Now, square the read: ν = (1.3908×10⁹)² = 1.93×10¹⁸ Hz — the engine pins the same product, computed unrounded from R∞·c, at 1.934478×10¹⁸ Hz.',
      'Now, the wavelength face: λ = c/ν = 2.9979×10⁸/1.934478×10¹⁸ = 0.15498 nm on the σ = 1 model — the measured print is 0.15406 nm.',
      'Check the gap: (0.15498−0.15406)/0.15406 = +0.6% — small, real, and the first taste of the σ drift this lesson names openly.',
      'Hence copper reads off the line as √ν = 1.3908×10⁹ √Hz, ν = 1.93×10¹⁸ Hz, λ(model) = 0.15498 nm against 0.15406 nm measured.',
    ], answer: '√ν(Cu) = 1.3908×10⁹ √Hz; ν = 1.93×10¹⁸ Hz; λ(model) = 0.15498 nm vs λ(measured) = 0.15406 nm — one honest +0.6%' },
    { kind: 'para', text: "The deeper claim is in what the line refuses to use. Nowhere in √ν = a(Z−σ) does an atomic weight appear — the straight law of forty elements runs on ONE variable, the charge count, and the plot's straightness is the proof that this one variable is the atom's real serial number. The weight, by contrast, is a bag average: most natural elements are mixtures of isotopes, nuclei that share the proton count but not the neutron count, and the balance room reports their blend as one decimal. A blended quantity cannot be a clean rung; an integer count can. That is the whole argument, and the two pair-swaps of the next section are its receipts." },
    { kind: 'callout', tone: 'insight', title: 'The line reads the nucleus directly', text: "A K-alpha frequency is set by the pull of the nuclear charge on an inner-shell electron — the deepest, most private part of the atom, screened only slightly. So the Moseley plot is a direct instrument reading of Z, element by element, decades before anyone could count protons by other means. The line did not tidy the periodic table; it told the table what it had been about all along — and it did so with the arithmetic of one straight line, checkable by anyone who could divide and square-root." },
    { kind: 'table', caption: 'The honest model register — K-alpha wavelengths on the σ = 1 model against the measured print (engine-pinned; deviations grow with Z, and the last row is the loud one)', head: ['element', 'Z', 'model λ (nm)', 'measured λ (nm)', 'measured Kα (keV)', 'deviation'], rows: [
      ['Fe', '26', '0.194404', '0.193604', '—', '+0.4%'],
      ['Cu', '29', '0.154977', '0.15406', '8.05', '+0.6%'],
      ['Mo', '42', '0.072279', '0.07107', '17.45', '+1.7%'],
      ['Ag', '47', '0.057421', '0.05608', '22.11', '+2.4%'],
      ['W', '74', '0.022800', '0.020901', '59.32', '+9%'],
    ] },
    { kind: 'para', text: "Read the table down its last column and the honesty clause of this chapter writes itself. At iron and copper the σ = 1 model is within a percent — a working ladder. At molybdenum and silver the gap is one to two percent — a ladder with a labelled sag. At tungsten the gap is nine percent — the model is still the right address system, but its wavelengths need a correction that grows with Z. Lesson 4.3 promised that the deviations would be named and not hidden; the register above is that promise kept, and the section after the gap stories comes back to the two causes — relativistic orbits and drifting screening — with the back-solved numbers." },

    { kind: 'heading', text: 'The Corrections: Two Pairs Put Right' },
    { kind: 'para', text: "The weight-ordered table had two famous embarrassments. Argon, a noble gas discovered in 1894, outweighed potassium, the reactive metal behind it in the old ordering — and yet every chemical instinct said argon belongs BEFORE potassium, the inert one closing period three and the alkali metal opening period four. Cobalt and nickel told the same story one period later: the weight scale put nickel first, but their chemistries ran cobalt-then-nickel. Mendeleev's school had papered over both inversions with hand-waving — the pairs simply had to be swapped by fiat, weight be hanged. Moseley's plot dissolved the fiat: argon's K-alpha rung sits below potassium's on the line, cobalt's below nickel's, because Z = 18 < 19 and Z = 27 < 28. The inversions were never chemical mysteries; they were the weight scale's own artefact." },
    { kind: 'figure', caption: 'The two pair-swaps the line fixed: argon (Z = 18) sorts before potassium (Z = 19) and cobalt (Z = 27) before nickel (Z = 28), each against the weight scale\'s contrary vote — refused in red. The rungs are Z, not weight; both inversions dissolve the moment the lines are read.', svg: m4FFig2() },
    { kind: 'para', text: "Why could the X rays see what balances could not? Because the two instruments measure different things. The balance room weighs the whole atom — protons AND neutrons, lumped together, averaged over whatever isotope mixture the sample carries. The K-alpha frequency hears only the nuclear charge an inner electron feels, and that charge is a whole number of protons, identical across every isotope of the element. When the neutron count runs high relative to the proton count, the weight leans one way while Z stands still — and that is exactly the lean that inverted the argon–potassium and cobalt–nickel pairs. The lines could not be fooled because they never listened to neutrons in the first place." },
    { kind: 'list', marker: 'roman', items: [
      'the argon–potassium correction: Z = 18 precedes Z = 19 on the line, so the noble gas closes period three and potassium opens period four — the weight inversion disappears as an artefact.',
      'the cobalt–nickel correction: Z = 27 precedes Z = 28, so the pair takes the order their chemistries always claimed — the second artefact, likewise dissolved.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Weight is not identity', text: "It is tempting to treat atomic weight as the element's serial number because it orders MOST pairs correctly — the exceptions are famous precisely because they are rare. But rare is not none: the two inversions above were enough to show the weight key was borrowing its authority. After Moseley the logic is airtight: identity is the proton count, weight is a mass average over isotopes, and a key that can be inverted by a neutron surplus is not a key at all. Every later confirmation — isotopy, transmutation, the physical count of nuclear charge — landed on Z's side." },

    { kind: 'heading', text: 'The Gaps That Predicted Elements' },
    { kind: 'para', text: "A straight line through the known elements makes a sharper statement than any filled row can: it marks the EMPTY places. On Moseley's plot the census ran unbroken across most of the ramp, but four rungs had no owner — Z = 43, Z = 61, Z = 72 and Z = 75, ringed in the first figure. Each ring is a demand: an element must exist at this rung, its K-alpha wavelength is already computable from the line, and any candidate ore can be tested against that wavelength in an afternoon. Between 1913 and 1937 the rings were cashed one by one, and each payoff strengthened the same message — the line did not file what chemists had found; it predicted what they had not. The prediction ledger below gathers all four on one page: the hole, the wavelength it sold, and the discovery that paid." },
    { kind: 'figure', caption: 'The prediction ledger: each hole on the line, the K-alpha wavelength the model sold for it — 0.0689 nm at Z = 43, 0.0241 nm at Z = 72, 0.0222 nm at Z = 75 — and the discovery that paid: technetium 1937, hafnium 1923, rhenium 1925, promethium in the reactor era.', svg: m4FFig3() },
    { kind: 'para', text: "The Z = 43 ring is the strangest story. Its predicted wavelength — 0.068879 nm on the model, 0.0689 nm as quoted — sits neatly between molybdenum's 0.07107 nm and the rung above, and for years nothing in nature matched it. The element was finally made, not found: in 1937 technetium turned up among the products of cyclotron bombardment, the first ARTIFICIAL element, and its K-alpha energy measured near 18.4 keV — the model's own 18.00 keV face for that wavelength sitting honestly nearby. Technetium's scarcity in nature is its own footnote: the ring had stayed empty for so long because element 43 decays away — what little the Earth once had is long gone." },
    { kind: 'para', text: "The Z = 72 ring went to Copenhagen. Bohr's institute had reasons of its own to care — the new quantum mechanics of 1923 needed element 72 to be a transition metal, not a rare earth, and the Moseley hole said a transition metal was waiting at exactly that rung. In 1923 Dirk Coster and George de Hevesy X-ray-scanned candidate ores in Bohr's Copenhagen laboratory, found the fingerprint that matched the hole, and named the new element hafnium — after Copenhagen's own Latin name. The ring at Z = 75 followed in 1925 with rhenium, and its predicted wavelength 0.022188 nm ≈ 0.0222 nm carried the same high-Z caveat as tungsten's row: the model interpolates, the measured print decides. The last ring, Z = 61, kept its secret longest — promethium was tracked down only decades later among the products of nuclear reactors." },
    { kind: 'table', caption: 'The gap register — each ringed hole, the K-alpha wavelength the model sold for it, and the payoff (promethium\'s λ is left unquoted here; the ring at Z = 61 is part of the story but its number is not in this lesson\'s register)', head: ['the hole', 'the element', 'model λ(Kα) (nm)', 'the payoff'], rows: [
      ['Z = 43', 'technetium', '0.068879', '1937 — the first artificial element'],
      ['Z = 61', 'promethium', '—', 'filled only in the reactor era'],
      ['Z = 72', 'hafnium', '0.024103', '1923 — Coster and de Hevesy, Copenhagen'],
      ['Z = 75', 'rhenium', '0.022188', '1925'],
    ] },
    { kind: 'example', title: 'Run the technetium prediction: the hole at Z = 43, the wavelength it sold, and the energy face the discoverers matched.', steps: [
      'Sol. Split the line read from the payoff.',
      'Take the hole: technetium\'s rung is Z−σ = 43−1 = 42, so the model says √ν = a·42 = 2.0863×10⁹ √Hz and ν = 4.352×10¹⁸ Hz.',
      'Now, the wavelength: λ = c/ν = 2.9979×10⁸/4.352×10¹⁸ = 0.06888 nm — the engine pins the unrounded product at 0.068879 nm, quoted as 0.0689 nm in the register.',
      'Now, the energy face: E = hc/λ = 1239.84/0.068879 = 18.00 keV on the model, and the measured K-alpha sits near 18.4 keV — the familiar model-sits-low bias at the high-Z end, named as always.',
      'Check the neighbourhood: 0.0689 nm falls between molybdenum\'s 0.07107 nm (Z = 42) and the next rung up — exactly where a Z = 43 element must land.',
      'Hence the hole at Z = 43 sold λ = 0.0689 nm ≈ 18.0 keV, and element 43 — technetium, made artificial in 1937 — paid the prediction in full.',
    ], answer: 'λ(Tc Kα, model) = 0.068879 nm ≈ 0.0689 nm, E model 18.00 keV, measured near 18.4 keV — the Z = 43 ring paid off' },
    { kind: 'callout', tone: 'insight', title: 'Prediction is the strongest credit', text: "Filing forty measured elements earns a tidy plot; predicting the wavelength of an element nobody has ever held earns a law. The four rings did exactly that — hafnium in 1923, rhenium in 1925, technetium in 1937, promethium later still — and each payoff converted the Moseley line from a sorting tool into a physical statement about what elements CAN exist. That is the difference between a catalogue and a theory, and it is why the plot's four dashed rings belong in the same conversation as any great prediction of the quantum era." },

    { kind: 'heading', text: 'The Honest Register: Where the Straight Line Bends' },
    { kind: 'para', text: "The law's σ is not a decoration; it is a measurement. Take any element's measured K-alpha wavelength, form √ν = √(c/λ), divide by the slope a, and the quotient IS Z−σ — the rung the element actually occupies on the line. For copper the measured 0.15406 nm gives Z−σ = 28.083292, so σ = 29 − 28.083 = 0.917 — nearly the clean unit the vacancy model guessed. For molybdenum the measured 0.07107 nm gives Z−σ = 41.347480, so σ = 42 − 41.347 = 0.653 — further from the unit. The screening electron is not a fixed curtain of exactly one charge unit; how much it shields depends on Z, on the orbit shapes, and on how the two K electrons and the falling electron arrange their mutual repulsion." },
    { kind: 'para', text: "The same honesty explains the register's loud last row. At tungsten (Z = 74) the σ = 1 model sells 0.022800 nm against 0.020901 nm measured — a nine percent overshoot, and the deviation has grown steadily down the table: +0.4% at iron, +0.6% at copper, +1.7% at molybdenum, +2.4% at silver, +9% at tungsten. Two causes carry the blame, and both are physics rather than scandal. First, the inner orbits of a high-Z atom are fast — a sizeable fraction of light speed — and relativistic corrections shift the levels in ways the non-relativistic vacancy model never heard of. Second, a single fixed σ was always an approximation: the screening charge is shared among electrons whose response changes with Z. The model bends; the bending is named." },
    { kind: 'callout', tone: 'warn', title: 'A ladder, not a last word', text: "Examination papers love Moseley's law in its clean σ = 1 form, and for good reason: it is the fastest address system in atomic physics. But never sell it as exact. The honest statement has three clauses — the line is straight, the slope is a = 4.96727×10⁷ √Hz, and the deviations grow with Z (+0.6% at Cu, +1.7% at Mo, +9% at W) for the two named reasons. An answer that quotes the law without its caveat is half an answer." },
    { kind: 'para', text: "Working physics copes the way the register suggests: the model interpolates, the measured tables decide. Between neighbours of similar Z the σ = 1 law predicts wavelengths to a few percent — splendid for designing a hunt, as Copenhagen's hafnium scan showed. At the high-Z end the model's λ is a starting bid and the measured print is the closing price. This division of labour is not a weakness of Moseley's law; it is the normal posture of every good approximate law in physics, from the Bohr ladder of chapter 3 to the efficiency ledger of lesson 4.1 — the clean form gets you there, the honest register keeps you honest." },

    { kind: 'heading', text: 'X Rays as Element Detective: XRF Today' },
    { kind: 'para', text: "Turn the whole chapter around and the K-alpha line becomes a tool instead of a datum. X-ray fluorescence — XRF — fires X rays (or an electron beam) at a sample, knocks inner-shell electrons out of whatever atoms are there, and watches the vacancies fill: every filled K vacancy ships a K-alpha photon at the element's own fingerprint energy. The spectrometer reads those energies, and the energies name the elements, because the Moseley law behind them is one-to-one. No chemistry is destroyed — the sample is read, not consumed — and the reading needs no reference standard beyond the pinned register itself: 8.05 keV says copper, 17.48 keV says molybdenum, 22.16 keV says silver, 59.32 keV says tungsten. The XRF fingerprint spectrum below draws the four flagship energies on one axis — the whole detective kit in one picture." },
    { kind: 'figure', caption: 'The XRF fingerprint: four K-alpha spikes on the energy axis — Cu at 8.05 keV, Mo at 17.48 keV, Ag at 22.16 keV, W at 59.32 keV. An unknown sample\'s peak energies name its elements directly, the same census Moseley ran by hand now running in a portable box.', svg: m4FFig4() },
    { kind: 'para', text: "The reading method is three steps and a lifetime of practice. Measure the peak energies of the fluoresced spectrum; match each energy against the pinned K-alpha register (the table and the figure above); name the elements, using the K-beta companions as confirmation when the case needs it — tungsten's Kα at 59.32 keV comes with its Kβ at 67.244 keV, ratio 1.1336, a two-line signature harder to fake than any single line. Why inner-shell lines and not visible light? Because chemistry owns the outer electrons — molecular bonds shift visible lines by amounts that blur identity — while the K shell sits so deep inside that its frequencies answer to the nucleus alone. The fingerprint is literally nuclear." },
    { kind: 'list', items: [
      'Cu Kα = 8.05 keV — the copper fingerprint; the model face of lesson 4.3 sells it as 8.0001 keV, the +0.6% honest gap.',
      'Mo Kα = 17.48 keV — the molybdenum fingerprint; measured λ = 0.07107 nm, the line whose neighbourhood ringed technetium.',
      'Ag Kα = 22.16 keV — the silver fingerprint; measured λ = 0.05608 nm, the +2.4% row of the register.',
      'W Kα = 59.32 keV — the tungsten fingerprint, with Kβ = 67.244 keV alongside (ratio 1.1336); the +9% row that names the model\'s honest end.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: where this lesson pays', text: "Expect exam-style items in four shapes: a direct Moseley-law compute (√ν = a(Z−σ) with a = 4.96727×10⁷ √Hz), a σ back-solve from a measured λ (Cu 0.917, Mo 0.653), a statement pair on the argon–potassium and cobalt–nickel corrections, and a fingerprint identification from an XRF energy (17.48 keV → Mo, 59.32 keV → W, with Kβ 67.244 keV as the companion check). The gap predictions are the advanced paper's favourite: know λ = 0.0689 nm for Z = 43, 0.0241 nm for Z = 72 and 0.0222 nm for Z = 75, and the years 1923, 1925 and 1937 attached to hafnium, rhenium and technetium. Every numerical here is exam-style unless stated otherwise; none is from an official paper." },

    { kind: 'heading', text: "Gallipoli 1915 and the Method's Legacy" },
    { kind: 'para', text: "The census had barely stopped growing when the war took its author. Moseley enlisted despite the protests of the men of science who knew precisely what the army would be losing, and in August 1915 he landed at Gallipoli with the British forces; he was killed there on the 10th of that month, aged 27. Rutherford — who had tried to keep him out of the infantry — grieved him as the most talented student the Manchester laboratory had trained, and the verdict has never been overturned: in two years of work the young man had settled the periodic table's architecture, predicted four elements, and armed every later spectroscopist with the cleanest law in atomic physics. What he might have done with the quantum mechanics of the 1920s is one of physics' oldest what-ifs." },
    { kind: 'callout', tone: 'historical', title: 'The method outlives the man', text: "Gallipoli, 1915: the campaign that cost Moseley his life also fixed his legacy in place. The Z-census he began was completed within a decade — hafnium in 1923, rhenium in 1925, and the reactor era filling the rest — and every completion ran on his instrument: measure the K-alpha wavelength, read the rung, name the element. The 27-year-old's two-year method became permanent furniture of physics, chemistry and materials science alike." },
    { kind: 'para', text: "The legacy is easy to list because it is everywhere. Atomic number is now chemistry's own index — the periodic table on every laboratory wall is Moseley's table, ordered by Z. Crystallography grew from the same spectrometer craft: monochromatic K-alpha beams (copper's and molybdenum's above all) became the standard lamps of X-ray diffraction, the technique that read DNA's helix and a century of crystal structures. Materials analysis runs on XRF — mining cores, archaeological bronzes, forensic swabs, art forgeries, all read by the same fingerprint logic. And the deepest legacy is the idea itself: that a physical measurement of the atom's interior can outrank human bookkeeping, and hand the sciences their own dictionary." },
    { kind: 'para', text: "The chapter closes where the census began, with the numbers straight. One slope — a = 4.96727×10⁷ √Hz — through about forty elements; one correction — Z over weight — at two famous pairs; four rings — 43, 61, 72, 75 — sold and paid; one honest register of drift, named and never hidden; and one modern harvest — XRF — that turns the whole apparatus into a hand-held instrument. The X ray began this chapter as a mystery of production and ends it as the element's own signature: the count of protons, read out in photons." },
    { kind: 'terms', items: [
      { term: 'X-ray fluorescence (XRF)', def: 'The technique of reading a sample\'s elements from the K-alpha (and K-beta) photon energies emitted when X rays knock out inner-shell electrons. The fingerprint energies — Cu 8.05, Mo 17.48, Ag 22.16, W 59.32 keV — name the elements one-to-one.' },
      { term: 'Technetium', def: 'Element 43, predicted by the ring on the Moseley line and first made artificially in 1937 — the first man-made element, its K-alpha measured near 18.4 keV against the model\'s 18.00 keV face.' },
      { term: 'Hafnium', def: 'Element 72, found in 1923 by Coster and de Hevesy in Bohr\'s Copenhagen laboratory by X-ray scanning ores for the fingerprint the Z = 72 ring sold — λ(Kα) model 0.024103 nm. Named after Copenhagen itself.' },
      { term: 'The Z-census', def: 'The completed assignment of every integer Z to an element — the programme Moseley\'s straight line launched. The four rings were its last empty rungs, each filled by the method that ringed it.' },
    ] },
    { kind: 'formula', name: "Moseley's law", latex: '\\sqrt{\\nu} = a\\,(Z-\\sigma), \\qquad a = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}', note: 'the K-alpha straight line: ν = c/λ from the measured wavelength, Z the atomic number, σ ≈ 1 the screening constant (back-solved 0.917 at Cu, 0.653 at Mo)' },
    { kind: 'formula', name: 'The slope from the pinned constants', latex: 'a = \\sqrt{\\tfrac{3}{4} R_{\\infty} c} = 4.96727 \\times 10^{7}\\ \\text{Hz}^{1/2}', note: 'one square root: 0.75 × 3.289841960×10¹⁵ Hz = 2.4674×10¹⁵, whose square root is the shared slope of every K-alpha rung' },
    { kind: 'formula', name: 'The K-alpha energy model', latex: 'E_{K\\alpha} = \\tfrac{3}{4} \\times 13.605693\\,(Z-1)^2\\ \\text{eV}', note: 'the vacancy model behind the law; Cu (Z = 29) sells 8.000148 keV against 8.0478 keV measured — the +0.6% honest gap' },
    { kind: 'formula', name: 'The prediction recipe', latex: '\\lambda(Z) = \\frac{c}{\\left[a\\,(Z-1)\\right]^2}', note: 'the ring\'s price tag: λ = 0.068879 nm at Z = 43, 0.024103 nm at Z = 72, 0.022188 nm at Z = 75 — quoted with the high-Z caveat' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The discovery the Moseley plot sold was that an element\'s address in the periodic table is fixed by',
        options: [
          'its atomic weight, as the balance room measures it',
          'its atomic number Z — the count of positive charges in its nucleus',
          'the alphabetical order of its chemical symbol',
          'its place in the historical order of discovery',
          'the density of its solid form',
        ],
        answer: 1,
        explain: 'The straightness of √ν against Z showed that one count — the nuclear charge — orders the elements: argon (Z = 18) precedes potassium (Z = 19) and cobalt (27) precedes nickel (28) however the weight scale leans. The weight option fails because the weight scale inverts exactly those pairs; alphabetical order, discovery order and density have nothing to do with the K-alpha frequency, which listens to the nucleus alone.',
      },
      {
        q: 'In Moseley\'s law √ν = a(Z−σ), the screening constant σ for K-alpha lines comes out near 1 because',
        options: [
          'the electron falling into the K vacancy sees the nucleus screened by about one K-shell charge — its fallen neighbour',
          'one proton is permanently missing from the nucleus',
          'the whole L shell screens the nucleus by one full unit',
          'σ counts the atomic-weight deficit of the element',
          'the X-ray photon loses one unit of charge in flight',
        ],
        answer: 0,
        explain: 'The hydrogenic read of lesson 4.3: a K vacancy leaves exactly ONE other K electron in the shell, and that neighbour screens about one unit of the nuclear charge from the electron falling in — so the faller sees Z−1 and σ ≈ 1. The nucleus keeps all its protons; the L shell sits too far out to screen a K jump by a whole unit; σ has nothing to do with weight; and photons carry no charge.',
      },
      {
        q: 'On the measured Moseley plot the K-alpha rungs run unbroken from Z = 44 (ruthenium) up to Z = 72 (hafnium) except for one hole. The missing element was',
        options: [
          'technetium, Z = 43',
          'rhenium, Z = 75',
          'promethium, Z = 61',
          'hafnium, Z = 72',
          'none — the span was complete from the start',
        ],
        answer: 2,
        explain: 'Between Z = 44 and Z = 72 the only ringed hole sits at Z = 61 — promethium, which kept its secret longest and was tracked down only in the reactor era. Technetium (43) and rhenium (75) lie outside that span, and hafnium is the span\'s upper endpoint, not a hole inside it; the span was NOT complete, which is precisely why the ring was a prediction.',
      },
      {
        q: 'An XRF spectrometer fires X rays at an unknown alloy and records a strong K-alpha line at 59.32 keV. The element responsible is',
        options: [
          'copper — its Kα sits at 8.05 keV',
          'molybdenum — its Kα sits at 17.48 keV',
          'tungsten — its Kα sits at 59.32 keV',
          'silver — its Kα sits at 22.16 keV',
          'the line is too hard for XRF to name',
        ],
        answer: 2,
        explain: 'The fingerprint register is one-to-one: 59.32 keV is the pinned W K-alpha energy, confirmable by its K-beta companion at 67.244 keV (ratio 1.1336). Copper, molybdenum and silver each own their own pinned energies — 8.05, 17.48 and 22.16 keV — and nothing about 59.32 keV is beyond XRF; it is one of the standard hard-element fingerprints.',
      },
      {
        q: 'The σ = 1 model predicts tungsten\'s K-alpha wavelength 9% long. The honest account of the drift is',
        options: [
          'tungsten\'s K shell holds three electrons, screening two units',
          'the slope a itself grows with Z',
          'the L shell empties out at high Z',
          'X rays slow down in air and shift the measured print',
          'relativistic effects in the fast inner orbits, plus the failure of one fixed screening constant',
        ],
        answer: 4,
        explain: 'At Z = 74 the inner-shell electrons move at a sizeable fraction of light speed, so relativistic corrections shift the levels; and the screening is no longer exactly one clean unit — the back-solved σ drifts (0.917 at Cu, 0.653 at Mo). Option 1 invents a third K electron; a is a pinned constant of nature; the L shell does not empty; and air does not shift a spectrometer print. The deviations grow from +0.6% at Cu to +1.7% at Mo to +9% at W — named, never hidden.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: "State Moseley's law in words and in symbols, naming what each symbol in the law carries.",
          solution: [
            'Sol. Split the words from the symbols.',
            'Take the words: the square root of the K-alpha frequency grows in a straight line with the element\'s atomic number — one line through about forty elements, found in 1913–14.',
            'Now, the symbols: √ν = a(Z−σ), where ν is the K-alpha frequency read from the measured wavelength through ν = c/λ, Z the atomic number, a the shared slope a = √(0.75·R∞·c) = 4.96727×10⁷ √Hz, and σ the screening constant.',
            'Now, the reading of σ: about 1 for K-alpha lines — the electron falling into the K vacancy sees the nuclear charge minus roughly one unit screened by its fallen K-shell neighbour.',
            'Hence the law: √ν = a(Z−σ) — one straight line whose slope is a shared constant of nature and whose only per-element freedom is the small screening offset.',
          ],
          answer: '√ν = a(Z−σ): ν = c/λ from the measured K-alpha wavelength, Z the proton count, a = 4.96727×10⁷ √Hz the shared slope, σ ≈ 1 the screening constant',
        },
        {
          q: 'Compute √ν and then ν for the copper K-alpha line on the σ = 1 model (Z = 29, a = 4.96727×10⁷ √Hz).',
          solution: [
            'Sol. Split the rung arithmetic from the square.',
            'Take the rung: Z−σ = 29−1 = 28, so √ν = a·28 = 4.96727×10⁷ × 28 = 1.3908×10⁹ √Hz.',
            'Now, square it: ν = (1.3908×10⁹)² = 1.93×10¹⁸ Hz — the engine pins the same product, computed unrounded from R∞·c, at 1.934478×10¹⁸ Hz.',
            'Check: copper\'s measured print is 0.15406 nm, which reads ν = c/λ = 1.946×10¹⁸ Hz — within 0.6% of the model square, the honest gap the register names.',
            'Hence the copper rung: √ν = 1.3908×10⁹ √Hz and ν = 1.93×10¹⁸ Hz on the σ = 1 model.',
          ],
          answer: '√ν(Cu) = 1.3908×10⁹ √Hz; ν = 1.93×10¹⁸ Hz (pinned model value 1.934478×10¹⁸ Hz)',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: "The line's hole at Z = 43 belonged to an element no one had seen. Use the σ = 1 model to predict its K-alpha wavelength, and compare with molybdenum's measured 0.07107 nm.",
          solution: [
            'Sol. Split the rung read from the neighbourhood check.',
            'Take the rung: Z−σ = 43−1 = 42, so √ν = a·42 = 2.0863×10⁹ √Hz and ν = 4.352×10¹⁸ Hz.',
            'Now, the wavelength: λ = c/ν = 2.9979×10⁸/4.352×10¹⁸ = 0.0689 nm — the engine pins the unrounded product at 0.068879 nm.',
            'Check the neighbourhood: 0.0689 nm sits just below molybdenum\'s 0.07107 nm at Z = 42 — exactly where a Z = 43 rung must land on the line.',
            'Hence the prediction λ = 0.0689 nm for the Z = 43 hole — paid off in 1937 when technetium, the first artificial element, matched it.',
          ],
          answer: 'λ(Z = 43, model) = 0.068879 nm ≈ 0.0689 nm — below Mo\'s 0.07107 nm, paid off by technetium',
          figures: [{ svg: m4FSolTc(), caption: 'The gap read for THIS solution: the Z = 43 rung ringed on the line between molybdenum (42) and ruthenium (44).' }],
        },
        {
          q: 'Argon and potassium confused the weight-ordered table; so did cobalt and nickel. State what Z does to both confusions, and why the K-alpha lines could see what balances could not.',
          solution: [
            'Sol. Split the two corrections from the seeing.',
            'Take the first pair: argon, Z = 18, precedes potassium, Z = 19, whatever the balance room says — argon\'s K-alpha rung sits below potassium\'s on the line.',
            'Now, the second pair: cobalt, Z = 27, precedes nickel, Z = 28, for the same reason — the lines fix the rungs and the rungs fix the order.',
            'Now, the seeing: a K-alpha frequency is set by the nuclear charge count alone, a number the X-ray spectrometer reads directly, while the weight scale mixes in neutrons and averages over isotopes — a blended decimal that can lean either way.',
            'Hence Z orders both pairs correctly, and the lines see the charge count that balances cannot.',
          ],
          answer: 'Ar (18) before K (19) and Co (27) before Ni (28) — the K-alpha lines read Z, the proton count, which no weight-scale averaging can shuffle',
        },
        {
          q: 'From the model energy E(Kα) = 0.75 × 13.6 × (Z−1)² eV, compute the copper K-alpha energy and compare with the measured 8.0478 keV.',
          solution: [
            'Sol. Split the model square from the honest gap.',
            'Take the rung: (Z−1)² = 28² = 784, so E = 0.75 × 13.6 × 784 eV = 8000 eV — the engine pins the unrounded product at 8.000148 keV.',
            'Now, the gap: (8.0478−8.0001)/8.0478 = 0.6% — the model sits 0.6% low, the same honest gap the wavelength face shows.',
            'Check the wavelength face: hc/E = 1239.84/8.0001 = 0.15498 nm on the model against 0.15406 nm measured — the two faces agree, as they must.',
            'Hence the copper model K-alpha: 8.00 keV against 8.0478 keV measured — a +0.6% gap, small and real.',
          ],
          answer: 'E(Cu Kα, model) = 8.000148 keV ≈ 8.00 keV vs 8.0478 keV measured — the +0.6% honest gap',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Hafnium filled the hole at Z = 72. Predict its K-alpha wavelength on the σ = 1 model, and state who paid the prediction off and where.',
          solution: [
            'Sol. Split the rung read from the payoff.',
            'Take the rung: Z−σ = 72−1 = 71, so √ν = a·71 = 3.5268×10⁹ √Hz and ν = 1.244×10¹⁹ Hz.',
            'Now, the wavelength: λ = c/ν = 2.9979×10⁸/1.244×10¹⁹ = 0.0241 nm — the engine pins the product at 0.024103 nm.',
            'Now, the payoff: in 1923 Dirk Coster and George de Hevesy, working in Bohr\'s Copenhagen laboratory, X-ray-scanned candidate ores, found the matching fingerprint and named element 72 hafnium, after Copenhagen\'s Latin name.',
            'Check the energy face: hc/λ = 1239.84/0.024103 = 51.44 keV on the model, with the measured K-alpha near 54.6 keV — the familiar high-Z gap, honest and named.',
            'Hence hafnium\'s ring predicted λ = 0.024103 nm ≈ 0.0241 nm, and Copenhagen paid the prediction in 1923.',
          ],
          answer: "λ(Hf Kα, model) = 0.024103 nm ≈ 0.0241 nm (51.44 keV model face) — found 1923 by Coster and de Hevesy in Bohr's Copenhagen lab",
        },
        {
          q: 'Rhenium filled the hole at Z = 75 in 1925. Predict its K-alpha wavelength on the σ = 1 model, and say what the model\'s track record at neighbouring Z warns about the prediction.',
          solution: [
            'Sol. Split the rung read from the drift remark.',
            'Take the rung: Z−σ = 75−1 = 74, so √ν = a·74 = 3.6758×10⁹ √Hz and ν = 1.351×10¹⁹ Hz.',
            'Now, the wavelength: λ = c/ν = 2.9979×10⁸/1.351×10¹⁹ = 0.0222 nm — the engine pins the product at 0.022188 nm.',
            'Now, the drift remark: at Z = 74 the same model already runs 9% long on tungsten (0.022800 against 0.020901 nm measured), so a Z = 75 prediction carries a same-size warning label — the model interpolates, the measured print decides.',
            'Hence the Z = 75 prediction λ = 0.022188 nm ≈ 0.0222 nm, quoted with the honest high-Z caveat.',
          ],
          answer: "λ(Re Kα, model) = 0.022188 nm ≈ 0.0222 nm — with the +9%-class high-Z caveat inherited from the tungsten row",
        },
        {
          q: "Molybdenum's measured K-alpha wavelength is 0.07107 nm. Back-solve the screening constant σ for molybdenum from the law √ν = a(Z−σ).",
          solution: [
            'Sol. Split the measured frequency from the back-solve.',
            'Take the measured frequency: ν = c/λ = 2.9979×10⁸/7.107×10⁻¹¹ m = 4.219×10¹⁸ Hz, so √ν = 2.054×10⁹ √Hz.',
            'Now, the rung: Z−σ = √ν/a = 2.054×10⁹/4.96727×10⁷ = 41.347.',
            'Now, the screening: σ = 42 − 41.347 = 0.653 — the engine pins the same back-solve at Z−σ = 41.347480.',
            'Check against the model face: the σ = 1 wavelength 0.072279 nm runs 1.7% long against the measured 0.07107 nm — the same story as σ below 1, the faller seeing a bit more charge than Z−1.',
            'Hence molybdenum\'s screening: σ = 0.653.',
          ],
          answer: 'σ(Mo) = 42 − 41.347 = 0.653 — the model\'s 0.072279 nm runs 1.7% long because the true screening is less than one unit',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: "Copper's measured K-alpha wavelength is 0.15406 nm. Back-solve Z−σ and then σ for copper, and compare with molybdenum's σ = 0.653.",
          solution: [
            'Sol. Split the measured frequency from the subtraction.',
            'Take the measured frequency: ν = c/λ = 2.9979×10⁸/1.5406×10⁻¹⁰ m = 1.946×10¹⁸ Hz, so √ν = 1.3950×10⁹ √Hz.',
            'Now, the rung: Z−σ = √ν/a = 1.3950×10⁹/4.96727×10⁷ = 28.083.',
            'Now, the screening: σ = 29 − 28.083 = 0.917 — the engine pins the back-solve at Z−σ = 28.083292.',
            'Check the comparison: copper\'s σ = 0.917 sits close to the clean 1 while molybdenum\'s 0.653 sits further off — the screening constant is not one fixed number, and the drift is part of the honest register.',
            'Hence copper\'s back-solve: Z−σ = 28.083 and σ = 0.917.',
          ],
          answer: 'Z−σ = 28.083 → σ = 29 − 28.083 = 0.917 — near the clean 1, against molybdenum\'s 0.653',
          figures: [{ svg: m4FSolSigma(), caption: "The back-solve read for THIS solution: copper's measured λ places the rung at Z−σ = 28.083, an offset of 0.917 from the σ = 1 model rung at 28.000." }],
        },
        {
          q: 'On the measured Moseley plot the K-alpha rungs run unbroken from Z = 44 (ruthenium) to Z = 72 (hafnium) except for one hole. Name the missing Z, the element that owns it, and why the line could say so much about an element nobody had ever held.',
          solution: [
            'Sol. Split the count from the claim.',
            'Take the count: the integers from 44 to 72 each carry a measured K-alpha rung except one — the ringed hole at Z = 61, flanked on both sides by measured rungs.',
            'Now, the name: Z = 61 is promethium — the hole that stayed unfilled longest, tracked down only in the reactor era.',
            'Now, the claim: the line turns a missing rung into a prediction — the hole\'s K-alpha wavelength follows from the same straight law, so the element\'s fingerprint was on file before the element was.',
            'Hence the hole: Z = 61, promethium — a fingerprint sold by the line, cashed decades later.',
          ],
          answer: 'Z = 61 — promethium, the reactor-era holdout; the line sold its fingerprint before anyone held the element',
        },
        {
          q: 'From the honest register, quote the σ = 1 model deviations for copper, molybdenum and tungsten, and state the trend with Z together with its two named causes.',
          solution: [
            'Sol. Split the three quotes from the trend.',
            'Take the register: copper\'s model λ = 0.154977 nm against 0.15406 nm measured — +0.6%; molybdenum\'s 0.072279 against 0.07107 — +1.7%; tungsten\'s 0.022800 against 0.020901 — +9%.',
            'Now, the trend: the deviation grows with Z, from under a percent at copper to nine percent at tungsten — the σ = 1 ladder bends at the high-Z end.',
            'Now, the causes, named honestly: relativistic corrections to the fast inner orbits, and the failure of one fixed screening constant — the back-solved σ drifts from 0.917 at copper to 0.653 at molybdenum.',
            'Check the direction: at every row the model wavelength runs long — the model frequency falls short — so the true lines sit at harder photons than the model sells.',
            'Hence the trend +0.6% → +1.7% → +9% with Z, caused by relativity and drifting screening — named, never hidden.',
          ],
          answer: 'Cu +0.6%, Mo +1.7%, W +9% — growing with Z, from relativistic corrections and the drift of σ away from a fixed value',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — An XRF read of an unknown sample shows its dominant K-alpha line at 17.48 keV. Name the element, quote the fingerprint energies it competes with, and read the spectrum.',
          solution: [
            'Sol. Split the identification from the fingerprint table.',
            'Take the pinned table: Cu Kα = 8.05 keV, Mo Kα = 17.48 keV, Ag Kα = 22.16 keV, W Kα = 59.32 keV.',
            'Now, the match: 17.48 keV is molybdenum\'s fingerprint exactly — the sample carries Mo.',
            'Check the neighbours: the nearest competing fingerprints sit at 8.05 and 22.16 keV, far enough away that the read is unambiguous.',
            'Hence the element is molybdenum — the fingerprint energy names it, the same way Moseley named forty elements by hand.',
          ],
          answer: '17.48 keV → molybdenum (Mo Kα); the neighbouring fingerprints are Cu 8.05 keV and Ag 22.16 keV',
          figures: [{ svg: m4FSolXRF(), caption: 'The identify read for THIS solution: the 17.48 keV peak dominant against faint Cu, Ag and W fingerprints — molybdenum, named by its K-alpha energy.' }],
        },
        {
          q: 'exam-style — A second sample fluoresces at 59.32 keV, with a weaker companion line at 67.244 keV. Name the element and verify the pair against the Kβ/Kα ratio.',
          solution: [
            'Sol. Split the identification from the companion check.',
            'Take the table: 59.32 keV is the pinned W K-alpha fingerprint — the sample carries tungsten.',
            'Now, the companion: 67.244 keV is the pinned W Kβ energy, the M→K transition riding above the L→K line.',
            'Now, the ratio check: 67.244/59.32 = 1.1336 — exactly the pinned Kβ/Kα ratio for tungsten, so the two lines move together as one element\'s signature.',
            'Hence the sample is tungsten: Kα = 59.32 keV with Kβ = 67.244 keV, ratio 1.1336 — a two-line confirmation, the luxury Moseley never had.',
          ],
          answer: 'tungsten — W Kα 59.32 keV with Kβ 67.244 keV, ratio 1.1336 confirming the single-element read',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research the ordering question: why does atomic number Z, read from K-alpha frequencies, beat atomic weight A as the key that orders the elements? Build the case from the straightness of the line, the pair-swaps and the isotopes.',
          solution: [
            'Sol. Split the three legs of the case.',
            'Take the straightness leg: √ν against Z forms one straight line through about forty elements — a law of one variable — while √ν against weight scatters, because the frequency listens to charge, not to mass.',
            'Now, the pair-swap leg: argon–potassium and cobalt–nickel invert on the weight scale but sit correctly on the Z rungs — Z orders, weight misorders.',
            'Now, the isotope leg: an element\'s weight is a bag average over isotopes — nuclei that share the proton count but not the neutron count — so the balance room can never supply a unique rung, while the charge count is one clean integer per element.',
            'Check the verdict against the holes: the line\'s rings at Z = 43, 61, 72 and 75 predicted missing elements — a prediction a weight key cannot define so sharply, since a weight gap is just a blank decimal.',
            'Hence Z wins on all legs: one straight law, the corrections, the isotope argument and the predictive rings — atomic number is the element\'s address.',
          ],
          answer: 'Z beats A: one straight law in Z alone, both weight-inversions corrected by Z, weight averaging over isotopes while Z stays a clean count, and only a Z-key defines predictive rings',
        },
        {
          q: 'Research the hafnium story: retell the chain from the ringed hole at Z = 72 to the 1923 discovery in Copenhagen, and say what the episode proved about the method.',
          solution: [
            'Sol. Split the chain from the verdict.',
            'Take the ring: Moseley\'s line ran unbroken up to Z = 71 and showed a hole at Z = 72 — an element with a predictable K-alpha wavelength and no owner.',
            'Now, the prediction: the σ = 1 model sold the hole a K-alpha wavelength of 0.024103 nm ≈ 0.0241 nm — the fingerprint to hunt for.',
            'Now, the hunt: in 1923 Dirk Coster and George de Hevesy, working in Bohr\'s Copenhagen laboratory, X-ray-scanned candidate ores and found the Z = 72 fingerprint; they named the element hafnium, after Copenhagen\'s Latin name.',
            'Check what it proved: the discovery was a prediction paid in full — an element found because its place on the line demanded it, not because anyone stumbled on it.',
            'Hence the hafnium episode proved the method\'s deepest claim: the Moseley plot is not a way to file what you have found — it is a way to know what you have not found yet.',
          ],
          answer: "hole at Z = 72 → predicted λ = 0.0241 nm → Coster and de Hevesy find hafnium in Copenhagen, 1923 — the line predicted an element and the element obeyed",
        },
      ] },
    ] },
  ],
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'x-rays-and-compton',
  title: 'X-Rays and the Compton Craft',
  summary:
    'X-ray production by electron deceleration; the continuous spectrum\u2019s Duane-Hunt limit derived from the photon energy ledger; characteristic lines named from the shell register; and the Compton effect\u2019s kinematics worked as the photon\u2019s particle-side proof.',
  status: 'complete',
  lessons: [lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F],
}


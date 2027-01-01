import type { Lesson, Block } from '../../../src/data/library/types'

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

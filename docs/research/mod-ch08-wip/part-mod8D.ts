import type { Lesson, Block } from '../../../src/data/library/types'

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

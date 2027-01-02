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
    p.push(m8Dtxt(cx, 58, line1, 11, m8Dpal.white, 'middle', '700'))
    p.push(m8Dtxt(cx, 74, line2, 12, m8Dpal.white, 'middle', '700'))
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

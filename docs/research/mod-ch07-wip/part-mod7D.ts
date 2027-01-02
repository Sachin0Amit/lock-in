import type { Lesson, Block } from '../../../src/data/library/types'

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

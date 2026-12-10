import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell203.ts — the part file for CELL-BIOLOGY lesson 2.3
 * "Attachment and Motion" (EXAM-GAP LANE RUN 11, task 11-c —
 * ORCHESTRATOR-WRITTEN: the seat died empty twice on the gateway wall,
 * so the orchestrator authored this lesson solo per the runs 5-9
 * precedent; the engine v-cell203.ts is also orchestrator-built).
 *
 * The lesson: everything that hangs OUTSIDE the wall priced in 2.2 —
 * the glycocalyx (capsule organized/attached against the slime layer's
 * loose film), the fimbriae (3-10 nm bristles, 100-500 per cell) and
 * the pili (of pilin; the sex pilus 1-10 per cell, the conjugation
 * bridge whose transfer arithmetic lands in 2.4), and the flagellum —
 * filament ~20 nm of flagellin, the basal-body ring census (Gram-
 * four rings L/P/MS/C against Gram+ two rings MS/C), the MotA/MotB
 * stator driven by H+, up to ~300 revolutions per second (18,000 rpm),
 * of the order of a thousand protons per revolution; the speed ledger
 * at the chapter's census cell: 25 µm/s = 12.5 body lengths per second;
 * then run-and-tumble (runs ~1 s, tumbles ~0.1 s, CCW run / CW tumble)
 * and the -trichous taxonomy census.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by v-cell203.ts.
 * Palette + helper discipline: vivid warm table only, palette block
 * copied verbatim from the ch.1 exemplar renamed c23, helpers prefixed
 * cell2C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c23 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f23 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2C SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r2C = (v: number): number => Math.round(v * 10) / 10

const cell2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c23.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2C(x)}" y="${r2C(y)}" font-family="${f23}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c23.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2CDot = (x: number, y: number, color = c23.ink, r = 3.4): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const cell2CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2CEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2C(cx)}" cy="${r2C(cy)}" rx="${r2C(rx)}" ry="${r2C(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2CBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2CPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<path d="M ${r2C(p1[0]!)} ${r2C(p1[1]!)} L ${r2C(x)} ${r2C(y)} L ${r2C(p2[0]!)} ${r2C(p2[1]!)}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`
}

/* the census cell: a rod drawn at 1 µm = 58 px */
const cell2CRod = (cx: number, cy: number, lenPx: number, widePx: number, fill: string, stroke: string): string =>
  `<rect x="${r2C(cx - lenPx / 2)}" y="${r2C(cy - widePx / 2)}" width="${r2C(lenPx)}" height="${r2C(widePx)}" rx="${r2C(widePx / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>`

/* ------------------------------------------------------------------ */
/* figure builders — plain text labels only (the BOOK_FORMAT law)      */
/* ------------------------------------------------------------------ */

/* F1 — capsule against slime layer on the same wall */
const fig23C1 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(300, 26, 'The glycocalyx: two coatings on the same wall', 15, c23.ink, 'middle', '700'))
  // left: the capsule — a thick organized coat hugging an E. coli rod
  parts.push(cell2CTxt(190, 58, 'The capsule — organized, firmly attached', 12.5, c23.tealInk, 'middle', '700'))
  parts.push(`<rect x="${r2C(110)}" y="${r2C(80)}" width="${r2C(160)}" height="${r2C(56)}" rx="28" fill="${c23.panel}" stroke="${c23.amber}" stroke-width="2" stroke-dasharray="5 3"/>`)
  parts.push(cell2CRod(190, 108, 116, 28, c23.panel2, c23.green))
  parts.push(cell2CTxt(190, 113, 'cell', 11, c23.tealInk, 'middle', '600'))
  parts.push(cell2CTxt(190, 158, 'the coat hugs the wall in a set shape', 11, c23.teal, 'middle', '400'))
  // right: the slime layer — a loose unorganized film
  parts.push(cell2CTxt(430, 58, 'The slime layer — loose, unorganized', 12.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CRod(430, 108, 116, 28, c23.panel2, c23.green))
  parts.push(cell2CDot(388, 96, c23.amber, 2.6), cell2CDot(402, 128, c23.amber, 2.6), cell2CDot(418, 90, c23.amber, 2.6))
  parts.push(cell2CDot(436, 124, c23.amber, 2.6), cell2CDot(452, 96, c23.amber, 2.6), cell2CDot(466, 120, c23.amber, 2.6))
  parts.push(cell2CDot(474, 88, c23.amber, 2.6), cell2CDot(398, 112, c23.amber, 2.2), cell2CDot(458, 108, c23.amber, 2.2))
  parts.push(cell2CTxt(430, 158, 'the film drips off — biofilm glue', 11, c23.teal, 'middle', '400'))
  // the verdict strip
  parts.push(cell2CBlock(70, 178, 480, 44, c23.paper, c23.sep, 1.4))
  parts.push(cell2CTxt(310, 196, 'Same wall beneath. The capsule is a set coat the cell wears out;', 11.5, c23.ink, 'middle', '600'))
  parts.push(cell2CTxt(310, 212, 'the slime layer is a loose film it sheds into the world.', 11.5, c23.ink, 'middle', '600'))
  return `<svg viewBox="0 0 620 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The capsule against the slime layer">${parts.join('')}</svg>`
}

/* F2 — the appendage census at one scale (1 nm = 0.55 px) */
const fig23C2 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(350, 26, 'The appendage census at one scale', 15, c23.ink, 'middle', '700'))
  // lane 1 — the fimbriae forest (100-500 per cell, 3-10 nm wide)
  parts.push(cell2CRod(120, 96, 84, 34, c23.panel2, c23.green))
  for (let i = 0; i < 12; i++) {
    const x = 84 + (i % 6) * 14
    const y = 74 + Math.floor(i / 6) * 46
    const dy = i % 2 === 0 ? -12 : 12
    parts.push(cell2CLine(x, y, x + 6, y + dy, c23.amber, 1.6))
    parts.push(cell2CDot(x + 6, y + dy, c23.amber, 1.6))
  }
  parts.push(cell2CTxt(120, 152, 'FIMBRIAE — 3\u201310 nm wide, 100\u2013500 per cell', 11.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CTxt(120, 168, 'the grip: attach to tissues and surfaces', 11, c23.teal, 'middle', '400'))
  // lane 2 — the sex pilus (longer, 1-10 per cell)
  parts.push(cell2CRod(340, 96, 84, 34, c23.panel2, c23.green))
  parts.push(cell2CPath('M 382 96 C 420 66, 452 66, 486 96', c23.orange, 4.4))
  parts.push(cell2CDot(486, 96, c23.orange, 3))
  parts.push(cell2CTxt(340, 152, 'SEX PILUS — of pilin, 1\u201310 per cell', 11.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CTxt(340, 168, 'the hand-over: the conjugation bridge (2.4)', 11, c23.teal, 'middle', '400'))
  // lane 3 — the flagellum (filament ~20 nm thick, motor at base)
  parts.push(cell2CRod(560, 96, 84, 34, c23.panel2, c23.green))
  parts.push(cell2CPath('M 518 96 C 496 70, 470 62, 440 70 C 416 78, 402 96, 396 116', c23.red, 5.6))
  parts.push(cell2CRing(518, 96, 8, c23.paper, c23.green, 2))
  parts.push(cell2CTxt(560, 152, 'FLAGELLUM — filament ~20 nm, flagellin', 11.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CTxt(560, 168, 'the swim: the rotary motor at its base', 11, c23.teal, 'middle', '400'))
  // the honesty strip: the appendages are drawn at a COMMON RELATIVE scale
  // (true nm widths cannot share an axis with a 2 um cell on one canvas)
  parts.push(cell2CTxt(350, 200, 'drawn at a common relative scale — widths and counts pinned in the labels', 10.5, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 700 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fimbriae, sex pilus and flagellum at one scale">${parts.join('')}</svg>`
}

/* F3 — the basal-body ring census (Gram-negative four vs Gram-positive two) */
const fig23C3 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(310, 26, 'The ring census: the basal body of both walls', 15, c23.ink, 'middle', '700'))
  // LEFT — Gram-negative: four rings L, P, MS, C through four layers
  parts.push(cell2CTxt(200, 56, 'Gram-negative — FOUR rings', 12.5, c23.tealInk, 'middle', '700'))
  // the envelope layers (top = outside)
  const layers = [
    ['LPS', c23.panel, 66], ['peptidoglycan', c23.panel2, 90], ['plasma membrane', c23.panel, 114],
  ] as Array<[string, string, number]>
  for (const [label, fill, y] of layers) {
    parts.push(cell2CBlock(70, y, 260, 16, fill, c23.amber, 1.4))
    parts.push(cell2CTxt(76, y + 12, label, 9.5, c23.tealInk, 'start', '600'))
  }
  parts.push(cell2CRing(196, 74, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 78, 'L ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CRing(196, 98, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 102, 'P ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CRing(196, 122, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 126, 'MS ring', 10.5, c23.orange, 'start', '700'))
  // the rotor rod + hook + filament below
  parts.push(cell2CLine(200, 114, 200, 168, c23.green, 4))
  parts.push(cell2CRing(200, 114, 7, c23.paper, c23.green, 2))
  parts.push(cell2CRing(200, 150, 7, c23.paper, c23.green, 2))
  parts.push(cell2CRing(196, 150, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 154, 'C ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CPath('M 200 168 C 200 184, 192 192, 178 198', c23.red, 5))
  parts.push(cell2CTxt(160, 208, 'hook + filament', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CTxt(200, 236, 'L \u00b7 P \u00b7 MS \u00b7 C — a ring for every layer', 11.5, c23.ink, 'middle', '600'))
  // RIGHT — Gram-positive: two rings MS, C
  parts.push(cell2CTxt(480, 56, 'Gram-positive — TWO rings', 12.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CBlock(350, 66, 260, 16, c23.panel, c23.amber, 1.4))
  parts.push(cell2CTxt(356, 78, 'peptidoglycan (thick, 20\u201380 nm)', 9.5, c23.tealInk, 'start', '600'))
  parts.push(cell2CBlock(350, 90, 260, 16, c23.panel2, c23.amber, 1.4))
  parts.push(cell2CTxt(356, 102, 'plasma membrane', 9.5, c23.tealInk, 'start', '600'))
  parts.push(cell2CTxt(496, 102, 'MS ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CLine(480, 90, 480, 168, c23.green, 4))
  parts.push(cell2CRing(480, 90, 7, c23.paper, c23.green, 2))
  parts.push(cell2CRing(480, 150, 7, c23.paper, c23.green, 2))
  parts.push(cell2CTxt(496, 158, 'C ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CPath('M 480 168 C 480 184, 472 192, 458 198', c23.red, 5))
  parts.push(cell2CTxt(440, 208, 'hook + filament', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CTxt(480, 236, 'MS \u00b7 C — no outer membrane, no outer rings', 11.5, c23.ink, 'middle', '600'))
  // the verdict
  parts.push(cell2CBlock(80, 252, 480, 40, c23.paper, c23.sep, 1.4))
  parts.push(cell2CTxt(320, 270, 'The ring count reads lesson 2.2\u2019s table: the extra L and P rings', 11.5, c23.ink, 'middle', '600'))
  parts.push(cell2CTxt(320, 286, 'are exactly the extra layers the Gram-negative envelope wears.', 11.5, c23.ink, 'middle', '600'))
  return `<svg viewBox="0 0 640 304" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Basal body rings: Gram-negative four, Gram-positive two">${parts.join('')}</svg>`
}

/* F4 — the run-and-tumble path with an attractant gradient */
const fig23C4 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(310, 26, 'Run-and-tumble \u2014 swimming by bias', 15, c23.ink, 'middle', '700'))
  // the gradient: attractant concentration rising to the right
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 52
    parts.push(cell2CBlock(x, 52, 34, 12 + i * 2.4, c23.panel, c23.amber, 1))
    parts.push(cell2CDot(x + 17, 44, c23.orange, 2 + i * 0.16))
  }
  parts.push(cell2CTxt(310, 40, 'the attractant gradient \u2014 concentration rises to the right', 11.5, c23.orange, 'middle', '700'))
  // the path: long runs rightward, short runs leftward, tumbles as dots
  const runs: Array<[number, number, number, number, string]> = [
    [90, 150, 168, 142, 'run'], [168, 142, 246, 118, 'run'], [246, 118, 320, 100, 'run'],
    [320, 100, 372, 108, 'short'], [372, 108, 300, 132, 'tumble-back'], [300, 132, 396, 96, 'run'],
    [396, 96, 500, 76, 'run'], [500, 76, 584, 60, 'run'],
  ]
  for (const [x1, y1, x2, y2, kind] of runs) {
    const w = kind === 'tumble-back' ? 3 : 4.6
    const col = kind === 'tumble-back' ? c23.teal : kind === 'short' ? c23.amber : c23.green
    parts.push(cell2CPath(`M ${x1} ${y1} L ${x2} ${y2}`, col, w))
    parts.push(cell2CHead(x2, y2, (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, col, 8))
    if (kind === 'tumble-back') parts.push(cell2CRing(x2, y2, 6.5, c23.paper, c23.teal, 2))
  }
  parts.push(cell2CTxt(128, 166, 'run ~1 s', 10.5, c23.green, 'middle', '700'))
  parts.push(cell2CTxt(348, 128, 'tumble ~0.1 s', 10.5, c23.teal, 'middle', '700'))
  parts.push(cell2CTxt(540, 92, 'longer runs', 10.5, c23.green, 'middle', '700'))
  // the legend
  parts.push(cell2CBlock(80, 196, 480, 40, c23.paper, c23.sep, 1.4))
  parts.push(cell2CTxt(320, 212, 'CCW bundles the filaments and the cell runs; CW breaks the bundle', 11.5, c23.ink, 'middle', '600'))
  parts.push(cell2CTxt(320, 228, 'and it tumbles. Up the gradient, the runs lengthen \u2014 chemotaxis.', 11.5, c23.ink, 'middle', '600'))
  return `<svg viewBox="0 0 620 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Run-and-tumble path with an attractant gradient">${parts.join('')}</svg>`
}

/* S1 — the ring-count census chart (solution figure) */
const sol23C1 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(200, 22, 'The ring census, side by side', 12.5, c23.ink, 'middle', '700'))
  parts.push(cell2CBlock(60, 40, 36, 60, c23.panel, c23.amber, 1.4))
  parts.push(cell2CTxt(78, 106, 'Gram\u2212: 4 rings', 11, c23.ink, 'middle', '700'))
  parts.push(cell2CTxt(78, 120, 'L, P, MS, C', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CBlock(220, 40, 36, 30, c23.panel2, c23.amber, 1.4))
  parts.push(cell2CTxt(238, 76, 'Gram+: 2 rings', 11, c23.ink, 'middle', '700'))
  parts.push(cell2CTxt(238, 90, 'MS, C', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CLine(56, 130, 280, 130, c23.teal, 1.4))
  parts.push(cell2CTxt(168, 146, 'bar height = ring count', 10, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 340 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ring count bars: four versus two">${parts.join('')}</svg>`
}

/* S2 — the body-lengths-per-second bar (solution figure) */
const sol23C2 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(210, 22, 'Body lengths per second at the pin speed', 12.5, c23.ink, 'middle', '700'))
  // E. coli: 25/2 = 12.5
  parts.push(cell2CBlock(60, 40, 250, 26, c23.panel, c23.green, 1.6))
  parts.push(cell2CTxt(70, 57, 'E. coli (2 µm cell at 25 µm/s) = 12.5', 11, c23.ink, 'start', '700'))
  // sprinter: ~5
  parts.push(cell2CBlock(60, 76, 100, 26, c23.panel2, c23.amber, 1.6))
  parts.push(cell2CTxt(70, 93, 'Olympic sprinter ~ 5', 11, c23.ink, 'start', '700'))
  parts.push(cell2CLine(56, 112, 340, 112, c23.teal, 1.4))
  parts.push(cell2CTxt(210, 130, 'bars to scale: 12.5 vs ~5 body lengths per second', 10, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Body lengths per second bars">${parts.join('')}</svg>`
}

/* S3 — the run/tumble timing strip (solution figure) */
const sol23C3 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(210, 22, 'One second of swimming, timed', 12.5, c23.ink, 'middle', '700'))
  // timeline: run 0-0.7, tumble 0.7-0.8, run 0.8-1.0
  parts.push(cell2CBlock(50, 44, 196, 24, c23.panel, c23.green, 1.6))
  parts.push(cell2CTxt(148, 60, 'run (CCW) 0.7 s', 10.5, c23.ink, 'middle', '700'))
  parts.push(cell2CBlock(246, 44, 28, 24, c23.panel2, c23.teal, 1.6))
  parts.push(cell2CTxt(260, 94, 'tumble (CW) 0.1 s', 10, c23.tealInk, 'middle', '700'))
  parts.push(cell2CBlock(274, 44, 56, 24, c23.panel, c23.green, 1.6))
  parts.push(cell2CTxt(322, 60, 'run', 10.5, c23.ink, 'middle', '700'))
  parts.push(cell2CLine(50, 76, 350, 76, c23.teal, 1.4))
  for (const [x, t] of [[50, '0'], [150, '0.5 s'], [250, '0.8 s'], [350, '1.0 s']] as Array<[number, string]>) {
    parts.push(cell2CLine(x, 70, x, 82, c23.teal, 1.4))
    parts.push(cell2CTxt(x, 112, t, 10, c23.teal, 'middle', '600'))
  }
  parts.push(cell2CTxt(210, 130, 'the run\u2019s distance at 25 µm/s: about 17 µm in 0.7 s, ~25 µm in a full second', 10, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 420 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Run and tumble timing strip">${parts.join('')}</svg>`
}

export const lessonCell203: Lesson = {
  id: 'cell-attachment-and-motion',
  number: '2.3',
  title: 'Attachment and Motion',
  concepts: ['glycocalyx', 'capsule', 'slime layer', 'fimbriae', 'pilus', 'pilin', 'flagellin', 'run-and-tumble'],
  objectives: [
    'Distinguish the capsule from the slime layer and say what each is for',
    'Sort fimbriae, pili and flagella by diameter, number and job',
    'Draw the basal-body ring census and tell the Gram-positive from the Gram-negative motor',
    'Convert the flagellar motor\u2019s rotation into body lengths per second at the census cell',
    'Explain run-and-tumble swimming and why chemotaxis lengthens runs',
  ],
  prerequisites: ['cell-the-wall-and-the-gram-stain'],
  sources: ['berg-motility-register', 'prescott-microbiology-census', 'ncert-11-cell-unit-of-life'],
  blocks: [
    {
      kind: 'para',
      text: 'The wall of lesson 2.2 ended the cell\u2019s wardrobe at its outermost layer \u2014 but a bacterium\u2019s surface does not stop at the wall. Hang outside it the stickiest and the fastest parts of the prokaryotic architecture: a sugary coat that grips surfaces, bristles that anchor to tissues, thin tubes that hand DNA to a neighbour, and the rotary motor that makes the whole cell swim. This lesson prices that surface register, and the chapter\u2019s census cell returns to carry the arithmetic: our E. coli, the rod 0.5 µm wide and 2 µm long from lesson 2.1.',
    },
    {
      kind: 'para',
      text: 'Why does the exam board love this lesson? Because NCERT quotes it line for line: the glycocalyx\u2019s two forms, the small bristle-like fimbriae that sprout from the surface, the elongated tubular pili built of a special protein, and the motile bacteria\u2019s flagella. Every one of those lines becomes a definition below, and each definition becomes a table the examiner can ask.',
    },
    {
      kind: 'para',
      text: 'The route, in five movements: the glycocalyx first \u2014 the capsule\u2019s organized coat against the slime layer\u2019s loose film, with the biofilm register the loose form buys; then the fimbriae, the hundred-strong grip; then the pili, the tubes of exchange and twitching; then the flagellum, the lesson\u2019s spine \u2014 filament, hook, basal body, ring census, proton-driven motor and the speed ledger at the census cell; and finally run-and-tumble with its placement grammar. Keep the census cell in the corner of the eye throughout: every count in this lesson is a count per cell, and the cell is the same 0.5 by 2 µm rod that lesson 2.1 folded a genome inside.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The glycocalyx \u2014 the outermost coating',
      text: 'The glycocalyx is the layer of material that lies OUTSIDE the cell wall, made of polysaccharide (and sometimes protein) secreted by the cell itself. It takes two organized-in-two-ways forms: a CAPSULE, which is organized and firmly attached to the wall in a set shape, and a SLIME LAYER, which is unorganized and loose, dripping off the surface.',
    },
    {
      kind: 'para',
      text: 'The capsule is the coating a pathogen wears to survive: Streptococcus pneumoniae\u2019s polysaccharide capsule is the classic register, with more than ninety serotypes distinguished by their sugar chemistry and the quellung reaction \u2014 the capsule swelling test that types them. Its protective job is antiphagocytic: the coat makes the bacterial cell too slippery for an immune cell to engulf. The same coat makes the rough-colony register of Griffith\u2019s 1928 experiments meaningful \u2014 the strain without the capsule loses the smooth look \u2014 and that story\u2019s DNA sequel belongs to the genetics book; name it once and move on.',
    },
    {
      kind: 'para',
      text: 'The slime layer is the same kind of sugar worn carelessly: loose, unorganized, easy to wash off. Its craft is gluing cells into biofilms \u2014 the dental plaque on a tooth surface, the slippery film on stream pebbles. Between the two forms the rule is organizational, not chemical: what makes a capsule a capsule is that it stays put in a set shape.',
    },
    { kind: 'figure', svg: fig23C1(), caption: 'The glycocalyx\u2019s two forms drawn on the same wall: the capsule\u2019s organized coat (left, the dashed outline) against the slime layer\u2019s loose film (right, the shed dots). The organizational rule, not the sugar chemistry, is what separates them.' },
    {
      kind: 'para',
      text: 'One composition honesty before the functions: the glycocalyx is sugar-first, but not sugar-only. Polysaccharide coats are the rule, and some capsules carry protein in the mix \u2014 the chemistry varies by species and by strain, which is exactly why the capsule\u2019s serotypes multiply into the dozens. What never varies is the JOB: the coating is the cell\u2019s first shield against drying out, the first grip on a surface, and \u2014 for the pathogens \u2014 the first slippery argument against being engulfed. The exam asks the two forms and their separation; the composition detail prices the serology.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'glycocalyx', def: 'the coating outside the cell wall \u2014 capsule when organized and attached, slime layer when loose' },
        { term: 'capsule', def: 'the organized, firmly attached glycocalyx form; antiphagocytic, typed by the quellung reaction' },
        { term: 'slime layer', def: 'the unorganized, loose glycocalyx form; the biofilm\u2019s glue' },
        { term: 'quellung reaction', def: 'the swelling of a capsule on reaction with typing serum \u2014 the capsule\u2019s identity test' },
        ],
    },
    { kind: 'heading', text: 'The Biofilm Register' },
    {
      kind: 'para',
      text: 'The slime layer\u2019s loose craft deserves its own paragraph, because the exam boards have discovered biofilms and will not let go. A biofilm is a community of bacteria glued onto a surface by their own shed glycocalyces \u2014 the plaque on a tooth, the slick on a ship\u2019s hull, the film inside a water pipe. The film is not decoration: inside it, cells trade enzymes, resist antibiotics far better than their planktonic cousins, and swap genes at close quarters. The slime layer, priced as a casual coating in the definition, turns out to be the prokaryote\u2019s social medium \u2014 and the attachment machinery of this lesson is what first puts the community on the wall at all.',
    },
    {
      kind: 'para',
      text: 'The capsule\u2019s organized craft plays the same trick one level up. A capsulate community holds its shape \u2014 the slime holds it together. Both forms are secreted by the cell itself, both are sugar-first, and both are the surface\u2019s first handshake with the world: before any fimbria grips or any pilus hands over, the glycocalyx has already met the surface and chosen a shape to wear.',
    },
    {
      kind: 'para',
      text: 'The desiccation register is worth naming because it is the glycocalyx\u2019s quietest and oldest job. A drying droplet kills naked cells first; a capsulate or slimed cell dries last, its coat holding a film of water against the air. For the soil and water bacteria \u2014 and for every transmission event that crosses a dry moment between hosts \u2014 that held water is survival. The capsule thus serves three masters at once: the shield (drying and engulfment), the grip (the surfaces of this lesson), and the identity (the serology). No other coating in the prokaryote\u2019s wardrobe works so many jobs.',
    },
    {
      kind: 'para',
      text: 'Beneath the glycocalyx sit the appendages proper \u2014 and the honest way to read them is as one census at one scale. Three structures share the surface in this lesson: the fimbriae (many, short, sticky), the pili (few, longer, tubular), and the flagella (the motors). Figure F2 draws all three to one scale before the prose takes them one at a time.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fimbriae \u2014 the bristles of attachment',
      text: 'Fimbriae are small bristle-like fibres that sprout from the cell surface: 3\u201310 nm wide, 100\u2013500 per cell on a fimbriated strain, much shorter than flagella. Their job is ATTACHMENT \u2014 to host tissues, to surfaces, to the rocks in streams.',
    },
    {
      kind: 'para',
      text: 'The count is the point: hundreds of tiny anchors beat one long rope for grip. A fimbriated E. coli clinging to an intestinal wall or a urinary-tract surface holds on by the forest, not by the rope. NCERT\u2019s example is worth carrying to the exam: fimbriae help the cell attach to solid surfaces \u2014 the rock in the stream and the host tissue are the book\u2019s own two witnesses.',
    },
    {
      kind: 'para',
      text: 'The clinical register of the fimbriae is where the census earns its keep. The specific adhesins of fimbriated strains decide WHERE a bacterium can settle \u2014 which tissue, which surface, which host \u2014 and settling is the first act of any infection. Strip the fimbriae and the strain may still swim beautifully and starve anyway: nothing it can grip, nowhere it can stay. That is why the fimbriae are a vaccine and drug target in the literature \u2014 block the bristles and you block the handshake \u2014 and why the exam boards ask the census with the JOBS attached, not the numbers alone.',
    },
    {
      kind: 'para',
      text: 'The forest arithmetic deserves one honest look, because 100\u2013500 bristles is a census, not a decoration. A bristle 3\u201310 nm wide grips with molecular forces; one bristle alone holds almost nothing, and a handful can be washed off. But hundreds of them sharing a cell surface multiply the grip by their number \u2014 the force of attachment scales with the count \u2014 and the forest, unlike the single rope, survives the loss of a few members. Attachment by the hundred is also attachment with redundancy across surfaces: some bristles meet the tissue, some the mucus, some the rock, and the cell does not need every one of them to land successfully.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pili \u2014 the tubes of exchange and twitching',
      text: 'Pili are elongated tubular structures built of a special protein, PILIN: longer and far fewer than fimbriae \u2014 the sex pili come 1\u201310 per cell. The sex pilus builds the conjugation bridge through which DNA transfers (the transfer\u2019s arithmetic lands in lesson 2.4); type IV pili do the opposite job \u2014 grappling-hook motion across a surface, called twitching motility.',
    },
    {
      kind: 'para',
      text: 'The historical anchor is Lederberg and Tatum\u2019s 1946 discovery of bacterial conjugation: two cells met, and genetic markers crossed from one to the other. The bridge they needed was the sex pilus. Keep the 1946 date, keep the pilin name, keep the count 1\u201310 \u2014 the transfer census itself waits for lesson 2.4, where the plasmid that rides it takes the stage.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1946 \u2014 the year bacteria were caught handing things over',
      text: 'Joshua Lederberg and Edward Tatum mixed two auxotrophic E. coli strains and recovered prototrophic cells \u2014 the first proof that bacteria exchange genetic material. The pilus bridge and the F plasmid that rides it were worked out in the decade after; the 1958 Nobel priced the discovery.',
    },
    {
      kind: 'para',
      text: 'One naming honesty before the flagellum: the fimbriae\u2013pili vocabulary is not perfectly tidy across the literature. Some texts use PILI for all the surface tubes and FIMBRIAE for the short ones; others reserve PILUS for the conjugation apparatus and call everything else fimbriae. This book follows the NCERT grammar \u2014 fimbriae the small bristle-like fibres of attachment, pili the elongated tubular structures of exchange \u2014 and pins the sex pili as the pili proper. When an exam question from another board uses the words differently, the counts settle the argument: 100\u2013500 sticky bristles against 1\u201310 conjugation tubes is the distinction no vocabulary can blur.',
    },
    {
      kind: 'para',
      text: 'The twitching motility of the type IV pili is the pili\u2019s second craft, and it earns its name honestly: the pilus extends, docks its tip onto the surface, then retracts like a grappling hook being hauled in \u2014 and the cell drags itself forward in jerks, the twitches the name records. It is NOT swimming: no medium is crossed, only a surface is walked, and the engine is the pilus\u2019s own retraction rather than any rotary motor. Keep the two motion words apart in the exam\u2019s vocabulary: swimming belongs to the flagellum\u2019s screw; twitching belongs to the pilus\u2019s hook.',
    },
    {
      kind: 'para',
      text: 'And then the flagellum \u2014 the surface\u2019s one moving part, and the lesson\u2019s spine. A motile bacterium carries from one to a thousand helical filaments, each a rigid propeller turned at its base by a motor small enough to sit inside the wall the cell already has.',
    },
    {
      kind: 'figure',
      svg: fig23C2(),
      caption: 'The appendage census at one scale: a fimbriae forest (3\u201310 nm wide, 100\u2013500 per cell), a single sex pilus (longer, 1\u201310 per cell) and a flagellum (filament ~20 nm thick, the motor at its base). One cell, three jobs: stick, hand over, swim.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The flagellum \u2014 filament, hook, basal body',
      text: 'The bacterial flagellum is a helical filament about 20 nm thick, built of a single protein, FLAGELLIN. The filament is joined by a flexible HOOK to the BASAL BODY \u2014 the rod-and-rings assembly anchored in the envelope that turns as the motor\u2019s rotor.',
    },
    {
      kind: 'para',
      text: 'The filament\u2019s craft is worth one more paragraph because it explains the flagellum\u2019s growth habit: the filament GROWS AT ITS TIP. Flagellin subunits are not added at the base \u2014 they travel up a hollow channel INSIDE the filament, from the cytoplasm where they are made to the far end where they lock on. The filament is therefore both the propeller and its own delivery tube, and a filament can extend for microns on a cell that is itself two microns long. No other structure in the prokaryote\u2019s wardrobe builds that way, and the exam boards price the fact: the flagellum grows by adding subunits at the tip, through the filament\u2019s own core.',
    },
    {
      kind: 'para',
      text: 'The filament itself never bends under the motor\u2019s torque \u2014 it is a rigid screw; the hook is the universal joint that lets the screw point while the base spins. The basal body\u2019s rings are where the anatomy meets the wall\u2019s chemistry from lesson 2.2, and the census is the exam\u2019s favourite: a Gram-negative cell\u2019s basal body carries FOUR rings \u2014 L in the lipopolysaccharide, P in the peptidoglycan, MS and C in the membrane\u2019s plane and the cytoplasm; a Gram-positive cell has no outer membrane, so its basal body carries only TWO \u2014 MS and C. The extra rings are exactly the extra layers the Gram-negative envelope puts on top of the wall.',
    },
    {
      kind: 'para',
      text: 'What do the rings actually DO? The MS ring is the rotor\u2019s heart \u2014 the turning part \u2014 and the C ring at its cytoplasmic side carries the switch proteins that decide the direction; the L and P rings of the Gram-negative body are bushings: bearings the rotor spins through as it crosses the outer membrane and the peptidoglycan. The stator units (MotA/MotB) stand in the wall, clamped still, and generate the torque across the rotor\u2019s surface. The exam\u2019s shorthand \u2014 four rings versus two \u2014 is therefore not anatomy trivia; it is the motor\u2019s own blueprint reading of the envelope it lives in.',
    },
    { kind: 'figure', svg: fig23C3(), caption: 'The ring census: the Gram-negative basal body turns inside four rings (L, P, MS, C \u2014 one pair per extra envelope layer), the Gram-positive body inside two (MS, C). The count reads the envelope\u2019s own table from lesson 2.2.' },
    {
      kind: 'derivation',
      title: 'The motor \u2014 a proton-driven rotary engine',
      statement: 'Show that the flagellar motor is a proton-driven rotary engine, and convert its top speed honestly.',
      steps: [
        { label: 'the stator', explanation: 'Around the rotor sit the stator units \u2014 MotA/MotB complexes anchored to the peptidoglycan wall, conducting protons (H\u207a) across the plasma membrane.' },
        { label: 'the fuel', explanation: 'Each proton that streams through a stator hands a small pulse of torque to the rotor \u2014 the motor runs on the proton-motive force, the same battery the respiratory chain charges (its chemistry belongs to the metabolism books).' },
        { label: 'the speed', explanation: 'At light load the motor turns up to about 300 revolutions per second \u2014 and the conversion is the exam\u2019s arithmetic: 300 rev/s \u00d7 60 s/min = 18,000 rpm.' },
        { label: 'the cost', explanation: 'At top speed the flow is of the order of a thousand protons per revolution \u2014 an honest magnitude, not a decimal: the motor burns ions by the thousand to turn a screw by the metre.' },
        { label: 'the verdict', explanation: 'Thus one rotary engine, bolted through the envelope, drives the whole filament \u2014 no muscle, no ATP directly at the rotor: proton flow becomes rotation, and rotation becomes swimming.' },
      ],
      result: 'The flagellar motor is a proton-driven rotary engine: MotA/MotB stators, up to $300 \\text{ rev/s} = 18{,}000 \\text{ rpm}$, of the order of $10^3$ protons per revolution.',
    },
    {
      kind: 'para',
      text: 'How fast does the cell actually travel? The swimming register pins a speed of about 20\u201330 µm/s; take the pin at 25 µm/s. At the census cell\u2019s 2 µm length that is $25/2 = 12.5$ body lengths per second \u2014 a fraction the motor\u2019s 300 revolutions per second makes plausible: about one revolution per 12.5 body lengths at the pin speed. A one-second run carries the cell roughly 25 µm, more than twelve of itself ahead. For honesty\u2019s frame: an Olympic sprinter covers about five body lengths per second \u2014 the bacterium doubles it.',
    },
    {
      kind: 'para',
      text: 'Keep the motor\u2019s two ledgers separate in the mind. The ROTATION ledger belongs to the motor alone: up to about 300 revolutions per second, 18,000 rpm, at light load \u2014 the filament\u2019s screw turns hundreds of times each second. The TRANSLATION ledger belongs to the cell: 25 µm of water crossed per second, 12.5 body lengths. The two are coupled by the screw\u2019s geometry \u2014 a freer-spinning screw converts less of each revolution into travel, which is why the 300-revolutions figure and the 12.5-lengths figure are honest TOGETHER but not interchangeable. Examiners like pairing them precisely because conflating them is the standard error.',
    },
    {
      kind: 'formula',
      name: 'The swimming ledger',
      latex: '\\frac{25\\ \\mu\\text{m/s}}{2\\ \\mu\\text{m}} = 12.5\\ \\text{body lengths per second}',
      note: 'speed 20\u201330 µm/s pinned at 25; the census cell is 2 µm long; a ~1 s run spans ~25 µm',
    },
    {
      kind: 'para',
      text: 'The motor\u2019s cleverest trick is that it can turn BOTH ways, and the two directions mean two behaviours \u2014 run-and-tumble, the swimming style the exam boards quote.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Run-and-tumble \u2014 the two-mode swim',
      text: 'Counter-clockwise rotation (CCW) bundles the peritrichous filaments into one screw and the cell RUNS \u2014 for about 1 second, roughly 25 µm. Clockwise rotation (CW) breaks the bundle; the cell TUMBLES in place \u2014 for about 0.1 s \u2014 and leaves pointing a new random direction. Runs carry; tumbles re-aim.',
    },
    { kind: 'figure', svg: fig23C4(), caption: 'The run-and-tumble path: straight runs (~1 s each, ~25 µm at pin speed) joined by near-stationary tumbles (~0.1 s). Up an attractant gradient the runs lengthen \u2014 chemotaxis is the bias, not a new gear.' },
    {
      kind: 'para',
      text: 'Chemotaxis is the honesty on top of the two modes: the cell cannot aim, it can only BIAS. When an attractant\u2019s concentration rises along the run, the relay proteins (CheA and CheY \u2014 named once here, their phosphorylation cascade belongs to ch.9\u2019s signalling) keep the motor counter-clockwise longer: the run lengthens, the tumble waits. Down the gradient the opposite. The path in Figure F4 bends toward the food not by steering but by statistics \u2014 long runs this way, short runs that way.',
    },
    {
      kind: 'para',
      text: 'Why does the smallest cell steer by statistics instead of by aiming? The Brownian honesty: at two microns, the cell is small enough that water itself shakes it \u2014 molecules bombarding the rod rotate it noticeably within a second of swimming, and any fine aim would be blurred before it could be held. A long run followed by a random re-aim is not a design compromise; it is the ONLY navigation a two-micron hull can honestly run. The run-and-tumble grammar is Brownian physics worn as behaviour, and that is the deepest sentence this lesson can print.',
    },
    {
      kind: 'para',
      text: 'One more census closes the lesson \u2014 the placement grammar the exam loves. Where the cell wears its flagella is a naming system of four words, and every one of them is a one-glimpse answer.',
    },
    {
      kind: 'table',
      caption: 'The -trichous census: flagellar placement and its named examples',
      head: ['term', 'the placement', 'the drawn example', 'the exam witness'],
      rows: [
        ['monotrichous', 'a single flagellum at one pole', 'one filament, one end', 'the polar swimmer (Vibrio\u2019s craft)'],
        ['amphitrichous', 'one flagellum at EACH pole', 'two filaments, opposite ends', 'the reversible register'],
        ['lophotrichous', 'a TUFT of flagella at one (or both) pole(s)', 'a bundle at one end', 'the tufted swimmer'],
        ['peritrichous', 'flagella ALL OVER the surface', 'filaments everywhere', 'E. coli and Salmonella \u2014 the census cell\u2019s own craft'],
      ],
    },
    {
      kind: 'para',
      text: 'Our census cell E. coli is peritrichous \u2014 a hundred or so filaments scattered over the rod, bundling counter-clockwise into one effective screw for each run. Salmonella rides the same grammar. The placement words are descriptive, not functional: peritrichous E. coli and polar Vibrio swim equally well; the grammar just names where the motors bolt on.',
    },
    {
      kind: 'para',
      text: 'How does a hundred scattered filaments become ONE screw? The bundle is the answer, and the counter-clockwise sense is its maker: when every motor on the cell turns CCW, the left-handed helical filaments spin in the sense that draws them together behind the swimming rod \u2014 a single coherent bundle pushing the cell straight ahead. Flip any of them to CW and its filament leaves the bundle, the screw disintegrates, and the cell spins in place \u2014 the tumble. Run-and-tumble is therefore not a separate apparatus; it is the same peritrichous forest read at two rotation senses.',
    },
    {
      kind: 'para',
      text: 'So the surface closes its census: the glycocalyx sticks and shields (capsule organized, slime loose), the fimbriae grip by the hundred (3\u201310 nm, 100\u2013500 per cell), the pili exchange and twitch (pilin tubes, 1\u201310 sex pili), and the flagellum swims by rotary proton budget (four rings Gram-negative, two Gram-positive; 18,000 rpm; 12.5 body lengths per second; runs of ~1 s and tumbles of ~0.1 s). The appendix that hangs off all of it \u2014 the plasmid that rides the sex pilus and the spore that outlives the cell \u2014 is lesson 2.4\u2019s register.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two confusions the exam plants',
      text: 'FIRST: fimbriae are not pili \u2014 fimbriae are many (100\u2013500), short and sticky; pili are few (the sex pili 1\u201310), longer and tubular, built of pilin. SECOND: direction decides behaviour \u2014 CCW rotation runs, CW rotation tumbles; a student who reverses the pair fails the chemotaxis question.',
    },
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 \u2014 the motor\u2019s conversion: revolutions per second into revolutions per minute and into body lengths per second',
      steps: [
        'Take: the motor\u2019s top speed at light load, pinned at about 300 revolutions per second.',
        'Split: convert to revolutions per minute \u2014 1 minute is 60 seconds, so multiply by 60.',
        'Compute: 300 \u00d7 60 = 18,000 revolutions per minute \u2014 the flagellar motor\u2019s honest rpm census.',
        'Now, take the swimming speed at the pin value, 25 µm/s, and the census cell\u2019s length, 2 µm.',
        'Split: body lengths per second = swimming speed \u00f7 cell length = 25 \u00f7 2.',
        'Compute: 25 \u00f7 2 = 12.5 body lengths per second.',
        'Check: a one-second run carries the cell 25 µm \u2014 more than twelve of itself ahead; against the human sprinter\u2019s roughly five body lengths per second, the bacterium doubles it.',
        'Hence the motor spins at up to 18,000 rpm and drives the cell at 12.5 body lengths per second.',
      ],
      answer: '300 rev/s = 18,000 rpm; 25 µm/s at a 2 µm cell = 12.5 body lengths per second',
      figures: [
        { caption: 'The conversion\u2019s two bars: the motor\u2019s rpm census and the cell\u2019s body-lengths-per-second ledger.', svg: sol23C2() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 \u2014 one second of swimming: what the run-and-tumble clock covers',
      steps: [
        'Take: runs of about 1 second and tumbles of about 0.1 second, at the pin speed of 25 µm/s.',
        'Split: a full run\u2019s distance = speed \u00d7 time = 25 \u00d7 1.',
        'Compute: 25 µm per run \u2014 more than twelve cell-lengths forward.',
        'Now, a tumble\u2019s cost = 25 \u00d7 0.1.',
        'Compute: 2.5 µm \u2014 a tenth of the run\u2019s ground, spent entirely on changing direction.',
        'Check: a swim of ten tumbles and ten runs spends about 10 \u00d7 0.1 = 1 s tumbling and 10 s running \u2014 direction shopping costs ten percent of the clock.',
        'Hence the run is the investment (25 µm) and the tumble is the premium (2.5 µm) the cell pays to re-aim.',
      ],
      answer: 'a run covers ~25 µm, a tumble ~2.5 µm \u2014 the direction premium is about a tenth of the clock',
      figures: [
        { caption: 'The second\u2019s timing strip: run (CCW), tumble (CW), run \u2014 with the 0.5 s and 0.8 s marks.', svg: sol23C3() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 3 \u2014 the appendage census: sorting the three structures by diameter, count and job',
      steps: [
        'Take: the three surface structures \u2014 fimbriae, pili and flagella.',
        'Split by diameter: fimbriae 3\u201310 nm; the flagellum\u2019s filament about 20 nm; the pilus tube similar in gauge but far longer.',
        'Split by count: fimbriae 100\u2013500 per cell; sex pili 1\u201310 per cell; flagella one to a thousand by species \u2014 our census cell\u2019s hundred or so.',
        'Split by job: fimbriae ATTACH (tissues, rocks); pili EXCHANGE and twitch (the conjugation bridge, the grappling hook); flagella SWIM (the rotary motor).',
        'Now, test the pairs that share a job: none do \u2014 that is the census\u2019s point; each structure owns one verb.',
        'Check: the ring census rides the same table \u2014 four rings (L, P, MS, C) where the envelope has an outer membrane, two (MS, C) where it does not.',
        'Hence the sort: sticky forest (fimbriae), tubular courier (pilus), proton-driven screw (flagellum).',
      ],
      answer: 'fimbriae 100\u2013500 sticky / pili 1\u201310 exchange-and-twitch / flagella ~20 nm screws \u2014 one verb each',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner \u2014 where this lesson is asked',
      text: 'NEET prices the surface register line for line: glycocalyx, fimbriae, pili, flagella and the 70S motility grammar are direct NCERT sentences. The ring census (4 vs 2) and the -trichous matching are medical-entrance staples; A-Level, IB and AP Biology ask the run-and-tumble logic; NEET PG adds the quellung type-test to the capsule register.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself \u2014 the surface census',
      items: [
        {
          q: 'The basal body of a Gram-NEGATIVE flagellum carries how many rings, and which?',
          options: [
            'two rings \u2014 MS and C only',
            'three rings \u2014 L, P and MS',
            'three rings \u2014 L, MS and C',
            'four rings \u2014 L, P, MS and C',
            'five rings \u2014 L, P, M, S and C',
          ],
          answer: 3,
          explain: 'The Gram-negative envelope has an outer membrane and a peptidoglycan layer above the plasma membrane, and the basal body puts one ring in each: L in the LPS, P in the peptidoglycan, MS in the membrane\u2019s plane and C in the cytoplasm. Two rings (MS, C) is the GRAM-POSITIVE count \u2014 their walls lack the outer layers; three-ring lists name rings that do not exist.',
        },
        {
          q: 'At the census cell \u2014 E. coli, 2 µm long \u2014 swimming at the pin speed of 25 µm/s is:',
          options: [
            'about 2.5 body lengths per second',
            'about 6 body lengths per second',
            'about 10 body lengths per second',
            'about 12.5 body lengths per second',
            'about 25 body lengths per second',
          ],
          answer: 3,
          explain: 'Body lengths per second = swimming speed \u00f7 cell length = 25 \u00f7 2 = 12.5. The 25 option confuses µm per second with body lengths; 2.5 divides by the width (0.5 µm would give 50, not 2.5); 6 and 10 are the sprinter\u2019s neighbourhood, and the bacterium doubles it.',
        },
        {
          q: 'Which pairing of glycocalyx form and property is correct?',
          options: [
            'capsule \u2014 organized and firmly attached',
            'capsule \u2014 loose and unorganized',
            'slime layer \u2014 organized and firmly attached',
            'slime layer \u2014 the antiphagocytic register of S. pneumoniae',
            'capsule \u2014 built of flagellin',
          ],
          answer: 0,
          explain: 'The capsule is the ORGANIZED, firmly attached glycocalyx; the slime layer is the loose, unorganized form. B and C swap the properties; D credits the slime layer with the capsule\u2019s antiphagocytic job (S. pneumoniae\u2019s capsule is the classic); flagellin builds flagella, not any glycocalyx.',
        },
        {
          q: 'During run-and-tumble swimming, switching the motor from CCW to CW rotation:',
          options: [
            'speeds the run up the attractant gradient',
            'breaks the filament bundle and re-aims the cell',
            'reverses the proton flow through the MotA/MotB stator',
            'adds the L and P rings to the basal body',
            'stops the motor for a full second',
          ],
          answer: 1,
          explain: 'CCW bundles the peritrichous filaments into one screw (the run); CW breaks the bundle and the cell tumbles in place for about 0.1 s, leaving pointed a new direction. A reverses the chemotaxis logic (attractants lengthen CCW runs); C misreads the switch (the motor reverses direction, not the proton flow); D invents rings on demand; a tumble is ~0.1 s, not a second.',
        },
        {
          q: 'The sex pilus\u2019s job \u2014 whose transfer arithmetic lands in lesson 2.4 \u2014 is:',
          options: [
            'primary attachment to host tissues',
            'twitching motility across a surface',
            'spinning the filament bundle',
            'storing phosphate as volutin granules',
            'building the conjugation bridge for DNA transfer',
          ],
          answer: 4,
          explain: 'The sex pilus (1\u201310 per cell, built of pilin) constructs the conjugation bridge through which plasmid DNA transfers \u2014 F+ \u00d7 F\u2212, the census lesson 2.4 completes. A is the fimbriae\u2019s job; B is type IV pili\u2019s; C is the flagellar bundle\u2019s; volutin is an inclusion body, nothing to do with pili.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The surface census \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the two forms of the glycocalyx and state the ONE property that separates them.',
              solution: [
                'Take: the glycocalyx is the coating outside the cell wall.',
                'Split: the organized, firmly attached form is the CAPSULE; the loose, unorganized form is the SLIME LAYER.',
                'Check: the chemistry is sugar in both \u2014 the separator is organization, not composition.',
                'Hence: capsule organized and attached; slime layer loose and shed.',
              ],
              answer: 'capsule (organized, attached) and slime layer (loose) \u2014 separated by organization',
            },
            {
              q: 'Which protein builds the flagellar filament, and about how thick is it?',
              solution: [
                'Take: the filament is the propeller the motor turns.',
                'Split: it is built of a single protein \u2014 FLAGELLIN.',
                'Compute: the filament\u2019s gauge is about 20 nm.',
                'Hence: flagellin, ~20 nm thick.',
              ],
              answer: 'flagellin; the filament is about 20 nm thick',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Sort the three surface structures \u2014 fimbriae, sex pili, flagella \u2014 by COUNT per cell, and name each one\u2019s job.',
              solution: [
                'Take: the census numbers from the lesson\u2019s table.',
                'Split: fimbriae 100\u2013500 per cell \u2014 the attachment forest.',
                'Split: sex pili 1\u201310 per cell \u2014 the conjugation bridge.',
                'Split: flagella one to a thousand by species (E. coli: a hundred or so) \u2014 the rotary swim.',
                'Hence: hundreds sticky, a few exchanging, the motors swimming \u2014 one verb per structure.',
              ],
              answer: 'fimbriae 100\u2013500 attach; sex pili 1\u201310 conjugate; flagella swim',
              figures: [{ caption: 'The three appendages at their common relative scale \u2014 the count and job under each.', svg: fig23C2() }],
            },
            {
              q: 'A fimbriated E. coli is stripped of its fimbriae by mutation; its flagella are untouched. What everyday functions does it lose, and which does it keep?',
              solution: [
                'Take: fimbriae attach; flagella swim.',
                'Split: WITHOUT fimbriae the cell loses grip \u2014 no anchoring to host tissue, no film on the stream rock.',
                'Now, the flagella are intact, so swimming is untouched: runs and tumbles continue.',
                'Check: the glycocalyx is a separate layer \u2014 capsule or slime survives the mutation.',
                'Hence: it loses attachment, keeps swimming and keeps its coating.',
              ],
              answer: 'loses attachment; keeps swimming and its glycocalyx',
            },
            {
              q: 'Why is the capsule called the physician\u2019s problem rather than the microbiologist\u2019s ornament? One sentence with the register named.',
              solution: [
                'Take: the capsule\u2019s job list \u2014 antiphagocytic, typed by serology.',
                'Split: engulfing cells slip off the coat, so the capsule makes the bacterium harder to clear.',
                'Now, the quellung reaction turns the same coat into an identity test.',
                'Hence: the capsule is a virulence register (S. pneumoniae, 90+ serotypes) AND a diagnostic one \u2014 the physician\u2019s problem and tool at once.',
              ],
              answer: 'antiphagocytic (harder to clear) yet quellung-typed \u2014 virulence and diagnosis in one coat',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Convert a motor speed of 250 revolutions per second into revolutions per minute.',
              solution: [
                'Take: 1 minute = 60 seconds.',
                'Split: rpm = rev/s \u00d7 60.',
                'Compute: 250 \u00d7 60 = 15,000 rpm.',
                'Hence: 250 rev/s is 15,000 rpm \u2014 just under the motor\u2019s pinned top of 18,000.',
              ],
              answer: '15,000 rpm',
            },
            {
              q: 'At the census cell (2 µm long), what swimming speed in µm/s corresponds to 20 body lengths per second? Is it within the pinned 20\u201330 µm/s band?',
              solution: [
                'Take: body lengths per second = speed \u00f7 length.',
                'Split: speed = 20 \u00d7 2 µm/s.',
                'Compute: 40 µm/s.',
                'Check: the pinned band is 20\u201330 µm/s (12.5 body lengths per second at the pin 25).',
                'Hence: 40 µm/s \u2014 above the band; the cell would need to swim faster than its honest census.',
              ],
              answer: '40 µm/s \u2014 outside the 20\u201330 band (too fast for the pinned census)',
            },
            {
              q: 'A Gram-positive cell\u2019s basal body carries two rings; a Gram-negative\u2019s carries four. Name the extra rings and the envelope layers each sits in.',
              solution: [
                'Take: the Gram-negative envelope adds an outer membrane (with LPS) and a peptidoglycan layer above the plasma membrane.',
                'Split: the L ring sits in the lipopolysaccharide; the P ring in the peptidoglycan.',
                'Now, MS and C are the shared pair \u2014 membrane plane and cytoplasm \u2014 present in BOTH walls.',
                'Check: Gram-positive walls have no outer membrane, hence no outer rings.',
                'Hence: the extras are L (LPS) and P (peptidoglycan); the count reads lesson 2.2\u2019s envelope table.',
              ],
              answer: 'L ring in the LPS and P ring in the peptidoglycan \u2014 the Gram-negative extras',
              figures: [{ caption: 'The ring census bars \u2014 four against two, with the ring names.', svg: sol23C1() }],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A student claims: \u201cAn attractant makes the motor spin clockwise, steering the cell toward the food.\u201d Kill the claim with the mechanism, precisely.',
              solution: [
                'Take: the two modes \u2014 CCW runs, CW tumbles.',
                'Split: the cell has NO steering gear; it cannot aim at a gradient.',
                'Now, an attractant rising along the run keeps the motor CCW longer (the CheA/CheY relay biases the switch): the RUN lengthens.',
                'Compute: longer runs toward the food, unchanged tumbles elsewhere \u2014 a statistical bias, not an aim.',
                'Check: CW is the tumble \u2014 promoting it would RE-AIM the cell randomly, not toward anything.',
                'Hence: the claim fails twice \u2014 wrong direction (CW tumbles) and wrong mechanism (bias, not steering).',
              ],
              answer: 'attractants lengthen CCW runs (a bias); CW is the tumble \u2014 there is no steering',
            },
            {
              q: 'Two cultures swim at 25 µm/s: one is the 2 µm census rod, the other a 5 µm rod of the same species. Same speed \u2014 same body-lengths ledger? Compute both.',
              solution: [
                'Take: the ledger is speed \u00f7 length.',
                'Split: the census cell \u2014 25 \u00f7 2 = 12.5 body lengths per second.',
                'Split: the longer rod \u2014 25 \u00f7 5 = 5 body lengths per second.',
                'Now, the µm speeds are identical but the RELATIVE ledgers differ by 2.5\u00d7.',
                'Hence: no \u2014 12.5 against 5; body lengths per second is a per-size currency, not an absolute one.',
              ],
              answer: '12.5 vs 5 body lengths per second \u2014 the ledger is size-relative',
            },
            {
              q: 'Name the placement grammar for a cell with (a) one flagellum at each pole, (b) a tuft at one pole, (c) flagella all over \u2014 and place E. coli.',
              solution: [
                'Take: the four -trichous words.',
                'Split: (a) one at EACH pole \u2014 amphitrichous.',
                'Split: (b) a TUFT at one pole \u2014 lophotrichous.',
                'Split: (c) all over \u2014 peritrichous.',
                'Now, the census cell: flagella scattered over the rod \u2014 peritrichous (Salmonella rides the same word).',
                'Hence: amphitrichous, lophotrichous, peritrichous; E. coli peritrichous.',
              ],
              answer: '(a) amphitrichous, (b) lophotrichous, (c) peritrichous; E. coli peritrichous',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Design the ONE experiment that separates fimbriae\u2019s job from the flagellum\u2019s in a motile, fimbriated strain. State the mutation, the assay and the verdict table.',
              solution: [
                'Take: the two jobs \u2014 attach (fimbriae) and swim (flagella).',
                'Split: mutate ONE structure at a time; never both in one strain.',
                'Now, strain A: fimbriae knocked out, flagella intact. Assay: wash a surface gently \u2014 the cells detach (no grip); swim through a capillary \u2014 they still migrate.',
                'Split: strain B: flagella paralysed (motor dead), fimbriae intact. Assay: the surface grip holds; the capillary shows no migration.',
                'Check: the double mutant detaches AND cannot swim \u2014 the two assays are independent.',
                'Hence: attachment lives in the fimbriae, swimming in the motor \u2014 one mutation, one function lost, each time.',
              ],
              answer: 'single-structure mutants, wash-assay vs capillary-assay \u2014 grip follows fimbriae, swimming follows the motor',
            },
            {
              q: 'The motor turns 300 rev/s and costs of the order of a thousand protons per revolution. Estimate the proton budget per second at top speed, and state what engine this makes the flagellum.',
              solution: [
                'Take: 300 revolutions per second, ~10\u00b3 protons per revolution.',
                'Split: budget = 300 \u00d7 1,000.',
                'Compute: 3 \u00d7 10\u2075 protons per second streamed through the stators.',
                'Now, each proton hands its pulse of torque from the proton-motive force \u2014 the ion gradient, not ATP at the rotor.',
                'Hence: about three hundred thousand protons a second \u2014 the flagellum is a proton-driven rotary engine, the ion-motive register.',
              ],
              answer: '~3 \u00d7 10\u2075 protons per second \u2014 a proton-driven rotary engine',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A mutant\u2019s motor spins CCW continuously (never switches). Predict its path and its chemotactic fate, with the mechanism named at each step.',
              solution: [
                'Take: the switch law \u2014 CCW runs, CW tumbles.',
                'Split: a permanent CCW motor bundles the filaments forever: one unending run.',
                'Now, no tumbles means no re-aiming: the path is a near-straight line with only Brownian wobble.',
                'Split: chemotaxis works BY lengthening runs up gradients \u2014 but a run that never ends cannot be lengthened; the bias has no lever.',
                'Check: the mutant swims fast and goes nowhere useful \u2014 it overshoots every gradient and cannot turn back.',
                'Hence: a straight, purposeless path; chemotaxis dies with the tumble, because the tumble is the aiming event.',
              ],
              answer: 'one endless run \u2014 chemotaxis abolished, for the tumble is the re-aim',
            },
            {
              q: 'Argue from the ring census backwards: a newly discovered bacterium\u2019s basal body carries the MS and C rings plus an L ring but no P ring. What does that predict about its envelope, and how would the Gram stain read it?',
              solution: [
                'Take: the census\u2019s logic \u2014 a ring for each layer the envelope wears.',
                'Split: L sits in lipopolysaccharide \u2014 so an outer membrane EXISTS: the cell is Gram-negative-class.',
                'Split: no P ring means the peptidoglycan sits where a ring was not built \u2014 an unusual wall layout (no ring in that layer).',
                'Now, the stain: an outer membrane with LPS plus a thin peptidoglycan predicts the crystal-violet\u2013iodine complex washes out on decolorization \u2014 PINK, Gram-negative.',
                'Check: the two-ring body (MS, C) would have predicted a Gram-positive purple instead.',
                'Hence: predict an LPS-bearing envelope with an atypical wall; the stain reads Gram-negative \u2014 and the wall\u2019s oddity is exactly what the missing P ring records.',
              ],
              answer: 'an outer membrane exists (L ring) but the wall carries no P ring \u2014 predict a Gram-negative pink stain with an atypical wall',
            },
          ],
        },
      ],
    },
  ],
}


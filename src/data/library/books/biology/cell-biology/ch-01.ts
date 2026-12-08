import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 1 "The Theory and the Tools" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 3, 2026-11-30 — the ALL-SUBJECTS
 * rotation slot 2: biology, the shelf's FIRST written lessons; the whole
 * chapter as a four-seat swarm, one lesson per seat).
 *
 * The four seats: 1.1 'The Doctrine's Arc' (cell101 — 89/89, 9,630 words,
 * 4 body + 3 solution figures; Hooke's exact arithmetic chain 60 -> 1080
 * -> 1,166,400 -> 1,259,712,000, Leeuwenhoek's ~275x single lenses, the
 * Schleiden/Schwann/Remak/Virchow arc with the priority honesty, the
 * Redi-Spallanzani-Pasteur ladder); 1.2 'Resolution against Magnification'
 * (cell102 — 39/39 via the amendment-5 double-retry seat + the
 * orchestrator-built engine, 6,214 words, 4 + 3 figures; Rayleigh 239.6 vs
 * Abbe 196.4 nm at green 550 nm / NA 1.4, violet 174.3, the 700-1400x
 * useful band, the Gram 1884 / Zernike 1953 / GFP 2008 / super-res 2014
 * register); 1.3 'The Two Electron Microscopes' (cell103 — 128/128, 9,567
 * words, 4 + 4 figures; the 3.70/2.51/1.96 pm ladder, the 50-100 nm
 * sections, the 1.118e-5-free TEM/SEM/cryo-EM craft, the 2017 Nobel
 * register); 1.4 "The Centrifuge's Layers" (cell104 — 183/183, 10,156
 * words, 5 + 4 figures; the 1,000/20,000/80,000 g Campbell ladder, RCF =
 * 1.118e-5 x r x RPM^2 with the 20,124 g instance and the quadruple law,
 * the 7-row marker table, the 8x/40% enrichment arithmetic, the
 * Claude-de Duve-Palade 1974 Nobel story).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch01-wip/pin_check_cell101.py
 * (86/86 GREEN) pins every number the chapter prints. Engine law held:
 * verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (cell1A..cell1D); the shipped lesson
 * objects are byte-pass-through from the parts.
 *
 * THE PLANNING-LEAK NOTE: the book plan's ch.1 plannedLessons carried a
 * fifth line, 'Unit 3: Cellular Energetics' — an AP-framework leak outside
 * this chapter's summary scope (energetics is priced in ch.5 'The Energy
 * Organelles' and the chemistry shelf's biochemistry book). The swap
 * dropped the leak at close time (the HSS-lane record-don't-trim precedent
 * honored here, in this comment, WORKLOG and the pointer history).
 */


/**
 * part-cell101.ts — the part file for CELL-BIOLOGY lesson 1.1
 * "The Doctrine's Arc" (EXAM-GAP LANE RUN 3, seat cell101, task 3-a).
 *
 * The lesson: how biology got its first and greatest generalisation —
 * Hooke's cork register (1665), Leeuwenhoek's animalcules (1674–1723),
 * Schleiden/Schwann/Remak/Virchow (1838–1855), the fall of spontaneous
 * generation (Redi 1668 → Pasteur 1859–1861), and the modern statement
 * with its honest edges and the resolution/size ladder.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch01-wip/
 * pin_check_cell101.py (86/86 GREEN) and re-audited by v-cell101.ts.
 * Palette + helper discipline: vivid warm table only, prefixed helpers
 * cell1A* so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c11 = {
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
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1A SVG helpers (plain text only — no $, no ASCII hyphen in      */
/* <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"> content: ranges use en dash, minus would be U+2212)          */
/* ------------------------------------------------------------------ */
const r1A = (v: number): number => Math.round(v * 10) / 10

const cell1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1ADot = (x: number, y: number, color = c11.ink, r = 3.4): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const cell1ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 1.8): string =>
  `<ellipse cx="${r1A(cx)}" cy="${r1A(cy)}" rx="${r1A(rx)}" ry="${r1A(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1ABlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1APath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1A(x)},${r1A(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.amber, w = 1.8, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1ALine(x1, y1, x2, y2, color, w, dash) + cell1AHead(x2, y2, a, color, 8.5)
}

const cell1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the cork register: sixty boxes to the eighteenth of an inch,   */
/* and the count chain Hooke grew from it (60→1080→1,166,400→cube)     */
/* ------------------------------------------------------------------ */
const cell1AFig1 = (o: { aria: string }): string => {
  const W = 980, H = 580
  const parts: string[] = []
  parts.push(cell1ATxt(490, 28, 'the cork register: sixty empty rooms to the eighteenth of an inch — and the count they start', 13, c11.ink, 'middle', '700'))
  /* the 1/18-inch strip: 60 tiny cells in a row */
  parts.push(cell1ATxt(256, 60, 'one eighteenth of an inch of cork — 60 cells across (Observation XVIII, 1665)', 12, c11.tealInk, 'middle', '700'))
  parts.push(cell1ABlock(60, 72, 392, 30, c11.paper, c11.green, 1.8))
  for (let i = 0; i < 60; i++) parts.push(cell1ABlock(62 + i * 6.5, 74, 5.6, 26, c11.white, c11.green, 1.2))
  parts.push(cell1ALine(62, 110, 454, 110, c11.amber, 1.8))
  parts.push(cell1ALine(62, 104, 62, 116, c11.amber, 1.8))
  parts.push(cell1ALine(454, 104, 454, 116, c11.amber, 1.8))
  parts.push(cell1ATxt(256, 132, '60 cells to the strip — so 60 × 18 = 1,080 cells to the whole inch', 12, c11.amber, 'middle', '700'))
  /* the zoom: six cells drawn large, thick dead walls, hollow middles */
  parts.push(cell1ATxt(256, 168, 'zooming in: what Hooke actually saw', 12, c11.tealInk, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    const bx = 62 + i * 66
    parts.push(cell1ABlock(bx, 182, 56, 56, c11.white, c11.green, 2))
    parts.push(cell1ABlock(bx + 12, 194, 32, 32, c11.paper, c11.sep, 1.4))
  }
  parts.push(cell1AArrow(150, 252, 118, 286, c11.amber, 1.8))
  parts.push(cell1ATxt(158, 300, 'thick DEAD WALL: the sealed box itself', 11.5, c11.ink, 'start', '700'))
  parts.push(cell1ATxt(158, 318, 'hollow middle: the living contents', 11.5, c11.tealInk, 'start'))
  parts.push(cell1ATxt(158, 336, 'had dried away before his eye arrived', 11.5, c11.tealInk, 'start'))
  /* the count chain, right side: three step panels */
  parts.push(cell1ARect(520, 72, 420, 84, c11.panel, c11.amber, 2))
  parts.push(cell1ATxt(730, 100, 'STEP 1 · LENGTH', 12, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(730, 128, '60 × 18 = 1,080 cells to the inch', 14.5, c11.orange, 'middle', '700'))
  parts.push(cell1AArrow(730, 158, 730, 176, c11.amber, 1.8))
  parts.push(cell1ARect(520, 178, 420, 84, c11.panel, c11.amber, 2))
  parts.push(cell1ATxt(730, 206, 'STEP 2 · AREA', 12, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(730, 234, '1,080² = 1,166,400 to the square inch', 14.5, c11.orange, 'middle', '700'))
  parts.push(cell1AArrow(730, 264, 730, 282, c11.amber, 1.8))
  parts.push(cell1ARect(520, 284, 420, 84, c11.panel, c11.amber, 2))
  parts.push(cell1ATxt(730, 312, 'STEP 3 · VOLUME', 12, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(730, 340, '1,080³ = 1,259,712,000 to the cubic inch', 14.5, c11.orange, 'middle', '700'))
  /* the verdict bands */
  parts.push(cell1ARect(40, 356, 460, 116, c11.panel2, c11.green, 1.8))
  parts.push(cell1ATxt(270, 384, 'the honest read of the cork', 12.5, c11.green, 'middle', '700'))
  parts.push(cell1ATxt(270, 408, 'the word cell (cellula, a little room) named the WALLS:', 12, c11.ink))
  parts.push(cell1ATxt(270, 430, 'dead, empty compartments of cork tissue —', 12, c11.ink))
  parts.push(cell1ATxt(270, 452, 'not the living contents of a plant cell', 12, c11.tealInk))
  parts.push(cell1ARect(520, 384, 420, 100, c11.panel2, c11.orange, 1.8))
  parts.push(cell1ATxt(730, 410, 'Micrographia\u2019s own sum:', 12.5, c11.orange, 'middle', '700'))
  parts.push(cell1ATxt(730, 434, '\u201cabove twelve hundred Millions\u201d of rooms', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(730, 458, 'to a cubic inch of cork — the first reasoned', 12, c11.tealInk))
  parts.push(cell1ATxt(730, 478, 'estimate of how small the cell\u2019s world is', 12, c11.tealInk))
  parts.push(cell1ATxt(490, 516, 'the chain: 60 per 1/18 inch → 1,080 per inch → 1,166,400 per square inch → 1,259,712,000 per cubic inch', 12, c11.teal, 'middle', '700'))
  parts.push(cell1ATxt(490, 544, 'one count grown in three moves: multiply by 18, square, cube — arithmetic as a form of attention', 12, c11.teal))
  return cell1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the doctrine timeline: 1665 → 1674/1723 → 1838/1839 →          */
/* 1852 → 1855, one dated axis                                         */
/* ------------------------------------------------------------------ */
const cell1AFig2 = (o: { aria: string }): string => {
  const W = 980, H = 370
  const parts: string[] = []
  const xY = (yr: number): number => 90 + (yr - 1660) * 4.05
  parts.push(cell1ATxt(490, 28, 'the doctrine\u2019s arc on one axis: from a cork register to a general law', 13, c11.ink, 'middle', '700'))
  /* axis */
  parts.push(cell1ALine(70, 200, 920, 200, c11.ink, 1.8))
  parts.push(cell1AHead(934, 200, 0, c11.ink, 10))
  /* 1665 Hooke — above */
  parts.push(cell1ARing(xY(1665), 200, 7, c11.orange, c11.amber, 1.8))
  parts.push(cell1ALine(xY(1665), 120, xY(1665), 191, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1665), 92, '1665 · Hooke', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1665), 112, 'cork — \u201ccell\u201d coined', 12, c11.tealInk))
  /* 1674–1723 Leeuwenhoek — below, as a span bar */
  parts.push(cell1ALine(xY(1674), 214, xY(1723), 214, c11.amber, 7))
  parts.push(cell1ARing(xY(1674), 214, 4.5, c11.paper, c11.amber, 2))
  parts.push(cell1ARing(xY(1723), 214, 4.5, c11.paper, c11.amber, 2))
  parts.push(cell1ATxt((xY(1674) + xY(1723)) / 2, 250, '1674–1723 · Leeuwenhoek', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt((xY(1674) + xY(1723)) / 2, 270, '≈190 letters: the animalcules,', 12, c11.tealInk))
  parts.push(cell1ATxt((xY(1674) + xY(1723)) / 2, 288, 'then the plaque bacteria (1683)', 12, c11.tealInk))
  /* 1838 Schleiden — above */
  parts.push(cell1ARing(xY(1838), 200, 7, c11.orange, c11.amber, 1.8))
  parts.push(cell1ALine(xY(1838), 172, xY(1838), 191, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1838) - 78, 148, '1838 · Schleiden', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1838) - 78, 168, 'plants: all plant tissue is cells', 12, c11.tealInk))
  /* 1839 Schwann — below */
  parts.push(cell1ARing(xY(1839), 200, 7, c11.orange, c11.amber, 1.8))
  parts.push(cell1ALine(xY(1839), 207, xY(1839) - 14, 244, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1839) - 86, 262, '1839 · Schwann', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1839) - 86, 282, 'animals: the same law', 12, c11.tealInk))
  /* 1852 Remak — above, higher row */
  parts.push(cell1ARing(xY(1852), 200, 7, c11.green, c11.amber, 1.8))
  parts.push(cell1ALine(xY(1852), 92, xY(1852), 191, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1852) - 62, 58, '1852 · Remak', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1852) - 62, 78, 'cells arise by division', 12, c11.tealInk))
  /* 1855 Virchow — below, right */
  parts.push(cell1ARing(xY(1855), 200, 7, c11.green, c11.amber, 1.8))
  parts.push(cell1ALine(xY(1855), 207, xY(1855) + 20, 244, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(924, 262, '1855 · Virchow', 12.5, c11.ink, 'end', '700'))
  parts.push(cell1ATxt(924, 282, 'omnis cellula e cellula', 12, c11.tealInk, 'end'))
  /* era brackets */
  parts.push(cell1ALine(xY(1665), 322, xY(1723), 322, c11.mid, 2))
  parts.push(cell1ATxt((xY(1665) + xY(1723)) / 2, 342, 'the instrument era: lenses first', 12, c11.mid, 'middle', '700'))
  parts.push(cell1ALine(xY(1838), 322, xY(1855), 322, c11.mid, 2))
  parts.push(cell1ATxt((xY(1838) + xY(1855)) / 2, 342, 'the doctrine decade, 1838–1855', 12, c11.mid, 'middle', '700'))
  parts.push(cell1ATxt(490, 362, '173 years of lenses before the law (1665 → 1838), then 17 years in which the law was stated, proved and completed', 12, c11.teal, 'middle', '700'))
  return cell1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the Pasteur swan-neck duel: intact bend sterile, broken neck   */
/* cloudy — 1859–1861                                                  */
/* ------------------------------------------------------------------ */
const cell1AFig3 = (o: { aria: string }): string => {
  const W = 980, H = 470
  const parts: string[] = []
  parts.push(cell1ATxt(490, 28, 'Pasteur\u2019s swan neck duel, 1859–1861: same broth, same air — one bend decides', 13, c11.ink, 'middle', '700'))
  /* left panel: intact neck */
  parts.push(cell1ARect(60, 56, 400, 334, c11.panel, c11.green, 2))
  parts.push(cell1AEllipse(260, 258, 70, 62, c11.white, c11.green, 1.8))
  parts.push(cell1AEllipse(260, 284, 52, 20, c11.faint, c11.teal, 1.8))
  parts.push(cell1ATxt(260, 288, 'broth: clear', 10.5, c11.tealInk, 'middle', '700'))
  /* the swan bend: outer tube then inner highlight */
  parts.push(cell1APath('M 252 200 L 252 130 Q 252 96 286 96 L 318 96 Q 346 96 346 124 L 346 156', c11.green, 9))
  parts.push(cell1APath('M 252 200 L 252 130 Q 252 96 286 96 L 318 96 Q 346 96 346 124 L 346 156', c11.white, 1.8))
  /* dust trapped at the bend */
  parts.push(cell1ADot(262, 118, c11.amber, 2.6))
  parts.push(cell1ADot(276, 103, c11.amber, 2.6))
  parts.push(cell1ADot(300, 104, c11.amber, 2.6))
  parts.push(cell1ADot(330, 112, c11.amber, 2.6))
  parts.push(cell1ADot(340, 130, c11.amber, 2.6))
  /* dust arrows from above, air arrow through the tip */
  parts.push(cell1AArrow(270, 62, 262, 90, c11.orange, 2))
  parts.push(cell1AArrow(334, 62, 341, 88, c11.orange, 2))
  parts.push(cell1ATxt(300, 50, 'dust + microbes settle', 11.5, c11.orange, 'middle', '700'))
  parts.push(cell1AArrow(430, 108, 356, 122, c11.amber, 1.8, '5 4'))
  parts.push(cell1ATxt(424, 94, 'air passes freely', 11.5, c11.amber, 'middle'))
  parts.push(cell1ATxt(260, 342, 'NECK INTACT', 13, c11.green, 'middle', '700'))
  parts.push(cell1ATxt(260, 360, 'air in, dust caught at the bend —', 12, c11.ink))
  parts.push(cell1ATxt(260, 377, 'the broth stays sterile, month after month', 12, c11.ink))
  /* divider note */
  parts.push(cell1ATxt(490, 210, 'the only', 11, c11.amber, 'middle', '700'))
  parts.push(cell1ATxt(490, 226, 'difference', 11, c11.amber, 'middle', '700'))
  parts.push(cell1ATxt(490, 244, 'one bend', 12, c11.orange, 'middle', '700'))
  /* right panel: broken neck */
  parts.push(cell1ARect(520, 56, 400, 334, c11.panel2, c11.red, 2))
  parts.push(cell1AEllipse(720, 258, 70, 62, c11.white, c11.red, 1.8))
  parts.push(cell1AEllipse(720, 284, 52, 20, c11.panel, c11.orange, 1.8))
  for (let i = 0; i < 9; i++) {
    const a = (i * 47) % 360
    const rr = 18 + (i % 3) * 9
    parts.push(cell1ADot(720 + rr * Math.cos((a * Math.PI) / 180), 284 + 13 * Math.sin((a * Math.PI) / 180), c11.orange, 2.4))
  }
  parts.push(cell1ATxt(703.7, 264.6, 'broth: cloudy', 10.5, c11.orange, 'middle', '700'))
  /* broken stub of neck */
  parts.push(cell1APath('M 712 200 L 712 128', c11.green, 9))
  parts.push(cell1APath('M 712 200 L 712 128', c11.white, 1.8))
  parts.push(cell1ALine(700, 130, 724, 126, c11.red, 2))
  parts.push(cell1ATxt(748, 118, 'snapped off', 11.5, c11.red, 'start', '700'))
  /* dust falling straight in */
  parts.push(cell1AArrow(712, 62, 712, 116, c11.orange, 1.8))
  parts.push(cell1ADot(709, 150, c11.amber, 2.6))
  parts.push(cell1ADot(715, 172, c11.amber, 2.6))
  parts.push(cell1ADot(710, 190, c11.amber, 2.6))
  parts.push(cell1ATxt(712, 50, 'dust falls straight in', 11.5, c11.orange, 'middle', '700'))
  parts.push(cell1ATxt(720, 342, 'NECK BROKEN', 13, c11.red, 'middle', '700'))
  parts.push(cell1ATxt(720, 360, 'dust and microbes reach the broth —', 12, c11.ink))
  parts.push(cell1ATxt(720, 377, 'microbial growth clouds it within days', 12, c11.ink))
  /* bottom verdict */
  parts.push(cell1ATxt(490, 420, 'break the bend and life appears in days: the source was the particles riding the dust, never the air itself', 12.5, c11.tealInk, 'middle', '700'))
  parts.push(cell1ATxt(490, 444, 'the last refuge of spontaneous generation — \u201cvital air\u201d — falls with the intact flask, which lets air in and stays clean', 12, c11.teal))
  return cell1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the resolution/size ladder: eye / LM / TEM bands against the   */
/* cell-size register on one logarithmic nanometre axis                 */
/* ------------------------------------------------------------------ */
const cell1AFig4 = (o: { aria: string }): string => {
  const W = 980, H = 480
  const parts: string[] = []
  const xS = (nm: number): number => 110 + (Math.log10(nm) + 1) * 115
  parts.push(cell1ATxt(490, 28, 'the resolution ladder: three instruments, five objects, one logarithmic axis (nanometres)', 13, c11.ink, 'middle', '700'))
  /* ratio chips in the header zone */
  parts.push(cell1ARect(500, 44, 142, 24, c11.panel, c11.amber, 1.6))
  parts.push(cell1ATxt(571, 60, 'eye → LM × 500', 11.5, c11.amber, 'middle', '700'))
  parts.push(cell1ARect(650, 44, 158, 24, c11.panel, c11.amber, 1.6))
  parts.push(cell1ATxt(729, 60, 'LM → TEM × 1,000', 11.5, c11.amber, 'middle', '700'))
  parts.push(cell1ARect(816, 44, 130, 24, c11.panel, c11.orange, 1.6))
  parts.push(cell1ATxt(881, 60, 'eye → TEM × 500,000', 11, c11.orange, 'middle', '700'))
  /* instrument bands */
  parts.push(cell1ARect(xS(100000), 96, xS(1000000) - xS(100000), 16, c11.panel2, c11.amber, 1.8))
  parts.push(cell1ATxt(xS(1000000) - 6, 90, 'EYE — resolves 0.1 mm and up', 11.5, c11.ink, 'end', '700'))
  parts.push(cell1ARect(xS(200), 146, xS(1000000) - xS(200), 16, c11.panel2, c11.amber, 1.8))
  parts.push(cell1ATxt(xS(200) + 10, 158, 'LIGHT MICROSCOPE — 200 nm and up', 11.5, c11.ink, 'start', '700'))
  parts.push(cell1ARect(xS(0.2), 196, xS(1000000) - xS(0.2), 16, c11.panel2, c11.amber, 1.8))
  parts.push(cell1ATxt(xS(0.2) + 10, 208, 'BIO TEM — 0.2 nm and up (the electron beam)', 11.5, c11.ink, 'start', '700'))
  /* the axis */
  parts.push(cell1ALine(100, 292, 930, 292, c11.ink, 1.8))
  parts.push(cell1AHead(942, 292, 0, c11.ink, 9))
  const ticks: Array<[number, string]> = [
    [0.1, '0.1 nm'], [1, '1 nm'], [10, '10 nm'], [100, '100 nm'],
    [1000, '1 µm'], [10000, '10 µm'], [100000, '100 µm'], [1000000, '1 mm'],
  ]
  for (const [nm, lab] of ticks) {
    parts.push(cell1ALine(xS(nm), 286, xS(nm), 298, c11.ink, 1.8))
    parts.push(cell1ATxt(xS(nm), 314, lab, 10.5, c11.amber, 'middle'))
  }
  /* objects below the axis: dotted drop lines, then staggered rows */
  parts.push(cell1ALine(xS(100), 300, xS(100), 344, c11.amber, 1.4, '2 3'))
  parts.push(cell1ARing(xS(100), 350, 6, c11.orange, c11.red, 1.8))
  parts.push(cell1ATxt(xS(100) - 12, 354, 'mycoplasma 0.1 µm — 100 nm, smallest cell (TEM only)', 11.5, c11.ink, 'end', '700'))
  parts.push(cell1ALine(xS(500), 300, xS(500), 366, c11.amber, 1.4, '2 3'))
  parts.push(cell1ALine(xS(5000), 300, xS(5000), 366, c11.amber, 1.4, '2 3'))
  parts.push(cell1ARect(xS(500), 370, xS(5000) - xS(500), 12, c11.panel, c11.amber, 1.8))
  parts.push(cell1ATxt((xS(500) + xS(5000)) / 2, 400, 'bacteria 0.5–5 µm (LM sees the larger; TEM all)', 11.5, c11.ink, 'middle'))
  parts.push(cell1ALine(xS(10000), 300, xS(10000), 410, c11.amber, 1.4, '2 3'))
  parts.push(cell1ALine(xS(95000), 300, xS(95000), 410, c11.amber, 1.4, '2 3'))
  parts.push(cell1ARect(xS(10000), 414, xS(95000) - xS(10000), 12, c11.panel, c11.green, 1.8))
  parts.push(cell1ATxt((xS(10000) + xS(95000)) / 2, 444, 'eukaryotic cells 10–100 µm (LM comfortable)', 11.5, c11.ink, 'middle'))
  parts.push(cell1ALine(800, 426, 800, 450, c11.amber, 1.4, '2 3'))
  parts.push(cell1ARect(794, 452, 12, 12, c11.orange, c11.red, 1.8))
  parts.push(cell1ATxt(786, 462, 'egg ~100 µm — the eye\u2019s exact limit (0.1 mm)', 11.5, c11.tealInk, 'end', '700'))
  parts.push(cell1ATxt(384, 96, 'finer and finer — every band below swallows every band above', 11.5, c11.teal, 'end', '700'))
  return cell1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the 1080³ chain as growing bars               */
/* ------------------------------------------------------------------ */
const cell1AS1 = (o: { aria: string }): string => {
  const W = 760, H = 320
  const parts: string[] = []
  const bars: Array<[number, number, string, string]> = [
    [70, 36, '60', 'cells per 1/18 inch'],
    [250, 72, '1,080', '× 18 → per inch'],
    [430, 128, '1,166,400', 'squared → per square inch'],
    [610, 208, '1,259,712,000', 'cubed → per cubic inch'],
  ]
  parts.push(cell1ATxt(380, 28, 'Hooke\u2019s chain as bars: each step multiplies, squares or cubes the one before', 12.5, c11.ink, 'middle', '700'))
  for (const [x, h, val, lab] of bars) {
    parts.push(cell1ABlock(x, 260 - h, 110, h, c11.panel, c11.green, 2))
    parts.push(cell1ATxt(x + 55, 252 - h, val, 12.5, c11.orange, 'middle', '700'))
    parts.push(cell1ATxt(x + 55, 280, lab, 11, c11.ink))
  }
  parts.push(cell1ALine(60, 260, 740, 260, c11.ink, 2))
  parts.push(cell1AArrow(186, 226, 244, 196, c11.amber, 2))
  parts.push(cell1AArrow(366, 182, 424, 146, c11.amber, 2))
  parts.push(cell1AArrow(546, 106, 604, 64, c11.amber, 2))
  parts.push(cell1ATxt(380, 306, 'the last bar towers past twelve hundred million: 1,259,712,000 rooms in one cubic inch of cork', 12, c11.tealInk, 'middle'))
  return cell1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: Redi's three jars (open, sealed, gauze)       */
/* ------------------------------------------------------------------ */
const cell1AS2 = (o: { aria: string }): string => {
  const W = 780, H = 330
  const parts: string[] = []
  const jar = (x: number): void => {
    parts.push(cell1ABlock(x, 130, 110, 140, c11.white, c11.ink, 1.8))
    parts.push(cell1ABlock(x + 30, 112, 50, 18, c11.white, c11.ink, 1.8))
    parts.push(cell1AEllipse(x + 55, 246, 42, 14, c11.panel, c11.amber, 1.8))
    parts.push(cell1ATxt(x + 55, 250, 'meat', 10, c11.ink, 'middle', '700'))
  }
  parts.push(cell1ATxt(390, 28, 'Redi\u2019s 1668 register: three jars, one variable — access to flies', 12.5, c11.ink, 'middle', '700'))
  /* jar 1: open */
  jar(70)
  parts.push(cell1ADot(105, 92, c11.orange, 4))
  parts.push(cell1ADot(145, 84, c11.orange, 4))
  parts.push(cell1ALine(97, 88, 113, 88, c11.ink, 1.2))
  parts.push(cell1ALine(137, 80, 153, 80, c11.ink, 1.2))
  parts.push(cell1ATxt(125, 66, 'flies walk straight in', 11.5, c11.orange, 'middle', '700'))
  parts.push(cell1ADot(100, 238, c11.red, 2.4))
  parts.push(cell1ADot(112, 234, c11.red, 2.4))
  parts.push(cell1ADot(124, 232, c11.red, 2.4))
  parts.push(cell1ATxt(125, 296, 'OPEN', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(125, 314, 'maggots appear', 12, c11.red, 'middle', '700'))
  /* jar 2: sealed */
  jar(330)
  parts.push(cell1ABlock(324, 104, 122, 10, c11.ink, c11.ink, 1.6))
  parts.push(cell1ATxt(385, 66, 'no fly can enter', 11.5, c11.amber, 'middle', '700'))
  parts.push(cell1ATxt(385, 86, '— but no air either', 11.5, c11.amber, 'middle'))
  parts.push(cell1ATxt(385, 296, 'SEALED', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(385, 314, 'nothing appears', 12, c11.green, 'middle', '700'))
  /* jar 3: gauze */
  jar(590)
  parts.push(cell1ABlock(584, 104, 122, 10, c11.paper, c11.amber, 2))
  for (let i = 0; i < 8; i++) parts.push(cell1ALine(586 + i * 15, 106, 586 + i * 15, 112, c11.amber, 1.2))
  parts.push(cell1ADot(625, 88, c11.orange, 4))
  parts.push(cell1ADot(665, 92, c11.orange, 4))
  parts.push(cell1ALine(617, 84, 633, 84, c11.ink, 1.2))
  parts.push(cell1ALine(657, 88, 673, 88, c11.ink, 1.2))
  parts.push(cell1ATxt(645, 66, 'flies come — and stop at the gauze', 11.5, c11.orange, 'middle', '700'))
  parts.push(cell1ATxt(676.2, 81.7, 'air still enters', 11.5, c11.tealInk, 'middle'))
  parts.push(cell1ATxt(645, 296, 'GAUZE BOUND', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(645, 314, 'no maggots: the fly, not the air', 12, c11.green, 'middle', '700'))
  return cell1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the three principles as an ascending ladder   */
/* ------------------------------------------------------------------ */
const cell1AS3 = (o: { aria: string }): string => {
  const W = 780, H = 320
  const parts: string[] = []
  parts.push(cell1ATxt(390, 28, 'the doctrine as a ladder: each principle carries the next', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ARect(60, 190, 210, 96, c11.panel, c11.green, 2))
  parts.push(cell1ATxt(165, 218, 'PRINCIPLE I', 12.5, c11.green, 'middle', '700'))
  parts.push(cell1ATxt(165, 242, 'every organism is built', 12, c11.ink))
  parts.push(cell1ATxt(165, 260, 'of one or more cells', 12, c11.ink))
  parts.push(cell1ARect(285, 130, 210, 96, c11.panel, c11.amber, 2))
  parts.push(cell1ATxt(390, 158, 'PRINCIPLE II', 12.5, c11.amber, 'middle', '700'))
  parts.push(cell1ATxt(390, 182, 'the cell is the basic unit', 12, c11.ink))
  parts.push(cell1ATxt(390, 200, 'of structure and function', 12, c11.ink))
  parts.push(cell1ARect(510, 70, 210, 96, c11.panel, c11.orange, 2))
  parts.push(cell1ATxt(615, 98, 'PRINCIPLE III', 12.5, c11.orange, 'middle', '700'))
  parts.push(cell1ATxt(615, 122, 'every cell arises from', 12, c11.ink))
  parts.push(cell1ATxt(615, 140, 'an earlier cell', 12, c11.ink))
  parts.push(cell1ATxt(615, 158, 'omnis cellula e cellula', 12, c11.tealInk, 'middle', '700'))
  parts.push(cell1AArrow(272, 220, 283, 200, c11.mid, 2))
  parts.push(cell1AArrow(497, 160, 508, 140, c11.mid, 2))
  parts.push(cell1ATxt(390, 306, 'I and II say what organisms are made of; III says where cells come from — Remak showed it (1852), Virchow said it (1855)', 12, c11.tealInk, 'middle'))
  return cell1ASvg(W, H, o.aria, parts)
}


/**
 * part-cell102.ts — part file for CELL-BIOLOGY lesson 1.2
 * "Resolution against Magnification" (EXAM-GAP LANE RUN 3, seat cell102,
 * task 3-b, third attempt).
 *
 * The lesson: the compound microscope's anatomy, the magnification product,
 * why magnification alone is empty, the diffraction limit (Abbe + Rayleigh,
 * the ~200 nm wall), the staining/contrast register (H&E, Gram 1884, Giemsa,
 * phase contrast 1953, DIC, fluorescence + GFP 2008, confocal), and how
 * SIM/STED/PALM/STORM broke the wall (Nobel 2014) to 20–100 nm.
 *
 * Pinned numbers re-checked by seat census; palette vivid warm table only;
 * helpers prefixed cell1B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c12 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / merged verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators, discs
  faint: '#5eead4', // faint dots, secondary fills
  white: '#ffffff',
  paper: '#fffdf5',
}
const f12 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1B SVG helpers (plain text only inside <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"> — no $, no TeX;   */
/* ranges use en dash, minus would be U+2212, strokes >= 1.2)          */
/* ------------------------------------------------------------------ */
const r1B = (v: number): number => Math.round(v * 10) / 10

const cell1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c12.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f12}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c12.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1BDot = (x: number, y: number, color = c12.ink, r = 3.4): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${color}"/>`

const cell1BRing = (x: number, y: number, r: number, stroke: string, w = 1.6, fill = 'none'): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1BBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1BPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1B(x)},${r1B(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c12.amber, w = 1.8, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1BLine(x1, y1, x2, y2, color, w, dash) + cell1BHead(x2, y2, a, color, 8.5)
}

const cell1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — compound microscope anatomy with the ray path                  */
/* ------------------------------------------------------------------ */
const cell1BFig1 = (): string => {
  const parts: string[] = []
  /* light path, bottom to top (amber rays) */
  parts.push(cell1BLine(455, 540, 430, 398, c12.amber, 1.8))
  parts.push(cell1BLine(525, 540, 550, 398, c12.amber, 1.8))
  parts.push(cell1BLine(490, 540, 490, 400, c12.amber, 1.8))
  parts.push(cell1BLine(430, 392, 484, 424, c12.amber, 1.8))
  parts.push(cell1BLine(550, 392, 496, 424, c12.amber, 1.8))
  parts.push(cell1BLine(490, 422, 434, 338, c12.amber, 1.8))
  parts.push(cell1BLine(490, 422, 546, 338, c12.amber, 1.8))
  parts.push(cell1BLine(434, 334, 466, 164, c12.amber, 1.8))
  parts.push(cell1BLine(546, 334, 514, 164, c12.amber, 1.8))
  parts.push(cell1BLine(466, 160, 482, 88, c12.amber, 1.8))
  parts.push(cell1BLine(514, 160, 498, 88, c12.amber, 1.8))
  parts.push(cell1BArrow(490, 78, 490, 38, c12.orange, 1.8))
  parts.push(cell1BTxt(503, 44, 'to the eye', 11.5, c12.orange, 'start', '700'))
  /* eyepiece */
  parts.push(cell1BRect(455, 80, 70, 78, c12.white, c12.ink, 1.8))
  parts.push(cell1BLine(467, 104, 513, 104, c12.teal, 1.8))
  parts.push(cell1BLine(472, 138, 508, 138, c12.teal, 1.8))
  parts.push(cell1BTxt(545, 96, 'eyepiece — 10× magnification', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(545, 116, 'the lens you look through', 11, c12.tealInk, 'start', '600'))
  /* body tube */
  parts.push(cell1BLine(462, 162, 462, 298, c12.amber, 1.8))
  parts.push(cell1BLine(518, 162, 518, 298, c12.amber, 1.8))
  parts.push(cell1BTxt(430, 232, 'body tube', 12, c12.ink, 'end', '700'))
  /* nosepiece + objective */
  parts.push(cell1BRect(452, 300, 76, 26, c12.panel, c12.orange, 2))
  parts.push(cell1BEll())
  parts.push(cell1BTxt(560, 314, 'objectives: 4× · 10× · 40× · 100×', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(560, 334, '(the 100× works through oil)', 11, c12.tealInk, 'start', '600'))
  /* stage + specimen */
  parts.push(cell1BBlock(310, 436, 360, 14, c12.paper, c12.ink, 2))
  parts.push(cell1BBlock(474, 424, 32, 9, c12.orange, c12.orange, 1.4))
  parts.push(cell1BTxt(296, 450, 'stage', 12, c12.ink, 'end', '700'))
  parts.push(cell1BTxt(600, 430, 'specimen', 12, c12.orange, 'start', '700'))
  /* condenser */
  parts.push(cell1BTxt(398, 396, 'condenser — focuses the light cone', 12, c12.tealInk, 'end', '700'))
  /* illuminator */
  parts.push(cell1BRect(420, 540, 140, 50, c12.panel2, c12.amber, 1.8))
  parts.push(cell1BTxt(490, 570, 'illuminator', 12.5, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(490, 624, 'light path: illuminator → condenser → specimen → objective → eyepiece', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(980, 640, 'Compound microscope anatomy: illuminator, condenser, stage with specimen, objective turret, body tube and eyepiece, with the amber ray path climbing the optical axis', parts)
}

/* ellipse used only by F1 (condenser + objective lenses) */
function cell1BEll(): string {
  const a = `<ellipse cx="490" cy="392" rx="64" ry="12" fill="${'#ffffff'}" stroke="${'#0d9488'}" stroke-width="2"/>`
  const b = `<ellipse cx="490" cy="340" rx="60" ry="13" fill="${'#ffffff'}" stroke="${'#ea580c'}" stroke-width="2"/>`
  return a + b
}

/* ------------------------------------------------------------------ */
/* F2 — Airy discs: resolved pair versus merged pair                   */
/* ------------------------------------------------------------------ */
const cell1BFig2 = (): string => {
  const parts: string[] = []
  /* left panel: resolved */
  parts.push(cell1BTxt(255, 56, 'resolved — two Airy discs, a dip between them', 12.5, c12.tealInk, 'middle', '700'))
  for (const cx of [210, 300]) {
    parts.push(cell1BRing(cx, 200, 44, c12.sep, 1.6))
    parts.push(cell1BRing(cx, 200, 34, c12.amber, 1.6))
    parts.push(cell1BRing(cx, 200, 24, c12.orange, 2, c12.sep))
    parts.push(cell1BDot(cx, 200, c12.orange, 4))
  }
  parts.push(cell1BTxt(210, 272, 'point A', 11.5, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(300, 272, 'point B', 11.5, c12.ink, 'middle', '700'))
  parts.push(cell1BLine(120, 400, 400, 400, c12.ink, 1.8))
  parts.push(cell1BLine(120, 400, 120, 340, c12.ink, 1.8))
  parts.push(cell1BPath('M 130 395 C 170 395 185 350 210 350 C 235 350 243 384 255 384 C 267 384 275 350 300 350 C 325 350 340 395 380 395', c12.teal, 1.8))
  parts.push(cell1BTxt(260, 430, 'two peaks — the eye reads two objects', 11.5, c12.ink, 'middle', '600'))
  /* right panel: merged */
  parts.push(cell1BTxt(688, 56, 'merged — the discs overlap into one blob', 12.5, c12.red, 'middle', '700'))
  for (const cx of [670, 706]) {
    parts.push(cell1BRing(cx, 200, 34, c12.sep, 1.6))
    parts.push(cell1BRing(cx, 200, 24, c12.orange, 2, c12.sep))
    parts.push(cell1BDot(cx, 200, c12.orange, 4))
  }
  parts.push(cell1BTxt(688, 272, 'the two points print as one', 11.5, c12.red, 'middle', '700'))
  parts.push(cell1BLine(600, 400, 776, 400, c12.ink, 1.8))
  parts.push(cell1BLine(600, 400, 600, 340, c12.ink, 1.8))
  parts.push(cell1BPath('M 610 395 C 650 395 652 352 688 352 C 724 352 726 395 766 395', c12.teal, 1.8))
  parts.push(cell1BTxt(688, 430, 'one peak — one object perceived', 11.5, c12.ink, 'middle', '600'))
  parts.push(cell1BTxt(490, 462, 'Rayleigh: two points are just resolved when one peak sits on the first ring of the other', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(980, 470, 'Two Airy disc pairs: a resolved pair with two separated peaks and a dip, and a merged pair whose intensity profile shows a single hump', parts)
}

/* ------------------------------------------------------------------ */
/* F3 — numerical aperture cones: air versus oil                       */
/* ------------------------------------------------------------------ */
const cell1BFig3 = (): string => {
  const parts: string[] = []
  parts.push(cell1BTxt(480, 46, 'NA = n sin θ', 15, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(480, 72, 'the cone of light the lens can still catch grows with the refractive index n', 11.5, c12.teal, 'middle', '600'))
  /* left: dry objective in air */
  parts.push(cell1BPath('M 240 380 L 168 144 L 312 144 Z', c12.green, 2, '', c12.panel))
  parts.push(cell1BRect(150, 120, 180, 24, c12.white, c12.green, 1.8))
  parts.push(cell1BDot(240, 380, c12.orange, 5))
  parts.push(cell1BPath('M 268 348 Q 262 332 252 324', c12.amber, 1.6))
  parts.push(cell1BTxt(276, 352, 'θ', 13, c12.amber, 'start', '700'))
  parts.push(cell1BTxt(240, 430, 'air, n = 1.00 — narrow cone, NA up to about 0.95', 12, c12.ink, 'middle', '700'))
  /* right: oil immersion objective */
  parts.push(cell1BPath('M 720 380 L 510 144 L 930 144 Z', c12.orange, 2, '', c12.panel2))
  parts.push(cell1BRect(500, 120, 440, 24, c12.white, c12.orange, 1.8))
  parts.push(cell1BDot(720, 380, c12.orange, 5))
  parts.push(cell1BPath('M 762 344 Q 752 322 736 308', c12.amber, 1.6))
  parts.push(cell1BTxt(770, 350, 'θ', 13, c12.amber, 'start', '700'))
  parts.push(cell1BEll2())
  parts.push(cell1BTxt(778, 362, 'oil drop', 11, c12.tealInk, 'start', '700'))
  parts.push(cell1BTxt(720, 430, 'oil, n = 1.515 — wide cone, NA up to about 1.4', 12, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(490, 462, 'sin θ never exceeds 1, so NA can never exceed n — that is why oil exists at all', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(980, 470, 'Two acceptance cones drawn from the specimen to the objective: a narrow green cone in air and a wide orange cone through an oil drop, labelled with refractive indices', parts)
}

/* oil drop ellipse used only by F3 */
function cell1BEll2(): string {
  return `<ellipse cx="720" cy="362" rx="42" ry="10" fill="${'#5eead4'}" stroke="${'#0f766e'}" stroke-width="1.8"/>`
}

/* ------------------------------------------------------------------ */
/* F4 — the resolution ladder: eye to LM to super-res to TEM           */
/* ------------------------------------------------------------------ */
const cell1BFig4 = (): string => {
  const parts: string[] = []
  const x = (v: number): number => 150 + 130 * (v + 1) // log10 nanometres → x
  parts.push(cell1BTxt(490, 46, 'smallest detail each instrument can separate', 13, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(490, 72, 'log scale — each tenfold step finer slides the bar end this far left', 11.5, c12.teal, 'middle', '600'))
  /* row 1: eye */
  parts.push(cell1BBlock(150, 110, x(5) - 150, 26, c12.panel, c12.amber, 2))
  parts.push(cell1BTxt(168, 128, 'naked eye — 0.1 mm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(540, 172, '500× finer (100,000 ÷ 200)', 11.5, c12.orange, 'middle', '700'))
  /* row 2: light microscope */
  parts.push(cell1BBlock(150, 210, x(2.301) - 150, 26, c12.panel2, c12.orange, 2))
  parts.push(cell1BTxt(168, 228, 'light microscope — 200 nm (the wall)', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(540, 272, '2 to 10× finer', 11.5, c12.orange, 'middle', '700'))
  /* row 3: super-resolution */
  parts.push(cell1BBlock(150, 310, x(2) - 150, 26, c12.paper, c12.amber, 2))
  parts.push(cell1BBlock(x(1.301), 310, x(2) - x(1.301), 26, c12.sep, c12.amber, 2))
  parts.push(cell1BTxt(168, 328, 'super-resolution — 20 to 100 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(540, 372, '20 to 100× finer', 11.5, c12.orange, 'middle', '700'))
  /* row 4: TEM */
  parts.push(cell1BBlock(150, 410, x(-0.699) - 150, 26, c12.white, c12.red, 1.8))
  parts.push(cell1BTxt(212, 428, 'transmission electron microscope — 0.2 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(490, 466, 'LM → TEM = 200 ÷ 0.2 = 1,000× · eye → TEM = 100,000 ÷ 0.2 = 500,000×', 12, c12.tealInk, 'middle', '700'))
  return cell1BSvg(980, 480, 'Resolution ladder of four horizontal bars on a log scale: naked eye at 0.1 millimetres, light microscope at 200 nanometres, super-resolution at 20 to 100 nanometres, and transmission electron microscope at 0.2 nanometres', parts)
}

/* ------------------------------------------------------------------ */
/* S1 — magnification product bars (solution figure)                   */
/* ------------------------------------------------------------------ */
const cell1BSol1 = (): string => {
  const parts: string[] = []
  const bars: [number, number, string, string][] = [
    [90, 40, '40×', '4× objective'],
    [255, 100, '100×', '10× objective'],
    [420, 400, '400×', '40× objective'],
    [585, 1000, '1000×', '100× oil objective'],
  ]
  parts.push(cell1BTxt(380, 40, 'total magnification with the 10× eyepiece (objective × 10)', 13, c12.ink, 'middle', '700'))
  parts.push(cell1BLine(60, 340, 700, 340, c12.ink, 2))
  for (const [bx, mag, top, under] of bars) {
    const h = 90 * Math.log10(mag)
    const fill = mag === 1000 ? c12.panel2 : c12.panel
    const stroke = mag === 1000 ? c12.orange : c12.amber
    parts.push(cell1BBlock(bx, 340 - h, 120, h, fill, stroke, 2))
    parts.push(cell1BTxt(bx + 60, 340 - h - 10, top, 12.5, c12.ink, 'middle', '700'))
    parts.push(cell1BTxt(bx + 60, 360, under, 11, c12.tealInk, 'middle', '600'))
  }
  return cell1BSvg(760, 400, 'Four rising bars showing total magnification of 40, 100, 400 and 1000 for the 4, 10, 40 and 100 times objectives with a 10 times eyepiece', parts)
}

/* ------------------------------------------------------------------ */
/* S2 — NA as a right triangle (solution figure)                       */
/* ------------------------------------------------------------------ */
const cell1BSol2 = (): string => {
  const parts: string[] = []
  parts.push(cell1BTxt(380, 48, 'NA = n sin θ, drawn as a right triangle', 13.5, c12.ink, 'middle', '700'))
  parts.push(cell1BLine(260, 350, 260, 130, c12.orange, 1.8)) // vertical leg: NA
  parts.push(cell1BLine(260, 350, 620, 350, c12.ink, 1.8)) // base
  parts.push(cell1BLine(260, 130, 620, 350, c12.green, 1.8)) // hypotenuse: n
  parts.push(cell1BTxt(248, 240, 'NA = n sin θ', 12.5, c12.orange, 'end', '700'))
  parts.push(cell1BTxt(470, 222, 'hypotenuse = n (1.00 air · 1.33 water · 1.515 oil)', 12, c12.tealInk, 'start', '700'))
  parts.push(cell1BPath('M 580 350 Q 585 331 586 329', c12.amber, 1.8))
  parts.push(cell1BTxt(566, 336, 'θ', 13, c12.amber, 'end', '700'))
  parts.push(cell1BTxt(440, 376, 'the base is the lens axis; θ is the half angle of the widest cone the lens accepts', 11.5, c12.ink, 'middle', '600'))
  parts.push(cell1BTxt(380, 406, 'sin θ ≤ 1 always, so NA ≤ n — oil at 1.515 is why 1.4 sits close to the ceiling', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(760, 430, 'Right triangle relating numerical aperture to refractive index: the vertical leg is NA, the hypotenuse is n, and the angle theta sits at the base corner', parts)
}

/* ------------------------------------------------------------------ */
/* S3 — Rayleigh limit at 400 versus 550 nm (solution figure)          */
/* ------------------------------------------------------------------ */
const cell1BSol3 = (): string => {
  const parts: string[] = []
  parts.push(cell1BTxt(390, 46, 'same objective (NA 1.4), two wavelengths', 13, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(390, 72, 'd = 0.61 × λ ÷ NA', 12, c12.teal, 'middle', '600'))
  parts.push(cell1BBlock(70, 110, 239.6 * 2.4, 34, c12.panel, c12.amber, 2))
  parts.push(cell1BTxt(84, 132, 'Rayleigh limit at 550 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(70 + 239.6 * 2.4 + 10, 132, '239.6 nm', 12.5, c12.orange, 'start', '700'))
  parts.push(cell1BBlock(70, 210, 174.3 * 2.4, 34, c12.panel2, c12.orange, 2))
  parts.push(cell1BTxt(84, 232, 'Rayleigh limit at 400 nm', 12, c12.ink, 'start', '700'))
  parts.push(cell1BTxt(70 + 174.3 * 2.4 + 10, 232, '174.3 nm', 12.5, c12.orange, 'start', '700'))
  parts.push(cell1BTxt(390, 312, 'violet light sharpens the very same lens by 1.375×', 12.5, c12.ink, 'middle', '700'))
  parts.push(cell1BTxt(390, 338, 'the gain is exactly the wavelength ratio, 550 ÷ 400', 11.5, c12.tealInk, 'middle', '600'))
  return cell1BSvg(780, 370, 'Two horizontal bars comparing the Rayleigh limit of 239.6 nanometres at 550 nanometre light against 174.3 nanometres at 400 nanometre light through the same lens', parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * cell-biology — chapter 1 — lesson 1.3 "The Two Electron Microscopes"
 * (seat cell103 of the cellbio-ch01 authoring swarm; task 3-c).
 *
 * The lesson carries the pinned arithmetic register of the electron-microscope
 * family: the de Broglie wavelength ladder (3.70 pm at 100 kV = 0.0037 nm;
 * 2.51 pm at 200 kV; 1.96 pm at 300 kV; green light 550 nm, ratio
 * 550 / 0.0037 ≈ 148,649 — honestly "over 100,000×"); the bio-TEM working
 * resolution 0.2 nm = 2 Å; the TEM prep chain pinned station by station
 * (glutaraldehyde → osmium tetroxide → graded ethanol → epoxy resin →
 * ultramicrotome with glass or diamond knife → ~3 mm copper grid); SEM
 * secondary electrons and the 10–20 nm gold–palladium sputter coat;
 * cryo-EM vitrification near −190 °C and the 2017 Nobel chemistry
 * (Dubochet, Frank, Henderson) with the apoferritin map at 2.5 Å = 0.25 nm;
 * and the section arithmetic 15 µm ÷ 75 nm = 200 sections per cell.
 *
 * Prefix law: every helper and figure function carries the cell1C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c1c = {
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
  sep: '#fcd34d', // light separators, specimen slabs
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1c = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1C SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash)                                             */
/* ------------------------------------------------------------------ */
const r1c = (v: number): number => Math.round(v * 100) / 100

const cell1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1c(x)}" y="${r1c(y)}" font-family="${f1c}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1c.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${r1c(x1)}" y1="${r1c(y1)}" x2="${r1c(x2)}" y2="${r1c(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1CDot = (x: number, y: number, color = c1c.ink, r = 4): string =>
  `<circle cx="${r1c(x)}" cy="${r1c(y)}" r="${r}" fill="${color}"/>`

const cell1CPit = (x: number, y: number, r = 4.5): string =>
  `<circle cx="${r1c(x)}" cy="${r1c(y)}" r="${r}" fill="${c1c.white}" stroke="${c1c.amber}" stroke-width="1.6"/>`

const cell1CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r1c(x)}" cy="${r1c(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1CEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 1.8): string =>
  `<ellipse cx="${r1c(cx)}" cy="${r1c(cy)}" rx="${r1c(rx)}" ry="${r1c(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, rx = 0): string =>
  `<rect x="${r1c(x)}" y="${r1c(y)}" width="${r1c(w)}" height="${r1c(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1c(x)},${r1c(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1c.amber, w = 1.8, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1CLine(x1, y1, x2, y2, color, w, dash) + cell1CHead(x2, y2, a, color, 8.5)
}

const cell1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* an electromagnetic lens drawn as two facing wedges with a gap */
const cell1CLens = (cx: number, cy: number, half = 40, color = c1c.amber): string => {
  const parts: string[] = []
  parts.push(`<polygon points="${r1c(cx - half)},${r1c(cy - 25)} ${r1c(cx - 8)},${r1c(cy)} ${r1c(cx - half)},${r1c(cy + 25)}" fill="${c1c.panel2}" stroke="${color}" stroke-width="2"/>`)
  parts.push(`<polygon points="${r1c(cx + half)},${r1c(cy - 25)} ${r1c(cx + 8)},${r1c(cy)} ${r1c(cx + half)},${r1c(cy + 25)}" fill="${c1c.panel2}" stroke="${color}" stroke-width="2"/>`)
  return parts.join('')
}

/* a downward beam arrowhead sitting on the column axis */
const cell1CDown = (x: number, y: number, color = c1c.orange): string =>
  `<polygon points="${r1c(x - 6)},${r1c(y - 12)} ${r1c(x + 6)},${r1c(y - 12)} ${r1c(x)},${r1c(y)}" fill="${color}"/>`

/* ------------------------------------------------------------------ */
/* F1 — the TEM column stack                                           */
/* ------------------------------------------------------------------ */
const cell1CFig1 = (o: { aria: string }): string => {
  const W = 720, H = 700
  const p: string[] = []
  const ax = 280 // column axis
  p.push(cell1CTxt(360, 30, 'the TEM column: the stack a beam falls through', 13, c1c.ink, 'middle', '700'))
  // vacuum column outline
  // column outline ends at y 586: the three bottom texts (y 608+) sit clear of the side strokes (run-5 rider fix)
  p.push(cell1CRect(200, 66, 160, 520, c1c.panel, c1c.green, 1.8, 16))
  // electron gun: filament V + anode
  p.push(cell1CLine(268, 92, ax, 116, c1c.ink, 1.8))
  p.push(cell1CLine(292, 92, ax, 116, c1c.ink, 1.8))
  p.push(cell1CRect(256, 130, 48, 9, c1c.teal, c1c.tealInk, 2, 2))
  // the beam
  p.push(cell1CLine(ax, 118, ax, 556, c1c.orange, 1.8))
  p.push(cell1CDown(ax, 268))
  p.push(cell1CDown(ax, 416))
  p.push(cell1CDown(ax, 512))
  // condenser lens
  p.push(cell1CLens(ax, 214))
  // specimen grid
  p.push(cell1CRect(236, 298, 88, 13, c1c.sep, c1c.amber, 1.8))
  p.push(cell1CLine(260, 298, 260, 311, c1c.amber, 1.6))
  p.push(cell1CLine(280, 298, 280, 311, c1c.amber, 1.6))
  p.push(cell1CLine(300, 298, 300, 311, c1c.amber, 1.6))
  // objective lens
  p.push(cell1CLens(ax, 366))
  // projector lenses
  p.push(cell1CLens(ax, 462, 36))
  p.push(cell1CLens(ax, 500, 36))
  // fluorescent screen / camera
  p.push(cell1CRect(232, 556, 96, 26, c1c.paper, c1c.ink, 1.8, 4))
  p.push(cell1CEllipse(ax, 569, 18, 8, c1c.sep, c1c.amber, 1.8))
  // labels (right rail)
  p.push(cell1CTxt(392, 98, 'electron gun — the filament boils off electrons', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 136, 'anode — sets the accelerating voltage: 100–300 kV', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 210, 'condenser lens — shapes the illumination', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 298, 'specimen — 50–100 nm sections on a', 12, c1c.ink, 'start', '700'))
  p.push(cell1CTxt(392, 316, '~3 mm copper grid', 12, c1c.ink, 'start', '700'))
  p.push(cell1CTxt(392, 362, 'objective lens — forms the first image', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 474, 'projector lenses — magnify onto the screen', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(360, 608, 'fluorescent screen / digital camera — the image is read here', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(360, 640, 'electromagnetic lenses bend electrons the way glass bends light —', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(363.9, 662.5, 'and the whole stack sits under high vacuum, or air scatters the beam away', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F2 — TEM-vs-SEM signal geometry (two panels)                        */
/* ------------------------------------------------------------------ */
const cell1CFig2 = (o: { aria: string }): string => {
  const W = 900, H = 440
  const p: string[] = []
  p.push(cell1CTxt(450, 28, 'two geometries: the beam through, the beam off', 13, c1c.ink, 'middle', '700'))
  // panel A — TEM
  p.push(cell1CRect(30, 56, 400, 334, c1c.panel, c1c.green, 1.8, 12))
  p.push(cell1CTxt(230, 90, 'TEM — THE BEAM THROUGH', 13, c1c.ink, 'middle', '700'))
  p.push(cell1CTxt(230, 112, 'transmission: the beam crosses the specimen', 12, c1c.tealInk, 'middle'))
  p.push(cell1CArrow(230, 136, 230, 206, c1c.orange, 1.8))
  p.push(cell1CTxt(244, 178, 'electron beam', 12, c1c.orange, 'start', '700'))
  p.push(cell1CRect(120, 208, 220, 20, c1c.sep, c1c.amber, 1.8))
  p.push(cell1CTxt(230, 252, 'thin section: 50–100 nm', 12, c1c.ink, 'middle', '700'))
  p.push(cell1CArrow(230, 232, 230, 300, c1c.teal, 1.8))
  p.push(cell1CTxt(244, 274, 'transmitted electrons', 12, c1c.tealInk, 'start'))
  p.push(cell1CRect(150, 308, 160, 18, c1c.paper, c1c.ink, 1.8, 3))
  p.push(cell1CTxt(230, 352, 'the 2-D projection image forms beneath', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(230, 378, 'interior detail: the ultrastructure', 12.5, c1c.orange, 'middle', '700'))
  // panel B — SEM
  p.push(cell1CRect(470, 56, 400, 334, c1c.panel2, c1c.amber, 1.8, 12))
  p.push(cell1CTxt(670, 90, 'SEM — THE BEAM OFF', 13, c1c.ink, 'middle', '700'))
  p.push(cell1CTxt(670, 112, 'scanning: the beam rasters the surface', 12, c1c.tealInk, 'middle'))
  p.push(cell1CArrow(670, 136, 670, 236, c1c.orange, 1.8))
  p.push(cell1CTxt(656, 192, 'beam, rastered line by line', 12, c1c.orange, 'end', '700'))
  p.push(cell1CRect(560, 240, 220, 92, c1c.sep, c1c.amber, 1.8))
  p.push(cell1CLine(560, 240, 780, 240, c1c.amber, 2))
  p.push(cell1CDot(670, 240, c1c.red, 5.5))
  // secondary electrons flying off up-right
  p.push(cell1CArrow(674, 236, 700, 178, c1c.teal, 2))
  p.push(cell1CArrow(676, 234, 726, 158, c1c.teal, 2))
  p.push(cell1CArrow(678, 236, 748, 190, c1c.teal, 2))
  p.push(cell1CArrow(674, 232, 714, 140, c1c.teal, 2))
  p.push(cell1CTxt(586, 150, 'secondary electrons —', 12, c1c.tealInk, 'start', '700'))
  p.push(cell1CTxt(556, 170, 'the standard SEM signal', 12, c1c.tealInk, 'start'))
  p.push(cell1CTxt(670, 352, 'backscattered electrons (dashed): the composition register', 12, c1c.tealInk, 'middle'))
  p.push(cell1CArrow(672, 238, 796, 300, c1c.teal, 2, '6 5'))
  p.push(cell1CTxt(670, 378, 'surface detail: the topograph', 12.5, c1c.orange, 'middle', '700'))
  // global takeaway
  p.push(cell1CTxt(450, 418, 'one gun physics, two questions: TEM asks what is inside; SEM asks what the surface looks like', 12.5, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F3 — the TEM prep pipeline: five stations                           */
/* ------------------------------------------------------------------ */
const cell1CFig3 = (o: { aria: string }): string => {
  const W = 940, H = 320
  const p: string[] = []
  p.push(cell1CTxt(470, 28, 'the TEM prep chain: five stations from living tissue to loaded grid', 13, c1c.ink, 'middle', '700'))
  const bx = [20, 202, 384, 566, 748]
  const titles = ['FIX', 'DEHYDRATE', 'EMBED', 'SECTION', 'MOUNT']
  const lines: string[][] = [
    ['glutaraldehyde fixes', 'proteins; osmium', 'tetroxide fixes lipids'],
    ['graded ethanol,', '50% → 100%:', 'water out, alcohol in'],
    ['epoxy resin infiltrates,', 'then hardens into', 'a plastic block'],
    ['ultramicrotome with a', 'glass or diamond knife:', '50–100 nm slices'],
    ['sections float on water,', 'lift onto a ~3 mm', 'copper grid'],
  ]
  for (let i = 0; i < 5; i++) {
    const x = bx[i]!
    const fill = i % 2 === 0 ? c1c.panel : c1c.panel2
    const stroke = i % 2 === 0 ? c1c.green : c1c.amber
    p.push(cell1CRect(x, 76, 160, 140, fill, stroke, 1.8, 10))
    p.push(cell1CRing(x + 28, 104, 15, c1c.orange, c1c.amber, 2))
    p.push(cell1CTxt(x + 28, 109, String(i + 1), 13, c1c.white, 'middle', '700'))
    p.push(cell1CTxt(x + 80, 108, titles[i]!, 13, c1c.ink, 'middle', '700'))
    for (let k = 0; k < 3; k++) p.push(cell1CTxt(x + 80, 138 + 22 * k, lines[i]![k]!, 11.5, c1c.tealInk, 'middle'))
    if (i < 4) p.push(cell1CArrow(x + 162, 146, x + 180, 146, c1c.orange, 1.8))
  }
  p.push(cell1CTxt(470, 252, 'every station can add an artifact — the cryo-EM route keeps the specimen frozen instead', 12.5, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(470, 278, 'fixed → dehydrated → embedded → cut → mounted: chemically dead, but stable under the vacuum', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F4 — the resolution register (log band chart)                       */
/* ------------------------------------------------------------------ */
const cell1CFig4 = (o: { aria: string }): string => {
  const W = 900, H = 400
  const p: string[] = []
  const gx = (logv: number): number => 90 + (3 - logv) * 180
  p.push(cell1CTxt(450, 28, 'the resolution register: where each craft lands on the log ruler', 13, c1c.ink, 'middle', '700'))
  // axis
  p.push(cell1CLine(90, 250, 830, 250, c1c.ink, 1.8))
  for (const t of [[3, '1000'], [2, '100'], [1, '10'], [0, '1'], [-1, '0.1']] as Array<[number, string]>) {
    p.push(cell1CLine(gx(t[0]), 250, gx(t[0]), 258, c1c.ink, 1.8))
    p.push(cell1CTxt(gx(t[0]), 276, t[1], 12, c1c.ink, 'middle', '600'))
  }
  p.push(cell1CTxt(450, 302, 'smallest resolvable size, in nanometres — LOG scale (each step = tenfold)', 12, c1c.tealInk, 'middle'))
  // LM band: 200 nm → 1000 nm
  const lx0 = gx(3), lx1 = gx(Math.log10(200))
  p.push(cell1CRect(lx0, 192, lx1 - lx0, 24, c1c.panel, c1c.green, 1.8))
  p.push(cell1CTxt((lx0 + lx1) / 2, 180, 'LM: the 200 nm wall', 12, c1c.ink, 'middle', '700'))
  // SEM band: 1–10 nm
  const sx0 = gx(1), sx1 = gx(0)
  p.push(cell1CRect(sx0, 192, sx1 - sx0, 24, c1c.panel2, c1c.amber, 1.8))
  p.push(cell1CTxt((sx0 + sx1) / 2, 180, 'SEM: 1–10 nm on coated surfaces', 12, c1c.ink, 'middle', '700'))
  // cryo-EM marker: 0.25 nm
  const cx0 = gx(Math.log10(0.25))
  p.push(cell1CLine(cx0, 168, cx0, 250, c1c.teal, 2))
  p.push(cell1CTxt(cx0, 138, 'cryo-EM map: 0.25 nm', 12, c1c.tealInk, 'middle', '700'))
  p.push(cell1CTxt(cx0, 156, '= 2.5 Å, apoferritin, near-atomic', 11.5, c1c.tealInk, 'middle'))
  // TEM marker: 0.2 nm
  const tx0 = gx(Math.log10(0.2))
  p.push(cell1CLine(tx0, 170, tx0, 250, c1c.green, 2))
  p.push(cell1CLine(tx0, 250, tx0, 316, c1c.green, 2, '6 5'))
  p.push(cell1CTxt(tx0, 336, 'bio TEM: 0.2 nm (= 2 Å)', 12, c1c.green, 'middle', '700'))
  p.push(cell1CTxt(tx0, 354, 'the working resolution of stained sections', 11.5, c1c.tealInk, 'middle'))
  // honesty note
  p.push(cell1CTxt(450, 386, 'the 100-kV electron wave would allow ~0.004 nm — lenses, stain grain and beam damage spend most of that gain', 12.5, c1c.orange, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the wavelength bar ladder                     */
/* ------------------------------------------------------------------ */
const cell1CS1 = (o: { aria: string }): string => {
  const W = 900, H = 300
  const p: string[] = []
  const gx = (v: number): number => 80 + (3 - Math.log10(v)) * 120
  p.push(cell1CTxt(450, 26, 'the wavelength ladder: four waves on one log ruler', 13, c1c.ink, 'middle', '700'))
  // row 1 — green light
  const g1 = gx(550)
  p.push(cell1CRect(80, 56, g1 - 80, 18, c1c.panel, c1c.green, 1.8))
  p.push(cell1CTxt(g1 + 12, 70, 'green light — 550 nm (the light-microscope window)', 12, c1c.ink, 'start'))
  // rows 2–4 — electrons, labels ride inside the long bars
  const rows: Array<[number, string, string]> = [
    [0.0037, '100 kV electron — 3.70 pm = 0.0037 nm', c1c.orange],
    [0.00251, '200 kV electron — 2.51 pm = 0.00251 nm', c1c.amber],
    [0.00196, '300 kV electron — 1.96 pm = 0.00196 nm', c1c.amber],
  ]
  rows.forEach((r, i) => {
    const end = gx(r[0])
    p.push(cell1CRect(80, 104 + 36 * i, end - 80, 18, c1c.panel2, r[2], 1.8))
    p.push(cell1CTxt(400, 117 + 36 * i, r[1], 12, c1c.ink, 'middle', '700'))
  })
  // axis
  p.push(cell1CLine(80, 218, 800, 218, c1c.ink, 1.8))
  const ticks: Array<[number, string]> = [[1000, '1000'], [100, '100'], [10, '10'], [1, '1'], [0.1, '0.1'], [0.01, '0.01'], [0.001, '0.001']]
  for (const t of ticks) {
    p.push(cell1CLine(gx(t[0]), 218, gx(t[0]), 225, c1c.ink, 1.6))
    p.push(cell1CTxt(gx(t[0]), 243, t[1], 11.5, c1c.ink, 'middle', '600'))
  }
  p.push(cell1CTxt(440, 265, 'wavelength in nanometres — LOG scale (each step = tenfold)', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(450, 290, 'green ÷ 100-kV electron: 550 ÷ 0.0037 ≈ 148,649 — honestly, over 100,000 times shorter', 12.5, c1c.orange, 'middle', '700'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the section-thickness ladder                  */
/* ------------------------------------------------------------------ */
const cell1CS2 = (o: { aria: string }): string => {
  const W = 880, H = 360
  const p: string[] = []
  p.push(cell1CTxt(440, 26, 'how many 75-nm sections make one 15-µm cell?', 13, c1c.ink, 'middle', '700'))
  // the cell column
  p.push(cell1CRect(80, 58, 90, 240, c1c.panel, c1c.green, 1.8))
  p.push(cell1CTxt(125, 48, 'one cell: 15 µm = 15,000 nm tall', 12, c1c.ink, 'middle', '700'))
  for (let k = 1; k <= 9; k++) p.push(cell1CLine(80, 58 + 24 * k, 170, 58 + 24 * k, c1c.amber, 1.4, '5 4'))
  p.push(cell1CArrow(176, 178, 262, 178, c1c.orange, 1.8))
  p.push(cell1CTxt(219, 164, 'slice at 75 nm', 12, c1c.orange, 'middle', '700'))
  // exploded stack of five slices
  for (let i = 0; i < 5; i++) p.push(cell1CRect(300, 58 + 46 * i, 140, 30, c1c.panel2, c1c.amber, 2))
  p.push(cell1CTxt(370, 78, 'one section: 75 nm', 11.5, c1c.ink, 'middle', '700'))
  p.push(cell1CTxt(370, 290, '· · ·', 16, c1c.amber, 'middle', '700'))
  p.push(cell1CLine(300, 306, 440, 306, c1c.amber, 2, '6 5'))
  p.push(cell1CTxt(370, 328, '…and 195 more slices continue through the cell', 11.5, c1c.tealInk, 'middle'))
  // the count
  p.push(cell1CLine(456, 58, 456, 274, c1c.amber, 2))
  p.push(cell1CLine(448, 58, 456, 58, c1c.amber, 2))
  p.push(cell1CLine(448, 274, 456, 274, c1c.amber, 2))
  p.push(cell1CTxt(600, 130, '15,000 nm ÷ 75 nm', 14, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(600, 158, '= 200 sections', 15, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(600, 182, 'through one cell', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(600, 226, 'thinner slices, more of them:', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(600, 248, 'at 50 nm: 15,000 ÷ 50 = 300', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(600, 270, 'at 100 nm: 15,000 ÷ 100 = 150', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(440, 350, 'each slice is thin enough for electrons to cross — and deep enough to hold whole organelles', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the freeze-fracture bilayer split             */
/* ------------------------------------------------------------------ */
const cell1CS3 = (o: { aria: string }): string => {
  const W = 900, H = 420
  const p: string[] = []
  p.push(cell1CTxt(450, 26, 'freeze-fracture: the membrane cracks between its two leaflets', 13, c1c.ink, 'middle', '700'))
  // lifted upper half (P-face underside showing particles)
  p.push(cell1CRect(140, 60, 620, 70, c1c.panel, c1c.green, 1.8))
  const pxs = [180, 225, 270, 315, 360, 405, 450, 495, 540, 585, 630, 675, 720]
  for (const x of pxs) p.push(cell1CDot(x, 116, c1c.orange, 4.5))
  p.push(cell1CTxt(450, 50, 'P-face: the inner leaflet\u2019s half — intramembrane particles (integral proteins)', 12, c1c.tealInk, 'middle', '700'))
  // fracture arrows
  p.push(cell1CArrow(300, 236, 300, 148, c1c.orange, 1.8))
  p.push(cell1CArrow(600, 148, 600, 236, c1c.orange, 1.8))
  p.push(cell1CTxt(450, 196, 'the fracture plane', 12.5, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(450, 218, 'runs between the leaflets, through the fat of the bilayer', 12, c1c.tealInk, 'middle'))
  // lower half (E-face showing complementary pits)
  p.push(cell1CRect(140, 260, 620, 70, c1c.panel2, c1c.amber, 1.8))
  for (const x of pxs) p.push(cell1CPit(x, 272, 4.5))
  p.push(cell1CTxt(450, 352, 'E-face: the outer leaflet\u2019s half — pits where particles were torn away', 12, c1c.tealInk, 'middle', '700'))
  p.push(cell1CTxt(450, 396, 'freeze first (vitrify), then crack, then shadow with platinum: the faces are read as a replica', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the Å–nm conversion band                      */
/* ------------------------------------------------------------------ */
const cell1CS4 = (o: { aria: string }): string => {
  const W = 880, H = 280
  const p: string[] = []
  const gx = (nm: number): number => 100 + nm * 1400
  p.push(cell1CTxt(440, 26, 'one Ångström is a tenth of a nanometre', 13, c1c.ink, 'middle', '700'))
  // axis
  p.push(cell1CLine(100, 170, 800, 170, c1c.ink, 1.8))
  const ticks: Array<[number, string]> = [[0.1, '0.1 = 1 Å'], [0.2, '0.2 = 2 Å'], [0.3, '0.3 = 3 Å'], [0.4, '0.4 = 4 Å'], [0.5, '0.5 = 5 Å']]
  for (const t of ticks) {
    p.push(cell1CLine(gx(t[0]), 170, gx(t[0]), 178, c1c.ink, 1.6))
    p.push(cell1CTxt(gx(t[0]), 198, t[1], 12, c1c.ink, 'middle', '600'))
  }
  p.push(cell1CTxt(450, 224, 'nanometres (linear scale)', 12, c1c.tealInk, 'middle'))
  // markers
  p.push(cell1CLine(gx(0.0037), 120, gx(0.0037), 170, c1c.amber, 2, '4 4'))
  p.push(cell1CTxt(gx(0.0037) + 4, 106, 'wave: 0.0037 nm', 12, c1c.amber, 'start', '700'))
  p.push(cell1CLine(gx(0.15), 120, gx(0.15), 170, c1c.teal, 1.8))
  p.push(cell1CTxt(gx(0.15), 106, 'C–C bond ≈ 0.15 nm (1.5 Å)', 12, c1c.tealInk, 'middle'))
  p.push(cell1CLine(gx(0.2), 110, gx(0.2), 170, c1c.green, 1.8))
  p.push(cell1CTxt(gx(0.2) + 40, 84, 'bio TEM: 0.2 nm = 2 Å', 12, c1c.green, 'middle', '700'))
  p.push(cell1CLine(gx(0.25), 104, gx(0.25), 170, c1c.orange, 1.8))
  p.push(cell1CTxt(gx(0.25), 64, 'apoferritin cryo-EM map: 0.25 nm = 2.5 Å', 12, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(440, 254, 'read the band: the bond sits near 1.5 Å; the TEM sees 2 Å and the cryo map 2.5 Å — atomic neighbourhoods', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ================================================================== */
/* LESSON 1.3 — The Two Electron Microscopes                           */
/* ================================================================== */


/**
 * cell-biology — chapter 1, lesson 1.4 "The Centrifuge's Layers"
 * (seat cell104 of the whole-chapter authoring swarm, task 3-d).
 *
 * THE LESSON: cell fractionation — gentle breakage (homogenization in 0.25 M
 * sucrose, pH 7.4, 0–4 °C), the differential ladder (1,000 g/10 min → nuclei;
 * 20,000 g/20 min → mitochondria + lysosomes + peroxisomes; 80,000 g/60 min →
 * microsomes; final supernatant = cytosol), the RCF arithmetic
 * (RCF = 1.118 × 10⁻⁵ × r(cm) × RPM², instance 20,124 g at r = 8 cm and
 * 15,000 RPM, the ×4 quadruple law at 30,000 RPM = 80,496 g), the gradient
 * crafts (rate-zonal by size on 5–20% sucrose; isopycnic to buoyant density —
 * CsCl/DNA, Meselson–Stahl register), the Svedberg non-additivity
 * (80S = 60S + 40S; 70S = 50S + 30S), the marker-enzyme table (7 rows),
 * the purification arithmetic (12 → 96 U/mg, fold 8×, yield 40%), and the
 * serendipity story (Claude's microsomes, de Duve's latency → lysosome 1955,
 * peroxisomes 1965, the 1974 Nobel to Claude, de Duve and Palade).
 *
 * PIN REGISTER (engine v-cell104.ts recomputes every number below):
 *   1.118e-5 × 8 × 15000² = 20,124 g;   × 8 × 30000² = 80,496 g;
 *   20124 × 4 = 80496 (RPM² law); 96/12 = 8× fold; 400/1000 = 40% yield;
 *   60 + 40 ≠ 80; 50 + 30 ≠ 70 (S is not additive);
 *   ladder 1,000 g/10 min · 20,000 g/20 min · 80,000 g/60 min;
 *   medium 0.25 M sucrose, pH 7.4, 0–4 °C; acid phosphatase optimum ≈ pH 5.
 *
 * FORMAT LAW: blocks per src/data/library/types.ts; KaTeX double-backslashed;
 * SVG self-contained, palette hexes from the allowed list only, minus = −
 * (U+2212), ranges en dash, strokes ≥ 1.2, plain-text labels (no TeX).
 * Helpers prefixed cell1D. Quiz key pinned [0,1,3,2,4]. Exercises 15,
 * census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2, every solution a steps array.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (allowed hexes only — warm hues, cold hues excluded) */
/* ------------------------------------------------------------------ */
const c1d = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // warnings, harsh-treatment traces
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators, gradient strata
  faint: '#5eead4', // faint fills, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1d = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1D SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, strokes ≥ 1.2)                              */
/* ------------------------------------------------------------------ */
const r1d = (v: number): number => Math.round(v * 10) / 10

const cell1DTxt = (
  x: number, y: number, s: string,
  size = 13, color = c1d.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1d(x)}" y="${r1d(y)}" font-family="${f1d}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1d.ink, w = 1.8, dash = '',
): string =>
  `<line x1="${r1d(x1)}" y1="${r1d(y1)}" x2="${r1d(x2)}" y2="${r1d(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1DDot = (x: number, y: number, color = c1d.ink, r = 3.4): string =>
  `<circle cx="${r1d(x)}" cy="${r1d(y)}" r="${r}" fill="${color}"/>`

const cell1DRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 2): string =>
  `<circle cx="${r1d(x)}" cy="${r1d(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 1.8): string =>
  `<ellipse cx="${r1d(cx)}" cy="${r1d(cy)}" rx="${r1d(rx)}" ry="${r1d(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1DRrect = (x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1d(x)}" y="${r1d(y)}" width="${r1d(w)}" height="${r1d(h)}" rx="${r1d(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1DBar = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1d(x)}" y="${r1d(y)}" width="${r1d(w)}" height="${r1d(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1d(x)},${r1d(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1d.amber, w = 1.8, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1DLine(x1, y1, x2, y2, color, w, dash) + cell1DHead(x2, y2, a, color, 9)
}

/* a centrifuge tube: straight walls, hemispherical bottom */
const cell1DTube = (
  x: number, y: number, w: number, h: number,
  fill = c1d.white, stroke = c1d.green, sw = 1.8,
): string => {
  const r = w / 2
  return `<path d="M ${r1d(x)} ${r1d(y)} L ${r1d(x)} ${r1d(y + h - r)} A ${r1d(r)} ${r1d(r)} 0 0 0 ${r1d(x + w)} ${r1d(y + h - r)} L ${r1d(x + w)} ${r1d(y)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
}

/* a packed pellet resting near the tube's curved bottom */
const cell1DPellet = (
  x: number, bottomY: number, w: number, h: number, fill: string, stroke: string,
): string =>
  `<rect x="${r1d(x)}" y="${r1d(bottomY - h)}" width="${r1d(w)}" height="${r1d(h)}" rx="${r1d(Math.min(8, h / 2))}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

/* discrete strata filling a tube from yTop to yBottom — the drawn gradient */
const cell1DStrata = (x: number, yTop: number, w: number, yBottom: number, fills: string[]): string => {
  const n = fills.length
  const sh = (yBottom - yTop) / n
  let s = ''
  for (let i = 0; i < n; i++) {
    const f = fills[i]!
    const op = i === n - 1 ? 0.9 : Math.round((0.3 + 0.6 * (i / (n - 1))) * 100) / 100
    s += `<rect x="${r1d(x)}" y="${r1d(yTop + i * sh)}" width="${r1d(w)}" height="${r1d(sh + 0.6)}" fill="${f}" fill-opacity="${op.toFixed(2)}"/>`
  }
  return s
}

const cell1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* FIG 1 — the homogenizer registers (gentle → harsh)                  */
/* ------------------------------------------------------------------ */
const cell1DFig1 = (o: { aria: string }): string => {
  const W = 900, H = 470
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'three registers of breakage — the organelles must survive as working packages', 13.5, c1d.ink, 'middle', '700'))
  /* panel A — Potter–Elvehjem */
  p.push(cell1DRrect(30, 56, 270, 330, 16, c1d.panel, c1d.green, 1.8))
  p.push(cell1DTxt(165, 88, 'POTTER–ELVEHJEM', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(165, 110, 'Teflon pestle, motor-driven', 12, c1d.tealInk))
  p.push(cell1DTube(118, 150, 62, 160, c1d.white, c1d.green, 1.8))
  p.push(cell1DLine(148, 118, 148, 268, c1d.amber, 1.8)) // pestle rod
  p.push(cell1DRrect(132, 268, 33, 42, 10, c1d.sep, c1d.amber, 1.8)) // Teflon tip
  p.push(cell1DLine(180, 150, 180, 300, c1d.faint, 1.6, '4 4'))
  p.push(cell1DTxt(209, 236, 'tight, even', 11, c1d.tealInk, 'start'))
  p.push(cell1DTxt(209, 254, 'clearance —', 11, c1d.tealInk, 'start'))
  p.push(cell1DTxt(209, 272, 'gentle shear', 11, c1d.tealInk, 'start'))
  p.push(cell1DTxt(165, 358, 'soft animal tissue,', 12, c1d.ink))
  p.push(cell1DTxt(165, 376, 'organelles intact', 12, c1d.green, 'middle', '700'))
  /* panel B — Dounce */
  p.push(cell1DRrect(315, 56, 270, 330, 16, c1d.panel2, c1d.amber, 1.8))
  p.push(cell1DTxt(450, 88, 'DOUNCE', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(454.9, 106.5, 'glass pestle, hand-operated', 12, c1d.tealInk))
  p.push(cell1DTube(412, 150, 62, 160, c1d.white, c1d.amber, 1.8))
  p.push(cell1DLine(442, 112, 442, 250, c1d.tealInk, 1.8))
  p.push(cell1DRcellTip())
  p.push(cell1DTxt(450, 358, 'small samples, single cells —', 12, c1d.ink))
  p.push(cell1DTxt(450, 376, 'the gentlest register', 12, c1d.green, 'middle', '700'))
  /* panel C — kitchen blender */
  p.push(cell1DRrect(600, 56, 270, 330, 16, c1d.panel, c1d.red, 1.8))
  p.push(cell1DTxt(735, 88, 'KITCHEN BLENDER', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(735, 110, 'spinning blades, high shear', 12, c1d.tealInk))
  p.push(cell1DRrect(680, 150, 110, 150, 10, c1d.white, c1d.red, 1.8))
  p.push(cell1DEllipse(735, 258, 34, 10, c1d.paper, c1d.red, 1.8))
  p.push(cell1DLine(709, 250, 761, 266, c1d.red, 2))
  p.push(cell1DLine(713, 266, 757, 250, c1d.red, 2))
  p.push(cell1DTxt(735, 358, 'tough tissue only —', 12, c1d.ink))
  p.push(cell1DTxt(735, 376, 'harsher: some organelles break', 12, c1d.red, 'middle', '700'))
  /* medium strip */
  p.push(cell1DLine(30, 410, 870, 410, c1d.sep, 2))
  p.push(cell1DTxt(450, 438, 'the medium in all three: 0.25 M sucrose · buffered near pH 7.4 · chilled 0–4 °C', 13, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}
/* the Dounce glass pestle tip — a smooth round knob */
function cell1DRcellTip(): string {
  return `<circle cx="442" cy="262" r="17" fill="${c1d.faint}" stroke="${c1d.tealInk}" stroke-width="2"/>`
}

/* ------------------------------------------------------------------ */
/* FIG 2 — the differential ladder (five tubes, three spins)           */
/* ------------------------------------------------------------------ */
const cell1DFig2 = (o: { aria: string }): string => {
  const W = 900, H = 900
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'the differential ladder — spin harder, pellet smaller and faster organelles', 13.5, c1d.ink, 'middle', '700'))
  const tx = 150, tw = 72, th = 112
  const ys = [64, 226, 388, 550, 712]
  const tb = (i: number) => ys[i]! + th // bottom of tube i
  /* tube 0 — homogenate, mixed dots */
  p.push(cell1DTube(tx, ys[0]!, tw, th, c1d.paper, c1d.green, 1.8))
  const hm: Array<[number, number, string, number]> = [
    [172, 86, c1d.tealInk, 6], [196, 104, c1d.tealInk, 6], [162, 122, c1d.tealInk, 5],
    [186, 132, c1d.orange, 4.4], [204, 142, c1d.orange, 4.4], [168, 146, c1d.orange, 4.2],
    [192, 158, c1d.mid, 2.6], [206, 166, c1d.mid, 2.6], [178, 168, c1d.mid, 2.6], [166, 156, c1d.mid, 2.6],
  ]
  for (const [dx, dy, c, r] of hm) p.push(cell1DDot(tx + dx - 150, ys[0]! + dy - 64, c, r))
  p.push(cell1DTxt(300, ys[0]! + 26, 'HOMOGENATE', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[0]! + 48, 'every organelle, mixed — 0.25 M sucrose · pH 7.4 · 0–4 °C', 12, c1d.tealInk, 'start'))
  /* spin 1 */
  p.push(cell1DArrow(tx + tw / 2, tb(0) + 10, tx + tw / 2, ys[1]! - 10, c1d.amber, 2))
  p.push(cell1DTxt(252, (tb(0) + ys[1]!) / 2 + 5, 'spin 1 — 1,000 g · 10 min', 13, c1d.orange, 'start', '700'))
  /* tube 1 — nuclei pellet */
  p.push(cell1DTube(tx, ys[1]!, tw, th, c1d.paper, c1d.green, 1.8))
  p.push(cell1DPellet(tx + 8, tb(1) - 4, tw - 16, 18, c1d.tealInk, c1d.ink))
  p.push(cell1DTxt(300, ys[1]! + 26, 'P1 — NUCLEI + WHOLE-CELL DEBRIS', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[1]! + 48, 'largest and heaviest: they fall first — above them, S1', 12, c1d.tealInk, 'start'))
  /* spin 2 */
  p.push(cell1DArrow(tx + tw / 2, tb(1) + 10, tx + tw / 2, ys[2]! - 10, c1d.amber, 2))
  p.push(cell1DTxt(252, (tb(1) + ys[2]!) / 2 + 5, 'spin 2 — 20,000 g · 20 min (on S1)', 13, c1d.orange, 'start', '700'))
  /* tube 2 — large granules */
  p.push(cell1DTube(tx, ys[2]!, tw, th, c1d.paper, c1d.green, 1.8))
  p.push(cell1DPellet(tx + 8, tb(2) - 4, tw - 16, 26, c1d.orange, c1d.amber))
  p.push(cell1DTxt(300, ys[2]! + 26, 'P2 — MITOCHONDRIA + LYSOSOMES + PEROXISOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[2]! + 48, 'the large-granule fraction — above them, S2', 12, c1d.tealInk, 'start'))
  /* spin 3 */
  p.push(cell1DArrow(tx + tw / 2, tb(2) + 10, tx + tw / 2, ys[3]! - 10, c1d.amber, 2))
  p.push(cell1DTxt(252, (tb(2) + ys[3]!) / 2 + 5, 'spin 3 — 80,000 g · 60 min (on S2)', 13, c1d.orange, 'start', '700'))
  /* tube 3 — microsomes */
  p.push(cell1DTube(tx, ys[3]!, tw, th, c1d.paper, c1d.green, 1.8))
  p.push(cell1DPellet(tx + 8, tb(3) - 4, tw - 16, 16, c1d.sep, c1d.amber))
  p.push(cell1DTxt(300, ys[3]! + 26, 'P3 — MICROSOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[3]! + 48, 'ER fragments + small vesicles — above them, S3', 12, c1d.tealInk, 'start'))
  /* final tube */
  p.push(cell1DArrow(tx + tw / 2, tb(3) + 10, tx + tw / 2, ys[4]! - 10, c1d.green, 2))
  p.push(cell1DTxt(252, (tb(3) + ys[4]!) / 2 + 5, 'decant — no more spins', 13, c1d.green, 'start', '700'))
  p.push(cell1DTube(tx, ys[4]!, tw, th, c1d.white, c1d.green, 1.8))
  p.push(cell1DDot(tx + 24, ys[4]! + 40, c1d.mid, 2.4))
  p.push(cell1DDot(tx + 44, ys[4]! + 56, c1d.mid, 2.4))
  p.push(cell1DDot(tx + 34, ys[4]! + 72, c1d.mid, 2.4))
  p.push(cell1DTxt(300, ys[4]! + 26, 'S3 — CYTOSOL', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[4]! + 48, 'the final supernatant: soluble enzymes, metabolites', 12, c1d.tealInk, 'start'))
  /* honesty strip */
  p.push(cell1DLine(60, 852, 840, 852, c1d.sep, 2))
  p.push(cell1DTxt(450, 880, 'each pellet is resuspended in fresh medium and re-spun — purity bought by repetition', 13, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* FIG 3 — the rotor geometry and the RCF instance                     */
/* ------------------------------------------------------------------ */
const cell1DFig3 = (o: { aria: string }): string => {
  const W = 800, H = 560
  const p: string[] = []
  const cx = 240, cy = 300
  p.push(cell1DTxt(400, 32, 'the rotor geometry — why published protocols quote g, never RPM', 13.5, c1d.ink, 'middle', '700'))
  /* rotor ring + hub */
  p.push(cell1DRing(cx, cy, 170, c1d.paper, c1d.sep, 2))
  p.push(cell1DRing(cx, cy, 44, c1d.panel, c1d.green, 1.8))
  /* arms + pockets */
  p.push(cell1DLine(cx, cy, cx + 170, cy, c1d.amber, 8))
  p.push(cell1DLine(cx, cy, cx - 170, cy, c1d.amber, 8))
  p.push(cell1DRing(cx - 170, cy, 24, c1d.white, c1d.green, 1.8))
  p.push(cell1DRing(cx + 170, cy, 24, c1d.white, c1d.green, 1.8))
  p.push(cell1DRing(cx + 170, cy, 12, c1d.panel2, c1d.orange, 1.8))
  p.push(cell1DRing(cx - 170, cy, 12, c1d.panel2, c1d.orange, 1.8))
  /* radius annotation */
  p.push(cell1DLine(cx, cy, cx + 170, cy, c1d.tealInk, 2, '6 5'))
  p.push(cell1DTxt(cx + 92, cy - 14, 'r = 8 cm', 13, c1d.tealInk, 'middle', '700'))
  /* rotation arc */
  p.push(`<path d="M ${cx - 66} ${cy - 26} A 72 72 0 0 1 ${cx + 64} ${cy - 28}" fill="none" stroke="${c1d.orange}" stroke-width="1.8"/>`)
  p.push(cell1DHead(cx + 64, cy - 28, 12, c1d.orange, 10))
  p.push(cell1DTxt(cx, cy - 96, '15,000 RPM', 13.5, c1d.orange, 'middle', '700'))
  p.push(cell1DTxt(cx, cy + 66, 'rotor', 12, c1d.tealInk, 'middle', '700'))
  /* annotation panel */
  p.push(cell1DRrect(470, 84, 300, 440, 16, c1d.panel2, c1d.amber, 1.8))
  p.push(cell1DTxt(620, 116, 'THE ROTOR ARITHMETIC', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(620, 150, 'RCF = 1.118 × 10⁻⁵ × r(cm) × RPM²', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(500, 168, 740, 168, c1d.sep, 1.6))
  p.push(cell1DTxt(620, 200, 'instance — r = 8 cm, 15,000 RPM', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 228, 'RCF = 1.118 × 10⁻⁵ × 8 × (15,000)²', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 256, 'RCF = 20,124 g (≈ 2.0 × 10⁴ g)', 13, c1d.orange, 'middle', '700'))
  p.push(cell1DLine(500, 276, 740, 276, c1d.sep, 1.6))
  p.push(cell1DTxt(620, 306, 'double the speed:', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 334, '1.118 × 10⁻⁵ × 8 × (30,000)²', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 362, 'RCF = 80,496 g', 13, c1d.orange, 'middle', '700'))
  p.push(cell1DLine(500, 382, 740, 382, c1d.sep, 1.6))
  p.push(cell1DTxt(620, 410, '80,496 = 4 × 20,124', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(620, 438, 'doubling RPM QUADRUPLES RCF —', 12.5, c1d.red, 'middle', '700'))
  p.push(cell1DTxt(620, 462, 'RCF scales with RPM²', 12.5, c1d.red, 'middle', '700'))
  p.push(cell1DTxt(620, 498, 'so rung settings are quoted in g:', 12, c1d.tealInk, 'middle'))
  p.push(cell1DTxt(620, 518, 'the same RPM gives a different g', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* FIG 4 — rate-zonal vs isopycnic, side by side                       */
/* ------------------------------------------------------------------ */
const cell1DFig4 = (o: { aria: string }): string => {
  const W = 900, H = 620
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'two ways to refine a fraction — by SIZE (fixed time) or by DENSITY (equilibrium)', 13.5, c1d.ink, 'middle', '700'))
  /* left tube — rate-zonal */
  p.push(cell1DTxt(215, 64, 'RATE-ZONAL — bands by SIZE', 13, c1d.orange, 'middle', '700'))
  const lx = 160, lw = 110, ly = 96, lh = 330
  p.push(cell1DStrata(lx, ly + 26, lw, ly + lh - 50, [c1d.faint, c1d.panel, c1d.panel, c1d.panel2, c1d.panel2, c1d.sep]))
  p.push(cell1DTube(lx, ly, lw, lh, 'none', c1d.green, 2))
  p.push(cell1DBar(lx + 6, ly + 6, lw - 12, 20, c1d.sep, c1d.amber, 2))
  p.push(cell1DTxt(lx + lw / 2, ly + 21, 'sample layer', 11, c1d.ink, 'middle', '700'))
  p.push(cell1DEllipse(lx + lw / 2, ly + 88, 36, 11, c1d.teal, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(lx + lw / 2, ly + 150, 36, 11, c1d.mid, c1d.ink, 1.8))
  p.push(cell1DEllipse(lx + lw / 2, ly + 212, 36, 11, c1d.orange, c1d.amber, 1.8))
  p.push(cell1DTxt(118, ly + 92, 'small · slow', 12, c1d.tealInk, 'end', '700'))
  p.push(cell1DTxt(118, ly + 106, 'shallow band', 11, c1d.tealInk, 'end'))
  p.push(cell1DTxt(118, ly + 196, 'medium', 12, c1d.ink, 'end', '700'))
  p.push(cell1DTxt(118, ly + 266, 'large · fast', 12, c1d.orange, 'end', '700'))
  p.push(cell1DTxt(118, ly + 280, 'deep band', 11, c1d.orange, 'end'))
  p.push(cell1DTxt(lx + lw + 14, ly + 44, '5%', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(lx + lw + 14, ly + lh - 54, '20%', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(lx + lw + 14, ly + lh + 24, 'sucrose 5–20%, one fixed time', 12, c1d.tealInk, 'start'))
  p.push(cell1DTxt(215, 508, 'stop the run BEFORE any band', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(215, 530, 'reaches the bottom', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(215, 560, 'a band’s depth reports sedimentation rate —', 12, c1d.tealInk, 'middle'))
  p.push(cell1DTxt(215, 580, 'a proxy for size', 12, c1d.tealInk, 'middle'))
  /* right tube — isopycnic */
  p.push(cell1DTxt(655, 64, 'ISOPYCNIC — bands by DENSITY', 13, c1d.orange, 'middle', '700'))
  const rx2 = 600, rw = 110, ry = 96, rh = 330
  p.push(cell1DStrata(rx2, ry, rw, ry + rh - 50, [c1d.faint, c1d.panel, c1d.panel, c1d.panel2, c1d.panel2, c1d.sep]))
  p.push(cell1DTube(rx2, ry, rw, rh, 'none', c1d.green, 2))
  p.push(cell1DEllipse(rx2 + rw / 2, ry + 118, 36, 12, c1d.teal, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(rx2 + rw / 2, ry + 232, 36, 12, c1d.red, c1d.amber, 1.8))
  p.push(cell1DTxt(558, ry + 122, 'lighter particle', 12, c1d.tealInk, 'end', '700'))
  p.push(cell1DTxt(558, ry + 136, 'halts higher', 11, c1d.tealInk, 'end'))
  p.push(cell1DTxt(558, ry + 236, 'denser particle', 12, c1d.red, 'end', '700'))
  p.push(cell1DTxt(558, ry + 250, 'sinks lower', 11, c1d.red, 'end'))
  p.push(cell1DTxt(rx2 + rw + 14, ry + 34, 'low ρ', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(rx2 + rw + 14, ry + rh - 54, 'high ρ', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(rx2 + rw + 14, ry + lh + 24, 'spin to equilibrium — hours', 12, c1d.tealInk, 'start'))
  p.push(cell1DTxt(655, 508, 'each band parks exactly where', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(655, 530, 'particle density = medium density', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(655, 560, 'CsCl purifies DNA (the Meselson–Stahl register);', 12, c1d.tealInk, 'middle'))
  p.push(cell1DTxt(655, 580, 'sucrose / iodixanol purify organelles', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* FIG 5 — the marker-enzyme map (7 pairs)                             */
/* ------------------------------------------------------------------ */
const cell1DFig5 = (o: { aria: string }): string => {
  const W = 900, H = 800
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'the marker-enzyme map — each fraction is read by the one job only it can do', 13.5, c1d.ink, 'middle', '700'))
  const rowY = [110, 208, 306, 404, 502, 600, 698]
  for (let i = 0; i < 7; i++) {
    if (i % 2 === 1) p.push(`<rect x="30" y="${rowY[i]! - 44}" width="840" height="88" rx="14" fill="${c1d.panel}" fill-opacity="0.35"/>`)
  }
  /* row 0 — nucleus */
  p.push(cell1DRing(92, rowY[0]!, 30, c1d.panel, c1d.green, 1.8))
  p.push(cell1DRing(92, rowY[0]!, 10, c1d.sep, c1d.amber, 2))
  p.push(cell1DLine(134, rowY[0]!, 236, rowY[0]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[0]! - 6, 'NUCLEI', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[0]! + 18, 'DNA polymerase — plus DNA itself: a chemical read, not a visual one', 12, c1d.tealInk, 'start'))
  /* row 1 — mitochondrion */
  p.push(cell1DEllipse(92, rowY[1]!, 40, 21, c1d.panel2, c1d.amber, 1.8))
  p.push(cell1DLine(64, rowY[1]!, 78, rowY[1]! - 9, c1d.tealInk, 2))
  p.push(cell1DLine(78, rowY[1]! - 9, 92, rowY[1]! + 9, c1d.tealInk, 2))
  p.push(cell1DLine(92, rowY[1]! + 9, 106, rowY[1]! - 9, c1d.tealInk, 2))
  p.push(cell1DLine(106, rowY[1]! - 9, 120, rowY[1]! + 7, c1d.tealInk, 2))
  p.push(cell1DLine(134, rowY[1]!, 236, rowY[1]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[1]! - 6, 'MITOCHONDRIA', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[1]! + 18, 'cytochrome c oxidase · succinate dehydrogenase — the inner-membrane duo', 12, c1d.tealInk, 'start'))
  /* row 2 — lysosome */
  p.push(cell1DRing(92, rowY[2]!, 27, c1d.panel, c1d.red, 1.8))
  p.push(cell1DDot(80, rowY[2]! - 6, c1d.red, 2.6))
  p.push(cell1DDot(96, rowY[2]! - 10, c1d.red, 2.6))
  p.push(cell1DDot(102, rowY[2]! + 6, c1d.red, 2.6))
  p.push(cell1DDot(84, rowY[2]! + 10, c1d.red, 2.6))
  p.push(cell1DLine(134, rowY[2]!, 236, rowY[2]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[2]! - 6, 'LYSOSOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[2]! + 18, 'acid phosphatase — an optimum near pH 5, and a latency behind its membrane', 12, c1d.tealInk, 'start'))
  /* row 3 — peroxisome */
  p.push(cell1DRing(92, rowY[3]!, 27, c1d.panel, c1d.tealInk, 1.8))
  p.push(`<polygon points="92,${rowY[3]! - 12} 104,${rowY[3]!} 92,${rowY[3]! + 12} 80,${rowY[3]!}" fill="${c1d.sep}" stroke="${c1d.amber}" stroke-width="2"/>`)
  p.push(cell1DLine(134, rowY[3]!, 236, rowY[3]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[3]! - 6, 'PEROXISOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[3]! + 18, 'catalase — the H₂O₂-disposing enzyme, co-pelleted with mitochondria', 12, c1d.tealInk, 'start'))
  /* row 4 — ER */
  p.push(cell1DLine(46, rowY[4]! - 16, 138, rowY[4]! - 16, c1d.teal, 2))
  p.push(cell1DLine(46, rowY[4]!, 138, rowY[4]!, c1d.teal, 2))
  p.push(cell1DLine(46, rowY[4]! + 16, 138, rowY[4]! + 16, c1d.teal, 2))
  p.push(cell1DDot(58, rowY[4]! - 16, c1d.amber, 3))
  p.push(cell1DDot(88, rowY[4]!, c1d.amber, 3))
  p.push(cell1DDot(118, rowY[4]! + 16, c1d.amber, 3))
  p.push(cell1DLine(150, rowY[4]!, 236, rowY[4]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[4]! - 6, 'ER MICROSOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[4]! + 18, 'glucose-6-phosphatase (rough + smooth) · NADPH–cytochrome P450 reductase enriched in smooth', 12, c1d.tealInk, 'start'))
  /* row 5 — plasma membrane */
  p.push(cell1DLine(48, rowY[5]! - 9, 136, rowY[5]! - 9, c1d.ink, 2))
  p.push(cell1DLine(48, rowY[5]! + 9, 136, rowY[5]! + 9, c1d.ink, 2))
  p.push(cell1DEllipse(70, rowY[5]!, 9, 14, c1d.faint, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(100, rowY[5]!, 9, 14, c1d.faint, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(126, rowY[5]!, 9, 14, c1d.faint, c1d.tealInk, 1.8))
  p.push(cell1DLine(150, rowY[5]!, 236, rowY[5]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[5]! - 6, 'PLASMA MEMBRANE', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[5]! + 18, 'Na⁺/K⁺-ATPase · 5′-nucleotidase — the pump and the ecto-enzyme', 12, c1d.tealInk, 'start'))
  /* row 6 — cytosol */
  p.push(cell1DDot(66, rowY[6]! - 12, c1d.mid, 3.4))
  p.push(cell1DDot(94, rowY[6]! - 16, c1d.mid, 3.4))
  p.push(cell1DDot(116, rowY[6]! - 6, c1d.mid, 3.4))
  p.push(cell1DDot(74, rowY[6]! + 8, c1d.mid, 3.4))
  p.push(cell1DDot(104, rowY[6]! + 14, c1d.mid, 3.4))
  p.push(cell1DDot(126, rowY[6]! + 12, c1d.mid, 3.4))
  p.push(cell1DLine(148, rowY[6]!, 236, rowY[6]!, c1d.amber, 1.8))
  p.push(cell1DTxt(252, rowY[6]! - 6, 'CYTOSOL', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[6]! + 18, 'lactate dehydrogenase — the soluble glycolytic workhorse', 12, c1d.tealInk, 'start'))
  /* footer */
  p.push(cell1DTxt(450, 774, 'a marker is a FUNCTION, not a shape — the assay reads what the fraction can do', 12.5, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 1 — the quadruple bars (20,124 g vs 80,496 g)                   */
/* ------------------------------------------------------------------ */
const cell1DSol1 = (o: { aria: string }): string => {
  const W = 720, H = 430
  const p: string[] = []
  const base = 350
  p.push(cell1DTxt(360, 32, 'same rotor (r = 8 cm), double the speed — four times the force', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(80, base, 660, base, c1d.ink, 1.8))
  /* bar 1: 20,124 g → 65 px */
  p.push(cell1DBar(180, base - 65, 96, 65, c1d.panel2, c1d.amber, 1.8))
  p.push(cell1DTxt(228, base - 74, '20,124 g', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(228, base + 24, '15,000 RPM', 12.5, c1d.ink, 'middle', '700'))
  /* bar 2: 80,496 g → 260 px */
  p.push(cell1DBar(430, base - 260, 96, 260, c1d.orange, c1d.amber, 1.8))
  p.push(cell1DTxt(478, base - 270, '80,496 g', 13, c1d.orange, 'middle', '700'))
  p.push(cell1DTxt(478, base + 24, '30,000 RPM', 12.5, c1d.ink, 'middle', '700'))
  /* bracket */
  p.push(cell1DLine(560, base - 260, 560, base - 65, c1d.tealInk, 2))
  p.push(cell1DLine(552, base - 260, 568, base - 260, c1d.tealInk, 2))
  p.push(cell1DLine(552, base - 65, 568, base - 65, c1d.tealInk, 2))
  p.push(cell1DTxt(596, base - 166, '× 4', 14, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(360, 402, 'RCF = 1.118 × 10⁻⁵ × r × RPM² — the speed enters SQUARED, so 2× RPM = 4× g', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 2 — the enrichment arithmetic (15 → 180 U/mg; 12×, 30%)         */
/* ------------------------------------------------------------------ */
const cell1DSol2 = (o: { aria: string }): string => {
  const W = 760, H = 440
  const p: string[] = []
  p.push(cell1DTxt(380, 32, 'purity rises as bulk falls — the fold and the yield are different ratios', 13, c1d.ink, 'middle', '700'))
  /* left panel — specific activity */
  p.push(cell1DTxt(200, 62, 'SPECIFIC ACTIVITY (U per mg protein)', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(80, 330, 330, 330, c1d.ink, 1.8))
  p.push(cell1DBar(110, 330 - 50, 70, 50, c1d.panel2, c1d.amber, 1.8))
  p.push(cell1DTxt(145, 330 - 58, '15', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(145, 352, 'crude', 12, c1d.ink, 'middle'))
  p.push(cell1DBar(230, 330 - 240, 70, 240, c1d.orange, c1d.amber, 1.8))
  p.push(cell1DTxt(265, 330 - 250, '180', 12.5, c1d.orange, 'middle', '700'))
  p.push(cell1DTxt(265, 352, 'purified', 12, c1d.ink, 'middle'))
  p.push(cell1DTxt(200, 384, 'fold = 180 / 15 = 12× purification', 12.5, c1d.tealInk, 'middle', '700'))
  /* right panel — total units */
  p.push(cell1DTxt(560, 62, 'TOTAL UNITS OF ENZYME', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(440, 330, 690, 330, c1d.ink, 1.8))
  p.push(cell1DBar(470, 330 - 240, 70, 240, c1d.panel, c1d.amber, 1.8))
  p.push(cell1DTxt(505, 330 - 250, '1,800 U', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(505, 352, 'crude', 12, c1d.ink, 'middle'))
  p.push(cell1DBar(590, 330 - 72, 70, 72, c1d.sep, c1d.amber, 1.8))
  p.push(cell1DTxt(625, 330 - 82, '540 U', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(625, 352, 'purified', 12, c1d.ink, 'middle'))
  p.push(cell1DTxt(560, 384, 'yield = 540 / 1,800 = 30% kept', 12.5, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(380, 420, 'the fraction is 12× richer per mg — and holds only 30% of the enzyme: purer, but less of it', 12, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 3 — the latency assay timeline (4 → 16 U/mg)                    */
/* ------------------------------------------------------------------ */
const cell1DSol3 = (o: { aria: string }): string => {
  const W = 780, H = 440
  const p: string[] = []
  const base = 330
  p.push(cell1DTxt(390, 32, 'the latency assay — gentle against harsh handling of the same homogenate', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(90, base, 700, base, c1d.ink, 1.8))
  /* gentle branch */
  p.push(cell1DRrect(110, 84, 240, 60, 12, c1d.panel, c1d.green, 1.8))
  p.push(cell1DTxt(230, 110, 'GENTLE: Potter–Elvehjem,', 12, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(230, 130, '0–4 °C, slow passes', 12, c1d.ink, 'middle'))
  p.push(cell1DArrow(230, 144, 230, base - 66, c1d.amber, 1.8))
  p.push(cell1DBar(180, base - 60, 100, 60, c1d.teal, c1d.tealInk, 1.8))
  p.push(cell1DTxt(230, base - 70, '4 U/mg', 12.5, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(230, base + 24, 'assay at once', 12, c1d.ink, 'middle'))
  /* harsh branch */
  /* the 240-tall bar (the honest 4:1 ratio) re-enters its label box, so the
     box paints over the bar's top (halo-safe); NO connector arrow — the run-4
     sweep caught it striking through the HARSH labels; the value rides INSIDE
     the bar's visible body in white, painted last (run-5 rider fix) */
  p.push(cell1DBar(500, base - 240, 110, 240, c1d.orange, c1d.amber, 1.8))
  p.push(cell1DRrect(430, 84, 250, 60, 12, c1d.panel2, c1d.red, 1.8))
  p.push(cell1DTxt(555, 110, 'HARSH: freeze–thaw,', 12, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(555, 130, 'detergent, blade', 12, c1d.ink, 'middle'))
  p.push(cell1DTxt(555, 170, '16 U/mg', 12.5, c1d.white, 'middle', '700'))
  p.push(cell1DTxt(555, base + 24, 'assay after breakage', 12, c1d.ink, 'middle'))
  /* ratio annotation */
  p.push(cell1DLine(340, base - 240, 340, base - 60, c1d.tealInk, 2))
  p.push(cell1DLine(332, base - 240, 348, base - 240, c1d.tealInk, 2))
  p.push(cell1DLine(332, base - 60, 348, base - 60, c1d.tealInk, 2))
  p.push(cell1DTxt(372, base - 152, '× 4', 14, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(390, 402, 'acid phosphatase: 4/16 = 25% visible gently — 75% was LOCKED behind a membrane', 12, c1d.red, 'middle', '700'))
  p.push(cell1DTxt(390, 424, 'the jump after harsh handling is the latency — de Duve’s 1949–1955 clue to the lysosome', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 4 — the CsCl equilibrium bands (1.710 / 1.717 / 1.724)          */
/* ------------------------------------------------------------------ */
const cell1DSol4 = (o: { aria: string }): string => {
  const W = 740, H = 480
  const p: string[] = []
  p.push(cell1DTxt(370, 32, 'isopycnic CsCl — each DNA species parks at its own buoyant density', 13, c1d.ink, 'middle', '700'))
  const tx = 200, tw = 130, ty = 80, th = 330
  p.push(cell1DStrata(tx, ty + 4, tw, ty + th - 60, [c1d.faint, c1d.panel, c1d.panel, c1d.panel2, c1d.panel2, c1d.sep]))
  p.push(cell1DTube(tx, ty, tw, th, 'none', c1d.green, 2))
  const bands: Array<[number, string, string]> = [
    [ty + 66, c1d.teal, 'light'],
    [ty + 132, c1d.mid, 'hybrid'],
    [ty + 198, c1d.red, 'heavy'],
  ]
  for (const [cy, fill, tag] of bands) {
    p.push(cell1DEllipse(tx + tw / 2, cy, 46, 13, fill, c1d.ink, 2))
    p.push(cell1DTxt(tx + tw / 2, cy + 4, tag, 10.5, c1d.ink, 'middle', '700'))
  }
  p.push(cell1DTxt(tx + tw / 2, ty + th + 26, 'CsCl, spun to equilibrium', 12, c1d.tealInk, 'middle'))
  /* labels with leader lines */
  const labels: Array<[number, string, string]> = [
    [ty + 66, '¹⁴N/¹⁴N DNA — 1.710 g/cm³', c1d.tealInk],
    [ty + 132, 'hybrid — 1.717 = (1.710 + 1.724)/2', c1d.ink],
    [ty + 198, '¹⁵N/¹⁵N DNA — 1.724 g/cm³', c1d.red],
  ]
  for (const [cy, s, col] of labels) {
    p.push(cell1DLine(tx + tw + 6, cy, 430, cy, c1d.amber, 1.8))
    p.push(cell1DTxt(440, cy + 4, s, 12, col, 'start', '700'))
  }
  p.push(cell1DTxt(370, 456, 'band position reports DENSITY, not size — the gradient is the scale', 12, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* body-figure wrappers — each is one `figure` block of the lesson     */
/* ------------------------------------------------------------------ */
type Block = Lesson['blocks'][number]

const cell1DFigure1 = (): Block => ({
  kind: 'figure',
  caption: 'The three registers of breakage. Left: the Potter–Elvehjem homogenizer — a motor-driven Teflon pestle riding a glass tube with tight, controlled clearance; gentle shear, the workhorse for soft animal tissue. Middle: the Dounce — a hand-operated glass pestle, the gentlest register, for small or fragile samples. Right: the kitchen-blender register — spinning blades, high shear, reserved for tough tissue and priced honestly: some organelles break. The medium in all three is the pinned homogenate medium: 0.25 M sucrose, buffered near pH 7.4, chilled 0–4 °C, because organelles must survive as working packages.',
  svg: cell1DFig1({ aria: 'Three homogenizer registers: a Potter-Elvehjem glass tube with a motor-driven Teflon pestle, a Dounce glass pestle with a rounded tip, and a kitchen blender with spinning blades; the shared medium is 0.25 molar sucrose buffered near pH 7.4 chilled 0 to 4 degrees Celsius.' }),
})

const cell1DFigure2 = (): Block => ({
  kind: 'figure',
  caption: 'The differential ladder. The homogenate enters at the top; three spins of increasing force harvest increasingly small and fast-sedimenting organelles: 1,000 g for 10 min brings down the nuclei plus whole-cell debris (P1); 20,000 g for 20 min brings down mitochondria with lysosomes and peroxisomes — the large-granule fraction (P2); 80,000 g for 60 min brings down the microsomes (P3); the final supernatant is the cytosol. Each spin acts on the supernatant of the rung above, and each pellet is resuspended and re-spun for purity.',
  svg: cell1DFig2({ aria: 'The differential ladder as five tubes stacked vertically: the mixed homogenate, then a spin at 1,000 g for 10 minutes pelleting nuclei and debris, a spin at 20,000 g for 20 minutes pelleting mitochondria, lysosomes and peroxisomes, a spin at 80,000 g for 60 minutes pelleting microsomes, leaving the cytosol as the final supernatant.' }),
})

const cell1DFigure3 = (): Block => ({
  kind: 'figure',
  caption: 'The rotor geometry, top view. A particle in a pocket at radius r = 8 cm sweeps a circle at 15,000 RPM; the force it feels is RCF = 1.118 × 10⁻⁵ × r(cm) × RPM². Worked instance: 1.118 × 10⁻⁵ × 8 × (15,000)² = 20,124 g, about 2.0 × 10⁴ g — the rung-2 force. Doubling the dial to 30,000 RPM gives 80,496 g = 4 × 20,124 g: doubling RPM quadruples RCF, because the speed enters squared. This is why published protocols quote g, never RPM — the same RPM delivers a different g at every rotor radius.',
  svg: cell1DFig3({ aria: 'A top view of a centrifuge rotor with arms at radius 8 centimetres spinning at 15,000 RPM, beside an annotation panel working the RCF formula: 1.118 times 10 to the minus 5 times 8 times 15,000 squared equals 20,124 g, and at 30,000 RPM equals 80,496 g, four times the force.' }),
})

const cell1DFigure4 = (): Block => ({
  kind: 'figure',
  caption: 'Two refinements beyond the differential ladder. Left, RATE-ZONAL: the sample is layered on a shallow sucrose gradient (5–20%) and spun a FIXED time; particles separate into bands ordered by sedimentation rate — the large, fast particles band deepest, the small, slow ones shallowest — and the run must be stopped before any band reaches the bottom. Right, ISOPYCNIC: the spin runs to EQUILIBRIUM; each particle migrates until it reaches the medium matching its own buoyant density and parks there, wherever that density happens to sit in the tube. CsCl gradients purify DNA (the Meselson–Stahl register); sucrose and iodixanol gradients purify organelles.',
  svg: cell1DFig4({ aria: 'Two tubes side by side: a rate-zonal tube with a 5 to 20 percent sucrose gradient where bands form by size at a fixed time, stopping before any band reaches the bottom; and an isopycnic tube spun to equilibrium where each band sits at its own buoyant density.' }),
})

const cell1DFigure5 = (): Block => ({
  kind: 'figure',
  caption: 'The marker-enzyme map: seven fractions and the one function by which each is read. Nuclei — DNA polymerase, plus DNA itself. Mitochondria — cytochrome c oxidase and succinate dehydrogenase. Lysosomes — acid phosphatase, with its acid optimum near pH 5 and its latency. Peroxisomes — catalase. ER microsomes — glucose-6-phosphatase (rough and smooth), with NADPH–cytochrome P450 reductase enriched in smooth. Plasma membrane — Na⁺/K⁺-ATPase and 5′-nucleotidase. Cytosol — lactate dehydrogenase. A marker is a function, not a shape: the assay reads what the fraction can do.',
  svg: cell1DFig5({ aria: 'A seven-row map pairing drawn organelles with their marker enzymes: nuclei with DNA polymerase, mitochondria with cytochrome c oxidase and succinate dehydrogenase, lysosomes with acid phosphatase near pH 5, peroxisomes with catalase, ER microsomes with glucose-6-phosphatase, plasma membrane with sodium-potassium ATPase and 5-prime nucleotidase, and cytosol with lactate dehydrogenase.' }),
})

/* ================================================================== */
/* LESSON 1.4 — The Centrifuge's Layers                                */
/* ================================================================== */

export const lessonCell101: Lesson = {
  id: 'cell-the-doctrines-arc',
  number: '1.1',
  title: "The Doctrine's Arc",
  concepts: [
    'cell theory',
    "Hooke's cork cells (1665)",
    "Leeuwenhoek's animalcules",
    'omnis cellula e cellula',
    'spontaneous generation vs biogenesis',
    'the resolution ladder',
    'the cell size register',
  ],
  objectives: [
    'Recount the arc from Hooke\u2019s cork (1665) to Pasteur\u2019s flasks (1859–1861) with the right names, dates and priority honesty',
    'Recompute Hooke\u2019s counting chain — 60 → 1,080 → 1,166,400 → 1,259,712,000 — and say what it was the first estimate of',
    'State the three principles of cell theory formally, and audit each honest edge (viruses, abiogenesis, organelle DNA, syncytia) against them',
    'Reconstruct Redi, Spallanzani and Pasteur as one controlled argument for biogenesis, naming each control and the claim it kills',
    'Place the eye, the light microscope and the TEM on the resolution ladder, and decide which instrument resolves a given cell size',
  ],
  prerequisites: [],
  sources: ['micrographia-1665', 'leeuwenhoek-royal-society', 'nobel-1974-cell-organization'],
  blocks: [
    {
      kind: 'para',
      text: 'Every science has one sentence it would rescue from a burning library. For biology, that sentence was not written in a laboratory at all, and it was not about animals or diseases or the movement of sap. It was written by a distracted, brilliant Londoner counting the empty boxes in a sliver of tree bark, and it took one hundred and ninety-four years — from a cork register in 1665 to a swan-necked flask sealed in 1861 — before the sentence stood complete. This lesson walks that arc in five movements: the cork and the word, the animalcules, the generalisation, the rival idea, and the modern statement with its honest edges.',
    },
    {
      kind: 'para',
      text: 'By the end you will be able to say what a cell is with the precision the doctrine earned, to defend the three principles as a generalisation that had to be fought for, and to place any object — a mycoplasma, a bacterium, a hen\u2019s egg — on the ladder of sizes and instruments that made the cell\u2019s world visible. We begin, as the doctrine itself began, with bark.',
    },

    /* ================================================================ */
    /* 1. the cork and the word                                          */
    /* ================================================================ */
    { kind: 'heading', text: 'The Cork and the Word (London, 1665)' },
    {
      kind: 'para',
      text: 'In 1665, Robert Hooke — architect\u2019s surveyor, instrument maker, curator of experiments to the newly founded Royal Society — published a book unlike any before it. His Micrographia was a folio of things seen through a lens: the eye of a fly like a field of crystalline domes, the sting of a nettle, the point of a needle grown blunt and ragged as a rusty fence post. The drawings were enormous, exact, and unsettling; Samuel Pepys stayed up until two in the morning calling it \u201cthe most ingenious book that ever I read in my life.\u201d One observation, the eighteenth, concerned something humble: a piece of cork, cut thin with a penknife and held against the light.',
    },
    {
      kind: 'para',
      text: 'What Hooke found in the cork was a structure of tiny pores, and the pores were packed so regularly that he thought at once of honeycomb. Being a classical scholar as well as a mechanic, he reached for the Latin: the little rooms of a monastery are cellulae, and the little rooms of the cork looked to his eye like the bare walls of a monk\u2019s dwelling. He wrote, in a famous sentence, that these pores \u201cwere indeed the first microscopical pores I ever saw, and perhaps, that were ever seen,\u201d and he named each little box a cell. The word has never been replaced; every biology course on earth opens, whether it remembers it or not, with a monk\u2019s cell drawn in dead bark.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The word itself',
      text: 'Cell enters science from the Latin cella — a small room, a storeroom, a monk\u2019s dwelling — through Hooke\u2019s Micrographia of 1665. The name was an analogy, not a discovery about life: the cork boxes reminded Hooke of the rows of bare little rooms in which monks lived and worked. The analogy has outlived its era, which is why the word serves equally for a bacterial prison cell, a photovoltaic cell and a nerve cell — and why the honest student remembers that the original cells were empty rooms, named for their walls.',
    },
    {
      kind: 'para',
      text: 'Now comes the part of the story every student misremembers, so let us state it plainly. Hooke did not see living matter in his cork. Cork is the dead, suberised outer bark of the cork oak, and by the time it reaches a microscope its rooms are hollow: the living contents have dried away, leaving only the walls — the CELL WALLS — standing like the stud partitions of an abandoned house. What Hooke discovered and named was the empty compartment, the architectural unit of bark tissue. The living substance that fills such rooms in living tissue would be described by others, generations later. Hooke\u2019s cells were cells in exactly the sense a prison block holds cells: the rooms are the cells, whatever or whomever they contain.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The first misconception, killed early',
      text: 'A standing trap in examinations and conversation alike: \u201cHooke discovered the cell — the living unit of life.\u201d No. He saw dead cell walls — empty boxes of cork — and named the boxes. Saying he \u201cdiscovered the living cell\u201d gives him credit Leeuwenhoek\u2019s animalcules and later observers earned. The safe formulation: Hooke named and measured the CELL (as an empty compartment); what filled the compartment in living tissue came later.',
    },
    {
      kind: 'para',
      text: 'But Hooke did something greater than name. He counted. With the draughtsman\u2019s habit of putting a number on everything, he measured the length of cork his lens covered and found about sixty of the little rooms laid side by side across one eighteenth of an inch. From that single count he grew, in three moves of arithmetic, an estimate of how many cells a cubic inch of cork must contain — and the estimate, as we will now recompute, was more than a billion. Figure 1 draws the whole register: the strip, the boxes, and the chain.',
    },
    { kind: 'figure', caption: 'Figure 1 — Hooke\u2019s cork register: sixty cells to the eighteenth of an inch, drawn as a strip and zoomed to show the thick dead walls and hollow middles; on the right, the three-step count chain (×18, squared, cubed) from 60 cells to 1,259,712,000 per cubic inch — \u201cabove twelve hundred Millions,\u201d in Micrographia\u2019s own words.', svg: cell1AFig1({ aria: 'A strip of cork one eighteenth of an inch across holding sixty box cells, zoomed to six large boxes with thick walls and hollow middles, beside a three step count chain giving one thousand and eighty cells per inch, one million one hundred sixty six thousand four hundred per square inch, and one billion two hundred fifty nine million seven hundred twelve thousand per cubic inch.' }) },
    {
      kind: 'derivation',
      title: 'Hooke\u2019s counting chain, from one strip of cork to a cubic inch',
      statement: 'Hooke counted about 60 cells across one eighteenth of an inch of cork. Rebuild his three-move estimate of the number of cells in a cubic inch, and confirm his phrase \u201cabove twelve hundred Millions.\u201d',
      steps: [
        {
          label: 'Scale the strip to the inch',
          formula: 'n_{\\text{inch}} = 60 \\times 18 = 1080',
          explanation: 'One inch holds eighteen of the strips Hooke measured, so the count per strip multiplies by 18: about 1,080 cells lie end to end in one inch of cork.',
        },
        {
          label: 'Square for the square inch',
          formula: 'n_{\\text{in}^2} = 1080^2 = 1{,}166{,}400',
          explanation: 'Cells fill a surface as a grid: rows times columns, so the per-inch count squares. A square inch of cork face is a census of over a million little rooms.',
        },
        {
          label: 'Cube for the cubic inch',
          formula: 'n_{\\text{in}^3} = 1080^3 = 1{,}259{,}712{,}000',
          explanation: 'Cork fills space as stacked grids: the surface census multiplied by the number of layers, which is again 1,080 per inch of depth. Over 1.25 billion rooms to a cubic inch.',
        },
        {
          label: 'Confirm Hooke\u2019s phrase',
          formula: '1{,}259{,}712{,}000 > 1{,}200{,}000{,}000',
          explanation: 'Micrographia prints the total \u201cabove twelve hundred Millions,\u201d and the arithmetic agrees: 1,259,712,000 clears the twelve-hundred-million mark. His rounding was honest.',
        },
      ],
      result: 'About 60 cells to the eighteenth of an inch means 1,080 to the inch, 1,166,400 to the square inch and 1,259,712,000 to the cubic inch — the first reasoned estimate of the smallness of the cell\u2019s world.',
    },
    {
      kind: 'equation',
      latex: '60 \\times 18 = 1080, \\qquad 1080^2 = 1{,}166{,}400, \\qquad 1080^3 = 1{,}259{,}712{,}000 \\; \\text{cells per cubic inch} \\tag{1.1}',
      note: 'Hooke\u2019s chain (Micrographia, Observation XVIII, 1665): one count, three moves. Worth memorising as the first quantitative fact of cell biology.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a billion boxes mattered',
      text: 'Before 1665, the smallness of life\u2019s parts was a matter of shrugs — things were \u201cvery small.\u201d Hooke\u2019s chain replaced the shrug with a number: a billion-odd rooms in a cubic inch of bark means a single room is roughly a twentieth of a millimetre across — about $1/1080$ of an inch, or some 23 µm. It is the first recorded moment the scale of the cellular world was held in the mind as arithmetic, and it set the register every later instrument would be audited against.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'cell', def: 'The basic structural and functional unit of living organisms; said to be a cell when a membrane-bounded living unit (or, as in Hooke\u2019s cork, the walled compartment such units build). Named from Latin cellula, a little room.' },
        { term: 'cell wall', def: 'The rigid outer layer a plant cell secretes outside its membrane; the dead, box-forming remnant Hooke actually saw in cork.' },
        { term: 'Micrographia', def: 'Robert Hooke\u2019s 1665 folio of microscopic drawings and observations, containing Observation XVIII — the cork register that coined the word cell.' },
        { term: 'magnification', def: 'The ratio of an object\u2019s image size to its real size; said to be magnified when the image is enlarged — enlargement alone guarantees nothing about detail.' },
        { term: 'resolution', def: 'The smallest separation of two points at which they can still be seen as two; the honest measure of what a microscope can and cannot show.' },
      ],
    },

    /* ================================================================ */
    /* 2. the animalcules                                                */
    /* ================================================================ */
    { kind: 'heading', text: 'The Animalcules (Delft, 1674–1723)' },
    {
      kind: 'para',
      text: 'Nine years after Micrographia, on the other end of the North Sea, a draper in the Dutch city of Delft was doing something no fellow of the Royal Society thought sensible. Antonie van Leeuwenhoek — linen merchant, beer inspector, city official, and entirely self-taught in lens craft — had decided that the little glass beads he ground and mounted himself could beat the fashionable compound microscopes of London. The instruments were absurdly small: brass plates the size of a passport, about five centimetres across, each clutching a single glass bead between two riveted plates, with the specimen skewered on a mounting pin that a screw slowly crept into focus. You held one up to your eye like a jeweller\u2019s loupe and stood very still.',
    },
    {
      kind: 'para',
      text: 'Absurd, and yet better. The surviving Leeuwenhoek instruments reach magnifications of about 275×, and his single bead — with no extra glass surfaces to scatter light — delivered images of astonishing clarity. Where a compound microscope of the era smeared its images with colour fringes and haze, the one-lens bead scope showed its objects hard and bright. It is the first great lesson of this whole book, taught in the 1670s and still examined today: magnification is enlargement, resolution is detail, and one carefully made simple lens can out-see a fashionable machine.',
    },
    {
      kind: 'para',
      text: 'What Leeuwenhoek saw through the bead, beginning with his first great letter of 1674 on the creatures of a lake, was a world nobody had suspected. In pond water, rain barrels, pepper infusions and the scrapings of his own teeth he found \u201canimalcules\u201d — little animals — swarming by the thousands: the single-celled protists we now call by that name, whisking through their drops of water with coordinated oars of cilia. And in 1683, scraping the plaque from between his own teeth and mixing it with rainwater, he met something smaller and stranger still — creatures he drew with rods and spirals and chains, moving like eels in a bucket. Those were bacteria, the first ever registered, seen a hundred and eighty-three years before anyone could culture one.',
    },
    {
      kind: 'para',
      text: 'He wrote it all to the Royal Society in London — roughly one hundred and ninety letters between 1674 and 1723, nearly fifty years of reports written in Dutch, translated, argued over, and published in English. The fellows first doubted him: single lenses, cloth merchants, creatures in rainwater? So the Society sent witnesses, including Hooke himself, who verified the observations and vouched for them. Leeuwenhoek made more than five hundred lenses in his lifetime, guarded his methods jealously, and never once published a theory — only what he had seen. The register he opened — protists first, bacteria in 1683 — is the field of microbiology\u2019s founding document.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The honest register: who saw farther?',
      text: 'A comparison examinations like, and honesty demands: Hooke\u2019s compound microscope was the better-known instrument — Micrographia was a bestseller and its author the Society\u2019s curator — but Leeuwenhoek\u2019s single lens saw farther. Compounds of the 1660s magnified well but smeared; the bead scope, with one flawless surface, carried real detail to about 275×. The lesson generalises to this chapter\u2019s core: the instrument that matters is the one that resolves, and resolving power is a property of light and glass, not of fashion.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the honest register: comparing the two microscopists',
      steps: [
        'Sol. Set the two instruments of the 1660s–70s side by side and ask of each: how large an image, how much truth in it?',
        'Hooke\u2019s compound microscope: two lenses in a tube, familiar, well advertised, drawn from by every polite reader of Micrographia — magnification respectable, image quality poor, because each extra glass surface adds haze and colour fringes.',
        'Leeuwenhoek\u2019s bead microscope: one glass bead, five centimetres of brass, a mounting pin — magnification to about 275× with clarity the compounds could not match; awkward to use, but honest at the eye.',
        'Now the verdict the register records: the compound was better-known, the bead saw farther — Hooke named the cell, Leeuwenhoek first filled the world it lives in, protists in 1674, bacteria in 1683.',
        'Hence the doctrine of instruments this book keeps: fame and resolution are different currencies, and only resolution buys new biology.',
      ],
      answer: 'Hooke: compound, famous, smeared images, named the empty cell. Leeuwenhoek: single bead, ~275×, sharp, saw the animalcules and the plaque bacteria — the one who looked farther.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the arithmetic of the letters: what a fifty-year register means',
      steps: [
        'Sol. The register: about 190 letters to the Royal Society from 1674 to 1723, and more than 500 lenses made in a lifetime. Both intervals span the same years — 1723 \u2212 1674 = 49 of them.',
        'Take the letters first: $190 / 49 \\approx 3.9$ letters a year — one dense report to London roughly every three months, for half a century, through translation and scepticism.',
        'Now the lenses: $500 / 49 \\approx 10.2$ a year — better than one new bead ground and mounted every five weeks, each an instrument in its own brass plate.',
        'So the man\u2019s productivity is itself a pin register: a letter a season, a lens a month, and the two together — instrument, then observation, then report — are the loop every laboratory still runs.',
        'Hence: about 3.9 letters per year over 49 years, about 10.2 lenses per year — the founding habit of microbiology was not a single flash of sight but a fifty-year correspondence with the invisible.',
      ],
      answer: '≈190 letters in 49 years (1674–1723) ≈ 3.9 letters/year; 500+ lenses ≈ 10.2/year — one lens a month, one letter a season, for life.',
    },

    /* ================================================================ */
    /* 3. the generalisation                                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The Generalisation (1838–1855)' },
    {
      kind: 'para',
      text: 'For the next century and a half, better microscopes kept finding cells everywhere anyone looked — in leaves and blood, in bone and pollen — while naturalists catalogued and argued. The leap from catalogue to law came late and fast, in a burst of less than two decades in the German universities. In 1838 the botanist Matthias Schleiden, studying plants, concluded that every plant tissue he knew was built of cells, and that the cell was the site of the plant\u2019s real activity. A year later, in 1839, his friend the zoologist Theodor Schwann extended the claim across the animal kingdom: animals too were made of cells, and — the radical part — the same kind of unit underlay both. One year from plants to animals; seventeen from Schleiden\u2019s paper to the completed doctrine. Figure 2 sets the four dates on one axis so you can watch the compression: a century and a half of lenses, then a decade and a half of law.',
    },
    {
      kind: 'para',
      text: 'That pairing fixed the first two principles of what is now called the cell theory: all organisms are composed of one or more cells, and the cell is the basic unit of structure and function in organisms. Notice what the second principle actually claims. It is not that cells are small — Hooke knew that in 1665. It is that the cell is the unit: the smallest piece of an organism that carries life\u2019s whole business — metabolism, growth, response, reproduction — and that everything an organism does is the summed work of its cells. A heart beats because cardiac cells contract; a leaf photosynthesises because mesophyll cells run the light reaction. Function has an address, and the address is the cell.',
    },
    { kind: 'figure', caption: 'Figure 2 — the doctrine\u2019s arc on one axis: Hooke\u2019s cork register (1665), Leeuwenhoek\u2019s half-century of letters (1674–1723), then the doctrine decade — Schleiden\u2019s plants (1838), Schwann\u2019s animals (1839), Remak\u2019s demonstration that cells arise by division (1852), Virchow\u2019s aphorism (1855).', svg: cell1AFig2({ aria: 'A timeline from 1665 to 1860 with dated nodes: Hooke in 1665, Leeuwenhoek as a span from 1674 to 1723, Schleiden in 1838, Schwann in 1839, Remak in 1852 and Virchow in 1855, with the instrument era and the doctrine decade marked.' }) },
    {
      kind: 'para',
      text: 'The third principle took another sixteen years, and its history is one of the honest-attribution stories science keeps for its own discipline. Schleiden and Schwann, both partly wrong about the mechanism, had imagined new cells crystallising out of a formless interior fluid. It was the Berlin anatomist Robert Remak who, in 1852, watching chick embryos and dividing blood cells through the microscope, demonstrated plainly that new cells arise by the DIVISION of pre-existing cells. Three years later, in 1855, the pathologist Rudolf Virchow — working in the same Berlin, applying the cell idea to disease — popularised the same conclusion in a Latin aphorism that stuck for ever: omnis cellula e cellula, all cells from cells. The aphorism named the third principle; Remak\u2019s microscope had already proved it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Priority honesty: the aphorism follows the demonstration',
      text: 'Textbooks sometimes compress this into \u201cVirchow proposed in 1855 that cells arise only from cells.\u201d The honest register: Remak demonstrated it in 1852 — three years earlier — and Virchow\u2019s 1855 aphorism popularised what Remak\u2019s observations had shown. Attribution in science is a dataset, not a courtesy; when an examination asks who showed that cells arise by division, the defensible answer is Remak (1852), with Virchow (1855) as the propagandist of the law.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the priority audit: three dates, one law',
      steps: [
        'Sol. Lay the three dates on the table and let the intervals tell the story: 1838, Schleiden — plant tissues are cells; 1839, Schwann — animals too, one year later; 1852, Remak — new cells arise by division, thirteen years after Schwann.',
        'Now the intervals: $1839 - 1838 = 1$ — plants to animals took a single year, once someone dared the generalisation; $1852 - 1839 = 13$ — thirteen years for the mechanism claim to be corrected by direct observation.',
        'And the last step: $1855 - 1852 = 3$ — Remak\u2019s demonstration preceded Virchow\u2019s aphorism by three years; $1855 - 1838 = 17$ — the whole doctrine, from first principle to completed third, took seventeen years.',
        'So the shape of the arc: a century and a half of lenses (1665 to 1838), then seventeen years in which biology went from \u201ccork has rooms\u201d to \u201call life is cells, all cells from cells.\u201d',
        'Hence the audit\u2019s verdict: state the principle with its dates — Schleiden 1838, Schwann 1839, Remak 1852, Virchow 1855 — and let the aphorism follow the demonstration, as it did in fact.',
      ],
      answer: '1838 + 1 → 1839 (plants → animals); 1839 + 13 → 1852 (Remak\u2019s division); 1852 + 3 → 1855 (Virchow\u2019s aphorism); 1838 to 1855 = 17 years for the whole doctrine.',
    },

    /* ================================================================ */
    /* 4. the rival idea                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Rival Idea: Spontaneous Generation (1668–1861)' },
    {
      kind: 'para',
      text: 'There was, for most of recorded history, a rival theory — and for most of that history it looked like the sensible one. Life, the ancients reasoned, plainly springs from where life was not: maggots swarm out of rotting meat, eels form in river mud, frogs rain down after storms, mice breed in stored grain. Aristotle gave the idea its classical form — certain animals arise not from parents but from a union of putrefying matter and vital heat — and for two thousand years observation seemed to support him every summer. The doctrine that all life comes from life, which we now call BIOGENESIS, had to be won against this common sense in a series of experiments that took nearly two centuries and is the finest controlled argument in all of biology.',
    },
    {
      kind: 'para',
      text: 'The first blow fell in 1668 — three years after Micrographia — when the Italian physician Francesco Redi published a set of jars. Redi put meat into eight flasks, left some open and sealed others, and waited: maggots appeared only where flies could reach the meat. The obvious objection was instant: his sealed jars had shut out air, and surely the air was the vital agent. So Redi ran the control that answers it — flasks covered with GAUZE: air flowed freely, flies could not. Meat exposed to air but sealed against flies stayed clean; flies, cheated of the meat, laid their eggs on the gauze above it. The maggots came from fly eggs, and the fly — not the meat, not the air — was the parent of the maggot. What is now called a controlled variable was born here: keep everything the same but access to flies, and the outcome flips.',
    },
    {
      kind: 'para',
      text: 'The air objection retreated but did not die; it simply moved to smaller creatures. Microscopes had revealed the animalcules — perhaps these, at least, arose directly from fluids? In 1768 the Italian priest and physiologist Lazzaro Spallanzani attacked that version: he boiled nutrient broth in flasks and sealed the necks in flame, and the broth stayed clear indefinitely. But again the objection — and this time it had teeth — was that his flame-sealed flasks admitted too little air, and everyone knew seeds would not sprout in a vacuum. For ninety years the argument hung on exactly that hook: no one could sterilise a broth AND let it breathe.',
    },
    {
      kind: 'para',
      text: 'It was Louis Pasteur who broke the hook, in the years 1859 to 1861, with a piece of glassware of legendary simplicity: the swan-neck flask. He boiled broth in a flask whose neck he drew out into a long downward-then-upward curve, and simply left it open to the air. Air entered and left freely — the \u201cvital air\u201d objection was met on its own terms — but dust and the microbes riding it, heavier than air, could not turn the corner: they settled on the moist wall of the bend, and the broth below stayed sterile, month after month. Then the decisive move: tip the flask so broth washed the bend, or snap the neck off — and within days the broth clouded with life. Figure 3 draws the duel. The broth was spoiled by particles in the air, not by the air itself; break the trap and life appears from those particles, from cells. Biogenesis had won, and the doctrine — all cells from cells — was complete: 191 years after Redi\u2019s jars, the last refuge of spontaneous generation fell to a bent glass tube.',
    },
    { kind: 'figure', caption: 'Figure 3 — the swan-neck duel, 1859–1861: two flasks of the same boiled broth, both open to the air. Left, the intact bend traps dust and microbes at the curve — the broth stays sterile for months. Right, the snapped neck lets dust fall straight in — the broth clouds within days. The bend, not the air, is the experiment.', svg: cell1AFig3({ aria: 'Two flasks side by side. The left flask has an intact swan shaped bent neck with dust dots caught in the bend and clear broth, labelled sterile for months. The right flask has a snapped straight neck with dust arrows falling straight in and cloudy broth, labelled spoiled within days.' }) },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Biogenesis — the law the duel established',
      text: 'Every living thing descends from pre-existing living things; life does not arise from non-living matter under present-day conditions. In its cellular form: omnis cellula e cellula. Stated as the doctrine\u2019s third principle in 1855, defended experimentally by the Redi–Spallanzani–Pasteur ladder of 1668, 1768 and 1859–1861 — each rung closing one escape route of the rival idea.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — one argument, three experiments: what each rung killed',
      steps: [
        'Sol. Read Redi (1668), Spallanzani (1768) and Pasteur (1859–1861) as ONE argument in three moves, each move engineered to close the escape route the previous move left open.',
        'Redi\u2019s move: meat in open, sealed and gauze-covered jars. The gauze jar is the engine — air in, flies out — and it killed the visible-maggot version: maggots come from flies, not from meat.',
        'Spallanzani\u2019s move: broth boiled and flame-sealed. It killed the invisible-animalcule version in sealed vessels — but left the escape route \u201cyour flasks shut out the vital air,\u201d and the rival hid there for ninety years (1768 to 1859 is 91 years).',
        'Pasteur\u2019s move: the swan neck — boiled broth, open flask, bend as dust trap. It admitted air freely and still stayed sterile; break the neck, and life appears from the trapped particles.',
        'Hence the logical structure every good experiment shares: one variable per move (flies; air access; particle access), each control aimed at the ONE escape route still standing, until none remains.',
      ],
      answer: 'Redi 1668 killed fly spontaneous generation; Spallanzani 1768 killed it in sealed broth but spared the \u201cvital air\u201d excuse; Pasteur 1859–1861 kept air in, kept life out, and ended the argument.',
    },

    /* ================================================================ */
    /* 5. the modern statement and its honest edges                      */
    /* ================================================================ */
    { kind: 'heading', text: 'The Modern Statement and Its Honest Edges' },
    {
      kind: 'para',
      text: 'State the doctrine now, as an examiner would want it, with each principle in its formal dress — and then, because this book refuses to hide the interesting parts, audit the edges where honest scientists keep the exceptions on the table.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cell theory — the formal statement',
      text: '1. All living organisms are composed of one or more cells. 2. The cell is said to be the basic unit of structure and function in organisms: the smallest unit that carries out life\u2019s activities, and the unit of which every tissue is built. 3. All cells arise from pre-existing cells — omnis cellula e cellula (Remak demonstrated, 1852; Virchow\u2019s aphorism, 1855). No cell exists that was not produced by the division of another cell.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Principle I — composition: every organism, from mycoplasma to sequoia to whale, is built of one or more cells; nothing living is built of anything else.',
        'Principle II — unity of function: the cell is the basic unit of structure and function; what an organ does is what its cells do, summed.',
        'Principle III — lineage: every cell comes from a pre-existing cell by division; the chain of descent runs unbroken back to the first cells.',
      ],
    },
    {
      kind: 'para',
      text: 'Now the honest edges, and the discipline of keeping them visible. First, the VIRUSES: they replicate, they evolve, they carry genomes — but they have no metabolism of their own, no machinery to make their own proteins or their own ATP, and no cell structure. A virus is said to be an obligate intracellular parasite: outside a host cell it is a package, not a life. Because the doctrine defines life in cellular terms, viruses sit outside it — not as falsifications, but as a boundary the doctrine itself draws. Second, the FIRST CELL problem: if all cells come from cells, where did the first cell come from? The doctrine is a statement about present-day life; the origin of cells (abiogenesis) lies outside its range, in chemistry this book\u2019s chapter on origins treats separately. A principle of the form \u201calways from now on\u201d is not contradicted by a starting point.',
    },
    {
      kind: 'para',
      text: 'Third, and closest to home: the MITOCHONDRIA and CHLOROPLASTS inside every familiar cell carry their own DNA, their own ribosomes, and their own double membranes — they look, in short, like cells inside the cell, descended from free-living bacteria (the endosymbiosis register, whose full evidence this book reserves for chapter 5). The edge is real but the doctrine absorbs it: your cells are the units the theory names, and their organelles\u2019 history explains, rather than breaks, the unity of function. Fourth, the SYNCYTIA: some perfectly ordinary tissues — skeletal muscle fibres are the classic case — are single vast cells containing many nuclei, formed when many cells fused; a multinucleate fibre is a cell that swallowed its neighbours, not a refutation of Principle I. Fifth, the shape exception that startles everyone: the NEURON, whose cell body may sit in your spinal cord while its axon runs to your toe — one continuous cell, metre-long in the largest nerves, architecture on a human scale built from the same unit that a mycoplasma packs into 0.1 µm.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Viruses: no metabolism, no cells of their own — parasites on cells; the boundary case the doctrine itself defines.',
        'The first cell: abiogenesis, the origin problem, lies outside the doctrine\u2019s range — a starting point, not an exception.',
        'Organelle DNA: mitochondria and chloroplasts carry their own genomes — the endosymbiosis register, deferred to chapter 5.',
        'Syncytia: skeletal muscle fibres are multinucleate — many cells fused into one vast unit, not many lives in one room.',
        'The neuron: one cell whose axon can run about 1 m — the unit is defined by continuity of membrane, not by smallness.',
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'spontaneous generation', def: 'The ancient doctrine (Aristotle and after) that living things arise regularly from non-living matter — maggots from meat, eels from mud; refuted by the Redi–Spallanzani–Pasteur experiments.' },
        { term: 'biogenesis', def: 'The principle that living things arise only from pre-existing living things; the cellular form is omnis cellula e cellula.' },
        { term: 'omnis cellula e cellula', def: '\u201cAll cells from cells\u201d — Virchow\u2019s 1855 aphorism for the third principle, demonstrated by Robert Remak in 1852.' },
        { term: 'syncytium', def: 'A single cell-like mass of cytoplasm containing many nuclei, formed by fusion of cells or by nuclear division without cytokinesis; skeletal muscle fibres are syncytia.' },
        { term: 'endosymbiosis', def: 'The theory that mitochondria and chloroplasts descend from free-living bacteria engulfed by ancestral eukaryotic cells; the organelles retain their own DNA as the evidence register.' },
        { term: 'abiogenesis', def: 'The origin of life from non-living chemistry — the first-cell problem; a historical event outside the cell theory\u2019s present-day range.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three misconceptions the examinations love',
      text: 'One: \u201ccell theory says all cells are tiny.\u201d It says nothing of size — the human egg is about 100 µm, a nerve cell can run a metre, and the unit is defined by continuity of membrane and possession of life\u2019s machinery, not by smallness. Two: \u201cviruses disprove the cell theory.\u201d They do not; they lack metabolism and cells, which places them outside the doctrine\u2019s range, not against it. Three: \u201cVirchow discovered that cells arise by division.\u201d Remak demonstrated it in 1852; Virchow popularised it in 1855. Each of these appears in one marking scheme after another — and each is a dates-and-definitions question before it is a biology question.',
    },
    {
      kind: 'para',
      text: 'And now the scale register — the doctrine\u2019s universe measured, because the size of the unit explains why the doctrine needed instruments to be found. The unaided eye, working at its best, resolves about 0.1 mm — that is, 100,000 nm, a tenth of a millimetre. The best light microscope resolves about 200 nm: five hundred times finer than the eye (100,000 ÷ 200 = 500). The best biological transmission electron microscope resolves about 0.2 nm: a thousand times finer than the light microscope (200 ÷ 0.2 = 1,000), and five hundred thousand times finer than your naked eye (100,000 ÷ 0.2 = 500,000). Three instruments, two ratios each, one ladder — and the ladder is exactly wide enough to hold the cell register, as Figure 4 shows.',
    },
    { kind: 'figure', caption: 'Figure 4 — the resolution ladder against the size register: the eye\u2019s band (0.1 mm and up), the light microscope\u2019s (200 nm and up) and the bio TEM\u2019s (0.2 nm and up), each swallowing the band above it; below, the objects — mycoplasma at 100 nm, bacteria at 0.5–5 µm, eukaryotic cells at 10–100 µm, and the human egg at ~100 µm, sitting exactly at the eye\u2019s own limit.', svg: cell1AFig4({ aria: 'A logarithmic nanometre axis from 0.1 nanometres to 1 millimetre carrying three instrument bands, the eye from 100000 nanometres, the light microscope from 200 nanometres and the transmission electron microscope from 0.2 nanometres, with ratio chips of 500 and 1000 and 500000, and below the axis the objects: mycoplasma at 100 nanometres, bacteria spanning 0.5 to 5 micrometres, eukaryotic cells spanning 10 to 100 micrometres, and the human egg at 100 micrometres.' }) },
    {
      kind: 'formula',
      name: 'The resolution ladder ratios',
      latex: '\\frac{\\text{eye}}{\\text{LM}} = \\frac{100{,}000\\ \\text{nm}}{200\\ \\text{nm}} = 500, \\qquad \\frac{\\text{LM}}{\\text{TEM}} = \\frac{200}{0.2} = 1000, \\qquad \\frac{\\text{eye}}{\\text{TEM}} = 500{,}000',
      note: 'Eye 0.1 mm = 100,000 nm; best light microscope ≈ 200 nm; best bio TEM ≈ 0.2 nm. Ratios: 500×, 1,000×, and 500,000× end to end.',
    },
    {
      kind: 'formula',
      name: 'Unit conversions for the size register',
      latex: '1\\ \\text{mm} = 10^6\\ \\text{nm}, \\qquad 1\\ \\mu\\text{m} = 10^3\\ \\text{nm}, \\qquad \\text{so } 0.1\\ \\mu\\text{m} = 100\\ \\text{nm}, \\quad 100\\ \\mu\\text{m} = 100{,}000\\ \\text{nm}',
      note: 'Mycoplasma 0.1 µm = 100 nm; bacteria 0.5–5 µm; eukaryotic cells 10–100 µm; the egg 100 µm = 0.1 mm — exactly the eye\u2019s limit.',
    },
    {
      kind: 'formula',
      name: 'Hooke\u2019s chain, ready for recall',
      latex: '60 \\times 18 = 1080; \\quad 1080^2 = 1{,}166{,}400; \\quad 1080^3 = 1{,}259{,}712{,}000',
      note: 'The cork register of 1665: cells per 1/18 inch, per inch, per square inch, per cubic inch — \u201cabove twelve hundred Millions.\u201d',
    },
    {
      kind: 'table',
      caption: 'The cell size register against the three instruments: which instrument resolves which object. The egg row is the boundary case — a cell you can just see, if you squint, with no lens at all.',
      head: ['Object', 'Diameter', 'In nanometres', 'Eye (0.1 mm)', 'Light microscope (200 nm)', 'TEM (0.2 nm)'],
      rows: [
        ['Mycoplasma — smallest cell', '~0.1 µm', '100', 'no', 'no', 'yes'],
        ['Bacteria', '0.5–5 µm', '500–5,000', 'no', 'yes — the larger species', 'yes'],
        ['Eukaryotic cells', '10–100 µm', '10,000–100,000', 'only the largest, barely', 'yes', 'yes'],
        ['Human egg', '~100 µm', '~100,000', 'just barely — it IS the limit', 'yes', 'yes'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the doctrine is also an instruments story',
      text: 'Notice the coincidence hiding in the table: the doctrine was stated in 1838–1855, between the era when microscopes reached the 1-µm range and the era when stains (chapter 1.2) and electron beams made the interiors legible. Cells sit in the window between the eye\u2019s 100,000 nm and the TEM\u2019s 0.2 nm — mostly below the eye, mostly above the molecular — and the doctrine could only be found by the generation of instruments that could see that window. Biology\u2019s greatest generalisation is, among other things, a specification sheet for its instruments.',
    },

    /* ================================================================ */
    /* 6. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Where examinations meet this lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — every board opens here',
      text: 'NEET (Unit III, Cell Structure and Function) opens the unit with cell theory and cell as the basic unit of life — the three principles, their dates and the exceptions register are the first marks of the paper\u2019s first unit topic. AP Biology gives the cell its own Unit 2 (Cell Structure and Function), and the syllabus language — cells as units, organelles as specialisations — is Principle II grown operational. IB Biology and A-Level biology both open their cell topics at exactly this ground floor, and IBO theory papers assume the doctrine so thoroughly that they examine its edges (viruses, organelle DNA, syncytia) rather than its existence. This is an exam-style mapping of syllabus territory, not a quotation of any past paper — and the safe formulation for every board is the same: names in order (Hooke, Leeuwenhoek, Schleiden, Schwann, Remak, Virchow, Pasteur), principles in order, and the exceptions register at your fingertips.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards\u2019 manner, not a reproduction of any past paper. The mapping above tells you where this material sits; the questions below drill it. And one marking-scheme habit worth stealing now: when a question asks for the third principle, write the aphorism AND the dates — omnis cellula e cellula, Remak 1852, Virchow 1855 — because the dates are where the honest marks hide.',
    },

    /* ================================================================ */
    /* 7. the lesson in one frame                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The lesson in one frame' },
    {
      kind: 'para',
      text: 'Close the loop, because every piece of this lesson belongs to one arc. In 1665 Hooke looked at dead cork, named the empty rooms cells, and counted: 60 to the eighteenth of an inch, 1,080 to the inch, 1,166,400 to the square inch, 1,259,712,000 to the cubic — the cell\u2019s smallness measured before anyone knew the cell was alive. From 1674 to 1723 Leeuwenhoek\u2019s single bead — better resolving than the famous compounds at about 275× — filled the rooms\u2019 world with animalcules and, in 1683, the first bacteria. In 1838 Schleiden generalized to plants, in 1839 Schwann to animals — the first two principles — and in 1852 Remak showed cells arising by division, which Virchow\u2019s 1855 aphorism (omnis cellula e cellula) made immortal: the third principle. Against it stood the rival idea, spontaneous generation, and the rival fell rung by rung — Redi\u2019s gauze in 1668, Spallanzani\u2019s sealed flasks in 1768, Pasteur\u2019s swan necks in 1859–1861 — until biogenesis stood complete. The modern statement carries its honest edges (viruses, the first cell, organelle DNA, syncytia, the metre-long neuron) and its scale register: eye 100,000 nm, light microscope 200 nm, TEM 0.2 nm — ratios of 500×, 1,000×, 500,000× — with cells from 0.1 µm to 100 µm living exactly in the window those instruments opened.',
    },

    /* ================================================================ */
    /* 8. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The Doctrine\u2019s Arc — five quick checks',
      items: [
        {
          q: 'Looking at cork through his compound microscope in 1665, what Hooke actually saw and named \u201ccells\u201d were:',
          options: [
            'the living, actively dividing contents of plant cells',
            'the empty, box-like dead walls that cork tissue leaves behind',
            'animalcules swimming in the fluid between the boxes',
            'bacteria growing on the surface of the cork',
          ],
          answer: 1,
          explain: 'Cork is dead bark: its rooms are hollow, and what Hooke drew and counted were the CELL WALLS — empty compartments — so the correct choice is the dead walls. Option A gives him credit for living contents he never saw. Option C is Leeuwenhoek\u2019s discovery, decades later, in pond water — not inside cork. Option D is impossible: the plaque bacteria of 1683 were the first bacteria ever registered, and nothing in Micrographia registers bacteria.',
        },
        {
          q: 'The third principle — cells arise only from pre-existing cells — has an honest attribution chain. Which statement is the honest one?',
          options: [
            'Virchow demonstrated cell division experimentally in 1852, and Remak merely coined the Latin phrase',
            'omnis cellula e cellula was an ancient maxim that Virchow simply restated in 1855',
            'Remak and Virchow published their demonstration jointly in 1855',
            'Schleiden and Schwann had already proved the third principle in 1838–1839',
            'Remak demonstrated in 1852 that cells arise by division; Virchow\u2019s 1855 aphorism popularised what Remak had shown',
          ],
          answer: 4,
          explain: 'The honest register runs demonstration first, aphorism second: Remak 1852, then Virchow 1855 — the fifth option. Option A swaps their roles; the phrase is Virchow\u2019s, the demonstration is Remak\u2019s. Option B invents an ancient pedigree the aphorism does not have. Option C invents a joint publication — the priority gap is three years, not a shared paper. Option D is wrong on substance: the 1838–1839 papers established the first two principles, and both authors were partly wrong about how new cells arise.',
        },
        {
          q: 'In Redi\u2019s experiment of 1668, the gauze-covered jar was the decisive control because it showed that:',
          options: [
            'meat exposed to air but protected from flies develops no maggots — the fly, not the air, is the source',
            'air is lethal to maggots and kills them before they hatch',
            'the meat itself generates maggots whenever air is present',
            'sealed jars are the only containers that keep meat clean',
          ],
          answer: 0,
          explain: 'The gauze jar admits air and excludes flies — and its meat stays clean while flies, cheated, lay eggs on the gauze itself: the source of the maggots is the flies, so the first option is correct. Option B inverts the logic: the air was never the killer; it simply flowed through untouched. Option C is the spontaneous-generation claim the experiment was built to kill. Option D misses the point — sealed jars keep meat clean, but without the gauze jar you cannot tell whether the culprit was air or flies, and that separation IS the control.',
        },
        {
          q: 'The unaided eye resolves about 0.1 mm (100,000 nm); the best light microscope about 200 nm; the best bio TEM about 0.2 nm. The chain of gains, eye → light microscope → TEM, is:',
          options: [
            '100× then 10× — about 1,000× end to end',
            '500× then 500× — about 250,000× end to end',
            '200× then 2,000× — about 400,000× end to end',
            '500× then 1,000× — about 500,000× end to end',
          ],
          answer: 3,
          explain: 'The arithmetic is two divisions: 100,000 ÷ 200 = 500 from eye to light microscope, and 200 ÷ 0.2 = 1,000 from light microscope to TEM, compounding to 500 × 1,000 = 500,000 — the fourth option. Option A drops a zero in both steps; option B fails the second division (0.2 nm is 1,000 times finer than 200 nm, not 500); option C fails the first. Two ratios, multiplied — never estimate them by feel.',
        },
        {
          q: 'In Pasteur\u2019s swan-neck flasks (1859–1861), the broth in an intact flask stayed sterile because:',
          options: [
            'the bent neck removed some life-giving principle from the air as it passed',
            'the broth had been boiled so thoroughly that no life could ever appear in it',
            'dust particles and the microbes riding them settled in the bend of the neck and never reached the broth',
            'the flask admitted essentially no air at all',
          ],
          answer: 2,
          explain: 'The bend is a dust trap: air flows through freely, but particles cannot turn the corner and settle on the moist glass — the third option. Option A is the pre-Pasteur \u201cvital principle\u201d story the experiment was designed to test and killed; the air reached the broth unchanged. Option B fails on the control: break or wash the neck and the SAME boiled broth clouded within days, so boiling was necessary but not sufficient. Option D is simply false — free entry of air was the entire point, answering Spallanzani\u2019s ninety-year-old objection.',
        },
      ],
    },

    /* ================================================================ */
    /* 9. exercises                                                      */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The Doctrine\u2019s Arc — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The dates audit. Pair each contribution with its year and its owner: (a) coining \u201ccell\u201d for the cork boxes; (b) the animalcules; (c) the doctrine\u2019s plant half; (d) the doctrine\u2019s animal half; (e) the demonstration that cells arise by division; (f) the aphorism omnis cellula e cellula; (g) the first register of bacteria, from tooth plaque; (h) the swan-neck flasks.',
              solution: [
                'Sol. Walk the arc in order, giving each move its year and its worker — the chain the whole chapter hangs on.',
                '(a) 1665, Hooke — the cork boxes named cells in Micrographia. (b) 1674 onwards, Leeuwenhoek — the animalcules of pond water, rain barrels and plaque.',
                '(g) 1683, Leeuwenhoek again — the plaque scrapings register rods, spirals and chains: the first bacteria.',
                '(c) 1838, Schleiden — all plant tissue is cells. (d) 1839, Schwann — animals too, one year later.',
                '(e) 1852, Remak — new cells arise by the division of pre-existing cells.',
                '(f) 1855, Virchow — omnis cellula e cellula, the aphorism three years after the demonstration.',
                '(h) 1859–1861, Pasteur — the swan-neck flasks close the spontaneous-generation argument.',
                'Hence the arc: 1665 Hooke; 1674 and 1683 Leeuwenhoek; 1838 Schleiden; 1839 Schwann; 1852 Remak; 1855 Virchow; 1859–1861 Pasteur.',
              ],
              answer: '(a) Hooke 1665; (b) Leeuwenhoek 1674 ff.; (c) Schleiden 1838; (d) Schwann 1839; (e) Remak 1852; (f) Virchow 1855; (g) Leeuwenhoek 1683; (h) Pasteur 1859–1861',
            },
            {
              q: 'Hooke counted about 60 cells across one eighteenth of an inch of cork. (a) How many cells span one full inch? (b) How wide is one cell, as a fraction of an inch? (c) Convert that width to micrometres (1 inch = 25,400 µm) — the real size of the rooms in Hooke\u2019s bark.',
              solution: [
                'Sol. One inch holds eighteen strips, each strip carrying 60 cells — so multiply.',
                'Now (a): $60 \\times 18 = 1{,}080$ cells to the inch.',
                'So (b): one cell spans $1/1080$ of an inch — a little under a thousandth.',
                'Check (c): $25{,}400 / 1080 \\approx 23.5$, so each cork room was about 23.5 µm across — twenty-three millionths of a metre, and utterly invisible unaided.',
                'Hence 1,080 cells to the inch; each cell $1/1080$ inch ≈ 23.5 µm wide — Hooke\u2019s arithmetic was not an estimate of style but of size.',
              ],
              answer: '(a) 1,080 cells per inch; (b) 1/1080 inch per cell; (c) ≈ 23.5 µm across',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Complete Hooke\u2019s chain. From 1,080 cells to the inch, compute (a) the number of cells in a square inch of cork and (b) the number in a cubic inch. (c) Micrographia calls the total \u201cabove twelve hundred Millions\u201d — is the phrase honest?',
              solution: [
                'Sol. Cells fill surfaces as grids and volumes as stacks of grids, so the per-inch count squares, then cubes.',
                'Now (a): $1080^2 = 1{,}166{,}400$ cells in a square inch of cork face.',
                'So (b): $1080^3 = 1{,}259{,}712{,}000$ cells in a cubic inch.',
                'Check (c): the twelve-hundred-million mark is 1,200,000,000, and $1{,}259{,}712{,}000 > 1{,}200{,}000{,}000$ — \u201cabove twelve hundred Millions\u201d is exactly honest.',
                'Hence: 1,166,400 per square inch; 1,259,712,000 per cubic inch; Hooke\u2019s phrase stands — the first quantitative picture of the cell\u2019s small world.',
              ],
              figures: [
                {
                  caption: 'Hooke\u2019s chain drawn as growing bars: 60 per 1/18 inch, ×18 to 1,080 per inch, squared to 1,166,400, cubed to 1,259,712,000 — each bar the square or cube of the count before it.',
                  svg: cell1AS1({ aria: 'Four growing bars labelled sixty cells per eighteenth of an inch, one thousand and eighty per inch, one million one hundred sixty six thousand four hundred per square inch, and one billion two hundred fifty nine million seven hundred twelve thousand per cubic inch, with arrows of multiplication, squaring and cubing between them.' }),
                },
              ],
              answer: '(a) 1080² = 1,166,400; (b) 1080³ = 1,259,712,000; (c) yes — 1,259,712,000 > 1,200,000,000, the phrase is honest',
            },
            {
              q: 'The resolution ratios. The eye resolves 0.1 mm; the best light microscope 200 nm; the best bio TEM 0.2 nm. (a) Convert the eye\u2019s limit to nanometres. (b) How many times finer is the light microscope than the eye? (c) The TEM than the light microscope? (d) The TEM than the naked eye, end to end?',
              solution: [
                'Sol. Convert everything to nanometres first: ratios only make sense in one unit.',
                'Now (a): 0.1 mm = 100,000 nm (a tenth of a millimetre is a hundred thousand nanometres).',
                'So (b): $100{,}000 / 200 = 500$ — the light microscope sees 500 times finer than the eye.',
                'And (c): $200 / 0.2 = 1{,}000$ — the TEM sees 1,000 times finer than the light microscope.',
                'Then (d): $500 \\times 1000 = 500{,}000$ — from the naked eye to the electron beam is five hundred thousand-fold.',
                'Hence: 100,000 nm; × 500; × 1,000; × 500,000 end to end — three instruments, one ladder.',
              ],
              answer: '(a) 100,000 nm; (b) 500×; (c) 1,000×; (d) 500,000×',
            },
            {
              q: 'The size register in one line. Convert to nanometres and order ascending: a mycoplasma (0.1 µm), a typical bacterium (2 µm), a eukaryotic cell (20 µm), a human egg (100 µm).',
              solution: [
                'Sol. One micrometre is 1,000 nanometres, so multiply every diameter by 1,000.',
                'Now the conversions: mycoplasma $0.1 \\times 1000 = 100$ nm; bacterium $2 \\times 1000 = 2{,}000$ nm; eukaryotic cell $20 \\times 1000 = 20{,}000$ nm; egg $100 \\times 1000 = 100{,}000$ nm.',
                'So the ascending order is 100 nm < 2,000 nm < 20,000 nm < 100,000 nm — mycoplasma, bacterium, eukaryotic cell, egg.',
                'Notice the span: the largest here is a thousand times the smallest — cells span three orders of magnitude, and \u201cthe cell\u201d is a family of sizes, not a size.',
                'Hence: 100 nm, 2,000 nm, 20,000 nm, 100,000 nm — mycoplasma, bacterium, eukaryote, egg.',
              ],
              answer: '100 nm < 2,000 nm < 20,000 nm < 100,000 nm (mycoplasma < bacterium < eukaryotic cell < human egg)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Redi\u2019s control audit. In Redi\u2019s 1668 experiment, state (a) the observation that started it, (b) the hypothesis being tested, (c) what the sealed jars showed, (d) what the gauze jars showed, and (e) why the gauze jar and not the sealed jar was the decisive control.',
              solution: [
                'Sol. Rebuild the experiment as modern students rebuild any control: observation, hypothesis, treatment, control, verdict.',
                '(a) The observation: maggots appear on meat left out in summer — where do they come from?',
                '(b) The hypothesis tested: spontaneous generation — that the meat itself, with the air\u2019s help, produces the maggots.',
                '(c) The sealed jars: no flies reach the meat, no maggots — but the objection stands that air was shut out too.',
                '(d) The gauze jars: air flows in, flies stay out; the meat stays clean while flies lay their eggs on the gauze above it.',
                'So (e): the gauze jar separates the two candidate causes — air present, flies absent, no maggots — which is exactly what the sealed jar cannot do, since it removes both.',
                'Hence the decisive control is the gauze jar: one variable isolated (access of flies), and the verdict — the maggots come from flies — falls out of it.',
              ],
              figures: [
                {
                  caption: 'Redi\u2019s register as three jars: open (flies enter, maggots appear), sealed (nothing appears — but air is excluded too), gauze-bound (flies come, stop at the mesh, lay eggs above it, and the meat stays clean). The third jar carries the argument.',
                  svg: cell1AS2({ aria: 'Three jars of meat. The open jar has flies entering and maggots on the meat. The sealed jar has a solid lid and nothing appears. The gauze jar has flies sitting on the mesh lid with air entering and clean meat below, labelled the fly and not the air.' }),
                },
              ],
              answer: '(a) maggots on summer meat; (b) spontaneous generation; (c) sealed jars: no maggots, air excluded too; (d) gauze jars: air in, flies out, no maggots, eggs laid on the gauze; (e) only the gauze jar isolates access to flies while keeping air — the decisive control',
            },
            {
              q: 'The Pasteur prediction. A swan-neck flask of boiled broth has stayed clear for six months. (a) Predict what happens within days if the neck is snapped off, and why. (b) State what the intact flask proves about the air. (c) State why boiling alone was never the explanation.',
              solution: [
                'Sol. Reason from the mechanism, not the history: the bend is a dust trap, and everything follows from that.',
                '(a) Prediction: the broth clouds within days — with the neck gone, dust and the microbes riding it fall straight down into the flask and find the nutrient broth.',
                'So (b): the intact flask proves the air itself is innocent — air has been entering and leaving freely for months, and the broth stayed sterile because the particles were caught in the bend.',
                'Now (c): boiling alone was never the explanation, because the same boiled broth spoiled at once once the trap was removed — boiling kills what is present, it does not prevent arrivals.',
                'Hence: (a) clouding within days, from airborne particles now free to fall in; (b) air alone does not spoil broth — particles do; (c) boiling is necessary but not sufficient — the trap must stay.',
              ],
              answer: '(a) it clouds within days — dust and microbes now reach the broth; (b) air alone never spoiled it — the bend-trapped particles did; (c) boiling was necessary, not sufficient: the same boiled broth spoiled once the neck was broken',
            },
            {
              q: 'The correspondence arithmetic. Leeuwenhoek wrote about 190 letters to the Royal Society from 1674 to 1723, and made more than 500 lenses. (a) How many years does the correspondence span? (b) Averaging honestly, how many letters per year? (c) How many lenses per year? (d) What does each average tell you about the founding habit of microbiology?',
              solution: [
                'Sol. Both registers span the same years, so compute the span once and divide twice.',
                'Now (a): $1723 - 1674 = 49$ years of letters.',
                'So (b): $190 / 49 \\approx 3.9$ letters per year — about one dense report every three months.',
                'And (c): $500 / 49 \\approx 10.2$ lenses per year — better than one new bead every five weeks.',
                'Then (d): a letter a season, a lens a month — the founding habit was not a flash of genius but a fifty-year loop of grind, observe, and report.',
                'Hence: 49 years; ≈ 3.9 letters/year; ≈ 10.2 lenses/year — persistence, quantified.',
              ],
              answer: '(a) 49 years; (b) ≈ 3.9 letters/year; (c) ≈ 10.2 lenses/year; (d) the founding habit of microbiology was a fifty-year instrument–observation–report loop',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The instrument decision. The smallest known cells, mycoplasmas, are about 0.1 µm (100 nm) across. (a) How many times finer must an instrument resolve than the eye\u2019s 0.1 mm limit just to see one? (b) The light microscope resolves 200 nm — can it resolve a mycoplasma, and by what factor does it miss? (c) Which instrument resolves it, and how much headroom does that instrument have?',
              solution: [
                'Sol. Put all three sizes in nanometres and divide: eye limit 100,000 nm, light microscope limit 200 nm, mycoplasma 100 nm.',
                'Now (a): $100{,}000 / 100 = 1{,}000$ — the eye would need to resolve 1,000 times finer than it can.',
                'So (b): $200 / 100 = 2$ — the light microscope\u2019s limit is twice too coarse; a 100 nm cell is below its resolution. It may show a blur of smaller bacteria, but not this one.',
                'And (c): the bio TEM, resolving 0.2 nm, clears the cell by $100 / 0.2 = 500$ — five hundred-fold headroom.',
                'Hence: ×1,000 beyond the eye; ×2 beyond the light microscope — no; resolved only by the TEM, with 500-fold headroom.',
              ],
              answer: '(a) 1,000×; (b) no — the LM misses by a factor of 2 (200 nm vs 100 nm); (c) the bio TEM, with headroom 100/0.2 = 500',
            },
            {
              q: 'The doctrine\u2019s intervals. (a) How many years separated Schleiden\u2019s plants (1838) from Schwann\u2019s animals? (b) Schwann (1839) from Remak\u2019s demonstration of division (1852)? (c) Remak (1852) from Virchow\u2019s aphorism (1855)? (d) How long did the whole doctrine take, first principle to completed third?',
              solution: [
                'Sol. Four subtractions on four pinned dates — 1838, 1839, 1852, 1855.',
                'Now (a): $1839 - 1838 = 1$ — plants to animals took one year.',
                'So (b): $1852 - 1839 = 13$ — thirteen years for the crystallisation story to be replaced by observed division.',
                'And (c): $1855 - 1852 = 3$ — the aphorism followed the demonstration by three years.',
                'Then (d): $1855 - 1838 = 17$ — the completed doctrine took seventeen years.',
                'Hence: 1 year, 13 years, 3 years, 17 in total — fast to generalise, slower to get the mechanism right, and the aphorism always three years behind the evidence.',
              ],
              answer: '(a) 1 year; (b) 13 years; (c) 3 years; (d) 17 years (1838 → 1855)',
            },
            {
              q: 'The length of the arc. Compute, in years: (a) Hooke\u2019s cork (1665) to Schwann\u2019s animals (1839); (b) Schwann (1839) to Pasteur\u2019s first swan-neck reports (1859); (c) Hooke (1665) to Pasteur (1859). (d) Which pair of intervals best shows that the bottleneck was instruments and experiments, not nerve?',
              solution: [
                'Sol. Three subtractions, then read their shape.',
                'Now (a): $1839 - 1665 = 174$ years from the cork register to the doctrine\u2019s animal half.',
                'So (b): $1859 - 1839 = 20$ years from the doctrine to the swan-neck flasks.',
                'And (c): $1859 - 1665 = 194$ years from first sight of the cell to the doctrine\u2019s experimental completion.',
                'Then (d): 174 years of waiting against 20 years of finishing — the bottleneck was the long climb of instruments and habits, not the final argument, which moved at full speed once the ground was won.',
                'Hence: 174, 20, 194 — the arc is nine-tenths instruments, one-tenth doctrine.',
              ],
              answer: '(a) 174 years; (b) 20 years; (c) 194 years; (d) 174 vs 20: the long climb was instrumental, the finish was swift',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The exceptions register, examined. For each of the following, state whether it contradicts any of the three principles, and why not (or why partly): (a) skeletal muscle fibres, which are multinucleate; (b) viruses; (c) the first cell; (d) mitochondria carrying their own DNA.',
              solution: [
                'Sol. Take each edge in turn and test it against the principles as stated — composition, unit of function, lineage.',
                '(a) Syncytia: a muscle fibre is one continuous membrane-bounded unit with many nuclei, built by fusion of many cells. Composition (Principle I) is intact — it is still one cell — and lineage (Principle III) ran through the fusing cells. No contradiction.',
                '(b) Viruses: no metabolism, no ribosomes, no cell — they are said to be obligate intracellular parasites. They sit outside the doctrine\u2019s range rather than against it: the theory defines life cellularly, and viruses are not cellular life.',
                '(c) The first cell: Principle III says every cell NOW arises from a cell; abiogenesis is a one-time historical origin outside the present-day range. A starting point is not a recurring exception.',
                '(d) Organelle DNA: mitochondria descend from free-living bacteria (endosymbiosis — chapter 5 of this book); the host cell remains the unit of function, so the doctrine absorbs its own history.',
                'Hence: none of the four breaks the doctrine; they mark its boundary (viruses), its range (the first cell), its internal history (organelle DNA) and its vocabulary (syncytia).',
              ],
              figures: [
                {
                  caption: 'The doctrine as a ladder carrying its own edges: Principle I (composition), II (unit of function), III (lineage). Each honest edge — syncytia, viruses, the first cell, organelle DNA — leans on the ladder without displacing any rung.',
                  svg: cell1AS3({ aria: 'Three ascending steps labelled principle one, every organism is built of one or more cells, principle two, the cell is the basic unit of structure and function, and principle three, cells arise only from preexisting cells, omnis cellula e cellula.' }),
                },
              ],
              answer: '(a) no — a syncytium is one cell (fused), I and III intact; (b) no — viruses are outside the doctrine\u2019s cellular definition of life; (c) no — abiogenesis is the origin, outside the present-day range; (d) no — organelle ancestry explains the unit rather than breaking it',
            },
            {
              q: 'The egg paradox. The human egg is about 100 µm across. (a) Express this in nanometres and in millimetres. (b) Compare it with the eye\u2019s resolution limit — what exactly do you conclude? (c) A typical bacterium is 1 µm: by what factor does it fall below the eye\u2019s limit? (d) Why did the doctrine nonetheless need microscopes everywhere?',
              solution: [
                'Sol. Convert, compare, and then face the paradox honestly.',
                'Now (a): $100 \\times 1000 = 100{,}000$ nm, which is 0.1 mm.',
                'So (b): the eye resolves about 100,000 nm — the egg sits exactly at the eye\u2019s limit, which is why the ovum of a hen or a woman is the one cell you can just make out, no lens needed.',
                'And (c): $100{,}000 / 1000 = 100$ — a 1 µm bacterium falls 100 times below the eye\u2019s limit: utterly invisible unaided.',
                'Then (d): most cells — bacteria, yeasts, your own cells at 10–100 µm and below — live under the eye\u2019s limit, so every generalisation about cells had to wait for lenses; the egg is the exception that proves the need.',
                'Hence: 100,000 nm = 0.1 mm — the eye\u2019s exact limit; the bacterium misses by ×100; the doctrine needed microscopes because the cell register sits mostly below 0.1 mm.',
              ],
              answer: '(a) 100,000 nm = 0.1 mm; (b) the egg sits exactly at the eye\u2019s limit — just visible; (c) ×100 below; (d) the rest of the register lies under the limit, so lenses were unavoidable',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The endosymbiosis essay. Mitochondria and chloroplasts carry their own DNA, their own ribosomes and double membranes. Write a structured paragraph (claim, evidence, implication) explaining why this register does not falsify the cell theory but instead explains the cell\u2019s internal history — and state what the doctrine would have to fear for it to be falsified at all.',
              solution: [
                'Sol. Claim first: organelle genomes record ancestry, they do not redefine the unit.',
                'Evidence: mitochondria and chloroplasts divide by fission like bacteria, carry circular DNA of bacterial size and coding style, own 70S-type ribosomes, and sit inside double membranes — the signature of an engulfed, not a built, structure.',
                'Now the implication: the eukaryotic cell is a composite — a host cell line plus internalised bacterial lineages — but the unit the doctrine names (membrane-bounded, metabolising, reproducing as a whole) remains the host cell; what changed is our knowledge of its history, not the truth of any principle.',
                'So the falsification test: the doctrine would be threatened only by a living, metabolising, self-reproducing unit that is not cellular and not a virus-like parasite — or by a cell observed to arise de novo from non-cell. Neither exists; particles settling in Pasteur\u2019s broth were cells, and every cell since has come from a cell.',
                'Hence the essay\u2019s verdict: endosymbiosis deepens Principle III (every structure descends) while leaving all three principles standing — history inside the unit, not against it.',
              ],
              answer: 'Organelle DNA, fission, bacterial ribosomes and double membranes record the engulfment of bacteria by ancestral eukaryotes; the host cell remains the doctrine\u2019s unit, so nothing is falsified — falsification would need a non-cellular self-reproducing unit or a de novo cell, and neither has ever been seen.',
            },
            {
              q: 'Design the decisive experiment. Imagine it is 1858 and the \u201cvital air\u201d party still holds that air itself — not particles in it — generates microbes in broth. Design, as Pasteur did, the experiment that settles the question: state the apparatus, the two conditions compared, the prediction each party makes, and what would have counted as a defeat for biogenesis.',
              solution: [
                'Sol. Apparatus first: flasks of identical nutrient broth, all boiled; half with necks drawn into swan bends, half with necks snapped straight after boiling — everything else matched.',
                'Now the two conditions: bent neck (air enters freely, dust settles at the bend) against broken neck (air and dust both enter directly).',
                'The predictions: the vital-air party must predict growth in BOTH flasks — the same air reaches the same broth in each; biogenesis predicts growth only where particles can arrive — the bent flasks stay sterile, the broken ones spoil.',
                'Run it, as Pasteur did from 1859 to 1861: the bent flasks stayed clear for months while the broken-necked flasks clouded within days — the air\u2019s route and the particles\u2019 route were separated, and the particles carried the result.',
                'The defeat condition, stated honestly: if sterility had held in the broken-necked flasks — broth breathing ordinary air indefinitely — biogenesis would have failed, for life would have been denied access while its alleged vital agent had free passage.',
                'Hence the design\u2019s beauty: one bend, one variable (particle access with air access constant), two falsifiable predictions — and the vital-air party\u2019s own prediction was the one that failed.',
              ],
              answer: 'Boiled broth in matched flasks; bent necks (air in, dust trapped) vs broken necks (air and dust in); vital-air predicts both spoil, biogenesis predicts only the broken ones spoil; observed: bends sterile for months, broken cloudy in days — and indefinite sterility in the broken flasks would have defeated biogenesis.',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCell102: Lesson = {
  id: 'cell-resolution-against-magnification',
  number: '1.2',
  title: 'Resolution against Magnification',
  concepts: [
    'compound microscope anatomy',
    'total magnification product',
    'numerical aperture',
    'diffraction limit and Airy discs',
    'oil immersion',
    'phase contrast',
    'fluorescence and GFP',
    'super-resolution microscopy',
  ],
  objectives: [
    'Name every optical element of the compound microscope and trace the light path from illuminator to eye',
    'Compute total magnification as objective times eyepiece and judge each pairing against the useful band',
    'Calculate the Abbe and Rayleigh limits from wavelength and numerical aperture, and explain the ~200 nm wall',
    'Match each contrast technique — staining, phase contrast, DIC, fluorescence, confocal — to the specimen it suits',
    'Describe how SIM, STED, PALM and STORM push past the diffraction limit to 20–100 nm',
  ],
  prerequisites: ['cell-the-doctrines-arc'],
  sources: ['microscopyu-diffraction', 'utah-em-tutorial', 'nobel-1953-zernike', 'nobel-2008-gfp', 'nobel-2014-superresolution'],
  blocks: [
    /* ---------------------------------------------------------------- */
    /* opening                                                          */
    /* ---------------------------------------------------------------- */
    { kind: 'para', text: 'Lesson 1.1 left you with Hooke’s cork and the cell doctrine; this lesson hands you the instrument itself. Almost every cell biology laboratory, teaching hospital and exam hall still leans on the compound light microscope, so its vocabulary — objective, eyepiece, numerical aperture, resolution — is vocabulary you will use for the rest of the subject. Yet the single most common exam blunder in this chapter is also the simplest: treating magnification and resolution as the same thing. They are not, and the gap between them organises everything in this lesson.' },
    { kind: 'para', text: 'Here is the plan. We first dissect the microscope into its optical elements and learn the magnification product. We then define resolution properly and meet empty magnification — enlargement that adds no information. Next comes the physics: diffraction, Airy discs, and the Abbe and Rayleigh limits that set a hard wall near 200 nm for even the best glass. The fourth section builds the staining and contrast register that lets transparent cells surrender their detail, and the final section shows how the Nobel-winning super-resolution methods of 2014 finally broke that wall.' },

    /* ---------------------------------------------------------------- */
    /* section 1                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Compound Microscope’s Anatomy' },
    { kind: 'para', text: 'A compound microscope earns its name by compounding two magnifying stages: an objective close to the specimen forms a real, enlarged image inside the body tube, and an eyepiece (or ocular) magnifies that intermediate image again for your eye. Start at the bottom. The illuminator — a lamp, historically a mirror — sits in the base and throws light upward. Directly above it, the condenser (with its iris diaphragm) collects those scattered rays and concentrates them into a bright, even cone that floods the specimen on the stage. Skip the condenser discipline and even a superb objective will deliver a dim, murky field.' },
    { kind: 'para', text: 'The specimen sits on the stage, held by clips or a mechanical stage that moves the slide in calibrated increments. Above the stage, a revolving nosepiece carries three or four objectives of different powers: typically the 4× scanning lens, the 10× low-power lens, the 40× high-dry lens, and the 100× oil-immersion lens. Good objectives are parfocal — when you swing from one to the next the image stays roughly in focus — and parcentered, so an object at the centre remains at the centre. These conveniences exist because you are expected to climb the ladder: find with 4×, frame with 10×, resolve with 40×, then commit to oil at 100×.' },
    { kind: 'para', text: 'Each magnification stage contributes its own factor, and the total is simply their product.' },
    { kind: 'callout', tone: 'definition', title: 'Total magnification', text: 'The total magnification of a compound microscope is the objective magnification multiplied by the eyepiece magnification: $M_{total} = M_{obj} \\times M_{eye}$. With the standard $10\\times$ eyepiece, the 4×, 10×, 40× and 100× objectives therefore deliver 40, 100, 400 and 1000 diameters respectively.' },
    { kind: 'para', text: 'Notice the ladder in numbers: 40/100/400/1000. A “total magnification of 400×” tells you the image is four hundred times wider and taller than the object, but it says nothing about whether the enlarged image carries genuine fine detail — that question belongs to resolution and to numerical aperture. Keep the two ideas in separate mental drawers until Section 2 fuses them.' },
    { kind: 'table', caption: 'The standard objective ladder with the 10× eyepiece', head: ['Objective', 'Type', 'Total with 10× eyepiece', 'Typical NA', 'Best for'], rows: [
      ['4×', 'scanning (dry)', '40×', '0.10', 'finding and framing the field'],
      ['10×', 'low power (dry)', '100×', '0.25', 'overall tissue layout'],
      ['40×', 'high dry', '400×', '0.65', 'cell groups, mitotic figures'],
      ['100×', 'oil immersion', '1000×', '1.25–1.40', 'bacteria, fine intracellular detail'],
    ] },
    { kind: 'para', text: 'The 100× lens deserves its own paragraph because it breaks the rules the others follow. Light leaving glass and entering air bends sharply; rays leaving glass and entering oil (refractive index 1.515, essentially the glass’s twin) barely bend at all. So the immersion oil — a drop placed on the coverslip, into which the lens tip is lowered — lets steeply angled rays that air would have lost reach the objective instead. That is why the same geometry yields NA near 1.4 in oil but only about 0.95 in air. The oil is not a lubricant; it is an optical bridge, and it registers the jump from “good” to “best” resolution available to glass optics.' },
    { kind: 'callout', tone: 'warn', title: 'Oil is for the 100× lens only', text: 'Oil must never touch a dry objective. The front lens of a 40× objective is not sealed for oil, and oil in its light path wrecks contrast so badly the image may become unrecognisable. If oil strays onto a dry lens, clean it immediately with lens paper — never a laboratory tissue, which scratches the coating. Examiners love this practical point in protocol questions.' },
    { kind: 'figure', caption: 'Figure 1 — The compound light microscope in section: amber rays climb from the illuminator through the condenser cone to the specimen on the stage, are gathered by the objective, travel the body tube, and leave the eyepiece toward the eye.', svg: cell1BFig1() },

    /* ---------------------------------------------------------------- */
    /* section 2                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Magnification Is Not Resolution' },
    { kind: 'para', text: 'Magnification is a statement about size: it tells you how many times larger the image is than the object. Resolution is a statement about information: it is the smallest separation between two points at which the instrument still shows you two points rather than one fused blob. The two quantities are related — resolution sets a ceiling on useful magnification — but they are produced by different physics. Magnification is a geometric trick of lens curvature; resolution is imposed by the wave nature of light itself, which no amount of lens polishing can repeal.' },
    { kind: 'callout', tone: 'definition', title: 'The two quantities, formally', text: 'Magnification: the ratio of image size to object size, a pure number such as $400\\times$. Resolution (resolving power): the minimum distance $d$ between two points that the instrument can render as distinguishably separate. Smaller $d$ means better resolution. An instrument may magnify enormously while its resolution stays poor — the enlargement then simply spreads the blur over a bigger canvas.' },
    { kind: 'para', text: 'Push magnification beyond what the resolution supports and you commit the classic error called empty magnification. The image keeps growing, but no new detail appears; you are enlarging the diffraction blur, not the specimen. Photographers call it “blowing up” a picture past the pixel limit — the pixels get bigger, the content does not. Microscopists quantify the honest zone with a rule of thumb: the useful total magnification lies between about 500 and 1000 times the numerical aperture of the objective.' },
    { kind: 'callout', tone: 'warn', title: 'Empty magnification wastes effort and marks wrong answers', text: 'For an NA 1.4 oil lens the useful band is roughly 700–1400×. A 2000× “zoom” adds nothing but blur: detail is fixed at the diffraction limit. In data interpretation questions, treat any magnification far above $1000 \\times NA$ as a red flag the question setter planted on purpose.' },
    { kind: 'terms', items: [
      { term: 'resolution', def: 'The smallest separation between two points that an instrument can display as two distinct points rather than one; for the best light microscope about 200 nm, for the naked eye about 0.1 mm.' },
      { term: 'numerical aperture', def: 'A dimensionless rating of an objective’s light-gathering angle, defined as NA = n sin θ, where n is the refractive index of the medium between lens and specimen and θ the half-angle of the widest accepted light cone.' },
      { term: 'empty magnification', def: 'Enlargement beyond the resolution-supported band (~500–1000 × NA); the image grows but no new detail appears, because the blur, not the specimen, is being magnified.' },
      { term: 'phase contrast', def: 'Zernike’s contrast method (Nobel Prize 1953) that converts invisible phase differences, produced as light passes through transparent structures of different refractive index, into visible brightness differences — no stain required.' },
      { term: 'fluorochrome', def: 'A fluorescent dye or protein (for example fluorescein, DAPI, or GFP-derived tags) that absorbs light at one wavelength and re-emits it at a longer one, letting specific molecules glow against a dark field.' },
    ] },
    { kind: 'example', title: 'Illustration — judging a magnification against the useful band', steps: [
      'Now, list the totals the standard ladder gives with the 10× eyepiece: 40×, 100×, 400× and 1000×.',
      'So, for the NA 1.4 oil lens the useful band runs from about 500 × 1.4 = 700× up to 1000 × 1.4 = 1400×.',
      'Now, test each pairing against that band: 40×, 100× and 400× sit below it, and only 1000× lands inside.',
      'Hence the 100× oil objective plus 10× eyepiece (1000×) is the one honest pairing at full resolving power; the lower objectives are finders and framers that never exhaust their own numerical aperture.',
    ], answer: 'Only 1000× (100× oil with the 10× eyepiece) falls inside the 700–1400× band for NA 1.4.' },

    /* ---------------------------------------------------------------- */
    /* section 3                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Diffraction Limit' },
    { kind: 'para', text: 'Why can glass not resolve two atoms side by side? Because light travels as a wave, and a wave passing through any aperture — including the circular mouth of an objective — spreads at its edges. Diffraction is not an engineering defect; it is the same wave behaviour that bends ocean swell around a harbour wall. A point of light, imaged through a perfect lens, therefore never prints as a point: it prints as a tiny bullseye called an Airy disc, a bright core ringed by concentric fringes. Two nearby points in the specimen print as two Airy discs, and whether you see two objects or one depends entirely on how much the discs overlap.' },
    { kind: 'figure', caption: 'Figure 2 — Airy discs at the limits. Left: a resolved pair — the discs are separated far enough that the intensity trace shows two peaks with a dip between them. Right: a merged pair — the discs overlap and the trace collapses to a single hump.', svg: cell1BFig2() },
    { kind: 'para', text: 'How far apart must the discs be? That question forced microscopists to invent a number that rates how much of the diffraction pattern a lens can actually collect: the numerical aperture, NA = n sin θ. Here n is the refractive index of the medium between lens and specimen (air 1.00, water 1.33, oil 1.515) and θ is the half-angle of the widest light cone the objective accepts. A wide cone means the lens harvests the steep, detail-carrying diffracted rays; a narrow cone means it samples only the blurry core. Since sin θ can never exceed 1, NA can never exceed n — the physical ceiling of glass optics.' },
    { kind: 'figure', caption: 'Figure 3 — The acceptance cones. In air (n = 1.00) total internal reflection strangles the steep rays and the cone stays narrow; immersion oil (n = 1.515) optically welds slide to lens, preserving the wide cone and pushing NA toward its ~1.4 practical cap.', svg: cell1BFig3() },
    { kind: 'table', caption: 'Refractive index and the practical NA it permits', head: ['Medium at the lens tip', 'Refractive index n', 'Practical NA', 'Why it stops there'], rows: [
      ['Air (dry objectives)', '1.00', '~0.95', 'rays steeper than the critical angle reflect off the glass–air interface and never enter the lens'],
      ['Water (wet mounts)', '1.33', '~1.2', 'better optical match to glass, but living specimens limit geometry'],
      ['Immersion oil', '1.515', '~1.25–1.4', 'glass-and-oil continuity preserves steep rays; lens design caps NA near 1.4'],
    ] },
    { kind: 'para', text: 'Ernst Abbe turned these ideas into the most quoted inequality in microscopy. Working in Jena in the 1870s, he showed that an objective can only distinguish details whose spacing exceeds roughly half the wavelength of the light used, divided down by the aperture. In modern notation, the Abbe limit is $d = \\lambda/(2\\,NA)$. The Rayleigh criterion — a slightly different, wave-optics way of saying “just resolvable” when one Airy peak falls on the first ring of its neighbour — gives $d = 0.61\\,\\lambda/NA$. The two formulas differ only in their numerical constant because they ask subtly different questions, but they paint the same picture: shorter wavelengths and wider apertures resolve finer detail.' },
    { kind: 'derivation', title: 'Derivation — the Rayleigh limit at 550 nm, NA 1.4', statement: 'Compute the smallest separation two points can have and still be resolved by the best oil-immersion objective in green light.', steps: [
      { label: 'State the criterion', formula: 'd = \\frac{0.61\\,\\lambda}{NA}', explanation: 'Two points are just resolved when one Airy peak sits on the first dark ring of the other; 0.61 is the geometric constant for a circular aperture.' },
      { label: 'Substitute the wavelength', formula: 'd = \\frac{0.61 \\times 550\\ \\text{nm}}{1.4}', explanation: 'Green light near the middle of the visible band (400–700 nm) is what most transmitted-light work uses, and NA 1.4 is the practical best for oil.' },
      { label: 'Multiply the numerator', formula: '0.61 \\times 550 = 335.5\\ \\text{nm}', explanation: 'This is the blur radius before aperture is taken into account.' },
      { label: 'Divide by the aperture', formula: 'd = \\frac{335.5}{1.4} \\approx 239.6\\ \\text{nm}', explanation: 'The wider the cone the lens accepts, the smaller this number — and NA 1.4 is close to the physical ceiling.' },
    ], result: 'd ≈ 239.6 nm — and the Abbe form gives 550 ÷ (2 × 1.4) = 196.4 nm; either way, the wall stands near 200 nm.' },
    { kind: 'para', text: 'There, in one line of arithmetic, is the famous ~200 nm wall. With green 550 nm light at NA 1.4 the Abbe limit is 196.4 nm and the Rayleigh limit 239.6 nm — both conventionally rounded to “the light microscope resolves to about 0.2 micrometres.” Everything smaller — ribosomes at 25 nm, a cell membrane at 7 nm, DNA’s double helix at 2 nm — is invisible to direct light microscopy not because the image is too small but because the detail is hopelessly blurred. Can we at least choose a bluer light? Yes: violet 400 nm light through the same NA 1.4 lens lowers the Rayleigh limit to 0.61 × 400 ÷ 1.4 = 174.3 nm, a 1.375× sharpening — real, but only the wavelength ratio, and ultraviolet past 400 nm is invisible and damaging. The wall bends; it does not fall.' },
    { kind: 'example', title: 'Illustration — can this pair be resolved?', steps: [
      'Now, compute the limit: Abbe at 550 nm and NA 1.4 gives d = 550 ÷ (2 × 1.4) = 196.4 nm.',
      'So, any pair of points separated by more than 196.4 nm should print as two objects; any pair closer should fuse.',
      'Now, test the candidates: a 250 nm gap clears 196.4 nm comfortably — resolved. A 150 nm gap hides below it — merged into one blob.',
      'Hence resolution questions are threshold questions: compute the limit once, then simply compare each separation against it.',
    ], answer: '250 nm — resolved; 150 nm — not resolved (below the 196.4 nm limit).' },
    { kind: 'para', text: 'The wall also explains the instrument hierarchy you met in Lesson 1.1. Your naked eye resolves about 0.1 mm — 100,000 nm. The light microscope at 200 nm is therefore 500× finer (100,000 ÷ 200), and the transmission electron microscope, whose electrons behave as waves of effective wavelength far shorter than light, resolves 0.2 nm — another 1000× finer (200 ÷ 0.2), and a full 500,000× finer than your eye. Notice that magnification never enters these ratios; they are pure resolution quotients. The ladder below places super-resolution — Section 5’s subject — in its honest position between the light microscope and the electron beam.' },
    { kind: 'figure', caption: 'Figure 4 — The resolution ladder on a log scale: naked eye 0.1 mm → light microscope 200 nm → super-resolution 20–100 nm → transmission electron microscope 0.2 nm, with the ratios 500×, 1000× and 500,000× marked.', svg: cell1BFig4() },
    { kind: 'derivation', title: 'Derivation — the useful magnification band 700–1400×', statement: 'Show why an NA 1.4 objective is used at 700–1400× and no further.', steps: [
      { label: 'Fix the eye’s floor', formula: 'd_{eye} \\approx 0.1\\ \\text{mm} = 100{,}000\\ \\text{nm}', explanation: 'At a comfortable viewing distance the unaided eye cannot separate points closer than about a tenth of a millimetre.' },
      { label: 'Magnify the microscope’s best detail to that floor', formula: 'M_{min} = \\frac{100{,}000}{200} = 500\\times', explanation: 'Once the 200 nm finest detail is blown up to 100,000 nm, the eye can see it; less magnification wastes resolution the eye cannot yet read.' },
      { label: 'Allow a comfort factor of two', formula: 'M_{max} = 2 \\times M_{min} = 1000\\times', explanation: 'Pushing twice past the floor keeps the image easy to view; beyond that only the blur grows — empty magnification begins.' },
      { label: 'Scale the band by NA', formula: 'M_{useful} = (500\\ \\text{to}\\ 1000) \\times NA', explanation: 'Because d ∝ 1/NA, both bounds scale with aperture: a narrower lens has a proportionally lower honest ceiling.' },
      { label: 'Insert NA = 1.4', formula: '700\\times \\leq M_{useful} \\leq 1400\\times', explanation: 'Multiplying the bounds 500 and 1000 by 1.4 gives the working band for the best oil-immersion objectives.' },
    ], result: 'For NA 1.4 the useful band is 700–1400× — and the 100× objective with the 10× eyepiece (1000×) sits squarely inside it.' },
    { kind: 'callout', tone: 'insight', title: 'The wall is physics, not craft', text: 'No 19th-century lens grinder ever ground his way past 200 nm, and none ever will: the limit is written into the wave nature of light. When you later meet electron microscopes (shorter de Broglie wavelength) and fluorescent super-resolution (physical trickery around the blur), you will recognise both as changes to the physics, not to the grinding wheel. This is the deepest “why” in the whole chapter — resolution is diffraction management.' },
    { kind: 'formula', name: 'Total magnification', latex: 'M_{\\text{total}} = M_{\\text{obj}} \\times M_{\\text{eye}}', note: 'With the standard 10× eyepiece the ladder reads 40/100/400/1000.' },
    { kind: 'formula', name: 'Numerical aperture', latex: 'NA = n\\sin\\theta', note: 'n = 1.00 in air, 1.33 in water, 1.515 in oil; sin θ ≤ 1, so NA ≤ n.' },
    { kind: 'formula', name: 'Abbe diffraction limit', latex: 'd = \\frac{\\lambda}{2\\,NA}', note: 'At 550 nm and NA 1.4 this gives 196.4 nm — the classic ~200 nm wall.' },
    { kind: 'formula', name: 'Rayleigh criterion', latex: 'd = \\frac{0.61\\,\\lambda}{NA}', note: 'At 550 nm and NA 1.4 this gives 239.6 nm; at 400 nm, 174.3 nm.' },

    /* ---------------------------------------------------------------- */
    /* section 4                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Staining and Contrast Register' },
    { kind: 'para', text: 'Diffraction sets the floor of detail, but a second problem comes first: most cell contents are transparent. A living cell in water is a bag of watery solutions whose parts differ only slightly in refractive index, so an unstained image is pale grey soup — resolved in principle, invisible in practice. Contrast techniques manufacture visibility. The classical register stains the chemistry; the optical register (phase contrast, DIC) converts invisible phase shifts into visible brightness; the fluorescence register lights up chosen molecules against the dark. Each tool in the register answers a different examination question, and you should be able to name the tool from the question.' },
    { kind: 'para', text: 'The classical workhorse of histology is the H&E stain — haematoxylin and eosin. Haematoxylin, a dye with a chemical appetite for nucleic acids, paints nuclei blue-purple; eosin, an acid dye, paints cytoplasmic proteins and extracellular matrix shades of pink and red. Every pathology report that reads “nuclei enlarged, mitoses frequent” was written from H&E sections, so the colour code — basophilic blue nuclei, eosinophilic pink cytoplasm — is worth memorising as a pair. It works because stained structures now absorb light strongly, and absorption is contrast the eye reads instantly.' },
    { kind: 'para', text: 'For bacteria, the register’s most famous entry dates to 1884, when the Danish physician Hans Christian Gram noticed that some cells keep a crystal-violet complex through alcohol and others surrender it. The sequence runs: crystal violet (the primary stain, all cells go purple), iodine (the mordant, which fixes the dye into large complexes), alcohol (the decolouriser, the decisive step), then safranin (the counterstain, which recolours whatever lost the complex). Gram-positive cells, with their thick peptidoglycan walls, retain the violet complex and finish purple; Gram-negative cells, whose thin walls and outer membrane let alcohol wash the complex out, take the pink safranin instead. The reaction splits the bacterial kingdom in two and, for over a century, has been the first diagnostic fork in clinical microbiology.' },
    { kind: 'para', text: 'A third classical stain, Giemsa, mixes azure and eosin dyes to reveal blood parasites and the striped banding of chromosomes. It is the standard stain for malaria parasites inside red cells, for trypanosomes, and for the leishmanias; in genetics laboratories it paints the G-bands along metaphase chromosomes that karyotyping reads like a barcode. Notice the pattern across H&E, Gram and Giemsa: each is a chemistry lesson encoded in colour, and each predates the electron microscope by decades.' },
    { kind: 'callout', tone: 'historical', title: 'Two Nobels in one register', text: 'Frits Zernike invented phase contrast in the 1930s while perfecting telescope mirrors, and received the 1953 Nobel Prize in Physics for it — the first Nobel awarded for microscope design. Decades later the chemistry of glowing proteins earned Shimomura, Chalfie and Tsien the 2008 Nobel Prize in Chemistry for GFP. Contrast, it turns out, is Nobel territory twice over.' },
    { kind: 'para', text: 'Phase contrast answers the transparency problem without killing the cell. Light passing through a structure of slightly different refractive index emerges with its phase shifted — crests displaced by a fraction of a wavelength — but the eye is blind to phase. Zernike’s optical trick uses a phase plate in the objective to amplify those shifts into amplitude differences, so transparent organelles appear as light and dark structure in a fully hydrated, living cell. Differential interference contrast (DIC), developed later with Nomarski’s prism work, achieves a similar feat by interference of two split beams, giving an attractive pseudo-three-dimensional relief and optical sectioning. Both let you watch mitosis happen in real time, which no stain permits.' },
    { kind: 'para', text: 'Fluorescence changes the game from “make everything visible” to “make one chosen molecule visible.” A fluorochrome absorbs excitation light at one wavelength and emits it at a longer wavelength; filters block the excitation light, so labelled structures glow on a black field with near-perfect specificity. Antibodies conjugated to fluorescein tag a chosen protein; DNA probes paint whole chromosomes in spectral colours. The register’s Nobel moment came when the green fluorescent protein — GFP, naturally glowing in a Pacific jellyfish — was cloned as a genetic tag: Shimomura isolated the protein, Chalfie expressed it as a marker in living cells, and Tsien engineered its colour palette. The 2008 Nobel Prize in Chemistry honoured all three, and molecular cell biology has glowed green ever since.' },
    { kind: 'callout', tone: 'definition', title: 'Fluorescence microscopy, in one sentence', text: 'Fluorescence microscopy images only those molecules that a fluorochrome has labelled, by exciting them at one wavelength and collecting their longer-wavelength emission through filters that reject the excitation light — specificity comes from the chemistry of the label, not from the optics of the lens.' },
    { kind: 'para', text: 'One register entry sits between fluorescence and the super-resolution section: the confocal microscope. A confocal instrument illuminates the specimen point by point with a focused laser and places a pinhole in front of the detector at exactly the conjugate focal plane, so light from above or below the focal plane is physically blocked. The result is a razor-thin optical section; scan the specimen in depth and a computer stacks the sections into a three-dimensional image. Every glossy three-dimensional cell image in a modern textbook almost certainly passed through a confocal pinhole.' },

    /* ---------------------------------------------------------------- */
    /* section 5                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Breaking the Wall' },
    { kind: 'para', text: 'For a century the ~200 nm wall stood as a fact of nature, and textbooks said so — including older editions that confidently informed students “nothing smaller than about half a wavelength of light can ever be seen with light.” The statement was true of ordinary lenses and wrong about light itself. The diffraction limit is a limit on patterns of light; if you re-pattern the light, or re-pattern the sample’s response to light, the blur can be circumvented. The 2014 Nobel Prize in Chemistry — Eric Betzig, Stefan Hell and William Moerner — honoured exactly that discovery, and the methods now deliver 20–100 nm in biological specimens.' },
    { kind: 'para', text: 'Structured illumination microscopy (SIM) is the gentlest of the family. It illuminates the specimen with a fine striped grid pattern; the moiré interference between grid and specimen shifts normally invisible high-frequency detail down into the lens’s visible range, and several grid orientations plus computational reconstruction double the effective resolution to roughly 100 nm. SIM’s virtue is speed and gentle light, which makes it the super-resolution method of choice for living cells.' },
    { kind: 'para', text: 'STED, Stefan Hell’s brainchild, is the boldest. A laser spot excites fluorescent molecules as usual, but a second doughnut-shaped beam circles the spot and knocks every molecule at its rim back to the ground state before it can emit. Only a tiny central sub-disk is left glowing, and scanning that shrunk spot builds an image at 20–100 nm. The trick does not violate Abbe — the doughnut is itself a diffraction-limited pattern — because the extra resolution is bought with molecular physics: the sample is switched, not the lens enlarged.' },
    { kind: 'para', text: 'PALM and STORM take a third route: single-molecule localisation. By chemical trickery only a sparse random subset of fluorochromes is switched on per frame, each appearing as an isolated diffraction-limited blob whose centre can be computed to a few nanometres. Repeat over thousands of frames, stack the localisations, and a pointillist image emerges — Seurat painted with dots, and so does PALM/STORM, resolving structures down to about 20 nm. Betzig’s PALM and Moerner’s single-molecule groundwork share the 2014 prize with Hell’s STED; Zhuang Xiaowei’s STORM soon made the method routine.' },
    { kind: 'callout', tone: 'insight', title: 'Honest edges of the super-resolution claim', text: '“Breaking the diffraction limit” has fine print. STED needs intense beams that can photobleach or phototoxic-burn live cells; PALM/STORM need thousands of frames, so dynamics are lost; SIM caps near 100 nm. Labels must reach the target — antibodies are bulky, and tagged proteins can perturb the very structure being studied. Super-resolution is a triumph of physical chemistry, and each method trades something: speed, light dose, depth, or label fidelity.' },
    { kind: 'para', text: 'Where does this leave the ladder of Lesson 1.1? Alive and well, with a new rung. The eye still reads 0.1 mm; the light microscope still stops at the 200 nm wall; super-resolution now threads 20–100 nm into living, labelled cells; and the electron microscope still owns 0.2 nm on dead, fixed material. Lesson 1.3 builds on exactly this ladder: before you can interpret the images of organelles that fill the rest of this book, you must know which instrument drew each line — and what its blur did to the truth. Treat every micrograph you meet from here on as an instrument statement first and a picture second. The exam mapping below tells you where each piece of this lesson is asked.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined (exam-style mapping only)', text: 'NEET (Unit III, Cell Structure and Function): microscope parts, magnification arithmetic, Gram stain colours. AP Biology (Unit 2): magnification-versus-resolution reasoning and membrane-scale interpretation. IB/A-Level: magnification and scale-bar calculations from light and electron micrographs. MCAT (Chemical/Physical Foundations): wave optics — diffraction, the 0.61 λ/NA form, and refractive-index effects. IBO: instrument physics (NA, Abbe) plus super-resolution mechanisms as application questions. Every figure and number above is exam-style illustrative content, not a verbatim past paper.' },

    /* ---------------------------------------------------------------- */
    /* quiz                                                             */
    /* ---------------------------------------------------------------- */
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'With the standard 10× eyepiece in place, the 40× objective delivers a total magnification of:', options: ['100×', '1000×', '40×', '250×', '400×'], answer: 4, explain: 'Total magnification is the product of objective and eyepiece: 40 × 10 = 400×. The 100× belongs to the 10× objective, the 1000× to the 100× oil lens, and the remaining distractors ignore the eyepiece product entirely.' },
      { q: 'Green light (λ = 550 nm) through an NA 1.4 oil lens gives an Abbe limit closest to:', options: ['550 nm', '275 nm', '196.4 nm', '239.6 nm', '98 nm'], answer: 2, explain: 'Abbe: d = λ/(2 NA) = 550 ÷ 2.8 = 196.4 nm. The 239.6 nm option is the Rayleigh figure for the same lens — a deliberate criterion trap; 275 nm divides λ by only one 2, and 98 nm divides it twice more.' },
      { q: 'In the Gram stain, the step that actually decides whether a cell finishes purple or pink is:', options: ['crystal violet staining', 'the alcohol decolourising step', 'heat fixation', 'iodine mordanting', 'safranin counterstaining'], answer: 1, explain: 'All cells stain purple until alcohol is applied: Gram-positive walls retain the crystal violet–iodine complex, Gram-negative ones lose it and must take the pink safranin. Every other step happens to both cell types alike — the alcohol is the fork in the road.' },
      { q: 'Zernike won the 1953 Nobel Prize in Physics for phase contrast, a technique that:', options: ['turns invisible phase shifts into visible brightness differences without staining', 'pushes magnification past 1000×', 'beats the diffraction limit with patterned light', 'labels proteins with a glowing green protein', 'replaces glass optics with electron beams'], answer: 0, explain: 'Phase contrast converts phase differences between light rays into amplitude (brightness) differences, revealing transparent living cells unstained. Beating the diffraction limit is super-resolution (Nobel 2014), the green protein is GFP (2008), and magnification is irrelevant to the prize.' },
      { q: 'For an NA 1.4 objective, the band of useful total magnifications is about:', options: ['40× to 1000×', '100× to 400×', '2000× to 5000×', '700× to 1400×', 'any value above 1000×'], answer: 3, explain: 'The rule is 500–1000 × NA, and 1.4 turns that into roughly 700–1400×. Above the ceiling sits empty magnification — larger images, no new detail — and the objective ladder’s 1000× pairing sits comfortably inside the band.' },
    ] },

    /* ---------------------------------------------------------------- */
    /* exercises                                                        */
    /* ---------------------------------------------------------------- */
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A student swings the 40× objective into place while looking through the standard 10× eyepiece. What total magnification results, and is it inside the useful band for an NA 1.4 objective?',
          solution: [
            'Now, total magnification is the objective magnification times the eyepiece magnification.',
            'So, $M = 40 \\times 10 = 400\\times$.',
            'Now, check the band: for NA 1.4 the useful band runs 700–1400×, and 400× sits below it.',
            'Hence the image is honest but under-magnified — the 40× lens is a framer, and its resolution is never the bottleneck at this pairing.',
          ], answer: '400× — below the 700–1400× band, so fine detail remains unused at this setting.',
          figures: [{ caption: 'The objective ladder at a fixed 10× eyepiece: totals of 40×, 100×, 400× and 1000×.', svg: cell1BSol1() }] },
        { q: 'State the function of the condenser, and describe what happens to the image when it is badly mis-centred.',
          solution: [
            'Now, the condenser sits beneath the stage, above the illuminator.',
            'So, its job is to collect the lamp’s rays and concentrate them into a bright, even cone that fills the objective’s aperture.',
            'Now, if it is mis-centred or racked too low, the cone misses part of that aperture.',
            'Hence illumination falls unevenly, contrast drops, and even a perfect objective resolves less — the specimen, not the lens, is being starved.',
          ], answer: 'The condenser concentrates illuminator light into an even cone; mis-centred, it starves the objective aperture — dim, low-contrast, poorly resolved images.' },
      ] },
      { level: 'L2', questions: [
        { q: 'An objective tip is immersed in water (n = 1.33) and accepts a light cone of half-angle 60°. Compute its numerical aperture.',
          solution: [
            'Now, use the definition: NA = n sin θ.',
            'So, sin 60° = 0.866.',
            'Hence NA = 1.33 × 0.866 ≈ 1.15.',
            'Check: this beats any dry lens (NA ≤ ~0.95) yet stays under the oil cap of ~1.4 — exactly as the n value predicts.',
          ], answer: 'NA ≈ 1.15.' },
        { q: 'Using the Abbe limit, find the smallest resolvable separation for a dry objective of NA 0.95 with 550 nm light.',
          solution: [
            'Now, the Abbe limit reads d = λ/(2 NA).',
            'So, substitute: d = 550 ÷ (2 × 0.95) = 550 ÷ 1.9.',
            'Hence d = 289.5 nm.',
            'Now, compare with the oil lens: at NA 1.4 the same light gives 196.4 nm — the oil immersion register buys a full third of the detail.',
          ], answer: 'd ≈ 289.5 nm; the NA 1.4 oil lens improves this to 196.4 nm.' },
        { q: 'Two bacterial structures sit 250 nm apart; a second pair sits 150 nm apart. Using 550 nm light through an NA 1.4 lens, judge each pair.',
          solution: [
            'Now, compute the threshold once: Abbe gives d = 550 ÷ (2 × 1.4) = 196.4 nm.',
            'So, the 250 nm pair exceeds 196.4 nm — its Airy discs separate enough to print as two objects.',
            'Now, the 150 nm pair hides below 196.4 nm — the discs fuse and the pair prints as one blob.',
            'Hence resolution judgements are threshold comparisons, never magnification judgements.',
          ], answer: '250 nm pair — resolved; 150 nm pair — merged.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Rayleigh limit at 550 nm and at 400 nm for an NA 1.4 objective, and state exactly how much violet light buys.',
          solution: [
            'Now, apply the Rayleigh form: d = 0.61 λ ÷ NA.',
            'So, at 550 nm: 0.61 × 550 = 335.5, and 335.5 ÷ 1.4 = 239.6 nm.',
            'Now, at 400 nm: 0.61 × 400 = 244, and 244 ÷ 1.4 = 174.3 nm.',
            'Hence the ratio 239.6 ÷ 174.3 ≈ 1.375 — violet buys exactly the wavelength ratio, 550 ÷ 400.',
            'So, the wall bends with bluer light but never falls below half the wavelength: at 400 nm the Abbe form still gives 142.9 nm.',
          ], answer: '239.6 nm at 550 nm; 174.3 nm at 400 nm — a 1.375× sharpening.',
          figures: [{ caption: 'Same NA 1.4 lens, two wavelengths: the Rayleigh bar shrinks from 239.6 nm to 174.3 nm.', svg: cell1BSol3() }] },
        { q: 'A catalogue advertises a dry objective (NA 0.95) sold with strong eyepieces that reach 1900× total magnification. Judge the claim using the useful-band rule.',
          solution: [
            'Now, the useful band is 500–1000 × NA.',
            'So, for NA 0.95 the honest ceiling is 1000 × 0.95 = 950×, and the floor is 475×.',
            'Now, 1900× is double even the ceiling — every enlargement past ~950× magnifies the diffraction blur, not the specimen.',
            'Hence the claim is classic empty magnification: impressive number, no added information.',
          ], answer: 'Empty magnification — the NA 0.95 band tops out near 950×, so 1900× magnifies blur.' },
        { q: 'Verify the resolution ratios along the instrument chain: naked eye (0.1 mm) → light microscope (200 nm) → TEM (0.2 nm).',
          solution: [
            'Now, convert the eye’s floor: 0.1 mm = 100,000 nm.',
            'So, eye → light microscope: 100,000 ÷ 200 = 500× finer.',
            'Now, light microscope → TEM: 200 ÷ 0.2 = 1000× finer.',
            'Hence eye → TEM overall: 100,000 ÷ 0.2 = 500,000× finer.',
            'So, the whole hierarchy hangs on three divisions — and magnification never entered the argument.',
          ], answer: '500× · 1000× · 500,000×.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style (NEET pattern, Unit III): with an NA 1.2 objective and 600 nm light, the smallest resolvable separation is closest to — (a) 600 nm (b) 300 nm (c) 250 nm (d) 500 nm.',
          solution: [
            'Now, the NEET-favoured form is the Abbe limit, d = λ/(2 NA).',
            'So, d = 600 ÷ (2 × 1.2) = 600 ÷ 2.4.',
            'Hence d = 250 nm — option (c).',
            'Now, eliminate the rest: 600 nm forgets the aperture, 300 nm divides by only one 2, and 500 nm is the wavelength rounded down.',
          ], answer: '250 nm — option (c).' },
        { q: 'Exam-style: arrange the Gram stain steps — safranin, iodine, crystal violet, alcohol — in order, and give the final colour of a Gram-negative cell.',
          solution: [
            'Now, recall the 1884 sequence: primary stain, mordant, decolouriser, counterstain.',
            'So, the order is crystal violet → iodine → alcohol → safranin.',
            'Now, Gram-negative cells lose the crystal violet–iodine complex when alcohol strips their thin walls, then take the safranin.',
            'Hence a Gram-negative cell finishes pink; a Gram-positive cell keeps the complex and finishes purple.',
          ], answer: 'crystal violet → iodine → alcohol → safranin; Gram-negative = pink.' },
        { q: 'Exam-style (MCAT Chemical/Physical Foundations): a 0.61 λ/NA objective images 500 nm light at NA 1.3 — what is its Rayleigh limit, and are two points 240 nm apart resolved?',
          solution: [
            'Now, multiply the numerator: 0.61 × 500 = 305.',
            'So, divide by the aperture: 305 ÷ 1.3 = 234.6.',
            'Now, compare the pair: 240 nm exceeds 234.6 nm, so the Airy discs separate enough to read as two.',
            'Hence the limit is about 234.6 nm, and the 240 nm pair is (just) resolved.',
          ], answer: '≈ 234.6 nm; yes — 240 nm clears the limit narrowly.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why NA can never exceed the refractive index n, and why immersion oil lifts the practical ceiling to about 1.4.',
          solution: [
            'Now, write the definition: NA = n sin θ.',
            'So, since sin θ ≤ 1 for any real angle, NA ≤ n follows immediately — no medium, no aperture beyond its index.',
            'Now, in air (n = 1.00) steep rays crossing the glass–air boundary reflect totally, so the widest usable cone is strangled and dry objectives stop near NA 0.95.',
            'So, oil (n = 1.515) optically welds slide to lens: no refraction jump survives, the steep rays reach the objective, and lens geometry caps the result near NA 1.4.',
            'Hence the ceiling ~1.4 is a collaboration — sin θ supplies the headroom, oil delivers it.',
          ], answer: 'NA ≤ n because sin θ ≤ 1; oil preserves the steep rays, letting real objectives reach NA ≈ 1.4.',
          figures: [{ caption: 'NA = n sin θ as a right triangle: the hypotenuse is the medium’s index, the vertical leg is the aperture.', svg: cell1BSol2() }] },
        { q: 'Your eyepiece is fixed at 10×. Which objective pairings land inside the 700–1400× band of an NA 1.4 lens, and what does that reveal about the 4× objective’s purpose?',
          solution: [
            'Now, the ladder with the 10× eyepiece reads 40×, 100×, 400× and 1000×.',
            'So, only 1000× (the 100× oil lens) falls inside 700–1400×; 400× falls below the floor.',
            'Now, the 4× lens gives 40× total — far under even its own modest band (500–1000 × 0.10 = 50–100×).',
            'Hence the low powers are finders and framers by design: they trade resolving power for field of view, and no eyepiece choice can make 40× exhaust an NA 1.4 aperture.',
          ], answer: 'Only 100× oil (1000× total) sits inside the band; the 4× lens is a finder that never approaches its own ceiling.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Explain the physical trick by which STED beats the ~200 nm wall, and defend the claim that it does not violate Abbe’s law.',
          solution: [
            'Now, STED scans a laser spot that excites fluorescent molecules, as any microscope does.',
            'So, a second doughnut-shaped beam rings the spot and de-excites every molecule at its rim before it can emit.',
            'Now, only the tiny central sub-disk stays allowed to fluoresce — the effective spot shrinks to 20–100 nm, and scanning it paints a super-resolved image.',
            'Hence Abbe stands untouched: the doughnut is itself a diffraction-limited pattern, and the resolution gain comes from switching the sample’s molecules, not from widening the lens cone.',
          ], answer: 'STED de-excites the ring around the spot, shrinking the emitting region to 20–100 nm; Abbe still governs each beam, but patterned molecular switching buys the extra detail.' },
        { q: 'Compare SIM with PALM/STORM in operating principle, resolution ceiling and speed, and assign each its home turf.',
          solution: [
            'Now, SIM floods the specimen with a fine striped grid; the moiré between grid and specimen folds invisible high-frequency detail into the lens’s range, and reconstruction doubles the resolution.',
            'So, SIM reaches about 100 nm and runs fast on gentle light — its turf is living, dynamic cells.',
            'Now, PALM/STORM instead switch sparse single molecules on, localise each blob’s centre to a few nanometres, and stack thousands of frames into a pointillist map.',
            'So, PALM/STORM reach about 20 nm but slowly, and on fixed or slowly-moving structure.',
            'Hence the trade is clean: SIM owns dynamics at 100 nm, PALM/STORM own architecture at 20 nm — both walk through the door the 2014 Nobel work opened.',
          ], answer: 'SIM — patterned illumination, ~100 nm, fast, live-cell friendly; PALM/STORM — single-molecule localisation, ~20 nm, best on fixed structure.' },
      ] },
    ] },
  ],
}

export const lessonCell103: Lesson = {
  id: 'cell-the-two-electron-microscopes',
  number: '1.3',
  title: 'The Two Electron Microscopes',
  concepts: [
    'de Broglie wavelength of accelerated electrons',
    'transmission electron microscope (TEM)',
    'scanning electron microscope (SEM)',
    'ultramicrotomy and heavy-metal staining',
    'secondary electrons and sputter coating',
    'vitrification and cryo-EM single-particle reconstruction',
    'ultrastructure',
    'the LM/TEM/SEM/cryo-EM complementarity',
  ],
  objectives: [
    'Recompute the electron wavelength ladder (3.70 pm at 100 kV, 2.51 pm at 200 kV, 1.96 pm at 300 kV) and place it honestly against the 550 nm of green light',
    'Walk the TEM preparation chain station by station, and explain why each station — fixation, dehydration, embedding, sectioning, staining — is both necessary and an artifact risk',
    'Distinguish TEM from SEM by signal geometry: the beam through a <100 nm section versus the beam rastering a coated surface, with secondary electrons as the standard SEM signal',
    'State the working resolution of each craft (LM 200 nm, bio-TEM 0.2 nm = 2 Å, SEM 1–10 nm, cryo-EM 0.25 nm = 2.5 Å) and what limits each',
    'Explain vitrification and single-particle reconstruction, and price the 2017 Nobel chemistry and the apoferritin 2.5 Å map',
    'Choose the right microscope for a stated biological question, and name the honest edges no electron beam crosses',
  ],
  prerequisites: ['cell-resolution-against-magnification'],
  sources: ['utah-em-tutorial', 'nanoscience-tem', 'nobel-2017-cryoem'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. why electrons — the wall glass cannot pass                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why electrons: the wall that glass cannot pass' },
    {
      kind: 'para',
      text: 'Lesson 1.2 left the light microscope pressed against a wall. The finest detail a light microscope can honestly resolve — two points told apart rather than smeared into one — is about 200 nanometres, because visible light itself travels in waves roughly 400–700 nm long and a wave cannot flag an object much smaller than its own length. Ribosomes, membranes in cross-section, a single virus, the filaments of the cytoskeleton: all sit below that 200-nm wall, built on a scale the old optics simply cannot report. The wall is not a defect of the lens-maker\u2019s craft; it is the physics of light itself. If you want to see the machinery of the cell, you need a shorter wave.',
    },
    {
      kind: 'para',
      text: 'The escape was proposed in 1924 by Louis de Broglie, and it is one of the boldest sentences in physics: that matter behaves as a wave, with a wavelength set by its momentum. An electron is not only a charged particle to be steered; it is also a wave, and — here is the practical miracle — a very short one if you accelerate it. Fire electrons through a potential difference of tens of thousands of volts and their momentum grows, so their wavelength shrinks, into a regime thousands of times finer than any light wave. The table below is the working ladder this lesson uses; the numbers are the standard accelerator values, already carrying the relativistic corrections for electrons moving at a fair fraction of the speed of light.',
    },
    {
      kind: 'equation',
      latex: '\\lambda = \\dfrac{h}{p}',
      note: 'The de Broglie relation: wavelength equals Planck\u2019s constant divided by momentum. Accelerate the electron and $p$ grows, so \\lambda shrinks — the whole microscope follows from this one line. The working ladder: 3.70 pm at 100 kV, 2.51 pm at 200 kV, 1.96 pm at 300 kV.',
    },
    {
      kind: 'table',
      caption: 'The wavelength ladder: accelerating voltage buys a shorter electron wave. One picometre (pm) is a thousandth of a nanometre.',
      head: ['Accelerating voltage', 'Electron wavelength', 'In nanometres', 'Versus green light (550 nm)'],
      rows: [
        ['100 kV', '3.70 pm', '0.0037 nm', 'over 100,000× shorter'],
        ['200 kV', '2.51 pm', '0.00251 nm', 'over 200,000× shorter'],
        ['300 kV', '1.96 pm', '0.00196 nm', 'over 280,000× shorter'],
        ['green light (comparison)', '550 nm', '550 nm', 'the wall of Lesson 1.2'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Derivation 1 — from picometres to the 100,000-fold claim',
      statement: 'Convert the 100-kV electron wavelength to nanometres and check the honest comparison with green light: how many times shorter is 0.0037 nm than 550 nm?',
      steps: [
        { label: 'Write the ladder value', formula: '\\lambda_{100\\,\\text{kV}} = 3.70\\ \\text{pm}', explanation: 'The standard relativistic wavelength for electrons accelerated through 100,000 volts. Every microscope built for routine biology sits at or near this rung.' },
        { label: 'Convert pm to nm', formula: '1\\ \\text{pm} = 10^{-3}\\ \\text{nm}', explanation: 'The pico- prefix is one thousandth: a picometre is a nanometre cut into a thousand parts. So dividing by 1000 converts picometres to nanometres.' },
        { label: 'Divide by 1000', formula: '3.70 \\div 1000 = 0.0037\\ \\text{nm}', explanation: 'The electron wave, in the same units as light: 0.0037 nm. Hold this conversion — half the arithmetic errors in this topic are unit slips at exactly this step.' },
        { label: 'Take the ratio to green light', formula: '\\dfrac{550}{0.0037} \\approx 148{,}649', explanation: '550 nanometres of green light, divided by 0.0037 nanometres of electron wave: about 148,649. The honest spoken phrase is "over 100,000 times shorter" — precise enough, and impossible to over-claim.' },
        { label: 'Sanity-check the register', formula: '148{,}649 > 100{,}000', explanation: 'The claim "over 100,000×" holds with a wide margin, but "a million times shorter" would be false. The discipline of this lesson: quote the ratio the division actually gives.' },
      ],
      result: 'At 100 kV the electron wavelength is $3.70/1000 = 0.0037$ nm, and $550/0.0037 \\approx 148{,}649$: the electron wave is over 100,000 times shorter than green light.',
    },
    {
      kind: 'example',
      title: 'Example 1 — sizing the smallest thing a bio-TEM can show',
      steps: [
        'A working bio-TEM resolves about 0.2 nm — two details 0.2 nm apart can be told apart. A ribosome is roughly 25 nm across.',
        'Split: how many resolution-elements fit across one ribosome? Take $25 \\div 0.2$.',
        'So $25/0.2 = 125$: the microscope could draw 125 independent features side by side across the ribosome\u2019s width.',
        'Now the honest footnote: that is the ceiling of what the optics could carry. Stain grain, beam damage and lens imperfections spend part of the budget, so real published detail sits coarser than 125 elements — but orders of magnitude finer than the light microscope, which sees a 25-nm ribosome as a single blurred dot at best.',
      ],
      answer: 'a 25-nm ribosome spans 25 ÷ 0.2 = 125 resolution-elements for a 0.2-nm TEM — the light microscope cannot resolve it at all',
    },
    {
      kind: 'para',
      text: 'But wavelength alone builds nothing. You cannot focus electrons with glass: glass interacts with X-rays and visible light, not with electrons, and an electron hitting any matter is scattered or absorbed within a hair\u2019s breadth. Two pieces of engineering follow, and they define the entire machine. First, the beam must travel in VACUUM: air molecules are matter, and matter scatters electrons, so the whole column is pumped to a high vacuum or the beam dies within millimetres. Second, the lenses are ELECTROMAGNETIC: coils carrying current generate magnetic fields that bend electron paths exactly the way a convex glass surface bends light rays, so a microscope can be built from wire and iron instead of ground glass. The geometry of gun, condenser, objective and projector survives the translation; only the physics of the bending changes.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Electromagnetic lens',
      text: 'An ELECTROMAGNETIC LENS is a coil-and-iron assembly whose magnetic field deflects passing electrons toward a common focus, playing the role that a curved glass surface plays for light. Its focal length is tuned by the coil current, not by grinding; it requires the beam to be a stream of charged particles; and it is far from perfect — its imperfections (chiefly spherical and chromatic aberration) are one reason the 0.0037-nm wavelength does not deliver 0.0037-nm images.',
    },
    {
      kind: 'para',
      text: 'And now the honesty that will run through this whole lesson like a watermark: the wavelength sets a CEILING, not a promise. If the wave were everything, a 100-kV microscope would resolve 0.0037 nm — thirty or forty times finer than the best biological electron micrographs ever delivered. What actually limits practice is everything around the wave: the aberrations of the electromagnetic lenses, the grain size of the heavy-metal stains that make biological material visible at all, the damage the beam itself does to the specimen, and the prep chain that fixes, dehydrates and embeds the tissue. Practical biological TEM resolution is about 0.2 nm — 2 Å. Enormous, world-changing, a hundred thousand times better than light — and still only a fraction of what the bare physics allows. Keep both numbers in one breath: 0.0037 nm the wave, 0.2 nm the craft.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The honest register: ceiling versus craft',
      text: 'Wavelength decides what the beam COULD distinguish; lenses, stains and damage decide what the image WILL show. The 100,000-fold wavelength gain over light is real, but the resolution actually delivered to biology is about 0.2 nm — roughly a thousand-fold gain over the 200-nm light wall. Every exam answer and every research claim in this topic is judged on whether it quotes the ceiling or the craft, and names which one it is quoting.',
    },
    /* -------------------------------------------------------------- */
    /* 2. TEM — the beam through                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'TEM — the beam through' },
    {
      kind: 'para',
      text: 'The transmission electron microscope keeps the word its name was built on: TRANSMISSION. The beam is fired down the evacuated column from the gun, shaped by the condenser, and then it must PASS THROUGH the specimen — the electrons that emerge on the far side, scattered to degrees that depend on what they crossed, are the ones the objective and projector lenses collect into the image. Nothing opaque can be seen; whatever the beam cannot cross simply does not exist for a TEM. This single geometric fact dictates everything about how biological specimens are prepared, and it is the difference between a light-microscope slide and an electron-microscope block: the specimen must be cut THIN. Not slide-thin — thinner than anything a paraffin microtome dreams of. A section for TEM must be well under 100 nanometres thick; the standard for routine work is 50–100 nm, roughly a hundredth of the thickness of the thin sections light microscopy uses. Electrons at 100 kV cross such a slice and still have enough energy left to be focused into an image.',
    },
    {
      kind: 'para',
      text: 'Getting a cell down to 50–100-nm slices without destroying its architecture is a craft with five stations, and this lesson pins the chain station by station because every examination in the world that prices microscopy prices this chain. The tissue is first FIXED, so that every protein and lipid is chemically cross-linked into permanence before death\u2019s own demolition — autolysis, the cell\u2019s enzymes digesting their neighbours — can begin. Glutaraldehyde does the protein work: its two reactive arms tie neighbouring proteins into a stable mesh. Osmium tetroxide does the lipid work: it fixes and stains the membranes that glutaraldehyde leaves soft. Then the water must go, because water and the embedding plastic are immiscible — the tissue passes through a GRADED ETHANOL series, 50%, 70%, 90%, 100%, each step drawing out more water so the exchange is gentle rather than violent. Then comes EMBEDDING: liquid epoxy resin infiltrates the dehydrated tissue and is cured hard, turning the specimen into a plastic block that can be machined like fine ebony. Then SECTIONING: the ultramicrotome advances the block, with a mechanical sweep finer than a micrometre, past a knife — glass for routine work, diamond for the finest ribbons — and slices peel off at 50–100 nm, so thin they are transparent and must be handled on water, floating on the liquid\u2019s surface tension. Finally MOUNTING: a small copper grid, about 3 mm across, scoops the floating sections out of the water bath, and the grid dries and goes into the column.',
    },
    {
      kind: 'figure',
      caption: 'The TEM prep pipeline as five stations. 1 FIX: glutaraldehyde cross-links proteins, osmium tetroxide fixes and darkens lipids. 2 DEHYDRATE: the graded ethanol ladder 50% → 100% replaces water with alcohol. 3 EMBED: epoxy resin infiltrates and cures to a hard block. 4 SECTION: the ultramicrotome and its glass or diamond knife cut 50–100 nm slices. 5 MOUNT: the slices, floating on water, are lifted onto a ~3 mm copper grid. Every station is also an artifact risk — the chain is why conventional electron micrographs show chemically processed, fully dead matter.',
      svg: cell1CFig3({
        aria: 'A five-station pipeline: fix with glutaraldehyde and osmium tetroxide, dehydrate through graded ethanol from 50 to 100 percent, embed in epoxy resin, section on an ultramicrotome with a glass or diamond knife at 50 to 100 nanometres, and mount the floating sections on a three-millimetre copper grid, with arrows between the stations.',
      }),
    },
    {
      kind: 'table',
      caption: 'The TEM preparation chain, station by station: what each step does, and what it risks. This table is the exam register for "describe the preparation of material for TEM".',
      head: ['Station', 'Agent / instrument', 'What it does', 'What can go wrong'],
      rows: [
        ['1. Fix', 'glutaraldehyde', 'cross-links proteins into a stable mesh', 'slow penetration leaves inner tissue unfixed; chemistry changes cell volume'],
        ['1. Fix (lipids)', 'osmium tetroxide', 'fixes membranes; adds electron-scattering heavy metal', 'lipid extraction if delayed; it is volatile and hazardous'],
        ['2. Dehydrate', 'graded ethanol, 50% → 100%', 'replaces water with alcohol so resin can enter', 'shrinkage and extraction of fats at the high steps'],
        ['3. Embed', 'epoxy resin', 'infiltrates and cures to a machinable block', 'poor infiltration leaves holes; polymerization damage'],
        ['4. Section', 'ultramicrotome + glass or diamond knife', 'cuts 50–100 nm slices thin enough for the beam', 'knife marks, chatter, folds; thicker sections blur the image'],
        ['5. Mount', '~3 mm copper grid', 'carries the floating section into the column', 'sections tear or fold on transfer; grid contamination'],
      ],
    },
    {
      kind: 'para',
      text: 'Now the problem of CONTRAST. A beam of electrons crossing the section is scattered by the atoms it meets, and the scattering grows with atomic number — heavy atoms scatter strongly, light atoms barely at all. But living chemistry is built from the lightest elements in the periodic table: carbon, hydrogen, oxygen, nitrogen, with a scatter of phosphorus and sulfur. Biological matter is, to the electron beam, nearly transparent — all of it scatters almost equally weakly, so a raw unstained section is a uniform fog, an image with no blacks and whites. The answer is to paint the structures selectively with HEAVY-METAL STAINS whose fat atoms scatter hard. Osmium, already met at fixation, blacks out membranes. Uranyl acetate binds nucleic acids and proteins and darkens them. Lead citrate adds contrast to many stained components, sharpening the final greyscale. The stains are not decoration; they do the SEEING. What a TEM micrograph shows is, to a first approximation, a map of where the heavy metals were deposited — which is why the preparation chemistry matters as much as the microscope.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The stain is the image — a misread every examiner watches for',
      text: 'A TEM image is not a photograph of the cell\u2019s own atoms; it is a map of heavy-metal staining deposited around them. Membranes appear dark because osmium sits in them; chromatin appears dark because uranyl binds it. This is why the phrase "the microscope shows the cell" needs an asterisk the size of a prep chain: the fixed, dehydrated, resin-embedded, metal-stained remains of the cell. Misreading stain deposits or prep artifacts as genuine structures is a classic exam trap and a classic research embarrassment alike.',
    },
    {
      kind: 'para',
      text: 'The image that results is a PROJECTION — a two-dimensional shadow of everything the beam crossed on its way through the section. Within one 75-nm slice, all the organelle segments stacked in the beam\u2019s path are superimposed; the micrograph flattens a shallow slab of the cell into a single plane. Reading TEM images fluently means holding this in mind: a dark line may be a membrane cut face-on; a cluster of dots may be a ribosome or a cross-section through a filament; and a structure that seems confusing may simply be a curved sheet sliced obliquely. To reconstruct three-dimensional architecture, microtomists cut SERIAL SECTIONS — a ribbon of consecutive slices — and mentally restack them. The mathematics of how many slices a cell yields is Derivation 2 below, and it is a favourite arithmetic of the topic.',
    },
    {
      kind: 'derivation',
      title: 'Derivation 2 — how many sections make a cell',
      statement: 'A cultured cell is about 15 µm across. Serial-sectioning it for TEM at a standard 75 nm per slice: how many sections does one cell yield?',
      steps: [
        { label: 'Convert the cell to nanometres', formula: '15\\ \\text{µm} = 15{,}000\\ \\text{nm}', explanation: 'One micrometre is a thousand nanometres. Working in one unit is the whole trick: mixing µm with nm is the classic slip.' },
        { label: 'Write the section thickness in nm', formula: '75\\ \\text{nm} = 0.075\\ \\text{µm}', explanation: 'The standard bio-TEM section is 50–100 nm; 75 nm is the textbook middle. Expressed in micrometres it is 0.075 µm — about a two-hundredth of the cell.' },
        { label: 'Divide cell by section', formula: '\\dfrac{15{,}000\\ \\text{nm}}{75\\ \\text{nm}} = 200', explanation: 'Fifteen thousand nanometres divided by 75 nanometres per slice: 200 sections to walk the beam through the whole cell, top to bottom.' },
        { label: 'Cross-check in micrometres', formula: '\\dfrac{15}{0.075} = 200', explanation: 'The same computation in micrometres gives the same 200 — the unit-hopping sanity check that catches conversion errors before an examiner does.' },
        { label: 'Price the labour', formula: '200\\ \\text{slices} \\Rightarrow 200\\ \\text{grids} \\text{ (at worst)}', explanation: 'Two hundred slices, each to be cut, floated, mounted, stained and imaged — serial-section reconstruction is honest, exact, and slow. Holding that cost in mind is the honest way to price what single-particle cryo-EM later achieved: one averaged three-dimensional map from thousands of frozen particles, no microtome at all.' },
      ],
      result: 'A 15 µm cell sectioned at 75 nm yields $15{,}000/75 = 200$ sections — the slice ladder drawn in the solution figures.',
    },
    {
      kind: 'para',
      text: 'What the sliced, stained, projected image finally delivers has its own name: ULTRASTRUCTURE — the fine architecture of the cell beyond what light can resolve. The double membrane of a nuclear envelope and its nuclear pores; the stacked cristae inside a mitochondrion; the trilaminar sandwich of every membrane, two dark leaflets around a light core; ribosomes as 25-nm dots freckling the rough endoplasmic reticulum; the nine-plus-two microtubule core of a cilium cut in cross-section. Every one of these sits far below the 200-nm wall, and every textbook diagram of them traces back to an electron micrograph. The word is the standard answer in examination papers: ultrastructure means the organelle-level detail revealed by the electron microscope and invisible to the light microscope.',
    },
    {
      kind: 'para',
      text: 'The working resolution to quote for all of this is about 0.2 nm — 2 Å, the Ångström being the traditional unit of structural biology at one tenth of a nanometre. Some machines and some specimens do better; many do worse, because the number is a working register that depends on the specimen, the stain, the section and the voltage. But 0.2 nm is the honest bio-TEM headline: two features two Ångströms apart, in a stained section, can be told apart — atom-touching scale, delivered through a beam that crossed a slice thinner than a virus.',
    },
    {
      kind: 'figure',
      caption: 'The TEM column, drawn as the stack the beam falls through. The gun\u2019s filament boils electrons off into the vacuum; the anode sets the accelerating voltage (100–300 kV on this ladder); the condenser lens shapes the illumination; the specimen — 50–100 nm sections on a ~3 mm copper grid — sits in the beam\u2019s path; the objective lens forms the first image; projector lenses magnify it onto the fluorescent screen or digital camera. The entire column is a high-vacuum vessel, and every lens is electromagnetic: nothing in the column is glass.',
      svg: cell1CFig1({
        aria: 'A vertical TEM column: electron gun filament and anode at top, condenser lens, a thin section on a copper grid in the beam path, objective lens, projector lenses, and a fluorescent screen or camera at the bottom, all inside a high-vacuum column outline with the beam drawn as a vertical line with arrowheads.',
      }),
    },
    /* -------------------------------------------------------------- */
    /* 3. SEM — the beam off                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'SEM — the beam off' },
    {
      kind: 'para',
      text: 'The scanning electron microscope answers a different question. A TEM slices the cell open and asks what is INSIDE; an SEM leaves the specimen whole and asks what its SURFACE looks like. The beam never passes through anything — it is scanned across the specimen in a raster, the same line-by-line pattern a television tube once traced, and at every point it lands, it dumps a little energy into the surface and waits for a signal to come back OFF the specimen. The image is built point by point: the microscope records the signal strength at each raster position and assembles the picture on a screen, one dot per raster position. Nothing is transmitted; everything is emitted.',
    },
    {
      kind: 'para',
      text: 'The standard signal is the SECONDARY ELECTRONS: low-energy electrons knocked clean out of the specimen\u2019s own atoms by the incoming beam. They can only escape from the top few nanometres of the surface, which is exactly why the SEM is a surface instrument — a secondary-electron image is a map of how much surface faces the detector at each point, and that is TOPOGRAPHY: hills catch the geometry differently from valleys, bumps shine where hollows sit in shadow. The famous SEM pictures — pollen grains like bristled mines, insect eyes like fields of lenses, red cells as dented discs — are secondary-electron topographs, pseudo-three-dimensional by construction because the raster and the detector geometry encode where the surface rises and falls. The other standard signal, the BACKSCATTERED ELECTRONS, are beam electrons that bounce off the specimen\u2019s nuclei and return; their strength tracks atomic number, so they carry a COMPOSITION register — regions rich in heavy elements shine brighter — and this lesson leaves them at that one line.',
    },
    {
      kind: 'figure',
      caption: 'The two signal geometries side by side. Left, TEM: the beam crosses a thin section (50–100 nm) and the transmitted electrons form a 2-D projection image beneath — the register of interior detail, the ultrastructure. Right, SEM: the beam rasters the surface of a bulky, whole specimen; secondary electrons fly off the surface from the hit point and form the standard topograph; backscattered electrons (dashed) carry the composition register. Same physics in the gun, opposite questions in the chamber.',
      svg: cell1CFig2({
        aria: 'Two panels: on the left a TEM panel where the electron beam passes through a thin 50 to 100 nanometre section and transmitted electrons form a two-dimensional projection image below; on the right an SEM panel where the beam rastering a coated bulky surface knocks secondary electrons flying off the hit point, with a dashed arrow for backscattered electrons.',
      }),
    },
    {
      kind: 'para',
      text: 'Biological surfaces, however, have a fatal property for electron optics: they are insulators, nearly perfect ones. An SEM beam pours charge into the specimen point by point, and an uncoated cell simply stores it — until the accumulated charge repels or distorts the beam itself and the image tears into bright, streaky garbage. The cure is the SPUTTER COAT: the specimen is placed in a chamber where a gold–palladium alloy is vaporized in a glow of argon plasma, and a metallic film 10–20 nm thick condenses over every hill and hollow of the surface. The coat conducts the beam\u2019s charge away to ground, so no charging artefact builds; and it is heavy-metal-dense, so it emits secondary electrons generously. The coat is also an honest cost: a 15-nm layer of metal buries any surface detail finer than itself, which is why the SEM\u2019s beautiful topographs are honest at the scale of bumps and bristles, not at the scale of individual molecules.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Charging, and the coat that buys it away',
      text: 'Without the 10–20 nm gold–palladium sputter coat, an insulating biological specimen CHARGES under the beam: the image streaks, flashes and tears. But the coat that saves the image also caps its fidelity — surface features finer than the 10–20 nm film are plated over and lost. Charging is the standard SEM failure mode in exam questions; the coat is the standard answer; the coat\u2019s own thickness is the standard caveat.',
    },
    {
      kind: 'para',
      text: 'Two more numbers pin the SEM register. Resolution: about 1–10 nm for biological specimens — the beam spread inside the coat and the coat\u2019s own grain set the floor, so the SEM resolves surface bumps and filaments beautifully but cannot touch the atomic neighbourhoods the TEM reaches. Magnification: from tens of times to hundreds of thousands of times — the lowest range of any electron microscope (you can frame the whole organism) and, at the top, overlapping the TEM\u2019s lower range. And the depth of field — the distance along the beam within which everything stays in focus — is enormous compared with light optics, because the SEM\u2019s apertures are tiny: a flea stays in focus nose to tail, which is the geometric reason the topographs look sculptural. Whole specimens, whole surfaces, whole shapes: that is the SEM\u2019s share of the craft.',
    },
    {
      kind: 'table',
      caption: 'TEM versus SEM at a glance — the exam-set distinctions, pinned in one table.',
      head: ['Register', 'TEM', 'SEM'],
      rows: [
        ['Beam geometry', 'the beam passes THROUGH the specimen', 'the beam raster-scans the SURFACE; signal returns'],
        ['Specimen', '50–100 nm sections on a ~3 mm copper grid', 'whole specimen, dried, 10–20 nm gold–palladium coated'],
        ['Standard signal', 'transmitted, scattered electrons', 'secondary electrons (topography); backscattered (composition)'],
        ['What you see', 'interior ultrastructure in 2-D projection', 'surface topograph, pseudo-3-D, huge depth of field'],
        ['Working resolution', '~0.2 nm (2 Å)', '~1–10 nm'],
        ['Magnification span', 'thousands to hundreds of thousands of times', 'tens to hundreds of thousands of times'],
        ['Classic failure', 'prep artifacts; stain misread as structure', 'charging without the coat; coat buries fine detail'],
      ],
    },
    {
      kind: 'example',
      title: 'Example 2 — pricing what the coat buries',
      steps: [
        'A viral surface carries a knob of protein standing about 5 nm proud of the membrane. Standard sputter coating lays down a 10–20 nm gold–palladium film.',
        'Split: compare knob and coat. The coat at 10–20 nm is two to four times THICKER than the 5-nm knob.',
        'So the film plates over the knob entirely: the coat reproduces the coat, not the knob, and the SEM image will show a smooth coated shell.',
        'Now price the honest register: SEM topographs are faithful for features comparable to or larger than the coat — bristles, spines, bumps of tens of nanometres — and silently absent for anything finer. Features at the molecular scale are the TEM\u2019s and cryo-EM\u2019s to show, not the coated SEM\u2019s.',
      ],
      answer: 'a 5-nm surface knob sits under a 10–20 nm coat: plated over, invisible — SEM honesty ends near the coat\u2019s own thickness',
    },
    /* -------------------------------------------------------------- */
    /* 4. cryo-EM and the resolution revolution                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Cryo-EM and the resolution revolution' },
    {
      kind: 'para',
      text: 'Every image in Sections 2 and 3, for all its detail, is an image of dead matter. The TEM\u2019s five stations fix, dehydrate and resin-harden the specimen; the SEM\u2019s drying and metal coating does the same in its own dialect. Each station is a chemical violence — cross-linking, alcohol, plastic, vacuum, beam — and at every one, artifacts are possible: shrinkage, extraction, distortion, deposits. The classical microscopist\u2019s discipline is to recognize this and control it. But a bolder question stood behind the whole craft: could the electron beam ever look at biological molecules in something like their own state — suspended in water, unfixed, unstained, unembedded?',
    },
    {
      kind: 'para',
      text: 'The obstacle is water itself, and the answer is temperature. Cool water slowly and it crystallizes: ice needles grow, puncture membranes, crush molecular architecture — the specimen is destroyed by its own solvent. But cool water FAST enough — millions of degrees per second — and its molecules never find time to arrange into crystal lattice; the water solidifies as a glass. This is VITRIFICATION, and the cryo-EM recipe is beautifully concrete: a thin film of the specimen\u2019s solution, held on a tiny grid, is plunged into liquid ethane chilled by liquid nitrogen near −190 °C. Ethane, not liquid nitrogen directly, because ethane transfers heat faster — the plunge vitrifies the film before crystals can nucleate. Every molecule inside is captured in the shape it held in that instant, embedded not in resin but in its own water, turned to glass. The specimen that enters the microscope is not fixed, not stained, not dried: it is frozen fast enough that chemistry itself stopped.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The 2017 Nobel Prize in Chemistry — the cryo-EM trio',
      text: 'The Nobel Prize in Chemistry 2017 honoured three engineers of this revolution: Jacques Dubochet, who solved vitrification of water-suspended specimens for electron microscopy; Joachim Frank, who built the computational machinery that turns thousands of fuzzy 2-D particle images into a sharp 3-D map; and Richard Henderson, who proved the goal was reachable — obtaining the structure of a membrane protein by electron microscopy, and insisting the method could go atomic. The prize citation\u2019s phrase, "simplifying and improving the imaging of biomolecules", is the resolution revolution\u2019s official name.',
    },
    {
      kind: 'para',
      text: 'Vitrification solves the specimen; arithmetic solves the image. A single frozen molecule deflects so few electrons that one image of one particle is nearly all noise — and unlike a stained section, there is no heavy metal to shout. The remedy is SINGLE-PARTICLE RECONSTRUCTION: image thousands upon thousands of identical molecules, each lying frozen in a random orientation; sort the particle images by which view they happen to show; average the thousands of images within each view so the random noise cancels while the shared signal accumulates; and from the classified views, compute the three-dimensional map. No crystal is grown, no section is cut, no stain is laid — the averaging is the contrast. The method\u2019s engine room is software and statistics, which is why it climbed so fast once its hardware caught up.',
    },
    {
      kind: 'para',
      text: 'The hardware catch was the detector. For decades, electron images were recorded indirectly — electrons converted to light on a scintillator, light to digits on a camera — and every conversion blurred and lost. The DIRECT ELECTRON DETECTORS of the 2010s recorded the electron\u2019s impact itself, frame by frame, fast enough to movie the beam\u2019s own drift and correct it in software. Detectors plus the reconstruction programs together dropped map resolutions in a few years from fuzzy to fine — the RESOLUTION REVOLUTION, by name. The landmark that fixed the ceiling: the small iron-storage protein apoferritin, a favourite test specimen because of its perfect symmetry, resolved at 2.5 Å — 0.25 nm — maps sharp enough to trace the protein backbone and see individual side chains. Near-atomic vision, of molecules floating in their own vitreous water.',
    },
    {
      kind: 'example',
      title: 'Example 3 — reading the apoferritin number honestly',
      steps: [
        'The apoferritin map resolves 2.5 Å. Convert: one Ångström is 0.1 nm, so $2.5 \\times 0.1 = 0.25$ nm.',
        'Compare with the stained-section TEM: 0.2 nm working resolution. Split the two: the cryo map at 0.25 nm is comparable — slightly coarser than the best TEM sections, and achieved with no stain and no section at all.',
        'Compare with the bond scale: a carbon–carbon bond runs about 1.5 Å (0.15 nm). A 2.5 Å map sits in the right register to trace backbones and side chains — near-atomic, atom-group scale, not individual-electron-orbital scale.',
        'So the honest sentence: cryo-EM now delivers, for frozen molecules in vitreous water, resolutions that rival classical TEM of stained sections — which is exactly why the revolution reshaped structural biology.',
      ],
      answer: '2.5 Å = 0.25 nm: the apoferritin map rivals the stained TEM\u2019s 0.2 nm while preserving the molecule in vitreous water — near-atomic, honestly priced',
    },
    /* -------------------------------------------------------------- */
    /* 5. choosing the craft                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Choosing the craft — and the honest edges' },
    {
      kind: 'para',
      text: 'Three instruments, three shares of the truth. The TEM owns INTERIORS: cut it thin, stain it heavy, and it shows the ultrastructure of organelles within the cell, at 0.2 nm working resolution, in 2-D projection. The SEM owns SURFACES: coat it metal, raster it line by line, and it shows the topography of whole structures — cells, tissues, seeds, eyes, spines — at 1–10 nm, with the depth of field that makes its pictures look carved. The cryo-electron microscope owns MACROMOLECULAR MACHINES: vitrify the purified molecules in water, average thousands of particles, and it delivers near-atomic 3-D maps — 0.25 nm and better — of the machinery itself. Choosing between them is a two-step question: what is the BIOLOGICAL question (interior architecture? surface shape? molecular mechanism?), and what SPECIMEN STATE can the question tolerate (fixed and dead is fine — or must the molecule be captured in its own water)?',
    },
    {
      kind: 'table',
      caption: 'The complementarity table: the four crafts, priced side by side. The right-hand column is the honesty column every comparison must include.',
      head: ['Register', 'Light microscope', 'TEM', 'SEM', 'Cryo-EM'],
      rows: [
        ['Working resolution', '~200 nm', '~0.2 nm (2 Å)', '~1–10 nm', '~0.25 nm (2.5 Å) and finer'],
        ['Specimen state', 'living or fixed, wet, slide-mounted', 'fixed, dehydrated, resin-embedded, sectioned, stained — dead', 'whole, dried, 10–20 nm metal-coated — dead', 'vitrified in water near −190 °C — frozen, unfixed, unstained'],
        ['What you see', 'cells and tissues; fluorescent labels', 'interior ultrastructure in 2-D projection', 'surface topograph, pseudo-3-D', '3-D map of macromolecular machines'],
        ['Artifact register', 'phototoxicity; label bleed', 'the five-station chain: shrinkage, extraction, stain deposits', 'charging; coat buries fine detail; drying collapse', 'ice crystals if cooling is slow; beam damage limits dose'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The resolution register on one log ruler: the light microscope\u2019s 200 nm wall (amber-tinted band, left), the SEM\u2019s 1–10 nm band on coated surfaces, the stained-section bio-TEM\u2019s 0.2 nm = 2 Å (green marker), and the cryo-EM map of apoferritin at 0.25 nm = 2.5 Å (teal marker) — the two electron markers nearly touching at the atomic scale. The orange footnote is the lesson\u2019s watermark: the 0.0037-nm electron wave could in principle do far better, and lenses, stain grain and beam damage spend most of that theoretical gain.',
      svg: cell1CFig4({
        aria: 'A logarithmic axis from 1000 nanometres to 0.1 nanometres carrying a band for the light microscope at the 200-nanometre wall, a band for SEM at 1 to 10 nanometres, a green marker line for bio TEM at 0.2 nanometres equal to 2 Ångström, and a teal marker line for cryo-EM at 0.25 nanometres equal to 2.5 Ångström from the apoferritin map.',
      }),
    },
    {
      kind: 'para',
      text: 'Now the honest edges, because a craft is defined by what it cannot do. NO LIVING, MOVING CELLS: every electron microscope\u2019s column is a vacuum, and the beam itself burns; the cryo-electron microscope preserves the frozen instant, not life — vitrification is death by cold, even if the most faithful death available. PREP ARTIFACTS everywhere: the TEM\u2019s five stations, the SEM\u2019s drying and coating, cryo\u2019s own risks of crystalline ice and beam damage during imaging. COST AND SKILL: the machines cost lakhs to crores of rupees, sit in central facilities, and run at the hands of long-trained operators; the analysis of a single-particle dataset is a computational project in itself. And the honest closing of the register: magnification is not resolution — the lesson this one inherits from its prerequisite — and none of these instruments photographs life in motion; each captures a prepared instant, and the reader must know which instant it was.',
    },
    {
      kind: 'para',
      text: 'Two classical relatives round the family register, because examinations love them and they complete the picture. FREEZE-FRACTURE: freeze a specimen fast (the vitrification trick\u2019s ancestor), then strike it with a knife-edge — and the frozen membrane, brittle, cracks NOT across its surface but BETWEEN the two leaflets of the bilayer, splitting the membrane\u2019s own fat down the middle. The fracture exposes two internal faces: the P-face, the inner leaflet\u2019s half, typically studded with intramembrane particles — the integral proteins, seen embedded where they lived; and the E-face, the outer leaflet\u2019s half, pitted where the particles were torn out with the other half. Platinum-shadow the faces and you read, face by face, who lived inside the membrane — decades of membrane architecture were mapped this way before fluorescent tags existed. NEGATIVE STAINING: for small objects in suspension — viruses above all — dry the particle in a film of phosphotungstate or uranyl acetate; the stain dries as a dense glassy SHELL AROUND the particle, everywhere EXCEPT the particle itself, so the virus appears as a light silhouette against a dark field. The stain does not enter the particle — that is the "negative" — and the whole classical virology gallery of bullet-shaped and icosahedral capsids was drawn from such silhouettes. Both methods are classical cryo-ancestors: one freezes and splits, one floats the object in a stain glass.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ultrastructure — the term, formally',
      text: 'ULTRASTRUCTURE is the fine architecture of cells and their organelles that lies beyond the resolving power of the light microscope — roughly everything finer than 200 nm — and is revealed by electron microscopy: membrane leaflets, cristae, ribosomes, nuclear pores, viral capsids, microtubule arrays. The word is the standard one-line answer to "what does the electron microscope reveal that the light microscope cannot?": the ultrastructure.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'ultrastructure', def: 'The fine architecture of the cell beyond light-microscope resolution (finer than ~200 nm) — organelle detail such as membrane leaflets, cristae, ribosomes and pores — revealed by electron microscopy.' },
        { term: 'secondary electrons', def: 'Low-energy electrons knocked out of the specimen\u2019s surface atoms by the SEM beam; they escape only from the top nanometres, so their image is a topograph — the standard SEM signal.' },
        { term: 'sputter coat', def: 'The 10–20 nm gold–palladium film laid on SEM specimens in an argon plasma; it conducts the beam\u2019s charge away (preventing charging artefacts) and emits secondary electrons generously, at the cost of burying finer surface detail.' },
        { term: 'vitrification', def: 'Cooling water so fast (plunging into liquid ethane near −190 °C) that crystals have no time to form and the water solidifies as glass — the cryo-EM specimen state, molecules held in their own amorphous water.' },
        { term: 'negative staining', def: 'Drying a small suspended particle in a film of phosphotungstate or uranyl acetate so a dense stain shell surrounds it; the particle shows as a light silhouette on a dark field — the classical virus-portrait method.' },
        { term: 'freeze-fracture', def: 'Freezing a specimen fast and cracking it with a knife so the fracture plane runs between the bilayer\u2019s leaflets, exposing the P-face and E-face with their intramembrane particles and pits — the membrane\u2019s internal architecture made visible.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The wavelength ladder',
      latex: '\\lambda_{100\\,\\text{kV}} = 3.70\\ \\text{pm} = 0.0037\\ \\text{nm},\\quad \\lambda_{200\\,\\text{kV}} = 2.51\\ \\text{pm},\\quad \\lambda_{300\\,\\text{kV}} = 1.96\\ \\text{pm}',
      note: 'Divide picometres by 1000 for nanometres. Green light: 550 nm, so $550/0.0037 \\approx 148{,}649$ — over 100,000 times longer than the 100-kV electron wave.',
    },
    {
      kind: 'formula',
      name: 'Ångström conversions',
      latex: '1\\ \\text{\\AA} = 0.1\\ \\text{nm},\\quad 0.2\\ \\text{nm} = 2\\ \\text{\\AA},\\quad 2.5\\ \\text{\\AA} = 0.25\\ \\text{nm}',
      note: 'The Ångström is structural biology\u2019s home unit: multiply nanometres by 10 for Å, divide Å by 10 for nm.',
    },
    {
      kind: 'formula',
      name: 'Sections through a cell',
      latex: 'N_{\\text{sections}} = \\dfrac{t_{\\text{cell}}}{t_{\\text{section}}}',
      note: 'A 15 µm cell at 75 nm slices: $15{,}000/75 = 200$ sections. Keep both thicknesses in the same unit before dividing.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examinations price this lesson',
      text: 'NEET (Unit III, Structural Organisation / Cell) asks the TEM-versus-SEM distinctions — beam through versus beam off, section versus coated whole — and prices the term "ultrastructure" directly. AP Biology Unit 2 lists electron microscopy and freeze-fracture among the tools of the cell chapter. IB Biology and A-Level ask the physics register: "why do electrons resolve more than light?" — the de Broglie wavelength ladder and the honest 0.2 nm answer. MCAT Biochemistry / Chemical and Physical Foundations prices the prep logic: why fix, why dehydrate, why heavy-metal stain, why coat. IBO (International Biology Olympiad) expects the cryo-EM register: vitrification, single-particle averaging, the resolution revolution. All mappings here are exam-style register notes, not quotations of any past paper.',
    },
    /* -------------------------------------------------------------- */
    /* 6. quiz                                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The two electron microscopes — five checks',
      items: [
        {
          q: 'Accelerated through 100 kV, an electron\u2019s de Broglie wavelength is about 3.70 pm. Compared with green light (550 nm), that electron wave is:',
          options: [
            'about the same wavelength',
            'about 10 times shorter',
            'about 1,000 times shorter',
            'over 100,000 times shorter — 550 nm ÷ 0.0037 nm ≈ 148,649',
            'over 100,000 times longer',
          ],
          answer: 3,
          explain: 'Convert first: 3.70 pm = 3.70 ÷ 1000 = 0.0037 nm. Then divide: 550 ÷ 0.0037 ≈ 148,649 — option D. Option A ignores the conversion entirely; option B and C understate the gap by orders of magnitude; option E reverses it. The honest phrase is "over 100,000×": the division gives ~148,649, so 100,000 is a safe under-claim and "a million" would be a false over-claim.',
        },
        {
          q: 'For a standard biological TEM image, the specimen must be:',
          options: [
            'a section thinner than 100 nm — typically 50–100 nm — so the beam can pass through',
            'a 5–10 µm section, like a light-microscope paraffin ribbon',
            'any thickness at all, since electrons penetrate all materials equally',
            '1–10 µm thick, because thicker sections give better contrast',
            'coated with a 10–20 nm gold–palladium film before imaging',
          ],
          answer: 0,
          explain: 'TEM is transmission: the beam crosses the specimen, so the section must be <100 nm — routine bio work cuts 50–100 nm — option A. Option B names the light microscope\u2019s ribbon, a thousand times too thick for 100-kV electrons; options C and D deny the whole physics of electron range; option E describes SEM prep, not TEM prep. Thickness is the first exam distinction between the two microscopes.',
        },
        {
          q: 'The standard SEM topograph is built mainly from:',
          options: [
            'electrons transmitted through the specimen onto a screen below',
            'X-rays released by the copper grid',
            'secondary electrons knocked out of the specimen\u2019s surface by the beam',
            'visible light emitted by the metal coating',
            'backscattered electrons from deep within the resin',
          ],
          answer: 2,
          explain: 'The SEM raster-scans the surface and reads the signal that comes OFF it; the standard signal is the low-energy secondary electrons escaping the top nanometres — option C, the topography register. Option A is TEM\u2019s geometry; option B is fiction (the grid is a TEM mount); option D is fiction (the coat emits electrons, not light); option E names a real but secondary signal — backscattered electrons carry composition, not the standard topograph.',
        },
        {
          q: 'Vitrification, the specimen state of cryo-EM, means:',
          options: [
            'freezing the water slowly so it forms large, orderly ice crystals',
            'chemically cross-linking proteins with glutaraldehyde',
            'drying the specimen through the graded ethanol ladder',
            'embedding the specimen in cured epoxy resin',
            'cooling the water so fast in liquid ethane near −190 °C that it solidifies amorphous, with no ice crystals',
          ],
          answer: 4,
          explain: 'Vitreous = glassy: plunge the thin specimen film into liquid ethane near −190 °C and the water freezes faster than crystals can nucleate — option E, molecules held in their own amorphous water. Option A describes exactly the failure vitrification avoids: slow freezing makes ice needles that shred the architecture. Options B, C and D are the classical TEM prep chain — fixation, dehydration, embedding — precisely what cryo-EM replaces.',
        },
        {
          q: 'In cell biology, the term ULTRASTRUCTURE refers to:',
          options: [
            'the magnification value printed on a micrograph',
            'the fine organelle architecture beyond light-microscope resolution — the detail only electron microscopy reveals',
            'the layer of heavy-metal stain on a grid',
            'the number of sections cut through one cell',
            'the wavelength of the electron beam itself',
          ],
          answer: 1,
          explain: 'Ultrastructure is the cell\u2019s fine architecture — membrane leaflets, cristae, ribosomes, pores — everything finer than the ~200-nm light wall: option B. Option A confuses it with magnification, which Lesson 1.2 already divorced from resolution; option C is a prep reagent, not an architecture; option D is serial-section arithmetic; option E is a physical property of the beam, not of the cell. "The electron microscope reveals the ultrastructure" is the standard one-line exam answer.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 7. exercises — 15 questions, census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'The two electron microscopes — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Unit conversions on this lesson\u2019s pinned numbers. (a) Convert the 100-kV electron wavelength, 3.70 pm, into nanometres. (b) Convert the bio-TEM working resolution, 0.2 nm, into Ångströms. (c) Convert the 200-kV wavelength, 2.51 pm, into nanometres.',
              solution: [
                'Sol. Two conversions do all the work: pm → nm divides by 1000 (a picometre is a thousandth of a nanometre); nm → Å multiplies by 10 (one Ångström is a tenth of a nanometre).',
                '(a) $3.70 \\div 1000 = 0.0037$ nm — the 100-kV electron wave in light\u2019s own units, the number every ratio in this lesson divides out of.',
                '(b) $0.2 \\times 10 = 2$ Å — the stained-section TEM resolution in structural biology\u2019s home unit.',
                '(c) $2.51 \\div 1000 = 0.00251$ nm — the 200-kV rung of the ladder.',
                'Check the ladder stays in order: 0.0037 nm at 100 kV, 0.00251 nm at 200 kV — higher voltage, shorter wave, as the de Broglie relation demands.',
              ],
              answer: '(a) 0.0037 nm; (b) 2 Å; (c) 0.00251 nm',
            },
            {
              q: 'Match each description to its microscope (TEM or SEM), with one reason each: (a) the image forms from electrons that crossed the specimen; (b) the specimen is coated with 10–20 nm of gold–palladium; (c) sections of 50–100 nm float onto a copper grid; (d) the image shows surface topograph with enormous depth of field.',
              solution: [
                'Sol. Ask the geometry question first: did the beam pass THROUGH (TEM) or bounce OFF (SEM)? Every prep detail follows that geometry.',
                '(a) TEM — transmitted electrons are the TEM\u2019s signal; the SEM reads electrons emitted off the surface.',
                '(b) SEM — the sputter coat exists to conduct charge away from an insulating surface under the rastering beam; TEM sections need no coat, they are stained instead.',
                '(c) TEM — 50–100 nm sections on a ~3 mm copper grid is the classic TEM mount; the beam must cross the slice.',
                '(d) SEM — the pseudo-3-D topograph with huge depth of field is the secondary-electron raster image; the TEM\u2019s image is a flat 2-D projection.',
              ],
              answer: '(a) TEM; (b) SEM; (c) TEM; (d) SEM',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The wavelength gap, computed. Green light has a wavelength of 550 nm; the 100-kV electron wave is 0.0037 nm. (a) How many times shorter is the electron wave? (b) Is the phrase "over 100,000 times shorter" honest? (c) Is "a million times shorter" honest?',
              solution: [
                'Sol. Take the ratio directly: green ÷ electron, in the same units.',
                '(a) $550 \\div 0.0037 \\approx 148{,}649$ — the electron wave is about 148,649 times shorter than green light.',
                '(b) Yes: $148{,}649 > 100{,}000$, with a comfortable margin — "over 100,000×" is an honest under-claim.',
                '(c) No: $148{,}649$ is about $1.5 \\times 10^{5}$, well under $10^{6}$ — "a million times" over-claims by nearly sevenfold.',
                'The lesson\u2019s discipline: quote the number the division gives (≈148,649), or round it honestly downward — "over 100,000×" — and never upward.',
              ],
              figures: [
                {
                  caption: 'The wavelength ladder on one log ruler: green light at 550 nm as the short amber stub, the 100-kV electron wave at 0.0037 nm, the 200-kV wave at 0.00251 nm and the 300-kV wave at 0.00196 nm as the long bars reaching toward the axis\u2019s fine end. The arithmetic under the picture: 550 ÷ 0.0037 ≈ 148,649 — over 100,000×, and honestly short of a million.',
                  svg: cell1CS1({
                    aria: 'A logarithmic wavelength ladder: a short bar for green light at 550 nanometres and three long bars for the electron waves at 0.0037, 0.00251 and 0.00196 nanometres for 100, 200 and 300 kilovolts, with the ratio 550 divided by 0.0037 being about 148,649.',
                  }),
                },
              ],
              answer: '(a) 550 ÷ 0.0037 ≈ 148,649 times shorter; (b) yes — 148,649 > 100,000; (c) no — it is about 1.5 × 10⁵, not 10⁶',
            },
            {
              q: 'Serial-section arithmetic. A cell is 15 µm across. (a) How many 75-nm sections are needed to section it completely? (b) How many if the sections are 50 nm? (c) Why can the sections not be 10 µm, the thickness of a light-microscope section?',
              solution: [
                'Sol. Convert to one unit, then divide cell thickness by section thickness.',
                '(a) $15\\ \\text{µm} = 15{,}000$ nm, and $15{,}000 \\div 75 = 200$ sections — the pinned count of Derivation 2.',
                '(b) $15{,}000 \\div 50 = 300$ sections — thinner slices, more of them; the labour grows as the thickness shrinks.',
                '(c) 10 µm = 10,000 nm is far beyond the range of 100-kV electrons: the beam cannot cross a slice that thick, so nothing would be transmitted — the TEM requires sections well under 100 nm, roughly a hundredfold thinner.',
                'Check the pattern: 150 sections at 100 nm, 200 at 75 nm, 300 at 50 nm — sections per cell always $= 15{,}000 \\div$ (thickness in nm).',
              ],
              figures: [
                {
                  caption: 'The section ladder: a 15 µm cell drawn as a tall column, the microtome slicing it at 75 nm, and the exploded stack of slices beside it. The count reads off the picture: 15,000 nm ÷ 75 nm = 200 sections through one cell (300 at 50 nm, 150 at 100 nm).',
                  svg: cell1CS2({
                    aria: 'A tall column representing one cell 15 micrometres or 15,000 nanometres tall, sliced at 75 nanometre intervals, with an exploded stack of five labelled slices and the computation 15,000 divided by 75 equals 200 sections.',
                  }),
                },
              ],
              answer: '(a) 200 sections; (b) 300 sections; (c) a 10-µm slice is ~100× beyond the electron\u2019s range — no transmission, no image',
            },
            {
              q: 'Complete the contrast register with one sentence each: (a) why an unstained TEM section is nearly invisible; (b) what uranyl acetate and lead citrate do in the section; (c) why osmium tetroxide appears twice in the TEM story (fixation and contrast).',
              solution: [
                'Sol. Contrast = differential electron scattering, and scattering grows with atomic number. Biology is built from light elements — the whole craft is heavy metals placed selectively.',
                '(a) Carbon, hydrogen, oxygen and nitrogen scatter electrons weakly and almost equally, so an unstained section scatters uniformly: the image is a flat fog with no blacks and whites.',
                '(b) Uranyl acetate binds nucleic acids and proteins and lead citrate sharpens the contrast of stained components: both deposit heavy atoms that scatter the beam strongly, painting the greyscale map the image is made of.',
                '(c) Osmium does double duty: at fixation it cross-links and preserves lipids; in the finished section those same heavy osmium atoms scatter the beam hard — which is why membranes read as dark lines in a TEM micrograph.',
              ],
              answer: '(a) light elements scatter uniformly weakly — a fog; (b) heavy-metal binding paints the differential contrast; (c) osmium fixes lipids and then stars as the heavy scatterer that darkens membranes',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Å-scale bookkeeping. The cryo-EM apoferritin map resolves 2.5 Å; the bio-TEM working resolution is 0.2 nm; a carbon–carbon bond is about 1.5 Å. (a) Express the apoferritin resolution in nm. (b) Which is finer, the cryo map or the stained TEM section, and by what factor? (c) How many bond-lengths fit into the cryo map\u2019s resolution length?',
              solution: [
                'Sol. Work in one unit — Å or nm — and convert once.',
                '(a) $2.5\\ \\text{Å} = 2.5 \\div 10 = 0.25$ nm.',
                '(b) The stained TEM at 0.2 nm is finer than the cryo map at 0.25 nm: the factor is $0.25 \\div 0.2 = 1.25$ — the TEM\u2019s edge is 25%, the cryo map\u2019s virtue is that it needs no stain and no section.',
                '(c) The bond spans 1.5 Å and the map resolves 2.5 Å, so the resolution element is $2.5 \\div 1.5 \\approx 1.7$ bond-lengths across — the map sits squarely in the register of chemical bonds: near-atomic.',
                'Hence: 0.25 nm; the stained TEM is 1.25× finer; the cryo resolution spans about 1.7 C–C bond-lengths.',
              ],
              figures: [
                {
                  caption: 'The Å–nm conversion band on a linear scale: the 100-kV electron wave at 0.0037 nm far left, a C–C bond near 0.15 nm (1.5 Å), the bio-TEM marker at 0.2 nm (2 Å) and the apoferritin cryo-EM marker at 0.25 nm (2.5 Å) — atomic neighbourhoods, honestly spaced.',
                  svg: cell1CS4({
                    aria: 'A linear scale from 0 to 0.5 nanometres with tick marks every 0.1 nanometre labelled in Ångströms, carrying markers for the 100-kilovolt electron wave at 0.0037 nanometres, a carbon–carbon bond near 0.15 nanometres, bio TEM at 0.2 nanometres and the apoferritin cryo-EM map at 0.25 nanometres.',
                  }),
                },
              ],
              answer: '(a) 0.25 nm; (b) the TEM is finer, by a factor of 1.25; (c) about 1.7 bond-lengths (2.5 ÷ 1.5)',
            },
            {
              q: 'The SEM coat, priced. A pollen grain carries surface sculpturing: spines about 40 nm tall and granules about 8 nm across. (a) What fraction of a spine\u2019s height does a 10-nm sputter coat occupy? (b) What happens to the 8-nm granules under the same coat? (c) State the general rule this example prices.',
              solution: [
                'Sol. Compare each feature to the coat thickness — the coat is the SEM\u2019s honesty floor.',
                '(a) $10 \\div 40 = 0.25$: the coat is a quarter of the spine\u2019s height. The spine survives, modestly fattened — the topograph remains faithful in shape.',
                '(b) The 8-nm granules are smaller than the 10–20 nm film: they are plated over entirely, and the coated surface reproduces the coat, not the granules — they vanish from the image.',
                '(c) The rule: an SEM topograph is faithful for surface features comparable to or larger than the coat (here, the 40-nm spines), and silently absent for anything finer (the 8-nm granules). The coat both enables the image and caps its resolution at 1–10 nm.',
              ],
              answer: '(a) 10/40 = 0.25 of the spine\u2019s height; (b) the 8-nm granules are buried under the 10–20 nm coat and disappear; (c) SEM honesty ends near the coat\u2019s thickness',
            },
            {
              q: 'Order the resolution register and compute the ratios. Given: LM ≈ 200 nm; bio-TEM ≈ 0.2 nm; bio-SEM ≈ 1–10 nm. (a) Order them finest to coarsest. (b) How many times finer is the TEM than the LM? (c) Over what factor-range does the SEM\u2019s band sit below the LM?',
              solution: [
                'Sol. Order first, then divide in matching units — all three are already in nanometres.',
                '(a) TEM 0.2 nm is finest; the SEM band 1–10 nm sits next; the LM at 200 nm is coarsest.',
                '(b) $200 \\div 0.2 = 1000$: the stained-section TEM resolves a thousand times finer than the light microscope — the honest headline gain over the 200-nm wall.',
                '(c) At its coarse end the SEM is $200 \\div 10 = 20$ times finer than the LM; at its fine end $200 \\div 1 = 200$ times finer — the SEM\u2019s band lies 20–200× below the light wall.',
                'Hence: TEM (0.2 nm) < SEM (1–10 nm) < LM (200 nm); TEM gains 1000× over LM; the SEM band is 20–200× finer than LM.',
              ],
              answer: '(a) TEM 0.2 nm, then SEM 1–10 nm, then LM 200 nm; (b) 1000×; (c) 20× to 200×',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (NEET register). A question bank shows four statements: (i) TEM gives a surface topograph of coated whole specimens. (ii) SEM resolves interior ultrastructure at 0.2 nm. (iii) TEM reveals the ultrastructure of sectioned, stained material. (iv) Both TEM and SEM require the specimen to be alive and moving. Identify each as true or false, and correct the false ones.',
              solution: [
                'Sol. Test each statement against the two pinned registers: beam geometry (through versus off) and specimen state (sectioned-stained versus coated-whole).',
                '(i) FALSE — the surface topograph of coated whole specimens is the SEM\u2019s product; the TEM\u2019s beam passes through thin sections.',
                '(ii) FALSE — 0.2 nm is the TEM\u2019s working register; the coated biological SEM resolves about 1–10 nm, capped by the coat and the beam spread.',
                '(iii) TRUE — sections of 50–100 nm, heavy-metal stained, read out the ultrastructure in 2-D projection: the textbook sentence.',
                '(iv) FALSE — both microscopes image dead material (fixed-sectioned-stained for TEM; dried-coated for SEM) under vacuum; no electron microscope sees living, moving cells.',
                'Hence: (i) F, (ii) F, (iii) T, (iv) F — and the corrections are the definitions themselves.',
              ],
              answer: '(i) false — that is SEM; (ii) false — 0.2 nm is TEM, SEM is 1–10 nm; (iii) true; (iv) false — both image dead specimens in vacuum',
            },
            {
              q: 'Exam-style (AP Biology register). Freeze-fracture: (a) along which plane does a frozen membrane crack, and why? (b) Which face carries the intramembrane particles, and what are the particles? (c) What does the complementary face show?',
              solution: [
                'Sol. Freeze first, then crack: brittleness from the vitrification, and a plane of weakness built into the membrane itself.',
                '(a) The fracture runs BETWEEN the two leaflets of the bilayer — through the hydrophobic middle where the tails of the two halves merely touch — not across the membrane\u2019s outer surface: the middle of the fat is the membrane\u2019s weakest seam when glassy.',
                '(b) The P-face — the half-membrane left attached to the protoplasm (the cell\u2019s interior) — carries most of the INTRAMEMBRANE PARTICLES: the integral membrane proteins, seen embedded in the leaflet half where they lived.',
                '(c) The complementary E-face — the half attached to the extracellular side — shows matching PITS: the hollows where those particles were torn away with the other half.',
                'Hence: the split is the bilayer\u2019s own waist; P-face particles are integral proteins; E-face pits are their torn-away sockets.',
              ],
              figures: [
                {
                  caption: 'The bilayer split: the fracture plane runs between the leaflets; the lifted P-face shows the intramembrane particles (integral proteins) as studded dots; the exposed E-face shows the complementary pits. Freeze, crack, shadow with platinum — and the membrane\u2019s internal architecture is read face by face.',
                  svg: cell1CS3({
                    aria: 'A freeze-fracture diagram: an upper slab lifted away showing its P-face studded with intramembrane particles, a lower slab showing the E-face with complementary pits, and arrows marking the fracture plane running between the two leaflets of the bilayer.',
                  }),
                },
              ],
              answer: '(a) between the bilayer\u2019s two leaflets, through the hydrophobic middle; (b) the P-face — the particles are integral proteins; (c) the E-face shows complementary pits',
            },
            {
              q: 'Exam-style (MCAT register). A hurried technician skips steps in the TEM prep chain. Predict the failure in each case: (a) skipping osmium tetroxide after glutaraldehyde fixation; (b) skipping the graded ethanol dehydration; (c) skipping uranyl acetate and lead citrate staining.',
              solution: [
                'Sol. Each station does a job; removing it leaves exactly that job undone. Walk the chain and name the missing chemistry.',
                '(a) Glutaraldehyde fixes proteins but leaves lipids unfixed: without osmium the membranes are not stabilized and are largely extracted during dehydration — the micrograph loses its membranes, the cell\u2019s whole architecture of boundaries.',
                '(b) Water and epoxy resin are immiscible: skipping dehydration means the resin cannot infiltrate, the block polymerizes around a wet specimen, and sectioning shreds it — no usable sections at all.',
                '(c) Unstained biological matter scatters electrons nearly uniformly and weakly: without the heavy-metal stains the image is a featureless fog — the optics work, but there is nothing to see.',
                'Hence: (a) membranes lost; (b) no resin infiltration, no sections; (c) contrast gone — a fog, not an image.',
              ],
              answer: '(a) unfixed lipids are extracted — membranes vanish; (b) resin cannot infiltrate water — no block, no sections; (c) no heavy-metal contrast — a uniform fog',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Instrument choice with justification. For each brief, name the single best craft (LM, TEM, SEM or cryo-EM) and justify by resolution, specimen state and what must be seen: (a) map the atomic arrangement of a purified enzyme\u2019s active site in aqueous conditions; (b) survey the surface ornamentation of a pollen grain, whole; (c) examine the arrangement of cristae inside mitochondria of a fixed tissue; (d) count cells and classify tissue regions of a biopsy at low power.',
              solution: [
                'Sol. Two questions per brief: WHAT must be seen (surface, interior, molecule, tissue), and in WHAT state (whole, sectioned, or vitrified in water)?',
                '(a) Cryo-EM single-particle reconstruction: the object is a purified macromolecular machine and the active site needs near-atomic resolution (≈2.5 Å) with the molecule captured unfixed in vitreous water — exactly the cryo register; TEM sections would slice the enzyme, SEM would coat it.',
                '(b) SEM: the ornamentation is the SURFACE of a whole, robust structure; a 10–20 nm coat faithfully reproduces spines and ridges at 1–10 nm resolution, and the depth of field frames the entire grain — a TEM section would destroy the very surface being asked about.',
                '(c) TEM: cristae are INTERIOR ultrastructure of fixed tissue, far below the light wall; a 50–100-nm stained section shows the membrane architecture in projection at ~0.2 nm — the classical register, and the question already grants fixed tissue.',
                '(d) Light microscopy: counting and classifying regions is a low-power survey of thick, wet, possibly living material — 200 nm resolution is ample, and the electron instruments\u2019 vacuum, sections and coats would all be pure cost.',
                'Hence: (a) cryo-EM; (b) SEM; (c) TEM; (d) LM — each choice is the resolution and specimen-state register matched to the question.',
              ],
              answer: '(a) cryo-EM; (b) SEM; (c) TEM; (d) light microscopy',
            },
            {
              q: 'The honest ceiling, quantified. The 100-kV electron wave is 0.0037 nm, yet bio-TEM works at about 0.2 nm. (a) By what factor is the wave finer than the delivered resolution? (b) Name the four budget-spenders the lesson pins. (c) A report claims "TEM resolves 0.0037 nm on stained sections". Write the honest correction.',
              solution: [
                'Sol. Compare the ceiling (the wave) with the craft (the delivered resolution) and name what spends the difference.',
                '(a) $0.2 \\div 0.0037 \\approx 54$: the delivered resolution is about 54 times coarser than the wavelength alone would allow — the wave sets a ceiling far above where practice stands.',
                '(b) The spenders: the aberrations of the electromagnetic lenses; the grain size of the heavy-metal stains (contrast is deposited as stain clusters, not single atoms); the beam damage the imaging dose itself inflicts; and the prep chain\u2019s distortions (shrinkage, extraction, embedding stresses).',
                '(c) The honest correction: "The 100-kV electron WAVELENGTH is 0.0037 nm, but a stained-section bio-TEM resolves about 0.2 nm — roughly 54× coarser — because lenses, stain grain, beam damage and prep artifacts spend most of the theoretical gain."',
                'The discipline this exercise trains: never quote the ceiling as the delivered number; quote both, and name the spenders.',
              ],
              answer: '(a) ≈54× (0.2 ÷ 0.0037); (b) lens aberrations, stain grain, beam damage, prep artifacts; (c) wavelength 0.0037 nm ≠ resolution 0.2 nm — quote both',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Research arithmetic on the cryo-EM engine. A single-particle reconstruction averages 10,000 particle images, and uncorrelated noise falls as the square root of the number of averaged images. (a) By what factor is the noise reduced? (b) The final map resolves 2.5 Å; express this in pm and compare with the 300-kV electron wavelength, 1.96 pm: how many times coarser is the map than the wave ceiling? (c) Explain in one sentence why the gap exists even with a perfect detector.',
              solution: [
                'Sol. Signal-averaging arithmetic first, then the ceiling-to-craft ratio this lesson has priced twice already.',
                '(a) Noise falls as $\\sqrt{N}$: with $N = 10{,}000$ particles, $\\sqrt{10{,}000} = 100$ — averaging wipes out 99% of the random noise (the noise amplitude, relative to signal, shrinks a hundredfold).',
                '(b) $2.5\\ \\text{Å} = 0.25$ nm $= 250$ pm. The 300-kV wave is 1.96 pm, so the map is coarser by a factor of $250 \\div 1.96 \\approx 128$ — the same ceiling-versus-craft register as the stained TEM, at a different rung.',
                '(c) Even with a perfect detector, the beam dose is capped by RADIATION DAMAGE — each electron that images the molecule also damages it — so the exposure per particle stays tiny and the resolution must be bought with statistics (many particles), not with brightness (a big dose).',
                'Hence: noise ÷ 100; the map is ~128× coarser than the 300-kV wave; the gap is the damage-limited dose, paid down particle by particle.',
              ],
              answer: '(a) √10,000 = 100× noise reduction; (b) 250 pm ÷ 1.96 pm ≈ 128× coarser than the wave; (c) radiation damage caps the per-particle dose',
            },
            {
              q: 'Log-scale reading of the whole register. Using log base 10 of the resolution in nm: (a) compute log10 for LM (200 nm), SEM coarse end (10 nm), cryo-EM map (0.25 nm) and bio-TEM (0.2 nm); (b) how many decades separate the LM wall from the TEM marker? (c) Which two instruments sit closest on the log ruler, and within what factor?',
              solution: [
                'Sol. Logs turn ratios into distances: each decade is a tenfold. Compute, subtract, compare.',
                '(a) $\\log_{10}(200) \\approx 2.30$; $\\log_{10}(10) = 1.00$; $\\log_{10}(0.25) \\approx -0.60$; $\\log_{10}(0.2) \\approx -0.70$.',
                '(b) LM to TEM: $2.30 - (-0.70) = 3.00$ — exactly three decades, the arithmetic signature of the thousand-fold gain ($200 \\div 0.2 = 1000 = 10^{3}$).',
                '(c) Cryo-EM (−0.60) and bio-TEM (−0.70): a gap of $0.10$ decades, which is a factor of $10^{0.10} \\approx 1.25$ — matching the direct ratio $0.25 \\div 0.2 = 1.25$ computed in the exercise set above.',
                'Hence: 2.30, 1.00, −0.60, −0.70; three decades from wall to TEM; cryo-EM and TEM sit closest, within a factor of 1.25.',
              ],
              answer: '(a) ≈2.30, 1.00, ≈−0.60, ≈−0.70; (b) exactly 3.0 decades (1000×); (c) cryo-EM and bio-TEM, within a factor of 1.25',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCell104: Lesson = {
  id: 'cell-the-centrifuges-layers',
  number: '1.4',
  title: "The Centrifuge's Layers",
  concepts: [
    'cell fractionation: homogenization + centrifugation',
    'the differential ladder: 1,000 → 20,000 → 80,000 g',
    'RCF arithmetic: g = 1.118 × 10⁻⁵ × r × RPM²',
    'rate-zonal (size) vs isopycnic (density) gradients',
    'marker enzymes and specific activity',
    'fold purification vs yield',
    'latency: how the lysosome was discovered',
  ],
  objectives: [
    'Explain why homogenization must be gentle, and how 0.25 M sucrose, pH 7.4 and 0–4 °C protect organelles as working packages.',
    'Run the differential ladder — 1,000 g/10 min for nuclei, 20,000 g/20 min for mitochondria, 80,000 g/60 min for microsomes — and say what stays above each pellet.',
    'Interconvert RCF and RPM with RCF = 1.118 × 10⁻⁵ × r(cm) × RPM², and explain why the RPM² law makes published protocols quote g.',
    'Choose between rate-zonal and isopycnic gradients, and state honestly why 60S + 40S ≠ 80S.',
    'Assign marker enzymes to seven fractions and compute specific activity, fold purification and yield.',
    'Retrace how latency led de Duve to the lysosome and the centrifuge to two Nobel-recognized organelle discoveries.',
  ],
  prerequisites: ['cell-resolution-against-magnification', 'cell-the-two-electron-microscopes'],
  sources: ['campbell-ch6-fractionation', 'nobel-1974-cell-organization', 'sabatini-deduve-obituary'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* SECTION 1 — break gently, sort honestly                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Break gently, sort honestly' },
    {
      kind: 'para',
      text: 'Lesson 1.3 handed you two instruments of sight: the light microscope, limited by resolution, and the two electron microscopes, which image dead, fixed, sliced cells at nanometre scale. Beautiful as those pictures are, they share one weakness — an electron micrograph is a portrait, not a working sample. You can look at a mitochondrion until your eyes ache, but you cannot assay its enzymes, read its pH, or feed it substrate, because the thing under the beam is dead and chemically fixed. The second half of the cell biologist’s toolkit answers that weakness with a different strategy: stop trying to SEE the parts in place, and instead TAKE the cell apart into its working pieces. Cell fractionation does exactly this, and it has two verbs, in strict order: first HOMOGENIZATION — break the cells gently, so the organelles spill out intact; then CENTRIFUGATION — sort the spilled contents by how fast they sediment, spinning the soup ever harder so that heavier, faster particles separate from lighter, slower ones. The microscope lesson named the parts; the centrifuge is how those parts were first HELD, and the pair together opened the interior of the cell to honest biochemical study.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cell fractionation',
      text: 'The separation of a cell’s organelles into distinct, biochemically active fractions, in two steps: HOMOGENIZATION breaks the plasma membranes under conditions mild enough that organelles survive as working packages, and CENTRIFUGATION sorts the resulting soup by sedimentation behaviour. The output of the first step is the HOMOGENATE; the sorted outputs of the second are FRACTIONS — pellets and supernatants — each enriched in particular organelles and each assayed for what it can DO.',
    },
    {
      kind: 'para',
      text: 'Why all the insistence on GENTLE? Because the goal is not shattered debris but working machinery. A mitochondrion taken from a cell must still make ATP if its fraction is to mean anything; a lysosome must still hold its enzymes inside a membrane; a microsome must still carry its enzymes in the right orientation. Organelles are small osmotic systems: each is bounded by a membrane that must hold a definite internal volume against the fluid around it. Put them into pure water — hypotonic, nearly ion-free — and osmosis swells them until they burst; put them into strong salt and they shrink and leak. The honest medium is therefore ISOTONIC: matched in osmotic pressure to the organelle’s interior, so nothing swells and nothing bursts. The standard choice, used in laboratories since the 1940s, is pinned here and worth memorizing: 0.25 M sucrose. Sucrose is used rather than salt because organelles are poor at transporting sugar — sucrose cannot sneak across their membranes the way small ions can, so the osmotic wall it builds is stable for hours.',
    },
    {
      kind: 'para',
      text: 'Two more conditions ride along with the sucrose. The medium is BUFFERED near pH 7.4, close to the pH of the cytosol, because enzymes and membrane proteins have narrow pH ranges in which they stay folded and functional; let the homogenate drift acidic and you measure artifacts instead of organelles. And everything is kept COLD, 0–4 °C, on ice, in a cold room — because once the membranes that compartmentalized the cell are broken, the cell’s own hydrolases and proteases are loose in the same beaker as their substrates. Cold does not stop these enzymes, but it slows them dramatically, buying the experimenter an hour or two of honest measurement before self-digestion corrupts the sample. Cold, isotonic, buffered: every fractionation protocol you will ever read opens by pinning these three, and examination papers love to ask why each is there.',
    },
    {
      kind: 'para',
      text: 'Gentleness is also a matter of hardware. Three registers of breakage are in common use, and choosing among them is the first judgment call of every protocol. The POTTER–ELVEHJEM homogenizer is a glass tube with a motor-driven, Teflon-bottomed pestle that slides up and down with a tight, controlled clearance between pestle and wall — the shear is strong enough to tear plasma membranes but sparing of organelles, and it is the workhorse for soft animal tissue. The DOUNCE homogenizer is its hand-operated cousin: a glass pestle with a rounded tip is worked by hand inside a glass vessel, gently grinding cells between the walls — even gentler, slower, and preferred for small samples and fragile cells. The KITCHEN-BLENDER register — literally a Waring-style blender with spinning blades — delivers the harshest shear, and is reserved for tough material such as plant tissue with its cell walls, where the organelles must simply take their chances.',
    },
    cell1DFigure1(),
    {
      kind: 'para',
      text: 'The product of this gentle violence is the HOMOGENATE: a murky, uniform-looking soup that is nothing of the sort — it is the entire cell, laid out in suspension. Nuclei, mitochondria, lysosomes, peroxisomes, fragments of endoplasmic reticulum, scraps of plasma membrane, ribosomes, and the soluble cytosol with all its dissolved enzymes now share one liquid, each particle carrying the size and the density it had in life. Nothing has been identified yet, nothing separated; the soup merely waits for the only machine that can listen to those differences. That machine is the centrifuge, and its logic is a ladder.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Homogenate', def: 'The uniform soup produced by gently breaking cells in isotonic medium (0.25 M sucrose, buffered near pH 7.4, chilled 0–4 °C): every organelle, membrane fragment and soluble component suspended together, ready to be sorted.' },
        { term: 'Microsomes', def: 'The fraction of small vesicles and endoplasmic-reticulum fragments that pellets at the third rung (about 80,000 g). Coined by Albert Claude in the 1940s — a name for an operational pellet that later work revealed to be ARTIFACT: broken ER, self-sealed into vesicles.' },
        { term: 'Latency', def: 'The property of an enzyme being hidden behind a membrane: measurable activity that jumps sharply once that membrane is broken. Latency was the clue by which de Duve recognized that acid phosphatase sat inside a bound organelle — the lysosome.' },
        { term: 'Marker enzyme', def: 'An enzyme whose activity is restricted to one organelle, assayed chemically to identify a fraction: DNA polymerase for nuclei, cytochrome c oxidase for mitochondria, acid phosphatase for lysosomes, catalase for peroxisomes, glucose-6-phosphatase for ER, Na⁺/K⁺-ATPase for plasma membrane, lactate dehydrogenase for cytosol.' },
        { term: 'Specific activity', def: 'Enzyme units per milligram of protein — purity per unit mass. Purification raises it; the fold of purification is the ratio of specific activities, and the yield is the fraction of total enzyme units retained.' },
        { term: 'Svedberg unit (S)', def: 'The unit of sedimentation coefficient (1 S = 10⁻¹³ s), measuring how fast a particle sediments per unit centrifugal field. Named for Theodor Svedberg, Nobel laureate 1926. S values are NOT additive: the 80S ribosome is built of 60S and 40S subunits.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* SECTION 2 — the differential ladder                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The differential ladder: spin harder, pellet smaller' },
    {
      kind: 'para',
      text: 'Differential centrifugation sorts by one question, asked repeatedly: at THIS force, for THIS long, what falls out of suspension? A particle sediments when the centrifugal force on it overcomes the drag and the random pushes of the surrounding medium — and big, dense particles feel more force per unit of drag, so they sediment first. Turn the machine to a low force briefly and only the heaviest sediment; decant the liquid, spin it harder, and the next-heaviest class falls; harder still, and finally the small fragments go. Each step of this ladder pins one FRACTION: a PELLET — the packed solid at the bottom of the tube — and the SUPERNATANT above it, which carries everything still in suspension. The classic scheme, used in slightly varying forms since the 1940s and preserved in every edition of Campbell’s cell-biology text, has three rungs; learn its numbers, because they are pinned here exactly and every examination that touches fractionation quotes them.',
    },
    {
      kind: 'para',
      text: 'RUNG 1: 1,000 g for 10 minutes. This is the gentlest useful spin — the force is about a thousand times Earth’s gravity, the time no longer than a coffee break. Only the largest, heaviest particles fall: the NUCLEI, the biggest organelles in the homogenate, come down together with whole-cell debris, sheets of unbroken membrane, and anything the homogenizer failed to liberate. Decant the supernatant (call it S1) and the ladder’s first separation is done: nuclei below, everything smaller above. RUNG 2: 20,000 g for 20 minutes on S1. Twenty times the force and twice the time bring down the next class — the MITOCHONDRIA, together with the two smaller membrane-bound organelles that share their sedimentation behaviour, the LYSOSOMES and PEROXISOMES. This mixed pellet has an old, honest name: the LARGE-GRANULE fraction — large because its members are bigger than microsomes, granule because under the microscope of the 1940s they were just that, granules. RUNG 3: 80,000 g for 60 minutes on S2 — an ultracentrifuge run, force eighty thousand times gravity for a full hour. Now even the small vesicles fall: the MICROSOMES, ER fragments and other small membranes, pellet as P3. What remains above them is the final supernatant: the CYTOSOL — the soluble interior of the cell, with its dissolved enzymes, metabolites and ions.',
    },
    {
      kind: 'table',
      caption: 'The differential ladder — the Campbell scheme, pinned. Speeds are relative centrifugal forces (g); each spin acts on the supernatant of the rung above.',
      head: ['Rung', 'Force and time', 'Pellet (what falls)', 'What stays above'],
      rows: [
        ['1', '1,000 g for 10 min', 'nuclei + whole-cell debris (P1)', 'S1: mitochondria, lysosomes, peroxisomes, microsomes, cytosol'],
        ['2', '20,000 g for 20 min', 'mitochondria + lysosomes + peroxisomes — the large-granule fraction (P2)', 'S2: microsomes + cytosol'],
        ['3', '80,000 g for 60 min', 'microsomes — ER fragments + small vesicles (P3)', 'S3: the cytosol, the final supernatant'],
      ],
    },
    cell1DFigure2(),
    {
      kind: 'para',
      text: 'One honesty rule before the arithmetic: no rung is pure. Rung 2’s pellet brings down mitochondria, yes — but lysosomes and peroxisomes ride down with them, because sedimentation rate is a blunt instrument that overlaps across organelle classes. Real protocols therefore add a purification loop to every rung: resuspend each pellet in fresh 0.25 M sucrose and RE-SPIN it at the same settings, letting any lighter contaminants that were dragged down by mass action drift back up. A pellet resuspended and re-spun once or twice is dramatically cleaner than a pellet collected once. The ladder gets its resolution not from cleverness but from repetition — and where repetition is not enough, the gradient methods of the next section take over.',
    },
    {
      kind: 'list',
      items: [
        'Quote the force in g, never in RPM — g depends on radius, and your rotor is not the paper’s rotor.',
        'Resuspend and re-spin every pellet before you trust it: purity is bought by repetition.',
        'Keep the whole ladder cold, isotonic and buffered — a fraction that has lost its organelles’ function is a fraction of debris.',
        'Assay every fraction by marker enzymes before naming it: a pellet is a guess; the assay is the verdict.',
      ],
      marker: 'roman',
    },
    /* the rotor arithmetic */
    { kind: 'heading', text: 'The rotor arithmetic: RCF, RPM and the quadruple law' },
    {
      kind: 'para',
      text: 'Centrifuge dials read in revolutions per minute — RPM — but the physical force on a particle is NOT the RPM. What matters is the RELATIVE CENTRIFUGAL FORCE, the force expressed as a multiple of gravity, universally written in the unit “g”. For a particle circling at radius $r$ (in centimetres) at $\\text{RPM}$ revolutions per minute, the relative centrifugal force is',
    },
    {
      kind: 'equation',
      latex: '\\text{RCF} = 1.118 \\times 10^{-5} \\times r(\\text{cm}) \\times \\text{RPM}^{2} \\;\\; \\text{(in units of } g\\text{)} \\tag{1}',
      note: 'Equation 1 in one breath: angular speed ω = (2π/60) × RPM rad s⁻¹, the force is ω²r against gravity g, and folding every unit conversion into one constant leaves 1.118 × 10⁻⁵ with r in cm. RCF scales linearly with the radius but with the SQUARE of the speed — the single most examinable fact in this lesson.',
    },
    {
      kind: 'derivation',
      title: 'The rotor arithmetic: 8 cm at 15,000 RPM is 20,124 g — and double the speed quadruples the force',
      statement: 'A protocol orders a spin at “20,000 g for 20 min”. Your rotor holds tubes at an effective radius of 8 cm. (a) What force does 15,000 RPM actually deliver at that radius? (b) What force at 30,000 RPM? (c) What general law does the comparison state?',
      steps: [
        {
          label: 'Write the definition (Equation 1)',
          formula: '\\text{RCF} = 1.118 \\times 10^{-5} \\times r\\,(\\text{cm}) \\times \\text{RPM}^{2}',
          explanation: 'Everything downstream is substitution into this one line; the radius enters linearly, the speed enters squared.',
        },
        {
          label: 'Fold in the radius r = 8 cm',
          formula: '1.118 \\times 10^{-5} \\times 8 = 8.944 \\times 10^{-5}',
          explanation: 'The radius multiplies the constant once: with this rotor, every RPM² unit of speed carries 8.944 × 10⁻⁵ g.',
        },
        {
          label: 'Square the speed (15,000)',
          formula: '(15000)^{2} = 2.25 \\times 10^{8}',
          explanation: 'The squaring is where the leverage lives: fifteen thousand revolutions per minute, squared, is 225 million.',
        },
        {
          label: 'Multiply to get the rung-2 force',
          formula: '8.944 \\times 10^{-5} \\times 2.25 \\times 10^{8} = 20{,}124 \\; \\text{g}',
          explanation: 'So 15,000 RPM on an 8 cm rotor delivers 20,124 g — about 2.0 × 10⁴ g, which is why the 20,000 g rung is quoted: at this radius, 15,000 RPM IS rung 2.',
        },
        {
          label: 'Double the speed (30,000)',
          formula: '8.944 \\times 10^{-5} \\times (30000)^{2} = 8.944 \\times 10^{-5} \\times 9 \\times 10^{8} = 80{,}496 \\; \\text{g}',
          explanation: 'Same rotor, same constant, but the speed squared has quadrupled from 2.25 × 10⁸ to 9 × 10⁸.',
        },
        {
          label: 'Take the ratio',
          formula: '\\frac{80{,}496}{20{,}124} = 4',
          explanation: 'Doubling the speed multiplied the force by four — exactly, because $\\text{RCF} \\propto \\text{RPM}^{2}$: double the RPM and the square doubles twice.',
        },
      ],
      result: 'At r = 8 cm: 15,000 RPM → 20,124 g (the rung-2 force, about 2.0 × 10⁴ g), and 30,000 RPM → 80,496 g = 4 × 20,124 g. The QUADRUPLE LAW: doubling RPM at fixed radius quadruples RCF, because RCF scales with RPM². Hence the publishing convention — protocols quote g, the radius-independent quantity, because the same RPM delivers a different g on every rotor in the building.',
    },
    cell1DFigure3(),
    {
      kind: 'callout',
      tone: 'warn',
      title: 'RPM is a number; g is physics',
      text: 'The commonest fractionation blunder, on paper and at the bench, is setting the dial to “20,000” because the protocol said 20,000 g. The dial is RPM; the protocol means g. At r = 8 cm you need 15,000 RPM for 20,124 g — but at r = 5 cm the same dial reading delivers only $1.118 \\times 10^{-5} \\times 5 \\times 15000^{2} = 12{,}578$ g: the mitochondria never come down, and the marker assays come back empty. Convert first with Equation 1, then touch the dial. And when a paper quotes RPM, convert to g before comparing it with anything — the two numbers are not scales of the same quantity.',
    },
    {
      kind: 'example',
      title: 'Illustration — reading a protocol honestly: how fast must this rotor turn?',
      steps: [
        'Sol. Rung 3 of the ladder is 80,000 g for 60 min. The task: find the RPM your 8 cm rotor must reach.',
        'Now rearrange Equation 1 for speed: $\\text{RPM}^{2} = \\text{RCF} \\, / \\, (1.118 \\times 10^{-5} \\times r)$, then take the square root.',
        'So insert the numbers: $80{,}000 \\, / \\, (1.118 \\times 10^{-5} \\times 8) = 80{,}000 \\, / \\, 8.944 \\times 10^{-5} = 8.944 \\times 10^{8}$.',
        'Hence $\\text{RPM} = \\sqrt{8.944 \\times 10^{8}} \\approx 29{,}900$ RPM — call it 30,000, which the derivation already priced at 80,496 g.',
        'Check by the quadruple law instead: 15,000 RPM gives 20,124 g, so 30,000 RPM must give $4 \\times 20{,}124 = 80{,}496$ g — the two routes agree, and the microsome rung is reachable on this bench.',
      ],
      answer: 'about 29,900–30,000 RPM (80,000 g at r = 8 cm; exactly 30,000 RPM gives 80,496 g)',
    },
    {
      kind: 'formula',
      name: 'Relative centrifugal force (Equation 1)',
      latex: '\\text{RCF (g)} = 1.118 \\times 10^{-5} \\times r\\,(\\text{cm}) \\times \\text{RPM}^{2}',
      note: 'Pinned instances: r = 8 cm, 15,000 RPM → 20,124 g; r = 8 cm, 30,000 RPM → 80,496 g = 4 × 20,124 g. To hit 20,000 g at r = 8 cm, spin at about 15,000 RPM.',
    },
    /* -------------------------------------------------------------- */
    /* SECTION 3 — the gradient crafts                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The gradient crafts: rate-zonal and isopycnic' },
    {
      kind: 'para',
      text: 'The differential ladder answers a coarse question — which class of organelle falls at this force? — but two finer questions survive it: how do I separate things that sediment at nearly the same rate (mitochondria from lysosomes, say), and how do I show what a single class of molecules looks like? Both are answered by abandoning the uniform medium for a GRADIENT: a tube pre-filled with sucrose solution whose concentration — and therefore density — increases smoothly from top to bottom. A particle entering a gradient no longer falls through a uniform soup; it falls through a ladder of ever-denser liquid, and two new behaviours become possible. In RATE-ZONAL centrifugation the gradient’s job is to keep the falling orderly: particles separate into bands by SIZE, ranked by sedimentation rate. In ISOPYCNIC centrifugation the gradient’s job is to CATCH them: each particle sinks until it reaches the depth where the medium’s density equals its own buoyant density, and there it floats, going no deeper. Same machine, same sucrose — two entirely different logics, and knowing which to reach for is a favourite examination question.',
    },
    {
      kind: 'para',
      text: 'RATE-ZONAL, or sedimentation-velocity, separation proceeds by time. The sample is layered as a thin zone on top of a shallow gradient — for organelle work, sucrose from 5% at the top to 20% at the bottom — and spun just long enough for the particles to travel partway down. Each particle class moves at its own sedimentation rate, so the single starting zone resolves into a stack of BANDS: the largest, fastest-sedimenting class deepest, the smallest, slowest class still near the top. The art is in the stopping: the run is ended BEFORE any band reaches the bottom of the tube, because a band that pellets has destroyed the separation — everything ends in one lump at the bottom. The gradient’s steeper job underneath is stability: without the density increasing downward, convection and the “wall effect” would smear the zones into each other. Rate-zonal thus trades the ladder’s simplicity for resolution, and answers questions about SIZE: ribosomal subunits, viruses, and enzyme complexes are its classic cargo, sedimentation coefficients its language.',
    },
    {
      kind: 'para',
      text: 'ISOPYCNIC, or equilibrium, separation proceeds to a standstill. The gradient is made steeper and spun LONGER — hours — until every particle has found its level: the depth at which particle density equals medium density, the particle’s BUOYANT DENSITY. Below that level the medium is denser than the particle, and the particle is pushed back up; above it, the medium is lighter and the particle sinks again; the band therefore sits exactly at its density and stays there indefinitely — you cannot “over-spin” an isopycnic run, which is its great practical mercy. Notice the inversion of the logic: in rate-zonal runs position reports SIZE; in isopycnic runs position reports DENSITY, and two particles of the same density but wildly different size will end in the same band. The most famous isopycnic separation in the history of science used caesium chloride, whose heavy Cs⁺ ions let a steep, self-forming gradient reach the extraordinary densities of DNA itself: the Meselson–Stahl experiment of 1958 — the register of that argument lives in the lesson that owns replication — read DNA’s density to 0.001 g/cm³ precision in CsCl and settled the mechanism of replication with it. For organelles, sucrose and the modern iodine compound iodixanol serve the same craft: mitochondria, lysosomes and peroxisomes, inseparable by sedimentation alone, differ enough in buoyant density to band apart.',
    },
    cell1DFigure4(),
    {
      kind: 'para',
      text: 'The rate-zonal language is sedimentation coefficients, and the units carry history: the Svedberg, S, named for Theodor Svedberg, the Swedish chemist who built the first analytical ultracentrifuge and won the 1926 Nobel Prize in Chemistry for it. One Svedberg is 10⁻¹³ seconds, and a particle’s S value is its sedimentation velocity per unit centrifugal field — bigger S, faster fall. The S register prices particle sizes throughout molecular biology, but it carries a trap that examiners set every year: S values are NOT additive. The eukaryotic ribosome is 80S, assembled from a 60S large subunit and a 40S small subunit — and 60 + 40 is 100, not 80. The prokaryotic ribosome is 70S from 50S and 30S — and 50 + 30 is 80, not 70. The arithmetic refuses to add because S is not a mass; it is a velocity ratio, built from both mass and shape (a compact particle falls faster than a sprawling one of the same mass), and the assembled ribosome is not the sum of its parts’ velocities. The full Svedberg algebra — why the numbers are what they are — belongs to the books that own the ribosome; what THIS lesson owns is the honesty of the arithmetic: never add S values, and never be surprised when they refuse.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two gradient traps, priced once each',
      text: 'Trap 1 — stopping a rate-zonal run too late: any band that reaches the tube bottom has pelleted, and the size separation is gone; fix the time from a pilot run, not from hope. Trap 2 — reading an isopycnic band as a size read: position in an equilibrium gradient reports BUOYANT DENSITY only; a big, light particle and a small, dense one can band together. Say which question you are asking — size or density — before you choose the run, because the same tube answers both and only says one truth at a time.',
    },
    {
      kind: 'example',
      title: 'Illustration — choosing the craft: three jobs, three designs',
      steps: [
        'Sol. Job 1: separate ribosomal subunits (different sizes, similar densities). Rate-zonal: layer on a 5–20% sucrose gradient, spin a fixed time, stop before the 60S band reaches the bottom — size orders the bands.',
        'Now job 2: purify lysosomes away from contaminating mitochondria after the large-granule rung. Isopycnic: sucrose or iodixanol gradient spun to equilibrium — the two organelles band at their different buoyant densities, however similar their sedimentation rates.',
        'Then job 3: show light, hybrid and heavy DNA after replication in a heavy-nitrogen feed. Isopycnic in CsCl: the three species band at 1.710, 1.717 and 1.724 g/cm³ — the Meselson–Stahl register, read off band positions.',
        'Hence the choice rule: ask SIZE → rate-zonal, stop in time; ask DENSITY → isopycnic, spin to equilibrium. One rule, three jobs, no guesswork.',
      ],
      answer: 'size questions → rate-zonal (fixed time, stop before pelleting); density questions → isopycnic (equilibrium); the CsCl/DNA classic is isopycnic',
    },
    {
      kind: 'formula',
      name: 'The Svedberg non-additivity',
      latex: '\\text{80S ribosome} = \\text{60S} + \\text{40S} \\quad (60 + 40 \\neq 80); \\qquad \\text{70S} = \\text{50S} + \\text{30S} \\quad (50 + 30 \\neq 70)',
      note: 'S measures sedimentation rate — velocity per unit field (1 S = 10⁻¹³ s) — which depends on mass AND shape; it is not a mass unit and cannot be added. Owned in depth by the ribosome lessons; priced here as arithmetic honesty.',
    },
    /* -------------------------------------------------------------- */
    /* SECTION 4 — reading the fractions                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading the fractions: marker enzymes and the purification arithmetic' },
    {
      kind: 'para',
      text: 'So the ladder has stacked its pellets — but which pellet is which? A pellet is a grey, wet solid; nothing about its appearance says “mitochondria”. The identification is chemical, and it rests on the concept of the MARKER ENZYME: an enzyme that performs a function only one organelle performs, so that measuring its activity in a fraction is a census of that organelle. Choose the marker by the organelle’s job: nuclei replicate DNA, so DNA polymerase (and DNA itself) marks them; mitochondria run the electron-transport chain, so cytochrome c oxidase and succinate dehydrogenase — both inner-membrane enzymes — mark them; lysosomes digest in acid, so acid phosphatase, which works best near pH 5, marks them; peroxisomes dispose of peroxide, so catalase marks them; the ER processes phospholipids and drugs, so glucose-6-phosphatase marks its microsomes (both rough and smooth), with NADPH–cytochrome P450 reductase enriched in the smooth fraction; the plasma membrane pumps ions, so Na⁺/K⁺-ATPase and the ecto-enzyme 5′-nucleotidase mark it; and the cytosol, the fluid of glycolysis, is marked by lactate dehydrogenase. Seven fractions, seven assays — the table below is pinned, and it is one of the most-quoted tables in examination biology.',
    },
    {
      kind: 'table',
      caption: 'The marker-enzyme table — the pinned census of seven fractions. “Marker” means the activity is found (essentially) only in that fraction.',
      head: ['Fraction', 'Marker enzyme(s)', 'Why it marks'],
      rows: [
        ['nuclei', 'DNA polymerase (and DNA itself)', 'only the nucleus replicates DNA'],
        ['mitochondria', 'cytochrome c oxidase + succinate dehydrogenase', 'inner-membrane enzymes of the respiratory chain'],
        ['lysosomes', 'acid phosphatase (optimum near pH 5)', 'the acid hydrolase of intracellular digestion'],
        ['peroxisomes', 'catalase', 'disposes of H₂O₂, unique to peroxisomes'],
        ['ER microsomes', 'glucose-6-phosphatase (rough + smooth); NADPH–cytochrome P450 reductase enriched in smooth', 'ER-specific processing enzymes'],
        ['plasma membrane', 'Na⁺/K⁺-ATPase + 5′-nucleotidase', 'the ion pump and ecto-enzyme of the surface'],
        ['cytosol', 'lactate dehydrogenase', 'the soluble glycolytic enzyme of the final supernatant'],
      ],
    },
    cell1DFigure5(),
    {
      kind: 'para',
      text: 'Identifying a fraction is half the job; MEASURING how much better a purified fraction is than the crude homogenate is the other half, and it has two pinned numbers with two distinct meanings. The workhorse quantity is SPECIFIC ACTIVITY: enzyme units per milligram of protein in the preparation. “Units” are defined by the assay — one unit catalyzes a stated amount of reaction per unit time — and the protein mass normalizes away how much material you happened to load, so specific activity measures purity per milligram: how concentrated the wanted enzyme has become among all proteins present. The FOLD of purification is the ratio of specific activities, purified over crude; the YIELD is the fraction of the enzyme’s TOTAL units that survives in the purified fraction. The two ratios answer different questions and move in opposite directions — and the worked instance below prices both.',
    },
    {
      kind: 'para',
      text: 'The worked instance, pinned: suppose a lysosome preparation starts from a crude homogenate whose acid phosphatase measures 12 U/mg of protein, with 1,000 U of total activity loaded. After the large-granule rung, the resuspension and re-spin, and an isopycnic refinement, the purified fraction assays 96 U/mg, carrying 400 U in total. The FOLD is 96/12 = 8: the preparation is 8-fold purified — every milligram of protein now carries eight times the acid phosphatase it carried in the homogenate. The YIELD is 400/1,000 = 0.40 = 40%: two-fifths of the enzyme survived the journey. And the trade-off is general law, not bad luck: every purification step DISCARDS material, and with it some of the wanted enzyme, so purity rises as yield falls. A prep that claims both infinite fold and 100% yield is not a prep; it is an error. Examiners price this trade-off on every syllabus that touches biochemistry, and the honest answer always names both ratios and says why they move in opposite directions.',
    },
    {
      kind: 'table',
      caption: 'The purification ledger for the worked instance: fold = 96/12 = 8×, yield = 400/1,000 = 40%.',
      head: ['Preparation', 'Total activity (U)', 'Specific activity (U/mg)', 'Fold and yield'],
      rows: [
        ['crude homogenate', '1,000', '12', 'by definition: fold = 1, yield = 100%'],
        ['purified lysosome fraction', '400', '96', 'fold = 96/12 = 8×; yield = 400/1,000 = 40%'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration — the purification ledger, computed twice',
      steps: [
        'Sol. Specific activity first: the crude homogenate assays 12 U/mg; the purified fraction 96 U/mg.',
        'Now the fold: $96 \\, / \\, 12 = 8$ — an 8-fold purification, quoted always as a bare multiple (“8×”).',
        'So the yield: total units fell from 1,000 U to 400 U, and $400 \\, / \\, 1{,}000 = 0.40 = 40\\%$.',
        'Then the sanity check: fold > 1 and yield < 100% must coexist — had the “purified” fraction held 1,000 U at 96 U/mg, the protein mass would have had to GROW, which is not purification.',
        'Hence the ledger reads: 12 → 96 U/mg, fold 8×; 1,000 → 400 U, yield 40% — purer, but less of it, and both numbers are the result.',
      ],
      answer: 'fold = 96/12 = 8× purification; yield = 400/1,000 = 40%; the trade-off is the point',
    },
    {
      kind: 'formula',
      name: 'Specific activity',
      latex: '\\text{specific activity} = \\dfrac{\\text{enzyme units}}{\\text{mg of protein}}',
      note: 'Purity per milligram. Crude acid phosphatase: 12 U/mg; purified fraction: 96 U/mg.',
    },
    {
      kind: 'formula',
      name: 'Fold of purification',
      latex: '\\text{fold} = \\dfrac{(\\text{U/mg})_{\\text{purified}}}{(\\text{U/mg})_{\\text{crude}}}',
      note: 'Pinned instance: 96/12 = 8× — the purified preparation is eight times richer in acid phosphatase per milligram of protein.',
    },
    {
      kind: 'formula',
      name: 'Yield',
      latex: '\\text{yield} = \\dfrac{\\text{total units}_{\\text{purified}}}{\\text{total units}_{\\text{crude}}} \\times 100\\%',
      note: 'Pinned instance: 400/1,000 × 100% = 40% — two-fifths of the enzyme survived the purification. Fold up, yield down: the trade-off every protocol negotiates.',
    },
    /* -------------------------------------------------------------- */
    /* SECTION 5 — the serendipity story                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The serendipity story: the centrifuge discovered two organelles' },
    {
      kind: 'para',
      text: 'Every technique in this lesson was invented by people who were mostly looking for something else, and the history deserves its own telling — both for the examinations that quote it and for the honest lesson in how science actually moves. ALBERT CLAUDE, working at the Rockefeller Institute through the 1930s and 1940s, was the pioneer: he applied the centrifuge to broken cells systematically when most of his colleagues considered the approach crude — grinding the cell, he said, was how you studied it as a chemical machine rather than a picture. In the 1940s Claude coined the term MICROSOMES for a fraction of small granules his spins brought down at high force, and for years microsomes were charted as if they were a real organelle. The truth, established over the following decade, is a standing warning for every fractionation student: the microsomes were an ARTIFACT — shreds of endoplasmic reticulum, torn off during homogenization, that had sealed themselves into small vesicles. The fraction was “real” as a pellet and unreal as an organelle. Claude’s microsomes thus teach the deepest rule of this lesson in one word: the centrifuge sorts particles, and only the marker assays tell you what the particles ARE.',
    },
    {
      kind: 'para',
      text: 'The second act is purer serendipity. CHRISTIAN DE DUVE, at the University of Louvain from 1949, was studying how the sugar glucose-6-phosphate is handled by the liver, using acid phosphatase as a control enzyme — expecting, by every known rule of enzyme behavior, to find its activity distributed smoothly through his fractions. Instead his numbers misbehaved. In gently prepared homogenates the enzyme showed only a fraction of its expected activity; after harsher handling — freezing, thawing, grinding harder — the activity JUMPED. The enzyme, de Duve realized after months of chasing the anomaly, was not free: it was LOCKED inside a membrane-bound package that the gentle preparation left intact, so the substrate never reached it. That property — full activity appearing only after the membrane is broken — is LATENCY, and it was the signature of a previously unknown organelle: a sac of acid hydrolases, the cell’s digestive system. De Duve named it the LYSOSOME in 1955. The same logic, pushed further, found a second body: particles carrying catalase and H₂O₂-producing oxidases, named PEROXISOMES in 1965. Neither organelle had been discovered with a microscope. Both were DISCOVERED BY THE CENTRIFUGE — read out through marker assays and a misbehaving enzyme.',
    },
    {
      kind: 'para',
      text: 'The story closes in Stockholm. The 1974 Nobel Prize in Physiology or Medicine was awarded jointly to Albert Claude, Christian de Duve and George E. Palade “for their discoveries concerning the structural and functional organization of the cell” — Claude for founding cell fractionation and the microsome register, de Duve for the lysosome and peroxisome, Palade (whose contribution belonged to the electron-microscope side of the same quest, and to the microsomes’ identification as ER) for the architecture of the cytoplasm. The prize named one field from two instruments: the microscope of lesson 1.3 and the centrifuge of this one, working as a pair.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Dates to keep — the fractionation register',
      text: '1930s–1940s: Albert Claude pioneers cell fractionation at the Rockefeller Institute and coins “microsomes” (1940s) — later revealed as ER fragments: an artifact that taught the field what pellets really are. 1949: de Duve at Louvain begins the acid-phosphatase work. 1952–1955: the latency anomaly resolves; the LYSOSOME is named in 1955. 1965: de Duve defines the PEROXISOME. 1974: the Nobel Prize in Physiology or Medicine to Claude, de Duve and Palade, “for their discoveries concerning the structural and functional organization of the cell”. 1958, between lysosome and peroxisome: Meselson and Stahl read DNA’s buoyant density in CsCl — isopycnic centrifugation settling replication’s mechanism.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The moral, stated honestly',
      text: 'The centrifuge did not merely SEPARATE organelles that microscopy had already named — it DISCOVERED two of them (the lysosome, the peroxisome) and created one that never existed (the microsomes, an artifact that turned out to be shredded ER). Instrument, assay and skepticism made the discovery together: the machine provided the fractions, the marker enzymes named them, and latency — a biochemical anomaly — pointed at a body no one had seen. That is the method of this lesson in miniature: break gently, sort honestly, and believe the assay over the expectation.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examinations price this lesson',
      text: 'NEET (Unit III, Cell: Structure and Function) prices the differential-centrifugation ORDER — nuclei, then mitochondria/lysosomes, then microsomes, cytosol last — and the marker-enzyme table verbatim. AP Biology (Unit 2, Cell Structure and Function) includes cell fractionation and asks why fractionation needs marker assays. MCAT (BB/C/P) prices the RCF logic — g versus RPM, the RPM² quadruple law — and enrichment arithmetic (fold versus yield). IBO and university papers set rate-zonal versus isopycnic as a standing discriminator, with the Svedberg non-additivity (60 + 40 ≠ 80) as the classic rider. CSIR-NET and GATE-XL Life Sciences price the full marker-enzyme table and latency as the lysosome’s signature. Exam-style preparation throughout: master the pinned numbers and the two logics — size versus density, fold versus yield — and every variant of the question reduces to them.',
    },
    /* -------------------------------------------------------------- */
    /* the lesson in one frame                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The lesson in one frame' },
    {
      kind: 'para',
      text: 'One paragraph to carry out the door. A cell is broken GENTLY — Potter–Elvehjem or Dounce, never the blender unless the tissue demands it — into 0.25 M sucrose at pH 7.4 and 0–4 °C, so every organelle survives as a working package: the HOMOGENATE. The DIFFERENTIAL LADDER sorts it: 1,000 g for 10 min → nuclei + debris (P1); 20,000 g for 20 min → mitochondria + lysosomes + peroxisomes, the large-granule fraction (P2); 80,000 g for 60 min → microsomes (P3); the last supernatant is the cytosol — and the force is quoted in g, because RCF = 1.118 × 10⁻⁵ × r × RPM² (8 cm at 15,000 RPM = 20,124 g; at 30,000 RPM = 80,496 g = 4 × 20,124, the RPM² quadruple law). Two gradient crafts refine what the ladder blurs: RATE-ZONAL bands by SIZE at a fixed time on 5–20% sucrose — stop before a band pellets — and ISOPYCNIC bands by BUOYANT DENSITY at equilibrium, the method that read DNA in CsCl (Meselson–Stahl) and separates organelles in sucrose/iodixanol; the Svedberg S prices sedimentation rates but refuses addition (80S = 60S + 40S; 70S = 50S + 30S). Every fraction is named by MARKER ENZYMES — DNA polymerase, cytochrome c oxidase, acid phosphatase at pH 5, catalase, glucose-6-phosphatase, Na⁺/K⁺-ATPase, lactate dehydrogenase — and priced by SPECIFIC ACTIVITY: 12 → 96 U/mg is a fold of 8, with yield 400/1,000 = 40%, purer but less of it. And the history keeps the lesson honest: Claude’s microsomes were an artifact, de Duve’s latency found the lysosome (1955) and the peroxisome (1965), and the 1974 Nobel Prize honored the whole craft — the centrifuge did not just separate the cell’s layers, it DISCOVERED two of them.',
    },
    /* -------------------------------------------------------------- */
    /* quiz                                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The centrifuge’s layers',
      items: [
        {
          q: 'The homogenate medium is 0.25 M sucrose, buffered near pH 7.4, at 0–4 °C. The sucrose is there because:',
          options: [
            'it is isotonic to the organelles, so osmosis neither swells nor bursts them — and sucrose crosses membranes poorly, so the osmotic hold is stable',
            'it feeds the organelles with energy so they stay alive during the spin',
            'it stains the organelles different colours so they can be told apart in the tube',
            'it activates the organelles’ enzymes, raising the marker signals',
          ],
          answer: 0,
          explain: 'Organelles are osmotic systems bounded by membranes: in hypotonic medium they swell and burst, in strong salt they shrink and leak. 0.25 M sucrose is isotonic — matched in osmotic pressure to the organelle interior — and sucrose is chosen because organelles transport it poorly, so the osmotic wall stands for hours: option A. Option B reverses the point — the medium protects, it does not feed. Option C is fantasy: no colours exist in a sucrose tube; identification is by marker ASSAY. Option D is backwards on two counts: cold (0–4 °C) is used to SLOW enzymes, and the assays measure whatever activity survives.',
        },
        {
          q: 'In the differential ladder, which rung brings down the nuclei (with whole-cell debris)?',
          options: [
            'the third rung, 80,000 g for 60 min',
            'the first rung, 1,000 g for 10 min — the largest, heaviest particles fall first',
            'the second rung, 20,000 g for 20 min',
            'none — nuclei are the final supernatant, the cytosol',
          ],
          answer: 1,
          explain: 'Sedimentation favours the big and dense: at the gentlest spin, 1,000 g for 10 min, the NUCLEI — the largest organelles — come down with the whole-cell debris: option B. Option C names the large-granule rung (mitochondria + lysosomes + peroxisomes), which acts on the supernatant AFTER the nuclei are already gone. Option A names the microsome rung. Option D inverts the whole logic — the cytosol is the SOLUBLE fraction that never pellets, and it is the last thing left above the microsomes.',
        },
        {
          q: 'A protocol orders 80,000 g; your rotor holds tubes at r = 8 cm, where 15,000 RPM delivers 20,124 g. If you turn the dial to 30,000 RPM, the force becomes:',
          options: [
            '40,248 g — the force doubles with the dial',
            '20,124 g — the dial and the force are the same thing',
            '160,992 g — the force grows eightfold',
            '80,496 g — exactly 4 × 20,124 g, because RCF scales with RPM²',
          ],
          answer: 3,
          explain: 'RCF = 1.118 × 10⁻⁵ × r × RPM²: the speed enters SQUARED, so doubling the RPM multiplies the force by 2² = 4 — and 4 × 20,124 = 80,496 g: option D, the quadruple law. Option A forgets the square. Option B is the deep error: the dial reads RPM, the physics is g, and they are not the same scale. Option C squares the wrong way (that would be RPM⁴, as it were — force rising as 8× needs the speed multiplied by √8, not 2).',
        },
        {
          q: 'The eukaryotic ribosome sediments at 80S. Its subunits sediment at:',
          options: [
            '80S = 75S + 5S — the assembly adds a small cap',
            '80S = 80S + 0S — the assembly contributes nothing',
            '80S = 60S + 40S — and note that 60 + 40 = 100 ≠ 80: S is not additive',
            '80S = 50S + 30S — the prokaryotic values, since all ribosomes match',
          ],
          answer: 2,
          explain: 'The eukaryotic ribosome is built of a 60S large and a 40S small subunit: option C. The flag in the option is the lesson: S measures sedimentation RATE — velocity per unit centrifugal field, a function of mass AND shape — so it is not a mass and cannot be added; 60 + 40 = 100 ≠ 80 is the honest arithmetic. Option D quotes the PROKARYOTIC subunits (50S + 30S → 70S), a different ribosome. Options A and B invent assemblies with no experimental standing — and both would still be adding S values, which is precisely what the S scale forbids.',
        },
        {
          q: 'A fraction from the large-granule rung must be named. Which marker assigns it to LYSOSOMES?',
          options: [
            'catalase',
            'cytochrome c oxidase',
            'glucose-6-phosphatase',
            'lactate dehydrogenase',
            'acid phosphatase — active at its acid optimum, near pH 5, and latent until its membrane breaks',
          ],
          answer: 4,
          explain: 'Acid phosphatase is the lysosome’s marker: it digests in acid (optimum near pH 5) and it is LATENT — shielded by the lysosomal membrane until the membrane breaks: option E, the very clue by which de Duve named the organelle in 1955. Option A marks peroxisomes (they dispose of H₂O₂). Option B marks mitochondria (inner-membrane respiratory chain). Option C marks the ER microsomes, rough and smooth. Option D marks the cytosol, the soluble fraction. One function, one owner: that is what makes a marker.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The centrifuge’s layers — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The homogenate has just been poured into three tubes. State, in order, the three spins of the differential ladder — the force and the time of each — and name what each spin pellets and what remains above it. Finally, name the fraction left after the third spin and say what it contains.',
              solution: [
                'Sol. Read the ladder from the bottom up: gentlest spin first, and each spin acts only on the supernatant left by the rung above.',
                'Rung 1 — 1,000 g for 10 min: pellets the NUCLEI with whole-cell debris (P1); above it, S1 carries mitochondria, lysosomes, peroxisomes, microsomes and the cytosol.',
                'Now rung 2 — 20,000 g for 20 min on S1: pellets the MITOCHONDRIA together with the LYSOSOMES and PEROXISOMES, the large-granule fraction (P2); above it, S2 carries microsomes and cytosol.',
                'So rung 3 — 80,000 g for 60 min on S2: pellets the MICROSOMES, ER fragments and small vesicles (P3); what remains above is the final supernatant.',
                'Hence the last fraction is S3, the CYTOSOL — the soluble interior of the cell: dissolved enzymes such as lactate dehydrogenase, metabolites and ions, and no membrane-bound organelles at all.',
              ],
              answer: '1,000 g/10 min → nuclei + debris; 20,000 g/20 min → mitochondria + lysosomes + peroxisomes (large granules); 80,000 g/60 min → microsomes; final supernatant = cytosol',
            },
            {
              q: 'First rotor arithmetic. Your centrifuge holds tubes at an effective radius of 8 cm, and you set the dial to 10,000 RPM. Using RCF = 1.118 × 10⁻⁵ × r(cm) × RPM², compute the force in g, and state whether this spin is suitable for pelleting nuclei at rung 1 (1,000 g for 10 min).',
              solution: [
                'Sol. Substitute into Equation 1: $\\text{RCF} = 1.118 \\times 10^{-5} \\times 8 \\times (10000)^{2}$.',
                'Now fold the pieces: $1.118 \\times 10^{-5} \\times 8 = 8.944 \\times 10^{-5}$, and $(10000)^{2} = 10^{8}$.',
                'So $\\text{RCF} = 8.944 \\times 10^{-5} \\times 10^{8} = 8{,}944$ g.',
                'Then compare with rung 1: 10 min at 8,944 g is nearly nine times the 1,000 g the rung asks for — the nuclei would pellet well, but so would a good deal else: the rung is overshot, not matched.',
                'Hence 10,000 RPM at 8 cm delivers 8,944 g — too hard for a clean rung-1 nuclear pellet; for 1,000 g at this radius you would spin at about 3,300 RPM.',
              ],
              answer: 'RCF = 8,944 g at 10,000 RPM (r = 8 cm) — far above the 1,000 g rung; suitable for pelleting nuclei only if contamination is acceptable',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'You must prepare 500 mL of the standard homogenate medium: 0.25 M sucrose, buffered near pH 7.4, to be chilled to 0–4 °C. Sucrose has a molar mass of 342.3 g/mol. (a) How many moles of sucrose are needed? (b) What mass do you weigh out? (c) State, in one line each, the job of the isotonicity, the buffer and the cold.',
              solution: [
                'Sol. Molarity is moles per litre, so the moles needed are $0.25 \\, \\text{mol/L} \\times 0.500 \\, \\text{L}$.',
                'Now compute: $n = 0.25 \\times 0.5 = 0.125$ mol of sucrose.',
                'So the mass is $m = n \\times M = 0.125 \\times 342.3 = 42.79$ g — weigh 42.79 g of sucrose (about 42.8 g) and make up to 500 mL.',
                'Then the three jobs in one line each: ISOTONICITY (0.25 M sucrose) matches osmotic pressure so organelles neither swell nor burst; the BUFFER (near pH 7.4) keeps enzymes and membrane proteins folded and functional; the COLD (0–4 °C) slows the liberated hydrolases and proteases before they digest the sample.',
                'Hence 0.125 mol = 42.79 g of sucrose, dissolved, buffered near pH 7.4 and chilled to 0–4 °C — the pinned medium of every honest homogenate.',
              ],
              answer: '(a) 0.125 mol; (b) 42.79 g ≈ 42.8 g sucrose; (c) isotonicity prevents osmotic bursting, the buffer holds pH near 7.4, the cold (0–4 °C) slows the released enzymes',
            },
            {
              q: 'The quadruple law. On an 8 cm rotor, 15,000 RPM delivers 20,124 g. (a) Predict the force at 30,000 RPM without recomputing from scratch, and justify the prediction. (b) Verify by direct substitution into Equation 1. (c) State the general law and why published protocols therefore quote g rather than RPM.',
              solution: [
                'Sol. (a) The prediction from the RPM² law: doubling the speed squares the force ratio as $2^{2}$, so the force quadruples: $4 \\times 20{,}124 = 80{,}496$ g.',
                'Now (b) the direct check: $1.118 \\times 10^{-5} \\times 8 \\times (30000)^{2} = 8.944 \\times 10^{-5} \\times 9 \\times 10^{8} = 80{,}496$ g — the prediction is exact.',
                'So (c) the law: $\\text{RCF} \\propto \\text{RPM}^{2}$ at fixed radius — double the RPM, quadruple the g.',
                'Hence protocols quote g because the g delivered by a given RPM depends on the rotor radius $r$: the same dial reading is a different force on every machine in the building, while a quoted g means the same physics everywhere.',
              ],
              answer: '(a) 80,496 g by the quadruple law; (b) 1.118 × 10⁻⁵ × 8 × (30,000)² = 80,496 g = 4 × 20,124 g; (c) RCF ∝ RPM², so forces are quoted in g — radius-independent',
              figures: [
                {
                  caption: 'The quadruple law as bars, at the same rotor radius r = 8 cm: 15,000 RPM delivers 20,124 g, and 30,000 RPM delivers 80,496 g — a four-times-taller bar for a twice-as-fast dial, because RCF = 1.118 × 10⁻⁵ × r × RPM² carries the speed squared.',
                  svg: cell1DSol1({ aria: 'Two bars comparing centrifugal force at the same 8 cm rotor radius: 15,000 RPM gives 20,124 g and 30,000 RPM gives 80,496 g, the taller bar exactly four times the shorter, labelled times 4.' }),
                },
              ],
            },
            {
              q: 'An ultracentrifuge run is prescribed as 80,000 g for 60 min, but the rotor at hand carries tubes at an effective radius of 10 cm. (a) Compute the RPM² the rotor needs. (b) Compute the RPM to set. (c) Sanity-check the answer against the quadruple law.',
              solution: [
                'Sol. Rearrange Equation 1 for speed: $\\text{RPM}^{2} = \\text{RCF} \\, / \\, (1.118 \\times 10^{-5} \\times r)$.',
                'Now insert r = 10 cm: $1.118 \\times 10^{-5} \\times 10 = 1.118 \\times 10^{-4}$, so $\\text{RPM}^{2} = 80{,}000 \\, / \\, 1.118 \\times 10^{-4} = 7.156 \\times 10^{8}$.',
                'So $\\text{RPM} = \\sqrt{7.156 \\times 10^{8}} \\approx 26{,}750$ RPM.',
                'Then the sanity check: at 8 cm the same force needed about 30,000 RPM; a LONGER arm delivers more force per revolution, so a SMALLER dial number — 26,750 rather than 30,000 — is exactly the right direction.',
                'Hence set about 26,750 RPM (r = 10 cm) to deliver 80,000 g for the microsome rung: the radius buys force, the dial obeys the square root.',
              ],
              answer: '(a) RPM² = 7.156 × 10⁸; (b) about 26,750 RPM; (c) consistent — a longer radius needs fewer RPM for the same g',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Marker audit. For each of the following fractions, name the pinned marker enzyme(s) and the one-line reason it marks: (a) nuclei; (b) mitochondria; (c) lysosomes (state its pH optimum); (d) peroxisomes; (e) ER microsomes (name the smooth-ER-enriched enzyme too); (f) plasma membrane; (g) cytosol.',
              solution: [
                'Sol. A marker is a FUNCTION performed only by that fraction — name the enzyme and the job.',
                '(a) Nuclei — DNA polymerase (and DNA itself): only the nucleus replicates DNA.',
                'Now (b) mitochondria — cytochrome c oxidase + succinate dehydrogenase: inner-membrane enzymes of the respiratory chain.',
                'So (c) lysosomes — acid phosphatase, optimum near pH 5: the acid hydrolase of intracellular digestion; (d) peroxisomes — catalase: disposes of H₂O₂.',
                'Then (e) ER microsomes — glucose-6-phosphatase (both rough and smooth), with NADPH–cytochrome P450 reductase enriched in smooth; (f) plasma membrane — Na⁺/K⁺-ATPase + 5′-nucleotidase: the ion pump and the ecto-enzyme; (g) cytosol — lactate dehydrogenase: the soluble glycolytic workhorse.',
                'Hence seven fractions, seven functional reads — and a fraction is NEVER named by its look, only by its assay.',
              ],
              answer: 'nuclei: DNA polymerase; mitochondria: cytochrome c oxidase + succinate dehydrogenase; lysosomes: acid phosphatase (optimum near pH 5); peroxisomes: catalase; ER: glucose-6-phosphatase (P450 reductase in smooth); plasma membrane: Na⁺/K⁺-ATPase + 5′-nucleotidase; cytosol: lactate dehydrogenase',
            },
            {
              q: 'A lysosome purification produces these numbers: crude homogenate — 15 U/mg specific activity, 1,800 U total activity; purified fraction — 180 U/mg specific activity, 540 U total. Compute the fold of purification and the yield, and state the trade-off the two numbers express.',
              solution: [
                'Sol. The fold prices purity per milligram; the yield prices survival. Compute each from its own ratio.',
                'Now the fold: $180 \\, / \\, 15 = 12$ — a 12-fold purification: every milligram of protein carries twelve times the acid phosphatase it did in the homogenate.',
                'So the yield: $540 \\, / \\, 1{,}800 = 0.30 = 30\\%$ — not quite a third of the total enzyme survived the purification.',
                'Then the trade-off: purity ROSE 12-fold while total enzyme FELL to 30% — each step discards protein and takes some of the wanted enzyme with it, so fold up and yield down together.',
                'Hence fold = 12×, yield = 30%: the fraction is twelve times richer per milligram, holding 30% of the enzyme — purer, but less of it.',
              ],
              answer: 'fold = 180/15 = 12× purification; yield = 540/1,800 = 30%; purer but less of it — the standard trade-off',
              figures: [
                {
                  caption: 'The enrichment ledger for this exercise. Left: specific activity climbs 15 → 180 U/mg, a 12× fold. Right: total units fall 1,800 → 540 U, a 30% yield. The bars move in opposite directions because every purification step discards material along with the contaminants.',
                  svg: cell1DSol2({ aria: 'Two bar panels: on the left specific activity rises from 15 to 180 units per milligram, a twelvefold purification; on the right total enzyme units fall from 1,800 to 540, a 30 percent yield; the caption fold equals 180 over 15 and yield equals 540 over 1,800.' }),
                },
              ],
            },
            {
              q: 'Three jobs arrive at one centrifuge bench: (a) resolve the 60S and 40S ribosomal subunits of a eukaryotic extract; (b) purify peroxisomes free of the mitochondria that co-pelleted at rung 2; (c) locate the light, hybrid and heavy DNA species of an experiment in which cells were fed heavy nitrogen. For each job, choose rate-zonal or isopycnic, give the operating rule, and justify the choice by what the band position reports.',
              solution: [
                'Sol. The choice rule: ask about SIZE → rate-zonal, read depth at a FIXED time; ask about DENSITY → isopycnic, spin to EQUILIBRIUM.',
                'Now (a) subunits of different size: RATE-ZONAL on a shallow 5–20% sucrose gradient, layer the sample, spin a fixed time and stop BEFORE the 60S band reaches the bottom — depth reports sedimentation rate, a size proxy, so 60S bands deeper than 40S.',
                'So (b) peroxisomes against mitochondria, near-identical sedimentation: ISOPYCNIC in sucrose or iodixanol, spun to equilibrium — each organelle parks where the medium matches its BUOYANT DENSITY, and the densities differ enough to band apart.',
                'Then (c) the DNA species: ISOPYCNIC in a CsCl gradient — position reports density alone; the three species band at 1.710, 1.717 and 1.724 g/cm³, and the hybrid sits at the midpoint of light and heavy.',
                'Hence (a) rate-zonal (stop in time), (b) isopycnic (spin to equilibrium), (c) isopycnic in CsCl — the band tells you which question you asked.',
              ],
              answer: '(a) rate-zonal, fixed time, stop before pelleting; (b) isopycnic sucrose/iodixanol to buoyant density; (c) isopycnic CsCl — bands at 1.710/1.717/1.724 g/cm³',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A NEET-style triad, answered from the pinned scheme. (a) Name the organelles collected in the large-granule fraction and give the rung’s force and time. (b) Name ONE marker enzyme that would confirm the mitochondrial member of that fraction. (c) Name the fraction that remains above the third rung and one marker for it.',
              solution: [
                'Sol. Recall the ladder: the large-granule fraction is the SECOND pellet, harvested from the S1 supernatant.',
                'Now (a): the large-granule fraction = MITOCHONDRIA + LYSOSOMES + PEROXISOMES, pelleted at 20,000 g for 20 min.',
                'So (b): confirm the mitochondria with CYTOCHROME C OXIDASE (or succinate dehydrogenase) — inner-membrane enzymes of the respiratory chain.',
                'Then (c): above rung 3 (80,000 g for 60 min, which takes the microsomes) remains S3, the CYTOSOL — marker: LACTATE DEHYDROGENASE, the soluble glycolytic enzyme.',
                'Hence (a) mitochondria + lysosomes + peroxisomes at 20,000 g/20 min; (b) cytochrome c oxidase; (c) cytosol, marked by lactate dehydrogenase.',
              ],
              answer: '(a) mitochondria, lysosomes, peroxisomes — 20,000 g for 20 min; (b) cytochrome c oxidase (or succinate dehydrogenase); (c) cytosol — lactate dehydrogenase',
            },
            {
              q: 'Reverse rotor arithmetic. You want exactly the force of the derivation’s second instance: 80,496 g. Your rotor’s tube pockets sit at r = 8 cm. (a) Compute the RPM² required. (b) Compute the RPM and simplify it exactly. (c) Cross-check with the quadruple law.',
              solution: [
                'Sol. Rearrange Equation 1: $\\text{RPM}^{2} = \\text{RCF} \\, / \\, (1.118 \\times 10^{-5} \\times r)$.',
                'Now with r = 8 cm the denominator is $8.944 \\times 10^{-5}$, so $\\text{RPM}^{2} = 80{,}496 \\, / \\, 8.944 \\times 10^{-5} = 9 \\times 10^{8}$.',
                'So $\\text{RPM} = \\sqrt{9 \\times 10^{8}} = 30{,}000$ RPM — exactly, a clean square root: the instance was built for it.',
                'Then the cross-check: the derivation priced 15,000 RPM at 20,124 g, and the quadruple law doubles the dial to $4 \\times 20{,}124 = 80{,}496$ g — the two routes meet.',
                'Hence 30,000 RPM at 8 cm is the setting: 80,496 g exactly, rung 3’s force priced from rung 2’s.',
              ],
              answer: '(a) RPM² = 9 × 10⁸; (b) exactly 30,000 RPM; (c) 4 × 20,124 = 80,496 g — consistent',
            },
            {
              q: 'A mitochondrial purification reports: crude homogenate — 1,200 U of cytochrome c oxidase spread over 100 mg of protein; purified mitochondrial fraction — 480 U over 10 mg. (a) Compute both specific activities. (b) Compute the fold of purification. (c) Compute the yield. (d) State why the two cannot both improve without limit.',
              solution: [
                'Sol. Specific activity is units per milligram: compute for each preparation, then take the two ratios.',
                'Now the crude: $1{,}200 \\, / \\, 100 = 12$ U/mg. The purified: $480 \\, / \\, 10 = 48$ U/mg.',
                'So the fold: $48 \\, / \\, 12 = 4$ — a 4-fold purification of cytochrome c oxidase.',
                'Then the yield: $480 \\, / \\, 1{,}200 = 0.40 = 40\\%$ — 60% of the enzyme was lost with the discarded material.',
                'Hence 12 → 48 U/mg, fold 4×, yield 40%; and (d) the ceiling is logical, not technical: fold and yield are the same enzyme counted two ways — raise the purity per milligram too far and the retained fraction of the total must fall, since every step that removes contaminant protein removes some enzyme with it.',
              ],
              answer: '(a) 12 U/mg crude, 48 U/mg purified; (b) fold = 48/12 = 4×; (c) yield = 480/1,200 = 40%; (d) one enzyme, two ratios — purity gains are paid in lost units',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Protocol design, university level. After rung 2 of the differential ladder you hold a large-granule fraction in which lysosomes are heavily contaminated with mitochondria. Design the purification to a lysosome fraction clean enough for enzyme studies: state (a) why the ladder alone cannot finish the job, (b) the gradient craft you would use and its medium, (c) TWO independent assays that verify the product (one identity assay with its pH, one contamination assay), and (d) why the preparation is kept at 0–4 °C throughout.',
              solution: [
                'Sol. (a) The ladder sorts by sedimentation rate alone, and lysosomes and mitochondria fall in the same rate window: resuspension and re-spinning cleans the pellet some, but the rate overlap sets a purity ceiling.',
                'Now (b): switch the sorting axis — ISOPYCNIC centrifugation on a sucrose or iodixanol gradient, spun to equilibrium, where each organelle bands at its own BUOYANT DENSITY: position now reports density, and the lysosome’s density differs from the mitochondrion’s.',
                'So (c) the identity assay: ACID PHOSPHATASE, the lysosome’s marker, optimum near pH 5 — and assay it twice, gently (latent, low) and after membrane-breaking treatment (full activity): the JUMP is latency, the lysosome’s signature. The contamination assay: CYTOCHROME C OXIDASE, the mitochondrial marker, which the clean fraction should lack.',
                'Then (d): at 0–4 °C the liberated hydrolases and proteases — the lysosome’s own cargo among them — act slowly; a cold, isotonic, buffered prep keeps every organelle a working package until the assays are read.',
                'Hence: rate overlap → isopycnic refinement in sucrose/iodixanol → verified by acid phosphatase at pH 5 (with its latency jump) against absent cytochrome c oxidase — all in the cold.',
              ],
              answer: '(a) sedimentation rates overlap; (b) isopycnic sucrose/iodixanol to buoyant density; (c) acid phosphatase near pH 5 (with latency) as identity, cytochrome c oxidase as the absent contamination marker; (d) cold slows the released hydrolases',
            },
            {
              q: 'The Svedberg audit. A student writes: “The eukaryotic ribosome is 80S, so its two subunits must sediment at 40S each, since the subunits add to the whole.” (a) Give the true subunit values for the eukaryotic and the prokaryotic ribosome and show the two failed additions. (b) Explain what quantity S actually measures and why it cannot be added. (c) State which gradient craft uses S as its working language.',
              solution: [
                'Sol. (a) The true values: EUKARYOTIC 80S = 60S + 40S, and $60 + 40 = 100 \\neq 80$; PROKARYOTIC 70S = 50S + 30S, and $50 + 30 = 80 \\neq 70$. The student’s 40S + 40S is wrong twice over.',
                'Now (b): S is the sedimentation COEFFICIENT — velocity per unit centrifugal field, $1 \\, \\text{S} = 10^{-13}$ s — and velocity depends on the particle’s mass AND its shape through the frictional drag: a compact particle falls faster than a sprawling one of equal mass.',
                'So when the 60S and 40S subunits assemble, the mass adds but the shape changes too — the assembled particle’s velocity is not the sum of the two velocities, and the S scale, being nonlinear, refuses the addition.',
                'Then (c): S is the language of RATE-ZONAL separation — bands ordered by sedimentation rate at a fixed time — which is exactly how ribosomal subunits are resolved.',
                'Hence 60S + 40S → 80S (not 100S) and 50S + 30S → 70S (not 80S): never add S values; read them as rates, not masses.',
              ],
              answer: '(a) eukaryote 60S + 40S → 80S; prokaryote 50S + 30S → 70S; both additions fail (100 ≠ 80; 80 ≠ 70); (b) S measures velocity per unit field — mass and shape, nonlinear; (c) rate-zonal',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Quantifying latency. A liver homogenate is split into two equal portions. Portion A is prepared GENTLY (Potter–Elvehjem, 0–4 °C); portion B is subjected to harsh treatment (freeze–thaw cycles, then detergent). Acid phosphatase is assayed identically in both: A measures 4 U/mg, B measures 16 U/mg. (a) Compute the latency ratio. (b) What share of the total enzyme activity was visible under gentle handling? (c) What share was membrane-locked? (d) Explain why this measurement, made by de Duve’s group from 1949, pointed to a membrane-bound organelle rather than to an assay error.',
              solution: [
                'Sol. Latency compares the SAME enzyme under two treatments of the SAME material: the ratio and the shares are simple divisions.',
                'Now (a): the latency ratio is $16 \\, / \\, 4 = 4$ — harsh handling reveals four times the activity.',
                'So (b): the gentle share is $4 \\, / \\, 16 = 25\\%$ — a quarter of the activity was visible without breaking membranes.',
                'Then (c): the locked share is $1 - 0.25 = 75\\%$ — three-quarters of the enzyme was shielded from its substrate behind intact membranes.',
                'Hence (d): a smooth, reproducible 4× jump — tied to treatment that breaks membranes, not to assay noise — is the signature of COMPARTMENTATION: the enzyme sat inside a sac that gentle preparation left intact. That reading, chased at Louvain from 1949, led de Duve to name the LYSOSOME in 1955; the same logic later yielded the peroxisome (1965).',
              ],
              answer: '(a) latency ratio 16/4 = 4×; (b) 25% visible gently; (c) 75% membrane-locked; (d) a reproducible membrane-breaking-dependent jump = compartmentation — the lysosome’s discovery',
              figures: [
                {
                  caption: 'The latency assay at a glance: the same liver homogenate, two treatments. Gentle handling (Potter–Elvehjem, 0–4 °C) shows 4 U/mg of acid phosphatase; harsh treatment (freeze–thaw, detergent) reveals 16 U/mg — a 4× jump, of which only 25% was visible gently and 75% was locked behind intact membranes.',
                  svg: cell1DSol3({ aria: 'A latency assay timeline: gentle homogenization reveals 4 units per milligram of acid phosphatase while harsh freeze-thaw and detergent treatment reveals 16 units per milligram, a fourfold jump labelled as the 1949 to 1955 clue to the lysosome.' }),
                },
              ],
            },
            {
              q: 'The Meselson–Stahl density register, research level. In the 1958 CsCl equilibrium experiment, DNA from cells grown in ¹⁴N medium bands at about 1.710 g/cm³, DNA from cells grown in ¹⁵N bands at about 1.724 g/cm³, and after one round of replication in ¹⁴N medium the DNA bands between them, at about 1.717 g/cm³. (a) Verify that the hybrid density is the exact midpoint of light and heavy. (b) Explain why the bands sit at those depths and why the run cannot be “over-spun”. (c) State what the single hybrid band at 1.717 excluded, and which centrifuge craft the experiment belongs to.',
              solution: [
                'Sol. (a) The midpoint: $(1.710 + 1.724) \\, / \\, 2 = 3.434 \\, / \\, 2 = 1.717$ g/cm³ — the hybrid band sits exactly halfway between light and heavy.',
                'Now (b): in an ISOPYCNIC run the CsCl gradient self-forms under the centrifugal field, and each DNA species migrates until the medium’s density equals its own BUOYANT DENSITY — the band is an equilibrium position, not a halfway stage of a fall.',
                'So the run cannot be over-spun: once every species sits at its density, spinning longer moves nothing — the practical mercy of equilibrium separations.',
                'Then (c): one band at the midpoint 1.717 meant every duplex after one round carried BOTH isotopes — which excluded conservative replication (which would have given two bands, 1.710 and 1.724) and left the semi-conservative reading. The craft: isopycnic (equilibrium density-gradient) centrifugation in CsCl.',
                'Hence 1.717 = (1.710 + 1.724)/2 exactly; bands park at buoyant density and never move; the midpoint band killed conservative replication — the centrifuge settling biology’s biggest mechanism question.',
              ],
              answer: '(a) (1.710 + 1.724)/2 = 1.717 g/cm³, the exact midpoint; (b) bands sit where medium density = buoyant density, so equilibrium cannot be overshot; (c) one hybrid band excluded conservative replication — isopycnic CsCl',
              figures: [
                {
                  caption: 'The CsCl register drawn to scale: light DNA (¹⁴N/¹⁴N) bands at 1.710 g/cm³, heavy DNA (¹⁵N/¹⁵N) at 1.724, and the single hybrid band after one round of replication sits at 1.717 — exactly the midpoint, (1.710 + 1.724)/2 — the band position that excluded conservative replication.',
                  svg: cell1DSol4({ aria: 'A caesium chloride equilibrium tube with three DNA bands: light nitrogen DNA at 1.710 grams per cubic centimetre, the hybrid band at 1.717 exactly midway, and heavy nitrogen DNA at 1.724, labelled band position reports density.' }),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'theory-and-tools',
  title: 'The Theory and the Tools',
  summary:
    'The cell doctrine and its evidence: Hooke’s cork, Leeuwenhoek’s animalcules, Schleiden and Schwann’s generalisation and Virchow’s omnis cellula e cellula; why the theory needed the microscope — resolution against magnification as the two separate limits; the light microscope’s craft and its staining register; the electron microscope’s two kinds (transmission for ultrastructure, scanning for surfaces); and cell fractionation — how the centrifuge assigns each organelle its own layer and each layer its own job.',
  status: 'complete',
  lessons: [lessonCell101, lessonCell102, lessonCell103, lessonCell104],
}

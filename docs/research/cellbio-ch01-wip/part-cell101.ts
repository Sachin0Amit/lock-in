import type { Lesson } from '../../../src/data/library/types'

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
  color = c11.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1ADot = (x: number, y: number, color = c11.ink, r = 3.4): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const cell1ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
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
  color = c11.amber, w = 2.4, dash = '',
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
    parts.push(cell1ABlock(bx, 182, 56, 56, c11.white, c11.green, 3))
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
  parts.push(cell1AArrow(730, 158, 730, 176, c11.amber, 2.4))
  parts.push(cell1ARect(520, 178, 420, 84, c11.panel, c11.amber, 2))
  parts.push(cell1ATxt(730, 206, 'STEP 2 · AREA', 12, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(730, 234, '1,080² = 1,166,400 to the square inch', 14.5, c11.orange, 'middle', '700'))
  parts.push(cell1AArrow(730, 264, 730, 282, c11.amber, 2.4))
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
  parts.push(cell1ALine(70, 200, 920, 200, c11.ink, 2.6))
  parts.push(cell1AHead(934, 200, 0, c11.ink, 10))
  /* 1665 Hooke — above */
  parts.push(cell1ARing(xY(1665), 200, 7, c11.orange, c11.amber, 2.2))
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
  parts.push(cell1ARing(xY(1838), 200, 7, c11.orange, c11.amber, 2.2))
  parts.push(cell1ALine(xY(1838), 172, xY(1838), 191, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1838) - 78, 148, '1838 · Schleiden', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1838) - 78, 168, 'plants: all plant tissue is cells', 12, c11.tealInk))
  /* 1839 Schwann — below */
  parts.push(cell1ARing(xY(1839), 200, 7, c11.orange, c11.amber, 2.2))
  parts.push(cell1ALine(xY(1839), 207, xY(1839) - 14, 244, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1839) - 86, 262, '1839 · Schwann', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1839) - 86, 282, 'animals: the same law', 12, c11.tealInk))
  /* 1852 Remak — above, higher row */
  parts.push(cell1ARing(xY(1852), 200, 7, c11.green, c11.amber, 2.2))
  parts.push(cell1ALine(xY(1852), 92, xY(1852), 191, c11.amber, 1.6, '3 3'))
  parts.push(cell1ATxt(xY(1852) - 62, 58, '1852 · Remak', 12.5, c11.ink, 'middle', '700'))
  parts.push(cell1ATxt(xY(1852) - 62, 78, 'cells arise by division', 12, c11.tealInk))
  /* 1855 Virchow — below, right */
  parts.push(cell1ARing(xY(1855), 200, 7, c11.green, c11.amber, 2.2))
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
  parts.push(cell1AEllipse(260, 258, 70, 62, c11.white, c11.green, 2.6))
  parts.push(cell1AEllipse(260, 284, 52, 20, c11.faint, c11.teal, 1.8))
  parts.push(cell1ATxt(260, 288, 'broth: clear', 10.5, c11.tealInk, 'middle', '700'))
  /* the swan bend: outer tube then inner highlight */
  parts.push(cell1APath('M 252 200 L 252 130 Q 252 96 286 96 L 318 96 Q 346 96 346 124 L 346 156', c11.green, 9))
  parts.push(cell1APath('M 252 200 L 252 130 Q 252 96 286 96 L 318 96 Q 346 96 346 124 L 346 156', c11.white, 4))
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
  parts.push(cell1AArrow(430, 108, 356, 122, c11.amber, 2.2, '5 4'))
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
  parts.push(cell1AEllipse(720, 258, 70, 62, c11.white, c11.red, 2.6))
  parts.push(cell1AEllipse(720, 284, 52, 20, c11.panel, c11.orange, 1.8))
  for (let i = 0; i < 9; i++) {
    const a = (i * 47) % 360
    const rr = 18 + (i % 3) * 9
    parts.push(cell1ADot(720 + rr * Math.cos((a * Math.PI) / 180), 284 + 13 * Math.sin((a * Math.PI) / 180), c11.orange, 2.4))
  }
  parts.push(cell1ATxt(720, 288, 'broth: cloudy', 10.5, c11.orange, 'middle', '700'))
  /* broken stub of neck */
  parts.push(cell1APath('M 712 200 L 712 128', c11.green, 9))
  parts.push(cell1APath('M 712 200 L 712 128', c11.white, 4))
  parts.push(cell1ALine(700, 130, 724, 126, c11.red, 3))
  parts.push(cell1ATxt(748, 118, 'snapped off', 11.5, c11.red, 'start', '700'))
  /* dust falling straight in */
  parts.push(cell1AArrow(712, 62, 712, 116, c11.orange, 2.4))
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
  parts.push(cell1ALine(100, 292, 930, 292, c11.ink, 2.4))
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
  parts.push(cell1ARing(xS(100), 350, 6, c11.orange, c11.red, 2.2))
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
  parts.push(cell1ARect(794, 452, 12, 12, c11.orange, c11.red, 2.2))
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
    parts.push(cell1ABlock(x, 130, 110, 140, c11.white, c11.ink, 2.2))
    parts.push(cell1ABlock(x + 30, 112, 50, 18, c11.white, c11.ink, 2.2))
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
  parts.push(cell1ATxt(645, 86, 'air still enters', 11.5, c11.tealInk, 'middle'))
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


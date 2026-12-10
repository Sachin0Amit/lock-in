import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell202.ts — the part file for CELL-BIOLOGY lesson 2.2
 * "The Wall and the Gram Stain" (EXAM-GAP LANE RUN 11, seat cell202, task 11-b).
 *
 * PLANNING NOTE (the expansion this lesson rides): the book plan's chapter 2
 * plannedLessons carried THREE lines, but the chapter's own summary prices the
 * wall-and-peptidoglycan craft together with the Gram stain — a topic the
 * three planned titles left homeless. The exam-gap mandate (include missing
 * topics) adds THIS lesson as the chapter's second seat; the expansion is
 * recorded in the assembler docstring, WORKLOG and pointer history (the
 * run-3 record-don't-trim precedent, in reverse). This file does NOT touch
 * book.ts — the orchestrator owns the swap.
 *
 * The lesson: the boundary of the prokaryotic cell — the three-part envelope
 * ladder (glycocalyx -> wall -> membrane), the peptidoglycan craft (NAG/NAM
 * backbone in beta-1,4 bonds, the NAM tetrapeptide stem
 * L-Ala-D-Glu-meso-DAP-D-Ala, direct vs pentaglycine cross-links, the two
 * knives: lysozyme 1922 and penicillin 1928), the Gram contrast (Gram+
 * 20-80 nm vs Gram- 2-7 nm, the ~2.9x edge ratio, teichoic acids, outer
 * membrane with LPS and porins, periplasm 12-15 nm), and the stain itself
 * (Hans Christian Gram, 1884; crystal violet -> iodine -> decolorizer ->
 * safranin; the purple/pink decision; the ten-genus census; mycoplasma
 * stains neither).
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by v-cell202.ts
 * (engine-wins-over-prose discipline).
 * Palette + helper discipline: vivid warm table only, palette block copied
 * verbatim from the ch.1 exemplar renamed c22, helpers prefixed cell2B so
 * sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c22 = {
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
const f22 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2B SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, the beta-1,4 compound keeps   */
/* its hyphen as a NAME, not an operator)                              */
/* ------------------------------------------------------------------ */
const r2B = (v: number): number => Math.round(v * 10) / 10

const cell2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c22.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2B(x)}" y="${r2B(y)}" font-family="${f22}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c22.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2BDot = (x: number, y: number, color = c22.ink, r = 3.4): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const cell2BRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2BEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2B(cx)}" cy="${r2B(cy)}" rx="${r2B(rx)}" ry="${r2B(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2BBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2BPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2B(x)},${r2B(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell2BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c22.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell2BLine(x1, y1, x2, y2, color, w, dash) + cell2BHead(x2, y2, a, color, 8.5)
}

const cell2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the peptidoglycan craft: backbone, stems, bridge, two knives   */
/* ------------------------------------------------------------------ */
const cell2BFig1 = (o: { aria: string }): string => {
  const W = 980, H = 540
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the peptidoglycan craft: two sugars, one stem of four, one bridge of five, two knives', 13, c22.ink, 'middle', '700'))
  /* the backbone: 7 alternating boxes (NAG NAM NAG NAM NAG NAM NAG) */
  const bx = [48, 106, 164, 222, 280, 338, 396]
  const names = ['NAG', 'NAM', 'NAG', 'NAM', 'NAG', 'NAM', 'NAG']
  for (let i = 0; i < 7; i++) {
    parts.push(cell2BBlock(bx[i]!, 56, 50, 32, i % 2 === 0 ? c22.paper : c22.panel2, c22.green, 2))
    parts.push(cell2BTxt(bx[i]! + 25, 77, names[i]!, 11.5, i % 2 === 0 ? c22.tealInk : c22.orange, 'middle', '700'))
  }
  /* the beta-1,4 bond callout on junction 2 (between box 1 and box 2) */
  parts.push(cell2BLine(160, 48, 160, 56, c22.amber, 1.6))
  parts.push(cell2BTxt(160, 46, 'beta-1,4 bond', 11, c22.amber, 'middle', '700'))
  /* lysozyme scissors on junction 5 (between box 4 and box 5, x = 334) */
  parts.push(cell2BLine(324, 64, 344, 82, c22.red, 2.4))
  parts.push(cell2BLine(324, 82, 344, 64, c22.red, 2.4))
  parts.push(cell2BLine(348, 82, 426, 102, c22.red, 1.4, '3 3'))
  parts.push(cell2BTxt(430, 108, 'lysozyme cuts here (1922)', 11.5, c22.red, 'start', '700'))
  /* stem 1 under NAM box at x = 106, residues labelled on the LEFT */
  parts.push(cell2BLine(106, 88, 106, 97, c22.amber, 1.8))
  const ys1 = [106, 134, 162, 190]
  const res = ['L-Ala', 'D-Glu', 'meso-DAP', 'D-Ala']
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRing(106, ys1[i]!, 9, c22.paper, c22.green, 2))
    parts.push(cell2BTxt(93, ys1[i]! + 4, res[i]!, 11, c22.ink, 'end'))
  }
  /* stem 2 under NAM box at x = 222, residues labelled on the RIGHT */
  parts.push(cell2BLine(222, 88, 222, 97, c22.amber, 1.8))
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRing(222, ys1[i]!, 9, c22.paper, c22.green, 2))
    parts.push(cell2BTxt(235, ys1[i]! + 4, res[i]!, 11, c22.ink, 'start'))
  }
  /* the pentaglycine bridge: five small circles from stem-1 D-Ala to stem-2 meso-DAP */
  const t = [0.16, 0.32, 0.48, 0.64, 0.8]
  for (const tt of t) {
    const cx = 106 + tt * (222 - 106)
    const cy = 190 - tt * (190 - 162)
    parts.push(cell2BDot(cx, cy, c22.amber, 4))
  }
  parts.push(cell2BTxt(164, 215, 'the pentaglycine bridge', 11.5, c22.amber, 'middle', '700'))
  /* penicillin blocks the seal */
  parts.push(cell2BLine(150, 168, 172, 184, c22.orange, 2.6))
  parts.push(cell2BLine(172, 168, 150, 184, c22.orange, 2.6))
  parts.push(cell2BTxt(164, 236, 'penicillin blocks the seal (1928)', 11.5, c22.orange, 'middle', '700'))
  /* right panel 1 — the two knives */
  parts.push(cell2BRect(620, 56, 330, 124, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(785, 80, 'THE TWO KNIVES', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(636, 104, 'lysozyme hydrolyses the beta-1,4 bond', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 124, '(Fleming, 1922 — before penicillin)', 11.5, c22.tealInk, 'start'))
  parts.push(cell2BTxt(636, 144, 'penicillin blocks the transpeptidation', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 164, '(1928 — the cross-link never seals)', 11.5, c22.tealInk, 'start'))
  /* right panel 2 — the two cross-links */
  parts.push(cell2BRect(620, 196, 330, 124, c22.panel2, c22.green, 2))
  parts.push(cell2BTxt(785, 220, 'THE TWO CROSS-LINKS', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(636, 244, 'Gram-negative: direct, meso-DAP to D-Ala', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 264, 'Gram-positive: through the pentaglycine', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 284, 'bridge — five glycines long (gly5)', 11.5, c22.tealInk, 'start'))
  parts.push(cell2BTxt(636, 304, 'the stem: L-Ala-D-Glu-meso-DAP-D-Ala', 11.5, c22.amber, 'start'))
  /* right panel 3 — the verdict */
  parts.push(cell2BRect(620, 336, 330, 100, c22.paper, c22.orange, 2))
  parts.push(cell2BTxt(785, 360, 'WHY IT MATTERS', 12.5, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(636, 384, 'cut the backbone or block the seal and', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 404, 'the sacculus can no longer hold the', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 424, 'cell against its own turgor pressure', 11.5, c22.tealInk, 'start'))
  /* bottom captions */
  parts.push(cell2BTxt(490, 490, 'the craft: NAG and NAM alternate; each NAM carries the tetrapeptide stem; the bridge seals wall to wall', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(490, 514, 'the two knives cut at the two joints: the backbone bond (lysozyme) and the cross-link seal (penicillin)', 11.5, c22.teal, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the two walls drawn to one scale (1 nm = 2.6 px)               */
/* ------------------------------------------------------------------ */
const cell2BFig2 = (o: { aria: string }): string => {
  const W = 980, H = 560
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the two walls drawn to one scale — 1 nm = 2.6 px — the contrast the Gram stain reads', 13, c22.ink, 'middle', '700'))
  /* ---- LEFT: Gram-positive ---- */
  parts.push(cell2BRect(60, 56, 390, 396, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(255, 84, 'GRAM-POSITIVE — the thick bare sacculus', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BLine(100, 132, 100, 344, c22.amber, 1.8))
  parts.push(cell2BHead(100, 128, 270, c22.amber, 8))
  parts.push(cell2BHead(100, 348, 90, c22.amber, 8))
  parts.push(cell2BTxt(100, 122, '20\u201380 nm', 11.5, c22.amber, 'middle', '700'))
  parts.push(cell2BBlock(110, 136, 290, 52, c22.panel2, c22.green, 2.2))
  parts.push(cell2BTxt(255, 166, 'teichoic + lipoteichoic acids', 11, c22.ink, 'middle', '700'))
  parts.push(cell2BBlock(110, 188, 290, 156, c22.paper, c22.green, 1.6))
  for (let i = 0; i < 4; i++) parts.push(cell2BLine(160 + i * 60, 196, 160 + i * 60, 336, c22.faint, 1.2, '4 4'))
  parts.push(cell2BTxt(255, 270, 'peptidoglycan, up to 80 nm of craft', 11.5, c22.tealInk, 'middle', '700'))
  parts.push(cell2BLine(110, 356, 400, 356, c22.green, 2.4))
  parts.push(cell2BLine(110, 366, 400, 366, c22.green, 2.4))
  parts.push(cell2BTxt(255, 392, 'plasma membrane', 11.5, c22.ink, 'middle'))
  parts.push(cell2BTxt(255, 420, 'holds the stain: PURPLE', 12, c22.orange, 'middle', '700'))
  /* ---- RIGHT: Gram-negative ---- */
  parts.push(cell2BRect(530, 56, 390, 396, c22.panel2, c22.green, 2))
  parts.push(cell2BTxt(725, 84, 'GRAM-NEGATIVE — thin wall plus outer membrane', 12.5, c22.ink, 'middle', '700'))
  /* LPS hairs above the outer membrane */
  for (let i = 0; i < 7; i++) parts.push(cell2BPath(`M ${604 + i * 36} 128 L ${604 + i * 36} 146`, c22.amber, 2))
  parts.push(cell2BTxt(725, 120, 'lipopolysaccharide (LPS)', 11, c22.amber, 'middle', '700'))
  /* outer membrane double line + porins */
  parts.push(cell2BLine(590, 146, 860, 146, c22.tealInk, 2.6))
  parts.push(cell2BLine(590, 154, 860, 154, c22.tealInk, 2.6))
  parts.push(cell2BBlock(656, 140, 18, 20, c22.paper, c22.tealInk, 1.8))
  parts.push(cell2BBlock(796, 140, 18, 20, c22.paper, c22.tealInk, 1.8))
  /* periplasm */
  parts.push(cell2BLine(590, 158, 590, 193, c22.amber, 1.6))
  parts.push(cell2BLine(860, 158, 860, 193, c22.amber, 1.6))
  parts.push(cell2BTxt(725, 180, 'periplasm 12\u201315 nm', 11, c22.ink, 'middle', '700'))
  /* thin PG band */
  parts.push(cell2BBlock(590, 193, 270, 18, c22.panel, c22.green, 1.6))
  parts.push(cell2BTxt(725, 206, 'peptidoglycan 2\u20137 nm', 11, c22.ink, 'middle', '700'))
  /* membrane */
  parts.push(cell2BLine(590, 222, 860, 222, c22.green, 2.4))
  parts.push(cell2BLine(590, 230, 860, 230, c22.green, 2.4))
  parts.push(cell2BTxt(725, 252, 'plasma membrane', 11.5, c22.ink, 'middle'))
  parts.push(cell2BTxt(725, 280, 'loses the complex: PINK', 12, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(725, 306, 'lipid A + core + O antigen', 11, c22.amber, 'middle'))
  parts.push(cell2BTxt(725, 326, 'porins span the outer membrane', 11, c22.tealInk, 'middle'))
  /* shared scale notes */
  parts.push(cell2BTxt(490, 482, 'one scale for both panels: 1 nm = 2.6 px — the Gram+ band is drawn at its 20 nm floor and can reach 80', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(490, 508, 'even the Gram+ floor (20 nm) is about 2.9 times the Gram- ceiling (7 nm): 20/7 = 2.857, printed as 2.9', 11.5, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(490, 532, 'the Gram- envelope spends its thickness on the outer membrane and the periplasm, not on wall', 11.5, c22.teal, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the four-step stain strip: the same smear, the decision drawn  */
/* ------------------------------------------------------------------ */
const cell2BFig3 = (o: { aria: string }): string => {
  const W = 980, H = 540
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the Gram stain, 1884: the same smear through the four steps — the decision drawn', 13, c22.ink, 'middle', '700'))
  const cols = [140, 380, 620, 860]
  const heads = ['1. crystal violet', '2. Gram\u2019s iodine', '3. the decolorizer', '4. safranin']
  for (let i = 0; i < 4; i++) parts.push(cell2BTxt(cols[i]!, 64, heads[i]!, 12.5, c22.ink, 'middle', '700'))
  for (let i = 0; i < 3; i++) parts.push(cell2BArrow(cols[i]! + 88, 60, cols[i + 1]! - 88, 60, c22.amber, 2.2))
  parts.push(cell2BTxt(52, 136, 'Gram+', 12, c22.ink, 'end', '700'))
  parts.push(cell2BTxt(52, 264, 'Gram-', 12, c22.orange, 'end', '700'))
  /* cell states per step: + row and - row */
  const plusFill = [c22.ink, c22.ink, c22.ink, c22.ink]
  const minusFill = [c22.ink, c22.ink, c22.paper, c22.orange]
  for (let c = 0; c < 4; c++) {
    /* Gram+ cell */
    parts.push(cell2BRect(cols[c]! - 75, 100, 150, 72, c22.panel, c22.green, 1.8))
    for (let k = 0; k < 5; k++) {
      parts.push(cell2BEllipse(cols[c]! - 48 + k * 24, 130 + (k % 2) * 10, 9, 6, plusFill[c]!, c22.green, 1.4))
      if (c === 1 || c === 2) parts.push(cell2BDot(cols[c]! - 48 + k * 24, 130 + (k % 2) * 10, c22.amber, 2))
    }
    /* Gram- cell */
    parts.push(cell2BRect(cols[c]! - 75, 228, 150, 72, c22.panel2, c22.green, 1.8))
    for (let k = 0; k < 5; k++) {
      const washed = c >= 2
      parts.push(cell2BEllipse(cols[c]! - 48 + k * 24, 258 + (k % 2) * 10, 9, 6, minusFill[c]!, washed ? c22.tealInk : c22.green, washed ? 1.6 : 1.4))
      if (c === 1 || (c === 2 && k % 2 === 0)) parts.push(cell2BDot(cols[c]! - 48 + k * 24, 258 + (k % 2) * 10, c22.amber, 2))
    }
  }
  /* step verdicts under each column */
  parts.push(cell2BTxt(cols[0]!, 322, 'both take the dye', 11, c22.ink, 'middle'))
  parts.push(cell2BTxt(cols[1]!, 322, 'the complex grows (iodine = mordant)', 11, c22.ink, 'middle'))
  parts.push(cell2BTxt(cols[2]!, 322, 'Gram- leaks: the OM dissolves', 11, c22.red, 'middle', '700'))
  parts.push(cell2BTxt(cols[3]!, 322, 'the verdict: purple vs pink', 11, c22.orange, 'middle', '700'))
  /* why bands */
  parts.push(cell2BRect(70, 344, 400, 88, c22.panel, c22.green, 2))
  parts.push(cell2BTxt(270, 368, 'WHY GRAM+ HOLDS', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(270, 392, 'the thick dehydrating wall traps the', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(270, 412, 'crystal-violet\u2013iodine complex inside', 11.5, c22.ink, 'start'))
  parts.push(cell2BRect(510, 344, 400, 88, c22.panel2, c22.red, 2))
  parts.push(cell2BTxt(710, 368, 'WHY GRAM- GOES PINK', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(710, 392, 'the decolorizer dissolves the outer membrane;', 11.5, c22.ink, 'middle'))
  parts.push(cell2BTxt(710, 412, 'the thin PG cannot hold the complex', 11.5, c22.ink, 'middle'))
  /* stand-in annotation + closing line */
  parts.push(cell2BTxt(490, 458, 'palette note: purple is drawn as deep green ink and pink as vivid orange — warm-palette stand-ins, not the true stain colors', 11.5, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(490, 482, 'the chemistry, not the hue, is the exam: + holds the complex, \u2212 loses it at the decolorizer', 11.5, c22.teal, 'middle'))
  parts.push(cell2BTxt(490, 510, 'four steps, one decision — Hans Christian Gram, 1884', 11.5, c22.tealInk, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the thickness ledger: both PG ranges on one nanometre axis     */
/* ------------------------------------------------------------------ */
const cell2BFig4 = (o: { aria: string }): string => {
  const W = 980, H = 430
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the thickness ledger: both peptidoglycan ranges on one nanometre axis', 13, c22.ink, 'middle', '700'))
  const xS = (nm: number): number => 80 + nm * 9.111
  /* bars */
  parts.push(cell2BBlock(xS(20), 110, xS(80) - xS(20), 46, c22.panel2, c22.green, 2.2))
  parts.push(cell2BTxt((xS(20) + xS(80)) / 2, 138, 'Gram-positive wall: 20\u201380 nm', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BBlock(xS(2), 190, xS(7) - xS(2), 46, c22.green, c22.green, 2))
  parts.push(cell2BLine(xS(7) + 8, 213, 250, 213, c22.amber, 1.6))
  parts.push(cell2BTxt(256, 218, 'Gram-negative PG: 2\u20137 nm', 12, c22.ink, 'start', '700'))
  /* ratio chips */
  parts.push(cell2BRect(600, 188, 300, 34, c22.panel, c22.amber, 1.8))
  parts.push(cell2BTxt(750, 210, 'floor vs ceiling: 20/7 = 2.857 \u2248 2.9', 12, c22.orange, 'middle', '700'))
  parts.push(cell2BRect(600, 230, 300, 34, c22.panel, c22.amber, 1.8))
  parts.push(cell2BTxt(750, 252, 'extreme vs extreme: 80/2 = 40', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BRect(600, 272, 300, 30, c22.paper, c22.amber, 1.6))
  parts.push(cell2BTxt(750, 292, 'midpoints: 50 vs 4.5 = about 11 times', 11.5, c22.tealInk, 'middle'))
  /* drop lines to the axis */
  for (const [x, y1] of [[xS(20), 156], [xS(80), 156], [xS(2), 236], [xS(7), 236]] as Array<[number, number]>) {
    parts.push(cell2BLine(x, y1, x, 330, c22.amber, 1.4, '2 3'))
  }
  /* axis */
  parts.push(cell2BLine(80, 334, 900, 334, c22.ink, 2.4))
  parts.push(cell2BHead(912, 334, 0, c22.ink, 9))
  for (let nm = 0; nm <= 90; nm += 10) {
    parts.push(cell2BLine(xS(nm), 328, xS(nm), 340, c22.ink, 1.6))
    parts.push(cell2BTxt(xS(nm), 358, String(nm), 11, c22.amber, 'middle'))
  }
  parts.push(cell2BTxt(930, 338, 'nm', 11.5, c22.ink, 'start', '700'))
  /* captions */
  parts.push(cell2BTxt(490, 388, 'the honest read: even the thinnest Gram-positive wall clears the thickest Gram-negative peptidoglycan by about 2.9 times', 11.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(490, 412, 'the Gram- envelope spends its extra thickness on the outer membrane and the periplasm, not on wall', 11.5, c22.teal, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the Gram-negative fate, step by step          */
/* ------------------------------------------------------------------ */
const cell2BS1 = (o: { aria: string }): string => {
  const W = 760, H = 400
  const parts: string[] = []
  parts.push(cell2BTxt(380, 26, 'the Gram-negative fate, step by step: where the complex goes', 12.5, c22.ink, 'middle', '700'))
  const nodes = [
    ['step 1 — crystal violet: every cell takes', 'the dye; nothing has been decided yet'],
    ['step 2 — iodine, the mordant: the', 'crystal-violet\u2013iodine complex grows inside'],
    ['step 3 — the decolorizer: the outer membrane', 'dissolves; the thin PG cannot hold the', 'complex, and it leaks away'],
    ['step 4 — safranin, the counterstain:', 'recolors the emptied cell PINK'],
  ]
  const ys = [46, 128, 210, 306]
  const hts = [64, 64, 80, 64]
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRect(190, ys[i]!, 380, hts[i]!, i === 3 ? c22.panel2 : c22.panel, i === 3 ? c22.orange : c22.amber, 2))
    const lines = nodes[i]!
    for (let k = 0; k < lines.length; k++) {
      parts.push(cell2BTxt(380, ys[i]! + 22 + k * 20, lines[k]!, 11.5, i === 2 ? c22.red : c22.ink, 'middle'))
    }
    if (i < 3) parts.push(cell2BArrow(380, ys[i]! + hts[i]! + 2, 380, ys[i + 1]! - 2, c22.amber, 2.2))
  }
  parts.push(cell2BTxt(380, 388, 'the Gram+ path: the same four steps, but the thick wall keeps the complex — purple throughout', 11.5, c22.tealInk, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the census sorter (ten genera, three verdicts)*/
/* ------------------------------------------------------------------ */
const cell2BS2 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const parts: string[] = []
  parts.push(cell2BTxt(390, 26, 'the census sorter: ten genera, three verdicts', 12.5, c22.ink, 'middle', '700'))
  /* purple bin */
  parts.push(cell2BRect(50, 52, 280, 244, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(190, 78, 'PURPLE — Gram-positive', 12.5, c22.ink, 'middle', '700'))
  const gp = ['Staphylococcus aureus', 'Streptococcus', 'Bacillus', 'Clostridium']
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRect(70, 96 + i * 46, 240, 34, c22.ink, c22.green, 1.6))
    parts.push(cell2BTxt(190, 118 + i * 46, gp[i]!, 11.5, c22.white, 'middle', '700'))
  }
  /* pink bin */
  parts.push(cell2BRect(360, 52, 220, 244, c22.panel2, c22.orange, 2))
  parts.push(cell2BTxt(470, 78, 'PINK — Gram-negative', 12.5, c22.ink, 'middle', '700'))
  const gn = ['E. coli', 'Salmonella', 'Neisseria', 'Vibrio', 'Pseudomonas']
  for (let i = 0; i < 5; i++) {
    parts.push(cell2BRect(375, 94 + i * 38, 190, 30, c22.orange, c22.red, 1.4))
    parts.push(cell2BTxt(470, 114 + i * 38, gn[i]!, 11.5, c22.white, 'middle', '700'))
  }
  /* neither bin */
  parts.push(cell2BRect(610, 52, 130, 244, c22.paper, c22.red, 2))
  parts.push(cell2BTxt(675, 78, 'NEITHER', 12.5, c22.red, 'middle', '700'))
  parts.push(cell2BRect(628, 108, 94, 52, c22.paper, c22.red, 1.8))
  parts.push(cell2BTxt(675, 130, 'mycoplasma', 11.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(675, 150, '100 nm, no wall', 11, c22.tealInk, 'middle'))
  parts.push(cell2BTxt(675, 190, 'no wall,', 11, c22.tealInk, 'middle'))
  parts.push(cell2BTxt(675, 208, 'no verdict', 11, c22.tealInk, 'middle'))
  parts.push(cell2BTxt(390, 322, 'the wall decides: thick PG holds, thin PG leaks, no PG cannot', 11.5, c22.tealInk, 'middle', '700'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the edge ratio at a glance                    */
/* ------------------------------------------------------------------ */
const cell2BS3 = (o: { aria: string }): string => {
  const W = 760, H = 300
  const parts: string[] = []
  parts.push(cell2BTxt(380, 26, 'the edge ratio at a glance: 20 nm against 7 nm', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(80, 70, 'Gram+ floor: 20 nm', 11.5, c22.ink, 'start', '700'))
  parts.push(cell2BBlock(80, 80, 200, 44, c22.panel2, c22.green, 2))
  parts.push(cell2BTxt(80, 170, 'Gram- ceiling: 7 nm', 11.5, c22.ink, 'start', '700'))
  parts.push(cell2BBlock(80, 180, 70, 44, c22.green, c22.green, 2))
  parts.push(cell2BRect(420, 110, 280, 66, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(560, 142, '20/7 \u2248 2.9', 14, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(560, 164, 'the honest edge comparison', 11, c22.ink, 'middle'))
  parts.push(cell2BTxt(380, 264, 'the exam question is the EDGES: the thinnest Gram+ wall is still about 2.9 times the thickest Gram- PG', 11.5, c22.tealInk, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonCell202: Lesson = {
  id: 'cell-the-wall-and-the-gram-stain',
  number: '2.2',
  title: 'The Wall and the Gram Stain',
  concepts: [
    'cell envelope',
    'peptidoglycan',
    'N-acetylmuramic acid',
    'Gram stain',
    'teichoic acid',
    'outer membrane',
    'lipopolysaccharide',
    'periplasm',
  ],
  objectives: [
    'Recite the three-part envelope ladder — glycocalyx, cell wall, plasma membrane — and say what each layer contributes',
    'Derive the peptidoglycan craft from its parts: NAG and NAM in beta-1,4 bonds, the NAM tetrapeptide stem, the two cross-link modes, and the two knives that cut them',
    'Contrast the Gram-positive and Gram-negative envelopes numerically — 20\u201380 nm against 2\u20137 nm, the 2.9-fold edge ratio, the 12\u201315 nm periplasm — and draw both to one scale',
    'Run the four-step Gram stain in order and derive the purple/pink verdict from the wall chemistry of each envelope',
    'Sort the exam\u2019s ten named genera by wall type and explain why mycoplasma stains neither',
    'Connect the wall\u2019s chemistry to the antibiotic register: why penicillin prefers the Gram+ target and what the outer membrane shields',
  ],
  prerequisites: ['cell-the-nucleoid-and-the-ribosomes'],
  sources: ['gram-1884-farbung', 'ncert-11-cell-unit-of-life', 'brock-biology-microorganisms'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 2.1 priced the inside of the prokaryotic cell: a nucleoid folding 1.58 mm of DNA into a body half a micrometre wide, and twenty thousand ribosomes building proteins in the crowded cytoplasm. But an inside is only possible if there is an outside — a boundary that holds the contents together against their own chemical hunger to disperse, and against a world full of things that would eat them. This lesson prices that boundary. It is the chapter\u2019s second seat, added because the wall-and-peptidoglycan craft and the physician\u2019s oldest quick test built upon it deserve a room of their own. By the end you will know the three layers every bacterial envelope is arranged in, the one molecule that makes the wall a wall, the two walls a laboratory can tell apart in four reagents and two minutes, and why a test devised in 1884 still opens every microbiology report on earth.',
    },
    {
      kind: 'para',
      text: 'The plan of the lesson follows the ladder the boundary itself climbs: outermost first, innermost last. We name the three-part envelope; we give the plasma membrane its brief due (its transport census belongs to chapter 3, and we will not poach it); we spend the heart of the lesson on the peptidoglycan craft — the alternating sugars, the tetrapeptide stem, the cross-links, and the two knives that cut them; we set the two great envelope plans, Gram-positive and Gram-negative, side by side at one scale; and we derive the Gram stain itself, step by ordered step, as a piece of applied wall chemistry. Three worked illustrations, a self-check quiz and fifteen graded exercises carry the numbers home.',
    },

    /* ================================================================ */
    /* 1. the envelope and the ladder                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'The Envelope and the Ladder' },
    {
      kind: 'para',
      text: 'Ask what separates a bacterium\u2019s cytoplasm from the world, and the honest answer is not one structure but a layered coat — biologists call the whole array the CELL ENVELOPE. Prokaryotic cells, unlike the eukaryotic cells of chapter 1\u2019s size register, live dangerously: many of them inhabit environments whose osmotic pressure would swell and burst a bare membrane. Their answer is armour in layers, and the layers are not interchangeable — each has a distinct chemistry and a distinct job. NCERT states the arrangement as a ladder, and the ladder is worth memorising in its exact order because everything else in this lesson hangs from it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cell envelope — the three-part ladder',
      text: 'A cell envelope is said to be the complete boundary array of a prokaryotic cell, arranged in three parts from outside in: the GLYCOCALYX (the outermost coat of sugars and sugar-bearing polymers, organized as a capsule or loose as a slime layer), then the CELL WALL (the rigid peptidoglycan layer that holds the cell\u2019s shape and resists turgor pressure), then the PLASMA MEMBRANE (the innermost, selectively permeable barrier that actually encloses the living contents). Thus, going inward: glycocalyx \u2192 cell wall \u2192 plasma membrane. The order matters: every question that says \u201coutermost\u201d or \u201cinnermost\u201d is grading the ladder, not the list.',
    },
    {
      kind: 'para',
      text: 'Read the ladder from the top and each rung answers the question the one below it cannot. The glycocalyx is the cell\u2019s interface with the world — sticky, protective, and (as lesson 2.3 will price in detail) the material of capsules and biofilms. The wall is the cell\u2019s skeleton — a single enormous molecule of peptidoglycan, one bag-shaped macromolecule enclosing the whole cell, rigid enough to hold a rod a rod and a coccus a coccus. The membrane is the cell\u2019s customs officer — everything entering or leaving the cytoplasm is admitted or refused at that bilayer, by the transport machinery chapter 3 catalogues. Three layers, three jobs: interface, skeleton, gate.',
    },
    {
      kind: 'para',
      text: 'One honesty note before we climb down the ladder: not every bacterium wears all three layers with equal pride. The glycocalyx may be a thick capsule, a wispy slime, or practically absent. The wall — as we will meet again in the mycoplasma paragraphs below — may be missing entirely, the only prokaryotes that dare to live without one. The plasma membrane, by contrast, is non-negotiable: no membrane, no cell. The ladder is the full plan, not a uniform; and it is precisely the variation in the wall rung that the second half of this lesson turns into the fastest diagnostic test in medicine.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'cell envelope', def: 'The complete boundary array of a prokaryotic cell: glycocalyx, cell wall and plasma membrane, named outermost to innermost in that ladder order.' },
        { term: 'glycocalyx', def: 'The outermost envelope layer, a coat of sugars and sugar-bearing polymers; organized and firmly attached it is a capsule, loose and unorganized it is a slime layer (its appendage-side story is lesson 2.3\u2019s).' },
        { term: 'cell wall', def: 'The rigid middle rung of the ladder: a layer of peptidoglycan that holds the cell\u2019s shape and resists turgor pressure; the rung whose chemistry the Gram stain reads.' },
        { term: 'plasma membrane', def: 'The innermost rung: the selectively permeable phospholipid bilayer enclosing the cytoplasm; the gate all transport must pass.' },
      ],
    },

    /* ================================================================ */
    /* 2. the membrane's line                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Membrane\u2019s Line' },
    {
      kind: 'para',
      text: 'The innermost rung deserves one honest paragraph and no more, because its deep census is owned elsewhere. The plasma membrane is the selective barrier: a phospholipid bilayer studded with proteins that decides, molecule by molecule, what may enter and leave the cytoplasm. It is the boundary the wall was built to protect, and the boundary whose integrity the wall\u2019s failure would compromise — burst the membrane and the most magnificent peptidoglycan sacculus in biology encloses nothing but spilled cytoplasm.',
    },
    {
      kind: 'para',
      text: 'But the how of that selectivity — diffusion, osmosis, facilitated transport, active pumps, the whole energetics of moving things against gradients — is the subject of chapter 3, Membranes and Transport, and this book does not duplicate its own chapters. Here we take the membrane\u2019s line as given: it holds the contents, it defines the inside, and the two layers above it exist because the membrane alone is too soft and too vulnerable to face the world unarmoured. With the ladder\u2019s bottom rung dispatched, we climb to the rung this lesson exists for.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the wall sits where it sits',
      text: 'The ladder\u2019s order is not taxonomy for its own sake — it is a load path. Turgor pressure pushes from inside, so the layer that resists it (the wall) must sit between the pressure and the world; the layer that does the world\u2019s interfacing (the glycocalyx) sits outermost because its jobs — attachment, invisibility to immune patrol — happen at the surface. Structure follows force: read any envelope diagram from the inside out and ask which layer is answering which physical demand, and the ladder explains itself.',
    },

    /* ================================================================ */
    /* 3. the peptidoglycan craft                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The Peptidoglycan Craft' },
    {
      kind: 'para',
      text: 'The wall rung of the ladder is not a pile of bricks; it is one molecule, and the molecule has a name worth learning exactly: PEPTIDOGLYCAN, sometimes called murein. The name is a compressed recipe — peptido- for the short peptide chains that decorate it, -glycan for the sugar backbone they hang from — and the recipe has three moves, which we will take in order. Move one: build a backbone of two alternating sugars. Move two: hang a four-residue stem from every second sugar. Move three: tie the stems together, wall to wall, until the whole cell is wrapped in one continuous, load-bearing sheet. Figure 1 draws all three moves; the derivation below walks them as an argument.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Peptidoglycan, stated formally',
      text: 'A peptidoglycan is said to be a polymer whose backbone alternates two modified sugars — N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) — joined by beta-1,4 glycosidic bonds, with a tetrapeptide stem of four amino acids (L-alanine, D-glutamate, meso-diaminopimelic acid, D-alanine) attached to each N-acetylmuramic acid, and neighbouring stems cross-linked (directly in Gram-negative walls, through a pentaglycine bridge in many Gram-positive walls) so that the whole layer functions as one continuous macromolecule — the sacculus — that holds the cell\u2019s shape against its own turgor pressure.',
    },
    {
      kind: 'para',
      text: 'Move one, the backbone. The two sugars are close cousins: N-acetylglucosamine (NAG) is the same sugar that builds chitin in insect shells and fungal walls, and N-acetylmuramic acid (NAM) is NAG carrying one extra lactic-acid side chain — the handle the peptide stem will grip. They alternate strictly, NAG then NAM then NAG then NAM, and each join between them is a beta-1,4 glycosidic bond: the number counts the carbons linked (carbon 1 of one sugar to carbon 4 of the next), and the word beta fixes the geometry of the link. That single fact — the bond is beta-1,4 — is about to become the most examinable sentence in this lesson, because one of biology\u2019s most famous enzymes cuts exactly there.',
    },
    {
      kind: 'para',
      text: 'Move two, the stem. Every NAM in the backbone carries a tetrapeptide: four amino-acid residues in a fixed order, L-alanine, then D-glutamate, then meso-diaminopimelic acid (meso-DAP), then D-alanine. Read that order twice, because two things about it are quietly extraordinary. First, the mirror trick: your proteins are built almost entirely of L-handed amino acids, but positions two and four of the stem are D-handed — and meso-DAP is a symmetric amino acid carrying both hands at once. A wall built of D-residues is a wall most proteases cannot digest, an armour of mirror-reversed chemistry. Second, the order is invariant: it is the same four residues in the same sequence from E. coli to Bacillus, which is why examination lists print it as one token, L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala, and expect it back verbatim.',
    },
    {
      kind: 'para',
      text: 'Move three, the cross-links — and here the two great wall plans part company. The stem of one chain must be tied to the stem of a neighbouring chain, and the tie can be a direct amide bond from the D-alanine of one stem to the meso-DAP of the next — the Gram-negative style, no intermediates, as economical as a weld. Or it can run through a BRIDGE: in Staphylococcus aureus and its Gram-positive relatives, five glycine residues — the pentaglycine bridge — span from one stem\u2019s D-alanine to the next stem\u2019s meso-DAP, a rope bridge where the Gram-negative plan has a weld. Five glycines against zero: the bridge adds five residues to every link, and it is one of the census facts the comparative table below will price.',
    },
    {
      kind: 'derivation',
      title: 'The spine derivation: from two sugars to one sacculus',
      statement: 'Build the wall\u2019s logic from its three moves and show why each knife lands where it lands: what exactly does lysozyme cut, what exactly does penicillin block, and why does blocking either one collapse the wall?',
      steps: [
        {
          label: 'Move one — the backbone is a copolymer',
          formula: '\\text{backbone} = [\\text{NAG} - \\text{NAM}]_{n} \\text{ in beta-1,4 bonds}',
          explanation: 'Two sugars alternate and the join is always the beta-1,4 glycosidic bond. One bond type, repeated billions of times, is the wall\u2019s seam — and a seam of one bond type is a seam one enzyme can attack everywhere at once.',
        },
        {
          label: 'Move two — the stem rides on NAM',
          formula: '\\text{stem(NAM)} = \\text{L-Ala} - \\text{D-Glu} - \\text{meso-DAP} - \\text{D-Ala}',
          explanation: 'Four residues, fixed order, hung on every N-acetylmuramic acid. NAG carries no stem; the stem\u2019s handle is NAM\u2019s lactic-acid side chain. Two of the four seats are D-handed and the third is meso — mirror chemistry the cell\u2019s enemies rarely digest.',
        },
        {
          label: 'Move three — the links: weld versus bridge',
          formula: 'n_{\\text{link}}^{-} = 4 \\text{ residues, 0 bridge} \\qquad n_{\\text{link}}^{+} = 4 + 5 = 9 \\text{ with gly5}',
          explanation: 'Gram-negative walls tie stem to stem directly — four residues per stem, no intermediates. Many Gram-positive walls insert the pentaglycine bridge, so sugar-to-sugar the linkage carries 4 + 5 = 9 peptide residues. Same craft, different span.',
        },
        {
          label: 'Knife one — lysozyme cuts the backbone',
          formula: '\\text{lysozyme} + \\text{beta-1,4} \\longrightarrow \\text{hydrolysis (1922)}',
          explanation: 'Lysozyme hydrolyses the beta-1,4 bond between NAG and NAM — the backbone seam itself. With the seam cut, long strands fall to fragments; the wall thins to the point of rupture. Fleming discovered this enzyme in 1922, six years before penicillin.',
        },
        {
          label: 'Knife two — penicillin blocks the seal',
          formula: '\\text{penicillin} \u27f5 \\text{transpeptidation (1928)}',
          explanation: 'Penicillin does not cut anything: it masquerades as the D-alanyl-D-alanine end of the stem and jams the transpeptidase that would seal the cross-link. The strands are made and carried to the wall, but never tied in — a wall assembled from untied yarn.',
        },
        {
          label: 'The common collapse',
          formula: '\\text{seam cut} \\;\\text{or}\\; \\text{seal blocked} \\Longrightarrow \\text{sacculus fails} \\Longrightarrow \\text{cell lyses}',
          explanation: 'Either knife ends the same way: a sacculus that cannot hold turgor pressure bursts, and the cell lyses. The two attacks are chemically unrelated and mechanically identical — which is why the wall, once targeted, is a target from every direction.',
        },
      ],
      result: 'One backbone of alternating NAG and NAM in beta-1,4 bonds; one stem of four residues on every NAM; two ways to tie stems (direct, or through the five-glycine bridge); two knives that cut the craft — lysozyme at the seam (1922), penicillin at the seal (1928) — and either kill by the same collapse: the sacculus fails and the cell lyses.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the peptidoglycan craft: the alternating NAG/NAM backbone joined by beta-1,4 bonds; each NAM carries the tetrapeptide stem L-Ala–D-Glu–meso-DAP–D-Ala; the pentaglycine bridge (five glycines, gly5) ties stem to stem. The red cross marks lysozyme\u2019s cut in the beta-1,4 seam (Fleming, 1922); the orange cross marks the transpeptidation seal penicillin blocks (1928).',
      svg: cell2BFig1({ aria: 'A peptidoglycan diagram: seven alternating NAG and NAM sugar boxes joined by beta-1-4 bonds, two tetrapeptide stems hanging from NAM boxes with residues L-Ala, D-Glu, meso-DAP and D-Ala, a five-glycine pentaglycine bridge tying stem to stem, lysozyme scissors cutting one backbone bond, and penicillin blocking the cross-link seal, with side panels listing the two knives, the two cross-link styles and why the wall matters.' }),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Fleming\u2019s first gift: lysozyme, 1922 — before penicillin, 1928',
      text: 'The popular register says Fleming discovered penicillin and stopped. The honest register gives him two discoveries, in order: in 1922 he noticed that his own nasal mucus, dropped into a bacterial suspension, cleared it — the enzyme lysozyme, which cuts the beta-1,4 backbone of peptidoglycan, was the first natural antibiotic ever described; in 1928, six years later, the famous contaminant mould on his staphylococcal plate yielded penicillin, which blocks the cross-linking seal instead. One man, one wall, two knives at two different joints — and the wall\u2019s chemistry was famous a full six years before the drug that made it a household story.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The bond-count trap',
      text: 'Two misconceptions die here. First: the backbone bond is beta-1,4 — the beta geometry and the 1,4 carbons both matter; an answer that drops either half is marked wrong. Second: lysozyme cuts the SUGAR bond, penicillin blocks the PEPTIDE seal — the two knives do not attack the same joint, and an explanation that has penicillin \u201ccutting the backbone\u201d has confused the enzyme with the antibiotic and the cut with the block. Examiners set this pair precisely because the two names sound like twins; the mechanisms are strangers.',
    },

    /* ================================================================ */
    /* 4. two walls: Gram-positive against Gram-negative                 */
    /* ================================================================ */
    { kind: 'heading', text: 'Two Walls: Gram-positive against Gram-negative' },
    {
      kind: 'para',
      text: 'Once the craft is known, the great envelope plans can be compared like engineering blueprints, because both are built from the same peptidoglycan — what differs is how much of it, and what else is stacked around it. The two plans carry the names of the test that distinguishes them: GRAM-POSITIVE and GRAM-NEGATIVE, after the purple and pink outcomes of Hans Christian Gram\u2019s 1884 stain that section 5 derives. But the stain merely reads a difference that is already there in the wall\u2019s architecture — so we price the architecture first, with numbers, and let the stain explain itself afterwards.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Gram-positive envelope',
      text: 'A Gram-positive envelope is said to be one whose wall is a THICK layer of peptidoglycan, 20\u201380 nm deep — as little as twenty and as much as eighty nanometres of the craft, with no layer outside it but the optional glycocalyx. Anchored in that thickness are TEICHOIC ACIDS (and their membrane-anchored cousins, LIPOSTEICHOIC ACIDS): phosphate-bearing polymers that thread the wall, carry charge, and hand the Gram-positive envelope its surface identity. There is no outer membrane, no lipopolysaccharide, and no periplasmic gap of the Gram-negative kind: the sacculus lies bare against the world, thick enough to be its own armour.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Gram-negative envelope',
      text: 'A Gram-negative envelope is said to be one whose peptidoglycan is a THIN layer, only 2\u20137 nm deep, wrapped inside a second membrane: the OUTER MEMBRANE, a bilayer whose outer leaflet carries LIPOPOLYSACCHARIDE (LPS) — the three-part molecule of lipid A (the endotoxin), core polysaccharide, and O antigen — and whose protein barrel PORINS admit small solutes. Between the outer membrane and the thin wall lies the PERIPLASM, a 12\u201315 nm gap that is a genuine compartment: enzymes, binding proteins and the cell\u2019s quality-control bench for wall assembly all work there. The plan is armour of two membranes with the wall as the thin, inner scaffold.',
    },
    {
      kind: 'para',
      text: 'Set the two blueprints on one scale and the numbers do the arguing. The thickest Gram-negative peptidoglycan is 7 nm; the thinnest Gram-positive wall is 20 nm; even at the honest edges, then, the Gram-positive wall out-thickens its rival by $20/7 \\approx 2.9$ times — call it about threefold, and never less. At the midpoints the gap is steeper still: 50 nm against 4.5, roughly elevenfold. At the wild extremes, 80 against 2, fortyfold. Figure 2 draws both envelopes as cross-sections at one scale (1 nm = 2.6 px) and Figure 4 lays both ranges on one axis; the ledger is one of those facts the eye, once shown, never un-sees.',
    },
    { kind: 'figure', caption: 'Figure 2 — the two envelopes drawn to one scale (1 nm = 2.6 px): the Gram-positive wall a thick bare sacculus of 20–80 nm peptidoglycan threaded with teichoic and lipoteichoic acids; the Gram-negative plan a thin 2–7 nm wall inside an outer membrane carrying LPS (lipid A + core + O antigen) and porins, with the 12–15 nm periplasm between. One scale, two philosophies: thickness versus shelter.', svg: cell2BFig2({ aria: 'Two envelope cross-sections at one scale. Gram-positive: teichoic acids in a thick peptidoglycan band of 20 to 80 nanometres over the plasma membrane, verdict holds the stain purple. Gram-negative: lipopolysaccharide hairs and porins on an outer membrane, a periplasm of 12 to 15 nanometres, a thin peptidoglycan band of 2 to 7 nanometres, then the plasma membrane, verdict loses the complex pink.' }) },
    {
      kind: 'table',
      caption: 'The chapter\u2019s shared table — the two envelope plans, priced. Every row is an exam question; every number is engine-pinned.',
      head: ['Feature', 'Gram-positive', 'Gram-negative'],
      rows: [
        ['Peptidoglycan thickness', '20\u201380 nm (thick)', '2\u20137 nm (thin)'],
        ['Teichoic / lipoteichoic acids', 'present, threaded through the wall', 'absent'],
        ['Outer membrane', 'absent', 'present — the second bilayer'],
        ['Lipopolysaccharide (LPS)', 'absent', 'present: lipid A + core + O antigen'],
        ['Porins', 'not applicable', 'barrel channels of the outer membrane'],
        ['Periplasmic gap', 'absent as a distinct space', '12\u201315 nm, a working compartment'],
        ['Cross-link style', 'through the pentaglycine bridge', 'direct: meso-DAP to D-Ala'],
        ['Named examples', 'Staphylococcus aureus, Streptococcus, Bacillus, Clostridium', 'E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The thickness ledger: what the four edges honestly imply',
      statement: 'Given the pinned ranges — Gram-positive wall 20\u201380 nm, Gram-negative peptidoglycan 2\u20137 nm — derive every comparison the prose and the exercises will print, and mark which comparisons are honest and which are inflations.',
      steps: [
        {
          label: 'The edge ratio, the exam\u2019s favourite',
          formula: '\\frac{20}{7} = 2.857\\ldots \\approx 2.9',
          explanation: 'Thinnest Gram-positive wall against thickest Gram-negative peptidoglycan: 20/7 = 2.857, printed honestly as about 2.9 times. This is the comparison to quote when asked how much thicker a Gram-positive wall is — it compares like with like at the least flattering edges.',
        },
        {
          label: 'The midpoint ratio, the quieter fact',
          formula: '\\frac{50}{4.5} = 11.1\\ldots \\; (\\text{about } 11)',
          explanation: 'Midpoints — 50 nm against 4.5 — make the Gram-positive wall about eleven times thicker. A fair number, but it compares averages rather than guaranteed edges; quote it as the midpoint contrast, never as the headline.',
        },
        {
          label: 'The extreme ratio, the honest inflation',
          formula: '\\frac{80}{2} = 40',
          explanation: 'Widest Gram-positive wall against thinnest Gram-negative wall: fortyfold. True as arithmetic, but it compares each range\u2019s own extremes — a difference of differences. It belongs in exercises as a check of range arithmetic, not in a verdict.',
        },
        {
          label: 'The spans, for scale-setting',
          formula: '80 - 20 = 60, \\quad 7 - 2 = 5, \\quad \\frac{60}{5} = 12',
          explanation: 'The Gram-positive range spans 60 nm, the Gram-negative 5 nm — a twelvefold difference in spread. The Gram-positive wall is not only thicker; its thickness varies twelve times more, because its wall is the variable layer of its plan.',
        },
        {
          label: 'The periplasm against the thin wall',
          formula: '\\frac{13.5}{4.5} = 3',
          explanation: 'The periplasm\u2019s midpoint (13.5 nm) is three times the thin Gram-negative wall\u2019s own midpoint (4.5 nm): the gap is wider than the wall it wraps. The Gram-negative plan spends its envelope budget on space and shelter, not on wall.',
        },
      ],
      result: 'Edge ratio 20/7 = 2.857 ≈ 2.9; midpoints 50 vs 4.5 ≈ 11; extremes 80/2 = 40; spans 60 vs 5, ratio 12; periplasm midpoint 13.5 nm, three times the thin wall\u2019s 4.5 nm. Quote the edge ratio as the headline and let the rest set the scale.',
    },
    { kind: 'figure', caption: 'Figure 4 — the thickness ledger: both peptidoglycan ranges laid on one nanometre axis (Gram+ 20–80 nm, Gram- 2–7 nm), with the ratio chips that carry the comparisons — floor over ceiling 20/7 ≈ 2.9, extremes 80/2 = 40, midpoints 50 vs 4.5 about 11.', svg: cell2BFig4({ aria: 'A thickness ledger on one horizontal nanometre axis: a wide bar for the Gram-positive wall range from 20 to 80 nanometres and a tiny bar for the Gram-negative range from 2 to 7 nanometres, drop lines to the axis, and three chips reading floor versus ceiling 20 over 7 is about 2.9, extremes 80 over 2 is 40, and midpoints 50 versus 4.5 about 11 times.' }) },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two philosophies of armour',
      text: 'The ledger is a design choice, not an accident. The Gram-positive plan bets everything on thickness: one deep sacculus, no second membrane, nothing to decoy the stain or the antibiotic — simple, robust, and exposed. The Gram-negative plan bets on shelter: a wafer of wall inside a second membrane whose LPS outer leaflet and porin gatekeepers control what even reaches the wall. Thickness is honest and vulnerable; shelter is subtle and expensive. Every clinical and staining difference in the rest of this lesson is downstream of that one architectural bet.',
    },

    /* ================================================================ */
    /* 5. the gram stain                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Gram Stain, 1884' },
    {
      kind: 'para',
      text: 'In 1884, a Danish physician named Hans Christian Gram was working on a modest problem — telling pneumococci apart from kidney-cell nuclei in tissue sections — and published the fix that outlived every instrument of his century. His stain is still, one hundred and forty years later, the first test reported on any unknown bacterium: cheap, four reagents, two minutes, and it splits the bacterial world into two halves along the very wall architecture we just priced. The protocol is four steps, and the ORDER is not a convention but the mechanism itself — each step prepares what the next one tests.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The 1884 register',
      text: 'Hans Christian Gram published his staining method in 1884 in a paper on pneumococci in lung tissue — and famously noticed that some bacteria kept his purple while others lost it, without grasping that he had found a universal division of the bacterial world. The classification it carried took its name from him: Gram-positive (retains the purple) and Gram-negative (loses it, taking the counterstain instead). A diagnostic that began as an artifact of tissue staining became the first fork in every identification key ever written since.',
    },
    {
      kind: 'para',
      text: 'Run the protocol as the four-step derivation it is — the same smear carried through four reagents:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Crystal violet — the primary stain. Every cell in the smear goes purple; the dye enters and binds whatever it meets. Nothing has been decided; this step only arms both walls with the same charge.',
        'Gram\u2019s iodine — the mordant. Iodine is the fixative that makes the decision possible: it enters the cells and grows the CRYSTAL-VIOLET\u2013IODINE COMPLEX, a larger, less soluble assembly trapped inside the wall. Both wall types now hold the complex — but with very different grips on it, and the next step is the grip test.',
        'The decolorizer — alcohol or acetone, the step the exam watches. It dehydrates and dissolves lipids as it washes. In the Gram-negative cell it dissolves the outer membrane and the thin 2\u20137 nm wall cannot hold the complex: purple leaks out. In the Gram-positive cell the thick wall dehydrates, its pores constrict, and the complex is locked inside. This is the verdict step — the pink/purple fate is sealed here, not at the last step.',
        'Safranin — the counterstain. It recolors only what lost the complex: the emptied Gram-negative cell goes pink. The Gram-positive cell, still saturated with the complex, ignores it and stays purple. Read the smear: purple is Gram-positive, pink is Gram-negative.',
      ],
    },
    { kind: 'figure', caption: 'Figure 3 — the four-step stain strip: the same smear through crystal violet, Gram\u2019s iodine, the decolorizer and safranin, with the Gram-positive row holding the complex throughout and the Gram-negative row losing it at step 3. Palette note: the purple is drawn as deep green ink and the pink as vivid orange — warm-palette stand-ins, not the true stain colours; the chemistry, not the hue, carries the lesson.', svg: cell2BFig3({ aria: 'The Gram stain as a four column strip: crystal violet, Gram iodine, the decolorizer and safranin, each column showing a Gram-positive smear cell and a Gram-negative smear cell, with the Gram-negative cell washed pale at the decolorizer step and recolored pink by safranin while the Gram-positive cell stays purple, plus two summary bands explaining why each wall holds or loses the crystal violet iodine complex and a note that the purple and pink are warm-palette stand-ins.' }) },
    {
      kind: 'para',
      text: 'Notice what the four steps have really done: they turned wall thickness into a visible binary. The stain does not measure nanometres; it asks one question — does your wall grip the crystal-violet\u2013iodine complex through a lipid-dissolving wash? — and thickness is the only honest answer. The 20\u201380 nm wall grips; the 2\u20137 nm wall does not, and it cannot even rely on its outer membrane, which the decolorizer has just dissolved. The test survived 140 years because it reads the one architectural difference its reagents can actually reach.',
    },
    {
      kind: 'table',
      caption: 'The four steps, priced: reagent, role, and what each does to each wall type.',
      head: ['Step', 'Reagent', 'Role', 'In the Gram+ cell', 'In the Gram- cell'],
      rows: [
        ['1', 'crystal violet', 'primary stain', 'enters and stains', 'enters and stains'],
        ['2', 'Gram\u2019s iodine', 'mordant', 'complex grows, held', 'complex grows, held'],
        ['3', 'alcohol / acetone', 'decolorizer', 'wall dehydrates, complex locked in', 'outer membrane dissolves, complex leaks'],
        ['4', 'safranin', 'counterstain', 'ignored — stays purple', 'taken — goes pink'],
      ],
    },
    {
      kind: 'para',
      text: 'And the census the exam loves — the named genera on each side of the fork. Gram-positive purple: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium. Gram-negative pink: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. With the two exceptions that prove the rule — mycoplasma has no wall at all and therefore stains neither, the 100-nm cell of chapter 1\u2019s size register — ten named genera carry this table through every medical entrance paper in the world.',
    },
    {
      kind: 'table',
      caption: 'The examples census — the exam\u2019s favourite table. Four purple, five pink, one that stains neither.',
      head: ['Verdict', 'Genus', 'Why it sits there'],
      rows: [
        ['purple (Gram+)', 'Staphylococcus aureus', 'thick bare sacculus; the classic cluster-forming coccus'],
        ['purple (Gram+)', 'Streptococcus', 'thick sacculus; chains of cocci'],
        ['purple (Gram+)', 'Bacillus', 'thick sacculus; the rod that also makes endospores (lesson 2.4)'],
        ['purple (Gram+)', 'Clostridium', 'thick sacculus; the anaerobic sporing rod'],
        ['pink (Gram-)', 'E. coli', 'thin wall plus outer membrane; the geneticist\u2019s workhorse'],
        ['pink (Gram-)', 'Salmonella', 'thin wall plus outer membrane; the enteric pathogen'],
        ['pink (Gram-)', 'Neisseria', 'thin wall plus outer membrane; the coffee-bean diplococcus'],
        ['pink (Gram-)', 'Vibrio', 'thin wall plus outer membrane; the comma-shaped rod'],
        ['pink (Gram-)', 'Pseudomonas', 'thin wall plus outer membrane; the porin-rich opportunist'],
        ['neither', 'mycoplasma', 'no peptidoglycan wall at all — nothing traps the complex (the 100-nm cell of ch.1)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two traps around the census',
      text: 'First trap: mycoplasma is not \u201cGram-negative\u201d. It has NO peptidoglycan wall — the crystal-violet\u2013iodine complex has nothing to trap it and safranin finds no layer to grip — so it stains NEITHER, and writing it into the pink column loses the mark. Second trap: the verdict step is the DECOLORIZER, not safranin. Safranin only reports what step 3 decided; a smear\u2019s fate is sealed the moment the alcohol wash runs. Examiners phrase questions around both traps, and both die the moment the mechanism, not the colour list, is what you memorised.',
    },

    /* ================================================================ */
    /* 6. why the test survived 140 years                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Why the Test Survived 140 Years' },
    {
      kind: 'para',
      text: 'Instruments from 1884 are museum pieces; the Gram stain is on today\u2019s bench. That is a strange survival for any diagnostic, and it has a reason worth stating as the lesson\u2019s central insight: the test reads the wall\u2019s CHEMISTRY, and the wall\u2019s chemistry is the quickest phenotype a physician can read. Sequencing tells you the genotype in days; serology needs reagents and cold chains; but a smear stained in two minutes tells you which of two architectures you are facing — and that single fact steers the first dose of the antibiotic while every slower method is still warming up. The test survived because it sits first in the decision path, not because it sits deepest.',
    },
    {
      kind: 'para',
      text: 'The antibiotic register rides one paragraph deep — enough to see why the wall\u2019s plan matters clinically, and no deeper, because clinical consequences belong to their owning books. Penicillin blocks the transpeptidation seal (section 3), and it prefers the Gram-positive target: the Gram+ sacculus lies bare against the drug, a 20\u201380 nm thickness of untieable seams to jam. The Gram-negative cell is harder to reach for the same structural reason it is hard to decolorize gently — the outer membrane stands in front of the thin wall, and even what passes the porins meets a periplasm of defensive enzymes. And the wall-less mycoplasma turns the logic to its limit case: with no peptidoglycan there is no transpeptidation to block, so penicillin has no target at all. Three envelopes, three antibiotic fortunes, all read off the same ladder.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The test\u2019s deepest trick: it makes thickness binary',
      text: 'A microscope can measure a wall\u2019s thickness only with calibration and patience; the Gram stain converts that continuous 2\u201380 nm register into a single glanceable binary — holds the complex or does not. It is measurement by chemistry: the decolorizer is the measuring instrument, the wall is the dial, and the smear reads itself. Any diagnostic that turns a hard measurement into a colour decision survives; the Gram stain is the oldest one still working.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this lesson is examined',
      text: 'NEET Unit I (Cell: the unit of life) prices the three-part envelope as a direct NCERT line — the glycocalyx \u2192 cell wall \u2192 plasma membrane ladder and the Gram+ / Gram- contrast are quotable marks. NEET PG and FMGE microbiology price the four stain steps in order, the mordant\u2019s role, the decolorizer as the verdict step, and the ten-genus census; A-Level and AP Biology ask the same mechanism as a reasoning chain; CUET biology sets the census as a matching exercise. The numbers — 20\u201380 nm, 2\u20137 nm, 12\u201315 nm, the 2.9-fold edge ratio, 1884, 1922, 1928 — are the difference between a remembered and a merely guessed answer.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'peptidoglycan', def: 'The wall polymer: alternating NAG and NAM sugars in beta-1,4 bonds, each NAM carrying the tetrapeptide stem L-Ala–D-Glu–meso-DAP–D-Ala; cross-linked into one sacculus.' },
        { term: 'N-acetylmuramic acid (NAM)', def: 'The modified sugar whose lactic-acid side chain carries the tetrapeptide stem; the other backbone sugar, N-acetylglucosamine (NAG), carries no stem.' },
        { term: 'tetrapeptide stem', def: 'The four-residue stem on each NAM — L-alanine, D-glutamate, meso-diaminopimelic acid, D-alanine — the D-handed armour that most proteases cannot digest.' },
        { term: 'sacculus', def: 'The single bag-shaped macromolecule the cross-linked peptidoglycan forms around the whole cell; the wall is one molecule, not a brick pile.' },
        { term: 'teichoic acid', def: 'A phosphate-bearing wall polymer threaded through Gram-positive peptidoglycan; the membrane-anchored variant is lipoteichoic acid. Absent from Gram-negative walls.' },
        { term: 'outer membrane', def: 'The Gram-negative second bilayer outside the thin wall; its outer leaflet carries LPS and its porins admit small solutes. Gram-positive envelopes have none.' },
        { term: 'lipopolysaccharide (LPS)', def: 'The outer membrane\u2019s three-part signature molecule: lipid A (the endotoxin), core polysaccharide, and O antigen; named for its lipid-plus-sugar construction.' },
        { term: 'porin', def: 'A barrel-shaped channel protein of the outer membrane that admits small hydrophilic solutes past the LPS leaflet — the gatekeeper the Gram+ plan never needed.' },
        { term: 'periplasm', def: 'The 12–15 nm compartment between the Gram-negative outer membrane and the thin wall: enzymes, binding proteins and wall-assembly quality control work there.' },
        { term: 'mordant', def: 'The reagent that fixes a dye by growing an insoluble complex; in the Gram protocol Gram\u2019s iodine is the mordant, building the crystal-violet–iodine complex.' },
        { term: 'Gram stain', def: 'Hans Christian Gram\u2019s 1884 four-step differential stain — crystal violet, iodine, decolorizer, safranin — that reads wall architecture as purple (Gram-positive) or pink (Gram-negative), and neither for the wall-less.' },
        { term: 'counterstain', def: 'The final stain that recolors what the primary stain lost; safranin turns the decolorized Gram-negative cell pink while the Gram+ cell stays purple.' },
        { term: 'mycoplasma', def: 'The wall-less prokaryote — the 100-nm cell of chapter 1\u2019s size register: no peptidoglycan, so the Gram stain reads neither purple nor pink, and penicillin has no target.' },
      ],
    },
    { kind: 'formula', name: 'The envelope edge ratio', latex: '\\frac{20}{7} = 2.857\\ldots \\approx 2.9', note: 'Thinnest Gram-positive wall (20 nm) over thickest Gram-negative peptidoglycan (7 nm) — the honest headline comparison.' },
    { kind: 'formula', name: 'The midpoint thickness ratio', latex: '\\frac{50}{4.5} \\approx 11.1', note: 'Midpoints of the two ranges (50 nm vs 4.5 nm) — the quieter, larger contrast; quote it as a midpoint, not a headline.' },
    { kind: 'formula', name: 'The Gram+ link span', latex: '4 + 5 = 9 \\text{ residues}', note: 'Tetrapeptide stem (4) plus pentaglycine bridge (5 glycines): the sugar-to-sugar linkage span the Gram+ plan ties, against the direct 0-bridge weld of the Gram- plan.' },

    /* ================================================================ */
    /* 7. illustrations                                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 — the thickness ledger: comparing the two walls honestly',
      steps: [
        'Sol. The pinned ranges are Gram-positive wall 20\u201380 nm and Gram-negative peptidoglycan 2\u20137 nm. The craft of this illustration is choosing which edges to compare — like with like, never unlike with unlike.',
        'Take the edge ratio first, the comparison the exam wants: thinnest Gram+ wall over thickest Gram- PG gives $20/7 = 2.857$, printed honestly as about 2.9 times — even the leanest Gram+ wall clears the fattest Gram- wall.',
        'Now the midpoints: $50/4.5 \\approx 11.1$, roughly eleven times — a fair figure that compares averages rather than guaranteed edges, so quote it as the midpoint contrast.',
        'And the extremes: $80/2 = 40$, the wild arithmetic of each range\u2019s own outer edges — true, but a difference of differences; it sets scale, it does not carry the verdict.',
        'Check the spans for completeness: $80 - 20 = 60$ nm against $7 - 2 = 5$ nm, a ratio of 12 — the Gram+ thickness is not only greater but twelve times more variable.',
        'Hence the ledger\u2019s verdict: edge ratio about 2.9 (headline), midpoint ratio about 11 (quiet), extreme ratio 40 (scale), span ratio 12 (spread) — four honest numbers, each with its exact job.',
      ],
      answer: 'Edge ratio 20/7 = 2.857 \u2248 2.9; midpoint ratio 50/4.5 \u2248 11.1; extreme ratio 80/2 = 40; spans 60 nm vs 5 nm, ratio 12.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the stain logic: tracing the complex through all four steps, both walls',
      steps: [
        'Sol. The mechanism is a chain, so walk it cell-state by cell-state: 4 steps for 2 wall types is 8 states to check, and each must follow from the one before.',
        'Step 1, crystal violet: both cells take the dye — Gram+ purple, Gram- purple. Nothing decided; both walls armed.',
        'Step 2, Gram\u2019s iodine: the mordant grows the crystal-violet\u2013iodine complex inside both cells — Gram+ still purple and now loaded; Gram- still purple and loaded. The grip, not the dye, is what differs.',
        'Step 3, the decolorizer: the lipid-dissolving wash. Gram+ — the thick wall dehydrates, pores constrict, complex locked: purple holds. Gram- — the outer membrane dissolves, the 2\u20137 nm wall cannot hold the complex: purple leaks. The verdict has fallen HERE.',
        'Step 4, safranin: the counterstain recolors the emptied Gram- cell pink; the saturated Gram+ cell ignores it and stays purple. Four steps, 8 states, one decision — sealed at step 3.',
        'Hence the chain\u2019s law: the stain decides at the decolorizer; safranin merely reports. Purple = Gram+ = the wall that gripped; pink = Gram- = the wall that could not.',
      ],
      answer: 'Both stain purple (1), both hold the complex (2), Gram+ keeps it while Gram- leaks at the decolorizer (3), safranin shows pink only where the complex was lost (4) — 8 states, 1 verdict at step 3.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the census sorter: placing ten genera with reasons',
      steps: [
        'Sol. The census has three bins and ten genera — 4 purple, 5 pink, 1 neither — and each placement needs its reason, not its colour.',
        'Bin one, purple (Gram+): Staphylococcus aureus, Streptococcus, Bacillus, Clostridium — four genera whose 20\u201380 nm bare sacculus grips the crystal-violet\u2013iodine complex through the wash. Thick wall, no outer membrane: purple.',
        'Bin two, pink (Gram-): E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas — five genera whose 2\u20137 nm wall plus outer membrane lets the decolorizer dissolve the shelter and wash the complex away. Thin wall plus OM: pink.',
        'Bin three, neither: mycoplasma — no peptidoglycan wall at all, so no trap for the complex and no layer for safranin to grip; it reads colourless on this test, the 100-nm cell of chapter 1.',
        'Check the count: 4 + 5 + 1 = 10 genera, and every placement followed from wall architecture — thickness first, shelter second, absence third.',
        'Hence the sorter\u2019s rule: ask what the wall is (thick, thin-plus-OM, or absent) and the colour follows — never the reverse.',
      ],
      answer: 'Purple: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium. Pink: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. Neither: mycoplasma — 4 + 5 + 1 = 10.',
    },

    /* ================================================================ */
    /* 8. the lesson in one frame                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson in One Frame' },
    {
      kind: 'para',
      text: 'Close the frame, because every piece of this lesson belongs to one architecture. The boundary is a three-rung ladder — glycocalyx, cell wall, plasma membrane — and the wall rung is one molecule: peptidoglycan, alternating NAG and NAM in beta-1,4 bonds, every NAM carrying the tetrapeptide stem L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala, stems tied directly (Gram-negative) or through the five-glycine bridge (Gram-positive). Two knives cut the craft — lysozyme at the backbone seam, Fleming 1922; penicillin at the transpeptidation seal, 1928 — and the two great envelope plans answer the same threat differently: Gram-positive with a 20\u201380 nm bare sacculus threaded with teichoic acids, Gram-negative with a 2\u20137 nm wall hidden inside an outer membrane of LPS (lipid A, core, O antigen) and porins, the 12\u201315 nm periplasm between. Even at the honest edges that thickness is $20/7 \\approx 2.9$ times apart. Hans Christian Gram\u2019s 1884 stain reads the difference in four ordered steps — crystal violet, iodine, decolorizer, safranin — sealing its verdict at the wash: purple for the gripping wall, pink for the leaking one, neither for the wall-less mycoplasma. Ten named genera carry the census; the antibiotic register rides the same chemistry; and 140 years on, the quickest phenotype a physician can read is still this one.',
    },

    /* ================================================================ */
    /* 9. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Wall and the Gram Stain — five quick checks',
      items: [
        {
          q: 'The backbone of peptidoglycan is a chain of two alternating sugars. What joins them, and which knife cuts that joint?',
          options: [
            'beta-1,4 glycosidic bonds join NAG to NAM — and lysozyme hydrolyses exactly that bond',
            'beta-1,6 glycosidic bonds join NAG to NAM — and lysozyme cuts those instead',
            'peptide bonds join the sugars directly — and penicillin cuts them',
            'ester bonds join NAM to NAM — and no known enzyme attacks them',
            'lipid A joins the sugars — and the decolorizer dissolves it',
          ],
          answer: 0,
          explain: 'The backbone alternates NAG and NAM joined by beta-1,4 glycosidic bonds, and lysozyme hydrolyses exactly that seam — the first option. Option B shifts the linkage to beta-1,6, a bond the wall does not use. Option C confuses the sugar backbone with the peptide stems: the sugars are never peptide-joined, and penicillin blocks, not cuts. Option D invents ester links and an unbreakable wall — the wall is famously breakable, by lysozyme itself. Option E moves lipid A from the outer membrane\u2019s LPS into the backbone, a category error: lipid A belongs to the Gram-negative envelope, not to peptidoglycan.',
        },
        {
          q: 'Even the THINNEST Gram-positive wall (~20 nm) compared with the THICKEST Gram-negative peptidoglycan (~7 nm) is thicker by about:',
          options: [
            '1 time — the two walls are effectively equal',
            '2.9 times — but only when averaged at the midpoints',
            '4 times — the top of one range over its own floor',
            '11 times — the midpoint ratio misread as the edge comparison',
            'about 2.9 times — the edge ratio 20/7 = 2.857, the honest like-with-like comparison',
          ],
          answer: 4,
          explain: 'The question fixes both edges: 20 over 7 gives 20/7 = 2.857, about 2.9 — the fifth option, and the only one that compares like with like. Option A is absurd on the ranges. Option B commits the midpoint confusion: 2.9 is the edge ratio, not an average (the midpoint ratio is 50/4.5, about 11). Option C computes 80/20 = 4, one range\u2019s top over its own floor — a real number about the wrong pair. Option D quotes the midpoint ratio where the question asks for the edges. Edge over edge: 20/7 \u2248 2.9, every time.',
        },
        {
          q: 'In the Gram protocol, which reagent is the mordant — the one that grows the crystal-violet\u2013iodine complex inside the wall?',
          options: [
            'crystal violet, the primary stain',
            'Gram\u2019s iodine — the mordant that builds the complex',
            'the alcohol/acetone decolorizer',
            'safranin, the counterstain',
            'the O antigen of the outer membrane',
          ],
          answer: 1,
          explain: 'The mordant is Gram\u2019s iodine: it enters the stained cell and grows the crystal-violet\u2013iodine complex, the assembly whose grip the decolorizer will test — the second option. Option A is the primary stain that precedes the mordant. Option C is the verdict step that dissolves and washes — the decolorizer destroys grips, it does not build them. Option D is the counterstain that only reports the verdict in pink. Option E names a sugar component of Gram-negative LPS, which plays no role in the stain\u2019s chemistry — the O antigen is on the outside of the outer membrane, and the stain reads the wall.',
        },
        {
          q: 'A smear from a boil shows Gram-positive cocci growing in clusters. Which genus from this lesson\u2019s census fits the smear?',
          options: [
            'Staphylococcus aureus — Gram-positive, purple, the cluster-forming coccus',
            'E. coli — the enteric rod',
            'Salmonella — the enteric pathogen',
            'Vibrio — the comma-shaped rod',
            'Neisseria — the coffee-bean diplococcus',
          ],
          answer: 0,
          explain: 'Three clues agree in the first option: Gram-positive (purple), coccus (round), clusters (staphylo- is Greek for grape-cluster) — Staphylococcus aureus, the boil\u2019s classic owner. Options B, C and D are all Gram-negative rods from the pink column — wrong verdict and wrong shape. Option E is at least Gram-negative cocci, but in pairs (diplococci), never clusters, and it belongs to the pink column. The census is a table of three facts at once — stain, shape, arrangement — and only one genus in it owns all three clues.',
        },
        {
          q: 'Mycoplasma — the 100-nm cell of chapter 1 — reads as NEITHER on the Gram stain because:',
          options: [
            'its outer membrane dissolves the decolorizer before it can act',
            'its LPS blocks the iodine from entering',
            'it is too small for the dye molecules to fit inside',
            'it has no peptidoglycan wall — nothing traps the crystal-violet\u2013iodine complex, and safranin finds no thick layer to hold',
            'it carries teichoic acids that repel both dyes',
          ],
          answer: 3,
          explain: 'The stain is a wall test, and mycoplasma has no wall: no peptidoglycan means no trap for the crystal-violet\u2013iodine complex at the decolorizer and no thickness for safranin to read — the fourth option. Option A invents a dissolving membrane: mycoplasma has a plasma membrane only, and the decolorizer simply finds nothing to act on. Option B imports LPS, a Gram-negative outer-membrane molecule the wall-less cell does not carry. Option C is a size argument that fails on the facts — the 100 nm cell is larger than the dye complexes that stain much smaller viruses\u2019 hosts. Option D is the answer; option E hands it teichoic acids, which are wall polymers — and there is no wall.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises                                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The Wall and the Gram Stain — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The ladder audit. Name the three parts of the prokaryotic cell envelope in the pinned order, outermost to innermost, and give one sentence on the job each rung does.',
              solution: [
                'Sol. Walk the ladder exactly as NCERT pins it, outermost first, and attach one job per rung.',
                'Rung one, outermost: the glycocalyx — the sugar coat that interfaces with the world (capsule or slime, lesson 2.3\u2019s census).',
                'Rung two: the cell wall — the peptidoglycan skeleton that holds shape and resists turgor pressure.',
                'Rung three, innermost: the plasma membrane — the selectively permeable bilayer that encloses the living contents.',
                'Hence the ladder: glycocalyx \u2192 cell wall \u2192 plasma membrane — interface, skeleton, gate, in that order.',
              ],
              answer: 'glycocalyx (outermost) \u2192 cell wall \u2192 plasma membrane (innermost): interface, skeleton, gate.',
            },
            {
              q: 'The first thickness question. The thinnest Gram-positive wall is about 20 nm; the thickest Gram-negative peptidoglycan is about 7 nm. Which is thicker, and by what honest factor?',
              solution: [
                'Sol. Compare like with like: two walls, at their least flattering edges — 20 nm against 7 nm.',
                'Take the ratio: $20/7 = 2.857$, which prints honestly as about 2.9 times.',
                'Check the sense of it: even the leanest Gram-positive sacculus — a single layer of 20\u201380 nm craft — clears the fattest Gram-negative peptidoglycan sheet.',
                'So the Gram+ wall is thicker at every comparable edge; the Gram- plan spends its envelope budget on the outer membrane and periplasm instead.',
                'Hence the Gram-positive wall: 20/7 \u2248 2.9 times thicker than the thickest Gram- PG — the honest edge ratio.',
              ],
              figures: [
                {
                  caption: 'The edge comparison drawn to one bar scale: the Gram+ floor bar (20 nm) against the Gram- ceiling bar (7 nm), with the ratio chip 20/7 \u2248 2.9.',
                  svg: cell2BS3({ aria: 'Two horizontal bars at one scale: a Gram-positive floor bar 20 nanometres long and a Gram-negative ceiling bar 7 nanometres long, with a chip reading the ratio 20 over 7 is about 2.9, the honest edge comparison.' }),
                },
              ],
              answer: 'the Gram+ wall: 20/7 \u2248 2.9 times thicker than the thickest Gram- PG (7 nm).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The backbone audit. Name the two backbone sugars of peptidoglycan in full, give the bond that joins them, and say which sugar carries the tetrapeptide stem.',
              solution: [
                'Sol. Three asks: two names, one bond, one carrier — each pinned by the craft of section 3.',
                'The sugars: N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM), alternating strictly along the backbone.',
                'The bond: beta-1,4 glycosidic — carbon 1 of one sugar to carbon 4 of the next, beta geometry.',
                'The carrier: the stem rides on NAM only — its lactic-acid side chain is the handle; NAG carries no stem.',
                'Hence: NAG and NAM, joined beta-1,4, stem on NAM — the backbone\u2019s three pinned facts.',
              ],
              answer: 'N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM), joined by beta-1,4 bonds; the stem rides on NAM.',
            },
            {
              q: 'The stem census. Write the tetrapeptide stem of peptidoglycan in its exact order, count its residues, and say how many of the named seats are D-handed.',
              solution: [
                'Sol. The order is invariant across bacteria, so write it once, verbatim, then count.',
                'The order: L-alanine, D-glutamate, meso-diaminopimelic acid, D-alanine — printed as L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala.',
                'The count: four residues — hence TETRApeptide.',
                'The hands: positions two and four are explicit D-seats (D-Glu, D-Ala), and the third seat, meso-DAP, carries both hands in one symmetric molecule.',
                'Hence: L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala — 4 residues, 2 explicit D-seats plus a meso third: the mirror-reversed armour.',
              ],
              answer: 'L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala — 4 residues, 2 of them explicit D-residues (and meso-DAP carrying both hands).',
            },
            {
              q: 'The protocol order. List the four Gram-stain steps in their exact order and name each one\u2019s role: which is the primary stain, the mordant, the decolorizer, the counterstain?',
              solution: [
                'Sol. Order is the mechanism here — each step prepares the next — so the roles must ride the sequence.',
                'Step 1: crystal violet — the primary stain; every cell takes it, nothing is decided yet.',
                'Step 2: Gram\u2019s iodine — the mordant; it grows the crystal-violet\u2013iodine complex inside the wall.',
                'Step 3: the decolorizer (alcohol or acetone) — the verdict step; it tests each wall\u2019s grip on the complex.',
                'Step 4: safranin — the counterstain; it recolors only the cells that lost the complex at step 3.',
                'Hence: crystal violet \u2192 iodine \u2192 decolorizer \u2192 safranin — primary, mordant, verdict, counterstain, in that order.',
              ],
              answer: 'crystal violet (primary) \u2192 iodine (mordant) \u2192 decolorizer (the verdict) \u2192 safranin (counterstain).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The spans. The Gram-positive wall range is 20\u201380 nm and the Gram-negative range is 2\u20137 nm. Compute (a) each range\u2019s span and (b) the ratio of the spans, and say what the span contrast tells you about the two plans.',
              solution: [
                'Sol. A span is top minus bottom; compute both, then divide.',
                'Now (a): the Gram+ span is $80 - 20 = 60$ nm; the Gram- span is $7 - 2 = 5$ nm.',
                'So (b): $60/5 = 12$ — the Gram-positive thickness range is twelve times wider.',
                'Read it: the Gram+ wall is not only thicker, it is more variable — its wall is the plan\u2019s whole answer, grown thicker or thinner by species and conditions; the Gram- wall is a fixed thin wafer whose envelope spends elsewhere.',
                'Hence: 60 nm vs 5 nm, ratio 12 — thickness as the Gram+ plan\u2019s only, and variable, strategy.',
              ],
              answer: '(a) 60 nm vs 5 nm; (b) 12 — the Gram+ wall varies twelvefold because thickness is that plan\u2019s whole strategy.',
            },
            {
              q: 'The edges and the extremes. From the pinned ranges (20\u201380 nm, 2\u20137 nm), compute (a) the edge ratio 20/7 and (b) the extreme ratio 80/2, and state which one answers \u201chow much thicker is a Gram-positive wall?\u201d on an examination.',
              solution: [
                'Sol. Two ratios, two jobs: one compares like with like, one sets scale.',
                'Now (a): the edge ratio is $20/7 = 2.857$, printed as about 2.9 — thinnest Gram+ wall over thickest Gram- PG.',
                'So (b): the extreme ratio is $80/2 = 40$ — the widest Gram+ wall over the thinnest Gram- wall.',
                'Decide: the edge ratio answers the question, because it compares the two walls at their least flattering edges — like with like. The extreme ratio compares each range against its own opposite end: true arithmetic, wrong comparison.',
                'Hence: 20/7 \u2248 2.9 is the answer; 80/2 = 40 is scale-setting arithmetic, not a verdict.',
              ],
              figures: [
                {
                  caption: 'The two comparisons separated: the edge bar pair (20 vs 7, ratio about 2.9) against the extreme chips (80 vs 2, ratio 40) — like-with-like versus range-to-range.',
                  svg: cell2BS3({ aria: 'Two horizontal bars at one scale: a Gram-positive floor bar 20 nanometres long and a Gram-negative ceiling bar 7 nanometres long, with a chip reading the ratio 20 over 7 is about 2.9, the honest edge comparison.' }),
                },
              ],
              answer: '(a) 20/7 = 2.857 \u2248 2.9 — the exam\u2019s answer; (b) 80/2 = 40 — honest arithmetic, wrong comparison.',
            },
            {
              q: 'The periplasm ledger. The Gram-negative periplasm measures about 12\u201315 nm. (a) Give its midpoint. (b) Compare it with the midpoint of the Gram-negative peptidoglycan (2\u20137 nm). (c) What does the comparison say about where the Gram- envelope spends its budget?',
              solution: [
                'Sol. Midpoints first, then the comparison, then the architecture lesson.',
                'Now (a): the periplasm\u2019s midpoint is $(12 + 15)/2 = 13.5$ nm.',
                'So (b): the Gram- PG\u2019s midpoint is $(2 + 7)/2 = 4.5$ nm, and $13.5/4.5 = 3$ — the gap is three times the wall it wraps.',
                'Then (c): the Gram-negative plan keeps its wall thin (2\u20137 nm) and invests in the space around it — a 12\u201315 nm working compartment plus the outer membrane — shelter over thickness.',
                'Hence: midpoint 13.5 nm; 13.5/4.5 = 3 — the periplasm outruns the thin wall threefold: the budget went to space, not wall.',
              ],
              answer: '(a) 13.5 nm; (b) 13.5/4.5 = 3 — the periplasm is three times the thin PG midpoint; (c) the Gram- envelope spends on shelter, not wall.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The Gram-negative fate, step by step. Trace one Gram-negative cell through all four stain steps, naming at each step what the reagent does to THAT cell and what colour it shows leaving the step.',
              solution: [
                'Sol. Four steps, one cell, one colour change — and the verdict falls at the third.',
                'Step 1, crystal violet: the dye enters and stains the cell — it leaves purple like every other cell on the smear.',
                'Step 2, Gram\u2019s iodine: the mordant grows the crystal-violet\u2013iodine complex inside — still purple, now loaded, but held only by a 2\u20137 nm wall.',
                'Step 3, the decolorizer: the alcohol dissolves the outer membrane and the thin wall cannot hold the complex — the purple washes out; the cell leaves nearly colourless. The verdict is sealed here.',
                'Step 4, safranin: the counterstain takes on the emptied cell — it leaves PINK, the Gram-negative verdict.',
                'Hence: purple, purple, colourless, pink — and the chemistry of the loss is dissolved shelter plus a wall too thin to grip.',
              ],
              figures: [
                {
                  caption: 'The Gram-negative fate as a four-node chain: stained purple, complex loaded, washed colourless at the decolorizer, recolored pink by safranin — the verdict falling at step 3.',
                  svg: cell2BS1({ aria: 'A vertical flowchart of four boxes tracing the Gram negative cell through crystal violet, iodine, the decolorizer and safranin: stained purple, the crystal violet iodine complex grows, the outer membrane dissolves and the complex leaks away, and safranin recolors the cell pink, with the Gram positive path noted as holding the complex throughout.' }),
                },
              ],
              answer: 'purple \u2192 purple (complex loaded) \u2192 colourless (OM dissolved, complex leaks) \u2192 PINK — the verdict sealed at the decolorizer.',
            },
            {
              q: 'The census sort. Sort the lesson\u2019s ten named genera into purple, pink and neither, and attach the wall reason to each bin.',
              solution: [
                'Sol. Three bins, ten genera, one rule: the wall decides.',
                'Purple (Gram+) — Staphylococcus aureus, Streptococcus, Bacillus, Clostridium: thick 20\u201380 nm bare sacculi that grip the crystal-violet\u2013iodine complex through the wash. Count: 4.',
                'Pink (Gram-) — E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas: thin 2\u20137 nm walls plus an outer membrane the decolorizer dissolves, so the complex leaks. Count: 5.',
                'Neither — mycoplasma: no peptidoglycan wall at all, nothing traps the complex, safranin finds no layer to read. Count: 1.',
                'Check: 4 + 5 + 1 = 10 — the census closes, every placement following from wall architecture.',
                'Hence the sort: thick wall \u2192 purple; thin wall plus OM \u2192 pink; no wall \u2192 neither — ten genera, three verdicts, one rule.',
              ],
              figures: [
                {
                  caption: 'The census as three bins: four purple genera in the Gram+ bin, five pink genera in the Gram- bin, and mycoplasma alone in the neither bin — the wall decides.',
                  svg: cell2BS2({ aria: 'Three sorting bins: the purple Gram positive bin holding Staphylococcus aureus, Streptococcus, Bacillus and Clostridium; the pink Gram negative bin holding E. coli, Salmonella, Neisseria, Vibrio and Pseudomonas; and the neither bin holding mycoplasma alone at 100 nanometres with no wall, captioned the wall decides.' }),
                },
              ],
              answer: 'Purple: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium. Pink: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. Neither: mycoplasma — 4 + 5 + 1 = 10 genera.',
            },
            {
              q: 'The two knives. State exactly what lysozyme and penicillin each do to peptidoglycan, give the year of each discovery, and compute the gap between them.',
              solution: [
                'Sol. Two mechanisms, two dates, one subtraction — and a priority honesty the popular story drops.',
                'Knife one: lysozyme HYDROLYSES the beta-1,4 bond between NAG and NAM — it cuts the backbone seam itself. Discovered by Fleming in 1922.',
                'Knife two: penicillin BLOCKS the transpeptidation that seals cross-links — it mimics the D-alanyl-D-alanine stem end and jams the sealing enzyme. Found in 1928.',
                'The gap: $1928 - 1922 = 6$ years — lysozyme came FIRST, six years before penicillin.',
                'The shared collapse: either the seam is cut or the seal is blocked, and the sacculus can no longer hold turgor — the cell lyses.',
                'Hence: lysozyme cuts beta-1,4 (1922); penicillin blocks transpeptidation (1928); six years apart, one collapse.',
              ],
              answer: 'lysozyme hydrolyses the beta-1,4 seam (Fleming, 1922); penicillin blocks transpeptidation (1928); 1928 \u2212 1922 = 6 years.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The antibiotic register. Using only this lesson\u2019s wall chemistry, explain (a) why penicillin prefers Gram-positive targets, (b) why the Gram-negative envelope is harder to reach, and (c) the LPS caution a physician carries when Gram-negative cells die.',
              solution: [
                'Sol. Three answers, one ladder: read each from the envelope plan, not from pharmacology.',
                'Now (a): penicillin blocks transpeptidation, and the Gram+ sacculus is a 20\u201380 nm thickness of bare, untieable seams — no layer between the drug and its target. A thick wall is a big target for exactly the drug that stops it tying.',
                'So (b): the Gram- plan hides the same thin wall behind the outer membrane — LPS outside, porins rationing entry, and a periplasm (12\u201315 nm) of defensive enzymes between the gate and the wall. The shelter that decolorizes in the stain also shields from the drug.',
                'And (c): lipid A is the ENDOTOXIN — released when Gram-negative cells lyse, it can trigger dangerous inflammatory responses. Killing the cell does not disarm its poison; the wall\u2019s chemistry is also a warning label.',
                'Hence: the register reads off the ladder — penicillin loves the bare Gram+ sacculus; the Gram- OM shelters; lipid A makes the Gram- kill itself hazardous.',
              ],
              answer: '(a) the bare 20\u201380 nm Gram+ sacculus is a huge exposed transpeptidation target; (b) the outer membrane, porins and periplasm shield the Gram- wall; (c) lipid A is endotoxin — released on killing.',
            },
            {
              q: 'The wall-less thought experiment. A bacterium loses its wall entirely (as mycoplasma lineages have). Predict its fate in (a) dilute (hypotonic) medium, (b) isotonic medium, and (c) connect the prediction to what the Gram stain and penicillin each see in a wall-less cell.',
              solution: [
                'Sol. The wall resists turgor pressure; remove it and every consequence follows from osmosis and the two wall-reading tools.',
                'Now (a): in hypotonic medium water rushes in and with no sacculus to resist turgor the membrane swells and BURSTS — lysis. The wall was the anti-burst armour.',
                'So (b): in isotonic medium the osmotic pull balances and a membrane-bound, wall-less cell can survive — the protoplast state, viable only while the world stays isotonic.',
                'And (c): the Gram stain finds no peptidoglycan — nothing traps the crystal-violet\u2013iodine complex, safranin finds no layer — so it reads NEITHER; and penicillin finds no transpeptidation to block, so it has no target. One absence, two blind tools.',
                'Hence: (a) lysis; (b) survival as a fragile protoplast; (c) the stain reads neither and penicillin is targetless — wall-less life trades armour for invisibility to both.',
              ],
              answer: '(a) lysis in hypotonic medium — no sacculus against turgor; (b) survival in isotonic medium as a fragile protoplast; (c) the stain reads neither and penicillin has no target.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The causal-chain essay. For Staphylococcus aureus and E. coli, write the full chain from envelope architecture to stain verdict to antibiotic fortune — at least four links, each derived from the one before, and name the single structural difference the whole chain hangs on.',
              solution: [
                'Sol. Two organisms, one chain, run twice: architecture \u2192 stain \u2192 drug \u2192 clinical caution.',
                'Link one, architecture: S. aureus grows a thick bare 20\u201380 nm sacculus (teichoic acids, pentaglycine bridges); E. coli grows a 2\u20137 nm wall inside an outer membrane (LPS, porins) with a 12\u201315 nm periplasm. The single structural difference: an outer membrane — thickness versus shelter.',
                'Link two, the stain: crystal violet and iodine load both cells; the decolorizer dissolves E. coli\u2019s outer membrane and its thin wall leaks the complex (pink), while S. aureus\u2019s thick dehydrating wall locks it (purple). The verdict at step 3 follows from link one.',
                'Link three, the drug: penicillin jams transpeptidation — S. aureus\u2019s bare sacculus is fully exposed to it; E. coli\u2019s outer membrane rations the drug\u2019s approach through porins and a periplasm of enzymes. The antibiotic fortune follows from the same link.',
                'Link four, the caution: when E. coli dies, its lipid A — the endotoxin of its LPS — is released; S. aureus carries no LPS. Even the clinical caution hangs on the outer membrane.',
                'Hence the essay\u2019s verdict: one difference (the outer membrane), four consequences — the stain, the drug, the periplasm, the poison — all downstream of it.',
              ],
              answer: 'S. aureus: thick bare sacculus \u2192 purple \u2192 penicillin-exposed \u2192 no endotoxin. E. coli: thin wall plus outer membrane \u2192 pink \u2192 shielded \u2192 lipid A endotoxin on lysis — one structural difference (the outer membrane) drives all four links.',
            },
            {
              q: 'The mirror-defence essay. The peptidoglycan stem runs L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala, with D-residues where a protein would carry L. Argue why this D-craft is defensive armour: what does it protect against, why does it not handicap the bacterium\u2019s own enzymes, and what classic wall-reading tool still defeats it?',
              solution: [
                'Sol. Claim, mechanism, self-consistency, and the surviving counter — four moves.',
                'Claim: the D-residues are a lock against foreign proteases — enzymes evolved to cut L-proteins.',
                'Mechanism: proteases are hand-specific; their active sites fit L-peptides the way a glove fits one hand. A wall of D-Glu, D-Ala and meso-DAP presents mirror geometry most extracellular proteases cannot bind or cut — the wall resists digestion by handedness alone.',
                'Self-consistency: the bacterium\u2019s own wall enzymes (transglycosylases, transpeptidases) are built to work on exactly this D-craft — its synthesis machinery grew around the mirror chemistry, so the defence costs the owner nothing.',
                'The surviving counter: lysozyme does not cut peptide hands at all — it hydrolyses the beta-1,4 SUGAR bond, a joint where handedness offers no protection. The mirror defence covers the stems, not the backbone.',
                'Hence: the D-craft is armour against L-specific proteases, harmless to the owner\u2019s own D-aware enzymes — and the tool that defeats it reads the sugar seam, which is why lysozyme (1922), not a protease, is the wall\u2019s classic enemy.',
              ],
              answer: 'D-residues make the stem uncuttable by L-specific proteases (hand-specific active sites), cost the owner nothing (its own enzymes are D-aware), and are defeated by the sugar-seam cutter lysozyme — the mirror armour covers peptides, not the beta-1,4 backbone.',
            },
          ],
        },
      ],
    },
  ],
}

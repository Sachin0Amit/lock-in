import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell405.ts — the part file for CELL-BIOLOGY lesson 4.5
 * "Membrane Assembly and Protein Targeting" (EXAM-GAP LANE RUN 43,
 * seat cell405, task 5-e).
 *
 * The lesson: the chapter's five stations closed into one map — how a
 * protein born at a free ribosome finds the ER. The signal hypothesis is
 * the spine: a NEW protein's N-terminus carries a signal peptide of 15–30
 * hydrophobic residues; the signal recognition particle (one 7SL RNA of
 * ~300 nucleotides + six proteins) grabs it mid-translation, pauses
 * elongation, and docks the ribosome at the ER's Sec61 translocon, where
 * synthesis resumes INTO the lumen. Then the worked spine — insulin's
 * full arithmetic: preproinsulin 110 aa, the 24-aa signal cleaved →
 * proinsulin 86 aa, the 35-residue C-peptide excised → insulin =
 * A(21) + B(30) = 51. Then the traffic: three coat families, three
 * directions — COPII buds ER→Golgi (anterograde, Sar1-GTP), COPI returns
 * Golgi→ER (retrograde, Arf1-GTP, the KDEL/KKXX retrieval run), clathrin
 * buds TGN→endosome and serves plasma-membrane endocytosis. Then the
 * docking craft — v-SNARE/t-SNARE zippering, NSF untangling the zip for
 * reuse, and the escape-and-fetch honesty of a sorting system that is
 * statistical but made honest by retrieval. Blobel's 1999 Nobel closes
 * the register.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell405.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from
 * the ch.3 exemplar renamed c45/f45, helpers prefixed cell4 so sibling
 * seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c45 = {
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
const f45 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const cell4R = (v: number): number => Math.round(v * 10) / 10

const cell4Txt = (
  x: number, y: number, s: string,
  size = 12.5, color = c45.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cell4R(x)}" y="${cell4R(y)}" font-family="${f45}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c45.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${cell4R(x1)}" y1="${cell4R(y1)}" x2="${cell4R(x2)}" y2="${cell4R(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Dot = (x: number, y: number, color = c45.ink, r = 3.4): string =>
  `<circle cx="${cell4R(x)}" cy="${cell4R(y)}" r="${r}" fill="${color}"/>`

const cell4Ring = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${cell4R(x)}" cy="${cell4R(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${cell4R(cx)}" cy="${cell4R(cy)}" rx="${cell4R(rx)}" ry="${cell4R(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Rect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Block = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${cell4R(x)}" y="${cell4R(y)}" width="${cell4R(w)}" height="${cell4R(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Path = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${cell4R(x1)} ${cell4R(y1)} L ${cell4R(x)} ${cell4R(y)} L ${cell4R(x2)} ${cell4R(y2)} Z" fill="${color}"/>`
}

const cell4Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c45.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4Line(x1, y1, x2, y2, color, w, dash) + cell4Head(x2, y2, a, color, 8.5)
}

const cell4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c45.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the signal handshake: four stages from free ribosome to lumen */
const cell4Fig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4Txt(W / 2, 28, 'the signal handshake: four stages from a free ribosome to the ER lumen', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'the address rides at the N-terminus; the SRP reads it and hands the ribosome to Sec61', 11.5, c45.tealInk, 'middle'))

  const px = [40, 272, 504, 736] // panel x origins
  const pw = 204
  const py = 84
  const ph = 300

  /* panels */
  for (let i = 0; i < 4; i++) {
    parts.push(cell4Rect(px[i], py, pw, ph, i >= 2 ? c45.panel2 : c45.panel, i >= 2 ? c45.orange : c45.amber, 2))
    parts.push(cell4Ring(px[i] + 22, py + 22, 12, c45.white, c45.green, 2.2))
    parts.push(cell4Txt(px[i] + 22, py + 27, `${i + 1}`, 13, c45.green, 'middle', '700'))
  }
  /* connector arrows between panels */
  for (let i = 0; i < 3; i++) parts.push(cell4Arrow(px[i] + pw + 4, py + 150, px[i + 1] - 4, py + 150, c45.green, 2.6))

  /* membrane bands inside panels 3 and 4: membrane at y = py+188, lumen below */
  const memY = py + 188
  for (let i = 2; i < 4; i++) {
    parts.push(cell4Block(px[i] + 8, memY, pw - 16, 12, c45.panel, c45.teal, 1.8))
    parts.push(cell4Txt(i === 3 ? px[i] + pw / 2 - 58 : px[i] + pw / 2, memY + 30, 'ER membrane', 10.5, c45.tealInk, 'middle', '700'))
    parts.push(cell4Txt(px[i] + pw / 2, py + ph - 12, 'ER LUMEN', 11, c45.tealInk, 'middle', '700'))
  }

  /* stage 1 — free ribosome, signal emerges */
  const s1 = px[0] + pw / 2
  parts.push(cell4Ellipse(s1 - 6, py + 92, 40, 24, c45.white, c45.amber, 2.4))
  parts.push(cell4Ellipse(s1 - 6, py + 130, 30, 14, c45.white, c45.amber, 2.4))
  parts.push(cell4Txt(s1 - 6, py + 58, 'free ribosome', 11, c45.ink, 'middle', '700'))
  parts.push(cell4Path(`M ${s1 + 32} ${py + 84} q 14 -6 18 6 q 4 12 16 8`, c45.mid, 2.6))
  parts.push(cell4Path(`M ${s1 + 66} ${py + 98} l 8 -7 l 8 7 l 8 -7 l 8 7`, c45.orange, 3))
  parts.push(cell4Txt(s1, py + 190, 'signal peptide emerges —', 10.5, c45.orange, 'middle', '700'))
  parts.push(cell4Txt(s1, py + 206, '15–30 hydrophobic residues', 10.5, c45.orange, 'middle', '700'))

  /* stage 2 — SRP binds, elongation paused */
  const s2 = px[1] + pw / 2
  parts.push(cell4Ellipse(s2 - 4, py + 96, 36, 22, c45.white, c45.amber, 2.4))
  parts.push(cell4Ellipse(s2 - 4, py + 130, 26, 13, c45.white, c45.amber, 2.4))
  parts.push(cell4Path(`M ${s2 - 52} ${py + 88} q 40 -34 78 -6`, c45.amber, 3.4))
  parts.push(cell4Ellipse(s2 + 12, py + 66, 26, 13, c45.panel, c45.amber, 2.2))
  parts.push(cell4Txt(s2 + 12, py + 70, 'SRP', 10.5, c45.amber, 'middle', '700'))
  parts.push(cell4Txt(s2, py + 190, 'SRP binds — one 7SL RNA', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(s2, py + 206, '+ six proteins', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4Rect(px[1] + 34, py + 232, pw - 68, 34, c45.white, c45.red, 2))
  parts.push(cell4Txt(px[1] + pw / 2, py + 254, 'elongation PAUSED', 11, c45.red, 'middle', '700'))

  /* stage 3 — docked at Sec61 */
  const s3 = px[2] + pw / 2
  parts.push(cell4Ellipse(s3 - 4, py + 92, 34, 20, c45.white, c45.amber, 2.4))
  parts.push(cell4Ellipse(s3 - 4, py + 122, 24, 12, c45.white, c45.amber, 2.4))
  parts.push(cell4Path(`M ${s3 - 50} ${py + 66} q 36 -26 70 -4`, c45.amber, 3))
  parts.push(cell4Block(s3 - 12, memY - 26, 22, 30, c45.white, c45.green, 2.4))
  parts.push(cell4Txt(s3, py + 58, 'ribosome docks on', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4Txt(s3, py + 74, 'the Sec61 translocon', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4Txt(px[2] + 30, memY + 54, 'Sec61', 10.5, c45.green, 'start', '700'))

  /* stage 4 — synthesis resumes into the lumen */
  const s4 = px[3] + pw / 2
  parts.push(cell4Ellipse(s4 - 4, py + 92, 34, 20, c45.white, c45.amber, 2.4))
  parts.push(cell4Ellipse(s4 - 4, py + 122, 24, 12, c45.white, c45.amber, 2.4))
  parts.push(cell4Block(s4 - 12, memY - 26, 22, 30, c45.white, c45.green, 2.4))
  parts.push(cell4Path(`M ${s4 - 2} ${py + 138} L ${s4 - 2} ${memY - 28} L ${s4 - 2} ${memY + 66}`, c45.mid, 2.8))
  parts.push(cell4Arrow(s4 - 2, memY + 66, s4 - 2, memY + 88, c45.mid, 2.8))
  parts.push(cell4Ring(s4 + 26, memY + 44, 10, c45.panel, c45.orange, 2))
  parts.push(cell4Txt(s4 + 46, memY + 48, 'signal cleaved', 9.5, c45.orange, 'start', '700'))
  parts.push(cell4Txt(s4, py + 58, 'translation resumes', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4Txt(s4, py + 74, 'INTO the lumen', 10.5, c45.green, 'middle', '700'))

  /* the stakes line */
  parts.push(cell4Rect(40, 404, 900, 46, c45.panel, c45.green, 2))
  parts.push(cell4Txt(W / 2, 424, 'THE RULE: a protein is targeted by a sequence it carries, not by where it happens to be made', 11.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 442, 'the signal peptide is the address; the SRP is the courier; Sec61 is the gate', 10.5, c45.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F2 — the insulin chain arithmetic ladder: 110 → 86 → 51 */
const cell4Fig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4Txt(W / 2, 28, 'the insulin arithmetic ladder: 110 aa in, the 51-residue hormone out', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'two cuts, two discarded pieces — every number verified by rebuild', 11.5, c45.tealInk, 'middle'))

  /* three ladder boxes on the left, descending */
  const lx = 60
  const lw = 400
  parts.push(cell4Rect(lx, 80, lw, 62, c45.panel, c45.amber, 2.2))
  parts.push(cell4Txt(lx + 24, 106, 'PREPROINSULIN', 12.5, c45.ink, 'start', '700'))
  parts.push(cell4Txt(lx + 24, 126, '110 amino acids as it leaves the ribosome', 10.5, c45.tealInk, 'start'))

  parts.push(cell4Rect(lx, 186, lw, 62, c45.panel, c45.amber, 2.2))
  parts.push(cell4Txt(lx + 24, 212, 'PROINSULIN', 12.5, c45.ink, 'start', '700'))
  parts.push(cell4Txt(lx + 24, 232, '86 amino acids — signal gone, chain folded', 10.5, c45.tealInk, 'start'))

  parts.push(cell4Rect(lx, 292, lw, 62, c45.panel, c45.orange, 2.2))
  parts.push(cell4Txt(lx + 24, 318, 'INSULIN', 12.5, c45.ink, 'start', '700'))
  parts.push(cell4Txt(lx + 24, 338, '51 residues = A(21) + B(30), two chains held by S–S bridges', 10.5, c45.tealInk, 'start'))

  /* the two cut arrows with their discarded pieces */
  parts.push(cell4Arrow(lx + lw / 2, 142, lx + lw / 2, 186, c45.red, 2.6))
  parts.push(cell4Txt(lx + lw / 2 + 12, 158, 'cut 1 — signal peptidase', 10.5, c45.red, 'start', '700'))
  parts.push(cell4Txt(lx + lw / 2 + 12, 174, 'removes the 24-aa signal peptide', 10, c45.tealInk, 'start'))
  parts.push(cell4Rect(lx + lw + 30, 118, 170, 44, c45.panel2, c45.red, 1.8))
  parts.push(cell4Txt(lx + lw + 115, 136, 'discarded: 24 aa', 10.5, c45.red, 'middle', '700'))
  parts.push(cell4Txt(lx + lw + 115, 152, 'the address, spent', 9.5, c45.tealInk, 'middle'))
  parts.push(cell4Line(lx + lw + 4, 118, lx + lw + 30, 140, c45.red, 1.8, '4 4'))

  parts.push(cell4Arrow(lx + lw / 2, 248, lx + lw / 2, 292, c45.red, 2.6))
  parts.push(cell4Txt(lx + lw / 2 + 12, 264, 'cut 2 — proteases in the secretory path', 10.5, c45.red, 'start', '700'))
  parts.push(cell4Txt(lx + lw / 2 + 12, 280, 'excise the C-peptide (35 residues)', 10, c45.tealInk, 'start'))
  parts.push(cell4Rect(lx + lw + 30, 224, 170, 44, c45.panel2, c45.red, 1.8))
  parts.push(cell4Txt(lx + lw + 115, 242, 'discarded: 35 aa', 10.5, c45.red, 'middle', '700'))
  parts.push(cell4Txt(lx + lw + 115, 258, 'the C-peptide, excised', 9.5, c45.tealInk, 'middle'))
  parts.push(cell4Line(lx + lw + 4, 224, lx + lw + 30, 246, c45.red, 1.8, '4 4'))

  /* the ledger card on the right */
  parts.push(cell4Rect(680, 80, 260, 274, c45.panel, c45.green, 2))
  parts.push(cell4Txt(810, 108, 'THE CHAIN LEDGER', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(810, 140, 'cut 1:  110 − 24 = 86', 12, c45.green, 'middle', '700'))
  parts.push(cell4Txt(810, 166, 'cut 2:  86 − 35 = 51', 12, c45.green, 'middle', '700'))
  parts.push(cell4Txt(810, 192, 'hormone:  21 + 30 = 51', 12, c45.green, 'middle', '700'))
  parts.push(cell4Line(700, 214, 920, 214, c45.sep, 1.6))
  parts.push(cell4Txt(810, 240, 'rebuild 1:  24 + 51 + 35 = 110', 11, c45.tealInk, 'middle'))
  parts.push(cell4Txt(810, 264, 'rebuild 2:  21 + 30 + 35 = 86', 11, c45.tealInk, 'middle'))
  parts.push(cell4Line(700, 284, 920, 284, c45.sep, 1.6))
  parts.push(cell4Txt(810, 310, 'kept: 51 of 110 ≈ 46.4%', 11.5, c45.orange, 'middle', '700'))
  parts.push(cell4Txt(810, 334, 'discarded: 24 + 35 = 59 ≈ 53.6%', 11.5, c45.amber, 'middle'))

  parts.push(cell4Rect(60, 374, 880, 40, c45.panel2, c45.orange, 2))
  parts.push(cell4Txt(W / 2, 400, 'the exam asks the ladder both ways: forward (110 → 86 → 51) and by rebuild (24 + 51 + 35 = 110)', 11.5, c45.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F3 — the three-lane traffic map */
const cell4Fig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4Txt(W / 2, 28, 'the three-lane traffic map: three coat families, three directions', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'COPII out of the ER, COPI back to it, clathrin down to the endosomes — no lane without its coat', 11.5, c45.tealInk, 'middle'))

  /* the stations */
  parts.push(cell4Rect(60, 96, 300, 190, c45.panel, c45.green, 2.4))
  parts.push(cell4Txt(210, 130, 'ER — the workshop', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(210, 154, 'synthesis, folding, the Sec61 gate', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(210, 174, 'residents: KDEL (lumen)', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(210, 192, 'KKXX (membrane)', 10.5, c45.tealInk, 'middle'))

  parts.push(cell4Rect(640, 96, 300, 190, c45.panel, c45.green, 2.4))
  parts.push(cell4Txt(790, 130, 'GOLGI — the sorting office', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(790, 154, 'cis entry, trans exit, tags in between', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(790, 174, 'dispatch desk: the TGN', 10.5, c45.tealInk, 'middle'))

  parts.push(cell4Rect(640, 346, 300, 96, c45.panel2, c45.amber, 2.4))
  parts.push(cell4Txt(790, 380, 'ENDOSOME', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(790, 402, 'the relay to lysosomes —', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(790, 420, 'lesson 4’s destination', 10.5, c45.tealInk, 'middle'))

  parts.push(cell4Rect(60, 346, 300, 96, c45.panel2, c45.amber, 2.4))
  parts.push(cell4Txt(210, 380, 'PLASMA MEMBRANE', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(210, 402, 'the cell’s border with the world —', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(210, 420, 'exocytosis out, endocytosis in', 10.5, c45.tealInk, 'middle'))

  /* lane 1 — COPII forward */
  parts.push(cell4Arrow(364, 136, 636, 136, c45.green, 4))
  parts.push(cell4Txt(500, 120, 'COPII — Sar1-GTP', 11.5, c45.green, 'middle', '700'))
  parts.push(cell4Txt(500, 158, 'anterograde: new proteins out of the ER', 10, c45.tealInk, 'middle'))

  /* lane 2 — COPI back */
  parts.push(cell4Arrow(636, 214, 364, 214, c45.orange, 4))
  parts.push(cell4Txt(500, 200, 'COPI — Arf1-GTP', 11.5, c45.orange, 'middle', '700'))
  parts.push(cell4Txt(500, 238, 'retrograde: escaped residents fetched home (KDEL, KKXX)', 10, c45.tealInk, 'middle'))

  /* lane 3 — clathrin TGN → endosome */
  parts.push(cell4Arrow(790, 290, 790, 342, c45.amber, 4))
  parts.push(cell4Txt(880, 316, 'clathrin', 11.5, c45.amber, 'middle', '700'))
  parts.push(cell4Txt(860, 300, 'TGN → endosome: lysosomal', 10, c45.tealInk, 'middle', '700'))
  parts.push(cell4Txt(640, 340, 'enzymes (M6P-tagged) and secretory cargo', 10, c45.tealInk, 'middle'))

  /* lane 4 — clathrin endocytosis: plasma membrane → endosome */
  parts.push(cell4Arrow(364, 394, 636, 394, c45.amber, 4))
  parts.push(cell4Txt(500, 380, 'clathrin — endocytosis', 11.5, c45.amber, 'middle', '700'))
  parts.push(cell4Txt(500, 418, 'LDL particles and receptors carried in', 10, c45.tealInk, 'middle'))

  /* the secretory exit (dashed) */
  parts.push(cell4Path('M 660 290 L 400 330 L 368 346', c45.mid, 2.4, '6 5'))
  parts.push(cell4Head(368, 346, 200, c45.mid, 8.5))
  parts.push(cell4Txt(620, 270, 'exocytosis lane (uncoated vesicles out)', 10, c45.tealInk, 'middle'))

  parts.push(cell4Rect(60, 428, 880, 34, c45.panel, c45.green, 2))
  parts.push(cell4Txt(W / 2, 448, 'THE CENSUS: 3 families × 3 directions — COPII forward, COPI back, clathrin down; every vesicle wears one', 11.5, c45.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F4 — the SNARE zipper and the escape-and-fetch loop */
const cell4Fig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4Txt(W / 2, 28, 'docking craft: the SNARE zipper delivers, NSF resets, retrieval makes sorting honest', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'left — fusion; right — the escape-and-fetch run that polices it', 11.5, c45.tealInk, 'middle'))

  /* left panel — the zipper */
  parts.push(cell4Rect(40, 74, 450, 330, c45.panel, c45.amber, 2))
  parts.push(cell4Txt(265, 100, 'THE ZIPPER', 12, c45.ink, 'middle', '700'))
  /* vesicle */
  parts.push(cell4Ellipse(200, 170, 72, 46, c45.panel2, c45.orange, 2.6))
  parts.push(cell4Txt(200, 174, 'vesicle', 11, c45.orange, 'middle', '700'))
  /* v-SNAREs on the vesicle bottom */
  for (const vx of [156, 186, 216, 246]) {
    parts.push(cell4Line(vx, 214, vx, 244, c45.orange, 3))
    parts.push(cell4Txt(vx - 8, 238, 'v', 10, c45.orange, 'middle', '700'))
  }
  /* target membrane */
  parts.push(cell4Block(70, 280, 400, 12, c45.panel, c45.teal, 1.8))
  parts.push(cell4Txt(470 - 16, 306, 'target membrane', 10.5, c45.tealInk, 'end', '700'))
  /* t-SNAREs on the membrane */
  for (const tx of [156, 186, 216, 246]) {
    parts.push(cell4Line(tx, 278, tx, 250, c45.green, 3))
    parts.push(cell4Txt(tx, 244, 't', 10, c45.green, 'middle', '700'))
  }
  /* zippering arrows */
  parts.push(cell4Arrow(120, 230, 120, 260, c45.red, 2.4))
  parts.push(cell4Txt(96, 232, 'zipper', 10, c45.red, 'middle', '700'))
  parts.push(cell4Txt(96, 248, 'closes', 10, c45.red, 'middle', '700'))
  parts.push(cell4Txt(330, 230, 'v-SNARE + t-SNARE', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(330, 246, 'wind together —', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(330, 262, 'membranes pulled flush', 10.5, c45.tealInk, 'middle'))
  /* fusion result */
  parts.push(cell4Arrow(200, 312, 200, 352, c45.green, 2.8))
  parts.push(cell4Txt(200, 390, 'fusion — cargo delivered', 11, c45.green, 'middle', '700'))
  /* NSF */
  parts.push(cell4Ring(96, 360, 18, c45.white, c45.red, 2.4))
  parts.push(cell4Txt(96, 365, 'NSF', 10.5, c45.red, 'middle', '700'))
  parts.push(cell4Txt(150, 356, 'NSF untangles the zip', 10.5, c45.red, 'start', '700'))
  parts.push(cell4Txt(150, 372, 'so the SNAREs can be used again', 10, c45.tealInk, 'start'))

  /* right panel — escape and fetch */
  parts.push(cell4Rect(510, 74, 430, 330, c45.panel2, c45.orange, 2))
  parts.push(cell4Txt(725, 100, 'ESCAPE AND FETCH', 12, c45.ink, 'middle', '700'))
  /* ER box and Golgi box */
  parts.push(cell4Rect(540, 140, 150, 120, c45.panel, c45.green, 2.4))
  parts.push(cell4Txt(615, 170, 'ER', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(615, 194, 'KDEL residents', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(615, 212, 'belong here', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Rect(760, 140, 150, 120, c45.panel, c45.amber, 2.4))
  parts.push(cell4Txt(835, 170, 'GOLGI', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(835, 194, 'an escaped resident', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4Txt(835, 212, 'turns up here', 10.5, c45.tealInk, 'middle'))
  /* the escapee */
  parts.push(cell4Dot(868, 232, c45.orange, 7))
  parts.push(cell4Txt(868, 254, 'KDEL cargo', 9.5, c45.orange, 'middle', '700'))
  /* COPI fetch arrow back */
  parts.push(cell4Arrow(756, 200, 694, 200, c45.orange, 4))
  parts.push(cell4Txt(725, 188, 'COPI fetches', 11, c45.orange, 'middle', '700'))
  parts.push(cell4Txt(725, 226, 'the KDEL receptor catches the escapee', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(725, 244, 'and a COPI vesicle carries it home', 10.5, c45.ink, 'middle'))
  /* honesty line */
  parts.push(cell4Line(560, 280, 890, 280, c45.sep, 1.6))
  parts.push(cell4Txt(725, 306, 'sorting is STATISTICAL — some residents escape every round', 11, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(725, 328, 'retrieval is what makes the system HONEST', 11, c45.green, 'middle', '700'))
  parts.push(cell4Txt(725, 350, 'delete the tag, or block COPI, and ER residents leak away', 10.5, c45.red, 'middle'))

  parts.push(cell4Rect(40, 404, 450, 16, c45.panel, c45.amber, 1.6))
  parts.push(cell4Txt(265, 416, 'one zip is one delivery; NSF makes the craft reusable', 10.5, c45.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (compact diagrams inside worked solutions)         */
/* ================================================================== */

/* S1 — the insulin ladder as proportional bars */
const cell4S1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 720
  const H = 340
  const scale = 2.4 // px per residue
  const x0 = 60
  parts.push(cell4Txt(W / 2, 26, 'the ladder as bars: 110 → 86 → 51, pieces to scale', 12.5, c45.ink, 'middle', '700'))
  /* bar 1: 110 */
  parts.push(cell4Block(x0, 48, 110 * scale, 44, c45.panel, c45.green, 2))
  parts.push(cell4Txt(x0 + 8, 74, 'preproinsulin 110', 11, c45.ink, 'start', '700'))
  /* bar 2: 86 + discarded 24 */
  parts.push(cell4Block(x0, 128, 86 * scale, 44, c45.panel, c45.green, 2))
  parts.push(cell4Block(x0 + 86 * scale, 128, 24 * scale, 44, c45.panel2, c45.red, 2))
  parts.push(cell4Txt(x0 + 8, 154, 'proinsulin 86', 11, c45.ink, 'start', '700'))
  parts.push(cell4Txt(x0 + 86 * scale + 10, 154, 'signal 24', 10.5, c45.red, 'start', '700'))
  /* bar 3: 51 + discarded 35 */
  parts.push(cell4Block(x0, 208, 51 * scale, 44, c45.panel, c45.orange, 2.2))
  parts.push(cell4Block(x0 + 51 * scale, 208, 35 * scale, 44, c45.panel2, c45.red, 2))
  parts.push(cell4Txt(x0 + 8, 234, 'insulin 51 = A(21) + B(30)', 11, c45.ink, 'start', '700'))
  parts.push(cell4Txt(x0 + 51 * scale + 10, 234, 'C-peptide 35', 10.5, c45.red, 'start', '700'))
  /* the arithmetic */
  parts.push(cell4Line(x0, 280, x0 + 110 * scale, 280, c45.sep, 1.6))
  parts.push(cell4Txt(x0 + 8, 306, '110 − 24 = 86;   86 − 35 = 51;   21 + 30 = 51;   24 + 51 + 35 = 110', 11.5, c45.green, 'start', '700'))
  parts.push(cell4Txt(x0 + 8, 326, 'the discarded pieces (red) total 59 residues — more than half the precursor', 10.5, c45.tealInk, 'start'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S2 — the three-lane map, compact */
const cell4S2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 720
  const H = 360
  parts.push(cell4Txt(W / 2, 26, 'three lanes: predict the coat from the cargo’s direction', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4Rect(50, 56, 220, 110, c45.panel, c45.green, 2.2))
  parts.push(cell4Txt(160, 100, 'ER', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(160, 126, 'KDEL / KKXX residents', 10, c45.tealInk, 'middle'))
  parts.push(cell4Rect(450, 56, 220, 110, c45.panel, c45.green, 2.2))
  parts.push(cell4Txt(560, 100, 'GOLGI / TGN', 13, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(560, 126, 'the sorting office', 10, c45.tealInk, 'middle'))
  parts.push(cell4Rect(450, 250, 220, 84, c45.panel2, c45.amber, 2.2))
  parts.push(cell4Txt(560, 286, 'ENDOSOME', 12, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(560, 308, 'relay to the lysosome', 10, c45.tealInk, 'middle'))
  parts.push(cell4Rect(50, 250, 220, 84, c45.panel2, c45.amber, 2.2))
  parts.push(cell4Txt(160, 286, 'PLASMA MEMBRANE', 12, c45.ink, 'middle', '700'))
  parts.push(cell4Txt(160, 308, 'endocytosis in', 10, c45.tealInk, 'middle'))
  parts.push(cell4Arrow(274, 96, 446, 96, c45.green, 3.6))
  parts.push(cell4Txt(360, 82, 'COPII (Sar1-GTP)', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4Arrow(446, 136, 274, 136, c45.orange, 3.6))
  parts.push(cell4Txt(360, 158, 'COPI (Arf1-GTP) — fetch home', 10.5, c45.orange, 'middle', '700'))
  parts.push(cell4Arrow(560, 170, 560, 246, c45.amber, 3.6))
  parts.push(cell4Txt(640, 200, 'clathrin', 10.5, c45.amber, 'middle', '700'))
  parts.push(cell4Txt(640, 216, 'TGN → endosome', 10, c45.tealInk, 'middle'))
  parts.push(cell4Arrow(274, 292, 446, 292, c45.amber, 3.6))
  parts.push(cell4Txt(360, 278, 'clathrin endocytosis', 10.5, c45.amber, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 352, 'secreted enzyme → COPII forward; escaped ER resident → COPI back; LDL at the border → clathrin in', 10.5, c45.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S3 — the SNARE zipper, compact */
const cell4S3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 720
  const H = 330
  parts.push(cell4Txt(W / 2, 26, 'docking: v-SNAREs and t-SNAREs zipper the vesicle down', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4Ellipse(250, 120, 86, 52, c45.panel2, c45.orange, 2.6))
  parts.push(cell4Txt(250, 124, 'vesicle', 11, c45.orange, 'middle', '700'))
  for (const vx of [204, 236, 268, 300]) parts.push(cell4Line(vx, 170, vx, 202, c45.orange, 3))
  parts.push(cell4Txt(348, 186, 'v-SNAREs (vesicle)', 10.5, c45.orange, 'start', '700'))
  parts.push(cell4Block(90, 216, 420, 12, c45.panel, c45.teal, 1.8))
  parts.push(cell4Txt(510, 228, 'target membrane', 10.5, c45.tealInk, 'start', '700'))
  for (const tx of [204, 236, 268, 300]) parts.push(cell4Line(tx, 214, tx, 184, c45.green, 3))
  parts.push(cell4Txt(348, 200, 't-SNAREs (target)', 10.5, c45.green, 'start', '700'))
  parts.push(cell4Arrow(150, 190, 150, 214, c45.red, 2.4))
  parts.push(cell4Txt(120, 196, 'zipper', 10, c45.red, 'middle', '700'))
  parts.push(cell4Arrow(250, 244, 250, 288, c45.green, 2.8))
  parts.push(cell4Txt(250, 310, 'fusion — the membranes become one; NSF then untangles the zip for reuse', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4Ring(120, 268, 16, c45.white, c45.red, 2.4))
  parts.push(cell4Txt(120, 273, 'NSF', 9.5, c45.red, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonCell405: Lesson = {
  id: 'cell-membrane-assembly-and-protein-targeting',
  number: '4.5',
  title: 'Membrane Assembly and Protein Targeting',
  concepts: [
    'signal peptide',
    'signal recognition particle',
    'Sec61 translocon',
    'COPII',
    'COPI',
    'clathrin',
    'KDEL retrieval',
    'SNARE',
  ],
  objectives: [
    'State the signal hypothesis and replay its four stages: signal emergence, SRP capture with elongation paused, docking at Sec61, and synthesis resumed into the lumen',
    'Recompute the insulin arithmetic end to end: 110 − 24 = 86, 86 − 51 = 35, 21 + 30 = 51, and both rebuilds (24 + 51 + 35 = 110; 21 + 30 + 35 = 86)',
    'Assign every vesicle to its coat: COPII forward (ER→Golgi, Sar1-GTP), COPI backward (Golgi→ER, Arf1-GTP), clathrin down (TGN→endosome and plasma-membrane endocytosis)',
    'Explain the retrieval tags KDEL (luminal residents) and KKXX (membrane residents) and argue why statistical sorting plus retrieval is an honest system',
    'Describe the SNARE zipper — v-SNARE and t-SNARE winding together — and NSF’s role in untangling the zip so the machinery can be reused',
    'Close the chapter’s five-station map — envelope gates, ER workshops, Golgi sorting, lysosomal recycling, vesicular traffic — into one answer for the systems question',
  ],
  prerequisites: ['cell-lysosomes-and-vacuoles'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening — the whole system's traffic rules in one lesson          */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Chapter 4 has walked the endomembrane system station by station: the envelope and its pores, the two faces of the ER, the Golgi’s sorting craft, and the lysosomes that finish the work. One question has been left hanging at every station, and this lesson answers it. How does a protein — a string of amino acids that did not exist a minute ago — know where it belongs? A digestive enzyme must cross two membranes to reach the extracellular space; a lysosomal hydrolase must reach the lysosome; an ER resident must stay in the ER it was made in. The molecules are made at the same kind of ribosome, in the same part of the cytosol, at the same moment. What distinguishes them is not where they are made but what they say about themselves.',
    },
    {
      kind: 'para',
      text: 'The answer, worked out in the 1970s and confirmed in every decade since, is that the address is written into the protein itself, as a stretch of amino acid sequence, and that a set of dedicated reading machines — a particle, a channel, three coats of vesicle protein, and a pair of docking filaments — turns those addresses into traffic. This lesson closes the chapter’s five stations into one map. The envelope gates of lesson 4.1, the ER workshops of lesson 4.2, the Golgi sorting desk of lesson 4.3 and the lysosomal recycling of lesson 4.4 are all, in the end, served by the same courier service: vesicles that bud, wear coats that choose the lane, dock by zippering, and fuse. Here we watch the whole service run at once, and we follow one famous cargo — the hormone insulin — through every station, counting its residues at each cut.',
    },
    {
      kind: 'para',
      text: 'The route, in six movements: the signal hypothesis, the lesson’s spine, which explains how a NEW protein finds the ER while it is still being built; the insulin arithmetic, the chapter’s most-examined piece of bookkeeping, from 110 amino acids to the 51-residue hormone; the coat census, three families of vesicle coat and the three directions they serve; the docking craft, SNAREs and NSF and the retrieval tags that make the system honest; the chapter’s map closed into one table; and the worked illustrations that turn all of it into exam answers.',
    },

    /* ================================================================ */
    /* 2. the signal hypothesis                                          */
    /* ================================================================ */
    { kind: 'heading', text: 'The Signal Hypothesis: the Address Is in the Sequence' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The signal hypothesis',
      text: 'A protein bound for the secretory pathway carries, near its N-terminus, a signal peptide of 15–30 hydrophobic amino acid residues. As this peptide emerges from a free ribosome, the signal recognition particle (SRP) binds it, pauses further translation, and escorts the entire ribosome–chain–SRP complex to the ER membrane, where the SRP docks the ribosome onto the Sec61 translocon. Translation resumes, now through the channel and INTO the ER lumen, and the signal peptide is cleaved off inside. Thus, a protein’s destination is specified by a sequence it carries, not by where it happens to be made.',
    },
    {
      kind: 'para',
      text: 'Walk the four stages slowly, because the exam asks them in order and each stage has a job. Stage one: the ribosome is free in the cytosol, translating a new chain from its messenger RNA. If the protein is cytosolic — a glycolysis enzyme, a cytoskeletal fiber — nothing special happens and the chain folds in the cytosol where it was born. But if the first stretch out of the ribosome is a run of 15–30 mostly hydrophobic residues, something decisive begins: that run is a signal peptide, an address label physically at the chain’s front door. Stage two: the SRP finds it. The SRP is a small but elaborate particle — one molecule of 7SL RNA, about 300 nucleotides long, wrapped with six proteins — and its pocket grips the hydrophobic signal while a second surface grips the ribosome itself. In that bound state elongation PAUSES: the chain stops growing, which is the whole trick, because a secreted protein allowed to finish folding in the watery cytosol would be very hard to smuggle across a membrane later.',
    },
    {
      kind: 'para',
      text: 'Stage three: the paused complex finds the ER. The SRP, ribosome and all, docks at an ER-membrane receptor, and the ribosome is handed to the Sec61 translocon — a gated channel protein complex set into the ER membrane. The translocon is the gate the envelope’s pores were to the nucleus: a hole that opens only for the right customer. Stage four: with the ribosome clamped onto the channel, the pause is released and translation resumes — but the growing chain now threads directly INTO the ER lumen as it is made. The signal peptide, its address served, is cleaved off by an enzyme on the lumenal face, and the rest of the protein is synthesized, folded and in some cases sugar-tagged in the ER’s interior without ever seeing the cytosol. Figure 1 draws all four stages; the pause-and-dock timing is a matter of seconds in the living cell, and the exact span depends on the system studied — the census of the particle, not the stopwatch, is the pinned fact.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the signal handshake. A free ribosome begins a new chain (1); the SRP grips the emerging signal peptide and pauses elongation (2); the complex docks and the ribosome is seated on the Sec61 translocon (3); translation resumes into the lumen and the signal is cleaved (4).',
      svg: cell4Fig1({ aria: 'Four panels. Panel one: a free ribosome with a new chain emerging, an orange signal peptide segment at its front. Panel two: the SRP particle grips the signal and a red badge reads elongation paused. Panel three: the ribosome is seated on a green channel labelled Sec61 set in the ER membrane. Panel four: the chain threads through the channel into the ER lumen, a small orange circle labelled signal cleaved floats free, and a badge reads translation resumed.' }),
    },
    {
      kind: 'para',
      text: 'Notice what the hypothesis claims and does not claim. It does not claim the ER reaches out and pulls proteins in; it claims the protein announces itself, mid-translation, and the machinery responds to the announcement. That is why the same ribosome can make a cytosolic protein and a secreted protein: the difference is entirely in the sequence, and the readers are standing by. It also explains a structural fact from lesson 4.2: the ribosomes stud the ROUGH ER precisely because docked ribosomes are what roughness is. The signal hypothesis therefore closes two loops at once — how a protein finds the ER, and why the ER has two faces at all.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1975 to 1999 — Blobel’s prediction and its prize',
      text: 'Günter Blobel proposed the signal hypothesis in 1975, with David Sabatini: that proteins carry intrinsic “address signals” and that a cellular machinery must exist to read them and thread the chain across the ER membrane. The proposal was audacious because it predicted machines nobody had seen — the SRP was purified only years later, and the Sec61 translocon later still. Twenty-four years after the prediction, the 1999 Nobel Prize in Physiology or Medicine was awarded to Blobel alone, the register’s way of saying the address-in-the-sequence idea had carried the field. Every targeting signal found since — KDEL, KKXX, the M6P tag of lesson 4.3 — is a descendant of that first claim.',
    },
    {
      kind: 'derivation',
      title: 'The window in nanometres: why a signal peptide must be 15–30 residues',
      statement: 'A signal peptide must present a hydrophobic face long enough to be gripped by the SRP and trusted by the Sec61 gate. Using the chapter 3 helix ruler — 3 nm per 22 residues, or about 0.136 nm per residue — price both ends of the 15–30 window and compare it with the bilayer’s ~5 nm core.',
      steps: [
        {
          label: 'Convert the ruler',
          formula: '\\frac{3\\ \\text{nm}}{22\\ \\text{residues}} \\approx 0.136\\ \\text{nm per residue}',
          explanation: 'The chapter 3 arithmetic: an alpha helix raises 0.136 nm per residue along its axis. Any run of residues has a length in nanometres, and hydrophobic runs are no exception.',
        },
        {
          label: 'Price the window’s low end',
          formula: '15 \\times 0.136 \\approx 2.0\\ \\text{nm}',
          explanation: 'Fifteen hydrophobic residues span about 2.0 nm — enough to bury a face deep in the bilayer and present a stable, greasy patch for the SRP pocket.',
        },
        {
          label: 'Price the window’s high end',
          formula: '30 \\times 0.136 \\approx 4.1\\ \\text{nm}',
          explanation: 'Thirty residues span about 4.1 nm — reaching across most of the ~5 nm core, the scale of a membrane-spanning helix; the signal window and the transmembrane window overlap by design.',
        },
        {
          label: 'Reject a stub',
          formula: '5 \\times 0.136 \\approx 0.7\\ \\text{nm}',
          explanation: 'A hypothetical 5-residue signal spans about 0.7 nm — under a tenth of the core’s width and far too short to be gripped or gated; the order of magnitude rules it out.',
        },
      ],
      result: 'The window prices at $15 \\times 0.136 \\approx 2.0\\ \\text{nm}$ to $30 \\times 0.136 \\approx 4.1\\ \\text{nm}$ — hydrophobic runs of tens of residues, exactly the scale a bilayer gate can trust.',
    },

    /* ================================================================ */
    /* 3. insulin — the full arithmetic                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Insulin: the Full Arithmetic of One Address' },
    {
      kind: 'para',
      text: 'Now run the hypothesis on a concrete cargo, the one every exam loves: insulin, the hormone that admits glucose into cells, made by the beta cells of the pancreas and shipped out through the very secretory path this chapter has been describing. Insulin is the cleanest worked example in cell biology because every step of its processing changes a COUNTABLE length, and the counts must balance. The chain as it emerges from the ribosome — the product of one message, one signal peptide included — is called preproinsulin, and it is 110 amino acids long. The first 24 of those are the signal peptide itself: a textbook specimen of the 15–30 hydrophobic window, gripping the SRP, pausing the ribosome, opening Sec61, and then cut away in the lumen.',
    },
    {
      kind: 'derivation',
      title: 'The insulin chain arithmetic: 110 in, 51 out',
      statement: 'Preproinsulin is 110 amino acids. The signal peptide is 24 residues and is cleaved in the ER lumen; later, in the secretory path, the C-peptide is excised and insulin emerges as two chains, A and B. Verify every step and rebuild the precursor.',
      steps: [
        {
          label: 'Cut 1 — the signal peptide leaves',
          formula: '110 - 24 = 86',
          explanation: 'Cleavage of the 24-aa signal peptide inside the ER lumen converts the 110-aa preproinsulin into the 86-aa proinsulin. The address is spent; the remaining chain folds into its working shape.',
        },
        {
          label: 'Cut 2 — the C-peptide leaves',
          formula: '86 - 35 = 51',
          explanation: 'Proinsulin is one chain with three segments: the B chain, a connecting C-peptide, and the A chain. Proteases in the secretory path excise the C-peptide — 35 residues — leaving the mature hormone.',
        },
        {
          label: 'The hormone is two chains',
          formula: '21 + 30 = 51',
          explanation: 'The 51 remaining residues split as the A chain (21 residues) and the B chain (30 residues), held together by disulphide bridges — two between the chains and one within the A chain.',
        },
        {
          label: 'Rebuild — the counts must balance',
          formula: '24 + 51 + 35 = 110, \\qquad 21 + 30 + 35 = 86',
          explanation: 'Signal + hormone + C-peptide rebuilds the precursor; A + B + C-peptide rebuilds proinsulin. An examiner checks the ladder both ways — forward and by rebuild — and both must close.',
        },
      ],
      result: 'The ladder closes: $110 - 24 = 86$, then $86 - 35 = 51$ with $21 + 30 = 51$ — preproinsulin 110 aa, proinsulin 86 aa, insulin 51 residues, the C-peptide carrying the 35 in between.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the insulin arithmetic ladder. Two cuts and two discarded pieces: the 24-aa signal peptide at the ER, the 35-residue C-peptide in the secretory path; the ledger on the right verifies each step and rebuilds both. Kept: 51 of 110 residues (~46.4%). Discarded: 59 (~53.6%).',
      svg: cell4Fig2({ aria: 'A ladder of three boxes on the left: preproinsulin 110 amino acids, proinsulin 86 amino acids, insulin 51 residues A twenty one plus B thirty. Red arrows between the boxes are labelled cut one signal peptidase removes the 24 amino acid signal peptide and cut two proteases excise the 35 residue C peptide, with two red cards listing the discarded pieces. A green ledger card on the right prints cut one 110 minus 24 equals 86, cut two 86 minus 35 equals 51, hormone 21 plus 30 equals 51, and the two rebuilds, plus the kept share 51 of 110 about 46.4 percent and discarded 59 about 53.6 percent.' }),
    },
    {
      kind: 'para',
      text: 'Two details of the ladder deserve their own sentences. First, the C-peptide is not packaging rubbish: it is the spacer that let proinsulin fold correctly in the first place — the A and B chains need the connecting segment between them to align the cysteines that will form the disulphide bridges — and in fact C-peptide is secreted alongside insulin and is clinically useful: measuring it distinguishes real beta-cell insulin production from injected insulin, since injections carry no C-peptide. Second, the arithmetic of shares: the mature hormone keeps 51 of the 110 residues, about 46.4 percent; the discarded pieces — 24 + 35 = 59 residues, about 53.6 percent — are more than half the precursor. The cell spends most of its insulin translation on addresses and spacers, which is the general lesson of this whole lesson: a secreted protein’s sequence is full of instructions that are read and thrown away.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic trap: stopping at proinsulin',
      text: 'The single most common exam error in this topic is computing 110 − 24 = 86 and calling 86 the insulin number. 86 is PROinsulin — the folded one-chain precursor. The hormone is 51: a second cut removes the 35-residue C-peptide, and 51 splits as A(21) + B(30). A second trap is the direction of the rebuild: 24 + 51 + 35 = 110 checks the precursor, while 21 + 30 + 35 = 86 checks proinsulin. Write both, and label which is which.',
    },

    /* ================================================================ */
    /* 4. the coat census                                                */
    /* ================================================================ */
    { kind: 'heading', text: 'The Coat Census: Three Families, Three Directions' },
    {
      kind: 'para',
      text: 'A protein in the ER lumen is at the bus station but not yet on a bus. The buses are vesicles — small membrane bubbles that bud off one compartment and fuse with the next — and every vesicle wears a coat: a cage of protein assembled on the cytosolic face of the membrane that does two jobs at once. The coat shapes the flat membrane into a bud and pinches it off, and it chooses the cargo, since coat proteins bind only the cargo receptors and address tags of their own lane. The census is short enough to memorize and important enough to be asked every year: three coat families, three directions.',
    },
    {
      kind: 'table',
      caption: 'The coat census: each family, its GTP switch, its lane, and the cargo it is famous for carrying.',
      head: ['Coat', 'GTP switch', 'Lane (direction)', 'Typical cargo'],
      rows: [
        ['COPII', 'Sar1-GTP', 'ER → Golgi (anterograde)', 'newly made secretory and membrane proteins leaving the ER'],
        ['COPI', 'Arf1-GTP', 'Golgi → ER (retrograde)', 'escaped ER residents carrying KDEL or KKXX, returned home'],
        ['clathrin', 'Arf-family GTPases at the donor membrane', 'TGN → endosome, and plasma membrane → endosome (endocytosis)', 'M6P-tagged lysosomal enzymes; LDL and receptors at the cell surface'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the three-lane traffic map. COPII (green) carries new proteins forward from ER to Golgi; COPI (orange) carries escaped residents back; clathrin (amber) runs the two downward lanes — TGN to endosome, and endocytosis in from the plasma membrane. A dashed lane marks exocytosis out.',
      svg: cell4Fig3({ aria: 'A traffic map with the ER as a box on the left, the Golgi as a box on the right, the endosome below right and the plasma membrane below left. A thick green arrow labelled COPII Sar1-GTP runs from ER to Golgi; a thick orange arrow labelled COPI Arf1-GTP runs back from Golgi to ER carrying escaped residents with KDEL and KKXX; an amber arrow labelled clathrin runs from the Golgi down to the endosome for M6P-tagged enzymes; a second amber arrow labelled clathrin endocytosis runs from the plasma membrane to the endosome carrying LDL; a dashed line marks the exocytosis lane out.' }),
    },
    {
      kind: 'para',
      text: 'Read the census as physics, not trivia. Each coat assembles when a small GTP-binding protein — Sar1 for COPII, Arf1 for COPI — is loaded with GTP at the donor membrane and flips its tail into the lipid bilayer; the coat builds on that anchor. Because GTP hydrolysis is built into the cycle, budding is self-timing: the coat assembles, captures cargo, pinches off, and then the GTP switch clicks off and the coat sheds, handing a naked vesicle to the docking machinery of the next section. The directions are as pinned as the names. COPII is the only way OUT of the ER — everything that leaves the ER in a vesicle leaves in COPII, which is why the exam phrase is “anterograde transport”. COPI is the way BACK — its famous run is retrieval, picking up ER residents that strayed into the Golgi, and it runs whether or not the Golgi asked. Clathrin never touches the ER-to-Golgi trunk at all: it works at the ends of the system, budding from the trans-Golgi network (TGN) toward the endosomes and budding inward from the plasma membrane in endocytosis.',
    },
    {
      kind: 'para',
      text: 'One family, two territories — that is the clathrin subtlety the exam likes. At the TGN it packs the lysosomal enzymes tagged with mannose-6-phosphate in lesson 4.3, dispatching them toward the endosome–lysosome line; at the plasma membrane it internalizes receptor–ligand pairs, the classic case being the LDL particle and its receptor, cholesterol’s delivery van being swallowed into the cell. Same cage protein, three names in a diagram, two jobs. And note what is NOT on the list: there is no fourth coat for exocytosis itself — the vesicles that leave the Golgi for the plasma membrane travel essentially uncoated after budding, which is why the dashed lane in Figure 3 carries no coat name.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Direction first, name second',
      text: 'Students mislabel the lanes under time pressure: COPII and COPI differ by one letter and by everything else. Lock the directions first — COPII out of the ER (anterograde), COPI back into it (retrograde), clathrin down to the endosomes and in from the surface — then attach the names. If the question says “escaped ER resident returned home”, the answer is COPI before you even finish reading; if it says “new protein leaving the ER”, it is COPII; if it says “LDL uptake” or “M6P enzymes to the lysosome”, it is clathrin.',
    },

    /* ================================================================ */
    /* 5. docking craft                                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Docking Craft: SNAREs, NSF, and the Retrieval Tags' },
    {
      kind: 'para',
      text: 'A naked vesicle in the cytosol is a letter without a stamp — it must still find the right membrane and fuse with it and only it. The craft that accomplishes this is a pair of complementary filament proteins called SNAREs. The vesicle’s membrane carries v-SNAREs; the target membrane carries matching t-SNAREs. When vesicle and target approach, the filaments from the two membranes wind around each other into a four-helix bundle — the zipper. Zipping is not decoration: each turn of the helical bundle physically pulls the two membranes a step closer, wrenching the lipid bilayers flush until they merge and the vesicle’s cargo is delivered. Membrane fusion, which thermodynamically should be nearly impossible — two stable bilayers do not merge on their own — is paid for by this protein zippering, one turn at a time.',
    },
    {
      kind: 'para',
      text: 'But a zipper that cannot be unzipped is a dead machine: after one fusion the SNARE bundle would be locked forever, the vesicle membrane incorporated, and the filaments spent. This is NSF’s job. NSF, with its cofactor SNAPs, pries the post-fusion bundle apart — an ATP-driven untangling — so the separated SNAREs return to their own membranes ready for another round. The docking craft is therefore a cycle, not a consumable: zip (fusion), unzip (NSF + ATP), reuse. The specificity question — what stops a vesicle from zipping with the wrong membrane — is answered by the matching itself: v-SNAREs and t-SNAREs pair like keys and locks, and Rab-family GTPases standing by on both membranes supervise the approach. The pairing is the address system’s last checkpoint.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the system must be honest: escape and fetch',
      text: 'No sorting stage is perfect. Every round of vesicular traffic, a few ER residents ride the wrong vesicle and escape into the Golgi; a few Golgi proteins stray; a few lysosomal enzymes miss the M6P tag. The endomembrane system does not pretend otherwise — its honesty is a second mechanism layered on the first. Residents of the ER lumen carry a C-terminal KDEL tetrapeptide; residents of the ER membrane carry a KKXX motif (two lysines, two arbitrary residues) on their cytosolic tail. A KDEL receptor in the Golgi catches escaped luminal residents, packs them into COPI vesicles, and ships them home; the KKXX motif is likewise read by the COPI machinery on the return lane. Sorting is statistical; retrieval makes it honest. Delete the tag, and the protein leaks away for good — which is exactly how experimenters proved the system exists.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the docking craft and its police. Left: v-SNAREs and t-SNAREs zipper a vesicle onto its target membrane until the bilayers fuse; NSF untangles the bundle so the SNAREs are reusable. Right: the escape-and-fetch run — an escaped KDEL-tagged resident is caught by its receptor in the Golgi and carried home by COPI.',
      svg: cell4Fig4({ aria: 'Two panels. Left panel, the zipper: a vesicle carries four orange v-SNARE pins that wind with four green t-SNARE pins on the target membrane below, a red arrow marks the zipper closing, a green arrow reads fusion cargo delivered, and a red circle labelled NSF stands by with the note that NSF untangles the zip so the SNAREs can be used again. Right panel, escape and fetch: the ER box on the left is labelled home of KDEL residents, the Golgi box on the right holds an escaped KDEL cargo dot; an orange arrow labelled COPI fetches carries it back; the panel ends with the lines sorting is statistical and retrieval makes the system honest, and a warning that deleting the tag or blocking COPI lets ER residents leak away.' }),
    },
    {
      kind: 'para',
      text: 'Assemble the whole craft into one sentence and you have the chapter’s machinery in miniature: a vesicle buds under its coat (which chose the lane and the cargo), sheds the coat, is escorted by Rab tethers to the right target, zippers itself down through v-SNARE and t-SNARE pairing, fuses, and is reset by NSF — while any passenger that took the wrong bus is caught by a retrieval tag and sent home on COPI. Every arrow on the chapter’s map is some part of that sentence.',
    },

    /* ================================================================ */
    /* 6. the chapter's map closed                                       */
    /* ================================================================ */
    { kind: 'heading', text: 'The Chapter’s Map, Closed' },
    {
      kind: 'para',
      text: 'Five lessons, five stations, one connected plant. The table below is the systems question of the exam, pre-answered: read down the columns and every station names its gatekeeper, its job and its hand-off — and notice that the hand-offs are all vesicular, which is why this lesson is the chapter’s closer rather than one more station among five.',
    },
    {
      kind: 'table',
      caption: 'The endomembrane system as five stations: what each station receives, what it does, and how cargo leaves it.',
      head: ['Station (lesson)', 'The job', 'The gate or the craft', 'Cargo leaves by'],
      rows: [
        ['Envelope and pores (4.1)', 'separate nucleus from cytosol; traffic RNA out and proteins in', 'the nuclear pore complex and its NLS signals', 'gated transport, not vesicles'],
        ['ER, two faces (4.2)', 'synthesize proteins (rough) and lipids, detox, store Ca2+ (smooth)', 'the Sec61 translocon fed by the SRP', 'COPII vesicles forward'],
        ['Golgi sorting (4.3)', 'modify sugars; tag lysosomal enzymes with M6P; sort destinations', 'cis entry, trans exit, the TGN dispatch desk', 'COPI back, clathrin down, exocytosis out'],
        ['Lysosomes and vacuoles (4.4)', 'digest and recycle at pH 4.5–5.0; the plant vacuole’s turgor', 'the M6P receptor and the endosome relay', 'content digested; membrane recycled'],
        ['Vesicular traffic (4.5)', 'move cargo between every station; target it; keep residents home', 'coats choosing lanes; SNARE zippering; KDEL and KKXX retrieval', 'fusion with the next station'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'signal peptide', def: 'a run of 15–30 hydrophobic residues at a new protein’s N-terminus that marks it for the ER; read by the SRP and cleaved in the lumen once its address is served.' },
        { term: 'signal recognition particle (SRP)', def: 'the cytosolic reader — one 7SL RNA of about 300 nucleotides plus six proteins — that binds an emerging signal peptide, pauses elongation, and docks the ribosome at the ER.' },
        { term: 'Sec61 translocon', def: 'the gated channel complex in the ER membrane through which a docked ribosome threads a growing chain INTO the lumen.' },
        { term: 'COPII', def: 'the coat, switched by Sar1-GTP, that buds vesicles from the ER to the Golgi — the anterograde lane, the only way out of the ER.' },
        { term: 'COPI', def: 'the coat, switched by Arf1-GTP, that buds vesicles from the Golgi back to the ER — the retrograde lane that runs retrieval.' },
        { term: 'clathrin', def: 'the coat of the system’s ends: budding from the TGN to endosomes (M6P enzymes) and inward from the plasma membrane (endocytosis, LDL).' },
        { term: 'KDEL retrieval', def: 'the C-terminal tetrapeptide marking ER luminal residents; a Golgi receptor catches escapees and COPI returns them home.' },
        { term: 'SNARE', def: 'the paired filament proteins — v-SNARE on the vesicle, t-SNARE on the target — whose zippering pulls two membranes into fusion; NSF untangles the bundle for reuse.' },
      ],
    },
    {
      kind: 'para',
      text: 'The synthesis, in one paragraph. A new protein is born either free in the cytosol (and stays there, or carries a different address for later) or bound for the secretory path, in which case its own first residues — a signal peptide — stop its birth at the ER wall, seat the ribosome on Sec61, and deliver it into the lumen. From there it travels exclusively by vesicle: COPII out of the ER, through the Golgi’s cis-to-trans assembly line, sorted at the TGN by coats and tags — M6P for the lysosome, nothing for the surface — and released or delivered. Every budding is a GTP switch; every docking is a SNARE zipper; every mistake is caught by a retrieval tag. The five stations of this chapter are five jobs, and the traffic is the thing that makes them one system.',
    },

    /* ================================================================ */
    /* 7. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Run the insulin arithmetic: from 110 residues to the 51-residue hormone, with every cut verified',
      steps: [
        'Sol. The setup: one message, one chain — preproinsulin — with a 24-aa signal peptide at its front; the exam wants each cut computed AND the counts rebuilt.',
        'Now, cut 1: the signal peptide is cleaved in the ER lumen, so the chain drops from 110 to $110 - 24 = 86$ residues — this is proinsulin, still one chain.',
        'So, cut 2: in the secretory path, proteases excise the C-peptide; the remaining hormone is $86 - 35 = 51$ residues, and the excised spacer is the 35-residue C-peptide.',
        'Check the split: the 51 residues are the A chain (21) plus the B chain (30) — $21 + 30 = 51$, the two chains held by disulphide bridges.',
        'Then rebuild both: signal + hormone + C-peptide gives $24 + 51 + 35 = 110$ (the precursor), and A + B + C-peptide gives $21 + 30 + 35 = 86$ (proinsulin) — the ladder closes in both directions.',
        'Hence: preproinsulin 110 aa → proinsulin 86 aa → insulin 51 = A(21) + B(30), discarding 24 + 35 = 59 residues on the way.',
      ],
      answer: '110 − 24 = 86 (proinsulin); 86 − 35 = 51 (insulin = A(21) + B(30)); rebuilds: 24 + 51 + 35 = 110 and 21 + 30 + 35 = 86.',
    },
    {
      kind: 'example',
      title: 'The SRP census: what one particle is made of, and what the pause buys — stated honestly',
      steps: [
        'Sol. The census is pinned; the timing is hedged — keep the two apart.',
        'Now the census: the SRP carries exactly one molecule of 7SL RNA, about 300 nucleotides long, and six proteins — $1 + 6 = 7$ parts in all.',
        'So its two grips: the RNA–protein pocket grips the hydrophobic signal peptide as it emerges from the ribosome, while a protein face grips the ribosome itself.',
        'And its one act: in the bound state elongation is PAUSED — the chain stops growing so that a secreted protein never finishes folding loose in the cytosol.',
        'Then the hand-off: the SRP–ribosome complex docks at the ER membrane, the ribosome is seated on the Sec61 translocon, the pause releases, and synthesis resumes into the lumen.',
        'The honest hedge: the pause lasts on the order of seconds, and the exact span varies with the system studied — the examinable facts are the census (1 RNA + 6 proteins) and the ORDER of stages, not a stopwatch reading.',
      ],
      answer: 'SRP = 1 × 7SL RNA (~300 nt) + 6 proteins; it grips signal and ribosome, pauses elongation, docks the ribosome at Sec61, and synthesis resumes into the lumen.',
    },
    {
      kind: 'example',
      title: 'Three cargoes, three lanes: predict the coat and direction for each',
      steps: [
        'Sol. The rule: name the cargo’s address, name its direction, and the coat follows — never the reverse.',
        'Case (i): an ER luminal enzyme carrying KDEL is found in the Golgi. Direction: back toward the ER (retrograde). Coat: COPI — a KDEL receptor packs it and Arf1-GTP powers the return bud.',
        'Case (ii): a digestive enzyme, freshly synthesized and folded, must leave the ER for the Golgi. Direction: forward (anterograde). Coat: COPII — the only vesicle lane out of the ER, switched on by Sar1-GTP.',
        'Case (iii): an LDL particle circulating outside the cell must enter it. Direction: inward from the plasma membrane. Coat: clathrin — the endocytosis lane, carrying the LDL–receptor pair into an endosome.',
        'Cross-check the census: COPII out, COPI back, clathrin down — three families, three directions, and case (iii) shows clathrin’s second territory beyond the TGN-to-endosome run.',
      ],
      answer: '(i) KDEL escapee → COPI, Golgi→ER; (ii) new secretory protein → COPII, ER→Golgi; (iii) LDL → clathrin, plasma membrane→endosome.',
    },

    /* ================================================================ */
    /* formulas + exam corner                                            */
    /* ================================================================ */
    {
      kind: 'formula',
      name: 'The insulin chain ladder',
      latex: '110 \\;\\xrightarrow{-\\,24}\\; 86 \\;\\xrightarrow{-\\,35}\\; 51 = A(21) + B(30)',
      note: 'cut 1 in the ER lumen (signal peptide), cut 2 in the secretory path (C-peptide); rebuilds 24 + 51 + 35 = 110 and 21 + 30 + 35 = 86.',
    },
    {
      kind: 'formula',
      name: 'The coat census',
      latex: '\\text{COPII}: \\text{ER}\\to\\text{Golgi}, \\quad \\text{COPI}: \\text{Golgi}\\to\\text{ER}, \\quad \\text{clathrin}: \\text{TGN}\\to\\text{endosome} + \\text{endocytosis}',
      note: 'Sar1-GTP switches COPII; Arf1-GTP switches COPI; clathrin works at the TGN and the plasma membrane.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson is asked',
      text: 'NEET asks the secretory path as a sequence: signal peptide → SRP → Sec61 → ER → Golgi → vesicle → release, and the insulin ladder as pure arithmetic — 110, 24, 86, 35, 51, with the rebuild as the tiebreaker between options. The MCAT’s biochemistry section asks protein targeting directly: the signal hypothesis is a named MCAT line, and “what if the signal peptide is deleted or left on” is a standard MCAT-style passage question. IBO sets vesicular traffic at the molecular level — coat families and their GTP switches, SNARE zippering, and the KDEL/KKXX retrieval logic as an experimental-design item. IB and A-Level papers ask the “outline the route of a secreted protein” essay, and AP Biology frames the same as a signal-transmission-to-destination question; the five-station table above is the answer skeleton for all of them.',
    },

    /* ================================================================ */
    /* quiz — key pinned [0, 4, 2, 1, 0]                                 */
    /* ================================================================ */
    {
      kind: 'quiz',
      title: 'Membrane Assembly and Protein Targeting — five quick checks',
      items: [
        {
          q: 'The moment the SRP’s pocket binds an emerging signal peptide, what does the SRP do?',
          options: [
            'it pauses translation and escorts the ribosome to the ER membrane',
            'it degrades the signal peptide to stop the protein being made',
            'it speeds up elongation so the chain finishes faster',
            'it adds sugar chains to the growing protein in the cytosol',
            'it folds the protein into its final three-dimensional shape',
          ],
          answer: 0,
          explain: 'The SRP’s bound state PAUSES elongation and its second surface escorts the whole ribosome complex to the ER, where it is handed to Sec61 — that is the entire point of the pause: a secreted protein must not finish folding loose in the cytosol. Option B invents degradation; option C reverses the effect; option D confuses the SRP with ER-lumen glycosylation; option E is chaperone work, not SRP work.',
        },
        {
          q: 'Preproinsulin is 110 amino acids and its signal peptide is 24 residues. After both processing cuts (the signal peptide removed, then the 35-residue C-peptide excised), the mature hormone is:',
          options: [
            '86 residues — one chain',
            '75 residues',
            '61 residues',
            '110 residues — nothing is removed',
            '51 residues — A(21) + B(30)',
          ],
          answer: 4,
          explain: 'Two cuts, two subtractions: 110 − 24 = 86 (proinsulin, one chain), then 86 − 35 = 51, and the 51 splits as the A chain (21) + B chain (30). Option A stops at proinsulin — the classic trap. Options B and C are arithmetic debris that survive no rebuild. Option D ignores both cuts; the rebuild 24 + 51 + 35 = 110 shows exactly 59 residues are discarded.',
        },
        {
          q: 'Which pairing of vesicle coat and traffic direction is correct?',
          options: [
            'COPII buds from the Golgi back to the ER',
            'COPI buds from the ER forward to the Golgi',
            'clathrin buds from the TGN toward the endosome',
            'COPII buds inward from the plasma membrane in endocytosis',
            'clathrin buds from the ER and carries secretory cargo forward',
          ],
          answer: 2,
          explain: 'Clathrin works at the system’s ends: budding from the TGN toward endosomes (M6P-tagged lysosomal enzymes) and inward from the plasma membrane in endocytosis (LDL). Options A and B swap the two trunk lanes — it is COPII that runs ER→Golgi (anterograde) and COPI that returns Golgi→ER (retrograde). Option D gives COPII clathrin’s endocytic territory; option E gives clathrin COPII’s ER exit lane.',
        },
        {
          q: 'An ER luminal enzyme, complete with its KDEL tag, is detected in the Golgi. What happens to it?',
          options: [
            'it is left there, since the Golgi is now its home',
            'a KDEL receptor catches it and a COPI vesicle carries it back to the ER',
            'it is sent to the lysosome and digested as foreign material',
            'clathrin vesicles carry it to the plasma membrane for secretion',
            'Sec61 threads it back out into the cytosol for refolding',
          ],
          answer: 1,
          explain: 'This is the escape-and-fetch design: sorting is statistical, so residents escape every round, and retrieval makes the system honest — the KDEL receptor in the Golgi packs the escapee into a COPI vesicle on the retrograde, Arf1-GTP lane. Option A contradicts the retrieval machinery. Option C invents a degradation verdict. Option D confuses retrieval with secretion. Option E misuses Sec61, whose job is import at synthesis time, not retrieval.',
        },
        {
          q: 'Blobel’s signal hypothesis — the work behind the 1999 Nobel Prize — claims that:',
          options: [
            'a protein’s own N-terminal sequence carries the address that routes it to the ER',
            'the Golgi writes targeting addresses onto proteins after translation ends',
            'the ER recognizes finished proteins by their final three-dimensional shape',
            'vesicles choose their cargo at random and correctness is luck',
            'the signal peptide stays attached to the mature secreted protein forever',
          ],
          answer: 0,
          explain: 'The hypothesis, proposed in 1975, says targeting information is IN the sequence: a 15–30-residue hydrophobic signal peptide at the N-terminus is read mid-translation by the SRP, which routes the ribosome to Sec61. Option B reverses the logic — tags like M6P are added later, but the ER address is intrinsic and read at birth. Option C is false: the shape does not exist yet when targeting happens. Option D contradicts coat-based cargo selection. Option E is wrong — the signal is cleaved off in the lumen once its address is served.',
        },
      ],
    },

    /* ================================================================ */
    /* exercises — 15 questions, L1..L6 = 2/3/3/3/2/2                    */
    /* ================================================================ */
    {
      kind: 'exercises',
      title: 'Exercises — Membrane Assembly and Protein Targeting',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the three vesicle coat families of the endomembrane system and give each one’s lane (source → destination).',
              solution: [
                'Sol. A recall of the census — three families, three directions.',
                'Now, family one: COPII — it buds vesicles FROM the ER TO the Golgi, the anterograde lane, switched by Sar1-GTP.',
                'So, family two: COPI — it buds FROM the Golgi back TO the ER, the retrograde lane, switched by Arf1-GTP.',
                'And, family three: clathrin — it buds from the TGN toward the endosome, and inward from the plasma membrane in endocytosis.',
                'Hence: COPII out, COPI back, clathrin down — three families, three directions.',
              ],
              answer: 'COPII: ER→Golgi (anterograde, Sar1-GTP); COPI: Golgi→ER (retrograde, Arf1-GTP); clathrin: TGN→endosome and plasma-membrane endocytosis.',
            },
            {
              q: 'Preproinsulin is 110 amino acids with a 24-residue signal peptide, and the C-peptide is 35 residues. Compute the length of proinsulin and of the mature hormone, and give the hormone’s two chains.',
              figures: [{ caption: 'The ladder as bars: 110 → 86 → 51 with the discarded pieces (the 24-aa signal, the 35-residue C-peptide) drawn to scale in red.', svg: cell4S1({ aria: 'Three horizontal bars drawn to one scale: a 110-unit bar labelled preproinsulin, an 86-unit bar labelled proinsulin followed by a 24-unit red segment labelled signal, and a 51-unit bar labelled insulin A twenty one plus B thirty followed by a 35-unit red segment labelled C peptide. Beneath, the arithmetic: 110 minus 24 equals 86, 86 minus 35 equals 51, 21 plus 30 equals 51, and the rebuild 24 plus 51 plus 35 equals 110.' }) }],
              solution: [
                'Sol. Two cuts, two subtractions — the ladder forward.',
                'Now, cut 1: the signal peptide is cleaved in the ER lumen, so proinsulin is $110 - 24 = 86$ amino acids.',
                'So, cut 2: the C-peptide is excised in the secretory path, leaving the hormone at $86 - 35 = 51$ residues.',
                'And the split: the 51 residues form two chains, the A chain of 21 and the B chain of 30, since $21 + 30 = 51$.',
                'Hence: proinsulin 86 aa; insulin 51 residues = A(21) + B(30).',
              ],
              answer: 'Proinsulin = 110 − 24 = 86 aa; insulin = 86 − 35 = 51 residues, as A(21) + B(30).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A newly translated chain begins with a stretch of 22 mostly hydrophobic residues at its N-terminus. Is this within the signal-peptide window, which machinery responds, and what happens to translation?',
              solution: [
                'Sol. One window check, then the machinery in order.',
                'Now the check: signal peptides run 15–30 hydrophobic residues, and 22 lies inside that window — $15 \\le 22 \\le 30$ — so the stretch qualifies as a signal peptide.',
                'So the reader: the SRP — one 7SL RNA plus six proteins — grips the emerging signal as soon as it clears the ribosome.',
                'And the act: elongation is PAUSED while the SRP escorts the ribosome to the ER and seats it on the Sec61 translocon.',
                'Then the release: with the ribosome clamped to the channel, translation resumes into the lumen, and the signal is cleaved off inside.',
                'Hence: yes, 22 residues is a valid signal; SRP capture, pause, dock at Sec61, resume into the lumen.',
              ],
              answer: 'Yes — 22 lies within the 15–30 hydrophobic window; the SRP binds, pauses elongation, docks the ribosome at Sec61, and synthesis resumes into the lumen.',
            },
            {
              q: 'Treat the 110-aa preproinsulin chain as three parts: the 24-aa signal peptide, the 51-residue hormone, and the 35-residue C-peptide. Compute each part’s share of the precursor and verify the parts sum to the whole.',
              solution: [
                'Sol. Three shares, one sum — the precursor as a budget.',
                'Now the signal’s share: $\\frac{24}{110} \\approx 0.218$, about 21.8% of the precursor spent on the address.',
                'So the hormone’s share: $\\frac{51}{110} \\approx 0.464$, about 46.4% — the part the body actually uses.',
                'And the C-peptide’s share: $\\frac{35}{110} \\approx 0.318$, about 31.8% spent on the folding spacer.',
                'Check the sum: $0.218 + 0.464 + 0.318 = 1.000$, or residue-for-residue $24 + 51 + 35 = 110$ — the ladder closes.',
                'Hence: 21.8% + 46.4% + 31.8% = 100% — the address and the spacer together outweigh the hormone.',
              ],
              answer: 'Signal 24/110 ≈ 21.8%; hormone 51/110 ≈ 46.4%; C-peptide 35/110 ≈ 31.8%; the shares sum to 100% (24 + 51 + 35 = 110).',
            },
            {
              q: 'State the SRP’s composition exactly, and explain why pausing elongation — rather than finishing the protein first and importing it later — is the sensible design.',
              solution: [
                'Sol. The census first, then the design argument.',
                'Now the census: the SRP carries one 7SL RNA of about 300 nucleotides and six proteins — $1 + 6 = 7$ parts.',
                'So the design problem: a secreted protein is hydrophobic along much of its length; finished and folded loose in the WATERY cytosol, it would aggregate or misfold, and a folded, bulky particle cannot pass through Sec61.',
                'And the fix: the pause holds the chain small and unfolded at the point where Sec61 can accept it — the chain threads into the lumen AS it is made, co-translational import.',
                'Then the hedge: the pause spans seconds, with the exact timing varying by system — the pinned facts are the census and the order of stages.',
                'Hence: 1 × 7SL RNA (~300 nt) + 6 proteins; the pause keeps the chain threadable — finish-first would strand the protein in the wrong compartment.',
              ],
              answer: 'SRP = one 7SL RNA (~300 nt) + six proteins; pausing keeps the nascent chain short and unfolded so it can thread co-translationally through Sec61 instead of folding (and jamming) in the cytosol.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For each cargo, name the coat and the lane: (i) a lysosomal hydrolase, freshly tagged with M6P, at the TGN; (ii) an ER membrane protein carrying KKXX, found straying in the Golgi membrane; (iii) a newly synthesized membrane protein that has just folded in the ER and must leave it.',
              figures: [{ caption: 'The three-lane map, compact: COPII forward, COPI back, clathrin down — read the cargo’s direction and the coat follows.', svg: cell4S2({ aria: 'A compact traffic map: the ER box and the Golgi box on top joined by a green arrow labelled COPII Sar1-GTP forward and an orange arrow labelled COPI Arf1-GTP fetch home; below, the endosome box and the plasma membrane box, joined to the Golgi by an amber arrow labelled clathrin TGN to endosome, and to the endosome by a second amber arrow labelled clathrin endocytosis. The caption line reads: secreted enzyme COPII forward, escaped ER resident COPI back, LDL at the border clathrin in.' }) }],
              solution: [
                'Sol. Three cargoes, three directions — assign each before naming the coat.',
                'Case (i): the hydrolase’s M6P tag is the lysosome-bound address, and its position is the TGN — direction downward to the endosome; coat: clathrin.',
                'Case (ii): KKXX is an ER-resident address read on the retrograde lane — direction back to the ER; coat: COPI, switched by Arf1-GTP.',
                'Case (iii): the protein must EXIT the ER — the anterograde lane, the only way out; coat: COPII, switched by Sar1-GTP.',
                'Cross-check: no lane serves two coats — COPII out, COPI back, clathrin down — so each cargo lands on exactly one coat.',
                'Hence: (i) clathrin, TGN→endosome; (ii) COPI, Golgi→ER; (iii) COPII, ER→Golgi.',
              ],
              answer: '(i) clathrin — TGN→endosome; (ii) COPI — Golgi→ER (retrieval); (iii) COPII — ER→Golgi (anterograde).',
            },
            {
              q: 'The two rebuilds of the insulin ladder are 24 + 51 + 35 = 110 and 21 + 30 + 35 = 86. State precisely what each equation says physically, and why an examiner checks the ladder in both directions.',
              solution: [
                'Sol. Two rebuilds, two stories — and the reason both are checked.',
                'Now the first rebuild: $24 + 51 + 35 = 110$ is the PRECURSOR’S ledger — signal peptide (cut away in the ER lumen) + mature hormone + C-peptide (cut away in the secretory path) together rebuild preproinsulin.',
                'So the second: $21 + 30 + 35 = 86$ is PROINSULIN’S ledger — A chain + B chain + C-peptide rebuild the one-chain precursor after the signal is gone.',
                'And the physical reading: the two equations differ by exactly the 24 signal residues, which is the arithmetic fingerprint of cut 1.',
                'Then the examiner’s reason: forward arithmetic (110 → 86 → 51) can be answered by pattern memory; rebuilds force real bookkeeping — a wrong cut length breaks the sum immediately.',
                'Hence: rebuild 1 audits the precursor, rebuild 2 audits proinsulin; the 24-residue gap between them is the signal peptide, counted.',
              ],
              answer: '24 + 51 + 35 = 110 rebuilds preproinsulin (signal + hormone + C-peptide); 21 + 30 + 35 = 86 rebuilds proinsulin (A + B + C-peptide); the 24-residue difference between them is the signal peptide — rebuilds catch cut-length errors the forward ladder hides.',
            },
            {
              q: 'Contrast the two ER retrieval addresses: KDEL and KKXX. For each, state which residents carry it, where the address sits in the protein, who reads it, and which coat performs the fetch.',
              solution: [
                'Sol. Two tags, two compartments of the same organelle — the lumen and the membrane.',
                'Now KDEL: carried by SOLUBLE residents of the ER lumen (chaperones and other housekeeping enzymes), as a C-terminal tetrapeptide — Lys-Asp-Glu-Leu at the chain’s very end, inside the lumen.',
                'So its reader: the KDEL receptor, patrolling the Golgi lumen, binds the escaped resident and packs it into a budding vesicle.',
                'And its courier: COPI — the retrograde, Arf1-GTP lane — carries the receptor–cargo complex back to the ER.',
                'Then KKXX: carried by MEMBRANE residents of the ER, on their cytosolic C-terminal tail — two lysines followed by two arbitrary residues, facing the cytosol where coats can read them.',
                'And its courier: the COPI machinery likewise recognizes the KKXX motif directly on the return lane — no soluble receptor needed for a membrane-embedded address.',
                'Hence: KDEL — luminal residents, C-terminal in the lumen, caught by the KDEL receptor, fetched by COPI; KKXX — membrane residents, cytosolic tail, read by the COPI machinery itself.',
              ],
              answer: 'KDEL: soluble luminal residents, C-terminal tetrapeptide inside the lumen, read by the Golgi KDEL receptor, fetched by COPI. KKXX: membrane residents, cytosolic tail motif (two lysines), read by the COPI machinery directly, same retrograde fetch.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A mutant digestive enzyme is synthesized with NO signal peptide — the coding sequence starts directly at the enzyme’s fold. Trace its fate step by step, and name which of the five stations of the chapter it never visits.',
              solution: [
                'Sol. No address, no reader — trace the default path.',
                'Now the birth: with no signal peptide there is nothing for the SRP to bind, so the ribosome is never paused and never docks at Sec61.',
                'So the synthesis: the whole enzyme is made on a FREE ribosome in the cytosol and folds there — it is a cytosolic protein by default, regardless of what it was meant to be.',
                'And the stations skipped: it never enters the ER lumen (no Sec61 passage), so it is never COPII-loaded, never sees the Golgi’s sugar editors, and never reaches the lysosome relay or the exocytosis lane.',
                'Then the verdict: secretion fails completely — the protein accumulates in the cytosol, and the cell’s secretory machinery is never even told it exists.',
                'Hence: cytosol only; the enzyme never visits the ER, Golgi, endosome or exterior — one missing address strands the entire route.',
              ],
              answer: 'No signal → no SRP capture, no Sec61, no ER entry: the enzyme folds in the cytosol and stays there; it never visits the ER, the Golgi, the lysosomal relay or the extracellular space.',
            },
            {
              q: 'Of the 110 residues of preproinsulin, the mature hormone keeps 51. Compute the discarded residue count and both percentages (kept and discarded), and give one sentence on what the discarded majority buys.',
              solution: [
                'Sol. One subtraction, two shares, one reading.',
                'Now the discard: $24 + 35 = 59$ residues are removed as the signal peptide and the C-peptide.',
                'So the kept share: $\\frac{51}{110} \\approx 0.464$ — about 46.4% of the precursor survives as hormone.',
                'And the discarded share: $\\frac{59}{110} \\approx 0.536$ — about 53.6% is spent, so MOST of the translation is instruction, not product.',
                'Then the reading: the discarded majority buys the passage (the 24-aa address that opened Sec61) and the correct fold (the 35-residue spacer that aligned the disulphide bridges).',
                'Hence: kept 51 (46.4%), discarded 59 (53.6%) — the route and the shape cost more than the product.',
              ],
              answer: 'Discarded = 24 + 35 = 59 residues; kept 51/110 ≈ 46.4%, discarded 59/110 ≈ 53.6%; the majority buys the ER address and the folding spacer.',
            },
            {
              q: 'Explain the SNARE docking cycle as three acts — zip, fuse, reset — saying in each act what the proteins do and what drives it, and why the cycle fails without the reset.',
              figures: [{ caption: 'The zipper, compact: v-SNAREs and t-SNAREs wind together, the membranes fuse, NSF untangles the bundle for the next round.', svg: cell4S3({ aria: 'A compact docking diagram: a vesicle above carries four orange v-SNARE pins, the target membrane below carries four green t-SNARE pins reaching up, a red arrow marks the zipper closing between them, a green arrow downward reads fusion, and a red circle labelled NSF sits beside the note that NSF untangles the zip so the SNAREs can be reused.' }) }],
              solution: [
                'Sol. Three acts, three drivers — zip, fuse, reset.',
                'Now act 1, zip: vesicle v-SNAREs and target t-SNAREs wind into a four-helix bundle; each turn pulls the membranes one step closer — protein winding is the motor.',
                'So act 2, fuse: the bilayers are wrenched flush and merge, and the vesicle’s cargo is delivered into the target compartment — the thermodynamically hard step, paid for by the zippering.',
                'And act 3, reset: NSF, burning ATP with its SNAP cofactors, pries the post-fusion bundle apart so the SNAREs return to their own membranes.',
                'Then the failure mode: without the reset, every fused SNARE pair is locked forever — one round of traffic would spend the whole docking machinery, and the vesicle fleet would stop after a single delivery.',
                'Hence: zip (pairing drives approach), fuse (zippering forces bilayer merge), reset (NSF + ATP untangles) — a cycle, not a consumable.',
              ],
              answer: 'Zip: v-/t-SNAREs wind into a four-helix bundle, pulling membranes together; fuse: the bilayers merge and cargo delivers; reset: NSF + ATP untangles the bundle for reuse — without the reset the SNAREs lock after one fusion and traffic stops.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: '“Sorting is statistical; retrieval makes it honest.” Write the argument for this claim using the KDEL system: what escapes, who catches it, what carries it home — and predict, with reasons, the fate of a secreted protein engineered to carry a KDEL tag, and of ER residents if COPI is blocked.',
              solution: [
                'Sol. State the statistics, then the fetch, then two predictions.',
                'Now the statistics: vesicle loading is selective but not perfect — every round, some ER luminal residents ride COPII vesicles forward and appear in the Golgi without being addressed there.',
                'So the fetch: the KDEL receptor, patrolling the Golgi, binds the escaped residents’ C-terminal Lys-Asp-Glu-Leu motif and packs them into COPI vesicles on the Arf1-GTP retrograde lane, returning them to the ER.',
                'And prediction one: a secreted protein given a KDEL tag stops being secreted — the receptor cannot know the protein’s history, only its address, so the tagged protein is fetched back to the ER like any resident; the address, not the origin, decides.',
                'Then prediction two: if COPI is blocked, the retrograde lane dies — escapees accumulate in the Golgi and then leak onward to the lysosomes or the surface, and ER residents are steadily drained from the ER.',
                'Hence: the honesty is a second mechanism, not a property of the first — coats sort well, retrieval guarantees the result.',
              ],
              answer: 'Escapees ride forward vesicles by chance; the KDEL receptor catches their C-terminal tag in the Golgi and COPI returns them. A KDEL-tagged secreted protein would be fetched back (address decides, not origin); with COPI blocked, ER residents leak to the Golgi and onward — sorting statistical, retrieval honest.',
            },
            {
              q: 'Follow one insulin molecule from gene product to release, numbering every station of the chapter it passes and every cut it undergoes, and give the total residues discarded with the arithmetic.',
              solution: [
                'Sol. A station-by-station itinerary with a residue count at each cut.',
                'Now the birth: the mRNA is translated, and the 110-aa preproinsulin emerges with its 24-aa signal peptide; the SRP pauses the ribosome and seats it on Sec61 — station: the ER wall (lesson 4.2’s gate).',
                'So into the ER: synthesis resumes into the lumen; the signal peptide is CUT (residues 110 → 86) — the proinsulin chain folds, and its disulphide bridges form in the oxidizing lumen.',
                'And the trunk: COPII buds the proinsulin forward to the Golgi (lesson 4.3’s station), where it is sorted at the TGN for the regulated secretory route.',
                'Then the maturation: in the secretory vesicles on the way out, proteases excise the 35-residue C-peptide (86 → 51) — the mature hormone, A(21) + B(30), is loaded for release; exocytosis at the plasma membrane delivers it.',
                'The arithmetic: $24 + 35 = 59$ residues discarded in total — the address and the spacer — leaving 51 of 110.',
                'Hence: ER gate → lumen (cut 1, −24) → COPII → Golgi/TGN → secretory vesicle (cut 2, −35) → exocytosis; 59 residues spent on the way.',
              ],
              answer: 'Stations: Sec61 gate and ER lumen, COPII to the Golgi/TGN, secretory vesicle, exocytosis. Cuts: signal (110→86) and C-peptide (86→51); total discarded 24 + 35 = 59 residues.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Blobel proposed the signal hypothesis in 1975 and received the Nobel for it in 1999. Write the epistemology of the prize: what exactly the hypothesis predicted, why it was testable before the machinery was purified, and what its confirmation pattern (SRP, then Sec61, then the retrieval tags) teaches about good biological theory.',
              solution: [
                'Sol. The claim, the tests, the lesson — three movements.',
                'Now the claim: the hypothesis predicted (i) that targeting information is written in the protein’s own sequence as a discrete N-terminal segment, and (ii) that a cellular MACHINERY must exist to read it, pause translation, and thread the chain across the ER membrane.',
                'So the testability: both halves were checkable without seeing the machines — a synthetic signal peptide added to a cytosolic protein should redirect it to the ER, and a signal-deleted secreted protein should stay in the cytosol; the sequence, not the organelle, was under experiment.',
                'And the confirmation pattern: the SRP was purified and rebuilt from its parts (1 × 7SL RNA + 6 proteins), the Sec61 translocon was identified as the pore the hypothesis demanded, and the retrieval tags (KDEL, KKXX) fell out as the same logic applied to STAYING home — each finding was predicted in shape before it was seen.',
                'Then the lesson: a good biological theory predicts machines it cannot yet name — that is what made the hypothesis strong rather than lucky — and it generalized: every targeting address found since is a descendant of the 1975 claim.',
                'Hence: 24 years from prediction to prize — the register’s measure of a theory that named its own evidence.',
              ],
              answer: 'The hypothesis predicted an intrinsic N-terminal address plus an unread machinery (SRP, translocon); it was testable by sequence grafting and deletion before any machine was purified; the confirmation order — SRP, Sec61, then retrieval tags — shows a theory strong enough to predict its own evidence.',
            },
            {
              q: 'Design argument: a hypothetical organism’s signal peptides are proposed to be only 5 residues long. Using the pinned 15–30 residue window and the helix arithmetic of chapter 3 (0.136 nm per residue), argue quantitatively why 5 residues cannot serve, what 15–30 residues physically buys, and where honest uncertainty remains.',
              solution: [
                'Sol. Convert the window to nanometres, price the proposal, and hedge what is not pinned.',
                'Now the arithmetic: at 0.136 nm per residue, the pinned window spans $15 \\times 0.136 \\approx 2.0\\ \\text{nm}$ to $30 \\times 0.136 \\approx 4.1\\ \\text{nm}$ — a hydrophobic segment long enough to reach deep into, or fully across, a membrane whose hydrocarbon core is about 5 nm thick.',
                'So the proposal priced: 5 residues span $5 \\times 0.136 \\approx 0.7\\ \\text{nm}$ — under a tenth of the core’s width; a stub that short barely leaves the ribosome’s exit tunnel region and cannot present a stable hydrophobic face for the SRP pocket to grip or for Sec61’s gate to trust.',
                'And the reading: the window’s low end buys a recognizable hydrophobic signal; its upper reaches buy a span that behaves like the 20–25-residue transmembrane helices of chapter 3 — the two windows overlap by design.',
                'Then the honest hedge: the exact residue threshold for SRP recognition is not a single universal number — it varies with hydrophobicity and context — so the argument binds the ORDER OF MAGNITUDE (a few residues cannot; tens can), not a precise cutoff.',
                'Hence: 0.7 nm against a ~5 nm core rules the 5-residue proposal out; 15–30 residues (2.0–4.1 nm) is the pinned, physically sensible window.',
              ],
              answer: '5 residues ≈ 0.7 nm — far too short to span or gate a ~5 nm core or to be gripped by the SRP; the pinned 15–30 window spans ≈ 2.0–4.1 nm, overlapping transmembrane-helix scale; the exact cutoff varies with hydrophobicity, but the order of magnitude is decisive.',
            },
          ],
        },
      ],
    },
  ],
}

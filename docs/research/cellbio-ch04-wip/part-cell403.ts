import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell403.ts — the part file for CELL-BIOLOGY lesson 4.3
 * "The Golgi’s Sorting Craft" (EXAM-GAP LANE RUN 43, seat cell403, task 5-c).
 *
 * The lesson: the ER builds, the Golgi decides. The post-office register:
 * entry at the CIS face, exit at the TRANS face (cis + trans = the two
 * faces), and in between the sugar-writers stamp every departing protein’s
 * address. The spine is the N-linked sugar census — the en-bloc precursor
 * Glc3Man9GlcNAc2 = 3 glucose + 9 mannose + 2 N-acetylglucosamine = 14
 * sugars, transferred whole onto an Asn of the N-X-S/T sequon in the ER and
 * then EDITED station by station down the stack (cis mannosidase I, medial
 * GlcNAc-transferase I, trans galactosyltransferase and sialyltransferase).
 * Then the O-linked craft (Golgi-only, onto Ser/Thr, sugar by sugar), the
 * M6P tag written in the cis Golgi by GlcNAc phosphotransferase and read at
 * the TGN by M6P receptors — whose absence is I-cell disease
 * (mucolipidosis II), the exam’s favourite — the cisternal-maturation vs
 * vesicular-shuttle models, and the KDEL retrieval loop that fetches
 * escaped ER residents home.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell403.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from the
 * ch.3 exemplar renamed c43, helpers prefixed cell4 so sibling seats
 * cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c43 = {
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
const f43 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use    */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r43 = (v: number): number => Math.round(v * 10) / 10

const cell4Txt = (
  x: number, y: number, s: string,
  size = 12.5, color = c43.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r43(x)}" y="${r43(y)}" font-family="${f43}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c43.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r43(x1)}" y1="${r43(y1)}" x2="${r43(x2)}" y2="${r43(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Dot = (x: number, y: number, color = c43.ink, r = 3.4): string =>
  `<circle cx="${r43(x)}" cy="${r43(y)}" r="${r}" fill="${color}"/>`

const cell4Ring = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r43(x)}" cy="${r43(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r43(cx)}" cy="${r43(cy)}" rx="${r43(rx)}" ry="${r43(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Rect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Block = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r43(x)}" y="${r43(y)}" width="${r43(w)}" height="${r43(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Path = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r43(x1)} ${r43(y1)} L ${r43(x)} ${r43(y)} L ${r43(x2)} ${r43(y2)} Z" fill="${color}"/>`
}

const cell4Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c43.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4Line(x1, y1, x2, y2, color, w, dash) + cell4Head(x2, y2, a, color, 8.5)
}

const cell4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c43.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the 14-sugar en-bloc tree, drawn and counted */
const cell4Fig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4Txt(W / 2, 28, 'the en-bloc precursor: Glc3Man9GlcNAc2 — fourteen sugars assembled whole in the ER', 13, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, '3 glucose + 9 mannose + 2 N-acetylglucosamine, transferred in one cut onto an Asn of the N-X-S/T sequon', 11.5, c43.tealInk, 'middle'))

  /* the tree: Asn anchor, two GlcNAc, then the mannose arms capped by glucose */
  const asn = { x: 290, y: 408 }
  const g1 = { x: 290, y: 362 }
  const g2 = { x: 290, y: 318 }
  const trunk = { x: 290, y: 276 }
  /* arm level (3 mannose) */
  const aL = { x: 210, y: 232 }
  const aM = { x: 290, y: 222 }
  const aR = { x: 370, y: 232 }
  /* upper tier mannose (4 more) */
  const bL = { x: 165, y: 186 }
  const bM1 = { x: 262, y: 172 }
  const bM2 = { x: 318, y: 172 }
  const bR = { x: 415, y: 186 }
  /* top mannose (1 more) */
  const cM = { x: 290, y: 128 }
  /* the three glucose caps */
  const caps = [{ x: 238, y: 92 }, { x: 290, y: 80 }, { x: 342, y: 92 }]

  /* connectors first */
  parts.push(cell4Line(asn.x, asn.y - 10, g1.x, g1.y + 12, c43.amber, 2.4))
  parts.push(cell4Line(g1.x, g1.y - 12, g2.x, g2.y + 12, c43.amber, 2.4))
  parts.push(cell4Line(g2.x, g2.y - 12, trunk.x, trunk.y + 11, c43.amber, 2.4))
  parts.push(cell4Line(trunk.x - 10, trunk.y - 8, aL.x + 8, aL.y + 9, c43.amber, 2.2))
  parts.push(cell4Line(trunk.x, trunk.y - 11, aM.x, aM.y + 10, c43.amber, 2.2))
  parts.push(cell4Line(trunk.x + 10, trunk.y - 8, aR.x - 8, aR.y + 9, c43.amber, 2.2))
  parts.push(cell4Line(aL.x - 9, aL.y - 8, bL.x + 8, bL.y + 8, c43.amber, 2))
  parts.push(cell4Line(aM.x - 8, aM.y - 8, bM1.x + 6, bM1.y + 8, c43.amber, 2))
  parts.push(cell4Line(aM.x + 8, aM.y - 8, bM2.x - 6, bM2.y + 8, c43.amber, 2))
  parts.push(cell4Line(aR.x + 9, aR.y - 8, bR.x - 8, bR.y + 8, c43.amber, 2))
  parts.push(cell4Line(bM1.x, bM1.y - 9, cM.x - 9, cM.y + 9, c43.amber, 2))
  parts.push(cell4Line(bM2.x, bM2.y - 9, cM.x + 9, cM.y + 9, c43.amber, 2))
  for (const cap of caps) parts.push(cell4Line(cM.x, cM.y - 10, cap.x, cap.y + 9, c43.orange, 2.2))

  /* nodes */
  parts.push(cell4Rect(asn.x - 30, asn.y - 13, 60, 26, c43.panel, c43.orange, 2))
  parts.push(cell4Txt(asn.x, asn.y + 5, 'Asn', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4Ring(g1.x, g1.y, 13, c43.panel, c43.amber, 2.2))
  parts.push(cell4Txt(g1.x, g1.y + 4.5, 'N', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Ring(g2.x, g2.y, 13, c43.panel, c43.amber, 2.2))
  parts.push(cell4Txt(g2.x, g2.y + 4.5, 'N', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Ring(trunk.x, trunk.y, 11.5, c43.panel2, c43.teal, 2.2))
  parts.push(cell4Txt(trunk.x, trunk.y + 4.5, 'M', 11.5, c43.tealInk, 'middle', '700'))
  for (const n of [aL, aM, aR]) {
    parts.push(cell4Ring(n.x, n.y, 11, c43.panel2, c43.teal, 2.2))
    parts.push(cell4Txt(n.x, n.y + 4.5, 'M', 11, c43.tealInk, 'middle', '700'))
  }
  for (const n of [bL, bM1, bM2, bR]) {
    parts.push(cell4Ring(n.x, n.y, 10, c43.panel2, c43.teal, 2))
    parts.push(cell4Txt(n.x, n.y + 4, 'M', 10.5, c43.tealInk, 'middle', '700'))
  }
  parts.push(cell4Ring(cM.x, cM.y, 10, c43.panel2, c43.teal, 2))
  parts.push(cell4Txt(cM.x, cM.y + 4, 'M', 10.5, c43.tealInk, 'middle', '700'))
  for (const cap of caps) {
    parts.push(cell4Ring(cap.x, cap.y, 9, c43.white, c43.orange, 2.2))
    parts.push(cell4Txt(cap.x, cap.y + 4, 'G', 10.5, c43.orange, 'middle', '700'))
  }

  /* family legend + counts under the tree */
  parts.push(cell4Line(80, 452, 500, 452, c43.sep, 1.6))
  parts.push(cell4Txt(80, 444, 'legend:  M = mannose (9 drawn)   N = GlcNAc (2)   G = glucose (3)   —  9 + 2 + 3 = 14, every sugar drawn', 10.5, c43.tealInk, 'start'))

  /* the bar inset on the right: the 3/9/2 census */
  parts.push(cell4Rect(600, 84, 350, 250, c43.panel, c43.teal, 2))
  parts.push(cell4Txt(775, 112, 'THE 3/9/2 CENSUS, AS BARS', 12.5, c43.ink, 'middle', '700'))
  const bars: { label: string; n: number; color: string }[] = [
    { label: 'mannose', n: 9, color: c43.teal },
    { label: 'glucose', n: 3, color: c43.orange },
    { label: 'GlcNAc', n: 2, color: c43.amber },
  ]
  let by = 140
  for (const b of bars) {
    parts.push(cell4Txt(618, by + 4, b.label, 11, c43.ink, 'start', '700'))
    parts.push(cell4Block(618, by + 10, b.n * 22, 16, b.color, b.color, 1.2))
    parts.push(cell4Txt(618 + b.n * 22 + 12, by + 23, `${b.n}`, 12.5, b.color, 'start', '700'))
    by += 46
  }
  parts.push(cell4Line(618, by + 2, 920, by + 2, c43.sep, 1.6))
  parts.push(cell4Txt(775, by + 26, '3 + 9 + 2 = 14 sugars — the whole tree', 12.5, c43.ink, 'middle', '700'))

  /* the hand-off card */
  parts.push(cell4Rect(600, 356, 350, 96, c43.panel2, c43.orange, 2))
  parts.push(cell4Txt(775, 384, 'EN BLOC MEANS WHOLESALE', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(775, 406, 'the ER assembles all fourteen at once on a', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(775, 422, 'lipid carrier and transfers them in ONE cut;', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(775, 438, 'the Golgi then EDITS the tree station by station', 11, c43.orange, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F2 — the M6P decision tree: tag written or default secretion */
const cell4Fig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 450
  parts.push(cell4Txt(W / 2, 28, 'the M6P address: one tag decides lysosome versus secretion — I-cell disease is the missing writer', 13, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'the tag is written in the CIS Golgi and read at the TGN; untagged enzymes take the default secretory exit', 11.5, c43.tealInk, 'middle'))

  /* arrival box */
  parts.push(cell4Rect(60, 96, 210, 78, c43.panel, c43.teal, 2))
  parts.push(cell4Txt(165, 126, 'a lysosomal enzyme', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(165, 146, 'arrives from the ER at', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(165, 162, 'the CIS Golgi', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Arrow(270, 135, 330, 135, c43.ink, 2.4))

  /* the writer diamond-ish box */
  parts.push(cell4Rect(330, 88, 260, 94, c43.panel, c43.orange, 2.2))
  parts.push(cell4Txt(460, 116, 'GlcNAc phosphotransferase', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(460, 136, 'recognises a signal patch and', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(460, 152, 'writes M6P onto the tree', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(460, 172, '— the ADDRESS WRITER', 11, c43.orange, 'middle', '700'))

  /* tagged branch (up-right) */
  parts.push(cell4Arrow(590, 118, 660, 118, c43.green, 2.6))
  parts.push(cell4Txt(624, 108, 'tag written', 11, c43.green, 'middle', '700'))
  parts.push(cell4Rect(660, 84, 150, 68, c43.panel, c43.green, 2))
  parts.push(cell4Txt(735, 110, 'M6P receptor', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(735, 128, 'reads it at the TGN', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Arrow(810, 118, 862, 118, c43.green, 2.6))
  parts.push(cell4Rect(862, 84, 88, 68, c43.panel, c43.green, 2.4))
  parts.push(cell4Txt(906, 112, 'LYSO-', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(906, 128, 'SOME', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(906, 144, 'correct', 9.5, c43.tealInk, 'middle'))

  /* untagged branch (down-right) — I-cell */
  parts.push(cell4Arrow(590, 158, 660, 258, c43.red, 2.6))
  parts.push(cell4Txt(598, 200, 'no tag: the writer is missing', 11, c43.red, 'middle', '700'))
  parts.push(cell4Rect(660, 232, 290, 78, c43.panel2, c43.red, 2.2))
  parts.push(cell4Txt(805, 258, 'DEFAULT SECRETORY EXIT', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(805, 278, 'the enzymes bud out of the TGN with the', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(805, 294, 'export traffic and are SECRETED from the cell', 10.5, c43.tealInk, 'middle'))

  /* the consequence band */
  parts.push(cell4Rect(60, 200, 240, 110, c43.panel2, c43.red, 2))
  parts.push(cell4Txt(180, 228, 'I-CELL DISEASE', 12.5, c43.red, 'middle', '700'))
  parts.push(cell4Txt(180, 248, '(mucolipidosis II)', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(180, 268, 'no GlcNAc phosphotransferase', 10.5, c43.ink, 'middle'))
  parts.push(cell4Txt(180, 284, '→ every enzyme untagged', 10.5, c43.ink, 'middle'))
  parts.push(cell4Txt(180, 300, '→ lysosomes starve', 10.5, c43.red, 'middle', '700'))
  parts.push(cell4Arrow(300, 255, 330, 255, c43.red, 2.2, '4 4'))
  parts.push(cell4Line(330, 255, 330, 150, c43.red, 2.2, '4 4'))

  /* bottom rail */
  parts.push(cell4Rect(60, 340, 890, 76, c43.panel, c43.teal, 2))
  parts.push(cell4Txt(505, 368, 'THE ADDRESS LAW:  tag written → lysosome;   no tag → secretion — the default is EXPORT', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(505, 392, 'one missing writer reroutes the ENTIRE hydrolase fleet: the cell builds the enzymes, then mails them to the outside world', 11, c43.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F3 — the station ladder: enzyme residency cis → trans */
const cell4Fig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4Txt(W / 2, 28, 'the station walk: four named enzymes resident on three stations, from the cis face to the TGN', 13, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'each station edits the tree it receives and passes it on — the sequential-processing register', 11.5, c43.tealInk, 'middle'))

  /* the ladder: four slabs, cis at the bottom */
  const slabs = [
    { y: 330, face: 'CIS', color: c43.teal, enzyme: 'mannosidase I', action: 'trims three mannose off the 14-sugar tree' },
    { y: 252, face: 'MEDIAL', color: c43.amber, enzyme: 'GlcNAc-transferase I', action: 'adds the first GlcNAc — the complex-tree commit' },
    { y: 174, face: 'TRANS', color: c43.orange, enzyme: 'galactosyltransferase', action: 'adds galactose to the growing branch tips' },
    { y: 96, face: 'TGN', color: c43.green, enzyme: 'sialyltransferase + the M6P receptor read', action: 'caps with sialic acid; the M6P sort targets the lysosome' },
  ]
  for (const s of slabs) {
    parts.push(cell4Rect(80, s.y, 560, 62, c43.panel, s.color, 2.2))
    parts.push(cell4Txt(120, s.y + 28, s.face, 13, s.color, 'start', '700'))
    parts.push(cell4Txt(120, s.y + 48, s.enzyme, 11.5, c43.ink, 'start', '700'))
    parts.push(cell4Txt(s.face === 'TGN' ? 330 : 400, s.y + 28, s.action, 11, c43.tealInk, 'start'))
    parts.push(cell4Txt(400, s.y + 48, 'resident here — acts before passing the cargo on', 10, c43.tealInk, 'start'))
  }
  /* flow arrows up the left rail */
  parts.push(cell4Arrow(60, 380, 60, 100, c43.ink, 2.6))
  parts.push(cell4Txt(40, 240, 'cargo', 11, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(40, 256, 'flows', 11, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(360, 414, 'entry at the CIS face → exit past the TRANS face → the TGN', 11.5, c43.ink, 'middle', '700'))

  /* the KDEL side card */
  parts.push(cell4Rect(680, 96, 270, 140, c43.panel2, c43.amber, 2))
  parts.push(cell4Txt(815, 124, 'THE RETRIEVAL LOOP', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(815, 146, 'ER residents carry the tag KDEL;', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 162, 'any that escape into the Golgi are', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 178, 'recognised and packed into COPI', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 194, 'vesicles and fetched BACK', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 216, 'quality control, not exile', 10.5, c43.amber, 'middle', '700'))

  /* the honesty card */
  parts.push(cell4Rect(680, 258, 270, 134, c43.panel, c43.teal, 2))
  parts.push(cell4Txt(815, 286, 'TWO MODELS, ONE STACK', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(815, 308, 'cisternal maturation: the rungs', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 324, 'themselves age cis → trans', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 344, 'vesicular shuttle: enzymes hop', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 360, 'between fixed rungs — the', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(815, 376, 'evidence is split; both named', 10.5, c43.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F4 — the stack panorama: the post-office register */
const cell4Fig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4Txt(W / 2, 28, 'the post-office register: cargo enters at the CIS face, is stamped in the stack, exits at the TRANS face', 13, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'a typical mammalian stack carries 4–8 flattened cisternae — the sorting plates of the endomembrane system', 11.5, c43.tealInk, 'middle'))

  /* the ER donor on the left */
  parts.push(cell4Ellipse(120, 220, 78, 110, c43.panel2, c43.teal, 2.4))
  parts.push(cell4Txt(120, 210, 'ER', 15, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(120, 232, 'the builder —', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(120, 248, 'hands over raw cargo', 10.5, c43.tealInk, 'middle'))

  /* COPII ferry vesicles */
  for (const v of [{ x: 240, y: 160 }, { x: 262, y: 216 }, { x: 244, y: 272 }]) {
    parts.push(cell4Ring(v.x, v.y, 13, c43.panel, c43.amber, 2.2))
    parts.push(cell4Txt(v.x, v.y + 4, 'II', 10.5, c43.amber, 'middle', '700'))
  }
  parts.push(cell4Arrow(200, 218, 226, 218, c43.amber, 2.4))
  parts.push(cell4Txt(232, 320, 'COPII ferries: ER → Golgi, anterograde', 11, c43.amber, 'middle', '700'))

  /* the stack: four curved cisternae, cis at left */
  const cys = [150, 200, 250, 300]
  cys.forEach((y, i) => {
    parts.push(cell4Path(`M 330 ${y} C 430 ${y - 26} 560 ${y - 26} 660 ${y}`, c43.green, 3.4))
    parts.push(cell4Txt(495, y - 16, ['cisterna 1', 'cisterna 2', 'cisterna 3', 'cisterna 4'][i]!, 10.5, c43.tealInk, 'middle'))
  })
  parts.push(cell4Txt(330, 352, 'CIS FACE', 13.5, c43.teal, 'middle', '700'))
  parts.push(cell4Txt(330, 370, 'entry — the stamping', 10, c43.tealInk, 'middle'))
  parts.push(cell4Txt(330, 386, 'begins here', 10, c43.tealInk, 'middle'))
  parts.push(cell4Txt(660, 352, 'TRANS FACE', 13.5, c43.orange, 'middle', '700'))
  parts.push(cell4Txt(660, 370, 'exit — the addresses', 10, c43.orange, 'middle'))
  parts.push(cell4Txt(660, 386, 'are final here', 10, c43.orange, 'middle'))

  /* the sugar-writer band above the stack */
  parts.push(cell4Rect(330, 76, 330, 44, c43.panel, c43.orange, 2))
  parts.push(cell4Txt(495, 96, 'IN BETWEEN: the sugar-writers stamp', 11, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(495, 112, 'every departing protein’s address', 10.5, c43.tealInk, 'middle'))

  /* export vesicles at the right */
  for (const v of [{ x: 726, y: 160 }, { x: 748, y: 216 }, { x: 730, y: 272 }]) {
    parts.push(cell4Ring(v.x, v.y, 13, c43.panel, c43.orange, 2.2))
    parts.push(cell4Txt(v.x, v.y + 4, '→', 11, c43.orange, 'middle', '700'))
  }
  parts.push(cell4Arrow(700, 218, 724, 218, c43.orange, 2.4))
  parts.push(cell4Txt(800, 320, 'TGN cargo departs:', 11, c43.orange, 'middle', '700'))
  parts.push(cell4Txt(800, 336, 'tagged → lysosome;', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(800, 352, 'untagged → the surface', 10.5, c43.tealInk, 'middle'))

  /* the retrograde note */
  parts.push(cell4Rect(700, 84, 250, 44, c43.panel2, c43.amber, 2))
  parts.push(cell4Txt(825, 104, 'COPI runs the other way:', 10.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(825, 120, 'Golgi → ER, the retrieval lane', 10.5, c43.tealInk, 'middle'))

  /* bottom ledger */
  parts.push(cell4Rect(60, 396, 890, 32, c43.panel, c43.teal, 1.8))
  parts.push(cell4Txt(505, 417, 'the ER builds; the Golgi decides — every export carries a written address', 11.5, c43.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside example/exercise figures arrays)    */
/* ================================================================== */

/* S-fig — the 14-sugar census sum, small */
const cell4S1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4Txt(380, 28, 'the census that opens the lesson: three families of sugar, one whole tree', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4Block(60, 70, 180, 56, c43.panel2, c43.teal, 2))
  parts.push(cell4Txt(150, 94, 'mannose', 12, c43.tealInk, 'middle', '700'))
  parts.push(cell4Txt(150, 114, '9', 14, c43.tealInk, 'middle', '700'))
  parts.push(cell4Block(260, 70, 180, 56, c43.panel, c43.orange, 2))
  parts.push(cell4Txt(350, 94, 'glucose', 12, c43.orange, 'middle', '700'))
  parts.push(cell4Txt(350, 114, '3', 14, c43.orange, 'middle', '700'))
  parts.push(cell4Block(460, 70, 180, 56, c43.panel, c43.amber, 2))
  parts.push(cell4Txt(550, 94, 'GlcNAc', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(550, 114, '2', 14, c43.ink, 'middle', '700'))
  parts.push(cell4Arrow(300, 150, 300, 178, c43.amber, 2.4))
  parts.push(cell4Arrow(460, 150, 460, 178, c43.amber, 2.4))
  parts.push(cell4Block(150, 182, 460, 46, c43.panel, c43.green, 2.2))
  parts.push(cell4Txt(380, 204, '9 + 3 + 2 = 14 sugars — Glc3Man9GlcNAc2, transferred EN BLOC', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(380, 222, 'the Golgi’s raw material: it receives the whole tree, then edits it station by station', 10.5, c43.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the M6P decision, small */
const cell4S2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4Txt(380, 28, 'the M6P decision, compressed: the writer at the cis Golgi, the reader at the TGN', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4Block(50, 80, 170, 60, c43.panel, c43.teal, 2))
  parts.push(cell4Txt(135, 106, 'enzyme arrives', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(135, 124, 'at the cis Golgi', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Arrow(220, 110, 268, 110, c43.ink, 2.4))
  parts.push(cell4Block(268, 80, 200, 60, c43.panel, c43.orange, 2.2))
  parts.push(cell4Txt(368, 100, 'GlcNAc phospho-', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(368, 116, 'transferase writes M6P', 11, c43.orange, 'middle', '700'))
  parts.push(cell4Arrow(468, 100, 520, 84, c43.green, 2.5))
  parts.push(cell4Arrow(468, 120, 520, 140, c43.red, 2.5))
  parts.push(cell4Txt(500, 78, 'tag on', 10.5, c43.green, 'middle', '700'))
  parts.push(cell4Txt(500, 158, 'tag off', 10.5, c43.red, 'middle', '700'))
  parts.push(cell4Block(520, 60, 200, 52, c43.panel, c43.green, 2.2))
  parts.push(cell4Txt(620, 82, 'TGN receptor reads it', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(620, 100, '→ LYSOSOME', 12, c43.green, 'middle', '700'))
  parts.push(cell4Block(520, 132, 200, 52, c43.panel2, c43.red, 2.2))
  parts.push(cell4Txt(620, 154, 'no address → default exit', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(620, 172, '→ SECRETED (I-cell)', 12, c43.red, 'middle', '700'))
  parts.push(cell4Txt(380, 226, 'the whole disease in one line: lose the writer, and every lysosomal enzyme ships to the outside', 11, c43.teal, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the station ladder, small */
const cell4S3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4Txt(380, 28, 'the station ladder: the tree is edited in order, one station at a time', 12.5, c43.ink, 'middle', '700'))
  const rows = [
    { y: 60, face: 'CIS', enz: 'mannosidase I', act: 'trims 3 mannose', color: c43.teal },
    { y: 108, face: 'MEDIAL', enz: 'GlcNAc-transferase I', act: 'adds the first GlcNAc', color: c43.amber },
    { y: 156, face: 'TRANS', enz: 'galactosyltransferase', act: 'adds galactose', color: c43.orange },
    { y: 204, face: 'TGN', enz: 'sialyltransferase', act: 'caps with sialic acid', color: c43.green },
  ]
  for (const r of rows) {
    parts.push(cell4Rect(90, r.y, 580, 36, c43.panel, r.color, 2))
    parts.push(cell4Txt(120, r.y + 23, r.face, 11.5, r.color, 'start', '700'))
    parts.push(cell4Txt(220, r.y + 23, r.enz, 11.5, c43.ink, 'start', '700'))
    parts.push(cell4Txt(470, r.y + 23, r.act, 11, c43.tealInk, 'start'))
  }
  parts.push(cell4Arrow(70, 226, 70, 64, c43.ink, 2.5))
  parts.push(cell4Txt(52, 148, 'cis →', 11, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(720, 148, '→ out', 11, c43.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the stack arithmetic, small */
const cell4S4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4Txt(380, 28, 'the stack arithmetic: rungs × stations, hedged honestly between 12 and 24', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4Block(60, 66, 280, 56, c43.panel, c43.teal, 2))
  parts.push(cell4Txt(200, 90, 'stack rungs: 4–8 cisternae', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(200, 110, '(the pinned mammalian range)', 10, c43.tealInk, 'middle'))
  parts.push(cell4Block(420, 66, 280, 56, c43.panel, c43.amber, 2))
  parts.push(cell4Txt(560, 90, 'processing stations per rung: ~3', 12, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(560, 110, '(cis-acting, medial, trans-acting)', 10, c43.tealInk, 'middle'))
  parts.push(cell4Arrow(340, 94, 420, 94, c43.orange, 2.4))
  parts.push(cell4Txt(380, 84, '×', 15, c43.orange, 'middle', '700'))
  parts.push(cell4Block(150, 146, 460, 52, c43.panel2, c43.orange, 2.2))
  parts.push(cell4Txt(380, 170, '4 × 3 = 12   …   8 × 3 = 24', 13.5, c43.ink, 'middle', '700'))
  parts.push(cell4Txt(380, 190, 'dwell opportunities a cargo may meet — a range, not a count', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4Txt(380, 228, 'honest hedge: the tree’s final shape depends on which stations it actually dwells at', 11, c43.teal, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonCell403: Lesson = {
  id: 'cell-the-golgis-sorting-craft',
  number: '4.3',
  title: 'The Golgi’s Sorting Craft',
  concepts: [
    'cis face',
    'trans face',
    'cisternae',
    'N-linked glycosylation',
    'O-linked glycosylation',
    'mannose-6-phosphate',
    'I-cell disease',
    'vesicular transport',
  ],
  objectives: [
    'Read the Golgi as a post office: entry at the cis face, exit at the trans face, and the sugar-writers stamping every departing protein’s address in between',
    'Recompute the en-bloc sugar census: Glc3Man9GlcNAc2 = 3 glucose + 9 mannose + 2 N-acetylglucosamine = 14 sugars, transferred whole onto an Asn of the N-X-S/T sequon in the ER',
    'Walk the station ladder and name the residents: cis mannosidase I, medial GlcNAc-transferase I, trans galactosyltransferase and sialyltransferase, with the TGN’s M6P-receptor read',
    'Distinguish the two glycosylation crafts: N-linked begins en bloc in the ER and is edited by the Golgi; O-linked is Golgi-only, built sugar by sugar onto Ser/Thr',
    'Trace the M6P address law — tag written in the cis Golgi by GlcNAc phosphotransferase, read at the TGN — and predict the whole I-cell disease phenotype (mucolipidosis II) from the missing writer',
    'State the stack’s geometry honestly: 4–8 cisternae, cisternal maturation versus vesicular shuttle both named, and the KDEL retrieval loop that fetches escaped ER residents home',
  ],
  prerequisites: ['cell-the-two-faces-of-the-er'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening                                                           */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Lesson 4.2 left the endoplasmic reticulum at its most industrious: the rough ER threading proteins through the Sec61 translocon into the lumen, the smooth ER manufacturing lipids, the ER lumen stockpiling calcium. But nothing the ER builds is yet addressed. A freshly made lysosomal enzyme, a membrane receptor, a secreted hormone — all emerge from the ER looking identical to the sorting machinery: folded, checked, cargo. The cell’s next organ exists to answer one question about every single one of them: where do you go? That organ is the Golgi apparatus, and its answer is written in sugar. This lesson is about the writing.',
    },
    {
      kind: 'para',
      text: 'Hold the post-office register in mind throughout. A parcel enters the sorting depot at one dock and leaves from another; in between, clerks stamp addresses onto it. The Golgi is that depot. Cargo enters at the CIS face — the side facing the ER — and exits at the TRANS face, where the trans-Golgi network, the TGN, launches the outgoing vesicles. CIS plus TRANS: those are the two faces, and everything in this lesson happens between them. In between the faces, the clerks are enzymes that remodel the sugar trees every N-linked glycoprotein already carries — trimming some sugars, adding others — until the finished tree IS the address. Mannose-6-phosphate on a lysosomal enzyme is the book’s canonical stamp, and its absence is I-cell disease, one of the great exam questions in cell biology.',
    },
    {
      kind: 'para',
      text: 'The route, in seven movements: the stack’s own geometry — four to eight cisternae, two rival models of how cargo crosses them, both named honestly; the N-linked sugar census, the lesson’s spine — the fourteen-sugar tree built en bloc in the ER and then edited station by station; the O-linked craft, which is Golgi-only and built sugar by sugar; the M6P tag and the I-cell disaster that follows its loss; the station walk, the enzyme-residency ladder from cis mannosidase I to the sialyltransferases, with the KDEL retrieval loop riding alongside; three worked illustrations that turn each register into arithmetic; and the exam corner with the full drill.',
    },

    /* ================================================================ */
    /* 1. the stack's geometry                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'The Stack’s Geometry: Two Faces and Four to Eight Rungs' },
    {
      kind: 'para',
      text: 'Under the electron microscope the Golgi is unmistakable: a pile of flattened membrane sacs, like a stack of pancakes pressed slightly out of round. Each sac is a cisterna (plural: cisternae), a thin lumen enclosed by one membrane, and the whole pile is the Golgi stack. The count matters and is examinable: a typical mammalian stack carries four to eight cisternae. Not one, not twenty — the pile is deep enough to host several distinct processing compartments and shallow enough that cargo crosses it in minutes. Cells that secrete heavily — plasma cells, pancreatic acinar cells — pack their cytoplasm with multiple large stacks; the architecture scales with the workload.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Golgi stack, its two faces, and the cisternae between',
      text: 'The GOLGI APPARATUS is said to be a polarised stack of flattened membrane cisternae if and only if it presents two distinct faces to the cytoplasm: the CIS face, the entry side, oriented toward the ER, which receives vesicular cargo arriving from the ERGIC; and the TRANS face, the exit side, which carries the trans-Golgi network (TGN), the tubular network from which outbound vesicles bud toward the lysosome, the plasma membrane and beyond. Thus: entry at cis, exit at trans — and between the 4–8 cisternae of a typical mammalian stack, the sugar-writers edit every N-linked tree that passes.',
    },
    {
      kind: 'figure',
      caption: 'The post-office register: the ER hands raw cargo to COPII ferries, the stack receives it at the CIS face, the sugar-writers stamp the address in between, and the TRANS face launches the addressed export. A typical mammalian stack carries 4–8 cisternae; COPI runs the reverse lane, Golgi → ER.',
      svg: cell4Fig4({ aria: 'A Golgi stack panorama: an ellipse labelled E R at the left hands cargo through amber rings labelled II to a pile of four curved cisternae labelled cisterna one to four, entered at the C I S face and exited at the T R A N S face, with export vesicles leaving to the right toward either the lysosome or the surface, and a band above the stack reading in between the sugar writers stamp every departing protein address, plus a note that C O P I runs the reverse retrieval lane Golgi to E R.' }),
    },
    {
      kind: 'para',
      text: 'The two faces are not cosmetic — they are the poles of the whole machine. The cis face is where cargo arrives, carried from the ER by COPII-coated vesicles that fuse first into the ERGIC (the ER–Golgi intermediate compartment) and then deliver to the cis cisterna. The trans face is where cargo leaves, from the TGN, whose vesicles carry three addresses in this chapter’s scope: to the lysosome (the M6P-tagged enzymes of this lesson), to the plasma membrane (the default export lane), and back toward the ER (the retrieval lane, COPI-coated, which carries escaped ER residents home — the KDEL loop of the station-walk section). Between entry and exit, the cargo is not simply stored: it is chemically rewritten, rung by rung, by the resident enzymes of the middle of the stack.',
    },
    {
      kind: 'para',
      text: 'How does cargo actually cross the pile? Two models compete, and honest textbooks name both. The cisternal maturation model says the stack itself flows: new cis cisternae form at the entry side, and each cisterna ages forward through the stack, carrying its cargo inside it while its resident enzymes are swapped in and out by retrograde vesicles — a cis cisterna becomes medial, then trans, then fragments away at the far face. The vesicular shuttle model says the cisternae are fixed and the cargo moves: little vesicles bud from one cisterna and carry cargo forward to the next, while the enzymes stay resident. The evidence is split, and the split is examinable. Maturation’s banner exhibit: giant cargo — collagen rods and scale-like protein assemblies too large to fit in shuttle vesicles — has been watched sitting INSIDE cisternae at mid-stack positions, exactly where maturation says they should be. Shuttle’s banner exhibit: vesicles carrying enzymes between cisternae are seen, and some fast-moving proteins outpace any cisterna’s ageing. The modern synthesis is that both run at once — maturation as the bulk flow, vesicles as the fine-tuning — but when an exam asks for the models, name both with their exhibits.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Golgi stack', def: 'the pile of 4–8 flattened cisternae (typical mammalian count) that forms the Golgi apparatus; the stack is polarised — a cis entry face toward the ER and a trans exit face carrying the TGN.' },
        { term: 'Cisterna', def: 'one flattened sac of the stack: a single membrane enclosing a thin lumen. Each cisterna hosts a distinct set of resident processing enzymes — the rungs of the sorting ladder.' },
        { term: 'Cis face', def: 'the stack’s entry pole, facing the ER: cargo arrives here from the ERGIC, and the first edits — including the writing of the M6P tag — happen at or near this face.' },
        { term: 'Trans face', def: 'the stack’s exit pole: the trans-Golgi network (TGN) spreads from it and buds the outbound vesicles that carry addressed cargo to the lysosome, the membrane or the outside.' },
        { term: 'Cisternal maturation', def: 'the model in which the cisternae themselves age and move: a cisterna is born at the cis side and matures forward through the stack, exchanging enzymes by retrograde vesicles while its cargo rides inside.' },
        { term: 'Vesicular shuttle', def: 'the rival model in which the cisternae are fixed compartments and small vesicles carry cargo forward from rung to rung; the evidence is split between the two models, and both are named.' },
        { term: 'ERGIC', def: 'the ER–Golgi intermediate compartment: the way-station between the ER and the cis face where COPII vesicles fuse before delivering cargo into the stack.' },
      ],
    },

    /* ================================================================ */
    /* 2. the N-linked sugar census                                      */
    /* ================================================================ */
    { kind: 'heading', text: 'The N-Linked Sugar Census: Fourteen Sugars, Built En Bloc' },
    {
      kind: 'para',
      text: 'Here is the lesson’s spine, and the cell biology exam’s favourite piece of bookkeeping. When a protein crosses into the ER lumen, its sugar tree — its first glycosylation — is NOT added sugar by sugar. Instead, the ER assembles the entire tree in advance, sugar by sugar, on a lipid carrier embedded in the ER membrane (dolichol phosphate), and then transfers the WHOLE tree in a single enzymatic cut onto an asparagine side chain of the growing protein. The transfer is called en bloc — wholesale, in one block. And the tree has an exact census, worth memorising to the sugar: Glc3Man9GlcNAc2. Three glucose. Nine mannose. Two N-acetylglucosamine. Three plus nine plus two: fourteen sugars, assembled whole, transferred whole.',
    },
    {
      kind: 'para',
      text: 'The census has a grammar. The two N-acetylglucosamine residues sit at the base — the first is the one covalently bolted to the asparagine, and it is the N of N-linked: the bond is N-linked because the first sugar binds the AMINO group of an asparagine side chain, not the hydroxyl of a serine or threonine (that second bond type is O-linked, the craft of the next section). The nine mannoses form the trunk and the three branches — mannose is the tree’s timber, nine of the fourteen sugars. The three glucoses sit at the branch tips, and they are not decoration: the ER’s folding machinery reads them. The calnexin–calreticulin cycle of lesson 4.2 grips the monoglucosylated tree by its one remaining glucose to hold the protein in the folding queue; when the tree loses its last glucose, the protein is released as folded. The 14-sugar tree is therefore both an address form AND a quality-control ticket, and its census is printed at every exam board that touches this material.',
    },
    {
      kind: 'derivation',
      title: 'The en-bloc census: why Glc3Man9GlcNAc2 totals fourteen',
      statement: 'The lipid-linked precursor assembled in the ER carries 3 glucose, 9 mannose and 2 N-acetylglucosamine residues. Show the census sums to 14 and account for each family.',
      steps: [
        {
          label: 'Write the three families',
          formula: 'G = 3 \\text{ (glucose)}, \\quad M = 9 \\text{ (mannose)}, \\quad N = 2 \\text{ (N-acetylglucosamine)}',
          explanation: 'The precursor’s name spells the counts in order: Glc3Man9GlcNAc2. Read the subscripts — they are the census.',
        },
        {
          label: 'Sum the families',
          formula: 'G + M + N = 3 + 9 + 2 = 14',
          explanation: 'Fourteen sugars in the whole tree. The order 3 + 9 + 2 is the name’s order; the sum is the pinned number.',
        },
        {
          label: 'Check the base and the anchor',
          formula: 'N = 2 \\Rightarrow \\text{GlcNAc–GlcNAc base bolted to Asn (N-X-S/T)}',
          explanation: 'The second GlcNAc carries the first mannose; the FIRST GlcNAc is the residue joined to the asparagine side chain of the N-X-S/T sequon. The N in N-linked is that nitrogen bond.',
        },
        {
          label: 'Check the timber and the tips',
          formula: 'M = 9 \\Rightarrow \\text{trunk + three branches}; \\quad G = 3 \\Rightarrow \\text{terminal glucose caps}',
          explanation: 'Nine mannoses build the trunk and three branches; three glucoses cap the tips, and the ER’s calnexin–calreticulin folding cycle reads those caps. Quality control and addressing share one tree.',
        },
        {
          label: 'State the transfer',
          formula: '\\text{dolichol carrier} \\xrightarrow{\\text{one cut}} \\text{Asn of the nascent protein}',
          explanation: 'En bloc: the oligosaccharyltransferase complex clips the whole 14-sugar tree off the lipid carrier and onto the asparagine in one reaction, while the protein is still threading through the translocon.',
        },
      ],
      result: 'The census: $3 + 9 + 2 = 14$ sugars — Glc3Man9GlcNAc2 — built on a dolichol carrier in the ER and transferred en bloc onto an Asn of the N-X-S/T sequon.',
    },
    {
      kind: 'figure',
      caption: 'The 14-sugar en-bloc tree, drawn and counted: the GlcNAc–GlcNAc base bolted to the Asn anchor, nine mannoses as trunk and three branches, three glucose caps at the tips (the caps the ER folding machinery reads). The bar inset prices the 3/9/2 census; the sum is 14.',
      svg: cell4Fig1({ aria: 'A labelled diagram of the fourteen sugar en bloc tree: an Asn anchor box at the bottom joins two ring nodes labelled N for N-acetylglucosamine, then a trunk and three branches of mannose rings labelled M, capped by three glucose rings labelled G at the top; a bar inset on the right shows three bars, mannose nine, glucose three, GlcNAc two, and reads three plus nine plus two equals fourteen sugars; a card notes the whole tree is transferred in one cut and the Golgi then edits it station by station.' }),
    },
    {
      kind: 'para',
      text: 'The sequon deserves its own sentence, because it is the code the tree lands on. An N-linked tree can only be attached at an asparagine that sits in the three-residue sequence N-X-S/T — asparagine, any residue X (with proline the one exception), then serine or threonine. The sequon is necessary but not sufficient: many sequons in a protein stay unglycosylated, because the tree lands only where the machinery can reach the site while the protein is still threading into the lumen. But no sequon, no N-linked tree — the rule holds absolutely, and examiners like asking which residue carries the sugar (asparagine, always, for N-linked) and what the local sequence must read (N, then any-but-Pro, then S or T).',
    },
    {
      kind: 'para',
      text: 'And then the editing begins — because the ER’s 14-sugar tree is a draft, not the final address. The Golgi’s job is to take that standard draft and rewrite it into one of the dozens of finished forms that distinguish a lysosomal enzyme from a blood protein from a membrane receptor. The rewrite runs station by station down the stack: mannosidases in the cis region trim mannoses off; GlcNAc-transferases in the medial region add N-acetylglucosamine; galactosyltransferases and sialyltransferases near the trans face add galactose and then sialic acid, the tree’s terminal sugar. The sequential-processing register below is the lesson’s census table — every enzyme, its station, its move, and what the cargo gains.',
    },
    {
      kind: 'table',
      caption: 'The sequential-processing register: the N-linked draft (Glc3Man9GlcNAc2, 14 sugars) is edited station by station as cargo crosses the stack. Enzyme names and stations are the exam’s expectation.',
      head: ['Station', 'Resident enzymes', 'The move', 'What the tree gains'],
      rows: [
        ['CIS Golgi', 'mannosidase I', 'trims 3 mannose residues off the 14-sugar draft', 'an 11-sugar Man5 tree, ready for complex branching'],
        ['Medial cisternae', 'GlcNAc-transferase I', 'adds the first GlcNAc to a branch — the commit step', 'the complex-type tree is committed; more GlcNAc can follow'],
        ['Medial / trans cisternae', 'mannosidase II, further GlcNAc-transferases', 'trims 2 more mannose, extends the branches', 'a branched, GlcNAc-decorated scaffold'],
        ['Trans cisternae', 'galactosyltransferase', 'adds galactose to the branch tips', 'galactose-terminated branches'],
        ['Trans / TGN', 'sialyltransferase', 'caps the tips with sialic acid — the terminal sugar', 'the finished, negatively charged, addressed tree'],
        ['CIS Golgi (special lane)', 'GlcNAc phosphotransferase', 'stamps mannose-6-phosphate onto lysosomal enzymes only', 'the M6P address — the tag the TGN receptor reads'],
      ],
    },
    {
      kind: 'formula',
      name: 'The en-bloc census',
      latex: '\\text{Glc}_3\\text{Man}_9\\text{GlcNAc}_2 = 3 + 9 + 2 = 14 \\text{ sugars, transferred in one cut onto Asn (N-X-S/T)}',
      note: 'The ER builds the whole tree on a dolichol carrier; the Golgi edits the draft into the final address. The census 3 + 9 + 2 = 14 is the lesson’s pinned number.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a draft-and-edit system instead of writing the address directly?',
      text: 'Because one upstream builder can then serve every downstream address. The ER threads thousands of different proteins through the same translocon; if each needed its own bespoke sugar-writing while it emerged, the ER would need to know every destination in advance. Instead the ER stamps ONE standard 14-sugar draft on everything with a sequon, and the Golgi — the dedicated sorting organ — edits each draft into its destination. Standardisation upstream, customisation downstream: the same division of labour a post office runs, and the reason the Golgi, not the ER, is called the cell’s sorting organelle.',
    },

    /* ================================================================ */
    /* 3. O-linked craft                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The O-Linked Craft: Golgi-Only, Sugar by Sugar' },
    {
      kind: 'para',
      text: 'N-linked glycosylation has a first act in the ER. Its sibling has none. O-linked glycosylation — the O standing for the oxygen of the bond — happens ENTIRELY in the Golgi, sugar by sugar, with no en-bloc precursor and no ER involvement at all. The first sugar (usually N-acetylgalactosamine) is bolted directly onto the hydroxyl oxygen of a serine or threonine side chain by a Golgi-resident transferase, and subsequent sugars are added one at a time, each enzyme passing its product to the next. The contrast with the N-linked craft is the exam’s favourite table: N-linked starts in the ER en bloc onto Asn of N-X-S/T; O-linked is Golgi-only, stepwise, onto Ser/Thr. Two classes, two attachment chemistries, two entirely different build plans.',
    },
    {
      kind: 'para',
      text: 'The O-linked craft’s showcase products are the mucins — the enormously long, densely O-glycosylated proteins that form the slippery, protective mucus coats of the gut, airway and other wet epithelia. A mucin carries hundreds of O-linked trees per molecule, each a few sugars long, and the sheer density of trees both hydrates the protein (sugars are water magnets) and shields it from digestive proteases (a protease must climb past a forest of sugar before it can cut). Mucus, saliva and the protective coatings of the body’s inner surfaces are O-linked glycosylation made visible. The Ser/Thr anchoring matters too: because serines and threonines are common, O-linked sites are NOT dictated by a crisp three-residue code like N-X-S/T — there is no strict sequon for O-linked, which is exactly why the exam contrasts the two crafts by their codes as well as their organs.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'O-linked glycosylation', def: 'the Golgi-only craft: sugars added one at a time onto the hydroxyl oxygen of Ser or Thr side chains — no en-bloc precursor, no ER act, no strict sequon. The mucins’ mucus is its showcase.' },
        { term: 'N-linked glycosylation', def: 'the two-act craft: the ER builds the 14-sugar tree Glc3Man9GlcNAc2 en bloc and transfers it onto an Asn of the N-X-S/T sequon; the Golgi edits the draft into the final address.' },
        { term: 'Sequon (N-X-S/T)', def: 'the three-residue code marking a legal N-linked site: Asn, then any residue except proline, then Ser or Thr. Necessary, not sufficient — the tree lands only where the threading machinery can reach.' },
        { term: 'Dolichol phosphate', def: 'the lipid carrier embedded in the ER membrane on which the 14-sugar tree is assembled sugar by sugar before the one-cut en-bloc transfer.' },
        { term: 'Mucin', def: 'a very large, heavily O-glycosylated protein whose hundreds of small sugar trees hydrate it into mucus and shield its peptide chain from proteases — the gut’s and airway’s slippery armour.' },
        { term: 'Sialic acid', def: 'the terminal, negatively charged sugar the trans-face sialyltransferases cap onto finished N-linked trees — the last sugar added, and the signature of a completed address.' },
      ],
    },

    /* ================================================================ */
    /* 4. the M6P tag and I-cell disease                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The M6P Tag and I-Cell Disease: One Missing Writer' },
    {
      kind: 'para',
      text: 'Now the register’s centrepiece — the address that makes the Golgi a sorting office rather than a sugar factory. Lysosomal enzymes are soluble proteins: synthesised in the ER like any secreted protein, they enter the lumen with the same 14-sugar draft as everything else. Nothing about their peptide chains says lysosome. Their destination is written entirely as a post-translational edit: in the CIS Golgi, an enzyme called GlcNAc phosphotransferase recognises a folded signal patch on the lysosomal hydrolase and stamps mannose-6-phosphate — M6P — onto one or more of the tree’s mannoses. That phosphate is the entire address. Deeper in the stack, at the trans-Golgi network, membrane-spanning M6P receptors protrude into the lumen, bind the tag, and package the enzyme into clathrin-coated vesicles bound for the endosome-lysosome line. The logic is a two-key system: the WRITER at the cis face, the READER at the TGN.',
    },
    {
      kind: 'figure',
      caption: 'The M6P decision tree: a lysosomal enzyme arrives at the cis Golgi; GlcNAc phosphotransferase (the address writer) stamps M6P onto its tree; the M6P receptor (the reader) catches the tag at the TGN and ships the enzyme to the lysosome. If the writer is missing — I-cell disease — every enzyme leaves untagged through the default secretory exit, and the lysosomes starve.',
      svg: cell4Fig2({ aria: 'The M6P decision tree as a flowchart: a box labelled a lysosomal enzyme arrives from the E R at the C I S Golgi leads to the writer box G N GlcNAc phosphotransferase recognises a signal patch and writes M6P onto the tree; the tagged branch goes green through M6P receptor reads it at the T G N to the L Y S O S O M E; the untagged branch drops red to a box reading default secretory exit, enzymes are secreted from the cell; a red card labels I-cell disease mucolipidosis two: no writer, every enzyme untagged, lysosomes starve; a bottom rail states the address law, tag written goes to the lysosome, no tag goes to secretion, the default is export.' }),
    },
    {
      kind: 'para',
      text: 'The reason the system uses a signal PATCH rather than a sequence tag is worth one paragraph, because IBO examiners love the distinction. The phosphotransferase cannot read the enzyme’s primary sequence — lysosomal enzymes share no common peptide motif. Instead the enzyme’s finished 3D fold brings residues from distant parts of the chain together into a conformational patch that the writer recognises. This has two consequences. First, only properly folded lysosomal enzymes get tagged: an unfolded or misfolded hydrolase exposes the wrong geometry and fails the address check — folding proofreading and addressing are coupled. Second, the patch lives on the PROTEIN while the ADDRESS lives on the SUGAR: the protein’s patch selects it, the writer stamps the tree, and the sugar carries the address onward. Two molecules, two roles, one collaboration.',
    },
    {
      kind: 'para',
      text: 'And when the writer itself is missing, the entire register collapses in one specific, predictable, examinable way. I-cell disease — clinically, mucolipidosis II — is an inherited deficiency of GlcNAc phosphotransferase. Walk the logic forward and the phenotype writes itself: no writer, so NO lysosomal enzyme gets the M6P tag; no tag, so the TGN receptors have nothing to bind; nothing bound, so every lysosomal enzyme defaults through the secretory export lane and is SECRETED from the cell; secreted enzymes never reach lysosomes, so the lysosomes fill instead with undegraded material — the inclusion bodies that give the disease its name (the patient’s fibroblasts are stippled with granular inclusions, the I of I-cell); and the debris accumulates until bones, joints, heart and development fail, severely, in early childhood. Meanwhile the secreted enzymes sit at abnormally high levels in the plasma — the diagnostic clue. One missing writer, and every hydrolase the cell carefully builds is mailed to the outside world.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The exam’s favourite trap: the tag is on the SUGAR, and the writer is the enzyme that is missing',
      text: 'Three confusions to kill on sight. (1) I-cell disease is NOT a defect in the M6P receptor — the receptors are present and waiting; the WRITER (GlcNAc phosphotransferase) is what is missing, so the receptors are left idle. (2) The M6P address is carried on the SUGAR TREE (on mannose residues), not on the peptide — the peptide contributes only the signal patch that lets the writer SELECT the enzyme. (3) The default lane is SECRETION: an untagged lysosomal enzyme is not destroyed and not stranded in the Golgi — it ships out of the cell, which is why plasma enzyme levels RISE while lysosomes starve. Say all three correctly and the I-cell question is free marks.',
    },

    /* ================================================================ */
    /* 5. the station walk                                               */
    /* ================================================================ */
    { kind: 'heading', text: 'The Station Walk: Enzyme Residency and the KDEL Retrieval Loop' },
    {
      kind: 'para',
      text: 'Assemble the register’s pieces into the walk a protein actually takes. Cargo arrives at the cis face carrying the ER’s 14-sugar draft. At the cis station, mannosidase I trims three mannoses — the draft drops from 14 sugars to 11. At the medial station, GlcNAc-transferase I adds the first N-acetylglucosamine onto a trimmed branch — the commit step that converts the tree from high-mannose type to complex type; mannosidase II and further transferases extend it. At the trans station, galactosyltransferase adds galactose to the tips, and sialyltransferase caps them with sialic acid — the terminal sugar, the signature of a finished address. Four named enzymes, three stations, one walk. The residency map below is the lesson’s ladder, and naming who lives on which rung is a standing exam request.',
    },
    {
      kind: 'figure',
      caption: 'The station ladder: cargo flows cis → trans while the resident enzymes act in fixed order — mannosidase I at cis, GlcNAc-transferase I at medial, galactosyltransferase and sialyltransferase at trans, with the TGN’s M6P-receptor read as the final sorting act. The side card names the two traffic models; the retrieval card shows the KDEL loop.',
      svg: cell4Fig3({ aria: 'A four slab ladder with cargo flowing upward from the bottom: C I S with mannosidase one trimming three mannose off the fourteen sugar tree, M E D I A L with GlcNAc-transferase one adding the first GlcNAc as the complex tree commit, T R A N S with galactosyltransferase adding galactose to branch tips, and T G N with sialyltransferase capping with sialic acid and the M6P receptor sorting tagged enzymes to the lysosome; a side card names the two models, cisternal maturation and vesicular shuttle, and a retrieval card describes the K D E L loop fetching escaped E R residents back in C O P I vesicles.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the stations stay in order — and what keeps ER residents from getting lost',
      text: 'The station order is enforced by residency: each transferase is retained in its own cisterna (by the length and composition of its membrane-spanning region and by oligomerisation with its neighbours), so cargo must physically move to meet the next enzyme — the enzymes do not chase the cargo. But the system also runs a recovery lane: ER residents that wander into the Golgi with the outbound flow carry the C-terminal tetrapeptide KDEL, a receptor in the cis Golgi and the ERGIC catches the tag, and COPI-coated vesicles ferry the escapee BACK to the ER. KDEL is the retrieval tag of lesson 4.5, named here because it lives on this traffic map: the Golgi’s exit lanes are one-way for cargo that means to leave, and two-way for residents that strayed. Quality control, not exile.',
    },
    {
      kind: 'para',
      text: 'Two further residency facts complete the walk. The TGN’s own resident set includes the M6P receptors — membrane proteins whose lumenal domain binds the tag and whose cytoplasmic tail recruits the clathrin coat — so the final sorting act is itself a residency decision, made at the last rung. And the retrograde lane is busy in BOTH directions: COPI vesicles not only carry KDEL escapees home but also recycle the residency enzymes themselves backward between rungs — the traffic that cisternal maturation needs to swap each cisterna’s enzyme set as it ages. The stack’s order is maintained by the same vesicles that threaten to dissolve it, which is the quiet elegance of the whole design.',
    },

    /* ================================================================ */
    /* 6. the stack arithmetic derivation                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations: Turning the Registers into Arithmetic' },
    {
      kind: 'para',
      text: 'The three registers of this lesson — the sugar census, the M6P address law, the stack geometry — each reduce to arithmetic an examiner can ask and a candidate can reproduce. The illustrations below work each one in full, and the derivation that opens them bounds the stack’s combinatorics honestly, because the honest hedge is itself examinable: the Golgi is a living organ with a range of shapes, and the correct answer to “how many enzyme-dwell opportunities does a stack offer?” is a range, not a count.',
    },
    {
      kind: 'derivation',
      title: 'The stack arithmetic: bounding the dwell opportunities',
      statement: 'A typical mammalian stack carries 4–8 cisternae, and the processing ladder offers roughly three acting stations per crossing (cis-acting, medial, trans-acting to the TGN). Bound the number of enzyme-dwell opportunities a cargo may meet.',
      steps: [
        {
          label: 'Set the low bound',
          formula: '4 \\text{ rungs} \\times 3 \\text{ stations per rung} = 12',
          explanation: 'The shallowest legal stack (4 cisternae) offers 12 dwell opportunities: a 4-rung pile still hosts the cis, medial and trans-acting stations, just compressed.',
        },
        {
          label: 'Set the high bound',
          formula: '8 \\text{ rungs} \\times 3 \\text{ stations per rung} = 24',
          explanation: 'The deepest stack of the pinned range (8 cisternae) offers 24 — twice the shallow pile, with more rungs between the acting stations.',
        },
        {
          label: 'State the honest hedge',
          formula: '12 \\leq \\text{dwell opportunities} \\leq 24',
          explanation: 'The answer is the range 12–24, not a single count. A mid-range 6-rung stack offers about 18. Any exam answer that quotes an exact number for a living stack has overclaimed.',
        },
        {
          label: 'Say what the arithmetic is for',
          formula: '\\text{more rungs} \\Rightarrow \\text{more sequential edits} \\Rightarrow \\text{finer addresses}',
          explanation: 'The dwell count bounds how many station-by-station edits a tree may meet before export — the geometric reason deeper stacks (in professional secretory cells) carry richer glycosylation patterns.',
        },
      ],
      result: 'The stack offers between $12$ and $24$ dwell opportunities ($4\\text{–}8$ rungs × ~3 stations) — a hedged range, because a living organ carries a range of shapes.',
    },

    /* ================================================================ */
    /* 7. the three illustrations                                        */
    /* ================================================================ */
    {
      kind: 'example',
      title: 'Illustration 1 — the 14-sugar census: every column of the en-bloc ledger',
      steps: [
        'Sol. Four columns: the families, the sum, the anchor, and the hand-off to the Golgi.',
        'Column 1 — the families: the precursor’s name reads as the census. $\\text{Glc}_3$ is 3 glucose; $\\text{Man}_9$ is 9 mannose; $\\text{GlcNAc}_2$ is 2 N-acetylglucosamine.',
        'Now column 2 — the sum: $3 + 9 + 2 = 14$ sugars in the whole tree, assembled one sugar at a time on the dolichol lipid carrier inside the ER membrane.',
        'So column 3 — the anchor: the first GlcNAc is bolted to the amino group of an Asn sitting in the N-X-S/T sequon — Asn, any residue except proline, then Ser or Thr. That nitrogen bond is the N of N-linked.',
        'And column 4 — the hand-off: the oligosaccharyltransferase clips the entire 14-sugar tree off the carrier and onto the Asn in ONE cut — en bloc — while the protein is still threading through the translocon.',
        'Check the reading of the caps: the 3 terminal glucoses are the ER folding machinery’s grips (calnexin and calreticulin hold the protein by a remaining glucose); the Golgi then trims and rewrites the draft into the final address.',
        'Hence the ledger: 3 glucose + 9 mannose + 2 GlcNAc = 14 sugars, transferred en bloc in the ER onto an Asn of N-X-S/T — the draft the Golgi edits.',
      ],
      figures: [{ caption: 'The census as a sum: 9 mannose + 3 glucose + 2 GlcNAc = 14 sugars, the whole tree transferred en bloc — the Golgi’s raw material.', svg: cell4S1({ aria: 'A small census diagram: three boxes reading mannose nine, glucose three, and GlcNAc two, arrows joining into a green box reading nine plus three plus two equals fourteen sugars, Glc3Man9GlcNAc2 transferred en bloc, with a note that the Golgi receives the whole tree and edits it station by station.' }) }],
      answer: 'Glc3Man9GlcNAc2 = 3 + 9 + 2 = 14 sugars; the first GlcNAc anchors to the Asn of an N-X-S/T sequon; the whole tree transfers in one en-bloc cut in the ER.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the M6P address logic: predicting the whole I-cell phenotype',
      steps: [
        'Sol. Five moves: the writer, the stamp, the reader, the default, and the disease the missing writer predicts.',
        'Move 1 — the writer: in the cis Golgi, GlcNAc phosphotransferase recognises a folded signal PATCH on a lysosomal enzyme and stamps mannose-6-phosphate onto the enzyme’s N-linked tree.',
        'Now move 2 — the stamp: the address is M6P on the SUGAR (on mannose residues), not on the peptide — the protein’s patch merely lets the writer SELECT the enzyme.',
        'So move 3 — the reader: at the TGN, M6P receptors bind the tag lumenally and recruit clathrin coats cytoplasmically — tagged cargo buds toward the endosome-lysosome line.',
        'Then move 4 — the default: an UNTAGGED enzyme has no receptor to bind; the default lane for untagged TGN cargo is the secretory exit — the enzyme ships out of the cell.',
        'And move 5 — the disease: remove the writer (I-cell disease, mucolipidosis II) and EVERY enzyme goes untagged at once: the lysosome’s entire enzyme fleet is secreted, plasma enzyme levels rise (the diagnostic clue), lysosomes fill with undegraded inclusion bodies, and bones, joints, heart and development fail in early childhood.',
        'Hence the address law: tag written → lysosome; no tag → secretion — and losing the writer reroutes the whole fleet, which is why the exam asks for the missing enzyme by name: GlcNAc phosphotransferase.',
      ],
      answer: 'Writer (cis, GlcNAc phosphotransferase) → stamp (M6P on the tree’s mannoses) → reader (TGN M6P receptors) → lysosome; no writer (I-cell, mucolipidosis II) → no tag → default secretory exit → lysosomes starve while plasma enzyme levels rise.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the stack arithmetic: rungs, stations and the honest hedge',
      steps: [
        'Sol. Three columns: the rung count, the station count, and the product hedged between its bounds.',
        'Column 1 — the rungs: a typical mammalian stack carries 4–8 cisternae; the pinned range spans five integer rungs, and a mid-range stack carries about 6.',
        'Now column 2 — the stations: the processing ladder offers roughly 3 acting stations per crossing — the cis-acting edit (mannosidase I), the medial commit (GlcNAc-transferase I), and the trans-acting finish (galactosyltransferase, sialyltransferase) with the TGN read.',
        'So column 3 — the product: at the low end $4 \\times 3 = 12$ dwell opportunities; at the high end $8 \\times 3 = 24$; mid-range $6 \\times 3 = 18$.',
        'And the honesty step: a living organ carries a RANGE of shapes — any answer quoting an exact dwell count has overclaimed. The examinable statement is the bound: 12–24, hedged.',
        'Hence the arithmetic: 4–8 rungs × ~3 stations = 12–24 sequential-edit opportunities — the geometric reason deeper stacks in professional secretory cells carry richer, more finely edited trees.',
      ],
      figures: [{ caption: 'The stack arithmetic, drawn: 4–8 rungs times roughly 3 stations per rung gives 12–24 dwell opportunities — a hedged range, not a count.', svg: cell4S4({ aria: 'A small arithmetic diagram: a green box reading stack rungs four to eight cisternae the pinned mammalian range, times an amber box reading processing stations per rung about three, cis acting medial and trans acting, giving an orange box reading four times three equals twelve through eight times three equals twenty four dwell opportunities, a range not a count, with a caption that the tree’s final shape depends on which stations it dwells at.' }) }],
      answer: '4–8 cisternae × ~3 acting stations = 12–24 dwell opportunities per crossing (mid-range ≈ 18) — quoted as a hedged range, never an exact count.',
    },

    /* ================================================================ */
    /* 8. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1999 — Günter Blobel’s Nobel: proteins carry their own addresses',
      text: 'The 1999 Nobel Prize in Physiology or Medicine went to Günter Blobel for the signal hypothesis — the discovery that proteins carry INTRINSIC signals that direct them to their destinations in the cell. This lesson is that principle, written in sugar. The N-terminal signal peptides of lesson 4.5 get proteins into the ER; the folded signal patches let the cis Golgi’s GlcNAc phosphotransferase SELECT lysosomal enzymes; the M6P stamps, the KDEL retrieval tags and the residency signals of the Golgi enzymes themselves are all the same idea at successive stations: the destination is written into the molecule (or onto its sugar tree), not dictated by a central dispatcher. Blobel’s lecture tracked the lineage from Palade’s secretion work through to the address tags — and every tag this lesson names descends from that one principle.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — the boards’ favourite sorting questions',
      text: 'NEET (Unit III, Cell: Structure and Function, after NCERT Class 11 “Cell: The Unit of Life”): the Golgi apparatus is quotable as the packaging-and-dispatch unit — expect “who coined the term and what does it package” (Camillo Golgi, 1898; glycoproteins and glycolipids), the cis/trans polarity, and one-mark items on glycosylation being a Golgi function. IBO cell biology treats this lesson as a DEEP question bank: the M6P/I-cell causal chain (writer → tag → reader → default secretion), the signal-patch-versus-sequence-tag distinction, and the en-bloc census 3 + 9 + 2 = 14 are all classic IBO eliminations. MCAT biological foundations asks post-translational trafficking: where each glycosylation class starts, what the TGN reads, and what I-cell disease’s plasma-enzyme rise means. IB Biology (AHL 1.3) and A-Level ask the two models of intra-Golgi traffic and the N- versus O-linked contrast. This is an exam-style mapping of syllabus territory, not a quotation of any past paper. The safe formulations: N-linked = ER start, en bloc, Asn of N-X-S/T, Golgi edits; O-linked = Golgi-only, sugar by sugar, Ser/Thr; M6P = written in cis by GlcNAc phosphotransferase, read at TGN; I-cell = the missing WRITER, secretion default, lysosomal starvation.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards’ manner, not a reproduction of any past paper. Three marking habits worth stealing now. First, when a question names a disease, answer with the CAUSAL CHAIN, not the symptom list: for I-cell, “missing GlcNAc phosphotransferase → no M6P → default secretion → lysosomal starvation → inclusions” scores every mark in order. Second, when a question gives a sugar census, write the FAMILY COUNTS before the sum: “3 glucose, 9 mannose, 2 GlcNAc” survives even if the addition fumbles. Third, when a question asks which organ does what, quote the two-face law — ER builds en bloc, Golgi edits and sorts — because the board’s marking schemes allocate marks to the ORGAN and the CRAFT separately.',
    },

    /* ================================================================ */
    /* 9. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Golgi’s Sorting Craft — five quick checks',
      items: [
        {
          q: 'Where and how does a protein acquire its first N-linked sugar tree?',
          options: [
            'in the ER: the 14-sugar tree is assembled en bloc on a dolichol carrier and transferred in one cut onto an Asn of the N-X-S/T sequon',
            'in the cis Golgi: sugars are added one at a time as the protein crosses the first cisterna',
            'in the TGN: the finished tree is attached just before the export vesicle buds',
            'in the lysosome: the tree is assembled there and carried back to the Golgi',
            'nowhere in particular: trees attach wherever a serine or threonine happens to sit',
          ],
          answer: 0,
          explain: 'The pinned craft: the ER builds Glc3Man9GlcNAc2 (3 + 9 + 2 = 14 sugars) on dolichol phosphate and the oligosaccharyltransferase transfers the WHOLE tree en bloc onto an Asn within N-X-S/T while the protein threads through the translocon. Option B describes the Golgi’s EDITING of the draft, not the ER’s building. Option C reverses the order — the TGN reads finished addresses, it does not write first drafts. Option D confuses the destination with the origin. Option E is doubly wrong: serine/threonine anchoring is the O-linked craft, and “wherever it happens” ignores the sequon code.',
        },
        {
          q: 'In I-cell disease, the mutated gene’s product is GlcNAc phosphotransferase. Which statement correctly completes the causal chain?',
          options: [
            'the M6P receptors mutate and can no longer bind mannose-6-phosphate',
            'lysosomal enzymes lose their signal patches and are destroyed in the ER',
            'the Golgi stack collapses because cisternal maturation stops',
            'no M6P tag is written, so lysosomal enzymes default through the secretory exit and the lysosomes starve',
            'the enzymes are tagged correctly but clathrin cannot bud them from the TGN',
          ],
          answer: 3,
          explain: 'The writer is what is missing: without GlcNAc phosphotransferase, NO enzyme receives the M6P stamp, the TGN receptors have nothing to bind, and untagged cargo takes the DEFAULT lane — secretion — so the whole hydrolase fleet ships out while lysosomes fill with undegraded inclusions. Option A names the wrong component: the receptors are present and idle. Option B is wrong twice — the signal patches are intact, and untagged enzymes are not destroyed, they are SECRETED (the plasma-enzyme rise is the diagnostic clue). Option C invents a structural collapse; the stack works fine, it simply cannot address one cargo class. Option E is a budding defect, not a tagging defect — and again the tag is never written.',
        },
        {
          q: 'The en-bloc precursor Glc3Man9GlcNAc2 carries which census?',
          options: [
            '3 mannose, 9 glucose, 2 N-acetylglucosamine',
            '3 glucose, 9 mannose, 2 N-acetylglucosamine — fourteen sugars in all',
            '3 galactose, 9 sialic acid, 2 fucose — fourteen sugars in all',
            '14 glucose residues arranged in three branches',
            '2 glucose, 3 mannose, 9 N-acetylglucosamine',
          ],
          answer: 1,
          explain: 'Read the subscripts as the census: Glc3 = 3 glucose (the caps the folding machinery grips), Man9 = 9 mannose (the trunk and three branches), GlcNAc2 = 2 N-acetylglucosamine (the base, the first bolted to the Asn). Sum: 3 + 9 + 2 = 14. Option A swaps glucose and mannose — the timber of the tree is mannose. Option C names the Golgi’s ADDITION sugars (galactose, sialic acid), which are not in the ER draft. Option D erases the family structure. Option E shuffles the counts; only 3/9/2 in the name’s order is correct.',
        },
        {
          q: 'Which residency map matches the station walk for the N-linked tree?',
          options: [
            'cis: sialyltransferase; medial: mannosidase I; trans: GlcNAc-transferase I',
            'all four named enzymes sit together in the TGN and act simultaneously',
            'cis: galactosyltransferase; medial: sialyltransferase; trans: mannosidase I',
            'cis: mannosidase I; medial: GlcNAc-transferase I; trans: galactosyltransferase then sialyltransferase',
            'the enzymes float free in the cytosol and act on whichever cargo they meet',
          ],
          answer: 3,
          explain: 'The walk runs: cis mannosidase I trims 3 mannose off the 14-sugar draft; medial GlcNAc-transferase I adds the first GlcNAc (the complex-tree commit); trans galactosyltransferase adds galactose, then sialyltransferase caps with sialic acid — finishing just before the TGN’s M6P-receptor sort. Option A and Option C run the ladder backwards (terminal sugars first, trimming last — chemically impossible, the commit step must precede the caps). Option B collapses the stations; the whole point of residency is that each enzyme acts in its own rung. Option E places lumenal enzymes in the cytosol, where no sugar tree is accessible.',
        },
        {
          q: 'Which statement about the two models of traffic across the Golgi stack is correct?',
          options: [
            'cisternal maturation is proven and the vesicular shuttle is falsified',
            'the vesicular shuttle is proven and cisternal maturation is falsified',
            'both are named honestly: giant cargo seen mid-stack inside cisternae supports maturation, while enzyme-hopping vesicles support the shuttle — the evidence is split',
            'neither model involves vesicles; cargo simply diffuses across the stack',
            'both models require the cisternae to remain fixed for life',
          ],
          answer: 2,
          explain: 'The honest verdict: the evidence is split, and both models are taught. Maturation’s banner exhibit is GIANT cargo — collagen rods and scale assemblies too big for shuttle vesicles — watched sitting inside cisternae at mid-stack positions, where maturation says they ride. Shuttle’s banner exhibit is vesicles caught carrying enzymes between cisternae, plus fast-moving proteins that outpace cisternal ageing. Option A and B each claim a falsification that never happened. Option D is false — both models lean on vesicles (maturation needs retrograde COPI to swap enzymes; shuttle uses anterograde vesicles for cargo). Option E describes only the fixed-rung picture, contradicted by maturation’s ageing rungs.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises                                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercise Set — Fifteen Exam-Style Questions, L1 to L6' },
    {
      kind: 'exercises',
      title: 'Exam-style drill: the Golgi’s two faces, the sugar census and the M6P address',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the Golgi stack’s two faces, state which direction cargo moves between them, and give the typical mammalian cisternae count.',
              solution: [
                'Sol. Two faces, one direction of flow, one pinned count.',
                'The two faces: the CIS face — the entry pole, oriented toward the ER — and the TRANS face — the exit pole, which carries the trans-Golgi network (TGN).',
                'The flow: cargo enters at the CIS face (delivered by COPII vesicles via the ERGIC), is edited rung by rung down the stack, and exits at the TRANS face, where the TGN buds the outbound vesicles.',
                'The count: a typical mammalian stack carries $4\\text{–}8$ flattened cisternae — deep enough for distinct processing stations, shallow enough to cross in minutes.',
                'Hence: cis = entry, trans = exit, 4–8 cisternae in a typical mammalian stack.',
              ],
              answer: 'CIS face = entry (from the ER via the ERGIC); TRANS face = exit (the TGN buds outbound vesicles); a typical mammalian stack carries 4–8 cisternae.',
            },
            {
              q: 'State the two classes of glycosylation and give three contrasts between them (where each starts, how the tree is built, and which residue anchors the sugar).',
              solution: [
                'Sol. Two classes, three contrasts, one shared organelle.',
                'Contrast 1 — where it starts: N-linked glycosylation STARTS in the ER (the en-bloc 14-sugar draft is attached there); O-linked glycosylation is GOLGI-ONLY — it never touches the ER.',
                'Contrast 2 — the build plan: N-linked is assembled EN BLOC (the whole 14-sugar tree Glc3Man9GlcNAc2 is built on dolichol and transferred in one cut); O-linked is built SUGAR BY SUGAR, one transferase adding one sugar at a time, with no precursor.',
                'Contrast 3 — the anchor: N-linked trees attach to the amino group of an ASN side chain (the N of N-linked) within the N-X-S/T sequon; O-linked trees attach to the hydroxyl oxygen of a SERINE or THREONINE (the O of O-linked), with no strict sequon.',
                'Hence: N-linked = ER start, en bloc, Asn of N-X-S/T; O-linked = Golgi-only, stepwise, Ser/Thr — and the Golgi edits the N-linked draft while building every O-linked tree.',
              ],
              answer: 'N-linked: starts in the ER, built en bloc as the 14-sugar Glc3Man9GlcNAc2 tree, anchored to an Asn of N-X-S/T; O-linked: Golgi-only, built sugar by sugar, anchored to Ser or Thr hydroxyls.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The ER’s en-bloc precursor carries 3 glucose, 9 mannose and 2 N-acetylglucosamine. (a) Compute the total sugar count. (b) Name each family’s role in the finished tree. (c) Explain what “en bloc” means and why the cell transfers the tree this way.',
              figures: [{ caption: 'The census as a sum: 9 mannose + 3 glucose + 2 GlcNAc = 14 sugars, the whole tree transferred en bloc — the Golgi’s raw material.', svg: cell4S1({ aria: 'A small census diagram: three boxes reading mannose nine, glucose three, and GlcNAc two, arrows joining into a green box reading nine plus three plus two equals fourteen sugars, Glc3Man9GlcNAc2 transferred en bloc, with a note that the Golgi receives the whole tree and edits it station by station.' }) }],
              solution: [
                'Sol. A sum, a role call, and the meaning of wholesale.',
                'Now (a): $3 + 9 + 2 = 14$ — the precursor Glc3Man9GlcNAc2 carries fourteen sugars, read straight off the name’s subscripts.',
                'So (b): the 2 GlcNAc form the base (the first bolted to the Asn anchor); the 9 mannose form the trunk and three branches (the tree’s timber); the 3 glucose cap the branch tips — the grips the ER folding machinery (calnexin–calreticulin) reads.',
                'And (c): en bloc means WHOLESALE — the entire 14-sugar tree is assembled in advance on the dolichol lipid carrier and transferred in ONE enzymatic cut onto the Asn while the protein still threads through the translocon.',
                'Check the design logic: one standard draft stamped upstream lets the Golgi customise every downstream address — the ER never needs to know each protein’s destination.',
                'Hence: 14 sugars; GlcNAc base, mannose timber, glucose caps; en bloc = one whole-tree, one-cut transfer from the ER’s draft-and-edit division of labour.',
              ],
              answer: '(a) 3 + 9 + 2 = 14 sugars; (b) 2 GlcNAc = the Asn-anchored base, 9 mannose = trunk and three branches, 3 glucose = the folding machinery’s caps; (c) en bloc = the whole tree built on dolichol and transferred in a single cut — a standard draft the Golgi edits.',
            },
            {
              q: 'A textbook stack carries 4–8 cisternae. (a) How many integer rungs does that range span? (b) Name the two rival models of cargo crossing and give each model’s banner exhibit. (c) Which model does the modern synthesis favour?',
              solution: [
                'Sol. A span, two models, and the honest verdict.',
                'Now (a): $8 - 4 + 1 = 5$ — the pinned range spans five integer rungs (4, 5, 6, 7, 8 cisternae).',
                'So (b): the CISTERNAL MATURATION model — the cisternae themselves age and move forward, cargo riding inside while enzymes are swapped by retrograde vesicles — exhibits GIANT cargo (collagen rods, scale-like assemblies) seen mid-stack INSIDE cisternae, too big for any shuttle vesicle.',
                'And (b) continued: the VESICULAR SHUTTLE model — fixed cisternae, cargo hopping forward in small vesicles while enzymes stay resident — exhibits vesicles caught carrying enzymes between rungs, and fast-moving proteins that outpace cisternal ageing.',
                'And (c): the modern synthesis runs BOTH at once — maturation as the bulk flow, vesicles as the fine-tuning — because the evidence is split, and claiming either falsification overstates it.',
                'Hence: 5 rungs; maturation (giant cargo inside the rungs) versus shuttle (enzyme-hopping vesicles); the honest answer is both, with the evidence split.',
              ],
              answer: '(a) 8 − 4 + 1 = 5 rungs; (b) cisternal maturation — giant mid-stack cargo inside cisternae — versus vesicular shuttle — enzyme-hopping vesicles between fixed rungs; (c) the synthesis runs both: maturation as bulk flow, vesicles as fine-tuning.',
            },
            {
              q: 'A protein sequence contains the tripeptide N-P-T and another contains N-A-S. (a) Which is a legal N-linked glycosylation site, and why? (b) Which residue carries the tree? (c) Which residues would anchor an O-linked tree instead?',
              solution: [
                'Sol. One sequon, one exception, two alternative anchors.',
                'Now (a): the sequon is N-X-S/T — asparagine, then any residue X EXCEPT proline, then serine or threonine. N-P-T has proline in the X slot, so it is NOT a legal site; N-A-S (asparagine, alanine, serine) fits the code and IS a legal site.',
                'So (b): the tree always carries on the ASN — its side-chain amino group forms the N-linked bond (the N of N-linked).',
                'And (c): an O-linked tree anchors instead to the hydroxyl oxygen of a SERINE or THREONINE — no strict sequon governs O-linked sites; the Golgi-transferases read local context instead.',
                'Check the necessity clause: a legal sequon is necessary but not sufficient — the tree lands only where the threading machinery can reach the site in the lumen; N-A-S may or may not be glycosylated, but N-P-T never will be.',
                'Hence: N-A-S is the legal site; the Asn carries the tree; Ser/Thr would anchor an O-linked tree.',
              ],
              answer: '(a) N-A-S is legal (N-X-S/T with X = alanine); N-P-T fails because proline cannot occupy the X slot; (b) the asparagine carries the N-linked tree; (c) serine or threonine anchors an O-linked tree.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Order the four named enzymes of the station walk by their residency, from cis to TGN, and give each one’s single move on the N-linked tree.',
              figures: [{ caption: 'The station ladder: mannosidase I trims at cis, GlcNAc-transferase I commits at medial, galactosyltransferase and sialyltransferase finish at trans, and the TGN reads the M6P sort.', svg: cell4S3({ aria: 'A small four row ladder: C I S with mannosidase one trimming three mannose, M E D I A L with GlcNAc-transferase one adding the first GlcNAc, T R A N S with galactosyltransferase adding galactose, and T G N with sialyltransferase capping with sialic acid; arrows mark the flow from cis to out.' }) }],
              solution: [
                'Sol. Four enzymes, four rungs, one fixed order.',
                'Station 1 — CIS: mannosidase I trims 3 mannose off the 14-sugar draft, dropping the tree to 11 sugars and priming it for complex branching.',
                'Station 2 — MEDIAL: GlcNAc-transferase I adds the FIRST GlcNAc to a trimmed branch — the commit step that converts the tree from high-mannose type to complex type; mannosidase II and further transferases extend it.',
                'Station 3 — TRANS: galactosyltransferase adds galactose to the branch tips, finishing the scaffold.',
                'Station 4 — TRANS/TGN: sialyltransferase caps the tips with sialic acid, the terminal sugar — and the TGN’s M6P receptors read the finished addresses for the lysosomal sort.',
                'Hence the walk: mannosidase I (cis) → GlcNAc-transferase I (medial) → galactosyltransferase (trans) → sialyltransferase (trans/TGN) — trimming first, committing second, finishing last.',
              ],
              answer: 'cis mannosidase I (trims 3 mannose) → medial GlcNAc-transferase I (adds the first GlcNAc — the commit) → trans galactosyltransferase (adds galactose) → trans/TGN sialyltransferase (caps with sialic acid); the TGN then reads M6P for the lysosomal sort.',
            },
            {
              q: 'Write the M6P address law as a two-key system: who writes, where; who reads, where; and what each outcome is. Then state what the DEFAULT lane is for untagged cargo.',
              figures: [{ caption: 'The M6P decision, compressed: the writer at the cis Golgi, the reader at the TGN, and the two outcomes — lysosome for tagged, secretion for untagged.', svg: cell4S2({ aria: 'A small decision diagram: enzyme arrives at the cis Golgi, G N A c phosphotransferase writes M6P; tag on leads to the T G N receptor reading it and on to the lysosome; tag off leads to the default exit and secretion, labelled I-cell; a caption says lose the writer and every lysosomal enzyme ships to the outside.' }) }],
              solution: [
                'Sol. Two keys, two organs, one default.',
                'Key 1 — the WRITER: GlcNAc phosphotransferase, resident in the CIS Golgi, recognises a folded signal patch on a lysosomal enzyme and stamps mannose-6-phosphate onto the enzyme’s N-linked tree (on its mannose residues).',
                'Key 2 — the READER: M6P receptors, resident in the TGN, bind the tag from the lumen and package the enzyme into clathrin-coated vesicles bound for the endosome-lysosome line.',
                'Outcome 1 — TAG WRITTEN: writer stamps → reader binds → the enzyme ships to the LYSOSOME. This is the addressed lane.',
                'Outcome 2 — NO TAG: nothing for the reader to bind → the enzyme takes the DEFAULT lane, which is the SECRETORY exit — the enzyme is exported from the cell, not destroyed and not stranded.',
                'Hence the address law: tag written → lysosome; no tag → secretion — the default is EXPORT, which is why a missing writer (I-cell disease) mails the entire hydrolase fleet to the outside world.',
              ],
              answer: 'Writer = GlcNAc phosphotransferase at the CIS Golgi (stamps M6P onto the tree); reader = M6P receptors at the TGN (bind, then clathrin-bud to the lysosome); tagged → lysosome; untagged → default SECRETORY exit.',
            },
            {
              q: 'Contrast the N-linked and O-linked crafts across five axes: starting organ, precursor (if any), anchor residue, site code, and showcase product.',
              solution: [
                'Sol. Five axes, two crafts, one table answered in prose.',
                'Axis 1 — starting organ: N-linked STARTS in the ER (the draft is attached there); O-linked is GOLGI-ONLY, never touching the ER.',
                'Axis 2 — precursor: N-linked uses the en-bloc precursor Glc3Man9GlcNAc2 (14 sugars, built on dolichol, transferred in one cut); O-linked has NO precursor — sugars are added one at a time.',
                'Axis 3 — anchor residue: N-linked anchors to the amino group of an ASN; O-linked anchors to the hydroxyl oxygen of a SER or THR.',
                'Axis 4 — site code: N-linked follows the strict sequon N-X-S/T (proline barred in the X slot); O-linked has no strict sequon — context decides.',
                'Axis 5 — showcase product: N-linked’s finished forms are the addressed trees of every secreted and membrane protein (with M6P the lysosomal address); O-linked’s showcase is the MUCINS — the densely glycosylated, protease-shielded, water-holding proteins of mucus.',
                'Hence: N-linked = ER, en bloc, Asn, N-X-S/T, addressed trees; O-linked = Golgi-only, stepwise, Ser/Thr, no code, mucins.',
              ],
              answer: 'N-linked: ER start; en-bloc Glc3Man9GlcNAc2 precursor; Asn anchor; N-X-S/T code; addressed trees (M6P included). O-linked: Golgi-only; no precursor; Ser/Thr anchor; no strict code; the mucins of mucus.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A stack carries 4–8 cisternae and the ladder offers roughly 3 acting stations per crossing. (a) Compute the dwell-opportunity bounds and the mid-range value. (b) Why must the answer be hedged as a range? (c) What does a deeper stack buy the cell?',
              solution: [
                'Sol. Two bounds, one hedge, one dividend.',
                'Now (a) the bounds: at the low end $4 \\times 3 = 12$ dwell opportunities; at the high end $8 \\times 3 = 24$; a mid-range 6-rung stack gives $6 \\times 3 = 18$.',
                'So (b) the hedge: a living organ carries a RANGE of shapes — the count of rungs varies cell to cell and stack to stack, so any single exact number overclaims; the examinable statement is the bound $12 \\leq \\text{dwell opportunities} \\leq 24$.',
                'And (c) the dividend: more rungs means more sequential edits between the cis trim and the trans cap — deeper stacks (in professional secretory cells) carry richer, more finely edited trees, because each extra dwell refines the address further.',
                'Hence: 12–24 dwell opportunities (mid-range ≈ 18); hedged because stacks vary; deeper stacks buy finer addresses.',
              ],
              answer: '(a) 4 × 3 = 12, 8 × 3 = 24, mid-range 6 × 3 = 18; (b) a living stack varies — quote the range, never an exact count; (c) deeper stacks offer more sequential edits, hence richer, more finely addressed trees.',
            },
            {
              q: 'A child’s fibroblasts show membrane-bound inclusions and plasma lysosomal-hydrolase levels far above normal. (a) Name the disease and the missing enzyme. (b) Chain the five causal steps from the missing enzyme to the inclusions. (c) State the diagnostic logic of the plasma finding.',
              solution: [
                'Sol. Name it, chain it, read the plasma.',
                'Now (a): the disease is I-CELL disease (mucolipidosis II) and the missing enzyme is GlcNAc phosphotransferase — the M6P address writer of the cis Golgi.',
                'So (b), the chain: step 1 — no writer; step 2 — NO lysosomal enzyme receives the M6P tag (every hydrolase carries the tag or none does); step 3 — the TGN’s M6P receptors find nothing to bind; step 4 — untagged enzymes take the DEFAULT secretory exit and are exported from the cell; step 5 — the lysosomes, never receiving their fleet, fill with undegraded substrate — the membrane-bound inclusion bodies that name the disease.',
                'And (c) the plasma logic: the exported enzymes accumulate in the extracellular fluid, so plasma hydrolase levels RISE while intracellular lysosomal activity falls — a rise-and-starve signature that points at the addressing step, not the enzymes themselves.',
                'Check the components: the enzymes are made correctly and the receptors are intact — the failure is purely the missing WRITER; supply the writer and the whole chain reverses.',
                'Hence: I-cell disease (mucolipidosis II); no writer → no M6P → idle receptors → default secretion → lysosomal starvation and inclusions; the plasma rise is the exported fleet.',
              ],
              answer: '(a) I-cell disease (mucolipidosis II) — missing GlcNAc phosphotransferase; (b) no writer → no M6P tag → idle TGN receptors → default secretory export → lysosomes starve and form inclusions; (c) plasma hydrolases RISE because the whole fleet is exported — the rise-and-starve signature of an addressing failure.',
            },
            {
              q: 'An ER resident carrying the C-terminal tetrapeptide KDEL is found in the cis Golgi. (a) Name the tag’s reader and the vesicle coat that fetches the escapee home. (b) Which direction does that traffic run? (c) Explain why the cell runs a retrieval lane at all.',
              solution: [
                'Sol. The tag, the reader, the coat, the direction, and the why.',
                'Now (a): the reader is the KDEL receptor, resident in the cis Golgi and the ERGIC; it binds the C-terminal KDEL tetrapeptide and packs the escapee into COPI-coated vesicles.',
                'So (b): COPI runs RETROGRADE — Golgi → ER (with a stop through the ERGIC) — the reverse of the COPII anterograde lane.',
                'And (c): the retrieval lane is quality control, not exile. The ER’s residents (chaperones, folding catalysts) must be CONCENTRATED where folding happens; anterograde bulk flow inevitably leaks some into the Golgi, so a catch-and-return system keeps the workforce at its station without wasting the leaked molecules.',
                'Check the economy: KDEL means the escapee is recognised cheaply and specifically — the cell spends one tag and one receptor instead of rebuilding each escaped protein from scratch.',
                'Hence: the KDEL receptor reads the tag, COPI ferries the escapee back (Golgi → ER, retrograde), and the lane exists to keep ER residents concentrated where folding happens — quality control, not exile.',
              ],
              answer: '(a) the KDEL receptor reads the tag; COPI vesicles carry the escapee; (b) retrograde — Golgi → ER (via the ERGIC); (c) bulk flow inevitably leaks ER residents; retrieval keeps the folding workforce concentrated at the ER — quality control, not exile.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The M6P writer recognises a signal PATCH, not a sequence tag. (a) Explain what a signal patch is and why lysosomal enzymes need one. (b) State the two consequences of patch-based recognition. (c) Say where the address itself ends up living.',
              solution: [
                'Sol. The patch, two consequences, and where the address lives.',
                'Now (a): a signal patch is a set of residues brought together in 3D space by the protein’s finished FOLD — no single stretch of sequence carries the signal. Lysosomal enzymes share no common peptide motif, so a sequence tag cannot exist; the phosphotransferase reads the conformation the fold produces.',
                'So (b), consequence 1: only properly FOLDED enzymes get tagged — a misfolded hydrolase presents the wrong geometry and fails the address check, coupling folding proofreading to addressing.',
                'And (b), consequence 2: the SELECTOR is the protein, but the ADDRESS is the sugar — the patch lets the writer pick the enzyme; the stamp lands on the tree’s mannoses.',
                'And (c): the address lives on the SUGAR TREE (M6P on mannose residues of the N-linked tree), which is why the M6P receptors read sugar, not peptide.',
                'Hence: patch = fold-produced 3D signal, forced by the absence of any shared motif; folding quality and addressing couple; protein selects, sugar addresses.',
              ],
              answer: '(a) a signal patch is a 3D constellation of residues made by the folded enzyme — needed because lysosomal enzymes share no sequence motif; (b) only folded enzymes are tagged (folding proofread coupled to addressing), and the protein selects while the sugar carries the address; (c) the address lives on the tree’s mannose residues — M6P is a sugar tag.',
            },
            {
              q: 'The lesson calls the Golgi’s craft draft-and-edit. (a) State what the draft is and who stamps it. (b) State what the Golgi’s edits accomplish for a lysosomal enzyme end to end. (c) Predict what happens to a protein’s addressing if the Golgi’s editing enzymes were poisoned mid-stack.',
              solution: [
                'Sol. The draft, the edits, and the failure mode.',
                'Now (a): the draft is the standard 14-sugar tree Glc3Man9GlcNAc2, stamped by the ER — assembled on dolichol and transferred en bloc onto the Asn of an N-X-S/T sequon as the protein threads through.',
                'So (b): for a lysosomal enzyme the edits run: cis mannosidase I trims 3 mannose; GlcNAc-transferase I commits the complex tree at medial; trans galactosyltransferase and sialyltransferase finish the tips; and the ADDRESSING edit — GlcNAc phosphotransferase stamping M6P in the cis Golgi — marks the enzyme so the TGN’s receptors ship it to the lysosome.',
                'And (c): poison the editing enzymes and the draft never becomes an address — cargo leaves with unedited, unaddressable trees; M6P is never written, the TGN receptors bind nothing, lysosomal enzymes default to secretion, and every destination loses its specificity. The post office keeps its parcels but loses its stamps.',
                'Check the design lesson: the ER can standardise because the Golgi customises — break the customisation and the standard draft addresses nothing.',
                'Hence: the draft = the ER’s en-bloc 14-sugar tree; the edits = trim, commit, cap, and stamp M6P; poisoned edits = unaddressed cargo fleet-wide — secretion for the lysosomal line, chaos for the rest.',
              ],
              answer: '(a) the draft is the ER’s en-bloc 14-sugar Glc3Man9GlcNAc2 tree on every sequon-bearing protein; (b) the Golgi trims (mannosidase I), commits (GlcNAc-transferase I), caps (galactose, sialic acid) and — for lysosomal enzymes — stamps M6P, so the TGN ships them to the lysosome; (c) poisoned edits leave unaddressed trees: no M6P, idle receptors, default secretion fleet-wide.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design an experiment to prove a candidate protein is a lysosomal enzyme routed by the M6P pathway. Your toolbox: pulse-chase labelling, immunoprecipitation, glycosidase/phosphatase digestion, TGN-receptor binding assays, and cells from an I-cell patient. State the prediction each tool tests and the control that anchors it.',
              solution: [
                'Sol. Four predictions, each tied to a tool, each anchored by a control.',
                'Prediction 1 — the protein is secreted-pathway cargo that ENTERS the endomembrane system: pulse-chase labelling should show the protein synthesised in the ER, glycosylated en bloc, and moving to the Golgi within the chase. Control: a known cytosolic protein stays in the soluble fraction throughout.',
                'Prediction 2 — it carries the M6P tag: immunoprecipitate the protein and digest with phosphatase; M6P-specific binding assays should lose their signal after digestion. Control: digestion of an untagged secreted protein changes nothing.',
                'Prediction 3 — the TGN receptor READS it: the tagged protein should bind immobilised M6P receptors and be competed off by free mannose-6-phosphate. Control: free mannose (no phosphate) should NOT compete.',
                'Prediction 4 — the pathway, not the protein, is what reroutes in disease: in I-cell patient cells (no writer), the same protein should appear in the MEDIUM rather than the lysosomal fraction; expressing wild-type GlcNAc phosphotransferase should RESCUE the routing. Control: transfecting a dead kinase-domain mutant rescues nothing.',
                'Hence the proof chain: synthesis in the ER, a phosphatase-sensitive M6P tag, receptor binding competed by free M6P, and I-cell-dependent misrouting rescued by the writer — the M6P pathway demonstrated end to end.',
              ],
              answer: 'Show ER-to-Golgi entry by pulse-chase; prove a phosphatase-sensitive M6P tag; prove TGN-receptor binding competed by free mannose-6-phosphate; prove I-cell cells secrete the protein while wild-type phosphotransferase rescues the routing — with cytosolic, untagged, mannose-only and dead-enzyme controls anchoring each step.',
            },
            {
              q: 'A mutant cell line builds Golgi stacks of 12 cisternae — half again the deepest normal mammalian stack. (a) Predict the dwell-opportunity count on the standard ~3-station ladder and compare with the normal bound. (b) Predict two consequences for glycosylation and one cost. (c) Appraise whether the 12-rung count falsifies the pinned 4–8 register.',
              solution: [
                'Sol. Scale the ladder, price the consequences, then judge the pin.',
                'Now (a): $12 \\times 3 = 36$ dwell opportunities on the standard ladder — half again the deepest normal bound of 24 (from $8 \\times 3$), and three times the shallowest (12, from $4 \\times 3$).',
                'So (b), two consequences: first, more dwell opportunities means more sequential-edit events — trees can be trimmed, branched and capped more elaborately, so glycans may run richer and more heterogeneous; second, crossing time lengthens — cargo spends longer in the stack, which can SLOW secretion throughput even as it refines addresses.',
                'And (b) continued, the cost: residency must be maintained across twice as many interfaces — more retrograde COPI traffic to keep every rung’s enzyme set correct, and more membrane, energy andsorting overhead per stack.',
                'And (c), the appraisal: the pinned register says a TYPICAL mammalian stack carries 4–8 — a central-tendency statement, not a hard wall. A 12-rung mutant sits outside the typical range without falsifying the pin, the way a 2-metre human sits outside the typical range without falsifying human height.',
                'Hence: 36 dwell opportunities vs the normal 12–24 bound; richer but slower and costlier addressing; the 4–8 pin survives — it describes the typical stack, and this mutant is atypical by construction.',
              ],
              answer: '(a) 12 × 3 = 36 dwell opportunities — half again the normal 24 bound; (b) richer, more elaborate trees but slower crossing and heavier COPI/membrane overhead; (c) no falsification — 4–8 pins the TYPICAL mammalian stack, and an engineered 12-rung mutant is atypical by design.',
            },
          ],
        },
      ],
    },
  ],
}




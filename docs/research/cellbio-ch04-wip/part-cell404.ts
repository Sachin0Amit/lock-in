import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell404.ts — the part file for CELL-BIOLOGY lesson 4.4
 * "Lysosomes and Vacuoles" (EXAM-GAP LANE RUN 43, seat cell404, task 5-d).
 *
 * The lesson: what the Golgi’s sorting craft (4.3) was FOR. The M6P tag
 * written in the Golgi routes more than 50 luminal acid hydrolases to one
 * organelle — the lysosome, the cell’s recycling plant, running at pH
 * 4.5–5.0 inside a cytosol of 7.2. The pH ladder (4.5 < 5.0 < 5.5 < 7.2)
 * and the V-ATPase that pays for it; the hydrolase census by substrate
 * class (proteases, lipases, nucleases, phosphatases); the two digestion
 * paths that converge on the stomach (phagocytosis’s food vacuoles and
 * autophagy’s autophagosomes); de Duve’s 1949 acid-phosphatase latency
 * observation, the 1955 naming, the 1974 Nobel with Claude and Palade —
 * 25 years after the observation; Tay-Sachs as the stomach’s failure mode
 * (HEXA deficient, GM2 ganglioside piles up in neurons, the Ashkenazi
 * carrier frequency ~1/30 ≈ 3.3%, the carrier-screening register); and the
 * plant vacuole — the tonoplast, up to ~90% of a mature cell’s volume,
 * turgor pressure of 0.3–1 MPa (several atmospheres), storage of ions,
 * pigments and wastes, and the ~5.5 rung on the ladder.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell404.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from the
 * ch.3 exemplar renamed c44, helpers prefixed cell4 so sibling seats
 * cannot collide. TeX is double-backslashed inside TS strings; SVG text is
 * plain (en dashes for ranges, U+2212 for any minus, Unicode superscripts,
 * no carets, no dollar signs).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c44 = {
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
const f44 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r40 = (v: number): number => Math.round(v * 10) / 10

const cell4Txt = (
  x: number, y: number, s: string,
  size = 12.5, color = c44.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r40(x)}" y="${r40(y)}" font-family="${f44}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c44.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r40(x1)}" y1="${r40(y1)}" x2="${r40(x2)}" y2="${r40(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Dot = (x: number, y: number, color = c44.ink, r = 3.4): string =>
  `<circle cx="${r40(x)}" cy="${r40(y)}" r="${r}" fill="${color}"/>`

const cell4Ring = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r40(x)}" cy="${r40(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r40(cx)}" cy="${r40(cy)}" rx="${r40(rx)}" ry="${r40(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Rect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Block = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r40(x)}" y="${r40(y)}" width="${r40(w)}" height="${r40(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Path = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r40(x1)} ${r40(y1)} L ${r40(x)} ${r40(y)} L ${r40(x2)} ${r40(y2)} Z" fill="${color}"/>`
}

const cell4Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c44.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4Line(x1, y1, x2, y2, color, w, dash) + cell4Head(x2, y2, a, color, 8.5)
}

const cell4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c44.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the pH ladder drawn to scale, with the V-ATPase pump */
const cell4Fig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4Txt(W / 2, 28, 'the pH ladder drawn to scale: the lysosome runs at vinegar strength inside a neutral cell', 13, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'one pH unit apart = a tenfold step in hydrogen-ion concentration; every rung below 7.2 is bought with ATP', 11.5, c44.tealInk, 'middle'))

  /* the axis: pH 0..8 mapped x = 150 + pH * 92 */
  const x0 = 150
  const oy = 356
  const px = (p: number): number => x0 + p * 92
  parts.push(cell4Line(x0, 74, x0, oy, c44.ink, 2.4))
  parts.push(cell4Line(x0, oy, px(8) + 14, oy, c44.ink, 2.4))
  parts.push(cell4Arrow(x0, 74, x0, 60, c44.ink, 2))
  parts.push(cell4Arrow(px(8) + 14, oy, px(8) + 26, oy, c44.ink, 2))
  for (let p = 0; p <= 8; p++) {
    parts.push(cell4Line(px(p), oy, px(p), oy + 8, c44.ink, 2))
    parts.push(cell4Txt(px(p), oy + 24, 'pH ' + String(p), 11, c44.ink, 'middle'))
  }
  parts.push(cell4Txt(876, 420, 'lumen acidity →', 11.5, c44.ink, 'middle', '700'))

  /* the neutral mark at pH 7 */
  parts.push(cell4Line(px(7), 84, px(7), oy, c44.teal, 1.8, '6 5'))
  parts.push(cell4Txt(px(7), 100, 'the neutral mark, pH 7.0', 10.5, c44.tealInk, 'middle', '700'))

  /* row tracks — notes and names re-homed clear of the two ledger cards */
  const rows = [
    { y: 150, name: 'lysosomal lumen', lo: 4.5, hi: 5.0, fill: c44.orange, note: 'pH 4.5–5.0 — the stomach', nx: 540, nanchor: 'middle' as const },
    { y: 218, name: 'plant vacuole', lo: 5.5, hi: 5.5, fill: c44.teal, note: 'pH ≈ 5.5 — the sap', nx: 616, nanchor: 'end' as const },
    { y: 286, name: 'cytosol', lo: 7.2, hi: 7.2, fill: c44.green, note: 'pH 7.2 — near neutral', nx: 142, ny: 311, nanchor: 'end' as const },
  ]
  for (const row of rows) {
    parts.push(cell4Line(x0, row.y, px(8), row.y, c44.faint, 1.6))
    const bx = px(row.lo)
    const bw = Math.max(px(row.hi) - px(row.lo), 6)
    parts.push(cell4Block(bx, row.y - 13, bw, 26, row.fill, c44.ink, 2))
    parts.push(cell4Txt(row.nx, row.ny ?? row.y - 20, row.note, 11, row.fill === c44.orange ? c44.orange : row.fill === c44.teal ? c44.tealInk : c44.green, row.nanchor, '700'))
    parts.push(cell4Txt(x0 - 8, row.y + 5, row.name, 11.5, c44.ink, 'end', '700'))
  }

  /* the V-ATPase pump feeding the lysosome band */
  const pumpX = px(3.0)
  parts.push(cell4Rect(pumpX - 34, 128, 68, 44, c44.panel, c44.amber, 2.2))
  parts.push(cell4Txt(pumpX, 146, 'V-ATPase', 11.5, c44.amber, 'middle', '700'))
  parts.push(cell4Txt(pumpX, 162, 'burns ATP', 9.5, c44.tealInk, 'middle'))
  for (let i = 0; i < 3; i++) {
    parts.push(cell4Arrow(pumpX + 36, 140 + i * 10, px(4.4), 140 + i * 10, c44.amber, 2.2))
  }
  parts.push(cell4Txt(pumpX, 118, 'H⁺ pumped in, three arrows', 9.5, c44.amber, 'middle'))

  /* the fold ledger */
  parts.push(cell4Rect(620, 118, 330, 106, c44.panel, c44.green, 2))
  parts.push(cell4Txt(785, 142, 'THE HYDROGEN-ION LEDGER', 12, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(785, 164, 'pH 7.2 → 4.5: ≈ 500-fold more H⁺', 11.5, c44.orange, 'middle', '700'))
  parts.push(cell4Txt(785, 184, 'pH 7.2 → 5.5: ≈ 50-fold', 11.5, c44.ink, 'middle'))
  parts.push(cell4Txt(785, 204, 'pH 7.2 → 4.75 (mid-band): ≈ 280-fold', 11.5, c44.ink, 'middle'))

  parts.push(cell4Rect(620, 240, 330, 100, c44.panel2, c44.orange, 2))
  parts.push(cell4Txt(785, 264, 'WHY THE LADDER IS BOUGHT', 12, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(785, 286, 'H⁺ leaks back; buffers soak it up;', 11, c44.ink, 'middle'))
  parts.push(cell4Txt(785, 304, 'so the V-ATPase pumps continuously —', 11, c44.ink, 'middle'))
  parts.push(cell4Txt(785, 322, 'a running cost, not a one-time fill', 10.5, c44.tealInk, 'middle'))

  parts.push(cell4Rect(40, 386, 900, 42, c44.panel, c44.teal, 2))
  parts.push(cell4Txt(490, 404, 'THE SPINE: lysosome 4.5–5.0 < vacuole ≈ 5.5 < cytosol 7.2 — every digestive enzyme inside is an ACID hydrolase', 12, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(490, 420, 'take the acid away and the census of more than 50 enzymes goes quiet — pH is the lysosome’s on-switch', 10.5, c44.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F2 — the de Duve latency experiment, a four-panel strip */
const cell4Fig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 400
  parts.push(cell4Txt(W / 2, 28, 'de Duve 1949: the latency experiment — acid-phosphatase activity appears only when the vesicles break', 13, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'same homogenate, same substrate; the only variable is whether the membrane stays intact', 11.5, c44.tealInk, 'middle'))

  const py = 84
  const ph = 250
  const pw = 218
  const px0 = [28, 266, 504, 742]

  /* panel 1 — intact homogenate */
  parts.push(cell4Rect(px0[0], py, pw, ph, c44.paper, c44.teal, 2))
  parts.push(cell4Txt(px0[0] + pw / 2, py + 26, 'PANEL 1 — INTACT', 11.5, c44.ink, 'middle', '700'))
  const ves1 = [[px0[0] + 58, py + 86], [px0[0] + 122, py + 78], [px0[0] + 88, py + 150], [px0[0] + 158, py + 142]]
  for (const [vx, vy] of ves1) {
    parts.push(cell4Ring(vx, vy, 24, c44.panel2, c44.orange, 2.2))
    for (const [dx, dy] of [[vx - 8, vy - 6], [vx + 7, vy + 2], [vx - 2, vy + 9]] as const) parts.push(cell4Dot(dx, dy, c44.red, 4))
  }
  parts.push(cell4Txt(px0[0] + pw / 2, py + 196, 'substrate added outside —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(px0[0] + pw / 2, py + 212, 'the membranes hold it out', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Rect(px0[0] + 24, py + 218, pw - 48, 26, c44.panel, c44.amber, 1.8))
  parts.push(cell4Txt(px0[0] + pw / 2, py + 236, 'activity: LOW', 12, c44.amber, 'middle', '700'))

  /* panel 2 — sheared homogenate */
  parts.push(cell4Rect(px0[1], py, pw, ph, c44.paper, c44.teal, 2))
  parts.push(cell4Txt(px0[1] + pw / 2, py + 26, 'PANEL 2 — SHEARED', 11.5, c44.ink, 'middle', '700'))
  const ves2 = [[px0[1] + 58, py + 86], [px0[1] + 122, py + 78], [px0[1] + 88, py + 150], [px0[1] + 158, py + 142]]
  for (const [vx, vy] of ves2) {
    parts.push(cell4Path(`M ${vx - 24} ${vy} A 24 24 0 1 1 ${vx + 18} ${vy + 15}`, c44.orange, 2.2))
    for (const [dx, dy] of [[vx - 30, vy + 14], [vx + 28, vy - 12], [vx + 6, vy + 26], [vx - 8, vy - 22]] as const) parts.push(cell4Dot(dx, dy, c44.red, 4))
  }
  parts.push(cell4Txt(px0[1] + pw / 2, py + 196, 'blender breaks the vesicles —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(px0[1] + pw / 2, py + 212, 'the enzyme meets the substrate', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Rect(px0[1] + 24, py + 218, pw - 48, 26, c44.panel, c44.orange, 1.8))
  parts.push(cell4Txt(px0[1] + pw / 2, py + 236, 'activity: FULL', 12, c44.orange, 'middle', '700'))

  /* panel 3 — the readout bars */
  parts.push(cell4Rect(px0[2], py, pw, ph, c44.paper, c44.teal, 2))
  parts.push(cell4Txt(px0[2] + pw / 2, py + 26, 'PANEL 3 — THE READOUT', 11.5, c44.ink, 'middle', '700'))
  const bx = px0[2] + 52
  const by = py + 78
  parts.push(cell4Line(bx, by, bx, by + 128, c44.ink, 2))
  parts.push(cell4Line(bx, by + 128, bx + 140, by + 128, c44.ink, 2))
  parts.push(cell4Txt(bx - 10, by + 12, 'activity', 10, c44.ink, 'end'))
  parts.push(cell4Block(bx + 26, by + 88, 40, 40, c44.amber, c44.ink, 1.8))
  parts.push(cell4Txt(bx + 46, by + 78, 'intact', 10.5, c44.amber, 'middle', '700'))
  parts.push(cell4Block(bx + 92, by + 18, 40, 110, c44.orange, c44.ink, 1.8))
  parts.push(cell4Txt(bx + 112, by + 8, 'sheared', 10.5, c44.orange, 'middle', '700'))
  parts.push(cell4Txt(px0[2] + pw / 2, py + 226, 'same enzyme amount —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(px0[2] + pw / 2, py + 242, 'only access differs', 10.5, c44.tealInk, 'middle'))

  /* panel 4 — the conclusion badge */
  parts.push(cell4Rect(px0[3], py, pw, ph, c44.panel, c44.green, 2.4))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 26, 'PANEL 4 — CONCLUSION', 11.5, c44.ink, 'middle', '700'))
  parts.push(cell4Rect(px0[3] + 22, py + 48, pw - 44, 96, c44.paper, c44.green, 2.2))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 78, 'LATENCY', 15, c44.green, 'middle', '700'))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 102, 'the enzyme was there all along —', 10.5, c44.ink, 'middle'))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 120, 'an intact membrane hid it', 10.5, c44.ink, 'middle'))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 170, 'so the digestive enzymes live', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 186, 'inside membrane-bound sacs,', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 202, 'measured only by breaking them', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(px0[3] + pw / 2, py + 232, 'the lysosome named 1955', 11, c44.orange, 'middle', '700'))

  parts.push(cell4Rect(28, 348, 932, 42, c44.panel2, c44.orange, 2))
  parts.push(cell4Txt(494, 366, 'THE LOGIC: a difference in ACTIVITY with no difference in ENZYME means a barrier — and the barrier is a membrane', 12, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(494, 382, 'the observation of 1949 becomes the organelle of 1955 and the Nobel of 1974 — 25 years, observation to Stockholm', 10.5, c44.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F3 — the turgor register: turgid vs flaccid, the 90% share to scale */
const cell4Fig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 460
  parts.push(cell4Txt(W / 2, 28, 'the turgor register: a turgid cell against a flaccid one — the vacuole’s share drawn to scale', 13, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'the wall stays put; the water decides. Up to ~90% of a mature cell’s volume is vacuole', 11.5, c44.tealInk, 'middle'))

  /* LEFT — the turgid cell */
  const lx = 60
  const ly = 84
  const lw = 400
  const lh = 280
  parts.push(cell4Rect(lx, ly, lw, lh, c44.panel2, c44.green, 3))
  parts.push(cell4Rect(lx + 7, ly + 7, lw - 14, lh - 14, c44.paper, c44.teal, 2))
  parts.push(cell4Txt(lx + lw / 2, ly + 28, 'TURGID — water in', 12.5, c44.green, 'middle', '700'))
  const vcx = lx + lw / 2
  const vcy = ly + lh / 2 + 6
  parts.push(cell4Ellipse(vcx, vcy, 168, 102, c44.panel, c44.orange, 2.6))
  parts.push(cell4Txt(vcx, vcy - 6, 'the vacuole', 12, c44.orange, 'middle', '700'))
  parts.push(cell4Txt(vcx, vcy + 14, '≈ 90% of the volume — shaded to scale', 10.5, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(vcx, vcy + 34, 'sap: ions, pigments, wastes, pH ≈ 5.5', 10, c44.tealInk, 'middle'))
  parts.push(cell4Txt(lx + 14, ly + lh - 34, 'cytoplasm —', 10, c44.tealInk, 'start'))
  parts.push(cell4Txt(lx + 14, ly + lh - 20, 'the 10% shell', 10, c44.tealInk, 'start'))
  parts.push(cell4Txt(lx + lw - 14, ly + lh - 20, 'tonoplast = the vacuole’s membrane', 10, c44.amber, 'end', '700'))
  for (let i = 0; i < 3; i++) {
    const ay = ly + 60 + i * 22
    parts.push(cell4Arrow(lx - 18, ay, lx + 6, ay, c44.teal, 2.2))
  }
  parts.push(cell4Txt(lx - 24, ly + 118, 'water', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4Txt(lx - 24, ly + 134, 'in', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4Txt(lx + lw / 2, ly + lh + 24, 'turgor presses the wall: ≈ 0.3–1 MPa (3–10 atmospheres)', 11.5, c44.green, 'middle', '700'))

  /* RIGHT — the flaccid cell */
  const rx = 520
  const ry = 84
  const rw = 400
  const rh = 280
  parts.push(cell4Rect(rx, ry, rw, rh, c44.paper, c44.amber, 3))
  parts.push(cell4Rect(rx + 7, ry + 7, rw - 14, rh - 14, c44.paper, c44.teal, 2, ))
  parts.push(cell4Txt(rx + rw / 2, ry + 28, 'FLACCID — water out', 12.5, c44.amber, 'middle', '700'))
  const fcx = rx + rw / 2
  const fcy = ry + rh / 2 + 6
  parts.push(cell4Ellipse(fcx, fcy, 96, 58, c44.panel, c44.amber, 2.6))
  parts.push(cell4Txt(fcx, fcy + 4, 'vacuole shrunk', 11, c44.amber, 'middle', '700'))
  parts.push(cell4Path(`M ${rx + 9} ${ry + 60} Q ${rx + 40} ${ry + 130} ${rx + 9} ${ry + 200}`, c44.teal, 2.2, '4 4'))
  parts.push(cell4Path(`M ${rx + rw - 9} ${ry + 60} Q ${rx + rw - 40} ${ry + 130} ${rx + rw - 9} ${ry + 200}`, c44.teal, 2.2, '4 4'))
  parts.push(cell4Txt(rx + rw - 10, ry + 226, 'membrane pulls from the wall', 10, c44.tealInk, 'end'))
  parts.push(cell4Txt(rx + 10, ry + rh - 34, 'the wall keeps the shape —', 10, c44.tealInk, 'start'))
  parts.push(cell4Txt(rx + 10, ry + rh - 20, 'only the press is gone', 10, c44.tealInk, 'start'))
  for (let i = 0; i < 3; i++) {
    const ay = ry + 60 + i * 22
    parts.push(cell4Arrow(rx + rw + 6, ay, rx + rw + 30, ay, c44.teal, 2.2))
  }
  parts.push(cell4Txt(966, ry + 118, 'water', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4Txt(966, ry + 134, 'out', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4Txt(rx + rw / 2, ry + rh + 24, 'turgor falls: the leaf wilts, the stem droops', 11.5, c44.amber, 'middle', '700'))

  parts.push(cell4Rect(40, 402, 900, 46, c44.panel, c44.green, 2))
  parts.push(cell4Txt(490, 421, 'THE WILTING LEAF IS A TURGOR STORY: the cell does not lose its wall, it loses its water — and with it the internal press', 12, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(490, 439, 'water in by osmosis → the vacuole swells → the tonoplast squeezes the cytoplasm against the wall → the wall pushes back: turgor', 10.5, c44.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F4 — the two digestion paths converging on the lysosome */
const cell4Fig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4Txt(W / 2, 28, 'two digestion paths, one stomach: phagocytosis’s food vacuoles and autophagy’s autophagosomes both fuse with the lysosome', 13, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'either way the ending is identical — acid hydrolases at pH 4.5–5.0, and monomers recycled to the cytosol', 11.5, c44.tealInk, 'middle'))

  /* the lysosome at centre — the two labels re-homed with a leader so the
     enzyme-dot ring stays readable */
  const lcx = 490
  const lcy = 218
  parts.push(cell4Ring(lcx, lcy, 92, c44.panel2, c44.green, 3))
  parts.push(cell4Txt(320, 120, 'THE LYSOSOME', 13, c44.ink, 'end', '700'))
  parts.push(cell4Txt(320, 140, 'pH 4.5–5.0', 11.5, c44.orange, 'end', '700'))
  parts.push(cell4Line(328, 130, 420, 170, c44.amber, 1.8, '5 4'))
  const hdots = [[-40, -8], [-22, -34], [0, -46], [24, -30], [42, -6], [30, 22], [8, 38], [-18, 30], [-42, 18], [2, -8], [-24, 6], [26, 4]]
  for (const [dx, dy] of hdots) parts.push(cell4Dot(lcx + dx, lcy + dy, c44.red, 5))
  parts.push(cell4Txt(lcx, lcy + 62, 'more than 50 acid hydrolases', 10.5, c44.red, 'middle', '700'))

  /* LEFT — the phagocytosis path */
  const mx = 96
  parts.push(cell4Line(mx, 92, mx, 330, c44.ink, 3))
  for (let i = 0; i < 12; i++) parts.push(cell4Dot(mx, 104 + i * 20, c44.teal, 3))
  parts.push(cell4Txt(mx, 80, 'plasma membrane', 11, c44.ink, 'middle', '700'))
  parts.push(cell4Path(`M ${mx} 150 Q ${mx + 52} 148 ${mx + 62} 196 Q ${mx + 52} 244 ${mx} 242`, c44.orange, 2.6, '', c44.panel))
  for (const [px2, py2] of [[mx + 34, 188], [mx + 44, 202], [mx + 30, 212]] as const) parts.push(cell4Dot(px2, py2, c44.amber, 5))
  parts.push(cell4Txt(mx + 92, 178, 'PHAGOCYTOSIS', 12, c44.orange, 'start', '700'))
  parts.push(cell4Txt(mx + 92, 196, 'the cell engulfs a particle —', 10.5, c44.tealInk, 'start'))
  parts.push(cell4Txt(mx + 92, 212, 'a FOOD VACUOLE is born', 10.5, c44.tealInk, 'start'))
  parts.push(cell4Arrow(mx + 116, 222, lcx - 104, 240, c44.orange, 2.6))
  parts.push(cell4Txt(246, 250, 'fusion', 11, c44.orange, 'middle', '700'))

  /* RIGHT — the autophagy path */
  const ax = 884
  parts.push(cell4Ellipse(ax, 196, 54, 40, c44.panel, c44.amber, 2.4))
  parts.push(cell4Path(`M ${ax - 30} 196 L ${ax - 12} 188 L ${ax + 6} 200 L ${ax + 24} 190`, c44.amber, 2.2))
  parts.push(cell4Txt(ax, 134, 'a worn mitochondrion', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Ellipse(ax, 196, 70, 54, 'none', c44.green, 2.6))
  parts.push(cell4Ellipse(ax, 196, 62, 47, 'none', c44.green, 2))
  parts.push(cell4Txt(ax, 268, 'AUTOPHAGY', 12, c44.green, 'middle', '700'))
  parts.push(cell4Txt(ax, 286, 'a double membrane wraps it —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(ax, 302, 'the AUTOPHAGOSOME ferries it', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Arrow(ax - 74, 240, lcx + 104, 240, c44.green, 2.6))
  parts.push(cell4Txt(734, 250, 'fusion', 11, c44.green, 'middle', '700'))

  /* the shared ending */
  parts.push(cell4Arrow(lcx, lcy + 96, lcx, lcy + 132, c44.red, 2.6))
  parts.push(cell4Rect(230, 354, 520, 66, c44.panel, c44.red, 2.2))
  parts.push(cell4Txt(490, 376, 'THE DIGESTIVE VACUOLE — RECYCLING', 12, c44.red, 'middle', '700'))
  parts.push(cell4Txt(490, 396, 'polymers cut to monomers: amino acids, sugars, nucleotides cross out to the cytosol', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4Txt(70, 386, 'residue:', 11, c44.ink, 'start', '700'))
  parts.push(cell4Txt(70, 402, 'undigested', 10, c44.tealInk, 'start'))
  parts.push(cell4Txt(70, 416, 'left stored', 10, c44.tealInk, 'start'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES                                                    */
/* ================================================================== */

/* S1 — the pH ladder mini with the H+ folds */
const cell4S1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 640
  const H = 310
  const x0 = 60
  const px = (p: number): number => x0 + (p - 4) * 116
  const oy = 258
  parts.push(cell4Txt(W / 2, 26, 'the pH ladder and its hydrogen-ion folds', 12.5, c44.ink, 'middle', '700'))
  parts.push(cell4Line(x0, 56, x0, oy, c44.ink, 2.2))
  parts.push(cell4Line(x0, oy, px(8) + 10, oy, c44.ink, 2.2))
  for (let p = 4; p <= 8; p++) {
    parts.push(cell4Line(px(p), oy, px(p), oy + 7, c44.ink, 2))
    parts.push(cell4Txt(px(p), oy + 24, 'pH ' + String(p), 10.5, c44.ink, 'middle'))
  }
  const rows = [
    { y: 92, lo: 4.5, hi: 5.0, fill: c44.orange, name: 'lysosome 4.5–5.0' },
    { y: 142, lo: 5.5, hi: 5.5, fill: c44.teal, name: 'vacuole ≈ 5.5' },
    { y: 192, lo: 7.2, hi: 7.2, fill: c44.green, name: 'cytosol 7.2' },
  ]
  for (const row of rows) {
    const bx = px(row.lo)
    const bw = Math.max(px(row.hi) - px(row.lo), 6)
    parts.push(cell4Block(bx, row.y - 11, bw, 22, row.fill, c44.ink, 1.8))
    parts.push(cell4Txt(bx - 10, row.y + 4, row.name, 10.5, c44.ink, 'end', '700'))
  }
  parts.push(cell4Line(px(4.75), 66, px(4.75), oy, c44.amber, 1.8, '5 4'))
  parts.push(cell4Txt(px(4.75), 60, 'mid-band 4.75', 10, c44.amber, 'middle', '700'))
  parts.push(cell4Rect(px(5.9), 58, 118, 128, c44.panel, c44.green, 2))
  parts.push(cell4Txt(px(5.9) + 59, 80, 'H⁺ folds vs cytosol', 10, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(px(5.9) + 59, 102, '4.5: ≈ 500×', 11, c44.orange, 'middle', '700'))
  parts.push(cell4Txt(px(5.9) + 59, 124, '4.75: ≈ 280×', 11, c44.amber, 'middle', '700'))
  parts.push(cell4Txt(px(5.9) + 59, 146, '5.5: ≈ 50×', 11, c44.tealInk, 'middle', '700'))
  parts.push(cell4Txt(px(5.9) + 59, 168, 'one pH unit = tenfold', 9.5, c44.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S2 — the latency mini: two bars */
const cell4S2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 640
  const H = 300
  parts.push(cell4Txt(W / 2, 26, 'the latency readout: same enzyme, two accesses', 12.5, c44.ink, 'middle', '700'))
  const bx = 90
  const by = 70
  const bh = 170
  parts.push(cell4Line(bx, by, bx, by + bh, c44.ink, 2.2))
  parts.push(cell4Line(bx, by + bh, bx + 470, by + bh, c44.ink, 2.2))
  parts.push(cell4Txt(bx - 12, by + 16, 'activity', 10.5, c44.ink, 'end'))
  parts.push(cell4Block(bx + 70, by + 118, 92, 52, c44.amber, c44.ink, 2))
  parts.push(cell4Txt(bx + 116, by + 108, 'intact vesicles', 11, c44.amber, 'middle', '700'))
  parts.push(cell4Txt(bx + 116, by + 132, 'LOW', 12, c44.amber, 'middle', '700'))
  parts.push(cell4Block(bx + 300, by + 16, 92, 154, c44.orange, c44.ink, 2))
  parts.push(cell4Txt(bx + 346, by + 6, 'sheared vesicles', 11, c44.orange, 'middle', '700'))
  parts.push(cell4Txt(bx + 346, by + 32, 'FULL', 12, c44.orange, 'middle', '700'))
  parts.push(cell4Line(bx + 210, by + 40, bx + 210, by + 130, c44.teal, 1.8, '5 4'))
  parts.push(cell4Txt(bx + 210, by + 150, 'the gap is the', 10, c44.tealInk, 'middle'))
  parts.push(cell4Txt(bx + 210, by + 165, 'membrane’s work', 10, c44.tealInk, 'middle'))
  parts.push(cell4Rect(80, 252, 480, 36, c44.panel, c44.green, 2))
  parts.push(cell4Txt(320, 275, 'activity appears only when the vesicles break = LATENCY', 11.5, c44.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S3 — the turgor pair mini */
const cell4S3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 640
  const H = 300
  parts.push(cell4Txt(W / 2, 26, 'the turgor pair: the wall stays, the water decides', 12.5, c44.ink, 'middle', '700'))
  /* turgid */
  parts.push(cell4Rect(50, 56, 240, 160, c44.panel2, c44.green, 2.6))
  parts.push(cell4Ellipse(170, 138, 96, 58, c44.panel, c44.orange, 2.4))
  parts.push(cell4Txt(170, 134, 'vacuole ≈ 90%', 11, c44.orange, 'middle', '700'))
  parts.push(cell4Txt(170, 152, 'to scale', 9.5, c44.ink, 'middle'))
  parts.push(cell4Txt(170, 48, 'TURGID — press on the wall', 11, c44.green, 'middle', '700'))
  for (let i = 0; i < 2; i++) parts.push(cell4Arrow(26, 96 + i * 30, 46, 96 + i * 30, c44.teal, 2.2))
  parts.push(cell4Txt(24, 90, 'water in', 10, c44.tealInk, 'middle', '700'))
  /* flaccid */
  parts.push(cell4Rect(350, 56, 240, 160, c44.paper, c44.amber, 2.6))
  parts.push(cell4Ellipse(470, 138, 56, 34, c44.panel, c44.amber, 2.4))
  parts.push(cell4Txt(470, 142, 'vacuole shrunk', 10, c44.amber, 'middle', '700'))
  parts.push(cell4Txt(470, 48, 'FLACCID — press lost', 11, c44.amber, 'middle', '700'))
  for (let i = 0; i < 2; i++) parts.push(cell4Arrow(594, 96 + i * 30, 614, 96 + i * 30, c44.teal, 2.2))
  parts.push(cell4Txt(614, 90, 'water out', 10, c44.tealInk, 'middle', '700'))
  parts.push(cell4Rect(60, 240, 520, 44, c44.panel, c44.green, 2))
  parts.push(cell4Txt(320, 258, 'turgor ≈ 0.3–1 MPa (3–10 atmospheres) in the turgid cell;', 11.5, c44.ink, 'middle', '700'))
  parts.push(cell4Txt(320, 276, 'lost, the leaf wilts — the wall never left, the water did', 10.5, c44.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonCell404: Lesson = {
  id: 'cell-lysosomes-and-vacuoles',
  number: '4.4',
  title: 'Lysosomes and Vacuoles',
  concepts: [
    'lysosome',
    'acid hydrolase',
    'V-ATPase',
    'autophagy',
    'Tay-Sachs',
    'tonoplast',
    'turgor pressure',
    'food vacuole',
  ],
  objectives: [
    'Recompute the pH ladder — lysosomal lumen 4.5–5.0, plant vacuole ≈ 5.5, cytosol 7.2 — and convert each gap into a hydrogen-ion fold (≈ 500-fold, ≈ 50-fold, ≈ 280-fold at the mid-band)',
    'Explain how the V-ATPase buys the ladder, why it must run continuously, and how a cholesterol-free, heavily glycosylated inner face lets the lysosome resist its own lumen',
    'Census the more than 50 luminal acid hydrolases by substrate class and trace the two digestion paths — phagocytosis’s food vacuoles and autophagy’s autophagosomes — to their shared fusion and recycling',
    'Replay de Duve’s 1949 latency experiment as a logic chain — same enzyme, different access — and connect it to the 1955 naming and the 1974 Nobel, 25 years after the observation',
    'Work the Tay-Sachs register: HEXA deficiency, GM2 ganglioside accumulation, the ~1/30 ≈ 3.3% Ashkenazi carrier frequency, the two-carrier 1/4 risk, and what carrier screening buys',
    'Price the plant vacuole: the tonoplast, the up-to-90% volume share and its 10%-shell consequence for the cytoplasm, turgor pressure of 0.3–1 MPa as several atmospheres, and the wilting leaf as a turgor story',
  ],
  prerequisites: ['cell-the-golgis-sorting-craft'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening                                                           */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Lesson 4.3 ended with a tag being written: in the Golgi’s trans cisternae, a phosphate handle called mannose-6-phosphate was stamped onto every enzyme bound for the cell’s digestive organ. This lesson collects the delivery. The stomach those enzymes were addressed to is the lysosome — a membrane sac running at the acidity of vinegar, pH 4.5 to 5.0, floating in a cytosol more than a hundred times less acidic. Everything the cell must dismantle — a bacterium swallowed whole, a worn-out mitochondrion, a misfolded protein clump, the cell’s own surplus storage granules — ends up inside that sac, cut back into the small molecules from which it was first built. The lysosome is the cell’s recycling plant, and like every serious recycling plant, it runs its furnace hot — or in this case, sour.',
    },
    {
      kind: 'para',
      text: 'Two organelles share this lesson because they share one idea: a large, acidic, fluid-filled sac behind a single membrane. In the animal cell the sac is small and destructive — the lysosome, the demolition crew. In the plant cell the same architectural move is scaled up until it dominates the cell: the central vacuole, up to ~90% of a mature cell’s volume, holding water, ions, pigments and wastes, pressing outward on the cell wall with a pressure of several atmospheres. That press — turgor — is why lettuce snaps and wilted lettuce limps. Between them, the two organelles teach the same three lessons in different keys: acidity is a tool that must be purchased with ATP, a membrane must protect the cell from the chemistry it contains, and compartments let incompatible chemistries run side by side.',
    },
    {
      kind: 'para',
      text: 'The route, in six movements: the pH ladder itself, the lesson’s spine, drawn to scale and priced in hydrogen-ion folds; the census of more than 50 acid hydrolases and the two digestion paths that feed them; the discovery register — how Christian de Duve’s 1949 latency observation became the lysosome of 1955 and a Nobel share in 1974; Tay-Sachs disease, the stomach’s failure mode, and the carrier-screening register it founded; the plant vacuole, with turgor arithmetic; and finally three worked illustrations that turn each of the lesson’s numbers into computations you can reproduce under examination conditions.',
    },

    /* ================================================================ */
    /* 1. the pH ladder                                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'The pH Ladder: a Stomach at Vinegar Strength' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Lysosome — the cell’s acid stomach',
      text: 'A LYSOSOME is said to be a membrane-bound organelle filled with acid hydrolases and held at an interior pH of 4.5 to 5.0 by a proton pump. Thus a vesicle counts as a lysosome if and only if it carries (i) a single membrane whose lumenal face faces inward on the digestive machinery, (ii) a complement of hydrolytic enzymes that operate only at acid pH, and (iii) the V-ATPase that maintains the acid. The name is de Duve’s own coinage — lysis, loosening or dissolving; soma, body — the dissolving body.',
    },
    {
      kind: 'para',
      text: 'Begin where every exam question on this organelle begins: the acidity. The pH ladder is the lesson’s spine, and it is worth committing to memory as an ordered list — $4.5 < 5.0 < 5.5 < 7.2$ — because each gap in that list converts into a concrete hydrogen-ion ratio. The lysosomal lumen is held between pH 4.5 and 5.0; the plant vacuole’s sap sits near pH 5.5; the cytosol, the default medium of the cell, holds steady near pH 7.2. Notice what the ladder is NOT: it is not a gradient the cell sits on passively, like temperature in a room. Every rung below neutrality is a deviation that must be actively produced and actively defended, because hydrogen ions leak backward through any membrane and buffers constantly soak up what the pump delivers.',
    },
    {
      kind: 'table',
      caption: 'The pH spine: three compartments, their hydrogen-ion concentrations, and who pays for each reading.',
      head: ['Compartment', 'pH', 'Hydrogen-ion concentration', 'Who maintains it'],
      rows: [
        ['cytosol', '7.2', '≈ 10⁻⁷ M — the near-neutral default', 'buffer systems; nothing needs to pump it far'],
        ['plant vacuole (sap)', '≈ 5.5', '≈ 50-fold the cytosol’s H⁺', 'V-ATPase (and a pyrophosphatase) on the tonoplast'],
        ['lysosomal lumen, upper band', '5.0', 'on the order of 10⁻⁵ M', 'V-ATPase on the lysosomal membrane'],
        ['lysosomal lumen, lower band', '4.5', '≈ 10⁻⁴ to 10⁻⁵ M — about 500-fold the cytosol', 'V-ATPase, running continuously'],
      ],
    },
    {
      kind: 'para',
      text: 'The pump that pays for the ladder is the V-ATPase — the V for vacuolar, because it was first characterised on vacuolar membranes, though the same enzyme family serves every acid compartment of the endomembrane system. It is an ATP-driven proton pump: it hydrolyses ATP, and it uses the released energy to push hydrogen ions from the cytosol, where they are scarce, into the organelle lumen, where they are being made abundant — uphill against the very gradient it is building. Run the arithmetic the other way and the cost becomes vivid. A pH gap of one unit is a factor of ten in hydrogen-ion concentration; a gap of 2.7 units (7.2 down to 4.5) is a factor of about five hundred — the exact power, ten raised to 2.7, is computed in the derivation below. No passive mechanism holds a five-hundred-fold ion ratio across a leaky lipid film; only a continuously running pump does.',
    },
    {
      kind: 'derivation',
      title: 'The hydrogen-ion fold across the ladder',
      statement: 'Convert the pH readings — cytosol 7.2, lysosomal mid-band 4.75, vacuole 5.5, lysosome lower band 4.5 — into hydrogen-ion concentration ratios.',
      steps: [
        {
          label: 'Recall what pH encodes',
          formula: '\\mathrm{pH} = -\\log_{10}[\\mathrm{H}^{+}] \\;\\Rightarrow\\; \\frac{[\\mathrm{H}^{+}]_{A}}{[\\mathrm{H}^{+}]_{B}} = 10^{\\,\\mathrm{pH}_{B} - \\mathrm{pH}_{A}}',
          explanation: 'pH is a logarithmic scale: each unit of pH is a factor of ten in hydrogen-ion concentration. The compartment with the LOWER pH holds the MORE concentrated acid.',
        },
        {
          label: 'Fold at the lysosomal mid-band',
          formula: '10^{\\,7.2 - 4.75} = 10^{2.45} \\approx 280',
          explanation: 'The midpoint of the lysosomal band is 4.75. Ten to the 2.45 is about 282 — the prose keeps the honest rounding ≈ 280-fold. This is the fold an examiner expects when the band, not an endpoint, is quoted.',
        },
        {
          label: 'Fold at the lower band',
          formula: '10^{\\,7.2 - 4.5} = 10^{2.7} \\approx 501 \\approx 500',
          explanation: 'At pH 4.5 the lumen carries roughly five hundred times the hydrogen-ion concentration of the cytosol — the strongest reading on the animal cell’s ladder.',
        },
        {
          label: 'Fold at the vacuole rung',
          formula: '10^{\\,7.2 - 5.5} = 10^{1.7} \\approx 50',
          explanation: 'The plant vacuole’s pH 5.5 is a fifty-fold acidification relative to the cytosol — sour enough for storage chemistry, gentler than the lysosome’s stomach.',
        },
      ],
      result: 'The ladder priced in folds: cytosol → vacuole $10^{1.7} \\approx 50$-fold; cytosol → lysosomal mid-band $10^{2.45} \\approx 280$-fold; cytosol → lysosomal lower band $10^{2.7} \\approx 500$-fold — every fold paid for by the V-ATPase.',
    },
    {
      kind: 'para',
      text: 'Now the paradox that the ladder sets up. The lysosome is a bag of demolition enzymes — proteases that cut proteins, lipases that cut lipids, nucleases that cut nucleic acids — floating at a five-hundred-fold acid edge. Its own membrane is made of the same materials those enzymes digest: proteins and lipids. Why does the stomach not eat itself? The answer is a two-part design, and both parts are examinable. First, the lysosomal membrane is cholesterol-free — an oddity among cellular membranes, since the plasma membrane and the Golgi carry substantial cholesterol; the lack of cholesterol keeps the membrane unusually fluid and, more to the point, changes how its components respond to the lumen’s chemistry. Second, and more visibly, its inner face is heavily glycosylated: the lumenal side of the membrane proteins carries dense forests of sugar chains that project into the lumen like a brush. The hydrolases meet sugar, not protein; the sugars are their own carbohydrates, decorated so densely that the proteases cannot get a purchase. The membrane, in effect, wears armour made of the one material it is not in the business of digesting.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The self-digestion paradox cuts both ways',
      text: 'Examiners like to ask why lysosomal membranes survive their own lumen — but the deeper trap is assuming the protection is chemical magic. It is not: it is architecture. The enzymes are soluble lumen contents; the membrane faces them with glycosylated proteins whose active sites and peptide backbones are shielded by sugar. Break the architecture — isolate the membrane, strip the glycans — and the membrane is digestible like any other. When you answer, name both shields: the cholesterol-free composition AND the heavily glycosylated inner face. Naming one is half a mark.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the pH ladder drawn to scale. The lysosomal band (4.5–5.0), the vacuole rung (≈ 5.5) and the cytosol (7.2) plotted on one axis, with the V-ATPase feeding the lysosome and the hydrogen-ion folds priced on the ledger card.',
      svg: cell4Fig1({ aria: 'The pH ladder drawn to scale: a horizontal axis from pH zero to pH eight with the neutral mark at pH seven, an orange band for the lysosomal lumen between pH four point five and five point zero, a teal marker at pH five point five for the plant vacuole, and a green marker at pH seven point two for the cytosol. A pump box labelled V-ATPase burns ATP and three arrows push hydrogen ions into the lysosomal band. A ledger card prices the folds: about five hundred fold from cytosol to pH four point five, about two hundred eighty fold to the mid-band, about fifty fold to the vacuole. A note explains the pump must run continuously because hydrogen ions leak back and buffers soak them up.' }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'pH ladder', def: 'the lesson’s ordered spine of acidities: lysosomal lumen 4.5–5.0, then the plant vacuole at ≈ 5.5, then the cytosol at 7.2. Each one-unit step on the ladder is a tenfold step in hydrogen-ion concentration.' },
        { term: 'V-ATPase', def: 'the vacuolar-type proton pump: an ATP-hydrolysing rotary enzyme in the lysosomal and tonoplast membranes that pushes H⁺ uphill into the lumen, maintaining every acid reading on the ladder.' },
        { term: 'acid hydrolase', def: 'a hydrolytic enzyme that works only at acid pH — the lysosome’s entire workforce. More than 50 of them share the lumen; the acid pH that optimises them also protects the rest of the cell if one leaks.' },
        { term: 'glycosylated inner face', def: 'the lysosomal membrane’s lumenal surface, carrying dense sugar chains that shield the membrane’s proteins from its own digestive enzymes — half of the answer to the self-digestion paradox.' },
        { term: 'cholesterol-free membrane', def: 'the lysosomal membrane’s odd composition: unlike the plasma membrane and Golgi, it carries essentially no cholesterol — the other half of the self-digestion answer, and a marker the cell uses to sort lysosomal membrane itself.' },
      ],
    },
    {
      kind: 'para',
      text: 'One more consequence of the ladder deserves a line before we move to the enzymes, because it is a favourite viva question: the acid is also a safety catch. Suppose a lysosome ruptures and its hydrolases spill into the cytosol. At pH 7.2 those enzymes are largely inert — acid hydrolases are tuned to work at their acid optimum, and neutral pH shuts them down. The cell that accidentally digests itself with its own leaked enzymes is rare, because the enzymes themselves demand the acidity that the cytosol refuses to provide. The stomach’s danger is contained twice over: once by the membrane, and once by the pH itself.',
    },

    /* ================================================================ */
    /* 2. the hydrolase census and the two digestion paths               */
    /* ================================================================ */
    { kind: 'heading', text: 'The Hydrolase Census and the Two Digestion Paths' },
    {
      kind: 'para',
      text: 'Open the lysosome’s workforce register and the first entry is a population count: the lumen holds more than 50 distinct luminal acid hydrolases, each one a water-using enzyme that cuts a specific class of biological polymer. The census is best memorised not as a list of fifty names — nobody memorises fifty names — but as four families, each named by the substrate class it digests. The naming convention is the exam’s gift: the enzyme’s name tells you its substrate and the -ase suffix tells you it is an enzyme, so the census reads itself.',
    },
    {
      kind: 'table',
      caption: 'The hydrolase census by substrate class: four families cover the cell’s four great polymers.',
      head: ['Family', 'Substrate class', 'Cut product', 'Example job in the lumen'],
      rows: [
        ['proteases', 'proteins', 'amino acids, short peptides', 'dismantles a swallowed bacterium’s flagellin; recycles a worn membrane pump'],
        ['lipases', 'lipids', 'fatty acids, glycerol', 'strips a mitochondrion’s membranes down to breath-sized molecules'],
        ['nucleases', 'DNA and RNA', 'nucleotides', 'digests the genome of an engulfed pathogen; recycles ribosomes'],
        ['phosphatases', 'phosphate esters', 'dephosphorylated product + inorganic phosphate', 'acid phosphatase — de Duve’s marker enzyme, the census’s founding member'],
      ],
    },
    {
      kind: 'para',
      text: 'Two features of the census deserve emphasis. First, its breadth: between the four families, essentially every biological macromolecule has a dedicated enzyme waiting in the lumen — there is no structure the cell can build that its stomach cannot un-build. Second, its specificity: each hydrolase cuts ONE substrate class, which is why the failure of a single enzyme (as we will see with Tay-Sachs) produces one specific pile-up rather than general indigestion. A warehouse with more than 50 specialised demolition tools, not one universal solvent.',
    },
    {
      kind: 'para',
      text: 'Who delivers the freight? Lesson 4.3 supplied the address system: the mannose-6-phosphate tag, written onto the hydrolases in the Golgi’s cis stack by GlcNAc phosphotransferase, read by M6P receptors in the trans Golgi network, and packed into clathrin-coated vesicles bound for endosomes. Follow one tagged enzyme and the route is the sorting craft’s triumph: Golgi → endosome → lysosome, with the vesicle shedding its coat and fusing, and the enzyme arriving in an increasingly acidic lumen that activates it on arrival. I-cell disease — the tag-writer missing — was the proof that the route is the tag: without M6P marks, the hydrolases default to the house’s other address, the secretion pathway, and are dumped uselessly outside the cell while the lysosome stands empty.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the two digestion paths converge on one stomach. Outside-in: phagocytosis engulfs a particle into a food vacuole. Inside-out: autophagy wraps a worn organelle in a double-membraned autophagosome. Both fuse with the lysosome; both end in monomers recycled to the cytosol.',
      svg: cell4Fig4({ aria: 'Two digestion paths converge on a central lysosome drawn as a large circle filled with red enzyme dots and badged pH four point five to five point zero. On the left, the plasma membrane engulfs particles into a food vacuole labelled phagocytosis, with an arrow labelled fusion pointing to the lysosome. On the right, a worn mitochondrion is wrapped in a double membrane labelled autophagy, forming an autophagosome whose arrow labelled fusion also points to the lysosome. Below, an arrow leads from the lysosome to a card reading the digestive vacuole — recycling, with monomers crossing out to the cytosol.' }),
    },
    {
      kind: 'para',
      text: 'The traffic into the stomach runs on two roads, and the figure walks both. The outside-in road is phagocytosis — literally, cell eating. A cell, typically a free-living amoeba or a macrophage of the immune system, flows its plasma membrane around a particle: a bacterium, a fungal spore, food debris. The membrane closes around it and pinches off as a FOOD VACUOLE (also called a phagosome) — a sac of outside-world cargo wearing an inside membrane. The food vacuole then does the single most important move in this lesson: it FUSES with a lysosome, pouring the acid and the enzymes into one continuous lumen. Digestion proceeds inside the merged compartment — sometimes called a digestive vacuole — until the cargo is cut down to monomers that cross the membrane out into the cytosol. What cannot be cut stays stored in the merged vacuole as residual bodies.',
    },
    {
      kind: 'para',
      text: 'The inside-out road is autophagy — literally, self-eating. Here the cargo is the cell’s OWN components: a mitochondrion whose membranes have gone leaky, a ribosome cluster from a stalled translation run, a protein aggregate the chaperones gave up on. A cup-shaped double membrane grows around the cargo and seals into an AUTOPHAGOSOME — the only double-membraned vesicle in this chapter’s cast — with the cargo sitting between its two membranes. The autophagosome then fuses with a lysosome exactly as the food vacuole did; the inner membrane and the cargo are dissolved, and the outer membrane’s lipids join the lysosomal stock. The loop closes: autophagosome → fusion → recycling. The cell is not just eating others; it is eating itself on purpose, the parts it has finished with, and living on the salvage.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Autophagy is why starving cells survive',
      text: 'The recycling loop is not housekeeping vanity — it is a survival line. A cell cut off from food does not begin by dying; it begins by eating itself selectively, digesting its least essential components and living on the released amino acids and fatty acids. The same loop clears damaged organelles in every cell, every day, and its failure is tied to aging and to neurodegeneration. When an examiner asks for the FUNCTION of autophagy, the two-mark answer is: intracellular recycling — salvage of the cell’s own worn parts into reusable monomers, under starvation a source of building blocks and energy.',
    },
    {
      kind: 'para',
      text: 'Keep the two roads’ vocabulary straight, because the exam trades on the confusion: the FOOD VACUOLE is the phagocytosis product, formed at the plasma membrane from outside cargo; the AUTOPHAGOSOME is the autophagy product, formed inside the cytoplasm around inside cargo, and it is double-membraned where the food vacuole is single. Both are pre-lysosomal: neither digests anything until the fusion that admits the acid. The single-membrane bag that has already fused and turned sour is the digestive vacuole; a lysosome that has stockpiled undigested residue is a residual body. The names map the stages of one pipeline.',
    },

    /* ================================================================ */
    /* 3. the discovery register                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Discovery Register: de Duve and the Latency Experiment' },
    {
      kind: 'para',
      text: 'Science in this book is always an evidence chain, and the lysosome’s chain begins with a measurement that refused to make sense. In 1949, Christian de Duve was studying how the liver handles carbohydrate, fractionating rat-liver homogenate in the centrifuge, when a side measurement began to misbehave. He was tracking the enzyme acid phosphatase — a phosphatase that works at acid pH — and its activity in his fractions was erratic: some preparations showed almost none, some showed plenty. A careless chemist would have binned the inconsistency. de Duve instead asked what variable his careless fractions had varied, and the answer was embarrassing in the best scientific way: how much the homogenate had been damaged. Gently prepared homogenate, with vesicles intact, showed LOW acid-phosphatase activity. Homogenate that had been ground hard enough to shear vesicles open showed the FULL activity.',
    },
    {
      kind: 'para',
      text: 'Pause on the logic, because this is the lesson’s most beautiful inference. The enzyme content of the two preparations was the same — the same liver, the same amount of enzyme protein — but the MEASURED activity differed enormously. If activity differs while enzyme amount does not, then something must be HIDING the enzyme from its substrate in the intact preparation. What hides a soluble enzyme from a soluble substrate? A membrane. And so the enzymes must live INSIDE membrane-bound sacs, accessible to the substrate only when those sacs break. de Duve called the phenomenon LATENCY — the activity sleeps behind a membrane until the membrane is broken. The experiment needs only two conditions and one conclusion: intact homogenate, low activity; sheared homogenate, full activity; therefore the enzyme was there all along, packaged behind an intact membrane.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the latency experiment as a four-panel strip. Panel 1: intact homogenate, substrate locked out — activity LOW. Panel 2: sheared homogenate, substrate let in — activity FULL. Panel 3: the readout as bars — same enzyme, different access. Panel 4: the conclusion badge — LATENCY, and the organelle named in 1955.',
      svg: cell4Fig2({ aria: 'The latency experiment as four panels. Panel one, intact homogenate: four vesicle circles each holding red enzyme dots, with substrate added outside unable to enter, and a badge reading activity low. Panel two, sheared homogenate: the vesicles are broken arcs with the red dots spilled out to meet the substrate, badged activity full. Panel three, the readout: a small bar chart with a low intact bar and a tall sheared bar, captioned same enzyme amount, only access differs. Panel four, the conclusion: a badge reading LATENCY, the enzyme was there all along, an intact membrane hid it, and the lysosome named nineteen fifty-five.' }),
    },
    {
      kind: 'para',
      text: 'With latency established, de Duve’s group spent the early 1950s purifying the vesicles themselves — proving they were distinct organelles with their own density, their own membrane, and a lumen loaded with a whole SUITE of acid hydrolases, not just acid phosphatase. By 1955 the organelle had a name: the lysosome. The 1949 observation was six years old; the organelle it implied was now on the books. And the story has one more beat that examiners adore: in 1974, Christian de Duve shared the Nobel Prize in Physiology or Medicine with Albert Claude and George Palade — for the founding of the endomembrane field, the same field this chapter walks. The prize came 25 years after the observation: 1949 to 1974. A quarter of a century between noticing that an enzyme hides, and Stockholm. That interval is itself a lesson: the ground between an anomaly and a cell-biology textbook is measured in decades of fractionation, imaging and argument.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1949 → 1955 → 1974 — the register in three dates',
      text: '1949: de Duve observes acid-phosphatase LATENCY — activity appears only after the vesicles are broken. 1955: the vesicles are purified and characterised; de Duve names them lysosomes, six years after the observation. 1974: the Nobel Prize in Physiology or Medicine goes to Albert Claude, Christian de Duve and George Palade, 25 years after 1949, for the discoveries that founded the endomembrane system as a field. When an exam asks for the dates, give all three and the intervals: naming 6 years after the observation, the Nobel 25 years after it.',
    },
    {
      kind: 'para',
      text: 'Notice what the latency experiment teaches about measurement itself, because the exam sometimes asks for it in general form. Every biochemical assay silently assumes the enzyme and the substrate can meet. If they are separated by a membrane, the assay does not read zero activity — it reads the leakage rate, which is small but not nil, which is exactly why de Duve’s numbers looked ERRATIC rather than empty. The general law: an enzyme’s measured activity is a product of how much enzyme there is and how much ACCESS there is. Fractionation artefacts, latency, the need for detergent in assay buffers — all are that one law wearing different clothes.',
    },

    /* ================================================================ */
    /* 4. Tay-Sachs — the stomach’s failure mode                         */
    /* ================================================================ */
    { kind: 'heading', text: 'Tay-Sachs: the Stomach’s Failure Mode' },
    {
      kind: 'para',
      text: 'The census has more than 50 enzymes, and each one is a single point of failure. Tay-Sachs disease is the exam’s canonical demonstration. The enzyme is beta-hexosaminidase A, written HEXA — a lysosomal hydrolase whose substrate is a particular ganglioside: GM2, a fatty glycolipid of neuronal membranes, with a sugar head whose last sugar HEXA clips off. If the HEXA gene’s product is missing or broken, one specific chemistry stops: GM2 can no longer be trimmed. The fat molecule is not poisonous to anything else — it simply cannot be dismantled. So it accumulates, molecule by molecule, inside the lysosomes of neurons, swelling them into lipid-stuffed balloons that crowd the cell from within. The substrate of the failed enzyme names the disease’s molecular lesion: GM2 ganglioside storage.',
    },
    {
      kind: 'para',
      text: 'The clinical course must be stated honestly, because half-measures here are worse than none. In the classic infantile form, a baby who seemed healthy in the first months begins to miss developmental milestones; an exaggerated startle reflex appears; blindness follows, then seizures, then paralysis. Death usually comes before the fourth birthday. There is, at the time of writing, no cure that reverses the course; care is supportive. The reason a disease of ONE enzyme out of more than 50 is this devastating is anatomical: the substrate GM2 is a major lipid of NEURONAL membranes, so the pile-up happens in exactly the cells the body can least afford to lose and cannot replace.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The exam’s Tay-Sachs trap: name the pair',
      text: 'The single most common lost mark in this topic is swapping the pair: the DEFICIENT enzyme is HEXA (beta-hexosaminidase A) and the ACCUMULATING substrate is GM2 ganglioside — not the other way round, not "hexosaminidase accumulates", not "GM2 is deficient". Write the sentence twice in revision: HEXA deficient, GM2 accumulates, in neurons, autosomal recessive. A fourth trap: Tay-Sachs is recessive, so CARRIERS — one working copy, one broken copy — are healthy; only a child inheriting broken copies from both parents is affected.',
    },
    {
      kind: 'para',
      text: 'Tay-Sachs is also the lesson’s register of population arithmetic and medical ethics. The disease is rare in most populations but concentrated among Ashkenazi Jews — Jews of central and eastern European ancestry — where the carrier frequency is about 1 in 30. Convert that: $1/30 \\times 100 \\approx 3.3$ — about 3.3% of the population carries one broken HEXA copy, and shows no symptoms, because one working copy suffices. Recessive diseases hide in carriers, and only the meeting of two carriers exposes them: if two carriers have a child, each parent hands on their broken copy or their working copy independently, so one pregnancy in four receives both broken copies and is affected. That 1-in-4 figure, matched against the 1-in-30 carrier frequency, is what makes screening powerful: since the 1970s, community carrier-screening programmes among Ashkenazi populations — testing blood or cheek samples for the broken HEXA allele — have cut the disease’s incidence in that population by more than 90%. A stomach enzyme’s failure mode became one of public health’s quiet triumphs, built entirely on arithmetic a school student can reproduce.',
    },
    {
      kind: 'para',
      text: 'The exam’s ethics hook lives here, and it is worth one careful sentence: carrier screening works because the genetics is simple — one gene, one enzyme, recessive inheritance, a definable at-risk population — and because the test is cheap, voluntary and paired with counselling. When an exam question frames Tay-Sachs screening, the expected answer names BOTH the science (recessive inheritance, the 1/30 and 1/4 figures) and the ethics (informed consent, voluntary participation, counselling before and after the test). The same template — one enzyme, one substrate, carriers hidden in a population — generalises to the whole family of lysosomal storage diseases the MCAT loves: each is the stomach failing at ONE tool of its more-than-50 census.',
    },

    /* ================================================================ */
    /* 5. the plant vacuole                                              */
    /* ================================================================ */
    { kind: 'heading', text: 'The Plant Vacuole: Turgor, Storage and the 90% Claim' },
    {
      kind: 'para',
      text: 'Cross the kingdom line and the same architectural idea — one membrane around a large fluid interior — is scaled until it dominates the cell. The plant vacuole is the lysosome’s enormous cousin: a sac bounded by a single membrane called the TONOPLAST, filled with sap rather than enzyme soup, and grown so large that in a mature cell it commonly claims up to ~90% of the cell’s total volume. Run the share the honest way: if the vacuole is 90% of the volume, the remaining cytoplasm — every nucleus, chloroplast and mitochondrion the cell owns — is squeezed into the 10% shell between the tonoplast and the wall. That squeeze is not an accident; it is the design. Concentrating the cytoplasm into a thin shell against the wall shortens diffusion distances and lets a plant cell grow to sizes that would drown an animal cell’s cytoplasm in diffusion time.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'storage: the vacuole holds the cell’s reserves and its chemistry sets — ions such as potassium and chloride, sugars, amino acids, and the wastes the cell needs to sequester away from the cytosol;',
        'pigment and colour: the anthocyanin pigments that colour petals, beetroot and red cabbage are stored vacuolar chemistry — the colour of a flower is the colour of its sap;',
        'waste and defence: bitter alkaloids, tannins and other deterrents are parked in the vacuole, where herbivores chewing the leaf meet them at full concentration;',
        'digestion: the sap is acidic — pH ≈ 5.5, the middle rung of the lesson’s ladder — and the tonoplast carries V-ATPases that maintain it; hydrolases are delivered to it, and the vacuole digests as the lysosome does, if more gently;',
        'water and turgor: above all, the vacuole is the cell’s water tank — and the pressure of that water against the wall is the subject of the next figure.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the turgor register. Left: a turgid cell with the vacuole’s ≈ 90% volume share shaded to scale, water flowing in, turgor pressing the wall at ≈ 0.3–1 MPa. Right: a flaccid cell after water loss — the wall keeps its shape, the press is gone, the leaf wilts.',
      svg: cell4Fig3({ aria: 'The turgor register: on the left a turgid plant cell drawn as a rounded rectangle with a large shaded vacuole filling about ninety percent of the interior, labelled shaded to scale, with cytoplasm as a thin ten percent shell, arrows showing water flowing in, and a caption that turgor presses the wall at roughly zero point three to one megapascal, three to ten atmospheres. On the right a flaccid cell of the same wall size with a shrunken vacuole, dashed lines showing the membrane pulling away from the wall, arrows showing water flowing out, and a caption that turgor falls and the leaf wilts. A bottom band states the wilting leaf is a turgor story: the cell does not lose its wall, it loses its water.' }),
    },
    {
      kind: 'para',
      text: 'Turgor is the word for the press. A plant cell in water takes water up by osmosis — the sap, loaded with ions and sugars, is a more concentrated solution than the cell’s surroundings, so water flows in through the semipermeable membrane. In an animal cell the inflow would swell and finally burst the cell; the plant cell’s rigid wall forbids the burst. Instead the inflow pressurises the vacuole, and the tonoplast presses the cytoplasm against the wall, and the wall pushes back with an equal and opposite force. That internal hydrostatic pressure — turgor pressure — runs at several atmospheres in a healthy cell: the hedged figure is 0.3 to 1 megapascal, and since one atmosphere is 101.325 kilopascals, that band is roughly 3 to 10 atmospheres. A leaf is a bundle of hydraulic cells; a crisp lettuce leaf is turgor, and a limp one is its absence. The wilting leaf is not losing its wall — the wall is still there, exactly the shape it was. It has lost its water, and with the water, the press.',
    },
    {
      kind: 'derivation',
      title: 'The turgor hedge: from megapascals to atmospheres',
      statement: 'Convert the hedged turgor range 0.3 to 1 MPa into atmospheres, and confirm the phrase "several atmospheres".',
      steps: [
        {
          label: 'Fix the conversion constant',
          formula: '1\\ \\text{atm} = 101325\\ \\text{Pa} = 0.101325\\ \\text{MPa}',
          explanation: 'One standard atmosphere is 101325 pascals by definition, so one megapascal — a million pascals — is just under ten atmospheres.',
        },
        {
          label: 'Convert the top of the band',
          formula: '1\\ \\text{MPa} = \\frac{10^{6}}{101325}\\ \\text{atm} \\approx 9.87\\ \\text{atm} \\approx 10\\ \\text{atm}',
          explanation: 'The strongest turgor readings in the hedge approach ten atmospheres — the pressure a car tyre carries.',
        },
        {
          label: 'Convert the bottom of the band',
          formula: '0.3\\ \\text{MPa} \\approx 0.3 \\times 9.87 \\approx 2.96 \\approx 3\\ \\text{atm}',
          explanation: 'Even the gentlest healthy reading is about three atmospheres — far more than the pressure differences animal cells tolerate.',
        },
        {
          label: 'Judge the phrase',
          formula: '0.3\\text{–}1\\ \\text{MPa} \\approx 3\\text{–}10\\ \\text{atm} \\;\\Rightarrow\\; \\text{several atmospheres}',
          explanation: 'The whole band lies between three and ten atmospheres, so the textbook phrase "several atmospheres" is the honest summary — quote the band when precision is asked for.',
        },
      ],
      result: 'Turgor pressure: $0.3\\text{–}1\\ \\text{MPa} \\approx 3\\text{–}10\\ \\text{atm}$ — several atmospheres pressing the cytoplasm against the wall, and the wall pressing back.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'tonoplast', def: 'the single membrane bounding the plant vacuole — the vacuole’s counterpart of the lysosomal membrane, studded with V-ATPases that hold the sap near pH 5.5 and with transporters that load the stored ions and pigments.' },
        { term: 'turgor pressure', def: 'the hydrostatic pressure inside a plant cell, produced when osmotic inflow swells the vacuole and the rigid cell wall resists. Healthy cells run at 0.3–1 MPa — roughly 3 to 10 atmospheres; its loss is wilting.' },
        { term: 'central vacuole', def: 'the plant cell’s largest organelle, up to ~90% of a mature cell’s volume, forcing the cytoplasm into a thin 10% shell against the wall — the design that keeps diffusion distances short in a huge cell.' },
        { term: 'plasmolysis', def: 'what happens when a turgid plant cell is placed in a solution saltier than its sap: water flows OUT, the vacuole shrinks, and the membrane pulls away from the wall — the flaccid extreme, the classroom demonstration of osmosis.' },
        { term: 'lysosomal storage disease', def: 'the family of failures this lesson’s Tay-Sachs represents: one acid hydrolase of the more-than-50 census missing, its specific substrate accumulating in the lumen. Each disease names its failed enzyme and its stored substrate.' },
      ],
    },

    /* ================================================================ */
    /* 6. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations: the Lesson’s Numbers, Computed' },
    {
      kind: 'para',
      text: 'Three computations carry this lesson’s arithmetic: the hydrogen-ion fold between cytosol and stomach, the carrier arithmetic of a recessive disease, and the volume accounting of the vacuole’s 90% claim. Each is worked below in full, because each is a reproducible examination answer — the kind where the method earns the marks, not the memory.',
    },
    {
      kind: 'example',
      title: 'Compute the hydrogen-ion fold between the cytosol (pH 7.2) and the lysosomal mid-band (pH 4.75), and interpret it.',
      steps: [
        'Setup — the fold between two pH readings rests on the definition of pH: each unit is a factor of ten in hydrogen-ion concentration.',
        'Move 1 — write the difference: $7.2 - 4.75 = 2.45$ pH units separate the cytosol from the mid-band of the lysosomal range 4.5–5.0.',
        'Move 2 — convert units to a ratio: the fold is $10^{7.2-4.75} = 10^{2.45}$.',
        'Move 3 — evaluate: $10^{2.45} \\approx 282$ — the prose keeps the honest rounding ≈ 280-fold.',
        'Check — read the log back: $\\log_{10} 282 \\approx 2.45$, the gap we started with; the arithmetic closes.',
        'Interpret — the lumen at pH 4.75 holds about 280 times the hydrogen-ion concentration of the cytosol, and about 500-fold at the band’s lower edge (pH 4.5, a $10^{2.7}$ gap). The V-ATPase maintains whichever figure is quoted, against leakage, continuously.',
      ],
      answer: 'The cytosol-to-mid-band fold is $10^{2.45} \\approx 280$ — the stomach runs at roughly a 280-fold hydrogen-ion edge over the cytosol it sits in.',
    },
    {
      kind: 'example',
      title: 'A population carries broken HEXA alleles at 1 in 30. Compute the carrier percentage, the risk to the child of two carriers, and the population-wide affected rate if pairing is random.',
      steps: [
        'Setup — three figures, three different questions: how common carriers are, what two carriers risk, and what the population risk is when the two are combined.',
        'Move 1 — carrier frequency as a percentage: $1/30 \\times 100 \\approx 3.3$ — about 3.3% of the population carries one broken copy, with no symptoms, because one working HEXA copy suffices.',
        'Move 2 — the two-carrier risk: each carrier passes the broken allele with probability 1/2; a child of two carriers is affected only if it receives both: $1/2 \\times 1/2 = 1/4$ — one pregnancy in four.',
        'Move 3 — combine honestly: if carriers pair at random, the chance a random couple are BOTH carriers is $(1/30) \\times (1/30) = 1/900$, and the chance such a couple has an affected child is $1/4$; the population-wide rate is therefore $1/900 \\times 1/4 \\approx 1/3600 \\approx 0.03\\%$.',
        'Hedge — the hedge matters: the disease concentrates where carriers are more common or where families share ancestry, which is exactly why community screening among the group where 1/30 holds is effective while a random-pairing national average understates the local risk.',
        'Interpret — screening converts the hidden 3.3% into known carriers: informed couples can plan, and the programme arithmetic — identify carriers, counsel, let choices follow — cut the incidence by more than 90% where it was applied.',
      ],
      answer: 'Carriers: $1/30 \\approx 3.3\\%$; two carriers risk $1/4$ affected pregnancies; random pairing puts the population rate near 1 in 3600 — and the hedge is why the screening register targets the population where the 1/30 holds.',
    },
    {
      kind: 'example',
      title: 'A mature plant cell claims a vacuole of 90% of its volume. Compute the cytoplasm’s share, and explain the surface-to-volume consequence for the shell the organelles live in.',
      steps: [
        'Setup — one number, two readings: what the 90% claim leaves behind, and what the remainder does for the cell.',
        'Move 1 — the shell: if the vacuole holds 90% of the volume, the cytoplasm holds $100 - 90 = 10\\%$ — a thin layer pressed between the tonoplast and the cell wall.',
        'Move 2 — the squeeze factor: compare with a young cell whose vacuole is small: the same cytoplasm that once filled much of the cell now lives in a tenth of it — a tenfold concentration of the living machinery into the shell.',
        'Move 3 — the diffusion consequence: a shell pressed against the wall keeps every chloroplast and mitochondrion within a few micrometres of the outside world; had the cell grown with its cytoplasm filling the whole volume, an organelle at the centre would wait on diffusion across the full radius.',
        'Move 4 — the growth consequence: this is how plant cells get huge. The vacuole can swell almost without limit — water is cheap — and the cell enlarges by inflating a sac, not by making new cytoplasm; the cytoplasm stretches into a thinner and thinner shell while staying close to the wall.',
        'Hence — the 90% claim is a design: the vacuole takes the volume so the cytoplasm can keep the surface.',
      ],
      answer: 'Cytoplasm share: $100 - 90 = 10\\%$ — a tenfold squeeze into a thin wall-hugging shell, which keeps diffusion distances short and lets the cell grow large by inflating the vacuole.',
    },

    /* ================================================================ */
    /* 7. the exam corner                                                */
    /* ================================================================ */
    { kind: 'heading', text: 'The Exam Corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this lesson meets the examinations',
      text: 'NEET: the NCERT phrase "suicide bags of the cell" is the expected descriptor for lysosomes — and the honest correction is expected with it: the bag is a recycling plant that digests the cell’s own worn parts on purpose (autophagy); it digests the WHOLE cell only in programmed death, and the enzymes work only at acid pH, which is why a ruptured lysosome usually does not digest the neutral cytosol. MCAT: lysosomal storage diseases as a family — one missing hydrolase, its substrate stored, recessive inheritance; Tay-Sachs (HEXA, GM2) is the canonical pair. IBO: autophagy as a recycling loop and vacuole turgor as osmotic pressure against a wall — quantitative, with the 0.3–1 MPa hedge. IB and A-Level: the pH ladder with the V-ATPase as an active-transport case study, and de Duve’s latency experiment as experimental design — same enzyme, different access, one inference.',
    },
    {
      kind: 'para',
      text: 'The lesson’s numbers, gathered for revision: the ladder $4.5 < 5.0 < 5.5 < 7.2$; the folds ≈ 500-fold (pH 4.5), ≈ 280-fold (mid-band 4.75), ≈ 50-fold (pH 5.5); the census more than 50 acid hydrolases in four substrate families; the register 1949 → 1955 → 1974, observation to naming in 6 years, observation to Nobel in 25; Tay-Sachs as HEXA deficient and GM2 accumulated, carriers about 1 in 30 ≈ 3.3% among Ashkenazi populations with a 1-in-4 risk for two-carrier couples; the vacuole at up to ~90% of a mature cell’s volume behind the tonoplast; turgor at 0.3–1 MPa, several atmospheres. Each figure has a worked path in this lesson; the exercises that follow drill each path until it is automatic.',
    },
    {
      kind: 'formula',
      name: 'The pH-fold rule',
      latex: '\\frac{[\\mathrm{H}^{+}]_{A}}{[\\mathrm{H}^{+}]_{B}} = 10^{\\,\\mathrm{pH}_{B} - \\mathrm{pH}_{A}}',
      note: 'the fold between two compartments is ten raised to the pH gap; cytosol 7.2 to lysosomal mid-band 4.75 gives a fold of about 280.',
    },
    {
      kind: 'formula',
      name: 'The carrier risk rule',
      latex: 'P(\\text{affected}) = P(\\text{both parents carriers}) \\times \\tfrac{1}{4}',
      note: 'recessive inheritance: carriers at 1/30 pair at random → (1/30)² × 1/4 ≈ 1/3600; two known carriers → exactly 1/4.',
    },
    {
      kind: 'formula',
      name: 'The turgor conversion',
      latex: '1\\ \\text{MPa} \\approx 9.87\\ \\text{atm}',
      note: 'the hedged turgor band 0.3–1 MPa reads ≈ 3–10 atmospheres — the "several atmospheres" of the wilting-leaf story.',
    },

    /* ================================================================ */
    /* 8. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'Lysosomes and Vacuoles — five quick checks',
      items: [
        {
          q: 'What keeps the lysosomal lumen at pH 4.5–5.0, and what does that mechanism consume?',
          options: [
            'the V-ATPase hydrolyses ATP and uses the energy to pump H⁺ into the lumen, against its gradient',
            'acid diffuses passively in from the cytosol, which is naturally more acidic',
            'the Na⁺/K⁺-ATPase of the plasma membrane runs in reverse on the lysosomal membrane',
            'the Golgi donates buffered fluid until the lumen settles at the right pH',
            'the acid hydrolases themselves release hydrogen ions as a by-product of hydrolysis',
          ],
          answer: 0,
          explain: 'Option A is the pinned mechanism: the V-ATPase burns ATP to push H⁺ UP its gradient into the lumen — a five-hundred-fold ratio no passive process can hold, and the pump must run continuously against leakage. Option B fails because the cytosol at pH 7.2 is LESS acidic than the lumen, so diffusion would run the wrong way. Option C names a plasma-membrane ion pump, not a lysosomal one. Option D describes no such mechanism. Option E is invented — hydrolysis does not acidify the lumen to order.',
        },
        {
          q: 'In de Duve\u2019s latency experiment, intact homogenate shows low acid-phosphatase activity while sheared homogenate shows full activity. What follows?',
          options: [
            'the enzyme is synthesised only after the vesicles are broken',
            'the substrate is destroyed by homogenisation unless the vesicles are intact',
            'acid phosphatase prefers neutral pH, so shearing makes the medium more neutral',
            'the enzyme was present all along, packaged behind intact membranes that kept it from the substrate',
            'the lysosome digests its own membrane when sheared, releasing acid',
          ],
          answer: 3,
          explain: 'Option D is the pinned inference: same enzyme amount, different ACCESS — so something hides the enzyme from the substrate, and that something is the vesicle membrane. The activity is LATENT behind an intact membrane. Options A and E invent new chemistry that the control (same homogenate, only broken differently) rules out. Option B contradicts the data — the sheared tube shows MORE activity, not less. Option C misreads the assay: nothing about pH changes with shearing.',
        },
        {
          q: 'Tay-Sachs disease is best described by which molecular pair?',
          options: [
            'GM2 ganglioside is deficient; HEXA accumulates in the lysosome',
            'an autosomal dominant defect of the V-ATPase that over-acidifies neurons',
            'HEXA (beta-hexosaminidase A) is deficient, so GM2 ganglioside accumulates inside neuronal lysosomes',
            'a missing lipase that fails to digest any membrane lipid whatsoever',
            'a plasma-membrane enzyme defect that blocks ganglioside synthesis at the cell surface',
          ],
          answer: 2,
          explain: 'Option C carries the pinned pair: the DEFICIENT enzyme is HEXA, the ACCUMULATING substrate is GM2 ganglioside, the scene of the pile-up is the neuronal lysosome, and the inheritance is autosomal recessive. Option A swaps the pair — the classic lost mark. Option B invents both a wrong gene and a wrong inheritance pattern. Option D overstates the breadth: the census has more than 50 enzymes, and each cuts ONE substrate class, so one failure means one specific pile-up. Option E misplaces the defect at the plasma membrane and in the synthetic direction.',
        },
        {
          q: 'In a mature plant cell, the central vacuole commonly occupies how much of the cell\u2019s total volume?',
          options: [
            'up to about 90%, squeezing the cytoplasm into a thin shell against the wall',
            'about 50%, evenly sharing the interior with the cytoplasm',
            'about 10%, a small storage droplet among the organelles',
            'about 5%, since the chloroplasts fill most of a plant cell',
            'essentially 99%, leaving no cytoplasm at all',
          ],
          answer: 0,
          explain: 'Option A is the pinned claim: up to ~90% of a mature cell\u2019s volume, which leaves the organelles pressed into a 10% shell against the wall — a design that keeps diffusion distances short. Option B describes a young cell, not a mature one. Option C inverts the shares. Option D confuses the vacuole with the chloroplasts, which live in the thin shell. Option E overstates: the cell always keeps a living shell of cytoplasm — the nucleus and the machinery cannot be deleted.',
        },
        {
          q: 'A lettuce leaf left overnight in dry air goes limp. What has actually happened inside each cell?',
          options: [
            'the cell wall has been enzymatically dissolved, so the cell collapses',
            'the vacuole has digested its own hydrolases, so the cell loses its juice',
            'the cytosol has gone acidic, killing the cytoplasm',
            'the tonoplast has burst and spilled the sap into the wall',
            'turgor pressure has fallen — water left the vacuole, and with it the internal press, while the wall itself is unchanged',
          ],
          answer: 4,
          explain: 'Option E is the turgor story: the leaf loses water, the vacuole shrinks, the press against the wall falls, and the wall keeps its shape. A limp leaf is a pressure story, not a structural one. Option A is wrong because the wall is still there, exactly as rigid as before. Option B invents self-digestion of enzymes. Option C invents acidification of the cytosol, which pH homeostasis forbids. Option D describes rupture, which is damage, not wilting.',
        },
      ],
    },

    /* ================================================================ */
    /* 9. exercises                                                      */
    /* ================================================================ */
    {
      kind: 'exercises',
      title: 'Exam-style drill: the stomach, the sap and their arithmetic',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the lysosome in one sentence carrying its three defining features, and name the four substrate-class families of its hydrolase census.',
              solution: [
                'Sol. One sentence, three features; then the census as four families.',
                'The definition: the lysosome is a single-membraned organelle holding more than 50 acid hydrolases at a lumenal pH of 4.5–5.0 maintained by the V-ATPase.',
                'The three features: one membrane, an acid lumen, and a workforce of acid hydrolases.',
                'The census by substrate class: proteases cut proteins; lipases cut lipids; nucleases cut DNA and RNA; phosphatases cut phosphate esters.',
                'Hence: one membrane + acid lumen + acid hydrolases; proteases, lipases, nucleases, phosphatases.',
              ],
              answer: 'A single-membraned organelle with an acid lumen (pH 4.5–5.0, V-ATPase-maintained) holding more than 50 acid hydrolases; the families are proteases, lipases, nucleases and phosphatases.',
            },
            {
              q: 'Name the membrane of the plant vacuole and state three distinct functions of the vacuole in a mature cell.',
              solution: [
                'Sol. The membrane has a name of its own; the functions are best listed by what the sap holds.',
                'The membrane: the TONOPLAST — the single membrane bounding the vacuole, carrying the V-ATPases that hold the sap near pH 5.5.',
                'Function (i): storage — ions, sugars, amino acids and reserves held where the cytosol does not have to carry them.',
                'Function (ii): waste and defence — bitter alkaloids and tannins parked at full concentration away from the cytosol, meeting herbivores at the wall.',
                'Function (iii): water and turgor — the sap draws water in by osmosis, and the resulting press against the wall keeps leaves crisp and stems erect.',
                'Hence: tonoplast; storage, defence-parking, and turgor (with digestion at pH 5.5 a fourth worth naming).',
              ],
              answer: 'The tonoplast; three of — storage of ions and reserves, parking of defensive wastes and pigments, turgor generation, and gentle digestion at pH ≈ 5.5.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Order the four pH readings 4.5, 5.0, 5.5 and 7.2 onto the lesson\u2019s ladder, name the compartment each belongs to, and explain why a hydrolase that leaks into the cytosol is usually harmless.',
              solution: [
                'Sol. Order first, then label, then the leak.',
                'The ladder: $4.5 < 5.0 < 5.5 < 7.2$ — lower pH means more concentrated acid.',
                'The labels: 4.5 and 5.0 are the two edges of the lysosomal band; 5.5 is the plant vacuole\u2019s sap; 7.2 is the cytosol.',
                'The leak: an acid hydrolase is TUNED to its acid optimum; at the cytosol\u2019s pH 7.2 it is largely inert, so a few escaped enzymes find neither their acidity nor their working conditions.',
                'Hence: 4.5 (lysosome, lower edge) < 5.0 (lysosome, upper edge) < 5.5 (vacuole) < 7.2 (cytosol); a leaked hydrolase is a fish out of water — the pH it demands exists only inside the organelle.',
              ],
              answer: '4.5 < 5.0 (both lysosomal band) < 5.5 (plant vacuole) < 7.2 (cytosol); a leaked acid hydrolase is inert at the cytosol\u2019s neutral pH, so the leak is usually survivable.',
            },
            {
              q: 'Reconstruct de Duve\u2019s latency experiment: state the two conditions, the measured difference, and the single conclusion that forced the existence of membrane-bound digestive sacs.',
              figures: [{ caption: 'The latency readout as two bars: the intact tube reads LOW, the sheared tube reads FULL — same enzyme, only access differs.', svg: cell4S2({ aria: 'A small bar chart titled the latency readout: same enzyme, two accesses. A low amber bar labelled intact vesicles reading LOW, and a tall orange bar labelled sheared vesicles reading FULL, with a dashed gap between their heights labelled the gap is the membrane\u2019s work. A badge beneath reads activity appears only when the vesicles break, LATENCY.' }) }],
              solution: [
                'Sol. Two conditions, one difference, one inference.',
                'Condition 1 — intact: homogenate prepared gently, vesicles whole; substrate added; acid-phosphatase activity reads LOW.',
                'Condition 2 — sheared: the same homogenate ground hard enough to break vesicles; the same substrate now meets the enzyme; activity reads FULL.',
                'The inference: the enzyme AMOUNT did not change — only its ACCESS did — so something membrane-shaped must have hidden the enzyme from its substrate; the activity was LATENT.',
                'Hence: intact → low, sheared → full; the digestive enzymes live inside membrane-bound sacs, and 1955 names them lysosomes.',
              ],
              answer: 'Intact homogenate: low activity; sheared homogenate: full activity; conclusion — the enzyme was packaged behind intact membranes all along (latency), which forced the membrane-bound sac that became the lysosome.',
            },
            {
              q: 'Distinguish the food vacuole from the autophagosome in three respects: origin, membrane count, and cargo. Then name the fusion that ends both their journeys.',
              solution: [
                'Sol. A three-row comparison, then the shared ending.',
                'Origin: the food vacuole forms at the PLASMA membrane, from outside-in flow (phagocytosis); the autophagosome forms INSIDE the cytoplasm, from a growing cup of membrane (autophagy).',
                'Membrane count: the food vacuole is single-membraned; the autophagosome is DOUBLE-membraned — the only double-membraned vesicle in the chapter\u2019s cast.',
                'Cargo: the food vacuole carries outside cargo — bacteria, particles, food; the autophagosome carries the cell\u2019s OWN worn components — a leaky mitochondrion, an aggregate, surplus ribosomes.',
                'The ending: both FUSE with a lysosome, admitting acid and hydrolases into one continuous lumen — the digestive vacuole that recycles monomers to the cytosol.',
                'Hence: outside-in single-membraned particle sac vs inside-made double-membraned organelle sac; both end at lysosomal fusion.',
              ],
              answer: 'Food vacuole: plasma-membrane origin, single membrane, outside cargo; autophagosome: cytoplasmic origin, double membrane, self cargo; both end in fusion with the lysosome.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the hydrogen-ion fold between the cytosol (pH 7.2) and (a) the lysosomal lower band (pH 4.5) and (b) the plant vacuole (pH 5.5). State the rule each computation uses.',
              figures: [{ caption: 'The pH ladder with its hydrogen-ion folds: the lysosomal band, the vacuole rung and the cytosol marker, with the mid-band dashed at 4.75 and the folds ≈ 500×, ≈ 280× and ≈ 50× read off against the cytosol.', svg: cell4S1({ aria: 'A mini pH ladder: an axis from pH four to pH eight with three rows — an orange band for the lysosome between pH four point five and five, a teal marker at pH five point five for the vacuole, a green marker at pH seven point two for the cytosol — a dashed amber line at pH four point seven five labelled mid-band, and a ledger card reading the hydrogen-ion folds against the cytosol: about five hundred times at pH four point five, about two hundred eighty times at the mid-band, about fifty times at pH five point five, with a note that one pH unit is a tenfold step.' }) }],
              solution: [
                'Sol. One rule does both jobs: the fold is ten raised to the pH gap.',
                'The rule: $\\frac{[\\mathrm{H}^{+}]_{A}}{[\\mathrm{H}^{+}]_{B}} = 10^{\\mathrm{pH}_{B} - \\mathrm{pH}_{A}}$ — each pH unit is a factor of ten.',
                'Now (a): $7.2 - 4.5 = 2.7$, so the fold is $10^{2.7} \\approx 501$ — the lysosome\u2019s lower band carries about 500-fold the cytosol\u2019s hydrogen-ion concentration.',
                'So (b): $7.2 - 5.5 = 1.7$, so the fold is $10^{1.7} \\approx 50$ — the vacuole is the gentler rung, about fifty-fold.',
                'Hence: (a) $10^{2.7} \\approx 500$-fold; (b) $10^{1.7} \\approx 50$-fold; both maintained against leakage by V-ATPases.',
              ],
              answer: '(a) ten to the 2.7, i.e. 10 to the (7.2 minus 4.5) ≈ 500-fold; (b) ten to the 1.7 ≈ 50-fold — one pH unit of gap is one tenfold of fold.',
            },
            {
              q: 'A fractionation lab reports a suspicious result: an acid-phosphatase assay reads activity 12 units on gently prepared homogenate and 96 units on the same homogenate after hard grinding. Interpret with the latency logic, and state what the 8-fold difference measures.',
              solution: [
                'Sol. The numbers are de Duve\u2019s experiment wearing lab-coat clothes.',
                'The read: same homogenate, same enzyme amount, one variable changed — whether the vesicles survived preparation.',
                'The interpretation: 12 units is the LATENT fraction — substrate meeting only leaked enzyme from broken vesicles; 96 units is the full complement once grinding breaks the rest.',
                'What the difference measures: it measures ACCESS, not amount — the 8-fold ratio prices the membrane\u2019s work of hiding the enzyme.',
                'The conclusion it forces: the enzyme lives packaged behind intact membranes — the sac is real, and it will be named the lysosome in 1955.',
                'Hence: the 12 vs 96 gap is latency itself; the missing activity was never missing enzyme — it was missing access.',
              ],
              answer: 'The 12-unit read is latency (vesicles intact, substrate excluded); the 96-unit read is the full enzyme complement (vesicles sheared); the 8-fold gap measures the membrane\u2019s hiding of the enzyme, not its amount.',
            },
            {
              q: 'Name the three moves of the autophagy loop in order, explain why the autophagosome\u2019s membrane is double rather than single, and state what a starving cell gains from running the loop.',
              solution: [
                'Sol. Three moves, one membrane question, one payoff.',
                'The loop: (i) an autophagosome forms — a cup of membrane grows around the worn cargo and seals; (ii) FUSION — the autophagosome merges with a lysosome, admitting acid and hydrolases; (iii) RECYCLING — the cargo is cut to monomers that cross out to the cytosol.',
                'The double membrane: the inner membrane encircles the cargo as the cup closes, and the outer membrane remains to fuse with the lysosome — fusion needs an outside-facing membrane, and the cargo must never touch the cytosol it is being cut from.',
                'The payoff: salvage — amino acids, fatty acids and sugars recovered from the cell\u2019s own least essential parts become building blocks and fuel; the starving cell lives on its own turnover.',
                'Hence: autophagosome → fusion → recycling; two membranes because one wraps the cargo while one does the fusing; the gain is intracellular recycling under starvation.',
              ],
              answer: 'Autophagosome formation → fusion with the lysosome → recycling of monomers; the double membrane separates cargo-wrapping from fusion duty; a starving cell gains building blocks and energy from its own salvage.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'In a population where 1 in 30 people carry a broken HEXA allele: (a) compute the carrier percentage; (b) compute the fraction of affected pregnancies for a couple who are BOTH known carriers; (c) state the hedge that stops these two numbers being multiplied by the uninformed.',
              solution: [
                'Sol. Three parts: one conversion, one Mendelian fraction, one honesty hedge.',
                'Now (a): $1/30 \\times 100 \\approx 3.3$ — about 3.3% of the population carries one broken copy, silently, because one working copy suffices.',
                'So (b): each carrier passes the broken allele with probability 1/2; both must pass it for an affected child: $1/2 \\times 1/2 = 1/4$ — one pregnancy in four.',
                'And (c): the two figures answer DIFFERENT questions — (a) is how common carriers are, (b) is the risk GIVEN two carriers. Multiplying them blindly needs the probability both partners are carriers at all, $(1/30)^2$ under random pairing — and the whole point of screening is that real populations do not pair at random where the 1/30 holds.',
                'Hence: (a) ≈ 3.3%; (b) 1/4; (c) the hedge — conditional vs population risks are different denominators, and screening changes which one applies.',
              ],
              answer: '(a) 1/30 × 100 ≈ 3.3%; (b) 1/4 affected pregnancies; (c) the hedge — (b) is a conditional risk given two carriers, not a population rate; random pairing would give (1/30)² × 1/4 ≈ 1/3600, and screening exists to replace that average with knowledge.',
            },
            {
              q: 'A leaf cell holds turgor pressure of 0.8 MPa. Convert to atmospheres, place the reading inside the lesson\u2019s hedge, and state what happens to the reading — and to the leaf — when the cell loses water.',
              figures: [{ caption: 'The turgor pair: a turgid cell with the vacuole shaded to about 90% of the volume and water flowing in, against a flaccid cell with a shrunken vacuole and water flowing out — the press falls from roughly 0.3–1 MPa to nothing, and the wall stays.', svg: cell4S3({ aria: 'A mini turgor pair: on the left a turgid plant cell, a rounded rectangle with a large shaded vacuole labelled about ninety percent to scale, arrows showing water in, titled TURGID, press on the wall. On the right a flaccid cell of the same wall size with a small vacuole, arrows showing water out, titled FLACCID, press lost. A band beneath reads turgor roughly zero point three to one megapascal, three to ten atmospheres in the turgid cell; lost, the leaf wilts, the wall never left, the water did.' }) }],
              solution: [
                'Sol. One conversion, one placement, one consequence.',
                'The conversion: $1\\ \\text{MPa} \\approx 9.87\\ \\text{atm}$, so $0.8\\ \\text{MPa} \\approx 0.8 \\times 9.87 \\approx 7.9\\ \\text{atm}$ — about eight atmospheres pressing the cytoplasm against the wall.',
                'The placement: 7.9 atm sits comfortably inside the hedged band 0.3–1 MPa ≈ 3–10 atmospheres — a healthy, fully turgid reading.',
                'The consequence: lose the water and the press is the thing that leaves first — turgor falls toward zero, the vacuole shrinks, and the leaf wilts while the wall keeps its exact shape.',
                'Hence: ≈ 7.9 atmospheres, mid-band of the hedge; water out → press gone → wilt, a pressure story and not a structural one.',
              ],
              answer: '0.8 MPa ≈ 7.9 atmospheres — inside the 0.3–1 MPa (≈ 3–10 atm) hedge; when the cell loses water the turgor falls and the leaf wilts, the wall unchanged.',
            },
            {
              q: 'A young plant cell\u2019s vacuole occupies 50% of the cell volume; the mature cell\u2019s vacuole occupies 90%. Compute the cytoplasm\u2019s share in each and the squeeze factor on the cytoplasm; then state the diffusion benefit of the mature arrangement.',
              solution: [
                'Sol. Two subtractions, one ratio, one consequence.',
                'The young cell: cytoplasm share $= 100 - 50 = 50\\%$ — the machinery has half the cell to spread through.',
                'The mature cell: cytoplasm share $= 100 - 90 = 10\\%$ — the same machinery pressed into a shell against the wall.',
                'The squeeze factor: $50/10 = 5$ — the cytoplasm is fivefold more concentrated into the shell than it was in the young cell.',
                'The diffusion benefit: a wall-hugging shell keeps every chloroplast and mitochondrion a few micrometres from the outside, where a cell that filled its volume with cytoplasm would impose diffusion waits across its full radius.',
                'Hence: 50% → 10%, a fivefold squeeze; the vacuole takes the volume so the cytoplasm can keep the surface.',
              ],
              answer: 'Young: cytoplasm 50%; mature: cytoplasm 10%; squeeze factor 5-fold — and the shell against the wall keeps diffusion distances short as the cell grows huge on cheap water.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The self-digestion paradox: state BOTH architectural shields that let the lysosomal membrane survive its own lumen, and explain what the acid safety catch adds when a lysosome ruptures.',
              solution: [
                'Sol. Two shields on the membrane, one catch in the pH itself.',
                'Shield 1 — composition: the lysosomal membrane is cholesterol-free, unlike the plasma membrane and Golgi; its components are chosen for life at the acid edge.',
                'Shield 2 — armour: the lumenal face is heavily glycosylated — dense sugar forests project into the lumen so the proteases meet carbohydrate, not the membrane\u2019s own peptide backbones.',
                'The catch: even if a lysosome ruptures, the escaped hydrolases demand pH 4.5–5.0 and the cytosol offers 7.2 — roughly five hundred fold LESS acid — so the enzymes arrive largely inert.',
                'Hence: cholesterol-free membrane + glycosylated inner face hold the membrane; the acid optimum of the enzymes themselves holds the cytosol.',
              ],
              answer: 'Shields: a cholesterol-free membrane and a heavily glycosylated lumenal face; safety catch: leaked acid hydrolases are nearly inert at the cytosol\u2019s pH 7.2, so a rupture rarely digests the cell.',
            },
            {
              q: 'Argue why the failure of ONE hydrolase out of more than 50 produces ONE specific disease rather than general indigestion, writing the Tay-Sachs pair correctly, and name the two design features of a screening programme that make it work.',
              solution: [
                'Sol. Specificity in, disease out; then the programme design.',
                'The census logic: each hydrolase cuts ONE substrate class — the census is more than 50 specialised tools, not one solvent — so removing one tool stops exactly one chemistry.',
                'The Tay-Sachs pair: HEXA (beta-hexosaminidase A) deficient; GM2 ganglioside accumulated — in neurons, where GM2 is a major membrane lipid and the loss is irreplaceable.',
                'The disease follows the substrate: GM2 piles up inside neuronal lysosomes, swelling them, because it cannot be trimmed and cannot be exported.',
                'Design feature (i): the genetics is simple and testable — one gene, recessive inheritance, carriers healthy and detectable at 1/30 in the population at risk.',
                'Design feature (ii): the programme is voluntary and counselled — consent before testing, interpretation after, so the 3.3% becomes knowledge and choice, and incidence fell by more than 90% where it ran.',
                'Hence: one enzyme, one substrate, one disease — and screening works on the carrier arithmetic the disease inherits.',
              ],
              answer: 'One hydrolase serves one substrate class, so one failure stops one chemistry: HEXA deficient, GM2 ganglioside accumulated in neurons; screening works because the recessive genetics is testable (carriers ≈ 1/30 ≈ 3.3%) and because the programme is voluntary with counselling — informed choice, then a 90%+ incidence fall.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A tagged hydrolase escapes the lysosome\u2019s delivery route and is released, active, into the cytosol. Argue, using the M6P system, the pH ladder and the latency logic, why the damage is limited; then explain why I-cell disease (no GlcNAc phosphotransferase) empties the stomach anyway.',
              solution: [
                'Sol. Three lines of containment, then the failure that bypasses them.',
                'Line 1 — the pH ladder: the cytosol sits at pH 7.2 and the enzyme demands its acid optimum near pH 4.75; the escaped hydrolase meets roughly a five-hundred-fold DEFICIT of the acidity it needs and works slowly at best.',
                'Line 2 — the latency logic restated: the cell\u2019s hydrolase population evolved to live behind membranes; an enzyme in the cytosol is a workman with no workshop — substrate encounters are few and the turnover is low.',
                'Line 3 — the tag system itself: what escaped is ONE misrouted enzyme, not the lumen — the census stays behind the membrane, so the cytosol never faces the full more-than-50 workforce at once.',
                'The I-cell bypass: without GlcNAc phosphotransferase there is NO M6P tag; the hydrolases are never sorted to the lysosome and default to the secretion pathway — exported into the medium while the lysosome stands empty.',
                'The result: not a leak but a shipping failure — digestion never begins at scale, substrates pile up in every lumen that expected its enzymes, and the disease shows the route IS the tag (lesson 4.3\u2019s law, repriced here).',
                'Hence: single-enzyme escape is contained by pH, by access and by numbers; I-cell disease is worse because it removes the route itself — the stomach is empty, not overfull.',
              ],
              answer: 'Damage is limited because the cytosol\u2019s pH 7.2 shuts the acid enzyme down, access to substrates is poor, and only one enzyme of the census escaped; I-cell disease is worse — no M6P tag means the hydrolases are secreted, the lysosome is empty, and digestion fails wholesale.',
            },
            {
              q: 'The lysosome and the plant vacuole are one design in two scales. Write the synthesis: their shared architecture, their two pH rungs with both hydrogen-ion folds computed, their membrane problems, and the one job each does that the other does not.',
              solution: [
                'Sol. One design, four rows, two folds.',
                'Shared architecture: a single membrane around a large acidic fluid interior, maintained by V-ATPases, loaded with hydrolases, fed by vesicular traffic from the endomembrane system.',
                'The pH rungs: the lysosome runs at 4.5–5.0 — a $10^{1.7} \\approx 50$-fold acidification to the vacuole\u2019s rung at pH 5.5, and $10^{2.7} \\approx 500$-fold to the cytosol; the vacuole is sour storage, the lysosome is a full stomach.',
                'The membrane problem: the lysosome armours itself (cholesterol-free, heavily glycosylated inner face) against its own concentrated digestion; the tonoplast solves a water problem instead — holding a sac that swells and presses at 0.3–1 MPa, several atmospheres, without leaking.',
                'The unique job each: the lysosome DEMOLISHES — its more than 50 hydrolases recycle the cell\u2019s own and others\u2019 polymers through autophagy and phagocytosis; the vacuole STORES and PRESSES — ions, pigments, wastes, and the turgor that shapes the plant.',
                'Hence: one sac, two calibrations — the demolition plant at pH 4.5–5.0 behind armoured glass, the pressurised warehouse at pH 5.5 behind a wall it presses on.',
              ],
              answer: 'Shared: single membrane + acid lumen + V-ATPase + hydrolases + vesicular delivery. Rungs: lysosome 4.5–5.0 (≈ 500-fold H⁺ over cytosol), vacuole ≈ 5.5 (≈ 50-fold). Membranes: armour against self-digestion vs strength under turgor. Unique jobs: demolition-recycling vs storage-turgor.',
            },
          ],
        },
      ],
    },

    /* APPEND-MARKER */
  ],
}

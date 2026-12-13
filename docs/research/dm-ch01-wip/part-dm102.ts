import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* with amber/orange accents, the dm logic-toolkit hue set)           */
/* ------------------------------------------------------------------ */
const dm102c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, frames
  teal: '#0d9488', // vivid teal — sweep bars, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — spotlights, accents, verdicts
  red: '#dc2626', // vivid red — the lone F row, warnings, refusals
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators, alt fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f102 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm102 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph)            */
/* ------------------------------------------------------------------ */
const dm102Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm102c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm102Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm102c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm102c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm102Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm102c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm102Dot = (x: number, y: number, color = dm102c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm102Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm102Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm102Circ = (cx: number, cy: number, r: number, color = dm102c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** rounded label chip with centered text — the T/F verdict workhorse */
const dm102Chip = (
  x: number, y: number, w: number, h: number, label: string,
  fill: string, stroke: string, color = dm102c.ink, size = 12,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(Math.min(w, h) / 4).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
  dm102Txt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '700')

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit on
 *  white, colour carried by the RING, never by the digit */
const dm102Badge = (x: number, y: number, s: string, ring = dm102c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm102c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f102}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x, y) pointing along the unit (ux, uy) */
const dm102Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with a head at the far end */
const dm102Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm102c.orange, w = 2.2, dash = '',
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  return dm102Line(x1, y1, x2 - 9 * ux, y2 - 9 * uy, color, w, dash) +
    dm102Head(x2, y2, ux, uy, color)
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, U+2212 only */
const dm102Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the dm102 truth engine — every T and F on every figure below is     */
/* computed by these functions, never typed by hand (pins_dm1.py)      */
/* ------------------------------------------------------------------ */
const dm102Rows: Array<[boolean, boolean]> = [
  [true, true], [true, false], [false, true], [false, false],
]
const dm102TF = (b: boolean): string => (b ? 'T' : 'F')
const dm102Not = (p: boolean): boolean => !p
const dm102And = (p: boolean, q: boolean): boolean => p && q
const dm102Or = (p: boolean, q: boolean): boolean => p || q
const dm102Xor = (p: boolean, q: boolean): boolean => (p || q) && !(p && q)
const dm102Imp = (p: boolean, q: boolean): boolean => !p || q
const dm102Iff = (p: boolean, q: boolean): boolean => p === q

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the proposition sorter: a two-bin gate. Six         */
/* sentences enter, the truth-value test sorts, three land in each bin */
/* ------------------------------------------------------------------ */
const dm102F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE PROPOSITION SORTER — ONE QUESTION: DOES THE SENTENCE OWN A TRUTH VALUE?', 12.5, dm102c.ink, 'middle', '700'))
  const sent: Array<{ s: string; yes: boolean }> = [
    { s: '2 + 2 = 4', yes: true },
    { s: '2 + 2 = 5', yes: true },
    { s: 'Is 7 prime?', yes: false },
    { s: 'Close the door!', yes: false },
    { s: 'x + 1 = 5', yes: false },
    { s: '7 is prime', yes: true },
  ]
  sent.forEach((it, i) => {
    const y = 42 + i * 40
    parts.push(dm102Chip(28, y, 246, 30, it.s, dm102c.paper, dm102c.ink, dm102c.ink, 11.5))
    parts.push(dm102Arrow(278, y + 15, 340, y + 15, it.yes ? dm102c.green : dm102c.red, 2))
    parts.push(dm102Txt(309, y + 10, it.yes ? 'yes' : 'no', 9.5, it.yes ? dm102c.green : dm102c.red, 'middle', '700'))
  })
  // the gate — the truth-value test itself
  parts.push(dm102Rect(346, 122, 136, 130, dm102c.panel2, 0.75, dm102c.amber, 2.6))
  parts.push(dm102Txt(414, 146, 'THE GATE', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(414, 168, 'is the sentence', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(414, 184, 'declarative, and does', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(414, 200, 'it own one definite', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(414, 216, 'truth value, T or F?', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Arrow(482, 152, 556, 104, dm102c.green, 2.2))
  parts.push(dm102Arrow(482, 222, 556, 296, dm102c.red, 2.2))
  // bin 1 — propositions
  parts.push(dm102Rect(562, 52, 176, 116, dm102c.panel, 0.85, dm102c.green, 2.6))
  parts.push(dm102Txt(650, 74, 'PROPOSITIONS', 12, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(650, 98, '2 + 2 = 4 — T', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 118, '2 + 2 = 5 — F (still fine!)', 10, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 138, '7 is prime — T', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 158, 'each owns a verdict', 9.5, dm102c.tealInk, 'middle'))
  // bin 2 — not propositions
  parts.push(dm102Rect(562, 244, 176, 128, dm102c.panel3, 0.85, dm102c.red, 2.6))
  parts.push(dm102Txt(650, 266, 'NOT PROPOSITIONS', 12, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(650, 288, 'Is 7 prime? — asks, never claims', 9.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 306, 'Close the door! — no verdict', 9.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 324, 'x + 1 = 5 — open: no truth', 9.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 342, 'value until x is bound', 9.5, dm102c.ink, 'middle'))
  // footnotes
  parts.push(dm102Txt(380, 392, 'false is fine: the gate asks for a truth VALUE, not for truth — 2 + 2 = 5 is a perfectly good false proposition', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 408, 'the open sentence crosses only when x is bound — the quantifiers of the fifth section are the binding machinery', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 420, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the monolith table: all six connectives on the     */
/* four-row census; the implication's lone F row ringed in red         */
/* ------------------------------------------------------------------ */
const dm102F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE MONOLITH TABLE — SIX CONNECTIVES ON THE FOUR-ROW CENSUS, ENGINE-COMPUTED', 12.5, dm102c.ink, 'middle', '700'))
  const cols: Array<{ h: string; f: (p: boolean, q: boolean) => boolean }> = [
    { h: 'p', f: (p: boolean) => p },
    { h: 'q', f: (_p: boolean, q: boolean) => q },
    { h: '¬p', f: (p: boolean) => dm102Not(p) },
    { h: 'p ∧ q', f: (p: boolean, q: boolean) => dm102And(p, q) },
    { h: 'p ∨ q', f: (p: boolean, q: boolean) => dm102Or(p, q) },
    { h: 'p ⊕ q', f: (p: boolean, q: boolean) => dm102Xor(p, q) },
    { h: 'p → q', f: (p: boolean, q: boolean) => dm102Imp(p, q) },
    { h: 'p ↔ q', f: (p: boolean, q: boolean) => dm102Iff(p, q) },
  ]
  const x0 = 74, cw = 78, hy = 40, hh = 30, rh = 30
  const leakRow = dm102Rows.findIndex(([p, q]) => !dm102Imp(p, q))
  cols.forEach((c, j) => {
    parts.push(dm102Rect(x0 + j * cw, hy, cw, hh, j === 6 ? dm102c.panel3 : dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(x0 + j * cw + cw / 2, hy + 20, c.h, 13, dm102c.ink, 'middle', '700'))
  })
  dm102Rows.forEach((row, i) => {
    const y = hy + hh + i * rh
    parts.push(dm102Badge(40, y + rh / 2, `${i + 1}`, i === leakRow ? dm102c.red : dm102c.teal))
    cols.forEach((c, j) => {
      const v = c.f(row[0], row[1])
      if (i === leakRow && j === 6) {
        parts.push(dm102Rect(x0 + j * cw, y, cw, rh, dm102c.red, 0.3, dm102c.red, 3))
      } else {
        parts.push(dm102Rect(x0 + j * cw, y, cw, rh, i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, dm102c.faint, 1.1))
      }
      parts.push(dm102Txt(x0 + j * cw + cw / 2, y + 20.5, dm102TF(v), 13.5, v ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  })
  const leakX = x0 + 6 * cw + cw / 2
  parts.push(dm102Arrow(leakX, 192, leakX, 212, dm102c.red, 2))
  parts.push(dm102Txt(380, 230, 'ringed in red: the p → q column is false ONLY at (T, F) — the lone leak of the implication', 11, dm102c.red, 'middle', '700'))
  parts.push(dm102Txt(380, 256, 'read the table by COLUMN: a connective is its fingerprint — where its T verdicts fall among the four rows', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 272, '∧ is T at exactly 1 row (T, T); ∨ is F at exactly 1 row (F, F); ⊕ and ↔ are T at exactly 2 rows each', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 288, '⊕ takes the mixed rows (T, F) and (F, T); ↔ takes only the matching rows (T, T) and (F, F) — and the census has four rows because p and q carry two values each', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 300, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the row-count doubling: 2, 4, 8, 16 rows for       */
/* 1..4 variables; every new variable DOUBLES the census              */
/* ------------------------------------------------------------------ */
const dm102F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE ROW CENSUS — EVERY NEW VARIABLE DOUBLES THE TABLE', 12.5, dm102c.ink, 'middle', '700'))
  const colX = [96, 264, 452, 652]
  const widths = [76, 96, 116, 136]
  const chipH = [24, 24, 20, 14]
  const fontSizes = [10.5, 10, 9.5, 9]
  const heads = ['p', 'p q', 'p q r', 'p q r s']
  for (let n = 1; n <= 4; n++) {
    const w = widths[n - 1], cx = colX[n - 1], h = chipH[n - 1], fs = fontSizes[n - 1]
    const rows = 2 ** n
    const top = 64
    parts.push(dm102Rect(cx - w / 2, top, w, 24, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(cx, top + 16, heads[n - 1], 11, dm102c.ink, 'middle', '700'))
    for (let i = 0; i < rows; i++) {
      const val = rows - 1 - i
      let pat = ''
      for (let j = 0; j < n; j++) pat += (val >> (n - 1 - j)) & 1 ? 'T' : 'F'
      const y = top + 24 + i * h
      parts.push(dm102Rect(cx - w / 2, y, w, h, i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, dm102c.faint, 1))
      parts.push(dm102Txt(cx, y + h / 2 + fs * 0.36, pat, fs, dm102c.ink, 'middle', '700'))
    }
    const bot = top + 24 + rows * h
    parts.push(dm102Txt(cx, bot + 20, `${n} variable${n > 1 ? 's' : ''}`, 10.5, dm102c.ink, 'middle', '700'))
    parts.push(dm102Txt(cx, bot + 37, `→ ${2 ** n} rows`, 11.5, dm102c.orange, 'middle', '700'))
  }
  for (let k = 0; k < 3; k++) {
    const x1 = colX[k] + widths[k] / 2 + 8
    const x2 = colX[k + 1] - widths[k + 1] / 2 - 8
    parts.push(dm102Arrow(x1, 168, x2, 168, dm102c.amber, 2.4))
    parts.push(dm102Txt((x1 + x2) / 2, 157, '×2', 11.5, dm102c.amber, 'middle', '700'))
  }
  parts.push(dm102Txt(380, 384, 'the census: 2ⁿ rows for n variables — 1 → 2, 2 → 4, 3 → 8, 4 → 16 — the same doubling 1.1 counted on its way to 2¹⁰ = 1024', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 400, 'why doubling: every row of the n-row table returns twice in the (n + 1)-row table — once with the new variable T, once with it F — nothing lost, nothing repeated', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the implication as a promise: four lanes, the      */
/* (T, F) leak the only red one — verdicts computed by dm102Imp       */
/* ------------------------------------------------------------------ */
const dm102F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE IMPLICATION AS A PROMISE — ONE LEAK IN FOUR LANES', 12.5, dm102c.ink, 'middle', '700'))
  const notes = [
    'both honest: premise kept, promise kept',
    'premise KEPT, promise BROKEN — the leak',
    'premise failed — vacuously T',
    'premise failed — vacuously T',
  ]
  dm102Rows.forEach((row, i) => {
    const p = row[0], q = row[1]
    const v = dm102Imp(p, q)
    const y = 56 + i * 62
    const leak = !v
    parts.push(dm102Badge(52, y, `${i + 1}`, leak ? dm102c.red : dm102c.teal))
    parts.push(dm102Txt(52, y + 31, `(${dm102TF(p)}, ${dm102TF(q)})`, 10.5, leak ? dm102c.red : dm102c.ink, 'middle', '700'))
    parts.push(dm102Chip(96, y - 18, 96, 36, `p = ${dm102TF(p)}`, dm102c.paper, dm102c.green, dm102c.ink, 12.5))
    parts.push(dm102Arrow(196, y, 242, y, dm102c.teal, 2.4))
    parts.push(dm102Chip(248, y - 18, 96, 36, `q = ${dm102TF(q)}`, dm102c.paper, dm102c.green, dm102c.ink, 12.5))
    parts.push(dm102Arrow(348, y, 394, y, leak ? dm102c.red : dm102c.teal, 2.4))
    if (leak) {
      parts.push(dm102Chip(400, y - 18, 166, 36, 'F — broken', dm102c.panel3, dm102c.red, dm102c.red, 13))
    } else {
      parts.push(dm102Chip(400, y - 18, 166, 36, p ? 'T — promise kept' : 'T — vacuous', dm102c.panel, dm102c.green, dm102c.ink, 12))
    }
    parts.push(dm102Txt(578, y + 4, notes[i], 10.5, leak ? dm102c.red : dm102c.tealInk, 'start', '600'))
  })
  parts.push(dm102Txt(380, 290, 'the census of the conditional, top to bottom: T, F, T, T — false ONLY at (T, F), the red lane', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 306, 'the two bottom lanes are the vacuous rows: a false premise promises nothing, so F → anything = T — Figure F4 prices the extreme case', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 322, 'the engine\u2019s rewrite, verified row by row in the derivation below: p → q ≡ ¬p ∨ q', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 334, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the vacuous-truth empty room: the scan finds no    */
/* counterexample, so the TRUE verdict is stamped                      */
/* ------------------------------------------------------------------ */
const dm102F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE EMPTY ROOM — VACUOUS TRUTH STAMPED BY THE SCAN', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 40, 'STATED: \u201cEvery dragon in this room is gold.\u201d', 12.5, dm102c.amber, 'middle', '700'))
  parts.push(dm102Txt(380, 58, 'in symbols: ∀x (Dragon(x) → Gold(x)) — a universal claim over the room\u2019s occupants', 11, dm102c.tealInk, 'middle'))
  // the ∀ sweep bracket over the room
  parts.push(dm102Line(90, 74, 350, 74, dm102c.teal, 2.2, '6 4'))
  parts.push(dm102Txt(220, 68, 'the ∀ sweep: check every occupant', 10.5, dm102c.tealInk, 'middle', '600'))
  // the room, its door, and its emptiness
  parts.push(dm102Rect(90, 80, 260, 220, dm102c.paper, 1, dm102c.green, 3))
  parts.push(dm102Rect(200, 258, 40, 42, dm102c.panel3, 0.85, dm102c.amber, 2.4))
  parts.push(dm102Dot(232, 280, dm102c.amber, 2.6))
  parts.push(dm102Txt(220, 100, 'THE ROOM', 10.5, dm102c.mid, 'middle', '700'))
  parts.push(dm102Txt(220, 184, 'EMPTY', 27, dm102c.sep, 'middle', '800'))
  parts.push(dm102Txt(220, 224, 'dragons found: 0', 11.5, dm102c.ink, 'middle', '700'))
  // the verdict stamp
  parts.push(dm102Chip(100, 132, 240, 44, 'VERDICT: TRUE — vacuously', dm102c.panel, dm102c.green, dm102c.ink, 13))
  // the scan machine on the right
  parts.push(dm102Txt(565, 96, 'THE SCAN MACHINE', 12, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(388, 124, '1. list the occupants of the room — there are none', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 142, '2. for each occupant x, ask: is x gold?', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 160, '3. the question never fires — no one is there', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 178, '4. no counterexample can ever be produced', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 202, 'so the ∀ verdict stands: TRUE', 11.5, dm102c.green, 'start', '700'))
  parts.push(dm102Txt(565, 238, 'the vacuous rows of the census:', 10.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Chip(492, 250, 146, 32, '(F, T) → T', dm102c.panel, dm102c.green, dm102c.ink, 12))
  parts.push(dm102Chip(492, 288, 146, 32, '(F, F) → T', dm102c.panel, dm102c.green, dm102c.ink, 12))
  parts.push(dm102Txt(565, 348, 'a false premise promises nothing — F → anything = T', 10.5, dm102c.tealInk, 'middle'))
  // footnotes
  parts.push(dm102Txt(380, 376, 'with no occupant to contradict the claim, the verdict is TRUE — and \u201call dragons in this room are purple\u201d is TRUE too, at the same price', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 392, 'the empty-room witness prices the two vacuous census rows; the empty DOMAIN is lesson 1.4\u2019s ground — named forward, not taught here', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — De Morgan drawn: two 2×2 panels over (E, O), the    */
/* shading computed by the engine — identical on both sides            */
/* ------------------------------------------------------------------ */
const dm102F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'DE MORGAN, DRAWN — TWO PANELS, ONE SHADING', 12.5, dm102c.ink, 'middle', '700'))
  const panels: Array<{ x0: number; head: string; f: (E: boolean, O: boolean) => boolean }> = [
    { x0: 96, head: '¬(E ∧ O)', f: (E: boolean, O: boolean) => dm102Not(dm102And(E, O)) },
    { x0: 492, head: '¬E ∨ ¬O', f: (E: boolean, O: boolean) => dm102Or(dm102Not(E), dm102Not(O)) },
  ]
  const EO: boolean[] = [true, false]
  const cellW = 92, cellH = 84, gy = 96
  for (const pn of panels) {
    parts.push(dm102Txt(pn.x0 + cellW, 74, pn.head, 14, dm102c.amber, 'middle', '700'))
    parts.push(dm102Txt(pn.x0 + cellW / 2, 90, 'O = T', 10.5, dm102c.ink, 'middle', '700'))
    parts.push(dm102Txt(pn.x0 + cellW * 1.5, 90, 'O = F', 10.5, dm102c.ink, 'middle', '700'))
    parts.push(dm102Txt(pn.x0 - 14, gy + cellH / 2 + 4, 'E = T', 10.5, dm102c.ink, 'end', '700'))
    parts.push(dm102Txt(pn.x0 - 14, gy + cellH * 1.5 + 4, 'E = F', 10.5, dm102c.ink, 'end', '700'))
    EO.forEach((E, r) => {
      EO.forEach((O, c) => {
        const v = pn.f(E, O)
        const x = pn.x0 + c * cellW, y = gy + r * cellH
        if (v) parts.push(dm102Rect(x, y, cellW, cellH, dm102c.panel, 0.9, dm102c.green, 2.2))
        else parts.push(dm102Rect(x, y, cellW, cellH, dm102c.paper, 1, dm102c.faint, 1.6))
        parts.push(dm102Txt(x + cellW / 2, y + cellH / 2 + 5, dm102TF(v), 15, v ? dm102c.green : dm102c.red, 'middle', '700'))
        if (E && O) {
          parts.push(dm102Line(x + 12, y + 10, x + cellW - 12, y + cellH - 22, dm102c.red, 3))
          parts.push(dm102Line(x + cellW - 12, y + 10, x + 12, y + cellH - 22, dm102c.red, 3))
          parts.push(dm102Txt(x + cellW / 2, y + cellH - 7, 'no integer here', 9, dm102c.red, 'middle', '700'))
        }
      })
    })
  }
  parts.push(dm102Txt(380, 174, '≡', 34, dm102c.amber, 'middle', '800'))
  parts.push(dm102Txt(380, 202, 'same shading, cell by cell', 10.5, dm102c.tealInk, 'middle', '600'))
  parts.push(dm102Txt(188, 298, 'true at 3 of the 4 cells', 11, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(584, 298, 'true at 3 of the 4 cells', 11, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 326, 'a cell is shaded when its side of the law reads T at that (E, O) assignment — the two grids shade the SAME three cells', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 342, 'the top-left cell — even AND odd at once — is F on both sides, and no integer ever lands there: an integer cannot be both even and odd', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 358, 'so every integer\u2019s verdict falls on a shaded cell: ¬(E ∧ O) ≡ ¬E ∨ ¬O holds of every integer — De Morgan\u2019s parity witness', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the quantifier scan: six dots, two ∀ sweep bars    */
/* (one clean, one failing at x = 1) and two ∃ spotlights (x = 4      */
/* found; x = 9 nowhere) — verdicts computed from D itself            */
/* ------------------------------------------------------------------ */
const dm102F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const D = [1, 2, 3, 4, 5, 6]
  const xi = (v: number): number => 110 + (v - 1) * 100
  parts.push(dm102Txt(380, 16, 'THE QUANTIFIER SCAN ON D = {1, 2, 3, 4, 5, 6} — SWEEPS AND SPOTLIGHTS', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(88, 44, 'THE UNIVERSAL SWEEP', 11.5, dm102c.ink, 'start', '700'))
  // row A: the clean sweep ∀x (x > 0)
  const vA = D.every((x) => x > 0)
  parts.push(dm102Txt(88, 70, '∀x (x > 0):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Rect(196, 58, 424, 14, dm102c.teal, 0.85, dm102c.teal, 1.6))
  D.forEach((x) => {
    parts.push(dm102Txt(xi(x), 90, x > 0 ? 'T' : 'F', 10, x > 0 ? dm102c.green : dm102c.red, 'middle', '700'))
  })
  parts.push(dm102Chip(650, 54, 82, 26, vA ? 'TRUE' : 'FALSE', vA ? dm102c.panel : dm102c.panel3, vA ? dm102c.green : dm102c.red, vA ? dm102c.ink : dm102c.red, 12))
  // row B: the failing sweep ∀x (x > 2), killed by x = 1
  const vB = D.every((x) => x > 2)
  parts.push(dm102Txt(88, 128, '∀x (x > 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Rect(196, 116, 424, 14, dm102c.teal, 0.85, dm102c.teal, 1.6))
  D.forEach((x) => {
    parts.push(dm102Txt(xi(x), 148, x > 2 ? 'T' : 'F', 10, x > 2 ? dm102c.green : dm102c.red, 'middle', '700'))
  })
  parts.push(dm102Circ(xi(1), 123, 15, dm102c.red, 2.6))
  parts.push(dm102Txt(xi(1) + 22, 122, 'x = 1 fails — the witness', 10.5, dm102c.red, 'start', '700'))
  parts.push(dm102Chip(650, 112, 82, 26, vB ? 'TRUE' : 'FALSE', vB ? dm102c.panel : dm102c.panel3, vB ? dm102c.green : dm102c.red, vB ? dm102c.ink : dm102c.red, 12))
  // the domain line and its six computed dots
  parts.push(dm102Line(70, 204, 656, 204, dm102c.green, 2.8))
  parts.push(dm102Head(662, 204, 1, 0, dm102c.green))
  D.forEach((x) => {
    parts.push(dm102Dot(xi(x), 204, dm102c.green, 9))
    parts.push(dm102Txt(xi(x), 232, `${x}`, 12.5, dm102c.ink, 'middle', '700'))
  })
  parts.push(dm102Txt(70, 190, 'D = {1, 2, 3, 4, 5, 6}', 10.5, dm102c.mid, 'start', '700'))
  // the existential spotlights
  parts.push(dm102Txt(88, 264, 'THE EXISTENTIAL SPOTLIGHT', 11.5, dm102c.ink, 'start', '700'))
  const vC = D.some((x) => x === 4)
  parts.push(dm102Txt(88, 298, '∃x (x = 4):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Poly([[xi(4) - 7, 214], [xi(4) + 7, 214], [xi(4) + 36, 318], [xi(4) - 36, 318]], dm102c.orange, 0.4, dm102c.orange, 2))
  parts.push(dm102Txt(xi(4), 340, 'the beam finds the witness x = 4', 10.5, dm102c.orange, 'middle', '700'))
  parts.push(dm102Chip(650, 286, 82, 26, vC ? 'TRUE' : 'FALSE', vC ? dm102c.panel : dm102c.panel3, vC ? dm102c.green : dm102c.red, vC ? dm102c.ink : dm102c.red, 12))
  const vD = D.some((x) => x === 9)
  parts.push(dm102Txt(88, 386, '∃x (x = 9):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Line(196, 378, 618, 378, dm102c.orange, 2, '8 6'))
  parts.push(dm102Txt(408, 368, 'the sweep finds no 9 anywhere in D', 10.5, dm102c.orange, 'middle', '600'))
  parts.push(dm102Chip(650, 366, 82, 26, vD ? 'TRUE' : 'FALSE', vD ? dm102c.panel : dm102c.panel3, vD ? dm102c.green : dm102c.red, vD ? dm102c.ink : dm102c.red, 12))
  // footnotes
  parts.push(dm102Txt(380, 414, 'the ∀ sweeps ask EVERY element: one failure (x = 1) flips the whole verdict to FALSE; a clean sweep (x > 0) returns TRUE', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 430, 'the ∃ rows stop at the first witness: x = 4 proves ∃x (x = 4) TRUE; no 9 lives in D, so ∃x (x = 9) is FALSE', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 442, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the connective census: all 16 binary truth         */
/* functions as a 4×4 panel of output columns, indexed 0..15 by the    */
/* bit pattern of the column itself; the five lesson columns ringed    */
/* ------------------------------------------------------------------ */
const dm102F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE CONNECTIVE CENSUS — ALL 16 BINARY TRUTH FUNCTIONS, INDEXED BY OUTPUT COLUMN', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 36, 'a binary connective IS its 4-row output column; each of the 4 rows offers a free T-or-F choice, so 2 · 2 · 2 · 2 = 16 columns', 10.5, dm102c.tealInk, 'middle', '600'))
  const tags = ['⊥ never T', '↓ NOR', '¬p ∧ q', '¬p', 'p ∧ ¬q', '¬q', '⊕ XOR', '↑ NAND', '∧ AND', '↔ IFF', 'q, ignores p', '← q → p', 'p, ignores q', '→ IMPLIES', '∨ OR', '⊤ always T']
  const famous = [6, 8, 9, 13, 14]
  const colX = [115, 305, 495, 685]
  const rowY = [64, 162, 260, 358]
  const mw = 88, hd = 16, chh = 15
  for (let k = 0; k < 16; k++) {
    const cx = colX[k % 4], top = rowY[Math.floor(k / 4)]
    const hot = famous.includes(k)
    parts.push(dm102Txt(cx, top + 11, `k = ${k}`, 10, dm102c.ink, 'middle', '700'))
    for (let i = 0; i < 4; i++) {
      const v = ((k >> (3 - i)) & 1) === 1
      const y = top + hd + i * chh
      parts.push(dm102Rect(cx - mw / 2, y, mw, chh, v ? dm102c.panel : dm102c.paper, 1, v ? dm102c.green : dm102c.faint, hot ? 2.4 : 1.2))
      parts.push(dm102Txt(cx, y + chh / 2 + 3.5, dm102TF(v), 9.5, v ? dm102c.green : dm102c.red, 'middle', '700'))
    }
    if (hot) parts.push(dm102Rect(cx - mw / 2 - 5, top + hd - 5, mw + 10, 4 * chh + 10, dm102c.teal, 0, dm102c.teal, 3))
    parts.push(dm102Txt(cx, top + hd + 4 * chh + 17, tags[k], hot ? 11 : 10, hot ? dm102c.amber : dm102c.mid, 'middle', '700'))
  }
  parts.push(dm102Txt(380, 474, 'index k, written in binary and read from the top row down, IS the output column: k = 8 reads 1000 — T, F, F, F, the ∧ column; k = 14 reads 1110, the ∨ column', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 490, 'the five the lesson names — ∧ at 8, ∨ at 14, ⊕ at 6, → at 13, ↔ at 9 — are ringed in teal and tagged in amber; ⊥, ⊤, p, q, ¬p, ¬q, ↑, ↓ and the two one-way conjunctions fill the census', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 506, 'one variable halves the work: 2 rows, 2 · 2 = 4 unary connectives — ¬, the identity, always-T and always-F', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 518, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the ¬p ∨ q equivalence, row by row: the two    */
/* columns computed and compared at all four census rows              */
/* ------------------------------------------------------------------ */
const dm102S1 = (): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — p → q ≡ ¬p ∨ q, ROW BY ROW ON ALL FOUR ROWS', 12.5, dm102c.ink, 'middle', '700'))
  const heads = ['p', 'q', 'p → q', '¬p', '¬p ∨ q', 'same?']
  const widths = [66, 66, 100, 66, 120, 116]
  const x0 = 113, hy = 44, hh = 32, rh = 33
  const colX = (j: number): number => x0 + widths.slice(0, j).reduce((a, b) => a + b, 0)
  heads.forEach((h, j) => {
    parts.push(dm102Rect(colX(j), hy, widths[j], hh, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(colX(j) + widths[j] / 2, hy + 21, h, 12.5, dm102c.ink, 'middle', '700'))
  })
  dm102Rows.forEach((row, i) => {
    const p = row[0], q = row[1]
    const imp = dm102Imp(p, q)
    const npvq = dm102Or(dm102Not(p), q)
    const leak = !imp
    const vals = [dm102TF(p), dm102TF(q), dm102TF(imp), dm102TF(dm102Not(p)), dm102TF(npvq), imp === npvq ? '≡' : '≠']
    vals.forEach((t, j) => {
      const y = hy + hh + i * rh
      parts.push(dm102Rect(colX(j), y, widths[j], rh, leak ? dm102c.panel3 : i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, leak ? dm102c.red : dm102c.faint, leak ? 2.2 : 1.1))
      parts.push(dm102Txt(colX(j) + widths[j] / 2, y + 22, t, 13, j === 5 || t === 'T' ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  })
  parts.push(dm102Chip(280, 226, 200, 34, '≡ on all four rows', dm102c.panel, dm102c.green, dm102c.ink, 12.5))
  parts.push(dm102Txt(380, 282, 'the red-tinted row (T, F) carries the lone F on BOTH sides — the shared leak: premise kept, promise broken', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 300, 'agreement at every row is what the working equivalence means: no row dissents, so the columns share one fingerprint', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 312, 'The equivalence p → q ≡ ¬p ∨ q verified row by row: a six-column table over the four-row census with the two output columns agreeing at every row', 'A table with columns p, q, p → q, ¬p, ¬p ∨ q and same, over four rows, with all values T and F computed and a green equivalence mark in the last column at every row; the (T, F) row is tinted red because both output columns carry their lone false value there, and a green stamp reads equivalent on all four rows.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the satisfiability census: (p ⊕ q) ∧ (p ∨ q)   */
/* computed at all four rows, exactly 2 true                           */
/* ------------------------------------------------------------------ */
const dm102S2 = (): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — THE SATISFIABILITY CENSUS OF (p ⊕ q) ∧ (p ∨ q)', 12.5, dm102c.ink, 'middle', '700'))
  const heads = ['p', 'q', 'p ⊕ q', 'p ∨ q', '(p ⊕ q) ∧ (p ∨ q)']
  const widths = [66, 66, 100, 100, 200]
  const x0 = 114, hy = 44, hh = 32, rh = 35
  const colX = (j: number): number => x0 + widths.slice(0, j).reduce((a, b) => a + b, 0)
  heads.forEach((h, j) => {
    parts.push(dm102Rect(colX(j), hy, widths[j], hh, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(colX(j) + widths[j] / 2, hy + 21, h, j === 4 ? 11.5 : 12.5, dm102c.ink, 'middle', '700'))
  })
  const satCount = dm102Rows.filter((row) => dm102And(dm102Xor(row[0], row[1]), dm102Or(row[0], row[1]))).length
  dm102Rows.forEach((row, i) => {
    const p = row[0], q = row[1]
    const x = dm102Xor(p, q), o = dm102Or(p, q), a = dm102And(x, o)
    const hot = a
    const vals = [dm102TF(p), dm102TF(q), dm102TF(x), dm102TF(o), dm102TF(a)]
    vals.forEach((t, j) => {
      const y = hy + hh + i * rh
      parts.push(dm102Rect(colX(j), y, widths[j], rh, hot ? dm102c.panel : i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, hot ? dm102c.green : dm102c.faint, hot ? 2.2 : 1.1))
      parts.push(dm102Txt(colX(j) + widths[j] / 2, y + 23, t, 13, t === 'T' ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  })
  parts.push(dm102Chip(250, 232, 260, 36, `TRUE at exactly ${satCount} of 4 rows`, dm102c.panel, dm102c.green, dm102c.ink, 12.5))
  parts.push(dm102Txt(380, 292, 'satisfiable — and not a tautology (2 &lt; 4), not a contradiction (2 &gt; 0): contingent, the honest middle of the field', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 310, '⊕ is T on the two mixed rows, and ∨ is T there too — the conjunction keeps exactly those 2 rows, tinted green', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 328, 'the costume is ⊕ itself: wherever ⊕ is true, ∨ adds nothing — the census sees through the disguise', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 342, 'The satisfiability census: the formula (p ⊕ q) ∧ (p ∨ q) evaluated over the four-row census and true at exactly two rows', 'A five-column table with columns p, q, p ⊕ q, p ∨ q and the conjunction, over four rows, with the two rows where the conjunction is true tinted green and a stamp reading TRUE at exactly 2 of 4 rows. Notes classify the formula as satisfiable and contingent, not a tautology and not a contradiction.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the quantifier-negation sweep: ¬∀x (x > 2) ≡   */
/* ∃x (x ≤ 2) on D = {1, 2, 3, 4, 5, 6}, all verdicts computed        */
/* ------------------------------------------------------------------ */
const dm102S3 = (): string => {
  const parts: string[] = []
  const D = [1, 2, 3, 4, 5, 6]
  const xi = (v: number): number => 110 + (v - 1) * 100
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — THE NEGATION SWEEP ON D = {1, 2, 3, 4, 5, 6}', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 44, 'the domain D = {1, 2, 3, 4, 5, 6}', 10.5, dm102c.mid, 'middle', '700'))
  parts.push(dm102Line(70, 96, 656, 96, dm102c.green, 2.8))
  parts.push(dm102Head(662, 96, 1, 0, dm102c.green))
  D.forEach((x) => {
    parts.push(dm102Dot(xi(x), 96, dm102c.green, 9))
    parts.push(dm102Txt(xi(x), 124, `${x}`, 12.5, dm102c.ink, 'middle', '700'))
  })
  // row 1: the ∀ fails
  const vAll = D.every((x) => x > 2)
  parts.push(dm102Txt(88, 164, '∀x (x > 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Rect(196, 152, 424, 14, dm102c.teal, 0.85, dm102c.teal, 1.6))
  parts.push(dm102Circ(xi(1), 159, 15, dm102c.red, 2.6))
  parts.push(dm102Txt(xi(1) + 22, 158, 'x = 1 fails — the witness', 10.5, dm102c.red, 'start', '700'))
  parts.push(dm102Chip(650, 148, 82, 26, vAll ? 'TRUE' : 'FALSE', vAll ? dm102c.panel : dm102c.panel3, vAll ? dm102c.green : dm102c.red, vAll ? dm102c.ink : dm102c.red, 12))
  // row 2: its negation
  parts.push(dm102Txt(88, 216, '¬∀x (x > 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Txt(430, 216, 'the ∀ above failed — so its negation holds', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Chip(650, 202, 82, 26, vAll ? 'FALSE' : 'TRUE', vAll ? dm102c.panel3 : dm102c.panel, vAll ? dm102c.red : dm102c.green, vAll ? dm102c.red : dm102c.ink, 12))
  // row 3: the ∃ with its witnesses
  const vEx = D.some((x) => x <= 2)
  parts.push(dm102Txt(88, 274, '∃x (x ≤ 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Circ(xi(1), 96, 16, dm102c.orange, 2.4, '4 3'))
  parts.push(dm102Circ(xi(2), 96, 16, dm102c.orange, 2.4, '4 3'))
  parts.push(dm102Txt(430, 274, 'witnesses: x = 1 (and x = 2 also satisfies x ≤ 2)', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Chip(650, 260, 82, 26, vEx ? 'TRUE' : 'FALSE', vEx ? dm102c.panel : dm102c.panel3, vEx ? dm102c.green : dm102c.red, vEx ? dm102c.ink : dm102c.red, 12))
  // the equivalence stamp
  parts.push(dm102Chip(210, 304, 340, 34, '¬∀x (x > 2) ≡ ∃x (x ≤ 2)', dm102c.panel2, dm102c.amber, dm102c.ink, 13))
  parts.push(dm102Txt(380, 364, 'one integer, two jobs: x = 1 kills the ∀ and proves the ∃ — the negation law ¬∀ = ∃¬ priced on a real scan', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 382, 'The quantifier negation sweep on the domain 1 to 6: the universal claim failing at x = 1, its negation holding, and the existential claim witnessed by x = 1', 'A green number line with dots 1 to 6. Below it, three scan rows: the universal claim that every x exceeds 2 shown as a teal bar with a red ring on dot 1 and the label x = 1 fails — the witness, verdict FALSE; its negation with verdict TRUE; and the existential claim x at most 2 with dashed orange rings on dots 1 and 2 and verdict TRUE. An amber stamp carries the equivalence of the negation and the existential, and a note says one integer does both jobs.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — De Morgan at three variables: all 8 rows of    */
/* the 3-variable census computed and compared                        */
/* ------------------------------------------------------------------ */
const dm102S4 = (): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — DE MORGAN AT THREE VARIABLES: ALL 8 ROWS AGREE', 12.5, dm102c.ink, 'middle', '700'))
  const heads = ['p', 'q', 'r', 'p∧q∧r', '¬(p∧q∧r)', '¬p', '¬q', '¬r', '¬p∨¬q∨¬r']
  const widths = [52, 52, 52, 92, 108, 52, 52, 52, 136]
  const x0 = 56, hy = 44, hh = 34, rh = 27
  const colX = (j: number): number => x0 + widths.slice(0, j).reduce((a, b) => a + b, 0)
  heads.forEach((h, j) => {
    parts.push(dm102Rect(colX(j), hy, widths[j], hh, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(colX(j) + widths[j] / 2, hy + 22, h, j >= 8 ? 10.5 : 12, dm102c.ink, 'middle', '700'))
  })
  for (let i = 0; i < 8; i++) {
    const val = 7 - i
    const p = ((val >> 2) & 1) === 1, q = ((val >> 1) & 1) === 1, r = (val & 1) === 1
    const and3 = dm102And(dm102And(p, q), r)
    const notand = dm102Not(and3)
    const or3 = dm102Or(dm102Or(dm102Not(p), dm102Not(q)), dm102Not(r))
    const agree = notand === or3
    const vals = [dm102TF(p), dm102TF(q), dm102TF(r), dm102TF(and3), dm102TF(notand), dm102TF(dm102Not(p)), dm102TF(dm102Not(q)), dm102TF(dm102Not(r)), agree ? '≡' : '≠']
    vals.forEach((t, j) => {
      const y = hy + hh + i * rh
      parts.push(dm102Rect(colX(j), y, widths[j], rh, i === 0 ? dm102c.panel3 : i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, i === 0 ? dm102c.red : dm102c.faint, i === 0 ? 2 : 1.1))
      parts.push(dm102Txt(colX(j) + widths[j] / 2, y + 18, t, 11.5, j === 8 || t === 'T' ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  }
  parts.push(dm102Chip(280, 320, 200, 34, '≡ at all 8 rows', dm102c.panel, dm102c.green, dm102c.ink, 12.5))
  parts.push(dm102Txt(380, 378, 'three variables force 2³ = 8 rows — the doubling census of Figure F8 at its third rung; the red-tinted first row (T, T, T) is the only row where the conjunction holds', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 396, 'the general law: negation flips every ∧ to ∨ (and every ∨ to ∧) — over any number of variables and any 2ⁿ-row census', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 412, 'De Morgan at three variables: a nine-column table over all 8 rows of the three-variable census, with the two sides agreeing at every row', 'A table with columns p, q, r, p ∧ q ∧ r, its negation, the three single negations and the disjunction of the negations, over eight rows, with every value computed. The first row (T, T, T) is tinted red as the only row where the conjunction holds, a green stamp reads equivalent at all 8 rows, and notes state the row count 8 and the general flipping law.', parts)
}


/* -- APPEND FIGURES ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.2                                      */
/* ------------------------------------------------------------------ */
export const lessonDm102: Lesson = {
  id: 'dm-the-logic-toolkit-assembled',
  number: '1.2',
  title: 'The Logic Toolkit, Assembled',
  concepts: ['proposition', 'truth table', 'logical connectives', 'implication and its anatomy', 'tautology, satisfiability and contradiction', 'quantifiers over finite domains'],
  objectives: [
    'Sort propositions from non-propositions by the truth-value test, separating declarative sentences from questions, commands and open sentences, and telling atomic propositions from the compounds that connectives build',
    'Build the truth tables of the six working connectives — negation, conjunction, disjunction, exclusive or, conditional and biconditional — on the four-row census of (p, q), with precedence settled and the row census priced at 2ⁿ rows',
    'Read the implication honestly: the lone false row (T, F), the vacuous truth of a false premise priced by the empty room, the disjunctive rewrite verified row by row, and the anatomy of converse, inverse and contrapositive',
    'Classify compound propositions as tautologies, contradictions or satisfiable formulas by exhaustive row census, certifying p ∨ ¬p, p ∧ ¬p and the satisfiability witness (p ⊕ q) ∧ (p ∨ q) at exactly two true rows',
    'Scan finite domains with the universal and existential quantifiers as honest loops, trade ∀ for ∃ under negation, and hunt witnesses on D = {1, 2, 3, 4, 5, 6} — x = 1 and x = 4 included',
    'Assemble the working toolkit: read definitions symbolically through even and odd, count the connective census of 16 binary and 4 unary truth functions, and carry the kit forward to the sets and sequences of lesson 1.3',
  ],
  prerequisites: ['dm-continuous-versus-discrete'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 1.1 and the fold                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.1 drew the line this book lives on: the discrete viewpoint — finite lists, exact integers, censuses you can actually finish — set against the continuous sweep of the reals. This lesson hands that viewpoint a language. Before discrete mathematics can count sets, compose functions or chase sequences, it must say precisely what it is claiming, check what those claims come to, and negate, combine and quantify them without slipping. That language is propositional and quantifier logic — not as a formal theory with axioms and proof calculi, but as a WORKING toolkit: truth tables you can run to their last row, connectives with honest truth conditions, and two quantifiers that behave, over finite domains, as plain loops. The distinction is a fold this lesson keeps in view from start to finish: the working toolkit is learned and drilled here; the formal theory — proof systems, derivations, soundness and completeness — belongs to the Mathematical Logic book, and nothing of it is taught here. Every number, table and figure below was computed by the chapter\u2019s pin engine before any prose was written: the four-row census, the implication\u2019s lone leak, the 16 binary connectives, and the six-element domain scan are all engine-pinned.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, propositions: what counts — declarative sentences owning a truth value — and what does not: questions, commands, open sentences; atoms against compounds. Second, the connectives and their truth tables: ¬, ∧, ∨, ⊕, → and ↔, each priced on the four-row census (T, T), (T, F), (F, T), (F, F), then gathered into one monolith reference table, with precedence settled and the doubling law that grows the census as 2ⁿ. Third, the implication read honestly: the single false row, vacuous truth, the anatomy of converse, inverse and contrapositive, and the rewrite p → q ≡ ¬p ∨ q verified row by row. Fourth, the three verdict classes — tautology, contradiction, satisfiability — with De Morgan verified twice: on the table and on the parity witness. Fifth, quantifiers over finite domains: ∀ and ∃ as honest loops, the negation laws that trade one for the other, and the scan on D = {1, 2, 3, 4, 5, 6}. Sixth, the toolkit at work: reading definitions symbolically, the connective census of 16 binary and 4 unary truth functions, and the road onward — lesson 1.3 puts the kit to work on sets and sequences, and lesson 1.4 returns to the implication with the proof techniques.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The fold — a working toolkit, never a formal theory',
      text: 'Set the boundary once, loudly. This lesson assembles and drills the WORKING toolkit of logic: the vocabulary every later lesson in the discrete book reasons with. The formal theory — proof systems and derivations, soundness and completeness, the model theory of quantifiers — is a book of its own, the Mathematical Logic book, planned later in the library\u2019s mathematics lane, and referenced here by name only. On this side of the fold, a truth table is a finite census you can run to its last row, an equivalence is agreement on every row of that census, and a quantifier over a finite domain is a loop that halts. Nothing outside that working scope is taught, and the boundary will be named again whenever the temptation arises.',
    },

    /* -------------------------------------------------------------- */
    /* 1. propositions                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Propositions' },
    {
      kind: 'para',
      text: 'Begin with the raw material: the proposition. A proposition is a sentence that makes a claim the world can grade — a declarative sentence owning exactly one truth value. \u201c2 + 2 = 4\u201d is a proposition, and its truth value is T. \u201c2 + 2 = 5\u201d is also a proposition, and its truth value is F — and this second example is the one to slow down on, because falsity is not a disqualification: the test asks whether the sentence OWNS a verdict, not whether the verdict is pleasant. \u201c7 is prime\u201d owns the verdict T. \u201cOne second of CD audio at 44.1 kHz holds 44,100 samples\u201d owns the verdict T — lesson 1.1 pinned that census on the engine. Mathematical claims are the natural citizens here, but any declarative sentence with a definite verdict qualifies: the working toolkit does not care what a sentence is about, only that the world has exactly one answer for it. The discrete book leans on propositions because a finite structure can be interrogated claim by claim — every census in this chapter is a stack of propositions with the verdicts computed, never guessed.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proposition and truth value',
      text: 'A proposition is a declarative sentence that carries exactly one truth value: true (T) or false (F) — never both, never neither, never unknown. The truth value is the verdict the sentence owns. Thus, \u201c2 + 2 = 4\u201d is a proposition with truth value T; \u201c2 + 2 = 5\u201d is a proposition with truth value F, and falsity does not disqualify it; and a sentence that is not declarative, or whose verdict is left undetermined, is not a proposition at all — questions, commands and open sentences fail the test in the next paragraph.',
    },
    {
      kind: 'para',
      text: 'Now the refusals, each with its reason. A question — \u201cIs 7 prime?\u201d — asks, and a sentence that asks never claims, so it owns no verdict. A command — \u201cClose the door!\u201d — directs, and nothing in a direction is T or F. An open sentence — \u201cx + 1 = 5\u201d — has a variable standing unbound: substitute x = 4 and it becomes the true proposition \u201c4 + 1 = 5\u201d, substitute x = 6 and it becomes a false one, but as it stands it owns no verdict at all; the sentence is a proposition-FORM, and truth arrives only when the variable is bound. Binding is exactly the work of the quantifiers in the fifth section, so the open sentence is not an outsider here — it is a citizen whose papers are pending. Two more refusals round out the border: sentences of taste (\u201ccoriander tastes better than parsley\u201d) carry no verdict the toolkit can read, and the self-referential liar (\u201cthis sentence is false\u201d) cannot own a consistent verdict at all — the careful study of such sentences is one of the reasons the formal theory exists, and it lives in the Mathematical Logic book, on the far side of this lesson\u2019s fold.',
    },
    {
      kind: 'figure',
      caption: 'The proposition sorter, a two-bin gate: six sentences enter at the left, the amber gate asks its one question — is the sentence declarative, and does it own one definite truth value, T or F? — and the arrows carry the verdicts. The green bin receives \u201c2 + 2 = 4\u201d (T), \u201c2 + 2 = 5\u201d (F — false is fine) and \u201c7 is prime\u201d (T); the red bin receives the question, the command, and the open sentence \u201cx + 1 = 5\u201d, which owns no truth value until x is bound. One gate, one question, two bins — the whole admission policy of propositional logic.',
      svg: dm102F1(
        'The proposition sorter: a two-bin gate sending declarative truth-valued sentences to the proposition bin and questions, commands and open sentences to the refusal bin',
        'Six sentence chips on the left feed an amber gate box asking whether each sentence is declarative and owns a definite truth value. Green yes-arrows carry 2 + 2 = 4, 2 + 2 = 5 and 7 is prime into a green PROPOSITIONS bin listing their truth values T, F and T; red no-arrows carry the question Is 7 prime?, the command Close the door! and the open sentence x + 1 = 5 into a red NOT PROPOSITIONS bin. Notes state that falsity does not disqualify a proposition and that open sentences bind to propositions only when the variable is bound.',
      ),
    },
    {
      kind: 'table',
      caption: 'The sorter\u2019s census in one glance — six sentences, six verdicts, one test. The open sentence is the one to watch: it is not \u201csometimes true\u201d, it is unbound, and no truth value exists until the binding happens.',
      head: ['sentence', 'proposition?', 'why'],
      rows: [
        ['2 + 2 = 4', 'yes — truth value T', 'a declarative claim owning the verdict true'],
        ['2 + 2 = 5', 'yes — truth value F', 'false, but still declarative and still decided — falsity does not disqualify'],
        ['Is 7 prime?', 'no', 'a question asks; it never claims, so it owns no verdict'],
        ['Close the door!', 'no', 'a command directs; nothing is asserted, so nothing is T or F'],
        ['x + 1 = 5', 'not yet', 'an open sentence: no truth value until x is bound — x = 4 makes it T, x = 6 makes it F'],
        ['7 is prime', 'yes — truth value T', 'a declarative claim, decided: 7 admits no divisor but 1 and itself'],
      ],
    },
    {
      kind: 'para',
      text: 'Propositions come in two grades, and the distinction organises everything below. An atomic proposition — an atom — claims something with no logical connective inside it: \u201c5 is prime\u201d, \u201c6 is odd\u201d, \u201cthis roll of the die shows 4\u201d. A compound proposition is built from atoms by connectives: \u201c5 is prime AND 6 is odd\u201d (false, because the second atom is), \u201cIF 7 is prime THEN 7 is not divisible by 4\u201d (true), \u201c6 is even OR 6 is odd\u201d (true — and, for an integer, necessarily so). The book\u2019s working habit is to abbreviate atoms by letters — p, q, r — and let the connectives do the verbs: ¬p for \u201cnot p\u201d, p ∧ q for \u201cp and q\u201d, p ∨ q, p ⊕ q, p → q, p ↔ q. The letters are pronouns; the connectives are the grammar; and the next section prices all six verbs exactly.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The test is truth-VALUED, not true',
      text: 'Priced once, because it costs marks every year: the gate of Figure F1 admits \u201c2 + 2 = 5\u201d without blinking — a false proposition is a perfectly good citizen of the census. What fails the test is not falsity but verdict-lessness: questions, commands, open sentences. And do not rush to bind the variable yourself: \u201cx + 1 = 5\u201d is not \u201csometimes true\u201d — it is not a proposition at all until a substitution or a quantifier binds x, and the fifth section is precisely that binding machinery. Two more habits: write ⊕ for the exclusive or, never a caret — the book\u2019s figures and prose use the ⊕ glyph exclusively; and treat every claim about \u201call\u201d or \u201csome\u201d as a quantifier claim in waiting, even before the symbols arrive.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the connectives and their truth tables                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Connectives and Their Truth Tables' },
    {
      kind: 'para',
      text: 'Stand on the census ground before touching a single connective. Two atomic propositions p and q each carry one of two verdicts, so the pair (p, q) can sit in exactly four states: (T, T), (T, F), (F, T) and (F, F) — the four-row census, the ground every two-variable truth table walks. It is worth pausing on why four is all there is: p has two options, q has two options, and each combination is one row — 2 times 2 = 4, no fifth row possible, no row missing. A truth table is nothing more than this census with a verdict column attached: one row per assignment, the compound\u2019s verdict computed row by row. The discipline of the whole subject lives in that definition — a compound proposition is not what it \u201csounds like\u201d it should mean; it is exactly what its table says, all rows, no exceptions, no intuitions. And when two compounds agree on every row of the census — only then — they are equivalent, written ≡. This section prices the six working connectives one at a time on this ground, gathers them into the single monolith reference table, and closes with the doubling law that grows the census as the variables arrive.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Truth table and the four-row census',
      text: 'A truth table for a compound of the variables p and q is the list of every assignment of truth values to p and q — exactly the four rows (T, T), (T, F), (F, T), (F, F), the four-way census — together with the compound\u2019s verdict on each row. Thus, a two-variable truth table carries exactly 4 rows, a three-variable table 8 rows and a four-variable table 16: the census doubles with every variable, growing as 2ⁿ. Two compounds are equivalent, written ≡, exactly when their verdict columns agree at every row of the census.',
    },
    {
      kind: 'para',
      text: 'The first three connectives are the household ones. Negation ¬ flips a single verdict: ¬p is T exactly when p is F — one variable, two rows, both priced in the first table below. Conjunction ∧ demands both: p ∧ q is T at exactly one row of the census, (T, T), and false as soon as either atom fails. Disjunction ∨ is inclusive — at least one: p ∨ q is F at exactly one row, (F, F), and true on the other three. Note what the census just did for precision: \u201cor\u201d in English wobbles between the inclusive and exclusive readings — \u201ctea or coffee\u201d on a menu is exclusive, \u201crain or snow today\u201d is inclusive — and the two tables split that wobble into two different connectives with two different fingerprints. The disjunction of this toolkit is the inclusive one; the exclusive reading gets its own symbol ⊕ and its own paragraph below. One quiet check while the household is still calm: the ∧ column holds exactly one T, and the ∨ column exactly one F — the two connectives are mirror images on the census.',
    },
    {
      kind: 'table',
      caption: 'Negation — the one-variable flip: two rows, no more.',
      head: ['p', '¬p'],
      rows: [
        ['T', 'F'],
        ['F', 'T'],
      ],
    },
    {
      kind: 'table',
      caption: 'Conjunction — T at exactly 1 of the 4 rows: only (T, T) survives.',
      head: ['p', 'q', 'p ∧ q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'F'],
        ['F', 'T', 'F'],
        ['F', 'F', 'F'],
      ],
    },
    {
      kind: 'table',
      caption: 'Inclusive disjunction — F at exactly 1 of the 4 rows: only (F, F) fails.',
      head: ['p', 'q', 'p ∨ q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'T'],
        ['F', 'T', 'T'],
        ['F', 'F', 'F'],
      ],
    },
    {
      kind: 'para',
      text: 'The exclusive or is the disagreement detector, and this book writes it ⊕ — never a caret, not in the prose, not on the figures, not in the tables. p ⊕ q is true exactly when the two atoms disagree: T at exactly 2 of the 4 rows, the mixed rows (T, F) and (F, T); F on the matching rows. The engine pins the two witnesses the phrase needs: ⊕(T, F) = T — one true atom, one false, disagreement, verdict T; and ⊕(T, T) = F — two true atoms agree, so the exclusive or refuses them. Read ⊕ as \u201cone or the other, but not both\u201d and its census follows at once. It is the connective behind \u201cyou may have tea or coffee, not both\u201d, behind the XOR gate of digital logic, and — the reason it keeps returning in this book — behind parity: an integer is even or odd, never both at once, a fact the fourth section will certify on the four-row census as De Morgan\u2019s parity witness.',
    },
    {
      kind: 'table',
      caption: 'Exclusive or ⊕ — T at exactly 2 of the 4 rows: the mixed rows only.',
      head: ['p', 'q', 'p ⊕ q'],
      rows: [
        ['T', 'T', 'F'],
        ['T', 'F', 'T'],
        ['F', 'T', 'T'],
        ['F', 'F', 'F'],
      ],
    },
    {
      kind: 'para',
      text: 'The conditional p → q is the claim-connective — \u201cif p then q\u201d — and its truth table is the one this lesson spends a whole section on, so here is only its column: p → q is false ONLY at (T, F), true at the other three rows. That lone F is the most consequential single cell in the working toolkit — it is ringed in red in Figure F2, drawn as a leak in Figure F3, and read honestly in the third section. The biconditional p ↔ q is the agreement detector: true only at (T, T) and (F, F), the two matching rows, false at the mixed rows — on this census the exact complement of ⊕. That complementarity deserves one quiet stare: ↔ and ⊕ disagree on every row of the census, which is to say p ↔ q ≡ ¬(p ⊕ q) — agreement is the negation of disagreement. The biconditional carries \u201cif and only if\u201d, the claim that two propositions stand or fall together, and it is the shape every definition in this book takes when read symbolically: \u201cn is even if and only if some integer k has n = 2k\u201d.',
    },
    {
      kind: 'table',
      caption: 'The conditional — F at exactly 1 of the 4 rows: the leak (T, F) alone.',
      head: ['p', 'q', 'p → q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'F'],
        ['F', 'T', 'T'],
        ['F', 'F', 'T'],
      ],
    },
    {
      kind: 'table',
      caption: 'The biconditional — T at exactly 2 of the 4 rows: the matching rows (T, T) and (F, F) only.',
      head: ['p', 'q', 'p ↔ q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'F'],
        ['F', 'T', 'F'],
        ['F', 'F', 'T'],
      ],
    },
    {
      kind: 'table',
      caption: 'The monolith reference table — all six connectives on the four-row census, every value engine-computed before the prose was written. This is the table to keep open while working the quiz and the exercise ladder; Figure F2 draws it with the implication\u2019s lone leak ringed in red.',
      head: ['p', 'q', '¬p', 'p ∧ q', 'p ∨ q', 'p ⊕ q', 'p → q', 'p ↔ q'],
      rows: [
        ['T', 'T', 'F', 'T', 'T', 'F', 'T', 'T'],
        ['T', 'F', 'F', 'F', 'T', 'T', 'F', 'F'],
        ['F', 'T', 'T', 'F', 'T', 'T', 'T', 'F'],
        ['F', 'F', 'T', 'F', 'F', 'F', 'T', 'T'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The monolith table, drawn: the eight columns — p, q, the flip ¬p, then the five binary connectives ∧, ∨, ⊕, →, ↔ — computed row by row from the four-row census, with row badges 1–4 on the left. The implication column reads T, F, T, T from the top, and its lone F — at the row (T, F) — is ringed in red with the leak annotation, the single cell the whole third section pivots on. Every T and F on this figure was computed by the engine\u2019s own boolean functions, never typed by hand.',
      svg: dm102F2(
        'The monolith truth table: all six connectives on the four-row census, with the implication column\u2019s lone false value at (T, F) ringed in red',
        'A reference table of eight columns — p, q, ¬p, p ∧ q, p ∨ q, p ⊕ q, p → q and p ↔ q — over four labelled rows, with true values in green and false values in red. The p → q cell in row 2, where p is T and q is F, is ringed in red and marked by a downward arrow pointing to a note that the implication column is false only at (T, F). Footnotes summarise each column\u2019s fingerprint: conjunction true at one row, disjunction false at one row, exclusive or true at exactly the two mixed rows and the biconditional true at exactly the two matching rows.',
      ),
    },
    {
      kind: 'para',
      text: 'Learn to read a truth table by column, not by row. A connective IS its fingerprint — the pattern of where its T verdicts fall: ¬p splits evenly, 2 and 2; ∧ holds T at exactly 1 row; ∨ leaks F at exactly 1 row; ⊕ takes exactly 2 rows, the mixed ones; → drops F at exactly 1 row, the leak (T, F); ↔ takes exactly 2 rows, the matching ones. The fingerprint habit is the entire skill of the exam register: a question asking \u201cwhich of these is a tautology\u201d is asking \u201cwhose fingerprint is T on all four rows\u201d, and a question asking \u201cwhen is this false\u201d is asking \u201cwhich rows does the F land on\u201d. The quiz and the L4 exercise set below are written exactly that way, and the working equivalence sign ≡ asks the matching question: \u201cdo two columns share one fingerprint\u201d.',
    },
    {
      kind: 'para',
      text: 'Compound formulas grow long, and parentheses cannot always be written without exhaustion, so the toolkit fixes a binding order — the precedence table below. ¬ binds tightest: ¬p ∨ q means (¬p) ∨ q, never ¬(p ∨ q). Next ∧, then ∨, then → — a loose connective — and finally ↔, the loosest of all: p → q ∧ r means p → (q ∧ r), and p ↔ q → r means p ↔ (q → r). When in doubt, parenthesise: no examiner ever marked parentheses wrong. The register tests precedence quietly: a formula like ¬p ∧ q → r reads as (¬p ∧ q) → r by the table, and misreading it as ¬(p ∧ (q → r)) changes the entire census — a different formula with a different fingerprint walks on stage.',
    },
    {
      kind: 'table',
      caption: 'Precedence, tightest to loosest — the binding order that saves the parentheses.',
      head: ['rank', 'connective', 'binds how'],
      rows: [
        ['1 — tightest', '¬', 'negation first: ¬p ∨ q means (¬p) ∨ q'],
        ['2', '∧', 'conjunction before disjunction: p ∨ q ∧ r means p ∨ (q ∧ r)'],
        ['3', '∨', 'disjunction before the conditional'],
        ['4', '→', 'the conditional is loose: p → q ∨ r means p → (q ∨ r)'],
        ['5 — loosest', '↔', 'the biconditional waits until last: p ↔ q → r means p ↔ (q → r)'],
      ],
    },
    {
      kind: 'para',
      text: 'How large do these tables grow? A formula with n variables needs the census of all n assignments, and the count doubles with every variable: 2ⁿ rows. One variable: 2 rows. Two: the 4 rows of this section\u2019s census. Three variables → 8 rows. Four → 16. The reason is the doubling argument, worth saying once exactly: every row of the n-variable table returns twice in the (n + 1)-variable table — once with the new variable T, once with it F — so the row count multiplies by 2 at each rung. Lesson 1.1 counted this same ladder on its way from 2⁰ to 2¹⁰ = 1024 when pricing bytes and bit strings; the truth table lives on the first four rungs of that same ladder. Later rungs return in this book\u2019s own pages: the 8-row census is run in an L6 exercise below, and the 16-row table is the GATE register\u2019s favourite hunting ground.',
    },
    {
      kind: 'equation',
      latex: 'n \\text{ variables} \\;\\Longrightarrow\\; 2^{n} \\text{ rows}, \\qquad 1 \\to 2, \\; 2 \\to 4, \\; 3 \\to 8, \\; 4 \\to 16 \\tag{1.1}',
      note: 'The row census, Equation (1.1): each new variable doubles the table, because every existing row returns twice — once with the newcomer T, once with it F. The four-run ladder of Figure F8 is the working range of this lesson; the doubling itself was 1.1\u2019s pinned census.',
    },
    {
      kind: 'figure',
      caption: 'The row census, drawn as the doubling ladder: four mini truth tables for 1, 2, 3 and 4 variables with their full assignment censuses written out — 2 rows, then 4, then 8, then 16, each table\u2019s patterns computed by the same bit arithmetic the engine uses, and amber ×2 arrows marking every rung. One variable owns 2 rows because a lone verdict has two readings; by four variables the census already carries all 16 assignments — and the count doubles again from there.',
      svg: dm102F8(
        'The row-count doubling: four mini truth tables with 2, 4, 8 and 16 rows for one to four variables, each drawn with its full assignment census and ×2 doubling arrows between them',
        'Four small truth tables in a row, each showing every assignment of T and F to its variables: one variable with 2 rows, two variables with 4 rows, three variables with 8 rows and four variables with 16 rows, each labelled with its variable count and row count. Amber arrows marked ×2 run between consecutive tables, and notes explain that every row of a table returns twice in the next table and that the census grows as 2 to the power n.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: '⊕ is the parity connective',
      text: 'Keep one eye on ⊕ as the book progresses. Exclusive or is disagreement; parity is disagreement with the even/odd pair — an integer carries exactly one of the two verdicts, so the pair never agrees and never both fail. The fourth section prices exactly that fact on the four-row census as De Morgan\u2019s parity witness; the satisfiability census (p ⊕ q) ∧ (p ∨ q) lives on ⊕\u2019s two true rows; and in digital logic ⊕ is the XOR gate. Wherever the phrase \u201cone or the other, never both\u201d recurs in mathematics, ⊕ is its symbol.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the implication, read honestly                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Implication, Read Honestly' },
    {
      kind: 'para',
      text: 'The conditional is the connective that decides whether this book\u2019s proofs stand up, so it gets read honestly, on the census, starting from its one false row. Read p → q as a promise: IF the premise p is delivered, THEN the promise q is delivered. Now walk the four rows as four audits of that promise. Row (T, T): the premise was delivered and the promise kept — the conditional reads T. Row (T, F): the premise was delivered and the promise broken — the conditional reads F, and this is the ONLY row where it does. Rows (F, T) and (F, F): the premise never arrived, no promise was ever activated, nothing was broken — the conditional reads T at both. That is the entire truth condition, and the engine pins it: p → q is false ONLY at (T, F). One row out of four carries all the failure; every proof technique in lesson 1.4 will eventually kneel at this single cell, which is why Figure F2 rings it red and Figure F3 draws it as the leak.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The conditional (implication)',
      text: 'For propositions p (the premise, or antecedent) and q (the conclusion, or consequent), the conditional p → q is the proposition that is false exactly when p is T and q is F, and true at the other three rows of the census. Thus, p → q is false ONLY at (T, F): the premise kept while the promise is broken is the sole failure mode. The synonyms — \u201cp implies q\u201d, \u201cif p then q\u201d, \u201cp is sufficient for q\u201d, \u201cq is necessary for p\u201d — all name the one column that reads T, F, T, T from the top of the census.',
    },
    {
      kind: 'figure',
      caption: 'The implication as a promise, drawn as four lanes: each lane badges its census row, shows the premise box p, the arrow to the promise box q, and the computed verdict chip at the right — all four verdicts computed by the engine\u2019s own conditional function. Lane 2, the (T, F) row, is the red one: premise kept, promise broken, the lone leak. Lanes 3 and 4 are the vacuous rows — a failed premise activates no promise — and their verdicts read T. The footnote census T, F, T, T is the column to memorise.',
      svg: dm102F3(
        'The implication as a promise: four lanes for the four census rows, with the (T, F) lane\u2019s broken promise marked in red as the only false row',
        'Four horizontal lanes, each with a numbered badge and its (p, q) row tag, a green premise box, a teal arrow, a green promise box, a second arrow, and a verdict chip. Lane 1 (T, T) reads T with the note that premise and promise were both kept; lane 2 (T, F) is drawn in red reading F, the leak where the premise was kept but the promise broken; lanes 3 and 4, the rows (F, T) and (F, F), read T vacuously because the premise failed. Footnotes state that the conditional column reads T, F, T, T and is false only at (T, F), and preview the rewrite p → q ≡ ¬p ∨ q.',
      ),
    },
    {
      kind: 'para',
      text: 'The two bottom rows are where every beginner\u2019s intuition files a complaint, so price them with a witness instead of an apology. Take the room you are sitting in and consider the claim: every dragon in this room is gold. Is it true? Run the honest scan — for each occupant x of the room, check Dragon(x) → Gold(x) — and notice the scan\u2019s shape: there are no occupants, the check never fires, and no counterexample can ever be produced. A universal claim dies only by counterexample; with none available, the verdict stands: TRUE. This is vacuous truth — true because the premise never engages. The census prices it twice, F → T = T and F → F = T, which compresses into the working rule F → anything = T. And note what the rule does NOT say: it does not say the conclusion holds. \u201cEvery dragon in this room is gold\u201d claims nothing about any actual gold; it claims only that no dragon broke the rule. Vacuous truth is free truth, and free truth buys nothing — the empty room of Figure F4 stamps exactly this verdict.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Vacuous truth, priced twice',
      text: 'A conditional with a false premise is TRUE: F → anything = T. Thus, \u201cif 3 is even, then 3 is odd\u201d is a true proposition — the row (F, T): the premise failed and the promise about oddness never activated. And \u201cif 7 is even, then 9 is even\u201d is true too — the row (F, F): both atoms false, verdict T. What vacuous truth never licenses is cashing the conclusion: from a false premise the conditional promises nothing and delivers nothing. The empty-room witness of Figure F4 is this rule taken to the extreme — a scan with nothing to scan — and lesson 1.4 will meet the same pricing again when a universal claim runs over an empty domain.',
    },
    {
      kind: 'figure',
      caption: 'The empty room, drawn: the universal claim \u201cevery dragon in this room is gold\u201d — in symbols ∀x (Dragon(x) → Gold(x)) — is swept by the teal ∀ bracket, the scan machine lists its four steps and finds the room EMPTY with dragons found: 0, and the green stamp reads VERDICT: TRUE — vacuously. The two vacuous census rows (F, T) → T and (F, F) → T sit at the right as the engine\u2019s own computed pricing. One claim, no occupants, one true verdict — and the purple-dragon variant is true at the same price.',
      svg: dm102F4(
        'The vacuous-truth empty room: a universal claim over an empty room, with the scan finding no occupants and the verdict TRUE stamped',
        'A green-outlined room containing only the word EMPTY and the counter dragons found: 0, with a door at its base and a teal dashed sweep bracket above it. A green stamp reads VERDICT: TRUE — vacuously, and a scan machine panel on the right lists four steps: list the occupants (there are none), ask of each whether it is gold, note the question never fires, and conclude no counterexample exists. Chips show the two vacuous census rows (F, T) → T and (F, F) → T, and notes add that a false premise promises nothing and that the empty domain is lesson 1.4\u2019s ground.',
      ),
    },
    {
      kind: 'example',
      title: 'Worked scan: the four rows in the wild — even, odd, and the impossible rows',
      steps: [
        'Fix the atoms with real integers: let p be \u201cn is even\u201d and q be \u201cn is odd\u201d, and read the conditional \u201cif n is even, then n is odd\u201d.',
        'Take n = 4: p = T and q = F — the row (T, F), so the conditional is FALSE: the leak, witnessed by an actual integer.',
        'Take n = 3: p = F and q = T — the row (F, T), so the conditional is TRUE, vacuously: the premise never engaged.',
        'Now hunt the other two rows: (T, T) would need an integer both even and odd — impossible; (F, F) would need one that is neither — also impossible.',
        'Hence every integer lands on exactly one of the two mixed rows: evens sit at (T, F) making the conditional false, odds sit at (F, T) making it vacuously true — and the two matching rows of the census stay permanently vacant. That is the parity witness at work, three sections before De Morgan formalises it.',
      ],
      answer: 'n = 4 → F (the row (T, F)); n = 3 → T (the row (F, T)); the rows (T, T) and (F, F) never occur for an integer — every integer is exactly one of even, odd.',
    },
    {
      kind: 'para',
      text: 'The conditional comes with a family, and the family must be named now — named only, because putting the names to proof work is lesson 1.4\u2019s ground, cross-referenced here by number so nothing is stolen from it. Given the conditional p → q: its converse is q → p, premise and conclusion swapped; its inverse is ¬p → ¬q, both atoms negated with the order kept; its contrapositive is ¬q → ¬p, both negated and the order swapped too. The census prices the family sharply: the original p → q and its contrapositive ¬q → ¬p agree on all four rows — they are equivalent — while the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T), the same pair of rows where ⊕ keeps its true values. The anatomy table fixes the names and the fingerprints; the exploitation — proof by contrapositive, proof by contradiction, the converse trap — is 1.4\u2019s to teach. What this section owns is only the warning the census has already earned: a conditional does not hand over its converse. \u201cEvery integer divisible by 4 is even\u201d is true; its converse \u201cevery even integer is divisible by 4\u201d dies at n = 6 — one witness, and the swap is refused.',
    },
    {
      kind: 'table',
      caption: 'The anatomy of the conditional — the family named, the fingerprints priced; the proof techniques belong to lesson 1.4.',
      head: ['name', 'form', 'fingerprint on the census'],
      rows: [
        ['the original', 'p → q', 'F only at (T, F) — the lone leak'],
        ['the converse', 'q → p', 'F only at (F, T) — the mirror leak; disagrees with the original at exactly the mixed rows'],
        ['the inverse', '¬p → ¬q', 'agrees with the converse on all four rows'],
        ['the contrapositive', '¬q → ¬p', 'agrees with the original on all four rows — the equivalence 1.4 exploits'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The disjunctive rewrite, verified row by row',
      statement: 'Claim: p → q ≡ ¬p ∨ q — the two columns agree on all four rows of the census, and both are false only at (T, F).',
      steps: [
        {
          label: 'Row (T, T)',
          formula: '(T \\to T) = T, \\qquad (\\lnot T \\lor T) = (F \\lor T) = T',
          explanation: 'the premise kept and the promise kept — the left side reads T; on the right the failed premise ¬p = F is rescued by the kept promise q = T. Agreement.',
        },
        {
          label: 'Row (T, F)',
          formula: '(T \\to F) = F, \\qquad (\\lnot T \\lor F) = (F \\lor F) = F',
          explanation: 'the leak — premise kept, promise broken; the right side has nothing to rescue it: ¬p = F and q = F. The shared lone F.',
        },
        {
          label: 'Row (F, T)',
          formula: '(F \\to T) = T, \\qquad (\\lnot F \\lor T) = (T \\lor T) = T',
          explanation: 'vacuously true on the left; on the right the negated premise ¬p = T carries the row on its own. Agreement.',
        },
        {
          label: 'Row (F, F)',
          formula: '(F \\to F) = T, \\qquad (\\lnot F \\lor F) = (T \\lor F) = T',
          explanation: 'vacuously true again; the right side is carried by ¬p = T. Agreement — the census closes with four matches in four rows.',
        },
      ],
      result: 'Four rows, four agreements: p → q and ¬p ∨ q are true together and false together at every row — the working meaning of ≡. Both are false only at (T, F), the leak. Equation (1.2) carries the law, the L3 exercise re-runs it on the figure, and the negation ¬(p → q) ≡ p ∧ ¬q is the leak spelled out as a conjunction.',
    },
    {
      kind: 'equation',
      latex: 'p \\to q \\;\\equiv\\; \\lnot p \\lor q \\tag{1.2}',
      note: 'The disjunctive rewrite, Equation (1.2): read every conditional as \u201cthe premise fails or the promise holds\u201d. Verified row by row on all four rows — both columns false only at (T, F) — and the engine\u2019s own conditional function is literally this formula: dm102Imp(p, q) computes ¬p ∨ q.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The converse trap — affirming the consequent',
      text: 'The classic slip, priced once: cashing p → q and then claiming q → p. The census forbids the exchange — the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T). Witness the pair just run: \u201cevery integer divisible by 4 is even\u201d is true, while its converse \u201cevery even integer is divisible by 4\u201d dies at n = 6. In the exam register this slip is called affirming the consequent, and it is the most-trapped single move in GATE logic items. Keep the anatomy table open until 1.4 takes the family to work.',
    },

    /* -------------------------------------------------------------- */
    /* 4. tautology, contradiction, satisfaction                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Tautology, Contradiction, Satisfaction' },
    {
      kind: 'para',
      text: 'A formula\u2019s census entitles it to a verdict about the WHOLE column, not about any single row, and the verdicts come in three classes. A tautology is true at every row — the fingerprint is all T. A contradiction is false at every row — all F. A satisfiable formula is true at at least one row — some T somewhere, the class that contains the tautologies as its extreme case. The classes carve the field completely: every formula is either satisfiable or a contradiction, and the contradictions are exactly the complements of the satisfiable ones. A formula true at some rows and false at others — both verdicts occurring — is called contingent: satisfiable and falsifiable at once, the ordinary citizen of the census. The classification is decidable by brute force for any formula on finitely many variables: build the table, run every row, read the column — the honest-loop spirit of the whole discrete viewpoint, applied to sentences.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Tautology, contradiction, satisfiability',
      text: 'A compound proposition is a TAUTOLOGY when its truth table reads T at every row of the census; a CONTRADICTION when it reads F at every row; and SATISFIABLE when it reads T at at least one row. Thus, p ∨ ¬p is a tautology and p ∧ ¬p is a contradiction; every formula is satisfiable or a contradiction, never both; and a formula with both T and F in its column — true at some rows, false at others — is contingent.',
    },
    {
      kind: 'table',
      caption: 'The three verdict classes, each with its engine-pinned witness on the four-row census.',
      head: ['class', 'column census', 'witness'],
      rows: [
        ['tautology', 'T at all 4 rows', 'p ∨ ¬p — true at every row, the excluded middle in working costume'],
        ['contradiction', 'F at all 4 rows', 'p ∧ ¬p — the demand that p be both true and false; no row can pay it'],
        ['satisfiable, contingent', 'both values occur', '(p ⊕ q) ∧ (p ∨ q) — T at exactly 2 rows, the mixed rows (T, F) and (F, T)'],
        ['satisfiable, leaning', 'T at exactly 1 row', 'p ∧ q — true only where both atoms hold, at (T, T)'],
      ],
    },
    {
      kind: 'example',
      title: 'Worked classification: the three verdicts on one census',
      steps: [
        'Run p ∨ ¬p first: at the rows where p = T, the column reads T ∨ F = T; where p = F, it reads F ∨ T = T — all four rows T, on the (p, q) census just as on the one-variable table: tautology.',
        'Run p ∧ ¬p: where p = T it reads T ∧ F = F; where p = F it reads F ∧ T = F — all four rows F: contradiction.',
        'Run (p ⊕ q) ∧ (p ∨ q): at (T, F), ⊕ reads T and ∨ reads T, so the conjunction reads T; at (F, T) the same T ∧ T = T; at (T, T) and (F, F), ⊕ reads F and the conjunction dies — T at exactly 2 rows.',
        'Read the verdicts: one tautology, one contradiction, one formula true at exactly 2 rows — satisfiable and contingent, both falsifiable rows present.',
      ],
      answer: 'p ∨ ¬p — tautology, T at all four rows; p ∧ ¬p — contradiction, F at all four rows; (p ⊕ q) ∧ (p ∨ q) — satisfiable and contingent, T at exactly the 2 mixed rows.',
    },
    {
      kind: 'para',
      text: 'The satisfiability census deserves one more slow read, because it is the engine\u2019s own pinned witness and the shape the exam register loves. (p ⊕ q) ∧ (p ∨ q) says: the atoms disagree, and at least one of them holds. Walk the four rows. (T, F): ⊕ is T, ∨ is T, conjunction T. (F, T): the same, T. (T, T): ⊕ refuses the agreement, F — the conjunction dies. (F, F): ∨ refuses the double failure, F — the conjunction dies again. So the formula is true at exactly 2 rows, and those two rows are precisely ⊕\u2019s own true rows: wherever ⊕ is T, the ∨ clause is already T, so the conjunction inherits the disagreement pattern unchanged. The formula is ⊕ in a costume — a redundant costume, and the census sees through it. Satisfiable, falsifiable, contingent: two true rows and two false rows, the honest middle of the field.',
    },
    {
      kind: 'para',
      text: 'The last law of the section is the one that moves negation through compounds, and it is verified here twice — on the table and on the integers. De Morgan\u2019s laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q, and dually ¬(p ∨ q) ≡ ¬p ∧ ¬q. Negation passes through ∧ by flipping it to ∨; through ∨ by flipping it to ∧. The table verification runs both sides over the census: ¬(p ∧ q) reads F, T, T, T — false only at (T, T), the one row where the conjunction holds; ¬p ∨ ¬q reads F, T, T, T as well — false only where both negations fail, which is again (T, T). The integer verification is the parity witness: let E mean \u201cx is even\u201d and O mean \u201cx is odd\u201d. An integer cannot be both even and odd, so E ∧ O is false for every integer, and ¬(E ∧ O) holds of every integer; and since every integer fails to be even or fails to be odd — exactly one of the two holds — ¬E ∨ ¬O holds of every integer too. Both sides true along the entire number line: De Morgan verified on the integers, not merely on the table. Figure F5 draws the two grids with identical shadings.',
    },
    {
      kind: 'derivation',
      title: 'De Morgan verified twice: the census and the integers',
      statement: 'Claim: ¬(p ∧ q) ≡ ¬p ∨ ¬q — the two columns agree on all four rows of the census, and both sides hold of every integer for the parity pair E (even), O (odd).',
      steps: [
        {
          label: 'Run the left side',
          formula: '\\lnot (p \\land q): \\; F,\\; T,\\; T,\\; T',
          explanation: 'the negation of the conjunction is false only at (T, T) — the one row where both atoms hold — and true on the other three rows.',
        },
        {
          label: 'Run the right side',
          formula: '\\lnot p \\lor \\lnot q: \\; F,\\; T,\\; T,\\; T',
          explanation: 'the disjunction of the negations is false only where both negations fail — again (T, T), where p and q are both T — and true on the other three rows.',
        },
        {
          label: 'Compare, then dualise',
          formula: '\\lnot (p \\land q) \\equiv \\lnot p \\lor \\lnot q, \\qquad \\lnot (p \\lor q) \\equiv \\lnot p \\land \\lnot q',
          explanation: 'identical columns on all four rows; the dual law checks the same way, both sides false only at (F, F). Negation flips ∧ into ∨ and ∨ into ∧ as it passes through.',
        },
        {
          label: 'The parity witness',
          formula: '\\lnot (E \\land O) \\equiv \\lnot E \\lor \\lnot O',
          explanation: 'no integer is both even and odd, so E ∧ O never holds and the left side holds of every integer; and every integer fails to be even or fails to be odd, so the right side holds of every integer too. The law is witnessed by the whole number line, with 6 and 7 as sample witnesses — 6 fails O, 7 fails E.',
        },
      ],
      result: 'Negation passes through ∧ by flipping it to ∨, and through ∨ by flipping it to ∧ — De Morgan\u2019s laws, verified on all four rows and witnessed on the integers by parity. Figure F5 draws the two grids; the fifth section grows these laws into the quantifier negation laws.',
    },
    {
      kind: 'equation',
      latex: '\\lnot (p \\land q) \\equiv \\lnot p \\lor \\lnot q, \\qquad \\lnot (p \\lor q) \\equiv \\lnot p \\land \\lnot q \\tag{1.3}',
      note: 'De Morgan\u2019s laws, Equation (1.3) — verified row by row on the census and witnessed on the integers by the parity pair: an integer cannot be both even and odd, so ¬(E ∧ O) ≡ ¬E ∨ ¬O holds of every integer. The negation of the satisfiability witness is a one-line drill: ¬((p ⊕ q) ∧ (p ∨ q)) ≡ ¬(p ⊕ q) ∨ ¬(p ∨ q).',
    },
    {
      kind: 'figure',
      caption: 'De Morgan, drawn as two panels: the left grid shades the cells where ¬(E ∧ O) reads T, the right grid shades the cells where ¬E ∨ ¬O reads T — every cell computed by the engine\u2019s own functions, and the two shadings are the same three cells, the top-left (E and O both true) left white on both sides and crossed out in red because no integer ever lands there — an integer cannot be both even and odd. The big ≡ between the panels is the law, witnessed on the whole number line.',
      svg: dm102F5(
        'De Morgan drawn: two 2-by-2 grids over the even/odd pair, one for the negation of the conjunction and one for the disjunction of the negations, with identical shaded regions',
        'Two labelled 2-by-2 grids with rows E = T and E = F and columns O = T and O = F. In each grid the three cells where the displayed formula is true are shaded green with T, and the top-left cell, where both E and O hold, is white with F, crossed out in red and labelled no integer here. A large equivalence sign stands between the grids with the caption same shading, cell by cell, and notes state that both formulas are true at 3 of the 4 cells and hold of every integer.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. quantifiers over finite domains                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Quantifiers over Finite Domains' },
    {
      kind: 'para',
      text: 'The first section refused the open sentence \u201cx + 1 = 5\u201d for owning no verdict, and promised that binding was coming. Here it is. An open sentence P(x) becomes a proposition the moment the variable x is bound over a domain — and the two binders of the working toolkit are the universal quantifier ∀ (\u201cfor all\u201d) and the existential quantifier ∃ (\u201cthere exists\u201d). Over a FINITE domain — the only kind this book\u2019s ground floor admits — both quantifiers are honest loops: ∀x P(x) sweeps every element of the domain and asks whether P holds of it; ∃x P(x) sweeps until it finds one element where P holds. Nothing subtler hides inside the symbols at this level: the loop is the meaning. That honesty is the fold\u2019s other face — over infinite domains the loop never halts, and the careful semantics of that case belongs to the Mathematical Logic book; over the finite sets of discrete mathematics, the algorithm below IS the definition.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The universal and the existential quantifier',
      text: 'The UNIVERSAL quantifier ∀ binds the variable of an open sentence P(x) over a domain D: ∀x P(x) is the proposition that is TRUE when P(d) holds for every element d of D, and FALSE when some element fails. The EXISTENTIAL quantifier ∃: ∃x P(x) is TRUE when P(d) holds for at least one element d of D, and FALSE when none does. Thus, over D = {1, 2, 3, 4, 5, 6}, ∀x (x > 0) is TRUE — every element is positive — while ∃x (x = 9) is FALSE — no element is 9. An element d with P(d) true is a WITNESS for the ∃; an element with P(d) false is a COUNTEREXAMPLE that kills the ∀.',
    },
    {
      kind: 'algorithm',
      title: 'The quantifier scan — ∀ and ∃ as honest loops',
      lines: [
        { code: 'input: a finite domain D and a property P(x)', note: 'D is a list you can finish — the discrete ground of 1.1; the property is an open sentence, not yet a proposition' },
        { code: 'FOR-ALL(D, P):                       -- the universal sweep', note: 'the working meaning of ∀' },
        { code: '  verdict <- TRUE', note: '∀ starts optimistic: it claims every element passes, and waits to be contradicted' },
        { code: '  for each x in D, in order:', note: 'the sweep — every element gets asked, none skipped' },
        { code: '    if P(x) is FALSE: verdict <- FALSE; report the witness x; stop', note: 'one failure decides everything — on D = {1, 2, 3, 4, 5, 6}, x = 1 kills ∀x (x > 2) at once' },
        { code: '  return verdict', note: 'a full sweep with no failure returns TRUE — as with ∀x (x > 0)' },
        { code: 'EXISTS(D, P):                       -- the existential sweep', note: 'the working meaning of ∃' },
        { code: '  verdict <- FALSE', note: '∃ starts pessimistic: it claims nothing until a witness appears' },
        { code: '  for each x in D, in order:', note: 'the spotlight sweep' },
        { code: '    if P(x) is TRUE: verdict <- TRUE; report the witness x; stop', note: 'one success decides everything — x = 4 proves ∃x (x = 4) at once' },
        { code: '  return verdict', note: 'a full sweep with no success returns FALSE — as with ∃x (x = 9)' },
      ],
      note: 'Both loops halt because D is finite — the honest-loop reading is exactly what makes the quantifiers computable over discrete domains. Over an infinite domain the sweep never finishes, and there the working reading gives way to the formal theory of the Mathematical Logic book, on the far side of this lesson\u2019s fold.',
    },
    {
      kind: 'figure',
      caption: 'The quantifier scan, drawn on the pinned domain D = {1, 2, 3, 4, 5, 6}: the green number line carries the six elements, the teal ∀ bars sweep above it — the x > 0 sweep passing T at all six dots for TRUE, the x > 2 sweep struck red at the first dot, where x = 1 fails as the witness — and the orange ∃ spotlights work below: the beam on x = 4 certifying ∃x (x = 4) TRUE, and the dashed search for a 9 finding nothing, ∃x (x = 9) FALSE. Every verdict chip is computed from D by the engine\u2019s own every and some loops.',
      svg: dm102F6(
        'The quantifier scan on the domain 1 to 6: two universal sweep bars — one clean and one failing at x = 1 — above a green number line, and two existential spotlights below, one finding x = 4 and one finding no 9',
        'A green horizontal number line carries six labelled dots 1 through 6. Above it, two teal sweep bars: the first, for the claim that every x is greater than 0, shows a green T over each dot and a TRUE verdict; the second, for every x greater than 2, shows a red F over the first dot with a red ring and the label x = 1 fails — the witness, and a FALSE verdict. Below the line, an orange spotlight cone on dot 4 with the label that the beam finds the witness x = 4 and a TRUE verdict, and a dashed orange sweep finding nothing for x = 9 with a FALSE verdict. Notes summarise that one failure flips a universal and one witness proves an existential.',
      ),
    },
    {
      kind: 'para',
      text: 'Now run the scan on the pinned domain — six elements, six honest loops\u2019 worth of ground. The universal pair first. ∀x (x > 0): sweep every element of D = {1, 2, 3, 4, 5, 6} — every one is positive — the clean sweep returns TRUE. ∀x (x > 2): the sweep meets 1 first, 1 > 2 is F, the verdict flips at the very first element — FALSE, with x = 1 the witness, the counterexample that kills the claim in one step. The existential pair next. ∃x (x = 4): the spotlight finds 4 immediately — TRUE, witness x = 4. ∃x (x = 9): the beam sweeps the whole domain and finds nothing — FALSE; an existential dies only when every element has been checked and none qualifies, which is why negating an ∃ demands a ∀. That asymmetry is not an accident of these examples; it is the shape of the negation laws below. Figure F6 draws all four scans, and the table collects the six pinned verdicts.',
    },
    {
      kind: 'table',
      caption: 'The pinned scan on D = {1, 2, 3, 4, 5, 6} — six statements, six verdicts, three witnesses; every row engine-computed.',
      head: ['statement on D', 'verdict', 'witness / reason'],
      rows: [
        ['∀x (x > 0)', 'TRUE', 'every element 1, 2, 3, 4, 5, 6 is positive — the clean sweep'],
        ['∀x (x > 2)', 'FALSE', 'x = 1 fails: 1 > 2 is F — the one-step counterexample'],
        ['¬∀x (x > 2)', 'TRUE', 'the negation of a FALSE claim — one flip'],
        ['∃x (x ≤ 2)', 'TRUE', 'x = 1 witnesses 1 ≤ 2 (x = 2 also qualifies)'],
        ['∃x (x = 4)', 'TRUE', 'x = 4 — the pinned existential witness'],
        ['∃x (x = 9)', 'FALSE', 'no element of D equals 9 — the empty search'],
      ],
    },
    {
      kind: 'para',
      text: 'The negation laws are De Morgan grown to binding strength. To deny that every x passes is to assert that some x fails: ¬∀x P(x) ≡ ∃x ¬P(x). Dually, to deny that some x passes is to assert that every x fails: ¬∃x P(x) ≡ ∀x ¬P(x). The scan prices the first law on real numbers: ¬∀x (x > 2) ≡ ∃x (x ≤ 2) — the left side is TRUE because the ∀ failed, and the right side is TRUE because x = 1 satisfies 1 ≤ 2; the same integer does both jobs, dying as the counterexample and standing as the witness. The working habit the laws buy: when a quantified claim must be negated, trade the quantifier and negate the property — never try to negate the loop itself. The derivation below prices the trade; Equation (1.4) states the pair.',
    },
    {
      kind: 'derivation',
      title: 'The negation law, priced on the scan',
      statement: 'Claim: ¬∀x (x > 2) ≡ ∃x (x ≤ 2) on D = {1, 2, 3, 4, 5, 6} — and the trade is general.',
      steps: [
        {
          label: 'Price the ∀',
          formula: '\\forall x\\,(x > 2): \\; \\text{FALSE, witnessed by } x = 1',
          explanation: 'the universal sweep dies at its first element: 1 > 2 fails, so the claim that every element exceeds 2 is FALSE.',
        },
        {
          label: 'Negate',
          formula: '\\lnot \\forall x\\,(x > 2): \\; \\text{TRUE}',
          explanation: 'the negation of a FALSE claim is TRUE — the left side of the law holds on this domain.',
        },
        {
          label: 'Price the ∃',
          formula: '\\exists x\\,(x \\le 2): \\; \\text{TRUE, witnessed by } x = 1',
          explanation: 'the existential spotlight finds 1 immediately, since 1 ≤ 2 holds — the right side holds too, on the same element.',
        },
        {
          label: 'Name the trade',
          formula: '\\lnot \\forall x\\, P(x) \\;\\equiv\\; \\exists x\\, \\lnot P(x)',
          explanation: 'to deny \u201cevery x passes\u201d is to assert \u201csome x fails\u201d: the failed element IS the witness — one integer, two jobs. Dually, ¬∃x P(x) ≡ ∀x ¬P(x): to deny \u201csome x passes\u201d is to assert \u201cevery x fails\u201d.',
        },
      ],
      result: 'The equivalence holds on the scan, and the argument never used anything about the property beyond its shape: the negation laws, Equation (1.4), are De Morgan\u2019s laws grown from connectives to binders. The witness-hunting craft they license is named forward to lesson 1.4, where it becomes the contradiction technique.',
    },
    {
      kind: 'equation',
      latex: '\\lnot \\forall x\\, P(x) \\equiv \\exists x\\, \\lnot P(x), \\qquad \\lnot \\exists x\\, P(x) \\equiv \\forall x\\, \\lnot P(x) \\tag{1.4}',
      note: 'The quantifier negation laws, Equation (1.4): the quantifier flips and the property negates — priced on D = {1, 2, 3, 4, 5, 6}, where x = 1 kills ∀x (x > 2) and proves ∃x (x ≤ 2) at once. De Morgan\u2019s pair (1.3) is the connective-level shadow of these same laws.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The counterexample craft',
      text: 'The witness economy, learned once and spent forever: a ∀ claim dies to ONE counterexample — x = 1 alone kills ∀x (x > 2) on D — and an ∃ claim lives from ONE witness — x = 4 alone proves ∃x (x = 4). Never audit the whole domain when one element settles the verdict: hunt the witness, name it, stop. Lesson 1.4 turns this craft into proof techniques — the contrapositive rewrite and the contradiction hunt both live on witness-hunting — and the exam register pays for it on every paper.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the toolkit at work                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Toolkit at Work' },
    {
      kind: 'para',
      text: 'The toolkit\u2019s payoff is that definitions stop being prose. Take the oldest pair in the number-theory wing of this book. \u201cn is even\u201d means: some integer k has n = 2k — in symbols ∃k (n = 2k). \u201cn is odd\u201d means: some integer k has n = 2k + 1 — ∃k (n = 2k + 1). Both definitions are existential claims, and the witness economy applies immediately: to certify that 6 is even you PRODUCE the witness k = 3, since 6 = 2 · 3; to certify that 7 is odd you produce k = 3 again, since 7 = 2 · 3 + 1. No witness, no certification — the working meaning of ∃, carried from the table into the arithmetic. Equation (1.5) states the pair, and the example below does the more instructive job: it negates one.',
    },
    {
      kind: 'equation',
      latex: '\\text{even: } \\exists k\\,(n = 2k), \\qquad \\text{odd: } \\exists k\\,(n = 2k + 1) \\tag{1.5}',
      note: 'The parity definitions, Equation (1.5) — the shape every working definition takes: a quantifier, a variable, an equation. Reading definitions this way is the habit the whole discrete book runs on; and the parity pair is the same E/O pair that witnessed De Morgan in the fourth section.',
    },
    {
      kind: 'example',
      title: 'Worked negation: what \u201cn is not even\u201d forces',
      steps: [
        'Write the claim symbolically: \u201cn is even\u201d is ∃k (n = 2k) — an existential with a witness to produce.',
        'Negate it: ¬∃k (n = 2k).',
        'Apply the negation law, ¬∃ = ∀¬: the negation is ∀k (n ≠ 2k) — NO integer doubles to n, and now the burden is universal: every k must fail.',
        'Recognise the verdict: n is odd — failing to be even means being odd, the parity law the fourth section witnessed as De Morgan\u2019s ¬(E ∧ O) ≡ ¬E ∨ ¬O read along the number line.',
        'Check on n = 7: the evens 2, 4, 6, 8, 10 all miss 7, and k = 3 witnesses the odd side, 7 = 2 · 3 + 1 — the negation delivered exactly the odd definition.',
      ],
      answer: '¬∃k (n = 2k) ≡ ∀k (n ≠ 2k) — \u201cnot even\u201d forces \u201codd\u201d; at n = 7 every k fails to double to 7, and k = 3 witnesses 7 = 2 · 3 + 1.',
    },
    {
      kind: 'para',
      text: 'How many connectives COULD there be? The toolkit taught six, but the census question is sharper: how many truth functions exist at each arity — and the answer is computed, not decreed. A unary truth function consumes one variable, so its table has 2 rows, and each row\u2019s output is a free choice between T and F: 2 × 2 = 4 unary connectives in all — negation ¬, the identity that outputs its input, always-T and always-F. A binary truth function consumes two variables, so its table has the 4 census rows, and again each output row is free: $2^{2^{2}} = 16$ binary connectives — sixteen, and Figure F7 draws every one of them, indexed 0 to 15 by the output column read from the top row down. The counting argument is the whole proof, and it is the same doubling 1.1 pinned on its way to 1024: four free binary choices give 2 · 2 · 2 · 2 = 16. Three variables would give 8 rows and 2⁸ = 256 three-place truth functions — the census generalises, with n variables giving $2^{2^{n}}$ n-ary connectives — but the working register lives at the first two rungs, where the five named columns sit at their indices: ∧ at 8, ∨ at 14, ⊕ at 6, → at 13, ↔ at 9, alongside the constants ⊤ and ⊥, the projections p and q, their negations ¬p and ¬q, NAND, NOR, and the two one-way conjunctions ¬p ∧ q and p ∧ ¬q.',
    },
    {
      kind: 'table',
      caption: 'The connective census — computed, not decreed: arity fixes the table height, and each row of output is a free binary choice.',
      head: ['arity', 'rows in the table', 'census of truth functions'],
      rows: [
        ['1 variable (p)', '2 rows', '4 unary connectives: ¬, the identity, always-T, always-F'],
        ['2 variables (p, q)', '4 rows', '16 binary connectives — all sixteen drawn and indexed in Figure F7'],
        ['3 variables (p, q, r)', '8 rows', '256 — the census doubles again at the next rung, and so on without end'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The connective census, drawn in full: all 16 binary truth functions as a 4-by-4 panel of output columns, each mini-column showing its four computed T/F outputs with its index k = 0 to 15 — the index, read in binary from the top row down, IS the output column, so k = 8 reads 1000, the ∧ column, and k = 14 reads 1110, the ∨ column. The five connectives this lesson names — ∧ at 8, ∨ at 14, ⊕ at 6, → at 13, ↔ at 9 — are ringed in teal and tagged in amber; the footnote prices the unary census at 4.',
      svg: dm102F7(
        'The connective census: all sixteen binary truth functions as a four-by-four panel of output columns indexed 0 to 15, with the five lesson connectives ringed',
        'Sixteen mini truth columns arranged four by four, each showing its four computed output values T or F in green and red chips, headed by an index from k = 0 to k = 15 and tagged below by its symbol or role — for example never-true, NOR, not-p, exclusive or, NAND, AND, if-and-only-if, implies, OR and always-true. The columns for AND at index 8, OR at 14, exclusive or at 6, implication at 13 and the biconditional at 9 are ringed in teal with amber tags. Notes explain that each index read in binary from the top row is the output column, and that one variable gives only 4 unary connectives.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam register — GATE CS and the logic items',
      text: 'Logic is a standing fixture of the GATE CS paper and of university entrance alike. Count on four drills, all owned by this lesson: truth-table classification (which option is a tautology, which is satisfiable), the anatomy of the implication and its lone false row, De Morgan rewires, and quantifier negation over small domains. The pocket rules that win the marks: run the four-row census rather than trusting intuition; the leak is only at (T, F); ⊕ is disagreement, ↔ is agreement, each true at exactly 2 rows; and trade ∀ for ∃ under negation with the property flipped. The L4 and L5 exercise sets below are written in exactly that register — exam-style, drilled honestly, never sold as past-paper quotes.',
    },
    {
      kind: 'para',
      text: 'The toolkit is assembled; the rest of the chapter is employment. Lesson 1.3 puts it to work on sets, functions and sequences: the set operations meet De Morgan again, the function properties — one-to-one, onto — are read through ∀ and ∃, and the inclusion–exclusion censuses are priced with the same ∧ and ∨. Lesson 1.4 returns to the implication with the proof techniques — contrapositive and contradiction — that this lesson only pointed at: the anatomy is named here, the exploitation is 1.4\u2019s. And the fold holds to the last line: the formal theory — derivations, soundness, completeness, the semantics of quantifiers over infinite domains — stays in the Mathematical Logic book, referenced by name and never taught here. On this side of the fold the symbols remain instruments, run on finite censuses, and every claim the discrete book will ever make stands on the working kit this lesson assembled.',
    },


    /* -------------------------------------------------------------- */
    /* quiz (key [2, 0, 4, 1, 2] — PINNED, exact 20412)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'How many rows does the truth table of a formula with three propositional variables p, q, r carry?',
          options: [
            '3 — one per variable',
            '6 — each variable contributes two assignments to a shared pool',
            '8 — each of the three variables independently takes T or F, and 2 × 2 × 2 = 8',
            '9 — the three variables pair into three ordered pairs, each read two ways',
            '16 — the census of binary connectives doubles it once more',
          ],
          answer: 2,
          explain: 'The row census is a product census: each variable independently takes two truth values, so three variables give $2 \times 2 \times 2 = 8$ rows — option (c), the doubling ladder of Figure F3. Option (a) counts the variables, not the assignments. Option (b) would need the rows to be shared across variables, but assignments are independent — that independence is exactly the multiplication principle at work. Option (d) invents a pairing census that the ladder contradicts: the ladder doubles with each new variable, 2 → 4 → 8, never adding. Option (e) confuses two different censuses: the 16 counts the binary CONNECTIVES (the output columns), while the rows count the INPUT assignments — Figure F7 keeps the two apart.',
        },
        {
          q: 'The implication p → q is FALSE at exactly one of the four rows. Which?',
          options: [
            '(T, F) — the promise was made and then broken: the one leak in the valve',

            '(F, F) — nothing was promised and nothing happened, so the promise broke',
            '(F, T) — the antecedent failed, which voids the promise against the conclusion',
            '(T, T) — a true promise with a true conclusion is somehow void',
            'it is false at two rows, the disagreement rows (T, F) and (F, T)',
          ],
          answer: 0,
          explain: 'The implication is a promise: only a MADE promise that is BROKEN is false — the row (T, F), where p holds and q fails, is the one leak — option (a), the red lane of the monolith table. Option (e) is the strongest possible row: promise made, promise kept. Options (b) and (c) are the vacuous rows — no promise was made (p is false), so the implication is TRUE there, however unnatural it first feels; that is the empty-room honesty priced in section 3. Option (e) hands the implication the XOR census — ⊕ is true at exactly the two disagreement rows, but that is the WRONG connective; disagreement is ⊕\u2019s job, and p → q fails only at one row.',
        },
        {
          q: 'Which formula is a TAUTOLOGY — true on all rows of its table?',
          options: [
            'p ∧ ¬p — a variable and its negation',
            'p → q — the promise',

            'p ⊕ q — disagreement',
            'p ↔ q — agreement',
            'p ∨ ¬p — the excluded middle',
          ],
          answer: 4,
          explain: 'A tautology holds on EVERY row. p ∨ ¬p holds whether p is true or false — the law of the excluded middle, option (e), the classic tautology. Option (b) is its mirror, the contradiction p ∧ ¬p: false on every row. Options (c) and (d) are the two 2-row witnesses: ⊕ true at exactly the disagreement rows, ↔ at exactly the agreement rows — satisfiable, never tautological. Option (e) fails at (T, F), as the previous question just established. The verdict classes: tautology (all rows), contradiction (no rows), satisfiable (some rows) — only (b) clears the all-rows bar.',
        },
        {
          q: 'On the domain D = {1, 2, 3, 4, 5, 6}, the statement ∀x D(x > 2) is FALSE. Which single fact is the cleanest refutation?',
          options: [
            'the witness x = 6: 6 > 2 is true, which somehow disqualifies the claim',

            'the witness x = 1: 1 > 2 is false, so the universal claim already leaks',
            'no refutation exists: all six elements of D exceed 2',
            'the claim is not false but meaningless, because D is a set, not a proposition',
            'the refutation needs two witnesses, x = 1 and x = 2, because a universal needs two failures',
          ],
          answer: 1,
          explain: 'A universal claim falls to ONE counterexample: x = 1 sits in D with 1 > 2 false, so ∀x D(x > 2) is false — option (b), the leftmost dot of the scan figure. One failed instance is the whole refutation; that economy is the point of the craft. Option (a) reads a positive instance as damaging — it confirms rather than refutes. Option (c) is simply wrong about the arithmetic: 1 and 2 do not exceed 2. Option (d) mistakes the domain for a proposition — the QUANTIFIED statement is the proposition, and D is just its universe. Option (e) inflates the requirement: negation trades ONE failing witness (∃x with the property false) — never two — as the law ¬∀x P(x) = ∃x ¬P(x) states.',
        },
        {
          q: 'De Morgan\u2019s law rewrites ¬(p ∧ q). Which option is the equivalent formula?',
          options: [
            '¬p ∧ ¬q — flip each and keep the AND',
            'p ∨ q — drop the negation and hope',
            '¬p ∨ ¬q — flip each and trade the AND for an OR',

            '¬p ↔ ¬q — agreement of the negations',
            '¬(p ∨ q) — the negation migrates inside untouched',
          ],
          answer: 2,
          explain: 'De Morgan: the negation of an AND is the OR of the negations — ¬(p ∧ q) ≡ ¬p ∨ ¬q, option (e), the two-panel figure\u2019s lesson: the NOT-AND region is exactly the union of the NOT-p cells with the NOT-q cells. Option (e) keeps the AND — the classic misremembering; ¬p ∧ ¬q is the negation of p ∨ q, the OTHER panel of the pair. Option (b) drops the negation entirely, leaving a formula false at (F, F) where ¬(p ∧ q) is true. Option (c) migrates the negation without flipping the connective — the error the law exists to prevent. Option (d) imports the biconditional, which shares two rows with the truth but disagrees at (T, F) and (F, T). The parity witness ran the same law in prose: no integer is both even and odd — so each integer is non-even OR non-odd.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Tables, Leaks, Quantifiers',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Classify each sentence as a proposition or not: (i) "5 is prime"; (ii) "Is 5 prime?"; (iii) "x + 1 = 4"; (iv) "Shut the door"; (v) "3 + 4 = 8".',
            solution: [
              'Run the sorter: a proposition must be declarative and carry a definite truth value.',
              'Take (i): "5 is prime" is declarative and TRUE — a proposition.',
              'Take (ii): a question has no truth value — not a proposition.',
              'Take (iii): with x free the sentence is open — not a proposition until x is pinned.',
              'Take (iv): a command has no truth value — not a proposition.',
              'Take (v): "3 + 4 = 8" is declarative and FALSE — still a proposition; truth is required, not politeness.',
            ],
            answer: '(i) proposition (true); (ii) not; (iii) not, x is free; (iv) not; (v) proposition (false).',
          },
          {
            q: 'Write the full truth table column for p → q and mark the leak.',
            solution: [
              'Recall the promise reading: false only when the promise is made and broken.',
              'Row (T, T): promise made, promise kept — T.',
              'Row (T, F): promise made, promise broken — F, THE LEAK.',
              'Row (F, T) and row (F, F): no promise on the table — vacuously T.',
            ],
            answer: 'p → q reads T, F, T, T down the four rows — false at (T, F) alone.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Show by a four-row table that ¬(p ∨ q) and ¬p ∧ ¬q are equivalent.',
            solution: [
              'Build both columns on the census rows (T, T), (T, F), (F, T), (F, F).',
              'Take (T, T): p ∨ q is T, so ¬(p ∨ q) is F; ¬p ∧ ¬q needs both negations true, but p is T — F.',
              'Take (T, F): p ∨ q is T, negation F; ¬p is F — so ¬p ∧ ¬q is F.',
              'Take (F, T): likewise F and F.',
              'Take (F, F): p ∨ q is F, so ¬(p ∨ q) is T; ¬p is T and ¬q is T — the AND is T.',
              'Hence both columns read F, F, F, T — identical on all four rows, which is the definition of equivalence.',
            ],
            answer: 'Both formulas read F, F, F, T on the census — ¬(p ∨ q) ≡ ¬p ∧ ¬q, the second De Morgan panel.',
            figures: [
              {
                caption: 'Solved on the figure: the five-column census with the agreement row (F, F) tinted — the AND of the negations lives exactly where the OR died, on all four rows.',
                svg: dm102S1(),
              },
            ],
          },
          {
            q: 'On D = {1, 2, 3, 4, 5, 6} decide, with a witness when false: (i) ∀x D(x > 0); (ii) ∃x D(x = 4); (iii) ∃x D(x = 9); (iv) ∀x D(x > 2).',
            solution: [
              'Scan the domain dot by dot — the quantifier sweep of the figure.',
              'Take (i): every element 1 through 6 is positive — TRUE, no witness needed beyond the scan itself.',
              'Take (ii): the dot 4 sits in D — TRUE with witness x = 4.',
              'Take (iii): 9 is not among the six dots — FALSE.',
              'Take (iv): the dot 1 fails the test (1 > 2 is false) — FALSE, refuted by the single witness x = 1.',
            ],
            answer: '(i) TRUE; (ii) TRUE (x = 4); (iii) FALSE; (iv) FALSE (witness x = 1).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Verify the equivalence p → q ≡ ¬p ∨ q column by column on all four rows.',
            solution: [
              'Lay the four census rows: (T, T), (T, F), (F, T), (F, F).',
              'Row (T, T): p → q is T; ¬p is F, so ¬p ∨ q is T — match.',
              'Row (T, F): p → q is F; ¬p is F and q is F, so the OR is F — match at the leak.',
              'Row (F, T): p → q is T vacuously; ¬p is T, so the OR is T — match.',
              'Row (F, F): p → q is T; ¬p is T, so the OR is T — match.',
              'Hence four matches on four rows: the implication IS a disjunction in disguise — the rewire every exam option tries to hide.',
            ],
            answer: 'p → q and ¬p ∨ q agree on all four rows — equivalent formulas.',
            figures: [
              {
                caption: 'Solved on the figure: the six-column rewire table with the leak row (T, F) tinted — four matches on four rows, the implication revealed as a disjunction in disguise.',
                svg: dm102S2(),
              },
            ],
          },
          {
            q: 'A formula in three variables has 8 rows. Its truth column has exactly one T. Is it satisfiable? Is it a tautology? Could it be a contradiction?',
            solution: [
              'Recall the three verdict classes by row count: tautology (all rows T), contradiction (no rows T), satisfiable (at least one row T).',
              'The column holds one T among the 8 rows — at least one satisfying assignment exists, so the formula is satisfiable.',
              'A tautology would need all 8 rows T — this column has 7 F\u2019s, so no.',
              'A contradiction would need zero T\u2019s — this column has one, so no.',
              'Hence the verdict: satisfiable and nothing stronger — and the single T row is the witness assignment the solver would hunt.',
            ],
            answer: 'Satisfiable (one T row witnesses it); neither tautology nor contradiction.',
          },
          {
            q: 'Negate each statement into plain words: (i) "every student passed"; (ii) "some student failed"; (iii) "no student failed".',
            solution: [
              'Trade the quantifier and flip the property — ¬∀ = ∃¬ and ¬∃ = ∀¬.',
              'Take (i): the negation of a universal is an existential of the failure — "some student did NOT pass".',
              'Take (ii): the negation of an existential is a universal of the flip — "EVERY student passed".',
              'Take (iii): "no student failed" says ∀x (x did not fail); its negation is ∃x (x failed) — "some student failed".',
            ],
            answer: '(i) some student did not pass; (ii) every student passed; (iii) some student failed.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'exam-style — GATE register. Which of these is a tautology?',
            solution: [
              'Test each against the row census rather than trusting the look of the formula.',
              'Take (a) (p → q) → p: at p = F, q = F the inner p → q is T and the outer T → F is F — not a tautology.',
              'Take (b) p ∨ ¬p: both rows of the p-column leave one disjunct true — tautology on sight, the excluded middle.',
              'Take (c) p → (q → p): read the inner: if q → p were F, then q is T and p is F — but then the outer antecedent p is F, making the whole implication T — in fact also a tautology by the vacuous route.',
              'So the census catches TWO tautologies among the options: (b) and (c) — an exam with a single-answer wording would need (b) as the intended pick; the honest table work is what separates them.',
            ],
            answer: 'p ∨ ¬p is the guaranteed tautology (and p → (q → p) also survives all rows by the vacuous route).',
          },
          {
            q: 'exam-style — GATE register. The formula (p ⊕ q) ∧ (p ∨ q) is true at exactly how many of the four rows? Name them.',
            solution: [
              'Compute the two conjuncts per row.',
              'Row (T, T): ⊕ is F — the conjunction dies; row (F, F): ⊕ is F again — dies.',
              'Row (T, F): ⊕ is T, p ∨ q is T — the formula holds.',
              'Row (F, T): ⊕ is T, the OR is T — holds.',
              'Hence exactly 2 of 4 rows: the disagreement rows — the satisfiability census of the pinned witness.',
            ],
            answer: 'Exactly 2 rows: (T, F) and (F, T).',
          },
          {
            q: 'exam-style — GATE register. Write ¬(∀x (P(x) → Q(x))) as an existential, in words.',
            solution: [
              'Push the negation through the quantifier first: ¬∀ = ∃¬.',
              'So the target becomes ∃x ¬(P(x) → Q(x)).',
              'Now rewire the inner implication by the leak: ¬(P → Q) ≡ P ∧ ¬Q.',
              'Hence ∃x (P(x) ∧ ¬Q(x)) — there exists an x that HAS the property and FAILS the conclusion.',
              'In words: some x satisfies P but not Q — the counterexample craft in one line.',
            ],
            answer: '∃x (P(x) ∧ ¬Q(x)) — some x has property P and fails Q.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'exam-style — GATE register. How many of the 16 binary truth functions are tautologies on their four input rows? How many are contradictions? How many are satisfiable?',
            solution: [
              'A binary truth function is a choice of output column: 4 rows, each T or F — 2 × 2 × 2 × 2 = 16 columns.',
              'A tautology needs all four outputs T — exactly ONE such column exists.',
              'A contradiction needs all four F — exactly one such column again.',
              'A column is satisfiable when at least one T appears: all except the all-F column, so 16 − 1 = 15.',
              'Hence the census: 1 tautology, 1 contradiction, 15 satisfiable — and 14 that are neither extreme.',
            ],
            answer: '1 tautology, 1 contradiction, 15 satisfiable (14 strictly between).',
            figures: [
              {
                caption: 'Solved on the figure: the sixteen output columns drawn in full — the all-F column at the far left is the lone contradiction, the all-T at the far right the lone tautology, and the fourteen between are the satisfiable middle.',
                svg: dm102S3(),
              },
            ],
          },
          {
            q: 'exam-style — GATE register. On the domain {2, 4, 6, 8}, evaluate ∀x ∃y (y > x) and ∃y ∀x (y > x), and explain why the two answers differ.',
            solution: [
              'Read the first with the inner quantifier free to depend on x: for each even input, hunt a bigger one.',
              'Take each x in turn: for 2 pick y = 4; for 4 pick y = 6; for 6 pick y = 8; for 8 pick… the domain tops out — no y exceeds 8.',
              'So ∀x ∃y (y > x) is FALSE — the x = 8 pass fails.',
              'Read the second with ONE y promised first: it must beat every x at once, so y > 8 is required — impossible on this domain.',
              'FALSE as well — but for a different reason: the first fails at the maximal element, the second fails at the order of the quantifiers.',
              'Swap the domain to {2, 4, 6} and the first becomes TRUE (every element has a bigger neighbour) while the second still fails (no single y exceeds all) — the order of ∀ and ∃ is load-bearing.',
            ],
            answer: 'Both FALSE on {2, 4, 6, 8}: the first dies at x = 8, the second needs a y above everything — and on {2, 4, 6} the first lives while the second still dies: quantifier order matters.',
          },
          {
            q: 'exam-style — university register. Three colleagues each assert one of: A: "everyone brought a laptop"; B: "someone did not bring a laptop"; C: "no one forgot a charger". Write each symbolically over the colleague domain and decide which pairs are negations of each other.',
            solution: [
              'Fix the domain D of colleagues; the properties: L(x) = x brought a laptop, C(x) = x forgot a charger.',
              'A says ∀x L(x); B says ∃x ¬L(x); C says ¬∃x C(x), equivalently ∀x ¬C(x).',
              'Compare A with B: ¬∀x L(x) ≡ ∃x ¬L(x) — B is exactly the negation of A.',
              'Compare C with A or B: C speaks about chargers, A and B about laptops — different predicates, no negation relation.',
              'Hence only A and B form a negation pair — and they cannot both be true on the same domain.',
            ],
            answer: 'A: ∀x L(x); B: ∃x ¬L(x); C: ¬∃x C(x) ≡ ∀x ¬C(x); A and B are mutual negations.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Argue that there are exactly $2^{2^n}$ truth functions of n variables, and specialise to n = 2.',
            solution: [
              'A truth function of n variables is defined by its output on each input row.',
              'The input census: n variables each independently T or F give $2^n$ rows — the doubling ladder.',
              'The output census: each of those $2^n$ rows independently takes T or F, giving $2^{2^n}$ distinct output columns.',
              'Two functions are equal exactly when their columns agree row by row, so distinct columns are distinct functions.',
              'Specialise: n = 2 gives $2^{2^2} = 2^4 = 16$ binary truth functions — the census figure drawn in full.',
              'And n = 1 gives $2^{2^1} = 4$ unary functions — the flip ¬p, the identity p, and the two constants.',
            ],
            answer: '$2^{2^n}$ truth functions; 16 at n = 2, 4 at n = 1 — the output-column census.',
          },
          {
            q: 'Prove that ¬(p → q) ≡ p ∧ ¬q using only row-by-row computation, and explain why this is called the counterexample shape.',
            solution: [
              'Compute the left side: ¬(p → q) is true exactly when p → q is false — at the single leak row (T, F).',
              'Compute the right side: p ∧ ¬q needs p true and q false — again exactly (T, F).',
              'Both sides live on the same single row, so the columns agree on all four rows — equivalent.',
              'Now the reading: to REFUTE a universal claim ∀x (P(x) → Q(x)) you must exhibit an x with P(x) true and Q(x) false.',
              'That witness is precisely a row where the implication leaks — and the negation formula p ∧ ¬q names the shape of that witness.',
              'Hence "the counterexample shape": the negation of an implication is not another implication — it is the conjunction of the kept promise and the broken conclusion.',
            ],
            answer: '¬(p → q) ≡ p ∧ ¬q, both true only at (T, F) — the exact shape of a counterexample.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The implication, rewired',
      latex: 'p \\rightarrow q \\;\\equiv\\; \\neg p \\;\\lor\\; q',
      note: 'false only at the leak row (T, F); every vacuous row reads T — the promise valve in disjunction form, the rewire the GATE options hide.',
    },
    {
      kind: 'formula',
      name: 'De Morgan\u2019s pair',
      latex: '\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q \\qquad \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q',
      note: 'the negation of an AND is the OR of the negations, and vice versa — the law verified on the table and on the parity witness: no integer is both even and odd.',
    },
    {
      kind: 'formula',
      name: 'The quantifier negation laws',
      latex: '\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x) \\qquad \\neg \\exists x\\, P(x) \\equiv \\forall x\\, \\neg P(x)',
      note: 'trade the quantifier, flip the property — one failed witness refutes a universal; one success witnesses an existential.',
    },
    {
      kind: 'formula',
      name: 'The row census',
      latex: '\\text{rows}(n\\text{ variables}) = 2^n',
      note: 'each variable independently T or F — 2 rows at n = 1, 4 at 2, 8 at 3, 16 at 4: the doubling ladder.',
    },
    {
      kind: 'formula',
      name: 'The connective census',
      latex: '\\text{truth functions} = 2^{2^n}',
      note: '16 binary connectives at n = 2, 4 unary at n = 1 — the output-column census; among the binary sixteen sit exactly one tautology and one contradiction.',
    },
    {
      kind: 'formula',
      name: 'The counterexample shape',
      latex: '\\neg(p \\rightarrow q) \\equiv p \\land \\neg q',
      note: 'the negation of an implication is the kept promise AND the broken conclusion — the exact shape of a refuting witness.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'proposition', def: 'A declarative sentence that carries exactly one truth value, true or false. Questions, commands and open sentences (with free variables) are not propositions; a false statement still is. The sorter of Figure F1 runs on this definition alone, and every later structure of the book — sets, functions, graphs — is interrogated through propositions about it.' },
        { term: 'truth table', def: 'The complete census of a formula\u2019s truth value across every assignment to its variables. The row count is 2ⁿ for n variables — 4 rows for p and q, 8 for three variables, doubling with each new variable; the census is finite, which is exactly why the discrete world can run it.' },
        { term: 'connective', def: 'An operator that builds compound propositions from simpler ones: ¬ (negation), ∧ (and), ∨ (or), ⊕ (exclusive or), → (implication), ↔ (biconditional). There are exactly 16 binary connectives and 4 unary ones — the output-column census — and the six in service here cover all the argument shapes the book needs.' },
        { term: 'implication', def: 'The promise p → q: false only when the promise is made and broken — the single leak row (T, F). All three other rows read TRUE, including the vacuous rows where p is false; the anatomy (converse q → p, inverse ¬p → ¬q, contrapositive ¬q → ¬p) is named here and proved in lesson 1.4.' },
        { term: 'vacuous truth', def: 'The honesty that an implication with a false antecedent is true, and a universal over an empty domain is true — "every dragon in this room is asleep" holds because the room has no dragons. The empty set\u2019s universal claims all pass for free; the reader meets the same law again as the empty-room witness of 1.4\u2019s proof costumes.' },
        { term: 'tautology', def: 'A formula true on EVERY row of its truth table — the all-T column. p ∨ ¬p is the standing example; among the sixteen binary connectives exactly one output column is all T. A formula with no T rows is a contradiction; with at least one, satisfiable.' },
        { term: 'satisfiability', def: 'The property of having at least one row where the formula reads TRUE — the one-T census. (p ⊕ q) ∧ (p ∨ q) is satisfiable at exactly the two disagreement rows; a tautology is the maximal case, a contradiction the failure. The satisfiability question is the quietly deep one — the CS shelf\u2019s complexity chapter prices it.' },
        { term: 'quantifier', def: 'The operator that ranges a predicate over a domain: ∀x P(x) asserts P of every element (the sweep bar), ∃x P(x) asserts it of at least one (the spotlight). Over finite domains each is an honest finite scan — a loop, not a leap of faith — and negation trades one for the other with the property flipped.' },
        { term: 'the De Morgan laws', def: 'The two rewires ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q: the negation of an AND is the OR of the negations, and vice versa. Verified row by row on the table and on the parity witness in prose, they return as the set-algebra laws of 1.3 and the Boolean-algebra laws of chapter 8 — the same law read in three costumes.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* the walked close                                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The sorter decided what counts as a proposition and left questions, commands and open sentences outside the gate. The connectives arrived with their four-row census, and the monolith table displayed all six at once: the leak of the implication at (T, F) alone, the disagreement of ⊕ and the agreement of ↔ at exactly two rows each, the excluded middle and its mirror as the standing tautology and contradiction. The implication was read as a promise — vacuous rows and all — and rewired into ¬p ∨ q column by column. De Morgan\u2019s pair was verified twice, on the table and on the parity witness, and the quantifier scan over {1, 2, 3, 4, 5, 6} traded ∀ for ∃ under negation with the property flipped, the witness x = 1 refuting a universal in one stroke. The census closed the account: 2ⁿ rows for n variables, 16 binary connectives, four unary ones, and among the sixteen exactly one tautology and one contradiction. Next lesson the toolkit goes to work: sets meet the builder notation, the algebra of sets meets De Morgan again, and the sequences bring the sigma sums the discrete world runs on. The machinery is assembled; 1.3 switches it on.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

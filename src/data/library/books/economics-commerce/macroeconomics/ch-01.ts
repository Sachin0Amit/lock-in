import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 1 "National Income Accounting" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 5, 2026-12-08/09 — the owner's
 * internet-research gap directive, the ALL-SUBJECTS rotation slot 4:
 * economics-commerce/macroeconomics; the whole chapter as a four-seat
 * authoring effort, one lesson per seat, orchestrator-written under the
 * degraded-gateway law after the two waves of empty seat deaths).
 *
 * The four seats: 1.1 'The Three Lenses' (macro1A — 41/41, the three-firm
 * chain 500/600/700, the 9,200 expenditure instance, the official FY25
 * seven-row identity summing to 1,87,96,955 crore, the GNI/NNI ladder,
 * key [3,0,1,4,2]); 1.2 'The Deflator Arithmetic' (macro1B — 45/45, the
 * tea census deflator 130, the official pair 175.92 on the 2011-12 base,
 * the new series' 107.10 on 2022-23, Laspeyres 110.0 vs Paasche 107.83,
 * Fisher 2.86%, key [1,2,4,0,3]); 1.3 'GDP's Honest Limits' (macro1C —
 * 38/38, the island census +40%, the twin medians 0.4/0.8, the externality
 * ledger 2,700, the four-question protocol, key [2,1,4,3,0]); 1.4 'The
 * Indian Register' (macro1D — 39/39, the institutional ladder CSO/NSSO →
 * NSO 2019, the nine base years, the two bridges with the official tax
 * vocabulary, the stack 300.22 + 30.46 = 330.68, the 27 Feb 2026 new
 * series, key [0,3,1,2,4]).
 *
 * THE PIN REGISTER: docs/research/macroeconomics-ch01-wip/pin_check_macro1.py
 * (88/88 GREEN, run BEFORE any prose — it caught two quiz-key collisions
 * with the shipped cell-biology keys and forced the re-key). Engine law
 * held: verify-first, all four engines green before assembly. The
 * assembler keeps each seat's prefixed helpers (macro1A/macro1B/macro1C/
 * macro1D) and its own palette consts (c1A..c1D); the shipped lesson
 * objects are byte-pass-through from the parts. The official ground:
 * MoSPI PE press note 30 May 2025 + new-series press note 27 Feb 2026 +
 * ies.gov.in arthapedia + NCERT leec102 + the UGC NET unit-2 register
 * (SOURCE_LOG run-5 block).
 */


/* ------------------------------------------------------------------ */
/* seat A palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1A = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* macro1A SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const macro1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f1A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1ADot = (x: number, y: number, color = c1A.ink, r = 3.4): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const macro1ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const macro1ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1AHead = (x: number, y: number, size: number, color: string): string =>
  `<polygon points="${r1A(x)},${r1A(y)} ${r1A(x - size)},${r1A(y - size * 0.6)} ${r1A(x - size)},${r1A(y + size * 0.6)}" fill="${color}"/>`

const macro1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c1A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const parts: string[] = []
  parts.push(macro1ALine(x1, y1, bx, by, color, w, dash))
  const px = -uy, py = ux
  const hx1 = bx + px * 4.5, hy1 = by + py * 4.5
  const hx2 = bx - px * 4.5, hy2 = by - py * 4.5
  parts.push(`<polygon points="${r1A(x2)},${r1A(y2)} ${r1A(hx1)},${r1A(hy1)} ${r1A(hx2)},${r1A(hy2)}" fill="${color}"/>`)
  return parts.join('')
}

const macro1ABar = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* B1 — the two-sector circular flow                                   */
/* ------------------------------------------------------------------ */
const macro1AFig1 = (o: { aria: string }): string => {
  const W = 860, H = 470
  const p: string[] = []
  p.push(macro1ATxt(430, 30, 'the circular flow: two actors, two markets, four money streams', 13.5, c1A.ink, 'middle', '700'))
  /* the two actors */
  p.push(macro1ARrect(60, 90, 220, 110, 14, c1A.panel, c1A.green, 2))
  p.push(macro1ATxt(170, 130, 'HOUSEHOLDS', 14, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(170, 152, 'own the factors: labour, land,', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(170, 168, 'capital, enterprise', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(170, 188, 'spend: the buyers of goods', 11.5, c1A.amber, 'middle'))
  p.push(macro1ARrect(580, 90, 220, 110, 14, c1A.panel2, c1A.amber, 2))
  p.push(macro1ATxt(690, 130, 'FIRMS', 14, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(690, 152, 'hire the factors, produce', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(690, 168, 'the final output', 11.5, c1A.tealInk, 'middle'))
  p.push(macro1ATxt(690, 188, 'earn: the sellers of goods', 11.5, c1A.amber, 'middle'))
  /* the two markets */
  p.push(macro1ARect(320, 150, 220, 54, c1A.paper, c1A.tealInk, 2))
  p.push(macro1ATxt(430, 172, 'GOODS MARKET', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(macro1ATxt(430, 192, 'final goods change hands', 11, c1A.teal, 'middle'))
  p.push(macro1ARect(320, 290, 220, 54, c1A.paper, c1A.tealInk, 2))
  p.push(macro1ATxt(430, 312, 'FACTOR MARKET', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(macro1ATxt(430, 332, 'labour, land, capital hired', 11, c1A.teal, 'middle'))
  /* the four money streams */
  p.push(macro1AArrow(190, 200, 400, 290, c1A.orange, 2.6))
  p.push(macro1ATxt(238, 262, 'factor services', 11.5, c1A.orange, 'middle', '700'))
  p.push(macro1AArrow(460, 290, 670, 200, c1A.orange, 2.6))
  p.push(macro1ATxt(620, 262, 'wages, rent, interest, profit', 11.5, c1A.orange, 'middle', '700'))
  p.push(macro1AArrow(670, 90, 460, 190, c1A.green, 2.6))
  p.push(macro1ATxt(614, 122, 'final expenditure (C)', 11.5, c1A.green, 'middle', '700'))
  p.push(macro1AArrow(400, 190, 190, 90, c1A.green, 2.6))
  p.push(macro1ATxt(246, 122, 'goods and services', 11.5, c1A.green, 'middle', '700'))
  /* the identity footnote */
  p.push(macro1ALine(60, 402, 800, 402, c1A.sep, 2))
  p.push(macro1ATxt(430, 428, 'one loop, one total: what households spend, firms earn, and factors produce is the SAME rupee stream', 12.5, c1A.orange, 'middle', '700'))
  p.push(macro1ATxt(430, 450, 'the three lenses of this chapter read this one loop from its three sides', 11.5, c1A.tealInk, 'middle'))
  return macro1ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B2 — the three-firm value-added chain                               */
/* ------------------------------------------------------------------ */
const macro1AFig2 = (o: { aria: string }): string => {
  const W = 880, H = 430
  const p: string[] = []
  p.push(macro1ATxt(440, 30, 'the three-firm chain: value added stage by stage (₹)', 13.5, c1A.ink, 'middle', '700'))
  const xs = [60, 340, 620]
  const names = ['FARM', 'MILL', 'BAKERY']
  const outs = [500, 1100, 1800]
  const ins = [0, 500, 1100]
  const vas = [500, 600, 700]
  for (let i = 0; i < 3; i++) {
    p.push(macro1ARrect(xs[i], 70, 200, 120, 12, i === 2 ? c1A.panel2 : c1A.panel, i === 2 ? c1A.amber : c1A.green, 2))
    p.push(macro1ATxt(xs[i] + 100, 98, names[i], 13, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(xs[i] + 100, 120, `output ${outs[i]}`, 12, c1A.mid, 'middle', '700'))
    if (ins[i] > 0) p.push(macro1ATxt(xs[i] + 100, 140, `− intermediates ${ins[i]}`, 12, c1A.red, 'middle', '700'))
    p.push(macro1ATxt(xs[i] + 100, 168, `value added ${vas[i]}`, 13, c1A.orange, 'middle', '700'))
    if (i < 2) {
      p.push(macro1AArrow(xs[i] + 200, 130, xs[i + 1], 130, c1A.amber, 2.4))
      p.push(macro1ATxt(xs[i] + 270, 118, `sells for ${outs[i]}`, 11, c1A.amber, 'middle', '700'))
    }
  }
  /* the VA bars */
  const base = 360, scale = 0.14
  p.push(macro1ALine(70, base, 810, base, c1A.ink, 1.8))
  const bw = 140, bx = [110, 380, 650]
  for (let i = 0; i < 3; i++) {
    const h = vas[i] * scale
    p.push(macro1ABar(bx[i], base - h, bw, h, i === 1 ? c1A.teal : i === 2 ? c1A.orange : c1A.green, c1A.amber, 1.8))
    p.push(macro1ATxt(bx[i] + bw / 2, base - h - 10, `${vas[i]}`, 12.5, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(bx[i] + bw / 2, base + 22, names[i].toLowerCase(), 11.5, c1A.tealInk, 'middle'))
  }
  p.push(macro1ATxt(440, 408, 'sum of value added = 500 + 600 + 700 = 1,800 = the price of the final bread', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B3 — the official FY25 expenditure shares                           */
/* ------------------------------------------------------------------ */
const macro1AFig3 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(macro1ATxt(440, 30, 'India FY 2024-25 (PE): the expenditure side, share of real GDP (%)', 13.5, c1A.ink, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['PFCE — private consumption', 56.5, c1A.green],
    ['GFCF — fixed investment', 33.7, c1A.orange],
    ['GFCE — government consumption', 9.1, c1A.teal],
    ['Exports X', 21.6, c1A.mid],
    ['Imports M', -22.5, c1A.red],
    ['Changes in stocks', 1.7, c1A.amber],
    ['Valuables', 1.4, c1A.amber],
    ['Discrepancies', -1.6, c1A.tealInk],
  ]
  const x0 = 250, rowH = 40, base = 100
  const scale = 7.2
  p.push(macro1ALine(x0, base - 10, x0, base + rows.length * rowH + 10, c1A.ink, 1.8))
  rows.forEach((row, i) => {
    const [name, v, col] = row
    const y = base + i * rowH
    const w = v * scale
    if (v >= 0) {
      p.push(macro1ABar(x0, y - 14, w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w + 8, y + 5, `${v}%`, 12, c1A.ink, 'start', '700'))
    } else {
      p.push(macro1ABar(x0 + w, y - 14, -w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w - 8, y + 5, `${v}%`, 12, c1A.red, 'end', '700'))
    }
    p.push(macro1ATxt(238, y + 5, name, 11.5, c1A.tealInk, 'end'))
  })
  p.push(macro1ATxt(440, 448, 'net exports = 21.6 − 22.5 = −0.9% of GDP: India at this vintage produces less for others than it buys', 12, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B4 — the three-lens triangle                                        */
/* ------------------------------------------------------------------ */
const macro1AFig4 = (o: { aria: string }): string => {
  const W = 760, H = 470
  const p: string[] = []
  p.push(macro1ATxt(380, 30, 'one total, three doors: every rupee is seen three ways', 13.5, c1A.ink, 'middle', '700'))
  const cx = 380, cy = 250
  p.push(macro1ARing(cx, cy, 66, c1A.panel, c1A.green, 2.4))
  p.push(macro1ATxt(cx, cy - 6, 'GDP', 20, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(cx, cy + 22, 'one total', 11.5, c1A.tealInk, 'middle'))
  const verts: Array<[number, number, string, string]> = [
    [cx, 92, 'WHO SPENDS IT', 'the expenditure lens: C + I + G + NX'],
    [cx - 240, cy + 120, 'WHO ADDS VALUE', 'the value-added lens: Σ VA per firm'],
    [cx + 240, cy + 120, 'WHO EARNS IT', 'the income lens: wages + rent + interest + profit'],
  ]
  for (const [vx, vy, big, small] of verts) {
    p.push(macro1ARrect(vx - 118, vy - 26, 236, 62, 12, c1A.paper, c1A.amber, 2))
    p.push(macro1ATxt(vx, vy - 4, big, 12.5, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(vx, vy + 18, small, 10.5, c1A.tealInk, 'middle'))
  }
  p.push(macro1AArrow(cx - 84, 130, cx - 60, 196, c1A.amber, 2))
  p.push(macro1AArrow(cx + 84, 130, cx + 60, 196, c1A.amber, 2))
  p.push(macro1AArrow(cx + 150, cy + 108, cx + 60, cy + 40, c1A.amber, 2))
  p.push(macro1AArrow(cx - 150, cy + 108, cx - 60, cy + 40, c1A.amber, 2))
  p.push(macro1ATxt(380, 442, 'the doors are the same room: the circular flow\u2019s one rupee stream, read three ways', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* S1 — output-sum vs VA-sum twin bars (the double-count trap) */
const macro1ASol1 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(macro1ATxt(390, 30, 'the trap in one picture: outputs 3,400 against value added 1,800', 13.5, c1A.ink, 'middle', '700'))
  const base = 270, scale = 0.075
  p.push(macro1ALine(90, base, 690, base, c1A.ink, 1.8))
  p.push(macro1ABar(160, base - 3400 * scale, 140, 3400 * scale, c1A.red, c1A.amber, 1.8))
  p.push(macro1ATxt(230, base - 3400 * scale - 12, '3,400', 13, c1A.red, 'middle', '700'))
  p.push(macro1ATxt(230, base + 24, 'sum of outputs', 12, c1A.tealInk, 'middle'))
  p.push(macro1ABar(440, base - 1800 * scale, 140, 1800 * scale, c1A.green, c1A.amber, 1.8))
  p.push(macro1ATxt(510, base - 1800 * scale - 12, '1,800', 13, c1A.ink, 'middle', '700'))
  p.push(macro1ATxt(510, base + 24, 'sum of value added', 12, c1A.tealInk, 'middle'))
  p.push(macro1ALine(320, base - 3400 * scale, 430, base - 1800 * scale, c1A.tealInk, 1.8, '6 4'))
  p.push(macro1ATxt(390, 336, 'the 1,600 gap IS the intermediates counted once per downstream stage', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* S2 — the 9,200 expenditure arithmetic panel */
const macro1ASol2 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(macro1ATxt(400, 30, 'the small economy’s ledger: Y = C + I + G + NX = 9,200', 13.5, c1A.ink, 'middle', '700'))
  const comps: Array<[string, number, string]> = [
    ['C', 6200, c1A.green], ['I', 1750, c1A.teal], ['G', 1480, c1A.amber], ['NX', -230, c1A.red],
  ]
  const base = 250, scale = 0.032, x0 = 120, rowH = 42
  comps.forEach(([name, v, col], k) => {
    const y = base + k * rowH
    const w = Math.max(v * scale, 24)
    if (v >= 0) {
      p.push(macro1ABar(x0, y - 14, w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w + 8, y + 4, String(v), 12, c1A.ink, 'start', '700'))
    } else {
      p.push(macro1ABar(x0 + w, y - 14, -w, 26, col, c1A.amber, 1.6))
      p.push(macro1ATxt(x0 + w - 8, y + 4, String(v), 12, c1A.red, 'end', '700'))
    }
    p.push(macro1ATxt(x0 - 14, y + 4, name, 12.5, c1A.tealInk, 'end', '700'))
  })
  p.push(macro1ALine(x0, base - 20, x0, base + comps.length * rowH + 4, c1A.ink, 1.8))
  p.push(macro1ATxt(400, 334, '6,200 + 1,750 + 1,480 − 230 = 9,200 — one identity, one total', 12.5, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}

/* S3 — the income-split bars (900/240/180/480) */
const macro1ASol3 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(macro1ATxt(390, 30, 'the income door: 900 + 240 + 180 + 480 = 1,800', 13.5, c1A.ink, 'middle', '700'))
  const base = 260, scale = 0.09
  p.push(macro1ALine(80, base, 700, base, c1A.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [130, 900, 'wages', c1A.green], [290, 240, 'rent', c1A.teal], [450, 180, 'interest', c1A.amber], [590, 480, 'profit', c1A.orange],
  ]
  for (const [x, v, name, col] of bars) {
    const h = v * scale
    p.push(macro1ABar(x, base - h, 90, h, col, c1A.amber, 1.8))
    p.push(macro1ATxt(x + 45, base - h - 10, String(v), 12, c1A.ink, 'middle', '700'))
    p.push(macro1ATxt(x + 45, base + 20, name, 11.5, c1A.tealInk, 'middle'))
  }
  p.push(macro1ATxt(390, 314, 'the residual profit line flexes so the income lens totals the value-added lens exactly', 12, c1A.orange, 'middle', '700'))
  return macro1ASvg(W, H, o.aria, p)
}


/* ------------------------------------------------------------------ */
/* seat B palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1B = (v: number): number => Math.round(v * 10) / 10

const macro1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f1B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1BBar = macro1BRect

const macro1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c1B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return macro1BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1B(x2)},${r1B(y2)} ${r1B(bx + px * 4.5)},${r1B(by + py * 4.5)} ${r1B(bx - px * 4.5)},${r1B(by - py * 4.5)}" fill="${color}"/>`
}

const macro1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* B1 — nominal vs real twin bars (FY25 official pair)                 */
/* ------------------------------------------------------------------ */
const macro1BFig1 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(macro1BTxt(390, 30, 'the FY25 pair: nominal 330.68 against real 187.97 lakh crore', 13.5, c1B.ink, 'middle', '700'))
  const base = 330, scale = 0.0011
  p.push(macro1BLine(80, base, 700, base, c1B.ink, 1.8))
  p.push(macro1BBar(180, base - 330.68 * scale, 150, 330.68 * scale, c1B.orange, c1B.amber, 1.8))
  p.push(macro1BTxt(255, base - 330.68 * scale - 12, '330.68', 13, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(255, base + 24, 'NOMINAL', 12, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(255, base + 42, 'this year\u2019s rupees', 11, c1B.teal, 'middle'))
  p.push(macro1BBar(420, base - 187.97 * scale, 150, 187.97 * scale, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(495, base - 187.97 * scale - 12, '187.97', 13, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(495, base + 24, 'REAL', 12, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(495, base + 42, '2011-12 rupees', 11, c1B.teal, 'middle'))
  /* the gap bracket */
  const topN = base - 330.68 * scale, topR = base - 187.97 * scale
  p.push(macro1BLine(370, topN, 410, topN, c1B.tealInk, 1.8))
  p.push(macro1BLine(370, topR, 410, topR, c1B.tealInk, 1.8))
  p.push(macro1BLine(390, topN, 390, topR, c1B.tealInk, 1.8, '6 4'))
  p.push(macro1BTxt(390, (topN + topR) / 2, 'the deflator\u2019s work', 11.5, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(390, 396, 'deflator = 330.68 \u00f7 187.97 \u00d7 100 = 175.92 (base 2011-12 = 100)', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B2 — the tea economy worked instance                                */
/* ------------------------------------------------------------------ */
const macro1BFig2 = (o: { aria: string }): string => {
  const W = 820, H = 430
  const p: string[] = []
  p.push(macro1BTxt(410, 30, 'the tea economy: two years, one good, all the deflator arithmetic', 13.5, c1B.ink, 'middle', '700'))
  const base = 320, scale = 0.075
  p.push(macro1BLine(90, base, 730, base, c1B.ink, 1.8))
  /* year 1 */
  p.push(macro1BBar(150, base - 2000 * scale, 120, 2000 * scale, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(210, base - 2000 * scale - 10, '2,000', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(210, base + 22, 'year 1 nominal', 11.5, c1B.tealInk, 'middle'))
  /* year 2 nominal */
  p.push(macro1BBar(430, base - 3120 * scale, 120, 3120 * scale, c1B.orange, c1B.amber, 1.8))
  p.push(macro1BTxt(490, base - 3120 * scale - 10, '3,120', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(490, base + 22, 'year 2 nominal', 11.5, c1B.tealInk, 'middle'))
  /* year 2 real */
  p.push(macro1BBar(610, base - 2400 * scale, 120, 2400 * scale, c1B.teal, c1B.amber, 1.8))
  p.push(macro1BTxt(670, base - 2400 * scale - 10, '2,400', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(670, base + 22, 'year 2 real', 11.5, c1B.tealInk, 'middle'))
  /* the quantity note */
  p.push(macro1BArrow(210, 150, 490, 150, c1B.amber, 2, '6 4'))
  p.push(macro1BTxt(350, 138, 'quantities: 10 kg \u2192 12 kg (+20%)', 11.5, c1B.amber, 'middle', '700'))
  p.push(macro1BArrow(490, 170, 670, 170, c1B.teal, 2, '6 4'))
  p.push(macro1BTxt(580, 158, 'repriced at year-1 rates', 11, c1B.teal, 'middle'))
  p.push(macro1BTxt(410, 384, 'nominal +56% overstates the story; real growth is +20%; the deflator 130 absorbs the rest', 12.5, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(410, 406, 'deflator = 3,120 \u00f7 2,400 \u00d7 100 = 130 exactly \u2014 prices rose 30% between the two years', 12, c1B.tealInk, 'middle'))
  return macro1BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B3 — the two-base deflator ladder                                   */
/* ------------------------------------------------------------------ */
const macro1BFig3 = (o: { aria: string }): string => {
  const W = 800, H = 430
  const p: string[] = []
  p.push(macro1BTxt(400, 30, 'one economy, two rulers: the base year sets the deflator\u2019s level', 13.5, c1B.ink, 'middle', '700'))
  const base = 320
  p.push(macro1BLine(100, base, 700, base, c1B.ink, 1.8))
  p.push(macro1BBar(170, base - 175.92, 130, 175.92, c1B.orange, c1B.amber, 1.8))
  p.push(macro1BTxt(235, base - 175.92 - 12, '175.92', 13.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(235, base + 22, 'old series, FY25', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(235, base + 40, 'base 2011-12', 11, c1B.teal, 'middle'))
  p.push(macro1BBar(500, base - 107.10, 130, 107.10, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(565, base - 107.10 - 12, '107.10', 13.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(565, base + 22, 'new series, FY26', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(565, base + 40, 'base 2022-23', 11, c1B.teal, 'middle'))
  /* the 100 line */
  p.push(macro1BLine(100, base - 100, 700, base - 100, c1B.sep, 1.8, '8 5'))
  p.push(macro1BTxt(108, base - 106, '100 = the base year itself', 10.5, c1B.tealInk, 'start'))
  p.push(macro1BTxt(400, 396, 'levels are base-relative \u2014 the SAME economy reads 175.92 on one ruler and 107.10 on the other', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* B4 — Laspeyres vs Paasche                                           */
/* ------------------------------------------------------------------ */
const macro1BFig4 = (o: { aria: string }): string => {
  const W = 800, H = 430
  const p: string[] = []
  p.push(macro1BTxt(400, 30, 'two index families: frozen weights against moving weights', 13.5, c1B.ink, 'middle', '700'))
  /* left panel: the two-goods census arithmetic */
  p.push(macro1BRrect(50, 70, 340, 250, 12, c1B.panel, c1B.green, 1.8))
  p.push(macro1BTxt(220, 98, 'THE TWO-GOODS CENSUS', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(220, 124, 'good A: price 10 \u2192 12, quantity 100 \u2192 90', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(220, 146, 'good B: price 20 \u2192 20, quantity 50 \u2192 70', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BLine(80, 166, 360, 166, c1B.sep, 1.6))
  p.push(macro1BTxt(220, 192, 'Laspeyres (old weights): 2,200 \u00f7 2,000 = 110.0', 12, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(220, 218, 'Paasche (new weights): 2,480 \u00f7 2,300 = 107.83', 12, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(220, 246, 'buyers dodge the dearer good \u2192 the moving-weight', 11, c1B.teal, 'middle'))
  p.push(macro1BTxt(220, 264, 'index sits below the frozen-weight one', 11, c1B.teal, 'middle'))
  p.push(macro1BTxt(220, 300, 'the GDP deflator is Paasche-like (implicit)', 11.5, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(220, 318, 'the CPI is Laspeyres-like (fixed basket)', 11.5, c1B.orange, 'middle', '700'))
  /* right panel: the two bars */
  const base = 330, scale = 1.6
  p.push(macro1BLine(460, base, 760, base, c1B.ink, 1.8))
  p.push(macro1BBar(500, base - 110 * scale, 80, 110 * scale, c1B.amber, c1B.amber, 1.8))
  p.push(macro1BTxt(540, base - 110 * scale - 10, '110.0', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(540, base + 22, 'Laspeyres', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BBar(650, base - 107.83 * scale, 80, 107.83 * scale, c1B.teal, c1B.amber, 1.8))
  p.push(macro1BTxt(690, base - 107.83 * scale - 10, '107.83', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(690, base + 22, 'Paasche', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(400, 398, 'same prices, different weights \u2014 the index number is a family trait, not a fact of nature', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* S1 — the decomposition: exact 3.10 against the 3.3 shortcut          */
const macro1BSol1 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(macro1BTxt(390, 30, 'the decomposition: divide, never subtract (FY25 official factors)', 13.5, c1B.ink, 'middle', '700'))
  const base = 300
  p.push(macro1BLine(90, base, 690, base, c1B.ink, 1.8))
  p.push(macro1BBar(140, base - 3.10 * 60, 110, 3.10 * 60, c1B.green, c1B.amber, 1.8))
  p.push(macro1BTxt(195, base - 3.10 * 60 - 12, '3.10%', 13, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(195, base + 24, 'exact: 1.098 \u00f7 1.065', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BBar(480, base - 3.30 * 60, 110, 3.30 * 60, c1B.red, c1B.amber, 1.8))
  p.push(macro1BTxt(535, base - 3.30 * 60 - 12, '3.30%', 13, c1B.red, 'middle', '700'))
  p.push(macro1BTxt(535, base + 24, 'shortcut: 9.8 \u2212 6.5', 11.5, c1B.tealInk, 'middle'))
  p.push(macro1BLine(330, base - 3.10 * 60, 470, base - 3.30 * 60, c1B.tealInk, 1.6, '6 4'))
  p.push(macro1BTxt(400, base - 3.30 * 60 - 26, 'the cross-term', 11, c1B.tealInk, 'middle', '700'))
  p.push(macro1BTxt(390, 352, 'the gap IS the cross-term g(real) \u00d7 g(defl) \u2014 it grows as the rates grow', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* S2 — the two-goods index census panel                                */
const macro1BSol2 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(macro1BTxt(400, 30, 'the two-goods census, numerator against denominator', 13.5, c1B.ink, 'middle', '700'))
  const base = 320, scale = 0.08
  p.push(macro1BLine(80, base, 720, base, c1B.ink, 1.8))
  p.push(macro1BBar(120, base - 2200 * scale, 120, 2200 * scale, c1B.amber, c1B.amber, 1.8))
  p.push(macro1BTxt(180, base - 2200 * scale - 10, '2,200', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(180, base + 22, 'Laspeyres numerator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BBar(280, base - 2000 * scale, 120, 2000 * scale, c1B.panel, c1B.amber, 1.8))
  p.push(macro1BTxt(340, base - 2000 * scale - 10, '2,000', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(340, base + 22, 'Laspeyres denominator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BBar(470, base - 2480 * scale, 120, 2480 * scale, c1B.teal, c1B.amber, 1.8))
  p.push(macro1BTxt(530, base - 2480 * scale - 10, '2,480', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(530, base + 22, 'Paasche numerator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BBar(630, base - 2300 * scale, 120, 2300 * scale, c1B.panel2, c1B.amber, 1.8))
  p.push(macro1BTxt(690, base - 2300 * scale - 10, '2,300', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(690, base + 22, 'Paasche denominator', 11, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(400, 374, '110.0 against 107.83 \u2014 same prices, different weights', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}

/* S3 — the Fisher panel (8 nominal, 5 inflation, 2.86 exact)           */
const macro1BSol3 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(macro1BTxt(390, 30, 'the Fisher turn: 8% nominal, 5% inflation \u2014 the exact real rate', 13.5, c1B.ink, 'middle', '700'))
  p.push(macro1BRrect(60, 70, 300, 200, 12, c1B.panel, c1B.green, 1.8))
  p.push(macro1BTxt(210, 102, 'ONE RUPEE LENDS', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(210, 130, 'grows to 1.08 nominal rupees', 12, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(210, 158, 'deflate: 1.08 \u00f7 1.05 = 1.02857', 12, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(210, 186, 'real rate = 2.86% (exact)', 13, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(210, 226, 'the shortcut 8 \u2212 5 = 3% overshoots', 11.5, c1B.red, 'middle', '700'))
  p.push(macro1BRrect(420, 70, 300, 200, 12, c1B.panel2, c1B.amber, 1.8))
  p.push(macro1BTxt(570, 102, 'WHY IT OVERSHOOTS', 12.5, c1B.ink, 'middle', '700'))
  p.push(macro1BTxt(570, 130, 'exact = (n \u2212 i) \u00f7 (1 + i)', 12.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(570, 158, '= 0.03 \u00f7 1.05 = 0.02857', 12.5, c1B.tealInk, 'middle'))
  p.push(macro1BTxt(570, 186, 'the division by 1+i is the missing step', 11.5, c1B.orange, 'middle', '700'))
  p.push(macro1BTxt(570, 226, 'same overshoot as the growth decomposition', 11.5, c1B.red, 'middle', '700'))
  p.push(macro1BTxt(390, 316, 'quote 2.86% \u2014 and the same division prices every real wage and real return', 12.5, c1B.orange, 'middle', '700'))
  return macro1BSvg(W, H, o.aria, p)
}


/* ------------------------------------------------------------------ */
/* seat C palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1C = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1C = (v: number): number => Math.round(v * 10) / 10

const macro1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-family="${f1C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1CBar = macro1CRect

const macro1CArrow = (x1: number, y1: number, x2: number, y2: number, color = c1C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return macro1CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1C(x2)},${r1C(y2)} ${r1C(bx + px * 4.5)},${r1C(by + py * 4.5)} ${r1C(bx - px * 4.5)},${r1C(by - py * 4.5)}" fill="${color}"/>`
}

const macro1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — measured vs extended GDP (the home ledger) */
const macro1CFig1 = (o: { aria: string }): string => {
  const W = 780, H = 400
  const p: string[] = []
  p.push(macro1CTxt(390, 26, 'the island census: what the market ruler catches, what it misses', 13.5, c1C.ink, 'middle', '700'))
  const base = 310, scale = 0.052
  p.push(macro1CLine(90, base, 690, base, c1C.ink, 1.8))
  p.push(macro1CBar(170, base - 3000 * scale, 160, 3000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(250, base - 3000 * scale - 12, '3,000', 13, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(250, base + 24, 'MEASURED GDP', 12, c1C.tealInk, 'middle', '700'))
  p.push(macro1CBar(440, base - 4200 * scale, 160, 4200 * scale, c1C.orange, c1C.amber, 1.8))
  p.push(macro1CTxt(520, base - 4200 * scale - 12, '4,200', 13, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(520, base + 24, 'EXTENDED GDP', 12, c1C.tealInk, 'middle', '700'))
  /* the 1,200 slice */
  p.push(macro1CBar(440, base - 4200 * scale, 160, 1200 * scale, c1C.amber, c1C.amber, 1.8))
  p.push(macro1CTxt(520, base - 4200 * scale + 600 * scale - 4, 'home ledger', 11, c1C.tealInk, 'middle', '700'))
  p.push(macro1CTxt(390, 372, 'the unpriced 1,200 is 40% of the measured total \u2014 the ruler\u2019s blind spot, drawn to scale', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* B2 — the meal that moves home */
const macro1CFig2 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(macro1CTxt(400, 30, 'the same meal, two ledgers: the boundary decides the count', 13.5, c1C.ink, 'middle', '700'))
  /* left: restaurant */
  p.push(macro1CRrect(60, 80, 300, 190, 12, c1C.panel, c1C.green, 1.8))
  p.push(macro1CTxt(210, 110, 'EATEN AT THE RESTAURANT', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CArrow(140, 160, 280, 160, c1C.green, 2.4))
  p.push(macro1CTxt(210, 148, '\u20b9150', 13, c1C.green, 'middle', '700'))
  p.push(macro1CTxt(210, 186, 'a market transaction', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(210, 208, 'GDP: +150', 12.5, c1C.green, 'middle', '700'))
  p.push(macro1CTxt(210, 242, 'the meal is counted', 11.5, c1C.teal, 'middle'))
  /* right: home */
  p.push(macro1CRrect(440, 80, 300, 190, 12, c1C.panel2, c1C.amber, 1.8))
  p.push(macro1CTxt(590, 110, 'EATEN AT HOME', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CArrow(520, 160, 660, 160, c1C.amber, 2.4, '6 4'))
  p.push(macro1CTxt(590, 148, '\u20b90', 13, c1C.amber, 'middle', '700'))
  p.push(macro1CTxt(590, 186, 'outside the production boundary', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(590, 208, 'GDP: \u2212150', 12.5, c1C.red, 'middle', '700'))
  p.push(macro1CTxt(590, 242, 'the meal is still cooked', 11.5, c1C.teal, 'middle'))
  p.push(macro1CTxt(400, 318, 'the meal is identical; the LEDGER moves \u2014 GDP falls 150 and no one is one meal poorer', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* B3 — twin economies: mean vs median */
const macro1CFig3 = (o: { aria: string }): string => {
  const W = 820, H = 420
  const p: string[] = []
  p.push(macro1CTxt(410, 30, 'twin economies: the same 10,000 mean, different medians', 13.5, c1C.ink, 'middle', '700'))
  const base = 320, scale = 0.02
  /* economy A */
  p.push(macro1CLine(90, base, 380, base, c1C.ink, 1.8))
  p.push(macro1CBar(120, base - 10000 * scale, 60, 10000 * scale, c1C.panel, c1C.amber, 1.8))
  p.push(macro1CTxt(150, base - 10000 * scale - 10, 'mean 10,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CBar(200, base - 4000 * scale, 60, 4000 * scale, c1C.red, c1C.amber, 1.8))
  p.push(macro1CTxt(230, base - 4000 * scale - 10, 'median 4,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(235, base + 22, 'ECONOMY A', 12, c1C.tealInk, 'middle', '700'))
  p.push(macro1CTxt(235, base + 42, 'median/mean = 0.4', 11, c1C.teal, 'middle'))
  /* economy B */
  p.push(macro1CLine(450, base, 740, base, c1C.ink, 1.8))
  p.push(macro1CBar(480, base - 10000 * scale, 60, 10000 * scale, c1C.panel, c1C.amber, 1.8))
  p.push(macro1CTxt(510, base - 10000 * scale - 10, 'mean 10,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CBar(560, base - 8000 * scale, 60, 8000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(590, base - 8000 * scale - 10, 'median 8,000', 11.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(595, base + 22, 'ECONOMY B', 12, c1C.tealInk, 'middle', '700'))
  p.push(macro1CTxt(595, base + 42, 'median/mean = 0.8', 11, c1C.teal, 'middle'))
  p.push(macro1CTxt(410, 394, 'the mean is blind to the spread \u2014 the median/mean ratio is the one-number spread probe', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* B4 — the four blind spots */
const macro1CFig4 = (o: { aria: string }): string => {
  const W = 820, H = 440
  const p: string[] = []
  p.push(macro1CTxt(410, 30, 'the four blind spots: what the production census cannot see', 13.5, c1C.ink, 'middle', '700'))
  const quads: Array<[number, number, string, string, string, string]> = [
    [70, 70, 'THE HOME LEDGER', 'unpriced production: cooking, care, own-account work \u2014 outside the market boundary', c1C.panel, c1C.green],
    [430, 70, 'THE SPREAD', 'GDP per capita is a MEAN; the median and the distribution are invisible to it', c1C.panel2, c1C.amber],
    [70, 240, 'THE DAMAGE', 'externalities: pollution harms unbooked; cleanup spending books as PRODUCTION', c1C.panel2, c1C.amber],
    [430, 240, 'THE COMPOSITION', 'the rupees\u2019 USE is invisible: same GDP for schools or for armaments', c1C.panel, c1C.green],
  ]
  for (const [qx, qy, big, small, fill, stroke] of quads) {
    p.push(macro1CRrect(qx, qy, 320, 130, 12, fill, stroke, 1.8))
    p.push(macro1CTxt(qx + 160, qy + 34, big, 12.5, c1C.ink, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 44) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.forEach((l, k) => p.push(macro1CTxt(qx + 160, qy + 62 + k * 19, l, 10.5, c1C.tealInk, 'middle')))
  }
  p.push(macro1CTxt(410, 414, 'four questions to ask of any GDP figure: boundary? spread? damage? composition?', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* S1 — the +40% arithmetic panel */
const macro1CSol1 = (o: { aria: string }): string => {
  const W = 760, H = 340
  const p: string[] = []
  p.push(macro1CTxt(380, 30, 'the home-ledger arithmetic: 3,000 + 1,200 = 4,200 (+40%)', 13.5, c1C.ink, 'middle', '700'))
  p.push(macro1CRrect(80, 80, 280, 150, 12, c1C.panel, c1C.green, 1.8))
  p.push(macro1CTxt(220, 112, 'MEASURED', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(220, 140, 'market production: 3,000', 12, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(220, 166, 'unpriced home ledger: 1,200', 12, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(220, 200, 'extension: +40.0%', 13.5, c1C.orange, 'middle', '700'))
  p.push(macro1CRrect(420, 80, 280, 150, 12, c1C.panel2, c1C.amber, 1.8))
  p.push(macro1CTxt(560, 112, 'THE RATIO', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(560, 140, '1,200 \u00f7 3,000 = 0.40', 12.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(560, 166, 'extended = 3,000 \u00d7 1.40 = 4,200', 12.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(560, 200, 'the blind spot scales with the economy', 11.5, c1C.orange, 'middle', '700'))
  p.push(macro1CTxt(380, 290, 'the SIZE of the blind spot \u2014 not just its existence \u2014 is the exam answer', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* S2 — the externality ledger */
const macro1CSol2 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(macro1CTxt(390, 30, 'the externality ledger: the harm is unbilled, the cleanup is billed', 13.5, c1C.ink, 'middle', '700'))
  const base = 280, scale = 0.06
  p.push(macro1CLine(90, base, 690, base, c1C.ink, 1.8))
  p.push(macro1CBar(150, base - 3000 * scale, 110, 3000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(205, base - 3000 * scale - 10, '3,000', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(205, base + 22, 'measured GDP', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CBar(340, base - 2700 * scale, 110, 2700 * scale, c1C.teal, c1C.amber, 1.8))
  p.push(macro1CTxt(395, base - 2700 * scale - 10, '2,700', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(395, base + 22, 'damage-adjusted', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CBar(530, base - 300 * scale, 110, 300 * scale, c1C.red, c1C.amber, 1.8))
  p.push(macro1CTxt(585, base - 300 * scale - 10, '300', 12.5, c1C.red, 'middle', '700'))
  p.push(macro1CTxt(585, base + 22, 'unbooked harm', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(390, 330, 'the 300 of cleanup spending would ADD to GDP \u2014 the ledger can double-count harm as production', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}

/* S3 — the composition census */
const macro1CSol3 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(macro1CTxt(390, 30, 'the composition census: 2,000 for schools, 2,000 for tanks \u2014 one GDP', 13.5, c1C.ink, 'middle', '700'))
  const base = 260, scale = 0.06
  p.push(macro1CLine(90, base, 690, base, c1C.ink, 1.8))
  p.push(macro1CBar(170, base - 2000 * scale, 120, 2000 * scale, c1C.green, c1C.amber, 1.8))
  p.push(macro1CTxt(230, base - 2000 * scale - 10, '2,000', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(230, base + 22, 'schools', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CBar(490, base - 2000 * scale, 120, 2000 * scale, c1C.red, c1C.amber, 1.8))
  p.push(macro1CTxt(550, base - 2000 * scale - 10, '2,000', 12.5, c1C.ink, 'middle', '700'))
  p.push(macro1CTxt(550, base + 22, 'tanks', 11.5, c1C.tealInk, 'middle'))
  p.push(macro1CTxt(390, 310, 'GDP is a PRODUCTION census \u2014 it counts the rupees, not their use; the reader must supply the judgement', 12.5, c1C.orange, 'middle', '700'))
  return macro1CSvg(W, H, o.aria, p)
}


/* ------------------------------------------------------------------ */
/* seat D palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1D = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1D = (v: number): number => Math.round(v * 10) / 10

const macro1DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1D(x)}" y="${r1D(y)}" font-family="${f1D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro1DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1D(x1)}" y1="${r1D(y1)}" x2="${r1D(x2)}" y2="${r1D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro1DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const macro1DBar = macro1DRect

const macro1DDot = (x: number, y: number, color = c1D.ink, r = 4): string =>
  `<circle cx="${r1D(x)}" cy="${r1D(y)}" r="${r}" fill="${color}"/>`

const macro1DArrow = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return macro1DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1D(x2)},${r1D(y2)} ${r1D(bx + px * 4.5)},${r1D(by + py * 4.5)} ${r1D(bx - px * 4.5)},${r1D(by - py * 4.5)}" fill="${color}"/>`
}

const macro1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the base-year ladder 1948-49 → 2022-23 */
const macro1DFig1 = (o: { aria: string }): string => {
  const W = 880, H = 300
  const p: string[] = []
  p.push(macro1DTxt(440, 30, 'the base-year ladder: nine rulers since 1948-49', 13.5, c1D.ink, 'middle', '700'))
  const bases: Array<[string, string]> = [
    ['1948-49', 'CSO\u2019s first'],
    ['1960-61', 'second reset'],
    ['1970-71', 'third'],
    ['1980-81', 'fourth'],
    ['1993-94', 'fifth'],
    ['1999-2000', 'sixth'],
    ['2004-05', 'seventh'],
    ['2011-12', 'eighth \u2014 2015'],
    ['2022-23', 'ninth \u2014 2026'],
  ]
  const y = 170, x0 = 70, dx = 92
  p.push(macro1DLine(40, y, 850, y, c1D.ink, 2))
  bases.forEach(([label, note], k) => {
    const x = x0 + k * dx
    p.push(macro1DDot(x, y, k === 7 ? c1D.amber : k === 8 ? c1D.orange : c1D.green, k >= 7 ? 7 : 5))
    const words = label.split('-')
    p.push(macro1DTxt(x, y - 34, words[0], 11.5, c1D.ink, 'middle', '700'))
    p.push(macro1DTxt(x, y - 20, words[1] ? `\u2013${words[1]}` : '', 11.5, c1D.ink, 'middle', '700'))
    p.push(macro1DTxt(x, y + 24, note, 9.5, k >= 7 ? c1D.orange : c1D.tealInk, 'middle'))
    if (k < bases.length - 1) p.push(macro1DArrow(x + 8, y, x + dx - 8, y, c1D.faint, 1.6))
  })
  p.push(macro1DTxt(440, 250, 'each rung re-chooses the ruler: the basket, the sources, the prices a real series is measured against', 12, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(440, 272, 'the eighth (2011-12) ran from 2015; the ninth (2022-23) arrived 27 February 2026', 11.5, c1D.tealInk, 'middle'))
  return macro1DSvg(W, H, o.aria, p)
}

/* B2 — the identity stack 300.22 + 30.46 = 330.68 */
const macro1DFig2 = (o: { aria: string }): string => {
  const W = 780, H = 420
  const p: string[] = []
  p.push(macro1DTxt(390, 30, 'the FY25 nominal stack: GVA at basic prices plus net product taxes', 13.5, c1D.ink, 'middle', '700'))
  const base = 320, scale = 0.0011
  p.push(macro1DLine(90, base, 690, base, c1D.ink, 1.8))
  p.push(macro1DBar(150, base - 300.22 * scale, 170, 300.22 * scale, c1D.green, c1D.amber, 1.8))
  p.push(macro1DTxt(235, base - 300.22 * scale - 12, '300.22', 13, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(235, base + 24, 'GVA at basic prices', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DBar(360, base - 30.46 * scale, 120, 30.46 * scale, c1D.amber, c1D.amber, 1.8))
  p.push(macro1DTxt(420, base - 30.46 * scale - 12, '30.46', 12.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(420, base + 24, 'net product taxes', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DBar(510, base - 330.68 * scale, 170, 330.68 * scale, c1D.orange, c1D.amber, 1.8))
  p.push(macro1DTxt(595, base - 330.68 * scale - 12, '330.68', 13.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(595, base + 24, 'GDP at market prices', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DArrow(330, base - 15, 500, base - 15, c1D.amber, 2))
  p.push(macro1DTxt(415, base - 30, 'stacks to', 11, c1D.amber, 'middle', '700'))
  p.push(macro1DTxt(390, 390, '300.22 + 30.46 = 330.68 exactly \u2014 the production/income approach\u2019s bridge to the expenditure total', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* B3 — the institutional timeline */
const macro1DFig3 = (o: { aria: string }): string => {
  const W = 880, H = 330
  const p: string[] = []
  p.push(macro1DTxt(440, 30, 'the institutional register: from the National Income Committee to the NSO', 13.5, c1D.ink, 'middle', '700'))
  const y = 180
  p.push(macro1DLine(50, y, 830, y, c1D.ink, 2))
  const marks: Array<[number, string, string, string]> = [
    [120, '1949', 'National Income Committee', 'P.C. Mahalanobis chairs; the first methodology'],
    [320, '1951', 'CSO set up', 'the Central Statistical Organisation'],
    [520, '1950', 'NSSO founded', 'the survey arm for household data'],
    [700, '2019', 'NSO formed', 'CSO + NSSO merged under MoSPI'],
  ]
  for (const [x, yr, big, small] of marks) {
    p.push(macro1DDot(x, y, c1D.green, 6))
    p.push(macro1DTxt(x, y - 40, yr, 13, c1D.ink, 'middle', '700'))
    p.push(macro1DTxt(x, y - 22, big, 11, c1D.orange, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 26) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 2).forEach((l, k) => p.push(macro1DTxt(x, y + 22 + k * 16, l, 9.5, c1D.tealInk, 'middle')))
  }
  p.push(macro1DTxt(440, 292, 'one methodology committee, two statistical bodies, one 2019 merger \u2014 the houses India\u2019s numbers live in', 12, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* B4 — the FY25 sector growth bars */
const macro1DFig4 = (o: { aria: string }): string => {
  const W = 800, H = 620
  const p: string[] = []
  p.push(macro1DTxt(400, 30, 'FY 2024-25 (PE): real GVA growth by sector, the press note\u2019s own bars', 13.5, c1D.ink, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['construction', 9.4, c1D.orange],
    ['public admin, defence', 8.9, c1D.amber],
    ['financial, real estate', 7.2, c1D.teal],
    ['PRIMARY (agri, mining)', 4.4, c1D.green],
  ]
  const base = 130, x0 = 260, rowH = 62
  p.push(macro1DLine(x0, base - 20, x0, base + rows.length * rowH + 4, c1D.ink, 1.8))
  rows.forEach(([name, v, col], k) => {
    const y = base + k * rowH
    const w = v * 28
    p.push(macro1DBar(x0, y - 16, w, 28, col, c1D.amber, 1.6))
    p.push(macro1DTxt(x0 + w + 8, y + 4, `${v}%`, 12.5, c1D.ink, 'start', '700'))
    p.push(macro1DTxt(x0 - 10, y + 4, name, 11, c1D.tealInk, 'end'))
  })
  p.push(macro1DTxt(400, 490, 'the construction boom (9.4%) and the primary drag (4.4%)', 12.5, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(400, 514, 'bracket the year\u2019s 6.4% GVA growth', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* S1 — the net-taxes arithmetic */
const macro1DSol1 = (o: { aria: string }): string => {
  const W = 760, H = 340
  const p: string[] = []
  p.push(macro1DTxt(380, 30, 'net product taxes = 330.68 \u2212 300.22 = 30.46 lakh crore', 13.5, c1D.ink, 'middle', '700'))
  p.push(macro1DRrect(80, 80, 280, 170, 12, c1D.panel, c1D.green, 1.8))
  p.push(macro1DTxt(220, 112, 'PRODUCT TAXES IN', 12.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(220, 138, 'excise, GST / sales tax', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(220, 158, 'import and export duties', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(220, 196, 'MINUS product subsidies:', 11.5, c1D.red, 'middle', '700'))
  p.push(macro1DTxt(220, 216, 'food, petroleum, fertilizer', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DRrect(420, 80, 280, 170, 12, c1D.panel2, c1D.amber, 1.8))
  p.push(macro1DTxt(560, 112, 'THE ARITHMETIC', 12.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(560, 140, 'GDP at market prices: 330.68', 12, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(560, 160, 'GVA at basic prices: 300.22', 12, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(560, 196, 'difference: 30.46', 13.5, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(560, 224, '= net product taxes (the stack\u2019s wedge)', 11, c1D.orange, 'middle', '700'))
  p.push(macro1DTxt(380, 300, 'the wedge is where the tax system lives inside the national accounts', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* S2 — the identity-chain derivation graphic */
const macro1DSol2 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(macro1DTxt(400, 30, 'the two bridges: factor cost \u2192 basic prices \u2192 market prices', 13.5, c1D.ink, 'middle', '700'))
  p.push(macro1DRrect(90, 80, 200, 90, 12, c1D.panel, c1D.green, 1.8))
  p.push(macro1DTxt(190, 118, 'GVA at FACTOR COST', 11.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(190, 142, 'what the factors receive', 10, c1D.tealInk, 'middle'))
  p.push(macro1DArrow(300, 125, 330, 125, c1D.amber, 2.2))
  p.push(macro1DTxt(315, 174, 'bridge 1', 9.5, c1D.amber, 'middle', '700'))
  p.push(macro1DRrect(335, 80, 200, 90, 12, c1D.panel, c1D.green, 1.8))
  p.push(macro1DTxt(435, 118, 'GVA at BASIC PRICES', 11.5, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(435, 142, 'the producer\u2019s receipt', 10, c1D.tealInk, 'middle'))
  p.push(macro1DArrow(545, 125, 575, 125, c1D.amber, 2.2))
  p.push(macro1DTxt(560, 174, 'bridge 2', 9.5, c1D.amber, 'middle', '700'))
  p.push(macro1DRrect(580, 80, 200, 90, 12, c1D.orange, c1D.amber, 1.8))
  // white-on-orange labels ride RAW (no halo — the halo thickens white glyphs into a smudge)
  p.push(`<text x="680" y="118" font-family="${f1D}" font-size="11.5" fill="${c1D.white}" text-anchor="middle" font-weight="700">GDP at MARKET PRICES</text>`)
  p.push(`<text x="680" y="142" font-family="${f1D}" font-size="10" fill="${c1D.white}" text-anchor="middle">what the buyer pays</text>`)
  p.push(macro1DLine(90, 210, 780, 210, c1D.sep, 1.6))
  p.push(macro1DTxt(400, 240, 'bridge 1: GVA at factor cost + production taxes \u2212 production subsidies = GVA at basic prices', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 262, 'bridge 2: GVA at basic prices + product taxes \u2212 product subsidies = GDP at market prices', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 292, 'production taxes: land revenue, stamps and registration fees, profession tax', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 314, 'production subsidies: Railway subsidies, input subsidies to farmers', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 336, 'product taxes: excise, GST / sales tax, import-export duties \u00b7 product subsidies: food, petroleum, fertilizer', 11.5, c1D.tealInk, 'middle'))
  p.push(macro1DTxt(400, 374, 'the first bridge is about PRODUCTION; the second is about PRODUCTS \u2014 name which you are crossing', 12.5, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

/* S3 — old vs new series same-year bars */
const macro1DSol3 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(macro1DTxt(390, 30, 'FY 2024-25 nominal GDP: the same year on two rulers', 13.5, c1D.ink, 'middle', '700'))
  const base = 280, scale = 0.0011
  p.push(macro1DLine(90, base, 690, base, c1D.ink, 1.8))
  p.push(macro1DBar(160, base - 330.68 * scale, 160, 330.68 * scale, c1D.amber, c1D.amber, 1.8))
  p.push(macro1DTxt(240, base - 330.68 * scale - 12, '330.68', 13, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(240, base + 24, 'old series', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DTxt(240, base + 42, 'base 2011-12', 10.5, c1D.teal, 'middle'))
  p.push(macro1DBar(450, base - 318.07 * scale, 160, 318.07 * scale, c1D.orange, c1D.amber, 1.8))
  p.push(macro1DTxt(530, base - 318.07 * scale - 12, '318.07', 13, c1D.ink, 'middle', '700'))
  p.push(macro1DTxt(530, base + 24, 'new series', 12, c1D.tealInk, 'middle', '700'))
  p.push(macro1DTxt(530, base + 42, 'base 2022-23', 10.5, c1D.teal, 'middle'))
  p.push(macro1DLine(335, base - 330.68 * scale, 445, base - 318.07 * scale, c1D.tealInk, 1.6, '6 4'))
  p.push(macro1DTxt(390, 340, 'the 12.61 lakh crore gap is the rebase\u2019s rewrite \u2014 basket re-weighting and revised sources, not a shrinking economy', 12, c1D.orange, 'middle', '700'))
  return macro1DSvg(W, H, o.aria, p)
}

export const lessonMacro1A: Lesson = {
  id: 'macro-nia-three-lenses',
  number: '1.1',
  title: 'The Three Lenses',
  concepts: [
    'circular flow of income',
    'value added method',
    'expenditure method Y = C + I + G + NX',
    'income method',
    'double counting',
    'leakages and injections',
    'GDP, GNI, NNI chain',
    'final versus intermediate goods',
  ],
  objectives: [
    'State the circular flow for a two-sector economy and identify the four money streams and the two markets',
    'Define value added formally and compute it for any production chain, exposing the double-counting trap arithmetically',
    'Assemble GDP by the expenditure identity Y = C + I + G + NX and read the official Indian expenditure table row by row',
    'Assemble GDP by the income method and explain why the three lenses must agree, deriving the leakages-equal-injections identity',
    'Distinguish GDP, GNI and NNI, and convert the national totals into per-capita magnitudes with their honest limitations',
  ],
  prerequisites: ['fecon-the-circular-flow'],
  sources: ['ncert-12-macro-leec102', 'mospi-pe-fy2024-25', 'ugc-net-econ-syllabus'],
  blocks: [
    { kind: 'heading', text: 'Why one number has three doors' },
    {
      kind: 'para',
      text: 'Macroeconomics begins with a single, deceptively simple bookkeeping question: how large is the economy? The answer — gross domestic product, GDP — is one number for one year. Yet that one number can be reached through three different doors, and the doors must open onto the same room. We may ask who SPENT on the year\u2019s final output (the expenditure lens). We may ask who EARNED income while producing it (the income lens). We may ask who, firm by firm, ADDED value in producing it (the value-added lens). Three questions, three measurement procedures, one answer — and the fact that all three must agree is not a coincidence but an accounting identity, the deepest single fact in national income accounting.',
    },
    {
      kind: 'para',
      text: 'This lesson builds the three doors carefully and then shows they meet. The ground was laid in the foundation course\u2019s circular flow (see the prerequisite chip above), but the foundation sketched the loop; here we measure it. Every rupee in the loop is counted exactly once, and the whole craft of the chapter is to design conventions — final versus intermediate goods, market versus non-market activity — that make the once-only counting actually work. When the conventions work, the three lenses give one GDP. When they are misapplied, we get the double-counting disease, which we will catch in flagrante in section three.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Gross domestic product (GDP)',
      text: 'GDP is said to be the market value of all FINAL goods and services produced within a country\u2019s domestic territory during an accounting year. Thus, $\\text{GDP} \\equiv \\text{market value} \\times \\text{final output}$. Three words carry the definition: market value (the prices do the adding), final (the intermediate layer is excluded), and domestic territory (produced HERE, whoever owns the producer).',
    },
    {
      kind: 'para',
      text: 'Figure 1 draws the loop that the whole chapter measures. Two actors — households and firms — trade in two markets — the goods market and the factor market. Four streams flow: factor services go one way, factor incomes return; final expenditure goes one way, goods and services return. Notice what the picture does NOT show: no banks, no government, no borders. The two-sector economy is a teaching device, and a good one — every complication the rest of this chapter adds (government, the rest of the world, saving) hangs off this skeleton.',
    },
    {
      kind: 'figure',
      caption: 'The circular flow of a two-sector economy. Households supply factor services through the factor market and receive wages, rent, interest and profit; firms use those factors to produce final goods, sold through the goods market against household expenditure. The upper arrows carry real flows, the lower arrows money flows — and the loop\u2019s total is the same however you enter it.',
      svg: macro1AFig1({ aria: 'A circular flow diagram: households and firms trade through a goods market and a factor market; four labelled arrows carry factor services, factor incomes, final expenditure and goods and services; a footnote states that the three lenses read one total.' }),
    },
    {
      kind: 'heading', text: 'The circular flow at depth' },
    {
      kind: 'para',
      text: 'Walk the loop once, slowly. Households own the factors of production — labour, land, capital and enterprise — because it is people who ultimately supply work hours, plots, savings and risk-taking. They sell factor SERVICES to firms through the factor market. Firms pay for what they hire: wages for labour, rent for land, interest for capital, profit for enterprise. Those four payments are the income lens waiting to happen. The firms combine the factors into final goods and sell them through the goods market; households buy them with the very income they just earned. That expenditure is the expenditure lens. And each firm, in producing, adds value to what it bought from other firms — the value-added lens. One loop, three readings.',
    },
    {
      kind: 'para',
      text: 'The real economy leaks and refills. Not all income is spent: households SAVE part of it, taxes take part of it, and some spending flows to imports. Not all expenditure comes from households: firms INVEST, government spends, foreigners buy exports. The saved-taxed-imported trio are called LEAKAGES; the investment-government-exports trio are called INJECTIONS. In equilibrium the leaks and the refills must balance — a fact we derive in section six, not assume. The four arrows of Figure 1 grow extra channels, but the loop\u2019s logic is unchanged.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Leakage (i): saving $S$ — income earned but not spent on this year\u2019s goods.',
        'Leakage (ii): taxes $T$ — income diverted to the government\u2019s ledger before any spending decision.',
        'Leakage (iii): imports $M$ — expenditure that leaks abroad to foreign producers.',
        'Injection (i): investment $I$ — firms\u2019 spending on new capital, refilling the loop.',
        'Injection (ii): government spending $G$ — the state\u2019s refilling of the loop.',
        'Injection (iii): exports $X$ — foreign refilling, spending that enters the domestic loop from outside.',
      ],
    },
    {
      kind: 'para',
      text: 'Keep the real flows and money flows distinct in your head, because exams attack exactly there. The services and the goods flow one way; the money that pays for them flows back. GDP counts the MONEY flows (at market prices), because money makes heterogeneous outputs commensurable — ten tonnes of wheat and one haircut cannot be added as things, but their prices add cleanly. That is the force of the definition\u2019s phrase market value: prices are the common currency in which the economy\u2019s heterogeneous output becomes one number.',
    },
    {
      kind: 'para',
      text: 'Notice who the two actors are BY FUNCTION, not by name. A household is any final consumer plus any factor owner: a family, certainly, but also an individual landlord and a sole proprietor\u2019s evening hours. A firm is any production unit that hires factors and sells output: a steel plant, certainly, but also a freelance tutor operating as a one-person enterprise. The two-sector economy thus already contains almost every real transaction; what it suppresses is only the financial middleman machinery, the state, and the border. That is why the teaching loop is drawn with two boxes and not five.',
    },
    {
      kind: 'para',
      text: 'The loop also explains why GDP is a FLOW, not a stock. GDP measures the value circulating PER YEAR — the rate at which the loop carries value past a fixed point, like a river measured in litres per second, not the water standing in the lake. Wealth (a stock) and income (a flow) are different animals, and confusing them is a classic exam trap: a rich country is not the one with a big lake but the one with a fast river. Every magnitude in this chapter — GDP, GNI, NNI, consumption, investment — is a flow over the accounting year, and the tables that carry them are labelled accordingly.',
    },
    {
      kind: 'para',
      text: 'The loop\u2019s two markets also carry the chapter\u2019s first names for prices. In the goods market the price system tags every final good with the market value the definition needs; in the factor market the price system pays wages, rent and interest — the very incomes the third lens collects. The circular flow is thus also the map of WHERE prices live, and later chapters (the deflator’s index arithmetic, the Keynesian cross’s multiplier) are simply about what happens when one market’s prices move against the other’s.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the loop’s two sides cannot drift apart',
      text: 'Every transaction in the loop has two ends recorded simultaneously: what the buyer pays is exactly what the seller receives. The loop is a double-entry system in the large — one economy, one set of books — so the expenditure side and the income side are the same ledger read from opposite covers. This is the a priori reason the three lenses cannot disagree, whatever the meters report.',
    },
    { kind: 'heading', text: 'Lens one — the value-added method' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Value added',
      text: 'The value added of a firm is said to be the value of its output minus the value of the intermediate goods it consumed in producing that output. Thus, $\\text{VA} \\equiv \\text{output} - \\text{intermediate consumption}$. Intermediate goods are said to be goods bought RESALE or for further processing — they are this year\u2019s output of some other firm.',
    },
    {
      kind: 'para',
      text: 'The disease the lens cures is double counting. If GDP summed every firm\u2019s output, the value of the wheat would count once in the farm\u2019s output, again inside the mill\u2019s flour, again inside the bakery\u2019s bread — three times in one loaf. The cure is surgical: each firm reports only what it ADDED, so the intermediate layer is subtracted at exactly the stage where it re-enters. Figure 2 runs the canonical three-firm chain, our own numbers: a farm sells wheat worth ₹500 (it bought no intermediates, so its value added is the full 500); a mill buys the wheat for 500, mills it into flour, sells the flour for 1,100 — value added 600; a bakery buys the flour for 1,100, bakes bread, sells the bread for 1,800 — value added 700.',
    },
    {
      kind: 'figure',
      caption: 'The three-firm value-added chain. Each panel shows output, the intermediate purchase it nets out, and the value added that survives: 500 + 600 + 700 = 1,800 — exactly the price of the final bread. Summing outputs instead would report 3,400 and count the same grain twice over.',
      svg: macro1AFig2({ aria: 'Three panels — farm, mill, bakery — each showing output minus intermediates equals value added: 500, 600 and 700; below, three bars of those heights sum to 1,800, the bread\u2019s final price.' }),
    },
    {
      kind: 'para',
      text: 'Now catch the disease in flagrante. Sum the OUTPUTS: $500 + 1{,}100 + 1{,}800 = 3{,}400$. Sum the value added: $500 + 600 + 700 = 1{,}800$. The gap is $3{,}400 - 1{,}800 = 1{,}600$ — which is precisely the total of intermediate purchases, $500 + 1{,}100$. The overcount is not noise; it is the intermediates counted at every downstream stage they enter. The value-added method is thus not one method among others but the DEFINITION of what GDP means: the year\u2019s fresh production, with nothing counted twice.',
    },
    {
      kind: 'derivation',
      title: 'The sum of value added equals the value of final output',
      statement: 'Claim: for any production chain ending in final goods, the sum of the stages\u2019 value added equals the value of the final goods sold.',
      steps: [
        { label: 'Setup', explanation: 'Chain the goods through stages $1$ to $n$, stage $i$ buying intermediates worth $m_i$ from stage $i-1$ and selling output $o_i$. The final good is $o_n$.' },
        { label: 'Telescoping sum', explanation: 'Each stage\u2019s value added is $VA_i = o_i - m_i$. But each intermediate purchase is the previous stage\u2019s sale: $m_i = o_{i-1}$. So $\\sum VA_i = o_n - o_0$ where $o_0$ is any initial imported input — zero in the closed chain.' },
        { label: 'Collapse', explanation: 'The sum telescopes: $\\sum_{i=1}^{n} (o_i - o_{i-1}) = o_n - o_0 = o_n$. Every intermediate value cancels against the stage that produced it.' },
      ],
      result: 'Hence $\\sum VA_i = o_n$: the chain\u2019s total value added is the final good\u2019s value, exactly — in our chain, $500 + 600 + 700 = 1{,}800$. For example, this is why GDP may be read either as Σ value added or as final expenditure, and why both readings must give the same number.',
    },
    {
      kind: 'para',
      text: 'Two boundary judgements make the lens work in practice, and both are exam favourites. First, the final-versus-intermediate distinction is a matter of USE, not of the good itself: flour sold to a household for home baking is a FINAL good; the same flour sold to a restaurant is an INTERMEDIATE good. Second, inventories are treated as if the firm sold them to itself: unsold output counts in this year\u2019s GDP as inventory investment, so that production is dated when it happens, not when it sells. Both judgements keep the once-only rule intact across the year\u2019s messy timing.',
    },
    {
      kind: 'para',
      text: 'A caution on the word GROSS, which the chain arithmetic quietly teaches. Value added as defined above is GROSS of depreciation: the bakery\u2019s ₹700 includes the wearing-out of its ovens, which no purchase invoice records. Net value added deducts depreciation and is the stricter measure of fresh value created; official tables publish BOTH, gross first for comparability with revenue data, net first for welfare honesty. The aggregate ladder’s GNI-to-NNI step in section six is exactly this distinction scaled to the whole economy — the same rupee-shaped idea, one letter deeper.',
    },
    {
      kind: 'para',
      text: 'The lens rewards one habit that exercises drill well: naming the stage where each intermediate dies. In any chain question, walk the goods and say, at each arrow, which purchase is being cancelled by which sale — the wheat’s value dies in the mill’s subtraction, the flour’s in the bakery’s. Questions that LOOK like new arithmetic (a fourth stage added, a firm buying from two suppliers, an import entering mid-chain) all resolve by the same walk, and the answer falls out of the telescoping rather than of a formula to memorise.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The second-hand trap',
      text: 'The sale of a USED good adds nothing to this year\u2019s GDP: it was counted when produced. The commission paid to the dealer THIS year is fresh production — a service — and counts. Same for second-hand houses: the house is old output; the agent\u2019s fee and the year\u2019s construction are new. Exams word this as “the sale of an old car” — the answer is the dealer\u2019s margin, never the car\u2019s price.',
    },
    {
      kind: 'para',
      text: 'The chain arithmetic generalises to any shape of production — that is the method\u2019s strength. A long chain, a branching one (one farm, many mills), or a loop that imports an input from abroad all collapse the same way, because the telescoping depends only on each intermediate being SOMEONE\u2019S output this year. Imported intermediates are the one refinement: their value enters domestic value added as a subtraction with no domestic stage to cancel against, so the books add an import row instead — a foretaste of the expenditure lens\u2019s $-M$ term.',
    },
    {
      kind: 'para',
      text: 'The lens also explains what governments actually PUBLISH. India\u2019s official tables report gross value added by economic activity — agriculture, manufacturing, construction, trade, public administration — because the value-added side is where the production censuses live. The next book\u2019s growth headlines (\u201cconstruction grew 9.4%\u201d) are value-added growth rates; the expenditure lens then shows WHO bought that production. The two sides are complementary lenses, not rival estimates.',
    },
    {
      kind: 'example',
      title: 'Value added along a branching chain: one farm, two downstream buyers',
      statement: 'A farm sells wheat worth \u20b9600 to a flour mill (which sells flour for \u20b91,150) and vegetables worth \u20b9400 directly to households. Compute the economy\u2019s GDP by the value-added lens.',
      steps: [
        'Farm: total output $600 + 400 = 1{,}000$; no intermediates; $VA = 1{,}000$.',
        'Mill: buys wheat 600, sells flour 1,150, so $VA = 1{,}150 - 600 = 550$.',
        'Household purchases of vegetables are final sales by the farm already counted in its output — no new stage.',
        'Hence GDP $= 1{,}000 + 550 = 1{,}550$, which also equals the final expenditures: flour $1{,}150$ + vegetables $400$.',
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The value-added lens is the definition, not a convenience',
      text: 'GDP IS the sum of value added — the expenditure and income lenses are two other WINDOWS on that sum, guaranteed to agree because of who pays whom. Any exam question that asks which of the following is the definition of GDP turns on exactly this ranking: \u03a3 value added defines; the other two lenses measure.',
    },
    { kind: 'heading', text: 'Lens two — the expenditure method' },
    {
      kind: 'para',
      text: 'Turn to the demand side. Every rupee of final output is bought by someone, and the buyers fall into four clean camps: households (consumption), firms (investment), government, and the rest of the world (net exports). The expenditure lens simply adds the four camps\u2019 purchases of FINAL output.',
    },
    {
      kind: 'equation',
      latex: 'Y \\equiv C + I + G + (X - M)',
      tag: 1,
      note: 'where $C$ is private final consumption, $I$ gross investment, $G$ government final consumption, $X$ exports and $M$ imports; net exports $NX = X - M$ may be negative.',
    },
    {
      kind: 'para',
      text: 'Work our own small economy: $C = 6{,}200$, $I = 1{,}750$, $G = 1{,}480$, exports $X = 940$, imports $M = 1{,}170$. Net exports are $940 - 1{,}170 = -230$ — this economy buys more from abroad than it sells. Then $Y = 6{,}200 + 1{,}750 + 1{,}480 - 230 = 9{,}200$. Two reading rules. First, IMPORTS are subtracted because $C$, $I$ and $G$ as measured include imported goods; subtracting $M$ removes the layer that was NOT domestic production. Second, INVESTMENT here means physical capital formation — machines, buildings, inventories — not financial purchases: buying shares transfers ownership, it builds nothing.',
    },
    {
      kind: 'para',
      text: 'India\u2019s official press notes publish exactly this table, and reading it is a skill every exam tests. The May 2025 Provisional Estimates give the REAL (constant-price) expenditure side for FY 2024-25 in ₹ crore: private consumption PFCE $1{,}06{,}19{,}579$; government consumption GFCE $17{,}07{,}730$; fixed capital formation GFCF $63{,}33{,}084$; changes in stocks $3{,}19{,}228$; valuables $2{,}70{,}758$; exports $40{,}68{,}098$; imports $42{,}29{,}390$; and statistical discrepancies $-2{,}92{,}131$. The official identity has seven spending rows, not four — India\u2019s tables split investment into fixed capital, stock changes and valuables, and admit a discrepancy row because the three lenses are measured, not assumed:',
    },
    {
      kind: 'equation',
      latex: '\\text{GDP} = \\text{PFCE} + \\text{GFCE} + \\text{GFCF} + \\text{CIS} + \\text{Valuables} + \\text{Exports} - \\text{Imports} + \\text{Discrepancies}',
      tag: 2,
      note: 'the official expenditure-approach line of the MoSPI press note; check it: the seven rows sum to $1{,}87{,}96{,}955$ crore of real GDP up to one crore of rounding.',
    },
    {
      kind: 'figure',
      caption: 'The official FY 2024-25 expenditure shares of real GDP (PE, base 2011-12). Private consumption 56.5%, fixed investment 33.7%, government 9.1%; exports 21.6% against imports 22.5% give net exports of −0.9%. The bars are drawn to scale against the share axis; the two negative rows are the subtraction the identity performs.',
      svg: macro1AFig3({ aria: 'A horizontal bar panel of India FY 2024-25 expenditure shares: private consumption 56.5 percent, fixed investment 33.7, government 9.1, exports 21.6, imports minus 22.5, stock changes 1.7, valuables 1.4, discrepancies minus 1.6; footnote: net exports minus 0.9 percent of GDP.' }),
    },
    {
      kind: 'para',
      text: 'Read the shares as the economy\u2019s character. Consumption at $56.5\\%$ dominates; investment at $33.7\\%$ is high by world standards, the sign of a build-out economy; government at $9.1\\%$ is the state\u2019s direct footprint (its transfers move THROUGH households instead). Net exports of $-0.9\\%$ say the country produces slightly less than it absorbs at this vintage, financed by the capital account — one number, no drama, exactly what the identity is for. When a paper quotes “consumption-driven growth”, THIS is the table it is quoting.',
    },
    {
      kind: 'table',
      caption: 'The official real expenditure table, FY 2024-25 PE (base 2011-12), ₹ crore — the seven spending rows and the reconciliation to GDP.',
      head: ['Row', 'Component', '₹ crore (real)', 'Share of GDP (%)'],
      rows: [
        ['1', 'PFCE — private final consumption', '1,06,19,579', '56.5'],
        ['2', 'GFCE — government final consumption', '17,07,730', '9.1'],
        ['3', 'GFCF — gross fixed capital formation', '63,33,084', '33.7'],
        ['4', 'Changes in stocks (CIS)', '3,19,228', '1.7'],
        ['5', 'Valuables', '2,70,758', '1.4'],
        ['6', 'Exports', '40,68,098', '21.6'],
        ['7', 'Imports', '42,29,390', '22.5'],
        ['8', 'Discrepancies', '−2,92,131', '−1.6'],
        ['', 'GDP (real, PE)', '1,87,96,955', '100.0'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'PFCE', def: 'private final consumption expenditure — households\u2019 (and non-profits’) purchases of final goods and services; the largest row, 56.5% of India’s real GDP at the FY25 vintage.' },
        { term: 'GFCE', def: 'government final consumption expenditure — the state’s own purchases of goods and services (salaries, operations); transfers to households are NOT here.' },
        { term: 'GFCF', def: 'gross fixed capital formation — firms’ and government’s purchases of new machines and structures; the build-out row.' },
        { term: 'CIS', def: 'changes in stocks — inventories added or run down during the year; production dated when it happens.' },
        { term: 'valuables', def: 'purchases of stores of value — gold, jewellery, artworks — treated as investment because they are produced goods not consumed.' },
        { term: 'statistical discrepancy', def: 'the reconciling row between the measured expenditure total and the measured production total; published, not hidden.' },
      ],
    },
    {
      kind: 'para',
      text: 'Practice reading the table the way an examiner builds a question from it. The LEVEL of any row converts to a share by dividing by the GDP row ($1{,}06{,}19{,}579 \\div 1{,}87{,}96{,}955 = 56.5\\%$). The GROWTH rates are year-on-year percentages at constant prices: PFCE grew $7.2\\%$ (from $5.6\\%$ the year before) and GFCF grew $7.1\\%$ — the two sentences every budget-day summary quotes. And the discrepancy row deserves a sentence of respect: it is the honest confession that the expenditure METER fell short of the production meter by $1.6\\%$ of GDP at this vintage, which the books absorb rather than hide.',
    },
    {
      kind: 'para',
      text: 'The seven-row shape also disciplines the vocabulary. When economists say INVESTMENT in the GDP identity they mean rows 3, 4 and 5 TOGETHER — fixed capital, stock-building and valuables — because all three are purchases of produced goods rather than consumption. When they say CONSUMPTION they mean rows 1 and 2 separately, because private and government consumption enter different economic questions. Precise row vocabulary is the difference between an answer and a waffle in every CUET and UGC-NET numeric.',
    },
    {
      kind: 'example',
      title: 'Shares to levels: converting the official table into rupees',
      statement: 'From the FY 2024-25 table, real GDP is ₹187.97 lakh crore. Convert the three headline shares — PFCE 56.5%, GFCF 33.7%, GFCE 9.1% — into lakh crore, and reconcile each with the table’s own crore-level rows.',
      steps: [
        'PFCE: $0.565 \\times 187.97 = 106.20$ lakh crore; the table prints $1{,}06{,}19{,}579$ crore $= 106.20$ lakh crore. Reconciled.',
        'GFCF: $0.337 \\times 187.97 = 63.35$ lakh crore; the table prints $63{,}33{,}084$ crore $= 63.33$ lakh crore — a 0.02 gap from the share’s own rounding.',
        'GFCE: $0.091 \\times 187.97 = 17.11$ lakh crore; the table prints $17{,}07{,}730$ crore $= 17.08$ lakh crore — again rounding.',
        'Moral: the identity holds exactly in the crore-level rows; the percentage shares are service columns, exact only to their printed precision.',
      ],
    },
    { kind: 'heading', text: 'Lens three — the income method' },
    {
      kind: 'para',
      text: 'The third door asks who got paid. Every rupee of value a firm adds is distributed to the factors that created it — nothing appears from nowhere in double-entry bookkeeping. The factor payments have classical names: WAGES (and salaries) to labour, RENT to land, INTEREST to capital, PROFIT to enterprise. The income method sums them.',
    },
    {
      kind: 'para',
      text: 'Two categories need careful handling at the income door. TRANSFERS \u2014 pensions, scholarships, unemployment benefits, gifts \u2014 are excluded entirely, because they are a redistribution of existing income, not payment for fresh production; counting them would inflate GDP without anything being produced. SECOND-HAND margins and imputed rents are the mirror case: a dealer\u2019s commission is fresh service income and counts, while an owner-occupied house earns its owner an imputed rent that official practice DOES count, to keep housing treated symmetrically across owners and renters. The exam form is always the same: is this rupee payment for fresh production, or a reshuffling of an already-counted one?',
    },
    {
      kind: 'para',
      text: 'The income door also clarifies WHO is being counted when the aggregate is built. Factor income is measured BEFORE direct taxes: the wage the payroll ledger records is the pre-tax wage, because the tax is a transfer to the state, not a change in what labour earned. It is also measured EXCLUDING capital gains: a rise in the price of a share you own is a revaluation of an existing asset, not payment for this year\u2019s production. The exam phrasing is always the same boundary question \u2014 was a factor service rendered this year? \u2014 and the disciplined answer sorts wages, rent, interest and profit in from transfers, windfalls and revaluations out.',
    },
    {
      kind: 'para',
      text: 'In India the income method has a practical face worth naming: MIXED INCOME of the self-employed. A farmer who owns land, supplies labour, and bears risk earns a bundle that no single factor category captures cleanly, and India\u2019s workforce is heavy with exactly such earners. Official practice bundles their returns as a separate income category rather than pretending to split them \u2014 an honest concession to how small enterprises actually work, and a favourite essay-line in state PCS papers.',
    },
    {
      kind: 'para',
      text: 'One more bookkeeping honesty at the income door: the four categories are paid out of VALUE ADDED, not out of revenue. A shop with sales of \u20b910 lakh, purchases of \u20b96 lakh and wages of \u20b92 lakh has value added \u20b94 lakh, of which \u20b92 lakh goes to wages and \u20b92 lakh remains for rent, interest and profit. A question that hands you revenue and asks for profit is really testing whether you net the intermediates first \u2014 the income door and the value-added door are the same arithmetic seen from the payslip and the sales ledger.',
    },
    {
      kind: 'example',
      title: 'The income lens on a one-proprietor economy',
      statement: 'A freelancer earns \u20b99,00,000 this year, of which \u20b92,40,000 is interest on business capital and \u20b91,80,000 is rent for workshop space she owns. Decompose her income the way the national accounts would.',
      steps: [
        'Rent: $1{,}80{,}000$ \u2014 payment to the property factor she owns.',
        'Interest: $2{,}40{,}000$ \u2014 payment to the capital she has tied up.',
        'The remainder $9{,}00{,}000 - 2{,}40{,}000 - 1{,}80{,}000 = 4{,}80{,}000$ is the labour-plus-enterprise bundle.',
        'A hired-out freelancer would split the bundle into wages plus profit; a self-employed one books it as MIXED INCOME \u2014 same total, honest label.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the residual method guarantees agreement',
      text: 'Profit is defined as the RESIDUAL of value added after the other factors are paid. Whatever the expenditure side buys, whatever intermediates are netted, the profit line flexes to make the income lens total exactly the value-added lens. The agreement of the three doors is not an empirical hope \u2014 it is an accounting construction with profit as the plug.',
    },
    {
      kind: 'para',
      text: 'Take our three-firm economy again and suppose its ₹1,800 of value added is distributed as: wages ₹900, rent ₹240, interest ₹180, profit ₹480. Then $900 + 240 + 180 + 480 = 1{,}800$ — the same 1,800 the value-added lens produced. In official practice the sum is built from company accounts, the composition-of-income censuses and household income surveys, then reconciled; the practical lens also nets out items that are transfers, not factor income (corporate dividends are a USE of profit, not a fresh income source), and adds mixed income of the self-employed — the blurred wage-plus-profit of a shopkeeper or farmer, a large and honest category in an economy of small enterprises.',
    },
    {
      kind: 'para',
      text: 'Two categories need careful handling at the income door. TRANSFERS — pensions, scholarships, unemployment benefits, gifts — are excluded entirely, because they are a redistribution of existing income, not payment for fresh production; counting them would inflate GDP without anything being produced. SECOND-HAND margins and imputed rents are the mirror case: a dealer’s commission is fresh service income and counts, while an owner-occupied house earns its owner an imputed rent that official practice DOES count, to keep housing treated symmetrically across owners and renters. The exam form is always the same: is this rupee payment for fresh production, or a reshuffling of an already-counted one?',
    },
    {
      kind: 'para',
      text: 'The income door also clarifies WHO is being counted when the aggregate is built. Factor income is measured BEFORE direct taxes: the wage the payroll ledger records is the pre-tax wage, because the tax is a transfer to the state, not a change in what labour earned. It is also measured EXCLUDING capital gains: a rise in the price of a share you own is a revaluation of an existing asset, not payment for this year\u2019s production. The exam phrasing is always the same boundary question — was a factor service rendered this year? — and the disciplined answer sorts wages, rent, interest and profit in from transfers, windfalls and revaluations out.',
    },
    {
      kind: 'para',
      text: 'One more bookkeeping honesty at the income door: the four categories are paid out of VALUE ADDED, not out of revenue. A shop with sales of ₹10 lakh, purchases of ₹6 lakh and wages of ₹2 lakh has value added ₹4 lakh, of which ₹2 lakh goes to wages and ₹2 lakh remains for rent, interest and profit. A question that hands you revenue and asks for profit is really testing whether you net the intermediates first — the income door and the value-added door are the same arithmetic seen from the payslip and the sales ledger.',
    },
    {
      kind: 'example',
      title: 'The income lens on a one-proprietor economy',
      statement: 'A freelancer earns ₹9,00,000 this year, of which ₹2,40,000 is interest on business capital and ₹1,80,000 is rent for workshop space she owns. Decompose her income the way the national accounts would.',
      steps: [
        'Rent: $1{,}80{,}000$ — payment to the property factor she owns.',
        'Interest: $2{,}40{,}000$ — payment to the capital she has tied up.',
        'The remainder $9{,}00{,}000 - 2{,}40{,}000 - 1{,}80{,}000 = 4{,}80{,}000$ is the labour-plus-enterprise bundle.',
        'A hired-out freelancer would split the bundle into wages plus profit; a self-employed one books it as MIXED INCOME — same total, honest label.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the residual method guarantees agreement',
      text: 'Profit is defined as the RESIDUAL of value added after the other factors are paid. Whatever the expenditure side buys, whatever intermediates are netted, the profit line flexes to make the income lens total exactly the value-added lens. The agreement of the three doors is not an empirical hope — it is an accounting construction with profit as the plug.',
    },
    {
      kind: 'figure',
      caption: 'The same 1,800 seen from the third door: the income split wages 900, rent 240, interest 180, profit 480. Three doors, one room — expenditure buys what value added creates, and value added pays the incomes that finance expenditure.',
      svg: macro1ASvg(760, 300, 'Income split bars: wages 900, rent 240, interest 180, profit 480, summing to 1,800, equal to the chapter\u2019s value-added total.', [
        macro1ATxt(380, 30, 'the income split of the same 1,800 (₹)', 13.5, c1A.ink, 'middle', '700'),
        macro1ALine(90, 240, 690, 240, c1A.ink, 1.8),
        macro1ABar(130, 240 - 180, 110, 180, c1A.green, c1A.amber),
        macro1ATxt(185, 240 - 192, '900', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(185, 266, 'wages', 12, c1A.tealInk, 'middle'),
        macro1ABar(300, 240 - 48, 110, 48, c1A.teal, c1A.amber),
        macro1ATxt(355, 240 - 60, '240', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(355, 266, 'rent', 12, c1A.tealInk, 'middle'),
        macro1ABar(470, 240 - 36, 110, 36, c1A.amber, c1A.amber),
        macro1ATxt(525, 240 - 48, '180', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(525, 266, 'interest', 12, c1A.tealInk, 'middle'),
        macro1ABar(640, 240 - 96, 90, 96, c1A.orange, c1A.amber),
        macro1ATxt(685, 240 - 108, '480', 12.5, c1A.ink, 'middle', '700'),
        macro1ATxt(685, 266, 'profit', 12, c1A.tealInk, 'middle'),
        macro1ATxt(380, 292, '900 + 240 + 180 + 480 = 1,800 = the value added the firms distributed', 12.5, c1A.orange, 'middle', '700'),
      ]),
    },
    {
      kind: 'heading', text: 'The three-door theorem and its uses' },
    {
      kind: 'para',
      text: 'The three lenses are not three estimates of the same number by luck; they are the same number by construction, and the reason is the loop itself. A firm\u2019s value added is paid out as factor incomes (so the income lens collects the value-added lens, firm by firm). And the expenditure of buyers is exactly what finances the value added (so the expenditure lens funds it). Figure 4 draws the meeting: three doors, one room. In practice the three MEASURED totals differ by small statistical discrepancies — the official table above books one openly — because measurement, unlike definition, is imperfect.',
    },
    {
      kind: 'figure',
      caption: 'The three-lens triangle. Each vertex is a measurement door — who spends (C + I + G + NX), who adds value (Σ VA), who earns (wages + rent + interest + profit) — and every arrow lands on the same centre. The official tables enter through all three and publish the small discrepancy between them honestly.',
      svg: macro1AFig4({ aria: 'A triangle diagram: three boxes labelled who spends it, who adds value, who earns it, all with arrows converging on a centre circle labelled GDP, one total; footnote: the doors are the same room.' }),
    },
    {
      kind: 'derivation',
      title: 'Leakages equal injections in the open loop',
      statement: 'Claim: in equilibrium, saving plus taxes plus imports equals investment plus government spending plus exports.',
      steps: [
        { label: 'Start from the expenditure identity', explanation: '$Y = C + I + G + X - M$, equation (1).' },
        { label: 'Follow one rupee of income', explanation: 'Income $Y$ is either consumed, saved or taxed: $Y = C + S + T$. (Income spent on imports is consumption of foreign goods, so the import leak sits on the SPENDING side of the ledger, not here.)' },
        { label: 'Equate the two readings', explanation: '$C + S + T = C + I + G + X - M$. Cancel $C$ from both sides: every rupee the household did not consume ($S + T$) must re-enter as somebody\u2019s spending.' },
        { label: 'Rearrange', explanation: 'Move the import leak across: $S + T + M = I + G + X$.' },
      ],
      result: 'Hence $S + T + M = I + G + X$: the three leaks must be refilled by the three injections. For example, an economy that saves more than it invests must run the difference through a government deficit, a trade surplus, or both — the identity gives no fourth option, which is why exams love it.',
    },
    {
      kind: 'para',
      text: 'From the national totals to the PERSONAL ones: the aggregate chain runs GDP → GNI → NNI. Gross national income adds what domestic factors earn ABROAD (and subtracts what foreign factors earn here) — net factor income from abroad, $NFIA$ — so $\\text{GNI} = \\text{GDP} + NFIA$. Net national income then deducts DEPRECIATION $D$, the wearing out of the capital stock: $\\text{NNI} = \\text{GNI} - D$. The official real chain for FY 2024-25 reads GDP $187.97$ lakh crore → GNI $185.23$ → NNI $161.51$; the negative $NFIA$ (foreign factors in India out-earn Indian factors abroad) and the heavy depreciation of a fast-building economy are both visible in the steps down.',
    },
    {
      kind: 'para',
      text: 'Divide by persons to get per-capita magnitudes — and read them with the honesty section 1.3 will force. With population $1{,}408$ million, real per-capita GDP is $₹1{,}33{,}501$ and per-capita NNI is $₹1{,}14{,}710$ for FY 2024-25. The per-capita number is a MEAN over the whole population: it says nothing about the spread (that is seat C\u2019s territory), nothing about prices (that is seat B\u2019s), and nothing about who produced what. What it does say — and says well — is the quantity of production available per head, the first rung of every comparative ladder in the exam papers.',
    },
    {
      kind: 'para',
      text: 'The official table makes the per-capita ladder concrete enough to memorise. Population: 1,408 million at the FY25 vintage. Per-capita real GDP: ₹1,33,501, growing 5.5% on the year. Per-capita real NNI: ₹1,14,710, growing 5.4%. Even per-capita PFCE is published — ₹75,423, growing 6.2% — so that consumption can be judged per head rather than in aggregate. Four published per-capita series, one population denominator, and every comparative question in the exam papers routes through exactly one of them.',
    },
    {
      kind: 'para',
      text: 'Per-capita arithmetic also disciplines growth comparisons. If real GDP grows $6.5\\%$ and population grows $0.7\\%$, per-capita real GDP grows approximately $6.5 - 0.7 = 5.8\\%$ — the published growth columns for nominal per-capita GDP (8.2%) against nominal GDP (9.2%) at the FY24 vintage are exactly this subtraction wearing published clothes. Whenever an exam asks whether growth was fast enough for living standards, the question is per-capita growth, not aggregate growth, and the two differ by the population rate.',
    },
    {
      kind: 'para',
      text: 'One further honest label before the summary: the national aggregates sit on the DOMESTIC/NATIONAL divide. GDP is domestic (produced here); GNI is national (earned by residents); the difference is NFIA, which for India is persistently negative at this vintage — foreign capital working in India out-earns Indian capital working abroad. The official chain, real FY 2024-25: GDP $187.97$ lakh crore, GNI $185.23$, NNI $161.51$, with the depreciation step the largest single move because a fast-building economy wears out capital fast. Which of the four a question wants is always stated — but only the solver who keeps the ladder straight notices when a paper quietly swaps one for another.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the identity questions',
      text: 'UGC NET Economics unit 2 opens its national-income line with the three methods and the identities between them — the past papers\u2019 favourite forms: compute value added along a chain and expose double counting; fill one missing component in $Y = C + I + G + NX$; state $S + T + M = I + G + X$ and its three-economy implications. CUET-UG Economics asks the same identity family in one-liners; state PCS papers ask it in the Indian-table form (PFCE/GFCF shares). NCERT\u2019s chapter 2, sections 2.1–2.2, is the verbatim school ground for all of them.',
    },
    {
      kind: 'para',
      text: 'Summary of the door rules, roman-wise: (i) GDP counts FINAL goods at MARKET value in DOMESTIC territory — three words, three exam traps. (ii) The value-added lens nets intermediates at each stage; the sum of value added telescopes to final output exactly. (iii) The expenditure lens adds the four (officially, seven) camps of buyers and subtracts imports once. (iv) The income lens collects factor payments; transfers are not factor income. (v) The three totals agree by construction, differ in measurement by a published discrepancy. (vi) The leak-inject identity $S + T + M = I + G + X$ is the circular flow\u2019s equilibrium clause. With the three doors built, the next lesson asks the question this one dodged: measured in WHICH year\u2019s rupees — the deflator\u2019s arithmetic.',
    },
    {
      kind: 'exercises',
      title: 'The three lenses \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A tailor buys cloth for ₹800 and sells a suit for ₹2,000. What is the tailor\u2019s value added?',
              solution: [
                'Take the value-added definition: $VA = \\text{output} - \\text{intermediates}$.',
                'Substitute: output $= 2{,}000$, intermediates (the cloth) $= 800$.',
                'Compute: $2{,}000 - 800 = 1{,}200$.',
                'Check the boundary: the cloth is this year\u2019s intermediate — it must be netted, never counted.',
                'The units check: rupees in, rupees out — the definition leaves no room for a unit slip.',
              ],
              answer: '₹1,200',
            },
            {
              q: 'Name the two markets and the four money streams of the two-sector circular flow.',
              solution: [
                'Markets: the goods market (final output changes hands) and the factor market (labour, land, capital, enterprise are hired).',
                'Streams: factor services, factor incomes, final expenditure, goods and services.',
                'Only two are MONEY streams: factor incomes and final expenditure — the other two are real flows.',
                'Re-read the figure before answering: only the money streams are the GDP-relevant flows; the real streams carry the goods and services.',
                'The two markets are where GDP-meeting prices are formed — say so, it is the point of the diagram.',
              ],
              answer: 'Goods and factor markets; streams — factor services, factor incomes, final expenditure, goods and services.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A chain runs farmer → trader → retailer. The farmer sells for ₹400, the trader for ₹700, the retailer for ₹1,000. Compute each value added and the chain\u2019s total.',
              solution: [
                'Farmer: no intermediates, so $VA_1 = 400$.',
                'Trader: buys at 400, sells at 700, so $VA_2 = 700 - 400 = 300$.',
                'Retailer: buys at 700, sells at 1,000, so $VA_3 = 1{,}000 - 700 = 300$.',
                'Sum: $400 + 300 + 300 = 1{,}000$ — the final sale value.',
                'Cross-check by the telescoping route: the final sale value already contains every stage’s contribution.',
                'Every intermediate is also someone’s final sale — the telescoping is why the two totals agree.',
              ],
              answer: '₹400, ₹300, ₹300; total ₹1,000 = the final output value.',
            },
            {
              q: 'In an economy $C = 5{,}000$, $I = 1{,}200$, $G = 900$, $X = 300$, $M = 450$. Compute GDP by the expenditure identity and net exports.',
              solution: [
                'Net exports: $NX = X - M = 300 - 450 = -150$.',
                'Apply equation (1): $Y = C + I + G + NX$.',
                'Compute: $5{,}000 + 1{,}200 + 900 - 150 = 6{,}950$.',
                'Sanity-check the sign of NX first — a negative NX must REDUCE the total, not inflate it.',
                'Check the identity shape: Y collects the four camps, and NX can be negative without any row vanishing.',
                            ],
                            figures: [
                              {
                                caption: 'The expenditure ledger for this exercise’s shape: four bars, one identity — the same arithmetic at the lesson’s own 9,200 instance.',
                                svg: macro1ASol2({ aria: 'Four bars: C 6,200, I 1,750, G 1,480 and NX minus 230 stacking to GDP 9,200; footnote: one identity, one total.' }),
                              },
                            ],
                            answer: 'NX = −150; GDP = 6,950.',
            },
            {
              q: 'Classify each as final or intermediate for THIS year\u2019s GDP: (i) wheat sold to a flour mill; (ii) wheat sold to a household; (iii) a taxi ride; (iv) shares of a company bought on the exchange.',
              solution: [
                '(i) The mill will process the wheat for resale — intermediate.',
                '(ii) The household consumes the wheat directly — final.',
                '(iii) A service consumed as delivered — final.',
                '(iv) A financial transfer of ownership, no production — neither; it is not a good or service at all.',
                'The test is the USE this year: resale or processing means intermediate; consumption as delivered means final; ownership swaps are excluded.',
                'One good, two uses — classification follows the buyer, never the object.',
              ],
              answer: '(i) intermediate; (ii) final; (iii) final; (iv) excluded entirely (financial transaction).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A firm produces output worth ₹12,000, of which it sells ₹10,500 and adds ₹1,500 to inventories. It consumed intermediates worth ₹6,000. Compute its value added and explain the inventory treatment.',
              solution: [
                'Production this year is what was PRODUCED, not sold: output $= 10{,}500 + 1{,}500 = 12{,}000$.',
                'Value added: $12{,}000 - 6{,}000 = 6{,}000$.',
                'The unsold ₹1,500 counts as inventory INVESTMENT — the firm is treated as buying its own output.',
                'This dates the production to the year it happened, keeping the once-only rule across years.',
                'The produced-versus-sold distinction is the whole question: inventory change is production dated now.',
                'Inventory investment is the bookkeeping bridge between production and sale dates — name it.',
              ],
              answer: 'Value added ₹6,000, of which ₹1,500 sits as inventory investment.',
            },
            {
              q: 'The official FY 2024-25 table: PFCE share 56.5%, GFCF 33.7%, GFCE 9.1% of real GDP of ₹187.97 lakh crore. Compute the three levels in lakh crore (two decimals).',
              solution: [
                'PFCE: $0.565 \\times 187.97 = 106.20$ lakh crore (the table\u2019s $1{,}06{,}19{,}579$ crore rounds to this).',
                'GFCF: $0.337 \\times 187.97 = 63.35$ lakh crore (table: $63{,}33{,}084$ crore).',
                'GFCE: $0.091 \\times 187.97 = 17.11$ lakh crore (table: $17{,}07{,}730$ crore).',
                'The tiny gaps are the shares\u2019 own rounding — the identity holds exactly only in the full seven-row form.',
                'Work in lakh crore throughout and reconcile against the printed crore rows — the two must agree to rounding.',
                'The share columns are service arithmetic; the crore rows are the identity — quote the exact ones.',
              ],
              answer: 'PFCE ≈ 106.20, GFCF ≈ 63.35, GFCE ≈ 17.11 (all ₹ lakh crore).',
            },
            {
              q: 'A chain has FOUR stages: outputs 300, 750, 1,300, 1,900. Verify by two routes that the chain\u2019s value added totals 1,900.',
              solution: [
                'Route one, stage by stage: $VA_1 = 300$; $VA_2 = 750 - 300 = 450$; $VA_3 = 1{,}300 - 750 = 550$; $VA_4 = 1{,}900 - 1{,}300 = 600$.',
                'Sum: $300 + 450 + 550 + 600 = 1{,}900$. ✓',
                'Route two, telescoping: $\\sum VA = o_4 - o_0 = 1{,}900 - 0 = 1{,}900$. ✓',
                'Both routes agree because the intermediates cancel pairwise — the derivation of section three at work.',
                'Two routes are the proof: stage-by-stage and telescoping must give the same 1,900.',
                'The telescoping identity makes the answer deducible without summing — the elegant route.',
                            ],
                            figures: [
                              {
                                caption: 'The trap the telescoping defuses: the output-sum bar 3,400 against the value-added bar 1,800 — the dashed gap is the intermediates.',
                                svg: macro1ASol1({ aria: 'Two bars: the sum of outputs 3,400 against the sum of value added 1,800, a dashed gap between the tops; footnote: the 1,600 gap is the intermediates counted once per downstream stage.' }),
                              },
                            ],
                            answer: '300 + 450 + 550 + 600 = 1,900; both routes agree.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An economy reports GDP ₹20,000, consumption ₹11,000, government spending ₹4,000, exports ₹3,000 and imports ₹3,800. Compute investment and net exports, and state whether the country is investing more than it saves if taxes minus government spending is ₹500 and saving is ₹4,300.',
              solution: [
                'Net exports: $NX = 3{,}000 - 3{,}800 = -800$.',
                'Investment from the identity: $I = Y - C - G - NX = 20{,}000 - 11{,}000 - 4{,}000 + 800 = 5{,}800$.',
                'Leakages: $S + T + M = 4{,}300 + 500 + 3{,}800 = 8{,}600$. Injections: $I + G + X = 5{,}800 + 4{,}000 + 3{,}000 = 12{,}800$.',
                'The leak-inject identity holds only in equilibrium; here injections exceed leakages by $12{,}800 - 8{,}600 = 4{,}200$, signalling demand outstripping income — the identity is a DISCIPLINE, not an assumption.',
                'Solve for the missing component first, then test the leak-inject identity against the reported S and T.',
                'The identity disciplines the story: any arithmetic that breaks it is a stated-data error, not a paradox.',
              ],
              answer: 'I = 5,800; NX = −800; the given S, T figures are not an equilibrium set (gap 4,200).',
            },
            {
              q: 'From the official table: real GDP ₹1,87,96,955 crore, GNI ₹1,85,23,133 crore, NNI ₹1,61,51,199 crore. Compute NFIA and depreciation, both in ₹ crore.',
              solution: [
                '$NFIA = GNI - GDP = 1{,}85{,}23{,}133 - 1{,}87{,}96{,}955 = -2{,}73{,}822$ crore.',
                'The minus sign: foreign factors in India earn more than Indian factors abroad.',
                'Depreciation: $D = GNI - NNI = 1{,}85{,}23{,}133 - 1{,}61{,}51{,}199 = 23{,}71{,}934$ crore.',
                'Sanity: $D$ near a quarter of GDP matches a fast-investing, fast-wearing capital stock.',
                'Compute NFIA before depreciation — the two bridges run in that order down the aggregate ladder.',
                'Each bridge step has a name — NFIA first, depreciation second; order matters in the ladder.',
              ],
              answer: 'NFIA = −2,73,822 crore; depreciation = 23,71,934 crore.',
            },
            {
              q: 'A bakery buys flour ₹1,100, hires labour for ₹450, pays ₹120 rent, ₹80 interest and earns profit as the residual. It sells bread worth ₹1,800. Compute value added, profit, and verify the income lens matches the value-added lens.',
              solution: [
                'Value added: $1{,}800 - 1{,}100 = 700$.',
                'Profit as residual: $700 - 450 - 120 - 80 = 50$.',
                'Income lens: $450 + 120 + 80 + 50 = 700$. ✓',
                'The residual nature of profit is what forces the two lenses to agree — double-entry bookkeeping with a plug.',
                'Profit as residual is the plug that forces the two lenses to agree — state it in the answer.',
                'Profit’s residual nature is the accounting plug — state it and the two lenses reconcile themselves.',
                            ],
                            figures: [
                              {
                                caption: 'The income door’s four bars at the lesson’s 1,800 instance — the residual profit flexes to close the ledger.',
                                svg: macro1ASol3({ aria: 'Four bars: wages 900, rent 240, interest 180, profit 480, summing to 1,800; footnote: the residual profit line flexes so the income lens totals the value-added lens exactly.' }),
                              },
                            ],
                            answer: 'VA = 700; profit = 50; the income lens sums to the same 700.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Government raises spending $G$ by 100 financed entirely by new taxes ΔT = 100. Households consume a fraction 0.75 of their net income. Using the leak-inject identity, show what happens to saving and private consumption, and reconcile with the balanced-budget result that GDP rises by 100.',
              solution: [
                'The identity: $S + T + M = I + G + X$. ΔG = 100 with ΔT = 100 keeps the government\u2019s own leak-inject pair balanced.',
                'Households\u2019 disposable income changes by $\\Delta Y_d = \\Delta Y - \\Delta T$.',
                'If output ultimately rises by 100 (the balanced-budget multiplier result with $C$ responding to net income), then $\\Delta Y_d = 0$ and private consumption is UNCHANGED at the margin.',
                'Reconciliation: the extra 100 of $G$ is financed by the extra 100 of $T$; saving and investment move only through the adjustment path, not the equilibrium arithmetic. The identity survives: the government\u2019s injection matched its own leakage.',
                'Track disposable income: with ΔT = ΔG, ΔYd = 0, so private consumption does not move at the margin.',
                'The balanced-budget walk shows the identity’s discipline: matched leak and injection, no net leakage.',
              ],
              answer: 'Private consumption marginally unchanged; the government matched its injection with its own leakage — GDP rises by the spent 100.',
            },
            {
              q: 'A closed economy with government has $C = 0.8(Y - T)$, $T = 1{,}000$, $I = 1{,}200$, $G = 1{,}500$. Find equilibrium $Y$, and verify $S + T = I + G$ there.',
              solution: [
                'Equilibrium: $Y = C + I + G = 0.8(Y - 1{,}000) + 1{,}200 + 1{,}500$.',
                'Collect: $Y = 0.8Y - 800 + 2{,}700$, so $0.2Y = 1{,}900$, $Y = 9{,}500$.',
                'Saving: $S = Y - T - C = 9{,}500 - 1{,}000 - 0.8 \\times 8{,}500 = 8{,}500 - 6{,}800 = 1{,}700$.',
                'Verify: $S + T = 1{,}700 + 1{,}000 = 2{,}700$; $I + G = 1{,}200 + 1{,}500 = 2{,}700$. ✓',
                'After solving for Y, ALWAYS verify the equilibrium with the leak-inject identity — it is the examiner’s favourite second mark.',
                'The verification line is not decoration — it is what makes the answer an equilibrium statement.',
              ],
              answer: 'Y = 9,500; S + T = I + G = 2,700.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'An open economy reports (₹ crore): GDP 6,00,000; household consumption 3,40,000; government consumption 90,000; firms\u2019 fixed investment 1,20,000; inventory change 8,000; purchases of valuables 6,000; exports 70,000; imports 84,000; factor income earned by residents abroad 12,000; factor income of non-residents here 26,000; depreciation 60,000. Reconstruct GDP by the expenditure route, GNI and NNI, and reconcile the three doors by stating what the income lens must total.',
              solution: [
                'Expenditure route: $C + I + G + NX$ with investment = fixed + inventories + valuables $= 1{,}20{,}000 + 8{,}000 + 6{,}000 = 1{,}34{,}000$.',
                '$NX = 70{,}000 - 84{,}000 = -14{,}000$. So $Y = 3{,}40{,}000 + 1{,}34{,}000 + 90{,}000 - 14{,}000 = 5{,}50{,}000$.',
                'The reported GDP 6,00,000 differs by $50{,}000$ — booked as statistical discrepancy: measured expenditure fell short of measured production.',
                'GNI $= 6{,}00{,}000 + (12{,}000 - 26{,}000) = 5{,}86{,}000$. NNI $= 5{,}86{,}000 - 60{,}000 = 5{,}26{,}000$.',
                'Reconciliation: whatever the discrepancy\u2019s source, the income lens must total the VALUE-ADDED lens\u2019s figure (6,00,000 up to measurement error) — the doors agree by construction even when the meters disagree by a little.',
                'The discrepancy is the honest reconciliation row — name it, do not force the meters to agree.',
                'A discrepancy is a published measurement confession — reconciling it is part of reading any press note.',
              ],
              answer: 'GDP (expenditure) 5,50,000 vs reported 6,00,000 (discrepancy 50,000); GNI 5,86,000; NNI 5,26,000; income lens totals the value-added figure by construction.',
            },
            {
              q: 'Prove from the identities that a country running a persistent current-account deficit must be running net capital inflows, connecting $NX < 0$ with $S < I$ and stating what this means for the domestic capital stock.',
              solution: [
                'Open-economy identity: $S + T + M = I + G + X$ rearranges to $(S - I) + (T - G) = X - M = NX$.',
                'A current-account deficit means $NX < 0$, so $(S - I) + (T - G) < 0$: the country\u2019s net saving by households and government together is insufficient for its investment.',
                'The gap is financed by net CAPITAL INFLOWS — foreigners holding the claim on the difference.',
                'For the capital stock: domestic investment EXCEEDS domestic saving, so the build-out is partly foreign-funded; the depreciation deduction in NNI then measures wearing out of that (partly foreign-financed) stock.',
                'Rearrange FIRST, interpret SECOND: $(S-I)+(T-G) = NX$ is the whole proof in one line.',
                'One rearranged identity carries the whole current-account argument — quote it before interpreting it.',
              ],
              answer: '$(S - I) + (T - G) = NX$: an $NX < 0$ persistent deficit is net capital inflows financing $I > S + (T - G)$; the domestic stock builds faster than domestic saving alone allows.',
            },
          ],
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Check yourself before moving on',
    },
    {
      kind: 'quiz',
      title: 'The Three Lenses \u2014 five questions',
      items: [
    {
      q: 'The sum of value added across all the firms of an economy equals',
      options: [
        'the total output of every firm added together',
        'the total wages paid in the economy',
        'the value of all intermediate goods traded',
        'the value of the economy\u2019s final output',
        'the sum of exports minus imports',
      ],
      answer: 3,
      explain: 'The telescoping derivation nets each intermediate against the stage that produced it, leaving exactly the final output\u2019s value. Option (0) is the double-count trap; (1) is one income-lens component; (2) is precisely what GDP EXCLUDES; (4) is only the net-exports piece of the expenditure side.',
    },
    {
      q: 'In the three-firm chain (farm 500, mill out 1,100, bakery out 1,800), summing every firm\u2019s OUTPUT gives 3,400 against a true GDP of 1,800. The 1,600 gap is',
      options: [
        'the value of intermediate goods counted at every downstream stage — the double count',
        'depreciation of the firms\u2019 capital',
        'net factor income from abroad',
        'indirect taxes collected on the bread',
        'the statistical discrepancy between the three lenses',
      ],
      answer: 0,
      explain: 'The overcount equals the total intermediate purchases (500 + 1,100 = 1,600): the wheat is counted in the farm\u2019s, mill\u2019s and bakery\u2019s outputs. Depreciation (1) and NFIA (2) belong to the GNI/NNI chain; taxes (3) enter at market prices but cannot explain this particular gap; the discrepancy (4) is a measurement artefact, not an arithmetic identity.',
    },
    {
      q: 'An economy has C = 6,200, I = 1,750, G = 1,480, X = 940, M = 1,170. GDP by the expenditure identity is',
      options: [
        '10,370 — the imports forgotten altogether',
        '9,200 — NX = −230 correctly netted',
        '8,970 — the G term dropped',
        '11,540 — imports added instead of subtracted',
        '9,430 — the exports added twice',
      ],
      answer: 1,
      explain: '$Y = 6{,}200 + 1{,}750 + 1{,}480 + (940 - 1{,}170) = 9{,}200$. Each wrong option is a named slip: forgetting the import subtraction (0), dropping G (2), adding M instead of subtracting (3), and double-adding X (4).',
    },
    {
      q: 'Which of these is NOT a leakage from the circular flow of income?',
      options: [
        'saving by households',
        'taxes paid to the government',
        'spending on imports',
        'none of the above — saving, taxes and imports all leak',
        'investment by firms',
      ],
      answer: 4,
      explain: 'Investment is an INJECTION — firms\u2019 refilling of the loop. Saving (0), taxes (1) and imports (2) are the three canonical leakages, which is exactly why (3) is false as written: it leaves investment sitting outside the leakage set, which is where it belongs.',
    },
    {
      q: 'Which chain orders the national aggregates from broadest to narrowest?',
      options: [
        'NNI → GNI → GDP',
        'NNI → GDP → GNI',
        'GDP → GNI → NNI',
        'GNI → GDP → NNI',
        'GDP → NNI → GNI',
      ],
      answer: 2,
      explain: 'GDP, then GNI = GDP + NFIA, then NNI = GNI − depreciation: each step deducts, so the chain narrows monotonically — the official FY25 real figures run 187.97 → 185.23 → 161.51 lakh crore. Every other ordering inserts a step in the wrong direction.',
    },
      ],
    },
  ],
}

export const lessonMacro1B: Lesson = {
  id: 'macro-nia-deflator-arithmetic',
  number: '1.2',
  title: 'The Deflator Arithmetic',
  concepts: [
    'nominal versus real GDP',
    'GDP deflator',
    'base year',
    'Laspeyres and Paasche indices',
    'CPI versus deflator',
    'Fisher exact real rate',
    'growth decomposition',
  ],
  objectives: [
    'Define nominal and real GDP and compute the deflator as their exact ratio, quoting it on the right base',
    'Decompose nominal growth into real growth plus deflator growth on the official FY25 numbers',
    'Explain why the base year fixes the deflator\u2019s level and rebase correctly when the series changes',
    'Distinguish the deflator\u2019s moving basket from the CPI\u2019s fixed one, and compute Laspeyres and Paasche indices on a two-good census',
    'Convert nominal interest rates into exact real rates and state where the approximation overshoots',
  ],
  prerequisites: ['macro-nia-three-lenses'],
  sources: ['ncert-12-macro-leec102', 'mospi-pe-fy2024-25', 'mospi-new-series-2022-23'],
  blocks: [
    { kind: 'heading', text: 'The rupee is a slippery ruler' },
    {
      kind: 'para',
      text: 'Seat A built GDP as a rupee total. But WHICH rupees? An economy\u2019s output can double because it makes twice as much, or because everything is sold at twice the price \u2014 and the rupee total doubles either way. The expenditure identity cannot tell these stories apart; no identity can, because money flows carry quantity and price fused together. The whole craft of this lesson is the UNFUSING: split every nominal rupee total into a quantity part (real) and a price part (the deflator), so that the economy\u2019s real growth and its inflation each get their own honest number.',
    },
    {
      kind: 'para',
      text: 'The notation makes the split mechanical. Every nominal total is the sum over goods of price times quantity, $\\sum p_t q_t$ \u2014 both subscripts stamped with THIS year\u2019s $t$. Real GDP re-prices the same quantities at the BASE year\u2019s prices, $\\sum p_0 q_t$ \u2014 quantities at $t$, prices at $0$. The ratio of the two, scaled by 100, is the GDP deflator. Figure 1 shows the split on the official FY25 pair: nominal GDP $330.68$ lakh crore against real GDP $187.97$ lakh crore, and the gap between the bars IS the deflator\u2019s work.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The GDP deflator',
      text: 'The GDP deflator is said to be the ratio of nominal GDP to real GDP, multiplied by 100: $\\text{deflator} = \\frac{\\text{nominal GDP}}{\\text{real GDP}} \\times 100$. On the base year itself the deflator is exactly 100, because nominal and real coincide there. Every other year\u2019s value reads as: prices are THIS many percent of the base year\u2019s prices.',
    },
    {
      kind: 'figure',
      caption: 'The official FY 2024-25 pair at the 2011-12 base: nominal GDP 330.68 lakh crore (this year\u2019s rupees) against real GDP 187.97 lakh crore (2011-12 rupees). The dashed bracket between the bar tops is exactly what the deflator measures: 330.68 \u00f7 187.97 \u00d7 100 = 175.92.',
      svg: macro1BFig1({ aria: 'Twin bars: nominal GDP 330.68 lakh crore against real GDP 187.97 lakh crore with a dashed bracket between the tops labelled the deflator\u2019s work, and the formula 330.68 divided by 187.97 times 100 equals 175.92 on the base 2011-12.' }),
    },
    {
      kind: 'para',
      text: 'Read 175.92 for what it is: prices in FY 2024-25 were 175.92% of their 2011-12 selves \u2014 a 75.92% price rise over twelve years, roughly 4.8% a year on a geometric average. The number is only meaningful WITH its base attached: strip the base and 175.92 is just a number. This lesson\u2019s recurring discipline is exactly that \u2014 never quote a deflator, a real total, or a growth decomposition without naming the ruler it was measured on.',
    },
    { kind: 'heading', text: 'Nominal, real and the deflator defined' },
    {
      kind: 'para',
      text: 'Build the machinery on the smallest possible economy: one good, tea. Year 1: $10$ kg at \u20b9200 a kg \u2014 nominal GDP $2{,}000$, and being the base year, real GDP is also $2{,}000$, deflator 100. Year 2: $12$ kg at \u20b9260 \u2014 nominal GDP $3{,}120$; real GDP at year-1 prices is $12 \\times 200 = 2{,}400$. The deflator is $3{,}120 \\div 2{,}400 \\times 100 = 130$ exactly. Three growth rates fall out: nominal growth $56\\%$, real growth $20\\%$, deflator growth $30\\%$ \u2014 and the three compose multiplicatively: $1.56 = 1.20 \\times 1.30$.',
    },
    {
      kind: 'para',
      text: 'Notice what the tea census reveals about the DEFENSE of each number. The nominalist says output rose 56% and is technically correct; the realist says output rose 20% and is also correct; the price-watcher says prices rose 30% and is correct too. No one lied — the three numbers answer three different questions, and only the multiplication ties them together. Exam questions exploit exactly this: they hand you two of the three and ask for the third, testing whether you compose or confuse.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The deflator is NOT inflation, exactly',
      text: 'The deflator’s GROWTH is the inflation rate of DOMESTIC PRODUCTION — not of the consumption basket. Its level is meaningless without the base. An exam option that says the deflator measures the cost of living is wrong twice: cost-of-living is the CPI’s job, and the deflator’s LEVEL (175.92) is a base-relative position, not a price RISE. The rise is the growth rate (3.10%), always.',
    },
    {
      kind: 'figure',
      caption: 'The tea economy\u2019s three bars. Year-1 nominal 2,000 (the base); year-2 nominal 3,120 at year-2 prices; year-2 real 2,400 \u2014 the same 12 kg re-priced at year-1 rates. The +56% nominal headline splits into +20% quantities and +30% prices; the deflator 130 carries the split exactly.',
      svg: macro1BFig2({ aria: 'Three bars for the tea economy: year 1 nominal 2,000, year 2 nominal 3,120, year 2 real 2,400, with arrows noting quantities rose 20 percent and the repricing at year-1 rates; footnote: the deflator is 130 exactly and prices rose 30 percent.' }),
    },
    {
      kind: 'derivation',
      title: 'The growth decomposition: nominal \u2248 real + prices',
      statement: 'Claim: nominal growth factors multiply into a real growth factor and a deflator growth factor: $(1 + g_{\\text{nom}}) = (1 + g_{\\text{real}}) \\times (1 + g_{\\text{defl}})$.',
      steps: [
        { label: 'From the definition', explanation: 'Nominal GDP in year $t$ is real GDP times the deflator (in fractional form): $N_t = R_t \\times D_t / 100$.' },
        { label: 'Take ratios across years', explanation: '$\\frac{N_{t+1}}{N_t} = \\frac{R_{t+1}}{R_t} \\times \\frac{D_{t+1}}{D_t}$ \u2014 the 100s cancel, leaving growth factor times growth factor.' },
        { label: 'In growth-rate notation', explanation: '$1 + g_{\\text{nom}} = (1 + g_{\\text{real}})(1 + g_{\\text{defl}})$, which for small rates approximates $g_{\\text{nom}} \\approx g_{\\text{real}} + g_{\\text{defl}}$.' },
        { label: 'The official instance', explanation: 'FY25: nominal factor $1.098$, real factor $1.065$, so the deflator factor is $1.098 \\div 1.065 = 1.0310$ \u2014 deflator growth $3.10\\%$. The approximate decomposition would say $9.8 - 6.5 = 3.3$; the exact arithmetic says $3.10$.', },
      ],
      result: 'Hence $(1 + g_{\\text{nom}}) = (1 + g_{\\text{real}})(1 + g_{\\text{defl}})$: the deflator\u2019s growth is the exact residual, $1.098 \\div 1.065 - 1 = 3.0986\\%$, not the naive $3.3\\%$ subtraction. For example, this is the one-line method to back out inflation from any published nominal and real pair.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The subtraction shortcut and its overshoot',
      text: 'Exams reward the exact product form and punish the reflexive subtraction. Subtracting $6.5$ from $9.8$ gives $3.3$; dividing $1.098$ by $1.065$ gives $3.10$. The gap is the cross-term $g_{\\text{real}} \\times g_{\\text{defl}}$, which grows with the rates themselves. Use subtraction only as a FIRST GUESS, then divide \u2014 the CUET and UGC-NET numeric options are spaced precisely to catch the shortcut.',
    },
    { kind: 'heading', text: 'The official pair, base 2011-12' },
    {
      kind: 'para',
      text: 'India\u2019s FY 2024-25 Provisional Estimates supply the cleanest textbook pair in the official record. Nominal GDP \u2014 the economy\u2019s output at CURRENT prices \u2014 is \u20b9330.68 lakh crore, having grown $9.8\\%$ from FY 2023-24\u2019s \u20b9301.23. Real GDP \u2014 the same output repriced at 2011-12\u2019s prices \u2014 is \u20b9187.97 lakh crore, having grown $6.5\\%$ from \u20b9176.51. The deflator: $330.68 \\div 187.97 \\times 100 = 175.92$, and its growth: $1.098 \\div 1.065 - 1 = 3.10\\%$. One pair, four numbers, and every one of them is exam-live.',
    },
    {
      kind: 'para',
      text: 'The pair also shows why BOTH totals must be published. The nominal total answers the fiscal questions \u2014 tax collections, debt ratios, wage bills scale with CURRENT rupees, so budget arithmetic is nominal arithmetic. The real total answers the welfare and growth questions \u2014 how much STUFF the economy made. A newspaper headline that says the economy grew $9.8\\%$ is quoting nominal; the growth exam answer is $6.5\\%$; and the $3.10\\%$ in between is the year\u2019s measured price rise across ALL domestic production. Three different honest questions, three different numbers.',
    },
    {
      kind: 'example',
      title: 'Reading the deflator as a price level',
      statement: 'The FY25 deflator stands at 175.92 on the 2011-12 base. Express the average price rise since the base year as a percent, and as an approximate annual rate over the twelve-year span.',
      steps: [
        'The level: prices are $175.92\\%$ of base-year prices.',
        'The rise: $175.92 - 100 = 75.92\\%$ cumulatively.',
        'The annual rate: $1.7592^{1/12} - 1 \\approx 0.048$ \u2014 about $4.8\\%$ a year on a geometric average.',
        'Check against the decomposition route: recent-year deflator growth ran near $3\\%$, with earlier vintages higher \u2014 the geometric average reconciles the two.',
      ],
    },
    { kind: 'heading', text: 'The new base changes the ruler, not the economy' },
    {
      kind: 'para',
      text: 'On 27 February 2026, MoSPI released the NEW SERIES of national accounts with base year 2022-23, replacing the 2011-12 base that had run since 2015. The official rationale is worth quoting: FY 2022-23 is a recent normal year \u2014 after the COVID disruption \u2014 with robust data availability. Every level in the accounts was re-expressed on the new ruler. Under the new series, FY 2025-26\u2019s advance estimates read: real GDP \u20b9322.58 lakh crore, growing $7.6\\%$; nominal GDP \u20b9345.47 lakh crore, growing $8.6\\%$ over FY 2024-25\u2019s \u20b9318.07.',
    },
    {
      kind: 'para',
      text: 'Now the lesson\u2019s central contrast. Under the OLD base, FY25\u2019s deflator stands at $175.92$. Under the NEW base, the FY26 deflator is $345.47 \\div 322.58 \\times 100 = 107.10$. Same economy, two rulers, two levels \u2014 because the deflator\u2019s 100 sits at DIFFERENT calendar years. The deflator growth rates, though, travel between the bases untouched: $7.6\\%$ real and $8.6\\%$ nominal against the new base still decompose the same way. Growth rates are base-free; LEVELS are base-relative. Figure 3 draws the two rulers side by side.',
    },
    {
      kind: 'figure',
      caption: 'One economy, two rulers. The old series (base 2011-12) puts FY25\u2019s deflator at 175.92; the new series (base 2022-23) puts FY26\u2019s at 107.10. The dotted line marks 100 \u2014 each ruler\u2019s own base year. The lesson: quote the level WITH its base, and move between bases through growth rates, never through levels.',
      svg: macro1BFig3({ aria: 'Two bars: 175.92 for the old series FY25 on base 2011-12 and 107.10 for the new series FY26 on base 2022-23, a dotted line at 100 marking each base year; footnote: levels are base-relative, the same economy reads differently on the two rulers.' }),
    },
    {
      kind: 'para',
      text: 'The rebase also rewrote the LEVELS of the same year: FY 2024-25 nominal GDP is \u20b9330.68 lakh crore on the old base but \u20b9318.07 lakh crore on the new one. That is not a contradiction and not an error \u2014 it is the rebase reweighting the production basket and revising source data, exactly what a rebase is FOR. The exam-safe habit: when a question quotes a rupee LEVEL, ask which base and which vintage; when it quotes a GROWTH RATE, the base matters less. Every 2026-era answer sheet that forgets this conflates two rulers.',
    },
    {
      kind: 'table',
      caption: 'The two rulers at a glance \u2014 official figures quoted in this lesson.',
      head: ['Series', 'Base year', 'Quote', 'Value'],
      rows: [
        ['old (PE 30 May 2025)', '2011-12', 'nominal GDP FY25', '\u20b9330.68 lakh crore'],
        ['old (PE 30 May 2025)', '2011-12', 'real GDP FY25', '\u20b9187.97 lakh crore'],
        ['old (PE 30 May 2025)', '2011-12', 'deflator FY25', '175.92'],
        ['new (27 Feb 2026)', '2022-23', 'nominal GDP FY26 SAE', '\u20b9345.47 lakh crore'],
        ['new (27 Feb 2026)', '2022-23', 'real GDP FY26 SAE', '\u20b9322.58 lakh crore'],
        ['new (27 Feb 2026)', '2022-23', 'deflator FY26 SAE', '107.10'],
        ['new (27 Feb 2026)', '2022-23', 'FY25 nominal, re-expressed', '\u20b9318.07 lakh crore'],
      ],
    },
    { kind: 'heading', text: 'The deflator against the CPI' },
    {
      kind: 'para',
      text: 'Two price indices, two jobs. The GDP DEFLATOR prices everything the economy PRODUCES this year \u2014 its basket is the whole of domestic final production, and the basket MOVES every year as production changes. The CONSUMER PRICE INDEX prices a FIXED basket of consumer goods \u2014 the same shopping list, re-priced monthly \u2014 and that basket includes IMPORTED goods, which the deflator excludes by construction. The two can and do diverge: an oil price spike lands in the CPI immediately, while it reaches the deflator only through domestically produced goods and services.',
    },
    {
      kind: 'para',
      text: 'The difference is a choice of WEIGHTS, and index-number theory has two canonical names for it. The LASPEYRES index freezes the basket at the BASE period\u2019s quantities; the PAASCHE index uses the CURRENT period\u2019s quantities. Work our own two-good census: good A moves price $10 \\to 12$ with quantity $100 \\to 90$; good B moves price $20 \\to 20$ with quantity $50 \\to 70$. The Laspeyres price index for year 2 is $\\frac{12 \\times 100 + 20 \\times 50}{10 \\times 100 + 20 \\times 50} \\times 100 = \\frac{2{,}200}{2{,}000} \\times 100 = 110.0$. The Paasche is $\\frac{12 \\times 90 + 20 \\times 70}{10 \\times 90 + 20 \\times 70} \\times 100 = \\frac{2{,}480}{2{,}300} \\times 100 = 107.83$.',
    },
    {
      kind: 'figure',
      caption: 'The two index families on the same data. Laspeyres (frozen base-year weights) reads 110.0; Paasche (current weights) reads 107.83 \u2014 buyers shifted toward the unchanged-price good B, so the moving-weight index sits below the frozen-weight one. The CPI is Laspeyres-like; the GDP deflator is Paasche-like (its weights are each year\u2019s actual output).',
      svg: macro1BFig4({ aria: 'Left panel: the two-goods census with Laspeyres 2,200 over 2,000 equals 110.0 and Paasche 2,480 over 2,300 equals 107.83; right panel: two bars at 110.0 and 107.83; footnote: the index number is a family trait, not a fact of nature.' }),
    },
    {
      kind: 'para',
      text: 'Why does Paasche sit LOWER here? Because buyers partially dodged the dearer good: A\u2019s price rose a fifth while its quantity fell a tenth; B\u2019s unchanged price drew the extra volume. The frozen-weight index keeps charging you for the A you no longer buy; the moving-weight index credits the substitution. The general law \u2014 when substitution happens, Laspeyres prices rise faster than Paasche \u2014 is the reason statistical agencies rebase CPI baskets periodically, and the reason the GDP deflator (whose weights are each year\u2019s ACTUAL output) is called an implicit index: it needs no fixed basket because the national accounts provide the weights.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: index-number questions',
      text: 'UGC NET Economics unit 2 and the CUET numeric both test the Laspeyres\u2013Paasche pair on small censuses \u2014 compute both indices, name which uses which weights, and say which is bigger under substitution. The NCERT class-12 chapter\u2019s nominal-versus-real section supplies the deflator formula; the exam twist is nearly always the CONTRAST question: CPI (fixed basket, includes imports) versus deflator (moving basket, domestic production only).',
    },
    { kind: 'heading', text: 'Real rates and real quantities' },
    {
      kind: 'para',
      text: 'The deflator\u2019s craft extends to every nominal quantity a contract fixes. A loan at $8\\%$ with inflation at $5\\%$ does not earn $3\\%$ in real terms \u2014 that is the arithmetic approximation, and the exact answer is lower. The exact real growth factor: $\\frac{1.08}{1.05} = 1.028571\\ldots$, so the real rate is $2.86\\%$. The approximation $8 - 5 = 3\\%$ OVERSHOOTS because it ignores the cross-term \u2014 the same overshoot the growth decomposition taught, met again in a contract\u2019s clothing.',
    },
    {
      kind: 'derivation',
      title: 'The exact real rate',
      statement: 'Claim: for nominal rate $n$ and inflation rate $i$, the exact real rate is $\\frac{1 + n}{1 + i} - 1$, and the approximation $n - i$ always overstates it when $n > i > 0$.',
      steps: [
        { label: 'One rupee lends to', explanation: '$1 + n$ nominal rupees after a year.' },
        { label: 'Deflate to base rupees', explanation: 'Real value $= \\frac{1 + n}{1 + i}$ \u2014 the nominal receipt priced at this year\u2019s money valued in base-year money.' },
        { label: 'Subtract the principal', explanation: 'Real rate $= \\frac{1+n}{1+i} - 1 = \\frac{n - i}{1 + i}$.' },
        { label: 'Compare with the shortcut', explanation: '$\\frac{n-i}{1+i} < n - i$ whenever $i > 0$: the approximation ignores the division by $1+i$. Instance: $\\frac{0.08 - 0.05}{1.05} = 0.028571$ \u2014 $2.86\\%$ exact against $3\\%$ approximate.' },
      ],
      result: 'Hence real rate $= \\frac{1+n}{1+i} - 1$: quote $2.86\\%$ for the $8\\%$-against-$5\\%$ loan, not $3\\%$. For example, every real-wage and real-interest exam numeric is this one division wearing a story.',
    },
    {
      kind: 'para',
      text: 'The same division prices real WAGES: a $6\\%$ wage rise against $4\\%$ inflation is a $\\frac{1.06}{1.04} - 1 = 1.92\\%$ real gain, not $2\\%$. And it prices real EXCHANGE comparisons across vintages: seat A\u2019s per-capita figures are real quantities precisely because this lesson\u2019s arithmetic stripped the price layer off them. The two lessons form one ruler-craft: seat A measured, this lesson de-priced \u2014 and every growth sentence in the exam papers is the product of the two.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) nominal totals fuse quantity and price; real totals re-price at base-year rates. (ii) Deflator $=$ nominal $\\div$ real $\\times 100$, exactly 100 on the base year. (iii) Growth decomposes multiplicatively \u2014 divide, never subtract, when the answer must be exact. (iv) The FY25 official pair reads 330.68 nominal against 187.97 real \u2192 175.92 on the 2011-12 base; the new 2022-23 base re-levels the ladder to 107.10 for FY26. (v) The deflator is an implicit Paasche across all domestic production; the CPI is a Laspeyres over a fixed consumption basket that includes imports. (vi) Exact real rates divide, and the shortcut overshoots. The next lesson asks what the census, so carefully de-priced, still cannot see.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Why bases are rebased at all',
      text: 'A base year is a census of the economy\u2019s SHAPE \u2014 which goods, which weights, which sources. Structures drift: new products appear, old ones fade, quality changes. The 2026 rebase to 2022-23 is the ninth such reset in India\u2019s accounts (the ladder runs from 1948-49 onward), and each reset exists so that the REAL series measures quantities against a RELEVANT price structure. Rebase arithmetic is therefore not a technicality but the reason India\u2019s real series still describes the economy it measures.',
    },
    {
      kind: 'para',
      text: 'The official pair deserves one more reading pass before the new base arrives. The FY25 deflator of 175.92 does not say prices ROSE 175.92% — it says prices stand at 175.92% of the base. And the pair’s two GROWTH rates are measured on the SAME base on both sides of each ratio: nominal 9.8% is current-over-current, real 6.5% is constant-over-constant, so the quotient 3.10% is a clean within-ruler comparison. This is why the decomposition is trustworthy even across a vintage: both factors are read off the same ruler before the division.',
    },
    {
      kind: 'example',
      title: 'Backing real growth out of a press headline',
      statement: 'A headline says: nominal GDP grew 9.8% and prices (deflator growth) rose 3.10%. What was real growth?',
      steps: [
        'Set up the product form: $(1 + g_{\\text{real}})(1 + g_{\\text{defl}}) = 1 + g_{\\text{nom}}$.',
        'Substitute: $(1 + g_{\\text{real}})(1.0310) = 1.098$.',
        'Divide: $1 + g_{\\text{real}} = 1.098 \\div 1.0310 = 1.0650$.',
        'Hence real growth $= 6.50\\%$ — and the official pair is reproduced from any two of its three numbers.',
      ],
    },
    {
      kind: 'heading', text: 'The official pair, base 2011-12' },
    {
      kind: 'para',
      text: 'India’s FY 2024-25 Provisional Estimates supply the cleanest textbook pair in the official record. Nominal GDP — the economy’s output at CURRENT prices — is ₹330.68 lakh crore, having grown 9.8% from FY 2023-24’s ₹301.23. Real GDP — the same output repriced at 2011-12’s prices — is ₹187.97 lakh crore, having grown 6.5% from ₹176.51. The deflator: $330.68 \\div 187.97 \\times 100 = 175.92$, and its growth: $1.098 \\div 1.065 - 1 = 3.10\\%$. One pair, four numbers, and every one of them is exam-live.',
    },
    {
      kind: 'para',
      text: 'The pair also shows why BOTH totals must be published. The nominal total answers the fiscal questions — tax collections, debt ratios, wage bills scale with CURRENT rupees, so budget arithmetic is nominal arithmetic. The real total answers the welfare and growth questions — how much STUFF the economy made. A newspaper headline that says the economy grew 9.8% is quoting nominal; the growth exam answer is 6.5%; and the 3.10% in between is the year’s measured price rise across ALL domestic production. Three different honest questions, three different numbers.',
    },
    {
      kind: 'para',
      text: 'The per-capita figures ride the same split. The official table’s per-capita GDP of ₹1,33,501 is a REAL per-capita figure on the 2011-12 base; its 5.5% growth is real growth per head. Nominal per-capita magnitudes exist alongside them precisely so that wage and budget comparisons can be made in current rupees. Whenever a question says per-capita INCOME without a qualifier, the safe reading is real per-capita NNI — the welfare quantity — and the deflation arithmetic behind it is this lesson’s own.',
    },
    {
      kind: 'example',
      title: 'Reading the deflator as a price level',
      statement: 'The FY25 deflator stands at 175.92 on the 2011-12 base. Express the average price rise since the base year as a percent, and as an approximate annual rate over the twelve-year span.',
      steps: [
        'The level: prices are $175.92\\%$ of base-year prices.',
        'The rise: $175.92 - 100 = 75.92\\%$ cumulatively.',
        'The annual rate: $1.7592^{1/12} - 1 \\approx 0.048$ — about $4.8\\%$ a year on a geometric average.',
        'Check against the decomposition route: recent-year deflator growth ran near $3\\%$, with earlier vintages higher — the geometric average reconciles the two.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Why bases are rebased at all',
      text: 'A base year is a census of the economy’s SHAPE — which goods, which weights, which sources. Structures drift: new products appear, old ones fade, quality changes. The 2026 rebase to 2022-23 is the ninth such reset in India’s accounts (the ladder runs from 1948-49 onward), and each reset exists so that the REAL series measures quantities against a RELEVANT price structure. Rebase arithmetic is therefore not a technicality but the reason India’s real series still describes the economy it measures.',
    },
    {
      kind: 'para',
      text: 'The rebase also rewrote the LEVELS of the same year: FY 2024-25 nominal GDP is ₹330.68 lakh crore on the old base but ₹318.07 lakh crore on the new one. That is not a contradiction and not an error — it is the rebase reweighting the production basket and revising source data, exactly what a rebase is FOR. The exam-safe habit: when a question quotes a rupee LEVEL, ask which base and which vintage; when it quotes a GROWTH RATE, the base matters less. Every 2026-era answer sheet that forgets this conflates two rulers.',
    },
    {
      kind: 'para',
      text: 'Why does Paasche sit LOWER here? Because buyers partially dodged the dearer good: A’s price rose a fifth while its quantity fell a tenth; B’s unchanged price drew the extra volume. The frozen-weight index keeps charging you for the A you no longer buy; the moving-weight index credits the substitution. The general law — when substitution happens, Laspeyres prices rise faster than Paasche — is the reason statistical agencies rebase CPI baskets periodically, and the reason the GDP deflator (whose weights are each year’s ACTUAL output) is called an implicit index: it needs no fixed basket because the national accounts provide the weights.',
    },
    {
      kind: 'para',
      text: 'The two families also answer different honesty questions. The Laspeyres CPI tells the household how much MORE it costs to buy LAST year’s life today — the compensation question, which is why wage contracts and dearness allowances index on it. The Paasche deflator tells the statistician how much of the nominal expansion was price across what was ACTUALLY produced — the measurement question. Neither is the true cost of living; each is the right instrument for its own question, and exams reward naming the instrument.',
    },
    {
      kind: 'para',
      text: 'The same division prices real WAGES: a 6% wage rise against 4% inflation is a $\\frac{1.06}{1.04} - 1 = 1.92\\%$ real gain, not 2%. And it prices real EXCHANGE comparisons across vintages: seat A’s per-capita figures are real quantities precisely because this lesson’s arithmetic stripped the price layer off them. The two lessons form one ruler-craft: seat A measured, this lesson de-priced — and every growth sentence in the exam papers is the product of the two.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) nominal totals fuse quantity and price; real totals re-price at base-year rates. (ii) Deflator $=$ nominal $\\div$ real $\\times 100$, exactly 100 on the base year. (iii) Growth decomposes multiplicatively — divide, never subtract, when the answer must be exact. (iv) The FY25 official pair reads 330.68 nominal against 187.97 real, a 175.92 deflator on the 2011-12 base; the new 2022-23 base re-levels the ladder to 107.10 for FY26. (v) The deflator is an implicit Paasche across all domestic production; the CPI is a Laspeyres over a fixed consumption basket that includes imports. (vi) Exact real rates divide, and the shortcut overshoots. The next lesson asks what the census, so carefully de-priced, still cannot see.',
    },
    {
      kind: 'heading', text: 'Index-number craft: the exam form' },
    {
      kind: 'para',
      text: 'The exam questions on this material come in five recurring shapes, and each has a two-line method. Shape one: compute the deflator from a nominal-real pair — divide, attach the base, stop talking. Shape two: back out the missing member of the growth trio — compose or decompose multiplicatively, never by subtraction. Shape three: compute Laspeyres and Paasche on a small census — build the two numerators and two denominators as four separate totals, then two divisions. Shape four: explain a CPI-versus-deflator divergence — basket breadth, import content, and the weight-frozen-versus-weight-moving distinction, in that order. Shape five: convert a nominal contract quantity to real — the Fisher division, with the overshoot named.',
    },
    {
      kind: 'para',
      text: 'Shape three deserves the worked pattern written out once more, because it is the most mechanical and the most fumbled. The Laspeyres numerator prices the BASE basket at CURRENT prices; the denominator prices the base basket at base prices (which is just base nominal GDP). The Paasche numerator prices the CURRENT basket at current prices (current nominal GDP); the denominator prices the current basket at BASE prices (which is current real GDP). Once the four totals are named, the two indices are two divisions — and the naming IS the understanding: Laspeyres answers what the OLD basket costs now; Paasche answers what the NEW basket costs now relative to what it would have cost then.',
    },
    {
      kind: 'example',
      title: 'The four-totals naming drill on the lesson’s census',
      statement: 'For good A (price 10 to 12, quantity 100 to 90) and good B (price 20 to 20, quantity 50 to 70), name and compute all four index totals, then both indices.',
      steps: [
        'Laspeyres numerator (base basket, current prices): $12 \\times 100 + 20 \\times 50 = 2{,}200$.',
        'Laspeyres denominator (base basket, base prices): $10 \\times 100 + 20 \\times 50 = 2{,}000$.',
        'Paasche numerator (current basket, current prices): $12 \\times 90 + 20 \\times 70 = 2{,}480$.',
        'Paasche denominator (current basket, base prices): $10 \\times 90 + 20 \\times 70 = 2{,}300$.',
        'Hence Laspeyres $= 110.0$ and Paasche $= 107.83$ — and the substitution story explains the ordering.',
      ],
    },
    {
      kind: 'para',
      text: 'A final craft note on QUOTING. A deflator without its base is a number without a unit; an index without its reference year is a direction without a map. The full honest quotation has three parts — the value (107.10), the reference (base 2022-23 = 100), and the vintage (second advance estimate, February 2026). Exams quietly reward all three: the value earns the mark, the base earns the method mark, the vintage earns the reading-comprehension mark. Say all three, every time.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the 2026-era answer sheet',
      text: 'From 2026 the Indian accounts run on TWO published series during the transition: the old base 2011-12 vintages, and the new base 2022-23 series released 27 February 2026. Answer sheets must therefore QUOTE THE BASE with every level, use the NEW series for current-year growth questions (the SAE readings 345.47 nominal and 322.58 real for FY 2025-26), and treat old-base levels as history, not error. UGC NET Economics unit 2 and CUET both frame questions exactly this way from the 2026 cycle onward.',
    },
    {
      kind: 'para',
      text: 'The tea census also exposes what a fixed basket HIDES. Between the two years the economy drank more tea — 12 kg against 10 — but it never changed WHAT it drinks. Real economies do the opposite: the basket itself turns over, goods appear (smartphones did not exist in 2011-12), qualities improve, and a fixed-price valuation of a NEW basket is always an approximation. This is the deep reason bases are rebased periodically: each rebase re-chooses the ruler so that the approximation stays honest. The deflator of any single year is therefore a careful estimate of price change, not a measurement of it — the honesty that separates statistics from arithmetic.',
    },
    {
      kind: 'para',
      text: 'Quality change deserves its own sentence, because exam essay lines ask for it. If this year’s phone costs the same as last year’s but does twice the work, the TRUE price of phone-services fell; a naive price index reports zero inflation. Statistical agencies attempt quality adjustments — hedonic methods, model-comparisons — and the honest answer is that some quality change escapes every index. The deflator inherits this honesty problem from all price indices; the exam-safe statement is that measured deflator growth slightly OVERSTATES pure price change when quality is improving, because the improvements are priced as if they were the old good.',
    },
    {
      kind: 'para',
      text: 'The new series’ sectoral rewrite makes the same point concretely. Between the 2011-12 and 2022-23 rulers, the economy’s production basket shifted visibly: services grew faster than goods, digital and platform activity entered the frame, and the corporate database used for measurement was overhauled. The new base thus re-weights the deflator’s implicit basket toward what India now produces — which is precisely why its price picture (107.10 by the SAE vintage) describes 2025-26 better than the old ruler’s could. Rebase arithmetic is basket maintenance, and basket maintenance is why the series stays true.',
    },
    {
      kind: 'para',
      text: 'One more bond to seat A: the deflator’s Paasche shape is the expenditure identity in disguise. Its numerator IS nominal GDP (the identity’s own total at current prices); its denominator IS real GDP (the identity’s total at base prices). So the deflator is not a third thing bolted onto the accounts — it is the RATIO of the two lenses seat A built. That is why the press note can print nominal and real and let the user compute the deflator: no third measurement exists, only the quotient. A question that asks how the deflator is constructed from the accounts is asking for exactly this recognition.',
    },
    {
      kind: 'para',
      text: 'Practice the recognition once on the official numbers. Nominal FY25: 330.68. Real FY25: 187.97. The quotient: 175.92. Now re-read the quotient as an economy story: to buy the SAME real output at 2011-12 prices cost 187.97; at 2024-25 prices it cost 330.68; the price layer between the two receipts is 75.92% thick. The next year’s thickness (on the new ruler) is 7.10% — the same layer, thinner because the ruler starts closer to now. Thickness is relative; the THINNING RATE (deflator growth) is the inflation number. Every deflator sentence in every exam is one of these two sentences wearing a costume.',
    },
    {
      kind: 'para',
      text: 'And a last word on the division habit itself. Every repair this lesson made to a shortcut — the growth decomposition, the Fisher rate, the real wage — was the same repair: replace a subtraction with a division. The subtraction ignores the cross-term; the division includes it. When rates are small the damage is pennies; when rates are large (hyperinflations, exam distractors set at 40% and 25%) the subtraction is off by whole percentage points. The habit generalizes beyond economics: compose multiplicative processes multiplicatively. The deflator arithmetic is where the habit is trained.',
    },
    {
      kind: 'para',
      text: 'The table of the two rulers rewards one more column of thought: the VINTAGE column. The old series’ FY25 figures are Provisional Estimates from May 2025 — they will be revised again (First Revised, then Final) as better data arrive, INDEPENDENT of the base change. The new series’ FY26 figures are Second Advance Estimates — earlier in the revision ladder, and themselves destined for revision. So the full honest label for any figure is series-base-year, magnitude, and revision vintage. The exam papers from 2026 onward test exactly this three-part literacy, because the transition period makes lazy quoting visibly wrong.',
    },
    {
      kind: 'para',
      text: 'For the GDP-deflator-versus-CPI contrast, one more concrete divergence example cements the mechanics. Suppose an oil price spike lifts import prices 10% in a year while domestic production prices barely move. The CPI, whose basket includes fuel and imported goods at frozen weights, jumps; the deflator, which prices only DOMESTIC production and re-weights toward whatever India actually made, moves little. The wage negotiator watching the CPI and the national accountant watching the deflator will honestly disagree about “inflation” — because they are answering different questions with different baskets. Neither is wrong; the vocabulary must carry the distinction.',
    },
    {
      kind: 'para',
      text: 'The Laspeyres–Paasche ordering has one more exam-facing consequence worth naming: BIAS DIRECTION. A Laspeyres price index systematically OVERSTATES the cost-of-living rise (it ignores beneficial substitution), and a Paasche systematically UNDERSTATES it (it assumes the substitution is free). Irving Fisher’s ideal index — the geometric mean of the two — brackets the truth, and some statistical agencies report chain-weighted indices precisely to split the difference. India’s deflator stays Paasche-form because the accounts themselves provide the current weights; the exam answer names the bias directions and the Fisher compromise.',
    },
    {
      kind: 'para',
      text: 'Walk one full exam numeric end to end to see every law working together. A paper states: nominal GDP grew from 2,000 to 2,352 across two years; the deflator moved from 100 to 120; find real growth and state the base. Method: the deflator’s base is year 1 (it reads 100 there). Real year 2: $2{,}352 \\div 120 \\times 100 = 1{,}960$. Real growth: $1{,}960 \\div 2{,}000 - 1 = -2\%$ — the economy SHRANK in real terms while expanding 17.6% nominally, because 20% inflation absorbed and exceeded the whole nominal gain. Every trap in the paper is now visible: the nominal reader sees growth, the real reader sees contraction, and only the deflator’s arithmetic reconciles them.',
    },
    {
      kind: 'para',
      text: 'The reverse construction is the setter’s other favourite: build a question FROM the identities so that each wrong option is a specific slip. Given real growth 6.5% and inflation 3.10%, the nominal growth MUST be $1.065 \\times 1.0310 - 1 = 9.80\%$; the distractors are 9.6% (subtraction), 9.9% (cross-term added instead of multiplied), 6.5% (inflation ignored), and 3.10% (the two rates swapped). Knowing the setter’s construction does not just answer this question — it inoculates against the whole family, because every member is the same product-form identity with different clothing.',
    },
    {
      kind: 'para',
      text: 'One closing connection to the chapter’s opening lesson, stated once for the revision file. Seat A’s three lenses measured the economy ONCE — at current prices, fused. This lesson’s arithmetic runs the same totals through the deflator and reads them AGAIN at base prices, separated. The next lesson interrogates what the separated numbers still hide — the home production the market never priced, the distribution the mean never shows, the damage the ledger never books. The ruler-craft of measurement and de-pricing is now complete; the honesty-craft of interpretation is what remains.',
    },
    {
      kind: 'para',
      text: 'A footnote for the historically curious, which exam essays sometimes ask for. Index numbers of output date to the late seventeenth century, when William Petty and Gregory King attempted England’s income; the Laspeyres and Paasche formulas are named for the nineteenth-century German statisticians who formalized them, and Irving Fisher — economist and Yale engineer — systematized the ideal-index compromise. The vocabulary this lesson uses is therefore older than most of the data it now measures; the deflator arithmetic is one of the oldest continuously-running crafts in economics, and the 2026 rebase is simply its newest Indian run.',
    },
    {
      kind: 'exercises',
      title: 'The deflator arithmetic \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'An economy\u2019s nominal GDP is 500 and its real GDP on the chosen base is 400. Compute the deflator.',
              solution: [
                'Sol. The deflator is the nominal-over-real ratio scaled by 100 \u2014 one division.',
                '$500 \\div 400 \\times 100 = 125$.',
                'Read it: prices are 125% of base-year prices \u2014 a 25% rise since the base.',
              ],
              answer: '125',
            },
            {
              q: 'State the two things the base year fixes, and what the deflator equals in the base year itself.',
              solution: [
                'Sol. The base year pins the price structure used for every real total \u2014 and pins the deflator\u2019s 100.',
                'It fixes (i) the prices at which quantities are re-valued and (ii) the index\u2019s reference level.',
                'In the base year, nominal and real coincide, so the deflator is exactly 100.',
              ],
              answer: 'The base\u2019s prices for re-valuation and the index\u2019s 100; the deflator is exactly 100 in the base year.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Year-2 nominal GDP is 1,560; year-2 real GDP on the year-1 base is 1,200. Compute the deflator and both growth rates if year-1 nominal was 1,000 and year-1 real was 1,000.',
              solution: [
                'Sol. Deflator first, then the two growth factors \u2014 all divisions.',
                'Deflator: $1{,}560 \\div 1{,}200 \\times 100 = 130$.',
                'Nominal growth: $1{,}560 \\div 1{,}000 - 1 = 56\\%$. Real growth: $1{,}200 \\div 1{,}000 - 1 = 20\\%$.',
                'Check the product form: $1.20 \\times 1.30 = 1.56$ \u2014 the decomposition closes exactly.',
              ],
              answer: 'Deflator 130; nominal +56%, real +20%; 1.20 \u00d7 1.30 = 1.56.',
            },
            {
              q: 'A published pair: nominal growth 9.8%, real growth 6.5%. Compute the exact deflator growth, and give the shortcut\u2019s answer for contrast.',
              solution: [
                'Sol. Divide the factors; subtract only as a first guess.',
                'Exact: $1.098 \\div 1.065 - 1 = 0.030986$ \u2192 $3.10\\%$.',
                'Shortcut: $9.8 - 6.5 = 3.3\\%$ \u2014 overshoots by the cross-term.',
                'The exam answer is 3.10%; the shortcut is only the warm-up.',
              ],
              answer: 'Exact 3.10%; shortcut 3.3% (overshoots).',
              figures: [
                {
                  caption: 'The two bars of this exercise: the exact 3.10% against the shortcut\u2019s 3.30% \u2014 the gap is the cross-term.',
                  svg: macro1BSol1({ aria: 'Two bars: exact deflator growth 3.10 percent from dividing 1.098 by 1.065, against the shortcut 3.30 percent from subtracting; a dashed gap labelled the cross-term.' }),
                },
              ],
            },
            {
              q: 'A wage settles 6% for a year with 4% inflation. Compute the exact real gain.',
              solution: [
                'Sol. The same Fisher division, wage clothing.',
                '$1.06 \\div 1.04 - 1 = 0.01923$ \u2192 $1.92\\%$.',
                'The shortcut $6 - 4 = 2\\%$ overshoots \u2014 state both and quote the exact one.',
              ],
              answer: 'Exact 1.92% (shortcut 2% overshoots).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'From the official pair (nominal 330.68, real 187.97 lakh crore), compute the FY25 deflator to two decimals and state its meaning with the base attached.',
              solution: [
                'Sol. One division, then the honest sentence.',
                '$330.68 \\div 187.97 \\times 100 = 175.92$.',
                'Meaning: FY25 prices stood at 175.92% of their 2011-12 selves \u2014 a 75.92% cumulative rise on the 2011-12 base.',
              ],
              answer: '175.92 on the 2011-12 base \u2014 prices 75.92% above the base year.',
            },
            {
              q: 'On the new series, FY26 SAE nominal is 345.47 and real is 322.58 lakh crore. Compute the deflator and reconcile it against the old-base 175.92.',
              solution: [
                'Sol. Same division, different ruler.',
                '$345.47 \\div 322.58 \\times 100 = 107.10$ on the 2022-23 base.',
                'Reconciliation: 175.92 and 107.10 are the SAME economy on two rulers \u2014 the deflator\u2019s 100 sits at 2011-12 in one series and 2022-23 in the other.',
                'Growth rates travel between the bases; levels do not.',
              ],
              answer: '107.10 on the 2022-23 base; the two levels are base-relative, not contradictory.',
            },
            {
              q: 'Compute the Laspeyres and Paasche price indices for year 2: good A price 10 \u2192 12, quantity 100 \u2192 90; good B price 20 \u2192 20, quantity 50 \u2192 70.',
              solution: [
                'Sol. Laspeyres freezes base quantities; Paasche uses year-2 quantities.',
                'Laspeyres: numerator $12 \\times 100 + 20 \\times 50 = 2{,}200$; denominator $10 \\times 100 + 20 \\times 50 = 2{,}000$; index $110.0$.',
                'Paasche: numerator $12 \\times 90 + 20 \\times 70 = 2{,}480$; denominator $10 \\times 90 + 20 \\times 70 = 2{,}300$; index $107.83$.',
                'Paasche sits below Laspeyres because buyers dodged the dearer good \u2014 substitution at work.',
              ],
              answer: 'Laspeyres 110.0; Paasche 107.83.',
              figures: [
                {
                  caption: 'The census\u2019s four bars: each index\u2019s numerator against its denominator \u2014 2,200/2,000 and 2,480/2,300.',
                  svg: macro1BSol2({ aria: 'Four bars: Laspeyres numerator 2,200 over denominator 2,000, Paasche numerator 2,480 over denominator 2,300; footnote: same prices, different weights.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A press note reports nominal GDP grew 11.0% on the new base while real GDP grew 8.2%. Back out the exact deflator growth, and state what the number measures.',
              solution: [
                'Sol. Divide the two growth factors.',
                '$1.110 \\div 1.082 - 1 = 0.02588$ \u2192 $2.59\\%$.',
                'It measures the growth of prices across ALL domestic production on the new base \u2014 the implicit Paasche price rise.',
                'The shortcut 2.8% overshoots; quote the division.',
              ],
              answer: 'Exact deflator growth 2.59% \u2014 the implicit price rise of domestic production.',
            },
            {
              q: 'An economy reports deflator 128 in year 2 and 120 in year 1 (same base). Compute the inflation rate for the year, and the nominal growth if real growth was 4%.',
              solution: [
                'Sol. Deflator growth IS the inflation rate here; then compose.',
                'Inflation: $128 \\div 120 - 1 = 6.67\\%$.',
                'Nominal factor: $1.04 \\times 1.0667 = 1.1093$ \u2192 $10.93\\%$.',
                'The shortcut $4 + 6.67 = 10.67\\%$ overshoots by the cross-term.',
              ],
              answer: 'Inflation 6.67%; nominal growth 10.93% (shortcut 10.67% overshoots).',
            },
            {
              q: 'The CPI rises 7% while the GDP deflator rises 3.1% in the same year. Give TWO structural reasons the pair can diverge so far, grounded in this lesson\u2019s basket story.',
              solution: [
                'Sol. The two indices price different baskets with different weights.',
                'Reason one: the CPI\u2019s fixed basket includes IMPORTED goods; the deflator covers only domestic production \u2014 an import-price spike lifts the CPI alone.',
                'Reason two: the CPI\u2019s weights are frozen (Laspeyres) while the deflator\u2019s move with output each year (Paasche) \u2014 substitution makes the frozen index rise faster.',
                'Hence a 7-vs-3.1 gap is structural, not a data error.',
              ],
              answer: 'Import content of the CPI basket; frozen vs moving weights (Laspeyres vs Paasche).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A three-year table reads: nominal 100, 118, 141.6; deflator 100, 108, 118. Compute real GDP for each year and the year-by-year real growth rates.',
              solution: [
                'Sol. Real = nominal over deflator \u00d7 100, year by year.',
                'Year 1: real $= 100$. Year 2: $118 \\div 108 \\times 100 = 109.26$. Year 3: $141.6 \\div 118 \\times 100 = 120.0$.',
                'Real growth year 2: $9.26\\%$; year 3: $120 \\div 109.26 - 1 = 9.83\\%$.',
                'Check year 3 directly: nominal $+20\\%$ against deflator $+9.26\\%$ composes to $1.20 \\div 1.0926 = 1.0983$. \u2713',
              ],
              answer: 'Real 100, 109.26, 120.0; real growth 9.26% then 9.83%.',
            },
            {
              q: 'Rebase practice: an economy\u2019s deflator reads 180 on the old base (base year 2010). The same year reads 150 on the new base. State the new-base value of the 180 reading and what travels unchanged.',
              solution: [
                'Sol. Levels convert by the ratio of the two rulers\u2019 readings of the same year.',
                'The same year reads 180 on the old ruler and 150 on the new: the conversion factor is $150 \\div 180$.',
                'New-base value: $180 \\times \\frac{150}{180} = 150$ \u2014 the level MOVES, the underlying prices do not.',
                'Growth rates computed within either series are untouched by the conversion.',
              ],
              answer: '150 on the new base \u2014 levels convert by the rulers\u2019 cross-ratio, growth rates travel.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A two-good economy reports: good C price 5 \u2192 6, quantity 40 \u2192 50; good D price 8 \u2192 8, quantity 25 \u2192 30. Compute nominal GDP, real GDP (year-1 base) and the deflator for year 2, then explain why the deflator is Paasche-shaped and compute the Laspeyres index for contrast.',
              solution: [
                'Sol. Build the totals, then read the deflator\u2019s shape.',
                'Nominal year 2: $6 \\times 50 + 8 \\times 30 = 540$. Nominal year 1: $5 \\times 40 + 8 \\times 25 = 400$.',
                'Real year 2 at year-1 prices: $5 \\times 50 + 8 \\times 30 = 490$. Deflator: $540 \\div 490 \\times 100 = 110.20$.',
                'Numerator and denominator both use YEAR-2 quantities \u2014 current-quantity weights: Paasche by construction.',
                'Laspeyres contrast: $\\frac{6 \\times 40 + 8 \\times 25}{400} \\times 100 = \\frac{440}{400} \\times 100 = 110.0$ \u2014 close here only because substitution was mild.',
              ],
              answer: 'Nominal 540, real 490, deflator 110.20; Paasche-shaped (year-2 weights); Laspeyres 110.0.',
              figures: [
                {
                  caption: 'The Fisher panel for the real-rate arithmetic this set drills: one rupee\u2019s nominal journey, the deflation, the exact 2.86%.',
                  svg: macro1BSol3({ aria: 'Two panels: one rupee grows to 1.08 nominal, deflated by 1.05 to an exact real rate of 2.86 percent; the right panel derives n minus i over 1 plus i, explaining why the 3 percent shortcut overshoots.' }),
                },
              ],
            },
            {
              q: 'A skeptical reader says: \u201cthe new series cut FY25 nominal GDP from 330.68 to 318.07 lakh crore \u2014 the economy SHRANK.\u201d Write the correction the deflator arithmetic licenses, citing what travels and what does not.',
              solution: [
                'Sol. Separate the level question from the growth question.',
                'The rebase re-expresses levels on a 2022-23 ruler and revises sources \u2014 330.68 and 318.07 are the same year on two rulers, not two sizes of the economy.',
                'What travels between the bases is the GROWTH structure (the new series\u2019 own nominal growths 11.0% and 9.7% read off the new ruler) \u2014 real quantities were re-valued at 2022-23 prices, not reduced.',
                'The deflator\u2019s own re-leveling (the 175.92-style reset to 107.10) is what makes the two rulers non-comparable level-wise by design.',
              ],
              answer: 'Same year, two rulers: levels re-express, growth rates travel; no shrinking occurred.',
            },
          ],
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Check yourself before moving on',
    },
    {
      kind: 'quiz',
      title: 'The Deflator Arithmetic \u2014 five questions',
      items: [
    {
      q: 'The GDP deflator for year t is defined as',
      options: [
        'real GDP divided by nominal GDP, times 100',
        'nominal GDP divided by real GDP, times 100',
        'nominal GDP minus real GDP, times 100',
        'the CPI of year t divided by the CPI of the base year',
        'nominal GDP of year t divided by nominal GDP of the base year, times 100',
      ],
      answer: 1,
      explain: 'The deflator prices the SAME quantities twice \u2014 once at current rates, once at base rates \u2014 so it is nominal OVER real, scaled by 100. Option (0) is the reciprocal; (2) is a difference, not an index; (3) confuses the deflator with the CPI; (4) is a nominal-growth index, not a price index.',
    },
    {
      q: 'In the tea economy (10 kg at \u20b9200 in year 1; 12 kg at \u20b9260 in year 2), the year-2 deflator on the year-1 base is',
      options: [
        '100 (year 2 is the base)',
        '156 (the nominal growth factor)',
        '130 exactly',
        '120 (the real growth factor)',
        '56 (the nominal growth percentage)',
      ],
      answer: 2,
      explain: 'Nominal year 2 is $3{,}120$; real year 2 at year-1 prices is $12 \\times 200 = 2{,}400$; deflator $= 3{,}120 \\div 2{,}400 \\times 100 = 130$ exactly. Option (0) misreads the base; (1) and (4) quote nominal growth, not prices; (3) quotes quantities.',
    },
    {
      q: 'The new national-accounts series released on 27 February 2026 uses which base year, and what is the moral for deflator LEVELS?',
      options: [
        'base 2011-12; levels are unchanged across bases',
        'base 2022-23; levels rise mechanically with every rebase',
        'base 2011-12; only growth rates are re-expressed',
        'base 2021-22; levels are internationally standardised',
        'base 2022-23; levels are base-relative, so the same economy reads differently on the two rulers',
      ],
      answer: 4,
      explain: 'The official press note names FY 2022-23 as the new base \u2014 a recent normal year after COVID with robust data. The deflator re-levels: 175.92 on the old base for FY25, 107.10 on the new base for FY26 \u2014 levels are base-relative, growth rates travel. Option (0) forgets the rebase entirely; (1) invents a mechanical rule; (2) has the rebase backwards; (3) names a base that was never adopted.',
    },
    {
      q: 'On the two-goods census of this lesson, the Paasche index (107.83) sits BELOW the Laspeyres (110.0) because',
      options: [
        'Paasche always sits below Laspeyres by construction',
        'the two indices use different base years',
        'Paasche excludes imported goods and Laspeyres does not',
        'the census contains an arithmetic error',
        'buyers partially dodged the dearer good, so the current-weight basket loads less on the price rise',
      ],
      answer: 0,
      explain: 'Substitution: good A\u2019s price rose 20% while its quantity fell from 100 to 90, and the extra volume went to unchanged-price B. The moving-weight index therefore charges less for the rise. Option (0) overstates the generality \u2014 the ordering is a substitution phenomenon, not an identity; (1) and (2) confuse the basket story with the CPI story; (3) is false \u2014 both indices here use the same two goods.',
    },
    {
      q: 'A loan pays 8% nominal with inflation at 5%. The EXACT real rate is',
      options: [
        '3.00% \u2014 the arithmetic shortcut',
        '3.13% \u2014 the shortcut run the other way',
        '2.50% \u2014 inflation subtracted twice',
        '2.86% \u2014 the exact division 1.08/1.05 \u2212 1',
        '5.00% \u2014 the inflation rate itself',
      ],
      answer: 3,
      explain: 'The exact real rate is $\\frac{1.08}{1.05} - 1 = 2.857\\%$, which rounds to $2.86\\%$ \u2014 the shortcut $8 - 5 = 3\\%$ OVERSHOOTS by the cross-term. Option (0) is the classic trap; (1), (2) and (4) are magnitudes with no derivation from the data.',
    },
      ],
    },
  ],
}

export const lessonMacro1C: Lesson = {
  id: 'macro-nia-gdp-honest-limits',
  number: '1.3',
  title: 'GDP\u2019s Honest Limits',
  concepts: [
    'production boundary',
    'non-market production',
    'GDP per capita as a mean',
    'median versus mean',
    'externalities',
    'defensive expenditure',
    'composition blindness',
    'green accounting',
  ],
  objectives: [
    'State the market-boundary convention that defines measured production, and classify any activity as inside or outside it',
    'Quantify the home-ledger blind spot on a self-contained census and explain why the convention survives anyway',
    'Contrast the mean GDP per capita with the median it hides, and compute the median/mean ratio as a one-number spread probe',
    'Price an externality\u2019s two-sided ledger failure \u2014 unbilled harm and billed cleanup \u2014 on a worked adjustment',
    'Apply the four-question reader\u2019s protocol (boundary, spread, damage, composition) to any GDP claim before believing it',
  ],
  prerequisites: ['macro-nia-three-lenses'],
  sources: ['ncert-12-macro-leec102', 'mospi-pe-fy2024-25'],
  blocks: [
    { kind: 'heading', text: 'What the census cannot see' },
    {
      kind: 'para',
      text: 'Two lessons built GDP carefully: seat A measured the same total through three doors; seat B stripped the price layer off it. This lesson interrogates the ruler itself \u2014 because GDP is not a measurement of WELFARE. It is a production census with a fixed questionnaire: it records what passes through MARKETS at MARKET prices within the territory in the year. Everything the questionnaire does not ask about, the total cannot report. NCERT\u2019s class-12 chapter closes with exactly this register \u2014 non-monetary exchanges, externalities, and the distribution question \u2014 and every serious exam paper tests whether the student can separate the number from the claims made on it.',
    },
    {
      kind: 'para',
      text: 'The discipline here is precision, not cynicism. GDP is a superb measure of what it measures \u2014 marketed production \u2014 and the previous two lessons earned it that respect. The failure mode is OVER-READING: treating a production census as a well-being index. The cure is a checklist of blind spots, each with its own small arithmetic, so that the reader can say not just \u201cGDP misses it\u201d but \u201cGDP misses THIS much of it, under THESE assumptions\u201d. Four blind spots make the checklist: the home ledger, the spread, the damage, and the composition.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The production boundary',
      text: 'The production boundary is said to be the convention that separates production the census counts (market transactions at market prices, plus a short list of imputations) from activity it does not (unpriced household production, leisure, own-account services within the home). Everything INSIDE the boundary enters GDP; everything outside is invisible to it, however valuable.',
    },
    { kind: 'heading', text: 'The home ledger' },
    {
      kind: 'para',
      text: 'Start with the largest blind spot: UNPRICED PRODUCTION. A meal cooked at a restaurant is a market service \u2014 the \u20b9150 bill is production, counted. The identical meal cooked at home is outside the boundary \u2014 no transaction, no price, no count. The cooking labour, the planning, the care \u2014 all real production, all invisible. Run our island census: the measured economy produces 3,000 (all marketed); the UNPRICED home ledger \u2014 meals, childcare, elder care, cleaning, repair \u2014 is worth 1,200 at any reasonable shadow price. The extended total is 4,200: the blind spot is 40% of the measured economy. Figure 1 draws it to scale.',
    },
    {
      kind: 'figure',
      caption: 'The island census, drawn to scale. Measured GDP 3,000 (green) against the extended total 4,200 (orange), with the unpriced home ledger 1,200 as the amber slice. The blind spot is 40% of the measured total \u2014 not an edge case but a third of the true production story.',
      svg: macro1CFig1({ aria: 'Two bars: measured GDP 3,000 and extended GDP 4,200, with an amber slice of 1,200 marked the home ledger; footnote: the unpriced 1,200 is 40 percent of the measured total.' }),
    },
    {
      kind: 'para',
      text: 'The meal that moves home is the sharpest single illustration. A family that hires a cook adds \u20b96,000 a month to GDP. The same family, the same meals, cooked by a family member: zero. If the family\u2019s member stops hiring the cook and cooks instead, GDP FALLS by 6,000 a month while the meals continue unchanged \u2014 measured output falls and nobody is one meal poorer. Figure 2\u2019s two panels carry the \u20b9150 version: same meal, two ledgers.',
    },
    {
      kind: 'figure',
      caption: 'The same meal under the two conventions. Left: eaten at the restaurant \u2014 a \u20b9150 market transaction, GDP +150. Right: eaten at home \u2014 outside the boundary, GDP \u2212150 if the family had previously eaten out. The meal is identical; only the ledger moved.',
      svg: macro1CFig2({ aria: 'Two panels: a meal eaten at the restaurant adds 150 rupees to GDP as a market transaction; the same meal eaten at home is outside the production boundary, a minus 150 ledger move; footnote: the meal is identical, the ledger moved.' }),
    },
    {
      kind: 'para',
      text: 'Why does the convention survive, given that absurdity? Three honest reasons. FIRST, comparability: a boundary that classifies every activity by whether it passes a market is CHECKABLE \u2014 a shadow-price boundary would need a price for every unpriced hour, invented by the statistician, contested by everyone. SECOND, stability: the market boundary moves slowly, so GDP comparisons across years compare like with like. THIRD, incentive: the measured economy is where taxes, wages and policy bite, so the ruler is built for the instrument\u2019s users. The blind spot is real; the alternative is worse. Exams reward stating all three \u2014 the convention is a TRADE-OFF, not an oversight.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The imputation exception',
      text: 'The boundary is not perfectly market-pure: official practice IMPUTES a handful of unpriced flows \u2014 most famously the rent owner-occupiers implicitly pay themselves for their own housing, and the farm output consumed by the farm household. The exception proves the rule: imputations exist where the flow is LARGE, STABLE and PRICABLE BY PROXY (rents have a market next door). Home cooking fails all three tests \u2014 no proxy market prices it \u2014 so it stays outside.',
    },
    { kind: 'heading', text: 'Distribution: the mean is not the median' },
    {
      kind: 'para',
      text: 'GDP per capita \u2014 the aggregate divided by the population \u2014 is a MEAN. And a mean answers one question only: if the year\u2019s production were shared in equal rupees, how many would each person\u2019s stack hold? It says nothing about how the rupees ARE shared. Our twin economies make the point with two bars: Economy A and Economy B both post a mean of 10,000; A\u2019s median is 4,000, B\u2019s is 8,000. The median \u2014 the middle person\u2019s stack \u2014 differs by a factor of two, and the mean sees none of it. Figure 3 draws the pair.',
    },
    {
      kind: 'figure',
      caption: 'Twin economies, one mean. Both economies\u2019 mean per-capita is 10,000; the medians split 4,000 versus 8,000. The median/mean ratio \u2014 0.4 versus 0.8 \u2014 is the one-number spread probe: the further it sits below 1, the heavier the top of the distribution.',
      svg: macro1CFig3({ aria: 'Two panels: economy A with mean 10,000 and median 4,000, economy B with mean 10,000 and median 8,000; footnote: the median over mean ratio is the one-number spread probe.' }),
    },
    {
      kind: 'para',
      text: 'The arithmetic of the probe: A\u2019s median/mean ratio is $4{,}000 \\div 10{,}000 = 0.4$; B\u2019s is $8{,}000 \\div 10{,}000 = 0.8$. A ratio near 1 says the typical person sits near the average \u2014 a compressed distribution. A ratio far below 1 says the average is pulled UP by a heavy top \u2014 the typical person is much poorer than the mean suggests. No country publishes GDP per capita as a median, because distributions require household surveys; the exam skill is knowing that the mean is the PUBLIC number and the median is the CORRECTION.',
    },
    {
      kind: 'example',
      title: 'One economy, three honest readings',
      statement: 'An economy posts GDP per capita 10,000 with median income 4,000. Interpret: what does the 10,000 say, what does it hide, and what single further datum repairs it?',
      steps: [
        'The 10,000 says: production available per head IF shared equally \u2014 a quantity statement, seat A\u2019s per-capita arithmetic.',
        'It hides the SHAPE: the typical (median) person holds 4,000 \u2014 the mean is 2.5 times the median.',
        'The single datum that repairs it: the median itself \u2014 or equivalently the median/mean ratio 0.4 \u2014 one number that carries the spread.',
        'The honest sentence: production per head is 10,000; the typical person\u2019s income is 4,000; the gap is the distribution\u2019s shape.',
      ],
    },
    { kind: 'heading', text: 'Externalities: the ledger that misses both sides' },
    {
      kind: 'para',
      text: 'The third blind spot is two-sided. Side one: PRODUCTION THAT HARMS. A factory\u2019s output books its market price; the smoke\u2019s damage to health, crops and buildings books nowhere \u2014 the harm is an EXTERNALITY, a cost imposed on parties who never transacted. Side two: CLEANUP AS PRODUCTION. When the damage gets remediated \u2014 water purification, health treatment, relocation \u2014 that spending ADDS to GDP, because remediation is a market service. The ledger thus records the harm\u2019s COSTS as production while never recording the harm itself.',
    },
    {
      kind: 'para',
      text: 'Our island numbers make it concrete: measured GDP 3,000 includes a factory whose operations impose 300 of unbooked harm. The damage-adjusted total is $3{,}000 - 300 = 2{,}700$ \u2014 a 10% correction. And if the island then spends 300 REMEDIATING the harm, measured GDP RISES to 3,300 while true well-being is still short 300: the ledger books the cure and not the disease. Figure S2\u2019s three bars carry the whole story: 3,000 measured, 2,700 adjusted, 300 unbooked.',
    },
    {
      kind: 'figure',
      caption: 'The externality ledger. Measured 3,000, damage-adjusted 2,700, unbooked harm 300. The cleanup spending would push the measured total ABOVE the honest one \u2014 defensive expenditure is the ledger\u2019s most instructive failure.',
      svg: macro1CSol2({ aria: 'Three bars: measured GDP 3,000, damage-adjusted 2,700, unbooked harm 300; footnote: cleanup spending would add to GDP while the harm itself was never subtracted.' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Defensive expenditure',
      text: 'Spending undertaken to OFFSET harms that other production created \u2014 water treatment after pollution, health costs after unsafe air, rebuilding after preventable disasters \u2014 is said to be defensive expenditure. It books as ordinary production in GDP, though it restores nothing beyond what was lost. Exams test the recognition: defensive expenditure RAISES measured GDP while leaving true well-being unchanged.',
    },
    {
      kind: 'para',
      text: 'The natural-response register is GREEN ACCOUNTING \u2014 adjusting the national accounts for resource depletion and environmental damage. Its honest difficulty is the same difficulty the home ledger dodged: harms need PRICES, and prices need markets or contested valuations. The exam-safe position: green accounting is directionally right, methodologically hard, and its absence means every GDP figure is an UPPER BOUND on net production value once damages are counted.',
    },
    { kind: 'heading', text: 'Composition: what the rupees buy' },
    {
      kind: 'para',
      text: 'The fourth blind spot is the quietest: GDP counts rupees of production, not their USE. Our composition census: an economy that spends 2,000 building schools and one that spends 2,000 building tanks post IDENTICAL GDP. The census is agnostic by design \u2014 it answers how much was produced, never whether the production was worth wanting. Judging composition requires values the census deliberately does not hold: that is a citizen\u2019s question, not an accountant\u2019s. The exam skill is refusing BOTH overreachers \u2014 the claim that GDP growth is automatically good, and the claim that GDP is therefore worthless.',
    },
    {
      kind: 'figure',
      caption: 'The four blind spots on one page: the home ledger (boundary), the spread (mean versus median), the damage (externalities and defensive expenditure), and the composition (use-blindness). The four-question protocol at the bottom is this lesson\u2019s takeaway instrument.',
      svg: macro1CFig4({ aria: 'A two-by-two grid of blind spots: the home ledger, the spread, the damage, the composition, each with a one-line description; footnote: four questions to ask of any GDP figure.' }),
    },
    {
      kind: 'para',
      text: 'The composition blindness extends to QUALITY and to LEISURE. Two economies with identical GDP may differ in what the production is made OF \u2014 durable bridges against vanity projects \u2014 and in the leisure their workers keep: an economy that works 40-hour weeks and one that works 35 may post nearly equal production while living materially different lives. Leisure is unpriced, so it is invisible \u2014 the home ledger\u2019s mirror image on the time side. The four-question protocol catches all of these if the reader actually runs it.',
    },
    { kind: 'heading', text: 'Reading GDP honestly: the protocol' },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Question (i) \u2014 BOUNDARY: what market production does this figure cover, and what sizeable unpriced activity sits outside it?',
        'Question (ii) \u2014 SPREAD: is the claim about the mean, and what does the median (or the median/mean ratio) say?',
        'Question (iii) \u2014 DAMAGE: what harms did production impose that the ledger did not book, and what defensive spending is booking as fresh production?',
        'Question (iv) \u2014 COMPOSITION: what are the rupees actually buying, and does judging that require a value the census does not hold?',
      ],
    },
    {
      kind: 'para',
      text: 'Run the protocol on a real-shaped claim: \u201cGDP grew 6.5% real this year \u2014 living standards improved.\u201d Boundary: production grew, but if home-ledger activity shrank (say, care shifted into paid services), part of the growth is LEDGER MOVEMENT, not new production. Spread: per-capita growth was 5.5% (population grew), and the median\u2019s trajectory is unknown \u2014 the mean can improve while the typical person stagnates. Damage: if the growth was smokestack-heavy, the harm is unbooked. Composition: 6.5% of WHAT? The protocol converts a headline into four checkable questions \u2014 that is the whole skill.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the limits register',
      text: 'NCERT\u2019s chapter closes with the GDP-and-welfare register, and the exam boards test it verbatim: non-monetary exchanges, externalities, and income distribution are the three NCERT-named weaknesses \u2014 this lesson\u2019s four blind spots add the composition point and the defensive-expenditure trap. UGC NET Economics asks the limits as short notes; CUET asks them as statement-match; UPSC GS papers ask them as essay paragraphs with the green-accounting register named.',
    },
    {
      kind: 'para',
      text: 'A closing calibration, so the lesson does not oversteer. The four blind spots do not make GDP useless; they make it SPECIALISED \u2014 a production census for a market economy, superb at its own job. The honest reader holds two sentences at once: GDP is the best single number we have for MARKETED production and its short-run movements; and it is the wrong instrument for welfare, distribution, or sustainability, where the four questions must be answered with other data. Both sentences are exam answers; only their confusion is an error.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the production boundary is a convention \u2014 checkable and stable, at the price of the home ledger\u2019s invisibility. (ii) The blind spot has a SIZE: 40% on our island census \u2014 ask for the magnitude, not just the existence. (iii) GDP per capita is a mean; the median is the correction, and the median/mean ratio is the one-number probe. (iv) Externalities fail the ledger twice \u2014 unbilled harm, billed cleanup \u2014 and defensive expenditure is the trap to name. (v) Composition is a citizen\u2019s judgement the census deliberately does not hold. (vi) The four-question protocol \u2014 boundary, spread, damage, composition \u2014 is the instrument this lesson leaves in your hands. The chapter\u2019s last lesson turns from the ruler\u2019s limits to the ruler\u2019s house: the Indian register that produces these numbers.',
    },
    {
      kind: 'para',
      text: 'The home ledger’s SIZE deserves its own honest paragraph, because “unmeasured” is not the same as “unmeasurable in principle”. Time-use surveys record how many hours households spend cooking, cleaning and caring; wage data price the nearest market substitutes; put together, they bound the ledger. Every serious estimate lands in the same territory — the unpriced household sector is worth a third to a half of measured GDP in most economies — and our island’s 40% sits inside that band deliberately. The exam-safe sentence: the blind spot is LARGE, BOUNDED, and consistently UNDERSTATED by the headline total, which is why time-use surveys exist at all.',
    },
    {
      kind: 'para',
      text: 'The ledger also moves, and its movements contaminate growth arithmetic. When a society builds paid childcare, the newly priced hours ADD to GDP even if no additional child is cared for — the ledger moved, the care did not. When unemployment rises and households substitute home production for purchased services, GDP FALLS while total production may barely move. Growth rates therefore mix two stories — real production change and boundary drift — and the honest reader asks which share of any year’s growth is which. The exam form is the ledger-shift numeric: given the meals that crossed the boundary and their price, compute the measured change and state the unchanged welfare.',
    },
    {
      kind: 'example',
      title: 'The laundry migration: a boundary-shift numeric',
      statement: 'An economy’s households previously washed all laundry at home; a paid service now washes 25% of it, at ₹200 a load, for 500,000 loads a year. Compute the measured GDP change and state the production change.',
      steps: [
        'Loads crossing the boundary: $0.25 \\times 500{,}000 = 125{,}000$ a year.',
        'Measured GDP change: $125{,}000 \\times 200 = 25{,}000{,}000$ a year of NEW measured services.',
        'Production change: the same shirts are washed — the laundry did not multiply.',
        'Hence a 25-million headline with zero production change — the boundary, not the economy, moved.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the boundary biases growth across development',
      text: 'As an economy develops, activity migrates ACROSS the boundary: home cooking becomes restaurants, family care becomes paid care, subsistence farming becomes marketed produce. Each crossing ADDS to measured GDP with little change in real activity. Measured growth therefore runs systematically FASTER than true production growth in developing economies — the boundary drift is a tailwind. The exam-safe statement: GDP comparisons across development levels carry a boundary bias; the ledger’s migration is growth the census booked without the economy producing it.',
    },
    {
      kind: 'para',
      text: 'The mean-versus-median section deserves its institutional grounding too. WHY does the public conversation run on the mean? Because the mean is arithmetically tied to the aggregate: GDP divided by population — it needs no survey beyond the census counts. The median requires a household income survey with all its sampling craft — costlier, slower, noisier. The result is a systematic vocabulary tilt: headlines quote the mean, corrections arrive from survey houses, and the exam’s distribution questions test whether the reader knows WHICH instrument produced the number in front of them. Mean-from-accounts, median-from-survey: one sentence, worth marks in three different papers.',
    },
    {
      kind: 'para',
      text: 'The spread probe generalizes. The median/mean ratio is the crudest of a family: the Gini coefficient measures the full curve’s inequality; the top-10% share measures concentration; the ratio of the 90th to the 10th percentile measures the spread directly. All of them exist because the mean alone is INSUFFICIENT STATISTIC — it collapses a distribution to one point and loses the shape. Our 0.4-versus-0.8 pair is the family’s simplest member, chosen because its arithmetic needs no survey instrument beyond the two numbers the question hands you.',
    },
    {
      kind: 'para',
      text: 'The externality section’s two-sided failure also has a third face worth naming: the ASYMMETRY ACROSS TIME. Pollution’s harms accumulate — aquifers, atmospheres and soils store damage for decades — while the production that caused them booked years ago. The ledger is therefore not just incomplete but MIS-TIMED: today’s GDP carries none of yesterday’s harm, and tomorrow’s GDP will book today’s cleanup as fresh production. Green accounting’s honest ambition is to put the harm and the production in the SAME year’s ledger; its honest difficulty remains the pricing of stored harms.',
    },
    {
      kind: 'para',
      text: 'Composition blindness has a measurement cousin: the AGGREGATION problem in quality. When production shifts toward higher-quality goods at unchanged prices, real output rises in a way the census may capture only partially — the smartphone-in-2011-12 problem. Statistical agencies attempt quality adjustment; the honest position is that some quality change escapes every index, so real GDP growth is a careful estimate of quantity change, not a measurement of it. The exam-safe sentence pairs this with seat B’s deflator craft: the price layer’s removal and the quality layer’s adjustment are the two approximations every real series carries.',
    },
    {
      kind: 'para',
      text: 'The four-question protocol also disciplines POLICY reading, which is where exams increasingly point. A budget speech citing GDP growth answers none of the four questions by itself: the boundary question asks what share of growth is ledger drift; the spread question asks who holds the growth; the damage question asks what the growth cost that the ledger does not show; the composition question asks what the rupees built. A citizen who runs the four questions converts a speech into a checklist; an exam answer that names the protocol’s four heads scores in every paper that touches the welfare register.',
    },
    {
      kind: 'para',
      text: 'The historical register earns a paragraph too. The census’s blind spots are as old as the census: Simon Kuznets, the accounts’ architect, warned Congress in 1934 that “the welfare of a nation can scarcely be inferred from a measurement of national income” — the boundary was a chosen instrument, not a welfare claim, from its first publication. The war and postwar decades built the systematic accounts; the environmental critiques of the 1970s built green accounting’s agenda; the distribution critiques built the survey infrastructure. Every blind spot in this lesson has a history of being NAMED — the lesson’s protocol is that naming, formalized.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kuznets’s warning, verbatim register',
      text: 'The 1934 report’s caution — that national income measures production, not welfare — is the founding honesty of the field. Exams that ask “who warned against over-reading GDP, and when” want Kuznets, 1934, to the US Congress. The lesson’s four blind spots are the modern form of his caution.',
    },
    {
      kind: 'para',
      text: 'The island census also shows why the blind spots COMPOUND rather than add. The home-ledger correction moved the total UP 40%; the damage correction moved it DOWN 10%; the spread correction leaves the total unchanged but redistributes WHO it describes; the composition correction leaves even that — it changes what the number MEANS. Four corrections, four different LOGICAL TYPES: a level shift, a level shift, a redistribution, a re-reading. The exam skill is matching each blind spot to its logical type, because “fix” means something different for each.',
    },
    {
      kind: 'para',
      text: 'One more compound case, run end to end. An economy posts measured GDP 5,000; the home ledger is 2,000; a factory imposes 500 of unbooked harm; defensive cleanup of 300 sits inside the 5,000. The extended view: $5{,}000 + 2{,}000 = 7{,}000$. The damage view: $5{,}000 - 500 = 4{,}500$ — and the 300 cleanup inside the 5,000 is defensive, so a stricter view subtracts it too: $4{,}200$. The honest report quotes the RANGE — 4,200 to 7,000 depending on corrections — with each endpoint’s assumptions named. A single number hides more than it says; the range with named assumptions is the honest instrument.',
    },
    {
      kind: 'example',
      title: 'The compound correction, one economy, three views',
      statement: 'Measured 5,000; home ledger 2,000; unbooked harm 500; defensive spending 300 inside the measured total. Compute the extended, damage-adjusted and strict views.',
      steps: [
        'Extended: $5{,}000 + 2{,}000 = 7{,}000$ — the boundary correction.',
        'Damage-adjusted: $5{,}000 - 500 = 4{,}500$ — the harm correction.',
        'Strict: also net out defensive spending: $4{,}500 - 300 = 4{,}200$ — the cure’s costs were never welfare.',
        'Hence the honest range 4,200–7,000, each endpoint carrying its named assumptions — the range IS the answer.',
      ],
    },
    {
      kind: 'para',
      text: 'Where does this leave the student relative to the exam? Precisely here: the welfare register is not an invitation to dismiss GDP but to LOCATION it — to say exactly which questions it answers (marketed production, short-run movements, cross-space comparisons at a point in time) and which it cannot (welfare level, distribution, sustainability, composition). The three preceding lessons earned GDP’s three doors and its price layer; this lesson earned its label. The chapter’s final lesson opens the register’s own house: who publishes India’s numbers, on which bases, in which vintages — the institutional craft that makes every number quoted so far traceable to a document.',
    },
    {
      kind: 'para',
      text: 'The spread probe earns its institutional paragraph as well, because the median has one property every exam should name: ROBUSTNESS. The median is unchanged by the extremes — double the richest person’s income and the median does not move, while the mean jumps. That insensitivity is a feature and a limitation at once: the median reports the TYPICAL experience faithfully, and it is blind to the top’s movements precisely because it ignores them. Mean and median are complements — the mean carries the total’s arithmetic, the median carries the typical’s experience — and the gap between them is itself the distribution’s silhouette.',
    },
    {
      kind: 'para',
      text: 'The externality section’s arithmetic also answers the question of WHO adjusts. Because harms lack markets, no ledger self-corrects: the adjustment must come from valuation exercises — health-cost studies, crop-loss estimates, contingent surveys — each with error bars the census never advertises. The honest hierarchy: harms with NEAREST-MARKET proxies (medical costs of pollution) adjust best; harms with only contingent valuations (scenic loss) adjust worst; harms with neither (species loss) resist pricing altogether. Green accounting’s progress tracks exactly this hierarchy — strong where proxies exist, silent where they do not.',
    },
    {
      kind: 'para',
      text: 'The composition section’s sharpest exam form is the CAPITAL-versus-CONSUMPTION split, which the expenditure table of seat A already carries. An economy can post identical GDPs with wildly different investment shares — 33.7% of GDP into fixed capital (the official FY25 GFCF share) builds tomorrow’s production capacity; the same total into today’s consumption is gone by evening. The census counts both identically. The honest reading couples the composition question with the aggregation’s time dimension: what the rupees buy matters BECAUSE some purchases compound and others do not.',
    },
    {
      kind: 'para',
      text: 'The leisure point has a numeric face the exercises drill. An economy of 1,000 workers producing 2,000 in 40-hour weeks posts GDP per worker 2.0; a second economy of 1,000 workers producing 1,950 in 35-hour weeks posts 1.95 — nominally poorer by 2.5%. But per HOUR the second economy produces $1{,}950 \\div 35 = 55.7$ against $2{,}000 \\div 40 = 50.0$ — 11.4% more productive per hour — and its workers hold 5 extra weekly hours the census never prices. Which society is “richer” is precisely the question the census cannot answer and the protocol forces the reader to ask.',
    },
    {
      kind: 'para',
      text: 'The protocol’s four questions also have an ORDER, and the order is not cosmetic. Boundary first: until the ledger’s movement is known, the growth number itself is uncertain. Spread second: the per-capita conversion changes the unit of the claim. Damage third: the harm correction changes the level. Composition last: it re-reads the corrected number. Each question’s answer feeds the next — running them out of order produces corrected numbers with unknown meanings. The exam-safe form: the protocol is a PIPELINE, not a menu.',
    },
    {
      kind: 'para',
      text: 'A final paragraph for the arithmetic-honest student who asks what all this costs. Every correction this lesson demonstrated is EXACT arithmetic on stated assumptions — 40% extensions, 10% damage shares, median/mean ratios — because the island numbers are self-contained. The real-data version of the same arithmetic carries error bars: the ledger’s shadow prices are estimated, the harms’ valuations are contested, the medians are sampled. The honest instrument remains the same: a RANGE with named assumptions beats a point with hidden ones. That is the craft the census’s limits leave in the reader’s hands — and the register’s producers, the subject of the next lesson, publish their own ranges with exactly this discipline.',
    },
    {
      kind: 'para',
      text: 'The imputation exception also has a shadow side the reader should meet: every imputation is a DECISION to pretend a market exists. Imputed rents use neighbouring lettings as the proxy market; the farm-consumption convention values output at the prices the farm gate would fetch. Where proxies are good the pretence is harmless; where they are absent the accounts simply refuse to impute — which is the home ledger’s case. The boundary is thus not a wall but a GRADIENT: full markets, then proxied markets (imputed), then nothing. Exams test the gradient’s middle — the imputations — because that is where the convention’s reasoning is visible.',
    },
    {
      kind: 'para',
      text: 'And one further boundary subtlety with an exam history: SERVICES OF DURABLES owned by households. A car’s service flow, when the household drives it, is unpriced — outside. The same car rented — inside. Housing is the great exception because dwellings are durable, traded and let in deep markets — hence the imputed rent. Kitchen appliances, tools and televisions receive no imputation though they render real services, for the same three tests fail: large and stable, yes, but pricable only by contested proxies. The boundary’s map is thus drawn by DATA AVAILABILITY as much as by principle — an honest admission the exam essays reward.',
    },
    {
      kind: 'para',
      text: 'The protocol also earns its keep on the EXAM’s own data questions, which increasingly hand the student a mini-table and ask for a corrected view. The drill shape: measured GDP, a home-ledger estimate, an externality estimate, and a distribution statistic — four lines, four questions’ worth of corrections. The method is the lesson’s arithmetic in sequence: extend by the ledger, adjust by the harm, note the defensive spending already inside the total, then report the median alongside the mean. A question built this way is the whole lesson in six marks — and every mark is arithmetic the student has already rehearsed twice.',
    },
    {
      kind: 'para',
      text: 'The last calibration returns to the opening discipline: precision, not cynicism. The four blind spots are FACTS about the census, established with arithmetic — and every one of them coexists with the census’s genuine achievements: the three-door consistency, the price-layer removal, the cross-country comparability, the short-run signal. The mature position holds both lists without either collapsing: the production census is the best instrument we have for what it measures, and the four questions are the price of admission to everything it does not. That dual sentence — not a slogan, a checklist — is what this lesson leaves the reader holding as the chapter turns to the Indian register.',
    },
    {
      kind: 'para',
      text: 'The compound-correction drill has one more turn worth rehearsing: the corrections interact. Extending for the home ledger and adjusting for damage are INDEPENDENT corrections — the ledger’s 2,000 and the harm’s 500 touch different flows — so they can be applied in either order with the same result. But the defensive-spending correction DEPENDS on the damage one: only after the harm is subtracted does the cleanup’s defensive character matter, because against a harm-free ledger the same spending would be ordinary production. Dependencies inside a correction pipeline are the quiet marks in every L5 numeric: identify what depends on what before computing.',
    },
    {
      kind: 'para',
      text: 'And the distribution correction carries a dependency of its own kind: it changes the UNIT of the claim rather than its level. The mean answers for the average rupee-holder; the median for the middle person; no arithmetic converts one into the other without a distribution — which is why the median must be MEASURED (surveyed) rather than derived. The protocol’s pipeline thus mixes computations with MEASUREMENTS: three corrections are arithmetic, one is an appeal to different data. The exam’s hardest options exploit exactly this — offering a “derived median” that no arithmetic can produce.',
    },
    {
      kind: 'para',
      text: 'The chapter’s reading order now stands complete for the census’s craft: seat A measured, seat B de-priced, this lesson located. What remains is the register itself — the institutions that decide the base years, publish the vintages, and carry the formulas the GVA chain uses. The Indian register is where every number this chapter has quoted acquires a document to live in, and it is the ground on which every Indian examination question about national income finally stands.',
    },
    {
      kind: 'exercises',
      title: 'GDP\u2019s honest limits \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Classify each as inside or outside the production boundary: (a) a taxi ride; (b) a parent driving a child to school; (c) vegetables grown for sale; (d) vegetables grown in a kitchen garden and eaten at home.',
              solution: [
                'Sol. The test is the market boundary: does a transaction price the service or good?',
                '(a) Inside \u2014 a priced service. (b) Outside \u2014 unpriced household labour.',
                '(c) Inside \u2014 sold output. (d) Outside \u2014 own-account production for own consumption.',
              ],
              answer: '(a) inside; (b) outside; (c) inside; (d) outside.',
            },
            {
              q: 'Name the three reasons the market boundary survives despite the home-ledger blind spot.',
              solution: [
                'Sol. The convention is a trade-off, and the trade has three terms.',
                'Comparability: a market test is checkable; shadow prices are invented and contested.',
                'Stability: the boundary moves slowly, so year-on-year comparisons hold like with like.',
                'Instrument fit: the measured economy is where taxes, wages and policy operate \u2014 the ruler serves its users.',
              ],
              answer: 'Comparability, stability, instrument fit.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A measured GDP is 3,000 with an unpriced home ledger of 1,200. Compute the extended total and the blind spot\u2019s share of BOTH the measured and extended totals.',
              solution: [
                'Sol. Two divisions off one sum.',
                'Extended: $3{,}000 + 1{,}200 = 4{,}200$.',
                'Share of measured: $1{,}200 \\div 3{,}000 = 40\\%$.',
                'Share of extended: $1{,}200 \\div 4{,}200 = 28.6\\%$ \u2014 quote which denominator you used.',
              ],
              answer: 'Extended 4,200; 40% of measured, 28.6% of extended.',
            },
            {
              q: 'Twin economies post means of 10,000 and medians of 4,000 and 8,000. Compute both median/mean ratios and state what each says.',
              solution: [
                'Sol. One division per economy, then the honest sentence.',
                'A: $4{,}000 \\div 10{,}000 = 0.4$ \u2014 the typical person holds 40% of the mean; a heavy top.',
                'B: $8{,}000 \\div 10{,}000 = 0.8$ \u2014 the typical person nearly reaches the mean; a compressed spread.',
                'Same mean, different countries \u2014 the mean alone cannot tell this story.',
              ],
              answer: 'A 0.4, B 0.8; the ratio probes the spread the mean hides.',
            },
            {
              q: 'A meal previously bought for 150 is now cooked at home. State the GDP change and the welfare change, and why they differ.',
              solution: [
                'Sol. Separate the ledger from the meal.',
                'GDP change: \u2212150 \u2014 the restaurant transaction leaves the boundary.',
                'Welfare change: zero \u2014 the same meal is still eaten.',
                'They differ because GDP records TRANSACTIONS, not meals; the boundary, not the cooking, moved.',
              ],
              answer: 'GDP \u2212150; welfare unchanged; the ledger moved, not the output.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'An economy\u2019s measured GDP is 3,000 including a factory whose operations impose 300 of unbooked harm. Compute the damage-adjusted total and the adjustment\u2019s share.',
              solution: [
                'Sol. One subtraction, one division.',
                'Adjusted: $3{,}000 - 300 = 2{,}700$.',
                'Share: $300 \\div 3{,}000 = 10\\%$ of measured GDP.',
                'The honest sentence: measured GDP is an upper bound on net production value once harms are priced.',
              ],
              answer: 'Adjusted 2,700; the unbooked harm is 10% of measured.',
            },
            {
              q: 'The same economy then spends 300 remediating the harm. Compute the new measured GDP and reconcile it with well-being.',
              solution: [
                'Sol. Defensive expenditure books as production.',
                'New measured GDP: $2{,}700 + 300 = 3{,}000$ \u2014 back to the original figure.',
                'Well-being: still short 300 of the no-harm world \u2014 the cure is booked, the disease never was.',
                'The reconciliation is the lesson\u2019s sharpest exam line: measured output recovered, net well-being did not.',
                            ],
                            figures: [
                              {
                                caption: 'The three bars this reconciliation walks: measured 3,000, damage-adjusted 2,700, and the 300 of unbooked harm the cleanup never reverses.',
                                svg: macro1CSol2({ aria: 'Three bars: measured GDP 3,000, damage-adjusted 2,700, unbooked harm 300; footnote: cleanup spending would add to GDP while the harm itself was never subtracted.' }),
                              },
                            ],
                            answer: 'Measured 3,000 again; well-being still short 300 \u2014 defensive expenditure books the cure, not the disease.',
            },
            {
              q: 'An economy works 40-hour weeks with GDP 100; another works 35-hour weeks with GDP 97. Interpret the pair through the leisure blind spot.',
              solution: [
                'Sol. Leisure is unpriced, so it is invisible to the census.',
                'GDP per hour: $100 \\div 40 = 2.5$ against $97 \\div 35 = 2.77$ \u2014 the shorter-week economy produces MORE per hour.',
                'The 3-unit GDP gap buys 5 weekly leisure hours \u2014 an unpriced good the census cannot see.',
                'The honest comparison needs the leisure term, which only the reader can price.',
              ],
              answer: 'GDP per hour 2.5 vs 2.77; the census cannot price the leisure the shorter week buys.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A country\u2019s GDP per capita grows 5.5% while its median income stagnates at 0%. Construct the reconciliation \u2014 what must the income distribution be doing?',
              solution: [
                'Sol. The mean can rise while the median stands still only if the top pulls it.',
                'Mean $= $ total income $\u00f7$ population; with population fixed, the mean\u2019s 5.5% rise is total income\u2019s rise.',
                'A stagnant median with a rising mean means the gains concentrate ABOVE the middle: the top of the distribution captures the growth.',
                'The median/mean ratio therefore FALLS \u2014 the spread widens \u2014 and no aggregate headline will show it.',
              ],
              answer: 'Growth concentrates in the top; the median/mean ratio falls \u2014 the spread widens invisibly to the mean.',
            },
            {
              q: 'An economy\u2019s measured GDP is 5,000; the home ledger is estimated at 2,500; unbooked pollution harm is 400; defensive cleanup spending of 400 is already inside the 5,000. Compute BOTH corrected views: extended (add the ledger) and damage-adjusted (subtract the harm), and state the honest range.',
              solution: [
                'Sol. Two independent corrections, two different directions.',
                'Extended view: $5{,}000 + 2{,}500 = 7{,}500$ \u2014 the boundary blind spot.',
                'Damage-adjusted view: $5{,}000 - 400 = 4{,}600$ \u2014 and note the 400 cleanup is already counted INSIDE the 5,000, so no further subtraction is due.',
                'The honest range: true production-based well-being sits between 4,600 and 7,500 depending on which blind spot one corrects first \u2014 the census\u2019s error bars run in both directions.',
              ],
              answer: 'Extended 7,500; damage-adjusted 4,600; the census\u2019s blind spots run in both directions.',
            },
            {
              q: 'A newspaper claims: \u201cGDP rose 6.5% real, so living standards improved.\u201d Run the four-question protocol on the claim, one line per question.',
              solution: [
                'Sol. Boundary, spread, damage, composition \u2014 in order.',
                'Boundary: part of the 6.5% may be ledger movement (paid services replacing unpriced home production).',
                'Spread: per-capita growth is lower (population grew), and the median\u2019s path is unknown \u2014 the mean can rise while the typical person stagnates.',
                'Damage: if growth was smokestack-heavy, unbooked harms grew alongside production.',
                'Composition: 6.5% of WHAT \u2014 the census says nothing about whether the output was worth wanting.',
              ],
              answer: 'Four open questions; the claim survives only if all four are checked, not asserted.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Two economies each post GDP 2,000. Economy X produces 1,500 of consumption goods and 500 of pollution control necessitated by its own factories; Economy Y produces 2,000 of consumption goods with no pollution. Write the honest comparison.',
              solution: [
                'Sol. Defensive expenditure is the discriminator.',
                'X\u2019s 500 of pollution control is DEFENSIVE \u2014 it restores what X\u2019s factories destroyed; X\u2019s net welfare production is 1,500.',
                'Y\u2019s 2,000 is all welfare production \u2014 no offsetting was needed.',
                'Identical GDPs, materially different lives: the composition-and-defence lens reads what the census cannot.',
              ],
              answer: 'X\u2019s net welfare production is 1,500 against Y\u2019s 2,000 \u2014 the identical GDPs hide the gap.',
            },
            {
              q: 'Design the single statistic you would publish alongside GDP per capita to repair its largest blind spot, and defend the choice in four sentences.',
              solution: [
                'Sol. Pick the blind spot with the best-measured repair.',
                'The largest UNMEASURED-AT-ALL spot is the home ledger, but it lacks agreed shadow prices \u2014 any index would be invented.',
                'The best-measured repair is the MEDIAN income (or its ratio to the mean): household surveys already measure it.',
                'Defence: it repairs the spread blind spot with EXISTING data, it is a one-number correction, and it directly answers the typical-person question the mean dodges.',
                'The home ledger deserves a qualitative register; the externality ledger a green-accounting annex \u2014 but the median ships today.',
              ],
              answer: 'The median income (or median/mean ratio) \u2014 measured, one-numbered, and directly corrective.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A reform moves 20% of households\u2019 home-cooked meals into the paid market (each meal worth 150 at market prices, 400,000 meals per day in this economy of 1,000,000 households). Compute the measured GDP change, the welfare change, and write the two-sentence honest report.',
              solution: [
                'Sol. Ledger arithmetic against welfare arithmetic.',
                'Meals moving into the market per day: $0.20 \\times 400{,}000 = 80{,}000$.',
                'Measured GDP change: $80{,}000 \\times 150 \\times 365 = 4{,}380{,}000{,}000$ per year \u2014 four thousand three hundred eighty million of NEW measured production.',
                'Welfare change: zero meals were created or destroyed \u2014 the same cooking happened, now priced.',
                'Report: GDP rose 4.38 billion on a boundary shift alone; the reader who reports growth without the ledger story over-reads the census \u2014 the lesson\u2019s whole point in one number.',
              ],
              answer: 'Measured +4.38 billion/year; welfare unchanged \u2014 a boundary shift booked as growth.',
              figures: [
                {
                  caption: 'The composition census: identical 2,000 totals for schools and for tanks \u2014 the fourth blind spot that no arithmetic can repair.',
                  svg: macro1CSol3({ aria: 'Two equal bars of 2,000, one for schools and one for tanks; footnote: GDP counts the rupees, not their use.' }),
                },
              ],
            },
            {
              q: 'An exam essay prompt: \u201cIs GDP a measure of welfare?\u201d Write the five-sentence answer that cites the boundary, the mean, the externality ledger, the composition point, and the correct final verdict.',
              solution: [
                'Sol. The five sentences are the lesson\u2019s spine, compressed.',
                'Boundary: GDP records marketed production; the home ledger \u2014 on our census, 40% of measured \u2014 is invisible, so output is understated at the boundary.',
                'Mean: per-capita GDP is an average; the median/mean probe shows the typical person can sit far below it.',
                'Externality ledger: harms are unbilled and cleanups billed, so measured GDP can rise on defensive spending while well-being stands still.',
                'Composition: identical GDPs can buy schools or tanks \u2014 the census holds no values.',
                'Verdict: GDP is a superb production census and a poor welfare measure \u2014 use it for what it measures, run the four questions before believing anything else it is claimed to say.',
              ],
              answer: 'No \u2014 a superb production census, a poor welfare measure; the four questions are the bridge.',
              figures: [
                {
                  caption: 'The +40% home-ledger arithmetic this essay cites: 3,000 measured, 1,200 unpriced, 4,200 extended.',
                  svg: macro1CSol1({ aria: 'Two panels: measured 3,000 plus home ledger 1,200 equals extended 4,200, a 40 percent extension; the right panel restates the ratio arithmetic.' }),
                },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Check yourself before moving on',
    },
    {
      kind: 'quiz',
      title: 'GDP\u2019s Honest Limits \u2014 five questions',
      items: [
    {
      q: 'The island\u2019s measured GDP is 3,000 and its unpriced home ledger is 1,200. The blind spot is what share of the measured total?',
      options: [
        '28.6% (home over extended)',
        '30% (a rounding guess)',
        '40% (home over measured)',
        '12% (home over the sum of both)',
        '42% (extended over measured)',
      ],
      answer: 2,
      explain: '$1{,}200 \\div 3{,}000 = 40\\%$ \u2014 the blind spot is measured against the MEASURED total. Option (0) computes home against the EXTENDED total; the others are magnitude distractors with no census behind them.',
    },
    {
      q: 'A family that used to eat out (\u20b9150 a meal) now cooks the identical meal at home. Measured GDP',
      options: [
        'rises by 150 \u2014 home cooking is now production',
        'falls by 150 while the meal is still cooked \u2014 the ledger moved, not the output',
        'is unchanged \u2014 the meal is the same',
        'falls by 150 AND the family is one meal poorer',
        'rises or falls depending on the deflator',
      ],
      answer: 1,
      explain: 'The home-cooked meal sits outside the production boundary: no transaction, no count. GDP falls by the 150 the restaurant used to book, while the meal itself is unchanged \u2014 the fall is a LEDGER movement. Option (2) is the trap for readers who forget the restaurant meal WAS counted; (3) conflates the ledger with welfare.',
    },
    {
      q: 'Twin economies share a 10,000 mean; the medians are 4,000 and 8,000. Which sentence is the honest comparison?',
      options: [
        'Economy B is richer \u2014 its mean is higher',
        'Both economies are identical \u2014 same mean',
        'A is richer \u2014 a lower median means faster growth',
        'The medians are irrelevant once means are known',
        'A\u2019s median/mean ratio is 0.4 against B\u2019s 0.8 \u2014 the same mean hides very different spreads',
      ],
      answer: 4,
      explain: 'The mean is blind to the spread; the median/mean ratio is the one-number probe \u2014 0.4 says the typical person in A is far below the average; 0.8 says B\u2019s typical person nearly reaches it. Option (0) misreads the pair (means are equal); (1) ignores the distribution; (3) and (4) are inversion traps.',
    },
    {
      q: 'A town spends 300 on water purification to offset pollution its factories created. This spending',
      options: [
        'should be subtracted from GDP as a correction',
        'does not affect GDP because it offsets harm',
        'is counted only if the pollution was imported',
        'adds to GDP as ordinary production \u2014 defensive expenditure is the ledger\u2019s instructive failure',
        'reduces GDP by the harm\u2019s original 300',
      ],
      answer: 3,
      explain: 'Defensive expenditure books as a market service \u2014 it RAISES measured GDP \u2014 while the harm it offsets was never subtracted. That asymmetry is exactly what makes it instructive. Options (0), (1) and (4) assume the ledger self-corrects, which it does not.',
    },
    {
      q: 'Which GDP limitation does the four-question protocol\u2019s fourth question \u2014 COMPOSITION \u2014 name?',
      options: [
        'GDP counts the rupees of production but not their use \u2014 schools and tanks post identical totals',
        'GDP counts only marketed production',
        'GDP is a mean, blind to the spread',
        'GDP is priced at current-year rupees',
        'GDP books cleanup spending as production',
      ],
      answer: 0,
      explain: 'Composition blindness: the census is agnostic about what the production is FOR \u2014 the 2,000-for-schools and 2,000-for-tanks economies are identical in GDP. Option (0) is the BOUNDARY question; (1) is the SPREAD question; (3) is the damage ledger\u2019s cleanup side.',
    },
      ],
    },
  ],
}

export const lessonMacro1D: Lesson = {
  id: 'macro-nia-indian-register',
  number: '1.4',
  title: 'The Indian Register',
  concepts: [
    'CSO and NSO',
    'National Income Committee',
    'base year ladder',
    'GVA at basic prices',
    'net product taxes',
    'MoSPI press notes',
    'new series 2022-23',
    'vintage ladder',
  ],
  objectives: [
    'Name the institutional ladder from the National Income Committee through CSO and NSSO to the 2019 NSO merger, all under MoSPI',
    'Reconstruct the nine base years and explain what each rebase re-chooses',
    'Derive the two GVA bridges formally \u2014 factor cost to basic prices to market prices \u2014 with the official production/product tax vocabulary',
    'Read a MoSPI press note row by row: the FY25 stack, the sector bars, and the expenditure identity\u2019s seven-row form',
    'State the 2026 new-series facts \u2014 base 2022-23, release dates, the level rewrite \u2014 and quote every level with its base and vintage',
  ],
  prerequisites: ['macro-nia-deflator-arithmetic', 'macro-nia-gdp-honest-limits'],
  sources: ['ies-arthapedia-gva', 'mospi-pe-fy2024-25', 'mospi-new-series-2022-23', 'ugc-net-econ-syllabus'],
  blocks: [
    { kind: 'heading', text: 'Why India keeps its own register' },
    {
      kind: 'para',
      text: 'The System of National Accounts \u2014 the SNA \u2014 is the world\u2019s grammar book: it defines GDP, GVA, the three lenses, the deflator. But a grammar needs speakers, and India\u2019s dialect has its own institutional house: its own statistical bodies, its own base-year ladder, its own press-note calendar, and its own vocabulary choices \u2014 GVA at basic prices is an INDIAN headline, not an SNA universal. Every Indian exam question about national income ultimately routes through this house: the UGC NET Economics unit-2 syllabus names \u201cnational income: determination and accounting\u201d and \u201csocial accounting\u201d in its own list; the IES and RBI grade papers quote press-note rows; CUET and the state PCS papers quote the same tables at school depth. This lesson walks the house room by room.',
    },
    {
      kind: 'para',
      text: 'The walk pays off in a specific exam skill: TRACEABILITY. After this lesson, every number the chapter has quoted \u2014 330.68, 187.97, 175.92, 30.46, 6.5%, 56.5% \u2014 carries three labels: WHICH document published it, on WHICH base, at WHICH revision vintage. The previous three lessons built the concepts; this one attaches the documents. That is what \u201cregister\u201d means here: not a filing system but the living connection between the arithmetic and its producers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The register, formally',
      text: 'The Indian national accounts register is said to be the ensemble of institutions (MoSPI, the NSO with its CSO and NSSO lineages), conventions (the base-year ladder, the vintage ladder, the GVA-at-basic-prices vocabulary) and publication instruments (the press notes and their fixed tables) through which the SNA\u2019s grammar is spoken in India.',
    },
    { kind: 'heading', text: 'The institutional ladder' },
    {
      kind: 'para',
      text: 'The story starts with a committee, not a ministry. In 1949 the Government of India set up the NATIONAL INCOME COMMITTEE under the statistician P.C. Mahalanobis \u2014 the same architect who would later design India\u2019s second five-year plan \u2014 with the job of estimating India\u2019s national income scientifically for the first time and recommending a permanent machinery. The committee\u2019s reports (1951 and 1954) did exactly that: they fixed the methodology \u2014 the three lenses, the census boundaries, the sector conventions \u2014 and they named the institutional gap the new state then filled.',
    },
    {
      kind: 'para',
      text: 'The filling came in two bodies. The CENTRAL STATISTICAL ORGANISATION (CSO), set up in 1951, took the PRODUCTION side: national accounts, industrial statistics, the census frames. The NATIONAL SAMPLE SURVEY ORGANISATION (NSSO), founded in 1950 on the survey methodology the committee\u2019s era pioneered, took the HOUSEHOLD side: employment, consumption, the periodic rounds that price the informal economy. For six decades the two bodies ran the register in tandem \u2014 CSO compiled, NSSO surveyed \u2014 until 2019 merged both into the NATIONAL STATISTICS OFFICE (NSO) under the Ministry of Statistics and Programme Implementation (MoSPI), the ministry that had carried them since 1999. Figure 3 draws the timeline.',
    },
    {
      kind: 'figure',
      caption: 'The institutional timeline: the Mahalanobis committee\u2019s 1949 methodology; CSO (1951) for the production side; NSSO (1950) for the household surveys; the 2019 NSO merger under MoSPI. One methodology, two bodies, one house.',
      svg: macro1DFig3({ aria: 'A timeline with four marks: 1949 the National Income Committee chaired by P.C. Mahalanobis; 1951 the CSO set up; 1950 the NSSO founded; 2019 the NSO formed by merging CSO and NSSO under MoSPI; footnote: one methodology, two bodies, one 2019 merger.' }),
    },
    {
      kind: 'para',
      text: 'The division of labour explains the register\u2019s shape. The CSO lineage compiles the three lenses\u2019 totals from company accounts, government budgets and the annual surveys of industries; the NSSO lineage supplies the household-side weights \u2014 consumption baskets, employment structures \u2014 without which the production censuses cannot be weighted. The 2019 merger\u2019s practical meaning: one office now owns the whole pipeline, and the press notes speak with one signature. Exam questions that ask WHO estimates India\u2019s GDP want this lineage \u2014 the NSO under MoSPI, descending from the CSO that the 1951 machinery created.',
    },
    { kind: 'heading', text: 'The base-year ladder' },
    {
      kind: 'para',
      text: 'A base year is the ruler\u2019s calibration: the year whose prices value every other year\u2019s quantities. India has recalibrated nine times. The ladder: 1948-49 (the CSO\u2019s first official estimates), then 1960-61, 1970-71, 1980-81, 1993-94, 1999-2000, 2004-05, 2011-12 (the 2015 revision), and 2022-23 (the 27 February 2026 new series). Each rung re-chooses three things: the PRICE structure (which year\u2019s relative prices value real totals), the BASKET (which goods and services the accounts recognize), and the SOURCES (which datasets weight the estimate). Figure 1 draws all nine.',
    },
    {
      kind: 'figure',
      caption: 'The base-year ladder, 1948-49 to 2022-23: nine rulers in seventy-eight years. The eighth rung (2011-12, adopted 2015) carried the GVA-at-basic-prices revolution; the ninth (2022-23, released 27 February 2026) is the current ruler.',
      svg: macro1DFig1({ aria: 'A timeline of nine dots labelled 1948-49, 1960-61, 1970-71, 1980-81, 1993-94, 1999-2000, 2004-05, 2011-12 and 2022-23, with notes marking the 2015 eighth rung and the 2026 ninth; footnote: each rung re-chooses the ruler.' }),
    },
    {
      kind: 'para',
      text: 'WHY rebase at all? Because a ruler freezes a moment\u2019s economy, and economies drift. The 2011-12 base could not see the platform economy; its relative prices predate the 2014-16 oil collapse; its corporate frame aged. A rebase re-reads the STRUCTURE \u2014 new products enter the basket, stale weights leave, better administrative data replace survey proxies \u2014 and the official rationale for the ninth rung says exactly this in its own words: FY 2022-23 was selected as it represents a recent normal year, after the COVID disruption, with robust data availability. \u201cRecent normal\u201d is the whole craft compressed: the ruler must be NEW enough to see the present economy and CALM enough to be representative.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The ladder as an exam object',
      text: 'State PCS and UGC NET papers ask the ladder in three forms: full enumeration (name the nine bases), the current base (2022-23 from February 2026 \u2014 formerly 2011-12), and the rationale (a recent normal year with robust data). The trap option is a base year that was never adopted \u2014 2021-22 is the classic decoy.',
    },
    { kind: 'heading', text: 'The 2015 revision: GVA at basic prices' },
    {
      kind: 'para',
      text: 'The eighth rung did more than recalibrate \u2014 it re-vocabularised. On 30 January 2015 the CSO released the series with base 2011-12 and made two structural changes that every exam since has tested. First: the headline production aggregate moved from GVA AT FACTOR COST to GVA AT BASIC PRICES, aligning India with the SNA 2008 grammar. Second: the corporate data source moved to the MCA-21 database \u2014 the ministry\u2019s electronic company filings \u2014 replacing the older survey-based frame. The revision\u2019s effect was visible at once: the new series put real GVA growth for 2013-14 at 6.6% where the old had said 4.9%.',
    },
    {
      kind: 'para',
      text: 'The factor-cost to basic-prices move deserves its formal anatomy, because it is THE identity of the Indian register. The GVA at FACTOR COST is what the factors of production receive \u2014 wages, rent, interest, profit \u2014 before any production-related taxes and subsidies are settled. The GVA at BASIC PRICES is what the producer RECEIVES per unit of good, after production taxes are paid and production subsidies received. The difference between the two is the PRODUCTION taxes-minus-subsidies wedge \u2014 taxes on the ACT of producing (land revenue, stamps and registration fees, profession tax), subsidies on the act of producing (Railway subsidies, input subsidies to farmers).',
    },
    {
      kind: 'derivation',
      title: 'The two bridges: factor cost \u2192 basic prices \u2192 market prices',
      statement: 'Claim: GVA at basic prices equals GVA at factor cost plus production taxes minus production subsidies; GDP at market prices equals GVA at basic prices plus product taxes minus product subsidies.',
      steps: [
        { label: 'The first bridge \u2014 PRODUCTION', explanation: 'Production taxes are levied on the act of producing regardless of what is produced (land revenue, stamps and registration fees, profession taxes); production subsidies reduce the cost of the act (Railway subsidies, input subsidies to farmers). Hence $\\text{GVA}_{\\text{BP}} = \\text{GVA}_{\\text{FC}} + (\\text{production taxes} - \\text{production subsidies})$.' },
        { label: 'The second bridge \u2014 PRODUCTS', explanation: 'Product taxes are levied PER UNIT of the product \u2014 excise, GST and its sales-tax ancestors, import and export duties; product subsidies reduce the product\u2019s price \u2014 food, petroleum and fertilizer subsidies. Hence $\\text{GDP}_{\\text{MP}} = \\text{GVA}_{\\text{BP}} + (\\text{product taxes} - \\text{product subsidies})$.' },
        { label: 'Why the order matters', explanation: 'The producer\u2019s receipt (basic prices) nets out the act-of-production wedge but NOT the per-unit product wedge, because the product tax is collected from the BUYER at the till. Market prices are what buyers pay; basic prices are what producers keep.' },
        { label: 'The FY25 instance', explanation: 'Nominal GVA at basic prices: 300.22 lakh crore; nominal GDP at market prices: 330.68; the wedge is $330.68 - 300.22 = 30.46$ lakh crore of net product taxes \u2014 the tax system\u2019s visible share of the economy.', },
      ],
      result: 'Hence the two bridges: $\\text{GVA}_{\\text{BP}} = \\text{GVA}_{\\text{FC}} + (\\text{PT} - \\text{PS})$ and $\\text{GDP}_{\\text{MP}} = \\text{GVA}_{\\text{BP}} + (\\text{PT}^{p} - \\text{PS}^{p})$ \u2014 the first about PRODUCTION, the second about PRODUCTS. For example, every press note\u2019s GVA headline sits on the first bridge\u2019s right-hand rung, and every expenditure-side total on the second\u2019s.',
    },
    {
      kind: 'figure',
      caption: 'The two bridges drawn: GVA at factor cost gains the production wedge to reach basic prices (the producer\u2019s receipt); basic prices gain the product wedge to reach market prices (the buyer\u2019s payment). The official tax and subsidy examples sit under each bridge.',
      svg: macro1DSol2({ aria: 'Three boxes: GVA at factor cost, GVA at basic prices, GDP at market prices, joined by arrows labelled plus production taxes minus production subsidies and plus product taxes minus product subsidies; the official examples of each tax and subsidy type listed below; footnote: the first bridge is about production, the second about products.' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The production/product confusion',
      text: 'The single most-examined error in this register: attributing GST to production taxes. GST is a PRODUCT tax \u2014 levied per unit sold at the till. Production taxes are the quiet ones: land revenue, stamp duty, profession tax. And the subsidy pairs travel separately: farmer input subsidies are PRODUCTION subsidies; food and fertilizer subsidies are PRODUCT subsidies. The bridge each belongs to decides the arithmetic.',
    },
    { kind: 'heading', text: 'The FY25 press note, row by row' },
    {
      kind: 'para',
      text: 'The press note is the register\u2019s public face, and the Provisional Estimates note of 30 May 2025 (base 2011-12) repays a full reading. Its headline paragraph: real GDP is estimated to attain 187.97 lakh crore for FY 2024-25 against the First Revised Estimate of 176.51 for FY 2023-24, a growth of 6.5%; nominal GDP attains 330.68 against 301.23, a growth of 9.8%. Real GVA: 171.87 against 161.51, growth 6.4%. Nominal GVA: 300.22 against 274.13, growth 9.5%. Four totals, four growths \u2014 and the seat B deflator falls out of the first pair: $330.68 \\div 187.97 \\times 100 = 175.92$.',
    },
    {
      kind: 'figure',
      caption: 'The FY25 nominal stack, to scale: GVA at basic prices 300.22 plus the net product tax wedge 30.46 stacks exactly to GDP at market prices 330.68. The official one-line identity \u2014 GDP equals GVA at basic prices plus net taxes on products \u2014 is the production approach\u2019s bridge to the expenditure total.',
      svg: macro1DFig2({ aria: 'Three bars: GVA at basic prices 300.22, net product taxes 30.46, and GDP at market prices 330.68, with an arrow stacking the first two; footnote: 300.22 plus 30.46 equals 330.68 exactly.' }),
    },
    {
      kind: 'para',
      text: 'The note\u2019s sector table gives the year its texture: construction grew 9.4%, public administration and defence 8.9%, financial and real-estate services 7.2%, while the PRIMARY sector \u2014 agriculture and mining \u2014 grew 4.4%. The expenditure side carries the demand story: private consumption grew 7.2% (from 5.6% the year before) and fixed investment 7.1%. Figure 4 draws the sector bars: a construction-led year with an agricultural drag \u2014 the shape of FY25 in four numbers.',
    },
    {
      kind: 'figure',
      caption: 'The FY25 sector bars at the 2011-12 base: construction 9.4%, public administration 8.9%, financial services 7.2%, the primary sector 4.4% \u2014 bracketing the year\u2019s 6.4% real GVA growth.',
      svg: macro1DFig4({ aria: 'Four horizontal bars: construction 9.4 percent, public administration and defence 8.9, financial and real estate 7.2, primary sector 4.4; footnote: the construction boom and primary drag bracket the year\u2019s 6.4 percent GVA growth.' }),
    },
    {
      kind: 'para',
      text: 'The note also prints the register\u2019s own identity lines, worth quoting verbatim in any exam answer. The expenditure approach: GDP equals PFCE plus GFCE plus GFCF plus CIS plus Valuables plus Exports minus Imports \u2014 the seven-row form seat A reconciled to 1,87,96,955 crore. The production/income approach: GDP equals GVA at basic prices plus net taxes on products \u2014 the stack of Figure 2. Two lines, one GDP, and the discrepancy row between the measured lenses is printed honestly at \u22122,92,131 crore (\u22121.6% of GDP).',
    },
    { kind: 'heading', text: 'The 2026 new series: base 2022-23' },
    {
      kind: 'para',
      text: 'On 27 February 2026 the register turned its ninth page. The new series press note released annual and quarterly national accounts with base year 2022-23, replacing the 2011-12 base that had run for eleven years. The rationale, quoted: FY 2022-23 represents a recent normal year \u2014 after COVID \u2014 with availability of robust data. The release structured itself in three parts: the advance estimates under the new base, the quarterly series from Q1 2022-23 onward, and the comparative tables between old and new series for the overlapping years. The Provisional Estimates for FY 2025-26 were scheduled on the new series for 29 May 2026.',
    },
    {
      kind: 'para',
      text: 'The new series\u2019 opening numbers, quoted from the note: real GDP for 2025-26 is estimated at 322.58 lakh crore, growing 7.6%; nominal GDP at 345.47 lakh crore, growing 8.6% over FY 2024-25\u2019s 318.07. The note\u2019s own growth register: nominal GDP grew 11.0% in FY 2023-24 and 9.7% in FY 2024-25 on the new base. Seat B drew the deflator consequence: the FY26 deflator reads 107.10 where the old base\u2019s FY25 read 175.92 \u2014 levels re-level, growth rates travel.',
    },
    {
      kind: 'figure',
      caption: 'The same year on two rulers: FY 2024-25 nominal GDP reads 330.68 lakh crore on the old 2011-12 base and 318.07 lakh crore on the new 2022-23 base. The 12.61 lakh crore gap is the rebase\u2019s rewrite \u2014 re-weighted baskets and revised sources \u2014 not a change in the economy.',
      svg: macro1DSol3({ aria: 'Two bars: FY 2024-25 nominal GDP 330.68 lakh crore on the old 2011-12 base and 318.07 on the new 2022-23 base, with a dashed gap between the tops; footnote: the gap is the rebase\u2019s rewrite, not a shrinking economy.' }),
    },
    {
      kind: 'para',
      text: 'The transition period\u2019s reading protocol, which is the exam skill the 2026 cycle demands. When a level is quoted: name the base (2011-12 vintages are legacy; 2022-23 is current) and the vintage (advance, provisional, revised). When a growth rate is quoted: name the series it was computed WITHIN \u2014 growth rates do not cross bases. When a comparison spans the transition: convert through the comparative tables the press note itself publishes, never by mixing levels. Three sentences, and every 2026-era answer sheet is traceable.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the 2026 answer sheet',
      text: 'From the 2026 cycle: the current base is 2022-23 (released 27 February 2026, rationale \u201crecent normal year after COVID, robust data\u201d); the NSO under MoSPI publishes the register; the headline aggregate is GVA at basic prices; the press-note identity reads GDP = GVA at basic prices + net product taxes; and the FY25 stack 300.22 + 30.46 = 330.68 is the worked instance every paper now expects. UGC NET unit 2, IES, RBI grade papers and CUET all draw from this paragraph.',
    },
    { kind: 'heading', text: 'The vintage ladder and the reading protocol' },
    {
      kind: 'para',
      text: 'One year, many numbers: the vintage ladder is the register\u2019s revision discipline. A fiscal year\u2019s GDP appears first as ADVANCE estimates (January, built on partial data), then SECOND advance (February), then PROVISIONAL estimates (May, the first full-year compilation), then FIRST REVISED (the following May), then FINAL revised as the source data close. Each vintage overwrites the last \u2014 the FY25 figures quoted throughout this chapter are the PROVISIONAL vintage of May 2025 and will be revised again regardless of the base change. The exam habit: quote the vintage with the number, always.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Advance estimates \u2014 January; partial data, first look.',
        '(ii) Second advance \u2014 February; the new series\u2019 first FY26 readings came here.',
        '(iii) Provisional estimates \u2014 May; the first full compilation, the most-quoted vintage.',
        '(iv) First revised \u2014 next May; source data firms up.',
        '(v) Final revised \u2014 the closed record, revised only by rebasing.',
      ],
    },
    {
      kind: 'para',
      text: 'The reading protocol assembles everything this chapter built. Base year first \u2014 which ruler? Vintage second \u2014 which revision? Real-or-nominal third \u2014 seat B\u2019s split? Series fourth \u2014 old base or new? Sector fifth \u2014 GVA by activity or expenditure by use? A MoSPI press note is READABLE in ninety seconds once the five questions run in order, and every exam question about \u201cthe latest official estimates\u201d is one of those five wearing a costume.',
    },
    {
      kind: 'para',
      text: 'A closing connection that makes the chapter one object. Seat A built the three lenses and the seven-row identity; seat B put the deflator on the rulers and rebased it; seat C labeled what the census sees and misses; this lesson attached the institutions, the ladders and the documents. The chapter\u2019s four lessons are one instrument: measure, de-price, locate, and trace. Every national-income question any Indian examination will ask this decade is that instrument applied to a table the NSO published \u2014 and the reader who holds the whole instrument reads the table the way its compilers wrote it.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the register\u2019s houses are MoSPI\u2019s NSO, descended from the CSO (1951) and NSSO (1950), methodology from the 1949 Mahalanobis committee. (ii) Nine base years: 1948-49 through 2022-23; the current ruler is the ninth, released 27 February 2026. (iii) The 2015 revision moved the headline to GVA at basic prices and the corporate source to MCA-21. (iv) The two bridges \u2014 production taxes to basic prices, product taxes to market prices \u2014 with the official tax and subsidy examples. (v) The FY25 stack: 300.22 + 30.46 = 330.68. (vi) The vintage ladder runs advance to final; quote it with every number. (vii) The five-question reading protocol \u2014 base, vintage, real-or-nominal, series, sector \u2014 reads any press note in ninety seconds.',
    },    {
      kind: 'para',
      text: 'The committee’s methodology deserves one more paragraph of respect, because everything the chapter built rests on it. The National Income Committee’s reports did three things at once: they defined the AGGREGATES for the first time in Indian data (national income, its distributions, the sector cuts), they adapted the SNA’s conventions to an economy where the informal and household sectors dominated (the census conventions seat C examined, the mixed-income category seat A named), and they DESIGNED the estimation machinery — which source feeds which lens, which survey weights which sector. The 1951 CSO and the 1950 NSSO were the machinery’s two hands; the 2019 NSO is the same pair of hands under one wrist.',
    },
    {
      kind: 'para',
      text: 'MoSPI itself deserves its own sentence in the lineage, because exam questions ask the ministry’s name. The ministry was formed in 1999, carved out of the Planning Commission’s statistics wing, precisely to give the statistical system an independent administrative home. Its two arms are the NSO (the technical compiler) and the registration and census divisions. Every press note this chapter quoted carries the ministry’s signature block; every “according to official estimates” sentence in every paper this decade descends from it. The lineage in one line: committee (1949) → bodies (1950-51) → ministry (1999) → merged office (2019).',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Mahalanobis’s two legacies',
      text: 'P.C. Mahalanobis chairs the 1949 National Income Committee AND designs the second plan’s strategy; he also founds the Indian Statistical Institute (1931) whose survey methods become the NSSO’s craft. One statistician, three pillars of the register — the methodology, the plan-era data demands, and the survey technology. Exam essays that name him correctly usually earn the historiography mark outright.',
    },
    {
      kind: 'para',
      text: 'The base-year ladder’s DATES also carry their own exam-facing rhythm, worth memorising as a pattern rather than a list. The early bases reset roughly every decade (1948-49, 1960-61, 1970-71, 1980-81) — the planned-economy decades, rebased as the structure industrialised. The middle rungs stretched to six and five years (1993-94, 1999-2000, 2004-05) as liberalisation reshaped the economy faster than the decade rhythm. The recent rungs (2011-12 in 2015, 2022-23 in 2026) pair a base with a REFORM — 2015’s basic-prices vocabulary and MCA-21 sources, 2026’s post-COVID normalisation and revised survey frames. The ladder is therefore also a HISTORY of the economy’s structural breaks, read in calibrations.',
    },
    {
      kind: 'para',
      text: 'The 2015 revision’s growth REWRITE deserves its arithmetic paragraph, because exam papers quote it as the revision’s fingerprint. Under the old 2004-05 series, 2013-14’s real GVA growth read 4.9%; the new 2011-12 series re-read the SAME year at 6.6% — a 1.7-point rewrite with no change in the economy, only in the ruler. The rewrite came from the new corporate database (MCA-21 caught firms the old frame missed), the new basket (the 2011-12 structure recognized newer activity), and the basic-prices vocabulary (a different netting of taxes). Every base change re-writes recent history in this way — which is why the register publishes COMPARATIVE tables at each rebase, and why the exam answer never mixes levels across the rewrite.',
    },
    {
      kind: 'example',
      title: 'Reading a rewrite: the same year, two series',
      statement: 'Real GVA growth for 2013-14 reads 4.9% on the 2004-05 base and 6.6% on the 2011-12 base. Reconcile the pair and state what each number is for.',
      steps: [
        'Both numbers are TRUE on their own rulers: the economy did not change between the two readings — the measurement did.',
        'The 4.9% is the legacy vintage: useful for series that extend backward from the 2004-05 base.',
        'The 6.6% is the current-at-the-time reading: broader corporate coverage (MCA-21), a newer basket, basic-prices netting.',
        'The honest quote names the series with the rate; the rewrite itself — 1.7 points — is the measurement’s revision, not the economy’s.',
      ],
    },
    {
      kind: 'para',
      text: 'The press note’s quarterly half deserves its paragraph too, because the exams increasingly quote quarterly numbers. The register publishes GDP by quarter with a fixed seasonal shape — Q1 (April-June), Q2 (July-September), Q3 (October-December), Q4 (January-March) — and the new series released the quarterly arc from Q1 2022-23 onward so that the two rulers overlap. The Q4 of FY25 carried 7.4% real growth against the year’s 6.5% — a strong finish the annual number averages away. The reading protocol extends by one question for quarters: WHICH quarter, and is the comparison same-quarter-last-year (the register’s convention) or sequential?',
    },
    {
      kind: 'para',
      text: 'The sectoral vocabulary also has a fixed shape worth drilling once. The register cuts GVA into eight broad activities, grouped into three sectors: PRIMARY (agriculture, livestock, forestry and fishing, mining and quarrying), SECONDARY (manufacturing, electricity gas and utilities, construction), TERTIARY (trade hotels transport communication and broadcasting, financial real estate and professional services, public administration defence and other services). The FY25 bars — construction 9.4%, public administration 8.9%, financial 7.2%, primary 4.4% — are cuts of this fixed vocabulary, and exam questions that name “the tertiary sector’s growth” expect the reader to aggregate the three tertiary activities’ growths with their proper GVA weights, never to average the published bars directly.',
    },
    {
      kind: 'para',
      text: 'The press note’s per-capita half closes the loop with seat A’s chain. The official table prints population (1,408 million at the FY25 vintage), per-capita GDP (1,33,501 rupees), per-capita GNI (1,31,556), per-capita NNI (1,14,710) and even per-capita PFCE (75,423) — each a real quantity on the 2011-12 base, each carrying its own growth column (5.5%, 5.4%, 5.4%, 6.2%). The chain’s arithmetic is seat A’s; the LABELS are this lesson’s. A question that quotes “per-capita income” without a qualifier means per-capita NNI — the narrowest welfare quantity the table prints — and the traceable answer names the vintage and base with it.',
    },
    {
      kind: 'para',
      text: 'The new series’ release also re-staged the register’s forward calendar, worth a paragraph because exam questions test the schedule. The 27 February 2026 note carried the second advance estimates for FY 2025-26 on the new base and the quarterly series’ full overlap; the Provisional Estimates for the same year followed on 29 May 2026 per the standing calendar; the back series — the old years re-expressed on the new base — was flagged for release in stages after the comparative tables. The reading rule: during a transition year, the calendar itself is a fact pattern — WHICH estimates exist on WHICH base on WHICH date — and the exam answer quotes the calendar as carefully as the numbers.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the register publishes BOTH series during a transition',
      text: 'A rebase does not retire the old ruler overnight: long historical analyses, contractual formulas and research series still run on 2011-12. The transition’s double publication lets every user migrate on their own schedule — while the comparative tables pin the conversion. The exam-safe sentence: during a transition, BOTH bases are official; the CURRENT one is 2022-23, and every new analytical use should quote it.',
    },
    {
      kind: 'para',
      text: 'The register’s vocabulary also names the AGGREGATE ladder’s Indian variant, which exam papers test directly. The official series runs GDP at market prices, then GNI (adding net factor income from abroad), then NNI (netting depreciation), then — in the per-capita table — the distribution-ready quantities. What the Indian register does NOT headline is disposable income of households (the SNA’s deeper ladder), which lives in the NSSO’s consumption surveys instead. The exam answer: the production aggregates are the register’s; the distribution quantities come from the survey house — the CSO-NSSO division of labour survived the 2019 merger in data terms.',
    },
    {
      kind: 'para',
      text: 'A paragraph for the EXAM BOARD’s own framing, because this lesson is where the syllabus lines touch the arithmetic. The UGC NET Economics unit-2 list names “national income: determination and accounting”, “social accounting system”, and “different concepts of national income — GDP, GVA and the family”: this chapter’s four lessons map onto those lines in order — the lenses (1.1), the deflator and the concepts’ family (1.2), the limits register (1.3), and the institutional accounting system itself (1.4). The IES and RBI papers add the press-note literacy — reading tables under time pressure; CUET and the boards test the same material at the NCERT’s depth. One register, four lessons, every paper.',
    },
    {
      kind: 'para',
      text: 'The chapter’s final calibration returns to the traceability promise. After four lessons, the reader can take ANY national-income number — the 330.68 lakh crore headline, the 56.5% consumption share, the 30.46 wedge, the 9.4% construction bar, the 107.10 deflator — and say: which institution compiled it (the NSO under MoSPI), through which bridge and lens (the production stack or the seven-row identity), on which ruler (2011-12 or the 2022-23 ninth rung), at which vintage (advance, provisional, revised), and what the number does NOT say (seat C’s four questions). That sentence-chain — not any single number — is the register’s craft, and the chapter’s whole gift to the exam-going reader.',
    },
    {
      kind: 'para',
      text: 'The bridges also have a DISTRIBUTION face that exam essays probe. Because production taxes fall on the act of producing (land revenue on a plot, profession tax on a practitioner) while product taxes fall at the till (GST on the sale), the two wedges move with different cycles: a broad-based consumption boom lifts the product wedge faster than the production one. The net product tax wedge’s SHARE of GDP — 9.21% at the FY25 vintage — is therefore not a constant but a fiscal variable: tax-rate changes (GST rate decisions), compliance waves and subsidy cycles all move it. The register’s identity makes this legible: GDP can grow faster than GVA in a year when the wedge widens, and the honest reader decomposes before celebrating.',
    },
    {
      kind: 'para',
      text: 'The NSO’s two hands also map onto the lenses in a way worth making explicit. The PRODUCTION lens’s estimates lean on the CSO lineage’s frames: the annual survey of industries, the corporate filings, the agricultural production censuses. The EXPENDITURE lens leans on the survey hand: household consumption from the NSSO’s rounds, trade and government accounts from administrative data. The INCOME lens blends both — company accounts for corporate profit, survey-based mixed income for the self-employed. The three lenses are thus also three DATA PIPELINES, and the register’s discrepancy row is where the pipelines’ different error structures meet. Exams that ask “why do the three estimates differ?” want this paragraph.',
    },
    {
      kind: 'para',
      text: 'The survey hand’s modernisation is part of the 2026 story too. The new series’ data sources note names revised survey instruments — the PLFS (Periodic Labour Force Survey) for employment weights, the latest Household Consumption Expenditure Survey for the basket — each of which re-weights the deflator’s implicit basket and the sector estimates. The exam-facing point: a rebase is not only a new base year but a new DATA GENERATION — better instruments see more of the economy, which is part of why the same year re-reads differently. The 12.61 lakh crore level rewrite between the two rulers is basket AND instruments AND sources, together.',
    },
    {
      kind: 'example',
      title: 'The full stack on a fresh economy: one line per rung',
      statement: 'An economy reports GVA at factor cost 410, production taxes 30, production subsidies 10, product taxes 62, product subsidies 17, all in lakh crore. Build GVA at basic prices and GDP at market prices, and compute the net tax wedge’s share of GDP.',
      steps: [
        'First bridge: $410 + (30 - 10) = 430$ — GVA at basic prices; production wedge 20.',
        'Second bridge: $430 + (62 - 17) = 475$ — GDP at market prices; product wedge 45.',
        'Net taxes total: $20 + 45 = 65$ lakh crore.',
        'Share: $65 \\div 475 = 13.68\%$ of GDP — quote it with the base the question states.',
      ],
    },
    {
      kind: 'para',
      text: 'The register also carries the SEASONAL face of the base-year story: the fiscal-year convention itself. India’s accounting year runs April to March — the press notes’ “FY” — so every quarterly arc and every annual total sits on a calendar the SNA does not mandate. The exam-safe consequence: cross-country comparisons of “the same year” must align April-March to January-December halves with care, and the quarterly arc’s Q4 (January-March) straddles two Western calendar years. The convention is worth one sentence in every essay that compares India’s growth to the world’s.',
    },
    {
      kind: 'para',
      text: 'The vintage ladder’s arithmetic has one more property the exercises drill: revisions are ONE-WAY at a given base. Once the First Revised estimate overwrites the Provisional, the old vintage survives only in archived notes — and series that reference “GDP for FY25” without a vintage are, strictly, ambiguous. The register’s own comparative tables always print the vintage beneath the number; the exam’s honest answer does the same. The discipline is cheap (three words) and the ambiguity it prevents is expensive (every revision changes levels by fractions of a percent — real marks in numeric options).',
    },
    {
      kind: 'para',
      text: 'A closing institutional paragraph on WHY the register’s independence matters, which is the essay depth the UPSC and IES papers ask for. The numbers this chapter quotes feed debt ratios, fiscal targets, monetary decisions and per-capita entitlements — the register is load-bearing infrastructure. Its credibility rests on the machinery’s three points: methodology written down (the committee’s tradition, now the NSO’s manuals), revisions published on a fixed calendar (the vintage ladder), and sources disclosed (the press notes’ technical appendices). Each rebase and each merger is a test of that credibility; the 2015 and 2026 rewrites — with their comparative tables and published rationales — passed it the same way: by telling the user exactly what changed.',
    },
    {
      kind: 'para',
      text: 'The bridges have one more exam-facing corner: the SUBSIDY pair’s asymmetry. Product subsidies (food, petroleum, fertilizer) are BUDGET-LARGE and politically loud — tens of thousands of crore a year — yet they enter the accounts only through the small net wedge, because they net against the much larger product taxes. Production subsidies (Railway, input subsidies) are quieter but touch the producer’s receipt directly. A subsidy REFORM therefore shows up in a specific rung: fertilizer rationalisation moves the product wedge; a railway subsidy change moves the production wedge. The register is fiscal-policy legible — an exam essay that knows which wedge a reform touches reads the budget through the national accounts.',
    },
    {
      kind: 'para',
      text: 'The committee-era methodology also fixed the register’s ATTITUDE to estimates that this chapter’s honesty register echoes. The 1949 reports wrote openly about the informality problem: much of India’s production happens outside every register the state keeps, so the accounts must ESTIMATE it — through household surveys, labour-input methods and commodity-balance approaches. Every rebase re-runs that estimation with better instruments, and every exam question about “the informal sector in the accounts” descends from the committee’s first admission: the register measures what it can see and models what it cannot — and says so.',
    },
    {
      kind: 'para',
      text: 'The quarterly arc earns its final drill paragraph. The register’s quarterly GDP is seasonally shaped — Q3 and Q4 carry the festive and harvest-fiscal weight — so same-quarter-last-year is the only honest comparison, and the press notes print growth exactly that way. The FY25 arc: a soft Q1, a recovery through Q2 and Q3, and a 7.4% Q4 finish against the year’s 6.5% average — the annual number is the arc’s weighted mean, nothing more. Exams that quote “the fastest quarter since…” are reading the arc; the exam-safe answer names the quarter, the vintage and the base — the three-part quote again, now with four periods instead of one.',
    },
    {
      kind: 'para',
      text: 'And the last structural sentence before the summary: the register’s vocabulary is STABLE even as its numbers revise. The words — GVA at basic prices, net product taxes, market prices, base year, vintage — mean exactly what the 2015 revision defined and the 2026 release carried forward. Numbers move; definitions do not. That separation is what makes a five-question reading protocol possible at all: the reader can trust the vocabulary while the data rewrite themselves underneath it — and every honest answer sheet this chapter trains is written in exactly that vocabulary.',
    },
    {
      kind: 'para',
      text: 'The exercises that follow drill the register the way the papers test it: the two bridges on fresh numbers, the ladder’s enumeration, the press-note arithmetic on the official stack, the new-series reading rules, and the full trace — institution to bridge to ruler to vintage — that turns any quoted figure into a documented one. Each solution states its labels; each answer names its base.',
    },
    {
      kind: 'para',
      text: 'One more institutional detail completes the map: the ADVISORY layer above the compiler. The National Statistical Commission guides the system’s standards; expert committees review each rebase’s methodology before adoption — the 2026 rebase’s technical decisions were reviewed by a standing committee on real-sector statistics whose report accompanied the release. The exam answer that names the compiler (NSO), the ministry (MoSPI) and the advisory layer (the Commission and its committees) shows the register’s full governance stack — the three-storey house the 1949 committee imagined and seventy-seven years built.',
    },
    {
      kind: 'para',
      text: 'A final footnote for the curious about the committee’s reports themselves: the National Income Committee’s first report (1951) carried India’s first scientifically-estimated national income figures, and its second (1954) laid the distribution tables — the first attempt to slice Indian income by class and sector. Seventy-plus years later the 2026 release carries the same two instincts: measure the total, then slice it. The register’s history is one long deepening of the committee’s first questionnaire — and the reader who has walked this chapter holds the questionnaire’s current edition.',
    },
    {
      kind: 'para',
      text: 'The reading protocol’s five questions also close the loop with the exercises’ own discipline: every numeric answer in this chapter is written with its three-part label — magnitude, base, vintage — because that is how the register itself prints numbers, and the exam mark lives as much in the label as in the arithmetic.',
    },
    {
      kind: 'para',
      text: 'And with that the register’s house stands open: the committee’s methodology, the two bodies and their 2019 merger, the nine-rung ladder with the 2022-23 ruler on top, the two bridges with their official tax vocabulary, the FY25 stack reconciled to the rupee, the vintage ladder’s revision discipline, and the five-question protocol that reads any press note the NSO will ever publish. The chapter’s instrument is complete — measured, de-priced, located, traced — and the exercises below drill it until the labels fall off the pen.',
    },
    {
      kind: 'exercises',
      title: 'The Indian register \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the three institutions in the register\u2019s lineage, with years, and the 2019 merger.',
              solution: [
                'Sol. One committee, two bodies, one merger.',
                'The National Income Committee (1949, P.C. Mahalanobis chair) fixed the methodology.',
                'The CSO (1951) took the production side; the NSSO (1950) took the household-survey side.',
                'In 2019 both merged into the NSO, under MoSPI.',
              ],
              answer: 'NIC 1949; CSO 1951; NSSO 1950; NSO 2019 (CSO + NSSO, under MoSPI).',
            },
            {
              q: 'Classify each tax or subsidy into its bridge: (a) GST; (b) land revenue; (c) fertilizer subsidy; (d) farmer input subsidy; (e) stamp duty.',
              solution: [
                'Sol. The bridge decides: production taxes/subsidies touch the ACT of producing; product taxes/subsidies touch the UNIT sold.',
                '(a) GST \u2014 product tax. (b) Land revenue \u2014 production tax. (c) Fertilizer subsidy \u2014 product subsidy.',
                '(d) Farmer input subsidy \u2014 production subsidy. (e) Stamp duty \u2014 production tax.',
              ],
              answer: '(a) product; (b) production; (c) product; (d) production; (e) production.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An economy has GVA at factor cost 260, production taxes 18, production subsidies 6. Compute GVA at basic prices.',
              solution: [
                'Sol. The first bridge: add the production wedge.',
                '$\\text{GVA}_{\\text{BP}} = 260 + (18 - 6) = 260 + 12 = 272$.',
                'The production wedge is the act-of-producing net take \u2014 12 here.',
              ],
              answer: '272.',
            },
            {
              q: 'Continue: the same economy has product taxes 40 and product subsidies 8. Compute GDP at market prices, and net product taxes.',
              solution: [
                'Sol. The second bridge: add the product wedge.',
                '$\\text{GDP}_{\\text{MP}} = 272 + (40 - 8) = 272 + 32 = 304$.',
                'Net product taxes: $40 - 8 = 32$.',
                'The full chain: $260 + 12 + 32 = 304$ \u2014 two wedges, one GDP.',
              ],
              answer: 'GDP 304; net product taxes 32.',
            },
            {
              q: 'List the nine base years of the Indian register in order.',
              solution: [
                'Sol. The ladder, rung by rung.',
                '1948-49, 1960-61, 1970-71, 1980-81, 1993-94, 1999-2000, 2004-05, 2011-12, 2022-23.',
                'The eighth rung (2011-12) was adopted in 2015; the ninth (2022-23) on 27 February 2026.',
              ],
              answer: '1948-49 / 1960-61 / 1970-71 / 1980-81 / 1993-94 / 1999-2000 / 2004-05 / 2011-12 / 2022-23.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'From the FY25 press note: nominal GVA 300.22, nominal GDP 330.68 lakh crore. Compute net product taxes and its share of GDP.',
              solution: [
                'Sol. One subtraction, one division.',
                'Net product taxes: $330.68 - 300.22 = 30.46$ lakh crore.',
                'Share: $30.46 \\div 330.68 = 9.21\\%$ of GDP.',
                'The wedge is where GST, excise and duties net of food and fuel subsidies live in the accounts.',
              ],
              answer: '30.46 lakh crore; 9.21% of GDP.',
            },
            {
              q: 'The FY25 real chain reads GDP 187.97, GNI 185.23, NNI 161.51 lakh crore. Compute NFIA and depreciation.',
              solution: [
                'Sol. Two bridges down the aggregate ladder.',
                'NFIA $= 185.23 - 187.97 = -2.74$ lakh crore \u2014 foreign factors in India out-earn Indian factors abroad.',
                'Depreciation $= 185.23 - 161.51 = 23.72$ lakh crore \u2014 the capital stock\u2019s wearing out.',
                'Both bridges subtract; the ladder narrows monotonically.',
              ],
              answer: 'NFIA \u22122.74 lakh crore; depreciation 23.72 lakh crore.',
            },
            {
              q: 'A press note says construction GVA grew 9.4% and the primary sector 4.4% in the same year. What does the contrast say about the year\u2019s growth SHAPE?',
              solution: [
                'Sol. Sector bars are the growth\u2019s anatomy.',
                'Construction at 9.4% led \u2014 a build-out year: infrastructure and housing driving demand.',
                'The primary sector at 4.4% dragged \u2014 agriculture and mining underperformed the 6.4% average.',
                'The shape matters: same average, very different distributional and employment stories.',
              ],
              answer: 'A construction-led year with an agricultural drag \u2014 the average 6.4% hides both engines.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The 2015 revision moved the headline from GVA at factor cost to GVA at basic prices and adopted MCA-21. Explain BOTH changes\u2019 practical meaning for a data user.',
              solution: [
                'Sol. One vocabulary change, one source change.',
                'The basic-prices move means the headline now nets the PRODUCTION wedge only \u2014 users must add the product wedge themselves to reach market prices; old-series factor-cost comparisons need the bridge conversion.',
                'MCA-21 means the corporate universe is the ministry\u2019s electronic company filings \u2014 broader and timelier than the old survey frame, but exposed to filing-quality issues the revisions absorb.',
                'Together: the 2015 series is a new RULER, not a revision of the old one \u2014 the 6.6%-vs-4.9% growth rewrite for 2013-14 is the visible consequence.',
              ],
              answer: 'Vocabulary: basic prices headline (add the product wedge yourself); source: MCA-21 corporate filings \u2014 a new ruler, hence the growth rewrites.',
            },
            {
              q: 'A question quotes FY25 nominal GDP 330.68 (old base) and FY26 nominal GDP 345.47 (new base). What CANNOT be done directly, and what is the correct move?',
              solution: [
                'Sol. Levels do not cross bases.',
                'Cannot: divide 345.47 by 330.68 for a \u201cgrowth rate\u201d \u2014 the two levels sit on different rulers.',
                'Correct move: use the new series\u2019 own pair \u2014 345.47 against its FY25 reading 318.07 \u2014 giving 8.6% growth within one ruler.',
                'Or convert through the press note\u2019s comparative tables; never mix levels.',
              ],
              answer: 'No direct growth across bases; use 345.47 vs 318.07 (8.6%) within the new ruler.',
            },
            {
              q: 'An exam asks for the \u201ccurrent\u201d real GDP growth of FY 2025-26. Which number, series and vintage do you quote?',
              solution: [
                'Sol. Base, vintage, measure \u2014 the three-part quote.',
                'The number: 7.6% real growth (nominal 8.6%).',
                'The series: the NEW base 2022-23 series \u2014 the current ruler.',
                'The vintage: second advance estimates, from the 27 February 2026 release; the provisional reading followed on 29 May 2026.',
                'Full quote: 7.6% real (SAE, new series, base 2022-23).',
              ],
              answer: '7.6% real \u2014 SAE, new series, base 2022-23.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A data user quotes \u201cGDP grew 9.8% in FY25\u201d, \u201cGVA grew 9.5%\u201d, and \u201cthe deflator rose 3.1%\u201d, and claims the three numbers are inconsistent because 9.5 + 3.1 < 9.8. Write the correction using the register\u2019s own identities.',
              solution: [
                'Sol. Three different aggregates, three consistent statements.',
                'The 9.8% is NOMINAL GDP growth; the 9.5% is nominal GVA growth \u2014 the gap is the NET PRODUCT TAX wedge\u2019s own growth, not an error.',
                'The deflator\u2019s 3.1% decomposes the GDP pair: $1.098 \\div 1.065 - 1 = 3.10\\%$ \u2014 real GDP grew 6.5%.',
                'For the GVA pair: $1.095 \\div 1.064 - 1 = 2.92\\%$ \u2014 the GVA deflator grew 2.92%, slightly below the GDP deflator because the tax wedge rose.',
                'Correction: three aggregates (GDP, GVA, deflator) each carry their own growth; the register\u2019s identities make all three consistent \u2014 nothing is missing.',
              ],
              answer: 'The gap between 9.8% and 9.5% is the tax wedge\u2019s growth; each aggregate decomposes on its own pair \u2014 all consistent.',
            },
            {
              q: 'Reconstruct the GVA-at-basic-prices headline from a factor-cost figure: an economy\u2019s GVA at factor cost is 900 with production taxes 55 and production subsidies 20; product taxes 70 with product subsidies 25. Give both bridges and the GDP at market prices, with net taxes at each bridge.',
              solution: [
                'Sol. Two wedges in sequence.',
                'First bridge: $900 + (55 - 20) = 935$ \u2014 GVA at basic prices; production wedge 35.',
                'Second bridge: $935 + (70 - 25) = 980$ \u2014 GDP at market prices; product wedge 45.',
                'Net taxes total: $35 + 45 = 80$ \u2014 the state\u2019s whole take sits between factor cost and market prices.',
                'Check: $980 - 900 = 80$. \u2713',
                            ],
                            figures: [
                              {
                                caption: 'The two bridges this reconstruction walks: factor cost gains the production wedge to reach basic prices, then the product wedge to reach market prices.',
                                svg: macro1DSol2({ aria: 'Three boxes: GVA at factor cost, GVA at basic prices, GDP at market prices, joined by the two wedge arrows; the official tax and subsidy examples listed below each bridge.' }),
                              },
                            ],
                            answer: 'GVA at basic prices 935 (wedge 35); GDP at market prices 980 (wedge 45); net taxes 80.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The register\u2019s full stack, reconstructed: given real GDP growth 6.5%, population growth 0.7%, the FY25 deflator 175.92, net product taxes 30.46 lakh crore and nominal GDP 330.68 lakh crore \u2014 compute per-capita real growth, the GVA-at-basic-prices total, and state each answer\u2019s base and vintage labels as the reading protocol requires.',
              solution: [
                'Sol. Three computations, five labels \u2014 the register in one question.',
                'Per-capita real growth: $6.5 - 0.7 = 5.8\\%$ (the population-weighted subtraction; the exact division $1.065 \\div 1.007$ gives 5.76%, quote 5.8%).',
                'GVA at basic prices: $330.68 - 30.46 = 300.22$ lakh crore \u2014 the second bridge run backwards.',
                'Labels: every level here is nominal or real on the 2011-12 base, Provisional Estimates vintage, 30 May 2025.',
                'The full traceable quote: real growth 6.5% (PE, base 2011-12); nominal 330.68; GVA 300.22; per-capita real growth 5.8%.',
              ],
              answer: 'Per-capita real growth 5.8%; GVA at basic prices 300.22 lakh crore; all labels PE, base 2011-12, May 2025.',
              figures: [
                {
                  caption: 'The identity-stack arithmetic this set drills: the 30.46 wedge between 300.22 and 330.68.',
                  svg: macro1DSol1({ aria: 'Two panels: product taxes in (excise, GST, duties) minus product subsidies (food, petroleum, fertilizer); the arithmetic 330.68 minus 300.22 equals the 30.46 wedge.' }),
                },
              ],
            },
            {
              q: 'An essay prompt: \u201cTrace one rupee of India\u2019s FY25 GDP from the press note\u2019s table to the arithmetic that produced it.\u201d Write the five-sentence trace naming institutions, bridges, rulers and vintages.',
              solution: [
                'Sol. The chapter\u2019s whole instrument, walked through one rupee.',
                'Institution: the NSO under MoSPI \u2014 heir to the CSO (1951) and the 1949 Mahalanobis methodology \u2014 compiled the estimate.',
                'Bridge: the production side estimated GVA at basic prices (300.22 lakh crore) and stacked the net product tax wedge (30.46) to reach market prices (330.68).',
                'Ruler: real GDP (187.97) sits on the 2011-12 base \u2014 the eighth rung, whose deflator reads 175.92.',
                'Vintage: the figures are the Provisional Estimates of 30 May 2025 \u2014 the ladder\u2019s third reading of FY25, to be revised again.',
                'Register: the 2026 ninth rung (base 2022-23) now re-expresses the same year at 318.07 \u2014 levels re-level, growth travels \u2014 and every quote carries base and vintage.',
              ],
              answer: 'NSO/MoSPI \u2192 GVA-at-basic-prices + product wedge \u2192 2011-12 ruler \u2192 PE vintage \u2192 the 2022-23 rebase \u2014 the trace is the register.',
              figures: [
                {
                  caption: 'The same-year two-ruler bars this essay cites: 330.68 on the old base against 318.07 on the new.',
                  svg: macro1DSol3({ aria: 'Two bars: FY 2024-25 nominal GDP 330.68 on the 2011-12 base and 318.07 on the 2022-23 base, dashed gap between; footnote: the gap is the rebase rewrite, not a shrinking economy.' }),
                },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Check yourself before moving on',
    },
    {
      kind: 'quiz',
      title: 'The Indian Register \u2014 five questions',
      items: [
    {
      q: 'GVA at basic prices equals GVA at factor cost plus',
      options: [
        'production taxes minus production subsidies',
        'product taxes minus product subsidies',
        'net exports minus net factor income',
        'depreciation minus net indirect taxes',
        'net factor income from abroad',
      ],
      answer: 0,
      explain: 'The FIRST bridge is about the ACT of production: land revenue, stamps and registration, profession tax against Railway and farmer input subsidies. Option (1) is the SECOND bridge (basic to market prices); the rest belong to other ladders entirely.',
    },
    {
      q: 'The new series of India\u2019s national accounts, released on 27 February 2026, uses which base year?',
      options: [
        '2011-12',
        '2019-20',
        '2021-22',
        '2022-23 \u2014 a recent normal year after COVID with robust data availability',
        '2023-24',
      ],
      answer: 3,
      explain: 'The official press note names FY 2022-23 \u2014 recent enough to see the current economy, calm enough (post-COVID normal) to be representative. 2011-12 was the EIGHTH base (2015 vintage); 2021-22 and 2023-24 are the classic decoys never adopted.',
    },
    {
      q: 'From the FY25 press note: nominal GDP 330.68, nominal GVA at basic prices 300.22 (both lakh crore). The 30.46 difference is',
      options: [
        'depreciation of the capital stock',
        'net product taxes \u2014 the product wedge between basic and market prices',
        'net factor income from abroad',
        'the statistical discrepancy between the three lenses',
        'production taxes alone, before subsidies',
      ],
      answer: 1,
      explain: 'The stack: GDP at market prices = GVA at basic prices + net PRODUCT taxes \u2014 the second bridge, the per-unit wedge (GST, excise, duties, net of food/petroleum/fertilizer subsidies). Depreciation (0) lives in the GNI-to-NNI ladder; NFIA (2) in GDP-to-GNI; the discrepancy (3) is the expenditure-side reconciliation row.',
    },
    {
      q: 'India\u2019s National Statistics Office was formed in 2019 by',
      options: [
        'splitting the CSO into two bodies',
        'privatising the NSSO\u2019s survey operations',
        'merging the CSO and the NSSO under MoSPI',
        'transferring the national accounts to the RBI',
        'replacing the National Income Committee',
      ],
      answer: 2,
      explain: 'The 2019 merger united the production side (CSO, 1951) and the survey side (NSSO, 1950) into one NSO under the Ministry of Statistics and Programme Implementation. Options (0), (1) and (3) invert or relocate the lineage; (4) anachronizes \u2014 the committee sat in 1949-54.',
    },
    {
      q: 'Which statement about the base-year ladder is correct?',
      options: [
        'The ladder has seven rungs, ending at 2011-12',
        'Bases are chosen for high-growth years so real growth looks larger',
        'The 2026 rebase changed growth rates across all history',
        'The current base is 2022-23; the 2011-12 base ran from 2015; each rung re-chooses prices, basket and sources',
        'The base year is fixed permanently by the SNA',
      ],
      answer: 4,
      explain: 'Nine rungs from 1948-49 to 2022-23; the eighth ran from 2015; each rebase re-chooses the price structure, the basket and the sources. Option (0) miscounts; (1) invents a motive \u2014 the criterion is a recent NORMAL year, not a boom; (2) is false \u2014 growth rates travel, levels re-level; (4) is backwards \u2014 the SNA requires periodic rebasing.',
    },
      ],
    },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'national-income-accounting',
  title: 'National Income Accounting',
  summary:
    'GDP defined by the three lenses — expenditure, income, value added; the circular flow re-read at depth; nominal against real with the deflator arithmetic (the official FY25 pair 330.68/187.97 and the 2026 new series’ base-2022-23 ruler); GDP’s honest limits — the home ledger, the spread, the externality ledger, the composition question; and the Indian register named room by room — CSO/NSSO to the NSO, the nine base years, GVA at basic prices, the press-note protocol.',
  status: 'complete',
  lessons: [lessonMacro1A, lessonMacro1B, lessonMacro1C, lessonMacro1D],
}

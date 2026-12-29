import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 5 "Aggregate Demand and Supply" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 59, 2026-12-30 — the ALL-SUBJECTS rotation slot
 * 4: economics-commerce, the macro book's fifth exam-gap chapter, on the
 * RUN 59 staging bank; all four seats staged whole across the two-wave
 * swarm under the empty-death ladder — wave 1 lost seats A and C empty,
 * the relaunch wave staged A/C whole while B/D rode wave 1).
 *
 * The four lessons on the shared world W (world V of ch.4 — C = 200 +
 * 0.75(Y−T), T = 200, I = 550 − 25r, G = 300, IS 3600 − 100r — plus ONE new
 * number, the nominal money M = 1000, so P = 1 reproduces the ch.4 cross
 * (8, 2800)): 5.1 'AD Assembled' (macro5A — 87/87, 7,511 words, the AD
 * hyperbola Y = 1800 + 1000/P chained from IS-LM, the Keynes-effect ladder
 * 250 = 4 × 62.5, the shift registers fiscal +200 / monetary +250, 4 body +
 * 3 solution figures, the 15-exercise census 2/3/3/3/2/2, key [2,4,1,3,0]);
 * 5.2 'The AS Register' (macro5B — 97/97, 6,453 words, the three-regime
 * overlay with the SRAS P = 1 + (Y−2800)/1600, the classical vertical at
 * Y_FE = 3050 crossing AD at (3050, 0.8), the 250 gap, the neutrality
 * arithmetic P_FE = M/1250, key [3,1,4,2,0]); 5.3 'The Phillips Arithmetic'
 * (macro5C — 111/111, 8,064 words, SRPC₀ π = 16 − 2u with the NAIRU 5, the
 * expectations and shock shifts, the adaptive ladder, the LRPC vertical,
 * key [4,2,0,3,1]); 5.4 'The Sacrifice Ratio' (macro5D — 79/79, 6,309 words,
 * SR = 1/β = 0.5, cold turkey vs gradualism, the credibility dividend, the
 * Volcker register honestly labelled, key [1,0,3,4,2]).
 *
 * THE PIN REGISTER: docs/research/macro-ch05-wip/pin_check_macro5.py
 * (ALL GREEN before any prose, RUN 59) pins every number the chapter
 * prints and the four quiz keys as pairwise distinct against the 22
 * shipped macro keys and the donor census. Engine law held: verify-first,
 * all four engines green before assembly. The assembler keeps each seat's
 * prefixed helpers (macro5A..macro5D); the shipped lesson objects are
 * byte-pass-through from the parts.
 */


/**
 * part-macro5A.ts — part file for MACROECONOMICS lesson 5.1
 * "AD Assembled" (RUN 59 wave 1 RELAUNCH, seat A of the four-seat
 * chapter-5 swarm).
 *
 * The lesson: chapter 4 built two machines that shared one dial — the
 * interest rate r. This lesson thaws the price level P and asks what the
 * JOINT equilibrium does. World W adds ONE new number to world V: nominal
 * money M = 1000 (so at P = 1 the real balance M/P = 1000 — the ch.4 cross
 * (8, 2800) IS world W's P = 1 point). The LM curve now moves with P
 * (Y = 2000/P + 100r); chaining the IS solve r = (3600 − Y)/100 through it
 * gives Y − 1800 = 1000/P — the aggregate demand curve AD: Y = 1800 + 1000/P,
 * a hyperbola with asymptote 1800. Companion reads: r = 18 − 10/P on the
 * chain and the inverse read P = 1000/(Y − 1800). The AD table
 * P = 0.625/0.8/1/1.25/2 → Y = 3400/3050/2800/2600/2300 with
 * r = 2/5.5/8/10/13. The Keynes-effect chain at P 1 → 0.8: M/P 1000 → 1250,
 * r 8 → 5.5, I 350 → 412.5, ΔI = +62.5, ΔY = 4 × 62.5 = 250 = 3050 − 2800.
 * Shift registers: fiscal ΔG = +100 (IS → 4000 − 100r) gives
 * AD′: Y = 2000 + 1000/P — +200 at EVERY P (promise 400, haircut 200 — the
 * ch.4 triplet carry, crowding out); monetary ΔM = +250 gives
 * AD″: Y = 1800 + 1250/P — +250 at P = 1 (+312.5 at P = 0.8) with
 * dY/dM = 1 at P = 1. Lesson 5.2 meets the supply side.
 *
 * ELI5 law holds: tiny sentences, home-first analogies (the lemonade stand,
 * the money jar, the shared bicycle dial), name-and-gloss at first use,
 * warm coach voice, and "In five-year-old words:" inside every definition
 * callout. Palette = the COMMON_SPEC vivid warm table only (no blue/indigo,
 * no retired hexes); helpers prefixed macro5A so sibling seats cannot
 * collide. Every pinned number is recomputed in v-macro5A.ts.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro5A = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5AFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5A SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2, fonts       */
/* >= 10.5)                                                            */
/* ------------------------------------------------------------------ */
const macro5AR = (v: number): number => Math.round(v * 10) / 10

const macro5ASvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${macro5AR(w)} ${macro5AR(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5AFONT}">${body}</svg>`

const macro5ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${macro5AR(x)}" y="${macro5AR(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${macro5AR(x1)}" y1="${macro5AR(y1)}" x2="${macro5AR(x2)}" y2="${macro5AR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5APoly = (points: string, color: string, w = 2.8, dash = ''): string =>
  `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5ADot = (x: number, y: number, color: string = macro5A.ink, r = 3.8): string =>
  `<circle cx="${macro5AR(x)}" cy="${macro5AR(y)}" r="${r}" fill="${color}"/>`

const macro5ARect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${macro5AR(x)}" y="${macro5AR(y)}" width="${macro5AR(w)}" height="${macro5AR(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5A.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${macro5AR(x2)},${macro5AR(y2)} ${macro5AR(hx + px)},${macro5AR(hy + py)} ${macro5AR(hx - px)},${macro5AR(hy - py)}`
  return `<line x1="${macro5AR(x1)}" y1="${macro5AR(y1)}" x2="${macro5AR(hx)}" y2="${macro5AR(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5APill = (x: number, y: number, label: string, color: string = macro5A.teal, size = 10.5, fill: string = macro5A.white): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${macro5AR(x)}" y="${macro5AR(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${macro5AR(x + w / 2)}" y="${macro5AR(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* ------------------------------------------------------------------ */
/* coordinate maps                                                     */
/* body (Y, P) plane: Y in [1600, 3500], P in [0.5, 2.25]              */
/* chained (Y, r) plane: Y in [1000, 4000], r in [0, 18]               */
/* ------------------------------------------------------------------ */
const macro5AX = (Y: number): number => 80 + 0.2894737 * (Y - 1600)
const macro5AY = (P: number): number => 360 - 145 * (P - 0.5)
const macro5ACX = (Y: number): number => 80 + 0.18 * (Y - 1000)
const macro5ACY = (r: number): number => 360 - 16 * r

/* ------------------------------------------------------------------ */
/* BODY FIGURES (filled in stage 10 — shells hold minimal valid svg)   */
/* ------------------------------------------------------------------ */
const macro5AFig1 = (): string => {
  const p: string[] = []
  p.push(macro5ARect(8, 8, 664, 414, macro5A.white, macro5A.structure, 1.4, 10))
  p.push(macro5ATxt(340, 30, 'the AD curve of world W — Y = 1800 + 1000/P, five pinned points', 13, macro5A.ink, 'middle', '700'))
  for (const Y of [2300, 2600, 2800, 3050, 3400]) {
    p.push(macro5ALine(macro5AX(Y), 45, macro5AX(Y), 360, macro5A.grid, 1.3, '2 5'))
    p.push(macro5ATxt(macro5AX(Y), 376, String(Y), 10.5, macro5A.tealInk))
  }
  for (const P of [0.5, 1, 1.5, 2]) {
    p.push(macro5ATxt(68, macro5AY(P) + 4, String(P), 10.5, macro5A.tealInk, 'end'))
    p.push(macro5ALine(75, macro5AY(P), 80, macro5AY(P), macro5A.ink, 1.4))
  }
  p.push(macro5ATxt(46, 364, '0.5', 10.5, macro5A.tealInk, 'end'))
  p.push(macro5ALine(80, 45, 80, 360, macro5A.ink, 2))
  p.push(macro5ALine(80, 360, 630, 360, macro5A.ink, 2))
  p.push(macro5ATxt(88, 58, 'price level P', 11.5, macro5A.ink, 'start', '700'))
  p.push(macro5ATxt(95, 413, 'income Y', 11.5, macro5A.ink, 'start', '700'))
  // the asymptote wall at Y = 1800
  p.push(macro5ALine(macro5AX(1800), 45, macro5AX(1800), 360, macro5A.warn, 2, '6 5'))
  p.push(macro5ATxt(macro5AX(1800) + 8, 90, 'asymptote 1800 —', 10.5, macro5A.warn, 'start', '700'))
  p.push(macro5ATxt(macro5AX(1800) + 8, 104, 'never touched', 10.5, macro5A.warn, 'start', '700'))
  // the hyperbola, P in [0.6, 2.25]
  const pts: string[] = []
  for (let P = 0.6; P <= 2.2501; P += 0.05) pts.push(`${macro5AR(macro5AX(1800 + 1000 / P))},${macro5AR(macro5AY(P))}`)
  p.push(macro5APoly(pts.join(' '), macro5A.accent, 2.8))
  // the five pinned points
  const table: Array<[number, number]> = [[3400, 0.625], [3050, 0.8], [2800, 1], [2600, 1.25], [2300, 2]]
  for (const [Y, P] of table) p.push(macro5ADot(macro5AX(Y), macro5AY(P), macro5A.accent, 4.2))
  p.push(macro5ATxt(macro5AX(3400), macro5AY(0.625) - 28, '(3400, 0.625)', 10.5, macro5A.tealInk))
  p.push(macro5ATxt(macro5AX(3050), macro5AY(0.8) - 26, '(3050, 0.8)', 10.5, macro5A.tealInk))
  p.push(macro5ATxt(macro5AX(2600), macro5AY(1.25) - 46, '(2600, 1.25)', 10.5, macro5A.tealInk))
  p.push(macro5ATxt(macro5AX(2300) + 10, macro5AY(2) - 10, '(2300, 2)', 10.5, macro5A.tealInk, 'start'))
  // the P = 1 anchor pill + leader
  p.push(macro5APill(150, 252, 'P = 1: the ch.4 cross (8, 2800)', macro5A.teal, 10.5))
  p.push(macro5ALine(352, 262, macro5AX(2800) - 5, macro5AY(1) - 4, macro5A.tealInk, 1.2, '3 3'))
  p.push(macro5ATxt(628, 395, 'P down → Y up along AD', 10.5, macro5A.tealInk, 'end', '700'))
  return macro5ASvg(680, 430, 'The AD curve of world W: the hyperbola Y = 1800 + 1000/P leaning on its dashed asymptote wall at 1800, with the five pinned points (3400, 0.625), (3050, 0.8), (2800, 1), (2600, 1.25) and (2300, 2); the P = 1 point is tagged as chapter 4\u2019s cross', p.join(''))
}

const macro5AFig2 = (): string => {
  const p: string[] = []
  p.push(macro5ARect(8, 8, 664, 414, macro5A.white, macro5A.structure, 1.4, 10))
  p.push(macro5ATxt(340, 30, 'the chaining construction — two LM positions cross one IS line', 13, macro5A.ink, 'middle', '700'))
  for (const Y of [2000, 2300, 2800, 3200, 3600]) {
    p.push(macro5ALine(macro5ACX(Y), 100, macro5ACX(Y), 360, macro5A.grid, 1.3, '2 5'))
    p.push(macro5ATxt(macro5ACX(Y), 376, String(Y), 10.5, macro5A.tealInk))
  }
  for (const r of [0, 4, 8, 12, 16]) {
    p.push(macro5ATxt(68, macro5ACY(r) + 4, String(r), 10.5, macro5A.tealInk, 'end'))
    p.push(macro5ALine(75, macro5ACY(r), 80, macro5ACY(r), macro5A.ink, 1.4))
  }
  p.push(macro5ALine(80, 45, 80, 360, macro5A.ink, 2))
  p.push(macro5ALine(80, 360, 620, 360, macro5A.ink, 2))
  p.push(macro5ATxt(88, 58, 'interest rate r (%)', 11.5, macro5A.ink, 'start', '700'))
  p.push(macro5ATxt(95, 413, 'income Y', 11.5, macro5A.ink, 'start', '700'))
  // legend — re-seated to the top-right corner, clear of the axis title
  // (bbox 88..206 x 47..61) and of the three solid lines' top ends at y 104
  p.push(macro5ARect(400, 40, 230, 56, macro5A.white, macro5A.structure, 1.2, 6, 0.92))
  p.push(macro5ALine(410, 50, 434, 50, macro5A.accent, 2.6))
  p.push(macro5ATxt(440, 54, 'IS: Y = 3600 − 100r', 10.5, macro5A.ink, 'start', '600'))
  p.push(macro5ALine(410, 66, 434, 66, macro5A.teal, 2.4))
  p.push(macro5ATxt(440, 70, 'LM at P = 1: Y = 2000 + 100r', 10.5, macro5A.ink, 'start', '600'))
  p.push(macro5ALine(410, 82, 434, 82, macro5A.conn, 2.4))
  p.push(macro5ATxt(440, 86, 'LM at P = 2: Y = 1000 + 100r', 10.5, macro5A.ink, 'start', '600'))
  // the three lines
  p.push(macro5ALine(macro5ACX(3600), macro5ACY(0), macro5ACX(2000), macro5ACY(16), macro5A.accent, 2.6))
  p.push(macro5ALine(macro5ACX(2000), macro5ACY(0), macro5ACX(3600), macro5ACY(16), macro5A.teal, 2.4))
  p.push(macro5ALine(macro5ACX(1000), macro5ACY(0), macro5ACX(2600), macro5ACY(16), macro5A.conn, 2.4))
  // crossing E1 (8, 2800)
  p.push(macro5ALine(macro5ACX(2800), macro5ACY(8), macro5ACX(2800), 360, macro5A.tealInk, 1.2, '4 4'))
  p.push(macro5ALine(80, macro5ACY(8), macro5ACX(2800), macro5ACY(8), macro5A.tealInk, 1.2, '4 4'))
  p.push(macro5ADot(macro5ACX(2800), macro5ACY(8), macro5A.accent, 4.6))
  p.push(macro5ATxt(macro5ACX(2800), 392, 'E1: (8, 2800) → AD point at P = 1', 10.5, macro5A.accent, 'middle', '700'))
  // crossing E2 (13, 2300)
  p.push(macro5ALine(macro5ACX(2300), macro5ACY(13), macro5ACX(2300), 360, macro5A.conn, 1.2, '4 4'))
  p.push(macro5ALine(80, macro5ACY(13), macro5ACX(2300), macro5ACY(13), macro5A.conn, 1.2, '4 4'))
  p.push(macro5ADot(macro5ACX(2300), macro5ACY(13), macro5A.conn, 4.6))
  p.push(macro5ATxt(macro5ACX(2300) - 10, 410, 'E2: (13, 2300) → AD at P = 2', 10.5, macro5A.conn, 'middle', '700'))
  // sweep note
  p.push(macro5ATxt(500, 250, 'P up: the crossing', 10.5, macro5A.tealInk, 'start', '700'))
  p.push(macro5ATxt(500, 264, 'slides down IS;', 10.5, macro5A.tealInk, 'start', '700'))
  p.push(macro5ATxt(500, 278, 'P down: up-left', 10.5, macro5A.tealInk, 'start', '700'))
  return macro5ASvg(680, 430, 'The chaining construction: the IS line Y = 3600 − 100r crossed by the LM curve at price level 1 (Y = 2000 + 100r) at the point (8, 2800) and by the LM at price level 2 (Y = 1000 + 100r) at (13, 2300); the two crossings become two points of the AD curve', p.join(''))
}

const macro5AFig3 = (): string => {
  const p: string[] = []
  p.push(macro5ARect(8, 8, 664, 414, macro5A.white, macro5A.structure, 1.4, 10))
  p.push(macro5ATxt(340, 30, 'the fiscal shift register — ΔG = +100 moves AD to AD′: Y = 2000 + 1000/P', 13, macro5A.ink, 'middle', '700'))
  for (const Y of [2300, 2600, 2800, 3050, 3400]) {
    p.push(macro5ALine(macro5AX(Y), 45, macro5AX(Y), 360, macro5A.grid, 1.3, '2 5'))
    p.push(macro5ATxt(macro5AX(Y), 376, String(Y), 10.5, macro5A.tealInk))
  }
  for (const P of [0.5, 1, 1.5, 2]) {
    p.push(macro5ATxt(68, macro5AY(P) + 4, String(P), 10.5, macro5A.tealInk, 'end'))
    p.push(macro5ALine(75, macro5AY(P), 80, macro5AY(P), macro5A.ink, 1.4))
  }
  p.push(macro5ALine(80, 45, 80, 360, macro5A.ink, 2))
  p.push(macro5ALine(80, 360, 630, 360, macro5A.ink, 2))
  p.push(macro5ATxt(88, 58, 'price level P', 11.5, macro5A.ink, 'start', '700'))
  p.push(macro5ATxt(95, 413, 'income Y', 11.5, macro5A.ink, 'start', '700'))
  // the two asymptote walls: 1800 (old) and 2000 (fiscal)
  p.push(macro5ALine(macro5AX(1800), 45, macro5AX(1800), 360, macro5A.tealInk, 1.6, '6 5'))
  p.push(macro5ATxt(macro5AX(1800), 388, '1800', 10.5, macro5A.tealInk, 'middle', '700'))
  p.push(macro5ALine(macro5AX(2000), 45, macro5AX(2000), 360, macro5A.accent, 1.6, '6 5'))
  p.push(macro5ATxt(macro5AX(2000), 388, '2000', 10.5, macro5A.accent, 'middle', '700'))
  // the two hyperbolas
  const ad: string[] = []
  const adF: string[] = []
  for (let P = 0.62; P <= 2.2501; P += 0.05) ad.push(`${macro5AR(macro5AX(1800 + 1000 / P))},${macro5AR(macro5AY(P))}`)
  for (let P = 0.68; P <= 2.2501; P += 0.05) adF.push(`${macro5AR(macro5AX(2000 + 1000 / P))},${macro5AR(macro5AY(P))}`)
  p.push(macro5APoly(ad.join(' '), macro5A.teal, 2.6))
  p.push(macro5APoly(adF.join(' '), macro5A.accent, 2.8))
  // legend + anatomy notes
  p.push(macro5ARect(430, 50, 240, 122, macro5A.white, macro5A.structure, 1.2, 6, 0.94))
  p.push(macro5ALine(440, 68, 464, 68, macro5A.teal, 2.4))
  p.push(macro5ATxt(470, 72, 'AD: Y = 1800 + 1000/P', 10.5, macro5A.ink, 'start', '600'))
  p.push(macro5ALine(440, 88, 464, 88, macro5A.accent, 2.6))
  p.push(macro5ATxt(470, 92, 'AD′: Y = 2000 + 1000/P', 10.5, macro5A.ink, 'start', '600'))
  p.push(macro5ATxt(470, 114, 'promise 400 = 4 × ΔG', 10.5, macro5A.conn, 'start', '700'))
  p.push(macro5ATxt(470, 132, 'haircut 200 (r 8 → 10, I −50)', 10.5, macro5A.warn, 'start', '700'))
  p.push(macro5ATxt(470, 150, 'actual: +200 at EVERY P', 10.5, macro5A.accent, 'start', '700'))
  p.push(macro5ATxt(470, 166, 'asymptote moves 1800 → 2000', 10.5, macro5A.tealInk, 'start', '700'))
  // three +200 arrows with dots
  const rows: Array<[number, number]> = [[2, 2300], [1, 2800], [0.8, 3050]]
  for (const [P, Y] of rows) {
    p.push(macro5ADot(macro5AX(Y), macro5AY(P), macro5A.teal, 3.6))
    p.push(macro5AArrow(macro5AX(Y) + 6, macro5AY(P), macro5AX(Y + 200) - 6, macro5AY(P), macro5A.conn, 2.4))
    p.push(macro5ADot(macro5AX(Y + 200), macro5AY(P), macro5A.accent, 3.6))
    p.push(macro5ATxt(macro5AX(Y + 200) + 8, macro5AY(P) - 4, '+200', 11, macro5A.conn, 'start', '700'))
  }
  p.push(macro5ATxt(628, 395, 'same gap at every price', 10.5, macro5A.tealInk, 'end', '700'))
  return macro5ASvg(680, 430, 'The fiscal shift register: the AD hyperbola Y = 1800 + 1000/P and the shifted AD prime Y = 2000 + 1000/P, with +200 arrows at P = 2, 1 and 0.8, the asymptote walls at 1800 and 2000, and the promise-haircut-actual anatomy in the legend', p.join(''))
}

const macro5AFig4 = (): string => {
  const p: string[] = []
  p.push(macro5ARect(8, 8, 664, 414, macro5A.white, macro5A.structure, 1.4, 10))
  p.push(macro5ATxt(340, 30, 'the monetary shift register — ΔM = +250 moves AD to AD″: Y = 1800 + 1250/P', 13, macro5A.ink, 'middle', '700'))
  for (const Y of [2300, 2600, 2800, 3050, 3400]) {
    p.push(macro5ALine(macro5AX(Y), 45, macro5AX(Y), 360, macro5A.grid, 1.3, '2 5'))
    p.push(macro5ATxt(macro5AX(Y), 376, String(Y), 10.5, macro5A.tealInk))
  }
  for (const P of [0.5, 1, 1.5, 2]) {
    p.push(macro5ATxt(68, macro5AY(P) + 4, String(P), 10.5, macro5A.tealInk, 'end'))
    p.push(macro5ALine(75, macro5AY(P), 80, macro5AY(P), macro5A.ink, 1.4))
  }
  p.push(macro5ALine(80, 45, 80, 360, macro5A.ink, 2))
  p.push(macro5ALine(80, 360, 630, 360, macro5A.ink, 2))
  p.push(macro5ATxt(88, 58, 'price level P', 11.5, macro5A.ink, 'start', '700'))
  p.push(macro5ATxt(95, 413, 'income Y', 11.5, macro5A.ink, 'start', '700'))
  // the shared asymptote wall
  p.push(macro5ALine(macro5AX(1800), 45, macro5AX(1800), 360, macro5A.tealInk, 1.6, '6 5'))
  p.push(macro5ATxt(macro5AX(1800), 388, '1800 — shared', 10.5, macro5A.tealInk, 'middle', '700'))
  // the two hyperbolas (AD″ sampled from 0.75 to stay in frame)
  const ad: string[] = []
  const adM: string[] = []
  for (let P = 0.6; P <= 2.2501; P += 0.05) ad.push(`${macro5AR(macro5AX(1800 + 1000 / P))},${macro5AR(macro5AY(P))}`)
  for (let P = 0.75; P <= 2.2501; P += 0.05) adM.push(`${macro5AR(macro5AX(1800 + 1250 / P))},${macro5AR(macro5AY(P))}`)
  p.push(macro5APoly(ad.join(' '), macro5A.teal, 2.6))
  p.push(macro5APoly(adM.join(' '), macro5A.accent, 2.8))
  // legend + anatomy notes
  p.push(macro5ARect(430, 50, 240, 122, macro5A.white, macro5A.structure, 1.2, 6, 0.94))
  p.push(macro5ALine(440, 68, 464, 68, macro5A.teal, 2.4))
  p.push(macro5ATxt(470, 72, 'AD: Y = 1800 + 1000/P', 10.5, macro5A.ink, 'start', '600'))
  p.push(macro5ALine(440, 88, 464, 88, macro5A.accent, 2.6))
  p.push(macro5ATxt(470, 92, 'AD″: Y = 1800 + 1250/P', 10.5, macro5A.ink, 'start', '600'))
  p.push(macro5ATxt(470, 114, 'shift = ΔM/P — grows as P falls', 10.5, macro5A.conn, 'start', '700'))
  p.push(macro5ATxt(470, 132, 'no haircut: dial 8 → 5.5 at P = 1', 10.5, macro5A.warn, 'start', '700'))
  p.push(macro5ATxt(470, 150, 'dY/dM = 1 at P = 1', 10.5, macro5A.accent, 'start', '700'))
  p.push(macro5ATxt(470, 166, 'same asymptote 1800', 10.5, macro5A.tealInk, 'start', '700'))
  // three arrows with dots: P = 2 (+125), P = 1 (+250), P = 0.8 (+312.5)
  const rows: Array<[number, number, number, string]> = [[2, 2300, 2425, '+125'], [1, 2800, 3050, '+250 = ΔM'], [0.8, 3050, 3362.5, '+312.5']]
  for (const [P, Y0, Y1, tag] of rows) {
    p.push(macro5ADot(macro5AX(Y0), macro5AY(P), macro5A.teal, 3.6))
    p.push(macro5AArrow(macro5AX(Y0) + 6, macro5AY(P), macro5AX(Y1) - 6, macro5AY(P), macro5A.conn, 2.4))
    p.push(macro5ADot(macro5AX(Y1), macro5AY(P), macro5A.accent, 3.6))
    p.push(macro5ATxt(macro5AX(Y1) + 8, macro5AY(P) - 4, tag, 11, macro5A.conn, 'start', '700'))
  }
  return macro5ASvg(680, 430, 'The monetary shift register: the AD hyperbola Y = 1800 + 1000/P and the shifted AD double-prime Y = 1800 + 1250/P sharing the asymptote 1800, with arrows +125 at P = 2, +250 = ΔM at P = 1 and +312.5 at P = 0.8, and the no-haircut anatomy in the legend', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (filled in stage 10 — shells hold minimal svg)     */
/* ------------------------------------------------------------------ */
const macro5ASF1 = (): string => {
  const p: string[] = []
  p.push(macro5ARect(6, 6, 328, 218, macro5A.white, macro5A.structure, 1.4, 8))
  p.push(macro5ATxt(170, 24, 'the Keynes ladder: P 1 → 0.8', 12, macro5A.ink, 'middle', '700'))
  const rungs: Array<[string, string, string]> = [
    ['P falls 1 → 0.8', macro5A.tintA, macro5A.teal],
    ['M/P: 1000 → 1250', macro5A.tintB, macro5A.tealInk],
    ['r: 8 → 5.5', macro5A.tintA, macro5A.conn],
    ['I: 350 → 412.5 (+62.5)', macro5A.tintB, macro5A.accent],
    ['ΔY = 4 × 62.5 = 250', macro5A.tintA, macro5A.warn],
  ]
  rungs.forEach(([label, fill, stroke], i) => {
    const y = 36 + i * 31
    p.push(macro5ARect(40, y, 260, 24, fill, stroke, 1.8, 8))
    p.push(macro5ATxt(170, y + 16, label, 11, stroke, 'middle', '700'))
    if (i < rungs.length - 1) p.push(macro5AArrow(170, y + 24, 170, y + 31, macro5A.ink, 1.6))
  })
  p.push(macro5ATxt(170, 200, '2800 → 3050 — dead on the AD table', 10.5, macro5A.warn, 'middle', '700'))
  p.push(macro5ATxt(170, 216, 'every rung exact, nothing else moved', 10.5, macro5A.tealInk, 'middle', '600'))
  return macro5ASvg(340, 230, 'The Keynes-effect ladder for the price fall from 1 to 0.8: five stacked rungs — M/P 1000 to 1250, r 8 to 5.5, I 350 to 412.5, the multiplier 4 stretching 62.5 to 250 — landing income 2800 to 3050', p.join(''))
}

const macro5ASF2 = (): string => {
  const p: string[] = []
  const Xm = (Y: number): number => 45 + 0.125 * (Y - 2200)
  const Pv = (P: number): number => 195 - 70 * (P - 0.5)
  p.push(macro5ARect(6, 6, 328, 218, macro5A.white, macro5A.structure, 1.4, 8))
  p.push(macro5ATxt(170, 24, 'the inverse read: P = 1000/(Y − 1800)', 11, macro5A.ink, 'middle', '700'))
  p.push(macro5ALine(45, 40, 45, 195, macro5A.ink, 2))
  p.push(macro5ALine(45, 195, 215, 195, macro5A.ink, 2))
  for (const P of [0.5, 1, 1.5, 2]) {
    p.push(macro5ATxt(40, Pv(P) + 4, String(P), 10.5, macro5A.tealInk, 'end'))
    p.push(macro5ALine(41, Pv(P), 45, Pv(P), macro5A.ink, 1.4))
  }
  p.push(macro5ATxt(52, 50, 'price P', 10.5, macro5A.ink, 'start', '700'))
  p.push(macro5ATxt(212, 208, 'income Y', 10.5, macro5A.ink, 'end', '700'))
  const pts: string[] = []
  for (let P = 0.7; P <= 2.2001; P += 0.05) pts.push(`${macro5AR(Xm(1800 + 1000 / P))},${macro5AR(Pv(P))}`)
  p.push(macro5APoly(pts.join(' '), macro5A.accent, 2.4))
  // the read at Y = 2600
  p.push(macro5ALine(Xm(2600), Pv(1.25), Xm(2600), 195, macro5A.tealInk, 1.2, '4 3'))
  p.push(macro5ALine(45, Pv(1.25), Xm(2600), Pv(1.25), macro5A.tealInk, 1.2, '4 3'))
  p.push(macro5ADot(Xm(2600), Pv(1.25), macro5A.accent, 4.2))
  p.push(macro5ATxt(Xm(2600), 209, '2600', 10.5, macro5A.accent, 'middle', '700'))
  p.push(macro5ATxt(38, Pv(1.25) + 4, '1.25', 10.5, macro5A.accent, 'end', '700'))
  p.push(macro5ATxt(120, 58, 'Y = 2600 → P = 1.25', 10.5, macro5A.warn, 'start', '700'))
  p.push(macro5ATxt(120, 74, 'asymptote subtracted first', 10.5, macro5A.tealInk, 'start', '600'))
  return macro5ASvg(340, 230, 'The inverse read of the AD curve: from income 2600, dashed guides drop to the curve and land on the price level 1.25 — the AD table read backwards', p.join(''))
}

const macro5ASF3 = (): string => {
  const p: string[] = []
  p.push(macro5ARect(6, 6, 328, 218, macro5A.white, macro5A.structure, 1.4, 8))
  p.push(macro5ATxt(170, 24, 'shift anatomy at P = 1: promise vs actual', 12, macro5A.ink, 'middle', '700'))
  p.push(macro5ATxt(170, 42, '400 − 200 haircut = 200', 10.5, macro5A.warn, 'middle', '700'))
  p.push(macro5ALine(30, 190, 310, 190, macro5A.ink, 1.6))
  // bar 1: fiscal actual +200
  p.push(macro5ARect(55, 124, 56, 66, macro5A.accent, '', 0, 4))
  p.push(macro5ATxt(83, 116, '+200', 11, macro5A.accent, 'middle', '700'))
  p.push(macro5ATxt(83, 206, 'fiscal actual', 10.5, macro5A.ink, 'middle', '600'))
  p.push(macro5ATxt(83, 219, 'ΔG = +100', 10.5, macro5A.tealInk, 'middle', '600'))
  // bar 2: monetary +250
  p.push(macro5ARect(145, 107.5, 56, 82.5, macro5A.teal, '', 0, 4))
  p.push(macro5ATxt(173, 99, '+250', 11, macro5A.teal, 'middle', '700'))
  p.push(macro5ATxt(173, 206, 'monetary', 10.5, macro5A.ink, 'middle', '600'))
  p.push(macro5ATxt(173, 219, 'ΔM = +250', 10.5, macro5A.tealInk, 'middle', '600'))
  // bar 3: promise +400 (outlined)
  p.push(macro5ARect(235, 58, 56, 132, macro5A.tintA, macro5A.warn, 2, 4))
  p.push(macro5ATxt(263, 50, '+400', 11, macro5A.warn, 'middle', '700'))
  p.push(macro5ATxt(263, 206, 'fiscal promise', 10.5, macro5A.ink, 'middle', '600'))
  p.push(macro5ATxt(263, 219, 'haircut 200', 10.5, macro5A.warn, 'middle', '600'))
  return macro5ASvg(340, 230, 'The shift-comparison bars at price level 1: fiscal actual shift 200, monetary shift 250, and the fiscal promise 400 outlined — the promise minus the 200 crowding-out haircut equals the 200 actual', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro5B.ts — part file for MACROECONOMICS lesson 5.2
 * "The AS Register" (RUN 59 wave 1, seat B of the four-seat chapter swarm).
 *
 * The lesson: the supply side of AD-AS — the second blade of the scissors.
 * Three supply stories live in ONE economy (world W, chained from ch.4's
 * world V by nominal money M = 1000): the Keynesian horizontal floor at
 * P = 1 (slack economy, output expands at a fixed price), the classical
 * vertical at Y_FE = 3050 (full employment, no long-run output gift), and
 * the modern expectations-graded SRAS P = 1 + (Y − 2800)/1600 with slope
 * dP/dY = 1/1600 = 0.000625 (sticky input prices and wage contracts build
 * the wedge). SRAS table Y = 2000/2400/2800/3200/3600 → P = 0.5/0.75/1.0/
 * 1.25/1.5. The short-run equilibrium: AD × SRAS at (2800, 1) — the SAME
 * point the Keynesian floor gives; the classical vertical crosses AD at
 * (3050, 0.8); the recessionary gap 3050 − 2800 = 250; the classical
 * closure slide (2800, 1) → (3050, 0.8) along AD with P falling 20%; the
 * expectations shift Pᵉ 1 → 1.25 lifting SRAS +0.25 at every Y; and the
 * two-regime honesty of one ΔM = +250: the Keynesian receipt (Y 2800 →
 * 3050 at the fixed floor, ΔP = 0, via the ladder M/P 1000 → 1250, r 8 →
 * 5.5, I 350 → 412.5, ΔY = 4 × 62.5 = 250) versus the classical receipt
 * (P_FE 0.8 → 1.0 via P_FE = M/(Y_FE − 1800) = M/1250, Y fixed) — the
 * classical neutrality theorem exact: M +25% → P_FE +25%, Y_FE unchanged.
 *
 * Pinned numbers (recomputed in v-macro5B.ts): AD Y = 1800 + 1000/P with
 * table 3400/3050/2800/2600/2300 at P = 0.625/0.8/1/1.25/2 and r = 18 − 10/P
 * giving 2/5.5/8/10/13; at (2800, 1): M/P = 1000, r = 8, I = 350, C = 2150;
 * SRAS five rows as above, slope 1/1600 = 0.000625, rung rhythm +400 Y →
 * +0.25 P; crossings (2800, 1) short-run (twice: SRAS and the floor) and
 * (3050, 0.8) long-run; gap 250; closure slide P 1 → 0.8 = −20%; expectations
 * lift +0.25 (SRAS₁: P = 1.25 + (Y − 2800)/1600); Keynesian receipt +250 at
 * ΔP = 0; classical receipt 0.8 → 1.0 (+25%) with the identity 1250/1000 =
 * 1.0/0.8 = 1.25; AD shift at fixed P: +312.5 at P = 0.8.
 * Palette = the COMMON_SPEC vivid warm table only (no blue/indigo, no
 * retired hexes); helpers prefixed macro5B so sibling seats cannot collide.
 * ELI5 law holds: tiny sentences, home-first analogies, name-and-gloss at
 * first use, "In five-year-old words:" inside every definition callout.
 */

/* ------------------------------------------------------------------ */
/* vivid palette (COMMON_SPEC warm-hue table — no blue/indigo)         */
/* ------------------------------------------------------------------ */
const macro5B = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5B SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2, fonts       */
/* >= 10.5)                                                            */
/* ------------------------------------------------------------------ */
const macro5BRound = (v: number): number => Math.round(v * 10) / 10

const macro5BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${macro5BRound(w)} ${macro5BRound(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5BFONT}">${body}</svg>`

const macro5BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${macro5BRound(x)}" y="${macro5BRound(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${macro5BRound(x1)}" y1="${macro5BRound(y1)}" x2="${macro5BRound(x2)}" y2="${macro5BRound(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5BPoly = (points: string, color: string, w = 2.6, dash = ''): string =>
  `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5BDot = (x: number, y: number, color: string = macro5B.ink, r = 3.4): string =>
  `<circle cx="${macro5BRound(x)}" cy="${macro5BRound(y)}" r="${r}" fill="${color}"/>`

const macro5BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${macro5BRound(x)}" y="${macro5BRound(y)}" width="${macro5BRound(w)}" height="${macro5BRound(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5B.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${macro5BRound(x2)},${macro5BRound(y2)} ${macro5BRound(hx + px)},${macro5BRound(hy + py)} ${macro5BRound(hx - px)},${macro5BRound(hy - py)}`
  return `<line x1="${macro5BRound(x1)}" y1="${macro5BRound(y1)}" x2="${macro5BRound(hx)}" y2="${macro5BRound(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5BPill = (x: number, y: number, label: string, color: string = macro5B.teal, size = 11, fill: string = macro5B.white): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${macro5BRound(x)}" y="${macro5BRound(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${macro5BRound(x + w / 2)}" y="${macro5BRound(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro5BBadge = (cx: number, cy: number, digit: string, color: string = macro5B.mid): string =>
  `<circle cx="${macro5BRound(cx)}" cy="${macro5BRound(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${macro5BRound(cx)}" y="${macro5BRound(cy + 3.9)}" font-size="11" fill="#166534" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the three-regime AS overlay on the AD hyperbola                */
const macro5BFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + (Y - 1500) * 0.21   // Y 1500..4000 → 70..595
  const Yv = (P: number): number => 345 - 150 * P           // P 0..2 → 345..45
  p.push(macro5BRect(8, 8, 664, 414, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'three supply regimes over the AD curve — the second blade of the scissors', 13, macro5B.ink, 'middle', '700'))
  for (const P of [0.5, 1.0, 1.5]) {
    p.push(macro5BLine(70, Yv(P), 630, Yv(P), macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(60, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end'))
  }
  p.push(macro5BTxt(60, Yv(0) + 4, '0', 10.5, macro5B.tealInk, 'end'))
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro5BLine(X(Y), 45, X(Y), 345, macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(X(Y), 361, String(Y), 10.5, macro5B.tealInk))
  }
  p.push(macro5BLine(70, 45, 70, 345, macro5B.ink, 2))
  p.push(macro5BLine(70, 345, 630, 345, macro5B.ink, 2))
  p.push(macro5BTxt(88, 58, 'price level P', 11.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 380, 'income Y', 11.5, macro5B.ink, 'end', '700'))
  // the AD hyperbola Y = 1800 + 1000/P, P in [0.5, 2]
  const adPts = [0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.25, 1.4, 1.6, 1.8, 2.0]
    .map((P) => `${macro5BRound(X(1800 + 1000 / P))},${macro5BRound(Yv(P))}`).join(' ')
  p.push(macro5BPoly(adPts, macro5B.accent, 2.8))
  p.push(macro5BTxt(100, 100, 'AD: Y = 1800 + 1000/P', 11, macro5B.accent, 'start', '700'))
  // the Keynesian floor
  p.push(macro5BLine(70, Yv(1), 511, Yv(1), macro5B.teal, 2.6))
  p.push(macro5BTxt(150, 188, 'Keynesian floor P = 1', 11, macro5B.tealInk, 'start', '700'))
  // the classical vertical
  p.push(macro5BLine(X(3050), 45, X(3050), 345, macro5B.warn, 2.8))
  p.push(macro5BTxt(404, 60, 'Classical vertical Y = 3050', 11, macro5B.warn, 'start', '700'))
  // the expectations-graded SRAS
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.8))
  p.push(macro5BTxt(560, 100, 'SRAS: P = 1 + (Y − 2800)/1600', 11, macro5B.structure, 'end', '700'))
  // the two pinned crossings
  p.push(macro5BDot(X(2800), Yv(1), macro5B.ink, 4.6))
  p.push(macro5BDot(X(3050), Yv(0.8), macro5B.ink, 4.6))
  p.push(macro5BPill(375, 172, 'E_SR (2800, 1)', macro5B.ink, 11, macro5B.tintA))
  p.push(macro5BPill(505, 280, 'E_LR (3050, 0.8)', macro5B.accent, 11, macro5B.tintB))
  p.push(macro5BLine(503, 281, 404, 232, macro5B.accent, 1.2))
  p.push(macro5BPill(110, 396, 'three supply stories, one economy — floor, wedge, vertical', macro5B.mid, 10.5, macro5B.tintA))
  return macro5BSvg(680, 430, 'Three supply regimes over the aggregate demand hyperbola: the Keynesian horizontal floor at price level 1, the upward expectations-graded short-run supply line through the point 2800 comma 1, and the classical vertical at full-employment income 3050 crossing demand at 3050 comma 0.8', p.join(''))
}

/* F2 — the SRAS table points + the slope 1/1600 anatomy               */
const macro5BFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + (Y - 1500) * 0.21
  const Yv = (P: number): number => 345 - 150 * P
  p.push(macro5BRect(8, 8, 664, 414, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'the expectations-graded SRAS — five pinned rows and the 1/1600 wedge', 13, macro5B.ink, 'middle', '700'))
  for (const P of [0.5, 0.75, 1.0, 1.25, 1.5]) {
    p.push(macro5BLine(70, Yv(P), 630, Yv(P), macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(60, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end'))
  }
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro5BLine(X(Y), 45, X(Y), 345, macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(X(Y), 361, String(Y), 10.5, macro5B.tealInk))
  }
  p.push(macro5BLine(70, 45, 70, 345, macro5B.ink, 2))
  p.push(macro5BLine(70, 345, 630, 345, macro5B.ink, 2))
  p.push(macro5BTxt(88, 58, 'price level P', 11.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 380, 'income Y', 11.5, macro5B.ink, 'end', '700'))
  // the SRAS line through the five rows
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.8))
  const rows: Array<[number, number]> = [[2000, 0.5], [2400, 0.75], [2800, 1.0], [3200, 1.25], [3600, 1.5]]
  for (const [Y, P] of rows) {
    p.push(macro5BDot(X(Y), Yv(P), macro5B.structure, 4.4))
    p.push(macro5BTxt(X(Y) - 10, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end', '700'))
  }
  // slope triangle: run 400 at fixed P, then rise 0.25
  p.push(macro5BLine(X(2400), Yv(0.75), X(2800), Yv(0.75), macro5B.conn, 2.2, '5 4'))
  p.push(macro5BLine(X(2800), Yv(0.75), X(2800), Yv(1.0), macro5B.conn, 2.2, '5 4'))
  p.push(macro5BTxt((X(2400) + X(2800)) / 2, Yv(0.75) + 15, 'run +400 Y', 10.5, macro5B.conn, 'middle', '700'))
  p.push(macro5BTxt(X(2800) + 34, (Yv(0.75) + Yv(1.0)) / 2 + 4, 'rise +0.25 P', 10.5, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(455, 246, 'slope = 0.25 / 400', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(455, 262, '= 1/1600 = 0.000625', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 148, 'Pᵉ = 1 at the anchor', 11, macro5B.structure, 'end', '700'))
  p.push(macro5BTxt(560, 105, 'top row: Y = 3600 → P = 1.5', 10.5, macro5B.ink, 'middle', '600'))
  p.push(macro5BBadge(X(2800) + 17, Yv(1) + 17, '1', macro5B.structure))
  p.push(macro5BBadge((X(2400) + X(2800)) / 2 - 20, Yv(0.75) + 30, '2', macro5B.conn))
  p.push(macro5BPill(120, 396, 'each +400 of Y lifts P by +0.25 — the sticky-price wedge, priced', macro5B.mid, 10.5, macro5B.tintA))
  return macro5BSvg(680, 430, 'The expectations-graded short-run supply line rising through five pinned rows from price 0.5 at income 2000 to price 1.5 at income 3600, with a slope triangle showing a run of 400 income and a rise of 0.25 in price, slope 1 over 1600', p.join(''))
}

/* F3 — the two equilibria + the 250 gap bar                           */
const macro5BFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + (Y - 1500) * 0.21
  const Yv = (P: number): number => 345 - 150 * P
  p.push(macro5BRect(8, 8, 664, 414, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'two equilibria, one gap — the short run sits 250 short of full employment', 13, macro5B.ink, 'middle', '700'))
  for (const P of [0.5, 0.8, 1.0]) {
    p.push(macro5BLine(70, Yv(P), 630, Yv(P), macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(60, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end'))
  }
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro5BLine(X(Y), 45, X(Y), 345, macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(X(Y), 361, String(Y), 10.5, macro5B.tealInk))
  }
  p.push(macro5BLine(70, 45, 70, 345, macro5B.ink, 2))
  p.push(macro5BLine(70, 345, 630, 345, macro5B.ink, 2))
  p.push(macro5BTxt(88, 58, 'price level P', 11.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 380, 'income Y', 11.5, macro5B.ink, 'end', '700'))
  // the three curves, floor de-emphasised
  const adPts = [0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.25, 1.4, 1.6, 1.8, 2.0]
    .map((P) => `${macro5BRound(X(1800 + 1000 / P))},${macro5BRound(Yv(P))}`).join(' ')
  p.push(macro5BPoly(adPts, macro5B.accent, 2.8))
  p.push(macro5BTxt(100, 100, 'AD', 11.5, macro5B.accent, 'start', '700'))
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.8))
  p.push(macro5BTxt(560, 100, 'SRAS', 11.5, macro5B.structure, 'end', '700'))
  p.push(macro5BLine(X(3050), 45, X(3050), 345, macro5B.warn, 2.8))
  p.push(macro5BTxt(404, 60, 'Classical vertical Y = 3050', 11, macro5B.warn, 'start', '700'))
  p.push(macro5BLine(70, Yv(1), 511, Yv(1), macro5B.teal, 2.2, '7 5'))
  p.push(macro5BTxt(150, 188, 'Keynesian floor P = 1', 10.5, macro5B.tealInk, 'start', '600'))
  // the two equilibria
  p.push(macro5BDot(X(2800), Yv(1), macro5B.ink, 4.6))
  p.push(macro5BDot(X(3050), Yv(0.8), macro5B.ink, 4.6))
  p.push(macro5BTxt(240, 212, 'E_SR: (2800, 1)', 11, macro5B.ink, 'middle', '700'))
  p.push(macro5BPill(505, 280, 'E_LR: (3050, 0.8)', macro5B.accent, 11, macro5B.tintB))
  p.push(macro5BLine(503, 281, 404, 232, macro5B.accent, 1.2))
  // the gap bar with guides
  p.push(macro5BLine(X(2800), Yv(1) + 6, X(2800), 300, macro5B.ink, 1.2, '3 4'))
  p.push(macro5BArrow(X(2800), 300, X(3050), 300, macro5B.conn, 2.4))
  p.push(macro5BArrow(X(3050), 300, X(2800), 300, macro5B.conn, 2.4))
  p.push(macro5BTxt(360, 320, 'gap = 250', 11.5, macro5B.conn, 'middle', '700'))
  p.push(macro5BTxt(250, 340, 'the recessionary gap: 3050 − 2800 = 250', 11, macro5B.ink, 'middle', '600'))
  // bottom caption bar — widened rect so the label sits fully inside
  p.push(macro5BRect(84, 396, 512, 20, macro5B.tintA, macro5B.mid, 1.6, 10))
  p.push(macro5BTxt(340, 409.8, 'same economy, two honest equilibria — the gap between them is 250 of output', 10.5, macro5B.mid, 'middle', '600'))
  return macro5BSvg(680, 430, 'Short-run and long-run equilibria on the aggregate demand curve: the short run at 2800 comma 1 where the upward supply line crosses, the long run at 3050 comma 0.8 where the classical vertical crosses, and a double arrow marking the recessionary gap of 250 between the two income levels', p.join(''))
}

/* F4 — the neutrality panel: classical only-P vs Keynesian only-Y     */
const macro5BFig4 = (): string => {
  const p: string[] = []
  p.push(macro5BRect(8, 8, 664, 394, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'one ΔM = +250, two honest receipts — neutrality is the long-run read', 13, macro5B.ink, 'middle', '700'))
  // panel A — the classical receipt: only P moves
  const XA = (Y: number): number => 40 + (Y - 2600) * 0.116
  const YA = (P: number): number => 290 - 170 * (P - 0.5)
  p.push(macro5BRect(20, 40, 310, 288, macro5B.white, macro5B.sep, 1.6, 8))
  p.push(macro5BTxt(175, 62, 'the classical receipt — only P moves', 11.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(40, 137, 40, 300, macro5B.ink, 2))
  p.push(macro5BLine(40, 300, 320, 300, macro5B.ink, 2))
  p.push(macro5BTxt(44, 150, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(316, 314, 'Y', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(XA(3050), 314, '3050', 10.5, macro5B.tealInk))
  const adA0 = [1.25, 1.0, 0.8, 0.7, 0.625].map((P) => `${macro5BRound(XA(1800 + 1000 / P))},${macro5BRound(YA(P))}`).join(' ')
  p.push(macro5BPoly(adA0, macro5B.accent, 2.6))
  const adA1 = [1.25, 1.0, 0.8, 0.7, 0.625].map((P) => `${macro5BRound(XA(1800 + 1250 / P))},${macro5BRound(YA(P))}`).join(' ')
  p.push(macro5BPoly(adA1, macro5B.teal, 2.6))
  p.push(macro5BLine(XA(3050), 137, XA(3050), 300, macro5B.warn, 2.8))
  p.push(macro5BTxt(250, 255, 'AD (M = 1000)', 10.5, macro5B.accent, 'middle', '700'))
  p.push(macro5BTxt(250, 150, 'AD′ (M = 1250)', 10.5, macro5B.tealInk, 'middle', '700'))
  p.push(macro5BDot(XA(3050), YA(0.8), macro5B.accent, 4.4))
  p.push(macro5BDot(XA(3050), YA(1.0), macro5B.teal, 4.4))
  p.push(macro5BTxt(XA(3050) - 10, YA(0.8) + 4, '0.8', 10.5, macro5B.accent, 'end', '700'))
  p.push(macro5BTxt(XA(3050) + 18, YA(1.0) - 3, '1.0', 10.5, macro5B.tealInk, 'start', '700'))
  p.push(macro5BArrow(XA(3050) + 10, YA(0.8) - 4, XA(3050) + 10, YA(1.0) + 4, macro5B.conn, 2.2))
  p.push(macro5BTxt(XA(3050) + 28, (YA(0.8) + YA(1.0)) / 2 + 4, 'only P moves', 10.5, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(175, 342, 'M +25% → P_FE +25%: 0.8 → 1.0', 10.5, macro5B.ink, 'middle', '600'))
  // panel B — the Keynesian receipt: only Y moves
  const XB = (Y: number): number => 370 + (Y - 2700) * 0.16
  const YB = YA
  p.push(macro5BRect(350, 40, 310, 288, macro5B.white, macro5B.sep, 1.6, 8))
  p.push(macro5BTxt(505, 62, 'the Keynesian receipt — only Y moves', 11.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(370, 100, 370, 300, macro5B.ink, 2))
  p.push(macro5BLine(370, 300, 650, 300, macro5B.ink, 2))
  p.push(macro5BTxt(374, 112, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(646, 314, 'Y', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(XB(2800), 314, '2800', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(XB(3050), 314, '3050', 10.5, macro5B.tealInk))
  const adB0 = [1.111, 1.0, 0.9, 0.8, 0.7, 0.667].map((P) => `${macro5BRound(XB(1800 + 1000 / P))},${macro5BRound(YB(P))}`).join(' ')
  p.push(macro5BPoly(adB0, macro5B.accent, 2.6))
  const adB1 = [1.389, 1.25, 1.111, 1.0, 0.9, 0.833].map((P) => `${macro5BRound(XB(1800 + 1250 / P))},${macro5BRound(YB(P))}`).join(' ')
  p.push(macro5BPoly(adB1, macro5B.teal, 2.6))
  p.push(macro5BLine(370, YB(1), 650, YB(1), macro5B.teal, 2.8))
  p.push(macro5BTxt(640, YB(1) - 7, 'floor P = 1', 10.5, macro5B.tealInk, 'end', '700'))
  p.push(macro5BTxt(375, 280, 'AD: M = 1000', 10.5, macro5B.accent, 'start', '700'))
  p.push(macro5BTxt(500, 130, 'AD′: M = 1250', 10.5, macro5B.tealInk, 'start', '700'))
  p.push(macro5BLine(495, 134, 432, 200, macro5B.tealInk, 1.2))
  p.push(macro5BDot(XB(2800), YB(1), macro5B.accent, 4.4))
  p.push(macro5BDot(XB(3050), YB(1), macro5B.teal, 4.4))
  p.push(macro5BArrow(XB(2800) + 8, YB(1) - 7, XB(3050) - 8, YB(1) - 7, macro5B.conn, 2.2))
  p.push(macro5BTxt((XB(2800) + XB(3050)) / 2 + 38, YB(1) - 12, '+250', 11, macro5B.conn, 'middle', '700'))
  p.push(macro5BTxt(505, 342, 'M +25% → Y +250: 2800 → 3050, P fixed', 10.5, macro5B.ink, 'middle', '600'))
  // bottom caption bar — widened rect so the label sits fully inside
  p.push(macro5BRect(84, 366, 512, 20, macro5B.tintA, macro5B.mid, 1.6, 10))
  p.push(macro5BTxt(340, 379.8, 'same ΔM = +250 — one regime moves only Y, the other only P, honestly', 10.5, macro5B.mid, 'middle', '600'))
  return macro5BSvg(680, 410, 'Neutrality panel with two sides: on the left the classical receipt where demand shifts right along a vertical full-employment line so only the price level moves from 0.8 to 1.0; on the right the Keynesian receipt where demand shifts right along a horizontal price floor at 1 so only income moves from 2800 to 3050', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

/* SF1 — the classical closure slide along AD                          */
const macro5BSF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + (Y - 2700) * 0.28   // Y 2700..3800 → 30..338
  const Yv = (P: number): number => 236 - 150 * (P - 0.5)   // P 0.5..1.5 → 236..86
  p.push(macro5BRect(6, 6, 348, 300, macro5B.white, macro5B.structure, 1.4, 8))
  p.push(macro5BTxt(180, 26, 'the classical closure slide', 12.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(26, 60, 26, 250, macro5B.ink, 2))
  p.push(macro5BLine(26, 250, 330, 250, macro5B.ink, 2))
  p.push(macro5BTxt(32, 72, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(326, 264, 'Y', 11, macro5B.ink, 'end', '700'))
  const adPts = [1.111, 1.0, 0.9, 0.8, 0.7, 0.625, 0.5714]
    .map((P) => `${macro5BRound(X(1800 + 1000 / P))},${macro5BRound(Yv(P))}`).join(' ')
  p.push(macro5BPoly(adPts, macro5B.accent, 2.6))
  p.push(macro5BTxt(278, 222, 'AD', 11, macro5B.accent, 'start', '700'))
  p.push(macro5BLine(X(2700), Yv(0.9375), X(3200), Yv(1.25), macro5B.structure, 2.6))
  p.push(macro5BTxt(180, 118, 'SRAS', 11, macro5B.structure, 'start', '700'))
  p.push(macro5BDot(X(2800), Yv(1), macro5B.ink, 4.4))
  p.push(macro5BDot(X(3050), Yv(0.8), macro5B.accent, 4.4))
  p.push(macro5BLine(X(2800), Yv(1), 26, Yv(1), macro5B.ink, 1.2, '3 4'))
  p.push(macro5BLine(X(2800), Yv(1), X(2800), 250, macro5B.ink, 1.2, '3 4'))
  p.push(macro5BLine(X(3050), Yv(0.8), 26, Yv(0.8), macro5B.accent, 1.2, '3 4'))
  p.push(macro5BLine(X(3050), Yv(0.8), X(3050), 250, macro5B.accent, 1.2, '3 4'))
  p.push(macro5BTxt(22, Yv(1) + 4, '1.0', 10.5, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(22, Yv(0.8) + 4, '0.8', 10.5, macro5B.accent, 'end', '700'))
  p.push(macro5BTxt(X(2800), 264, '2800', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(X(3050), 264, '3050', 10.5, macro5B.tealInk))
  p.push(macro5BArrow(64, 166, 120, 186, macro5B.conn, 2.4))
  p.push(macro5BTxt(210, 180, 'P falls 20%: 1 → 0.8', 10.5, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(210, 205, 'Y rises 2800 → 3050', 10.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(180, 292, 'the slide is a movement ALONG AD, never a shift', 10.5, macro5B.ink, 'middle', '600'))
  return macro5BSvg(360, 306, 'Closure slide: from the short-run point 2800 comma 1 the economy moves along the demand curve to the long-run point 3050 comma 0.8, income rising 250 while the price level falls 20 percent', p.join(''))
}

/* SF2 — the expectations shift: Pᵉ 1 → 1.25 lifts SRAS +0.25          */
const macro5BSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + (Y - 1800) * 0.11   // Y 1800..3800 → 30..250
  const Yv = (P: number): number => 236 - 150 * (P - 0.5)   // P 0.5..1.75 → 236..48.5
  p.push(macro5BRect(6, 6, 348, 300, macro5B.white, macro5B.structure, 1.4, 8))
  p.push(macro5BTxt(180, 26, 'the expectations shift: Pᵉ 1 → 1.25', 12.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(26, 60, 26, 250, macro5B.ink, 2))
  p.push(macro5BLine(26, 250, 330, 250, macro5B.ink, 2))
  p.push(macro5BTxt(32, 72, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(326, 264, 'Y', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.6))
  p.push(macro5BLine(X(2000), Yv(0.75), X(3600), Yv(1.75), macro5B.warn, 2.6))
  p.push(macro5BTxt(85, 258, 'SRAS₀: Pᵉ = 1', 10.5, macro5B.structure, 'middle', '700'))
  p.push(macro5BTxt(272, 66, 'SRAS₁: Pᵉ = 1.25', 10.5, macro5B.warn, 'start', '700'))
  p.push(macro5BDot(X(2800), Yv(1), macro5B.structure, 4.2))
  p.push(macro5BDot(X(2800), Yv(1.25), macro5B.warn, 4.2))
  p.push(macro5BTxt(X(2800) - 10, Yv(1) + 4, '1.0', 10.5, macro5B.tealInk, 'end', '700'))
  p.push(macro5BTxt(X(2800) - 10, Yv(1.25) + 4, '1.25', 10.5, macro5B.warn, 'end', '700'))
  p.push(macro5BArrow(X(2800), Yv(1) - 4, X(2800), Yv(1.25) + 4, macro5B.conn, 2.2))
  p.push(macro5BTxt(X(2800) + 10, (Yv(1) + Yv(1.25)) / 2 + 4, '+0.25', 11, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(X(2800), 264, '2800', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(X(3200), 264, '3200', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(180, 292, 'a parallel lift: +0.25 at every Y, slope 1/1600 unmoved', 10.5, macro5B.ink, 'middle', '600'))
  return macro5BSvg(360, 306, 'Expectations shift: the supply line rises from SRAS zero anchored at price 1 to SRAS one anchored at price 1.25, a parallel lift of 0.25 at every income with the slope unchanged', p.join(''))
}

/* SF3 — the two-regime receipt bars (same ΔM, two honest receipts)    */
const macro5BSF3 = (): string => {
  const p: string[] = []
  p.push(macro5BRect(6, 6, 348, 236, macro5B.white, macro5B.structure, 1.4, 8))
  p.push(macro5BTxt(180, 26, 'one ΔM = +250, two honest receipts', 12.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BTxt(112, 44, 'the Keynesian receipt — floor P = 1', 10.5, macro5B.tealInk, 'start', '700'))
  p.push(macro5BRect(112, 50, 125, 22, macro5B.teal, '', 0, 4))
  p.push(macro5BTxt(104, 65, 'ΔY', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(174, 65, '+250', 11, macro5B.white, 'middle', '700'))
  p.push(macro5BTxt(243, 65, 'Y 2800 → 3050', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BRect(112, 80, 4, 22, macro5B.tealInk, '', 0, 2))
  p.push(macro5BTxt(104, 95, 'ΔP', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(124, 95, '0 — P holds at the floor', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BLine(20, 108, 340, 108, macro5B.sep, 1.4, '4 4'))
  p.push(macro5BTxt(112, 126, 'the classical receipt — vertical Y = 3050', 10.5, macro5B.warn, 'start', '700'))
  p.push(macro5BRect(112, 132, 4, 22, macro5B.warn, '', 0, 2))
  p.push(macro5BTxt(104, 147, 'ΔY', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(124, 147, '0 — Y holds at 3050', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BRect(112, 162, 75, 22, macro5B.warn, '', 0, 4))
  p.push(macro5BTxt(104, 177, 'ΔP', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(149, 177, '+0.25', 11, macro5B.white, 'middle', '700'))
  p.push(macro5BTxt(193, 177, '= +25% of 0.8', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BTxt(180, 205, 'same money change — different regime, different receipt', 10.5, macro5B.ink, 'middle', '600'))
  p.push(macro5BTxt(180, 222, 'bar scales: Y 0.5 px per unit · P 300 px per unit', 10.5, macro5B.tealInk, 'middle', '600'))
  return macro5BSvg(360, 242, 'Receipt bars comparing the two regimes after the same money rise of 250: the Keynesian receipt shows income up 250 with price change zero, the classical receipt shows income change zero with price up 0.25 which is 25 percent', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro5C.ts — part file for MACROECONOMICS lesson 5.3
 * "The Phillips Arithmetic" (LockIn Library, chapter 5 "Aggregate Demand
 * and Supply", RUN 59 relaunch, seat C).
 *
 * The lesson: lesson 5.2 left a 250-unit recessionary gap; gaps have two
 * prices — idle hands and surprised stickers — and ONE curve connects
 * them. The expectations-augmented Phillips curve π = πᵉ − β(u − u_N) is
 * assembled from the pinned register (β = 2, u_N = 5, πᵉ = 6) into
 * SRPC₀: π = 16 − 2u, tabulated at u = 2..7 → π = 12/10/8/6/4/2; the
 * NAIRU anchor (5, 6) where π = πᵉ; the expectations reprint πᵉ 6 → 10
 * building SRPC₁ = 20 − 2u (+4 at every u, slope kept); the supply shock
 * ν = +2 building 18 − 2u with the stagflation marker (6, 6); the
 * adaptive ladder at u = 6 descending π 6 → 4 → 2 → 0 (three years,
 * 2 points per year, cumulative gap 3 point-years, ratio 3/6 = 0.5 and
 * the two-year teaser 2/4 = 0.5); and the LRPC vertical at u = 5.
 *
 * Historical honesty (research-verified): Phillips 1958 (Economica
 * Vol. 25 (100), pp. 283-299) plotted WAGE inflation; Samuelson-Solow
 * 1960 (AER Vol. 50 (2), pp. 177-194) carried the curve to US prices;
 * Friedman 1968 (AER Vol. 58 (1), pp. 1-17) supplied the natural-rate
 * critique — no long-run menu.
 *
 * Pinned numbers re-solved from primitives in v-macro5C.ts. Palette =
 * the SPEC-CORE vivid table (no blue/indigo); helpers prefixed macro5C
 * so sibling seats cannot collide. Quiz key [4, 2, 0, 3, 1]. 15
 * exercises L1..L6 = 2/3/3/3/2/2, answers per the SPEC-CORE census.
 * 4 body figures + 3 solution figures (ladder steps, sacrifice teaser,
 * surprise arithmetic — carried on 2 questions per §10.1 discipline).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-CORE pinned table — no blue/indigo)      */
/* ------------------------------------------------------------------ */
const macro5C = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5CFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5C SVG helpers (plain text only inside <text> — no $, no TeX,  */
/* no caret; negatives use the Unicode minus U+2212; strokes >= 1.2)   */
/* ------------------------------------------------------------------ */
const r5C = (v: number): number => Math.round(v * 10) / 10

const macro5CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r5C(w)} ${r5C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5CFONT}">${body}</svg>`

const macro5CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r5C(x)}" y="${r5C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5CDot = (
  x: number, y: number, color: string = macro5C.ink, r = 4.2, hollow = false,
): string =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="${r}" fill="${hollow ? macro5C.white : color}" stroke="${color}" stroke-width="2"/>`

const macro5CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5C.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r5C(x2)},${r5C(y2)} ${r5C(hx + px)},${r5C(hy + py)} ${r5C(hx - px)},${r5C(hy - py)}`
  return `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(hx)}" y2="${r5C(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5CPill = (x: number, y: number, label: string, color: string = macro5C.teal, size = 10.5): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r5C(x)}" y="${r5C(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${macro5C.white}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r5C(x + w / 2)}" y="${r5C(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* macro5C shared body-figure frame: 680 × 420, axes at x = 70, y = 380 */
/* u (unemployment) maps 0..8 → x 70..630; π maps 0..14 → y 380..44     */
const macro5CFrame = (title: string, yLabel: string, xLabel: string): string => {
  const p: string[] = []
  p.push(macro5CRect(8, 8, 664, 404, macro5C.white, macro5C.structure, 1.4, 10))
  p.push(macro5CTxt(340, 30, title, 13, macro5C.ink, 'middle', '700'))
  p.push(macro5CLine(70, 36, 70, 380, macro5C.ink, 2))
  p.push(macro5CLine(70, 380, 630, 380, macro5C.ink, 2))
  p.push(macro5CTxt(84, 52, yLabel, 11.5, macro5C.ink, 'start', '700'))
  p.push(macro5CTxt(78, 372, xLabel, 11.5, macro5C.ink, 'start', '700'))
  for (const u of [1, 2, 3, 4, 5, 6, 7]) {
    const x = macro5CXu(u)
    p.push(macro5CLine(x, 380, x, 386, macro5C.ink, 1.6))
    p.push(macro5CTxt(x, 398, String(u), 10.5, macro5C.tealInk, 'middle', '600'))
  }
  for (const pi of [2, 4, 6, 8, 10, 12]) {
    const y = macro5CYpi(pi)
    p.push(macro5CLine(64, y, 70, y, macro5C.ink, 1.6))
    p.push(macro5CTxt(58, y + 4, String(pi), 10.5, macro5C.tealInk, 'end', '600'))
  }
  return p.join('')
}
const macro5CXu = (u: number): number => 70 + 70 * u
const macro5CYpi = (pi: number): number => 380 - 24 * pi

/* ------------------------------------------------------------------ */
/* BODY FIGURES (shells — filled with real SVG in the final stage)     */
/* ------------------------------------------------------------------ */

/* F1 — SRPC₀ with the six pinned table points and the NAIRU anchor    */
const macro5CFig1 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('SRPC₀ — the short-run trade π = 16 − 2u, with the pinned table points', 'inflation π (percent)', 'unemployment u'))
  // dotted guides to the NAIRU anchor (5, 6)
  p.push(macro5CLine(macro5CXu(5), 380, macro5CXu(5), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CLine(70, macro5CYpi(6), macro5CXu(5), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  // the SRPC₀ line from u = 1.75 to u = 7.4
  p.push(macro5CLine(macro5CXu(1.75), macro5CYpi(12.5), macro5CXu(7.4), macro5CYpi(1.2), macro5C.accent, 2.8))
  p.push(macro5CTxt(96, 66, 'SRPC₀: π = 16 − 2u', 11.5, macro5C.accent, 'start', '700'))
  p.push(macro5CLine(250, 72, 280, 134, macro5C.accent, 1.2))
  // the six pinned table points (anchor ringed separately)
  const rows: Array<[number, number]> = [[2, 12], [3, 10], [4, 8], [5, 6], [6, 4], [7, 2]]
  for (const [u, pi] of rows) {
    if (u === 5) continue
    p.push(macro5CDot(macro5CXu(u), macro5CYpi(pi), macro5C.accent, 4.4))
    p.push(macro5CTxt(macro5CXu(u) + 12, macro5CYpi(pi) - 8, `(${u}, ${pi})`, 10.5, macro5C.ink, 'start', '600'))
  }
  // the NAIRU anchor, ringed and pill-labeled
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.warn, 5.4))
  p.push(`<circle cx="${r5C(macro5CXu(5))}" cy="${r5C(macro5CYpi(6))}" r="10" fill="none" stroke="${macro5C.warn}" stroke-width="1.4"/>`)
  p.push(macro5CPill(438, 208, 'NAIRU (5, 6) — π = πᵉ', macro5C.warn))
  p.push(macro5CTxt(622, 52, 'trade: −2 π per +1 u', 10.5, macro5C.tealInk, 'end', '700'))
  return macro5CSvg(680, 420, 'Short-run Phillips curve: inflation 16 minus 2u plotted against unemployment, six table points from unemployment 2 inflation 12 down to unemployment 7 inflation 2, with the N A I R U anchor ringed at unemployment 5 inflation 6 where printed inflation equals promised inflation', p.join(''))
}

/* F2 — the expectations shift: πᵉ 6 → 10 lifts SRPC₀ to SRPC₁         */
const macro5CFig2 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('the menu reprints — πᵉ 6 → 10 lifts SRPC₀ to SRPC₁', 'inflation π (percent)', 'unemployment u'))
  // legend — re-seated right so it clears the y-axis label (bbox 84..215 × 41..55)
  p.push(macro5CLine(222, 46, 252, 46, macro5C.ink, 2.2, '5 4'))
  p.push(macro5CTxt(258, 50, 'before the reprint', 10.5, macro5C.tealInk, 'start', '600'))
  p.push(macro5CLine(376, 46, 406, 46, macro5C.ink, 2.6))
  p.push(macro5CTxt(412, 50, 'after the reprint', 10.5, macro5C.tealInk, 'start', '600'))
  // old menu dashed, new menu solid
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(12), macro5CXu(7.25), macro5CYpi(1.5), macro5C.accent, 2.2, '6 5'))
  p.push(macro5CLine(macro5CXu(3.75), macro5CYpi(12.5), macro5CXu(7.5), macro5CYpi(5), macro5C.teal, 2.8))
  p.push(macro5CTxt(98, 78, 'SRPC₀: πᵉ = 6 (old menu)', 11.5, macro5C.accent, 'start', '700'))
  p.push(macro5CLine(268, 84, 285, 126, macro5C.accent, 1.2))
  p.push(macro5CTxt(430, 70, 'SRPC₁: πᵉ = 10', 11.5, macro5C.teal, 'start', '700'))
  p.push(macro5CLine(505, 78, 522, 196, macro5C.teal, 1.2))
  // the anchor climbs (5, 6) → (5, 10)
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.accent, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(10), macro5C.teal, 5))
  p.push(macro5CArrow(macro5CXu(5), macro5CYpi(6) - 8, macro5CXu(5), macro5CYpi(10) + 8, macro5C.conn, 2.4))
  p.push(macro5CTxt(430, 190, '+4 at every u', 10.5, macro5C.conn, 'start', '700'))
  p.push(macro5CPill(110, 296, 'same tilt −2 — only the level moved', macro5C.mid))
  p.push(macro5CTxt(350, 409, 'receipt: Δπᵉ = +4 → intercept 16 → 20; slope −2 kept', 10.5, macro5C.conn, 'middle', '600'))
  return macro5CSvg(680, 420, 'Expectations reprint: dashed old menu from inflation 12 at unemployment 2 and solid new menu lifted 4 points higher everywhere, with the anchor point climbing from inflation 6 to inflation 10 at unemployment 5 while the downward tilt stays the same', p.join(''))
}

/* F3 — the shock curve ν = +2 and the stagflation marker (6, 6)       */
const macro5CFig3 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('the shock menu — ν = +2 builds π = 18 − 2u; the marker (6, 6)', 'inflation π (percent)', 'unemployment u'))
  // baseline dashed + shocked solid
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(12), macro5CXu(7.25), macro5CYpi(1.5), macro5C.mid, 2.2, '6 5'))
  p.push(macro5CLine(macro5CXu(2.75), macro5CYpi(12.5), macro5CXu(7.5), macro5CYpi(3), macro5C.warn, 2.8))
  p.push(macro5CTxt(98, 66, 'SRPC₀: 16 − 2u (baseline)', 11.5, macro5C.mid, 'start', '700'))
  p.push(macro5CLine(280, 70, 280, 112, macro5C.mid, 1.2))
  p.push(macro5CTxt(280, 60, 'shocked: πᵉ 6 + ν 2 = 18 − 2u', 11.5, macro5C.warn, 'start', '700'))
  p.push(macro5CLine(330, 66, 312, 108, macro5C.warn, 1.2))
  // the NAIRU surprise: (5, 6) hollow → (5, 8) filled on the shocked curve
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.mid, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(8), macro5C.warn, 5))
  p.push(macro5CArrow(macro5CXu(5), macro5CYpi(6) - 8, macro5CXu(5), macro5CYpi(8) + 8, macro5C.conn, 2.4))
  p.push(macro5CTxt(428, 170, 'ν = +2 prints at the NAIRU', 10.5, macro5C.conn, 'start', '700'))
  // the stagflation marker (6, 6), ringed, with guides
  p.push(macro5CLine(70, macro5CYpi(6), macro5CXu(6), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CLine(macro5CXu(6), 380, macro5CXu(6), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CDot(macro5CXu(6), macro5CYpi(6), macro5C.warn, 5.4))
  p.push(`<circle cx="${r5C(macro5CXu(6))}" cy="${r5C(macro5CYpi(6))}" r="10" fill="none" stroke="${macro5C.warn}" stroke-width="1.4"/>`)
  p.push(macro5CTxt(502, 230, 'stagflation marker (6, 6)', 11, macro5C.warn, 'start', '700'))
  p.push(macro5CTxt(350, 409, 'at u = 6: baseline prints 4, shocked prints 6 — +2 nobody ordered', 10.5, macro5C.conn, 'middle', '600'))
  return macro5CSvg(680, 420, 'Shock menu: dashed baseline curve and solid shocked curve lifted by the supply shock, a hollow dot at unemployment 5 inflation 6 climbing to a filled dot at inflation 8, and the ringed stagflation marker at unemployment 6 inflation 6 where both dials read badly together', p.join(''))
}

/* F4 — the adaptive ladder against the LRPC vertical at u = 5         */
const macro5CFig4 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('the adaptive ladder descends the reprint family; rest only on the vertical', 'inflation π (percent)', 'unemployment u'))
  // the LRPC vertical at u = 5
  p.push(macro5CLine(macro5CXu(5), 60, macro5CXu(5), 380, macro5C.ink, 3.2))
  p.push(macro5CTxt(430, 66, 'LRPC: vertical at u = 5', 11.5, macro5C.ink, 'start', '700'))
  // the three reprinted menus: πᵉ = 6 / 4 / 2
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(12), macro5CXu(7.25), macro5CYpi(1.5), macro5C.teal, 2.6))
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(10), macro5CXu(6.5), macro5CYpi(1), macro5C.mid, 2.2))
  p.push(macro5CLine(macro5CXu(3), macro5CYpi(6), macro5CXu(6), 380, macro5C.tealInk, 2.2))
  p.push(macro5CTxt(205, 92, 'πᵉ = 6: 16 − 2u', 10.5, macro5C.teal, 'end', '700'))
  p.push(macro5CTxt(205, 140, 'πᵉ = 4: 14 − 2u', 10.5, macro5C.mid, 'end', '700'))
  p.push(macro5CTxt(275, 240, 'πᵉ = 2: 12 − 2u', 10.5, macro5C.tealInk, 'end', '700'))
  // the ladder dots at u = 6 and the per-year shave arrows
  p.push(macro5CLine(macro5CXu(6), 276, macro5CXu(6), 380, macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CDot(macro5CXu(6), macro5CYpi(4), macro5C.accent, 4.6))
  p.push(macro5CDot(macro5CXu(6), macro5CYpi(2), macro5C.accent, 4.6))
  p.push(macro5CDot(macro5CXu(6), 380, macro5C.accent, 4.6))
  p.push(macro5CArrow(macro5CXu(6), macro5CYpi(4) + 8, macro5CXu(6), macro5CYpi(2) - 8, macro5C.conn, 2.2))
  p.push(macro5CArrow(macro5CXu(6), macro5CYpi(2) + 8, macro5CXu(6), 372, macro5C.conn, 2.2))
  p.push(macro5CTxt(500, 272, 'u = 6 held', 10.5, macro5C.tealInk, 'start', '700'))
  p.push(macro5CTxt(482, 312, '−2', 11, macro5C.conn, 'end', '700'))
  p.push(macro5CTxt(482, 360, '−2', 11, macro5C.conn, 'end', '700'))
  // the resting points on the vertical: each curve crosses it at π = πᵉ
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.ink, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(4), macro5C.ink, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(2), macro5C.ink, 4.6, true))
  p.push(macro5CTxt(350, 409, 'ladder: 6 → 4 → 2 → 0 · cumulative gap 3 point-years · ratio 3 ÷ 6 = 0.5', 10.5, macro5C.conn, 'middle', '600'))
  return macro5CSvg(680, 420, 'Ladder against the vertical: three parallel short-run curves for expectations 6, 4 and 2, filled dots descending at unemployment 6 from inflation 4 to 2 to 0 with minus 2 arrows, and a thick vertical long-run line at unemployment 5 with hollow resting points where each curve crosses it', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (shells — filled with real SVG in the final stage) */
/* ------------------------------------------------------------------ */

/* SF1 — the adaptive ladder steps: 6 → 4 → 2 → 0, 2 per year          */
const macro5CSF1 = (): string => {
  const p: string[] = []
  p.push(macro5CRect(6, 6, 348, 300, macro5C.white, macro5C.structure, 1.4, 8))
  p.push(macro5CTxt(180, 26, 'the adaptive ladder at u = 6', 12.5, macro5C.ink, 'middle', '700'))
  // axes: year t → x 36 + 90t;  π → y 250 − 26π
  p.push(macro5CLine(36, 250, 330, 250, macro5C.ink, 2))
  p.push(macro5CLine(36, 250, 36, 50, macro5C.ink, 2))
  p.push(macro5CTxt(326, 264, 'years →', 10.5, macro5C.ink, 'end', '700'))
  p.push(macro5CTxt(44, 60, 'π', 11, macro5C.ink, 'start', '700'))
  // plateaus: start 6, then 4, 2, 0
  p.push(macro5CLine(36, 94, 126, 94, macro5C.teal, 2.6))
  p.push(macro5CLine(126, 146, 216, 146, macro5C.teal, 2.6))
  p.push(macro5CLine(216, 198, 306, 198, macro5C.teal, 2.6))
  p.push(macro5CLine(306, 250, 322, 250, macro5C.teal, 2.6))
  // the per-year shave arrows
  p.push(macro5CArrow(126, 96, 126, 142, macro5C.conn, 2.2))
  p.push(macro5CArrow(216, 148, 216, 194, macro5C.conn, 2.2))
  p.push(macro5CArrow(306, 200, 306, 246, macro5C.conn, 2.2))
  p.push(macro5CTxt(134, 122, '−2', 11, macro5C.conn, 'start', '700'))
  p.push(macro5CTxt(224, 174, '−2', 11, macro5C.conn, 'start', '700'))
  p.push(macro5CTxt(312, 226, '−2', 11, macro5C.conn, 'start', '700'))
  // dots and level labels
  p.push(macro5CDot(36, 94, macro5C.ink, 4.2, true))
  p.push(macro5CTxt(28, 98, '6', 11, macro5C.ink, 'end', '700'))
  p.push(macro5CDot(126, 146, macro5C.accent, 4.2))
  p.push(macro5CTxt(134, 150, '4', 11, macro5C.ink, 'start', '700'))
  p.push(macro5CDot(216, 198, macro5C.accent, 4.2))
  p.push(macro5CTxt(224, 202, '2', 11, macro5C.ink, 'start', '700'))
  p.push(macro5CDot(306, 250, macro5C.accent, 4.2))
  // year labels
  p.push(macro5CTxt(36, 276, 'start', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(126, 276, 'year 1', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(216, 276, 'year 2', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(306, 276, 'year 3', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(180, 292, 'each year shaves exactly 2 — the tilt β on repeat', 10.5, macro5C.ink, 'middle', '600'))
  return macro5CSvg(360, 306, 'Staircase diagram: inflation starts at 6, then prints 4, 2 and 0 at the ends of years one, two and three, each step down exactly 2 points while unemployment is held at 6', p.join(''))
}

/* SF2 — the sacrifice teaser inside the ladder: 2 ÷ 4 = 0.5           */
const macro5CSF2 = (): string => {
  const p: string[] = []
  p.push(macro5CRect(6, 6, 348, 236, macro5C.white, macro5C.structure, 1.4, 8))
  p.push(macro5CTxt(180, 26, 'the sacrifice teaser inside the ladder', 12.5, macro5C.ink, 'middle', '700'))
  // bar 1: cumulative gap 2 point-years (scale 35 px per unit)
  p.push(macro5CTxt(18, 50, 'cumulative gap — 2 years at u = 6', 10.5, macro5C.ink, 'start', '600'))
  p.push(macro5CRect(150, 40, 70, 20, macro5C.teal, '', 0, 4))
  p.push(macro5CTxt(185, 54, '2', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(228, 54, 'point-years', 10.5, macro5C.ink, 'start', '600'))
  // bar 2: disinflation 4 points (6 → 2)
  p.push(macro5CTxt(18, 84, 'disinflation 6 → 2 after year 2', 10.5, macro5C.ink, 'start', '600'))
  p.push(macro5CRect(150, 74, 140, 20, macro5C.accent, '', 0, 4))
  p.push(macro5CTxt(220, 88, '4', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(298, 88, 'points', 10.5, macro5C.ink, 'start', '600'))
  // the ratio
  p.push(macro5CLine(20, 106, 340, 106, macro5C.sep, 1.4, '4 4'))
  p.push(macro5CTxt(180, 132, 'ratio = 2 ÷ 4 = 0.5 point-years per point', 12.5, macro5C.ink, 'middle', '700'))
  p.push(macro5CTxt(180, 156, 'full ladder: 3 ÷ 6 = 0.5 — the same price throughout', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(180, 186, 'every year trades at β = 2 — the purchase price never moves', 10.5, macro5C.ink, 'middle', '600'))
  p.push(macro5CTxt(180, 210, 'lesson 5.4 names this ratio the sacrifice ratio, SR = 1/β', 10.5, macro5C.tealInk, 'middle', '600'))
  return macro5CSvg(360, 242, 'Two bars: a cumulative unemployment gap of 2 point-years and a disinflation of 4 points, giving ratio 2 divided by 4 equals 0.5, the same as the full ladder ratio 3 divided by 6', p.join(''))
}

/* SF3 — the surprise anatomy at u = 3: πᵉ 6 + surprise 4 = π 10       */
const macro5CSF3 = (): string => {
  const p: string[] = []
  p.push(macro5CRect(6, 6, 348, 300, macro5C.white, macro5C.structure, 1.4, 8))
  p.push(macro5CTxt(180, 26, 'the surprise anatomy at u = 3', 12.5, macro5C.ink, 'middle', '700'))
  // axes (scale 18 px per point of π)
  p.push(macro5CLine(50, 250, 320, 250, macro5C.ink, 2))
  p.push(macro5CLine(50, 250, 50, 60, macro5C.ink, 2))
  p.push(macro5CTxt(44, 74, '10', 10.5, macro5C.tealInk, 'end', '600'))
  p.push(macro5CTxt(44, 146, '6', 10.5, macro5C.tealInk, 'end', '600'))
  p.push(macro5CTxt(44, 254, '0', 10.5, macro5C.tealInk, 'end', '600'))
  // guides at π = 10 and πᵉ = 6
  p.push(macro5CLine(50, 70, 150, 70, macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CLine(50, 142, 150, 142, macro5C.tealInk, 1.3, '3 4'))
  // stacked bar: expected 6 below, surprise +4 on top
  p.push(macro5CRect(150, 142, 60, 108, macro5C.teal, '', 0, 3))
  p.push(macro5CRect(150, 70, 60, 72, macro5C.conn, '', 0, 3))
  p.push(macro5CTxt(180, 110, '+4', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(180, 200, 'πᵉ = 6', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(180, 58, 'π(3) = 10 prints', 12, macro5C.ink, 'middle', '700'))
  // side annotations
  p.push(macro5CTxt(218, 104, 'surprise = 2 × 2 = +4', 10.5, macro5C.conn, 'start', '700'))
  p.push(macro5CTxt(218, 120, 'β prices the hot seat', 10.5, macro5C.conn, 'start', '600'))
  p.push(macro5CTxt(218, 200, 'πᵉ = 6 — the promise', 10.5, macro5C.teal, 'start', '700'))
  p.push(macro5CTxt(218, 216, 'the surprise rides on top', 10.5, macro5C.teal, 'start', '600'))
  p.push(macro5CTxt(185, 268, 'u = 3 — two points below u_N', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(185, 292, 'printed 10 = promise 6 + surprise 4', 10.5, macro5C.ink, 'middle', '600'))
  return macro5CSvg(360, 306, 'Stacked bar at unemployment 3: a bottom teal segment for expected inflation 6 and a top amber segment for the surprise of 4, together printing inflation 10', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro5D.ts — part file for MACROECONOMICS lesson 5.4
 * "The Sacrifice Ratio" (EXAM-GAP LANE RUN 59, seat D; the fourth seat
 * of the ch.5 swarm, chained from seat C's Phillips arithmetic).
 *
 * The lesson: disinflation is not free — the adaptive ladder of 5.3
 * carries a price tag, and the price tag has a NAME. Definition:
 * SR = cumulative unemployment-gap point-years ÷ total disinflation
 * Δπ (points). Pinned world: π₀ = 8, π_T = 4, β = 2, u_N = 5 → the
 * bill is Δπ/β = 4/2 = 2 point-years and SR = 2/4 = 0.5. Cold turkey
 * (u = 7, one year, gap 2, π lands 4 at once) and gradualism (u = 6,
 * two years, gaps 1 + 1, π 8 → 6 → 4) cost EXACTLY the same — path
 * independence, the theorem SR = 1/β on a linear Phillips curve with
 * adaptive expectations. The credibility dividend: if πᵉ drops to 4
 * at once, u stays 5, gap 0, SR = 0 — the bound 0 ≤ SR ≤ 1/β. The
 * hazards: the overshoot (cold turkey at u = 9 lands π = 0, four
 * points below the ordered target) and the honesty of estimates —
 * the reverse-engineering bridge (observed gap 6, Δπ 4 → SR = 1.5)
 * and the Volcker register: US CPI inflation 13.5% (1980 annual
 * average) → 3.2% (1983), unemployment peak 10.8% (December 1982),
 * Δπ = 10.3 — RESEARCH-VERIFIED facts — with sacrifice-ratio
 * ESTIMATES near 2-3 in the literature (Blinder's 1980-84 accounting
 * prices it at 2.1, as cited in Ball 1993, NBER working paper 4306),
 * always labelled estimates, never pins.
 *
 * Pinned numbers (recomputed in v-macro5D.ts): Δπ = 4; total cost 2
 * point-years; SR = 1/β = 0.5; cold-turkey gap 2 in 1 year; gradual
 * gaps 1+1; credibility SR = 0; overshoot u = 9 → π = 0;
 * reverse-engineering 6/4 = 1.5; Volcker 13.5 → 3.2, Δπ = 10.3,
 * peak 10.8 (Dec 1982); estimate range 2-3 (Blinder 2.1).
 * Palette = macro5D (vivid warm table only); helpers prefixed macro5D
 * so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro5D = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5DFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5D SVG helpers (plain text only inside <text> — no $, no TeX,  */
/* no caret; negatives use the Unicode minus U+2212; strokes >= 1.2;   */
/* font sizes >= 10.5)                                                 */
/* ------------------------------------------------------------------ */
const macro5DR = (v: number): number => Math.round(v * 10) / 10

const macro5DSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${macro5DR(w)} ${macro5DR(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5DFONT}">${body}</svg>`

const macro5DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${macro5DR(x)}" y="${macro5DR(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${macro5DR(x1)}" y1="${macro5DR(y1)}" x2="${macro5DR(x2)}" y2="${macro5DR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5DDot = (
  x: number, y: number, color: string = macro5D.ink, r = 4.2, hollow = false,
): string =>
  `<circle cx="${macro5DR(x)}" cy="${macro5DR(y)}" r="${r}" fill="${hollow ? macro5D.white : color}" stroke="${color}" stroke-width="2"/>`

const macro5DRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${macro5DR(x)}" y="${macro5DR(y)}" width="${macro5DR(w)}" height="${macro5DR(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5D.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${macro5DR(x2)},${macro5DR(y2)} ${macro5DR(hx + px)},${macro5DR(hy + py)} ${macro5DR(hx - px)},${macro5DR(hy - py)}`
  return `<line x1="${macro5DR(x1)}" y1="${macro5DR(y1)}" x2="${macro5DR(hx)}" y2="${macro5DR(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5DPill = (x: number, y: number, label: string, color: string = macro5D.teal, size = 10.5): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${macro5DR(x)}" y="${macro5DR(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${macro5D.white}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${macro5DR(x + w / 2)}" y="${macro5DR(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the definition register: gap bar over Δπ bar                   */
const macro5DFig1 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'the definition register — gap point-years ÷ Δπ points', 13, macro5D.ink, 'middle', '700'))
  // top bar: cumulative gap 2 point-years (scale 1 unit = 100 px)
  p.push(macro5DTxt(80, 92, 'cumulative unemployment gap (u − u_N, point-years)', 11, macro5D.tealInk, 'start', '700'))
  p.push(macro5DRect(80, 104, 200, 56, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(180, 140, '2 point-years', 13, macro5D.white, 'middle', '700'))
  // vinculum (the division rule between the two bars)
  p.push(macro5DLine(70, 186, 490, 186, macro5D.ink, 1.6))
  // bottom bar: total disinflation 4 points
  p.push(macro5DTxt(80, 202, 'total disinflation Δπ (points)', 11, macro5D.accent, 'start', '700'))
  p.push(macro5DRect(80, 212, 400, 56, macro5D.accent, '', 0, 6))
  p.push(macro5DTxt(280, 248, '4 points', 13, macro5D.white, 'middle', '700'))
  // the ratio, read off
  p.push(macro5DPill(516, 150, 'SR = 0.5', macro5D.structure, 13))
  p.push(macro5DTxt(556, 196, 'half a point-year', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(556, 214, 'per point of π', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DArrow(290, 132, 508, 132, macro5D.tealInk, 1.6))
  // honesty notes
  p.push(macro5DTxt(340, 320, 'units honesty: point-years ÷ points — a ratio, not a total', 11.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(340, 346, 'the pinned world: π₀ = 8 → π_T = 4 (Δπ = 4), β = 2, u_N = 5', 11, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(340, 370, 'the bill is fixed first (Δπ/β = 2), the ratio is read second (2/4 = 0.5)', 11, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(680, 420, 'The sacrifice-ratio definition register: a bar of 2 cumulative unemployment-gap point-years set over a bar of 4 points of total disinflation, equal to a sacrifice ratio of 0.5, half a point-year per point of inflation.', p.join(''))
}

/* F2 — cold turkey vs gradual timing profiles (same total)            */
const macro5DFig2 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'cold turkey versus gradualism — same total 2, different timing', 13, macro5D.ink, 'middle', '700'))
  p.push(macro5DLine(340, 44, 340, 386, macro5D.sep, 1.6, '4 5'))
  // LEFT: cold turkey — one hard year, gap 2
  p.push(macro5DTxt(180, 56, 'cold turkey — one hard year', 12, macro5D.teal, 'middle', '700'))
  p.push(macro5DLine(60, 320, 320, 320, macro5D.ink, 1.8))
  p.push(macro5DLine(60, 120, 60, 320, macro5D.ink, 1.8))
  p.push(macro5DTxt(66, 112, 'gap (point-years per year)', 10.5, macro5D.ink, 'start', '700'))
  p.push(macro5DRect(140, 200, 90, 120, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(185, 268, '2', 14, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(185, 190, 'u = 7 (gap 2)', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(185, 338, 'year 1', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(190, 372, 'π: 8 → 4 in one year', 11.5, macro5D.accent, 'middle', '700'))
  // RIGHT: gradualism — two small years, gaps 1 + 1
  p.push(macro5DTxt(515, 56, 'gradualism — two small years', 12, macro5D.tealInk, 'middle', '700'))
  p.push(macro5DLine(380, 320, 650, 320, macro5D.ink, 1.8))
  p.push(macro5DLine(380, 120, 380, 320, macro5D.ink, 1.8))
  p.push(macro5DRect(430, 260, 80, 60, macro5D.mid, '', 0, 6))
  p.push(macro5DTxt(470, 296, '1', 13, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(470, 250, 'u = 6 (gap 1)', 10.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(470, 338, 'year 1', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DRect(530, 260, 80, 60, macro5D.mid, '', 0, 6))
  p.push(macro5DTxt(570, 296, '1', 13, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(570, 250, 'u = 6 (gap 1)', 10.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(570, 338, 'year 2', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DLine(400, 200, 640, 200, macro5D.warn, 1.3, '3 4'))
  p.push(macro5DTxt(520, 192, '1 + 1 = 2 total', 11, macro5D.warn, 'middle', '700'))
  p.push(macro5DTxt(515, 372, 'π: 8 → 6 → 4 over two years', 11.5, macro5D.accent, 'middle', '700'))
  // shared bottom note — dropped 10px clear of the panel divider (now ends y 386)
  p.push(macro5DTxt(340, 408, 'path independence: both bills read 2 point-years — SR = 2/4 = 0.5', 11.5, macro5D.tealInk, 'middle', '700'))
  return macro5DSvg(680, 420, 'Two timing profiles of the same disinflation: cold turkey holds unemployment at 7 for one year with a gap of 2, gradualism holds it at 6 for two years with gaps of 1 plus 1; both cost exactly 2 point-years and land inflation at 4.', p.join(''))
}

/* F3 — the credibility dividend bars (0 vs 0.5)                       */
const macro5DFig3 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'the credibility dividend — belief deletes the bill', 13, macro5D.ink, 'middle', '700'))
  // baseline + bound line (scale: SR 0.5 → 160 px)
  p.push(macro5DLine(80, 330, 620, 330, macro5D.ink, 2))
  p.push(macro5DLine(100, 170, 600, 170, macro5D.warn, 1.3, '3 4'))
  p.push(macro5DTxt(350, 160, 'the bound 1/β = 0.5', 11.5, macro5D.warn, 'middle', '700'))
  // LEFT case: SR = 0 — a zero marker on the baseline
  p.push(macro5DDot(230, 330, macro5D.accent, 5, true))
  p.push(macro5DTxt(230, 308, 'SR = 0', 14, macro5D.accent, 'middle', '700'))
  p.push(macro5DTxt(230, 354, 'announced and believed', 11.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(230, 374, 'πᵉ drops at once — gap 0, u stays 5', 10.5, macro5D.tealInk, 'middle', '600'))
  // RIGHT case: SR = 0.5 — the adaptive bar
  p.push(macro5DRect(410, 170, 100, 160, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(460, 258, 'SR = 0.5', 14, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(460, 354, 'announced, expectations adapt', 11.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(460, 374, 'the gaps get paid: 2 point-years', 10.5, macro5D.tealInk, 'middle', '600'))
  // closing note
  p.push(macro5DTxt(350, 400, '0 ≤ SR ≤ 1/β — belief at the floor, adaptation at the bound', 11, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(680, 420, 'The credibility dividend as two sacrifice-ratio marks: a zero marker on the baseline for the believed announcement where unemployment never leaves the NAIRU, and a full bar at 0.5 for adaptive expectations, sitting on a dashed bound line at 1 over beta.', p.join(''))
}

/* F4 — the Volcker register (facts + honest estimate label)           */
const macro5DFig4 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'the Volcker register — facts research-verified, estimates labelled', 13, macro5D.ink, 'middle', '700'))
  // LEFT chart: the π bars (scale: 1 point of π = 17 px)
  p.push(macro5DLine(70, 330, 350, 330, macro5D.ink, 2))
  p.push(macro5DRect(110, 100, 90, 230, macro5D.accent, '', 0, 6))
  p.push(macro5DTxt(155, 126, '13.5', 14, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(155, 352, 'CPI 1980', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DRect(240, 276, 90, 54, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(285, 302, '3.2', 12, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(285, 352, 'CPI 1983', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DArrow(155, 88, 285, 88, macro5D.conn, 2))
  p.push(macro5DTxt(220, 78, 'Δπ = 10.3 points', 12, macro5D.conn, 'middle', '700'))
  // RIGHT block: the peak pill + the estimate box
  // peak pill re-drawn as rect+text so the label sits fully inside its box
  p.push(macro5DRect(366, 62, 260, 20, macro5D.white, macro5D.teal, 1.6, 10))
  p.push(macro5DTxt(496, 76, 'unemployment peak 10.8% (Dec 1982)', 11, macro5D.teal, 'middle', '600'))
  p.push(macro5DRect(380, 110, 272, 130, macro5D.tintA, macro5D.accent, 1.4, 8))
  p.push(macro5DTxt(516, 138, 'sacrifice-ratio ESTIMATES', 12, macro5D.accent, 'middle', '700'))
  p.push(macro5DTxt(516, 162, 'near 2-3 in the literature', 11.5, macro5D.ink, 'middle', '600'))
  p.push(macro5DTxt(516, 184, 'one accounting: Blinder 2.1 (1980-84)', 11, macro5D.ink, 'middle', '600'))
  p.push(macro5DTxt(516, 206, 'as cited in Ball 1993, NBER WP 4306', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(516, 228, 'an estimate is NOT a pin', 11, macro5D.warn, 'middle', '700'))
  p.push(macro5DTxt(516, 264, 'the model world, for contrast: SR = 0.5 at β = 2', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(516, 288, 'two registers, never mixed', 10.5, macro5D.tealInk, 'middle', '600'))
  // honesty footnote
  p.push(macro5DTxt(340, 398, 'facts: US CPI annual averages, research-verified — the estimate box carries labels, not pins', 11, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(680, 420, 'The Volcker disinflation register: CPI inflation bars fall from 13.5 percent in 1980 to 3.2 percent in 1983, a drop of 10.3 points, with a pill for the unemployment peak of 10.8 percent in December 1982 and an estimate box reading sacrifice-ratio estimates near 2 to 3, honestly labelled as estimates rather than pins.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* SF1 — the ladder arithmetic: π 8 → 6 → 4 at u = 6                   */
const macro5DSF1 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 464, 224, macro5D.white, macro5D.tealInk, 1.4, 10))
  p.push(macro5DTxt(240, 28, 'the gradual ladder — π 8 → 6 → 4 (gaps 1 + 1)', 12, macro5D.ink, 'middle', '700'))
  // axes (π scale: 1 point = 16 px, π = 0 at y = 200)
  p.push(macro5DLine(70, 56, 70, 200, macro5D.ink, 1.8))
  p.push(macro5DLine(70, 200, 410, 200, macro5D.ink, 1.8))
  p.push(macro5DTxt(58, 64, 'π', 11, macro5D.tealInk, 'end', '700'))
  // the staircase: platforms at 8 / 6 / 4, drops of 2
  p.push(macro5DLine(70, 72, 150, 72, macro5D.teal, 2.4))
  p.push(macro5DLine(150, 72, 150, 104, macro5D.teal, 2.4))
  p.push(macro5DLine(150, 104, 230, 104, macro5D.teal, 2.4))
  p.push(macro5DLine(230, 104, 230, 136, macro5D.teal, 2.4))
  p.push(macro5DLine(230, 136, 310, 136, macro5D.accent, 2.4))
  p.push(macro5DDot(110, 72, macro5D.ink, 4))
  p.push(macro5DTxt(98, 66, '8', 12, macro5D.ink, 'end', '700'))
  p.push(macro5DDot(190, 104, macro5D.ink, 4))
  p.push(macro5DTxt(178, 98, '6', 12, macro5D.ink, 'end', '700'))
  p.push(macro5DDot(270, 136, macro5D.accent, 4.6))
  p.push(macro5DTxt(258, 130, '4', 12, macro5D.accent, 'end', '700'))
  // the rungs priced
  p.push(macro5DTxt(202, 92, '−2 (gap 1 × β 2)', 10.5, macro5D.warn, 'start', '600'))
  p.push(macro5DTxt(282, 124, '−2', 10.5, macro5D.warn, 'start', '600'))
  // years
  p.push(macro5DTxt(110, 216, 'year 0', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(190, 216, 'year 1', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(270, 216, 'year 2', 10.5, macro5D.tealInk, 'middle', '600'))
  // the totals bracket
  p.push(macro5DLine(330, 72, 330, 136, macro5D.warn, 1.3, '3 4'))
  p.push(macro5DTxt(352, 108, 'Δπ = 4', 12, macro5D.conn, 'start', '700'))
  p.push(macro5DTxt(352, 130, 'bill: 1 + 1 = 2', 10.5, macro5D.tealInk, 'start', '600'))
  return macro5DSvg(480, 240, 'Solution figure: the gradualist ladder walking inflation from 8 to 6 to 4 with one point of unemployment gap each year, two points of disinflation per rung, four points in total against a bill of 2 point-years.', p.join(''))
}

/* SF2 — the overshoot hazard: u = 9 lands π = 0                       */
const macro5DSF2 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 464, 224, macro5D.white, macro5D.tealInk, 1.4, 10))
  p.push(macro5DTxt(240, 28, 'the overshoot — u = 9 lands π at 0, four below the target', 12, macro5D.ink, 'middle', '700'))
  // LEFT: the gap bar (scale: 1 point-year = 30 px)
  p.push(macro5DLine(60, 200, 200, 200, macro5D.ink, 1.8))
  p.push(macro5DRect(100, 80, 70, 120, macro5D.warn, '', 0, 6))
  p.push(macro5DTxt(135, 146, '4', 13, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(135, 70, 'gap 4 point-years', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(135, 214, 'u = 9 (u_N = 5)', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DArrow(210, 140, 246, 140, macro5D.conn, 2))
  // RIGHT: the π ladder (scale: 1 point of π = 14 px, π = 0 at y = 200)
  p.push(macro5DLine(300, 60, 300, 200, macro5D.ink, 1.8))
  p.push(macro5DLine(300, 200, 430, 200, macro5D.ink, 1.8))
  p.push(macro5DTxt(288, 68, 'π', 11, macro5D.tealInk, 'end', '700'))
  p.push(macro5DDot(340, 88, macro5D.ink, 4))
  p.push(macro5DTxt(366, 92, 'π = 8', 11, macro5D.ink, 'start', '700'))
  p.push(macro5DLine(300, 144, 430, 144, macro5D.teal, 1.6, '3 4'))
  p.push(macro5DTxt(426, 138, 'target 4', 11, macro5D.tealInk, 'end', '700'))
  p.push(macro5DArrow(340, 88, 340, 198, macro5D.warn, 2.2))
  p.push(macro5DDot(340, 200, macro5D.warn, 5))
  p.push(macro5DTxt(366, 204, 'π = 0', 11, macro5D.warn, 'start', '700'))
  p.push(macro5DTxt(398, 178, '4 below', 10.5, macro5D.accent, 'middle', '700'))
  p.push(macro5DTxt(398, 192, 'target', 10.5, macro5D.accent, 'middle', '700'))
  // closing note
  p.push(macro5DTxt(240, 228, 'the extra 4 points were never ordered', 10.5, macro5D.warn, 'middle', '600'))
  return macro5DSvg(480, 240, 'Solution figure: the overshoot hazard — a gap of 4 point-years from unemployment held at 9 drives inflation from 8 all the way to 0, four points below the ordered target of 4.', p.join(''))
}

/* SF3 — the reverse-engineering bridge: SR = 6/4 = 1.5                */
const macro5DSF3 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 464, 224, macro5D.white, macro5D.tealInk, 1.4, 10))
  p.push(macro5DTxt(240, 28, 'the reverse-engineering bridge — gap 6 ÷ Δπ 4', 12, macro5D.ink, 'middle', '700'))
  // top bar: observed gap 6 point-years (scale 1 unit = 50 px)
  p.push(macro5DTxt(70, 66, 'observed cumulative gap', 10.5, macro5D.tealInk, 'start', '700'))
  p.push(macro5DRect(70, 76, 300, 44, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(220, 104, 'gap 6 point-years', 12, macro5D.white, 'middle', '700'))
  // vinculum
  p.push(macro5DLine(60, 128, 380, 128, macro5D.ink, 1.6))
  // bottom bar: observed disinflation 4 points
  p.push(macro5DRect(70, 136, 200, 44, macro5D.accent, '', 0, 6))
  p.push(macro5DTxt(170, 164, 'Δπ 4 points', 12, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(70, 198, 'observed disinflation', 10.5, macro5D.accent, 'start', '700'))
  // the recovered ratio — re-seated down-left so pill, value and units
  // all sit inside the 480×240 viewBox and the border rect
  p.push(macro5DTxt(404, 132, '=', 16, macro5D.ink, 'middle', '700'))
  p.push(macro5DPill(387, 144, 'SR = 1.5', macro5D.structure, 13))
  p.push(macro5DTxt(424, 182, 'one and a half', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(424, 197, 'point-years', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(424, 213, 'per point of π', 10.5, macro5D.tealInk, 'middle', '600'))
  // honesty note — shifted left clear of the units lines
  p.push(macro5DTxt(190, 216, 'read backward from the data — an estimate trail, not a pin', 10.5, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(480, 240, 'Solution figure: the reverse-engineering bridge — an observed cumulative gap of 6 point-years set over an observed disinflation of 4 points recovers a sacrifice ratio of 1.5, read backward from the data.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */

export const lessonMacro5A: Lesson = {
  id: 'macro-ad-assembled',
  number: '5.1',
  title: 'AD Assembled',
  concepts: [
    'the aggregate demand curve',
    'the Keynes effect',
    'the chained IS-LM solve',
    'the AD shift registers',
    'the real-balance channel',
    'the fiscal-vs-monetary shift anatomy',
  ],
  objectives: [
    'After this lesson you can chain the IS solve through the price-moving LM curve and derive the AD curve $Y = 1800 + 1000/P$, quoting its asymptote 1800.',
    'After this lesson you can read the AD table both ways: income at a price level (AD(0.8) = 3050) and price at an income (P = 1.25 at Y = 2600), with the chained $r = 18 - 10/P$ riding along.',
    'After this lesson you can walk the Keynes-effect ladder rung by rung — M/P, r, I, ΔY = 4 × 62.5 = 250 — for a fall in P from 1 to 0.8.',
    'After this lesson you can derive both shift registers: fiscal AD′: Y = 2000 + 1000/P (+200 at every P, promise 400, haircut 200) and monetary AD″: Y = 1800 + 1250/P (dY/dM = 1 at P = 1).',
    'After this lesson you can name the three channels behind the downward slope (Keynes, real-balance/Pigou, exchange-rate) and dodge the two classic exam slips.',
  ],
  prerequisites: ['macro-isl-is-derived', 'macro-isl-lm-derived'],
  sources: ['keynes-1936-general-theory', 'ncert-macro-xii-income-determination'],
  blocks: [
    { kind: 'para', text: 'One hot afternoon, Dev runs a lemonade stand. He prints little price tags. At 2 rupees a cup, the queue stretches down the street. At 10 rupees a cup, the street is empty. Price down, cups sold up. Price up, cups sold down. Now zoom out. Make the stand a whole country. Make the price tag a price level $P$ — one tag that sits on EVERYTHING: dosas, haircuts, bricks, bus rides. And make the cups sold the total spending on everything the country makes. That zoomed-out picture is the most important new curve in this whole book.' },
    { kind: 'para', text: 'Chapter 4 built two machines that shared one dial. The goods machine turned a dial setting into an income. The money machine turned income back into a dial setting. Spin the dial — the interest rate $r$ — to any value, and the two machines together agreed on exactly one income $Y$. At dial setting 8 they agreed on 2800. That cross (8, 2800) was the star of chapter 4. But both machines sat in a frozen world: prices never moved. The price level was nailed to 1. This lesson thaws it. We let $P$ move and watch both machines wobble together.' },
    { kind: 'para', text: 'One new number joins the cast. Call it $M$ — **nominal money**, the number of rupees circulating: notes, coins, bank balances. World W, the world of this entire chapter, is exactly world V with $M = 1000$ written on it. Nothing else changes. Because chapter 4 worked at $P = 1$, the economy\u2019s real balances $M/P$ were 1000 all along — the new number was hiding in plain sight. So the ch.4 cross (8, 2800) IS world W\u2019s $P = 1$ point. Keep that receipt in your pocket. It is our continuity test for the whole lesson.' },
    { kind: 'callout', tone: 'definition', title: 'Aggregate demand (AD), formally', text: 'An economy is said to have an **aggregate demand curve (AD)** — the total planned spending on all goods and services at each price level — when every price level $P$ is paired with the ONE income $Y$ at which the goods market AND the money market clear together. For world W that pairing is the hyperbola $Y = 1800 + 1000/P$, with the interest rate $r = 18 - 10/P$ riding the chain and the inverse read $P = 1000/(Y - 1800)$ going backwards. In five-year-old words: AD is the whole country\u2019s lemonade-stand line. Slide the one big price tag, and AD tells you how much stuff everybody buys once both machines stop wobbling and settle.' },
    { kind: 'heading', text: 'Why the Price Level Moves the LM Curve' },
    { kind: 'para', text: 'Start with the money machine, because $P$ grabs it first. Chapter 4\u2019s money market balanced money demand against money supply. Demand was the line $L = 0.5Y - 50r$: people hold money for spending (more income, more cash wanted) and for luck (lower rates, more cash held). Supply was written $M/P = 1000$. That fraction is the honest part. $M$ is how MANY rupees there are. $P$ is the price tag on everything. $M/P$ — **real balances**, the buying power of those rupees — is what the money actually buys. Rupees are shells. $M/P$ is the nut inside.' },
    { kind: 'para', text: 'A toy shows it. You keep a 100-rupee note in a jar. If a dosa costs 10, your jar buys 10 dosas. If dosa prices double to 20, the same note buys 5. Your money did not change. Its POWER halved. Now scale up: the country\u2019s jar holds $M = 1000$. At $P = 1$ it buys 1000-worth. At $P = 2$ it buys 500-worth. At $P = 0.5$ it buys 2000-worth. Same notes, different power. And it is the POWER — real balances — that the money market actually rations.' },
    { kind: 'para', text: 'Now the wobble. The money market clears when the real balances people want to hold EQUAL the real balances that exist: $0.5Y - 50r = 1000/P$. At $P = 1$ this is exactly chapter 4\u2019s equation. But change $P$ and the right side moves — so the whole LM curve moves with it. Solve for $Y$: $Y = 2000/P + 100r$. Every price level now owns its own LM curve. $P = 1$ gives $Y = 2000 + 100r$, the old friend. $P = 2$ gives $Y = 1000 + 100r$: the jar buys less, so the money market gets stingier at every income. $P = 0.5$ gives $Y = 4000 + 100r$: fatter balances, looser money.' },
    { kind: 'para', text: 'Here is the continuity receipt, and it is worth framing. At $P = 1$, world W\u2019s money market reads $0.5Y - 50r = 1000$ — literally chapter 4\u2019s LM. So world W\u2019s $P = 1$ LM curve IS chapter 4\u2019s LM curve, and the joint cross (8, 2800) chapter 4 computed IS world W\u2019s equilibrium at $P = 1$. Chapter 5 does not replace chapter 4. Chapter 5 hangs chapter 4 on one peg of a moving rack. The peg labelled $P = 1$ holds the old picture, pixel for pixel.' },
    { kind: 'callout', tone: 'insight', title: 'One new number, one whole new question', text: 'World W adds exactly ONE number to chapter 4: nominal money $M = 1000$. But it converts the money market from one fixed line into a FAMILY of lines — one LM curve per price level. Each LM crosses the fixed IS at a different point. Collect the crossings, pair each with its $P$, and a brand-new object traces itself: the AD curve. That is the whole lesson in one breath. $P$ moves LM. LM moves the joint cross. The crossings, swept across all $P$, ARE aggregate demand.' },
    { kind: 'table', caption: 'The rack of LM curves: each price level owns one LM line, and each crosses the fixed IS at its own point (r, Y) — the raw material of the AD table', head: ['Price level P', 'Real balances M/P = 1000/P', 'LM curve at this P', 'LM crosses IS at (r, Y)'], rows: [
      ['0.625', '1600', 'Y = 3200 + 100r', '(2, 3400)'],
      ['0.8', '1250', 'Y = 2500 + 100r', '(5.5, 3050)'],
      ['1', '1000', 'Y = 2000 + 100r', '(8, 2800)'],
      ['1.25', '800', 'Y = 1600 + 100r', '(10, 2600)'],
      ['2', '500', 'Y = 1000 + 100r', '(13, 2300)'],
    ] },
    { kind: 'heading', text: 'The Chained Solve: One Curve from Two Markets' },
    { kind: 'para', text: 'Time to chain the machines. The goods machine hands us a rule. At any income $Y$, the interest rate that makes planned spending exactly equal output is $r = (3600 - Y)/100$ — that is the IS curve read sideways. The money machine hands us another rule. At any price $P$, income and the dial must satisfy $0.5Y - 50r = 1000/P$. Notice the hinge: $r$ appears in BOTH rules. One dial connects two markets. So feed the goods rule INTO the money rule. The dial cancels out. What remains is a straight pairing between $Y$ and $P$ — the new curve.' },
    { kind: 'derivation', title: 'Chaining IS through LM: the AD curve of world W', statement: 'Goods market: $Y = 3600 - 100r$ (chapter 4). Money market at price $P$: $0.5Y - 50r = 1000/P$ with $M = 1000$. Eliminate $r$ and find $Y$ as a function of $P$.', steps: [
      { label: 'Read IS sideways', formula: 'r = \\frac{3600 - Y}{100}', explanation: 'The IS curve turned around: the goods market\u2019s answer to "which dial setting goes with this income?"' },
      { label: 'Substitute into the money market', formula: '0.5Y - 50\\cdot\\frac{3600 - Y}{100} = \\frac{1000}{P}', explanation: 'Both markets must hold at the SAME $(Y, r)$ — one dial, one setting, shared by the two machines.' },
      { label: 'Simplify the left side', formula: '0.5Y - 0.5(3600 - Y) = Y - 1800', explanation: 'Half of Y minus half of (3600 − Y): the halves of Y add back up, and a constant 1800 drops out.' },
      { label: 'Solve for Y', formula: 'Y - 1800 = \\frac{1000}{P}', explanation: 'The chained receipt: income minus 1800 equals real balances. This one line is the heart of the lesson.' },
      { label: 'Read the curve', formula: 'Y = 1800 + \\frac{1000}{P}', explanation: 'Aggregate demand: income as a function of the price level. A hyperbola — never a straight line.' },
    ], result: '$Y = 1800 + 1000/P$ — the AD curve of world W, with $r = 18 - 10/P$ riding along the chain and the inverse read $P = 1000/(Y - 1800)$ returning the price for any income.' },
    { kind: 'para', text: 'Two companion reads fall out of the same chain, and you should know all three faces by heart. The interest rate along the chain: push the AD income back through IS — $r = (3600 - 1800 - 1000/P)/100 = 18 - 10/P$. The inverse read: flip $Y - 1800 = 1000/P$ around — $P = 1000/(Y - 1800)$ names the price level that supports any given income. Same chain, three costumes: $Y$ on $P$, $r$ on $P$, and $P$ on $Y$. Exams can ask for any one of them; the other two are always one substitution away.' },
    { kind: 'para', text: 'Now the shape — and it is strange, so look slowly. The curve $Y = 1800 + 1000/P$ is a hyperbola. It has a floor it never touches. As $P$ grows huge, the fraction $1000/P$ shrinks toward nothing, so $Y$ settles toward 1800. That floor — the **asymptote**, a line the curve leans on forever without reaching — sits at exactly 1800. Why there? At income 1800 the goods rule names $r = 18$, and money demand is $0.5 \\times 1800 - 50 \\times 18 = 900 - 900 = 0$. Starved of buying power, the economy would want to hold NO money at all. Below 1800 the chain simply cannot support any spending at all — so the curve leans on that floor but never lands.' },
    { kind: 'para', text: 'The other end is the mirror image. As $P$ dives toward zero, $1000/P$ explodes, and AD\u2019s income runs off to the right forever. Cheap money is rocket fuel for spending. So the curve is steep at the bottom and flat at the top, hugging its wall at 1800. In every textbook you will ever open, that bowed shape is the picture of AD. Now you know exactly which fraction bends it: the $1000/P$ — real balances doing the rationing.' },
    { kind: 'para', text: 'A quick word on what the asymptote is NOT. It is not full employment (that number, 3050, belongs to lesson 5.2\u2019s supply side). It is not the multiplier times anything (that gave us 3600 and 4000 on IS). It is purely a money-market verdict: the income at which the chained economy would demand zero real balances. Keep the three numbers sorted — 1800 the asymptote, 2800 the $P = 1$ anchor, 3050 the full-employment row the table already touches — and half the exam traps in this chapter dissolve.' },
    { kind: 'heading', text: 'Reading the AD Table' },
    { kind: 'para', text: 'Enough algebra for a moment. Time to read the curve like a bus timetable. Pick a price. The curve hands you an income and, free of charge, the dial setting that comes with it. Five prices cover every corner of our world: a cheap one (0.625), two middling ones (0.8 and 1), a dear one (1.25) and a dear one doubled (2). Figure 1 draws the whole curve with its five pinned stops, and the dashed wall at 1800 is the asymptote from section 2.' },
    { kind: 'figure', caption: 'Figure 1 · The AD curve of world W: the hyperbola Y = 1800 + 1000/P with its five pinned table points, the dashed asymptote wall at Y = 1800, and the P = 1 anchor at (2800, 1) — chapter 4\u2019s cross, hanging on the moving rack.', svg: macro5AFig1() },
    { kind: 'para', text: 'Read Figure 1 from the top right and slide down. Prices fall, income rises — the whole country\u2019s lemonade law, now with the money market inside the story. Notice the curve\u2019s posture: nearly flat as it leans on the asymptote wall near the top, then plunging steeply at the bottom. Small price cuts at low P buy enormous income; small price rises at high P cost little. The fraction $1000/P$ is steepest exactly where P is smallest.' },
    { kind: 'table', caption: 'The AD table of world W: five price levels, five complete joint equilibria — and the spending audit C + I + G = Y closes on every row', head: ['Price level P', 'Real balances M/P', 'Income Y = 1800 + 1000/P', 'Dial r = 18 − 10/P', 'I = 550 − 25r', 'C = 200 + 0.75(Y − T)'], rows: [
      ['0.625', '1600', '3400', '2', '500', '2600'],
      ['0.8', '1250', '3050', '5.5', '412.5', '2337.5'],
      ['1', '1000', '2800', '8', '350', '2150'],
      ['1.25', '800', '2600', '10', '300', '2000'],
      ['2', '500', '2300', '13', '225', '1775'],
    ] },
    { kind: 'para', text: 'Now read the table across, row by row, because every row is a WHOLE economy in miniature. Take the middle row: $P = 1$, real balances 1000, dial at 8, income 2800 — chapter 4\u2019s cross, exactly as promised. Investment there is 350 and consumption 2150. Audit it: $2150 + 350 + 300 = 2800$. Goods clear. And the money market: $0.5 \\times 2800 - 50 \\times 8 = 1400 - 400 = 1000 = M/P$. Money clears. Every other row passes the same two-part audit — try the P = 2 row: $1775 + 225 + 300 = 2300$ and $1150 - 650 = 500$. The AD curve is not a guess about spending. It is the one income per price at which BOTH audits pass.' },
    { kind: 'para', text: 'One more habit to build: read the table BACKWARDS. Given income 2600, which price supports it? The inverse read answers: $P = 1000/(2600 - 1800) = 1000/800 = 1.25$. Given 2300: $P = 1000/500 = 2$. The forward read and the backward read are the same curve wearing different hats, and exam papers gleefully ask for the backwards one because it needs the asymptote subtracted FIRST.' },
    { kind: 'callout', tone: 'insight', title: 'Why AD slopes down — three channels, two living here', text: 'Slide P down the table and income climbs. WHY? Three channels carry the push, and honest books name all three. Channel one, the **Keynes effect** — the interest-rate channel: a lower P fattens real balances, the money market loosens, r falls, investment wakes up, and the multiplier stretches the whole push. Section 4 walks its every rung. Channel two, the **real-balance effect** (the **Pigou effect**): a lower P makes cash-holders directly richer in what their money buys, so consumption itself rises. Our linear world keeps C frozen for clean arithmetic, but the channel is real and exam-famous. Channel three, the **exchange-rate channel**: cheaper home goods redirect foreign demand. Our book is a closed economy, so we name this channel and park it honestly for the open-economy book. Two channels live here, one is named and parked — that is the full honest count.' },
    { kind: 'callout', tone: 'warn', title: 'The two classic slips on the AD curve', text: 'Slip one: reading AD like a single-market demand curve — "P is the price of dosas, so of course less is bought". Wrong mechanism. AD\u2019s tilt is NOT people swapping dosas for idlis as relative prices change. It is the money market\u2019s $1000/P$ rationing buying power and moving the dial r. A market demand curve holds other prices fixed; AD holds POLICY fixed while every price moves together. Slip two: quoting a $(Y, P)$ pair off AD and forgetting the dial. Every AD point is a full triple — income, dial, price — chained by $r = 18 - 10/P$. Exams love demanding the third member of the triple precisely because slack answers drop it.' },
    { kind: 'heading', text: 'The Keynes-Effect Chain, Rung by Rung' },
    { kind: 'para', text: 'Now zoom into ONE move down the table: the price level falls from 1 to 0.8, and income rises from 2800 to 3050. Section 3 named the channel — the Keynes effect. Here we climb its ladder rung by rung, because the ladder itself is the exam question. Nothing in the economy changed except the price tag. Watch what the two machines do with it, one step at a time.' },
    { kind: 'example', title: 'The Keynes-effect ladder: P falls 1 → 0.8, one rung at a time', steps: [
      'Split: the shock lands in the money market first — the jar of money does not change, but its power does.',
      'Rung 1 — the jar fattens: $M/P = 1000/0.8 = 1250$. The same 1000 rupees now buy 25% more stuff.',
      'Rung 2 — the dial drops: the fatter balances clear the money market at the chained dial $r = 18 - 10/0.8 = 18 - 12.5 = 5.5$. Down from 8.',
      'Rung 3 — investment wakes: $I = 550 - 25 \\times 5.5 = 550 - 137.5 = 412.5$. Up from 350 — a gain of $\\Delta I = +62.5$.',
      'Rung 4 — the multiplier stretches it: $\\Delta Y = 4 \\times 62.5 = 250$.',
      'Rung 5 — the landing: $2800 + 250 = 3050$ — exactly the AD(0.8) row of the table. Every rung exact.',
      'Check the landing from the spending side: $C = 200 + 0.75 \\times 2850 = 2337.5$, $I = 412.5$, $G = 300$ — planned spending $2337.5 + 412.5 + 300 = 3050$. Goods clear. And the money market: $0.5 \\times 3050 - 50 \\times 5.5 = 1525 - 275 = 1250 = M/P$. Money clears too.',
      'Hence the Keynes effect is a five-rung chain — P down, M/P up, r down, I up, Y up by the multiplier — and it lands on ΔY = 250 = 4 × 62.5, dead on the AD table.',
    ], answer: 'ΔY = 250 = 4 × 62.5' },
    { kind: 'para', text: 'Notice what did NOT move. Government spending stayed 300. Taxes stayed 200. The consumption line, the multiplier, the investment schedule — all frozen. Only P moved, and the economy slid ALONG its own AD curve from (2800, 1) to (3050, 0.8). That is the crucial verb distinction of this lesson: movements ALONG the curve are caused by P itself. When something else moves — G or M — the whole curve shifts. Section 5 handles those shifts, and keeping the two verbs straight is worth easy marks.' },
    { kind: 'para', text: 'Notice one more subtle thing about rung 2. Nobody "cut interest rates" in this story. There was no central-bank announcement. The dial fell because fatter real balances MUST be held by somebody, and the only way the economy agrees to hold 1250-worth is a lower r (plus the higher Y the lower r eventually brings). The money market does the cutting automatically, silently, rung by rung. That is what makes the Keynes effect a MARKET mechanism rather than a policy lever — and why it operates every time prices move, policy or no policy.' },
    { kind: 'figure', caption: 'Figure 2 · The chaining construction: two LM positions — P = 1 (Y = 2000 + 100r) and P = 2 (Y = 1000 + 100r) — cross the fixed IS at (8, 2800) and (13, 2300); those two crossings become two pinned points of the AD curve.', svg: macro5AFig2() },
    { kind: 'para', text: 'Figure 2 is the machine that generated the whole table, drawn for two of its prices. Each LM in the rack crosses the single IS line exactly once. Slide P from 1 up to 2 and the crossing slides DOWN the IS line — from (8, 2800) to (13, 2300): income falls, the dial rises. Slide P the other way and the crossing climbs up-left: income rises, the dial falls. As P sweeps its whole range, the crossing sweeps the whole IS line. That sweep, plotted against P, IS the AD curve — and that is why every AD point drags its own dial setting along.' },
    { kind: 'para', text: 'So the ladder in the example and the construction in the figure are the same engine at two zoom levels. The ladder walks one row of the table (P 1 → 0.8). The figure shows what happens between rows (the crossing gliding along IS as P turns the rack). Together they answer the two exam phrasings — "trace the effect of a fall in P" (walk the ladder) and "show how the AD curve is derived" (sweep the crossings). Same machine, two camera angles.' },
    { kind: 'callout', tone: 'insight', title: 'The ladder compressed into one sentence', text: 'The **Keynes effect**: P down → M/P up → r down → I up → Y up, amplified by the multiplier. Five rungs, one sentence, and every rung has a number in world W: 1000 → 1250, 8 → 5.5, 350 → 412.5, 4 × 62.5 = 250. Keynes (1936) built this chain against the old classical claim that price cuts cure slumps by themselves. The chain says price cuts DO move income — but only through the money market and investment. If any rung jams (r already near zero, or investment deaf to r), the ladder stalls. Lesson 5.3\u2019s Phillips arithmetic and lesson 5.4\u2019s disinflation costs are downstream of exactly this channel.' },
    { kind: 'heading', text: 'Moving the Whole Curve: the Shift Registers' },
    { kind: 'para', text: 'Everything so far slid ALONG the curve — P itself did the moving. Now policy picks the curve up and MOVES it. Two levers exist in world W, and they shift AD differently. The beauty is that we need no new machine. The chained solve of section 2 does both shifts; we just change one input each time and re-run the three moves.' },
    { kind: 'para', text: 'Lever one: fiscal. Government spending rises by $\\Delta G = +100$, so G goes 300 → 400. Chapter 4 already told you what that does to the goods machine: autonomous spending jumps 900 → 1000, and the IS schedule shifts to $Y = 4000 - 100r$. Now re-run the chain. The goods rule sideways becomes $r = (4000 - Y)/100$. Feed it into the money market: $0.5Y - 0.5(4000 - Y) = 1000/P$ simplifies to $Y - 2000 = 1000/P$. So the fiscal AD curve is $Y = 2000 + 1000/P$. Same hyperbola, new asymptote: the floor moved 1800 → 2000, and the whole curve sits exactly 200 to the right at EVERY price level.' },
    { kind: 'para', text: 'But hold on — chapter 4 promised +400, not +200. The multiplier 4 times ΔG = 100 is 400, and IS did move 400. Where did half the promise go? To the dial. At $P = 1$ the new crossing sits at $r = (4000 - 3000)/100 = 10$, not 8. Government borrowing tightened the money market, investment fell from 350 to $550 - 250 = 300$, and the multiplier stretched that $-50$ into a $-200$ haircut. Promise 400, haircut 200, actual 200 — the triplet you met in chapter 4, now stamped onto the AD curve. Economists call this **crowding out** — government spending elbowing private investment aside through a higher dial.' },
    { kind: 'figure', caption: 'Figure 3 · The fiscal shift register: ΔG = +100 moves AD to AD′: Y = 2000 + 1000/P — a horizontal push of exactly +200 at every price level (arrows at P = 1, 0.8 and 2); the asymptote moves 1800 → 2000, and the promise 400 shrinks to an actual 200 through the dial.', svg: macro5AFig3() },
    { kind: 'para', text: 'Figure 3 shows the signature of a fiscal shift: parallel hyperbolas, constant horizontal gap. Read the arrows — +200 at P = 1, +200 at P = 0.8, +200 at P = 2. Constant. The fiscal lever pushes the SAME distance at every price, because it works through the goods market\u2019s intercept (1800 → 2000) and the intercept is P-independent. The dial\u2019s tax is already inside the 200: the curve-difference is what survives AFTER the money market has tightened and investment has been crowded.' },
    { kind: 'para', text: 'Lever two: monetary. The money supply rises by $\\Delta M = +250$, so M goes 1000 → 1250. Nothing in the goods machine moves — IS stays $Y = 3600 - 100r$. Only the money market\u2019s right side changes: real balances become $1250/P$. Re-run the chain: $0.5Y - 50r = 1250/P$ with the SAME goods rule simplifies to $Y - 1800 = 1250/P$. So the monetary AD curve is $Y = 1800 + 1250/P$. Same asymptote 1800 — at sky-high prices both curves starve down to the same floor — but every point of the curve sits further right, and the gap GROWS as P falls.' },
    { kind: 'para', text: 'How big is the monetary shift? At $P = 1$: income 2800 → 3050, exactly $+250 = \\Delta M$. At $P = 0.8$: 3050 → 3362.5 — that is $+312.5$, BIGGER than at P = 1. The shift equals $\\Delta M/P$, so cheaper prices amplify it. And the per-rupee read at P = 1: $\\Delta Y/\\Delta M = 250/250 = 1$ — one rupee of new money buys one rupee of income at the old price peg. No haircut here. No government borrowing means no first-stage dial squeeze; in fact the dial FALLS from 8 to 5.5. The Keynes-effect ladder of section 4 is precisely this monetary shift, walked one rung at a time — same landing (3050, r = 5.5), two different doors.' },
    { kind: 'para', text: 'That two-doors coincidence is worth a slow look, because it is the deep symmetry of the lesson. Door one: P falls 1 → 0.8 with M fixed — the economy moves ALONG the old AD curve and lands at Y = 3050, r = 5.5. Door two: M rises to 1250 with P fixed at 1 — the AD curve SHIFTS and lands at Y = 3050, r = 5.5. Identical destination, identical dial. The money market cannot tell HOW its real balances fattened — falling prices and rising M do the same thing to $M/P$. That is why the ladder and the shift are the same arithmetic wearing different clothes.' },
    { kind: 'figure', caption: 'Figure 4 · The monetary shift register: ΔM = +250 moves AD to AD″: Y = 1800 + 1250/P — +250 at P = 1 but +312.5 at P = 0.8; the asymptote stays 1800, dY/dM = 1 at P = 1, and the dial falls 8 → 5.5 (no crowding-out haircut).', svg: macro5AFig4() },
    { kind: 'table', caption: 'The shift-comparison register: two levers, one machine — actual shifts at two price levels, the promise, and the anatomy of the gap', head: ['Shift', 'New AD curve', 'ΔY at P = 1', 'ΔY at P = 0.8', 'Promise', 'Anatomy'], rows: [
      ['Fiscal: ΔG = +100', 'Y = 2000 + 1000/P', '+200 (2800 → 3000)', '+200 (3050 → 3250)', '400 = 4 × 100', 'haircut 200: r 8 → 10, I 350 → 300'],
      ['Monetary: ΔM = +250', 'Y = 1800 + 1250/P', '+250 (2800 → 3050)', '+312.5 (3050 → 3362.5)', '250 at P = 1 (dY/dM = 1)', 'no haircut: dial falls 8 → 5.5'],
    ] },
    { kind: 'para', text: 'The table compresses the whole section into four receipts. Fiscal: constant shift, haircut inside it, asymptote moves. Monetary: growing shift (bigger at lower P), no haircut, asymptote stays. If an exam asks "which lever is more powerful?", insist on a per-rupee denominator before answering. Per rupee of instrument: a 100-rupee fiscal push buys 200 of income (2 rupees of income per rupee), while a 250-rupee monetary push buys 250 at P = 1 (1 rupee per rupee) — so fiscal wins per rupee, and its win is exactly the haircut story in reverse. Quote the receipts, name the haircut, state your denominator. That three-part answer is unmarkable — in the good sense.' },
    { kind: 'callout', tone: 'warn', title: 'The crowding-out slip — the most examinable trap in the lesson', text: 'The trap: "ΔG = +100 shifts AD right by 400." The 400 is the PROMISE — what IS shifts by. The AD receipt is 200, because the chained money market raises the dial (8 → 10 at P = 1) and squeezes investment (350 → 300), which the multiplier turns into a 200 haircut: 400 − 200 = 200. The mirror-image slip: claiming monetary shifts suffer the same haircut. They do not — no borrowing, no squeeze; at P = 1 the dial FALLS and dY/dM = 1. And a third, sneakier slip: saying the fiscal shift is "200 because of the multiplier". No — the multiplier alone gives 400; the 200 survives only AFTER the haircut. Write the triplet in this order and you cannot slip: promise 400, haircut 200, actual 200.' },
    { kind: 'example', title: 'Verify the fiscal AD point (P = 1, Y = 3000) from the spending side', steps: [
      'Split: the claim is that at P = 1 with G = 400, both markets clear at Y = 3000 with the dial at r = 10.',
      'Money market first: $0.5 \\times 3000 - 50 \\times 10 = 1500 - 500 = 1000 = 1000/1$ — real balances clear.',
      'Now the spending side: consumption is $C = 200 + 0.75 \\times (3000 - 200) = 200 + 2100 = 2300$.',
      'Take investment at the new dial: $I = 550 - 25 \\times 10 = 300$; planned spending is $2300 + 300 + 400 = 3000$ — goods clear.',
      'Check the haircut from the counterfactual: with the dial frozen at 8, I would stay 350 and income would sit at $2800 + 400 = 3200$ — but the chained dial is 10, choking 50 off I, and $4 \\times (-50) = -200$ lands income on 3000.',
      'Hence AD′(1) = 3000, verified from both markets — promise 400, haircut 200, actual 200, all three visible in one check.',
    ], answer: 'Y = 3000 at P = 1 on AD′' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Deriving AD from chained IS-LM is a fixed rotation in CUET economics and CBSE class 12 applied macroeconomics, a staple of UGC-NET Economics unit 2, a regular IES paper item, and the standard "derive the AD curve" task in A-Level and IB economics. The drill is always the same three moves: (1) write the money market at general P, $0.5Y - 50r = M/P$; (2) read IS sideways, $r = (3600 - Y)/100$; (3) substitute and simplify to the receipt $Y - 1800 = M/P$, then quote the curve $Y = 1800 + 1000/P$. Follow-ups rotate through a short list: the chained dial at a given P ($r = 18 - 10/P$, so r = 13 at P = 2); the inverse read ($P = 1000/(Y - 1800)$, so P = 1.25 at Y = 2600); the shift sizes (fiscal +200 at every P with the crowding-out anatomy, monetary +250 at P = 1 with dY/dM = 1); and the Keynes ladder rungs (250 = 4 × 62.5). IES and UGC-NET like a variant with a different M — the general receipt $Y = 1800 + M/P$ answers every variant without re-deriving. Speed habit: write the receipt FIRST, then any row of the table is one division away.' },
    { kind: 'formula', name: 'The AD curve of world W', latex: 'Y = 1800 + \\frac{1000}{P}', note: 'chained from IS $Y = 3600 - 100r$ and LM $0.5Y - 50r = 1000/P$; asymptote 1800; table rows 3400/3050/2800/2600/2300 at P = 0.625/0.8/1/1.25/2' },
    { kind: 'formula', name: 'The chained dial', latex: 'r = 18 - \\frac{10}{P}', note: 'the interest rate riding the chain: r = 8 at P = 1 (chapter 4\u2019s setting), r = 2 at P = 0.625, r = 13 at P = 2' },
    { kind: 'formula', name: 'The inverse read', latex: 'P = \\frac{1000}{Y - 1800}', note: 'the price level supporting any chained income: Y = 2600 → P = 1.25; Y = 2300 → P = 2 — subtract the asymptote FIRST' },
    { kind: 'formula', name: 'The general chained receipt', latex: 'Y - 1800 = \\frac{M}{P} \\;\\Longleftrightarrow\\; Y = 1800 + \\frac{M}{P}', note: 'one receipt, every money supply: M = 1000 gives the lesson\u2019s curve, M = 1250 gives the monetary shift $Y = 1800 + 1250/P$' },
    { kind: 'formula', name: 'The fiscal shift register', latex: '\\text{AD}_{\\Delta G}:\\; Y = 2000 + \\frac{1000}{P}', note: '+200 at EVERY P — promise 400 = 4 × 100, haircut 200 = 4 × 50 (dial 8 → 10, I 350 → 300 at P = 1): crowding out' },
    { kind: 'formula', name: 'The monetary shift register and dY/dM', latex: '\\text{AD}_{\\Delta M}:\\; Y = 1800 + \\frac{1250}{P}, \\qquad \\frac{\\Delta Y}{\\Delta M}\\Big|_{P=1} = 1', note: '+250 at P = 1, +312.5 at P = 0.8 — the shift is ΔM/P, no haircut, dial falls 8 → 5.5' },
    { kind: 'equation', latex: '0.5Y - 50r = \\frac{M}{P} \\quad \\text{with} \\quad r = \\frac{3600 - Y}{100} \\;\\Longrightarrow\\; Y - 1800 = \\frac{M}{P}', note: 'the whole lesson in one line: thread the goods rule through the money rule and aggregate demand condenses out' },
    { kind: 'terms', items: [
      { term: 'Aggregate demand (AD)', def: 'the income that clears BOTH markets at each price level; world W: $Y = 1800 + 1000/P$, a hyperbola above the asymptote 1800' },
      { term: 'Nominal money M', def: 'the number of rupees circulating — world W pins M = 1000; chapter 5\u2019s one new number' },
      { term: 'Real balances (M/P)', def: 'the buying power of the money supply — what the rupees actually buy at price level P; the nut inside the shell' },
      { term: 'LM at a price level', def: 'the money-market clearing line at that P: $Y = 2000/P + 100r$ in world W — one curve per price, a whole rack of them' },
      { term: 'The chained solve', def: 'reading IS sideways ($r = (3600 - Y)/100$) and feeding it into the money market to eliminate the dial — two markets, one curve' },
      { term: 'The Keynes effect', def: 'P down → M/P up → r down → I up → Y up, amplified by the multiplier; world W\u2019s receipt: 250 = 4 × 62.5' },
      { term: 'The real-balance (Pigou) effect', def: 'a lower P makes cash-holders directly richer, lifting consumption; named here, kept outside our linear C for clean arithmetic' },
      { term: 'The exchange-rate channel', def: 'the third classic AD channel, working through trade prices; named and parked honestly for the open-economy book' },
      { term: 'Crowding out', def: 'a fiscal push raises the dial and squeezes investment: promise 400, haircut 200, actual 200 at every price level' },
      { term: 'Asymptote', def: 'the floor Y = 1800 the AD hyperbola leans on but never touches — the income where chained money demand would fall to zero' },
      { term: 'Movement along vs shift', def: 'P itself moving slides the economy ALONG the curve; G or M moving SHIFTS the whole curve — two verbs, two mechanisms' },
    ] },
    { kind: 'para', text: 'A closing orientation before the drills. You now own one blade of the chapter\u2019s scissors. The AD curve pairs every price level with the income that clears both markets — but it never PICKS the pair. Nothing on the curve alone tells you whether world W lives at (2300, 2) or (2800, 1) or (3400, 0.625). Choosing the living point needs the supply side: what prices firms actually charge as output changes. That is lesson 5.2\u2019s entire job — three supply stories pinned to this same world W (a Keynesian floor at P = 1, a classical vertical at full employment 3050, an expectations-graded SRAS between them), crossed with the very AD curve you just derived. And notice the number 250 that kept appearing here — the Keynes ladder\u2019s ΔY, 3050 − 2800. It is the recessionary gap lesson 5.2 will name, and the exact size of the monetary shift at P = 1. Nothing you built is disposable. Lesson 5.2 is this lesson\u2019s other half.' },
    { kind: 'quiz', title: 'Self-check — the AD curve', items: [
      { q: 'On the AD curve of world W, $Y = 1800 + 1000/P$: which income does the curve pair with the price level P = 1?', options: ['2600', '3050', '2800', '3400', '2300'], answer: 2, explain: 'AD(1) = 1800 + 1000/1 = 2800, option C at index 2 as pinned — and it must be: P = 1 is chapter 4\u2019s world, where real balances were 1000 and the joint cross sat at (8, 2800). Option A (2600) is the P = 1.25 row; option B (3050) is the P = 0.8 row; option D (3400) is the P = 0.625 row; option E (2300) is the P = 2 row. Guard: 1800 is the asymptote, not the answer at P = 1 — always add the term 1000/P before reading off.' },
      { q: 'As the price level P grows very large, the AD curve $Y = 1800 + 1000/P$ settles toward which income floor — the asymptote it never touches?', options: ['2800', '2000', '3600', '1000', '1800'], answer: 4, explain: 'As P grows huge the term 1000/P shrinks to nothing, so Y leans on 1800 — option E at index 4 as pinned; the curve never reaches it because 1000/P is positive for every finite P. Option A (2800) is the P = 1 point, not a floor; option B (2000) belongs to the FISCAL-shift curve AD′, whose asymptote moved; option C (3600) is the IS intercept at r = 0; option D (1000) is M itself, not an income. Why 1800: it is the income at which chained money demand would fall to zero — beyond it, no spending is supportable.' },
      { q: 'Government spending rises ΔG = +100 in world W (IS moves to 4000 − 100r). At EVERY price level, the AD curve shifts right by:', options: ['+400', '+200', '+100', '+250', '+800'], answer: 1, explain: 'Re-running the chained solve with the new goods rule gives AD′: Y = 2000 + 1000/P — a shift of exactly +200 at every P, option B at index 1 as pinned. Option A (+400) is the PROMISE — 4 × 100, what IS shifts — forgetting the crowding-out haircut: at P = 1 the dial rises 8 → 10, investment falls 350 → 300, and 4 × 50 = 200 of income is choked off. Option C (+100) forgets the multiplier; option D (+250) is the MONETARY shift for ΔM = +250 at P = 1; option E (+800) doubles the promise. The exam-safe triplet: promise 400, haircut 200, actual 200.' },
      { q: 'Using the inverse read of world W\u2019s AD chain, which price level supports an equilibrium income of Y = 2600?', options: ['1', '0.8', '2', '1.25', '0.625'], answer: 3, explain: 'Subtract the asymptote first, then divide: P = 1000/(2600 − 1800) = 1000/800 = 1.25 — option D at index 3 as pinned. Check it forwards: 1800 + 1000/1.25 = 1800 + 800 = 2600. Option A (1) supports 2800; option B (0.8) supports 3050; option C (2) supports 2300; option E (0.625) supports 3400. Classic wrong turn: dividing 1000 by 2600 and forgetting the asymptote — that yields about 0.385, a price level in no row of the table. The asymptote subtraction comes FIRST.' },
      { q: 'In the Keynes-effect chain, P falls 1 → 0.8, the dial drops 8 → 5.5, and investment rises 350 → 412.5. The total income response ΔY is:', options: ['250 = 4 × 62.5', '62.5', '1000 = 4 × 250', '500', '25'], answer: 0, explain: 'The investment rung is ΔI = 412.5 − 350 = +62.5, and the multiplier stretches it: ΔY = 4 × 62.5 = 250 — option A at index 0 as pinned. The landing checks exactly: 2800 + 250 = 3050 = AD(0.8). Option B (62.5) quotes the investment rung alone, forgetting the multiplier; option C multiplies the whole answer by the multiplier AGAIN; option D (500) doubles the rung; option E (25) is the interest arm d, not a response. The ladder: M/P 1000 → 1250, dial 8 → 5.5, I +62.5, Y +250 — every rung exact.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the AD curve', sets: [
      { level: 'L1', questions: [
        { q: 'From the AD curve of world W, $Y = 1800 + 1000/P$: read the equilibrium income at the price level P = 1.', answer: 'Y = 2800', solution: [
          'Split: the AD curve pairs each price with the income that clears BOTH markets — substitute $P = 1$ into $Y = 1800 + 1000/P$.',
          'Now, $1000/1 = 1000$, so $Y = 1800 + 1000 = 2800$.',
          'Check the continuity receipt: $P = 1$ is chapter 4\u2019s world ($M/P = 1000$), and chapter 4\u2019s joint cross sat at (8, 2800) — the same point, exactly as the continuity law demands.',
          'Hence AD(1) = 2800 — the anchor row of the whole AD table.',
        ] },
        { q: 'On the same AD chain the dial rides as $r = 18 - 10/P$. Which dial setting accompanies P = 1?', answer: 'r = 8', solution: [
          'Split: substitute $P = 1$ into the chained read $r = 18 - 10/P$.',
          'Now, $10/1 = 10$, so $r = 18 - 10 = 8$.',
          'Check from primitives: the IS read sideways gives $r = (3600 - 2800)/100 = 8$ at the income AD(1) = 2800 — the two faces of the chain agree.',
          'Hence r = 8 at P = 1 — chapter 4\u2019s dial setting, exactly where the continuity receipt promised it.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Read AD(2): the income paired with P = 2.', answer: 'Y = 2300', solution: [
          'Split: substitute $P = 2$ into $Y = 1800 + 1000/P$.',
          'Now, $1000/2 = 500$, so $Y = 1800 + 500 = 2300$.',
          'Check the money market at the landing: the chained dial is $r = 18 - 10/2 = 13$, and $0.5 \\times 2300 - 50 \\times 13 = 1150 - 650 = 500 = 1000/2$ — real balances clear.',
          'Hence AD(2) = 2300 — the stingiest row of the table: at P = 2 the jar buys only 500-worth.',
        ] },
        { q: 'Read AD(0.8): the income paired with P = 0.8.', answer: 'Y = 3050', solution: [
          'Split: substitute $P = 0.8$ into $Y = 1800 + 1000/P$.',
          'Now, $1000/0.8 = 1250$, so $Y = 1800 + 1250 = 3050$.',
          'Check via the Keynes ladder: real balances fatten 1000 → 1250, the dial drops to $r = 18 - 12.5 = 5.5$, and income from the goods side is $Y = 3600 - 100 \\times 5.5 = 3050$ — two routes, one row.',
          'Hence AD(0.8) = 3050 — the row the P 1 → 0.8 ladder lands on.',
        ] },
        { q: 'State the asymptote of the AD curve $Y = 1800 + 1000/P$ and explain why the curve never touches it.', answer: 'asymptote Y = 1800', solution: [
          'Split: the asymptote is where the curve settles as prices grow huge — watch the fraction $1000/P$.',
          'Now, as P grows huge, $1000/P$ shrinks toward zero, so $Y$ settles toward 1800.',
          'Take why 1800: it is the income at which chained money demand would be zero — $0.5 \\times 1800 - 50 \\times 18 = 900 - 900 = 0$ — so the chain cannot support income below it.',
          'Check "never touches": $1000/P$ is positive for every finite P, so $Y$ always sits a hair above 1800.',
          'Hence the asymptote is Y = 1800 — a floor the hyperbola leans on forever without reaching.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Government spending rises ΔG = +100, moving IS to 4000 − 100r. Derive the fiscal AD curve and read it at P = 1.', answer: 'Y = 3000 (+200)', solution: [
          'Split: the new goods rule reads sideways as $r = (4000 - Y)/100$; feed it into the money market $0.5Y - 50r = 1000/P$.',
          'Now, simplify: $0.5Y - 0.5(4000 - Y) = Y - 2000$, so the chained receipt is $Y - 2000 = 1000/P$ — the fiscal AD curve is $Y = 2000 + 1000/P$.',
          'Take the P = 1 read: $Y = 2000 + 1000 = 3000$.',
          'Check the shift size: old AD(1) = 2800, new = 3000 — exactly +200 at this P, and the same +200 holds at every P (promise 400, haircut 200).',
          'Hence fiscal AD(1) = 3000 — the whole curve sits 200 right of the old one.',
        ] },
        { q: 'Verify the chained receipt $Y - 1800 = 1000/P$ directly at P = 1.25: find Y and check both markets at the landing.', answer: 'Y − 1800 = 800', solution: [
          'Split: the receipt says income minus 1800 equals real balances — at $P = 1.25$ the right side is $1000/1.25 = 800$.',
          'Now, $Y = 1800 + 800 = 2600$ — the fourth row of the AD table.',
          'Take the goods check: the chained dial is $r = 18 - 10/1.25 = 18 - 8 = 10$, and IS gives $Y = 3600 - 100 \\times 10 = 2600$ — consistent.',
          'Check the money market: $0.5 \\times 2600 - 50 \\times 10 = 1300 - 500 = 800 = 1000/1.25$ — clears to the unit.',
          'Hence $Y - 1800 = 800$ at P = 1.25: receipt, goods market and money market all agree at (10, 2600, 1.25).',
        ] },
        { q: 'Using the chained read $r = 18 - 10/P$, find the dial setting at P = 2 and confirm it against the IS curve.', answer: 'r = 13', solution: [
          'Split: substitute $P = 2$ into $r = 18 - 10/P$.',
          'Now, $10/2 = 5$, so $r = 18 - 5 = 13$.',
          'Take the confirmation: AD(2) = 2300, and the IS read sideways gives $r = (3600 - 2300)/100 = 13$ — the two faces agree.',
          'Check the money market: $0.5 \\times 2300 - 50 \\times 13 = 1150 - 650 = 500 = 1000/2$ — cleared.',
          'Hence r = 13 at P = 2 — the highest dial setting on the table, where the leanest real balances ration spending hardest.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'The money supply rises ΔM = +250 (M = 1250), goods market untouched. Derive the monetary AD curve and read it at P = 1.', answer: 'Y = 3050 (+250)', solution: [
          'Split: only the money market\u2019s right side changes — the chained receipt becomes $Y - 1800 = 1250/P$.',
          'Now, the monetary AD curve is $Y = 1800 + 1250/P$ (the goods chain, IS = 3600 − 100r, is untouched).',
          'Take the P = 1 read: $Y = 1800 + 1250 = 3050$.',
          'Check the shift: 3050 − 2800 = +250 = ΔM exactly — no crowding-out haircut on the monetary register at P = 1.',
          'Hence monetary AD(1) = 3050 — the whole curve shifts, and at P = 1 the shift equals the money injected.',
        ] },
        { q: 'Use the inverse read $P = 1000/(Y - 1800)$ to find the price level that supports Y = 2600, and check it forwards.', answer: 'P = 1.25', solution: [
          'Split: the inverse read turns the chain around — subtract the asymptote first: $Y - 1800 = 2600 - 1800 = 800$.',
          'Now, $P = 1000/800 = 1.25$.',
          'Take the forward check: $Y = 1800 + 1000/1.25 = 1800 + 800 = 2600$ — the pair (2600, 1.25) sits on the curve.',
          'Check the dial riding along: $r = 18 - 10/1.25 = 10$ — the full triple is (Y, r, P) = (2600, 10, 1.25).',
          'Hence P = 1.25 at Y = 2600 — the fourth row of the AD table, read backwards.',
        ], figures: [{ caption: 'The inverse read: from income 2600 drop to the curve, read across to the price axis — the dashed guides land on P = 1.25; the same curve read backwards.', svg: macro5ASF2() }] },
        { q: 'For the monetary shift ΔM = +250, show that dY/dM = 1 at P = 1 — and contrast with the fiscal haircut.', answer: 'dY/dM = 1 at P = 1', solution: [
          'Split: the general monetary receipt is $Y = 1800 + M/P$; at fixed P, income moves one-for-one with M.',
          'Now, $\\Delta Y = \\Delta M/P$; at $P = 1$ that is $\\Delta Y = 250$ for $\\Delta M = 250$, so $\\Delta Y/\\Delta M = 250/250 = 1$.',
          'Take the contrast: the fiscal push of 100 promised 400 (multiplier 4) but delivered 200 — the dial-squeeze haircut; the monetary push does no borrowing, so no haircut at P = 1 (the dial falls 8 → 5.5).',
          'Check at another price: at $P = 0.8$, $\\Delta Y = 250/0.8 = 312.5$ — bigger, because a rupee of new money buys more when prices are low.',
          'Hence dY/dM = 1 at P = 1 — the clean one-for-one monetary lever, against the fiscal 2-for-1 after its haircut.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Walk the full Keynes-effect ladder for P falling 1 → 0.8, and confirm the income change against the AD table.', answer: 'ΔY = 250 = 4 × 62.5', solution: [
          'Split: five rungs — real balances, dial, investment, multiplier, table landing.',
          'Rung 1: $M/P = 1000/0.8 = 1250$ — the jar fattens 25%.',
          'Rung 2: the chained dial drops to $r = 18 - 10/0.8 = 18 - 12.5 = 5.5$.',
          'Rung 3: investment wakes: $I = 550 - 25 \\times 5.5 = 412.5$, so $\\Delta I = 412.5 - 350 = +62.5$.',
          'Rung 4: the multiplier stretches it: $\\Delta Y = 4 \\times 62.5 = 250$.',
          'Rung 5: land on the table: $2800 + 250 = 3050$ = AD(0.8) — exact.',
          'Check the landing goods-side: $C = 200 + 0.75 \\times 2850 = 2337.5$, $I = 412.5$, $G = 300$ — planned spending $2337.5 + 412.5 + 300 = 3050$, cleared.',
          'Hence the Keynes chain delivers ΔY = 250 = 4 × 62.5 — every rung of the ladder exact.',
        ], figures: [{ caption: 'The Keynes ladder: five rungs from the price fall to the income gain — M/P 1000 → 1250, dial 8 → 5.5, I 350 → 412.5 (+62.5), multiplier 4, landing 2800 → 3050.', svg: macro5ASF1() }] },
        { q: 'Read the deepest row of the AD table: AD(0.625), plus the dial setting that rides with it.', answer: 'Y = 3400, r = 2', solution: [
          'Split: substitute $P = 0.625$ into $Y = 1800 + 1000/P$.',
          'Now, $1000/0.625 = 1600$, so $Y = 1800 + 1600 = 3400$.',
          'Take the dial: $r = 18 - 10/0.625 = 18 - 16 = 2$.',
          'Check the money market: $0.5 \\times 3400 - 50 \\times 2 = 1700 - 100 = 1600 = 1000/0.625$ — cleared; and goods-side $C = 2600$, $I = 500$, $G = 300$: $2600 + 500 + 300 = 3400$, cleared too.',
          'Hence AD(0.625) = 3400 with r = 2 — the richest real balances on the table, the loosest dial, the highest income.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the general chained receipt: for ANY money supply M, world W\u2019s AD curve is $Y = 1800 + M/P$. Then read it at M = 1250, P = 1.', answer: 'Y = 1800 + M/P', solution: [
          'Split: keep M symbolic and re-run the three-move chain.',
          'The goods rule sideways is $r = (3600 - Y)/100$ — IS never mentions M, so it never moves when M does.',
          'Now, substitute into the money market: $0.5Y - 50 \\cdot (3600 - Y)/100 = M/P$ simplifies to $Y - 1800 = M/P$ — the halves of Y regroup exactly as before, and only the right side carries M.',
          'So, $Y = 1800 + M/P$: the asymptote 1800 is M-free (starved money starves income to the same floor), while the curve\u2019s whole reach scales with M.',
          'Take the read: at $M = 1250$, $P = 1$: $Y = 1800 + 1250 = 3050$ — the monetary-shift row.',
          'Hence $Y = 1800 + M/P$ — one receipt for every money supply: M = 1000 gives the lesson\u2019s curve, M = 1250 gives the shifted one.',
        ] },
        { q: 'Shift anatomy: compare the fiscal register (ΔG = +100) with the monetary register (ΔM = +250) — actual shift at P = 1, the promise, the haircut, and which lever moves one-for-one.', answer: 'fiscal +200, monetary +250, promise +400', solution: [
          'Split: two chains, one machine — re-run the chained solve with the new IS, then with the new M.',
          'Fiscal chain: IS → 4000 − 100r gives $Y - 2000 = 1000/P$, so AD′(1) = 3000 — actual shift +200.',
          'Now, the fiscal anatomy: promise $4 \\times 100 = 400$; the dial rises 8 → 10, I falls 350 → 300, and the haircut is $4 \\times 50 = 200$; $400 - 200 = 200$.',
          'Take the monetary chain: $Y - 1800 = 1250/P$ gives AD″(1) = 3050 — actual shift +250 = ΔM, promise 250, haircut 0 (dY/dM = 1 at P = 1).',
          'So, the registers compare: fiscal +200 of a 400 promise, versus monetary +250 one-for-one — the dial tax falls only on the borrowing lever.',
          'Hence fiscal +200, monetary +250, promise +400: the full anatomy any shift question can ask for.',
        ], figures: [{ caption: 'The shift-comparison bars at P = 1: fiscal actual +200, monetary actual +250, and the fiscal promise +400 outlined — the gap between promise and actual is the 200 haircut.', svg: macro5ASF3() }] },
      ] },
    ] },
  ],
}

export const lessonMacro5B: Lesson = {
  id: 'macro-as-register',
  number: '5.2',
  title: 'The AS Register',
  concepts: ['the aggregate supply register', 'the sticky-price wedge', 'the short-run equilibrium', 'the classical vertical', 'the recessionary gap', 'monetary neutrality', 'the two-regime honesty'],
  objectives: [
    'State the three supply regimes of world W — the Keynesian floor $P = 1$, the expectations-graded SRAS $P = 1 + (Y - 2800)/1600$ with slope $1/1600$, and the classical vertical at $Y_{FE} = 3050$ — and the crossing each makes with AD',
    'Read the SRAS table $Y = 2000/2400/2800/3200/3600$ giving $P = 0.5/0.75/1.0/1.25/1.5$, and explain the sticky-price wedge anatomy: contracts, menu costs, and the price-wage wedge',
    'Pin the short-run equilibrium $(2800, 1)$ on AD, SRAS and the Keynesian floor at once, and measure the recessionary gap $3050 - 2800 = 250$',
    'Trace the classical closure slide $(2800, 1) \\to (3050, 0.8)$ along AD — prices fall 20% — and the expectations shift $P^e$ from 1 to 1.25 lifting SRAS by $+0.25$ at every Y',
    'Prove the two-regime honesty: the same $\\Delta M = +250$ buys $+250$ of income at the fixed floor but a 25% rise in $P_{FE}$ in the classical long run, where $P_{FE} = M/1250$ — monetary neutrality, exact',
  ],
  prerequisites: ['macro-ad-assembled'],
  sources: ['keynes-1936-general-theory', 'ncert-macro-xii-income-determination'],
  blocks: [
    { kind: 'para', text: 'A bakery near your home keeps its price stickers fixed. Same stickers all year. Now imagine the queue grows and grows. What does the bakery do? It bakes more bread. It sells more bread. And the price? Unchanged, because the stickers are unchanged. That one little scene is the seed of everything in this lesson. Keep it close. You will use it three times.' },
    { kind: 'para', text: 'Lesson 5.1 built one blade of a pair of scissors. The aggregate demand curve — **aggregate demand (AD)**, meaning all the spending in the economy at each price level — came out as $Y = 1800 + 1000/P$. Sweep the price level $P$ and it hands you the income $Y$ that clears both markets. But notice what AD alone cannot do. It pairs every price with an income. It never picks the pair. Demand alone cannot set a price, any more than one blade can cut. You need the second blade. You need the supply side.' },
    { kind: 'heading', text: 'Three Supply Stories, One Economy' },
    { kind: 'para', text: 'Here is the star of the lesson. **Aggregate supply (AS)** is the total output firms will sell at each price level. Draw that relation and you have the second blade. Economists tell three stories about it, and — this is the lovely part — all three are TRUE of our one economy. They just describe different moments. In the shortest moment, prices are stuck. In the longest moment, everything adjusts. In between, some prices move and some are stuck. Three stories, one economy, one register.' },
    { kind: 'para', text: 'Story one is the bakery with fixed stickers. Firms have contracts and printed menus. For a while they cannot (or will not) reprice. So when demand grows, they simply sell more at the same price. Output stretches; prices sit still. On a diagram this is a flat line: any amount of output at one price. Our economy\u2019s sticker price is $P = 1$, the price level the ch.4 world was built on. We call it the **Keynesian horizontal** — the flat supply story named for Keynes. It crosses AD at exactly $(2800, 1)$.' },
    { kind: 'para', text: 'Story two is the long run. Every contract can eventually be renegotiated. Every price can be reprinted. Wages, rents, stickers — all adjustable. What remains fixed? Only the economy\u2019s capacity: its workers, its machines, its know-how. So in the longest run output sits at **full-employment output** — the most the economy can produce with everyone employed at normal hours — written $Y_{FE}$, and our world pins it at $Y_{FE} = 3050$. Prices then absorb ALL the adjustment. On a diagram this is a vertical line at 3050. We call it the **classical vertical**, the old-school supply story. It crosses AD at $(3050, 0.8)$.' },
    { kind: 'para', text: 'Story three is the honest middle, and it is the line you will use most. In the short run, SOME prices are stuck — input contracts, wage agreements — and some can move. So when firms sell more output, their costs creep up, and they pass some of that creep into prices. Prices rise gently with output. Not flat, not vertical: a gentle upward line. We call it the **short-run aggregate supply curve (SRAS)** — the price level firms charge at each output level, given the price expectations already locked into their contracts. Its gentle tilt is the **sticky-price wedge**: prices rise with output only because some of them are sticky.' },
    { kind: 'callout', tone: 'definition', title: 'The AS register, formally', text: 'An economy is said to have a **short-run aggregate supply schedule** $P = \\text{SRAS}(Y)$ when the price level firms charge at output $Y$ equals the expected price level $P^e$ built into existing contracts plus an output wedge: $P = P^e + (Y - Y^{\\ast}) \\cdot s$, where $Y^{\\ast}$ is the expectations anchor and $s$ is the wedge slope. World W pins $P^e = 1$, $Y^{\\ast} = 2800$, $s = 1/1600 = 0.000625$, so SRAS reads $P = 1 + (Y - 2800)/1600$. In five-year-old words: the bakery\u2019s sticker says 1, but the busier the shop gets, the more the sticker price creeps up — a quarter of a rupee for every 400 extra loaves of demand.' },
    { kind: 'figure', caption: 'Figure 1 · The three supply regimes over the AD hyperbola: the Keynesian floor P = 1, the expectations-graded SRAS through (2800, 1), and the classical vertical at Y_FE = 3050 crossing AD at (3050, 0.8).', svg: macro5BFig1() },
    { kind: 'para', text: 'Figure 1 lays all three stories over the AD curve in one picture. Find the two marked points first. The filled dot at $(2800, 1)$ is where SRAS meets AD — and look again: the flat floor passes through that same point, because the floor sits at $P = 1$ and AD at $P = 1$ delivers $Y = 2800$. Two different supply stories, one identical crossing. The second dot at $(3050, 0.8)$ is where the classical vertical meets AD. Same demand curve, different supply blade, different answer. That pair of crossings — short run and long run — is the plot of this whole lesson. Everything that follows is the arithmetic of getting from one to the other.' },
    { kind: 'heading', text: 'The Expectations-Graded SRAS' },
    { kind: 'para', text: 'Now take the middle story apart, piece by piece: $P = 1 + (Y - 2800)/1600$. Three numbers, three meanings. The **1** is $P^e$ — the expected price level already written into wage contracts and supplier agreements. Firms price around what they promised their workers. The **2800** is the expectations anchor — the income at which actual prices match expected prices, so the wedge vanishes. It is no accident that 2800 is the ch.4 cross: world W is world V with $P = 1$, and $P^e = 1$ was set where that world actually sat. The **1600** is the wedge divisor — the income run that lifts prices by exactly 1 unit. It sets the tilt.' },
    { kind: 'table', caption: 'World W SRAS table: the wedge in action on every row (checks in the last column)', head: ['Income Y', 'SRAS price P = 1 + (Y − 2800)/1600', 'The check: 1 + (Y − 2800)/1600'], rows: [
      ['2000', '0.5', '1 + (−800)/1600 = 1 − 0.5 = 0.5 ✓'],
      ['2400', '0.75', '1 + (−400)/1600 = 1 − 0.25 = 0.75 ✓'],
      ['2800', '1.0', '1 + 0/1600 = 1.0 ✓ — the expectations anchor'],
      ['3200', '1.25', '1 + 400/1600 = 1 + 0.25 = 1.25 ✓'],
      ['3600', '1.5', '1 + 800/1600 = 1 + 0.5 = 1.5 ✓'],
    ] },
    { kind: 'para', text: 'Read the table as a rhythm, not a list. Every 400 of income moves the price by exactly 0.25. Down 400, price drops a quarter. Up 400, price gains a quarter. The anchor row is the freebie: at $Y = 2800$ the wedge is zero and the price equals the promised 1. That rhythm is the slope in table clothes — $1/1600$ of a price unit per income unit — and once you can chant it, every SRAS question becomes a counting game. How far from 2800? Divide by 1600. Add or subtract. Done.' },
    { kind: 'figure', caption: 'Figure 2 · The SRAS line through the five pinned table rows, with the slope triangle marking run +400 Y and rise +0.25 P — the wedge priced at 1/1600 = 0.000625.', svg: macro5BFig2() },
    { kind: 'para', text: 'Why does the line tilt at all? Three honest frictions, each worth naming. First, **sticky prices** — prices that take time to change because contracts lock them in for months or years. Second, **menu costs** — the literal cost of changing a price: reprinting menus, updating tags, re-labelling shelves. A bakery does not reprint its sticker board for a 1% cost wobble. Third, the **price-wage wedge** — wages promised in old contracts are slow, output prices are quicker, so selling more at strained capacity squeezes profit margins and firms nudge prices up. None of these lasts forever. That is exactly why the line is gentle: $0.000625$ of a price unit per unit of income is a whisper, not a shout.' },
    { kind: 'para', text: 'And what happens when the promises themselves change? The contracts expire, and the new round is written for higher prices — expectations reset. Say $P^e$ moves from 1 to 1.25. The whole line lifts by exactly 0.25 at every income: the new curve reads $P = 1.25 + (Y - 2800)/1600$. The anchor 2800 does not move. The slope $1/1600$ does not move. Only the LEVEL moves. Check it on the table: every row gains 0.25 — $0.75$, $1.0$, $1.25$, $1.5$, $1.75$. A parallel lift, the supply-side twin of the parallel AD shifts you met in 5.1.' },
    { kind: 'callout', tone: 'insight', title: 'Why three regimes coexist', text: 'The three stories are not rivals. They are horizons. The floor $P = 1$ is the economy in its shortest moment — stickers frozen, output free to stretch, the story true while every contract still binds. The graded SRAS is the same economy one notch later — some prices free, some stuck, the wedge doing the talking. The classical vertical is the longest horizon — all contracts settled, only capacity left to pin. One picture (Figure 1) holds all three because one economy passes through all three as time and adjustment do their work. Exam boards love the trio; the honest name for the trio is the AS register.' },
    { kind: 'para', text: 'One more habit before the blades meet. Practise the rung game until it is automatic. Pick an income. Count how far it sits from the anchor 2800, in 400s. That count, times 0.25, is the wedge. Add it to the promised 1 and you have the SRAS price. Y = 2000 is two rungs below, so the price is 1 − 0.5 = 0.5. Y = 3600 is two rungs above, so the price is 1 + 0.5 = 1.5. No calculator needed — just rungs. The exercises run this game six ways, and the quiz will ask you to trust it at speed. Fluency here is what makes the next section feel easy.' },
    { kind: 'heading', text: 'The Short-Run Equilibrium' },
    { kind: 'para', text: 'Two blades. Time to cut. The short-run equilibrium is the pair $(Y, P)$ where the demand blade and the supply blade agree — where AD and SRAS pass through the same point. Show, then tell. First show: read SRAS at the anchor. $P = 1 + (2800 - 2800)/1600 = 1$. Now read AD at that price: $Y = 1800 + 1000/1 = 2800$. Each curve hands you the other\u2019s coordinates. The pair $(2800, 1)$ sits on both. That is the short-run equilibrium, and it is exactly where ch.4 already lived.' },
    { kind: 'derivation', title: 'Pinning the short-run equilibrium: AD × SRAS → (2800, 1)', statement: 'World W carries AD as $Y = 1800 + 1000/P$ (lesson 5.1) and SRAS as $P = 1 + (Y - 2800)/1600$ (this lesson). The crossing is the pair both curves agree on.', steps: [
      { label: 'Write both curves', explanation: 'AD pairs price with demanded income; SRAS pairs income with the price firms charge.', formula: 'Y = 1800 + \\frac{1000}{P}, \\qquad P = 1 + \\frac{Y - 2800}{1600}' },
      { label: 'Read SRAS at the anchor', explanation: 'At $Y = 2800$ the wedge term vanishes and SRAS charges exactly the expected price 1.', formula: '\\text{SRAS}(2800) = 1 + \\frac{0}{1600} = 1' },
      { label: 'Read AD at that price', explanation: 'Feed $P = 1$ into AD: the hyperbola returns $1800 + 1000 = 2800$ — the anchor income back again.', formula: 'Y = 1800 + \\frac{1000}{1} = 2800' },
      { label: 'Probe uniqueness', explanation: 'Below the anchor the order flips. At $Y = 2400$: SRAS says $P = 0.75$, but AD at $P = 0.75$ demands $3133\\tfrac{1}{3}$ — far more than 2400, so AD sits right of SRAS. At $Y = 3200$: SRAS says $P = 1.25$, and AD at 1.25 demands only 2600 — AD sits left. A sign flip brackets exactly one crossing.', formula: '1800 + \\tfrac{1000}{0.75} = 3133.\\overline{3} > 2400, \\qquad 1800 + \\tfrac{1000}{1.25} = 2600 < 3200' },
      { label: 'Confirm by substitution', explanation: 'Substituting the SRAS price into AD and clearing the quadratic $16P^2 - 6P - 10 = 0$ gives roots $P = 1$ and $P = -0.625$; the negative root is refused (prices are positive), leaving $P = 1$, $Y = 2800$.', formula: '16(1)^2 - 6(1) - 10 = 0' },
    ], result: 'Hence AD and SRAS cross at exactly $(2800, 1)$ — the short-run equilibrium of world W, unique in the positive plane.' },
    { kind: 'para', text: 'Now the honest reading, the one the spec of this lesson pins. The Keynesian floor also crosses AD at $(2800, 1)$. Think about why. The floor holds prices at 1. AD at a price of 1 demands 2800. And SRAS at 2800 charges 1. All three — AD, SRAS, the floor — pass through one point. The short-run equilibrium sits on the flat story AND the graded story at once. This is not a coincidence to memorise. It is the design of world W: the anchor row of SRAS IS the floor, because $P^e = 1$ was read off the very price the floor enforces. The three curves agree because they were built to agree at the moment the economy actually occupied.' },
    { kind: 'example', title: 'Three curves, one point', steps: [
      'Split: AD says $Y = 1800 + 1000/P$; SRAS says $P = 1 + (Y - 2800)/1600$; the floor says $P = 1$.',
      'Take: test $(2800, 1)$ on each in turn.',
      'Now, SRAS at 2800: $1 + 0/1600 = 1$ — passes.',
      'So, AD at $P = 1$: $1800 + 1000 = 2800$ — passes; and the floor IS $P = 1$ at any $Y$ — passes.',
      'Check the goods market there: $C = 200 + 0.75 \\times (2800 - 200) = 2150$, $I = 550 - 25 \\times 8 = 350$, so $C + I + G = 2150 + 350 + 300 = 2800$ — cleared.',
      'Hence all three supply stories agree at $(2800, 1)$ — the short-run equilibrium, and the exact spot where chapter 4 parked the economy.',
    ], answer: 'AD, SRAS and the Keynesian floor all pass through (2800, 1) — the short-run equilibrium of world W.' },
    { kind: 'heading', text: 'The Long Run and the Gap' },
    { kind: 'para', text: 'Slide your eyes along Figure 1 to the second dot. The classical vertical stands at $Y_{FE} = 3050$. Why 3050 and not some bigger number? Because 3050 is what this economy\u2019s workers, capital and technology can sustain with everyone employed at normal intensity — the full-employment capacity pinned by the chapter\u2019s world. The vertical line says: in the long run, output does not follow prices. Prices follow output. Ask the vertical line what price accompanies full employment, and the answer comes from AD\u2019s inverse read: $P = 1000/(Y - 1800) = 1000/1250 = 0.8$. The long-run crossing is $(3050, 0.8)$.' },
    { kind: 'para', text: 'Now compare the two crossings and a shortfall appears. Short-run output: 2800. Full-employment output: 3050. The economy, at its short-run equilibrium, produces 250 LESS than it could with everyone working. That shortfall has a name: the **recessionary gap** — the amount by which actual output falls short of full-employment output. Here it is $3050 - 2800 = 250$. The gap is not a price, not a rate. It is 250 units of bread, clothes and machines that COULD exist but do not, because demand at $P = 1$ only calls for 2800. Figure 3 draws the two equilibria and bars the gap between them.' },
    { kind: 'figure', caption: 'Figure 3 · The two equilibria and the gap: E_SR at (2800, 1) on SRAS (and the floor), E_LR at (3050, 0.8) on the classical vertical, with the recessionary gap 3050 − 2800 = 250 barred between the two income levels.', svg: macro5BFig3() },
    { kind: 'para', text: 'Does the gap heal itself? The classical story says yes — slowly, through prices. Unemployed workers and idle machines put downward pressure on wage deals and input contracts as they renew. Expectations drift down with them. Costs ease, firms reprice, and the economy glides ALONG the AD curve from $(2800, 1)$ toward $(3050, 0.8)$. Follow the arithmetic: income rises 250, and the price that accompanies it on AD falls from 1 to $1000/1250 = 0.8$. That is a 20% price fall — $0.2/1 = 20\\%$. The move is called the **classical closure**: the gap closing itself through price adjustment, with no policy push at all. Two warnings keep this honest, and they are the classic exam slips.' },
    { kind: 'callout', tone: 'warn', title: 'Two classic slips on the AS register', text: 'Slip one: reading the vertical AS like a micro supply curve. In the market for ONE good, a supply curve answers "how much will firms sell at each PRICE of that good?" The classical vertical answers nothing of the sort — it is not a behavioural menu at all. It is a CAPACITY line: output is pinned at $Y_{FE} = 3050$ whatever prices do, and prices adjust around it. If you catch yourself saying "firms supply 3050 when the price level is high enough", stop — capacity, not willingness, pins the line. Slip two: confusing a shift of AD along SRAS with a shift of SRAS. When demand grows and the economy climbs the graded line (price up, output up), SRAS itself has NOT moved — the economy moved along it. SRAS shifts only when its own ingredients change: the expected price $P^e$, the anchor, or the wedge. Movements travel on the curves; shifts rebuild them.' },
    { kind: 'heading', text: 'The Two-Regime Honesty' },
    { kind: 'para', text: 'Now the question that ties the register together. Suppose the central bank raises nominal money by 250: $M$ moves from 1000 to 1250 — a 25% rise. From lesson 5.1 you know what this does to demand: AD shifts outward to $Y = 1800 + 1250/P$. What happens to the ECONOMY? Here is the honest answer: it depends which supply story is running — and both stories are honest. Same money change. Two receipts. Neither lies.' },
    { kind: 'para', text: 'Receipt one, the Keynesian story. The floor holds $P = 1$ — stickers frozen, remember. So read the NEW demand curve at the floor: $Y = 1800 + 1250/1 = 3050$. Income jumps from 2800 to 3050. The price change is exactly zero: $\\Delta P = 0$. The gap closes entirely — output lands ON full employment at an unchanged price. And the ladder behind it (from 5.1) is worth chanting once more: real balances $M/P$ rise from 1000 to 1250; the interest rate falls from 8 to 5.5; investment rises from 350 to 412.5; the multiplier 4 turns the extra 62.5 of investment into $4 \\times 62.5 = 250$ of income. Every rung exact.' },
    { kind: 'para', text: 'Receipt two, the classical story. Output is pinned at $Y_{FE} = 3050$ — capacity, remember. So the new demand must be served at a new price. Where does the vertical meet the NEW demand curve? Use the inverse read: $P = M/(Y - 1800) = M/1250$. Before: $P_{FE} = 1000/1250 = 0.8$. After: $P_{FE} = 1250/1250 = 1.0$. The price rises from 0.8 to 1.0 — a 25% rise, matching the 25% money rise exactly. Income does not budge. The formula $P_{FE} = M/1250$ is worth framing: with capacity fixed, the long-run price level is nominal money divided by a constant.' },
    { kind: 'figure', caption: 'Figure 4 · The neutrality panel: the classical receipt (left — AD shifts along the vertical, only P moves 0.8 → 1.0) and the Keynesian receipt (right — AD shifts along the floor, only Y moves 2800 → 3050).', svg: macro5BFig4() },
    { kind: 'para', text: 'Figure 4 puts the two receipts side by side and the symmetry is the whole lesson. Left panel: the vertical is rigid, so the demand shift has nowhere to go but UP the price axis — $0.8$ to $1.0$, only $P$ moves. Right panel: the floor is rigid, so the demand shift has nowhere to go but OUT along the income axis — $2800$ to $3050$, only $Y$ moves. Each panel is the same experiment through a different supply blade. The long-run story among them carries a famous name.' },
    { kind: 'para', text: 'So which receipt is the TRUE one? Both — and saying so is the honesty, not a hedge. The floor receipt is true while contracts bind: real money growth really does close real gaps in the short run. The vertical receipt is true once every contract has renewed: money really cannot lift capacity. What is NEVER true is mixing the two — claiming +250 of income AND +25% of prices from one money rise. That double-counts the same adjustment twice, once in bread and once in stickers. Pick the regime, state the horizon, take the receipt it offers. That discipline — one regime, one receipt — is the habit lesson 5.4 will price when a disinflation must choose its path.' },
    { kind: 'callout', tone: 'theorem', title: 'The classical neutrality theorem, pinned', text: 'Money is said to be **neutral** (in the classical long run) when a change in nominal money $M$ changes the price level in the same proportion and leaves every real quantity — output, employment, real balances at the new equilibrium — unchanged. World W\u2019s exact receipt: with $Y_{FE} = 3050$ fixed, $P_{FE} = M/(Y_{FE} - 1800) = M/1250$, so $M$ up 25% (1000 to 1250) forces $P_{FE}$ up 25% (0.8 to 1.0) while $Y_{FE}$ never moves. In five-year-old words: more money does not bake more bread. It only raises the stickers — by the same slice as the money itself.' },
    { kind: 'example', title: 'One ΔM, two receipts, zero cheating', steps: [
      'Split: $M$ rises 1000 → 1250; AD becomes $Y = 1800 + 1250/P$. Two supply regimes are standing.',
      'Take: the Keynesian floor first — $P$ stays 1.',
      'Now, read the new AD at $P = 1$: $Y = 1800 + 1250 = 3050$. Income gains $+250$; $\\Delta P = 0$.',
      'So, the ladder confirms it: $M/P = 1250$, $r = 5.5$, $I = 412.5$, and $4 \\times 62.5 = 250$ — the gap closes at a frozen price.',
      'Check: the classical receipt must agree on the totals — $P_{FE} = 1250/1250 = 1.0$, up 25% from 0.8, with $Y$ pinned at 3050.',
      'Hence one $\\Delta M$, two honest receipts: only $Y$ moves on the floor, only $P$ moves on the vertical — and $+25\\%$ money means $+25\\%$ prices in the long run.',
    ], answer: 'Keynesian receipt: Y 2800 → 3050 (+250) at ΔP = 0. Classical receipt: P_FE 0.8 → 1.0 (+25%) at ΔY = 0. Neutrality, exact.' },
    { kind: 'callout', tone: 'historical', title: 'Where the three stories came from', text: 'The flat story belongs to Keynes\u2019s General Theory (1936), written into a depression where factories and workers sat idle and output clearly COULD stretch at unchanged prices — the source this lesson cites directly. The vertical story is the older classical tradition: money governs prices, capacity governs output, and neutrality is the long-run verdict. The graded middle line is the modern synthesis, built by economists who wanted sticky contracts taken seriously without surrendering the long run. Textbooks draw the trio as one diagram — exam boards (NCERT class 12 included) still ask for all three ranges by name — but the honest reading is the one this lesson takes: three horizons of one economy, not three economies.' },
    { kind: 'heading', text: 'The Exam Corner and the Register' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'UGC-NET Economics unit 2 asks the three ranges BY NAME — horizontal (Keynesian), upward-sloping (intermediate), vertical (classical) — and expects the SRAS shift story: expectations reset, parallel lift. CUET and CBSE class 12 (income determination unit) drill the readings: evaluate SRAS at a given $Y$ from $P = 1 + (Y - 2800)/1600$, read a table row, and compute the recessionary gap $Y_{FE} - Y_{SR}$. IES paper 2 likes the closure slide: given the short-run equilibrium and the vertical, find the long-run price on AD\u2019s inverse read — here $1000/1250 = 0.8$, a 20% fall. A-Level and IB economics ask the neutrality receipt: a 25% money rise with output fixed must raise the price level 25% — and want the warning that this holds only in the long run. The drill to overlearn: anchor row, wedge rhythm, two crossings, gap, slide, receipts — six marks in six sentences.' },
    { kind: 'formula', name: 'The expectations-graded SRAS (world W)', latex: 'P = P^e + \\frac{Y - 2800}{1600} = 1 + \\frac{Y - 2800}{1600}, \\qquad \\frac{dP}{dY} = \\frac{1}{1600} = 0.000625', note: 'expectations shift: $P^e$ 1 → 1.25 lifts every row by $+0.25$ — $P = 1.25 + (Y - 2800)/1600$, slope unmoved' },
    { kind: 'formula', name: 'The three crossings and the gap', latex: '\\text{SRAS} \\times \\text{AD}: (2800, 1); \\quad \\text{floor} \\times \\text{AD}: (2800, 1); \\quad \\text{vertical} \\times \\text{AD}: (3050, 0.8)', note: 'gap $= Y_{FE} - Y_{SR} = 3050 - 2800 = 250$; closure slide $(2800, 1) \\to (3050, 0.8)$ along AD — $P$ falls 20%' },
    { kind: 'formula', name: 'The neutrality identity', latex: 'P_{FE} = \\frac{M}{Y_{FE} - 1800} = \\frac{M}{1250} \\;\\Rightarrow\\; \\hat{P}_{FE} = \\hat{M}', note: '$M = 1000 \\to P_{FE} = 0.8$; $M = 1250 \\to P_{FE} = 1.0$ — money up 25%, prices up 25%, $Y_{FE}$ fixed' },
    { kind: 'list', marker: 'roman', items: [
      'Demand alone cannot set a price: AD pairs every $P$ with a $Y$; the AS register supplies the blade that picks the pair — three stories, one economy.',
      'The Keynesian horizontal holds $P = 1$ while output stretches; it crosses AD at $(2800, 1)$ — the same point SRAS gives at its anchor.',
      'The expectations-graded SRAS is $P = 1 + (Y - 2800)/1600$: anchor 2800, promised level 1, wedge slope $1/1600 = 0.000625$ — every 400 of income moves the price 0.25.',
      'The classical vertical pins $Y_{FE} = 3050$; it crosses AD at $(3050, 0.8)$, and the recessionary gap at the short run is $3050 - 2800 = 250$.',
      'The classical closure slides the economy along AD from $(2800, 1)$ to $(3050, 0.8)$ — a 20% price fall — and SRAS shifts only when $P^e$ moves ($1 \\to 1.25$ lifts it $+0.25$ at every $Y$).',
      'One $\\Delta M = +250$, two honest receipts: $+250$ of income at the frozen floor ($\\Delta P = 0$), or $+25\\%$ on $P_{FE} = M/1250$ with income pinned — neutrality, exact.',
    ] },
    { kind: 'terms', items: [
      { term: 'Aggregate supply (AS)', def: 'The total output firms will sell at each price level — the second blade of the AD-AS scissors. In world W it appears in three regimes: floor, graded line, vertical.' },
      { term: 'Keynesian horizontal', def: 'The flat supply regime at the frozen price $P = 1$: slack capacity lets output expand at unchanged prices while contracts bind. Crosses AD at $(2800, 1)$.' },
      { term: 'Classical vertical', def: 'The capacity regime at $Y_{FE} = 3050$: in the long run output is pinned and prices adjust. Crosses AD at $(3050, 0.8)$.' },
      { term: 'Short-run aggregate supply (SRAS)', def: 'The expectations-graded middle line $P = 1 + (Y - 2800)/1600$ — the price firms charge at each output, given contracts. Slope $dP/dY = 1/1600 = 0.000625$.' },
      { term: 'Sticky prices', def: 'Prices that take time to change because contracts and habits lock them in — the friction behind the wedge and the floor alike.' },
      { term: 'Menu costs', def: 'The real cost of changing a price — reprinting menus, re-tagging shelves — one reason firms repricing is slow and the wedge is gentle.' },
      { term: 'Price-wage wedge', def: 'The gap between slow contract wages and quicker output prices: selling more squeezes margins, so firms nudge prices up with income.' },
      { term: 'Expectations anchor Y∗ = 2800', def: 'The income where SRAS charges exactly the promised price $P^e = 1$ — world W sets it at the ch.4 cross. $P^e$ 1 → 1.25 lifts SRAS $+0.25$ at every $Y$.' },
      { term: 'Recessionary gap', def: 'Full-employment output minus short-run output: $3050 - 2800 = 250$ units of unsung production while demand calls for only 2800.' },
      { term: 'Classical closure', def: 'The self-healing slide along AD from $(2800, 1)$ to $(3050, 0.8)$: contracts renew cheaper, prices fall 20%, the gap closes with no policy.' },
      { term: 'Monetary neutrality', def: 'The classical long-run verdict: $P_{FE} = M/1250$, so $M$ up 25% (1000 → 1250) raises $P_{FE}$ up 25% (0.8 → 1.0) and leaves $Y_{FE}$ unmoved.' },
      { term: 'The two-regime honesty', def: 'One $\\Delta M = +250$, two true receipts: $Y +250$ at $\\Delta P = 0$ on the frozen floor; $P_{FE} +25\\%$ at $\\Delta Y = 0$ on the vertical. Both exact, neither lying.' },
    ] },
    { kind: 'para', text: 'One closing glance at the map. You now hold both blades: AD from 5.1, the AS register from this lesson. The short-run equilibrium $(2800, 1)$ carries a recessionary gap of 250. What is 250 of missing output, in human terms? It is jobs not offered, hours not worked. Lesson 5.3 makes that translation exact: it turns the gap into unemployment and the price story into inflation arithmetic — the Phillips curve, where a pinned trade-off between the two lives for a while and then famously breaks. Bring this lesson\u2019s two crossings with you. The next one stands on them.' },
    { kind: 'quiz', title: 'Self-check — the AS register', items: [
      { q: 'Reading world W\u2019s expectations-graded SRAS, $P = 1 + (Y - 2800)/1600$, at the anchor $Y = 2800$ gives:', options: ['P = 0.5', 'P = 0.75', 'P = 1.25', 'P = 1.0 — the wedge vanishes and the price equals the promised Pᵉ = 1', 'P = 1.5'], answer: 3, explain: 'Substitute: $1 + (2800 - 2800)/1600 = 1 + 0 = 1.0$ — option D at index 3 as pinned. The anchor row is where actual price meets promised price, so the wedge contributes nothing. Option A (0.5) is the Y = 2000 row, 800 BELOW the anchor; option B (0.75) pairs with Y = 2400; option C (1.25) pairs with Y = 3200 — the same number the shifted line charges at 2800 after Pᵉ rises, which is exactly the confusion to avoid; option E (1.5) pairs with Y = 3600. Guard: at the anchor, SRAS reads the promise, never the wedge.' },
      { q: 'The slope of world W\u2019s SRAS line, dP/dY, equals:', options: ['4', '1/1600 = 0.000625', '1600', '0.25', '0.01'], answer: 1, explain: 'The line lifts 0.25 of price for every 400 of income, and $0.25/400 = 1/1600 = 0.000625$ — option B at index 1 as pinned. Option A (4) is the multiplier, a goods-market number with no business on a supply slope; option C (1600) is the DIVISOR, not the slope — the slope is one OVER the divisor; option D (0.25) is the per-400-run RISE, not the per-unit slope; option E (0.01) is chapter 4\u2019s LM slope k/h — a money-market tilt from a different lesson entirely. Guard: rung rhythm first, divide last.' },
      { q: 'The classical vertical AS at $Y_{FE} = 3050$ crosses the AD curve $Y = 1800 + 1000/P$ at:', options: ['(2800, 1)', '(3050, 1.0)', '(3050, 1.25)', '(3400, 0.625)', '(3050, 0.8)'], answer: 4, explain: 'On the vertical, income is pinned at 3050; the price comes from AD\u2019s inverse read: $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$ — option E at index 4 as pinned. Option A is the SHORT-run crossing with SRAS and the floor, a different blade; option B (1.0) is where the vertical meets the demand curve AFTER money rises to 1250 — the shifted receipt, not the baseline; option C (1.25) is where SRAS₁ would sit at the anchor after the expectations lift; option D quotes an AD table row (P = 0.625 → Y = 3400) that never touches the vertical. Guard: inverse read, $P = 1000/(Y - 1800)$ — divide, do not guess.' },
      { q: 'At the short-run equilibrium, the recessionary gap in world W measures:', options: ['3050 units', '2800 units', '250 units of output — the shortfall 3050 − 2800 below full employment', '20%', '62.5 units'], answer: 2, explain: 'The gap is a QUANTITY of missing output: $Y_{FE} - Y_{SR} = 3050 - 2800 = 250$ — option C at index 2 as pinned. Option A quotes the full-employment LEVEL, not the shortfall; option B quotes the short-run income LEVEL; option D is the percentage price fall of the closure SLIDE — a price number wearing a gap costume; option E (62.5) is the investment jump ΔI inside 5.1\u2019s Keynes-effect ladder. Guard: gap means subtraction — full employment minus actual, never a level alone.' },
      { q: 'Money rises 25% (M 1000 → 1250). In the classical long run, the neutrality receipt is:', options: ['P_FE rises 25% — from 0.8 to 1.0 — with Y_FE unchanged at 3050', 'Y_FE rises 25% to about 3812', 'P_FE and Y_FE both rise 25%', 'P_FE unchanged at 0.8', 'P_FE falls to 0.625'], answer: 0, explain: 'Neutrality is a PROPORTIONAL receipt: $P_{FE} = M/1250$, so money up 25% forces the long-run price up 25% — $0.8 \\times 1.25 = 1.0$ — while real capacity never moves: option A at index 0 as pinned. Option B promises real output from nominal money, exactly what the vertical refuses; option C doubles the sin — capacity is pinned, so only the price leg can move; option D denies any adjustment, but AD has shifted and something must give — on the vertical it is the price; option E quotes the AD table row at P = 0.625 (Y = 3400), direction inverted. Guard: same slice on the stickers, none in the oven.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the AS register', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate world W\u2019s SRAS at the expectations anchor: $\\text{SRAS}(2800)$.', answer: 'P = 1.0 — the promised price, wedge at zero', solution: [
          'Split: the line reads $P = 1 + (Y - 2800)/1600$.',
          'Now, at $Y = 2800$ the wedge term is $(2800 - 2800)/1600 = 0/1600 = 0$.',
          'So, $P = 1 + 0 = 1.0$ — the price firms charge at the anchor is exactly the promised $P^e = 1$.',
          'Check the design: 2800 is the ch.4 cross, so the anchor row IS the floor price — three curves agree there.',
          'Hence SRAS(2800) = 1.0: at the anchor, actual price meets expected price and the sticky-price wedge vanishes.',
        ] },
        { q: 'Evaluate world W\u2019s SRAS at $Y = 3200$.', answer: 'P = 1.25 — one full rung above the anchor', solution: [
          'Split: $P = 1 + (Y - 2800)/1600$ with $Y = 3200$.',
          'Now, the wedge term is $(3200 - 2800)/1600 = 400/1600 = 0.25$.',
          'So, $P = 1 + 0.25 = 1.25$.',
          'Check the rhythm: 3200 sits one 400-run above the anchor, and each run costs 0.25 of price — consistent.',
          'Hence SRAS(3200) = 1.25: the table\u2019s fourth row, one rung of squeeze above the promised price.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the slope of world W\u2019s SRAS line, $dP/dY$, and give it as a decimal.', answer: 'dP/dY = 1/1600 = 0.000625', solution: [
          'Split: the line is $P = 1 + (Y - 2800)/1600$ — the slope is the coefficient of $Y$.',
          'Now, $dP/dY = 1/1600$.',
          'So, $1/1600 = 0.000625$ — about six hundredths of a price unit per thousand units of income.',
          'Check against the table: a 400 rung lifts the price 0.25, and $0.25/400 = 0.000625$ — the same ratio, two costumes.',
          'Hence the wedge slope is 1/1600 = 0.000625: a whisper of price pressure per unit of income.',
        ] },
        { q: 'Evaluate SRAS at $Y = 2000$ and name where it sits relative to the promised price.', answer: 'P = 0.5 — half a unit BELOW the promised 1, 800 of income under the anchor', solution: [
          'Split: $P = 1 + (2000 - 2800)/1600$.',
          'Now, the wedge term is $(2000 - 2800)/1600 = -800/1600 = -0.5$.',
          'So, $P = 1 - 0.5 = 0.5$.',
          'Check the direction: below-anchor income means slack, and slack pulls actual prices under the promise — the wedge works both ways.',
          'Hence SRAS(2000) = 0.5: the table\u2019s first row, two full rungs (2 × 0.25) below the promised price.',
        ] },
        { q: 'Show that AD and SRAS cross at $(2800, 1)$: test both curves at the point.', answer: 'Both curves read (2800, 1) — the short-run equilibrium', solution: [
          'Split: AD says $Y = 1800 + 1000/P$; SRAS says $P = 1 + (Y - 2800)/1600$.',
          'Now, test SRAS at $Y = 2800$: $P = 1 + 0/1600 = 1$.',
          'So, test AD at $P = 1$: $Y = 1800 + 1000/1 = 2800$ — the anchor income returns.',
          'Check both directions: each curve passes through the coordinates the other supplied, so the pair $(2800, 1)$ lies on both at once.',
          'Hence AD × SRAS cross at exactly $(2800, 1)$ — the short-run equilibrium, and the very point where chapter 4 parked the economy.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Find where the classical vertical AS ($Y_{FE} = 3050$) crosses the AD curve $Y = 1800 + 1000/P$.', answer: '(3050, 0.8) — the long-run point', solution: [
          'Split: on the vertical, income is pinned at 3050; the price must come from AD\u2019s inverse read $P = 1000/(Y - 1800)$.',
          'Now, $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$.',
          'So, the crossing is $(3050, 0.8)$.',
          'Check by forward read: AD at $P = 0.8$ gives $Y = 1800 + 1000/0.8 = 1800 + 1250 = 3050$ — back on the vertical, verified.',
          'Hence the long-run point is (3050, 0.8): full employment served at a price 20% below the short run\u2019s 1.',
        ] },
        { q: 'Compute world W\u2019s recessionary gap at the short-run equilibrium.', answer: '250 units of output (3050 − 2800)', solution: [
          'Split: the gap is defined as $Y_{FE} - Y_{SR}$ — full-employment output minus actual short-run output.',
          'Now, $Y_{FE} = 3050$ and $Y_{SR} = 2800$ (the AD × SRAS crossing).',
          'So, the gap is $3050 - 2800 = 250$.',
          'Check the ladder echo: 250 is exactly the income the Keynesian receipt later delivers ($4 \\times 62.5$) — the gap is precisely the slack money policy can close at the floor.',
          'Hence the recessionary gap is 250 units: the bread, clothes and machines the short run fails to bake.',
        ] },
        { q: 'Show that the Keynesian price floor $P = 1$ crosses AD at $(2800, 1)$ — the same point as the SRAS crossing.', answer: 'Y = 1800 + 1000/1 = 2800 — the same short-run point', solution: [
          'Split: the floor holds prices frozen at $P = 1$ at every income.',
          'Now, read AD at that price: $Y = 1800 + 1000/1 = 1800 + 1000 = 2800$.',
          'So, the floor crossing is $(2800, 1)$.',
          'Check agreement: SRAS at 2800 also charges 1 — so SRAS, the floor and AD all pass through one point.',
          'Hence the floor crossing is (2800, 1): the short-run equilibrium sits on the flat story and the graded story at once, by design.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Trace the classical closure: from $(2800, 1)$ the economy slides along AD to the vertical AS. Give the end point and the percentage fall in $P$.', answer: 'Slide (2800, 1) → (3050, 0.8) along AD; P falls 20%', solution: [
          'Split: closure moves income toward $Y_{FE} = 3050$ ALONG the AD curve — demand is the track, adjustment is the engine.',
          'Now, the price at the end of the track is the inverse read: $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$.',
          'So, the slide runs $(2800, 1) \\to (3050, 0.8)$, and the price fall is $(1 - 0.8)/1 = 0.2 = 20\\%$.',
          'Check the discipline: both endpoints satisfy AD ($1800 + 1000/1 = 2800$; $1800 + 1250 = 3050$) — the economy moved ON the curve, never off it; a movement, not a shift.',
          'Hence the closure slide is (2800, 1) → (3050, 0.8) with prices falling 20% — the gap heals itself through repricing, no policy required.',
        ], figures: [{ caption: 'The closure slide: from (2800, 1) the economy moves along AD to (3050, 0.8) — income +250, price −20%.', svg: macro5BSF1() }, { caption: 'The two-regime receipt bars: after the same ΔM = +250, the Keynesian receipt moves only Y (+250, ΔP = 0) and the classical receipt moves only P (+0.25 = +25%, ΔY = 0).', svg: macro5BSF3() }] },
        { q: 'The Keynesian receipt: money rises $M$ 1000 → 1250 while the floor holds $P = 1$. What happens to income?', answer: '+250: Y 2800 → 3050 at an unchanged P = 1 (ΔP = 0)', solution: [
          'Split: money shifts demand to $Y = 1800 + 1250/P$; the floor pins the price at 1.',
          'Now, read the new demand at the floor: $Y = 1800 + 1250/1 = 3050$.',
          'So, income rises $3050 - 2800 = +250$ while $\\Delta P = 0$ — output does all the work.',
          'Check the ladder: $M/P$ 1000 → 1250, $r$ 8 → 5.5, $I$ 350 → 412.5, and $4 \\times 62.5 = 250$ — every rung exact, landing on full employment.',
          'Hence the Keynesian receipt is +250 of income at a frozen price: the recessionary gap closes entirely on the floor.',
        ] },
        { q: 'The classical receipt: the same $\\Delta M = +250$ with income pinned at $Y_{FE} = 3050$. What happens to the long-run price?', answer: 'P_FE 0.8 → 1.0 (+25%), Y unchanged', solution: [
          'Split: with output pinned, the long-run price obeys $P_{FE} = M/(Y_{FE} - 1800) = M/1250$.',
          'Now, before: $P_{FE} = 1000/1250 = 0.8$; after: $P_{FE} = 1250/1250 = 1.0$.',
          'So, the price rises $1.0 - 0.8 = 0.2$, and $0.2/0.8 = 25\\%$ — the same slice as the money rise.',
          'Check the identity: $1250/1000 = 1.25$ and $1.0/0.8 = 1.25$ — proportional move for proportional money, exactly.',
          'Hence the classical receipt is P_FE 0.8 → 1.0 (+25%) with income unmoved — neutrality, the long-run verdict.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Wage contracts reset: expected price $P^e$ rises from 1 to 1.25. Give the new SRAS line and the lift it applies at every income.', answer: 'P = 1.25 + (Y − 2800)/1600 — lifted +0.25 at every Y, slope unmoved', solution: [
          'Split: SRAS carries $P^e$ as its promised level; the anchor 2800 and the slope 1/1600 are untouched by the reset.',
          'Now, swap the level: the line becomes $P = 1.25 + (Y - 2800)/1600$.',
          'So, every row of the table gains exactly 0.25 — SRAS(2800) moves 1 → 1.25 and SRAS(3200) moves 1.25 → 1.5.',
          'Check the shift discipline: the LIFT is parallel — same slope, new level — the supply-side twin of 5.1\u2019s parallel AD shifts.',
          'Hence the new line is P = 1.25 + (Y − 2800)/1600: a +0.25 lift at every income, expectations doing the lifting.',
        ], figures: [{ caption: 'The expectations shift: Pᵉ 1 → 1.25 lifts SRAS₀ to SRAS₁ — a parallel +0.25 at every income, slope 1/1600 unmoved.', svg: macro5BSF2() }] },
        { q: 'The sticky-price wedge read: at $Y = 3200$, how far above the floor does SRAS sit — and why does the wedge exist at all?', answer: 'P = 1.25 — a wedge of +0.25 above the floor price 1', solution: [
          'Split: read the line at 3200: $P = 1 + (3200 - 2800)/1600$.',
          'Now, the wedge term is $400/1600 = 0.25$, so $P = 1.25$.',
          'So, the price sits 0.25 ABOVE the floor\u2019s 1 — that gap is the sticky-price wedge, made visible.',
          'Check the why: contracts freeze input wages, menu costs delay repricing, so pushing output past the anchor squeezes margins and firms pass a quarter-unit of price per 400-unit rung.',
          'Hence SRAS(3200) = 1.25, a +0.25 wedge above the floor — the measurable price of stickiness as the queue grows.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Name the three crossings pinned in this lesson — SRAS × AD, floor × AD, vertical × AD — with full coordinates.', answer: '(2800, 1), (2800, 1) and (3050, 0.8) — two short-run crossings coincide, the long-run stands apart', solution: [
          'Split: three supply curves, three crossings with AD — take them in turn.',
          'Now, SRAS × AD: both curves pass through $(2800, 1)$ — SRAS charges 1 at the anchor and AD demands 2800 at $P = 1$.',
          'So, floor × AD: the floor holds $P = 1$ and AD at 1 gives $Y = 2800$ — the SAME point $(2800, 1)$, by design.',
          'And vertical × AD: $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$, so $(3050, 0.8)$ — the long-run point.',
          'Hence the register pins (2800, 1) twice and (3050, 0.8) once: the 250 between the two income levels is the recessionary gap the next lesson prices in unemployment.',
        ] },
        { q: 'Prove the neutrality identity: with $Y_{FE}$ fixed, $P_{FE} = M/(Y_{FE} - 1800)$, so a 25% money rise forces a 25% price rise.', answer: 'P_FE = M/1250: 0.8 → 1.0 as M 1000 → 1250, Y_FE never moves', solution: [
          'Split: the long-run point sits where AD meets the vertical, so income equals $Y_{FE}$ and the price comes from AD\u2019s inverse read.',
          'Now, for general money $M$: $P_{FE} = M/(Y_{FE} - 1800)$, and with $Y_{FE} = 3050$ the divisor is $3050 - 1800 = 1250$.',
          'So, $P_{FE} = M/1250$ — the long-run price is money over a constant: proportional by construction.',
          'Check the numbers: $M = 1000 \\to P_{FE} = 0.8$; $M = 1250 \\to P_{FE} = 1.0$; and $1250/1000 = 1.0/0.8 = 1.25$ — the price ratio equals the money ratio, exact.',
          'Hence P_FE = M/(Y_FE − 1800) is the neutrality proof: money up 25% means prices up 25%, capacity untouched — the classical theorem, receipt and all.',
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro5C: Lesson = {
  id: 'macro-phillips-arithmetic',
  number: '5.3',
  title: 'The Phillips Arithmetic',
  concepts: ['the Phillips curve', 'the expectations-augmented register', 'the NAIRU', 'the supply shock', 'the adaptive ladder', 'the long-run vertical'],
  objectives: [
    'Assemble the expectations-augmented Phillips curve $\\pi = \\pi^e - \\beta\\,(u - u_N)$ from the pinned register ($\\beta = 2$, $u_N = 5$, $\\pi^e = 6$) into SRPC₀: $\\pi = 16 - 2u$, and evaluate it on every row $u = 2..7$',
    'Read the trade honestly: slope −2 means each point of unemployment trades away two points of inflation; the surprise column $\\pi - \\pi^e$ flips sign at the NAIRU $u = 5$, where $\\pi = \\pi^e = 6$ exactly',
    'Shift the menu two ways: expectations $\\pi^e$ 6 → 10 lift SRPC₀ to SRPC₁ $= 20 - 2u$ (+4 at every u, slope kept), and the supply shock $\\nu = +2$ builds $\\pi = 18 - 2u$ with the stagflation marker (6, 6)',
    'Run the adaptive ladder at u = 6: π descends 6 → 4 → 2 → 0 in three years at 2 points per year, and price it — cumulative gap 3 point-years, ratio 3/6 = 0.5 (teaser 2/4 = 0.5)',
    'Prove the long-run Phillips curve is vertical at $u = u_N = 5$, and label the history exactly: Phillips 1958 wages (Economica), Samuelson-Solow 1960 US prices (AER), Friedman 1968 natural-rate critique (AER)',
  ],
  prerequisites: ['macro-as-register'],
  sources: ['phillips-1958-economica', 'friedman-1968-aea', 'ncert-macro-income-determination'],
  blocks: [
    { kind: 'para', text: 'Lesson 5.2 ended with a gap. The economy could bake 3050 units of output. It baked 2800. So 250 units went unbaked — idle machines, quiet assembly lines, workers without work. Gaps like that have a price. Two prices, actually. One price shows up in jobs. The other shows up in stickers. This lesson draws the line that connects the two prices. It is one of the most famous lines in all of economics. It is called the Phillips curve, named for the man who first plotted it. And the lesson carries a twist worth learning early: the line itself drifts. Catch the drift, and you understand half of modern inflation policy. Miss it, and the 1970s look like a mystery. Keep the gap in mind. Everything below is its second act.' },
    { kind: 'para', text: 'Picture a playground seesaw. On one seat sit the prices. On the other seat sits joblessness. Push prices up — joblessness goes down. Let prices sag — joblessness rides up. For a while the game feels simple: pick the seat you prefer. Economists of the 1960s thought it WAS that simple. They called the picture a menu. Choose your unemployment, pay the listed inflation, enjoy. Then the seats began to drift. What people EXPECT prices to do — the little word πᵉ you will meet properly below — turned out to move the whole seesaw, not one seat. A menu that reprints itself while you order from it. That is the real story, and it is a better story. Keep the seesaw in your head all lesson. It earns its keep five times.' },
    { kind: 'para', text: 'The world stays world W — the small economy from lessons 5.1 and 5.2, with demand $Y = 1800 + 1000/P$, full employment $Y_{FE} = 3050$, and that 250-unit gap. One new register arrives today. It trades the unemployment rate $u$ against the inflation rate $\\pi$. The trade is written $\\pi = \\pi^e - \\beta\\,(u - u_N)$. Three numbers are pinned, and every symbol below gets its turn: $\\beta = 2$ (the tilt), $u_N = 5$ (the natural rate), $\\pi^e = 6$ (expected inflation, to start). From these three, every curve, every shift and every ladder rung in this lesson follows by plain subtraction. Nothing else is assumed. That is the promise packed into the phrase Phillips arithmetic — the title is a promise, not a decoration.' },
    { kind: 'heading', text: 'The Original Seesaw' },
    { kind: 'para', text: 'Open the history honestly, because the details carry marks. In 1958 the economist A. W. Phillips published a paper in the journal Economica. Its full title is worth quoting whole: "The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957". Read it slowly. Phillips plotted WAGE inflation — the growth rate of money wages — against unemployment. Not price inflation. Nearly a century of UK data went into the picture. The pattern was striking: when unemployment ran low, money wages grew fast; when unemployment ran high, wages barely moved at all. The scatter traced a smooth, bendable curve. The seesaw was not a theory. It was data. Two years later the curve crossed the Atlantic with a changed cargo — and that second voyage matters for every exam answer you will ever write.' },
    { kind: 'callout', tone: 'historical', title: 'Three papers, honestly labeled', text: 'Paper one: A. W. Phillips, "The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957", Economica Vol. 25 (100), pp. 283-299 (1958). The original. Its axis was money-WAGE inflation against UK unemployment — not prices. Paper two: P. A. Samuelson and R. M. Solow, "Analytical Aspects of Anti-Inflation Policy", American Economic Review Vol. 50 (2), pp. 177-194 (1960). They carried the curve to the United States and to PRICE inflation — that relay is why textbooks (this one included) draw the curve with π for prices. Paper three: Milton Friedman, "The Role of Monetary Policy", American Economic Review Vol. 58 (1), pp. 1-17 (1968). The critique. Expectations adjust, Friedman argued, so the seesaw holds only in the short run — the long run offers no menu at all. Label each claim with its paper. The numbers computed in this lesson are the linear textbook world built on top of these three papers — never quotes from the data.' },
    { kind: 'para', text: 'Now give the seesaw its working name. A **Phillips curve** is a schedule pairing the unemployment rate with the inflation rate the economy prints at that unemployment — a menu of short-run trades. The modern, expectations-augmented version carries three riders, and each deserves a plain gloss now. First, $\\pi^e$ — **expected inflation**, the rate wage contracts and price plans already assume. Second, $u_N$ — the **natural rate of unemployment**, the joblessness rate the economy settles at when promises are kept (in world W: 5). Third, $\\beta$ — the **seesaw tilt**, how many points of inflation each point of unemployment trades away (in world W: 2). With the riders named, the equation reads like a sentence: inflation equals what everyone expected, minus a penalty for joblessness above the fair seat.' },
    { kind: 'callout', tone: 'definition', title: 'The Phillips curve, formally', text: 'An economy is said to be on its **expectations-augmented Phillips curve** when the inflation rate $\\pi$ satisfies $\\pi = \\pi^e - \\beta\\,(u - u_N)$, where $\\pi^e$ is the expected inflation rate built into existing wage contracts, $u$ is the unemployment rate, $u_N$ is the natural rate of unemployment, and $\\beta > 0$ is the short-run tilt — each point of unemployment above the natural rate shaves $\\beta$ points off inflation. World W pins $\\beta = 2$, $u_N = 5$, $\\pi^e = 6$, so the short-run curve reads SRPC₀: $\\pi = 16 - 2u$. In five-year-old words: inflation is the promise, minus a penalty. The promise is what everyone already expects — six. The penalty is two points of inflation for every one point of joblessness above the fair seat at five. Sit at five, and the promise is kept exactly.' },
    { kind: 'para', text: 'Where does the line $16 - 2u$ come from? Not from memory — from the three pinned numbers. The assembly is four short moves. Doing it once means every later line in the lesson — the shifted menu, the shocked menu, the ladder rungs — is the same four moves wearing new numbers. Watch the intercept appear: it is expectations PLUS a bonus the natural rate pays. Watch the slope appear: it is simply $-\\beta$. Nothing hides.' },
    {
      kind: 'derivation',
      title: 'Assembling SRPC₀ from the pinned register',
      statement: 'Given $\\pi = \\pi^e - \\beta\\,(u - u_N)$ with $\\beta = 2$, $u_N = 5$, $\\pi^e = 6$, derive the line SRPC₀ and its six-row table.',
      steps: [
        { label: 'Substitute the tilt β', formula: '\\pi = 6 - 2\\,(u - 5)', explanation: 'β = 2 is the seesaw tilt: two points of inflation per point of unemployment. In (u, π) space the slope of the curve is −β = −2 — more joblessness, less inflation.' },
        { label: 'Expand the bracket', formula: '\\pi = 6 - 2u + 10 = 16 - 2u', explanation: 'Two times the natural rate 5 is the bonus 10. The intercept 16 is expectations 6 plus bonus 10 — in general the intercept is πᵉ + β·u_N. Expectations set the floor of the whole menu.' },
        { label: 'Read the anchor', formula: '\\pi(5) = 16 - 10 = 6 = \\pi^e', explanation: 'At u = u_N the bracket vanishes and actual inflation equals expected inflation. Promises kept. This one point — (5, 6) — is the anchor every later section swings from.' },
        { label: 'Tabulate the line', formula: '\\pi(2) = 12,\\ \\pi(3) = 10,\\ \\pi(4) = 8,\\ \\pi(5) = 6,\\ \\pi(6) = 4,\\ \\pi(7) = 2', explanation: 'Six rows, each one the same subtraction 16 − 2u. The table IS the curve: each extra point of unemployment costs two points of inflation, all the way down.' },
      ],
      result: 'SRPC₀ is the line π = 16 − 2u — intercept 16 (expectations 6 plus the bonus 10), slope −2, anchor (5, 6) where π = πᵉ exactly.',
    },
    { kind: 'formula', name: 'The expectations-augmented Phillips curve', latex: '\\pi = \\pi^{e} - \\beta\\,(u - u_{N}) \\quad\\Longrightarrow\\quad \\text{SRPC}_0:\\ \\pi = 16 - 2u', note: 'The master trade of the lesson: expected inflation, minus two points for every point of unemployment above the natural rate 5. At u = 5 the bracket is zero and π = πᵉ — the promise kept.' },
    { kind: 'figure', caption: 'Figure 1 · SRPC₀ — the short-run trade π = 16 − 2u drawn from the pinned table: six points from (2, 12) down to (7, 2), the NAIRU anchor (5, 6) where π = πᵉ, and the constant tilt −2.', svg: macro5CFig1() },
    { kind: 'para', text: 'Figure 1 shows the whole short-run story in one frame. Walk the line left to right. At the left end, unemployment 2 buys inflation 12 — a hot economy racing. At the right end, unemployment 7 buys inflation 2 — a cold economy nearly freezing. The anchor sits in the middle: at u = 5 the curve passes exactly through (5, 6), where printed inflation equals promised inflation. Notice the tilt never changes along the line. Every one-step move right shaves 2 points off inflation. That constancy is what linear means, and β = 2 is its price tag. One habit to build now: before evaluating any point, ask which side of u = 5 it sits on. Left of five, inflation beats the promise. Right of five, it disappoints. That habit is the surprise column, up next.' },
    { kind: 'heading', text: 'Reading SRPC₀ — the Trade, Row by Row' },
    { kind: 'para', text: 'A line you can chant is a line you own. The table below turns SRPC₀ into six rows, and it adds one column that the whole lesson pivots on: the SURPRISE. The surprise is simply what printed minus what was promised — $\\pi - \\pi^e$, with the promise $\\pi^e = 6$. Watch it flip sign exactly once, at the anchor. That flip is the fingerprint of the natural rate, and everything in sections 3 to 5 grows from it.' },
    { kind: 'table', caption: 'SRPC₀ table: π = 16 − 2u, every row one subtraction (surprise column = π − πᵉ with πᵉ = 6)', head: ['Unemployment u', 'Inflation π = 16 − 2u', 'The check', 'Surprise π − πᵉ'], rows: [
      ['2', '12', '16 − 2×2 = 16 − 4 = 12 ✓', '+6'],
      ['3', '10', '16 − 2×3 = 16 − 6 = 10 ✓', '+4'],
      ['4', '8', '16 − 2×4 = 16 − 8 = 8 ✓', '+2'],
      ['5', '6', '16 − 2×5 = 16 − 10 = 6 ✓ — the NAIRU row: π = πᵉ', '0'],
      ['6', '4', '16 − 2×6 = 16 − 12 = 4 ✓', '−2'],
      ['7', '2', '16 − 2×7 = 16 − 14 = 2 ✓', '−4'],
    ] },
    { kind: 'para', text: 'Read the table with your hands. Each row trades one point of unemployment for two points of inflation. Six points of joblessness buys inflation 4. Five buys 6. Four buys 8. The trade never renegotiates — not in the short run, while expectations stand still. Now run your finger down the surprise column. Above five, inflation beats expectations: plus 6, plus 4, plus 2. Below five, inflation disappoints: minus 2, minus 4. AT five, the promise is kept to the decimal — surprise zero. One row where nothing surprises anyone. That row has the longest name in the chapter, and it deserves it.' },
    { kind: 'callout', tone: 'definition', title: 'The NAIRU, formally', text: 'An unemployment rate is said to be a **NAIRU** — the Non-Accelerating-Inflation Rate of Unemployment — when inflation at that rate equals expected inflation, so inflation neither speeds up nor slows down while the economy sits there. World W pins $u_N = 5$: at u = 5, SRPC₀ gives $\\pi = 6 = \\pi^e$, the surprise is zero, and expectations are validated. In five-year-old words: five is the fair seat on the seesaw. Sit there and prices do exactly what everyone expected — no better, no worse. Sit anywhere else and somebody gets surprised: the seat above five surprises workers pleasantly, the seats below it surprise them painfully. The fair seat is the only one where nothing new needs printing.' },
    { kind: 'para', text: 'The long name deserves a slow read, word by word. Non-accelerating. At u = 5, inflation holds steady not by luck but by bookkeeping. Firms expected wage costs to grow at 6 percent. They grow at 6 percent. Nothing tempts anyone to reprice faster, and nothing forces anyone to reprice slower. Move off 5, though, and the surprises start to COMPOUND — next period\u2019s expectations re-anchor on what just happened, and the whole menu reprints. That compounding is section 5\u2019s staircase. For now, plant the flag: u_N = 5 is the anchor row, the one place the surprise column reads zero. Every exam question about "accelerating" inflation is secretly a question about leaving this row.' },
    { kind: 'terms', items: [
      { term: 'Phillips curve', def: 'The schedule pairing unemployment u with the inflation π the economy prints at that unemployment — the short-run trade drawn from UK wage data in 1958 and carried to prices in 1960.' },
      { term: 'expected inflation (πᵉ)', def: 'The inflation rate already written into wage contracts and price plans — the promise the short-run curve starts from. World W starts it at 6.' },
      { term: 'natural rate of unemployment (u_N)', def: 'The joblessness rate at which promises are kept — where π = πᵉ. World W pins u_N = 5; it is the NAIRU of this world.' },
      { term: 'NAIRU', def: 'Non-Accelerating-Inflation Rate of Unemployment: the rate where inflation holds steady because surprises are zero. The formal name for the fair seat at u = 5.' },
      { term: 'the tilt (β)', def: 'How many points of inflation each point of unemployment trades away: β = 2 in world W, so the curve\u2019s slope is −2. The seesaw\u2019s price tag.' },
      { term: 'the surprise (π − πᵉ)', def: 'What printed minus what was promised. Positive left of the NAIRU (economy hot), negative right of it (economy cold), zero exactly at u_N.' },
      { term: 'supply shock (ν)', def: 'An outside cost jolt — energy, food, imported inputs — that lifts inflation at EVERY unemployment rate. World W prices the shock at ν = +2.' },
      { term: 'stagflation', def: 'Stagnation plus inflation: joblessness above the natural rate AND elevated inflation together. The shocked curve\u2019s marker (6, 6) is the textbook fingerprint.' },
      { term: 'adaptive expectations', def: 'The simplest honest model of learning: expect next year what you saw last year, πᵉ = last year\u2019s π. It turns any policy stance into a staircase.' },
      { term: 'long-run Phillips curve (LRPC)', def: 'The vertical line at u = u_N: after expectations fully adjust, ANY inflation rate is consistent with the same unemployment. No long-run menu exists.' },
    ] },
    { kind: 'formula', name: 'The surprise read', latex: '\\pi - \\pi^{e} = -\\beta\\,(u - u_{N})', note: 'Above the natural rate, inflation disappoints (negative surprise); below it, inflation beats expectations (positive surprise). At u_N the surprise is zero — the promise kept, always.' },
    { kind: 'heading', text: 'The Menu Moves: Expectations' },
    { kind: 'para', text: 'Think of SRPC₀ as a café menu. The waiter promises: choose any unemployment on the card, receive the listed inflation. Governments in the 1960s read the menu and got greedy. Order a little extra joblessness off the plate — run u below 5 — and enjoy inflation a little above 6. It worked. For a while. Then the customers caught on. Workers noticed prices rising faster than the menu had promised. The next round of contracts asked for more. Then the round after that. And the whole card — not one row, the WHOLE card — was reprinted higher. A menu that reprints itself is a different kind of object entirely. This section does the reprinting, exactly, one number at a time.' },
    { kind: 'para', text: 'Here is the reprint, in arithmetic. Expectations rise from $\\pi^e = 6$ to $\\pi^e = 10$ — contracts renew after a year of higher prices, and the new deals assume the new normal. Substitute into the master equation: $\\pi = 10 - 2(u - 5) = 20 - 2u$. Call the new line SRPC₁. Its intercept climbed from 16 to 20 — a parallel shift UP of 4 at every u, because the change in expectations $\\Delta\\pi^e = +4$ rides the intercept one-for-one. The slope stays exactly −2. Nothing about the seesaw\u2019s tilt changed. The whole seesaw now sits on a taller box.' },
    { kind: 'callout', tone: 'insight', title: 'Why expectations move the WHOLE curve', text: 'A change in πᵉ is not one row of the table changing. It is every row changing by the SAME amount — because πᵉ enters the equation once, as a pure intercept term: intercept = πᵉ + β·u_N. When πᵉ rises by 4, the intercept rises by 4, and every point of the curve lifts 4; the slope −β never moves, because β is a different parameter entirely. That is why the Friedman-Phelps critique lands so hard. If expectations adapt to experience, then any attempt to hold u below u_N reprints the menu over and over, and the trade you were promised keeps getting worse. The only row that never reprints is u = u_N — where π = πᵉ whatever πᵉ happens to be. Expectations shift LEVELS; only the tilt β shifts SLOPES. That one sentence sorts most multiple-choice questions in this chapter.' },
    { kind: 'formula', name: 'The expectations shift', latex: '\\text{SRPC}_{1}:\\ \\pi = 20 - 2u \\qquad (\\pi^{e}:\\ 6 \\to 10,\\ \\text{lift} = +4\\ \\text{at every}\\ u)', note: 'Δπᵉ = +4 lifts the intercept 16 → 20. Slope −2 unchanged. At the NAIRU u = 5 the new curve reads π = 10 — inflation now expected at 10, promised and delivered.' },
    { kind: 'figure', caption: 'Figure 2 · The expectations reprint: πᵉ 6 → 10 lifts SRPC₀ (16 − 2u) to SRPC₁ (20 − 2u) — a parallel +4 at every u, slope −2 kept; at the NAIRU the anchor point climbs (5, 6) → (5, 10).', svg: macro5CFig2() },
    { kind: 'para', text: 'Figure 2 shows the reprint. The dashed line is the old menu, the solid line the new one, and the gap between them is the same 4 points at every u — measure it at any seat you like. Focus on the anchor column at u = 5. The hollow dot at (5, 6) was the whole story of section 2: promises kept, surprise zero. The filled dot at (5, 10) is the same promise kept on the NEW menu — expectations of 10, inflation of 10, surprise still zero. That is the deep point. Expectations never break the rule π = πᵉ at the natural rate. They just move BOTH numbers. The rule survives; the level travels.' },
    { kind: 'para', text: 'Friedman\u2019s 1968 paper — "The Role of Monetary Policy", American Economic Review Vol. 58 (1), pp. 1-17 — drew the conclusion that the menu picture had hidden. There is no permanent trade. Try to pin unemployment below the natural rate, and expectations chase you: the curve shifts up, again and again, until inflation runs away at the SAME unemployment you started with. The only lasting menu is the vertical line at u = u_N. Phelps\u2019s parallel work on the expectations-augmented curve gave the same verdict from a different route — exam boards usually name the pair together, Friedman and Phelps, as the natural-rate hypothesis. That vertical line is section 5\u2019s destination, and the ladder is how it gets built.' },
    { kind: 'heading', text: 'The Shock Menu: ν and the Stagflation Marker' },
    { kind: 'para', text: 'Menus can be reprinted for a second reason — one nobody ordered. Suppose costs jump for reasons that have nothing to do with unemployment: energy prices, food shortfalls, imported inputs. The equation gains a term: $\\pi = \\pi^e - \\beta\\,(u - u_N) + \\nu$. The symbol $\\nu$ (Greek nu) is the **supply shock** — name-and-gloss: an outside cost jolt that shifts inflation at EVERY unemployment rate, lifting the whole curve the way a delivery surcharge lifts every item on a café card. World W prices the shock at $\\nu = +2$. Substitute: $\\pi = 6 + 2 - 2(u - 5) = 18 - 2u$. The shocked menu reads 18 on the intercept, −2 on the tilt, exactly as before.' },
    { kind: 'para', text: 'Now read the shocked menu, and feel the trouble. At the NAIRU u = 5: π = 18 − 10 = 8. Expectations were 6. So at the SAME fair seat — joblessness unchanged, promises unchanged — inflation prints 8. Two points nobody ordered, delivered anyway. And the trouble goes further. Walk one seat right: at u = 6, π = 18 − 12 = 6. The point (6, 6) sits on the shocked curve — six percent joblessness AND six percent inflation, at once. Both dials read badly together. That double-bad combination has a famous name: **stagflation** — stagnation (weak jobs) plus inflation, in one package. Figure 3 draws the marker, and the marker is the fingerprint examiners hunt for.' },
    { kind: 'figure', caption: 'Figure 3 · The shock menu: ν = +2 lifts SRPC₀ (16 − 2u) to the shocked curve (18 − 2u); at the NAIRU inflation prints 8 against expectations of 6, and the stagflation marker (6, 6) — high joblessness AND high inflation together — sits where SRPC₀ could never put it.', svg: macro5CFig3() },
    { kind: 'para', text: 'Read the fingerprint in Figure 3. The dashed baseline would put u = 6 at inflation 4 — bad jobs, cheap money, the ordinary trade. The shocked solid curve puts u = 6 at inflation 6. Same seat, higher price, and the marker (6, 6) glows on the page. The 1970s earned this diagram its permanent place in every textbook: industrial economies met rising prices and rising joblessness together, and the simple 1960s menu could not explain the pair. Friedman\u2019s expectations critique had predicted the machinery — a menu that drifts — and the decade supplied the evidence that it drifts from more directions than one. The lesson takes one honest phrase from that history and no invented numbers: the 1970s broke the simple menu.' },
    { kind: 'callout', tone: 'warn', title: 'Two classic slips on the Phillips arithmetic', text: 'Slip one: treating SRPC₀ as a policy menu FOREVER. The curve is a short-run trade that assumes πᵉ standing still. Hold u below 5 for long and expectations re-anchor on experience — the menu reprints higher, and the "purchase" of low unemployment evaporates at the same joblessness it started with. Never quote a point on SRPC₀ as a permanent option; the honest label is short-run. Slip two: forgetting the shock term ν. When inflation rises while unemployment ALSO rises, do not reach for the demand story alone — a demand boom moves you ALONG SRPC₀, u falling as π rises, so it can never produce (6, 6). Only a shock term (or an expectations reprint) builds the double-bad marker. On exams, (6, 6) is the fingerprint of cost-push: read the seat before you name the fire. And a sub-slip worth dodging: ν shifts the LEVEL like expectations do, but for a different reason — costs, not promises. Both lift the intercept; the diagnosis differs.' },
    { kind: 'para', text: 'Now a classification drill you will meet again in the exercises. Both stories can print inflation 8. Demand-pull: the economy runs hot at u = 4 — ON SRPC₀, π = 16 − 8 = 8. The inflation is PULLED by spending: joblessness below the natural rate is the engine, the economy climbing its own curve. Cost-push: the economy sits at the NAIRU u = 5 ON the shocked curve, π = 18 − 10 = 8. Same inflation number, opposite diagnosis. The tell is WHERE the point sits: below u_N on the unshocked curve, or at u_N on a shifted curve. Read the seat first, then the shock term, and only then name the fire. Examiners set this pair side by side precisely because the printed 8 looks identical — the diagnosis lives in the seat, not in the number.' },
    { kind: 'heading', text: 'The Adaptive Ladder and the Long-Run Vertical' },
    { kind: 'para', text: 'How do expectations actually move? The simplest honest model is **adaptive expectations** — name-and-gloss: expect next year what you saw last year, $\\pi^e = $ last year\u2019s π. No clever forecasting. No perfect foresight. Just a running echo of the past, one year delayed. It is the model Friedman used to break the menu, and it has a lovely consequence: it turns every policy stance into a staircase. Each year\u2019s surprise becomes next year\u2019s starting promise. You can trace the whole future of the economy with nothing but subtraction.' },
    { kind: 'para', text: 'Run the experiment. Policy holds unemployment at u = 6 — one point above the natural rate — hoping to wring inflation out of the system. Year 1: expectations enter at πᵉ = 6, so SRPC₀ applies, and π = 16 − 12 = 4. Inflation fell short of the promise — a DISAPPOINTMENT of 2, the surprise −2. Year 2: adapt. πᵉ = 4 now, so the curve reprints to 14 − 2u (intercept 4 + bonus 10). At u = 6: π = 14 − 12 = 2. Year 3: adapt again. πᵉ = 2, curve 12 − 2u, π = 0. The ladder so far: 6 → 4 → 2 → 0. Each rung shaves exactly 2 points of inflation per year — the tilt β, working on repeat while the seat stays put.' },
    { kind: 'table', caption: 'The adaptive ladder at u = 6: π 6 → 4 → 2 → 0 — πᵉ = last year\u2019s π, each year shaves 2 points', head: ['Year', 'πᵉ entering', 'SRPC line (intercept πᵉ + 10)', 'π printed at u = 6', 'Surprise π − πᵉ'], rows: [
      ['start (u = 5)', '6', 'SRPC₀: 16 − 2u', '6', '0'],
      ['year 1 (u = 6)', '6', '16 − 2u', '4', '−2'],
      ['year 2 (u = 6)', '4', '14 − 2u', '2', '−2'],
      ['year 3 (u = 6)', '2', '12 − 2u', '0', '−2'],
    ] },
    { kind: 'para', text: 'Now price the ladder, because the price is the punchline. Unemployment sat 1 point above the natural rate for 3 years. The cumulative gap: 3 point-years. That unit — one point of unemployment held for one year — is the coin the next lesson counts, so weigh it now. The disinflation delivered: 6 points, from 6 down to 0. The ratio: 3 ÷ 6 = 0.5 point-years per point of inflation. And the ratio shows its constancy early: two years in, the gap is 2 point-years and the disinflation is 4 points (6 down to 2), so 2 ÷ 4 = 0.5 — the same price at the halfway mark. Hold that ratio in your pocket. It is the sacrifice ratio in disguise, and lesson 5.4 turns it into a full register with cold-turkey paths, gradual paths and a credibility dividend.' },
    {
      kind: 'derivation',
      title: 'Proof that the LRPC is vertical at u = u_N',
      statement: 'Given $\\pi = \\pi^e - \\beta\\,(u - u_N)$ and adaptive expectations $\\pi^e = $ last year\u2019s π, show that the long-run Phillips curve is the vertical line at $u = u_N = 5$.',
      steps: [
        { label: 'Ask where surprises vanish', formula: '\\pi - \\pi^{e} = -\\beta\\,(u - u_{N}) = 0 \\iff u = u_{N}', explanation: 'A long-run resting point must generate no surprise — otherwise adaptation moves expectations next year and the economy moves with them. The surprise vanishes only at u = u_N.' },
        { label: 'Read inflation there', formula: 'u = u_{N} \\ \\Rightarrow\\ \\pi = \\pi^{e} \\quad \\text{for ANY } \\pi^{e}', explanation: 'At the natural rate, actual inflation equals expected inflation — whatever the expected rate happens to be. 6, 10, 0: all consistent with u = 5, because the bracket contributes nothing.' },
        { label: 'Collect the resting points', formula: '\\{(u_{N},\\ \\pi)\\ \\text{for all } \\pi\\} \\ \\Rightarrow\\ \\text{LRPC vertical at } u = 5', explanation: 'Plot every resting point: same unemployment, any inflation. That set is a vertical line — the long-run Phillips curve. No trade exists at any horizon long enough for expectations to catch up.' },
        { label: 'Watch the ladder refuse to rest', formula: 'u = 6 \\ \\text{held forever} \\Rightarrow \\pi_{t} = \\pi_{t-1} - 2 \\Rightarrow 6,\\ 4,\\ 2,\\ 0,\\ -2,\\ -4,\\ \\ldots', explanation: 'Hold u = 6 and the ladder keeps descending 2 per year without end — deflation deepening forever, unemployment never returning to 5. The short-run trade self-destructs; only the vertical survives as a resting place.' },
      ],
      result: 'The long-run Phillips curve is vertical at u = u_N = 5: any constant inflation rate is sustainable at the natural rate, and NO rate of unemployment below 5 is — Friedman (1968), in arithmetic.',
    },
    { kind: 'formula', name: 'The adaptive ladder', latex: '\\pi^{e}_{t} = \\pi_{t-1}, \\qquad u = 6 \\ \\Rightarrow\\ \\pi_{t} = \\pi^{e}_{t} - 2 = \\pi_{t-1} - 2', note: 'One point of excess unemployment shaves β = 2 points of inflation per year. The pinned run: 6 → 4 → 2 → 0 over three years — cumulative gap 3 point-years, ratio 3/6 = 0.5, teaser 2/4 = 0.5.' },
    { kind: 'figure', caption: 'Figure 4 · The ladder against the vertical: holding u = 6, the economy walks down a family of reprinted SRPCs (πᵉ = 6, 4, 2 → lines 16 − 2u, 14 − 2u, 12 − 2u) — π prints 4, 2, 0 — while the only resting points line up on the LRPC vertical at u = 5.', svg: macro5CFig4() },
    { kind: 'para', text: 'Figure 4 shows both halves of the endgame. Follow the filled dots down the right side: they sit at u = 6 on successive reprints of the menu — inflation 4, then 2, then 0, each step the same −2. The economy never rests there; the menu simply keeps reprinting under it. Now look at the left side, the thick vertical line at u = 5. The hollow dots on it — (5, 6), (5, 4), (5, 2) — are the only points where surprises vanish and the economy can actually sit still. Every horizontal path eventually ends on that line or never ends at all. The ladder descends; the vertical waits. That contrast IS the natural-rate hypothesis, drawn rather than argued.' },
    { kind: 'callout', tone: 'theorem', title: 'The natural-rate proposition, pinned', text: 'An economy is said to exhibit the **natural-rate hypothesis** when the long-run Phillips curve is vertical at $u_N$: unemployment returns to its natural rate regardless of the inflation rate, once expectations have fully adjusted. World W\u2019s exact receipt: at u = 5, π = πᵉ for πᵉ = 6, 10, or any other standing expectation — the resting points (5, 6) and (5, 10) share one vertical, and the u = 6 ladder shows every off-vertical path drifting without rest. Friedman (1968) argued it; the adaptive ladder shows the machinery. In five-year-old words: you may choose WHERE on the vertical the economy lives — any inflation speed you can keep steady — but you cannot choose the seats below five. Those seats only rent short-term, and the rent compounds.' },
    { kind: 'example', title: 'One surprise, dissected', steps: [
      'Split: at u = 3 on SRPC₀, what inflation prints, and how big is the surprise?',
      'Take: $\\pi = 16 - 2u = 16 - 6 = 10$.',
      'Now, expectations were $\\pi^e = 6$, so the surprise is $\\pi - \\pi^e = 10 - 6 = +4$.',
      'So, inflation beats expectations by 4 points — the economy runs 2 points of unemployment BELOW the natural rate, and the tilt β = 2 prices that at 2 × 2 = +4.',
      'Check the anatomy both ways: directly, $\\pi^e + \\beta\\,(u_N - u) = 6 + 2 \\times (5 - 3) = 6 + 4 = 10$; and through the line, $16 - 2 \\times 3 = 10$. Two decompositions, one answer — the machinery is consistent.',
      'Hence π(3) = 10 with a surprise of +4: a hot seat prints inflation above the promise, at the pinned two-for-one tilt.',
    ], answer: 'π(3) = 10; surprise +4 = β × (u_N − u) = 2 × 2.' },
    { kind: 'list', marker: 'roman', items: [
      'The trade: $\\pi = \\pi^e - \\beta\\,(u - u_N)$; SRPC₀ is $16 - 2u$ from β = 2, u_N = 5, πᵉ = 6.',
      'The anchor: at u = 5, π = πᵉ = 6 — the NAIRU row, surprise zero, promises kept.',
      'The reprint: πᵉ 6 → 10 shifts the menu to $20 - 2u$ — +4 at every seat, slope kept.',
      'The shock: ν = +2 builds $18 - 2u$ and the stagflation marker (6, 6).',
      'The ladder: hold u = 6 with adaptive πᵉ and π descends 6 → 4 → 2 → 0 — the long run is the vertical at 5.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'UGC-NET Economics unit 2 drills the expectations-augmented curve by NAME: state π = πᵉ − β(u − u_N), identify β as the short-run trade, and explain why the long-run Phillips curve is vertical at u_N — Friedman\u2019s natural-rate critique, often paired with Phelps. CUET and CBSE-class-12-adjacent items favor table readings: evaluate π at a given u from 16 − 2u, then read the surprise against πᵉ. IES paper 2 likes the dynamics: given adaptive expectations and a held unemployment rate, trace two years of the ladder — here 6 → 4 → 2 — and compute the cumulative point-years. A-Level and IB economics ask the classifications: demand-pull (moving ALONG the curve below u_N) versus cost-push (the shock lifting the curve at u_N), with stagflation as the combined marker; quote the 1970s as the episode, not a statistic. The drill to overlearn: assemble the line, read the anchor, shift for expectations, shock for costs, ladder for time, vertical for the long run — six marks in six sentences.' },
    { kind: 'para', text: 'One number is left dangling, on purpose. The ladder cost 3 point-years to buy 6 points of disinflation — a ratio of 0.5. Is that cheap? Expensive? And does the PATH matter — one cold year at u = 7, or two mild years at u = 6, buying the same total? Lesson 5.4 turns the ratio into a formal register: the sacrifice ratio, with its theorem SR = 1/β, its credibility dividend when promises are believed in advance, and the honest estimates around a famous disinflation. You now own every piece of machinery that register prices.' },
    { kind: 'quiz', title: 'Self-check — the Phillips arithmetic', items: [
      { q: 'On SRPC₀ (π = 16 − 2u), what inflation prints at the NAIRU u = 5 — and why?', options: ['π = 16 — the intercept prints at every unemployment rate', 'π = 12 — the curve\u2019s value at u = 2', 'π = 8 — the u = 4 row', 'π = 4 — the u = 6 row', 'π = 6 — the bracket (u − u_N) vanishes, so π = πᵉ = 6 exactly'], answer: 4, explain: 'Substitute: $\\pi = 16 - 2 \\times 5 = 16 - 10 = 6$ — option E at index 4 as pinned. The deeper reason: at $u_N$ the surprise term $-\\beta(u - u_N)$ is zero, so actual inflation equals expected inflation and promises are kept. Option A misreads the intercept as the level — the intercept 16 is where the line meets the π-axis (πᵉ + β·u_N), not the value at u = 5; option B is the u = 2 row; option C the u = 4 row; option D the u = 6 row, one seat into disappointment territory. Guard: the NAIRU row is where π = πᵉ — validate the promise before you compute anything.' },
      { q: 'The slope of SRPC₀, dπ/du, equals:', options: ['−16', '−1/2', '−2 — two points of inflation traded per point of unemployment', '+2', '−6'], answer: 2, explain: 'The line is $\\pi = 16 - 2u$, so $d\\pi/du = -2$ — option C at index 2 as pinned. The tilt is the pinned β: each point of unemployment above (below) the natural rate shaves (adds) 2 points of inflation. Option A quotes the intercept 16 — a level, not a tilt; option B halves the trade, a world with β = 0.5 where unemployment would barely bargain; option D flips the sign — the trade runs OPPOSITE: more unemployment, LESS inflation; option E is the value π(5), a point on the curve, not its slope. Guard: the slope lives on β; the intercept 16 is expectations 6 plus the bonus β·u_N = 10.' },
      { q: 'Expectations rise from πᵉ = 6 to πᵉ = 10. What happens to the Phillips menu?', options: ['A parallel shift UP by 4: SRPC₀ 16 − 2u → SRPC₁ 20 − 2u, slope kept at −2', 'A parallel shift UP by 6: the whole curve reprints at πᵉ + 16', 'A parallel shift DOWN by 4: higher expectations cool actual inflation', 'No shift: expectations change the intercept but not the curve\u2019s position', 'The slope steepens from −2 to −4: expectations raise the tilt too'], answer: 0, explain: 'πᵉ enters the equation once, as pure intercept: intercept = πᵉ + β·u_N = 10 + 10 = 20, so SRPC₁ is $\\pi = 20 - 2u$ — up 4 at EVERY u, slope untouched: option A at index 0 as pinned. Option B confuses the new intercept 20 with the shift size — the shift is Δπᵉ = 4, one-for-one; option C gets the direction backwards — higher expected costs RE-print menus higher, never lower; option D is self-contradictory: changing the intercept IS moving the curve; option E is the classic slip of reading the intercept jump 16 → 20 as a slope change — β never moved. Guard: expectations shift LEVELS; only β tilts.' },
      { q: 'The supply shock ν = +2 lands (πᵉ still 6). Which point is the stagflation marker, and what does it show?', options: ['(5, 6) — the NAIRU row of SRPC₀, all calm', '(5, 8) — the shocked curve at the NAIRU, no unemployment cost at all', '(4, 8) — demand-pull: a hot economy printing 8 on SRPC₀', '(6, 6) — on the shocked curve: inflation 6 AND unemployment 6, both elevated together', '(7, 2) — the SRPC₀ row where inflation has almost bled out'], answer: 3, explain: 'On the shocked curve $\\pi = 18 - 2u$: at u = 6, $\\pi = 18 - 12 = 6$ — option D at index 3 as pinned. The marker pairs ABOVE-natural joblessness with substantial inflation at once — the double-bad combination the 1970s made famous, which no demand move along SRPC₀ can produce. Option A is the calm baseline anchor; option B is real on the shocked curve (π(5) = 8) but shows only the inflation surprise AT the natural rate — no stagflation, since unemployment sits at u_N; option C is demand-pull, the u = 4 row of SRPC₀, where LOW unemployment drives the 8; option E is the SRPC₀ row at u = 7, a cold economy with LOW inflation — the opposite of stagflation. Guard: stagflation needs BOTH dials bad at once — (6, 6), not (5, 8).' },
      { q: 'Policy holds u = 6 while expectations adapt (πᵉ = last year\u2019s π). How fast does inflation descend?', options: ['4 points per year: the ladder 6 → 2 → −2 → −6', '2 points per year: π 6 → 4 → 2 → 0 over three years — the shave is β = 2', '6 points in year one, then nothing: expectations freeze after one reprint', '0.5 points per year: the ratio 3/6 divides the annual pace', '1 point per year: one point of excess unemployment shaves one point of inflation'], answer: 1, explain: 'Each year at u = 6 the surprise is $-\\beta(u - u_N) = -2$, and adaptation passes it on: πᵉ falls 2, so π falls 2 — the pinned run 6 → 4 → 2 → 0, option B at index 1 as pinned. Option A doubles the tilt — that would be β = 4, not the pinned 2; option C denies the compounding — year 2 starts from πᵉ = 4 and prints 2, not a frozen 4; option D divides the cumulative COST into the pace — 0.5 is point-years per point of inflation, a price tag, not a speed; option E assumes β = 1 — the pinned seesaw trades at two-for-one. Guard: the ladder\u2019s pace per year is exactly the surprise β(u − u_N), so it equals β while u stays put.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the Phillips arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate SRPC₀ at the natural rate: π(5).', answer: 'π = 6 — expectations validated at the NAIRU', solution: [
          'Split: SRPC₀ is $\\pi = 16 - 2u$, assembled from πᵉ = 6, β = 2, u_N = 5.',
          'Now, substitute: $\\pi(5) = 16 - 2 \\times 5 = 16 - 10 = 6$.',
          'So, the printed inflation is 6 — exactly the expected rate πᵉ = 6.',
          'Check the anatomy: the surprise term is $-\\beta(u - u_N) = -2 \\times (5 - 5) = 0$, so π = πᵉ with nothing added — the promise kept.',
          'Hence π(5) = 6: at the NAIRU the economy prints what everyone expected — the anchor row of the whole register.',
        ] },
        { q: 'Evaluate SRPC₀ at $u = 4$.', answer: 'π = 8 — two points of inflation over the promise', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 4$.',
          'Now, $\\pi(4) = 16 - 8 = 8$.',
          'So, inflation prints 8 against expectations of 6 — a surprise of $+2$.',
          'Check the two-for-one law: u sits 1 point below u_N ($4 - 5 = -1$), and β = 2 turns that into $\\pi - \\pi^e = -2 \\times (-1) = +2$. Matches.',
          'Hence π(4) = 8: running the seat one notch hot adds exactly two points of inflation over the promise.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Find the slope of SRPC₀ from the table rows u = 2 (π = 12) and u = 3 (π = 10), and name the parameter the slope carries.', answer: 'slope = −2 — the seesaw tilt β', solution: [
          'Split: the slope is rise over run between two rows of the table.',
          'Now, $\\Delta\\pi/\\Delta u = (10 - 12)/(3 - 2) = -2/1 = -2$.',
          'So, each extra point of unemployment shaves 2 points of inflation.',
          'Check against the equation: $\\pi = 16 - 2u$ has $d\\pi/du = -2$, and −2 is the pinned β — the slope IS the structural tilt.',
          'Hence the slope is −2, carrying β = 2: the trade rate of the short-run seesaw.',
        ] },
        { q: 'Evaluate SRPC₀ at $u = 6$ and read the surprise.', answer: 'π = 4 — a disappointment of −2 against πᵉ = 6', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 6$.',
          'Now, $\\pi(6) = 16 - 12 = 4$.',
          'So, inflation prints 4 against expectations of 6: surprise $= \\pi - \\pi^e = 4 - 6 = -2$.',
          'Check the sign discipline: u sits ABOVE the natural rate, so inflation must DISAPPOINT — negative surprise, exactly as $-\\beta(u - u_N) = -2 \\times 1 = -2$ demands.',
          'Hence π(6) = 4 with surprise −2: one point of extra joblessness buys a two-point letdown.',
        ] },
        { q: 'Evaluate SRPC₀ at $u = 7$.', answer: 'π = 2 — four points of disappointment against πᵉ = 6', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 7$.',
          'Now, $\\pi(7) = 16 - 14 = 2$.',
          'So, inflation prints 2 — the surprise is $2 - 6 = -4$.',
          'Check the rhythm: $u - u_N = 2$, and β = 2 prices it at −4 — double the u = 6 disappointment, as a straight line must.',
          'Hence π(7) = 2: the coldest row of the pinned table, where inflation has nearly bled out.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Expectations reset from πᵉ = 6 to πᵉ = 10. Give SRPC₁ and its value at the NAIRU.', answer: 'SRPC₁: π = 20 − 2u; at u = 5, π = 10', solution: [
          'Split: rebuild the line from $\\pi = \\pi^e - \\beta(u - u_N)$ with the new πᵉ = 10.',
          'Now, $\\pi = 10 - 2(u - 5) = 10 - 2u + 10 = 20 - 2u$.',
          'So, the intercept climbs 16 → 20 — a parallel lift of +4 at every u, slope −2 kept.',
          'Check the NAIRU row: $\\pi_1(5) = 20 - 10 = 10 = \\pi^e$ — expectations validated on the NEW line, always.',
          'Hence SRPC₁ is π = 20 − 2u and reads 10 at the natural rate: the whole menu reprinted 4 points higher.',
        ] },
        { q: 'The supply shock ν = +2 lands (πᵉ still 6). Give the shocked curve and its value at $u = 5$.', answer: 'π = 18 − 2u; at u = 5, π = 8', solution: [
          'Split: the shock adds ν to every reading: $\\pi = \\pi^e + \\nu - \\beta(u - u_N)$.',
          'Now, $\\pi = 6 + 2 - 2(u - 5) = 8 - 2u + 10 = 18 - 2u$.',
          'So, at the NAIRU: $\\pi(5) = 18 - 10 = 8$ — two points of inflation nobody expected.',
          'Check the anatomy: the surprise at u = 5 is exactly ν = +2, since the bracket vanishes there — the shock prints its full size at the anchor.',
          'Hence the shocked curve is π = 18 − 2u with π(5) = 8: the fair seat now costs 8, and no one ordered the raise.',
        ] },
        { q: 'Locate the stagflation marker on the shocked curve at $u = 6$, and explain why SRPC₀ cannot produce it.', answer: '(6, 6) — SRPC₀ at u = 6 prints only 4, so the marker needs the shock', solution: [
          'Split: read the shocked curve $\\pi = 18 - 2u$ at $u = 6$.',
          'Now, $\\pi(6) = 18 - 12 = 6$ — so the point (6, 6) sits on the shocked curve.',
          'So, both dials read badly at once: joblessness a point above the natural rate AND inflation at 6, double the baseline\u2019s 4.',
          'Check the demand story: on SRPC₀ the only seat printing π = 6 is u = 5 — a demand boom moves ALONG the curve, u falling as π rises; it can never pair 6 with 6. Only the shock term (or an expectations reprint) builds the marker.',
          'Hence the stagflation marker is (6, 6) — the fingerprint of cost-push, and the reason the 1970s broke the simple menu.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Holding u = 6 with adaptive expectations (πᵉ = last year\u2019s π), trace the inflation path from πᵉ = 6, and price the cumulative gap.', answer: 'π: 6 → 4 → 2 → 0 over three years; cumulative gap 3 point-years; ratio 3/6 = 0.5', solution: [
          'Split: each year at u = 6 prints $\\pi = \\pi^e - 2$, and adaptation then sets πᵉ to that print.',
          'Now, year 1: πᵉ = 6 gives π = 4; year 2: πᵉ = 4 gives π = 2; year 3: πᵉ = 2 gives π = 0.',
          'So, the ladder descends 6 → 4 → 2 → 0 — three years, 2 points shaved per year.',
          'Check the ledger: the gap is $u - u_N = 1$ point per year for 3 years = 3 point-years; the disinflation is $6 - 0 = 6$ points; ratio $3/6 = 0.5$.',
          'Hence the ladder runs 6 → 4 → 2 → 0 and costs 3 point-years for 6 points of disinflation — ratio 0.5, the teaser lesson 5.4 formalizes.',
        ], figures: [{ caption: 'The adaptive ladder steps: holding u = 6, inflation prints 4, 2, 0 in three successive years — each rung the same −2, the surprise −β(u − u_N) passed into next year\u2019s πᵉ.', svg: macro5CSF1() }, { caption: 'The sacrifice teaser inside the ladder: at the two-year mark the cumulative gap is 2 point-years and the disinflation is 4 points (6 → 2) — ratio 2 ÷ 4 = 0.5, the same price the full ladder charges.', svg: macro5CSF2() }] },
        { q: 'Show from the equation that the long-run Phillips curve is vertical at $u = 5$.', answer: 'LRPC: u = u_N = 5 for any π — vertical', solution: [
          'Split: a long-run resting point must generate no surprise, or adaptation moves the economy next year.',
          'Now, the surprise is $\\pi - \\pi^e = -\\beta(u - u_N)$, which is zero only at $u = u_N = 5$.',
          'So, every resting point has u = 5 — while π there equals πᵉ, whatever πᵉ is: (5, 6), (5, 10), (5, 0) all qualify.',
          'Check the ladder\u2019s agreement: the u = 6 experiment never rests — inflation keeps shaving 2 per year, without end; only u = 5 is a resting seat at any inflation speed.',
          'Hence the LRPC is the vertical u = 5: any constant inflation rate is sustainable, but no unemployment rate below 5 is — Friedman\u2019s natural-rate verdict, in arithmetic.',
        ] },
        { q: 'Two years into the u = 6 ladder, compute the teaser ratio of cumulative gap to disinflation.', answer: 'gap 2 point-years ÷ Δπ 4 = 0.5 — the same ratio as the full 3/6', solution: [
          'Split: after two years the ladder has printed 4 then 2, so inflation sits at 2 against a start of 6.',
          'Now, the cumulative gap: 1 point of excess unemployment in each of 2 years = 2 point-years.',
          'So, the disinflation delivered: $6 - 2 = 4$ points.',
          'Check the ratio: $2 \\div 4 = 0.5$ — matching the full-ladder ratio $3 \\div 6 = 0.5$, because every year trades at the same β = 2 rate.',
          'Hence the teaser ratio is 2/4 = 0.5 point-years per point of inflation — a constant-price purchase, the pattern that makes SR = 1/β a theorem.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Evaluate SRPC₀ at $u = 3$, and dissect the surprise into its anatomy.', answer: 'π(3) = 10; surprise +4 = β × (u_N − u) = 2 × 2', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 3$.',
          'Now, $\\pi(3) = 16 - 6 = 10$.',
          'So, inflation prints 10 against expectations of 6 — surprise $= 10 - 6 = +4$.',
          'Check the anatomy: the economy sits 2 points BELOW the natural rate ($u_N - u = 5 - 3 = 2$), and β = 2 prices each point at +2, so the surprise is $2 \\times 2 = 4$ — expectations plus the hot seat.',
          'Hence π(3) = 10 with a surprise of +4: a hot seat beats the inflation promise at the pinned two-for-one tilt.',
        ], figures: [{ caption: 'The surprise anatomy at u = 3: the printed π = 10 splits into the expected 6 (validated promises) plus the +4 surprise the hot seat pays at β = 2 — 2 points of unemployment below u_N, priced at two-for-one.', svg: macro5CSF3() }] },
        { q: 'History check: what did Phillips\u2019s 1958 curve actually plot — and who carried it to prices?', answer: 'UK money-WAGE inflation vs unemployment, 1861–1957 (Economica Vol. 25); Samuelson-Solow 1960 carried it to US price inflation', solution: [
          'Split: quote the paper, not the folklore.',
          'Now, the 1958 paper is "The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957", Economica Vol. 25 (100), pp. 283-299.',
          'So, the original axis was WAGE inflation — the growth of money wages — against UK unemployment over nearly a century.',
          'Check the relay: Samuelson and Solow, "Analytical Aspects of Anti-Inflation Policy", American Economic Review Vol. 50 (2), pp. 177-194 (1960), carried the curve to US PRICE inflation — which is why this lesson\u2019s π wears prices; and Friedman, "The Role of Monetary Policy", American Economic Review Vol. 58 (1), pp. 1-17 (1968), supplied the expectations critique.',
          'Hence Phillips 1958 plotted wage inflation, not prices — the price version is Samuelson-Solow\u2019s 1960 relay, and the honesty is worth marks.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that NO point with $u < 5$ can be a long-run resting point, using adaptive expectations.', answer: 'Below u_N inflation beats expectations every year — πᵉ and the whole curve rise forever, no rest', solution: [
          'Split: suppose the economy parks at $u = 4 < u_N = 5$ forever.',
          'Now, each year the surprise is $-\\beta(u - u_N) = -2 \\times (4 - 5) = +2$: inflation beats expectations by 2, every single year.',
          'So, adaptation sets πᵉ to last year\u2019s π — 2 points higher each year — and the whole menu reprints 2 points higher, every year, without end.',
          'Check the consequence: π and πᵉ climb 2 per year indefinitely while u stays 4 — accelerating inflation (the NA in NAIRU), never a resting point.',
          'Hence no u < 5 can rest in the long run: below the natural rate, surprises compound upward forever, which is the whole content of the vertical LRPC.',
        ] },
        { q: 'Two worlds print inflation 8. World A: u = 4 on SRPC₀. World B: u = 5 on the shocked curve (ν = 2). Classify each, and name the tell.', answer: 'A = demand-pull (hot seat below u_N); B = cost-push (shock at the NAIRU); the tell is the seat, not the number', solution: [
          'Split: same inflation, opposite seats — classify by WHERE each point sits.',
          'Now, world A: on SRPC₀, $\\pi(4) = 16 - 8 = 8$, with u = 4 BELOW the natural rate — spending runs hot and PULLS inflation up.',
          'So, world B: on the shocked curve, $\\pi(5) = 18 - 10 = 8$, with u exactly AT the natural rate — nothing hot about the seat; the ν = +2 term PUSHED the whole curve up.',
          'Check the swap test: remove the shock and world B collapses to (5, 6), calm; cool world A back to u = 5 and it collapses to (5, 6) too — the diagnosis lives in which term did the work, not in the printed 8.',
          'Hence A is demand-pull and B is cost-push: same 8, different engine — read the seat (and the shock term) before naming the fire.',
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro5D: Lesson = {
  id: 'macro-sacrifice-ratio',
  number: '5.4',
  title: 'The Sacrifice Ratio',
  concepts: ['the sacrifice ratio', 'the adaptive ladder’s price tag', 'cold turkey versus gradualism', 'path independence', 'the credibility dividend', 'the overshoot hazard'],
  objectives: [
    'State the sacrifice-ratio definition and compute SR for a given register (gap point-years ÷ Δπ).',
    'Compute the total point-year cost of any disinflation as Δπ/β and the ratio as SR = 1/β.',
    'Run both timing paths — cold turkey and gradual — and verify they cost exactly the same (path independence).',
    'Explain the credibility dividend (SR = 0) and place honest paths inside the bound 0 ≤ SR ≤ 1/β.',
    'Diagnose the overshoot hazard and reverse-engineer an SR from an observed register (6/4 = 1.5).',
    'Report the Volcker register with honest labels: research-verified facts, literature estimates near 2-3.',
  ],
  prerequisites: ['macro-phillips-arithmetic'],
  sources: ['friedman-1968-aea', 'ncert-macro-income-determination'],
  blocks: [
    { kind: 'heading', text: 'The Price of Lower Inflation' },
    { kind: 'para', text: 'Here is a small scene about saving. You get pocket money each week. You want a big toy. So you make a plan: skip some treats, bank the difference. One plan skips one big treat each month. Another plan skips many tiny ones. Funny thing — both plans can buy the same toy. The treat money you gave up is the sacrifice. This lesson is about that kind of sacrifice, at national scale, with inflation playing the role of the treat.' },
    { kind: 'para', text: 'Lesson 5.3 built the Phillips ladder for you. Its one-line law: $\\pi = \\pi^e - \\beta\\,(u - u_N)$. Inflation π falls when unemployment u sits above the NAIRU $u_N$ — that is the non-accelerating-inflation rate of unemployment, the floor at 5 where π neither rises nor falls. The slope β = 2 prices the trade: each point-year of gap shaves 2 points off inflation. Hold u at 6 for a year and π drops 2. That arithmetic looked like magic in 5.3. It is not magic. It is a PURCHASE — every point of disinflation is bought with point-years of unemployment. Every purchase has a price tag. This lesson names the price tag.' },
    { kind: 'para', text: 'The plan of the lesson is short. First, a NAME for the cost: the sacrifice ratio. Second, the pinned bill: our world pays 2 point-years for 4 points of disinflation — a ratio of 0.5. Third, the surprise: pay fast or pay slow, the total comes out the SAME — a small theorem with a big exam shadow. Fourth, the dream: what if belief alone could delete the bill? Fifth, the hazards: overshoots, and the honesty of estimates. Last, the history: the Volcker register, with every fact research-verified and every estimate labelled as an estimate.' },
    { kind: 'terms', items: [
      { term: 'Point-year', def: 'one year of a one-point unemployment gap — the unit the bill is written in. Unemployment at 7 for one year against a NAIRU of 5 is 2 point-years.' },
      { term: 'The sacrifice ratio (SR)', def: 'the cumulative unemployment-gap point-years ÷ the total disinflation Δπ in points: the output pain per point of price relief.' },
      { term: 'Cold turkey', def: 'disinflation in one hard push: hold unemployment high for a short time and take all of Δπ at once.' },
      { term: 'Gradualism', def: 'disinflation in small steps: hold unemployment mildly high for longer and take Δπ a slice at a time.' },
    ] },
    { kind: 'heading', text: 'Naming the Price Tag' },
    { kind: 'para', text: 'Meet the unit first. A point-year is one year of a one-point unemployment gap. Unemployment at 7 against a NAIRU of 5, held for one year: that is 2 point-years. Two years at 6: that is 1 + 1 = 2 point-years. The gap (u − u_N) is the depth. The year is the duration. Multiply depth by duration, then add up the years. That is the whole unit — labor idled below full strength, counted year by year, in one number.' },
    { kind: 'para', text: 'Now the ratio. A disinflation has two sizes. The BILL: how many point-years the gap stayed open. The PURCHASE: how many points of π came down. The sacrifice ratio divides the two. It answers one question: for each point of disinflation, how many point-years did we pay? A ratio of 0.5 says: half a point-year per point. A ratio of 2 says: two point-years per point — four times dearer. Keep the two sizes apart and the definition takes care of itself.' },
    { kind: 'callout', tone: 'definition', title: 'The sacrifice ratio, formalized', text: 'The sacrifice ratio is said to be the ratio of the cumulative unemployment-gap point-years to the total disinflation achieved, measured in points: $\\text{SR} = \\sum_t (u_t - u_N) \\div (\\pi_0 - \\pi_T)$. The numerator is the bill — every point of gap, every year it stayed open. The denominator Δπ is the purchase — the inflation points removed. In five-year-old words: count all the years the economy worked below full strength, add them up, then divide by how many points of price-rise you got rid of. That one number is the price tag of lower inflation.' },
    { kind: 'formula', name: 'The sacrifice ratio (definition)', latex: '\\text{SR} = \\frac{\\sum_t (u_t - u_N)}{\\pi_0 - \\pi_T}', note: 'cumulative unemployment-gap point-years over total disinflation in points. Gap 2 over Δπ 4 gives SR = 2/4 = 0.5 in the pinned world.' },
    { kind: 'figure', caption: 'Figure 1 · The definition register: the bill (2 cumulative gap point-years) set over the purchase (Δπ = 4 points) — the ratio reads SR = 0.5, half a point-year per point of disinflation.', svg: macro5DFig1() },
    { kind: 'para', text: 'Figure 1 draws the register as a fraction. Top bar: the bill — 2 point-years of gap. Bottom bar: the purchase — 4 points of π. The ratio 2/4 = 0.5 is the exchange rate between them. Two reading rules keep you honest. One: the units are point-years over points — a RATE, not a total, so always quote it per point. Two: the denominator is the whole disinflation ACHIEVED, not the years it took. Quiz options love to swap those two, and the swap always scores zero.' },
    { kind: 'heading', text: 'The Pinned World — the Bill Computed' },
    { kind: 'para', text: 'Set the pinned stage, carried from lesson 5.3. The curve: $\\pi = \\pi^e - \\beta\\,(u - u_N)$ with β = 2 and $u_N$ = 5. The task: take inflation from π₀ = 8 down to π_T = 4 — a Δπ of 4 points. Expectations adapt each year: πᵉ this year is π last year. That is the ladder’s engine. Nothing else is assumed. The question: what does the 4-point purchase cost in point-years?' },
    { kind: 'derivation', title: 'The bill, straight from the curve', statement: 'From the Phillips curve to the point-year bill: why the cost is Δπ/β = 2 before any path is chosen.', steps: [
      { label: 'Start at the curve', formula: '\\pi_t = \\pi^e_t - \\beta\\,(u_t - u_N)', explanation: 'the expectations-graded Phillips curve of lesson 5.3, with β = 2 and u_N = 5 here.' },
      { label: 'Adapt expectations one year at a time', formula: '\\pi^e_t = \\pi_{t-1}', explanation: 'adaptive expectations: this year’s expected inflation is last year’s actual inflation — the ladder’s rung.' },
      { label: 'Price one year of gap', formula: '\\pi_{t-1} - \\pi_t = \\beta\\,(u_t - u_N)', explanation: 'each year’s disinflation equals β times that year’s gap: one point-year buys 2 points of π here.' },
      { label: 'Sum over the whole episode', formula: '\\sum_t (\\pi_{t-1} - \\pi_t) = \\pi_0 - \\pi_T = \\beta \\sum_t (u_t - u_N)', explanation: 'the telescoping sum: total disinflation equals β times the total gap point-years — the path’s shape never entered.' },
      { label: 'Solve for the bill', formula: '\\sum_t (u_t - u_N) = \\frac{\\pi_0 - \\pi_T}{\\beta} = \\frac{8 - 4}{2} = 2', explanation: 'the bill in point-years: Δπ ÷ β — fixed before any timing is chosen.' },
    ], result: '\\text{total cost} = \\frac{\\Delta\\pi}{\\beta} = \\frac{4}{2} = 2 \\text{ point-years}, \\quad \\text{SR} = \\frac{2}{4} = 0.5' },
    { kind: 'para', text: 'Read the bill aloud. Two point-years. That is one year of unemployment at 7, or two years at 6 — the ledger does not yet care which. Each point-year buys 2 points of π, because β = 2, so 2 point-years buy exactly the 4 points ordered. No waste, no slack — the pinned path is honest. The ratio then reads off the register: SR = 2/4 = 0.5. Half a point-year per point of disinflation. Say that sentence twice; most of this lesson is that sentence wearing different clothes.' },
    { kind: 'callout', tone: 'insight', title: 'The ratio is an exchange rate', text: 'Treat SR like a currency quote. It converts pain into price relief: 0.5 point-years per point. Change the currency — a flatter curve, β = 1 — and the quote doubles to 1: the same disinflation costs twice the idling. Change nothing but the schedule — fast or slow — and the quote does NOT move; that is the theorem waiting two sections ahead. So keep two numbers apart in your head: the BILL (Δπ/β = 2 point-years) and the QUOTE (bill ÷ purchase = 0.5). Exams ask for both, and conflating them is the classic mark-loser.' },
    { kind: 'heading', text: 'Cold Turkey versus Gradualism' },
    { kind: 'para', text: 'Two diets, same weight loss. The crash diet: skip everything, suffer hard, finish fast. The steady diet: skip a little, suffer mildly, finish slow. Economists have kitchen names for the two timing plans. Cold turkey: take the whole disinflation in one hard push. Gradualism: take it a slice at a time. Both start at π₀ = 8 and must land at π_T = 4. The pinned world now prices both menus, line by line.' },
    { kind: 'para', text: 'Cold turkey first. Jump unemployment to u = 7 and hold it one year. The gap is 7 − 5 = 2 point-years, all in one year. The pricing: π = πᵉ − β·gap = 8 − 2 × 2 = 4. The target lands AT ONCE. One nasty year, then done: the bill reads 2 point-years, the ratio 2/4 = 0.5.' },
    { kind: 'para', text: 'Gradualism next. Hold unemployment at u = 6 for two years. Year 1: expectations are πᵉ = 8, the gap is 1, so π = 8 − 2 × 1 = 6. Year 2: expectations adapt down to 6, the gap is again 1, so π = 6 − 2 = 4. Two gentle years instead of one hard one. The bill: 1 + 1 = 2 point-years. The ratio: 2/4 = 0.5 — the SAME number.' },
    { kind: 'table', caption: 'The two-paths census of the pinned world (β = 2, u_N = 5) — every cell re-solvable from the curve π = πᵉ − β(u − u_N)', head: ['Path', 'u held at', 'Gap per year', 'π path', 'Years', 'Total gap', 'SR'], rows: [
      ['Cold turkey', '7', '2', '8 → 4', '1', '2 point-years', '0.5'],
      ['Gradualism', '6', '1', '8 → 6 → 4', '2', '1 + 1 = 2 point-years', '0.5'],
      ['Believed announcement', '5', '0', '8 → 4 (instant)', '0', '0 point-years', '0'],
      ['Overshoot (u = 9)', '9', '4', '8 → 0', '1', '4 point-years', '0.5 by the formula — but 4 points past the target'],
    ] },
    { kind: 'figure', caption: 'Figure 2 · The two timing profiles: cold turkey pays gap 2 in one year (u = 7); gradualism pays gaps 1 + 1 across two years (u = 6). Both bills read exactly 2 point-years — path independence, drawn.', svg: macro5DFig2() },
    { kind: 'para', text: 'Figure 2 is the lesson’s punchline in pictures. The left bar is tall and single: 2 point-years, one year, over fast. The right bars are short and doubled: 1 + 1, two years, over slow. Trace the dashed line at the 2 level — both menus reach it. The π paths differ (8 → 4 versus 8 → 6 → 4). The totals do not. That is what the census table above shows cell by cell, and what the theorem now states once and for all.' },
    { kind: 'callout', tone: 'theorem', title: 'Path independence — the same bill either way', text: 'Theorem (linear Phillips curve, adaptive expectations): every honest disinflation path from π₀ = 8 to π_T = 4 pays exactly Δπ/β = 2 point-years, so SR = 1/β = 0.5 REGARDLESS of timing. The intermediate terms cancel when you sum the curve year by year — the path’s shape never enters the bill. In five-year-old words: however you slice the treat-skipping, the skipped treats add to the same heap. Only the SCHEDULE differs: front-loaded pain or spread pain.' },
    { kind: 'para', text: 'So what DOES the policymaker choose, if the total is fixed? Timing. Cold turkey concentrates the pain: one very hard year, and the sooner the credibility conversation can begin. Gradualism spreads it: two milder years, gentler on jobs each year, longer in total. The bill cannot rank them — 2 versus 2. Ranking them takes values the model does not carry: how much unemployment hurts, how politics bears a hard year, how expectations might respond to resolve. What the model CAN say — and this is the exam point — is that no honest timing beats Δπ/β. The schedule debate is real, but it is a debate about the calendar, not about the total.' },
    { kind: 'derivation', title: 'The theorem SR = 1/β', statement: 'Why every honest path pays Δπ/β — and the ratio collapses to 1/β.', steps: [
      { label: 'Take any honest path', formula: '\\sum_t (u_t - u_N) = \\sum_t \\frac{\\pi_{t-1} - \\pi_t}{\\beta}', explanation: 'rearrange the one-year pricing: each year’s gap is that year’s disinflation divided by β.' },
      { label: 'Telescope the sum', formula: '\\sum_t (\\pi_{t-1} - \\pi_t) = \\pi_0 - \\pi_T = \\Delta\\pi', explanation: 'every intermediate inflation level cancels — only the endpoints survive, so the path’s shape never enters.' },
      { label: 'Read the bill', formula: '\\sum_t (u_t - u_N) = \\frac{\\Delta\\pi}{\\beta}', explanation: 'the point-year cost is Δπ/β for ANY path — cold turkey and gradualism are just two costumes on this one line.' },
      { label: 'Divide by the purchase', formula: '\\text{SR} = \\frac{1}{\\Delta\\pi} \\cdot \\frac{\\Delta\\pi}{\\beta} = \\frac{1}{\\beta}', explanation: 'the ratio collapses to 1/β: 1/2 = 0.5 here, whatever the timing.' },
      { label: 'Locate the ends', formula: '0 \\le \\text{SR} \\le \\frac{1}{\\beta}', explanation: 'full credibility removes the gap (SR = 0, next section); full adaptation with no overshoot caps the ratio at 1/β.' },
    ], result: '\\text{SR} = \\frac{1}{\\beta} = \\frac{1}{2} = 0.5 \\quad \\text{(path-independent)}' },
    { kind: 'heading', text: 'The Credibility Dividend' },
    { kind: 'para', text: 'Now the dream scenario. Remember WHY the gap must open at all: inflation keeps going because people EXPECT it. Workers demand raises to match πᵉ. Firms raise prices to match πᵉ. Expectations are the engine that makes disinflation cost jobs. So ask a child’s question: what if everyone simply BELIEVED the announcement? The central bank says: inflation will be 4 from now on. And everyone believes it — at once.' },
    { kind: 'para', text: 'Watch the ladder collapse. With belief, πᵉ drops to 4 immediately — no waiting for adaptation. The curve becomes π = 4 − 2(u − 5). Put unemployment at 5, the NAIRU floor: the gap term vanishes and π = 4. The target lands with ZERO gap. The bill: 0 point-years. The ratio: SR = 0/4 = 0. Disinflation, free. That is the credibility dividend: the announcement, if believed, deletes the bill.' },
    { kind: 'formula', name: 'The total cost of disinflation', latex: '\\sum_t (u_t - u_N) = \\frac{\\Delta\\pi}{\\beta}', note: 'the point-year bill: 4/2 = 2 point-years for the pinned 8 → 4 world — the same total for cold turkey and gradualism alike.' },
    { kind: 'callout', tone: 'insight', title: 'The credibility dividend — an argument, not a promise', text: 'The dividend is REAL inside the model: believed announcements move πᵉ before the gap opens, and SR = 0 sits at the bottom of the bound 0 ≤ SR ≤ 1/β. It is also the hardest number to collect in practice: expectations in our pinned world ADAPT — πᵉ falls only after π falls — so the dividend needs belief the announcement has not yet earned. That is why central banks court credibility, publish targets, and guard their word: belief is the one input that lowers the bill without raising unemployment. Named honestly: this is the argument for credibility, not a promise that it always pays.' },
    { kind: 'figure', caption: 'Figure 3 · The credibility dividend: the believed announcement sits at SR = 0 on the baseline; the adaptive world pays the full 0.5 and rests on the bound — the interval 0 ≤ SR ≤ 1/β between them.', svg: macro5DFig3() },
    { kind: 'para', text: 'Figure 3 shows the two outcomes on one ruler. Left: a zero marker — the believed announcement, the bill deleted, unemployment never leaving 5. Right: the full bar at 0.5 — the adaptive world, the gaps paid. The dashed line above marks the bound 1/β = 0.5: the most an honest adaptive path can charge. Real episodes live BETWEEN the markers — some belief, some adaptation, some gap. The bound is the exam skeleton: 0 at the floor, 1/β at the ceiling, the pinned world sitting exactly on the ceiling.' },
    { kind: 'formula', name: 'The credibility bound', latex: '0 \\le \\text{SR} \\le \\frac{1}{\\beta}', note: '0 when the announcement is believed (πᵉ jumps to the target, gap 0); 1/β = 0.5 when expectations adapt every year and the path never overshoots.' },
    { kind: 'heading', text: 'The Hazards — Overshoots, Backwards Reads and Honest Estimates' },
    { kind: 'para', text: 'Two ways a clean bill goes wrong. First, squeeze TOO hard. Cold turkey at u = 7 was exactly right: gap 2, π lands 4, target hit. Now imagine the eager version: unemployment shoved to u = 9. The gap is 9 − 5 = 4 point-years. The pricing: π = 8 − 2 × 4 = 0. Zero inflation. The target was 4 — you landed FOUR POINTS BELOW it. Four point-years were spent on disinflation nobody ordered. Overkill has a price tag too, and the ledger charges it in full.' },
    { kind: 'callout', tone: 'warn', title: 'The overshoot hazard — and how the ratio flatters it', text: 'Cold turkey at u = 9 lands π at 0, four points below the ordered target of 4 — pure overkill. Worse, the ratio barely notices: the register reads gap 4 over Δπ 8 = 0.5, the SAME ratio as the honest path, because the formula divides by whatever disinflation you HAPPENED to achieve, including the 4 points nobody wanted. The moral: a good-looking SR does not certify a good policy. Always check the LANDING against the target before reading the ratio — a target met is a register closed; a target overshot is point-years burned. Never let the eager version of a policy charge itself to the patient.' },
    { kind: 'para', text: 'Second hazard: reading the ratio BACKWARD. So far we priced plans before acting. History runs the other way — you observe an episode, and want its price tag. The definition runs both directions. Suppose the record shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4. Then SR = 6/4 = 1.5. One and a half point-years per point of disinflation — three times dearer than our β = 2 textbook world, where the same 4 points cost 2 point-years. That gap between observed and promised ratios is where real macroeconomics lives: expectations that adapted slower, curves that shifted, policies that overshot. The number 1.5 is a measure of how the world departed from the clean ladder.' },
    { kind: 'para', text: 'Now the register that made this lesson famous. The United States, 1980-1983: the Volcker disinflation. Research-verified facts first, exactly as measured: US CPI inflation ran 13.5% in 1980 (annual average) and 3.2% by 1983 — a Δπ of 10.3 points. Unemployment peaked at 10.8% in December 1982. Those are the measured facts. What is the sacrifice ratio for that episode? That is an ESTIMATE, and honest textbooks label it as one: the literature’s estimates for this episode cluster near 2-3, and one careful accounting — Blinder’s 1980-84 arithmetic, as cited in Ball (1993, NBER working paper 4306) — prices it at 2.1. Compare the registers: our pinned model world says 0.5 at β = 2; the US episode’s estimates say 2-3. Different worlds, different bills — and the difference is REAL information about how much dearer disinflation is when expectations adapt stubbornly.' },
    { kind: 'figure', caption: 'Figure 4 · The Volcker register: CPI inflation 13.5% (1980) → 3.2% (1983), Δπ = 10.3 points; unemployment peak 10.8% (December 1982); sacrifice-ratio ESTIMATES near 2-3 (Blinder’s accounting 2.1), labelled as estimates — never presented as pins.', svg: macro5DFig4() },
    { kind: 'callout', tone: 'warn', title: 'Estimates are not pins', text: 'Two registers live in this lesson and they must never be mixed. The MODEL register: SR = 1/β = 0.5 — pinned, exact, derivable, true by construction inside the Phillips world. The HISTORY register: the Volcker episode’s SR near 2-3 — an ESTIMATE, sensitive to the gap window, the price index, the start and end dates the analyst chooses. Writing “the sacrifice ratio is 0.5” about the US 1980s would be false; writing “the model says 2-3” would be equally false. Keep the labels welded on: facts are research-verified, estimates are estimates, and the model’s 0.5 is a statement about the pinned world, not about 1983.' },
    { kind: 'callout', tone: 'historical', title: 'Friedman’s warning, and the price that proved it', text: 'The cost you just priced has a birthday argument. Milton Friedman’s 1968 AEA presidential address argued there is no long-run menu on the Phillips curve: try to hold unemployment below the NAIRU and expectations adjust, erasing the trade — the LRPC of lesson 5.3 is his legacy. The same logic cut the other way: expectations ADAPT, so disinflation cannot be costless either — the bill Δπ/β must actually be paid. The Volcker episode (CPI 13.5% in 1980 → 3.2% in 1983, unemployment peaking at 10.8% in December 1982, research-verified) is the register in which economists have read that bill ever since, with estimates near 2-3. The lesson’s sources — Friedman (1968) and the NCERT income-determination chapters — carry exactly this arc: expectations rule the trade, and the trade has a price.' },
    { kind: 'heading', text: 'The Exam Corner and the Chapter Close' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'The muscle numbers, exam-style (CUET economics, UGC-NET Economics unit 2, IES, A-Level/IB economics): the definition SR = gap point-years ÷ Δπ; the bill Δπ/β = 2 for the pinned world; the ratio SR = 1/β = 0.5; cold turkey (u = 7, gap 2, π lands 4 in one year); gradualism (u = 6, gaps 1 + 1, π 8 → 6 → 4); the credibility receipt SR = 0; the overshoot receipt (u = 9 → π = 0, four below target); the reverse-engineering 6/4 = 1.5; the Volcker register 13.5 → 3.2 with Δπ = 10.3 and peak 10.8 (Dec 1982), estimates near 2-3 labelled as estimates. One-line proofs earn full marks: state the curve, telescope the sum, divide by Δπ. If an answer quotes SR without naming the numerator’s units (point-years), the marker will find you.' },
    { kind: 'formula', name: 'The reverse-engineering bridge', latex: '\\text{SR} = \\frac{\\text{observed gap point-years}}{\\text{observed } \\Delta\\pi}', note: 'the definition read backward: an observed gap of 6 over an observed Δπ of 4 recovers SR = 1.5 — a measurement of how far the episode sat from the β = 2 promise of 0.5.' },
    { kind: 'terms', items: [
      { term: 'The sacrifice ratio', def: 'SR: cumulative unemployment-gap point-years ÷ total disinflation Δπ in points — the output pain per point of price relief. Pinned world: 2/4 = 0.5.' },
      { term: 'Point-year', def: 'one year of a one-point gap: u at 7 against u_N = 5 for one year is 2 point-years. The bill’s unit.' },
      { term: 'NAIRU (u_N)', def: 'the non-accelerating-inflation rate of unemployment — 5 here. Below it π rises; above it π falls; at it π holds steady (carried from 5.3).' },
      { term: 'Cold turkey', def: 'the whole disinflation in one push: u = 7 for one year, gap 2, π lands 4 at once. Pain front-loaded.' },
      { term: 'Gradualism', def: 'the disinflation in slices: u = 6 for two years, gaps 1 + 1, π 8 → 6 → 4. Pain spread.' },
      { term: 'Path independence', def: 'the theorem that every honest path pays Δπ/β point-years: timing changes the schedule, never the bill. SR = 1/β = 0.5 either way.' },
      { term: 'The credibility dividend', def: 'the SR = 0 case: believed announcements drop πᵉ to the target at once, the gap never opens. An argument central banks court, not a promise they extract.' },
      { term: 'The overshoot hazard', def: 'squeezing past the target: u = 9 lands π at 0, four points below the ordered 4 — point-years spent on disinflation nobody bought, with the ratio none the wiser.' },
    ] },
    { kind: 'example', title: 'Worked example — the reverse-engineering bridge', steps: [
      'State the observation: an episode shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4.',
      'Split: the definition runs both ways — SR = gap ÷ Δπ.',
      'Take: SR = 6/4 = 1.5 point-years per point of disinflation.',
      'Now: compare with the theorem world — β = 2 prices this purchase at SR = 0.5, so the observed path was three times dearer: 6 point-years for what the clean ladder would have done with 2.',
      'Check: multiply back — 1.5 × 4 = 6 point-years; the register closes exactly.',
      'Hence SR = 1.5: the observed trade carried an honest label of “dearer than the model” — expectations adapted slower or the curve shifted; the ratio measured the departure.',
    ], answer: 'SR = 6/4 = 1.5', figures: [{ caption: 'The reverse-engineering bridge: the observed gap 6 set over the observed Δπ 4 recovers SR = 1.5 — read backward from the data.', svg: macro5DSF3() }] },
    { kind: 'para', text: 'One closing look back at the chapter, because this lesson closes it. Chapter 5 assembled the whole demand-and-supply register of the macroeconomy, blade by blade. Lesson 5.1 built the AD curve itself — IS and LM chained across price levels into Y = 1800 + 1000/P. Lesson 5.2 graded the supply side — SRAS, the Keynesian floor, the classical vertical at Y_FE = 3050, the gap 250. Lesson 5.3 priced inflation — the Phillips arithmetic, β = 2, the ladder, the vertical long run. And this lesson priced disinflation — the bill Δπ/β, the ratio 1/β, the dividend of belief, the hazard of overshooting, the honesty of estimates. Demand assembled, supply graded, inflation priced, disinflation costed. The register is complete: you can now trace a policy from the money market to the price level to the unemployment it costs, and put a number on every promise it makes.' },
    { kind: 'para', text: 'And a closing word about the number you will most want to quote. The sacrifice ratio travels well — policy speeches use it, exam boards love it, the Volcker register made it famous. Use it the way this lesson taught you: with its units (point-years per point), its register (model 0.5 versus estimated 2-3), and its limits (path independence holds only while the curve stays linear and expectations adapt; credibility can beat the bound; overshooting can fake it). A number quoted without its borders is a slogan. A number quoted with its borders is economics. You now own the borders.' },
    { kind: 'quiz', title: 'Self-check — the disinflation bill, read aloud', items: [
      {
        q: 'The sacrifice ratio measures',
        options: ['the number of years the disinflation took, counted in calendar time', 'the cumulative unemployment-gap point-years divided by the total disinflation Δπ in points', 'the total disinflation Δπ divided by the number of years taken', 'the change in the unemployment RATE from the start to the finish', 'the money cost of the central bank’s disinflation program'],
        answer: 1,
        explain: 'The definition: add up every point-year the gap (u − u_N) stayed open, then divide by the points of disinflation achieved — 2/4 = 0.5 in the pinned world. Option one counts calendar time, not gap depth; option three inverts the ratio (it answers points per year, not years per point); option four is a level change, never a cumulative bill; option five walks off the model entirely — this ratio is written in point-years, not money.',
      },
      {
        q: 'In a Phillips world with slope β = 2 and adaptive expectations, the path-independent sacrifice ratio is',
        options: ['0.5', '2', '1', '4', '0.25'],
        answer: 0,
        explain: 'The theorem: SR = 1/β = 1/2 = 0.5, and no honest timing can move it. Option two is β itself — the slope, not its reciprocal; option one would be the answer at β = 1; option four is the Δπ of the pinned world wearing the wrong hat; option five would need β = 4. The ratio is fixed by the slope — the path only fixes the schedule.',
      },
      {
        q: 'Cold turkey from π = 8 pins unemployment at u = 7 for one year (u_N = 5, β = 2). That year’s contribution to the sacrifice bill is',
        options: ['0 point-years — disinflation is free', '0.5 point-years', '1 point-year', '2 point-years — gap 2 held for 1 year', '4 point-years'],
        answer: 3,
        explain: 'The gap is u − u_N = 7 − 5 = 2, held for one year: 2 point-years, and it buys π = 8 − 2 × 2 = 4 — the whole job at once. Option one is the credibility dream, not the adaptive world; 0.5 is the RATIO, not the bill; 1 is the gradualist year’s gap; 4 is the overshooter’s gap at u = 9 — a different, costlier story.',
      },
      {
        q: 'The disinflation announcement is fully believed, so πᵉ drops to the target at once. The sacrifice ratio is',
        options: ['0.5 — the theorem still binds', '1', '2', '0.25', '0 — u never leaves 5, the gap never opens'],
        answer: 4,
        explain: 'Belief moves expectations before the gap can open: the curve becomes π = 4 − 2(u − 5), and at u = 5 inflation lands on 4 with zero gap — SR = 0. Option one is the adaptive world’s answer, the bound the dividend escapes; options two and four misprice the slope; option three is β, not a ratio. Honest label: this is the argument central banks court, not a promise they extract.',
      },
      {
        q: 'An observed episode shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4. The sacrifice ratio is',
        options: ['0.5', '10', '1.5', '2', '24'],
        answer: 2,
        explain: 'Read backward: SR = gap ÷ Δπ = 6/4 = 1.5 point-years per point. Option one is the β = 2 textbook world — the observed episode is three times dearer, which is exactly the information the ratio carries; 10 is the Volcker Δπ wearing the wrong hat; 2 inverts the division (Δπ ÷ gap); 24 multiplies the register instead of dividing it.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises — price the disinflation before you promise it', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the sacrifice-ratio definition in words and in symbols, then apply it to the pinned register: cumulative gap 2 point-years over Δπ = 4.',
            solution: [
              'Split: the definition — SR is the cumulative unemployment-gap point-years ÷ the total disinflation Δπ in points.',
              'Take: the register — gap 2 point-years over Δπ 4 points.',
              'Now: divide — SR = 2/4 = 0.5 point-years per point.',
              'Hence SR = gap ÷ Δπ: the pinned world prices disinflation at 0.5 point-years per point.',
            ],
            answer: 'SR = cumulative gap point-years ÷ Δπ = 2/4 = 0.5',
          },
          {
            q: 'State the path-independence theorem SR = 1/β and evaluate it at β = 2. Then confirm it against the definition using the pinned register (gap 2, Δπ 4).',
            solution: [
              'Split: the theorem — with a linear Phillips curve and adaptive expectations, SR = 1/β.',
              'Take: β = 2, so SR = 1/2 = 0.5.',
              'Now: the definition agrees — the bill is Δπ/β = 4/2 = 2 point-years, and 2/4 = 0.5. Both routes land on the same number.',
              'Hence SR = 1/β = 0.5: the adaptive-expectations answer, whichever path is taken.',
            ],
            answer: 'SR = 1/β = 1/2 = 0.5',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compute the total cost of the pinned disinflation (π₀ = 8 to π_T = 4, β = 2) in point-years, before any timing is chosen.',
            solution: [
              'Split: the bill formula — total gap point-years = Δπ/β.',
              'Take: Δπ = 8 − 4 = 4 and β = 2, so the bill is 4/2 = 2 point-years.',
              'Now: sanity — each point-year buys β = 2 points of disinflation, so 2 point-years buy exactly the 4 points ordered.',
              'Hence the total cost is 2 point-years, fixed before any path is picked.',
            ],
            answer: 'total cost = Δπ/β = 4/2 = 2 point-years',
          },
          {
            q: 'Cold turkey: the economy jumps to u = 7 and stays one year (u_N = 5, β = 2, inflation starts at 8). Verify the gap, the inflation landing, and the ratio.',
            solution: [
              'Split: the gap — u − u_N = 7 − 5 = 2 point-years, all in the single year.',
              'Take: the landing — π = πᵉ − β × gap = 8 − 2 × 2 = 4: the target reached at once.',
              'Now: the ratio — SR = 2/4 = 0.5.',
              'Hence cold turkey pays gap 2 in 1 year and lands π at 4, ratio 0.5.',
            ],
            answer: 'gap 2 in 1 year (u = 7); π lands 4 at once',
          },
          {
            q: 'Gradualism: hold u = 6 for two years (β = 2, inflation starts at 8). Verify each year’s inflation, the gaps, and the landing.',
            solution: [
              'Split: year 1 — expectations πᵉ = 8, gap 6 − 5 = 1, so π = 8 − 2 × 1 = 6.',
              'Take: year 2 — expectations adapt down to 6, gap 1 again, so π = 6 − 2 = 4: the target reached.',
              'Now: the bill — gaps 1 + 1 = 2 point-years across the two years.',
              'Hence gradualism pays 1 + 1 = 2 point-years and walks π 8 → 6 → 4.',
            ],
            answer: 'gaps 1 + 1 = 2 over 2 years; π 8 → 6 → 4',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Path independence: show that cold turkey (gap 2, one year) and gradualism (gaps 1 + 1, two years) cost exactly the same total, and state the ratio both ways.',
            solution: [
              'Split: the cold-turkey bill — one year of gap 2 = 2 point-years.',
              'Take: the gradualist bill — two years of gap 1: 1 + 1 = 2 point-years.',
              'Now: the totals match, and both divide by the same Δπ = 4 — SR = 2/4 = 0.5 either way.',
              'Check: the theorem said so in advance — SR = 1/β = 0.5 for every honest path.',
              'Hence both paths cost exactly 2 point-years: the timing changes, the bill does not.',
            ],
            answer: 'both paths cost exactly 2 — SR = 0.5 either way (path independence)',
          },
          {
            q: 'Credibility: the announcement is believed, so πᵉ drops to 4 at once. Show that u stays at 5, the gap is 0, and SR = 0.',
            solution: [
              'Split: the curve with the new expectation — π = 4 − 2(u − 5).',
              'Take: at u = 5 the gap term vanishes and π = 4 — the target with zero unemployment cost.',
              'Now: the register — gap 0 point-years over Δπ 4 gives SR = 0/4 = 0.',
              'Hence full credibility delivers SR = 0: belief deleted the bill.',
            ],
            answer: 'SR = 0 (u stays 5, gap 0, π lands 4 with belief)',
          },
          {
            q: 'Ladder arithmetic: walk the gradualist path year by year from π = 8 with u held at 6, and verify π reaches 4 in two years.',
            solution: [
              'Split: year 1 — expectations πᵉ = 8, gap 1, so π = 8 − 2 × 1 = 6.',
              'Take: year 2 — expectations adapt to 6, gap 1, so π = 6 − 2 × 1 = 4.',
              'Now: the steps read 8 → 6 → 4 — two points per year from one point of gap each year.',
              'Check: the bill 1 + 1 = 2 point-years matches Δπ/β = 4/2.',
              'Hence the ladder runs 8 → 6 → 4: the target in two years, gaps 1 + 1, total 2.',
            ],
            answer: 'π: 8 → 6 → 4; gaps 1 + 1; total 2 point-years',
            figures: [{ caption: 'The gradualist ladder: inflation steps down 8 → 6 → 4 at two points per rung, each rung priced at gap 1 × β 2.', svg: macro5DSF1() }],
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'The Volcker register (research-verified): US CPI inflation ran 13.5% in 1980 and 3.2% in 1983. Compute Δπ and state the unemployment peak with its date.',
            solution: [
              'Split: the disinflation — Δπ = 13.5 − 3.2 = 10.3 points.',
              'Take: the peak — unemployment reached 10.8% in December 1982 (a research-verified fact).',
              'Now: label discipline — these are measured facts; the sacrifice ratio OF this episode is an estimate, never a pin.',
              'Hence Δπ = 10.3 points with the unemployment peak 10.8% (Dec 1982): the register, honestly labelled.',
            ],
            answer: 'Δπ = 13.5 − 3.2 = 10.3 points (Volcker register)',
          },
          {
            q: 'Estimate honesty: what sacrifice-ratio values does the literature report for the Volcker episode, and why must they carry the estimate label rather than pin status?',
            solution: [
              'Split: the literature — estimates for this episode cluster near 2-3.',
              'Take: one accounting — Blinder’s 1980-84 arithmetic prices it at 2.1, as cited in Ball (1993, NBER working paper 4306).',
              'Now: the label — different analysts measure different gaps over different windows, so the number is an estimate; our pinned 0.5 lives in the model world, not in the US data.',
              'Hence estimates near 2-3 (Blinder’s accounting 2.1): reported as estimates, never as pins.',
            ],
            answer: 'estimates 2-3 — a research estimate, not a pin (Blinder 2.1 via Ball 1993)',
          },
          {
            q: 'Reverse-engineering: an observed episode shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4. Recover SR and read what it says about the trade.',
            solution: [
              'Split: the definition run backward — SR = gap ÷ Δπ = 6/4.',
              'Take: SR = 1.5 — one and a half point-years per point of disinflation.',
              'Now: the reading — the β = 2 theorem world would charge 0.5, so this path bought 4 points with 6 point-years: three times dearer than the clean ladder.',
              'Hence SR = 6/4 = 1.5: the observed trade was far dearer than the β = 2 promise.',
            ],
            answer: 'SR = 6/4 = 1.5',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'The overshoot: cold turkey jumps to u = 9 instead of 7 (β = 2, inflation starts at 8). Where does π land, and what was wasted?',
            solution: [
              'Split: the gap — u − u_N = 9 − 5 = 4 point-years in the single year.',
              'Take: the landing — π = 8 − 2 × 4 = 0: four points BELOW the ordered target of 4.',
              'Now: the waste — the extra 4 points of disinflation were never ordered; their point-years were spent for nothing, and the ratio (4/8 = 0.5) cannot see it.',
              'Hence u = 9 lands π at 0: overshoot — overkill four points below the 4 target.',
            ],
            answer: 'u = 9: π = 8 − 2 × 4 = 0 — below the 4 target (overshoot)',
            figures: [{ caption: 'The overshoot hazard: the gap-4 bar drives inflation from 8 to 0, four points below the dashed target of 4.', svg: macro5DSF2() }],
          },
          {
            q: 'Design trade-off: a policymaker must take inflation from 8 to 4. Compare the two honest timings and say what the choice between them is really about.',
            solution: [
              'Split: cold turkey — u = 7 for one year, gap 2, π lands 4 at once; pain front-loaded.',
              'Take: gradualism — u = 6 for two years, gaps 1 + 1, π 8 → 6 → 4; pain spread.',
              'Now: the theorem — both cost exactly 2 point-years (SR = 0.5), so the choice is about TIMING: how fast the pain arrives and how soon credibility can build, never about the total.',
              'Hence same total 2, different timing: the design trade-off is a schedule question, not a bill question.',
            ],
            answer: 'same total 2; different timing — 1 year of gap 2 vs 2 years of gap 1',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Prove SR = 1/β: start from π_t = πᵉ_t − β(u_t − u_N) with adaptive expectations πᵉ_t = π_(t−1), telescope the sum, and divide.',
            solution: [
              'Split: one year of gap — π_(t−1) − π_t = β(u_t − u_N), so each gap-year buys β points.',
              'Take: sum over the episode — the π terms telescope: π₀ − π_T = Δπ = β × Σ(u_t − u_N).',
              'Now: solve for the bill — Σ(u_t − u_N) = Δπ/β, whatever the path; divide by Δπ and the ratio is SR = (Δπ/β)/Δπ = 1/β.',
              'Check: at β = 2 this gives SR = 0.5, matching the pinned world’s 2/4.',
              'Hence SR = 1/β: the ratio is fixed by the slope, not by the path.',
            ],
            answer: 'SR = (Δπ/β)/Δπ = 1/β — path-independent by the linear PC + adaptive expectations',
          },
          {
            q: 'The bound: explain why 0 ≤ SR ≤ 1/β, locating each end of the interval, and place the pinned world and the credibility case inside it.',
            solution: [
              'Split: the upper end — with adaptive expectations every gap-year buys exactly β points, so no honest path beats Δπ/β: SR ≤ 1/β = 0.5.',
              'Take: the lower end — if the announcement is believed, πᵉ jumps to the target, the gap stays 0 and SR = 0.',
              'Now: place the cases — the pinned world sits on the ceiling (SR = 0.5, full adaptation); the believed announcement sits on the floor (SR = 0); observed episodes live between.',
              'Hence 0 ≤ SR ≤ 1/β: 0 at full credibility, 1/β at full adaptation.',
            ],
            answer: '0 ≤ SR ≤ 1/β — 0 at full credibility, 1/β at full adaptation',
          },
        ],
      },
    ] },
  ],
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'aggregate-demand-and-supply',
  title: 'Aggregate Demand and Supply',
  summary:
    'The AD curve assembled from IS-LM; the AS register — the classical vertical, the Keynesian horizontal and the modern expectations-graded curve; the Phillips-curve arithmetic with the NAIRU name; disinflation\u2019s sacrifice ratio priced; and the two-regime honesty told.',
  status: 'complete',
  lessons: [lessonMacro5A, lessonMacro5B, lessonMacro5C, lessonMacro5D],
}

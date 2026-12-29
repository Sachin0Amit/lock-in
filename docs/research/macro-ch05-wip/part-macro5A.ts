import type { Lesson } from '../../../src/data/library/types'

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

import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro302.ts — part file for MACROECONOMICS lesson 3.2
 * "The Multiplier Geometry" (EXAM-GAP LANE RUN 34, seat 34-b;
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder — the swarm
 * launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: one injection of spending propagates through the
 * consumption ledger into a many-round chain — the round-by-round
 * table (60, 45, 33.75, 25.3125, 18.984375, 14.23828125 …), the
 * geometric series that sums to ΔI/(1−b), the multiplier defined
 * k = 1/(1−MPC) = 1/MPS with the ladder 0.5→2, 0.6→2.5, 0.75→4,
 * 0.8→5, 0.9→10, the parallel AE shift read on the cross (E at 1080
 * to E′ at 1320, ΔY = 240 = 4×60, the +60 excess-demand wedge at the
 * old equilibrium), and the named NCERT cross-check pair.
 *
 * Pinned numbers (recomputed in v-macro302.ts): Y* = 1080; Y₁ = 1320;
 * ΔY = 240; rounds and partial sums as above; remainder after round 6
 * = 42.71484375; AD(1080) = 1140, excess 60; variant V2 a = 90,
 * b = 0.8, I = 110 → Y* = 1000, +50 → 1250, k = 5, rounds 50/40/32.
 * Palette = macro3B (vivid warm table only); helpers prefixed macro3B
 * so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3B = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3B SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3B = (v: number): number => Math.round(v * 10) / 10

const macro3BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3B(w)} ${r3B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3BFONT}">${body}</svg>`

const macro3BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3B(x)}" y="${r3B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(x2)}" y2="${r3B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3BDot = (x: number, y: number, color: string = macro3B.ink, r = 3.4): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${color}"/>`

const macro3BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3B.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3B(x2)},${r3B(y2)} ${r3B(hx + px)},${r3B(hy + py)} ${r3B(hx - px)},${r3B(hy - py)}`
  return `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(hx)}" y2="${r3B(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3BPill = (x: number, y: number, label: string, color: string = macro3B.teal, size = 10, fill: string = macro3B.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3B(x)}" y="${r3B(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3B(x + w / 2)}" y="${r3B(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3BBadge = (cx: number, cy: number, digit: string, color: string = macro3B.mid): string =>
  `<circle cx="${r3B(cx)}" cy="${r3B(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3B(cx)}" y="${r3B(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the cross shift: AE₀ (intercept 270) to AE₁ (intercept 330)    */
const macro3BFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y      // Y in [0,1440] → [70,630]
  const Yv = (v: number): number => 350 - 0.2153 * v    // v in [0,1440] → [350,40]
  p.push(macro3BRect(8, 8, 664, 384, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the cross shift — a +60 injection moves AE up in parallel', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(70, 40, 70, 350, macro3B.ink, 2))
  p.push(macro3BLine(70, 350, 630, 350, macro3B.ink, 2))
  // the 45 degree line
  p.push(macro3BLine(70, Yv(0), 630, Yv(1440), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BTxt(120, Yv(60) - 10, '45° line', 11, macro3B.tealInk, 'start', '700'))
  // AE0 and AE1
  p.push(macro3BLine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3B.mid, 2.6))
  p.push(macro3BLine(70, Yv(330), 630, Yv(330 + 0.75 * 1440), macro3B.accent, 2.6))
  p.push(macro3BTxt(150, Yv(270) + 16, 'AE₀ (I = 150)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(110, Yv(330) - 8, 'AE₁ (I = 210)', 11, macro3B.accent, 'start', '700'))
  // equilibria
  p.push(macro3BDot(X(1080), Yv(1080), macro3B.ink, 4))
  p.push(macro3BBadge(X(1080) - 4, Yv(1080) + 24, '1', macro3B.accent))
  p.push(macro3BBadge(X(1320) - 24, Yv(1320) - 20, '2', macro3B.accent))
  p.push(macro3BDot(X(1320), Yv(1320), macro3B.accent, 4))
  p.push(macro3BTxt(X(1320) - 36, Yv(1320) + 30, 'E′ at (1320, 1320)', 11, macro3B.accent, 'start', '700'))
  // the wedge at the old Y*
  p.push(macro3BLine(X(1080), Yv(1140), X(1080), Yv(1080), macro3B.warn, 3))
  p.push(macro3BTxt(X(1080) + 8, Yv(1110) - 16, '+60', 11, macro3B.warn, 'start', '700'))
  // axis ticks
  for (const y of [1080, 1320]) p.push(macro3BTxt(X(y), 366, String(y), 10.5, macro3B.tealInk))
  p.push(macro3BTxt(64, 366, '0', 10.5, macro3B.tealInk))
  p.push(macro3BTxt(628, 384, 'income Y (₹ crore)', 11.5, macro3B.ink, 'end', '700'))
  p.push(macro3BTxt(88, 54, 'planned expenditure', 11.5, macro3B.ink, 'start', '700'))
  p.push(macro3BPill(420, 62, 'ΔY = 240 = 4 × 60', macro3B.conn, 11, macro3B.tintA))
  return macro3BSvg(680, 400, 'Cross shift: AE0 with intercept 270 and AE1 with intercept 330 rise in parallel, equilibria move from E at income 1080 to E prime at 1320, and a 60-unit excess demand wedge sits at the old equilibrium', p.join(''))
}

/* F2 — the rounds bars: 60, 45, 33.75, 25.31, 18.98, 14.24 decaying   */
const macro3BFig2 = (): string => {
  const p: string[] = []
  const rounds = [60, 45, 33.75, 25.31, 18.98, 14.24]
  p.push(macro3BRect(8, 8, 664, 336, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the spending rounds — each is 0.75 of the one before', 13, macro3B.ink, 'middle', '700'))
  const base = 292
  const scale = 1.9 // 60 → 114 px; the 240 limit rides above the bars
  rounds.forEach((v, i) => {
    const x = 90 + i * 88
    const h = v * scale
    p.push(macro3BRect(x, base - h, 56, h, i === 0 ? macro3B.accent : macro3B.mid, macro3B.ink, 1.2, 4))
    p.push(macro3BTxt(x + 28, base - h - 8, String(rounds[i]), 10.5, macro3B.ink, 'middle', '700'))
    p.push(macro3BTxt(x + 28, base + 16, `R${i + 1}`, 10.5, macro3B.tealInk, 'middle', '700'))
    if (i < rounds.length - 1) {
      p.push(macro3BTxt(x + 72, base - h - 22, '×0.75', 10.5, macro3B.conn, 'middle', '700'))
    }
  })
  p.push(macro3BLine(70, base, 630, base, macro3B.ink, 2))
  p.push(macro3BTxt(600, 310, 'round', 10.5, macro3B.tealInk, 'end', '700'))
  p.push(macro3BPill(232, 52, 'each round shrinks by MPC = 0.75, so the chain converges', macro3B.conn, 11, macro3B.tintA))
  p.push(macro3BTxt(90, 82, 'spending of round R1 = the injection ΔI = 60', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 352, 'Rounds bars: the injection 60 is followed by 45, 33.75, 25.31, 18.98 and 14.24, every round 0.75 times the previous one, a decaying chain that converges', p.join(''))
}

/* F3 — the partial-sums staircase climbing toward the 240 asymptote   */
const macro3BFig3 = (): string => {
  const p: string[] = []
  const sums = [60, 105, 138.75, 164.06, 183.05, 197.29]
  p.push(macro3BRect(8, 8, 664, 336, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the partial sums climb the staircase to 240', 13, macro3B.ink, 'middle', '700'))
  const Yv = (v: number): number => 292 - v * 0.95  // 240 → 63.8
  p.push(macro3BLine(70, 40, 70, 292, macro3B.ink, 2))
  p.push(macro3BLine(70, 292, 630, 292, macro3B.ink, 2))
  // the 240 asymptote
  p.push(macro3BLine(70, Yv(240), 630, Yv(240), macro3B.warn, 1.8, '7 5'))
  p.push(macro3BTxt(626, Yv(240) - 8, 'total = 240', 11, macro3B.warn, 'end', '700'))
  // staircase
  const x0 = 110
  const step = 80
  let px = x0
  let py = Yv(0)
  sums.forEach((v, i) => {
    const nx = px + step
    const ny = Yv(v)
    p.push(macro3BLine(px, py, nx, py, macro3B.mid, 2.2))
    p.push(macro3BLine(nx, py, nx, ny, macro3B.accent, 2.2))
    p.push(macro3BDot(nx, ny, macro3B.accent, 3.6))
    p.push(macro3BTxt(nx + 6, ny - 8, String(sums[i]), 10.5, macro3B.ink, 'start', '700'))
    p.push(macro3BTxt(nx, 310, `R${i + 1}`, 10.5, macro3B.tealInk, 'middle', '700'))
    px = nx
    py = ny
  })
  p.push(macro3BTxt(70, 310, '0', 10.5, macro3B.tealInk, 'middle', '700'))
  p.push(macro3BTxt(90, 84, 'six rounds reach 197.29 — the remaining 42.71 trails in across later rounds', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(88, 54, 'cumulative ΔY', 11.5, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 352, 'Partial sums staircase: cumulative income change climbs 60, 105, 138.75, 164.06, 183.05 and 197.29 toward the dashed total of 240', p.join(''))
}

/* F4 — the k-vs-MPC curve through the five ladder points              */
const macro3BFig4 = (): string => {
  const p: string[] = []
  const X = (m: number): number => 90 + (m - 0.4) * (540 / 0.55)  // m in [0.4,0.95]
  const Yv = (k: number): number => 300 - k * 25                  // k in [0,10]
  p.push(macro3BRect(8, 8, 664, 336, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the multiplier curve — k = 1/(1 − MPC) explodes as MPC nears 1', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(70, 40, 70, 300, macro3B.ink, 2))
  p.push(macro3BLine(70, 300, 630, 300, macro3B.ink, 2))
  // curve through sampled points up to m = 0.9 (k = 10 — beyond, the curve exits the frame)
  const pts: string[] = []
  for (let m = 0.4; m <= 0.901; m += 0.02) pts.push(`${r3B(X(m))},${r3B(Yv(1 / (1 - m)))}`)
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${macro3B.accent}" stroke-width="2.8" stroke-linecap="round"/>`)
  const ladder: Array<[number, number, string]> = [
    [0.5, 2, 'k = 2'], [0.6, 2.5, 'k = 2.5'], [0.75, 4, 'k = 4'], [0.8, 5, 'k = 5'], [0.9, 10, 'k = 10'],
  ]
  ladder.forEach(([m, k, lbl], i) => {
    p.push(macro3BDot(X(m), Yv(k), macro3B.accent, 4))
    const leftSide = i === 2 || i === 3
    p.push(macro3BTxt(X(m) + (leftSide ? -10 : 8), Yv(k) - (leftSide ? 8 : 10), lbl, 10.5, macro3B.ink, leftSide ? 'end' : 'start', '700'))
    p.push(macro3BTxt(X(m), 316, String(m), 10.5, macro3B.tealInk, 'middle', '700'))
  })
  p.push(macro3BBadge(X(0.75) + 22, Yv(4) + 20, 'W', macro3B.conn))
  p.push(macro3BTxt(X(0.75) + 36, Yv(4) + 24, 'world W runs here', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(64, 316, '0', 10.5, macro3B.tealInk))
  p.push(macro3BTxt(628, 332, 'MPC', 11.5, macro3B.ink, 'end', '700'))
  p.push(macro3BTxt(88, 54, 'multiplier k', 11.5, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 352, 'Multiplier curve: k equals 1 over 1 minus MPC, passing through k 2 at MPC 0.5, 2.5 at 0.6, 4 at 0.75, 5 at 0.8 and 10 at 0.9, rising steeply toward MPC 1', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the E → E′ read on the cross zoom                             */
const macro3BSF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 60 + (Y - 900) * 0.95
  const Yv = (v: number): number => 280 - (v - 900) * 0.36
  p.push(macro3BRect(8, 8, 664, 312, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the shift read on the cross: E → E′', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(60, Yv(900), 535, Yv(1500), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BLine(60, Yv(945), 535, Yv(1395), macro3B.mid, 2.4))
  p.push(macro3BLine(60, Yv(1005), 535, Yv(1455), macro3B.accent, 2.4))
  p.push(macro3BTxt(66, 300, '45°', 11, macro3B.tealInk, 'start', '700'))
  p.push(macro3BTxt(66, 268, 'AE₀', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(66, 210, 'AE₁', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BDot(X(1080), Yv(1080), macro3B.ink, 4))
  p.push(macro3BTxt(X(1080) + 10, Yv(1080) + 18, 'E (1080, 1080)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BDot(X(1320), Yv(1320), macro3B.accent, 4))
  p.push(macro3BTxt(X(1320) - 130, Yv(1320) - 10, 'E′ (1320, 1320)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BLine(X(1080), Yv(1080), X(1080), 296, macro3B.ink, 1.4, '5 4'))
  p.push(macro3BLine(X(1320), Yv(1320), X(1320), 296, macro3B.accent, 1.4, '5 4'))
  p.push(macro3BArrow(X(1080), 296, X(1320), 296, macro3B.conn, 2))
  p.push(macro3BTxt((X(1080) + X(1320)) / 2, 286, 'ΔY = 240', 11.5, macro3B.conn, 'middle', '700'))
  return macro3BSvg(680, 320, 'Zoom on the cross: the parallel AE lines cross the 45 degree line at E with income 1080 and at E prime with income 1320, a rise of 240', p.join(''))
}

/* SF2 — the wedge zoom at the old Y* = 1080                           */
const macro3BSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 60 + (Y - 1020) * 4
  const Yv = (v: number): number => 260 - (v - 1000) * 1.1
  p.push(macro3BRect(8, 8, 664, 312, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the excess-demand wedge at the old equilibrium Y = 1080', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(60, Yv(1020), 420, Yv(1110), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BLine(60, Yv(1035), 420, Yv(1112.5), macro3B.mid, 2.4))
  p.push(macro3BLine(60, Yv(1095), 420, Yv(1162.5), macro3B.accent, 2.4))
  p.push(macro3BTxt(66, 296, '45°', 11, macro3B.tealInk, 'start', '700'))
  p.push(macro3BTxt(66, 236, 'AE₀', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(66, 96, 'AE₁', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BLine(X(1080), Yv(1140), X(1080), Yv(1080), macro3B.warn, 3))
  p.push(macro3BDot(X(1080), Yv(1080), macro3B.ink, 4))
  p.push(macro3BDot(X(1080), Yv(1140), macro3B.accent, 4))
  p.push(macro3BTxt(X(1080) + 12, Yv(1080) + 16, 'E at (1080, 1080)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(X(1080) + 12, Yv(1140) + 16, 'AD point (1080, 1140)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BTxt(X(1080) + 12, Yv(1110) + 4, '+60', 11.5, macro3B.warn, 'start', '700'))
  p.push(macro3BPill(60, 286, 'spending wanted 1140 against output 1080 — inventories drain, output expands', macro3B.warn, 10.5, macro3B.tintB))
  return macro3BSvg(680, 320, 'Wedge zoom at income 1080: the new AE line sits 60 above the old one, so demand 1140 exceeds output 1080 and inventories drain', p.join(''))
}

/* SF3 — the chain boxes: 60 → 45 → 33.75 → …                          */
const macro3BSF3 = (): string => {
  const p: string[] = []
  p.push(macro3BRect(8, 8, 664, 280, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the first three rounds of the chain', 13, macro3B.ink, 'middle', '700'))
  const boxes = [
    { x: 50, r: 'R1', v: 'spends 60' },
    { x: 250, r: 'R2', v: 'spends 45' },
    { x: 450, r: 'R3', v: 'spends 33.75' },
  ]
  boxes.forEach((b) => {
    p.push(macro3BRect(b.x, 110, 150, 74, macro3B.white, macro3B.structure, 2, 8))
    p.push(macro3BTxt(b.x + 75, 138, b.r, 11.5, macro3B.tealInk, 'middle', '700'))
    p.push(macro3BTxt(b.x + 75, 166, b.v, 11.5, macro3B.accent, 'middle', '700'))
  })
  p.push(macro3BArrow(200, 147, 250, 147, macro3B.conn, 2.2))
  p.push(macro3BTxt(225, 136, '×0.75', 10.5, macro3B.conn, 'middle', '700'))
  p.push(macro3BArrow(400, 147, 450, 147, macro3B.conn, 2.2))
  p.push(macro3BTxt(425, 136, '×0.75', 10.5, macro3B.conn, 'middle', '700'))
  p.push(macro3BTxt(625, 152, '…', 15, macro3B.ink, 'middle', '700'))
  p.push(macro3BPill(258, 226, '60 + 45 + 33.75 + 25.31 + … = 240', macro3B.conn, 11, macro3B.tintA))
  p.push(macro3BTxt(60, 260, 'every recipient re-spends three quarters of what it receives', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 288, 'Chain boxes: round 1 spends 60, round 2 spends 45, round 3 spends 33.75, each 0.75 of the previous, continuing toward the 240 total', p.join(''))
}

/* SF4 — the k ladder pair: MPC 0.75 → k 4, MPC 0.8 → k 5              */
const macro3BSF4 = (): string => {
  const p: string[] = []
  p.push(macro3BRect(8, 8, 664, 340, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the same injection, two slopes: k at 0.75 vs 0.8', 13, macro3B.ink, 'middle', '700'))
  const base = 250
  const scale = 30
  p.push(macro3BRect(200, base - 4 * scale, 90, 4 * scale, macro3B.mid, macro3B.ink, 1.2, 4))
  p.push(macro3BTxt(245, base - 4 * scale - 8, 'k = 4', 11.5, macro3B.ink, 'middle', '700'))
  p.push(macro3BTxt(245, base + 20, 'MPC 0.75', 11, macro3B.tealInk, 'middle', '700'))
  p.push(macro3BRect(380, base - 5 * scale, 90, 5 * scale, macro3B.accent, macro3B.ink, 1.2, 4))
  p.push(macro3BTxt(425, base - 5 * scale - 8, 'k = 5', 11.5, macro3B.ink, 'middle', '700'))
  p.push(macro3BTxt(425, base + 20, 'MPC 0.8', 11, macro3B.tealInk, 'middle', '700'))
  p.push(macro3BLine(70, base, 630, base, macro3B.ink, 2))
  p.push(macro3BPill(198, 296, 'the same 60 injection lifts income 240 against 300', macro3B.conn, 11, macro3B.tintA))
  p.push(macro3BTxt(70, 60, 'k = 1/(1 − MPC): a fifth of extra saving leaks away each round in the 0.8 world', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 348, 'Two bars: the multiplier is 4 at MPC 0.75 and 5 at MPC 0.8, so the same 60 injection raises income 240 versus 300', p.join(''))
}

/* SF5 — the V2 cross: a = 90, b = 0.8, I = 110 → Y* 1000 → 1250       */
const macro3BSF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.42 * Y
  const Yv = (v: number): number => 340 - 0.22 * v
  p.push(macro3BRect(8, 8, 664, 372, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'variant world V2: C = 90 + 0.8Y, I = 110 → the shift', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(70, 40, 70, 340, macro3B.ink, 2))
  p.push(macro3BLine(70, 340, 630, 340, macro3B.ink, 2))
  p.push(macro3BLine(70, Yv(0), 630, Yv(1300), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BLine(70, Yv(200), 630, Yv(200 + 0.8 * 1300), macro3B.mid, 2.4))
  p.push(macro3BLine(70, Yv(250), 630, Yv(250 + 0.8 * 1300), macro3B.accent, 2.4))
  p.push(macro3BTxt(84, 300, 'AE₀ (a + I = 200)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(84, 268, 'AE₁ (a + I = 250)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BTxt(96, Yv(30) - 10, '45°', 11, macro3B.tealInk, 'start', '700'))
  p.push(macro3BDot(X(1000), Yv(1000), macro3B.ink, 4))
  p.push(macro3BTxt(X(1000) + 4, Yv(1000) + 22, 'E (1000, 1000)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BDot(X(1250), Yv(1250), macro3B.accent, 4))
  p.push(macro3BTxt(X(1250) - 120, Yv(1250) - 12, 'E′ (1250, 1250)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BPill(380, 90, 'ΔY = 250 = 5 × 50', macro3B.conn, 10.5, macro3B.tintA))
  p.push(macro3BTxt(628, 358, 'income', 11.5, macro3B.ink, 'end', '700'))
  return macro3BSvg(680, 380, 'V2 cross: AE0 intercept 200 crosses 45 degrees at 1000, AE1 intercept 250 crosses at 1250, the multiplier 5 lifting income by 250', p.join(''))
}

/* SF6 — the series sum strip: segments sum to 240                     */
const macro3BSF6 = (): string => {
  const p: string[] = []
  p.push(macro3BRect(8, 8, 664, 300, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the geometric series as one stacked bar: 240 in total', 13, macro3B.ink, 'middle', '700'))
  const segs = [
    { v: 60, lbl: '60', name: 'R1', fill: macro3B.accent, txt: macro3B.white },
    { v: 45, lbl: '45', name: 'R2', fill: macro3B.mid, txt: macro3B.white },
    { v: 33.75, lbl: '33.75', name: 'R3', fill: macro3B.teal, txt: macro3B.white },
    { v: 25.31, lbl: '25.31', name: 'R4', fill: macro3B.sep, txt: macro3B.inkOnPaper },
    { v: 18.98, lbl: '18.98', name: 'R5', fill: macro3B.grid, txt: macro3B.inkOnPaper },
    { v: 14.24, lbl: '14.24', name: 'R6', fill: macro3B.tintB, txt: macro3B.inkOnPaper },
    { v: 42.71, lbl: '42.71', name: 'later', fill: macro3B.tintA, txt: macro3B.inkOnPaper },
  ]
  let x = 70
  const yTop = 140
  const hgt = 54
  const unit = 520 / 240
  for (const s of segs) {
    const w = s.v * unit
    p.push(macro3BRect(x, yTop, w, hgt, s.fill, macro3B.ink, 1.2, 3))
    p.push(macro3BTxt(x + w / 2, yTop + hgt / 2 + 4, s.lbl, 10.5, s.txt, 'middle', '700'))
    p.push(macro3BTxt(x + w / 2, yTop + hgt + 16, s.name, 10.5, macro3B.tealInk, 'middle', '700'))
    x += w
  }
  p.push(macro3BLine(70, 118, 590, 118, macro3B.conn, 1.6))
  p.push(macro3BTxt(330, 110, 'total ΔY = 240', 11.5, macro3B.conn, 'middle', '700'))
  p.push(macro3BTxt(70, 250, 'each segment is 0.75 of the one before — the tail shrinks forever and adds up to exactly 42.71 here', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 300, 'Stacked bar: rounds 60, 45, 33.75, 25.31, 18.98, 14.24 and the later tail of 42.71 compose the total income change of 240', p.join(''))
}

export const lessonMacro302: Lesson = {
  id: 'macro-kc-multiplier-geometry',
  number: '3.2',
  title: 'The Multiplier Geometry',
  concepts: ['the multiplier', 'autonomous investment shift', 'the rounds chain', 'geometric series', 'marginal propensity to consume', 'parallel AE shift', 'excess demand wedge'],
  objectives: [
    'Trace one investment injection through the round-by-round spending chain it generates on world W',
    'Sum the rounds as a geometric series and derive ΔY = ΔI/(1 − b) = 240 for the ΔI = 60 shift',
    'Define the multiplier k = 1/(1 − MPC) = 1/MPS and read the k-ladder from MPC 0.5 to 0.9',
    'Read the parallel AE shift on the cross: E at 1080 to E′ at 1320, with the +60 excess-demand wedge at the old equilibrium',
    'Carry the whole machine to variant world V2 (C = 90 + 0.8Y, I = 110) where k = 5',
  ],
  prerequisites: ['macro-kc-mpc-ledger'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lesson 3.1 built the consumption ledger and ended with a promise: the slope b would turn out to govern everything this chapter computes. This lesson keeps that promise. It begins with the smallest possible experiment — firms raise planned investment by 60 crore and hold it there — and asks what happens to national income. The naive answer is “income rises by 60”. The true answer on world W is that income rises by 240, four times the injection, and the lesson’s job is to make that factor of four feel inevitable rather than magical. The extra 180 is not created out of nothing: it is the injection being spent, received, re-spent, received again — passed along the consumption ledger in ever-smaller rounds until the chain dies away.' },
    { kind: 'para', text: 'The mechanism deserves a name before the arithmetic: this is the multiplier, the single most quoted number in Keynesian macroeconomics and a fixture of every exam board this chapter serves. CUET economics asks its definition; CBSE class 12 asks its numericals; UGC-NET Economics unit 2 asks for its derivation from the consumption function; IES general economics paper 1 embeds it inside two-sector and three-sector models. All of those questions reduce to one geometric picture — a chain of shrinking spending rounds converging to a finite total — and one algebraic object, the geometric series. By the end of this lesson you will be able to produce the picture, the series and the number k = 4 in about ninety seconds, which is exactly the pace the papers demand.' },
    { kind: 'heading', text: 'One Injection, Many Rounds' },
    { kind: 'para', text: 'Set the scene precisely on world W. The baseline equilibrium was computed in lesson 3.1’s cross-preview and re-derived here: aggregate expenditure is $AE = C + I = 120 + 0.75Y + 150 = 270 + 0.75Y$, and equilibrium income solves $270 + 0.75Y = Y$, giving $Y^* = 270/0.25 = 1080$ crore. At that income, households consume $120 + 0.75 \\times 1080 = 930$, firms invest 150, and every rupee of output finds a buyer. Now suppose firms decide to spend 60 more on plant and equipment every period — a permanent rise of planned investment from 150 to 210. Nothing else changes: the consumption function keeps its intercept 120 and its slope 0.75.' },
    { kind: 'para', text: 'Follow the 60 through the economy round by round. Round 1: firms pay 60 to workers, suppliers and contractors — national income rises by exactly 60 in that period. Round 2: those recipients now have 60 of extra income, and out of every extra rupee they spend 0.75, so consumption rises by $0.75 \\times 60 = 45$ — income rises another 45. Round 3: the 45 earned in round 2 generates $0.75 \\times 45 = 33.75$ of new spending. Round 4: $0.75 \\times 33.75 = 25.3125$. Each round takes the previous round’s income, multiplies it by the MPC 0.75, and passes it on; the remaining 0.25 of each round leaks into saving and drops out of the demand stream forever. Figure 1 draws the decaying bars; the arithmetic is the geometry.' },
    { kind: 'para', text: 'Where does each round physically come from? From the same inventory signal that lesson 3.1 previewed and lesson 3.4 will formalise. In round 1 the firms’ 60 crore of new plant orders become 60 crore of wages, profits and materials payments — that is income created, no mystery. In round 2 the recipients buy 45 crore of goods, and the shops and factories that sell them discover the sales not by reading the papers but by watching their own shelves: stocks run down 45 faster than planned, so production schedules are raised 45 for the next period, and those raises become round 2’s income payments. Round 3 repeats the discovery at the smaller scale 33.75. The chain is thus not an abstraction layered on the ledger — it IS the ledger responding, period by period, to stock movements that every round leaves behind. This is also why the model assumes firms ACCOMMODATE demand rather than raise prices: the inventory drain is the news, and output, not price, is the messenger — the fixed-price assumption lesson 3.5 will name as the model’s boundary.' },
    { kind: 'para', text: 'Two features of the chain are worth naming now because they carry the whole lesson. First, it is a CONSTANT-ratio chain: each round is exactly 0.75 of the previous one, because the MPC is the same at every level of income on a linear consumption function — the constancy that lesson 3.1 proved on the schedule is precisely what makes the chain a geometric progression. Second, the chain is INFINITE in length but FINITE in total: the rounds never reach zero, yet they shrink fast enough that their sum converges. The total of the chain, whatever it is, is the total rise in equilibrium income — and computing that total is the next heading’s work.' },
    { kind: 'callout', tone: 'definition', title: 'The multiplier', text: 'The multiplier k is the ratio of the change in equilibrium income to the change in autonomous spending that caused it: $k = \\Delta Y / \\Delta I$. On world W, a ΔI of 60 ultimately raises Y by 240, so $k = 240/60 = 4$. Equivalently — and this is the form the next derivation proves — $k = 1/(1 - MPC) = 1/MPS$.' },
    { kind: 'heading', text: 'The Rounds Table and the Geometric Series' },
    { kind: 'para', text: 'Write the chain as a table and the series appears on its own. Round 1 contributes 60 (the injection itself). Round 2 contributes $60 \\times 0.75 = 45$. Round 3 contributes $60 \\times 0.75^2 = 33.75$; round 4, $60 \\times 0.75^3 = 25.3125$; round 5, $60 \\times 0.75^4 = 18.984375$; round 6, $60 \\times 0.75^5 = 14.23828125$. The running totals tell the convergence story: after round 1 the income gain so far is 60; after round 2, 105; after round 3, 138.75; after round 4, 164.0625; after round 5, 183.046875; after round 6, 197.28515625. The rounds are still adding something — but each addition is three quarters of the last, and the totals are visibly flattening toward a ceiling.' },
    { kind: 'table', caption: 'The round-by-round chain on world W for ΔI = 60', head: ['Round', 'Spending this round', 'Running total ΔY', 'Still to come'], rows: [
      ['R1', '60', '60', '180'],
      ['R2', '45', '105', '135'],
      ['R3', '33.75', '138.75', '101.25'],
      ['R4', '25.3125', '164.0625', '75.9375'],
      ['R5', '18.984375', '183.046875', '56.953125'],
      ['R6', '14.23828125', '197.28515625', '42.71484375'],
      ['… to ∞', '→ 0', '240', '0'],
    ] },
    { kind: 'para', text: 'The last row of the table is the engine-check that keeps the arithmetic honest: the rounds after round 6 must add exactly $240 - 197.28515625 = 42.71484375$, and the geometric formula will confirm that number to the last decimal. Notice how the “still to come” column itself shrinks by 0.75 each row — the tail of the series is a smaller copy of the whole series, which is the self-similar structure that makes the algebra below work. Figure 2 walks the running total up the staircase toward the dashed 240 line; six rounds get you 82 percent of the way, and the endless tail contributes the remaining 42.71 in ever-tinier instalments.' },
    { kind: 'para', text: 'The “still to come” column rewards one more look, because it is a formula in disguise. After n rounds, the remaining tail is always the next-round spending divided by the leakage: $\\Delta I \\times b^n / (1 - b)$. After round 6 that is $60 \\times 0.75^6 / 0.25 = 42.71484375$ — precisely the table’s last entry, and the engine confirms the identity to the last decimal. The tail shrinks by 0.75 per row because the tail IS the unspent remainder: whatever has not yet been re-spent is exactly what still can be, and each round spends three quarters of it. Six rounds carry 197.28515625 of the 240 — about 82 percent — so a student who sums only six rounds on a timed paper and then “estimates the rest” lands within 43 of the truth; the formula closes those last 43 exactly, and examiners expect it closed.' },
    { kind: 'figure', caption: 'Figure 1 · The spending rounds: 60, 45, 33.75, 25.31, 18.98 and 14.24 — every round is 0.75 of the one before, a decaying chain that converges.', svg: macro3BFig2() },
    { kind: 'derivation', title: 'Summing the chain: the geometric series', statement: 'The total income change is the sum of all rounds: $\\Delta Y = 60 + 60 \\times 0.75 + 60 \\times 0.75^2 + \\cdots$, an infinite geometric series with first term 60 and common ratio 0.75.', steps: [
      { label: 'Write the sum', formula: '\\Delta Y = \\Delta I \\left(1 + b + b^2 + b^3 + \\cdots\\right)', explanation: 'with ΔI = 60 the injection and b = 0.75 the re-spending ratio.' },
      { label: 'Multiply by the ratio', formula: 'b \\cdot \\Delta Y = \\Delta I \\left(b + b^2 + b^3 + \\cdots\\right)', explanation: 'every term shifts one place — the tail of the original series.' },
      { label: 'Subtract', formula: '\\Delta Y - b\\,\\Delta Y = \\Delta I', explanation: 'the infinite tails cancel, leaving only the first term on the right.' },
      { label: 'Solve', formula: '\\Delta Y (1 - b) = \\Delta I \\;\\Rightarrow\\; \\Delta Y = \\frac{\\Delta I}{1 - b}', explanation: 'the series sum formula: first term over (1 − ratio).' },
      { label: 'Evaluate on world W', formula: '\\Delta Y = \\frac{60}{1 - 0.75} = \\frac{60}{0.25} = 240', explanation: 'the six visible rounds reached 197.28515625; the tail after round 6 is 240 − 197.28515625 = 42.71484375, and indeed 60 × 0.75⁶ / 0.25 = 42.71484375 — the table’s last row confirmed.' },
    ], result: 'The chain sums to $\\Delta Y = \\Delta I / (1 - b) = 240$: one round of spending is amplified exactly fourfold by the re-spending it triggers.' },
    { kind: 'para', text: 'The subtraction trick in step three is worth one more sentence, because it is the same move every exam model solution uses. The series S and the series b·S differ only by their first term: everything from the second term of S onward IS the whole of b·S. So S − b·S collapses an infinite sum to a single first term — the tail cancels by construction, not by approximation. That is why the answer 240 is EXACT, not “240 and a bit”: the rounds continue forever, but the series was closed algebraically in four lines. When a marking scheme prints the multiplier derivation, these are the four lines it prints, and the numbers substituted after them are the ones this table pinned.' },
    { kind: 'figure', caption: 'Figure 2 · The partial-sums staircase: 60, 105, 138.75, 164.06, 183.05 and 197.29 after six rounds, climbing toward the dashed total of 240.', svg: macro3BFig3() },
    { kind: 'para', text: 'Read k = 1/MPS from the saving side and the multiplier stops being mysterious. Each round leaks into saving — 0.25 of every rupee on world W — and the chain continues only with what is NOT leaked. So the total amplification is the reciprocal of the fraction lost per round: leak a quarter, amplify fourfold; leak a fifth, amplify fivefold; leak a tenth, amplify tenfold. This is the reading that makes the policy debates of the 1930s and 1940s — and every modern stimulus argument — intelligible: an injection works through the rounds, and its reach is priced by the household saving decision, not by the size of the public programme. The same reading prices the danger lesson 3.3 will dramatise: anything that RAISES the leak per round (a thrift drive, for instance) shortens the chain and shrinks the income the same injection can carry — the multiplier and the propensity ledger are one mechanism viewed from its two ends.' },
    { kind: 'heading', text: 'The Multiplier Defined' },
    { kind: 'para', text: 'The series answer hides a shortcut that examiners expect you to find. Look at the result $\\Delta Y = \\Delta I/(1-b)$: the amplification factor depends ONLY on the slope b, not on the size of the injection, not on the level of income, not on where the economy started. That factor is the multiplier: $k = 1/(1-b)$. On world W, $k = 1/(1-0.75) = 1/0.25 = 4$. Since $1 - b$ is the MPS, the multiplier is equally $k = 1/MPS$ — the two propensity identities of lesson 3.1 now price how hard any injection works. A thrifty economy (large MPS) spends a small share of each round and lets the chain die fast; a spendthrift economy (large MPC) passes nearly everything along and lets the chain run far.' },
    { kind: 'derivation', title: 'Deriving k = 1/(1 − b) from equilibrium, without the series', statement: 'Equilibrium requires income to equal aggregate expenditure. Write the equilibrium condition before and after the injection, subtract, and the multiplier falls out in three lines.', steps: [
      { label: 'Equilibrium before and after', formula: 'Y = a + bY + I \\quad\\text{and}\\quad Y + \\Delta Y = a + b(Y + \\Delta Y) + I + \\Delta I', explanation: 'the consumption function absorbs its own income change — that is the feedback.' },
      { label: 'Subtract the first from the second', formula: '\\Delta Y = b\\,\\Delta Y + \\Delta I', explanation: 'the a, I and Y terms cancel; only the changes survive.' },
      { label: 'Collect the ΔY terms', formula: '\\Delta Y (1 - b) = \\Delta I', explanation: 'income rises by the injection plus the induced consumption b·ΔY.' },
      { label: 'Divide', formula: 'k = \\frac{\\Delta Y}{\\Delta I} = \\frac{1}{1 - b} = \\frac{1}{MPS}', explanation: 'on world W: k = 1/0.25 = 4, so ΔY = 4 × 60 = 240 — the series answer, reached without summing anything.' },
    ], result: '$k = \\dfrac{1}{1-b} = \\dfrac{1}{MPS}$ — the multiplier is the reciprocal of the leakage rate out of each round.' },
    { kind: 'para', text: 'The ladder of multipliers makes the sensitivity concrete, and it is the form in which CUET and CBSE papers print the question. At MPC 0.5 half of every round leaks away and $k = 2$; at 0.6, $k = 2.5$; at our world’s 0.75, $k = 4$; at 0.8, $k = 5$; at 0.9, $k = 10$. The steps GROW as MPC rises — the same 0.05 step from 0.75 to 0.8 adds one whole unit to k, while the step from 0.5 to 0.6 added half. Figure 4 draws the curve: flat and gentle at low MPC, rising steeply, and exploding toward infinity as MPC approaches 1 — an economy that re-spends everything would never settle, the no-leakage pathology the theory politely excludes by insisting $0 < MPC < 1$.' },
    { kind: 'table', caption: 'The k-ladder: the multiplier at five MPCs', head: ['MPC', 'MPS = 1 − MPC', 'k = 1/(1 − MPC)'], rows: [
      ['0.5', '0.5', '2'],
      ['0.6', '0.4', '2.5'],
      ['0.75 (world W)', '0.25', '4'],
      ['0.8', '0.2', '5'],
      ['0.9', '0.1', '10'],
    ] },
    { kind: 'figure', caption: 'Figure 3 · The multiplier curve k = 1/(1 − MPC) through the five ladder points, with world W running at MPC 0.75 where k = 4.', svg: macro3BFig4() },
    { kind: 'callout', tone: 'theorem', title: 'The multiplier theorem (two-sector form)', text: 'In a two-sector economy with a linear consumption function $C = a + bY$ and autonomous investment I, a permanent change ΔI in investment changes equilibrium income by $\\Delta Y = k \\cdot \\Delta I$ with $k = 1/(1-b)$, PROVIDED $0 < b < 1$. The convergence condition is exactly the psychological-law bound of lesson 3.1: the chain converges if and only if some positive fraction of every round leaks into saving.' },
    { kind: 'callout', tone: 'insight', title: 'Why k does not care how big the shock is', text: 'Nothing in $k = 1/(1-b)$ mentions ΔI. A 6-crore injection and a 600-crore injection are amplified by the same 4 on world W — the multiplier is a PROPERTY of the consumption slope, not of the shock. Exam questions exploit this from both ends: given ΔI and k, find ΔY (multiply); given ΔY and ΔI, find k (divide); given k, find MPC via $b = 1 - 1/k$. Three question shapes, one identity.' },
    { kind: 'heading', text: 'The Cross Geometry of the Shift' },
    { kind: 'para', text: 'Now put the same story back on the 45° diagram where lesson 3.1 taught you to read equilibrium. Before the shift, aggregate expenditure is $AE_0 = 270 + 0.75Y$ and crosses the 45° line at $E = (1080, 1080)$. After the shift, investment is 210, so $AE_1 = 330 + 0.75Y$ — the SAME slope, an intercept 60 higher. That is the geometric signature of an autonomous spending change: the whole AE line LIFTS in parallel, it does not pivot. Figure 4 draws both lines; E′ sits where $AE_1$ crosses the 45° line, at $Y = 330/0.25 = 1320$. The horizontal distance between the two crossings is $1320 - 1080 = 240$ — the multiplier arithmetic of the last two headings, read as pure geometry.' },
    { kind: 'figure', caption: 'Figure 4 · The cross shift: AE₀ (intercept 270) and AE₁ (intercept 330) rise in parallel; the equilibrium moves from E at 1080 to E′ at 1320, and the +60 excess-demand wedge opens at the old equilibrium.', svg: macro3BFig1() },
    { kind: 'para', text: 'The wedge at the old equilibrium is the geometry of the ADJUSTMENT, and it is where examiners hide their trickiest options. At the old income 1080, the new spending line promises $330 + 0.75 \\times 1080 = 1140$ of planned expenditure against output of only 1080: demand exceeds supply by exactly 60, the vertical gap drawn in Figure 4. Firms discover this gap not by reading diagrams but by their STOCKS: orders exceed output, inventories drain by 60 that period, and the drain is the signal to produce more. Output rises, income rises, consumption rises with it — and the gap shrinks each period by the leak, until output has climbed the full 240 to 1320 where planned spending exactly equals output again and inventories hold steady. The wedge is 60; the journey it launches is 240 = 4 × 60; the stop is E′.' },
    { kind: 'para', text: 'The pace of the journey is worth a paragraph because exam options sometimes ask for it. After n periods of adjustment, the remaining gap is $\\Delta I \\times b^n$ — the unspent remainder of the original wedge — so income at that moment stands at $Y^* + \\Delta Y(1 - b^n)$. After four periods on world W the gap has shrunk to $60 \\times 0.75^4 = 18.98$, and income has covered $240 - 75.94 = 164.06$ of its journey — the same numbers as the rounds table, of course, because the adjustment IS the chain wearing different clothes. One honest caveat names the model’s silence: a “period” is one pass of the ledger (one production-and-payment cycle), not a calendar month, so the geometry says nothing about whether the full 240 takes six weeks or six quarters to land. What the geometry does guarantee is the SEQUENCE — each period closes three quarters of whatever gap remains — and that sequence is the multiplier’s fingerprint in any data set that records the adjustment honestly.' },
    { kind: 'example', title: 'One shift, three equivalent computations', steps: [
      'Split: the injection is ΔI = 60 on world W (k = 4), so the series route gives the rounds 60, 45, 33.75, 25.31, … summing to 240.',
      'Now, the formula route: ΔY = ΔI/(1 − b) = 60/0.25 = 240 — the same answer in one line.',
      'Check: the geometry route — new equilibrium Y = (120 + 210)/0.25 = 330/0.25 = 1320, old equilibrium 1080, difference 240.',
      'Hence all three routes agree: ΔY = 240, and any exam answer that prints 60, 105 or 1320 alone has stopped one step short.',
      '∴ The multiplier is the bridge between the rounds story and the cross story — 240 is both the sum of the chain and the distance from E to E′.',
    ], answer: 'ΔY = 240 by series, formula and geometry alike' },
    { kind: 'callout', tone: 'warn', title: 'The parallel-shift trap', text: 'An autonomous change (ΔI = +60, or a fall in autonomous consumption in lesson 3.3) SHIFTS the AE line in parallel: intercept moves, slope stays at b. An MPC change PIVOTS the line around its intercept. Exams blur them: if the question says “investment rises by 60”, the slope must remain 0.75 — an answer that re-derives a new MPC or a new k has misread the sentence. Before computing ΔY, ask: which parameter moved?' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'The multiplier is the most heavily drilled object in the short-run macro register, and each board asks it in a characteristic costume. CBSE class 12 macroeconomics prints the numericals almost verbatim from this lesson’s exercises: given C and I, find equilibrium; given ΔI and MPC, find ΔY; state the value of k. CUET economics drills the definition and the k-ladder. UGC-NET Economics unit 2 adds the derivation (the three-line subtract-equilibria proof above is its model answer) and pairs the multiplier with the paradox of thrift — lesson 3.3’s story. IES general economics paper 1 embeds the two-sector machine inside questions about the effectiveness of public investment, where the multiplier is the reason a 60-crore programme can move a 240-crore income aggregate. The drill to overlearn: read a and b off the function, form k = 1/(1−b), multiply — three moves, ninety seconds.' },
    { kind: 'para', text: 'The idea has a history worth one honest paragraph, named rather than claimed. The amplification argument entered economics in the early 1930s — Richard Kahn’s employment multiplier circulated first, and Keynes’s General Theory carried the investment multiplier into the core of macroeconomics two years later; our lesson’s language of rounds, leakages and the reciprocal of the leak is the teaching distillation of that argument, standard in every introductory text since. What the history adds is a caution the arithmetic already shows: the multiplier is only as big as the leak is small, so its estimates moved with the data — early advocacy priced it high, later econometrics found smaller values as leakages (taxes, imports, price responses) entered the ledger. This chapter’s two-sector world deliberately keeps only the saving leak, which is why k = 4 here is a teaching number, not a forecast; the multi-sector extensions are chapter 4’s register. Our world W remains our own arithmetic throughout — the historical claims are the literature’s public record.' },
    { kind: 'para', text: 'One honest cross-check closes the lesson, cited rather than reproduced. NCERT’s Introductory Macroeconomics runs its own multiplier chapter on the pair $C = 40 + 0.8Y$ with investment rising from 10 to 20: there the multiplier is $1/0.2 = 5$, the equilibrium climbs from 250 to 300, and the income change is $\\Delta Y = 50 = 5 \\times 10$ — the SAME machine, different parameters, different numbers. Our world W (120, 0.75, 150 → 210) is our own arithmetic and pins 1080 → 1320, ΔY = 240 = 4 × 60; the NCERT pair appears here only to show that the method transfers unchanged and that the multiplier always equals $1/(1-b)$ whatever a and b happen to be. If an exam question quotes NCERT’s numbers, use NCERT’s k of 5; if it quotes world W, use 4 — never carry a multiplier across worlds.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Three question shapes cover nearly every multiplier mark ever printed: (1) compute k from MPC or MPS and apply it ($k = 1/(1-b) = 1/MPS$); (2) run the rounds table for n rounds and find the remaining tail ($60 \\times 0.75^6/0.25$ style); (3) reconstruct the shift on the cross — new intercept, new crossing, ΔY as the horizontal distance. The distractor to refuse: reading ΔY = ΔI (the first-round-only answer) or ΔY = k × Y (multiplying by income instead of the injection). The units are always crore and the answer is always the FULL chain, not its first round.' },
    { kind: 'list', marker: 'roman', items: [
      'Identify the parameters: read a, b and I off the consumption and investment lines, and the change ΔI off the sentence.',
      'Form the multiplier: $k = 1/(1-b) = 1/MPS$ — one division, and MPS is its complement.',
      'Multiply: $\\Delta Y = k \\times \\Delta I$, the full chain total, never its first round.',
      'Verify on the cross: intercept (a + I) rises by ΔI, the crossing moves to (a + I + ΔI)/(1 − b), and the horizontal distance must equal ΔY.',
    ] },
    { kind: 'heading', text: 'Reading Another World: V2’s Steeper Chain' },
    { kind: 'para', text: 'Every skill transfers to any other linear world, and the exercises drill variant V2 systematically: $C = 90 + 0.8Y$ with autonomous investment $I = 110$. The baseline equilibrium is $Y^* = (90 + 110)/0.2 = 1000$; the multiplier is $k = 1/(1-0.8) = 5$; an investment rise of 50 (to 160) lifts the AE intercept from 200 to 250 in parallel and moves the crossing to $Y_1 = 250/0.2 = 1250$, so $\\Delta Y = 250 = 5 \\times 50$. The rounds run 50, 40, 32 — a slower decay (each round is four fifths of the last) that sums to the bigger total. Figure SF5 in the exercises draws V2’s shift; note how the steeper slope 0.8 makes the AE line hug the 45° line more tightly, so the same-sized parallel lift pushes the crossing much further — 250 of income per 50 of injection against world W’s 240 per 60.' },
    { kind: 'para', text: 'The comparison prices the slope one last time. World W’s MPC of 0.75 leaks a quarter of each round; V2’s 0.8 leaks only a fifth — and the multiplier feels that difference as 4 versus 5. Geometrically, V2’s AE line sits closer to the 45° line, so its excess-demand wedge (50 at the old equilibrium of 1000: $AD(1000) = 250 + 0.8 \\times 1000 = 1050$) takes longer to close and travels further. The lesson’s machine — rounds, series, k, parallel shift, wedge, new crossing — is invariant across worlds; only the parameters change. Master it once on world W and V2 is the same five moves with different constants, which is precisely why every exam board reuses the same question skeleton with fresh numbers each year.' },
    { kind: 'para', text: 'A last calibration before the drill: check the V2 wedge against V2’s own geometry the way the heading-4 wedge was checked on W. At V2’s old equilibrium of 1000, the new line promises $250 + 0.8 \\times 1000 = 1050$ against output 1000 — a wedge of exactly 50, the injection itself, as it must be. But the JOURNEY the wedge launches is 250, five times as far, because each round of V2’s adjustment closes only four fifths of the remaining gap. Same wedge, longer journey — that sentence is the whole difference between a multiplier of 4 and a multiplier of 5, and it is the sentence to reach for whenever an exam asks “which economy’s income responds more?” without printing a single function: the one that leaks less per round.' },
    { kind: 'formula', name: 'The multiplier (two-sector)', latex: 'k = \\frac{1}{1-b} = \\frac{1}{MPS}, \\qquad \\Delta Y = k \\cdot \\Delta I', note: 'world W: k = 1/0.25 = 4; the ΔI = 60 shift → ΔY = 240' },
    { kind: 'formula', name: 'The geometric series sum', latex: '\\Delta Y = \\Delta I\\left(1 + b + b^2 + \\cdots\\right) = \\frac{\\Delta I}{1-b}', note: 'six rounds reach 197.28515625; the tail 42.71484375 closes the sum to 240 exactly' },
    { kind: 'formula', name: 'The parallel AE shift', latex: 'AE_0 = (a + I) + bY \\;\\longrightarrow\\; AE_1 = (a + I + \\Delta I) + bY', note: 'intercept 270 → 330, slope unchanged 0.75; the crossing moves 1080 → 1320' },
    { kind: 'para', text: 'A closing habit, then the drill. Every multiplier question decomposes into the same four moves: IDENTIFY the parameters (a, b, I, and the change ΔI), FORM the multiplier $k = 1/(1-b)$, MULTIPLY to get ΔY, and VERIFY on the cross (new intercept, new crossing, the distance between them). The rounds table is the story of WHY the formula works; the formula is the story’s shortcut; the cross is where both land. Lesson 3.3 now runs the machine in reverse — an autonomous FALL in consumption — and finds that the same k that amplifies investment amplifies thrift’s damage, which is where the multiplier stops being a curiosity and becomes a paradox.' },
    { kind: 'terms', items: [
      { term: 'Multiplier (k)', def: 'The ratio of the final change in equilibrium income to the autonomous spending change that caused it: $k = \\Delta Y/\\Delta I = 1/(1-b) = 1/MPS$. World W: 4.' },
      { term: 'Round (of the chain)', def: 'One pass of the injection’s purchasing power through the economy: income received becomes 0.75 of it re-spent. World W’s first six rounds: 60, 45, 33.75, 25.3125, 18.984375, 14.23828125.' },
      { term: 'Geometric series sum', def: 'The closure of the infinite chain: $\\Delta I/(1-b)$ — exact, not approximate, because the tail cancels in the S − bS subtraction. World W: 60/0.25 = 240.' },
      { term: 'Parallel shift', def: 'The geometric effect of an autonomous spending change: the AE line’s intercept rises by ΔI while the slope b stays fixed. Intercepts 270 → 330 on world W’s shift.' },
      { term: 'Excess-demand wedge', def: 'The vertical gap between planned expenditure and output at the OLD equilibrium after a positive shift — exactly ΔI wide (60 at income 1080). It is the inventory drain that drives the adjustment.' },
      { term: 'Convergence condition', def: 'The chain sums to a finite total if and only if $0 < b < 1$ — some of every round leaks into saving. At b = 1 the series diverges and no equilibrium exists.' },
      { term: 'k-ladder', def: 'The multiplier’s sensitivity table: MPC 0.5 → k 2, 0.6 → 2.5, 0.75 → 4, 0.8 → 5, 0.9 → 10. The same MPC step buys more k as MPC grows.' },
      { term: 'Inverse multiplier read', def: 'Working backwards: $\\Delta I = \\Delta Y / k$, and from a given k the MPC follows as $b = 1 - 1/k$. A k of 4 implies MPC 0.75 and MPS 0.25.' },
    ] },
    { kind: 'quiz', title: 'Self-check — the multiplier geometry', items: [
      { q: 'On world W (C = 120 + 0.75Y, I = 150), a permanent ΔI of +60 ultimately raises equilibrium income by:', options: ['60', '105', '180', '240', '300'], answer: 3, explain: 'ΔY = k × ΔI = 4 × 60 = 240, which is option D as pinned. Option A (60) stops after round 1 — the first-round-only error; option B (105) adds only the second round; option C (180) subtracts the injection from the total instead of multiplying; option E (300) applies k = 5, V2’s multiplier, to world W’s shock. The chain check: 60 + 45 + 33.75 + … converges to exactly 240.' },
      { q: 'The value of the multiplier k in world W is:', options: ['2', '2.5', '3', '4', '5'], answer: 3, explain: 'k = 1/(1 − MPC) = 1/(1 − 0.75) = 1/0.25 = 4, which is option D as pinned — equally 1/MPS = 1/0.25. Option A is the MPC 0.5 multiplier; option B belongs to MPC 0.6; option C has no world-W support; option E is the k of MPC 0.8 (V2). A thirty-second guard: k is the reciprocal of the LEAKAGE rate, so a leakage of 0.25 gives 4.' },
      { q: 'After the ΔI = +60 shift, the new equilibrium income of world W is:', options: ['1080', '1140', '1200', '1320', '1440'], answer: 3, explain: 'The new crossing solves (120 + 210)/0.25 = 330/0.25 = 1320, which is option D as pinned. Option A is the OLD equilibrium; option B is AD(1080) = 1140, the spending PROMISE at the old income — the wedge, not the landing; option C is an unsourced midpoint; option E would need ΔI of 90. Cross-check: 1080 + 240 = 1320, the old equilibrium plus the multiplied injection.' },
      { q: 'Which of these MPCs produces the LARGEST multiplier?', options: ['0.5', '0.6', '0.75', '0.8', '0.9'], answer: 4, explain: 'k = 1/(1 − MPC) grows with MPC: 2, 2.5, 4, 5 and 10 across the five options — so MPC 0.9 with k = 10 is option E at index 4 as pinned. The leak is only 0.1 per round, so the chain runs longest. Option A is the smallest; the middle three sit progressively higher on the k-ladder; the curve of Figure 3 shows k exploding as MPC approaches 1.' },
      { q: 'When investment rises from 150 to 210 on world W, the AE line:', options: ['pivots steeper around its intercept', 'shifts down 60 with the slope unchanged', 'shifts up 60 with the slope unchanged at 0.75', 'stays exactly where it is', 'shifts up 240'], answer: 2, explain: 'An autonomous change lifts the intercept by ΔI and leaves the slope alone: AE goes from 270 + 0.75Y to 330 + 0.75Y — a parallel shift of 60, which is option C at index 2 as pinned. Option A confuses an MPC change with an investment change; option B has the direction backwards; option D ignores the injection; option E shifts by the INCOME change 240 instead of the SPENDING change 60 — the intercept moves 60, the crossing moves 240.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the multiplier geometry', sets: [
      { level: 'L1', questions: [
        { q: 'On world W, investment rises permanently by 60. What is the spending of round 2 of the chain, and why is it not 60?', answer: 'Round 2 spends 45 — 0.75 × 60', solution: [
          'Split: round 1 delivers ΔI = 60 of new income to households.',
          'Now, re-spending is the MPC: $0.75 \\times 60 = 45$.',
          'So, round 2 adds 45, and the missing 15 leaked into saving ($0.25 \\times 60$).',
          'Hence the chain decays from its first step — only the injection itself is ever the full 60.',
        ] },
        { q: 'Compute the multiplier of variant world V2 (C = 90 + 0.8Y).', answer: 'k = 5', solution: [
          'Split: read the slope, MPC = 0.8, so the leakage MPS = 0.2.',
          'Now, $k = 1/(1 - 0.8) = 1/0.2$.',
          'So, k = 5 — each round passes on four fifths, and five times the injection lands as income.',
          'Hence V2 multiplies harder than world W (5 against 4) because it leaks less each round.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive the baseline equilibrium income of world W from the expenditure lines C = 120 + 0.75Y and I = 150.', answer: 'Y* = 1080', solution: [
          'Split: aggregate expenditure is $AE = 120 + 0.75Y + 150 = 270 + 0.75Y$.',
          'Now, equilibrium sets $AE = Y$, so $270 + 0.75Y = Y$.',
          'So, $0.25Y = 270$ gives $Y^* = 1080$.',
          'Check: at 1080, $C = 120 + 810 = 930$ and $930 + 150 = 1080$ — the accounts close.',
          'Hence the economy rests at 1080 crore before any shift.',
        ] },
        { q: 'Using the multiplier shortcut, compute the total income change when world W’s investment rises permanently by 60.', answer: 'ΔY = 240', solution: [
          'Split: form the multiplier first: $k = 1/(1 - 0.75) = 4$.',
          'Now, $\\Delta Y = k \\times \\Delta I = 4 \\times 60$.',
          'So, ΔY = 240 — the rounds 60, 45, 33.75, 25.31, … must sum to this.',
          'Hence income travels from 1080 to 1320, four steps of the injection’s size.',
        ], figures: [{ caption: 'The E → E′ read: the parallel lift of 60 moves the crossing from 1080 to 1320 — a horizontal distance of 240.', svg: macro3BSF1() }] },
        { q: 'Find the baseline equilibrium income of V2 (C = 90 + 0.8Y, I = 110).', answer: 'Y* = 1000', solution: [
          'Split: $AE = 90 + 0.8Y + 110 = 200 + 0.8Y$.',
          'Now, $200 + 0.8Y = Y$ gives $0.2Y = 200$.',
          'So, $Y^* = 1000$.',
          'Hence V2 rests at 1000 crore — a smaller economy than world W with a bigger multiplier waiting inside it.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'After world W’s ΔI = +60, compute the new equilibrium income directly from the shifted expenditure line.', answer: 'Y₁ = 1320', solution: [
          'Split: investment is now 210, so $AE_1 = 120 + 0.75Y + 210 = 330 + 0.75Y$.',
          'Now, $330 + 0.75Y = Y$ gives $0.25Y = 330$.',
          'So, $Y_1 = 1320$.',
          'Check: $1320 - 1080 = 240 = 4 \\times 60$ — the multiplier agrees with the direct solve.',
          'Hence the new resting point is 1320 crore.',
        ] },
        { q: 'At the OLD equilibrium income of 1080, how large is the excess demand after the shift, and what does it do to inventories?', answer: 'Excess demand = 60; inventories drain', solution: [
          'Split: planned spending at 1080 on the new line is $330 + 0.75 \\times 1080 = 330 + 810 = 1140$.',
          'Now, output is still 1080, so the gap is $1140 - 1080 = 60$.',
          'So, orders outrun output: firms meet the extra 60 out of stocks, and inventories FALL by 60.',
          'Hence the drain is the production signal — it is the wedge that starts the 240 climb.',
        ], figures: [{ caption: 'The wedge zoom at Y = 1080: the new AE line promises 1140 against output 1080 — a 60-unit gap that drains stocks.', svg: macro3BSF2() }] },
        { q: 'In V2, investment rises permanently by 50. Compute the total income change and the new equilibrium.', answer: 'ΔY = 250; Y₁ = 1250', solution: [
          'Split: V2’s multiplier is $k = 1/0.2 = 5$.',
          'Now, $\\Delta Y = 5 \\times 50 = 250$.',
          'So, income climbs from 1000 to $1000 + 250 = 1250$.',
          'Check: the shifted line $250 + 0.8Y = Y$ gives $0.2Y = 250$, so $Y_1 = 1250$ — two routes, one answer.',
          'Hence the same-sized shock travels further in V2 than in world W (250 against 240 from a 50 against a 60 shock).',
        ], figures: [{ caption: 'The V2 cross: AE₀ (intercept 200) crosses at 1000, AE₁ (intercept 250) crosses at 1250 — k = 5 amplifies the 50-unit lift.', svg: macro3BSF5() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'On world W’s chain, compute the running total after four rounds and the amount still to come.', answer: '164.0625 done; 75.9375 to come', solution: [
          'Split: the rounds are 60, 45, 33.75 and 25.3125 ($60 \\times 0.75^3$).',
          'Now, the running total is $60 + 45 + 33.75 + 25.3125 = 164.0625$.',
          'So, the tail is $240 - 164.0625 = 75.9375$.',
          'Hence four rounds carry 68.4 percent of the total; the endless tail carries the rest.',
        ], figures: [{ caption: 'The chain boxes: 60 → 45 → 33.75 → …, each round 0.75 of the last, summing to 240.', svg: macro3BSF3() }] },
        { q: 'Two economies face the same ΔI = 60: world W (MPC 0.75) and a world with MPC 0.8. Compare the two income changes.', answer: '240 against 300', solution: [
          'Split: the multipliers are $k_W = 1/0.25 = 4$ and $k_{0.8} = 1/0.2 = 5$.',
          'Now, the income changes are $4 \\times 60 = 240$ and $5 \\times 60 = 300$.',
          'So, the 0.8 economy gains 60 more income from the SAME injection.',
          'Hence the leakage rate, not the shock, decides the reach — a fifth leaking beats a quarter leaking, 300 to 240.',
        ], figures: [{ caption: 'The k pair at MPC 0.75 and 0.8: bars of 4 and 5 — the same 60 injection lifts income 240 versus 300.', svg: macro3BSF4() }] },
        { q: 'In V2 the ΔI = 50 chain runs 50, 40, 32. Verify the first three rounds and compute the running total after round 3.', answer: 'Sum after three rounds = 122', solution: [
          'Split: each round re-spends 0.8: $50 \\times 0.8 = 40$, then $40 \\times 0.8 = 32$.',
          'Now, the running total is $50 + 40 + 32 = 122$.',
          'So, three rounds have carried 122 of the eventual 250.',
          'Hence the remaining 128 arrives over the tail — V2’s slower decay leaves more for later rounds than world W’s 75.94 after four.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain, without any formula, why the spending chain converges on world W but would not converge if MPC were exactly 1.', answer: 'Because 0.25 of every round leaks; at MPC 1 nothing leaks', solution: [
          'Split: convergence needs the rounds to shrink, and they shrink only if some income is NOT re-spent.',
          'Now, on world W each round keeps 0.75 and leaks 0.25, so the rounds die geometrically.',
          'So, the total is finite: 240 exactly.',
          'At MPC = 1, every rupee returns as spending, the rounds never shrink, and the sum diverges — no equilibrium exists.',
          'Hence the convergence condition $0 < b < 1$ is the psychological-law bound of lesson 3.1 doing geometric work.',
        ] },
        { q: 'An economy’s income rose by 240 after a permanent injection, and its multiplier is 4. Find the injection and the economy’s MPC and MPS.', answer: 'ΔI = 60; MPC 0.75; MPS 0.25', solution: [
          'Split: the multiplier definition runs $\\Delta Y = k \\times \\Delta I$, so $\\Delta I = \\Delta Y / k$.',
          'Now, $\\Delta I = 240/4 = 60$.',
          'So, from $k = 1/(1-b) = 4$ we get $1 - b = 0.25$, hence MPC $b = 0.75$ and MPS = 0.25.',
          'Hence the inverse read recovers the whole ledger — injection 60, slope 0.75, leakage 0.25 — from the pair (240, 4).',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that the round-by-round chain sums to exactly ΔI/(1 − b), and confirm the tail after six rounds on world W.', answer: 'Σ = ΔI/(1−b); tail = 42.71484375', solution: [
          'Split: write $\\Delta Y = \\Delta I(1 + b + b^2 + \\cdots)$ and also $b\\,\\Delta Y = \\Delta I(b + b^2 + \\cdots)$.',
          'Now, subtract: $\\Delta Y - b\\,\\Delta Y = \\Delta I$ — the infinite tails cancel term by term.',
          'So, $\\Delta Y = \\Delta I/(1-b)$, an exact closure, not an approximation.',
          'Check on world W: $60 \\times 0.75^6/0.25 = 60 \\times 0.1779785/0.25 = 42.71484375$, and $240 - 197.28515625 = 42.71484375$.',
          'Hence the table’s “still to come” row and the algebra agree to the last decimal — the series is closed.',
        ], figures: [{ caption: 'The series as one bar: rounds 60 through 14.24 plus the later tail of 42.71 compose exactly 240.', svg: macro3BSF6() }] },
        { q: 'Reconstruct a shift from its rounds: an economy’s chain runs 50, 40, 32, … and its baseline equilibrium was 1000. Find b, k, ΔI and the new equilibrium.', answer: 'b = 0.8; k = 5; ΔI = 50; Y₁ = 1250', solution: [
          'Split: the round ratio IS the MPC — $40/50 = 0.8$, so $b = 0.8$.',
          'Now, the first round equals the injection: $\\Delta I = 50$, and $k = 1/(1-0.8) = 5$.',
          'So, the total change is $\\Delta Y = 5 \\times 50 = 250$ and the new equilibrium is $1000 + 250 = 1250$.',
          'Check: $(200 + 50)/0.2 = 1250$ where a + I = 200 — consistent with V2’s ledger.',
          'Hence the rounds table alone re-derives the whole shift — ratio, injection, multiplier and landing.',
        ] },
      ] },
    ] },
  ],
}

export {}

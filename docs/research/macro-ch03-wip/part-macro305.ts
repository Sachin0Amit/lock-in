import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro305.ts — part file for MACROECONOMICS lesson 3.5
 * "The Determination of Income and Employment" (EXAM-GAP LANE RUN 34,
 * seat 34-e; authored ORCHESTRATOR-SOLO per the amendment-5 ladder —
 * the swarm launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: the full determination story and the gap pair. The cross
 * assembles (AD = C + I against the 45° line; E at 1080) and lands
 * BELOW full employment Yf = 1200 — the Keynesian boundary case where
 * involuntary unemployment exists AT equilibrium. AD(Yf) = 1170, so
 * the DEFLECTIONARY (recessionary) gap is 30 measured at Yf; the
 * income shortfall is 120 = 4 × 30 (the two measures tie by the
 * multiplier). Closure: ΔI = +30 lands income exactly on 1200. The
 * inflationary mirror: I = 270 → Y = 1560; AD(Yf) = 1290, the
 * INFLATIONARY gap is 90, the overshoot 360 = 4 × 90; closure
 * ΔI = −90. The inventory arrows match lesson 3.4 (AD(1000) = 1020 →
 * stocks fall 20; AD(1200) = 1170 → stocks rise 30). The fixed-price +
 * excess-capacity assumption is named as the model's boundary;
 * classical vs Keynesian named honestly; the gap pair as the policy
 * register. Variants V5 (a = 100, b = 0.8, I = 140 → Y* 1200; Yf =
 * 1500; AD(Yf) = 1440; gap 60; income 300 = 5 × 60; closure +60) and
 * V6 (I = 260 → Y 1800; AD(Yf) = 1560; excess 60; overshoot 300;
 * closure −60).
 *
 * Pinned numbers (recomputed in v-macro305.ts): Y* = 1080; Yf = 1200;
 * AD(Yf) = 1170; gap pair 30/120; inflationary 90/360; the two
 * closures; V5+V6 worlds. Palette = macro3E (vivid warm table only);
 * helpers prefixed macro3E so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3E = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3EFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3E SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3E = (v: number): number => Math.round(v * 10) / 10

const macro3ESvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3E(w)} ${r3E(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3EFONT}">${body}</svg>`

const macro3ETxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3E.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3E(x)}" y="${r3E(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3ELine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3E.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3E(x1)}" y1="${r3E(y1)}" x2="${r3E(x2)}" y2="${r3E(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3EDot = (x: number, y: number, color: string = macro3E.ink, r = 3.4): string =>
  `<circle cx="${r3E(x)}" cy="${r3E(y)}" r="${r}" fill="${color}"/>`

const macro3ERect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3E(x)}" y="${r3E(y)}" width="${r3E(w)}" height="${r3E(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3EArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3E.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3E(x2)},${r3E(y2)} ${r3E(hx + px)},${r3E(hy + py)} ${r3E(hx - px)},${r3E(hy - py)}`
  return `<line x1="${r3E(x1)}" y1="${r3E(y1)}" x2="${r3E(hx)}" y2="${r3E(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3EPill = (x: number, y: number, label: string, color: string = macro3E.teal, size = 10, fill: string = macro3E.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3E(x)}" y="${r3E(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3E(x + w / 2)}" y="${r3E(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3EBadge = (cx: number, cy: number, digit: string, color: string = macro3E.mid): string =>
  `<circle cx="${r3E(cx)}" cy="${r3E(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3E(cx)}" y="${r3E(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`




/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the full cross with Yf = 1200 and the 30-unit deflationary wedge */
const macro3EFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 384, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'equilibrium below full employment — the deflationary gap', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, 350, 630, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ETxt(100, Yv(40) - 8, '45° line', 11, macro3E.tealInk, 'start', '700'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3E.mid, 2.6))
  p.push(macro3ETxt(140, Yv(270) + 18, 'AD = 270 + 0.75Y', 11, macro3E.ink, 'start', '700'))
  // the Yf dashed vertical
  p.push(macro3ELine(X(1200), 40, X(1200), 350, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  // E at (1080, 1080)
  p.push(macro3EDot(X(1080), Yv(1080), macro3E.ink, 4))
  p.push(macro3EBadge(X(1080) - 4, Yv(1080) + 24, '1', macro3E.accent))
  p.push(macro3ETxt(X(1080) - 44, Yv(1080) + 42, 'E at (1080, 1080)', 11, macro3E.ink, 'start', '700'))
  // the wedge at Yf: AD(1200) = 1170 vs output 1200
  p.push(macro3EDot(X(1200), Yv(1170), macro3E.accent, 4))
  p.push(macro3ETxt(X(1200) - 8, Yv(1170) - 10, 'AD(1200) = 1170', 11, macro3E.accent, 'end', '700'))
  p.push(macro3ELine(X(1200), Yv(1200), X(1200), Yv(1170), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) - 8, Yv(1185) - 6, 'gap 30', 11, macro3E.warn, 'end', '700'))
  for (const y of [1080, 1200]) p.push(macro3ETxt(X(y), 366, String(y), 10.5, macro3E.tealInk))
  p.push(macro3ETxt(64, 366, '0', 10.5, macro3E.tealInk))
  p.push(macro3ETxt(628, 384, 'income Y (₹ crore)', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(88, 54, 'aggregate demand', 11.5, macro3E.ink, 'start', '700'))
  p.push(macro3EPill(150, 62, 'the economy rests 120 short of Yf', macro3E.warn, 11, macro3E.tintA))
  return macro3ESvg(680, 400, 'The full cross: aggregate demand crosses the 45 degree line at income 1080, below full employment 1200, where demand 1170 falls 30 short — the deflationary gap', p.join(''))
}

/* F2 — the closure shift: AE rises 30 and E lands on (1200, 1200)     */
const macro3EFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 384, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'closing the gap — ΔI = +30 lands income exactly on Yf', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, 350, 630, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3E.mid, 2.4))
  p.push(macro3ELine(70, Yv(300), 630, Yv(300 + 0.75 * 1440), macro3E.accent, 2.6))
  p.push(macro3ETxt(84, Yv(270) + 20, 'AD₀ (I = 150)', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(84, Yv(300) - 8, 'AD₁ (I = 180)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 350, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1080), Yv(1080), macro3E.ink, 4))
  p.push(macro3ETxt(500, Yv(1080) + 24, 'E (1080, 1080)', 11, macro3E.ink, 'start', '700'))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.accent, 4))
  p.push(macro3ETxt(X(1200) - 10, 72, 'E* at (1200, 1200)', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EPill(360, 66, 'the 30-unit lift closes a 120-unit shortfall — k = 4', macro3E.conn, 11, macro3E.tintA))
  for (const y of [1080, 1200]) p.push(macro3ETxt(X(y), 366, String(y), 10.5, macro3E.tealInk))
  p.push(macro3ETxt(64, 366, '0', 10.5, macro3E.tealInk))
  p.push(macro3ETxt(628, 384, 'income Y (₹ crore)', 11.5, macro3E.ink, 'end', '700'))
  return macro3ESvg(680, 400, 'The closure: aggregate demand shifts up 30 in parallel and the crossing lands exactly on the full-employment vertical at income 1200', p.join(''))
}

/* F3 — the inflationary mirror: I = 270, E′ at 1560, the 90-unit wedge */
const macro3EFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3233 * Y
  const Yv = (v: number): number => 350 - 0.1674 * v
  p.push(macro3ERect(8, 8, 664, 384, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the inflationary mirror — demand outruns capacity by 90 at Yf', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, 350, 630, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1730), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(390), 630, Yv(390 + 0.75 * 1730), macro3E.accent, 2.6))
  p.push(macro3ETxt(110, Yv(390) + 20, 'AD = 390 + 0.75Y (I = 270)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 350, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1560), Yv(1560), macro3E.accent, 4))
  p.push(macro3ETxt(X(1560) - 10, Yv(1560) - 12, 'E′ at (1560, 1560)', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EDot(X(1200), Yv(1290), macro3E.warn, 4))
  p.push(macro3ETxt(X(1200) + 6, Yv(1290) + 22, 'AD(1200) = 1290', 11, macro3E.warn, 'start', '700'))
  p.push(macro3ELine(X(1200), Yv(1290), X(1200), Yv(1200), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) - 8, Yv(1245) - 6, 'gap 90', 11, macro3E.warn, 'end', '700'))
  for (const y of [1200, 1560]) p.push(macro3ETxt(X(y), 366, String(y), 10.5, macro3E.tealInk))
  p.push(macro3ETxt(64, 366, '0', 10.5, macro3E.tealInk))
  p.push(macro3ETxt(628, 384, 'income Y (₹ crore)', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3EPill(120, 62, 'the 90-unit excess at Yf mirrors the 30-unit shortfall', macro3E.warn, 11, macro3E.tintB))
  return macro3ESvg(680, 400, 'The inflationary mirror: with investment 270, demand crosses the 45 degree line at 1560, past full employment 1200 where demand 1290 exceeds capacity by 90', p.join(''))
}

/* F4 — the inventory arrows at 1000 and 1200                           */
const macro3EFig4 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 336, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the adjustment mechanism — inventories do the talking', 13, macro3E.ink, 'middle', '700'))
  const boxes = [
    { x: 60, t: 'AT Y = 1000', l1: 'AD(1000) = 1020', l2: 'demand exceeds output by 20', l3: 'inventories FALL 20', l4: 'output EXPANDS', col: macroE_warning() },
    { x: 250, t: 'AT Y = 1080', l1: 'AD(1080) = 1080', l2: 'demand equals output', l3: 'stocks steady', l4: 'output HOLDS', col: macro3E.mid },
    { x: 440, t: 'AT Y = 1200 (Yf)', l1: 'AD(1200) = 1170', l2: 'demand falls short by 30', l3: 'inventories RISE 30', l4: 'output CONTRACTS', col: macro3E.accent },
  ]
  boxes.forEach((b) => {
    p.push(macro3ERect(b.x, 62, 180, 190, macro3E.white, macro3E.structure, 1.6, 8))
    p.push(macro3ETxt(b.x + 90, 86, b.t, 11.5, macro3E.ink, 'middle', '700'))
    p.push(macro3ETxt(b.x + 90, 112, b.l1, 11, macro3E.ink, 'middle', '600'))
    p.push(macro3ETxt(b.x + 90, 134, b.l2, 11, macro3E.ink, 'middle', '600'))
    p.push(macro3ETxt(b.x + 90, 164, b.l3, 11, b.col, 'middle', '700'))
    p.push(macro3ETxt(b.x + 90, 192, b.l4, 11.5, b.col, 'middle', '700'))
    p.push(macro3ELine(b.x + 30, 146, b.x + 150, 146, macro3E.sep, 1.4))
    p.push(macro3ELine(b.x + 30, 176, b.x + 150, 176, macro3E.sep, 1.4))
  })
  p.push(macro3EArrow(240, 158, 250, 158, macro3E.mid, 2))
  p.push(macro3EArrow(430, 158, 440, 158, macro3E.mid, 2))
  p.push(macro3EPill(140, 286, 'the stock signal always points back toward equilibrium — but equilibrium need not be full employment', macro3E.conn, 11, macro3E.tintA))
  return macro3ESvg(680, 352, 'Inventory arrows: at 1000 demand exceeds output by 20 and stocks fall; at 1080 the plans agree; at full employment 1200 demand falls short by 30 and stocks rise', p.join(''))
}

/* helper for the warn color used inside Fig4's data table              */
function macroE_warning(): string {
  return macro3E.warn
}

/* F5 — the gap-pair ledger: 30/120 against 90/360                     */
const macro3EFig5 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 336, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the gap pair on one scale — AD gap against income gap', 13, macro3E.ink, 'middle', '700'))
  const base = 270
  const scale = 0.55
  const bars = [
    { x: 90, v: 30, lbl: '30', name: 'deflationary AD gap', col: macro3E.mid, txt: macroE_white() },
    { x: 210, v: 120, lbl: '120', name: 'deflationary income gap', col: macro3E.warn, txt: macroE_white() },
    { x: 390, v: 90, lbl: '90', name: 'inflationary AD gap', col: macro3E.sep, txt: macro3E.inkOnPaper },
    { x: 510, v: 360, lbl: '360', name: 'inflationary overshoot', col: macro3E.accent, txt: macroE_white() },
  ]
  bars.forEach((b) => {
    p.push(macro3ERect(b.x, base - b.v * scale, 80, b.v * scale, b.col, macro3E.ink, 1.2, 4))
    p.push(macro3ETxt(b.x + 40, base - b.v * scale - 8, b.lbl, 11.5, macro3E.ink, 'middle', '700'))
    p.push(macro3ETxt(b.x + 40, base + 16, b.name, 10.5, macro3E.tealInk, 'middle', '700'))
  })
  p.push(macro3ELine(70, base, 630, base, macro3E.ink, 2))
  p.push(macro3EPill(180, 66, 'both income measures are k = 4 times their AD gaps', macro3E.conn, 11, macro3E.tintA))
  p.push(macro3ETxt(88, 92, 'the same multiplier prices both directions — 4 × 30 and 4 × 90', 11, macro3E.ink, 'start', '700'))
  return macro3ESvg(680, 352, 'Gap-pair bars: the deflationary case pairs an AD gap of 30 with an income shortfall of 120, the inflationary case pairs 90 with 360', p.join(''))
}

/* helpers for palette colors used in figure data                      */
function macroE_white(): string {
  return macro3E.white
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the gap read at Yf: demand 1170 against capacity 1200         */
const macro3ESF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 320, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the gap read at the full-employment vertical', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, 280, 630, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3E.mid, 2.4))
  p.push(macro3ETxt(84, Yv(270) + 20, 'AD = 270 + 0.75Y', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(96, Yv(30) - 10, '45°', 11, macro3E.tealInk, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 280, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.ink, 4))
  p.push(macro3EDot(X(1200), Yv(1170), macro3E.accent, 4))
  p.push(macro3ELine(X(1200), Yv(1200), X(1200), Yv(1170), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) - 8, Yv(1185) - 6, 'gap 30', 11, macro3E.warn, 'end', '700'))
  p.push(macro3ETxt(X(1200) - 8, Yv(1200) - 14, 'capacity 1200', 11, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(X(1200) - 8, Yv(1170) + 18, 'demand 1170', 11, macro3E.accent, 'end', '700'))
  p.push(macro3ETxt(628, 296, 'income', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(64, 296, '0', 10.5, macro3E.tealInk))
  return macro3ESvg(680, 328, 'At the full-employment vertical of 1200, demand sits 30 below capacity — the deflationary gap measured at Yf', p.join(''))
}

/* SF2 — the closure landing: crossings 1080 → 1200                    */
const macro3ESF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 320, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the closure lands income exactly on Yf', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, 280, 630, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(1350), macro3E.mid, 2.2))
  p.push(macro3ELine(70, Yv(300), 630, Yv(1380), macro3E.accent, 2.6))
  p.push(macro3ETxt(84, Yv(270) + 20, 'AD₀ (I = 150)', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(96, Yv(300) - 10, 'AD₁ (I = 180)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 280, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1080), Yv(1080), macro3E.ink, 4))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.accent, 4))
  p.push(macro3ELine(X(1080), Yv(1080), X(1080), 296, macro3E.ink, 1.3, '5 4'))
  p.push(macro3ELine(X(1200), Yv(1200), X(1200), 296, macro3E.accent, 1.3, '5 4'))
  p.push(macro3EArrow(X(1080), 296, X(1200), 296, macro3E.conn, 2))
  p.push(macro3ETxt((X(1080) + X(1200)) / 2, 288, 'the 120 journey', 11, macro3E.conn, 'middle', '700'))
  p.push(macro3ETxt(628, 312, 'income', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(64, 312, '0', 10.5, macro3E.tealInk))
  return macro3ESvg(680, 328, 'The closure: the 30-unit parallel lift moves the crossing from 1080 to exactly 1200, the full-employment vertical', p.join(''))
}

/* SF3 — the inflationary wedge zoom at Yf                             */
const macro3ESF3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 320, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the inflationary wedge at Yf: demand 1290, capacity 1200', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, 280, 630, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(390), 630, Yv(390 + 0.75 * 1440), macro3E.accent, 2.6))
  p.push(macro3ETxt(84, Yv(390) + 20, 'AD = 390 + 0.75Y', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ETxt(96, Yv(30) - 10, '45°', 11, macro3E.tealInk, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 280, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1200), Yv(1290), macro3E.warn, 4))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.ink, 4))
  p.push(macro3ELine(X(1200), Yv(1290), X(1200), Yv(1200), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) + 8, Yv(1245) + 4, 'gap 90', 11, macro3E.warn, 'start', '700'))
  p.push(macro3ETxt(X(1200) + 8, Yv(1290) - 12, 'AD(1200) = 1290', 11, macro3E.warn, 'start', '700'))
  p.push(macro3ETxt(X(1200) + 8, Yv(1200) + 16, 'capacity 1200', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(628, 312, 'income', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(64, 312, '0', 10.5, macro3E.tealInk))
  return macro3ESvg(680, 328, 'At Yf demand 1290 exceeds capacity 1200 by 90 — the inflationary gap that becomes price pressure, not product', p.join(''))
}

/* SF4 — the inventory arrows chip                                     */
const macro3ESF4 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 280, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the stock signals on world W’s baseline AD', 13, macro3E.ink, 'middle', '700'))
  const rows = [
    { y: 74, t: 'Y = 1000', s: 'AD 1020 vs output 1000', u: 'stocks fall 20', d: 'output EXPANDS', col: macro3E.mid },
    { y: 130, t: 'Y = 1080', s: 'AD 1080 vs output 1080', u: 'stocks steady', d: 'output HOLDS', col: macro3E.ink },
    { y: 186, t: 'Y = 1200', s: 'AD 1170 vs output 1200', u: 'stocks rise 30', d: 'output CONTRACTS', col: macro3E.accent },
  ]
  rows.forEach((r) => {
    p.push(macro3ERect(50, r.y - 22, 564, 44, macro3E.white, macro3E.structure, 1.4, 6))
    p.push(macro3ETxt(62, r.y - 4, r.t, 10.5, r.col, 'start', '700'))
    p.push(macro3ETxt(150, r.y - 4, r.s, 10.5, macro3E.ink, 'start', '600'))
    p.push(macro3ETxt(340, r.y - 4, r.u, 10.5, r.col, 'start', '700'))
    p.push(macro3ETxt(460, r.y - 4, r.d, 10.5, r.col, 'start', '700'))
  })
  p.push(macro3EPill(140, 232, 'both signals point to 1080 — the mechanism stabilizes the plans’ agreement', macro3E.conn, 11, macro3E.tintA))
  return macro3ESvg(680, 288, 'Stock signals: at 1000 demand exceeds output by 20 so stocks fall; at 1080 they agree; at 1200 demand falls 30 short so stocks rise', p.join(''))
}

/* SF5 — the V5 cross: crossings 1200 → 1500                           */
const macro3ESF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3233 * Y
  const Yv = (v: number): number => 350 - 0.1674 * v
  p.push(macro3ERect(8, 8, 664, 372, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'variant world V5: C = 100 + 0.8Y, I = 140, Yf = 1500', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 340, macro3E.ink, 2))
  p.push(macro3ELine(70, 340, 630, 340, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1850), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(240), 630, Yv(240 + 0.8 * 1850), macro3E.mid, 2.4))
  p.push(macro3ELine(70, Yv(300), 630, Yv(300 + 0.8 * 1850), macro3E.accent, 2.2))
  p.push(macro3ETxt(84, Yv(240) + 20, 'AD₀ = 240 + 0.8Y', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(96, Yv(300) - 10, 'AD₁ (closure: +60)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1500), 40, X(1500), 340, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1500) - 6, 52, 'Yf = 1500', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.ink, 4))
  p.push(macro3ETxt(X(1200) - 10, Yv(1200) + 22, 'E (1200, 1200)', 11, macro3E.ink, 'end', '700'))
  p.push(macro3EDot(X(1500), Yv(1500), macro3E.accent, 4))
  p.push(macro3ETxt(X(1500) - 10, Yv(1500) + 22, 'landing (1500, 1500)', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EPill(120, 62, 'gap 60, carried fivefold to a 300 shortfall', macro3E.conn, 11, macro3E.tintA))
  p.push(macro3ETxt(628, 358, 'income', 11.5, macro3E.ink, 'end', '700'))
  return macro3ESvg(680, 380, 'V5 cross: AD0 crosses 45 degrees at 1200, the closure line lands on the full-employment vertical at 1500', p.join(''))
}

/* SF6 — the gap-pair bars                                             */
const macro3ESF6 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 300, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'one gap, two measures — k times on both worlds', 13, macro3E.ink, 'middle', '700'))
  const base = 220
  const scale = 0.42
  const bars = [
    { x: 100, v: 30, lbl: '30', name: 'W gap', col: macro3E.mid, txt: macroE_white() },
    { x: 200, v: 120, lbl: '120', name: 'W shortfall = 4 × 30', col: macro3E.warn, txt: macroE_white() },
    { x: 360, v: 60, lbl: '60', name: 'V5 gap', col: macro3E.teal, txt: macroE_white() },
    { x: 460, v: 300, lbl: '300', name: 'V5 shortfall = 5 × 60', col: macro3E.accent, txt: macroE_white() },
  ]
  bars.forEach((b) => {
    p.push(macro3ERect(b.x, base - b.v * scale, 80, b.v * scale, b.col, macro3E.ink, 1.2, 4))
    p.push(macro3ETxt(b.x + 40, base - b.v * scale - 8, b.lbl, 11.5, macro3E.ink, 'middle', '700'))
    p.push(macro3ETxt(b.x + 40, base + 16, b.name, 10.5, macro3E.tealInk, 'middle', '700'))
  })
  p.push(macro3ELine(70, base, 630, base, macro3E.ink, 2))
  p.push(macro3EPill(180, 248, 'the identity ties each pair: shortfall = k × gap', macro3E.conn, 11, macro3E.tintA))
  return macro3ESvg(680, 308, 'Gap bars on two worlds: 30 and 120 on W, 60 and 300 on V5, each income measure the multiplier times its gap', p.join(''))
}

export const lessonMacro305: Lesson = {
  id: 'macro-kc-income-employment',
  number: '3.5',
  title: 'The Determination of Income and Employment',
  concepts: ['aggregate demand', 'full-employment output', 'deflationary gap', 'inflationary gap', 'involuntary unemployment', 'the multiplier as gap bridge', 'the fixed-price boundary'],
  objectives: [
    'Assemble the full cross: AD = C + I against the 45° line, E at 1080, and the inventory mechanism that holds it there',
    'Compute the deflationary case on world W: Y* = 1080 below Yf = 1200, AD(Yf) = 1170, gap 30, income shortfall 120 = 4 × 30',
    'Close the gap with ΔI = +30 and verify the landing at exactly 1200',
    'Run the inflationary mirror: I = 270 → Y = 1560, AD(Yf) = 1290, gap 90, overshoot 360 = 4 × 90, closure ΔI = −90',
    'Name the model boundary honestly — fixed prices and excess capacity — and read the gap pair as the policy register',
  ],
  prerequisites: ['macro-kc-s-i-balance'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Everything this chapter built converges here. Lesson 3.1 gave the consumption ledger; lesson 3.2 the multiplier; lesson 3.3 the reverse run; lesson 3.4 the saving-side equilibrium and its inventory mechanism. This lesson assembles the pieces into THE diagram of short-run macroeconomics — aggregate demand against the 45° line — and asks the question the classical economists believed already answered: does the equilibrium the machine finds coincide with full employment? On world W the answer is no: the machinery, working perfectly, parks the economy at 1080 crore when its capacity is 1200. Every plan in the model is consistent, every stock is steady, and 120 crore of output is simply never produced — workers who could have produced it stay home. That is the Keynesian boundary case, and the gap pair — deflationary and inflationary — is its measuring instrument.' },
    { kind: 'para', text: 'The lesson’s arithmetic is deliberately the chapter’s own: world W runs $C = 120 + 0.75Y$ with $I = 150$, equilibrium $Y^* = 1080$, multiplier $k = 4$, exactly as pinned since lesson 3.1. What is new is the ruler laid beside the machinery — full-employment output $Y_f = 1200$ — and the two gaps it defines. The exam stakes are the highest in the chapter: the deflationary-gap numerical is the single most-asked CBSE macro question, CUET drills both gaps as multiple choice, UGC-NET unit 2 expects the identity that ties the two gap measures together, and IES paper 1 wraps the pair inside policy-effectiveness questions. Everything below is built to make the pair mechanical.' },
    { kind: 'heading', text: 'The Full Determination Story' },
    { kind: 'para', text: 'Assemble the cross. Aggregate demand is $AD = C + I = 120 + 0.75Y + 150 = 270 + 0.75Y$ — the consumption ledger plus the autonomous injection. The 45° line is the set of points where spending would exactly equal income. The two lines cross once: $270 + 0.75Y = Y$ gives $Y^* = 270/0.25 = 1080$. At that income, households consume 930, firms invest 150, and demand exactly absorbs output — Figure 1 draws the whole construction, with the new ruler in place: the dashed vertical at full-employment output $Y_f = 1200$. The equilibrium sits LEFT of the ruler. That spatial fact — E at 1080, Yf at 1200 — is the entire drama of this lesson drawn in one glance.' },
    { kind: 'para', text: 'Why does the economy REST at 1080? Lesson 3.4’s inventory mechanism is the answer, and Figure 4 walks it. At any income below 1080 — say 1000 — demand (1020) exceeds output: stocks drain 20, production rises. At any income above 1080 — say 1200 — demand (1170) falls short of output: stocks pile up 30, production is cut. Only at 1080 are the plans consistent and the stocks steady. The mechanism is LOCAL and sign-directed: it pushes income TOWARD 1080 from both sides, and nothing in it consults the employment ledger. The economy’s rest point is determined by the PLANS of spenders, not by the CAPACITY of producers — that inversion of the classical story is the Keynesian revolution in one mechanism.' },
    { kind: 'figure', caption: 'Figure 1 · The full cross: AD = 270 + 0.75Y crosses the 45° line at E = (1080, 1080), 120 short of the full-employment vertical Yf = 1200, where demand 1170 leaves a 30-unit gap.', svg: macro3EFig1() },
    { kind: 'callout', tone: 'definition', title: 'Full-employment output', text: '$Y_f$ is the output the economy produces when its labour and capital are fully employed at prevailing wages and prices — on world W, 1200 crore. It is a CAPACITY number set by the supply side; the Keynesian cross is a DEMAND model. Nothing forces $Y^* = Y_f$; the gap between them is this lesson’s subject.' },
    { kind: 'para', text: 'Before measuring the gap, one more question deserves its answer because a classical student would ask it first: if the economy saves 150 at equilibrium and firms invest 150, is the system not SELF-CORRECTING toward full employment through the loan market? The cross answers with its own silent comparison. The saving the economy does at 1080 (150) exactly finances the investment firms choose (150) — the leak-injection balance of lesson 3.4 holds at the WRONG income as comfortably as it would at the right one. Nothing in the two ledgers knows Yf exists. That is the analytical point of the whole construction: consistency of plans is a DIFFERENT condition from full employment of resources, and the classical mechanism (interest-rate adjustment making investment absorb any saving) is precisely the bridge this two-sector model does not build. The gap is what remains when the bridge is absent.' },
    { kind: 'heading', text: 'Equilibrium Below Full Employment' },
    { kind: 'para', text: 'Measure the shortfall twice, because there are two rulers and the exam wants both. Ruler one — the VERTICAL (demand) gap at full employment: hold income at $Y_f = 1200$ and ask how much demand the economy generates there: $AD(1200) = 270 + 0.75 \\\times 1200 = 270 + 900 = 1170$. Capacity is 1200; demand is 1170; the deflationary (recessionary) gap is $1200 - 1170 = 30$ crore — the vertical distance Figure 1 shades at the dashed vertical. Ruler two — the HORIZONTAL (income) shortfall: $Y_f - Y^* = 1200 - 1080 = 120$ crore — how far the equilibrium sits left of capacity. The two measures describe the same misfortune at different heights, and the multiplier TIES them: $120 = 4 \\\times 30 = k \\\times \\\text{gap}$. Figure 2 draws the pair on one scale.' },
    { kind: 'derivation', title: 'The gap identity: ΔY = k × gap, proved', statement: 'The income shortfall between equilibrium and full employment equals the multiplier times the vertical demand gap measured at Yf.', steps: [
      { label: 'Write the two levels', formula: 'Y^{*} = \\\frac{a + I}{1-b} \\\quad\\\text{and}\\\quad AD(Y_f) = a + b\\,Y_f + I', explanation: 'the equilibrium from the cross; the demand the economy would generate AT Yf.' },
      { label: 'Form the vertical gap', formula: 'Y_f - AD(Y_f) = Y_f - (a + b\\,Y_f + I) = (1-b)\\,Y_f - (a + I)', explanation: 'collect terms — the gap is the capacity minus the demand it would attract.' },
      { label: 'Form the horizontal shortfall', formula: 'Y_f - Y^{*} = Y_f - \\\frac{a+I}{1-b} = \\\frac{(1-b)\\,Y_f - (a+I)}{1-b}', explanation: 'put the shortfall over the common denominator.' },
      { label: 'Compare', formula: 'Y_f - Y^{*} = \\\frac{1}{1-b}\\\left[Y_f - AD(Y_f)\\\right] = k \\\times \\\text{gap}', explanation: 'the shortfall is the gap AMPLIFIED — on world W: 120 = 4 × 30 exactly.' },
    ], result: '$Y_f - Y^{*} = k \\\times \\\left[Y_f - AD(Y_f)\\\right]$: one gap, two measures, tied forever by the multiplier.' },
    { kind: 'table', caption: 'The gap-pair census: world W and the mirror, both measures and both closures', head: ['Case', 'AD(Yf)', 'Vertical gap', 'Income measure', 'Closure'], rows: [
      ['Deflationary (I = 150)', '1170', '30 short', 'shortfall 120 = 4 × 30', 'ΔI = +30'],
      ['Inflationary (I = 270)', '1290', '90 over', 'overshoot 360 = 4 × 90', 'ΔI = −90'],
      ['V5 deflationary', '1440 (at 1500)', '60 short', 'shortfall 300 = 5 × 60', 'ΔI = +60'],
      ['V6 inflationary', '1560 (at 1500)', '60 over', 'overshoot 300 = 5 × 60', 'ΔI = −60'],
    ] },
    { kind: 'para', text: 'The identity is the exam’s favourite proof question and the policy’s favourite lever, because it says the gap pair is ONE number seen twice. The vertical gap 30 is what policy must ADD to demand AT full employment for the plans to hold there; the horizontal shortfall 120 is how far income must TRAVEL — four times as far, because each unit of new demand must first pay the saving leak 0.25 on its way through the rounds. Candidates who answer a “close the gap” question with ΔI = 30 are using ruler one; candidates who answer with 120 are reporting ruler two’s travel distance; the marking scheme wants BOTH named and the tie stated. This lesson’s exercises rehearse all three sentences in both worlds.' },
    { kind: 'figure', caption: 'Figure 2 · The gap-pair ledger: the deflationary case pairs gap 30 with shortfall 120; the inflationary case pairs gap 90 with overshoot 360 — both income measures are k = 4 times their AD gaps.', svg: macro3EFig5() },
    { kind: 'para', text: 'Trace the closure through the rounds once, because the identity’s “4 ×” deserves to be watched moving. The 30 of new investment pays wages and suppliers in round 1; those recipients spend 22.5 in round 2; 16.875 in round 3; the chain runs 30, 22.5, 16.875, 12.65625, 9.4921875 … and sums to exactly 120. Every round is REAL production — the second boundary assumption (idle capacity below Yf) is what makes each round buy newly made goods rather than price rises. The journey therefore adds 120 to income, and the crossing lands on the ruler: at 1200, demand is $300 + 900 = 1200$ exactly. The inventory signals that used to say “produce more” (stocks draining below 1080) and “produce less” (stocks piling above it) are now silent at the ruler — full employment has become an equilibrium, not just an aspiration. That is what “closing the gap” means mechanically, and it is why the same sentence works with the signs reversed at the inflationary boundary.' },
    { kind: 'para', text: 'The involuntary-unemployment register deserves its own careful paragraph because the phrase carries a precise meaning exams test. A worker is involuntarily unemployed when they are willing to work at prevailing wages — same hours, same pay, same conditions — and cannot find a buyer for their labour. On world W at 1080, producing the extra 120 would require workers at the going wage; firms do not hire them because the OUTPUT would find no demand — the inventory arithmetic of Figure 5 again. The unemployment is not voluntary leisure, not skill mismatch, not wage stubbornness in this model: it is demand-shortfall unemployment, a category the classical framework barely had room for and the gap pair measures precisely. Note the model’s honesty about its own scope: whether real-world wages would eventually flex enough to matter is the classical reply, named and set aside in the boundary section — inside the model’s short run, the unemployed stay unemployed while every market except labour is in perfect balance.' },
    { kind: 'callout', tone: 'theorem', title: 'Involuntary unemployment at equilibrium', text: 'On world W the economy can be in full macroeconomic equilibrium — every plan consistent, no inventory signal, no tendency to change — while 120 crore of capacity goes unproduced and the workers who would have produced it are involuntarily unemployed. Willingness to work at prevailing wages is not enough; DEMAND must be there to buy what the workers would make. This is the analytical core of Keynes’s disagreement with the classical position, and the gap is its measuring stick.' },
    { kind: 'heading', text: 'Closing the Gap' },
    { kind: 'para', text: 'The identity names the cure: to land income on 1200, add exactly the vertical gap to autonomous demand. $\\\Delta I = +30$ shifts the AD line up in parallel (intercept 270 → 300) and the crossing moves to $Y = 300/0.25 = 1200$ — the economy lands ON the dashed vertical, at full employment, with demand exactly absorbing capacity. Figure 3 draws the landing; the arithmetic verifies it in one line: $(120 + 180)/0.25 = 300/0.25 = 1200$. Notice what the closure did and did not do: it moved the EQUILIBRIUM to Yf — it did not merely push income temporarily — because the new plans are consistent AT 1200: consumption there is $120 + 900 = 1020$, investment 180, total 1200 exactly. The inventory signals at 1200, which used to say “cut production” (stocks rising 30), now say nothing: the pile-up is gone.' },
    { kind: 'para', text: 'The policy register reads the closure as a lever with the multiplier as its gearing. A government that wants to lift income by 120 does not spend 120 — it spends the GAP, 30, and lets the rounds carry it fourfold; a 30-crore public-works programme on world W is a full-employment programme. Equally, the identity prices the danger of UNDERSHOOTING: an injection of 15 moves the crossing only $15/0.25 = 60$ rupees, landing at 1140 with a 15-gap remaining — half-cures leave half-gaps, and the inventory mechanism then stabilizes the economy at the NEW, still-deficient equilibrium. The exam corner returns to this register; the honest caveat is the fixed-price assumption — the multiplier arithmetic presumes firms accommodate demand rather than raise prices, an assumption lesson 3.3 named and this lesson’s inflationary mirror will stress.' },
    { kind: 'figure', caption: 'Figure 3 · The closure: ΔI = +30 lifts AD in parallel and the crossing lands exactly on (1200, 1200) — full employment, with the inventory pile-up at Yf gone.', svg: macro3EFig2() },
    { kind: 'callout', tone: 'insight', title: 'The gap measures WHO must move', text: 'The vertical gap (30) is measured in SPENDING units — it is what buyers must add. The horizontal shortfall (120) is measured in INCOME units — it is what earnings must grow. The multiplier converts one into the other, 4 × 30 = 120, because spending added at the margin circulates. Exam questions hide the conversion by asking for either measure alone; the safe answer carries both.' },
    { kind: 'heading', text: 'The Inflationary Mirror' },
    { kind: 'para', text: 'Run the same machinery with the sign flipped and the pressure reverses. Let autonomous investment rise to 270: aggregate demand becomes $390 + 0.75Y$ and the crossing moves to $Y = 390/0.25 = 1560$ — far PAST the capacity vertical. At full employment the economy would generate $AD(1200) = 390 + 900 = 1290$ of demand against 1200 of producible output: the inflationary gap is $1290 - 1200 = 90$ crore — demand that CANNOT be satisfied in real goods because the factories are already full. The income overshoot the demand pressure implies is $1560 - 1200 = 360 = 4 \\\times 90$ — but here the fixed-price assumption breaks first: with no excess capacity, the attempt to spend 1290 into a 1200 economy does not multiply into real income; it bids up PRICES. The gap is measured at Yf precisely because beyond it the model’s own boundary intervenes. Figure 4 draws the mirror; Figure 2 shows the pair together — 30/120 deflationary against 90/360 inflationary, the same multiplier gearing both directions.' },
    { kind: 'example', title: 'The inflationary closure, computed twice', steps: [
      'Split: the cure for an inflationary gap is to REMOVE demand: ΔI = −90 takes the line back to $300 + 0.75Y$.',
      'Now, the landing: $(120 + 180)/0.25 = 300/0.25 = 1200$ — exactly Yf.',
      'So, the identity check: the overshoot was $360 = 4 \\\times 90$, and removing 90 of spending removes $4 \\\times 90 = 360$ of income pressure.',
      'Hence the same lever works in both directions — add the deflationary gap, subtract the inflationary gap — because the multiplier is sign-blind (lesson 3.3’s symmetry, now in policy dress).',
    ], answer: 'ΔI = −90 removes the 90-gap and the 360-overshoot; income lands on 1200' },
    { kind: 'figure', caption: 'Figure 4 · The inflationary mirror: AD = 390 + 0.75Y crosses at 1560, past Yf = 1200 where demand 1290 exceeds capacity by 90 — the gap that cannot become real income and becomes price pressure instead.', svg: macro3EFig3() },
    { kind: 'figure', caption: 'Figure 5 · The inventory arrows: at 1000 stocks fall 20 (expansion); at 1080 steady; at Yf = 1200 stocks rise 30 under the baseline AD (contraction) — the mechanism that stabilizes income at the WRONG level.', svg: macro3EFig4() },
    { kind: 'callout', tone: 'warn', title: 'The inflationary gap is not an income forecast', text: 'Beyond Yf the cross CANNOT be read as income arithmetic: 1560 is not a prediction that output will be 1560 — it cannot be, capacity is 1200. The crossing past Yf measures DEMAND pressure, realized as price rises, not real output. Exam questions exploit this: “calculate the equilibrium income” past full employment is a trap; the correct answer reports the gap at Yf and states that the excess is inflationary pressure, not product.' },
    { kind: 'para', text: 'One reading drill before the mirror, because 45° diagrams reward fluent eyes. Pick any point on the horizontal axis — say income 900 — and read the picture vertically: the AD line at 900 gives $270 + 675 = 945$ of planned spending; the 45° line gives 900 of output. The vertical distance between the two lines at that income is 45 — demand exceeds output there, the inventory drain signal. The distance SHRINKS by 0.25 per unit of income (the leak) as you slide right, reaching zero at the crossing 1080, then growing NEGATIVE beyond. The whole adjustment geometry is contained in that shrinking vertical wedge, and the gap at Yf is just the wedge’s value at one special income — the ruler’s. Practise this read until it is automatic; every exam diagram question on this chapter is that read with different numbers, and the vocabulary (wedge, gap, shortfall) is its label set.' },
    { kind: 'para', text: 'A note on where the ruler comes from, because $Y_f$ arrives in this lesson without biography. In the two-sector model it is an EXOGENOUS capacity number — the output the labour force, capital stock and technology could produce at full utilization — imported from the supply side the model does not build. Chapter-level realism gives it content: the production-possibilities register of introductory macroeconomics prices it from the economy’s factors; the employment statistics price the gap between using them and using them fully. What the demand model contributes is the claim that reaching the ruler is not automatic — that the SAME economy can sit anywhere between zero and Yf depending on demand, and that the distance is measurable and bridgeable. That division of labour — supply side sets the ruler, demand side sets the position — is the deepest structural idea in the chapter, and the gap pair is where the two sides meet, or fail to.' },
    { kind: 'para', text: 'The historical register grounds the machinery in the decade that demanded it. The Great Depression of the 1930s presented the industrial world with a fact the classical framework struggled to price: idle factories and unemployed workers coexisting for YEARS — a persistent equilibrium below capacity, exactly the deflationary case with the numbers large. Keynes’s General Theory argued that such states could be STABLE — the inventory mechanism holding income at the wrong level indefinitely — and that the cure was demand management, the gap-closing lever this lesson computes. The post-war policy consensus built on that argument made the gap pair the standard diagnostic of stabilization policy; its later inflationary troubles made the mirror case equally standard. The teaching form used here — a two-sector cross, a ruler at Yf, two named gaps tied by k — is the standard distillation of that history. Our numbers are our own; the history is the literature’s public record, and the boundary section below prices what the model leaves out.' },
    { kind: 'heading', text: 'The Honest Boundary: Fixed Prices and Excess Capacity' },
    { kind: 'para', text: 'The whole apparatus — rounds, multiplier, gaps — stands on two assumptions named now because the gap pair makes them visible. First, FIXED PRICES: firms respond to demand signals by changing OUTPUT, not price tags — the assumption that made inventory drains call forth production rather than quotations. Second, EXCESS CAPACITY: below Yf there are idle workers and machines ready to produce whatever is demanded — the assumption that made the multiplier’s rounds REAL (each round’s spending buys genuinely new goods). Inside those assumptions the model is airtight; outside them it frays exactly as the inflationary case showed — past Yf, capacity is gone and the same demand pressure arrives as prices. The deflationary case is the model’s home turf: a demand shortfall with idle capacity is precisely the situation the cross was built to explain, and the 1930s — whose unemployment was massive and prices falling — were its witness.' },
    { kind: 'para', text: 'The classical-versus-Keynesian question deserves its one-paragraph verdict, honestly stated. The classical mechanism says: wages and prices flex, so a demand shortfall at full-employment output cuts wages and prices until firms find it profitable to employ everyone — the economy self-corrects to Yf, and the deflationary gap would close itself. The Keynesian reply is that wages and prices are sticky in the short run (contracts, money illusion, menu costs of every kind), so the fast adjustor is OUTPUT — the inventory mechanism of Figure 5 — and the economy stabilizes at the WRONG level, gap and all. Which side describes a given year is an empirical question; which side a paper wants is exam-dependent: CBSE and CUET want the Keynesian machinery this chapter built; UGC-NET and IES want BOTH named with the conditions each needs. The sentence to carry: the gap pair is the demand-side diagnosis; the classical mechanism is the supply-side self-cure; the disagreement is about which adjusts faster, and the two-sector model assumes the income mechanism.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'The gap-pair numerical is the chapter’s heaviest-weighted question shape, and it has one skeleton: (1) write AD, find Y*; (2) compare with Yf — the direction names the gap (deflationary if Y* < Yf, inflationary if the crossing passes Yf); (3) compute AD(Yf) and the vertical gap; (4) tie the measures by the multiplier (shortfall = k × gap); (5) state the closure (ΔI = ±gap). Every CBSE gap question since the syllabus chapter appeared is this skeleton with different numbers; CUET and UGC-NET add the boundary sentences. The drill to overlearn: TWO rulers, ONE tie, ONE lever — and the sign discipline that names which gap you are holding.' },
    { kind: 'para', text: 'Time the skeleton, because gap questions carry the chapter’s longest marks. The ninety-second full answer: one line for AD and the crossing, one line for the ruler comparison, one line for AD(Yf) and the vertical gap, one line for the tie, one line for the closure — five lines, and every mark on the question is covered. The traps to refuse: computing the shortfall and calling it the gap (ruler two reported as ruler one); adding the SHORTFALL as the investment cure (a 120-crore programme on world W overshoots by 360 − 120 = 240 of income pressure — the exact inflationary error); and reading the 1560 crossing of the mirror case as a real-income forecast (the boundary sentence again). Every one of these traps is a ruler or sign confusion, and the five-line skeleton with its labels defeats all three by construction.' },
    { kind: 'list', marker: 'roman', items: [
      'Assemble AD and find the crossing: $Y^* = (a + I)/(1-b)$ — on world W, 1080.',
      'Lay the ruler: compare $Y^*$ with $Y_f$ — the direction names the gap.',
      'Measure at Yf: $AD(Y_f)$ against $Y_f$ — the vertical gap (30 deflationary, 90 inflationary).',
      'Tie the measures: the income shortfall or overshoot is $k \\\times$ the vertical gap (120, 360).',
      'State the closure: $\\\Delta I = \\\mp \\\text{gap}$ lands income on $Y_f$ — and name the fixed-price boundary in the same breath.',
    ] },
    { kind: 'formula', name: 'The gap identity', latex: 'Y_f - Y^{*} = k \\\times \\\left[Y_f - AD(Y_f)\\\right]', note: 'world W deflationary: 120 = 4 × 30; the two measures are one gap amplified' },
    { kind: 'formula', name: 'The deflationary closure', latex: '\\\Delta I = Y_f - AD(Y_f) \\;\\\Rightarrow\\; Y = Y_f', note: 'ΔI = +30 → (120 + 180)/0.25 = 1200 exactly' },
    { kind: 'formula', name: 'The inflationary mirror', latex: 'AD(Y_f) - Y_f \\\text{ is the excess} \\\quad (1290 - 1200 = 90); \\\quad \\\text{overshoot} = k \\\times 90 = 360', note: 'beyond Yf the pressure is inflationary, not real income — the model boundary' },
    { kind: 'para', text: 'The variants earn their keep in the exercises, and one comparative paragraph here sets them up. V5 is world W rebuilt with a bigger leak-reverse: $C = 100 + 0.8Y$, $I = 140$ — equilibrium 1200 against a ruler of 1500, so the deflationary case repeats with a 60 gap and a 300 shortfall (its k = 5 carries the gap fivefold). V6 is V5 tilted the other way: investment 260 puts the crossing at 1800, past the 1500 ruler — a 60 inflationary gap and a 300 overshoot, the same fivefold gearing. The symmetry across the two variants is exact (the same 60 gap priced the same way in both directions, mirroring W’s own pair) and it is pedagogical: once the identity is proven, EVERY world’s gap arithmetic is the same three substitutions — find the crossing, read AD at the ruler, multiply. The exercises run all four cases; the exam versions run thousands, always with this skeleton.' },
    { kind: 'example', title: 'One gap pair end-to-end: world W’s deflationary case in five lines', steps: [
      'Split: write AD: $270 + 0.75Y$; find the crossing: $Y^* = 270/0.25 = 1080$.',
      'Now, lay the ruler: $Y^* = 1080 < Y_f = 1200$ — the deflationary case.',
      'So, measure at the ruler: $AD(1200) = 270 + 900 = 1170$; the gap is $1200 - 1170 = 30$.',
      'Check the tie: the shortfall $1200 - 1080 = 120 = 4 \\\times 30$ — the identity closes.',
      'State the lever: $\\Delta I = +30$ lands the crossing on 1200 exactly — full employment becomes an equilibrium.',
    ], answer: 'Gap 30, shortfall 120 = 4 × 30, closure ΔI = +30' },
    { kind: 'para', text: 'The mirror case teaches one more discipline before the boundary: separating the MEASURE from the FORECAST. The inflationary gap of 90 is measured at Yf — a comparison of planned demand with capacity at one income — and it is a valid, useful number even though the crossing at 1560 is not a valid income forecast. The exam version of the confusion: “calculate the equilibrium income when I = 270” — the honest answer reports the crossing 1560 as the demand-implied number AND immediately states that real income cannot exceed 1200, so the excess 90 (and its 360 implied overshoot) is price pressure, not product. Candidates who print 1560 bare lose the boundary mark; candidates who refuse the arithmetic lose the measure mark; the full-credit sentence carries both numbers with the boundary named between them. This pattern — measure honestly, forecast within the model’s warrant — is the single most transferable habit this chapter teaches.' },
    { kind: 'para', text: 'The policy register also prices the failure modes, and the failure modes are exam questions too. UNDERSHOOTING the lever — adding 15 when the gap is 30 — moves the crossing only 60, leaving the economy at 1140 with a fresh 15-gap: the inventory mechanism then GUARDS the wrong equilibrium, and half the original unemployment survives. OVERSHOOTING — adding 60 — lands the crossing at 1440, past the ruler, converting a deflationary gap into an inflationary one: the same arithmetic that diagnoses the disease can overdose the cure. And the mirror warns against timing errors: an injection launched when the economy is already at capacity adds pressure, not product. Every failure mode is the five-line skeleton run with one wrong number, which is why the skeleton is drilled to reflex — the model does not forgive arithmetic slips with jobs.' },
    { kind: 'para', text: 'A closing word places the lesson in the chapter’s arc and the book’s. The chapter promised in its opening that one ratio — the MPC — would govern everything it computed, and the gap identity is the promise kept to the end: the 30 and the 90 are multiplied into 120 and 360 by the same 1/(1 − b) that amplified a 60-crore injection in lesson 3.2. Chapter 4 now gives the model its second engine — money and the interest rate — and the IS-LM machinery will show what the two-sector cross concealed: investment is not permanently autonomous, and the gap-closing lever moves the loan market as it moves income. But the vocabulary this chapter leaves behind — propensity, multiplier, pinning, gap — is the permanent grammar of short-run macroeconomics, and every exam board in the register prints it every year.' },
    { kind: 'terms', items: [
      { term: 'Full-employment output (Yf)', def: 'The capacity level of output with labour and capital fully employed at prevailing wages — 1200 on world W. A supply-side ruler laid beside the demand-side cross.' },
      { term: 'Deflationary (recessionary) gap', def: 'The vertical shortfall of demand AT Yf: AD(1200) = 1170 against capacity 1200 — gap 30. Its income mirror is the 120 shortfall, four times the gap.' },
      { term: 'Inflationary gap', def: 'The vertical EXCESS of demand at Yf: AD(1200) = 1290 against 1200 — gap 90. Beyond Yf it becomes price pressure, not real output.' },
      { term: 'Involuntary unemployment', def: 'Workers willing to work at prevailing wages whom demand cannot absorb — the 120-crore shortfall’s face. It exists AT equilibrium, which is the Keynesian case against the classical self-cure.' },
      { term: 'Gap identity', def: 'The multiplier tie between the measures: $Y_f - Y^{*} = k \\\times [Y_f - AD(Y_f)]$ — one misfortune, two rulers, k in between.' },
      { term: 'Gap closure', def: 'The policy lever: $\\\Delta I = \\\mp$ the vertical gap lands income on Yf (plus 30 up from the deflationary side, minus 90 down from the inflationary side) — the multiplier supplies the amplification.' },
      { term: 'Fixed-price assumption', def: 'Firms accommodate demand by changing output, not prices — the model’s boundary, invisible below Yf and breached by the inflationary case, where demand pressure becomes price rises.' },
      { term: 'Excess-capacity assumption', def: 'Idle labour and machines stand ready below Yf, making the multiplier’s rounds genuinely productive — the second boundary assumption, and the reason the deflationary case is the model’s home turf.' },
    ] },


    { kind: 'quiz', title: 'Self-check — the determination of income and employment', items: [
      { q: 'On world W (C = 120 + 0.75Y, I = 150, Yf = 1200), the deflationary gap measured at Yf is:', options: ['90', '120', '30', '60', '150'], answer: 2, explain: 'AD(1200) = 270 + 0.75 × 1200 = 1170, and 1200 − 1170 = 30, which is option C at index 2 as pinned. Option A is the INFLATIONARY gap of the mirror case (1290 − 1200); option B is the income shortfall (4 × 30); option D has no line support; option E is the sum of both wrong measures. Two rulers, one tie — the vertical gap is 30.' },
      { q: 'The income shortfall on world W — how far equilibrium sits below Yf — is:', options: ['30', '90', '240', '120', '60'], answer: 3, explain: 'Yf − Y* = 1200 − 1080 = 120, which is option D at index 3 as pinned — and the identity confirms it: 120 = k × gap = 4 × 30. Option A is the vertical gap itself; option B is the inflationary mirror’s gap; option C would need a gap of 60; option E has no line support. The tie is the sentence examiners want: one gap, two measures, k in between.' },
      { q: 'The investment addition that closes world W’s deflationary gap exactly is:', options: ['+90', '+120', '+30', '−30', '+60'], answer: 2, explain: 'The closure adds the VERTICAL gap: ΔI = +30 shifts AD up in parallel and the crossing lands on 300/0.25 = 1200, which is option C at index 2 as pinned. Option A is the inflationary removal; option B would overshoot by 120 × 3 = 360; option D runs the machine backwards; option E lands at (330/0.25) = 1320 — a new gap the other way. Add the gap, not the shortfall: the multiplier does the travelling.' },
      { q: 'At full employment Yf = 1200 with investment still 150, planned aggregate demand on world W is:', options: ['1170 — 30 short of capacity', '1200 — exactly capacity', '1230 — 30 over capacity', '1080', '1290'], answer: 0, explain: 'AD(1200) = 270 + 900 = 1170, which is 30 short of the 1200 the economy could produce — option A at index 0 as pinned. Option B would hold only after the closure; option C is the inflationary case’s direction with the wrong size; option D is the equilibrium income, not the demand at Yf; option E is the mirror case’s AD(1200) with I = 270. The 30-short read at the dashed vertical IS the deflationary gap.' },
      { q: 'In the inflationary mirror (I = 270 on world W), the income overshoot implied past Yf is:', options: ['90', '240', '360', '480', '600'], answer: 2, explain: 'The crossing moves to 390/0.25 = 1560, so the implied overshoot is 1560 − 1200 = 360 = k × 90, which is option C at index 2 as pinned. Option A is the vertical gap itself; option B has no line support; option D would need a gap of 120; option E would need 150. The honest coda the question wants: past Yf the 360 is DEMAND pressure, not product — prices adjust, capacity does not.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the gap pair', sets: [
      { level: 'L1', questions: [
        { q: 'Compute AD at full employment on world W (C = 120 + 0.75Y, I = 150, Yf = 1200).', answer: 'AD(Yf) = 1170', solution: [
          'Split: $AD(Y_f) = 120 + 0.75 \\\times 1200 + 150$.',
          'Now, $0.75 \\\times 1200 = 900$, so $AD = 120 + 900 + 150$.',
          'So, AD(Yf) = 1170.',
          'Hence demand falls 30 short of the 1200 capacity — the gap measured at the ruler.',
        ] },
        { q: 'Compute the multiplier of variant world V5 (C = 100 + 0.8Y, I = 140).', answer: 'k = 5', solution: [
          'Split: the slope is 0.8, so the leak is 0.2.',
          'Now, $k = 1/(1 - 0.8) = 5$.',
          'So, V5 amplifies fivefold.',
          'Hence V5’s gaps will be priced at 5 × the vertical measure.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Find world W’s equilibrium income and state its relation to Yf = 1200.', answer: 'Y* = 1080; 120 below Yf', solution: [
          'Split: $270 + 0.75Y = Y$ gives $Y^* = 1080$.',
          'Now, $1080 < 1200$ — the crossing sits left of the full-employment vertical.',
          'So, the shortfall is $1200 - 1080 = 120$.',
          'Hence the economy is in equilibrium below full employment — the deflationary case.',
        ] },
        { q: 'Compute the deflationary gap on world W and tie it to the income shortfall by the multiplier.', answer: 'Gap 30; shortfall 120 = 4 × 30', solution: [
          'Split: $AD(1200) = 1170$, so the vertical gap is $1200 - 1170 = 30$.',
          'Now, the multiplier is $k = 4$.',
          'So, the identity gives $Y_f - Y^* = 4 \\\times 30 = 120$ — matching the direct read.',
          'Hence one misfortune, two measures, tied by k.',
        ], figures: [{ caption: 'The gap read at Yf: demand 1170 against capacity 1200 — the vertical 30 that the multiplier carries to a 120 shortfall.', svg: macro3ESF1() }] },
        { q: 'Find V5’s equilibrium income (C = 100 + 0.8Y, I = 140) and state its relation to Yf = 1500.', answer: 'Y* = 1200; 300 below Yf', solution: [
          'Split: $AD = 240 + 0.8Y$, so $Y^* = 240/0.2 = 1200$.',
          'Now, $1200 < 1500$ — the deflationary case again.',
          'So, the shortfall is $1500 - 1200 = 300$.',
          'Hence V5 rests 300 below its ruler with a 5-multiplier waiting to price the closure.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Close world W’s deflationary gap: find the ΔI that lands income exactly on 1200 and verify.', answer: 'ΔI = +30; Y lands on 1200', solution: [
          'Split: the closure adds the vertical gap: $\\\Delta I = 1200 - 1170 = 30$.',
          'Now, the new line is $300 + 0.75Y$, and $300/0.25 = 1200$.',
          'So, income lands exactly on Yf.',
          'Check the identity: the shortfall 120 = 4 × 30 — the multiplier carried the 30 the whole distance.',
        ], figures: [{ caption: 'The closure landing: AD rises 30 in parallel and the crossing lands on (1200, 1200).', svg: macro3ESF2() }] },
        { q: 'Walk the inventory arrows on world W’s baseline AD at Y = 1000 and Y = 1200, and state what they stabilize.', answer: 'Stocks fall 20 at 1000, rise 30 at 1200 — they stabilize 1080, not Yf', solution: [
          'Split: $AD(1000) = 270 + 750 = 1020$ against output 1000 — demand ahead by 20.',
          'Now, $AD(1200) = 270 + 900 = 1170$ against output 1200 — demand short by 30.',
          'So, stocks fall 20 at 1000 (expansion) and rise 30 at 1200 (contraction).',
          'Hence the arrows converge on 1080 — the mechanism stabilizes the PLANS’ agreement, and Yf has no veto.',
        ], figures: [{ caption: 'The inventory arrows: stocks fall 20 at 1000 and rise 30 at Yf = 1200 — both point to 1080.', svg: macro3ESF4() }] },
        { q: 'In V5, compute the deflationary gap and the income shortfall.', answer: 'Gap 60; shortfall 300 = 5 × 60', solution: [
          'Split: $AD(1500) = 100 + 0.8 \\\times 1500 + 140 = 100 + 1200 + 140 = 1440$.',
          'Now, the gap is $1500 - 1440 = 60$.',
          'So, the identity gives the shortfall $5 \\\times 60 = 300$ — matching $1500 - 1200$.',
          'Hence V5 repeats W’s structure with its own k: bigger gap, bigger multiplier, same tie.',
        ], figures: [{ caption: 'The V5 cross: AD₀ crosses at 1200, the closure line at 1500 — a 60 gap carried fivefold.', svg: macro3ESF5() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'On world W, investment rises to 270. Compute the new crossing, the inflationary gap at Yf, and the implied overshoot.', answer: 'Y = 1560; gap 90; overshoot 360', solution: [
          'Split: $AD = 390 + 0.75Y$, so the crossing is $390/0.25 = 1560$.',
          'Now, $AD(1200) = 390 + 900 = 1290$ — the gap at Yf is $1290 - 1200 = 90$.',
          'So, the implied overshoot is $1560 - 1200 = 360 = 4 \\\times 90$.',
          'Hence the mirror is exact — but past Yf the 360 is demand pressure, not product: prices adjust.',
        ], figures: [{ caption: 'The inflationary wedge zoom: AD(1200) = 1290 against capacity 1200 — the 90 that cannot become goods.', svg: macro3ESF3() }] },
        { q: 'Find the ΔI that removes world W’s inflationary gap exactly.', answer: 'ΔI = −90; income lands on 1200', solution: [
          'Split: remove the vertical excess: $\\\Delta I = -(1290 - 1200) = -90$.',
          'Now, the line returns to $300 + 0.75Y$ and the crossing is $300/0.25 = 1200$.',
          'So, the landing is exact — full employment with the pressure gone.',
          'Check: the overshoot 360 = 4 × 90 confirms the multiplier pricing on the way down.',
        ] },
        { q: 'In V6 (V5’s economy with I = 260), compute the crossing, the gap at Yf, and the overshoot.', answer: 'Y = 1800; gap 60; overshoot 300', solution: [
          'Split: $AD = 360 + 0.8Y$, so the crossing is $360/0.2 = 1800$.',
          'Now, $AD(1500) = 360 + 1200 = 1560$ — the gap is $1560 - 1500 = 60$.',
          'So, the implied overshoot is $1800 - 1500 = 300 = 5 \\\times 60$.',
          'Hence V6 mirrors V5 exactly as 3.5’s world-W pair does — the same economy tilted the other way by the same 120 of investment.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why the two gap measures are tied by the multiplier, in words and then in one line of algebra.', answer: 'One gap amplified: shortfall = k × vertical gap', solution: [
          'Split: the vertical gap is demand NOT materialized at capacity — spending that would have launched rounds.',
          'Now, each unit of that missing demand would have multiplied through the ledger at $1/(1-b)$.',
          'So, the income that fails to materialize is the gap TIMES the multiplier — the rounds never fired.',
          'Algebra: $Y_f - Y^* = [(1-b)Y_f - (a+I)]/(1-b) = k \\\times [Y_f - AD(Y_f)]$.',
          'Hence 30 of missing spending on world W is 120 of missing income — one misfortune at two heights.',
        ] },
        { q: 'State the two boundary assumptions the gap arithmetic stands on, and name where each is visible in this lesson’s numbers.', answer: 'Fixed prices; excess capacity — visible in the closure and breached past Yf', solution: [
          'Split: fixed prices means firms answer demand signals with output, not price tags.',
          'Now, it is visible in the closure: the +30 lands as 120 of REAL income because idle capacity produced the rounds.',
          'So, excess capacity is the second assumption: below Yf the rounds buy genuinely new goods.',
          'Past Yf both assumptions end: the 360 overshoot cannot be produced, so the same pressure arrives as prices.',
          'Hence the deflationary case is the model’s home turf and the inflationary case its boundary — the honest sentence the exam wants.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the gap identity from primitives: $Y_f - Y^{*} = k \\\times [Y_f - AD(Y_f)]$, and verify it on world W and V5.', answer: 'Proved; 120 = 4 × 30 on W and 300 = 5 × 60 on V5', solution: [
          'Split: write $Y^* = (a + I)/(1-b)$ and $AD(Y_f) = a + bY_f + I$.',
          'Now, $Y_f - AD(Y_f) = (1-b)Y_f - (a + I)$ — collect the terms.',
          'So, dividing by (1 − b): $[Y_f - AD(Y_f)]/(1-b) = Y_f - (a+I)/(1-b) = Y_f - Y^*$.',
          'Hence $Y_f - Y^{*} = k \\\times [Y_f - AD(Y_f)]$ — the identity, world-independent.',
          'Verify: W gives $120 = 4 \\\times 30$; V5 gives $300 = 5 \\\times 60$ — both tie exactly.',
        ], figures: [{ caption: 'The gap-pair bars: 30/120 deflationary against 90/360 inflationary — both income measures are k times their AD gaps.', svg: macro3ESF6() }] },
        { q: 'Write the one-paragraph policy-mix verdict this chapter’s machinery licenses: what the cross says a government can do about each gap, and what it cannot.', answer: 'Add the deflationary gap or remove the inflationary gap via demand; the cross cannot fix supply-side capacity', solution: [
          'Split: the deflationary gap is a DEMAND shortfall with idle capacity — the cross licenses adding it: ΔI = +30, k carries it to 1200.',
          'Now, the inflationary gap is a DEMAND excess with NO capacity — the cross licenses removing it: ΔI = −90.',
          'So, in both directions the lever is demand management, geared by k — the chapter’s whole arithmetic in one lever.',
          'What it cannot do: raise Yf itself — capacity, technology and labour supply are the supply side, outside this model.',
          'Hence the honest verdict: the gap pair is the demand-side diagnosis and the demand-side cure; the supply side is a different chapter — and the boundary sentence (fixed prices, excess capacity) marks exactly where this model’s warrant ends.',
        ] },
      ] },
    ] },
  ],
}

export {}

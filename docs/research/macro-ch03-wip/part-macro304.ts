import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro304.ts — part file for MACROECONOMICS lesson 3.4
 * "S and I Balance" (EXAM-GAP LANE RUN 34, seat 34-d;
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder — the swarm
 * launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: the saving side of the cross. The saving function
 * S = −120 + 0.25Y (derived from C = 120 + 0.75Y) meets the flat
 * planned-investment line I = 150 at exactly Y* = 1080 — the same
 * economy 3.3 started from. BELOW the crossing, planned saving falls
 * short of planned investment (at Y = 1000: S 130 vs I 150, gap 20 →
 * unplanned inventory DEcumulation of 20 → output expands); ABOVE it,
 * saving overshoots (at Y = 1200: S 180 vs I 150, excess 30 → unplanned
 * inventory ACCUMULATION of 30 → output contracts). The ex-post identity
 * realized S ≡ realized I ALWAYS (unintended inventory investment
 * closes every gap) vs the ex-ante behavioral condition planned S =
 * planned I ONLY at equilibrium. A shift read from the saving side:
 * I 150 → 190 moves the crossing to 1240, ΔY = 160 = 4 × 40 — the
 * multiplier re-derived without the consumption schedule. The
 * leakage-injection census: S the only leak, I the only injection;
 * equilibrium ⟺ leakage = injection. Variant V4: S = −60 + 0.2Y,
 * I = 90 → Y* = 750; at Y = 600 planned S 60, gap 30; I = 110 → 850.
 *
 * Pinned numbers (recomputed in v-macro304.ts): Y* = 1080; gaps at
 * 1000/1080/1200; the I = 190 variant → 1240; V4's world. Palette =
 * macro3D (vivid warm table only); helpers prefixed macro3D so sibling
 * seats cannot collide.
 *
 * The lesson: thrift — a fall in autonomous consumption — runs the
 * multiplier machine of lesson 3.2 in reverse. On world W, a = 120
 * falls to 90 (Δa = −30) with I = 150 fixed: income collapses
 * 1080 → 960 (ΔY = −120 = 4 × (−30)) through the contraction rounds
 * −30, −22.5, −16.875, −12.65625, −9.4921875 …, while equilibrium
 * saving is PINNED at 150 = I at both equilibria (S′ = −90 + 0.25 × 960
 * = 150 = S*). The APS rises 150/1080 ≈ 0.1389 → 150/960 = 0.15625 —
 * income fell, saving did not. The saving schedule shifts UP 30 at
 * every income (30/60/110/160 at 480/600/800/1000 against the old
 * 0/30/80/130). The honest boundary: with autonomous investment the
 * paradox binds; an interest-elastic investment reply (the classical
 * answer) is named, not resolved. Variant V3: a = 140, b = 0.6,
 * I = 100 → Y* = 600; thrift Δa = −20 → Y′ = 550; k = 2.5; S pinned
 * at 100.
 *
 * Pinned numbers (recomputed in v-macro303.ts): Y* = 1080; Y′ = 960;
 * ΔY = −120 = k × (−30); S* = S′ = 150 = I; APS 0.1389 → 0.15625
 * (= 5/32); contraction rounds as above; the new S schedule rows;
 * V3's world. Palette = macro3D (vivid warm table only); helpers
 * prefixed macro3D so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3D = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3DFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3D SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3D = (v: number): number => Math.round(v * 10) / 10

const macro3DSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3D(w)} ${r3D(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3DFONT}">${body}</svg>`

const macro3DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3D(x)}" y="${r3D(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(x2)}" y2="${r3D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3DDot = (x: number, y: number, color: string = macro3D.ink, r = 3.4): string =>
  `<circle cx="${r3D(x)}" cy="${r3D(y)}" r="${r}" fill="${color}"/>`

const macro3DRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3D.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3D(x2)},${r3D(y2)} ${r3D(hx + px)},${r3D(hy + py)} ${r3D(hx - px)},${r3D(hy - py)}`
  return `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(hx)}" y2="${r3D(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3DPill = (x: number, y: number, label: string, color: string = macro3D.teal, size = 10, fill: string = macro3D.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3D(x)}" y="${r3D(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3D(x + w / 2)}" y="${r3D(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3DBadge = (cx: number, cy: number, digit: string, color: string = macro3D.mid): string =>
  `<circle cx="${r3D(cx)}" cy="${r3D(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3D(cx)}" y="${r3D(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`



/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the S-I crossing: S = −120 + 0.25Y meets I = 150 at Y* = 1080  */
const macro3DFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3DRect(8, 8, 664, 384, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the saving side of the cross — S = I pins equilibrium income', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, 320, 630, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-120), X(1200), Yv(180), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(150), 620, Yv(150), macro3D.conn, 2.2))
  p.push(macro3DTxt(84, 262, 'S = −120 + 0.25Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(320, 60, 'I = 150 (planned)', 11, macro3D.conn, 'middle', '700'))
  p.push(macro3DDot(X(1080), Yv(150), macro3D.ink, 4))
  p.push(macro3DBadge(X(1080) - 2, Yv(150) - 22, 'E', macro3D.accent))
  p.push(macro3DTxt(X(1080) + 8, Yv(150) + 22, 'E: S = I = 150 at Y = 1080', 11, macro3D.ink, 'start', '700'))
  // the gap bands at 1000 and 1200
  p.push(macro3DLine(X(1000), Yv(150), X(1000), Yv(130), macro3D.warn, 2.6))
  p.push(macro3DTxt(X(1000) - 6, Yv(140) - 4, '20 short', 10.5, macro3D.warn, 'end', '700'))
  p.push(macro3DLine(X(1200), Yv(150), X(1200), Yv(180), macro3D.accent, 2.6))
  p.push(macro3DTxt(X(1200) + 6, Yv(165) - 4, '30 over', 10.5, macro3D.accent, 'start', '700'))
  for (const y of [480, 800, 1000, 1080, 1200]) p.push(macro3DTxt(X(y), 336, String(y), 10.5, macro3D.tealInk))
  p.push(macro3DTxt(64, 336, '0', 10.5, macro3D.tealInk))
  p.push(macro3DTxt(628, 352, 'income Y (₹ crore)', 11.5, macro3D.ink, 'end', '700'))
  p.push(macro3DTxt(88, 54, 'saving / investment', 11.5, macro3D.ink, 'start', '700'))
  return macro3DSvg(680, 400, 'The saving schedule rises from minus 120 and crosses the flat planned investment line of 150 at income 1080; at income 1000 saving falls 20 short and at 1200 it runs 30 over', p.join(''))
}

/* F2 — the two-gap census zoom: 20 short at 1000, 30 over at 1200     */
const macro3DFig2 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 336, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the two-gap census — what the gaps do to inventories', 13, macro3D.ink, 'middle', '700'))
  const boxes = [
    { x: 60, t: 'Y = 1000', s1: 'planned S = 130', s2: 'planned I = 150', gap: 'gap: S short 20', act: 'inventories FALL 20', col: macro3D.warn, act2: 'output EXPANDS' },
    { x: 250, t: 'Y = 1080', s1: 'planned S = 150', s2: 'planned I = 150', gap: 'gap: zero', act: 'inventories steady', col: macro3D.mid, act2: 'output HOLDS' },
    { x: 440, t: 'Y = 1200', s1: 'planned S = 180', s2: 'planned I = 150', gap: 'gap: S over 30', act: 'inventories RISE 30', col: macro3D.accent, act2: 'output CONTRACTS' },
  ]
  boxes.forEach((b) => {
    p.push(macro3DRect(b.x, 66, 180, 210, macro3D.white, macro3D.structure, 1.6, 8))
    p.push(macro3DTxt(b.x + 90, 90, b.t, 12, macro3D.ink, 'middle', '700'))
    p.push(macro3DTxt(b.x + 90, 116, b.s1, 11, macro3D.ink, 'middle', '600'))
    p.push(macro3DTxt(b.x + 90, 138, b.s2, 11, macro3D.conn, 'middle', '600'))
    p.push(macro3DTxt(b.x + 90, 168, b.gap, 11, b.col, 'middle', '700'))
    p.push(macro3DTxt(b.x + 90, 196, b.act, 11, b.col, 'middle', '700'))
    p.push(macro3DTxt(b.x + 90, 224, b.act2, 11.5, b.col, 'middle', '700'))
    p.push(macro3DLine(b.x + 30, 148, b.x + 150, 148, macro3D.sep, 1.4))
    p.push(macro3DLine(b.x + 30, 208, b.x + 150, 208, macro3D.sep, 1.4))
  })
  p.push(macro3DArrow(240, 170, 250, 170, macro3D.mid, 2))
  p.push(macro3DArrow(430, 170, 440, 170, macro3D.mid, 2))
  p.push(macro3DRect(150, 296, 300, 20, macro3D.paper, macro3D.conn, 1.6, 10))
  p.push(macro3DTxt(300, 309, 'unplanned investment closes every gap', 11, macro3D.conn, 'middle', '600'))
  return macro3DSvg(680, 352, 'Two-gap census: at income 1000 saving runs 20 short so inventories fall and output expands; at 1080 the gap is zero and output holds; at 1200 saving runs 30 over so inventories rise and output contracts', p.join(''))
}

/* F3 — the injection shift: I 150 → 190 moves the crossing 1080 → 1240 */
const macro3DFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3DRect(8, 8, 664, 384, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'a shift read from the saving side — I rises 40, income rises 160', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, 320, 630, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-120), X(1300), Yv(205), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(150), 620, Yv(150), macro3D.conn, 2.2))
  p.push(macro3DLine(70, Yv(190), 620, Yv(190), macro3D.accent, 2.2))
  p.push(macro3DTxt(84, Yv(-50) + 16, 'S = −120 + 0.25Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(390, Yv(150) - 8, 'I = 150', 11, macro3D.conn, 'middle', '700'))
  p.push(macro3DTxt(500, Yv(190) + 16, 'I = 190', 11, macro3D.accent, 'middle', '700'))
  p.push(macro3DDot(X(1080), Yv(150), macro3D.ink, 4))
  p.push(macro3DDot(X(1240), Yv(190), macro3D.accent, 4))
  p.push(macro3DTxt(X(1080) + 6, Yv(150) + 20, 'old: 1080', 10.5, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(X(1240) - 72, Yv(190) + 30, 'new: 1240', 10.5, macro3D.accent, 'end', '700'))
  p.push(macro3DLine(X(1080), Yv(150), X(1080), 296, macro3D.ink, 1.3, '5 4'))
  p.push(macro3DLine(X(1240), Yv(190), X(1240), 296, macro3D.accent, 1.3, '5 4'))
  p.push(macro3DArrow(X(1080), 296, X(1240), 296, macro3D.conn, 2))
  p.push(macro3DTxt((X(1080) + X(1240)) / 2, 288, 'ΔY = 160 = 4 × 40', 11, macro3D.conn, 'middle', '700'))
  for (const y of [1080, 1240]) p.push(macro3DTxt(X(y), 336, String(y), 10.5, macro3D.tealInk))
  p.push(macro3DTxt(64, 336, '0', 10.5, macro3D.tealInk))
  p.push(macro3DTxt(628, 352, 'income Y (₹ crore)', 11.5, macro3D.ink, 'end', '700'))
  return macro3DSvg(680, 400, 'The investment line rises from 150 to 190 and the crossing slides along the saving schedule from income 1080 to 1240, an income gain of 160', p.join(''))
}

/* F4 — the two-sector circular flow: S the leak out, I the injection in */
const macro3DFig4 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 352, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the two-sector circular flow — one leak, one injection', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(120, 110, 180, 90, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(210, 148, 'HOUSEHOLDS', 12.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DTxt(210, 172, 'own the factors, save S', 10.5, macro3D.ink, 'middle', '600'))
  p.push(macro3DRect(380, 110, 180, 90, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(470, 148, 'FIRMS', 12.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DTxt(470, 172, 'produce, invest I', 10.5, macro3D.ink, 'middle', '600'))
  p.push(macro3DArrow(300, 128, 380, 128, macro3D.mid, 2.6))
  p.push(macro3DTxt(340, 104, 'spending on output', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(380, 182, 300, 182, macro3D.conn, 2.6))
  p.push(macro3DTxt(340, 214, 'factor incomes', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(160, 200, 160, 268, macro3D.warn, 2.6))
  p.push(macro3DTxt(150, 240, 'S leaks out', 10.5, macro3D.warn, 'end', '700'))
  p.push(macro3DArrow(520, 268, 520, 200, macro3D.accent, 2.6))
  p.push(macro3DTxt(530, 240, 'I injects back', 10.5, macro3D.accent, 'start', '700'))
  p.push(macro3DLine(160, 268, 520, 268, macro3D.sep, 1.6, '7 5'))
  p.push(macro3DTxt(340, 288, 'the financial circuit', 10.5, macro3D.tealInk, 'middle', '700'))
  p.push(macro3DPill(180, 312, 'equilibrium ⟺ the leak (S) equals the injection (I)', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 360, 'Circular flow: spending runs from households to firms and incomes return; saving leaks out into the financial circuit and investment injects back, and equilibrium requires the leak to equal the injection', p.join(''))
}



/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the unplanned-inventory read at Y = 1000                      */
const macro3DSF1 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 300, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the inventory read at Y = 1000: demand outruns saving’s restraint', 13, macro3D.ink, 'middle', '700'))
  const bars = [
    { x: 160, v: 130, lbl: 'planned S = 130', col: macro3D.mid, txt: macro3D.white },
    { x: 400, v: 150, lbl: 'planned I = 150', col: macro3D.conn, txt: macro3D.white },
  ]
  const base = 220
  bars.forEach((b) => {
    p.push(macro3DRect(b.x, base - b.v, 110, b.v, b.col, macro3D.ink, 1.2, 4))
    p.push(macro3DTxt(b.x + 55, base - b.v - 10, b.lbl, 11, macro3D.ink, 'middle', '700'))
    p.push(macro3DTxt(b.x + 55, base - b.v / 2 + 4, String(b.v), 11.5, b.txt, 'middle', '700'))
  })
  p.push(macro3DLine(90, base, 580, base, macro3D.ink, 2))
  p.push(macro3DBadge(345, 150, '20', macro3D.warn))
  p.push(macro3DTxt(345, 122, 'the shortfall: inventories DECUMULATE 20', 11, macro3D.warn, 'middle', '700'))
  p.push(macro3DPill(150, 252, 'stocks drain — production rises — income expands toward 1080', macro3D.warn, 11, macro3D.tintB))
  return macro3DSvg(680, 308, 'At income 1000 planned saving of 130 falls 20 short of planned investment of 150, so inventories drain by 20 and output expands', p.join(''))
}

/* SF2 — the I = 190 crossing at 1240                                  */
const macro3DSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3DRect(8, 8, 664, 340, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the new crossing: I = 190 meets S at Y = 1240', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 300, macro3D.ink, 2))
  p.push(macro3DLine(70, 300, 630, 300, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-120), X(1300), Yv(205), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(190), 620, Yv(190), macro3D.accent, 2.2))
  p.push(macro3DTxt(84, Yv(-40) + 18, 'S = −120 + 0.25Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(500, Yv(190) + 16, 'I = 190', 11, macro3D.accent, 'middle', '700'))
  p.push(macro3DDot(X(1240), Yv(190), macro3D.accent, 4))
  p.push(macro3DTxt(X(1240) - 8, Yv(190) - 14, 'S = I = 190', 11, macro3D.accent, 'end', '700'))
  p.push(macro3DLine(X(1240), Yv(190), X(1240), 296, macro3D.accent, 1.3, '5 4'))
  p.push(macro3DTxt(X(1240), 312, '1240', 10.5, macro3D.accent, 'middle', '700'))
  p.push(macro3DTxt(64, 312, '0', 10.5, macro3D.tealInk))
  p.push(macro3DTxt(628, 312, 'income', 11.5, macro3D.ink, 'end', '700'))
  p.push(macro3DPill(90, 60, 'solve −120 + 0.25Y = 190: 0.25Y = 310 → Y = 1240', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 348, 'The investment line at 190 crosses the saving schedule at income 1240 where saving equals 190', p.join(''))
}

/* SF3 — the two-gap bars at 1000 and 1200 (two panels)                */
const macro3DSF3 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 300, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the two gaps side by side: 20 short, 30 over', 13, macro3D.ink, 'middle', '700'))
  const base = 240
  // panel A: Y = 1000
  p.push(macro3DRect(60, 48, 260, 210, macro3D.white, macro3D.structure, 1.4, 8))
  p.push(macro3DTxt(190, 70, 'Y = 1000', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(100, base - 110.5, 70, 110.5, macro3D.mid, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(135, base - 120.5, 'S = 130', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(220, base - 127.5, 70, 127.5, macro3D.conn, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(255, base - 137.5, 'I = 150', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DBadge(195, 160, '20', macro3D.warn))
  p.push(macro3DTxt(190, 274, 'saving 20 short — output expands', 10.5, macro3D.warn, 'middle', '700'))
  p.push(macro3DLine(80, base, 300, base, macro3D.ink, 1.6))
  // panel B: Y = 1200
  p.push(macro3DRect(360, 48, 260, 210, macro3D.white, macro3D.structure, 1.4, 8))
  p.push(macro3DTxt(490, 70, 'Y = 1200', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(400, base - 153, 70, 153, macro3D.accent, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(435, base - 163, 'S = 180', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(520, base - 127.5, 70, 127.5, macro3D.conn, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(555, base - 137.5, 'I = 150', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DBadge(495, 160, '30', macro3D.accent))
  p.push(macro3DTxt(490, 274, 'saving 30 over — output contracts', 10.5, macro3D.accent, 'middle', '700'))
  p.push(macro3DLine(380, base, 600, base, macro3D.ink, 1.6))
  p.push(macro3DPill(150, 286, 'both gaps resolve toward 1080 — inventories close them', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 316, 'Two panels: at income 1000 saving 130 sits 20 under investment 150; at 1200 saving 180 stands 30 over investment 150', p.join(''))
}

/* SF4 — the circular flow chip                                        */
const macro3DSF4 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 260, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the loop at equilibrium: leak = injection = 150', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(140, 90, 160, 70, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(220, 130, 'HOUSEHOLDS', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(380, 90, 160, 70, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(460, 130, 'FIRMS', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(300, 108, 380, 108, macro3D.mid, 2.4))
  p.push(macro3DTxt(340, 100, 'spending', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(380, 142, 300, 142, macro3D.conn, 2.4))
  p.push(macro3DTxt(340, 158, 'incomes', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(170, 160, 170, 214, macro3D.warn, 2.4))
  p.push(macro3DTxt(160, 192, 'S = 150', 10.5, macro3D.warn, 'end', '700'))
  p.push(macro3DArrow(510, 214, 510, 160, macro3D.accent, 2.4))
  p.push(macro3DTxt(520, 192, 'I = 150', 10.5, macro3D.accent, 'start', '700'))
  p.push(macro3DLine(170, 214, 510, 214, macro3D.sep, 1.4, '7 5'))
  p.push(macro3DPill(220, 228, 'any imbalance changes INCOME until the loop balances', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 268, 'Circular flow chip: saving of 150 leaks out of the household-firm loop and investment of 150 injects back, the balance that holds income at 1080', p.join(''))
}

/* SF5 — the V4 crossing: S = −60 + 0.2Y meets I = 90 at 750           */
const macro3DSF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.45 * Y
  const Yv = (s: number): number => 280 - 1.05 * s
  p.push(macro3DRect(8, 8, 664, 340, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'variant world V4: S = −60 + 0.2Y, I = 90 → Y* = 750', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 280, macro3D.ink, 2))
  p.push(macro3DLine(70, 280, 630, 280, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-60), X(1000), Yv(140), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(90), 620, Yv(90), macro3D.conn, 2.2))
  p.push(macro3DTxt(84, Yv(-20) + 16, 'S = −60 + 0.2Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(540, Yv(90) - 8, 'I = 90', 11, macro3D.conn, 'middle', '700'))
  p.push(macro3DDot(X(750), Yv(90), macro3D.ink, 4))
  p.push(macro3DTxt(X(750) + 8, Yv(90) + 18, 'S = I = 90 at 750', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DLine(X(750), Yv(90), X(750), 280, macro3D.ink, 1.3, '5 4'))
  p.push(macro3DTxt(X(750), 296, '750', 10.5, macro3D.tealInk, 'middle', '700'))
  p.push(macro3DPill(90, 56, 'check: −60 + 0.2 × 750 = 90 = I', macro3D.conn, 11, macro3D.tintA))
  p.push(macro3DTxt(628, 296, 'income', 11.5, macro3D.ink, 'end', '700'))
  return macro3DSvg(680, 348, 'V4 cross: the saving schedule from minus 60 crosses the investment line of 90 at income 750', p.join(''))
}

/* SF6 — the ex-post identity strip                                    */
const macro3DSF6 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 280, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'ex-post vs ex-ante: the identity and the condition', 13, macro3D.ink, 'middle', '700'))
  const rows = [
    { y: 70, t: 'AT Y = 1000 (off equilibrium)', s: 'planned S 130 ≠ planned I 150', u: 'unplanned I = −20 → realized S 130 = realized I 130' },
    { y: 130, t: 'AT Y = 1080 (equilibrium)', s: 'planned S 150 = planned I 150', u: 'unplanned I = 0 → realized S 150 = realized I 150' },
    { y: 190, t: 'AT Y = 1200 (off equilibrium)', s: 'planned S 180 ≠ planned I 150', u: 'unplanned I = +30 → realized S 180 = realized I 180' },
  ]
  rows.forEach((r) => {
    p.push(macro3DRect(50, r.y - 22, 564, 44, macro3D.white, macro3D.structure, 1.4, 6))
    p.push(macro3DTxt(60, r.y - 4, r.t, 10.5, macro3D.tealInk, 'start', '700'))
    p.push(macro3DTxt(60, r.y + 14, r.s + '  |  ' + r.u, 10.5, macro3D.ink, 'start', '600'))
  })
  p.push(macro3DPill(150, 240, 'realized S ≡ realized I ALWAYS; planned S = planned I ONLY at 1080', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 288, 'Identity strip: off equilibrium planned saving differs from planned investment but realized saving always equals realized investment through unplanned inventory investment', p.join(''))
}



export const lessonMacro304: Lesson = {
  id: 'macro-kc-s-i-balance',
  number: '3.4',
  title: 'S and I Balance',
  concepts: ['saving function', 'planned investment', 'S = I equilibrium', 'unplanned inventory investment', 'ex-post versus ex-ante', 'leakage-injection balance', 'the circular flow'],
  objectives: [
    'Derive the saving function S = −120 + 0.25Y from the consumption ledger and read its slope as the MPS',
    'Re-derive equilibrium income from the saving side: solve S = I for Y* = 1080, the same economy 3.3 started from',
    'Classify every off-equilibrium income by its gap: S short of I at 1000 (inventories fall 20, output expands) versus S over I at 1200 (inventories rise 30, output contracts)',
    'Prove the ex-post identity realized S ≡ realized I always, and separate it from the ex-ante condition planned S = planned I only at equilibrium',
    'Read an investment shift from the saving side (I 150 → 190 → Y 1240, ΔY = 160 = 4 × 40) and generalize the leakage-injection census toward the open economy',
  ],
  prerequisites: ['macro-kc-thrift-paradox'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lessons 3.2 and 3.3 watched the multiplier work from the spending side — injections, withdrawals, rounds. This lesson changes the viewpoint, and the change of viewpoint is itself the lesson: equilibrium can be read ENTIRELY from the saving side, without ever writing the consumption function down. The whole apparatus rests on one identity — income is either consumed or saved, so S = Y − C — and one behavioral line: firms’ planned investment, autonomous at 150. Where planned saving and planned investment agree, income rests; where they disagree, unplanned inventory changes push income toward the agreement point. That sentence is the entire theory of equilibrium, and every number this lesson computes hangs off it.' },
    { kind: 'para', text: 'The reading matters for exams for a blunt reason: a large fraction of CBSE and UGC-NET equilibrium questions are set from the saving side on purpose. The paper hands you $S = -a + (1-b)Y$ and I, asks for equilibrium income, and the expected solution is ONE linear equation — no 45° geometry, no consumption rows. Then it asks the follow-up that separates candidates: what happens at an income BELOW equilibrium, and WHY does the answer not violate accounting? The first is the gap census, the second is the ex-post/ex-ante distinction — this lesson’s two centrepieces. By the end, both should be reflexes.' },
    { kind: 'heading', text: 'The Saving Side of the Cross' },
    { kind: 'para', text: 'Derive the saving function once, slowly, from the ledger you already own. World W consumes $C = 120 + 0.75Y$; saving is income not consumed, $S = Y - C = Y - 120 - 0.75Y = -120 + 0.25Y$. Two parameters, both already familiar from lesson 3.1 wearing new clothes: the intercept $-120$ is minus the autonomous consumption (at zero income the sector dissaves its full 120), and the slope $0.25$ is the MPS — the leak per rupee that priced every multiplier in lessons 3.2 and 3.3. The saving line rises from −120, crosses zero at break-even 480, and reaches 180 at income 1200. Its slope is the multiplier’s secret identity: $k = 1/(1-b) = 1/MPS = 1/0.25 = 4$ — the leak’s reciprocal, drawn now as a line on its own axes.' },
    { kind: 'para', text: 'Figure 1 draws this line against the flat planned-investment line $I = 150$. The picture is deliberately spare: one rising schedule, one horizontal line, one crossing. The crossing solves $-120 + 0.25Y = 150$, so $0.25Y = 270$ and $Y^* = 1080$ — the SAME economy that lessons 3.1 through 3.3 computed from the consumption side. That is the first exam-grade claim of this lesson: the saving-side and spending-side equilibria are the same equilibrium, and either line produces it. Verify the agreement in the numbers: at 1080, planned saving is $-120 + 0.25 \\times 1080 = 150$, exactly planned investment — the condition lesson 3.3’s thrift paradox presupposed and now proven as a computable fact.' },
    { kind: 'figure', caption: 'Figure 1 · The saving side of the cross: S = −120 + 0.25Y rises to meet the flat I = 150 line at E = (1080, 150); the bands mark the 20-short gap at 1000 and the 30-over gap at 1200.', svg: macro3DFig1() },
    { kind: 'callout', tone: 'definition', title: 'The saving-side equilibrium condition', text: 'In a two-sector economy, equilibrium income is the UNIQUE Y at which planned saving equals planned investment: $S(Y) = I$. For world W: $-120 + 0.25Y = 150$ gives $Y^* = 1080$. The condition is equivalent to the spending-side condition $C + I = Y$ — subtract C from both sides and it IS the saving-side condition. The equivalence is worth proving once in words: income not spent on consumption is, by definition, saved; output not sold to consumers is, by definition, invested (including inventory change); so saying “output equals spending” and saying “the leak equals the injection” are the same sentence with the C books cancelled from both pages.' },
    { kind: 'heading', text: 'The Equilibrium Condition S = I' },
    { kind: 'para', text: 'Why should saving-investment agreement BE the equilibrium, rather than a coincidence at one point? Because away from the crossing, the two plans contradict each other in a way firms can observe. Take any income below 1080 — say 1000. Planned saving there is $-120 + 0.25 \\times 1000 = 130$: households plan to divert 130 from spending. Firms still plan to inject 150. The leak runs 20 SHORT of the injection — spending runs 20 AHEAD of output. Firms see it in their stocks: orders exceed production, inventories FALL by 20 (unplanned decumulation), and the drain is the order to produce more. Income expands. Now take 1200: planned saving is 180, the leak runs 30 AHEAD of the injection, spending falls 30 short of output, inventories pile up 30 (unplanned accumulation), and production is cut. Income contracts. Every point off the crossing carries a gap, and every gap pushes toward the crossing.' },
    { kind: 'table', caption: 'The two-gap census on world W (I = 150 planned throughout)', head: ['Income Y', 'Planned S', 'Planned I', 'The gap', 'Unplanned inventory change', 'Output tends'], rows: [
      ['1000', '130', '150', 'S short by 20', 'falls 20 (decumulation)', 'to expand'],
      ['1080', '150', '150', 'zero', 'none — stocks steady', 'to hold (equilibrium)'],
      ['1200', '180', '150', 'S over by 30', 'rises 30 (accumulation)', 'to contract'],
    ] },
    { kind: 'figure', caption: 'Figure 2 · The two-gap census: at Y = 1000 the leak runs 20 short (inventories fall, output expands); at Y = 1080 the plans agree; at Y = 1200 the leak runs 30 over (inventories rise, output contracts).', svg: macro3DFig2() },
    { kind: 'para', text: 'One caution about reading Figure 1 before the census: the diagram’s vertical axis now measures saving and investment directly — it is NOT the 45° cross of lessons 3.1 through 3.3, and the habit of reading equilibrium off the 45° line must be suspended for this figure. The 45° construction needs expenditure against income; the saving-side construction plots the leak itself, and the horizontal I line replaces the 45° line as the reference. The two diagrams are computationally equivalent (same Y* = 1080) but geometrically different animals, and the exam penalty for mixing their axes — plotting S against the 45° line, or reading a “gap” off the cross — is the whole question. The clean rule: wherever the question hands you C, draw the cross; wherever it hands you S, draw the schedules-and-line picture of this lesson. The figures below keep the two languages strictly apart.' },
    { kind: 'para', text: 'Read the census as a mechanism, not a table. The gap at any income equals planned-I minus planned-S (positive when saving falls short): $150 - (-120 + 0.25Y) = 270 - 0.25Y$ — a line that is +20 at income 1000, zero at 1080, and −30 at 1200. The gap line crosses zero exactly once, at the equilibrium, and its SIGN at every other income is the direction of the inventory signal. This is the saving-side mirror of lesson 3.2’s excess-demand wedge: the wedge was the spending gap at the old equilibrium; the census is the saving gap at EVERY income. Same machine, different gauge — and the gauge is the one IES paper 1 prefers, because leakage-injection arithmetic generalizes cleanly to the three- and four-sector models the paper tests.' },
    { kind: 'para', text: 'The gap line deserves its own sentence in your notebook because it converts the census into a formula. Define $g(Y) = I - S(Y)$ — injection minus leak — and on world W that is $g(Y) = 150 + 120 - 0.25Y = 270 - 0.25Y$: a line with the saving schedule’s slope and the opposite sign convention, crossing zero at exactly the equilibrium. Its values are the census’s answers before any table is built: $g(800) = 70$ (strong expansion pressure), $g(1000) = 20$, $g(1080) = 0$, $g(1200) = -30$ (contraction pressure). One substitution answers any “what happens at income X” question — compute g, read its sign, name the inventory change. The formula also makes the equilibrium’s UNIQUENESS visible: g is a straight line with negative slope, so it crosses zero exactly once — there is exactly one income where the plans agree, which is why “the equilibrium” (singular) is honest grammar.' },
    { kind: 'callout', tone: 'warn', title: 'The gap sign convention', text: 'Examiners flip the subtraction. Define the gap as I − S (injection minus leak) and at Y = 1000 it reads +20 with saving SHORT; define it as S − I and the same point reads −20. Before answering any gap question, write your convention in one line (“gap = planned I − planned S; positive means expansion pressure”) and carry it consistently — most lost marks on this topic are sign-flip marks, not concept marks.' },
    { kind: 'heading', text: 'Unplanned Investment Closes Every Gap' },
    { kind: 'para', text: 'Now the distinction that makes the census legally airtight: planned versus realized. The accounting identity of national income says realized (ex-post) saving EQUALS realized (ex-post) investment ALWAYS — not at equilibrium, always. How can that survive the census, which shows planned saving of 130 against planned investment of 150 at income 1000? Because investment has a component nobody planned: the 20 of unintended inventory change. When households divert 130 but firms inject 150, the unsold 20 sits on shelves — and inventory change counts as investment in the accounts. Realized investment is $150 - 20 = 130$, and realized saving is 130: the identity holds. At 1200 the pile-up works the other way: realized investment is $150 + 30 = 180$, realized saving 180 — the identity holds again. Unplanned inventory investment is the accounting plug that closes EVERY gap.' },
    { kind: 'derivation', title: 'The ex-post identity and the ex-ante condition', statement: 'Realized saving equals realized investment always; PLANNED saving equals PLANNED investment only at equilibrium. The unplanned inventory term is the bridge.', steps: [
      { label: 'Split realized investment', formula: 'I_{\\text{realized}} = I_{\\text{planned}} + I_{\\text{unplanned}}', explanation: 'unplanned investment is the unintended inventory change.' },
      { label: 'The accounting identity', formula: 'S_{\\text{realized}} \\equiv I_{\\text{realized}}', explanation: 'always, by definition of the national accounts — income not consumed is saved, output not consumed is invested.' },
      { label: 'Off equilibrium', formula: 'I_{\\text{unplanned}} = I_{\\text{planned}} - S_{\\text{planned}} \\neq 0', explanation: 'at Y = 1000: 150 − 130 = +20 of unplanned decumulation; at Y = 1200: 150 − 180 = −30 of accumulation.' },
      { label: 'At equilibrium', formula: 'S_{\\text{planned}} = I_{\\text{planned}} \\;\\Rightarrow\\; I_{\\text{unplanned}} = 0', explanation: 'the behavioral condition: no firm experiences an unplanned stock change, so no one has a reason to change output.' },
    ], result: 'The identity is ALWAYS true because unplanned investment absorbs every discrepancy; equilibrium is precisely the income where the plug is ZERO.' },
    { kind: 'para', text: 'The identity-versus-condition pair is the most misread distinction in the whole chapter, so drill it in one breath: realized S equals realized I ALWAYS — it is accounting, true at every income, vacuous as a theory of equilibrium; planned S equals planned I ONLY at equilibrium — it is behavior, false off 1080, and it is the actual equilibrium condition. A CBSE question that asks “is S = I always true?” wants the identity with the unplanned-inventory explanation; a question that asks “when is S = I the equilibrium condition?” wants the planned version. Candidates who blur them produce the classic wrong sentence — “S always equals I, so every income is an equilibrium” — which the census at 1000 and 1200 refutes in one line each.' },
    { kind: 'para', text: 'The stocks-versus-flows vocabulary underneath the whole discussion is worth thirty seconds of care, because it is where the unplanned term lives. Saving and investment are FLOWS — rates per period, crore per year, measured as the loop’s circulation. Inventories are STOCKS — a level at a moment, the water in the reservoir. The unplanned inventory CHANGE (a flow: −20 per period at income 1000) is what the accounts book as investment, while the inventory LEVEL is what firms watch. When the census says “inventories fall 20”, it means the stock shrinks by 20 over the period — and firms respond to the LEVEL’s deviation from the level they WANT, not to the flow directly. That is why the adjustment takes a full period per round: production decisions respond to stock outcomes with a lag, the lag that lesson 3.2’s “period” silently priced. The exam needs none of this depth — but the depth explains why the census is stated per period, and why “inventories fall” and “output expands” are consecutive sentences rather than simultaneous ones.' },
    { kind: 'figure', caption: 'Figure 3 · The injection shift: I rises 150 → 190 and the crossing slides along the saving schedule to 1240 — ΔY = 160 = 4 × 40, the multiplier read without the consumption schedule.', svg: macro3DFig3() },
    { kind: 'example', title: 'The shift read from the saving side, in four lines', steps: [
      'Split: new investment is 190; equilibrium demands $-120 + 0.25Y = 190$.',
      'Now, $0.25Y = 310$ gives $Y_1 = 1240$.',
      'So, the income change is $1240 - 1080 = 160$.',
      'Check the multiplier: $\\Delta Y = k \\times \\Delta I = 4 \\times 40 = 160$ — the saving-side read reproduces lesson 3.2 exactly.',
      '∴ One linear equation replaced the whole consumption-cross machinery, and agreed with it to the rupee.',
    ], answer: 'Y: 1080 → 1240; ΔY = 160 = 4 × 40' },
    { kind: 'example', title: 'One census, two routes: what happens at Y = 900', steps: [
      'Split: route one — the schedules. $S(900) = -120 + 0.25 \\times 900 = 105$ against planned I = 150.',
      'Now, the gap: $150 - 105 = 45$ — the leak runs 45 short.',
      'So, route two — the gap line: $g(900) = 270 - 0.25 \\times 900 = 45$ — same answer, one substitution.',
      'Check the direction: positive g means spending ahead of output, inventories fall 45, output expands toward 1080.',
      '∴ Both routes agree, and the census at 900 predicts the same expansion pressure the multiplier rounds of lesson 3.2 would trace.',
    ], answer: 'At Y = 900: S = 105, gap 45 short, inventories fall 45, output expands' },
    { kind: 'heading', text: 'A Shift Read from the Saving Side' },
    { kind: 'para', text: 'The shift experiment doubles as the multiplier re-derivation. Raise planned investment from 150 to 190: the flat line lifts 40, the crossing slides ALONG the saving schedule (which never moved — thrift is not involved) from 1080 to wherever saving equals 190: $-120 + 0.25Y = 190$ gives $Y_1 = 1240$. The income change is 160 = 4 × 40 — the multiplier, recovered without once writing $C$. The geometric picture in Figure 3 is worth a second look for what it shows about the ADJUSTMENT: as investment rises 40 above saving at the old income, inventories drain 40, output expands, income rises, and saving RISES ALONG THE SCHEDULE (0.25 per rupee of income) until it catches the new injection at 1240. The leak chases the injection up its own line — that sentence is the adjustment mechanism in saving-side language, and it is why bigger leaks (steeper S) shorten the chase: at MPS 0.4 (V4’s world), each rupee of new income plugs 0.4 of the gap and the chase ends sooner, k = 2.5.' },
    { kind: 'para', text: 'The census generalizes beyond the crossing in a way the exam boards reward. In the two-sector loop, saving is the ONLY leakage and investment the ONLY injection, so equilibrium ⟺ leakage = injection is the whole story. Add a government: taxes become a second leak, government spending a second injection, and the condition grows to $S + T = I + G$. Open the economy: imports leak, exports inject, and the condition becomes $S + T + M = I + G + X$. The full ledger is chapter 5’s territory, but the SHAPE — equilibrium where total leaks equal total injections — is this lesson’s, and the CBSE question “what happens to equilibrium income if exports rise?” is answered by exactly this census: injection up, gap opens with spending ahead of output, inventories drain, income expands until the leaks (now larger, on the higher income) re-balance the injections.' },
    { kind: 'callout', tone: 'insight', title: 'Why the S-line slope prices the adjustment', text: 'The chase ends when the leak catches the injection, and the leak grows $MPS$ per rupee of new income. An MPS of 0.25 needs 4 rupees of new income to plug a 1-rupee gap (k = 4); an MPS of 0.4 needs only 2.5 (k = 2.5); an MPS of 0.1 needs 10 (k = 10). The saving line’s slope IS the multiplier’s denominator — the same 1/MPS from three different viewpoints: the rounds’ leak, the schedule’s slope, the chase’s speed.' },
    { kind: 'figure', caption: 'Figure 4 · The two-sector circular flow: spending and incomes circulate, S leaks out into the financial circuit, I injects back — equilibrium is the flow size where leak = injection.', svg: macro3DFig4() },
    { kind: 'para', text: 'One classical question deserves its honest paragraph, because a curious reader should ask it here: if saving flows into a financial circuit, why does it not return as investment automatically — why does the census need income to adjust at all? The classical answer runs through the interest rate: the extra saving supplies loanable funds, the rate falls, and investment rises along its schedule until the leak is absorbed — the adjustment happens on the INJECTION side. The Keynesian answer, which this chapter’s model takes, is that in the short run the rate moves slowly, investment plans are governed by profit expectations, and the fast adjustor is OUTPUT: firms cannot wait for the loan market to clear when stocks are draining today. Which mechanism wins is an empirical question the two-sector model cannot settle — it simply fixes I and lets income do the work. The boundary is the same one lesson 3.3 named from the thrift side, and lesson 3.5 will name it again from the policy side; chapter 4’s IS-LM machinery is where both adjustors finally move together.' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'A note on how the boards phrase this lesson’s questions, because the wording varies more than the arithmetic. CBSE class 12 prints the saving function and asks for “equilibrium income” — the expected method is S = I, though a candidate who converts S back to C and uses the cross earns the same marks with more ink. CUET prefers the census as multiple choice: a named income, five gap descriptions, one correct inventory direction. UGC-NET unit 2 frames the identity-versus-condition pair as an assertion-reason item — assertion “S = I at all incomes”, reason “unplanned inventory investment adjusts”, and the correct verdict (assertion false, reason true) is exactly the distinction this lesson drilled. IES paper 1 wraps the census inside an open-economy numerical where the exports term is the injection to chase. Four boards, four costumes, one machine — and every costume is rehearsed in the exercises below.' },
    { kind: 'para', text: 'The saving-side register is CBSE’s favourite way to set equilibrium questions, because it compresses the whole theory into one line: “if saving function is S = −120 + 0.25Y and investment is 150, find equilibrium income and the saving at equilibrium.” The full-mark answer is three sentences: solve S = I for Y (1080); state saving at equilibrium equals investment (150); and add the why — unplanned inventory changes push every other income toward this one. UGC-NET unit 2 adds the identity-versus-condition distinction and the leakage-injection generalization; IES paper 1 wraps the census inside the open-economy condition. CUET drills the numbers as multiple choice. The drill to overlearn: WRITE S, WRITE I, EQUATE, SOLVE — four words, one equation, and then the one-line inventory comment that converts a correct number into a complete answer.' },
    { kind: 'para', text: 'Time the moves, because S = I questions are the paper’s fastest marks when the path is clean. The sixty-second full answer: one line to write the two objects (S schedule, I level), one line to equate and solve, one line to state the equilibrium and its saving, one line for the inventory comment. The census variant adds two lines (compute S at the named income, sign the gap). The identity variant is pure prose — three sentences memorized from the derivation above. The common time traps to refuse: re-deriving the saving function from a schedule when the function is printed (read the intercept and slope off it); building a table of seven incomes when the question names ONE; and proving uniqueness when a straight line’s single crossing is assumed. Every saved minute here funds the gap-pair diagrams of lesson 3.5, which are the chapter’s heaviest drawings.' },
    { kind: 'para', text: 'The variant world V4 prices the slope in the other direction: $S = -60 + 0.2Y$ with $I = 90$ gives $Y^* = 750$ — verify: $-60 + 0.2 \\times 750 = 90$ exactly. At income 600, planned saving is 60, the leak runs 30 short of the injection, inventories fall 30, output expands toward 750. Raise investment to 110 and the crossing slides to $-60 + 0.2Y = 110$, so $Y_1 = 850$, with $\\Delta Y = 100 = k \\times \\Delta I$ and $k = 1/0.2 = 5$. V4 is a leakier world than W in multiplier terms (5 against 4 — the MPS 0.2 is SMALLER, so the chase is longer), which reverses the intuition the thrift lesson built: what matters is not the saving level but the leak RATE. Figure SF5 in the exercises draws V4’s crossing; the exercises run the full census on it.' },
    { kind: 'para', text: 'Set the two worlds side by side once, because the comparison is a favourite two-mark question. World W: S = −120 + 0.25Y, I = 150, equilibrium 1080, k = 4. Variant V4: S = −60 + 0.2Y, I = 90, equilibrium 750, k = 5. The pairs worth noticing: V4’s intercept is smaller (−60 against −120) AND its investment is smaller (90 against 150), so its equilibrium sits lower on both counts — the numerator a + I is 150 against W’s 270. But V4’s multiplier is BIGGER (5 against 4) because its MPS is SMALLER (0.2 against 0.25): the same-sized injection travels further in the leakier-in-reverse world. The lesson the pairing teaches, for the third time in this chapter: the LEVEL of the equilibrium is set by the numerator (a + I) over the leak, while the RESPONSE of the equilibrium is set by the leak alone. Any question mixing a level comparison with a response comparison is testing whether you keep those two registers apart.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Four question shapes cover the S = I register: (1) solve $S(Y) = I$ for equilibrium income (one linear equation); (2) the gap census at a named off-equilibrium income (compute planned S, compare with I, name the inventory change and the direction); (3) the identity-versus-condition distinction (realized always, planned at equilibrium — with the unplanned-inventory bridge); (4) the shift read (new I, new crossing, ΔY = k × ΔI from the slope). The distractor to refuse: “S = I at every income” (confuses the identity with the condition) and “inventories change at equilibrium” (they cannot — that is what equilibrium MEANS here).' },
    { kind: 'list', marker: 'roman', items: [
      'Write the two lines: the saving schedule $S = -a + (1-b)Y$ and the flat planned-investment line I.',
      'Equate and solve: $S(Y) = I$ gives the equilibrium income in one linear step.',
      'Census any other income: planned S against planned I, the gap signed, the unplanned inventory change named, the output direction stated.',
      'Separate the books: realized S ≡ realized I always (unplanned investment closes the gap); planned S = planned I only at equilibrium.',
      'Read shifts along the schedule: ΔI lifts the injection line, the crossing slides, $\\Delta Y = \\Delta I / MPS$ — the multiplier from the slope.',
    ] },
    { kind: 'formula', name: 'The saving function (from the ledger)', latex: 'S = Y - C = -a + (1-b)\\,Y', note: 'world W: S = −120 + 0.25Y — intercept −a, slope MPS' },
    { kind: 'formula', name: 'The saving-side equilibrium', latex: 'S(Y) = I \\;\\Longleftrightarrow\\; -a + (1-b)\\,Y = I \\;\\Longleftrightarrow\\; Y^{*} = \\frac{a + I}{1-b}', note: 'world W: Y* = 270/0.25 = 1080 — the spending-side answer, re-derived' },
    { kind: 'formula', name: 'The identity and the condition', latex: 'S_{\\text{realized}} \\equiv I_{\\text{realized}} \\;\\text{(always)}; \\quad S_{\\text{planned}} = I_{\\text{planned}} \\;\\text{(equilibrium only)}', note: 'the unplanned inventory term bridges them: I_unplanned = I_planned − S_planned' },
    { kind: 'para', text: 'A closing habit ties the four lessons so far into one machine. Lesson 3.1 built the ledger (C, S, the propensities); lesson 3.2 amplified injections through it; lesson 3.3 ran it backwards on thrift; and this lesson re-derived its equilibrium from the leak alone — S = I, one equation. The remaining piece is the level the whole machine floats on: what happens when equilibrium income lands BELOW the economy’s capacity, leaving workers idle even though every plan in the model is perfectly consistent. That is lesson 3.5’s question, and the answer — the deflationary and inflationary gap pair — is the most-examined diagram in the short-run macro register. The saving-side census you just learned supplies its adjustment mechanism; the multiplier supplies its arithmetic; the gap pair supplies its vocabulary.' },
    { kind: 'para', text: 'And a boundary sentence to close the lesson’s books, because the S = I condition is powerful precisely where it is silent. The condition says NOTHING about how much employment the equilibrium income supports: 1080 is where plans agree, and if the economy could produce 1200 at full employment, the 120 of shortfall is simply unemployed labour and idle machines — consistent, stable, and wasteful. Nothing in the saving-investment machinery objects. That silence is the Keynesian revolution in one sentence: the market’s balances can hold at the WRONG level, and the gap pair of lesson 3.5 gives the wrongness its two names. It is also why the identity-versus-condition distinction matters beyond exams: the condition guarantees consistency, never full employment — a sentence UGC-NET has asked in exactly that form.' },
    { kind: 'para', text: 'A last working note ties the S = I read to the multiplier rounds of lesson 3.2, because the two descriptions of the adjustment are worth seeing as one. When investment rises 40 above saving at 1080, the spending story says: 40 of new demand launches rounds of 40, 30, 22.5, … summing to 160. The saving story says: the gap g = 40 at the old income closes as income rises, because each new rupee of income raises saving 0.25 — so the gap shrinks 0.25 per rupee and income must rise 40/0.25 = 160 for the gap to reach zero. Same journey, two ledgers: the rounds are the spending side watching demand propagate; the shrinking gap is the saving side watching the leak catch up. Exam questions may ask for either ledger; the answers share every number. When the next lesson asks how far income must move to close a gap measured at full employment, the saving-side answer — gap divided by the leak rate — will be the same 1/MPS doing the dividing.' },
    { kind: 'terms', items: [
      { term: 'Saving function', def: 'Income minus consumption: $S = -a + (1-b)Y$. World W: S = −120 + 0.25Y — intercept minus autonomous consumption, slope the MPS.' },
      { term: 'Planned (ex-ante) investment', def: 'The investment firms INTEND: 150 on world W, autonomous of income and of the interest rate. The flat line the saving schedule is measured against.' },
      { term: 'Unplanned (unintended) inventory investment', def: 'The accidental stock change when plans disagree: at Y = 1000 inventories fall 20; at 1200 they rise 30. The accounting plug that makes realized S ≡ realized I always true.' },
      { term: 'Ex-post identity', def: 'Realized saving equals realized investment at EVERY income — accounting, always true, and by itself no theory of equilibrium.' },
      { term: 'Ex-ante condition', def: 'Planned saving equals planned investment ONLY at equilibrium (Y = 1080 on world W) — the behavioral condition that defines it.' },
      { term: 'Leakage-injection balance', def: 'Equilibrium as a flow condition: everything withdrawn from the spending stream (S in the two-sector loop) must be injected back (I). Generalizes to S + T + M = I + G + X once government and trade enter.' },
      { term: 'The gap (signed)', def: 'Planned I minus planned S at any income: +20 at Y = 1000 (expansion pressure), 0 at 1080, −30 at 1200 (contraction pressure). Declare the sign convention before computing.' },
      { term: 'Chase along the schedule', def: 'The adjustment picture: an injection above the leak drains inventories, income rises, and saving rises ALONG its schedule until it catches the injection — MPS per rupee is the chase speed, and 1/MPS is the multiplier.' },
    ] },


    { kind: 'quiz', title: 'Self-check — S and I balance', items: [
      { q: 'On world W (S = −120 + 0.25Y, I = 150 planned), the equilibrium income is:', options: ['900', '1080', '1200', '1240', '1500'], answer: 1, explain: 'Solve −120 + 0.25Y = 150: 0.25Y = 270, so Y* = 1080, which is option B at index 1 as pinned. Option A would need a + I of 225; option C is an off-equilibrium income where S = 180 exceeds I; option D is the I = 190 crossing from the shift section; option E has no line support. Cross-check: at 1080, S = −120 + 270 = 150 = I exactly.' },
      { q: 'At income 1200 on world W, planned saving is:', options: ['130', '150', '180', '190', '210'], answer: 2, explain: 'S(1200) = −120 + 0.25 × 1200 = −120 + 300 = 180, which is option C at index 2 as pinned. Option A is planned saving at 1000; option B is the equilibrium saving; option D quotes the shifted injection line of the next section; option E has no schedule support. The follow-up the exam wants: 180 exceeds planned I of 150 by 30, so inventories ACCUMULATE 30 and output contracts.' },
      { q: 'At income 1000 on world W, the unplanned inventory change is:', options: ['rises 20', 'falls 20', 'rises 30', 'falls 30', 'no change'], answer: 1, explain: 'Planned saving is 130 against planned investment of 150: the leak runs 20 SHORT, spending runs 20 ahead of output, so firms meet the excess from stocks — inventories FALL 20, which is option B at index 1 as pinned. Option A reverses the direction; options C and D belong to income 1200 (where saving runs 30 over and stocks RISE); option E holds only at 1080. The expansion pressure at 1000 points income up toward 1080.' },
      { q: 'When planned investment rises from 150 to 190, the new equilibrium income on world W is:', options: ['1080', '1160', '1240', '1320', '1400'], answer: 2, explain: 'Solve −120 + 0.25Y = 190: 0.25Y = 310, so Y₁ = 1240, which is option C at index 2 as pinned. Option A is the old crossing; option B is the naive old-plus-injection (1080 + 40 + 40); option D is lesson 3.2’s shifted equilibrium; option E has no line support. The multiplier read agrees: ΔY = (1/0.25) × 40 = 160, and 1080 + 160 = 1240.' },
      { q: 'Which statement about saving and investment is TRUE at every income (not just equilibrium)?', options: ['planned S exceeds planned I', 'planned S falls short of planned I', 'planned S equals planned I', 'realized S and realized I diverge by the multiplier', 'realized S equals realized I, through unplanned inventory investment'], answer: 4, explain: 'The ACCOUNTING identity holds always: realized saving ≡ realized investment, with unplanned inventory investment absorbing every planned discrepancy — option E at index 4 as pinned. Options A and B describe particular off-equilibrium incomes, not a law; option C is the equilibrium-only behavioral condition; option D inverts the bridge (the divergence between PLANNED magnitudes is closed by unplanned investment, not multiplied). The sentence to memorize: realized always, planned at equilibrium, unplanned inventory in between.' },
    ] },
    { kind: 'exercises', title: 'Exercises — S and I balance', sets: [
      { level: 'L1', questions: [
        { q: 'Derive the saving function of world W from its consumption function C = 120 + 0.75Y, and state the slope’s meaning.', answer: 'S = −120 + 0.25Y; slope = MPS', solution: [
          'Split: $S = Y - C = Y - (120 + 0.75Y)$.',
          'Now, $S = -120 + 0.25Y$.',
          'So, the intercept is minus the autonomous consumption and the slope 0.25 is the MPS.',
          'Hence the saving line is the consumption ledger flipped — same parameters, complementary roles.',
        ] },
        { q: 'Find the equilibrium income of variant world V4 (S = −60 + 0.2Y, I = 90).', answer: 'Y* = 750', solution: [
          'Split: equate $-60 + 0.2Y = 90$.',
          'Now, $0.2Y = 150$ gives $Y^* = 750$.',
          'So, the crossing sits at 750.',
          'Check: $-60 + 0.2 \\times 750 = 90 = I$ — the balance holds.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify on world W that S = I holds at Y = 1080 and fails at Y = 1000.', answer: 'S = 150 = I at 1080; S = 130 ≠ 150 at 1000', solution: [
          'Split: compute planned saving at both incomes from $S = -120 + 0.25Y$.',
          'Now, $S(1080) = -120 + 270 = 150 = I$ — the balance holds.',
          'So, $S(1000) = -120 + 250 = 130$, which is 20 short of I.',
          'Hence 1080 is the equilibrium and 1000 carries an expansion pressure of 20.',
        ] },
        { q: 'At income 800 on world W, compute planned saving, the gap, and the inventory change.', answer: 'S = 80; gap 70 short; inventories fall 70', solution: [
          'Split: $S(800) = -120 + 0.25 \\times 800 = 80$.',
          'Now, planned I = 150, so the leak is 70 short.',
          'So, spending runs 70 ahead of output: inventories FALL 70.',
          'Hence strong expansion pressure — 800 sits far below the 1080 crossing, and the gap line $270 - 0.25Y$ confirms +70 there.',
        ] },
        { q: 'Write V4’s saving function if its consumption function is C = 60 + 0.8Y, and state its MPS and multiplier.', answer: 'S = −60 + 0.2Y; MPS 0.2; k = 5', solution: [
          'Split: $S = Y - C = Y - (60 + 0.8Y)$.',
          'Now, $S = -60 + 0.2Y$ — the slope is the MPS 0.2.',
          'So, the multiplier is $1/0.2 = 5$.',
          'Hence V4 is a leakier world than W in multiplier terms (5 against 4) because its MPS is smaller.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the full census at Y = 1000 on world W: planned S, the gap, the unplanned inventory change, and the output direction.', answer: 'S = 130; 20 short; inventories fall 20; output expands', solution: [
          'Split: $S(1000) = -120 + 250 = 130$ against planned I = 150.',
          'Now, the gap is $150 - 130 = 20$ — the leak runs short.',
          'So, the extra 20 of spending is met from stocks: inventories fall 20 (unplanned decumulation).',
          'Hence output expands toward 1080 — the drain is the production signal.',
        ], figures: [{ caption: 'The inventory read at Y = 1000: planned saving 130 against planned investment 150 — the 20 shortfall drains stocks.', svg: macro3DSF1() }] },
        { q: 'Run the census at Y = 1200 on world W and state the direction of the adjustment.', answer: 'S = 180; 30 over; inventories rise 30; output contracts', solution: [
          'Split: $S(1200) = -120 + 300 = 180$ against planned I = 150.',
          'Now, planned saving EXCEEDS the injection by 30.',
          'So, spending falls 30 short of output: unsold stock piles up 30 (unplanned accumulation).',
          'Hence output contracts toward 1080 — the pile-up is the cut-production signal.',
        ], figures: [{ caption: 'The two-gap bars: 20 short at 1000, 30 over at 1200 — both resolve toward the 1080 crossing.', svg: macro3DSF3() }] },
        { q: 'On world W, planned investment rises to 190. Find the new equilibrium from the saving side.', answer: 'Y₁ = 1240', solution: [
          'Split: the saving side equates $-120 + 0.25Y = 190$.',
          'Now, $0.25Y = 310$ gives $Y_1 = 1240$.',
          'So, the crossing slid 160 up the schedule.',
          'Check the multiplier: $4 \\times 40 = 160$ — the saving-side read agrees with lesson 3.2.',
        ], figures: [{ caption: 'The new crossing: I = 190 meets the unmoved saving schedule at income 1240.', svg: macro3DSF2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Recover the multiplier from the I = 190 shift on world W and state the role of the S-line slope.', answer: 'k = 160/40 = 4 = 1/MPS', solution: [
          'Split: the shift was ΔI = 40 and the income move was 1240 − 1080 = 160.',
          'Now, $k = 160/40 = 4$.',
          'So, k equals 1/MPS = 1/0.25 — the S-line slope’s reciprocal.',
          'Hence the saving side prices the chase: each rupee of new income plugs 0.25 of the gap, and four rupees close one rupee of shift.',
        ] },
        { q: 'In V4, run the census at Y = 600 (I = 90 planned).', answer: 'S = 60; 30 short; inventories fall 30; output expands', solution: [
          'Split: $S(600) = -60 + 0.2 \\times 600 = 60$.',
          'Now, the gap is $90 - 60 = 30$ — the leak runs short.',
          'So, inventories fall 30 and output expands.',
          'Check the direction: 600 sits below the 750 crossing — expansion pressure toward it.',
        ] },
        { q: 'In V4, planned investment rises from 90 to 110. Find the new equilibrium income.', answer: 'Y₁ = 850', solution: [
          'Split: equate $-60 + 0.2Y = 110$.',
          'Now, $0.2Y = 170$ gives $Y_1 = 850$.',
          'So, the income change is $850 - 750 = 100$.',
          'Check: $k = 1/0.2 = 5$ and $5 \\times 20 = 100$ — the multiplier agrees.',
          'Hence V4’s chase is longer than W’s (100 for a 20 shift against 160 for a 40 shift, in k terms 5 against 4).',
        ], figures: [{ caption: 'The V4 crossing: S = −60 + 0.2Y meets I = 110 at income 850 after the 20-unit investment rise.', svg: macro3DSF5() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why unplanned inventory investment makes realized S = realized I true at EVERY income, using the Y = 1000 case as the witness.', answer: 'Unplanned investment (−20 there) closes the planned gap', solution: [
          'Split: at 1000, planned S is 130 and planned I is 150 — a 20 discrepancy.',
          'Now, the discrepancy materializes as stocks: households buy 20 more than firms produced to plan, so inventories fall 20.',
          'So, realized investment = planned 150 − 20 of unplanned decumulation = 130 = realized saving.',
          'Hence the identity holds at every income because the unplanned term absorbs exactly the planned gap — and equilibrium is where that term is zero.',
        ], figures: [{ caption: 'The circular flow chip: at equilibrium the leak and the injection both run 150 and the loop holds.', svg: macro3DSF4() }] },
        { q: 'State the leakage-injection condition for a THREE-sector economy (government adds T and G) and for an open economy (trade adds M and X), and explain what equilibrium income does when exports rise.', answer: 'S + T = I + G; S + T + M = I + G + X; income rises', solution: [
          'Split: each new sector adds one leak and one injection to the census.',
          'Now, government: taxes leak, G injects — equilibrium at $S + T = I + G$.',
          'So, open the economy: imports leak, exports inject — equilibrium at $S + T + M = I + G + X$.',
          'A rise in X opens an injection surplus: spending outruns output, inventories drain, income expands until the leaks (S, T, M all rise with income) re-balance.',
          'Hence the two-sector census is the kernel of every bigger model — the condition grows, the mechanism does not.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the ex-post identity from the definitions, then exhibit all three terms at Y = 1000 and Y = 1200 on world W.', answer: 'S ≡ I always; unplanned I is −20 and +30 respectively', solution: [
          'Split: by definition, income not consumed is saved AND output not consumed (C) is invested: $Y = C + S = C + I_{realized}$.',
          'Now, subtract: $S_{realized} \\equiv I_{realized}$ at every income — accounting, not behavior.',
          'So, decompose: $I_{realized} = I_{planned} + I_{unplanned}$ where $I_{unplanned} = I_{planned} - S_{planned}$.',
          'Check at 1000: unplanned $= 150 - 130 = -20$; realized I $= 130$ = realized S. At 1200: unplanned $= 150 - 180 = +30$; realized I $= 180$ = realized S.',
          'Hence the identity survives both censuses, and planned S = planned I precisely when the unplanned term — the only free variable — is zero.',
        ], figures: [{ caption: 'The identity strip: realized saving equals realized investment at 1000, 1080 and 1200 alike — unplanned investment bridges every planned gap.', svg: macro3DSF6() }] },
        { q: 'A question bank claims: “since S = I always, every income is an equilibrium.” Refute it with the census and state the correct distinction in one sentence.', answer: 'S = I holds EX-POST always; equilibrium is the ex-ante S = I income', solution: [
          'Split: the claim conflates the accounting identity with the behavioral condition.',
          'Now, at 1000 planned saving runs 20 short — spending outruns output and income EXPANDS: not an equilibrium.',
          'So, at 1200 planned saving runs 30 over — income CONTRACTS: not an equilibrium.',
          'The identity survives both cases only because unplanned investment (−20, +30) absorbs the gaps.',
          'Hence the correct sentence: realized S ≡ realized I always (accounting), while planned S = planned I only at the unique income where unplanned inventory change is zero — 1080 on world W.',
        ] },
      ] },
    ] },
  ],
}

export {}

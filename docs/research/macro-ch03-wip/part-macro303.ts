import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro303.ts — part file for MACROECONOMICS lesson 3.3
 * "The Thrift Paradox" (EXAM-GAP LANE RUN 34, seat 34-c;
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder — the swarm
 * launches returned empty, the run-5/13/33 precedent).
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
 * V3's world. Palette = macro3C (vivid warm table only); helpers
 * prefixed macro3C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3C = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3CFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3C SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3C = (v: number): number => Math.round(v * 10) / 10

const macro3CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3C(w)} ${r3C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3CFONT}">${body}</svg>`

const macro3CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3C(x)}" y="${r3C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(x2)}" y2="${r3C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3CDot = (x: number, y: number, color: string = macro3C.ink, r = 3.4): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${color}"/>`

const macro3CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3C.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3C(x2)},${r3C(y2)} ${r3C(hx + px)},${r3C(hy + py)} ${r3C(hx - px)},${r3C(hy - py)}`
  return `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(hx)}" y2="${r3C(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3CPill = (x: number, y: number, label: string, color: string = macro3C.teal, size = 10, fill: string = macro3C.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3C(x)}" y="${r3C(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3C(x + w / 2)}" y="${r3C(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3CBadge = (cx: number, cy: number, digit: string, color: string = macro3C.mid): string =>
  `<circle cx="${r3C(cx)}" cy="${r3C(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3C(cx)}" y="${r3C(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`


/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the downward consumption shift: C₀ (a = 120) to C₁ (a = 90)    */
const macro3CFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3CRect(8, 8, 664, 384, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the thrift shift — consumption falls 30 at every income', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 350, macro3C.ink, 2))
  p.push(macro3CLine(70, 350, 630, 350, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(0), 630, Yv(1440), macro3C.tealInk, 1.8, '8 5'))
  p.push(macro3CTxt(96, Yv(50) - 10, '45° line', 11, macro3C.tealInk, 'start', '700'))
  p.push(macro3CLine(70, Yv(120), 630, Yv(120 + 0.75 * 1440), macro3C.mid, 2.6))
  p.push(macro3CLine(70, Yv(90), 630, Yv(90 + 0.75 * 1440), macro3C.accent, 2.6))
  p.push(macro3CTxt(130, Yv(120) + 18, 'C₀ (a = 120)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(110, 300, 'C₁ (a = 90)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CDot(X(1080), Yv(1080), macro3C.ink, 4))
  p.push(macro3CBadge(X(1080) - 4, Yv(1080) + 24, '1', macro3C.accent))
  p.push(macro3CTxt(X(1080) - 40, Yv(1080) + 42, 'E at (1080, 1080)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CBadge(X(960) - 22, Yv(960) + 16, '2', macro3C.accent))
  p.push(macro3CDot(X(960), Yv(960), macro3C.accent, 4))
  p.push(macro3CTxt(X(960) - 132, Yv(960) - 12, 'E″ at (960, 960)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CPill(400, 62, 'ΔY = −120 = 4 × (−30)', macro3C.conn, 11, macro3C.tintA))
  for (const y of [960, 1080]) p.push(macro3CTxt(X(y), 366, String(y), 10.5, macro3C.tealInk))
  p.push(macro3CTxt(64, 366, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 384, 'income Y (₹ crore)', 11.5, macro3C.ink, 'end', '700'))
  p.push(macro3CTxt(88, 54, 'consumption', 11.5, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 400, 'Thrift shift: the consumption line drops 30 from C0 with intercept 120 to C1 with intercept 90, and equilibrium moves from E at income 1080 to E double prime at 960', p.join(''))
}

/* F2 — the saving schedules shift UP 30; both crossings sit at 150     */
const macro3CFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3CRect(8, 8, 664, 384, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the saving schedules — S shifts up 30, but S = I at both crossings', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 320, macro3C.ink, 2))
  p.push(macro3CLine(70, 320, 630, 320, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(-120), X(1200), Yv(-120 + 0.25 * 1200), macro3C.mid, 2.4))
  p.push(macro3CLine(70, Yv(-90), X(1200), Yv(-90 + 0.25 * 1200), macro3C.accent, 2.4))
  p.push(macro3CLine(70, Yv(150), 600, Yv(150), macro3C.conn, 2.2))
  p.push(macro3CTxt(84, 276, 'S₀ (old: −120 + 0.25Y)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(84, 254, 'S₁ (new: −90 + 0.25Y)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(350, 49, 'I = 150', 11, macro3C.conn, 'middle', '700'))
  p.push(macro3CDot(X(1080), Yv(150), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(150), macro3C.accent, 4))
  p.push(macro3CPill(90, 60, 'both crossings save exactly 150 = I', macro3C.warn, 11, macro3C.tintA))
  p.push(macro3CTxt(X(480), 336, '480', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(X(800), 336, '800', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(X(960), 336, '960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CTxt(X(1080), 350, '1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(64, 336, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 372, 'income Y (₹ crore)', 11.5, macro3C.ink, 'end', '700'))
  p.push(macro3CTxt(88, 54, 'saving S', 11.5, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 400, 'Saving schedules: the thrift shift moves S up 30 at every income, and both the old and new schedules cross the flat investment line of 150, so equilibrium saving is unchanged', p.join(''))
}

/* F3 — the contraction bars: −30, −22.5, −16.875, −12.66, −9.49       */
const macro3CFig3 = (): string => {
  const p: string[] = []
  const rounds = [30, 22.5, 16.88, 12.66, 9.49]
  p.push(macro3CRect(8, 8, 664, 336, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the contraction rounds — each is 0.75 of the one before', 13, macro3C.ink, 'middle', '700'))
  const base = 120
  const scale = 2.2
  rounds.forEach((v, i) => {
    const x = 90 + i * 88
    const h = v * scale
    p.push(macro3CRect(x, base, 56, h, i === 0 ? macro3C.warn : macro3C.accent, macro3C.ink, 1.2, 4))
    p.push(macro3CTxt(x + 28, base + h + 14, `−${rounds[i]}`, 10.5, macro3C.ink, 'middle', '700'))
    p.push(macro3CTxt(x + 28, base - 10, `R${i + 1}`, 10.5, macro3C.tealInk, 'middle', '700'))
    if (i < rounds.length - 1) p.push(macro3CTxt(x + 72, base + 30, '×0.75', 10.5, macro3C.conn, 'middle', '700'))
  })
  p.push(macro3CLine(70, base, 630, base, macro3C.ink, 2))
  p.push(macro3CTxt(600, 106, 'income lost each round', 10.5, macro3C.tealInk, 'end', '700'))
  p.push(macro3CPill(210, 268, 'the rounds sum to −120 = 4 × (−30)', macro3C.warn, 11, macro3C.tintA))
  p.push(macro3CTxt(90, 236, 'the missing demand: round 1 removes 30 of spending, and every round after removes 0.75 of the last', 11, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 352, 'Contraction bars: income falls 30, then 22.5, 16.88, 12.66 and 9.49, each round 0.75 of the previous, the chain summing to a total fall of 120', p.join(''))
}

/* F4 — the APS pair: 0.1389 vs 0.15625 on a shared scale              */
const macro3CFig4 = (): string => {
  const p: string[] = []
  p.push(macro3CRect(8, 8, 664, 336, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the APS rises — same saving 150, smaller income', 13, macro3C.ink, 'middle', '700'))
  const base = 250
  const scale = 900
  p.push(macro3CRect(210, base - 0.1389 * scale, 100, 0.1389 * scale, macro3C.mid, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(260, base - 0.1389 * scale - 10, '0.1389', 11.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(260, base + 22, 'Y = 1080', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CRect(390, base - 0.15625 * scale, 100, 0.15625 * scale, macro3C.warn, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(440, base - 0.15625 * scale - 10, '0.15625', 11.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(440, base + 22, 'Y = 960', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CLine(70, base, 630, base, macro3C.ink, 2))
  p.push(macro3CBadge(340, base - 140, 'S', macro3C.conn))
  p.push(macro3CPill(200, 292, 'saving 150 in both — the average moves against the level', macro3C.conn, 11, macro3C.tintA))
  p.push(macro3CTxt(88, 60, 'APS = S/Y: income fell 120, saving did not move, so the ratio RISES', 11, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 352, 'APS columns: the average propensity to save rises from 0.1389 at income 1080 to 0.15625 at income 960 because the same saving of 150 sits on a smaller income', p.join(''))
}


/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the E → E″ collapse read on the cross zoom                    */
const macro3CSF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 60 + (Y - 850) * 1.0
  const Yv = (v: number): number => 280 - (v - 850) * 0.38
  p.push(macro3CRect(8, 8, 664, 312, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the collapse read on the cross: E → E″', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(X(850), Yv(850), X(1350), Yv(1350), macro3C.tealInk, 1.8, '8 5'))
  p.push(macro3CLine(X(850), Yv(907.5), X(1350), Yv(1282.5), macro3C.mid, 2.4))
  p.push(macro3CLine(X(850), Yv(877.5), X(1350), Yv(1252.5), macro3C.accent, 2.4))
  p.push(macro3CTxt(66, 296, '45°', 11, macro3C.tealInk, 'start', '700'))
  p.push(macro3CTxt(66, 240, 'C₀ + I', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(66, 222, 'C₁ + I', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CDot(X(1080), Yv(1080), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(960), macro3C.accent, 4))
  p.push(macro3CTxt(X(1080) + 8, Yv(1080) - 12, 'E', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(X(960) - 16, Yv(960) - 12, 'E″', 11, macro3C.accent, 'end', '700'))
  p.push(macro3CTxt(X(1080), 310, 'old crossing: income 1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(X(960), 288, 'new crossing: income 960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CLine(X(1080), Yv(1080), X(1080), 296, macro3C.ink, 1.4, '5 4'))
  p.push(macro3CLine(X(960), Yv(960), X(960), 296, macro3C.accent, 1.4, '5 4'))
  p.push(macro3CArrow(X(1080), 296, X(960), 296, macro3C.conn, 2))
  p.push(macro3CTxt((X(1080) + X(960)) / 2, 288, 'ΔY = −120', 11.5, macro3C.conn, 'middle', '700'))
  return macro3CSvg(680, 320, 'Zoom on the cross: the thrift shift moves the crossing from E at income 1080 to E double prime at 960, an income fall of 120', p.join(''))
}

/* SF2 — both S crossings at 150: the pinning read                     */
const macro3CSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3CRect(8, 8, 664, 320, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the pinning read: S = I at BOTH equilibria', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, 300, 630, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(-120), X(1200), Yv(180), macro3C.mid, 2.4))
  p.push(macro3CLine(70, Yv(-90), X(1200), Yv(210), macro3C.accent, 2.4))
  p.push(macro3CLine(70, Yv(150), 620, Yv(150), macro3C.conn, 2.2))
  p.push(macro3CTxt(150, 250, 'S₁ (new)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(80, 292, 'S₀ (old)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(150, 60, 'I = 150', 11, macro3C.conn, 'middle', '700'))
  p.push(macro3CDot(X(1080), Yv(150), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(150), macro3C.accent, 4))
  p.push(macro3CTxt(X(960), 316, '960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CTxt(X(1080), 316, '1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(64, 316, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 316, 'income', 11.5, macro3C.ink, 'end', '700'))
  return macro3CSvg(680, 328, 'Both saving schedules cross the flat investment line at saving 150, at incomes 1080 and 960 — equilibrium saving is pinned at 150 either way', p.join(''))
}

/* SF3 — the contraction chain boxes: −30 → −22.5 → −16.875            */
const macro3CSF3 = (): string => {
  const p: string[] = []
  p.push(macro3CRect(8, 8, 664, 280, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the first three rounds of the contraction', 13, macro3C.ink, 'middle', '700'))
  const boxes = [
    { x: 50, r: 'R1', v: '−30' },
    { x: 250, r: 'R2', v: '−22.5' },
    { x: 450, r: 'R3', v: '−16.875' },
  ]
  boxes.forEach((b) => {
    p.push(macro3CRect(b.x, 110, 150, 74, macro3C.white, macro3C.structure, 2, 8))
    p.push(macro3CTxt(b.x + 75, 138, b.r, 11.5, macro3C.tealInk, 'middle', '700'))
    p.push(macro3CTxt(b.x + 75, 166, b.v, 11.5, macro3C.warn, 'middle', '700'))
  })
  p.push(macro3CArrow(200, 147, 250, 147, macro3C.conn, 2.2))
  p.push(macro3CTxt(225, 136, '×0.75', 10.5, macro3C.conn, 'middle', '700'))
  p.push(macro3CArrow(400, 147, 450, 147, macro3C.conn, 2.2))
  p.push(macro3CTxt(425, 136, '×0.75', 10.5, macro3C.conn, 'middle', '700'))
  p.push(macro3CTxt(625, 152, '…', 15, macro3C.ink, 'middle', '700'))
  p.push(macro3CPill(258, 226, '−30 − 22.5 − 16.875 − … = −120', macro3C.warn, 11, macro3C.tintA))
  p.push(macro3CTxt(60, 260, 'every round removes three quarters of what the last removed', 11, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 288, 'Contraction chain: round 1 removes 30 of spending, round 2 removes 22.5, round 3 removes 16.875, the chain summing to a fall of 120', p.join(''))
}

/* SF4 — the along-the-schedule slide: the crossing slides on I = 150  */
const macro3CSF4 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3CRect(8, 8, 664, 328, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the slide: the crossing travels ALONG I = 150', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, 300, 630, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(-120), X(1100), Yv(155), macro3C.mid, 2.2, '9 5'))
  p.push(macro3CLine(70, Yv(-90), X(1100), Yv(185), macro3C.accent, 2.4))
  p.push(macro3CLine(70, Yv(150), 620, Yv(150), macro3C.conn, 2.4))
  p.push(macro3CTxt(80, 244, 'S₁ (after thrift)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(80, 294, 'S₀ (dashed, old)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(150, 60, 'I = 150', 11, macro3C.conn, 'middle', '700'))
  p.push(macro3CDot(X(1080), Yv(150), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(150), macro3C.accent, 4))
  p.push(macro3CArrow(X(1080) - 8, Yv(150) - 12, X(960) + 8, Yv(150) - 12, macro3C.warn, 2.2))
  p.push(macro3CTxt(330, 56, 'the crossing slides along I', 11, macro3C.warn, 'middle', '700'))
  p.push(macro3CTxt(X(960), 316, '960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CTxt(X(1080), 316, '1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(64, 316, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 316, 'income', 11.5, macro3C.ink, 'end', '700'))
  return macro3CSvg(680, 336, 'The saving schedule shifts up while investment stays at 150, so the equilibrium slides along the I line from income 1080 to income 960', p.join(''))
}

/* SF5 — the V3 cross: a = 140, b = 0.6, I = 100 → 600 → 550           */
const macro3CSF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.7 * Y
  const Yv = (v: number): number => 340 - 0.42 * v
  p.push(macro3CRect(8, 8, 664, 372, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'variant world V3: C = 140 + 0.6Y → thrift Δa = −20', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 340, macro3C.ink, 2))
  p.push(macro3CLine(70, 340, 630, 340, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(0), X(700), Yv(700), macro3C.tealInk, 1.8, '8 5'))
  p.push(macro3CLine(70, Yv(240), X(700), Yv(240 + 0.6 * 700), macro3C.mid, 2.4))
  p.push(macro3CLine(70, Yv(220), X(700), Yv(220 + 0.6 * 700), macro3C.accent, 2.4))
  p.push(macro3CTxt(84, 296, 'AE₀ (240 + 0.6Y)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(84, 274, 'AE₁ (220 + 0.6Y)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(92, Yv(40) - 10, '45°', 11, macro3C.tealInk, 'start', '700'))
  p.push(macro3CDot(X(600), Yv(600), macro3C.ink, 4))
  p.push(macro3CTxt(X(600) + 10, Yv(600) + 20, 'E (600, 600)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CDot(X(550), Yv(550), macro3C.accent, 4))
  p.push(macro3CTxt(X(550) - 112, Yv(550) - 12, 'E″ (550, 550)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CPill(400, 88, 'ΔY = −50 = 2.5 × (−20)', macro3C.conn, 10.5, macro3C.tintA))
  p.push(macro3CTxt(628, 358, 'income', 11.5, macro3C.ink, 'end', '700'))
  return macro3CSvg(680, 380, 'V3 cross: AE0 intercept 240 crosses 45 degrees at 600, AE1 intercept 220 crosses at 550, the multiplier 2.5 pricing the 20-unit thrift fall', p.join(''))
}

/* SF6 — the APS pair mini-columns                                     */
const macro3CSF6 = (): string => {
  const p: string[] = []
  p.push(macro3CRect(8, 8, 664, 300, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the APS ledger: 150 over 1080 against 150 over 960', 13, macro3C.ink, 'middle', '700'))
  const base = 220
  const scale = 800
  p.push(macro3CRect(190, base - 0.1389 * scale, 110, 0.1389 * scale, macro3C.mid, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(245, base - 0.1389 * scale - 10, '150/1080 = 0.1389', 11, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(245, base + 22, 'income 1080', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CRect(390, base - 0.15625 * scale, 110, 0.15625 * scale, macro3C.warn, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(445, base - 0.15625 * scale - 10, '150/960 = 0.15625', 11, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(445, base + 22, 'income 960', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CLine(70, base, 630, base, macro3C.ink, 2))
  p.push(macro3CPill(190, 262, 'same numerator, smaller denominator — the ratio rises', macro3C.conn, 11, macro3C.tintA))
  return macro3CSvg(680, 300, 'APS pair: the ratio 150 over 1080 is 0.1389 and 150 over 960 is 0.15625, so the average propensity to save rises after thrift', p.join(''))
}


export const lessonMacro303: Lesson = {
  id: 'macro-kc-thrift-paradox',
  number: '3.3',
  title: 'The Thrift Paradox',
  concepts: ['paradox of thrift', 'autonomous consumption fall', 'contraction rounds', 'the saving schedule shift', 'S = I at equilibrium', 'average propensity to save', 'the classical boundary'],
  objectives: [
    'Run the multiplier machine in reverse: trace a fall in autonomous consumption through the contraction rounds on world W',
    'Compute the collapse ΔY = −120 = k × (−30) and verify the new equilibrium Y′ = 960 from primitives',
    'Prove the paradox core: equilibrium saving is PINNED at 150 = I at both equilibria, while the S schedule shifts up 30',
    'Read the APS rise 150/1080 ≈ 0.1389 → 150/960 = 0.15625 honestly, as the average moving against the level',
    'Name the model boundary: with autonomous investment the paradox binds; the interest-elastic classical reply is named, not resolved',
  ],
  prerequisites: ['macro-kc-multiplier-geometry'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lesson 3.2 built the multiplier by pushing spending UP — an investment injection propagating through the rounds. This lesson runs the same machine in reverse, and the result is the most famous paradox in macroeconomics. Suppose every household in world W decides, out of prudence, to save more: autonomous consumption falls from 120 to 90 — a thrift drive of 30 crore at every income. Each household is doing the responsible thing. Yet the economy as a whole ends up with 120 crore LESS income (1080 → 960), the same saving it had before (150 crore at equilibrium, pinned by investment), and a higher average propensity to save. The virtue misfires collectively. Keynes made this register central to his case against the classicals, and exam boards from CBSE to UGC-NET have drilled it ever since.' },
    { kind: 'para', text: 'The paradox is not a trick of arithmetic — it is the multiplier wearing a warning sign. Everything lesson 3.2 established applies unchanged: the chain, the series, k = 1/(1 − MPS) = 4. The only difference is the SIGN of the shock. A fall in autonomous spending is a NEGATIVE injection — actually a withdrawal — and the same amplification that lifted income 240 for a 60 rise now drags it down 120 for a 30 fall. The lesson’s job is to walk that collapse slowly, prove the pinning of equilibrium saving exactly, and then state honestly where the paradox stops binding — because the classical reply (interest-elastic investment) is a real boundary of the model, not a straw man.' },
    { kind: 'heading', text: 'The Virtue That Misfires' },
    { kind: 'para', text: 'Name the assumption stack before the arithmetic, because the paradox lives or dies by it. World W is a TWO-SECTOR economy: households and firms, no government and no foreign sector; investment is AUTONOMOUS — firms plan 150 crore of spending per period regardless of the interest rate, of profit prospects, of anything happening in the consumption ledger. Saving is the only leakage and investment the only injection. Under those two assumptions the demand-facing world is exactly: $AE = C + I$ with $C = 120 + 0.75Y$ and $I = 150$. The baseline equilibrium is $Y^* = (120 + 150)/0.25 = 1080$, saving at equilibrium $S^* = -120 + 0.25 \\times 1080 = 150 = I$ — the S = I condition lesson 3.4 will build its whole theory on, prefigured here in the numbers.' },
    { kind: 'para', text: 'Now the thrift drive: households decide to consume 30 crore less at EVERY income — the consumption function’s intercept falls, $a: 120 \\to 90$, while the slope b = 0.75 does not move (the marginal decision is unchanged; what changed is the autonomous floor). In the language of lesson 3.2, this is a parallel DOWNWARD shift of the consumption line — and, equivalently, a parallel UPWARD shift of the saving line, since saving is income not consumed. Figure 1 draws both C lines; Figure 2 draws both S lines. Note what did NOT change: planned investment stays 150, the price level is fixed by assumption, and nothing happens to productivity or capacity. Only the households’ spending posture moved.' },
    { kind: 'callout', tone: 'definition', title: 'The paradox of thrift', text: 'If all households simultaneously try to save more (consume less at every income) in a two-sector economy with autonomous investment, equilibrium income FALLS by $k \\times \\Delta a$ — yet equilibrium saving stays exactly where it was, pinned at $S = I$. The attempt to save more succeeds for no one in the aggregate: the new equilibrium saves the same 150 on a smaller income.' },
    { kind: 'heading', text: 'The Shift in the Consumption Function' },
    { kind: 'para', text: 'Read the shift on the schedules first, because the geometry frames every number that follows. The new consumption line is $C_1 = 90 + 0.75Y$: at income 480 it promises 450 against the old 480; at 600, 540 against 570; at 800, 690 against 720; at 1000, 840 against 870 — every row exactly 30 lower. The saving line moves the OPPOSITE way: $S_1 = -90 + 0.25Y$ against the old $S_0 = -120 + 0.25Y$ — every row exactly 30 HIGHER (30/60/110/160 at 480/600/800/1000 against 0/30/80/130). This mirror is forced by the definition $S = Y - C$: a fall of 30 in C at fixed Y is a rise of 30 in S at fixed Y. Whichever line you watch, the message is the same: at the OLD income of 1080, planned spending has fallen 30 short of output.' },
    { kind: 'table', caption: 'The two saving schedules (and the consumption mirror) at four incomes', head: ['Income Y', 'S₀ = −120 + 0.25Y', 'S₁ = −90 + 0.25Y', 'C₀ = 120 + 0.75Y', 'C₁ = 90 + 0.75Y'], rows: [
      ['480', '0', '30', '480', '450'],
      ['600', '30', '60', '570', '540'],
      ['800', '80', '110', '720', '690'],
      ['1000', '130', '160', '870', '840'],
      ['1080', '150', '180', '930', '900'],
    ] },
    { kind: 'para', text: 'The last row of the table is the pivot of the whole lesson: at the old equilibrium income 1080, the new schedule plans to SAVE 180 while firms still plan to INVEST 150 — planned saving exceeds planned investment by 30. Unplanned consequences follow instantly: households spending 30 less means firms selling 30 less than they produced, so inventories pile up by 30. Firms read the pile-up the way they read a drain in lesson 3.2 — as an order to produce LESS. Production falls, income falls, and the contraction begins. The excess-saving gap of 30 at the old income is the exact mirror image of the excess-demand wedge of lesson 3.2: same size as the autonomous change, opposite sign, opposite consequences.' },
    { kind: 'para', text: 'Walk the mirror once more from the FIRM’s side of the table, because the two schedules are two descriptions of one event. On the consumption description: households plan to spend 900 at income 1080 (down from 930), so firms face orders 30 short of the output they had planned to sell. On the saving description: households plan to divert 180 into claims (up from 150), so the financial side-channel carries 30 more than firms inject back. These are the same 30 viewed from the two ends of the same ledger — C down 30 IS S up 30 at fixed income — and the firm’s inventory pile-up and the fund-market’s surplus are the same imbalance wearing different clothes. The dual description matters for exams because questions are set from either end: a CBSE numerical may hand you the new consumption function and ask about income, while a UGC-NET question may hand you the saving shift and ask about the mechanism — the answer is the same 30, and recognizing the equivalence saves the thirty seconds a timed paper charges for rediscovering it.' },
    { kind: 'figure', caption: 'Figure 1 · The thrift shift on the consumption cross: C₀ (a = 120) and C₁ (a = 90) fall 30 apart at every income; the equilibrium collapses from E at 1080 to E″ at 960.', svg: macro3CFig1() },
    { kind: 'heading', text: 'The Collapse Arithmetic' },
    { kind: 'para', text: 'Now run the rounds. Round 1: households consume 30 less, firms sell 30 less, output is cut 30 — income FALLS by 30. Round 2: the 30 of lost income would have generated $0.75 \\times 30 = 22.5$ of consumption, now not spent — output falls another 22.5. Round 3: $0.75 \\times 22.5 = 16.875$; round 4: 12.65625; round 5: 9.4921875. Each round removes three quarters of what the last removed — the SAME geometric decay as lesson 3.2 with a minus sign. Figure 3 draws the contraction bars. Summing the chain: $\\Delta Y = \\Delta a \\times (1 + b + b^2 + \\cdots) = \\Delta a / (1 - b) = -30/0.25 = -120$, so the new equilibrium is $Y_1 = 1080 - 120 = 960$. Verify directly: $Y_1 = (a_1 + I)/(1-b) = (90 + 150)/0.25 = 240/0.25 = 960$ — the rounds, the formula and the direct solve agree.' },
    { kind: 'derivation', title: 'The collapse: ΔY = k × Δa with the sign carried honestly', statement: 'A fall in autonomous consumption of Δa = −30 shifts the AE line down in parallel; equilibrium income moves by the multiplier times the shift.', steps: [
      { label: 'Equilibrium before and after', formula: 'Y = a + bY + I \\quad\\text{and}\\quad Y + \\Delta Y = (a + \\Delta a) + b(Y + \\Delta Y) + I', explanation: 'the consumption function shifts down by Δa = −30; I stays 150.' },
      { label: 'Subtract', formula: '\\Delta Y = \\Delta a + b\\,\\Delta Y', explanation: 'only the changes survive the subtraction — the same three lines as lesson 3.2.' },
      { label: 'Collect', formula: '\\Delta Y (1 - b) = \\Delta a \\;\\Rightarrow\\; \\Delta Y = \\frac{\\Delta a}{1 - b} = \\frac{-30}{0.25} = -120', explanation: 'the multiplier k = 4 prices the fall: 4 × (−30) = −120.' },
      { label: 'Verify the new equilibrium', formula: 'Y_1 = (90 + 150)/0.25 = 960', explanation: 'and the rounds confirm: −30 − 22.5 − 16.875 − 12.65625 − 9.4921875 − … converges to −120.' },
    ], result: 'Income falls $120 = k \\times |\\Delta a|$: the thrift drive of 30 costs the economy four times its size in output.' },
    { kind: 'example', title: 'The collapse computed slowly, one ledger row at a time', steps: [
      'Split: write both equilibria from primitives — old $Y^* = (120 + 150)/0.25$, new $Y_1 = (90 + 150)/0.25$.',
      'Now, the old one: $270/0.25 = 1080$; the new one: $240/0.25 = 960$.',
      'So, the fall is $1080 - 960 = 120$, and the multiplier read gives $4 \\times 30 = 120$ — identical.',
      'Check the saving rows: old $-120 + 0.25 \\times 1080 = 150$; new $-90 + 0.25 \\times 960 = 150$ — the pinning in one line each.',
      'Check the consumption rows: old $120 + 810 = 930$; new $90 + 720 = 810$ — households consume 120 less, exactly the income lost.',
      '∴ The whole paradox is four divisions and two observations: income −120, saving 150 both ways.',
    ], answer: 'Y: 1080 → 960 (−120); saving 150 at both equilibria' },
    { kind: 'figure', caption: 'Figure 2 · The saving schedules shift UP 30 at every income, yet both cross the flat I = 150 line — old at Y = 1080, new at Y = 960 — saving 150 either way.', svg: macro3CFig2() },
    { kind: 'heading', text: 'Why Saving Does Not Rise' },
    { kind: 'para', text: 'Here is the heart of the paradox, and it deserves the slowest read in this chapter. Households tried to save 30 more at every income; the S schedule shifted up 30. But equilibrium saving did NOT rise by 30 — it did not rise at all: $S_1 = -90 + 0.25 \\times 960 = -90 + 240 = 150$, exactly the old $S^*$. The reason is mechanical: equilibrium requires $S = I$, and investment is pinned at 150 by assumption, so equilibrium saving is PINNED at 150 whatever the schedule looks like. The schedule shift does not change HOW MUCH the economy saves at equilibrium — it changes WHERE (at which income) the crossing happens. Figure 2 shows both crossings sitting at the same height 150; Figure SF4 in the exercises draws the crossing SLIDING ALONG the flat I line from Y = 1080 to Y = 960 as the schedule rises.' },
    { kind: 'para', text: 'The averages tell the honest secondary story. Saving per head of income — the APS — RISES: at the old equilibrium $APS = 150/1080 = 5/36 \\approx 0.1389$; at the new one $APS = 150/960 = 5/32 = 0.15625$. The paradox is therefore precise, not sloppy: the LEVEL of equilibrium saving is unchanged, but the RATIO of saving to income is higher — the economy saves the same total out of a smaller income, which is a genuinely worse position (less income, less consumption, same saving). Figure 4 draws the two columns. Any exam answer that says “saving rises” or “saving falls” is wrong at the level that matters; the correct statement is that DESIRED saving at the old income could not be realized — attempt, collapse, pinning.' },
    { kind: 'para', text: 'The identity APC + APS = 1 keeps the averages honest across the whole shift, and it is worth checking row by row once. At the new equilibrium: $APC = C_1(960)/960 = 810/960 = 0.84375$ and $APS = 150/960 = 0.15625$ — they sum to exactly 1, as the identity demands at every income. At the old equilibrium: $930/1080 = 0.8611$ and $150/1080 = 0.1389$ — again 1. So the thrift drive moved BOTH averages: consumption’s share fell from 0.8611 to 0.84375 while saving’s share rose from 0.1389 to 0.15625 — a clean seesaw around the pinned 150. Note the subtlety the identity enforces: since income changed, both averages moved even though NEITHER the saving level nor the consumption LEVEL at equilibrium moved in the way the schedules planned. Averages are ratios; pin one numerator (S = 150) and vary the denominator, and the ratio must move — the seesaw is arithmetic, not behaviour.' },
    { kind: 'figure', caption: 'Figure 3 · The contraction rounds: −30, −22.5, −16.875, −12.66 and −9.49 — each round removes 0.75 of what the last removed, the chain summing to −120.', svg: macro3CFig3() },
    { kind: 'callout', tone: 'warn', title: 'The three-claim discipline', text: 'The paradox makes exactly three claims, and papers test them separately: (1) income falls by the full multiplier, $\\Delta Y = k \\times \\Delta a = -120$; (2) equilibrium saving is UNCHANGED, pinned at $S = I = 150$; (3) the APS RISES, $0.1389 \\to 0.15625$. Mixing them — “saving rises so income rises”, “the APS rise contradicts the pinning” — loses the mark every time. Write the three claims in order and each exam variant is one of the three wearing a costume.' },
    { kind: 'figure', caption: 'Figure 4 · The APS pair: 150/1080 ≈ 0.1389 against 150/960 = 0.15625 — the average propensity to save rises because the same saving sits on a smaller income.', svg: macro3CFig4() },
    { kind: 'para', text: 'One more angle on the pinning, from the injection-leakage register. In the two-sector loop, the only leakage is saving and the only injection is investment. An equilibrium is precisely a state where the leakage equals the injection — where the amount households pull OUT of the spending stream equals the amount firms push back IN. The thrift drive tried to raise the leakage; but at any income ABOVE the new equilibrium, planned saving would exceed planned investment and the excess leak would strangle demand until output fell; below it, saving falls short of investment and demand runs ahead of output. The only sustainable point is where leakage = injection again — saving 150, investment 150, at the SMALLER income 960. The paradox is the leakage-injection condition asserting itself against the households’ plans.' },
    { kind: 'para', text: 'The circular-flow picture makes the pinning visible without any algebra at all. Picture the two-sector loop: households pay firms for goods, firms pay households for factor services, and the flow is worth 1080 crore per period at the baseline. Two side-channels break the loop: the S channel diverts household income into financial claims, the I channel injects firm spending back into the flow. At equilibrium the two side-channels carry the same 150 — the loop neither swells nor shrinks. The thrift drive widens the S channel by 30: more income tries to exit than firms inject back, so the loop’s flow SHRINKS period by period — that shrinking is the contraction rounds — until the flow is so small (960) that what households now willingly divert (a third of a smaller income, still 150) exactly matches the unchanged injection. The channels balance again. Income is the adjustment variable precisely because, in this model, NOTHING else adjusts.' },
    { kind: 'heading', text: 'The Honest Boundary: Where the Classical Reply Could Bite' },
    { kind: 'para', text: 'The paradox binds because investment is autonomous — the 150 does not care what interest rates, profits or saving plans are doing. Drop that assumption and the classical reply opens: in the classical mechanism, extra saving pushes funds into the loanable market, the interest rate falls, and interest-SENSITIVE investment rises to absorb the attempted thrift — saving would rise after all, and the paradox dissolves. The model this chapter builds cannot price that reply: its investment line is flat by construction. The honest statement, which UGC-NET and IES papers reward, is conditional: WITH autonomous investment (the short-run, fixed-price, excess-capacity world Keynes described), the paradox binds exactly as computed; IF investment is interest-elastic enough, the classical mechanism can offset it. Lesson 3.5 closes the chapter with the same boundary named from the policy side.' },
    { kind: 'para', text: 'Push the boundary paragraph one step deeper, because the loanable story has its own ledger worth naming. In the classical picture, the extra 30 of attempted saving flows into funds supplied, the interest rate clears the market downward, and investment RISES along its schedule until the leak is absorbed — the equilibrium then features saving genuinely higher AND income close to unchanged, because the price of funds (the interest rate) did the adjusting instead of income. The Keynesian rejoinder is empirical and short-run: interest rates move slowly and within bounds, investment plans are sticky and driven by profit expectations, and in a slump the marginal dollar of saving does not visibly bid down the rate enough to conjure matching investment. Neither side denies the other’s mechanism; they disagree about which adjusts FASTER. This chapter’s model simply takes the Keynesian side of that bet for its two-sector world — investment fixed at 150 — and everything from the collapse arithmetic to the pinning theorem is the payoff of taking that side. Chapter 4 gives investment its interest elasticity back and shows exactly how much of the paradox survives.' },
    { kind: 'para', text: 'The paradox has a longer history than its Keynesian label suggests, and the honest register is worth knowing for theessay-style questions. Mandeville’s 1714 Fable of the Bees scandalized readers with exactly the claim that private frugality could impoverish a nation; the classicals answered through the loanable-fund mechanism; and Keynes’s General Theory re-opened the question by insisting that in the short run — with interest sticky, investment autonomous, prices fixed — the income mechanism dominates. The teaching form used in this lesson (a synchronized rise in desired saving, a multiplied income fall, the S = I pinning) is the standard textbook distillation of that argument. What the history adds is humility about scope: the paradox is a claim about a MECHANISM, not about every saving act — and the same literature that formalized it also catalogued the leakages (taxes, imports, interest responses) that soften it outside the two-sector model. Our world W keeps only the saving leak by design; the boundary sentence above is where that design is declared.' },
    { kind: 'para', text: 'A word on scale, because paradoxes invite overreading. The fall computed here is the FULL multiplier arithmetic landing at once; in real data the adjustment spreads over periods and is softened by every leakage the two-sector model omits — taxes, imports, price and interest responses. The paradox is a MODEL REGISTER: it shows what the consumption ledger alone would do to a synchronized thrift attempt, and it explains why policy-makers fear synchronized saving panics. It does not say that any saving is bad — the APS ladder of lesson 3.1 was the arithmetic of a growing economy’s investible surplus. The right exam sentence: thrift is a private virtue whose AGGREGATE consequence depends on whether the loanable mechanism (classical) or the income mechanism (Keynesian) is the faster adjustor — and this chapter’s world assumes the income mechanism.' },
    { kind: 'para', text: 'The pace of the collapse mirrors lesson 3.2’s adjustment paragraph with the sign flipped. After n periods, the remaining excess saving at the current income is $|\\Delta a| \\times b^n$: the inventory pile-up that started at 30 has shrunk to $30 \\times 0.75^4 = 9.49$ after four periods, and income has covered $120 - 91.52 = 28.48$ of its 120-crore fall by then — the same numbers as the rounds table, because the adjustment IS the chain. One model-silence is named as in lesson 3.2: a “period” is one pass of the ledger, not a calendar quarter, so the geometry pins the SEQUENCE (each period closes three quarters of the remaining gap) without dating the landing. And the same honesty cuts the other way: nothing in the two-sector world says the collapse stops at 960 if the thrift deepens — a second synchronized cut would run the machine again from the new, poorer baseline, which is why recessionary spirals, once started, were the phenomenon this whole apparatus was built to explain.' },
    { kind: 'para', text: 'The policy language deserves its own paragraph because the paradox is the bridge between this chapter’s arithmetic and every recession debate you will ever read. What households experience as prudence — build buffers, cut spending, pay down debt — arrives at firms as demand destruction, and what firms experience as prudence — cut production, hold investment, preserve cash — arrives back at households as income destruction. The two-sector model strips that loop to its bare wires and shows the wires CROSS: each side’s caution feeds the other’s, with k pricing the loop gain. This is the register in which “synchronized deleveraging” and “paradox of thrift” are used interchangeably in policy discussion, and the exam-safe sentence is the conditional one: the loop gain is k only while investment stays autonomous and prices stay fixed — the two assumptions the boundary heading named. The Indian register gives the shape a concrete face, named qualitatively: household saving rates move with the cycle — rising in uncertain years, exactly as the thrift logic predicts — and the policy discussion around such moves is precisely this lesson’s mechanism in the wild. No official statistic is pinned here; the shape is the lesson’s own.' },
    { kind: 'callout', tone: 'insight', title: 'The multiplier is sign-blind', text: 'Nothing in $k = 1/(1-b)$ knows the shock was negative: the same k = 4 that lifted income 240 for ΔI = +60 now drops it 120 for Δa = −30. Amplification is symmetric. That symmetry is why the multiplier is the central number of BOTH lessons — and why the exam variant pool (rise in investment, fall in consumption, fall in exports) is one machine with different signs attached.' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'The thrift paradox is a CBSE favourite in exactly one costume: “in an economy C = a + bY and I autonomous, if autonomous consumption falls by X, find the change in income and comment on saving.” The marking scheme wants three lines — the multiplier, the multiplied fall, and the pinning comment — and this lesson’s three-claim discipline IS that marking scheme. CUET asks the same numbers as multiple choice. UGC-NET unit 2 pairs the paradox with the Keynes-classical contrast: know the conditional sentence (autonomous investment binds it; interest-elastic investment can break it) verbatim. IES paper 1 embeds the paradox inside the effectiveness-of-thrift policy debate, where the answer is the leakage-injection register of the last heading. The drill to overlearn: shift the schedule, multiply the shift, PIN the saving — three moves in that order.' },
    { kind: 'para', text: 'Time the moves, because paradox questions are often the paper’s time trap. The ninety-second path: write the two consumption functions (one line), divide twice for the two equilibria (two lines), subtract for the fall (one line), recompute saving at the new equilibrium (one line) — five lines, and every mark on the question is covered. The common slow paths to refuse: re-deriving the multiplier from a rounds table when the function is already printed (k = 1/(1−b) is one division); recomputing the OLD equilibrium when the question already gives it; and the classic time sink — proving the pinning from the leakage-injection condition in prose when the marking scheme wants the two S-row computations. Practice the five-line path until it is reflexive, because the same five lines answer the investment-shift variant (lesson 3.2), the thrift variant (this lesson) and the gap-closure variant (lesson 3.5) with the signs swapped.' },
    { kind: 'para', text: 'The variant world V3 prices the slope one more time, in the downward direction. V3 runs $C = 140 + 0.6Y$ with $I = 100$: baseline $Y^* = 240/0.4 = 600$ and $k = 1/0.4 = 2.5$. A thrift drive of 20 (a: 140 → 120) collapses income by $2.5 \\times 20 = 50$ to $Y_1 = 550$ — verify directly: $220/0.4 = 550$. Equilibrium saving is pinned at 100 through the fall: with $C = 140 + 0.6Y$, saving is $S = Y - C = -140 + 0.4Y$ — the MPS is 0.4, the complement of 0.6 — and at the baseline $-140 + 0.4 \\times 600 = 100 = I$; after thrift $-120 + 0.4 \\times 550 = 100 = I$. The pinning holds in V3 exactly as in W; only k and the distances differ. Figure SF5 in the exercises draws V3’s collapse.' },
    { kind: 'example', title: 'V3’s collapse computed twice, then pinned', steps: [
      'Split: V3 runs $C = 140 + 0.6Y$, $I = 100$, so the leak is $1 - 0.6 = 0.4$ and $k = 2.5$.',
      'Now, the multiplier read: $\\Delta Y = 2.5 \\times (-20) = -50$, so $Y_1 = 600 - 50 = 550$.',
      'Check the direct read: $Y_1 = (120 + 100)/0.4 = 220/0.4 = 550$ — the two routes agree.',
      'So, pin the saving: baseline $-140 + 0.4 \\times 600 = 100$; after thrift $-120 + 0.4 \\times 550 = 100$ — unchanged at $I$.',
      '∴ V3 repeats W’s story in a lazier world: a 20-crore thrift drive costs 50 of income and saves nothing new.',
    ], answer: 'V3: Y 600 → 550 (−50 = 2.5 × −20); saving pinned at 100' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Three question shapes cover the thrift register: (1) the collapse numerical — given a, b, I and Δa, produce Y′ and ΔY (two divisions and a multiplication); (2) the pinning proof — show $S = I$ at BOTH equilibria (compute both saving values from the two schedules); (3) the boundary sentence — name the assumption whose removal lets the classical reply bite. The distractor to refuse: “saving rises by Δa” (confuses the schedule shift with the equilibrium value) and “income falls by Δa” (forgets the multiplier). Every thrift mark ever printed is one of these three shapes.' },
    { kind: 'list', marker: 'roman', items: [
      'Shift the schedules: C falls Δa at every income; S rises Δa at every income — parallel shifts, slopes untouched.',
      'Multiply the shift: $\\Delta Y = \\Delta a/(1-b)$ with the SIGN carried — on world W, −120 = 4 × (−30).',
      'Pin the saving: recompute equilibrium saving from the NEW schedule at the NEW income and watch it land on the old value (150 = I).',
      'Read the averages honestly: APS rises (0.1389 → 0.15625) because the pinned saving sits on a smaller income.',
      'Name the boundary: the paradox is conditional on autonomous investment — the interest-elastic classical reply is the exit.',
    ] },
    { kind: 'formula', name: 'The thrift collapse', latex: '\\Delta Y = \\frac{\\Delta a}{1-b} = k \\cdot \\Delta a, \\qquad \\Delta a < 0', note: 'world W: ΔY = −30/0.25 = −120 = 4 × (−30); Y: 1080 → 960' },
    { kind: 'formula', name: 'The saving pinning', latex: 'S^{*} = -a + (1-b)\\,Y^{*} = I \\quad\\text{at every equilibrium}', note: 'old: −120 + 0.25 × 1080 = 150; new: −90 + 0.25 × 960 = 150 — unchanged' },
    { kind: 'formula', name: 'The APS comparison', latex: 'APS = \\frac{S}{Y}: \\quad \\frac{150}{1080} \\approx 0.1389 \\;\\longrightarrow\\; \\frac{150}{960} = 0.15625', note: 'the average rises while the level is pinned — the paradox’s second face' },
    { kind: 'para', text: 'A closing habit ties the lesson to the two before it. Every thrift question is lesson 3.2’s machine with the sign flipped and one extra step appended: IDENTIFY the shift (which schedule moved, by how much, which way), MULTIPLY ($k \\times \\Delta a$ with the sign), PIN (recompute S at the new equilibrium and watch it sit on I), and COMPARE the averages (the APS move, stated as a ratio change, not a saving change). Lesson 3.4 now builds the theory this paradox presupposed: the S = I condition as the definition of equilibrium itself, read from the saving side of the cross with the unplanned-inventory mechanism supplying the adjustment — the machinery that made “pinned” mean something.' },
    { kind: 'terms', items: [
      { term: 'Paradox of thrift', def: 'A synchronized attempt to save more that leaves equilibrium saving UNCHANGED (pinned at S = I) while income falls by the full multiplier. World W: income −120, saving still 150.' },
      { term: 'Thrift drive', def: 'The fall in autonomous consumption: a: 120 → 90 on world W (Δa = −30). A parallel downward shift of C and an equal upward shift of S at every income.' },
      { term: 'Contraction rounds', def: 'The negative chain: each round removes 0.75 of the last round’s lost spending. World W: −30, −22.5, −16.875, −12.65625, −9.4921875, … summing to −120.' },
      { term: 'Saving pinning', def: 'The mechanical result that equilibrium saving equals autonomous investment however the schedule shifts: −90 + 0.25 × 960 = 150 = I, the same as before the thrift drive.' },
      { term: 'APS rise', def: 'The secondary face of the paradox: 150/1080 ≈ 0.1389 becomes 150/960 = 0.15625 — the same saving on a smaller income is a higher average propensity to save.' },
      { term: 'Excess saving at the old income', def: 'At Y = 1080 after the shift, planned saving 180 exceeds planned investment 150 by 30 — the inventory pile-up that orders production down, the mirror of lesson 3.2’s wedge.' },
      { term: 'Interest-elastic investment (the classical reply)', def: 'The boundary mechanism: if investment responded to the interest rate, extra saving could lower it enough to raise I and absorb the thrift — named in this lesson, priced in chapter 4.' },
      { term: 'Leakage-injection register', def: 'The equilibrium condition read from the flows: saving (the leak out of the spending stream) must equal investment (the injection back in) — the condition that pins saving at equilibrium.' },
    ] },

    { kind: 'quiz', title: 'Self-check — the thrift paradox', items: [
      { q: 'After the thrift drive (a: 120 → 90, I = 150 fixed) on world W, the new equilibrium income is:', options: ['1080', '1200', '900', '1050', '960'], answer: 4, explain: 'Y′ = (90 + 150)/0.25 = 960, which is option E at index 4 as pinned. Option A is the OLD equilibrium; option B would need a + I of 300; option C forgets part of the shift (90 + 150 gives 240, and 240/0.25 is not 900); option D applies the multiplier wrongly (1080 − 30). Cross-check: 1080 − 120 = 960, the old equilibrium minus the multiplied fall.' },
      { q: 'Equilibrium saving AFTER the thrift drive on world W is:', options: ['180', '120', '90', '210', '150'], answer: 4, explain: 'S′ = −90 + 0.25 × 960 = 150, which is option E at index 4 as pinned — the paradox core. Option A (180) is the PLANNED saving at the OLD income on the new schedule, never realized; option B is the income fall; option C quotes the new intercept; option D has no schedule support. The pinning: equilibrium saving always lands on I, and I never moved.' },
      { q: 'The multiplier that prices the thrift fall on world W is:', options: ['2', '2.5', '5', '10', '4'], answer: 4, explain: 'k = 1/(1 − 0.75) = 4, which is option E at index 4 as pinned — unchanged by the thrift drive, since the slope b never moved. Option A is the MPC 0.5 multiplier; option B belongs to V3 (b = 0.6); option C is the NCERT cross-check world (b = 0.8); option D is the MPC 0.9 multiplier. Same world, same k — only the SIGN of the shock changed.' },
      { q: 'The saving schedule after the thrift drive:', options: ['shifts UP 30 at every income', 'shifts down 30 at every income', 'pivots steeper around its intercept', 'stays exactly where it is', 'becomes flatter'], answer: 0, explain: 'S = Y − C, so C falling 30 at fixed Y forces S to RISE 30 at fixed Y: the schedule shifts up 30 at every income (30/60/110/160 against 0/30/80/130), which is option A at index 0 as pinned. Option B confuses the saving line with the consumption line; option C would need an MPS change; option D is the trap — the schedule moves even though EQUILIBRIUM saving does not; option E would need a slope change.' },
      { q: 'The APS at the new equilibrium (after thrift) on world W is:', options: ['0.1389', '0.15625', '0.150', '0.125', '0.250'], answer: 1, explain: 'APS = 150/960 = 5/32 = 0.15625, which is option B at index 1 as pinned. Option A is the OLD APS (150/1080); option C is an unsourced rounding; option D would be saving 120 over 960; option E would be saving 240. The rise from 0.1389 to 0.15625 is the honest secondary face of the paradox: same saving, smaller income.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the thrift paradox', sets: [
      { level: 'L1', questions: [
        { q: 'On world W, autonomous consumption falls by 30. State the new consumption function and the new saving function.', answer: 'C = 90 + 0.75Y; S = −90 + 0.25Y', solution: [
          'Split: only the intercept moved: a: 120 → 90, slope unchanged.',
          'Now, the saving line mirrors it: S = Y − C = −90 + 0.25Y.',
          'So, C sits 30 lower and S sits 30 higher at every income.',
          'Hence the shifts are parallel — the marginal propensities never moved.',
        ] },
        { q: 'Compute the multiplier of variant world V3 (C = 140 + 0.6Y).', answer: 'k = 2.5', solution: [
          'Split: the slope is 0.6, so the leak MPS = 0.4.',
          'Now, $k = 1/(1 - 0.6) = 1/0.4$.',
          'So, k = 2.5 — a lazier chain than world W’s 4.',
          'Hence V3’s thrift drives will hurt less per rupee than W’s.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive world W’s baseline equilibrium income from C = 120 + 0.75Y and I = 150.', answer: 'Y* = 1080', solution: [
          'Split: $AE = 120 + 0.75Y + 150 = 270 + 0.75Y$.',
          'Now, $270 + 0.75Y = Y$ gives $0.25Y = 270$.',
          'So, $Y^* = 1080$.',
          'Check: $S = -120 + 0.25 \\times 1080 = 150 = I$ — the leakage-injection balance holds.',
          'Hence the economy rests at 1080 before the thrift drive.',
        ] },
        { q: 'Compute the new equilibrium income on world W after the thrift drive, directly from the shifted lines.', answer: 'Y′ = 960', solution: [
          'Split: the new line is $AE_1 = 90 + 0.75Y + 150 = 240 + 0.75Y$.',
          'Now, $240 + 0.75Y = Y$ gives $0.25Y = 240$.',
          'So, $Y_1 = 960$.',
          'Check: $960 - 1080 = -120 = 4 \\times (-30)$ — the multiplier agrees.',
          'Hence the collapse lands at 960 crore.',
        ], figures: [{ caption: 'The collapse read on the cross zoom: the crossing slides from income 1080 to 960 — a fall of 120.', svg: macro3CSF1() }] },
        { q: 'Find V3’s baseline equilibrium income (C = 140 + 0.6Y, I = 100).', answer: 'Y* = 600', solution: [
          'Split: $AE = 140 + 0.6Y + 100 = 240 + 0.6Y$.',
          'Now, $240 + 0.6Y = Y$ gives $0.4Y = 240$.',
          'So, $Y^* = 600$.',
          'Hence V3 rests at 600 crore with its k = 2.5 waiting.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Show the tie: on world W the income fall equals k × Δa with the sign carried.', answer: 'ΔY = −120 = 4 × (−30)', solution: [
          'Split: the multiplier is sign-blind: $\\Delta Y = k \\times \\Delta a$.',
          'Now, $\\Delta a = -30$, so $\\Delta Y = 4 \\times (-30) = -120$.',
          'So, income travels 1080 → 960.',
          'Hence the same k that lifted 240 for +60 now drags 120 for −30 — amplification is symmetric.',
        ] },
        { q: 'Prove that equilibrium saving on world W is 150 AFTER the thrift drive, directly from the new schedule.', answer: 'S′ = 150 = I', solution: [
          'Split: the new saving function is $S_1 = -90 + 0.25Y$.',
          'Now, at the new equilibrium: $S_1(960) = -90 + 0.25 \\times 960 = -90 + 240$.',
          'So, $S_1(960) = 150$, exactly the old equilibrium saving.',
          'Hence the pinning: equilibrium saving always lands on I = 150, whatever the schedule does.',
        ], figures: [{ caption: 'The pinning read: both saving schedules cross the flat I = 150 line — at incomes 1080 and 960, saving 150 either way.', svg: macro3CSF2() }] },
        { q: 'In V3, a thrift drive of 20 lands (a: 140 → 120). Compute the new equilibrium and the income fall.', answer: 'Y′ = 550; ΔY = −50', solution: [
          'Split: $\\Delta Y = k \\times \\Delta a = 2.5 \\times (-20) = -50$.',
          'Now, the new equilibrium: $Y_1 = (120 + 100)/0.4 = 220/0.4$.',
          'So, $Y_1 = 550$ and $600 - 50 = 550$ — two routes agree.',
          'Check the pinning: $-120 + 0.4 \\times 550 = 100 = I$ — saving unchanged.',
          'Hence V3’s thrift costs 50 of income, half of what W’s 30-crore drive cost — the slope prices everything.',
        ], figures: [{ caption: 'The V3 cross: AE₀ (intercept 240) crosses at 600, AE₁ (intercept 220) crosses at 550 — k = 2.5 prices the fall.', svg: macro3CSF5() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the contraction rounds on world W through round 5 and confirm the running total.', answer: '−30 − 22.5 − 16.875 − 12.65625 − 9.4921875 = −91.52 so far', solution: [
          'Split: each round is 0.75 of the last: 30, 22.5, 16.875, 12.65625, 9.4921875.',
          'Now, the running total is $-(30 + 22.5 + 16.875 + 12.65625 + 9.4921875) = -91.5234375$.',
          'So, five rounds have removed 91.52 of the eventual 120.',
          'Hence the tail of 28.4765625 arrives over the remaining rounds — $\\Delta a \\times 0.75^5/0.25 = 28.4765625$.',
        ], figures: [{ caption: 'The contraction chain: −30 → −22.5 → −16.875 → …, each round 0.75 of the last, summing to −120.', svg: macro3CSF3() }] },
        { q: 'Build the new saving schedule rows at Y = 480, 600, 800 and 1000, and compare each with the old schedule.', answer: '30/60/110/160 — each exactly 30 above the old', solution: [
          'Split: $S_1 = -90 + 0.25Y$ and $S_0 = -120 + 0.25Y$.',
          'Now, at 480: $S_1 = 30$ against $S_0 = 0$; at 600: 60 against 30.',
          'So, at 800: 110 against 80; at 1000: 160 against 130.',
          'Hence every row is exactly 30 higher — the whole schedule lifted, none of it yet realized at equilibrium.',
        ] },
        { q: 'In V3, verify that equilibrium saving stays 100 after the thrift drive.', answer: 'S′ = −120 + 0.4 × 550 = 100 = I', solution: [
          'Split: V3’s new saving function is $S_1 = -120 + 0.4Y$.',
          'Now, at the new equilibrium: $-120 + 0.4 \\times 550 = -120 + 220$.',
          'So, $S_1(550) = 100$, exactly V3’s investment.',
          'Hence the pinning is world-independent — every linear two-sector world pins S at I.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why the thrift drive fails to raise equilibrium saving, using the leakage-injection register (no formulas).', answer: 'Equilibrium needs leakage = injection; investment is fixed at 150, so saving is pinned', solution: [
          'Split: in the two-sector loop, saving is the only leak and investment the only injection.',
          'Now, equilibrium is exactly the income where leak = injection.',
          'So, with investment fixed at 150, ANY equilibrium must feature saving 150 — the schedule shift can only move WHERE that happens, not HOW MUCH.',
          'The attempt to leak more simply strangles demand until income falls enough to restore leak 150.',
          'Hence the paradox: the plans of households cannot overrule the balance condition — attempt, collapse, pinning.',
        ], figures: [{ caption: 'The slide: as the schedule rises, the crossing travels along the flat I = 150 line from 1080 to 960.', svg: macro3CSF4() }] },
        { q: 'Compute both APS values on world W (before and after thrift) and state the direction of the move.', answer: '0.1389 → 0.15625, rising', solution: [
          'Split: $APS = S/Y$ at each equilibrium.',
          'Now, before: $150/1080 = 5/36 = 0.1389$; after: $150/960 = 5/32 = 0.15625$.',
          'So, the APS RISES even though saving never moved.',
          'Check the fractions: $5/32 > 5/36$ because 32 < 36 — same numerator, smaller denominator.',
          'Hence the averages move against the level — the honest second face of the paradox.',
        ], figures: [{ caption: 'The APS pair: 150 over 1080 is 0.1389, 150 over 960 is 0.15625 — the ratio rises on a pinned numerator.', svg: macro3CSF6() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the pinning theorem: for ANY linear two-sector world (C = a + bY, I autonomous), equilibrium saving equals I both before and after any autonomous shift of a.', answer: 'S* = −a + (1−b)(a+I)/(1−b) = I always', solution: [
          'Split: equilibrium income is $Y^* = (a + I)/(1-b)$.',
          'Now, equilibrium saving is $S = -a + (1-b)Y^* = -a + (1-b)(a+I)/(1-b) = -a + a + I$.',
          'So, $S^* = I$ identically — the a terms cancel, whatever a is.',
          'Hence the thrift drive cannot move equilibrium saving: the algebra makes the pinning a theorem, not an accident.',
        ] },
        { q: 'Write the honest boundary sentence: under what condition could the thrift paradox fail to bind, and why does world W exclude it?', answer: 'Interest-elastic investment; world W holds I autonomous', solution: [
          'Split: the paradox binds because investment does not respond to the extra saving.',
          'Now, in the classical mechanism, extra saving lowers the interest rate and interest-ELASTIC investment rises.',
          'So, if the investment schedule were elastic enough, I would rise and absorb the attempted thrift — saving would rise after all.',
          'World W excludes exactly that: I = 150 is autonomous by assumption, the fixed-price, excess-capacity short run.',
          'Hence the honest exam sentence: the paradox is conditional — autonomous investment binds it, elasticity breaks it.',
        ] },
      ] },
    ] },
  ],
}

export {}




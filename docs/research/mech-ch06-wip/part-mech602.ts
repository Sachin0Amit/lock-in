/* part-mech602 — seat 6.2 'Machines and Linked Bodies by Virtual Work' (ENG RUN 11).
 * STAGED SEATS stub (v9.1 lever 5): the palette + font + helper family mech6B
 * are PRE-BUILT and must ride these names byte-identically — fill each section
 * const with content via Edit, never rename the helpers, never touch the export
 * (fill its concepts/objectives at the last stage). Every number rides the
 * 40 GREEN pins of scripts/pin_check_mech6.py at 6-dp exactly.
 * Staged saves: opening first, then sec1..sec6 prose, then terms + formula +
 * quiz + exercises (solutions carry figures), then the filled export. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c62 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f62 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech6BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6BTxt = (x: number, y: number, s: string, size = 13, color = c62.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f62}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech6BLine = (x1: number, y1: number, x2: number, y2: number, color = c62.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6BDot = (x: number, y: number, color = c62.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech6BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c62.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech6BArrow = (x1: number, y1: number, x2: number, y2: number, color = c62.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech6BHatch = (x1: number, y1: number, x2: number, y2: number, color = c62.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech6BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c62.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech6BTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech6BTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r >= 10.5; pass r >= 16 for 4-5 char labels so the ring encloses the text) */
const mech6BBadge = (x: number, y: number, n: string, ring: string, r = 11): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c62.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f62}" font-size="11.5" fill="${c62.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech6BPill = (x: number, y: number, s: string, ring: string, ink = c62.ink, fill = c62.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f62}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* pivot pin: small light disc with dark ring + a ground hatch option */
const mech6BPin = (x: number, y: number, r = 7, color = c62.ink): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c62.white}" stroke="${color}" stroke-width="2.2"/>` +
  `<circle cx="${x}" cy="${y}" r="2.4" fill="${color}"/>`

/* ==== SECTION CONSTS (fill by Edit; the export below already spreads them) ==== */

const openingBlocks: Block[] = [
  { kind: 'para', text: 'The last lesson earned the tool: on a body in equilibrium with one degree of freedom, the virtual work of every active force sums to zero — δU = 0. This lesson spends it on the machines of the bench: pliers, pulley trains, screw jacks, and the linked-body frames behind them, where the working question is never the pin reactions but a single exchange rate — how much output force does a given hand force buy? Squeeze the register\u2019s pliers with P = 150 N on a 180 mm handle arm and the jaws deliver F = 450 N, three times the effort, without a single reaction being computed. Turn the register\u2019s screw jack with 63.662 N on a 150 mm handle and 10 kN of table climbs 6 mm per turn. Virtual work prices each of these exchanges in one line, because a machine in equilibrium under the ideal reading satisfies exactly the same law the single body did.' },
  { kind: 'para', text: 'The law behind every one of those numbers is the ideal-machine equation F·δ_f = W·δ_w: the effort times the motion where it acts balances the load times the motion where IT acts. Everything else is geometry — the ratio of the two motions fixes the ratio of the two forces, so a machine is a force transformer with motion as the currency it pays in. The pliers move their jaw a third of the handle-tip\u2019s sweep and multiply the force by three; the screw jack\u2019s handle sweeps 2πr = 942.478 mm per turn while the table rises 6 mm, a 157.08-to-1 motion ratio that becomes a 157.08-to-1 force ratio in reverse. What you gain in force you pay in motion, to the last digit, and section 1 makes that trade law-grade.' },
  { kind: 'para', text: 'The route is the bench order. Section 1 states the ideal-machine law and its honest bookkeeping. Section 2 works the two linkage machines — the pliers and the pulley-crank — by reading virtual-displacement ratios first and forces second. Section 3 prices the screw jack, the force transformer of the first rank, and closes its ledger with the work balance: the 500 N table raised 6 mm in one turn costs exactly 3 J, every millijoule accounted. Section 4 then admits the tax collector — friction — and shows the register jack\u2019s effort jump from the ideal 63.661977 N to the actual 1064.339557 N at e = 0.060. Sections 5 and 6 finish the toolkit: why internal forces in a linked-body chain cancel pairwise, and how couples and springs ride the same δU = 0 bookkeeping.' },
]

/* ---------- body figures F4, F1, F2, F3 (sec1-sec3); F5/F6 ride with sec4-sec5 ---------- */

/* F4 — the ideal-machine law: gain force, pay motion (pliers ratio 180/60, true 3:1) */
const mech6BF4 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(360, 40, 'the ideal machine law: gain force, pay motion', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BDim(90, 150, 360, 150, 'a = 180 mm', c62.mid))
  b.push(mech6BDim(360, 150, 450, 150, 'b = 60 mm', c62.mid))
  b.push(mech6BLine(90, 210, 450, 210, c62.ink, 5))
  b.push(mech6BPin(360, 210, 9))
  /* effort arrow 50 px for 150 N (1 px per 3 N); load arrow 150 px for 450 N */
  b.push(mech6BArrow(90, 218, 90, 268, c62.amber, 2.4))
  b.push(mech6BTxt(102, 252, 'P = 150 N', 12, c62.amber, 'start', '700'))
  b.push(mech6BArrow(450, 218, 450, 368, c62.teal, 3))
  b.push(mech6BTxt(462, 300, 'F = 450 N', 12.5, c62.teal, 'start', '700'))
  /* motion arcs at the same delta-theta: arc lengths 270·(15°) vs 90·(15°), true 3:1 */
  b.push(mech6BArc(360, 210, 270, Math.PI, Math.PI * 1.0833, c62.amber, 1.8, '5 4'))
  b.push(mech6BTxt(58, 300, 'δ_h = 180·δθ', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BArc(360, 210, 90, 0, -Math.PI / 12, c62.teal, 1.8, '5 4'))
  b.push(mech6BTxt(466, 246, 'δ_f = 60·δθ', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BPill(548, 130, 'gain 3× force', c62.teal))
  b.push(mech6BPill(548, 160, 'pay 3× motion', c62.amber))
  b.push(mech6BTxt(548, 200, 'the product F·δ is', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(548, 218, 'even on both sides —', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(548, 236, 'nothing comes free', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(360, 392, 'F·δ_f = W·δ_w → F/W = δ_w/δ_f: the pliers gain 3× force (150 N → 450 N) and pay 3× motion', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(720, 408, 'The ideal machine law as a force versus motion trade: a lever with a 180 millimetre handle arm and a 60 millimetre jaw arm gains three times the force from 150 to 450 newtons and pays three times the motion', b.join(''))
}

/* F1 — the pliers linkage (W5): arms 180/60 true to scale at 1.15 px/mm, F = 450 N jaw */
const mech6BF1 = (): string => {
  const b: string[] = []
  const px = 300, py = 240
  const ax = px + 207 * Math.cos(Math.PI * 5 / 6), ay = py - 207 * Math.sin(Math.PI * 5 / 6)
  const bx = px + 69 * Math.cos(-Math.PI / 6), by = py - 69 * Math.sin(-Math.PI / 6)
  b.push(mech6BTxt(370, 40, 'the pliers as a virtual-work machine: read the ratio, then the force', 12.5, c62.ink, 'middle', '700'))
  /* the second half, dashed: pliers are two mirrored levers on one pivot */
  b.push(mech6BLine(px, py, px + 207 * Math.cos(Math.PI * 5 / 6), py + 207 * Math.sin(Math.PI * 5 / 6), c62.faint, 3.5, '7 6'))
  b.push(mech6BLine(px, py, px + 69 * Math.cos(-Math.PI / 6), py + 69 * Math.sin(-Math.PI / 6), c62.faint, 3.5, '7 6'))
  /* the working half: handle arm a = 207 px (180 mm), jaw arm b = 69 px (60 mm) */
  b.push(mech6BLine(px, py, ax, ay, c62.ink, 6))
  b.push(mech6BLine(px, py, bx, by, c62.tealInk, 6))
  b.push(mech6BPin(px, py, 10))
  b.push(mech6BArc(px, py, 207, Math.PI * 5 / 6, Math.PI * 0.9, c62.amber, 1.8, '5 4'))
  b.push(mech6BTxt(58, 88, 'δ_h = 180·δθ', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BArc(px, py, 69, -Math.PI / 6, -Math.PI * 0.2333, c62.teal, 1.8, '5 4'))
  b.push(mech6BTxt(372, 304, 'δ_f = 60·δθ', 11.5, c62.teal, 'start', '700'))
  /* squeeze P at the handle tip (perpendicular), jaw force F at the jaw tip, arrows 1 px per 3 N */
  b.push(mech6BArrow(ax + 24, ay - 41.6, ax + 6, ay - 10.4, c62.amber, 2.6))
  b.push(mech6BPill(150, 80, 'P = 150 N', c62.amber))
  b.push(mech6BArrow(bx - 75, by + 130, bx - 10, by + 12, c62.teal, 3))
  b.push(mech6BTxt(268, 424, 'F = 450 N', 12.5, c62.teal, 'start', '700'))
  b.push(mech6BPill(34, 210, 'a = 180 mm', c62.ink))
  b.push(mech6BPill(398, 222, 'b = 60 mm', c62.teal))
  b.push(mech6BBadge(210, 190, '1', c62.amber))
  b.push(mech6BBadge(332, 256, '3', c62.teal))
  b.push(mech6BPill(520, 150, 'MA = a/b = 3', c62.teal))
  b.push(mech6BPill(520, 180, 'VR = δ_h/δ_f = 3', c62.amber))
  b.push(mech6BTxt(520, 220, 'the dashed twin is the', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(520, 238, 'second half — it mirrors', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(520, 256, 'every motion and force', 11.5, c62.mid, 'start'))
  b.push(mech6BTxt(370, 438, 'F·δ_f = P·δ_h → F = P·a/b = 150·180/60 = 450 N (MA = VR = 3 for the ideal machine)', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(740, 452, 'The pliers linkage with virtual rotation arcs: a 180 millimetre handle arm and a 60 millimetre jaw arm true to scale about one pivot, hand force 150 newtons, jaw force 450 newtons, mechanical advantage 3', b.join(''))
}

/* F2 — the pulley-crank (W6): crank 2 ft at 55 px/ft, rope deltas δ1 = 2, δ2 = 1, δ4 = 0.5 ft·δθ */
const mech6BF2 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(370, 30, 'the pulley-crank: read the deltas, then the force', 12.5, c62.ink, 'middle', '700'))
  /* LEFT: the 2 ft crank with the pin motion arc */
  b.push(mech6BDim(110, 268, 220, 268, '2 ft', c62.mid))
  b.push(mech6BLine(110, 300, 220, 300, c62.ink, 5))
  b.push(mech6BPin(110, 300, 8))
  b.push(mech6BDot(220, 300, c62.ink, 4))
  b.push(mech6BArc(110, 300, 110, 0, -Math.PI * 14 / 180, c62.amber, 1.8, '5 4'))
  b.push(mech6BTxt(240, 332, 'δ₁ = 2 ft·δθ', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BArrow(220, 308, 220, 356, c62.amber, 2.4))
  b.push(mech6BTxt(220, 376, 'P = 100 lb', 12, c62.amber, 'middle', '700'))
  /* rope 1 from the crank pin feeds the hoist (schematic) */
  b.push(mech6BLine(230, 294, 470, 206, c62.mid, 1.8, '6 4'))
  b.push(mech6BTxt(288, 266, 'rope 1 from the crank pin', 11, c62.mid, 'start'))
  /* RIGHT: ceiling, floating pulley, W, and the two rope deltas */
  b.push(mech6BLine(400, 58, 650, 58, c62.ink, 2))
  b.push(mech6BHatch(415, 58, 635, 70, c62.mid, 9))
  b.push(mech6BLine(470, 60, 484, 176, c62.ink, 1.8))
  b.push(mech6BLine(516, 176, 600, 60, c62.ink, 1.8))
  b.push(mech6BDot(601, 58, c62.ink, 3.5))
  b.push(mech6BCirc(500, 184, 24, c62.panel, c62.teal, 3))
  b.push(mech6BLine(500, 150, 500, 116, c62.amber, 1.8, '4 4'))
  b.push(mech6BArrow(500, 128, 500, 112, c62.amber, 1.6))
  b.push(mech6BTxt(514, 128, 'δ₂ (pulley rise)', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BLine(500, 208, 500, 244, c62.ink, 2))
  b.push(mech6BRect(458, 244, 84, 48, c62.panel, c62.ink, 2))
  b.push(mech6BTxt(500, 273, 'W = 400 lb', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BLine(560, 300, 560, 258, c62.teal, 1.8, '4 4'))
  b.push(mech6BArrow(560, 270, 560, 254, c62.teal, 1.6))
  b.push(mech6BTxt(572, 282, 'δ₄ = 0.5 ft·δθ = δ₂/2', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BTxt(330, 124, 'δ₄/δ₁ =', 11.5, c62.orange, 'middle', '700'))
  b.push(mech6BBadge(262, 196, '0.25', c62.orange, 16))
  b.push(mech6BTxt(370, 415, 'P·δ₁ = W·δ₄ → P = 400·0.5/2 = 100 lb', 12.5, c62.ink, 'middle', '700'))
  return mech6BSvg(740, 430, 'The pulley-crank schematic: a 2 foot crank whose pin sweeps delta 1 of 2 feet times delta theta, a floating pulley whose rope end sees delta 4 of 0.5 feet times delta theta, ratio 0.25, effort 100 pounds for a 400 pound load', b.join(''))
}

/* F3 — the screw jack cross-section (W7): pitch 6 mm, handle 150 mm, W = 10 kN (0.9 px/mm) */
const mech6BF3 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(350, 36, 'the screw jack: W·p/(2πr) — the force transformer of the first rank', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BLine(150, 402, 520, 402, c62.ink, 2.5))
  b.push(mech6BHatch(160, 402, 510, 414, c62.mid, 12))
  b.push(mech6BPoly([[250, 402], [450, 402], [428, 364], [272, 364]], c62.panel, c62.ink, 2))
  b.push(mech6BRect(300, 296, 100, 68, c62.panel, c62.ink, 2))
  b.push(mech6BRect(310, 282, 80, 14, c62.panel2, c62.teal, 1.8))
  b.push(mech6BRect(330, 172, 40, 110, c62.white, c62.ink, 2))
  for (let i = 0; i < 8; i++) b.push(mech6BLine(330, 184 + i * 12, 370, 184 + i * 12, c62.mid, 1.2))
  b.push(mech6BDim(382, 184, 382, 196, 'p = 6 mm', c62.amber))
  b.push(mech6BDim(376, 216, 436, 216, 'r = 150 mm', c62.mid))
  b.push(mech6BLine(245, 186, 455, 186, c62.ink, 4.5))
  b.push(mech6BDot(455, 186, c62.ink, 4))
  b.push(mech6BArrow(455, 194, 455, 250, c62.amber, 2.6))
  b.push(mech6BTxt(467, 226, 'P = 63.662 N ideal', 11.5, c62.amber, 'start', '700'))
  b.push(mech6BRect(262, 118, 176, 54, c62.panel, c62.ink, 2))
  b.push(mech6BTxt(350, 150, 'W = 10 kN', 13, c62.ink, 'middle', '700'))
  b.push(mech6BLine(318, 170, 318, 130, c62.teal, 1.6, '4 4'))
  b.push(mech6BArrow(318, 142, 318, 126, c62.teal, 1.6))
  b.push(mech6BTxt(160, 112, 'one turn = 6 mm rise', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BTxt(560, 166, 'the ideal price —', 11, c62.mid, 'start'))
  b.push(mech6BTxt(560, 184, 'friction taxes it in §4', 11, c62.mid, 'start'))
  b.push(mech6BTxt(350, 428, 'handle work per turn = P·2πr = 63.661977 × 942.478 mm = 60000 mJ', 11.5, c62.ink, 'middle', '600'))
  b.push(mech6BTxt(350, 444, '= lift 10000 N × 6 mm ✓ (the 500 N table: 500 × 6 mm = 3000 mJ = 3 J)', 11.5, c62.mid, 'middle'))
  return mech6BSvg(700, 452, 'The screw jack cross section: a 10 kilonewton load on a screw of 6 millimetre pitch turned by a 150 millimetre handle with ideal effort 63.662 newtons, one turn raising the load 6 millimetres', b.join(''))
}

/* ================= SEC 1 ================= */

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'Machines as force multipliers: the ideal-machine law' },
  { kind: 'para', text: 'Take any bench machine with one degree of freedom — squeeze the pliers through a small angle δθ, turn the jack handle through δθ, crank the pulley drum through δθ — and suppose it ideal: frictionless pins, light links, no spring stored anywhere. Give the effort point F a virtual motion δ_f in its own direction and the load point W the motion δ_w the mechanism forces on it, and the principle of virtual work reads the whole machine in one line: δU = F·δ_f − W·δ_w = 0, or $F\\,\\delta_f = W\\,\\delta_w$. No pin reactions appear, because the support motions are zero; no member weights appear, because the ideal reading ignores them. The law says the effort-work term and the load-work term are equal and opposite — the machine is a work-balance device before it is anything else.' },
  { kind: 'para', text: 'Rearrange it and the trade appears: F/W = δ_w/δ_f. The force ratio equals the INVERSE motion ratio, so mechanical advantage MA = W/F and velocity ratio VR = δ_f/δ_w coincide exactly for the ideal machine — the pliers\u2019 VR of 180/60 = 3 is simultaneously their MA of 3, and the jack\u2019s VR of 942.478/6 = 157.08 is the same 157.08 by which it multiplies handle force into table force. That is the deepest sentence in this lesson: a machine does not create work, it EXCHANGES force for motion at a geometric exchange rate. Figure F4 draws the pliers\u2019 trade true to scale — the effort arrow is 50 px for 150 N, the jaw arrow 150 px for 450 N, and the motion arcs at the same δθ shrink 3-to-1 going the other way.' },
  { kind: 'figure', caption: 'F4 — the ideal-machine law as a trade: the pliers gain 3× force (150 N → 450 N) and pay exactly 3× motion; the arrows and the motion arcs are both true to scale, in opposite directions', svg: mech6BF4() },
  { kind: 'para', text: 'The bookkeeping is honest to the millijoule, and the screw jack is the cleanest ledger in the chapter. One turn of the handle sweeps an arc of 2πr = 2π·150 = 942.478 mm at the effort point while the nut advances one pitch, 6 mm, at the load point. The ideal law then hands you the effort for free: P = W·p/(2πr) = 10000·6/942.478 = 63.661977 N, and the check is the work product 63.661977 × 942.478 = 60000 mJ against 10000 × 6 = 60000 mJ — term for term, nothing lost. For the smaller witness, the 500 N table raised one turn costs 500 × 6 mm = 3000 mJ = 3 J, and any handle geometry that delivers 3 J of work to it ideally has paid exactly 3 J of effort work.' },
  { kind: 'para', text: 'Why reach for this instead of the reaction-by-reaction method of chapter 5? Because the virtual read needs only GEOMETRY. To find the pliers\u2019 jaw force by free bodies you would cut the pivot, guess two pin-reaction components, and solve; by virtual work you divide two arm lengths. Every machine question of the form \u201cwhat effort holds this load\u201d is one motion-ratio reading away from its answer, and the ratio comes from kinematics alone — arms, rope wraps, thread pitch — before any force is named. The ideal tag carries a debt, though: real pins rub and real threads bite, and section 4 prices that tax at a factor of 16.7 on the register jack.' },
  { kind: 'formula', name: 'the ideal-machine law', latex: 'F\\,\\delta_f = W\\,\\delta_w', note: 'effort times its virtual motion balances load times its virtual motion; F/W = δ_w/δ_f — force ratio is the inverse motion ratio, so MA = VR ideally.' },
]

/* ================= SEC 2 ================= */

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'Two linkage machines: the pliers and the pulley-crank' },
  { kind: 'para', text: 'The pliers are two levers mirror-paired on one pivot, and the whole solution is two ratio readings. Read the geometry first: squeeze through δθ and the handle tip sweeps δ_h = a·δθ with a = 180 mm while the jaw tip sweeps δ_f = b·δθ with b = 60 mm — same pivot, same δθ, arms 3-to-1. Now name the forces: hand P = 150 N at the handle tip, jaw force F at the jaw tip, and the ideal law F·δ_f = P·δ_h prices it instantly: F = P·δ_h/δ_f = P·a/b = 150·180/60 = 450 N. Figure F1 shows both arms true to scale with the virtual-rotation arcs — 43 px of arc at the handle against 14 px at the jaw for the same 12° of twist, the 3-to-1 motion price drawn honestly. The jaws grip three times as hard as the hand squeezes, and no pin reaction ever entered the ledger.' },
  { kind: 'figure', caption: 'F1 — the pliers linkage (arms 180/60 true to scale): the same δθ sweeps the handle tip 180·δθ and the jaw tip 60·δθ, so F = P·a/b = 150·180/60 = 450 N; the dashed twin is the pliers\u2019 mirrored second half', svg: mech6BF1() },
  { kind: 'example', title: 'The pliers, end to end', steps: [
    'Read the geometry first: one degree of freedom, a squeeze angle δθ; the handle tip sweeps δ_h = 180·δθ and the jaw tip sweeps δ_f = 60·δθ — the arms a = 180 mm and b = 60 mm fix both.',
    'Now, the ideal law: F·δ_f = P·δ_h with P = 150 N, so F = P·δ_h/δ_f = P·a/b = 150·180/60.',
    'Then, F = 450 N — the jaws deliver three times the hand force.',
    'So, the cross-check by work: 450·(60·δθ) = 150·(180·δθ) term for term — the ledger balances at every squeeze angle.',
    'Hence, F = 450 N with MA = a/b = 3, priced without computing a single pin reaction.',
  ], answer: 'F = 450 N (MA = a/b = 180/60 = 3)' },
  { kind: 'para', text: 'The pulley-crank is the same method wearing rope. The register machine: W = 400 lb raised by an effort P applied on a 2 ft crank, with the rope running through a floating pulley on its way to the load. Read the deltas: the crank pin sweeps δ₁ = 2 ft·δθ; the rope train halves the motion once to δ₂ = 1 ft·δθ at the floating pulley, and the floating pulley halves it again — δ₄ = δ₂/2 = 0.5 ft·δθ at the rope end that carries the load. The virtual-delta ratio is δ₄/δ₁ = 0.5/2 = 0.25, and the ideal law P·δ₁ = W·δ₄ hands over P = 400·0.5/2 = 100 lb. A 100 lb effort on the crank holds a 400 lb load: four-to-one force gain, four-to-one motion price, the same even ledger as the pliers.' },
  { kind: 'figure', caption: 'F2 — the pulley-crank by virtual deltas: the crank pin sweeps δ₁ = 2 ft·δθ, the floating pulley\u2019s rope end sees δ₄ = δ₂/2 = 0.5 ft·δθ, ratio 0.25 — so P·δ₁ = W·δ₄ gives P = 100 lb for W = 400 lb (schematic rope routing)', svg: mech6BF2() },
  { kind: 'example', title: 'The pulley-crank by virtual deltas', steps: [
    'Read the motions first: the crank pin sweeps δ₁ = 2 ft·δθ; the rope train halves the motion once to δ₂ = 1 ft·δθ at the floating pulley, and the floating pulley halves it again, δ₄ = δ₂/2 = 0.5 ft·δθ at the rope end carrying W.',
    'Now, the ratio: δ₄/δ₁ = 0.5/2 = 0.25 — the load-side motion is a quarter of the crank-pin motion.',
    'Then, the ideal law P·δ₁ = W·δ₄ gives P = W·δ₄/δ₁ = 400·0.5/2 = 100 lb.',
    'So, the cross-check by work: 100·2 = 200 ft·lb per radian of effort work against 400·0.5 = 200 ft·lb of load work — even, as always.',
    'Hence, P = 100 lb raises 400 lb: a 4-to-1 force gain bought with a 4-to-1 motion price.',
  ], answer: 'P = 100 lb (δ₄/δ₁ = 0.25)' },
  { kind: 'para', text: 'The shared moral of the two machines is the order of operations: motions FIRST, forces second. The delta ratios came from pure geometry — arm lengths and rope wraps — with the load not yet named, and that is why the method is called VIRTUAL work: the displacements are imaginary, chosen small and consistent with the constraints, and only their ratio survives into the answer. It also explains the method\u2019s reach: any one of the four quantities F, W, δ_f, δ_w falls out once the other three are known, so the same one-line law answers \u201cwhat effort holds it\u201d, \u201cwhat load can it lift\u201d, and \u201cwhat motion ratio does it need\u201d with equal ease. The bench translation: before you pull harder, count how much rope you must take in.' },
]

/* ================= SEC 3 ================= */

const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The screw jack: W·p/(2πr) and the 3 J ledger' },
  { kind: 'para', text: 'A screw is an inclined plane wrapped around a cylinder, and the jack is the bench\u2019s mightiest force transformer per kilogram of hardware. The geometry is two motions per turn: the handle point sweeps a full circle of arc 2πr = 2π·150 = 942.478 mm, while the nut — and the table riding on it — advances exactly one pitch, p = 6 mm. The ideal law P·δ_f = W·δ_w with δ_f = 2πr and δ_w = p gives the register formula directly: P = W·p/(2πr) = 10000·6/(2π·150) = 63.661977 N, quoted at 3dp as 63.662 N. Sixty-three newtons of wrist — about the weight of a filled coffee mug — holding ten kilonewtons of table, a 157.08-to-1 exchange bought with nothing but thread geometry.' },
  { kind: 'figure', caption: 'F3 — the screw jack cross-section: pitch p = 6 mm, handle radius r = 150 mm (handle arc 942.478 mm per turn), W = 10 kN; the ideal effort P = W·p/(2πr) = 63.662 N raises the table 6 mm per turn', svg: mech6BF3() },
  { kind: 'para', text: 'The work balance is the screw\u2019s second act, and it is where the ledger discipline pays. The register\u2019s table witness: a uniform 500 N load raised by one turn of the jack — one pitch, 6 mm of rise. The lift work is W·h = 500 × 6 mm = 3000 mJ = 3 J, and ideally the handle pays exactly that: effort times arc for whatever handle carries the job. For the full 10 kN jack the ledger closes at scale: 63.661977 N × 942.478 mm = 60000 mJ against 10000 N × 6 mm = 60000 mJ, term for term. Nothing was lost because δU = 0 counts work pairs, not force pairs — the screw merely converts a big force through a small motion into a small force through a big motion, and the products match by construction.' },
  { kind: 'para', text: 'Why call the screw the transformer of the first rank? Because its motion ratio is a design FREQUENCY you dial directly: fine pitch buys enormous advantage (a 1 mm thread on the same handle would push the ratio to 942.5), coarse pitch buys speed. No linkage of practical size reaches 157-to-1 in one stage — the pliers managed 3, the pulley train 4 — and the screw does it inside a housing the size of a fist. The same geometry gives the screw its second superpower, self-locking: with a lead angle as shallow as the register\u2019s λ = 0.365°, the thread cannot back-drive under load, which is why a jack holds the car when your hand leaves the handle. The friction treatment of that claim is section 4\u2019s business.' },
  { kind: 'para', text: 'The honest read before the tax: the ideal 63.662 N is a LOWER bound — the price of the lift before friction takes its cut, and the cut here will be savage (sixteen times, as it turns out). It is also the number every efficiency claim is measured against, which is exactly why the ideal machine law matters: e is meaningless without the ideal to divide by. Virtual work prices the perfect machine; the mechanic\u2019s hand then pays the real one. Keep both numbers — 63.661977 N ideal and the 3 J table ledger — because section 4 reuses them as the baseline of the friction tax.' },
  { kind: 'example', title: 'The screw jack and the 3 J ledger', steps: [
    'Read the screw geometry: handle radius r = 150 mm, so one full turn sweeps 2πr = 942.477796 mm of handle arc while the nut advances one pitch, p = 6 mm.',
    'Now, the ideal effort: P·2πr = W·p gives P = W·p/(2πr) = 10000·6/(2π·150) = 63.661977 N (63.662 at 3dp).',
    'Then, the work balance for the 500 N table raised one turn: W·h = 500 × 6 mm = 3000 mJ = 3 J — and for the full jack, 63.661977 × 942.478 mm = 60000 mJ = 10000 × 6 mm.',
    'So, the ledger closes to the millijoule: the ideal screw wastes nothing because δU = 0 prices every motion pair, not every force pair.',
    'Hence, P = 63.662 N ideal, motion ratio 942.478/6 = 157.08, and the 500 N table\u2019s one-turn lift costs exactly 3 J.',
  ], answer: 'P = 63.661977 N (63.662); work balance 3000 mJ = 3 J for the 500 N table at 6 mm' },
]

/* ---------- body figures F6, F5 (sec4-sec5) ---------- */

/* F6 — the friction tax bar pair (W8): ideal 63.661977 N vs actual 1064.339557 N at 0.45 px/N */
const mech6BF6 = (): string => {
  const b: string[] = []
  const s = 0.45
  const wI = 63.661977 * s /* 28.6 px */, wA = 1064.339557 * s /* 479.0 px */
  b.push(mech6BTxt(350, 36, 'the friction tax, drawn true to scale (0.45 px per newton)', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BPill(430, 108, 'e = 0.060', c62.red))
  b.push(mech6BPill(430, 84, 'friction tax = 1/e = 16.7×', c62.red))
  b.push(mech6BTxt(180, 135, 'ideal (δU = 0)', 12, c62.ink, 'end', '700'))
  b.push(mech6BRect(190, 110, wI, 40, c62.teal, c62.tealInk, 1.5))
  b.push(mech6BTxt(190 + wI + 8, 135, '63.661977 N', 12, c62.teal, 'start', '700'))
  b.push(mech6BTxt(180, 205, 'actual (μ = 0.10)', 12, c62.ink, 'end', '700'))
  b.push(mech6BRect(190, 180, wA, 40, c62.red, c62.ink, 1.5))
  b.push(mech6BTxt(190 + wA - 8, 205, '1064.339557 N', 12, c62.white, 'end', '700'))
  b.push(mech6BLine(190, 240, 660, 240, c62.mid, 1.5))
  b.push(mech6BTxt(190, 258, '0', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 250 * s, 258, '250', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 500 * s, 258, '500', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 750 * s, 258, '750', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(190 + 1000 * s, 258, '1000 N', 10.5, c62.mid, 'middle'))
  b.push(mech6BTxt(350, 300, 'virtual work prices the IDEAL effort at 63.661977 N; friction multiplies it by 1/e = 16.7 → 1064.339557 N', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(700, 316, 'The friction tax as two true-to-scale bars: the ideal jack effort of 63.661977 newtons against the actual effort of 1064.339557 newtons at mu 0.10, efficiency 0.060, a 16.7 times tax', b.join(''))
}

/* F5 — the linked-body chain: three two-force links, internal pin forces cancel pairwise */
const mech6BF5 = (): string => {
  const b: string[] = []
  const A: [number, number] = [100, 190], B: [number, number] = [250, 150], C: [number, number] = [420, 215], D: [number, number] = [580, 175]
  b.push(mech6BTxt(370, 32, 'a linked-body chain: internal forces cancel pairwise', 12.5, c62.ink, 'middle', '700'))
  /* the wall */
  b.push(mech6BLine(90, 90, 90, 280, c62.ink, 2.5))
  for (let y = 110; y <= 270; y += 40) b.push(mech6BLine(90, y, 78, y, c62.mid, 1.4))
  /* the three links */
  b.push(mech6BLine(A[0], A[1], B[0], B[1], c62.ink, 5))
  b.push(mech6BLine(B[0], B[1], C[0], C[1], c62.ink, 5))
  b.push(mech6BLine(C[0], C[1], D[0], D[1], c62.ink, 5))
  b.push(mech6BPin(A[0], A[1], 8))
  b.push(mech6BPin(B[0], B[1], 8))
  b.push(mech6BPin(C[0], C[1], 8))
  b.push(mech6BDot(D[0], D[1], c62.ink, 4.5))
  b.push(mech6BTxt(100, 212, 'A', 12, c62.ink, 'middle', '700'))
  b.push(mech6BTxt(250, 130, 'B', 12, c62.ink, 'middle', '700'))
  b.push(mech6BTxt(420, 244, 'C', 12, c62.ink, 'middle', '700'))
  b.push(mech6BTxt(600, 162, 'D', 12, c62.ink, 'middle', '700'))
  /* the external load: the only force whose virtual work survives */
  b.push(mech6BArrow(580, 184, 580, 246, c62.teal, 2.6))
  b.push(mech6BTxt(580, 266, 'load W', 12.5, c62.teal, 'middle', '700'))
  /* the action-reaction pairs at B and C: equal, opposite, SAME point */
  b.push(mech6BArrow(B[0], B[1], B[0] - 40, B[1] + 10.6, c62.amber, 2))
  b.push(mech6BArrow(B[0], B[1], B[0] + 40, B[1] - 10.6, c62.amber, 2))
  b.push(mech6BTxt(214, 142, 'R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BTxt(288, 132, '−R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BArrow(C[0], C[1], C[0] - 40, C[1] + 10.6, c62.amber, 2))
  b.push(mech6BArrow(C[0], C[1], C[0] + 40, C[1] - 10.6, c62.amber, 2))
  b.push(mech6BTxt(384, 240, 'R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BTxt(458, 230, '−R', 11.5, c62.amber, 'middle', '700'))
  b.push(mech6BPill(470, 90, 'two-force members: force along each axis', c62.ink))
  b.push(mech6BPill(470, 118, 'pin forces never enter δU = 0', c62.amber))
  b.push(mech6BTxt(470, 148, 'equal magnitude · opposite direction', 11, c62.mid, 'start'))
  b.push(mech6BTxt(566, 166, 'same point · zero relative motion', 11, c62.mid, 'end'))
  b.push(mech6BTxt(370, 312, 'δU = Σ external work only: the pairs R, −R cancel at every pin — Newton\u2019s third law does the bookkeeping', 12, c62.ink, 'middle', '600'))
  return mech6BSvg(740, 326, 'A linked body chain of three two-force links from a wall to a load: at each interior pin the action and reaction pair is equal and opposite at the same point, so only the external load survives the virtual work sum', b.join(''))
}

/* ================= SEC 4 ================= */

const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Real machines: the friction tax and the efficiency ledger' },
  { kind: 'para', text: 'Friction enters the screw through the same incline that built it. The thread’s lead angle is the incline’s slope: λ = atan(p/(2πr)) = atan(6/942.478) = 0.365° at 3dp — a ramp barely off the horizontal, which is why the jack multiplies force so violently. Rubbing adds the friction angle φ = atan(μ), and with μ = 0.10 the register reads φ = 5.711°. Raising the load now needs effort proportional to tan(λ + φ) instead of tan λ, so the actual effort is the ideal effort divided by the efficiency e = tan λ/tan(λ + φ) = tan(0.365°)/tan(6.076°) = 0.060 at 3dp — 0.059814 at 6dp on the full-precision angles. Every one of those angles came from geometry and one coefficient; no new mechanism was introduced, only a tax rate.' },
  { kind: 'para', text: 'Now the number that stops the bench cold. The register jack’s actual effort is P_actual = P_ideal/e = 63.661977/0.059814 = 1064.339557 N at 6dp — a 16.7× friction tax on the ideal machine, drawn true to scale in figure F6. Read e = 0.060 honestly: of every joule the handle pays, roughly six percent lifts the load and ninety-four percent heats the threads. The 3 J table ledger of section 3 now costs the hand about 3/0.059814 ≈ 50.2 J of work — the load still rises exactly 6 mm per turn, because friction changes the PRICE of motion, never the motion itself. That is the sentence to carry: kinematics is friction-free; only the bill knows μ.' },
  { kind: 'figure', caption: 'F6 — the friction tax as a true-to-scale bar pair: ideal 63.661977 N against actual 1064.339557 N at μ = 0.10; e = tan λ/tan(λ + φ) = 0.060, so the tax is 1/e = 16.7×', svg: mech6BF6() },
  { kind: 'para', text: 'The honest read cuts both ways. Virtual work priced the IDEAL machine — 63.661977 N for 10 kN — and that ideal number is not a fantasy but the denominator of every efficiency claim: e is meaningless without it. Friction then taxes the price, not the geometry. And the same friction that taxes you pays you back in security: φ = 5.711° is more than fifteen times λ = 0.365°, so the thread cannot back-drive — release the handle and the jack holds its 10 kN without a ratchet. Shallow lead angles buy self-locking at the cost of efficiency; a fast, efficient screw (λ approaching or exceeding φ) must be treated as a brake-free machine that will run backward under load.' },
  { kind: 'para', text: 'The exam discipline is a three-step chant, and it reuses numbers you already own. Compute the IDEAL effort first by the pure virtual-work law (63.662 N here — kinematics only, no μ needed). Compute the efficiency from the two angles (e = tan λ/tan(λ + φ) = 0.060). Then divide: actual = ideal/e = 1064.339557 N, quoted to 6dp because the division is where irrational precision lives. Quote the ideal at 3dp (63.662), the efficiency at 3dp (0.060), and keep the actual at 6dp — mixing the roundings is the classic silent error, and the 16.7× factor between them is the examiner\u2019s favourite sanity check.' },
  { kind: 'example', title: 'The friction tax, end to end', steps: [
    'Read the angles: lead angle λ = atan(p/(2πr)) = atan(6/942.478) = 0.365°, and with μ = 0.10 the friction angle φ = atan(0.10) = 5.711°.',
    'Now, the efficiency: e = tan λ/tan(λ + φ) = tan(0.365°)/tan(6.076°) = 0.060 at 3dp (0.059814 at 6dp on the full-precision angles).',
    'Then, the actual effort: P_actual = P_ideal/e = 63.661977/0.059814 = 1064.339557 N — a 16.7× friction tax on the ideal machine.',
    'So, the honest read: the load still rises 6 mm per turn, but the handle pays 3 J/0.059814 ≈ 50.2 J for the 500 N table\u2019s lift — kinematics unchanged, price taxed.',
    'Hence, ideal 63.661977 N, actual 1064.339557 N, e = 0.060 — the ideal law with the friction wedge rotated in.',
  ], answer: 'P_actual = 1064.339557 N (e = 0.060; ideal 63.661977 N; tax 16.7×)' },
]

/* ================= SEC 5 ================= */

const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Linked bodies: the pairwise cancellation' },
  { kind: 'para', text: 'A real machine is rarely one body — it is a CHAIN of bodies pinned, slung and threaded together, and the principle of virtual work handles the whole chain in one sweep. Apply δU = 0 to each member separately and add the equations: every internal pin force then appears exactly twice, once on each of the two members it connects, equal in magnitude and opposite in direction, acting at the SAME point in space with zero relative motion. Equal force, opposite force, same displacement — the two work terms cancel term for term, no matter how complicated the mechanism. Newton\u2019s third law does the bookkeeping, and the ledger that survives contains only external loads and support forces whose points of action actually move.' },
  { kind: 'para', text: 'Figure F5 shows the canonical reduction: a three-link chain from a wall to a load. Each link is a two-force member — pins at its ends only, no lateral load — so each carries its force along its own axis and has NO work term of its own beyond the pin motions. The interior pins B and C each host an action-reaction pair (R, −R in the figure), and the wall pin A cannot work because the wall does not move. The entire virtual-work statement collapses to the single external term W·δ_w — which is exactly the treatment the pliers got in section 2: their pivot reaction, the most complicated force in the drawing, earned zero lines in the ledger because it never moved.' },
  { kind: 'figure', caption: 'F5 — the pairwise cancellation: three two-force links carry the load; the R, −R pairs at pins B and C work against each other at the same moving point and cancel, leaving only W in the ledger', svg: mech6BF5() },
  { kind: 'para', text: 'The discipline that makes the cancellation automatic is consistency of the virtual displacements. The imagined δθ must bend the chain without tearing it: pins stay pinned, ropes stay taut, slots keep guiding — every constraint honoured, or a force that should cancel starts doing phantom work. Done right, the method is shorter than any free-body ladder: the chapter 5 treatment of a three-member frame would cut two pins and solve four unknowns, while the virtual read sums external work terms and stops. Done wrong — a δ that separates a pin — the sums answer a mechanism that does not exist, which is why every solution here states its one degree of freedom before naming a single force.' },
  { kind: 'para', text: 'When does the chain view earn its keep? Whenever member FORCES are not the question — effort versus load is. Member weights and springs riding inside the chain enter individually as work terms (section 6\u2019s couple and spring forms), and multi-force members join the sum like any other body; the cancellations still happen at every pin. The honest boundary: if the question IS the internal forces — which link, which stress — virtual work gives the machine\u2019s overall exchange, and the chapter 5 frame analysis takes over for the member-by-member detail. The two methods are complements, not rivals: one prices the machine, the other dissects it.' },
]

/* ================= SEC 6 ================= */

const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Couples, springs, and the machine census' },
  { kind: 'para', text: 'Two more work terms finish the toolkit, and the first is the couple. A pure moment M does no work through a translation, but through a rotation it delivers δU = M·δθ — the rotational twin of F·δ_f, and the natural currency of cranks, wrenches and shafts. The 6.1 register\u2019s couple is the calibration witness: M = 45 N·m working through a virtual twist δθ = 0.02 rad deposits δU = 45 × 0.02 = 0.9 J, positive when the couple drives the rotation and negative when it resists. In machine terms a couple on the input shaft trades against the load exactly as a force did on the pliers handle — same law, rotational dress: M·δθ = W·δ_w.' },
  { kind: 'para', text: 'The second term is the spring, and its sign is where marks are won and lost. A spring stretched or compressed against its stiffness k resists with force k·x, so the work DONE BY the spring through an extension δx is δU = −k·x·δx — negative while you deform it, positive when it returns. Integrating collects the stored energy: U_spring = ½k·x², recoverable in full for an ideal spring. The bench witness: k = 2.5 N/mm compressed to x = 30 mm stores ½·2.5·30² = 1125 N·mm = 1.125 J and pushes back with k·x = 75 N at that seat — and in a δU = 0 machine equation the spring\u2019s term simply rides alongside the force and couple terms, its sign announcing whether it is banking energy or spending it.' },
  { kind: 'para', text: 'The machine census, then — when does virtual work beat reaction-by-reaction? It wins outright on one-degree-of-freedom machines where the question is effort versus load: the pliers, the pulley-crank and the screw jack each collapsed to one motion-ratio reading and one line of arithmetic, where the frame method would have chased pin forces through every member. It still wins when couples or springs join the machine — their δU = M·δθ and −k·x·δx terms slot into the same single equation. It ties on static frames with no motion story, and it hands over entirely when the question turns to internal member forces. The rule of thumb is a DOF count: one virtual displacement per degree of freedom, one δU = 0 equation per displacement — no more, no less.' },
  { kind: 'para', text: 'The chapter\u2019s whole argument fits on a bench tag. δU = 0 prices any ideal machine in one line, with the force ratio as the inverse motion ratio — the pliers\u2019 150 N becoming 450 N, the crank\u2019s 100 lb holding 400 lb, the jack\u2019s 63.662 N holding 10 kN. The deltas come first from pure geometry, forces second, and the ledger closes to the millijoule: the 500 N table\u2019s 6 mm lift is 3 J on both sides of the equation. Friction then taxes the price — e = 0.060 on the register thread, actual effort 1064.339557 N against the ideal 63.661977 N — while leaving the motion untouched. Linked chains cancel internally by Newton\u2019s third law, couples and springs speak the same work language, and the mechanic leaves the bench owing nothing: every joule named, every ratio paid.' },
]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'ideal machine', def: 'the frictionless, light-member reading of a mechanism, where δU = 0 collapses to F·δ_f = W·δ_w; it prices the exchange every real machine is then taxed against (the register jack\u2019s 63.661977 N before friction\u2019s 16.7×).' },
    { term: 'mechanical advantage', def: 'MA = W/F, the load-to-effort force ratio; ideally it equals the velocity ratio exactly — 3 for the pliers, 157.08 for the register screw jack.' },
    { term: 'velocity ratio', def: 'VR = δ_f/δ_w, the effort-motion to load-motion ratio; pure geometry (arms 180/60, handle arc 942.478 mm per 6 mm of pitch), read before any force is named.' },
    { term: 'lead angle', def: 'λ = atan(p/(2πr)) — the screw incline\u2019s slope in degrees; the register thread reads λ = 0.365°, shallow enough that friction (φ = 5.711°) makes it self-locking.' },
    { term: 'friction angle', def: 'φ = atan(μ); with μ = 0.10 the register reads φ = 5.711°. Raising effort follows tan(λ + φ), lowering follows tan(λ − φ) — and self-locking is simply λ < φ.' },
    { term: 'screw efficiency', def: 'e = tan λ/tan(λ + φ); the register jack\u2019s e = 0.060 (0.059814 at 6dp) means about 6% of the handle work lifts the load, and actual effort = ideal/e = 1064.339557 N.' },
    { term: 'floating pulley', def: 'a pulley whose axle moves with the load; it halves the rope-end motion (δ₄ = δ₂/2) and is the source of the pulley-crank\u2019s virtual-delta ratio 0.25.' },
    { term: 'two-force member', def: 'a link loaded only at its two end pins carries force along the pin axis and no moment — the three links of the chain figure, and the reason each has no work story of its own beyond its pin motions.' },
    { term: 'internal force cancellation', def: 'at every interior pin the two connected members push each other with equal and opposite forces at the SAME point; the two virtual-work terms cancel pairwise and only external loads survive in δU = 0.' },
    { term: 'virtual displacement', def: 'an imaginary, small, constraint-consistent motion used to price real forces; only its RATIO to the load\u2019s motion enters the machine law — which is why geometry alone, load unnamed, fixes the answer.' },
  ] },
]

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the ideal-machine law', latex: 'F\\,\\delta_f = W\\,\\delta_w', note: 'effort times its motion balances load times its motion; F/W = δ_w/δ_f and MA = VR ideally — the pliers\u2019 3, the jack\u2019s 157.08.' },
  { kind: 'formula', name: 'the pliers (double lever)', latex: 'F = P\\,\\frac{a}{b}', note: 'handle arm a, jaw arm b, same pivot angle δθ; at P = 150, a = 180, b = 60: F = 450 N.' },
  { kind: 'formula', name: 'the screw jack', latex: 'P = \\frac{W\\,p}{2 \\pi r}', note: 'one turn: handle arc 2πr, rise p; at W = 10 kN, p = 6 mm, r = 150 mm: P = 63.661977 N (63.662 at 3dp).' },
  { kind: 'formula', name: 'screw efficiency and the friction tax', latex: 'e = \\frac{\\tan\\lambda}{\\tan(\\lambda + \\varphi)}, \\quad P_{actual} = \\frac{P_{ideal}}{e}', note: 'λ = 0.365°, φ = 5.711° at μ = 0.10 → e = 0.060; actual = 63.661977/0.059814 = 1064.339557 N, a 16.7× tax.' },
  { kind: 'formula', name: 'the couple form', latex: '\\delta U = M\\,\\delta\\theta', note: 'a pure moment works through pure rotation; 45 N·m through 0.02 rad deposits 0.9 J.' },
  { kind: 'formula', name: 'the spring term', latex: '\\delta U = -k\\,x\\,\\delta x, \\quad U = \\tfrac{1}{2} k x^2', note: 'negative while the spring is deformed, positive as it returns; k = 2.5 N/mm at x = 30 mm banks 1.125 J.' },
]

const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the machines', items: [
    { q: 'A one-degree-of-freedom machine, read ideally by virtual work, satisfies —',
      options: [
        'F·W = δ_f·δ_w — the forces multiply the way the motions do',
        'F = W·δ_w·δ_f — the effort equals the load times the product of both motions',
        'F + W = δ_f + δ_w — forces and motions add to the same total',
        'F/W = δ_f/δ_w — the force ratio equals the motion ratio in the same direction',
        'F·δ_f = W·δ_w — effort times its motion balances load times its motion, so F/W = δ_w/δ_f',
      ], answer: 4,
      explain: 'δU = 0 with only effort and load moving forces the two work products to be equal and opposite, and the INVERSE motion ratio fixes the force ratio — option 0 multiplies forces together as if work were quadratic, option 1 has wrong units and no balance, option 2 adds quantities that must be multiplied, and option 3 is the classic direction slip: the machine that moves the effort 3× as much multiplies the force 3×, so F/W = δ_w/δ_f, not δ_f/δ_w.' },
    { q: 'The register pulley-crank: δ₁ = 2 ft·δθ at the crank pin, δ₄ = 0.5 ft·δθ at the rope end, W = 400 lb. The ideal effort is —',
      options: [
        '25 lb — the ratio squared, (0.25)² applied to 400',
        '100 lb — P = W·δ₄/δ₁ = 400·0.5/2',
        '400 lb — the rope cannot change the force the load demands',
        '1600 lb — P = W·δ₁/δ₄, the ratio turned upside down',
        '50 lb — the ratio applied twice, 400·0.25/2',
      ], answer: 1,
      explain: 'The ideal law P·δ₁ = W·δ_w reads directly: P = 400·(0.5/2) = 100 lb. Option 3 inverts the ratio and would price a machine that moves the effort a quarter as much as the load — exactly backwards. Option 0 squares a ratio that is used once, option 4 applies it one and a half times, and option 2 forgets that the effort point moves four times as far as the load, which is precisely what lets 100 lb hold 400 lb.' },
    { q: 'The register screw jack: W = 10 kN, pitch p = 6 mm, handle radius r = 150 mm. The IDEAL handle effort is —',
      options: [
        '600 N — W·p/(2π) with the handle radius dropped',
        '60000 N — the work product 60000 mJ per turn read as a force in newtons',
        '63.662 N is the ACTUAL effort once friction (μ = 0.10) is included',
        '63.662 N — P = W·p/(2πr) = 10000·6/(2π·150), the pure ideal price',
        '6.37 N — the pitch-to-arc ratio applied to the load as a tenth',
      ], answer: 3,
      explain: 'One turn sweeps 2πr = 942.478 mm of handle arc and raises the nut one pitch, 6 mm, so P = W·p/(2πr) = 63.661977 N — 63.662 at 3dp. Option 0 loses the r that carries the whole handle geometry, option 1 confuses the energy ledger (60000 mJ) with a force, option 2 mislabels the number: 63.662 N is the ideal price, and friction LIFTS it to 1064.339557 N, and option 4 slips a decimal in the same division it claims to run.' },
    { q: 'The register jack\u2019s efficiency is e = 0.060. The honest reading is —',
      options: [
        'the jack lifts only 6% of its rated load and drops the rest',
        'the ideal effort must be MULTIPLIED by 0.060 to get the actual effort',
        'about 6% of the handle work lifts the load; actual = ideal/e = 63.661977/0.059814 = 1064.339557 N, a 16.7× tax',
        'the screw holds 60% of the load per turn and loses the rest to backlash',
        'friction removes 6 mm from every turn of rise',
      ], answer: 2,
      explain: 'Efficiency divides the useful work by the paid work: e = 0.060 means the 60000 mJ of lift per turn is bought with about 1003 J at the handle, hence actual effort = ideal/e. Option 1 divides when it should divide the other way — multiplying by e would price the jack CHEAPER than ideal, impossible for friction. Options 0 and 3 invent load-loss rules no ledger supports, and option 5 corrupts the kinematics: friction changes the price, never the 6 mm rise the pitch delivers.' },
    { q: 'A three-link chain carries a load W. Why do the internal pin forces never appear in δU = 0?',
      options: [
        'each pair acts equal and opposite on the two connected members at the SAME point, so the two work terms cancel exactly',
        'they are always zero in a statically determinate chain',
        'the principle of virtual work forbids internal forces in any mechanism',
        'the supports absorb them before the equation is written',
        'they cancel only when the members happen to be collinear',
      ], answer: 0,
      explain: 'Newton\u2019s third law delivers the cancellation: the pair R, −R is equal, opposite, and acts at one shared point with zero relative motion, so R·δ − R·δ = 0 term for term. Option 1 is false — the pin forces are real and often large (they size the pins), they just do no net work. Option 2 misstates the principle, which sums ALL forces and lets the algebra cancel the pairs; option 3 confuses work bookkeeping with support reactions; and option 4 adds a collinearity condition the cancellation never needed — the geometry of the chain is irrelevant to a pair acting at the same point.' },
  ] },
]

/* ---------- solution figures S1, S2 (ride Ex5 and Ex11) ---------- */

/* S1 — the Ex5 pliers variant: arms a = 150, b = 50 true to scale (1 px/mm), F = 360 N */
const mech6BS1 = (): string => {
  const b: string[] = []
  const px = 280, py = 190
  const ax = px + 150 * Math.cos(Math.PI * 5 / 6), ay = py - 150 * Math.sin(Math.PI * 5 / 6)
  const bx = px + 50 * Math.cos(-Math.PI / 6), by = py - 50 * Math.sin(-Math.PI / 6)
  b.push(mech6BLine(px, py, px + 150 * Math.cos(Math.PI * 5 / 6), py + 150 * Math.sin(Math.PI * 5 / 6), c62.faint, 3, '7 6'))
  b.push(mech6BLine(px, py, ax, ay, c62.ink, 5))
  b.push(mech6BLine(px, py, bx, by, c62.tealInk, 5))
  b.push(mech6BPin(px, py, 9))
  b.push(mech6BDim(150, 60, 280, 60, 'a = 150 mm', c62.mid))
  b.push(mech6BDim(322, 248, 392, 248, 'b = 50 mm', c62.mid))
  b.push(mech6BArc(px, py, 150, Math.PI * 5 / 6, Math.PI * 0.9, c62.amber, 1.6, '5 4'))
  b.push(mech6BArc(px, py, 50, -Math.PI / 6, -Math.PI * 0.2333, c62.teal, 1.6, '5 4'))
  b.push(mech6BArrow(ax + 20, ay - 34.6, ax + 5, ay - 8.7, c62.amber, 2.2))
  b.push(mech6BPill(170, 72, 'P = 120 N', c62.amber))
  b.push(mech6BArrow(bx - 95, by + 82, bx - 10, by + 8.7, c62.teal, 2.6))
  b.push(mech6BTxt(130, 296, 'F = 360 N', 12, c62.teal, 'start', '700'))
  b.push(mech6BTxt(430, 130, 'δ_h/δ_f = 3', 11.5, c62.ink, 'start', '700'))
  b.push(mech6BTxt(430, 150, 'MA = 3', 11.5, c62.teal, 'start', '700'))
  b.push(mech6BTxt(430, 170, 'F = 120·150/50', 11.5, c62.mid, 'start'))
  return mech6BSvg(560, 306, 'The Ex5 pliers geometry with arms 150 and 50 millimetres true to scale about one pivot: hand force 120 newtons produces jaw force 360 newtons', b.join(''))
}

/* S2 — the Ex11 jack variant: W = 12 kN, p = 8 mm, r = 160 mm at 0.6 px/mm */
const mech6BS2 = (): string => {
  const b: string[] = []
  b.push(mech6BLine(120, 300, 480, 300, c62.ink, 2.5))
  b.push(mech6BHatch(130, 300, 470, 312, c62.mid, 10))
  b.push(mech6BPoly([[220, 300], [400, 300], [385, 272], [235, 272]], c62.panel, c62.ink, 2))
  b.push(mech6BRect(270, 222, 80, 50, c62.panel, c62.ink, 2))
  b.push(mech6BRect(280, 210, 60, 12, c62.panel2, c62.teal, 1.6))
  b.push(mech6BRect(295, 120, 30, 90, c62.white, c62.ink, 2))
  for (let i = 0; i < 6; i++) b.push(mech6BLine(295, 132 + i * 14, 325, 132 + i * 14, c62.mid, 1.2))
  b.push(mech6BDim(335, 132, 335, 146, 'p = 8 mm', c62.amber))
  b.push(mech6BLine(215, 130, 405, 130, c62.ink, 4))
  b.push(mech6BDim(390, 126, 450, 126, 'r = 160 mm', c62.mid))
  b.push(mech6BArrow(405, 138, 405, 182, c62.amber, 2.4))
  b.push(mech6BTxt(415, 164, 'P_actual = 1296.524707 N', 11, c62.amber, 'start', '700'))
  b.push(mech6BRect(250, 66, 120, 42, c62.panel, c62.ink, 2))
  b.push(mech6BTxt(310, 92, 'W = 12 kN', 12.5, c62.ink, 'middle', '700'))
  b.push(mech6BPill(450, 80, 'ideal 95.492966 N', c62.teal))
  b.push(mech6BPill(450, 108, 'λ = 0.456°, φ = 5.711°', c62.amber))
  b.push(mech6BPill(450, 136, 'e = 0.074 → tax 13.58×', c62.red))
  b.push(mech6BTxt(310, 330, 'ideal 95.492966 × 13.58 = 1296.524707 N — the Ex11 ledger, true to scale', 11.5, c62.mid, 'middle'))
  return mech6BSvg(620, 342, 'The Ex11 screw jack cross section with a 12 kilonewton load, 8 millimetre pitch and 160 millimetre handle: ideal effort 95.492966 newtons taxed to 1296.524707 newtons', b.join(''))
}

const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the machines', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the register pliers: P = 150 N squeezed on a handle arm a = 180 mm, jaw arm b = 60 mm. The jaw force?', solution: [
        'Sol. One pivot, two arms, one ratio read.',
        'Now, the virtual squeeze: δ_h = a·δθ = 180·δθ at the handle tip and δ_f = b·δθ = 60·δθ at the jaw — the motion ratio δ_h/δ_f = 180/60 = 3.',
        'Then, the ideal law F·δ_f = P·δ_h with P = 150 N gives F = P·δ_h/δ_f = 150·180/60 = 450 N.',
        'So, the work check: 450·60·δθ = 27000·δθ against 150·180·δθ = 27000·δθ — even at every squeeze angle.',
        'Hence, F = 450 N (MA = a/b = 3), with no pin reaction computed.',
      ], answer: 'F = 450 N (MA = 3)' },
      { q: 'Ex2 — the pulley-crank variant: W = 300 lb raised by an effort on the same 2 ft crank, the rope cascade unchanged (δ₁ = 2 ft·δθ, δ₄ = 0.5 ft·δθ). The effort P?', solution: [
        'Sol. The register topology, a lighter load.',
        'Now, the deltas are rope geometry: δ₁ = 2 ft·δθ at the crank pin, the train halves twice to δ₄ = 0.5 ft·δθ, ratio δ₄/δ₁ = 0.25.',
        'Then, P·δ₁ = W·δ₄ gives P = 300·0.5/2 = 75 lb.',
        'So, the work check: 75·2 = 150 ft·lb against 300·0.5 = 150 ft·lb per radian — even.',
        'Hence, P = 75 lb holds 300 lb: a 4-to-1 force gain paid with a 4-to-1 motion price.',
      ], answer: 'P = 75 lb (δ₄/δ₁ = 0.25)' },
      { q: 'Ex3 — the work balance: a uniform 500 N table raised by one turn of the register jack (pitch 6 mm). The lift work?', solution: [
        'Sol. The ledger needs only load and rise.',
        'Now, the lift: W·h = 500 N × 6 mm = 3000 N·mm = 3000 mJ.',
        'Then, unit discipline: 3000 mJ = 3 J — one turn of the 6 mm-pitch jack delivers exactly this rise.',
        'So, ideally the handle pays the same 3 J: effort × handle arc = 3 J for whatever geometry turns the screw.',
        'Hence, the work balance is 3 J for the 500 N table raised 6 mm.',
      ], answer: '3 J (3000 mJ)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the shop jack: W = 5000 N, pitch p = 5 mm, handle radius r = 125 mm. The ideal effort, and the work ledger per turn?', solution: [
        'Sol. Same formula, smaller jack.',
        'Now, the motions per turn: handle arc 2πr = 2π·125 = 785.398163 mm against rise p = 5 mm — motion ratio 157.08.',
        'Then, P = W·p/(2πr) = 5000·5/785.398163 = 31.830989 N.',
        'So, the ledger closes: 31.830989 × 785.398163 mm = 25000 mJ = 25 J against 5000 × 5 mm = 25000 mJ ✓.',
        'Hence, P = 31.830989 N ideal — half the register load, five-sixths of its pitch-and-handle pair, and the ratio survives at 157.08.',
      ], answer: 'P = 31.830989 N; work per turn 25 J' },
      { q: 'Ex5 — the electrician\u2019s pliers: P = 120 N on a = 150 mm, jaw arm b = 50 mm. The jaw force?', solution: [
        'Sol. The pliers law with new arms.',
        'Now, the ratio: δ_h/δ_f = a/b = 150/50 = 3, so MA = 3.',
        'Then, F = P·a/b = 120·150/50 = 360 N.',
        'So, the work check: 360·50·δθ = 18000·δθ against 120·150·δθ = 18000·δθ — even.',
        'Hence, F = 360 N; see the geometry below, arms true to scale.',
      ], answer: 'F = 360 N (MA = 3)',
        figures: [{ caption: 'the Ex5 pliers geometry, arms true to scale (a = 150, b = 50, 1 px per mm): the same δθ sweeps 150·δθ at the handle and 50·δθ at the jaw, F = 120·150/50 = 360 N', svg: mech6BS1() }] },
      { q: 'Ex6 — the couple term: a 30 N·m coupling works through a virtual twist δθ = 0.035 rad. The virtual work?', solution: [
        'Sol. The couple form of the work law.',
        'Now, δU = M·δθ = 30 × 0.035 = 1.05 J, positive — the couple drives the twist.',
        'Then, the machine reading: whatever load the shaft serves must return exactly 1.05 J through its own motion pair.',
        'So, at the same torque the debit scales with the twist: 0.07 rad would cost 2.10 J — the couple is priced per radian, like the force per millimetre.',
        'Hence, δU = 1.05 J for the 30 N·m couple through 0.035 rad.',
      ], answer: 'δU = 1.05 J' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the register screw jack, end to end: W = 10000 N, p = 6 mm, r = 150 mm. The ideal effort at 3dp and the one-turn ledger?', solution: [
        'Sol. The register jack, priced from geometry alone.',
        'Now, the handle arc per turn: 2πr = 2π·150 = 942.477796 mm; the rise: p = 6 mm; motion ratio 942.478/6 = 157.08.',
        'Then, the ideal effort: P = W·p/(2πr) = 10000·6/942.477796 = 63.661977 N (63.662 at 3dp).',
        'So, the ledger: 63.661977 × 942.477796 = 60000 mJ against 10000 × 6 mm = 60000 mJ — even to the millijoule.',
        'Hence, P = 63.662 N ideal holds 10 kN, and the 500 N table\u2019s one-turn share of that ledger is 3 J.',
      ], answer: 'P = 63.661977 N (63.662 at 3dp); ledger 60000 mJ per turn' },
      { q: 'Ex8 — the long-crank hoist: W = 600 lb on the same rope cascade but a 3 ft crank (δ₁ = 3 ft·δθ, δ₄ = 0.75 ft·δθ). The effort P?', solution: [
        'Sol. The register topology with a longer crank and a heavier load.',
        'Now, the deltas: the crank pin sweeps δ₁ = 3 ft·δθ; the halving cascade delivers δ₄ = 0.75 ft·δθ, so δ₄/δ₁ = 0.75/3 = 0.25 — the same ratio, because crank length scales BOTH deltas.',
        'Then, P·δ₁ = W·δ₄ gives P = 600·0.75/3 = 600·0.25 = 150 lb.',
        'So, the work check: 150·3 = 450 ft·lb against 600·0.75 = 450 ft·lb per radian — even.',
        'Hence, P = 150 lb raises 600 lb: the 0.25 ratio is rope geometry and survives crank changes intact.',
      ], answer: 'P = 150 lb (δ₄/δ₁ = 0.25)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — the shop jack meets friction: W = 5000 N, p = 5 mm, r = 125 mm, μ = 0.10. The ideal effort, the efficiency, and the actual effort?', solution: [
        'Sol. The smaller jack rides the same thread slope.',
        'Now, the ideal effort: P = 5000·5/(2π·125) = 31.830989 N.',
        'Then, the angles: p/(2πr) = 5/785.398163 = 0.0063662 — the register ratio exactly (6/942.478), so λ = 0.365° and with μ = 0.10, φ = 5.711°.',
        'So, the efficiency: e = tan(0.365°)/tan(6.076°) = 0.060 (0.059814 at 6dp) — thread geometry, not load size.',
        'Then, the actual effort: P_actual = 31.830989/0.059814 = 532.169778 N — exactly half the register jack\u2019s 1064.339557 N, because the ideal halved while e stayed put.',
        'Hence, ideal 31.830989 N, e = 0.060, actual 532.169778 N — the 16.7× tax, honestly halved.',
      ], answer: 'P_actual = 532.169778 N (ideal 31.830989 N, e = 0.060)' },
      { q: 'Ex10 — the spring seat: k = 2.5 N/mm compressed to x = 30 mm. The stored energy, the hold force, and the sign of the spring\u2019s work while being compressed?', solution: [
        'Sol. The spring term, priced and banked.',
        'Now, the force at the seat: k·x = 2.5·30 = 75 N, and the incremental work the spring TAKES while compressed further is δU = −k·x·δx — negative by the spring, positive by the hand.',
        'Then, integrating from 0 to 30 mm: U_spring = ½k·x² = ½·2.5·30² = 1125 N·mm = 1.125 J.',
        'So, the ledger: the hand pays 1.125 J, the spring banks 1.125 J, and release returns every millijoule — the minus sign was the banking all along.',
        'Hence, U = 1.125 J stored, hold force 75 N at x = 30 mm.',
      ], answer: 'U = ½k·x² = 1.125 J stored (k·x = 75 N)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the coarser jack with friction: W = 12000 N, p = 8 mm, r = 160 mm, μ = 0.10. The ideal effort, the new angles, and the actual effort?', solution: [
        'Sol. A different thread slope: recompute the angles, not just the loads.',
        'Now, the ideal effort: P = W·p/(2πr) = 12000·8/(2π·160) = 95.492966 N.',
        'Then, the angles: λ = atan(8/1005.309649) = 0.456° (0.455936 at 6dp) — a coarser pitch on a shorter handle makes a STEEPER ramp than the register\u2019s 0.365°; φ stays 5.711° at μ = 0.10.',
        'So, the efficiency: e = tan(0.456°)/tan(6.167°) = 0.074 (0.073653 at 6dp) — the steeper thread is taxed more gently.',
        'Then, the actual effort: P_actual = 95.492966/0.073653 = 1296.524707 N — a 13.58× tax against the register\u2019s 16.7×.',
        'Hence, ideal 95.492966 N, e = 0.074, actual 1296.524707 N; see the cross-section below.',
      ], answer: 'P_actual = 1296.524707 N (ideal 95.492966 N, e = 0.074)',
        figures: [{ caption: 'the Ex11 jack, true to scale (handle 160 mm at 0.6 px per mm): ideal 95.492966 N taxed ×13.58 to 1296.524707 N at λ = 0.456°, e = 0.074', svg: mech6BS2() }] },
      { q: 'Ex12 — the scissor linkage by virtual ratios: the linkage ratio reads P/Q = (c/d)·(1 + b/a) with c = 50, d = 25, a = 60, b = 120. The effort P that holds Q = 150 N?', solution: [
        'Sol. Linked bodies, one equation, zero pin forces.',
        'Now, the kinematics: the scissor\u2019s two cascaded motion pairs give P/Q = (c/d)·(1 + b/a) — the virtual-delta ratio read straight off the geometry.',
        'Then, with c = 50, d = 25, a = 60, b = 120: P/Q = (50/25)·(1 + 120/60) = 2·3 = 6.',
        'So, holding Q = 150 N needs P = 6·150 = 900 N — and every internal pin force in the scissor cancelled pairwise before the equation was written.',
        'Hence, P = 900 N (ratio 6), the whole exchange priced from four arm lengths.',
      ], answer: 'P = 900 N (P/Q = 6)' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the register jack doubled: W = 20000 N on the SAME thread (p = 6 mm, r = 150 mm, μ = 0.10). The ideal effort, the actual effort, and the one-turn ledger — and what stays fixed?', solution: [
        'Sol. The register jack doubled, tax riding along.',
        'Now, the ideal effort: P = 20000·6/(2π·150) = 127.323954 N — exactly twice the register\u2019s 63.661977 N, because W doubled while p and r stayed put.',
        'Then, the angles: p/(2πr) = 6/942.477796 is unchanged, so λ = 0.365°, φ = 5.711°, e = tan(0.365°)/tan(6.076°) = 0.060 — the efficiency is thread geometry and never heard of the load.',
        'So, the actual effort: P_actual = 127.323954/0.059814 = 2128.679114 N — exactly twice 1064.339557 N; the tax scales with the ideal, honestly.',
        'And the ledger per turn: handle pays 127.323954 × 942.478 mm = 120000 mJ ideally against 20000 × 6 mm = 120000 mJ ✓; with friction the hand pays 120000/0.059814 ≈ 2006 J.',
        'Hence, ideal 127.323954 N, actual 2128.679114 N, e = 0.060, 120 J per turn — double on every force line, identical on every geometry line.',
      ], answer: 'P_actual = 2128.679114 N (ideal 127.323954 N, e = 0.060; 120 J per turn)' },
    ] },
  ] },
]


export const lessonMech602: Lesson = {
  id: 'mech-machines-linked-bodies-virtual-work',
  number: '6.2',
  title: 'Machines and Linked Bodies by Virtual Work',
  concepts: [
    'ideal machine law',
    'mechanical advantage',
    'pliers linkage',
    'pulley-crank',
    'screw jack',
    'screw efficiency',
    'linked-body chains',
    'couple and spring work',
  ],
  objectives: [
    'State the ideal-machine law F·δ_f = W·δ_w from δU = 0 and read every machine as an exchange: F/W = δ_w/δ_f, with MA = VR ideally (pliers 3, register jack 157.08)',
    'Work linkage machines by virtual ratios: the pliers F = P·a/b = 150·180/60 = 450 N, and the pulley-crank P = W·δ₄/δ₁ = 400·0.5/2 = 100 lb on the δ₁ = 2 ft·δθ, δ₄ = 0.5 ft·δθ, ratio-0.25 cascade',
    'Price the screw jack P = W·p/(2πr) = 10000·6/(2π·150) = 63.661977 N (63.662 at 3dp) and close the work balance: 500 N × 6 mm = 3000 mJ = 3 J, and 60000 mJ per turn for the full 10 kN jack',
    'Compute the friction tax: λ = 0.365°, φ = 5.711°, e = tan λ/tan(λ + φ) = 0.060, actual effort = ideal/e = 1064.339557 N (a 16.7× tax) — and why self-locking is the same φ > λ reading',
    'Use linked-body chains: internal pin forces cancel pairwise at the same point (Newton\u2019s third law), leaving only external work in δU = 0 — the three-link chain reduction and the scissor ratio P/Q = (c/d)(1 + b/a)',
    'Ride the couple and spring terms δU = M·δθ (45 N·m × 0.02 rad = 0.9 J) and δU = −k·x·δx with ½k·x² stored (2.5 N/mm at 30 mm banks 1.125 J), and judge when virtual work beats reaction-by-reaction',
  ],
  prerequisites: ['mech-frames-and-machines-multi-force-members', 'mech-wedges-and-the-screw-jack'],
  sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}

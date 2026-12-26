import type { Block, Lesson } from '../../../src/data/library/types'

// seat 5.3 (tom503), ENG RUN 45 — theory-of-machines ch.5 'Toothed
// Gearing', the chapter close. Orchestrator direct-write on the banked
// spec (spec-tom503.md) after the wave died empty (3 launches — the
// degraded-gateway law's fifth cycle) and the ninth recycle was ridden
// mid-run. Every number rides scripts/pin_check_tm5.py (77 checks,
// 0 FAILURES) at engine truth exactly, SOURCE_LOG key eng-tm-ch05-ground.
// Helper family tomR (c503, f503). STUDY-NEVER-REPRODUCE absolute: the
// SPUR-PAIR register is OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomR — palette c503, font f503 (seat 5.3 only)
// ------------------------------------------------------------------
const c503 = { ink: '#1a2332', mid: '#5f6b7a', teal: '#0e7490', tealInk: '#155e75', amber: '#92400e', orange: '#5b21b6', red: '#991b1b', green: '#166534', panel: '#dde5ed', sep: '#8fa0b0', white: '#ffffff' }
const f503 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomRTxt = (x: number, y: number, s: string, size = 13, color = c503.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomRLine = (x1: number, y1: number, x2: number, y2: number, color = c503.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomRCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c503.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomRDot = (x: number, y: number, color = c503.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomRHalo = (x: number, y: number, s: string, size = 13, color = c503.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the SPUR-PAIR register (ours): w1 = 20 rad s^-1, t = 20 / T = 40,
// w2 = 10, VR = 2, v = 1.0 m/s; pb = 14.761; KL = 24.136; eps = 1.635.
// pin_check_tm5 truth throughout.
const W1503 = 20.0
const T503 = 20, TW503 = 40
const W2503 = W1503 * T503 / TW503
const N1503 = (W1503 * 60) / (2 * Math.PI)
const N2503 = (W2503 * 60) / (2 * Math.PI)

// ------------------------------------------------------------------
// body figure 1 — the four readings of one ratio
// ------------------------------------------------------------------
const tomRF1 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'ONE RATIO, FOUR READINGS — THE LEDGER CARD OF OUR 20/40 PAIR', 11.5, c503.ink))
  const cy = 150, cx1 = 190, cx2 = 560, sc = 0.95
  g.push(tomRCirc(cx1, cy, 50 * sc, 'none', c503.ink, 2.2))
  g.push(tomRCirc(cx2, cy, 100 * sc, 'none', c503.ink, 2.2))
  g.push(tomRDot(cx1, cy, c503.ink, 3.5))
  g.push(tomRDot(cx2, cy, c503.ink, 3.5))
  g.push(tomRHalo(cx1, cy + 4, '20 T', 10.5, c503.ink))
  g.push(tomRHalo(cx2, cy + 4, '40 T', 10.5, c503.ink))
  g.push(tomRHalo(cx1, cy - 50 * sc - 10, 'ω₁ 20 rad s⁻¹ · 190.986 rpm', 10.5, c503.tealInk, 'middle'))
  g.push(tomRHalo(cx2, cy - 100 * sc - 10, 'ω₂ 10 rad s⁻¹ · 95.493 rpm', 10.5, c503.tealInk, 'middle'))
  g.push(tomRHalo(cx1, cy + 50 * sc + 16, 'D₁ 100 mm', 10.5, c503.mid, 'middle'))
  g.push(tomRHalo(cx2, cy + 100 * sc + 16, 'D₂ 200 mm', 10.5, c503.mid, 'middle'))
  const rows: [string, string][] = [
    ['teeth', 'ω₁/ω₂ = T/t = 40/20 = 2'],
    ['diameters', 'D₂/D₁ = 200/100 = 2'],
    ['speeds', 'N₁/N₂ = 190.986/95.493 = 2'],
    ['rates', 'ω₁·r = ω₂·R = 1.0 m s⁻¹ at P'],
  ]
  let y = 62
  for (const [k, v] of rows) {
    g.push(tomRHalo(368, y + 8, k, 10.5, c503.amber, 'end'))
    g.push(tomRHalo(384, y + 8, v, 10.5, c503.ink, 'start'))
    y += 24
  }
  g.push(tomRTxt(400, 288, 'fig 5.3.1 — the ledger card: teeth, diameters, rpm and rates all read the same 2:1', 11, c503.mid))
  return tomRSvg(800, 300, 'Four readings of one ratio', g.join(''))
}

// ------------------------------------------------------------------
// body figure 2 — the rolling pitch circles, no slip at P
// ------------------------------------------------------------------
const tomRF2 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'WHY THE RATIO IS EXACT: THE PITCH CIRCLES ROLL WITHOUT SLIP AT P', 11.5, c503.ink))
  const cy = 160, o1 = 200, o2 = 200 + 150 * 1.05
  const sc = 1.05
  g.push(tomRCirc(o1, cy, 50 * sc, 'none', c503.ink, 2.2))
  g.push(tomRCirc(o2, cy, 100 * sc, 'none', c503.ink, 2.2))
  g.push(tomRCirc(o1, cy, 46.985 * sc, 'none', c503.teal, 1.4, '5 4'))
  g.push(tomRCirc(o2, cy, 93.969 * sc, 'none', c503.teal, 1.4, '5 4'))
  const px = o1 + 50 * sc
  g.push(tomRDot(px, cy, c503.amber, 5))
  g.push(tomRHalo(px + 4, cy + 20, 'P', 12, c503.amber))
  g.push(tomRHalo(px - 6, cy - 26, 'v = 1.0 m s⁻¹', 10.5, c503.amber, 'middle'))
  g.push(tomRHalo(o1, cy - 50 * sc - 10, 'rb 46.985 (dashed)', 10, c503.tealInk, 'middle'))
  g.push(tomRHalo(o2, cy - 100 * sc - 10, 'Rb 93.969 (dashed)', 10, c503.tealInk, 'middle'))
  g.push(tomRHalo(o1, cy + 50 * sc + 16, 'r 50', 10, c503.ink, 'middle'))
  g.push(tomRHalo(o2, cy + 100 * sc + 16, 'R 100', 10, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.2 — the no-slip instant: solid pitch circles carry 1.0 m s⁻¹ at P; dashed base circles carry the law', 11, c503.mid))
  return tomRSvg(800, 300, 'No-slip at the pitch point', g.join(''))
}

// ------------------------------------------------------------------
// body figure 3 — the contact window and the contact ratio
// ------------------------------------------------------------------
const tomRF3 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE CONTACT WINDOW: KL = 24.136 mm LAID AGAINST THE BASE PITCH pb = 14.761 mm', 11.5, c503.ink))
  const x0 = 110, y0 = 200
  const sc = 11
  const len = 24.136 * sc
  g.push(tomRLine(x0, y0, x0 + len, y0, c503.teal, 5))
  g.push(tomRDot(x0, y0, c503.amber, 4.5))
  g.push(tomRHalo(x0, y0 - 14, 'K (approach)', 10.5, c503.amber, 'middle'))
  g.push(tomRDot(x0 + len, y0, c503.orange, 4.5))
  g.push(tomRHalo(x0 + len, y0 - 14, 'L (recess)', 10.5, c503.orange, 'middle'))
  const px = x0 + (24.136 - 11.490) * sc
  g.push(tomRDot(px, y0, c503.ink, 4))
  g.push(tomRHalo(px, y0 + 20, 'P (no slip)', 10.5, c503.ink, 'middle'))
  // base-pitch ticks
  let x = x0
  let i = 0
  while (x < x0 + len) {
    g.push(tomRLine(x, y0 - 8, x, y0 + 8, c503.mid, 1.8))
    x += 14.761 * sc
    i++
  }
  g.push(tomRHalo(x0 + len + 8, y0 + 8, 'the ' + (24.136 / 14.761).toFixed(3) + '-th tick', 10.5, c503.mid, 'start'))
  g.push(tomRHalo(400, 96, 'approach KP 12.646 + recess PL 11.490 = KL 24.136 mm', 11, c503.tealInk, 'middle'))
  g.push(tomRHalo(400, 116, 'ε = KL/pb = 1.635 tooth-pairs in mesh — more than one, always', 11, c503.tealInk, 'middle'))
  g.push(tomRHalo(400, 250, 'the stub variant: KL 19.876 → ε 1.347 — shorter teeth, thinner margin', 10.5, c503.amber, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.3 — the load-sharing insurance: 1.635 pairs share every load instant', 11, c503.mid))
  return tomRSvg(800, 300, 'Contact window and ratio', g.join(''))
}

// ------------------------------------------------------------------
// body figure 4 — the sliding profile
// ------------------------------------------------------------------
const tomRF4 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE SLIDING BILL: vs = 30·QP, ZERO AT P, LINEAR TO THE TIPS', 11.5, c503.ink))
  const x0 = 140, y0 = 224, w = 520, h = 158
  const qMin = -17.101, qMax = 12.646
  const fx = (q: number): number => x0 + ((q - qMin) / (qMax - qMin)) * w
  const fy = (v: number): number => y0 - (v / 0.45) * h
  g.push(tomRLine(x0, y0, x0 + w, y0, c503.ink, 2))
  g.push(tomRLine(fx(0), y0, fx(0), y0 - h - 14, c503.sep, 1.6, '5 4'))
  g.push(tomRHalo(fx(0), y0 - h - 22, 'P: 0 — pure roll', 10.5, c503.tealInk, 'middle'))
  const pts: string[] = []
  for (let q = qMin; q <= qMax; q += 0.5) pts.push(`${fx(q).toFixed(1)},${fy(30 * q / 1000).toFixed(1)}`)
  g.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c503.teal}" stroke-width="3"/>`)
  g.push(tomRDot(fx(qMax), fy(0.379), c503.amber, 4.5))
  g.push(tomRHalo(fx(qMax) - 10, fy(0.379) - 10, 'K 0.379', 10.5, c503.amber, 'middle'))
  g.push(tomRDot(fx(qMin), fy(0.344), c503.orange, 4.5))
  g.push(tomRHalo(fx(qMin) + 58, fy(0.344) + 16, 'L 0.344', 10.5, c503.orange, 'middle'))
  g.push(tomRHalo(x0 + w / 2, y0 + 20, 'QP, mm  (wheel side ← → pinion side)', 10.5, c503.mid, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.4 — the friction fee\'s shape: the approach tip slides 0.035 m s⁻¹ faster than the recess tip', 11, c503.mid))
  return tomRSvg(800, 300, 'Sliding profile', g.join(''))
}

// ------------------------------------------------------------------
// body figure 5 — the torque-power ledger
// ------------------------------------------------------------------
const tomRF5 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE BALANCE: ω HALVED, TORQUE DOUBLED, POWER FLAT (LOSSLESS)', 11.5, c503.ink))
  const rows: [string, string, string, string][] = [
    ['pinion', '20 rad s⁻¹', 'T = 100 N·m', 'P = 2000 W'],
    ['wheel', '10 rad s⁻¹', 'T = 200 N·m', 'P = 2000 W'],
  ]
  let y = 70
  for (const [name, om, tq, pw] of rows) {
    g.push(`<rect x="120" y="${y}" width="560" height="56" rx="10" fill="${c503.panel}" stroke="${c503.mid}" stroke-width="1.4"/>`)
    g.push(tomRHalo(160, y + 33, name, 12, c503.ink, 'middle', '700'))
    g.push(tomRHalo(320, y + 33, om, 11.5, c503.tealInk, 'middle'))
    g.push(tomRHalo(470, y + 33, tq, 11.5, c503.amber, 'middle'))
    g.push(tomRHalo(610, y + 33, pw, 11.5, c503.green, 'middle'))
    y += 74
  }
  g.push(tomRHalo(400, 240, 'P = ω·T closes on both shafts: 20 × 100 = 2000 = 10 × 200', 11, c503.ink, 'middle'))
  g.push(tomRHalo(400, 260, 'the friction fee rides the sliding legs — priced qualitatively here, fully in ch.6', 10.5, c503.mid, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.5 — the torque-power ledger of the lossless mesh', 11, c503.mid))
  return tomRSvg(800, 300, 'Torque-power ledger', g.join(''))
}

// ------------------------------------------------------------------
// body figure 6 — the ratio ladder
// ------------------------------------------------------------------
const tomRF6 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'THE RATIO LADDER: ONE 2:1 PAIR AS THE UNIT, COMPOUND TRAINS MULTIPLY', 11.5, c503.ink))
  const unit = (x: number, y: number, t1: number, t2: number, label: string, col: string): void => {
    const sc = 0.62
    g.push(tomRCirc(x, y, (t1 / 2) * 10 * sc * 0.5 + 16, 'none', col, 2))
    g.push(tomRCirc(x + ((t1 / 2) * 10 * sc * 0.5 + 16) + (t2 / 2) * 10 * sc * 0.5 + 16, y, (t2 / 2) * 10 * sc * 0.5 + 16, 'none', col, 2))
    g.push(tomRHalo(x, y + (t1 / 2) * 5 * sc + 34, label, 10, col, 'middle'))
  }
  unit(130, 110, 20, 40, 'one pair: 2:1', c503.teal)
  unit(400, 110, 20, 40, 'compound: 2 × 2 = 4:1', c503.amber)
  unit(400, 190, 20, 60, 'compound: 2 × 3 = 6:1', c503.orange)
  unit(650, 150, 20, 40, 'idler between: 2:1, direction flipped', c503.mid)
  g.push(tomRHalo(400, 252, 'the stage-count decision — few big steps vs many small ones — opens ch.6', 11, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig 5.3.6 — the bookkeeping beyond the pair: multiply entries, flip directions with idlers', 11, c503.mid))
  return tomRSvg(800, 300, 'Ratio ladder', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s1 — the epsilon arithmetic (L3 flagship)
// ------------------------------------------------------------------
const tomRS1 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'SOL. — ε = KL/pb, THE ARITHMETIC OF LOAD SHARING', 11.5, c503.ink))
  const x0 = 120, y0 = 190, sc = 13
  const len = 24.136 * sc
  g.push(tomRLine(x0, y0, x0 + len, y0, c503.teal, 6))
  g.push(tomRHalo(x0 + len / 2, y0 - 16, 'KL = 24.136 mm (the whole window)', 11, c503.tealInk, 'middle'))
  let x = x0
  while (x <= x0 + len) {
    g.push(tomRLine(x, y0 - 9, x, y0 + 9, c503.amber, 2.2))
    x += 14.761 * sc
  }
  g.push(tomRHalo(x0 + 26, y0 + 26, 'pb 14.761', 10, c503.amber, 'middle'))
  g.push(tomRHalo(x0 + 26 + 14.761 * sc, y0 + 26, 'pb 14.761', 10, c503.amber, 'middle'))
  g.push(tomRHalo(400, 240, '24.136 / 14.761 = 1.635 — the second tooth always inside the window:', 11, c503.ink, 'middle'))
  g.push(tomRHalo(400, 258, 'every load instant is shared, and no hand-off is ever unloaded', 11, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig s1 — one window, 1.635 base pitches: the ε arithmetic made visible', 11, c503.mid))
  return tomRSvg(800, 300, 'Contact ratio arithmetic', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s2 — the sliding fee picture (L4/L5 flagship)
// ------------------------------------------------------------------
const tomRS2 = (): string => {
  const g: string[] = []
  g.push(tomRTxt(400, 24, 'SOL. — WHERE THE FRICTION FEE IS PAID: THE MESH SHADED BY THE vs LAW', 11.5, c503.ink))
  const cy = 150, o1 = 190, sc = 1.0
  const o2 = o1 + 150 * sc
  g.push(tomRCirc(o1, cy, 50 * sc, 'none', c503.ink, 2))
  g.push(tomRCirc(o2, cy, 100 * sc, 'none', c503.ink, 2))
  const px = o1 + 50 * sc
  const dx = Math.sin(Math.PI / 9), dy = -Math.cos(Math.PI / 9)
  // sliding zones: darker near the tips
  const seg = (s1: number, s2: number, op: number): void => {
    const a = [px + dx * s1 * sc * 0.6, cy + dy * s1 * sc * 0.6]
    const b = [px + dx * s2 * sc * 0.6, cy + dy * s2 * sc * 0.6]
    g.push(tomRLine(a[0], a[1], b[0], b[1], `rgba(153,27,27,${op})`, 7))
  }
  seg(-11.490, -7, 0.42)
  seg(-7, -3, 0.28)
  seg(-3, 3, 0.12)
  seg(3, 8, 0.30)
  seg(8, 12.646, 0.46)
  g.push(tomRDot(px, cy, c503.teal, 4.5))
  g.push(tomRHalo(px + 6, cy + 18, 'P: zero fee', 10, c503.tealInk))
  g.push(tomRHalo(400, 236, 'darker = dearer: the tips carry 0.379 and 0.344 m s⁻¹, the P-band nearly nothing', 10.5, c503.ink, 'middle'))
  g.push(tomRHalo(400, 254, 'the approach half (right of P) is the dearer half end to end', 10.5, c503.ink, 'middle'))
  g.push(tomRTxt(400, 288, 'fig s2 — the lubricant\'s map: where the oil film earns its keep', 11, c503.mid))
  return tomRSvg(800, 300, 'Sliding fee map', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom503: Lesson = {
  id: 'tom-velocity-ratio-bookkeeping',
  number: '5.3',
  title: 'Velocity Ratio Bookkeeping',
  concepts: [
    'velocity ratio laws',
    'pitch-line velocity',
    'path of contact',
    'arc of contact',
    'contact ratio',
    'sliding velocity ledger',
    'torque and power balance',
    'compound train preview',
  ],
  objectives: [
    'read the velocity ratio four ways — teeth, diameters, rpm and rates — and know they agree',
    'price the contact window: path of approach, recess, arc of contact and the contact ratio',
    'run the sliding-velocity ledger across the whole mesh and find where friction feeds',
    'close the torque-power ledger of the lossless mesh and see where ch.6 picks it up',
  ],
  prerequisites: ['tom-tooth-terms-interference'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch12',
    'khk-involute-gear-reference',
    'wikipedia-involute-gear',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'A gearbox is a ledger. Every mesh is an entry: speed comes in one side, torque goes out the other, and a small sliding-friction fee is paid at the contact along the way. The previous two seats built the vocabulary — the profiles that keep the ratio honest and the tooth depths that keep the mesh clear — and this seat closes the chapter by doing the accounting the vocabulary was built for. By the end of it, every rate, every window and every torque in our 20/40 register will have been priced to the engine\'s double precision, and the one question the pair cannot answer by itself — how to stack pairs into trains — will be waiting as chapter 6\'s opening move.' },
    { kind: 'figure', caption: 'fig 5.3.1 — the ledger card: one ratio, four readings, all agreeing.', svg: tomRF1() },
    { kind: 'para', text: 'The ledger card also fixes what a gearbox engineer means by reduction and overdrive. A pair whose driven wheel is the bigger one reduces — speed down, torque up, the 2:1 of our register; flip the shafts and the same hardware overdrives — speed up, torque down, the hardware blind to which end feeds it. The tooth counts do not know the direction of power; only the operator\'s intent does. That symmetry is why the same drawing serves a reducer and an overdrive, and why the ledger\'s four readings never mention which shaft is the input: the ratio is a property of the hardware, the bookkeeping only prices it.' },
    { kind: 'heading', text: 'The ratio laws' },
    { kind: 'para', text: 'One fact, four costumes. For any pair of meshing gears the velocity ratio reads ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁ — angular speeds, rpm, diameters and tooth counts all carrying the same number, with the tooth-count and diameter readings inverted (the BIGGER wheel turns SLOWER). Our register: ω₁/ω₂ = 40/20 = 2 exactly; the pinion runs 20 rad s⁻¹ = 190.986 rpm and the wheel 10 rad s⁻¹ = 95.493 rpm; the diameters read 200/100 = 2. Four readings, one 2:1, no rounding anywhere — because none of these is an approximation of the others; they are the same fact counted in different units. The engine has closed all four readings at double precision, and the rpm figures themselves (190.986 and 95.493) are 60/2π conversions the engine carries, not rounded mental arithmetic.' },
    { kind: 'para', text: 'The tooth-count reading deserves one more breath, because its exactness is the quiet foundation of every gearbox drawing ever made. Watch a single tooth pass the pitch point: the driver\'s tooth hands its arc allowance to the driven wheel\'s space, and for the surfaces to roll without slip, the arcs swept per tooth must be equal — one circular pitch on each wheel per engagement. If the pinion turns one revolution, its t teeth have all passed P; the wheel must have received t arc-allowances, which is t/T of its own T — hence exactly t/T of a revolution per pinion revolution, and the ratio T/t falls out with no approximation anywhere. The ledger\'s four readings are the same counting done in four units; nothing in the derivation ever rounded.' },
    { kind: 'para', text: 'Two special cases complete the law\'s family. Internal gears — teeth cut on the INSIDE of a ring — keep the magnitude of the ratio but flip the direction: the ring and its pinion turn the same way, and the sliding law\'s (ω₁ − ω₂) difference replaces the external sum. The rack is the limiting special case: a wheel of infinite radius, converting rotary motion to linear at v = ω·r exactly — the same no-slip bookkeeping with one of the circles unrolled. Neither case breaks the ledger; both are the same entry written in a different hand.' },
    { kind: 'para', text: 'The internal-gear case also rewrites the sliding fee, and the rewrite is worth a design moment. With the ring running the same way as its pinion, the surfaces at contact move in the same direction — the sliding law\'s sum becomes a difference: vs = (ω₂ − ω₁)·QP, with the ring\'s rate minus the pinion\'s. The immediate consequence: an internal pair\'s sliding fee is structurally SMALLER than an external pair\'s at the same pitch-line speed, because subtraction beats addition — one reason internal gears in epicyclic runs survive without exotic lubrication. The direction convention flips too: the contact geometry walks the pressure line from the far side, and the approach/recess roles swap relative to the external picture. The ratio laws never notice; the tribology does.' },
    { kind: 'heading', text: 'Why the ratio is exact' },
    { kind: 'para', text: 'The teeth-count reading is exact because the pitch circles roll on each other without slip at the pitch point. That sentence is the whole proof: if the two circles roll without sliding, their surface speeds at P are equal — v = ω₁·r = ω₂·R — and with r/R = t/T by construction, ω₁/ω₂ = R/r = T/t follows in one line. Our register: v = 20 × 0.05 = 1.0 m s⁻¹ from the pinion, and v = 10 × 0.10 = 1.0 m s⁻¹ from the wheel — the same number twice, the no-slip identity made arithmetic. Seat 5.1 added the deeper guarantee: the ratio actually rides the BASE circles, so the identity survives the mounting tolerances that scatter every real housing — the 6-percent stretch test left the ratio at 2.000 to the last digit.' },
    { kind: 'figure', caption: 'fig 5.3.2 — the no-slip instant: solid pitch circles carry 1.0 m s⁻¹ at P; dashed base circles carry the law.', svg: tomRF2() },
    { kind: 'callout', tone: 'insight', title: 'The no-slip identity as a design check', text: 'v = ω₁·r = ω₂·R at the pitch point is not just a proof — it is a checker. Every gearbox drawing can be audited in one line: run the pitch radius times the rate on both wheels; if the products disagree, the drawing carries a wrong tooth count, a wrong module or a wrong rpm somewhere. The identity catches in one line what would otherwise surface as a scuffed pitch line in the first hour of running.' },
    { kind: 'para', text: 'Before the window, one more bookkeeping habit worth building: the direction ledger. Every mesh carries a rotation sense — external pairs flip direction, internal pairs keep it — and a multi-stage box\'s output sense is the parity of its external meshes. The convention keeps drawings honest: pick the input\'s arrow, flip at every external mesh, ignore the idlers\' size (they only carry the flip), and the output arrow falls out of the count. It is trivial arithmetic that has saved whole assemblies from being machined mirrored — the arrow is the cheapest dimension on the drawing and the most expensive to get wrong.' },
    { kind: 'heading', text: 'The contact ledger' },
    { kind: 'para', text: 'Now price the window through which that ratio is delivered. As a pair of teeth engages, the contact point enters the line of action at the approach tip K — 12.646 mm from the pitch point on the wheel side — sweeps through P, and leaves at the recess tip L — 11.490 mm on the pinion side. The path of contact is their sum, KL = 12.646 + 11.490 = 24.136 mm. The same window read as an angle is the arc of contact: KL/cos φ = 24.136/0.9396926 = 25.685 mm of pitch-circle arc. One window, two readings — the line-of-action length and the arc it corresponds to, differing by exactly the cosine of the pressure angle.' },
    { kind: 'derivation', title: 'The contact ratio — the window divided by the tooth spacing', statement: 'how many tooth pairs share the mesh, priced from the contact window and the base pitch.', steps: [
      { label: 'Read the window in base pitches', formula: '\\varepsilon = \\frac{KL}{p_b} = \\frac{KL}{\\pi m \\cos\\varphi}', explanation: 'the base pitch pb = 14.761 mm is the spacing of corresponding tooth points on the base circles — the natural yardstick of the mesh.' },
      { label: 'Substitute our ledger', formula: '\\varepsilon = \\frac{24.136}{14.761} = 1.635', explanation: 'engine truth: the window spans 1.635 base pitches — more than one whole tooth spacing plus a third of another.' },
      { label: 'Read the load sharing', formula: '\\varepsilon > 1', explanation: 'more than one tooth pair is engaged at every instant — when one pair hands off, the next has already taken share. No hand-off is ever unloaded.' },
      { label: 'Check the design band', formula: '1.2 \\le \\varepsilon \\le 2.0', explanation: 'the healthy band for spur pairs: above 1.2 keeps noise and hand-off shocks down; near 2 would mean two full pairs share. Our 1.635 sits well inside.' },
    ], result: 'ε = KL/pb = 24.136/14.761 = 1.635 — more than one pair always in mesh, inside the healthy 1.2–2.0 band.' },
    { kind: 'figure', caption: 'fig 5.3.3 — the window laid against the base pitch: ε = 1.635, the load-sharing insurance.', svg: tomRF3() },
    { kind: 'para', text: 'The sharing arithmetic is worth one worked breath. With ε = 1.635, a full 0.635 of a second tooth pair rides alongside the primary pair — and the split is not fifty-fifty: the pair nearest the pitch-point side of its window carries the lion\'s share because its contact sits closer to the line-of-action\'s deepest overlap, while the second pair, nearer its own entry or exit, carries the remainder. Designers read ε\'s fraction as the duty cycle of that second pair: at ε = 1.635 the secondary carries load for about 64 percent of every tooth period. The practical ledger: tooth stiffness calculations assume the mean share, noise models care about the hand-off moments, and the ε margin above 1.0 is the buffer that keeps those hand-offs from ever opening a gap.' },
    { kind: 'para', text: 'The stub variant of seat 5.2 shows what the window is worth in money. Shorten the teeth to addendum 0.8m and the window shrinks to KP 10.360 + PL 9.516 = KL 19.876 mm — ε falls to 1.347. Still continuous, still above the design floor, but a third of the load-sharing margin spent buying the undercut insurance. The full-depth tooth\'s extra millimetre of tip is, quite literally, extra shared load.' },
    { kind: 'example', title: 'The ledger at 5 kW — a worked pass over the whole pair', steps: [
      'Split the ledger into its four lines: speeds, window, fee, torque.',
      'Take the speeds line: ω₁ = 20 rad s⁻¹ = 190.986 rpm on the pinion; ω₂ = 10 rad s⁻¹ = 95.493 rpm on the wheel; the ratio 2 exactly by the tooth counts.',
      'Take the window line: KP = 12.646 + PL = 11.490 gives KL = 24.136 mm; against the base pitch pb = 14.761 mm the contact ratio reads ε = 1.635 — every load instant shared.',
      'Take the fee line: vs = 30·QP — zero at P, 0.190 m s⁻¹ at mid-approach, 0.379 m s⁻¹ at the engagement tip K and 0.344 m s⁻¹ at the disengage tip L.',
      'Take the torque line, lossless: T_pinion = 5000/20 = 250 N·m; T_wheel = 5000/10 = 500 N·m; both shafts close at P = 5000 W.',
      'Hence the whole mesh on one card: two speeds, one window, one sliding fee, one torque ledger — all closed to the engine\'s double precision.',
    ], answer: '2:1 exact; ε = 1.635; the fee tops at 0.379 m s⁻¹; 250 N·m in, 500 N·m out, 5 kW flat.' },
    { kind: 'heading', text: 'The sliding ledger' },
    { kind: 'para', text: 'The friction fee has a shape, and seat 5.1 drew it: vs = (ω₁ + ω₂)·QP = 30·QP — zero at the pitch point, growing linearly toward both tips. The engine prices the whole profile: 0.379 m s⁻¹ at the approach tip K, 0.344 m s⁻¹ at the recess tip L, 0.190 m s⁻¹ at the mid-approach contact. Read the asymmetry honestly: the approach half of the mesh slides faster than the recess half — 0.379 against 0.344, a 0.035 m s⁻¹ difference that real lubrication studies care about, because the oil film\'s thinnest hours are spent where the sliding is fastest. That is why fig 5.3.4 shades the approach side as the dearer half, and it is why gear-oil formulations are tested against tip sliding speeds, not just pitch-line speeds.' },
    { kind: 'para', text: 'One more reading of the fee, because it explains a running-in phenomenon every mechanic has seen. A new mesh slides along its pressure line with the full 30·QP bill from the first revolution — and the sliding, acting on fresh cut surfaces, micro-polishes the flanks along exactly the path the load will later follow. The involute\'s fixed pressure line means the polishing is repeatable and convergent: the profile wears TOWARD its own theoretical shape, not away from it, as long as the tooth counts sit inside the contact-ratio band and the lubricant holds. That is the involute\'s quiet self-correction — a cycloidal mesh, whose contact line wanders, wears toward no such target — and it is one more entry on the ledger the modern default won on.' },
    { kind: 'figure', caption: 'fig 5.3.4 — the sliding profile: the V-law from −17.101 to +12.646 mm, priced at both tips.', svg: tomRF4() },
    { kind: 'para', text: 'The fee\'s two legs also explain a maintenance truth: the mesh\'s wear is not symmetric along the tooth. Because the approach half slides faster and the approach window is longer, the flank\'s approach-side portion accumulates more sliding distance per revolution than the recess-side — real measured wear profiles show the approach flank running slightly warmer and slightly faster-worn. Rotating a gear pair end-for-end at overhaul (where the design allows it) evens the exposure; ignoring the asymmetry means the box\'s overhaul interval is set by the approach flank\'s budget while the recess flank retires with margin unspent. The sliding ledger, read against the calendar, is a maintenance schedule.' },
    { kind: 'callout', tone: 'insight', title: 'What the fee buys', text: 'Sliding under load is what wears metal — but sliding along a good oil film is also what POLISHES the flank. The linear sliding bill of the involute mesh is the same mechanism as the running-in phenomenon: the profile burns in along the pressure line and then spends its life there. The fee is real; so is what it pays for.' },
    { kind: 'para', text: 'The window\'s position also fixes WHERE the load crosses the teeth, and that fixes where wear asks its questions. The approach half (K to P) loads the driven flank while the surfaces slide the faster way; the recess half (P to L) loads while the slide relaxes toward the pinion tip. The same nominal force therefore spends its life differently on the two halves of every flank — a fact quality shops read directly off used gears: polishing bands heavier toward the approach side, and any scoring beginning where the fee peaks. Our pair\'s 1.635 ratio and its 12.646/11.490 split sit comfortably inside the healthy practice; the ledger\'s job is to keep every future pair comfortably there too.' },
    { kind: 'heading', text: 'The torque-power ledger' },
    { kind: 'para', text: 'Now the output side of the ledger card. Power flows through the mesh at P = ω·T on each shaft, and in the lossless mesh that power is conserved: ω₁·T₁ = ω₂·T₂, so the torque ratio is the inverse of the speed ratio. Our register at a convenient 2 kW: the pinion shaft carries T₁ = 2000/20 = 100 N·m and the wheel shaft carries T₂ = 2000/10 = 200 N·m — speed halved, torque doubled, power flat. The engine\'s identity check closes both shafts to double precision. This is the bookkeeping\'s quiet beauty: the tooth profiles and the pressure line decided the KINEMATICS, and the torque ledger follows from nothing but conservation — no new geometry needed.' },
    { kind: 'figure', caption: 'fig 5.3.5 — the balance: 20 × 100 = 2000 = 10 × 200.', svg: tomRF5() },
    { kind: 'para', text: 'The efficiency glance, kept honest by naming what it ignores. A well-made spur pair at our register\'s size runs in the high nineties of a percent — the loss is the sliding fee converted to heat at the contact, plus the churning the oil itself pays as the wheels pump it. The full accounting prices the friction coefficient against the approach/recess split and the load\'s walk along the pressure line; it belongs to ch.6\'s ground, and this chapter deliberately leaves it as a glance rather than a promise. What the glance already fixes is the design direction: anything that shortens the sliding legs (the stub trade), anything that raises the sliding speed (higher rpm at the same module), and anything that starves the film (the fee\'s payment medium) all move the efficiency number — the sliding ledger and the efficiency ledger are the same physics wearing two hats.' },
    { kind: 'para', text: 'The rpm view rounds out the bookkeeping for the operator\'s side of the box. A motor plate reads 190.986 rpm onto our pinion shaft; after the pair the wheel shaft reads 95.493; the nameplate arithmetic of any multi-stage box is this same division chained through the stages — 190.986 into 2:1 then 3:1 reads 31.831 at the output. The ratios multiply, the rpm divide, the torques multiply back the other way, and the power (minus the glanced-away losses) threads the whole chain unchanged. Every gearbox nameplate is this seat\'s ledger card, printed in cast metal.' },
    { kind: 'para', text: 'The honest footnote: real meshes are not lossless. The sliding fee of fig 5.3.4 is paid in friction, and the efficiency of a good spur pair runs in the high-nineties — the exact accounting, with the friction coefficient and the approach/recess split priced properly, is gear-train territory and this chapter deliberately leaves it there as its glance. What the lossless ledger already buys is the DESIGN side: tooth counts fix speeds, conservation fixes torques, and the two together fix the shaft sizes, the bearing loads and the housing dimensions that the next chapters of the book will price.' },
    { kind: 'para', text: 'One customer-facing consequence of the window deserves its own paragraph: the noise ledger. Gear whine is the mesh\'s stiffness Variation heard through the housing — and its pitch is set by the tooth-passing frequency (teeth per second times rpm), while its roughness is set by the hand-off quality the contact ratio governs. Our pair at 190.986 rpm passes 20 teeth per second — a 20 Hz fundamental, felt as much as heard — and the ε = 1.635 margin is what keeps the hand-off from stepping each pass. Designs pushed below ε = 1.2 whistle; designs coasting at 1.6 run library-quiet by comparison. The acoustics engineer\'s first question — what is your contact ratio — is this seat\'s ledger read out loud.' },
    { kind: 'example', title: 'The sliding fee at three positions — a worked pass', steps: [
      'Split the fee audit into three positions across the window: mid-approach, pitch point, near-tip recess.',
      'Take mid-approach, QP = +6.323 mm: vs = 30 × 0.006323 = 0.190 m s⁻¹ — the fee climbs at 0.03 m s⁻¹ per millimetre of offset.',
      'Take the pitch point, QP = 0: vs = 0 exactly — the pure-rolling instant; the only place the surfaces agree completely.',
      'Take near-tip recess, QP = −9 mm: vs = 30 × 0.009 = 0.270 m s⁻¹ — the recess half\'s bill, still below the approach tip\'s 0.379.',
      'Check the law\'s linearity: each position\'s fee is 30·QP, no curvature anywhere — the V of fig 5.3.4 is straight-lined by construction.',
      'Hence the lubrication read: the film\'s duty is position-dependent, heaviest at the engagement tip, and the oil\'s formulation must clear the WORST position, not the mean.',
    ], answer: '0.190 / 0 / 0.270 m s⁻¹ at the three positions — the linear fee, priced position by position.' },
    { kind: 'para', text: 'The arc-of-contact reading of the window deserves its own sentence of practice, because examiners price it separately and shops quote it separately. The path of contact KL = 24.136 mm is a length on the pressure line — the involute geometry\'s own yardstick. The arc of contact, KL/cos φ = 25.685 mm, is the same engagement read as pitch-circle arc — the drawing\'s yardstick. Dividing by cos φ converts one to the other because the pressure line meets the pitch circles at the pressure angle; the two readings will never disagree by more than that cosine. Whichever a problem quotes, check which circle it lives on before dividing: the classic half-mistake is dividing a line reading by a base pitch that belongs to the arc reading\'s circle.' },
    { kind: 'para', text: 'The idler\'s cancellation is worth proving once in algebra, because it is the ladder\'s first theorem. Chain three meshes: pinion A (t teeth) drives idler B (b teeth), idler B drives wheel C (c teeth). The first mesh gives ω_B = ω_A·t/b; the second gives ω_C = ω_B·b/c. Substitute: ω_C = ω_A·(t/b)·(b/c) = ω_A·t/c — the idler\'s tooth count appears once in a numerator and once in a denominator and vanishes. What survives is the end ratio t/c and one direction flip per mesh. This is why idlers exist as shaft-position fillers and direction reversers, never as ratio changers — and why a compound train\'s ratio is read by multiplying only the meshed pairs, never the gear list.' },
    { kind: 'para', text: 'A closing caution on rounding discipline, because the ledger\'s exactness is easy to spoil by hand. The engine\'s figures — 190.986 rpm, 95.493 rpm, ε 1.635, the 0.379 and 0.344 tips — are double-precision values displayed at their honest precision; rounding them mid-chain (190.99 into 6 then reporting 31.83) is harmless, but rounding a RATIO (2.000 into 1.9999) or a base pitch before dividing compounds quietly. The rule the whole chapter ran on: carry full precision through the arithmetic, round once at the final read-out, and let the pin engine — not mental arithmetic — own every repeated calculation.' },
    { kind: 'heading', text: 'The ratio ladder beyond the pair' },
    { kind: 'para', text: 'One pair, one entry: 2:1. Real gearboxes need more, and the bookkeeping extends by multiplication. Compound trains — two pairs on shared shafts — multiply their ratios: our 2:1 pair followed by another 2:1 gives 4:1; followed by a 3:1 stage, 6:1. Idlers — gears inserted between driver and driven — change nothing but direction: a 2:1 mesh through an idler is still 2:1, because the idler\'s tooth count enters the ledger twice, once as driven and once as driver, and cancels itself. The design question this opens — whether to climb in few big steps (fewer meshes, bigger teeth, more sliding per stage) or many small ones (more stages, smaller ratios each) — is exactly where chapter 6, Gear Trains, begins. The ladder of fig 5.3.6 is that chapter\'s first picture, borrowed early.' },
    { kind: 'figure', caption: 'fig 5.3.6 — the ratio ladder: multiply entries in compound trains, flip direction with idlers.', svg: tomRF6() },
    { kind: 'para', text: 'One last audit habit completes the bookkeeping: the nameplate cross-check. Every manufactured gearbox carries its ratio on the plate, and the field engineer\'s first diagnostic is to re-derive it: count teeth on both wheels of each stage (the covers come off anyway), multiply the readings, compare with the plate. Agreement says the box is what it claims and the fault lies elsewhere; disagreement says the plate is lying or the box was rebuilt wrong — either way, the next hour of diagnosis just changed direction. The whole audit is this seat\'s ledger read backwards, from metal back to numbers, and it works because the ratio laws are exact.' },
    { kind: 'para', text: 'Close the chapter\'s ledger with the entries it leaves open for the run-out: ch.6 takes the efficiency accounting, the compound designs and the epicyclic books; ch.7 puts the flywheel on the shaft this chapter\'s torques sized. The kinematics of the gear — profiles, teeth, window, fee, ledger — is complete. What remains is trains, and trains are just this chapter\'s arithmetic, multiplied. The register you have priced — 20 teeth at 20 rad s⁻¹ into 40 teeth at 10 — is the unit entry the whole next chapter spends its pages multiplying, balancing and cheating with friction. Keep the card.' },
    { kind: 'terms', items: [
      { term: 'velocity ratio', def: 'ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁ — four readings of one exact fact; the tooth-count reading inverted (bigger wheel, slower turn).' },
      { term: 'pitch-line velocity', def: 'v = ω·r at the pitch point — 1.0 m s⁻¹ on both wheels of our pair; the no-slip identity made arithmetic.' },
      { term: 'path of contact', def: 'KL = KP + PL — the approach 12.646 + recess 11.490 = 24.136 mm of pressure line the mesh plays out on.' },
      { term: 'arc of contact', def: 'the same window read as pitch-circle arc: KL/cos φ = 25.685 mm.' },
      { term: 'contact ratio', def: 'ε = KL/pb = 1.635 tooth-pairs in mesh — above 1 always, inside the healthy 1.2–2.0 band; the load-sharing insurance.' },
      { term: 'sliding velocity ledger', def: 'vs = 30·QP: zero at P, 0.379 at K, 0.344 at L — the approach half the dearer half.' },
      { term: 'torque ratio', def: 'T₂/T₁ = ω₁/ω₂ = 2 at constant power — conservation\'s inverse reading of the speed ratio.' },
      { term: 'idler', def: 'a gear that flips direction without touching the ratio — its tooth count cancels from the compound ledger.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 5.3', items: [
      { q: 'The four readings of our pair\'s ratio agree at 2:1. Which statement is the LAW rather than the arithmetic?',
        options: [
          'the rpm ratio equals the diameter ratio',
          'the tooth-count ratio is inverted in the speed ratio',
          'the torque ratio equals the speed ratio',
          'the base circles touch at the pitch point',
          'the pitch circles roll without slip at the pitch point',
        ], answer: 4, explain: 'Everything else on the list is bookkeeping that FOLLOWS from the no-slip law at P — the surface speeds equal there, so the radii, diameters, tooth counts and rates all fall into the same ratio. The base circles never touch (they sit inside the pitch circles), and the torque ratio is the speed ratio\'s INVERSE.' },
      { q: 'Our register\'s contact window and contact ratio read:',
        options: [
          'KL = 24.136 mm, ε = 1.635',
          'KL = 25.685 mm, ε = 1.740',
          'KL = 19.876 mm, ε = 1.347',
          'KL = 14.761 mm, ε = 1.000',
          'KL = 12.646 mm, ε = 0.857',
        ], answer: 0, explain: 'The full-depth window is KP 12.646 + PL 11.490 = KL 24.136 mm, and ε = KL/pb = 24.136/14.761 = 1.635 — engine truth. The 25.685 number is the ARC of contact (KL/cos φ) with its mismatched ratio; 19.876 and 1.347 are the stub variant\'s ledger; 14.761 is the base pitch itself.' },
      { q: 'The sliding velocity across our mesh is:',
        options: [
          'constant at the pitch-line velocity of 1.0 m s⁻¹',
          'linear in QP: 0 at P, 0.379 m s⁻¹ at K, 0.344 m s⁻¹ at L',
          'zero everywhere — involute teeth roll, never slide',
          'quadratic in QP with peaks at the tips',
          'greatest at mid-recess where the curvature peaks',
        ], answer: 1, explain: 'vs = (ω₁ + ω₂)·QP = 30·QP is linear in the offset from the pitch point: zero at P (pure roll), 0.379 m s⁻¹ at the approach tip and 0.344 m s⁻¹ at the recess tip. Option B is the classic confusion — pure roll happens ONLY at P; option A mistakes the pitch-line speed for the sliding speed, which are different quantities.' },
      { q: 'The lossless mesh carries 2 kW. The wheel-shaft torque reads:',
        options: [
          '100 N·m — the same as the pinion, power being conserved',
          '400 N·m — torque scales with the square of the ratio',
          '50 N·m — torque halves with the speed',
          '2000 N·m — torque equals power directly',
          '200 N·m — torque doubles as speed halves, P = ω·T on each shaft',
        ], answer: 4, explain: 'Conservation closes it: T_wheel = P/ω₂ = 2000/10 = 200 N·m against the pinion\'s 2000/20 = 100 N·m — the 2:1 torque ledger, the inverse of the speed ledger. The 400 option invents a square law; the 2000 option skips the division by ω.' },
      { q: 'An idler gear inserted between our pinion and wheel:',
        options: [
          'halves the ratio and reverses the direction',
          'doubles the ratio through its own tooth count',
          'leaves the ratio at 2:1 and reverses the output direction',
          'leaves both ratio and direction unchanged',
          'makes the ratio depend on the idler\'s module',
        ], answer: 2, explain: 'The idler\'s tooth count appears twice in the compound product — once as a driven wheel, once as a driver — and cancels, so the ratio stays 2:1. What changes is direction: each mesh flips the rotation, and the idler\'s single extra mesh reverses the output. Its module must match the mesh it sits in, but the ratio never reads it.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 5.3', sets: [
      { level: 'L1', questions: [
        { q: 'Write the velocity ratio of a gear pair in its four readings and mark which are inverted.',
          solution: [
            'Split the four readings and audit each.',
            'Take the readings: ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁.',
            'Mark the inversions: the speed readings (ω and N) run driver-over-driven on the left; the size readings (D and T) run driven-over-driver — the big wheel turns slow.',
            'Check the agreement: all four collapse to the same number — in our register, 2.',
          ], answer: 'ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁; the size readings are inverted relative to the speed readings.' },
        { q: 'Where is the mesh\'s only pure-rolling instant, and what is sliding everywhere else?',
          solution: [
            'Split the location from the law.',
            'Take the location: the pitch point P.',
            'Take the law: vs = (ω₁ + ω₂)·QP — zero exactly at P and growing linearly with the offset.',
            'Check the magnitude: at 1 mm off P the fee is already 30 × 0.001 = 0.030 m s⁻¹.',
          ], answer: 'Pure roll only at P; everywhere else the bill is 30·QP.' },
        { q: 'Define the contact ratio and state the two floors it must clear.',
          solution: [
            'Split the definition from the floors.',
            'Take the definition: ε = KL/pb — the contact window measured in base pitches, the number of tooth pairs sharing each load instant.',
            'Take floor one: ε > 1 — continuity; some pair is always in mesh.',
            'Take floor two: ε ≥ about 1.2 — the design band that keeps hand-offs quiet and load sharing comfortable (our pair: 1.635).',
          ], answer: 'ε = KL/pb; above 1 for continuity, above ~1.2 for quiet load sharing.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For our register, compute the wheel\'s angular speed and both shafts\' rpm.',
          solution: [
            'Split the speeds and run the conversions.',
            'Take the ratio: ω₂ = ω₁·(t/T) = 20 × (20/40) = 10 rad s⁻¹.',
            'Take the rpm conversion: N = 60ω/2π.',
            'Compute: N₁ = 60 × 20/2π = 190.986 rpm; N₂ = 60 × 10/2π = 95.493 rpm (engine truth).',
            'Check the ledger: 190.986/95.493 = 2 exactly — the rpm reading agrees.',
          ], answer: 'ω₂ = 10 rad s⁻¹; 190.986 → 95.493 rpm.' },
        { q: 'Verify the pitch-line velocity from both wheels of our pair.',
          solution: [
            'Split the verification by wheel.',
            'Take the pinion: v = ω₁·r = 20 × 0.050 = 1.0 m s⁻¹.',
            'Take the wheel: ω₂ = 10 and R = 0.100 m, so v = 10 × 0.100 = 1.0 m s⁻¹.',
            'Check: the same 1.0 m s⁻¹ from both sides — the no-slip identity at P, closed to double precision.',
          ], answer: 'v = 1.0 m s⁻¹ from both wheels.' },
        { q: 'Compute the base pitch of our pair and the arc of contact.',
          solution: [
            'Split the two quantities.',
            'Take the base pitch: pb = πm·cos φ = 15.708 × 0.9396926 = 14.761 mm.',
            'Take the window: KL = KP + PL = 12.646 + 11.490 = 24.136 mm.',
            'Take the arc: KL/cos φ = 24.136/0.9396926 = 25.685 mm (engine truth).',
            'Check: the arc exceeds the line reading by exactly the cosine — one window, two readings.',
          ], answer: 'pb = 14.761 mm; arc of contact 25.685 mm.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the full contact ledger of our pair: KP, PL, KL and ε.',
          figures: [{ caption: 'the ε arithmetic: one window, 1.635 base pitches', svg: tomRS1() }],
          solution: [
            'Split the ledger into its three entries and the ratio.',
            'Take the approach: KP = √(RA² − R²cos²φ) − R·sin φ = 12.646 mm (engine truth).',
            'Take the recess: PL = √(rA² − r²cos²φ) − r·sin φ = 11.490 mm.',
            'Take the window: KL = 12.646 + 11.490 = 24.136 mm.',
            'Take the ratio: ε = 24.136/14.761 = 1.635 — inside the healthy 1.2–2.0 band, above the continuity floor.',
          ], answer: 'KP 12.646 + PL 11.490 = KL 24.136 mm; ε = 1.635.' },
        { q: 'Explain why ε > 1 matters more to a gear design than any single-tooth strength margin.',
          solution: [
            'Split the claim into the hand-off mechanics and the load sharing.',
            'Take the hand-off: teeth enter and leave the mesh one pair at a time; with ε = 1 exactly, the leaving pair would finish its share exactly as the next begins — any error opens a gap.',
            'Take the sharing: with ε = 1.635, every load instant is carried by two pairs (one full, one partial) — deflections halve their individual share.',
            'Hence the design read: strength margins protect a tooth; the contact ratio protects the HAND-OFF — the moment teeth actually fail in service.',
          ], answer: 'ε > 1 means no hand-off is ever unloaded — the insurance that single-tooth margins cannot buy.' },
        { q: 'The stub variant of our pair runs ε = 1.347. Quantify what the undercut insurance bought.',
          solution: [
            'Split the two ledgers and price the trade.',
            'Take the full-depth ledger: KL 24.136, ε 1.635.',
            'Take the stub ledger: KP 10.360 + PL 9.516 = KL 19.876, ε = 19.876/14.761 = 1.347 (engine truth).',
            'Take the price: 0.288 of contact ratio spent — about 18 percent of the margin — for a floor lowered from 18 to 14 teeth.',
            'Hence the read: the stub remedy buys undercut insurance with load-sharing margin; both stay above the design floor, so the trade is honest when the tooth count demands it.',
          ], answer: '0.288 of ε (1.635 → 1.347) bought a 14-tooth floor against the full-depth 18.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Find the sliding velocity at QP = 10 mm and say which leg of the mesh QP = 10 mm belongs to.',
          figures: [{ caption: 'where the fee is paid: the mesh shaded by the vs law', svg: tomRS2() }],
          solution: [
            'Split the computation from the leg identification.',
            'Take the law: vs = 30·QP.',
            'Compute: vs = 30 × 0.010 = 0.300 m s⁻¹.',
            'Identify the leg: the window spans QP = −17.101 (L) to +12.646 (K); +10 mm lies on the positive side — the approach (wheel-side) leg, near the engagement tip.',
            'Check: 0.300 sits between the mid-approach 0.190 and the tip 0.379 — the linear law\'s honest ladder.',
          ], answer: '0.300 m s⁻¹ on the approach leg.' },
        { q: 'The approach tip slides faster than the recess tip (0.379 vs 0.344 m s⁻¹). Why, and what does that asymmetry cost?',
          solution: [
            'Split the geometry from the consequence.',
            'Take the geometry: the approach window KP = 12.646 mm is longer than the recess window PL = 11.490 mm — the wheel\'s addendum reaches farther across the pressure line than the pinion\'s.',
            'Take the law: vs = 30·QP scales with the offset, so the longer approach leg ends at the higher fee.',
            'Take the consequence: the lubrication duty is heavier on the approach half — the film\'s thinnest hours are spent where engagement begins.',
            'Hence the honest note: 0.035 m s⁻¹ of extra sliding is the asymmetry\'s whole price — real, priced, and one reason gear oils are tested at engagement conditions.',
          ], answer: 'The longer approach window (12.646 > 11.490) sets the higher tip fee — the engagement half is the dearer half.' },
        { q: 'Our pair drives at QP = 6.323 mm (mid-approach). Price the sliding and compare with the pitch point.',
          solution: [
            'Split the computation and the comparison.',
            'Take the law: vs = 30·QP = 30 × 0.006323 = 0.190 m s⁻¹ (engine truth).',
            'Take the comparison: at P the fee is exactly zero — pure roll.',
            'Hence the read: half-way to the tip, the fee is already 0.190 m s⁻¹ — the linear law climbs fast; the pitch point\'s rest is a single instant, not a neighbourhood.',
          ], answer: '0.190 m s⁻¹ against zero at P — the bill returns within millimetres of the pitch point.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Our pair carries 5 kW losslessly. Price both shaft torques and verify the ledger closes.',
          solution: [
            'Split the two shafts and run conservation.',
            'Take the pinion: T₁ = P/ω₁ = 5000/20 = 250 N·m.',
            'Take the wheel: T₂ = P/ω₂ = 5000/10 = 500 N·m.',
            'Check the ledger: T₂/T₁ = 2 = ω₁/ω₂ — the inverse-speed law; and ω₁T₁ = 20 × 250 = 5000 = 10 × 500 = ω₂T₂ — power flat on both shafts.',
          ], answer: 'T₁ = 250 N·m, T₂ = 500 N·m — the 2:1 torque ledger, power conserved.' },
        { q: 'Explain why the torque ledger needs no new geometry beyond the tooth counts, while the sliding ledger needs the whole contact window.',
          solution: [
            'Split the two ledgers by what they depend on.',
            'Take the torque ledger: conservation (P = ω·T) plus the tooth-count ratio is the whole story — geometry decides the SPEEDS, conservation does the rest.',
            'Take the sliding ledger: vs = 30·QP needs the actual window — KP and PL — because QP is a position along the pressure line, priced from the addendum circles and the tangent geometry.',
            'Hence the asymmetry: torque is conservation\'s reading of the ratio; sliding is geometry\'s reading of the window — one needs only the tooth counts, the other needs the whole register.',
          ], answer: 'Torque rides conservation on the tooth counts; sliding rides the contact window\'s geometry — different ledgers, different dependencies.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the bookkeeping chain: our pair (2:1) is followed by a 3:1 stage. Price the overall ratio, the output rpm from 190.986 rpm input, and say what an idler between the stages would and would not change.',
          solution: [
            'Split the compound ledger and the idler\'s audit.',
            'Take the compound ratio: 2 × 3 = 6:1 — compound trains multiply their entries.',
            'Take the output speed: N_out = 190.986/6 = 31.831 rpm (engine-consistent division).',
            'Take the idler audit: an idler inserted between the stages adds its tooth count twice — once driven, once driving — and the product cancels it: the ratio stays 6:1.',
            'Now what it changes: each mesh flips direction, so the idler reverses the output shaft — direction, never ratio.',
            'Hence the chapter hand-off: the stage-count decision (few big steps vs many small) and the efficiency accounting of compound trains open ch.6, Gear Trains — this register\'s arithmetic, multiplied.',
          ], answer: '6:1 overall; 31.831 rpm out; an idler flips direction and leaves the ratio alone — ch.6\'s opening ledger.' },
      ] },
    ] },
  ],
}

export default lessonTom503

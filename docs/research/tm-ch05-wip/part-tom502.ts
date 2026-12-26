import type { Block, Lesson } from '../../../src/data/library/types'

// seat 5.2 (tom502), ENG RUN 45 — theory-of-machines ch.5 'Toothed
// Gearing'. Orchestrator direct-write on the banked spec (spec-tom502.md)
// after the wave died empty (3 launches — the degraded-gateway law's fifth
// cycle) and the ninth recycle was ridden mid-run. Every number rides
// scripts/pin_check_tm5.py (77 checks, 0 FAILURES) at engine truth
// exactly, SOURCE_LOG key eng-tm-ch05-ground. Helper family tomQ
// (c502, f502). STUDY-NEVER-REPRODUCE absolute: the SPUR-PAIR register is
// OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomQ — palette c502, font f502 (seat 5.2 only)
// ------------------------------------------------------------------
const c502 = { ink: '#263238', mid: '#78909c', teal: '#00796b', tealInk: '#37474f', amber: '#bf360c', orange: '#4527a0', red: '#c62828', green: '#1565c0', panel: '#dfe6ec', sep: '#90a4ae', white: '#ffffff' }
const f502 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomQTxt = (x: number, y: number, s: string, size = 13, color = c502.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomQLine = (x1: number, y1: number, x2: number, y2: number, color = c502.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomQCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c502.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomQDot = (x: number, y: number, color = c502.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomQHalo = (x: number, y: number, s: string, size = 13, color = c502.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// the SPUR-PAIR register (ours): m = 5 mm, t = 20 / T = 40, phi = 20 deg.
// pin_check_tm5 truth: rA = 55, RA = 105, roots 43.75/93.75, p = 15.708,
// thickness 7.854, pb = 14.761; contact KP 12.646 / PL 11.490 / eps 1.635;
// stub rA 54 / RA 104, KP 10.360 / PL 9.516 / eps 1.347; rack floors
// 18 / 32 / 14; pair margins 21.556 / 5.611 mm; zones 3.015 / 6.031 mm.
const M502 = 5.0
const PH502 = Math.PI / 9.0
const T502 = 20, TW502 = 40
const R502 = (M502 * T502) / 2, RW502 = (M502 * TW502) / 2
const RB502 = R502 * Math.cos(PH502), RBW502 = RW502 * Math.cos(PH502)

// ------------------------------------------------------------------
// body figure 1 — the tooth anatomy, drawn to scale
// ------------------------------------------------------------------
const tomQF1 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE ANATOMY OF OUR PINION TOOTH — EVERY MILLIMETRE NAMED', 11.5, c502.ink))
  const cx = 250, cy = 168, sc = 3.4
  const rr = R502 * sc, ra = (R502 + 5) * sc, rt = (R502 - 6.25) * sc
  g.push(tomQCirc(cx, cy, rt, '#eef2f6', c502.mid, 1.6))
  g.push(tomQCirc(cx, cy, rr, 'none', c502.ink, 2.2))
  g.push(tomQCirc(cx, cy, ra, 'none', c502.teal, 2))
  g.push(tomQDot(cx, cy, c502.ink, 3.5))
  g.push(tomQHalo(cx + 4, cy + 16, 'root 43.75', 10, c502.mid))
  g.push(tomQHalo(cx + rr - 4, cy + 16, 'pitch 50', 10, c502.ink))
  g.push(tomQHalo(cx + ra - 8, cy + 16, 'tip 55', 10, c502.teal))
  // one tooth: thickness 7.854 mm at pitch circle => half-angle arcsin(3.927/50)
  const half = Math.asin(3.927 / R502)
  const a0 = -Math.PI / 2 - half, a1 = -Math.PI / 2 + half
  const arc = (r: number, a: number, a2: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  const [tx0, ty0] = arc(ra, a0, a1), [tx1, ty1] = arc(ra, a1, a1)
  const [px0, py0] = arc(rr, a0, a1), [px1, py1] = arc(rr, a1, a1)
  const [rx0, ry0] = arc(rt, a0 - 0.16, a1), [rx1, ry1] = arc(rt, a1 + 0.16, a1)
  g.push(`<path d="M ${tx0.toFixed(1)} ${ty0.toFixed(1)} A ${(ra).toFixed(1)} ${(ra).toFixed(1)} 0 0 1 ${tx1.toFixed(1)} ${ty1.toFixed(1)} L ${px1.toFixed(1)} ${py1.toFixed(1)} L ${rx1.toFixed(1)} ${ry1.toFixed(1)} A ${(rt + 8).toFixed(1)} ${(rt + 8).toFixed(1)} 0 0 0 ${rx0.toFixed(1)} ${ry0.toFixed(1)} L ${px0.toFixed(1)} ${py0.toFixed(1)} Z" fill="${c502.panel}" stroke="${c502.ink}" stroke-width="2"/>`)
  g.push(tomQHalo(cx + ra * Math.cos(-Math.PI / 2) - 6, cy + ra * Math.sin(-Math.PI / 2) - 8, 'top land', 10, c502.tealInk))
  g.push(tomQHalo(cx + 132, 84, 'addendum = 1m = 5 mm', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(cx + 132, 100, 'dedendum = 1.25m = 6.25 mm', 10.5, c502.amber, 'middle'))
  g.push(tomQHalo(cx + 132, 116, 'thickness 7.854 mm = p/2', 10.5, c502.ink, 'middle'))
  g.push(tomQHalo(cx + 132, 132, 'whole depth 11.25 mm', 10.5, c502.ink, 'middle'))
  g.push(tomQHalo(cx + 132, 148, 'face above pitch · flank below', 10.5, c502.mid, 'middle'))
  // right: the mating breathing room
  const bx = 560, by = 168
  g.push(tomQCirc(bx, by, rt * 0.82, '#eef2f6', c502.mid, 1.4))
  g.push(tomQCirc(bx, by, rr * 0.82, 'none', c502.ink, 1.8))
  g.push(tomQHalo(bx + 12, by - rr * 0.82 - 8, 'the mating tip stops 1.25 mm', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(bx + 12, by - rr * 0.82 - 24, 'short of this root — the clearance', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(bx, by + rt * 0.82 + 18, 'clearance = dedendum − addendum = 0.25m', 10.5, c502.ink, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.1 — the tooth anatomy and the breathing room: addendum, dedendum, clearance, working and whole depth', 11, c502.mid))
  return tomQSvg(800, 310, 'Tooth anatomy', g.join(''))
}

// ------------------------------------------------------------------
// body figure 2 — the three systems side by side
// ------------------------------------------------------------------
const tomQF2 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE THREE SYSTEMS ON THE SAME 20-TOOTH PINION (m = 5 mm)', 11.5, c502.ink))
  const draw = (cx: number, add: number, ded: number, phiDeg: number, label: string, col: string): void => {
    const cy = 170, sc = 2.6
    const rr = R502 * sc, ra = (R502 + add) * sc, rt = (R502 - ded) * sc
    g.push(tomQCirc(cx, cy, rt, 'none', c502.mid, 1.3))
    g.push(tomQCirc(cx, cy, rr, 'none', c502.ink, 1.8))
    g.push(tomQCirc(cx, cy, ra, 'none', col, 2))
    const half = Math.asin(3.927 / R502)
    const tilt = (Math.PI / 2) * (phiDeg / 20 - 1)
    const a0 = -Math.PI / 2 - half + tilt, a1 = -Math.PI / 2 + half + tilt
    const pt = (r: number, a: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
    const [tx0, ty0] = pt(ra, a0), [tx1, ty1] = pt(ra, a1)
    const [rx0, ry0] = pt(rt, a0 - 0.14), [rx1, ry1] = pt(rt, a1 + 0.14)
    g.push(`<path d="M ${tx0.toFixed(1)} ${ty0.toFixed(1)} A ${ra.toFixed(1)} ${ra.toFixed(1)} 0 0 1 ${tx1.toFixed(1)} ${ty1.toFixed(1)} L ${rx1.toFixed(1)} ${ry1.toFixed(1)} A ${(rt + 6).toFixed(1)} ${(rt + 6).toFixed(1)} 0 0 0 ${rx0.toFixed(1)} ${ry0.toFixed(1)} Z" fill="none" stroke="${col}" stroke-width="2.2"/>`)
    g.push(tomQHalo(cx, cy + rt + 20, label, 10.5, col, 'middle'))
  }
  draw(150, 5, 6.25, 20, '20° full-depth: add 5, ded 6.25', c502.teal)
  draw(400, 4, 5, 20, '20° stub: add 4, ded 5', c502.amber)
  draw(650, 5, 6.25, 14.5, '14½° full-depth: same depth, flatter flank', c502.orange)
  g.push(tomQHalo(400, 60, 'the stub trades 1 mm of tip for undercut insurance; the 14½° flank leans', 11, c502.ink, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.2 — the systems compared: stub teeth are shorter (rA 54 vs 55), the 14½° flank carries a thinner obliquity', 11, c502.mid))
  return tomQSvg(800, 310, 'Systems comparison', g.join(''))
}

// ------------------------------------------------------------------
// body figure 3 — the non-involute zones
// ------------------------------------------------------------------
const tomQF3 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE INVOLUTE EXISTS ONLY OUTSIDE THE BASE CIRCLE — THE ZONES BELOW IT DO NOT', 11.5, c502.ink))
  const cy = 158
  const draw = (cx: number, r: number, rb: number, sc: number, zone: number, label: string): void => {
    g.push(tomQCirc(cx, cy, r * sc, 'none', c502.ink, 2))
    g.push(tomQCirc(cx, cy, rb * sc, 'none', c502.teal, 2))
    g.push(`<circle cx="${cx}" cy="${cy}" r="${((r + rb) / 2) * sc}" fill="none" stroke="${c502.red}" stroke-width="${(zone * sc).toFixed(1)}" stroke-opacity="0.25"/>`)
    g.push(tomQDot(cx, cy, c502.ink, 3.5))
    g.push(tomQHalo(cx, cy + r * sc + 18, label, 10.5, c502.ink, 'middle'))
  }
  draw(220, 50, RB502, 2.0, 3.015, 'pinion: zone r − rb = 3.015 mm')
  draw(560, 100, RBW502, 1.0, 6.031, 'wheel: zone R − Rb = 6.031 mm — the deeper one')
  g.push(tomQHalo(400, 58, 'the red band is flank material no involute ever generates —', 11, c502.red, 'middle'))
  g.push(tomQHalo(400, 76, 'a mating tip reaching into it gouges the root: interference', 11, c502.red, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.3 — the non-involute bands of our pair: the bigger wheel owns the deeper zone', 11, c502.mid))
  return tomQSvg(800, 310, 'Non-involute zones', g.join(''))
}

// ------------------------------------------------------------------
// body figure 4 — the interference geometry with our margins
// ------------------------------------------------------------------
const tomQF4 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE CONTACT WINDOW: TIP CROSSINGS MUST STAY INSIDE THE TANGENT-POINT SPAN', 11.5, c502.ink))
  const cy = 150, o1 = 170, sc = 1.5
  const o2 = o1 + 150 * sc
  g.push(tomQCirc(o1, cy, RB502 * sc, 'none', c502.teal, 1.8))
  g.push(tomQCirc(o2, cy, RBW502 * sc, 'none', c502.teal, 1.8))
  const px = o1 + 50 * sc
  const dx = Math.sin(PH502), dy = -Math.cos(PH502)
  const L = 132
  const pt = (s: number): [number, number] => [px + dx * s * sc * 0.62, cy + dy * s * sc * 0.62]
  g.push(tomQLine(px - dx * L, cy - dy * L, px + dx * L, cy + dy * L, c502.ink, 2.4))
  g.push(tomQDot(px, cy, c502.ink, 4.5))
  g.push(tomQHalo(px + 2, cy + 20, 'P', 11, c502.ink))
  // tangent points N (wheel side, 34.202) and M (pinion side, 17.101)
  const [nx, ny] = pt(34.202), [mx, my] = pt(-17.101)
  g.push(tomQDot(nx, ny, c502.teal, 4))
  g.push(tomQHalo(nx + 6, ny - 10, 'N (34.202)', 10, c502.tealInk))
  g.push(tomQDot(mx, my, c502.teal, 4))
  g.push(tomQHalo(mx - 8, my - 10, 'M (17.101)', 10, c502.tealInk))
  // tip crossings K (12.646 wheel side) and L (11.490 pinion side)
  const [kx, ky] = pt(12.646), [lx, ly] = pt(-11.490)
  g.push(tomQDot(kx, ky, c502.amber, 4))
  g.push(tomQHalo(kx - 4, ky + 16, 'K 12.646', 10, c502.amber))
  g.push(tomQDot(lx, ly, c502.amber, 4))
  g.push(tomQHalo(lx + 6, ly + 16, 'L 11.490', 10, c502.amber))
  g.push(tomQHalo(400, 236, 'margins: K stops 21.556 mm short of N; L stops 5.611 mm short of M —', 11, c502.tealInk, 'middle'))
  g.push(tomQHalo(400, 254, 'both crossings inside the window: our 20/40 pair does NOT interfere', 11, c502.tealInk, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.4 — the interference check, priced: the wheel side carries the thin margin (5.611 mm)', 11, c502.mid))
  return tomQSvg(800, 310, 'Interference geometry', g.join(''))
}

// ------------------------------------------------------------------
// body figure 5 — the rack floor curve
// ------------------------------------------------------------------
const tomQF5 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE RACK FLOOR t_min = 2A/sin²φ — THE PHI LEVER, COMPUTED', 11.5, c502.ink))
  const x0 = 120, y0 = 232, w = 560, h = 158
  const fx = (deg: number): number => x0 + ((deg - 14) / 12) * w
  const fy = (v: number): number => y0 - ((v - 10) / 26) * h
  g.push(tomQLine(x0, y0, x0 + w, y0, c502.ink, 2))
  g.push(tomQLine(x0, y0, x0, y0 - h - 12, c502.ink, 2))
  const line = (A: number, col: string, dash = ''): void => {
    const pts: string[] = []
    for (let d = 14; d <= 26; d += 0.4) {
      pts.push(`${fx(d).toFixed(1)},${fy(2 * A / Math.sin((d * Math.PI) / 180) ** 2).toFixed(1)}`)
    }
    g.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.8"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`)
  }
  line(1, c502.teal)
  line(0.8, c502.amber, '6 5')
  const lm = (deg: number, A: number, floor: number, col: string, dy: number): void => {
    const x = fx(deg), y = fy(2 * A / Math.sin((deg * Math.PI) / 180) ** 2)
    g.push(tomQDot(x, y, col, 4.5))
    g.push(tomQHalo(x, y + dy, `${floor} teeth`, 10.5, col))
  }
  lm(14.5, 1, 32, c502.orange, 16)
  lm(20, 1, 18, c502.teal, -12)
  lm(20, 0.8, 14, c502.amber, 16)
  g.push(tomQHalo(430, 58, 'full-depth (A = 1m) solid · stub (A = 0.8m) dashed', 11, c502.ink, 'middle'))
  g.push(tomQHalo(430, 76, 'the 20° floor 17.097 → 18; the 14½° floor 31.903 → 32', 11, c502.tealInk, 'middle'))
  g.push(tomQHalo(x0 + w / 2, y0 + 20, 'pressure angle φ, degrees', 10.5, c502.mid, 'middle'))
  g.push(tomQTxt(400, 296, 'fig 5.2.5 — the phi lever: 5.5 degrees of angle more than halves the floor (32 → 18)', 11, c502.mid))
  return tomQSvg(800, 310, 'Rack floor curve', g.join(''))
}

// ------------------------------------------------------------------
// body figure 6 — the remedy ladder
// ------------------------------------------------------------------
const tomQF6 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'THE REMEDY LADDER — FOUR WAYS OUT OF UNDERCUTTING, EACH PRICED', 11.5, c502.ink))
  const rows: [string, string, string][] = [
    ['more teeth (t ≥ the floor)', '18 at 20° full-depth on the rack law', 'teeth + space'],
    ['bigger φ (the 14½° → 20° step)', 'floor 32 → 18 for the same teeth', 'thicker obliquity, shorter mesh'],
    ['stub teeth (A = 0.8m)', 'floor 13.678 → 14', 'contact ratio 1.635 → 1.347'],
    ['profile shift / centre distance', 'the cutter offset grows the effective tooth', 'new working φ, tuned pair'],
  ]
  let y = 58
  for (const [name, price, cost] of rows) {
    g.push(`<rect x="90" y="${y}" width="620" height="40" rx="8" fill="${c502.panel}" stroke="${c502.mid}" stroke-width="1.4"/>`)
    g.push(tomQHalo(110, y + 17, name, 11, c502.ink, 'start', '700'))
    g.push(tomQHalo(110, y + 32, price, 10, c502.tealInk, 'start'))
    g.push(tomQHalo(700, y + 25, cost, 10, c502.amber, 'end'))
    y += 50
  }
  g.push(tomQTxt(400, 296, 'fig 5.2.6 — every remedy exits undercutting by paying somewhere else: teeth, angle, tooth height, or a tuned centre distance', 11, c502.mid))
  return tomQSvg(800, 310, 'Remedy ladder', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s1 — the undercut tooth (L4/L6 flagship)
// ------------------------------------------------------------------
const tomQS1 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, 'SOL. — WHAT THE CUTTER DOES TO A 12-TOOTH PINION AT 20° FULL DEPTH', 11.5, c502.ink))
  const cx = 250, cy = 168, sc = 3.0
  const rr = 12 * M502 / 2 * sc, ra = rr + 5 * sc, rt = rr - 6.25 * sc
  g.push(tomQCirc(cx, cy, rt, '#eef2f6', c502.mid, 1.4))
  g.push(tomQCirc(cx, cy, rr, 'none', c502.ink, 2))
  g.push(tomQCirc(cx, cy, ra, 'none', c502.teal, 1.8))
  g.push(tomQHalo(cx, cy + rt + 16, '12 teeth: pitch 30 mm — BELOW the 18-tooth floor', 10.5, c502.red, 'middle'))
  // gouge arc: the cutter path dips below the base circle
  const rb = 30 * Math.cos(PH502) * sc
  g.push(tomQCirc(cx, cy, rb, 'none', c502.teal, 1.6, '5 4'))
  g.push(`<path d="M ${cx - 34} ${cy - 40} A ${ra.toFixed(1)} ${ra.toFixed(1)} 0 0 1 ${cx + 34} ${cy - 40}" fill="none" stroke="${c502.red}" stroke-width="3"/>`)
  g.push(`<path d="M ${cx - 30} ${cy - 52} A ${(rb + 12).toFixed(1)} ${(rb + 12).toFixed(1)} 0 0 1 ${cx + 30} ${cy - 52}" fill="none" stroke="${c502.red}" stroke-width="1.6" stroke-dasharray="4 4"/>`)
  g.push(tomQHalo(cx + 96, cy - 58, 'the cutter path (red)', 10, c502.red, 'middle'))
  g.push(tomQHalo(cx + 96, cy - 42, 'gouges below the base circle', 10, c502.red, 'middle'))
  g.push(tomQHalo(cx + 96, cy - 26, 'the root is undercut — thinned', 10, c502.red, 'middle'))
  g.push(tomQHalo(cx, cy - rb - 8, 'base circle (dashed teal)', 10, c502.tealInk, 'middle'))
  // right: the sound tooth for contrast
  const bx = 560, by = 168
  g.push(tomQCirc(bx, by, rr * 1.2, 'none', c502.ink, 2))
  g.push(tomQCirc(bx, by, rb * 1.2, 'none', c502.teal, 1.4, '5 4'))
  g.push(tomQHalo(bx, by + rr * 1.2 + 16, '18 teeth: the flank clears its own base circle', 10.5, c502.tealInk, 'middle'))
  g.push(tomQTxt(400, 296, 'fig s1 — undercutting is the cutter removing root material the involute needed: 12 < 18 undercuts at 20° full depth', 11, c502.mid))
  return tomQSvg(800, 310, 'Undercut tooth', g.join(''))
}

// ------------------------------------------------------------------
// solution figure s2 — our pair's clearance ledger (L5 flagship)
// ------------------------------------------------------------------
const tomQS2 = (): string => {
  const g: string[] = []
  g.push(tomQTxt(400, 24, "SOL. — THE MATING TIP'S CLOSEST PASS: 45 mm FROM THE PINION CENTRE vs A 43.75 mm ROOT", 11.5, c502.ink))
  const cy = 160, cx = 250, sc = 2.2
  const root = 43.75 * sc
  g.push(tomQCirc(cx, cy, root, '#eef2f6', c502.mid, 1.6))
  g.push(tomQCirc(cx, cy, 50 * sc, 'none', c502.ink, 2))
  g.push(tomQCirc(cx, cy, rb55(sc), 'none', c502.teal, 1.4, '5 4'))
  const wx = cx + 150 * sc
  g.push(tomQCirc(wx, cy, 100 * sc, 'none', c502.ink, 2))
  g.push(tomQCirc(wx, cy, 105 * sc, 'none', c502.amber, 1.8))
  g.push(tomQDot(wx, cy, c502.ink, 3))
  const tip = DOMPointLike(cx, cy, wx, cy, 45 * sc)
  g.push(tomQDot(tip.x, tip.y, c502.red, 5))
  g.push(tomQHalo(tip.x + 10, tip.y - 12, 'the wheel tip passes here', 10.5, c502.red, 'middle'))
  g.push(tomQHalo(cx, cy + root + 18, 'pinion root 43.75 — the tip never reaches: 1.25 mm of daylight', 10.5, c502.tealInk, 'middle'))
  g.push(tomQHalo(wx, cy - 105 * sc - 10, 'wheel addendum circle 105', 10.5, c502.amber, 'middle'))
  g.push(tomQTxt(400, 296, 'fig s2 — clearance is structural: a − RA = 150 − 105 = 45 > 43.75 by the 0.25m the systems table guarantees', 11, c502.mid))
  return tomQSvg(800, 310, 'Clearance ledger', g.join(''))
}
// local helper for s2: the pinion base circle at scale
function rb55(sc: number): number { return 50 * Math.cos(Math.PI / 9) * sc }
// tiny local point helper (keeps the s2 builder honest about geometry)
function DOMPointLike(x0: number, y0: number, x1: number, y1: number, d: number): { x: number; y: number } {
  const dx = x1 - x0, dy = y1 - y0
  const len = Math.hypot(dx, dy)
  return { x: x0 + (dx / len) * d, y: y0 + (dy / len) * d }
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom502: Lesson = {
  id: 'tom-tooth-terms-interference',
  number: '5.2',
  title: 'Tooth Terminology and Interference',
  concepts: [
    'module and circular pitch',
    'addendum and dedendum',
    'clearance and working depth',
    'systems of gear teeth',
    'interference',
    'undercutting',
    'minimum teeth floor',
    'profile shift remedy',
  ],
  objectives: [
    'name every circle and depth of a gear tooth and compute them from the module',
    'compare the 20° full-depth, 20° stub and 14½° systems from their proportions tables',
    'derive the rack minimum-teeth floor from pure triangle geometry',
    "audit a real pair for interference using the tangent-point window and the pair's margins",
  ],
  prerequisites: ['tom-gearing-law-involute'],
  sources: [
    'khurmi-gupta-theory-of-machines-ch12',
    'khk-involute-gear-reference',
    'wikipedia-involute-gear',
    'gate-2026-me-syllabus',
  ],
  blocks: [
    { kind: 'para', text: 'A gear tooth looks like a simple bump on a rim. It is nothing of the kind: it is the most tightly named millimetre in the whole machine shop, because every one of its circles and depths is a design decision with consequences downstream — in the cutter geometry, in the mesh kinematics, and in the failure modes this seat prices. The vocabulary is not pedantry. When a drawing says addendum 1m and dedendum 1.25m, it is declaring how far the tooth rises above and drops below the pitch circle, and those two numbers alone decide whether the mating tip has breathing room, whether the tooth can be cut honestly, and whether the mesh will interfere at the root. Learn the names and the numbers together, because in gearing the names ARE the numbers.' },
    { kind: 'para', text: 'One practical reading makes the whole register concrete: the module is the cutter selector. A gear-cutting shop stocks hobs and cutters by module-and-pressure-angle — an m = 5, 20° hob cuts every 20° full-depth gear of module 5 regardless of tooth count — so the module line of a drawing is really a note about which tool will make the part. That is why the module is standardised in discrete steps (the ISO series: 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10 …) and why designers snap their pitch diameters to the standard modules rather than the reverse: the tooth is sized around the tool that must cut it. Our register sits on the m = 5 step — mid-series, big enough for the engine-line powers the previous chapters carried, small enough that the pair\'s centre distance stays a hand-portable 150 mm.' },
    { kind: 'figure', caption: 'fig 5.2.1 — the tooth anatomy at scale: pitch 50, tip 55, root 43.75, thickness 7.854, and the 1.25 mm of clearance daylight.', svg: tomQF1() },
    { kind: 'heading', text: 'The terminology register' },
    { kind: 'para', text: 'Start with the two circles everything hangs from. The pitch circle is the rolling-equivalent friction disc — the circle whose circumference would transmit the same motion by pure rolling; for our pinion it sits at r = mt/2 = 50 mm. The base circle, from seat 5.1, is the reel the involute unwinds from: rb = r·cos φ = 46.985 mm, invisible on the finished tooth but governing everything the flank does. Between those two circles lies the tooth\'s pitch-line business. The circular pitch p = πm is the arc allowance each tooth occupies on the pitch circumference — π × 5 = 15.708 mm for our register — and the tooth thickness is half of it, 7.854 mm, the material width at the pitch circle. Module m itself is the master dollar: one number (D/T, millimetres of pitch diameter per tooth) that sizes every radius, every depth, every cutter. The inch world keeps the reciprocal — diametral pitch, teeth per inch of pitch diameter — and the two convert as m = 25.4/P.' },
    { kind: 'para', text: 'Now the depths. The addendum is the rise above the pitch circle: 1m = 5 mm in our full-depth register, so the tip circle sits at rA = 55 mm. The dedendum is the fall below it: 1.25m = 6.25 mm, putting the root circle at 43.75 mm. The difference between those two depths is the clearance, 0.25m = 1.25 mm — the deliberate daylight by which the mating tip passes the root without touching. The working depth is the depth of actual engagement, addendum plus addendum = 2m = 10 mm; the whole depth is the total cut, dedendum plus addendum = 2.25m = 11.25 mm; and the systems table carries both identities exactly (working = 2 × addendum for equal-addendum pairs, whole = working + clearance). Above the pitch circle the flank is called the face; below it, the flank proper. The top land is the tip\'s flat; the root fillet blends the flank into the root circle; and backlash is the deliberate thinning of the tooth below p/2 so the pair can mesh without jamming on thermal growth and cutting error.' },
    { kind: 'table', caption: 'the systems proportions (all identities engine-checked: working = 2 × add; whole = working + clearance)', head: ['particular', '14½° full / 20° full', '20° stub'], rows: [
      ['addendum', '1m', '0.8m'],
      ['dedendum', '1.25m', '1m'],
      ['working depth', '2m', '1.6m'],
      ['whole (total) depth', '2.25m', '1.8m'],
      ['tooth thickness', '1.5708m', '1.5708m'],
      ['clearance', '0.25m', '0.2m'],
      ['fillet radius', '0.4m', '0.4m'],
    ] },
    { kind: 'para', text: 'Backlash deserves its honest paragraph, because it is the one deliberate imperfection in the register. A mesh cut with teeth exactly p/2 thick would jam the moment temperature or cutting error made either wheel grow: the flanks would bind before the load could pass. So the tooth is thinned — a few hundredths of the module per flank — and the mesh runs with a small circumferential freedom at the pitch point. The bookkeeping reads it as lost motion: reverse the drive and the output pauses while the backlash gap closes, an error instrumentation gears cannot afford. The three-way settlement is standard: power gears carry measurable backlash (roughly 0.04·m for our class of pair), instrument gears are cut nearly tight and adjusted by spring-loading or by twin-wide gears riding the flanks, and every drawing states the number it wants rather than leaving it to the shop.' },
    { kind: 'heading', text: 'The three systems' },
    { kind: 'para', text: 'The proportions above are not one design but a family of standardised systems, and choosing among them is choosing a personality. The 14½° composite system is the Brown-and-Sharpe heritage — its tooth blends cycloidal flanks with an involute arc, and its 14½° pressure angle survives in old American gear trains. The 14½° full-depth involute keeps the angle but goes pure involute. The 20° full-depth involute is our register\'s system and the modern default. The 20° stub shortens the tooth to addendum 0.8m and dedendum 1m — on our module that is a 4 mm tip and a 5 mm root instead of 5 and 6.25 — trading tooth height for root strength. On the same 20-tooth pinion, fig 5.2.2 draws all three personalities to scale: the stub tip visibly shorter, the 14½° flank visibly leaning flatter.' },
    { kind: 'figure', caption: 'fig 5.2.2 — the three personalities on the same pinion: full-depth, stub, and the leaning 14½° flank.', svg: tomQF2() },
    { kind: 'para', text: 'Read the comparison figure once more with the register\'s numbers in hand, because the drawing is honest to the tenth of a millimetre. The full-depth tooth rises 5 mm above the pitch circle and falls 6.25 below it — tip circle 55, root 43.75. The stub tooth rises 4 and falls 5 — tip 54, root 45 — and its working depth shrinks from 10 mm to 8: the whole engagement window the mesh ever gets. The 14½° variant keeps the full-depth depths but leans its flanks: the pressure angle governs the base circle (46.985 mm at 20°, a larger 48.299 mm at 14½° — cos 14.5° keeps more of the radius), which is precisely why the old angle needs bigger minimum tooth counts: a bigger base circle leaves a shallower involute span below the pitch point, and the rack floor climbs. One angle, one circle, one floor — the systems are not style choices but a single geometric dial.' },
    { kind: 'callout', tone: 'historical', title: 'Where 14½° came from', text: 'The 14½° angle is 29/4 degrees — half of 29°, chosen by the old American composite system so that the sine of the angle works out to almost exactly one quarter (sin 14.5° = 0.2504). Shop arithmetic of the 1900s loved a quarter: the floor law\'s trigonometry dropped to simple division by four. The angle\'s convenience made it standard for half a century; the interference floor is what unmade it.' },
    { kind: 'para', text: 'The table\'s depths also carry the vocabulary\'s quiet redundancy, and knowing which identities are DEFINITIONS versus CHECKS is the examiner\'s edge. Working depth = 2 × addendum is true only for equal-addendum systems — the standard ones — while whole = working + clearance is true by construction for every system on the table. When a problem quotes three of the four depths, the fourth falls out of the identity chain rather than the memory: whole 11.25 mm, working 10 mm, clearance 1.25 mm on our register — each closable from the others, each engine-checked before this page was written. Learn the identities, not the numbers; the numbers follow from m = 5 in one multiplication each.' },
    { kind: 'para', text: 'Before leaving the systems, price the fillet line at the bottom of the table. The 0.4m fillet radius is not decoration: the root blend is where tooth bending stress concentrates, and a generous, cleanly generated fillet is worth real fatigue life. The generating cutter builds the fillet automatically — its tip corners sweep the root space between teeth — and the systems table\'s clearance (0.25m full-depth, 0.2m stub) exists precisely so the mating tip can pass the fillet\'s crest without touching it. Cut the clearance away and the mesh runs to a hard stop at engagement; the table\'s last rows are the quiet difference between a gearbox that runs cool for decades and one that flogs its own root circles at every start-up.' },
    { kind: 'para', text: 'The module\'s series steps close the register\'s arithmetic neatly. Drop to m = 4 on the same tooth counts and every radius shrinks by a fifth — pitch circles 40/80, centre distance 120 — but the tooth thickens relative to its loads only if the module\'s rise in tooth size outpaces the load, which is the whole sizing game: bigger module for more torque at the same speed, smaller module for more teeth in the same space. The systems table\'s coefficients never change with the step — 1m is always 1m — so a design\'s module choice moves every dimension together while the vocabulary stays fixed. That single-knob behaviour is why the module, not the pitch diameter, is the number stamped on the cutter.' },
    { kind: 'heading', text: 'The interference problem' },
    { kind: 'para', text: 'Here is the involute\'s one honest weakness, and it grows straight out of seat 5.1\'s construction. The involute exists only outside its base circle — the string cannot unwind inside the reel. The flank zone between the base circle and the root circle is therefore NOT involute material: on our pinion that band measures r − rb = 50 − 46.985 = 3.015 mm of radial depth, and on the wheel — the bigger wheel, the deeper band — R − Rb = 100 − 93.969 = 6.031 mm. Fig 5.2.3 shades both. Everything the mesh does above those bands is honest involute contact along the fixed pressure line; the bands themselves are the profile\'s forbidden zone.' },
    { kind: 'para', text: 'Interference is what happens when a mating tip tries to reach into that zone. The contact window along the line of action is bounded by the two base-circle tangent points — N on the wheel side at PN = R·sin φ = 34.202 mm from the pitch point, M on the pinion side at PM = r·sin φ = 17.101 mm. If the wheel\'s tip crosses the line of action farther out than N, or the pinion\'s tip farther out than M, the contact would have to happen on non-involute flank — and rigid profiles cannot negotiate that gracefully: the tip gouges the root instead. The engine prices our pair\'s crossings: the approach tip K lands at KP = 12.646 mm from P — 21.556 mm short of N — and the recess tip L lands at PL = 11.490 mm — 5.611 mm short of M. Both crossings sit inside the window with margin to spare: our 20/40 pair at 20° full depth does NOT interfere. Note the honest asymmetry: the wheel side carries the thin margin, because the wheel is the greedy side of this pair.' },
    { kind: 'figure', caption: 'fig 5.2.3 — the forbidden bands: 3.015 mm of pinion flank and 6.031 mm of wheel flank live below their base circles.', svg: tomQF3() },
    { kind: 'para', text: 'The generating view makes the band concrete. A rack cutter does not carve the finished profile in one pass — it generates it: the blank and the rack roll together as the cutter strokes, and the involute flank emerges as the envelope of the rack\'s straight cutting edges. Every point of the finished flank is therefore a witness of a rolling instant, and the envelope only exists where the rolling geometry reaches — above the base circle. Below it, the cutter\'s tip path still sweeps (that is what cuts the root clearance and the fillet), but what it leaves there is not involute and never can be. Interference is precisely a mating tip demanding contact from that swept-but-not-generated zone: the geometry cannot answer, the metal yields, and the gouge is the record.' },
    { kind: 'para', text: 'Which tip is the dangerous one is worth fixing in memory, because the two remedies differ. The approach contact begins when the WHEEL\'s tip first meets the pinion\'s flank — so a greedy wheel addendum threatens the pinion\'s root, and the wheel-side window N is the pinion\'s shield. The recess contact ends when the PINION\'s tip last touches the wheel\'s flank — so a greedy pinion addendum threatens the wheel\'s root, and the pinion-side window M is the wheel\'s shield. In our pair the wheel is the bigger body with the farther-reaching addendum circle (105 mm against the pinion\'s 55), yet its margin is the thin one: 5.611 mm against 21.556 mm. The reason is the window geometry, not the sizes — the pinion\'s shield M is intrinsically the narrow one (r·sin φ against R·sin φ), so the recess crossing, though shorter in absolute terms, sits proportionally closer to its limit. Interference audits always price BOTH margins; the thin one is the design\'s true verdict.' },
    { kind: 'figure', caption: 'fig 5.2.4 — the interference check priced: K and L inside the tangent window with margins 21.556 and 5.611 mm.', svg: tomQF4() },
    { kind: 'derivation', title: 'The rack floor, derived from triangle geometry', statement: 'the minimum pinion tooth count for a standard-addendum rack, from the tangent-window geometry alone.', steps: [
      { label: 'Set the rack case', formula: 'R \\to \\infty', explanation: 'a rack is a wheel of infinite pitch radius — its base-circle tangent point N recedes to infinity, so the wheel-side limit vanishes and the pinion-side window M carries the whole constraint.' },
      { label: 'Locate the rack tip crossing', formula: 'KP_{rack} = \\frac{a}{\\sin\\varphi}', explanation: 'the rack\'s addendum line crosses the line of action at a/sin φ from the pitch point — one clean similar-triangles read on the inclined pressure line.' },
      { label: 'Impose the window', formula: '\\frac{a}{\\sin\\varphi} \\le r\\sin\\varphi \\;\\Rightarrow\\; a \\le r\\sin^2\\varphi', explanation: 'the crossing must not pass the pinion-side tangent point M at r·sin φ — the standard-addendum tooth is honest only inside its own involute span.' },
      { label: 'Solve for the tooth count', formula: 't_{min} = \\frac{2A}{\\sin^2\\varphi}', explanation: 'with a = A·m and r = mt/2 the module cancels: the floor depends only on the addendum coefficient and the pressure angle. Pure geometry, no memorised constant.' },
    ], result: 't_min = 2A/sin²φ — 17.097 → 18 teeth at 20° full depth, 31.903 → 32 at 14½°, 13.678 → 14 at 20° stub.' },
    { kind: 'para', text: 'The engine runs the law and floors it against the systems table — and all three rows close. At 20° full depth the floor is 2/sin²20° = 17.097, which rounds UP to 18 teeth: the table\'s row. At 14½° full depth it is 2/sin²14.5° = 31.903 → 32 teeth: the second row, and the reason the old angle needed big pinions. At 20° stub the smaller addendum coefficient softens the floor to 1.6/sin²20° = 13.678 → 14 teeth: the stub row. One derivation, three table rows, zero memorisation — this is what verify-first gearing looks like. The KHK industry reference quotes 17 teeth as the 20° no-undercut floor; the honest reconciliation is that 17.097 is the exact continuous threshold, so 17 teeth sit just below it and undercut, while 18 clears. Our floor agrees with theirs to the rounding.' },
    { kind: 'figure', caption: 'fig 5.2.5 — the φ lever computed: 2A/sin²φ across the working band, the three table rows floored.', svg: tomQF5() },
    { kind: 'para', text: 'The floor also has a shop-floor reading, and it closes the loop back to the module\'s cutter-selector role. Because the generating rack\'s straight edges must reach the whole flank, the minimum tooth count is really a statement about the cutter\'s tip corner clearance: below the floor, the corner sweeps through the flank\'s own territory and the tooth leaves the machine already undercut. Inspection therefore watches the root: a gear that passes the floor check shows a smooth involute from base circle outward and a clean fillet below it, while an undercutter shows the gouge\'s tell-tale nick where the flank should have met the fillet. The designer\'s floor law and the inspector\'s root check are the same fact read in two rooms.' },
    { kind: 'heading', text: 'Undercutting and the remedies' },
    { kind: 'para', text: 'What actually happens when a gear is cut below its floor? The cutter is a rack-tooth shape generating the involute, and on a too-small pinion its path sweeps below the base circle into the forbidden band: it removes root material the profile needed, leaving a thinned, undercut root. Undercutting is not a cosmetic flaw — it removes the tooth\'s strongest cross-section at exactly the point bending stress concentrates, and it also cuts away part of the working flank, shortening the mesh. Fig s1 in the exercises draws the gouge on a 12-tooth pinion at 20° full depth: 12 < 18, so the cutter bites and the root pays.' },
    { kind: 'para', text: 'The remedy ladder prices four exits. More teeth: run the pinion at or above the floor — the cleanest cure, paid in space and centre distance. A bigger pressure angle: the φ lever of fig 5.2.5, which moved the whole industry from 14½° to 20° and halves the floor. Stub teeth: shrink the addendum to 0.8m and the floor drops to 14 — bought with the contact ratio, which on our own pair falls from 1.635 to 1.347 when the teeth are stubbed. Profile shift: slide the cutter outward relative to the blank, growing the effective tooth and relocating the profile — the modern precision answer, paid in a tuned pair of shifts that must balance across the mesh. And the fifth, subtler lever: a larger centre distance relaxes the approach-side window the same way it did in seat 5.1\'s stretch test. Every exit is honest; every exit pays. Fig 5.2.6 carries the ladder.' },
    { kind: 'figure', caption: 'fig 5.2.6 — the remedy ladder: four exits, each priced where it pays.', svg: tomQF6() },
    { kind: 'para', text: 'The profile-shift remedy deserves three more sentences, because it is the one the modern shop reaches for and the one the examiners love to price. Sliding the cutting rack outward by x·m (the shift coefficient x times the module) grows the tooth\'s effective thickness at the pitch circle and pushes the generated involute outward — the flank the cutter leaves starts higher above the base circle, so the forbidden band is effectively avoided even at tooth counts below the standard floor. The price is bookkeeping: a shifted pinion needs a shifted mate (or a tuned centre distance) so the mesh\'s working pressure angle and backlash come out right, and the strength gain at the root arrives with a slightly pointed tip at large shifts. The systems table\'s neat 1m/1.25m depths are the x = 0 default; every deviation from them is a deliberate, priced, balanced decision — never an accident.' },
    { kind: 'callout', tone: 'warn', title: 'The floor is about the CUTTER, not the mesh', text: 'The rack floor 2A/sin²φ is the condition for generating an honest involute flank with a standard rack cutter. A pair can sometimes RUN below the floor (the tips simply miss the fillet) — but the tooth is weakened by the undercut, and the examination answer is the floor, not the luck of the mesh.' },
    { kind: 'para', text: 'The register also shows why the vocabulary pays its way in conversation. Say addendum circle and every listener in the shop knows the same 55 mm circle; say tip circle and half the room draws a different edge. The standard terms are load-bearing: a drawing note that reads dedendum 1.25m to the 1.5708m thickness transmits a complete cutting instruction in six words, and the shop three cities away machines exactly the part the designer imagined. That shared precision is the systems table\'s real product — the vocabulary is the interface between design and manufacture, and this seat\'s register is its working example.' },
    { kind: 'para', text: 'A final shop-floor note ties the vocabulary to the inspection bench. The register\'s circles are checked with the tools the names deserve: the pitch diameter by measurement over precision pins seated in the tooth spaces (the pin size computed from the module and pressure angle), the root by ball-ended probes that trace the fillet, the profile by involute-testing machines that roll a master disc and compare the flank against the true inv-function curve. A gear that measures true on those instruments is the vocabulary made metal — every named depth where the drawing put it, the forbidden band clean, the fillet smooth. The terminology of this seat is not drawing decoration; it is the inspection plan\'s table of contents.' },
    { kind: 'para', text: 'Close the seat with the pair we actually own. Our 20/40 register at 20° full depth clears both tangent limits with margins 21.556 and 5.611 mm — no interference, no undercut, full-depth teeth at the standard 1m addendum. Its contact ratio, priced in the next seat, runs 1.635 — comfortably above the 1.2 design band. That is what a well-chosen pair looks like: every floor cleared with margin, every remedy unspent, and the vocabulary to prove it. The next seat closes the chapter with the bookkeeping — the ratios, the contact window and the sliding fee, all priced on the same register you can now name millimetre by millimetre.' },
    { kind: 'terms', items: [
      { term: 'module m', def: 'pitch diameter per tooth, D/T = 5 mm in our register; the one number that sizes every radius and depth.' },
      { term: 'circular pitch', def: 'p = πm — the arc allowance per tooth on the pitch circle (15.708 mm); tooth thickness is its half.' },
      { term: 'addendum / dedendum', def: 'the rise above (1m = 5 mm) and fall below (1.25m = 6.25 mm) the pitch circle; tip and root circles 55 and 43.75 mm.' },
      { term: 'clearance', def: 'dedendum − addendum = 0.25m — the daylight the mating tip passes the root by (1.25 mm on our pair).' },
      { term: 'working / whole depth', def: '2m of engagement depth; 2.25m of total cut — both identities engine-checked.' },
      { term: 'interference', def: 'a mating tip contacting flank below the base circle — the non-involute band gouged instead of rolled.' },
      { term: 'undercutting', def: 'the cutter removing root material below the base circle on a sub-floor tooth; the root thinned where stress concentrates.' },
      { term: 'rack floor', def: 't_min = 2A/sin²φ — the minimum-tooth law derived from the tangent window; 18 at 20° full depth, 32 at 14½°, 14 at 20° stub.' },
      { term: 'profile shift', def: 'the cutter offset that grows the effective tooth and dodges the floor — paid in a balanced pair of shifts and a tuned centre distance.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 5.2', items: [
      { q: 'For our register (m = 5 mm), the circular pitch p and tooth thickness read:',
        options: [
          'p = 15.708 mm, thickness = 5.000 mm',
          'p = 15.708 mm, thickness = 7.854 mm',
          'p = 14.761 mm, thickness = 7.381 mm',
          'p = 10.000 mm, thickness = 5.000 mm',
          'p = 15.708 mm, thickness = 15.708 mm',
        ], answer: 1, explain: 'p = πm = π × 5 = 15.708 mm and the thickness is its half, 7.854 mm. The 14.761 option is the BASE pitch (p·cos φ) — a different yardstick for a different circle; the other distractors misread the half-thickness law or confuse module with pitch.' },
      { q: 'The 20° stub system shortens the tooth to:',
        options: [
          'addendum 1.25m, dedendum 1m — a taller tip, shorter root',
          'addendum 0.8m, dedendum 1m — on our register a 4 mm tip and 5 mm root',
          'addendum 0.5m, dedendum 0.5m — a half-height tooth',
          'addendum 1m, dedendum 1.1m — a deeper root only',
          'addendum 1m, dedendum 1.25m — identical to full depth',
        ], answer: 1, explain: 'The stub system\'s defining move is the shortened addendum: 0.8m up, 1m down — 4 mm and 5 mm at our module. The proportions table carries the whole set (working 1.6m, whole 1.8m, clearance 0.2m), and the identity checks close exactly on those coefficients.' },
      { q: 'The rack minimum-teeth floor at 20° full depth is:',
        options: [
          '12 teeth, floored from 11.4',
          '14 teeth, floored from 13.678 — the stub row mistaken for full depth',
          '18 teeth, floored from the continuous threshold 17.097',
          '17 teeth exactly, by the KHK convention',
          '32 teeth, floored from 31.903',
        ], answer: 2, explain: 'The law 2A/sin²φ gives 17.097 at 20° with A = 1 — and the tooth count must clear the threshold, so 18 is the floor. The 17 quote is the industry\'s shorthand for the continuous threshold (17 teeth sit below 17.097 and undercut); 14 is the stub row and 32 the 14½° row.' },
      { q: 'Interference becomes possible when:',
        options: [
          'a mating tip crosses the line of action beyond a base-circle tangent point',
          'the base circle is larger than the pitch circle',
          'the circular pitch exceeds the base pitch',
          'the pressure angle exceeds the friction angle',
          'the tooth thickness drops below half the circular pitch',
        ], answer: 0, explain: 'The contact window along the line of action is bounded by the tangent points N and M; a tip crossing outside the window demands contact on non-involute flank, which gouges. The base circle is always the SMALLER circle (rb = r·cos φ), the pitch/base relation is normal geometry, and the friction angle belongs to lubrication.' },
      { q: 'Stubbing our pair (full-depth → stub) moves the contact ratio from 1.635 to 1.347. The honest reading is:',
        options: [
          'the ratio changed because the tooth counts changed',
          'the sliding velocity doubled with the shorter teeth',
          'nothing changed — contact ratio is tooth-count-only',
          'the mesh is now broken — below 1 the pair disengages',
          'the mesh stays continuous but carries less margin — the stub remedy\'s price',
        ], answer: 4, explain: 'Both ratios sit above 1 (continuity) and above the 1.2 design floor — the mesh is healthy, just with less load-sharing margin. Stubbing shortened the teeth, which shortened the contact window (KL 24.136 → 19.876 mm) while the base pitch stayed 14.761. The tooth counts never moved, so the velocity ratio is untouched, and the sliding law rides QP, not the tooth height.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 5.2', sets: [
      { level: 'L1', questions: [
        { q: 'Define module, and explain why one number sizes the whole tooth.',
          solution: [
            'Split the definition from its reach.',
            'Take the definition: module m = pitch diameter / tooth count — 5 mm in our register.',
            'Take the reach: every radial dimension of the standard systems is a coefficient times m — pitch radius mt/2, addendum 1m, dedendum 1.25m, thickness 1.5708m.',
            'Check the consequence: one cutter per module-and-pressure-angle cuts every tooth count in the system — the module is what makes gears interchangeable.',
          ], answer: 'm = D/T; every standard depth and radius is a fixed coefficient of it.' },
        { q: 'Name the two circles of a tooth and say which one is invisible on the finished gear but governs the flank.',
          solution: [
            'Split the two circles and their roles.',
            'Take the pitch circle: the rolling-equivalent disc, visible in every drawing, carrying the circular pitch and thickness bookkeeping.',
            'Take the base circle: rb = r·cos φ = 46.985 mm — never machined, never seen, yet the involute unwinds from it and the ratio ultimately rides it.',
            'Hence the paradox: the most important circle of the tooth is the one the finished gear cannot show.',
          ], answer: 'Pitch circle (the bookkeeping) and base circle (the law) — the base circle is invisible and decisive.' },
        { q: 'What is backlash, and why is a gear tooth deliberately cut thin?',
          solution: [
            'Split the quantity from its purpose.',
            'Take the quantity: backlash is the deliberate gap between mating flanks — the tooth cut slightly thinner than p/2.',
            'Take the purpose: thermal growth, cutting error and bearing play would otherwise jam the mesh; the gap lets the pair run free.',
            'Check the cost: backlash adds a small lost motion at reversal — instrumentation gears pay for tightness by cutting backlash nearly out.',
          ], answer: 'Deliberate flank clearance so the mesh never jams — paid in reversal lost-motion.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For our register (m = 5 mm), compute the circular pitch, the tooth thickness, and the whole depth.',
          solution: [
            'Split the three quantities and run the coefficients.',
            'Take the circular pitch: p = πm = 15.708 mm.',
            'Take the thickness: p/2 = 7.854 mm (the 1.5708m coefficient of the systems table).',
            'Take the whole depth: 2.25m = 2.25 × 5 = 11.25 mm (dedendum 6.25 + addendum 5).',
            'Check the identity: working depth 2m = 10 mm + clearance 0.25m = 1.25 mm gives 11.25 mm — the table\'s total-depth identity closes.',
          ], answer: 'p = 15.708 mm; thickness 7.854 mm; whole depth 11.25 mm.' },
        { q: 'Compute the clearance on our pair and explain what it protects.',
          solution: [
            'Split the number from the protection.',
            'Take the number: clearance = dedendum − addendum = 6.25 − 5 = 1.25 mm = 0.25m (engine-checked identity).',
            'Take the protection: the mating wheel tip passes the pinion root at a − RA = 150 − 105 = 45 mm from the pinion centre against a 43.75 mm root — 1.25 mm of daylight, exactly the clearance.',
            'Hence the design law: the tip never drags the root even at full engagement — the systems table builds the breathing room in.',
          ], answer: '1.25 mm — the daylight between the mating tip\'s closest pass (45 mm) and the root circle (43.75 mm).' },
        { q: 'A wheel of our register has 40 teeth. Compute its root-circle radius and its non-involute zone depth.',
          solution: [
            'Split the two radii.',
            'Take the root: R − 1.25m = 100 − 6.25 = 93.75 mm.',
            'Take the base: Rb = R·cos 20° = 93.969 mm (engine truth).',
            'Now the zone: R − Rb = 100 − 93.969 = 6.031 mm of flank below the base circle — non-involute material.',
            'Check the comparison: the wheel\'s zone is twice the pinion\'s 3.015 mm — the bigger wheel owns the deeper forbidden band, which is why the interference margins are thinnest on the wheel side.',
          ], answer: 'Root 93.75 mm; zone 6.031 mm — twice the pinion\'s band.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert our pair to the stub system: compute the new tip and root circles and the new working depth.',
          solution: [
            'Split the conversion into the two coefficient changes.',
            'Take the tip: rA_stub = r + 0.8m = 50 + 4 = 54 mm (was 55).',
            'Take the root: root_stub = r − 1m = 50 − 5 = 45 mm (was 43.75).',
            'Take the working depth: 1.6m = 8 mm (was 10) — the engagement window shrank 2 mm.',
            'Check the whole: working 8 + clearance 1 = 9 mm = 1.8m — the stub row\'s identity closes.',
            'Check the window: the stub\'s shorter teeth shrink the contact ledger to KP = 10.360 + PL = 9.516 = KL 19.876 mm — the ε 1.347 the remedy ladder charged.',
          ], answer: 'Tip 54 mm, root 45 mm, working depth 8 mm.' },
        { q: 'Compare the two systems\' tooth thickness at the pitch circle and say why it does not change.',
          solution: [
            'Split the coefficient from the geometry it touches.',
            'Take the coefficient: thickness = 1.5708m in BOTH systems — 7.854 mm at our module.',
            'Take the reason: stubbing changes the tooth\'s HEIGHT (addendum and dedendum), not its arc allowance at the pitch circle.',
            'Check the bookkeeping: the pitch circle, circular pitch and thickness belong to the pitch geometry the two systems share; only the depths above and below it move.',
          ], answer: 'Unchanged at 7.854 mm — stubbing trims height, not pitch-circle width.' },
        { q: 'The 14½° composite system appears in heritage gear trains. State its place in the proportions table and the one number that makes it a different personality.',
          solution: [
            'Split the row from the personality.',
            'Take the row: the composite system shares the full-depth coefficients — addendum 1m, dedendum 1.25m, thickness 1.5708m, clearance 0.25m, fillet 0.4m.',
            'Take the personality: the 14½° pressure angle — the flank leans flatter, the obliquity is thinner, the inv-function sits lower (0.005545 vs 0.014904).',
            'Hence the cost: the same geometry carries the 32-tooth rack floor — the old angle needed big pinions, which is the number that retired it.',
          ], answer: 'Same depths as full-depth, but at 14½° — and that angle prices the 32-tooth floor.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the rack floor value at 20° full depth and floor it to the systems-table row.',
          solution: [
            'Split the derivation from the floor.',
            'Take the law: t_min = 2A/sin²φ with A = 1, φ = 20°.',
            'Compute: sin²20° = 0.116978, so t_min = 2/0.116978 = 17.097 (engine truth).',
            'Floor: a tooth count must CLEAR the threshold, so 18 teeth — the table\'s row.',
            'Check the neighbourhood: 17 teeth sit below 17.097 and undercut — the KHK 17-quote is the continuous threshold itself.',
          ], answer: '17.097 → 18 teeth.' },
        { q: 'Compute the stub-system floor at 20° and explain how the shorter tooth bought it.',
          figures: [{ caption: 'what the cutter does below the floor: the 12-tooth gouge', svg: tomQS1() }],
          solution: [
            'Split the computation from the mechanism.',
            'Take the law: t_min = 2A/sin²φ with A = 0.8.',
            'Compute: 1.6/0.116978 = 13.678 → floor 14 teeth (engine truth) — four teeth below the full-depth floor.',
            'Now the mechanism: the stub\'s shorter addendum pulls the cutter\'s tipping path up, away from the base circle, so the forbidden band is reached later — smaller pinions clear.',
            'Hence the price ledger: the rescue costs contact ratio (1.635 → 1.347 on our pair) — shorter teeth, shorter window, less load-sharing margin.',
          ], answer: '13.678 → 14 teeth; the shorter addendum buys the lower floor at the contact ratio\'s expense.' },
        { q: 'A heritage pair runs a 14½° full-depth pinion. What is its floor, and what does that number explain about old gearboxes?',
          solution: [
            'Split the computation from the explanation.',
            'Take the law: 2/sin²14.5° = 2/0.062724 = 31.903.',
            'Floor: 32 teeth — the table\'s row.',
            'Now the explanation: every pinion in a 14½° train needed at least 32 teeth to be cut honestly — big pinions, big centres, heavy boxes.',
            'Hence the history: the 20° step (floor 18) is what let gearboxes shrink; the old angle survives where the teeth are already big and slow.',
          ], answer: '31.903 → 32 teeth — the number that kept 14½° gearboxes large.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Audit our 20/40 pair for interference using the tangent-point window: price both margins.',
          figures: [{ caption: 'the wheel tip\'s closest pass vs the pinion root — the structural clearance', svg: tomQS2() }],
          solution: [
            'Split the audit into the two windows.',
            'Take the wheel-side window: PN = R·sin φ = 34.202 mm; the approach tip crosses at KP = 12.646 mm — a margin of 21.556 mm.',
            'Take the pinion-side window: PM = r·sin φ = 17.101 mm; the recess tip crosses at PL = 11.490 mm — a margin of 5.611 mm.',
            'Check the verdict: both crossings inside the window with healthy margin — the pair does NOT interfere.',
            'Hence the honest note: the wheel side carries the thin margin (5.611 mm) — the greedy side of this pair.',
          ], answer: 'Margins 21.556 mm (wheel side) and 5.611 mm (pinion side) — clean pair, thin side noted.' },
        { q: 'Explain why the wheel\'s non-involute zone (6.031 mm) is deeper than the pinion\'s (3.015 mm) yet the interference margins favour the wheel side.',
          solution: [
            'Split the two facts and resolve the apparent tension.',
            'Take the zones: the band depth is r(1 − cos φ) — it grows with the pitch radius, so the wheel\'s 6.031 mm is twice the pinion\'s 3.015 mm.',
            'Take the margins: the window half-widths are r·sin φ and R·sin φ — the wheel side window (34.202 mm) is the WIDE one, and the tips (12.646/11.490 mm) sit far inside it.',
            'Resolve: the zone is about the FLANK\'s own material; the margin is about the TIP\'s crossing — a big wheel has both a deeper band and a much wider window, and the window wins.',
            'Hence the read: zone depth scales with radius, but so does the window — interference is decided by the crossing, not the band.',
          ], answer: 'The band scales with radius but so does the tangent window — the wheel\'s wide window (34.202 mm) is what saves it.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A design brief demands a 12-tooth pinion at 20° full depth. Diagnose, then prescribe with numbers from the remedy ladder.',
          solution: [
            'Split the diagnosis from the prescription.',
            'Take the diagnosis: the floor at 20° full depth is 17.097 → 18 teeth; 12 < 18, so the cutter undercuts the root — fig s1\'s gouge.',
            'Now remedy one, teeth: raise the pinion to 18 — the clean cure, paid in centre distance and space.',
            'Now remedy two, stub: at A = 0.8m the floor is 13.678 → 14; 12 still undercuts — stub alone does not save this pinion.',
            'Now remedy three, profile shift: the cutter offset grows the effective tooth; the precision answer, paid in a balanced shift pair.',
            'Hence the prescription: 18 full-depth teeth if the housing allows; otherwise a profile-shifted 12-tooth pinion against a shifted mate — and never a bare 12-tooth full-depth cut.',
          ], answer: '12 < 18 undercuts; the exits are 18 teeth (space) or a profile-shifted pair (precision) — stub alone stops at 14.' },
      ] },
    ] },
  ],
}

export default lessonTom502

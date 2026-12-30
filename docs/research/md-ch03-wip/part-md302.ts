import type { Block, Lesson } from '../../../types'

// seat 3.2 (md302), ENG RUN 56 — machine-design ch.3, lesson 'Goodman, Soderberg, Gerber'.
// Orchestrator direct-write on the banked spec (spec-md302.md) after the swarm wave died empty
// twice (the degraded-gateway law, tenth cycle — the direct-write fallback behind every seat,
// per the RUN 50-56 precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-gloss, warm coach — while
// every formal anchor and every Cengage solution staircase stays (Sol. inline, Now,/So,/Hence,
// ∴ terminal line, no step numbers).
// REGISTER M15 (the vocabulary + the three lines): cycle W sigma_max 350, sigma_min -50 ->
//   sigma_m = 150 EXACT, sigma_a = 200 EXACT, R = -50/350 = -0.142857, A = 200/150 = 1.333333;
//   the zoo (fully reversed sigma_m 0 / R -1; released sigma_m = sigma_a, R = 0; static sigma_a 0
//   / R = +1; any 0-to-max cycle A = 1 EXACT). Se = 190.656140 (3.1's funnel), S_ut = 600,
//   S_y = 380. Goodman 1/n = sigma_a/Se + sigma_m/S_ut -> n = 0.769818; Soderberg 1/n =
//   sigma_a/Se + sigma_m/S_y -> n = 0.692643; Gerber (n·sigma_a/Se) + (n·sigma_m/S_ut)² = 1 ->
//   n = 0.904533; ALL THREE UNSAFE (n < 1), ordering n_S < n_G < n_Ger. Load line sigma_a =
//   A·sigma_m: intersect sigma_m* = 115.472644, sigma_a* = 153.963526, identity n = sigma_m*/sigma_m.
//   De-rate x0.6 -> (210, -30): sigma_m 90 EXACT, sigma_a 120 EXACT; n = 1.283029 / 1.154405 /
//   1.507556 SAFE; scaling law n scales as 1/t (0.769818/0.6 = 1.283029); the Soderberg-Goodman
//   gap = sigma_m·(1/S_y - 1/S_ut) = 90·(1/380 - 1/600) = 0.086842; yield line: de-rated peak
//   210 < 380 passes, cycle W's raw peak 350 < 380 passes but the local (notched) peak does not.
// The real-book map: Shigley ch.7 — 7.11 Characterizing Fluctuating Stresses, 7.12 Fatigue
//   Failure Criteria for Fluctuating Stress (section TITLES only, no numbers reproduced).
// The carries: Se = 190.656140 from 3.1's funnel; Kt = 3 / q = 0.9 / Kf = 2.8 from ch.2 (teased
//   here, priced in 3.3); the ch.2 hydrostatic verdict remembered.
// All numbers ride scripts/pin_check_md3.py (97/97 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdK — palette c752, font f752 (seat 3.2 only)
// ------------------------------------------------------------------
const c752 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e7e3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f752 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdKSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdKTxt = (x: number, y: number, s: string, size = 13, color = c752.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f752 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdKLine = (x1: number, y1: number, x2: number, y2: number, color = c752.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdKCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c752.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdKDot = (x: number, y: number, color = c752.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdKArrow = (x1: number, y1: number, x2: number, y2: number, color = c752.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdKLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdKHalo = (x: number, y: number, s: string, size = 13, color = c752.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f752 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdKPoly = (pts: [number, number][], color = c752.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdKRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c752.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdKPill = (cx: number, cy: number, s: string, size = 11.5, color = c752.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef0f3" stroke="' + c752.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f752 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdKBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef0f3" stroke="' + c752.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f752 + '" font-size="11" fill="' + c752.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdKPlate = (x: number, y: number, w: number, h: number, fill = c752.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c752.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the cycle anatomy
// ------------------------------------------------------------------
const mdKF1 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'ONE CYCLE, TOLD IN TWO NUMBERS — THE MIDDLE AND THE SWING', 11.5, c752.ink))
  g.push(mdKPlate(60, 40, 780, 240, '#f3f1f5'))
  // zero line
  g.push(mdKLine(100, 160, 800, 160, c752.mid, 1.6))
  // waveform: sm=150 above zero -> y 160-45 scaled; amplitude 200
  const x0 = 140, x1 = 760, yMid = 100, amp = 66
  g.push(mdKPoly([[x0, yMid + amp], [x0 + 77, yMid - amp], [x0 + 155, yMid + amp], [x0 + 232, yMid - amp], [x0 + 310, yMid + amp], [x0 + 387, yMid - amp], [x0 + 465, yMid + amp], [x0 + 542, yMid - amp], [x0 + 620, yMid + amp]], c752.teal, 2.8))
  g.push(mdKLine(x0, yMid, x0 + 620, yMid, c752.amber, 1.6, '6 4'))
  g.push(mdKHalo(700, 96, 'sigma_m = 150 — the steady middle', 10.5, c752.amber, 'end'))
  g.push(mdKHalo(700, 60, 'sigma_a = 200 — the swing around it', 10.5, c752.tealInk, 'end'))
  g.push(mdKHalo(700, 132, 'sigma_max = 350', 10.5, c752.ink, 'end'))
  g.push(mdKHalo(700, 178, 'sigma_min = -50', 10.5, c752.ink, 'end'))
  g.push(mdKTxt(450, 296, 'cycle W: sigma_max 350, sigma_min -50 — read it as a 150 MPa steady pull PLUS a 200 MPa swing', 11, c752.mid))
  return mdKSvg(900, 302, 'waveform of cycle W with the steady middle 150 MPa and the swing amplitude 200 MPa marked', g)
}

// ------------------------------------------------------------------
// body figure F2 — the cycle zoo
// ------------------------------------------------------------------
const mdKF2 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'THE ZOO — FOUR FAMOUS CYCLES AND THEIR PAPERS (R AND A)', 11.5, c752.ink))
  const cells: [number, number, string, string][] = [
    [0, 0, 'fully reversed (200, -200)', 'sigma_m 0 · R = -1'],
    [1, 0, 'released (0 to 300)', 'sigma_m = sigma_a · R = 0'],
    [2, 0, 'static (200 held)', 'sigma_a 0 · R = +1'],
    [3, 0, 'zero-to-max (0 to 250)', 'A = 1 EXACT'],
  ]
  cells.forEach((c, i) => {
    const px = 70 + (i % 2) * 390, py = 52 + Math.floor(i / 2) * 150
    g.push(mdKPlate(px, py, 350, 120, '#f3f1f5'))
    const zx = px + 30, zy = py + 60, zw = 140
    const wave = i === 0 ? [[zx, zy], [zx + 35, zy - 34], [zx + 70, zy], [zx + 105, zy + 34], [zx + 140, zy]]
      : i === 1 ? [[zx, zy], [zx + 35, zy - 34], [zx + 70, zy], [zx + 105, zy - 34], [zx + 140, zy]]
      : i === 2 ? [[zx, zy], [zx + 140, zy]]
      : [[zx, zy], [zx + 35, zy - 44], [zx + 70, zy], [zx + 105, zy - 44], [zx + 140, zy]]
    g.push(mdKLine(zx, zy, zx + zw, zy, c752.mid, 1.4))
    g.push(mdKPoly(wave as [number, number][], c752.teal, 2.4))
    g.push(mdKHalo(zx + zw + 12, zy - 24, c[2], 10.5, c752.ink, 'start'))
    g.push(mdKHalo(zx + zw + 12, zy - 6, c[3], 10, c752.amber, 'start'))
  })
  g.push(mdKTxt(450, 342, 'R is the min/max ratio; A is the amplitude/mean ratio — the two papers every cycle carries', 11, c752.mid))
  return mdKSvg(900, 356, 'four cycle waveforms labeled fully reversed, released, static and zero-to-max with their R and A ratios', g)
}

// ------------------------------------------------------------------
// body figure F3 — the Haigh arena with the three fences
// ------------------------------------------------------------------
const mdKF3 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'THE ARENA — MEAN ACROSS, SWING UP, THREE FENCES OF SAFETY', 11.5, c752.ink))
  g.push(mdKPlate(70, 40, 760, 300, '#f3f1f5'))
  g.push(mdKArrow(120, 320, 120, 60, c752.mid, 1.8))
  g.push(mdKArrow(120, 320, 810, 320, c752.mid, 1.8))
  g.push(mdKHalo(104, 72, 'sigma_a', 10.5, c752.tealInk))
  g.push(mdKHalo(770, 306, 'sigma_m', 10.5, c752.tealInk))
  // Gerber parabola from (0,Se~y230) to (Sut x=690, y=320): approximate curve
  g.push(mdKPoly([[120, 232], [230, 262], [340, 286], [450, 302], [560, 312], [690, 320]], c752.orange, 2.2))
  // Goodman line (600,0) -> (0,Se)
  g.push(mdKLine(120, 232, 690, 320, c752.teal, 2.6))
  // Soderberg line (380,0) -> (0,Se)
  g.push(mdKLine(120, 232, 522, 320, c752.red, 2.6))
  // axis marks
  g.push(mdKHalo(126, 244, 'Se = 190.656140', 10, c752.ink, 'start'))
  g.push(mdKHalo(690, 340, 'S_ut 600', 10, c752.tealInk))
  g.push(mdKHalo(522, 340, 'S_y 380', 10, c752.red))
  // operating point (150, 200): x = 120 + 150*(570/600)=262.5, y = 320 - 200*(260/Se_scaled)... use visual
  const opx = 280, opy = 130
  g.push(mdKDot(opx, opy, c752.ink, 5))
  g.push(mdKHalo(opx + 10, opy - 8, 'cycle W at (150, 200)', 10.5, c752.ink, 'start'))
  // load line through origin and point
  g.push(mdKLine(120, 320, 420, 62, c752.amber, 1.8, '7 4'))
  g.push(mdKHalo(430, 58, 'the load line A = 1.333333', 10, c752.amber, 'start'))
  g.push(mdKHalo(430, 236, 'Gerber bulges out — most room', 10, c752.orange, 'start'))
  g.push(mdKHalo(560, 282, 'Goodman — the everyday fence', 10, c752.tealInk))
  g.push(mdKHalo(400, 300, 'Soderberg — strictest', 10, c752.red))
  return mdKSvg(900, 356, 'Haigh diagram with Soderberg line, Goodman line and Gerber parabola, the operating point and the load line', g)
}

// ------------------------------------------------------------------
// body figure F4 — the ordering verdict
// ------------------------------------------------------------------
const mdKF4 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'THE VERDICT ON CYCLE W — THREE FENCES, THREE NUMBERS, ONE TRUTH: n BELOW 1', 11.5, c752.ink))
  const rows: [string, number, string][] = [
    ['Soderberg', 0.692643, 'the strict teacher'],
    ['Goodman', 0.769818, 'the fair teacher'],
    ['Gerber', 0.904533, 'the generous teacher'],
  ]
  rows.forEach((r, i) => {
    const y = 62 + i * 64
    g.push(mdKHalo(120, y + 20, r[0], 11.5, c752.ink, 'start'))
    g.push(mdKRect(230, y, 420 * r[1], 32, i === 0 ? '#e8d3d3' : i === 1 ? '#e0ddd3' : '#dcd3e8', c752.teal, 1.6))
    g.push(mdKHalo(230 + 420 * r[1] + 16, y + 20, 'n = ' + r[1].toFixed(6), 11, i === 2 ? c752.orange : c752.red, 'start'))
    g.push(mdKHalo(120, y + 40, r[2], 10, c752.mid, 'start'))
  })
  g.push(mdKLine(230 + 420, 52, 230 + 420, 244, c752.red, 2, '6 4'))
  g.push(mdKHalo(660, 46, 'the fence at n = 1', 10.5, c752.red))
  g.push(mdKTxt(450, 288, 'every bar stops short of the fence — cycle W is UNSAFE on all three lines; the ordering law holds: n_S < n_G < n_Ger', 11, c752.mid))
  return mdKSvg(900, 302, 'three horizontal bars for Soderberg 0.692643, Goodman 0.769818 and Gerber 0.904533 below the n equals 1 fence', g)
}

// ------------------------------------------------------------------
// body figure F5 — the load-line geometry
// ------------------------------------------------------------------
const mdKF5 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'THE GEOMETRY BEHIND n — WALK THE LOAD LINE UNTIL IT MEETS THE FENCE', 11.5, c752.ink))
  g.push(mdKPlate(70, 40, 760, 260, '#f3f1f5'))
  g.push(mdKArrow(120, 280, 120, 66, c752.mid, 1.8))
  g.push(mdKArrow(120, 280, 800, 280, c752.mid, 1.8))
  g.push(mdKLine(120, 236, 660, 278, c752.teal, 2.6))
  g.push(mdKLine(120, 280, 560, 60, c752.amber, 1.8, '7 4'))
  const opx = 300, opy = 148
  g.push(mdKDot(opx, opy, c752.ink, 5))
  g.push(mdKHalo(opx + 12, opy - 6, 'W at (150, 200)', 10.5, c752.ink, 'start'))
  const ix = 378, iy = 106
  g.push(mdKDot(ix, iy, c752.red, 5))
  g.push(mdKHalo(ix + 12, iy - 8, 'the edge: (115.472644, 153.963526)', 10.5, c752.red, 'start'))
  g.push(mdKHalo(620, 240, 'Goodman fence', 10, c752.tealInk))
  g.push(mdKHalo(560, 74, 'the load line keeps A = 1.333333', 10, c752.amber))
  g.push(mdKTxt(450, 318, 'n is a ratio of distances along the same ray: sigma_m*/sigma_m = 115.472644/150 = 0.769818 — the fence answer, found by walking', 11, c752.mid))
  return mdKSvg(900, 334, 'load line from the origin through the operating point meeting the Goodman fence at the edge point', g)
}

// ------------------------------------------------------------------
// body figure F6 — the de-rate walk
// ------------------------------------------------------------------
const mdKF6 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'THE HONEST DE-RATE — SAME MACHINE, 0.6 OF THE CYCLE, EVERY FENCE CROSSED', 11.5, c752.ink))
  g.push(mdKPlate(70, 40, 760, 280, '#f3f1f5'))
  g.push(mdKArrow(120, 300, 120, 60, c752.mid, 1.8))
  g.push(mdKArrow(120, 300, 800, 300, c752.mid, 1.8))
  g.push(mdKLine(120, 250, 700, 292, c752.teal, 2.6))
  g.push(mdKLine(120, 300, 600, 74, c752.amber, 1.8, '7 4'))
  const opx = 330, opy = 152
  g.push(mdKDot(opx, opy, c752.ink, 5))
  g.push(mdKHalo(opx + 12, opy - 4, 'W at (150, 200) — n 0.769818', 10.5, c752.red, 'start'))
  const dpx = 264, dpy = 178
  g.push(mdKDot(dpx, dpy, c752.green, 5))
  g.push(mdKHalo(dpx - 12, dpy + 22, 'de-rated (90, 120) — n 1.283029', 10.5, c752.green, 'end'))
  g.push(mdKArrow(opx, opy, dpx, dpy, c752.orange, 2.2))
  g.push(mdKHalo(430, 250, 'the whole cycle x 0.6: peak 350 -> 210, valley -50 -> -30', 10.5, c752.orange))
  g.push(mdKHalo(600, 210, 'now inside every fence', 10.5, c752.green))
  g.push(mdKTxt(450, 342, 'one scaling, three verdicts: Soderberg 1.154405 · Goodman 1.283029 · Gerber 1.507556 — SAFE on all three', 11, c752.mid))
  return mdKSvg(900, 358, 'the de-rated operating point moved down the load line inside the safety fences', g)
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdKS1 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'SOLUTION WALK — THE RATIO-OF-DISTANCES IDENTITY', 11.5, c752.ink))
  g.push(mdKPlate(60, 40, 780, 210, '#f3f1f5'))
  const steps: string[] = [
    'the load line keeps A = 1.333333, so walk sigma_a = A·sigma_m',
    'at the fence: sigma_a/Se + sigma_m/S_ut = 1 with sigma_a = A·sigma_m',
    'sigma_m·(A/Se + 1/S_ut) = 1 -> sigma_m* = 115.472644',
    'sigma_a* = A·sigma_m* = 153.963526',
    'n = sigma_m*/sigma_m = 115.472644/150 = 0.769818 — the Goodman n, found by walking',
  ]
  steps.forEach((s, i) => {
    const y = 76 + i * 34
    g.push(mdKBadge(110, y, String(i + 1)))
    g.push(mdKHalo(136, y + 5, s, 11, i === 4 ? c752.red : c752.ink, 'start'))
  })
  g.push(mdKTxt(450, 278, 'the algebra and the geometry agree — that agreement is why the diagram is trusted', 11, c752.mid))
  return mdKSvg(900, 294, 'five step walk deriving the edge point 115.472644 and the ratio identity for n', g)
}

const mdKS2 = (): string => {
  const g: string[] = []
  g.push(mdKTxt(450, 22, 'SOLUTION WALK — THE DE-RATED TABLE, ALL THREE FENCES AT ONCE', 11.5, c752.ink))
  g.push(mdKPlate(60, 40, 780, 220, '#f3f1f5'))
  const rows: [string, string][] = [
    ['1/n = 120/190.656140 + 90/600', 'Goodman n = 1.283029'],
    ['1/n = 120/190.656140 + 90/380', 'Soderberg n = 1.154405'],
    ['(n·120/190.656140) + (n·90/600)² = 1', 'Gerber n = 1.507556'],
    ['Soderberg-Goodman gap = 90·(1/380 - 1/600)', '= 0.086842'],
    ['yield line: peak 210 < S_y 380', 'first yield also safe'],
  ]
  rows.forEach((r, i) => {
    const y = 78 + i * 36
    g.push(mdKHalo(100, y + 5, r[0], 11, c752.ink, 'start'))
    g.push(mdKHalo(560, y + 5, r[1], 11, i < 3 ? c752.green : c752.tealInk, 'start'))
  })
  g.push(mdKTxt(450, 288, 'same fences, gentler cycle — and the ordering law still holds: 1.154405 < 1.283029 < 1.507556', 11, c752.mid))
  return mdKSvg(900, 304, 'the de-rated safety table with all three line answers and the yield line check', g)
}

export const lessonMd302: Lesson = {
  id: 'md-goodman-soderberg-gerber',
  number: '3.2',
  title: 'Goodman, Soderberg, Gerber',
  concepts: ['mean stress', 'stress amplitude', 'R ratio', 'Goodman line', 'Soderberg line', 'Gerber parabola', 'Haigh diagram', 'load line'],
  objectives: [
    'Split any repeated load into its two numbers: the steady middle sigma_m and the swing sigma_a — and tag the cycle with its papers, R = sigma_min/sigma_max and A = sigma_a/sigma_m.',
    'Read cycle W like a professional: sigma_max 350 and sigma_min -50 give sigma_m = 150 EXACT, sigma_a = 200 EXACT, R = -0.142857, A = 1.333333.',
    'Place any cycle on the Haigh diagram — mean across, swing up — and draw the three fences: the Goodman line to S_ut, the Soderberg line to S_y, and the Gerber parabola bulging beyond both.',
    'Price cycle W on all three fences: n = 0.692643 (Soderberg), 0.769818 (Goodman), 0.904533 (Gerber) — all below 1, the honest UNSAFE verdict, with the ordering law n_S < n_G < n_Ger holding.',
    'Derive n twice — once from the line equation, once from the load-line walk (sigma_m*/sigma_m = 115.472644/150) — and see the two answers agree to six decimals.',
    'Walk the honest de-rate: scale the whole cycle by 0.6 and watch all three verdicts flip SAFE (1.154405 / 1.283029 / 1.507556), with the scaling law n -> n/0.6 and the yield line checked at the new peak.',
  ],
  prerequisites: ['md-endurance-limit-modifiers'],
  sources: ['eng-md-ch3-shigley-ch7', 'eng-md-ch3-lines-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the swing and the middle ==================== */
    { kind: 'heading', text: 'The swing and the middle' },
    { kind: 'para', text: 'Think of a playground swing. Push it gently, forever, and it hums along happily — that was 3.1\u2019s whole lesson, the endurance limit. But real machines do not push gently forever. A truck meets a pothole while carrying a full load. A propeller spins with the aircraft climbing, then diving. The load is a MIX: a steady push underneath (the cargo, the climb) plus a wobble on top (the bump, the gust). Lesson 3.1 priced the pure wobble. This lesson prices the mix — and the mix is where every honest design conversation happens.' },
    { kind: 'para', text: 'The two numbers of a mix are easy to name once someone shows you. Take any repeating load and write down its biggest value and its smallest value. The MIDDLE of those two — half their sum — is the steady part: it sits under everything like the water under a wave. The SWING — half their difference — is the wobble part: the wave riding on the water. Engineers call the middle the MEAN STRESS sigma_m and the swing the STRESS AMPLITUDE sigma_a. Every repeated load in the world is exactly these two numbers holding hands.' },
    { kind: 'para', text: 'Notice, too, why 3.1 came FIRST and this lesson second. The shelf is the arena\u2019s anchor: without a trusted Se = 190.656140, the fences have nowhere to pin and the whole map collapses into guesses. And without the funnel\u2019s discounts, the shelf itself would be a guess. So the order of the chapter is the order of dependency: price the promise, then fence the state. A student who skips the funnel and jumps to the fences is drawing boundaries with a rubber ruler — the arithmetic will run, but nothing it says will be true.' },
    { kind: 'para', text: 'The two numbers have a history worth thirty seconds, because it explains why the lesson has three names in its title. Gerber worked first — 1874, when railways were young — and his test dots bulged outward beyond any straight fence, so he drew the generous parabola. Goodman drew the straight everyday fence in 1899, the practical compromise that machine shops could compute on a slide rule. Soderberg came last, 1930, with the strictest idea of all: never let the steady middle reach the ultimate at all — cap it at yield. Three engineers, three fences, one shared anchor at the shelf — and every design conversation since has priced the middle and the swing separately, exactly the way this lesson does. When this lesson says \"the strict teacher, the fair teacher, the generous teacher,\" it is retelling a ninety-year argument that machine design settled by using all three — each where it is honest.' },
    { kind: 'callout', tone: 'definition', title: 'Mean stress and stress amplitude', text: 'For a stress cycle with maximum sigma_max and minimum sigma_min, the mean stress is said to be sigma_m = (sigma_max + sigma_min)/2 and the stress amplitude sigma_a = (sigma_max - sigma_min)/2 — the cycle is the sum of a steady sigma_m and a fully reversed swing sigma_a. In five-year-old words: the middle is how hard the wind blows all day; the swing is the gusts that rock the kite on top of it. One cycle, two numbers, always — and the halves never lie: whatever the waveform looks like, the middle plus the swing rebuilds it perfectly.' },
    { kind: 'para', text: 'Our witness cycle for the whole lesson — call it cycle W — arrives with sigma_max = 350 MPa and sigma_min = -50 MPa. The middle: (350 + (-50))/2 = 150 EXACT. The swing: (350 - (-50))/2 = 200 EXACT. So a machine part under cycle W is really carrying a 150 MPa steady pull with a 200 MPa swing riding on it — the part is stretched hardest at 350 and squeezed gently at -50, once per revolution.' },
    { kind: 'figure', caption: 'Cycle W told in two numbers: the steady middle 150 MPa with the 200 MPa swing on top — peak 350, valley -50', svg: mdKF1() },

    /* ==================== section 2: the zoo ==================== */
    { kind: 'heading', text: 'The zoo: four cycles and their papers' },
    { kind: 'para', text: 'Every cycle carries two identity papers, and the professionals read them faster than the waveform itself. Paper one: R = sigma_min/sigma_max — how the bottom of the cycle compares to the top. Paper two: A = sigma_a/sigma_m — how big the wobble is compared to the middle. Two ratios, no units, and they sort every load you will ever meet into a small zoo. Cycle W\u2019s papers: R = -50/350 = -0.142857 (the valley goes negative) and A = 200/150 = 1.333333 (the swing outshouts the middle).' },
    { kind: 'para', text: 'The zoo\u2019s four famous residents, each worth a name. FULLY REVERSED: the swing is all there is — sigma_m = 0, R = -1; this is the rotating-beam\u2019s own cycle, and 3.1\u2019s whole funnel applies to it directly. RELEASED: the load switches off each cycle — zero to max, so sigma_m = sigma_a and R = 0; a press stamping sheets lives here. STATIC: no swing at all — sigma_a = 0, R = +1; chapter 2\u2019s whole world, no fatigue counting needed. And the ZERO-TO-MAX special: any cycle that starts at zero has A = 1 EXACT by pure arithmetic — the middle equals the swing, always. Cycle W does not belong to any of these camps; it is the general citizen, and the fences exist precisely for citizens like it. The zoo residents are the easy cases the fences handle for free; the general citizen is where the real arithmetic begins.' },
    { kind: 'figure', caption: 'The zoo: fully reversed (R = -1), released (R = 0), static (R = +1) and the zero-to-max special (A = 1 EXACT) — the papers every cycle carries', svg: mdKF2() },
    { kind: 'para', text: 'Real machines give you the papers for free once you learn to look. A car\u2019s wheel: the car\u2019s weight is the steady middle, the pothole is the swing — R near 0.2 on a smooth road, swinging harder off-road. A preloaded bolt: the wrench tightens the middle and the working load only wobbles on top of it — a LARGE sigma_m with a small sigma_a, the arena\u2019s right-hand country. A connecting rod in an engine: pulled and compressed by turns each revolution — R = -1 territory, the pure swing. Train yourself to ask \"what is the middle and what is the swing?\" about any load you meet, and the arena becomes a map you read without being told the legend.' },
    { kind: 'para', text: 'Why the papers matter: the fences are drawn in the sigma_m-sigma_a plane, and the papers tell you instantly WHERE a cycle must stand. A fully reversed cycle has sigma_m = 0, so it stands on the vertical axis — exactly where 3.1\u2019s shelf lives. A static cycle has sigma_a = 0 and stands on the horizontal axis — where chapter 2\u2019s theories live. The general cycle stands somewhere in the middle of the map, and the whole lesson\u2019s question becomes one line long: is the point inside the safe region, and by how much?' },

    /* ==================== section 3: the arena ==================== */
    { kind: 'heading', text: 'The arena and its three fences' },
    { kind: 'para', text: 'Draw the map. Across, the mean stress sigma_m. Up, the swing sigma_a. Every possible cycle is a point; safe cycles gather near the origin. Now build the fence — and build it from what you already know. The anchor facts: at sigma_m = 0 (pure swing), the fence must pass through sigma_a = Se — 3.1\u2019s shelf, 190.656140 MPa for our part. And at sigma_a = 0 (pure pull), the fence must sit at the material\u2019s static ceiling — sigma_m = S_ut = 600 for our steel. Join those two points with a straight line and you have drawn the GOODMAN LINE: the everyday fence of machine design, named for the engineer who drew it first in 1899.' },
    { kind: 'callout', tone: 'definition', title: 'The Goodman line', text: 'The Goodman line is said to be the fatigue failure boundary joining (sigma_m = S_ut, sigma_a = 0) to (sigma_m = 0, sigma_a = Se) on the Haigh diagram; a design factor n prices it as 1/n = sigma_a/Se + sigma_m/S_ut. In five-year-old words: the fence runs from the strongest steady pull the part can hold, down to the biggest pure swing it can dance forever — and the safe playground is everything underneath.' },
    { kind: 'para', text: 'Two rivals sharpen the same fence. SODERBERG (1930) looked at the steady middle and said something stricter: the mean stress should never even APPROACH the ultimate — cap it at the YIELD, S_y = 380 for our steel, so the part never stops being elastic no matter how the cycles pile up. His line joins (S_y, 0) to (0, Se); being pinned closer to the origin, it is ALWAYS the strictest of the three. GERBER (1874, older than both) looked at real test dots and saw they bulge outward beyond the straight line — so he drew a PARABOLA through the same two endpoints, generous in the middle, exact at the ends. Three fences: the strict teacher, the fair teacher, the generous teacher — all through the same two gateposts.' },
    { kind: 'para', text: 'Read the arena once more, slowly, because its geography pays rent for the rest of your career. The safe region is the wedge under the lowest fence, hugging the origin. The vertical axis above Se is forbidden entirely — that is 3.1\u2019s law repeated. The horizontal axis beyond S_ut is static country, chapter 2\u2019s law. Between them, the fences carve the middle ground where real machines live. And the arena\u2019s quiet lesson is WHERE the fences disagree: they all agree at the two gateposts (the shelf, the ceiling) and disagree most in the middle — exactly where mixed loads stand. That is why the fence choice is a judgment call, not a formula lookup: the data\u2019s bulge (Gerber), the elastic promise (Soderberg) and the straight everyday line (Goodman) are three honest readings of the same test dots.' },
    { kind: 'para', text: 'And learn the reading habit that makes n feel like money, because that is how design reviews spend it. An n of 1.283029 does not mean \"28 percent strong\" in some vague way — it means the WHOLE cycle, middle and swing together, has a 28.3 percent budget left before the fence. Spend it anywhere you like: a hotter day that lifts the middle, a rougher road that fattens the swing, a factory batch with a rougher skin that trims the shelf — every withdrawal is priced in the same currency. Reviewers who think in budgets argue less and design more, because the budget says instantly whether a proposed change fits. That is the arena\u2019s last gift: it turns safety from a yes-no into a bank account with a fence for a teller — and the exercises below are the account book, walked line by line.' },
    { kind: 'figure', caption: 'The arena: Soderberg\u2019s strict line, Goodman\u2019s everyday line, Gerber\u2019s generous parabola — and cycle W\u2019s operating point with its load line', svg: mdKF3() },

    /* ==================== section 4: the verdict ==================== */
    { kind: 'heading', text: 'The verdict on cycle W' },
    { kind: 'para', text: 'Now price cycle W — operating point (150, 200) — against all three fences at once. The habit to build: compute n for each fence and read the verdict straight off the number. n is the factor by which the WHOLE cycle could grow before touching the fence; n = 1 means the point stands ON the fence; n < 1 means it already stands outside. Our numbers: Se = 190.656140 (the funnel\u2019s answer), S_ut = 600, S_y = 380.' },
    { kind: 'example', title: 'Illustration 1 — three fences, one verdict', steps: [
      'Sol. Goodman: 1/n = sigma_a/Se + sigma_m/S_ut = 200/190.656140 + 150/600.',
      'Now, 200/190.656140 = 1.049005 and 150/600 = 0.250000 — the sum is 1.299005.',
      'So, n = 1/1.299005 = 0.769818. The swing share alone already exceeds 1 — the part is outside the fence.',
      'Hence Soderberg: 1/n = 200/190.656140 + 150/380 = 1.049005 + 0.394737 = 1.443742 -> n = 0.692643, stricter still. And Gerber\u2019s parabola: (n·200/190.656140) + (n·150/600)² = 1 solves to n = 0.904533 — generous, but still short of 1.',
      '∴ All three verdicts say UNSAFE (0.692643, 0.769818, 0.904533 — every n below 1), and the ordering law prices them honestly: n_Soderberg < n_Goodman < n_Gerber.',
    ], answer: 'Cycle W fails all three fences — n = 0.692643 (Soderberg), 0.769818 (Goodman), 0.904533 (Gerber); the ordering law holds and the verdict is honest: this cycle cannot be shipped as-is.' },
    { kind: 'para', text: 'Look inside the Goodman sum, because the two shares tell you where the danger lives. The swing share: 200/190.656140 = 1.049005. The mean share: 150/600 = 0.250000. The swing share ALONE already breaks 1 — the pure wobble of cycle W is more than our part can dance forever, even before the middle pays its toll. Compare a bolt\u2019s cycle (big mean share, small swing share) and you see the arena\u2019s diagnostic power: the share that exceeds 1 tells you which lever to pull. A swing-share failure asks for a gentler load or a better shelf (3.1\u2019s checkout). A mean-share failure asks for a smaller steady pull — preload tricks, floating mounts, or a fence conversation about what the machine is really carrying.' },
    { kind: 'figure', caption: 'The verdict panel: three bars, three n values, one fence at n = 1 — cycle W stops short on every line', svg: mdKF4() },
    { kind: 'para', text: 'It is worth saying plainly: an UNSAFE verdict is good news. It means the arithmetic is doing its job — catching the danger while it is still a number on paper instead of a crack in a machine. The bad outcomes in fatigue design are never the honest n below 1; they are the dishonest n above it — the fence computed with the specimen\u2019s Se instead of the part\u2019s, the notch ignored, the load misread. Chapter 2 priced those mistakes in static terms (the ductile part bends and shouts); under fatigue the same mistake buys no warning at all. So welcome the red verdicts. They are the cheapest safety equipment the profession has ever invented.' },
    { kind: 'para', text: 'Notice what the exercise just taught without saying it: the SAME point, three fences, three DIFFERENT answers — and the differences are not noise, they are the fences\u2019 personalities. Soderberg punishes the steady middle hardest (its fence is pinned at 380, not 600). Gerber forgives the most (the parabola bows outward exactly where mixed loads live). Goodman sits between and is the profession\u2019s everyday choice because it is simple, straight, and mildly conservative. An honest design names its fence, prices with it, and says so — never shops for whichever fence says yes.' },

    /* ==================== section 5: the geometry ==================== */
    { kind: 'heading', text: 'The geometry behind n' },
    { kind: 'para', text: 'There is a second way to find n — no algebra, just walking — and seeing it work is the moment the diagram stops being a picture and becomes a tool. A cycle\u2019s SHAPE does not change when you grow it: cycle W always keeps its ratio A = sigma_a/sigma_m = 1.333333. So growing the cycle means sliding outward along a fixed ray from the origin — the LOAD LINE. The fence sits somewhere along that ray. Walk out from the operating point along the load line until you hit the fence: that meeting point is the edge of safety, and n is simply how far you walked divided by where you started — a ratio of distances along one line.' },
    { kind: 'example', title: 'Illustration 2 — the walk', steps: [
      'Sol. The load line: sigma_a = A·sigma_m with A = 1.333333. The fence: sigma_a/Se + sigma_m/S_ut = 1.',
      'Now, substitute the line into the fence: sigma_m·(A/Se + 1/S_ut) = 1.',
      'So, sigma_m* = 1/(1.333333/190.656140 + 1/600) = 1/(0.006994 + 0.001667) = 115.472644.',
      'Hence sigma_a* = A·sigma_m* = 153.963526 — the edge point, where the ray meets the fence.',
      '∴ n = sigma_m*/sigma_m = 115.472644/150 = 0.769818 — the same number Illustration 1 found by algebra, found this time by walking.',
    ], answer: 'The edge of safety along cycle W\u2019s load line is (115.472644, 153.963526), and the ratio-of-distances 115.472644/150 = 0.769818 equals the Goodman n exactly.' },
    { kind: 'figure', caption: 'The load-line walk: from the operating point out along the ray to the fence — the ratio of distances IS the factor of safety', svg: mdKF5() },
    { kind: 'para', text: 'Try the walk on the parabola, to see the general case done honestly. Gerber\u2019s fence has no tidy ratio formula, so the walk carries the whole load: slide along the ray, and at each candidate point ask the parabola\u2019s equation — (n·sigma_a/Se) + (n·sigma_m/S_ut)² = 1 — is it satisfied HERE? The algebra shortcut still exists for the parabola (it is a quadratic in n after substituting sigma_a = A·sigma_m), but the WALK never changes: point, ray, fence, stop, ratio. That constancy is why machine designers sketch the arena before computing anything — the sketch already tells you WHICH fence the ray meets first, whether the operating point has any chance, and how big the fix must be. Compute second; sketch first.' },
    { kind: 'para', text: 'Why treasure the walk when the algebra works? Because the walk generalizes. Fences that are NOT straight lines (Gerber\u2019s parabola, or the empirical curves of later books) have no tidy one-line formula for n — but the walk still works: slide along the load line until the curve says stop, divide distances, done. The walk is also how design reviews read diagrams aloud: point, ray, fence, ratio — four words, one verdict. And the identity gives you a free sanity check that the algebra never offers: if your computed n and your walked n disagree, one of them is lying, and the diagram usually knows which.' },

    /* ==================== section 6: the honest de-rate ==================== */
    { kind: 'heading', text: 'The honest de-rate' },
    { kind: 'para', text: 'Cycle W is unsafe on every fence — so the design conversation begins, and it begins with the cheapest honest lever: make the load smaller. Not cleverly, not partially — ALL of it, scaled by the same factor, because a gentler machine multiplies every stress by the same amount. Scale cycle W by 0.6: the peak 350 becomes 210, the valley -50 becomes -30. The new middle: (210 + (-30))/2 = 90 EXACT. The new swing: (210 - (-30))/2 = 120 EXACT. Same shape, same A, same load line — just a point much closer to home.' },
    { kind: 'example', title: 'Illustration 3 — the de-rate priced', steps: [
      'Sol. Goodman on the de-rated cycle: 1/n = 120/190.656140 + 90/600 = 0.629317 + 0.150000 = 0.779317.',
      'Now, n = 1/0.779317 = 1.283029 — SAFE, and inside the fence by a real margin.',
      'So, Soderberg: 1/n = 120/190.656140 + 90/380 = 0.629317 + 0.236842 = 0.866159 -> n = 1.154405. Gerber solves to n = 1.507556. The ordering law survives: 1.154405 < 1.283029 < 1.507556.',
      'Hence check the straight-line scaling law: the old n 0.769818 divided by 0.6 = 1.283029 — the walk predicted the de-rate\u2019s Goodman answer exactly, because scaling a cycle along its load line scales 1/n by the same factor.',
      '∴ All three fences crossed: the de-rated cycle is SAFE everywhere — and the yield line passes too (peak 210 < S_y 380), with the Soderberg-Goodman gap priced at sigma_m·(1/S_y - 1/S_ut) = 90·(1/380 - 1/600) = 0.086842.',
    ], answer: 'De-rated to (90, 120): n = 1.154405 / 1.283029 / 1.507556 — SAFE on all three fences; Goodman\u2019s n grew by exactly 1/0.6 and the yield line holds at peak 210 < 380.' },
    { kind: 'figure', caption: 'The de-rate walk on the arena: the point slides down the load line from (150, 200) to (90, 120) and lands inside every fence', svg: mdKF6() },
    { kind: 'para', text: 'One fence remains that no Goodman arithmetic draws, and it costs nothing to check: the YIELD line. Fatigue fences protect against cracks; they do not stop the FIRST cycle from bending the part past yield if the peak reaches too far. The rule is one comparison — keep sigma_max under S_y. The de-rated cycle passes (peak 210 < 380). Cycle W\u2019s raw peak also passed (350 < 380) — but only barely, and that bare margin is exactly what a NOTCH would eat: our old hole from chapter 2 multiplies the local stress, and 350 under a Kf = 2.8 notch would blast past 380 on the first pull. The local pricing is seat 3.3\u2019s work; here, remember the habit — every fence answer comes with a yield-line receipt.' },
    { kind: 'para', text: 'One more honest lever deserves its name, because scaling is the blunt tool and design sometimes needs the scalpel. Scaling the whole cycle moves the point ALONG the load line — simple, honest, and often expensive (a gentler machine costs performance). But the arena shows finer moves: reduce the MIDDLE without touching the swing (a stress-relief treatment, a floating mount that stops the steady pull from reaching the part) moves the point straight LEFT; reduce the SWING alone (a damper, a softer spring) moves it straight DOWN. Each move changes which fence binds first. The scaling walk is the lesson\u2019s arithmetic; the directional moves are its strategy — and the arena is where you choose between them before anyone commits a budget.' },
    { kind: 'para', text: 'Now look ahead through the notch\u2019s window, because the yield receipt has a secret that 3.3 will bill in full. The de-rated cycle\u2019s local stresses under our chapter-2 hole: Kf = 2.8 multiplies BOTH numbers — the middle 90 becomes 252 EXACT, the swing 120 becomes 336 EXACT — and the local peak reaches 2.8·210 = 588 MPa, far past S_y = 380 on the very first pull. The fence you just crossed safely is crossed by the NOTCH on day one. That is not a flaw in the de-rate; it is the de-rate telling the truth about WHERE it applies — to smooth material only. Seat 3.3 prices the notch\u2019s fatigue bill (spoiler: it divides the margin by Kf exactly) and then counts the many-cycle jar on top.' },
    { kind: 'para', text: 'And a closing honesty about the three teachers. Do not let the ordering law seduce you into shopping: the generous Gerber fence is not a permission slip, it is a claim that the data bulges — and if your part\u2019s mean is high or your data is thin, the fair teacher is the professional default. Soderberg is the contract\u2019s choice when the middle must never reach yield (press frames, preloaded bolts). The design rule this book ships: pick ONE fence per project at the start, price everything with it, and write its name on the drawing. The fences disagree on the margin; none of them disagrees about cycle W.' },

    { kind: 'para', text: 'The chapter\u2019s spine is now complete enough to state in one breath. 3.1 took the specimen\u2019s promise and priced OUR part\u2019s shelf: Se = 190.656140 MPa. This lesson built the arena, put cycle W on it, and found the point outside every fence — then walked the load line to the edge (115.472644, 153.963526), and de-rated the cycle until all three verdicts read SAFE. What remains is the world as it truly is: notches multiply the local stresses, and machines meet MANY different cycles in one life — the jar of amplitudes. Both bills come due in 3.3, and the arena you just learned is the table they are counted on.' },
    { kind: 'example', title: 'Illustration 4 — the share audit', steps: [
      'Sol. Goodman\u2019s 1/n splits into a swing share and a mean share: sigma_a/Se and sigma_m/S_ut.',
      'Now, cycle W: swing share 200/190.656140 = 1.049005, mean share 150/600 = 0.250000.',
      'So, the sum 1.299005 breaks 1 by 0.299005 — and the swing share alone already exceeds 1.',
      'Hence the audit\u2019s verdict: the WOBBLE is the outlaw, not the steady middle — a gentler swing (or a better shelf) buys more than a lighter cargo.',
      '∴ Swing share 1.049005 + mean share 0.250000 = 1.299005 -> n = 0.769818; the shares name the lever.',
    ], answer: 'Cycle W\u2019s Goodman sum splits 1.049005 (swing) + 0.250000 (mean) — the swing share alone breaks 1, so the swing is the lever this audit names.' },
    { kind: 'para', text: 'Before the exercises, the exam-day ritual, in four moves you can rehearse in your sleep. One: split the cycle — sigma_m and sigma_a, EXACT halves. Two: papers — R and A, and say which zoo resident it resembles. Three: the fence — the one the project chose, priced as shares: swing share sigma_a/Se, mean share sigma_m over its ceiling, then n. Four: the receipts — the yield line at the peak, and (next lesson) the notch on top. Four moves, every time, and the numbers fall out in order. The ritual is the lesson.' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 3.2', sets: [
      { level: 'L1', questions: [
        { q: 'Split cycle W into its two numbers: sigma_max 350, sigma_min -50.',
          solution: [
            'Sol. The middle: sigma_m = (sigma_max + sigma_min)/2.',
            'Now, (350 + (-50))/2 = 300/2 = 150.',
            'So, the swing: sigma_a = (350 - (-50))/2 = 400/2 = 200.',
            'Hence cycle W is a 150 MPa steady pull plus a 200 MPa swing.',
            '∴ sigma_m = 150 EXACT, sigma_a = 200 EXACT — one cycle, two numbers, always.',
          ], answer: 'sigma_m = 150 EXACT and sigma_a = 200 EXACT — the steady middle and the swing of cycle W.' },
        { q: 'Compute the two papers of cycle W: R and A.',
          solution: [
            'Sol. R = sigma_min/sigma_max = -50/350.',
            'Now, R = -0.142857 — the valley is a gentle squeeze.',
            'So, A = sigma_a/sigma_m = 200/150 = 1.333333 — the swing outshouts the middle.',
            'Hence the papers place W as a general citizen: not fully reversed (R = -1), not released (R = 0), not static (R = +1).',
            '∴ R = -0.142857, A = 1.333333 — the cycle\u2019s identity, carried on every fence walk.',
          ], answer: 'R = -50/350 = -0.142857 and A = 200/150 = 1.333333 — cycle W\u2019s two papers.' },
        { q: 'Where does a fully reversed cycle stand on the Haigh diagram, and which number from 3.1 does it meet there?',
          solution: [
            'Sol. Fully reversed: sigma_m = 0 — the point stands on the vertical axis.',
            'Now, on the axis the fences all pass through the same gatepost: sigma_a = Se.',
            'So, the cycle meets 3.1\u2019s shelf — Se = 190.656140 MPa for our part.',
            'Hence the funnel lesson IS the fence lesson on the axis: no mean, no extra discount.',
            '∴ The vertical axis at sigma_a = 190.656140 — where 3.1\u2019s promise becomes 3.2\u2019s gatepost.',
          ], answer: 'On the vertical axis (sigma_m = 0), meeting the Se = 190.656140 gatepost — 3.1\u2019s shelf is 3.2\u2019s fence anchor.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price cycle W on the Goodman line, with Se = 190.656140, S_ut = 600.',
          solution: [
            'Sol. 1/n = sigma_a/Se + sigma_m/S_ut = 200/190.656140 + 150/600.',
            'Now, 200/190.656140 = 1.049005 and 150/600 = 0.250000.',
            'So, 1/n = 1.299005 -> n = 0.769818.',
            'Hence n < 1: the point stands outside the fence — the cycle could grow only 0.77 times before touching it.',
            '∴ Goodman n = 0.769818 — UNSAFE, honestly priced.',
          ], answer: 'Goodman n = 0.769818 — the swing share alone (1.049005) already breaks 1, so cycle W is outside the everyday fence.' },
        { q: 'Price cycle W on Soderberg and on Gerber, and state the ordering law.',
          solution: [
            'Sol. Soderberg: 1/n = 200/190.656140 + 150/380 = 1.049005 + 0.394737 = 1.443742 -> n = 0.692643.',
            'Now, Gerber: (n·200/190.656140) + (n·150/600)² = 1 — a quadratic in n.',
            'So, solving: n = 0.904533 — the parabola\u2019s generosity, still short of 1.',
            'Hence the ordering law: 0.692643 < 0.769818 < 0.904533 — strict, fair, generous, in that order, always.',
            '∴ n_S = 0.692643, n_G = 0.769818, n_Ger = 0.904533 — three fences, three verdicts, one truth (all UNSAFE).',
          ], answer: 'Soderberg n = 0.692643, Gerber n = 0.904533; the ordering law n_S < n_G < n_Ger holds and every verdict is UNSAFE.' },
        { q: 'What are the two gateposts every fence shares, with our numbers?',
          solution: [
            'Sol. Gatepost one: the pure-swing end, sigma_m = 0, sigma_a = Se = 190.656140 (3.1\u2019s shelf).',
            'Now, gatepost two: the pure-pull end, sigma_a = 0, sigma_m = the static ceiling — S_ut = 600 for Goodman and Gerber.',
            'So, Soderberg pins the second gatepost closer to home: S_y = 380.',
            'Hence all three fences run from the shelf to a static ceiling — they differ only in WHERE the ceiling sits and HOW they bow.',
            '∴ The gateposts (0, 190.656140) and (600 or 380, 0) — every fence is a personality drawn between them.',
          ], answer: 'The shared shelf gatepost (0, Se = 190.656140) and the static-ceiling gatepost (S_ut = 600, or S_y = 380 for Soderberg).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the load line of cycle W to the Goodman fence and find the edge point.',
          solution: [
            'Sol. The load line keeps A = 1.333333: sigma_a = A·sigma_m.',
            'Now, at the fence: sigma_m·(A/Se + 1/S_ut) = 1.',
            'So, sigma_m* = 1/(1.333333/190.656140 + 1/600) = 1/0.008661 = 115.472644.',
            'Hence sigma_a* = A·sigma_m* = 153.963526 — the edge of safety along W\u2019s ray.',
            '∴ The edge point (115.472644, 153.963526) — where growing W first touches the Goodman fence.',
          ], answer: 'The edge point is (sigma_m*, sigma_a*) = (115.472644, 153.963526) — the fence crossing of cycle W\u2019s load line.' },
        { q: 'Show the walked n equals the algebraic n for cycle W.',
          figures: [{ caption: 'the identity written down: five steps from the load line to the edge point to the ratio', svg: mdKS1() }],
          solution: [
            'Sol. The walk: n = sigma_m*/sigma_m = 115.472644/150.',
            'Now, 115.472644/150 = 0.769818.',
            'So, the algebra (Illustration 1) answered n = 0.769818 too — agreement to six decimals.',
            'Hence the ratio of distances along the load line IS the factor of safety — the geometry and the algebra are one.',
            '∴ 0.769818 both ways — the diagram is a tool, not a picture.',
          ], answer: 'Walked n = 115.472644/150 = 0.769818 equals the algebraic Goodman n — the ratio-of-distances identity, verified.' },
        { q: 'The de-rated cycle (210, -30): split it, and verify the de-rated peak against the yield line.',
          solution: [
            'Sol. Middle: (210 + (-30))/2 = 180/2 = 90. Swing: (210 - (-30))/2 = 240/2 = 120.',
            'Now, both EXACT — the 0.6 scaling halves every stress honestly.',
            'So, the peak: 210 MPa against S_y = 380.',
            'Hence 210 < 380: the first-cycle yield check passes with 170 MPa to spare.',
            '∴ sigma_m = 90 EXACT, sigma_a = 120 EXACT, peak 210 < 380 — elastic on the very first pull.',
          ], answer: 'De-rated numbers sigma_m = 90 EXACT, sigma_a = 120 EXACT; the yield line passes at peak 210 < S_y = 380.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the de-rated cycle (90, 120) on all three fences and state the verdicts.',
          figures: [{ caption: 'the de-rated table drawn: three fences priced at once, the gap named, the yield line checked', svg: mdKS2() }],
          solution: [
            'Sol. Goodman: 1/n = 120/190.656140 + 90/600 = 0.629317 + 0.150000 = 0.779317 -> n = 1.283029.',
            'Now, Soderberg: 1/n = 0.629317 + 90/380 = 0.629317 + 0.236842 = 0.866159 -> n = 1.154405.',
            'So, Gerber: (n·120/190.656140) + (n·90/600)² = 1 -> n = 1.507556.',
            'Hence all three n >= 1: SAFE on the strict, fair and generous fences alike — the ordering law intact.',
            '∴ 1.154405 < 1.283029 < 1.507556 — the de-rate bought the whole arena, not just one fence.',
          ], answer: 'Soderberg 1.154405, Goodman 1.283029, Gerber 1.507556 — the de-rated cycle is SAFE on every fence.' },
        { q: 'Verify the straight-line scaling law: old n 0.769818, scale 0.6.',
          solution: [
            'Sol. The law: scaling the whole cycle by t scales 1/n by t, so n scales by 1/t.',
            'Now, 0.769818/0.6 = 1.283029.',
            'So, Illustration 3\u2019s direct Goodman walk answered 1.283029 too — agreement to six decimals.',
            'Hence the shortcut is trustworthy ONLY when the WHOLE cycle scales — a change to sigma_a alone would move the point OFF the load line, and the law would not apply.',
            '∴ n -> n/t on the load line: 0.769818 -> 1.283029 at t = 0.6, verified by the direct walk.',
          ], answer: '0.769818/0.6 = 1.283029 — the scaling law confirmed; it holds only for whole-cycle scaling along the load line.' },
        { q: 'Price the gap between the strict and fair teachers on the de-rated cycle.',
          solution: [
            'Sol. The gap formula: 1/n_S - 1/n_G = sigma_m·(1/S_y - 1/S_ut).',
            'Now, 90·(1/380 - 1/600) = 90·(0.002632 - 0.001667) = 90·0.000965 = 0.086842.',
            'So, the strict fence charges 0.086842 extra units of 1/n at this mean.',
            'Hence at sigma_m = 0 the gap would be ZERO — Soderberg and Goodman only differ where the middle lives.',
            '∴ The gap = 0.086842 on our de-rated cycle — the exact price of never letting the mean touch yield.',
          ], answer: 'The Soderberg-Goodman gap is sigma_m·(1/380 - 1/600) = 0.086842 at sigma_m = 90 — zero on the axis, growing with the mean.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A reviewer proposes accepting cycle W because Gerber\u2019s n is \\"close to 1\\". Write the refusal in three honest sentences.',
          solution: [
            'Sol. The verdict: all three fences read n < 1 (0.692643, 0.769818, 0.904533) — \\"close\\" is not a number the fence knows.',
            'Now, the fence choice is a PROJECT decision made once, at the start — switching teachers mid-review to find a pass is fence-shopping, and the audit remembers.',
            'So, the honest path is the de-rate we already walked: scale by 0.6 and every fence reads SAFE.',
            'Hence the refusal: the cycle stands outside every fence we price with; ship the de-rated cycle or redesign the machine honestly.',
            '∴ Refused — and the refusal comes with a price: 0.6 of the cycle buys fences on every side.',
          ], answer: 'Refuse: n < 1 on all three fences; fence-shopping is not design; the 0.6 de-rate is the honest fix with all-verdicts SAFE.' },
        { q: 'Which fence would a preloaded-bolt designer choose, and why — with the arena\u2019s own numbers?',
          solution: [
            'Sol. A preloaded bolt lives on a big steady middle: sigma_m dominates, sigma_a is small.',
            'Now, Soderberg caps the middle at S_y = 380 — the only fence that refuses to let the mean approach the ultimate.',
            'So, on the arena the strict fence hugs the horizontal axis hardest — exactly where a bolt\u2019s point stands.',
            'Hence the bolt designer chooses Soderberg, and pays the gap we priced: 0.086842 at sigma_m = 90 on our de-rated cycle.',
            '∴ Soderberg — the fence built for parts whose middle is their life.',
          ], answer: 'Soderberg: preloaded bolts carry big steady means, and only Soderberg caps the mean at S_y = 380 — the strict teacher is the bolt\u2019s teacher.' },
      ] },
      { level: 'L6', questions: [
        { q: 'One memo sentence: what does 3.2 add to 3.1, and what question does it hand to 3.3?',
          solution: [
            'Sol. 3.1 priced the pure swing (the shelf Se = 190.656140); 3.2 built the arena where MIXED loads stand and drew the three fences through the shelf\u2019s gatepost.',
            'Now, the arena answers one cycle at a time: point, ray, fence, ratio.',
            'So, the question 3.2 leaves open: the fences priced a NOTCH-FREE point — but real parts carry holes, and our de-rated peak 210 sits bare under S_y 380 by only 170 MPa that a Kf = 2.8 notch would eat whole.',
            'Hence 3.3 takes the notch pricing AND the bigger question: machines meet many different cycles — how do the damages ADD?',
            '∴ 3.1 discounted the promise, 3.2 fenced the state, 3.3 counts the jar — and puts the notch\u2019s bill on the table.',
          ], answer: '3.2 turned 3.1\u2019s shelf into fences for mixed loads; 3.3 inherits the notch pricing (Kf 2.8 vs the 170 MPa yield margin) and the many-cycle question.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 3.2', items: [
      { q: 'Cycle W: sigma_max 350, sigma_min -50. What are its two numbers?',
        options: ['sigma_m 200, sigma_a 150', 'sigma_m 350, sigma_a -50', 'sigma_m 150 EXACT, sigma_a 200 EXACT', 'sigma_m 100, sigma_a 100', 'sigma_m 250, sigma_a 250'],
        answer: 2,
        explain: 'The middle is half the sum: (350 + (-50))/2 = 150 EXACT. The swing is half the difference: (350 - (-50))/2 = 200 EXACT. Every cycle is exactly these two numbers — the steady middle and the swing on top of it.' },
      { q: 'A cycle switches from zero up to its maximum and back, forever. What is A?',
        options: ['A = 0', 'A = 0.5', 'A = 2', 'it depends on the maximum', 'A = 1 EXACT'],
        answer: 4,
        explain: 'For any zero-to-max cycle, sigma_m = max/2 and sigma_a = max/2 — the middle equals the swing, so A = sigma_a/sigma_m = 1 EXACT by pure arithmetic, whatever the maximum happens to be. It is one of the zoo\u2019s four residents.' },
      { q: 'Which fence caps the steady middle at the YIELD strength instead of the ultimate?',
        options: ['Goodman', 'Gerber', 'all three do', 'Soderberg', 'none — the yield line does that'],
        answer: 3,
        explain: 'Soderberg\u2019s line runs from (S_y, 0) to (0, Se) — pinned at 380 MPa for our steel, not 600 — so the mean never approaches the ultimate and the part stays elastic. That makes it always the strictest of the three fences; Gerber pins at S_ut and bows outward, Goodman pins at S_ut and stays straight.' },
      { q: 'Cycle W prices at n = 0.769818 on Goodman. What does that number mean?',
        options: ['the part survives 0.77 cycles', 'the part is safe with a 77 percent margin', 'the fence is 77 percent of the shelf', 'the mean must drop to 77 MPa', 'the whole cycle could grow to only 77 percent of itself before touching the fence — UNSAFE'],
        answer: 4,
        explain: 'n is the factor by which the whole cycle can grow before touching the fence: n < 1 means the point already stands outside — cycle W is UNSAFE on all three fences (0.692643, 0.769818, 0.904533). Only after the 0.6 de-rate do all three verdicts flip SAFE.' },
      { q: 'Cycle W\u2019s load line meets the Goodman fence at (115.472644, 153.963526). The walked n is…',
        options: ['115.472644/200', '115.472644/150 = 0.769818 — the same as the algebra', '153.963526/150', '153.963526/200', 'the distance to the origin'],
        answer: 1,
        explain: 'Walking out along the load line, n is the ratio of distances: sigma_m*/sigma_m = 115.472644/150 = 0.769818 — exactly the algebraic Goodman answer. The ratio-of-distances identity is why the diagram can be trusted and why non-straight fences still price honestly.' },
    ] },
  ],
}

export default lessonMd302

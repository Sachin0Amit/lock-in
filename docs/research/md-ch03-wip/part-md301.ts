import type { Block, Lesson } from '../../../types'

// seat 3.1 (md301), ENG RUN 56 — machine-design ch.3, lesson 'The Endurance Limit and Its Modifiers'.
// Orchestrator direct-write on the banked spec (spec-md301.md) after the swarm wave died empty
// twice (the degraded-gateway law, tenth cycle — the direct-write fallback behind every seat,
// per the RUN 50-56 precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-gloss, warm coach — while
// every formal anchor and every Cengage solution staircase stays (Sol. inline, Now,/So,/Hence,
// ∴ terminal line, no step numbers).
// REGISTER M13/M14 (the witness steel + the funnel): hot-rolled bar, S_ut = 600 MPa declared,
//   S_y = 380 MPa declared (Soderberg's anchor, named for 3.2); Se' = 0.5·S_ut = 300 EXACT;
//   cutpoints 1e3 and 1e6 cycles; the 1e3 anchor S_f = 0.9·S_ut = 540 EXACT; the knee at 1e6 —
//   at or below Se the part never quits; the Basquin log-log line from (1e3, 540) to (1e6, Se),
//   slope b = log10(Se/540)/3 = -0.150714; the amplitude with life EXACTLY 1e4 is 381.662,
//   EXACTLY 1e5 is 269.752; amplitude 300 MPa -> N = 49402.72 cycles; the Marin ladder:
//   ka machined = 4.51·S_ut at exponent -0.265 = 0.827878, ka hot-rolled = 2.70·S_ut at exponent -0.265 = 0.495626,
//   ka forged = 0.755·S_ut at exponent -0.265 = 0.138592 (polished ceiling 1.0 EXACT); kb size =
//   1.24·32 at exponent -0.107 = 0.855797 on d = 32 mm (band 2.79-51 mm); kc load bending 1 EXACT /
//   axial 0.85 / torsion 0.59 declared; kd room temperature 1 EXACT; ke reliability 0.897
//   at 90% / 0.814 at 99%; Se = 190.656140; funnel ratio Se/Se' = 0.635520.
// The real-book map: Shigley ch.7 'Fatigue Failure Resulting from Variable Loading' — 7.1
//   Introduction to Fatigue in Metals, 7.3 Fatigue-Life Methods, 7.4 The Stress-Life Method,
//   7.7 The Endurance Limit, 7.9 Endurance Limit Modifying Factors (section TITLES only, no
//   numbers reproduced).
// The ch.2 carries: the Kt = 3 hole, the notch-sensitivity law Kf = 1 + q·(Kt - 1), Kf = 2.8
//   at q = 0.9 (teased for 3.2/3.3); the tie audit remembered, never re-derived.
// All numbers ride scripts/pin_check_md3.py (83/83 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdJ — palette c742, font f742 (seat 3.1 only)
// ------------------------------------------------------------------
const c742 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e2e8ee', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f742 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdJSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdJTxt = (x: number, y: number, s: string, size = 13, color = c742.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f742 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdJLine = (x1: number, y1: number, x2: number, y2: number, color = c742.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdJCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c742.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdJDot = (x: number, y: number, color = c742.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdJArrow = (x1: number, y1: number, x2: number, y2: number, color = c742.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdJLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdJHalo = (x: number, y: number, s: string, size = 13, color = c742.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f742 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdJPoly = (pts: [number, number][], color = c742.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdJRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c742.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdJPill = (cx: number, cy: number, s: string, size = 11.5, color = c742.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf1f3" stroke="' + c742.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f742 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdJBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf1f3" stroke="' + c742.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f742 + '" font-size="11" fill="' + c742.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdJPlate = (x: number, y: number, w: number, h: number, fill = c742.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c742.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F0 — the turning axle (the origin scene)
// ------------------------------------------------------------------
const mdJF0 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'THE TURNING AXLE — EVERY SPOT ON THE SKIN ASKED ONCE PER REVOLUTION', 11.5, c742.ink))
  g.push(mdJPlate(60, 40, 780, 250, '#f2f6f7'))
  // the wheel + axle side view
  g.push(mdJCirc(300, 160, 86, 'none', c742.teal, 3))
  g.push(mdJCirc(300, 160, 30, '#dce9ec', c742.teal, 2))
  // spokes
  const angs = [0, 45, 90, 135, 180, 225, 270, 315]
  angs.forEach((a) => {
    const r = a * Math.PI / 180
    g.push(mdJLine(300 + 34 * Math.cos(r), 160 + 34 * Math.sin(r), 300 + 82 * Math.cos(r), 160 + 82 * Math.sin(r), c742.mid, 1.6))
  })
  // rotation arrow
  g.push(mdJArrow(370, 96, 404, 118, c742.amber, 2.4))
  g.push(mdJHalo(430, 112, 'one revolution = one full question', 10.5, c742.amber, 'start'))
  // the skin states
  g.push(mdJTxt(300, 262, 'bottom fibre: stretched (the weight pulls it)', 10.5, c742.ink))
  g.push(mdJTxt(300, 280, 'top fibre: squeezed — the same weight, half a turn later', 10.5, c742.ink))
  g.push(mdJTxt(300, 306, 'the axle is a paperclip being bent forever', 11, c742.tealInk))
  return mdJSvg(900, 316, 'a turning axle with its rotation arrow: the bottom fibre stretched, the top fibre squeezed, once per revolution', g)
}

// ------------------------------------------------------------------
// body figure F1 — the S-N diagram with its knee
// ------------------------------------------------------------------
const mdJF1 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'THE S-N DIAGRAM — AMPLITUDE ACROSS, LIFE UP: TWO CUTPOINTS AND A KNEE', 11.5, c742.ink))
  g.push(mdJPlate(60, 40, 760, 300, '#f2f6f7'))
  g.push(mdJArrow(110, 310, 110, 60, c742.mid, 1.8))
  g.push(mdJArrow(110, 310, 790, 310, c742.mid, 1.8))
  g.push(mdJHalo(96, 74, 'amplitude (MPa)', 10.5, c742.tealInk, 'middle'))
  g.push(mdJHalo(700, 296, 'cycles to failure N (log)', 10.5, c742.tealInk, 'middle'))
  // the finite-life line (1e3, 540) -> (1e6, Se)
  g.push(mdJLine(180, 100, 620, 232, c742.teal, 3))
  // the knee shelf
  g.push(mdJLine(620, 232, 780, 232, c742.teal, 3))
  g.push(mdJPoly([[620, 232], [620, 288]], c742.mid, 1.4, 'none', '4 4'))
  g.push(mdJPoly([[180, 100], [180, 288]], c742.mid, 1.4, 'none', '4 4'))
  g.push(mdJPoly([[620, 232], [110, 232]], c742.mid, 1.4, 'none', '4 4'))
  g.push(mdJDot(180, 100, c742.amber))
  g.push(mdJDot(620, 232, c742.amber))
  g.push(mdJHalo(196, 94, '1e3 anchor: 540 = 0.9·S_ut', 10.5, c742.amber, 'start'))
  g.push(mdJHalo(636, 222, 'the knee at 1e6', 10.5, c742.amber, 'start'))
  g.push(mdJHalo(636, 250, 'Se shelf — below it the part never quits', 10.5, c742.tealInk, 'start'))
  g.push(mdJHalo(360, 150, 'the Basquin line: slope -0.150714', 10.5, c742.tealInk))
  g.push(mdJTxt(420, 330, 'read any amplitude off the line — its life is where the line meets it', 11, c742.mid))
  return mdJSvg(900, 344, 'S-N diagram: the Basquin line from 540 MPa at one thousand cycles down to the endurance-limit shelf at one million cycles', g)
}

// ------------------------------------------------------------------
// body figure F2 — the funnel of discounts
// ------------------------------------------------------------------
const mdJF2 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'THE FUNNEL — THE SPECIMEN PROMISES 300; YOUR PART COLLECTS FIVE DISCOUNTS', 11.5, c742.ink))
  g.push(mdJPill(450, 52, 'the specimen: Se\u2032 = 300 MPa', 12, c742.tealInk))
  const rows: [string, string, string][] = [
    ['ka surface (machined) 0.827878', 'kb size (32 mm) 0.855797', 'kc load (bending) 1 EXACT'],
    ['kd room temperature 1 EXACT', 'ke reliability (90%) 0.897', 'each is a multiplier — the product is the price'],
  ]
  g.push(mdJPlate(60, 80, 780, 148, '#f2f6f7'))
  rows[0].forEach((s, i) => g.push(mdJPill(200 + i * 250, 122, s, 10.5, c742.ink)))
  rows[1].forEach((s, i) => g.push(mdJPill(200 + i * 250, 162, s, 10.5, c742.ink)))
  g.push(mdJArrow(450, 182, 450, 236, c742.amber, 3))
  g.push(mdJHalo(452, 216, 'ka · kb · kc · kd · ke', 11.5, c742.amber, 'start'))
  g.push(mdJPill(450, 268, 'your part: Se = 190.656140 MPa — only 0.635520 of the promise', 12, c742.red))
  g.push(mdJTxt(450, 316, 'five honest discounts, one product — the ladder is named a to f (surface, size, load, temperature, reliability, miscellaneous)', 11, c742.mid))
  return mdJSvg(900, 334, 'funnel diagram: the 300 MPa specimen promise discounted by five Marin factors to 190.656140 MPa', g)
}

// ------------------------------------------------------------------
// body figure F3 — the surface family
// ------------------------------------------------------------------
const mdJF3 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'THE SURFACE SKIN DECIDES — ka AT S_ut 600 MPa', 11.5, c742.ink))
  const bars: [string, number, string][] = [
    ['polished', 1.0, '1.000000'],
    ['machined', 0.827878, '4.51·S_ut, exp -0.265'],
    ['hot-rolled', 0.495626, '2.70·S_ut, exp -0.265'],
    ['forged', 0.138592, '0.755·S_ut, exp -0.265'],
  ]
  bars.forEach((b, i) => {
    const y = 58 + i * 56
    g.push(mdJRect(150, y, 420 * b[1] + 8, 30, i === 0 ? '#dce9ec' : i === 1 ? '#cfe3e6' : i === 2 ? '#bfd9dd' : '#b0cfd4', c742.teal, 1.6))
    g.push(mdJHalo(60, y + 20, b[0], 11, c742.ink, 'start'))
    g.push(mdJHalo(150 + 420 * b[1] + 22, y + 20, b[2], 11, c742.tealInk, 'start'))
  })
  g.push(mdJLine(150, 252, 640, 252, c742.mid, 1.6))
  g.push(mdJTxt(395, 276, 'cracks are born on the skin — the rougher the skin, the sooner they find a home', 11, c742.mid))
  g.push(mdJTxt(395, 296, 'the forged bar keeps barely a seventh of the polished promise at this strength', 11, c742.amber))
  return mdJSvg(800, 312, 'surface factor bars for polished, machined, hot-rolled and forged finishes at 600 MPa', g)
}

// ------------------------------------------------------------------
// body figure F4 — the size effect
// ------------------------------------------------------------------
const mdJF4 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'BIG BARS ARE TIRED BARS — kb, THE SIZE DISCOUNT', 11.5, c742.ink))
  g.push(mdJPlate(60, 44, 780, 220, '#f2f6f7'))
  // thin witness bar
  g.push(mdJRect(140, 70, 14, 130, '#dce9ec', c742.teal, 1.8))
  g.push(mdJHalo(147, 62, 'd = 8 mm', 10.5, c742.ink))
  g.push(mdJPill(200, 210, 'kb = 0.992638', 10.5, c742.tealInk))
  // our witness bar
  g.push(mdJRect(420, 70, 44, 130, '#cfe3e6', c742.teal, 1.8))
  g.push(mdJHalo(442, 62, 'd = 32 mm (ours)', 10.5, c742.ink))
  g.push(mdJPill(500, 210, 'kb = 0.855797', 10.5, c742.amber))
  // big bar
  g.push(mdJRect(700, 70, 62, 130, '#bfd9dd', c742.teal, 1.8))
  g.push(mdJHalo(731, 62, 'd = 51 mm', 10.5, c742.ink))
  g.push(mdJPill(731, 210, 'kb = 0.814164', 10.5, c742.amber))
  g.push(mdJTxt(450, 254, 'the band 2.79 to 51 mm walks kb = 1.24·d at exponent -0.107 — more skin, more places for a flaw to start', 11, c742.mid))
  return mdJSvg(900, 270, 'size effect: three bars at 8, 32 and 51 mm with their kb factors 0.992638, 0.855797 and 0.814164', g)
}

// ------------------------------------------------------------------
// body figure F5 — the load trio + the reliability promise
// ------------------------------------------------------------------
const mdJF5 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'HOW THE PULL ARRIVES, AND THE PROMISE YOU BUY — kc AND ke', 11.5, c742.ink))
  g.push(mdJPlate(40, 40, 400, 220, '#f2f6f7'))
  g.push(mdJHalo(240, 62, 'kc — the load family', 11.5, c742.tealInk, 'middle', '700'))
  // bending scene
  g.push(mdJRect(70, 120, 110, 10, '#dce9ec', c742.teal, 1.6))
  g.push(mdJArrow(90, 96, 90, 114, c742.amber, 2))
  g.push(mdJArrow(160, 96, 160, 114, c742.amber, 2))
  g.push(mdJHalo(125, 156, 'bending kc = 1 EXACT', 10.5, c742.ink))
  g.push(mdJHalo(125, 172, 'the calibration load', 10, c742.mid))
  // axial scene
  g.push(mdJArrow(240, 90, 240, 130, c742.amber, 2.4))
  g.push(mdJRect(232, 130, 16, 40, '#dce9ec', c742.teal, 1.6))
  g.push(mdJHalo(240, 196, 'axial kc = 0.85 declared', 10.5, c742.ink))
  g.push(mdJHalo(240, 212, 'the pull bends the load', 10, c742.mid))
  // torsion scene
  g.push(mdJCirc(370, 150, 22, 'none', c742.teal, 2))
  g.push(mdJArrow(392, 138, 392, 162, c742.amber, 2.4))
  g.push(mdJHalo(370, 196, 'torsion kc = 0.59 declared', 10.5, c742.ink))
  g.push(mdJHalo(370, 212, 'twist hurts most', 10, c742.mid))
  g.push(mdJPlate(460, 40, 400, 220, '#f2f6f7'))
  g.push(mdJHalo(660, 62, 'ke — the promise you buy', 11.5, c742.tealInk, 'middle', '700'))
  const rel: [string, string][] = [
    ['90% reliable', 'ke = 0.897'],
    ['99% reliable', 'ke = 0.814'],
  ]
  rel.forEach((r, i) => {
    const y = 108 + i * 62
    g.push(mdJPill(590, y, r[0], 11, c742.ink))
    g.push(mdJPill(740, y, r[1], 11, c742.amber))
  })
  g.push(mdJTxt(660, 240, 'fewer failures allowed -> the line drops', 10.5, c742.mid))
  g.push(mdJTxt(450, 284, 'kd (room temperature) and kf (the odds-and-ends factor) wait quietly at 1 and 1 in this walk', 11, c742.mid))
  return mdJSvg(900, 300, 'load-type trio with kc factors and the reliability ladder with ke factors', g)
}

// ------------------------------------------------------------------
// body figure F6 — the life-read ladder
// ------------------------------------------------------------------
const mdJF6 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'READING LIVES OFF OUR LINE — THREE HONEST READS', 11.5, c742.ink))
  g.push(mdJPlate(60, 40, 780, 250, '#f2f6f7'))
  g.push(mdJArrow(120, 260, 120, 70, c742.mid, 1.8))
  g.push(mdJArrow(120, 260, 800, 260, c742.mid, 1.8))
  g.push(mdJLine(180, 110, 700, 230, c742.teal, 3))
  const reads: [number, number, string][] = [
    [280, 141, '381.662 -> N = 10\u2074'],
    [420, 180, '300 -> N = 49402.72'],
    [560, 219, '269.752 -> N = 10\u2075'],
  ]
  reads.forEach((r) => {
    g.push(mdJDot(r[0], r[1], c742.amber))
    g.push(mdJPill(r[0] + 60, r[1] - 26, r[2], 10, c742.ink))
  })
  g.push(mdJHalo(700, 246, 'Se shelf at 1e6', 10.5, c742.tealInk))
  g.push(mdJHalo(200, 96, 'amplitude 540 -> N = 10\u00b3 EXACT (the anchor)', 10.5, c742.amber, 'start'))
  g.push(mdJTxt(450, 310, 'same line, three questions asked — the answer is always where the line meets the amplitude', 11, c742.mid))
  return mdJSvg(900, 328, 'life reads on the S-N line: three amplitudes with their cycle counts', g)
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdJS1 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'SOLUTION WALK — THE FUNNEL ARITHMETIC, ONE STEP AT A TIME', 11.5, c742.ink))
  g.push(mdJPlate(60, 40, 780, 220, '#f2f6f7'))
  const steps: string[] = [
    '300 · 0.827878 = 248.363400 (the machined skin)',
    '248.363400 · 0.855797 = 212.543884 (the 32 mm size)',
    '212.543884 · 1 · 1 = 212.543884 (bending, room temperature)',
    '212.543884 · 0.897 = 190.656140 (the 90% promise)',
  ]
  steps.forEach((s, i) => {
    const y = 78 + i * 44
    g.push(mdJBadge(110, y, String(i + 1)))
    g.push(mdJHalo(136, y + 5, s, 11.5, i === 3 ? c742.red : c742.ink, 'start'))
    if (i < 3) g.push(mdJLine(136, y + 18, 560, y + 18, c742.sep, 1))
  })
  g.push(mdJPill(660, 210, 'Se = 190.656140 MPa', 12, c742.red))
  g.push(mdJTxt(450, 286, 'every factor is a multiplication — miss one and the whole price is a lie', 11, c742.mid))
  return mdJSvg(900, 302, 'step-by-step funnel arithmetic from 300 MPa to 190.656140 MPa', g)
}

const mdJS2 = (): string => {
  const g: string[] = []
  g.push(mdJTxt(450, 22, 'SOLUTION WALK — READING ONE LIFE OFF THE LINE', 11.5, c742.ink))
  g.push(mdJPlate(60, 40, 780, 230, '#f2f6f7'))
  g.push(mdJArrow(120, 240, 120, 70, c742.mid, 1.8))
  g.push(mdJArrow(120, 240, 800, 240, c742.mid, 1.8))
  g.push(mdJLine(180, 110, 700, 226, c742.teal, 3))
  g.push(mdJDot(420, 180, c742.amber))
  g.push(mdJPoly([[420, 180], [420, 240]], c742.amber, 1.6, 'none', '4 4'))
  g.push(mdJPill(540, 202, 'N = 49402.72 cycles', 11, c742.red))
  g.push(mdJPill(420, 128, 'amplitude 300 MPa', 11, c742.ink))
  g.push(mdJHalo(214, 96, 'the anchor 540 at 1e3', 10.5, c742.amber, 'start'))
  g.push(mdJHalo(560, 240, 'the knee at 1e6', 10.5, c742.tealInk))
  g.push(mdJTxt(450, 292, '300 MPa sits above Se — a real, finite life; below Se the shelf would have caught it forever', 11, c742.mid))
  return mdJSvg(900, 310, 'solving one life read: amplitude 300 MPa meets the line at 49402.72 cycles', g)
}

export const lessonMd301: Lesson = {
  id: 'md-endurance-limit-modifiers',
  number: '3.1',
  title: 'The Endurance Limit and Its Modifiers',
  concepts: ['fatigue', 'S-N diagram', 'endurance limit', 'stress-life method', 'Marin factors', 'surface factor', 'size factor', 'reliability factor'],
  objectives: [
    'Say what fatigue is in one breath: a crack born on the skin, fed a little by every cycle, until the last cycle finds the part too thin to carry even the load it carried a million times before.',
    'Draw the S-N diagram from its two cutpoints: the 1e3 anchor at S_f = 0.9·S_ut = 540 EXACT and the knee at 1e6, joined by the Basquin log-log line of slope -0.150714.',
    'Read lives off our line honestly: amplitude 381.662 means N = 1e4 EXACT, amplitude 269.752 means N = 1e5 EXACT, amplitude 300 MPa means N = 49402.72 cycles — and anything at or below Se never fails at all.',
    'Price the specimen promise Se\u2032 = 0.5·S_ut = 300 EXACT and walk the funnel of discounts ka·kb·kc·kd·ke to our part\u2019s real Se = 190.656140 MPa, only 0.635520 of the promise.',
    'Name the six Marin discounts in order — surface, size, load, temperature, reliability, miscellaneous — and know which ones our walk prices (machined skin 0.827878, 32 mm size 0.855797, bending load 1 EXACT, room temperature 1 EXACT, 90% reliability 0.897).',
    'Carry the design habits home: polish the skin, respect the size, keep the everyday amplitude under Se, and hand the mean-stress question to 3.2 and the damage counting to 3.3.',
  ],
  prerequisites: ['md-stress-concentration-design'],
  sources: ['eng-md-ch3-shigley-ch7', 'eng-md-ch3-marin-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the paperclip ==================== */
    { kind: 'heading', text: 'The paperclip that snapped' },
    { kind: 'para', text: 'Take a paperclip. Bend it straight, then bend it back. Again. Again. On the seventh or eighth bend, it snaps — and here is the strange part: you never pulled it apart in one go. Your hands were never strong enough for that. The clip died of repetition, not of force. That quiet murder is called FATIGUE — the word engineers gave to the way parts die under load applied over and over.' },
    { kind: 'para', text: 'Now the grown-up words, because the name has to carry real weight. Fatigue is said to be the progressive, localized, permanent structural change that occurs in a material subjected to repeated loads: a tiny crack is born — almost always on the skin, at a scratch, a mark, a sharp corner — and it grows a little with every application of load. One day the remaining un-cracked section is too small, and the part breaks at a load it has carried proudly a million times before.' },
    { kind: 'para', text: 'What makes fatigue the sneakiest failure in the book is that it wears no warning costume. Chapter 2 taught you the ductile part’s mercy: yield, neck, tear — the part bends and shouts before it dies. Fatigue steals that mercy. A fatigue break in a perfectly ductile steel is flat and bright, almost brittle-looking, because the crack did the dying gradually while the rest of the bar sat untouched. Inspectors read the story afterwards in beach marks — the tide-lines of a crack that rested and grew, rested and grew — but no alarm sounds while the story is being written. A designer who waits for the part to complain will hear the news from the scrapyard.' },
    { kind: 'callout', tone: 'definition', title: 'Fatigue failure', text: 'Fatigue failure is said to be the failure of a part under a load applied many times, by the birth and slow growth of a crack until the surviving section can no longer carry the load. In five-year-old words: the paperclip did not die because you pulled hard. It died because you asked it the same question many, many times, and each bend left a tiny scar, and the scars grew up into a break. The load never changed; the part did — quietly, cycle by cycle, until the last small scar became the whole ending.' },
    { kind: 'para', text: 'History put this lesson in steel and grief. In the 1860s the railways were growing fast, and axles kept snapping without warning at loads far below what any static test said was safe. An engineer named Wöhler was given the problem, and from 1860 to about 1870 he did something new: instead of pulling a bar once, he loaded and unloaded it millions of times and counted. His summary is still the first sentence of every fatigue lesson: what matters is not the biggest load but the RANGE of load, repeated — and some steels, loaded gently enough, simply never fail. That never-failing level is the hero of this lesson.' },
    { kind: 'para', text: 'Look at the turning axle to feel why repetition is special. As the wheel turns, every single spot on the axle\u2019s skin travels from the bottom (where the car\u2019s weight stretches it) around to the top (where the same weight compresses it) and back — once per revolution. Each spot is asked the same stretch-and-release question over and over. The axle is a paperclip being bent forever. Wöhler\u2019s machines gave that forever a number.' },
    { kind: 'figure', caption: 'The turning axle: every spot on the skin travels from stretched (bottom) to squeezed (top) once per revolution — the whole surface is bent, released and bent again', svg: mdJF0() },

    /* ==================== section 2: the S-N diagram ==================== */
    { kind: 'heading', text: 'The S-N diagram: amplitude across, life up' },
    { kind: 'para', text: 'Wöhler\u2019s counting has a picture, and the picture has a name you will meet for the rest of your career: the S-N diagram. S is the stress AMPLITUDE — the size of the swing the load makes around its middle (the swing gets its full anatomy in 3.2). N is the number of cycles the part survives before it breaks. One dot per test: load a bar gently, it lasts a long time; load it hard, it lasts briefly. Join the dots and you get a line that falls from left to right — and then, for steel, it goes flat.' },
    { kind: 'para', text: 'The flat part is the whole prize. Our witness steel is a hot-rolled bar, and we declare its record honestly: S_ut = 600 MPa, S_y = 380 MPa (that second number waits quietly for 3.2\u2019s Soderberg line). For steels of this ordinary strength, the laboratory says two things. First, at about 1e3 cycles the line sits near the static anchor: S_f = 0.9·S_ut = 0.9·600 = 540 EXACT — pull almost to static failure and the part survives only a thousand swings. Second, the falling line flattens out at the KNEE, near 1e6 cycles: below the stress level where the knee sits, the curve never comes down to zero. The part simply does not quit.' },
    { kind: 'callout', tone: 'definition', title: 'The endurance limit', text: 'The endurance limit Se is said to be the stress amplitude below which a steel part can endure an indefinitely large number of cycles without failing — the level of the S-N curve\u2019s flat shelf, read at about 1e6 cycles. In five-year-old words: swing gently enough, and the swing can go on forever. There is a magic level where the questions stop leaving scars.' },
    { kind: 'para', text: 'Between the two cutpoints the line is a straight line on log paper — cycling the amplitude up ten-fold cuts the life by a constant factor. That straightness is Basquin\u2019s gift from 1910: he took Wöhler\u2019s data and showed the line is honest in logs. For our line the slope works out to b = log10(Se/540)/3 = -0.150714 per decade — one number that carries the whole descent. Remember the shape: an anchor at (1e3, 540), a knee at (1e6, Se), a straight slide between.' },
    { kind: 'para', text: 'One reading habit protects you from the picture’s biggest trap: the horizontal axis is logarithmic. Each step to the right multiplies the life by ten — 1,000, then 10,000, then 100,000, then a million. The straight-looking slide between the cutpoints is only straight BECAUSE of that squeeze; on ordinary graph paper the same line would plunge steeply and then crawl. So when the slope reads -0.150714 per decade, the honest meaning is: multiply the amplitude by ten and the life drops by a fixed power — the same ratio, decade after decade. Scatter rides along too: fatigue lives at one amplitude can differ by a factor of two or more between identical bars, which is exactly why the reliability discount exists. The line is a promise about the middle of the crowd, and ke buys the edges.' },
    { kind: 'para', text: 'What is the diagram FOR, in the end? It is a menu with prices. Bring the diagram any question a designer actually asks — how long will this bracket last at this swing, how big a swing can this shaft take for a season of service, is this load gentle enough to ignore — and the line answers with a single reading. That is why Wöhler\u2019s counting stuck: it turned a mystery (why did the axle break?) into a lookup (what is the price of this swing?). The rest of this chapter only adds machinery around the lookup — discounts on the price, fences for the mean, a jar for the mixture — but the lookup itself you already own.' },
    { kind: 'para', text: 'Why does the knee exist at all? The honest answer: tiny, gentle swings can be absorbed. Below Se, each cycle causes no permanent damage — the metal\u2019s smallest flaws stay put, the micro-scar never grows. Above it, every cycle feeds the crack a bite. The knee is the border between scars that heal-in-place and scars that grow. The whole design game of this chapter is knowing which side of that border your part lives on.' },
    { kind: 'figure', caption: 'The S-N diagram with its two cutpoints and knee — the Basquin line sliding from the 540 EXACT anchor down to the endurance-limit shelf', svg: mdJF1() },

    /* ==================== section 3: the specimen promise ==================== */
    { kind: 'heading', text: 'The specimen\u2019s promise — and why it is too generous' },
    { kind: 'para', text: 'There is one number to meet first, and it comes from a very particular machine. The rotating-beam test takes a small, carefully polished bar, bends it, spins it, and counts. For steels whose S_ut does not exceed about 1400 MPa, that perfect little bar\u2019s endurance limit has a famous shortcut: Se\u2032 = 0.5·S_ut. For our witness steel that reads Se\u2032 = 0.5·600 = 300 EXACT. Half the ultimate — that is the SPECIMEN\u2019S promise.' },
    { kind: 'para', text: 'Picture the machine once, because the picture explains the arithmetic later. The bar sits in two grips like a tiny bridge; weights bend it into a gentle smile; a motor spins it by the middle. Now every fibre on the skin is asked stretched, then relaxed, then squeezed, thousands of times a minute — the axle\u2019s life in a shoebox. A counter ticks. When the bar finally snaps, the counter stops, and one more dot is born on the S-N diagram. Bars run for days; some never snap at all, and those dots — the never-failers — are what tell you where the shelf sits. The shortcut 0.5·S_ut is the tidy summary of thousands of such shelves, collected over a century of rotating-beam tests.' },
    { kind: 'para', text: 'Read the promise carefully, because it is written in tiny print. The little bar is polished smooth. It is small — a few millimeters across. It is bent (not twisted, not pulled straight). It sits at room temperature. And it is asked to fail only one time in a hundred. Your real part — the bracket, the axle, the shaft — shares almost none of that biography. Its skin is machined or forged. It is fatter. It might be twisted. And your customers may demand better odds than one-in-a-hundred.' },
    { kind: 'para', text: 'So the honest move is not to throw the 300 away. It is to treat it as a list price and then collect the discounts, one at a time, each with a reason you can say out loud. The collection has a name: the Marin factors — after the engineer who tidied Wöhler\u2019s bookkeeping into multiplication. Six discounts, named a through f: surface, size, load, temperature, reliability — and a miscellaneous factor for everything else the data insists on.' },
    { kind: 'callout', tone: 'theorem', title: 'The Marin product', text: 'The endurance limit of a real part is said to be the specimen value Se\u2032 multiplied by the chain of modifying factors ka (surface), kb (size), kc (load), kd (temperature), ke (reliability) and kf (miscellaneous effects): Se = ka·kb·kc·kd·ke·kf·Se\u2032. In five-year-old words: the sticker price is for the display model in the shop window. Your actual purchase pays the checkout total — every discount line is a real reason, and you multiply them all.' },
    { kind: 'figure', caption: 'The funnel: the specimen\u2019s 300 MPa promise discounted by five honest factors down to our part\u2019s 190.656140 MPa', svg: mdJF2() },

    /* ==================== section 4: the discounts ==================== */
    { kind: 'heading', text: 'The discounts, one by one' },
    { kind: 'para', text: 'ka, the surface discount, comes first because fatigue cracks are born on the skin. Every machining scratch, mill scale or forging seam is a ready-made mouth for a crack. At our S_ut = 600 MPa the family reads: polished ka = 1.0 EXACT (the ceiling — what the specimen enjoyed), machined or cold-drawn ka = 4.51·S_ut to the power -0.265 = 0.827878, hot-rolled ka = 2.70·S_ut to the power -0.265 = 0.495626, and forged ka = 0.755·S_ut to the power -0.265 = 0.138592. Feel that last one: the forged bar keeps barely a seventh of the polished promise. Same steel, different skin, different life.' },
    { kind: 'figure', caption: 'The surface family at 600 MPa: polished 1.000000, machined 0.827878, hot-rolled 0.495626, forged 0.138592 — the skin is where cracks find their home', svg: mdJF3() },
    { kind: 'para', text: 'kb, the size discount, next. Big parts are tired parts, and the reason is statistics wearing a lab coat: more surface area means more places for a flaw to start, and thicker sections make it harder for the outside fibres that carry the bending to be the strong, well-behaved ones the specimen knew. In the band from 2.79 to 51 mm the rule is kb = 1.24·d to the power -0.107. Our witness bar is d = 32 mm, so kb = 1.24·32 to the power -0.107 = 0.855797. A tiny 8 mm bar keeps kb = 0.992638 — nearly the whole promise. A 51 mm bar holds only 0.814164.' },
    { kind: 'figure', caption: 'The size effect: three bars at 8, 32 and 51 mm and their kb readings — more skin, more flaws, less promise', svg: mdJF4() },
    { kind: 'para', text: 'kc, the load discount, prices HOW the stress arrives. The whole Marin bookkeeping was calibrated on BENDING — a rotating beam — so bending keeps kc = 1 EXACT; it is the ruler itself. Pull the part straight (axial loading) and the whole cross-section works at once, every grain included, and the data says that costs: kc = 0.85 declared for our walk. Twist it (torsion) and the story is worse — kc = 0.59 declared. The lesson: never assume the specimen\u2019s loading unless your part genuinely bends.' },
    { kind: 'para', text: 'The two identity factors deserve their own honest sentence, because students skim them and reviewers do not. kd, the temperature discount, is 1 EXACT for our walk because our parts live at room temperature; hot turbines pay real discounts, and the tables wait for the machines book. And kf, the miscellaneous discount, collects everything special: corrosion pits, plating layers, residual stresses from welding — each has data, and when one applies it rides HERE. In our walk kf waits at 1 EXACT, and an honest designer says so out loud. A factor you leave at 1 is a claim, not an oversight — write the claim down, because the audit will ask for it.' },
    { kind: 'para', text: 'ke, the reliability discount, is the promise you BUY. The specimen numbers hide a one-in-a-hundred failure rate; if your contract says 99 percent of parts must survive forever, the shelf drops to ke = 0.814, and the everyday 90 percent promise rides at ke = 0.897. Fewer allowed failures — a lower line, honestly bought. And memorize the ladder\u2019s order — surface, size, load, temperature, reliability, miscellaneous — because the audit walks it in exactly that order, a to f, and skips nothing.' },
    { kind: 'para', text: 'The surface menu also teaches the honest economics of the shop. Hot-rolled stock is cheap and strong and its skin costs it a quarter of the promise (ka 0.495626 vs the machined bar\u2019s 0.827878); machining the skin back costs a pass on the lathe and buys the difference. The right answer depends on where the swing lives: a part whose everyday amplitude sits comfortably under its discounted shelf can wear the rough skin all its life, while a part living near the shelf has no business keeping it. That is the quiet skill this lesson builds — seeing WHICH discount is the one that matters, because the funnel multiplies but the designer chooses.' },
    { kind: 'figure', caption: 'How the pull arrives and the promise you buy: the kc trio (bending 1 EXACT, axial 0.85, torsion 0.59) and the ke ladder (0.897 at 90 percent, 0.814 at 99 percent)', svg: mdJF5() },

    /* ==================== section 5: our part's Se ==================== */
    { kind: 'heading', text: 'Our part\u2019s price: the funnel walked' },
    { kind: 'para', text: 'Now collect the bill. Our witness part: a 32 mm hot-rolled-machined bar, loaded in bending, at room temperature, sold with a 90 percent reliability promise. The chain: ka = 0.827878 (machined skin), kb = 0.855797 (32 mm), kc = 1 EXACT (bending — the calibration load), kd = 1 EXACT (room temperature), ke = 0.897 (the 90 percent promise), and the specimen base Se\u2032 = 300 EXACT.' },
    { kind: 'example', title: 'Illustration 1 — the checkout', steps: [
      'Sol. List the factors: ka 0.827878, kb 0.855797, kc 1, kd 1, ke 0.897, base Se\u2032 = 300 MPa.',
      'Now, 300 · 0.827878 = 248.363400 — the machined skin\u2019s price.',
      'So, 248.363400 · 0.855797 = 212.543884 — the 32 mm size\u2019s price.',
      'Hence 212.543884 · 1 · 1 · 0.897 = 190.656140 — bending and room temperature cost nothing, the 90 percent promise takes its cut.',
      '∴ Se = 190.656140 MPa — our part holds only 190.656140/300 = 0.635520 of the specimen\u2019s promise.',
    ], answer: 'Se = 190.656140 MPa; the funnel ratio Se/Se\u2032 = 0.635520 — about 63.6 percent of the lab promise survives the checkout.' },
    { kind: 'para', text: 'That 0.635520 is worth staring at. Nothing about the steel changed. Same alloy, same heat treatment, same ultimate strength. What changed is the biography — the skin it was born with, the girth it grew to, the odds it was asked to keep. Fatigue design is biography pricing, and every term of the biography is a multiplication you can audit. Miss one factor and the whole price is a lie — which is why the pin engine checks every one of them.' },

    /* ==================== section 6: reading lives ==================== */
    { kind: 'heading', text: 'Reading lives off the line' },
    { kind: 'para', text: 'The funnel gives the shelf. The Basquin line gives everything else: for any amplitude above Se, the part has a real, countable life. Our line runs from the anchor (1e3, 540 EXACT) down to the knee (1e6, 190.656140). Three honest reads, straight off it: the amplitude whose life is EXACTLY 1e4 cycles is 381.662 MPa; the amplitude whose life is EXACTLY 1e5 cycles is 269.752 MPa; and the everyday amplitude of 300 MPa buys N = 49402.72 cycles — a real, finite life, because 300 sits ABOVE our part\u2019s shelf of 190.656140.' },
    { kind: 'example', title: 'Illustration 2 — the same bar, two amplitudes', steps: [
      'Sol. Our bar: Se = 190.656140 MPa; the line runs (1e3, 540) to (1e6, Se).',
      'Now, amplitude 269.752 MPa: above the shelf — a finite life; the line says N = 1e5 EXACT.',
      'So, amplitude 180 MPa: BELOW the shelf (180 < 190.656140) — the knee catches it.',
      'Hence the second bar never quits: 1e8 cycles, 1e9 — it does not matter; the damage per cycle is zero.',
      '∴ 269.752 buys 100,000 swings; 180 buys forever — the shelf, not the number, decides.',
    ], answer: 'Amplitude 269.752 MPa has N = 1e5 cycles; amplitude 180 MPa never fails — it lives below Se = 190.656140.' },
    { kind: 'figure', caption: 'The life-read ladder: three amplitudes asked of the same line, three honest answers — and the shelf that answers forever', svg: mdJF6() },
    { kind: 'para', text: 'The design habits fall out of the arithmetic without any new machinery. Polish or finish the skin where the load swings — the ka line is the cheapest life you can buy. Respect the size — when the counting says the bar is too tired, a thinner, better-finished bar can outlive a fat rough one. And keep the everyday amplitude under Se — the knee is the only place where the numbers give mercy for free. What the knee does NOT do is answer the mean-stress question (a steady pull under the swing changes everything — 3.2 draws the fences), and it does not say how many different amplitudes ADD (trucks meet potholes and gusts — 3.3 fills the jar).' },
    { kind: 'example', title: 'Illustration 3 — the shop walk', steps: [
      'Sol. A bracket swings at amplitude 300 MPa, machined skin, 32 mm, bending, room temperature, 90 percent promise: Se = 190.656140 MPa.',
      'Now, 300 > 190.656140 — the part has a finite life: N = 49402.72 cycles. The shop wants forever.',
      'So, two honest levers: lift Se (polish the skin: ka climbs toward 1.0) or drop the amplitude (a wider section spreads the swing).',
      'Hence the amplitude must fall below 190.656140 — the design walks the swing down under the shelf, and the count stops mattering.',
      '∴ Lives are bought at the checkout: finish, size, load, odds — and the shelf is where forever begins.',
    ], answer: 'The bracket at 300 MPa lasts 49402.72 cycles; to live forever it must get under the 190.656140 shelf — by finish, size or a gentler swing.' },
    { kind: 'para', text: 'Watch what the walk just did, because it is the shape of every fatigue decision you will ever make. The FIRST question was arithmetic (where does the part sit against its shelf?) and the SECOND question was money (which lever moves the shelf for the least cost?). Numbers came first and stayed honest; the choice came second and stayed a choice. That ordering is the whole discipline: never argue about the answer before the arithmetic is on the table, and never let the arithmetic pick the lever for you — the funnel prices the options, and the designer pays.' },
    { kind: 'para', text: 'The funnel also teaches you what NOT to blame. When a part cracks young, the first suspect is rarely the steel itself — the same alloy that gives one bracket a million swings gives another only fifty thousand, and the difference is biography. So the audit walks the funnel in order and asks each line for its receipt: which finish, what girth, which load family, which odds, any corrosion? Every answer is a number from this lesson\u2019s tables, and the product of the receipts either matches the cracked part\u2019s short life or points at the receipt nobody checked. Fatigue forensics is the funnel read backwards, and you already own every line of it.' },
    { kind: 'para', text: 'It helps to see this method\u2019s family. The profession counts fatigue three ways, each a language for a different question. The STRESS-LIFE method you just learned — amplitudes, shelves, lives in whole cycles — is the oldest and the right first tool for parts that stay elastic and live long lives: axles, brackets, springs at workaday loads. The STRAIN-LIFE method speaks for the short, brutal lives where the metal is asked to bend past its yield every cycle; and the crack-GROWTH method tracks the crack itself, millimeter by millimeter, for parts that must survive WITH a known flaw — pressure vessels, aircraft skins. The real book shelves them side by side for exactly this reason: same phenomenon, three cameras. This chapter stays in the first language, and now you know what the other two are for.' },
    { kind: 'para', text: 'And a word to the student who likes order: notice how much of this lesson is bookkeeping rather than physics. The physics is one sentence — cracks grow a bite per cycle, unless the bite is zero — and everything else is honest arithmetic about WHERE the bites happen. Do not memorize the funnel; AUDIT it. Ask every factor for its reason (the skin, the girth, the pull, the heat, the odds), multiply the receipts, and the number that falls out is a price you can defend in any design review in the world.' },
    { kind: 'para', text: 'One last honesty note before the fences. The stress-life method you just learned is the OLDEST of the three fatigue bookkeepings (the strain-life and crack-growth methods wait in later books), and it is the right first tool exactly because it is simple and it is built on real counting. It speaks in amplitudes and shelves. Everything this chapter does next — the mean-stress fences of 3.2, the damage jar of 3.3 — is written in ITS language. Learn the funnel once and the rest of the chapter is the same words with new questions.' },
    { kind: 'example', title: 'Illustration 4 — the audit table', steps: [
      'Sol. A cracked shaft arrives: hot-rolled skin, 32 mm, torsion, room temperature, 90 percent promise, amplitude 240 MPa. Price its shelf BEFORE opening the report.',
      'Now, the chain: 300 · 0.495626 = 148.687800 (the hot-rolled skin).',
      'So, 148.687800 · 0.855797 = 127.246573 (the 32 mm girth), then · 0.59 = 75.075478 (the torsion).',
      'Hence · 1 · 1 · 0.897 = 67.342704 — and 240 is far above it: the arithmetic alone says a short life, and the report will agree.',
      '∴ Se = 67.342704 MPa — the audit walked the funnel first, and every discount line had a receipt.',
    ], answer: 'The shaft\u2019s true shelf is 67.342704 MPa (hot-rolled skin, 32 mm, torsion, 90 percent) — the 240 MPa swing never had a chance, and the funnel said so before the metallurgy did.' },

    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 3.1', sets: [
      { level: 'L1', questions: [
        { q: 'State the specimen shortcut and compute Se\u2032 for our witness steel at S_ut = 600 MPa.',
          solution: [
            'Sol. The shortcut: for steels of ordinary strength, Se\u2032 = 0.5·S_ut.',
            'Now, 0.5 · 600 = 300.',
            'So the rotating-beam specimen\u2019s own shelf is 300 MPa.',
            'Hence the number is a LIST price — polished, small, bending, room temperature, one-in-a-hundred odds.',
            '∴ Se\u2032 = 300 EXACT — the promise your part will discount at the checkout.',
          ], answer: 'Se\u2032 = 0.5·600 = 300 EXACT — the polished specimen\u2019s promise, before any discount.' },
        { q: 'Read the 1e3 anchor off our line and say what it means physically.',
          solution: [
            'Sol. The anchor: S_f = 0.9·S_ut = 0.9 · 600 = 540 EXACT at 1e3 cycles.',
            'Now, 540 MPa is 90 percent of the ultimate — nearly the static break itself.',
            'So a bar swung at 540 MPa survives only about a thousand cycles.',
            'Hence the line\u2019s top is the wall between static-ish life and fatigue life.',
            '∴ (1e3, 540 EXACT) — pull almost to static failure and you get a thousand swings, not a million.',
          ], answer: 'S_f = 0.9·600 = 540 EXACT at 1e3 cycles — the near-static anchor where the S-N line starts.' },
        { q: 'What lives at the knee of our line, and what does the knee promise?',
          solution: [
            'Sol. The knee sits at 1e6 cycles, where the falling line goes flat.',
            'Now, the flat level is our part\u2019s endurance limit Se = 190.656140 MPa.',
            'So every amplitude at or below 190.656140 is absorbed — no scar grows, no life is spent.',
            'Hence the knee is the border between finite lives and forever.',
            '∴ The knee promises: below Se the part never quits — the only mercy the curve gives for free.',
          ], answer: 'The knee at 1e6 cycles holds Se = 190.656140 MPa — at or below it the part endures indefinitely.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute ka for a machined finish at S_ut = 600 MPa, and for the forged finish of the same steel.',
          solution: [
            'Sol. Machined: ka = 4.51·S_ut to the power -0.265.',
            'Now, 4.51 · 600 to the power -0.265 = 0.827878.',
            'So, forged: ka = 0.755·S_ut to the power -0.265 = 0.755 · 600 to the power -0.265 = 0.138592.',
            'Hence the same steel, two skins: the machined bar keeps 82.8 percent of the promise, the forged bar 13.9 percent.',
            '∴ ka machined 0.827878, ka forged 0.138592 — the skin is the cheapest life you can buy.',
          ], answer: 'Machined ka = 0.827878; forged ka = 0.138592 — the finish alone moves the shelf by a factor of about six.' },
        { q: 'Our bar is d = 32 mm. Compute kb and compare it with an 8 mm laboratory bar.',
          solution: [
            'Sol. The size rule in the band 2.79 to 51 mm: kb = 1.24·d to the power -0.107.',
            'Now, 1.24 · 32 to the power -0.107 = 0.855797 for our bar.',
            'So, the 8 mm bar: 1.24 · 8 to the power -0.107 = 0.992638 — nearly the whole promise.',
            'Hence our 32 mm bar gives up 13.7 percent more than the little one (0.992638 - 0.855797 of relative promise).',
            '∴ kb 0.855797 vs 0.992638 — big bars are tired bars; the skin doubles and the flaws multiply.',
          ], answer: 'kb(32) = 0.855797; kb(8) = 0.992638 — the 32 mm bar keeps about 86 percent of what the small bar keeps.' },
        { q: 'Read the life our part buys at amplitude 300 MPa, and say why the read is finite.',
          figures: [{ caption: 'the read drawn: amplitude 300 meets the line at N = 49402.72, finite and countable', svg: mdJS2() }],
          solution: [
            'Sol. The shelf: Se = 190.656140 MPa. The read: 300 MPa.',
            'Now, 300 > 190.656140 — the amplitude sits ABOVE the shelf, so the knee cannot catch it.',
            'So, the Basquin line answers: N = 49402.72 cycles.',
            'Hence the part really does die — after about forty-nine thousand swings, the crack wins.',
            '∴ N = 49402.72 — finite, countable, honest; only amplitudes under 190.656140 buy forever.',
          ], answer: 'Amplitude 300 MPa buys N = 49402.72 cycles — finite because 300 MPa is above the 190.656140 shelf.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the full checkout for our part: 32 mm, machined, bending, room temperature, 90 percent reliability, S_ut 600.',
          figures: [{ caption: 'the checkout drawn: 300 through four multiplications to 190.656140, each factor stamped', svg: mdJS1() }],
          solution: [
            'Sol. List the chain: ka 0.827878, kb 0.855797, kc = 1 EXACT (bending, the calibration load), kd = 1 EXACT, ke 0.897, base 300.',
            'Now, 300 · 0.827878 = 248.363400 (the machined skin).',
            'So, 248.363400 · 0.855797 = 212.543884 (the 32 mm girth).',
            'Hence 212.543884 · 1 · 1 · 0.897 = 190.656140 (bending and room temperature cost nothing; the 90 percent promise takes its cut).',
            '∴ Se = 190.656140 MPa — and the funnel ratio 190.656140/300 = 0.635520 of the specimen promise survives.',
          ], answer: 'Se = 190.656140 MPa; the part holds 0.635520 of the specimen\u2019s 300 MPa promise.' },
        { q: 'The shop upgrades the same bar to a polished finish. Re-price the shelf.',
          solution: [
            'Sol. New ka: polished = 1.0 EXACT (the specimen\u2019s own ceiling).',
            'Now, the chain becomes 300 · 1.0 · 0.855797 · 1 · 1 · 0.897.',
            'So, 300 · 0.855797 = 256.739100, then 256.739100 · 0.897 = 230.294973.',
            'Hence the shelf climbs from 190.656140 to 230.294973 MPa — a 20.8 percent raise, bought with a buffing wheel.',
            '∴ Se = 230.294973 MPa — polish is the cheapest endurance you will ever purchase.',
          ], answer: 'Polished shelf Se = 230.294973 MPa (ka = 1.0) — up from 190.656140, about a fifth more promise for a finish.' },
        { q: 'A customer demands 99 percent reliability instead of 90 percent. Price the promise.',
          solution: [
            'Sol. The reliability ladder: ke = 0.897 at 90 percent, ke = 0.814 at 99 percent.',
            'Now, the shelf scales with ke alone: Se(99) = Se(90) · 0.814/0.897.',
            'So, 190.656140 · 0.814/0.897 = 173.014602.',
            'Hence buying six fewer failures-in-a-hundred costs 17.6 MPa of shelf.',
            '∴ Se(99) = 173.014602 MPa — the promise you buy is priced into the line, always.',
          ], answer: 'At 99 percent reliability Se = 173.014602 MPa — the stricter promise drops the shelf from 190.656140.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Two bars, same steel: bar A machined and 32 mm, bar B hot-rolled and 32 mm. Both bend at amplitude 260 MPa. Who lives forever?',
          solution: [
            'Sol. Bar A\u2019s chain: ka 0.827878 · kb 0.855797 · 1 · 1 · 0.897 · 300 = 190.656140 (our walked shelf).',
            'Now, bar B swaps the skin: ka 0.495626 · 0.855797 · 1 · 1 · 0.897 · 300.',
            'So, bar B\u2019s shelf = 190.656140 · 0.495626/0.827878 = 114.140175.',
            'Hence bar A: 260 > 190.656140 — finite life, it dies. Bar B: 260 > 114.140175 — finite life, it dies sooner.',
            '∴ Neither lives forever at 260 MPa; but the same swing that gives A a countable life gives B a much shorter one — the skin priced it.',
          ], answer: 'Bar A\u2019s shelf is 190.656140, bar B\u2019s is 114.140175; at 260 MPa both fail — B far sooner, because hot-rolled skin halved its promise.' },
        { q: 'A torsion-loaded shaft claims kc = 1 because bending tables were used. Correct the shelf.',
          solution: [
            'Sol. The claim is wrong: kc bending = 1 EXACT is the calibration load, not a universal pass.',
            'Now, torsion rides kc = 0.59 declared.',
            'So, the corrected shelf = 190.656140 · 0.59 = 112.487123.',
            'Hence the twist costs 78.2 MPa of shelf (190.656140 - 112.487123) — torsion hurts most of the three load families.',
            '∴ Se(torsion) = 112.487123 MPa — name the load honestly or the price is fiction.',
          ], answer: 'With kc = 0.59 the shelf falls to 112.487123 MPa — torsion is the harshest of the three load families in our declared table.' },
        { q: 'The amplitude whose life is exactly 1e4 on our line — find it and verify the knee\u2019s mercy at 180 MPa.',
          solution: [
            'Sol. The line: (1e3, 540) to (1e6, 190.656140), slope b = log10(190.656140/540)/3 = -0.150714.',
            'Now, the amplitude one decade past the anchor: 540 · 10 to the power b = 381.662.',
            'So, the line answers 381.662 MPa -> N = 1e4 EXACT (and 269.752 MPa -> N = 1e5 EXACT).',
            'Hence 180 MPa: 180 < 190.656140 — under the shelf; the read is not a number but forever.',
            '∴ 381.662 buys 1e4 swings; 180 buys uncounted ones — the shelf, not the slope, ends the story.',
          ], answer: 'Amplitude 381.662 MPa has N = 1e4 EXACT; 180 MPa is below the 190.656140 shelf and never fails.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A design review asks: which single Marin factor would you fight hardest for, and why — with our numbers?',
          solution: [
            'Sol. Compare the swings available: ka machined 0.827878 -> polished 1.0 (a 20.8 percent shelf raise, walked in Illustration 3\u2019s upgrade).',
            'Now, size: 32 mm -> 16 mm lifts kb from 0.855797 to 0.921681 (the same rule, half the girth).',
            'So, load and odds are usually fixed by the contract; the skin and the girth are the designer\u2019s levers.',
            'Hence polish wins on cost per percent — a buffing wheel vs a redesign of the section.',
            '∴ Fight for ka first: 190.656140 -> 230.294973 MPa for the price of a finish, the cheapest shelf in the funnel.',
          ], answer: 'The surface factor: polishing lifts the shelf from 190.656140 to 230.294973 MPa — the biggest raise per dollar in our walk.' },
        { q: 'Explain, in the five-year-old words this book promises, why the specimen\u2019s 300 MPa is a sticker price.',
          solution: [
            'Sol. The sticker describes the display model: polished, slim, gently bent, at room temperature, with forgiving odds.',
            'Now, your part is the one on the road: scratched skin, thicker girth, harsher pull, stricter odds.',
            'So, every difference is a discount line with a name: ka, kb, kc, kd, ke (and kf for the odd extras).',
            'Hence the checkout: 300 becomes 190.656140 — same steel, truer price.',
            '∴ The sticker is not a lie; it is just not YOUR price — the funnel is how you find yours.',
          ], answer: 'The 300 MPa is the display model\u2019s price; the checkout multiplies five honest discounts to the true 190.656140 MPa.' },
      ] },
      { level: 'L6', questions: [
        { q: 'One sentence for the design memo: how does a part get to live forever, and what must never be forgotten about the promise?',
          solution: [
            'Sol. Forever begins at the shelf: keep the everyday amplitude below Se = 190.656140 MPa (ours) and the count stops mattering.',
            'Now, the shelf itself is earned, not given: finish the skin, respect the size, price the true load, buy the odds honestly.',
            'So, the memo line: discount the specimen promise with the Marin chain, then design under the discounted shelf.',
            'Hence what must never be forgotten: the 300 was never yours; the 190.656140 is.',
            '∴ Price the biography, design under the shelf — and hand the mean-stress question to 3.2, the damage jar to 3.3.',
          ], answer: 'Design under the discounted shelf (Se = 190.656140 MPa for our part) — the specimen\u2019s 300 MPa was the sticker, the funnel is the bill.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 3.1', items: [
      { q: 'Why does the S-N curve of a steel go flat near 1e6 cycles?',
        options: ['the test machines wear out', 'below the endurance limit the smallest swings leave no growing scar, so the part never fails', 'the steel keeps getting stronger as it is cycled', 'the temperature rises enough to stop cracking', 'the curve is only drawn flat for convenience'],
        answer: 4,
        explain: 'The knee is real physics, not a drawing habit: at or below the endurance limit Se, each gentle cycle causes no permanent damage, so no crack grows and the part endures indefinitely. Our part\u2019s shelf sits at 190.656140 MPa; anything under it never quits.' },
      { q: 'Our specimen promise is Se\u2032 = 0.5·S_ut. What is the list price for the witness steel?',
        options: ['600 MPa', '380 MPa', '540 MPa', '190.656140 MPa', '300 MPa'],
        answer: 0,
        explain: 'Se\u2032 = 0.5·600 = 300 EXACT — the polished rotating-beam specimen\u2019s own shelf. The 600 is the ultimate, the 380 the yield (waiting for 3.2), the 540 the 1e3-cycle anchor, and 190.656140 is our part\u2019s discounted price — the checkout, not the sticker.' },
      { q: 'Which Marin factor does the funnel walk price at 0.855797, and what does it discount?',
        options: ['the surface finish, for scratches', 'the load type, for torsion', 'the temperature, for heat', 'the reliability promise', 'the size, for our 32 mm bar'],
        answer: 4,
        explain: 'kb = 1.24·32 to the power -0.107 = 0.855797 — the size discount on our witness bar in the 2.79 to 51 mm band. Bigger sections carry more skin and more potential flaw sites, so the shelf drops. The machined surface discount is 0.827878, torsion 0.59, temperature 1 EXACT here, reliability 0.897.' },
      { q: 'Amplitude 300 MPa is asked of our part (Se = 190.656140). What life does the line answer?',
        options: ['forever', '1e3 cycles', '1e6 cycles', '49402.72 cycles', 'the amplitude is impossible'],
        answer: 3,
        explain: '300 MPa sits ABOVE the 190.656140 shelf, so the knee cannot catch it — the Basquin line gives a real, finite life: N = 49402.72 cycles. Forever is only for amplitudes under the shelf, like the 180 MPa witness in Illustration 2.' },
      { q: 'The shop can afford ONE upgrade: polish the skin, or halve the bar to 16 mm. Which lifts the shelf more, by our numbers?',
        options: ['halving to 16 mm', 'polishing the skin', 'both lift it equally', 'neither changes the shelf', 'the load family is the real lever'],
        answer: 2,
        explain: 'Polishing sets ka = 1.0: the shelf climbs from 190.656140 to 230.294973 MPa (a 20.8 percent raise). Halving to 16 mm lifts kb only to about 0.921681 — a smaller raise. The load family is usually fixed by the machine, not a shopping choice; polish is the cheapest endurance in the funnel.' },
    ] },
  ],
}

export default lessonMd301

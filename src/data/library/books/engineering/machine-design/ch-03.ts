import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 3 "Fatigue and the S-N Diagram" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 56 (2026-12-31, the 01:35 IST fire).
 *
 * AUTHORED IN ENG RUN 56: seats 3.1 'The Endurance Limit and Its Modifiers'
 * (md301), 3.2 'Goodman, Soderberg, Gerber' (md302) and 3.3 'Cumulative
 * Damage by Miner's Rule' (md303) — ALL THREE ORCHESTRATOR DIRECT-WRITTEN on
 * the banked specs (spec-md301..303.md) after the swarm wave died empty twice
 * (the degraded-gateway law, tenth cycle; the direct-write fallback behind
 * every seat, the RUN 50-56 precedent) — and BORN ELI5 (amendment 17,
 * 2026-12-28): the docs/project/ELI5_PEDAGOGY.md voice carries every seat
 * (tiny sentences, home-first analogies, name-and-gloss, warm coach), with
 * the formal definition anchors ("X is said to be…" + "In five-year-old
 * words: …" glosses) and the Cengage solution staircase kept, and EVERY pin
 * intact. The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md3.py — 97/97 GREEN, 5 hand-constant slips caught BEFORE
 * any prose, incl. the orchestrator's own Miner spectrum magnitude slip) and
 * the bank-first commit pushed (91849f9d) before any prose (the bank-first
 * law). Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-md-ch3-shigley-ch7 (Shigley's Mechanical Engineering Design — REAL
 * BOOK, ch.7 'Fatigue Failure Resulting from Variable Loading' — the EXACT
 * live 7.1-7.17 section register via the Library of Congress ECIP TOC,
 * fetched live 2026-12-31), eng-md-ch3-marin-web (the six Marin factors +
 * machined 4.51/-0.265 + size 1.24/d^-0.107 + reliability 0.897/0.814
 * corroborated), eng-md-ch3-lines-web (the Haigh arena, Goodman/Soderberg/
 * Gerber geometry), eng-md-ch3-miner-web (Wohler 1860-1870, Basquin 1910,
 * Palmgren 1924, Miner 1945, sum n/N = 1), gate-2026-me-syllabus.
 * THE REGISTERS (ours): M13 the witness steel + the S-N diagram (S_ut 600 /
 * S_y 380 declared; Se' = 0.5·S_ut = 300 EXACT; the 1e3 anchor 540 EXACT;
 * the knee at 1e6; the Basquin slope -0.150714; N = 1e4 at amplitude 381.662
 * EXACT, 1e5 at 269.752 EXACT; amplitude 300 -> N = 49402.72); M14 the Marin
 * census (ka machined 0.827878 / hot-rolled 0.495626 / forged 0.138592 /
 * polished 1.0 EXACT; kb 0.855797 at d 32 mm (band 2.79-51, kb 0.992638 at
 * 8 / 0.921681 at 16 / 0.814164 at 51); kc bending 1 EXACT / axial 0.85 /
 * torsion 0.59 declared; kd 1 EXACT; ke 0.897 at 90% / 0.814 at 99%;
 * Se = 190.656140; funnel 0.635520; the hot-rolled torsion chain
 * 148.687800 -> 127.246573 -> 75.075478 -> 67.342704; polished shelf
 * 230.294973; 99% shelf 173.014602; bar B shelf 114.140175; torsion shelf
 * 112.487123); M15 the fluctuating vocabulary (cycle W: sigma_m 150 EXACT,
 * sigma_a 200 EXACT, R -0.142857, A 1.333333; the zoo R -1/0/+1 and A = 1
 * EXACT zero-to-max) + the three lines priced on W (Goodman 0.769818,
 * Soderberg 0.692643, Gerber 0.904533 — ALL THREE UNSAFE, ordering law
 * n_S < n_G < n_Ger) + the load-line walk (sigma_m* 115.472644, sigma_a*
 * 153.963526, identity n = sigma_m-star / sigma_m) + the honest de-rate x0.6
 * (sigma_m 90 EXACT, sigma_a 120 EXACT; 1.154405/1.283029/1.507556 SAFE;
 * scaling law n/t; the Soderberg-Goodman gap 0.086842; yield line
 * 210 < 380); M16a the notch bill (Kt 3 carried, q 0.9, Kf = 2.8 EXACT;
 * local (252, 336) EXACT; n_local = n_free/Kf EXACT = 0.458225; the local
 * peak 588 > S_y 380 on the first pull); M16b Miner's rule (block lives
 * 1e3/1e4/1e5 EXACT at 540/381.662/269.752; the safe spectrum 0.3 + 0.3 +
 * 0.2 = 0.8 EXACT with reserve 0.2 EXACT; the over-schedule 0.3 + 0.4 +
 * 0.6 = 1.3 EXACT with first passage at 1; the free lunch 180 < Se,
 * 500,000 cycles, 0 EXACT damage; the reserve walk 0.65 EXACT / 0.35 EXACT;
 * history Wohler 1860-1870 / Basquin 1910 / Palmgren 1924 / Miner 1945).
 * Keys seated FREE vs the FRESH LIVE census (1,196 lessons / 844 distinct
 * keys, dumped 2026-12-30T20:13:44.728Z): md301 [4,0,4,3,2], md302
 * [2,4,3,4,1], md303 [4,4,2,0,3] — pairwise >= 3 (5/4/4), disjoint from the
 * live bank, the md ch.1 + ch.2 banks and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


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



// seat 3.3 (md303), ENG RUN 56 — machine-design ch.3, lesson 'Cumulative Damage by Miner\u2019s Rule'.
// Orchestrator direct-write on the banked spec (spec-md303.md) after the swarm wave died empty
// twice (the degraded-gateway law, tenth cycle — the direct-write fallback behind every seat,
// per the RUN 50-56 precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-gloss, warm coach — while
// every formal anchor and every Cengage solution staircase stays (Sol. inline, Now,/So,/Hence,
// ∴ terminal line, no step numbers).
// REGISTER M16a/M16b (the notch bill + the damage jar): block lives read off OUR S-N line —
//   amplitude 540 -> N = 1e3 EXACT (the anchor), 381.662 -> 1e4 EXACT (by construction),
//   269.752 -> 1e5 EXACT (by construction). Miner: damage fraction n_i/N_i, fractions ADD,
//   failure at first passage of sum n_i/N_i = 1 (design criterion). SAFE spectrum:
//   300/1,000 = 0.3 EXACT + 3,000/10,000 = 0.3 EXACT + 20,000/100,000 = 0.2 EXACT -> M = 0.8
//   EXACT, reserve 0.2 EXACT. OVER-schedule: 300 / 4,000 / 60,000 -> 0.3 + 0.4 + 0.6 = 1.3
//   EXACT — quits before the schedule completes. FREE LUNCH: amplitude 180 < Se = 190.656140,
//   500,000 cycles, ZERO damage (the knee law priced). NOTCH BILL: the ch.2 carry Kt = 3,
//   q = 0.9 -> Kf = 1 + q·(Kt - 1) = 2.8 EXACT; the de-rated cycle (90, 120) becomes LOCAL
//   (252, 336) EXACT; Goodman through the notch n = 0.458225; THE LAW: the notch divides the
//   margin by Kf — n_local = n_free/Kf EXACT (1.283029/2.8 = 0.458225); local peak 588 > S_y 380
//   on the first pull. RESERVE WALK: 150 / 2,000 / 30,000 -> 0.15 + 0.2 + 0.3 = 0.65 EXACT,
//   reserve 0.35 EXACT. HISTORY: Wohler 1860-1870 railroad axles (the endurance limit named),
//   Basquin 1910 the log-log law, Palmgren 1924 the linear hypothesis (ball bearings),
//   Miner 1945 the populariser. HONESTY: the linear rule ignores sequence — overload first
//   stretches, underload first shortens.
// The real-book map: Shigley ch.7 — 7.11 Characterizing Fluctuating Stresses, 7.15 Varying,
//   Fluctuating Stresses; Cumulative Fatigue Damage (section TITLES only, no numbers reproduced).
// All numbers ride scripts/pin_check_md3.py (97/97 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdL — palette c762, font f762 (seat 3.3 only)
// ------------------------------------------------------------------
const c762 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f762 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdLSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdLTxt = (x: number, y: number, s: string, size = 13, color = c762.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f762 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdLLine = (x1: number, y1: number, x2: number, y2: number, color = c762.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdLCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c762.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdLDot = (x: number, y: number, color = c762.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdLArrow = (x1: number, y1: number, x2: number, y2: number, color = c762.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdLLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdLHalo = (x: number, y: number, s: string, size = 13, color = c762.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f762 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdLPoly = (pts: [number, number][], color = c762.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdLRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c762.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdLPill = (cx: number, cy: number, s: string, size = 11.5, color = c762.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c762.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f762 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdLBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c762.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f762 + '" font-size="11" fill="' + c762.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdLPlate = (x: number, y: number, w: number, h: number, fill = c762.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c762.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the three blocks read off the line
// ------------------------------------------------------------------
const mdLF1 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'THREE BLOCKS, THREE LIVES — READ OFF 3.1\u2019S LINE', 11.5, c762.ink))
  g.push(mdLPlate(60, 40, 780, 260, '#f1f4f0'))
  g.push(mdLArrow(120, 280, 120, 70, c762.mid, 1.8))
  g.push(mdLArrow(120, 280, 800, 280, c762.mid, 1.8))
  g.push(mdLLine(180, 110, 700, 236, c762.teal, 3))
  g.push(mdLLine(700, 236, 790, 236, c762.teal, 3))
  const blocks: [number, number, string][] = [
    [220, 130, 'block A: 540 -> N = 1e3 EXACT'],
    [420, 186, 'block B: 381.662 -> N = 1e4 EXACT'],
    [560, 216, 'block C: 269.752 -> N = 1e5 EXACT'],
  ]
  blocks.forEach((b) => {
    g.push(mdLDot(b[0], b[1], c762.amber))
    g.push(mdLPill(b[0] + 90, b[1] - 28, b[2], 10, c762.ink))
  })
  g.push(mdLHalo(710, 224, 'the knee', 10.5, c762.tealInk))
  g.push(mdLHalo(214, 82, 'the anchor 540 at 1e3', 10.5, c762.amber, 'start'))
  g.push(mdLTxt(450, 320, 'a life per block — the S-N line is the price list this whole lesson shops from', 11, c762.mid))
  return mdLSvg(900, 334, 'S-N line with three block amplitudes 540, 381.662 and 269.752 mapped to lives 1e3, 1e4 and 1e5', g)
}

// ------------------------------------------------------------------
// body figure F2 — the damage bar stack
// ------------------------------------------------------------------
const mdLF2 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'THE JAR FILLED BLOCK BY BLOCK — 0.3 + 0.3 + 0.2 = 0.8', 11.5, c762.ink))
  g.push(mdLPlate(80, 40, 740, 240, '#f1f4f0'))
  // the jar outline
  g.push(mdLRect(120, 70, 300, 190, 'none', c762.ink, 2.2))
  g.push(mdLLine(120, 90, 420, 90, c762.red, 1.6, '5 4'))
  g.push(mdLHalo(430, 92, 'the full line at M = 1', 10.5, c762.red, 'start'))
  // filled coins: A 0.3 (bottom), B 0.3, C 0.2
  g.push(mdLRect(122, 195, 296, 63, '#cfe3d8', c762.teal, 1.2))
  g.push(mdLHalo(270, 232, 'block C: 0.2 EXACT', 11, c762.tealInk))
  g.push(mdLRect(122, 130, 296, 63, '#b8d6c8', c762.teal, 1.2))
  g.push(mdLHalo(270, 167, 'block B: 0.3 EXACT', 11, c762.tealInk))
  g.push(mdLRect(122, 69, 296, 59, '#9fcab6', c762.teal, 1.2))
  g.push(mdLHalo(270, 104, 'block A: 0.3 EXACT', 11, c762.tealInk))
  // reserve marker
  g.push(mdLArrow(480, 240, 480, 128, c762.amber, 2.2))
  g.push(mdLHalo(492, 128, 'reserve = 0.2 EXACT', 10.5, c762.amber, 'start'))
  g.push(mdLHalo(492, 240, 'the jar at M = 0.8', 10.5, c762.ink, 'start'))
  g.push(mdLTxt(450, 300, 'the fractions simply ADD — one fifth of the life still unspent when the schedule ends', 11, c762.mid))
  return mdLSvg(900, 316, 'the damage jar filled to 0.8 by three blocks with a 0.2 reserve marked', g)
}

// ------------------------------------------------------------------
// body figure F3 — the timeline
// ------------------------------------------------------------------
const mdLF3 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'ONE SCHEDULE, ONE JAR — THE BLOCKS ARRIVE IN ANY ORDER', 11.5, c762.ink))
  g.push(mdLPlate(60, 40, 780, 220, '#f1f4f0'))
  g.push(mdLLine(100, 170, 800, 170, c762.mid, 2))
  const stops: [number, string, string][] = [
    [150, 'A', '300 of 1,000'],
    [350, 'B', '3,000 of 10,000'],
    [560, 'C', '20,000 of 100,000'],
  ]
  stops.forEach((st, i) => {
    g.push(mdLBadge(st[0], 170, st[1]))
    g.push(mdLHalo(st[0], 142, st[2], 10.5, c762.ink))
    g.push(mdLHalo(st[0], 210, '+0.' + (i === 0 ? '3' : i === 1 ? '3' : '2') + ' EXACT', 10.5, c762.tealInk))
  })
  const sums = [0.3, 0.6, 0.8]
  stops.forEach((st, i) => {
    g.push(mdLPill(st[0], 258, 'jar: ' + sums[i].toFixed(1), 10, c762.tealInk))
  })
  g.push(mdLHalo(700, 170, 'schedule ends', 10.5, c762.ink, 'start'))
  g.push(mdLTxt(450, 296, 'the rule never asks the order — A then B then C spends the same as C then A then B (the honest caveat waits below)', 11, c762.mid))
  return mdLSvg(900, 312, 'schedule timeline with three blocks and the running jar sum 0.3, 0.6, 0.8', g)
}

// ------------------------------------------------------------------
// body figure F4 — the over-schedule
// ------------------------------------------------------------------
const mdLF4 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'THE OVER-SCHEDULE — THE JAR CROSSES FULL AT 1.3', 11.5, c762.ink))
  g.push(mdLPlate(80, 40, 740, 240, '#f1f4f0'))
  g.push(mdLRect(120, 70, 300, 190, 'none', c762.ink, 2.2))
  g.push(mdLLine(120, 90, 420, 90, c762.red, 1.6, '5 4'))
  g.push(mdLHalo(430, 92, 'M = 1 — the part quits HERE', 10.5, c762.red, 'start'))
  g.push(mdLRect(122, 140, 296, 63, '#cfe3d8', c762.teal, 1.2))
  g.push(mdLHalo(270, 177, 'block C: 0.6 EXACT', 11, c762.tealInk))
  g.push(mdLRect(122, 80, 296, 58, '#b8d6c8', c762.teal, 1.2))
  g.push(mdLHalo(270, 115, 'block B: 0.4 EXACT', 11, c762.tealInk))
  // overflow above the line
  g.push(mdLRect(122, 52, 296, 36, '#e8b8b8', c762.red, 1.4, 6))
  g.push(mdLHalo(270, 76, 'the last 0.3 never gets spent', 10, c762.red))
  g.push(mdLPoly([[520, 240], [660, 240], [660, 150], [790, 150]], c762.red, 2.2))
  g.push(mdLHalo(660, 130, 'sum 0.3 + 0.4 + 0.6 = 1.3 EXACT', 10.5, c762.red))
  g.push(mdLHalo(660, 180, 'failure predicted MID-SCHEDULE', 10.5, c762.red))
  g.push(mdLTxt(450, 300, 'first passage: the moment the running sum touches 1, the part is done — the remaining counts are wishes', 11, c762.mid))
  return mdLSvg(900, 316, 'the over-schedule jar overflowing past the full line with the sum 1.3 marked', g)
}

// ------------------------------------------------------------------
// body figure F5 — the free lunch
// ------------------------------------------------------------------
const mdLF5 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'THE FREE LUNCH — A BLOCK UNDER THE KNEE SPENDS NOTHING', 11.5, c762.ink))
  g.push(mdLPlate(60, 40, 780, 230, '#f1f4f0'))
  g.push(mdLArrow(120, 250, 120, 66, c762.mid, 1.8))
  g.push(mdLArrow(120, 250, 800, 250, c762.mid, 1.8))
  g.push(mdLLine(180, 110, 700, 226, c762.teal, 3))
  g.push(mdLLine(700, 226, 790, 226, c762.teal, 3))
  g.push(mdLDot(560, 204, c762.amber))
  g.push(mdLPill(620, 176, 'Se = 190.656140', 10, c762.tealInk))
  g.push(mdLDot(300, 238, c762.green, 5))
  g.push(mdLHalo(300, 222, 'block D: 180 MPa', 10.5, c762.green))
  g.push(mdLPoly([[300, 238], [300, 250], [560, 250]], c762.green, 1.8, 'none', '4 4'))
  g.push(mdLHalo(430, 264, '500,000 cycles -> damage 0 EXACT', 11, c762.green))
  g.push(mdLTxt(450, 300, 'the shelf catches everything under it — the only free mercy the S-N line gives, and 3.1\u2019s knee law priced it', 11, c762.mid))
  return mdLSvg(900, 316, 'the S-N line with the below-shelf block at 180 MPa contributing zero damage', g)
}

// ------------------------------------------------------------------
// body figure F6 — the notch bill
// ------------------------------------------------------------------
const mdLF6 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'THE NOTCH\u2019S BILL — THE SAME CYCLE, PRICED WITH AND WITHOUT THE HOLE', 11.5, c762.ink))
  const rows: [string, string, string][] = [
    ['smooth bar', '(sigma_m 90, sigma_a 120)', 'n = 1.283029 SAFE'],
    ['through the hole', '(sigma_m 252, sigma_a 336)', 'n = 0.458225 UNSAFE'],
  ]
  rows.forEach((r, i) => {
    const y = 60 + i * 78
    g.push(mdLPlate(80, y, 740, 62, i === 0 ? '#f1f4f0' : '#f6e8e8'))
    g.push(mdLHalo(110, y + 38, r[0], 11.5, i === 0 ? c762.tealInk : c762.red, 'start'))
    g.push(mdLHalo(300, y + 38, r[1], 11, c762.ink, 'start'))
    g.push(mdLHalo(600, y + 38, r[2], 11.5, i === 0 ? c762.green : c762.red, 'start'))
  })
  g.push(mdLArrow(450, 138, 450, 142, c762.red, 2))
  g.push(mdLPill(450, 224, 'Kf = 1 + q·(Kt - 1) = 1 + 0.9·2 = 2.8 EXACT — and n_local = n_free/Kf', 11.5, c762.red))
  g.push(mdLTxt(450, 252, 'the notch divides the margin by Kf — 1.283029/2.8 = 0.458225 EXACT — and the local peak 588 > S_y 380 on the FIRST pull', 11, c762.mid))
  return mdLSvg(900, 268, 'two-row table comparing the smooth bar margin 1.283029 with the notched margin 0.458225', g)
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdLS1 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'SOLUTION WALK — THE MINER SUM, BLOCK BY BLOCK', 11.5, c762.ink))
  g.push(mdLPlate(60, 40, 780, 220, '#f1f4f0'))
  const steps: string[] = [
    'block A: n 300 of N 1,000 (amplitude 540) -> 300/1,000 = 0.3 EXACT',
    'block B: n 3,000 of N 10,000 (amplitude 381.662) -> 3,000/10,000 = 0.3 EXACT',
    'block C: n 20,000 of N 100,000 (amplitude 269.752) -> 20,000/100,000 = 0.2 EXACT',
    'M = 0.3 + 0.3 + 0.2 = 0.8 EXACT',
    'reserve = 1 - 0.8 = 0.2 EXACT — the schedule survives with a fifth of the life left',
  ]
  steps.forEach((st, i) => {
    const y = 80 + i * 36
    g.push(mdLBadge(110, y, String(i + 1)))
    g.push(mdLHalo(136, y + 5, st, 11, i >= 3 ? (i === 4 ? c762.green : c762.tealInk) : c762.ink, 'start'))
  })
  g.push(mdLTxt(450, 288, 'each fraction is a receipt — the jar sums the receipts, nothing more', 11, c762.mid))
  return mdLSvg(900, 304, 'five step Miner sum walk from block fractions to M = 0.8 and the 0.2 reserve', g)
}

const mdLS2 = (): string => {
  const g: string[] = []
  g.push(mdLTxt(450, 22, 'SOLUTION WALK — THE RESERVE WALK AT HALF THE COUNTS', 11.5, c762.ink))
  g.push(mdLPlate(60, 40, 780, 210, '#f1f4f0'))
  const steps: string[] = [
    'block A at half the over-schedule count: 150 of 1,000 -> 0.15 EXACT',
    'block B at half: 2,000 of 10,000 -> 0.2 EXACT',
    'block C at half: 30,000 of 100,000 -> 0.3 EXACT',
    'M = 0.15 + 0.2 + 0.3 = 0.65 EXACT — reserve 0.35 EXACT',
    'the same arithmetic that priced the failure now buys the margin',
  ]
  steps.forEach((st, i) => {
    const y = 80 + i * 36
    g.push(mdLBadge(110, y, String(i + 1)))
    g.push(mdLHalo(136, y + 5, st, 11, i >= 3 ? c762.green : c762.ink, 'start'))
  })
  g.push(mdLTxt(450, 278, 'reserve 0.35 — room for the sequence effects, the rougher batch, the hot week', 11, c762.mid))
  return mdLSvg(900, 294, 'the reserve walk halving the schedule counts to reach M = 0.65 with a 0.35 reserve', g)
}

export const lessonMd303: Lesson = {
  id: 'md-miners-rule-cumulative',
  number: '3.3',
  title: 'Cumulative Damage by Miner\u2019s Rule',
  concepts: ['variable amplitude', 'load spectrum', 'damage fraction', 'Miner\u2019s rule', 'Palmgren-Miner', 'linear damage', 'first passage', 'sequence effects'],
  objectives: [
    'Say why real machines need this lesson: no truck meets one pothole forever — loads arrive as SPECTRA of blocks, and a life read for one amplitude does not answer a life for many.',
    'Read each block\u2019s life off 3.1\u2019s line: amplitude 540 means N = 1e3 EXACT, amplitude 381.662 means N = 1e4 EXACT, amplitude 269.752 means N = 1e5 EXACT.',
    'Price the damage fraction n_i/N_i for every block and add the fractions linearly — Miner\u2019s rule — declaring failure at the FIRST passage of the sum through 1.',
    'Walk the safe spectrum: 300 of 1,000 + 3,000 of 10,000 + 20,000 of 100,000 gives M = 0.8 EXACT with a 0.2 EXACT reserve; and the over-schedule 300/4,000/60,000 gives 1.3 EXACT — quit mid-schedule.',
    'Claim the free lunch precisely: a block at amplitude 180 < Se = 190.656140 runs 500,000 cycles and adds ZERO damage — the knee law, spent.',
    'Price the notch\u2019s bill and the reserve: Kf = 2.8 EXACT divides the margin (1.283029 -> 0.458225 EXACT), and scheduling at half the over-counts buys M = 0.65 with a 0.35 reserve.',
  ],
  prerequisites: ['md-goodman-soderberg-gerber'],
  sources: ['eng-md-ch3-shigley-ch7', 'eng-md-ch3-miner-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the jar ==================== */
    { kind: 'heading', text: 'The piggy bank of life' },
    { kind: 'para', text: 'Here is the honest secret about fatigue that the first two lessons only whispered: the S-N line answers a question nobody actually asks. It prices ONE amplitude, repeated forever. But no truck meets one pothole size forever. No wind blows one gust size. No press stamps one sheet thickness. Real machines live on a MENU of loads — gentle days, hard days, brutal days — and the part must survive the whole menu, in whatever order it arrives. A life read at one amplitude cannot answer that. A new idea is needed, and it is the simplest idea in the chapter: a jar.' },
    { kind: 'para', text: 'Keep the picture honest about SIZE, too, because the jar’s coins are not equal. One cycle at the anchor amplitude spends roughly a thousandth of that block’s whole life — but the same single cycle at a much gentler amplitude might spend less than a millionth, or nothing at all if it sits under the knee. The jar’s currency is FRACTIONS OF LIFE, not cycles, and that is precisely what makes it fair: a thousand brutal swings and a million gentle ones can spend the same money. Whenever a service report says \"only a few heavy events,\" the jar’s question is immediate: heavy against WHICH life? The fraction, not the count, is the coin — and a coin, once dropped in, never comes back, whatever the waveform looked like that day.' },
    { kind: 'para', text: 'Think of the part\u2019s life as a piggy bank — full when it is new, and every hard day of work drops some coins in. A brutal day at the biggest load drops many coins at once. A gentle day drops a few. A middling day splits the difference. A day below the endurance limit — the knee\u2019s mercy from 3.1 — drops none at all. The part quits on the day the jar is FULL. That picture, taken seriously and written in fractions, is the whole lesson. It is called Miner\u2019s rule, and it has been pricing real machines for a century with nothing more than division and addition.' },
    { kind: 'callout', tone: 'definition', title: 'Miner\u2019s rule (the Palmgren-Miner linear damage hypothesis)', text: 'For a load spectrum of k constant-amplitude blocks where block i applies n_i cycles at an amplitude whose full life alone would be N_i, the damage fraction is n_i/N_i, the fractions ADD linearly, and failure is declared when the sum first reaches 1: M = sum(n_i/N_i) = 1. In five-year-old words: every hard day drops coins in the life-jar; when the jar is full, the holiday is over — no matter which days dropped which coins, and no matter how different the days looked.' },
    { kind: 'para', text: 'Before the arithmetic, make the jar physical once, because every number below will feel like coins after that. Picture two identical brackets, same steel, same shelf Se = 190.656140 MPa. Bracket one carries a gentle swing every day for a year, then one brutal week of overload. Bracket two carries the same brutal week FIRST, then the gentle year. Same totals, same fractions, same Miner sum. Does the jar treat them the same? The rule says yes — receipts are receipts. The metal, quietly, may say no: the early brutal week left the skin hardened and kinder, and bracket two may outlive the bookkeeping. Hold that thought; the honesty section below pays it in full. The jar is the first approximation to a truth the metal keeps in its own diary.' },
    { kind: 'para', text: 'The jar also earns its keep in the other direction: it tells you what a machine’s life is SPENDING ON, which no single-amplitude read ever could. Split the safe spectrum’s 0.8 by block and the budget reads plainly — 0.3 to the brutal anchor block, 0.3 to the mid block, 0.2 to the light block — and the biggest line item names the biggest lever. Want more life? The largest fraction is the first target: shave ITS cycles or drop ITS amplitude, and the jar empties fastest. That is budget thinking applied to steel, and it is the reason service engineers speak Miner fluently.' },
    { kind: 'para', text: 'The history rides on four names, and each deserves its one line. Wöhler, 1860 to 1870, counted railroad axles and gave us the S-N line and the endurance limit itself. Basquin, 1910, straightened Wöhler\u2019s dots into the log-log law the line obeys. Palmgren, 1924, invented the jar for BALL BEARINGS — the first linear damage hypothesis. And Miner, 1945, wrote it in the language of aircraft and made it the profession\u2019s tool. One idea, a century of polishing, and you are about to use it in ten minutes.' },

    /* ==================== section 2: blocks and lives ==================== */
    { kind: 'heading', text: 'Blocks, and their lives off the line' },
    { kind: 'para', text: 'A load spectrum is a list of BLOCKS: for some stretch of the machine\u2019s life, the load swings at one amplitude for a counted number of cycles; then the story changes and another amplitude runs. The S-N line from 3.1 prices each block as if it were alone — and that is exactly the right first move, because each block\u2019s FULL life N_i is what the fraction needs. Our witness spectrum uses three blocks, each with its life read straight off our Basquin line: block A at amplitude 540 MPa (the anchor) has N = 1e3 EXACT; block B at amplitude 381.662 MPa has N = 1e4 EXACT; block C at amplitude 269.752 MPa has N = 1e5 EXACT. The line is a price list; the blocks shop from it.' },
    { kind: 'figure', caption: 'The price list: three block amplitudes read off 3.1\u2019s line — 540 buys 1e3 cycles, 381.662 buys 1e4, 269.752 buys 1e5', svg: mdLF1() },
    { kind: 'para', text: 'Where do spectra COME from? From logs, mostly. A truck fleet\u2019s telemetry sorts a year of driving into load bands and counts the crossings of each; a wind turbine\u2019s sensors count the gust bands; a stamping press knows its sheet gauge mix from the production plan. The engineer’s job is to turn that log into blocks — band, amplitude, count — and the band edges are chosen where the S-N line’s prices change meaningfully (this book uses decades; real practice uses whatever bands the data supports). The blocks are a compression of a messy life into countable receipts. Like every compression, it loses detail; like every good ledger, it keeps the totals honest.' },
    { kind: 'para', text: 'Watch the line\u2019s prices breathe: one decade of amplitude below the anchor buys two more decades of life (540 -> 381.662 is a modest cut; 1e3 -> 1e4 is a ten-fold raise). That steepness is the Basquin slope at work, and it is the reason spectra are so dangerous: a FEW brutal blocks can spend what THOUSANDS of gentle ones cannot afford. The jar does not care how long each block took in wall-clock time — only how many cycles it ran against how many it could have survived.' },

    /* ==================== section 3: the rule priced ==================== */
    { kind: 'heading', text: 'The safe spectrum, priced' },
    { kind: 'para', text: 'Now fill the jar. Our schedule: block A runs 300 cycles (of the 1,000 it could have survived alone), block B runs 3,000 (of 10,000), block C runs 20,000 (of 100,000). Each block\u2019s damage fraction is simply the share of its own life it spent: 300/1,000, 3,000/10,000, 20,000/100,000. The rule says ADD the shares — nothing cleverer. Then read the jar: if the sum is under 1, the part finishes the schedule with its jar unfilled; the leftover is the RESERVE, the margin for the day the road gets worse.' },
    { kind: 'example', title: 'Illustration 1 — the safe schedule', steps: [
      'Sol. Block A: 300 of 1,000 -> damage 0.3 EXACT (amplitude 540, the anchor).',
      'Now, block B: 3,000 of 10,000 -> damage 0.3 EXACT (amplitude 381.662, life 1e4 by construction).',
      'So, block C: 20,000 of 100,000 -> damage 0.2 EXACT (amplitude 269.752, life 1e5 by construction).',
      'Hence the Miner sum: M = 0.3 + 0.3 + 0.2 = 0.8 EXACT — under 1, so the part completes the schedule.',
      '∴ M = 0.8 EXACT and the reserve = 1 - 0.8 = 0.2 EXACT — a fifth of the life still unspent when the work is done.',
    ], answer: 'The safe spectrum spends 0.8 EXACT of the jar (0.3 + 0.3 + 0.2) and banks a 0.2 EXACT reserve — the schedule survives.' },
    { kind: 'figure', caption: 'The jar at 0.8: three block layers banked, the full line untouched, the 0.2 reserve marked', svg: mdLF2() },
    { kind: 'figure', caption: 'The schedule timeline: blocks arriving in order, the running jar sum 0.3 -> 0.6 -> 0.8 — the rule never asks the order', svg: mdLF3() },
    { kind: 'para', text: 'The arithmetic is small enough to hold in your head, which is itself a design feature. Three divisions, two additions, one comparison with 1 — that is the entire audit. No matrix, no software license, no excuse. When a reviewer asks \"what did this part spend?\" the answer is three receipts and a sum, each receipt traceable to a line read and a cycle count from a log. This transparency is why the rule survived a century: it can be CHECKED by anyone with the schedule and the S-N line, and the checking catches the errors that matter — a wrong life, a missed block, a shelf read off the specimen instead of the funnel.' },
    { kind: 'para', text: 'Notice what the rule did NOT ask, because it is the quiet strength of linear damage: the ORDER never entered the arithmetic. Blocks in the schedule A-B-C spend exactly what C-A-B spends; the jar only counts receipts. For a first tool that is a mercy — you can price a machine\u2019s life from a service log without replaying every day in sequence. It is also (the honesty section below) the rule\u2019s one big lie, and the reserve exists partly to pay for it. But as a first booking, order-blind addition is honest bookkeeping: fast, auditable, and hard to fool.' },

    /* ==================== section 4: the over-schedule ==================== */
    { kind: 'heading', text: 'The over-schedule, and the crossing' },
    { kind: 'para', text: 'Now the hard day. Same blocks, same lives — but the counts grow: block A runs 300 again, block B runs 4,000, block C runs 60,000. The fractions: 0.3, 0.4, 0.6. The sum: 1.3 EXACT — past the full line. And the reading of an over-full jar is sharper than it looks: the part does not finish the schedule and limp home. It QUITS at the moment the running sum first touches 1 — mid-schedule, wherever that lands. First passage, the rule calls it: the last coin that fits is the part\u2019s last coin.' },
    { kind: 'example', title: 'Illustration 2 — the crossing', steps: [
      'Sol. The over-schedule: 300 of 1,000 -> 0.3; 4,000 of 10,000 -> 0.4; 60,000 of 100,000 -> 0.6.',
      'Now, the running sum crosses 1 during block C: after 0.3 + 0.4 = 0.7, the sixth decade\u2019s work fills the jar at 1.0 — five-sixths of the way through block C\u2019s 60,000 cycles.',
      'So, the failure is predicted MID-SCHEDULE: the last 0.3 of planned work never gets spent.',
      'Hence the verdict: M = 1.3 EXACT > 1 — the schedule is not a life story but a death notice; redesign or de-rate.',
      '∴ The sum 1.3 EXACT with first passage at 1.0 — the arithmetic says the part quits before the work is done.',
    ], answer: 'The over-schedule sums to 1.3 EXACT; the jar fills during block C (five-sixths of its 60,000 cycles) — failure mid-schedule, by first passage.' },
    { kind: 'figure', caption: 'The over-schedule jar: the last layer overflows the full line — the sum 1.3 with first passage marked at 1.0', svg: mdLF4() },
    { kind: 'para', text: 'A designer’s question at this point is always the same one: how far under 1 must I land? The rule itself is silent — it declares failure AT 1 and says nothing about comfort. The comfort is the RESERVE, and its size is a judgment the profession keeps honest by remembering what it insures: the rule’s sequence blindness, the scatter in every S-N read (identical bars, different lives), the batch that came in rougher, the year the roads were worse. Our walks bank 0.2 and 0.35 — cushions, not luxuries. A part shipped at M = 0.99 has spent its whole cushion on arithmetic and has nothing left for reality.' },
    { kind: 'para', text: 'The crossing beat is worth a slow read, because it is the rule\u2019s real voice. A Miner sum of 1.3 does not mean \\"a little over\\" — it means a whole planned era of service never happens. Fleet planners read it as a maintenance window: the part is replaced BEFORE the crossing, on schedule, at the shop\u2019s convenience — which is the entire difference between maintenance and scrapyard archaeology. The jar, honestly kept, is a calendar.' },

    /* ==================== section 5: the free lunch ==================== */
    { kind: 'heading', text: 'The free lunch below the knee' },
    { kind: 'para', text: 'Now the mercy that makes spectra survivable. Add a fourth block to the schedule: amplitude 180 MPa, running 500,000 cycles — by cycle count the biggest block of all. What does it spend? NOTHING. 180 < 190.656140: the amplitude sits under our part\u2019s endurance limit, below the knee, and 3.1\u2019s law says the part never fails at such swings — the damage fraction is 0.5 million over INFINITY, which is zero EXACT. The jar does not hear those cycles at all. Everyday driving, gentle vibration, the machine idling: all of it free, PROVIDED it stays under the shelf.' },
    { kind: 'figure', caption: 'The free lunch: block D at 180 MPa runs 500,000 cycles under the shelf and adds damage 0 EXACT', svg: mdLF5() },
    { kind: 'para', text: 'The free lunch also explains a fleet mystery worth naming: why some machines age in bursts. A part whose everyday spectrum sits mostly under its shelf accumulates damage only in its rare brutal weeks — the jar fills in LUMPS, with long silences between. Its life is governed by the few blocks that bite, not the many that murmur. Maintenance schedules read this straight from the jar: the inspection calendar belongs to the biting blocks, and the murmuring years between need nothing but a shelf worth defending. Cheap to run, sharp to fail — the free lunch has a personality, and now you can predict it.' },
    { kind: 'para', text: 'The free lunch is also the honest boundary of the free lunch. The moment corrosion pits the skin, or a notch sharpens, or the steel changes, the knee itself moves — and yesterday\u2019s free cycles start billing. This is why 3.1 insisted the shelf is EARNED (finish, size, load, odds): the whole jar economy runs on that one number staying true. Keep the everyday amplitude under a defended Se, and the spectrum\u2019s bulk is free. Let the shelf erode, and the same spectrum re-prices overnight.' },

    /* ==================== section 6: the notch's bill ==================== */
    { kind: 'heading', text: 'The notch\u2019s bill — the carry priced' },
    { kind: 'para', text: 'One bill has been waiting since chapter 2, and it lands here because fatigue is where notches do their real damage. Chapter 2 taught the vocabulary: our hole carries Kt = 3, the steel feels notches with sensitivity q = 0.9, so the fatigue notch factor Kf = 1 + q·(Kt - 1) = 2.8 EXACT. Now apply it where it bites: take 3.2\u2019s DE-RATED cycle — the safe one, (sigma_m 90, sigma_a 120) with n = 1.283029 on every fence — and let it pass the hole. The LOCAL stresses: 2.8·90 = 252 EXACT and 2.8·120 = 336 EXACT. Price the local point on Goodman: 1/n = 336/190.656140 + 252/600, which reads n = 0.458225 — outside the fence by half.' },
    { kind: 'example', title: 'Illustration 3 — the division', steps: [
      'Sol. The smooth de-rated cycle prices n_free = 1.283029 (SAFE on Goodman, from 3.2).',
      'Now, the hole: Kf = 1 + 0.9·(3 - 1) = 2.8 EXACT — both stresses multiply.',
      'So, the local point is (252, 336) EXACT, and 1/n scales by the same 2.8: n_local = n_free/Kf.',
      'Hence 1.283029/2.8 = 0.458225 EXACT — the notch divides the margin by Kf, no approximation needed.',
      '∴ n_local = 0.458225 — the hole eats the whole margin; and the local peak 2.8·210 = 588 passes S_y = 380 on the FIRST pull.',
    ], answer: 'The notch divides the margin by Kf: 1.283029/2.8 = 0.458225 EXACT — the de-rated cycle is UNSAFE through the hole, and locally yields on the first pull.' },
    { kind: 'figure', caption: 'The two-row bill: the smooth bar safe at 1.283029, the holed bar unsafe at 0.458225 — the margin divided by Kf exactly', svg: mdLF6() },
    { kind: 'para', text: 'And the notch’s bill lands twice — once on the fences, once on the jar. On the fences, we just walked it: the margin divides by 2.8 EXACT. On the jar, the same hole re-prices every block: each block’s LOCAL amplitude is 2.8 times the nominal, so each block shops from a higher line and dies sooner — the safe spectrum’s fractions grow block by block. The design order that respects both bills: choose the notch strategy FIRST (radius, removal, size), THEN run the jar on the part as it will actually be built. A Miner sum computed on the smooth bar while the drawing carries a hole is a receipt for a part that was never made.' },
    { kind: 'para', text: 'The law is worth its own sentence, because it is the cleanest result in the chapter: THE NOTCH DIVIDES THE MARGIN BY KF. Not approximately, not for this hole only — for any whole-cycle scaling along a load line, the local factor is the smooth factor over Kf, exactly. And the responses are the chapter-2 responses grown up: a BIGGER FILLET RADIUS drops q and softens Kf; removing the notch removes the bill; upsizing the section lowers the nominal stresses that get multiplied. What fatigue adds to chapter 2\u2019s ductile-static mercy is the fine print: ductile steel may shed a LOCAL overload once — but it cannot shed a growing crack, and the notch is where the crack rents its room.' },

    /* ==================== section 7: honesty and the reserve ==================== */
    { kind: 'heading', text: 'The rule\u2019s honest limits, and the reserve' },
    { kind: 'para', text: 'Every tool this book ships comes with its limits written on the handle, and Miner\u2019s is no exception: the linear rule IGNORES SEQUENCE. Real metal does not — an early OVERLOAD block leaves the skin work-hardened and friendly, and the blocks after it spend LESS than the rule books (tests show lives stretching past the linear sum); an early UNDERLOAD does the reverse, and later blocks cost more. Mean-stress interactions, load-level memory, small-cycle nursing — the jar is blind to all of them. That is why no competent designer ships a part at M = 0.99: the reserve exists precisely because the rule\u2019s blindness needs a cushion. Miner is the honest FIRST approximation — the frame that all the corrections hang on.' },
    { kind: 'example', title: 'Illustration 4 — the reserve walk', steps: [
      'Sol. Take the over-schedule\u2019s counts and halve them: 150, 2,000, 30,000 against the same lives 1e3, 1e4, 1e5.',
      'Now, the fractions: 150/1,000 = 0.15 EXACT; 2,000/10,000 = 0.2 EXACT; 30,000/100,000 = 0.3 EXACT.',
      'So, M = 0.15 + 0.2 + 0.3 = 0.65 EXACT — the same arithmetic that priced the failure now prices the margin.',
      'Hence the reserve = 1 - 0.65 = 0.35 EXACT — room for the sequence effects, the rougher batch, the hot week, the corrosion year.',
      '∴ M = 0.65 EXACT with a 0.35 EXACT reserve — a schedule a designer can actually sign.',
    ], answer: 'Half the over-schedule counts give M = 0.65 EXACT and a 0.35 EXACT reserve — the cushion that pays for the rule\u2019s blindness.' },
    { kind: 'para', text: 'A last word on where this leads, and what this seat owes the next chapter. The jar, the fences and the funnel are the general laws; chapter 4 begins the ELEMENTS — joints, shafts, keys — where those laws meet parts with threads, keyways and shoulders, every one of them a notch farm. The carry list is explicit: the funnel (Se = 190.656140 for our bar), the fences and their walks (the de-rate’s 1.283029), the jar with its reserves (0.8/0.2 and 0.65/0.35), and the notch’s exact division by Kf. Every element lesson will price some or all of those four receipts — which is why this chapter closes with them named, not merely learned.' },
    { kind: 'para', text: 'A last word on where this leads. The jar you just learned is the simplest member of a family the profession keeps for variable loads — the linear rule first, then corrections for sequence memory, then spectrum-specific curves when the data earns them. Every member keeps the same skeleton: lives off a line, fractions of lives, a sum against 1. Learn the skeleton HERE, on three blocks and exact fractions, and the industrial versions — wind-farm load files, aircraft flight-by-flight counts, bridge weigh-in-motion streams — arrive as the same bookkeeping with longer ledgers. The jar scales; the honesty scales with it.' },
    { kind: 'para', text: 'And with that, the chapter\u2019s three lessons click together like the machine they always were. Lesson 3.1 priced the promise: the specimen\u2019s 300 MPa discounted through the funnel to OUR part\u2019s shelf, Se = 190.656140 MPa. Lesson 3.2 drew the fences on the mean-swing arena and walked cycle W from outside every fence to safe inside all three. And this lesson filled the jar: blocks shopping lives off the line, fractions adding to 0.8 or 1.3, the knee granting the free lunch, the notch taking its exact division, the reserve buying honesty. One steel, one part, one arithmetic — promise, fence, jar. Read the three lessons in that order and the whole chapter compresses to a single honest sentence: discount the promise, fence the state, count the coins. The next chapter puts real machine elements in the frame — joints, shafts, keys, all of them notch farms — and starts sizing them for the whole story at once.' },
    { kind: 'para', text: 'Two worked habits finish the seat. First, the mixed check: when a spectrum mixes finite blocks and free blocks, price them in ONE jar — the free ones contribute 0 EXACT, the finite ones their fractions — and never run two jars side by side, because the reserve protects the WHOLE schedule or nothing. Second, the carry check: whenever the drawing carries a notch, walk the notch bill BEFORE the jar, so every block’s life is read at its LOCAL amplitude from the start. Designers who run the jar first and the notch second discover that their beautiful reserve was already spent somewhere they never priced.' },
    { kind: 'para', text: 'And the three classic mistakes, named so you can hear them arriving. Mistake one: reading the block’s life N_i from the SPECIMEN line instead of the funnel — that ships every fraction one notch optimistic, and the jar fills invisibly fast. Mistake two: forgetting the knee and pricing the free blocks by some finite N — it overcharges the jar, which sounds safe but misprices the schedule until the calendar makes no sense. Mistake three: pricing the jar on the smooth bar while the drawing carries the hole — the notch’s exact division then lands on a schedule that was never real. Every mistake is caught by the ritual: lives off OUR line, the knee claimed in writing, the notch walked first — and the reserve, always the reserve, left unspent for the day reality diverges from the ledger.' },
    { kind: 'para', text: 'Before the exercises, the ritual — the four moves that answer any spectrum question. One: lives — read N_i for every block off the S-N line. Two: fractions — n_i/N_i for every block, receipts in hand. Three: the sum — add, and read the jar against 1; watch for the crossing if the sum exceeds it. Four: the cushions — the knee (which blocks were free?), the notch (whose margin gets divided by Kf?), the reserve (what did the rule\u2019s blindness cost?). Four moves, every time. The jar is patient; the arithmetic is short; the design is honest.' },

    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 3.3', sets: [
      { level: 'L1', questions: [
        { q: 'State Miner\u2019s rule in one sentence, with the failure criterion.',
          solution: [
            'Sol. Each block spends a damage fraction: n_i/N_i, its cycles over its full life alone.',
            'Now, the fractions add linearly: M = sum of the fractions.',
            'So, failure is declared when M first reaches 1 — the first-passage criterion.',
            'Hence the design habit: ship parts with M safely under 1, the reserve as the cushion.',
            '∴ sum(n_i/N_i) = 1 at failure — the jar fills, the holiday ends.',
          ], answer: 'Miner\u2019s rule: damage fractions n_i/N_i add linearly, and failure is declared at the first passage of the sum through 1.' },
        { q: 'Read the full lives for our three blocks: amplitudes 540, 381.662 and 269.752 MPa.',
          solution: [
            'Sol. The blocks shop from 3.1\u2019s Basquin line.',
            'Now, 540 MPa is the anchor: N = 1e3 EXACT.',
            'So, 381.662 MPa reads N = 1e4 EXACT, and 269.752 MPa reads N = 1e5 EXACT (both on the line by construction).',
            'Hence each block\u2019s denominator is a line read, not a guess.',
            '∴ 1e3, 1e4, 1e5 EXACT — the price list of the jar.',
          ], answer: 'N = 1e3, 1e4 and 1e5 EXACT for amplitudes 540, 381.662 and 269.752 — lives read off our line.' },
        { q: 'A block runs 500 of its 1,000-cycle life. What does it spend, and what is left of it?',
          solution: [
            'Sol. The fraction: n/N = 500/1,000.',
            'Now, 500/1,000 = 0.5 EXACT — half the block\u2019s own life.',
            'So, the jar receives 0.5.',
            'Hence half of that block\u2019s private life is spent; the block itself could run 500 more cycles alone.',
            '∴ 0.5 EXACT spent — a receipt, like every other.',
          ], answer: 'The block spends 500/1,000 = 0.5 EXACT of its own life into the jar.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price our safe spectrum: 300 of 1,000, 3,000 of 10,000, 20,000 of 100,000.',
          figures: [{ caption: 'the receipt drawn: block fractions, the sum, the reserve — the whole chapter ships', svg: mdLS1() }],
          solution: [
            'Sol. The fractions: 300/1,000 = 0.3 EXACT; 3,000/10,000 = 0.3 EXACT; 20,000/100,000 = 0.2 EXACT.',
            'Now, the Miner sum: M = 0.3 + 0.3 + 0.2.',
            'So, M = 0.8 EXACT — under 1, the part completes the schedule.',
            'Hence the reserve: 1 - 0.8 = 0.2 EXACT — a fifth of the life banked.',
            '∴ M = 0.8 EXACT, reserve 0.2 EXACT — the schedule survives.',
          ], answer: 'M = 0.3 + 0.3 + 0.2 = 0.8 EXACT with a 0.2 EXACT reserve — the safe spectrum completes with margin.' },
        { q: 'Price the over-schedule: 300, 4,000 and 60,000 of the same lives. When does the part quit?',
          solution: [
            'Sol. The fractions: 0.3 EXACT, 0.4 EXACT, 0.6 EXACT.',
            'Now, the running sum: 0.3, then 0.7, then 1.3 EXACT.',
            'So, the jar fills during block C — at five-sixths of its 60,000 cycles (0.7 + 0.3 = 1.0).',
            'Hence failure is predicted MID-SCHEDULE by first passage; the last 0.3 of planned work never happens.',
            '∴ The sum 1.3 EXACT with the crossing inside block C — a death notice, not a life story.',
          ], answer: 'M = 1.3 EXACT; first passage at 1.0 lands five-sixths through block C — the part quits before the schedule completes.' },
        { q: 'What does a 500,000-cycle block at amplitude 180 MPa spend, and why?',
          solution: [
            'Sol. The shelf: Se = 190.656140 MPa (3.1\u2019s funnel answer).',
            'Now, 180 < 190.656140 — the block lives UNDER the knee.',
            'So, its damage fraction is 500,000 over INFINITY = 0 EXACT — the S-N line never lands for it.',
            'Hence the jar receives nothing: the free lunch, spent honestly.',
            '∴ 0 EXACT damage — below the shelf, cycles are free.',
          ], answer: 'Zero EXACT — 180 MPa is below Se = 190.656140, so 500,000 cycles spend nothing (the knee law).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the notch\u2019s bill on the de-rated cycle: Kt = 3, q = 0.9, smooth n = 1.283029.',
          solution: [
            'Sol. The notch factor: Kf = 1 + q·(Kt - 1) = 1 + 0.9·2 = 2.8 EXACT.',
            'Now, the local stresses: 2.8·90 = 252 EXACT and 2.8·120 = 336 EXACT.',
            'So, 1/n scales by the same 2.8 — the local factor is the smooth factor over Kf.',
            'Hence n_local = 1.283029/2.8 = 0.458225 EXACT — outside every fence.',
            '∴ 0.458225 — the hole eats the whole margin, and the local peak 588 > 380 yields on the first pull.',
          ], answer: 'Kf = 2.8 EXACT divides the margin: n_local = 1.283029/2.8 = 0.458225 EXACT — the de-rated cycle is UNSAFE through the hole.' },
        { q: 'Name the three responses to a notch that eats its margin, and say which one 3.1\u2019s funnel already armed.',
          solution: [
            'Sol. Response one: a BIGGER FILLET RADIUS — q drops as radius grows, so Kf softens.',
            'Now, response two: REMOVE the notch — no hole, no bill (the only response with a 100 percent refund).',
            'So, response three: UPSIZE the section — lower nominal stresses for the notch to multiply.',
            'Hence 3.1\u2019s funnel armed the third: a bigger bar lowers the swing — but kb drops too, so the funnel must be re-walked.',
            '∴ Radius, removal, size — and the size lever must re-pay its own kb discount.',
          ], answer: 'Bigger radius (q drops), remove the notch, upsize the section — with the caveat that upsizing re-opens 3.1\u2019s size discount.' },
        { q: 'Walk the reserve schedule: 150, 2,000 and 30,000 cycles against the same three lives.',
          figures: [{ caption: 'the reserve drawn: the same blocks at half the counts fill the jar to 0.65', svg: mdLS2() }],
          solution: [
            'Sol. The fractions: 150/1,000 = 0.15 EXACT; 2,000/10,000 = 0.2 EXACT; 30,000/100,000 = 0.3 EXACT.',
            'Now, M = 0.15 + 0.2 + 0.3 = 0.65 EXACT.',
            'So, the reserve: 1 - 0.65 = 0.35 EXACT.',
            'Hence the schedule is signable — the cushion pays for sequence effects, batch scatter and the corrosion years.',
            '∴ M = 0.65 EXACT, reserve 0.35 EXACT — the same arithmetic, now buying margin instead of pricing failure.',
          ], answer: 'M = 0.65 EXACT with a 0.35 EXACT reserve — the half-counts schedule a designer can sign.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A spectrum runs 600 of 1e3 (block A) and 8,000 of 1e4 (block B). Price the jar and read the verdict.',
          solution: [
            'Sol. The fractions: 600/1,000 = 0.6 EXACT; 8,000/10,000 = 0.8 EXACT.',
            'Now, the running sum hits 1.0 at the END of block A plus half of block B (0.6 + 0.4).',
            'So, first passage lands 4,000 cycles into block B — the part quits there.',
            'Hence the total sum 1.4 EXACT is the schedule\u2019s cost, not the part\u2019s achievement: it dies at 1.0.',
            '∴ M = 1.4 EXACT, first passage at 1.0 — 4,000 cycles into block B.',
          ], answer: 'The sum is 1.4 EXACT; the crossing lands 4,000 cycles into block B (at 0.6 + 0.4 = 1.0) — failure mid-block-B.' },
        { q: 'Two spectra spend the same M. Why can their real lives differ? (Name the rule\u2019s blindness and its cushion.)',
          solution: [
            'Sol. The rule is order-blind: A-B-C spends what C-A-B spends — the jar counts receipts only.',
            'Now, real metal has memory: an early overload hardens the skin and the later blocks spend LESS than booked; an early underload does the opposite.',
            'So, two spectra with the same M can land on different sides of it in the real world.',
            'Hence the cushion: no competent designer ships at M = 0.99 — the reserve (our 0.2 and 0.35 walks) pays for the blindness.',
            '∴ Sequence blindness is the rule\u2019s one big lie; the reserve is its honest apology.',
          ], answer: 'Sequence effects are invisible to the linear sum — early overloads stretch real life, early underloads shorten it — so the reserve, not M = 1, is the design target.' },
        { q: 'The knee moves: corrosion drops the effective shelf below 180 MPa. What happens to the free lunch?',
          solution: [
            'Sol. The free lunch was conditional: 180 < Se = 190.656140 made the block free.',
            'Now, if corrosion erodes the shelf BELOW 180, the block re-prices — its 500,000 cycles now bill against a finite N on the new line.',
            'So, the jar re-opens and the old schedule\u2019s reserve must absorb the new bill.',
            'Hence 3.1\u2019s warning was economic, not decorative: the shelf is earned, and the jar\u2019s free tier rides on it.',
            '∴ Defend the shelf or the free block starts spending — the jar economy runs on Se.',
          ], answer: 'The 500,000 free cycles start billing against a finite life — the schedule\u2019s reserve must absorb the new damage; the knee is an earned privilege.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A fleet planner must choose: replace at M = 0.8 (our safe schedule) or run to M = 1.0. Argue with this chapter\u2019s own numbers.',
          solution: [
            'Sol. At M = 0.8 the reserve is 0.2 EXACT — our safe walk (300/1,000, 3,000/10,000, 20,000/100,000).',
            'Now, running to 1.0 spends the reserve — and the reserve was the cushion for sequence effects and scatter.',
            'So, at M = 1.0 the part quits EXACTLY when the rule\u2019s blindness first errs — a coin-flip with the scrapyard.',
            'Hence replacement at 0.8 is a calendar; at 1.0 it is a gamble; the planner\u2019s margin IS the schedule\u2019s meaning.',
            '∴ Replace at M = 0.8 — the reserve is the difference between maintenance and archaeology.',
          ], answer: 'Replace at M = 0.8: the 0.2 reserve pays for the rule\u2019s blindness; spending to 1.0 turns a maintenance calendar into a gamble.' },
        { q: 'Assemble the whole chapter in four sentences: promise, fence, jar, notch.',
          solution: [
            'Sol. The promise: 3.1 discounted the specimen\u2019s 300 MPa through ka·kb·kc·kd·ke to OUR shelf, Se = 190.656140 MPa.',
            'Now, the fence: 3.2 built the mean-swing arena and walked cycle W from outside all three lines to safe inside all three.',
            'So, the jar: 3.3 let blocks shop lives off the line and sum their fractions — 0.8 safe, 1.3 fatal, the knee free.',
            'Hence the notch: Kf = 2.8 EXACT divides every margin (1.283029 -> 0.458225) — and the reserve walks make the whole story signable.',
            '∴ Promise, fence, jar, notch — one steel, one part, one arithmetic.',
          ], answer: 'The shelf 190.656140, the fences crossed by the 0.6 de-rate, the jar summed to 0.8/1.3, the notch\u2019s exact division — the chapter in one breath.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The design memo: what must accompany every Miner sum a designer ships, and why?',
          solution: [
            'Sol. The sum itself, with every block\u2019s receipt: n_i, N_i, and the line the N_i was read from.',
            'Now, the cushions beside it: the knee claim (which blocks were free, and the Se that made them so), the notch factor (whose margins were divided), and the reserve.',
            'So, the reserve must cover the rule\u2019s known blindness — sequence, scatter, corrosion years — not just rounding.',
            'Hence a bare \\"M = 0.8\\" tells nothing; the margins and their reasons are the design.',
            '∴ Ship the jar with its receipts and its cushions — arithmetic alone is not an answer.',
          ], answer: 'Every shipped Miner sum carries its receipts (n_i, N_i), its knee and notch claims, and a reserve sized for the rule\u2019s blindness.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 3.3', items: [
      { q: 'Miner\u2019s rule declares failure when…',
        options: ['any single block reaches its full life N_i', 'the sum of damage fractions first reaches 1', 'the jar is half full', 'the last block of the schedule ends', 'the amplitude exceeds S_ut'],
        answer: 4,
        explain: 'The criterion is first passage: the running sum of n_i/N_i crosses 1 and the part quits right there — mid-block, mid-schedule. No single block needs to reach its own full life; the JAR is the ledger, and our over-schedule (sum 1.3 EXACT) quit five-sixths of the way through block C.' },
      { q: 'Our safe spectrum spends 0.3 + 0.3 + 0.2. What does the part bank?',
        options: ['M = 1.0 exactly', 'a reserve of 0.8', 'nothing — it quits at 0.8', 'a reserve of 0.5', 'a reserve of 0.2 EXACT'],
        answer: 4,
        explain: 'M = 0.8 EXACT, so the reserve is 1 - 0.8 = 0.2 EXACT — a fifth of the life unspent when the schedule ends. That reserve is the cushion for the rule\u2019s known blindness: sequence effects, batch scatter, the corrosion years.' },
      { q: 'Why is a 500,000-cycle block at 180 MPa free for our part?',
        options: ['because blocks alternate', 'because Miner\u2019s rule caps damage at 0.5', 'because 180 < Se = 190.656140 — below the knee the part never fails, so damage is 0 EXACT', 'because 500,000 is an even number', 'because the block is last in the schedule'],
        answer: 2,
        explain: 'The free lunch is 3.1\u2019s knee law spent: our part\u2019s shelf is 190.656140 MPa, and 180 sits under it — the S-N line never lands, the fraction is 500,000 over infinity = 0 EXACT. The privilege is earned (finish, size, load, odds) and forfeited if corrosion or notches move the shelf.' },
      { q: 'The smooth de-rated cycle prices n = 1.283029 on Goodman. Through our hole (Kf = 2.8 EXACT) it prices…',
        options: ['n = 0.458225 — the margin divided by Kf EXACTLY', 'n = 2.8 — the notch improves safety', 'n = 1.283029 — the notch does not matter', 'n = 1.0 — exactly on the fence', 'the cycle becomes impossible to price'],
        answer: 0,
        explain: 'The notch divides the margin by Kf exactly: 1.283029/2.8 = 0.458225 EXACT. Both stresses multiply by 2.8 (the local point is (252, 336) EXACT), so 1/n scales by 2.8 and n divides. The hole eats the whole margin — and the local peak 588 MPa passes S_y = 380 on the first pull.' },
      { q: 'Two designers ship spectra with the SAME Miner sum. Why can their real lives still differ?',
        options: ['they cannot — the sum decides everything', 'because N_i values differ between books', 'because the jar counts wall-clock days', 'because the rule is order-blind while real metal remembers — sequence effects, which the reserve cushions', 'because Miner\u2019s rule only works for one block'],
        answer: 3,
        explain: 'The linear rule ignores sequence: an early overload block work-hardens the skin and later blocks spend less than booked; an early underload does the reverse. Same sum, different reality — which is why competent designers ship with a reserve (our 0.2 and 0.35 walks) instead of at M = 1.' },
    ] },
  ],
}



export const chapter3: Chapter = {
  number: 3,
  slug: 'fatigue-and-the-s-n-diagram',
  title: 'Fatigue and the S-N Diagram',
  summary:
    'Fatigue as a named mechanism (crack initiation and growth); the S-N diagram and the endurance limit; the modifying factors — surface, size, load, temperature; fluctuating stress vocabulary (mean and amplitude); the Goodman line, Soderberg and Gerber designs; stress concentration under fatigue; and cumulative damage by Miner’s rule priced.',
  status: 'complete',
  lessons: [lessonMd301, lessonMd302, lessonMd303],
  plannedLessons: [],
}
import type { Block, Lesson } from '../../../types'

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

export default lessonMd303

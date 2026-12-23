import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 1 "Mechanisms and Inversion" — COMPLETE (4 of 4).
 *
 * BANKED ACROSS ENG RUNS 36-37 (2026-12-23/24) under the whole-chapter
 * cadence, all four seats as docs/research/tm-ch01-wip/part-tom10{1,2,3,4}.ts.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_tm1.py — 72/72 GREEN pre-prose, every witness
 * engine-computed at the 7-decimal rounding, the C1-C4 ledger) and the
 * master plan docs/research/tm-ch01-wip/TM_CH01_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law). Reference ground: the real
 * book Khurmi & Gupta, Theory of Machines, ch.5 'Simple Mechanisms' read to
 * our paraphrase + NPTEL IIT KGP 112105268 (DasGupta) course map + the
 * Chebychev-Gruhler-Kutzbach criterion page + GATE 2026 ME Section 2
 * live-confirmed x4 — logged in SOURCE_LOG key eng-tm-ch01-ground and
 * docs/research/tm-ch01-wip/refs/REFERENCE_EXTRACT.md.
 * THE RUN 37 CORRECTION: the RUN 36 engine's grashof_class carried the
 * classic s-opposite-l inversion table onto the carried register where the
 * shortest (crank 60) is ADJACENT to the longest (ground 150) — the
 * adjacency law re-seats the census (fix crank -> double crank; fix ground
 * -> the carried crank-rocker itself; fix coupler -> crank-rocker; fix
 * rocker -> double rocker), engine 72/72 GREEN re-run.
 * THE SEATS: 1.1 'Kinematic Pairs and Chains' (tom101 — 7,002 counted
 * words, key [1,3,4,1,0]), 1.2 'The Four-Bar Family and Grashof's Law'
 * (tom102 — 6,025 words, key [4,3,2,3,1]), 1.3 'The Slider-Crank and Its
 * Inversions' (tom103 — 7,263 words, key [2,4,2,1,3]), 1.4 'Maintenance —
 * Failure Concepts And Characteristics, Reliability, Failure' (tom104 —
 * 7,835 words, key [2,3,0,4,3]); all keys probed FREE vs the LIVE census
 * (scripts/probe_tm1_keys.py vs the 765-distinct dump), pairwise >= 3.
 * Six body figures + 2/2/2/5 solution figures per seat, all code-computed
 * SVG on the DLD slate, helper families tomA/tomB/tomC/tomD disjoint
 * (palettes c101..c104 value-identical).
 * THE ARC THE CHAPTER CARRIES: 1.1 mints the vocabulary (link and resistant
 * body, the three constrained motions, the pair families by motion/contact/
 * closure, the chain relations l = 2p-4 and j = (3l-4)/2, the Kutzbach
 * mobility census with its structure/mechanism/redundant verdicts and
 * Grubler's 3l - 2j - 4 = 0); 1.2 earns the four-bar family (the carried
 * workshop register 150/60/120/100, Grashof 210 <= 220 margin 10 mm, the
 * inversion census by adjacency, the beam-engine/coupling-rod/Watt-
 * indicator roles, the transmission stations mu1 47.2214423 deg and the
 * acute read 34.8316992 deg < 40 — the honest FAIL with redesign levers);
 * 1.3 opens the slider-crank (r 50, l 200, lambda 0.25, the exact piston
 * law vs the two-term approximation, stroke 2r = 100 EXACT, the four
 * inversions with DOF invariance, the quick-return engine AC 240 / CB 90 /
 * AP 600: alpha 135.9513743 deg, ratio 1.6480056, stroke 450 mm EXACT);
 * 1.4 closes on the machine in service (failure concepts through the pairs,
 * the reliability engine on the bearing register lambda 2e-5 /h: MTBF
 * 50,000 h, R(10,000) 0.8187308, the four-bearing series R^4 = e^(-0.8)
 * = 0.4493290 EXACT, availability 0.9992006, wear life 75,000 h EXACT).
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 1.1 (tom101) ==================== */


// seat 1.1 (tom101), ENG RUN 37 (orchestrator staged write after the wave
// died empty — the RUN 33 som901 fallback, completed to full floors),
// theory-of-machines ch.1 'Mechanisms and Inversion' — 'Kinematic Pairs and
// Chains'. Every number rides pin_check_tm1.py 72/72 ALL GREEN at engine
// truth exactly (C1 chain relations + mobility census), SOURCE_LOG
// eng-tm-ch01-ground, helper family tomA (c101, f101).
// STUDY-NEVER-REPRODUCE absolute: no book sentence, figure or example
// appears here — the exposition and the carried registers are OURS.

// ------------------------------------------------------------------
// helper family tomA — palette c101, font f101 (seat 1.1 only)
// ------------------------------------------------------------------
const c101 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f101 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomATxt = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomALine = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomADot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomAPoly = (pts: [number, number][], color = c101.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomAArrow = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomALine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomABadge = (cx: number, cy: number, label: string): string =>
  tomACirc(cx, cy, 11, c101.panel, c101.ink, 1.5) + tomATxt(cx, cy + 3.5, label, 10.5, c101.ink, 'middle', '700')
const tomAPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c101.panel}" stroke="${c101.ink}" stroke-width="1.5"/>` + tomATxt(cx, y + size + 4, s, size, c101.ink, 'middle', '700')
}
const tomAHalo = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomAF1..tomAF6 (all numbers engine-pinned)
// ------------------------------------------------------------------
const tomAF1 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE VOCABULARY LADDER — WALK IT DOWN, BUILD IT BACK UP', 11.5, c101.ink))
  // panel 1 MACHINE — a piston-crank schematic
  g.push(tomABadge(90, 52, '1'))
  g.push(tomARect(60, 92, 60, 26, c101.white, c101.ink, 2))
  g.push(tomARect(72, 98, 24, 14, c101.panel, c101.ink, 1.5))
  g.push(tomALine(84, 112, 84, 128, c101.ink, 2.5))
  g.push(tomACirc(84, 146, 20, 'none', c101.ink, 2.5))
  g.push(tomALine(84, 128, 102, 140, c101.teal, 2.5))
  g.push(tomADot(84, 146, c101.ink, 3.5))
  g.push(tomALine(52, 176, 116, 176, c101.sep, 2))
  g.push(tomALine(58, 176, 54, 182, c101.sep, 1.5))
  g.push(tomALine(74, 176, 70, 182, c101.sep, 1.5))
  g.push(tomALine(94, 176, 90, 182, c101.sep, 1.5))
  g.push(tomATxt(90, 240, 'MACHINE', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(90, 260, 'does work on a load', 10.5, c101.mid))
  g.push(tomATxt(90, 277, 'energy in → motion out', 10.5, c101.mid))
  // panel 2 MECHANISM — a four-bar mini
  g.push(tomABadge(250, 52, '2'))
  g.push(tomALine(210, 176, 296, 176, c101.ink, 3))
  g.push(tomALine(216, 176, 212, 182, c101.sep, 1.5))
  g.push(tomALine(236, 176, 232, 182, c101.sep, 1.5))
  g.push(tomALine(256, 176, 252, 182, c101.sep, 1.5))
  g.push(tomALine(276, 176, 272, 182, c101.sep, 1.5))
  g.push(tomAPoly([[218, 176], [238, 118], [272, 124], [288, 176]], c101.teal, 2.5))
  g.push(tomADot(218, 176, c101.ink, 4))
  g.push(tomADot(238, 118, c101.ink, 4))
  g.push(tomADot(272, 124, c101.ink, 4))
  g.push(tomADot(288, 176, c101.ink, 4))
  g.push(tomATxt(250, 240, 'MECHANISM', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(250, 260, 'one link fixed to earth', 10.5, c101.mid))
  g.push(tomATxt(250, 277, 'constrained, useful motion', 10.5, c101.mid))
  // panel 3 CHAIN — the link network
  g.push(tomABadge(410, 52, '3'))
  g.push(tomAPoly([[378, 130], [420, 104], [452, 132], [414, 158]], c101.ink, 2.8))
  g.push(tomALine(378, 130, 414, 158, c101.teal, 2))
  g.push(tomACirc(378, 130, 6, c101.white, c101.ink, 1.8))
  g.push(tomACirc(420, 104, 6, c101.white, c101.ink, 1.8))
  g.push(tomACirc(452, 132, 6, c101.white, c101.ink, 1.8))
  g.push(tomACirc(414, 158, 6, c101.white, c101.ink, 1.8))
  g.push(tomATxt(410, 240, 'CHAIN', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(410, 260, 'pairs close a loop', 10.5, c101.mid))
  g.push(tomATxt(410, 277, 'nothing fixed yet', 10.5, c101.mid))
  // panel 4 PAIRS — two links meeting at a turning pair
  g.push(tomABadge(570, 52, '4'))
  g.push(tomARect(524, 120, 44, 22, c101.white, c101.ink, 2))
  g.push(tomARect(574, 152, 44, 22, c101.white, c101.ink, 2))
  g.push(tomALine(568, 131, 596, 163, c101.teal, 2.5))
  g.push(tomACirc(570, 141, 8, c101.panel, c101.ink, 2))
  g.push(tomADot(570, 141, c101.ink, 3))
  g.push(tomATxt(570, 240, 'PAIRS', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(570, 260, 'link meets link', 10.5, c101.mid))
  g.push(tomATxt(570, 277, 'contact + relative motion', 10.5, c101.mid))
  // decomposition arrows
  g.push(tomAArrow(160, 150, 196, 150, c101.mid, 2))
  g.push(tomAArrow(320, 150, 356, 150, c101.mid, 2))
  g.push(tomAArrow(480, 150, 516, 150, c101.mid, 2))
  g.push(tomATxt(178, 140, 'strip the', 9.5, c101.mid))
  g.push(tomATxt(178, 165, 'power', 9.5, c101.mid))
  g.push(tomATxt(338, 140, 'strip the', 9.5, c101.mid))
  g.push(tomATxt(338, 165, 'earth', 9.5, c101.mid))
  g.push(tomATxt(498, 140, 'split at', 9.5, c101.mid))
  g.push(tomATxt(498, 165, 'the joints', 9.5, c101.mid))
  return tomASvg(700, 330, 'The vocabulary ladder: machine, mechanism, chain, pair — four panels connected by decomposition arrows, each panel drawn as a simple schematic with a numbered badge and a two-line caption.', g)
}

const tomAF2 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE THREE KINDS OF CONSTRAINED MOTION — GEOMETRY, THEN GEOMETRY PLUS FORCE', 11.5, c101.ink))
  // panel 1 — completely constrained: square bar in a square hole
  g.push(tomARect(15, 55, 210, 200, 'none', c101.sep, 1.2, 8))
  g.push(tomAPill(120, 82, 'COMPLETELY', 11))
  g.push(tomARect(70, 118, 100, 100, 'none', c101.ink, 2.5))
  g.push(tomARect(90, 132, 60, 72, c101.panel, c101.ink, 1.8))
  g.push(tomAArrow(120, 226, 120, 258, c101.teal, 2.5))
  g.push(tomATxt(120, 278, 'one direction only', 10.5, c101.tealInk))
  g.push(tomATxt(120, 296, 'the square key forbids the rest', 10.5, c101.mid))
  // panel 2 — incompletely constrained: shaft in a circular hole
  g.push(tomARect(245, 55, 210, 200, 'none', c101.sep, 1.2, 8))
  g.push(tomAPill(350, 78, 'INCOMPLETELY', 11))
  g.push(tomACirc(350, 152, 52, 'none', c101.ink, 2.5))
  g.push(tomACirc(350, 152, 30, c101.panel, c101.ink, 1.8))
  g.push(tomAArrow(388, 186, 432, 186, c101.amber, 2.5))
  g.push(tomATxt(448, 190, 'slide', 10.5, c101.amber, 'start'))
  g.push(tomAArrow(312, 186, 268, 186, c101.teal, 2.5))
  g.push(tomATxt(252, 190, 'turn', 10.5, c101.tealInk, 'end'))
  g.push(tomATxt(350, 278, 'geometry allows more than one motion', 10.5, c101.mid))
  // panel 3 — successfully constrained: footstep bearing under load
  g.push(tomARect(475, 55, 210, 200, 'none', c101.sep, 1.2, 8))
  g.push(tomAPill(508, 78, 'SUCCESSFULLY', 11))
  g.push(tomALine(490, 128, 648, 128, c101.sep, 1.5, '5 4'))
  g.push(tomARect(530, 196, 100, 16, c101.panel, c101.ink, 1.8))
  g.push(tomAPoly([[548, 196], [560, 168], [600, 168], [612, 196]], c101.ink, 2.2, 'none'))
  g.push(tomACirc(580, 152, 16, c101.white, c101.ink, 2.2))
  g.push(tomALine(580, 136, 580, 108, c101.ink, 3))
  g.push(tomAArrow(580, 66, 580, 104, c101.red, 2.5))
  g.push(tomATxt(600, 76, 'load W', 10.5, c101.red, 'start'))
  g.push(tomATxt(580, 240, 'the load closes what geometry leaves open', 10.5, c101.tealInk))
  g.push(tomATxt(580, 258, '— the shaft turns, never walks', 10.5, c101.mid))
  return tomASvg(700, 320, 'Three panels of constrained motion: a square bar in a square hole completely constrained, a shaft in a circular hole incompletely constrained with slide and turn arrows, and a footstep bearing successfully constrained by the load pressing the shaft into its cup.', g)
}

const tomAF3 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE PAIR FAMILIES BY CONTACT — SURFACE AGAINST POINT OR LINE', 11.5, c101.ink))
  // left — LOWER pair: sliding pair, surface on surface
  g.push(tomATxt(170, 85, 'LOWER PAIR', 14, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(170, 103, 'surface contact', 11, c101.mid))
  g.push(tomARect(60, 178, 220, 16, c101.panel, c101.ink, 1.8))
  g.push(tomALine(64, 178, 276, 178, c101.teal, 3))
  g.push(tomARect(110, 138, 90, 40, c101.white, c101.ink, 2.2))
  g.push(tomAArrow(120, 118, 186, 118, c101.teal, 2.5))
  g.push(tomATxt(170, 232, 'the slider rides ON the guide', 11, c101.tealInk))
  g.push(tomATxt(170, 252, 'face to face, area carries the load', 10.5, c101.mid))
  g.push(tomATxt(170, 278, 'sliding · turning · screw · spherical', 11, c101.mid))
  // divider
  g.push(tomALine(350, 50, 350, 300, c101.sep, 1.5, '6 5'))
  // right — HIGHER pair: cam-follower point contact + gear line contact
  g.push(tomATxt(515, 85, 'HIGHER PAIR', 14, c101.amber, 'middle', '700'))
  g.push(tomATxt(515, 103, 'point or line contact', 11, c101.mid))
  // cam as a 12-point profile, nose at right
  g.push(tomAPoly([[494, 160], [487.2, 138.6], [470, 125.4], [450, 124], [434, 132.3], [423.9, 144.9], [420, 160], [424.8, 174.6], [434, 187.7], [450, 196], [470, 194.6], [487.2, 181.5], [494, 160]], c101.ink, 2.2))
  g.push(tomADot(450, 160, c101.ink, 3))
  g.push(tomALine(494, 160, 494, 108, c101.ink, 3))
  g.push(tomALine(487, 108, 501, 108, c101.ink, 2))
  g.push(tomALine(487, 130, 501, 130, c101.ink, 2))
  g.push(tomADot(494, 160, c101.red, 4.5))
  g.push(tomATxt(458, 218, 'the knife edge touches at a POINT', 10.5, c101.tealInk))
  // meshing gear pitch circles with tooth ticks
  g.push(tomACirc(575, 262, 22, 'none', c101.ink, 2.2))
  g.push(tomACirc(619, 262, 22, 'none', c101.ink, 2.2))
  g.push(tomALine(575, 240, 575, 246, c101.ink, 2))
  g.push(tomALine(575, 278, 575, 284, c101.ink, 2))
  g.push(tomALine(553, 262, 559, 262, c101.ink, 2))
  g.push(tomALine(619, 240, 619, 246, c101.ink, 2))
  g.push(tomALine(619, 278, 619, 284, c101.ink, 2))
  g.push(tomALine(641, 262, 647, 262, c101.ink, 2))
  g.push(tomADot(597, 262, c101.red, 4.5))
  g.push(tomATxt(597, 300, 'the meshing flanks touch along a LINE', 10.5, c101.tealInk))
  return tomASvg(700, 320, 'Pair families by contact: a sliding block on a guide as the lower-pair surface-contact witness, and a cam with a knife-edge follower plus meshing gear circles as the higher-pair point and line contact witnesses, contact points marked in red.', g)
}

const tomAF4 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE CHAIN TEST — COUNT LINKS AND PAIRS ON THE LOOP', 11.5, c101.ink))
  // left — the binary four-loop
  g.push(tomATxt(210, 60, 'THE BINARY FOUR-LOOP — A CHAIN', 13, c101.tealInk, 'middle', '700'))
  g.push(tomALine(110, 110, 280, 90, c101.ink, 3))
  g.push(tomALine(280, 90, 310, 230, c101.ink, 3))
  g.push(tomALine(310, 230, 120, 250, c101.ink, 3))
  g.push(tomALine(120, 250, 110, 110, c101.ink, 3))
  g.push(tomACirc(110, 110, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(280, 90, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(310, 230, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(120, 250, 7, c101.white, c101.ink, 2))
  g.push(tomATxt(195, 90, '1', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(304, 155, '2', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(215, 252, '3', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(106, 185, '4', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(210, 172, 'l = 4', 15, c101.teal, 'middle', '700'))
  g.push(tomATxt(210, 194, 'p = 4 · j = 4', 12.5, c101.tealInk))
  g.push(tomATxt(210, 300, 'l = 2p − 4 → 4 = 4 · holds', 12, c101.teal, 'middle', '700'))
  g.push(tomATxt(210, 322, 'j = (3l − 4)/2 → 4 = 4 · holds', 12, c101.teal, 'middle', '700'))
  // divider
  g.push(tomALine(395, 50, 395, 330, c101.sep, 1.5, '6 5'))
  // right — the failing five-loop
  g.push(tomATxt(520, 60, 'THE FIVE-LOOP — NOT A CHAIN', 13, c101.red, 'middle', '700'))
  g.push(tomAPoly([[520, 90], [439.2, 148.7], [470, 243.8], [570, 243.8], [600.8, 148.7], [520, 90]], c101.ink, 3))
  g.push(tomACirc(520, 90, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(439.2, 148.7, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(470, 243.8, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(570, 243.8, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(600.8, 148.7, 7, c101.white, c101.ink, 2))
  g.push(tomATxt(520, 178, 'l = 5', 15, c101.red, 'middle', '700'))
  g.push(tomATxt(520, 200, 'p = 5 · j = 5', 12.5, c101.tealInk))
  g.push(tomATxt(520, 300, 'l = 2p − 4 → 5 = 6 · FAILS', 12, c101.red, 'middle', '700'))
  g.push(tomATxt(520, 322, 'each link has a motion the pairs never tame', 11, c101.mid))
  return tomASvg(700, 350, 'Chain counting: a binary four-loop quadrilateral with four links, four pairs and four joints passing both counting relations, beside a five-loop pentagon where five links and five pairs fail the relation and the loop is unconstrained.', g)
}

const tomAF5 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE KUTZBACH CENSUS LADDER — ONE FORMULA, FIVE VERDICTS', 11.5, c101.ink))
  // gridlines and axes
  g.push(tomALine(100, 130, 650, 130, c101.sep, 1))
  g.push(tomALine(100, 190, 650, 190, c101.sep, 1))
  g.push(tomALine(100, 310, 650, 310, c101.sep, 1))
  g.push(tomALine(100, 60, 100, 300, c101.sep, 1.5))
  g.push(tomALine(100, 250, 650, 250, c101.ink, 1.5))
  g.push(tomATxt(92, 134, '2', 10.5, c101.mid, 'end'))
  g.push(tomATxt(92, 194, '1', 10.5, c101.mid, 'end'))
  g.push(tomATxt(92, 254, '0', 10.5, c101.mid, 'end'))
  g.push(tomATxt(92, 314, '−1', 10.5, c101.mid, 'end'))
  g.push(tomATxt(60, 185, 'n', 13, c101.ink, 'middle', '700'))
  // bars
  g.push(tomARect(156, 247, 48, 5, c101.sep))
  g.push(tomARect(266, 190, 48, 60, c101.teal))
  g.push(tomARect(376, 130, 48, 120, c101.teal))
  g.push(tomARect(486, 247, 48, 5, c101.sep))
  g.push(tomARect(596, 250, 48, 60, c101.red))
  g.push(tomATxt(180, 240, '0', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(290, 182, '1', 11.5, c101.teal, 'middle', '700'))
  g.push(tomATxt(400, 122, '2', 11.5, c101.teal, 'middle', '700'))
  g.push(tomATxt(510, 240, '0', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(654, 284, '−1', 11.5, c101.red, 'start', '700'))
  // tick labels
  g.push(tomATxt(180, 268, '(3, 3)', 11, c101.tealInk))
  g.push(tomATxt(290, 268, '(4, 4)', 11, c101.tealInk))
  g.push(tomATxt(400, 268, '(5, 5)', 11, c101.tealInk))
  g.push(tomATxt(510, 268, '(5, 6)', 11, c101.tealInk))
  g.push(tomATxt(620, 268, '(6, 8)', 11, c101.tealInk))
  g.push(tomATxt(375, 292, '(l, j) — every read at h = 0', 10.5, c101.mid))
  // verdict pills
  g.push(tomAPill(180, 340, 'STRUCTURE', 11))
  g.push(tomAPill(290, 340, 'MECHANISM', 11))
  g.push(tomAPill(400, 340, 'MECHANISM', 11))
  g.push(tomAPill(510, 340, 'STRUCTURE', 11))
  g.push(tomAPill(620, 340, 'REDUNDANT', 11))
  return tomASvg(700, 370, 'Kutzbach census ladder as a bar chart: five reads of n for the link and joint pairs 3-3, 4-4, 5-5, 5-6 and 6-8 giving zero, one, two, zero and minus one, with verdict pills structure, mechanism, mechanism, structure and redundant constraints.', g)
}

const tomAF6 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'CHAIN → MECHANISM → MACHINE — THE LADDER AND THE INVERSION EXIT', 11.5, c101.ink))
  // three stair panels rising left to right
  g.push(tomARect(60, 230, 180, 84, c101.panel, c101.sep, 1.2, 8))
  g.push(tomAPoly([[88, 300], [118, 288], [156, 294], [132, 308], [88, 300]], c101.ink, 2))
  g.push(tomACirc(88, 300, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomACirc(118, 288, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomACirc(156, 294, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomACirc(132, 308, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomATxt(150, 252, 'CHAIN', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(150, 270, 'every link a pair-partner', 10.5, c101.mid))
  g.push(tomARect(260, 170, 180, 84, c101.panel, c101.sep, 1.2, 8))
  g.push(tomALine(288, 236, 374, 236, c101.ink, 2.5))
  g.push(tomALine(292, 236, 288, 242, c101.sep, 1.5))
  g.push(tomALine(308, 236, 304, 242, c101.sep, 1.5))
  g.push(tomALine(324, 236, 320, 242, c101.sep, 1.5))
  g.push(tomAPoly([[292, 236], [318, 194], [352, 198], [370, 236]], c101.teal, 2.2))
  g.push(tomATxt(350, 192, 'MECHANISM', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(350, 210, 'one link fixed → motion tamed', 10.5, c101.mid))
  g.push(tomARect(460, 110, 180, 84, c101.panel, c101.sep, 1.2, 8))
  g.push(tomARect(500, 142, 34, 16, c101.white, c101.ink, 2))
  g.push(tomACirc(560, 156, 14, 'none', c101.ink, 2.2))
  g.push(tomALine(534, 150, 560, 156, c101.teal, 2))
  g.push(tomAArrow(600, 156, 622, 156, c101.amber, 2))
  g.push(tomATxt(550, 132, 'MACHINE', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(550, 180, 'mechanism + energy transfer', 10.5, c101.mid))
  // ascent arrows
  g.push(tomAArrow(244, 262, 292, 238, c101.teal, 2.5))
  g.push(tomATxt(268, 224, '+ fix one link', 10.5, c101.tealInk, 'middle', '700'))
  g.push(tomAArrow(444, 202, 492, 178, c101.teal, 2.5))
  g.push(tomATxt(468, 164, '+ forces and work', 10.5, c101.tealInk, 'middle', '700'))
  // the inversion exit
  g.push(tomAArrow(268, 158, 196, 218, c101.amber, 2))
  g.push(tomATxt(300, 138, 'INVERSION — fix another link instead (n unchanged)', 10.5, c101.amber, 'middle', '700'))
  g.push(tomATxt(390, 342, 'n = 1 throughout the ride — the ladder moves the fixed link and the energy, never the count', 11.5, c101.teal, 'middle', '700'))
  return tomASvg(700, 370, 'The chain-mechanism-machine ladder as three rising stair panels with arrows labelled fix one link and forces and work, plus an amber inversion arrow returning from mechanism to chain labelled fix another link with the mobility count unchanged.', g)
}

// ------------------------------------------------------------------
// solution figures tomAS1..tomAS2 (exercise solutions)
// ------------------------------------------------------------------
const tomAS1 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE JOINT CENSUS — COUNT PAIR-ENDS, DIVIDE BY TWO', 11.5, c101.ink))
  // a ternary link with its three pair-ends
  g.push(tomAPoly([[160, 95], [204, 168], [116, 168], [160, 95]], c101.ink, 2.5, c101.panel))
  g.push(tomADot(160, 95, c101.white, 5.5))
  g.push(tomACirc(160, 95, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(204, 168, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(116, 168, 5.5, c101.white, c101.ink, 2))
  g.push(tomATxt(160, 200, 'a ternary link — 3 pair-ends', 11, c101.tealInk))
  // binary rods, two pair-ends each
  g.push(tomALine(420, 115, 540, 115, c101.ink, 3))
  g.push(tomACirc(420, 115, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(540, 115, 5.5, c101.white, c101.ink, 2))
  g.push(tomALine(420, 185, 540, 185, c101.ink, 3))
  g.push(tomACirc(420, 185, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(540, 185, 5.5, c101.white, c101.ink, 2))
  g.push(tomATxt(480, 222, 'binary links — 2 pair-ends each', 11, c101.tealInk))
  // arrows into the census box
  g.push(tomAArrow(160, 212, 220, 258, c101.mid, 2))
  g.push(tomAArrow(480, 234, 470, 258, c101.mid, 2))
  g.push(tomARect(150, 262, 400, 62, c101.panel, c101.sep, 1.2, 8))
  g.push(tomATxt(350, 286, 'the six-link chain: 2 ternary + 4 binary → ends 2×3 + 4×2 = 14', 11.5, c101.tealInk))
  g.push(tomATxt(350, 308, 'joints = 14 ÷ 2 = 7 · Grübler: n = 3(5) − 2(7) = 1 · single-input', 11.5, c101.teal, 'middle', '700'))
  return tomASvg(700, 340, 'Joint census diagram: a ternary link triangle with three pair-end joints and two binary rods with two joints each, arrows feeding a census box that totals 14 pair-ends, divides by two to seven joints, and reads Grübler mobility one for the six-link chain.', g)
}

const tomAS2 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE MOBILITY LADDER FOR THREE TRIAD READS — n = 3(l−1) − 2j AT h = 0', 11.5, c101.ink))
  g.push(tomALine(90, 90, 90, 240, c101.sep, 1.5))
  g.push(tomALine(90, 220, 640, 220, c101.ink, 1.5))
  g.push(tomATxt(70, 155, 'n', 13, c101.ink, 'middle', '700'))
  // bars: (3,3)->0, (4,4)->1, (5,5)->2
  g.push(tomARect(142, 217, 56, 5, c101.sep))
  g.push(tomATxt(170, 208, '0', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomARect(322, 165, 56, 55, c101.teal))
  g.push(tomATxt(350, 156, '1', 11.5, c101.teal, 'middle', '700'))
  g.push(tomARect(502, 110, 56, 110, c101.teal))
  g.push(tomATxt(530, 101, '2', 11.5, c101.teal, 'middle', '700'))
  g.push(tomATxt(170, 240, '(3, 3)', 11, c101.tealInk))
  g.push(tomATxt(350, 240, '(4, 4)', 11, c101.tealInk))
  g.push(tomATxt(530, 240, '(5, 5)', 11, c101.tealInk))
  g.push(tomAPill(170, 285, 'STRUCTURE', 11))
  g.push(tomAPill(350, 285, 'MECHANISM', 11))
  g.push(tomAPill(530, 285, 'TWO-INPUT', 11))
  return tomASvg(700, 315, 'Mobility ladder bar read for three Kutzbach censuses at zero higher pairs: the three-link triad reads zero and is a structure, the four-bar reads one and is a single-input mechanism, and the free five-loop reads two and needs two inputs.', g)
}

export const lessonTom101: Lesson = {
  id: 'tom-kinematic-pairs-and-chains',
  number: '1.1',
  title: 'Kinematic Pairs and Chains',
  concepts: ['kinematic link', 'resistant body', 'constrained motion', 'lower pair', 'higher pair', 'kinematic chain', 'degrees of freedom', 'Kutzbach criterion', "Grübler's equation"],
  objectives: [
    'Name every part of a machine as a link and say what makes it a resistant body.',
    'Classify any kinematic pair three independent ways — by relative motion, by contact, by closure.',
    'Test whether a multi-loop assembly deserves the name kinematic chain using l = 2p − 4 and j = (3l−4)/2.',
    'Run the Kutzbach mobility census and read its verdict: structure, single-input mechanism, two-input mechanism, or redundant constraints.',
  ],
  prerequisites: [],
  sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'From Machine to Pair: the Vocabulary Every Mechanism Speaks' },
    { kind: 'para', text: 'Every machine you will ever analyse — the engine in a motorcycle, the shaper in a college workshop, the robot arm on an assembly line — is built from the same four words: machine, mechanism, chain, pair. This lesson walks that ladder down and builds it back up. We strip a machine of its power source and something surprising remains: a mechanism, an assembly of rigid bodies whose motions are geometrically tamed. We strip the mechanism of its fixed frame and a kinematic chain remains: links joined by pairs into closed loops. And we split the chain at its joints to reach the atoms of the subject — the kinematic pairs themselves. Once you own these words, every later chapter is just this vocabulary in motion.' },
    { kind: 'para', text: 'The bottom-up direction matters more than the top-down one, because that is how designs are actually built. An engineer chooses a pair (a turning pair here, a sliding pair there), couples pairs into a chain, fixes one link to make a mechanism, and only then asks whether the assembly can transmit power and earn the name machine. The design flows from pair to machine; the analysis flows from machine to pair. Mastering both directions on small examples is the whole game of chapter 1, and the vocabulary is the game board.' },
    { kind: 'figure', caption: 'Figure 1 — the vocabulary ladder walked downward: a machine stripped of power becomes a mechanism, stripped of earth becomes a chain, split at its joints becomes pairs. Each panel is a schematic of our own drawing; the badges fix the reading order.', svg: tomAF1() },
    { kind: 'para', text: 'Start with the link. A link — also called a kinematic element — is a single rigid body that participates in the mechanism\u2019s motion. The word deliberately hides complexity: a connecting rod of an engine is ONE link even though it carries bearings at both ends, a shank, an I-section web and oil holes. What defines the link is not its shape but its role — all its material moves as one rigid whole, so for motion purposes the rod collapses to a single line between its two bearing axes. This collapse of geometry into skeleton is the first analytic habit of the theory of machines, and every diagram in this book is drawn in its shadow.' },
    { kind: 'callout', tone: 'definition', title: 'The resistant body', text: 'A link must be a resistant body: capable of transmitting forces with negligible deformation. It need not be rigorously rigid — a belt is a flexible link, hydraulic fluid is a fluid link — but it must resist the loads of its task well enough that its geometry stays serviceable. Rigidity is a design judgement, not a material constant.' },
    { kind: 'para', text: 'Links therefore come in three kinds. A rigid link is the ordinary case: a connecting rod, a crank, a frame casting — deformation under load is small enough to ignore for motion purposes. A flexible link transmits motion through tension without buckling under compression: belts, chains, cords, wire ropes. A belt drive has two pulleys and a belt; the belt pulls the driven pulley but cannot push it, and the drive still works because something else — usually gravity or a spring-loaded tensioner — keeps the slack side taut. A fluid link transmits motion through pressure: the hydraulic line between a master cylinder and a slave cylinder is a link in the kinematic sense, because motion applied at one end appears (pressurised and piped) at the other. Fluid links obey Pascal\u2019s law rather than Hooke\u2019s, but on the kinematic skeleton they are links all the same.' },
    { kind: 'terms', items: [
      { term: 'Kinematic link', def: 'One resistant body of a mechanism, however complex its shape, all of whose material moves as a single rigid whole.' },
      { term: 'Resistant body', def: 'A body able to transmit the forces of its task with deformation small enough to ignore — rigid, flexible or fluid links all qualify.' },
      { term: 'Kinematic pair', def: 'A joint between two links that permits relative motion while remaining in contact — the atom of every mechanism.' },
      { term: 'Constrained motion', def: 'Relative motion that follows a definite path, whether the geometry alone enforces it or geometry plus an external force together do.' },
      { term: 'Degree of freedom', def: 'One independent coordinate needed to fix the configuration of an assembly; the count n that every later chapter computes first.' },
    ] },
    { kind: 'para', text: 'Two links in contact that permit relative motion form a kinematic pair. The definition carries two clauses and both are load-bearing. Contact: the pair must stay joined — a cam that chatters off its follower has temporarily dissolved the pair, and the mechanism\u2019s kinematics lapse until contact returns. Relative motion: two parts bolted into one casting are one link, not a pair; a welded joint has zero relative motion and therefore zero kinematic interest. The pair is where one body\u2019s motion constrains another\u2019s, and everything this book computes — velocities, accelerations, forces, wear — lives at pairs.' },

    { kind: 'heading', text: 'The Three Kinds of Constrained Motion' },
    { kind: 'para', text: 'Before classifying pairs we must agree on what a pair is FOR: it constrains motion. But constraint comes in three strengths, and telling them apart is a favourite examination question because the distinctions look subtle until a picture settles them. Completely constrained motion is enforced by the pair geometry alone, whatever forces act. Slide a rectangular bar inside a rectangular hole of matching section: the geometry permits sliding along the hole axis and forbids everything else — the bar cannot turn, tilt or twist however you push it. One motion, guaranteed by shape. Incompletely constrained motion is what geometry alone leaves ambiguous. Put a circular shaft in a circular hole: the shaft may slide along the axis, or turn about it, or do both at once — the geometry permits several motions and selects none. The pair is real, the contact is real, but the motion is not yet determined.' },
    { kind: 'para', text: 'The third kind closes the gap. Successfully constrained motion is geometry plus something else acting together to produce one definite path. The same circular shaft, now carried in a footstep bearing, presses its conical end against the bearing cup under the machine\u2019s own weight: the load W holds the shaft seated, the cup resists its walking, and the shaft turns about the axis — and only turns. A reciprocating engine\u2019s slide valves, gravity-loaded cams resting on their followers, belts held taut by tensioners: all are successfully constrained systems in which a force completes what geometry left open. The phrase to remember: complete is by shape, incomplete is by shape alone, successful is by shape plus force.' },
    { kind: 'figure', caption: 'Figure 2 — the three kinds of constrained motion: the square bar in a square hole permits one direction (complete); the shaft in a circular hole permits slide and turn alike (incomplete); the footstep bearing under load W lets the shaft turn but never walk (successful).', svg: tomAF2() },
    { kind: 'callout', tone: 'insight', title: 'Why engineers prefer successful constraint', text: 'A completely constrained pair needs an elaborate closed profile — square holes are expensive to cut and ream. A successful pair uses cheap circular geometry plus a force the machine already has (weight, spring, belt tension). Most of machine design lives on this trade: buy constraint with force, not with machining. The cost is maintenance — the force must never lapse, which is why gravity-loaded parts misbehave when a machine is tipped on its side.' },

    { kind: 'heading', text: 'The Pair Families: Three Independent Classifications' },
    { kind: 'para', text: 'Every kinematic pair answers three separate questions, and a fully named pair carries all three answers. First, by the relative motion it permits: sliding, turning, rolling, screw or spherical. Second, by the contact it makes: surface contact is a lower pair, point or line contact is a higher pair. Third, by what holds it closed: a self-closed pair is enclosed by its own geometry (a slider in its guide, a ball in its socket), while a force-closed pair stays joined only while a force keeps it pressed (a cam on its follower, a wheel on a rail). The three classifications are independent — a single pair has one answer to each question, and knowing one answer tells you nothing about the other two.' },
    { kind: 'para', text: 'By contact — the classification this lesson uses hardest — a lower pair is formed when two links meet over a surface, and the whole area of contact carries the load. Sliding pairs (a rectangular guide), turning pairs (a shaft in a journal bearing), screw pairs (a nut on its thread), spherical pairs (a ball in a socket) are all lower: surface meets surface. A higher pair is formed when contact collapses to a point or a line: a cam touching its knife-edge follower at a point, two gear teeth touching along a line, a wheel rolling on a rail, ball and roller bearings carrying their races on rolling elements. The distinction is not academic — it decides wear behaviour, lubrication regime, manufacturing cost and, in the mobility census to come, how much constraint each pair contributes. A lower pair removes two degrees of freedom from the pair\u2019s two links; a higher pair removes only one. That single sentence is the engine of every mobility count in this book.' },
    { kind: 'figure', caption: 'Figure 3 — the pair families by contact: the sliding block rides on its guide as the lower-pair witness (surface contact, the area carries the load); the cam touches its knife edge at a point and the meshing gear flanks touch along a line — the higher-pair witnesses with contact marked red.', svg: tomAF3() },
    { kind: 'para', text: 'By motion, the five families name the geometry of the permitted relative motion. A sliding pair translates along a line (the crosshead in its guides). A turning pair rotates about an axis (a crank in its main bearing). A rolling pair rolls without slip (a ball between its races, a wheel on its rail) — and note that rolling contact is point or line contact, so rolling pairs sit on the higher side of the contact classification. A screw pair couples rotation and translation along a helix — the nut on a bolt turns and advances together, one motion compound of two, which is why the screw pair is counted among lower pairs: its helical surface contact is surface contact. A spherical pair allows rotation about any axis through one point (a ball in a socket, a car\u2019s gear-lever ball in its housing). Run any pair you meet through the triple questionnaire and its kinematic behaviour — and its mobility arithmetic — follows mechanically.' },
    { kind: 'para', text: 'By closure, the pair answers who keeps the contact. Self-closed pairs are shut by construction: the slider cannot leave its guide because the guide wraps it, the ball cannot leave its socket because the socket cups it. Force-closed pairs are held by a spring, gravity, gas pressure or belt tension: the cam-follower touch lapses the instant the follower accelerates away faster than the spring can follow (the phenomenon called follower jump, priced in cam design chapters); a belt slides off a pulley the moment tension dies. The design habit follows directly: prefer self-closure where you can, and where you cannot — cams, gearing between shafts at a distance, wheel-rail — budget the force honestly and design for its failure modes.' },
    { kind: 'table', caption: 'The pair questionnaire — one row per familiar pair, three independent answers per row.', head: ['Pair', 'By motion', 'By contact', 'By closure'], rows: [
      ['Crosshead in its guides', 'sliding', 'lower', 'self-closed'],
      ['Crank in main bearing', 'turning', 'lower', 'self-closed'],
      ['Nut on power screw', 'screw', 'lower', 'self-closed'],
      ['Ball in socket joint', 'spherical', 'lower', 'self-closed'],
      ['Cam on flat-face follower', 'sliding + turning mix', 'higher', 'force-closed'],
      ['Two meshing gear teeth', 'rolling + sliding mix', 'higher', 'force-closed'],
      ['Wheel rolling on rail', 'rolling', 'higher', 'force-closed'],
    ] },
    { kind: 'para', text: 'Read the table as a habit, not a list to memorise. Take any pair from any machine you know, ask the three questions in order, and the row builds itself. The habit pays off twice: first in the mobility census, where lower pairs and higher pairs enter the arithmetic with different weights; second in design, where the closure answer warns you which pairs can silently dissolve and the contact answer warns you which pairs will wear fastest. The kinematic vocabulary is not terminology for its own sake — each classification feeds a different chapter of analysis ahead.' },

    { kind: 'heading', text: 'The Kinematic Chain and Its Counting Relations' },
    { kind: 'para', text: 'Now assemble pairs into assemblies. A kinematic chain is a set of links coupled by pairs such that the last link joins the first AND every relative motion in the loop stays constrained. Two clauses again, and the second is where designs fail. Take four binary links — links with two pair-ends each — and couple them into a closed quadrilateral: each link shares a turning pair with each neighbour, the last closes onto the first, and the loop\u2019s motion is fully determined the moment any single link\u2019s position is given. That is a chain. Now add a fifth binary link to make a pentagon. Nothing structural changed — the loop still closes, every joint is still a sound turning pair — yet the assembly flops: give one link a position and the others still wander. The pentagon has more freedom than its pairs can tame; it is a closed assembly of pairs but not a kinematic chain.' },
    { kind: 'para', text: 'The counting relations catch the failure arithmetically. For a simple chain built only of binary links joined by lower pairs, constraint demands l = 2p − 4 and j = (3l − 4)/2, where l is the link count, p the pair count and j the joint count. The binary four-loop passes both: l = 4, p = 4 gives 4 = 8 − 4 ✓, and j = (3×4 − 4)/2 = 4 ✓. The five-loop fails the first: l = 5, p = 5 gives 5 = 10 − 4 = 6? No — 5 ≠ 6, and the inequality is the algebraic signature of the flop you just watched. The relations are not magic; they are the demand that after the pairs have eaten their fill of relative motion, exactly one independent motion remains for the whole loop — the property the mobility census below prices as n = 1.' },
    { kind: 'figure', caption: 'Figure 4 — the chain test: the binary four-loop with its four links, four pairs and four joints passes both counting relations and is a chain; the five-loop closes nicely but fails l = 2p − 4 (5 against the demanded 6) and is not a chain — its links retain freedom the pairs never tame.', svg: tomAF4() },
    { kind: 'callout', tone: 'warn', title: 'The joint census is where beginners bleed marks', text: 'Count JOINTS, not link-ends. A binary link carries 2 pair-ends, a ternary link carries 3, and every joint in a simple chain ties exactly two ends from two different links. A chain of 6 links with two ternary and four binary links carries 2×3 + 4×2 = 14 link-ends, hence 14 ÷ 2 = 7 joints — not 6. Miscounting joints is the single most common mobility-census error in examination scripts; exercise 5 below drills the correction.' },

    { kind: 'heading', text: 'The Mobility Engine: Kutzbach and Grübler' },
    { kind: 'para', text: 'The counting relations above are special cases of a general engine. Consider a planar assembly — every link moving in one plane, every axis perpendicular to that plane. A free rigid body in the plane has three degrees of freedom: two translations and one rotation. Our assembly of l links therefore begins with 3(l − 1) freedoms once one link is chosen as the reference frame. Every lower pair then destroys exactly 2 of those freedoms (it permits one relative motion and forbids two), and every higher pair destroys exactly 1 (it permits two relative motions — for instance rolling plus sliding — and forbids one). The Kutzbach criterion sums the ledger: n = 3(l − 1) − 2j − h, where j counts lower pairs and h counts higher pairs.' },
    { kind: 'equation', latex: 'n = 3(l-1) - 2j - h', note: 'The Kutzbach mobility read: 3(l−1) freedoms from the unfixed links, minus 2 per lower pair, minus 1 per higher pair. Every mechanism analysis in this book opens with this line.' },
    { kind: 'para', text: 'The read n is the number of independent inputs the assembly demands to have fully determined motion. The census interprets it. n = 0: the assembly is a structure — a truss-like frame that moves as one rigid body or not at all; useful for holding things, useless for transmitting motion. n = 1: a single-input mechanism — drive one link and the whole assembly follows deterministically; the four-bar, the slider-crank, virtually every classical machine lives here. n = 2: a two-input mechanism — two motors or coordinated drivers needed; some linkage-based robots and programmable machines live here deliberately. n < 0: the assembly carries redundant constraints — more pairs than freedom requires; it is over-constrained, statically indeterminate, and will fight its own manufacture (assembly strains, bind-ing, wear concentration) unless tolerances or compliance absorb the excess.' },
    { kind: 'figure', caption: 'Figure 5 — the Kutzbach census ladder: five reads of n for five (l, j) assemblies at h = 0, with the verdicts — structure at (3,3) and (5,6), single-input mechanisms at (4,4) and two-input at (5,5), and redundant constraints at (6,8).', svg: tomAF5() },
    { kind: 'para', text: 'When a mechanism is known to be a single-input machine (n = 1) and carries only lower pairs (h = 0), the Kutzbach line collapses to a special form named for Grübler: 3(l − 1) − 2j = 1, that is 3l − 2j − 4 = 0. Rearranged, j = (3l − 4)/2 — the joint relation met above, now derived rather than asserted. The relation immediately prices the classic chains: a four-bar needs j = 4 (four turning pairs, as drawn in Figure 4), a six-bar chain needs j = 7 — and since 6 links can carry at most 18 pair-ends, the seven joints force exactly two ternary links into the design (two ternary at 3 ends each plus four binary at 2 ends each gives 14 ends = 14 ÷ 2 = 7 joints, the census drilled in the callout above). Grübler\u2019s equation is thus a design tool: given the link count you want, it tells you how many joints to provide — and hence how many ternaries to cast.' },
    { kind: 'equation', latex: '3l - 2j - 4 = 0', note: 'Grübler\u2019s equation, the n = 1, h = 0 special case of Kutzbach; rearranged as j = (3l−4)/2 it prices the joints a single-input chain must carry.' },
    { kind: 'example', title: 'Worked example — the mobility census on a cam triad', steps: [
      'Name the links: cam (1), follower (2), frame (3) — three resistant bodies, l = 3.',
      'Count the lower pairs: the cam turns in its frame bearing (turning pair); the follower slides in its guide (sliding pair) — j = 2.',
      'Count the higher pairs: the cam surface touches the follower edge at a single point — h = 1.',
      'Assemble Kutzbach: n = 3(l − 1) − 2j − h.',
      'Substitute the census: n = 3(3 − 1) − 2×2 − 1.',
      'Multiply through: n = 6 − 4 − 1.',
      'Read the verdict: n = 1 — a single-input mechanism; rotate the cam and the follower\u2019s lift is determined at every instant.',
      'Contrast by removing the touch (h = 0): the same three links with two pairs read n = 3(2) − 4 = 2 — the follower falls free; the point contact IS the constraint that promotes the assembly from loose links to mechanism.',
    ], answer: 'n = 1 — the cam triad is a single-input mechanism, and the higher pair carries the constraint.' },
    { kind: 'para', text: 'The worked example rehearses the full habit: name the links, count j and h separately, substitute, and interpret. Note what the contrast step teaches — mobility is not a property of links alone but of the constraint web they weave. Remove one point of contact and the census jumps from 1 to 2. The same sensitivity runs through all of mechanism design: every pair you add buys constraint, every pair you delete sells some, and the Kutzbach ledger is where the purchase is audited.' },

    { kind: 'heading', text: 'Chain, Mechanism, Machine — and the Door Named Inversion' },
    { kind: 'para', text: 'The ladder assembles. A kinematic chain is raw vocabulary: links and pairs closed into constrained loops, nothing grounded, nothing driven. Fix one link — choose it as the frame — and the chain becomes a mechanism: a device whose every other link now moves with constrained, predetermined motion relative to the frame. Drive the mechanism with forces and take work out — connect a piston to gas pressure and a load to the crankshaft — and it graduates to a machine. Nothing about the geometry changed across the ladder; what changed is function. The chain is geometry, the mechanism is geometry plus an earth, the machine is geometry plus earth plus power.' },
    { kind: 'figure', caption: 'Figure 6 — the ladder and the inversion exit: fixing one link climbs from chain to mechanism, adding forces and work climbs from mechanism to machine; the amber arrow is inversion — fix a different link instead and a different mechanism results while the mobility count never moves.', svg: tomAF6() },
    { kind: 'para', text: 'The amber arrow in Figure 6 is the door this chapter keeps opening through its next three lessons. A chain has as many mechanisms as it has links: fix the frame link of a four-bar and you get the ordinary four-bar mechanism; fix the crank-side link and you get a different mechanism with different motion paths — same chain, same pairs, same mobility count n. This relabelling of which link is earth is called inversion, and it is the cheapest design trick in the whole subject: one chain, several machines, zero new hardware. The slider-crank chain alone yields the reciprocating engine, the oscillating-cylinder engine, the rotary aero engine and the pendulum pump — four machines from one geometry — and lesson 1.3 walks that family in full. The count invariance is the law that makes inversion safe: n = 3(l − 1) − 2j − h never asked which link you fixed, so no choice of frame moves the mobility.' },
    { kind: 'callout', tone: 'exam', title: 'Why GATE 2026 ME Section 2 opens here', text: 'The syllabus names Section 2 \u2018Theory of Machines and Vibrations\u2019 and its first bullets are exactly this vocabulary: planar and spatial linkages, pairs and their classification, degrees of freedom, Grashof\u2019s criterion, inversions. Questions price the mobility census (Kutzbach with higher-pair traps), the pair-questionnaire rows, and the chain relations — all drilled in this lesson\u2019s exercises. The lesson\u2019s engine register (the workshop four-bar, mobility n = 1) rides into lesson 1.2, where Grashof\u2019s law sorts its inversions.' },
    { kind: 'para', text: 'One habit closes the lesson: compute n before you believe any claim about an assembly\u2019s motion. The census is one line of arithmetic, it catches over-constrained designs before they are machined, catches under-constrained sketches before they are analysed, and tells you how many inputs a test rig will need. In the exercises that follow, every question is that habit on a fresh assembly — and the counting traps (ternary links, higher pairs, redundant constraints) are the ones the examination sets on purpose. Work them with the ledger open: l, then j, then h, then n, then the verdict.' },
    { kind: 'exercises', title: 'Exercises — the mobility habit on fresh assemblies', sets: [
      { level: 'L1', questions: [
        { q: 'Classify each as a rigid, flexible or fluid link, one sentence of defence each: (a) a lathe bed, (b) the belt of a belt drive, (c) the oil column in a hydraulic jack, (d) the connecting rod of a compressor.', solution: [
          'Split the four by how their material carries motion.',
          '(a) The lathe bed carries cutting loads with deflection too small to alter any motion — a rigid link: it resists as a body.',
          'Now (b) the belt transmits motion only in tension; it cannot push the driven pulley and sags unloaded — a flexible link: motion rides on pull, not on body stiffness.',
          '(c) The oil column obeys Pascal’s law: pressure applied at the plunger reappears at the ram, transmitting motion through fluid — a fluid link.',
          'So (d) the connecting rod moves as one rigid whole between its two bearing axes despite webs and oil holes — a rigid link: shape is never the criterion, resistance is.',
          'Hence the census: (a) rigid, (b) flexible, (c) fluid, (d) rigid.',
        ], answer: '(a) rigid · (b) flexible · (c) fluid · (d) rigid — the resistant-body test, not the material, decides the class.' },
        { q: 'Define a kinematic pair, and explain why two plates riveted into one bracket form no pair however many rivets you add.', solution: [
          'Start from the two-clause definition: two links in contact, permitting relative motion.',
          'Take the riveted plates: the rivets kill every relative motion — the plates now move as one body.',
          'Check the definition against the assembly: contact holds, but the relative-motion clause fails — the two plates are one link, and a link has no pair with itself.',
          'Now compare a journal: shaft in its bearing — contact holds AND the shaft turns; both clauses live, so the pair exists.',
          'Hence the rule: a pair is a joint that ALLOWS a definite relative motion; fasteners that forbid all motion merge links instead of pairing them.',
        ], answer: 'A kinematic pair is two links in contact that permit relative motion; riveted plates permit none, so they are one link — no pair.' },
        { q: 'Name the three kinds of constrained motion and attach one real machine element to each kind.', solution: [
          'Recall the ladder: complete by shape, incomplete by shape alone, successful by shape plus force.',
          'Completely constrained: the square key sliding in its square hole — geometry permits one direction and forbids the rest; the machine element is the rectangular spline or keyway.',
          'Now incomplete: a plain shaft in a plain circular bore — turn or slide or both; the element is the loose idler bush before its circlip is set.',
          'So successful: the same shaft seated in a footstep bearing under the rotor’s weight — the load closes the geometry’s ambiguity; gravity-loaded cams and tensioned belts live here too.',
          'Hence the mapping: complete = keyway, incomplete = plain bore, successful = footstep bearing (or any force-closed seating).',
        ], answer: 'Completely — square key in keyway; incompletely — plain shaft in bore; successfully — shaft in footstep bearing under load W.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the pair questionnaire (by motion, by contact, by closure) on: (a) a nut on a power screw, (b) a cam against its flat-face follower, (c) a ball in a socket, (d) a wheel rolling on a rail.', solution: [
          'Take the three questions in order for each pair — the answers are independent.',
          '(a) Nut on screw: motion is the helical compound of turn and advance → screw pair; the thread flanks meet over surfaces → lower; the nut is wrapped by… rather, the thread engages itself → self-closed.',
          'Now (b) cam on flat-face follower: the relative motion mixes turning of the cam with sliding of the contact patch → sliding-turning mix; contact is a line on the flat face → higher; the spring (or gravity) holds the touch → force-closed.',
          'So (c) ball in socket: rotation about any axis through the centre → spherical; surface on surface → lower; the socket cups the ball → self-closed.',
          '(d) Wheel on rail: rolling without slip → rolling; a line of contact on the tread → higher; gravity presses wheel to rail → force-closed.',
          'Hence the rows: (a) screw · lower · self-closed; (b) sliding-turning · higher · force-closed; (c) spherical · lower · self-closed; (d) rolling · higher · force-closed.',
        ], answer: '(a) screw/lower/self-closed · (b) sliding-turning/higher/force-closed · (c) spherical/lower/self-closed · (d) rolling/higher/force-closed.' },
        { q: 'Verify both counting relations on the binary four-loop (four binary links, four turning pairs), then state what the relations demand of any simple binary chain.', solution: [
          'Take the relation l = 2p − 4 with l = 4 and p = 4.',
          'Read: 2p − 4 = 2×4 − 4 = 4 = l — the link side holds.',
          'Now the joint relation j = (3l − 4)/2 = (12 − 4)/2 = 4 — the four pins are exactly the demanded count.',
          'Check Kutzbach as the third road: n = 3(4 − 1) − 2×4 = 9 − 8 = 1 — one input, a constrained chain, all three reads agreeing.',
          'Hence the demand: among pure-binary loops the relations admit only the quadric cycle — any larger constrained chain must recruit ternary links, and then the joint census (ends ÷ 2) prices the joints.',
        ], answer: '4 = 2×4 − 4 and j = (3×4 − 4)/2 = 4 — both hold; the quadric cycle is the only pure-binary chain.' },
        { q: 'Compute the Kutzbach read for l = 5, j = 5, h = 0 and interpret it as a machine requirement.', solution: [
          'Assemble the criterion: n = 3(l − 1) − 2j − h.',
          'Substitute: n = 3(5 − 1) − 2×5 − 0.',
          'Multiply: n = 12 − 10 = 2.',
          'Now interpret: two independent inputs are needed — drive one link and the rest of the pentagon still wanders.',
          'So the assembly is a two-input mechanism: either add a pair (reaching the l = 2p − 4 demand of six links) or accept two coordinated actuators as programmable machines deliberately do.',
          'Hence the read: n = 2 — the five-loop is not a single-input machine; it is one freedom short of constraint.',
        ], answer: 'n = 2 — a two-input mechanism; the pentagon needs a second driver or a sixth link.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Three binary assemblies with turning pairs are proposed: (a) l = 4, j = 4; (b) l = 5, j = 5; (c) l = 3, j = 3. Test each by the counting relations AND the Kutzbach census, and label each assembly chain, unconstrained loop, or structure.', solution: [
          'Run the three-census on each candidate — relations first, mobility second.',
          '(a) l = 2j − 4 → 4 = 2×4 − 4 = 4 holds; Kutzbach n = 3(3) − 8 = 1 → the quadric cycle: a chain, one input drives it.',
          'Now (b) 5 = 2×5 − 4 = 6 fails; n = 3(4) − 10 = 2 → an unconstrained loop: it closes but flops — not a chain.',
          'So (c) 3 = 2×3 − 4 = 2 fails the other way — more constraint than links; n = 3(2) − 6 = 0 → a structure: the triangle moves as one rigid body, useful as a truss panel, useless as a mechanism.',
          'Check the pattern: the relations demand exactly one surplus freedom after the pairs eat theirs — (a) hits it, (b) overshoots, (c) undershoots.',
          'Hence the labels: (a) chain (n = 1); (b) unconstrained loop (n = 2); (c) structure (n = 0).',
        ], figures: [{ caption: 'The mobility ladder for the three reads: the triad sits at n = 0 (structure), the quadric cycle at n = 1 (mechanism), the free pentagon at n = 2 (two inputs) — constraint lives between over- and under-pairing.', svg: tomAS2() }], answer: '(a) chain, n = 1 · (b) unconstrained loop, n = 2 · (c) structure, n = 0.' },
        { q: 'Read the Kutzbach census with its verdict for each: (a) l = 4, j = 4, h = 0; (b) l = 3, j = 2, h = 1; (c) l = 6, j = 8, h = 0; (d) l = 4, j = 3, h = 1.', solution: [
          'Take the criterion line by line: n = 3(l − 1) − 2j − h.',
          '(a) n = 3(3) − 8 − 0 = 1 → single-input mechanism — the four-bar class.',
          'Now (b) n = 3(2) − 4 − 1 = 1 → single-input mechanism — the cam triad of the worked example; the higher pair eats one freedom.',
          'So (c) n = 3(5) − 16 − 0 = −1 → redundant constraints: over-paired, statically indeterminate, binding-prone.',
          '(d) n = 3(3) − 6 − 1 = 2 → two-input mechanism — drive two links or accept partial motion.',
          'Hence the verdicts: (a) 1 mechanism; (b) 1 mechanism; (c) −1 redundant; (d) 2 two-input — the h-entry shifts verdicts exactly as the census promises.',
        ], answer: '(a) n = 1 mechanism · (b) n = 1 mechanism · (c) n = −1 redundant constraints · (d) n = 2 two-input mechanism.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A single-input mechanism (n = 1, h = 0) is wanted on six links. Use Grübler\u2019s equation to find the joint count, verify it against the identity 3l − 2j − 4 = 0, and find how many ternary links the design must cast.', solution: [
          'Grübler at n = 1: 3(l − 1) − 2j = 1 with l = 6.',
          'Substitute: 3(5) − 2j = 1 → 15 − 2j = 1.',
          'Solve: 2j = 14 → j = 7 joints.',
          'Check the identity road: 3l − 2j − 4 = 18 − 14 − 4 = 0 ✓ — both forms agree.',
          'Now the ternary census: 7 joints demand 14 pair-ends; six links carry 3t + 2(6 − t) ends where t ternaries ride the chain.',
          'So 3t + 12 − 2t = 14 → t = 2 ternary links (plus four binary).',
          'Hence the design: six links, seven joints, two ternaries — the six-bar that lesson 2’s displacement analysis will ride.',
        ], answer: 'j = 7 · identity 18 − 14 − 4 = 0 holds · exactly 2 ternary links (with 4 binary).' },
        { q: 'Census the slider-crank (frame, crank, connecting rod, slider; three turning pairs and one sliding pair), then argue why fixing the crank or the rod instead of the frame leaves the mobility untouched.', solution: [
          'Name the census: l = 4, and the pairs: three turning + one sliding, all lower → j = 4, h = 0.',
          'Read Kutzbach: n = 3(4 − 1) − 2×4 − 0 = 9 − 8 = 1.',
          'Now the invariance argument: the criterion counts links, lower pairs and higher pairs — it never asks WHICH link is earth.',
          'Fix the crank instead: still l = 4, still 3 turning + 1 sliding, still n = 1 — a different mechanism (the rotary-engine class of lesson 1.3) with the same mobility.',
          'So the sliding pair may change role (the cylinder swings instead of the piston slides) but the census ledger is untouched.',
          'Hence the law: inversion re-aims motion, never mobility — all four slider-crank inversions ride n = 1.',
        ], answer: 'n = 1 on the frame choice — and by the count-invariance law, on every inversion: the formula never asks which link is fixed.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A colleague counts a six-link assembly (two ternary links, four binary links, all turning pairs) as having six joints — one per link — and predicts a two-input mechanism. Audit the count, compute the true joint number, and deliver the correct mobility with its verdict.', solution: [
          'Reject the per-link shortcut at once: joints live where two pair-ends meet, not one per link.',
          'Count ends honestly: 2 ternary × 3 + 4 binary × 2 = 6 + 8 = 14 pair-ends.',
          'Now divide: every turning joint ties exactly two ends → j = 14 ÷ 2 = 7 joints, not 6.',
          'Re-run the mobility with the audited census: n = 3(6 − 1) − 2×7 − 0 = 15 − 14 = 1.',
          'So the assembly is a single-input mechanism — one driver determines it, not two.',
          'Check the Grübler cross-read: 3l − 2j − 4 = 18 − 14 − 4 = 0 ✓ — the six-link with two ternaries is exactly the Grübler-class single-input chain.',
          'Hence the audit: the colleague’s count of 6 joints smuggled in a fake freedom (n would read 15 − 12 = 3); the true census j = 7 gives n = 1, single-input.',
        ], figures: [{ caption: 'The joint-census audit: the ternary link carries three pair-ends and each binary two, so the six-link chain carries 14 ends and 7 joints — the census box totals the ends, divides by two, and reads Grübler n = 1.', svg: tomAS1() }], answer: 'j = 7 (14 ends ÷ 2), n = 3(5) − 2(7) = 1 — a single-input mechanism; the colleague’s count of 6 joints over-credited freedom.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A designer proposes a planar eight-link assembly, all binary links, only turning pairs (h = 0). (a) What mobility does the closed binary loop (j = 8) actually deliver? (b) How many joints does Grübler demand for n = 1, and can eight binary links supply them? (c) How many ternary links must replace binaries to meet the demand, and what is the final census?', solution: [
          'Take (a) first: closed binary loop, l = 8, j = 8 → n = 3(8 − 1) − 2×8 = 21 − 16 = 5.',
          'So the proposal as drawn is a five-input assembly — a free-floating scaffold, no machine at all.',
          'Now (b): Grübler at n = 1 demands 3(7) − 2j = 1 → 2j = 20 → j = 10 joints.',
          'Check supply: eight binary links carry only 16 pair-ends → at most 8 joints — ten is impossible without ternaries.',
          'So (c): let t ternaries replace binaries; ends = 3t + 2(8 − t) = 16 + t; demand ends = 2j = 20 → t = 4.',
          'Verify the final census: 4 ternary + 4 binary → ends 12 + 8 = 20 → j = 10 → n = 21 − 20 = 1 ✓ single-input.',
          'Hence the design correction: four binaries must be re-cast as ternaries (10 joints over 20 ends), or the builder accepts five actuators — the census is the contract between links and joints.',
        ], answer: '(a) n = 5, no machine · (b) j = 10 demanded, 8 binary links max out at 8 · (c) 4 ternary links → ends 20, j = 10, n = 1 single-input.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A ball rolling in its race forms which family BY CONTACT?', options: [
        'lower pair — the ball touches its race over a wide visual area',
        'higher pair — the contact is a point, consuming exactly one degree of freedom',
        'screw pair — rolling and advancing compound into a helix',
        'spherical pair — the ball may rotate about any axis through its centre',
        'no pair at all until a load is applied to seat it',
      ], answer: 1, explain: 'Rolling contact is point contact — the higher-pair signature that enters the Kutzbach ledger as the single −h term. Option 0 mistakes the ball\u2019s visual bulk for contact area; what carries kinematic weight is the touching patch, and it is a point. Option 2 confuses the motion families: a screw pair compounds turn and advance on a helix, which rolling never does. Option 3 answers the by-motion question, not the by-contact question — the three classifications are independent and a full name carries all three. Option 4 forgets that force-closed pairs are pairs for exactly as long as their force lasts.' },
      { q: 'A shaft seated in a footstep bearing under the rotor\u2019s weight turns about its axis and never walks. The constraint is…', options: [
        'completely constrained — the bearing geometry alone forbids the walk',
        'incompletely constrained — the shaft may turn or slide at will',
        'redundantly constrained — the bearing supplies more pairs than the census needs',
        'successfully constrained — geometry permits slide and turn alike, and the load closes what geometry leaves open',
        'unconstrained — a footstep bearing imposes no kinematic condition at all',
      ], answer: 3, explain: 'A circular bore cannot by itself forbid the axial slide — that bare read is the incompletely constrained kind; the footstep design adds the load W pressing the conical end into its cup, so geometry plus force together deliver one definite path: the successful kind. Option 0 credits the shape with work the force does. Option 1 stops at the bare hole and ignores the footstep\u2019s whole purpose. Option 2 borrows the n < 0 census verdict — nothing here is over-paired. Option 4 forgets that the seated cone kills both translations and leaves the turn.' },
      { q: 'On a binary five-loop (five links, five turning pairs) the counting relations read…', options: [
        'l = 2p − 4 gives 5 = 6, so the loop is a sound chain',
        'j = (3l − 4)/2 gives 5 = 5.5 — close enough to build as-is',
        'both relations hold and the loop is a two-input mechanism',
        'the relations simply do not apply to loops of five links',
        'l = 2p − 4 fails (5 against the demanded 6) and the loop is not a chain — Kutzbach agrees at n = 2',
      ], answer: 4, explain: 'The relation demands l = 2×5 − 4 = 6 links for five pairs; five links leave one freedom the pairs cannot eat, and the census confirms: n = 3(4) − 10 = 2 — two inputs, an unconstrained loop. Option 0 misreads an inequality as a pass. Option 1 rounds toward disaster; constraint is not an approximation. Option 2 recites the arithmetic of a different assembly. Option 3 is the coward\u2019s exit — the relations apply to every simple binary loop, and here they simply fail.' },
      { q: 'The Kutzbach census of (l, j, h) = (4, 4, 0) reads…', options: [
        'n = 0 — a structure; weld it and use it as a frame',
        'n = 1 — a single-input mechanism; drive one link and the rest follows',
        'n = 2 — two coordinated inputs are needed',
        'n = −1 — redundant constraints will bind the assembly',
        'n = 3 — the links remain free bodies',
      ], answer: 1, explain: 'n = 3(4 − 1) − 2×4 − 0 = 9 − 8 = 1: one input determines the four-bar — the quadric cycle this chapter\u2019s workshop register rides. Option 0 is the (3,3) triad\u2019s verdict, not this one. Option 2 belongs to the free five-loop. Option 3 belongs to (6,8) — more pairs than freedom requires. Option 4 forgets that fixing one link and adding four pairs was the entire exercise: the freedoms were spent on purpose.' },
      { q: 'Fixing a DIFFERENT link of the same chain to be the frame…', options: [
        'changes which mechanism you get but never the mobility count — the criterion never asked which link you fixed',
        'changes the mobility in proportion to the fixed link\u2019s size',
        'creates a new chain with different pairs altogether',
        'is forbidden — a chain has exactly one legal frame choice',
        'turns the mechanism back into a machine without any power source',
      ], answer: 0, explain: 'Inversion re-aims the mechanism while the Kutzbach ledger stands: the formula counts links, lower pairs and higher contacts, and a change of earth touches none of them — the slider-crank\u2019s four inversions all ride n = 1. Option 1 invents a size law no formula knows. Option 2 confuses relabelling the frame with rewiring the pairs. Option 3 is falsified by the whole inversion family of lesson 1.3. Option 4 mixes the ladder\u2019s rungs — it is power, not frame choice, that makes the machine.' },
    ] },
  ],
}

/* ==================== seat 1.2 (tom102) ==================== */


// seat 1.2 (tom102), ENG RUN 37 (orchestrator staged write after the wave
// died empty — the RUN 33 som901 fallback, completed to full floors),
// theory-of-machines ch.1 'Mechanisms and Inversion' — 'The Four-Bar Family
// and Grashof's Law'. Every number rides pin_check_tm1.py 72/72 ALL GREEN at
// engine truth exactly (C2 Grashof census + transmission stations, the RUN
// 37 adjacency correction on the inversion family), SOURCE_LOG
// eng-tm-ch01-ground, helper family tomB (c102, f102).
// STUDY-NEVER-REPRODUCE absolute: no book sentence, figure or example
// appears here — the carried workshop register 150/60/120/100 is OURS.

// ------------------------------------------------------------------
// helper family tomB — palette c102, font f102 (seat 1.2 only)
// ------------------------------------------------------------------
const c102 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f102 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomBTxt = (x: number, y: number, s: string, size = 13, color = c102.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomBLine = (x1: number, y1: number, x2: number, y2: number, color = c102.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomBCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBDot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomBPoly = (pts: [number, number][], color = c102.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBArrow = (x1: number, y1: number, x2: number, y2: number, color = c102.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomBLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomBBadge = (cx: number, cy: number, label: string): string =>
  tomBCirc(cx, cy, 11, c102.panel, c102.ink, 1.5) + tomBTxt(cx, cy + 3.5, label, 10.5, c102.ink, 'middle', '700')
const tomBPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c102.panel}" stroke="${c102.ink}" stroke-width="1.5"/>` + tomBTxt(cx, y + size + 4, s, size, c102.ink, 'middle', '700')
}
const tomBHalo = (x: number, y: number, s: string, size = 13, color = c102.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomBF1..tomBF6 (all numbers engine-pinned)
// ------------------------------------------------------------------
const tomBF1 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THE CARRIED WORKSHOP FOUR-BAR — 150 / 60 / 120 / 100 MM, TO SCALE', 11.5, c102.ink))
  // ground link with hatching
  g.push(tomBLine(200, 240, 380, 240, c102.ink, 4))
  g.push(tomBLine(216, 240, 210, 248, c102.sep, 1.5))
  g.push(tomBLine(240, 240, 234, 248, c102.sep, 1.5))
  g.push(tomBLine(264, 240, 258, 248, c102.sep, 1.5))
  g.push(tomBLine(288, 240, 282, 248, c102.sep, 1.5))
  g.push(tomBLine(312, 240, 306, 248, c102.sep, 1.5))
  g.push(tomBLine(336, 240, 330, 248, c102.sep, 1.5))
  g.push(tomBLine(360, 240, 354, 248, c102.sep, 1.5))
  g.push(tomBHalo(290, 268, 'ground d = 150 mm', 11))
  // crank (teal), coupler (amber), rocker (teal)
  g.push(tomBLine(200, 240, 250.9, 189.1, c102.teal, 4))
  g.push(tomBLine(250.9, 189.1, 377.3, 120, c102.amber, 4))
  g.push(tomBLine(380, 240, 377.3, 120, c102.teal, 4))
  g.push(tomBHalo(150, 155, 'crank a = 60 mm', 11))
  g.push(tomBHalo(314, 138, 'coupler b = 120 mm', 11))
  g.push(tomBHalo(452, 170, 'rocker c = 100 mm', 11))
  // turning-pair badges
  g.push(tomBBadge(178, 262, '1'))
  g.push(tomBBadge(224, 178, '2'))
  g.push(tomBBadge(400, 105, '3'))
  g.push(tomBBadge(402, 262, '4'))
  g.push(tomBDot(200, 240, c102.ink, 3.5))
  g.push(tomBDot(250.9, 189.1, c102.ink, 3.5))
  g.push(tomBDot(377.3, 120, c102.ink, 3.5))
  g.push(tomBDot(380, 240, c102.ink, 3.5))
  g.push(tomBTxt(350, 320, 'four turning pairs (badged 1–4) · the ground link fixed · mobility n = 1', 11.5, c102.tealInk))
  g.push(tomBTxt(350, 338, 'every number in this lesson rides this one register', 10.5, c102.mid))
  return tomBSvg(700, 360, 'The carried workshop four-bar drawn to scale: a 150 mm ground with hatching, a 60 mm crank, a 120 mm amber coupler and a 100 mm rocker, the four turning pairs marked with numbered badges, mobility one.', g)
}

const tomBF2 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'GRASHOF’S TEST ON THE CARRIED REGISTER — s + l ≤ p + q', 11.5, c102.ink))
  g.push(tomBRect(100, 80, 420, 34, c102.teal))
  g.push(tomBTxt(112, 102, 's + l = 60 + 150 = 210 mm', 11.5, c102.white, 'start', '700'))
  g.push(tomBRect(100, 150, 440, 34, c102.amber))
  g.push(tomBTxt(112, 172, 'p + q = 100 + 120 = 220 mm', 11.5, c102.white, 'start', '700'))
  g.push(tomBRect(520, 150, 20, 34, c102.panel, c102.ink, 1.2))
  g.push(tomBPill(585, 120, 'MARGIN 10 mm', 11))
  g.push(tomBPill(350, 225, 'TEST: 210 ≤ 220 · PASS', 12))
  g.push(tomBTxt(350, 262, 'shortest + longest vs the other two — the family constitution', 11, c102.mid))
  return tomBSvg(700, 290, 'Grashof test strip: a teal bar of 210 mm for shortest plus longest against an amber bar of 220 mm for the other pair, with the 10 mm margin block marked and a pass verdict pill.', g)
}

const tomBF3 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THE INVERSION FAMILY — FIX EACH LINK, READ THE MECHANISM', 11.5, c102.ink))
  const panel = (cx: number, head: string, fixedLen: number, pillTxt: string, hint: string): void => {
    g.push(tomBRect(cx - 80, 55, 160, 225, 'none', c102.sep, 1.2, 8))
    g.push(tomBTxt(cx, 78, head, 10.5, c102.tealInk, 'middle', '700'))
    const x1 = cx - fixedLen / 2
    const x2 = cx + fixedLen / 2
    g.push(tomBLine(x1, 190, x2, 190, c102.ink, 5))
    g.push(tomBLine(x1 + 8, 190, x1 + 2, 198, c102.sep, 1.5))
    g.push(tomBLine(x1 + 22, 190, x1 + 16, 198, c102.sep, 1.5))
    g.push(tomBLine(x2 - 8, 190, x2 - 14, 198, c102.sep, 1.5))
    g.push(tomBLine(x1, 190, cx - 22, 132, c102.teal, 3))
    g.push(tomBLine(cx - 22, 132, cx + 28, 142, c102.teal, 2.5))
    g.push(tomBLine(cx + 28, 142, x2, 190, c102.teal, 3))
    g.push(tomBDot(x1, 190, c102.ink, 3.5))
    g.push(tomBDot(x2, 190, c102.ink, 3.5))
    g.push(tomBDot(cx - 22, 132, c102.ink, 3.5))
    g.push(tomBDot(cx + 28, 142, c102.ink, 3.5))
    g.push(tomBPill(cx, 228, pillTxt, 10.5))
    g.push(tomBTxt(cx, 262, hint, 9.5, c102.mid))
  }
  panel(105, 'FIX THE CRANK', 34, 'DOUBLE CRANK', 'both arms turn fully — coupling rod')
  panel(285, 'FIX THE GROUND', 76, 'CRANK ROCKER', 'the carried mechanism itself')
  panel(465, 'FIX THE COUPLER', 62, 'CRANK ROCKER', 'the shortest rides as crank again')
  panel(645, 'FIX THE ROCKER', 52, 'DOUBLE ROCKER', 'the coupler spins, both arms swing')
  g.push(tomBTxt(350, 300, 'the adjacency law: fix the shortest → double crank · fix a neighbour of the shortest → crank-rocker · fix the opposite link → double rocker', 10, c102.tealInk))
  return tomBSvg(700, 320, 'The inversion family in four panels: fixing the crank gives a double crank, fixing the ground gives the carried crank-rocker, fixing the coupler gives a second crank-rocker, and fixing the rocker gives a double rocker with a spinning coupler.', g)
}

const tomBF4 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THREE STRUCTURAL ROLES THE FOUR-BAR FAMILY PLAYS', 11.5, c102.ink))
  // panel A — beam engine
  g.push(tomBPoly([[52, 100], [52, 116], [68, 108]], c102.ink, 2, c102.panel))
  g.push(tomBLine(60, 100, 180, 160, c102.teal, 3.5))
  g.push(tomBDot(60, 100, c102.ink, 4))
  g.push(tomBLine(180, 160, 231.6, 171.6, c102.amber, 3))
  g.push(tomBCirc(250, 190, 26, 'none', c102.ink, 2.5))
  g.push(tomBDot(250, 190, c102.ink, 3))
  g.push(tomBDot(231.6, 171.6, c102.red, 3.5))
  g.push(tomBPill(120, 218, 'BEAM = ROCKER', 10))
  g.push(tomBTxt(120, 245, 'BEAM ENGINE', 12, c102.ink, 'middle', '700'))
  g.push(tomBTxt(120, 264, 'rotary ↔ reciprocating through the beam', 9.5, c102.mid))
  g.push(tomBLine(235, 55, 235, 275, c102.sep, 1.2, '5 4'))
  // panel B — locomotive coupling rod
  g.push(tomBCirc(300, 150, 34, 'none', c102.ink, 2.5))
  g.push(tomBCirc(400, 150, 34, 'none', c102.ink, 2.5))
  g.push(tomBDot(300, 150, c102.ink, 3))
  g.push(tomBDot(400, 150, c102.ink, 3))
  g.push(tomBDot(300, 162, c102.red, 3.5))
  g.push(tomBDot(400, 162, c102.red, 3.5))
  g.push(tomBLine(300, 162, 400, 162, c102.amber, 4))
  g.push(tomBLine(258, 190, 442, 190, c102.ink, 3))
  g.push(tomBLine(270, 190, 264, 198, c102.sep, 1.5))
  g.push(tomBLine(294, 190, 288, 198, c102.sep, 1.5))
  g.push(tomBLine(318, 190, 312, 198, c102.sep, 1.5))
  g.push(tomBLine(342, 190, 336, 198, c102.sep, 1.5))
  g.push(tomBLine(366, 190, 360, 198, c102.sep, 1.5))
  g.push(tomBLine(390, 190, 384, 198, c102.sep, 1.5))
  g.push(tomBLine(414, 190, 408, 198, c102.sep, 1.5))
  g.push(tomBLine(438, 190, 432, 198, c102.sep, 1.5))
  g.push(tomBPill(350, 218, 'DOUBLE CRANK', 10))
  g.push(tomBTxt(350, 245, 'COUPLING ROD', 12, c102.ink, 'middle', '700'))
  g.push(tomBTxt(350, 264, 'one driver, two driven axles in phase', 9.5, c102.mid))
  g.push(tomBLine(465, 55, 465, 275, c102.sep, 1.2, '5 4'))
  // panel C — Watt's indicator
  g.push(tomBPoly([[512, 200], [512, 216], [528, 208]], c102.ink, 2, c102.panel))
  g.push(tomBPoly([[612, 200], [612, 216], [628, 208]], c102.ink, 2, c102.panel))
  g.push(tomBLine(520, 200, 555, 130, c102.teal, 3))
  g.push(tomBLine(555, 130, 620, 200, c102.teal, 3))
  g.push(tomBDot(520, 200, c102.ink, 3.5))
  g.push(tomBDot(620, 200, c102.ink, 3.5))
  g.push(tomBLine(560, 147, 610, 153, c102.teal, 1.8, '5 4'))
  g.push(tomBDot(585, 150, c102.red, 4))
  g.push(tomBPill(580, 218, 'COUPLER POINT', 10))
  g.push(tomBTxt(580, 245, 'WATT’S INDICATOR', 12, c102.ink, 'middle', '700'))
  g.push(tomBTxt(580, 264, 'the red point traces an approximate straight line', 9.5, c102.mid))
  return tomBSvg(700, 285, 'Three structural roles: the beam engine with its rocker beam and crank, the locomotive coupling rod as the double-crank inversion joining two wheels, and Watt’s indicator where a coupler point traces an approximate straight line.', g)
}

const tomBF5 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THE TWO TRANSMISSION STATIONS — CRANK COLLINEAR WITH GROUND, DRAWN TO SCALE', 11.5, c102.ink))
  // station 1: B(292,270) D(400,270) C(375.3,152.6), scale 1.2 px/mm
  g.push(tomBLine(292, 270, 400, 270, c102.ink, 2.5, '6 4'))
  g.push(tomBLine(292, 270, 375.3, 152.6, c102.amber, 3.5))
  g.push(tomBLine(375.3, 152.6, 400, 270, c102.teal, 3.5))
  g.push(tomBDot(292, 270, c102.ink, 3.5))
  g.push(tomBDot(375.3, 152.6, c102.ink, 3.5))
  g.push(tomBDot(400, 270, c102.ink, 3.5))
  g.push(tomBPill(330, 108, 'μ₁ = 47.2214423°', 11))
  g.push(tomBTxt(236, 296, 'STATION 1 — g = d − a = 90 mm', 11, c102.tealInk, 'middle', '700'))
  g.push(tomBTxt(236, 312, 'the coupler-rocker triangle is roomy', 9.5, c102.mid))
  // station 2: B2(388,270) D2(640,270) C2(526.6,230.9)
  g.push(tomBLine(388, 270, 640, 270, c102.ink, 2.5, '6 4'))
  g.push(tomBLine(388, 270, 526.6, 230.9, c102.amber, 3.5))
  g.push(tomBLine(526.6, 230.9, 640, 270, c102.teal, 3.5))
  g.push(tomBDot(388, 270, c102.ink, 3.5))
  g.push(tomBDot(526.6, 230.9, c102.ink, 3.5))
  g.push(tomBDot(640, 270, c102.ink, 3.5))
  g.push(tomBPill(527, 175, 'line angle 145.1683008°', 11))
  g.push(tomBPill(527, 205, 'ACUTE 34.8316992°', 10.5))
  g.push(tomBTxt(514, 296, 'STATION 2 — g = d + a = 210 mm', 11, c102.amber, 'middle', '700'))
  g.push(tomBTxt(514, 312, 'the triangle lies nearly flat', 9.5, c102.mid))
  g.push(tomBTxt(350, 345, 'μ_min = 34.8316992° < 40° — the guideline FAILS on this register', 11.5, c102.red, 'middle', '700'))
  return tomBSvg(700, 370, 'The two transmission stations drawn to scale: at station one the coupler-rocker triangle is roomy and the angle reads 47.2214423 degrees, at station two the triangle lies nearly flat with interior angle 145.1683008 degrees and acute read 34.8316992 degrees, below the 40 degree guideline.', g)
}

const tomBF6 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THE NON-GRASHOF COUSIN — SWAP ONE LINK AND THE FAMILY DIES', 11.5, c102.ink))
  g.push(tomBRect(100, 80, 520, 34, c102.red))
  g.push(tomBTxt(112, 102, 's + l = 60 + 200 = 260 mm', 11.5, c102.white, 'start', '700'))
  g.push(tomBRect(100, 140, 500, 34, c102.panel, c102.ink, 1.2))
  g.push(tomBTxt(112, 162, 'p + q = 100 + 150 = 250 mm', 11.5, c102.ink, 'start', '700'))
  g.push(tomBPill(350, 190, 'TEST: s + l = 260 > p + q = 250', 11))
  g.push(tomBPill(350, 225, 'TRIPLE ROCKER AT EVERY GROUND CHOICE', 12))
  g.push(tomBTxt(350, 262, 'no ground choice rescues it — every inversion merely swings', 10.5, c102.mid))
  return tomBSvg(700, 290, 'The non-Grashof cousin strip: a red bar of 260 mm for shortest plus longest overrunning the 250 mm panel bar of the other two, with the failed test and the triple-rocker verdict pills.', g)
}

// ------------------------------------------------------------------
// solution figures tomBS1..tomBS2 (exercise solutions)
// ------------------------------------------------------------------
const tomBS1 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THE GRASHOF DECK FOR 75 / 160 / 110 / 130 MM — MARGIN 5', 11.5, c102.ink))
  g.push(tomBRect(100, 80, 470, 34, c102.teal))
  g.push(tomBTxt(112, 102, 's + l = 75 + 160 = 235 mm', 11.5, c102.white, 'start', '700'))
  g.push(tomBRect(100, 150, 480, 34, c102.amber))
  g.push(tomBTxt(112, 172, 'p + q = 110 + 130 = 240 mm', 11.5, c102.white, 'start', '700'))
  g.push(tomBRect(570, 150, 10, 34, c102.panel, c102.ink, 1.2))
  g.push(tomBPill(620, 120, 'MARGIN 5 mm', 11))
  g.push(tomBPill(290, 225, 'CRANK-ROCKER', 12))
  g.push(tomBTxt(560, 232, 'margin 5 mm — thin; widen before shipping', 10.5, c102.mid, 'middle'))
  return tomBSvg(700, 270, 'Grashof deck for the new register: a teal 235 mm bar inside an amber 240 mm bar with the 10 pixel margin block marked, the crank-rocker verdict pill and a thin-margin caution.', g)
}

const tomBS2 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(350, 22, 'THE μ_min TRIANGLE AND ITS SUPPLEMENT CONSTRUCTION — STATION 2, g = 210 mm', 11.5, c102.ink))
  // triangle B(150,240) D(430,240) C(270.1,160.5) at 1 px/mm
  g.push(tomBLine(150, 240, 430, 240, c102.ink, 2.5, '6 4'))
  g.push(tomBLine(150, 240, 270.1, 160.5, c102.amber, 3.5))
  g.push(tomBLine(270.1, 160.5, 430, 240, c102.teal, 3.5))
  g.push(tomBDot(150, 240, c102.ink, 3.5))
  g.push(tomBDot(270.1, 160.5, c102.ink, 3.5))
  g.push(tomBDot(430, 240, c102.ink, 3.5))
  // coupler line extended beyond C (dashed) for the exterior supplement
  const ext = { x: 270.1 - (150 - 270.1) * 0.42, y: 160.5 - (240 - 160.5) * 0.42 }
  g.push(tomBLine(270.1, 160.5, ext.x, ext.y, c102.amber, 1.8, '4 4'))
  g.push(tomBPill(205, 95, 'interior 145.1683008°', 11))
  g.push(tomBPill(350, 105, 'ACUTE 34.8316992° = μ_min', 11))
  g.push(tomBTxt(290, 275, 'between the rocker line and the coupler LINE EXTENDED — the acute read the 40° guideline judges', 10.5, c102.tealInk))
  g.push(tomBTxt(290, 295, 'B–C = coupler 120 · C–D = rocker 100 · B–D = g 210 (dashed) — drawn to scale', 10, c102.mid))
  return tomBSvg(700, 320, 'The station-two triangle drawn to scale with the obtuse interior angle 145.1683008 degrees at the coupler-rocker corner, the coupler line extended dashed, and the acute supplement 34.8316992 degrees marked as the honest transmission read.', g)
}

export const lessonTom102: Lesson = {
  id: 'tom-four-bar-family-grashof-law',
  number: '1.2',
  title: 'The Four-Bar Family and Grashof\u2019s Law',
  concepts: ['four-bar chain', 'quadric cycle', 'crank', 'rocker', 'coupler', "Grashof's law", 'inversion family', 'transmission angle', 'double rocker'],
  objectives: [
    'Name the four links of the four-bar chain by their roles and draw the carried workshop register to scale.',
    'Apply Grashof\u2019s law as the family\u2019s constitution: s + l \u2264 p + q, with the margin read as a design number.',
    'Read the inversion family census honestly: which link is fixed decides crank-rocker, double crank or double rocker \u2014 and a non-Grashof chain is a triple rocker at every choice.',
    'Judge the family\u2019s quality with the transmission angle at the two crank-collinear stations and act on the honest verdict.',
  ],
  prerequisites: ['tom-kinematic-pairs-and-chains'],
  sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Quadric Cycle: Four Links, Four Pairs, One Family' },
    { kind: 'para', text: 'Lesson 1.1 ended by admitting only one pure-binary chain: four links closed by four turning pairs, the quadric cycle. This lesson earns that admission — the four-bar is not merely the simplest chain but the most PROLIFIC one, the chassis on which a century of mechanism design was built. Name its links by role. The fixed link is the frame, the earth every motion is measured against. The link that rotates through a full revolution relative to the frame is the crank. The link that merely swings back and forth through an arc is the rocker. And the floating link that joins crank to rocker, translating and rotating at once, is the coupler — the member whose complex motion is the four-bar\u2019s whole analytic charm.' },
    { kind: 'figure', caption: 'Figure 1 — the carried workshop four-bar drawn to scale (1.2 px per mm): ground 150 mm, crank 60 mm, coupler 120 mm amber, rocker 100 mm, the four turning pairs badged 1 to 4, mobility n = 1. Every number in this lesson rides this one register.', svg: tomBF1() },
    { kind: 'para', text: 'The register this book carries is a workshop four-bar: ground d = 150 mm, input crank a = 60 mm, coupler b = 120 mm, rocker c = 100 mm. These four numbers are the lesson\u2019s engine — the Grashof margin, the inversion census, the transmission angles, every verdict below computes from them and nothing else. Notice at once the role assignment: the SHORTEST link (60) is the input crank, adjacent to the LONGEST (150) on the frame. That adjacency will decide the family\u2019s inversions below, and it is exactly where a careless textbook rule — fix the longest, get a double rocker — goes wrong. The honest rule reads adjacency, and this register is its best teacher.' },
    { kind: 'para', text: 'Why does the four-bar deserve a whole lesson before any analysis? Because it is simultaneously the textbook\u2019s simplest constrained chain and the designer\u2019s richest palette: change which link is earth and you get four different machines; change one length and you cross from one family into another. Every classification question the examination asks — Grashof tests, inversion families, transmission quality — is a question about THIS chain with different numbers filled in. Learn it once with our register and every variant is arithmetic.' },

    { kind: 'para', text: 'A note on scale before the law: Figure 1 is drawn honestly \u2014 1.2 pixels per millimetre, every link at its true relative length, the crank visibly the shortest member and the ground visibly the longest. That honesty is not decoration. The transmission stations later in the lesson are judged by how the coupler-rocker triangle FLATTENS, and a distorted drawing flattens dishonestly. Every figure in this chapter is computed, not sketched: the coordinates come from the register\u2019s law of cosines exactly as the numbers do. When a drawing and a formula disagree here, it is a bug \u2014 never a convention.' },
    { kind: 'terms', items: [
      { term: 'Quadric cycle', def: 'The four-link, four-turning-pair chain \u2014 the only pure-binary chain lesson 1.1\u2019s relations admit, and the chassis of this lesson.' },
      { term: 'Crank', def: 'The link that completes full revolutions relative to the frame; in a Grashof chain only the shortest can play it.' },
      { term: 'Rocker', def: 'A grounded link that merely swings through an arc \u2014 its sweep is bounded by the coupler-rocker triangle closing.' },
      { term: 'Coupler', def: 'The floating link joining crank to rocker; its points trace the family\u2019s richest curves, including Watt\u2019s approximate straight lines.' },
      { term: 'Change point', def: 'The boundary pose s + l = p + q where the family guarantee wobbles \u2014 collinear, jam-prone, branch-flipping; designs keep a margin away from it.' },
    ] },
    { kind: 'heading', text: 'Grashof\u2019s Law: the Family\u2019s Constitution' },
    { kind: 'para', text: 'Sort the register\u2019s four lengths: s = 60, l = 150, and the middle pair p = 100, q = 120. Grashof\u2019s law states the constitution of the family: the shortest link plus the longest link must not exceed the sum of the remaining two — s + l ≤ p + q — for ANY link to be able to turn continuously relative to the others. Read ours: s + l = 60 + 150 = 210, and p + q = 100 + 120 = 220; 210 ≤ 220 holds, with a margin of 10 mm. The register is a Grashof chain, and the margin is a design number, not a formality: the thinner the margin, the closer the mechanism lives to its change-point — the collinear dead pose where the family\u2019s guarantee wobbles.' },
    { kind: 'figure', caption: 'Figure 2 — the Grashof test strip: the 210 mm shortest-plus-longest bar against the 220 mm bar of the other two, the 10 mm margin block marked, the PASS verdict seated. The margin is the design\u2019s distance from the change-point.', svg: tomBF2() },
    { kind: 'para', text: 'Why should four lengths decide rotation? Sketch the mechanism at the pose where crank and ground lie collinear — the pose Figure 5 will draw to scale. In a Grashof chain that pose is REACHABLE but never blocking: the shortest link\u2019s circle sweeps through it cleanly, because the two sums guarantee the coupler-rocker triangle still assembles with room to spare. In a non-Grashof chain the same pose jams: the long link\u2019s sweep demands a triangle whose sides cannot close, the assembly locks, and no link can complete a revolution. The inequality is triangle-closeness wearing algebra\u2019s coat — which is why it survives every ground choice unchanged: the four lengths, and hence the sums, do not care which link you nail down.' },
    { kind: 'para', text: 'The margin deserves one more sentence of design reading, because examinations price it and workshops price it harder. A 10 mm margin on a 210 mm demand is roughly a five percent cushion \u2014 the register tolerates wear, thermal growth and manufacturing slop before its guarantee wobbles. A 50 mm margin (the pump register of exercise 6 below) is a different design philosophy: bulky, forgiving, change-point-proof. Neither is wrong; the margin is where the designer\u2019s intent becomes visible in four lengths. When you inherit a mechanism, read the margin first \u2014 it tells you how much of the original designer\u2019s caution survived into your hands.' },
    { kind: 'callout', tone: 'theorem', title: 'Grashof\u2019s law, read with its boundary', text: 's + l < p + q: a proper Grashof chain — the shortest link rotates relative to every other link. s + l = p + q: the change-point case — the guarantee holds at the boundary but the mechanism passes through a dead-collinear pose where it can jam or flip branch. s + l > p + q: non-Grashof — a triple rocker, no link completes a revolution at any ground choice. The carried register sits 10 mm inside the proper zone.' },

    { kind: 'heading', text: 'The Inversion Family: Fix Each Link in Turn' },
    { kind: 'para', text: 'Lesson 1.1\u2019s inversion door now opens on a concrete chain. The quadric cycle has four links, so it yields four mechanisms — one per ground choice. The family law is a rule of ADJACENCY: fix the shortest link and both remaining turning links rotate fully — a double crank; fix a link ADJACENT to the shortest and the shortest keeps its full rotation as the input crank while the other grounded link merely swings — a crank-rocker; fix the link OPPOSITE the shortest and the shortest spins as the floating coupler while BOTH grounded links swing — a double rocker. Note carefully what the rule does NOT say: it never mentions the longest link. The classic shorthand \u2018fix the longest and you get a double rocker\u2019 is true only when the shortest and longest happen to sit opposite in the cycle — our register is precisely the counterexample, with crank adjacent to ground.' },
    { kind: 'para', text: 'One reading discipline before the census: the adjacency rule is about PIN adjacency, not label similarity. Two links are neighbours in the cycle when they share a turning pair \u2014 crank with ground at pin 1, crank with coupler at pin 2, coupler with rocker at pin 3, rocker with ground at pin 4. Drawing the cycle as a labelled quadrilateral (Figure 1\u2019s badged pins) makes the neighbourhoods visible at a glance, and the census below is just the adjacency table read four times. Students who skip the drawing guess; students who draw it read.' },
    { kind: 'para', text: 'The census also explains a vocabulary trap in older books. Some texts name the inversions by the NEW mechanism\u2019s ground \u2014 \u201cthe crank-rocker inversion\u201d meaning the carried register itself \u2014 while others name them by WHICH LINK WAS ADDED to the earth. When a paper says \u201cinvert by fixing the coupler\u201d, it means the coupler becomes the frame and the old frame joins the moving links; nothing is detached, nothing is rewired, only the earth\u2019s name changes. Our census states the operation in exactly that form for all four choices, so no reading of the terms can shuffle the verdicts.' },
    { kind: 'figure', caption: 'Figure 3 — the inversion family in four panels, the fixed link drawn thick with hatching: fix the crank → double crank; fix the ground → the carried crank-rocker itself; fix the coupler → a second crank-rocker; fix the rocker → a double rocker whose coupler spins. The adjacency law sits beneath.', svg: tomBF3() },
    { kind: 'para', text: 'Walk the census on the carried register. Fix the crank (60): the shortest is itself grounded — double crank, and its structural role is the locomotive coupling rod, one driving axle dragging its twin in perfect phase. Fix the ground (150): the shortest is adjacent (the crank-ground pair shares pin 1) — this is the carried mechanism itself, a crank-rocker. Fix the coupler (120): the shortest is adjacent again (the crank-coupler pin) — a second crank-rocker, geometrically distinct but the same family. Fix the rocker (100): the shortest now sits OPPOSITE the frame — a double rocker, the class where the coupler spins through full circles while both grounded arms merely swing. Two crank-rockers, one double crank, one double rocker: the family\u2019s whole population, read honestly from adjacency.' },
    { kind: 'para', text: 'Count what the census cost: nothing. No link was cut, no pair was reamed, no pin was moved \u2014 the four inversions are four NAMES for one geometry. This is why inversion is the examination\u2019s favourite discriminator: it tests whether you hold the chain\u2019s structure separate from its grounding. The mobility count n = 1 rode every choice (lesson 1.1\u2019s invariance law), and the family name was all that moved. A designer who internalises this starts sketching inversions before hardware: the same four bars, drawn once, priced four times.' },
    { kind: 'para', text: 'The structural roles deserve their row in the story. The beam engine — Newcomen to Watt — rocks a heavy beam through the rocker role while a flywheel crank takes the rotation out the other side: a crank-rocker read backwards, rotary and reciprocating trading places through the beam. The locomotive coupling rod is the double crank: two equal cranks joined by a rod, one axle powered, both turning in phase. Watt\u2019s indicator exploits the coupler\u2019s weird talent: a point ON the coupler of a well-chosen four-bar traces an approximate straight line — the working principle of his steam-gauge indicator and, in bigger forms, the linkwork that walked early machinery through straight-line motions. Three roles, one chain, zero new hardware.' },
    { kind: 'table', caption: 'The inversion census of the carried register, one row per ground choice \u2014 the family from the adjacency law, the role where history supplied one.', head: ['Fixed link', 'Length', 'Shortest sits', 'Family', 'Structural role'], rows: [
      ['Crank', '60 mm', 'itself grounded', 'double crank', 'locomotive coupling rod'],
      ['Ground', '150 mm', 'adjacent (pin 1)', 'crank-rocker', 'the carried workshop mechanism'],
      ['Coupler', '120 mm', 'adjacent (pin 2)', 'crank-rocker', '\u2014'],
      ['Rocker', '100 mm', 'opposite', 'double rocker', 'rotating-coupler class'],
    ] },
    { kind: 'figure', caption: 'Figure 4 — three structural roles drawn as our own schematics: the beam engine (beam = rocker, pin marked red on the crank), the locomotive coupling rod (double crank, pins in phase), and Watt\u2019s indicator (the red coupler point riding its approximate straight-line trace).', svg: tomBF4() },
    { kind: 'para', text: 'Then the family\u2019s dark twin. Replace the coupler\u2019s 120 with a 200: the set 60/200/100/150 now reads s + l = 60 + 200 = 260 against p + q = 100 + 150 = 250 — the law FAILS by 10 mm. Nothing else changed: same pin count, same mobility n = 1 (Kutzbach never asked about lengths), yet the mechanism is now a triple rocker. Run all four ground choices — the result is the same at every one, because the failing inequality belongs to the LENGTHS, not to any choice of earth. Every link swings; none turns. One length out of four, swapped, and the family\u2019s whole constitution evaporates.' },
    { kind: 'figure', caption: 'Figure 5 — the non-Grashof cousin strip: the cousin set 60/200/100/150 with s + l = 260 overrunning p + q = 250 by 10 mm, the failed test and the triple-rocker verdict seated. The failure rides the lengths, so every ground choice inherits it.', svg: tomBF6() },

    { kind: 'heading', text: 'The Transmission Angle: the Family\u2019s Quality Gauge' },
    { kind: 'para', text: 'Passing Grashof earns the right to move; it does not earn the right to move WELL. The quality gauge is the transmission angle μ: the angle between the coupler and the output rocker at any pose. Force flows from crank through coupler into rocker, and the coupler\u2019s push is most effective when the angle is fat — near 90°, where the transmitted force splits cleanly into the rocker\u2019s turning component. As μ thins toward 0° or swells toward 180°, the turning component dies and the joints carry the load without turning the output. The conventional guideline: keep μ above 40° (some designers price 50°) throughout the motion. The whole art is that μ is worst at two specific, findable poses.' },
    { kind: 'para', text: 'Why trust the collinear stations as the WORST and not merely as convenient? Because between them the triangle (b, c, g) varies monotonically: g grows from d − a to d + a as the crank sweeps, the angle opposite g thins from its fattest to its thinnest, and no interior pose beats the endpoints. The claim is checkable in one line per pose, but the check is unnecessary \u2014 the triangle\u2019s monotone growth does it for free. This is the quiet luxury of a four-bar: its quality gauge has exactly two candidates, both computable, both drawable.' },
    { kind: 'para', text: 'Those poses are the two stations where crank and ground lie COLLINEAR — crank folded back onto the ground line (overlap station, g = d − a) or stretched out along it (extended station, g = d + a). At either pose the four-bar degenerates into a single triangle: coupler b and rocker c as two sides, the collinear distance g as the third. The law of cosines then hands over the angle opposite g — which IS the angle between coupler and rocker: cos μ = (b² + c² − g²)/(2bc). Our register: station 1 at g = 150 − 60 = 90 mm; station 2 at g = 150 + 60 = 210 mm.' },
    { kind: 'figure', caption: 'Figure 6 — the two transmission stations drawn to scale: at station 1 (g = 90) the coupler-rocker triangle is roomy and μ₁ reads 47.2214423°; at station 2 (g = 210) the triangle lies nearly flat, the interior angle reads 145.1683008°, and the acute transmission read is its supplement 34.8316992° — below the 40° guideline.', svg: tomBF5() },
    { kind: 'example', title: 'Worked example — the full quality read on the carried register', steps: [
      'Sort the register: s = 60, l = 150, p = 100, q = 120 mm.',
      'Grashof: s + l = 210, p + q = 220, 210 ≤ 220 holds — margin 10 mm, a proper Grashof chain.',
      'Family: the shortest is the input crank, adjacent to the frame — crank-rocker, mobility n = 1.',
      'Station 1 (overlap): g = d − a = 90 mm; cos μ = (120² + 100² − 90²)/(2×120×100) = 16300/24000 = 0.6791667 → μ₁ = 47.2214423° — comfortably above the 40° guideline.',
      'Station 2 (extended): g = d + a = 210 mm; cos μ = (14400 + 10000 − 44100)/24000 = −19700/24000 = −0.8208333.',
      'The negative cosine says the interior angle is obtuse: the law of cosines returns 145.1683008° as the angle between coupler and rocker INSIDE the triangle.',
      'The transmission read is the ACUTE angle the coupler makes with the rocker — the supplement: 180° − 145.1683008° = 34.8316992°.',
      'Verdict: μ_min = 34.8316992° < 40° — the carried geometry FAILS the guideline at the extended station; the honest fixes are to shorten the ground or rebalance the rocker/coupler split, then re-read the stations.',
    ], answer: 'μ_min = 34.8316992° — an honest FAIL against the 40° guideline, priced and located at station 2.' },
    { kind: 'para', text: 'The example\u2019s last two steps carry the lesson\u2019s discipline. The law of cosines returns an OBTUSE angle at station 2 because the triangle\u2019s interior genuinely is obtuse — but the transmission angle\u2019s effectiveness argument cares only about the acute angle between the coupler\u2019s line and the rocker\u2019s line (a force line has no inside and outside). Taking 145.1683008° at face value would flatter the mechanism past its real weakness; taking the supplement 34.8316992° prices it honestly. Design verdicts live or die on such reading discipline — a failed guideline is not a shame to hide but a number to act on: shorten the ground, or hand the rocker a fatter share of the coupler\u2019s reach, and the stations re-read in minutes.' },
    { kind: 'list', items: [
      'Shorten the ground: station 2\u2019s g falls with it, the triangle fattens, and \u2014 the redesign exercise shows \u2014 10 mm of ground buys the whole pass.',
      'Rebalance the rocker/coupler split: a longer rocker (or shorter coupler) fattens the angle opposite g without touching the stations\u2019 g values.',
      'Trim the crank: a shorter a pulls both stations toward each other (g = d \u00b1 a), shrinking the spread the triangle must survive.',
      'Accept the read and manage it: limit the crank\u2019s duty cycle near station 2, or add a flywheel \u2014 an engineering judgement, never a silent one.',
    ] },
    { kind: 'para', text: 'Each lever is arithmetic before it is metal: the levers change the LENGTHS, the lengths change the triangle, the triangle changes the read \u2014 and the two stations re-price in one line of law of cosines each. That is the transmission angle\u2019s real gift to the designer: not a pass/fail stamp but a sensitivity map. The guideline\u2019s 40\u00b0 is convention, the margin you keep above it is judgement, and the register\u2019s honest 34.8316992\u00b0 is exactly the kind of number judgement is for.' },
    { kind: 'callout', tone: 'warn', title: 'The supplement trap', text: 'cos μ negative does NOT mean the mechanism fails at that pose — it means the triangle\u2019s interior angle exceeded 90°. The transmission angle is by convention the ACUTE angle between the two link lines; when the law of cosines hands you an obtuse interior angle, subtract from 180° and judge the supplement. Examinations set this trap every year, and Figure 6\u2019s station 2 is exactly its shape.' },
    { kind: 'callout', tone: 'exam', title: 'GATE pricing of this lesson', text: 'Grashof classification questions (given four lengths, name the family after each ground choice) and transmission-angle computations (law of cosines at the collinear stations) are priced topics in GATE 2026 ME Section 2. The adjacency subtlety — shortest adjacent to the frame versus opposite — is the discriminator the papers exploit: the carried register\u2019s own census (two crank-rockers, one double crank, one double rocker) is the shape their distractors are built against. Displacement analysis of this same register follows in chapter 2.' },
    { kind: 'para', text: 'One habit binds the lesson\u2019s three instruments together: sort the lengths, ground a link, judge the read. Grashof\u2019s sums answer CAN it turn; the adjacency census answers WHICH family it turns as; the transmission stations answer HOW WELL it turns while doing it. Three questions, three instruments, one register \u2014 and every examination question of this section is one of the three with fresh numbers. The exercises below run all three instruments across five new registers; work them with the sketches drawn, because the adjacency law reads pins, and pins live in drawings.' },
    { kind: 'para', text: 'The chapter\u2019s first half closes here: vocabulary (1.1), family (this lesson) — and the machine that rides the family, the slider-crank, opens next lesson with its own four inversions and its quick-return timing engine. The register you have watched fail its 40° guideline rides into those lessons too, unhidden: honest numbers, even unflattering ones, are the only ones this book carries.' },
    { kind: 'para', text: 'Study the figures before the prose when you revise: Figure 1 pins the register, Figure 2 the margin, Figure 3 the census, Figure 4 the roles, Figure 6 the stations \u2014 five pictures that carry the whole lesson\u2019s skeleton, with the prose supplying the reasons. The examination rewards exactly this fluency: a candidate who can redraw the collinear stations from memory has already priced the supplement trap before reading the question. Draw boldly, measure honestly, and let the four lengths do the talking.' },
    { kind: 'exercises', title: 'Exercises — the family read on fresh registers', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four links of a four-bar by role, and state in one sentence what distinguishes a crank from a rocker.', solution: [
          'Name them against the frame: frame (the fixed earth), crank, coupler, rocker.',
          'The crank completes full revolutions relative to the frame; the rocker only swings through an arc and returns.',
          'Check the roles ride the geometry, not the drawing: the same physical link is a crank in one inversion and a rocker in another once a different link is grounded.',
          'Hence the roster: frame · crank (full turn) · coupler (floats, joins the two grounded links) · rocker (arc only).',
        ], answer: 'Frame · crank (revolves) · coupler (floating connector) · rocker (oscillates) — revolve versus swing is the distinction.' },
        { q: 'State Grashof\u2019s law and apply it to the set 40/120/70/90 mm (links in any order). What caution does the read carry?', solution: [
          'The law: s + l ≤ p + q for any link to turn continuously relative to the others.',
          'Sort: s = 40, l = 120, p = 70, q = 90.',
          'Read: s + l = 160 and p + q = 160 — 160 ≤ 160 holds at the boundary.',
          'Now the caution: equality is the change-point case — the mechanism passes a dead-collinear pose where the coupler and rocker align and the branch can flip or jam.',
          'Hence: technically Grashof (margin 0), practically a design to avoid — a proper margin is the safety the boundary cannot give.',
        ], answer: '160 ≤ 160 — Grashof at the boundary; margin 0 means a change-point pose: legal but jam-prone.' },
        { q: 'With s + l ≤ p + q holding, name the family produced by each ground choice: the shortest itself grounded, a neighbour of the shortest grounded, the link opposite the shortest grounded.', solution: [
          'Recall the adjacency law: the family reads where the shortest sits relative to the fixed link.',
          'Fix the shortest: both remaining turning links keep full rotation — a double crank.',
          'Fix a neighbour of the shortest: the shortest still revolves as the input crank while the other grounded link swings — a crank-rocker.',
          'Fix the opposite link: the shortest spins as the floating coupler while both grounded links swing — a double rocker.',
          'Hence the three families in one line: double crank · crank-rocker · double rocker — adjacency decides, the longest link is never mentioned.',
        ], answer: 'Shortest fixed → double crank · neighbour fixed → crank-rocker · opposite fixed → double rocker.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Test the register 75/160/110/130 mm for Grashof, name the family when the 75 mm link is the input crank, and give the margin.', solution: [
          'Sort: s = 75, l = 160, p = 110, q = 130.',
          'Read: s + l = 235, p + q = 240 — 235 ≤ 240 holds with margin 5 mm.',
          'Family: the shortest (75) is the grounded input crank and a neighbour of the frame — a crank-rocker.',
          'Caution: margin 5 mm is thin — the mechanism lives near its change-point; a designer would widen it before shipping.',
          'Hence: Grashof PASS, crank-rocker, margin 5 mm.',
        ], figures: [{ caption: 'The Grashof deck for 75/160/110/130: the 235 mm bar inside the 240 mm bar by the 5 mm margin, verdict crank-rocker — the same reading discipline the carried register\u2019s Figure 2 taught.', svg: tomBS1() }], answer: '235 ≤ 240 — Grashof with margin 5 mm; shortest grounded as crank → crank-rocker.' },
        { q: 'The cousin set 60/200/100/150 mm fails Grashof. Show the read, and prove by argument that NO ground choice rescues it.', solution: [
          'Sort: s = 60, l = 200, p = 100, q = 150.',
          'Read: s + l = 260, p + q = 250 — 260 > 250, the law fails by 10 mm.',
          'Now the invariance argument: the sums are computed from the four LENGTHS alone.',
          'Grounding a different link changes which body is earth — it changes no length, so neither sum moves.',
          'Hence every inversion inherits the same failing test: the chain is a triple rocker at every ground choice — every link swings, none turns.',
        ], answer: '260 > 250 — a triple rocker at every ground choice; the failure rides the lengths, not the earth.' },
        { q: 'Define the transmission angle and explain why the two crank-collinear stations are the only candidates for the worst read.', solution: [
          'Define: μ is the angle between the coupler and the rocker at a pose — fat near 90°, thin near 0° or 180°.',
          'Between the stations μ varies smoothly, thinning toward the extremes of the crank\u2019s sweep.',
          'The extremes ARE the collinear poses: crank folded on the ground (g = d − a) and stretched along it (g = d + a).',
          'At those poses the four-bar degenerates into one triangle (b, c, g) — and the law of cosines delivers the angle opposite g, which is μ itself.',
          'Hence: judge only the two stations, take the smaller (acute) read as μ_min, and compare it with the 40° guideline.',
        ], answer: 'μ = the coupler-rocker angle; worst at g = d − a and g = d + a, where the four-bar collapses to the triangle (b, c, g).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the full inversion census on the carried register (ground 150, crank 60, coupler 120, rocker 100): name the family for each of the four ground choices and attach the structural role where one exists.', solution: [
          'Fix the crank (60): the shortest is grounded — double crank; the structural role is the locomotive coupling rod.',
          'Fix the ground (150): the shortest is ADJACENT to the frame (pin 1 joins crank and ground) — crank-rocker; this is the carried mechanism itself.',
          'Now fix the coupler (120): the shortest is adjacent again (the crank-coupler pin) — a second, geometrically distinct crank-rocker.',
          'Fix the rocker (100): the shortest sits OPPOSITE the frame — double rocker: the coupler spins full circles while both grounded arms swing.',
          'Hence the census: double crank · crank-rocker · crank-rocker · double rocker — read from adjacency, with the classic fix-the-longest shortcut verified false on this register (fixing 150 gives the carried crank-rocker, not a double rocker).',
        ], answer: 'Crank → double crank · ground → crank-rocker · coupler → crank-rocker · rocker → double rocker.' },
        { q: 'Compute the transmission angle at station 1 (g = d − a = 90 mm) on the carried register and judge it against the 40° guideline.', solution: [
          'Take the law of cosines: cos μ = (b² + c² − g²)/(2bc).',
          'Substitute: cos μ = (120² + 100² − 90²)/(2×120×100) = (14400 + 10000 − 8100)/24000.',
          'Reduce: 16300/24000 = 0.6791667.',
          'Invert: μ₁ = 47.2214423°.',
          'Judge: 47.2214423° ≥ 40° — station 1 passes the guideline with room to spare.',
          'Hence: the failure (if any) must live at station 2 — the extended pose is where the next exercise goes.',
        ], answer: 'μ₁ = 47.2214423° ≥ 40° — station 1 passes; the risk concentrates at station 2.' },
      ] },
      { level: 'L4', questions: [
        { q: 'At station 2 (g = d + a = 210 mm) on the carried register, the law of cosines returns a negative cosine. Read the angle, explain the supplement, and deliver the honest μ_min verdict.', solution: [
          'Substitute: cos μ = (14400 + 10000 − 210²)/(2×120×100) = (24400 − 44100)/24000 = −19700/24000 = −0.8208333.',
          'Invert: the interior angle reads 145.1683008° — obtuse, which is what the negative cosine announced.',
          'Now the supplement: the transmission angle is the ACUTE angle between the two link LINES — 180° − 145.1683008° = 34.8316992°.',
          'Judge: 34.8316992° < 40° — the guideline FAILS at the extended station.',
          'Hence: μ_min = 34.8316992° on the carried register — an honest fail, located and priced, with the redesign levers (shorten the ground; rebalance rocker and coupler) named.',
        ], figures: [{ caption: 'The μ_min triangle with its supplement construction: the interior angle at C reads 145.1683008°, and the acute transmission read 34.8316992° lives between the rocker line and the coupler line extended — the honest read the 40° guideline judges.', svg: tomBS2() }], answer: 'Interior 145.1683008° → acute supplement 34.8316992° = μ_min < 40° — FAIL at station 2.' },
        { q: 'Redesign check: the ground is shortened from 150 to 140 mm (crank 60, coupler 120, rocker 100 unchanged). Re-run Grashof and BOTH stations, and deliver the new μ_min verdict.', solution: [
          'Grashof re-read: s + l = 60 + 140 = 200, p + q = 100 + 120 = 220 — margin widens from 10 to 20 mm.',
          'Station 1: g = 140 − 60 = 80 mm; cos μ = (14400 + 10000 − 6400)/24000 = 18000/24000 = 0.75 → μ₁ = 41.4096221°.',
          'Station 2: g = 140 + 60 = 200 mm; cos μ = (24400 − 40000)/24000 = −15600/24000 = −0.65 → interior 130.5416019° → acute 49.4583981°.',
          'Take the smaller acute read: μ_min = 41.4096221°.',
          'Judge: 41.4096221° ≥ 40° — the redesign PASSES the guideline.',
          'Hence: shortening the ground 10 mm bought both the Grashof margin (10 → 20) and the transmission pass — the cheapest lever worked.',
        ], answer: 'Grashof margin 20 mm; μ₁ = 41.4096221°, μ₂ acute 49.4583981°; μ_min = 41.4096221° ≥ 40° — PASS.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A beam-engine register is proposed: ground 240 mm, crank 60 mm, coupler 160 mm, rocker 180 mm. Verify Grashof, name the family, read both transmission stations, and deliver the μ_min verdict.', solution: [
          'Sort: s = 60, l = 240, p = 160, q = 180.',
          'Grashof: s + l = 300, p + q = 340 — 300 ≤ 340 holds with margin 40 mm: comfortably proper.',
          'Family: the crank (60) is grounded and adjacent to the frame — crank-rocker: the beam rocks, the flywheel crank turns.',
          'Station 1: g = 240 − 60 = 180 mm; cos μ = (160² + 180² − 180²)/(2×160×180) = 25600/57600 = 0.4444444 → μ₁ = 63.6122000°.',
          'Station 2: g = 240 + 60 = 300 mm; cos μ = (25600 + 32400 − 90000)/57600 = −32000/57600 = −0.5555556 → interior 123.7489886° → acute 56.2510114°.',
          'Take the smaller: μ_min = 56.2510114° ≥ 40° — the register PASSES with room to spare.',
          'Hence: Grashof margin 40, crank-rocker, μ_min = 56.2510114° — a healthy beam-engine geometry.',
        ], answer: 'Grashof margin 40 mm · crank-rocker · μ₁ = 63.6122000°, μ₂ acute 56.2510114° · μ_min = 56.2510114° — PASS.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesis: a pedal-powered pump wants a crank-rocker with crank 70 mm, ground 200 mm, rocker 140 mm, and the coupler free to choose — you propose b = 180 mm. Verify Grashof, read both stations, judge μ_min against 40°, and comment on what the margin bought.', solution: [
          'Sort: s = 70, l = 200, p = 140, q = 180.',
          'Grashof: s + l = 270, p + q = 320 — holds with margin 50 mm: far from every change-point trap.',
          'Station 1: g = 200 − 70 = 130 mm; cos μ = (180² + 140² − 130²)/(2×180×140) = (32400 + 19600 − 16900)/50400 = 35100/50400 = 0.6964286 → μ₁ = 45.8588345°.',
          'Station 2: g = 200 + 70 = 270 mm; cos μ = (32400 + 19600 − 72900)/50400 = −20900/50400 = −0.4146825 → interior 114.4993261° → acute 65.5006739°.',
          'Take the smaller: μ_min = 45.8588345° ≥ 40° — the proposal PASSES.',
          'Comment: the 50 mm Grashof margin and the 5.9° cushion above the guideline are the same design act seen twice — generous proportions near the frame leave every gauge comfortable.',
          'Hence: Grashof margin 50 mm, crank-rocker, μ_min = 45.8588345° — ship it, and log the two reads as the design\u2019s quality certificate.',
        ], answer: 'Grashof margin 50 mm · μ₁ = 45.8588345°, μ₂ acute 65.5006739° · μ_min = 45.8588345° ≥ 40° — the design ships.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which dimension set is a PROPER Grashof chain?', options: [
        '60/200/100/150 — s + l reads 260, p + q reads 250',
        '90/220/130/160 — s + l reads 310, p + q reads 290',
        '50/210/110/140 — s + l reads 260, p + q reads 250',
        '80/240/150/160 — s + l reads 320, p + q reads 310',
        '60/150/100/120 — s + l reads 210, p + q reads 220',
      ], answer: 4, explain: 'The carried register 60/150/100/120 passes with s + l = 210 ≤ p + q = 220 and a real 10 mm margin — option 4. Options 0, 1 and 2 each overrun the other pair\u2019s sum by 10 mm and die as triple-rocker cousins. Option 3 overruns by the same arithmetic. The lesson\u2019s habit is exactly this: sort, add the two sums, compare — margins, not just verdicts.' },
      { q: 'Fixing the SHORTEST link of a Grashof chain to be the frame produces…', options: [
        'a crank-rocker, because some link must still swing',
        'a double rocker, because the frame is now the shortest',
        'a triple rocker, because grounding disturbs the law',
        'a double crank — both remaining turning links rotate fully',
        'a structure — the chain locks at the change-point',
      ], answer: 3, explain: 'The shortest link of a Grashof chain revolves relative to EVERY other link; ground it and both of its turning neighbours inherit that revolution — the double crank, option 3. Option 0 misapplies the neighbour rule. Option 1 confuses the frame\u2019s length with its role — length never decides family, adjacency does. Option 2 forgets the law belongs to the lengths and survives every grounding. Option 3\u2019s own family is the locomotive coupling rod, one axle dragging its twin in phase.' },
      { q: 'The non-Grashof cousin (60/200/100/150) is…', options: [
        'a crank-rocker at one ground choice and a double rocker at another',
        'a double crank, because the 60 link is still the shortest',
        'a triple rocker at EVERY ground choice — the failing sum rides the lengths, not the earth',
        'a structure with mobility n = 0 — Kutzbach reads zero',
        'still Grashof if you reverse the direction of crank rotation',
      ], answer: 2, explain: 's + l = 260 against p + q = 250 fails by 10 mm, and no grounding changes any length — so every inversion inherits the failure: a triple rocker, option 2. Option 0 wishes the family varied with the earth; it cannot. Option 1 forgets that a non-Grashof chain lets NO link complete a revolution, shortest included. Option 4 confuses family with mobility — Kutzbach still reads n = 1; the chain moves, just never around a full circle. Option 5 invents a direction law the subject never carried.' },
      { q: 'The transmission angle of a four-bar is worst…', options: [
        'at mid-crank, where the coupler moves fastest',
        'uniformly across the cycle — it never varies',
        'at the dead-centre poses of the OUTPUT rocker',
        'at the two stations where crank and ground are collinear, g = d − a and g = d + a',
        'whenever the Grashof margin is largest',
      ], answer: 3, explain: 'The two collinear stations are where the four-bar degenerates into the single triangle (b, c, g) — and the law of cosines there delivers the cycle\u2019s thinnest coupler-rocker angles: option 3. Option 1 confuses speed with force quality. Option 2 denies the very variation the gauge measures. Option 3\u2019s own station geometry is what Figure 6 drew to scale: roomy at g = 90, nearly flat at g = 210. Option 4 has the Grashof margin backwards — comfort in the law says nothing about where the triangle thins.' },
      { q: 'The carried register\u2019s μ_min reads 34.8316992° at station 2. The honest verdict is…', options: [
        'PASS — 34.8316992° exceeds the 30° fallback guideline some books mention',
        'FAIL against the 40° guideline — shorten the ground or rebalance the rocker/coupler split and re-read the stations',
        'PASS — because the supplement 145.1683008° is larger than 40°',
        'FAIL beyond repair — the register must be scrapped for a non-Grashof chain',
        'PASS — transmission angle only matters for double cranks',
      ], answer: 1, explain: 'The conventional guideline is 40°, the register reads 34.8316992°, so the verdict is FAIL with levers named: shorten the ground (the redesign exercise shows a 10 mm shortening flips it to 41.4096221°) or rebalance the rocker/coupler split — option 1. Option 0 imports a fallback no guideline grants. Option 2 judges the obtuse interior angle — the supplement trap the lesson priced exactly. Option 3 confuses a 5° shortfall with ruin; the redesign cross-read costs one line. Option 4 misstates the gauge\u2019s scope — every crank-rocker lives by its transmission angle.' },
    ] },
  ],
}

/* ==================== seat 1.3 (tom103) ==================== */


// seat 1.3 (tom103), ENG RUN 36, theory-of-machines ch.1 'Mechanisms and
// Inversion' — 'The Slider-Crank and Its Inversions'. Every number rides
// pin_check_tm1.py 72/72 ALL GREEN at engine truth exactly (C3 slider-crank
// engine + C3b quick-return timing engine on OUR register: engine r 50 mm,
// l 200 mm, lambda 0.25; shaper AC 240, CB 90, AP 600), SOURCE_LOG
// eng-tm-ch01-ground, helper family tomC (c103, f103). STUDY-NEVER-REPRODUCE
// absolute: no book sentence, figure or example number appears here — the
// QRM register AC240/CB90/AP600 is OURS.

// ------------------------------------------------------------------
// helper family tomC — palette c103, font f103 (seat 1.3 only)
// ------------------------------------------------------------------
const c103 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomCTxt = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomCLine = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCDot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomCPoly = (pts: [number, number][], color = c103.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCArrow = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomCBadge = (cx: number, cy: number, label: string): string =>
  tomCCirc(cx, cy, 11, c103.panel, c103.ink, 1.5) + tomCTxt(cx, cy + 3.5, label, 10.5, c103.ink, 'middle', '700')
const tomCPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c103.panel}" stroke="${c103.ink}" stroke-width="1.5"/>` + tomCTxt(cx, y + size + 4, s, size, c103.ink, 'middle', '700')
}
const tomCHalo = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomCF1..tomCF6 (all numbers engine-pinned)
// ------------------------------------------------------------------
const tomCF1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE ENGINE READING OF THE CHAIN — CRANK AT 60° ON THE CARRIED REGISTER', 11.5, c103.ink))
  const O = { x: 150, y: 196 }
  const s = 1.12 // px per mm
  const r = 50 * s, l = 200 * s
  const th = (60 * Math.PI) / 180
  const lam = 0.25
  const phi = Math.asin(lam * Math.sin(th))
  const px = O.x + (r * Math.cos(th) + l * Math.cos(phi))
  const pin = { x: O.x + r * Math.cos(th), y: O.y - r * Math.sin(th) }
  // frame guides + line of stroke
  g.push(tomCLine(O.x - 40, O.y, px + 118, O.y, c103.mid, 1.4, '7 5'))
  g.push(tomCLine(O.x + l * 0.52, O.y - 26, px + 112, O.y - 26, c103.sep, 2.4))
  g.push(tomCLine(O.x + l * 0.52, O.y + 26, px + 112, O.y + 26, c103.sep, 2.4))
  for (let hx = O.x + l * 0.52 + 6; hx < px + 100; hx += 16) {
    g.push(tomCLine(hx, O.y - 26, hx - 7, O.y - 34, c103.sep, 1.2))
    g.push(tomCLine(hx, O.y + 34, hx - 7, O.y + 26, c103.sep, 1.2))
  }
  // crank circle + crank + rod
  g.push(tomCCirc(O.x, O.y, r, 'none', c103.sep, 1.3, '4 4'))
  g.push(tomCPoly([[O.x, O.y], [pin.x, pin.y], [px, O.y]], c103.ink, 3))
  g.push(tomCPoly([[pin.x, pin.y], [px, O.y]], c103.teal, 3))
  g.push(tomCDot(O.x, O.y, c103.ink, 4.5))
  g.push(tomCDot(pin.x, pin.y, c103.red, 4.5))
  g.push(tomCDot(px, O.y, c103.amber, 4.5))
  // cross-head block (the sliding pair rides the guides)
  g.push(tomCRect(px - 17, O.y - 24, 34, 48, c103.white, c103.ink, 2, 3))
  // theta arc at O
  g.push(tomCPoly([[O.x + 34, O.y], [O.x + 34 * Math.cos(th * 0.5), O.y - 34 * Math.sin(th * 0.5)]], c103.orange, 1.2, 'none', '3 3'))
  g.push(tomCHalo(O.x + 62, O.y - 20, 'θ = 60°', 11, c103.orange))
  // ground hatch at O
  g.push(tomCPoly([[O.x - 14, O.y + 14], [O.x + 14, O.y + 14]], c103.ink, 1.6))
  for (let i = -12; i <= 12; i += 6) g.push(tomCLine(O.x + i, O.y + 14, O.x + i - 6, O.y + 22, c103.ink, 1.2))
  // dead-centre stations + stroke arrow
  const idc = O.x + (r + l), odc = O.x + (l - r)
  g.push(tomCDot(idc, O.y, c103.sep, 3), tomCDot(odc, O.y, c103.sep, 3))
  g.push(tomCArrow(odc, O.y + 52, idc, O.y + 52, c103.green, 2))
  g.push(tomCArrow(idc, O.y + 52, odc, O.y + 52, c103.green, 2))
  g.push(tomCHalo((idc + odc) / 2, O.y + 46, 'stroke 2r = 100 mm EXACT', 10.5, c103.green))
  g.push(tomCTxt(idc, O.y + 66, 'IDC (θ = 0°)', 9.5, c103.mid))
  g.push(tomCTxt(odc, O.y + 66, 'ODC (θ = 180°)', 9.5, c103.mid))
  // x(60°) read
  g.push(tomCArrow(px, O.y - 58, idc, O.y - 58, c103.amber, 1.8))
  g.push(tomCHalo((px + idc) / 2, O.y - 63, 'x(60°) = 29.7437581 mm', 10.5, c103.amber))
  // link badges
  g.push(tomCBadge(O.x - 24, O.y + 40, '1'))
  g.push(tomCBadge((O.x + pin.x) / 2 - 14, (O.y + pin.y) / 2 + 16, '2'))
  g.push(tomCBadge((pin.x + px) / 2, (pin.y + O.y) / 2 - 14, '3'))
  g.push(tomCBadge(px + 30, O.y - 40, '4'))
  g.push(tomCHalo(O.x - 30, O.y + 58, 'frame', 9.5, c103.mid, 'middle', '700'))
  g.push(tomCHalo((O.x + pin.x) / 2 - 26, (O.y + pin.y) / 2 + 30, 'crank r = 50 mm', 9.5, c103.mid, 'middle', '700'))
  g.push(tomCHalo((pin.x + px) / 2 + 8, (pin.y + O.y) / 2 - 26, 'connecting rod l = 200 mm', 9.5, c103.teal, 'middle', '700'))
  g.push(tomCHalo(px + 30, O.y - 54, 'cross-head — the sliding pair', 9.5, c103.amber, 'middle', '700'))
  g.push(tomCPill(590, 62, 'λ = r/l = 0.25', 11))
  g.push(tomCTxt(590, 96, '3 turning pairs + 1 sliding pair', 10, c103.ink))
  g.push(tomCTxt(590, 112, 'all lower — Kutzbach: n = 1', 10, c103.ink))
  g.push(tomCTxt(350, 316, 'one chain, four roles: fix a different link and the same three-turning-one-sliding census becomes a different machine (§1.3\u2019s work ahead)', 10, c103.mid))
  return tomCSvg(700, 332, 'The engine slider-crank at crank angle 60 degrees: frame, crank of radius 50 millimetres, connecting rod of 200 millimetres, cross-head sliding pair, stroke 100 millimetres exact', g)
}
const tomCF2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE PISTON LAW EARNED — THE CRANK TERM PLUS THE ROD\u2019S OBLIQUITY PRICE', 11.5, c103.ink))
  // left: decomposition sketch
  const O = { x: 150, y: 208 }
  const s = 1.05
  const th = (70 * Math.PI) / 180
  const lam = 0.25
  const phi = Math.asin(lam * Math.sin(th))
  const pin = { x: O.x + 50 * s * Math.cos(th), y: O.y - 50 * s * Math.sin(th) }
  const px = O.x + (50 * s * Math.cos(th) + 200 * s * Math.cos(phi))
  g.push(tomCLine(O.x - 26, O.y, px + 46, O.y, c103.mid, 1.3, '6 4'))
  g.push(tomCPoly([[O.x, O.y], [pin.x, pin.y], [px, O.y]], c103.ink, 2.6))
  g.push(tomCDot(O.x, O.y, c103.ink, 4), tomCDot(pin.x, pin.y, c103.red, 4), tomCDot(px, O.y, c103.amber, 4))
  g.push(tomCHalo(pin.x - 34, pin.y - 6, 'rod at φ', 10, c103.teal))
  // the two geometric pieces
  g.push(tomCArrow(O.x + 50 * s * Math.cos(th), O.y + 30, O.x, O.y + 30, c103.orange, 2))
  g.push(tomCHalo(O.x + 25 * s * Math.cos(th), O.y + 26, 'r·cos θ', 10, c103.orange))
  g.push(tomCArrow(px, O.y + 56, O.x + 50 * s * Math.cos(th), O.y + 56, c103.teal, 2))
  g.push(tomCHalo((px + O.x + 50 * s * Math.cos(th)) / 2, O.y + 52, 'l·cos φ', 10, c103.teal))
  g.push(tomCArrow(px + 40, O.y + 82, O.x, O.y + 82, c103.ink, 2))
  g.push(tomCHalo((px + 40 + O.x) / 2, O.y + 78, 'r·cos θ + l·cos φ — the pin\u2019s reach', 10, c103.ink))
  // right: the law panel
  g.push(tomCRect(360, 44, 310, 120, c103.white, c103.sep, 1.4, 6))
  g.push(tomCTxt(515, 68, 'the exact displacement from IDC', 10.5, c103.mid))
  g.push(tomCTxt(515, 92, 'x(θ) = r(1 − cos θ)', 13.5, c103.orange, 'middle', '700'))
  g.push(tomCTxt(515, 116, '     + l·(1 − √(1 − λ²sin²θ))', 13.5, c103.teal, 'middle', '700'))
  g.push(tomCTxt(515, 142, 'λ = r/l — carried register: 50/200 = 0.25', 10.5, c103.ink))
  g.push(tomCPill(515, 186, 'crank term: what an infinite rod would deliver', 10.5))
  g.push(tomCPill(515, 218, 'rod term: the finite rod\u2019s obliquity price', 10.5))
  g.push(tomCPill(215, 186, 'rod angle: sin φ = λ·sin θ', 10.5))
  g.push(tomCPill(215, 218, 'steepest rod: asin(0.25) = 14.4775122°', 10.5))
  g.push(tomCTxt(350, 262, 'the square root IS cos φ: the rod shortens its projection exactly when the crank lifts the pin off the stroke line', 10.5, c103.mid))
  g.push(tomCTxt(350, 288, 'at the dead centres φ = 0 and the rod term dies — the law then reads the stroke identity 2r = 100 mm EXACT for free', 10.5, c103.mid))
  return tomCSvg(700, 306, 'The piston displacement law decomposed: the crank projection term and the connecting rod obliquity term with the square root projection', g)
}
const tomCF3 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE HALF-STROKE LEDGER TO SCALE — EXACT LAW AGAINST THE TWO-TERM APPROXIMATION', 11.5, c103.ink))
  const x0 = 92, x1 = 612, yb = 300, yt = 62
  const sc = (yb - yt) / 100
  const px = (deg: number) => x0 + ((x1 - x0) * deg) / 180
  const py = (v: number) => yb - v * sc
  const exact = (deg: number) => 50 * (1 - Math.cos((deg * Math.PI) / 180)) + 200 * (1 - Math.sqrt(1 - 0.0625 * Math.sin((deg * Math.PI) / 180) ** 2))
  const approx = (deg: number) => 50 * (1 - Math.cos((deg * Math.PI) / 180)) + (50 * 0.25 / 4) * (1 - Math.cos((2 * deg * Math.PI) / 180))
  const curve = (f: (d: number) => number): [number, number][] => {
    const pts: [number, number][] = []
    for (let d = 0; d <= 180; d += 2) pts.push([px(d), py(f(d))])
    return pts
  }
  g.push(tomCLine(x0, yb, x1 + 14, yb, c103.ink, 1.8))
  g.push(tomCLine(x0, yb, x0, yt - 10, c103.ink, 1.8))
  g.push(tomCPoly(curve(exact), c103.teal, 2.6))
  g.push(tomCPoly(curve(approx), c103.amber, 1.8, 'none', '6 5'))
  // axes ticks
  for (const d of [0, 30, 45, 60, 90, 120, 180]) {
    g.push(tomCLine(px(d), yb, px(d), yb + 5, c103.ink, 1.4))
    g.push(tomCTxt(px(d), yb + 18, String(d) + '°', 9.5, c103.mid))
  }
  // pinned stations on the exact curve
  const pinned: [number, string][] = [[30, '8.2673814'], [60, '29.7437581'], [120, '79.7437581'], [180, '100']]
  for (const [d, v] of pinned) {
    g.push(tomCDot(px(d), py(exact(d)), c103.teal, 3.5))
    g.push(tomCHalo(px(d), py(exact(d)) - 9, v + ' mm', 9, c103.teal))
  }
  g.push(tomCDot(px(45), py(exact(45)), c103.teal, 3.5))
  g.push(tomCHalo(px(45) - 4, py(exact(45)) + 18, '17.7944641', 9, c103.teal))
  // the 90-degree two-roads flag
  g.push(tomCLine(px(90), yb, px(90), py(56.3508327) - 26, c103.sep, 1.2, '3 3'))
  g.push(tomCDot(px(90), py(56.3508327), c103.teal, 4.5))
  g.push(tomCDot(px(90), py(56.25), c103.amber, 4))
  g.push(tomCHalo(px(90) + 96, py(56.3508327) - 24, 'exact 56.3508327 mm', 10, c103.teal))
  g.push(tomCHalo(px(90) + 96, py(56.3508327) - 8, 'approx 56.25 mm', 10, c103.amber))
  g.push(tomCPill(350, 42, 'Δ at 90° = 0.1008327 mm = 0.1008327% of stroke (0.18% of the read)', 10.5))
  g.push(tomCTxt(350, yb + 34, 'θ from the inner dead centre', 10, c103.mid))
  g.push(tomCTxt(24, 180, 'x mm', 10, c103.mid))
  g.push(tomCTxt(350, 336, 'the two curves hug each other everywhere — the honest price of the shortcut lives at the 90° flag, and the ledger quotes it aloud', 10, c103.mid))
  return tomCSvg(700, 352, 'Piston displacement curve from 0 to 180 degrees to scale: exact law at 56.3508327 millimetres at 90 degrees against the 56.25 approximation with the delta flagged', g)
}
const tomCF4 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'FOUR GROUNDS, ONE CHAIN — THE INVERSION CENSUS OF THE SINGLE SLIDER-CRANK', 11.5, c103.ink))
  const py0 = 46, ph = 132, pw = 150, gap = 12
  const cx0 = 20
  // panel frame helper drawn inline
  const panel = (i: number) => cx0 + i * (pw + gap)
  // P1 fix frame -> the engine
  let X = panel(0)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o1 = { x: X + 46, y: py0 + 78 }
  g.push(tomCCirc(o1.x, o1.y, 26, 'none', c103.sep, 1.2, '3 3'))
  g.push(tomCPoly([[o1.x, o1.y], [o1.x + 18, o1.y - 19], [o1.x + 78, o1.y]], c103.ink, 2.2))
  g.push(tomCRect(o1.x + 62, o1.y - 13, 14, 26, c103.panel, c103.ink, 1.6, 2))
  g.push(tomCLine(o1.x + 44, o1.y - 18, o1.x + 108, o1.y - 18, c103.sep, 1.6))
  g.push(tomCLine(o1.x + 44, o1.y + 18, o1.x + 108, o1.y + 18, c103.sep, 1.6))
  for (let i = 0; i < 4; i++) g.push(tomCLine(o1.x - 12 - i * 7, o1.y + 12, o1.x - 19 - i * 7, o1.y + 19, c103.ink, 1))
  g.push(tomCDot(o1.x, o1.y, c103.ink, 3.5))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 1 — frame → the engine', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'crank turns, cross-head slides in the frame', 8.5, c103.mid))
  // P2 fix crank -> Gnome rotary
  X = panel(1)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o2 = { x: X + pw / 2, y: py0 + 82 }
  g.push(tomCCirc(o2.x, o2.y, 34, 'none', c103.orange, 2.2))
  g.push(tomCCirc(o2.x, o2.y, 8, 'none', c103.ink, 1.6, '2 2'))
  g.push(tomCDot(o2.x, o2.y, c103.ink, 3.5))
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * Math.PI) / 7
    g.push(tomCRect(o2.x + 34 * Math.cos(a) - 7, o2.y + 34 * Math.sin(a) - 5, 14, 10, c103.white, c103.orange, 1.4, 2))
    g.push(tomCLine(o2.x, o2.y, o2.x + 34 * Math.cos(a), o2.y + 34 * Math.sin(a), c103.sep, 1))
  }
  for (let i = 0; i < 4; i++) g.push(tomCLine(o2.x - 12 - i * 7, o2.y + 12, o2.x - 19 - i * 7, o2.y + 19, c103.ink, 1))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 2 — crank → Gnome rotary', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'cylinders whirl about the fixed crank', 8.5, c103.mid))
  // P3 fix rod -> oscillating cylinder
  X = panel(2)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o3 = { x: X + 42, y: py0 + 88 }
  g.push(tomCPoly([[o3.x, o3.y], [o3.x + 84, o3.y]], c103.ink, 2.4))
  for (let i = 0; i < 4; i++) g.push(tomCLine(o3.x - 10 - i * 7, o3.y + 8, o3.x - 17 - i * 7, o3.y + 15, c103.ink, 1))
  g.push(tomCCirc(o3.x, o3.y, 24, 'none', c103.green, 2))
  g.push(tomCPoly([[o3.x, o3.y], [o3.x + 24, o3.y]], c103.green, 2))
  g.push(tomCPoly([[o3.x + 84, o3.y], [o3.x + 126, o3.y - 30]], c103.teal, 2.4))
  g.push(tomCRect(o3.x + 116, o3.y - 42, 30, 40, c103.white, c103.teal, 1.8, 3))
  g.push(tomCPoly([[o3.x + 84, o3.y], [o3.x + 126, o3.y - 34], [o3.x + 131, o3.y - 37]], c103.teal, 1.6))
  g.push(tomCDot(o3.x, o3.y, c103.ink, 3.5), tomCDot(o3.x + 84, o3.y, c103.ink, 3.5))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 3 — rod → oscillating cylinder', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'the cylinder itself swings on its trunnion', 8.5, c103.mid))
  // P4 fix slider -> pendulum pump
  X = panel(3)
  g.push(tomCRect(X, py0, pw, ph, c103.white, c103.sep, 1.3, 6))
  const o4 = { x: X + pw / 2 + 30, y: py0 + 92 }
  g.push(tomCRect(o4.x - 16, o4.y - 14, 32, 28, c103.panel, c103.ink, 1.8, 3))
  for (let i = 0; i < 4; i++) g.push(tomCLine(o4.x + 16 + i * 7, o4.y - 14, o4.x + 9 + i * 7, o4.y - 21, c103.ink, 1))
  g.push(tomCPoly([[o4.x, o4.y], [o4.x - 52, o4.y - 46]], c103.teal, 2.4))
  g.push(tomCCirc(o4.x - 52, o4.y - 46, 20, 'none', c103.amber, 1.8, '3 3'))
  g.push(tomCPoly([[o4.x, o4.y], [o4.x - 76, o4.y - 24]], c103.amber, 2.2))
  g.push(tomCDot(o4.x, o4.y, c103.ink, 3.5))
  g.push(tomCPill(X + pw / 2, py0 + 22, 'fix 4 — slider → pendulum pump', 9.5))
  g.push(tomCTxt(X + pw / 2, py0 + ph - 10, 'the rod swings; the frame link reciprocates', 8.5, c103.mid))
  // invariance verdict strip
  g.push(tomCRect(20, py0 + ph + 18, 668, 40, c103.panel, c103.ink, 1.4, 6))
  g.push(tomCTxt(350, py0 + ph + 44, 'DOF-INVARIANCE LAW: all four inversions keep n = 1 — fixing a link changes the mechanism, never the count', 11.5, c103.tealInk, 'middle', '700'))
  g.push(tomCTxt(350, py0 + ph + 78, '3(4 − 1) − 2·4 = 1 at every ground: the Kutzbach census counts links and pairs, and the inversion moves neither', 10, c103.mid))
  return tomCSvg(700, 246, 'Four inversion panels: fix frame gives the engine, fix crank the Gnome rotary, fix rod the oscillating cylinder, fix slider the pendulum pump, all with one degree of freedom', g)
}
const tomCF5 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE QUICK-RETURN GEOMETRY AT THE EXTREME STATIONS — OUR SHAPER REGISTER', 11.5, c103.ink))
  const A = { x: 88, y: 224 }
  const s = 0.85
  const C = { x: A.x + 240 * s, y: A.y }
  const rc = 90 * s
  const th = Math.asin(90 / 240)
  const tl = Math.sqrt(240 * 240 - 90 * 90) * s
  const B1 = { x: A.x + tl * Math.cos(th), y: A.y - tl * Math.sin(th) }
  const B2 = { x: A.x + tl * Math.cos(th), y: A.y + tl * Math.sin(th) }
  const L = 600 * s
  const P1 = { x: A.x + L * Math.cos(th), y: A.y - L * Math.sin(th) }
  const P2 = { x: A.x + L * Math.cos(th), y: A.y + L * Math.sin(th) }
  // stroke guides + stroke arrow
  g.push(tomCLine(P1.x + 14, P1.y - 6, P2.x + 14, P2.y + 6, c103.sep, 2.2))
  g.push(tomCArrow(P1.x + 40, P1.y + 4, P2.x + 40, P2.y - 4, c103.green, 2))
  g.push(tomCArrow(P2.x + 40, P2.y - 4, P1.x + 40, P1.y + 4, c103.green, 2))
  g.push(tomCHalo(P1.x + 40, (P1.y + P2.y) / 2 - 12, 'stroke = 2·AP·(CB/AC)', 10, c103.green))
  g.push(tomCHalo(P1.x + 40, (P1.y + P2.y) / 2 + 4, '= 450 mm EXACT', 10, c103.green))
  // crank circle + extremes
  g.push(tomCCirc(C.x, C.y, rc, 'none', c103.sep, 1.3, '4 4'))
  g.push(tomCLine(A.x, A.y, C.x, C.y, c103.mid, 1.6, '7 5'))
  g.push(tomCPoly([[A.x, A.y], [P1.x, P1.y]], c103.teal, 2.8))
  g.push(tomCPoly([[A.x, A.y], [P2.x, P2.y]], c103.teal, 2.8))
  g.push(tomCPoly([[C.x, C.y], [B1.x, B1.y]], c103.red, 2.6))
  g.push(tomCPoly([[C.x, C.y], [B2.x, B2.y]], c103.red, 2.6))
  g.push(tomCDot(A.x, A.y, c103.ink, 4.5), tomCDot(C.x, C.y, c103.ink, 4.5))
  g.push(tomCDot(B1.x, B1.y, c103.red, 4.5), tomCDot(B2.x, B2.y, c103.red, 4.5))
  g.push(tomCDot(P1.x, P1.y, c103.amber, 4.5), tomCDot(P2.x, P2.y, c103.amber, 4.5))
  // right-angle mark at B1
  const u = { x: (A.x - B1.x) / tl, y: (A.y - B1.y) / tl }
  const v = { x: (C.x - B1.x) / rc, y: (C.y - B1.y) / rc }
  const m = 9
  g.push(tomCPoly([[B1.x + u.x * m, B1.y + u.y * m], [B1.x + (u.x + v.x) * m, B1.y + (u.y + v.y) * m], [B1.x + v.x * m, B1.y + v.y * m]], c103.ink, 1.2))
  // theta arc at A
  g.push(tomCPoly([[A.x + 52, A.y], [A.x + 52 * Math.cos(th), A.y - 52 * Math.sin(th)]], c103.orange, 1.3, 'none', '3 3'))
  g.push(tomCHalo(A.x + 84, A.y - 26, '90° − α/2 = 22.0243128°', 10.5, c103.orange))
  // alpha arc at C (through the A-side)
  const a1 = Math.atan2(B1.y - C.y, B1.x - C.x)
  const a2 = Math.atan2(B2.y - C.y, B2.x - C.x)
  const arcPts: [number, number][] = []
  for (let i = 0; i <= 24; i++) {
    const a = a1 + ((a2 - a1) * i) / 24
    arcPts.push([C.x + 30 * Math.cos(a), C.y + 30 * Math.sin(a)])
  }
  g.push(tomCPoly(arcPts, c103.red, 1.4, 'none', '3 3'))
  g.push(tomCHalo(C.x - 52, C.y - 4, 'α = 135.9513743°', 10.5, c103.red))
  // labels
  g.push(tomCHalo(A.x - 4, A.y - 14, 'A — lever pivot (fixed)', 10, c103.ink, 'start'))
  g.push(tomCHalo(C.x + 2, C.y + 22, 'C — crank centre (fixed)', 10, c103.ink, 'start'))
  g.push(tomCHalo(B1.x - 6, B1.y - 12, 'B1', 10, c103.red, 'end'))
  g.push(tomCHalo(B2.x - 6, B2.y + 18, 'B2', 10, c103.red, 'end'))
  g.push(tomCHalo(P1.x + 4, P1.y - 10, 'P1', 10, c103.amber, 'middle'))
  g.push(tomCHalo(P2.x + 4, P2.y + 20, 'P2', 10, c103.amber, 'middle'))
  g.push(tomCHalo(A.x + 118, A.y + 14, 'AC = 240 mm', 10, c103.mid))
  g.push(tomCHalo((C.x + B1.x) / 2 + 26, (C.y + B1.y) / 2, 'CB = 90 mm', 10, c103.red))
  g.push(tomCHalo(A.x + 150, A.y - 74, 'AP = 600 mm', 10, c103.teal))
  g.push(tomCPill(350, 44, 'at both extremes the lever stands tangent to the crank circle: AB ⊥ CB', 11))
  g.push(tomCTxt(350, 408, 'the tangent triangle pins the timing: sin(90° − α/2) = CB/AC = 0.375 — the whole quick-return engine hangs on one right triangle', 10, c103.mid))
  return tomCSvg(700, 424, 'Quick return extreme position geometry: lever tangent to crank circle at both stations, return angle 135.9513743 degrees, stroke 450 millimetres exact', g)
}
const tomCF6 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'THE TIMING ENGINE STRIP — UNIFORM CRANK SPEED MAKES THE ANGLES THE TIMES', 11.5, c103.ink))
  const x0 = 84, x1 = 620, yb = 148
  const w = x1 - x0
  const alphaFrac = 135.9513743 / 360
  const wa = w * alphaFrac
  // return sector (alpha) then cutting sector
  g.push(tomCRect(x0, yb, wa, 44, c103.amber, c103.ink, 1.6, 4))
  g.push(tomCRect(x0 + wa, yb, w - wa, 44, c103.teal, c103.ink, 1.6, 4))
  g.push(tomCHalo(x0 + wa / 2, yb + 20, 'return', 12, c103.white, 'middle', '700'))
  g.push(tomCHalo(x0 + wa / 2, yb + 36, 'α = 135.9513743°', 9.5, c103.white))
  g.push(tomCHalo(x0 + wa + (w - wa) / 2, yb + 20, 'cutting stroke', 12, c103.white, 'middle', '700'))
  g.push(tomCHalo(x0 + wa + (w - wa) / 2, yb + 36, '360° − α — the long arc', 9.5, c103.white))
  // crank cycle arrows
  g.push(tomCArrow(x0 - 20, yb + 22, x0 - 4, yb + 22, c103.ink, 2))
  g.push(tomCTxt(x0 - 44, yb + 26, 'in', 9.5, c103.mid, 'end'))
  g.push(tomCArrow(x1 + 4, yb + 22, x1 + 20, yb + 22, c103.ink, 2))
  g.push(tomCTxt(x1 + 26, yb + 26, '360°', 9.5, c103.mid, 'start'))
  // timing derivation pills
  g.push(tomCPill(220, 62, 'sin(90° − α/2) = CB/AC = 0.375', 11))
  g.push(tomCPill(500, 62, '90° − α/2 = 22.0243128°', 11))
  g.push(tomCPill(350, 226, 'time ratio (360° − α)/α = 1.6480056', 12))
  g.push(tomCRect(120, 258, 470, 34, c103.panel, c103.ink, 1.3, 6))
  g.push(tomCTxt(350, 280, 'the shaper\u2019s ram: 1.6480056 cutting-hours per return-hour — the quirk is pure geometry', 11, c103.tealInk, 'middle', '700'))
  g.push(tomCTxt(350, 312, 'the crank never speeds up: the return wins its time by owning the shorter arc, not by spinning faster', 10.5, c103.mid))
  return tomCSvg(700, 330, 'The timing strip: return sector 135.9513743 degrees against cutting sector, time ratio 1.6480056 at uniform crank speed', g)
}

// solution figures (exercise decks)
const tomCS1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'SOL. FIGURE — THE TWO ROADS AT 90°: EXACT BAR AGAINST APPROXIMATION BAR, TO SCALE', 11, c103.ink))
  const yb = 252, sc = 2.35
  const hE = 56.3508327 * sc, hA = 56.25 * sc
  g.push(tomCLine(70, yb, 500, yb, c103.ink, 2))
  g.push(tomCRect(150, yb - hE, 92, hE, c103.teal, c103.ink, 1.6, 3))
  g.push(tomCRect(320, yb - hA, 92, hA, c103.amber, c103.ink, 1.6, 3))
  g.push(tomCHalo(196, yb - hE - 12, 'exact', 11, c103.teal, 'middle', '700'))
  g.push(tomCHalo(196, yb - hE - 28, '56.3508327 mm', 11, c103.teal, 'middle', '700'))
  g.push(tomCHalo(366, yb - hA - 12, 'approx', 11, c103.amber, 'middle', '700'))
  g.push(tomCHalo(366, yb - hA - 28, '56.25 mm', 11, c103.amber, 'middle', '700'))
  g.push(tomCTxt(196, yb + 16, 'exact law', 9.5, c103.mid), tomCTxt(366, yb + 16, 'two-term', 9.5, c103.mid))
  g.push(tomCTxt(196, yb + 30, 'one square root', 9, c103.mid), tomCTxt(366, yb + 30, 'binomial, 2 terms', 9, c103.mid))
  // magnified delta inset
  g.push(tomCRect(530, 108, 140, 92, c103.white, c103.sep, 1.4, 6))
  g.push(tomCTxt(600, 128, 'the gap, magnified', 9.5, c103.mid))
  g.push(tomCLine(548, 148, 652, 148, c103.teal, 2.4))
  g.push(tomCLine(548, 172, 652, 172, c103.amber, 2.4, '6 4'))
  g.push(tomCArrow(600, 150, 600, 170, c103.red, 1.8))
  g.push(tomCArrow(600, 170, 600, 150, c103.red, 1.8))
  g.push(tomCTxt(600, 192, 'Δ = 0.1008327 mm', 9.5, c103.red, 'middle', '700'))
  g.push(tomCPill(350, 44, 'delta = 0.1008327% of the 100 mm stroke (0.18% of the read)', 10.5))
  g.push(tomCTxt(285, 306, 'bars drawn to one scale — the two roads hug; the inset is the honesty', 9.5, c103.mid))
  return tomCSvg(700, 322, 'Solution deck: two bars at 90 degrees, exact 56.3508327 against approximation 56.25, with the delta of 0.1008327 millimetres magnified in an inset', g)
}
const tomCS2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(350, 20, 'SOL. FIGURE — THE SHAPER\u2019S STROKE GEOMETRY: 2·AP·(CB/AC) = 450 mm EXACT', 11, c103.ink))
  const A = { x: 120, y: 158 }
  const s = 0.42
  const C = { x: A.x + 240 * s, y: A.y }
  const rc = 90 * s
  const th = Math.asin(90 / 240)
  const tl = Math.sqrt(240 * 240 - 90 * 90) * s
  const B1 = { x: A.x + tl * Math.cos(th), y: A.y - tl * Math.sin(th) }
  const B2 = { x: A.x + tl * Math.cos(th), y: A.y + tl * Math.sin(th) }
  const L = 600 * s
  const P1 = { x: A.x + L * Math.cos(th), y: A.y - L * Math.sin(th) }
  const P2 = { x: A.x + L * Math.cos(th), y: A.y + L * Math.sin(th) }
  g.push(tomCLine(A.x, A.y, C.x, C.y, c103.mid, 1.5, '6 4'))
  g.push(tomCCirc(C.x, C.y, rc, 'none', c103.sep, 1.2, '3 3'))
  g.push(tomCPoly([[A.x, A.y], [P1.x, P1.y]], c103.teal, 2.4))
  g.push(tomCPoly([[A.x, A.y], [P2.x, P2.y]], c103.teal, 2.4))
  g.push(tomCPoly([[C.x, C.y], [B1.x, B1.y]], c103.red, 2.2))
  g.push(tomCPoly([[C.x, C.y], [B2.x, B2.y]], c103.red, 2.2))
  g.push(tomCDot(A.x, A.y, c103.ink, 4), tomCDot(C.x, C.y, c103.ink, 4))
  g.push(tomCDot(B1.x, B1.y, c103.red, 3.5), tomCDot(B2.x, B2.y, c103.red, 3.5))
  g.push(tomCDot(P1.x, P1.y, c103.amber, 4), tomCDot(P2.x, P2.y, c103.amber, 4))
  g.push(tomCHalo(A.x - 8, A.y - 10, 'A', 10.5, c103.ink, 'end'))
  g.push(tomCHalo(C.x + 6, C.y + 18, 'C', 10.5, c103.ink, 'start'))
  g.push(tomCHalo(P1.x + 12, P1.y - 6, 'P1', 10, c103.amber, 'start'))
  g.push(tomCHalo(P2.x + 12, P2.y + 16, 'P2', 10, c103.amber, 'start'))
  g.push(tomCArrow(P1.x + 52, P1.y, P2.x + 52, P2.y, c103.green, 2))
  g.push(tomCArrow(P2.x + 52, P2.y, P1.x + 52, P1.y, c103.green, 2))
  g.push(tomCHalo(P1.x + 52, (P1.y + P2.y) / 2 - 10, 'stroke', 10, c103.green))
  g.push(tomCHalo(P1.x + 52, (P1.y + P2.y) / 2 + 6, '450 mm EXACT', 10, c103.green))
  g.push(tomCPill(560, 74, 'AC = 240 mm', 10), tomCPill(560, 106, 'CB = 90 mm', 10), tomCPill(560, 138, 'AP = 600 mm', 10))
  g.push(tomCPill(350, 44, 'stroke = 2 · AP · (CB/AC) = 2 × 600 × 0.375 = 450 mm EXACT', 10.5))
  g.push(tomCTxt(350, 292, 'the lever\u2019s two extreme stations throw the ram from P1 to P2 — the stroke is the register\u2019s geometry, computed in the Sol. steps', 9.5, c103.mid))
  return tomCSvg(700, 306, 'Solution deck: shaper stroke geometry with lever extremes P1 and P2, stroke 450 millimetres exact from the register AC 240, CB 90, AP 600', g)
}

// ------------------------------------------------------------------
// lesson export (1.3)
// ------------------------------------------------------------------
export const lessonTom103: Lesson = {
  id: 'tom-slider-crank-inversions',
  number: '1.3',
  title: 'The Slider-Crank and Its Inversions',
  concepts: ['single slider-crank chain', 'piston displacement law', 'rod obliquity', 'stroke identity', 'inversions of a chain', 'Gnome rotary engine', 'oscillating cylinder engine', 'quick-return mechanism', 'time ratio'],
  objectives: [
    'Earn the exact piston displacement law from the carried engine register and read the seven-station ledger at engine precision.',
    'Price the two-term approximation honestly against the exact law at the half-stroke station and state the delta as a fraction of stroke.',
    'Ground the single slider-crank chain four ways, name the machine each inversion becomes, and verify the DOF-invariance law.',
    'Run the quick-return timing engine on the shaper register: extreme-position geometry, return angle alpha, time ratio, and stroke.',
  ],
  prerequisites: ['tom-kinematic-pairs-and-chains'],
  sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'One Sliding Pair Joins the Family' },
    { kind: 'para', text: 'Lesson 1.1 handed you the vocabulary — link, kinematic pair, chain, mechanism, inversion — and lesson 1.2 rode the pure four-bar, four turning pairs turning about their pins. This lesson cashes the vocabulary in on the four-bar\u2019s sliding cousin: take one turning pair of the chain and REPLACE it with a sliding pair. The census is still four links and four lower pairs, but now three are turning pairs and ONE is a sliding pair — and that single exchange is the most consequential trade in machine design, because it is the trade that turns rotation into reciprocation. The chain carries a crank that can whirl all the way around, a link that connects the crank to a block, and the block sliding along straight guides. Ground the frame link and the chain becomes a MECHANISM with one degree of freedom: the Kutzbach count $n = 3(l-1) - 2j_1 - h$ with $l = 4$, $j_1 = 4$, $h = 0$ reads $3 \\times 3 - 8 = 1$ — one input motion (the crank) drives everything. This single slider-crank chain is the skeleton of every engine, every compressor, every shaper ram, every pump that ever turned a shaft into a stroke.' },
    { kind: 'callout', tone: 'definition', title: 'The single slider-crank chain', text: 'A four-link kinematic chain with three turning pairs and one sliding pair, all lower pairs. Links in the engine reading: the FRAME (carries the crank axis and the straight guides), the CRANK (the fully rotating link), the CONNECTING ROD (the coupling link), and the SLIDER — the cross-head or piston — which reciprocates along the line of stroke. Kutzbach on $(l=4,\\; j_1=4,\\; h=0)$ gives $n = 1$: one degree of freedom, one driver, the crank.' },
    { kind: 'para', text: 'The engine reading is the one every mechanical engineer carries in their bones, and this lesson\u2019s carried register makes it concrete: a crank of radius $r = 50$ mm turning about the fixed axis in the frame, a connecting rod of length $l = 200$ mm, and a cross-head sliding along the line of stroke through straight guides in the frame. The ratio of the two moving dimensions is the register\u2019s shape parameter, the obliquity ratio $\\lambda = r/l = 50/200 = 0.25$ — a rod five times the crank radius, a long-rod engine, the honest first case before any short-rod exotic. The crank axis sits ON the line of stroke (the centric, standard arrangement), the crank rotates at uniform speed, and the cross-head runs between two stations: the inner dead centre, where crank and rod lie stretched out along the stroke line with the piston nearest the crank axis, and the outer dead centre, where the crank has swung half a turn and the piston sits at the far end of its travel. Everything this lesson computes — the displacement ledger, the two-roads verdict, the quick-return timing — hangs off this register and only this register.' },
    { kind: 'para', text: 'Why this chain earns a full lesson of its own, in a chapter about mechanisms and inversion? Two reasons, and they organize everything below. First, the slider-crank is the kinematic money machine: it converts continuous rotation to reciprocation and back, which makes it the engine AND the pump AND the shaper — the three jobs that built the machine age. Second, it is the cleanest possible stage for the chapter\u2019s deepest idea, INVERSION: a four-link chain has four links, and any one of them can be the grounded one, so the same chain harbors four different machines. Fix the frame — the engine itself. Fix the crank — a rotary aero engine that whirled its cylinders through the sky. Fix the connecting rod — an engine whose CYLINDER does the swinging. Fix the slider — a pump whose arm pendulums. The census $n = 1$ survives every grounding, and the two sections below walk all four grounds, then turn to the chain\u2019s most commercially successful party trick: the quick-return timing that shapers exploit to cut on the slow arc and hurry home on the fast one.' },
    { kind: 'terms', items: [
      { term: 'crank', def: 'The link that rotates completely about its fixed axis; the input link of the engine reading. Carried register: $r = 50$ mm.' },
      { term: 'connecting rod', def: 'The coupling link between crank pin and cross-head pin; it translates and swings. Carried register: $l = 200$ mm, giving $\\lambda = 0.25$.' },
      { term: 'cross-head (slider)', def: 'The fourth link, constrained to reciprocate along the line of stroke in the frame\u2019s guides; the sliding pair lives between cross-head and frame.' },
      { term: 'line of stroke', def: 'The straight line along which the cross-head slides; in the standard centric engine it passes through the crank axis.' },
      { term: 'dead centres', def: 'The two stations where crank and rod lie collinear: the inner dead centre (piston nearest the crank axis) and the outer dead centre; the crank passes through both, the piston pauses at both.' },
      { term: 'obliquity ratio λ', def: 'The register\u2019s shape parameter $\\lambda = r/l$; carried value $50/200 = 0.25$. It prices every rod effect in the displacement ledger.' },
    ] },
    { kind: 'figure', caption: 'Figure F1 — The engine reading of the carried register at θ = 60°: frame, crank r = 50 mm, rod l = 200 mm, cross-head (the sliding pair), stroke 2r = 100 mm EXACT', svg: tomCF1() },
    { kind: 'para', text: 'Walk Figure F1 with the badges. Link 1, the frame, is the grounded hatched link: it carries the crank axis and, further out, the two guide lines that make the sliding pair. Link 2, the crank, is the short arm from the axis to the crank pin — drawn at 60° off the line of stroke. Link 3, the connecting rod, runs from the crank pin to the cross-head pin, visibly slanted — that slant is the OBLIQUITY this lesson\u2019s whole ledger is about. Link 4, the cross-head, is the rectangle riding the guides: the sliding pair is the contact between cross-head and frame guides, the one non-pinning pair in the census. The dimension arrow reads the piston\u2019s displacement from the inner dead centre at this station: $x(60°) = 29.7437581$ mm, engine truth. And the stroke arrow beneath spans the full travel, $2r = 100$ mm EXACT — a number the piston hits without the rod ever getting a vote, because at both dead centres the rod lies flat along the stroke line and contributes nothing but its length.' },
    { kind: 'heading', text: 'The Piston Law, Earned Geometrically' },
    { kind: 'derivation', title: 'The exact displacement law from the extreme-position triangle', statement: 'Displacement of the cross-head from the inner dead centre at crank angle $\\theta$: $x(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)$, with $\\lambda = r/l$. Carried register: $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$.', steps: [
      { label: 'Place the origin at the crank axis', formula: 's(\\theta) = r\\cos\\theta + l\\cos\\varphi', explanation: 'The cross-head pin\u2019s distance from the crank axis is the crank term\u2019s projection plus the rod\u2019s projection; at $\\theta = 0$ the pin rests at $r + l$, the inner dead centre station.' },
      { label: 'Carry the rod angle φ with the right triangle', formula: '\\sin\\varphi = \\lambda\\sin\\theta,\\qquad \\cos\\varphi = \\sqrt{1-\\lambda^2\\sin^2\\theta}', explanation: 'The rod\u2019s perpendicular drop onto the stroke line must equal the crank pin\u2019s rise $r\\sin\\theta$; dividing by $l$ gives $\\sin\\varphi = \\lambda\\sin\\theta$, and the projection follows from the Pythagorean identity.' },
      { label: 'Subtract the reach from the inner dead centre', formula: 'x(\\theta) = (r+l) - s(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)', explanation: 'Two separable pieces: the crank term $r(1-\\cos\\theta)$ is what an infinitely long rod would deliver, and the rod term is the obliquity price the finite rod pays whenever the crank lifts the pin off the line.' },
      { label: 'Check the dead centres', formula: 'x(0°) = 0,\\qquad x(180°) = 2r', explanation: 'At both extremes $\\sin\\theta = 0$ kills the square root ($\\varphi = 0$, rod flat), leaving the crank term alone: the stroke identity $x(180°) - x(0°) = 2r = 100$ mm holds EXACT on the carried register — the rod never touches the stroke length.' },
    ], result: '$x(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)$ — exact at every station; the carried register reads $x(90°) = 56.3508327$ mm at the half-stroke station.' },
    { kind: 'para', text: 'Read the law as a story of two projections, because that is what it is. The cross-head pin sits where the crank\u2019s horizontal reach $r\\cos\\theta$ meets the rod\u2019s horizontal reach $l\\cos\\varphi$ — one line, two links, both projecting onto the stroke line. The crank term $r(1-\\cos\\theta)$ measures how much of the piston\u2019s travel the crank alone accounts for; it is the pure cosine swing, smooth and symmetric, the displacement a piston would enjoy if its rod were infinitely long and never slanted at all. The rod term $l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ is the OBLIQUITY PRICE: the finite rod stands at angle $\\varphi$ to the stroke line, its projection falls short of its length by exactly $l(1-\\cos\\varphi)$, and the square root is $\\cos\\varphi$ wearing its Pythagorean clothes. The two terms never talk to each other — additivity is the law\u2019s small miracle, earned by measuring from the dead centre where both projections start honest.' },
    { kind: 'figure', caption: 'Figure F2 — The piston law earned: the crank term (what an infinite rod gives) plus the rod term (the obliquity price), with sin φ = λ sin θ and the steepest rod asin(0.25) = 14.4775122°', svg: tomCF2() },
    { kind: 'para', text: 'The rod angle deserves its own paragraph, because it is the physical actor behind the square root. The geometry hands the rod\u2019s inclination as $\\sin\\varphi = \\lambda\\sin\\theta$: zero at the dead centres where the rod lies flat, growing as the crank climbs, peaking when $\\theta = 90°$ and the crank pin stands at the top of its circle. On the carried register the peak reads $\\varphi_{max} = \\arcsin(0.25) = 14.4775122°$ — the rod never stands steeper than that, a fact worth keeping in the eye\u2019s backend when you look at an engine: long rods barely nod, short rods (large $\\lambda$) swing hard. Everything the rod does to the ledger flows through this angle: the obliquity price $l(1-\\cos\\varphi)$ grows with $\\varphi$, so the rod term is biggest near mid-stroke and dies at the ends. The parameter $\\lambda$ is the whole personality of the machine — the same formula serves every slider-crank ever built, and $\\lambda$ decides how much the rod gets to meddle.' },
    { kind: 'para', text: 'Now run the ledger across the half revolution, at the seven stations the engine pins. The table below quotes the exact law\u2019s verdicts at engine precision — $x(30°) = 8.2673814$ mm, $x(45°) = 17.7944641$ mm, $x(60°) = 29.7437581$ mm, $x(90°) = 56.3508327$ mm, $x(120°) = 79.7437581$ mm, with the dead centres $x(0°) = 0$ and $x(180°) = 100$ mm EXACT. Two shapes live in these numbers. The crank term\u2019s cosine opens the stroke gently and closes it gently — the ledger starts slow, rushes through mid-stroke, and slows again, which is why the piston dwells near its dead centres and why the $\\cos 2\\theta$ harmonic will soon surface in the approximation. And the twin stations $60°$ and $120°$ bracket the half-stroke station like bookends: the rod term, which depends only on $\\sin^2\\theta$, is IDENTICAL at the pair — the square of the sine cannot tell those two stations apart — so every asymmetry between them belongs to the crank term\u2019s cosine alone. The ledger\u2019s shape, in one sentence: a cosine swing with a rod-shaped bulge riding on top, biggest where the sine is biggest.' },
    { kind: 'table', caption: 'Table T1 — The carried engine\u2019s piston ledger: exact displacement from the inner dead centre at the seven pinned stations (r = 50 mm, l = 200 mm, λ = 0.25)', head: ['θ from IDC', 'x(θ) exact (mm)', 'the station'], rows: [
      ['0°', '0', 'inner dead centre — crank and rod lie collinear; the piston pauses'],
      ['30°', '8.2673814', 'early climb — the cosine opens the stroke gently'],
      ['45°', '17.7944641', 'the quarter-turnish station — obliquity waking up'],
      ['60°', '29.7437581', 'the F1 station — rod slanting, price being paid'],
      ['90°', '56.3508327', 'half-stroke station — the rod at its steepest, asin(0.25) = 14.4775122°'],
      ['120°', '79.7437581', 'the twin of 60° — the rod term repeats it, the cosine carries the difference'],
      ['180°', '100', 'outer dead centre — stroke identity 2r = 100 mm EXACT'],
    ] },
    { kind: 'para', text: 'One structural sentence about the ledger before the approximation arrives: the stroke identity is not an accident of the numbers, it is the law collapsing honestly. Put $\\theta = 180°$ into the formula: $\\cos 180° = -1$ drives the crank term to $2r$, and $\\sin 180° = 0$ kills the square root\u2019s argument, leaving $l(1-1) = 0$ for the rod term. The rod gets no vote at the dead centres because at both of them the rod lies ALONG the stroke line — a pure geometric fact, exact for every $\\lambda$ ever machined. That is why the ledger\u2019s endpoints are trustworthy anchors ($0$ and $100$ mm EXACT) while the middle stations carry the rod\u2019s negotiated price. The half-stroke station $x(90°) = 56.3508327$ mm is the deepest station the rod ever shapes, and it is exactly where the next section parks the two roads and reads the difference aloud.' },
    { kind: 'heading', text: 'Two Roads at the Half-Stroke Station' },
    { kind: 'para', text: 'The exact law carries a square root, and engineering history has always wanted it gone — analysis, harmonics, and hand computation all prefer polynomials. Expand the square root to two terms (a binomial expansion in the small quantity $\\lambda^2\\sin^2\\theta$) and the rod term sheds its radical: what survives is the famous two-term approximation $x \\approx r(1-\\cos\\theta) + \\tfrac{r\\lambda}{4}(1-\\cos 2\\theta)$. The structure is worth admiring before any number is quoted: the first term is the crank\u2019s cosine exactly as before; the second is a DOUBLE-ANGLE ripple at twice the crank frequency, scaled by $r\\lambda/4$ — the rod\u2019s meddling compressed into one harmonic. This is the formula that fills a thousand analytical pages, because polynomials integrate, differentiate, and Fourier-transform where square roots sulk.' },
    { kind: 'para', text: 'Now price it honestly, at the station where the rod meddles hardest. At $\\theta = 90°$ the exact law reads $x(90°) = 56.3508327$ mm — engine truth, the square root evaluated at full precision. The two-term approximation at the same station reads $56.25$ mm. The delta is $0.1008327$ mm — which is $0.1008327\\%$ of the 100 mm stroke, or $0.18\\%$ of the exact read. Let the smallness and the honesty both register: a tenth-of-a-percent error, engineered into the ledger by ONE deliberate truncation, and quoted here to the last engine digit rather than waved away. The two-roads discipline of this book does not ask which road is better; it asks what each road costs, and it writes the price down. The approximation\u2019s price at mid-stroke is a tenth of a millimetre; the exact law\u2019s price is one square root per station. Every engineer in this subject pays one of those two prices, every time — the craft is KNOWING which one you paid.' },
    { kind: 'callout', tone: 'insight', title: 'The two-roads ledger at 90°', text: 'Exact law: $x(90°) = 56.3508327$ mm. Two-term approximation: $56.25$ mm. Delta: $0.1008327$ mm $= 0.1008327\\%$ of the stroke $= 0.18\\%$ of the read. The approximation is not wrong — it is PRICED, and the ledger quotes its price at the station where the rod meddles hardest. Quote the road with the number, always.' },
    { kind: 'para', text: 'When is the two-term road safe, and when must the exact law be summoned? The honest answer rides on where the analysis looks. Near the dead centres the rod term is small and the approximation\u2019s harmonic reproduces the ledger\u2019s shape almost perfectly — velocity and acceleration work, valve-timing talk, and any argument about SHAPE rather than exact position live comfortably on the two-term road. Harmonic analysis loves it: the double-angle term is literally the first Fourier correction of the piston\u2019s motion, and for many arguments it is the only correction anyone names. But the moment a number must be certified — a clearance checked, a clearance volume claimed, a position quoted in a ledger — the exact law is the arbiter, because the approximation\u2019s delta, while tiny at mid-stroke, is a SYSTEMATIC shape error: it is the price of a truncated square root, not random noise. Figure F3 draws both roads to scale over the whole half revolution; watch the curves hug each other and then look hard at the 90° flag where the engine pinned the gap.' },
    { kind: 'figure', caption: 'Figure F3 — The half-stroke ledger to scale, 0–180°: exact law (teal) against the two-term approximation (amber, dashed), the 90° two-roads flag showing 56.3508327 vs 56.25 and the delta 0.1008327 mm', svg: tomCF3() },
    { kind: 'para', text: 'The delta itself is the teaching object here, so give it one more turn. $0.1008327$ mm on a $100$ mm stroke — a tenth of a percent — sounds like nothing until you ask what kind of NOTHING it is. It is not measurement noise; the exact law\u2019s arithmetic is exact. It is not random; the same truncation produces the same miss at the same station every time. It is a STRUCTURAL signature of the road chosen: the approximation under-reads the exact law here by a fixed geometric amount, because two terms of a binomial series cannot perfectly stand in for the radical they replaced. The 90° station is where the rod term peaks ($\\varphi = 14.4775122°$), so it is where the truncation\u2019s miss peaks too — the approximation\u2019s worst hour is the rod\u2019s best hour. That correlation — error peaks where the physics peaks — is the pattern every honest approximation carries, in this subject and far beyond it.' },
    { kind: 'heading', text: 'Four Grounds, One Chain: the Inversions' },
    { kind: 'para', text: 'Inversion is the chapter\u2019s deepest idea, and this chain is where it pays out most richly. The principle from lesson 1.1: a KINEMATIC CHAIN is an inventory of links and pairs with no link grounded; fix any ONE of its four links to the earth and the chain condenses into a MECHANISM — and which link you fix changes which motions the machine can do. For the pure four-bar of lesson 1.2 the four grounds gave the Grashof family; for the slider-crank the four grounds give four machines so different that textbooks file them in different chapters — yet every one keeps the same census: four links, three turning pairs, one sliding pair, and the Kutzbach count $n = 3(4-1) - 2 \\times 4 = 1$. Fix the frame and you have the engine. Fix the crank and you have a whirling cylinder block. Fix the connecting rod and the cylinder swings. Fix the slider and a beam pendulums. Four grounds, one chain, four machines — and not one of them needed a fifth link or a fifth pair.' },
    { kind: 'para', text: 'Fix link 1, the FRAME, and the chain is the engine reading this lesson opened with: crank whirling on its fixed axis, connecting rod coupling, cross-head sliding in the frame\u2019s guides, the displacement ledger above governing the motion. This is the first inversion, the standard reading, and the one the carried register lives on. Nothing new to compute — but something new to SEE: the frame\u2019s job is only to carry the crank axis and the straight guides, and any link that does that job can serve as the ground. Watch the other three grounds do exactly that, each promoting a formerly moving link to the earth and demoting the old earth to a moving part.' },
    { kind: 'para', text: 'Fix link 2, the CRANK, and the machinery turns inside out: the crankshaft stands still, and the former frame link — the crankcase with its bank of cylinders — becomes the rotating link, carrying the propeller with it, while the pistons reciprocate in cylinders that are themselves whirling and the connecting rods turn on the now-fixed crank pins. This is the Gnome rotary aero engine arrangement, and it flew: the rotary engines of the First World War era spun their whole cylinder blocks through the sky at engine speed. The inversion is kinematically perfect — one degree of freedom, the census untouched — and its death was practical, not kinematic: lubrication and fuel had to be managed on a whirling crankcase, the spinning mass gave the aircraft a gyroscopic temperament, and the arrangement set a power ceiling the growing aircraft could not live with. The lesson the inversion teaches survives every one of those obituaries: WHICH link is grounded is a design choice, and the choice reshapes the machine.' },
    { kind: 'callout', tone: 'historical', title: 'The Gnome rotary, honestly', text: 'The fix-the-crank inversion was a real engine, not a thought experiment: rotary aero engines of the First World War era whirled their cylinders about a stationary crankshaft, propeller bolted to the rotating crankcase. The kinematics — our chain, $n = 1$, one ground swapped — never failed; the fuel and oil economy, the gyroscopic handling, and the power ceiling did. Inversions are free in the census and costly in the practice — the examiner asks only for the free part.' },
    { kind: 'para', text: 'Fix link 3, the CONNECTING ROD, and the rod joins the earth: the crank now turns about a fixed axis carried on the grounded link, the piston rod pins straight to the crank pin — no separate rod, no crosshead — and the CYLINDER itself becomes the swinging member, oscillating about its fixed trunnion while the piston slides within it. This is the oscillating cylinder engine: the cylinder nods to follow the crank as it turns, and every cycle of the nod is the rod\u2019s old obliquity made physical. The sliding pair survives intact — piston in cylinder — but the two links it joins have swapped roles: the cylinder moved from the ground to the mechanism, and the rod moved from the mechanism to the ground. Figure F4\u2019s third panel draws the arrangement: grounded rod, turning crank, nodding cylinder.' },
    { kind: 'para', text: 'Fix link 4, the SLIDER, and the strangest ground of all takes over: the cross-head becomes a fixed straight guide, the connecting rod becomes a pendulum arm swinging about its pin at the fixed slider, and the former frame link reciprocates along that guide — piston and cylinder have swapped jobs — while the short crank link joins the reciprocating link to the swinging arm. This is the pendulum pump / bull engine arrangement: a beam that pendulums about a fixed pin, driving a reciprocating rod through a short link. The name says the physics: PENDULUM — the swinging arm obeys the same pause-at-the-extremes rhythm the piston did, roles reversed. Four grounds are now walked, and the verdict below is the one the examiner wants written under all of them.' },
    { kind: 'figure', caption: 'Figure F4 — The inversion census in four panels: fix frame (the engine), fix crank (Gnome rotary), fix rod (oscillating cylinder), fix slider (pendulum pump) — every ground keeps n = 1', svg: tomCF4() },
    { kind: 'callout', tone: 'theorem', title: 'The DOF-invariance law', text: 'Fixing a different link of the single slider-crank chain changes the MECHANISM, never the COUNT. Kutzbach\u2019s census $n = 3(l-1) - 2j_1 - h$ reads the chain\u2019s links and pairs, and a grounding moves neither: all four inversions hold $n = 3(4-1) - 2 \\times 4 = 1$ (engine pin). One input, whatever the ground: the crank, the cylinder block, the nodding cylinder, or the pendulum arm — each is the single driver its mechanism needs.' },
    { kind: 'terms', items: [
      { term: 'inversion', def: 'The act of grounding one link of a kinematic chain; different grounds condense the same chain into different mechanisms with identical pair censuses.' },
      { term: 'ground (frame link)', def: 'The link fixed to the reference frame; in the four inversions of this seat it is, in turn, the frame, the crank, the connecting rod, and the slider.' },
      { term: 'oscillating cylinder engine', def: 'The fix-the-rod inversion: cylinder oscillating about a fixed trunnion, piston rod pinned straight to the crank pin, no separate connecting rod.' },
      { term: 'pendulum pump (bull engine)', def: 'The fix-the-slider inversion: the connecting rod swings as a pendulum arm about the pin at the fixed slider while the former frame link reciprocates in the guide.' },
      { term: 'Gnome rotary engine', def: 'The fix-the-crank inversion made real: stationary crankshaft, whirling cylinder block, propeller on the rotating crankcase — kinematically clean, practically doomed.' },
      { term: 'DOF invariance', def: 'The law that every inversion of the same chain keeps the same Kutzbach count; here $n = 1$ at all four grounds (engine-pinned census).' },
    ] },
    { kind: 'heading', text: 'The Quick-Return Timing Engine' },
    { kind: 'para', text: 'Now the chain\u2019s most commercially successful trick. A metal-cutting shaper wants its ram to cut slowly — the tool\u2019s working stroke — and hurry home empty, because the return buys no metal. The single slider-crank chain delivers that asymmetry the moment you re-provision its roles: let a crank CB turn about a fixed centre C, let its pin B ride in the SLOT of a slotted lever AP pivoted about a second fixed centre A, and let the lever\u2019s far end drive the ram along the stroke line. The census is untouched — three turning pairs (the crank\u2019s axis on the frame, the pin joining crank to sliding block, and the lever\u2019s pivot on the frame) plus the sliding pair between block and slot — and the register is ours: $AC = 240$ mm between the fixed centres, $CB = 90$ mm of crank radius, $AP = 600$ mm of lever. Because the pin slides in the slot, the lever\u2019s swing is governed by DISTANCE from A to the pin — and that distance varies around the crank circle, least on the A-side, most on the far side. That innocent variation is the whole quick-return engine.' },
    { kind: 'figure', caption: 'Figure F5 — The quick-return geometry at the extreme stations on our register: the lever tangent to the crank circle at B1 and B2, sin(90° − α/2) = CB/AC = 0.375, α = 135.9513743°, stroke 2·AP·(CB/AC) = 450 mm EXACT', svg: tomCF5() },
    { kind: 'para', text: 'The timing hangs on ONE right triangle, drawn at the two extreme stations. When the lever stands at the end of its swing, the pin sits at the point where the lever is TANGENT to the crank circle — the pin\u2019s velocity, perpendicular to the crank radius, runs parallel to the lever there, so the lever\u2019s swing momentarily stops and reverses: that is what an extreme position IS for a slotted lever. The triangle A-B-C at that station is right-angled at B, with hypotenuse AC and opposite side CB, so $\\sin(\\angle BAC) = CB/AC$. The engine\u2019s own form of the statement, with $\\angle BAC = 90° - \\alpha/2$ and $\\alpha$ the crank angle swept during the return: $\\sin(90° - \\alpha/2) = CB/AC = 90/240 = 0.375$. Hence $90° - \\alpha/2 = 22.0243128°$, and the return angle reads $\\alpha = 135.9513743°$. One triangle, three pinned numbers — the tangency condition converts a drawing into a timing table.' },
    { kind: 'para', text: 'The crank spins at uniform speed, so the ANGLES ARE THE TIMES — that is the entire timing engine, and it deserves the sentence repeated: no gear changes, no speeder, no cam; the crank never speeds up, and the ram\u2019s asymmetry is pure geometry. The return stroke happens while the crank sweeps the A-side sector $\\alpha = 135.9513743°$ — the sector where the pin rides nearest the lever pivot and the lever swings fastest per degree of crank — and the cutting stroke takes the long way, $360° - \\alpha$. The time ratio is therefore $(360° - \\alpha)/\\alpha = 1.6480056$: the ram gets 1.6480056 cutting-hours per return-hour, forever, from a crank that never changes speed. Figure F6 lays the two sectors along the crank cycle bar and lets the widths — which ARE the durations — make the argument the eye can audit.' },
    { kind: 'figure', caption: 'Figure F6 — The timing engine strip: the return sector α = 135.9513743° against the cutting sector 360° − α, widths proportional to durations, time ratio (360° − α)/α = 1.6480056', svg: tomCF6() },
    { kind: 'para', text: 'The stroke closes the register. At the two extreme stations the lever\u2019s far end stands at its two extreme throws, and the ram\u2019s travel between them reads $2 \\cdot AP \\cdot (CB/AC)$ — twice the lever\u2019s throw, priced by the same tangent triangle that timed the machine: $2 \\times 600 \\times 0.375 = 450$ mm EXACT. Notice the division of labor: the RATIO $(360° - \\alpha)/\\alpha = 1.6480056$ depends only on the shape of the tangent triangle ($CB/AC$), while the STROKE scales with the lever\u2019s absolute length $AP$ — the designer tunes them independently, and both tune from the same drawing. And the family has a cousin worth naming: the Whitworth quick-return arrangement runs the same timing engine on a different ground — crank grounded, slotted bar swinging on its own fixed pivot — with the ram\u2019s stroke read as $2 \\cdot PD$ and the time ratio quoted in the $\\alpha/\\beta$ form. Same grammar, different register: the examiner may set either, and the craft of reading the ground first settles both.' },
    { kind: 'heading', text: 'The Examiner\u2019s Map' },
    { kind: 'para', text: 'The exam archetypes of this seat are four, and every one rides the carried register. FIRST, the displacement ledger: from $r$, $l$, $\\lambda$ alone, read $x(\\theta)$ at any station from the exact law and place it against the seven pinned stations — the ledger is the chain\u2019s fingerprint. SECOND, the two-roads verdict: quote $x(90°) = 56.3508327$ mm exact against $56.25$ mm approximated and name the price, $0.1008327$ mm $= 0.1008327\\%$ of stroke — the answer that states its road outscoring the one that does not. THIRD, the inversion naming: given a fixed link, name the machine (engine, Gnome rotary, oscillating cylinder, pendulum pump) and verify the count $n = 1$ — the DOF-invariance law turns a memory question into a ten-second Kutzbach check. FOURTH, the timing engine: from $AC$, $CB$, $AP$ to the tangency triangle, $\\sin(90° - \\alpha/2) = CB/AC$, $\\alpha = 135.9513743°$, ratio $(360° - \\alpha)/\\alpha = 1.6480056$, stroke $2 \\cdot AP \\cdot (CB/AC) = 450$ mm EXACT.' },
    { kind: 'callout', tone: 'exam', title: 'GATE 2026 ME — Section 2', text: 'Slider-crank inversions and quick-return mechanisms are named Section 2 territory (Mechanisms). The scoring discipline this seat trains: verify $n = 1$ by Kutzbach before any motion claim; derive the displacement from the exact law $x(\\theta) = r(1-\\cos\\theta) + l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ and state which road every quoted number rode; build the quick-return angle from the tangency triangle $\\sin(90° - \\alpha/2) = CB/AC$, never from memory; and read the time ratio as $(360° - \\alpha)/\\alpha$ with the stroke $2 \\cdot AP \\cdot (CB/AC)$ kept separate from it. Inversion questions reward the census; timing questions reward the triangle.' },
    { kind: 'para', text: 'What the seat added to the chapter\u2019s spine is worth stating in one breath. Lesson 1.1 built the vocabulary — links, pairs, chains, inversion — and this lesson cashed every token: the chain with one sliding pair, the mechanism born by grounding, the four machines hidden in four grounds, the census that no ground can change. Lesson 1.2\u2019s discipline — count first, then classify — echoed through the DOF-invariance law and then grew teeth in the timing engine: the same tangency-triangle honesty that 1.2 spent on transmission angles here spends itself on crank angles, and the two-roads habit this chapter has run since its first ledger now reads an approximation\u2019s price aloud at the exact station where it peaks. The chapter\u2019s final seat turns from geometry to time\u2019s other ledger — wear and reliability, the pairs this lesson slid and pinned failing on schedule — and the slider-crank\u2019s sliding pair will be there, wearing, as the engine\u2019s most honest tribometer.' },
    { kind: 'example', title: 'Worked example — E1: the two-roads ledger and the shaper timing, end to end', steps: [
      'The registers: engine $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$; shaper $AC = 240$ mm, $CB = 90$ mm, $AP = 600$ mm. Nothing else enters.',
      'Exact law at the half-stroke station: $x(90°) = r(1-\\cos 90°) + l(1-\\sqrt{1-\\lambda^2\\sin^2 90°}) = 50 + 200(1-\\sqrt{1-0.0625})$ — engine truth: $x(90°) = 56.3508327$ mm.',
      'The two-term road at the same station: $x \\approx r(1-\\cos 90°) + (r\\lambda/4)(1-\\cos 180°) = 50 + 6.25 = 56.25$ mm.',
      'The two-roads verdict: delta $= 56.3508327 - 56.25 = 0.1008327$ mm $= 0.1008327\\%$ of the $100$ mm stroke, $0.18\\%$ of the read — priced aloud, not rounded away.',
      'The rod at its steepest: $\\sin\\varphi = \\lambda\\sin 90° = 0.25$, so $\\varphi = \\arcsin(0.25) = 14.4775122°$ — the obliquity price\u2019s peak hour.',
      'The stroke identity: $x(180°) - x(0°) = 2r = 100$ mm EXACT — the rod never votes at the dead centres.',
      'The shaper\u2019s tangent triangle: $\\sin(90° - \\alpha/2) = CB/AC = 90/240 = 0.375$, so $90° - \\alpha/2 = 22.0243128°$ and the return angle $\\alpha = 135.9513743°$.',
      'The timing: time ratio $(360° - \\alpha)/\\alpha = 1.6480056$; the stroke $2 \\cdot AP \\cdot (CB/AC) = 2 \\times 600 \\times 0.375 = 450$ mm EXACT — ratio from the triangle\u2019s shape, stroke scaled by the lever\u2019s length.',
    ], answer: 'x(90°) = 56.3508327 mm exact vs 56.25 mm two-term (delta 0.1008327 mm = 0.1008327% of stroke); rod peak 14.4775122°; stroke identity 2r = 100 mm EXACT; shaper return angle α = 135.9513743°, time ratio 1.6480056, stroke 2·AP·(CB/AC) = 450 mm EXACT.' },
    { kind: 'para', text: 'Solve on the carried registers (engine $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$; shaper $AC = 240$ mm, $CB = 90$ mm, $AP = 600$ mm); every quoted number states its road — exact law, two-term approximation, or tangency triangle — and every delta is quoted to the last engine digit, never rounded away. The exercises below run the same discipline at six levels, and the quiz pins the four archetypes.' },
    { kind: 'exercises', title: 'Seat 1.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four links of the single slider-crank chain in the engine reading and state where the sliding pair lives.', solution: [
          'List the links in order: frame (1) — carries the crank axis and the straight guides; crank (2) — the fully rotating link; connecting rod (3) — the coupling link; cross-head (4) — the reciprocating block.',
          'Now, check the pairs around the loop: frame–crank turning, crank–rod turning, rod–cross-head turning, cross-head–frame sliding.',
          'So, the census stands: three turning pairs plus one sliding pair, all lower — the sliding pair is the cross-head riding the frame\u2019s guides.',
        ], answer: 'Frame, crank, connecting rod, cross-head; the sliding pair lives between cross-head and frame guides (3 turning + 1 sliding, all lower, $n = 1$).' },
        { q: 'State the exact piston displacement law from the inner dead centre and say what each of its two terms is.', solution: [
          'Write the law: $x(\\theta) = r(1-\\cos\\theta) + l\\left(1-\\sqrt{1-\\lambda^2\\sin^2\\theta}\\right)$, with $\\lambda = r/l$.',
          'The crank term $r(1-\\cos\\theta)$: the displacement an infinitely long rod would deliver — the pure cosine swing of the crank\u2019s projection.',
          'The rod term $l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$: the obliquity price — the finite rod stands at $\\varphi$ with $\\sin\\varphi = \\lambda\\sin\\theta$, and its projection falls short of its length by exactly $l(1-\\cos\\varphi)$.',
        ], answer: '$x(\\theta) = r(1-\\cos\\theta) + l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ — crank term (the infinite-rod displacement) plus rod term (the obliquity price).' },
        { q: 'Why does every inversion of the chain still have exactly one degree of freedom?', solution: [
          'Kutzbach counts the chain, not the ground: $n = 3(l-1) - 2j_1 - h$ with $l = 4$, $j_1 = 4$, $h = 0$.',
          'Evaluate: $n = 3 \\times 3 - 2 \\times 4 = 1$.',
          'Now, fix a different link: which link is the earth changes — the link count and the pair count do not.',
          'Hence, all four grounds (the engine, the Gnome rotary, the oscillating cylinder, the pendulum pump) hold $n = 1$ — the DOF-invariance law.',
        ], answer: 'The Kutzbach census $3(4-1) - 2 \\times 4 = 1$ reads links and pairs, and grounding changes neither — all four inversions keep $n = 1$.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The ledger quotes $x(60°) = 29.7437581$ mm on the carried register. Which term carries the station\u2019s rod price, and what stroke identity does the same register guarantee at the dead centres?', solution: [
          'Carried register first: $r = 50$ mm, $l = 200$ mm, $\\lambda = 0.25$.',
          'At $\\theta = 60°$ the crank pin is off the stroke line, so the rod stands slanted — the rod term $l(1-\\sqrt{1-\\lambda^2\\sin^2\\theta})$ is the obliquity price riding on the crank term, and the ledger\u2019s read at this station is $29.7437581$ mm.',
          'At the dead centres, though, $\\sin\\theta = 0$ kills the rod term entirely and the law collapses to the crank term alone.',
          'So the identity: $x(180°) - x(0°) = 2r = 100$ mm EXACT — the rod never votes at the dead centres, on this or any register.',
        ], answer: 'The rod term carries the obliquity price at 60°; the stroke identity is $x(180°) - x(0°) = 2r = 100$ mm EXACT.' },
        { q: 'Price the half-stroke station both ways — exact law and two-term approximation — and state the delta as a fraction of stroke.', solution: [
          'Exact law first: $x(90°) = r(1-\\cos 90°) + l(1-\\sqrt{1-\\lambda^2\\sin^2 90°})$ — engine truth: $56.3508327$ mm.',
          'Now, the two-term road: $x \\approx r(1-\\cos 90°) + (r\\lambda/4)(1-\\cos 180°) = 50 + 6.25 = 56.25$ mm.',
          'Hence, the delta: $0.1008327$ mm on the $100$ mm stroke — $0.1008327\\%$ of stroke, $0.18\\%$ of the exact read.',
          'Check the road: the delta is the binomial truncation\u2019s structural miss at the station where the rod meddles hardest ($\\varphi = 14.4775122°$) — quote it, never round it away.',
        ], answer: 'Exact $56.3508327$ mm vs two-term $56.25$ mm; delta $0.1008327$ mm = $0.1008327\\%$ of stroke ($0.18\\%$ of the read).', figures: [{ caption: 'The two-roads deck at 90°: exact bar against two-term bar on one scale, the $0.1008327$ mm delta magnified in the inset.', svg: tomCS1() }] },
        { q: 'How steep does the connecting rod ever stand on the carried register, and at which station?', solution: [
          'The rod\u2019s inclination obeys $\\sin\\varphi = \\lambda\\sin\\theta$ — carry the register\u2019s $\\lambda = 0.25$.',
          'Take, then, the peak: $\\sin\\theta$ peaks at $\\theta = 90°$, so the rod\u2019s steepest hour is the half-stroke station.',
          'Evaluate: $\\varphi_{max} = \\arcsin(0.25) = 14.4775122°$.',
          'Interpret: the obliquity price peaks in the same hour — the approximation\u2019s worst hour is the rod\u2019s best hour.',
        ], answer: 'Never steeper than $\\arcsin(0.25) = 14.4775122°$, at $\\theta = 90°$.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Show that the stroke identity $x(180°) - x(0°) = 2r$ is exact for every obliquity ratio, and say why this matters for trusting the ledger.', solution: [
          'At $\\theta = 0°$: the crank term gives $r(1-\\cos 0°) = 0$; and $\\sin 0° = 0$ kills the square root\u2019s argument, leaving the rod term at $l(1-1) = 0$ — so $x(0°) = 0$ for every $\\lambda$.',
          'At $\\theta = 180°$: the crank term gives $r(1-\\cos 180°) = 2r$; again $\\sin 180° = 0$ and the rod term dies — $x(180°) = 2r$ for every $\\lambda$.',
          'Subtract: the stroke is $2r$ regardless of the rod\u2019s length — the identity is structural, not numerical.',
          'Hence the ledger\u2019s discipline: its endpoints are trustworthy anchors on any register ($100$ mm EXACT here), while only the middle stations carry the rod\u2019s negotiated price.',
        ], answer: 'Both dead centres flatten the rod ($\\varphi = 0$), so the law collapses to the crank term and the stroke reads $2r = 100$ mm EXACT for every $\\lambda$.' },
        { q: 'Build the shaper\u2019s return angle from the tangency triangle on our register (AC = 240 mm, CB = 90 mm) — every step a pinned read.', solution: [
          'At the lever\u2019s extreme station the lever stands tangent to the crank circle, so triangle A-B-C is right-angled at B, with hypotenuse AC and opposite side CB.',
          'Write the engine\u2019s form: $\\sin(90° - \\alpha/2) = CB/AC = 90/240 = 0.375$.',
          'Invert the sine: $90° - \\alpha/2 = 22.0243128°$.',
          'Now, double the complement: $\\alpha = 135.9513743°$ — the crank angle swept during the return stroke.',
        ], answer: '$\\sin(90° - \\alpha/2) = 0.375 \\Rightarrow 90° - \\alpha/2 = 22.0243128° \\Rightarrow \\alpha = 135.9513743°$.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the shaper ram\u2019s stroke on the full register (AC = 240 mm, CB = 90 mm, AP = 600 mm) and separate it from the time ratio.', solution: [
          'The stroke formula rides the same tangent triangle that timed the machine: stroke $= 2 \\cdot AP \\cdot (CB/AC)$.',
          'Substitute the register: $2 \\times 600 \\times 0.375 = 450$ mm EXACT.',
          'The time ratio, meanwhile, is a SHAPE number: $(360° - \\alpha)/\\alpha = 1.6480056$, dependent only on $CB/AC$ — it carries no millimetres.',
          'So, separate them: scale AP and the stroke scales with it while the ratio stands still — the designer tunes the two independently from one drawing.',
        ], answer: 'Stroke $= 2 \\cdot AP \\cdot (CB/AC) = 450$ mm EXACT; time ratio $(360° - \\alpha)/\\alpha = 1.6480056$ — shape and size, tuned independently.', figures: [{ caption: 'The stroke-geometry deck: the lever\u2019s two extreme stations throwing the ram $450$ mm EXACT from the register AC 240, CB 90, AP 600.', svg: tomCS2() }] },
        { q: 'For each of the four grounds of the single slider-crank chain, name the machine and verify the count in one Kutzbach line.', solution: [
          'Fix the frame: the reciprocating engine — crank turns, cross-head slides in the frame\u2019s guides. Kutzbach: $3(4-1) - 2 \\times 4 = 1$.',
          'Fix the crank: the Gnome rotary — cylinder block whirling about the stationary crankshaft. Same line: $n = 1$.',
          'Fix the connecting rod: the oscillating cylinder engine — cylinder nodding on its trunnion, piston rod pinned straight to the crank pin. Same line: $n = 1$.',
          'Fix the slider: the pendulum pump / bull engine — rod swinging as a pendulum arm, former frame link reciprocating in the fixed guide. Same line: $n = 1$.',
          'Hence the verdict: four grounds, four machines, one count — the DOF-invariance law, engine-pinned.',
        ], answer: 'Engine, Gnome rotary, oscillating cylinder, pendulum pump — every ground holds $n = 3(4-1) - 2 \\times 4 = 1$.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Contrast the slotted-lever quick return of this seat with its Whitworth cousin, keeping every quantity symbolic.', solution: [
          'Common grammar first: both run the timing engine on the single slider-crank census — a crank pin in a slot, angles are times, a tangency triangle sets the return angle.',
          'This seat\u2019s register: crank CB turning about fixed C, slotted lever AP oscillating about fixed A; return angle from $\\sin(90° - \\alpha/2) = CB/AC$; time ratio $(360° - \\alpha)/\\alpha$; stroke $2 \\cdot AP \\cdot (CB/AC)$.',
          'The Whitworth cousin: crank grounded, slotted bar swinging on its own fixed pivot; the ram\u2019s stroke reads $2 \\cdot PD$, and the time ratio is quoted in the $\\alpha/\\beta$ form of the same engine.',
          'The craft in both: read the ground first — which link is the earth decides which link swings, and the timing grammar re-provisions itself around that decision.',
        ], answer: 'Same timing grammar on a different ground: the slotted lever oscillating about A (stroke $2 \\cdot AP \\cdot (CB/AC)$, ratio $(360° - \\alpha)/\\alpha$) versus the Whitworth\u2019s grounded crank and swinging slotted bar (stroke $2 \\cdot PD$, ratio in the $\\alpha/\\beta$ form).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize: what does this seat add to the chapter\u2019s craft that the first two seats could not?', solution: [
          'Seat 1.1 gave the vocabulary and the census; seat 1.2 classified four-bars by Grashof and transmission angle; this seat turns the vocabulary into money: the chain that converts rotation to reciprocation.',
          'It earned an exact law from pure geometry, then priced its own shortcut — the two-roads verdict $56.3508327$ vs $56.25$, delta $0.1008327$ mm quoted as $0.1008327\\%$ of stroke: honesty as a number.',
          'It proved invariance by census — four grounds, four machines, one $n = 1$ — making inversion a design choice rather than a new mechanism each time.',
          'It built a timing engine from one right triangle — $\\sin(90° - \\alpha/2) = CB/AC = 0.375$, $\\alpha = 135.9513743°$, ratio $1.6480056$, stroke $450$ mm EXACT — geometry paying wages in shop time.',
          'Hence the synthesis: one chain, read through vocabulary, priced by two roads, grounded four ways, timed by one triangle — the chapter\u2019s craft in a single register.',
        ], answer: 'The seat converts 1.1\u2019s vocabulary into working machinery: an exact displacement law with a priced approximation, a DOF-invariance law proven by census, and a quick-return timing engine read from one tangency triangle — all on registers no book example shares.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'On the carried register (r = 50 mm, l = 200 mm, λ = 0.25), the piston\u2019s exact displacement from the inner dead centre at θ = 90° reads…', options: [
        '50 mm — the crank term alone, the rod forgotten',
        '56.25 mm — the two-term approximation quoted as exact',
        '56.3508327 mm — the exact law, rod obliquity included',
        '100 mm — the full stroke misplaced at the half-stroke station',
        '29.7437581 mm — the 60° value borrowed for 90°',
      ], answer: 2, explain: 'The exact law at θ = 90° evaluates the square root at full precision: $x(90°) = 56.3508327$ mm — option 2. Option 1 is the priced approximation, $0.1008327$ mm short — a road, never the ledger\u2019s arbiter. Option 0 forgets the rod\u2019s obliquity price entirely. Option 3 is the whole stroke, reached only at 180°. Option 4 is the 60° station\u2019s read, not the half-stroke\u2019s.' },
      { q: 'Fixing the CRANK of the single slider-crank chain gives…', options: [
        'the reciprocating engine itself',
        'the oscillating cylinder engine',
        'the pendulum pump / bull engine',
        'a structure — a fixed crank leaves no motion',
        'the Gnome rotary arrangement — the cylinder block whirling about the stationary crankshaft',
      ], answer: 4, explain: 'Grounding the crank promotes the former frame link — crankcase and cylinders — to the rotating link, pistons reciprocating in whirling cylinders: option 4, the fix-the-crank inversion that flew in rotary aero engines. Option 0 is the fix-the-frame inversion. Option 1 fixes the connecting rod. Option 2 fixes the slider. Option 3 confuses grounding one link with arresting the mechanism — the census still moves, $n = 1$, just around a different earth.' },
      { q: 'The stroke identity x(180°) − x(0°) = 2r is EXACT because…', options: [
        'the rod term happens to cancel at 180° by numerical luck on this register',
        'the two-term approximation becomes exact at the dead centres',
        'at both dead centres the rod lies along the line of stroke (φ = 0), so the obliquity term vanishes and the law collapses to the crank term',
        'the square root of the sine term equals unity there for every λ',
        'it holds only when λ = 0.25 or smaller',
      ], answer: 2, explain: 'At 0° and 180°, $\\sin\\theta = 0$ makes $\\cos\\varphi = 1$: the rod lies flat along the stroke line, contributes nothing but its length, and $x$ collapses to the crank term — option 2, exact for every $\\lambda$. Option 0 calls a structural fact luck. Option 1 borrows the approximation\u2019s credit — the exact law needs no harmonic. Option 3 garbles the algebra: the argument under the root dies via $\\sin\\theta$, not by being unity. Option 4 invents a $\\lambda$ condition no law states.' },
      { q: 'On the shaper register (AC = 240 mm, CB = 90 mm, AP = 600 mm), the return angle α reads…', options: [
        '90° — the crank\u2019s quarter turn, borrowed from the four-bar\u2019s transmission station',
        '135.9513743° — from sin(90° − α/2) = CB/AC = 0.375',
        '22.0243128° — the complement quoted as the whole angle',
        '360°/1.6480056 — the ratio inverted into an angle without the tangency triangle',
        '180° — the crank\u2019s half turn, assumed symmetric',
      ], answer: 1, explain: 'The tangency triangle at the lever\u2019s extremes gives $\\sin(90° - \\alpha/2) = CB/AC = 0.375$, so $90° - \\alpha/2 = 22.0243128°$ and $\\alpha = 135.9513743°$ — option 1. Option 2 is the complement $90° - \\alpha/2$, not $\\alpha$ itself. Option 3 back-solves the time ratio without the triangle\u2019s authority. Options 0 and 4 are symmetry guesses the mechanism never promised — the lever\u2019s asymmetry is the whole point of a quick return.' },
      { q: 'The time ratio (360° − α)/α = 1.6480056 on this register means…', options: [
        'the return stroke covers 1.6480056 times the cutting distance',
        'the crank spins 1.6480056 times faster during the return',
        'the ram\u2019s stroke is 1.6480056 × 450 mm',
        'at uniform crank speed the cutting stroke takes 1.6480056 times the return\u2019s time — the angles are the times',
        'the mechanism gains 1.6480056 degrees of freedom on the return',
      ], answer: 3, explain: 'Uniform crank speed converts crank angles directly into durations: cutting $(360° - \\alpha)$ against return $\\alpha$ gives the time ratio $1.6480056$ — option 3. Option 0 confuses time with distance — the stroke is $450$ mm EXACT, one number, one length. Option 1 contradicts the engine\u2019s whole honesty: the crank never changes speed; the arc does. Option 2 multiplies a time ratio into a length. Option 4 violates the DOF-invariance law — $n = 1$ all cycle long.' },
    ] },
  ],
}

/* ==================== seat 1.4 (tom104) ==================== */


// seat 1.4 (tom104), ENG RUN 36, theory-of-machines ch.1 'Mechanisms and
// Inversion' — the chapter's CLOSING seat. The planned registry title read
// honestly as the MAINTENANCE REGISTER: the machine-in-service view of 1.1's
// pairs (turning pairs fail as bearing wear, sliding pairs as guide wear,
// higher pairs as contact fatigue), then the reliability engine on the
// carried register. Every number rides pin_check_tm1.py 72/72 ALL GREEN at
// engine truth exactly, SOURCE_LOG eng-tm-ch01-ground, helper family tomD
// (c104, f104), STUDY-NEVER-REPRODUCE absolute. This seat hands the shelf to
// ch.2 (velocity analysis).

// ------------------------------------------------------------------
// helper family tomD — palette c104, font f104 (seat 1.4 only)
// ------------------------------------------------------------------
const c104 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f104 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomDTxt = (x: number, y: number, s: string, size = 13, color = c104.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomDLine = (x1: number, y1: number, x2: number, y2: number, color = c104.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomDCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDDot = (x: number, y: number, color = c104.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomDPoly = (pts: [number, number][], color = c104.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomDArrow = (x1: number, y1: number, x2: number, y2: number, color = c104.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomDLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomDBadge = (cx: number, cy: number, label: string): string =>
  tomDCirc(cx, cy, 11, c104.panel, c104.ink, 1.5) + tomDTxt(cx, cy + 3.5, label, 10.5, c104.ink, 'middle', '700')
const tomDPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c104.panel}" stroke="${c104.ink}" stroke-width="1.5"/>` + tomDTxt(cx, y + size + 4, s, size, c104.ink, 'middle', '700')
}
const tomDHalo = (x: number, y: number, s: string, size = 13, color = c104.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures tomDF1..tomDF6 (the maintenance register's decks)
// ------------------------------------------------------------------
const tomDF1 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'THE PAIR-FAILURE MAP — WHERE EACH KIND OF PAIR GOES TO FAIL', 11.5, c104.ink))
  const kinds: { x: number; name: string; col: string; l1: string; l2: string; l3: string }[] = [
    { x: 42, name: 'TURNING', col: c104.teal, l1: 'bearing wear; seizure', l2: 'clearance grows', l3: 'the journal\u2019s slow end' },
    { x: 174, name: 'SLIDING', col: c104.amber, l1: 'way wear; stick-slip', l2: 'clearance limit rules', l3: 'priced in hours below' },
    { x: 306, name: 'ROLLING', col: c104.green, l1: 'pitting by fatigue', l2: 'repeated contact stress', l3: 'the surface flakes' },
    { x: 438, name: 'SCREW', col: c104.orange, l1: 'thread wear; backlash', l2: 'grows with duty cycle', l3: 'position accuracy lost' },
    { x: 570, name: 'HIGHER', col: c104.red, l1: 'fatigue and scuffing', l2: 'cams and gear teeth', l3: 'the higher pair\u2019s tax' },
  ]
  kinds.forEach((k, i) => {
    const cx = k.x + 60
    g.push(tomDRect(k.x, 40, 120, 240, c104.white, c104.sep, 1.2, 6))
    g.push(tomDBadge(k.x + 16, 60, String(i + 1)))
    g.push(tomDTxt(k.x + 66, 64, k.name, 10.5, k.col, 'middle', '700'))
    g.push(tomDLine(k.x + 10, 76, k.x + 110, 76, c104.sep, 1))
  })
  // panel 1 — turning pair: journal in bearing, wear arrows inward
  g.push(tomDCirc(102, 118, 26, c104.white, c104.ink, 2))
  g.push(tomDCirc(102, 118, 11, c104.panel, c104.ink, 1.8))
  g.push(tomDArrow(68, 96, 82, 106, c104.amber, 1.6))
  g.push(tomDArrow(136, 96, 122, 106, c104.amber, 1.6))
  g.push(tomDTxt(102, 156, 'journal', 8.5, c104.mid))
  // panel 2 — sliding pair: block on guide ways, wear arrows down
  g.push(tomDLine(192, 140, 276, 140, c104.ink, 2.5))
  g.push(tomDRect(214, 112, 36, 24, c104.panel, c104.ink, 1.8))
  g.push(tomDArrow(220, 100, 246, 100, c104.teal, 1.8))
  g.push(tomDArrow(224, 138, 224, 146, c104.amber, 1.6))
  g.push(tomDArrow(242, 138, 242, 146, c104.amber, 1.6))
  g.push(tomDTxt(234, 160, 'guide ways', 8.5, c104.mid))
  // panel 3 — rolling pair: two rollers between races, contact dot
  g.push(tomDLine(316, 100, 416, 100, c104.sep, 2))
  g.push(tomDLine(316, 144, 416, 144, c104.sep, 2))
  g.push(tomDCirc(353, 122, 15, c104.white, c104.ink, 2))
  g.push(tomDCirc(379, 122, 15, c104.white, c104.ink, 2))
  g.push(tomDDot(366, 122, c104.red, 3.5))
  g.push(tomDTxt(366, 162, 'rolling contact', 8.5, c104.mid))
  // panel 4 — screw pair: nut lines with thread diagonals
  g.push(tomDLine(448, 108, 524, 108, c104.ink, 2))
  g.push(tomDLine(448, 132, 524, 132, c104.ink, 2))
  g.push(tomDLine(460, 132, 472, 108, c104.sep, 1.6))
  g.push(tomDLine(480, 132, 492, 108, c104.sep, 1.6))
  g.push(tomDLine(500, 132, 512, 108, c104.sep, 1.6))
  g.push(tomDTxt(498, 156, 'power screw', 8.5, c104.mid))
  // panel 5 — higher pair: cam lobe and follower, contact point
  g.push(tomDPoly([[595, 138], [605, 108], [620, 96], [635, 112], [645, 138]], c104.teal, 2.2))
  g.push(tomDLine(620, 92, 620, 78, c104.ink, 2))
  g.push(tomDDot(620, 94, c104.red, 3.5))
  g.push(tomDTxt(630, 156, 'cam + follower', 8.5, c104.mid))
  kinds.forEach((k) => {
    const cx = k.x + 60
    g.push(tomDTxt(cx, 176, k.l1, 9, c104.ink, 'middle', '700'))
    g.push(tomDTxt(cx, 192, k.l2, 9, c104.mid))
    g.push(tomDTxt(cx, 208, k.l3, 9, c104.mid))
  })
  g.push(tomDRect(42, 296, 648, 34, c104.panel, c104.ink, 1.2))
  g.push(tomDTxt(366, 318, 'CONTACT GEOMETRY DECIDES THE FAILURE MODE — THE PAIR VOCABULARY OF 1.1, READ AT SERVICE', 11, c104.tealInk, 'middle', '700'))
  g.push(tomDTxt(350, 352, 'turning pairs wear their journals; sliding pairs wear their ways; rolling contact fatigues; screw pairs wear threads; higher pairs pit and scuff', 10.5, c104.mid))
  g.push(tomDTxt(350, 370, 'none of these is sudden by accident — each mode follows from the pair\u2019s contact geometry, and each hands its evidence to the engine below', 10.5, c104.mid))
  return tomDSvg(700, 384, 'The pair failure map: five pair kinds with their characteristic failure modes and the contact geometry verdict', g)
}

const tomDF2 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'THE BATH-TUB CURVE — FAILURE RATE ACROSS THE SERVICE LIFE', 12, c104.ink))
  g.push(tomDRect(210, 95, 220, 195, c104.panel))
  const rate = (x: number): number => {
    const wear = x > 360 ? 1.05 * Math.pow((x - 360) / 160, 2.4) : 0
    return 0.95 * Math.exp(-x / 48) + 0.30 + wear
  }
  const pts: [number, number][] = []
  for (let x = 0; x <= 520; x += 5) {
    const py = 290 - (Math.min(rate(x), 1.5) / 1.5) * 195
    pts.push([95 + x, py])
  }
  g.push(tomDPoly(pts, c104.teal, 2.4))
  g.push(tomDLine(210, 95, 210, 290, c104.sep, 1.5, '4 4'))
  g.push(tomDLine(430, 95, 430, 290, c104.sep, 1.5, '4 4'))
  g.push(tomDArrow(95, 290, 648, 290, c104.ink, 2))
  g.push(tomDArrow(95, 290, 95, 78, c104.ink, 2))
  g.push(tomDHalo(152, 118, 'INFANT MORTALITY', 10.5, c104.amber, 'middle', '700'))
  g.push(tomDHalo(152, 134, 'the rate falls', 9.5, c104.amber))
  g.push(tomDHalo(320, 118, 'USEFUL LIFE', 10.5, c104.teal, 'middle', '700'))
  g.push(tomDHalo(320, 134, 'near-constant rate', 9.5, c104.teal))
  g.push(tomDHalo(480, 100, 'WEAR-OUT', 10.5, c104.red, 'middle', '700'))
  g.push(tomDHalo(480, 116, 'the rate climbs', 9.5, c104.red))
  g.push(tomDHalo(88, 92, 'failure rate λ(t)', 10, c104.ink, 'end'))
  g.push(tomDTxt(367, 314, 'service time →', 10.5, c104.ink))
  g.push(tomDPill(320, 272, 'the exponential law lives here', 10))
  g.push(tomDTxt(350, 340, 'three regimes, one story: defects burn off, chance rules the middle, wear closes the account', 10.5, c104.mid))
  g.push(tomDTxt(350, 358, 'the middle band\u2019s near-constant rate is exactly the assumption the reliability engine below is built on', 10.5, c104.mid))
  return tomDSvg(700, 372, 'The bath tub curve: infant mortality falling, the shaded useful life band with near constant rate, and wear out rising', g)
}

const tomDF3 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'THE RELIABILITY ENGINE — THE EXPONENTIAL SURVIVAL LAW R(t) = exp(−λt)', 12, c104.ink))
  const x0 = 90, y0 = 300, w = 530, h = 200, T = 62000
  const px = (t: number): number => x0 + (t / T) * w
  const py = (t: number): number => y0 - (Math.exp(-2e-5 * t) / 1.05) * h
  const pts: [number, number][] = []
  for (let t = 0; t <= T; t += 400) pts.push([px(t), py(t)])
  g.push(tomDPoly(pts, c104.teal, 2.4))
  g.push(tomDArrow(x0, y0, 648, y0, c104.ink, 2))
  g.push(tomDArrow(x0, y0, x0, 96, c104.ink, 2))
  g.push(tomDHalo(95, 92, 'survival probability R(t)', 10, c104.ink, 'start'))
  // station 1 — R(10,000) = 0.8187308
  g.push(tomDDot(px(10000), py(10000), c104.amber, 5))
  g.push(tomDLine(177, 141, 180, 126, c104.sep, 1.2, '3 3'))
  g.push(tomDPill(250, 110, 'R(10,000 h) = 0.8187308', 10.5))
  // station 2 — R(20,000) = 0.6703200
  g.push(tomDDot(px(20000), py(20000), c104.orange, 5))
  g.push(tomDLine(263, 176, 330, 244, c104.sep, 1.2, '3 3'))
  g.push(tomDPill(420, 260, 'R(20,000 h) = 0.6703200', 10.5))
  // station 3 — the MTBF e⁻¹ station
  g.push(tomDDot(px(50000), py(50000), c104.teal, 5))
  g.push(tomDLine(519, 233, 536, 254, c104.sep, 1.2, '3 3'))
  g.push(tomDPill(555, 270, 'R(50,000 h) = 0.3678794', 10.5))
  g.push(tomDLine(px(50000), 232, px(50000), 300, c104.teal, 1.5, '4 4'))
  g.push(tomDHalo(425, 238, 'e⁻¹ — the one-mean-life station', 10, c104.teal, 'end', '700'))
  ;[[0, '0'], [10000, '10,000'], [20000, '20,000'], [50000, '50,000']].forEach(([t, s]) => {
    g.push(tomDTxt(px(t as number), 316, s as string, 9.5, c104.mid))
  })
  g.push(tomDTxt(367, 338, 'service hours t →', 10.5, c104.ink))
  g.push(tomDTxt(367, 362, 'the stations are engine-pinned: 0.8187308 at 10,000 h, 0.6703200 at 20,000 h, 0.3678794 at 50,000 h', 10.5, c104.mid))
  g.push(tomDTxt(367, 378, 'by one mean life only e⁻¹ = 0.3678794 of the population survives — the exponential\u2019s honest read', 10.5, c104.mid))
  return tomDSvg(700, 392, 'The exponential survival law with the three pinned stations 0.8187308, 0.6703200 and the e to the minus one station 0.3678794', g)
}

const tomDF4 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'FOUR BEARINGS IN SERIES — THE R⁴ IDENTITY, TWO ROADS ONE ANSWER', 12, c104.ink))
  g.push(tomDPill(350, 62, 'at t = 10,000 h', 10.5))
  const bx = [55, 215, 375, 535]
  bx.forEach((x, i) => {
    g.push(tomDRect(x, 88, 110, 74, c104.white, c104.sep, 1.5, 6))
    g.push(tomDTxt(x + 55, 112, `BEARING ${i + 1}`, 10, c104.ink, 'middle', '700'))
    g.push(tomDTxt(x + 55, 134, 'R = 0.8187308', 10, c104.teal, 'middle', '700'))
  })
  g.push(tomDArrow(165, 125, 215, 125, c104.ink, 2))
  g.push(tomDArrow(325, 125, 375, 125, c104.ink, 2))
  g.push(tomDArrow(485, 125, 535, 125, c104.ink, 2))
  g.push(tomDPill(350, 200, 'R_sys = R⁴ = 0.4493290 EXACT', 12))
  g.push(tomDRect(90, 232, 520, 40, c104.panel, c104.teal, 1.5))
  g.push(tomDTxt(350, 250, 'TWO ROADS, ONE ANSWER — MACHINE PRECISION', 10.5, c104.tealInk, 'middle', '700'))
  g.push(tomDTxt(350, 266, '(0.8187308)⁴ and the single exponential exp(−4λt) both land 0.4493290', 10, c104.ink))
  g.push(tomDTxt(350, 296, 'four good bearings make one mediocre machine — series reliability is worse than any single part\u2019s', 10.5, c104.mid))
  return tomDSvg(700, 312, 'Four bearings in series with the R to the fourth identity pill 0.4493290 and the two roads one answer strip', g)
}

const tomDF5 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'THE WEAR-LIFE READ — CLEARANCE SPENT AGAINST ITS 0.15 mm LIMIT', 12, c104.ink))
  // top mini-graph: clearance vs hours
  g.push(tomDArrow(90, 180, 648, 180, c104.ink, 2))
  g.push(tomDArrow(90, 180, 90, 84, c104.ink, 2))
  g.push(tomDHalo(84, 92, 'clearance (mm)', 10, c104.ink, 'end'))
  g.push(tomDHalo(78, 99, '0.15', 9, c104.red, 'end', '700'))
  g.push(tomDTxt(82, 174, '0', 9, c104.mid, 'end'))
  g.push(tomDLine(90, 95.6, 640, 95.6, c104.red, 1.6, '5 4'))
  g.push(tomDHalo(600, 88, 'limit 0.15 mm', 10, c104.red, 'middle', '700'))
  const wearX = 90 + (75000 / 80000) * 550
  g.push(tomDLine(90, 180, wearX, 95.6, c104.teal, 2.4))
  g.push(tomDDot(wearX, 95.6, c104.red, 4.5))
  g.push(tomDLine(wearX, 95.6, wearX, 180, c104.red, 1.4, '4 4'))
  g.push(tomDHalo(605, 70, '75,000 h — limit reached', 10, c104.red, 'middle', '700'))
  g.push(tomDTxt(369, 202, 'service hours →', 10.5, c104.ink))
  // bottom bar: 0..80,000 h with the wear-life fill and the MTBF marker
  g.push(tomDRect(90, 252, 550, 24, c104.panel, c104.sep, 1.4))
  g.push(tomDRect(90, 252, (75000 / 80000) * 550, 24, c104.teal))
  g.push(tomDRect(90, 252, 550, 24, 'none', c104.ink, 1.4))
  g.push(tomDLine(90 + (50000 / 80000) * 550, 244, 90 + (50000 / 80000) * 550, 284, c104.ink, 2))
  g.push(tomDPill(190, 300, '0.002 mm per 1,000 h', 10.5))
  g.push(tomDPill(400, 300, 'MTBF 50,000 h', 10.5))
  g.push(tomDPill(575, 300, '75,000 h = 1.5 × MTBF', 10.5))
  g.push(tomDTxt(350, 340, 'wear is a rate law, not a chance law: the clearance climbs at 0.002 mm per 1,000 h until the 0.15 mm limit', 10.5, c104.mid))
  g.push(tomDTxt(350, 358, 'the verdict is engine-pinned: 75,000 h EXACT — wear-out arrives at 1.5 × MTBF, after the chance-clock\u2019s mean', 10.5, c104.mid))
  return tomDSvg(700, 372, 'The wear life read: clearance climbing at 0.002 mm per 1000 hours to the 0.15 mm limit at 75000 hours, 1.5 times MTBF', g)
}

const tomDF6 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'THE MAINTENANCE FAMILIES — THREE POLICIES AND ONE REPORT CARD', 12, c104.ink))
  const steps = [
    { x: 70, y: 225, n: 'CORRECTIVE', l1: 'fix after the event', l2: 'the failure sets the schedule' },
    { x: 270, y: 172, n: 'PREVENTIVE', l1: 'replace on the clock', l2: 'time-based, before failure' },
    { x: 470, y: 119, n: 'CONDITION-BASED', l1: 'act on measured evidence', l2: 'watch the wear rate, intervene' },
  ]
  steps.forEach((s, i) => {
    g.push(tomDRect(s.x, s.y, 170, 64, c104.white, c104.sep, 1.5, 6))
    g.push(tomDBadge(s.x + 20, s.y + 20, String(i + 1)))
    g.push(tomDTxt(s.x + 95, s.y + 24, s.n, 10, c104.ink, 'middle', '700'))
    g.push(tomDTxt(s.x + 95, s.y + 42, s.l1, 9, c104.mid))
    g.push(tomDTxt(s.x + 95, s.y + 55, s.l2, 9, c104.mid))
  })
  g.push(tomDArrow(243, 240, 267, 204, c104.sep, 1.8))
  g.push(tomDArrow(443, 187, 467, 151, c104.sep, 1.8))
  g.push(tomDRect(70, 300, 570, 40, c104.panel, c104.ink, 1.2))
  g.push(tomDTxt(355, 316, 'THE REPORT CARD — A = MTBF/(MTBF + MTTR)', 11, c104.tealInk, 'middle', '700'))
  g.push(tomDTxt(355, 332, '50,000/(50,000 + 40) = 0.9992006 — the down share 0.0007994', 10.5, c104.ink))
  g.push(tomDTxt(355, 358, 'named honestly as vocabulary: the families differ in WHEN they act — the carried constants live in the engine above', 10, c104.mid))
  return tomDSvg(700, 372, 'The maintenance families ladder: corrective, preventive and condition based with the availability report card 0.9992006', g)
}

// ------------------------------------------------------------------
// solution decks tomDS1, tomDS2 (exercise solution visual aids)
// ------------------------------------------------------------------
const tomDS1 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'SOLUTION DECK — AVAILABILITY AT A NEW MTTR = 100 h, AGAINST THE CARRIED 40 h', 11.5, c104.ink))
  g.push(tomDRect(80, 48, 250, 140, c104.white, c104.sep, 1.2, 6))
  g.push(tomDTxt(205, 74, 'THE CARRIED DECK', 10.5, c104.teal, 'middle', '700'))
  g.push(tomDTxt(205, 96, 'MTTR = 40 h', 10.5, c104.ink))
  g.push(tomDTxt(205, 118, 'A = 50,000/(50,000 + 40)', 10.5, c104.ink))
  g.push(tomDTxt(205, 140, '= 0.9992006', 12, c104.teal, 'middle', '700'))
  g.push(tomDTxt(205, 162, 'down share 0.0007994', 10, c104.mid))
  g.push(tomDRect(370, 48, 250, 140, c104.white, c104.sep, 1.2, 6))
  g.push(tomDTxt(495, 74, 'THE NEW DECK — MTTR = 100 h', 10.5, c104.amber, 'middle', '700'))
  g.push(tomDTxt(495, 96, 'MTTR = 100 h', 10.5, c104.ink))
  g.push(tomDTxt(495, 118, 'A = 50,000/(50,000 + 100)', 10.5, c104.ink))
  g.push(tomDTxt(495, 140, '= 0.9980040', 12, c104.amber, 'middle', '700'))
  g.push(tomDTxt(495, 162, 'down share 0.0019960', 10, c104.mid))
  g.push(tomDRect(80, 208, 540, 34, c104.panel, c104.ink, 1.2))
  g.push(tomDTxt(350, 230, 'the formula never changed — only MTTR did: the down share grows with the repair time', 10.5, c104.ink))
  g.push(tomDTxt(350, 268, 'one formula, two reads: 0.9992006 at 40 h against 0.9980040 at 100 h — repair time is availability\u2019s tax', 10, c104.mid))
  return tomDSvg(700, 284, 'Solution deck: availability 0.9992006 at MTTR 40 hours against 0.9980040 at MTTR 100 hours', g)
}

const tomDS2 = (): string => {
  const g: string[] = []
  g.push(tomDTxt(350, 20, 'SOLUTION DECK — THREE UNITS IN SERIES AT t = 10,000 h', 11.5, c104.ink))
  const bx = [115, 310, 505]
  bx.forEach((x, i) => {
    g.push(tomDRect(x, 95, 110, 70, c104.white, c104.sep, 1.5, 6))
    g.push(tomDTxt(x + 55, 119, `UNIT ${i + 1}`, 10, c104.ink, 'middle', '700'))
    g.push(tomDTxt(x + 55, 141, 'R = 0.8187308', 10, c104.teal, 'middle', '700'))
  })
  g.push(tomDArrow(225, 130, 310, 130, c104.ink, 2))
  g.push(tomDArrow(420, 130, 505, 130, c104.ink, 2))
  g.push(tomDPill(350, 215, 'R_sys = R³ = 0.5488116 EXACT', 12))
  g.push(tomDRect(90, 244, 520, 34, c104.panel, c104.teal, 1.5))
  g.push(tomDTxt(350, 266, 'the identity road agrees: exp(−3λt) = exp(−0.6) = 0.5488116 — same read at machine precision', 10, c104.tealInk))
  g.push(tomDTxt(350, 292, 'one fewer bearing buys real reliability: 0.5488116 against the four-bearing 0.4493290', 10, c104.mid))
  return tomDSvg(700, 304, 'Solution deck: three units in series giving R cubed 0.5488116 at 10000 hours by two roads', g)
}

// ------------------------------------------------------------------
// lesson export (1.4) — the chapter's closing seat
// ------------------------------------------------------------------
export const lessonTom104: Lesson = {
  id: 'tom-maintenance-failure-reliability',
  number: '1.4',
  title: 'Maintenance \u2014 Failure Concepts And Characteristics, Reliability, Failure',
  concepts: ['pair failure modes', 'wear and wear rate', 'contact fatigue', 'bath-tub curve', 'failure rate', 'reliability R(t)', 'MTBF', 'series systems', 'availability'],
  objectives: [
    'Read the pairs of 1.1 at service: turning pairs as bearing wear and seizure, sliding pairs as way wear and stick-slip, rolling and higher pairs as contact fatigue, screw pairs as thread wear',
    'File failures by characteristic — progressive wear, cyclic fatigue, corrosion, overload, and the faulty design/assembly/operation triad — and read the bath-tub curve\u2019s three regimes',
    'Run the reliability engine on the carried register: R(t) = exp(−λt) at λ = 2×10⁻⁵ per hour, MTBF = 50,000 h, the three pinned stations, and the series identity R⁴ = exp(−4λt)',
    'Price wear-out in hours (75,000 h = 1.5 × MTBF) and read availability A = MTBF/(MTBF + MTTR) = 0.9992006 across the maintenance families',
  ],
  prerequisites: ['tom-kinematic-pairs-and-chains'],
  sources: ['khurmi-gupta-theory-of-machines', 'nptel-iitkgp-kom', 'gate-pi-syllabus', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Machine In Service — Where the Pairs Go to Fail' },
    { kind: 'para', text: 'Lesson 1.1 minted this chapter\u2019s vocabulary: the kinematic pair — turning, sliding, rolling, screw, and the higher pairs of point and line contact — joined into kinematic chains, and lessons 1.2 and 1.3 made selected chains move (the four-bar\u2019s Grashof arithmetic, the slider-crank\u2019s stroke). This closing seat does something different and, for the practising engineer, equally necessary: it reads the SAME pairs after the machine has shipped. A pair is a contact, and a contact under load, in motion, over years is a consumable. The registry\u2019s planned title — maintenance, failure concepts and characteristics, reliability — is read here honestly as the machine-in-service view of the chapter: where each kind of pair goes to fail, how those failures characterize themselves, and what arithmetic a maintenance engineer runs on the results. The register carried is $R(t) = e^{-\\lambda t}$ on $\\lambda = 2 \\times 10^{-5}$ per hour — the GATE PI industrial-maintenance syllabus landing inside the machines chapter, because machines that are designed in this chapter\u2019s seats are MAINTAINED for the twenty years after. The seat closes the chapter by closing its loop: the pair vocabulary that built the mechanisms now prices what the mechanisms cost to keep running.' },
    { kind: 'para', text: 'The map is worth walking pair by pair, because each contact geometry writes its own failure signature. The TURNING pair — the revolute, the journal in its bearing — carries load through a nominal strip of contact whose surface slides as the shaft turns; its characteristic failures are BEARING WEAR, the clearance growing run by run, and SEIZURE, the terminal event when clearance loss, misalignment or lubricant breakdown lets the journal weld itself to its shell. The SLIDING pair — the prismatic, the block on its guide ways — spreads load over a larger conformal face and fails by WAY WEAR, the gradual loss of material that opens the fit, and by STICK-SLIP, the fit\u2019s dynamic protest at low speeds when static friction grabs and kinetic friction releases in alternation. The ROLLING pair — ball and roller elements between races — concentrates load onto tiny Hertzian contacts and fails by CONTACT FATIGUE: pitting, the surface flaking away under repeated cyclic contact stress. The SCREW pair wears its threads and loses position to backlash. And the HIGHER pairs — cams against followers, gear teeth in mesh — carry their line contacts through the same pitting fatigue with SCUFFING added: lubricant breakdown letting metal transfer metal-to-metal at the sliding tip of the contact. One sentence covers the whole map: contact geometry decides the failure mode.' },
    { kind: 'figure', caption: 'Figure F1 — The pair-failure map: five pair kinds of 1.1 read at service, each with its characteristic failure mode and the contact-geometry verdict', svg: tomDF1() },
    { kind: 'para', text: 'Figure F1\u2019s five panels reward a second look for the LOGIC connecting them, because the failure modes are not a list to memorize but consequences to derive. Where the pair CONFORMS — journal in bearing, block on ways — the load spreads and the material fails slowly, by wear: a progressive, measurable loss whose rate can be tabulated, extrapolated and budgeted. Where the pair CONCENTRATES — rolling element on race, cam lobe on follower, tooth flank on tooth flank — the contact stress is enormous and cyclic, and the material fails by fatigue: cracks growing under repeated contact cycles until a pit erupts at the surface. Where the pair both concentrates and slides — the higher pairs — scuffing joins pitting, because the sliding component of the contact adds frictional heat to the stress cycle. And where the pair is a THREAD — the screw pair — every engagement wipes the lubricant across a small wearing volume, and the accumulated wear appears as backlash, a lost-motion budget the machine\u2019s positioning accuracy pays. The engineering payoff is that a pair\u2019s failure file can be PREDICTED from its kinematics alone, before any measurement: read the pair type off the joint and you have read its first-order maintenance story. That is why this seat belongs inside the mechanisms chapter — the failure modes grow out of 1.1\u2019s pair definitions, not out of a maintenance manual.' },
    { kind: 'para', text: 'Failure CHARACTERISTICS are the second half of the registry title, and the taxonomy the maintenance office actually files reports under. WEAR is the progressive mode: material loss that accumulates monotonically with service, measurable with a micrometer, and — the property that makes it engineerable — describable by a RATE. A wear rate turns wear from a fate into an arithmetic: if a fit loses depth at a known rate, the time to its limit is a division, and the seat\u2019s wear-life read below performs exactly that division. FATIGUE is the cyclic mode: crack initiation and growth under repeated stress cycles, and its signature is the SUDDEN LATE-LIFE BETRAYAL — long incubation, no external warning, then fracture. This book names fatigue honestly as the stress side of the story and hands the analysis to its proper shelves — strength-of-materials ch.9 owns the stress-life arithmetic and machine design owns the components; here fatigue appears only as the characteristic that inspection cannot watch in time. CORROSION is the chemical mode: the environment attacking material, often accelerated wherever wear has freshly exposed surface. OVERLOAD is the abuse mode: a load the member was never sized for, instantaneous and obvious in the wreckage. And behind the physical modes stands the operational triad — FAULTY DESIGN, FAULTY ASSEMBLY, FAULTY OPERATION — the human modes the bath-tub\u2019s early band will price. Five characteristics, four physical and one triad; every failure report files into one of them.' },
    { kind: 'para', text: 'The operational triad deserves its own paragraph, because it is the one failure source the maintenance office can actually CORRECT, and the bath-tub\u2019s early band is its receipt. FAULTY DESIGN: a pair specified for a load spectrum it never sees in the catalogue — the wear rate and the fatigue life were priced for duty cycle A while the plant runs duty cycle B; the failure is faithful, the specification was not. FAULTY ASSEMBLY: the correct parts joined wrongly — a bearing seated cocked, a guide scraped to the wrong bearing pattern, a bolt pattern torqued out of sequence; the design\u2019s arithmetic never had a chance. FAULTY OPERATION: the machine abused past its register — overload, contaminated lubricant, a guard removed that also fed the oil supply. The triad matters to THIS seat because it explains why infant mortality is a falling-rate regime: defects are not random chemical events, they are recoverable HUMAN ones, and screening, commissioning discipline and operator training burn the triad out of a population. It also explains the maintenance families\u2019 deepest economics: preventive and condition-based programs are, among other things, institutional memory against the triad\u2019s return — the checklist that stops the same faulty assembly recurring on the next machine. A machine that has left the triad behind ages into the chance regime honestly — and the exponential law, the seat\u2019s engine below, is what that honesty looks like on paper.' },
    { kind: 'callout', tone: 'insight', title: 'The taxonomy\u2019s hinge', text: 'The two deepest characteristics point in opposite directions, and maintenance EXISTS in the difference. Wear is gradual — it gives you time, instruments, and a rate law you can extrapolate; the whole discipline of condition monitoring lives on wear\u2019s honesty. Fatigue is sudden — it gives you no warning between sound and fractured, which is why fatigue must be designed OUT (stress margins, surface finish, fillets) rather than watched for. A maintenance program that treats a fatigue-limited part the way it treats a wear-limited part has confused the two clocks this seat keeps separate throughout.' },
    { kind: 'terms', items: [
      { term: 'Failure', def: 'Any departure of a machine from its specified function — a bearing seized, a guide worn past its clearance limit, a tooth pitted through its profile. Failure is a defined event judged against a specification, not a vague sense of breakdown.' },
      { term: 'Reliability', def: 'The probability that a component or system performs its specified function without failure for a stated time under stated conditions: $R(t) = e^{-\\lambda t}$ on the constant-rate register. A number between 0 and 1, meaningful only at a stated $t$.' },
      { term: 'Failure rate', def: 'Expected failures per unit time of service, $\\lambda$ — here $2 \\times 10^{-5}$ per hour. During the bath-tub\u2019s useful-life band the rate is near-constant, which is the assumption the exponential law is built on.' },
      { term: 'MTBF', def: 'Mean time between failures, $1/\\lambda$ on the constant-rate register: 50,000 h carried in this seat. An average over the whole population — not a promise about any one machine.' },
      { term: 'MTTR', def: 'Mean time to repair — the average clock time a failed machine spends down, carried here as 40 h. The availability formula\u2019s second input, and the maintenance program\u2019s own efficiency report.' },
      { term: 'Availability', def: 'The fraction of time a machine is fit for service: $A = \\text{MTBF}/(\\text{MTBF} + \\text{MTTR})$ — the reliability engine\u2019s report card on a maintenance program, read at 0.9992006 on the carried register.' },
    ] },
    { kind: 'heading', text: 'The Bath-Tub Curve — a Machine\u2019s Life Story' },
    { kind: 'para', text: 'Plot the failure RATE — not the failure count — of a population of machines against service time, and the same curve emerges so reliably that it carries a household name: the bath-tub. Three regimes. In INFANT MORTALITY the rate starts high and FALLS: the population sheds its defective members early — the faulty-design, faulty-assembly and faulty-operation triad showing itself within the first hours and weeks — until what remains is the sound herd. In USEFUL LIFE the rate flattens to a near-constant value: failures become chance events, independent of age, each arriving at the steady rate λ the register carries; this is the exponential law\u2019s home, and the band this seat\u2019s whole engine assumes. In WEAR-OUT the rate CLIMBS: the wear mechanisms of the first section — clearance growing, pits multiplying, backlash opening — accumulate until failure stops being a chance and becomes a destiny. The three phases dictate three different maintenance logics — screen or burn in the infants, run the middle on chance arithmetic, and retire or overhaul the wear-outs. Figure F2 draws the story to scale with the useful-life band shaded, because that band is where the reliability engine below is legally entitled to operate.' },
    { kind: 'figure', caption: 'Figure F2 — The bath-tub curve to scale: infant mortality falling, the shaded useful-life band at near-constant rate, wear-out climbing', svg: tomDF2() },
    { kind: 'para', text: 'Each regime deserves its own honest sentence. INFANT MORTALITY is a manufacturing and assembly story: castings with voids, fits assembled dirty, bolts under-torqued, alignments set by eye — the defective tail of any production run. Its maintenance logic is SCREENING, not repair: burn in, run the acceptance test, and let the defective members fail at the factory\u2019s expense rather than the customer\u2019s. The falling rate means every hour survived makes the NEXT hour safer — the exact opposite of what wear will later do. USEFUL LIFE is the chance regime: failures arrive like radioactive decays, each instant carrying the same small probability regardless of how old the machine is. That age-independence is not an approximation the maintenance engineer apologizes for; it is the observed character of the middle band, and it is precisely what licenses the constant λ in $R(t) = e^{-\\lambda t}$. WEAR-OUT is the accumulated-damage regime: every progressive mechanism from the first section finally saturating, the failure rate bending upward, and the population thinning by DESIGN rather than by chance. Its logic is replacement on schedule or on evidence. The bath-tub\u2019s teaching point is that a machine\u2019s life is three different PROBABILITY stories, and a maintenance program must know which story it is in before it can price any action.' },
    { kind: 'callout', tone: 'warn', title: 'Rate, not count', text: 'The bath-tub\u2019s vertical axis is the failure RATE λ(t) — failures per unit time of the SURVIVING population — and misreading it as a failure count produces this seat\u2019s most common misconception. In the useful-life band the rate is flat but the failures are real and accumulating steadily; a flat rate does not mean failures have stopped. Conversely, in wear-out the rising rate does not mean the machine suddenly got worse overnight — the damage was accumulating all along, and the rate is only the damage becoming visible in the statistics.' },
    { kind: 'terms', items: [
      { term: 'Wear', def: 'Progressive loss of material from a surface in relative motion — the gradual, rate-law failure mode. Quantified as a wear rate (depth or volume per unit time or distance); the sliding-pair register below prices one at 0.002 mm per 1,000 h.' },
      { term: 'Fatigue', def: 'Progressive crack growth under repeated (cyclic) stress, ending in sudden fracture after a long silent incubation — the sudden late-life betrayal. The stress-side analysis belongs to strength-of-materials ch.9 and machine design; here it is named as a failure characteristic.' },
      { term: 'Pitting', def: 'Contact fatigue\u2019s surface signature: small craters where material has flaked away under repeated contact stress — the rolling pair\u2019s and higher pair\u2019s characteristic failure mode.' },
      { term: 'Scuffing', def: 'Lubricant breakdown at a sliding contact letting metal transfer metal-to-metal — the higher pair\u2019s second mode, riding on the sliding component that cam and gear contacts carry.' },
      { term: 'Stick-slip', def: 'The sliding pair\u2019s low-speed instability: static friction grabs, kinetic friction releases, and the motion proceeds in jerks that stress the fit and spoil the finish.' },
      { term: 'Seizure', def: 'The turning pair\u2019s terminal event: clearance lost or lubricant gone, journal and bearing welding into immobility. Failure by definition — the machine stops.' },
      { term: 'Infant mortality', def: 'The bath-tub\u2019s first regime: a falling failure rate as the population sheds its defective members — manufacturing and assembly defects expressing themselves early in service.' },
      { term: 'Wear-out', def: 'The bath-tub\u2019s last regime: a rising failure rate as accumulated damage saturates — the regime the wear-life read below prices in hours.' },
    ] },
    { kind: 'heading', text: 'The Reliability Engine — R(t) on the Carried Register' },
    { kind: 'para', text: 'Now the engine. RELIABILITY is defined as a probability: the chance that a component performs its specified function without failure through the interval $[0, t]$ — written $R(t)$, a number between 0 and 1, always quoted at a stated time. On the constant-rate register the definition acquires its famous closed form, the EXPONENTIAL FAILURE LAW: $R(t) = e^{-\\lambda t}$. The derivation is one line of honest probability: if failures arrive at rate λ independently of age, then surviving to $t$ is the event of no arrival in $[0, t]$, and the Poisson count of such arrivals is zero with probability exactly $e^{-\\lambda t}$. The carried register prices λ at 2×10⁻⁵ per hour, and the law immediately draws the curve Figure F3 shows: survival 1 at the start, falling steeply at first, then flattening as the exponential\u2019s long tail takes over. Three stations anchor the curve at engine truth, and the seat quotes them exactly as the pin engine prints them: 0.8187308 at 10,000 h, 0.6703200 at 20,000 h, and 0.3678794 at 50,000 h — the last being the special station the next paragraph names.' },
    { kind: 'figure', caption: 'Figure F3 — The exponential survival law to scale with the three pinned stations: 0.8187308 at 10,000 h, 0.6703200 at 20,000 h, and the e⁻¹ station 0.3678794 at MTBF 50,000 h', svg: tomDF3() },
    { kind: 'para', text: 'The three stations read like a lesson in what exponential actually feels like. At 10,000 h — one-fifth of a mean life — survival is 0.8187308: better than four machines in five are alive. At 20,000 h — two-fifths of a mean life — survival is 0.6703200: two-thirds alive, the fall slowing as the curve flattens. And at 50,000 h — exactly ONE mean life — survival is 0.3678794: $e^{-1}$, the number the exponential keeps for its own mean. The teaching point is the last station\u2019s honest shock: MTBF is not the age at which a machine is expected to fail — it is the population average, and by that average only the e⁻¹ fraction survives while roughly two-thirds of the population has already been claimed. MTBF is a MEAN, not a median: the exponential\u2019s long tail of rare long-lived survivors drags the average well above the age by which half the population is gone. That distinction — mean life versus median life versus design life — is the difference between a correct reliability calculation and an optimistic one, and examination questions bank on exactly this confusion. Survival arithmetic also runs backward: the probability of failure before $t$ is $1 - R(t)$, which is why the same three stations serve the failure side of the ledger.' },
    { kind: 'callout', tone: 'definition', title: 'Reliability, formally', text: 'For a stated component, a stated function, stated conditions and a stated interval: RELIABILITY is the probability of no failure in the interval, $R(t) = P(T > t)$ with $T$ the random time to failure. On the constant-rate register this becomes the exponential failure law $R(t) = e^{-\\lambda t}$. Two duties come with the definition: quote the time (reliability without a stated $t$ is meaningless — survival for one hour is not survival for a year), and quote the conditions (a bearing\u2019s reliability in clean oil is not its reliability in grinding slurry).' },
    { kind: 'callout', tone: 'theorem', title: 'The exponential failure law and the mean', text: 'If failures arrive at a constant rate λ — the useful-life band of the bath-tub — then: (i) survival to time $t$ is $R(t) = e^{-\\lambda t}$; (ii) the mean time between failures is $\\text{MTBF} = 1/\\lambda$; (iii) at one mean life the survival is $R(\\text{MTBF}) = e^{-1} = 0.3678794$ — the engine-pinned e⁻¹ station. The three statements are one statement read three ways. On the carried register, λ = 2×10⁻⁵ per hour gives MTBF = 50,000 h EXACT and the stations 0.8187308, 0.6703200, 0.3678794 at 10,000, 20,000 and 50,000 h.' },
    { kind: 'para', text: 'MTBF — mean time between failures — deserves its anatomy paragraph, because the acronym does more work in examinations than in machines. MEAN: the average over a whole population of failure times, computed as 1/λ on the constant-rate register; the carried λ = 2×10⁻⁵ per hour prices it at 50,000 h EXACT. BETWEEN: on a repairable machine it is the average clock time between successive failures; on a non-repairable component the same arithmetic is quoted as MTTF, mean time to failure — the same number, different bookkeeping, and the distinction is worth a mark. What MTBF is NOT is the honest trap list: it is not the age at which a machine should be replaced (the wear-life read below owns that decision); it is not the age by which half the population has failed (the exponential\u2019s median is shorter than its mean); and it is not a guarantee for the individual machine — the exponential is MEMORYLESS, so a machine that has survived 49,999 h without failure carries exactly the same future risk as one fresh from the crate. That memorylessness is the exponential\u2019s most examined property and its most counterintuitive: age buys no wisdom in the chance regime. All the wisdom the middle band offers lives in the rate λ itself.' },
    { kind: 'para', text: 'What the survival law is FOR deserves a paragraph of honest uses, because $R(t)$ is not a wall decoration but a planning instrument. Population planning: a fleet of N identical machines run to t hours yields N·R(t) survivors on average — the arithmetic that sizes overhaul shops and spare-part stocks against the chance regime (the wear clock below governs the rest). Warranty pricing: the probability that a unit fails within its warranty window is $1 - R(t_{\\text{win}})$, so the exponential turns a promise into a priced liability. Acceptance testing: a demonstration that a component meets a stated survival at a stated time is a sampling problem built on the same law — the exponential supplies the hypothesis, the test supplies the verdict. And the honest limitation: the law prices the chance regime ONLY — it knows nothing of infant mortality (screen first) and nothing of wear-out (schedule the division); quoting an exponential survival beyond the useful-life band is extrapolation, not engineering. Each use above needs the same three duties the definition imposed: state the component, state the conditions, state the time. A reliability number stripped of its three states is not a number; it is a wish. The seat\u2019s stations are quoted with all three attached, and the exercises hold the same discipline.' },
    { kind: 'heading', text: 'Series Systems — the R⁴ Identity' },
    { kind: 'para', text: 'Real machines are chains. A spindle runs on four bearings; lose any one and the spindle fails — the components stand in SERIES, and the system\u2019s reliability is the probability that every link survives. Independence gives the product rule: $R_{\\text{sys}} = R_1 \\cdot R_2 \\cdot R_3 \\cdot R_4$, and with four identical bearings each at $R = e^{-\\lambda t}$, the system reads $R_{\\text{sys}} = R^4 = e^{-4\\lambda t}$. That compact identity is the seat\u2019s algebraic centerpiece, and the pin engine certifies it at machine precision: at t = 10,000 h the single-bearing survival is 0.8187308, so the product road gives (0.8187308)⁴ while the exponent road gives $e^{-0.8}$ — and both land on 0.4493290 to the last quoted digit. Two roads, one answer: the product of four exponentials is the exponential of the summed exponents, which is why series reliability of identical parts is so pleasant to compute and so clean to check. The number itself is the warning: four bearings, each 82 percent reliable at 10,000 h, together 45 percent reliable — the system has already lost more reliability than any single link still holds. Series arithmetic is a reliability TAX, and it compounds per link.' },
    { kind: 'figure', caption: 'Figure F4 — The four-bearing series deck: each link at R = 0.8187308, the system at R⁴ = 0.4493290, the product road and the exponent road agreeing at machine precision', svg: tomDF4() },
    { kind: 'para', text: 'The design consequences of the product rule deserve their own slow read, because series arithmetic punishes scale. FIRST: the system is always worse than its worst part — $R_{\\text{sys}} = R^4$ with every $R < 1$ sits below any single $R$, and the gap widens with every link added. The four-bearing spindle\u2019s 0.4493290 at 10,000 h says that a machine built from individually good parts is collectively mediocre; reliability is a property of the ARCHITECTURE as much as of the components. SECOND: the equal-share intuition fails. When links are identical each contributes its full multiplicative drag, and the arithmetic rewards FEWER PARTS as much as BETTER PARTS — which is why good designs delete components before they upgrade them. THIRD: the exponent is the honest scoreboard — $R^4 = e^{-4\\lambda t}$ shows that four identical series components behave exactly like ONE component at four times the failure rate. The machine as a whole runs at four times a bearing\u2019s rate, and its own mean life is a quarter of a bearing\u2019s. That consolidation — N series links collapsing into one equivalent link at N times the rate — is the working engineer\u2019s shortcut and the examiner\u2019s favorite identity: count the links, multiply the rate, read one exponential. The exercises run the same collapse at three links so the pattern is earned, not memorized.' },
    { kind: 'callout', tone: 'exam', title: 'GATE PI/ME — the maintenance register', text: 'This seat IS the GATE PI industrial-maintenance syllabus landing inside the machines chapter, and the exam map is honest about its topics: failure concepts and characteristics (wear, fatigue, corrosion, overload, the faulty design/assembly/operation triad); the bath-tub curve\u2019s regimes; the exponential reliability law $R(t) = e^{-\\lambda t}$ with failure-rate and MTBF conversions; series and parallel system reliability (series multiplies the survivals; parallel of independent units is $1 - \\prod(1 - R_i)$); and availability $A = \\text{MTBF}/(\\text{MTBF} + \\text{MTTR})$ with maintainability named as MTTR\u2019s discipline. Typical items hand you λ and t and ask for R; hand you R and ask for the system; hand you MTBF and MTTR and ask for availability. The pinned stations here — 0.8187308, 0.6703200, 0.3678794, 0.4493290, 0.9992006 — are the exact shape of examination answers: quoted decimals, no rounding drift.' },
    { kind: 'heading', text: 'Wear-Out Priced in Hours — the Sliding-Pair Read' },
    { kind: 'para', text: 'The sliding pair now pays the seat\u2019s most satisfying dividend, because way wear — the first section\u2019s progressive mode — is a RATE LAW, and rate laws divide. The carried register: a guide way loses depth at 0.002 mm per 1,000 h of service; the fit\u2019s function is specified by a clearance limit of 0.15 mm — beyond it the machine loses its geometry, and the pair is FAILED by definition. The wear-life arithmetic is one division: 0.15 mm ÷ 0.002 mm/1,000 h = 75 thousand hours — 75,000 h EXACT, the engine\u2019s pinned verdict. Figure F5 draws the line climbing at its rate until it meets the limit, and the verdict pill beneath: 75,000 h = 1.5 × MTBF. That last comparison is the teaching centerpiece, because it puts the two clocks on one dial: the CHANCE clock (the exponential, mean 50,000 h) and the WEAR clock (the line, limit 75,000 h) run side by side, and wear-out arrives a full half-mean-life AFTER the chance regime\u2019s mean. A maintenance program that quoted MTBF as this machine\u2019s service life would retire it 25,000 h early; one that ignored wear would run it past its geometry. The honest read prices both clocks and lets the shorter hand govern each decision.' },
    { kind: 'figure', caption: 'Figure F5 — The wear-life bar: clearance climbing at 0.002 mm per 1,000 h to the 0.15 mm limit, the verdict 75,000 h EXACT = 1.5 × MTBF, the MTBF marker for scale', svg: tomDF5() },
    { kind: 'para', text: 'The two clocks deserve their formal introduction, because conflating them is the seat\u2019s biggest conceptual trap — and the examiner\u2019s. The CHANCE clock is the exponential law: failures arriving independently of age at rate λ, survival $R(t) = e^{-\\lambda t}$, mean life 1/λ = 50,000 h. The WEAR clock is the rate law: damage accumulating with service, the clearance climbing at 0.002 mm per 1,000 h to its 0.15 mm limit at 75,000 h. They differ in every property that matters. The chance clock is memoryless — yesterday\u2019s survival buys nothing; the wear clock is cumulative — every hour of service is a withdrawal from a fixed account. The chance clock governs SUDDEN functional failures in the useful-life band; the wear clock governs the gradual drift that ends in the wear-out regime where the bath-tub\u2019s rate finally climbs. And their arithmetic differs in kind: reliability MULTIPLIES across series links, while wear depths ADD across mechanisms — each mechanism\u2019s rate contributes to the same clearance. The design translation: against the chance clock you buy redundancy and better components; against the wear clock you buy materials, lubrication and cleanliness, and you SCHEDULE the replacement the division just computed. A machine\u2019s service plan is the two clocks\u2019 shorter hand — here wear-out at 75,000 h, 1.5 × MTBF, governs the geometry decision while the chance clock governs the spares stock.' },
    { kind: 'callout', tone: 'insight', title: 'MTBF is not wear life', text: 'The seat\u2019s most examined distinction, compressed: MTBF = 50,000 h is the chance clock\u2019s mean — where survival reads e⁻¹ = 0.3678794 — while the wear life 75,000 h is the rate law\u2019s verdict — where the clearance hits its 0.15 mm limit. They are different clocks for different failures, and the honest ratio between them (1.5 here) is a design OUTCOME, not a law of nature: change the wear rate or the limit and the ratio moves; change λ and the stations move. Never quote one when the question asks for the other.' },
    { kind: 'heading', text: 'The Maintenance Families and Availability' },
    { kind: 'para', text: 'The maintenance FAMILIES are named here honestly as vocabulary — the seat carries no invented constants for them, because their numbers live in plant records, not in this register. PREVENTIVE maintenance acts on the CLOCK: inspection, lubrication and replacement on a schedule derived from the wear-life arithmetic — the family that owns the 75,000 h verdict. CORRECTIVE maintenance acts on the EVENT: run to failure, then repair — the family the MTTR = 40 h register prices, and the honest baseline every preventive program must beat to justify its own cost. CONDITION-BASED maintenance acts on the EVIDENCE: watch the wear rate with instruments — oil-debris counts, clearance probes, vibration signatures — and intervene when the trend approaches the limit rather than when the calendar says so; the family that turns the wear clock\u2019s straight line into a monitored curve. The families differ in WHEN they act, and a real plant runs all three at once on different components. What unifies them into one number is AVAILABILITY: the fraction of time the machine is fit for service, $A = \\text{MTBF}/(\\text{MTBF} + \\text{MTTR})$. On the carried register: 50,000/(50,000 + 40) = 0.9992006, with the down share 0.0007994. Figure F6 stacks the families and prints the report card.' },
    { kind: 'figure', caption: 'Figure F6 — The maintenance families ladder: corrective, preventive, condition-based — and the availability report card A = 0.9992006 on the carried register', svg: tomDF6() },
    { kind: 'para', text: 'Availability rewards a slow read, because its two inputs are the two programs. The numerator is the RELIABILITY program\u2019s product: every improvement in λ — better components, fewer series links, cleaner operation — lengthens MTBF and lifts A. The denominator carries the MAINTAINABILITY program\u2019s product: every hour shaved off MTTR — better diagnostics, staged spares, trained crews — also lifts A, and with MTTR = 40 h against MTBF = 50,000 h the repair term is the small fraction of the denominator that a maintenance crew DIRECTLY controls. The carried read, 0.9992006, says the machine is fit 99.92006 percent of the time and down 0.0007994 of it — and that down share is the honest number to hand a production manager, because it converts directly into lost schedule. The examination read follows: availability sits just under 1 whenever MTTR is small against MTBF, and the interesting arithmetic lives in the deviation from unity — in the 0.0007994, not in the 0.9992006. This is also the seat\u2019s honest word on the families: preventive programs cost money to move failures from event-time to chosen-time, and availability is the number that prices whether they succeeded.' },
    { kind: 'para', text: 'The condition-based family earns its closing paragraph, because it is where this seat\u2019s two clocks finally meet in one instrument panel. The wear clock\u2019s rate law gives condition monitoring its TARGETS: the clearance a probe can read, the debris an oil sample can count, the backlash a dial indicator can feel — each a physical read of the wear rate at work. The chance clock\u2019s exponential gives monitoring its LIMITS: no instrument watches a fatigue crack grow through its silent incubation, which is why condition-based programs complement — never replace — the design-out discipline fatigue demands. The availability formula then prices the whole panel: every hour of early warning converts a random 40-h corrective stop into a scheduled, shorter stop, and MTTR falls — the denominator the crew controls. Vocabulary stays honest here: the seat carries no invented constants for instrument thresholds or alarm bands, because those live in the plant\u2019s own records against the same limit the register carries — the 0.15 mm clearance. What the seat DOES carry is the shape of the argument: measure the rate, compare the trend to the limit, schedule the intervention — the wear-life division performed continuously instead of once.' },
    { kind: 'para', text: 'And the chapter closes where it began, with the pairs. Lesson 1.1 defined them; 1.2 made the four-bar walk its Grashof arc; 1.3 drove the slider-crank and timed the quick-return; and this seat watched the same pairs age — turning pairs into bearings that wear and seize, sliding pairs into ways that open their clearance, rolling and higher pairs into contacts that pit and scuff — and then priced the watching: a bath-tub for the life story, an exponential for the chance regime, a product rule for the series machine, a division for the wear life, a ratio for availability. The pinned witnesses stand: λ = 2×10⁻⁵ per hour, MTBF = 50,000 h, the stations 0.8187308, 0.6703200, 0.3678794, the series identity $R^4 = e^{-4\\lambda t}$ at 0.4493290 and machine precision, availability 0.9992006, wear life 75,000 h = 1.5 × MTBF. The GATE PI register now rides inside the machines shelf, and chapter 2 takes the hand-off: velocity analysis, where the mechanisms of 1.1–1.3 — the four-bar, the slider-crank, the quick-return — get their MOTION priced, links turning on the very pairs this seat has watched wear. The chapter is complete.' },
    { kind: 'example', title: 'Worked example — C4: the reliability ledger on the carried register', steps: [
      'The register: λ = 2×10⁻⁵ failures per hour through the useful-life band; MTTR = 40 h; the sliding pair wears at 0.002 mm per 1,000 h against a 0.15 mm clearance limit.',
      'Take the mean first: MTBF = 1/λ = 50,000 h EXACT — the chance-clock\u2019s mean.',
      'Now the survival law $R(t) = e^{-\\lambda t}$: at t = 10,000 h the exponent λt = 0.2, so R reads $e^{-0.2}$ = 0.8187308.',
      'Double the service: at t = 20,000 h, λt = 0.4 and R = $e^{-0.4}$ = 0.6703200 — survival falls, but by less than half.',
      'Now, one mean life: at t = 50,000 h, λt = 1 and R = $e^{-1}$ = 0.3678794 — the e⁻¹ station, with roughly two-thirds of the population already gone.',
      'So, the series machine: four identical bearings carry the spindle, giving $R_{\\text{sys}} = R^4 = e^{-4\\lambda t}$; at t = 10,000 h both roads — (0.8187308)⁴ and $e^{-0.8}$ — land 0.4493290, agreeing at machine precision.',
      'Check the report card next: A = MTBF/(MTBF + MTTR) = 50,000/50,040 = 0.9992006, the down share 0.0007994.',
      'Hence, the wear clock: 0.15 mm ÷ 0.002 mm per 1,000 h = 75,000 h EXACT — wear-out\u2019s verdict — and 75,000/50,000 = 1.5 × MTBF.',
      'Read the two clocks together: chance failures claim about two-thirds of the population by one mean life, while the wear limit arrives 1.5 mean lives in — the wear clock governs geometry, the chance clock governs spares.',
      'The verdict: MTBF 50,000 h; stations 0.8187308, 0.6703200, 0.3678794; series 0.4493290; availability 0.9992006; wear life 75,000 h — the whole register in one ledger, every read engine-pinned.',
    ], answer: 'MTBF = 50,000 h EXACT; R(10,000) = 0.8187308, R(20,000) = 0.6703200, R(50,000) = 0.3678794 (the e⁻¹ station); R_sys = R⁴ = 0.4493290 at 10,000 h; A = 0.9992006 with down share 0.0007994; wear life 75,000 h EXACT = 1.5 × MTBF.' },
    { kind: 'para', text: 'Solve on the carried register — λ = 2×10⁻⁵ per hour, MTBF = 50,000 h, MTTR = 40 h, the sliding pair wearing at 0.002 mm per 1,000 h against its 0.15 mm clearance limit — unless a question states otherwise; quote the engine\u2019s stations exactly.' },
    { kind: 'exercises', title: 'Seat 1.4 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define reliability R(t) and write its carried-register form.',
          solution: [
            'Split the definition into its parts first: a stated component, a stated function, stated conditions, a stated interval.',
            'Take reliability as the probability of NO failure in the interval $[0, t]$ — formally $R(t) = P(T > t)$, with T the random time to failure.',
            'Now the carried register: failures arrive at the constant rate λ = 2×10⁻⁵ per hour through the useful-life band.',
            'Hence the exponential failure law: $R(t) = e^{-\\lambda t}$ — a number from 1 down toward 0, meaningful only at a stated t and under stated conditions.',
          ],
          answer: 'R(t) is the probability of no failure in [0, t]; on the carried register R(t) = exp(−λt) with λ = 2×10⁻⁵ per hour.' },
        { q: 'Why does a turning pair fail as bearing wear, and what is its terminal event?',
          solution: [
            'Read the geometry first: the journal sits in its bearing with a designed clearance, and the rubbing surface slides as the shaft turns.',
            'So, material leaves the surfaces run by run — the clearance GROWS, which is bearing wear: a progressive, rate-law loss.',
            'Watch the consequences pile up: growing clearance brings misalignment, vibration, and a thinning lubricant film.',
            'Hence the terminal event: SEIZURE — clearance lost or film gone, journal and bearing welding into immobility; failure by definition, and the machine stops.',
          ],
          answer: 'Progressive bearing wear — clearance growth on the sliding rubbing surface; the terminal event is seizure.' },
        { q: 'What does the failure rate λ measure, and why is a constant λ the useful-life band\u2019s signature?',
          solution: [
            'Take the dimensions first: λ counts expected failures per unit time of service — here 2×10⁻⁵ per hour.',
            'Now the bath-tub\u2019s shape: in the infant band the rate FALLS as defects burn off; in the wear-out band it CLIMBS as damage saturates.',
            'In between, the rate flattens: failures arrive by chance, independent of the machine\u2019s age.',
            'That near-constancy IS the useful-life band — and the exact assumption the exponential law $R(t) = e^{-\\lambda t}$ is built on.',
          ],
          answer: 'λ is the expected failures per unit time; its near-constancy in the middle band is the useful-life signature and licenses R(t) = exp(−λt).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute R at 10,000 h and at 20,000 h on the carried register, and state what doubling the service costs.',
          solution: [
            'Split the exponent first: at t = 10,000 h, λt = 2×10⁻⁵ × 10,000 = 0.2.',
            'So R(10,000) = $e^{-0.2}$ = 0.8187308 — the first pinned station.',
            'Now at t = 20,000 h: λt = 0.4, so R = $e^{-0.4}$ = 0.6703200 — the second station.',
            'Check the cost: survival fell well short of half, because the exponential flattens — each extra 10,000 h costs less than the last.',
            'Hence the shape lesson: the curve is steep early and shallow late, and the pinned stations 0.8187308 and 0.6703200 are its honest witnesses.',
          ],
          answer: 'R(10,000) = 0.8187308 and R(20,000) = 0.6703200; the doubled service costs far less than half the survivors — the exponential\u2019s flattening shape.' },
        { q: 'Carry MTBF from λ, and state two things MTBF is not.',
          solution: [
            'Take the reciprocal: MTBF = 1/λ = 1/(2×10⁻⁵) = 50,000 h EXACT.',
            'Say what it IS: the mean of the exponential life distribution — the population\u2019s average clock between failures.',
            'Now what it is NOT, first: not the age at which a machine should be replaced — the wear-life division (75,000 h below) owns that decision.',
            'And second: not the age by which half the population has failed — the exponential\u2019s median sits below its mean, and at one mean life only e⁻¹ = 0.3678794 survive.',
          ],
          answer: 'MTBF = 50,000 h EXACT; it is neither the replacement age (the wear-life\u2019s job) nor the median life (only e⁻¹ survive at one mean).' },
        { q: 'Compute the availability on the carried register and identify which input the maintenance crew directly controls.',
          solution: [
            'Gather the register: MTBF = 50,000 h and MTTR = 40 h.',
            'Take the ratio: A = MTBF/(MTBF + MTTR) = 50,000/50,040.',
            'So A = 0.9992006, and the down share is its complement, 0.0007994.',
            'Now the levers: the numerator is the reliability program\u2019s product; the MTTR term is the crew\u2019s own — diagnostics, staged spares, training.',
            'Hence the honest read: quote the 0.0007994 to the production manager — it converts directly into lost schedule.',
          ],
          answer: 'A = 50,000/50,040 = 0.9992006 (down share 0.0007994); the crew-controlled input is MTTR.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Why is fatigue called the sudden late-life betrayal, and why does this seat only NAME it?',
          solution: [
            'Follow the crack first: under repeated cyclic stress, a contact or member incubates a subsurface crack over many cycles with no exterior change.',
            'So the outside evidence stays silent — inspection still sees a sound surface while the damage clock runs.',
            'Then the last cycle fractures the part: sudden, late in life, no warning between sound and broken — the betrayal.',
            'Now the honest jurisdiction: the stress-side arithmetic (S-N curves, fatigue limits, stress concentration) belongs to strength-of-materials ch.9 and to machine design.',
            'Hence this seat\u2019s role: name fatigue as a failure CHARACTERISTIC — the one maintenance cannot inspect in time, only design out.',
          ],
          answer: 'Fatigue incubates silently under cyclic stress, then fractures suddenly; the seat names it and hands the stress-side analysis to its proper books.',
          figures: [{ caption: 'The bath-tub deck: fatigue\u2019s late-life signature is why the useful-life band\u2019s chance regime cannot be watched into safety.', svg: tomDF2() }] },
        { q: 'Name the bath-tub\u2019s three regimes and the failure character of each.',
          solution: [
            'Read the curve from the left: INFANT MORTALITY — the failure rate starts high and FALLS as defects burn off; a manufacturing and assembly story.',
            'Now the middle: USEFUL LIFE — the rate flattens to near-constant; failures become chance events, independent of age.',
            'And the right: WEAR-OUT — the rate CLIMBS as accumulated damage saturates; failure becomes destiny rather than chance.',
            'So the maintenance logics differ per regime: screen or burn in the infants, run the middle on chance arithmetic, retire or overhaul the wear-outs.',
          ],
          answer: 'Infant mortality (falling rate — defects), useful life (near-constant rate — chance), wear-out (rising rate — accumulated damage).' },
      ] },
      { level: 'L4', questions: [
        { q: 'A spindle carries THREE identical bearings in series instead of four. Compute the system reliability at t = 10,000 h and verify it by the identity road.',
          solution: [
            'Read the single link first: R = 0.8187308 at t = 10,000 h — the carried station at λt = 0.2.',
            'So, the product road: $R_{\\text{sys}} = R^3$ = (0.8187308)³.',
            'Now the identity road: three identical exponentials collapse into one — $R^3 = e^{-3\\lambda t}$ with 3λt = 0.6, so $R_{\\text{sys}} = e^{-0.6}$ = 0.5488116.',
            'Check the roads agree: the cube of $e^{-0.2}$ is $e^{-0.6}$ — machine precision, the same cert as the four-bearing identity.',
            'Hence the design read: deleting one series link lifts the system from 0.4493290 to 0.5488116 — fewer parts IS reliability.',
          ],
          answer: 'R_sys = R³ = exp(−3λt) = 0.5488116 at 10,000 h; one link deleted lifts the system from 0.4493290 to 0.5488116.',
          figures: [{ caption: 'The three-unit series deck: R³ = 0.5488116 by both roads at t = 10,000 h.', svg: tomDS2() }] },
        { q: 'Certify the four-bearing identity: compute the spindle\u2019s system reliability at 10,000 h by BOTH roads and state the single equivalent component it matches.',
          solution: [
            'The product road first: four bearings each at R = 0.8187308 give $R_{\\text{sys}} = R^4$ = (0.8187308)⁴.',
            'So the product lands 0.4493290.',
            'Now the exponent road: $R^4 = e^{-4\\lambda t}$ with 4λt = 0.8 — one single exponential read, and it also lands 0.4493290.',
            'Check the agreement: identical to the last quoted digit — machine precision, the engine\u2019s cert.',
            'Hence the consolidation: four series links at rate λ behave as ONE equivalent component at four times the rate; the spindle\u2019s own mean life is a quarter of a bearing\u2019s.',
          ],
          answer: 'R_sys = R⁴ = 0.4493290 at 10,000 h by both roads — four links collapse into one equivalent at four times the failure rate.',
          figures: [{ caption: 'The four-bearing series deck with the identity pill and the two-roads strip.', svg: tomDF4() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A slower repair contract raises MTTR from 40 h to 100 h. Recompute the availability and read the cost honestly.',
          solution: [
            'Take the formula unchanged: A = MTBF/(MTBF + MTTR) — only MTTR moves.',
            'So with MTTR = 100 h: A = 50,000/50,100.',
            'Now the read: A = 0.9980040, and the down share is its complement 0.0019960.',
            'Compare against the carried deck: 0.9992006 with down share 0.0007994 at MTTR = 40 h.',
            'Hence the cost: the down share grows with the repair time — near-proportionally while MTTR stays small against MTBF — and availability falls from 0.9992006 to 0.9980040.',
            'Check the honest verdict: availability is a TWO-input number; no reliability program can compensate an unmaintainable repair process.',
          ],
          answer: 'A = 50,000/50,100 = 0.9980040 with down share 0.0019960 — the repair time is availability\u2019s tax.',
          figures: [{ caption: 'The two availability decks: the carried MTTR 40 h against the computed MTTR 100 h.', svg: tomDS1() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the chapter: what single register connects 1.1\u2019s pairs to this seat\u2019s engine, and where does chapter 2 take the shelf?',
          solution: [
            'Walk the arc: 1.1 minted the pairs — turning, sliding, rolling, screw, higher — and this seat read each pair\u2019s failure file off its contact geometry.',
            'So the connection is CONTACT: pairs are contacts, contacts under load in motion are consumables, and consumables need the maintenance register.',
            'Now the register\u2019s engine: the bath-tub\u2019s middle band licenses the constant rate λ = 2×10⁻⁵ per hour; the exponential prices survival; the product rule prices the series machine; the wear-rate division prices the service life; the MTBF/MTTR ratio prices availability.',
            'Hence the honest close: the chapter\u2019s kinematics and its maintenance are one story — the same pairs that move the mechanism wear the mechanism.',
            'And the hand-off: chapter 2\u2019s velocity analysis prices the MOTION of the four-bar, the slider-crank and the quick-return — links turning on the very pairs this seat watched wear.',
          ],
          answer: 'The pairs\u2019 contact geometry seeds the failure modes; the constant-rate register prices them — and chapter 2 takes the motion.',
          figures: [{ caption: 'The pair-failure map the chapter closes on: five pair kinds, five failure files.', svg: tomDF1() }] },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'The carried register\u2019s MTBF, given λ = 2×10⁻⁵ failures per hour, reads…', options: [
        '5,000 h — the reciprocal\u2019s decimal slipped',
        '20,000 h — λ quoted as if it were the mean',
        '50,000 h — 1/λ EXACT',
        '200,000 h — the rate misread by a factor of ten',
        '2×10⁻⁵ h — the rate copied into the mean\u2019s slot',
      ], answer: 2, explain: 'MTBF = 1/λ = 1/(2×10⁻⁵) = 50,000 h EXACT — option 2, the engine\u2019s C4 anchor. Option 0 slips the reciprocal arithmetic. Option 1 quotes the RATE as if it were the mean. Option 3 misreads the rate by a factor of ten. Option 4 copies the rate into the mean\u2019s slot, dimensions and all — the acronym\u2019s units are hours, and only the reciprocal delivers them.' },
      { q: 'At exactly one mean life (t = MTBF), a single unit\u2019s reliability reads…', options: [
        '0.8187308 — the 10,000 h station misplaced',
        '0.5 — half the population, a linear life story imposed',
        '0.9992006 — the availability borrowed as reliability',
        '0.3678794 — the e⁻¹ station EXACT',
        '1.5 — the wear-life ratio misquoted',
      ], answer: 3, explain: 'At t = MTBF = 1/λ the exponential reads e⁻¹ = 0.3678794 — option 3, the engine\u2019s pinned station and this seat\u2019s teaching centerpiece: only the e⁻¹ fraction survives one mean life, while roughly two-thirds of the population is already gone. Option 0 is the one-fifth-of-a-mean station. Option 1 imposes a linear life story on an exponential population. Option 2 borrows the availability number — a different quantity from a different formula. Option 4 quotes the wear clock\u2019s ratio. MTBF is a population mean, not a promise to the individual machine.' },
      { q: 'Four identical bearings stand in series, each at R = 0.8187308 at 10,000 h. The system\u2019s reliability reads…', options: [
        '0.4493290 — R⁴ by both roads, at machine precision',
        '0.8187308 — the single-unit read copied up to the system',
        'above 1 — the reliabilities added, an impossibility',
        '0.9992006 — the availability misfiled as system reliability',
        '0.6703200 — the 20,000 h station misread as the system',
      ], answer: 0, explain: 'Series compounds multiplicatively: R_sys = R⁴ = exp(−4λt) = 0.4493290 at t = 10,000 h — option 0, with the product road and the exponent road certifying each other at machine precision. Option 1 copies one link\u2019s survival up to the whole chain. Option 2 invents an addition rule that would break the 0-to-1 bound. Option 3 misfiles availability as reliability. Option 4 grabs a neighboring station. The design sentence: four good bearings make one mediocre machine.' },
      { q: 'With MTBF = 50,000 h and MTTR = 100 h (the slower repair contract), the availability reads…', options: [
        '0.9992006 — the 40-h deck quoted unchanged',
        '0.3678794 — the e⁻¹ station misplaced',
        '0.0007994 — the down share quoted as availability',
        '0.5 — the mean and the repair averaged',
        '0.9980040 — A = 50,000/50,100 EXACT',
      ], answer: 4, explain: 'The formula never changes: A = MTBF/(MTBF + MTTR) = 50,000/50,100 = 0.9980040 — option 4, computed in the L5 solution deck with its down share 0.0019960. Option 0 quotes the carried 40-h read — a real number for the wrong MTTR. Option 1 grabs the exponential station. Option 2 quotes the 40-h deck\u2019s DOWN SHARE as if it were the availability. Option 3 averages two incomparable quantities. The honest read: the down share grows with the repair time, and availability falls — the repair process is availability\u2019s tax.' },
      { q: 'The sliding pair\u2019s wear-life verdict on the carried register reads…', options: [
        '50,000 h — MTBF quoted as the wear life',
        '7,500 h — a decimal slip on the wear rate',
        '15,000 h — the division scrambled',
        '75,000 h — 0.15 mm at 0.002 mm per 1,000 h, 1.5 × MTBF',
        '150,000 h — the limit read at half the rate',
      ], answer: 3, explain: 'The wear clock is a rate law, and rate laws divide: 0.15 mm ÷ 0.002 mm per 1,000 h = 75,000 h EXACT — option 3, the engine\u2019s pinned verdict, with 75,000/50,000 = 1.5 × MTBF the comparison that puts both clocks on one dial. Option 0 conflates the chance clock with the wear clock — this seat\u2019s biggest trap. Option 1 slips a decimal on the rate. Option 2 scrambles the division\u2019s operands. Option 4 halves the rate. Wear-out is priced in hours by a division, not by the exponential.' },
    ] },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'mechanisms-and-inversion',
  title: 'Mechanisms and Inversion',
  summary:
    'Links, kinematic pairs and chains; the four-bar chain and its inversions (crank-rocker, double-crank, double-rocker read from Grashof\u2019s law); the slider-crank chain and its inversions; degrees of freedom by Gruebler\u2019s criterion; mechanical advantage and transmission angle — the vocabulary every machine analysis speaks.',
  status: 'complete',
  lessons: [lessonTom101, lessonTom102, lessonTom103, lessonTom104],
  plannedLessons: [],
}

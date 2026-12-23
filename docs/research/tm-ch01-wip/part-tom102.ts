import type { Block, Lesson } from '../../../src/data/library/types'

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

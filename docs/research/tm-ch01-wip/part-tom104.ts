import type { Block, Lesson } from '../../../src/data/library/types'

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

import type { Lesson } from '../../../src/data/library/types'

/* mech6B helpers — seat 6.2 family (disjoint per the chapter contract) */
const mech6BC = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const mech6BF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mech6BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech6BTxt = (x: number, y: number, s: string, size = 13, color = mech6BC.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${mech6BF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">` + s + '</text>'
const mech6BLine = (x1: number, y1: number, x2: number, y2: number, color = mech6BC.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech6BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech6BCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech6BArrow = (x1: number, y1: number, x2: number, y2: number, color = mech6BC.ink, w = 2.5): string =>
  mech6BLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
/* dashed orbit rings for the binary waltz */
const mech6BDashCircle = (cx: number, cy: number, r: number, color: string, sw = 1.6, dash = '5 5'): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-dasharray="${dash}"/>`
/* amendment-16 step badge: light disc, dark ink, the semantic colour on the ring */
const mech6BBadge = (x: number, y: number, n: string, ring: string): string =>
  mech6BCircle(x, y, 11, mech6BC.panel, ring, 2.5) + mech6BTxt(x, y + 4, n, 11.5, mech6BC.ink, 'middle', '700')
/* amendment-16 chip: label >= 9.5 units, pill width computed from the label */
const mech6BChip = (x: number, y: number, label: string, fill: string, ink: string, size = 10): string => {
  const w = Math.round(label.length * size * 0.62) + 22
  return mech6BBox(x - w / 2, y - 13, w, 26, fill, ink, 13) + mech6BTxt(x, y + 3.5, label, size, ink, 'middle', '700')
}

/* mech6B figure functions — every coordinate computed, never eyeballed */

/* F1 — World 6B-1: the two-particle census on a number line */
const mech6BF1 = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 110 + xm * 88
  b.push(mech6BTxt(380, 26, 'World 6B-1: the two-particle census', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'a 2 kg bead at x = 1 m and a 4 kg bead at x = 4 m — where does the pair balance?', 10, mech6BC.mid, 'middle', '400'))
  b.push(mech6BLine(90, 200, 570, 200, mech6BC.ink, 2.5))
  for (let i = 0; i <= 5; i++) {
    b.push(mech6BLine(px(i), 194, px(i), 206, mech6BC.ink, 1.6))
    b.push(mech6BTxt(px(i), 226, String(i), 11, mech6BC.ink, 'middle', '500'))
  }
  b.push(mech6BTxt(612, 226, 'x (m)', 11, mech6BC.mid, 'start', '500'))
  /* the beads, areas honest to mass (r = 9√m) */
  b.push(mech6BLine(198, 177, 198, 200, mech6BC.ink, 1.8))
  b.push(mech6BCircle(198, 164, 9 * Math.sqrt(2), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(198, 140, '2 kg', 11, mech6BC.tealInk))
  b.push(mech6BLine(462, 177, 462, 200, mech6BC.ink, 1.8))
  b.push(mech6BCircle(462, 159, 18, mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(462, 130, '4 kg', 11, mech6BC.tealInk))
  /* the balance point at x_cm = 3.0 m */
  b.push(mech6BLine(374, 106, 374, 190, mech6BC.amber, 1.6, '5 4'))
  b.push(mech6BCircle(374, 200, 7.5, mech6BC.amber))
  b.push(mech6BChip(374, 94, 'x_cm = 3.0 m', mech6BC.white, mech6BC.amber, 10.5))
  /* the lever brackets below the line */
  b.push(mech6BLine(198, 252, 374, 252, mech6BC.mid, 1.8))
  b.push(mech6BLine(198, 246, 198, 258, mech6BC.mid, 1.8))
  b.push(mech6BLine(374, 246, 374, 258, mech6BC.mid, 1.8))
  b.push(mech6BTxt(286, 274, 'd1 = 2 m — the light lever', 10, mech6BC.tealInk))
  b.push(mech6BLine(374, 252, 462, 252, mech6BC.mid, 1.8))
  b.push(mech6BLine(462, 246, 462, 258, mech6BC.mid, 1.8))
  b.push(mech6BTxt(418, 296, 'd2 = 1 m — the heavy lever', 10, mech6BC.tealInk))
  b.push(mech6BChip(380, 322, 'the see-saw check: 2 kg × 2 m = 4 kg × 1 m = 4 kg·m', mech6BC.panel, mech6BC.tealInk, 10))
  /* the census ledger */
  b.push(mech6BBox(586, 76, 168, 112, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(670, 100, 'the census ledger', 10.5, mech6BC.tealInk))
  b.push(mech6BTxt(670, 126, '(2×1 + 4×4)/6', 11, mech6BC.ink, 'middle', '500'))
  b.push(mech6BTxt(670, 152, '= 18/6 = 3.0 m', 12, mech6BC.teal, 'middle', '700'))
  return mech6BSvg(760, 340, 'The two-particle census: a 2 kilogram bead at x equals 1 metre and a 4 kilogram bead at x equals 4 metres balance at x cm equals 3.0 metres, one metre from the heavy bead and two metres from the light one', b)
}

/* F2 — World 6B-2: the binary roster, on a line and as a waltzing pair */
const mech6BF2 = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 150 + xm * 210
  b.push(mech6BTxt(380, 26, 'World 6B-2: the binary roster', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'a 1 kg bead at x = 0 and a 3 kg bead at x = 2 m — the balance point sits between, in empty space', 10, mech6BC.mid, 'middle', '400'))
  b.push(mech6BLine(110, 130, 610, 130, mech6BC.ink, 2.5))
  for (const xm of [0, 0.5, 1, 1.5, 2]) {
    b.push(mech6BLine(px(xm), 124, px(xm), 136, mech6BC.ink, 1.6))
    b.push(mech6BTxt(px(xm), 156, xm.toFixed(1), 10, mech6BC.ink, 'middle', '500'))
  }
  b.push(mech6BTxt(652, 156, 'x (m)', 10.5, mech6BC.mid, 'start', '500'))
  /* the beads */
  b.push(mech6BLine(150, 121, 150, 130, mech6BC.ink, 1.8))
  b.push(mech6BCircle(150, 112, 9, mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(150, 92, '1 kg', 11, mech6BC.tealInk))
  b.push(mech6BLine(570, 121, 570, 130, mech6BC.ink, 1.8))
  b.push(mech6BCircle(570, 114, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(570, 82, '3 kg', 11, mech6BC.tealInk))
  /* the balance point at x_cm = 1.5 m */
  b.push(mech6BLine(465, 76, 465, 122, mech6BC.amber, 1.6, '5 4'))
  b.push(mech6BCircle(465, 130, 7, mech6BC.amber))
  b.push(mech6BChip(465, 64, 'x_cm = 1.5 m', mech6BC.white, mech6BC.amber, 10.5))
  /* lever brackets */
  b.push(mech6BLine(150, 172, 465, 172, mech6BC.mid, 1.8))
  b.push(mech6BLine(150, 166, 150, 178, mech6BC.mid, 1.8))
  b.push(mech6BLine(465, 166, 465, 178, mech6BC.mid, 1.8))
  b.push(mech6BTxt(307, 194, 'd1 = 1.5 m — the light lever', 10, mech6BC.tealInk))
  b.push(mech6BLine(465, 172, 570, 172, mech6BC.mid, 1.8))
  b.push(mech6BLine(570, 166, 570, 178, mech6BC.mid, 1.8))
  b.push(mech6BTxt(517, 194, 'd2 = 0.5 m', 10, mech6BC.tealInk))
  b.push(mech6BChip(380, 224, 'the see-saw check: 1 × 1.5 = 3 × 0.5 = 1.5 kg·m', mech6BC.panel, mech6BC.tealInk, 10))
  /* the waltz panel: orbits in the honest 3:1 ratio */
  b.push(mech6BTxt(380, 258, 'the same roster as a waltzing pair — both stars circle the empty balance point', 10.5, mech6BC.tealInk))
  b.push(mech6BDashCircle(380, 330, 66, mech6BC.sep))
  b.push(mech6BDashCircle(380, 330, 22, mech6BC.sep))
  b.push(mech6BLine(372, 330, 388, 330, mech6BC.amber, 1.6))
  b.push(mech6BLine(380, 322, 380, 338, mech6BC.amber, 1.6))
  b.push(mech6BCircle(380, 330, 5.5, mech6BC.amber))
  b.push(mech6BCircle(314, 330, 9, mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(314, 356, '1 kg · 1.5 m', 10, mech6BC.tealInk))
  b.push(mech6BCircle(402, 330, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(402, 358, '3 kg · 0.5 m', 10, mech6BC.tealInk))
  b.push(mech6BTxt(562, 300, 'the heavy star hugs the', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 318, 'empty balance point;', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 336, 'the light star swings', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 354, 'wide — the orbit radii', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BTxt(562, 372, 'trade as 3 : 1', 10, mech6BC.mid, 'start', '500'))
  return mech6BSvg(760, 400, 'The binary roster: a 1 kilogram bead at zero and a 3 kilogram bead at 2 metres balance at 1.5 metres in empty space; below, the same pair waltzes, the heavy star on a 0.5 metre orbit and the light star on a 1.5 metre orbit', b)
}

/* F3 — World 6B-3: the semicircular lamina, sliced into strips */
const mech6BF3 = (): string => {
  const b: string[] = []
  const cx = 270
  const base = 330
  const R = 170
  const ycm = 0.424413 * R
  b.push(mech6BTxt(380, 26, 'World 6B-3: the semicircular lamina — sliced into strips', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 48, 'a uniform half-disc, flat edge down, radius R — where does it balance?', 10.5, mech6BC.mid, 'middle', '400'))
  b.push(`<path d="M ${cx - R} ${base} A ${R} ${R} 0 0 1 ${cx + R} ${base} Z" fill="${mech6BC.panel}" stroke="${mech6BC.ink}" stroke-width="2.5"/>`)
  /* the strips: centres at height h above the flat edge, lengths 2√(R² − h²) */
  for (const h of [24, 60, 95, 128, 156]) {
    const half = Math.sqrt(R * R - h * h)
    b.push(`<rect x="${(cx - half).toFixed(1)}" y="${(base - h - 6).toFixed(1)}" width="${(2 * half).toFixed(1)}" height="12" fill="${mech6BC.teal}" stroke="${mech6BC.tealInk}" stroke-width="1"/>`)
  }
  /* the balance point at 0.424413 R above the flat edge */
  b.push(mech6BLine(cx, base, cx, base - ycm, mech6BC.amber, 1.8, '5 4'))
  b.push(mech6BCircle(cx, base - ycm, 6, mech6BC.red))
  b.push(mech6BTxt(256, 254, 'y_cm = 4R/3π', 10.5, mech6BC.tealInk, 'end', '700'))
  b.push(mech6BTxt(300, 254, 'a strip at height y', 10, mech6BC.mid, 'start', '500'))
  b.push(mech6BLine(338, 259, 352, 268, mech6BC.mid, 1.5))
  /* the y axis hint and the flat-edge dimension */
  b.push(mech6BArrow(84, 320, 84, 284, mech6BC.mid, 1.8))
  b.push(mech6BTxt(84, 272, 'y', 10.5, mech6BC.mid))
  b.push(mech6BLine(cx - R, 352, cx + R, 352, mech6BC.mid, 1.8))
  b.push(mech6BLine(cx - R, 346, cx - R, 358, mech6BC.mid, 1.8))
  b.push(mech6BLine(cx + R, 346, cx + R, 358, mech6BC.mid, 1.8))
  b.push(mech6BTxt(cx, 374, 'the flat edge — the diameter 2R = 1.20 m', 10.5, mech6BC.tealInk))
  /* the ledger panel walking the strip census */
  b.push(mech6BBox(458, 76, 288, 336, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(602, 102, 'the strip-integration walk', 12, mech6BC.tealInk))
  const rows: Array<[string, string, string]> = [
    ['1', mech6BC.tealInk, 'symmetry pins x_cm = 0'],
    ['2', mech6BC.amber, 'slice into strips at height y'],
    ['3', mech6BC.orange, 'strip area 2√(R² − y²) dy'],
    ['4', mech6BC.red, 'numerator (2/3)R³ · area ½πR²'],
    ['5', mech6BC.green, 'y_cm = 4R/3π = 0.424413 R'],
  ]
  rows.forEach((row, i) => {
    const y = 138 + i * 34
    b.push(mech6BBadge(486, y, row[0], row[1]))
    b.push(mech6BTxt(504, y + 4, row[2], 10, mech6BC.ink, 'start', '500'))
  })
  b.push(mech6BChip(602, 316, 'R = 0.60 m → y_cm = 0.2546 m', mech6BC.panel, mech6BC.tealInk, 10))
  b.push(mech6BTxt(602, 352, 'measured straight up from the flat edge', 9.5, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(602, 380, 'the wide strips live low — so the answer', 9.5, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(602, 396, 'sits below half the radius', 9.5, mech6BC.mid, 'middle', '400'))
  return mech6BSvg(760, 430, 'A semicircular lamina sliced into horizontal strips that shorten as they climb; the balance point sits at 0.424413 times the radius above the flat edge, and the ledger panel walks the five strip-census moves ending at 0.2546 metres for a 0.60 metre radius', b)
}

/* F4 — World 6B-4: the velocity census, arrows to one scale */
const mech6BF4 = (): string => {
  const b: string[] = []
  b.push(mech6BTxt(380, 26, 'World 6B-4: the velocity census', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'a 3 kg bead at +4 m/s and a 5 kg bead at −2 m/s — one number for the whole crowd', 10, mech6BC.mid, 'middle', '400'))
  /* the beads on a light baseline */
  b.push(mech6BLine(60, 150, 700, 150, mech6BC.sep, 2))
  b.push(mech6BCircle(190, 150, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(190, 182, '3 kg', 11, mech6BC.tealInk))
  b.push(mech6BCircle(520, 150, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(520, 186, '5 kg', 11, mech6BC.tealInk))
  /* velocity arrows, one shared scale: 40 px per m/s */
  b.push(mech6BArrow(190, 106, 350, 106, mech6BC.teal, 3.5))
  b.push(mech6BTxt(270, 94, '+4 m/s', 11, mech6BC.teal))
  b.push(mech6BArrow(520, 106, 440, 106, mech6BC.red, 3.5))
  b.push(mech6BTxt(480, 94, '−2 m/s', 11, mech6BC.red))
  /* the crawl lane: same scale, so the arrow is honestly tiny */
  b.push(mech6BLine(150, 232, 610, 232, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(368, 226, 368, 238, mech6BC.ink, 1.6))
  b.push(mech6BArrow(368, 232, 378, 232, mech6BC.green, 3.5))
  b.push(mech6BTxt(430, 226, '+0.25 m/s — the crowd\u2019s crawl', 10.5, mech6BC.green, 'start', '700'))
  b.push(mech6BTxt(430, 250, 'same scale as the bead arrows above', 9.5, mech6BC.mid, 'start', '400'))
  /* the two-route block */
  b.push(mech6BTxt(70, 272, 'route 1 — weight the velocities:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BTxt(70, 294, 'v_cm = (3×4 + 5×(−2))/8 = 2/8 = +0.25 m/s', 11, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(70, 320, 'route 2 — pack the momentum:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BTxt(70, 342, 'v_cm = P/M = 2.0/8 = +0.25 m/s', 11, mech6BC.ink, 'start', '500'))
  /* the momentum bars, 8 px per kg·m/s */
  b.push(mech6BBox(460, 260, 280, 94, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(600, 282, 'the momentum bars (kg·m/s)', 10.5, mech6BC.tealInk))
  b.push(mech6BLine(560, 296, 560, 344, mech6BC.ink, 1.5))
  b.push(mech6BTxt(472, 304, 'p1 = +12', 10, mech6BC.ink, 'start', '500'))
  b.push(`<rect x="560" y="293" width="96" height="12" fill="${mech6BC.teal}"/>`)
  b.push(mech6BTxt(472, 326, 'p2 = −10', 10, mech6BC.ink, 'start', '500'))
  b.push(`<rect x="480" y="315" width="80" height="12" fill="${mech6BC.red}"/>`)
  b.push(mech6BTxt(472, 348, 'P = +2.0', 10, mech6BC.ink, 'start', '700'))
  b.push(`<rect x="560" y="337" width="16" height="12" fill="${mech6BC.green}"/>`)
  return mech6BSvg(760, 360, 'The velocity census to one shared scale: a 3 kilogram bead runs at plus 4 metres per second, a 5 kilogram bead at minus 2, and the centre of mass crawls at plus 0.25 metres per second; momentum bars price the runs at plus 12, minus 10 and a packed total of plus 2.0 kilogram metres per second', b)
}

/* F5 — the burst walk: the diplomat unmoved */
const mech6BF5 = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 360 + xm * 30
  b.push(mech6BTxt(380, 26, 'the burst that cannot move the balance point', 14, mech6BC.tealInk))
  b.push(mech6BTxt(380, 46, 'an 8 kg lump drifting at +0.25 m/s bursts into 3 kg at +4 m/s and 5 kg at −2 m/s', 10, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(380, 70, 'the amber dots step right by 0.25 m every second — the diplomat is unmoved', 10.5, mech6BC.amber))
  b.push(mech6BLine(360, 84, 360, 320, mech6BC.sep, 1.4, '5 4'))
  /* piece paths and the COM track, honest uniform motion */
  b.push(mech6BLine(360, 120, 480, 205, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(480, 205, 600, 290, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(360, 120, 300, 205, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(300, 205, 240, 290, mech6BC.sep, 1.5, '4 4'))
  b.push(mech6BLine(354, 110, 380, 300, mech6BC.amber, 2, '5 4'))
  const rows: Array<number> = [120, 205, 290]
  rows.forEach((y, i) => {
    b.push(mech6BLine(80, y, 700, y, mech6BC.sep, 1.5))
    b.push(mech6BTxt(86, y - 24, ['t = 0', 't = 1 s', 't = 2 s'][i], 10.5, mech6BC.mid, 'start', '500'))
  })
  /* t = 0: the whole family in one bead */
  b.push(mech6BCircle(360, 120, 9 * Math.sqrt(8), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BCircle(360, 120, 6, mech6BC.amber))
  b.push(mech6BTxt(410, 116, '8 kg — the whole family, +0.25 m/s', 10.5, mech6BC.tealInk, 'start', '500'))
  /* t = 1 s */
  b.push(mech6BCircle(480, 205, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(480, 232, '3 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(300, 205, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(300, 234, '5 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(px(0.25), 205, 5.5, mech6BC.amber))
  /* t = 2 s */
  b.push(mech6BCircle(600, 290, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(600, 318, '3 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(240, 290, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BTxt(240, 318, '5 kg', 10.5, mech6BC.tealInk))
  b.push(mech6BCircle(px(0.5), 290, 5.5, mech6BC.amber))
  /* the ledger chips */
  b.push(mech6BChip(220, 344, 'before: P = 8 × 0.25 = 2.0 kg·m/s', mech6BC.panel, mech6BC.tealInk, 10))
  b.push(mech6BChip(560, 344, 'after: P = 12 − 10 = 2.0 kg·m/s', mech6BC.panel, mech6BC.tealInk, 10))
  return mech6BSvg(760, 360, 'A burst walk in three snapshots one second apart: an 8 kilogram lump drifting at plus 0.25 metres per second splits into a 3 kilogram piece at plus 4 and a 5 kilogram piece at minus 2 metres per second, while the amber balance point keeps stepping 0.25 metres per second', b)
}

/* SFA — solution figure: the strip census ledger for the lamina exercise */
const mech6BSFA = (): string => {
  const b: string[] = []
  const cx = 150
  const base = 200
  const R = 120
  b.push(mech6BBox(8, 8, 544, 234, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(280, 34, 'the strip census at a glance', 13, mech6BC.tealInk))
  b.push(`<path d="M ${cx - R} ${base} A ${R} ${R} 0 0 1 ${cx + R} ${base} Z" fill="${mech6BC.panel}" stroke="${mech6BC.ink}" stroke-width="2"/>`)
  for (const h of [17, 43, 71, 97, 114]) {
    const half = Math.sqrt(R * R - h * h)
    b.push(`<rect x="${(cx - half).toFixed(1)}" y="${(base - h - 4.5).toFixed(1)}" width="${(2 * half).toFixed(1)}" height="9" fill="${mech6BC.teal}" stroke="${mech6BC.tealInk}" stroke-width="0.8"/>`)
  }
  b.push(mech6BLine(cx, base, cx, base - 0.424413 * R, mech6BC.amber, 1.6, '4 4'))
  b.push(mech6BCircle(cx, base - 0.424413 * R, 5, mech6BC.red))
  b.push(mech6BTxt(136, 152, 'y_cm = 4R/3π', 10, mech6BC.tealInk, 'end', '700'))
  b.push(mech6BTxt(cx, 220, 'the flat edge', 9.5, mech6BC.mid, 'middle', '400'))
  b.push(mech6BTxt(306, 64, 'slice the half-disc into strips', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BTxt(306, 88, 'strip at height y: 2√(R² − y²) dy', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 112, 'numerator: ∫ y dA = (2/3)R³', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 136, 'denominator: the area ½πR²', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 160, 'y_cm = (2/3)R³ ÷ ½πR² = 4R/3π', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 184, '= 0.424413 × R', 10, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(306, 212, 'R = 0.60 m → y_cm = 0.2546 m', 11, mech6BC.teal, 'start', '700'))
  return mech6BSvg(560, 250, 'A half-disc sliced into strips with its balance point marked at 0.424413 times the radius, and the ledger reading strip area, numerator, denominator and the final height 0.2546 metres for radius 0.60 metres', b)
}

/* SFB — solution figure: the merged four-bead census */
const mech6BSFB = (): string => {
  const b: string[] = []
  const px = (xm: number): number => 60 + xm * 100
  b.push(mech6BBox(8, 8, 544, 234, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(280, 34, 'the merged census — four beads, one balance point', 13, mech6BC.tealInk))
  b.push(mech6BLine(40, 160, 520, 160, mech6BC.ink, 2.5))
  for (let i = 0; i <= 4; i++) {
    b.push(mech6BLine(px(i), 154, px(i), 166, mech6BC.ink, 1.6))
    b.push(mech6BTxt(px(i), 184, String(i), 10, mech6BC.ink, 'middle', '500'))
  }
  b.push(mech6BTxt(556, 184, 'x (m)', 10, mech6BC.mid, 'start', '500'))
  const beads: Array<[number, number, number, string]> = [
    [0, 1, 9, '1 kg'],
    [1, 2, 9 * Math.sqrt(2), '2 kg'],
    [2, 3, 9 * Math.sqrt(3), '3 kg'],
    [4, 4, 18, '4 kg'],
  ]
  beads.forEach((bd) => {
    const x = px(bd[0])
    b.push(mech6BLine(x, 160 - bd[2], x, 160, mech6BC.ink, 1.6))
    b.push(mech6BCircle(x, 160 - bd[2] - bd[2], bd[2], mech6BC.panel, mech6BC.ink, 2.5))
    b.push(mech6BTxt(x, 160 - 2 * bd[2] - 10, bd[3], 10, mech6BC.tealInk))
  })
  b.push(mech6BLine(300, 82, 300, 152, mech6BC.amber, 1.6, '5 4'))
  b.push(mech6BCircle(300, 160, 7, mech6BC.amber))
  b.push(mech6BChip(300, 70, 'x_cm = 2.4 m', mech6BC.white, mech6BC.amber, 10.5))
  b.push(mech6BTxt(280, 214, 'weights: 1×0 + 2×1 + 3×2 + 4×4 = 24 kg·m over 10 kg', 10.5, mech6BC.ink, 'middle', '500'))
  return mech6BSvg(560, 250, 'A number line with beads of 1, 2, 3 and 4 kilograms at 0, 1, 2 and 4 metres, and the merged family balancing at 2.4 metres', b)
}

/* SFC — solution figure: the burst\u2019s impulse pair */
const mech6BSFC = (): string => {
  const b: string[] = []
  b.push(mech6BBox(8, 8, 544, 234, mech6BC.white, mech6BC.sep, 10))
  b.push(mech6BTxt(280, 34, 'the burst\u2019s impulse pair — equal and opposite', 13, mech6BC.tealInk))
  b.push(mech6BTxt(30, 78, 'the 3 kg piece climbs:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BCircle(170, 102, 9 * Math.sqrt(3), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BArrow(190, 102, 280, 102, mech6BC.teal, 3))
  b.push(mech6BTxt(235, 90, '+11.25 kg·m/s', 10.5, mech6BC.teal))
  b.push(mech6BTxt(310, 96, '+0.25 → +4 m/s, Δv = +3.75 m/s', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(310, 114, 'impulse = 3 × 3.75 = +11.25', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(30, 158, 'the 5 kg piece falls:', 10.5, mech6BC.tealInk, 'start', '700'))
  b.push(mech6BCircle(170, 182, 9 * Math.sqrt(5), mech6BC.panel, mech6BC.ink, 2.5))
  b.push(mech6BArrow(150, 182, 60, 182, mech6BC.red, 3))
  b.push(mech6BTxt(105, 170, '−11.25 kg·m/s', 10.5, mech6BC.red))
  b.push(mech6BTxt(310, 176, '+0.25 → −2 m/s, Δv = −2.25 m/s', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BTxt(310, 194, 'impulse = 5 × (−2.25) = −11.25', 9.5, mech6BC.ink, 'start', '500'))
  b.push(mech6BChip(280, 226, 'the pair cancels: +11.25 − 11.25 = 0', mech6BC.panel, mech6BC.tealInk, 10))
  return mech6BSvg(560, 250, 'The burst impulse pair drawn equal and opposite: the 3 kilogram piece takes plus 11.25 kilogram metres per second and the 5 kilogram piece takes minus 11.25, and the pair cancels', b)
}

export const lessonMech602: Lesson = {
  id: 'pmech-centre-of-mass-momentum',
  number: '6.2',
  title: 'Centre of Mass and Linear Momentum',
  concepts: [
    'centre of mass: the mass-weighted mean position, x_cm = (m1x1 + m2x2)/M',
    'the see-saw trade: m1 d1 = m2 d2 — levers balance in the inverse ratio of masses',
    'the register census: 2 kg at 1 m and 4 kg at 4 m balance at x_cm = 3.0 m',
    'symmetry pins balance points: rods at midpoints, rings and discs at centres',
    'the semicircular lamina: strip integration prices y_cm = 4R/3π = 0.424413 R',
    'v_cm = (m1v1 + m2v2)/M — one velocity for the whole crowd',
    'P = M v_cm — the packing theorem: 8 kg × 0.25 m/s = 2.0 kg·m/s',
    'the diplomat law: M a_cm = F_ext — inside pushes cancel in equal-and-opposite pairs',
  ],
  objectives: [
    'Define the centre of mass as the mass-weighted mean position of a system, close the two-particle census (2 kg at x = 1 m, 4 kg at x = 4 m) at x_cm = 3.0 m, and confirm it with the see-saw check 2 kg × 2 m = 4 kg × 1 m = 4 kg·m',
    'Close the binary roster (1 kg at 0, 3 kg at 2 m) at x_cm = 1.5 m, read the waltz orbit radii 1.5 m and 0.5 m in the inverse ratio of the masses, and explain why the balance point may sit in empty space where no mass lives',
    'Walk the strip integration for a uniform semicircular lamina honestly — strips of area 2√(R² − y²) dy trading from height y, numerator (2/3)R³, denominator ½πR² — and price the balance point at y_cm = 4R/3π = 0.424413 R, which for R = 0.60 m reads 0.2546 m above the flat edge',
    'Compute the centre-of-mass velocity of the velocity census (3 kg at +4 m/s, 5 kg at −2 m/s) as v_cm = (12 − 10)/8 = +0.25 m/s, pack the family\u2019s momentum as P = M v_cm = 8 × 0.25 = 2.0 kg·m/s, and verify both routes agree',
    'Prove the family law M a_cm = F_ext by differentiating the packed position and cancelling the internal pairs through Newton\u2019s third law, then apply it to the drifting burst (8 kg at +0.25 m/s splitting into 3 kg at +4 m/s and 5 kg at −2 m/s) to show the diplomat holds its +0.25 m/s while P = 2.0 kg·m/s survives',
    'Distinguish internal from external forces, state when linear momentum is conserved (F_ext = 0), and name the centre of mass as the system\u2019s diplomat — the one dot that carries the family\u2019s whole story into the collision seats ahead',
  ],
  prerequisites: ['pmech-impulse-restatement'],
  sources: ['ncert-class-11-keph105-106', 'openstax-up1-ch9'],
  blocks: [
    { kind: 'heading', text: 'The Balance Point of a Family' },
    { kind: 'para', text: 'Try a tiny game from the playground. A big child and a small child sit on a see-saw. The plank tips toward the big child. Slide the plank over, and suddenly it balances. Where is that magic spot? Closer to the big child. Always. The heavy side always gets the shorter end. That spot has a grand name. It is called the **centre of mass**: the balance point of a family of bodies — the one place the whole family would sit level on one finger. Can you guess what decides it? Not the middle. The masses. Watch.' },
    { kind: 'para', text: 'The last seat gave Newton\u2019s law a new suit. Force is the rate momentum changes: F = Δp/Δt. That restatement was built for ONE body. One bead. One car. One striker. But the world is crowded. A juggling set of five balls. A burst of fireworks. A galaxy of stars. Each crowd is a trackable family. Name that idea now: a **system** is any collection of bodies we agree to treat as one family. Everything outside the family is the outside world — and it has hands. This seat asks two kind questions. Where does it balance? And how does that balance point move? The answers carry us straight into collisions.' },
    { kind: 'callout', tone: 'definition', title: 'Centre of mass — the formal opening', text: 'The **centre of mass** of a system of particles is the point whose position is the mass-weighted mean of all the positions: $R_{cm} = (m_1 r_1 + m_2 r_2 + ⋯ + m_n r_n)/M$, where M is the total mass of the system. In five-year-old words: put a sticker where the family balances. Heavy members pull the sticker their way. Light members pull it only a little. The sticker lands at the family\u2019s balance point, and one finger under that sticker holds the whole family level.' },
    { kind: 'para', text: 'Now run the smallest census there is. Two beads ride a smooth wire. The first bead has mass 2 kg and sits at x = 1 m. The second has mass 4 kg and sits at x = 4 m. Where does the pair balance? Do what the sticker does. Weight each seat by the mass sitting there. The 2 kg bead contributes 2 × 1 = 2 kg·m. The 4 kg bead contributes 4 × 4 = 16 kg·m. Add them: 18 kg·m. Divide by the whole family\u2019s mass, 6 kg. The answer: x_cm = 18/6 = 3.0 m. That is the whole computation. The map below draws the census to scale, beads sized to their masses.' },
    { kind: 'figure', caption: 'the World 6B-1 census map, drawn to scale: a 2 kg bead at x = 1 m and a 4 kg bead at x = 4 m hang their family\u2019s balance point at x_cm = 3.0 m — one metre from the heavy bead, two from the light one, and the see-saw check 2 kg × 2 m = 4 kg × 1 m = 4 kg·m closes the trade.', svg: mech6BF1() },
    { kind: 'para', text: 'Read the map slowly. It teaches three things. First, the balance point is not the midpoint. The plain middle of 1 m and 4 m is 2.5 m; the true answer is 3.0 m. Mass beat geometry. Second, the balance point hugs the heavy bead. It stands 2 m from the 2 kg bead but only 1 m from the 4 kg bead. Third — and this is the see-saw\u2019s whole secret — the two trades match. Light side: 2 kg on a 2 m lever gives 4 kg·m. Heavy side: 4 kg on a 1 m lever gives 4 kg·m. Equal. That is not luck. It is the law of the lever, and the next section proves it.' },
    { kind: 'heading', text: 'The See-Saw Trade' },
    { kind: 'para', text: 'Every playground see-saw runs on one trade. Push down far from the pivot, and a small force wins. Push near the pivot, and you need a big one. The winning ticket is mass times distance. Physicists call that distance the **lever arm** — the straight distance from the balance point to the mass. The trade rule: for balance, each mass times its own lever arm must match the other side\u2019s. Write it m1 d1 = m2 d2. Check it on the census above. Light side: 2 kg × 2 m = 4 kg·m. Heavy side: 4 kg × 1 m = 4 kg·m. The trades match, and the plank sits level.' },
    { kind: 'para', text: 'The formula makes the trade look inevitable. For two beads on a line, the balance point sits at x_cm = (m1x1 + m2x2)/(m1 + m2). Weight each seat by its mass. Add. Divide by the family\u2019s whole mass. The equation card states it once, formally; every census in this chapter is the same sentence in bigger clothes.' },
    { kind: 'equation', latex: 'x_{\\mathrm{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}', note: 'the mass-weighted mean position: multiply each seat by the mass sitting there, add, divide by the total mass' },
    { kind: 'para', text: 'Now a second census, this one borrowed from the sky. One bead of 1 kg sits at x = 0. Another of 3 kg sits at x = 2 m. Weight and add: 1 × 0 + 3 × 2 = 6 kg·m. Divide by the family\u2019s 4 kg. The balance point lands at x_cm = 1.5 m. The trade check reads 1 × 1.5 = 3 × 0.5 = 1.5 kg·m — level again. The roster below draws the pair as a census, then as a waltzing binary.' },
    { kind: 'figure', caption: 'the binary roster two ways: on the line, 1 kg at x = 0 and 3 kg at x = 2 m balance at x_cm = 1.5 m — in empty space, on no bead at all; below, the same pair waltzes, the heavy star hugging the balance point on a 0.5 m orbit while the light star swings a 1.5 m orbit — the orbit radii trade in the inverse ratio of the masses.', svg: mech6BF2() },
    { kind: 'para', text: 'Look closely at 1.5 m. It sits BETWEEN the beads. Nothing is there — no mass lives at the balance point at all. It is a bookkeeping point, a mark on the map. Double stars do exactly this: both stars circle the pair\u2019s balance point, sitting in empty space between them. The heavy star hugs it, on a small orbit of 0.5 m in our roster. The light star swings wide, on a 1.5 m orbit. The orbit radii 1.5 m and 0.5 m stand in the ratio 3 to 1 — the mass ratio, flipped. Nearer the heavy mass, always.' },
    { kind: 'callout', tone: 'warn', title: 'Two slips to catch early', text: 'Slip one: the midpoint rule. The balance point is the midpoint ONLY when the masses are equal. Weight beats geometry every single time. Slip two: hunting for a mass at the balance point. There need be none. A ring\u2019s balance point sits at its centre — in the hole, where nothing is. Our binary roster balances in empty space between the beads. The centre of mass is a point on the map, not a bead on the wire.' },
    { kind: 'para', text: 'Symmetry is the shortcut that saves whole afternoons. Equal masses on a rod? The midpoint — the equal pulls cancel nowhere else. A uniform ring, disc, or sphere? The geometric centre. The mirror argument proves it in one breath. Stand at the centre. Any tiny piece has a twin piece, the same size, exactly opposite. The pair pulls equally in opposite directions and cancels. Every pair cancels; the centre survives. That is why nobody integrates a rod — symmetry already answered.' },
    { kind: 'heading', text: 'The Half-Disc Shows Its Hand' },
    { kind: 'para', text: 'Now comes the shape symmetry alone cannot crack. Take a flat, thin, uniform half-disc. Picture a half-moon biscuit lying flat edge down. Where does it balance? Symmetry does half the work, honestly. The half-disc has one mirror line, straight up through the dome\u2019s top. So the balance point must sit ON that line: its sideways position is zero. But how HIGH above the flat edge? Here symmetry goes silent. The biscuit is fat near the flat edge, thin near the top, and no twin argument prices that. We must add the shape up, strip by strip. This craft is called finding the centre of mass by integration, and the semicircular disc is its showcase.' },
    { kind: 'callout', tone: 'definition', title: 'Lamina — the formal opening', text: 'A **lamina** is a thin, flat plate whose mass spreads uniformly over its area — thick enough to carry mass, thin enough that all of it lives in one plane. In five-year-old words: a pancake of stuff, even all the way through, thin as paper. Because the stuff is even, mass is in proportion to area, and area may stand in for mass in every sum. Our half-disc is a lamina with radius R = 0.60 m, and the whole question is the height of its balance point above the flat edge.' },
    { kind: 'para', text: 'Here is the whole idea before any calculus. Slice the half-disc into thin horizontal strips. Each strip is a tiny rectangle. A rectangle\u2019s own balance point is its midline. So each strip acts like one small mass sitting at its own mid-height. Add every strip\u2019s little trade. Divide by every strip\u2019s little mass. That is all an integral is here: honest addition, slice by slice. A five-year-old could run it with scissors and patience. The walk below does it for real, with symbols.' },
    { kind: 'derivation', title: 'The strip census — pricing the half-disc', statement: 'Slice a uniform semicircular lamina of radius R into thin horizontal strips, price each strip at its own mid-height, add, and divide by the whole area; the balance point\u2019s height y_cm above the flat edge falls out as 4R/3π.', steps: [
      { label: 'Symmetry first', formula: 'x_{cm} = 0', explanation: 'The vertical mirror line pairs every piece on the left with a twin on the right. The sideways trades cancel exactly, so the balance point sits somewhere on the mirror line. Only its height y_cm is left to find.' },
      { label: 'Slice into strips', formula: 'dA = 2√(R² − y²) dy', explanation: 'Cut the half-disc into horizontal strips of height dy. The strip at height y reaches from the left rim to the right rim. The rim obeys the circle law x² + y² = R², so the strip\u2019s half-width is √(R² − y²) and its full length is 2√(R² − y²). Area is length times height.' },
      { label: 'Each strip trades from its own middle', formula: 'd(\\text{trade}) = y \\cdot dA', explanation: 'A thin strip is a tiny rectangle, and a rectangle balances on its own midline — height y. So the strip acts like a point mass of area dA parked at height y, and its contribution to the height trade is y times dA. Nothing fancier.' },
      { label: 'Add the strips — the numerator', formula: '∫ 2y√(R² − y²) dy from y = 0 to R = (2/3)R³', explanation: 'Substitute u = R² − y², so du = −2y dy. As y climbs from 0 to R, u falls from R² to 0, and the walk becomes ∫ √u du, which prices at (2/3)R³. That is the whole height trade of the half-disc, added up strip by strip.' },
      { label: 'The area — the denominator', formula: 'A = ½πR²', explanation: 'The denominator is just the half-disc\u2019s area. A full disc of radius R wears area πR²; the half-disc wears half of that. No integration needed — the strip census borrows the famous answer.' },
      { label: 'Divide trade by mass', formula: 'y_{cm} = (2/3)R³ ÷ ½πR² = 4R/(3π)', explanation: 'Divide the height trade by the area. The R factors cancel in pairs until exactly one R survives, and the answer reads 4R/3π ≈ 0.424413 × R — a pure ratio times the radius, valid for every half-disc in the universe.' },
    ], result: 'y_cm = 4R/3π = 0.424413 R — a uniform semicircular lamina balances at 42.4413 percent of its radius above the flat edge, every radius, every time.' },
    { kind: 'figure', caption: 'the strip census on the semicircular lamina: the half-disc is sliced into horizontal strips that shorten as they climb, each strip trading from its own mid-height y; the ledger walks symmetry → slice → price → add → divide, and the balance point lands at y_cm = 4R/3π = 0.424413 R, which is 0.2546 m above the flat edge when R = 0.60 m.', svg: mech6BF3() },
    { kind: 'para', text: 'The figure holds the physics in one picture. The strips start long and end short. The lowest strip would run the full diameter, 2R = 1.20 m. The strip at the very top shrinks to nothing. So most of the biscuit\u2019s area lives LOW. That is exactly why the answer came in under half the radius: y_cm = 0.424413 R, not 0.5 R. The wide low strips drag the trade down. A half-ring of wire would balance much higher — its low strips are no wider than its high ones. Shape matters, and the strip census is how you price any shape honestly.' },
    { kind: 'example', title: 'Worked craft — the register\u2019s half-disc at R = 0.60 m', steps: [
      'Take the strip census\u2019s answer: y_cm = 4R/3π = 0.424413 × R — a pure ratio riding on the radius, true for every half-disc.',
      'Now, feed the register\u2019s radius: R = 0.60 m, so y_cm = 0.424413 × 0.60 m = 0.2546 m above the flat edge.',
      'So, sanity-check the size: half the radius would be 0.30 m, and the true answer, 0.2546 m, sits below it — the wide low strips won, exactly as the picture promised.',
      'Hence the half-disc balances 0.2546 m above its flat edge; rest it on a pin at that height on its mirror line and it stays level.',
    ], answer: 'y_cm = 0.2546 m above the flat edge (0.424413 × 0.60 m)' },
    { kind: 'callout', tone: 'insight', title: 'Why this craft matters beyond half-discs', text: 'Symmetry answers the shapes with mirrors. The strip census answers everything else. Slice any flat shape into strips. Price each strip at its own balance point. Add. Divide. The recipe prices triangles, quarter-discs, L-shapes — any lamina an examiner can draw. The half-disc is the showcase because its answer, 4R/3π, is famous and checkable: 0.424413 R, every radius, every time.' },
    { kind: 'formula', name: 'Semicircular lamina — balance height', latex: 'y_{\\mathrm{cm}} = \\frac{4R}{3π} = 0.424413\\,R', note: 'the strip census answer for a uniform half-disc: with R = 0.60 m the balance point sits 0.2546 m above the flat edge' },
    { kind: 'heading', text: 'One Number for the Whole Crowd' },
    { kind: 'para', text: 'A school bus carries thirty children on a picnic. Inside, chaos. Children wriggle. Seats squeak. Snacks fly. Yet the bus still has ONE speed. Ask how fast the picnic is moving, and nobody lists thirty velocities. There is one number for the whole crowd. A family of bodies has the same gift, and it deserves a name: the **velocity of the centre of mass**, written v_cm. It is the mass-weighted mean of the members\u2019 velocities — the one velocity that stands for everybody. A heavy member counts more; a light one less — the same fairness the balance point used.' },
    { kind: 'callout', tone: 'definition', title: 'Velocity of the centre of mass — the formal opening', text: 'The **velocity of the centre of mass** of a system is the mass-weighted mean of its members\u2019 velocities: $v_{cm} = (m_1 v_1 + m_2 v_2 + ⋯ + m_n v_n)/M$, with M the total mass. In five-year-old words: weight each runner by how heavy it is, add the runs, share them out over the whole crowd. That one shared speed is the crowd\u2019s own.' },
    { kind: 'para', text: 'The register\u2019s census makes it concrete. A 3 kg bead runs right at +4 m/s. A 5 kg bead runs left at −2 m/s. Weight the runs: 3 × 4 = 12. And 5 × (−2) = −10. Add: 12 − 10 = +2. Divide by the family\u2019s 8 kg. The crowd\u2019s velocity is v_cm = 2/8 = +0.25 m/s. Read that honestly: twelve one way, ten the other, and the whole family drifts forward at a crawl — one quarter of a metre every second. The figure below draws every arrow to one shared scale, so you can SEE the crawl.' },
    { kind: 'figure', caption: 'the velocity census to one honest scale, shared by every arrow: the 3 kg bead runs +4 m/s, the 5 kg bead −2 m/s, and the family\u2019s balance point crawls at +0.25 m/s; the momentum bars price the two runs at +12 and −10 kg·m/s, and the packed total P = M v_cm = 8 × 0.25 = 2.0 kg·m/s survives both routes.', svg: mech6BF4() },
    { kind: 'para', text: 'Now meet the second face of the same number. Momentum — last seat\u2019s whole subject — is mass times velocity. The 3 kg bead carries p1 = 3 × 4 = +12 kg·m/s. The 5 kg bead carries p2 = 5 × (−2) = −10 kg·m/s. Add them: the family\u2019s total momentum is P = +2.0 kg·m/s. Divide by the total mass: P/M = 2.0/8 = +0.25 m/s. The same answer as before — and that is no accident. Adding m v and dividing by M IS the definition of v_cm. The two routes are one route in two coats.' },
    { kind: 'callout', tone: 'theorem', title: 'The packing theorem', text: 'The total linear momentum of a system equals its total mass times the velocity of its centre of mass: $P = M v_{cm}$. In five-year-old words: the whole crowd\u2019s push, packed into one line. Every member disappears, and one fat dot of mass M carries the lot. For the census above: P = 8 kg × 0.25 m/s = 2.0 kg·m/s — exactly the 12 − 10 the beads delivered.' },
    { kind: 'equation', latex: 'v_{\\mathrm{cm}} = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2} = \\frac{P}{M}', note: 'the mass-weighted mean of velocities — and the packed momentum, divided by the whole family\u2019s mass' },
    { kind: 'para', text: 'A small honesty note about words. **Linear momentum** is the bookkeeping name for mass times velocity — \u201clinear\u201d because it tracks straight-line motion, not spin. One bead\u2019s momentum is p = mv. The family\u2019s momentum is the vector sum of all the members\u2019, written P. Its unit is the kg·m/s, kilogram-metres per second — the same unit impulse wore last seat. The packing theorem bridges the two books: P and v_cm say the same thing, and either rebuilds the other once M is known.' },
    { kind: 'heading', text: 'The Diplomat: Inside Pushes Cancel' },
    { kind: 'para', text: 'Two skaters stand still on smooth ice. They clap palms and push apart. Both glide away — the light one fast, the heavy one slow. But watch the PAIR, not the people. The pair\u2019s balance point does not budge. Before the push, both stood on it. After, they glide to opposite sides — the light one far, the heavy one near — and the balance point never moves. Why? Because the two pushes were twins. Equal strength. Opposite directions. That is Newton\u2019s third law, and it is about to run the whole chapter.' },
    { kind: 'para', text: 'Call the balance point the family\u2019s **diplomat**. The diplomat speaks for the whole family to the outside world. Inside quarrels never move the diplomat. Only outsiders — hands from beyond the family — can. That sentence is the deepest law in this seat, and the walk below proves it in five moves.' },
    { kind: 'derivation', title: 'The family law — why inside pushes cancel', statement: 'Differentiate the packed position of a system twice; Newton\u2019s third law then cancels every internal push in pairs, and only the external forces survive: M a_cm = F_ext.', steps: [
      { label: 'Pack the positions', formula: 'M R_{cm} = m_1 r_1 + m_2 r_2 + ⋯ + m_n r_n', explanation: 'Multiply the balance point\u2019s position by the total mass. That equals the sum of every member\u2019s mass times its own position — the packed position of the whole family, bead by bead.' },
      { label: 'Differentiate once — velocities', formula: 'M v_{cm} = m_1 v_1 + ⋯ + m_n v_n = P', explanation: 'Rates of change turn positions into velocities. The packed position becomes the packing theorem: total mass times the diplomat\u2019s velocity equals the family\u2019s total momentum.' },
      { label: 'Differentiate again — accelerations', formula: 'M a_{cm} = m_1 a_1 + ⋯ + m_n a_n', explanation: 'One more rate of change turns velocities into accelerations. Multiply each member\u2019s acceleration by its mass, and Newton\u2019s second law hands you the total force on that member.' },
      { label: 'Sort every force into two piles', formula: 'm_1 a_1 + ⋯ + m_n a_n = F_1 + ⋯ + F_n', explanation: 'The right side adds ALL forces on ALL members. Sort them. Pile one: external forces, from hands outside the family. Pile two: internal forces, member pushing member — quarrels inside the house.' },
      { label: 'Cancel the internal pairs', formula: 'F_1 + ⋯ + F_n = F_{ext}', explanation: 'Every internal push arrives as a pair — A on B and B on A — equal in strength, opposite in direction, by the third law. Each pair sums to zero. The quarrel pile vanishes, and only the outside pile survives the addition.' },
    ], result: 'M a_cm = F_ext — the balance point moves as if the family\u2019s entire mass sat at one point, pushed only by outside hands. Inside pushes, however violent, cancel exactly.' },
    { kind: 'para', text: 'Read the law twice; it has two faces. Face one: the diplomat obeys a one-body law. Treat the whole family as ONE particle of mass M parked at the balance point. Apply only the external forces. Predict its motion exactly. That is why we could pull crates around in earlier chapters without asking which atoms moved first. Face two: if the external pile is empty — F_ext = 0 — then a_cm = 0, and the diplomat coasts. Constant velocity, straight line, forever. Differentiate the packing theorem and the same face reads dP/dt = F_ext: no outside hands, no change in the family\u2019s momentum. That is the law of **conservation of linear momentum**, and it is the load-bearing wall of every collision problem.' },
    { kind: 'callout', tone: 'theorem', title: 'Conservation of linear momentum', text: 'When the total external force on a system is zero, the system\u2019s total linear momentum stays constant: $P = M v_{cm}$ never changes. In five-year-old words: leave the family alone, and its push keeps its size and its direction. Members may shove each other as wildly as they like; the family\u2019s total push does not care. Every collision seat ahead stands on this law.' },
    { kind: 'para', text: 'Now price the law with the register\u2019s own numbers. Take an 8 kg lump of putty drifting through space at +0.25 m/s. It bursts. The burst throws a 3 kg piece forward at +4 m/s and a 5 kg piece backward at −2 m/s. Loud. Dramatic. Check the diplomat. Before the burst: P = 8 × 0.25 = 2.0 kg·m/s. After: 3 × 4 + 5 × (−2) = 12 − 10 = 2.0 kg·m/s. Identical, to the last decimal. The burst is pure quarrel — internal pushes between family members — and quarrels cannot move the diplomat. The walk below draws three moments of the flight, honestly spaced, one second apart.' },
    { kind: 'figure', caption: 'the burst walk, honestly spaced one second apart: at t = 0 the 8 kg family drifts at +0.25 m/s; at t = 1 s and t = 2 s the 3 kg piece races right and the 5 kg piece lumbers left while the amber balance point steps just 0.25 m per second — P = 2.0 kg·m/s before and after, the diplomat unmoved.', svg: mech6BF5() },
    { kind: 'para', text: 'Read the walk. The light piece covers 4 m each second; the heavy piece manages 2 m the other way. The amber dots step right by just 0.25 m each second — the same tiny crawl as before the burst. The pieces scatter around a balance point that refuses to be shaken. Fireworks paint the same law on the sky: a shell bursts mid-flight, and the spark-cloud\u2019s balance point keeps riding the shell\u2019s old parabola. Gravity was pushing the family all along, and bursting changes nothing. Only outside hands count. Ever.' },
    { kind: 'callout', tone: 'warn', title: 'You cannot steer the diplomat from inside', text: 'A passenger shoving the dashboard moves nothing — the shove is internal, and its twin cancels it. A burst, a sneeze, an explosion inside the family: same story. Only external hands count. The engine turns wheels against the ROAD — that push is external, and the car moves. When a problem asks whether some internal trick can change the family\u2019s v_cm, the answer is a one-word verdict: no.' },
    { kind: 'formula', name: 'The packing theorem', latex: 'P = M v_{\\mathrm{cm}}', note: 'the family\u2019s whole momentum in one line — 8 kg at v_cm = +0.25 m/s packs P = 2.0 kg·m/s' },
    { kind: 'formula', name: 'The family law', latex: 'M a_{\\mathrm{cm}} = F_{\\mathrm{ext}}', note: 'the balance point moves as one particle of mass M under outside hands only — internal pairs cancel by the third law' },
    { kind: 'heading', text: 'The Craft: Reading Any Census' },
    { kind: 'para', text: 'Collect the seat\u2019s tools into one ritual. A census problem hands you masses and seats, or masses and runs. Five moves read it, and the battery below drills them.' },
    { kind: 'list', ordered: true, items: [
      'Census the family: list every mass, and where it sits — or how fast it runs.',
      'Weight every entry by its mass: each position × its mass, or each velocity × its mass.',
      'Add, then divide by the total mass M: the balance point — or its velocity — falls out.',
      'Pack the motion when asked: P = M v_cm turns the whole crowd\u2019s story into one line.',
      'Sort the hands: only external forces steer the diplomat; internal pushes cancel in equal-and-opposite pairs, always.',
    ] },
    { kind: 'para', text: 'The register table gathers the seat\u2019s four worlds in one place. Every number in it is engine truth — pinned before a word of prose was written, and every figure above drew from it and nowhere else. If a number in this seat ever looks lonely, it has a home in this table.' },
    { kind: 'table', caption: 'the seat\u2019s pinned register — four worlds, every number engine truth', head: ['world', 'the census', 'the answer'], rows: [
      ['6B-1 the two-particle census', '2 kg at x = 1 m, 4 kg at x = 4 m', 'x_cm = 3.0 m'],
      ['6B-2 the binary roster', '1 kg at x = 0, 3 kg at x = 2 m', 'x_cm = 1.5 m'],
      ['6B-3 the semicircular lamina', 'uniform half-disc, R = 0.60 m', 'y_cm = 4R/3π = 0.2546 m'],
      ['6B-4 the velocity census', '3 kg at +4 m/s, 5 kg at −2 m/s', 'v_cm = +0.25 m/s, P = 2.0 kg·m/s'],
    ] },
    { kind: 'para', text: 'Where does all this lead? Straight into collisions. When two bodies crash, the crashing pair IS a family. Its diplomat sails through the crash — same P before and after, the same 2.0 kg·m/s ledger the burst just showed. The next seat names the kinds of crashes. The seat after that solves them head-on. All of them lean on today\u2019s two lines: x_cm = Σmx/M for where the family balances, and P = M v_cm for how the whole crowd runs. A reader who owns those two lines — and the diplomat they describe — owns the chapter. That is the whole trick. Really.' },
    { kind: 'terms', items: [
      { term: 'system', def: 'any collection of bodies we agree to track as one family. Everything outside it supplies the external hands.' },
      { term: 'centre of mass', def: 'the mass-weighted mean position of a system — the family\u2019s balance point. Two beads: x_cm = (m1x1 + m2x2)/(m1 + m2). For 2 kg at 1 m and 4 kg at 4 m, x_cm = 3.0 m.' },
      { term: 'lever arm', def: 'the straight distance from the balance point to a mass. Balance demands m1 d1 = m2 d2 — light mass on a long arm trades even with a heavy mass on a short arm.' },
      { term: 'lamina', def: 'a thin flat plate of uniform stuff, thin enough to live in one plane. A semicircular lamina balances at y_cm = 4R/3π = 0.424413 R above its flat edge.' },
      { term: 'velocity of the centre of mass', def: 'the mass-weighted mean velocity of the system: v_cm = (m1v1 + m2v2)/M = P/M. The census pair (3 kg at +4 m/s, 5 kg at −2 m/s) crowds at +0.25 m/s.' },
      { term: 'linear momentum of a system', def: 'the vector sum of the members\u2019 momenta, P = M v_cm — the one push that carries the whole family. Unit: kg·m/s.' },
      { term: 'internal force', def: 'a push between two members of the same family. Internal forces arrive in equal-and-opposite pairs (Newton\u2019s third law) and cancel from the family ledger.' },
      { term: 'external force', def: 'a push on the family from outside it — the only kind of hand that can accelerate the centre of mass: M a_cm = F_ext.' },
    ] },
    { kind: 'quiz', title: 'Checkpoint — the balance point\u2019s five reads', items: [
      { q: 'Two beads ride a smooth wire: 2 kg at x = 1 m and 4 kg at x = 4 m. Where is the pair\u2019s centre of mass?', options: ['3.0 m — (2×1 + 4×4)/6, the mass-weighted mean', '2.5 m — the plain midpoint of 1 m and 4 m', '4.0 m — at the heavier bead, where most mass sits', '1.0 m — at the lighter bead, nearest the origin'], answer: 0, explain: 'Weight each seat by its mass and add: 2×1 + 4×4 = 2 + 16 = 18 kg·m. Divide by the total 6 kg: x_cm = 18/6 = 3.0 m. The plain midpoint (2.5 m) is right only for equal masses — here mass beats geometry, and the balance point sits nearer the 4 kg bead (1 m away) than the 2 kg bead (2 m away). Options C and D confuse the bookkeeping point with a bead: no mass need sit at x_cm at all.' },
      { q: 'The binary roster: 1 kg at x = 0 and 3 kg at x = 2 m. The centre of mass sits at', options: ['1.5 m — three quarters of the way from the 1 kg bead', '1.0 m — the midpoint of the roster', '0.5 m — the point nearest the 1 kg bead', '2.0 m — at the heavy bead itself'], answer: 0, explain: 'x_cm = (1×0 + 3×2)/4 = 6/4 = 1.5 m — one quarter of the way from the 3 kg bead, three quarters from the 1 kg bead, because the balance point hugs the heavier mass. The see-saw check reads 1×1.5 = 3×0.5 = 1.5 kg·m on each side. Option B is the equal-mass midpoint; C reverses the pull of the masses; D mistakes the bookkeeping point for a mass — nothing sits at 1.5 m.' },
      { q: 'A uniform half-disc of radius R = 0.60 m lies flat edge down. Its centre of mass sits above the flat edge at', options: ['0.4244 m — the ratio 4/3π read straight as a length', '0.6000 m — the rim itself', '0.3000 m — half the radius', '0.2546 m — 0.424413 × 0.60 m'], answer: 3, explain: 'The strip census prices the half-disc at y_cm = 4R/3π = 0.424413 × R, and 0.424413 is a pure RATIO. To get a length you must multiply by the radius: 0.424413 × 0.60 m = 0.2546 m. Option A forgets the multiplication. Option C ignores the strip shape entirely — the wide strips live low, so the balance point sits BELOW half the radius. Option B parks it on the rim, where almost no area lives.' },
      { q: 'The velocity census: a 3 kg bead runs at +4 m/s and a 5 kg bead at −2 m/s. The centre-of-mass velocity is', options: ['+2 m/s — the plain average of the speeds', '+1 m/s — half the difference of the speeds', '+0.25 m/s — (3×4 + 5×(−2))/8', '0 m/s — the two momenta cancel exactly'], answer: 2, explain: 'Mass-weight the velocities: 3×4 = 12 and 5×(−2) = −10 kg·m/s. The sum is +2.0 kg·m/s riding on 8 kg, so v_cm = 2/8 = +0.25 m/s — the crowd drifts forward at a crawl. Option A neither weights nor respects signs; option B weights nothing; option D stops one step early — the momenta nearly cancel, but 12 − 10 = 2, not 0.' },
      { q: 'An 8 kg lump drifting at +0.25 m/s bursts into a 3 kg piece at +4 m/s and a 5 kg piece at −2 m/s. The burst changes the centre-of-mass velocity', options: ['to 0 m/s — the burst spends the family\u2019s drift', 'to +0.5 m/s — the pieces push the balance point along', 'it depends on how hard the burst pushed', 'not at all — the push is internal, and P = 2.0 kg·m/s before and after'], answer: 3, explain: 'Before: P = 8 × 0.25 = 2.0 kg·m/s. After: 3×4 + 5×(−2) = 12 − 10 = 2.0 kg·m/s. The push between the pieces is internal, and internal pushes arrive in equal-and-opposite pairs — the third law — so they cancel from the family ledger completely. The diplomat keeps its +0.25 m/s crawl while the pieces fly. Options A and B price forces that never reach the outside world; C ignores the cancellation, which is total whatever the strength.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the census in six grades', sets: [
      { level: 'L1', questions: [
        { q: 'Two beads ride a smooth wire: 2 kg at x = 1 m and 4 kg at x = 4 m. Find the centre of mass, then confirm it with the see-saw trade.', solution: [
          'Census the pair: masses 2 kg and 4 kg at 1 m and 4 m — total mass M = 6 kg.',
          'Now, weight each seat by its mass and add: 2×1 + 4×4 = 2 + 16 = 18 kg·m.',
          'So, divide by the total mass: x_cm = 18/6 = 3.0 m.',
          'Hence the trade check: the 2 kg bead sits 2 m from the balance point and the 4 kg bead 1 m from it, and 2×2 = 4×1 = 4 kg·m — the levers balance.',
        ], answer: 'x_cm = 3.0 m, confirmed by the balance check 2 kg × 2 m = 4 kg × 1 m' },
        { q: 'Two equal 3 kg beads sit at x = 0 and x = 2 m. Where is the centre of mass, and why does the plain midpoint work here?', solution: [
          'Census the pair: equal masses 3 kg and 3 kg at 0 and 2 m, total M = 6 kg.',
          'Now, weight and add: 3×0 + 3×2 = 6 kg·m, so x_cm = 6/6 = 1.0 m — exactly the midpoint.',
          'So, equal masses pull with equal strength, and the mass-weighted mean collapses into the plain mean.',
          'Hence the midpoint rule is the equal-mass special case of the general formula, never a rival law — weight still beats geometry whenever the masses differ.',
        ], answer: 'x_cm = 1.0 m — the midpoint, because equal masses share the pull equally' },
      ] },
      { level: 'L2', questions: [
        { q: 'The binary roster: 1 kg at x = 0 and 3 kg at x = 2 m. Find x_cm, verify the see-saw trade, and state the orbit radii if the pair waltzes as a binary.', solution: [
          'Census: 1 kg at 0 and 3 kg at 2 m, total M = 4 kg.',
          'Now, weight and add: 1×0 + 3×2 = 6 kg·m, so x_cm = 6/4 = 1.5 m.',
          'So, the trade: the 1 kg bead rides a 1.5 m lever and the 3 kg bead a 0.5 m lever, and 1×1.5 = 3×0.5 = 1.5 kg·m — balanced.',
          'Hence the waltz: the heavy star hugs the balance point on a 0.5 m orbit while the light star swings on 1.5 m — orbit radii in the inverse ratio of the masses, 3 : 1.',
        ], answer: 'x_cm = 1.5 m; levers 1.5 m and 0.5 m balance; orbit radii 1.5 m (light star) and 0.5 m (heavy star)' },
        { q: 'The velocity census: a 3 kg bead runs at +4 m/s while a 5 kg bead runs at −2 m/s. Find v_cm two ways — the mass-weighted mean of velocities, and the packed-momentum route.', solution: [
          'Route one — weight the velocities: 3×4 = 12 and 5×(−2) = −10 kg·m/s.',
          'Now, add and divide: (12 − 10)/8 = 2/8 = +0.25 m/s.',
          'So, route two — pack the momentum: P = 3×4 + 5×(−2) = +2.0 kg·m/s, and v_cm = P/M = 2.0/8 = +0.25 m/s.',
          'Hence both routes land on +0.25 m/s, as they must: P = M v_cm is the same sum read two ways, and the crowd crawls forward while its members sprint.',
        ], answer: 'v_cm = +0.25 m/s by both routes; P = +2.0 kg·m/s' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the strip census for a uniform half-disc of radius R = 0.60 m and price its centre of mass above the flat edge.', solution: [
          'Symmetry first: the vertical mirror line pins x_cm = 0, so only the height y_cm needs work.',
          'Now, slice into horizontal strips: the strip at height y has length 2√(R² − y²) and area dA = 2√(R² − y²) dy, trading from its own mid-height y.',
          'So, add the strips: the numerator ∫ y dA prices at (2/3)R³, and the denominator — the half-disc\u2019s area — prices at ½πR².',
          'Hence y_cm = (2/3)R³ ÷ ½πR² = 4R/3π = 0.424413 × R, and with R = 0.60 m the balance point sits 0.2546 m above the flat edge.',
        ], answer: 'y_cm = 4R/3π = 0.424413 R = 0.2546 m above the flat edge (R = 0.60 m)', figures: [{ caption: 'the strip census at a glance: the half-disc\u2019s strips shorten as they climb, the numerator prices at (2/3)R³ against the area ½πR², and the balance point lands at 4R/3π = 0.2546 m above the flat edge for R = 0.60 m.', svg: mech6BSFA() }] },
        { q: 'Swap the census: a 4 kg bead at x = 1 m and a 2 kg bead at x = 4 m. Find the new balance point and check the trade.', solution: [
          'Census: 4 kg at 1 m and 2 kg at 4 m, total M = 6 kg — the World 6B-1 roster with the masses exchanged.',
          'Now, weight and add: 4×1 + 2×4 = 4 + 8 = 12 kg·m, so x_cm = 12/6 = 2.0 m.',
          'So, the trade: the 4 kg bead rides a 1 m lever and the 2 kg bead a 2 m lever, and 4×1 = 2×2 = 4 kg·m — balanced again.',
          'Hence swapping the masses slid the balance point from 3.0 m to 2.0 m: the point always chases the heavier mass.',
        ], answer: 'x_cm = 2.0 m, with levers 1 m and 2 m balancing (4×1 = 2×2 = 4 kg·m)' },
      ] },
      { level: 'L4', questions: [
        { q: 'An 8 kg lump drifts at +0.25 m/s when it bursts into a 3 kg piece at +4 m/s and a 5 kg piece at −2 m/s. Show that the diplomat is unmoved.', solution: [
          'Before the burst the family is one lump: P = 8 × 0.25 = +2.0 kg·m/s, all of it riding the balance point.',
          'Now, price the pieces after: 3×4 = 12 and 5×(−2) = −10 kg·m/s, so P after = 12 − 10 = +2.0 kg·m/s.',
          'So, the ledger never moved: the burst\u2019s pushes are internal, and internal pushes cancel in equal-and-opposite pairs.',
          'Hence v_cm = P/M = 2.0/8 = +0.25 m/s after the burst, exactly as before — the pieces fly, the diplomat crawls.',
        ], answer: 'P = +2.0 kg·m/s before and after; v_cm stays +0.25 m/s' },
        { q: 'Merge the registers: beads of 1 kg at x = 0, 2 kg at x = 1 m, 3 kg at x = 2 m and 4 kg at x = 4 m share one wire. Find the family\u2019s centre of mass.', solution: [
          'Census the family: total mass M = 1 + 2 + 3 + 4 = 10 kg.',
          'Now, weight and add every seat: 1×0 + 2×1 + 3×2 + 4×4 = 0 + 2 + 6 + 16 = 24 kg·m.',
          'So, divide: x_cm = 24/10 = 2.4 m — the balance point of all four beads at once.',
          'Hence one dot replaces the crowd: whatever the four beads do separately, the family\u2019s story reads at 2.4 m, nearer the heavy pair on the right.',
        ], answer: 'x_cm = 2.4 m for the merged four-bead family', figures: [{ caption: 'the merged census on one line: beads of 1, 2, 3 and 4 kg at 0, 1 m, 2 m and 4 m weigh in at 24 kg·m over 10 kg, and the family\u2019s balance point lands at 2.4 m — pulled right by the 4 kg bead.', svg: mech6BSFB() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Two identical half-discs of radius R = 0.60 m are glued flat edge to flat edge into a full disc. Use the strip answer to show the full disc balances at its centre.', solution: [
          'Take one half-disc, flat edge down: its balance point sits 4R/3π = 0.2546 m above the flat edge, by the strip census.',
          'Now, glue the second half-disc below, mirrored: its balance point sits 0.2546 m below the shared flat edge, and the halves carry equal mass — one lamina, cut in two.',
          'So, the pair\u2019s balance point is the mass-weighted mean of +0.2546 m and −0.2546 m, which is exactly 0 — the shared centre.',
          'Hence the full disc balances at its geometric centre, and the strip answer agrees with the mirror symmetry: the two routes must land together, and they do.',
        ], answer: 'the full disc balances at its centre — the mean of +0.2546 m and −0.2546 m is 0' },
        { q: 'Prove the family law M a_cm = F_ext, starting from the packed position M R_cm = m1r1 + ⋯ + mnrn and using the third law.', solution: [
          'Take the packed position and differentiate once: M v_cm = m1v1 + ⋯ + mnvn = P — the packing theorem.',
          'Now, differentiate again: M a_cm = m1a1 + ⋯ + mnan = F1 + ⋯ + Fn, the sum of every force on every member.',
          'So, sort the forces: each is external (from outside the family) or internal (member on member). Internal forces arrive in equal-and-opposite pairs — the third law — and each pair sums to zero.',
          'Hence every internal pair vanishes from the ledger and M a_cm = F_ext: the balance point moves as a single particle of mass M, pushed only by outside hands.',
        ], answer: 'M a_cm = F_ext — internal pairs cancel exactly, so only external forces steer the balance point' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the lever law: the centre of mass divides the join of a two-particle system in the inverse ratio of the masses — then verify it on both register worlds.', solution: [
          'Take the formula x_cm = (m1x1 + m2x2)/M and subtract x1 from both sides: x_cm − x1 = m2(x2 − x1)/M — the light-side lever.',
          'Now, subtract the other way: x2 − x_cm = m1(x2 − x1)/M — the heavy-side lever.',
          'So, divide the two lever lengths: (x_cm − x1)/(x2 − x_cm) = m2/m1 — the inverse ratio of the masses, always.',
          'Hence verify: World 6B-1 reads levers 2 m and 1 m with masses 2 kg and 4 kg (ratio 2 = 4/2 ✓), and World 6B-2 reads levers 1.5 m and 0.5 m with masses 1 kg and 3 kg (ratio 3 = 3/1 ✓).',
        ], answer: 'lever ratio = inverse mass ratio: 2 : 1 for the 2 kg/4 kg census, 3 : 1 for the 1 kg/3 kg roster' },
        { q: 'The drifting burst, priced as impulses: an 8 kg lump at +0.25 m/s bursts into 3 kg at +4 m/s and 5 kg at −2 m/s. Price the impulse each piece receives, and show the pair cancels.', solution: [
          'Take the light piece: its velocity climbs from +0.25 to +4 m/s, so Δv = +3.75 m/s and its impulse is 3 × 3.75 = +11.25 kg·m/s.',
          'Now, the heavy piece: its velocity falls from +0.25 to −2 m/s, so Δv = −2.25 m/s and its impulse is 5 × (−2.25) = −11.25 kg·m/s.',
          'So, add the pair: +11.25 − 11.25 = 0 — the two impulses are equal and opposite, the third law printed in numbers.',
          'Hence the family ledger never notices the burst: each inside push has a twin, the twins cancel, and the diplomat holds its +0.25 m/s crawl.',
        ], answer: 'impulses +11.25 kg·m/s and −11.25 kg·m/s — the pair sums to zero', figures: [{ caption: 'the burst\u2019s impulse pair drawn equal and opposite: the 3 kg piece takes +11.25 kg·m/s (Δv = +3.75 m/s) and the 5 kg piece takes −11.25 kg·m/s (Δv = −2.25 m/s), and the pair cancels — the third law in numbers.', svg: mech6BSFC() }] },
      ] },
    ] },
  ],
}

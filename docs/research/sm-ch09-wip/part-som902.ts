import type { Block, Lesson } from '../../../src/data/library/types'

// seat 9.2 (som902), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground, helper family
// somQ (c902, f902), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somQ — palette c902, font f902 (seat 9.2 only)
// ------------------------------------------------------------------
const c902 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f902 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somQTxt = (x: number, y: number, s: string, size = 13, color = c902.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somQLine = (x1: number, y1: number, x2: number, y2: number, color = c902.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somQCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQDot = (x: number, y: number, color = c902.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somQPoly = (pts: [number, number][], color = c902.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQArrow = (x1: number, y1: number, x2: number, y2: number, color = c902.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somQLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somQBadge = (cx: number, cy: number, label: string): string =>
  somQCirc(cx, cy, 11, c902.panel, c902.ink, 1.5) + somQTxt(cx, cy + 3.5, label, 10.5, c902.ink, 'middle', '700')
const somQPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c902.panel}" stroke="${c902.ink}" stroke-width="1.5"/>` + somQTxt(cx, y + size + 4, s, size, c902.ink, 'middle', '700')
}
const somQHalo = (x: number, y: number, s: string, size = 13, color = c902.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somQF1..somQF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somQF1 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE RADIUS OF GYRATION — THE SECTION\u2019S OWN SLENDERNESS CURRENCY', 11.5, c902.ink))
  g.push(somQRect(90, 60, 120, 200, c902.panel, c902.ink, 2))
  g.push(somQLine(150, 48, 150, 272, c902.ink, 1.5, '5 4'), somQLine(70, 160, 230, 160, c902.teal, 1.5, '5 4'))
  g.push(somQTxt(150, 44, 'z axis, r_z = 57.7350 mm', 10, c902.ink))
  g.push(somQTxt(238, 163, 'y axis, r_y = 34.6410 mm', 10, c902.teal, 'start'))
  g.push(somQArrow(150, 160, 210, 160, c902.teal, 2), somQArrow(150, 160, 150, 100, c902.ink, 2))
  g.push(somQPill(150, 300, 'r = √(I/A):  I_z 80.0e6 / 24,000 → 57.7350 mm', 10.5))
  g.push(somQPill(150, 322, 'I_y 28.8e6 / 24,000 → 34.6410 mm', 10.5))
  g.push(somQRect(330, 60, 300, 130, '#ffffff', c902.sep, 1.2, 6))
  g.push(somQTxt(480, 84, 'λ = Le/r — the slenderness ratio', 11.5, c902.ink, 'middle', '700'))
  g.push(somQTxt(480, 108, 'strong axis: λ = 4,000/57.7350 = 69.2820323', 10.5, c902.teal))
  g.push(somQTxt(480, 128, 'weak axis: λ = 4,000/34.6410 = 115.4700538', 10.5, c902.amber))
  g.push(somQTxt(480, 152, 'one section, two slendernesses — the axis picks', 10, c902.mid))
  g.push(somQTxt(480, 220, 'r is the distance at which the section\u2019s area', 10, c902.mid))
  g.push(somQTxt(480, 238, 'would ride to make its own I — the compactness read', 10, c902.mid))
  return somQSvg(700, 260, 'The WS2 section with both gyration radii and the two slenderness ratios 69.28 and 115.47', g)
}
const somQF2 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE σcr–λ MAP — WHERE THE EULER HYPERBOLA MEETS THE CAPS', 12, c902.ink))
  const x0 = 120, y0 = 210, wpx = 460, hpx = 150
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 20, c902.ink, 2))
  g.push(somQTxt(x0 + wpx / 2, y0 + 22, 'λ = Le/r', 10.5, c902.ink))
  g.push(somQHalo(x0 - 12, y0 - hpx - 8, 'σcr MPa', 10.5, c902.ink, 'middle'))
  // Euler hyperbola: sigma = pi-squared E / lam-squared; scale: lam 40..200 -> x, sigma 10..2000 -> y (log-ish linear cap)
  const pts: [number, number][] = []
  for (let lam = 45; lam <= 200; lam += 2) {
    const s = Math.min(2200, Math.PI * Math.PI * 200000 / (lam * lam))
    const px = x0 + (lam - 40) / 160 * wpx
    const py = y0 - Math.min(s, 2200) / 2200 * hpx
    pts.push([px, py])
  }
  g.push(somQPoly(pts, c902.teal, 2.4))
  // yield line 250
  const y250 = y0 - 250 / 2200 * hpx
  g.push(somQLine(x0, y250, x0 + wpx, y250, c902.red, 1.8, '6 4'))
  g.push(somQHalo(x0 + wpx - 60, y250 - 6, 'σy = 250', 10, c902.red, 'middle'))
  // 0.5 sigma line 125
  const y125 = y0 - 125 / 2200 * hpx
  g.push(somQLine(x0, y125, x0 + wpx, y125, c902.amber, 1.8, '6 4'))
  g.push(somQHalo(x0 + wpx - 80, y125 - 6, '0.5 σy = 125', 10, c902.amber, 'middle'))
  // the two lambdas
  const lx1 = x0 + (88.8576588 - 40) / 160 * wpx
  const lx2 = x0 + (125.6637061 - 40) / 160 * wpx
  g.push(somQLine(lx1, y0, lx1, y0 - hpx - 12, c902.green, 1.5, '4 3'))
  g.push(somQHalo(lx1, y0 + 14, 'π√(E/σy) = 88.8577', 9.5, c902.green, 'middle'))
  g.push(somQLine(lx2, y0, lx2, y0 - hpx - 12, c902.orange, 1.5, '4 3'))
  g.push(somQHalo(lx2, y0 + 14, 'π√(2E/σy) = 125.6637', 9.5, c902.orange, 'middle'))
  g.push(somQTxt(350, 262, 'the hyperbola dives through 250 at λ = 88.8577 and through 125 at λ = 125.6637 — the two honest transitions', 10.5, c902.mid))
  return somQSvg(700, 284, 'The Euler stress hyperbola against the yield and half-yield lines with the two transition slendernesses marked', g)
}
const somQF3 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE REGIME MAP — STOCKY, INTERMEDIATE, SLENDER', 12, c902.ink))
  g.push(somQRect(70, 50, 180, 60, c902.panel, c902.ink, 1.5, 6))
  g.push(somQTxt(160, 74, 'STOCKY  λ ≲ 40', 11, c902.ink, 'middle', '700'))
  g.push(somQTxt(160, 94, 'crushing governs: P = 6,000 kN', 10, c902.mid))
  g.push(somQRect(260, 50, 180, 60, '#fef3c7', c902.amber, 1.5, 6))
  g.push(somQTxt(350, 74, 'INTERMEDIATE', 11, c902.amber, 'middle', '700'))
  g.push(somQTxt(350, 94, 'Johnson parabola prices the mix', 10, c902.ink))
  g.push(somQRect(450, 50, 180, 60, '#d1fae5', c902.teal, 1.5, 6))
  g.push(somQTxt(540, 74, 'SLENDER  λ ≥ λc', 11, c902.teal, 'middle', '700'))
  g.push(somQTxt(540, 94, 'Euler speaks honestly', 10, c902.ink))
  g.push(somQArrow(540, 116, 540, 150, c902.teal, 2), somQArrow(350, 116, 350, 150, c902.amber, 2))
  g.push(somQTxt(540, 168, 'weak axis λ 115.4701: slender by', 10, c902.teal))
  g.push(somQTxt(540, 184, 'yield, transition by the 0.5σy cap', 10, c902.teal))
  g.push(somQTxt(350, 168, 'strong axis λ 69.2820: intermediate', 10, c902.amber))
  g.push(somQTxt(350, 184, 'Johnson read 181.0839 MPa', 10, c902.amber))
  g.push(somQRect(70, 204, 560, 30, c902.panel, c902.ink, 1.2))
  g.push(somQTxt(350, 224, 'the three-step recipe: calculate λ and λc → compare → choose Euler or Johnson', 11, c902.ink))
  g.push(somQTxt(350, 254, 'the carried column\u2019s two axes straddle the boundary — the honest census quotes BOTH conventions', 10.5, c902.mid))
  return somQSvg(700, 272, 'The regime map: stocky, intermediate and slender bands with the carried column lambdas dropped onto their regimes', g)
}
const somQF4 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE JOHNSON PARABOLA — THE INTERMEDIATE REGIME\u2019S HONEST CAP', 12, c902.ink))
  g.push(somQPill(350, 46, 'σcr = σy [ 1 − λ/(2λc) ]   with λc = π√(2E/σy) = 125.6637061', 11))
  const x0 = 120, y0 = 200, wpx = 460, hpx = 110
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 16, c902.ink, 2))
  // Johnson from 0 to 125.6637
  const ptsJ: [number, number][] = []
  for (let lam = 0; lam <= 125.7; lam += 2) {
    const s = 250 * (1 - lam / (2 * 125.6637061))
    const px = x0 + lam / 200 * wpx
    const py = y0 - s / 250 * hpx
    ptsJ.push([px, py])
  }
  g.push(somQPoly(ptsJ, c902.amber, 2.4))
  // Euler beyond
  const ptsE: [number, number][] = []
  for (let lam = 126; lam <= 200; lam += 2) {
    const s = Math.PI * Math.PI * 200000 / (lam * lam)
    const px = x0 + lam / 200 * wpx
    const py = y0 - s / 250 * hpx
    ptsE.push([px, py])
  }
  g.push(somQPoly(ptsE, c902.teal, 2.4))
  const xjoin = x0 + 125.6637061 / 200 * wpx
  const yjoin = y0 - 125 / 250 * hpx
  g.push(somQDot(xjoin, yjoin, c902.red, 5))
  g.push(somQHalo(xjoin + 10, yjoin - 8, 'both read 125.0 MPa = 0.5 σy', 10, c902.red, 'start'))
  g.push(somQBadge(x0 + 69.2820323 / 200 * wpx, y0 - 181.0838881 / 250 * hpx + 14, 'A'))
  g.push(somQHalo(x0 + 69.2820323 / 200 * wpx + 14, y0 - 181.0838881 / 250 * hpx + 18, 'λ 69.28 → 181.0839 MPa', 10, c902.ink, 'start'))
  g.push(somQBadge(x0 + 115.4700538 / 200 * wpx, y0 - 135.1398135 / 250 * hpx + 14, 'B'))
  g.push(somQHalo(x0 + 115.4700538 / 200 * wpx + 14, y0 - 135.1398135 / 250 * hpx + 18, 'λ 115.47 → 135.1398 MPa', 10, c902.ink, 'start'))
  g.push(somQTxt(350, 240, 'the parabola starts at σy (λ = 0, pure crushing) and hands off to the hyperbola at exactly half yield', 10.5, c902.mid))
  return somQSvg(700, 258, 'The Johnson parabola joining the Euler hyperbola at half yield, with the two lambda reads marked', g)
}
const somQF5 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE SECANT FORMULA — ECCENTRIC P, AMPLIFIED, AND ITS OWN LIMIT', 11.5, c902.ink))
  g.push(somQLine(120, 60, 120, 200, c902.sep, 2), somQDot(120, 200, c902.ink))
  g.push(somQPoly([[120, 200], [150, 186], [185, 180], [220, 184], [240, 200]], c902.amber, 2.2))
  g.push(somQArrow(100, 60, 100, 130, c902.red, 2.2), somQTxt(88, 100, 'P', 12, c902.red, 'end', '700'))
  g.push(somQHalo(120, 214, 'e', 11, c902.red), somQArrow(108, 204, 130, 204, c902.red, 1.5))
  g.push(somQHalo(185, 168, 'v_max = e(sec θ − 1)', 10.5, c902.amber))
  g.push(somQPill(180, 240, 'e = 20 mm, c = 60 mm, ec/r² = 1.0 EXACT', 10.5))
  g.push(somQRect(300, 60, 330, 130, '#ffffff', c902.sep, 1.2, 6))
  g.push(somQTxt(465, 84, 'σmax = (P/A) [ 1 + (ec/r²) sec θ ]', 11.5, c902.ink, 'middle', '700'))
  g.push(somQTxt(465, 108, 'θ = (L/2)√(P/EI) — at P = 1,000 kN:', 10.5, c902.mid))
  g.push(somQTxt(465, 128, 'θ = 0.8333333 rad, sec θ = 1.4871829', 10.5, c902.ink))
  g.push(somQTxt(465, 148, 'σmax = 41.6667 × 2.4871829 = 103.6326214 MPa', 10.5, c902.teal, 'middle', '700'))
  g.push(somQTxt(465, 172, 'the RK4 two-roads check: M_max 29,743.6582632 N·m', 10, c902.mid))
  g.push(somQRect(300, 200, 330, 44, c902.panel, c902.red, 1.2))
  g.push(somQTxt(465, 220, 'the singularity: θ(Pcr) = π/2 EXACT — sec θ blows up', 10.5, c902.red, 'middle', '700'))
  g.push(somQTxt(465, 238, 'the formula\u2019s own limit lands on Euler\u2019s load', 10, c902.ink))
  g.push(somQTxt(350, 272, 'eccentricity is real columns\u2019 quiet tax: the amplification factor 2.4871829 doubles the core stress before buckling', 10.5, c902.mid))
  return somQSvg(700, 288, 'The secant formula anatomy: eccentric load, amplified deflection, the 103.63 MPa read and the pi/2 singularity', g)
}
const somQF6 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE THREE-STEP RECIPE — AND THE CARRIED COLUMN\u2019S HONEST VERDICT', 11.5, c902.ink))
  const steps: [number, string, string][] = [
    [140, 'CALCULATE', 'λ = Le/r and λc = π√(2E/σy)'],
    [350, 'COMPARE', 'λ vs λc: 69.28 and 115.47 vs 125.66'],
    [560, 'CHOOSE', 'Euler above, Johnson below — label the convention'],
  ]
  for (const [cx, t, d] of steps) {
    g.push(somQRect(cx - 85, 44, 170, 62, c902.panel, c902.ink, 1.5, 6))
    g.push(somQTxt(cx, 68, t, 11.5, c902.tealInk, 'middle', '700'))
    g.push(somQTxt(cx, 90, d, 9.5, c902.ink))
  }
  g.push(somQArrow(225, 75, 258, 75, c902.ink, 2), somQArrow(435, 75, 468, 75, c902.ink, 2))
  g.push(somQRect(70, 124, 560, 76, '#ffffff', c902.sep, 1.2, 6))
  g.push(somQTxt(350, 146, 'THE CARRIED 4 m COLUMN\u2019S VERDICT (both conventions, both honest)', 10.5, c902.ink, 'middle', '700'))
  g.push(somQTxt(350, 166, 'weak axis λ 115.4701: BELOW the strict cap 125.6637 → Johnson 135.1398 MPa', 10, c902.amber))
  g.push(somQTxt(350, 184, 'yet ABOVE the yield-intersect 88.8577 → Euler 148.0441 MPa also quoted — label each read', 10, c902.teal))
  g.push(somQPill(220, 228, 'Euler-valid length lever: 4.3531185 m (weak)', 10))
  g.push(somQPill(480, 228, 'strong axis: 7.2551975 m', 10))
  g.push(somQTxt(350, 262, 'the 4 m column sits JUST below the strict cap — one more metre of length and Euler speaks freely', 10.5, c902.mid))
  return somQSvg(700, 278, 'The three-step slenderness recipe with the carried column verdict quoting both conventions', g)
}

// ------------------------------------------------------------------
// lesson export (9.2)
// ------------------------------------------------------------------
const somQF7 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'SOL. FIGURE — THE σcr–λ READ LOCATED: λ = 115.4700538, BOTH CONVENTIONS QUOTED', 11, c902.ink))
  const x0 = 120, y0 = 210, wpx = 460, hpx = 150
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 20, c902.ink, 2))
  g.push(somQTxt(x0 + wpx / 2, y0 + 22, 'λ = Le/r', 10.5, c902.ink))
  g.push(somQHalo(x0 - 12, y0 - hpx - 8, 'σcr MPa', 10.5, c902.ink, 'middle'))
  const pts: [number, number][] = []
  for (let lam = 45; lam <= 200; lam += 2) {
    const s = Math.min(2200, Math.PI * Math.PI * 200000 / (lam * lam))
    pts.push([x0 + (lam - 40) / 160 * wpx, y0 - Math.min(s, 2200) / 2200 * hpx])
  }
  g.push(somQPoly(pts, c902.teal, 2.4))
  const y250 = y0 - 250 / 2200 * hpx
  g.push(somQLine(x0, y250, x0 + wpx, y250, c902.red, 1.8, '6 4'))
  g.push(somQHalo(x0 + wpx - 60, y250 - 6, 'σy = 250', 10, c902.red, 'middle'))
  const ppts: [number, number][] = []
  for (let lam = 88.8576588; lam <= 125.6637061; lam += 1.5) {
    const s = 250 * (1 - lam / (2 * 125.6637061))
    ppts.push([x0 + (lam - 40) / 160 * wpx, y0 - s / 2200 * hpx])
  }
  g.push(somQPoly(ppts, c902.amber, 2.2, 'none', '4 3'))
  const lamX = x0 + (115.4700538 - 40) / 160 * wpx
  const pyE = y0 - 148.0440660 / 2200 * hpx
  g.push(somQLine(lamX, y0, lamX, pyE - 16, c902.green, 1.5, '4 3'))
  g.push(somQHalo(lamX, y0 + 14, 'λ = 115.4700538', 9.5, c902.green, 'middle'))
  g.push(somQCirc(lamX, pyE, 5, c902.teal, c902.ink, 1.5))
  g.push(somQHalo(lamX + 118, pyE - 12, 'Euler 148.0441 — legal by the yield wall', 9.5, c902.teal, 'middle'))
  const pyJ = y0 - 135.1398135 / 2200 * hpx
  g.push(somQCirc(lamX, pyJ, 5, c902.amber, c902.ink, 1.5))
  g.push(somQHalo(lamX + 112, pyJ + 18, 'Johnson 135.1398 — the 0.5σy cap\u2019s read', 9.5, c902.amber, 'middle'))
  g.push(somQRect(110, 246, 480, 30, c902.panel, c902.ink, 1.2, 6))
  g.push(somQTxt(350, 266, 'the exercise\u2019s read located on the map — the verdict names its convention, both honest', 9.5, c902.ink))
  return somQSvg(700, 288, 'The sigma-cr lambda graph with the weak-axis exercise read located and both convention reads quoted', g)
}
export const lessonSom902: Lesson = {
  id: 'som-slenderness-buckling-versus-crushing',
  number: '9.2',
  title: 'Slenderness: Buckling versus Crushing',
  concepts: ['radius of gyration', 'slenderness ratio', 'critical stress', 'transition slenderness', 'Johnson formula', 'crushing load', 'secant formula', 'eccentric loading', 'regime census'],
  objectives: [
    'Convert the Euler load into a stress read and locate the section\u2019s two slendernesses λ = Le/r on the carried WS2 column',
    'Price the two honest transition slendernesses — the yield-intersect 88.8576588 and the practical 0.5σy cap 125.6637061 — and label each convention',
    'Apply the Johnson parabolic transition on the intermediate regime with its continuity read, and cap every design at the 6,000 kN crushing load',
    'Read the secant formula once, honestly — the amplification factor, the π/2 singularity on Euler\u2019s own load, and the eccentricity tax',
  ],
  prerequisites: ['som-euler-column-end-condition-census'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Question the Census Left Open' },
    { kind: 'para', text: 'Lesson 9.1 ended on a cliff: the strong-axis fixed-pair Euler reads (839.2521 and 1644.9341 MPa) stood far above the material\u2019s yield, and the pinned strong-axis read of 411.2335 MPa crossed it too. None of that arithmetic was wrong — it was arithmetic outside the elastic theory\u2019s jurisdiction. This lesson builds the border wall. The instrument is the slenderness ratio λ = Le/r, where r = √(I/A) is the radius of gyration: the distance at which the section\u2019s whole area would ride to reproduce its own second moment. On the carried WS2 rectangle (A = 24,000 mm²) the two radii are r_z = √(80.0e6/24,000) = 57.7350269 mm and r_y = √(28.8e6/24,000) = 34.6410162 mm, and at L = 4 m with pinned ends the two slendernesses are λ_z = 69.2820323 and λ_y = 115.4700538. Figure F1 draws the section and its two currencies.' },
    { kind: 'para', text: 'Why λ carries the whole argument: divide Euler\u2019s load by the area and the section vanishes from the formula. σ_cr = P_cr/A = π²E/(Le/r)² = π²E/λ² — the critical stress depends on the MATERIAL and the SLENDERNESS, on nothing else about the section. That collapse is the slenderness census\u2019s power: one curve prices every column a material can make, and the carried column\u2019s two axes land on it at 69.2820323 and 115.4700538. The curve is a hyperbola that starts absurdly high at small λ and dives through the material\u2019s caps — and the honest census is the story of WHERE it dives through them.' },
    { kind: 'para', text: 'Divide Euler’s load by the area and watch the section collapse into a single number: σ_cr = P_cr/A = π²EI/(A·Le²), and since I = A·r² by the definition of the radius of gyration, the area cancels and σ_cr = π²E/(Le/r)² = π²E/λ². The λ² in the denominator is the whole map of this lesson: the Euler stress read depends on the MATERIAL (E) and on ONE geometric ratio, the effective length measured in units of the section’s own buckling radius. The curve’s anatomy is a hyperbola and its ends are the lesson’s two warnings. As λ grows the read falls toward zero — very slender columns buckle at vanishing stress, which is why slenderness limits exist in practice, not just in formulas. As λ shrinks the read diverges to infinity — an impossibility no material honours, because the stress cannot exceed what the crystal lattice carries: the hyperbola is a CEILING that logic caps at yield, and the formula must surrender the stage there. Everything between — the wall at 88.8576588 where the ceiling meets yield, the practical cap at 125.6637061 where experiments say elastic buckling actually stops, the Johnson parabola that bridges the gap honestly — is this lesson’s work, and every one of those numbers is pinned at engine precision in the witness ledger.' },
    { kind: 'figure', caption: 'Figure F1 — The radius of gyration: the WS2 section with both axes, r_z = 57.7350 mm and r_y = 34.6410 mm, and the two slenderness reads', svg: somQF1() },
    { kind: 'para', text: 'Read the two r values off Figure F1 and the section confesses its stability character in millimetres. r_z = sqrt(80.0e6/24,000) = 57.7350269 mm about the strong axis; r_y = sqrt(28.8e6/24,000) = 34.6410162 mm about the weak — the SAME section, the SAME material, two different buckling radii, because r measures how far the section’s area rides from the axis it is bent about. The units are honest millimetres (mm⁴ over mm², square-rooted), and the ratio of the two radii is the same 200/120 shape signature the last lesson quoted as an EI ratio: r_z/r_y = 1.6666667, so the strong axis rides 66.7% further from its own centroidal axis than the weak. Feed them into λ = Le/r at Le = 4,000 mm and the two slendernesses fall out at once — 69.2820323 strong, 115.4700538 weak — the SAME column wearing two different stability characters on its two axes. That is the quiet revolution r performs: it converts section geometry into a length scale, so the census’s question — where does Euler stop being legal? — becomes a comparison of two plain numbers, the column’s λ and the material’s λ_c. Sections do not fail at stresses; they fail at slendernesses, and r is the conversion.' },
    { kind: 'heading', text: 'Two Transitions, Honestly Labeled' },
    { kind: 'para', text: 'The Euler hyperbola meets the yield stress exactly where π²E/λ² = σ_y, which solves to λ_y = π√(E/σ_y) = π√(200,000/250) = 88.8576588 — the yield-INTERSECT slenderness. Above it the Euler stress is below yield (the material still elastic when buckling arrives: the theory\u2019s assumptions hold); below it the hyperbola claims stresses the metal cannot supply. But experiments sharpen the wall further: real columns stop obeying the elastic story near HALF yield, because imperfections, residual stresses and early plastification eat the margin long before σ_y. The practical validity cap is therefore λ_c = π√(2E/σ_y) = π√(200,000/125) = 125.6637061 — and this convention is LABELLED as practical, not theoretical. Figure F2 draws the hyperbola against both caps with both transitions marked.' },
    { kind: 'para', text: 'The strong axis tells the wall’s story in the forward direction, and it is worth walking once. λ_z = 69.2820323 sits far BELOW the yield-intersect wall at 88.8576588, so the Euler read there — 411.2335153 MPa, nearly 1.65 times yield — is arithmetic outside the theory’s jurisdiction, void the moment it is quoted as capacity. The honest path down the map: at λ_z the practical convention hands the stage to Johnson, whose parabola reads 181.0838881 MPa; the crushing cap stands at 6,000 kN on the load side, and the parabola’s read as a LOAD is 181.0838881 × 24,000 = 4,346.0133 kN — below the cap, an honest intermediate verdict. Read the same column on the weak axis and the geography shifts: λ_y = 115.4700538 is between the walls, the yield-intersect convention calls 148.0440660 MPa legal, the practical convention answers 135.1398135 MPa through Johnson — and as a load the stricter read is 135.1398135 × 24,000 = 3,243.3553 kN, which the exercises quote against the pinned Euler load 3,553.0575844 kN. The lesson in the two walks: the map’s axes are conventions stacked on physics, and the designer’s duty is to know WHICH convention is speaking before trusting ANY number the map prints. The recipe at the lesson’s end makes that duty procedural.' },
    { kind: 'para', text: 'Mark the wall first: λ_y = π√(E/σ_y) = 88.8576588, the slenderness at which the Euler read equals the yield stress exactly — π²E/λ² = 250 MPa, the hyperbola kissing the cap. The wall’s meaning is jurisdictional, and it is worth stating with care. ABOVE 88.8576588 the Euler read is below yield, so IF the column buckles, it buckles while still elastic — the formula’s assumptions hold and its number is honest. BELOW 88.8576588 the read climbs past 250 MPa, claiming the column can stand loads that would crush it: the formula is not merely conservative there, it is VOID — the material yields before any bifurcation the formula could predict. What the wall does NOT say is equally important: columns do not stop buckling below it. A stubby column still prefers to bow if its imperfections are fed — it just bows in a regime where yield and instability interact, and no elastic eigenvalue predicts that dance. The wall separates two theories, not two behaviours; the regime below needs the empirical transition this lesson builds on the Johnson parabola, and the recipe at the lesson’s end chooses between them by arithmetic, not by taste.' },
    { kind: 'para', text: 'The carried column sits honestly on both sides of that wall, and the census quotes BOTH reads. The weak axis at λ_y = 115.4700538: Euler gives σ_cr = π²·200,000/115.4700538² = 148.0440660 MPa — below yield, an elastic read legal by the intersect convention; but 115.4700538 is BELOW the practical cap 125.6637061, so the strict convention files it in the transition regime. The strong axis at λ_z = 69.2820323 is unambiguously intermediate: Euler\u2019s 411.2335153 MPa is void (above yield), and the intermediate regime\u2019s honest price is the Johnson read. One section, two axes, two regimes — and the recipe must be run per axis, per end condition, every time.' },
    { kind: 'para', text: 'The second wall is a convention, and honesty demands it be labeled as one. Experiments on real columns — with their crookedness, eccentricities and residual stresses — show elastic buckling reads to be optimistic well before the yield-intersect: tested columns stop behaving elastically near HALF the yield stress, so the practical validity cap is drawn at λ_c = π√(2E/σ_y) = 125.6637061, the slenderness where π²E/λ² = 125 MPa = 0.5 σ_y. The factor √2 inside the wall is the whole difference between the two conventions: between 88.8576588 and 125.6637061 the strict yield read still calls the column elastic while the experimental convention refuses. Neither wall is a law of nature — λ_c is a codified experience line (the Purdue register quotes exactly this 0.5 σ_y convention), and design codes draw their own experience lines near it. The carried column walks straight into the disagreement: λ_y = 115.4700538 sits between the two walls, so the weak-axis pinned read of 148.0440660 MPa is LEGAL by the yield-intersect convention and INTERMEDIATE by the practical cap — Johnson’s parabola reads 135.1398135 MPa there. This lesson quotes BOTH reads and labels both conventions every time, because a design verdict that hides its convention is not a verdict, it is a wager.' },
    { kind: 'figure', caption: 'Figure F2 — The σcr–λ map: the Euler hyperbola against the 250 MPa and 125 MPa caps, with λ = 88.8577 and 125.6637 marked', svg: somQF2() },
    { kind: 'heading', text: 'The Johnson Parabola and the Crushing Cap' },
    { kind: 'para', text: 'The intermediate regime\u2019s working formula is Johnson\u2019s quadratic transition: σ_cr = σ_y[1 − λ/(2λ_c)] — a parabola that starts at the yield stress for a stocky column (λ = 0, pure crushing) and hands off to the Euler hyperbola at exactly the practical cap, where BOTH formulas read 125.0 MPa = 0.5σ_y. That continuity is the formula\u2019s honesty certificate: the engine checks it (Johnson at λ_c = 125.0 exactly; Euler at λ_c = 125.0 exactly) and the two regimes join without a seam. On the carried column the Johnson reads are 181.0838881 MPa at the strong axis (λ 69.2820323) and 135.1398135 MPa at the weak axis (λ 115.4700538). Figure F3 sorts the regimes and Figure F4 draws the parabola with its two reads.' },
    { kind: 'para', text: 'Johnson’s parabola is the honest bridge across the gap the two walls leave open, and its anatomy is three reads. The form is σ_cr = σ_y[1 − λ/(2λ_c)]: a parabola in λ that starts AT the yield cap (λ = 0 reads the full σ_y — the stocky column’s crushing verdict, correctly), falls continuously, and crosses the Euler hyperbola exactly at λ_c, where both formulas read 125 MPa = 0.5 σ_y EXACTLY — the continuity the engine pins as the transition’s certificate. The parabola’s foot sits at λ = 2λ_c = 251.3274122, where it reads zero — which is why the parabola is used only UP TO λ_c and never beyond: past the continuity point the Euler branch takes over, and the parabola’s tail below zero would be nonsense. On the carried column the parabola prices 181.0838881 MPa at λ_z = 69.2820323 and 135.1398135 MPa at λ_y = 115.4700538 — reads that sit below the hyperbola’s overclaims (411.2335153 and 148.0440660) exactly where the practical cap demands humility. Johnson’s curve is empirical, not derived — it fits test data in the intermediate band with its two parameters fixed by the continuity — and that is its virtue: where the elastic theory’s jurisdiction ends, honest experience takes the pen, and the parabola is that pen’s cleanest stroke.' },
    { kind: 'para', text: 'Below the parabola\u2019s foot lies the stocky regime, and its cap is the chapter\u2019s hardest number precisely because it is the simplest: a short column cannot buckle at all — it crushes when the area yields, at P = σ_y·A = 250 × 24,000 = 6,000 kN EXACT. That load is the ceiling of every regime and every end condition: no elastic theory, no transition curve, no end-condition discount can push a design past the load at which the material itself quits. The census of 9.1 already showed the fixed-pair Euler reads sailing past it; the Johnson reads sit below it (181.0839 and 135.1398 MPa × 24,000 mm² = 4,346.0 and 3,243.4 kN — both under 6,000), which is exactly what makes them design-legal. The length levers close the frame: the weak-axis column turns Euler-valid above L = λ_c·r_y = 4.3531185 m and the strong axis above 7.2551975 m — the carried 4 m sits just short of the strict cap, one design metre away from a cleaner story.' },
    { kind: 'para', text: 'The stocky regime’s cap is the chapter’s hardest number precisely because it is the simplest: σ_y·A = 250 × 24,000 = 6,000 kN EXACT — the load at which the carried section’s material yields across its whole area, with no buckling discussion invited. This cap is geometry-blind: no end condition, no slenderness, no radius of gyration can push a column’s capacity past the load its cross-section carries at uniform yield, which is why the census ledger drew it as the line the fixed-pair Euler reads could not respectfully cross. The design vocabulary falls out at once. A column whose λ is small crushes at 6,000 kN long before any bifurcation — it is a short block wearing a column’s name. A column whose Euler read sits above the cap is in the same boat one wall earlier: the census numbers exist, but the jurisdiction does not. And a column whose honest read (Euler above λ_c, Johnson below) sits below the cap is genuinely stability-governed — the only case where the buckling formulas are the whole design. The cap also fixes the ceiling of every transition formula: Johnson’s parabola starts there (λ = 0 reads the full 250 MPa), and every intermediate read this lesson prices is a discount off 6,000 kN, never an addition to it.' },
    { kind: 'figure', caption: 'Figure F3 — The regime map: stocky, intermediate, slender — with the carried column\u2019s two axes dropped onto their honest regimes', svg: somQF3() },
    { kind: 'para', text: 'Figure F3’s bands are the recipe drawn as geography, and the carried column’s two axes land on opposite shores of the same intermediate sea. The map reads: stocky at small λ (crushing governs, 6,000 kN is the whole story), slender above λ_c = 125.6637061 (Euler governs, the hyperbola is honest), and the intermediate sea between — Johnson’s parabola up to λ_c by the practical convention, with the yield-intersect wall at 88.8576588 drawn as the stricter convention’s earlier shoreline. The strong axis drops at λ_z = 69.2820323: deep in the intermediate band by either convention, Johnson’s 181.0838881 MPa the honest read, the Euler 411.2335153 MPa a number to disregard. The weak axis drops at λ_y = 115.4700538: still intermediate by the practical cap (Johnson 135.1398135 MPa) yet elastic by the yield-intersect convention (Euler 148.0440660 MPa) — the both-conventions column this lesson’s verdict strip quotes. The three-step recipe is the map compressed to a procedure: FIRST compute λ = Le/r and λ_c = π√(2E/σ_y) for the governing axis; SECOND compare — λ above λ_c chooses Euler, below chooses Johnson (with the yield-intersect wall quoted as the stricter second opinion); THIRD apply the chosen formula and check the read against the 6,000 kN cap. Three steps, every column, every exam.' },
    { kind: 'figure', caption: 'Figure F4 — The Johnson parabola: its continuity with the Euler hyperbola at 0.5σ_y, and the two carried-column reads 181.0839 and 135.1398 MPa', svg: somQF4() },
    { kind: 'para', text: 'The length levers turn the map into a design instrument, and Figure F4’s ledger prices them in metres. λ_c·r_y = 125.6637061 × 34.6410162 mm = 4.3531185 m: a weak-axis pinned column must grow to 4.3531185 m before it escapes the practical cap and earns the Euler hyperbola’s jurisdiction. λ_c·r_z = 125.6637061 × 57.7350269 mm = 7.2551975 m: the strong axis needs 7.2551975 m for the same escape. The carried column at L = 4 m therefore sits in the hardest band of the map on BOTH axes — long enough to be a real column, short enough that the elastic read overclaims. And the margin is delicate in exactly the way the both-conventions verdict says: the weak axis at λ_y = 115.4700538 is 8.1% short of the strict cap — 0.3531185 m more length and the weak-axis column would settle its own verdict, because above λ_c BOTH conventions call Euler honest and the disagreement evaporates. Design levers move the same dial from both sides: lengthening the column pushes λ up toward the hyperbola’s honest land; shortening it, bracing it (which raises λ by shortening Le — toward the SAME cap through the other door), or deepening the section can push λ down into Johnson’s band or up past the wall — the census arithmetic prices every move before any metal is cut.' },
    { kind: 'heading', text: 'The Secant Formula\u2019s Honest One-Read' },
    { kind: 'para', text: 'Real columns are never perfectly centric; the secant formula prices that honesty. For a pinned column loaded with eccentricity e, the peak stress is σ_max = (P/A)[1 + (ec/r²) sec θ] with θ = (L/2)√(P/EI) — the amplification factor that grows from 1 as P climbs. One honest read on the carried weak-axis column: e = 20 mm (c = 60 mm, so ec/r² = 20 × 60/1200 = 1.0 EXACT), at P = 1,000 kN: θ = 2,000 × √(1,000,000/(200,000 × 28.8e6)) = 0.8333333 rad, sec θ = 1.4871829, and σ_max = 41.6667 × (1 + 1.4871829) = 103.6326214 MPa. The RK4 shooting road (integrating EI v″ = −P(v + e) and finding the peak of v + e) reproduces M_max = 29,743.6582632 N·m and the same σ_max — two roads, one truth. Figure F5 draws the anatomy.' },
    { kind: 'para', text: 'The secant formula prices the imperfection the census deliberately ignored, and its setup is worth walking slowly. Load the pinned column with force P at eccentricity e from the axis; the column then behaves as a beam-column — bent from the first increment, with the deflection AMPLIFIED by the compression. Solving EI v″ = −P(v + e) for the pinned case gives the peak moment as M_max = P·e·sec(θ) with θ = (L/2)√(P/EI) — the load’s moment arm grown by the amplification factor sec θ, which starts near 1 at small P and climbs as P approaches the critical load. On the carried column’s weak axis with e = 20 mm: c = h/2 = 60 mm, r_y² = 1,200 mm² exactly (28.8e6/24,000), so the eccentricity ratio ec/r² = 20 × 60/1,200 = 1.0 EXACT — a clean, teachable case. At P = 1,000 kN: θ = (L/2)√(P/EI_y) = 2,000 × √(1,000,000/5.76e12) = 0.8333333 rad, sec θ = 1.4871829, and the peak stress σ_max = (P/A)(1 + (ec/r²)·sec θ) = 41.6667 × 2.4871829 = 103.6326214 MPa. The read says what experience says: an eccentric column carries less than a centric one, and the tax grows as the load climbs.' },
    { kind: 'para', text: 'The formula\u2019s own limit is its most elegant verdict: as P → P_cr, θ → (L/2)√(P_cr/EI) = (L/2)(π/L) = π/2 EXACTLY — sec θ diverges and the predicted stress runs away, which is the secant formula rediscovering Euler\u2019s cliff from the eccentric side. The three-step recipe closes the lesson: CALCULATE λ and λ_c, COMPARE, CHOOSE Euler above the cap or Johnson below it — with the convention named on every read. Figure F6 states the recipe and the carried column\u2019s both-conventions verdict. Rankine\u2019s empirical family (1/P_R = 1/P_c + 1/P_e) is named as the design-code cousin and left unpriced — this chapter\u2019s contract is the honest mechanics, not the code constants.' },
    { kind: 'para', text: 'The formula’s own limit is its most elegant verdict, and the engine pins it exactly. As P → P_cr, θ = (L/2)√(P/EI) → (L/2)·(π/L) = π/2 EXACTLY — and sec(π/2) diverges, so the predicted σ_max runs to infinity: the eccentric column’s amplified response blows up at precisely Euler’s load. The secant formula does not replace the buckling theory; it CONTAINS it — the singularity sits exactly on the bifurcation the last lesson priced, which is as fine a consistency certificate as two formulas can hand each other. Below the singularity the formula gives honest one-reads, and the engine certifies its one read with a second road: an RK4 shooting integration of EI v″ = −P(v + e) walks the deflected shape numerically and lands M_max = 29,743.6582632 N·m, whose stress read matches the closed form’s 103.6326214 MPa to 2e-3 tolerance — two roads, one truth, the book’s standing discipline. The honest use is narrow and should be stated as such: the secant formula is a SANITY read for a known eccentricity at a known load, not a design ladder — it assumes elastic behaviour (reads above yield are void, same as Euler), it prices ONE eccentricity case at a time, and it says nothing about initial crookedness that the e parameter cannot represent. Its role in this chapter is the boundary witness: centric or not, the same elastic cliff ends the story.' },
    { kind: 'para', text: 'The recipe now runs end to end on the carried column, and the verdict strip is the lesson’s summary in three lines. STRONG AXIS: λ_z = 69.2820323 < λ_c = 125.6637061, so Johnson governs and reads 181.0838881 MPa — a load capacity of 181.0838881 × 24,000 = 4,346.0133 kN, below the 6,000 kN crushing cap, an honest intermediate verdict; the Euler read 411.2335153 MPa is void by BOTH conventions and is quoted only as the overclaim it is. WEAK AXIS: λ_y = 115.4700538 < λ_c, so the practical convention again says Johnson, 135.1398135 MPa — capacity 3,243.3553 kN — while the yield-intersect convention alone would bless the Euler read 148.0440660 MPa (capacity 3,553.0575844 kN, the pinned census figure); both are quoted, both labeled, and the design choice between them is a convention decision the lesson refuses to hide. ECCENTRIC CHECK: at P = 1,000 kN with e = 20 mm the secant one-read prices 103.6326214 MPa — fine below the weak-axis capacity, an honest sanity line, and its π/2 singularity certifies that the whole map still ends at Euler’s cliff. Three lines, three tools — the parabola for the intermediate sea, the two conventions honestly quoted where they disagree, the secant read for the imperfection — and the chapter’s remaining work is to earn the same honesty for DEFLECTIONS, which is Castigliano’s stage.' },
    { kind: 'para', text: 'The exam archetypes of this lesson are four, and the recipe answers each with the same three steps. The FIRST asks for a regime call on a given λ — compute λ = Le/r, compare with λ_c, name the formula, quote the read (the carried column’s two axes are the canonical worked pair). The SECOND asks for the transition slendernesses themselves — π√(E/σ_y) = 88.8576588 and π√(2E/σ_y) = 125.6637061, both exact, both to be written with their conventions named. The THIRD asks for a capacity — the chosen formula’s stress times the area, then the 6,000 kN cap check (the exercises run this on both axes and on the Johnson reads). The FOURTH is the secant one-read — e, c, the ec/r² ratio, θ at the given P, the amplified σ_max (the carried 103.6326214 MPa at 1,000 kN with its 1.0 EXACT eccentricity ratio). Every archetype resolves on the map of Figure F3, and the honest examiner’s trick — quoting an Euler read below the wall and asking whether it is legal — dissolves the moment the convention duty is honored: the read is legal BY THE YIELD-INTERSECT WALL and intermediate BY THE PRACTICAL CAP, and the answer quotes both. The lesson ends where the chapter’s last two lessons begin: the deflection engine of Castigliano and the energy family that closes the book.' },
    { kind: 'figure', caption: 'Figure F5 — The secant formula: the eccentric load, the amplified deflection, the 103.6326 MPa read, and the π/2 singularity landing on Euler\u2019s load', svg: somQF5() },
    { kind: 'para', text: 'The beam-column deserves its own name in the lesson’s vocabulary, because it is a third species the book has not priced before. A beam carries bending from transverse loads and the deflection is independent of any axial force the first-order theory admits; a column carries compression and bends only through instability; a BEAM-COLUMN carries both at once, and the compression acts on the bending deflection to amplify it — the moment at any station is the transverse-load moment PLUS P times the total eccentricity there (the applied e plus the deflected v). That second-order term is why the secant formula’s amplification factor exists and why it grows with P: the load feeds its own moment arm, the same feedback the Euler ODE captured, but here it saturates at finite deflection instead of bifurcating, because the eccentricity keeps the column bent from the start. The honest consequence for design: first-order beam theory UNDER-prices every compressed beam, and the error grows with P/EI — negligible for a stiff short member, decisive near the critical load. The carried column’s one-read prices the species honestly: at P = 1,000 kN the amplified peak moment is P·e·sec θ = 1,000 × 0.02 × 1.4871829 = 29.7436583 kN·m — the engine’s RK4 road landing 29,743.6582632 N·m, the same number to tolerance — and the stress 103.6326214 MPa against the centric 41.6667 MPa base stress: the compression more than doubles the peak stress through amplification alone.' },
    { kind: 'figure', caption: 'Figure F6 — The three-step recipe and the carried column\u2019s verdict: calculate, compare, choose — with the length levers 4.3531185 and 7.2551975 m', svg: somQF6() },
    { kind: 'example', title: 'Worked example — C3: the slenderness census of the carried column', steps: [
      'The radii: r_z = √(80.0e6/24,000) = 57.7350269 mm (strong), r_y = √(28.8e6/24,000) = 34.6410162 mm (weak) — the section\u2019s two compactness currencies.',
      'The slendernesses at L = 4 m pinned (Le = L): λ_z = 4,000/57.7350269 = 69.2820323; λ_y = 4,000/34.6410162 = 115.4700538.',
      'The Euler stress reads: σ_cr(λ_z) = π²·200,000/69.2820323² = 411.2335153 MPa; σ_cr(λ_y) = 148.0440660 MPa.',
      'The transition slendernesses: the yield-intersect π√(E/σ_y) = 88.8576588 (Euler stress = yield); the practical cap π√(2E/σ_y) = 125.6637061 (Euler valid above it — the 0.5σ_y experimental convention, honestly labeled).',
      'The regime calls: strong axis 69.2820323 < 88.8576588 — intermediate, Euler\u2019s 411.2335 MPa VOID; weak axis 115.4700538 — above the intersect (Euler legal by that read), below the strict cap (transition by the practical convention): both reads quoted, both labeled.',
      'The Johnson parabola: σ_cr = 250[1 − λ/(2·125.6637061)] gives 181.0838881 MPa at λ_z and 135.1398135 MPa at λ_y; the continuity check lands 125.0 MPa on BOTH formulas at λ_c — no seam.',
      'The crushing cap: σ_y·A = 250 × 24,000 = 6,000 kN EXACT — the ceiling of every regime; the Johnson loads (4,346.0 and 3,243.4 kN) sit honestly below it.',
      'The secant one-read: e = 20 mm gives ec/r² = 1.0 EXACT; at P = 1,000 kN, θ = 0.8333333 rad and σ_max = 103.6326214 MPa; θ(P_cr) = π/2 EXACT — the formula\u2019s own limit is Euler\u2019s cliff.',
    ], answer: 'The slenderness census prices the carried column\u2019s two axes at λ = 69.2820323 (strong, intermediate, Johnson 181.0838881 MPa) and 115.4700538 (weak, transition by the strict cap, Euler 148.0440660 MPa legal by the yield-intersect and Johnson 135.1398135 MPa by the practical convention), caps everything at the 6,000 kN crushing load, and reads the secant formula once at 103.6326214 MPa with its π/2 singularity landing exactly on Euler\u2019s load.' },
    { kind: 'para', text: 'Solve on the carried registers; every regime call names its convention; every design read checks the 6,000 kN cap.' },
    { kind: 'exercises', title: 'Seat 9.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'What does the radius of gyration physically measure about a section?', solution: 'The compactness of the area about an axis: r = √(I/A) is the distance at which the whole area would ride to reproduce its own second moment. A bigger r means the area sits farther from the axis — stiffer against buckling per unit of area — which is why λ = Le/r collapses every column of a material onto one stress curve.' },
        { q: 'Why does the critical stress formula σ_cr = π²E/λ² contain no area and no I?', solution: 'Because dividing Euler\u2019s load P_cr = π²EI/Le² by A cancels I/A into r²: σ_cr = π²E/(Le/r)² = π²E/λ². The section\u2019s geometry survives only through the slenderness — one hyperbola prices every column the material can make, which is what makes the regime census portable.' },
        { q: 'The carried column\u2019s weak axis has r_y = 34.6410162 mm. What slenderness does L = 4 m pinned produce?', solution: 'λ = Le/r = 4,000/34.6410162 = 115.4700538. The same section on its strong axis reads λ = 4,000/57.7350269 = 69.2820323 — two slendernesses for one section, and the design must run the census on BOTH (the column fails on the weaker story).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the yield-intersect slenderness for the carried material (E = 200 GPa, σ_y = 250 MPa).', solution: 'λ_y = π√(E/σ_y) = π√(200,000/250) = π√800 = 88.8576588. At this slenderness the Euler stress equals the yield stress exactly — above it Euler reads legal (below yield), below it the elastic claim crosses the material\u2019s line. The practical convention doubles the wall: λ_c = π√(2E/σ_y) = 125.6637061.' },
        { q: 'Price the weak-axis Euler stress read at λ = 115.4700538 and call its regime honestly.', solution: 'σ_cr = π²·200,000/115.4700538² = 148.0440660 MPa — below yield (148.0441 < 250), so the elastic read is legal by the yield-intersect convention. But λ 115.4700538 < λ_c 125.6637061, so the strict 0.5σ_y convention files it in the transition regime, where Johnson reads 135.1398135 MPa. The honest census quotes BOTH with labels — the two conventions disagree by 12.9 MPa, and the design chooses the conservative one.', figures: [{ caption: 'The σcr–λ map with the exercise\u2019s weak-axis read located at λ = 115.4700538: the Euler point 148.0441 on the hyperbola and the Johnson read 135.1398 on the parabola, both conventions quoted.', svg: somQF7() }] },
        { q: 'What is the crushing load of the carried column and why does no end condition escape it?', solution: 'P = σ_y·A = 250 × 24,000 = 6,000 kN EXACT. Crushing is the material\u2019s own verdict — no elastic theory can push a design past the load at which the area yields. The fixed-pair Euler reads of 9.1 (20,142.0498 and 39,478.4176 kN) sail past it and are void; the Johnson reads (4,346.0 and 3,243.4 kN) sit below it and are legal.' },
      ] },
      { level: 'L3', questions: [
        { q: 'At λ = 69.2820323 (the strong axis), which formula governs and what does it read?', solution: 'Johnson: λ is below both transitions, so σ_cr = 250[1 − 69.2820323/251.3274123] = 181.0838881 MPa. Euler\u2019s 411.2335153 MPa is void — it exceeds yield by 64%. The load read: 181.0838881 × 24,000/1000 = 4,346.0 kN, honestly under the 6,000 kN cap.' },
        { q: 'Verify the Johnson/Euler continuity at λ_c = 125.6637061.', solution: 'Johnson at λ_c: 250[1 − 125.6637061/251.3274123] = 250 × 0.5 = 125.0 MPa. Euler at λ_c: π²·200,000/125.6637061² = 125.0 MPa. Both formulas read exactly half-yield at the cap — the parabola hands off to the hyperbola without a seam, which is the continuity certificate the engine pins (C3f).' },
      ] },
      { level: 'L4', questions: [
        { q: 'How long must the WS2 column be (weak axis, pinned) before Euler speaks freely under the strict convention?', solution: 'The Euler-validity length lever is L = λ_c·r_y = 125.6637061 × 34.6410162 = 4,353.1185 mm = 4.3531185 m. The carried 4 m sits 0.35 m short — one design metre away from the clean Euler regime. The strong axis needs λ_c·r_z = 7.2551975 m: the weak axis reaches slenderness sooner because its radius is smaller.' },
        { q: 'The eccentric read: e = 20 mm, P = 1,000 kN on the weak axis. Price σ_max and check the two roads.', solution: 'ec/r² = 20 × 60/34.6410162² = 1.0 EXACT; θ = (L/2)√(P/EI_y) = 2,000 × √(1,000,000/5.76e12) = 0.8333333 rad; sec θ = 1.4871829; σ_max = (1,000,000/24,000)(1 + 1.4871829) = 41.6667 × 2.4871829 = 103.6326214 MPa. The RK4 shooting road integrates EI v″ = −P(v + e) and lands M_max = 29,743.6582632 N·m — the same σ_max. Two roads, one truth.', figures: [{ caption: 'The eccentric column\u2019s amplified deflection and the maximum-moment section where σ_max is read.', svg: somQF5() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'As P → P_cr, where does the secant formula\u2019s θ go, and what does that mean?', solution: 'θ = (L/2)√(P/EI) → (L/2)√(π²EI/L²/EI) = (L/2)(π/L) = π/2 EXACTLY. sec(π/2) diverges, so the predicted σ_max runs away — the secant formula rediscovers Euler\u2019s cliff from the eccentric side: centric or not, the same elastic load ends the story, and the amplification factor is the tax paid on the way there.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize the lesson: why does the design of the carried column need BOTH conventions quoted, and what is the final honest verdict?', solution: 'The weak axis sits BETWEEN the two transitions (88.8576588 < 115.4700538 < 125.6637061), so the two conventions disagree: Euler\u2019s 148.0440660 MPa is legal by the yield-intersect, while the strict practical cap demands the Johnson read 135.1398135 MPa. A design that quotes only one convention is hiding a 12.9 MPa disagreement. The honest verdict: cap the unbraced weak-axis column at the Johnson load 3,243.4 kN (conservative), quote Euler\u2019s 3,553.0576 kN as the elastic read, and remember the 6,000 kN crushing ceiling stands over everything. Slenderness does not replace the census — it tells you which of the census\u2019s answers to believe.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'The radius of gyration r of a section about an axis measures…', options: [
        'the distance from the axis to the section\u2019s centroid',
        'the distance at which the whole area would ride to reproduce its own second moment I',
        'the section\u2019s depth divided by two',
        'the column\u2019s effective length per unit slenderness',
        'the yield strain of the material',
      ], answer: 1, explain: 'r = √(I/A): compress the whole area to one annulus of radius r and the second moment is preserved — option 1. Option 0 is the centroid, a different distance. Option 2 is c, the extreme-fiber distance, which the secant formula uses but the slenderness does not. Option 3 scrambles λ\u2019s own definition. Option 4 belongs to the material, not the geometry.' },
      { q: 'On the carried WS2 column at L = 4 m pinned, the weak-axis slenderness reads…', options: [
        '57.7350269 — a radius borrowed as a ratio',
        '69.2820323 — the strong axis\u2019s read',
        '88.8576588 — the transition slenderness mistaken for the column\u2019s own',
        '115.4700538 — 4,000/34.6410162 at engine precision',
        '125.6637061 — the practical cap itself',
      ], answer: 3, explain: 'λ = Le/r_y = 4,000/34.6410162 = 115.4700538 — option 3. Option 1 is the strong-axis slenderness (r_z = 57.7350269 mm gives 69.2820323). Options 2 and 4 are the two transition slendernesses of the MATERIAL — real numbers, but properties of E and σ_y, not of this column\u2019s geometry. The design compares the column\u2019s λ against them; it must never confuse the two sides of that comparison.' },
      { q: 'A column with λ = 69.2820323 (E 200 GPa, σ_y 250 MPa) should have its critical stress priced by…', options: [
        'the Euler hyperbola — always the first choice',
        'the Johnson parabola — λ is below both transitions, Euler\u2019s 411.2335 MPa read is void',
        'the crushing load alone — the column cannot buckle',
        'the secant formula — every real column is eccentric',
        'Rankine\u2019s formula — the only design-legal one',
      ], answer: 1, explain: 'λ 69.2820323 sits below the yield-intersect 88.8576588 (and below the practical cap 125.6637061), so the intermediate regime\u2019s Johnson parabola governs: 250[1 − 69.2820323/251.3274123] = 181.0838881 MPa. Euler\u2019s 411.2335153 MPa exceeds yield by 64% — option 0 is exactly the jurisdiction error lesson 9.1 ended on. Option 2 overclaims stockiness (this λ is intermediate, not stocky). Option 3 is the eccentricity tool, not the regime tool. Option 4\u2019s family is named in the chapter but its constants are a design-code story, not this census.' },
      { q: 'The crushing load of the carried column (A = 24,000 mm², σ_y = 250 MPa) is…', options: [
        '3,553.0576 kN — the weak-axis Euler load',
        '4,346.0 kN — the strong-axis Johnson load',
        '6,000 kN EXACT — the ceiling no end condition escapes',
        '9,869.6044 kN — the strong-axis Euler load',
        '20,142.0498 kN — the fixed-pinned Euler read',
      ], answer: 2, explain: 'σ_y·A = 250 × 24,000 = 6,000 kN EXACT — option 2, the material\u2019s own verdict. The other options are real census reads (weak-axis Euler, strong-axis Johnson, strong-axis pinned Euler, fixed-pinned Euler) but all of them are BUCKLING stories; the crushing cap is the floor of every regime and the ceiling of every elastic claim — the fixed-pair Euler reads of 9.1 stand far above it and are void precisely there.' },
      { q: 'As P approaches Euler\u2019s P_cr, the secant formula\u2019s angle θ reaches…', options: [
        'π — the formula completes a full wave',
        'π/2 EXACTLY, and sec θ diverges — the formula\u2019s own limit is Euler\u2019s load',
        '0 — the amplification vanishes at the cliff',
        '1 radian, by definition of the eccentricity term',
        'whatever the eccentricity e chooses — the limit is e-dependent',
      ], answer: 1, explain: 'θ = (L/2)√(P/EI); at P = P_cr = π²EI/L² the square root is π/L, so θ = (L/2)(π/L) = π/2 exactly — and sec(π/2) diverges, running the predicted stress off to infinity. Option 1 is the elegant verdict: the eccentric story and the centric story share the same cliff. Option 0 miscounts the wave. Option 2 inverts the growth. Option 4 is wrong precisely because the e-dependence lives in the ec/r² FACTOR, not in θ\u2019s limit — the singularity is Euler\u2019s, not the eccentricity\u2019s.' },
    ] },
  ],
}

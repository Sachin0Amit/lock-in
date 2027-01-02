import type { Block, Lesson } from '../../../types'

// seat 6.2 (md602), ENG RUN 60 — machine-design ch.6, lesson 'Rolling Bearings: the L10 Arithmetic'.
// Orchestrator direct-write on the banked spec (spec-md602.md) after the swarm wave died
// empty (the degraded-gateway law, thirteenth cycle — the direct-write fallback behind every
// seat, per the RUN 50-59 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M25 (rolling bearings — the L10 arithmetic, all OUR declared numbers):
//   OUR deep-groove shelf 6208/6209/6210/6211 DECLARED: C 29,100/31,900/35,100/43,000 N;
//   C0 17,800/20,700/23,300/28,500 N; bores 40/45/50/55, OD 80/85/90/100, widths 18/19/20/21.
//   THE SPINE: seat 6210-class C = 35,100 N, pure radial P_r = 13,000 N ->
//   L10 = (C/P)^3 = 2.7^3 = 19.683 EXACT million rev; L_h at n 720 = 455.625 EXACT h;
//   days at 8 h/day = 56.953125 EXACT.
//   RELIABILITY LADDER a1 declared 1.00/0.53/0.21 at 90/96/99 percent:
//   L96 = 10.431990, L99 = 4.133430 EXACT million.
//   COMBINED LOAD: X 0.56 / Y 1.4 / V 1 / e 0.42 declared; Fa/(V*Fr) = 3000/8000 = 0.375
//   <= e so the X,Y branch holds -> P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N;
//   C/P = 35,100/8680 = 4.0437788; L10 = 66.124465 million; L_h = 1530.658921 h.
//   ROLLER COMPARE at the same C/P: L10 = 2.7^(10/3) = 27.408118 million;
//   ratio 2.7^(1/3) = 1.392477.
//   DUTY-CYCLE CUBE MEAN: P1 8000 @ 40 percent, P2 5000 @ 35 percent, P3 12000 @ 25 percent:
//   P_m = (6.8055e11)^(1/3) = 8796.029545 N; C/P_m = 3.9904368;
//   L10 = 63.542063 million; L_h = 1470.881089 h; plain time-average 7950 N.
//   STATIC GLANCE: C0 23,300 declared; P0 = max(0.6*8000 + 0.5*3000, 8000) = max(6300, 8000)
//   = 8000 EXACT N; s0 = 23300/8000 = 2.9125 EXACT.
//   Engine truth (never shipped): doubling C/P = 8x life at a = 3; 2 to the 10/3 power = 10.079368.
// The real-book map: Shigley ch.11 'Rolling-Contact Bearings' (11.1-11.12, the LoC ECIP TOC
//   live-confirmed) + Khurmi & Gupta ch.27 'Rolling Contact Bearings' (pp. 996-1020) + the
//   MRCET MD-II rolling lines — section TITLES and method structure only, no book numbers
//   reproduced. The shelf is OURS, declared, never a real catalog citation.
// All numbers ride scripts/pin_check_md6.py (77/77 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdU — palette c852, font f852 (seat 6.2 only)
// ------------------------------------------------------------------
const c852 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f852 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdUSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdUTxt = (x: number, y: number, s: string, size = 13, color = c852.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f852 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdULine = (x1: number, y1: number, x2: number, y2: number, color = c852.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdUCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c852.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdUDot = (x: number, y: number, color = c852.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdUArrow = (x1: number, y1: number, x2: number, y2: number, color = c852.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdULine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdUHalo = (x: number, y: number, s: string, size = 13, color = c852.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f852 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdUPoly = (pts: [number, number][], color = c852.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdURect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c852.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdUPill = (cx: number, cy: number, s: string, size = 11.5, color = c852.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdURect(cx - wHalf, cy - 11, 2 * wHalf, 22, c852.panel, c852.sep, 1.2, 11) + mdUTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

// ------------------------------------------------------------------
// body figures (seat 6.2)
// ------------------------------------------------------------------
function mdUF1(): string {
  const g: string[] = []
  // the two worlds side by side: sliding film vs rolling spot
  g.push(mdURect(24, 30, 276, 220, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUTxt(162, 54, 'sliding (6.1)', 12, c852.teal, 'middle', '700'))
  g.push(mdUCirc(110, 150, 44, c852.white, c852.ink, 2))
  g.push(mdUCirc(110, 150, 56, 'none', c852.teal, 2.2))
  g.push(mdUHalo(110, 154, 'journal', 10.5, c852.ink))
  g.push(mdUHalo(180, 120, 'the film: no fatigue', 10, c852.teal, 'start'))
  g.push(mdUHalo(180, 138, 'needs oil discipline', 10, c852.mid, 'start'))
  g.push(mdUHalo(180, 156, 'at rest: no film', 10, c852.mid, 'start'))
  g.push(mdUHalo(180, 174, 'huge steady load, OK', 10, c852.mid, 'start'))
  g.push(mdURect(300, 30, 276, 220, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUTxt(438, 54, 'rolling (this seat)', 12, c852.rust, 'middle', '700'))
  g.push(mdUCirc(386, 150, 44, c852.white, c852.ink, 2))
  g.push(mdUCirc(386, 150, 56, 'none', c852.rust, 2.2))
  g.push(mdUDot(386, 94, c852.teal, 6))
  g.push(mdUHalo(456, 120, 'the spot: fatigues', 10, c852.rust, 'start'))
  g.push(mdUHalo(456, 138, 'starts from rest, cheap', 10, c852.mid, 'start'))
  g.push(mdUHalo(456, 156, 'sealed and forgettable', 10, c852.mid, 'start'))
  g.push(mdUHalo(456, 174, 'life is SPENT, not kept', 10, c852.mid, 'start'))
  g.push(mdUTxt(300, 278, 'pick the TYPE for the load\u2019s shape, then price the SIZE — never backwards', 10.5, c852.ink))
  return mdUSvg(600, 300, 'The two bearing worlds side by side: the sliding journal on its film versus the rolling ball on its contact spot, with the honest trade lines', g.join(''))
}

function mdUF2(): string {
  const g: string[] = []
  g.push(mdURect(30, 30, 540, 250, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUCirc(230, 155, 92, c852.white, c852.teal, 2.6))
  g.push(mdUCirc(230, 155, 58, 'none', c852.rust, 2.6))
  g.push(mdUCirc(230, 155, 30, c852.panel, c852.sep, 1.4))
  g.push(mdUDot(230, 97, c852.teal, 7))
  g.push(mdUHalo(230, 70, 'the ball rides both races', 11, c852.ink))
  g.push(mdUHalo(230, 148, 'bore 50', 10.5, c852.tealInk))
  g.push(mdUHalo(230, 252, 'OD 90', 10.5, c852.rust))
  g.push(mdURect(266, 92, 44, 10, c852.amber, c852.amber, 1.2, 5))
  g.push(mdUHalo(320, 100, 'the contact SPOT', 10.5, c852.amber, 'start'))
  g.push(mdUHalo(320, 118, 'smaller than a pinhead', 10, c852.amber, 'start'))
  g.push(mdUArrow(230, 290, 230, 330, c852.rust, 2.4))
  g.push(mdUHalo(244, 326, 'the load path, always through a spot', 10.5, c852.rust, 'start'))
  g.push(mdURect(420, 200, 130, 62, c852.white, c852.sep, 1.4, 6))
  g.push(mdUTxt(485, 222, 'inner ring turns', 10.5, c852.ink))
  g.push(mdUTxt(485, 240, 'outer ring rests', 10.5, c852.mid))
  g.push(mdUTxt(300, 366, 'one ball drawn of many; the cage keeps the elements from ever touching each other', 10, c852.mid))
  return mdUSvg(600, 390, 'The rolling bearing cross-section: inner and outer rings with one ball riding both, the tiny Hertzian contact spot marked and the load path through it', g.join(''))
}

function mdUF3(): string {
  const g: string[] = []
  const y0 = 216
  g.push(mdULine(50, y0, 560, y0, c852.sep, 1.6))
  const bars: [string, number, string][] = [
    ['6208', 29100, c852.sep], ['6209', 31900, c852.mid], ['6210', 35100, c852.teal], ['6211', 43000, c852.amber],
  ]
  let x = 110
  const sc = 170.0 / 43000.0
  for (const [name, v, col] of bars) {
    const hh = v * sc
    const ship = name === '6210'
    g.push(mdURect(x - 34, y0 - hh, 68, hh, ship ? c852.teal : c852.panel, ship ? c852.teal : c852.sep, ship ? 2.2 : 1.4))
    g.push(mdUHalo(x, y0 - hh - 10, String(v), 10.5, ship ? c852.tealInk : c852.mid, 'middle', ship ? '700' : '500'))
    g.push(mdUTxt(x, y0 + 18, name, 10.5, c852.mid))
    x += 120
  }
  g.push(mdULine(70, y0 - 13000 * sc, 540, y0 - 13000 * sc, c852.rust, 1.6, '5 4'))
  g.push(mdUHalo(540, y0 - 13000 * sc - 8, 'the spine load 13,000', 10, c852.rust, 'end'))
  g.push(mdUTxt(300, 258, 'the shelf ladder: one bore more, a bigger ball, a bigger C — OUR spine seat is the 6210-class', 10, c852.mid))
  return mdUSvg(600, 282, 'The declared shelf ladder: four deep-groove bearings with dynamic ratings 29100 to 43000 newtons and the 13000 newton spine load line', g.join(''))
}

function mdUF4(): string {
  const g: string[] = []
  const x0 = 78, y0 = 236, w = 450, h = 160
  g.push(mdURect(40, 36, 520, 252, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUArrow(x0, y0, x0, y0 - h - 12, c852.mid, 1.6))
  g.push(mdUArrow(x0, y0, x0 + w + 14, y0, c852.mid, 1.6))
  g.push(mdUHalo(x0 - 14, y0 - h - 16, 'L10, million rev', 10.5, c852.mid, 'start'))
  g.push(mdUHalo(x0 + w + 16, y0 + 6, 'C/P', 10.5, c852.mid, 'end'))
  const logMax = Math.log10(4.5 ** 3)
  const bp: [number, number][] = []
  const rp: [number, number][] = []
  for (let i = 0; i <= 30; i++) {
    const r_ = 1.0 + (i / 30) * 3.5
    const yb = Math.log10(r_ ** 3) / logMax * h
    const yr = Math.log10(r_ ** (10.0 / 3.0)) / logMax * h
    bp.push([x0 + w * (r_ - 1) / 3.5, y0 - yb])
    rp.push([x0 + w * (r_ - 1) / 3.5, y0 - yr])
  }
  g.push(mdUPoly(bp, c852.teal, 2.4))
  g.push(mdUPoly(rp, c852.rust, 2.4, 'none', '6 4'))
  const px = x0 + w * 1.7 / 3.5
  g.push(mdUDot(px, y0 - Math.log10(19.683) / logMax * h, c852.teal, 5))
  g.push(mdUDot(px, y0 - Math.log10(27.408118) / logMax * h, c852.rust, 5))
  g.push(mdUHalo(px + 10, y0 - Math.log10(19.683) / logMax * h + 4, 'ball 19.683', 10.5, c852.tealInk, 'start'))
  g.push(mdUHalo(px + 10, y0 - Math.log10(27.408118) / logMax * h - 4, 'roller 27.408118', 10.5, c852.rust, 'start'))
  g.push(mdUHalo(x0 + w * 0.62, y0 - h - 2, 'the cube', 10.5, c852.teal))
  g.push(mdUHalo(x0 + w * 0.34, y0 - h * 0.55, 'the 10/3 curve, dashed', 10.5, c852.rust))
  g.push(mdUTxt(300, 312, 'at C/P = 2.7 the roller\u2019s line contact walks 1.392477x the ball\u2019s life — the exponent is the geometry', 10, c852.mid))
  return mdUSvg(600, 336, 'The life curves on log-style axes: the ball cube law and the roller 10/3 law against C over P with both points at 2.7 pinned', g.join(''))
}

function mdUF5(): string {
  const g: string[] = []
  const y0 = 216
  g.push(mdULine(50, y0, 560, y0, c852.sep, 1.6))
  const bars: [string, number, string][] = [
    ['L10 (90 percent)', 19.683, c852.teal],
    ['L96 (96 percent)', 10.431990, c852.amber],
    ['L99 (99 percent)', 4.133430, c852.rust],
  ]
  let x = 120
  const sc = 8.0
  for (const [name, v, col] of bars) {
    const hh = v * sc
    g.push(mdURect(x - 34, y0 - hh, 68, hh, col, col, 1.6))
    g.push(mdUHalo(x, y0 - hh - 10, String(v), 11, col, 'middle', '700'))
    g.push(mdUTxt(x, y0 + 18, name, 9.5, c852.mid))
    x += 150
  }
  g.push(mdUTxt(300, 258, 'the a1 ladder 1.00 / 0.53 / 0.21 — six extra points of survival cost half the life', 10, c852.mid))
  return mdUSvg(600, 282, 'The reliability ladder bars: 19.683, 10.431990 and 4.133430 million revolutions at 90, 96 and 99 percent survival', g.join(''))
}

function mdUF6(): string {
  const g: string[] = []
  const x0 = 90, y0 = 200, w = 420, h = 120
  g.push(mdURect(40, 36, 520, 224, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUArrow(x0, y0, x0, y0 - h - 12, c852.mid, 1.6))
  g.push(mdUArrow(x0, y0, x0 + w + 14, y0, c852.mid, 1.6))
  g.push(mdUHalo(x0 - 12, y0 - h - 16, 'thrust share Y*Fa', 10, c852.mid, 'start'))
  g.push(mdUHalo(x0 + w + 16, y0 + 6, 'Fa/(V*Fr)', 10, c852.mid, 'end'))
  g.push(mdULine(x0, y0 - h * 0.55, x0 + w, y0 - h * 0.55, c852.rust, 1.8, '6 4'))
  g.push(mdUHalo(x0 + w - 10, y0 - h * 0.55 - 8, 'e = 0.42', 10.5, c852.rust, 'end'))
  const px = x0 + w * 0.375 / 0.9, py = y0 - h * 0.28
  g.push(mdUDot(px, py, c852.teal, 5.5))
  g.push(mdUHalo(px + 8, py + 4, 'OUR 0.375', 10.5, c852.tealInk, 'start'))
  g.push(mdURect(x0 + 30, y0 + 34, 380, 44, c852.panel, c852.sep, 1.4, 6))
  g.push(mdUTxt(x0 + 220, y0 + 52, 'P_eq = 0.56*8000 + 1.4*3000 = 4480 + 4200 = 8680 EXACT', 10.5, c852.ink))
  g.push(mdUTxt(300, 288, 'left of e the thrust is mild and prices at Y = 1.4 — the fold lands 8680', 10, c852.mid))
  return mdUSvg(600, 312, 'The combined load map: the e gate at 0.42, our operating point at 0.375 in the mild-thrust region and the fold arithmetic strip', g.join(''))
}

function mdUF7(): string {
  const g: string[] = []
  const y0 = 210
  g.push(mdULine(46, y0, 550, y0, c852.sep, 1.6))
  const blocks: [string, number, string][] = [['8000 N', 40, c852.teal], ['5000 N', 35, c852.amber], ['12,000 N', 25, c852.rust]]
  let x = 80
  for (const [name, share, col] of blocks) {
    const bw = share * 4.2
    g.push(mdURect(x, y0 - 64, bw, 64, col, col, 1.4))
    g.push(mdUTxt(x + bw / 2, y0 - 28, name, 10.5, c852.white))
    g.push(mdUTxt(x + bw / 2, y0 - 10, share + ' percent', 10.5, c852.white))
    x += bw + 12
  }
  g.push(mdUHalo(140, 128, 'plain average: 7950 N', 10.5, c852.mid, 'start'))
  g.push(mdUHalo(140, 108, 'cube mean: 8796.029545 N — pulled up by the surge', 10.5, c852.rust, 'start'))
  g.push(mdUTxt(300, 250, 'damage cubes FIRST — the 12,000 N surge owns the honest average', 10.5, c852.ink))
  g.push(mdUTxt(300, 272, 'L10 duty = (35,100/8796.029545)³ = 63.542063 million = 1470.881089 h at 720 rpm', 10, c852.mid))
  return mdUSvg(600, 296, 'The duty cycle bars: three load blocks with time shares, the plain average and the cube mean compared, the surge pulling the honest average up', g.join(''))
}

export const lessonMd602: Lesson = {
  id: 'md-rolling-l10-arithmetic',
  number: '6.2',
  title: 'Rolling Bearings: the L10 Arithmetic',
  concepts: ['rolling contact bearing', 'basic dynamic load rating', 'L10 life', 'equivalent dynamic load', 'radial and thrust factors', 'reliability adjustment', 'variable loading', 'static load rating'],
  prerequisites: ['md-journal-petroff-beyond'],
  sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'A suitcase on marbles' },
    { kind: 'para', text: 'Last lesson priced the sliding world: a shaft floating on a film of oil, its friction paid in heat. This lesson prices the other half of the bearing world — the ROLLING bearings — where the shaft rests not on a fluid but on hardened balls and rollers trapped between two steel rings. Try the picture a five-year-old already owns: a heavy suitcase on a floor is hard to push; put a row of marbles under it and it glides. The marbles are the balls, the suitcase is the shaft, and the whole catalog of the rolling-bearing industry is one honest question about those marbles: HOW FAR CAN YOU PUSH THE SUITCASE BEFORE A MARBLE DENTS?' },
    { kind: 'para', text: 'That question is the L10 game, and this lesson teaches you to play it exactly: what the catalog\u2019s big number (the load rating C) promises, how life is measured (in MILLIONS of revolutions, not years), how a sideways load folds into the price (the equivalent load), how demanding more survivors costs life (the reliability ladder), and how a duty that surges averages honestly (the cube mean). One equation does all of it — but only if you own what each letter is really buying.' },
    { kind: 'callout', tone: 'definition', title: 'The rolling-contact bearing', text: 'A rolling-contact bearing carries a load through hardened rolling elements (balls or rollers) captured between an inner ring (on the shaft) and an outer ring (in the housing); the contact at every element is a tiny elastic spot or line — a Hertzian contact — whose fatigue, not wear, ends the bearing\u2019s life. In five-year-old words: the suitcase rides on marbles, and each marble only complains after you have pushed the suitcase a counted number of millions of hand-widths.' },
    { kind: 'terms', items: [
      { term: 'inner ring / outer ring', def: 'the two steel races the elements roll between — inner rides the shaft, outer rests in the housing' },
      { term: 'cage', def: 'the basket that keeps the elements evenly spaced so they never touch each other' },
      { term: 'Hertzian contact', def: 'the tiny elastic spot or line where an element kisses a race — the pressure there is enormous but the steel is harder' },
      { term: 'fatigue life', def: 'how many revolutions the contact survives before a flake of metal lifts from a race — the END of a rolling bearing, unlike a journal\u2019s wear' },
      { term: 'basic dynamic load rating C', def: 'the catalog\u2019s constant load that 90 percent of identical bearings survive for one million revolutions' },
      { term: 'basic rating life L10', def: 'the revolution count that 90 percent of identical bearings survive at a given load — the 10 names the ten percent that fail earlier' },
    ] },
    { kind: 'heading', text: 'The two worlds, priced side by side' },
    { kind: 'para', text: 'Before the arithmetic, put the two bearing worlds honestly next to each other, because choosing between them is half the design craft. The SLIDING world (6.1) carries load on a whole strip of shaft: no hard contact, no fatigue limit, quiet, cheap, and it does not care how heavy a STEADY load is — but it demands oil discipline, and at rest it has no film at all. The ROLLING world carries load through pinhead spots: friction is tiny (lower even than a good film when starting from rest — no shear block to break), it starts happily, it is sealed and forgettable — but every spot is a fatigue timer, and a rolling bearing\u2019s life is SPENT, never maintained back. The MRCET unit names the honest rolling advantages — low starting friction, both radial and thrust loads carried, momentary overload tolerance — and our own words add the price: the catalog\u2019s big C is a promise with a death clause; it buys revolutions, not immortality.' },
    { kind: 'para', text: 'When does each win? A rolling bearing wins wherever START matters (motors, fans, wheels — anything that stops and starts all day), where upkeep must be near zero, and where the load is moderate. A journal wins where the load is huge and steady, where speed is high enough to keep the film pump running, and where a fatigue timer is unacceptable — no catalog lists an L10 for the oil film, because a well-fed journal does not fatigue at all. Big slow mills and turbines: journals. Everything that starts and stops: rolling. Our chapter register carries both worlds exactly so you can price the choice.' },
    { kind: 'figure', caption: 'The two worlds side by side — the film that never fatigues against the spot that always keeps a timer', svg: mdUF1() },
    { kind: 'figure', caption: 'The rolling anatomy — two races, one ball, the Hertzian spot, and the load path through it', svg: mdUF2() },
    { kind: 'heading', text: 'The catalog shelf, and what C promises' },
    { kind: 'para', text: 'A bearing catalog is a shelf of numbered parts, and reading it honestly is a skill of its own. OUR register declares a shelf of deep-groove ball bearings — the most common type on earth: a single row of balls, carrying mostly radial load, tolerating a side of thrust, sealed against dust. The designation encodes the family and the bore: our 6208/6209/6210/6211 run bores 40/45/50/55 mm with outside diameters 80/85/90/100 and widths 18/19/20/21 — one size more bore, a little more ring, a bigger ball, a bigger rating. Every number on this shelf is DECLARED for our teaching register — the physics is the real physics, the specific ratings are ours — and the honest habit it teaches is always the same: read the shelf, compare ratings at equal families, and never assume the biggest number is the right part.' },
    { kind: 'table', caption: 'OUR declared shelf — the 62-series ladder (deep-groove ball bearings, teaching register)', head: ['designation', 'bore x OD x width (mm)', 'C dynamic (N)', 'C0 static (N)'], rows: [
      ['6208', '40 x 80 x 18', '29,100', '17,800'],
      ['6209', '45 x 85 x 19', '31,900', '20,700'],
      ['6210', '50 x 90 x 20', '35,100', '23,300'],
      ['6211', '55 x 100 x 21', '43,000', '28,500'],
    ] },
    { kind: 'figure', caption: 'The shelf ladder — C rising with bore, the spine load line at 13,000 N crossing below the 6210-class', svg: mdUF3() },
    { kind: 'callout', tone: 'definition', title: 'Basic dynamic load rating C', text: 'The basic dynamic load rating C is the constant radial load at which 90 percent of a large batch of identical bearings survive one million revolutions (at the standard laboratory speed). In five-year-old words: push the suitcase with exactly this force, and nine out of every ten marble sets carries it a million hand-widths before the first marble flakes.' },
    { kind: 'para', text: 'Two words in that definition are load-bearing (so to speak) and deserve their own honesty. DYNAMIC: C prices load while MOVING — a rolling bearing at rest is priced by a different number entirely (the static rating, later in this lesson). And 90 PERCENT: C is not the load the bearing can take — it is the load tied to a specific survival fraction and revolution count. Change either, and the honest price changes; the arithmetic below is exactly that translation, and the exponent in it is the whole story.' },
    { kind: 'heading', text: 'The L10 law: life as a cube' },
    { kind: 'para', text: 'Here is the entire catalog arithmetic in one line: L10 = (C/P) to the power a million revolutions, where P is the actual load on the bearing and a is the life exponent — a = 3 for BALL bearings, a = 10/3 for ROLLER bearings. The 10 in L10 names the survival fraction: ten percent of a batch lives SHORTER than this count, ninety percent longer. The exponent is not a fudge factor; it is the fingerprint of the CONTACT GEOMETRY. A ball touches its race on a tiny spot (point contact); a roller touches on a line (line contact). A line spreads the load over more steel, so the same overload hurts less — and the fatigue mathematics of the two geometries lands exactly on those two exponents. Ball: 3. Roller: 10/3. Every life walk in this lesson rides one of them.' },
    { kind: 'para', text: 'Why a cube changes everything: life scales with the CUBED ratio of rating to load. Halve the load and life does not double — it multiplies EIGHT-fold (2³). Double it and life collapses to an eighth. The engine-verified sanity (never shipped as book numbers): C/P = 2 buys 8x the life at a = 3, and the roller\u2019s 10/3 exponent turns the same doubling into 2 to the 10/3 power = 10.079368 — the line contact\u2019s deeper patience. This cube is why real designers are so anxious about the SURGE: a brief overload does not briefly cost life, it cubes the cost. Remember the cube when the duty-cycle walk arrives at the end of this lesson — it is why the peak load owns the average.' },
    { kind: 'example', title: 'The spine walk — OUR 6210-class seat, priced once honestly', steps: [
      'Sol. OUR seat: a 6210-class deep-groove ball bearing, C = 35,100 N declared; the pure radial duty P_r = 13,000 N declared, steady.',
      'Now, the ratio: C/P = 35,100/13,000 = 2.7 EXACT.',
      'So, the life: L10 = 2.7³ million revolutions = 19.683 EXACT million revolutions.',
      'Now, translate to hours at n = 720 rpm: 19.683 million revolutions at 720*60 = 43,200 revolutions per hour gives L_h = 19,683,000/43,200 = 455.625 EXACT hours.',
      'So, the 8-hour-day view: 19,683,000/(720*60*8) revolutions-per-day pricing = 56.953125 EXACT days of continuous 8-hour service.',
      'Hence the honest reading of the shelf: a 35,100-rated ball carrying 13,000 N runs about 456 hours or 57 working days for the ten percent that die early — the ninety percent run longer, and the walk prices the PROMISE, not the luck.',
      '∴ L10 = 19.683 million revolutions EXACT = 455.625 hours at 720 rpm = 56.953125 eight-hour days.',
    ], answer: 'L10 = 2.7³ = 19.683 million revolutions EXACT — 455.625 h at 720 rpm, 56.953125 eight-hour days.' },
    { kind: 'para', text: 'Read that walk again for its SHAPE, because it is the shape of every selection you will ever do. The catalog gives C. The duty gives P. The ratio gives 2.7, the cube gives 19.683 million, the speed converts to hours, the calendar converts to days. Nothing in the chain is mysterious — but every link is a place where a wrong number hides silently. And notice what the walk does NOT promise: it does not promise 57 days for YOUR bearing. It promises that ten percent of an enormous batch of identical bearings will have flaked by then. The honest phrase is rating life, not expected life — and the next section prices what demanding MORE survivors costs.' },
    { kind: 'para', text: 'Where does the catalog life COME FROM, physically? It is worth one honest paragraph, because it explains why the arithmetic looks the way it does. A rolling contact is a fatigue experiment running at speed: every time an element rolls through the load zone, the steel at its spot is squeezed and released once. Millions of such cycles work-harden the thin surface layer until, in perhaps one element of many, a fatigue crack starts just beneath the skin and grows toward the surface until a tiny flake of metal lifts away — the spall a maintenance teardown finds. The life of the bearing is the life of that fatigue process in its weakest element, and the scatter between identical bearings is enormous — hence the statistical language (L10, survival fractions, a1 ladders) instead of a single promised number. No amount of careful running removes the timer; the design can only size it.' },
    { kind: 'para', text: 'Reading a designation is the last shelf skill, and it is easier than it looks. The leading digits name the TYPE (6 for deep-groove, 3 for tapered roller, N for cylindrical roller); the next digit names the SIZE SERIES (light, medium — a bigger series at the same bore means bigger rings, bigger balls, bigger ratings); the trailing two digits are the bore in millimeters times five (08 on our shelf = 40 mm, 10 = 50 mm, 11 = 55 mm). Suffixes carry the options — seals and shields (2RS, ZZ), internal clearance grades, special cages. The honest habit: decode the designation BEFORE comparing ratings, because two numbers from different families or series are not comparable at all — a 6310 and a 6210 share only the bore.' },
    { kind: 'heading', text: 'The reliability ladder: what demanding more survivors costs' },
    { kind: 'para', text: 'L10 prices the ninety-ten promise. Real machines sometimes demand better odds — a passenger aircraft does not fly on ten-percent-failure parts. The honest adjustment is the reliability factor a1: a multiplier on life for a demanded survival fraction, and it is BRUTAL in the right direction. OUR declared ladder: a1 = 1.00 at 90 percent (by definition), a1 = 0.53 at 96 percent, a1 = 0.21 at 99 percent. Demand six extra points of survival and life drops to HALF the L10 walk; demand ninety-nine survivors in a hundred and the life is a fifth. The physics is honest: the tail of the fatigue distribution falls steeply, so each extra percentile of survivors is bought with a huge chunk of revolutions.' },
    { kind: 'figure', caption: 'The life ladder — L10, L96 and L99 for OUR spine seat: the price of each extra percentile of survivors', svg: mdUF5() },
    { kind: 'para', text: 'Price OUR ladder on the spine seat: L96 = 0.53 * 19.683 = 10.431990 EXACT million revolutions, and L99 = 0.21 * 19.683 = 4.133430 EXACT million. Same bearing, same load — the only thing that changed is the demanded survival fraction, and the life fell by half, then by five-fold. The lesson inside the ladder: reliability is bought with CAPACITY, not with hope. If a design must run at 99 percent survival for a demanded life, the honest fix is not to re-read the table — it is to buy a bigger C (the next chapter seat prices exactly how much bigger). This is also why safety-critical machinery rides conservative duty factors on top of the catalog walk: the tail is expensive.' },
    { kind: 'heading', text: 'The equivalent load: folding sideways into the price' },
    { kind: 'para', text: 'Real shafts rarely load a bearing in one clean direction. A motor\u2019s rotor pulls radially; a helical gear or an impeller adds thrust along the shaft. The catalog\u2019s C was priced on PURE radial load — so the honest move is to FOLD the mixed load into one equivalent radial load P that would cost the same life. The folding rule for a deep-groove ball bearing is P = X·V·Fr + Y·Fa: the radial load Fr weighted by factor X, the thrust Fa weighted by factor Y, and V named for which ring turns (V = 1 when the inner ring rotates — the common case). The factors are catalog-declared constants, and they come with a GATE: below a thrust-to-radial threshold e, the thrust is too small to matter and the X/Y branch prices it anyway; above e, deeper-groove physics takes over with bigger Y. OUR register declares the simple branch: X = 0.56, Y = 1.4, e = 0.42.' },
    { kind: 'figure', caption: 'The combined-load map — the e-gate and the X/Y branch, with OUR point at 0.375 inside the declared region', svg: mdUF6() },
    { kind: 'example', title: 'The combined walk — thrust folded, life re-priced', steps: [
      'Sol. OUR duty on the same 6210-class seat: Fr = 8000 N radial, Fa = 3000 N thrust, inner ring rotating (V = 1).',
      'Now, the gate: Fa/(V*Fr) = 3000/8000 = 0.375, and the declared e = 0.42.',
      'So, 0.375 <= 0.42 — the thrust is mild, the declared branch holds: P_eq = X*V*Fr + Y*Fa = 0.56*1*8000 + 1.4*3000.',
      'Now, the arithmetic: 0.56*8000 = 4480 and 1.4*3000 = 4200, so P_eq = 4480 + 4200 = 8680 EXACT N.',
      'So, the life: C/P = 35,100/8680 = 4.0437788, and L10 = 4.0437788³ = 66.124465 million revolutions.',
      'Now, the hours: L_h = 66,124,465/43,200 = 1530.658921 h at 720 rpm.',
      'Hence folding the thrust cost 220 N of equivalent load but nearly TRIPLED the life versus the pure-radial spine (19.683 -> 66.124465 million) — the lighter the price P, the cube rewards it.',
      '∴ P_eq = 8680 EXACT N; L10 = 66.124465 million revolutions; L_h = 1530.658921 h.',
    ], answer: 'P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N; L10 = 66.124465 million rev; L_h = 1530.658921 h at 720 rpm.' },
    { kind: 'para', text: 'One more honesty inside the fold: the V factor exists because WHICH ring rotates changes the contact rhythm. When the inner ring turns (V = 1, the common case), every point of the stationary outer race passes through the load zone at the ball-passing rate — a gentle, metronomic fatigue schedule. When the OUTER ring turns instead (a wheel hub riding its stationary axle, V = 1.7 declared for our register), the rotating load whips the same race spots at the ball-passing rate too, but with a harsher effective cycle — the factor prices that harshness. The habit it teaches: check which ring actually turns before you reach for the factor, because a gearbox pinion and a idler wheel with identical loads are not priced the same.' },
    { kind: 'para', text: 'That example carries a quiet design wisdom worth naming: the equivalent-load fold means THRUST IS EXPENSIVE IN A BALL BEARING — Y = 1.4 makes every newton of sideways load cost 1.4 newtons of price. Heavy thrust duty belongs to the angular-contact and tapered families (whose geometry is built to share the push), not to the deep-groove generalist. Honest selection is a family match before it is a number match: pick the TYPE for the load\u2019s shape, then pick the SIZE with the L10 walk.' },
    { kind: 'heading', text: 'Rollers: the exponent you buy with geometry' },
    { kind: 'para', text: 'The shelf\u2019s other family trades the ball\u2019s spot for a cylinder\u2019s line. The life law keeps its shape — L10 = (C/P) to the power a — but the exponent rises from 3 to 10/3. Price the difference at OUR spine ratio: at the same C/P = 2.7, the roller walks L10 = 2.7 to the 10/3 power = 27.408118 million revolutions against the ball\u2019s 19.683 — a ratio of 2.7 to the 1/3 power = 1.392477, about forty percent more life for nothing but the contact shape. The engine sanity behind it (never shipped): the doubling that buys a ball 8x buys a roller 10.079368x. The honest trade: rollers are heavier, fussier about alignment (a line contact punishes a tilted roller by overloading its edges), and happiest with pure radial load — the cylinder\u2019s patience is real, and so is its fussiness. Heavy-duty gearboxes ride cylindrical rollers for exactly this exponent.' },
    { kind: 'figure', caption: 'The life curves — the cube for ball, the 10/3 curve for roller, OUR two points pinned at C/P = 2.7', svg: mdUF4() },
    { kind: 'heading', text: 'The duty cycle: the cube mean' },
    { kind: 'para', text: 'Real machines do not carry one steady load; they carry a SCHEDULE. A conveyor idles light most of the day and surges heavy at the crusher feed; a fan runs light at part damper and hard at full. The honest average is NOT the time-average of load — because damage goes as the CUBE of load (at a = 3), the peaks speak loudest. The catalog-honest average is the cube mean: P_m = the cube root of the sum of (time share times load cubed). OUR duty: 8000 N for 40 percent of the time, 5000 N for 35 percent, and a 12,000 N surge for the last 25 percent. Note the honest gap already visible: the plain time-average of the loads is 7950 N — and it will UNDERSHOOT what the duty costs.' },
    { kind: 'example', title: 'The cube-mean walk — the surge owns the average', steps: [
      'Sol. The schedule: P1 = 8000 at t1 = 0.40, P2 = 5000 at t2 = 0.35, P3 = 12,000 at t3 = 0.25.',
      'Now, the cubes: 8000³ = 5.12e11, 5000³ = 1.25e11, 12,000³ = 1.728e12.',
      'So, the time-weighted sum: 0.40*5.12e11 + 0.35*1.25e11 + 0.25*1.728e12 = 2.048e11 + 4.375e10 + 4.32e11 = 6.8055e11 EXACT.',
      'Now, the cube root: P_m = the cube root of 6.8055e11 = 8796.029545 N.',
      'So, the honest reading: the cube mean sits at 8796.029545 — ABOVE the plain time-average of the loads (7950 N) and pulled hard toward the 12,000 surge.',
      'Hence the life: C/P_m = 35,100/8796.029545 = 3.9904368, so L10 = 3.9904368³ = 63.542063 million revolutions, and L_h = 63,542,063/43,200 = 1470.881089 h at 720 rpm.',
      '∴ P_m = 8796.029545 N; L10 = 63.542063 million; L_h = 1470.881089 h.',
    ], answer: 'P_m = the cube root of 6.8055e11 = 8796.029545 N; L10 = 63.542063 million rev; L_h = 1470.881089 h.', figures: [{ caption: 'The duty bars and their honest average: the time-average sits low, the cube mean sits up with the surge', svg: mdUF7() }] },
    { kind: 'figure', caption: 'The duty-cycle bars — the plain average vs the cube mean: the surge owns the damage arithmetic', svg: mdUF7() },
    { kind: 'para', text: 'The family map deserves one more tour, because the deep-groove generalist is only the first of a big catalogue of specialists. The ANGULAR-CONTACT family (single row, raceways ground at an angle) carries thrust on purpose: its contact angle shares the push between races, and a matched pair mounted face-to-face or back-to-back prices heavy combined duty — spindles and pump impellers live here. The TAPERED family (conical rollers, like a cone riding a cone) carries big thrust AND big radial in one seat — wheel hubs and gearbox shafts. The CYLINDICAL family is the radial specialist of the 10/3 exponent. The NEEDLE family packs many slim rollers into a tiny radial envelope for cramped housings. Each family has its own X/Y tables, its own e gates, its own exponent (the rollers all ride 10/3) — the honest selection matches the load shape to the family first, then prices the size, exactly as this seat has walked.' },
    { kind: 'heading', text: 'The static glance: the number for standstill and shock' },
    { kind: 'para', text: 'One more number on the shelf, and it prices the situation the dynamic walk never sees: the bearing AT REST or under shock. A heavy load pressed into a stationary bearing does not fatigue anything — it DENTS the race (brinelling, the machine-shop name): a permanent pit that then lumps every future rotation. The basic static load rating C0 prices that: the load that leaves a tolerable permanent deformation. The static equivalent load folds the same way: P0 = X0·Fr + Y0·Fa — but with its own factors (OUR declared: X0 = 0.6, Y0 = 0.5) — and honest practice takes the LARGER of that fold and the bare radial load: P0 = max(X0·Fr + Y0·Fa, Fr). OUR duty: X0*Fr + Y0*Fa = 0.6*8000 + 0.5*3000 = 4800 + 1500 = 6300, but the bare radial Fr = 8000 is larger, so P0 = 8000 EXACT N. The static safety factor s0 = C0/P0 = 23,300/8000 = 2.9125 EXACT — comfortable cover for a running machine, and the number you check FIRST when a bearing sits under load while stopped, under shock starts, or under slow oscillation.' },
    { kind: 'para', text: 'Close the loop with the whole lesson\u2019s shape. The shelf gives two ratings (C for turning, C0 for standing). The duty gives loads and a schedule. The arithmetic gives five honest numbers: the equivalent load P (8680 EXACT on the combined duty), the rating life L10 (19.683 million on the spine, 66.124465 on the combined, 63.542063 on the duty cycle), the hours at speed (455.625 / 1530.658921 / 1470.881089), the reliability ladders (10.431990 at 96, 4.133430 at 99), and the static cover s0 = 2.9125. Every one of them is the same promise in different clothes: the catalog sells revolutions, the exponent prices overload, and the cube mean makes the surge pay its share. The next lesson turns those numbers into DECISIONS — what to buy, how to hold it, and how to pre-tighten it.' },
    { kind: 'terms', items: [
      { term: 'life exponent a', def: 'the contact geometry\u2019s fingerprint in the catalog law — 3 for ball (point contact), 10/3 for roller (line contact)' },
      { term: 'reliability factor a1', def: 'the life multiplier for a demanded survival fraction — 1.00/0.53/0.21 at 90/96/99 percent, declared' },
      { term: 'equivalent dynamic load P', def: 'the folded radial price P = X·V·Fr + Y·Fa that would cost the same life as the real mixed load' },
      { term: 'cube mean P_m', def: 'the cube root of the sum of (time-share times load-cubed) — the schedule-honest average; the surge owns it' },
      { term: 'static load rating C0', def: 'the standstill price — the load that leaves tolerable denting; priced with s0 = C0/P0' },
      { term: 'brinelling', def: 'the permanent race dent a static or shock overload leaves — the failure the dynamic walk never sees' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 6.2', items: [
      { q: 'What does the 10 in L10 actually name?',
        options: ['ten million revolutions', 'ten stages of wear', 'the ten percent of a batch that fails EARLIER than the stated count', 'a tenfold safety factor built into C', 'the ten hours of test at the factory'],
        answer: 2,
        explain: 'L10 is the basic RATING life: the revolution count that 90 percent of an identical batch survives — so ten percent have flaked by then. It is a survival-fraction promise, not an expected value for your particular bearing; demanding more survivors moves you down the a1 ladder (0.53 at 96 percent, 0.21 at 99).' },
      { q: 'Why is the life exponent 3 for balls but 10/3 for rollers?',
        options: ['because the exponent is the fingerprint of the contact geometry — a point contact (ball) vs a line contact (roller) fatigue differently', 'because rollers are bigger', 'because rollers run slower', 'because balls are harder steel', 'because the cage counts the cycles differently'],
        answer: 0,
        explain: 'A ball kisses its race on a tiny Hertzian spot; a roller touches along a line, spreading the same load over more steel so overload hurts less. The fatigue mathematics of the two contact shapes lands exactly on a = 3 and a = 10/3 — the engine sanity: the doubling that buys a ball 8x life buys a roller 10.079368x.' },
      { q: 'OUR spine seat walks C/P = 2.7. What does doubling the load to 26,000 N do to the ball bearing\u2019s life?',
        options: ['halves it', 'cuts it to a quarter', 'nothing, life depends only on speed', 'doubles it', 'cuts it to an eighth — (2.7/1.35)³, the cube is brutal'],
        answer: 4,
        explain: 'Life goes as (C/P)³, so doubling P divides the ratio by 2 and the life by 2³ = 8. At C/P = 1.35 the walk gives about 2.46 million revolutions instead of 19.683 — the cube is why surges dominate duty-cycle averages and why capacity, not luck, buys reliability.' },
      { q: 'In OUR combined walk the gate test gave Fa/(V*Fr) = 0.375 against e = 0.42. What did that gate decide, and what did the fold land?',
        options: ['the mild-thrust branch holds, and the fold lands P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N', 'the thrust dominates — P_eq = 3000 N', 'the bearing must be replaced by a journal', 'the load must be doubled for safety', 'the V factor flips to 2'],
        answer: 0,
        explain: '0.375 <= 0.42 keeps the declared X/Y branch (X = 0.56, Y = 1.4, V = 1): the radial share 4480 plus the thrust share 4200 folds to P_eq = 8680 EXACT N. Above e the deeper-groove physics would take over with a bigger Y — the gate picks which physics prices the fold.' },
      { q: 'Why does the cube mean P_m = 8796.029545 sit ABOVE the plain time-average of the duty loads (7950 N)?',
        options: ['because the time-average forgets the speed', 'because the loads were declared too high', 'because oil viscosity rises with load', 'because damage goes as the CUBE of load — the 12,000 N surge speaks loudest in the average', 'because 40 percent of time was counted twice'],
        answer: 3,
        explain: 'The schedule weights damage, not load: 0.4*8000³ + 0.35*5000³ + 0.25*12000³ = 6.8055e11, and its cube root is 8796.029545 — above the plain average of 7950 because the surge\u2019s cube (1.728e12) dominates the sum. Averaging loads before cubing would under-price the duty; the catalog law cubes FIRST.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 6.2', sets: [
      { level: 'L1', questions: [
        { q: 'In one honest line each: what does the DYNAMIC rating price, and what does the STATIC rating price?',
          solution: [
            'Sol. The shelf carries two numbers, C and C0, and they price different worlds.',
            'Now, C (dynamic): the load tied to FATIGUE life while the bearing TURNS — priced at the 90-survive-one-million promise.',
            'So, C0 (static): the load tied to PERMANENT DENTING at standstill or shock — brinelling, the failure fatigue never sees.',
            'Hence a running design checks C against the turning duty and C0 against rest, shock and slow oscillation.',
            '∴ C prices turning fatigue; C0 prices standing dents.',
          ], answer: 'C prices fatigue while turning; C0 prices permanent denting at rest or under shock.' },
        { q: 'Why does a rolling bearing start more easily than a journal bearing of the same size?',
          solution: [
            'Sol. Compare what each world must build before it runs cheap.',
            'Now, the journal at rest has NO film — every start drags through boundary contact until speed pumps the wedge.',
            'So, the rolling bearing\u2019s marbles roll from the first millimeter — rolling resistance only, no shear block to break.',
            'Hence the honest advantage line: low STARTING friction is the rolling world\u2019s signature, while the journal\u2019s best friction arrives only at speed.',
            '∴ Rolling starts cheap; sliding starts expensive and gets cheap as the film builds.',
          ], answer: 'the journal\u2019s film does not exist at rest; the balls roll from the first turn — low starting friction is the rolling signature.' },
        { q: 'Why is OUR shelf table DECLARED for this register rather than copied from a real catalog?',
          solution: [
            'Sol. The teaching register separates physics from citation.',
            'Now, the LAW (L10 = (C/P) to the power a, with its exponents, the X/Y fold, the a1 ladder) is real, standard, and examinable.',
            'So, the specific ratings on the shelf are OURS — declared magnitudes that exercise the law honestly without citing any manufacturer\u2019s table as authority.',
            'Hence the habit it teaches is the professional one: read the actual shelf you are buying from, at the same family, and price with ITS numbers.',
            '∴ The law is universal and the shelf is declared — physics from citation, honestly separated.',
          ], answer: 'the law is standard and ours to use; the ratings are declared teaching numbers — the habit is to price from the shelf you actually buy.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price L10 for OUR spine seat: C = 35,100 N, pure radial P_r = 13,000 N, ball.',
          solution: [
            'Sol. The ratio first: C/P = 35,100/13,000.',
            'Now, C/P = 2.7 EXACT.',
            'So, L10 = 2.7³ million revolutions = 19.683 EXACT million.',
            'Hence the cube does the talking: 2.7 squared is 7.29, times 2.7 is 19.683.',
            '∴ L10 = 19.683 million revolutions EXACT.',
          ], answer: 'L10 = 2.7³ = 19.683 million revolutions EXACT.' },
        { q: 'Convert that life to hours at n = 720 rpm.',
          solution: [
            'Sol. Revolutions per hour: 720*60 = 43,200.',
            'Now, L_h = L10*1e6/(60*n) = 19,683,000/43,200.',
            'So, L_h = 455.625 EXACT hours.',
            'Hence the eight-hour-day view: 19,683,000/(720*60*8) = 56.953125 EXACT days.',
            '∴ L_h = 455.625 h = 56.953125 eight-hour days.',
          ], answer: 'L_h = 19,683,000/43,200 = 455.625 hours EXACT; 56.953125 eight-hour days.' },
        { q: 'Price the static equivalent load P0 for Fr = 8000, Fa = 3000 with X0 = 0.6, Y0 = 0.5 declared.',
          solution: [
            'Sol. The fold: X0*Fr + Y0*Fa = 0.6*8000 + 0.5*3000.',
            'Now, 0.6*8000 = 4800 and 0.5*3000 = 1500, so the fold lands 6300 N.',
            'So, honest practice takes the larger of the fold and the bare radial: max(6300, 8000).',
            'Hence P0 = 8000 EXACT N — the radial load alone prices the dent here.',
            '∴ P0 = 8000 EXACT N.',
          ], answer: 'P0 = max(6300, 8000) = 8000 EXACT N.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price L96 and L99 on the spine seat with the declared a1 ladder.',
          solution: [
            'Sol. The declared ladder: a1 = 1.00 / 0.53 / 0.21 at 90 / 96 / 99 percent.',
            'Now, L96 = 0.53*19.683 = 10.431990 EXACT million revolutions.',
            'So, L99 = 0.21*19.683 = 4.133430 EXACT million revolutions.',
            'Hence the shape of the ladder: six extra points of survival halve the life; three more cut it to a fifth — the fatigue tail is steep.',
            '∴ L96 = 10.431990 million, L99 = 4.133430 million EXACT.',
          ], answer: 'L96 = 0.53*19.683 = 10.431990 million; L99 = 0.21*19.683 = 4.133430 million EXACT.', figures: [{ caption: 'The life ladder for the spine seat: 19.683 / 10.431990 / 4.133430 million revolutions as survival demands rise', svg: mdUS1() }] },
        { q: 'A duty must run at 96 percent survival for 30 million revolutions. What capacity must the seat carry, in L10-equivalent terms?',
          solution: [
            'Sol. The demanded life rides the ladder: L96 = a1*L10 with a1 = 0.53.',
            'Now, the L10-equivalent must be 30/0.53 = 56.603774 million revolutions.',
            'So, (C/P)³ = 56.603774, so C/P = the cube root of 56.603774 = 3.840459.',
            'Hence at P = 13,000 N the required C = 3.840459*13,000 = 49,925.967 N — the shelf must step UP past our 6211 (43,000 is not enough; the honesty is the walk, not the hope).',
            '∴ C_req = (30/0.53) to the 1/3 power, times 13,000 = 49,925.967 N — reliability bought with capacity.',
          ], answer: 'C must reach (30/0.53) to the 1/3 power, times 13,000 = 49,925.967 N — a step up the shelf.' },
        { q: 'Price the static safety factor s0 for OUR combined duty on the 6210-class seat.',
          solution: [
            'Sol. s0 = C0/P0 with C0 = 23,300 declared and P0 = 8000 EXACT from the static fold.',
            'Now, s0 = 23,300/8000 = 2.9125 EXACT.',
            'So, the cover is comfortable: a dented race needs a load near C0, and the duty sits at a third of it.',
            'Hence the sheet line: static glance PASS — the shock and standstill cases are covered with margin.',
            '∴ s0 = 2.9125 EXACT.',
          ], answer: 's0 = 23,300/8000 = 2.9125 EXACT — comfortable static cover.', figures: [{ caption: 'The e-gate map with OUR point at 0.375 and the fold strip 4480 + 4200 = 8680 EXACT', svg: mdUS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Run the e-gate and price P_eq for Fr = 8000, Fa = 3000 on the declared branch.',
          solution: [
            'Sol. The gate: Fa/(V*Fr) against e = 0.42, with V = 1.',
            'Now, Fa/(V*Fr) = 3000/8000 = 0.375 <= 0.42 — the mild-thrust branch holds.',
            'So, P_eq = X*V*Fr + Y*Fa = 0.56*1*8000 + 1.4*3000.',
            'Now, 0.56*8000 = 4480; 1.4*3000 = 4200.',
            'Hence P_eq = 4480 + 4200 = 8680 EXACT N.',
            '∴ P_eq = 8680 EXACT N.',
          ], answer: '0.375 <= 0.42, so P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N.' },
        { q: 'Price the combined-duty life and hours on the 6210-class seat.',
          solution: [
            'Sol. C/P = 35,100/8680 = 4.0437788.',
            'Now, L10 = 4.0437788³ = 66.124465 million revolutions.',
            'So, L_h = 66,124,465/43,200 = 1530.658921 h at 720 rpm.',
            'Hence the fold\u2019s quiet gift: 8680 N prices far lighter than 13,000 N, and the cube rewards it — nearly triple the spine life.',
            '∴ L10 = 66.124465 million; L_h = 1530.658921 h.',
          ], answer: 'L10 = 4.0437788³ = 66.124465 million rev; L_h = 1530.658921 h at 720 rpm.' },
        { q: 'Price the roller life at the same C/P = 2.7 and the honest ratio to the ball\u2019s.',
          solution: [
            'Sol. The roller exponent: a = 10/3.',
            'Now, L10_roller = 2.7 to the 10/3 power = 27.408118 million revolutions.',
            'So, the ratio to the ball: 27.408118/19.683 = 1.392477 = 2.7 to the 1/3 power.',
            'Hence about forty percent more life for nothing but the contact shape — the cylinder\u2019s line buys patience at the same C/P.',
            '∴ L10_roller = 27.408118 million; ratio 1.392477.',
          ], answer: '2.7 to the 10/3 power = 27.408118 million — 1.392477x the ball\u2019s life at the same C/P.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the cube mean of OUR duty schedule and say why it sits above the plain average.',
          solution: [
            'Sol. The schedule: 8000 at 0.40, 5000 at 0.35, 12,000 at 0.25.',
            'Now, the cubes: 5.12e11 + 1.25e11 + 1.728e12, time-weighted: 2.048e11 + 4.375e10 + 4.32e11.',
            'So, the weighted sum = 6.8055e11 EXACT, and P_m = the cube root of 6.8055e11 = 8796.029545 N.',
            'Hence the plain time-average is 7950 N, but damage cubes FIRST — the 12,000 surge\u2019s cube dominates the sum and pulls the honest average up.',
            '∴ P_m = 8796.029545 N — above 7950 because the surge owns the cube mean.',
          ], answer: 'P_m = the cube root of 6.8055e11 = 8796.029545 N, above the 7950 N time-average — the surge\u2019s cube dominates.' },
        { q: 'Price the duty-cycle life and hours on the 6210-class seat.',
          solution: [
            'Sol. C/P_m = 35,100/8796.029545 = 3.9904368.',
            'Now, L10 = 3.9904368³ = 63.542063 million revolutions.',
            'So, L_h = 63,542,063/43,200 = 1470.881089 h at 720 rpm.',
            'Hence the honest duty verdict: between the spine walk (455.625 h) and the combined fold (1530.658921 h), priced by the surge\u2019s honest share.',
            '∴ L10 = 63.542063 million; L_h = 1470.881089 h.',
          ], answer: 'L10 = 63.542063 million rev; L_h = 1470.881089 h at 720 rpm.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Walk the whole 6.2 discipline on the combined duty: e-gate, P_eq, L10, hours, reliability, static — and give the sheet verdict.',
          solution: [
            'Sol. The seat: 6210-class, C = 35,100, C0 = 23,300; the duty Fr = 8000, Fa = 3000, inner ring rotating.',
            'Now, the gate: 3000/8000 = 0.375 <= 0.42 — the declared branch prices the fold.',
            'So, P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N; C/P = 4.0437788.',
            'Now, L10 = 66.124465 million revolutions = 1530.658921 h at 720 rpm.',
            'So, the ladder: L96 = 0.53*66.124465 = 35.045966 million; L99 = 0.21*66.124465 = 13.886138 million.',
            'Now, the static glance: P0 = max(6300, 8000) = 8000; s0 = 23,300/8000 = 2.9125 EXACT.',
            'Hence the sheet verdict: 1530 hours at 90 percent survival, about 660 equivalent hours at 96, static cover 2.9125 — a healthy generalist seat for a mixed radial-thrust duty.',
            '∴ P_eq 8680 EXACT; L10 66.124465 million (1530.658921 h); L96 35.045966; L99 13.886138; s0 2.9125 EXACT.',
          ], answer: 'P_eq = 8680 EXACT; L10 = 66.124465 million (1530.658921 h); L96 = 35.045966 million; L99 = 13.886138 million; s0 = 2.9125 EXACT.',
           figures: [{ caption: 'The synthesis strip: gate, fold, ratio, cube, ladder and static cover on one honest map', svg: mdUS2() }] },
      ] },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdUS1(): string {
  const g: string[] = []
  const y0 = 196
  g.push(mdURect(40, 36, 520, 216, c852.cream, c852.sep, 1.5, 8))
  g.push(mdULine(60, y0, 540, y0, c852.sep, 1.5))
  const bars: [string, number, string][] = [
    ['19.683', 19.683, c852.teal], ['10.431990', 10.431990, c852.amber], ['4.133430', 4.133430, c852.rust],
  ]
  let x = 120
  const sc = 6.0
  for (const [label, v, col] of bars) {
    const hh = v * sc
    g.push(mdURect(x - 30, y0 - hh, 60, hh, col, col, 1.6))
    g.push(mdUHalo(x, y0 - hh - 9, label, 10.5, col, 'middle', '700'))
    x += 140
  }
  g.push(mdUTxt(120, y0 + 18, 'L10', 10.5, c852.teal))
  g.push(mdUTxt(260, y0 + 18, 'L96', 10.5, c852.amber))
  g.push(mdUTxt(400, y0 + 18, 'L99', 10.5, c852.rust))
  g.push(mdUTxt(300, 240, 'the ladder in one picture: a1 1.00 / 0.53 / 0.21 multiplies the same spine walk', 10, c852.mid))
  return mdUSvg(600, 264, 'Solution figure: the life ladder bars for the spine seat at the three survival demands', g.join(''))
}

function mdUS2(): string {
  const g: string[] = []
  g.push(mdURect(40, 36, 520, 216, c852.cream, c852.sep, 1.5, 8))
  g.push(mdURect(70, 62, 200, 40, c852.panel, c852.sep, 1.6, 6))
  g.push(mdUTxt(170, 80, 'gate: 3000/8000 = 0.375', 10.5, c852.ink))
  g.push(mdUTxt(170, 96, 'vs e = 0.42: branch holds', 10, c852.mid))
  g.push(mdUArrow(280, 82, 330, 82, c852.ink, 2))
  g.push(mdURect(336, 62, 200, 40, c852.teal, c852.teal, 1.6, 6))
  g.push(mdUTxt(436, 80, 'P_eq = 4480 + 4200', 10.5, c852.white))
  g.push(mdUTxt(436, 96, '= 8680 EXACT', 11, c852.white, 'middle', '700'))
  g.push(mdUArrow(436, 108, 436, 140, c852.rust, 2))
  g.push(mdUHalo(436, 158, 'C/P = 4.0437788 -> L10 = 66.124465 million', 10.5, c852.rust))
  g.push(mdUHalo(436, 178, 'L_h = 1530.658921 h at 720 rpm', 10.5, c852.rust))
  g.push(mdUTxt(300, 236, 'gate, fold, ratio, cube, hours — the combined walk on one strip', 10, c852.mid))
  return mdUSvg(600, 260, 'Solution figure: the combined-load walk strip from the e gate to the equivalent load to the life and hours', g.join(''))
}

export default lessonMd602

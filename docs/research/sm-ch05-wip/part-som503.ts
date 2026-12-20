import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som503 — seat 5.3 'Singularity Functions for Beam Bookkeeping'
 * (ENG RUN 27 CONTINUATION, 2026-12-20, the 07:35 IST fire, orchestrator-writes
 * per the amendment-5 ladder — RUN 27's wave AND fast-tier solo relaunch both
 * died empty for this seat, the 32nd-34th record, the degraded-gateway law; the
 * pointer named orchestrator-writes the expected path). Every number rides
 * pin_check_sm5.py 116 GREEN at engine truth exactly (the bracket evaluation
 * rule: <x−2>⁰ reads 0 at 1.5, 1 at 2 and 1 at 2.5 — evaluate AT a as 1;
 * <x−4>¹ reads 2 at x 6, <x−4>² reads 9 at x 7; the degree ladder q⁻¹ →
 * V⁰ → M¹; WS6 = WS3 in brackets: V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ and
 * M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² (true superscripts in comments and
 * prose alike) brute-forced EQUAL to the piecewise
 * road on a 33-point lattice, max |diff| 0.000, M(8) = 0 and V(8-) = -11.5 =
 * -R_B closures; WS1 V(4) -6 / M(5) 6 / M(3) 18 / M(6) 0; WS2 V(2) 4 / M(3) 18
 * / M(6) 0; WS4 V(7) 2 / M(3) 10 / M(6) -4 / M(7) -1 / M(8) 0; WS5 M(3) 6 /
 * M(5) 0 with the jump 15; E5 WS6 M(5) = 21; E10 WS6 M(7) = 10 = 73.5 - 50 -
 * 13.5). Helper family somQ (stems somQ, c503, f503 — disjoint from
 * somA..somN + somO/somP), palette c503 value-identical to the DLD slate.
 * SVG-text angle brackets are escaped &lt; &gt; (the figure svg is injected as
 * HTML); prose renders through React text nodes where the raw brackets are
 * safe. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and
 * exercise below is OUR OWN. Reference ground: Beer & Johnston 7e ch.5
 * (Analysis and Design of Beams for Bending) + Gere & Goodno 9e ch.4 (the
 * singularity-function bookkeeping arc) + MIT 2.001 LEC 5-6 (SOURCE_LOG
 * eng-sm-ch05-ground, six legs, two real books). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c503 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f503 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somQTxt = (x: number, y: number, s: string, size = 13, color = c503.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somQLine = (x1: number, y1: number, x2: number, y2: number, color = c503.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somQCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQDot = (x: number, y: number, color = c503.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somQPoly = (pts: [number, number][], color = c503.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQArrow = (x1: number, y1: number, x2: number, y2: number, color = c503.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somQLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the bracket evaluation census. */
const somQF1 = (): string => {
  const p: string[] = []
  p.push(somQTxt(320, 22, 'The bracket evaluation census: closed before a, open from a onward', 13.5, c503.ink, 'middle', '700'))
  p.push(somQTxt(24, 66, '&lt;x−2&gt;⁰', 11.5, c503.ink, 'start', '700'))
  p.push(somQLine(70, 78, 194, 78, c503.sep, 4))
  p.push(somQLine(194, 78, 566, 78, c503.teal, 4))
  p.push(somQDot(194, 78, c503.amber, 6))
  p.push(somQTxt(120, 62, 'closed: 0', 10.5, c503.mid, 'middle', '700'))
  p.push(somQTxt(420, 62, 'open: 1', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(194, 100, 'a = 2 — read 1 AT a', 10.5, c503.amber, 'middle', '700'))
  p.push(somQTxt(24, 146, '&lt;x−4&gt;¹ · &lt;x−4&gt;²', 11.5, c503.ink, 'start', '700'))
  p.push(somQLine(70, 158, 318, 158, c503.sep, 4))
  p.push(somQLine(318, 158, 566, 158, c503.teal, 4))
  p.push(somQDot(318, 158, c503.amber, 6))
  p.push(somQTxt(170, 142, 'closed: 0', 10.5, c503.mid, 'middle', '700'))
  p.push(somQTxt(318, 140, 'a = 4', 10.5, c503.amber, 'middle', '700'))
  p.push(somQTxt(450, 176, 'open: &lt;x−4&gt;¹ reads 2 at x 6 · &lt;x−4&gt;² reads 9 at x 7', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(320, 200, 'evaluate AT a as 1 — the switch’s exact placement is the rule’s whole content', 11.5, c503.mid))
  return somQSvg(640, 210, 'Bracket evaluation census: closed zero before the station, open from the station onward', p.join(''))
}

/* F2 — the degree ladder. */
const somQF2 = (): string => {
  const p: string[] = []
  p.push(somQTxt(320, 22, 'The degree ladder: each integration raises the degree by one', 13.5, c503.ink, 'middle', '700'))
  const row = (y: number, letter: string, ring: string, name: string, example: string): void => {
    p.push(somQCirc(48, y, 13, c503.panel, ring, 2.4))
    p.push(somQTxt(48, y + 4.5, letter, 12.5, c503.ink, 'middle', '700'))
    p.push(somQTxt(75, y + 4.5, name, 12, c503.ink, 'start', '700'))
    p.push(somQTxt(620, y + 4.5, example, 10.5, c503.mid, 'end'))
  }
  row(62, 'q', c503.red, 'the load line (degree −1)', '10.5&lt;x&gt;⁻¹ − 10&lt;x−2&gt;⁻¹ − 3&lt;x−4&gt;⁰')
  row(122, 'V', c503.amber, 'the shear line (degree 0)', '10.5&lt;x&gt;⁰ − 10&lt;x−2&gt;⁰ − 3&lt;x−4&gt;¹')
  row(182, 'M', c503.teal, 'the moment line (degree 1)', '10.5&lt;x&gt;¹ − 10&lt;x−2&gt;¹ − 1.5&lt;x−4&gt;²')
  p.push(somQArrow(320, 78, 320, 104, c503.teal, 2))
  p.push(somQTxt(338, 96, '+1', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQArrow(320, 138, 320, 164, c503.teal, 2))
  p.push(somQTxt(338, 156, '+1', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQTxt(320, 212, 'the integration constants fold into the reaction terms — the ladder never needs them separately', 11, c503.mid))
  return somQSvg(640, 225, 'Degree ladder from load line to shear line to moment line with WS6 examples', p.join(''))
}

/* F3 — WS6's one-line V and M vs the piecewise three-stretch. */
const somQF3 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 70 + x * 62
  const yV = (v: number): number => 73 - 2.25 * v
  const yM = (m: number): number => 200 - 2.609 * m
  p.push(somQTxt(320, 22, 'WS6: WS3 in brackets — the same picture the piecewise road drew', 13.5, c503.ink, 'middle', '700'))
  somQLine(X(0), 73, X(8), 73, c503.sep, 1.2, '4 3')
  p.push(somQTxt(52, 77, 'V (kN)', 11, c503.mid, 'end'))
  p.push(somQPoly([[X(0), yV(10.5)], [X(2), yV(10.5)], [X(2), yV(0.5)], [X(4), yV(0.5)], [X(8), yV(-11.5)]], c503.green, 2.6))
  p.push(somQTxt(132, 44, 'V = 10.5', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(256, 66, '0.5', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQDot(X(4.1666667), 73, c503.amber, 4.5))
  p.push(somQTxt(328, 122, 'zero at x 4.1666667', 10, c503.amber, 'middle', '700'))
  p.push(somQTxt(566, 112, '−11.5 = −R_B', 10, c503.red, 'end', '700'))
  p.push(somQTxt(132, 110, 'jump −10 at x 2', 10, c503.mid))
  somQLine(X(0), 200, X(8), 200, c503.sep, 1.2, '4 3')
  p.push(somQTxt(52, 160, 'M (kN·m)', 11, c503.mid, 'end'))
  p.push(somQPoly([[X(0), yM(0)], [X(2), yM(21)], [X(4), yM(22)], [X(4.1666667), yM(22.0416667)], [X(4.5), yM(21.875)], [X(5), yM(21)], [X(5.5), yM(19.375)], [X(6), yM(17)], [X(6.5), yM(13.875)], [X(7), yM(10)], [X(7.5), yM(5.375)], [X(8), yM(0)]], c503.teal, 2.4))
  p.push(somQTxt(194, 139, '21', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(306, 136, '22', 10.5, c503.tealInk, 'end', '700'))
  p.push(somQTxt(336, 136, '22.0416667', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQTxt(566, 176, 'M(8) = 0', 10, c503.tealInk, 'end', '700'))
  p.push(somQTxt(320, 240, 'one bracket line each: V = 10.5&lt;x&gt;⁰ − 10&lt;x−2&gt;⁰ − 3&lt;x−4&gt;¹ · M = 10.5&lt;x&gt;¹ − 10&lt;x−2&gt;¹ − 1.5&lt;x−4&gt;²', 11, c503.mid))
  return somQSvg(640, 250, 'WS6 bracket lines draw the same shear and moment pictures as the piecewise road', p.join(''))
}

/* F4 — the WS4 bracket beam map. */
const somQF4 = (): string => {
  const p: string[] = []
  const X = (x: number): number => 70 + x * 62
  p.push(somQTxt(320, 22, 'WS4 in brackets: the whole beam in two lines', 13.5, c503.ink, 'middle', '700'))
  p.push(somQRect(X(0), 64, X(8) - X(0), 12, c503.panel, c503.ink, 1.6))
  p.push(somQPoly([[X(0), 76], [X(0) - 9, 92], [X(0) + 9, 92]], c503.ink, 2, c503.panel))
  p.push(somQLine(X(0) - 13, 92, X(0) + 13, 92, c503.ink, 2))
  p.push(somQCirc(X(6) - 7, 84, 6, c503.white, c503.ink, 1.8))
  p.push(somQCirc(X(6) + 7, 84, 6, c503.white, c503.ink, 1.8))
  p.push(somQLine(X(6) - 14, 92, X(6) + 14, 92, c503.ink, 2))
  p.push(somQArrow(X(3), 36, X(3), 60, c503.red, 2.4))
  p.push(somQTxt(X(3) - 8, 52, 'P = 8 kN', 11, c503.red, 'end', '700'))
  p.push(somQRect(X(6), 44, X(8) - X(6), 10, c503.panel, c503.red, 1.5))
  p.push(somQTxt(X(7), 38, 'w = 2 kN/m', 10.5, c503.red, 'middle', '700'))
  p.push(somQTxt(X(0), 106, 'A', 11, c503.ink, 'middle', '700'))
  p.push(somQTxt(X(6), 106, 'B', 11, c503.ink, 'middle', '700'))
  p.push(somQTxt(X(8), 106, 'C (free)', 11, c503.ink, 'middle', '700'))
  somQLine(X(0), 78, X(0), 112, c503.sep, 1, '3 2')
  somQLine(X(3), 78, X(3), 112, c503.sep, 1, '3 2')
  somQLine(470, 78, 470, 112, c503.sep, 1, '3 2')
  p.push(somQTxt(70, 128, '+3.3333333&lt;x&gt;⁰', 10.5, c503.tealInk, 'start', '700'))
  p.push(somQTxt(256, 128, '−8&lt;x−3&gt;⁰', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(470, 128, '+8.6666667&lt;x−6&gt;⁰ − 2&lt;x−6&gt;¹', 10.5, c503.tealInk, 'middle', '700'))
  p.push(somQTxt(320, 162, 'M ladder: M(3) = 10 · M(6) = −4 · M(7) = −1 · M(8) = 0', 11.5, c503.ink, 'middle', '700'))
  p.push(somQTxt(320, 190, 'V(7) = 3.3333333 − 8 + 8.6666667 − 2·1 = 2 kN — four terms, one read', 11, c503.mid))
  p.push(somQTxt(320, 214, 'M crosses zero at x 5.1428571 — the bracket line finds it too (set the line to zero and solve)', 11, c503.mid))
  return somQSvg(640, 235, 'WS4 overhang beam mapped into bracket terms at stations 0, 3 and 6', p.join(''))
}

/* F5 — the closure bookkeeping table. */
const somQF5 = (): string => {
  const p: string[] = []
  const cols = [24, 84, 340, 530, 616]
  const rows = [
    ['WS1', '6&lt;x&gt;¹ − 12&lt;x−3&gt;¹', '6·6 − 12·3 = 36 − 36', '0'],
    ['WS2', '12&lt;x&gt;¹ − 2&lt;x&gt;²', '12·6 − 2·36 = 72 − 72', '0'],
    ['WS3', '10.5&lt;x&gt;¹ − 10&lt;x−2&gt;¹ − 1.5&lt;x−4&gt;²', '10.5·8 − 10·6 − 1.5·16 = 84 − 60 − 24', '0'],
    ['WS4', '3.3333333&lt;x&gt;¹ − 8&lt;x−3&gt;¹ + 8.6666667&lt;x−6&gt;¹ − &lt;x−6&gt;²', '26.6666664 − 40 + 17.3333334 − 4', '0'],
    ['WS5', '−3&lt;x&gt;¹ + 15&lt;x−2&gt;⁰', '−3·5 + 15·1 = −15 + 15', '0'],
  ]
  p.push(somQTxt(320, 22, 'The closure bookkeeping: every witness lands its demanded value, free', 13.5, c503.ink, 'middle', '700'))
  p.push(somQRect(24, 40, 592, 24, c503.panel, '', 0))
  const heads = ['witness', 'the one-line M', 'the far-end read', 'demanded']
  const cxs = [54, 212, 435, 573]
  heads.forEach((h, i) => p.push(somQTxt(cxs[i], 56, h, 10.5, c503.ink, 'middle', '700')))
  rows.forEach((r, ri) => {
    const top = 64 + ri * 26
    if (ri % 2 === 1) p.push(somQRect(24, top, 592, 26, '#ffffff', '', 0))
    p.push(somQTxt(cxs[0], top + 17.5, r[0], 10.5, c503.ink, 'middle', '700'))
    p.push(somQTxt(cxs[1], top + 17.5, r[1], 9.5, c503.tealInk, 'middle'))
    p.push(somQTxt(cxs[2], top + 17.5, r[2], 9.5, c503.mid, 'middle'))
    p.push(somQTxt(cxs[3], top + 17.5, r[3], 12, c503.teal, 'middle', '700'))
  })
  for (const x of cols) p.push(somQLine(x, 40, x, 194, c503.sep, 1))
  for (const y of [40, 64, 90, 116, 142, 168, 194]) p.push(somQLine(24, y, 616, y, c503.sep, 1))
  p.push(somQTxt(320, 214, 'every row lands 0 — the closure the supports demand, read free off the one line', 11, c503.mid))
  return somQSvg(640, 225, 'Closure bookkeeping table for the five witnesses, all landing zero', p.join(''))
}

/* F6 — the workflow card. */
const somQF6 = (): string => {
  const p: string[] = []
  p.push(somQTxt(320, 22, 'The workflow card: five moves, every beam', 13.5, c503.ink, 'middle', '700'))
  const bx = [85, 205, 325, 445, 560]
  const rings = [c503.red, c503.amber, c503.teal, c503.green, c503.orange]
  const names = ['reactions', 'the q line in brackets', 'integrate to V', 'integrate to M', 'evaluate + close']
  const subs = ['ΣM and ΣF', 'every term its station', 'degrees rise', 'degrees rise', 'the closures sign it']
  for (let i = 0; i < 5; i++) {
    if (i < 4) p.push(somQLine(bx[i] + 18, 74, bx[i + 1] - 18, 74, c503.sep, 1.6))
    p.push(somQCirc(bx[i], 74, 15, c503.panel, rings[i], 2.4))
    p.push(somQTxt(bx[i], 79, String(i + 1), 13, c503.ink, 'middle', '700'))
    p.push(somQTxt(bx[i], 108, names[i], 10.5, c503.ink, 'middle', '700'))
    p.push(somQTxt(bx[i], 124, subs[i], 9.5, c503.mid))
  }
  p.push(somQTxt(320, 160, 'WS4 walked end to end: 3.3333333&lt;x&gt;⁰ − 8&lt;x−3&gt;⁰ + 8.6666667&lt;x−6&gt;⁰ − 2&lt;x−6&gt;¹ → V(7) = 2, M(8) = 0', 10.5, c503.tealInk, 'middle'))
  p.push(somQTxt(320, 184, 'two lines of brackets carry the whole beam — the card the seat leaves the reader with', 11, c503.mid))
  return somQSvg(640, 205, 'Workflow card with five numbered moves from reactions to closures', p.join(''))
}

/* S1 — E5's two-road table: WS6 M(5) = 21 both roads. */
const somQS1 = (): string => {
  const p: string[] = []
  p.push(somQRect(40, 30, 240, 24, c503.panel, '', 0))
  p.push(somQRect(280, 30, 240, 24, c503.panel, '', 0))
  p.push(somQTxt(160, 46, 'the bracket road', 11, c503.ink, 'middle', '700'))
  p.push(somQTxt(400, 46, 'the piecewise road', 11, c503.ink, 'middle', '700'))
  const l1 = ['10.5·5 = 52.5', '−10·(5−2) = −30', '−1.5·(5−4)² = −1.5', 'sum = 21 kN·m']
  const l2 = ['10.5·5 = 52.5', '−10·3 = −30', '−1.5·1² = −1.5', 'sum = 21 kN·m']
  l1.forEach((t, i) => p.push(somQTxt(105, 76 + i * 24, t, 10.5, i === 3 ? c503.teal : c503.mid, 'start', i === 3 ? '700' : '600')))
  l2.forEach((t, i) => p.push(somQTxt(345, 76 + i * 24, t, 10.5, i === 3 ? c503.teal : c503.mid, 'start', i === 3 ? '700' : '600')))
  p.push(somQLine(280, 30, 280, 150, c503.sep, 1))
  for (const y of [30, 54, 78, 102, 126, 150]) p.push(somQLine(40, y, 520, y, c503.sep, 0.8))
  p.push(somQLine(40, 30, 40, 150, c503.sep, 1))
  p.push(somQLine(520, 30, 520, 150, c503.sep, 1))
  p.push(somQTxt(280, 172, 'M(5) = 21 kN·m — the bracket road and the piecewise road agree to every decimal', 10.5, c503.tealInk, 'middle'))
  return somQSvg(560, 180, 'Two-road table for WS6 moment at x 5, both roads landing 21', p.join(''))
}

/* S2 — E10's M(7) bar ledger: 73.5 − 50 − 13.5 = 10. */
const somQS2 = (): string => {
  const p: string[] = []
  const rows: [string, number, string][] = [
    ['10.5·7', 73.5, c503.green],
    ['−10·(7−2)', -50, c503.red],
    ['−1.5·(7−4)²', -13.5, c503.red],
    ['M(7)', 10, c503.amber],
  ]
  rows.forEach((r, i) => {
    const y = 36 + i * 30
    p.push(somQTxt(130, y + 11, r[0], 10.5, c503.ink, 'end', '700'))
    const w = Math.abs(r[1]) * 3
    p.push(somQRect(140, y, Math.max(w, 3), 14, r[2], '', 0, 3))
    const val = i === 3 ? '= 10 kN·m' : String(r[1])
    p.push(somQTxt(144 + Math.max(w, 3), y + 11, val, i === 3 ? 12 : 10.5, i === 3 ? c503.tealInk : c503.mid, 'start', i === 3 ? '700' : '600'))
  })
  p.push(somQTxt(280, 158, '73.5 − 50 − 13.5 = 10 — the one-line read at x 7, engine-pinned', 11, c503.mid))
  return somQSvg(560, 170, 'Bar ledger for WS6 moment at x 7: terms stack to 10', p.join(''))
}

export const lessonSom503: Lesson = {
  id: 'som-singularity-functions-beam-bookkeeping',
  number: '5.3',
  title: 'Singularity Functions for Beam Bookkeeping',
  concepts: ['singularity functions', 'Macaulay brackets', 'evaluation rule', 'degree ladder', 'one-line V and M', 'couple rungs', 'closure bookkeeping'],
  objectives: [
    'State the bracket evaluation rule <x−a>⁰ = 0 for x < a and 1 for x ≥ a, evaluated AT a as 1',
    'Integrate load lines to shear and moment lines by the degree ladder (each integration raises the degree by one)',
    'Write WS1, WS2, WS3 (WS6), WS4 and WS5 as single bracket lines and evaluate them at any station',
    'Price the couple’s rungs honestly: M0<x−a>⁻² in the load line, M0<x−a>⁻¹ in shear, the jump in moment',
    'Use the closures as the standing error-catch on any bracket line — the far end must land its demanded value',
  ],
  prerequisites: ['som-load-shear-moment-differential-relations'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'Why one line beats four' },
    { kind: 'para', text: 'Seats 5.1 and 5.2 drew the diagrams the craftsman’s way: reactions first, then a piecewise formula per stretch, then the area and slope checks. The piecewise road is honest and it works — but look at its bookkeeping bill. WS3 alone demanded three shear stretches and three moment formulas, each with its own domain, each with its own constant, each a fresh chance to drop a term or misread a boundary. WS4 demanded four of each. A draftsman with six witnesses and an exam clock is paying that bill over and over — and every re-derivation is a fresh opportunity for exactly the errors the closures catch at the end.' },
    { kind: 'para', text: 'Singularity functions — the bracket notation most books tie to Macaulay’s 1919 deflection note — collapse that bill to ONE line per diagram. The whole shear history of WS3 becomes V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹, and the whole moment history becomes M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>². Two lines carry the entire beam: every jump, every ramp, every closure is already inside them, and evaluating at any station is pure arithmetic. This seat states the notation, proves it equal to the piecewise road witness by witness, and leaves a workflow card that later chapters — deflection especially — will reuse unchanged.' },
    { kind: 'terms', items: [
      { term: 'singularity function', def: 'the bracket <x−a>ⁿ: zero for x < a, (x−a)ⁿ for x ≥ a — a term that stays off before its station and switches on at it' },
      { term: 'evaluation rule', def: '<x−a>⁰ reads 0 for x < a and 1 for x ≥ a, with the value AT a taken as 1 — the switch’s exact placement' },
      { term: 'degree ladder', def: 'each integration raises the bracket degree by one: point loads ride q at −1, shear at 0, moment at 1' },
      { term: 'one-line V and M', def: 'the whole shear or moment history of a beam written as a single bracket sum instead of per-stretch piecewise formulas' },
      { term: 'couple rungs', def: 'a concentrated couple enters the load line at M0<x−a>⁻², contributes M0<x−a>⁻¹ to shear, and lands as a jump in moment' },
      { term: 'closure bookkeeping', def: 'evaluating the one-line M at the far end and demanding the value the supports or free end forces — usually zero' },
      { term: 'lattice check', def: 'the brute-force comparison of the bracket road against the piecewise road on a grid of stations, the equality proof of this seat' },
    ] },
    { kind: 'heading', text: 'The bracket and its evaluation rule' },
    { kind: 'para', text: 'The notation’s whole content is a switch. Write <x−a>ⁿ with sharp brackets and read it: for x < a the bracket is CLOSED and contributes nothing, no matter what power it carries; for x ≥ a the bracket is OPEN and behaves as the ordinary power (x−a)ⁿ. The degree-zero bracket is the pure switch: <x−a>⁰ is 0 before a and 1 from a onward — and the value AT a is taken as 1, the switch counted already thrown at its own station. That placement matters at every point-load station in this chapter: the jump lives at x = a, and the one-sided convention that assigns it to the right side is what makes the one-line V agree with the piecewise road everywhere a craftsman evaluates it.' },
    { kind: 'para', text: 'Once open, powers grow normally — that is the notation’s second gift. The bracket <x−4>¹ is off before x = 4 and reads (x−4) after it: at x = 6 it reads 2, at x = 7 it reads 3. The bracket <x−4>² is off before 4 and reads (x−4)² after it: at x = 7 it reads 9. Nothing is memorized beyond the switch; everything after it is school arithmetic on (x−a). Figure F1 prices the census exactly as the pin engine computes it: closed zero before the station, one at the station, ordinary growth after — the three facts every evaluation in this seat reduces to.' },
    { kind: 'para', text: 'Why sharp brackets at all? Because the ordinary parenthesis (x−a)ⁿ cannot turn itself off — it grows for every x, including the stretches where the load it represents has not started yet. The bracket is a parenthesis with a discipline: the same algebra, but the term itself knows where it begins. That self-knowledge is what lets one line carry a whole beam: each load announces its own station, and the sum never needs the drafsman to remember which formula applied where. The notation is a bookkeeping machine — the section that proves it equal to the piecewise road is the machine’s acceptance test.' },
    { kind: 'figure', caption: 'Figure F1 — the bracket evaluation census: <x−2>⁰ closed before 2 and open from it, <x−4>¹ and <x−4>² growing normally once open; the switch reads 1 AT a.', svg: somQF1() },
    { kind: 'heading', text: 'The degree ladder: load to shear to moment' },
    { kind: 'para', text: 'The differential relations of seat 5.2 — dV/dx = −w and dM/dx = V — are what make brackets more than shorthand. Integrating is now a DEGREE operation: each integration raises every bracket’s power by one. Start from the load line q, where a point force P at station a rides as P<x−a>⁻¹ and a distributed load w starting at a rides as w<x−a>⁰. One integration lifts the point force to a degree-zero step P<x−a>⁰ in V and the distributed load to a ramp w<x−a>¹. A second integration lifts them again — the step becomes a ramp P<x−a>¹ in M and the ramp becomes the parabola w<x−a>²/2. The ladder for WS6’s numbers: q at degrees −1 and 0, V at 0 and 1, M at 1 and 2.' },
    { kind: 'para', text: 'Two bookkeeping details make the ladder honest. First, the integration constants: the classic piecewise road carries one constant per stretch, and merging them is where beginners slip. The bracket road needs none of that bookkeeping — the constants fold into the reaction terms themselves. The reaction R_A<x>⁰ already steps V up at x = 0; the free constant that integration would otherwise add is exactly the adjustment that makes the reaction’s size come out right, so the ladder is written directly with the computed reactions and never touches a bare +C. Second, the coefficient halves: integrating −3<x−4>¹ into the moment line gives −3<x−4>²/2 = −1.5<x−4>² — the 1.5 in WS6’s M line is the UDL’s intensity divided by the new degree, nothing more.' },
    { kind: 'para', text: 'The ladder also fixes where the couple lives — three rungs lower. A concentrated couple M0 at station a enters the load line at degree −2: M0<x−a>⁻². Its first integration lands M0<x−a>⁻¹ in the shear line — a term whose contribution to any net force is nil, which is exactly the statement that V is continuous through a couple. Its second integration lands M0<x−a>⁰ in the moment line — the degree-zero STEP, the jump itself. WS5’s witness already showed it: V flat at −3 through the couple’s station, M stepping +15. In bracket language the couple simply rides the ladder two rungs below the point force, and the continuity laws of seat 5.1 become degree arithmetic.' },
    { kind: 'figure', caption: 'Figure F2 — the degree ladder on WS6’s numbers: q at −1/0, V at 0/1, M at 1/2; each integration raises the degree by one and folds its constant into the reactions.', svg: somQF2() },
    { kind: 'example', title: 'WS6 priced end to end in brackets', steps: [
      'Split: reactions; the q line; two integrations; the evaluations and closures.',
      'Take: reactions first — WS3’s ledger: R_A = 10.5 kN up, R_B = 11.5 kN up (the ΣM_A road: R_B·8 = 10·2 + 3·4·6 = 92).',
      'Take: the q line in brackets, downward loads negative: q = 10.5<x>⁻¹ − 10<x−2>⁻¹ − 3<x−4>⁰.',
      'Take: integrate once — V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹; integrate again — M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² (the −3 ramp halves to −1.5).',
      'Check: evaluate V at x = 6: 10.5 − 10 − 3·2 = −5.5 kN — the piecewise road’s −5.5 exactly.',
      'Check: evaluate M at x = 5: 10.5·5 − 10·3 − 1.5·1 = 52.5 − 30 − 1.5 = 21 kN·m — the piecewise road agrees.',
      'Take: the closures — M(8) = 10.5·8 − 10·6 − 1.5·16 = 84 − 60 − 24 = 0, and V(8−) = 10.5 − 10 − 12 = −11.5 = −R_B.',
      'Hence: two bracket lines carry WS3 whole — every stretch, every jump, both closures, no piecewise bookkeeping anywhere.'],
      answer: 'q = 10.5<x>⁻¹ − 10<x−2>⁻¹ − 3<x−4>⁰ → V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ → M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>²; M(8) = 0 and V(8−) = −11.5 = −R_B.' },
    { kind: 'heading', text: 'WS6: WS3 in brackets, brute-forced equal' },
    { kind: 'para', text: 'WS6 is WS3 — the mixed-load witness of seat 5.2 — rewritten in brackets, and the seat’s central claim is that the two roads are not merely similar but IDENTICAL: same V values at every station, same M values, same closures. The pin engine settles the claim the honest way, by brute force. It walks a lattice of 33 stations — every quarter-metre from 0 to 8, nudged +0.001 off the load stations because the exact station point is the one-sided limit both roads share but neither owns — and evaluates BOTH roads at every station. The verdict: maximum |difference| 0.000 on V and 0.000 on M. Two roads, thirty-three stations, zero disagreement.' },
    { kind: 'para', text: 'The agreement is worth pausing on, because each road earns it differently. The piecewise road knows the beam stretch by stretch: a formula on [0, 2), another on (2, 4), a third on (4, 8), each hand-fitted with its constants. The bracket road knows nothing of stretches — it holds one sum and lets the switches decide which terms are awake at each station. That two such different machines land every decimal equal is the notation’s proof of worth: the brackets are not an approximation or a mnemonic but a REENCODING of the same equilibrium, compressed into a form a computer can evaluate and a draftsman can carry. Figure F3 draws both roads’ shared picture: the V ledger with its jump, plateau and vertex tick, the M ledger with its 21 / 22 / 22.0416667 landmarks closing to zero.' },
    { kind: 'para', text: 'And the closures ride free — the one-line discipline’s standing dividend. M(8) = 10.5·8 − 10·6 − 1.5·16 = 84 − 60 − 24 = 0 needs no separate derivation: it is one evaluation of the line the seat already holds. V(8−) = 10.5 − 10 − 12 = −11.5 = −R_B likewise. On the piecewise road each closure meant walking the last stretch’s formula; on the bracket road the closure is the same arithmetic as any other station, which is why the workflow card puts evaluate and close in the same breath. The line that carries the beam also checks itself — the property seat 5.2’s closure discipline promised, delivered as native notation.' },
    { kind: 'figure', caption: 'Figure F3 — WS6’s one-line V and M drawing the same three-stretch pictures as the piecewise road: jump −10 at x 2, the vertex tick at 4.1666667, the 21 / 22 / 22.0416667 M landmarks and the zero closure.', svg: somQF3() },
    { kind: 'heading', text: 'The earlier witnesses in brackets' },
    { kind: 'para', text: 'The machine earns its keep on the whole chapter’s register — every witness of seats 5.1 and 5.2 re-encodes into brackets and lands the same numbers. WS1, the point-load witness: V = 6<x>⁰ − 12<x−3>⁰ + 6<x−6>⁰ (the two reactions and the load, each a degree-zero step at its station) and M = 6<x>¹ − 12<x−3>¹. Evaluate: V(4) = 6 − 12 + 0 = −6 kN (the +6<x−6>⁰ term still asleep — the switch at work); M(5) = 30 − 24 = 6 kN·m; M(3) = 18 − 0 = 18 kN·m, the apex; M(6) = 36 − 36 = 0, the closure. Four reads, one line each way, no stretch boundaries written anywhere.' },
    { kind: 'para', text: 'WS2, the UDL witness, shows the ladder’s continuous-load rung: V = 12<x>⁰ − 4<x>¹ and M = 12<x>¹ − 2<x>² — the distributed load starts at x = 0, so its brackets open immediately and the line reads like an ordinary polynomial. Evaluate: V(2) = 12 − 8 = 4 kN; M(3) = 36 − 18 = 18 kN·m, the vertex; M(6) = 72 − 72 = 0, the closure. WS4, the overhang witness, is the richest map: V = 3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹ — four terms at three stations, the roller reaction and the overhang ramp both switching at x = 6 — and M = 3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>². Evaluate: V(7) = 3.3333333 − 8 + 8.6666667 − 2·1 = 2 kN; M(3) = 10; M(6) = 3.3333333·6 − 8·3 = 20 − 24 = −4 kN·m with the overhang terms still asleep; M(8) = 0, the free end’s closure. Five landmark reads, one line each way — the map every later chapter inherits.' },
    { kind: 'para', text: 'WS5, the couple witness, completes the register and prices the couple’s rungs in the moment line itself: M = −3<x>¹ + 15<x−2>⁰. The couple rides the degree-zero bracket — off before x = 2, a bare +15 from it onward. Evaluate: M(3) = −9 + 15 = 6 kN·m (the engine’s exact 6); M(5) = −15 + 15 = 0, the closure; and the jump M(2+) − M(2−) = 15, the couple itself, now visible as the step of a bracket term. Figure F4 maps WS4’s four terms onto the beam’s stations — the picture to hold: each load hangs its own bracket at its own station, and the sum below is the whole beam. The lattice law applies to every witness, not just WS6: the engine runs the same brute-force equality on all of them, and every one lands max |diff| 0.000.' },
    { kind: 'figure', caption: 'Figure F4 — the WS4 bracket beam map: four terms at stations 0, 3 and 6; the V(7) read = 2 kN; the M ladder 10 / −4 / −1 / 0; the contraflexure at 5.1428571 found by setting the line to zero.', svg: somQF4() },
    { kind: 'heading', text: 'The one-line discipline and its two traps' },
    { kind: 'para', text: 'The bracket road fails in exactly two characteristic ways, and both are caught by the same free check. Error one: the forgotten switch — evaluating a bracket as if it were open before its station, reading <x−6>⁰ at x = 4 as 1 instead of 0. The wrong line then counts loads that have not happened yet. Error two: the dropped reaction — writing the load line from the applied loads alone and never seating R_A<x>⁰ (and its friend at the far support). The line then integrates to moments missing the support’s contribution entirely, and the beam carries nothing. Both errors share a signature: the closure misses. M(end) lands short by exactly the missing term’s contribution — the forgotten switch usually over-counts, the dropped reaction under-counts, and either way the far-end evaluation stops matching the demanded zero (or the known free-end value).' },
    { kind: 'para', text: 'Hence the discipline: write the reactions in FIRST, as bracket terms at their own stations; let every applied load carry its own bracket; integrate by the ladder without ever inventing a bare constant; and close by evaluating at the far end before trusting any intermediate read. The closure table in Figure F5 is the discipline’s receipt — all five witnesses evaluated at their far ends, all landing 0: WS1 36 − 36, WS2 72 − 72, WS3 84 − 60 − 24, WS4 26.6666664 − 40 + 17.3333334 − 4, WS5 −15 + 15. Five lines, five zero landings, zero separate derivations. A candidate who closes every bracket answer this way converts the notation’s structure into marks: the marker’s first check IS the far-end read.' },
    { kind: 'para', text: 'The discipline also explains what the notation is FOR in the wider book. Chapter 6 needs M at the governing section to price bending stress; the deflection chapter needs M everywhere to integrate the elastic curve — and integrating brackets is exactly as mechanical as evaluating them, which is why the bracket form is the deflection chapter’s native language. The one-line discipline is thus not a party trick for this seat: it is the form the rest of the book consumes. Learn it here on witnesses whose piecewise answers are already known, and every later integration starts from a line the closures have already signed.' },
    { kind: 'figure', caption: 'Figure F5 — the closure bookkeeping table: all five witnesses’ one-line M evaluated at the far end, every row landing the demanded 0.', svg: somQF5() },
    { kind: 'heading', text: 'The workflow card' },
    { kind: 'para', text: 'The seat’s craft summary fits on a card of five moves. One: reactions — ΣM and ΣF, the same first move as every seat before; brackets change nothing here. Two: the q line in brackets — reactions seated at their stations with positive-up signs, every applied load hung on its own bracket, couples at the −2 rung. Three: integrate to V — every degree rises by one, coefficients divided by the new degree, no bare constants anywhere. Four: integrate to M — the same lift again, the UDL’s ramp now a parabola with its half-coefficient. Five: evaluate and close — read any station the question names, then demand the far-end value before trusting anything. Figure F6 draws the card with WS4’s two lines as the worked example.' },
    { kind: 'para', text: 'Two habits make the card fast in an exam hall. First, write the lines CLEAN the first time — reactions positive-up in the V line, downward loads negative, each bracket at its own station — because almost every bracket error traceable in graded work is a sign or station slip made while writing, not while integrating. Second, evaluate at the load stations FIRST, before any question asks: V just right of each jump and M at each station are the landmarks the piecewise road took minutes to fit, and on the bracket road they are ten seconds of arithmetic each. WS4’s landmark row — V(7) = 2, M(3) = 10, M(6) = −4, M(7) = −1, M(8) = 0 — is the card’s own demo: five reads, one line, no formulas fitted.' },
    { kind: 'para', text: 'The card closes the chapter’s arc with the promise the shelf’s later chapters will keep. Engineering-mechanics built the reactions; seat 5.1 built the pictures; seat 5.2 built the relations that check them; this seat built the one-line form that carries them. Chapter 6 will take the M line to the governing section and price the bending stress in it; the deflection chapter will integrate the very same lines for slopes and displacements. The reader who owns the five moves owns the beam’s whole statical story in two lines of brackets — which is exactly as much bookkeeping as a moving, load-carrying structure deserves.' },
    { kind: 'figure', caption: 'Figure F6 — the workflow card: reactions, the q line in brackets, integrate twice by the degree ladder, evaluate and close; WS4’s two lines as the worked demo.', svg: somQF6() },
    { kind: 'table', caption: 'The chapter’s register in one-line brackets (every number engine-pinned, pin_check_sm5.py 116 GREEN)', head: ['witness', 'the one-line V', 'the one-line M', 'the landmark reads'], rows: [
      ['WS1 (point load)', '6<x>⁰ − 12<x−3>⁰ + 6<x−6>⁰', '6<x>¹ − 12<x−3>¹', 'V(4) −6; M(3) 18; M(6) 0'],
      ['WS2 (UDL)', '12<x>⁰ − 4<x>¹', '12<x>¹ − 2<x>²', 'V(2) 4; M(3) 18; M(6) 0'],
      ['WS3 = WS6 (mixed)', '10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹', '10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>²', 'V(6) −5.5; M(5) 21; M(8) 0'],
      ['WS4 (overhang)', '3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹', '3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>²', 'V(7) 2; M(7) −1; M(8) 0'],
      ['WS5 (couple)', '−3<x>⁰', '−3<x>¹ + 15<x−2>⁰', 'M(3) 6; jump 15; M(5) 0'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Three bracket traps', text: 'Trap one: the forgotten switch — evaluating a closed bracket as open (reading <x−6>⁰ at x = 4 as 1); the closure over-counts by the phantom term. Trap two: the dropped reaction — a load line built from applied loads alone never seats R_A<x>⁰, and the moment line lands short of its closure by exactly the missing support. Trap three: the coefficient half — integrating −3<x−4>¹ gives −3<x−4>²/2, not −3<x−4>²; the 1.5 in WS6’s M line is the ladder’s division at work, and skipping it misses every parabola read by a factor of two.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'The hall’s costumes for this seat: the write-the-one-line question (WS3 or WS4 in brackets, reactions first); the evaluate-at-a-station sprint (one bracket sum, ten seconds); the couple-rung question (−2 in q, −1 in V, the jump in M — WS5 is the proof case); and the closure sprint (M(end) = 0 as the marker’s ten-second check). Name the costume, run the ladder, and let the closure sign the work — the bracket answer that closes itself is the answer the marker trusts.' },
    { kind: 'callout', tone: 'historical', title: 'The bracket becomes a method', text: 'The discontinuous-function idea inside the brackets traces to Rudolf Clebsch’s 1862 treatise on elasticity, but the beam draftsman’s instrument is W. H. Macaulay’s 1919 note on deflection — the paper that fixed the sharp-bracket convention for carrying loaded beams through integrations without piecewise bookkeeping. Every later mechanics text that writes <x−a> for beams follows that note, and the deflection chapters that integrate these lines by the ladder are running his machine. The notation’s history is therefore not decoration: the switch, the ladder and the closure discipline are the 1919 method, still winning marks a century on. Dates and debts are the record; no quotes are invented.' },
    { kind: 'callout', tone: 'definition', title: 'The bracket rules, boxed', text: 'The singularity function <x−a>ⁿ equals 0 for x < a and (x−a)ⁿ for x ≥ a, with the degree-zero bracket evaluated AT a as 1. Each integration raises the degree by one and divides the coefficient by the new degree; integration constants fold into the reaction terms. A point force rides q at P<x−a>⁻¹; a UDL starting at a rides q at w<x−a>⁰; a couple rides q at M0<x−a>⁻², V at M0<x−a>⁻¹ and lands as the jump in M. With reactions positive-up, downward loads carry minus signs. The standing check: evaluate the one-line M at the far end and demand the value the supports or free end forces.' },
    { kind: 'quiz', title: 'Seat 5.3 check', items: [
      { q: 'The bracket <x−2>⁰ evaluated at x = 1.5, x = 2 and x = 2.5 reads —',
        options: ['0, 0, 1 — the switch throws one metre after a', '0, 1, 1 — closed before a, 1 AT a and from a onward', '1, 1, 1 — degree-zero brackets never close', '0, x−2, 1 — the bracket returns its argument at a', '0.75, 1, 1.25 — the switch ramps linearly through a'],
        answer: 1,
        explain: 'The evaluation rule is the whole notation: <x−a>⁰ = 0 for x < a and 1 for x ≥ a, evaluated AT a as 1 — the switch is thrown at its own station, and the pin engine seats exactly 0/1/1. The 0/0/1 reading throws the switch a metre late; an always-open bracket is a plain parenthesis; returning the argument is degree-one behaviour, not degree zero; and the switch is a step, never a ramp.' },
      { q: 'The degree ladder hands the moment line from the load line because —',
        options: ['each integration raises the degree by two', 'the integration constants supply the curvature', 'degree counts reactions, not integrations', 'the couple rungs absorb the degree change', 'each integration raises the degree by exactly one — q⁻¹ lifts to V⁰ and again to M¹'],
        answer: 4,
        explain: 'The ladder is one-for-one: one integration lifts every bracket one degree (−1 → 0 → 1), so the load line integrates once to shear and once to moment, coefficients divided by the new degree (−3<x−4>¹ → −1.5<x−4>²). A two-per-integration climb would leave M at degree 3; the constants fold into the reaction terms rather than supplying curvature; and couples ride the same ladder as everything else, just two rungs lower.' },
      { q: 'WS6’s one-line M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² evaluated at x = 8 gives —',
        options: ['22.0416667 — the vertex value rides the line to the end', '−11.5 — the shear closure leaks into the moment', '21 — the x = 5 read carried forward', '0 — the closure: 84 − 60 − 24 = 0', '8 — the station number alone'],
        answer: 3,
        explain: 'Evaluate: 10.5·8 = 84; 10·(8−2) = 60; 1.5·(8−4)² = 1.5·16 = 24; 84 − 60 − 24 = 0 — exactly the closure the simply supported end demands, read free off the line. The vertex 22.0416667 sits at x = 4.1666667, not at the far end; −11.5 is the SHEAR closure V(8−) = −R_B, not the moment read; and earlier station reads never carry forward — each evaluation runs the whole line.' },
      { q: 'A concentrated couple M0 applied at station a enters the bracket bookkeeping as —',
        options: ['M0<x−a>⁻² in the load line, M0<x−a>⁻¹ in shear, and a jump of M0 in the moment line', 'M0<x−a>⁰ in all three lines alike — couples are degree-zero animals', 'a step of M0 in the shear line and continuity in the moment line', 'nothing anywhere — couples are internal and never enter the lines', 'a ramp of slope M0 in the moment line from a onward'],
        answer: 0,
        explain: 'The couple rides the ladder two rungs below the point force: its q-line term M0<x−a>⁻² integrates to M0<x−a>⁻¹ in V — a term adding no net force, which is why V stays continuous through the station — and its second integration lands the degree-zero step M0<x−a>⁰ in M, the jump itself (WS5: −6 → +9 across M0 = 15). Point forces are the mirror case, and a couple applied AT a station is an external load by every ledger.' },
      { q: 'The standing check that catches BOTH beginner bracket errors — the forgotten switch and the dropped reaction — is —',
        options: ['the closure: evaluate the one-line M at the far end and demand the value the supports or free end forces', 'comparing the two integration constants against each other', 're-differentiating the moment line back to the load line', 'checking that no bracket degree exceeds one', 'averaging the bracket and piecewise reads at midspan'],
        answer: 0,
        explain: 'Both errors leave the line off by exactly the missing contribution, and the far-end evaluation exposes it: WS1–WS5 all close to 0 — 36 − 36, 72 − 72, 84 − 60 − 24, 26.6666664 − 40 + 17.3333334 − 4, −15 + 15 — so a dropped term or a false-open switch breaks a zero the supports demand. Constants need no comparing (they fold into the reactions); differentiation is slower than evaluation; UDL terms legitimately reach degree 2; and midspan averages prove nothing.' },
    ] },
    { kind: 'exercises', title: 'Seat 5.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate the bracket <x−2>⁰ at x = 1.5, x = 2.0 and x = 2.5, and say what the middle value teaches about the switch.',
          solution: ['Split: three evaluations of one degree-zero bracket.',
            'Take: at x = 1.5 the bracket is closed (1.5 < 2) — it reads 0.',
            'Take: at x = 2.0 the station itself is reached — the rule evaluates AT a as 1.',
            'Take: at x = 2.5 the bracket is open — degree zero reads 1.',
            'Check: the pin engine seats exactly 0 / 1 / 1 at the three stations.',
            'Hence: the switch throws AT its own station — a = 2 belongs to the open side, and every load station in the chapter follows this one-sided placement.'],
          answer: '0 / 1 / 1 — closed before 2, evaluated AT 2 as 1, open from 2 onward.' },
        { q: 'Write WS2’s moment line in brackets and evaluate it at x = 3 — the vertex read.',
          solution: ['Split: the line, the evaluation, the cross-check.',
            'Take: WS2 in brackets is M = 12<x>¹ − 2<x>² — reaction term and UDL term, both open from x = 0.',
            'Take: at x = 3 both brackets are open: 12·3 − 2·9 = 36 − 18 = 18 kN·m.',
            'Check: the piecewise road’s vertex read M_max = wL²/8 = 4·36/8 = 18 kN·m — agreement to every decimal.',
            'Hence: M(3) = 18 kN·m — the bracket line hands the vertex as bare arithmetic, no piecewise fitting anywhere.'],
          answer: 'M = 12<x>¹ − 2<x>² gives M(3) = 36 − 18 = 18 kN·m, equal to wL²/8.' },
        { q: 'The integration ladder: integrate <x−a>⁰ twice and track what happens to the degree and the coefficient at each lift.',
          solution: ['Split: two integrations, two ledgers (degree, coefficient).',
            'Take: the first lift — <x−a>⁰ integrates to <x−a>¹: degree 0 → 1, coefficient unchanged (divide by 1).',
            'Take: the second lift — <x−a>¹ integrates to <x−a>²/2: degree 1 → 2, coefficient divided by the new degree 2.',
            'Check: the ladder’s WS6 case: −3<x−4>¹ integrates to −1.5<x−4>² — the −3 ramp halves, exactly the 1.5 in WS6’s M line.',
            'Hence: each integration raises the degree by one and divides the coefficient by that new degree — the two moves ARE the ladder.'],
          answer: '<x−a>⁰ → <x−a>¹ → <x−a>²/2 — degree +1 each lift, coefficient divided by the new degree.' },
      ] },
      { level: 'L2', questions: [
        { q: 'WS1’s bracket shear line is V = 6<x>⁰ − 12<x−3>⁰ + 6<x−6>⁰. Evaluate V at x = 4 and say why the third term contributes nothing there.',
          solution: ['Split: the three terms, their switches, the sum.',
            'Take: at x = 4 the first term is open: 6·1 = 6.',
            'Take: the second term opened at x = 3: −12·1 = −12.',
            'Take: the third term’s station is x = 6 — still closed at x = 4, so it reads 0 (the switch at work).',
            'Check: V(4) = 6 − 12 + 0 = −6 kN, matching the piecewise road’s −6 on (3, 6).',
            'Hence: V(4) = −6 kN — the closed bracket is the term that knows the load at x = 6 has not happened yet.'],
          answer: 'V(4) = 6 − 12 + 0 = −6 kN — the +6<x−6>⁰ term is still switched off at x = 4.' },
        { q: 'Evaluate WS6’s moment line at x = 5 by the bracket road, and confirm the piecewise road lands the same number.',
          solution: ['Split: the bracket evaluation; the piecewise confirmation.',
            'Take: M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>² at x = 5: 10.5·5 − 10·3 − 1.5·1.',
            'Take: the arithmetic: 52.5 − 30 − 1.5 = 21 kN·m.',
            'Check: the piecewise road at x = 5 is the same sum term by term — 10.5·5, minus 10·(5−2), minus 1.5·(5−4)² — landing 21.',
            'Check: the pin engine seats M(5) = 21 at 1e-9 (E5’s pinned value).',
            'Hence: M(5) = 21 kN·m both roads — see the two-road table in the solution figure.'],
          answer: 'M(5) = 52.5 − 30 − 1.5 = 21 kN·m — bracket and piecewise agree exactly.',
          figures: [{ caption: 'The two-road table for M(5): the bracket road and the piecewise road landing 21 kN·m term by term (S1).', svg: somQS1() }] },
        { q: 'Evaluate WS1’s bracket moment line M = 6<x>¹ − 12<x−3>¹ at x = 5, and verify against the piecewise M(x) = 6x on [0, 3) and 6x − 12(x−3) beyond.',
          solution: ['Split: the bracket read, then the piecewise road.',
            'Take: at x = 5 both brackets are open: 6·5 − 12·2 = 30 − 24 = 6 kN·m.',
            'Take: the piecewise road: on (3, 6], M = 6x − 12(x−3) = 6·5 − 12·2 = 30 − 24 = 6 kN·m.',
            'Check: the two roads agree, and the M ladder 6/12/18/12/6 places 6 exactly at x = 5.',
            'Hence: M(5) = 6 kN·m — one evaluation, no stretch bookkeeping.'],
          answer: 'M(5) = 30 − 24 = 6 kN·m — the piecewise road lands the same 6.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Evaluate WS6’s shear line V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ at x = 6, spelling out what each bracket contributes.',
          solution: ['Split: three terms, three contributions.',
            'Take: 10.5<x>⁰ is open from 0: contributes +10.5.',
            'Take: −10<x−2>⁰ opened at 2: contributes −10.',
            'Take: −3<x−4>¹ opened at 4 with (6−4) = 2: contributes −3·2 = −6.',
            'Check: V(6) = 10.5 − 10 − 6 = −5.5 kN — the pin engine’s −5.5 exactly (E7).',
            'Hence: V(6) = −5.5 kN — the ramp term’s (x−4) growth is the UDL eating the shear past x = 4.'],
          answer: 'V(6) = 10.5 − 10 − 6 = −5.5 kN.' },
        { q: 'The degree-ladder read: how many integrations carry the load line to the moment line, and where does a concentrated couple ride on the ladder? Name its three rungs.',
          solution: ['Split: the count, the couple’s rungs, the sense check.',
            'Take: two integrations — q (degree −1/0 terms) → V (degree 0/1) → M (degree 1/2); each lift raises the degree by exactly one.',
            'Take: the couple rides at the BOTTOM: M0<x−a>⁻² in q (the −2 rung), M0<x−a>⁻¹ in V (the −1 rung), and the degree-zero step M0<x−a>⁰ in M (the jump).',
            'Check: WS5’s witness — V continuous through the couple (its −1 rung adds no net force), M stepping exactly +15.',
            'Hence: two integrations, and the couple rides −2 → −1 → the step — the continuity laws of seat 5.1 as degree arithmetic.'],
          answer: 'Two integrations; the couple rides M0<x−a>⁻² in q, M0<x−a>⁻¹ in V, and lands the jump M0<x−a>⁰ in M.' },
      ] },
      { level: 'L4', questions: [
        { q: 'WS5’s bracket moment line is M = −3<x>¹ + 15<x−2>⁰. Evaluate M at x = 3, and read the size of the jump at x = 2 straight off the line.',
          solution: ['Split: the evaluation; the jump read.',
            'Take: at x = 3 both terms are open: −3·3 + 15·1 = −9 + 15 = 6 kN·m.',
            'Take: the jump — just left of 2 the couple term is closed (M = −6), just right it is open (M = +9): the step is 15, the couple itself.',
            'Check: the pin engine seats M(3) = 6 and the jump = 15 (E9’s pinned pair).',
            'Hence: M(3) = 6 kN·m with a jump of 15 kN·m at x = 2 — the couple visible as the step of its own bracket term.'],
          answer: 'M(3) = −9 + 15 = 6 kN·m; the jump at x = 2 is exactly 15 = M0.' },
        { q: 'Evaluate WS6’s moment line at x = 7 — the E10 read — and show the three-term ledger as a signed stack.',
          solution: ['Split: three terms, signed, stacked.',
            'Take: 10.5<x>¹ at 7: 10.5·7 = 73.5.',
            'Take: −10<x−2>¹ at 7: −10·5 = −50.',
            'Take: −1.5<x−4>² at 7: −1.5·9 = −13.5.',
            'Check: 73.5 − 50 − 13.5 = 10 kN·m — the pin engine’s M(7) = 10 exactly (E10).',
            'Hence: M(7) = 10 kN·m — see the bar ledger in the solution figure: one big deposit, two withdrawals, a 10 landing.'],
          answer: 'M(7) = 73.5 − 50 − 13.5 = 10 kN·m.',
          figures: [{ caption: 'The bar ledger for M(7): +73.5, −50 and −13.5 stacking to the 10 kN·m landing (S2).', svg: somQS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The why-brackets essay: what does the one-line form buy over the piecewise road — for the draftsman, for the computer, and for the closures? Ground the essay in WS3’s bill.',
          solution: ['Split: the piecewise bill, the bracket form, the three buyers.',
            'Take: WS3’s piecewise bill — three V stretches and three M formulas, each with its own domain and constant, each a fresh chance to drop a term or misread a boundary.',
            'Take: the bracket form — V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹ and M = 10.5<x>¹ − 10<x−2>¹ − 1.5<x−4>²: two lines, every term self-locating at its own station.',
            'Take: the draftsman buys memory — no stretch map to maintain; the computer buys a loop — one evaluation per station, no branch logic; the closures buy themselves — M(8) = 84 − 60 − 24 = 0 is one evaluation, not a derivation.',
            'Check: the lattice — 33 stations, both roads, max |diff| 0.000 on V and M: the compression lost nothing.',
            'Take: and the form COMPOSES — the deflection chapter integrates these same lines for slopes and displacements, which piecewise constants would have made miserable.',
            'Hence: brackets buy one line, one loop and free closures — the form the rest of the book consumes.'],
          answer: 'One line per diagram: memory for the draftsman, a loop for the computer, free closures for the checker — WS3’s three-stretch bill collapses to two bracket lines, lattice-proven equal.' },
        { q: 'The two-errors essay: name the two beginner bracket errors, show what each does to a line’s reads, and prove the closure catches both — with WS2 as the worked case.',
          solution: ['Split: the two errors, their signatures, the catch.',
            'Take: error one, the forgotten switch — evaluating a bracket as open before its station (reading <x−6>⁰ at x = 4 as 1): the line counts loads that have not happened yet, over-counting every read after the phantom switch.',
            'Take: error two, the dropped reaction — a load line built from applied loads alone never seats R_A<x>⁰: the line under-counts by exactly the missing support from the first station onward.',
            'Take: WS2 as the case — the honest line 12<x>¹ − 2<x>² closes M(6) = 72 − 72 = 0; drop the reaction term and the far-end read is −72; false-open a term that is not even there and the reads drift high by its whole value.',
            'Check: the closure table — WS1 36 − 36, WS2 72 − 72, WS3 84 − 60 − 24, WS4 26.6666664 − 40 + 17.3333334 − 4, WS5 −15 + 15: five demanded zeros, any missing term breaks its zero visibly.',
            'Hence: the closure is the two errors’ shared tripwire — evaluate the far end FIRST, and a line that closes is a line the grader trusts.'],
          answer: 'The forgotten switch over-counts, the dropped reaction under-counts, and both break the far-end closure — WS2’s 72 − 72 = 0 is the tripwire in action.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The WS4 bracket synthesis end to end: write the shear and moment lines, then produce the landmark reads V(7), M(3), M(6), M(7) and the closure M(8) — the whole beam in two lines of brackets.',
          solution: ['Split: reactions; the two lines; the five reads; the closures.',
            'Take: reactions — ΣM_A about A: R_B·6 = 8·3 + 2·2·7 = 24 + 28 = 52, so R_B = 8.6666667 kN; R_A = 12 − 8.6666667 = 3.3333333 kN.',
            'Take: the V line — V = 3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹ (roller and ramp both switch at 6).',
            'Take: the M line — M = 3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>² (the ramp’s parabola coefficient 2/2 = 1).',
            'Take: the reads — V(7) = 3.3333333 − 8 + 8.6666667 − 2·1 = 2 kN; M(3) = 10; M(6) = 3.3333333·6 − 8·3 = 20 − 24 = −4 kN·m (overhang terms asleep); M(7) = 23.3333331 − 32 + 8.6666667 − 1 ≈ −1 kN·m — the fraction road lands it exactly: 70/3 − 32 + 26/3 − 1 = 96/3 − 33 = −1.',
            'Check: the closure — M(8) = 26.6666664 − 40 + 17.3333334 − 4 = 0, the free end’s demanded zero; V(8) = 3.3333333 − 8 + 8.6666667 − 4 = 0 likewise.',
            'Check: the pin engine seats V(7) = 2, M(3) = 10, M(6) = −4, M(7) = −1, M(8) = 0 at engine precision (E13).',
            'Hence: two lines of brackets carry WS4 whole — five landmark reads and both closures, no piecewise formula ever fitted.'],
          answer: 'V = 3.3333333<x>⁰ − 8<x−3>⁰ + 8.6666667<x−6>⁰ − 2<x−6>¹ and M = 3.3333333<x>¹ − 8<x−3>¹ + 8.6666667<x−6>¹ − <x−6>²; V(7) = 2, M(3) = 10, M(6) = −4, M(7) = −1, M(8) = 0.' },
      ] },
    ] },
  ],
}

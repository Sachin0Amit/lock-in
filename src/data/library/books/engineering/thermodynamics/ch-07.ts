import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 7 — "Exergy and Irreversibility" — COMPLETE 3 of 3
 * (Exergy: the Work Potential, Exergy Destroyed and Entropy Generated, Second-Law Efficiency).
 * Authored by the EXAM-GAP LANE RUN 63 (2027-01-01, the ALL-SUBJECTS rotation,
 * slot 7 engineering's eighth visit — ch.1 closed run 7, ch.2 RUN 16, ch.3
 * RUN 21, ch.4 RUN 25, ch.5 RUN 37, ch.6 RUN 49). The seat parts are INLINED
 * here from docs/research/thermodynamics-ch07-wip/part-therm7ABC.ts
 * (the therm7A..C prefix law keeps every helper unique); the engines
 * v-therm7ABC.ts, the orchestrator's chapter verifier
 * scripts/verify-thermo-ch07.ts and pin_check_thermo7.py (111/111 GREEN
 * pre-prose) carry the gate. The quiz keys are library-fresh against the
 * live book census (1,212 lessons / 860 distinct) and pairwise-distinct
 * across the whole book. Ground: Cengel & Boles 10e banked (ch.8 shape) +
 * the KFUPM faculty-hosted Cengel exergy chapter live-read this fire + the
 * GATE 2026 ME organiser line re-verified — study-never-reproduce absolute,
 * every register OUR OWN.
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/**
 * Thermodynamics — chapter 7 "Exergy and Irreversibility" (EXAM-GAP LANE RUN
 * 63). Seat A owns lesson 7.1 'Exergy: the Work Potential' only
 * (orchestrator-direct-written per the empty-death ladder after the swarm's
 * two waves returned the seat empty with nothing staged — the run-56/57/58/
 * 61/62 precedent).
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch07-wip/pin_check_thermo7.py
 * (111/111 GREEN pre-prose) governs every pinned number below; the seat engine
 * v-therm7A.ts re-asserts them over the rendered blocks.
 *
 * PALETTE LAW (seat A): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separator #fcd34d, faint dots #5eead4, white,
 * paper tint #fffdf5. NO blue, NO indigo, NO retired set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo, except plain-white
 * in-bar value labels on solid saturated fills. SVG text is PLAIN (no math
 * delimiters, no carets, no markdown); minus is U+2212. Helpers carry the
 * seat-A prefix (c7A, f7A, r7A, therm7A*) so the assembler keeps them beside
 * the other seats without collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in latex fields; plain text (SVG, table cells, headings) uses words or
 * Unicode — never a caret character.
 */

const c7A = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f7A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r7A = (n: number) => Math.round(n * 100) / 100

const therm7ATxt = (x: number, y: number, s: string, size = 12.5, color: string = c7A.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7A(x)}" y="${r7A(y)}" font-family="${f7A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid saturated fill, no halo by the audit rule
const therm7AWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r7A(x)}" y="${r7A(y)}" font-family="${f7A}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm7ALine = (x1: number, y1: number, x2: number, y2: number, color: string = c7A.ink, w = 2.4, dash?: string) =>
  `<line x1="${r7A(x1)}" y1="${r7A(y1)}" x2="${r7A(x2)}" y2="${r7A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7ARect = (x: number, y: number, w: number, h: number, fill: string = c7A.white, stroke: string = c7A.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r7A(x)}" y="${r7A(y)}" width="${r7A(w)}" height="${r7A(h)}" rx="${r7A(rad)}" ry="${r7A(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c7A.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.4
  const py = ux * 4.4
  return therm7ALine(x1, y1, bx, by, color, w) +
    `<polygon points="${r7A(x2)},${r7A(y2)} ${r7A(bx + px)},${r7A(by + py)} ${r7A(bx - px)},${r7A(by - py)}" fill="${color}"/>`
}

const therm7ABadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm7ARect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm7ATxt(x + w / 2, y + h / 2 + 4, label, 11.5, labelColor, 'middle', '700')

// F1 — the dead-state ladder: the tank on its ledge, the environment ground, the reversible stairs
function therm7AFig1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The dead-state ladder: a hot tank sits on a high ledge at 400 kelvin and 500 kilopascals, the environment ground sits at 300 kelvin and 100 kilopascals, and the reversible stairs between them pay out at most the exergy." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 244, '#fffdf5', c7A.sep, 1.4, 10))
  // high ledge
  p.push(therm7ARect(60, 60, 150, 34, c7A.panelB, c7A.amber, 1.8, 6))
  p.push(therm7ATxt(135, 82, 'hot tank: 400 K, 500 kPa', 11, c7A.ink, 'middle', '700'))
  // reversible stairs down
  p.push(therm7ALine(210, 94, 250, 110, c7A.green, 2.6))
  p.push(therm7ALine(250, 110, 290, 126, c7A.green, 2.6))
  p.push(therm7ALine(290, 126, 330, 142, c7A.green, 2.6))
  p.push(therm7ATxt(300, 104, 'reversible stairs', 10.5, c7A.green, 'middle', '700'))
  // environment ground
  p.push(therm7ARect(60, 176, 340, 34, c7A.panelA, c7A.teal, 1.8, 6))
  p.push(therm7ATxt(230, 198, 'the environment ground: 300 K, 100 kPa (the dead state)', 10.5, c7A.tealInk, 'middle', '700'))
  // the payout arrow
  p.push(therm7AArrow(390, 80, 390, 170, c7A.orange, 2.8))
  p.push(therm7ATxt(420, 120, 'the stairs', 10.5, c7A.orange, 'middle', '700'))
  p.push(therm7ATxt(420, 136, 'pay at most', 10.5, c7A.orange, 'middle', '700'))
  p.push(therm7ATxt(420, 152, 'the exergy', 10.5, c7A.orange, 'middle', '700'))
  p.push(therm7ATxt(230, 236, 'the dead state is the zero of the work-potential scale — F1', 11, c7A.ink, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F2 — the useful-work split bar: 60 = 20 atmosphere share + 40 useful
function therm7AFig2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The useful-work split: the piston hands over 60 kilojoules, the atmosphere keeps a 20 kilojoule share for its own push, and only 40 kilojoules are useful." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 184, '#fffdf5', c7A.sep, 1.4, 10))
  p.push(therm7ATxt(230, 32, 'piston work W = 60 kJ', 12, c7A.ink, 'middle', '700'))
  // the full bar
  p.push(therm7ARect(80, 52, 300, 40, c7A.white, c7A.ink, 2, 6))
  p.push(therm7ARect(80, 52, 100, 40, c7A.panelA, c7A.amber, 1.8, 6))
  p.push(therm7ARect(180, 52, 200, 40, c7A.green, c7A.ink, 1.8, 6))
  p.push(therm7AWht(280, 78, '40 kJ useful', 13))
  p.push(therm7ATxt(130, 110, 'atmosphere share', 10.5, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(130, 124, 'W_surr = 20 kJ', 10.5, c7A.amber, 'middle', '700'))
  p.push(therm7ATxt(280, 110, 'yours to use', 10.5, c7A.ink, 'middle', '700'))
  p.push(therm7ALine(80, 136, 380, 136, c7A.sep, 1.6, '5 4'))
  p.push(therm7ATxt(230, 158, 'F2: the push the atmosphere does for free is never yours to claim', 11, c7A.tealInk, 'middle', '700'))
  p.push(therm7ATxt(230, 178, '60 kJ delivered − 20 kJ surroundings work = 40 kJ useful', 11, c7A.ink, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F3 — the exergy-anergy bands for 900 kJ at 600/400/350 K
function therm7AFig3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three grade bands: the same 900 kilojoules carries 450 kilojoules of exergy at 600 kelvin, 225 at 400 kelvin and 128.6 at 350 kelvin, with the anergy share growing as the grade falls." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 234, '#fffdf5', c7A.sep, 1.4, 10))
  const bars = [
    { x: 80, top: 60, ex: 60, label: '600 K', exV: '450', anV: '450' },
    { x: 200, top: 130, ex: 30, label: '400 K', exV: '225', anV: '675' },
    { x: 320, top: 168, ex: 18, label: '350 K', exV: '128.6', anV: '771.4' },
  ]
  for (const b of bars) {
    p.push(therm7ARect(b.x, b.top, 70, b.ex, c7A.green, c7A.ink, 1.8, 4))
    p.push(therm7AWht(b.x + 35, b.top + b.ex / 2 + 4, b.exV, 12))
    p.push(therm7ARect(b.x, b.top + b.ex, 70, 160 - (b.top - 60) - b.ex, c7A.panelA, c7A.amber, 1.6, 4))
    p.push(therm7ATxt(b.x + 35, 160 + 64, b.anV, 11, c7A.ink, 'middle', '700'))
    p.push(therm7ATxt(b.x + 35, 236, b.label, 11.5, c7A.ink, 'middle', '700'))
  }
  p.push(therm7ALine(60, 220, 410, 220, c7A.ink, 2))
  p.push(therm7ATxt(230, 26, 'the same 900 kJ of heat, three grades', 12, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(46, 70, 'exergy', 10.5, c7A.green, 'middle', '700'))
  p.push(therm7ATxt(46, 130, 'anergy', 10.5, c7A.amber, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F4 — the rigid-tank term waterfall: +71.8, −63.14, +51.84 → 60.5
function therm7AFig4(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The rigid-tank exergy waterfall: the stored-energy term adds 71.8, the atmosphere displacement term takes away 63.14, the unavailable-heat term gives back 51.84, and the exergy lands at 60.5 kilojoules per kilogram." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 234, '#fffdf5', c7A.sep, 1.4, 10))
  // zero line
  p.push(therm7ALine(50, 130, 410, 130, c7A.sep, 1.6, '5 4'))
  p.push(therm7ATxt(40, 134, '0', 11, c7A.ink, 'middle'))
  // term 1 up
  p.push(therm7ARect(80, 58, 76, 72, c7A.panelB, c7A.green, 1.8, 6))
  p.push(therm7ATxt(118, 50, '+71.8', 12, c7A.green, 'middle', '700'))
  p.push(therm7ATxt(118, 146, 'stored', 10, c7A.ink, 'middle', '700'))
  // term 2 down
  p.push(therm7ARect(180, 130, 76, 52, c7A.panelA, c7A.red, 1.8, 6))
  p.push(therm7ATxt(218, 196, '−63.14', 12, c7A.red, 'middle', '700'))
  p.push(therm7ATxt(218, 146, 'P0v push', 10, c7A.ink, 'middle', '700'))
  // term 3 up
  p.push(therm7ARect(280, 88, 76, 42, c7A.panelB, c7A.orange, 1.8, 6))
  p.push(therm7ATxt(318, 80, '+51.84', 12, c7A.orange, 'middle', '700'))
  p.push(therm7ATxt(318, 146, 'T0s lack', 10, c7A.ink, 'middle', '700'))
  // result bar
  p.push(therm7ARect(360, 98, 44, 32, c7A.green, c7A.ink, 1.8, 6))
  p.push(therm7AWht(382, 118, '60.5', 11.5))
  p.push(therm7ATxt(230, 226, 'φ = 71.8 − 63.14 + 51.84 = 60.5 kJ/kg — the three-term ladder (F4)', 11, c7A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F5 — the flow-vs-nonflow bridge: φ 60.5 + v(P−P0) 91.84 = ψ 152.3
function therm7AFig5(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The flow bridge: the nonflow exergy bar of 60.5 plus the pressure bridge of 91.84 equals the flow exergy of 152.3 kilojoules per kilogram." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 194, '#fffdf5', c7A.sep, 1.4, 10))
  p.push(therm7ARect(60, 60, 110, 44, c7A.panelB, c7A.amber, 1.8, 6))
  p.push(therm7ATxt(115, 88, 'φ = 60.5', 12, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(115, 124, 'kept in the tank', 10, c7A.ink, 'middle'))
  p.push(therm7ATxt(190, 86, '+', 16, c7A.ink, 'middle', '700'))
  p.push(therm7ARect(210, 60, 130, 44, c7A.panelA, c7A.orange, 1.8, 6))
  p.push(therm7ATxt(275, 88, 'v(P − P0) = 91.84', 11.5, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(275, 124, 'the flow bridge', 10, c7A.ink, 'middle'))
  p.push(therm7ATxt(355, 86, '=', 16, c7A.ink, 'middle', '700'))
  p.push(therm7ARect(370, 60, 70, 44, c7A.green, c7A.ink, 1.8, 6))
  p.push(therm7AWht(405, 88, '152.3', 13))
  p.push(therm7ATxt(405, 124, 'ψ flow', 10, c7A.ink, 'middle'))
  p.push(therm7ATxt(230, 166, 'F5: a stream can push as well as carry — the P0v term rides inside h', 11, c7A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S1 — E1.1 solution figure: the 60/20/40 split with the ladder read
function therm7AS1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E1.1 drawn: the 60 kilojoule delivery splits into the 20 kilojoule atmosphere share and the 40 kilojoule useful remainder." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 194, '#fffdf5', c7A.sep, 1.4, 10))
  p.push(therm7ARect(70, 48, 320, 44, c7A.white, c7A.ink, 2, 6))
  p.push(therm7ARect(70, 48, 106, 44, c7A.panelA, c7A.amber, 1.8, 6))
  p.push(therm7ARect(176, 48, 214, 44, c7A.green, c7A.ink, 1.8, 6))
  p.push(therm7AWht(283, 76, '40 kJ useful', 13))
  p.push(therm7ATxt(123, 76, '20', 12, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(123, 108, 'atmosphere', 10, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(230, 140, 'W_surr = 100 × 0.2 = 20 kJ', 11, c7A.amber, 'middle', '700'))
  p.push(therm7ATxt(230, 160, 'W_useful = 60 − 20 = 40 kJ', 11, c7A.green, 'middle', '700'))
  p.push(therm7ATxt(230, 186, 'S1: the split is the whole exercise', 10.5, c7A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S2 — E1.2 solution figure: the 450/450 band
function therm7AS2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E1.2 drawn: 900 kilojoules at 600 kelvin splits evenly into 450 kilojoules of exergy and 450 kilojoules of anergy." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 194, '#fffdf5', c7A.sep, 1.4, 10))
  p.push(therm7ARect(130, 44, 200, 50, c7A.green, c7A.ink, 1.8, 6))
  p.push(therm7AWht(230, 74, 'exergy 450 kJ', 13))
  p.push(therm7ARect(130, 94, 200, 50, c7A.panelA, c7A.amber, 1.8, 6))
  p.push(therm7ATxt(230, 124, 'anergy 450 kJ', 12.5, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(230, 40, '900 kJ at T = 600 K, T0 = 300 K', 12, c7A.ink, 'middle', '700'))
  p.push(therm7ATxt(230, 166, 'X = 900 × (1 − 300/600) = 450 kJ', 11.5, c7A.green, 'middle', '700'))
  p.push(therm7ATxt(230, 186, 'S2: the even split marks the 600 K grade against a 300 K world', 10.5, c7A.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S3 — E3.1 solution figure: the full ladder with the 2 kg total
function therm7AS3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E3.1 drawn: the three term ladder lands at 60.5 kilojoules per kilogram, and the whole 2 kilogram tank carries 121 kilojoules of exergy." font-family="${f7A}">`)
  p.push(therm7ARect(8, 8, 444, 214, '#fffdf5', c7A.sep, 1.4, 10))
  p.push(therm7ATxt(230, 34, 'the tank ladder, rung by rung', 12, c7A.ink, 'middle', '700'))
  const rungs = [
    { x: 60, w: 130, label: 'u − u0 = +71.8', fill: c7A.panelB, stroke: c7A.green, color: c7A.green },
    { x: 200, w: 110, label: 'P0v = −63.14', fill: c7A.panelA, stroke: c7A.red, color: c7A.red },
    { x: 320, w: 110, label: '−T0s = +51.84', fill: c7A.panelB, stroke: c7A.orange, color: c7A.orange },
  ]
  for (const rr of rungs) {
    p.push(therm7ARect(rr.x, 54, rr.w, 36, rr.fill, rr.stroke, 1.6, 6))
    p.push(therm7ATxt(rr.x + rr.w / 2, 76, rr.label, 10.5, rr.color, 'middle', '700'))
  }
  p.push(therm7AArrow(230, 100, 230, 126, c7A.ink, 2.2))
  p.push(therm7ARect(150, 132, 160, 34, c7A.green, c7A.ink, 1.8, 6))
  p.push(therm7AWht(230, 154, 'φ = 60.5 kJ/kg', 12.5))
  p.push(therm7AArrow(230, 172, 230, 188, c7A.ink, 2.2))
  p.push(therm7ATxt(230, 202, '× 2 kg → 121.0 kJ in the whole tank', 11.5, c7A.green, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const therm7ABlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'Two cookies sit on the plate. Same size. One is chocolate and one is foam. Same size, very different worth. Energy has the same trick. Two bundles can carry the same joules and still be worth very different amounts of work. This lesson gives that worth a name and a number.' },
  { kind: 'para', text: 'Chapter 6 priced the DIRECTION of heat and the growth of entropy. It told you which way things go on their own. This chapter prices the QUALITY of energy. It answers the question every engineer must ask before building anything: how much work can this energy actually pay out, at best, ever?' },
  { kind: 'para', text: 'Direction was chapter 6\u2019s whole story: the arrow of time, the inequality, the growth of entropy. This chapter asks the question that comes AFTER the arrow. Of all the energy flowing that way, how much can be caught as work? Direction settles the path; value prices the cargo. The two together are the whole second-law story.' },
  { kind: 'para', text: 'The old word for this property is availability. Power-plant engineers priced it for a century before the newer name arrived, and every exam paper still says availability. We will use exergy in this book, but keep both names in one pocket \u2014 same property, same arithmetic, older label. When a question says available energy, it means exactly what this lesson computes.' },
  { kind: 'heading', text: 'The Question Every Energy Source Answers' },
  { kind: 'para', text: 'A geothermal well is found. The explorers first count the joules inside it. But the joules alone decide nothing. What decides the power plant is the work potential — the most useful work the source can ever give up. That is the idea of this whole chapter, and F1 draws it as a ladder.' },
  { kind: 'para', text: 'Call that best-payout property exergy — a word you will meet formally in a moment. Exergy is also called the availability, or the available energy. Three names, one idea: the maximum useful work a system can deliver as it settles into complete balance with its surroundings.' },
  { kind: 'callout', tone: 'definition', title: 'The dead state', text: 'A system is said to be in the dead state when it is in thermodynamic equilibrium with the environment: its temperature is the environment temperature $T_0$, its pressure is the environment pressure $P_0$, it moves at zero velocity, it sits at zero elevation, and it carries no other effects (no charge, no magnetism, no surface stretch). In this book\u2019s census the environment is fixed at $T_0 = 300$ K and $P_0 = 100$ kPa. A system at the dead state has exergy of exactly zero — it can do nothing more. In five-year-old words: the dead state is the flat floor of the playroom. A ball on the floor that matches the floor cannot roll any more, so it has no push left to give you.' },
  { kind: 'para', text: 'The environment is the zero of the scale. Every exergy number is measured RELATIVE to a chosen environment. Change the environment and you change the number — the physics does not change, but the zero point does. That is why every exam question names $T_0$ first. Read it before anything else.' },
  { kind: 'para', text: 'Pick a cold morning and the ladder climbs. Pick a hot afternoon and it sinks. The scale is glued to the environment, not to the system. This is the one idea students forget first, so say it twice: the zero point is a choice, and the choice moves every number on the scale. Write the floor at the top of your working, every single time.' },
  { kind: 'para', text: 'F1 shows the whole picture in one drawing. The hot tank stands on a high ledge at 400 K and 500 kPa. The environment ground lies at 300 K and 100 kPa. The reversible stairs between them are the very best path down. The stairs pay out at most the exergy — never a joule more.' },
  { kind: 'figure', caption: 'F1 — the dead-state ladder: the stairs from the ledge down to the environment ground pay at most the exergy', svg: therm7AFig1() },
  { kind: 'heading', text: 'Useful Work and the Atmosphere\u2019s Share' },
  { kind: 'para', text: 'Picture a classroom door with a broken spring. You push it shut and feel proud. Then you learn the wind pushed too, in the same direction. Part of your effort was never yours. Gases feel this all the time. When a system expands, it also pushes the whole atmosphere out of the way — and the atmosphere pushes back when things shrink.' },
  { kind: 'para', text: 'That share has a name and a formula. The surroundings work is $W_{surr} = P_0(V_2 - V_1)$: the environment\u2019s pressure times the volume change at the boundary. It is work done by, or against, the surroundings during the process. It is real work — but it is never useful, because the atmosphere does it for free on the way out and takes it back on the way in.' },
  { kind: 'para', text: 'The remainder is what the engineer may actually spend. The useful work is $W_{useful} = W - W_{surr}$: everything left after the atmosphere has taken its share. Keep the two books separate — a hero number that includes the atmosphere\u2019s push overstates what any machine could deliver.' },
  { kind: 'para', text: 'So the rule of the split: ask WHO does the pushing. The system pushes the piston. The atmosphere pushes the sky. Only the first is a gift you can bank. Availability questions hide this split in every expansion, which is why the P0v term will follow you through the whole chapter like a quiet landlord collecting on schedule.' },
  { kind: 'example', title: 'A piston-cylinder gas expands from 0.3 to 0.5 cubic metres against an environment at 100 kPa, delivering 60 kJ of piston work. How much of that is useful?', steps: ['Split the delivered work by who earned it.', 'Take the atmosphere\u2019s share first: $W_{surr} = P_0(V_2 - V_1) = 100 \\times (0.5 - 0.3) = 20$ kJ.', 'Now, subtract it from the delivery: $W_{useful} = 60 - 20 = 40$ kJ.', 'So, one third of the delivery was the floor\u2019s push, not the gas\u2019s gift.'], answer: 'W_useful = 40 kJ (the atmosphere\u2019s 20 kJ share is never spendable)' },
  { kind: 'figure', caption: 'F2 — the useful-work split bar: 60 kJ delivered minus the 20 kJ atmosphere share leaves 40 kJ useful', svg: therm7AFig2() },
  { kind: 'para', text: 'F2 shows the split as one bar. The amber block is the atmosphere\u2019s keep. The green block is yours. Every availability question hides a split like this somewhere — the P0v term you will meet in the tank formula is this same split, wearing a formal suit. S1 re-draws the very same split on the exercise path, so the reading never leaves you.' },
  { kind: 'para', text: 'A word on units before the ladder climbs. Exergy is an energy, so it books in kilojoules, or kilojoules per kilogram when the system is sized by mass. The T0s term carries kelvin times kilojoules per kelvin \u2014 the kelvins cancel and joules survive. Watch the units once and every later line reads clean.' },
  { kind: 'callout', tone: 'warn', title: 'The vacuum-tube hero', text: 'A sales deck claims 100 kJ of work from an expanding gas. The atmosphere\u2019s 20 kJ share rides inside that figure. Nothing illegal — but nothing spendable either. The honest claim is 80 kJ useful against a 100 kPa environment. Always ask: is the atmosphere\u2019s push inside the number?' },
  { kind: 'heading', text: 'The Exergy of Heat' },
  { kind: 'para', text: 'Heat carries work potential, but never all of it. Chapter 5 built the ceiling: the best engine between a hot reservoir at $T$ and the environment at $T_0$ reaches the Carnot fraction $1 - T_0/T$. So the MOST work any amount of heat can yield is that fraction of it. This is the grade of heat.' },
  { kind: 'equation', latex: 'X_{heat} = Q\\left(1 - \\frac{T_0}{T}\\right)', note: 'the exergy carried by heat Q delivered at constant temperature T (T in kelvin); the remainder $Q \\cdot T_0 / T$ is the anergy — the share no engine can ever reach' },
  { kind: 'para', text: 'The leftover has a name too. The anergy is the unavailable share, $Q \\cdot T_0 / T$. Energy splits forever into exergy and anergy. The two always add back to the whole: $X + anergy = Q$. Energy is conserved; exergy is not. That asymmetry is the deepest fact in this chapter, and 7.2 burns it into devices.' },
  { kind: 'example', title: 'Three reservoirs each give up 900 kJ of heat: at 600 K, at 400 K and at 350 K. Against T0 = 300 K, what is the work potential of each?', steps: ['Take the 600 K reservoir first: $X = 900 \\times (1 - 300/600) = 450$ kJ, anergy 450 kJ.', 'Now, the 400 K reservoir: $X = 900 \\times (1 - 300/400) = 225$ kJ, anergy 675 kJ.', 'Check, the 350 K reservoir: $X = 900 \\times (1 - 300/350) = 128.6$ kJ, anergy 771.4 kJ.', 'Hence, the same 900 kJ shrinks from 450 to 225 to 128.6 kJ of work potential as the grade falls.'], answer: '450 kJ, 225 kJ and 128.6 kJ of exergy — the grade ladder of heat' },
  { kind: 'figure', caption: 'F3 — the grade bands: the same 900 kJ carries 450, 225 and 128.6 kJ of exergy at 600, 400 and 350 K', svg: therm7AFig3() },
  { kind: 'para', text: 'F3 draws the ladder as three bands. Green is exergy — the part the stairs can pay. Amber is anergy — the part that must wash into the environment no matter what. Waste heat is not worthless energy; it is low-grade energy. S2 re-draws the even 600 K split for the exam path. The table keeps the census in one place.' },
  { kind: 'para', text: 'Say the 350 K row in home words. Bathwater is about 340 K. A bath holds thousands of kilojoules of heat \u2014 real energy, honest joules \u2014 and almost none of it can spin a fan. The joules are all present. The stairs from bathwater to the room are nearly flat. That is what low grade means, and no gadget will ever flatten it.' },
  { kind: 'para', text: 'The table also carries a warning inside it. The 350 K row is not a rounding accident: at 128.6 kJ the bundle has lost seven-tenths of its worth to the wash. A designer who accepts a low-grade source accepts a big anergy bill on day one. The census is the bill, printed early.' },
  { kind: 'table', caption: 'The grade ladder for Q = 900 kJ against T0 = 300 K', head: ['Source temperature', 'Exergy (kJ)', 'Anergy (kJ)', 'Exergy share'], rows: [['600 K', '450', '450', '50.0%'], ['400 K', '225', '675', '25.0%'], ['350 K', '128.6', '771.4', '14.3%']] },
  { kind: 'para', text: 'A small read to fix the formula: 600 J of heat arrives at a constant 450 K. The exergy is $600 \\times (1 - 300/450) = 200$ J. One third of the heat is worth spending; two thirds must wash to the environment. Small numbers, same law.' },
  { kind: 'para', text: 'Notice what the small read teaches. The heater is NOT weak. It is honest. It says plainly: one third of me can ever become work, and no clever design changes that. The grade is set by two temperatures and nothing else. Engineers who forget this waste money chasing work potential that was never there to begin with.' },
  { kind: 'heading', text: 'The Dead State Changes the Answer' },
  { kind: 'para', text: 'Here is the twist that catches everyone. The exergy of heat depends on the environment as much as on the source. Winter air at $T_0 = 260$ K is a colder, hungrier sink — heat becomes worth MORE. Summer air at $T_0 = 330$ K crowds the scale down. The source never changed; the zero point did.' },
  { kind: 'example', title: 'The same 900 kJ at 600 K, now against three environments: T0 = 260 K in winter, 300 K standard, 330 K in summer. What is the work potential each time?', steps: ['Split the cases by the environment first: winter, standard, summer.', 'Take the winter read: $X = 900 \\times (1 - 260/600) = 510$ kJ.', 'Now, the standard read: $X = 900 \\times (1 - 300/600) = 450$ kJ (the book\u2019s census).', 'Check, the summer read: $X = 900 \\times (1 - 330/600) = 405$ kJ.', 'Hence, winter hands out 510 kJ, summer only 405 kJ — a 45 kJ swing from the zero point alone.'], answer: '510 kJ, 450 kJ and 405 kJ — the environment sets the scale' },
  { kind: 'para', text: 'At the 400 K grade the same winter lift holds: with $T_0 = 260$ K the 900 kJ carries $900 \\times (1 - 260/400) = 315$ kJ instead of 225 kJ. Cold weather is free work potential. No machine changed. The floor moved.' },
  { kind: 'para', text: 'This is also why power plants love cold rivers and cold mornings. The plant is the same machine every day. Its availability is not. On a January night the same steam plant can clear a taller ladder, and the availability numbers move without anyone touching a bolt. The environment is a silent partner in every energy contract you will ever price.' },
  { kind: 'para', text: 'Sailors knew this long before thermodynamics named it. Trade winds are free push, and a good captain books them separately from the crew\u2019s effort. The atmosphere is the sailor\u2019s wind: always there, always pushing, never on your payroll. Availability analysis is the discipline of keeping the wind\u2019s account out of yours.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE register', text: 'The GATE 2026 ME syllabus prices the line \u201cavailability and irreversibility\u201d verbatim in Section 3. Availability questions hide two readings: the source temperature and the dead state. Read $T_0$ FIRST, then the reservoir. The grade ladder — 450 at 600 K, 225 at 400 K, 128.6 at 350 K — is the fastest instrument in this chapter\u2019s exam corner. Pin the two temperatures, read the grade, and the line falls out in one step.' },
  { kind: 'heading', text: 'Nonflow Exergy, Term by Term' },
  { kind: 'para', text: 'Now the tank. A closed system — no flow in or out — sits at some state and must settle to the dead state. What is the most useful work it can pay along the way? The answer is a state function called the nonflow exergy, and it comes in exactly three terms. The derivation builds it honestly.' },
  { kind: 'derivation', title: 'The nonflow exergy of a closed system', statement: 'Take a closed system at state 1 (per unit mass: u, v, s) and let it settle to the dead state 0 (u0, v0, s0) through a totally reversible path, exchanging heat only with the environment at T0. What is the most useful work the path can pay?', steps: [{ label: 'Only useful work counts', formula: 'W_{useful} = W - P_0(V_0 - V_1)', explanation: 'the atmosphere\u2019s displacement share $P_0 \\Delta V$ rides along with every expansion or compression; strip it off first — the reversible benchmark must be a USEFUL-work benchmark.' }, { label: 'Combine the balances on the reversible path', formula: '\\delta Q - dW = du, \\qquad \\delta Q / T_0 = ds', explanation: 'the energy balance books the heat against work and stored energy; the entropy balance on a reversible path (zero generation) prices every bit of heat at the environment temperature where it is exchanged.' }, { label: 'Eliminate the heat terms', formula: 'W_{rev,useful} = (u_1 - u_0) + P_0(v_1 - v_0) - T_0(s_1 - s_0)', explanation: 'substituting the entropy-priced heat into the energy balance removes every Q — what remains depends ONLY on the two end states, so it is a property.' }], result: '$\\phi = (u - u_0) + P_0(v - v_0) - T_0(s - s_0)$ — the nonflow exergy, in kJ/kg: the stored-energy term, the atmosphere-displacement term, and the unavailable-heat term.' },
  { kind: 'para', text: 'Read the three terms as people. The first is the system\u2019s private savings — its internal energy above the floor. The second is the rent the atmosphere charges for every metre of volume change. The third is the entropy tax: a system whose entropy sits ABOVE the floor\u2019s value has already scattered order, and $-T_0(s - s_0)$ claws that waste back off the payout.' },
  { kind: 'example', title: 'A rigid tank holds 2 kg of air at 500 kPa and 400 K. Evaluate its exergy term by term against the dead state (300 K, 100 kPa).', steps: ['Take the stored-energy term: $u - u_0 = c_v(400 - 300)$, priced at $0.718 \\times 100 = 71.8$ kJ/kg.', 'Now, the volume terms: $v = RT/P = 0.287 \\times 400/500 = 0.2296$ and $v_0 = 0.287 \\times 300/100 = 0.861$, so $P_0(v - v_0) = 100 \\times (0.2296 - 0.861) = -63.14$ kJ/kg — the tank must pay to shrink its ghost volume back to the floor.', 'Check, the entropy term: $s - s_0 = 1.005 \\ln(4/3) - 0.287 \\ln 5$, so $s - s_0 = -0.1728$ kJ/(kg·K) and $-T_0(s - s_0) = +51.84$ kJ/kg.', 'Hence, $\\phi = 71.8 - 63.14 + 51.84 = 60.5$ kJ/kg, and the whole tank holds $2 \\times 60.5 = 121.0$ kJ of work potential.'], answer: 'φ = 60.5 kJ/kg; the 2 kg tank carries 121.0 kJ' },
  { kind: 'figure', caption: 'F4 — the rigid-tank waterfall: +71.8 stored, −63.14 displacement rent, +51.84 entropy claw-back, landing at 60.5', svg: therm7AFig4() },
  { kind: 'para', text: 'F4 walks the ladder rung by rung. Notice the honest surprise: the tank\u2019s entropy sits BELOW the floor\u2019s, because the 500 kPa squeeze keeps the air more ordered than the environment. The tax term runs positive — the tank gets that order back as payout on the way down. S3 re-walks the same ladder for the exam path.' },
  { kind: 'para', text: 'A quiet word about the negative rent. It surprises everyone the first time. The tank must SHRINK its ghost volume to reach the floor, and shrinking at 100 kPa means the atmosphere does work ON the gas \u2014 work the gas cannot refuse and cannot keep. The formula books it as a negative term. Nothing is broken; the landlord simply collects in the opposite direction.' },
  { kind: 'para', text: 'The same logic prices the third term\u2019s sign. The squeezed air sits BELOW the floor\u2019s entropy, so coming up to the floor lets it scatter a little \u2014 and that scatter is paid FOR, not against. A system whose entropy sits ABOVE the floor would see the term flip negative. The formula handles both books without complaint.' },
  { kind: 'para', text: 'One more honest note. The rigid tank has no boundary to move, so no boundary work ever leaves it. Its exergy still exists — it is the work a reversible machine COULD extract while settling the tank to the floor. Potential is not the same as delivery. That is the whole spirit of this chapter.' },
  { kind: 'para', text: 'A battery holds energy you can see. The tank holds work potential you must compute. The computation is three terms, each with a story: savings, rent, and tax. Learn the stories and the formula reads itself; memorise the formula alone and every sign becomes a coin flip. The next example runs all three stories with real numbers.' },
  { kind: 'para', text: 'Keep the floor visible while the terms are priced. Every term is a comparison against the dead state \u2014 savings OVER the floor, rent AT the floor\u2019s pressure, entropy AGAINST the floor\u2019s scatter. Remove the floor and no term means anything. The dead state is not paperwork; it is the stage the whole play stands on.' },
  { kind: 'heading', text: 'Flow Exergy and the Bridge' },
  { kind: 'para', text: 'Now let the air move. A flowing stream carries its exergy differently: it can push on a turbine blade as well as carry stored energy. The stream\u2019s work potential is the flow exergy $\\psi$, and its formula swaps $u$ for $h$ — the P0v bookkeeping already rides inside the enthalpy.' },
  { kind: 'equation', latex: '\\psi = (h - h_0) - T_0(s - s_0)', note: 'the flow exergy of a stream, in kJ/kg — the work a reversible turbine could take while settling the stream to the dead state; kinetic and potential terms add when they matter' },
  { kind: 'example', title: 'The same air — 400 K, 500 kPa — now flows as a stream instead of sitting in the tank. Evaluate its flow exergy and bridge the two readings.', steps: ['Take the enthalpy term: $h - h_0 = c_p(400 - 300) = 1.005 \\times 100 = 100.5$ kJ/kg.', 'Now, the entropy term is unchanged by the switch: $-T_0(s - s_0) = +51.84$ kJ/kg, so $\\psi = 100.5 + 51.84 = 152.3$ kJ/kg.', 'Check, the bridge: $\\psi - \\phi = v(P - P_0) = 0.2296 \\times (500 - 100) = 91.84$ kJ/kg — exactly the gap between the two readings.', 'Hence, the stream is worth 152.3 where the tank was worth 60.5; the 91.84 bridge is the stream\u2019s power to push.'], answer: 'ψ = 152.3 kJ/kg; ψ − φ = v(P − P0) = 91.84 kJ/kg' },
  { kind: 'figure', caption: 'F5 — the flow bridge: φ 60.5 plus the push term 91.84 lands on ψ 152.3 for the same air', svg: therm7AFig5() },
  { kind: 'para', text: 'F5 shows the bridge as two bars that make one. Why does the stream hold so much more? Because a flowing jet at 500 kPa can keep pushing after its heat is spent — the pressure itself is work potential once the environment\u2019s price (100 kPa) is discounted. Keep the bridge formula close; 7.3\u2019s turbine uses it without ceremony.' },
  { kind: 'para', text: 'One honest extra: fast streams also carry kinetic exergy, and high ones carry gravitational exergy. Our tank air sits still, so both ride at zero here. The formulas simply add $v^2/2$ and $g z$ when the scene needs them. The three-term ladder stays the spine; speed and height are small extra rungs bolted on when the scene moves.' },
  { kind: 'para', text: 'And the bridge explains a factory habit. Engineers price compressed-air receivers by their flow exergy, not their stored heat, because the air will FLOW to the tools. Same joules, different delivery, different number. The formula you choose must match the story the energy will live \u2014 tank or stream, kept or moving.' },
  { kind: 'para', text: 'One last calibration before the exercises. The tank read 60.5 and the stream read 152.3 for the SAME state \u2014 same u, same s, same everything except the delivery story. Nothing in the gas changed. The bookkeeping changed. That is the deepest habit this chapter teaches: pick the book that matches the journey.' },
  { kind: 'para', text: 'A closing look at the whole lesson in one breath. Heat at a grade carries a spendable share; the dead state sets the zero; the split bar separates the free push from the earned work; the three-term ladder prices any closed system; the bridge converts a tank into a stream. Five instruments, one floor. Every device in 7.2 and 7.3 will be measured with exactly these five, so keep them sharp.' },
  { kind: 'para', text: 'And one quiet warning to carry. Exergy is not a property you will measure with a gauge. It is computed from other properties \u2014 u, h, s \u2014 and every computation leans on the tables and constants the earlier chapters banked. The floor stays at 300 K and 100 kPa throughout this book so the numbers stay comparable. When you meet a new T0, re-price everything from scratch.' },
  { kind: 'callout', tone: 'historical', title: 'Two names, one century', text: 'The word exergy was coined in 1956 by Zoran Rant, a Slovenian engineer who wanted a name that rhymed with energy the way entropy already did — he proposed BOTH exergy (the work potential) and anergy (the unavailable share) in the same paper. The pricing of lost work goes back further: Gouy in 1889 and Stodola in 1910 established that the lost work is proportional to the entropy generated — the law 7.2 turns into an engine. Availability, the older English name, still lives in every exam syllabus.' },
  { kind: 'terms', items: [{ term: 'exergy', def: 'The maximum useful work obtainable from a system as it reversibly comes to equilibrium with the environment; also called availability or available energy. Rant named it in 1956 so the word would rhyme with energy the way entropy already did.' }, { term: 'dead state', def: 'The state of complete thermodynamic equilibrium with the environment (T0, P0, zero velocity and elevation, no other effects); a system there has zero exergy. This book’s census fixes it at 300 K and 100 kPa.' }, { term: 'surroundings work', def: 'The work done by or against the environment at P0 during a boundary movement: W_surr = P0(V2 − V1). Never useful by itself.' }, { term: 'useful work', def: 'The delivered work minus the surroundings work — the only part an engineer can spend. — the only share an engineer may spend.' }, { term: 'anergy', def: 'The unavailable share of energy: Q·T0/T for heat at T; exergy and anergy always sum to the energy itself. Rant coined this word in the same 1956 paper as exergy — the two names were born as a pair.' }, { term: 'nonflow exergy', def: 'The closed-system work potential φ = (u − u0) + P0(v − v0) − T0(s − s0), in kJ/kg.' }, { term: 'flow exergy', def: 'The stream work potential ψ = (h − h0) − T0(s − s0); related to φ by ψ − φ = v(P − P0).' }] },
  { kind: 'para', text: 'Roman rung for the road — the three reads you will reuse most: (i) the grade ladder turns any heat bundle into its work potential; (ii) the split bar separates the atmosphere\u2019s share from the useful remainder; (iii) the three-term ladder prices any closed system against its floor.' },
  { kind: 'list', marker: 'roman', items: ['the grade ladder: X = Q(1 − T0/T) for heat at T', 'the split bar: W_useful = W − P0(V2 − V1)', 'the three-term ladder: φ = (u − u0) + P0(v − v0) − T0(s − s0)'] },
  { kind: 'para', text: 'But nothing here says the payout will actually arrive. Real paths scatter. The 900 kJ engine of chapter 6, run for real, pays 360 kJ where the stairs promised 450. The missing 90 kJ is not lost energy — it is lost WORK POTENTIAL, and it has a price tag. That price is the whole of 7.2.' },
  { kind: 'para', text: 'Take the ladder with you: every device in the rest of this book is a staircase between a state and the floor. The stairs set the ceiling. The next lesson measures how much of the ceiling the real world burns on the way down.' },
  { kind: 'para', text: 'Bring one habit with you: name the floor before you price anything. Every number in 7.2 and 7.3 hangs on T0 = 300 K and P0 = 100 kPa. Change the floor and you must re-price the world. Availability analysis is bookkeeping, and bookkeeping needs its zero written at the top of the page before the first entry.' },
  { kind: 'quiz', title: 'Check yourself before the exercises', items: [{ q: 'What single condition makes a system exergy-free by definition?', options: ['It is at the dead state — full equilibrium with the environment at T0 and P0', 'Its temperature equals 0 kelvin', 'It contains no energy at all', 'Its entropy is exactly zero', 'It is perfectly insulated from all surroundings'], answer: 0, explain: 'Exergy is measured against the chosen environment; at full equilibrium (T0 = 300 K, P0 = 100 kPa, at rest, no other effects) no further useful work can be extracted, so the work potential is exactly zero by definition. Zero kelvin is unphysical for any real system, zero energy is not required at all, and insulation does not enter the definition of equilibrium with the environment.' }, { q: 'A gas delivers 60 kJ of piston work while expanding against a 100 kPa environment. Which share of the delivery can an engine actually spend?', options: ['All 60 kJ — work is work', 'Only the 20 kJ the atmosphere contributed', 'The 100 kJ the atmosphere could supply in return', 'None — expansion work is never useful', 'The 40 kJ left after the surroundings work is stripped'], answer: 4, explain: 'The surroundings work W_surr = P0(V2 − V1) = 100 × 0.2 = 20 kJ is the atmosphere\u2019s own push, never spendable by the machine. The useful remainder is 60 − 20 = 40 kJ. Claiming all 60 kJ double-counts the free push; the 100 kJ reading confuses the atmosphere\u2019s reservoir with the delivery; and expansion work is perfectly useful once its free share is stripped.' }, { q: '900 kJ of heat is delivered at 600 K against T0 = 300 K. What is the maximum work it can ever yield?', options: ['900 kJ — heat is energy and all energy is work', '300 kJ — one third, always', '675 kJ — the anergy share', '150 kJ', '450 kJ — the Carnot-grade fraction of the bundle'], answer: 4, explain: 'The exergy of heat is Q(1 − T0/T) = 900 × (1 − 300/600) = 450 kJ, the Carnot-grade ceiling between 600 K and 300 K. Claiming the full 900 kJ would need a sink at 0 K; the 675 kJ figure belongs to the 400 K grade\u2019s anergy, and no universal one-third law exists — the grade depends on both temperatures.' }, { q: 'The same 900 kJ sits at 350 K instead of 600 K. Why is it worth less as work potential?', options: ['It carries less energy at the lower temperature', 'Heat at low temperature moves faster and escapes', 'The Carnot grade 1 − T0/T shrinks as T approaches T0, so more of the bundle must wash to the environment', 'The entropy of the source is lower', 'The anergy share shrinks'], answer: 2, explain: 'At T = 350 K the grade is 1 − 300/350 = 0.143, so the exergy is 128.6 kJ and the anergy 771.4 kJ. The ENERGY is still exactly 900 kJ — quality, not quantity, fell. A lower grade means a bigger unavailable share, and the grade falls precisely because the source now sits nearer the environment\u2019s own temperature.' }, { q: 'In the flow-exergy formula, why is there no separate P0v displacement term like the tank formula has?', options: ['Streams carry no pressure', 'The displacement bookkeeping already rides inside the enthalpy h = u + Pv', 'The term cancels twice', 'Flow exergy ignores the environment pressure', 'The term is only for liquids'], answer: 1, explain: 'The stream formula ψ = (h − h0) − T0(s − s0) hides the P0v work inside the enthalpy, which carries the u + Pv product by definition. The bridge ψ − φ = v(P − P0) = 0.2296 × 400 = 91.84 kJ/kg for the tank air makes the hidden term visible again. Streams absolutely carry pressure — that hidden push is exactly their extra worth over the same state kept in a tank.' }] },
  { kind: 'exercises', title: 'Exercises — grade the ladder yourself', sets: [{ level: 'L1', questions: [{ q: 'A gas expands from 0.3 to 0.5 cubic metres against P0 = 100 kPa and delivers 60 kJ. How much useful work remains? (exam-style)', solution: ['Split the delivery by who earned it: the system pushed the piston, the atmosphere pushed the sky.', 'Take the atmosphere\u2019s share: $W_{surr} = 100 \\times (0.5 - 0.3) = 20$ kJ — that is the rent for the boundary\u2019s two-tenths of a cubic metre.', 'Now, strip it: $W_{useful} = 60 - 20 = 40$ kJ.', 'So, one third of the delivery was the floor\u2019s push, and only the green block is bankable.'], answer: 'W_useful = 40 kJ', figures: [{ caption: 'S1 — the 60 kJ delivery splits into the 20 kJ atmosphere share and the 40 kJ useful remainder', svg: therm7AS1() }] }, { q: '900 kJ of heat arrives from a 600 K reservoir against T0 = 300 K. What is its exergy, and what is the anergy?', solution: ['Take the grade first: $1 - 300/600 = 0.5$ — the Carnot ceiling between the source and the floor.', 'Now, price the bundle: $X = 900 \\times 0.5 = 450$ kJ of work potential.', 'Check, the remainder: $900 - 450 = 450$ kJ of anergy that must wash to the environment no matter what.', 'Hence, the even split marks 600 K as a mid-grade source against this book\u2019s census floor.', 'So, the even split is the fingerprint of a 600 K source against a 300 K floor.'], answer: 'exergy 450 kJ, anergy 450 kJ', figures: [{ caption: 'S2 — E1.2 drawn: the 900 kJ bundle splits evenly into 450 kJ exergy and 450 kJ anergy at the 600 K grade', svg: therm7AS2() }] }] }, { level: 'L2', questions: [{ q: 'The same 900 kJ arrives at 400 K. What work potential survives?', solution: ['Take the grade: $1 - 300/400 = 0.25$.', 'Now, apply it: $X = 900 \\times 0.25 = 225$ kJ.', 'Hence, the anergy grows to $900 - 225 = 675$ kJ — three quarters of the bundle is now wash.', 'So, halving the grade burned exactly half the worth.', 'So, the lesson: grade falls, wash grows, energy never moves.'], answer: '225 kJ' }, { q: 'The 900 kJ arrives at 350 K instead. Read its exergy and its anergy. (exam-style)', solution: ['Take the grade: $1 - 300/350 = 0.1429$.', 'Now, apply it: $X = 900 \\times 0.1429 = 128.6$ kJ.', 'Hence, the anergy is $900 - 128.6 = 771.4$ kJ — most of the bundle is now unavailable.', 'So, a 350 K source is a gentle warmth, not a power plant.', 'So, a gentle warmth is an honest name for a 350 K source.', 'So, the census row and the arithmetic agree to the decimal.'], answer: '128.6 kJ exergy, 771.4 kJ anergy' }, { q: 'A small heater delivers 600 J of heat at a constant 450 K. What is the most work it can yield against T0 = 300 K?', solution: ['Take the grade: $1 - 300/450 = 1/3$.', 'Now, apply it: $X = 600 \\times 1/3 = 200$ J.', 'Check, the wash: $400$ J must reach the environment even in the best engine.', 'Hence, two thirds of the little bundle must wash to the environment.', 'So, the heater\u2019s honesty is its value: it prices itself before you buy.'], answer: '200 J' }] }, { level: 'L3', questions: [{ q: 'A rigid tank holds 2 kg of air at 500 kPa and 400 K (R = 0.287, cv = 0.718, cp = 1.005). Evaluate the three nonflow-exergy terms and the tank\u2019s total exergy. (exam-style)', solution: ['Take the stored term: $u - u_0 = c_v(400 - 300) = 0.718 \\times 100 = 71.8$ kJ/kg — the tank\u2019s private savings above the floor.', 'Now, the displacement rent: $v = RT/P = 0.287 \\times 400/500 = 0.2296$ and $v_0 = 0.287 \\times 300/100 = 0.861$, so $P_0(v - v_0) = 100 \\times (0.2296 - 0.861) = -63.14$ kJ/kg — the tank must pay to shrink its ghost volume back to the floor.', 'Check, the entropy claw-back: $s - s_0 = 1.005 \\ln(4/3) - 0.287 \\ln 5 = 0.2891 - 0.4619 = -0.1728$ kJ/(kg·K), so $-T_0(s - s_0) = +51.84$ kJ/kg.', 'Hence, $\\phi = 71.8 - 63.14 + 51.84 = 60.5$ kJ/kg, and the whole tank holds $2 \\times 60.5 = 121.0$ kJ of work potential.', 'So, the tank\u2019s exergy is real though it can never move a piston \u2014 potential, not delivery.'], answer: 'φ = 60.5 kJ/kg; total 121.0 kJ', figures: [{ caption: 'S3 — the tank ladder run by rung: 71.8 up, 63.14 down, 51.84 up, 60.5 per kg, 121.0 for the tank', svg: therm7AS3() }] }, { q: 'The same air (400 K, 500 kPa) flows as a stream instead of sitting in the tank. Evaluate its flow exergy.', solution: ['Take the enthalpy term: $h - h_0 = c_p(400 - 300) = 1.005 \\times 100 = 100.5$ kJ/kg.', 'Now, reuse the entropy term unchanged: $-T_0(s - s_0) = +51.84$ kJ/kg — the switch of book does not move the entropy read.', 'Hence, $\\psi = 100.5 + 51.84 = 152.3$ kJ/kg.', 'So, the stream is worth two and a half tanks of the same air.', 'So, the P0v bookkeeping rode inside h all along \u2014 the bridge only makes it visible.', 'So, the stream\u2019s worth is the tank\u2019s worth plus its power to push \u2014 book both before you promise anything.'], answer: 'ψ = 152.3 kJ/kg' }, { q: 'For the tank air, list the three nonflow terms alone — no summing — and say which one runs against the payout.', solution: ['Take the stored term: +71.8 kJ/kg, FOR the payout — the savings.', 'Now, the displacement term: −63.14 kJ/kg, AGAINST the payout — the shrink-back rent.', 'Check, the entropy term: +51.84 kJ/kg, for the payout — the squeezed air regains order on the way down.', 'Hence, only the P0v rent runs against; the other two run for it.', 'So, the three characters are savings, rent, and tax \u2014 and only the rent collects in reverse here.'], answer: '+71.8, −63.14, +51.84 kJ/kg; only the P0v rent runs against' }] }, { level: 'L4', questions: [{ q: 'A waste-heat stream is demoted: the same 900 kJ now arrives at 400 K instead of 600 K. How much work potential did the demotion burn?', solution: ['Take the 600 K grade: $X_1 = 900 \\times (1 - 300/600) = 450$ kJ.', 'Now, the 400 K grade: $X_2 = 900 \\times (1 - 300/400) = 225$ kJ.', 'Hence, the demotion burned $450 - 225 = 225$ kJ of work potential — half the original worth.', 'So, the energy books show no loss anywhere; the exergy books show a halving.', 'So, demotion is invisible to the energy books and fatal on the exergy books.'], answer: '225 kJ of work potential burned' }, { q: 'Read the anergy of the same 900 kJ bundle at both grades and verify the two shares sum to the bundle.', solution: ['Take the 600 K read: anergy $= 900 \\times 300/600 = 450$ kJ.', 'Now, the 400 K read: anergy $= 900 \\times 300/400 = 675$ kJ.', 'Check, the sums: $450 + 450 = 900$ and $225 + 675 = 900$ — energy conserved, exergy not.', 'Hence, the anergy grew by 225 kJ exactly where the exergy fell.', 'So, the identity X + A = Q is your built-in error check on every grade read.'], answer: '450 kJ and 675 kJ; both reads sum to 900 kJ' }, { q: 'A winter morning sets T0 = 260 K. What does the 900 kJ at 600 K become worth, compared with the standard census?', solution: ['Take the winter grade: $1 - 260/600 = 0.5667$.', 'Now, price it: $X = 900 \\times 0.5667 = 510$ kJ.', 'Hence, the gain over the standard 450 kJ is 60 kJ — the colder floor lifted every ladder.', 'So, no machine changed; only the zero point moved.', 'So, winter is a free upgrade \u2014 the same source, a taller ladder.'], answer: '510 kJ, up 60 kJ from the standard 450' }] }, { level: 'L5', questions: [{ q: 'A heat pump feeds on the same 600 K reservoir all year. In summer the environment climbs to T0 = 330 K. Price the work potential drop. (exam-style)', solution: ['Take the summer grade: $1 - 330/600 = 0.45$.', 'Now, price it: $X = 900 \\times 0.45 = 405$ kJ against the standard 450 kJ.', 'Hence, the hot afternoon taxed the bundle 45 kJ of work potential without touching a single joule of energy.', 'So, availability is a two-body property — bundle plus environment — and the second body changed.', 'So, the silent partner raised its price and the contract paid less.'], answer: '405 kJ; the drop is 45 kJ' }, { q: 'Prove from the two defining formulas that exergy plus anergy always reconstructs the heat bundle exactly.', solution: ['Take the exergy of heat: $X = Q(1 - T_0/T)$ — the spendable share.', 'Now, the anergy: $A = Q \\cdot T_0/T$ — the wash share.', 'Check, the sum: $X + A = Q(1 - T_0/T) + Q \\cdot T_0/T = Q$ — the identity holds for every T and T0.', 'Hence, the split is complete: nothing is double-counted and nothing is lost.', 'So, the split is complete \u2014 nothing double-counted, nothing lost.'], answer: 'X + A = Q identically' }] }, { level: 'L6', questions: [{ q: 'Essay: the dead state sets the scale. Argue from the three reads of the same 900 kJ at 600 K — T0 = 260, 300 and 330 K yielding 510, 450 and 405 kJ — why availability is a system-plus-environment property, never a system property alone.', solution: ['Take the three reads as the evidence: the source never changed, the floor did.', 'Now, the mechanism: the grade $1 - T_0/T$ contains BOTH temperatures, so the payout moves whenever either moves.', 'Check, the boundary logic: exergy is defined as the work obtainable on the path to equilibrium WITH the environment — no environment, no path, no payout.', 'Hence, the same bundle is worth 510 kJ on a winter morning and 405 kJ on a hot afternoon; any honest availability statement must pin its T0 first.', 'So, the deep habit: write the floor at the top of the page before pricing anything.'], answer: 'exergy is a two-body property: the bundle plus the chosen environment' }, { q: 'Prove the flow bridge: for the same state, ψ − φ = v(P − P0), and verify it on the tank air (φ = 60.5, ψ = 152.3).', solution: ['Take the two definitions: $\\psi = (h - h_0) - T_0(s - s_0)$ and $\\phi = (u - u_0) + P_0(v - v_0) - T_0(s - s_0)$.', 'Now, expand h: $\\psi = (u + Pv - u_0 - P_0 v_0) - T_0(s - s_0)$ and subtract φ — the u, T0s and P0v0 terms cancel.', 'Check, what survives: $\\psi - \\phi = Pv - P_0 v = v(P - P_0)$; for the tank air $0.2296 \\times 400 = 91.84 = 152.3 - 60.5$ ✓.', 'Hence, the bridge is exact and the stream\u2019s extra worth is its power to push.'], answer: 'ψ − φ = v(P − P0); 91.84 kJ/kg for the tank air' }] }] },
  { kind: 'terms', items: [{ term: 'availability', def: 'The older name for exergy — the work potential of a system or a heat bundle relative to a named environment; the word every exam syllabus uses. — and the word every GATE availability question still prints.' }, { term: 'environment (the zero)', def: 'The chosen reference at T0 and P0 against which all work potentials are measured; it fixes the zero of the exergy scale.' }, { term: 'grade of heat', def: 'The Carnot fraction 1 − T0/T of a heat bundle: the hotter the source against a fixed environment, the larger the spendable share. — the hotter the source against a fixed environment, the larger the spendable share.' }, { term: 'nonflow exergy ladder', def: 'The three-term read of a closed system: stored energy over the floor, minus the atmosphere\u2019s displacement rent, plus the entropy claw-back.' }, { term: 'the flow bridge', def: 'The identity ψ − φ = v(P − P0): the extra worth a stream holds over the same state kept in a tank.' }, { term: 'potential vs delivery', def: 'Exergy is the most a reversible path COULD pay — a rigid tank delivers no boundary work yet still holds 60.5 kJ/kg of potential.' }] },
  { kind: 'formula', name: 'Useful work', latex: 'W_{useful} = W - P_0(V_2 - V_1)', note: 'the atmosphere\u2019s push is never yours to claim — strip it first' },
  { kind: 'formula', name: 'Exergy of heat', latex: 'X_{heat} = Q\\left(1 - \\frac{T_0}{T}\\right)', note: 'the anergy is Q·T0/T; the two always sum to Q' },
  { kind: 'formula', name: 'Nonflow exergy', latex: '\\phi = (u - u_0) + P_0(v - v_0) - T_0(s - s_0)', note: 'the closed-system work potential, kJ/kg — the witness tank reads 60.5' },
  { kind: 'formula', name: 'Flow exergy', latex: '\\psi = (h - h_0) - T_0(s - s_0)', note: 'the stream\u2019s work potential; ψ − φ = v(P − P0), the witness stream reads 152.3' },
]

export const lessonTherm7A: Lesson = { id: 'therm-exergy-work-potential', number: '7.1', title: 'Exergy: the Work Potential', concepts: ['exergy', 'the dead state', 'work potential', 'useful work', 'the surroundings work', 'anergy', 'flow exergy'], objectives: ['define the dead state and say why a chosen environment is needed', 'compute the useful work after the atmosphere\u2019s share', 'price the exergy and the anergy of heat at any reservoir temperature', 'evaluate the nonflow exergy of a closed system term by term', 'evaluate the flow exergy of a stream and bridge it to the nonflow case', 'explain why the same heat is worth more in winter than in summer'], prerequisites: ['therm-carnot-ceiling', 'therm-entropy-earned-from-inequality'], sources: ['thermo-ch07-ground'], blocks: therm7ABlocks }

// F1..F5 are referenced in prose; S1..S3 ride their exercise solutions (the halo law holds everywhere)

/**
 * Thermodynamics — chapter 7 "Exergy and Irreversibility" (EXAM-GAP LANE RUN
 * 63). Seat B owns lesson 7.2 'Exergy Destroyed and Entropy Generated' only
 * (orchestrator-direct-written per the empty-death ladder after the swarm's
 * two waves returned the seat empty with nothing staged — the run-56/57/58/
 * 61/62 precedent).
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch07-wip/pin_check_thermo7.py
 * (111/111 GREEN pre-prose) governs every pinned number below; the seat engine
 * v-therm7B.ts re-asserts them over the rendered blocks.
 *
 * PALETTE LAW (seat B): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separator #fcd34d, faint dots #5eead4, white,
 * paper tint #fffdf5. NO blue, NO indigo, NO retired set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo, except plain-white
 * in-bar value labels on solid saturated fills. SVG text is PLAIN (no math
 * delimiters, no carets, no markdown); minus is U+2212. Helpers carry the
 * seat-B prefix (c7B, f7B, r7B, therm7B*) so the assembler keeps them beside
 * the other seats without collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in latex fields; plain text (SVG, table cells, headings) uses words or
 * Unicode — never a caret character.
 */

const c7B = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f7B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r7B = (n: number) => Math.round(n * 100) / 100

const therm7BTxt = (x: number, y: number, s: string, size = 12.5, color: string = c7B.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7B(x)}" y="${r7B(y)}" font-family="${f7B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid saturated fill, no halo by the audit rule
const therm7BWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r7B(x)}" y="${r7B(y)}" font-family="${f7B}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm7BLine = (x1: number, y1: number, x2: number, y2: number, color: string = c7B.ink, w = 2.4, dash?: string) =>
  `<line x1="${r7B(x1)}" y1="${r7B(y1)}" x2="${r7B(x2)}" y2="${r7B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7BRect = (x: number, y: number, w: number, h: number, fill: string = c7B.white, stroke: string = c7B.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r7B(x)}" y="${r7B(y)}" width="${r7B(w)}" height="${r7B(h)}" rx="${r7B(rad)}" ry="${r7B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c7B.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.4
  const py = ux * 4.4
  return therm7BLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r7B(x2)},${r7B(y2)} ${r7B(bx + px)},${r7B(by + py)} ${r7B(bx - px)},${r7B(by - py)}" fill="${color}"/>`
}

const therm7BBadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm7BRect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm7BTxt(x + w / 2, y + h / 2 + 4, label, 11.5, labelColor, 'middle', '700')

// F1 — the engine exergy ledger: 450 in, 360 work, 90 destroyed; the 540 rejection worth 0
function therm7BFig1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The engine exergy ledger: 450 kilojoules of exergy arrive from the hot reservoir, 360 leave as work, the 540 kilojoule rejection at the dead-state floor carries zero exergy, and the 90 kilojoule gap is destroyed." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 244, '#fffdf5', c7B.sep, 1.4, 10))
  // hot reservoir band
  p.push(therm7BRect(60, 40, 160, 34, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(140, 62, 'hot reservoir: 600 K', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BArrow(140, 78, 140, 108, c7B.orange, 2.6))
  p.push(therm7BTxt(168, 98, 'exergy in 450', 11, c7B.orange, 'middle', '700'))
  // engine box
  p.push(therm7BRect(80, 112, 120, 46, c7B.white, c7B.ink, 2, 8))
  p.push(therm7BTxt(140, 140, 'the real engine', 11, c7B.ink, 'middle', '700'))
  // work out
  p.push(therm7BArrow(200, 122, 300, 122, c7B.green, 2.8))
  p.push(therm7BTxt(340, 126, 'work 360', 11.5, c7B.green, 'middle', '700'))
  // rejection at dead floor
  p.push(therm7BArrow(140, 162, 140, 192, c7B.teal, 2.6))
  p.push(therm7BRect(60, 196, 160, 30, c7B.panelA, c7B.teal, 1.8, 6))
  p.push(therm7BTxt(140, 216, '540 kJ at 300 K = the floor', 10.5, c7B.tealInk, 'middle', '700'))
  p.push(therm7BTxt(140, 231, 'carries ZERO exergy', 10.5, c7B.red, 'middle', '700'))
  // destroyed block
  p.push(therm7BRect(280, 160, 130, 44, c7B.panelA, c7B.red, 2, 8))
  p.push(therm7BTxt(345, 188, 'destroyed 90', 12, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 246, 'F1: 450 in − 360 out = 90 burned inside the engine', 11, c7B.ink, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F2 — the two routes bar: ledger 90 vs Gouy-Stodola 300 x 0.3 = 90
function therm7BFig2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two routes to one number: the exergy ledger reads 90 kilojoules and the Gouy-Stodola route reads 300 kelvin times 0.3 kilojoules per kelvin, also 90." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 184, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BTxt(230, 34, 'two routes, one number', 12.5, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(70, 56, 140, 46, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(140, 84, '90 kJ', 14))
  p.push(therm7BTxt(140, 118, 'route 1: the ledger', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(140, 132, '450 − 360 − 0', 10.5, c7B.tealInk, 'middle'))
  p.push(therm7BRect(250, 56, 140, 46, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(320, 84, '90 kJ', 14))
  p.push(therm7BTxt(320, 118, 'route 2: Gouy-Stodola', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(320, 132, '300 K × 0.3 kJ/K', 10.5, c7B.tealInk, 'middle'))
  p.push(therm7BTxt(230, 162, 'F2: two independent books close on the same 90 kJ — the theorem proven twice', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F3 — the direct-contact exergy fall: 600 in, 300 out, 300 destroyed
function therm7BFig3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The direct-contact transfer: 1200 kilojoules fall from a 600 kelvin body to a 400 kelvin body; the exergy falls from 600 to 300 kilojoules and the lost 300 is destroyed." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 204, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BRect(60, 40, 150, 40, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(135, 64, 'hot body: 600 K', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BArrow(135, 84, 135, 116, c7B.orange, 2.6))
  p.push(therm7BTxt(180, 104, '1200 kJ falls', 11, c7B.orange, 'middle', '700'))
  p.push(therm7BRect(60, 120, 150, 40, c7B.panelA, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(135, 144, 'warm body: 400 K', 11, c7B.ink, 'middle', '700'))
  // exergy ledger right
  p.push(therm7BRect(280, 44, 60, 56, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(310, 78, '600', 12.5))
  p.push(therm7BArrow(310, 104, 310, 130, c7B.ink, 2.2))
  p.push(therm7BRect(280, 134, 60, 40, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(310, 158, '300', 12, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(280, 182, 60, 22, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(310, 197, '300 lost', 10.5, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 236, 'F3: the exergy ledger of the fall — in 600, out 300, destroyed 300', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F4 — the throttle and free-expansion destruction bars: 138.6 and 59.7 kJ/kg
function therm7BFig4(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two device bars on the same axis: the adiabatic throttle destroys 138.6 kilojoules per kilogram and the free expansion destroys 59.7, both pure losses with zero work gained." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 194, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BLine(70, 160, 420, 160, c7B.ink, 2))
  p.push(therm7BTxt(60, 164, '0', 11, c7B.ink, 'middle'))
  p.push(therm7BRect(110, 46, 90, 114, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(155, 40, '138.6', 12.5, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(155, 178, 'the throttle', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(260, 110, 90, 50, c7B.panelB, c7B.orange, 2, 6))
  p.push(therm7BTxt(305, 104, '59.7', 12.5, c7B.orange, 'middle', '700'))
  p.push(therm7BTxt(305, 178, 'free expansion', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 30, 'pure losses per kilogram of air (kJ/kg)', 11.5, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 246, 'F4: destruction with nothing to show for it — no work, no benefit', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F5 — the universe ledger: energy conserved, exergy falls by the destruction
function therm7BFig5(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The universe ledger as two columns: the energy column stays balanced at every line, while the exergy column falls by exactly the 90 kilojoules the engine destroyed." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 204, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BTxt(140, 34, 'the energy book', 12, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(340, 34, 'the exergy book', 12, c7B.ink, 'middle', '700'))
  p.push(therm7BLine(70, 44, 210, 44, c7B.sep, 1.6))
  p.push(therm7BLine(270, 44, 410, 44, c7B.sep, 1.6))
  const rows = [
    { y: 66, e: '900 in, 900 out ✓', x: '450 in, 360 out' },
    { y: 96, e: 'balanced, always', x: '90 destroyed inside' },
    { y: 126, e: 'no line moves', x: 'universe −90' },
  ]
  for (const row of rows) {
    p.push(therm7BTxt(140, row.y, row.e, 11, c7B.green, 'middle', '600'))
    p.push(therm7BTxt(340, row.y, row.x, 11, row.y === 96 ? c7B.red : c7B.ink, 'middle', '600'))
  }
  p.push(therm7BRect(270, 144, 140, 30, c7B.panelA, c7B.red, 1.8, 6))
  p.push(therm7BTxt(340, 164, 'ΔX_universe = −90 kJ', 11, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 196, 'F5: energy is conserved; exergy is consumed — the two books never lie', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S1 — E1.2 solution figure: the engine ledger 450/360/90
function therm7BS1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E1.2 drawn: the engine takes 450 kilojoules of exergy in, pays out 360 as work, and burns 90 inside." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 194, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BRect(60, 44, 130, 44, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(125, 72, 'in 450', 13))
  p.push(therm7BArrow(200, 66, 260, 66, c7B.ink, 2.2))
  p.push(therm7BRect(270, 44, 120, 44, c7B.panelB, c7B.green, 1.8, 6))
  p.push(therm7BTxt(330, 72, 'work 360', 12, c7B.green, 'middle', '700'))
  p.push(therm7BArrow(330, 92, 330, 118, c7B.ink, 2.2))
  p.push(therm7BRect(270, 122, 120, 40, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(330, 148, 'burned 90', 12, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 186, 'S1: the ledger closes — 450 = 360 + 90, nothing else escapes', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S2 — E2.1 solution figure: the contact fall 600/300/300
function therm7BS2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E2.1 drawn: exergy of 600 kilojoules enters the fall, 300 survives in the warm body, 300 is destroyed at the contact." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 194, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BRect(70, 44, 140, 40, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(140, 70, 'in 600', 13))
  p.push(therm7BArrow(220, 64, 260, 64, c7B.ink, 2.2))
  p.push(therm7BRect(270, 44, 130, 40, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(335, 70, 'out 300 (at 400 K)', 11.5, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(270, 100, 130, 40, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(335, 126, 'destroyed 300', 12, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 186, 'S2: 600 − 300 = 300 — the contact burns its own exergy, both routes agree', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S3 — E3.1 solution figure: the throttle/free-expansion bars with the GS read
function therm7BS3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E3.1 drawn: the throttle destroys 138.6 kilojoules per kilogram, the free expansion 59.7, each read two ways and agreeing." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 204, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BLine(70, 170, 420, 170, c7B.ink, 2))
  p.push(therm7BRect(110, 52, 90, 118, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(155, 46, '138.6', 12.5, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(155, 188, 'throttle', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(260, 116, 90, 54, c7B.panelB, c7B.orange, 2, 6))
  p.push(therm7BTxt(305, 110, '59.7', 12.5, c7B.orange, 'middle', '700'))
  p.push(therm7BTxt(305, 188, 'free expansion', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 30, 'the GS read: 300 K × S_gen', 11.5, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 210, 'S3: 300 × 0.4619 = 138.6 and 300 × 0.1989 = 59.7 — pure losses, both', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const therm7BBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'A wave rolls over a sandcastle. The sand is all still there — every grain accounted for. The castle is not. Energy plays the same cruel game. Chapter 7.1 priced the castle: the work potential waiting in a system or a heat bundle. This lesson is about the wave. The wave is quick and the castle took years — that ratio is the whole tragedy of irreversibility, and the lesson prices it in kilojoules.' },
  { kind: 'para', text: 'Every real process knocks down part of the castle. The energy books stay perfectly balanced — they always do. But the exergy books shrink, and the shrinkage has an exact price. That price is the subject here: exergy destroyed, the lost work, the fee that irreversibility charges on everything that actually happens. The fee is not a percentage guess — it is an exact bill, computed from the receipt chapter 6 taught you to write, at an exchange rate this lesson fixes once and forever.' },
  { kind: 'para', text: 'Here is the shape of the whole lesson before any formula. First the theorem: the receipt times the floor. Then the witness: the engine you already know, priced twice. Then the census: four devices and their fines. Then the couriers and the balance. Then the universe\u2019s book. Five stops, one straight line — and every stop hands you a number you can check two ways.' },
  { kind: 'para', text: 'The word engineers used before the modern vocabulary is irreversibility. Same idea, same number, older label. A fully reversible process destroys nothing and pays the ceiling. Every real process pays a fine between zero and everything. This lesson teaches you to read the fine precisely, not to guess it.' },
  { kind: 'heading', text: 'The Theorem That Prices the Wave' },
  { kind: 'para', text: 'Chapter 6 left a number on the table: the entropy generated, S_gen — the receipt that every irreversible process writes. Chapter 7.1 built the ladder: work potential measured against the dead state at $T_0$. One multiplication joins them, and the result is the most useful short formula in the second-law toolbox.' },
  { kind: 'callout', tone: 'definition', title: 'The Gouy-Stodola theorem', text: 'The exergy destroyed (also called the lost work or the irreversibility) is proportional to the entropy generated: $X_{dest} = T_0 S_{gen}$. The destroyed exergy is a POSITIVE quantity for any actual process, and it drops to zero only for reversible ones. In five-year-old words: every messy process writes a receipt in entropy, and the receipt is payable in work — at the rate of 300 joules of work potential per joule-per-kelvin of receipt, on this book\u2019s 300 K floor.' },
  { kind: 'para', text: 'Read the formula as a currency exchange. The receipt is written in kJ/K (entropy). The payment is demanded in kJ (work potential). The exchange rate is the environment temperature $T_0$. A hot summer day (higher T0) makes every receipt MORE expensive; a cold morning makes the same mess cheaper. The floor sets the fine.' },
  { kind: 'para', text: 'Notice what the exchange rate does NOT depend on. Not the process pressure. Not the working fluid. Not the engine\u2019s cleverness. One number only: the environment temperature. That is why two engineers on different continents can price the same receipt identically \u2014 the floor is public, printed at the top of every availability table.' },
  { kind: 'para', text: 'This is why the theorem matters for design. Two engines can burn the same fuel and deliver the same work, yet one may be quietly destroying far more work potential per second. The energy books cannot see the difference. The Gouy-Stodola read can. F1 walks the difference through the chapter\u2019s witness engine. The audit that finds the biggest fine per second is the audit that pays for itself first.' },
  { kind: 'para', text: 'One caution before the witness runs. The word destroyed does not mean the exergy vanished from the universe. It means it LOST ITS RANK — converted from the kind that pushes turbines to the kind that only warms. The energy books never register a difference. Only the exergy books do. That is why a plant can pass every energy audit and still bleed worth all day long.' },
  { kind: 'figure', caption: 'F1 — the engine exergy ledger: 450 kJ of exergy in, 360 out as work, 90 burned inside, the 540 kJ rejection riding the dead floor for free', svg: therm7BFig1() },
  { kind: 'heading', text: 'Two Routes to the Same 90' },
  { kind: 'para', text: 'The witness engine is an old friend. Chapter 6 built it reversible: 900 kJ in from a 600 K reservoir, 450 kJ out as work, 450 kJ rejected to a 300 K floor, every ledger closing at zero. Now let the same engine run for real at $\u03b7 = 0.4$: it still takes 900 kJ but delivers only 360 kJ, rejecting 540 kJ to the same floor. Follow the exergy, not the energy. The receipt it writes this time is the chapter 6 figure — 0.3 kJ/K — and this lesson converts it at the floor rate: a new currency, a new kind of pain. Chapter 7.1 priced its ceiling at 450 kJ; this lesson watches the real machine walk away from that ceiling and counts the walk.' },
  { kind: 'example', title: 'The real engine: 900 kJ from a 600 K reservoir, 360 kJ of work delivered, 540 kJ rejected at 300 K (T0 = 300 K). Price the destruction two independent ways.', steps: ['Take the exergy ledger first. Exergy in: $900 \\times (1 - 300/600) = 450$ kJ.', 'Now, price the exit streams: the work leaves as pure exergy (360 kJ); the 540 kJ rejection at the dead-state temperature carries $540 \\times (1 - 300/300) = 0$ — rejection AT the floor is exergy-free.', 'Check, the ledger: $X_{dest} = 450 - 360 - 0 = 90$ kJ.', 'Hence, the Gouy-Stodola route: $S_{gen} = 0.3$ kJ/K (the chapter 6 pin) gives $X_{dest} = 300 \\times 0.3 = 90$ kJ — the two books agree to the kilojoule.'], answer: 'X_dest = 90 kJ by both routes; the reversible benchmark was 450 kJ' },
  { kind: 'figure', caption: 'F2 — two routes, one number: the ledger read and the Gouy-Stodola read both close on 90 kJ', svg: therm7BFig2() },
  { kind: 'para', text: 'F2 draws the agreement as two bars of equal height. S1 keeps the engine ledger drawing for the exercise path, so the closing stays visible. Why insist on two routes? Because each catches different mistakes. The ledger route catches wrong reservoir temperatures; the theorem route catches wrong entropy receipts. When two independent books close on the same 90, the number is trustworthy. That habit — verify by two routes — is worth more than any single formula in this chapter. Two independent books, one closed sum — the drawing is the theorem made visible.' },
  { kind: 'para', text: 'The two-route habit also explains why the theorem is safe to trust. It was never a definition someone chose; it is a THEOREM two people proved from the balances — Gouy in 1889 and Stodola in 1910, working independently across a twenty-year gap. When two derivations from different corners land on one formula, the formula stops being an opinion.' },
  { kind: 'para', text: 'One more honest read from the same engine. The reversible version of the SAME task would have delivered 450 kJ. The real one delivers 360. The gap is exactly the 90 kJ of destruction: $W_{rev} - W_{actual} = X_{dest}$. The destroyed exergy is not somewhere else — it is the very work the reversible twin would have paid and the real engine never did. The twin is not a fantasy machine; it is the same engine with every receipt set to zero — a bookkeeping twin, not a physical one, and exactly as useful.' },
  { kind: 'para', text: 'The gap also answers a question students ask quietly: where exactly does the 90 go? Nowhere visible. It stays inside the engine\u2019s streams as a hair of extra temperature spread through the rejection — real energy with no gradient left. The twin\u2019s extra 90 kJ would have been a clean, spinning shaft output. The difference between spin and warmth is the whole subject of this lesson.' },
  { kind: 'derivation', title: 'Why the gap equals T0 times the entropy generated', statement: 'Run the same end states through two machines: a totally reversible one and the real one, both exchanging heat with the same reservoirs. Show that the real machine\u2019s shortfall in useful work is exactly $T_0 S_{gen}$.', steps: [{ label: 'Write both energy balances', formula: 'W_{rev} - W_{actual} = (\\sum Q_k^{rev} - \\sum Q_k) ', explanation: 'with the same end states, the stored-energy terms cancel between the two machines, leaving only the difference in the heat drawn from the reservoirs and the work delivered.' }, { label: 'Convert the heat difference with the reservoir entropies', formula: '\\sum Q_k^{rev} - \\sum Q_k = T_0 \\left( \\sum \\frac{Q_k^{rev}}{T_k} - \\sum \\frac{Q_k}{T_k} \\right)', explanation: 'multiplying each reservoir term by T0/T_k converts the entropy-book difference into work units — and the entropy books differ by exactly S_gen, since the reversible machine writes no receipt.' }, { label: 'Close the gap', formula: 'W_{rev} - W_{actual} = T_0 S_{gen}', explanation: 'the real machine\u2019s shortfall in useful work equals the floor temperature times the entropy receipt — which is precisely the destroyed exergy.' }], result: '$W_{rev} - W_{actual} = X_{dest} = T_0 S_{gen}$ — the gap between the best and the actual is the receipt times the floor.' },
  { kind: 'heading', text: 'The Census of Destruction' },
  { kind: 'para', text: 'The theorem turns every entropy receipt from chapter 6 into a work bill. The table below is the chapter\u2019s census: four processes, their receipts, and the fines they owe. Each row was computed at the 300 K floor. Read down the right column and feel the scale of the waste.' },
  { kind: 'para', text: 'The census rows are not exotic. They are the ordinary furniture of any plant: one engine, one pipe transfer, one valve, one burst partition. The fines are not exotic either. That is the point. Destruction is not an accident of bad design; it is the default tax on being real. Good design only lowers the rate.' },
  { kind: 'table', caption: 'The destruction census at T0 = 300 K (receipts from chapter 6)', head: ['Process', 'S_gen (kJ/K)', 'X_dest = T0 S_gen', 'Comment'], rows: [['the real engine (900/540)', '0.3', '90 kJ', 'the reversible twin would have paid 450'], ['direct contact 600 → 400 K', '1.0', '300 kJ', 'the biggest fine in this census'], ['adiabatic throttle of air', '0.4619 per kg', '138.6 kJ/kg', 'pure loss, zero work gained'], ['free expansion doubling', '0.1989 per kg', '59.7 kJ/kg', 'the gas does nothing useful']] },
  { kind: 'example', title: '1200 kJ of heat passes by direct contact from a 600 K body to a 400 K body. Price the destruction both ways.', steps: ['Take the exergy ledger. In: $1200 \\times (1 - 300/600) = 600$ kJ.', 'Now, the warm body receives at 400 K: $1200 \\times (1 - 300/400) = 300$ kJ — it keeps half.', 'Check, the ledger: $600 - 300 = 300$ kJ destroyed at the contact.', 'Hence, the theorem route: $S_{gen} = 1.0$ kJ/K (the chapter 6 pin) gives $300 \\times 1.0 = 300$ kJ ✓ — the biggest fine in the census, charged for nothing but temperature mismatch.'], answer: 'X_dest = 300 kJ both routes; the 400 K body still holds 300 kJ of exergy' },
  { kind: 'figure', caption: 'F3 — the direct-contact exergy fall: 600 in, 300 kept by the warm body, 300 destroyed at the contact', svg: therm7BFig3() },
  { kind: 'para', text: 'F3 shows the fall as a small bar chart of worth, not energy. Nothing illegal happened. No joule went missing. But 300 kJ of work potential burned at the interface, silently, in a transfer that the first law calls perfectly efficient. If this example feels unfair, good — that discomfort is the second law doing its job. S2 re-draws the same fall for the exercise path.' },
  { kind: 'para', text: 'And the discomfort has a design moral. Any time heat moves across a large temperature gap, the contact burns worth. The cure is staging: move the heat in small steps through many small gaps, and the total fine shrinks. Nature never stages; engineers can. That choice is worth real money, and the census is how you count it.' },
  { kind: 'para', text: 'The same staging logic prices the exchanger. A hot stream at a big gap above the cold one burns worth across every wall it touches. Bring the streams closer in temperature and the fine falls — but the exchanger grows bigger and dearer. Every heat-exchanger design is that trade, priced in exergy.' },
  { kind: 'callout', tone: 'warn', title: 'Not lost — repurposed into disorder', text: 'The 300 kJ is not \u201clost energy\u201d; it still exists as extra disorder shared by the two bodies. But no engine on Earth can reassemble it into work. The first law says nothing was lost. The second law says something was destroyed. Both are right — they are different books, and 7.3 will teach you to always ask WHICH book a number comes from.' },
  { kind: 'heading', text: 'Exergy Transfer: Heat, Work and Mass' },
  { kind: 'para', text: 'Before balancing devices, name the three couriers. Heat carries exergy in the amount $(1 - T_0/T)Q$ — the grade read from 7.1. Work carries its entire useful self as exergy — every kJ of useful shaft work is a kJ of work potential. Mass carries the flow exergy $\u03c8 = (h - h_0) - T_0(s - s_0)$ from 7.1\u2019s bridge.' },
  { kind: 'para', text: 'With the couriers named, every device becomes a small accounting office: exergy arrives by heat, work and mass; exergy leaves the same three ways; and whatever fails to leave was destroyed inside. That is the exergy balance — the energy balance\u2019s stricter twin. The chapter\u2019s operating form pins the destruction term. The office metaphor is exact: exergy in by the three couriers, exergy out by the same three, and the till shortage is the destruction — counted, priced, and non-negotiable.' },
  { kind: 'equation', latex: '\\Delta X_{system} = \\sum_k \\left(1 - \\frac{T_0}{T_k}\\right) Q_k - W_{useful} - X_{dest}', note: 'the exergy balance of a closed system: exergy transferred by heat and useful work, minus the destruction; control volumes add the mass-courier terms ψ in and ψ out on both sides' },
  { kind: 'para', text: 'The balance has one absolute corollary, and it deserves its own name. The decrease-of-exergy principle: for the universe — the system plus its environment combined — the exergy CHANGE is exactly minus the destruction. $\\Delta X_{universe} = -X_{dest}$, always negative or zero. Energy in the universe is constant; exergy in the universe only ever falls. F5 draws the two books side by side.' },
  { kind: 'para', text: 'For example, the couriers in one run: (i) heat arrives at the hot face carrying its grade; (ii) work leaves through the shaft carrying all of its useful self; (iii) mass crosses the boundary carrying the stream\u2019s worth from 7.1\u2019s bridge. Three couriers, one currency, one balance.' },
  { kind: 'list', marker: 'roman', items: ['heat carries $(1 - T_0/T)Q$ \u2014 the grade read from 7.1', 'work carries its full useful self \u2014 a kJ of useful work is a kJ of work potential', 'mass carries $\\psi = (h - h_0) - T_0(s - s_0)$ \u2014 the stream\u2019s worth'] },
  { kind: 'figure', caption: 'F5 — the universe ledger: the energy book never moves, the exergy book falls by exactly the destruction', svg: therm7BFig5() },
  { kind: 'para', text: 'The asymmetry is the teeth of the second law. Energy is eternal but not democratic: once a kJ of exergy is destroyed, the universe has one fewer kJ of work potential FOREVER. No engine can un-burn it. That is why engineers count exergy the way accountants count cash — cautiously, because it only goes down.' },
  { kind: 'callout', tone: 'insight', title: 'Why the environment\u2019s rejection is free', text: 'The witness engine rejects 540 kJ AT 300 K — exactly the dead-state temperature — and that rejection carries ZERO exergy. Rejecting heat AT T0 costs no work potential, because a reservoir at T0 can never run an engine against itself. The lesson for design: if you must reject, reject at the floor. Every degree of rejection temperature above T0 carries exergy away that your plant paid for. The rejection pipe is the plant’s cheapest exergy drain — and its most respectable one.' },
  { kind: 'heading', text: 'Devices Priced' },
  { kind: 'para', text: 'Now the census comes alive, device by device. First the throttle: air at 500 kPa squeezes through a valve to 100 kPa, no heat, no work, ideal gas so the temperature does not move. Chapter 6 wrote its receipt: $S_{gen} = R \u005cln 5 = 0.4619$ kJ/(kg·K). The theorem prices it: $300 \u00d7 0.4619 = 138.6$ kJ/kg of work potential burned inside a valve. Each device below gets the same treatment: the receipt from chapter 6, the theorem read, and one honest sentence about what the plant got for the money.' },
  { kind: 'example', title: 'The adiabatic throttle drops air from 500 to 100 kPa. Show the destruction two ways and say what the plant got for it.', steps: ['Take the theorem route first: $S_{gen} = 0.4619$ kJ/(kg·K), so $x_{dest} = 300 \u00d7 0.4619 = 138.6$ kJ/kg.', 'Now, the exergy route: the flow exergy falls by $T_0(s_2 - s_1) = 300 \u00d7 0.4619 = 138.6$ kJ/kg — with zero heat, zero work and unchanged enthalpy, the whole drop is destruction.', 'Check, the two routes agree to the decimal.', 'Hence, the plant got NOTHING: no work, no benefit — the valve burned 138.6 kJ/kg of work potential for the privilege of a pressure drop it could have taken through a turbine.'], answer: 'x_dest = 138.6 kJ/kg; a pure loss with zero benefit' },
  { kind: 'para', text: 'Second, the free expansion. A partition bursts, the gas doubles its volume into vacuum, nothing pushes anything. The receipt was $R \u005cln 2 = 0.1989$ kJ/(kg·K), so the fine is $59.7$ kJ/kg. F4 puts the two pure losses on one axis — the throttle\u2019s bar towers over the free expansion\u2019s, but neither earned a millijoule of work. S3 re-bars the two pure losses with their theorem reads for the exercise path.' },
  { kind: 'para', text: 'A word on the receipt rate\u2019s units. Power destroyed over the floor temperature gives kW/K — the receipt written per second. Multiply by hours and the rate becomes the year\u2019s bill. The units walk from the second of the process to the fiscal year without changing their meaning: entropy written, worth paid.' },
  { kind: 'figure', caption: 'F4 — the pure-loss bars: the throttle burns 138.6 kJ/kg and the free expansion 59.7, both with nothing to show', svg: therm7BFig4() },
  { kind: 'para', text: 'Third, the rotating losses. A gearbox takes 10 kW in and gives 9.5 kW out, steady, everything at the 300 K floor. The missing half-kilowatt is exergy destruction: $0.5$ kW of work potential converted to warm metal. The receipt rate is $0.5/300 = 1.667$ W/K. Small numbers, honest book: the gearbox warms the room at the cost of 0.5 kW of forever-lost work. Touch the warm casing and you are touching the fine — the second law made warm to the hand.' },
  { kind: 'example', title: 'A heat exchanger passes 120 kW of exergy out of a hot stream and delivers 85 kW into a cold stream. Price the destruction and the receipt rate.', steps: ['Take the exergy ledger: $X_{dest} = 120 - 85 = 35$ kW destroyed inside the exchanger walls.', 'Now, the receipt rate: $S_{gen} = 35/300 = 0.1167$ kW/K at the 300 K floor.', 'Check, the units: kW over kelvin is kW/K — the receipt book in the right currency.', 'Hence, a fifth of the hot stream\u2019s worth burns across the wall — the classic price of temperature mismatch in industry.'], answer: 'X_dest = 35 kW; S_gen rate = 0.1167 kW/K' },
  { kind: 'para', text: 'Fourth, the long game. A mixing plant destroys 45 kW of exergy, every hour of every shift. Over a 2000-hour year that is $45 \u00d7 2000 = 90{,}000$ kWh — ninety megawatt-hours of work potential burned in one machine in one year. Destruction looks small on any single page and enormous on the year\u2019s ledger. That is why plants audit exergy, not just energy.' },
  { kind: 'para', text: 'The year ledger also explains a puzzling habit of old plants: why engineers fussed so much over small drips and hot flanges. A persistent 2 kW loss is only 2 kW on the daily sheet — but 2 kW × 8000 hours is 16 MWh a year of forever-lost work. The exergy audit makes the quiet fines loud.' },
  { kind: 'para', text: 'And the audit has a direction. Rank the devices by destruction and the top row is where the money goes. Fixing the top row buys back the most work potential per engineering hour. Fixing the bottom row is decoration. The census is not just honest — it is a priority queue.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE register', text: 'The GATE 2026 ME syllabus prices \u201cavailability and irreversibility\u201d verbatim. The two fastest instruments are exactly this lesson\u2019s: the engine ledger (450 in, 360 out, 90 destroyed — two routes agreeing) and the throttle\u2019s 138.6 kJ/kg (the receipt 0.4619 times the floor 300). Both are one-line answers once the two books are in your hands.' },
  { kind: 'heading', text: 'The Universe\u2019s Book' },
  { kind: 'para', text: 'Bring the census back to the biggest picture. Every row of the table is a permanent sale: work potential converted to disorder, never to be reassembled. The universe\u2019s exergy falls by the destruction of every process, everywhere, always. Energy is the conserved book; exergy is the falling one. Both are honest; they simply answer different questions. The rows repeat at every scale — a valve, a plant, a planet — and the fine always lands the same way: warmth where spin used to be possible. The fall is the price of everything happening at all — a tax the universe cannot repeal, only rate.' },
  { kind: 'para', text: 'This is also why the chapter refuses to call the destroyed exergy \u201clost energy\u201d. Nothing is lost. The 90 kJ of the witness engine warms the rejection stream\u2019s disorder. The 138.6 kJ/kg of the throttle warms the valve. The books balance. What is destroyed is a KIND of energy — the kind that pushes turbines — and that kind is finite in every closed corner of the universe. The refusal is not pedantry: calling it lost energy invites the fantasy that a clever machine might find it again, and that fantasy has a name — the second-law perpetual motion the registry bans.' },
  { kind: 'para', text: 'The design habit falls straight out of the books. When an engineer must spend a budget, the biggest X_dest is the best target: destruction marks exactly where the work potential leaks. A first-law audit points at energy flows. An exergy audit points at mistakes. 7.3 turns that habit into a single honest number per device. That is also why the lesson keeps two books side by side on every figure: the falling book is the interesting one, and the flat one is the decoy.' },
  { kind: 'para', text: 'And one bridge to the next lesson: every destruction number here becomes a second-law efficiency there. The engine that burns 90 of its 450 sits at $360/450 = 0.8$ on the honesty scale. The census rows become the honesty rows. The wave that knocked the castle down gets priced as a fraction. The census rows turn into honesty rows, the fines turn into shares, and the device you could not help becomes the device you can finally grade.' },
  { kind: 'para', text: 'Keep the two-route reflex close through the exercises. Every exercise here can be priced twice — once from the ledgers and once from the receipts. The double read is not extra work; it is the cheapest error-catcher you will ever run. The exercises below were built for it.' },
  { kind: 'terms', items: [{ term: 'exergy destruction', def: 'The work potential burned inside a real process: X_dest = T0 S_gen. Zero only for reversible processes. The exam calls it irreversibility; the books call it a fine.' }, { term: 'lost work', def: 'The same quantity seen from the work side: W_rev − W_actual for the same end states — the reversible twin\u2019s extra payout.' }, { term: 'the Gouy-Stodola theorem', def: 'The destroyed exergy is proportional to the entropy generated, at the rate T0 — the exchange rate between the receipt book and the work book. Gouy proved it in 1889; Stodola re-proved it in 1910.' }, { term: 'decrease-of-exergy principle', def: 'The universe\u2019s exergy falls by exactly the destruction of every process: ΔX_universe = −X_dest ≤ 0. Energy stays; exergy only falls.' }, { term: 'exergy balance', def: 'The stricter twin of the energy balance: exergy in by heat, work and mass, minus exergy out, minus destruction, equals the system\u2019s exergy change.' }, { term: 'exergy transfer', def: 'Heat carries (1 − T0/T)Q; work carries its full useful self; mass carries the flow exergy ψ. Three couriers, one currency.' }, { term: 'irreversibility', def: 'The exam name for exergy destruction — the fine that every real process pays for being real.' }] },
  { kind: 'para', text: 'The reading habit this lesson leaves you: when any number arrives, ask which book it came from. Energy answers \u201cwhere did the joules go?\u201d. Exergy answers \u201chow much castle fell?\u201d. An engineer who can hold both books at once is the engineer the syllabus is quietly training. Ask it in the exam room too: every availability question hides one of the two books behind its wording, and naming the book names the method.' },
  { kind: 'para', text: 'And one last courtesy to your future self: always write the floor at the top of the page before pricing. Every fine in this chapter assumes T0 = 300 K. A hot-summer variant changes every payment. The exercises include exactly one such variant so you feel the move once, safely.' },
  { kind: 'para', text: 'And a habit for the exercises: price every destruction TWO ways — the ledger and the theorem. If the two disagree, a receipt is wrong or a temperature was misread. The agreement is not decoration; it is the fastest error-catcher this chapter owns. Sit with the census until the two-route reflex is automatic. The two-route reflex costs one extra line per answer and catches nearly every arithmetic slip this chapter can produce.' },
  { kind: 'quiz', title: 'Check yourself before the exercises', items: [{ q: 'What is the exact exchange rate between an entropy receipt and the work potential it burns?', options: [ 'The dead-state temperature T0 — 300 J of work per J/K of receipt on this book\u2019s floor', 'It depends on the process pressure',  'Exactly one joule of work per joule-per-kelvin',  'The hot reservoir temperature',  'The universal gas constant'], answer: 0, explain: 'The Gouy-Stodola theorem fixes the rate at T0: X_dest = T0 S_gen. On the 300 K floor, every 1 kJ/K receipt costs 300 kJ of work potential. The reservoir temperature and the gas constant never enter the exchange; the floor alone sets the fine. That independence is what makes the theorem portable across every device and every exam paper.' }, { q: 'The witness engine rejects 540 kJ at exactly 300 K. How much exergy rides out with that rejection?', options: ['540 kJ — all heat carries exergy', '270 kJ — half, as always', '90 kJ — the destroyed share escapes', 'Zero — heat at the dead-state temperature carries no work potential', 'It depends on the engine\u2019s efficiency'], answer: 3, explain: 'The exergy of heat is Q(1 − T0/T); with T equal to T0 = 300 K the grade is exactly zero. Rejecting AT the floor is exergy-free — that is why the whole 90 kJ of destruction stays INSIDE the engine rather than escaping with the rejection stream. Reject one degree higher and the ledger must start paying rent on the escaping stream.' }, { q: 'Which device destroys 138.6 kJ of work potential per kilogram of air?', options: ['The witness engine', 'The direct-contact transfer', 'The gearbox losing 0.5 kW', 'The free expansion doubling', 'The adiabatic throttle from 500 to 100 kPa'], answer: 4, explain: 'The throttle\u2019s receipt is R ln 5 = 0.4619 kJ/(kg·K) and 300 × 0.4619 = 138.6 kJ/kg — with zero work gained, a pure loss. The free expansion destroys 59.7, the engine 90 kJ total, and the gearbox 0.5 kW — each figure belongs to a different device and a different book line. Matching the number to its device is the reading skill this lesson drills.' }, { q: 'What does the decrease-of-exergy principle say about the universe as a whole?', options: [ 'Its exergy falls by exactly the destruction of every process and can never rise', 'Its energy is slowly disappearing',  'Its entropy decreases as machines improve',  'Its exergy is constant because energy is',  'Its exergy rises whenever work is done'], answer: 0, explain: 'For the universe (system plus environment), every process adds ΔX_universe = −X_dest, a strictly negative or zero change. Energy remains perfectly conserved — the falling book is exergy, the kind that does work, and no machine can raise the universe\u2019s share of it.' }, { q: 'Why do careful engineers price every destruction number two ways — ledger and theorem?', options: ['To double the answer for safety',  'Because the theorem only works backwards',  'Because the two routes must agree, and disagreement catches a wrong receipt or a misread temperature',  'To convert kJ into kW',  'Because exam questions demand both columns'], answer: 2, explain: 'The ledger route (exergy in minus exergy out) and the Gouy-Stodola route (T0 times the receipt) are independent books. On the witness engine both close at 90 kJ; when they disagree in practice, one of the inputs — a reservoir temperature or an entropy receipt — is wrong. The agreement is the error-catcher, not decoration. That is why the exercises ask for the double read: the agreement is the grade.' }] },
  { kind: 'exercises', title: 'Exercises — price the wave', sets: [{ level: 'L1', questions: [{ q: 'A process writes S_gen = 0.5 kJ/K at the 300 K floor. How much work potential did it burn?', solution: ['Take the theorem first: $X_{dest} = T_0 S_{gen}$.', 'Now, price it: $300 \u00d7 0.5 = 150$ kJ.', 'Hence, the fine for that receipt is 150 kJ of forever-lost work.', 'So, the fine is the receipt times the floor — one line, no more.'], answer: 'X_dest = 150 kJ' }, { q: 'The witness engine runs at 0.4 (900 kJ in from 600 K, 360 kJ out, 540 kJ rejected at 300 K). Price its destruction two ways. (exam-style)', solution: ['Take the ledger route: exergy in $900 \u00d7 (1 - 300/600) = 450$ kJ; work out 360; the rejection at the floor carries 0.', 'Now, the ledger closes: $450 - 360 - 0 = 90$ kJ.', 'Check, the theorem route: $S_{gen} = 0.3$ kJ/K (the chapter 6 receipt) gives $300 \u00d7 0.3 = 90$ kJ.', 'Hence, both books agree — the engine burned 90 kJ of its own ceiling.', 'So, the twin kept 450 and the real engine kept 360 of it — an 0.8 honesty read that 7.3 will name.'], answer: 'X_dest = 90 kJ by both routes', figures: [{ caption: 'S1 — the engine ledger drawn: 450 in, 360 out as work, 90 burned inside', svg: therm7BS1() }] }] }, { level: 'L2', questions: [{ q: '1200 kJ passes by direct contact from a 600 K body to a 400 K body. Price the destruction. (exam-style)', solution: ['Take the ledger route: exergy in $1200 \u00d7 (1 - 300/600) = 600$ kJ; the warm body keeps $1200 \u00d7 (1 - 300/400) = 300$ kJ.', 'Now, the ledger closes: $600 - 300 = 300$ kJ destroyed.', 'Check, the theorem route: $S_{gen} = 1.0$ kJ/K gives $300 \u00d7 1.0 = 300$ kJ ✓.', 'Hence, the temperature mismatch burned a third of the bundle\u2019s worth at the interface.', 'So, staging the same transfer in small gaps would have saved most of that 300 kJ.'], answer: 'X_dest = 300 kJ', figures: [{ caption: 'S2 — the contact fall drawn: 600 in, 300 kept by the warm body, 300 destroyed', svg: therm7BS2() }] }, { q: '2000 J of heat passes directly from a 500 K body to a 300 K body. Price the destruction and read the receipt.', solution: ['Take the ledger route: exergy in $2000 \u00d7 (1 - 300/500) = 800$ J; the 300 K body keeps zero (the floor).', 'Now, the ledger closes: $800 - 0 = 800$ J destroyed.', 'Check, the receipt: $S_{gen} = 2000/300 - 2000/500 = 6.6667 - 4 = 2.6667$ J/K, and $300 \u00d7 2.6667 = 800$ J ✓.', 'Hence, every joule of exergy the bundle carried burned at the contact.', 'So, the floor-temperature body keeps nothing — the whole worth burns at the contact.'], answer: '800 J destroyed; receipt 2.6667 J/K' }, { q: 'The witness engine rejects 540 kJ at the 300 K floor. How much exergy leaves with the rejection, and why does that matter for the ledger?', solution: ['Take the grade of the rejection: $1 - 300/300 = 0$.', 'Now, price it: $540 \u00d7 0 = 0$ kJ of exergy escapes.', 'Hence, the whole 90 kJ of destruction stays INSIDE the engine — the ledger route closes cleanly as 450 − 360 − 0.', 'So, reject at the floor and the ledger stays clean; reject higher and the ledger must pay.'], answer: 'zero exergy escapes; the destruction stays inside' }] }, { level: 'L3', questions: [{ q: 'An adiabatic throttle drops air from 500 to 100 kPa (ideal gas). Price the destruction per kilogram. (exam-style)', solution: ['Take the receipt from chapter 6: $S_{gen} = R \u005c\u005cln 5 = 0.4619$ kJ/(kg·K).', 'Now, the theorem: $x_{dest} = 300 \u00d7 0.4619 = 138.6$ kJ/kg.', 'Check, the exergy route: no heat, no work, unchanged enthalpy — the flow exergy falls by exactly $T_0 \u00d7 0.4619 = 138.6$ kJ/kg.', 'Hence, the valve burned 138.6 kJ/kg of work potential for a pressure drop a turbine could have paid for.', 'So, every valve in a plant is a tiny destruction engine — price them before you praise them.'], answer: '138.6 kJ/kg destroyed, zero benefit', figures: [{ caption: 'S3 — the pure-loss bars drawn: 138.6 for the throttle and 59.7 for the free expansion, both read two ways', svg: therm7BS3() }] }, { q: 'A gas doubles its volume by free expansion against vacuum. Price the destruction per kilogram.', solution: ['Take the receipt: $S_{gen} = R \u005c\u005cln 2 = 0.1989$ kJ/(kg·K).', 'Now, the theorem: $x_{dest} = 300 \u00d7 0.1989 = 59.7$ kJ/kg.', 'Hence, the burst burned 59.7 kJ/kg with nothing pushed, nothing gained — the gentlest fine in the census and the saddest.', 'So, the saddest line in the census: nothing pushed, nothing gained, 59.7 gone.', 'So, the burst was free in energy and expensive in worth — the census’s quiet lesson.'], answer: '59.7 kJ/kg destroyed' }, { q: 'State the universe ledger for the witness engine: what happens to the universe\u2019s energy and its exergy?', solution: ['Take the energy book first: 900 in from the reservoirs, 900 out (360 work + 540 rejection) — balanced, always.', 'Now, the exergy book: 450 in, 360 out as work, 0 out with the rejection, 90 destroyed.', 'Hence, the universe\u2019s exergy fell by exactly 90 kJ: $\u0394X_{universe} = -90$ kJ, permanent.', 'So, the energy book never moves and the exergy book never recovers — that is the asymmetry.'], answer: 'energy balanced; ΔX_universe = −90 kJ' }] }, { level: 'L4', questions: [{ q: 'The witness engine AND the direct-contact transfer run side by side. What is the total work potential burned by the pair?', solution: ['Take the engine\u2019s fine first: 90 kJ (both routes agree).', 'Now, the contact\u2019s fine: 300 kJ (both routes agree).', 'Hence, the pair burns $90 + 300 = 390$ kJ of work potential — the census summed at the floor.', 'So, fines add like fines — the census is additive across devices.', 'So, the audit habit: sum the fines, rank them, then fix the top of the list first.'], answer: '390 kJ total' }, { q: 'A gearbox runs steady at 10 kW in, 9.5 kW out, everything at the 300 K floor. Price the destruction and the receipt rate.', solution: ['Take the exergy ledger: steady state, so $X_{dest} = 10 - 9.5 = 0.5$ kW.', 'Now, the receipt rate: $S_{gen} = 0.5/300 = 1.667$ W/K.', 'Hence, the gearbox writes a 1.667 W/K receipt and pays 0.5 kW of forever-lost work — the warm metal is the fine, made visible.', 'So, the warm gearbox is the receipt made metal — touch it and you touch the fine.', 'So, steady-state devices price their fines straight from the power gap — no stored terms needed.'], answer: '0.5 kW destroyed; 1.667 W/K receipt' }, { q: 'A heat exchanger hands 120 kW of exergy from a hot stream and delivers 85 kW into a cold stream. Price the destruction.', solution: ['Take the ledger: $X_{dest} = 120 - 85 = 35$ kW.', 'Now, the receipt rate: $35/300 = 0.1167$ kW/K at the floor.', 'Hence, about a fifth of the hot stream\u2019s worth burns across the walls — the price of the temperature mismatch.', 'So, the wall between the streams is where the worth dies — stage the gaps to save it.', 'So, the 35 kW between the streams is the wall’s bill — the trade every exchanger design accepts.'], answer: '35 kW destroyed' }] }, { level: 'L5', questions: [{ q: 'A mixing plant destroys 45 kW of exergy on every shift. Over a 2000-hour working year, what is the bill? (exam-style)', solution: ['Take the rate times the hours: $45 \u00d7 2000 = 90{,}000$ kWh.', 'Now, name it: 90 MWh of work potential burned in one machine in one year.', 'Hence, the plant could have run a 45 kW turbine for the whole year on what its mixing destroyed — the audit number that convinces managers.', 'So, one year of small fines is one enormous MWh bill.', 'So, multiply the rate by the hours before you judge it — small rates hide big years.'], answer: '90,000 kWh = 90 MWh of lost work' }, { q: 'Prove the lost-work identity: for the same end states and reservoirs, W_rev − W_actual = T0 S_gen.', solution: ['Take the two energy balances first: with the same end states, the stored-energy terms cancel, leaving $W_{rev} - W_{actual} = \u03a3Q^{rev} - \u03a3Q$.', 'Now, convert the heat difference by the reservoir temperatures: the entropy books differ by exactly S_gen, and multiplying by T0 converts each receipt into work units.', 'Hence, $W_{rev} - W_{actual} = T_0 S_{gen} = X_{dest}$ — the shortfall IS the receipt priced at the floor.', 'So, the identity is the theorem in work clothes — same receipt, same floor.', 'So, the proof only needed the two balances and the floor — keep those three on one page.'], answer: 'W_rev − W_actual = T0 S_gen = X_dest' }] }, { level: 'L6', questions: [{ q: 'Derive the exergy balance of a closed system from the energy and entropy balances, and verify it on the witness engine.', solution: ['Take the two balances: energy books heat against work and stored energy; the entropy balance books every heat at its boundary temperature plus the receipt S_gen.', 'Now, multiply the entropy balance by T0 and eliminate the heat terms between the two books — what survives is the exergy balance: $\u0394X = \u03a3(1 - T_0/T_k)Q_k - W_{useful} - X_{dest}$ with $X_{dest} = T_0 S_{gen}$.', 'Check, the witness engine: $\u0394X = 0$ (cyclic), exergy in 450, work out 360, so $X_{dest} = 90$ kJ — the balance closes on the engine\u2019s known fine.', 'Hence, the balance is the energy balance\u2019s stricter twin: same skeleton, one extra, always-positive fine.', 'So, the balance closes where the books close — at the 90 kJ fine.', 'So, the balance is the audit instrument: run it per device and the fines fall out by name.'], answer: 'ΔX = Σ(1 − T0/Tk)Qk − W_useful − X_dest; verified at 90 kJ' }, { q: 'Essay: energy is conserved, exergy is consumed. Argue the asymmetry from the witness engine\u2019s two books, and say why no future engine can un-burn the 90 kJ.', solution: ['Take the two books first: the energy book shows 900 in and 900 out — nothing missing, nothing to refund.', 'Now, the exergy book shows 450 in, 360 out as work, 0 out with the floor-temperature rejection, and 90 burned into extra disorder shared by the streams.', 'Check, what the 90 kJ became: a tiny temperature rise spread over the rejection stream — real energy, no gradient, no engine can run on it against the 300 K floor.', 'Hence, reassembling it would need work, and the work would cost at least what it recovered — the second law closing the loop; the universe\u2019s exergy stays down by 90 kJ forever.', 'So, the asymmetry is the second law with its teeth showing.'], answer: 'the 90 kJ became gradient-less disorder; no engine can un-burn it' }] }] },
  { kind: 'terms', items: [{ term: 'the ledger route', def: 'Pricing destruction as exergy in minus exergy out minus useful work — the first of the two independent books.' }, { term: 'the theorem route', def: 'Pricing destruction as T0 times the entropy receipt — the second book; when both agree, the number is trustworthy.' }, { term: 'pure loss', def: 'A destruction with no compensating output: the throttle\u2019s 138.6 kJ/kg and the free expansion\u2019s 59.7 kJ/kg are the census\u2019s pure losses.' }, { term: 'receipt rate', def: 'The entropy generation rate (kW/K or W/K) — the speed at which a device writes its fine.' }, { term: 'dead-floor rejection', def: 'Heat rejected at exactly T0: exergy-free by definition, the cheapest possible place to dump what a cycle cannot use.' }, { term: 'the year ledger', def: 'Destruction rate times operating hours — the number that turns a small kW fine into a manager-sized MWh bill.' }] },
  { kind: 'formula', name: 'The Gouy-Stodola theorem', latex: 'X_{dest} = T_0 S_{gen}', note: 'the receipt priced at the floor — 90 kJ for the witness engine\u2019s 0.3 kJ/K' },
  { kind: 'formula', name: 'The lost-work gap', latex: 'W_{rev} - W_{actual} = X_{dest}', note: 'the reversible twin\u2019s extra payout — 450 minus 360 on the witness engine' },
  { kind: 'formula', name: 'The decrease-of-exergy principle', latex: '\\Delta X_{universe} = -X_{dest}', note: 'the universe\u2019s exergy falls by every destruction, never rises' },
  { kind: 'formula', name: 'Exergy of heat (the courier law)', latex: 'X_{heat} = \\left(1 - \\frac{T_0}{T}\\right) Q', note: 'heat carries its grade; work carries all of its useful self; mass carries ψ' },
]

export const lessonTherm7B: Lesson = { id: 'therm-exergy-destroyed-entropy-generated', number: '7.2', title: 'Exergy Destroyed and Entropy Generated', concepts: ['exergy destruction', 'entropy generation', 'the Gouy-Stodola theorem', 'reversible work', 'the decrease-of-exergy principle', 'the exergy balance', 'lost work'], objectives: ['state the Gouy-Stodola theorem and its two routes', 'price the destroyed exergy of the witness engine two independent ways', 'read exergy transfers by heat, work and mass', 'apply the exergy balance to closed systems and devices', 'explain the decrease-of-exergy principle as the universe\u2019s ledger', 'price lost work on real devices: throttles, free expansion, gearboxes and heat exchangers'], prerequisites: ['therm-entropy-generation-priced', 'therm-exergy-work-potential'], sources: ['thermo-ch07-ground'], blocks: therm7BBlocks }

/**
 * Thermodynamics — chapter 7 "Exergy and Irreversibility" (EXAM-GAP LANE RUN
 * 63, retry wave). Seat C owns lesson 7.3 'Second-Law Efficiency' only.
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch07-wip/pin_check_thermo7.py
 * (111/111 GREEN) governs every pinned number below; the seat engine
 * v-therm7C.ts re-asserts them over the rendered blocks.
 *
 * PALETTE LAW (seat C): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separator #fcd34d, faint dots #5eead4, white,
 * paper tint #fffdf5. NO blue, NO indigo, NO retired set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo, except plain-white
 * in-bar value labels on solid saturated fills. SVG text is PLAIN (no math
 * delimiters, no carets, no markdown); minus is U+2212. Helpers carry the
 * seat-C prefix (c7C, f7C, r7C, therm7C*) so the assembler keeps them beside
 * the other seats without collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in latex fields; plain text (SVG, table cells, headings) uses words or
 * Unicode — never a caret character.
 */

const c7C = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f7C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r7C = (n: number) => Math.round(n * 100) / 100

const therm7CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c7C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid saturated fill, no halo by the audit rule
const therm7CWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm7CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c7C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r7C(x1)}" y1="${r7C(y1)}" x2="${r7C(x2)}" y2="${r7C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7CRect = (x: number, y: number, w: number, h: number, fill: string = c7C.white, stroke: string = c7C.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r7C(x)}" y="${r7C(y)}" width="${r7C(w)}" height="${r7C(h)}" rx="${r7C(rad)}" ry="${r7C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c7C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.2
  const py = ux * 4.2
  return therm7CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r7C(x2)},${r7C(y2)} ${r7C(bx + px)},${r7C(by + py)} ${r7C(bx - px)},${r7C(by - py)}" fill="${color}"/>`
}

const therm7CBadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm7CRect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm7CTxt(x + w / 2, y + h / 2 + 4, label, 10.5, labelColor, 'middle', '700')

// F1 — the two-engines comparison: same first-law scores, different ceilings
const therm7CFig1 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two engines with the same first-law scores but different ceilings: the 600 K engine reads a second-law efficiency of 0.8 while the hotter 840 K engine reads only 0.70." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 304, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 30, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 42, 'SAME FIRST-LAW SCORES, DIFFERENT CEILINGS', 12, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(125, 72, 'ENGINE A — source 600 K', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(335, 72, 'ENGINE B — source 840 K', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(40, 120, 'work share', 10.5, c7C.ink, 'middle'))
  p.push(therm7CTxt(40, 134, 'of the heat', 10.5, c7C.ink, 'middle'))
  // engine A: ceiling 0.5, bar 0.4
  p.push(therm7CRect(75, 185, 50, 15, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(75, 200, 50, 60, c7C.amber, c7C.ink, 1.4, 4))
  p.push(therm7CWht(100, 234, '0.4', 12.5))
  p.push(therm7CLine(65, 185, 140, 185, c7C.teal, 2.2, '5 4'))
  p.push(therm7CTxt(100, 177, 'ceiling 0.5', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CLine(40, 260, 216, 260, c7C.ink, 1.6))
  p.push(therm7CTxt(100, 280, 'second-law read 0.8', 11.5, c7C.green, 'middle', '700'))
  // engine B: ceiling 0.643, bar 0.45
  p.push(therm7CRect(285, 164, 50, 29, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(285, 193, 50, 67, c7C.orange, c7C.ink, 1.4, 4))
  p.push(therm7CWht(310, 230, '0.45', 12.5))
  p.push(therm7CLine(275, 164, 350, 164, c7C.teal, 2.2, '5 4'))
  p.push(therm7CTxt(310, 156, 'ceiling 0.643', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CLine(250, 260, 426, 260, c7C.ink, 1.6))
  p.push(therm7CTxt(310, 280, 'second-law read 0.70', 11.5, c7C.green, 'middle', '700'))
  p.push(therm7CRect(24, 292, 412, 18, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 305, 'B eats hotter heat: ceiling 0.643 — it wastes 0.30 of its potential', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F2 — the ratio identity: two routes into one 0.8 bar
const therm7CFig2 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ratio identity drawn as two roads into one bar: route 1 divides 0.4 by 0.5 and route 2 divides 360 by 450 kilojoules; both land on 0.8." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 234, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 28, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 41, 'TWO ROADS TO ONE HONEST NUMBER', 11.5, c7C.ink, 'middle', '700'))
  // route 1 card
  p.push(therm7CRect(24, 86, 150, 88, c7C.panelB, c7C.orange, 1.8, 10))
  p.push(therm7CTxt(99, 108, 'ROUTE 1', 11.5, c7C.orange, 'middle', '700'))
  p.push(therm7CTxt(99, 126, 'ratio of scores', 10.5, c7C.ink, 'middle'))
  p.push(therm7CTxt(99, 146, '0.4 over 0.5', 12.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(99, 164, 'reads 0.8', 12, c7C.green, 'middle', '700'))
  // route 2 card
  p.push(therm7CRect(286, 86, 150, 88, c7C.panelA, c7C.amber, 1.8, 10))
  p.push(therm7CTxt(361, 108, 'ROUTE 2', 11.5, c7C.amber, 'middle', '700'))
  p.push(therm7CTxt(361, 126, 'work over exergy', 10.5, c7C.ink, 'middle'))
  p.push(therm7CTxt(361, 146, '360 over 450 kJ', 12.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(361, 164, 'reads 0.8', 12, c7C.green, 'middle', '700'))
  // center bar
  p.push(therm7CRect(199, 80, 62, 100, c7C.green, c7C.ink, 1.6, 8))
  p.push(therm7CWht(230, 134, '0.8', 16))
  p.push(therm7CTxt(230, 196, 'the honest read', 11, c7C.green, 'middle', '700'))
  p.push(therm7CArrow(178, 130, 196, 130, c7C.orange, 2.4))
  p.push(therm7CArrow(282, 130, 264, 130, c7C.amber, 2.4))
  p.push(therm7CRect(24, 214, 412, 22, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 229, 'road 1 checks the score; road 2 checks the exergy — both land on 0.8', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F3 — the refrigerator census ledger
const therm7CFig3 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The refrigerator census: a 100 kW cooling load costs 36.4 kW of actual work against 9.1 kW reversibly, so 27.3 kW of work is destroyed." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 264, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 30, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 42, 'A 100 kW COOLING LOAD: COLD 275 K, ROOM 300 K', 11.5, c7C.ink, 'middle', '700'))
  // actual fridge card
  p.push(therm7CRect(24, 70, 200, 124, c7C.white, c7C.orange, 2, 10))
  p.push(therm7CTxt(124, 92, 'ACTUAL FRIDGE', 11.5, c7C.orange, 'middle', '700'))
  p.push(therm7CTxt(124, 112, 'COP 2.75', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(124, 132, 'work in 36.4 kW', 12, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(44, 146, 160, 30, c7C.panelB, c7C.red, 1.6, 6))
  p.push(therm7CTxt(124, 165, 'destroyed 27.3 kW', 11, c7C.red, 'middle', '700'))
  // reversible fridge card
  p.push(therm7CRect(236, 70, 200, 124, c7C.white, c7C.green, 2, 10))
  p.push(therm7CTxt(336, 92, 'REVERSIBLE FRIDGE', 11.5, c7C.green, 'middle', '700'))
  p.push(therm7CTxt(336, 112, 'COP_rev 11.0', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(336, 132, 'work in 9.1 kW', 12, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(256, 146, 160, 30, c7C.dots, c7C.tealInk, 1.6, 6))
  p.push(therm7CTxt(336, 165, 'cold exergy 9.09 kW', 10.5, c7C.tealInk, 'middle', '700'))
  // ledger band
  p.push(therm7CRect(24, 212, 412, 52, c7C.white, c7C.sep, 1.4, 8))
  p.push(therm7CTxt(230, 232, 'gap = 36.4 − 9.1 = 27.3 kW of work destroyed', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(230, 250, 'S_gen rate = 27.3 / 300 = 0.0909 kW/K', 11, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F4 — the turbine waterfall: 684.8 in, 402 work, 76.0 destroyed, 206.8 out
const therm7CFig4 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The turbine waterfall: the stream enters with 684.8 kJ per kg of exergy and exits as 402 of work, 76.0 destroyed and 206.8 still in the exhaust." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 284, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 28, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 41, 'THE TURBINE STREAM: EXERGY FALL 478.0 kJ/kg', 11.5, c7C.ink, 'middle', '700'))
  // incoming stream bar
  p.push(therm7CTxt(75, 72, 'exergy in', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(40, 80, 70, 170, c7C.teal, c7C.ink, 1.4, 6))
  p.push(therm7CWht(75, 105, '684.8', 13))
  // stacked exit bar: work, destroyed, exit
  p.push(therm7CRect(180, 80, 70, 100, c7C.green, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 180, 70, 19, c7C.red, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 199, 70, 51, c7C.amber, c7C.ink, 1.4, 0))
  p.push(therm7CWht(215, 135, '402', 12.5))
  p.push(therm7CLine(110, 80, 180, 80, c7C.sep, 1.6, '4 4'))
  // right-hand readouts with leaders
  p.push(therm7CLine(250, 135, 262, 135, c7C.sep, 1.4))
  p.push(therm7CTxt(268, 139, 'work out 402 kJ/kg', 11, c7C.green, 'start', '700'))
  p.push(therm7CLine(250, 194, 262, 194, c7C.sep, 1.4))
  p.push(therm7CTxt(268, 198, 'destroyed 76.0 kJ/kg', 11, c7C.red, 'start', '700'))
  p.push(therm7CLine(250, 228, 262, 228, c7C.sep, 1.4))
  p.push(therm7CTxt(268, 232, 'exit stream 206.8 kJ/kg', 11, c7C.amber, 'start', '700'))
  p.push(therm7CRect(24, 266, 412, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 280, 'shares of the 478.0 fall: 0.841 caught as work, 0.159 destroyed', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F5 — the honesty census bars
const therm7CFig5 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The honesty census: five devices on one scale from zero to one — engine 0.8, fridge 0.25, heat pump 0.25, turbine 0.691, and the resistance heater lowest at 0.0625, drawn in red." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 284, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 28, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 41, 'THE HONESTY CENSUS: FIVE DEVICES, ONE SCALE', 11.5, c7C.ink, 'middle', '700'))
  // axes and the perfect line
  p.push(therm7CLine(40, 70, 40, 240, c7C.ink, 1.6))
  p.push(therm7CLine(40, 240, 424, 240, c7C.ink, 1.6))
  p.push(therm7CLine(40, 90, 424, 90, c7C.sep, 1.4, '4 4'))
  p.push(therm7CTxt(420, 84, 'the perfect 1.0', 10, c7C.tealInk, 'end', '700'))
  // bars
  p.push(therm7CRect(54, 120, 52, 120, c7C.green, c7C.ink, 1.4, 4))
  p.push(therm7CWht(80, 184, '0.8', 12))
  p.push(therm7CRect(134, 202, 52, 38, c7C.teal, c7C.ink, 1.4, 4))
  p.push(therm7CTxt(160, 196, '0.25', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CRect(214, 202, 52, 38, c7C.teal, c7C.ink, 1.4, 4))
  p.push(therm7CTxt(240, 196, '0.25', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CRect(294, 136, 52, 104, c7C.amber, c7C.ink, 1.4, 4))
  p.push(therm7CWht(320, 192, '0.691', 11.5))
  p.push(therm7CRect(374, 231, 52, 9, c7C.red, c7C.ink, 1.4, 4))
  p.push(therm7CTxt(400, 222, '0.0625', 10.5, c7C.red, 'middle', '700'))
  // device labels
  p.push(therm7CTxt(80, 256, 'engine', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(160, 256, 'fridge', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(240, 256, 'heat pump', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(320, 256, 'turbine', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(400, 256, 'heater', 11, c7C.ink, 'middle'))
  p.push(therm7CRect(24, 266, 412, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 280, 'the heater reads 1.0 on the first law and 0.0625 here — red on purpose', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S1 — solution figure for E1.1: the 0.4 bar under its 0.5 ceiling
const therm7CS1 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solution E1.1: the engine bar at 0.4 sits below the dashed ceiling at 0.5; the dotted gap is the wasted potential and the honest read is 0.8." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 404, 204, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(20, 20, 380, 26, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(210, 38, 'E1.1: THE 0.4 BAR UNDER ITS 0.5 CEILING', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CLine(40, 170, 380, 170, c7C.ink, 1.6))
  p.push(therm7CRect(70, 110, 70, 12, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(70, 122, 70, 48, c7C.amber, c7C.ink, 1.4, 4))
  p.push(therm7CWht(105, 150, '0.4', 12))
  p.push(therm7CLine(60, 110, 150, 110, c7C.teal, 2, '5 4'))
  p.push(therm7CTxt(105, 102, 'ceiling 0.5', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CTxt(200, 124, 'actual 0.4', 11, c7C.ink, 'start', '700'))
  p.push(therm7CTxt(200, 142, 'ceiling 0.5', 11, c7C.tealInk, 'start', '700'))
  p.push(therm7CTxt(200, 162, 'read 0.4/0.5 = 0.8', 11.5, c7C.green, 'start', '700'))
  p.push(therm7CRect(20, 186, 380, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(210, 200, 'the engine keeps 0.8 of its potential; the 0.2 gap is waste', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S2 — solution figure for E3.1: the two work bills on one load
const therm7CS2 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solution E3.1: the actual work bill of 36.4 kW stands against the reversible bill of 9.1 kW; the red block of 27.3 kW between them is destroyed work." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 404, 204, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(20, 20, 380, 26, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(210, 38, 'E3.1: THE 100 kW LOAD, TWO WORK BILLS', 11, c7C.ink, 'middle', '700'))
  // actual bill
  p.push(therm7CRect(60, 60, 80, 110, c7C.orange, c7C.ink, 1.4, 4))
  p.push(therm7CWht(100, 120, '36.4 kW', 11.5))
  // reversible bill: red destroyed block over green reversible block
  p.push(therm7CRect(180, 60, 80, 82, c7C.red, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 142, 80, 28, c7C.green, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 60, 80, 110, 'none', c7C.ink, 1.8, 4))
  p.push(therm7CWht(220, 105, '27.3', 11.5))
  p.push(therm7CWht(220, 160, '9.1', 11.5))
  p.push(therm7CTxt(100, 184, 'actual bill', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(220, 184, 'reversible bill', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(20, 192, 380, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(210, 206, 'same load, same cold: the red 27.3 kW is pure destruction', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S3 — solution figure for E3.2: actual work against the isentropic benchmark
const therm7CS3 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solution E3.2: the actual work bar of 402 kJ per kg against the benchmark bar of 581.4; the ratio reads 0.691 both as second-law and as isentropic efficiency." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 404, 204, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(20, 20, 380, 26, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(210, 38, 'E3.2: ACTUAL WORK AGAINST THE BENCHMARK', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CLine(60, 170, 290, 170, c7C.ink, 1.6))
  // benchmark bar
  p.push(therm7CRect(70, 60, 80, 110, c7C.panelB, c7C.amber, 1.8, 4))
  p.push(therm7CTxt(110, 120, 'w_s 581.4', 11.5, c7C.amber, 'middle', '700'))
  // actual bar with killed band
  p.push(therm7CRect(190, 60, 80, 34, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(190, 94, 80, 76, c7C.green, c7C.ink, 1.4, 4))
  p.push(therm7CWht(230, 136, 'w_a 402', 11.5))
  p.push(therm7CLine(150, 60, 190, 60, c7C.sep, 1.6, '4 4'))
  // right-hand reads
  p.push(therm7CTxt(290, 78, 'benchmark w_s 581.4', 10.5, c7C.amber, 'start', '700'))
  p.push(therm7CTxt(290, 102, 'actual w_a 402', 10.5, c7C.green, 'start', '700'))
  p.push(therm7CTxt(290, 126, 'ratio 0.691', 11, c7C.ink, 'start', '700'))
  p.push(therm7CTxt(290, 150, 'η_II = η_isen', 11.5, c7C.tealInk, 'start', '700'))
  p.push(therm7CRect(20, 186, 380, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(210, 200, '402/581.4 = 0.691 — adiabatic: the two efficiencies coincide', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const therm7CBlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'Two Engines, One Score, Two Verdicts' },
  { kind: 'para', text: 'Two students walk out of school with the same score: 80 percent. The first took an easy test. The second took a hard one. Is the score a verdict? Not yet. A score means something only against the best that test allowed. Machines get judged the same way, and this lesson gives every device its fair test: the reversible benchmark, the best any device between the same two temperatures can ever do.' },
  { kind: 'para', text: 'Chapter 7 has already built the tools. You can price exergy destroyed and entropy generated for any device, and you can benchmark one adiabatic machine against its isentropic twin. What is missing is a single number that compares ANY device — engine, fridge, heater — against its own best possible self. That number is the second-law efficiency, the honest efficiency this chapter has been walking toward.' },
  { kind: 'para', text: 'The complaint against the old score is blunt, and it is worth hearing in full: first-law efficiencies (thermal η, COP) \u201Cmake no reference to the best possible performance and thus it may be misleading\u201D. They count what went in and what came out. They never peek at the perfect kid in the room — the reversible device that turns the same feed into the most work, or moves the same heat for the least work. Counting without a ceiling is grading without an answer key.' },
  { kind: 'callout', tone: 'definition', title: 'The second-law efficiency', text: 'The second-law efficiency $\\eta_{II}$ compares a device against its REVERSIBLE benchmark — $\\eta_{II} = \\frac{\\text{exergy recovered}}{\\text{exergy supplied}}$; first-law efficiencies (thermal η, COP) \u201Cmake no reference to the best possible performance and thus it may be misleading\u201D — they never ask what the best possible device would have done with the same feed. In five-year-old words: a score is fair only against the best score that test allowed. Second-law efficiency tells you how much of the possible you actually caught; the rest is what your device wasted.' },
  { kind: 'para', text: 'Now the two engines of F1. Both burn fuel and turn forty-ish percent of the heat into work. Engine A eats heat at 600 K and rejects at 300 K. Engine B eats heat at 840 K and rejects at the same 300 K. The scoreboard cannot tell them apart. The fair test can: B\u2019s fuel arrives hotter, and hotter heat carries more exergy per kilojoule, so B is sitting a harder test with a higher ceiling. A grade that ignores the ceiling grades nothing.' },
  { kind: 'para', text: 'Price the ceilings, then price the scores. Engine A: the reversible ceiling is $\\eta_{rev} = 1 - 300/600 = 0.5$, so $\\eta_{II} = 0.4/0.5 = 0.8$ — it caught 80 percent of its possible. Engine B: $1 - 300/840 = 0.643$, so $\\eta_{II} = 0.45/0.643 = 0.70$. Read the punchline slowly: the hotter engine should do BETTER, and instead it wastes MORE — 0.30 of a richer potential dies in its friction and its finite-rate heat transfer. First-law eyes see two healthy machines. Second-law eyes see one good one and one sloppy one.' },
  { kind: 'figure', caption: 'F1 — two engines, two ceilings: the 600 K engine keeps 0.8 of its potential, the hotter 840 K engine only 0.70', svg: therm7CFig1() },
  { kind: 'para', text: 'F1 is worth a slow look, because it is the whole lesson in one drawing. The amber and orange bars are the first-law scores — nearly equal, nearly flattering. The dashed teal lines are the reversible benchmarks, and they sit at different heights because the tests are different. The dotted gap between bar and ceiling is the wasted share. Same score, different ceilings, different verdicts — that is why the benchmark comes first and the score comes second.' },
  { kind: 'heading', text: 'The Engine\u2019s Two Routes' },
  { kind: 'para', text: 'Here is a home-first picture. Every engine is handed a lunchbox of exergy — the most work its heat could ever buy. Route 1 grades the report card: actual score over the perfect score, $\\eta_{th}$ over $\\eta_{rev}$. Route 2 weighs the lunchbox: actual work out over the exergy that was paid in. The lovely surprise is that both routes land on the same number, and the derivation below shows why — because the perfect score and the lunchbox are the same thing wearing two names.' },
  { kind: 'derivation', title: 'The ratio identity, earned twice', statement: 'A heat engine draws heat QH from a source at TH and rejects to the environment at T0. Price the exergy the engine is fed, price the reversible benchmark, and watch the two names collapse into one honest read.', steps: [
    { label: 'Price the exergy supplied', formula: 'X_{in} = Q_H\\left(1 - \\frac{T_0}{T_H}\\right)', explanation: 'Heat delivered at TH could drive a Carnot engine that would give exactly this much work before settling to T0. That potential is what the device is paid with — the full lunchbox. In five-year-old words: this is the size of the best lunch that heat could ever pack.' },
    { label: 'Price the reversible benchmark', formula: 'W_{max} = Q_H\\eta_{rev}, \\qquad \\eta_{rev} = 1 - \\frac{T_0}{T_H}', explanation: 'The best engine between the same two temperatures delivers the Carnot work. It is the same quantity as the supplied exergy, wearing a different name — the lunchbox is the lunchbox, whatever you call it.' },
    { label: 'Divide the actual by the ideal', formula: '\\eta_{II} = \\frac{W_{actual}}{W_{max}} = \\frac{W}{X_{in}}', explanation: 'Actual work over benchmark work. Every kilojoule the device failed to catch is exergy destroyed, so this ratio prices the honesty directly: caught lunch over packed lunch.' },
    { label: 'Read it as the score ratio', formula: '\\eta_{II} = \\frac{\\eta_{th}}{\\eta_{rev}}', explanation: 'Both works divide by the same QH, so the ratio of works is the ratio of efficiencies. This is the fastest form on paper, and the one exam papers love to ask for.' },
  ], result: '$\\eta_{II} = \\frac{\\eta_{th}}{\\eta_{rev}} = \\frac{W}{X_{in}}$ — one honest number, three roads to it.' },
  { kind: 'equation', latex: '\\eta_{II} \\;=\\; \\frac{\\text{exergy recovered}}{\\text{exergy supplied}} \\;=\\; \\frac{\\eta_{th}}{\\eta_{rev}} \\;=\\; \\frac{W}{X_{in}} \\tag{1}', note: 'the second-law efficiency of any heat engine: the definition, the ceiling ratio, and the exergy ledger all read the same number.' },
  { kind: 'example', title: 'The chapter-7 engine, priced both ways: η_th = 0.4 on a 600 K source with T0 = 300 K', steps: [
    'Split the two roads: route 1 divides the thermal score by the reversible ceiling; route 2 divides the actual work by the supplied exergy.',
    'Take route 1: the ceiling on a 600 K source with T0 = 300 K is 1 − 300/600 = 0.5, so route 1 reads 0.4/0.5 = 0.8.',
    'Now, route 2: the engine takes QH = 900 kJ, so W = 0.4 × 900 = 360 kJ and X_in = 900 × 0.5 = 450 kJ; route 2 reads 360/450 = 0.8.',
    'Check the match: 0.8 twice — the same number from two directions, exactly what the ratio identity promised, and F2 draws both roads into one bar.',
    'Hence, the engine keeps 0.8 of its potential; the missing 0.2 is the 90 kJ of exergy destroyed inside it, which chapter 7.2 already booked.',
  ], answer: 'η_II = 0.8 by both routes — one honest number.' },
  { kind: 'figure', caption: 'F2 — the ratio identity drawn: route 1 (0.4 over 0.5) and route 2 (360 over 450 kJ) land on the same 0.8 bar', svg: therm7CFig2() },
  { kind: 'para', text: 'Why do the roads agree? Because \u201Cexergy supplied\u201D and \u201Creversible benchmark\u201D are two names for one lunchbox: the most work the same feed could ever give. And \u201Cexergy recovered\u201D is just the work you actually got. So the definition form (recovered over supplied) and the ceiling form (η_th over η_rev) and the ledger form (W over X_in) are one sentence with three accents. Choose whichever the question hands you — numbers on a scoreboard, or a work-and-exergy bill.' },
  { kind: 'para', text: 'The two-road structure is a gift at the exam desk. If the question gives efficiencies, divide them. If it gives work and heat, build the exergy and divide that. If it gives neither, compute both from the temperatures. Every road ends at the same 0.8-style number, so a mismatch between your two routes is an alarm bell, not a coincidence — use route 2 to check route 1 and you carry your own examiner with you. F2\u2019s bar is that self-check drawn.' },
  { kind: 'terms', items: [
    { term: 'second-law efficiency', def: 'The honest efficiency: exergy recovered over exergy supplied, graded against the reversible benchmark between the same temperatures. In five-year-old words: your share of the possible.' },
    { term: 'first-law efficiency', def: 'An energy-only score — thermal η for engines, COP for reversed cycles. It counts flows, never ceilings, so \u201Cit may be misleading\u201D on its own.' },
    { term: 'reversible benchmark', def: 'The best any device between the same two temperatures can do: the Carnot ceiling for engines, COP_rev for fridges and pumps. The fair test every score is graded on.' },
    { term: 'exergy recovered', def: 'The useful effect actually delivered, priced in exergy: shaft work from an engine, the cold room\u2019s lifting demand for a fridge, warm-room demand for a pump.' },
    { term: 'exergy supplied', def: 'What the device was paid: for an engine on QH, the feed QH(1 − T0/TH); for a fridge or heat pump, the work itself.' },
    { term: 'exergy destroyed', def: 'The paid potential that died inside the device: X_dest = T0 × S_gen. Exactly the gap between the benchmark bill and the real one.' },
  ] },
  { kind: 'heading', text: 'Reversed Cycles: Refrigerators and Heat Pumps' },
  { kind: 'para', text: 'A refrigerator is a heat lifter. Heat wants to slide downhill from the warm room into the cold box, and the fridge is paid in work to push it back up — like carrying spilled marbles upstairs, one kilojoule at a time. A heat pump is the same machine pointed the other way: it hauls heat UP into the room you are warming. Both are reversed cycles, and both get graded by a COP — heat moved per unit of work paid — before the honest read prices them.' },
  { kind: 'para', text: 'The benchmark question comes first, as always. What is the best any lifter between the same two temperatures can manage? The answer is the reversible COP, and it depends only on the temperatures: $\\text{COP}_{rev} = T_L/(T_0 - T_L)$ for a fridge holding a cold space at $T_L$ in a room at $T_0$, and $\\text{COP}_{rev} = T_H/(T_H - T_0)$ for a pump warming a room at $T_H$ against the same outdoors. Then the honest read is one division: $\\eta_{II} = \\text{COP}/\\text{COP}_{rev}$. That is the whole COP reversal rule — no new machinery, just the benchmark habit pointed uphill.' },
  { kind: 'example', title: 'The refrigerator on a 100 kW load: cold space 275 K, room T0 = 300 K, actual COP 2.75', steps: [
    'Split the pricing: a reversed cycle is graded by COP over COP_rev, so first name the reversible fridge between the same temperatures.',
    'Take the benchmark: COP_rev = TL/(T0 − TL) = 275/(300 − 275) = 275/25 = 11.0 — the best lifter between 275 K and 300 K.',
    'Now, the honest read: η_II = COP/COP_rev = 2.75/11.0 = 0.25 — the real fridge catches a quarter of the possible.',
    'Check the work bills: the 100 kW load costs W = 100/2.75 = 36.4 kW as built; reversibly it would cost W_rev = 100/11.0 = 9.1 kW; the gap 36.4 − 9.1 = 27.3 kW is exergy destroyed, and F3 draws the ledger.',
    'Book the exergy both ways: the cold recovers 100 × (300/275 − 1) = 9.09 kW of exergy, the supplied exergy is the work itself, and the generation rate is S_gen = 27.3/300 = 0.0909 kW/K.',
    'Hence, one load, four agreeing views: 0.25 of the possible, 27.3 kW destroyed, 0.0909 kW/K generated — the census holds together at every angle.',
  ], answer: 'η_II = 0.25; W = 36.4 kW, W_rev = 9.1 kW, X_dest = 27.3 kW, S_gen = 0.0909 kW/K.' },
  { kind: 'para', text: 'Sit with that 0.25 for a moment, because it is a real-world verdict, not a homework one. The first law says the fridge runs fine: 36.4 kW of work for 100 kW of cooling is honest arithmetic. The second law says a quarter of the paid lunch is thrown away — 27.3 kW of work bought nothing but entropy, at a rate of 0.0909 kW/K. F3 puts the two bills side by side: the orange actual bill, the green reversible bill, and the red block between them that no accountant can recover.' },
  { kind: 'example', title: 'The heat pump warming a 320 K room against T0 = 300 K: actual COP 4.0, load 40 kW', steps: [
    'Split the direction: a heat pump pushes heat UP into the warm room, so its reversible benchmark reads COP_rev = TH/(TH − T0).',
    'Take the benchmark: COP_rev = 320/(320 − 300) = 320/20 = 16.0 — the best pump between 300 K and 320 K.',
    'Now, the honest read: η_II = 4.0/16.0 = 0.25 — the same verdict as the fridge, one division down the COP reversal rule.',
    'Check the bills: the 40 kW load costs W = 40/4.0 = 10 kW as built and W_rev = 40/16.0 = 2.5 kW reversibly, so the gap is X_dest = 10 − 2.5 = 7.5 kW.',
    'Hence, three quarters of the room\u2019s exergy demand is being destroyed by the real compressor — 7.5 kW of it every hour the pump runs.',
  ], answer: 'η_II = 0.25; W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW.' },
  { kind: 'callout', tone: 'warn', title: 'A COP above 1 is not a violation', text: 'A COP of 4.0, or 11.0, looks like it breaks the law — more heat moved than work paid. It does not. COP is a FIRST-law read: it counts energy moved against energy paid, and most of the moved heat was going to slide the right way anyway, downhill into the cold box or up from a warm outside. The second law prices only the UPHILL part — the exergy — and THAT is capped: every real device scores 1 or less on the second-law scale. In five-year-old words: the sled rides free downhill; you pay only for the push uphill. Counting the free ride as profit is the trap.' },
  { kind: 'para', text: 'Notice the symmetry the two examples built. A fridge holding 275 K against 300 K and a pump warming 320 K against 300 K — different machines, different directions, the same 0.25. The COP reversal rule makes them comparable, which is exactly what a first-law COP can never do: is a COP of 2.75 good? Against what? Only the reversible benchmark answers, and once it has answered, fridges, pumps and engines all speak the same honest language. That shared scale is the census of the next section.' },
  { kind: 'figure', caption: 'F3 — the refrigerator census: 36.4 kW of work buys the 100 kW load, 9.1 kW would suffice, 27.3 kW is destroyed', svg: therm7CFig3() },
  { kind: 'heading', text: 'The Adiabatic Turbine and the Happy Coincidence' },
  { kind: 'para', text: 'Now a work machine with no benchmark formula preprinted — a turbine, expanding hot gas from 1200 K and 1000 kPa down to 800 K and 100 kPa, with the environment at T0 = 300 K and P0 = 100 kPa. The tool here is flow exergy ψ: the exergy a flowing stream carries, $\\psi = (h - h_0) - T_0(s - s_0)$, read at the dead state. The stream arrives rich and leaves poorer; the fall in ψ pays for the shaft work and for whatever got destroyed inside. Name the states, price the fall, and the turbine grades itself.' },
  { kind: 'example', title: 'The adiabatic turbine: air from 1200 K, 1000 kPa to 800 K, 100 kPa, with T0 = 300 K and P0 = 100 kPa', steps: [
    'Split the pricing: the stream arrives with flow exergy ψ1 and leaves with ψ2; the fall Δψ pays the work and the destruction.',
    'Take state 1: s1 − s0 = 1.005 ln 4 − 0.287 ln 10 = 1.3932 − 0.6608 = 0.7324 kJ/(kg·K), so ψ1 = (h1 − h0) − T0(s1 − s0) = 904.5 − 219.7 = 684.8 kJ/kg.',
    'Now, state 2: s2 − s0 = 1.005 ln(8/3) = 0.9857, so ψ2 = 502.5 − 295.7 = 206.8 kJ/kg.',
    'Take the fall: Δψ = 684.8 − 206.8 = 478.0 kJ/kg; the actual work is w_a = 1.005 × (1200 − 800) = 402.0 kJ/kg; so X_dest = 478.0 − 402.0 = 76.0 kJ/kg.',
    'Check with the Gouy-Stodola ledger: the adiabatic line generates s2 − s1 = 0.9857 − 0.7324 = 0.2533 kJ/(kg·K), and 300 × 0.2533 = 76.0 kJ/kg — the two ledgers agree.',
    'Now, the benchmark: the isentropic exit is T2s = 1200/1.9307 = 621.5 K (the chapter-6 pin), so w_s = 1.005 × (1200 − 621.5) = 581.4 kJ/kg.',
    'So, η_II = 402/581.4 = 0.691 — and the isentropic efficiency is the SAME 0.691, because w_a/w_s is exactly the ratio of actual to benchmark work.',
    'Hence, for an adiabatic turbine the two efficiencies coincide; the chapter-6 compressor\u2019s η_C = 0.8 doubles as its η_II the same way, and F4 draws the waterfall.',
  ], answer: 'η_II = η_isen = 0.691; X_dest = 76.0 kJ/kg, w_s = 581.4 kJ/kg.' },
  { kind: 'para', text: 'The stream\u2019s own ledger gives a second honest ratio. Of the 478.0 kJ/kg exergy fall, 402/478 = 0.841 is recovered as work and 76/478 = 0.159 is destroyed — and the shares sum to exactly 1, as shares must. Two ratios, one device: 0.691 against the isentropic benchmark, 0.841 against the stream\u2019s own fall. Neither is wrong; each answers a different question, and F4\u2019s waterfall shows the same numbers as heights.' },
  { kind: 'callout', tone: 'insight', title: 'Two honest ratios, one device', text: 'η_II = 0.691 asks: how good was the turbine against the best adiabatic expansion to the same exhaust pressure? 0.841 asks: how much of the exergy that actually LEFT the stream was caught? The first grades the machine against its reversible twin; the second grades the whole transaction against the stream. In five-year-old words: one score against the perfect student, one score against the size of the test paper. Keep them straight and every turbine table in any paper reads cleanly.' },
  { kind: 'figure', caption: 'F4 — the turbine waterfall: the 684.8 kJ/kg stream exits as 402 of work, 76.0 destroyed and 206.8 still in the exhaust', svg: therm7CFig4() },
  { kind: 'para', text: 'The coincidence deserves its name explained. For an ADIABATIC machine — no heat transfer — the isentropic benchmark between the same inlet state and exhaust pressure IS the reversible benchmark, so w_s doubles as W_max and dividing actual work by either gives the same 0.691. The chapter-6 compressor ran adiabatically too, so its η_C = 0.8 doubles as its η_II with no new computation. The shortcut holds only while the machine stays adiabatic: cool it with a jacket, and the benchmark must be rebuilt from exergy books. F4\u2019s bottom band carries the share read; the coincidence rides in the bars themselves.' },
  { kind: 'heading', text: 'The Honesty Census' },
  { kind: 'para', text: 'Time to line up the whole class for one photo — report cards for appliances, every device graded on the same 0-to-1 scale. The last row is the famous one. A resistance heater pushes 1 kW of work into a 320 K room with T0 = 300 K. Every kilojoule of work becomes heat, so the first-law score is a flawless 1.0. A perfect score! And now let the benchmark ask its one rude question: what could that same kilowatt have bought?' },
  { kind: 'example', title: 'The resistance heater: 1 kW of work into a 320 K room with T0 = 300 K', steps: [
    'Split the scandal: compute the first-law score, then the second-law score, for the same metal box.',
    'Take the first law: every kJ of work becomes heat in the room, so the first-law efficiency is 1.0 — a perfect score!',
    'Now, the benchmark: a reversible heat pump between 300 K and 320 K runs at COP_rev = 320/20 = 16.0, delivering 16 kW of heat per kW of work.',
    'So, the honest read: η_II = 1/16 = 0.0625 — the heater catches barely six percent of what the same kW could have bought.',
    'Check the destroyed line: the missing 15 of every 16 units of potential are destroyed the instant high-grade work is burned for low-grade warmth.',
    'Hence, a perfect first-law score and a near-failing second-law score live in the same box; F5 paints the heater red on the census.',
  ], answer: 'η_II = 1/16 = 0.0625 — first-law 1.0, second-law 0.0625.' },
  { kind: 'figure', caption: 'F5 — the honesty census: five devices on the 0-to-1 second-law scale, the resistance heater lowest at 0.0625', svg: therm7CFig5() },
  { kind: 'table', caption: 'The honesty census: one device, one second-law form, one number', head: ['Device', 'Second-law form', 'This census'], rows: [
    ['Heat engine', '$\\eta_{II} = \\eta_{th}/\\eta_{rev} = W/X_{in}$', '0.8'],
    ['Refrigerator', '$\\eta_{II} = \\text{COP}/\\text{COP}_{rev}$', '0.25'],
    ['Heat pump', '$\\eta_{II} = \\text{COP}/\\text{COP}_{rev}$', '0.25'],
    ['Adiabatic turbine', '$\\eta_{II} = w_a/w_s = \\eta_{isen}$', '0.691'],
    ['Resistance heater', '$\\eta_{II} = 1/\\text{COP}_{rev}$', '0.0625'],
  ] },
  { kind: 'para', text: 'Read the census column like a doctor reads vitals. The engine at 0.8 is the class best — built over centuries, and still a fifth of its potential burns away. The turbine at 0.691 is respectable for a machine with violent gradients inside. The fridge and pump at 0.25 are the quiet scandal of every kitchen: three quarters of the paid exergy destroyed to move heat a few tens of kelvins. And the heater at 0.0625 is the floor — the machine that spends its premium fuel doing the one job a child could do better with a ladder and a reversible pump.' },
  { kind: 'callout', tone: 'exam', title: 'GATE and university papers', text: 'GATE prices \u201Cavailability and irreversibility\u201D as a named section, and the second-law efficiency is its fastest instrument. The η_II = η_th/η_rev one-liner and the adiabatic coincidence η_II = η_isen are the two quickest instrument questions on the paper — each is a single division. Expect exam-style items asking for a COP ratio, a heater\u2019s 1/16, or the turbine\u2019s 0.691, all answerable inside a minute once the benchmark is named first.' },
  { kind: 'list', marker: 'roman', items: [
    'Name the benchmark first: no score means anything until the reversible best between the SAME temperatures is on the table.',
    'Price exergy recovered over exergy supplied: the definition form works on every device that has a feed to price.',
    'Grade reversed cycles by COP ratios: η_II = COP/COP_rev, with COP_rev = TL/(T0 − TL) for fridges and TH/(TH − T0) for heat pumps.',
    'Trust the adiabatic coincidence: for turbines and compressors with no heat transfer, η_II = η_isen — one benchmark, one number.',
  ] },
  { kind: 'para', text: 'Carry those four rules in the pocket and no second-law question can ambush you. The rules are ordered on purpose: benchmark before ratio, ratio before shortcut. Skipping straight to a number — the way the first-law census does — is exactly the trap this lesson exists to disarm. In five-year-old words: ask what perfect would have done, THEN grade the real one.' },
  { kind: 'heading', text: 'What the Number Is For' },
  { kind: 'callout', tone: 'theorem', title: 'The 0-to-1 scale and the design budget', text: 'Every real device sits between 0 and 1 on the second-law scale: 0 means nothing of the supplied exergy was recovered, 1 means the device matched its reversible benchmark. The distance from 1 is exactly the destroyed-exergy share — 1 − η_II of what was paid. So the design question \u201Cwhere shall I spend my improvement budget?\u201D is answered by the biggest X_dest, not the biggest first-law gap. In five-year-old words: the ruler shows how far the toy is from perfect, and the far side is where the fixing money goes.' },
  { kind: 'para', text: 'That inversion is the lesson\u2019s parting gift. A first-law audit ranks devices by energy arithmetic, and the resistance heater tops that league with its flawless 1.0 — while quietly destroying fifteen sixteenths of everything it is paid. The second-law census inverts the ranking: the heater sinks to 0.0625, the fridge and pump\u2019s 0.25 leap out as the real repair targets, and the engine\u2019s 0.8 earns its bragging rights. Same machines, same numbers, honest seats.' },
  { kind: 'para', text: 'The bookkeeping closes without residue, as it should. What the device recovered, plus what it destroyed, equals what it was paid: recovered + X_dest = X_supplied. Divide both sides by the supply and you get η_II + (destroyed share) = 1 — the census\u2019s arithmetic skeleton, the same sentence the turbine waterfall told in bars. Nothing escapes the ledger; the second law only decides where the missing share went.' },
  { kind: 'terms', items: [
    { term: 'COP reversal', def: 'Grading reversed cycles by ratio: η_II = COP/COP_rev, with COP_rev = TL/(T0 − TL) for refrigerators and TH/(TH − T0) for heat pumps.' },
    { term: 'isentropic benchmark', def: 'For an adiabatic machine, the isentropic exit defines the reversible best; its work w_s doubles as W_max, so η_II and η_isen coincide.' },
    { term: 'flow exergy ψ', def: 'The exergy a flowing stream carries: ψ = (h − h0) − T0(s − s0). Its fall across a device pays the work and the destruction.' },
    { term: 'Gouy-Stodola ledger', def: 'The pricing rule for destruction: X_dest = T0 × S_gen. The turbine\u2019s 0.2533 kJ/(kg·K) at 300 K reads 76.0 kJ/kg.' },
    { term: 'honesty census', def: 'The chapter\u2019s one-scale table: engine 0.8, fridge 0.25, heat pump 0.25, turbine 0.691, heater 0.0625 — each read against its own reversible best.' },
    { term: 'the honest efficiency', def: 'Nickname for η_II: the score that asks the ceiling before it grades, so a perfect first-law number can still fail the fair test.' },
  ] },
  { kind: 'para', text: 'One last pocket habit, then the drills. Before trusting any efficiency number, ask two questions: what was the benchmark, and what fraction of the supply came home? If the first question has no answer, the number is decoration — a first-law read wearing a crown it never earned. If the second has one, you hold η_II, you hold the destroyed share, and you know exactly where the improvement money should go. That is the whole honest efficiency, in two questions.' },
  { kind: 'formula', name: 'Second-law efficiency (the definition)', latex: '\\eta_{II} = \\frac{\\text{exergy recovered}}{\\text{exergy supplied}}', note: 'the definition against the reversible benchmark: what the device caught of what it was paid.' },
  { kind: 'formula', name: 'The heat-engine identity', latex: '\\eta_{II} = \\frac{\\eta_{th}}{\\eta_{rev}} = \\frac{W}{X_{in}}', note: 'one number, three roads: the ceiling ratio, the work ratio, the exergy ratio.' },
  { kind: 'formula', name: 'Reversed cycles (COP reversal)', latex: '\\eta_{II} = \\frac{\\text{COP}}{\\text{COP}_{rev}}', note: 'refrigerator COP_rev = TL/(T0 − TL); heat pump COP_rev = TH/(TH − T0).' },
  { kind: 'formula', name: 'The adiabatic coincidence', latex: '\\eta_{II,adiabatic} = \\eta_{isen}', note: 'for turbines and compressors with no heat transfer, the isentropic benchmark IS the reversible benchmark.' },
  { kind: 'quiz', title: 'Six-minute self-check', items: [
    { q: 'The second-law efficiency of a device compares:', options: ['the heat it takes in against the heat it rejects', 'its work output against its fuel cost', 'its first-law efficiency against a rival device of the same size', 'its COP against its thermal efficiency', 'its performance against the reversible benchmark between the same reservoirs'], answer: 4, explain: 'η_II is exergy recovered over exergy supplied — performance graded against the best possible device between the SAME two temperatures. Options 0 and 1 are first-law energy counts that never consult a ceiling; option 2 ranks rivals instead of ideals; option 3 divides two unrelated first-law ratios. Only the benchmark question is the second-law one.' },
    { q: 'An engine runs at η_th = 0.4 on a 600 K source with T0 = 300 K. Its second-law efficiency reads:', options: ['0.4', '0.5', '0.8', '0.643', '1.2'], answer: 2, explain: 'The reversible ceiling is 1 − 300/600 = 0.5, so η_II = 0.4/0.5 = 0.8: the engine caught 80 percent of its potential. Option 0 just restates the first-law score; option 1 is the ceiling itself, not the score against it; 0.643 belongs to an 840 K source; 1.2 would claim performance beyond the benchmark, which no real device reaches.' },
    { q: 'A refrigerator runs at COP 2.75 while the reversible COP between its temperatures is 11.0. Its η_II reads:', options: ['11.0/2.75', '2.75 − 11.0', '2.75/11.0 = 0.25', '2.75 × 11.0', '1.0 — the cold is kept cold'], answer: 2, explain: 'Reversed cycles grade by COP over COP_rev: 2.75/11.0 = 0.25, a quarter of the possible. Option 0 inverts the ratio (the score would exceed 1); option 1 subtracts ratios that must be divided; option 3 multiplies unrelated scales; option 4 confuses an energy balance with honesty — the cold IS kept cold while three quarters of the paid exergy is destroyed.' },
    { q: 'A resistance heater turns 1 kW of work into 1 kW of heat in a 320 K room with T0 = 300 K. Why does its first-law score of 1.0 mislead?', options: ['because the heat leaks out again overnight', 'because a reversible heat pump would have delivered 16 kW of heat from that same 1 kW, so the honest read is 1/16 = 0.0625', 'because first-law scores are always lower than second-law scores', 'because the heater\u2019s COP exceeds the second-law cap of 1', 'because resistance heat cannot warm a room above 320 K'], answer: 1, explain: 'The heater burns high-grade work for low-grade warmth: the same kilowatt driving a reversible heat pump would buy COP_rev = 320/20 = 16 kW of heat, so η_II = 1/16 = 0.0625. Option 0 misreads storage as efficiency; option 2 is backwards — first-law scores can sit ABOVE second-law ones (that is the trap); option 3 confuses the legal COP cap with the second-law cap; option 4 invents a temperature limit that no law states.' },
    { q: 'For an adiabatic turbine, which pair of efficiencies coincide?', options: ['the isentropic efficiency and the second-law efficiency', 'the thermal efficiency and the COP', 'the first-law and the second-law efficiency', 'the mechanical and the volumetric efficiency', 'none — every pair of efficiencies differs'], answer: 0, explain: 'With no heat transfer the isentropic benchmark work w_s IS the reversible maximum, so η_II = w_a/w_s = η_isen — the lesson\u2019s turbine reads 0.691 both ways. Options 1 and 2 pair efficiencies from opposite families; option 4 denies the coincidence that the 402/581.4 witness proves; option 5 names ratios from other machines entirely.' },
  ] },
  { kind: 'exercises', title: 'Graded exercises', sets: [
    { level: 'L1', questions: [
      { q: 'An engine takes heat at 600 K and rejects at 300 K, running at η_th = 0.4. Compute its η_II, and picture the bar against its ceiling.', solution: [
        'Split the read: the second-law efficiency divides the actual score by the reversible ceiling between the same temperatures.',
        'Take the ceiling: η_rev = 1 − 300/600 = 0.5.',
        'Now, the ratio: η_II = η_th/η_rev = 0.4/0.5 = 0.8.',
        'Check the second road: work over exergy gives the same 0.8 (360 over 450 on a 900 kJ intake) — S1 draws the 0.4 bar under its 0.5 ceiling.',
        'Hence, η_II = 0.8: the engine keeps 0.8 of its potential and destroys 0.2 of it.',
      ], answer: 'η_II = 0.8', figures: [{ caption: 'S1 — E1.1 drawn: the 0.4 bar sits below its 0.5 ceiling; the honest read is 0.8', svg: therm7CS1() }] },
      { q: 'A fridge keeps a 275 K cold space in a 300 K room at COP 2.75. Exam-style one-liner: price its second-law efficiency.', solution: [
        'Split the rule: reversed cycles grade by COP over COP_rev.',
        'Take the benchmark: COP_rev = TL/(T0 − TL) = 275/(300 − 275) = 11.0.',
        'Now, the ratio: η_II = 2.75/11.0 = 0.25.',
        'Check the scale: 0.25 means the real fridge pays four times the reversible work bill — 36.4 kW against 9.1 kW on a 100 kW load.',
        'Hence, η_II = 0.25.',
      ], answer: 'η_II = 0.25' },
    ] },
    { level: 'L2', questions: [
      { q: 'A heat pump holds a 320 K room against a 300 K outdoors at COP 4.0. Exam-style: read its η_II and give the verdict on its compressor.', solution: [
        'Split the rule: heat pumps use the same COP reversal, with COP_rev = TH/(TH − T0).',
        'Take the benchmark: COP_rev = 320/(320 − 300) = 320/20 = 16.0.',
        'Now, the ratio: η_II = 4.0/16.0 = 0.25.',
        'Check the verdict: a quarter of the possible — three quarters of the paid exergy dies in the real compressor.',
        'Hence, η_II = 0.25.',
      ], answer: 'η_II = 0.25' },
      { q: 'The resistance heater of the census: 1 kW of work heats a 320 K room with T0 = 300 K. Compute its η_II and say what the first-law 1.0 hides.', solution: [
        'Split the scandal: the first-law 1.0 counts energy; the second law counts exergy against the reversible best.',
        'Take the benchmark: a reversible heat pump between 300 K and 320 K delivers COP_rev = 320/20 = 16 kW of heat per kW of work.',
        'Now, the ratio: η_II = 1/16 = 0.0625.',
        'Check what 1.0 hides: the heater never asks its work to lift heat uphill first — 15 of every 16 units of potential are destroyed on contact.',
        'Hence, η_II = 0.0625: a perfect first-law score over the worst census number.',
      ], answer: 'η_II = 1/16 = 0.0625' },
      { q: 'A fridge carries a 100 kW cooling load at COP 2.75. What work does it draw?', solution: [
        'Split the read: COP equals load over work, so W equals load divided by COP.',
        'Take the numbers: W = 100/2.75 = 36.4 kW.',
        'Check the benchmark bill: reversibly the same load would cost 100/11.0 = 9.1 kW.',
        'Hence, W = 36.4 kW — about four times the reversible bill.',
      ], answer: 'W = 36.4 kW' },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the same 100 kW load reversibly and price the destruction: find W_rev, X_dest, and the ledger that ties them.', solution: [
        'Split the ledger: destruction is the gap between the actual work bill and the reversible one.',
        'Take the reversible bill: W_rev = 100/11.0 = 9.1 kW.',
        'Now, the actual bill: 36.4 kW from the previous exercise.',
        'So, X_dest = 36.4 − 9.1 = 27.3 kW of exergy destroyed for as long as the real fridge runs.',
        'Check the shares: the cold recovers 9.09 kW of exergy, so the destroyed 27.3 sits against the reversible 9.1 — S2 shades the red gap.',
        'Hence, W_rev = 9.1 kW and X_dest = 27.3 kW.',
      ], answer: 'W_rev = 9.1 kW, X_dest = 27.3 kW', figures: [{ caption: 'S2 — E3.1 drawn: 36.4 kW actual against 9.1 kW reversible; the red 27.3 kW block is destruction', svg: therm7CS2() }] },
      { q: 'The adiabatic turbine of the lesson: w_a = 402 kJ/kg against the isentropic benchmark w_s = 581.4 kJ/kg. Price η_II and confirm the coincidence.', solution: [
        'Split the two names: the second-law ratio divides actual work by the reversible benchmark; the isentropic efficiency divides it by w_s.',
        'Take the adiabatic claim: with no heat transfer the isentropic expansion IS the reversible benchmark, so w_s doubles as W_max.',
        'Now, the ratio: η_II = 402/581.4 = 0.691.',
        'So, the isentropic efficiency reads 402/581.4 = 0.691 too — the two names coincide, and S3 draws the bar pair.',
        'Hence, η_II = η_isen = 0.691.',
      ], answer: 'η_II = η_isen = 0.691', figures: [{ caption: 'S3 — E3.2 drawn: 402 of actual work against the 581.4 benchmark; the ratio reads 0.691', svg: therm7CS3() }] },
      { q: 'The chapter-6 compressor ran adiabatically at η_C = 0.8. Exam-style: state its η_II and justify the shortcut.', solution: [
        'Split the claim: for an adiabatic compressor the isentropic work IS the reversible benchmark between the same states.',
        'Take the identity: η_II compares actual work to the reversible minimum, and on the adiabatic line that minimum is exactly the isentropic work.',
        'So, η_II = η_C = 0.8 — the coincidence holds for the compression direction too.',
        'Check the boundary: the shortcut needs the adiabatic condition; with jacket cooling the benchmark must be rebuilt from exergy books.',
        'Hence, η_II = 0.8, no new computation needed.',
      ], answer: 'η_II = η_C = 0.8 (adiabatic)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Read the turbine stream\u2019s own ledger: of the 478.0 kJ/kg exergy fall, how much is recovered as work and how much is destroyed? Do the shares sum to 1?', solution: [
        'Split the fall: Δψ = 684.8 − 206.8 = 478.0 kJ/kg leaves the stream.',
        'Take the recovered share: w_a/Δψ = 402/478 = 0.841.',
        'Now, the destroyed share: X_dest/Δψ = 76/478 = 0.159.',
        'Check the sum: 0.841 + 0.159 = 1 exactly — every kJ of the fall is either caught or killed.',
        'Hence, 0.841 recovered, 0.159 destroyed, and the shares sum to 1.',
      ], answer: '0.841 recovered, 0.159 destroyed — sum 1' },
      { q: 'Exam-style: the heat pump carries a 40 kW load at COP 4.0 with COP_rev 16.0. Price W, W_rev and X_dest.', solution: [
        'Split the bills: the actual work, the reversible work, and the gap between them.',
        'Take the actual bill: W = 40/4.0 = 10 kW.',
        'Now, the reversible bill: W_rev = 40/16.0 = 2.5 kW.',
        'So, X_dest = 10 − 2.5 = 7.5 kW of exergy destroyed.',
        'Hence, W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW.',
      ], answer: 'W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW' },
      { q: 'For the census fridge, compute the entropy generation rate and confirm it prices the 27.3 kW of destruction.', solution: [
        'Split the route: the Gouy-Stodola ledger prices destruction as X_dest = T0 × S_gen at the 300 K environment.',
        'Take the rate: S_gen = X_dest/T0 = 27.3/300 = 0.0909 kW/K.',
        'Now, the cross-check: the fridge\u2019s own entropy audit on the cold side gives the same generation, since the room absorbs the match.',
        'Check the pricing: 300 × 0.0909 = 27.27 ≈ 27.3 kW — the ledger closes.',
        'Hence, S_gen = 0.0909 kW/K, pricing X_dest = 27.3 kW.',
      ], answer: 'S_gen = 0.0909 kW/K (X_dest = 27.3 kW)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Engine A: source 600 K, η_th 0.40, η_II 0.80. Engine B: source 840 K, η_th 0.45, η_II 0.70. Which engine wastes more of its potential, and why does the first law hide it?', solution: [
        'Split the scores: the first law says B is better (0.45 over 0.40); the second law suspects the opposite.',
        'Take the ceilings: A\u2019s is 1 − 300/600 = 0.5; B\u2019s is 1 − 300/840 = 0.643.',
        'Now, the honest reads: 0.40/0.5 = 0.80 for A and 0.45/0.643 = 0.70 for B — the lesson\u2019s pinned pair.',
        'So, B wastes 0.30 of its richer potential against A\u2019s 0.20: the hotter feed made B\u2019s test harder, and B flunked more of it.',
        'Hence, the hotter source\u2019s engine wastes more of its potential; the first-law gap alone never shows it.',
      ], answer: 'engine B wastes more (0.30 against 0.20)' },
      { q: 'Exam-style: to what COP must the census fridge be improved, at the same temperatures, for η_II = 0.5?', solution: [
        'Split the rule: η_II = COP/COP_rev with COP_rev fixed by the temperatures alone.',
        'Take the benchmark: COP_rev = 11.0 at 275 K against 300 K.',
        'Now, solve: COP = η_II × COP_rev = 0.5 × 11.0 = 5.5.',
        'Check the doubling: from 2.75 to 5.5 exactly doubles the score, and the destroyed share falls from 0.75 to 0.5.',
        'Hence, the fridge needs COP = 5.5.',
      ], answer: 'COP = 5.5' },
    ] },
    { level: 'L6', questions: [
      { q: 'Prove for the adiabatic turbine that η_II = η_isen, then verify the proof on the 402/581.4 witness.', solution: [
        'Split the definitions: η_II = W/X_in against the reversible benchmark; η_isen = w_a/w_s against the isentropic benchmark.',
        'Take the adiabatic claim: with q = 0 the reversible path between the inlet state and the exhaust pressure is exactly the isentropic expansion, so X_in = w_s per kilogram.',
        'Now, the collapse: η_II = w_a/w_s = η_isen — the two definitions are one sentence apart.',
        'Check the witness: 402/581.4 = 0.691 computed both ways, the lesson\u2019s pinned number.',
        'Hence, proven: η_II = η_isen for the adiabatic turbine, witnessed at 0.691.',
      ], answer: 'η_II = η_isen = 0.691 (proven and witnessed)' },
      { q: 'The honesty essay: set the heater\u2019s first-law 1.0 against its η_II = 0.0625, and write what the second-law census adds to a design review.', solution: [
        'Split the essay: a design review must rank where improvement money goes; first-law scores rank nothing.',
        'Take the census: engine 0.8, fridge 0.25, heat pump 0.25, turbine 0.691, heater 0.0625 — the heater sits last despite its perfect first-law score.',
        'Now, the mechanism: η_II = exergy recovered over exergy supplied, so 1 − η_II is the destroyed share — the exact bill improvement could reclaim.',
        'So, the budget goes to the biggest X_dest, not the biggest first-law gap: the heater\u2019s 15/16 destroyed share outranks every other defect on the sheet.',
        'Hence, the census converts efficiency talk into a ranked repair list — that is what the second law adds.',
      ], answer: 'the census ranks devices by destroyed-exergy share: 1 − η_II is the repairable bill' },
    ] },
  ] },
  // seat-C continuation marker
]

export const lessonTherm7C: Lesson = { id: 'therm-second-law-efficiency', number: '7.3', title: 'Second-Law Efficiency', concepts: ['second-law efficiency', 'first-law efficiency', 'reversible benchmark', 'exergy recovered', 'exergy supplied', 'COP reversal', 'the honest efficiency'], objectives: ['say why first-law efficiency alone can mislead', 'define second-law efficiency as exergy recovered over exergy supplied', 'compute η_II of a heat engine both ways: η_th/η_rev and W/X_in', 'compute the second-law efficiency of refrigerators and heat pumps from COP ratios', 'price the adiabatic turbine\u2019s η_II and prove it equals the isentropic efficiency', 'read the resistance heater\u2019s honesty census'], prerequisites: ['therm-exergy-destroyed-entropy-generated', 'therm-isentropic-processes-efficiency'], sources: ['thermo-ch07-ground'], blocks: therm7CBlocks }

export const chapter7: Chapter = {
  number: 7,
  slug: 'exergy-and-irreversibility',
  title: 'Exergy and Irreversibility',
  summary: 'Exergy as the work potential measured against the dead state (the useful-work split from the atmosphere\u2019s share, the exergy and anergy of heat at any reservoir grade, the nonflow and flow exergy read term by term), the Gouy-Stodola pricing of destruction (X_dest = T0 S_gen, the two-route ledgers, the decrease-of-exergy principle), and the second-law efficiency (the honest ratio against the reversible benchmark, from engines, refrigerators and heat pumps to the adiabatic turbine\u2019s happy coincidence).',
  status: 'complete',
  lessons: [lessonTherm7A, lessonTherm7B, lessonTherm7C],
}

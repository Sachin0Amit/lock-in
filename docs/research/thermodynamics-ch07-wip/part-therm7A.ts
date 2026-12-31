import type { Lesson } from '../../../src/data/library/types'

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

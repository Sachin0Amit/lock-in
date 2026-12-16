/* part-mech1003-s1 — seat 10.3 'The Synthesis: Four Formulations, One Mechanics' (ENG RUN 18, orchestrator-writes
 * after the 16th+17th consecutive empty swarm deaths). Every number rides the 78 GREEN pins of
 * scripts/pin_check_mech10.py at the pinned rounding exactly. Helper family mech10C (disjoint from
 * mech10A/mech10B/mech10D), palette c10C value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute:
 * every witness, figure, quiz item and exercise below is OUR OWN. Reference ground: MIT OCW 2.003SC
 * Lagrange register + the banked Chula ch.6 virtual-work real-book register + IIT Guwahati ME101
 * (SOURCE_LOG eng-mech-ch10-ground). */
import type { Lesson, Block } from '../../../src/data/library/types'

const c10C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f10C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10CTxt = (x: number, y: number, s: string, size = 13, color = c10C.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f10C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10CLine = (x1: number, y1: number, x2: number, y2: number, color = c10C.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10CCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10CDot = (x: number, y: number, color = c10C.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech10CArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c10C.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech10CArrow = (x1: number, y1: number, x2: number, y2: number, color = c10C.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10CDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c10C.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10CTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech10CTxt(mx, my - off, label, 11.5, color)
  return mech10CLine(x1, y1, x2, y2, color, 1.2) + mech10CDot(x1, y1, color, 2.2) + mech10CDot(x2, y2, color, 2.2) + lbl
}
const mech10CBadge = (x: number, y: number, label: string, fill = c10C.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech10CTxt(x, y + 4.5, label, 11, c10C.white, 'middle', '700')
}
const mech10CHatch = (x: number, y: number, w: number, color = c10C.mid): string => {
  const out: string[] = [mech10CLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10CLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech10CPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c10C.white}" stroke="${c10C.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c10C.ink}"/>`
const mech10CNum = (x: number, y: number, n: string, ring = c10C.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c10C.white}" stroke="${ring}" stroke-width="3"/>` +
  mech10CTxt(x, y + 4.5, n, 13, c10C.ink, 'middle', '700')

/* F1 — the four-engine map. */
function mech10CF1(): string {
  const b: string[] = []
  b.push(mech10CCirc(370, 118, 62, c10C.white, c10C.ink, 2.4))
  b.push(mech10CTxt(370, 108, 'ONE witness', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(370, 126, 'the 10.2 Atwood', 11.5, c10C.tealInk))
  b.push(mech10CTxt(370, 144, 'a = 0.430683 m s⁻²', 11.5, c10C.teal, 'middle', '700'))
  b.push(mech10CRect(40, 42, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(140, 66, '1 · Newton\u2019s rows', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(140, 86, 'forces, tensions, reactions', 11, c10C.mid))
  b.push(mech10CRect(500, 42, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(600, 66, '2 · Work-energy', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(600, 86, 'speed at a POSITION', 11, c10C.mid))
  b.push(mech10CRect(40, 160, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(140, 184, '3 · Impulse-momentum', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(140, 204, 'speed at a TIME', 11, c10C.mid))
  b.push(mech10CRect(500, 160, 200, 62, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(600, 184, '4 · Lagrange\u2019s engine', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(600, 204, 'the row itself, constraints heavy', 11, c10C.mid))
  b.push(mech10CArrow(240, 84, 320, 100, c10C.green, 2))
  b.push(mech10CArrow(500, 84, 424, 100, c10C.green, 2))
  b.push(mech10CArrow(240, 178, 320, 142, c10C.green, 2))
  b.push(mech10CArrow(500, 178, 424, 142, c10C.green, 2))
  b.push(mech10CBadge(370, 232, 'four engines, one digit set', c10C.teal))
  b.push(mech10CTxt(370, 262, 'the formulation is a bookkeeping choice — the physics underneath is the same mechanics', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The four engine map with the shared Atwood witness at the centre and the four formulations around it', b.join(''))
}

/* F2 — the Atwood four-panel read. */
function mech10CF2(): string {
  const b: string[] = []
  const px = 120, py = 74, R = 34
  // panel frame split into four
  b.push(mech10CRect(26, 40, 346, 104, c10C.panel, '', 0, 8))
  b.push(mech10CCirc(px, py, R, c10C.white, c10C.ink, 2.2))
  b.push(mech10CDot(px, py))
  b.push(mech10CLine(78, py - 30, px - R, py, c10C.ink, 2))
  b.push(mech10CLine(px + R, py, 168, py + 30, c10C.ink, 2))
  b.push(mech10CRect(58, py - 24, 34, 34, c10C.amber, c10C.ink, 1.5, 3))
  b.push(mech10CTxt(75, py - 2, '2', 11.5, c10C.ink, 'middle', '700'))
  b.push(mech10CRect(162, py + 14, 34, 34, c10C.amber, c10C.ink, 1.5, 3))
  b.push(mech10CTxt(179, py + 36, '3', 11.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(262, 62, 'A · Newton — three rows', 12, c10C.ink, 'start', '700'))
  b.push(mech10CTxt(262, 84, 'T₂ = 28.1380 N · T₁ = 20.4814 N', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(262, 102, 'torque row closes: α = 2.8712 rad s⁻²', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(262, 128, '→ a = 0.430683 m s⁻²', 11.5, c10C.teal, 'start', '700'))
  b.push(mech10CRect(396, 40, 318, 104, c10C.panel, '', 0, 8))
  b.push(mech10CTxt(412, 62, 'B · Work-energy', 12, c10C.ink, 'start', '700'))
  b.push(mech10CRect(410, 100, 26, 26, c10C.green, c10C.sep, 1, 4))
  b.push(mech10CTxt(423, 118, '9.81 J', 10, c10C.ink, 'middle'))
  b.push(mech10CArrow(444, 113, 474, 113, c10C.mid, 1.8))
  b.push(mech10CRect(478, 100, 26, 26, c10C.green, c10C.sep, 1, 4))
  b.push(mech10CTxt(491, 118, 'v²', 10.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(560, 84, 'after 1 m: 9.81 J = ½ M_eq v²', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(560, 104, 'v = 0.9281 m s⁻¹', 11.5, c10C.teal, 'start', '700'))
  b.push(mech10CTxt(560, 128, 'no time appears anywhere', 11, c10C.mid, 'start'))
  b.push(mech10CRect(26, 156, 346, 104, c10C.panel, '', 0, 8))
  b.push(mech10CTxt(42, 178, 'C · Impulse-momentum', 12, c10C.ink, 'start', '700'))
  b.push(mech10CTxt(42, 200, '19.62 N·s over 2 s = M_eq · v', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(42, 220, 'v(2 s) = 0.8614 m s⁻¹ · s = 0.8614 m', 11.5, c10C.teal, 'start', '700'))
  b.push(mech10CTxt(42, 244, 'pulley sweeps θ = 5.7424 rad', 11, c10C.ink, 'start'))
  b.push(mech10CRect(396, 156, 318, 104, c10C.panel, '', 0, 8))
  b.push(mech10CTxt(412, 178, 'D · Lagrange', 12, c10C.ink, 'start', '700'))
  b.push(mech10CTxt(412, 200, 'M_eq ÿ = (m₂ − m₁)g — one row', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(412, 222, 'tensions never entered the algebra', 11.5, c10C.teal, 'start', '700'))
  b.push(mech10CTxt(412, 246, '→ a = 9.81/22.7778 = 0.430683 m s⁻²', 11, c10C.ink, 'start'))
  return mech10CSvg(740, 280, 'Four panels showing the same Atwood witness solved by Newton work-energy impulse-momentum and Lagrange to identical digits', b.join(''))
}

/* F3 — the census table drawing. */
function mech10CF3(): string {
  const b: string[] = []
  b.push(mech10CTxt(370, 34, 'the formulation census: match the question species to the engine', 12.5, c10C.ink, 'middle', '700'))
  const rows: [string, string, string][] = [
    ['forces, tensions, reactions', 'Newton\u2019s rows', 'the rope load 28.1380 N'],
    ['speed at a position', 'Work-energy', 'v = 0.9281 after 1 m'],
    ['speed at a time', 'Impulse-momentum', 'v = 0.8614 at 2 s'],
    ['many bodies, few coordinates', 'Lagrange\u2019s engine', 'one row, a = 0.430683'],
  ]
  const y0 = 62
  for (let i = 0; i < 4; i++) {
    const y = y0 + i * 48
    b.push(mech10CRect(60, y, 250, 40, i % 2 === 0 ? c10C.panel : c10C.white, c10C.sep, 1.2, 6))
    b.push(mech10CTxt(75, y + 25, rows[i][0], 11.5, c10C.ink, 'start'))
    b.push(mech10CArrow(312, y + 20, 352, y + 20, c10C.amber, 2))
    b.push(mech10CRect(356, y, 190, 40, i % 2 === 0 ? c10C.white : c10C.panel, c10C.sep, 1.2, 6))
    b.push(mech10CTxt(451, y + 25, rows[i][1], 11.5, c10C.ink, 'middle', '700'))
    b.push(mech10CArrow(548, y + 20, 580, y + 20, c10C.amber, 2))
    b.push(mech10CTxt(588, y + 25, rows[i][2], 11, c10C.teal, 'start'))
  }
  b.push(mech10CTxt(370, 266, 'the census is the exam\u2019s first move: read what is ASKED, then pick the engine that answers it directly', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The census table mapping four question species to their four engines with the witness digits as proof', b.join(''))
}

/* F4 — the rod promise closure. */
function mech10CF4(): string {
  const b: string[] = []
  const px = 130, py = 66
  b.push(mech10CHatch(px - 34, py - 12, 68))
  b.push(mech10CPin(px, py))
  b.push(mech10CLine(px, py, px, py + 88, c10C.ink, 4))
  b.push(mech10CRect(px - 5, py + 84, 10, 10, c10C.amber, c10C.ink, 1.2))
  b.push(mech10CArc(px, py, 44, Math.PI / 2 - 0.6, Math.PI / 2, c10C.amber, 2))
  b.push(mech10CTxt(px + 54, py + 30, 'θ from horizontal', 11, c10C.amber, 'start'))
  b.push(mech10CTxt(px, py + 118, 'm = 6 kg · L = 1.2 m', 11.5, c10C.mid))
  b.push(mech10CTxt(px, py + 138, 'the rod falls to vertical', 11.5, c10C.ink))
  b.push(mech10CBadge(130, 232, 'ω = √(3g/L) = 4.952272 rad s⁻¹', c10C.green))
  // energy bar
  b.push(mech10CTxt(400, 62, 'the promise, priced twice', 12.5, c10C.ink, 'start', '700'))
  b.push(mech10CRect(400, 84, 40, 96, c10C.green, c10C.sep, 1.2, 4))
  b.push(mech10CTxt(420, 200, 'K = 35.316 J', 11, c10C.tealInk, 'middle'))
  b.push(mech10CTxt(400, 220, 'energy\u2019s read (9.1): mgL/2', 11, c10C.mid, 'start'))
  b.push(mech10CTxt(400, 238, 'Lagrange\u2019s read: ½Iω² same digit', 11, c10C.mid, 'start'))
  b.push(mech10CTxt(610, 84, 'I = mL²/3 = 2.88 kg m²', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(610, 106, 'ω² = 3g/L = 24.525 s⁻²', 11, c10C.ink, 'start'))
  b.push(mech10CTxt(610, 128, '½ × 2.88 × 24.525 = 35.316 J', 11, c10C.green, 'start', '700'))
  b.push(mech10CTxt(610, 150, 'mgL/2 = 35.316 J', 11, c10C.green, 'start', '700'))
  b.push(mech10CBadge(610, 190, 'the 8.1 promise kept', c10C.amber))
  b.push(mech10CTxt(370, 262, 'energy and Lagrange are the same promise in two dialects — the acceleration route of ch.8 agreed first', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The rod falling to vertical with its angular velocity badge and the kinetic energy bar priced identically by energy and Lagrange', b.join(''))
}

/* F5 — the decision chart. */
function mech10CF5(): string {
  const b: string[] = []
  b.push(mech10CRect(290, 34, 160, 52, c10C.panel, c10C.sep, 1.4, 8))
  b.push(mech10CTxt(370, 56, 'what is ASKED?', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(370, 74, 'the census\u2019s first move', 10.5, c10C.mid))
  const branches: [string, string, string][] = [
    ['reactions or tensions?', 'Newton\u2019s rows', 'T₂ = 28.1380 N'],
    ['speed at a position?', 'Work-energy', 'v = 0.9281 m s⁻¹'],
    ['speed at a time?', 'Impulse-momentum', 'v = 0.8614 m s⁻¹'],
    ['many bodies, one coordinate?', 'Lagrange\u2019s engine', 'M_eq ÿ = (m₂ − m₁)g'],
  ]
  const xs = [40, 210, 400, 570]
  for (let i = 0; i < 4; i++) {
    b.push(mech10CArrow(370 - (150 - i * 40) * 0, 86, xs[i] + 65, 118, c10C.amber, 1.8))
    b.push(mech10CRect(xs[i], 118, 150, 52, c10C.white, c10C.sep, 1.4, 8))
    b.push(mech10CTxt(xs[i] + 75, 138, branches[i][0], 11, c10C.ink, 'middle', '700'))
    b.push(mech10CArrow(xs[i] + 75, 170, xs[i] + 75, 190, c10C.green, 1.8))
    b.push(mech10CRect(xs[i], 192, 150, 44, c10C.panel, c10C.sep, 1.2, 8))
    b.push(mech10CTxt(xs[i] + 75, 212, branches[i][1], 11.5, c10C.ink, 'middle', '700'))
    b.push(mech10CTxt(xs[i] + 75, 260, branches[i][2], 10.5, c10C.teal, 'middle'))
  }
  return mech10CSvg(740, 280, 'The decision chart branching from the question asked to the engine that answers it with the witness digits', b.join(''))
}

/* F6 — the exam-register pricing chart. */
function mech10CF6(): string {
  const b: string[] = []
  b.push(mech10CTxt(370, 34, 'the exam register: GATE-style archetypes priced to their engines', 12.5, c10C.ink, 'middle', '700'))
  const rows: [string, string, string][] = [
    ['pulley + rope: find the tensions', 'Newton\u2019s rows', '2 rows + torque row'],
    ['block slides: speed after 1 m', 'Work-energy', 'one integral, no time'],
    ['flywheel + brake: v at t = 2 s', 'Impulse-momentum', 'areas, no positions'],
    ['crank-slider: equation for θ(t)', 'Lagrange', 'one coordinate, one row'],
  ]
  const y0 = 58
  for (let i = 0; i < 4; i++) {
    const y = y0 + i * 50
    b.push(mech10CRect(50, y, 300, 42, i % 2 === 0 ? c10C.panel : c10C.white, c10C.sep, 1.2, 6))
    b.push(mech10CNum(70, y + 21, String(i + 1), i % 2 === 0 ? c10C.green : c10C.amber))
    b.push(mech10CTxt(90, y + 26, rows[i][0], 11, c10C.ink, 'start'))
    b.push(mech10CArrow(352, y + 21, 386, y + 21, c10C.amber, 1.8))
    b.push(mech10CRect(390, y, 150, 42, c10C.white, c10C.sep, 1.2, 6))
    b.push(mech10CTxt(465, y + 26, rows[i][1], 11.5, c10C.ink, 'middle', '700'))
    b.push(mech10CTxt(550, y + 26, rows[i][2], 10.5, c10C.mid, 'start'))
  }
  b.push(mech10CTxt(370, 266, 'the pricing rule: pay for what the question asks — nothing more, nothing earlier', 11.5, c10C.tealInk))
  return mech10CSvg(740, 280, 'The exam register pricing four GATE style archetypes to their cheapest engines', b.join(''))
}

/* S1 — the work-energy ledger at 2.25 m (L2 solution figure). */
function mech10CS1(): string {
  const b: string[] = []
  b.push(mech10CTxt(370, 40, 'the work-energy ledger at s = 2.25 m', 12.5, c10C.ink, 'middle', '700'))
  b.push(mech10CRect(150, 80, 190, 96, c10C.amber, c10C.sep, 1.4, 6))
  b.push(mech10CTxt(245, 138, 'work in', 12, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(245, 158, '(m₂ − m₁)g·s = 9.81 × 2.25', 11, c10C.ink, 'middle'))
  b.push(mech10CTxt(245, 176, '= 22.0725 J', 11.5, c10C.amber, 'middle', '700'))
  b.push(mech10CArrow(348, 128, 400, 128, c10C.green, 2))
  b.push(mech10CTxt(374, 116, '=', 13, c10C.ink, 'middle', '700'))
  b.push(mech10CRect(412, 80, 190, 96, c10C.green, c10C.sep, 1.4, 6))
  b.push(mech10CTxt(507, 138, 'kinetic out', 12, c10C.ink, 'middle', '700'))
  b.push(mech10CTxt(507, 158, '½ M_eq v² = ½ × 22.7778 × v²', 11, c10C.ink, 'middle'))
  b.push(mech10CTxt(507, 176, 'v = 1.3921 m s⁻¹', 11.5, c10C.teal, 'middle', '700'))
  b.push(mech10CTxt(370, 214, 'v² = 2 × 9.81 × 2.25 / 22.7778 = 1.938074 → v = 1.3921 m s⁻¹', 11.5, c10C.tealInk, 'middle'))
  b.push(mech10CBadge(370, 246, 'ledgers balance to the digit', c10C.teal))
  return mech10CSvg(740, 280, 'The work energy ledger showing 22.0725 joules of net work becoming the kinetic energy at 1.3921 metres per second', b.join(''))
}

/* S2 — the v-t graph with the area closure (L4 solution figure). */
function mech10CS2(): string {
  const b: string[] = []
  const ox = 100, oy = 216, W = 520, H = 140
  b.push(mech10CArrow(ox, oy, ox + W, oy, c10C.ink, 1.8))
  b.push(mech10CArrow(ox, oy, ox, oy - H, c10C.ink, 1.8))
  b.push(mech10CTxt(ox + W / 2, oy + 24, 'time t (s)', 11.5, c10C.ink, 'middle'))
  b.push(mech10CTxt(ox - 10, oy - H - 8, 'v (m s⁻¹)', 11, c10C.ink, 'start', '700'))
  const scaleT = (W - 70) / 2.6, scaleV = (H - 20) / 1.0
  const vX = (t: number) => ox + t * scaleT
  const vY = (v: number) => oy - v * scaleV
  b.push(mech10CLine(vX(0), vY(0), vX(2.1549), vY(0.9281), c10C.orange, 2.6))
  b.push(`<polygon points="${vX(0)},${vY(0)} ${vX(2.1549)},${vY(0.9281)} ${vX(2.1549)},${vY(0)}" fill="${c10C.panel}" opacity="0.85"/>`)
  b.push(mech10CLine(vX(2.1549), vY(0), vX(2.1549), vY(0.9281), c10C.sep, 1.2, '4 3'))
  b.push(mech10CTxt(vX(2.1549), vY(0.9281) - 12, 'v = 0.9281 at t = 2.1549 s', 11, c10C.ink, 'end', '700'))
  b.push(mech10CTxt(vX(1.1), vY(0.62), 'slope = a = 0.430683 m s⁻²', 11, c10C.orange, 'start'))
  b.push(mech10CTxt(vX(1.55), vY(0.22), 'area = s = 1.0000 m', 11, c10C.teal, 'start', '700'))
  for (const t of [1, 2]) {
    b.push(mech10CLine(vX(t), oy, vX(t), oy + 5, c10C.mid, 1.2))
    b.push(mech10CTxt(vX(t), oy + 18, t.toFixed(0), 10.5, c10C.mid, 'middle'))
  }
  for (const v of [0.5, 1.0]) {
    b.push(mech10CLine(ox - 5, vY(v), ox, vY(v), c10C.mid, 1.2))
    b.push(mech10CTxt(ox - 8, vY(v) + 4, v.toFixed(1), 10.5, c10C.mid, 'end'))
  }
  b.push(mech10CTxt(370, 262, 'impulse-momentum answered the time question; the triangle\u2019s area closes the 1 m drop exactly', 11.5, c10C.tealInk, 'middle'))
  return mech10CSvg(740, 280, 'The velocity time graph of the Atwood with slope 0.430683 reaching 0.9281 at 2.1549 seconds and the shaded area closing one metre', b.join(''))
}

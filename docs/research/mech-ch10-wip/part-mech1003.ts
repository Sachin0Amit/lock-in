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
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'One witness, four engines' },
  { kind: 'para', text: 'This book has been building toward a single sentence: the formulations are not different physics — they are different bookkeeping for the same physics. Newton\u2019s rows, the work-energy ledger of chapter 9, the impulse-momentum ledger of chapter 9, and Lagrange\u2019s engine of 10.2 all read the same machine and must agree digit for digit wherever their reach overlaps. This lesson proves that agreement on ONE shared witness, then extracts the census the whole book has been promising.' },
  { kind: 'para', text: 'The witness is 10.2\u2019s massive-pulley Atwood: $m_1 = 2$ kg rising, $m_2 = 3$ kg falling over a pulley with $I = 0.4$ kg m² and $R = 0.15$ m. It carries the two features that make the synthesis honest — a constraint bond (the inextensible rope, which welds four motions into one coordinate) and a rotational inertia (the pulley, which punishes any bookkeeping that forgets it). Every engine must face both features on equal terms.' },
  { kind: 'para', text: 'The payoff is the census. When an examination question asks for a tension, Newton\u2019s rows are the honest tool; for a speed at a known position, work-energy; for a speed at a known time, impulse-momentum; for a constraint-heavy multi-body machine\u2019s equation of motion, Lagrange. One witness priced by all four engines — $a = 0.430683$ m s⁻², $v = 0.9281$ m s⁻¹ after 1 m, $v = 0.8614$ m s⁻¹ at 2 s — is the whole argument, drawn once in Figure 1.' },
  { kind: 'para', text: 'The witness was chosen deliberately from 10.2\u2019s roster rather than invented fresh, and the reason is the ledger discipline this book runs on: every digit it will produce below is already brute-forced GREEN in the pin engine \u2014 the tensions, the speeds, the swept angle, the rod\u2019s kept promise \u2014 so the four engines are compared against numbers nobody rounded by hand. Re-using a witness also lets the synthesis re-read old friends: the rope bond of chapter 8\u2019s rolling pair, the energy ledgers of chapter 9, the coordinate census of 10.1, all meeting in one machine. New machines teach methods; a familiar machine teaches COMPARISONS \u2014 and comparison is this lesson\u2019s whole business.' },
  { kind: 'callout', tone: 'insight', title: 'What a formulation buys', text: 'Choosing an engine is choosing what you pay attention to. Newton tracks forces every instant; work-energy tracks positions; impulse-momentum tracks clock time; Lagrange tracks the coordinates alone and lets the constraints fade into the geometry. The digits never disagree — the witness below makes that refusal to disagree visible.' },
  { kind: 'para', text: 'How to read this lesson: each of sections 2 through 5 runs ONE engine on the witness, in the order the book built them, and each section closes with the digit that engine owns. Section 6 then collects the engines into the census, keeps the book\u2019s three standing promises (the rod, the crank-slider, the deformable door), and walks the whole ten-chapter spine once. The exercises repeat the ritual on fresh machines — a new Atwood, a massless pulley, a time question, the doorstep preview — so the census becomes reflex rather than recitation.' },
]

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The witness and the four reads' },
  { kind: 'para', text: 'Restate the machine once, with the numbers pinned. The rope is inextensible and slip-free on the pulley rim, so every part of the machine moves together: when $m_2$ descends $y$, $m_1$ rises $y$ and the pulley spins through $y/R$. The rope tension is the same scalar game on both sides ONLY if the pulley is massless — here it is not, so Newton\u2019s rows will carry two tensions ($T_1$, $T_2$) and a torque row, while Lagrange will carry neither. The equivalent mass folds the spin inertia: $M_{eq} = m_1 + m_2 + I/R^2 = 2 + 3 + 0.4/0.0225 = 22.7778$ kg, of which $I/R^2 = 17.7778$ kg is the pulley wearing a translation disguise.' },
  { kind: 'para', text: 'The bond discipline deserves its own sentence, because it decides which engines are even legal here. The rope bond is integrable — it ties a POSITION (the rope\u2019s travel) to the pulley\u2019s orientation, so it is holonomic and 10.1\u2019s coordinate census prices the machine at one degree of freedom. That holonomic gate is what admits Lagrange at all; the general rolling disk of 8.5, whose bond ties VELOCITIES without integrating, would bar the coordinate route. The synthesis below is therefore also a statement about which witnesses can carry it: position-level bonds, all of them.' },
  { kind: 'para', text: 'The net drive is the imbalance of the two weights: $(m_2 - m_1)g = 9.81$ N. Everything every engine will compute flows from that single number and the equivalent mass: $a = 9.81/22.7778 = 0.430683$ m s⁻². Figure 1 maps the four engines around this one witness; the sections below walk each panel of Figure 2 in turn and confirm the same digits from each direction.' },
  { kind: 'figure', caption: 'The four-engine map: the 10.2 Atwood at the centre, and the four formulations of the whole book arranged around it, each priced to reach a = 0.430683 m s⁻².', svg: mech10CF1() },
  { kind: 'example', title: 'The witness\u2019s spine, computed once', steps: [
    'Spin inertia as mass: $I/R^2 = 0.4/0.15^2 = 0.4/0.0225 = 17.7778$ kg — the pulley\u2019s $\\tfrac{1}{2}I\\Omega^2$ rewritten as $\\tfrac{1}{2}(I/R^2)\\dot{y}^2$.',
    'Equivalent mass: $M_{eq} = m_1 + m_2 + I/R^2 = 2 + 3 + 17.7778 = 22.7778$ kg.',
    'Net drive: $(m_2 - m_1)g = 1 \\times 9.81 = 9.81$ N.',
    'Acceleration: $a = 9.81/22.7778 = 0.430683$ m s⁻² — the number every engine must now reproduce in its own dialect.',
  ] },
]

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'Newton\u2019s three rows' },
  { kind: 'para', text: 'Engine 1 is the chapter 8 ritual: a free-body diagram per body, one row each. For the falling mass: $m_2g - T_2 = m_2a$. For the rising mass: $T_1 - m_1g = m_1a$. For the pulley (chapter 8\u2019s kinetic diagram for rotation): $(T_2 - T_1)R = I\\alpha$ with the no-slip bond $\\alpha = a/R$. Three rows, three unknowns ($T_1$, $T_2$, $a$) — the system closes honestly, but it is the most bookkeeping of the four engines.' },
  { kind: 'para', text: 'Price the tensions. $T_2 = m_2(g - a) = 3 \\times (9.81 - 0.430683) = 28.1380$ N and $T_1 = m_1(g + a) = 2 \\times (9.81 + 0.430683) = 20.4814$ N. Note the teaching point hiding in the arithmetic: the falling side\u2019s tension is LESS than its weight ($28.1380 < 29.43$ N) because the mass is accelerating downward; the rising side\u2019s is MORE than its weight ($20.4814 > 19.62$ N) for the mirror reason. The torque row closes the set: $(28.1380 - 20.4814) \\times 0.15 = 1.14849$ N·m against $I\\alpha = 0.4 \\times 2.87122 = 1.14849$ N·m — the pulley\u2019s spin is exactly paid for by the tension difference.' },
  { kind: 'para', text: 'What Newton alone buys is the reactions. No other engine can hand you $T_2 = 28.1380$ N — work-energy and impulse-momentum never write a tension (they are workless along the rope\u2019s motion), and Lagrange retired them by construction. When the design question is \u201cwill the 3 mm rope hold?\u201d, the census\u2019s first row is Newton\u2019s, and the elimination dance above is the price of admission.' },
  { kind: 'para', text: 'The elimination algebra, written out once so the cost is visible: from row one, $T_2 = m_2(g - a) = 29.43 - 3a$; from row two, $T_1 = m_1(g + a) = 19.62 + 2a$; subtract, $T_2 - T_1 = 9.81 - 5a$; feed the torque row, $(9.81 - 5a) \times 0.15 = 0.4a/0.15$, which expands to $1.4715 - 0.75a = 2.6667a$ and solves to $a = 1.4715/3.4167 = 0.430683$ m s⁻². Three rows, two substitutions, one division — and the tensions then ride back out of the same algebra when the design wants them. Every other engine of this lesson starts where that dance ENDS.' },
  { kind: 'callout', tone: 'warn', title: 'The classic Newton slip', text: 'Writing ONE tension $T$ on both sides of a massive pulley is the error this witness exists to catch. A massless pulley lets you (the L3 exercise below prices that case); a pulley with inertia does not — the rim needs a net torque, so $T_2$ and $T_1$ MUST differ by $I\\alpha/R$.' },
]

const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'Work-energy: speed from position' },
  { kind: 'para', text: 'Engine 2 asks a different question: not \u201cwhat happens at every instant?\u201d but \u201cwhat speed after a known displacement?\u201d The chapter 9 ledger over the drop $s$: the net work is the drive weight times the drop, $(m_2 - m_1)g \\cdot s$ (the tensions do zero net work along the rope — the rising mass cancels the falling mass\u2019s tension work — and gravity on each side is already folded into the drive term), and it lands entirely as kinetic energy $\\tfrac{1}{2}M_{eq}v^2$. After $s = 1$ m: $9.81 \\times 1 = \\tfrac{1}{2} \\times 22.7778 \\times v^2$, so $v^2 = 19.62/22.7778 = 0.861366$ and $v = 0.9281$ m s⁻¹.' },
  { kind: 'para', text: 'Cross-check the digit against the kinematics the acceleration implies: $v = \\sqrt{2as} = \\sqrt{2 \\times 0.430683 \\times 1} = 0.9281$ m s⁻¹ — the same number, as it must be, because work-energy IS Newton\u2019s second law integrated over position. The ledger\u2019s power was always the trade: give up the instant-by-instant force detail (and the tensions with it), buy the position-to-speed map in one line. Figure 2\u2019s panel B shows the trade: 9.81 J in, $\\tfrac{1}{2}M_{eq}v^2$ out, no clock anywhere.' },
  { kind: 'para', text: 'The scaling law is the engine\u2019s fingerprint. Speed grows as the SQUARE ROOT of the drop: double the drop and $v$ multiplies by $\\sqrt{2} \approx 1.414$, not by 2. Read it off the ledger: $v^2 = 2(m_2 - m_1)g\,s/M_{eq}$ is linear in $s$, so $v$ is not — 1 m gives 0.9281 m s⁻¹, 2.25 m (1.5× the energy per metre squared...) gives 1.3921 m s⁻¹, and quadrupling the drop to 4 m would give $\\sqrt{4} = 2$ times the speed, 1.8562 m s⁻¹. The examinee who internalizes the √s law checks any work-energy answer in one glance: the energy quadruples when the speed doubles, so the speed can never track the drop linearly.' },
  { kind: 'example', title: 'The same ledger at a new drop — 2.25 m', steps: [
    'Net work: $(m_2 - m_1)g \\cdot s = 9.81 \\times 2.25 = 22.0725$ J.',
    'Ledger: $22.0725 = \\tfrac{1}{2} \\times 22.7778 \\times v^2$, so $v^2 = 2 \\times 22.0725/22.7778 = 1.938074$.',
    '$v = 1.3921$ m s⁻¹ — the ledger scales as $\\sqrt{s}$, the signature of the work-energy engine.',
    'Kinematics agrees: $v = \\sqrt{2 \\times 0.430683 \\times 2.25} = \\sqrt{1.938074} = 1.3921$ m s⁻¹ (Figure S1 draws the balance).',
  ] },
]
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Impulse-momentum: speed from time' },
  { kind: 'para', text: 'Engine 3 holds the clock instead of the map: the chapter 9 angular-and-linear ledger over a time interval. The net drive $(m_2 - m_1)g = 9.81$ N acts for $t$ seconds, so the linear impulse is $9.81t$ N·s and the machine\u2019s momentum is $M_{eq}v$ — $v = 9.81t/22.7778$, a straight line of slope $a$ through the origin. At $t = 2$ s: $v = 19.62/22.7778 = 0.8614$ m s⁻¹, and the distance travelled is $s = \\tfrac{1}{2}at^2 = \\tfrac{1}{2} \\times 0.430683 \\times 4 = 0.8614$ m — the clock-time read hands BOTH the speed and the distance.' },
  { kind: 'para', text: 'The pulley\u2019s share of the ledger is worth naming. In those 2 seconds the rope travels 0.8614 m and the pulley turns through $\\theta = s/R = 0.861366/0.15 = 5.7424$ rad — nearly a full revolution. The angular ledger agrees: the torque impulse $(T_2 - T_1)R \\cdot t = 1.14849 \\times 2 = 2.29698$ N·m·s equals $I\\Delta\\omega$ with $\\Delta\\omega = \\alpha t = 2.87122 \\times 2 = 5.74244$ rad s⁻¹, and $0.4 \\times 5.74244 = 2.29698$ — the spin bookkeeping closes from the angular side too. Figure 2\u2019s panel C draws the v-t line of slope $a$.' },
  { kind: 'para', text: 'The duality with the work-energy engine is exact, and seeing it once is worth three exercises. Work-energy integrates the drive over POSITION: $v^2 = 2as$, scaling as the square root of distance. Impulse-momentum integrates the same drive over TIME: $v = at$, scaling LINEARLY in $t$. Same machine, same acceleration, two fingerprints — the $\\sqrt{s}$ curve and the straight v-t line are the same physics projected on two different axes, which is why the area under the v-t line at $t = 2.1549$ s lands exactly on the 1 m mark the energy engine answered first (Figure S2 in the practice set draws the handshake).' },
  { kind: 'example', title: 'Three seconds on the same line', steps: [
    'Speed: $v(3) = a \\times 3 = 0.430683 \\times 3 = 1.2920$ m s⁻¹ (the line\u2019s slope never changes).',
    'Distance: $s(3) = \\tfrac{1}{2} \\times 0.430683 \\times 9 = 1.9381$ m.',
    'Pulley sweep: $\\theta = 1.938074/0.15 = 12.9205$ rad — two full turns and change.',
    'Sanity: the energy read at that speed, $\\tfrac{1}{2} \\times 22.7778 \\times 1.292050^2 = 19.0037$ J, equals the drive work $9.81 \\times 1.9381$ — position, time and energy agree to the last digit.',
  ] },
]

const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Lagrange: the equation directly' },
  { kind: 'para', text: 'Engine 4 skips the eliminations entirely. One coordinate $y$ (10.2\u2019s assembly): $T = \\tfrac{1}{2}(m_1 + m_2 + I/R^2)\\dot{y}^2$, $V = (m_1 - m_2)gy$, and the two-term engine hands $M_{eq}\\ddot{y} = (m_2 - m_1)g$ in a single row. The tensions — which Newton carried as two unknowns through three rows — were never written down: they are internal to the rope\u2019s constraint, workless under the machine\u2019s only admissible motion, and the coordinate choice retired them at the door. The digit, of course, is the same: $a = 9.81/22.7778 = 0.430683$ m s⁻².' },
  { kind: 'para', text: 'What Lagrange buys is the equation of motion — the machine\u2019s dynamic law — as a native output. Newton\u2019s rows produce accelerations and forces and only yield the ODE after elimination; the energy engines produce speeds at positions or times without ever writing the ODE. For the constraint-heavy machines this book\u2019s register cares about (multi-link mechanisms, the crank-slider\u2019s single dof), one-row-per-coordinate is the difference between a page of algebra and a line of it. Figure 3 seals the census: four species, four engines, the witness\u2019s digits as proof of parity.' },
  { kind: 'para', text: 'The census also states when Lagrange is NOT the cheapest — an honesty the engine-worshipper needs. Want a tension? Lagrange never wrote it; Newton\u2019s rows are the only source, and adding a Lagrange multiplier to recover a constraint force costs MORE than writing the free-body row outright. Want a landing speed at a known drop? The energy ledger is one line where Lagrange\u2019s ODE needs solving. The engine is a specialist tool: unbeatable on multi-coordinate machines, over-priced on single-body questions. The examinee who reaches for Lagrange on every dynamics question pays the same penalty as the one who reaches for Newton on every statics one.' },
  { kind: 'para', text: 'One more honesty note before the census is stamped: the parity claimed here is parity of DIGITS on overlapping questions, not interchangeability of every question. Work-energy cannot price a tension; impulse-momentum cannot price a position without integrating its own output through $\\tfrac{1}{2}at^2$; Lagrange cannot hand a reaction without a multiplier; Newton cannot hand an equation of motion without eliminating the reactions it exists to price. The witness\u2019s digit set \u2014 $a = 0.430683$, $v(1\,\\text{m}) = 0.9281$, $v(2\,\\text{s}) = 0.8614$ \u2014 is the INTERSECTION where all four stand, and the census is precisely the map of what each engine reaches BEYOND that intersection.' },
  { kind: 'para', text: 'The multiplier remark deserves its own sentences, because it is the honest price list for recovering what the engine retired. Lagrange\u2019s equations CAN be extended with multipliers \u2014 one extra unknown per constraint whose force you want \u2014 and the machinery is beautiful: each multiplier IS the constraint force, priced in the same row that prices the motion. But the extension costs a coordinate-worth of algebra per force, which is exactly the cost the formulation existed to avoid. So the professional pattern holds: solve the motion by Lagrange (cheap), and if a bearing or rope load is wanted, take the solved accelerations back INTO Newton\u2019s rows (one free-body read each, no new unknowns). The witness\u2019s tensions came back that way in 10.2: the Lagrange row priced the motion first, then the force rows read $T_2 = 28.1380$ N and $T_1 = 20.4814$ N off the answer \u2014 two minutes, no multiplier anywhere.' },
  { kind: 'figure', caption: 'The census table: each question species maps to its honest engine, with the shared witness\u2019s digits proving that all four agree where their reach overlaps.', svg: mech10CF3() },
  { kind: 'example', title: 'The parity check, engine against engine', steps: [
    'Newton eliminated: three rows, two eliminations, $a = 0.430683$ m s⁻² — with $T_2 = 28.1380$ N and $T_1 = 20.4814$ N priced on the way.',
    'Lagrange: one row, zero eliminations, $a = 0.430683$ m s⁻² — the tensions absent by construction.',
    'Work-energy integrated: $v(s) = \\sqrt{2as}$ — $0.9281$ m s⁻¹ at 1 m, $1.3921$ m s⁻¹ at 2.25 m.',
    'Impulse-momentum integrated: $v(t) = at$ — $0.8614$ m s⁻¹ at 2 s, $1.2920$ m s⁻¹ at 3 s.',
    'One machine, four dialects, zero disagreement: the digits ARE the synthesis.',
  ] },
]

const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'The census and the kept promises' },
  { kind: 'para', text: 'The census compresses into the decision chart of Figure 5: read what the question ASKS, and pay only the engine that answers it directly. Reactions and tensions are Newton\u2019s currency (the 28.1380 N rope load); speeds at known positions are work-energy\u2019s (0.9281 m s⁻¹ after 1 m); speeds at known times are impulse-momentum\u2019s (0.8614 m s⁻¹ at 2 s); equations of motion for constraint-heavy machines are Lagrange\u2019s (one row). Figure 6 prices the GATE-style archetypes the same way — each question species to its cheapest engine.' },
  { kind: 'figure', caption: 'The decision chart: from the question asked, four branches lead to the four engines, each branch stamped with the witness digit it reproduces.', svg: mech10CF5() },
  { kind: 'para', text: 'The kept promises come next, because a synthesis is only as honest as its continuity. The rod promise of 9.1: a uniform rod ($m = 6$ kg, $L = 1.2$ m) falling from horizontal to vertical reaches $\\omega = \\sqrt{3g/L} = 4.952272$ rad s⁻¹ — chapter 8 got it by the acceleration route, 9.1 by energy ($K = 35.316$ J $= mgL/2$), and Lagrange agrees because its energy route IS the same ledger with the constraint absorbed. Figure 4 draws the closure. The mechanism promise of 10.1: the crank-slider (Gruebler $n = 4$, $j = 4$, one dof; the closure $x(50°) = 0.3543$ m with $\\phi = 14.7942°$) now has its dynamics purchasable in ONE Lagrange equation in $\\theta$ — the door Theory of Machines walks through.' },
  { kind: 'figure', caption: 'The rod promise closure: the falling rod at vertical carries ω = 4.952272 rad s⁻¹ and K = 35.316 J, priced identically by energy and by Lagrange.', svg: mech10CF4() },
  { kind: 'para', text: 'And the doorstep, named now so the next book can pick it up: the rigid model gives ONE number per member — the tie is 40 kN — but it refuses the deformable trio. On the steel witness of the next chapter ($A = 200$ mm², $F = 40$ kN, $E = 200$ GPa, $L = 2$ m) the three numbers are $\\sigma = 200$ MPa, $\\varepsilon = 0.001$, $\\delta = 2.000$ mm, and NO formulation of this book can produce them, because all four engines assume the bodies hold their shape. Strength of Materials exists precisely to answer what the rigid model refuses.' },
  { kind: 'para', text: 'The whole-book walk, once, in one paragraph — the census this closing lesson owes its reader. Chapters 1 and 2 built the static frame: force systems, free bodies, moments. Chapter 3 trusted the frame to trusses, frames and machines. Chapter 4 made friction honest — tipping, belts, brakes, the screw jack\u2019s self-locking. Chapter 5 weighed the bodies (centroids, Pappus, inertia). Chapter 6 let the constraints do the work. Chapters 7 and 8 moved: kinematics first, then kinetics with the three motion species. Chapter 9 traded force rows for ledgers — energy over positions, impulse over time. Chapter 10 chose coordinates and closed the circle: 10.1 counted the freedoms, 10.2 built Lagrange\u2019s engine, this lesson proved the four engines one, and 10.4 opens the deformable door. Ten chapters, one discipline: every number priced, every promise kept.' },
  { kind: 'figure', caption: 'The exam-register pricing chart: four GATE-style archetypes, each priced to the cheapest honest engine.', svg: mech10CF6() },
  { kind: 'example', title: 'Walk the census on one archetype, end to end', steps: [
    'The archetype: \u201ctwo blocks (2 kg and 3 kg) hang over a pulley of I = 0.4 kg m², R = 0.15 m; find the speed after the 3 kg block has fallen 1 m, AND the rope load on each side.\u201d Two questions, two engines.',
    'Question one is speed-at-a-position: the work-energy ledger reads $v^2 = 2 \\times 9.81 \\times 1/22.7778 = 0.861366$, $v = 0.9281$ m s⁻¹ — one line.',
    'Question two is reactions: Newton\u2019s rows read $T_2 = 28.1380$ N and $T_1 = 20.4814$ N — the energy ledger cannot help.',
    'The examinee who pays BOTH engines where each is cheapest answers both questions in the time the all-Newton route spends eliminating; the examinee who pays all-Lagrange never sees the tensions at all.',
  ] },
  { kind: 'para', text: 'And a word on what the synthesis does NOT replace: judgment. The census ranks engines by COST on clean archetypes; real machines mix species in one question (a design that wants both the equation of motion AND the bearing load). The professional habit this book has drilled since chapter 1 \u2014 draw the free body, price the bond, sanity-check the digit \u2014 survives every formulation change; the census only decides which bookkeeping carries the algebra. When in doubt, run the cheap engine first and cross-check one digit with a second: the witness\u2019s 0.430683 m s⁻² took four routes here precisely so the reader would never fear the cross-check.' },
  { kind: 'callout', tone: 'exam', title: 'The exam\u2019s actual question', text: 'GATE rarely asks \u201cstate the four formulations\u201d — it asks a question that REWARDS the right choice: a pulley system wanting the rope load (Newton), a drop wanting the landing speed (work-energy), a brake wanting the stopping time (impulse-momentum), a mechanism wanting its equation (Lagrange). Practicing the census on archetype machines is worth more than re-deriving any single engine.' },
  { kind: 'callout', tone: 'historical', title: 'One honest line of history', text: 'Lagrange published the Mécanique analytique in 1788 — mechanics as pure algebra, with (as the legend he himself enjoyed goes) not a single figure in the whole book. The four-engine census of this lesson is the modern reading of his claim: one mechanics, many bookkeepings. Every digit in this book, though, was computed here.' },
]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'Formulation', def: 'A bookkeeping choice for the same mechanics: force rows (Newton), position integrals (work-energy), time integrals (impulse-momentum), coordinate rows (Lagrange).' },
    { term: 'Equivalent mass M_eq', def: 'The witness\u2019s total inertia in translation disguise: $m_1 + m_2 + I/R^2 = 22.7778$ kg — spin folded in at $I/R^2$ per the no-slip bond.' },
    { term: 'Question species', def: 'The census\u2019s first column: what the problem actually asks — a reaction, a speed at a position, a speed at a time, or an equation of motion.' },
    { term: 'Constraint force', def: 'A bond-enforcing force (tension, normal, pin reaction); workless along admissible motion, carried only by Newton\u2019s rows and priced only when asked.' },
    { term: 'Work-energy theorem', def: 'The position engine: net work $= \\Delta K$; the witness reads $9.81$ J per metre of drop into $\\tfrac{1}{2}M_{eq}v^2$.' },
    { term: 'Impulse-momentum theorem', def: 'The time engine: net impulse $= \\Delta p$ (and torque impulse $= \\Delta H$); the witness reads $9.81t$ N·s into $M_{eq}v$.' },
    { term: 'Generalized coordinate', def: '10.1\u2019s gift to this lesson: the single rope descent $y$ that welds the whole machine into one dof.' },
    { term: 'The synthesis', def: 'This lesson\u2019s claim, priced to the digit: four formulations reproduce one another exactly ($a = 0.430683$, $v = 0.9281$, $v = 0.8614$) — the census then chooses among them by cost.' },
    { term: 'Holonomic gate', def: 'The condition that admits Lagrange: every constraint integrable to a position equation (the rope bond qualifies; the general rolling disk\u2019s velocity bond does not).' },
    { term: 'The √s fingerprint', def: 'Work-energy\u2019s scaling law: speed grows as the square root of the drop ($v^2$ linear in $s$) — the glance-check for any energy answer.' },
  ] },
]

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The equivalent mass', latex: 'M_{eq} = m_1 + m_2 + \\frac{I}{R^2}', note: 'spin folded into translation via the no-slip bond; the witness: 2 + 3 + 17.7778 = 22.7778 kg' },
  { kind: 'formula', name: 'Work-energy\u2019s speed-from-position', latex: 'v^2 = \\frac{2(m_2 - m_1)g\\,s}{M_{eq}}', note: 'the witness: v = 0.9281 m s⁻¹ after s = 1 m; scales as √s' },
  { kind: 'formula', name: 'Impulse-momentum\u2019s speed-from-time', latex: 'v = \\frac{(m_2 - m_1)g\\,t}{M_{eq}}', note: 'the witness: v = 0.8614 m s⁻¹ at t = 2 s, s = 0.8614 m, pulley θ = 5.7424 rad; scales as t' },
  { kind: 'formula', name: 'The rod\u2019s kept promise', latex: '\\omega = \\sqrt{\\frac{3g}{L}}', note: 'm = 6 kg, L = 1.2 m: ω = 4.952272 rad s⁻¹, K = 35.316 J = mgL/2 — energy = Lagrange = the 8.1 acceleration route' },
  { kind: 'formula', name: 'The census line', latex: '\\text{species} \\to \\text{engine}: \\; \\text{reactions} \\to N, \\; \\text{position} \\to WE, \\; \\text{time} \\to IM, \\; \\text{coordinates} \\to L', note: 'the exam\u2019s first move — read the question, pay the cheapest honest engine' },
]
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 10.3', items: [
    { q: 'The witness Atwood\u2019s speed after a 1 m drop is wanted. Which engine answers with the least bookkeeping, and what does it read?',
      options: ['Work-energy: 9.81 J = ½ × 22.7778 × v² gives v = 0.9281 m s⁻¹ in one line', 'Newton\u2019s three rows, eliminating both tensions to get a, then v = √(2as)', 'Lagrange\u2019s one row for the equation of motion, then solving the ODE for v(1 m)', 'Impulse-momentum, integrating a(t) until the displacement hits 1 m', 'Any engine gives a different answer, so the fastest is untrustworthy'],
      answer: 0,
      explain: 'The census\u2019s whole point: a speed AT A POSITION is work-energy\u2019s native question — one ledger line, no tensions, no ODE solving. Option B works but pays three rows and two eliminations for what one line buys. Option C pays for the full equation of motion when only one point of its solution is wanted. Option D integrates until the AREA under the v-t line reaches 1 m — correct but the most arithmetic of all. Option E contradicts the lesson\u2019s central priced claim: the witness\u2019s digits agree exactly across all four engines.' },
    { q: 'Newton\u2019s rows price the falling-side tension at T₂ = 28.1380 N. Why is that number LESS than the 3 kg weight (29.43 N)?',
      options: ['Because the rope stretches under load, absorbing part of the weight', 'Because the pulley\u2019s friction carries the difference', 'Because the mass accelerates downward — the row m₂g − T₂ = m₂a requires T₂ = m₂(g − a), and a = 0.430683 m s⁻² makes that 3 × 9.379317 = 28.1380 N', 'Because the rising mass pulls the shared rope down on the other side, slackening this one', 'Because Lagrange\u2019s method prices tensions differently than Newton\u2019s'],
      answer: 2,
      explain: 'The force row IS the explanation: a downward acceleration of 0.430683 m s⁻² means the net force must be $m_2a = 1.2920$ N downward, so the tension sits $1.2920$ N BELOW the weight: $T_2 = 29.43 - 1.2920 = 28.1380$ N. Option A invents rope stretch the inextensible-bond model forbids. Option B invents friction the pinned machine does not carry. Option D is physically backwards — the rising side PULLS HARDER than its weight ($T_1 = 20.4814 > 19.62$ N), it cannot slacken the other side. Option E is false in two ways: Lagrange never prices tensions at all, and where all engines reach they agree exactly.' },
    { q: 'At t = 2 s the pulley has swept θ = 5.7424 rad. Which ledger derives that number most directly?',
      options: ['Work-energy, by converting the kinetic energy into an angle via ½Iω²', 'Newton\u2019s torque row alone, without any kinematic bond', 'Impulse-momentum: the rope travels s(2 s) = 0.8614 m and the no-slip bond divides it by R = 0.15 m', 'Lagrange, by differentiating the potential energy with respect to the pulley angle', 'The census forbids asking about angles — only speeds and tensions are legal questions'],
      answer: 2,
      explain: 'The angle arrives from the KINEMATIC BOND (rope travel ÷ radius), which every engine respects — but the ledger that naturally owns time is impulse-momentum: it hands $s(t) = \\tfrac{1}{2}at^2 = 0.8614$ m at $t = 2$ s, and $\\theta = s/R = 0.861366/0.15 = 5.7424$ rad falls out of the bond in one division. Option A can price $\\omega$ ($\\Delta\\omega = 5.7424$ rad s⁻¹ via $\\tfrac{1}{2}I\\omega^2$) but angles need the time-integral, which is impulse-momentum\u2019s stock-in-trade. Option B cannot even state the angle without the bond $\\theta = s/R$. Option D is invented — no potential depends on the pulley angle here. Option E is absurd: the exam asks angles constantly (the crank-slider\u2019s closure is an angle read).' },
    { q: 'The rod promise: m = 6 kg, L = 1.2 m, released from horizontal. Which claim about ω = 4.952272 rad s⁻¹ is TRUE?',
      options: ['Energy (K = 35.316 J = mgL/2), Lagrange\u2019s energy route, and chapter 8\u2019s acceleration route all reproduce it — the promise is kept three ways', 'Only chapter 8\u2019s acceleration route reaches it; energy cannot handle rotation', 'Only Lagrange reaches it, because the pivot reaction cancels the energy ledger', 'The number depends on the rod\u2019s material, not its geometry', 'The value is approximate — the true ω is exactly 5 rad s⁻¹ by the small-angle law'],
      answer: 0,
      explain: 'The lesson\u2019s kept-promise section prices it three ways: energy at vertical ($K = mgL/2 = 6 \\times 9.81 \\times 0.6/2 = 35.316$ J against $\\tfrac{1}{2} \\times 2.88 \\times \\omega^2$), Lagrange\u2019s one-coordinate read (the same energy ledger with the pivot constraint absorbed), and 8.1\u2019s angular-acceleration integration ($\\omega^2 = 3g/L$). Option B is false — 9.1\u2019s whole point was that energy handles rotation perfectly. Option C invents a cancellation that does not exist; the pivot reaction is workless, not erasing. Option D is backwards: rigid-body rotation reads geometry ($L$) and gravity ($g$), never the material. Option E confuses the pendulum\u2019s small-angle linearization with this large-motion exact read — no linearization was made.' },
    { q: 'The doorstep preview: on the steel witness (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m), which numbers can the FOUR FORMULATIONS OF THIS BOOK produce?',
      options: ['All three: σ = 200 MPa, ε = 0.001 and δ = 2.000 mm, if Lagrange is pushed hard enough', 'Only σ = F/A = 200 MPa, because stress is a force-per-area idea rigid bodies can carry', 'None of the three — every formulation here assumes rigid bodies, so σ, ε and δ are outside the book\u2019s reach entirely; the rigid model gives only the tie force 40 kN', 'Only δ = 2.000 mm, since elongation is a kinematics quantity', 'σ and ε but not δ, because elongation needs material constants'],
      answer: 4,
      explain: 'The doorstep is named honestly: all four engines of this book treat bodies as rigid — forces and motions, never shape change. Stress needs an area distribution through a deformable section, strain needs the deformation itself, elongation needs the strain integrated along the member: all three belong to Strength of Materials. The rigid model\u2019s entire answer on this tie is the internal force 40 kN. Option A is the trap — Lagrange cannot be pushed past its own rigid-body assumption. Option B is subtly wrong: even σ needs the deformable model (a rigid body carries force, not stress). Option D picks the one number that needs the MOST material content. Option E has it backwards: δ = εL needs E = 200 GPa precisely because rigidity was abandoned.' },
  ] },
]

const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Practice — 10.3 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'Name the four formulations and the question species each answers best, in one line each.',
        solution: ['Newton\u2019s rows: forces, tensions, reactions — every instant, every unknown.',
          'Work-energy: speed at a known POSITION — one integral, no clock.',
          'Impulse-momentum: speed at a known TIME — one integral, no map.',
          'Lagrange\u2019s engine: the equation of motion of constraint-heavy machines — one row per degree of freedom. The witness below answers all four species and closes at the same digits each time.'],
        answer: 'reactions → Newton; position → work-energy; time → impulse-momentum; coordinates → Lagrange.' },
      { q: 'Quote the witness\u2019s two spine numbers (I/R²-folded equivalent mass and acceleration) and state which term is the pulley\u2019s disguise.',
        solution: ['$M_{eq} = m_1 + m_2 + I/R^2 = 2 + 3 + 17.7778 = 22.7778$ kg.',
          '$a = (m_2 - m_1)g/M_{eq} = 9.81/22.7778 = 0.430683$ m s⁻².',
          'The 17.7778 kg term is the pulley\u2019s spin inertia wearing a translation disguise — $\\tfrac{1}{2}I(\\dot{y}/R)^2$ rewritten as $\\tfrac{1}{2}(I/R^2)\\dot{y}^2$.'],
        answer: 'M_eq = 22.7778 kg, a = 0.430683 m s⁻²; I/R² = 17.7778 kg is the disguise — the spin wearing a translation mass, worth a full paragraph of respect.' },
      { q: 'A question asks for the rope load on the falling side of the witness. Which engine answers, and what does it read?',
        solution: ['The census\u2019s first row: a reaction/tension question goes to Newton\u2019s rows — no other engine writes a tension.',
          'The falling side\u2019s row: $m_2g - T_2 = m_2a$ with $a = 0.430683$ m s⁻² gives $T_2 = 3 \\times (9.81 - 0.430683) = 28.1380$ N.',
          'Sanity: $28.1380 < 29.43$ N because the mass accelerates downward — the tension sits $m_2a = 1.2920$ N under the weight.'],
        answer: 'Newton; T₂ = 28.1380 N (m₂a = 1.2920 N below the weight).' },
    ] },
    { level: 'L2', questions: [
      { q: 'A new Atwood: m₁ = 3 kg, m₂ = 5 kg, pulley I = 0.5 kg m², R = 0.25 m. Price I/R², M_eq and a.',
        solution: ['$I/R^2 = 0.5/0.0625 = 8$ kg.',
          '$M_{eq} = 3 + 5 + 8 = 16$ kg.',
          'Net drive: $(5 - 3) \\times 9.81 = 19.62$ N.',
          '$a = 19.62/16 = 1.22625$ m s⁻²; quoted to 4 dp: $a = 1.2263$ m s⁻².',
          'Closure: $16 \\times 1.22625 = 19.62$ N — the drive, to the digit.'],
        answer: 'I/R² = 8 kg, M_eq = 16 kg, a = 1.2263 m s⁻².' },
      { q: 'The witness drops 2.25 m from rest. What speed does the work-energy ledger read, and how does the balance close? Figure S1 draws it.',
        solution: ['Net work: $(m_2 - m_1)g \\cdot s = 9.81 \\times 2.25 = 22.0725$ J.',
          'Ledger: $22.0725 = \\tfrac{1}{2} \\times 22.7778 \\times v^2$ → $v^2 = 1.938074$.',
          '$v = 1.3921$ m s⁻¹ — the √s scaling of the work-energy engine.',
          'Kinematics agrees: $\\sqrt{2 \\times 0.430683 \\times 2.25} = \\sqrt{1.938074} = 1.3921$ m s⁻¹ — one machine, one digit.'],
        answer: 'v = 1.3921 m s⁻¹; 22.0725 J = ½ × 22.7778 × v².',
        figures: [{ caption: 'The work-energy ledger at 2.25 m: 22.0725 J of net work lands as kinetic energy, reading v = 1.3921 m s⁻¹.', svg: mech10CS1() }] },
      { q: 'After t = 3 s on the witness, how far has the rope travelled and through what angle has the pulley turned?',
        solution: ['The time engine: $s(t) = \\tfrac{1}{2}at^2 = \\tfrac{1}{2} \\times 0.430683 \\times 9 = 1.9381$ m.',
          'The no-slip bond: $\\theta = s/R = 1.938074/0.15 = 12.9205$ rad.',
          'Sanity: $12.9205/(2\\pi) = 2.06$ revolutions — two full turns and a sliver.',
          'The angular ledger agrees: $\\Delta\\omega = \\alpha t = 2.87122 \\times 3 = 8.6137$ rad s⁻¹, and $\\theta = \\tfrac{1}{2}\\alpha t^2$ gives the same 12.9205 rad.'],
        answer: 's = 1.9381 m; θ = 12.9205 rad (2.06 revolutions).' },
    ] },
    { level: 'L3', questions: [
      { q: 'The witness\u2019s pulley is swapped for a massless one (I = 0). Re-price M_eq, a, and the NOW-single tension; explain why one tension suffices here.',
        solution: ['$M_{eq} = 2 + 3 + 0 = 5$ kg; $a = 9.81/5 = 1.9620$ m s⁻².',
          'One tension $T$ on both sides — the torque row demands $(T_2 - T_1)R = I\\alpha = 0$, so $T_2 = T_1$ when the pulley carries no inertia.',
          'Price it: $T = m_2(g - a) = 3 \\times 7.848 = 23.5440$ N, and the rising side agrees: $2 \\times 11.772 = 23.5440$ N.',
          'The lesson: the two-tension structure was the pulley\u2019s inertia speaking; remove the inertia and the classic light-rope result returns.',
          'Check the limit against the census: the acceleration jumped from 0.430683 to 1.9620 m s⁻² (4.55\u00d7) because the 17.7778 kg disguise left the ledger \u2014 the pulley was 78 % of the machine\u2019s inertia, which is why the brake flywheel of 9.2 mattered so much.'],
        answer: 'M_eq = 5 kg, a = 1.9620 m s⁻², T = 23.5440 N on both sides.' },
      { q: 'Re-derive the rod promise by Lagrange\u2019s energy route: m = 6 kg, L = 1.2 m, released from horizontal. State ω at vertical and the kinetic energy, and confirm K = mgL/2.',
        solution: ['One coordinate $\\theta$; energy conserved (the pivot is workless): $\\tfrac{1}{2}I\\omega^2 = mg\\Delta h_{cm}$.',
          '$I = mL^2/3 = 6 \\times 1.44/3 = 2.88$ kg m²; the centre of mass falls $L/2 = 0.6$ m.',
          'Right side: $mgL/2 = 6 \\times 9.81 \\times 0.6 = 35.316$ J.',
          '$\\omega^2 = 2 \\times 35.316/2.88 = 24.525$ s⁻² → $\\omega = 4.952272$ rad s⁻¹.',
          'Both sides price 35.316 J — the 8.1 acceleration route\u2019s number, kept.'],
        answer: 'ω = 4.952272 rad s⁻¹, K = 35.316 J = mgL/2 — promise kept.' },
    ] },
    { level: 'L4', questions: [
      { q: 'How LONG does the witness take to reach v = 0.9281 m s⁻¹, and what does the v-t triangle\u2019s area close to? Figure S2 draws the graph.',
        solution: ['Impulse-momentum owns the question: $v = at$, so $t = v/a = 0.928098/0.430683$.',
          'Price it: $t = 2.1549$ s — the clock read the census promises.',
          'The triangle\u2019s area: $\\tfrac{1}{2} \\times 2.1549 \\times 0.928098 = 1.0000$ m — the 1 m drop exactly.',
          'The two engines shake hands: work-energy owns the position answer, impulse-momentum owns the time answer, and the area under the time-engine\u2019s line IS the position-engine\u2019s question.'],
        answer: 't = 2.1549 s; the area closes s = 1.0000 m exactly.',
        figures: [{ caption: 'The v-t graph: slope a = 0.430683 m s⁻² reaching v = 0.9281 m s⁻¹ at t = 2.1549 s, the shaded triangle closing the 1 m drop.', svg: mech10CS2() }] },
      { q: 'The 10.1 crank-slider (r = 0.10 m, l = 0.30 m) has Gruebler mobility F = 1 with the closure x(50°) = 0.3543 m, φ = 14.7942°. Why is ONE Lagrange equation enough for its dynamics, and what would Newton\u2019s rows need?',
        solution: ['Mobility one means a single generalized coordinate $\\theta$ locates every link — the piston, the rod, the crank all follow from the closure.',
          'Lagrange writes $T$ and $V$ in $\\theta$ and $\\dot{\\theta}$ alone and hands one row — no joint forces ever appear.',
          'Newton\u2019s route would need free-body diagrams for every link: crank, rod, piston — with pin reactions at every joint (three unknown pairs) plus the slide normal.',
          'The census priced it: constraint-heavy mechanism, equation wanted → Lagrange\u2019s row; the joint loads wanted → Newton pays the reaction bill.'],
        answer: '1 dof → one Lagrange row; Newton needs every pin reaction as an unknown.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The doorstep preview on the steel witness (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m): price σ, ε and δ, and explain why no rigid-body formulation of this book can reach them.',
        solution: ['Stress: $\\sigma = F/A = 40000/0.0002 = 200 \\times 10^6$ Pa = 200 MPa.',
          'Strain: $\\varepsilon = \\sigma/E = 200 \\times 10^6/200 \\times 10^9 = 0.001$ (dimensionless).',
          'Elongation: $\\delta = \\varepsilon L = 0.001 \\times 2 = 0.002$ m = 2.000 mm.',
          'Why unreachable here: all four engines carry rigid bodies — forces and motion, never shape change; the deformable trio belongs to Strength of Materials, which opens exactly where this book closes.',
          'The rigid model\u2019s whole answer on this tie is the internal force: 40 kN.',
          'The chain, priced once for the road: 40 kN of force (all four engines) \u2192 200 MPa of stress, 0.001 of strain, 2.000 mm of stretch (the next book) \u2014 each step buys a question the previous model could not ask.'],
        answer: 'σ = 200 MPa, ε = 0.001, δ = 2.000 mm — beyond every rigid-body engine.' },
      { q: 'The witness\u2019s falling mass is swapped: m₂ = 4 kg (m₁ stays 2 kg). Re-price M_eq, a and v(2 s), and state which engine gives v(2 s) most directly.',
        solution: ['$M_{eq} = 2 + 4 + 17.7778 = 23.7778$ kg.',
          'Net drive: $(4 - 2) \\times 9.81 = 19.62$ N; $a = 19.62/23.7778 = 0.8251$ m s⁻².',
          'The time engine: $v(2) = a \\times 2 = 1.6503$ m s⁻¹ — impulse-momentum\u2019s native question.',
          'Sanity by work-energy: the position at 2 s is $s = \\tfrac{1}{2} \\times 0.825136 \\times 4 = 1.6503$ m, and $v = \\sqrt{2as} = \\sqrt{2 \\times 0.825136 \\times 1.650272} = 1.6503$ m s⁻¹ — the two engines shake hands on the same digit.'],
        answer: 'M_eq = 23.7778 kg, a = 0.8251 m s⁻², v(2 s) = 1.6503 m s⁻¹.' },
    ] },
    { level: 'L6', questions: [
      { q: 'The honest synthesis essay: derive the witness\u2019s a = 0.430683 m s⁻² THREE ways (Newton\u2019s eliminations, work-energy differentiated, Lagrange\u2019s row), then state in ONE sentence what the census buys the examinee.',
        solution: ['Newton: $T_2 = m_2(g - a)$, $T_1 = m_1(g + a)$, torque row $(T_2 - T_1)R = I a/R$ — substituting the first two into the third: $[(m_2 - m_1)g - (m_1 + m_2)a]R = Ia/R$, so $a = (m_2 - m_1)g/(m_1 + m_2 + I/R^2) = 9.81/22.7778 = 0.430683$ m s⁻².',
          'Work-energy differentiated: $\\tfrac{1}{2}M_{eq}v^2 = (m_2 - m_1)g\\,s$ with $v = \\dot{s}$ — differentiate both sides in time: $M_{eq}\\dot{s}\\ddot{s} = (m_2 - m_1)g\\dot{s}$, divide the common $\\dot{s}$: $M_{eq}\\ddot{s} = (m_2 - m_1)g$ — the same row.',
          'Lagrange: $T = \\tfrac{1}{2}M_{eq}\\dot{y}^2$, $V = (m_1 - m_2)gy$ — the two-term engine hands $M_{eq}\\ddot{y} = (m_2 - m_1)g$ directly, $a = 0.430683$ m s⁻².',
          'The three rows are the same row wearing three notations — differentiation folded Newton into energy, and Lagrange folded the constraint into the coordinates.',
          'The census sentence: it buys the discipline of paying only for what the question asks — reactions to Newton, positions to work-energy, times to impulse-momentum, equations to Lagrange — with the certainty that every route lands on the same digits.'],
        answer: 'Three routes, one row, a = 0.430683 m s⁻²; the census pays only for what is asked.' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech1003: Lesson = {
  id: 'mech-four-formulations-one-mechanics',
  number: '10.3',
  title: 'The Synthesis: Four Formulations, One Mechanics',
  concepts: ['formulation census', 'Newton\u2019s rows', 'work-energy', 'impulse-momentum', 'Lagrange\u2019s equation', 'equivalent mass', 'the kept promises'],
  objectives: [
    'Restate the shared witness (m₁ = 2 kg, m₂ = 3 kg, I = 0.4 kg m², R = 0.15 m) as its spine numbers — I/R² = 17.7778 kg, M_eq = 22.7778 kg, net drive 9.81 N, a = 0.430683 m s⁻² — and explain the spin-as-mass disguise.',
    'Run Newton\u2019s three rows on the witness and price the reactions the other engines never write: T₂ = 28.1380 N, T₁ = 20.4814 N, torque-row closure α = 2.8712 rad s⁻² at 1.14849 N·m.',
    'Answer position questions with the work-energy ledger (v = 0.9281 m s⁻¹ after 1 m; 1.3921 m s⁻¹ after 2.25 m) and time questions with the impulse-momentum ledger (v = 0.8614 m s⁻¹, s = 0.8614 m at 2 s; the pulley sweeping θ = 5.7424 rad).',
    'Assemble Lagrange\u2019s one-row read (M_eq ÿ = (m₂ − m₁)g) and demonstrate the parity of all four engines on the same digits — the synthesis priced, not asserted.',
    'Run the census and the decision chart: reactions → Newton, speed-at-position → work-energy, speed-at-time → impulse-momentum, constraint-heavy equations → Lagrange — then keep the book\u2019s promises (the rod at ω = 4.952272 rad s⁻¹, K = 35.316 J; the crank-slider\u2019s single Lagrange row).',
    'Name the doorstep honestly: the rigid model\u2019s one number (40 kN) versus the deformable trio it refuses (σ = 200 MPa, ε = 0.001, δ = 2.000 mm on the steel witness) — where Strength of Materials begins.',
  ],
  prerequisites: ['mech-lagrange-equations-derived-worked', 'mech-work-energy-engine', 'mech-impulse-momentum'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}

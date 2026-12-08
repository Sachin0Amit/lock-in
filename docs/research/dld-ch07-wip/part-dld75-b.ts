import type { Block } from '../../../src/data/library/types'
import { dld75JohnsonSvg } from './part-dld75-a'

// ---------------------------------------------------------------------------
// Seat 7.5 — PART b (the middle third, sections 3-4 of the arc):
//   3. THE JOHNSON SWITCH-TAIL — SI = Q0′, the pinned 8-state walk
//      0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000, the
//      2n yield, and the two-orbit census (16 states = 8 + 8, the switch-tail
//      complementarity — half of all power-up words lock out).
//   4. THE JOHNSON DECODE — the boundary idea, the pinned two-literal
//      boundary decode table, the uniform-state honesty (0000 and 1111 admit
//      no two-literal product; their honest decodes are the four-literal
//      minterms), both decode honesty ledgers, and the cost census.
// Builders assigned to this part: dld75DecodeTableSvg (PLACED here) and
// dld75Johnson3Svg (defined per the registry; PLACED by part c). The Johnson
// waveform panel dld75JohnsonSvg is defined in part a and CALLED here.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The boundary-decode gate diagram. The lap runs left to right through its
// eight states T0..T7 in walk order (the dashed ninth box is the wrap back to
// 0000); the paired dots inside each boundary state box mark the gated
// adjacent stages, and under each sits its two-input AND with the 1-side
// literal un-complemented and the 0-side literal complemented. The two
// uniform states carry dashed honesty notes instead of gates — no two-literal
// product reaches them, their honest decodes are the four-literal minterms.
// The inset runs the two decode honesty ledgers: Q3·Q0′ is not a decode at
// all (fires on three cycle states), and Q3·Q2′ is unique only within the
// cycle — it also fires on the second-orbit 1001, 1010, 1011.
export function dld75DecodeTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const t = (x: number, y: number, anchor: 'middle' | 'start', fs: number, fill: string, s: string, w = '') =>
    `<text x="${x}" y="${y}" ${font} text-anchor="${anchor}" font-size="${fs}"${w ? ` font-weight="${w}"` : ''} fill="${fill}" ${halo}>${s}</text>`
  type Col = { word: string; phase: string; kind: 'gate' | 'note'; a?: string; b?: string; dots?: number[]; l1?: string; m?: string }
  const cols: Col[] = [
    { word: '0000', phase: 'T0', kind: 'note', l1: 'no 1 to gate on', m: 'Q3′Q2′Q1′Q0′' },
    { word: '1000', phase: 'T1', kind: 'gate', a: 'Q3', b: 'Q2′', dots: [0, 1] },
    { word: '1100', phase: 'T2', kind: 'gate', a: 'Q2', b: 'Q1′', dots: [1, 2] },
    { word: '1110', phase: 'T3', kind: 'gate', a: 'Q1', b: 'Q0′', dots: [2, 3] },
    { word: '1111', phase: 'T4', kind: 'note', l1: 'no 0 to gate on', m: 'Q3Q2Q1Q0' },
    { word: '0111', phase: 'T5', kind: 'gate', a: 'Q2', b: 'Q3′', dots: [0, 1] },
    { word: '0011', phase: 'T6', kind: 'gate', a: 'Q1', b: 'Q2′', dots: [1, 2] },
    { word: '0001', phase: 'T7', kind: 'gate', a: 'Q0', b: 'Q1′', dots: [2, 3] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 880 500" role="img" aria-label="The Johnson boundary decode drawn as gates: the eight lap states 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001 left to right with a dashed wrap box back to 0000; under each boundary state a two-input AND gate labelled with its two literals, the paired dots inside each state box marking the gated stages; the two uniform states 0000 and 1111 carry dashed notes with their four-literal minterms; the inset runs the two honesty ledgers: Q3 Q0-prime fires on three cycle states at once, and Q3 Q2-prime, a true decode of 1000 within the cycle, also fires on the second-orbit states 1001, 1010 and 1011.">`
  s += t(440, 20, 'middle', 13, ink, 'The Johnson boundary decode — one two-literal AND per phase', '600')
  s += t(440, 37, 'middle', 10.5, muted, 'each boundary state gates on its adjacent 1→0 pair; the two uniform states pay the four-literal minterm')
  for (let k = 0; k < 8; k++) {
    const c = cols[k]
    const bx = 48 + 89 * k
    const cx = bx + 36
    const uni = c.kind === 'note'
    s += `<rect x="${bx}" y="52" width="72" height="40" rx="6" fill="${uni ? warn : accent}" fill-opacity="${uni ? 0.06 : 0.07}" stroke="${uni ? warn : grid}" stroke-width="1.1"${uni ? ' stroke-dasharray="4 3"' : ''}></rect>`
    s += t(cx, 72, 'middle', 12.5, ink, c.word, '600')
    s += t(cx, 87, 'middle', 9.5, muted, c.phase)
    if (!uni && c.dots) for (const d of c.dots) s += `<circle cx="${cx + (d - 1.5) * 7.2}" cy="58" r="2.2" fill="${accent}"></circle>`
    s += `<line x1="${bx + 74}" y1="72" x2="${bx + 84}" y2="72" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<polygon points="${bx + 83.5},69.3 ${bx + 83.5},74.7 ${bx + 88},72" fill="${ink}"></polygon>`
    s += `<line x1="${cx}" y1="94" x2="${cx}" y2="143" stroke="${grid}" stroke-width="0.75" stroke-dasharray="3 3"></line>`
    if (uni) {
      s += `<rect x="${cx - 42}" y="146" width="84" height="54" rx="6" fill="${warn}" fill-opacity="0.06" stroke="${warn}" stroke-width="1.1" stroke-dasharray="4 3"></rect>`
      s += t(cx, 161, 'middle', 8.5, warn, c.l1!, '600')
      s += t(cx, 175, 'middle', 8, muted, 'honest minterm —')
      s += t(cx, 189, 'middle', 9.5, ink, c.m!, '600')
    } else {
      const gx = cx - 20
      s += `<path d="M ${gx} 146 H ${gx + 22} A 18 18 0 0 1 ${gx + 22} 182 H ${gx} Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></path>`
      s += `<line x1="${gx - 16}" y1="154" x2="${gx}" y2="154" stroke="${ink}" stroke-width="1.2"></line>`
      s += `<line x1="${gx - 16}" y1="174" x2="${gx}" y2="174" stroke="${ink}" stroke-width="1.2"></line>`
      s += `<line x1="${gx + 40}" y1="164" x2="${gx + 52}" y2="164" stroke="${ink}" stroke-width="1.2"></line>`
      s += t(gx - 8, 150, 'middle', 9, ink, c.a!)
      s += t(gx - 8, 170, 'middle', 9, ink, c.b!)
      s += t(gx + 46, 158, 'middle', 9.5, accent, c.phase, '600')
    }
  }
  s += `<rect x="760" y="52" width="72" height="40" rx="6" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 3"></rect>`
  s += t(796, 72, 'middle', 12.5, muted, '0000', '600')
  s += t(796, 87, 'middle', 9.5, muted, 'wrap → T0')
  s += t(440, 212, 'middle', 10, muted, 'the six two-literal ANDs sit under their boundary states — dashed notes under the two uniform states')
  // ---- inset: the two decode honesty ledgers ----
  s += `<rect x="48" y="226" width="784" height="252" rx="10" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"></rect>`
  s += t(440, 252, 'middle', 12.5, ink, 'The decode honesty ledgers — every product checked against all 16 states', '600')
  s += `<path d="M 84 282 H 106 A 14 14 0 0 1 106 310 H 84 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"></path>`
  s += `<line x1="70" y1="289" x2="84" y2="289" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="70" y1="303" x2="84" y2="303" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="120" y1="296" x2="132" y2="296" stroke="${ink}" stroke-width="1.2"></line>`
  s += t(77, 285, 'middle', 8, ink, 'Q3')
  s += t(77, 299, 'middle', 8, ink, 'Q0′')
  s += `<line x1="88" y1="284" x2="116" y2="308" stroke="${danger}" stroke-width="2"></line>`
  s += `<line x1="88" y1="308" x2="116" y2="284" stroke="${danger}" stroke-width="2"></line>`
  s += t(102, 326, 'middle', 8.5, danger, 'rejected', '600')
  s += t(150, 288, 'start', 11, ink, 'Ledger 1 — Q3·Q0′ is NOT a Johnson decode', '600')
  s += t(150, 306, 'start', 10, ink, 'it fires on three cycle states at once —')
  const b1 = ['1000', '1100', '1110']
  for (let i = 0; i < 3; i++) {
    const x = 150 + i * 52
    s += `<rect x="${x}" y="318" width="46" height="20" rx="4" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-opacity="0.5" stroke-width="1"></rect>`
    s += t(x + 23, 332, 'middle', 10, ink, b1[i], '600')
  }
  s += t(310, 332, 'start', 9.5, muted, 'and on the unused 1010 — second orbit')
  s += t(150, 350, 'start', 9.5, muted, 'the literals sit on the register’s two ends — a decode must sit on an adjacent 1→0 pair')
  s += `<line x1="64" y1="362" x2="816" y2="362" stroke="${grid}" stroke-width="0.6" stroke-opacity="0.5"></line>`
  s += `<path d="M 84 380 H 106 A 14 14 0 0 1 106 408 H 84 Z" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.2"></path>`
  s += `<line x1="70" y1="387" x2="84" y2="387" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="70" y1="401" x2="84" y2="401" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="120" y1="394" x2="132" y2="394" stroke="${ink}" stroke-width="1.2"></line>`
  s += t(77, 383, 'middle', 8, ink, 'Q3')
  s += t(77, 397, 'middle', 8, ink, 'Q2′')
  s += `<circle cx="139" cy="394" r="8" fill="${warn}" fill-opacity="0.15" stroke="${warn}" stroke-width="1.2"></circle>`
  s += t(139, 398, 'middle', 10, warn, '!', '600')
  s += t(102, 424, 'middle', 8.5, warn, 'unique in cycle', '600')
  s += t(102, 436, 'middle', 8.5, warn, 'leaks to orbit 2', '600')
  s += t(150, 386, 'start', 11, ink, 'Ledger 2 — Q3·Q2′ does decode 1000, but only within the cycle', '600')
  s += t(150, 404, 'start', 10, ink, 'it also fires on three states of the second orbit:')
  const b2 = ['1001', '1010', '1011']
  for (let i = 0; i < 3; i++) {
    const x = 150 + i * 52
    s += `<rect x="${x}" y="416" width="46" height="20" rx="4" fill="${warn}" fill-opacity="0.08" stroke="${warn}" stroke-opacity="0.5" stroke-width="1"></rect>`
    s += t(x + 23, 430, 'middle', 10, ink, b2[i], '600')
  }
  s += t(310, 430, 'start', 9.5, muted, 'all on the stranded lap')
  s += t(150, 448, 'start', 9.5, muted, 'the lockout correction must cover the second orbit — the power-up clear is part of the decode’s warranty')
  s += t(440, 466, 'middle', 10.5, muted, 'a Johnson decode owes two proofs — unique within the cycle, and silent on every other orbit')
  s += `</svg>`
  return s
}

// The 3-bit Johnson mod-6 ladder (defined per the registry; PLACED by part c).
// The six states of the main cycle — 000 → 100 → 110 → 111 → 011 → 001 — sit
// on a hexagon, one pulse per arrow, each carrying its phase name T0..T5 and
// its decode chip at the state's boundary (the two uniform states 000 and
// 111 carry dashed minterm chips). At the right, the odd-n defect: the two
// excluded words form the stuck two-cycle 010 ↔ 101, and the dashed forced
// reset — detect 101 = Q2·Q1′·Q0 and clear — re-enters the main cycle at 000.
export function dld75Johnson3Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const t = (x: number, y: number, anchor: 'middle' | 'start', fs: number, fill: string, s: string, w = '') =>
    `<text x="${x}" y="${y}" ${font} text-anchor="${anchor}" font-size="${fs}"${w ? ` font-weight="${w}"` : ''} fill="${fill}" ${halo}>${s}</text>`
  const head = (x: number, y: number, ang: number, fill: string) => {
    const c = Math.cos(ang), sn = Math.sin(ang)
    const bx = x - 7 * c, by = y - 7 * sn
    const px = -sn * 3.8, py = c * 3.8
    return `<polygon points="${x},${y} ${bx + px},${by + py} ${bx - px},${by - py}" fill="${fill}"></polygon>`
  }
  type Nd = { w: string; t: string; x: number; y: number; chip: string; cw: number; ccx: number; ccy: number; uni?: boolean; l: [number, number, number, number] }
  const nd: Nd[] = [
    { w: '000', t: 'T0', x: 300, y: 147, chip: 'T0 = Q2′Q1′Q0′', cw: 104, ccx: 300, ccy: 96, uni: true, l: [300, 129, 300, 108] },
    { w: '100', t: 'T1', x: 402.2, y: 206, chip: 'T1 = Q2·Q1′', cw: 88, ccx: 466, ccy: 172, l: [428, 190, 432, 184] },
    { w: '110', t: 'T2', x: 402.2, y: 324, chip: 'T2 = Q1·Q0′', cw: 88, ccx: 466, ccy: 358, l: [428, 340, 432, 346] },
    { w: '111', t: 'T3', x: 300, y: 383, chip: 'T3 = Q2Q1Q0', cw: 104, ccx: 300, ccy: 434, uni: true, l: [300, 401, 300, 422] },
    { w: '011', t: 'T4', x: 197.8, y: 324, chip: 'T4 = Q1·Q2′', cw: 88, ccx: 144, ccy: 358, l: [184, 340, 180, 346] },
    { w: '001', t: 'T5', x: 197.8, y: 206, chip: 'T5 = Q0·Q1′', cw: 88, ccx: 128, ccy: 172, l: [172, 190, 168, 184] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 880 500" role="img" aria-label="The 3-bit Johnson mod-6 ladder: the six states 000, 100, 110, 111, 011, 001 arranged in a hexagon cycle with one pulse per arrow, each state carrying its phase T0 to T5 and its decode chip — the four two-literal boundary products and the two four-literal minterms for the uniform states 000 and 111. At the right the odd-n defect: the excluded states 010 and 101 form a stuck two-cycle, and the dashed forced reset detects 101 (Q2 Q1-prime Q0) and clears the register back into the main cycle at 000.">`
  s += t(440, 20, 'middle', 13, ink, 'The 3-bit Johnson — six phases from three flip-flops, and the odd-n trap', '600')
  s += t(440, 37, 'middle', 10.5, muted, 'the mod-6 walk 000 → 100 → 110 → 111 → 011 → 001 → 000 — and the two words it cannot reach')
  for (let i = 0; i < 6; i++) {
    const a = nd[i], b = nd[(i + 1) % 6]
    const dx = b.x - a.x, dy = b.y - a.y
    const L = Math.hypot(dx, dy)
    const ux = dx / L, uy = dy / L
    const sx = a.x + ux * 30, sy = a.y + uy * 30
    const tx = b.x - ux * 36, ty = b.y - uy * 36
    s += `<line x1="${sx}" y1="${sy}" x2="${tx - ux * 9}" y2="${ty - uy * 9}" stroke="${ink}" stroke-width="1.6"></line>`
    s += head(tx, ty, Math.atan2(uy, ux), ink)
  }
  for (const n of nd) {
    s += `<line x1="${n.l[0]}" y1="${n.l[1]}" x2="${n.l[2]}" y2="${n.l[3]}" stroke="${grid}" stroke-width="0.75" stroke-dasharray="3 3"></line>`
    s += `<rect x="${n.x - 32}" y="${n.y - 16}" width="64" height="32" rx="6" fill="${n.uni ? warn : accent}" fill-opacity="${n.uni ? 0.06 : 0.08}" stroke="${n.uni ? warn : grid}" stroke-width="1.1"></rect>`
    s += t(n.x, n.y, 'middle', 12.5, ink, n.w, '600')
    s += t(n.x, n.y + 11.5, 'middle', 8.5, muted, n.t)
    s += `<rect x="${n.ccx - n.cw / 2}" y="${n.ccy - 12}" width="${n.cw}" height="24" rx="12" fill="${n.uni ? warn : accent}" fill-opacity="${n.uni ? 0.07 : 0.08}" stroke="${n.uni ? warn : accent}" stroke-opacity="0.9" stroke-width="1"${n.uni ? ' stroke-dasharray="4 3"' : ''}></rect>`
    s += t(n.ccx, n.ccy + 3.5, 'middle', 9, ink, n.chip, '600')
  }
  s += t(300, 256, 'middle', 10.5, muted, 'the main 6-cycle', '600')
  s += t(300, 272, 'middle', 9, muted, 'one pulse per arrow')
  // ---- the odd-n defect: the stuck pair 010 ↔ 101 ----
  s += t(716, 128, 'middle', 11.5, danger, 'The odd-n defect — the stuck pair', '600')
  s += t(716, 146, 'middle', 9.5, muted, 'the two words the 6-cycle cannot reach')
  s += `<rect x="688" y="170" width="64" height="32" rx="6" fill="${danger}" fill-opacity="0.07" stroke="${danger}" stroke-width="1.2"></rect>`
  s += t(720, 188, 'middle', 12.5, ink, '010', '600')
  s += `<rect x="688" y="280" width="64" height="32" rx="6" fill="${danger}" fill-opacity="0.07" stroke="${danger}" stroke-width="1.2"></rect>`
  s += t(720, 298, 'middle', 12.5, ink, '101', '600')
  s += `<path d="M 754 178 C 798 192, 798 286, 754 300" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += head(747, 302, Math.atan2(14, -44), danger)
  s += `<path d="M 686 300 C 642 286, 642 192, 686 178" fill="none" stroke="${danger}" stroke-width="1.6"></path>`
  s += head(693, 176, Math.atan2(-14, 44), danger)
  s += t(822, 240, 'middle', 8.5, muted, 'one pulse')
  s += t(604, 240, 'middle', 8.5, muted, 'one pulse')
  s += t(720, 330, 'middle', 9.5, warn, 'the stuck two-cycle')
  // ---- the forced reset: detect 101 and clear, re-entering at 000 ----
  s += `<path d="M 700 276 C 664 200, 580 140, 490 126 C 440 118, 380 116, 350 128" fill="none" stroke="${danger}" stroke-width="2" stroke-dasharray="7 4"></path>`
  s += head(342, 131, Math.atan2(12, -30), danger)
  s += t(700, 264, 'middle', 9, danger, 'detect 101 = Q2·Q1′·Q0', '600')
  s += t(520, 98, 'middle', 9.5, danger, 'forced reset — detect 101, clear all, re-enter at 000', '600')
  s += t(440, 478, 'middle', 10, muted, 'three flip-flops and one correction gate buy six phases — the odd-n price is the trap pair')
  s += `</svg>`
  return s
}

export const blocks75b: Block[] = [
  { kind: 'heading', text: 'The Johnson switch-tail: twice the walk, same four flip-flops' },
  { kind: 'para', text: 'The ring closed its ledger with a yield complaint: four phases from four flip-flops, while 7.2’s binary counter coaxed all 16 codes out of the same hardware. The middle road costs one inverter. Keep the circular shift register exactly as 7.1 built it — stages $Q_3\\,Q_2\\,Q_1\\,Q_0$, one shift per pulse, tail feeding head — but switch the tail before feeding it: insert one NOT gate in the loop and wire $SI = Q_0\'$, the **complement** of the last stage. The machine that results is the **switch-tail counter**, better known as the **Johnson counter**. The single inversion changes the machine’s character. The ring told the head the truth about the tail, so the walk was a rotation and rotation preserved weight; the switch-tail lies to the head on every pulse, reporting the opposite of what the tail holds, and that one lie doubles the length of the walk.' },
  { kind: 'para', text: 'Walk it from the cleared state. The power-up master clear has left $Q_3Q_2Q_1Q_0 = 0000$, so the tail reads 0 and the switched feedback delivers $SI = Q_0\' = 1$: the head is being offered a 1 while the rest of the register still holds 0s. Pulse 0 writes it — the register reads $1000$. The tail still reads 0, so pulse 1 admits another 1 behind the first, giving $1100$, and pulse 2 a third, giving $1110$. Pulse 3 completes the fill: $1111$, and for the first time the tail reads 1, so the inverter flips the feedback to 0. Now 0s pour in instead: pulse 4 gives $0111$, pulse 5 gives $0011$, pulse 6 gives $0001$, and pulse 7 drains the last 1 out of the tail and returns the register to $0000$. The pinned trace is the whole story: $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — eight states, and then the lap repeats.' },
  { kind: 'derivation', title: 'Why the switch-tail walks twice the ring’s states', statement: 'The ring visits $n$ states because a rotation merely relocates one stored 1. Show that the switched tail walks $2n$ states from the same $n$ flip-flops — a fill half and a drain half — and count both halves for $n = 4$.', steps: [
    { label: 'The fill half — tail at 0', formula: "SI = Q_0' = 1", explanation: 'while $Q_0 = 0$ the head loads a 1 on every pulse, so a run of 1s grows one stage per pulse: $0000 \\to 1000 \\to 1100 \\to 1110$. All four of these states carry the tail at 0 — that is the fill half of the lap.' },
    { label: 'The feedback switches at the full word', explanation: 'the next pulse admits the last 1 and fills the register: $1111$. Now the tail reads 1 for the first time in the lap, and the one inverter does its work — from this pulse on, $SI = Q_0\' = 0$.' },
    { label: 'The drain half — tail at 1', formula: "SI = Q_0' = 0", explanation: 'while $Q_0 = 1$ the head loads a 0 on every pulse, so a run of 0s chases the 1s down the register one stage per pulse: $1111 \\to 0111 \\to 0011 \\to 0001$. All four of these states carry the tail at 1, and the last pulse hands the register back to $0000$, where the tail reads 0 again.' },
    { label: 'The tally', formula: 'n + n = 2n', explanation: 'the fill half contributes the $n$ states whose tail is 0 and the drain half the $n$ states whose tail is 1, so one full lap visits $2n$ states: for $n = 4$ that is eight states — twice the ring’s four, from the same four flip-flops.' },
  ], result: 'One inverter in the feedback loop doubles the walk: the Johnson counter visits $2n = 8$ states per lap — four fill states followed by four drain states — where the ring visited $n = 4$.' },
  { kind: 'formula', name: 'The Johnson yield law', latex: '\\text{states per lap} = n + n = 2n \\text{ from } n \\text{ flip-flops}', note: 'The switched tail walks twice the ring’s states — a fill half with the tail at 0, then a drain half with the tail at 1. For $n = 4$: eight states and eight decoded phases; for the 3-bit flagship of the next section, $2n = 6$.' },
  { kind: 'para', text: 'Read the walk as waveforms and it earns its name: the staircase. Information enters only at the head and relays downward at one stage per pulse, so each stage rises exactly one pulse after the stage above it — $Q_3$ first, then $Q_2$, then $Q_1$, then $Q_0$ — and the four traces step down the panel like stairs. Over a full lap each output is high for exactly 4 of the 8 pulses, a duty of one half against the ring’s one in four: the same flip-flops, asserted twice as often, which is precisely what the doubled yield means. The walk also has a quieter property worth banking: neighbouring states of the lap differ in exactly one stage — $0000 \\to 1000$ rewrites only $Q_3$, $1000 \\to 1100$ only $Q_2$, and so on down the register and round the lap. Where 7.2’s binary counter can demand all four bits at once — the four-fall witness $0111 \\to 1000$ — the Johnson strolls one bit at a time, so a gate watching the register never sees a multi-bit scramble between neighbours.' },
  { kind: 'figure', caption: 'The Johnson switch-tail panel: CP with pulses 0 to 15 numbered, and the outputs $Q_3$, $Q_2$, $Q_1$, $Q_0$ aligned on the shared grid. With $SI = Q_0\'$ the register walks $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — two complete laps drawn — and each stage rises one pulse after the one above it: the staircase. Every trace is high exactly 4 of every 8 pulses, and the state word under each column differs from its left neighbour in exactly one bit.', svg: dld75JohnsonSvg() },
  { kind: 'example', title: 'Illustration 2. The Johnson 8-state walk, narrated pulse by pulse', steps: [
    'Take the machine as the power-up ritual leaves it: the master clear has driven every stage to 0, so $Q_3Q_2Q_1Q_0 = 0000$ and the tail reads 0. The switched feedback therefore delivers $SI = Q_0\' = 1$ — the head is being fed the first 1 of the fill.',
    'So, pulse 0 fires: $Q_3$ loads the 1 while $Q_2$, $Q_1$ and $Q_0$ each relay their left neighbour’s 0, and the register reads $1000$ — only $Q_3$ changed. The tail still reads 0, so the feedback keeps offering 1.',
    'Now, pulses 1 and 2 repeat the trick one stage further down each time: pulse 1 gives $1100$ (only $Q_2$ changed) and pulse 2 gives $1110$ (only $Q_1$ changed). The run of 1s grows downward, and the tail has yet to see a 1.',
    'Hence pulse 3 admits the fourth 1 and the register fills: $1111$, only $Q_0$ having changed. For the first time in the lap the tail reads 1, and the inverter switches sides: from this pulse on, $SI = Q_0\' = 0$.',
    'Now the drain: pulse 4 loads the first 0 at the head — $0111$, only $Q_3$ changed — and pulses 5 and 6 push the 0s down behind it: $0011$, then $0001$, one stage and one bit per pulse.',
    'Hence pulse 7 closes the lap: the last 1 relays out of the tail, the register returns to $0000$, and the feedback flips back to 1 — eight pulses, eight states, each visited exactly once. Check the panel: it runs 16 pulses, two complete laps, and the second staircase is an exact replay of the first.',
  ], answer: 'The Johnson walk is $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ — $2n = 8$ states in 8 pulses, exactly one stage changing per pulse — and then the lap repeats for as long as the clock runs.' },
  { kind: 'para', text: 'Now the honest audit, and it is shorter than the ring’s but just as binding. The register still owns 16 states and the lap uses 8 of them — where do the other eight go? The switch-tail map, like the ring’s, is one-to-one — from any next state the previous word reads straight back, because the old tail is the complement of the new head bit and every other stage simply relays — so the sixteen states must again partition into disjoint cycles, with no clock pulse leading between them. The engine walked every word and pinned the census: exactly two orbits of 8 states each. Our lap is one of them. The other gathers the remaining eight words into a stranded walk of its own, $0010 \\to 1001 \\to 0100 \\to 1010 \\to 1101 \\to 0110 \\to 1011 \\to 0101 \\to 0010$ — so a machine that wakes in $0110$ this time circulates forever inside the second orbit, never once touching the lap we decode.' },
  { kind: 'para', text: 'The census hides a piece of structure, and the structure is the switch-tail complementarity. Complement every bit of a state and trace the walk: the head, which loads the complement of the tail, now loads the complement of the complemented tail — exactly the complement of what it loaded before — and the relaying stages follow suit. The two walks therefore stay pointwise complements: if $x \\to y$, then $\\bar{x} \\to \\bar{y}$. An orbit either never meets its own mirror image or contains complements in pairs, and both of ours are of the second kind: on the lap, $0000$ pairs with $1111$, $1000$ with $0111$, $1100$ with $0011$, $1110$ with $0001$; on the second orbit, $0010$ with $1101$, $1001$ with $0110$, $0100$ with $1011$, $1010$ with $0101$. Each state’s mirror sits exactly $n = 4$ steps further around its own lap — the point where the fill has become the drain — so both orbits close under complementation, each within itself.' },
  { kind: 'callout', tone: 'warn', title: 'The two-orbit census: half the power-up words lock out', text: 'The switch-tail map sorts the sixteen 4-bit words into exactly two 8-state orbits — the working lap $0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$ and the stranded walk $0010 \\to 1001 \\to 0100 \\to 1010 \\to 1101 \\to 0110 \\to 1011 \\to 0101 \\to 0010$ — and no clock pulse leads between them. Eight of the sixteen power-up words strand the machine: half of everything that can happen at power-up is a lockout. The cure is 6.1’s direct inputs again, but cheaper than the ring’s — the ring needed a clear and then a preset, because $0000$ is a fixed point outside its orbit, while the Johnson needs the master clear alone, because $0000$ is on the lap. One clear pulse and the machine is guaranteed home — which makes the ritual part of the design, not an option.' },
  { kind: 'heading', text: 'The Johnson decode: the boundary idea' },
  { kind: 'para', text: 'The lap holds eight states but the register has only four output wires, so the phases cannot be read straight off the flip-flops as the ring allowed: $Q_3$ alone is high through four states of the lap, and no single output distinguishes anything. A decoder must stand between the register and the control unit. The expensive route is 5.3’s — one full minterm per phase, four literals each, with a 4-to-16 unit priced at 64 gate-input literals by the literal law. The Johnson’s gift is that its codes are not arbitrary: every state of the lap except the two uniform ones is a single run of 1s wrapped in 0s, and the run has an edge — one adjacent pair of stages with a 1 on one side and a 0 on the other. That edge is the state’s **boundary**, and it is different for each of the six non-uniform states. Gate the pair with a two-input AND — the 1-side literal un-complemented, the 0-side literal complemented — and the gate fires on that state and on no other state of the lap.' },
  { kind: 'table', caption: 'The boundary decode table: one verified two-literal product per boundary state, unique within the cycle. The two uniform states admit no two-literal product — their honest decodes are the four-literal minterms. The paired stages are always adjacent on the register, never its two ends.', head: ['Phase', 'State', 'Boundary pair (1-side, 0-side)', 'Honest decode'], rows: [
    ['$T_0$', '$0000$', 'none — no 1 to gate on', "$Q_3'Q_2'Q_1'Q_0'$ — four literals"],
    ['$T_1$', '$1000$', '$Q_3$ and $Q_2$', "$Q_3Q_2'$"],
    ['$T_2$', '$1100$', '$Q_2$ and $Q_1$', "$Q_2Q_1'$"],
    ['$T_3$', '$1110$', '$Q_1$ and $Q_0$', "$Q_1Q_0'$"],
    ['$T_4$', '$1111$', 'none — no 0 to gate on', '$Q_3Q_2Q_1Q_0$ — four literals'],
    ['$T_5$', '$0111$', '$Q_2$ and $Q_3$', "$Q_2Q_3'$"],
    ['$T_6$', '$0011$', '$Q_1$ and $Q_2$', "$Q_1Q_2'$"],
    ['$T_7$', '$0001$', '$Q_0$ and $Q_1$', "$Q_0Q_1'$"],
  ] },
  { kind: 'para', text: 'Verify two rows the way the engine did — by firing each product against all eight states of the lap. The $T_1$ decode $Q_3Q_2\'$: among the lap’s states, $Q_3 = 1$ only in $1000$, $1100$, $1110$ and $1111$, and of those only $1000$ carries $Q_2 = 0$ — the product fires on $1000$ alone within the cycle. The $T_5$ decode $Q_2Q_3\'$: $Q_3 = 0$ only in $0000$, $0111$, $0011$ and $0001$, and of those only $0111$ carries $Q_2 = 1$. The two checks expose the table’s structure: both rows gate on the same physical pair of wires, the $Q_3$–$Q_2$ pair, with the roles of 1-side and 0-side swapped. Three adjacent pairs — $Q_3$–$Q_2$, $Q_2$–$Q_1$, $Q_1$–$Q_0$ — each read in both orientations, are exactly the six boundary decodes. The timing information lives on the register’s internal adjacencies, never on its two ends, and the gate diagram below draws the six ANDs under their states.' },
  { kind: 'figure', caption: 'The boundary decode drawn as gates: the lap runs left to right through its eight states ($T_0$ to $T_7$, with the dashed ninth box the wrap back to $0000$), and under each boundary state sits its two-literal AND — the paired dots inside the state box mark the gated stages. The two uniform states carry dashed honesty notes: no two-literal product reaches them, so their decodes are the four-literal minterms. The inset runs the two honesty ledgers: $Q_3 \\cdot Q_0\'$ fires on three cycle states at once, and $Q_3 \\cdot Q_2\'$ — a true decode of $1000$ within the cycle — also fires on the second orbit’s $1001$, $1010$ and $1011$.', svg: dld75DecodeTableSvg() },
  { kind: 'para', text: 'The uniform states are where the boundary idea reaches its limit, and the honesty is worth spelling out. $0000$ has no 1 to gate on: a product that is true in $0000$ can be built only from complemented literals, and any two complemented literals are shared with other states of the lap — $Q_3\'Q_2\'$ is true in $0000$, but equally true in $0001$ and $0011$. Dually, $1111$ has no 0 to gate on: a true product there is all un-complemented literals, and any two of those fire on other lap states as well — $Q_3Q_2$ fires on $1100$ and $1110$ alongside $1111$. No two-literal product separates either uniform state from its neighbours, so the honest decodes are the four-literal minterms $Q_3\'Q_2\'Q_1\'Q_0\'$ for $0000$ and $Q_3Q_2Q_1Q_0$ for $1111$. A designer who wires a two-literal gate for either uniform state has built a phase that never fires alone.' },
  { kind: 'para', text: 'Run the cost census and set the three families side by side. Eight phases from four flip-flops, decoded at $6 \\times 2 + 2 \\times 4 = 20$ gate-input literals — six boundary gates at two literals, two minterms at four — against the ring’s four phases at zero decode gates and the counter-plus-decoder’s 16 phases at 64 literals for the 4-to-16 unit. Per phase the Johnson pays two and a half literals where the full decoder pays four; per flip-flop it manufactures two phases where the ring manufactures one. Duty completes the ledger: each decoded phase is asserted during exactly one of the lap’s 8 intervals — one in eight — while the raw outputs run the 4-in-8 staircase the panel drew. The Johnson is the middle road made precise: nearly the counter’s phase density, at nearly the ring’s gate bill.' },
  { kind: 'heading', text: 'The honesty ledgers: what a two-literal gate may and may not claim' },
  { kind: 'para', text: 'First ledger: the plausible gate that is not a decode. $Q_3Q_0\'$ has the right shape — two literals, one complemented — and it does fire on $1000$. Fire it against the whole lap and it fails: $Q_3 = 1$ in $1000$, $1100$, $1110$ and $1111$, and the first three of those carry $Q_0 = 0$, so the product is high during three phases of the lap at once — a control unit commanding steps 1, 2 and 3 simultaneously. It also fires on the unused word $1010$, out on the second orbit. The defect is structural: the two literals sit on the register’s two ends, not on an adjacent pair. The boundary that separates $1000$ from $1100$ lives between $Q_3$ and $Q_2$; a gate wired to the two ends of the register cannot see it. A Johnson decode must sit at the state’s own 1→0 boundary — adjacent stages, one of each polarity — or it is not a decode at all.' },
  { kind: 'para', text: 'Second ledger: the honest gate whose warranty stops at the orbit boundary. $Q_3Q_2\'$ is the verified $T_1$ decode — the first ledger’s check passes, and within the cycle nothing else fires it. But the unused-state audit demands all sixteen words, and out there the gate lights up again: on $1001$, $1010$ and $1011$ — three words, every one of them on the second orbit. The two-literal decode is unique only **within the cycle**. Put the ledgers together and the real lesson lands: a Johnson machine stranded on the second orbit does not go silent — its boundary gates still fire, three times per stranded lap for $Q_3Q_2\'$, in the wrong order, on the wrong states — so the control unit would faithfully execute step 1 of a program whose steps 0 and 2 never arrive. The lockout correction must therefore cover the second orbit, not merely the first: the power-up clear is part of the decode’s validity, and any self-correction circuit must be audited against all sixteen states — the same discipline 7.2 applied to its BCD counter’s six unused codes, and 6.3’s assignment orbits made routine.' },
  { kind: 'para', text: 'So the middle third’s ledger reads: $2n$ phases from $n$ flip-flops, six of them decoded at two literals and two at four, for 20 gate-input literals and a duty of one interval in eight per phase — with the caveat written into both ledgers that uniqueness is a property of the whole state space, not of the lap alone. The next section cashes the arithmetic at a size you can check by hand: the 3-bit Johnson, the mod-6 flagship, where the even-$n$ comfort of two equal orbits gives way to an odd-$n$ surprise — a main cycle of six states and a stuck pair, $010 \\leftrightarrow 101$, that no clock pulse can leave and one correction gate must break.' },
  { kind: 'terms', items: [
    { term: 'Johnson counter', def: 'the switch-tail counter: a circular shift register whose feedback is inverted, so the serial input receives the complement of the last stage ($SI = Q_0\'$) and the register walks $2n$ states per lap — a fill half with the tail at 0, then a drain half with the tail at 1.' },
    { term: 'Boundary decode', def: 'a two-literal product that recognises one state of a Johnson lap by gating its adjacent 1→0 pair — the 1-side literal un-complemented, the 0-side complemented, as $Q_3Q_2\'$ decodes $1000$. Unique within the cycle; the two uniform states admit none.' },
    { term: 'Switch-tail complementarity', def: 'the property that complementing every bit of a Johnson state complements its entire walk: each orbit of the 4-bit map is closed under complementation, so each state’s mirror image sits exactly $n = 4$ steps further around the same lap.' },
  ] },
]

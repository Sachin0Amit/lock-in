// ---------------------------------------------------------------------------
// Seat 6.3 — part C (sections 7-9): unused states; the close. CS RUN 29 swarm.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

// The equivalence witness: one input stream, two machines, one output stream.
// Columns show the state entering each pulse; tinted cells mark where the
// merged pairs make the state NAMES differ; the z rows never differ.
export function dld63WitnessTraceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const xIn = [0, 1, 0, 0, 1, 1, 0, 1]
  const origState = ['p0', 'p1', 'p4', 'p5', 'p0', 'p2', 'p4', 'p5']
  const redState = ['p0', 'p1', 'p3', 'p5', 'p0', 'p1', 'p3', 'p5']
  const z = [0, 0, 0, 1, 0, 0, 0, 0]
  const cx: number[] = []
  for (let i = 0; i < 8; i++) cx.push(121 + 62 * i)
  let s = ''
  s += `<svg viewBox="0 0 600 350" role="img" aria-label="The equivalence witness: the input sequence 0,1,0,0,1,1,0,1 applied from state p0 drives the original six-state machine through the states p0 p1 p4 p5 p0 p2 p4 p5 and the reduced four-state machine through p0 p1 p3 p5 p0 p1 p3 p5; both machines output the identical sequence 0,0,0,1,0,0,0,0.">`
  s += `<text x="300" y="22" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>the equivalence witness — input 0,1,0,0,1,1,0,1 from p0, both machines</text>`
  // column grid
  for (let i = 0; i <= 8; i++) {
    s += `<line x1="${90 + 62 * i}" y1="44" x2="${90 + 62 * i}" y2="256" stroke="${muted}" stroke-width="1" stroke-opacity="0.35"></line>`
  }
  // pulse header
  s += `<text x="16" y="54" font-size="11" fill="${muted}" ${halo}>pulse</text>`
  for (let i = 0; i < 8; i++) s += `<text x="${cx[i]}" y="54" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>${i + 1}</text>`
  // input row
  s += `<text x="16" y="84" font-size="12" fill="${ink}" ${halo}>input x</text>`
  for (let i = 0; i < 8; i++) s += `<text x="${cx[i]}" y="84" text-anchor="middle" font-size="14" fill="${ink}" ${halo}>${xIn[i]}</text>`
  // band labels
  s += `<text x="94" y="104" font-size="11" fill="${accent}" ${halo}>original — six states, three flip-flops</text>`
  s += `<text x="94" y="184" font-size="11" fill="${success}" ${halo}>reduced — four states, two flip-flops</text>`
  // band rects
  s += `<rect x="90" y="108" width="496" height="64" rx="8" fill="${accent}" fill-opacity="0.05" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.5"></rect>`
  s += `<rect x="90" y="188" width="496" height="64" rx="8" fill="${success}" fill-opacity="0.05" stroke="${success}" stroke-width="1.2" stroke-opacity="0.5"></rect>`
  // row labels
  s += `<text x="16" y="132" font-size="11" fill="${muted}" ${halo}>state</text>`
  s += `<text x="16" y="160" font-size="11" fill="${muted}" ${halo}>z</text>`
  s += `<text x="16" y="212" font-size="11" fill="${muted}" ${halo}>state</text>`
  s += `<text x="16" y="240" font-size="11" fill="${muted}" ${halo}>z</text>`
  // state cells (tint where the merged pairs make the names differ)
  for (let i = 0; i < 8; i++) {
    if (origState[i] !== redState[i]) {
      s += `<rect x="${cx[i] - 16}" y="118" width="32" height="26" rx="5" fill="${accent2}" fill-opacity="0.09"></rect>`
      s += `<rect x="${cx[i] - 16}" y="198" width="32" height="26" rx="5" fill="${accent2}" fill-opacity="0.09"></rect>`
    }
  }
  for (let i = 0; i < 8; i++) {
    const diff = origState[i] !== redState[i]
    s += `<text x="${cx[i]}" y="132" text-anchor="middle" font-size="13" fill="${diff ? accent2 : ink}" ${halo}>${origState[i]}</text>`
    s += `<text x="${cx[i]}" y="212" text-anchor="middle" font-size="13" fill="${diff ? accent2 : ink}" ${halo}>${redState[i]}</text>`
  }
  // output rows, the lone 1 ringed
  s += `<rect x="292" y="146" width="30" height="20" rx="6" fill="${warn}" fill-opacity="0.14" stroke="${warn}" stroke-width="1.5"></rect>`
  s += `<rect x="292" y="226" width="30" height="20" rx="6" fill="${warn}" fill-opacity="0.14" stroke="${warn}" stroke-width="1.5"></rect>`
  for (let i = 0; i < 8; i++) {
    s += `<text x="${cx[i]}" y="160" text-anchor="middle" font-size="13" fill="${z[i] ? warn : ink}" ${halo}>${z[i]}</text>`
    s += `<text x="${cx[i]}" y="240" text-anchor="middle" font-size="13" fill="${z[i] ? warn : ink}" ${halo}>${z[i]}</text>`
  }
  // verdict strip
  s += `<rect x="90" y="266" width="496" height="34" rx="8" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.2"></rect>`
  s += `<text x="338" y="287" text-anchor="middle" font-size="12" fill="${success}" ${halo}>both z rows read 0 0 0 1 0 0 0 0 — the output contract is identical</text>`
  s += `<text x="338" y="318" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>tinted cells: state names differ there — p2 walks as p1, p4 walks as p3</text>`
  s += `<text x="338" y="334" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>engine census: all 256 length-8 input streams from p0 — identical outputs everywhere</text>`
  s += `</svg>`
  return s
}

// The excitation family: RS, JK, D and T side by side over the four
// transitions, the X cells tinted — the JK is the X-richest of the four.
export function dld63ExcitationFamilySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const rows = ['0→0', '0→1', '1→0', '1→1']
  const fams = [
    { px: 14, w: 104, name: 'RS', cols: ['S', 'R'], vals: [['0', 'X'], ['1', '0'], ['0', '1'], ['X', '0']] },
    { px: 130, w: 104, name: 'JK', cols: ['J', 'K'], vals: [['0', 'X'], ['1', 'X'], ['X', '1'], ['X', '0']] },
    { px: 246, w: 76, name: 'D', cols: ['D'], vals: [['0'], ['1'], ['0'], ['1']] },
    { px: 334, w: 76, name: 'T', cols: ['T'], vals: [['0'], ['1'], ['1'], ['0']] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 424 240" role="img" aria-label="The four excitation tables side by side: for the transitions 0→0, 0→1, 1→0 and 1→1 the RS table reads 0/X, 1/0, 0/1 and X/0; the JK reads 0/X, 1/X, X/1 and X/0; the D column reads 0, 1, 0, 1; the T column reads 0, 1, 1, 0; the X cells are tinted.">`
  s += `<text x="212" y="20" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>what each flip-flop family demands for each transition</text>`
  for (const f of fams) {
    const ccx = f.cols.length === 2 ? [f.px + 62, f.px + 90] : [f.px + 62]
    s += `<text x="${f.px + f.w / 2}" y="50" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${f.name}</text>`
    s += `<rect x="${f.px}" y="60" width="${f.w}" height="128" fill="${accent}" fill-opacity="0.03" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<line x1="${f.px + 48}" y1="60" x2="${f.px + 48}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    if (f.cols.length === 2) s += `<line x1="${f.px + 76}" y1="60" x2="${f.px + 76}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    for (const hy of [84, 110, 136, 162]) s += `<line x1="${f.px}" y1="${hy}" x2="${f.px + f.w}" y2="${hy}" stroke="${muted}" stroke-width="1"></line>`
    s += `<text x="${f.px + 24}" y="77" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>Q → Q+</text>`
    for (let c = 0; c < f.cols.length; c++) s += `<text x="${ccx[c]}" y="77" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${f.cols[c]}</text>`
    for (let r = 0; r < 4; r++) {
      const top = 84 + 26 * r
      const base = top + 17
      s += `<text x="${f.px + 24}" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${rows[r]}</text>`
      for (let c = 0; c < f.cols.length; c++) {
        const v = f.vals[r][c]
        if (v === 'X') {
          s += `<rect x="${ccx[c] - 14}" y="${top + 3}" width="28" height="20" rx="5" fill="${accent2}" fill-opacity="0.13"></rect>`
          s += `<text x="${ccx[c]}" y="${base}" text-anchor="middle" font-size="13" fill="${accent2}" ${halo}>X</text>`
        } else {
          s += `<text x="${ccx[c]}" y="${base}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${v}</text>`
        }
      }
    }
  }
  s += `<text x="66" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>2 X-cells of 8</text>`
  s += `<text x="182" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>4 X-cells of 8</text>`
  s += `<text x="284" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>no X-cells</text>`
  s += `<text x="372" y="206" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>no X-cells</text>`
  s += `<text x="212" y="228" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>X = don't care — the JK offers 4 free cells of 8; D and T none</text>`
  s += `</svg>`
  return s
}

// Assignment 2's three maps over (A, B, x), rows in Gray order 00, 01, 11, 10,
// walked to the covers: D_A = B + Ax (blue block + violet pair, overlapping at
// m7), D_B = A′ (one green block), z = ABx + AB′x′ (two isolated cells).
export function dld63AssignMapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const gray = ['00', '01', '11', '10']
  const panels = [
    { px: 14, name: 'D_A', vals: [[0, 0], [1, 1], [1, 1], [0, 1]] },
    { px: 150, name: 'D_B', vals: [[1, 1], [1, 1], [0, 0], [0, 0]] },
    { px: 286, name: 'z', vals: [[0, 0], [0, 0], [0, 1], [1, 0]] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 424 258" role="img" aria-label="Assignment 2's three K-maps over A, B and x with rows in Gray order 00, 01, 11, 10: D_A has ones in rows 01 and 11 plus the cell 101, covered as B plus Ax; D_B has ones exactly in the A=0 half, one group A′; z fires only in the cells 100 and 111, two isolated terms.">`
  for (const p of panels) {
    s += `<text x="${p.px + 62}" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${p.name}</text>`
    s += `<text x="${p.px + 18}" y="46" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>AB</text>`
    s += `<text x="${p.px + 58}" y="46" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x=0</text>`
    s += `<text x="${p.px + 102}" y="46" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x=1</text>`
    s += `<rect x="${p.px}" y="52" width="124" height="136" fill="${accent}" fill-opacity="0.03" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<line x1="${p.px + 36}" y1="52" x2="${p.px + 36}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    s += `<line x1="${p.px + 80}" y1="52" x2="${p.px + 80}" y2="188" stroke="${muted}" stroke-width="1"></line>`
    for (const hy of [86, 120, 154]) s += `<line x1="${p.px}" y1="${hy}" x2="${p.px + 124}" y2="${hy}" stroke="${muted}" stroke-width="1"></line>`
    for (let r = 0; r < 4; r++) {
      const top = 52 + 34 * r
      const base = top + 21
      const A = gray[r].charCodeAt(0) - 48
      const B = gray[r].charCodeAt(1) - 48
      s += `<text x="${p.px + 18}" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${gray[r]}</text>`
      for (let c = 0; c < 2; c++) {
        const m = 4 * A + 2 * B + c
        const cellRight = c === 0 ? p.px + 80 : p.px + 124
        s += `<text x="${cellRight - 3}" y="${top + 11}" text-anchor="end" font-size="9" fill="${muted}" ${halo}>m${m}</text>`
        s += `<text x="${p.px + 58 + 44 * c}" y="${base}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>${p.vals[r][c]}</text>`
      }
    }
  }
  // group overlays: D_A = B (blue) + Ax (violet, overlapping at m7)
  s += `<rect x="52" y="88" width="84" height="64" rx="6" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"></rect>`
  s += `<rect x="96" y="122" width="40" height="64" rx="6" fill="${accent2}" fill-opacity="0.12" stroke="${accent2}" stroke-width="1.8"></rect>`
  // D_B = A′ (green, the A=0 half)
  s += `<rect x="188" y="54" width="84" height="64" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.8"></rect>`
  // z: the two isolated cells m4 (violet) and m7 (blue)
  s += `<rect x="368" y="122" width="40" height="30" rx="5" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<rect x="324" y="156" width="40" height="30" rx="5" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></rect>`
  // cover lines (term colours match their group rects)
  s += `<text x="34" y="208" font-size="13" fill="${ink}" ${halo}>D_A =</text>`
  s += `<text x="82" y="208" font-size="13" fill="${accent}" ${halo}>B</text>`
  s += `<text x="97" y="208" font-size="13" fill="${ink}" ${halo}>+</text>`
  s += `<text x="112" y="208" font-size="13" fill="${accent2}" ${halo}>Ax</text>`
  s += `<text x="176" y="208" font-size="13" fill="${ink}" ${halo}>D_B =</text>`
  s += `<text x="220" y="208" font-size="13" fill="${success}" ${halo}>A′</text>`
  s += `<text x="294" y="208" font-size="13" fill="${ink}" ${halo}>z =</text>`
  s += `<text x="326" y="208" font-size="13" fill="${accent}" ${halo}>ABx</text>`
  s += `<text x="362" y="208" font-size="13" fill="${ink}" ${halo}>+</text>`
  s += `<text x="380" y="208" font-size="13" fill="${accent2}" ${halo}>AB′x′</text>`
  s += `<text x="76" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>3 literals</text>`
  s += `<text x="212" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>1 literal</text>`
  s += `<text x="348" y="224" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>6 literals</text>`
  s += `<text x="212" y="246" text-anchor="middle" font-size="11" fill="${success}" ${halo}>3 + 1 + 6 = 10 literals — the rival codings cost 15 and 13</text>`
  s += `</svg>`
  return s
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'Unused states: the codes the table never mentions' },
  { kind: 'para', text: 'Reduction and assignment both end in codes. The surviving states receive binary names — $m$ bits apiece, $2^m$ possible names — and the register can spell every one of them whether we designed a state to sit there or not. When the state count $S$ fills the code space exactly, as our reduced machine does with 4 states on $2^2 = 4$ codes, every name is a working state and nothing is left over. The general case is looser: had we built the original six-state machine on three flip-flops, the $2^3 = 8$ codes would carry six states and leave 2 spare — under the natural coding $p_0..p_5 = 000..101$, the codes 110 and 111 would belong to no state at all. This section is about the spare codes, because they are simultaneously worthless and dangerous.' },
  { kind: 'para', text: 'Worthless first. A spare code never appears as a present state in the state table — the machine, as designed, is never there — so the map rows for those codes specify nothing. For the combinational synthesis that makes them **don\'t-cares**: the covers may absorb those cells, ignore them, or resolve them any way the groupings please, and the price only improves. This is the same X-craft chapter 3.4 taught on maps, and the same licence lesson 6.2 cashed when the unreachable state 10 of the double-1 detector handed its rows to the covers for free. The binary coding pays a quiet dividend here: states you do not use are free simplification.' },
  { kind: 'para', text: 'Dangerous next. The physical register has not read our state table. It really does own $2^m$ states, and any of them can hold the machine after a power-up, a marginal timing violation, or a single flipped bit — the same uninvited guests every analysis in 6.2 had to entertain. And the shipped circuit — the covers we actually chose — has already decided what the spare codes do: the don\'t-care cells were resolved to 0s and 1s during synthesis like any other cells, and those values now define transitions out of states nobody designed. Two outcomes are possible, and they are opposites.' },
  { kind: 'para', text: 'Self-correction: every spare code steps back into the designed set within a pulse or two — the machine hiccups and recovers on its own. Lockout: the spare codes resolve into one another, closing an invalid cycle that no input sequence can leave — the machine is alive, drawing current, and permanently wrong; only the direct clear of lesson 6.1 can rescue it. Lesson 6.4 makes this audit a formal design step, and the engine pinned both outcomes on its six-state counter: the shipped design self-corrects, its two unused codes 010 and 101 re-entering the main cycle in one pulse each (010 → 001, 101 → 111), while a careless cover that resolves those same two don\'t-cares into each other (010 → 101 → 010) traps the machine in a closed invalid 2-cycle forever.' },
  { kind: 'terms', items: [
    { term: 'Self-correction', def: 'the property of a shipped sequential circuit that every unused (spare) code state reaches a designed state within a few clock pulses, so a stray landing recovers on its own.' },
    { term: 'Lockout', def: 'the failure mode in which unused code states form a closed cycle among themselves — no input sequence re-enters the designed state set, and only a direct reset recovers the machine.' },
  ] },
  { kind: 'callout', tone: 'warn', title: 'The don\'t-care is a promise about the table, not the circuit', text: 'Writing X in a map cell says only "the state table does not care what happens here". The circuit still does something — the covers you chose wired real 0s and 1s into those positions, and whatever behaviour they create will happen in the field. A don\'t-care is a synthesis licence, never an audit exemption: after pricing the covers, you must analyse the shipped machine over every code the register can spell — the 6.2 skill — before calling the design done.' },
  { kind: 'algorithm', title: 'The unused-state audit — run it after the covers are chosen', lines: [
    { code: 'resolve every X: the don\'t-care cells now hold the 0s and 1s the covers picked', note: 'the maps stop being X-tables; they are the shipped wiring' },
    { code: 'extend the state table with one new row per unused code', note: 'pure analysis (lesson 6.2): the circuit, not the intent, speaks here' },
    { code: 'for each unused code, compute the next code under every input', note: 'the covers define real transitions out of states nobody designed' },
    { code: 'chase each unused code: does it reach a designed state within a few pulses?', note: 'all yes → self-correcting; any closed invalid loop → lockout' },
    { code: 'if lockout: reprice the covers, or wire the direct clear into the reset ritual', note: 'lesson 6.1\'s direct inputs are the last line of defence' },
  ], note: 'A machine that can lock out is not finished — it is a time bomb with a clock attached.' },
  { kind: 'para', text: 'Our reduced machine, look closely, owes no audit at all: 4 states on $2^2 = 4$ codes — fully packed, nothing left over. That is no accident but a dividend of the reduction: the flip-flop we removed carried its spare codes with it. The honest contrast is instructive. The classic 7 → 5 textbook reduction saves no flip-flop — three flip-flops before and after, two spare codes both times — so that machine ships with an audit obligation ours simply does not have. Fewer states is not merely cheaper logic; when the count crosses a power of two, it is a smaller space of things that can go wrong.' },
  { kind: 'heading', text: 'Two levers, one order' },
  { kind: 'para', text: 'Set the two levers side by side before the procedure hardens. The first is **state reduction**: merging equivalent states — $p_2$ into $p_1$, $p_4$ into $p_3$ — took this machine from 6 states to 4 and, because 4 crosses the power-of-two boundary, from three flip-flops to two: hardware removed, a whole map variable deleted. The second is **state assignment**: the same reduced machine, the same behaviour, priced under its three canonical codings at 15, 10 and 13 literals — a third of the combinational wiring gone with the flip-flop count untouched. Reduction attacks the register; assignment attacks the cloud of gates that feeds it. The levers are independent in mechanism, but they are not equal in order.' },
  { kind: 'para', text: 'Reduce first, then assign — for three structural reasons. First, reduction can change the flip-flop count, and the flip-flop count fixes the maps\' variable set: the winner\'s one-literal miracle $D_B = A\'$ is literally unwritable before the merge, because every map of the unreduced machine drags a third state variable along — a coding optimized there would spend its cleverness on maps the saved flip-flop is about to delete. Second, the assignment census itself moves: 6 states on 3 flip-flops offer 420 distinct assignments; the reduced machine offers exactly 3, so reducing first collapses the search 140-fold — small enough, here, to price exhaustively by hand. Third, reduction preserves only the terminal contract, certified by the 256-sequence census — so any coding of the reduced machine is a coding of the whole original behaviour, not of a fragment of it. Assign first and you are optimizing a machine you are about to abandon.' },
  { kind: 'para', text: 'The winning price deserves to be seen from inside, not just announced. Assignment 2 differs from assignment 1 by a single trade — $p_3$ and $p_5$ exchange the codes 10 and 11 — and that one swap rewrites all three maps. Here is the derivation, walked cell by cell.' },
  { kind: 'example', title: 'Illustration 2. Price assignment 2: walk the three maps to the covers', steps: [
    'Take the coding: $p_0 = 00$, $p_1 = 01$, $p_3 = 11$, $p_5 = 10$, with $A$ the left bit, $B$ the right bit, and the input $x$ as the column variable — the swap against assignment 1 is exactly $p_3$ and $p_5$ trading the codes 10 and 11.',
    'So, translate the reduced table into code pairs: from 00 the next state is 01 on both inputs; from 01 it is 11 on both; from 11 it is 10 on both; from 10 it is 00 on $x = 0$ and 10 on $x = 1$. The output fires only from 11 with $x = 1$ and from 10 with $x = 0$.',
    'Now walk the $D_A$ map over $(A, B, x)$: the ones fill rows 01 and 11 completely plus the lone cell $(A, B, x) = 101$, so $D_A = \\Sigma m(2,3,5,6,7)$. Rows 01 and 11 pair into one four-cell block reading $B$; the leftover cell $m_5$ then joins the already-covered $m_7$ — overlapping groups are legal on maps — as the column pair $Ax$. Hence $D_A = B + Ax$: three literals.',
    'Now the $D_B$ map: the ones are exactly the $A = 0$ half — rows 00 and 01, both columns, $\\Sigma m(0,1,2,3)$ — and a single four-cell group covers the whole lot: $D_B = A\'$, one literal. The code structure does the entire job.',
    'Check the output map: $z = \\Sigma m(4,7)$, the cells 100 and 111. The two cells differ in both $B$ and $x$, so they are not adjacent — no pair exists, and each 1 stands alone: $z = ABx + AB\'x\'$, six literals.',
    'Hence the ledger: $3 + 1 + 6 = 10$ literals, against 15 for assignment 1 and 13 for assignment 3 — the same behaviour, a third of the wiring, bought by trading two codes.',
  ], answer: 'Assignment 2 prices at $D_A = B + Ax$ (3 literals), $D_B = A\'$ (1 literal) and $z = ABx + AB\'x\'$ (6 literals): 10 in total — the pinned winner.' },
  { kind: 'figure', caption: 'Assignment 2\'s three maps over $(A, B, x)$, rows in Gray order 00, 01, 11, 10, tiny marks naming each cell\'s minterm. The blue block $B$ and the violet pair $Ax$ — overlapping at $m_7$, which is legal — cover $D_A$; the single green block $A\'$ covers $D_B$; the output $z$ fires only in the two isolated cells $m_4$ and $m_7$. Price: 3 + 1 + 6 = 10 literals.', svg: dld63AssignMapsSvg() },
  { kind: 'callout', tone: 'insight', title: 'The coding is logic', text: 'Under assignment 1 the same next-state function $D_B$ costs $B\' + Ax$ — three literals; under assignment 2 it costs $A\'$ — one. Nothing about the machine\'s behaviour changed: both codings realize the same state table, the same external contract the 256-sequence census certifies. What changed is the NAME of each state — and the names are what the gates see. State assignment is not labelling; it is the last act of logic design.' },
  { kind: 'para', text: 'Now the honest part: no procedure is known that always finds the cheapest coding. For 4 states we exhausted the census — all 3 assignments priced, the 15/10/13 table on record. For 7 states on three flip-flops the census is 840 distinct assignments; pricing them all is impractical, and for real controllers with dozens of states it is unimaginable. Practice falls back on guidelines — give states that share a next state adjacent codes; keep transition columns constant where you can — and then prices a shortlist on real maps. The guidelines carry good stories, not guarantees: the state-assignment problem has been studied since the early days of switching theory and remains heuristic in practice. What is guaranteed, and exam-grade, is the spread itself: same behaviour, wildly different bills.' },
  { kind: 'heading', text: 'The honest ledger' },
  { kind: 'para', text: 'State reduction makes exactly one promise and keeps it exactly: the reduced machine reproduces the original\'s external input-output behaviour — every input stream, verified here by the 256-sequence brute force from $p_0$. From that promise the gains follow honestly: a smaller state table, fewer states to assign, and — when the class count crosses a power of two, as our 6 → 4 did — one flip-flop genuinely removed. It makes no other promises. It cannot remove a flip-flop when the count stays inside the same power of two: the classic 7 → 5 reduction still needs three flip-flops, before and after. And it cannot apply at all when the outputs are read straight off the register — a counter\'s binary sequence is its output, so merging its states would merge away the very thing it sells. That is the scope law of the opening, now earned.' },
  { kind: 'para', text: 'State assignment promises nothing so clean. It changes no behaviour — every coding realizes one and the same state table — and it guarantees no price: no efficient algorithm is known that always finds the minimal coding, and the census grows brutally — 3 assignments at 4 states, 140 at 5, 420 at 6, 840 at 7. What assignment offers is opportunity: the 15 → 10 collapse of this lesson, bought by trading two codes. A literal saved is a gate input saved — the census currency of chapter 2.4 and the crosspoint bill of the PLA fabric in 5.4 — and opportunity is not a promise. The engineer\'s posture is neither despair nor faith: generate a shortlist, price it honestly, and ship the winner with eyes open.' },
  { kind: 'para', text: 'The whole lesson compresses into one working ritual, which lesson 6.4 will run end to end on counters:' },
  { kind: 'list', marker: 'decimal', items: [
    'Find the equivalent states — identical rows first, then partition refinement until a round repeats; merge each class to a single state.',
    'Recount the register: the smallest $m$ with $2^m \\ge S$ — our 4 states fit 2 flip-flops.',
    'Choose codes: guidelines for the shortlist, then price the candidates on real maps — all 3 of them, when the census allows.',
    'Read the covers off the maps with the excitation family — and cash the don\'t-cares the spare codes offer.',
    'Audit the unused codes: extend the analysis to every row the register can spell and chase each spare code home — self-correcting, or not shipped.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: quick marks in this lesson', text: 'State reduction and state assignment are repeat visitors in the exam\'s Digital Logic section. The fastest marks: (1) the assignment-count formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ — memorize the census: 4 states on 2 flip-flops → 3, 5 states on 3 flip-flops → 140; (2) spotting equivalent states — scan for identical rows (our $p_1, p_2$) or rows equivalent given an earlier merge ($p_3, p_4$); (3) the fact that reduction preserves only input-output behaviour — the favourite trap is a machine whose outputs ARE the flip-flop contents, where the answer is "reduction does not apply". And know the excitation tables cold, X-cells included — flip-flop conversion and excitation questions are one-mark material.' },
  { kind: 'para', text: 'The chapter\'s loop closes next. Lesson 6.1 built the flip-flop and its direct inputs; 6.2 taught analysis, including the audit we just formalized; this lesson taught the two cost levers. Lesson 6.4 assembles everything into the full design procedure and runs it on counters — from state diagram to excitation maps to a shipped, self-correcting circuit — and the unit review collects the census. Beyond the chapter the levers scale unchanged: the registers and the memory unit of chapter 7, the register-transfer machines of Computer Organization, and every controller ever synthesized has had its states reduced and its codes fought over. Two levers, one order, and the discipline to audit what the don\'t-cares did — that is the whole cost craft of sequential design in one lesson.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The 6-state machine of this lesson reduces to 4 states. What happens to the flip-flop count?',
      options: [
        'Unchanged at 3 — removing states never removes hardware',
        'It falls to 1 — halving the states halves the flip-flops',
        'It stays at 3 — exactly as the classic 7 → 5 textbook reduction saves none',
        'It falls from 3 to 2 — six states needed $2^3 = 8$ codes, and four states fit in $2^2 = 4$',
        'It rises to 4 — each surviving state needs its own flip-flop',
      ],
      answer: 3,
      explain: 'Correct: 6 states need 3 flip-flops ($2^3 = 8 \\ge 6$) but 4 states fit on 2 ($2^2 = 4$) — the reduction crosses a power of two, so a flip-flop is genuinely removed (the engine census: 3 → 2). Option 0 is wrong because flip-flops code states in powers of two — cross a boundary and hardware goes with it. Option 1 confuses states with codes: one flip-flop holds only 2 states, so 4 states cannot live on 1. Option 2 misapplies a true fact — the 7 → 5 classic does save none, because five states still need three flip-flops ($2^2 = 4 < 5$) — but our 6 → 4 crosses exactly the boundary $4 = 2^2$, so it saves one. Option 4 invents a one-flip-flop-per-state rule: binary coding shares flip-flops — 2 flip-flops name all 4 states.',
    },
    {
      q: 'How many essentially different state assignments exist for a 5-state machine on 3 flip-flops (codings that differ only by flip-flop relabelling or complementation counted once)?',
      options: [
        '$5 \\times 4 \\times 3 = 60$ — the states handed out in any order',
        '$8 \\times 7 \\times 6 \\times 5 \\times 4 = 6720$ — every injective placement of states on codes',
        '$140$ — the 6720 placements divided by the $2^3 \\cdot 3! = 48$ symmetries of complementing and relabelling',
        '$3$ — the same census as this lesson\'s 4-state machine',
        '$1$ — once the flip-flop count is fixed, the coding is forced',
      ],
      answer: 2,
      explain: 'Correct: $8!/(8-5)! = 6720$ ordered placements of 5 states on 8 codes; each equivalence class holds $2^m \\cdot m! = 8 \\cdot 6 = 48$ members (complement any flip-flop\'s output, or permute the flip-flops, and the machine realizes the same behaviour at the same cost), and $6720/48 = 140$ — the classic census, engine-pinned. Option 0 counts permutations of the states, not placements on the 8 codes, and forgets the symmetry division. Option 1 is the raw placement count — every member of every class counted separately, which is exactly what "essentially different" forbids. Option 3 borrows the 4-state/2-flip-flop answer (exactly 3); the census depends on both $S$ and $m$. Option 4 denies the very freedom that made this lesson\'s pricing table possible — codings are choices, and their prices differ (15/10/13).',
    },
    {
      q: 'Under the winning assignment 2, the next-state function $D_B$ costs a single literal, $A\'$. What does that demonstrate?',
      options: [
        'Flip-flop B is barely used and could be deleted',
        'The D-flip-flop law $Q(t+1) = D$ must be wrong for this circuit',
        'Boolean algebra can always crush a next-state function to one literal',
        'Assignment 1\'s count of three literals for the same job was a miscount',
        'The coding itself is logic — trading the codes of $p_3$ and $p_5$ rewrote $D_B$ from $B\' + Ax$ to $A\'$ with the behaviour untouched',
      ],
      answer: 4,
      explain: 'Correct: assignment 1 prices the same next-state function at $D_B = B\' + Ax$ (three literals); swapping the codes 10 and 11 between $p_3$ and $p_5$ moves the ones into one four-cell half-map that covers as the single literal $A\'$ — same state table, same 256-sequence behaviour, and the total wiring drops from 15 literals to 10. The coding is a design act, not labelling. Option 0: flip-flop B is fully employed — its next-state map is simply structured, not redundant. Option 1: the D law is precisely why $D_B$ can be read straight off the next-state column — it is the pricing\'s licence, not its victim. Option 2: no — the output $z$ still costs 6 literals and assignment 1\'s $D_A$ costs 6; the one-literal gift is structure the right coding exposes, not a general law of algebra. Option 3: the 3-literal count is engine-pinned; nothing was miscounted — the same behaviour prices differently under different names.',
    },
    {
      q: 'A state bit must change from 1 to 0 at the next clock pulse. What does the T excitation table demand for that bit?',
      options: [
        '$T = 1$ — the bit must toggle',
        '$T = 0$ — hold, and let the clock do the clearing',
        '$T = X$ — the transition is forced, so any excitation works',
        '$T = 1$, but only if the other flip-flop toggles too',
        '$T = 0$ — a low excitation clears a T flip-flop',
      ],
      answer: 0,
      explain: 'Correct: the T law is $Q(t+1) = T \\oplus Q$, so a 1 becomes 0 only when $T = 1$ ($1 \\oplus 1 = 0$) — the excitation row for $1 \\to 0$ reads T = 1. Option 1: $T = 0$ holds — $1 \\oplus 0 = 1$, the bit stays set; the clock alone clears nothing. Option 2 confuses T with RS and JK, the families whose tables carry X-cells (RS X/0 on $1 \\to 1$, JK X/1 on $1 \\to 0$); the T table has no X anywhere — every transition demands a definite excitation, which is exactly why the JK\'s don\'t-cares are called the designer\'s friend. Option 3 invents a coupling rule: excitations are decided bit by bit, independently — no flip-flop consults another. Option 4 misstates the element: a T flip-flop has no clearing excitation; T = 1 toggles in whichever direction the present bit points.',
    },
    {
      q: 'A machine has $S$ states assigned among $2^m$ codes with $S < 2^m$. What is the honest status of the spare codes?',
      options: [
        'Impossible — every code of the register must be a designed state',
        'Don\'t-cares for the synthesis, but the shipped circuit must still be audited for what the spare codes actually do',
        'Don\'t-cares, and the hardware guarantees they can never occur',
        'Wired to reset automatically by standard packages, so no audit is needed',
        'Illegal — the state table must be padded with duplicate states first',
      ],
      answer: 1,
      explain: 'Correct: rows the table never reaches are X for cover-finding — the ch. 3.4 craft, the same status 6.2 gave the unreachable state 10 — but the register physically owns all $2^m$ states, and power-on or a glitch can land it in a spare; the covers we chose silently decide self-correction versus lockout, which is why 6.4 makes the audit a formal step (its counter: both unused codes re-enter the main cycle in one pulse; a careless cover closes them into each other forever). Option 0: spares are the norm, not an anomaly — 6 states on 3 flip-flops leave exactly 2. Option 2: hardware guarantees nothing of the sort — that certainty is precisely what the audit exists to earn. Option 3: no package wires don\'t-cares for you — their resolution is your cover choice, unchecked until you analyse it. Option 4: padding is legal but spends real logic to forbid what don\'t-cares give free; the audit, not duplication, is the honest fix.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'The reduced machine under assignment 2 sits in $p_1 = 01$; on BOTH input values its next state is $p_3 = 11$. Write the excitation each family demands for the state bit $A$ (present 0, next 1) and the state bit $B$ (present 1, next 1), and name the friendliest family.',
        figures: [{ caption: 'The excitation family strip: RS, JK, D and T over the four transitions, X-cells tinted — the JK is the X-richest at 4 of 8 cells; D and T have none.', svg: dld63ExcitationFamilySvg() }],
        solution: [
          'Take the bit $A$ transition $0 \\to 1$: the family strip reads RS $1/0$, JK $1/X$, D $1$, T $1$ — set it, load it, or toggle it, but do not leave it alone.',
          'So, for the bit $B$ transition $1 \\to 1$: RS $X/0$, JK $X/0$, D $1$, T $0$ — hold.',
          'Now count the freedom: the JK carries an X in each case ($K$ free for $0 \\to 1$, $J$ free for $1 \\to 1$); RS has one X only in the hold row; D and T have none.',
          'Check the strip\'s census: JK is the X-richest family at 4 of 8 cells, RS holds 2 of 8, D and T none at all.',
          'Hence the JK is the friendliest here — one free input per row — while D demands both bits\' full next values and T demands a toggle exactly where a change occurs.',
        ],
        answer: 'Bit A (0→1): RS 1/0, JK 1/X, D 1, T 1. Bit B (1→1): RS X/0, JK X/0, D 1, T 0. Friendliest family: JK.',
      },
      {
        q: 'A colleague sees our reduction remove two states (6 → 4) and concludes two flip-flops were saved. Give the flip-flop census for 16, 9, 6, 5 and 4 states, and state exactly when a reduction removes a flip-flop.',
        solution: [
          'Take the law: $m$ flip-flops code $2^m$ states, so the register needs the smallest $m$ with $2^m \\ge S$.',
          'So, the census: 16 states → 4 ($2^4 = 16$); 9 → 4 ($2^3 = 8 < 9$); 6 → 3; 5 → 3 ($4 < 5$); 4 → 2.',
          'Now the removal law: a flip-flop disappears exactly when the state count crosses a power of two downward — the reduced count must reach $2^{m-1}$ or below.',
          'Check the honest contrast: our 6 → 4 crosses the boundary $4 = 2^2$ and saves one flip-flop (3 → 2); the classic 7 → 5 does not (both counts sit between 4 and 8), so it saves none — three flip-flops before and after.',
          'Hence the colleague\'s arithmetic is a category error: states map to codes, not to flip-flops, and codes come only in powers of two.',
        ],
        answer: '16→4, 9→4, 6→3, 5→3, 4→2 flip-flops; a flip-flop is saved exactly when the reduced count crosses a power of two downward.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Run partition refinement on the six-state table and show the stable partition has 4 classes — hence exactly two merges and one flip-flop saved.',
        figures: [{ caption: 'The refinement rounds: round 1 splits by output signature into 3 blocks; round 2 splits by next-state classes into 4; round 3 repeats round 2 — stable, and the two non-singleton blocks are the two merges.', svg: dld63RefinementSvg() }],
        solution: [
          'Take the start — one block of all six states — and split by output signature: $\\{p_0,p_1,p_2\\}$ (outputs 0,0), $\\{p_3,p_4\\}$ (outputs 0,1) and $\\{p_5\\}$ (outputs 1,0): three blocks after round 1.',
          'So, round 2 splits by next-state classes: $p_0$ targets $p_1$ and $p_2$ (first block) while $p_1$ and $p_2$ both target $p_3$ and $p_4$ (second block), so the first block splits into $\\{p_0\\}$ and $\\{p_1,p_2\\}$; $p_3$ and $p_4$ both target $p_5$ twice, so their block holds; $p_5$ stays alone. Four classes: $\\{p_0\\}$, $\\{p_1,p_2\\}$, $\\{p_3,p_4\\}$, $\\{p_5\\}$.',
          'Now round 3: $p_1$ and $p_2$ agree on their class targets, and so do $p_3$ and $p_4$ — no block can split, so round 3 repeats round 2 and the partition is stable at 4 classes.',
          'Check the merges: each non-singleton block is one equivalence class — $p_2$ folds into $p_1$, $p_4$ into $p_3$ — leaving the survivors $\\{p_0, p_1, p_3, p_5\\}$.',
          'Hence 6 states become 4, and because $4 = 2^2$, the register shrinks from 3 flip-flops to 2 — the flip-flop actually saved.',
        ],
        answer: 'Stable at 4 classes {p0}, {p1,p2}, {p3,p4}, {p5}; two merges (p2→p1, p4→p3); 3 flip-flops → 2.',
      },
      {
        q: 'Verify the equivalence witness by hand: drive both the original six-state machine and the reduced four-state machine from $p_0$ with the input stream $0,1,0,0,1,1,0,1$ and confirm the two output streams.',
        figures: [{ caption: 'The witness trace aligned: over the input 0,1,0,0,1,1,0,1 both machines output 0,0,0,1,0,0,0,0; the state names differ only where the merged pairs walk (p2 → p1, p4 → p3).', svg: dld63WitnessTraceSvg() }],
        solution: [
          'Take the original machine row by row: the stream walks $p_0 \\to p_1 \\to p_4 \\to p_5 \\to p_0 \\to p_2 \\to p_4 \\to p_5 \\to p_5$, emitting $0,0,0,1,0,0,0,0$ — the lone 1 fires at pulse 4, leaving $p_5$ on $x = 0$.',
          'So, write the original\'s entering-state row: $p_0, p_1, p_4, p_5, p_0, p_2, p_4, p_5$ — one state per pulse column.',
          'Now the reduced machine, with $p_2$ folded into $p_1$ and $p_4$ into $p_3$: the same inputs walk $p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_0 \\to p_1 \\to p_3 \\to p_5 \\to p_5$, entering states $p_0, p_1, p_3, p_5, p_0, p_1, p_3, p_5$.',
          'Check the names against the behaviour: the state rows differ at pulses 3, 6 and 7 — $p_4$ versus $p_3$, $p_2$ versus $p_1$, $p_4$ versus $p_3$, exactly where the merged pairs walk — yet the output row reads $0,0,0,1,0,0,0,0$ again, pulse for pulse.',
          'Hence the terminals cannot tell the machines apart on this witness; the engine\'s brute force extends the agreement to all 256 length-8 input sequences from $p_0$ — the equivalence law\'s promise, delivered.',
        ],
        answer: 'Original outputs 0,0,0,1,0,0,0,0; reduced outputs 0,0,0,1,0,0,0,0 — identical (state names differ at pulses 3, 6, 7 only).',
      },
      {
        q: 'Assignment 2 codes $p_0 = 00$, $p_1 = 01$, $p_3 = 11$, $p_5 = 10$. Re-derive the three covers from the coded state table and confirm the 10-literal price.',
        solution: [
          'Take the coded table: row 00 carries next states (01, 01); row 01 carries (11, 11); row 11 carries (10, 10); row 10 carries (00, 10) for $x = 0, 1$; and $z = 1$ only from row 11 with $x = 1$ and row 10 with $x = 0$.',
          'So, $D_A$ collects ones at $\\Sigma m(2,3,5,6,7)$: rows 01 and 11 pair into the four-cell group $B$, and the leftover cell $m_5$ pairs with $m_7$ into $Ax$ — $D_A = B + Ax$, three literals.',
          'Now $D_B$: the ones are exactly the $A = 0$ half — $\\Sigma m(0,1,2,3)$ — one four-cell group, $D_B = A\'$, a single literal.',
          'Check $z$: $\\Sigma m(4,7)$; the cells 100 and 111 differ in both $B$ and $x$, so neither is adjacent to the other — two isolated terms, $z = ABx + AB\'x\'$, six literals.',
          'Hence $3 + 1 + 6 = 10$ literals — the engine-pinned verdict, against 15 for assignment 1 and 13 for assignment 3 on the same behaviour.',
        ],
        answer: 'D_A = B + Ax (3), D_B = A′ (1), z = ABx + AB′x′ (6) — total 10 literals, the pinned winner.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Suppose the ORIGINAL six-state machine were built on 3 flip-flops with the natural coding $p_0..p_5 = 000..101$. Which codes are unused, what is their status during synthesis, and what are the two possible fates the shipped covers can give them? Illustrate each fate with lesson 6.4\'s pinned counter witnesses.',
        solution: [
          'Take the census: 3 flip-flops spell $2^3 = 8$ codes; six are spent on $p_0..p_5$, leaving exactly 2 unused — the codes 110 and 111.',
          'So, during synthesis those two rows never occur as present states: their map cells are don\'t-cares, free for the covers to absorb — the ch. 3.4 craft, the same licence 6.2 gave the unreachable state 10.',
          'Now fate 1, self-correction: if the chosen covers point the spare codes back into the designed set, a stray landing recovers on its own — lesson 6.4\'s shipped counter does exactly this, its unused codes 010 and 101 re-entering the main cycle in one pulse each (010 → 001, 101 → 111).',
          'Check fate 2, lockout: a cover that resolves the two don\'t-cares into each other closes an invalid cycle — 6.4\'s census pins the trap 010 → 101 → 010, a closed invalid 2-cycle no input sequence can leave; only the direct clear rescues it.',
          'Hence the audit rule: after pricing the covers, extend the analysis to all 8 codes and chase every spare code home — and note that our REDUCED machine (4 states on $2^2 = 4$ codes) owes no such audit: the reduction removed the flip-flop together with its spare codes.',
        ],
        answer: 'Unused: 110 and 111 — don\'t-cares for synthesis; shipped fate: self-correction (spares walk home, as 010 → 001 in 6.4) or lockout (spares close on each other, as the 010 → 101 → 010 trap) — audit before shipping.',
      },
      {
        q: 'A designer plans to code the original six-state machine FIRST (three flip-flops), then reduce. Argue the pipeline should run the other way round, using this lesson\'s pinned numbers.',
        solution: [
          'Take the register census: 6 states need 3 flip-flops, but the reduction to 4 states needs only 2 — coding first means pricing maps in a variable set the merge is about to shrink, and every literal written on the third state variable dies with the saved flip-flop.',
          'So, count the search: 6 states on 3 flip-flops offer 420 distinct assignments; the reduced machine offers exactly 3 — reducing first collapses the race 140-fold, small enough to price exhaustively (the 15/10/13 table).',
          'Now the pricing anatomy: the winner\'s one-literal $D_B = A\'$ is a statement about a two-variable map — before the merge there is no two-variable map, so the best coding of the unreduced machine cannot even express the structure that wins.',
          'Check the scope caveat: reduction preserves only the terminal contract — the 256-sequence census — so it applies here because the outputs are judged at $z$; were the outputs read straight off the register (a counter), reduction would not apply at all, and coding first would be the only lever.',
          'Hence the order law: find the equivalent states, merge, recount the flip-flops, then code and price — exactly the procedure lesson 6.4 formalizes on counters.',
        ],
        answer: 'Reduce first: it deletes a map variable (3 FFs → 2), shrinks the assignment race 420 → 3, and lets the winning two-variable structure exist; code only after the merge.',
      },
    ] },
  ] },
]

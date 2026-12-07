import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 6.4 — part A (sections 1-3): design run backwards; the binary counter
// canon; the reflected-Gray flagship. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld64GrayCycleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const cx = 300, cy = 218, R = 118, r = 34
  const codes = ['000', '001', '011', '111', '110', '100']
  const pts = codes.map((_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }
  })
  const arrow = (ax: number, ay: number, bx: number, by: number, color: string, dashed: boolean) => {
    const dx = bx - ax, dy = by - ay
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const sx = ax + ux * (r + 4), sy = ay + uy * (r + 4)
    const basex = bx - ux * (r + 12), basey = by - uy * (r + 12)
    const tipx = bx - ux * (r + 4), tipy = by - uy * (r + 4)
    const px = -uy, py = ux
    return (
      `<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(basex)}" y2="${f(basey)}" stroke="${color}" stroke-width="1.6"${dashed ? ' stroke-dasharray="6 4"' : ''}></line>` +
      `<polygon points="${f(tipx)},${f(tipy)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  let s = ''
  s += `<svg viewBox="0 0 660 440" role="img" aria-label="Reflected-Gray counter state diagram: six states 000, 001, 011, 111, 110 and 100 on a ring, one count pulse per solid edge; the unused codes 010 and 101 sit outside the ring and return to it in one pulse along dashed edges">`
  // cycle edges: one count pulse each, all the way around the ring
  for (let i = 0; i < 6; i++) {
    const a = pts[i], b = pts[(i + 1) % 6]
    s += arrow(a.x, a.y, b.x, b.y, ink, false)
  }
  // the six cycle states
  pts.forEach((p, i) => {
    s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${r}" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></circle>`
    s += `<text x="${f(p.x)}" y="${f(p.y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${codes[i]}</text>`
  })
  // the two unused codes, outside the ring
  const unused = [
    { x: 515, y: 100, code: '010', capY: 56 },
    { x: 515, y: 340, code: '101', capY: 390 },
  ]
  for (const u of unused) {
    s += `<circle cx="${u.x}" cy="${u.y}" r="${r}" fill="${warn}" fill-opacity="0.08" stroke="${warn}" stroke-width="1.6"></circle>`
    s += `<text x="${u.x}" y="${f(u.y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${u.code}</text>`
    s += `<text x="${u.x}" y="${u.capY}" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  }
  // dashed one-pulse correction edges: 010 -> 001 and 101 -> 111
  s += arrow(515, 100, pts[1].x, pts[1].y, warn, true)
  s += arrow(515, 340, pts[3].x, pts[3].y, warn, true)
  s += `<text x="514" y="149" text-anchor="middle" ${font} font-size="11" fill="${warn}" ${halo}>one pulse</text>`
  s += `<text x="420" y="366" text-anchor="middle" ${font} font-size="11" fill="${warn}" ${halo}>one pulse</text>`
  // legend
  s += `<text x="330" y="422" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>solid = cycle edge (one count pulse) · dashed = one-pulse return from an unused code</text>`
  s += `</svg>`
  return s
}

export function dld64ExcitationSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const x0 = 64, cw = 36, nCols = 12, rh = 24
  const tableW = nCols * cw
  const yTop = 36, ySub = 56, yData = 76, nRows = 8
  const yBot = yData + nRows * rh
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const ccx = (c: number) => x0 + c * cw + cw / 2
  // [J2, K2, J1, K1, J0, K0] per cycle row, read from the JK excitation law
  const cycle: { pres: string; next: string; jk: string[] }[] = [
    { pres: '000', next: '001', jk: ['0', 'X', '0', 'X', '1', 'X'] },
    { pres: '001', next: '011', jk: ['0', 'X', '1', 'X', 'X', '0'] },
    { pres: '011', next: '111', jk: ['1', 'X', 'X', '0', 'X', '0'] },
    { pres: '111', next: '110', jk: ['X', '0', 'X', '0', 'X', '1'] },
    { pres: '110', next: '100', jk: ['X', '0', 'X', '1', '0', 'X'] },
    { pres: '100', next: '000', jk: ['X', '1', '0', 'X', '0', 'X'] },
  ]
  const unusedCodes = ['010', '101']
  let s = ''
  s += `<svg viewBox="0 0 560 312" role="img" aria-label="Excitation table of the reflected-Gray counter: six count rows with J and K input columns, plus two tinted don’t-care rows for the unused codes 010 and 101">`
  s += `<text x="280" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Excitation table — the reflected-Gray counter (three JK flip-flops)</text>`
  // header band and don’t-care tint
  s += `<rect x="${x0}" y="${yTop}" width="${tableW}" height="${yData - yTop}" fill="${accent}" fill-opacity="0.07"></rect>`
  s += `<rect x="${x0}" y="${yData + 6 * rh}" width="${tableW}" height="${2 * rh}" fill="${accent2}" fill-opacity="0.08"></rect>`
  // group headers
  s += `<text x="${f(ccx(1))}" y="50" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>Present state</text>`
  s += `<text x="${f(ccx(4))}" y="50" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>Next state</text>`
  s += `<text x="${f(x0 + tableW - cw / 2 - 3 * cw / 2 - cw)}" y="50" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>Flip-flop inputs</text>`
  // sub-headers with subscripts
  const subs = ['Q|2', 'Q|1', 'Q|0', 'Q|2', 'Q|1', 'Q|0', 'J|2', 'K|2', 'J|1', 'K|1', 'J|0', 'K|0']
  subs.forEach((t, c) => {
    const [ltr, idx] = t.split('|')
    s += `<text x="${f(ccx(c))}" y="70" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>${ltr}<tspan dy="3" font-size="9">${idx}</tspan></text>`
  })
  // vertical grid: heavier at group boundaries
  for (let k = 0; k <= nCols; k++) {
    const x = x0 + k * cw
    const heavy = k === 0 || k === 3 || k === 6 || k === nCols
    s += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="${heavy ? ink : grid}" stroke-width="${heavy ? 1.2 : 0.8}"></line>`
  }
  // horizontal grid
  s += `<line x1="${x0}" y1="${yTop}" x2="${x0 + tableW}" y2="${yTop}" stroke="${ink}" stroke-width="1.2"></line>`
  s += `<line x1="${x0}" y1="${ySub}" x2="${x0 + tableW}" y2="${ySub}" stroke="${ink}" stroke-width="0.8"></line>`
  s += `<line x1="${x0}" y1="${yData}" x2="${x0 + tableW}" y2="${yData}" stroke="${ink}" stroke-width="1.2"></line>`
  for (let i = 1; i < nRows; i++) {
    const y = yData + i * rh
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + tableW}" y2="${y}" stroke="${i === 6 ? ink : grid}" stroke-width="${i === 6 ? 1.2 : 0.8}"></line>`
  }
  s += `<line x1="${x0}" y1="${yBot}" x2="${x0 + tableW}" y2="${yBot}" stroke="${ink}" stroke-width="1.2"></line>`
  // cycle rows
  cycle.forEach((row, i) => {
    const y = yData + i * rh + 16
    row.pres.split('').forEach((d, c) => {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${ink}">${d}</text>`
    })
    row.next.split('').forEach((d, c) => {
      s += `<text x="${f(ccx(c + 3))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" fill="${ink}">${d}</text>`
    })
    row.jk.forEach((d, c) => {
      s += `<text x="${f(ccx(c + 6))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="${d === 'X' ? '600' : '400'}" fill="${d === 'X' ? accent2 : ink}">${d}</text>`
    })
  })
  // don’t-care rows (the unused codes)
  unusedCodes.forEach((code, i) => {
    const y = yData + (6 + i) * rh + 16
    code.split('').forEach((d, c) => {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${warn}" ${halo}>${d}</text>`
    })
    for (let c = 3; c < 6; c++) {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" fill="${muted}" ${halo}>—</text>`
    }
    for (let c = 6; c < 12; c++) {
      s += `<text x="${f(ccx(c))}" y="${y}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>X</text>`
    }
  })
  s += `<text x="280" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>X = don’t care · tinted rows: the unused codes 010 and 101 (next state free)</text>`
  s += `</svg>`
  return s
}

export const blocks64a: Block[] = [
  { kind: 'heading', text: '6.4 The Counter Design Procedure' },
  { kind: 'para', text: 'Lesson 6.2 ran the arrow forward: hand it a logic diagram and it returns the behaviour — state tables, state diagrams, state equations, input functions. This lesson runs the arrow backwards. We start from a specification, a sentence about what a machine must do, and we must end at a logic diagram: flip-flops, gates, wires. **Design is analysis run backwards**, and not as a slogan but as a working method: every instrument of 6.2 reappears with its direction reversed. The characteristic equation that predicted $Q(t+1)$ from the inputs becomes a demand — *which inputs force this required $Q(t+1)$?* — and a flip-flop’s characteristic table, read right-to-left, becomes the designer’s most-thumbed reference: the **excitation table**.' },
  { kind: 'para', text: 'Chapter 4 built the same reversal for machines without memory: 4.1’s six-step procedure walked a word description into a truth table, onto maps, and out to a gate diagram. Sequential design keeps that skeleton and grafts on two new organs. Memory, because the machine now carries its state across pulses, and we must decide how many flip-flops hold it and of what kind. Time, because the specification is a sequence of behaviours: the answer to the next pulse depends on what the last one did. Here is the whole craft as one numbered procedure — the sequential twin of 4.1’s discipline. Read it straight through once; the rest of this lesson then walks it, step by numbered step, on two real machines.' },
  { kind: 'list', marker: 'decimal', items: [
    '**Word description → state diagram.** Translate the specification into states and labelled transitions. Design lives or dies at this step: a specification misread cannot be rescued by elegant minimization downstream.',
    '**State table.** Tabulate present state and inputs against next state and outputs. Reduce the table first when only the terminal behaviour matters — 6.3’s equivalence partitioning collapsed a 6-state machine to 4 states and saved a flip-flop outright.',
    '**Assign binary codes.** If the specification does not dictate the codes, choose them with 6.3’s pricing lesson in view: the same machine cost 15 literals under one assignment and 10 under another.',
    '**Choose the flip-flop type — and count them.** $N$ states need $m = \\lceil \\log_2 N \\rceil$ flip-flops, because $m$ bits own $2^m$ codes. The type — D, T, JK or SR — is a genuine design freedom, and it prices itself into the literal bill.',
    '**Excitation table.** For every transition of the reduced, coded state table, write the flip-flop inputs that force it. This is the characteristic table read backwards, row by row, and it is the design step proper.',
    '**Maps → input functions.** Simplify every flip-flop input function on Karnaugh maps, spending the don’t-cares that the excitation law and the unused codes supply (3.4’s discipline).',
    '**Logic diagram.** Flip-flops, gates, the clock rail: the deliverable.',
    '**Analyze the unused states.** If $2^m > N$, some codes never appear in the count — yet the chosen cover quietly assigns them successors anyway. Compute those successors. This step costs minutes; skipping it is how a counter that passes every bench test locks up on the bench’s bad days.',
  ] },
  { kind: 'callout', tone: 'definition', title: 'Counter', text: 'A sequential circuit that walks a prescribed sequence of states, one state per count pulse (the shared clock pulse), and then repeats the walk forever. No input alphabet beyond the pulse and no output equations: the flip-flop outputs are read directly as the count, so the states themselves are the outputs. A cycle of $N$ states is a **mod-$N$ counter**, and it requires $m = \\lceil \\log_2 N \\rceil$ flip-flops.' },
  { kind: 'para', text: 'Why counters make the perfect first design specimen: the specification collapses to its barest form. There are no Mealy input/output fractions on the edges of a counter’s state diagram, because every edge fires on the same event — the count pulse — and the states are read straight off the flip-flop pins. The count sequence alone is a complete specification: write down the six codes in order and you have said everything there is to say about the machine. The storage register of 1.6 — a row of bits kept for later — becomes a counter the moment you agree to update the row by a rule instead of loading it. Chapter 7 builds the whole register family out of that bargain (shift registers, ripple and synchronous counters), and Computer Organization and Architecture fetches every instruction with one of them: the program counter.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two directions', text: 'Analysis asks: given the present state and the flip-flop inputs, what is $Q(t+1)$? Design asks: given $Q(t)$ and the required $Q(t+1)$, which inputs will force it? It is the same table read in opposite directions. That single reversal — characteristic table in, excitation table out — is the heart of this lesson; everything before it is specification, everything after it is chapter 3.' },
  { kind: 'terms', items: [
    { term: 'Count sequence', def: 'the ordered, cyclic list of states a counter walks; for a counter, this list alone is a complete specification.' },
    { term: 'Excitation table', def: 'the design-time inversion of the characteristic table: for each present-state-to-next-state move, the flip-flop input values required to force it. The JK law leaves one input free on every row.' },
    { term: 'Mod-N counter', def: 'a counter whose cycle visits exactly $N$ distinct states; it needs $m = \\lceil \\log_2 N \\rceil$ flip-flops and, when $N$ is not a power of two, leaves $2^m - N$ codes unused.' },
    { term: 'Unused state', def: 'a code the state assignment never visits — free to spend as a don’t-care during synthesis, but subject to the step-8 audit afterwards.' },
  ] },
  { kind: 'heading', text: 'The binary counter canon' },
  { kind: 'para', text: 'Before our own flagship, the canon — the machine every counter is measured against: the 4-bit binary counter with state code $A_3A_2A_1A_0$, walking $0000, 0001, 0010, \\ldots, 1111$, then wrapping to $0000$: sixteen states, the numbers 0 through 15 in their native order. Which flip-flop belongs here? The T, because its characteristic law $Q(t+1) = T \\oplus Q$ says exactly what counting is — toggle when commanded, hold when not — and a binary count is nothing but scheduled toggles. The unit bit $A_0$ flips on every pulse. The twos bit flips only when the unit bit falls from 1 to 0. In general, when the count increments, bit $k$ changes exactly when every lower bit was 1: that is what a carry is.' },
  { kind: 'derivation', title: 'The T law of the binary counter', statement: 'Adding 1 to a binary number flips bit $k$ exactly when all lower bits are 1 — the carry climbs through them and knocks bit $k$ over. The toggle input of bit $k$ must therefore fire on precisely that condition.', steps: [
    { label: 'Carry arrival', formula: 'A_k \\text{ changes} \\iff A_{k-1}A_{k-2}\\cdots A_0 = 1', explanation: 'incrementing turns a tail of 1s into 0s and hands one carry to the bit above the tail: bit $k$ changes iff every bit below it was 1 together.' },
    { label: 'Toggle demand', formula: 'T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0', explanation: 'the T flip-flop toggles iff $T = 1$, so the toggle input must equal the carry condition — the product of ALL lower bits.' },
    { label: 'Engine census', formula: 'T_{A_0}=1,\\; T_{A_1}=A_0,\\; T_{A_2}=A_1A_0,\\; T_{A_3}=A_2A_1A_0', explanation: 'verified mechanically on all 16 of the 16 transitions of the 4-bit cycle: every state, every successor, zero exceptions.' },
  ], result: '$T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0$ — bit $k$ of a binary counter toggles iff all lower bits are 1.' },
  { kind: 'formula', name: 'The T law of a binary counter', latex: 'T_{A_k} = A_{k-1} A_{k-2} \\cdots A_1 A_0', note: 'The canonical 4-bit set: $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$ — engine-verified on 16/16 transitions.' },
  { kind: 'para', text: 'The census of the canon is the carry chain made visible. $T_{A_0}$ is the constant 1 — tie the input to logic-1 and the unit bit dances on every pulse. $T_{A_1} = A_0$ is a single wire. $T_{A_2} = A_1A_0$ costs one 2-input AND, $T_{A_3} = A_2A_1A_0$ one 3-input AND: six literals in all ($0+1+2+3$), two gates. Each AND watches everything below its own bit and reports when a carry has climbed that far — hardware counting is schoolchild column addition, one gate per column playing carry-the-one. The widest product, $T_{A_3}$, fires exactly twice per lap: at $0111 \\to 1000$ and at $1111 \\to 0000$, the two moments when all three lower bits stand at 1.' },
  { kind: 'para', text: 'Why T specifically? Its excitation law matches the two things a bit ever does while counting — hold, or flip. Compare the alternatives. A D flip-flop would make us write the whole next-state bit ($D = Q(t+1)$): legal, but with no freedom at all. An SR flip-flop drags its illegal pair along for the ride. The JK is the T’s rich sibling: tie $J = K$ and, by 6.1’s conversion census, the pair obeys the T law exactly — so a JK-only parts bin builds the same counter with $J = K = T$. For counting, then, T (or JK tied) is the natural citizen: the specification it answers is minimal, and the excitation table it produces is don’t-care-rich precisely where counting doesn’t care. Chapter 7’s ripple and synchronous counters will wear this same law in timing-diagram costume, and the program counter of Computer Organization and Architecture is this circuit with wider ANDs.' },
  { kind: 'callout', tone: 'exam', title: 'A repeat examination move', text: '“Design a 4-bit binary counter using T (or JK with $J=K$) flip-flops” is a classic ask, and the expected answer is the four equations $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. But the marks live in the derivation — excitation table or the carry argument, maps, then equations — so learn the carry reasoning rather than the equations: the reasoning generalizes to any width, and examiners love to ask for bit 5, where memorization runs out.' },
  { kind: 'heading', text: 'The flagship: walking the reflected-Gray cycle' },
  { kind: 'para', text: 'Now our own machine, taken honestly down all eight steps. The word specification: *build a counter that walks the 3-bit reflected Gray code as a closed cycle — $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$, six states, and then the walk repeats forever.* Gray codes change exactly one bit per step, and this cycle honours the contract at every edge: $000 \\to 001$ moves $Q_0$, $001 \\to 011$ moves $Q_1$, $011 \\to 111$ moves $Q_2$, $111 \\to 110$ moves $Q_0$ again, $110 \\to 100$ moves $Q_1$, and $100 \\to 000$ closes the ring by moving $Q_2$. Systems that must be read while they move — shaft encoders are the classic — want exactly this one-flip-at-a-time behaviour, because a code that changes several bits at once invites the reader to catch the intermediate garbage between the old code and the new.' },
  { kind: 'figure', caption: 'The reflected-Gray count cycle: six states on a ring, one count pulse per solid edge, each edge flipping exactly one bit. Outside the ring sit the two codes the cycle never visits — 010 and 101 — and the dashed edges record where the finished design sends them: back onto the ring in one pulse, $010 \\to 001$ and $101 \\to 111$. That is the step-8 audit, confirmed in advance and derived in the next section.', svg: dld64GrayCycleSvg() },
  { kind: 'para', text: 'Steps 1 through 4 fall out in four sentences. The state diagram is the ring itself — no edge labels, because the only input is the count pulse and the states are the outputs. The state table is the sequence read downward, and nothing in it can be reduced: a counter’s states are its own output alphabet, so all six are observable, and the six successors are six different states — no two rows offer 6.3’s identical-behaviour merger. The assignment is dictated by the specification: the states are named by their Gray codes from the start. And six states need $m = \\lceil \\log_2 6 \\rceil = 3$ flip-flops, since $2^2 = 4 < 6 \\le 8 = 2^3$. We choose JK — of the four types, its excitation law is the one that pays don’t-cares.' },
  { kind: 'para', text: 'Three flip-flops own eight codes; the cycle uses six. Exactly two codes — 010 and 101 — are never visited, and they now cast the shadow that step 8 must honour. Declared as don’t-cares, they will be spent on the maps in whichever way the groupings like best, and every way of spending them is a next-state assignment made in the dark. We will turn the lights on after the synthesis; first, the table.' },
  { kind: 'callout', tone: 'theorem', title: 'The JK excitation law', text: 'Read the JK characteristic table right-to-left and it becomes the designer’s lookup: a hold $0 \\to 0$ needs $J = 0$, $K = X$; a set $0 \\to 1$ needs $J = 1$, $K = X$; a reset $1 \\to 0$ needs $J = X$, $K = 1$; a hold $1 \\to 1$ needs $J = X$, $K = 0$. Six of the twelve slots are free — every transition leaves exactly one input unconstrained. That X-discount is the JK’s gift to synthesis, and the reason it won step 4.' },
  { kind: 'table', caption: 'The JK excitation law: the characteristic table of lesson 6.1, read right-to-left.', head: ['$Q(t)$', '$Q(t+1)$', '$J$', '$K$'], rows: [
    ['0', '0', '0', 'X'],
    ['0', '1', '1', 'X'],
    ['1', '0', 'X', '1'],
    ['1', '1', 'X', '0'],
  ] },
  { kind: 'para', text: 'Step 5 is the honest work: read every transition bit by bit and demand the inputs that force it. Take the first row slowly. Present state $000$ must become $001$. Bit 2 holds, $0 \\to 0$: $J_2 = 0$, $K_2 = X$ — a hold never listens to the clear input. Bit 1 holds, $0 \\to 0$: $J_1 = 0$, $K_1 = X$. Bit 0 must set, $0 \\to 1$: $J_0 = 1$, $K_0 = X$. One row down, three X’s earned. Now the row where a bit falls: $111$ must become $110$. Bit 2 holds, $1 \\to 1$: $J_2 = X$, $K_2 = 0$. Bit 1 holds, $1 \\to 1$: $J_1 = X$, $K_1 = 0$. Bit 0 must reset, $1 \\to 0$: $J_0 = X$, $K_0 = 1$. Six states at three bits each — eighteen (state, bit) pairs, each pair yielding exactly one forced input and one free X — and the cycle rows are complete. The two unused codes join as pure don’t-care rows: present state 010 or 101, next state free, all six inputs X.' },
  { kind: 'figure', caption: 'The complete excitation table: six count rows plus the two tinted don’t-care rows (the unused codes 010 and 101). Every cycle row carries exactly three forced entries and three X’s — the JK law pays one X per bit — and the tinted rows are pure X: eighteen forced entries and thirty X’s in the forty-eight cells.', svg: dld64ExcitationSvg() },
  { kind: 'para', text: 'Step 6: six maps, one per input function, over the variables $Q_2Q_1Q_0$ in Gray order — rows $00, 01, 11, 10$; columns $Q_0 = 0$ and $Q_0 = 1$ (minterm shorthand as in 2.3, the reading law of 3.2, the don’t-care discipline of 3.4). Take the census before reading any group: every one of the six maps carries exactly one forced 1, two forced 0s, and five X’s — eighteen forced entries and thirty X’s across the six maps, the table’s census transposed. Each map is therefore a tiny puzzle: cover the single 1 with the largest legal group, spend the X’s that help, touch no forced 0. We read two of them all the way down to their groups.' },
  { kind: 'table', caption: 'The $J_2$ map: one forced 1 (at 011), two forced 0s (at 000, 001), five X’s.', head: ['$J_2$', '$Q_0 = 0$', '$Q_0 = 1$'], rows: [
    ['$Q_2Q_1 = 00$', '0', '0'],
    ['$Q_2Q_1 = 01$', 'X', '1'],
    ['$Q_2Q_1 = 11$', 'X', 'X'],
    ['$Q_2Q_1 = 10$', 'X', 'X'],
  ] },
  { kind: 'derivation', title: 'Reading the J2 map', statement: 'The lone 1 sits at 011 — the transition $011 \\to 111$, the only move in the cycle that demands $J_2 = 1$ (bit 2 must go from 0 to 1). Cover that 1, respect the 0s, spend X’s where they enlarge the group.', steps: [
    { label: 'Lay out the map', explanation: 'columns are $Q_0 = 0, 1$; rows are $Q_2Q_1 = 00, 01, 11, 10$ in Gray order. The forced 1 lives at 011; the forced 0s at 000 and 001; X everywhere else — five cells.' },
    { label: 'Take the pinned group', formula: '\\{011, 111\\} \\Rightarrow Q_1Q_0', explanation: 'the 1 at 011 pairs with the X at 111, the cell beside it in the $Q_0 = 1$ column. Inside the pair $Q_1 = 1$ and $Q_0 = 1$ while $Q_2$ varies, so $Q_2$ drops out of the reading. The X at 111 was earned on the cycle itself: the move $111 \\to 110$ holds bit 2 at 1, and a hold never constrains $J_2$.' },
    { label: 'Check the cover', explanation: 'the forced 0s at 000 and 001 carry $Q_1Q_0 = 00$ and $01$, so the product never fires there; no other 1 exists to cover, and the cover stands.' },
  ], result: '$J_2 = Q_1Q_0$ — two literals, one 2-input AND, exactly the pinned equation.' },
  { kind: 'table', caption: 'The $K_2$ map: one forced 1 (at 100), two forced 0s (at 111, 110), five X’s.', head: ['$K_2$', '$Q_0 = 0$', '$Q_0 = 1$'], rows: [
    ['$Q_2Q_1 = 00$', 'X', 'X'],
    ['$Q_2Q_1 = 01$', 'X', 'X'],
    ['$Q_2Q_1 = 11$', '0', '0'],
    ['$Q_2Q_1 = 10$', '1', 'X'],
  ] },
  { kind: 'derivation', title: 'Reading the K2 map', statement: 'The lone 1 sits at 100 — the transition $100 \\to 000$, the only move that demands $K_2 = 1$ (bit 2 must fall from 1 to 0). The pinned partner is a wrap-around cell.', steps: [
    { label: 'Lay out the map', explanation: 'one forced 1 at 100, forced 0s at 111 and 110, X’s at 000, 001, 011, 010 and 101.' },
    { label: 'Take the wrap-around pair', formula: "\\{000, 100\\} \\Rightarrow Q_1'Q_0'", explanation: "pair the 1 at 100 with the X at 000, vertically: the top and bottom cells of the $Q_0 = 0$ column are adjacent, because the map's row order wraps and the rows $00$ and $10$ differ in $Q_2$ alone. The pair reads $Q_1'Q_0'$ — clear bit 2 exactly when both lower bits are 0. Note where this X comes from: 000 is a cycle state, and its $K_2 = X$ is the excitation law's own gift (the hold $0 \\to 0$ never constrains the clear input) — no unused code is spent here at all." },
    { label: 'Check the cover', explanation: "the forced 0s at 111 and 110 carry $Q_1 = 1$, outside the group — untouched. An honest rival exists: pairing 100 with the X at 101 reads $Q_2Q_1'$, also two literals; the engine pinned the wrap-around pair, and the pin is our reference cover." },
  ], result: "$K_2 = Q_1'Q_0'$ — two literals, one 2-input AND." },
  { kind: 'para', text: 'A word of honesty before the sprint, because these maps are richer than the pinned equations let on. The X’s admit other legal spendings — the four-cell block $\\{010, 011, 110, 111\\}$ would read $J_2 = Q_1$ in a single literal — but every different way of spending an X quietly assigns a different successor to an unused code, and that assignment is exactly what step 8 audits. The engine-pinned groups above are the reference cover: their literal bill and their audit are the pinned ones, and the next section prices the trade honestly. Map reading with don’t-cares is never just algebra — it is a design decision made in the dark, on credit, to be redeemed at the audit.' },
  { kind: 'para', text: "The remaining four maps read the same way — one forced 1 each, the largest pinned group around it. $J_1$'s 1 at 001 sits in the $Q_0 = 1$ column, where 011, 101 and 111 all offer X: the whole column groups into a single product, $J_1 = Q_0$ — one literal, and no gate at all. $K_1$'s 1 at 110 pairs with the X at 010, our first spending of an unused code: $K_1 = Q_1Q_0'$. $J_0$'s 1 at 000 expands over both $Q_2 = 0$ rows, where 001, 010 and 011 donate X: $J_0 = Q_2'$, again one literal. $K_0$'s 1 at 111 takes the X at 110 beside it: $K_0 = Q_2Q_1$. Notice the spending pattern forming: the unused code 010 is spent by $K_1$ and $J_0$, the code 101 by $J_1$." },
  { kind: 'table', caption: 'The remaining four readings, each with its lone 1, its pinned group and its literal cost.', head: ['Input', 'Lone 1 at', 'Pinned group', 'Reads', 'Literals'], rows: [
    ['$J_1$', '001', '$\\{001, 011, 101, 111\\}$', '$Q_0$', '1'],
    ['$K_1$', '110', '$\\{010, 110\\}$', "$Q_1Q_0'$", '2'],
    ['$J_0$', '000', '$\\{000, 001, 010, 011\\}$', "$Q_2'$", '1'],
    ['$K_0$', '111', '$\\{110, 111\\}$', '$Q_2Q_1$', '2'],
  ] },
  { kind: 'para', text: "Assemble the six readings and the machine is designed: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$. The verification is pure 6.2 — analysis run forwards on our own product: push each cycle state through the six equations and check the successor. The engine did exactly that, and this set walks $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$ on all 6 of 6 transitions. Design is analysis run backwards; verification is analysis run forwards again, on the very machine we just built. The loop of the chapter closes here." },
  { kind: 'formula', name: 'The reflected-Gray counter: input functions', latex: "J_2 = Q_1Q_0, \\quad K_2 = Q_1'Q_0', \\quad J_1 = Q_0, \\quad K_1 = Q_1Q_0', \\quad J_0 = Q_2', \\quad K_0 = Q_2Q_1", note: 'Engine-verified on the cycle: 6 of 6 transitions. Literal bill: $2 + 2 + 1 + 2 + 1 + 2 = 10$.' },
  { kind: 'para', text: "Step 7 is the drawing, and the census makes it almost embarrassingly easy: three JK flip-flops $Q_2Q_1Q_0$ on one count rail; four 2-input AND gates, one each for $J_2$, $K_2$, $K_1$ and $K_0$; two direct connections — $J_1$ wired straight to $Q_0$, and $J_0$ wired to $Q_2'$ taken from the flip-flop’s own complement pin. Total literal bill: 10. And every single input is a raw flip-flop output or its complement, so the design needs **zero external inverters** — price it the way 2.4’s gate census and 5.5’s package census taught you: a single quad two-input AND package houses all four gates, and the two wires are free. Ten of the thirty X’s were spent to buy this machine, and the two biggest spendings — the four-cell groups of $J_1$ and $J_0$ — are precisely the one-literal functions." },
  { kind: 'para', text: 'And the two unused codes? The covers spent them — 010 donated its X to the groups of $K_1$ and $J_0$, 101 to the group of $J_1$ — and a spent don’t-care is a next state chosen in the dark. Step 8 turns the lights on, and this design passes: set the machine to 010 and pulse once — the equations answer 001, back on the ring; set it to 101 — they answer 111, also home in one pulse. Those dashed edges in the state diagram were drawn on credit, and the audit redeems them. But redemption is not automatic: the next section meets a cover that resolves the same two don’t-cares into each other, trapping its machine in a closed invalid cycle forever — the failure with a name, lockout — and learns the craft rule that prevents it.' },
  { kind: 'example', title: 'Illustration 1. The reflected-Gray counter in one breath', steps: [
    'Take the specification: walk $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$ and repeat — six states, one pulse per step.',
    'So, the state table is the cycle itself; no reduction applies (all six states are observable, all six successors distinct), the assignment is given, and $m = \\lceil \\log_2 6 \\rceil = 3$ JK flip-flops $Q_2Q_1Q_0$, leaving exactly two unused codes: 010 and 101.',
    'Now, read all eighteen (state, bit) pairs through the JK excitation law: eighteen forced inputs, eighteen X’s on the cycle rows, plus two pure-X rows for the unused codes.',
    'Check each map — one forced 1, two forced 0s, five X’s apiece — and take the pinned groups $\\{011, 111\\}$, $\\{000, 100\\}$, $\\{001, 011, 101, 111\\}$, $\\{010, 110\\}$, $\\{000, 001, 010, 011\\}$, $\\{110, 111\\}$.',
    "Hence $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — 10 literals, four 2-input ANDs, two wires, zero external inverters.",
    'Check, as the engine did: the cycle walks 6 of 6, and both unused codes re-enter the cycle in one pulse — $010 \\to 001$ and $101 \\to 111$.',
  ], answer: 'Six states, three JK flip-flops, ten literals, zero inverters: the reflected-Gray counter, designed, drawn and verified.' },
  { kind: 'para', text: 'The craft cycle has now closed once, end to end: specification → state diagram → state table → codes → flip-flop choice → excitation table → maps → input functions → logic diagram → audit. The next section slows down on the final arrow — the audit — because that is where honest designers earn their keep: the lockout witness, the census of all eight codes, and the belt-and-braces master-reset ritual. After that, the same cycle is designed again in D flip-flops, so we can see, with numbers, what the JK’s don’t-cares were worth all along.' },
]

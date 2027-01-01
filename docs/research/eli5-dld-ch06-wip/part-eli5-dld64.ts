
// ==================== seat 64 — part-dld64-a.ts ====================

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
  { kind: 'para', text: 'Lesson 6.2 ran the arrow forward. Hand it a logic diagram, and it hands back the behaviour — state tables, state diagrams, state equations, input functions. This lesson runs the arrow backwards. We start from a specification: a sentence about what a machine must do. And we must end at a logic diagram — flip-flops, gates, wires. **Design is analysis run backwards**, and not as a slogan but as a working method. Every instrument of 6.2 reappears with its direction reversed. In five-year-old words: analysis watched the toy and wrote down what it does; design reads the notes and rebuilds the toy. The characteristic equation that predicted $Q(t+1)$ from the inputs becomes a demand — *which inputs force this required $Q(t+1)$?* — and a flip-flop’s characteristic table, read right-to-left, becomes the designer’s most-thumbed reference: the **excitation table**.' },
  { kind: 'para', text: 'Chapter 4 built the same reversal for machines without memory. 4.1’s six-step procedure walked a word description into a truth table, onto maps, and out to a gate diagram. Sequential design keeps that skeleton and grafts on two new organs. Memory: the machine now carries its state across pulses, and we must decide how many flip-flops hold it and of what kind. Time: the specification is a sequence of behaviours. The answer to the next pulse depends on what the last one did. Here is the whole craft as one numbered procedure — the sequential twin of 4.1’s discipline. Read it straight through once. Then the rest of this lesson walks it, step by numbered step, on two real machines.' },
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
  { kind: 'callout', tone: 'definition', title: 'Counter', text: 'A sequential circuit that walks a prescribed sequence of states, one state per count pulse (the shared clock pulse), and then repeats the walk forever. In five-year-old words: it is a game of hopscotch — the machine hops from square to square, one hop per clap, and never leaves the path. No input alphabet beyond the pulse and no output equations: the flip-flop outputs are read directly as the count, so the states themselves are the outputs. A cycle of $N$ states is a **mod-$N$ counter**, and it requires $m = \\lceil \\log_2 N \\rceil$ flip-flops.' },
  { kind: 'para', text: 'Why counters make the perfect first design specimen: the specification collapses to its barest form. There are no Mealy input/output fractions on the edges of a counter’s state diagram. Every edge fires on the same event — the count pulse — and the states are read straight off the flip-flop pins. The count sequence alone is a complete specification. Write down the six codes in order, and you have said everything there is to say about the machine. The storage register of 1.6 — a row of bits kept for later — becomes a counter the moment you agree to update the row by a rule instead of loading it. Chapter 7 builds the whole register family out of that bargain (shift registers, ripple and synchronous counters). And Computer Organization and Architecture fetches every instruction with one of them: the program counter.' },
  { kind: 'callout', tone: 'insight', title: 'One table, two directions', text: 'Analysis asks: given the present state and the flip-flop inputs, what is $Q(t+1)$? Design asks: given $Q(t)$ and the required $Q(t+1)$, which inputs will force it? It is the same table read in opposite directions. That single reversal — characteristic table in, excitation table out — is the heart of this lesson; everything before it is specification, everything after it is chapter 3.' },
  { kind: 'terms', items: [
    { term: 'Count sequence', def: 'the ordered, cyclic list of states a counter walks; for a counter, this list alone is a complete specification.' },
    { term: 'Excitation table', def: 'the design-time inversion of the characteristic table: for each present-state-to-next-state move, the flip-flop input values required to force it. The JK law leaves one input free on every row.' },
    { term: 'Mod-N counter', def: 'a counter whose cycle visits exactly $N$ distinct states; it needs $m = \\lceil \\log_2 N \\rceil$ flip-flops and, when $N$ is not a power of two, leaves $2^m - N$ codes unused.' },
    { term: 'Unused state', def: 'a code the state assignment never visits — free to spend as a don’t-care during synthesis, but subject to the step-8 audit afterwards.' },
  ] },
  { kind: 'heading', text: 'The binary counter canon' },
  { kind: 'para', text: 'Before our own flagship, the canon — the machine every counter is measured against. The 4-bit binary counter, state code $A_3A_2A_1A_0$, walks $0000, 0001, 0010, \\ldots, 1111$, then wraps to $0000$: sixteen states, the numbers 0 through 15 in their native order. Which flip-flop belongs here? The T. Its characteristic law $Q(t+1) = T \\oplus Q$ says exactly what counting is — toggle when commanded, hold when not. A binary count is nothing but scheduled toggles. The unit bit $A_0$ flips on every pulse. The twos bit flips only when the unit bit falls from 1 to 0. In general, when the count increments, bit $k$ changes exactly when every lower bit was 1. That is what a carry is.' },
  { kind: 'derivation', title: 'The T law of the binary counter', statement: 'Adding 1 to a binary number flips bit $k$ exactly when all lower bits are 1 — the carry climbs through them and knocks bit $k$ over. The toggle input of bit $k$ must therefore fire on precisely that condition.', steps: [
    { label: 'Carry arrival', formula: 'A_k \\text{ changes} \\iff A_{k-1}A_{k-2}\\cdots A_0 = 1', explanation: 'incrementing turns a tail of 1s into 0s and hands one carry to the bit above the tail: bit $k$ changes iff every bit below it was 1 together.' },
    { label: 'Toggle demand', formula: 'T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0', explanation: 'the T flip-flop toggles iff $T = 1$, so the toggle input must equal the carry condition — the product of ALL lower bits.' },
    { label: 'Engine census', formula: 'T_{A_0}=1,\\; T_{A_1}=A_0,\\; T_{A_2}=A_1A_0,\\; T_{A_3}=A_2A_1A_0', explanation: 'verified mechanically on all 16 of the 16 transitions of the 4-bit cycle: every state, every successor, zero exceptions.' },
  ], result: '$T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0$ — bit $k$ of a binary counter toggles iff all lower bits are 1.' },
  { kind: 'formula', name: 'The T law of a binary counter', latex: 'T_{A_k} = A_{k-1} A_{k-2} \\cdots A_1 A_0', note: 'The canonical 4-bit set: $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$ — engine-verified on 16/16 transitions.' },
  { kind: 'para', text: 'The census of the canon is the carry chain made visible. $T_{A_0}$ is the constant 1 — tie the input to logic-1 and the unit bit dances on every pulse. $T_{A_1} = A_0$ is a single wire. $T_{A_2} = A_1A_0$ costs one 2-input AND, $T_{A_3} = A_2A_1A_0$ one 3-input AND: six literals in all ($0+1+2+3$), two gates. Each AND watches everything below its own bit and reports when a carry has climbed that far. Hardware counting is schoolchild column addition, one gate per column playing carry-the-one. The widest product, $T_{A_3}$, fires exactly twice per lap: at $0111 \\to 1000$ and at $1111 \\to 0000$ — the two moments when all three lower bits stand at 1.' },
  { kind: 'para', text: 'Why T specifically? Its excitation law matches the two things a bit ever does while counting — hold, or flip. Compare the alternatives. A D flip-flop would make us write the whole next-state bit ($D = Q(t+1)$): legal, but with no freedom at all. An SR flip-flop drags its illegal pair along for the ride. The JK is the T’s rich sibling: tie $J = K$ and, by 6.1’s conversion census, the pair obeys the T law exactly — so a JK-only parts bin builds the same counter with $J = K = T$. For counting, then, T (or JK tied) is the natural citizen. The specification it answers is minimal, and the excitation table it produces is don’t-care-rich precisely where counting doesn’t care. Chapter 7’s ripple and synchronous counters will wear this same law in timing-diagram costume. The program counter of Computer Organization and Architecture is this circuit with wider ANDs.' },
  { kind: 'callout', tone: 'exam', title: 'A repeat examination move', text: '“Design a 4-bit binary counter using T (or JK with $J=K$) flip-flops” is a classic ask, and the expected answer is the four equations $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. But the marks live in the derivation — excitation table or the carry argument, maps, then equations — so learn the carry reasoning rather than the equations: the reasoning generalizes to any width, and examiners love to ask for bit 5, where memorization runs out.' },
  { kind: 'heading', text: 'The flagship: walking the reflected-Gray cycle' },
  { kind: 'para', text: 'Now our own machine, taken honestly down all eight steps. The word specification: *build a counter that walks the 3-bit reflected Gray code as a closed cycle — $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$, six states, and then the walk repeats forever.* Gray codes change exactly one bit per step, and this cycle honours the contract at every edge: $000 \\to 001$ moves $Q_0$; $001 \\to 011$ moves $Q_1$; $011 \\to 111$ moves $Q_2$; $111 \\to 110$ moves $Q_0$ again; $110 \\to 100$ moves $Q_1$; and $100 \\to 000$ closes the ring by moving $Q_2$. Systems that must be read while they move — shaft encoders are the classic — want exactly this one-flip-at-a-time behaviour. A code that changes several bits at once invites the reader to catch the intermediate garbage between the old code and the new.' },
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
  { kind: 'para', text: 'Step 5 is the honest work: read every transition bit by bit and demand the inputs that force it. Take the first row slowly. Present state $000$ must become $001$. Bit 2 holds, $0 \\to 0$: $J_2 = 0$, $K_2 = X$ — a hold never listens to the clear input. Bit 1 holds, $0 \\to 0$: $J_1 = 0$, $K_1 = X$. Bit 0 must set, $0 \\to 1$: $J_0 = 1$, $K_0 = X$. One row down, three X’s earned. Now the row where a bit falls: $111$ must become $110$. Bit 2 holds, $1 \\to 1$: $J_2 = X$, $K_2 = 0$. Bit 1 holds, $1 \\to 1$: $J_1 = X$, $K_1 = 0$. Bit 0 must reset, $1 \\to 0$: $J_0 = X$, $K_0 = 1$. Six states at three bits each — eighteen (state, bit) pairs, each pair yielding exactly one forced input and one free X. The cycle rows are complete. The two unused codes join as pure don’t-care rows: present state 010 or 101, next state free, all six inputs X.' },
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
  { kind: 'para', text: 'A word of honesty before the sprint, because these maps are richer than the pinned equations let on. The X’s admit other legal spendings — the four-cell block $\\{010, 011, 110, 111\\}$ would read $J_2 = Q_1$ in a single literal — but every different way of spending an X quietly assigns a different successor to an unused code. And that assignment is exactly what step 8 audits. The engine-pinned groups above are the reference cover: their literal bill and their audit are the pinned ones, and the next section prices the trade honestly. Map reading with don’t-cares is never just algebra. It is a design decision made in the dark, on credit, to be redeemed at the audit.' },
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
  { kind: 'para', text: 'And the two unused codes? The covers spent them — 010 donated its X to the groups of $K_1$ and $J_0$, 101 to the group of $J_1$ — and a spent don’t-care is a next state chosen in the dark. Step 8 turns the lights on, and this design passes. Set the machine to 010 and pulse once: the equations answer 001, back on the ring. Set it to 101: they answer 111, also home in one pulse. Those dashed edges in the state diagram were drawn on credit, and the audit redeems them. But redemption is not automatic. The next section meets a cover that resolves the same two don’t-cares into each other, trapping its machine in a closed invalid cycle forever — the failure with a name, **lockout** — and learns the craft rule that prevents it.' },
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

// ==================== seat 64 — part-dld64-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.4 — part B (sections 4-5): self-correction and lockout; the D-route.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The K-map pair for the flagship's bit-2 inputs, J2 and K2, in the standard
// three-variable frame (columns Q1Q0 in Gray order, rows Q2), with the chosen
// pinned groups banded: J2 over {011, 111} and K2 over {000, 100}.
export function dld64KmapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const sub = (m: string, s: string) => `<tspan font-size="12">${m}</tspan><tspan dy="3" font-size="9">${s}</tspan>`
  const up = (m: string) => `<tspan dy="-3" font-size="12">${m}</tspan>`
  const cols = ['00', '01', '11', '10']
  const mids = [[0, 1, 3, 2], [4, 5, 7, 6]]
  const panel = (ox: number, title: string, cells: string[][], bandCol: number, note1: string, eq: string): string => {
    let p = ''
    p += `<text x="${ox + 96}" y="22" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${title}</text>`
    p += `<text x="${ox + 96}" y="44" text-anchor="middle" ${font} font-size="12" font-style="italic" fill="${muted}" ${halo}>${sub('Q', '1')}${up('Q')}${sub('Q', '0')}</text>`
    for (let k = 0; k < 4; k++) {
      p += `<text x="${f(ox + 48 * k + 24)}" y="60" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>${cols[k]}</text>`
    }
    p += `<text x="${ox - 10}" y="94" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>0</text>`
    p += `<text x="${ox - 10}" y="138" text-anchor="middle" ${font} font-size="12" fill="${ink}" ${halo}>1</text>`
    p += `<text x="${ox - 34}" y="118" text-anchor="middle" ${font} font-size="12" font-style="italic" fill="${muted}" ${halo}>${sub('Q', '2')}</text>`
    p += `<rect x="${f(ox + 48 * bandCol - 2.5)}" y="65.5" width="53" height="93" rx="5" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.8"></rect>`
    p += `<rect x="${ox}" y="68" width="192" height="88" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
    for (let k = 1; k < 4; k++) {
      p += `<line x1="${ox + 48 * k}" y1="68" x2="${ox + 48 * k}" y2="156" stroke="${grid}" stroke-width="0.9"></line>`
    }
    p += `<line x1="${ox}" y1="112" x2="${ox + 192}" y2="112" stroke="${grid}" stroke-width="0.9"></line>`
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const left = ox + 48 * c
        const top = 68 + 44 * r
        const v = cells[r][c]
        p += `<text x="${f(left + 5)}" y="${top + 11}" ${font} font-size="8" fill="${muted}">m${mids[r][c]}</text>`
        const fill = v === 'X' ? accent2 : ink
        const weight = v === '1' ? '700' : v === 'X' ? '600' : '400'
        p += `<text x="${f(left + 24)}" y="${top + 27}" text-anchor="middle" ${font} font-size="13.5" font-weight="${weight}" fill="${fill}" ${halo}>${v}</text>`
      }
    }
    p += `<text x="${ox + 96}" y="178" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>${note1}</text>`
    p += `<text x="${ox + 96}" y="198" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${accent}" ${halo}>${eq}</text>`
    return p
  }
  const titleJ = `The ${sub('J', '2')}${up(' map')}`
  const titleK = `The ${sub('K', '2')}${up(' map')}`
  const eqJ = `${sub('J', '2')}${up(' = ')}${sub('Q', '1')}${up('Q')}${sub('Q', '0')}${up(' — two literals')}`
  const eqK = `${sub('K', '2')}${up(' = ')}${sub('Q', '1')}${up('′')}${sub('Q', '0')}${up('′ — two literals')}`
  const j2Cells = [['0', '0', '1', 'X'], ['X', 'X', 'X', 'X']]
  const k2Cells = [['X', 'X', 'X', 'X'], ['1', 'X', '0', '0']]
  let s = ''
  s += `<svg viewBox="0 0 660 240" role="img" aria-label="Two three-variable Karnaugh maps for the reflected-Gray counter's bit-2 inputs, columns Q1Q0 in Gray order 00, 01, 11, 10 and rows Q2: the J2 map with one forced 1 at 011, forced 0s at 000 and 001, five don't-care X's, and the chosen group cells 011 and 111 banded, reading J2 = Q1Q0; the K2 map with one forced 1 at 100, forced 0s at 110 and 111, five don't-cares, and the chosen group cells 000 and 100 banded, reading K2 = Q1'Q0'.">`
  s += panel(116, titleJ, j2Cells, 2, 'chosen group {011, 111} — a full column', eqJ)
  s += panel(366, titleK, k2Cells, 0, 'chosen group {000, 100} — a full column', eqK)
  s += `<text x="330" y="226" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>1 = forced by the count · 0 = forbidden · X = spendable don’t-care · banded column = the chosen group</text>`
  s += `</svg>`
  return s
}

// The lockout panel: the closed invalid 2-cycle 010 -> 101 -> 010 that a bad
// don't-care resolution would trap, contrasted with the chosen cover's open
// one-pulse corrections 010 -> 001 and 101 -> 111 into the main cycle.
export function dld64LockoutSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const warn = '#d97706'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const state = (x: number, y: number, r: number, code: string, color: string) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity="0.10" stroke="${color}" stroke-width="1.8"></circle>` +
    `<text x="${x}" y="${f(y + 4.5)}" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${code}</text>`
  const arrow = (ax: number, ay: number, bx: number, by: number, color: string) => {
    const dx = bx - ax
    const dy = by - ay
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const basex = bx - ux * 10
    const basey = by - uy * 10
    const px = -uy
    const py = ux
    return (
      `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(basex)}" y2="${f(basey)}" stroke="${color}" stroke-width="1.8"></line>` +
      `<polygon points="${f(bx)},${f(by)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  const curved = (sx: number, sy: number, cx: number, cy: number, ex: number, ey: number, color: string) => {
    const tx = ex - cx
    const ty = ey - cy
    const len = Math.hypot(tx, ty)
    const ux = tx / len
    const uy = ty / len
    const basex = ex - ux * 10
    const basey = ey - uy * 10
    const px = -uy
    const py = ux
    return (
      `<path d="M ${f(sx)} ${f(sy)} Q ${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" fill="none" stroke="${color}" stroke-width="1.8"></path>` +
      `<polygon points="${f(ex)},${f(ey)} ${f(basex + px * 4.5)},${f(basey + py * 4.5)} ${f(basex - px * 4.5)},${f(basey - py * 4.5)}" fill="${color}"></polygon>`
    )
  }
  let s = ''
  s += `<svg viewBox="0 0 680 328" role="img" aria-label="Lockout contrast: on the left, a bad don't-care resolution where the unused codes 010 and 101 swap into each other on every count pulse, a closed invalid two-cycle the machine can never leave; on the right, the chosen cover sends 010 to 001 and 101 to 111, both cycle states, in one pulse each, and the count sequence resumes.">`
  // left panel: the closed invalid 2-cycle
  s += `<text x="175" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${danger}" ${halo}>A bad resolution — lockout</text>`
  s += `<text x="175" y="52" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>every count pulse swaps the pair</text>`
  s += curved(199, 124, 240, 164, 199, 204, danger)
  s += curved(151, 204, 110, 164, 151, 124, danger)
  s += state(175, 100, 34, '010', danger)
  s += state(175, 228, 34, '101', danger)
  s += `<text x="175" y="168" text-anchor="middle" ${font} font-size="13" font-style="italic" font-weight="600" fill="${danger}" ${halo}>forever</text>`
  s += `<text x="175" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>the two don’t-cares, resolved into each other:</text>`
  s += `<text x="175" y="308" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>a closed invalid 2-cycle — the count never resumes</text>`
  // divider
  s += `<line x1="340" y1="40" x2="340" y2="300" stroke="${muted}" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"></line>`
  // right panel: the chosen cover's open corrections
  s += `<text x="505" y="24" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${success}" ${halo}>The chosen cover — self-correction</text>`
  s += state(410, 96, 30, '010', warn)
  s += state(545, 96, 30, '001', accent)
  s += arrow(444, 96, 513, 96, success)
  s += `<text x="478" y="80" text-anchor="middle" ${font} font-size="11" fill="${success}" ${halo}>one pulse</text>`
  s += `<text x="410" y="142" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  s += `<text x="583" y="100" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>→ 011 → …</text>`
  s += state(410, 224, 30, '101', warn)
  s += state(545, 224, 30, '111', accent)
  s += arrow(444, 224, 513, 224, success)
  s += `<text x="478" y="208" text-anchor="middle" ${font} font-size="11" fill="${success}" ${halo}>one pulse</text>`
  s += `<text x="410" y="270" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>unused</text>`
  s += `<text x="583" y="228" text-anchor="start" ${font} font-size="10.5" fill="${muted}" ${halo}>→ 110 → …</text>`
  s += `<text x="505" y="292" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>both unused codes reach a cycle state in one pulse</text>`
  s += `<text x="505" y="308" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>001 then walks to 011, 111 to 110 — the count resumes</text>`
  s += `</svg>`
  return s
}

export const blocks64b: Block[] = [
  { kind: 'heading', text: 'The audit: self-correction and lockout' },
  { kind: 'para', text: 'Step 8 of the procedure is the one the shortcuts quietly drop, and the one this section exists to defend. Three flip-flops own eight codes, the cycle uses six, and the remaining two — 010 and 101 — were spent on the maps as don’t-cares. A spent don’t-care is a next state assigned in the dark: the synthesis never asked where 010 should go, it only asked which grouping was cheapest, and the grouping silently decided. Part A drew the two dashed correction edges of the state diagram on credit; the audit is the redemption, and its method is nothing new — it is 6.2’s analysis procedure run forwards on our own finished product. Evaluate the six input functions at a stray code, read each flip-flop’s move off the excitation law, and see where the machine actually steps. We will walk both strays by hand, take the full eight-code census, meet the cover that locks out, and adopt the two habits that make that failure impossible in practice.' },
  { kind: 'para', text: 'A spending census first, because not every map dipped into the unused codes. The two maps that command bit 2 spent none: the chosen group of $J_2$ is the pair $\\{011, 111\\}$ and the chosen group of $K_2$ the pair $\\{000, 100\\}$ — cycle states only, their X’s donated by the excitation law itself, since a hold never constrains one of a flip-flop’s two inputs. The unused codes were spent lower down: 010 donated its X to the groups of $K_1$ and $J_0$, and 101 to the group of $J_1$. The two bit-2 maps are laid out below in the standard three-variable frame — columns $Q_1Q_0$ in Gray order $00, 01, 11, 10$, rows $Q_2$ — with the chosen groups banded; they are the cleanest of the six maps, and the audit’s drama lives elsewhere.' },
  { kind: 'figure', caption: "The two bit-2 maps of the flagship in the standard three-variable frame: columns $Q_1Q_0$ in Gray order, rows $Q_2$. Each map carries one forced 1, two forced 0s and five X’s; the banded columns are the chosen groups — $\\{011, 111\\}$ reading $J_2 = Q_1Q_0$, and $\\{000, 100\\}$ reading $K_2 = Q_1'Q_0'$. Neither group spends an unused code: 111 and 000 are cycle states whose X’s were the excitation law’s own gift.", svg: dld64KmapsSvg() },
  { kind: 'example', title: 'Illustration 2. The unused-state audit: both codes walked', steps: [
    "Take the first unused code, $010$ — that is $Q_2 = 0$, $Q_1 = 1$, $Q_0 = 0$ — and ask the six pinned equations what they command there.",
    "So, bit 2 first: $J_2 = Q_1Q_0 = 1 \\cdot 0 = 0$ and $K_2 = Q_1'Q_0' = 0 \\cdot 1 = 0$ — a hold, $0 \\to 0$. Bit 2 stays low.",
    "Now, bit 1: $J_1 = Q_0 = 0$ and $K_1 = Q_1Q_0' = 1 \\cdot 1 = 1$ — a reset, $1 \\to 0$. And bit 0: $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0 \\cdot 1 = 0$ — a set, $0 \\to 1$.",
    "Hence $010 \\to 001$: the stray code steps onto the ring — landing, as it happens, on the cycle’s own first state — in one pulse.",
    "Take the second stray, $101$ ($Q_2 = 1$, $Q_1 = 0$, $Q_0 = 1$): $J_2 = Q_1Q_0 = 0 \\cdot 1 = 0$ and $K_2 = Q_1'Q_0' = 1 \\cdot 0 = 0$ — bit 2 holds at 1; $J_1 = Q_0 = 1$ and $K_1 = Q_1Q_0' = 0 \\cdot 0 = 0$ — a set, $0 \\to 1$; $J_0 = Q_2' = 0$ and $K_0 = Q_2Q_1 = 1 \\cdot 0 = 0$ — a hold at 1.",
    "Hence $101 \\to 111$: the second stray also reaches the ring in one pulse, stepping straight onto the cycle’s fourth state. Both dashed edges of the state diagram are now computed facts, not promises — the audit of the chosen cover passes.",
  ], answer: 'Under the chosen cover, 010 steps to 001 and 101 steps to 111 — one pulse each, and the count resumes from a cycle state.' },
  { kind: 'para', text: 'Both walks land home, and notice how cheap the ticket was: no gate changes, no extra input, no redesign — the same ten literals that walk the cycle also absorb the strays. That is what makes the census worth taking to all eight codes: behaviour off the cycle costs nothing to compute and everything to skip. Compile the successor of every code under the chosen equations and the state diagram closes its books. The six cycle states step along the ring by construction — the engine verified all 6 of 6 transitions — and the two strays step onto it, so every code the machine can ever hold, all eight of them, is inside the count sequence within one pulse.' },
  { kind: 'table', caption: "The successor census of the chosen cover: all eight codes, one pulse each — the engine’s lockout census, code by code.", head: ['Present code', 'Next code', 'Verdict'], rows: [
    ['000', '001', 'on the cycle'],
    ['001', '011', 'on the cycle'],
    ['011', '111', 'on the cycle'],
    ['111', '110', 'on the cycle'],
    ['110', '100', 'on the cycle'],
    ['100', '000', 'on the cycle'],
    ['010', '001', 'onto the cycle in one pulse'],
    ['101', '111', 'onto the cycle in one pulse'],
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The lockout census', text: "All eight codes step into the six-state cycle within one pulse, and no closed loop exists outside the count sequence — the state diagram’s only cycle is the count itself. A machine with this property is **self-starting**: any code it can power up in begins counting within a pulse. It is simultaneously **self-correcting**: a noise hit that knocks it into any code whatever is healed by the very next pulse. The engine verified this census mechanically, code by code; the minutes the audit costs are the difference between a counter and a counter that recovers." },
  { kind: 'para', text: "Redemption, however, was never guaranteed, and the cheapest way to feel the danger is to build the trap honestly. The flagship’s maps offer a greedier reading than the one we pinned: enlarge every group to a half-map. Take $J_2 = Q_1$ over the four cells $\\{010, 011, 110, 111\\}$, $K_2 = Q_1'$ over $\\{000, 001, 100, 101\\}$, $K_1 = Q_0'$, $K_0 = Q_2$, and leave $J_1 = Q_0$ and $J_0 = Q_2'$ exactly as they were. Check the legality before flinching, because it passes: this twin cover respects every forced entry of the excitation table, walks the count sequence on all 6 of 6 transitions, and costs six literals — four fewer than ours. On the bench it is the better machine." },
  { kind: 'para', text: "Now audit the twin. At 010 it commands bit 2 to set ($J_2 = Q_1 = 1$), bit 1 to reset ($K_1 = Q_0' = 1$) and bit 0 to set ($J_0 = Q_2' = 1$): the code steps to 101. At 101 the commands turn over — bit 2 resets ($K_2 = Q_1' = 1$), bit 1 sets ($J_1 = Q_0 = 1$), bit 0 resets ($K_0 = Q_2 = 1$): the code steps back to 010. Each unused code resolves into the other — 010 → 101 → 010 → … — a closed invalid 2-cycle. Power the twin up in either stray code, or knock it into one with a glitch, and it will swap between the two dead codes on every pulse for as long as the clock runs; not one pulse in the machine’s remaining life reaches the count sequence. The failure is total, permanent and — this is the bitter part — invisible to every functional bench test, because the bench only ever visits the six states the specification names." },
  { kind: 'figure', caption: 'Left: the twin cover’s resolution — each unused code steps into the other, every count pulse swaps the pair, and the closed invalid 2-cycle has no edge leading out. Right: the chosen cover’s resolution — 010 steps to 001 and 101 to 111, both cycle states, in one pulse apiece; the count resumes, with 001 walking on to 011 and 111 on to 110.', svg: dld64LockoutSvg() },
  { kind: 'callout', tone: 'warn', title: 'The step designers skip', text: "A locked-out counter passes every functional test you can think to run, because the tests clock the machine through its count sequence — the six states the specification mentions. The two codes that kill it are exactly the two the specification never mentions. When a circuit works on the bench and dies in the field, an unaudited don’t-care is the post-mortem’s first suspect. The audit costs minutes; skipping it costs the machine." },
  { kind: 'terms', items: [
    { term: 'Lockout', def: 'the failure in which one or more unused codes form a closed cycle among themselves — reachable at power-up or after a disturbance, yet with no path to any valid state. The counter counts nothing, forever, while passing every test that only clocks the count sequence.' },
    { term: 'Self-starting', def: 'the property that every code the machine can hold at power-up reaches the count sequence — for the chosen cover, within one pulse.' },
    { term: 'Self-correcting', def: 'the property that any departure from the count sequence is healed by the next pulses — for the chosen cover, one pulse suffices from any of the eight codes.' },
    { term: 'Master reset', def: 'the ritual of asserting the asynchronous clear (or preset) before clocked operation, forcing a chosen starting state regardless of what the flip-flops happen to hold — belt-and-braces on top of self-correction.' },
  ] },
  { kind: 'para', text: "If an audit ever does find a lockout, the cure is to decline the gift — don’t-cares are a budget, not an obligation. Return to the excitation table and re-specify the offending rows. Write a valid cycle state into the next-state column of every unused code that would otherwise circulate among invalid states. The X’s in that row’s input cells turn into forced 0s and 1s, read off the excitation law from the transition you just demanded. The maps lose their freedom exactly there. The re-minimized cover may grow a literal or two dearer, and it can no longer lock out. Our flagship needed no repair — the pinned cover audits clean on the first pass — but the craft move belongs in the repertoire: specify a valid next state. Don’t hope for one." },
  { kind: 'algorithm', title: 'The unused-state audit, in full', lines: [
    { code: 'for each unused code u — every code the assignment never visits', note: 'the flagship: exactly 010 and 101' },
    { code: 'evaluate every flip-flop input function at u' },
    { code: "read each flip-flop’s move off the excitation law; assemble successor(u)" },
    { code: 'if successor(u) is again an unused code, follow the chain onward' },
    { code: 'a chain that closes among unused codes is a lockout' },
    { code: "cure it: demand a cycle successor for the offending codes, retire their X’s, re-minimize, re-audit" },
    { code: 'pass when every code reaches the count sequence' },
  ], note: 'The flagship’s verdict: 010 → 001 and 101 → 111, one pulse each; all eight codes pass, so no closed invalid loop exists.' },
  { kind: 'para', text: 'Belt-and-braces, finally: the master-reset ritual. Self-correction is a property of the cover. The ritual is a property of discipline, and 6.1 already stocked the parts — the asynchronous direct inputs that override the clocked world entirely. The engine’s census showed clear = 0 forcing $Q = 0$ on all eight (J, K, CP) combinations. Wire the three clear pins to one RESET line, pulse it low before clocked operation begins, and the machine stands at 000 — a cycle state, and the natural origin of the count. The ritual buys what self-correction cannot: a defined state at time zero, before the first pulse falls, so no consumer ever reads a stray code even once. And a clean, operator-commanded restart after maintenance or a fault. Notice the honest division of labour. The reset chooses where the machine starts; the cover chooses where it goes from wherever it finds itself. The locked-out twin has no second chance between resets. The audited cover never needed one.' },
  { kind: 'heading', text: 'The D-route: designing from state equations' },
  { kind: 'para', text: "Step 4 of the procedure called the flip-flop type a genuine design freedom, and the flagship has exercised it once — JK, chosen because its excitation law is the one that pays don’t-cares. Now exercise it the other way, on the very same cycle, because the comparison prices the freedom honestly. Of the four characteristic laws from 6.1, the D flip-flop’s is the bluntest: $Q(t+1) = D$, with no dependence on the present state at all. Read backwards — the designer’s direction — it says $D_i = Q_i(t+1)$: the input you must drive is the next state itself, written out in full. The excitation table therefore degenerates into a copy. Its D columns are the next-state columns, verbatim. The design collapses to two moves: write each next-state bit as a function of the present code, then minimize. 6.1’s conversion census whispered as much all along: $D = JQ' + K'Q$ is the JK’s own next state expressed in its inputs — the D-route simply asks for the next state directly and skips the middleman." },
  { kind: 'formula', name: 'The D excitation law, design form', latex: 'D_i = Q_i(t+1)', note: "The excitation table of a D design is the state table’s next-state columns copied verbatim — no lookup, and no X’s on any cycle row." },
  { kind: 'para', text: 'The state equations read straight off the cycle. $Q_2$ must stand at 1 after 011, after 111 and after 110 — the three states whose successors carry bit 2 high; $Q_1$ after 001, 011 and 111; $Q_0$ after 000, 001 and 011. In 2.3’s minterm shorthand: $Q_2(t+1) = \\Sigma m(3, 6, 7) + d(2, 5)$, $Q_1(t+1) = \\Sigma m(1, 3, 7) + d(2, 5)$, $Q_0(t+1) = \\Sigma m(0, 1, 3) + d(2, 5)$ — the d-list being the two unused codes, the same don’t-cares as before. And here the audit’s lesson is spent in advance: we already know which machine we want, the one whose successor census just passed all eight codes. So the X’s are resolved deliberately — 010 to 001 and 101 to 111, exactly as the JK cover resolves them — and the D machine will realize the same successor as the JK machine on every code. The price comparison at the end will therefore be honest: same behaviour, two pricings, the discipline 6.3 taught on state assignments.' },
  { kind: 'derivation', title: 'Reading the D2 map', statement: 'Cover the three cycle 1s of $Q_2(t+1)$ — at 011, 111 and 110 — without touching the forced 0s at 000, 001 and 100, resolving the two X’s exactly as the audit decided: 010 keeps bit 2 low on its way to 001, and 101 raises it on its way to 111.', steps: [
    { label: 'Lay out the map', explanation: 'columns $Q_1Q_0 = 00, 01, 11, 10$; rows $Q_2 = 0, 1$. With the resolutions in, every cell is fixed: 1s at 011, 101, 110 and 111; 0s at 000, 001, 010 and 100.' },
    { label: 'Pair the 1s through 111', formula: '\\{011,111\\},\\; \\{110,111\\},\\; \\{101,111\\}', explanation: 'cell 111 is adjacent to each of the other three 1s, and none of them has any other legal partner: 011 borders the 0s at 001 and 010; 110 borders 010 and 100; 101 borders 001 and 100. The three pairs are forced, not chosen.' },
    { label: 'Read the pairs', formula: 'Q_1Q_0,\\; Q_2Q_1,\\; Q_2Q_0', explanation: 'in $\\{011, 111\\}$, $Q_1 = Q_0 = 1$ while $Q_2$ varies, so $Q_2$ drops out of the reading; likewise $\\{110, 111\\}$ reads $Q_2Q_1$ and $\\{101, 111\\}$ reads $Q_2Q_0$.' },
    { label: 'Check the 0s', explanation: 'at 000, 001 and 100 at most one of the three bits stands at 1, so no product fires — the forced 0s are untouched, and the cover stands.' },
  ], result: "$D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$ — the majority function: bit 2’s next value is 1 exactly when at least two of the three present bits are 1." },
  { kind: 'para', text: 'The middle map is the free gift of the design. With the resolutions in place, the 1s of $Q_1(t+1)$ sit exactly at 001, 011, 101 and 111 — the entire $Q_0 = 1$ column — and the 0s exactly at 000, 010, 100 and 110, the $Q_0 = 0$ column. The map is the function: $D_1 = Q_0$, one literal, no gate, nothing left to minimize. And read what it says: bit 1’s next value is bit 0’s present value — the register slides its low bit upward one place per pulse. That single equation is a shift, and a shift is the seed of chapter 7’s entire register family; hold the thought for the doorstep below.' },
  { kind: 'para', text: "The twist bit is the crowded corner. With the resolutions in, five of the eight cells carry a 1 — 000, 001, 010, 011 and 101, three forced by the cycle and two by the resolution — and the engine-pinned cover reads the map in three pairs, each leaning on a complemented literal: $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$. Verify rather than trust: at 000 the third product fires ($Q_2'Q_0'$), at 001 the first ($Q_1'Q_0$), at 011 the second ($Q_2'Q_1$), at 010 the second and third together, at 101 the first; at 100, 110 and 111 nothing fires, exactly the three states whose successors carry bit 0 low. The cover fits the cycle cell for cell — and note how 010’s X is spent twice, once in each of two pairs: an X may join as many groups as it likes." },
  { kind: 'formula', name: 'The reflected-Gray counter, D-route', latex: "D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0, \\quad D_1 = Q_0, \\quad D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'", note: "Engine-verified: the cycle walks 6 of 6, both unused codes re-enter in one pulse — 010 → 001 and 101 → 111, the same successors as the JK flagship. Literal bill: $6 + 1 + 6 = 13$." },
  { kind: 'derivation', title: 'The D-route audit at 101', statement: 'Push the worse of the two stray codes through the trio and see where it lands — the D-route owes the same audit as the JK route, and pays it in one derivation.', steps: [
    { label: 'Bit 2 holds', formula: "D_2 = 1\\cdot0 + 1\\cdot1 + 0\\cdot1 = 1", explanation: 'only the middle product fires at 101: $Q_2Q_0 = 1$ because the top and low bits stand at 1. The successor keeps bit 2 high, exactly as the audited JK machine demanded.' },
    { label: 'The low bits', formula: "D_1 = Q_0 = 1, \\quad D_0 = Q_1'Q_0 = 1", explanation: 'bit 1 copies bit 0 — the shift — and the first product of $D_0$ fires because $Q_1 = 0$ with $Q_0 = 1$.' },
    { label: 'Assemble the successor', formula: '(Q_2Q_1Q_0)(t+1) = 111', explanation: 'all three bits stand at 1: 101 steps to 111, a cycle state, in one pulse. The twin walk at 010 gives $D_2 = 0$, $D_1 = 0$, $D_0 = 1$ — the code 001, also home in one pulse.' },
  ], result: 'The D-route audit passes: 010 → 001 and 101 → 111 — the same one-pulse corrections as the JK flagship, because it is the same machine.' },
  { kind: 'para', text: "Now the bill, and the honest comparison. The D-route’s cover costs thirteen literals — $6 + 1 + 6$ across its three functions — against the JK’s ten: a three-literal premium for the same cycle, the same corrections, the same successor on all eight codes. The census explains the premium at its source, and the source is the excitation law. The JK’s law leaves one input free on every move: across the flagship’s eighteen cycle (state, bit) pairs — 6 states × 3 bits — it paid eighteen X’s, and the two pure-X unused rows added twelve more: thirty X’s over six maps, five to a map. The D’s law pays nothing on a cycle row — $D$ is the next state, no discount — so its three maps share only the unused rows’ six X’s: two to a map. Starved maps grow small groups, and small groups grow long sums. That is where the three literals went. The JK’s don’t-care-rich excitation table earned them." },
  { kind: 'table', caption: "The honest comparison: one machine — the same cycle, the same one-pulse corrections, the same successor on all eight codes — priced in two flip-flop technologies.", head: ['Census', 'The JK route', 'The D route'], rows: [
    ['Input functions', 'six — a $J$ and a $K$ per bit', 'three — one $D$ per bit'],
    ['Pinned cover', '10 literals', '13 literals ($6 + 1 + 6$)'],
    ['Gates beyond the flip-flops', 'four 2-input ANDs, two wires', 'six 2-input ANDs, two 3-input ORs, one wire'],
    ["X’s per map, of eight cells", 'five', 'two'],
    ['The count sequence', '6 of 6 transitions', '6 of 6 transitions'],
    ['Unused codes 010 and 101', '001 and 111 — one pulse each', '001 and 111 — one pulse each'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'The same machine in two pricings', text: "The D trio and the JK cover realize the identical successor on all eight codes — which is why their audits agree edge for edge. The three-literal difference is a fact about excitation tables, not about behaviour: the JK’s law subsidizes its designer with thirty X’s, the D’s law with six. When the inputs are free, JK wins; when they are pinned, nothing wins. 6.3 found the same moral on state assignments — one machine, three codings, literal bills of 15, 10 and 13 — the freedom moves, the pricing discipline stays." },
  { kind: 'para', text: "When is the D-route preferred anyway? Three honest cases. First, when the specification arrives as state equations — implement these next-state functions, the ask says — the excitation table is busywork: $D_i$ is $Q_i(t+1)$ verbatim, and the design is a minimization exercise, exactly the shape of the work above. Second, when the machine is shift-register-like: our own $D_1 = Q_0$ is a shift, one bit sliding into the next each pulse. Machines dominated by copies and twists of their own bits are D machines by nature — chapter 7’s register family, shift registers first among them, is designed almost entirely this way, and the memory unit beyond it speaks D as its native dialect. Third, pragmatically: the flip-flop menu of a real cell library is mostly D parts, so in silicon the excitation-table route is a luxury of a full parts bin. The craft judgement underneath all three: count the don’t-cares before choosing the flip-flop. A rich excitation table pays for itself in literals; a poor one makes the choice for you." },
  { kind: 'callout', tone: 'exam', title: 'The flip-flop-menu variant', text: "“Repeat the design with D (or T, or SR) flip-flops” is a standard examination move on exactly this pattern, and the marks are distributed exactly as this lesson: the excitation table built from 6.1’s characteristic laws read backwards, the maps with every spent don’t-care stated, the input equations, and — the separator between grades — the unused-state audit. The conversion census of 6.1 is the toolkit: it already told you that $J = K = T$ turns a JK into a T, so a T-based re-design can reuse everything but the maps." },
  { kind: 'para', text: 'The craft cycle has now closed twice on one machine — specification to state table to excitation to maps to diagram to audit, once in JK and once in D — and the flip-flop freedom is priced: ten literals against thirteen for identical behaviour. One question of sizing remains before the lesson can close: how many flip-flops does a count of $N$ states oblige, and what ledger of unused codes does each choice leave open? That census — $m = \\lceil \\log_2 N \\rceil$, with the unused-state audit this section has armed you for — is the next stop.' },
]

// ==================== seat 64 — part-dld64-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.4 — part C (sections 6-7): the mod-N census; the craft cycle, closed.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The 4-bit T-carry chain: A0 tied to logic 1 (toggles every pulse), the wire
// T_A1 = A0, the 2-input AND T_A2 = A1A0 and the 3-input AND T_A3 = A2A1A0 —
// the AND ladder is the carry chain made visible, one gate per column.
export function dld64TChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowD = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 3.5},${y - 7} ${x + 3.5},${y - 7}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  let s = ''
  s += `<svg viewBox="0 0 720 330" role="img" aria-label="The 4-bit synchronous binary counter built from T flip-flops: one count-pulse rail clocks A0 through A3; T of A0 is tied to logic 1, T of A1 is the wire A0, T of A2 comes from a 2-input AND of A1 and A0, and T of A3 from a 3-input AND of A2, A1 and A0 — the AND ladder is the carry chain.">`
  s += `<text x="360" y="22" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the 4-bit T-carry chain — the AND ladder is the carry made visible</text>`
  // the count-pulse rail and its four drops
  s += `<line x1="64" y1="52" x2="696" y2="52" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<text x="64" y="44" ${font} font-size="11" fill="${muted}" ${halo}>count pulse</text>`
  for (const x of [108, 278, 448, 618]) {
    s += `<line x1="${x}" y1="52" x2="${x}" y2="78" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowD(x, 84, accent)
  }
  // four T flip-flop boxes, A0 left to A3 right, with T and Q pin marks
  const subs = ['0', '1', '2', '3']
  ;[70, 240, 410, 580].forEach((bx, i) => {
    s += `<rect x="${bx}" y="84" width="76" height="64" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="${bx + 38}" y="108" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">A<tspan dy="3" font-size="10">${subs[i]}</tspan></text>`
    s += `<text x="${bx + 12}" y="134" text-anchor="middle" ${font} font-size="9.5" fill="${muted}">T</text>`
    s += `<text x="${bx + 64}" y="134" text-anchor="middle" ${font} font-size="9.5" fill="${muted}">Q</text>`
  })
  // T of A0 tied to logic 1 — the unit bit toggles on every pulse
  s += `<text x="16" y="134" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>1</text>`
  s += wire(28, 130, 70, 130) + arrowR(70, 130, ink)
  s += `<text x="24" y="156" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A0</tspan><tspan dy="-3"> = 1</tspan></text>`
  // A0's output: the direct wire to T of A1, tapped by a junction dot below
  s += wire(146, 130, 240, 130) + arrowR(240, 130, ink) + dot(158, 130)
  s += `<text x="193" y="154" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A1</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  // A1's output: stub, tap, one branch to each AND
  s += wire(316, 130, 328, 130) + dot(328, 130)
  s += wire(328, 130, 328, 258) + dot(328, 215)
  s += wire(328, 215, 340, 215) + arrowR(340, 215, ink)
  s += wire(328, 258, 490, 258) + wire(490, 258, 490, 218) + wire(490, 218, 510, 218) + arrowR(510, 218, ink)
  // A2's output: stub, tap, down to the top input of the 3-input AND
  s += wire(486, 130, 498, 130) + dot(498, 130)
  s += wire(498, 130, 498, 206) + wire(498, 206, 510, 206) + arrowR(510, 206, ink)
  // A3's output: the top bit of the count
  s += wire(656, 130, 696, 130) + arrowR(696, 130, ink)
  s += `<text x="676" y="122" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>A<tspan dy="3" font-size="8">3</tspan></text>`
  // A0's ladder branch: down, one leg into each AND
  s += wire(158, 130, 158, 290) + dot(158, 233)
  s += wire(158, 233, 340, 233) + arrowR(340, 233, ink)
  s += wire(158, 290, 504, 290) + wire(504, 290, 504, 230) + wire(504, 230, 510, 230) + arrowR(510, 230, ink)
  // the 2-input AND: T_A2 = A1A0
  s += `<path d="M340,206 L376,206 A18,18 0 0 1 376,242 L340,242 Z" fill="${accent2}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="360" y="228" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>A<tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">0</tspan></text>`
  s += wire(394, 224, 394, 130) + wire(394, 130, 410, 130) + arrowR(410, 130, ink)
  s += `<text x="400" y="168" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A2</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  // the 3-input AND: T_A3 = A2A1A0
  s += `<path d="M510,196 L546,196 A22,22 0 0 1 546,240 L510,240 Z" fill="${accent2}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="540" y="222" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>A<tspan dy="3" font-size="7.5">2</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="7.5">0</tspan></text>`
  s += wire(568, 218, 568, 130) + wire(568, 130, 580, 130) + arrowR(580, 130, ink)
  s += `<text x="576" y="168" ${font} font-size="10.5" fill="${ink}" ${halo}>T<tspan dy="3" font-size="8">A3</tspan><tspan dy="-3"> = A</tspan><tspan dy="3" font-size="8">2</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">1</tspan><tspan dy="-3">A</tspan><tspan dy="3" font-size="8">0</tspan></text>`
  s += `<text x="360" y="314" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>each AND watches all lower bits — A0 toggles on every pulse, the carry climbs the ladder</text>`
  s += `</svg>`
  return s
}

// The flagship wiring panel: three JK boxes Q2/Q1/Q0 on one count-pulse rail;
// four violet 2-input ANDs and two green direct wires deliver the six input
// functions, every input tapped from a Q or Q′ rail — zero external inverters.
export function dld64JkPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowL = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  const t2 = (t: string) => `<tspan dy="3" font-size="8">${t}</tspan>`
  const tm = (t: string) => `<tspan dy="-3">${t}</tspan>`
  let s = ''
  s += `<svg viewBox="0 0 760 482" role="img" aria-label="Wiring panel of the reflected-Gray counter: three JK flip-flops Q2, Q1, Q0 share one count-pulse rail; the input functions J2 = Q1Q0, K2 = Q1′Q0′, J1 = Q0, K1 = Q1Q0′, J0 = Q2′ and K0 = Q2Q1 are delivered by four 2-input AND gates and two direct wires, every input tapped from a flip-flop output or its complement — no external inverters.">`
  s += `<text x="380" y="23" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the flagship wiring panel — six input functions, zero inverters</text>`
  // the shared count-pulse rail on the left
  s += `<line x1="120" y1="64" x2="120" y2="400" stroke="${accent}" stroke-width="1.8"></line>`
  for (const y of [100, 224, 348]) {
    s += `<line x1="120" y1="${y}" x2="163" y2="${y}" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowR(170, y, accent)
  }
  s += `<text x="120" y="424" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>count pulse</text>`
  // three JK boxes: pins Q, Q′, J, K on the right edge
  const ffs = [
    { y0: 52, sub: '2' },
    { y0: 176, sub: '1' },
    { y0: 300, sub: '0' },
  ]
  for (const ff of ffs) {
    s += `<rect x="170" y="${ff.y0}" width="140" height="96" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="240" y="${ff.y0 + 50}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Q<tspan dy="3" font-size="10">${ff.sub}</tspan></text>`
    s += `<text x="298" y="${ff.y0 + 26}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q</text>`
    s += `<text x="298" y="${ff.y0 + 46}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q′</text>`
    s += `<text x="298" y="${ff.y0 + 68}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>J</text>`
    s += `<text x="298" y="${ff.y0 + 86}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>K</text>`
  }
  // six vertical source rails: Q2, Q2′, Q1, Q1′, Q0, Q0′
  const rails = [
    { x: 596, sub: '2', prime: false },
    { x: 622, sub: '2', prime: true },
    { x: 648, sub: '1', prime: false },
    { x: 672, sub: '1', prime: true },
    { x: 696, sub: '0', prime: false },
    { x: 726, sub: '0', prime: true },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="60" x2="${r.x}" y2="426" stroke="${muted}" stroke-width="1.3"></line>`
    s += `<text x="${r.x}" y="54" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="7.5">${r.sub}</tspan>${r.prime ? `<tspan dy="-3">′</tspan>` : ''}</text>`
  }
  // Q and Q′ stubs from the boxes out to their rails
  s += wire(310, 74, 596, 74) + dot(596, 74)
  s += wire(310, 94, 622, 94) + dot(622, 94)
  s += wire(310, 198, 648, 198) + dot(648, 198)
  s += wire(310, 218, 672, 218) + dot(672, 218)
  s += wire(310, 322, 696, 322) + dot(696, 322)
  s += wire(310, 342, 726, 342) + dot(726, 342)
  // six function chips: violet = one 2-input AND, green = direct wire
  const chips = [
    {
      y: 103, and: true,
      txt: `J${t2('2')}${tm(' = Q')}${t2('1')}${tm('·Q')}${t2('0')}`,
      feed: [[420, 116], [310, 116]],
      inputs: [[110, 648], [122, 696]],
    },
    {
      y: 145, and: true,
      txt: `K${t2('2')}${tm(' = Q')}${t2('1')}${tm('′·Q')}${t2('0')}${tm('′')}`,
      feed: [[420, 158], [404, 158], [404, 134], [310, 134]],
      inputs: [[152, 672], [164, 726]],
    },
    {
      y: 227, and: false,
      txt: `J${t2('1')}${tm(' = Q')}${t2('0')}`,
      feed: [[420, 240], [310, 240]],
      inputs: [[240, 696]],
    },
    {
      y: 269, and: true,
      txt: `K${t2('1')}${tm(' = Q')}${t2('1')}${tm('·Q')}${t2('0')}${tm('′')}`,
      feed: [[420, 282], [404, 282], [404, 258], [310, 258]],
      inputs: [[276, 648], [288, 726]],
    },
    {
      y: 351, and: false,
      txt: `J${t2('0')}${tm(' = Q')}${t2('2')}${tm('′')}`,
      feed: [[420, 364], [310, 364]],
      inputs: [[364, 622]],
    },
    {
      y: 393, and: true,
      txt: `K${t2('0')}${tm(' = Q')}${t2('2')}${tm('·Q')}${t2('1')}`,
      feed: [[420, 406], [404, 406], [404, 382], [310, 382]],
      inputs: [[400, 596], [412, 648]],
    },
  ]
  for (const c of chips) {
    const col = c.and ? accent2 : success
    s += `<rect x="420" y="${c.y}" width="128" height="26" rx="7" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="484" y="${c.y + 17.5}" text-anchor="middle" ${font} font-size="10.5" fill="${ink}" ${halo}>${c.txt}</text>`
    for (let i = 0; i < c.feed.length - 1; i++)
      s += wire(c.feed[i][0], c.feed[i][1], c.feed[i + 1][0], c.feed[i + 1][1])
    const end = c.feed[c.feed.length - 1]
    s += arrowL(end[0], end[1], ink)
    for (const inp of c.inputs) {
      s += wire(548, inp[0], inp[1], inp[0])
      s += dot(inp[1], inp[0])
    }
  }
  s += `<text x="380" y="446" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>violet = one 2-input AND · green = direct wire (no gate)</text>`
  s += `<text x="380" y="464" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>census: 4 ANDs + 2 wires = 10 literals · every input a raw flip-flop output or its complement — zero external inverters</text>`
  s += `</svg>`
  return s
}

// The D-route wiring panel: the same Gray cycle in D flip-flops —
// D2 = Q2Q1+Q2Q0+Q1Q0 and D0 = Q1′Q0+Q2′Q1+Q2′Q0′ as AND-OR networks,
// D1 = Q0 a single wire: the 13-literal bill against the JK's 10.
export function dld64DRouteSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const arrowL = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x + 7},${y - 3.5} ${x + 7},${y + 3.5}" fill="${c}"></polygon>`
  const arrowR = (x: number, y: number, c: string) =>
    `<polygon points="${x},${y} ${x - 7},${y - 3.5} ${x - 7},${y + 3.5}" fill="${c}"></polygon>`
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${ink}"></circle>`
  const wire = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.4"></line>`
  const t2 = (t: string) => `<tspan dy="3" font-size="8">${t}</tspan>`
  const tm = (t: string) => `<tspan dy="-3">${t}</tspan>`
  let s = ''
  s += `<svg viewBox="0 0 760 482" role="img" aria-label="Wiring panel of the D-route design: three D flip-flops Q2, Q1, Q0 driven by D2 = Q2Q1 + Q2Q0 + Q1Q0, D1 = Q0 and D0 = Q1′Q0 + Q2′Q1 + Q2′Q0′ — thirteen literals against the JK route's ten.">`
  s += `<text x="380" y="23" text-anchor="middle" ${font} font-size="12.5" fill="${ink}" ${halo}>the D-route wiring panel — the same cycle at a thirteen-literal price</text>`
  // the shared count-pulse rail on the left
  s += `<line x1="120" y1="64" x2="120" y2="400" stroke="${accent}" stroke-width="1.8"></line>`
  for (const y of [100, 224, 348]) {
    s += `<line x1="120" y1="${y}" x2="163" y2="${y}" stroke="${accent}" stroke-width="1.6"></line>`
    s += arrowR(170, y, accent)
  }
  s += `<text x="120" y="424" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>count pulse</text>`
  // three D boxes: pins Q, Q′, D on the right edge
  const ffs = [
    { y0: 52, sub: '2' },
    { y0: 176, sub: '1' },
    { y0: 300, sub: '0' },
  ]
  for (const ff of ffs) {
    s += `<rect x="170" y="${ff.y0}" width="140" height="96" rx="6" fill="${accent}" fill-opacity="0.07" stroke="${ink}" stroke-width="1.6"></rect>`
    s += `<text x="240" y="${ff.y0 + 50}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}">Q<tspan dy="3" font-size="10">${ff.sub}</tspan></text>`
    s += `<text x="298" y="${ff.y0 + 26}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q</text>`
    s += `<text x="298" y="${ff.y0 + 46}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>Q′</text>`
    s += `<text x="298" y="${ff.y0 + 76}" text-anchor="end" ${font} font-size="10" fill="${ink}" ${halo}>D</text>`
  }
  // six vertical source rails: Q2, Q2′, Q1, Q1′, Q0, Q0′
  const rails = [
    { x: 596, sub: '2', prime: false },
    { x: 622, sub: '2', prime: true },
    { x: 648, sub: '1', prime: false },
    { x: 672, sub: '1', prime: true },
    { x: 696, sub: '0', prime: false },
    { x: 726, sub: '0', prime: true },
  ]
  for (const r of rails) {
    s += `<line x1="${r.x}" y1="60" x2="${r.x}" y2="426" stroke="${muted}" stroke-width="1.3"></line>`
    s += `<text x="${r.x}" y="54" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>Q<tspan dy="3" font-size="7.5">${r.sub}</tspan>${r.prime ? `<tspan dy="-3">′</tspan>` : ''}</text>`
  }
  // Q and Q′ stubs out to the rails
  s += wire(310, 74, 596, 74) + dot(596, 74)
  s += wire(310, 94, 622, 94) + dot(622, 94)
  s += wire(310, 198, 648, 198) + dot(648, 198)
  s += wire(310, 218, 672, 218) + dot(672, 218)
  s += wire(310, 322, 696, 322) + dot(696, 322)
  s += wire(310, 342, 726, 342) + dot(726, 342)
  // three D-input chips: violet = AND-OR network, green = direct wire
  const chips = [
    {
      y: 109, h: 30, and: true,
      txt: `D${t2('2')}${tm(' = Q')}${t2('2')}${tm('Q')}${t2('1')}${tm('+Q')}${t2('2')}${tm('Q')}${t2('0')}${tm('+Q')}${t2('1')}${tm('Q')}${t2('0')}`,
      feedY: 124,
      inputs: [[116, 596], [124, 648], [132, 696]],
    },
    {
      y: 237, h: 22, and: false,
      txt: `D${t2('1')}${tm(' = Q')}${t2('0')}`,
      feedY: 248,
      inputs: [[248, 696]],
    },
    {
      y: 349, h: 46, and: true,
      txt: `D${t2('0')}${tm(' = Q')}${t2('1')}${tm('′Q')}${t2('0')}${tm('+Q')}${t2('2')}${tm('′Q')}${t2('1')}${tm('+Q')}${t2('2')}${tm('′Q')}${t2('0')}${tm('′')}`,
      feedY: 372,
      inputs: [[356, 672], [364, 696], [372, 622], [380, 648], [388, 726]],
    },
  ]
  for (const c of chips) {
    const col = c.and ? accent2 : success
    s += `<rect x="420" y="${c.y}" width="160" height="${c.h}" rx="7" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.4"></rect>`
    s += `<text x="500" y="${c.y + c.h / 2 + 4}" text-anchor="middle" ${font} font-size="10" fill="${ink}" ${halo}>${c.txt}</text>`
    s += wire(420, c.feedY, 310, c.feedY)
    s += arrowL(310, c.feedY, ink)
    for (const inp of c.inputs) {
      s += wire(580, inp[0], inp[1], inp[0])
      s += dot(inp[1], inp[0])
    }
  }
  s += `<text x="380" y="446" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>violet = three 2-input ANDs into one 3-input OR · green = direct wire (no gate)</text>`
  s += `<text x="380" y="464" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>the honest bill: 6 + 1 + 6 = 13 literals against the JK route′s 10 — the don′t-care dividend</text>`
  s += `</svg>`
  return s
}

export const blocks64c: Block[] = [
  { kind: 'heading', text: 'The mod-N census: sizing the register, booking the ledger' },
  { kind: 'para', text: "Section 5 closed with two price tags on one machine — 10 literals in JK, 13 in D — and behind both sat the same purchase: three flip-flops, bought because six states demanded them. That purchase is the first cost question of every counter design, and it is asked in powers of two. A register of $m$ flip-flops owns exactly $2^m$ distinct codes — 1.6's storage register, no more and no less — so a cycle of $N$ states can live on it only when $2^m \\ge N$, and the smallest $m$ that qualifies is the ceiling $m = \\lceil \\log_2 N \\rceil$ of step 4. A mod-5 counter cannot squeeze onto two flip-flops, because $2^2 = 4 < 5$: the fifth state would be homeless, and a register cannot hold a state it has no code for. A mod-9 counter cannot squeeze onto three, because $2^3 = 8 < 9$. The engine pinned the census on four lines — $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$ — and the last line repays a second look. Mod-16 is the only one of the four where nothing is left over: sixteen states on sixteen codes, a register in full employment. It is no accident that this is also the binary canon." },
  { kind: 'formula', name: 'The mod-N flip-flop census', latex: 'm = \\lceil \\log_2 N \\rceil', note: "The smallest register owning $2^m \\ge N$ codes. Engine-pinned lines: $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$ — with the BCD decade's $10 \\to 4$ beside them." },
  { kind: 'table', caption: 'The mod-N census with its unused-state ledger: every line but the last leaves spare codes, and every spare code is a next state the covers will choose in the dark.', head: ['Counter', 'States $N$', 'Flip-flops $m$', 'Codes owned $2^m$', 'Spare codes $2^m - N$'], rows: [
    ['mod-5', '5', '3', '8', '3'],
    ['mod-6 — the Gray flagship', '6', '3', '8', '2 — the codes 010 and 101'],
    ['mod-9', '9', '4', '16', '7'],
    ['BCD decade', '10', '4', '16', '6 — the codes 1010 through 1111'],
    ['mod-16 binary — the canon', '16', '4', '16', '0 — the ledger is empty'],
  ] },
  { kind: 'para', text: "The rightmost column is the **unused-state ledger**, and section 4 has already taught you to read it as credit rather than as zeros. A spare code is a row the state table never mentions — yet the moment a map spends it as a don't-care, the shipped cover silently assigns it a successor. Our flagship's ledger held exactly two entries, 010 and 101, and you know their fates by heart: the chosen cover sent them to 001 and 111, one pulse each, so all 8 codes step into the cycle — self-starting and self-correcting, with no closed invalid loop anywhere in the code space. A mod-9 counter's ledger holds seven such entries, a decade's six. The bigger the ledger, the richer the maps and the longer the audit — and both grow together, code for code. Read the two columns as one decision. $m$ is the purchase order, and $2^m - N$ is the maintenance contract that comes with it." },
  { kind: 'callout', tone: 'insight', title: "Two don't-care accounts, one audit", text: "The X's on a counter's maps are paid from two different banks. The excitation law pays one X per bit per transition — the JK family's standing offer, eighteen X's across our six cycle rows. The state count pays the rest: each unused code donates a pure-X row, twelve more for our flagship's two spares. Thirty X's bought the 10-literal cover, and the audit is the receipt for both accounts at once. And when $N = 2^m$ — the canon's census line — the second bank is closed: the binary counter's T law was forced on every one of its 16 transitions, with no spare codes to spend and none to chase." },
  { kind: 'para', text: "Follow the census to its one fully employed line and you are back at the canon of section 2 — the 4-bit binary counter, sixteen states, sixteen codes, ledger empty. With nothing to spend and nothing to audit, the design was forced everywhere, and the T law settled it: $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. The diagram below is that law wired. The unit bit's toggle input is tied to logic 1, so it dances on every pulse. Bit 1's input is a single wire from $A_0$. Bit 2's input is one 2-input AND. Bit 3's is one 3-input AND. The AND ladder is the carry chain made visible, each gate reporting that a carry has climbed through all the bits below it — $0+1+2+3$ is six literals and two gates, and a quiet lesson about width besides: the widest AND in a 16-bit machine would watch fifteen inputs, which is why very wide synchronous counters are built in stages." },
  { kind: 'figure', caption: "The 4-bit T-carry chain — the census's one fully employed line, wired. A single count-pulse rail clocks $A_0$ through $A_3$; $T_{A_0}$ is tied to logic 1, $T_{A_1}$ is the wire $A_0$, and the AND ladder delivers $T_{A_2} = A_1A_0$ and $T_{A_3} = A_2A_1A_0$. Each AND reports that a carry has climbed through all the bits below it.", svg: dld64TChainSvg() },
  { kind: 'para', text: "One census line deserves a name of its own, because it is the classic counter whose cycle is not a power of two: the **BCD counter** — the decade — the machine that counts decimal digits in binary costume. It walks $0000 \\to 0001 \\to \\cdots \\to 1001$ and wraps to $0000$: ten states, so $8 < 10 \\le 16$ forces $m = 4$ flip-flops, and the ledger reads $16 - 10 = 6$ unused codes, 1010 through 1111. Decades earn their keep wherever a machine must talk to a human in decimal — a display digit wants 0 through 9, not 0 through 15 — so every clock face, every meter and every pocket calculator owns a row of them. The decade is also the standard specimen for exactly the craft this lesson has drilled: a small ledger, a forced excitation table, and a six-entry audit. Chapter 7 builds it in timing-diagram costume; we census it here — $10 \\to 4$, with 6 unused — and design it there." },
  { kind: 'para', text: "Which leaves the question this lesson has deliberately left open, and honesty demands that the deferral be explicit. Every machine designed here is **synchronous**: one count-pulse rail drives every flip-flop's clock directly, all bits move on the same edge, and the input functions are the whole truth about behaviour. There is another family. Let the count **ripple**: clock bit $k$ from the output of bit $k-1$, and the AND ladder vanishes — a ripple counter is cheaper than its synchronous twin, wire for wire. But the bits settle in cascade: a ripple register leaving 0111 momentarily reads 0110, then 0100, then 0000, before arriving at 1000 — transient codes that a fast reader can catch between the cracks. The two families walk the same state sequence in the end; what differs is timing — when each bit settles, how fast the register may be pulsed, what a mid-flight reader sees. That is a timing question, not a logic question, and it belongs to chapter 7's timing diagrams; we flag it here so the deferral reads as a decision, not an omission. The eight-step procedure builds the synchronous machine, and it is the right default: predictable, analyzable, and the one the audit can vouch for." },
  { kind: 'terms', items: [
    { term: 'BCD (decade) counter', def: 'a mod-10 counter that walks the codes $0000$ through $1001$ and wraps to $0000$; ten states on four flip-flops leave six unused codes — the classic census line whose cycle is not a power of two.' },
    { term: 'Synchronous counter', def: 'a counter whose every flip-flop shares the one count-pulse rail, so all bits change on the same clock edge — the discipline the eight-step procedure produces.' },
    { term: 'Ripple (asynchronous) counter', def: 'a counter in which bit $k$ is clocked by the output of bit $k-1$: no AND ladder, but the count settles in cascade through transient codes — the timing comparison chapter 7 owes us.' },
  ] },
  { kind: 'heading', text: 'The craft cycle, closed' },
  { kind: 'para', text: "This lesson ran the full procedure twice on one machine, and the arrow deserves one slow pass before the chapter lets it go. It began with a specification that was already a state diagram — for a counter, the count sequence is the specification and the states are the outputs, so there were no edge labels to invent and no output equations to write. The state table was the sequence read downward, and 6.3's reduction machinery stood down: a counter's states are its terminals, all six observable, all six successors distinct — no two rows offer 6.3's identical-behaviour merger. The assignment was dictated by the Gray codes; had it been free, 6.3's pricing table — 15, 10 and 13 literals on the same behaviour — was the instrument. Then the two organs that make the design sequential. The flip-flop census, $m = \\lceil \\log_2 6 \\rceil = 3$, with a genuine type choice at the till. And the excitation table, the characteristic table read backwards, filled row by row until all 18 (state, bit) pairs had spoken and the two spare codes had paid their twelve X's. From there the work turned combinational again — six maps under 3.4's don't-care discipline, ten literals, four 2-input ANDs and two wires — and the audit turned analysis forwards on our own finished product." },
  { kind: 'table', caption: 'The craft cycle as this lesson walked it — each step, its instrument, and the witness the flagship left behind.', head: ['Step', 'Instrument', 'The flagship’s witness'], rows: [
    ['Specification → diagram', 'the count sequence is the spec', 'the six-code ring, one bit flipped per edge'],
    ['State table', 'no reduction applies — the states are the outputs', 'six rows, six distinct successors'],
    ['Codes and census', '$m = \\lceil \\log_2 N \\rceil$', '3 JK flip-flops; 2 spare codes — 010 and 101'],
    ['Excitation table', 'the characteristic table, read backwards', "18 forced entries, 30 X's in 48 cells"],
    ['Maps → functions', "Karnaugh maps, 3.4's don't-care discipline", "$J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$"],
    ['Diagram', 'gates, wires, one clock rail', '4 ANDs + 2 wires = 10 literals, zero inverters'],
    ['Unused-state audit', 'analysis run forwards on the product', '$010 \\to 001$, $101 \\to 111$ — all 8 codes home in one pulse'],
  ] },
  { kind: 'para', text: "Run twice, the cycle also priced its own freedoms, and the panels are where the price shows. The JK route cost 10 literals — $2+2+1+2+1+2$ across its six functions, four ANDs and two wires, zero external inverters, with every complement taken from a flip-flop's own output pin. The D route cost 13 on the identical cycle — $6 + 1 + 6$ — and the three-literal gap is not a mystery but a bill: the cash value of the excitation don't-cares, paid to the JK family and denied to the D, whose law forces the full next state on every row. The same lever had a rhyme in 6.3, where the coding alone moved one machine between 15, 10 and 13 literals; here the flip-flop type moves one cycle between 10 and 13. Two design freedoms — how the states are named, and which flip-flop family is wired — and both are priced on maps, in literals, before any hardware is bought. Price the JK panel the way 2.4's gate census and 5.5's package census taught: one quad two-input AND package holds the entire excitation logic of a six-state counter." },
  { kind: 'figure', caption: "The step-7 deliverable, wired: three JK flip-flops on one count-pulse rail, four violet 2-input ANDs delivering $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $K_1 = Q_1Q_0'$ and $K_0 = Q_2Q_1$, and two green direct wires delivering $J_1 = Q_0$ and $J_0 = Q_2'$. Every input is a raw flip-flop output or its complement — zero external inverters.", svg: dld64JkPanelSvg() },
  { kind: 'para', text: "And the D route is nobody's consolation prize. When the specification arrives as state equations, its excitation table is a copy — $D_i = Q_i(t+1)$ verbatim — and the design collapses to two moves: write each next-state function, then minimize. When the machine is shift-register-like, the D route is the natural dialect — our own $D_1 = Q_0$ is a shift, one bit sliding into the next per pulse — and chapter 7's register family is designed almost entirely this way, with the memory unit beyond it speaking D natively. The craft judgement underneath both cases: price the don't-cares before choosing the flip-flop. A rich excitation table pays for itself in literals; a poor one makes the choice for you." },
  { kind: 'figure', caption: "The D-route wiring panel: the same Gray cycle in D flip-flops — $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$ and $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$ as three-term AND-OR networks, $D_1 = Q_0$ a single wire. The honest bill: $6 + 1 + 6 = 13$ literals against the JK panel's 10.", svg: dld64DRouteSvg() },
  { kind: 'para', text: "Chapter 7 gathers what this chapter built into working organs. The storage register of 1.6 grows a family: shift registers walking bits along the row, ripple and synchronous counters wearing the T law in timing-diagram costume — where the deferred question of the ripple family finally gets its hearing — registers with mode control that can load what they count, BCD decades, and the memory unit that scales the same ideas by the thousand. Computer Organization and Architecture fetches every instruction with one of them: the program counter is the binary canon widened, its AND ladder the incrementer, its load path the jump. The exercises below close on exactly that machine." },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: counters are repeat marks', text: "The Digital Logic section of the examination returns to counters in four costumes. (1) The census ask — how many flip-flops for a mod-$N$ counter — is a thirty-second mark: $m = \\lceil \\log_2 N \\rceil$, the spare count $2^m - N$, and the pinned lines $5 \\to 3$, $6 \\to 3$, $9 \\to 4$, $16 \\to 4$, with the BCD decade at $10 \\to 4$ leaving 6 unused. (2) The design ask — build a mod-$N$ counter in JK, T or D flip-flops — wants the eight steps with the excitation table visible; the marks live in the table and the maps, never in a remembered answer. (3) The audit ask — is the counter self-correcting? — wants every unused code chased home, and the favourite trap is the cover that closes the spares into each other, our $010 \\to 101 \\to 010$ witness. (4) The timing ask — ripple versus synchronous, transient codes, maximum counting speed — is chapter 7's costume; study it there, but expect its spirit here." },
  { kind: 'para', text: "The chapter's arc closes on this lesson. 6.1 built the bit-storage cell and taught it to trigger; 6.2 ran machines forwards — tables, diagrams, equations, the audit; 6.3 found the levers that shrink a machine before it is built; and this lesson ran the whole arrow backwards, from a sentence about a count to a shipped, audited circuit. Behind it stand the memoryless chapters — the minterms of 2.3, the map readings of 3.2, the don't-cares of 3.4, the procedure of 4.1, the logic-as-memory of 5.4 — every one re-employed here with time added. Ahead stand registers, the memory unit, and machines that count instructions. And the whole procedure compresses to one line worth saying aloud: specification → table → excitation → maps → diagram → audit. Design is analysis run backwards; the audit is what makes it honest." },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A counter must walk a cycle of 9 states. What does the flip-flop census demand?',
      options: [
        '4 flip-flops — $2^3 = 8 < 9 \\le 16 = 2^4$, so the ceiling lands on four',
        '3 flip-flops — nine states nearly fit the eight codes three flip-flops offer',
        '9 flip-flops — binary coding spends one flip-flop per state',
        '4 with JK, but 5 with D — the D route pays a flip-flop for its higher literal bill',
        '5 flip-flops — four to hold the count and a fifth to force the wrap at nine',
      ],
      answer: 0,
      explain: "Correct: $m$ flip-flops own $2^m$ codes, so nine states demand the smallest $m$ with $2^m \\ge 9$ — and $2^3 = 8$ falls one code short, so $m = 4$: the census line $9 \\to 4$, pinned beside $5 \\to 3$, $6 \\to 3$ and $16 \\to 4$. Option 1 is the near miss — eight codes cannot name nine states; the ninth would be homeless, and a register cannot hold a state it has no code for. Option 2 is unary thinking: binary coding shares flip-flops across states, which is the census's whole point — sixteen states live on four. Option 3 confuses literals with flip-flops — the 13-versus-10 bill prices a design's wiring, never its register, and both routes use exactly $m$ flip-flops. Option 4 invents a wrap-around flip-flop — the wrap at nine is enforced by the input functions on the existing bits, exactly what the excitation maps did for the Gray ring.",
    },
    {
      q: 'A BCD decade counter walks $0000$ through $1001$ and wraps to $0000$. What does its unused-state ledger read, and what is the status of the entries?',
      options: [
        'Zero unused codes — the decade employs all sixteen codes of its four flip-flops',
        'Six unused codes — mandatory states the excitation table must force to $0000$',
        'Four unused codes — one per flip-flop not fully used',
        'Ten unused codes — one per decimal digit counted',
        "Six unused codes — don't-cares on the maps, then successors the shipped covers assign silently and the audit must chase home",
      ],
      answer: 4,
      explain: "Correct: ten states on four flip-flops — $8 < 10 \\le 16$ — leave $16 - 10 = 6$ unused codes, 1010 through 1111. On the maps they are don't-cares exactly like our flagship's 010 and 101; but a spent don't-care is a successor chosen in the dark, and the audit must chase all six codes home before the decade ships. Option 0 describes the mod-16 binary counter — the one census line with full employment and an empty ledger, not the decade. Option 1 has the count but the wrong status: forcing the spares to $0000$ is one possible spending of the don't-cares, a design choice among others — not a requirement of the excitation table. Option 2 mistakes the flip-flop count for the spare count — four is $m$, the register width. Option 3 transposes the two numbers of the line — ten is the state count $N$, six the spare count $2^m - N$ — a transposition the examination loves to test.",
    },
    {
      q: 'In the 4-bit binary canon, the toggle input of the most significant bit must be:',
      options: [
        'the constant 1 — every bit of a binary counter toggles on every pulse',
        '$A_2$ alone — the carry into bit 3 needs only the neighbouring bit',
        '$A_2A_1A_0$ — bit 3 toggles exactly when ALL three lower bits are 1',
        '$A_2 + A_1 + A_0$ — any lower 1 hands a carry upward',
        '$A_2 \\oplus A_1 \\oplus A_0$ — the parity of the lower bits',
      ],
      answer: 2,
      explain: "Correct: the T law $T_{A_k} = A_{k-1}A_{k-2}\\cdots A_1A_0$ — bit $k$ toggles exactly when every lower bit is 1, because adding 1 flips bit $k$ only when the carry has climbed through the whole tail of 1s below it; engine-verified on 16 of 16 transitions, and for bit 3 the product is $A_2A_1A_0$. Option 0 states the law of the unit bit alone, $T_{A_0} = 1$ — the only bit that toggles unconditionally. Option 1 copies the bit-1 pattern one level up and forgets that the carry must climb through ALL lower bits: at the count 0100 the bit $A_2$ is 1, yet bit 3 must hold through $0100 \\to 0101$. Option 3 picks OR where the law is AND — OR fires far too eagerly, toggling bit 3 at every count that holds any lower 1. Option 4 substitutes parity: XOR is the T flip-flop's characteristic operator, $Q(t+1) = T \\oplus Q$, describing what toggling does once commanded — not the carry condition that commands it.",
    },
    {
      q: "The flagship's two unused codes were spent as don't-cares by the chosen cover. What does the shipped design actually do with them?",
      options: [
        'Trades them forever: $010 \\to 101$ and $101 \\to 010$, a closed invalid cycle no pulse can leave',
        'Holds them: no count pulse moves the machine off 010 or 101',
        'Sends them to $000$ and $110$ — the nearest ring states by code distance',
        'Sends them home in one pulse: $010 \\to 001$ and $101 \\to 111$, so all 8 codes step into the cycle',
        "Nothing — a don't-care has no successor until the master clear is pressed",
      ],
      answer: 3,
      explain: "Correct: substituting each spare code into the six pinned functions gives $010 \\to 001$ and $101 \\to 111$ — both re-enter the ring in one pulse — so with the six cycle states the census reads: all 8 codes step into the cycle within one pulse, self-starting and self-correcting. Option 0 is the lockout witness — a different cover that resolved the two don't-cares into each other would trap its machine in exactly that closed invalid 2-cycle forever; ours does not, which is what the audit earned. Option 1 invents a hold — the covers assign definite successors to every code, and holding is one possible spending that ours did not take. Option 2 offers plausible-looking but invented numbers — the audit is a computation (substitute and read off), never a guess from code distance. Option 4 confuses the belt with the braces — the master-clear direct input is the last-resort ritual, but the covers' own arithmetic already fixed the successors; the audit merely reads what was chosen in the dark.",
    },
    {
      q: 'The same Gray cycle costs 13 literals in D flip-flops and cost 10 in JK. What is the honest reading of the three-literal gap?',
      options: [
        'The D design must be wrong — both machines walk the same cycle, so the bills must match',
        "It is the cash value of the excitation don't-cares: the JK's X-cells buy cheaper covers, while the D — every row a forced value — pays full price",
        'The JK maps were misread — a better D cover would also reach 10',
        'No meaning at all — literal counts are a matter of style, not price',
        'The gap buys the D machine speed — three literals pay for a faster clock',
      ],
      answer: 1,
      explain: "Correct: the D law $Q(t+1) = D$ forces the full next-state value on every row — no X anywhere in its excitation table — so every D map covers its forced 1s at full price; the JK law frees one input per transition, thirty X's to the JK against six to the D, and those X's enlarged the JK groups into the 10-literal set. Both machines walk the identical cycle on 6 of 6 transitions and self-correct identically — equal behaviour, unequal price, the difference being precisely the don't-care dividend. Option 0 is backwards — equal behaviour with unequal bills is the lesson, not a contradiction; the price depends on the flip-flop family's freedom. Option 2 denies the pin: 13 and 10 are the honest minimal bills for the two routes. Option 3 dismisses the currency 2.4's gate census taught — literals are gates and wires, the realest price there is. Option 4 invents a timing claim — speed is a question of triggering and propagation, not of cover size.",
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the mod-N census for four counters — mod-5, mod-6, mod-9 and mod-16. For each, give the flip-flop count and the unused-code count, and say which of the four owes no unused-state audit at all.',
        solution: [
          'Take the law: $m$ flip-flops own $2^m$ codes, so a cycle of $N$ states needs the smallest $m$ with $2^m \\ge N$ — that is $m = \\lceil \\log_2 N \\rceil$.',
          'So, mod-5: $2^2 = 4 < 5 \\le 8 = 2^3$, hence $m = 3$ — eight codes bought, five spent, three unused.',
          'Now, mod-6: $m = 3$ again ($4 < 6 \\le 8$), and the ledger reads $8 - 6 = 2$ unused codes — exactly our reflected-Gray flagship, whose spares were 010 and 101.',
          'Check mod-9: $2^3 = 8 < 9 \\le 16 = 2^4$, hence $m = 4$ — sixteen codes, seven unused; and mod-16: $m = 4$ with $16 = 2^4$, so every code is a state and the ledger is empty.',
          'Hence mod-16 alone owes no unused-state audit: no spare codes for the covers to spend, no next states chosen in the dark, nothing to redeem — the one census line where the register is fully employed.',
        ],
        answer: 'mod-5: 3 flip-flops, 3 unused · mod-6: 3, 2 unused (010, 101) · mod-9: 4, 7 unused · mod-16: 4, 0 unused — only mod-16 owes no audit.',
      },
      {
        q: 'Write the four toggle equations of the 4-bit binary counter, and verify the widest of them on the two transitions of the sixteen that fire it.',
        figures: [{ caption: "The 4-bit T-carry chain for this exercise: $T_{A_0} = 1$ wired to logic 1, the direct wire $T_{A_1} = A_0$, the 2-input AND $T_{A_2} = A_1A_0$ and the 3-input AND $T_{A_3} = A_2A_1A_0$ — read each AND as one column of the addition.", svg: dld64TChainSvg() }],
        solution: [
          'Take the law of the canon: bit $k$ of a binary counter toggles exactly when every lower bit is 1 — $T_{A_k} = A_{k-1}\\cdots A_1A_0$, engine-verified on all 16 of 16 transitions.',
          'So, the canonical set reads: $T_{A_0} = 1$ (the unit bit toggles on every pulse), $T_{A_1} = A_0$ (a single wire), $T_{A_2} = A_1A_0$ (one 2-input AND), $T_{A_3} = A_2A_1A_0$ (one 3-input AND).',
          'Now, verify the widest product on its first firing: at $0111 \\to 1000$ the count goes $7 + 1 = 8$, so bit 3 must flip, and indeed $A_2A_1A_0 = 111 = 1$ — the carry has climbed through all three lower bits.',
          'Check the second firing: at $1111 \\to 0000$ the count $15 + 1$ overflows through all four bits, $A_2A_1A_0 = 111 = 1$ again, and bit 3 toggles $1 \\to 0$.',
          'Hence the census holds on the wide gate: $T_{A_3}$ fires exactly twice per sixteen transitions — at precisely the two counts whose lower tail is all ones. The carry ladder, in action.',
        ],
        answer: '$T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$; the 3-input AND fires at $0111 \\to 1000$ and $1111 \\to 0000$ — twice per lap.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Price the finished flagship as hardware: list the six input functions, sort them into gates and wires, count the literals, and audit the inverter bill.',
        figures: [{ caption: "The flagship wiring panel as priced in this solution: four violet 2-input ANDs ($J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $K_1 = Q_1Q_0'$, $K_0 = Q_2Q_1$) and two green direct wires ($J_1 = Q_0$, $J_0 = Q_2'$) — every input tapped from a flip-flop output or its complement.", svg: dld64JkPanelSvg() }],
        solution: [
          "Take the six pinned equations: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$.",
          "So, sort them by hardware: four are 2-input products — $J_2$, $K_2$, $K_1$, $K_0$ — one AND gate each; two are single literals — $J_1 = Q_0$ and $J_0 = Q_2'$ — plain wires, no gate at all.",
          'Now, the literal census: $2 + 2 + 1 + 2 + 1 + 2 = 10$ literals — the engine-pinned bill.',
          "Check the inverter audit: every input of every function is a raw flip-flop output or its complement — $Q_2'$ comes from the flip-flop's own complement pin — so the design needs zero external inverters.",
          "Hence price it the way 2.4's gate census and 5.5's package census taught: the four 2-input ANDs fit one quad two-input AND package, the two wires are free, and the entire excitation logic of a six-state counter ships in a single package beside three flip-flops.",
        ],
        answer: 'Four 2-input ANDs + two direct wires = 10 literals, zero external inverters — one quad AND package holds the whole excitation logic.',
      },
      {
        q: "The same reflected-Gray cycle in D flip-flops pins $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$. Count the bill, verify the walk, and state honestly what the JK route's three-literal win was worth.",
        figures: [{ caption: "The D-route wiring panel as priced in this solution: $D_2$ and $D_0$ each cost a three-term AND-OR network (violet), $D_1 = Q_0$ is a single wire (green) — the honest bill is 13 literals against the JK panel's 10.", svg: dld64DRouteSvg() }],
        solution: [
          'Take the D law: $Q(t+1) = D$, so each input function must equal the full next state of its bit — the input equations are the state equations themselves.',
          'So, count: $D_2$ costs three 2-input products into one 3-input OR — six literals; $D_1$ costs one — a wire; $D_0$ costs three products — six literals again. Total $6 + 1 + 6 = 13$.',
          'Now, verify the walk: the engine pushed all six cycle states through the trio and it walks $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$ on 6 of 6 — and both unused codes come home in one pulse, $010 \\to 001$ and $101 \\to 111$, the same audit verdict as the JK route.',
          "Check the comparison: the JK route delivered the identical behaviour in 10 literals with zero inverters, and the gap of three is exactly the cash value of the excitation don't-cares — the JK table's thirty X's against the D's six, its every excitation row being a forced value.",
          "Hence the D route is not wrong — it is honest at a price; and it wins anyway when the state equations arrive ready-made or the machine is shift-register-like, the register family of chapter 7.",
        ],
        answer: "13 literals ($6 + 1 + 6$) against the JK route's 10 — a three-literal don't-care dividend; same cycle 6 of 6, same one-pulse self-correction.",
      },
      {
        q: 'Run the unused-state audit by hand on the shipped JK cover: compute the successors of 010 and 101, and state the census over all eight codes.',
        solution: [
          "Take the first unused code, $010$ — that is $Q_2 = 0$, $Q_1 = 1$, $Q_0 = 0$ — and substitute into the six equations: $J_2 = Q_1Q_0 = 1 \\cdot 0 = 0$ and $K_2 = Q_1'Q_0' = 0 \\cdot 1 = 0$ — bit 2 holds; $J_1 = Q_0 = 0$ and $K_1 = Q_1Q_0' = 1 \\cdot 1 = 1$ — bit 1 resets; $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0 \\cdot 1 = 0$ — bit 0 sets.",
          'So, the successor of 010 is $001$ — an unused code stepping straight onto the ring in one pulse.',
          "Now, the second stray, $101$ ($Q_2 = 1$, $Q_1 = 0$, $Q_0 = 1$): $J_2 = 0 \\cdot 1 = 0$ and $K_2 = 1 \\cdot 0 = 0$ — bit 2 holds at 1; $J_1 = Q_0 = 1$ and $K_1 = 0 \\cdot 0 = 0$ — bit 1 sets; $J_0 = Q_2' = 0$ and $K_0 = 1 \\cdot 0 = 0$ — bit 0 holds at 1.",
          'Check: the successor of 101 is $111$ — also home in one pulse. Neither stray holds, and neither wanders: both are pinned to ring states by the very covers the maps chose.',
          'Hence the census: the six cycle states step along the ring by construction, and the two strays step onto it — all 8 codes reach the cycle within one pulse. The machine is self-starting and self-correcting, and the engine’s lockout census confirms no closed invalid loop exists anywhere in the code space.',
        ],
        answer: '010 → 001 and 101 → 111; all 8 codes step into the cycle within one pulse — self-starting and self-correcting.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Exhibit the lockout trap on the same two spare codes: write the excitation demands of the transitions $010 \\to 101$ and $101 \\to 010$, argue that the excitation table’s freedom allows a cover to satisfy both, and state the consequence for a machine that passes every cycle test.',
        solution: [
          'Take the demand of $010 \\to 101$: bit 2 must set ($0 \\to 1$), which asks $J_2 = 1$, $K_2 = X$; bit 1 must reset ($1 \\to 0$): $J_1 = X$, $K_1 = 1$; bit 0 must set ($0 \\to 1$): $J_0 = 1$, $K_0 = X$.',
          'So, the demand of $101 \\to 010$ is the mirror: bit 2 resets ($J_2 = X$, $K_2 = 1$), bit 1 sets ($J_1 = 1$, $K_1 = X$), bit 0 resets ($J_0 = X$, $K_0 = 1$).',
          "Now, the freedom: both rows are pure don't-care rows — every one of the six cells is X on each — so the map groupings may place exactly these 1s without touching any forced cycle entry; a cover that does so still walks the ring on all 6 of 6 transitions.",
          'Check the consequence: power the machine up in 010 — or knock it there with a glitch — and it answers 101; from 101 it answers 010. A closed invalid 2-cycle, $010 \\to 101 \\to 010$, that no count pulse can leave, because the pulse is the machine’s only input and the pulse only says next.',
          "Hence the craft rule: a counter is not finished when the cycle works — it is finished when every code the register can spell has been chased home. Specify a valid next state for any unused state that would otherwise circulate among invalid states, and keep the master-clear direct input as the belt-and-braces.",
        ],
        answer: 'The trap demands $J_2 = K_1 = J_0 = 1$ from 010 and $K_2 = J_1 = K_0 = 1$ from 101 — all X-cells, so a legal cover exists that closes $010 \\to 101 \\to 010$ forever: lockout, invisible to any cycle-only bench test.',
      },
      {
        q: "The program counter of a stored-program machine is a binary counter that can also be loaded. Using the T law of this lesson's canon, explain how the PC increments, why the AND ladder is the incrementer, and what extra path a jump instruction must add.",
        solution: [
          'Take the PC as the canon widened: a register of bits $P_{w-1} \\cdots P_1P_0$ holding the address of the next instruction, stepping $+1$ at the end of every fetch — the state sequence is the binary count itself, and for a counter the states are the outputs.',
          'So, the increment follows the T law: $T_{P_0} = 1$ (the low address bit flips on every fetch), $T_{P_1} = P_0$, and in general $T_{P_k} = P_{k-1} \\cdots P_1P_0$ — each AND of the ladder reports that a carry has climbed through all lower address bits, schoolchild column addition at one gate per column.',
          'Now, the jump: an instruction that transfers control — a jump, a branch, a call — cannot get there by $+1$ steps; it must overwrite the count with a target address. That is the storage register of 1.6, a row of bits updated by loading instead of by the counting rule.',
          'Check the synthesis shape: the T functions above implement the count mode; the load mode multiplexes each flip-flop’s excitation between the count logic and the target bits under a mode control — the register with mode control that chapter 7 builds formally.',
          'Hence the honest scope line: our eight-step procedure designed the counting mode of the PC; chapter 7’s register family and the register-transfer view of Computer Organization and Architecture add the load path and the instruction semantics on top. The program counter is a counter first.',
        ],
        answer: 'PC increment = the T law widened ($T_{P_k} = P_{k-1} \\cdots P_0$, one AND per column); a jump adds a parallel-load path that overrides the count — chapter 7’s register with mode control.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 6.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson64: Lesson = {
  id: 'dld-counter-design-procedure',
  number: '6.4',
  title: 'The Counter Design Procedure',
  concepts: ['the condensed design procedure as the sequential twin of 4.1’s six-step discipline', 'the 4-bit binary counter canon and the T law TAk = product of all lower bits (16/16)', 'the reflected-Gray 6-state counter flagship with JK flip-flops', 'the six winning equations J2=Q1Q0, K2=Q1′Q0′, J1=Q0, K1=Q1Q0′, J0=Q2′, K0=Q2Q1 (10 literals, zero inverters)', 'self-correction and lockout: the one-pulse witnesses 010->001 and 101->111', 'the D-route trio and the honest 13-vs-10 comparison', 'the mod-N flip-flop census m = ceil(log2 N)'],
  objectives: ['run the full procedure from word specification to logic diagram', 'derive the T law and verify it on all 16 transitions of a 4-bit counter', 'build the excitation table of the reflected-Gray counter and read the six maps to the winning equations', 'audit the unused states of any chosen cover and redesign if lockout appears', 'compare the JK and D routes honestly by literal count', 'size a mod-N counter with m = ceil(log2 N) and book its unused-state ledger'],
  prerequisites: ['dld-state-reduction-assignment', 'dld-design-procedure-discipline', 'dld-dont-cares-tabulation-method'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks64a, ...blocks64b, ...blocks64c],
}

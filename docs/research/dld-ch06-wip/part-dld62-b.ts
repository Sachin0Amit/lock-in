// ---------------------------------------------------------------------------
// Seat 6.2 — part B (sections 4-6): state equations; the XOR machine; the
// two-letter convention. CS RUN 29 swarm. Carries Illustration 2 and the two
// part-B figures (the XOR 4-cycle panels; the two-letter wiring panel).
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

// The XOR machine in two panels: left, the x=1 closed 4-cycle 00→10→01→11→00
// drawn as a ring; right, the x=0 split — self-loops on 00 and 01, the
// 10↔11 exchange pair drawn as two short arcs.
export function dld62XorCycleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const r = 30
  const arrow = (ex: number, ey: number, ux: number, uy: number, c: string): string => {
    const ax = ex + 7 * ux
    const ay = ey + 7 * uy
    const bx = ex - 2 * ux
    const by = ey - 2 * uy
    const p1x = bx - 4 * uy
    const p1y = by + 4 * ux
    const p2x = bx + 4 * uy
    const p2y = by - 4 * ux
    return `<polygon points="${ax.toFixed(1)},${ay.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${c}"></polygon>`
  }
  let s = ''
  s += `<svg viewBox="0 0 560 336" ${font} role="img" aria-label="Two panels: with x equal to 1 the XOR machine walks the closed four-state cycle 00 to 10 to 01 to 11 and back to 00; with x equal to 0 the graph splits, 00 and 01 sit on self-loops while 10 and 11 exchange places">`
  // divider between the two regimes
  s += `<line x1="300" y1="14" x2="300" y2="322" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 5"></line>`
  s += `<text x="150" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>x = 1 · one closed tour</text>`
  s += `<text x="452" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>x = 0 · the split</text>`
  // ---------------- LEFT: the x = 1 ring ----------------
  const st: { x: number; y: number; label: string }[] = [
    { x: 150, y: 90, label: '00' },
    { x: 232, y: 170, label: '10' },
    { x: 150, y: 250, label: '01' },
    { x: 68, y: 170, label: '11' },
  ]
  for (const c of st) {
    s += `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.8"></circle>`
    s += `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>${c.label}</text>`
  }
  // the four cycle edges, clockwise 00 -> 10 -> 01 -> 11 -> 00 (all x = 1)
  const u1: [number, number] = [0.716, 0.698]
  const u2: [number, number] = [-0.716, 0.698]
  const edges: { x1: number; y1: number; x2: number; y2: number; u: [number, number]; lx: number; ly: number }[] = [
    { x1: 172.9, y1: 112.3, x2: 206.2, y2: 144.9, u: u1, lx: 199, ly: 119 },
    { x1: 209.1, y1: 192.3, x2: 175.8, y2: 224.9, u: u2, lx: 202, ly: 217 },
    { x1: 127.1, y1: 227.7, x2: 93.8, y2: 195.1, u: [-u1[0], -u1[1]], lx: 102, ly: 221 },
    { x1: 90.9, y1: 147.7, x2: 124.2, y2: 115.1, u: [u1[0], -u1[1]], lx: 98, ly: 123 },
  ]
  for (const e of edges) {
    s += `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${accent}" stroke-width="1.7"></line>`
    s += arrow(e.x2, e.y2, e.u[0], e.u[1], accent)
    s += `<text x="${e.lx}" y="${e.ly}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent}" ${halo}>1</text>`
  }
  s += `<text x="150" y="312" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>00 → 10 → 01 → 11 → 00</text>`
  // ---------------- RIGHT: the x = 0 split ----------------
  const st0: { x: number; y: number; label: string }[] = [
    { x: 396, y: 100, label: '00' },
    { x: 508, y: 100, label: '10' },
    { x: 396, y: 240, label: '01' },
    { x: 508, y: 240, label: '11' },
  ]
  for (const c of st0) {
    s += `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.8"></circle>`
    s += `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>${c.label}</text>`
  }
  // self-loop on 00 (A = 0: parked)
  s += `<path d="M 381 74 q 15 -22 30 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 372 68 l 6 -6 l -10 1 z" fill="${accent2}"></path>`
  s += `<text x="424" y="70" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>0</text>`
  // self-loop on 01 (A = 0: parked)
  s += `<path d="M 381 266 q 15 22 30 0" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<path d="M 372 280 l 6 6 l -10 -1 z" fill="${accent2}"></path>`
  s += `<text x="424" y="278" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>0</text>`
  // the 10 <-> 11 exchange pair (A = 1: swapping)
  s += `<path d="M 494 130 Q 480 168 492 202" fill="none" stroke="${accent2}" stroke-width="1.7"></path>`
  s += arrow(492, 202, 0.332, 0.943, accent2)
  s += `<path d="M 522 210 Q 536 172 524 138" fill="none" stroke="${accent2}" stroke-width="1.7"></path>`
  s += arrow(524, 138, -0.332, -0.943, accent2)
  s += `<text x="508" y="172" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>0</text>`
  s += `<text x="452" y="304" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>00 and 01 park</text>`
  s += `<text x="452" y="319" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>10 and 11 swap</text>`
  s += `</svg>`
  return s
}

// The two-letter convention on the XOR machine's wiring: the driver box
// delivers JA = KA = x to flip-flop A; the state variable A fans back to the
// second driver, which delivers JB = KB = A to flip-flop B.
export function dld62TwoLetterSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = ''
  s += `<svg viewBox="0 0 560 380" ${font} role="img" aria-label="The XOR machine drawn from its input functions: the input x feeds the driver box that delivers JA and KA to flip-flop A; the state variable A feeds the second driver, which delivers JB and KB to flip-flop B; both flip-flops share the CP rail">`
  // the convention note (top-centre, clear of the rail label at top-right)
  s += `<text x="243" y="20" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>two letters, one symbol:</text>`
  s += `<text x="243" y="34" text-anchor="middle" font-size="11.5" fill="${accent2}" ${halo}>JA — the signal wired to flip-flop A’s J pin</text>`
  // CP rail and drops
  s += `<line x1="20" y1="40" x2="540" y2="40" stroke="${muted}" stroke-width="1.3" stroke-dasharray="5 4"></line>`
  s += `<text x="536" y="32" text-anchor="end" font-size="11.5" fill="${muted}" ${halo}>CP rail (both flip-flops)</text>`
  s += `<line x1="345" y1="40" x2="345" y2="70" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  s += `<line x1="358" y1="40" x2="358" y2="218" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 4"></line>`
  // input x
  s += `<text x="40" y="117" font-size="13" font-weight="600" fill="${ink}" ${halo}>x</text>`
  s += `<line x1="52" y1="123" x2="96" y2="123" stroke="${ink}" stroke-width="1.6"></line>`
  // driver of A
  s += `<rect x="96" y="78" width="110" height="90" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="151" y="112" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>driver of A</text>`
  s += `<text x="151" y="148" text-anchor="middle" font-size="13" font-weight="600" fill="${accent2}" ${halo}>JA = KA = x</text>`
  // JA and KA wires
  s += `<line x1="206" y1="96" x2="280" y2="96" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>JA</text>`
  s += `<line x1="206" y1="150" x2="280" y2="150" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>KA</text>`
  // flip-flop A
  s += `<rect x="280" y="70" width="132" height="112" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="292" y="100" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<text x="292" y="154" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<text x="300" y="177" font-size="11.5" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 286 167 l 0 12 l 10 -6 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="346" y="136" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>A</text>`
  s += `<text x="394" y="100" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="394" y="154" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // the A feedback rail: Q of A fans around to the driver of B
  s += `<path d="M 412 96 H 480 V 356 H 60 V 268 H 96" fill="none" stroke="${success}" stroke-width="1.5"></path>`
  s += `<text x="446" y="88" font-size="12.5" font-weight="700" fill="${success}" ${halo}>A</text>`
  s += `<text x="300" y="350" text-anchor="middle" font-size="11.5" fill="${success}" ${halo}>the state variable A fans back to drive flip-flop B</text>`
  // driver of B
  s += `<rect x="96" y="218" width="110" height="100" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="151" y="240" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>driver of B</text>`
  s += `<text x="151" y="292" text-anchor="middle" font-size="13" font-weight="600" fill="${accent2}" ${halo}>JB = KB = A</text>`
  // JB and KB wires
  s += `<line x1="206" y1="244" x2="280" y2="244" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="236" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>JB</text>`
  s += `<line x1="206" y1="300" x2="280" y2="300" stroke="${ink}" stroke-width="1.5"></line>`
  s += `<text x="243" y="292" text-anchor="middle" font-size="12.5" font-weight="700" fill="${accent2}" ${halo}>KB</text>`
  // flip-flop B
  s += `<rect x="280" y="218" width="132" height="112" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.8"></rect>`
  s += `<text x="292" y="248" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<text x="292" y="304" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<text x="300" y="325" font-size="11.5" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 286 315 l 0 12 l 10 -6 z" fill="${accent2}" stroke="none"></path>`
  s += `<text x="346" y="282" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${halo}>B</text>`
  s += `<text x="394" y="248" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="394" y="304" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // Q of B output
  s += `<line x1="412" y1="244" x2="468" y2="244" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="440" y="238" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>B</text>`
  s += `</svg>`
  return s
}

export const blocks62b: Block[] = [
  // ------------------------------------------------------------------ section 4
  { kind: 'heading', text: 'State equations: the table as algebra' },
  { kind: 'para', text: 'The state table is complete but inert: to learn where the machine goes next, you look a row up. Algebra makes the table computable, and the bridge is the **state equation** — the next state of one flip-flop written as a Boolean function of the present state and the inputs. The clock lives inside the notation: $A(t+1)$ means "the value $A$ will hold after the next pulse", while a bare $A$ (or $A(t)$, when we want to be explicit) means the value during the present one. Time is measured in clock pulses, not seconds — the internals of lesson 6.1 are behind us, absorbed into the edge-triggered promise that whatever the inputs select at the edge is settled before the next edge arrives. A state equation is therefore a relation between two snapshots: evaluate its right-hand side with the values holding during pulse $t$, and you have predicted the state during pulse $t+1$.' },
  { kind: 'para', text: 'How is such an equation read out of a table we already trust? By the minterm craft of chapter 2.3, applied one column at a time. Fix the variable order — $(A, B, x)$, with $A$ the most significant — so every row of the detector table carries its minterm index $m = 4A + 2B + x$, from $m_0$ to $m_7$. Then scan a next-state column and list the rows in which it reads 1: that list IS the function, because one column of a state table is nothing but a truth table of one Boolean function of three variables. The detector conceals three such functions side by side, and each takes a minute to extract.' },
  { kind: 'derivation', title: 'Reading the detector’s three functions off the table', statement: 'Treat each output column of the 8-row state table as a standalone truth table over $(A, B, x)$ and read its 1s as a minterm list.', steps: [
    { label: 'Fix the addresses', formula: 'm = 4A + 2B + x', explanation: 'With the order $(A, B, x)$ pinned and weights 4, 2, 1, each row — present state $AB$ with input $x$ — owns a minterm index, exactly as in chapter 2’s truth tables.' },
    { label: 'Read the A column', formula: 'A(t+1) = \\Sigma m(3,7)', explanation: 'The next-state column of flip-flop $A$ holds 1 only in the two rows with $B = 1$ and $x = 1$: rows $(0,1,1)$ and $(1,1,1)$, the minterms $m_3$ and $m_7$.' },
    { label: 'Read the B column', formula: 'B(t+1) = \\Sigma m(1,3,5,7)', explanation: 'Flip-flop $B$ steps to 1 in every row with $x = 1$, whatever $A$ and $B$ hold — all four odd-numbered minterms light up.' },
    { label: 'Read the output column', formula: 'y = \\Sigma m(3,7)', explanation: 'The output fires on exactly the two rows that promoted $A$ — the same pair $m_3, m_7$ — which is the algebraic echo of the shared gate.' },
  ], result: 'Three columns, three functions over $(A, B, x)$: $A(t+1) = \\Sigma m(3,7)$, $B(t+1) = \\Sigma m(1,3,5,7)$ and $y = \\Sigma m(3,7)$.' },
  { kind: 'para', text: 'Minterm lists are the raw, honest form; simplification is where the wiring reappears. Expand the pair for $A$: $A\'Bx + ABx = Bx(A\' + A) = xB$ — the two minterms differ only in $A$, so $A$ drops away, the adjacent-pair law of chapter 3 seen in algebraic clothing (the maps themselves are drawn when this machine is re-encoded later in the lesson). The list for $B$ collapses much further: $B(t+1) = x$ — a one-literal next-state function, an entire column of table compressed into a single wire, which is why the circuit panel needed no gate at all on that path. And the output list repeats the first pair: $y = xB$. Notice the census shape of the three lists — two, four and two minterms — and that the busiest function is the one answering to the input alone.' },
  { kind: 'equation', latex: "A(t+1) = \\Sigma m(3,7) = A'Bx + ABx = xB", note: 'Two minterms that differ only in $A$: the shared literals $x$ and $B$ survive, and the function is the wired $D_A$.' },
  { kind: 'equation', latex: 'B(t+1) = \\Sigma m(1,3,5,7) = x', note: 'A one-literal next-state function: the whole column is the input wire itself — no gate on this path.' },
  { kind: 'equation', latex: 'y = \\Sigma m(3,7) = xB = D_A', note: 'The same function that feeds the D input of A: one gate, two jobs, now written as an equation.' },
  { kind: 'callout', tone: 'insight', title: 'The D flip-flop shortcut', text: 'Substitute nothing, look up nothing: for a D machine the state equation IS the input function, because the D law of lesson 6.1 says $Q(t+1) = D$ outright. The next-state columns of the table are therefore the D inputs themselves — no excitation table ever opens on this route, and the analysis of a D-flip-flop machine is one step long. The shortcut is a property of the D flip-flop’s transparency: D never consults the present state. The next machine withdraws the shortcut and shows the honest JK route — characteristic equation, substitution, simplification.' },
  { kind: 'formula', name: 'The D shortcut (state equation = input function)', latex: 'A(t+1) = D_A, \\quad B(t+1) = D_B', note: 'With D flip-flops the next-state columns ARE the excitation. On the detector: $A(t+1) = D_A = xB$ and $B(t+1) = D_B = x$, straight off the wiring.' },
  { kind: 'para', text: 'Two more readings of this algebra. First, the identity $y = D_A$ promotes the wiring economy to a theorem: the output function and flip-flop A’s next-state function are the same function, so the machine announces with the very gate it remembers by — the schematic showed one gate doing two jobs, and now the equations assert it. Second, the state equations are the meeting point of analysis and design. Chapter 4’s procedure ended at Boolean equations for memoryless machines; lesson 6.4 will derive equations like these from a state table on purpose. Here we ran the route backwards — wiring to table to algebra — and arrived at the same three lines a designer would have started from: $A(t+1) = xB$, $B(t+1) = x$, $y = xB$. Three lines: the smallest complete description of the detector’s logic.' },
  { kind: 'callout', tone: 'warn', title: 'The clock is the unit of time', text: 'A common slip reads $A(t+1)$ as "one second later", or as arithmetic — "A plus 1". Neither. The variable $t$ counts clock pulses: $A(t+1)$ is the entire next-state value of the flip-flop named A, one pulse after the present snapshot. Whether the clock ticks in nanoseconds or once an hour, the equation is the same — behaviour is indexed by pulse number, not by wall time. And $A(t+2)$, should you ever meet it, simply means "apply the equation twice."' },
  // ------------------------------------------------------------------ section 5
  { kind: 'heading', text: 'The JK exercise: the XOR machine' },
  { kind: 'para', text: 'The D shortcut deserves an honest test on a machine that cannot use it. Our second machine keeps the frame of the first — two flip-flops $A$ and $B$, one input $x$ — but the pair are JK flip-flops, wired by $J_A = K_A = x$ and $J_B = K_B = A$. No output gate is attached this time: the machine’s whole business is its state walk, which suits the exercise, because the task is precisely to predict that walk from the wiring alone. (The two-letter names $J_A$, $K_A$, $J_B$, $K_B$ get their full story in the next section; for now read them as "the J and K inputs of flip-flop A" and "of flip-flop B".)' },
  { kind: 'para', text: 'Intuition before algebra. Whenever a JK flip-flop receives the same value on both pins, it behaves as a T flip-flop with $T$ set to that shared value — the $J = K = T$ conversion of lesson 6.1’s census, whose law is $Q(t+1) = T \\oplus Q$. Both of our flip-flops are wired exactly that way, so the toggle reading is immediate: flip-flop A toggles on every pulse with $x = 1$, and flip-flop B toggles on every pulse with $A = 1$. The machine is a toggle chain — $x$ commands A, and A commands B. If you now suspect that exclusive-OR is about to appear, you are reading ahead of the algebra, and correctly.' },
  { kind: 'formula', name: 'JK characteristic equation — the analysis engine', latex: "Q(t+1) = JQ' + K'Q", note: 'The engine-verified law of lesson 6.1, checked on all 8/8 rows of the JK characteristic table. Analysis of a JK machine is substitution into this equation: the input functions supply $J$ and $K$, and the state equation falls out.' },
  { kind: 'example', title: 'Illustration 2. Derive the state equations of the XOR machine from its input functions', steps: [
    'Take flip-flop A. Its inputs are $J = J_A = x$ and $K = K_A = x$, and its present state is $Q = A$. Substituting into the JK characteristic equation gives $A(t+1) = J_A A\' + K_A\' A = xA\' + x\'A$.',
    'So, recognize the shape: $xA\' + x\'A$ is 1 exactly when $x$ and $A$ disagree — the exclusive-OR. The state equation is $A(t+1) = x \\oplus A$, and as a minterm list over $(A, B, x)$ the 1s are the two cells with $x = 1, A = 0$ — $m_1, m_3$ — plus the two with $x = 0, A = 1$ — $m_4, m_6$ — giving $\\Sigma m(1,3,4,6)$, with $B$ absent from the function entirely.',
    'Now, flip-flop B: $J = J_B = A$ and $K = K_B = A$ with $Q = B$, so $B(t+1) = AB\' + A\'B = A \\oplus B$; the 1s are the four cells where $A$ and $B$ differ — $m_2, m_3$ with $A = 0, B = 1$, and $m_4, m_5$ with $A = 1, B = 0$ — giving $\\Sigma m(2,3,4,5)$, with $x$ absent.',
    'Check one row before trusting the algebra. Present state $AB = 10$ with $x = 0$: $A(t+1) = 0 \\oplus 1 = 1$ and $B(t+1) = 1 \\oplus 0 = 1$, so the next state is $11$ — and the toggle reading agrees: $x = 0$, so A holds; $A = 1$, so B flips.',
    'Hence the state equations of the machine are $A(t+1) = x \\oplus A$ and $B(t+1) = A \\oplus B$ — two difference detectors in a chain: A reports whether the input disagrees with A, B reports whether A disagrees with B.',
  ], answer: '$A(t+1) = x \\oplus A = \\Sigma m(1,3,4,6)$ and $B(t+1) = A \\oplus B = \\Sigma m(2,3,4,5)$.' },
  { kind: 'table', caption: 'The XOR machine’s state table, all 8 rows: under $x = 1$ the four states run one closed tour; under $x = 0$ the graph splits into two parked states and one swapping pair.', head: ['Present $AB$', '$x$', 'Next $AB$'], rows: [
    ['00', '0', '00'], ['00', '1', '10'],
    ['01', '0', '01'], ['01', '1', '11'],
    ['10', '0', '11'], ['10', '1', '01'],
    ['11', '0', '10'], ['11', '1', '00'],
  ] },
  { kind: 'para', text: 'Hold $x = 1$ from reset $00$ and read the table as a walk: $00 \\to 10 \\to 01 \\to 11 \\to 00$ — a closed tour through all four states, home again after exactly four pulses. The walk has a rhythm worth hearing aloud. With $x = 1$ the first equation collapses to $A(t+1) = A\'$ — flip-flop A becomes a mirror, complementing itself every pulse — while the second, $B(t+1) = A \\oplus B$, flips B exactly when the present A is 1. So the four hops alternate between single and double flips: $00 \\to 10$ (A flips, B holds, because A was 0), $10 \\to 01$ (both flip, because A was 1), $01 \\to 11$ (A flips, B holds), $11 \\to 00$ (both flip). On the square of states — the Gray square of chapter 3 — the tour steps along an edge, cuts a diagonal, steps along an edge, cuts the other diagonal: a reflected walk that visits every vertex exactly once before closing. No state is absorbing, and — unlike the detector — no state is unreachable either: the tour from 00 reaches all four, so there are no don’t-care rows to harvest here.' },
  { kind: 'para', text: 'Drop $x$ to 0 and the tour dissolves. The equations become $A(t+1) = 0 \\oplus A = A$ — a mirror with no command: A freezes — and $B(t+1) = A \\oplus B$, which still flips B whenever A is 1. Read the consequences straight off the table: 00 and 01, the states with $A = 0$, sit on self-loops, parked; the pair 10 and 11, the states with $A = 1$, exchange — 10 to 11 on one pulse, straight back on the next, a two-state shuttle. The $x = 0$ graph therefore falls into three disconnected pieces: two parked states and one swapping pair, with no edge leading from any piece into another while $x$ stays 0. The census of the two regimes is the sharpest way to say it: $x = 1$ welds all four states into a single closed 4-cycle, while $x = 0$ splits them into loops and a shuttle. One input bit selects between one society and three hermitages — same wiring, opposite social lives.' },
  { kind: 'figure', caption: 'The XOR machine’s two regimes. Left: with $x = 1$ the states run one closed tour, $00 \\to 10 \\to 01 \\to 11 \\to 00$, period four. Right: with $x = 0$ the graph splits — 00 and 01 park on self-loops while 10 and 11 exchange. No output gate is wired on this machine, so the edges carry the input value alone.', svg: dld62XorCycleSvg() },
  { kind: 'para', text: 'Why does exclusive-OR keep surfacing? Lesson 4.5’s census of the primitives catalogued the gate’s character once and for all: a difference detector, 1 exactly when its inputs differ. This machine promotes that character to state — each flip-flop stores the running difference between its commander and itself: A holds the verdict on whether $x$ has been disagreeing, B the verdict on whether A has. Even the minterm lists wear the fingerprint: $\\Sigma m(1,3,4,6)$ is the checkerboard — 1 on every cell where $x$ and $A$ disagree, with B’s dimension untouched — and $\\Sigma m(2,3,4,5)$ is the same pattern woven from $A$ and $B$. Checkerboards refuse chapter 3’s pair-grouping craft, because no two adjacent cells share the pattern; that is why these state equations are already minimal — XOR is its own simplest form. The thread continues into lesson 6.4, whose reflected-Gray counter flips exactly one bit per step, and one-bit-flipping is precisely what $\\oplus$ does.' },
  { kind: 'callout', tone: 'exam', title: 'The substitution drill', text: 'GATE’s Digital Logic section leans on this exact move: given a JK (or SR, or T) machine’s input functions, produce the state equation — or run the conversion backwards from a target behaviour, the family lesson 6.1 exercised. The drill never changes: write the characteristic equation $Q(t+1) = JQ\' + K\'Q$, substitute the input functions, simplify, and recognize the shapes — $xA\' + x\'A$ is $x \\oplus A$, and $J = K$ always means toggling. Train the eye until the checkerboard $\\Sigma m(1,3,4,6)$ and its cousin $\\Sigma m(2,3,4,5)$ are names you know on sight, the way $\\Sigma m(3,7) = xB$ already is.' },
  // ------------------------------------------------------------------ section 6
  { kind: 'heading', text: 'Flip-flop input functions and the two-letter convention' },
  { kind: 'para', text: 'Every clocked sequential circuit divides into two parts: the memory elements — the storage-register idea of chapter 1, now disciplined by a clock — and the combinational wiring around them, the subject of chapters 2 through 5. The wiring does two jobs. The part that computes the external outputs we have already named and used: the output functions, like $y = xB$. The part that computes the signals delivered to the flip-flop pins has its own name: the **flip-flop input functions** (older texts say input equations), and our two machines have now exhibited all of them — the detector’s $D_A = xB$ and $D_B = x$, and the XOR machine’s $J_A = K_A = x$ and $J_B = K_B = A$. Taken together — the flip-flop types, the input functions and the output functions — they are a complete algebraic description of a logic diagram: enough to draw a circuit you have never seen, gate for gate, and enough to check one you have.' },
  { kind: 'para', text: 'The naming convention deserves its own moment, because it is doing quiet structural work. A flip-flop input variable is designated by two letters: the first names the input, the second names the flip-flop. In $D_A$, the D is the pin — the data input of a D flip-flop — and the A is the chip: the flip-flop we have been calling A all along. In $J_A$ and $K_A$ the letters J and K pick out the two pins of flip-flop A’s pair; in $J_B$ and $K_B$, the same pins on flip-flop B. Read each pair as ONE symbol, never as a product: $J_A$ is not $J$ times $A$. When we mean a product we juxtapose the letters or write the dot, as in $xB$ — and a name-set like $J_B = K_B = A$ then reads aloud as wiring: "the J and K pins of flip-flop B are wired to the state variable A."' },
  { kind: 'para', text: 'Why input first, flip-flop second? The surface reason is reading order: you ask of a wire "which pin? — J; of which flip-flop? — A", and the name answers in the order you asked. The deeper reason is that the second letter already holds a full-time job: the Q output of flip-flop A IS the state variable $A$ that fills our tables, equations and diagrams. By naming each input after its flip-flop, the convention welds the wiring alphabet to the state alphabet — every two-letter name tells you which memory cell the wire serves, and every state letter on a right-hand side tells you which memory cell the wire listens to. On the XOR machine, $J_B = K_B = A$ announces in one line that flip-flop B listens to A and to nothing else — no $x$, no $B$. The detector’s $D_A = xB$ says flip-flop A listens to the input and to B. The wiring documentation writes itself.' },
  { kind: 'figure', caption: 'The two-letter convention on the XOR machine’s wiring. The driver box delivers $J_A = K_A = x$ to flip-flop A; the state variable A (green) fans back to the second driver, which delivers $J_B = K_B = A$ to flip-flop B. Pin letter first, flip-flop letter second — each pair is one symbol.', svg: dld62TwoLetterSvg() },
  { kind: 'para', text: 'The input functions are the algebraic form of a logic diagram, and the translation runs both ways. From equations to diagram — the direction design will use in lesson 6.4 — you draw one box per flip-flop labelled with its letter, draw the gate each right-hand side describes, and wire each output to the pin named by the two-letter variable: $D_A = xB$ becomes one AND gate feeding A’s D pin, and $D_B = x$ becomes a bare wire. From diagram to equations — the analysis direction — you trace every wire entering a flip-flop pin, name it by the convention, and read off the driving expression. The wiring panel above is the XOR machine rebuilt from its four input functions alone; the detector’s circuit panel earlier in this lesson is that machine rebuilt from its three. Neither drawing contains one symbol the equations did not already hold — the round-trip proof that the algebraic form loses nothing.' },
  { kind: 'list', marker: 'disc', items: [
    'From the input functions plus the characteristic equations, the state equations follow by substitution — Illustration 2 did it for the XOR machine.',
    'From the state equations, the state table follows by evaluating all $2^m$ state rows against all input columns — the census law of this lesson’s opening, run forwards.',
    'From the state table, the state diagram follows by drawing — the detector’s eight edges were drawn exactly that way.',
    'From any of the four forms, the others can be rebuilt: diagram, table, equations, input functions — four costumes, one machine.',
  ] },
  { kind: 'para', text: 'So the algebraic form is complete — and complete has a precise meaning here: nothing about the circuit’s logical behaviour is missing from it. What it deliberately omits is everything physical: placement, wire lengths, propagation delays, the clock distribution. Those belong to implementation, and forgetting them is what makes the description checkable, portable and simulatable. One behavioural question the equations do answer, differently for different wirings, is where the output lives. Every machine in this lesson that has an output at all computes it from the present state AND the present input together — $y = xB$ consults both. That property has a name, the Mealy character, and its alternative — output from the state alone, the Moore character — trades a clock of latency for cleaner timing. Giving the pair their names, and watching what changes when our own detector is re-encoded from one to the other, is the work of the next section; beyond it, chapter 7 assembles whole registers from flip-flops plus wiring described exactly this way.' },
]

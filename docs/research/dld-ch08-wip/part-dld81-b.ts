import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 8.1 — part B (spec sections 4-5, plus the bridge into the oscillation
// witness): the SR latch read as a fundamental-mode circuit — the excitation
// Y = S + R'y, the engine's stability census with the double-stable memory
// column, and Illustration 2, the memory law pulse walk; then the gated D
// latch at async level — Y = DE + yE', the 8-row census with the write/hold
// split, 7.1's mux law reappearing without a clock. CS RUN 31 swarm.
// Carries the two part-B SVG builders:
//   dld81GatedDLatchSvg — the eight-total-state census table, write and hold
//     regimes tinted apart, stable Y cells circled (section 5);
//   dld81OscillatorSvg — the y = NOT y square wave at the loop-delay period
//     (placed at the section-6 bridge that closes this part).
// Parts a/c import nothing from here; they only CALL these builders.
// ---------------------------------------------------------------------------

export function dld81GatedDLatchSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 660 478" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The gated D latch fundamental-mode census drawn as an eight-row table with columns D, E, y, the excitation Y = DE + yE prime, and a verdict. Green rows hold: with E = 0 the excitation is Y = y, so both rows are stable and D is a don't-care. Blue rows write: with E = 1 the excitation is Y = D, so the cell either lands on D or pulls toward it. Six of the eight total states are stable; the two unsettled cells are the writes against the held bit. Stable Y values are circled.">`
  s += `<text x="330" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the gated-D latch census — the eight total states of Y = DE + yE′</text>`
  // the write/hold split, stated as the two regime pills
  s += `<rect x="44" y="42" width="270" height="22" rx="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.2"></rect>`
  s += `<text x="179" y="57" text-anchor="middle" font-size="10.5" fill="${ink}" ${halo}>E = 0 → hold: Y = y — the loop keeps its bit</text>`
  s += `<rect x="330" y="42" width="286" height="22" rx="11" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"></rect>`
  s += `<text x="473" y="57" text-anchor="middle" font-size="10.5" fill="${ink}" ${halo}>E = 1 → write: Y = D — the loop takes the bit</text>`
  // header row
  s += `<rect x="44" y="82" width="592" height="24" fill="${ink}" fill-opacity="0.06"></rect>`
  s += `<text x="78" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>D</text>`
  s += `<text x="146" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>E</text>`
  s += `<text x="214" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>y</text>`
  s += `<text x="294" y="98" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>Y = DE + yE′</text>`
  s += `<text x="350" y="98" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>what the loop does</text>`
  // the eight total states, hold rows tinted green, write rows tinted blue
  const rows = [
    { d: '0', e: '0', y: '0', Y: '0', stable: true, verdict: 'hold — still at 0' },
    { d: '0', e: '0', y: '1', Y: '1', stable: true, verdict: 'hold — still at 1' },
    { d: '0', e: '1', y: '0', Y: '0', stable: true, verdict: 'write 0 lands — already at 0' },
    { d: '0', e: '1', y: '1', Y: '0', stable: false, verdict: 'write 0 pulls the bit down: 1 → 0' },
    { d: '1', e: '0', y: '0', Y: '0', stable: true, verdict: 'hold — still at 0' },
    { d: '1', e: '0', y: '1', Y: '1', stable: true, verdict: 'hold — still at 1' },
    { d: '1', e: '1', y: '0', Y: '1', stable: false, verdict: 'write 1 pulls the bit up: 0 → 1' },
    { d: '1', e: '1', y: '1', Y: '1', stable: true, verdict: 'write 1 lands — already at 1' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const top = 106 + 40 * i
    const cy = top + 20
    const base = cy + 4
    if (r.e === '0') {
      s += `<rect x="44" y="${top}" width="592" height="40" fill="${success}" fill-opacity="0.07"></rect>`
    } else {
      s += `<rect x="44" y="${top}" width="592" height="40" fill="${accent}" fill-opacity="0.07"></rect>`
    }
    s += `<text x="38" y="${base}" text-anchor="end" font-size="10" fill="${muted}" ${halo}>${i + 1}</text>`
    s += `<text x="78" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.d}</text>`
    s += `<text x="146" y="${base}" text-anchor="middle" font-size="12" font-weight="600" fill="${r.e === '0' ? success : accent}" ${halo}>${r.e}</text>`
    s += `<text x="214" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.y}</text>`
    if (r.stable) {
      s += `<circle cx="294" cy="${cy}" r="12.5" fill="none" stroke="${accent2}" stroke-width="1.6"></circle>`
      s += `<text x="294" y="${base}" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${r.Y}</text>`
      s += `<text x="350" y="${base}" font-size="11" fill="${ink}" ${halo}>${r.verdict}</text>`
    } else {
      s += `<text x="294" y="${base}" text-anchor="middle" font-size="12" font-weight="600" fill="${warn}" ${halo}>${r.Y}</text>`
      s += `<text x="350" y="${base}" font-size="11" font-weight="600" fill="${warn}" ${halo}>${r.verdict}</text>`
    }
  }
  // grid: column separators, row boundaries, outer frame
  const cols = [112, 180, 248, 340]
  for (const cx of cols) {
    s += `<line x1="${cx}" y1="82" x2="${cx}" y2="426" stroke="${grid}" stroke-width="0.7"></line>`
  }
  for (let i = 0; i <= 8; i++) {
    const y = 106 + 40 * i
    s += `<line x1="44" y1="${y}" x2="636" y2="${y}" stroke="${grid}" stroke-width="0.7"></line>`
  }
  s += `<rect x="44" y="82" width="592" height="344" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  // footnotes
  s += `<text x="330" y="448" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>circled = stable (Y = y): six of eight cells settle — the two unsettled ones sit in the write columns</text>`
  s += `<text x="330" y="466" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>while E = 0 the D column is a don’t-care: rows 1 and 5 agree, rows 2 and 6 agree</text>`
  s += `</svg>`
  return s
}

export function dld81OscillatorSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 660 350" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The oscillation witness: a single loop whose excitation is Y = x y prime with the input x held at 1, so Y = NOT y at every instant. The input x is a flat amber line at 1. The secondary y is a blue square wave toggling once at every loop delay: low, high, low, high across delays 0 to 8, with red dots marking the eight toggle instants. One full period spans two loop delays, 2 times delta t. The excitation Y, in violet, is the exact complement of y. No cell of the census is stable, so the loop complements itself forever.">`
  s += `<text x="330" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the oscillation witness — the excitation Y = xy′ held at x = 1</text>`
  s += `<text x="330" y="48" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the census has no stable cell: after every loop delay Δt the secondary complements itself once</text>`
  // shared x-grid: one column per loop delay elapsed, 0..8
  for (let k = 0; k <= 8; k++) {
    const gx = 100 + 60 * k
    s += `<line x1="${gx}" y1="64" x2="${gx}" y2="292" stroke="${grid}" stroke-width="0.7"></line>`
  }
  // input trace: x held at 1
  s += `<text x="92" y="92" text-anchor="end" font-size="12" font-weight="600" fill="${warn}" ${halo}>x = 1</text>`
  s += `<line x1="100" y1="88" x2="580" y2="88" stroke="${warn}" stroke-width="1.8"></line>`
  // one full period bracket, between two rising edges of y
  s += `<line x1="160" y1="134" x2="280" y2="134" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="160" y1="130" x2="160" y2="138" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="280" y1="130" x2="280" y2="138" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<text x="220" y="127" text-anchor="middle" font-size="9.5" font-weight="600" fill="${accent}" ${halo}>one period = 2Δt</text>`
  // secondary trace: the square wave y, toggling once per delay
  s += `<text x="92" y="172" text-anchor="end" font-size="12" font-weight="600" fill="${accent}" ${halo}>y</text>`
  s += `<path d="M 100 186 H 160 V 152 H 220 V 186 H 280 V 152 H 340 V 186 H 400 V 152 H 460 V 186 H 520 V 152 H 580 V 186" fill="none" stroke="${accent}" stroke-width="2"></path>`
  for (let k = 1; k <= 8; k++) {
    s += `<circle cx="${100 + 60 * k}" cy="169" r="3.2" fill="${danger}"></circle>`
  }
  // the corridor between the two traces, with one instant marked
  s += `<text x="360" y="216" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Y = y′ at every instant — and after each delay Δt the loop copies Y into y</text>`
  s += `<line x1="160" y1="186" x2="160" y2="240" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  // excitation trace: Y = y′, the exact complement
  s += `<text x="92" y="260" text-anchor="end" font-size="12" font-weight="600" fill="${accent2}" ${halo}>Y = y′</text>`
  s += `<path d="M 100 240 H 160 V 274 H 220 V 240 H 280 V 274 H 340 V 240 H 400 V 274 H 460 V 240 H 520 V 274 H 580 V 240" fill="none" stroke="${accent2}" stroke-width="2"></path>`
  // loop-delay indices under the grid
  for (let k = 0; k <= 8; k++) {
    s += `<text x="${100 + 60 * k}" y="300" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="340" y="318" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>loop delays elapsed — the loop oscillates at the gate-delay period</text>`
  s += `<text x="330" y="338" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>6.1’s race-around with the clock stripped away — the loop cannot stop</text>`
  s += `</svg>`
  return s
}

export const blocks81b: Block[] = [
  // ============ SECTION 4 — the SR latch as a fundamental-mode circuit ============
  { kind: 'heading', text: 'The SR latch as a fundamental-mode circuit' },
  { kind: 'para', text: "The machinery is now on the bench — excitation, secondary, total state, and the fundamental-mode contract of Section 3 — and it deserves a worthy first customer: the oldest circuit in this book. Take the SR latch of 6.1, refuse to remember that chapters 6 and 7 ever clocked it, and ask the async question plainly: what does the loop compute? Section 1’s block diagram says how to find out. Open the feedback path and name the two signals the opening creates — the excitation $Y$, which the combinational residue computes from the inputs and the loop’s present value, and the secondary $y$, which the loop presently holds — then write one equation. For the latch that equation has been on file since 6.1: the characteristic equation $Q(t+1) = S + R'Q$, derived on the six legal rows of the cross-coupled pair. The async reading simply retimes it — the clocked promise “the state after the next pulse” becomes the feedback promise “the value the loop computes now, delivered to $y$ after the loop delay $\\Delta t$”:" },
  { kind: 'equation', latex: "Y = S + R'y", note: "The SR-latch excitation in the single-output idealization: one feedback loop, one excitation variable, one secondary. The right side is 6.1’s characteristic equation wearing async clothes — it no longer promises the state after the next clock pulse; it promises the value the feedback logic is computing right now, which the secondary receives after the loop delay $\\Delta t$." },
  { kind: 'para', text: "The name single-output idealization must be paid for honestly before the census earns anything. The physical latch of 6.1 was a *cross-coupled pair* — two gates, two outputs, $Q$ and $Q'$, each feeding the other — and our model tracks only one of the two loops, promoting $Q$ to the secondary $y$ and declining to see the second output at all. On every legal input, where $SR = 0$, the idealization and the wired pair agree cell for cell, which is exactly why 6.1 could use the one-line law in the first place. On the forbidden input $S = R = 1$ they will disagree — the silicon does something the one-loop model cannot even express — and when the census reaches that column we will flag the disagreement rather than hide it. This is the honest shape of modelling: a smaller machine that agrees where it is used and confesses where it is not." },
  { kind: 'para', text: "Now take the census. The input vector $(S, R)$ prices four columns, the single secondary prices two rows, and Section 2’s law totals the census at $2^2 \\times 2^1 = 8$ total states — the same bill the gated D latch will pay in the next section, because steering gates spend inputs, not loops. Each cell holds one number, the excitation $Y$ evaluated at that column and row, and the reading rule is Section 2’s definition of stability: the cell is stable iff $Y = y$. Column by column: in $(S,R) = (0,0)$ the equation collapses to $Y = y$ on both rows, so both cells are stable — the memory column. In $(1,0)$ the excitation reads $Y = 1 + y = 1$ on both rows: the $y = 0$ cell rises, the $y = 1$ cell rests, and the whole column settles at $y = 1$ — set. In $(0,1)$ the excitation reads $Y = 0 + 0 \\cdot y = 0$ on both rows, and the column settles at $y = 0$ — clear." },
  { kind: 'table', caption: "The SR-latch fundamental-mode census — the excitation $Y = S + R'y$ evaluated over four input columns against two secondary rows. Bold cells are stable ($Y = y$) — the cells a flow table circles. Column $(S,R) = (0,0)$ is the only one holding two stable cells, which is why it is the memory column; the $(1,1)$ column’s verdict belongs to the idealization alone, as the next paragraph confesses.", head: ['Secondary', '$(S,R) = (0,0)$', '$(S,R) = (0,1)$', '$(S,R) = (1,0)$', '$(S,R) = (1,1)$'], rows: [
    ['$y = 0$', '**$Y = 0$ — stable**', '$Y = 0$ — stable', '$Y = 1$ — rises', '$Y = 1$ — rises'],
    ['$y = 1$', '**$Y = 1$ — stable**', '$Y = 0$ — falls', '**$Y = 1$ — stable**', '**$Y = 1$ — stable**'],
    ['column verdict', 'two stable cells — memory', 'settles at $y = 0$ — clear', 'settles at $y = 1$ — set', 'settles at $y = 1$ — the forbidden pair lives in the two-output model'],
  ] },
  { kind: 'para', text: "The fourth column is where the idealization pays its debt. Evaluated as written, the excitation at $(1,1)$ reads $Y = 1 + 0 \\cdot y = 1$, so the census settles at $y = 1$ — that is the number the engine verified and the table prints. But the wired pair does no such thing. With both inputs asserted, the cross-coupled NOR pair drives *both* outputs to 0 — complementarity, the very thing $Q$ and $Q'$ were named for, is broken — which is 6.1’s forbidden pair returning in async dress. And the danger is not the column itself but the exit: when both inputs drop together toward $(0,0)$, which gate releases first decides which memory the latch recovers into, and that is settled by propagation delays, not by logic — a race, and 8.2’s whole subject. This is why 6.1 banned the input outright: the single-output census can print a verdict, but the two-output silicon cannot keep the promise. Flow-table stability questions are repeat marks in the GATE examination’s Digital Logic section, and the examiner’s favourite cell is this one — the column that is stable only in the model." },
  { kind: 'para', text: "Set the forbidden column aside and read what remains, because the honest headline of this census is the first column. In $(S,R) = (0,0)$ the excitation degenerates to $Y = y$: the loop’s next value is its present value, which is the definition of stillness. Pulse the set input — walk the column to $(1,0)$ for a moment — and the excitation reads $Y = 1$; the loop rises within one $\\Delta t$. Return the input to $(0,0)$ and the excitation becomes $Y = y$ again, with $y = 1$ now — the loop settles into the *other* stable cell of the same column and stays there. No clock was consulted at any point of that walk. The realization deserves to be said slowly: chapters 6 and 7 never used the clock to hold bits — the hold path of every register in 7.1 was a wire from $Q$ back around the mux, this very loop, one level down. The clock’s job was never storage; it was scheduling — deciding *when* the loop was allowed to listen. Illustration 2 walks the pulse and watches the bit survive." },
  { kind: 'example', title: 'Illustration 2. The memory law pulse walk — set, release, and the bit survives', steps: [
    "Take the latch resting in the hold column at $(S,R) = (0,0)$ with $y = 0$. The census cell reads $Y = 0 + 1 \\cdot 0 = 0$, so $Y = y$ and the loop is still: a stable total state.",
    "Now pulse the set input: the column moves to $(S,R) = (1,0)$ and the excitation jumps to $Y = 1 + 1 \\cdot y = 1$ on both rows — the whole column pulls toward 1, exactly as the engine’s census records.",
    "So, after one loop delay $\\Delta t$, the secondary catches up: $y \\leftarrow Y = 1$. The cell now occupied — column $(1,0)$, row $y = 1$ — reads $Y = 1 = y$: stable. The set has landed, one $\\Delta t$ after the input moved, and no clock pulse was needed.",
    "Now release the input: the environment walks the column back to $(S,R) = (0,0)$, and the excitation becomes $Y = 0 + 1 \\cdot 1 = 1$. The cell — hold column, row $y = 1$ — reads $Y = y$: stable again. The bit survived the input’s departure.",
    "Check the timing ledger: one $\\Delta t$ was spent on the write, none on the hold. The only quantity that mattered was the loop delay — a property of the gate family (1.7’s census of families), not of any schedule.",
    "Hence the memory law at async level: pulse through $(1,0)$, return to $(0,0)$, and the loop holds $y = 1$ until someone pulses the clear column $(0,1)$. The engine pinned both halves — the pulse drives $Y = 1$, the return keeps $Y = y$.",
  ], answer: "One pulse, one return, and the excitation reads $Y = 1$ then $Y = y$: the written bit is held by feedback alone — no clock anywhere in the story." },
  { kind: 'callout', tone: 'theorem', title: 'The memory law at async level', text: "In the hold column $(S,R) = (0,0)$ the SR excitation collapses to $Y = y$ — stillness, by definition. The census’s two stable cells in that column are two different memories: $y = 0$ and $y = 1$ both satisfy $Y = y$, so one column stores one bit with no clock and no schedule. What chapters 6 and 7 called flip-flop storage was always this column — the clocked circuits wrapped a scheduler around it, and the wrapper was so successful that the storage underneath was nearly forgotten. Fundamental mode removes the wrapper and the storage stands alone: hold is not something a clocked circuit does for a latch; it is what the latch is." },

  // ============ SECTION 5 — the gated D latch at async level ============
  { kind: 'heading', text: 'The gated D latch at async level' },
  { kind: 'para', text: "6.1 met the forbidden column and cured it with steering: the gated D latch never lets the SR pair see both inputs at once. Two gates stand in front of the pair — $S = DE$ and $R = D'E$, the enable $E$ opening exactly one door and the input $D$ deciding which — so the product $S \\cdot R = DE \\cdot D'E = 0$ structurally, on every input, without a promise from anyone. Run the steered circuit through the async machinery now. The input vector $(D, E)$ prices four columns and the single secondary prices two rows: Section 2’s census law totals $2^2 \\times 2^1 = 8$ total states — the same bill as the bare latch, because the steering gates spent two input pins and no new loop. What the machinery wants is the excitation, and it comes cheap: substitute the steering into the SR law and simplify." },
  { kind: 'derivation', title: 'From the steering gates to the gated-D excitation', statement: "Feed the steering $S = DE$, $R = D'E$ into the SR excitation $Y = S + R'y$ and simplify: the gated D latch’s fundamental-mode excitation falls out in three moves, and the latch’s two regimes are visible in the algebra before any table is drawn.", steps: [
    { label: 'Substitute the steering', formula: "Y = DE + (D'E)'\\,y", explanation: "The enable gates both doors. With $E = 0$ neither door opens; with $E = 1$ exactly one of $D$ and $D'$ is presented, so the pair can never see $S = R = 1$ — the forbidden column is unreachable by wiring, not by promise." },
    { label: 'Open the complement', formula: "Y = DE + (D + E')\\,y = DE + Dy + E'y", explanation: "De Morgan on $(D'E)' = D + E'$: the held bit now enters through two separate terms — one carrying the input’s level, one carrying the loop’s." },
    { label: 'Absorb the covered term', formula: "Y = DE + E'y", explanation: "The middle term $Dy$ is covered by its neighbours: whenever $D = y = 1$, either $E = 1$ makes $DE = 1$, or $E = 0$ makes $E'y = 1$ — the same covering argument 3.1’s map readings traded on, done here in one line." },
  ], result: "$Y = DE + yE'$ — the gated-D excitation: one term per regime, the enable selecting between writing the input and holding the loop." },
  { kind: 'formula', name: 'The gated-D excitation law', latex: "Y = DE + yE'", note: "Two regimes, two terms: $E = 1$ forces $Y = D$ — the write; $E = 0$ forces $Y = y$ — the hold. The engine verified all eight total states of this excitation; the census below prints every one, and the figure draws the split." },
  { kind: 'para', text: "Read the census the way the engine did, regime by regime. The enabled columns write: at $(D,E) = (0,1)$ the excitation reads $Y = 0$ on both rows, so the column settles at $y = 0$; at $(1,1)$ it reads $Y = 1$ on both rows and settles at $y = 1$ — in both cases the loop takes the input, which is the whole meaning of “writes $D$”. The disabled columns hold: at $(D,E) = (0,0)$ and $(1,0)$ alike the excitation is $Y = y$, four stable cells in a row-pair, and the $D$ column is a don’t-care — rows 1 and 5 of the figure read identically, rows 2 and 6 read identically, because while $E = 0$ the input is simply not wired to anything the loop can see. Six of the eight total states are stable; the two unsettled cells are exactly the writes against the held bit — row 4, writing 0 over a held 1, and row 7, writing 1 over a held 0 — and each pulls toward the value being written. And where the SR census needed a confession, this one needs none: the steering gates spent themselves making the dangerous column unreachable, so no cell of this census is forbidden." },
  { kind: 'figure', caption: "The gated-D latch census — all eight total states of the excitation $Y = DE + yE'$. Green rows hold ($E = 0$: $Y = y$, four stable cells); blue rows write ($E = 1$: $Y = D$, the cell either lands on $D$ or pulls toward it). Stable $Y$ values are circled; the two unsettled rows are the writes against the held bit, each pulling toward the written value. While $E = 0$ the $D$ column is a don’t-care — rows 1 and 5 agree, rows 2 and 6 agree.", svg: dld81GatedDLatchSvg() },
  { kind: 'para', text: "Now read the excitation as a multiplexer: $Y = E \\cdot D + E' \\cdot y$. Chapter 7 opened with this exact equation. 7.1’s parallel-load law, $d = L \\cdot I + L' \\cdot Q$, wired a 2-to-1 mux ahead of every flip-flop in the register — the select line choosing between the input bus and the held bit, verified row by row in the 32-row census — and the clock decided when the mux’s answer would be sampled into the register. The gated-D excitation is the same mux with the sampler deleted: $E$ in the select role, $D$ the input bus, $y$ the held bit, and the answer acting the moment it is computed. The law survives because the job survives — select between new data and held data — and it survives unchanged, term for term. What changed is the timing: the register bit trusted its mux only at an edge, while the latch trusts its mux continuously, and everything this chapter has to say about hazards, races and oscillation lives inside that difference." },
  { kind: 'callout', tone: 'insight', title: 'The mux law, clock-free', text: "7.1 needed $d = L \\cdot I + L' \\cdot Q$ because the register’s storage was an edge-triggered flip-flop — a device that ignores its input except at one instant, so the choosing had to be finished before the instant arrived. The gated-D excitation $Y = DE + yE'$ is the same choosing, but the storage is the loop itself, and the loop never stops listening. Same equation, two levels of the timing hierarchy: sampled at an edge it is a register bit; acting continuously it is a latch bit — and acting continuously, as the next section will show, is not always survivable." },
  { kind: 'para', text: "Level-sensitivity is the property that makes the latch two circuits in one, and the census shows both faces in a single flow table. While $E = 1$ the excitation is $Y = D$ regardless of $y$: the held bit is a don’t-care, the feedback is irrelevant, and the circuit is — for the entire enabled interval — a combinational circuit, an input driving an output through gates. While $E = 0$ the excitation is $Y = y$: the input is a don’t-care, the loop closes on itself, and the circuit is pure memory. An async circuit wearing a combinational hat, and the hat changes on a level, not on an edge. The consequence is honest: writing is an interval, not an event. There is no instant at which “the bit was taken” can be named, so everything $D$ does while $E = 1$ is written — including the transient glitches a combinational path can emit, the disease 8.2 will name precisely as the static hazard. That is why 6.1’s first race-around cure was pulse-width discipline: hold $E$ open only as long as you want the door open, and drop it only after the loop has settled. The ripple counter of 7.2 was already living this way — each stage clocked off its neighbour’s output, no master tick anywhere — and its timing law was the price of that freedom, paid down the chain." },
  { kind: 'terms', items: [
    { term: 'memory column', def: "The input column of a fundamental-mode census in which every secondary row is stable — for the SR latch, the column $(S,R) = (0,0)$, where $Y = y$ holds on both rows and the loop stores one bit with no clock. The column’s stable cells are the stored values." },
    { term: 'single-output idealization', def: "The model that collapses a cross-coupled pair to one excitation $Y$ and one secondary $y$, deliberately blind to the second output. It agrees with the wired pair wherever $SR = 0$ and parts company on the forbidden pair, where the two-output circuit breaks complementarity." },
    { term: 'transparent regime', def: "The enabled interval of a gated latch: with $E = 1$ the excitation is $Y = D$, independent of the held bit, so the output follows the input combinationally — the loop behaves as a wire for as long as the enable lasts." },
    { term: 'level-sensitive', def: "Acting for as long as an input level persists rather than at an instant: writing is an interval, not an event. The gated D latch is level-sensitive; the edge-triggered flip-flop of 6.1 is the clocked cure for exactly this property." },
  ] },

  // ============ the bridge into section 6 — the oscillation witness ============
  { kind: 'para', text: "Every census drawn in this lesson so far has had somewhere to rest: every column held at least one stable cell, so the loop could always stop moving. The chapter’s honest cost is the circuit that cannot. Take a single loop whose excitation is $Y = xy'$ and hold the input at $x = 1$: the excitation becomes $Y = y'$ — on the row $y = 0$ it reads 1, on the row $y = 1$ it reads 0, and both rows fail the stability test $Y = y$. The engine’s census returns no circled cell anywhere in that column: no stable state exists. With nothing to rest on, the loop complements itself once per delay — $y^+ = \\lnot y$, a square wave at the gate-delay period — and the figure traces it: eight loop delays, eight toggles, one full period every $2\\Delta t$. 6.1’s race-around — the level-triggered JK with $J = K = 1$ complementing once every propagation delay — was this disease with a clock wrapped around it; section 6 strips the wrapper away and names what is left." },
  { kind: 'figure', caption: "The oscillation witness — a single loop with excitation $Y = xy'$ held at $x = 1$: no stable cell exists, so the secondary complements itself once every loop delay $\\Delta t$. The $y$ trace is a square wave of period $2\\Delta t$ (the red dots mark the eight toggle instants); the excitation $Y = y'$ is its exact complement at every instant, and after each delay the loop copies $Y$ into $y$. 6.1’s race-around, with the clock stripped away.", svg: dld81OscillatorSvg() },
]

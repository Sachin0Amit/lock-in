
// ==================== seat 8R — part-dld8R-a.ts ====================

// ==================== seat 8.R — part-dld8R-a.ts ====================
// ---------------------------------------------------------------------------
// Unit 8 Completion Review — part A (lesson sections 1-2): THE UNIT CENSUS
// (three seats, three engine-verified flagships: 8.1's SR-latch memory
// column, gated-D law, oscillator and 16-total-state census; 8.2's two race
// witnesses, race-free coding, essential hazard with the 3-vs-1 delay cure,
// static-1 census [1,0,1] with the consensus cure and the static-0 dual;
// 8.3's six-step procedure, Y = S + Ey flagship census, five-leg walk and
// stability ledger) and THE CONCEPT MAP (the five-node edge-labelled walk
// from the clocked flip-flop of 6.1 to the honest verdict). CS RUN 31 swarm.
// Carries the two part-A SVG builders:
//   dld8RCensusSvg — the unit census banner (three columns, one per seat,
//     each carrying its flagship verdict);
//   dld8RMapSvg — the concept map (the five-node walk, each edge labelled
//     with what the arrow carries).
// Parts b/c import nothing from here; they only CALL these builders.
// ---------------------------------------------------------------------------

export function dld8RCensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cols = ['#2563eb', '#dc2626', '#059669']
  const x0 = [16, 272, 528]
  const heads = [
    '8.1 · Designing Without the Clock',
    '8.2 · Races and Essential Hazards',
    '8.3 · Analysis of Fundamental Mode',
  ]
  const cards: string[][][] = [
    [
      ['SR-latch census — Y = S + R′y', '(0,0) = the memory column — both rows stable', '(1,0) sets · (0,1) clears · (1,1) settles 1'],
      ['Gated D — Y = DE + yE′', 'E = 1 writes D · E = 0 holds y', '8 rows — the 7.1 mux law, clock deleted'],
      ['Oscillator — Y = xy′ at x = 1', 'y+ = NOT y on both rows — no stable cell', 'a square wave at the gate-delay period'],
    ],
    [
      ['The two race witnesses', 'non-critical: 00→10→11 and 00→01→11', 'critical: the order picks basin 10 or 01'],
      ['Race-free coding vs the trap', 'a=00 b=01 d=11 c=10 — cycle hops dist 1', 'trap: a=00 vs b=11 — distance 2, both move'],
      ['Essential hazard 0→1→0', 'one change, two unequal paths — spurious fall', 'cure: delay order 3 vs 1, not extra logic'],
    ],
    [
      ['The six-step procedure', 'label Y, y · write Y = f(x, y) · plot table', 'circle Y = y · name states · write z'],
      ['Flagship census — Y = S + Ey', '(0,0) rests only at y = 0 · (0,1) holds both', '(1,0) and (1,1) settle y = 1 — 8 total states'],
      ['The five-leg walk and the ledger', 'set · drop · hold · set through gate · hold', 'every column owns a stable cell'],
    ],
  ]
  const footLabel = ['THE SEAT’S CENSUS', 'THE SEAT’S CURES', 'THE SEAT’S LEDGER']
  const footL1 = [
    '2 inputs × 2 secondaries',
    'static-1 [1, 0, 1] — consensus term yz',
    'no oscillation anywhere in the flagship',
  ]
  const footL2 = [
    '4 × 4 = 16 total states',
    'static-0 dual — factor (y + z)',
    'the audit runs on any clockless circuit',
  ]

  const card = (x: number, top: number, c: string, t: string[]): string =>
    `<rect x="${x}" y="${top}" width="236" height="64" rx="6" fill="${c}" fill-opacity="0.05" stroke="${c}" stroke-width="1.2"></rect>` +
    `<text x="${x + 118}" y="${top + 19}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${ink}" ${halo}>${t[0]}</text>` +
    `<text x="${x + 118}" y="${top + 37}" text-anchor="middle" font-size="9.5" fill="${ink}" ${halo}>${t[1]}</text>` +
    `<text x="${x + 118}" y="${top + 54}" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>${t[2]}</text>`

  let s = ''
  s += `<svg viewBox="0 0 780 384" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The unit census banner. Three columns, one per seat. Column 8.1, designing without the clock: the SR-latch census with the (0,0) memory column, the gated-D law Y = DE + y prime over 8 rows, the oscillation witness with no stable cell, and the 16-total-state census. Column 8.2, races and essential hazards: the two race witnesses, the race-free coding a=00 b=01 d=11 c=10 against the distance-2 trap, the essential hazard 0 to 1 to 0 cured by delay order 3 vs 1, and the static-1 census [1, 0, 1] with the consensus term yz. Column 8.3, analysis: the six-step procedure, the Y = S + Ey census, and the five-leg walk whose ledger owns a stable cell in every column.">`
  s += `<text x="390" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="${ink}" ${halo}>THE UNIT CENSUS — three seats, three engine-verified flagships</text>`
  for (let i = 0; i < 3; i++) {
    const c = cols[i]
    const x = x0[i]
    // the seat's title band
    s += `<rect x="${x}" y="48" width="236" height="32" rx="6" fill="${c}" fill-opacity="0.10" stroke="${c}" stroke-width="1.5"></rect>`
    s += `<text x="${x + 118}" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="${c}" ${halo}>${heads[i]}</text>`
    // the seat's three flagship cards
    for (let j = 0; j < 3; j++) {
      s += card(x, 90 + j * 72, c, cards[i][j])
    }
    // the seat's verdict footer
    s += `<rect x="${x}" y="308" width="236" height="46" rx="6" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="1.2"></rect>`
    s += `<text x="${x + 118}" y="322" text-anchor="middle" font-size="8.5" font-weight="700" letter-spacing="1.5" fill="${c}" ${halo}>${footLabel[i]}</text>`
    s += `<text x="${x + 118}" y="336" text-anchor="middle" font-size="9.5" fill="${ink}" ${halo}>${footL1[i]}</text>`
    s += `<text x="${x + 118}" y="349" text-anchor="middle" font-size="10" font-weight="700" fill="${ink}" ${halo}>${footL2[i]}</text>`
  }
  s += `<text x="390" y="373" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>every verdict above was counted cell by cell before it was printed</text>`
  s += `</svg>`
  return s
}

export function dld8RMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const danger = '#dc2626'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // the five nodes: title, sub-line, fill colour; stacked as a vertical walk
  const nodeY = [52, 158, 264, 370, 476]
  const nodes = [
    { t: 'Clocked flip-flop — 6.1', sub: 'memory manufactured; changes batched by the edge', c: accent },
    { t: 'The async view — 8.1', sub: 'memory = delay · stability per cell, Y = y', c: accent2 },
    { t: 'The race problem — 8.2', sub: 'secondaries commanded to change together', c: danger },
    { t: 'The analysis discipline — 8.3', sub: 'the six-step procedure, run cell by cell', c: success },
    { t: 'The honest verdict', sub: 'the clock’s correctness-by-construction', c: warn },
  ]
  // the four edges: what each arrow carries (three label lines), mid-heights of the arrow gaps
  const edgeMid = [135, 241, 347, 453]
  const edges = [
    { l1: 'EDGE 1 · remove the clock', l2: 'memory loses its component and becomes the loop delay Δt;', l3: 'stability becomes a per-cell test, Y = y', c: accent2 },
    { l1: 'EDGE 2 · loops in motion', l2: 'one transition may command several secondaries', l3: 'to change at once — the simultaneous-change race', c: danger },
    { l1: 'EDGE 3 · from disease to discipline', l2: 'the audit: label the loops, write the excitation', l3: 'equations, plot, circle, name, write the outputs', c: success },
    { l1: 'EDGE 4 · the audit looks back', l2: 'walking the census tells whether the machine rests;', l3: 'batching changes was correctness-by-construction', c: warn },
  ]

  let s = ''
  s += `<svg viewBox="0 0 780 574" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The concept map as a five-node vertical walk. Node one, the clocked flip-flop of 6.1: memory manufactured, changes batched by the edge. Edge one, remove the clock, carries the memory question — memory becomes the loop delay and stability becomes a per-cell test Y = y — to node two, the async view of 8.1. Edge two, loops in motion, carries the instability question — several secondaries commanded to change at once — to node three, the race problem of 8.2. Edge three, from disease to discipline, carries the audit — the six-step procedure — to node four, the analysis discipline of 8.3. Edge four, the audit looks back, carries the verdict: batching changes was correctness by construction, arriving at node five, the honest verdict.">`
  s += `<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="${ink}" ${halo}>THE CONCEPT MAP — from the clocked flip-flop to the honest verdict</text>`
  // the four arrows first (each coloured by its destination node)
  for (let i = 0; i < 4; i++) {
    const c = edges[i].c
    const yBot = nodeY[i] + 60
    const yTop = nodeY[i + 1]
    s += `<line x1="209" y1="${yBot + 2}" x2="209" y2="${yTop - 12}" stroke="${c}" stroke-width="1.8"></line>`
    s += `<polygon points="209,${yTop - 2} 202,${yTop - 14} 216,${yTop - 14}" fill="${c}"></polygon>`
  }
  // the five nodes with their number badges
  for (let i = 0; i < 5; i++) {
    const n = nodes[i]
    const top = nodeY[i]
    s += `<rect x="64" y="${top}" width="290" height="60" rx="8" fill="${n.c}" fill-opacity="0.07" stroke="${n.c}" stroke-width="1.6"></rect>`
    s += `<text x="209" y="${top + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${ink}" ${halo}>${n.t}</text>`
    s += `<text x="209" y="${top + 44}" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>${n.sub}</text>`
    s += `<circle cx="44" cy="${top + 30}" r="11" fill="${n.c}"></circle>`
    s += `<text x="44" y="${top + 33.5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${i + 1}</text>`
  }
  // the four edge labels, each beside its arrow
  for (let i = 0; i < 4; i++) {
    const e = edges[i]
    const m = edgeMid[i]
    s += `<text x="368" y="${m - 8}" font-size="11" font-weight="700" fill="${e.c}" ${halo}>${e.l1}</text>`
    s += `<text x="368" y="${m + 8}" font-size="9.5" fill="${ink}" ${halo}>${e.l2}</text>`
    s += `<text x="368" y="${m + 22}" font-size="9.5" fill="${ink}" ${halo}>${e.l3}</text>`
  }
  s += `<text x="390" y="560" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>the walk is the unit in one picture — re-derive each edge from memory</text>`
  s += `</svg>`
  return s
}

export const blocks8Ra: Block[] = [
  { kind: 'heading', text: 'The Unit Census: Three Seats, Three Engine-Verified Flagships' },
  { kind: 'para', text: "A review lesson owes you two things: an honest inventory of what the unit actually established, and a map you can carry away. This lesson delivers both, then adds the bloodlines, the trades recap and the self-test ladder in the sections that follow. The inventory comes first, and it is a census in the strict sense this book has used since 2.4's gate census: not a summary of impressions but a counted list, every entry engine-verified before it was printed. Three seats took the clock away in three different ways. Seat 8.1 asked what remains of a sequential machine when the clock is deleted. The answer: the SR latch's fundamental-mode census, the gated-D census, and the oscillator that refuses to rest. Seat 8.2 asked what breaks when several loops must move at once. The answer: the two race witnesses, the race-free coding, and the hazard census with its consensus cures. Seat 8.3 asked how any such circuit can be audited, and answered with the six-step procedure walked on the $Y = S + Ey$ flagship. The banner below gathers the three verdicts side by side — read it as the unit's table of contents, proved true." },
  { kind: 'figure', caption: "The unit census banner — three columns, one per seat, each carrying its engine-verified flagships: 8.1 the memory column of the SR-latch census, the gated-D law $Y = DE + yE'$, the oscillation witness and the 16-total-state census; 8.2 the two race witnesses, the race-free coding a = 00, b = 01, d = 11, c = 10 against the distance-2 trap, the essential-hazard cure by delay order 3 vs 1, and the static-1 census $[1, 0, 1]$ with its consensus cure; 8.3 the six-step procedure, the $Y = S + Ey$ census and the five-leg walk with its stability ledger.", svg: dld8RCensusSvg() },
  { kind: 'para', text: "Seat 8.1, designing without the clock, began where chapter 6 left the matter: the flip-flop was a manufactured component, a device built to hold a bit against the passage of time, and the clock was the contract that kept it honest. Remove both, and what remains is startlingly little. A combinational circuit with feedback — the gates of chapters 2 through 4 wired so that some outputs fold back into their own inputs. The memory is not a component any more; it is the loop delay $\\Delta t$ itself, and the whole analysis stands on one named pair: the excitation $Y$ the logic computes now, the secondary $y$ the loop holds from one trip ago, and the loop law $y(t + \\Delta t) = Y(t)$ binding them. In five-year-old words: the feedback wire is the memory — the machine whispers to itself, and remembers what it just said. On that spine the seat ran its censuses. The SR-latch excitation $Y = S + R'y$ over the four input columns in Gray order gave the fundamental-mode census: the $(0,0)$ column holds both rows — the memory column, the bit kept by feedback alone — while $(1,0)$ sets to $y = 1$, $(0,1)$ clears to $y = 0$, and $(1,1)$ settles at $y = 1$ in the single-output idealization: five stable cells, three in motion. The gated-D excitation $Y = DE + yE'$ counted 8 rows and showed 7.1's mux law returning without a clock: $E = 1$ writes $D$, $E = 0$ holds $y$. And the oscillator — $Y = xy'$ held at $x = 1$ — produced the failure mode: $y^+ = \\lnot y$ on both rows, no circled cell anywhere in the column, a square wave at the gate-delay period, which is 6.1's race-around condition with the clock deleted. The bookkeeping that kept all three honest is the total-state census, $2^n \\times 2^m$ cells: the two-input, two-secondary example counts $4 \\times 4 = 16$ total states, every one examined." },
  { kind: 'equation', latex: "Y = S + R'y \\qquad Y = DE + yE'", note: "The unit's two memory excitations side by side. The SR latch keeps its bit because the excitation retains a $y$ term, so once the loop rests the feedback alone can hold it; the gated-D latch builds the same hold into $Y = DE + yE'$ — $E = 1$ writes, $E = 0$ holds. Burn the $y$ term out, as the oscillator does, and the memory burns down with it." },
  { kind: 'formula', name: 'The total-state census', latex: '2^n \\times 2^m', note: "$n$ input variables give $2^n$ columns and $m$ secondary variables give $2^m$ rows; the unit's running example — two inputs, two secondaries — counts $4 \\times 4 = 16$ total states, and each of the 16 must face the stability test $Y = y$ before the circuit is trusted." },
  { kind: 'para', text: "Seat 8.2 inherited the instability and dissected it. A transition is a race when it commands two or more secondaries to change at once, and the seat pinned both species of witness from the same starting cell, $y = 00$ with both excitations commanded $Y = 11$. In the non-critical witness, the y1-first order walks $00 \\to 10 \\to 11$ while the y0-first order walks $00 \\to 01 \\to 11$ — both orders land on the same stable 11, so the order does not matter. In the critical witness the middle states are stable traps. The y1-first order settles at 10 in basin A while the y0-first order settles at 01 in basin B, and the final state depends on the race order — order-sensitivity is the entire disease. The structural cure is the coding: a = 00, b = 01, d = 11, c = 10 puts every hop of the four-step cycle a-b, b-d, d-c, c-a at Hamming distance 1, a single-variable transition in which no race is possible. In five-year-old words: naming the states is drawing the roads — two places one hop apart must be neighbours, while the racing coding a = 00, b = 11 sits at distance 2 and forces both secondaries to move together. Not every defect yields to structure. The essential hazard — one input change that should move a secondary $0 \\to 1$ once, arriving through unequal paths so the machine executes $0 \\to 1 \\to 0$ — is cured by ordering the delays, making the affected path the longest, 3 vs 1, not by adding logic. And the combinational cousins closed the seat: $f = xy + x'z$ with $y = z = 1$ should hold 1 for both values of $x$, yet the two-level network walks $1 \\to 0 \\to 1$, the census $[1, 0, 1]$; the consensus term $yz$ is redundant on all 8 rows yet bridges the gap, and the static-0 dual $g = (x + y)(x' + z)$ with $y = z = 0$ takes the consensus factor $(y + z)$." },
  { kind: 'para', text: "Seat 8.3 turned the inventory into a checklist — the six-step analysis procedure that converts any fundamental-mode circuit into an auditable object: label every feedback path with its pair (excitation $Y_i$, secondary $y_i$); write the excitation equations $Y = f(\\text{inputs}, y)$; plot the transition table over inputs crossed with secondaries; circle the stable cells, the ones where $Y = y$; name the stable states and draw the flow table; write the output equations $z = f(\\text{inputs}, y)$. Walked on the flagship $Y = S + Ey$, the procedure yields the seat's census: the $(S,E) = (0,0)$ column rests only at $y = 0$; the $(0,1)$ column holds both rows — the enabled-hold memory column, memory while $E = 1$; and the $(1,0)$ and $(1,1)$ columns settle to $y = 1$, set dominating, over $4 \\times 2 = 8$ total states. The five-leg walk then exercised the census end to end: from $y = 0$ a set pulse $(1,0)$ lifts the loop to $y = 1$; dropping the inputs to $(0,0)$ falls back to $y = 0$, no hold without the enable; raising $E$ with $S = 0$ holds $y = 0$; a $(1,1)$ pulse sets through the gate to $y = 1$; and returning to $(0,1)$ holds the 1 — the enabled memory the plain drop could not give. The stability ledger closes the audit: every column of the census owns at least one stable cell, so nowhere does the flagship oscillate — the exact contrast with 8.1's witness, whose column owned none." },
  { kind: 'table', caption: 'The unit census — every flagship verdict the engine verified, seat by seat', head: ['Seat', 'Flagship witness', 'Engine-verified verdict', 'The law it carries'], rows: [
    ['8.1', "The SR-latch fundamental-mode census, $Y = S + R'y$", "The $(0,0)$ column holds both rows — the memory column; $(1,0)$ sets to $y = 1$, $(0,1)$ clears to $y = 0$, $(1,1)$ settles at $y = 1$ in the single-output idealization", 'The bit survives with no clock: held by the feedback, 5 stable cells and 3 in motion'],
    ['8.1', "The gated-D census, $Y = DE + yE'$", "$E = 1$ writes $D$; $E = 0$ holds $y$ — an 8-row census", "7.1's mux law returning without a clock: the enable is a feedback term"],
    ['8.1', "The oscillation witness, $Y = xy'$ at $x = 1$", "$y^+ = \\lnot y$ on both rows — no stable cell in the column; a square wave at the gate-delay period", "6.1's race-around condition with the clock deleted: memory burned out of the excitation"],
    ['8.1', 'The total-state census', "$2^n \\times 2^m$ cells; the 2-input, 2-secondary example counts $4 \\times 4 = 16$ total states", 'Never assert a property of a machine you have not counted, cell by cell'],
    ['8.2', 'The two race witnesses', "Non-critical: $00 \\to 10 \\to 11$ and $00 \\to 01 \\to 11$ both land on the stable 11. Critical: the y1-first order settles at 10 in basin A, the y0-first order at 01 in basin B", 'The final state depends on the race order only when the basins differ'],
    ['8.2', 'The race-free coding: a = 00, b = 01, d = 11, c = 10', 'The four-step cycle a-b, b-d, d-c, c-a sits at Hamming distance 1 throughout; the racing coding a = 00, b = 11 sits at distance 2', 'Distance 1 means single-variable transitions — no race is possible'],
    ['8.2', "The essential hazard: $0 \\to 1 \\to 0$", 'One input change, two unequal paths — a spurious double transition; the cure makes the affected path the longest, delay order 3 vs 1', 'Cured by controlling delays, not by adding logic'],
    ['8.2', 'The static-1 hazard and its dual', "$f = xy + x'z$ with $y = z = 1$ walks the census $[1, 0, 1]$; the consensus term $yz$ is redundant on all 8 rows yet bridges the gap; the dual $g = (x + y)(x' + z)$ takes the factor $(y + z)$", 'Redundant to the truth table, essential to the timing'],
    ['8.3', 'The six-step procedure', "Label the loops ($Y_i$, $y_i$); write $Y = f(\\text{inputs}, y)$; plot the transition table; circle the stable cells where $Y = y$; name the states into a flow table; write $z = f(\\text{inputs}, y)$", "6.2's four instruments wearing async clothes — an audit for any clockless circuit"],
    ['8.3', "The flagship census, $Y = S + Ey$", "$(0,0)$ rests only at $y = 0$; $(0,1)$ holds both rows — the enabled memory column; $(1,0)$ and $(1,1)$ settle at $y = 1$: $4 \\times 2 = 8$ total states", 'Set dominates; the enable buys the hold'],
    ['8.3', 'The five-leg walk and the stability ledger', "Set at $(1,0)$; drop to $(0,0)$; hold with $E$ raised; set through $(1,1)$; hold at $(0,1)$ — every column owns at least one stable cell", 'No oscillation anywhere in the flagship — the ledger the oscillator failed'],
  ] },
  { kind: 'para', text: "Read down the census table and the unit's real shape emerges: it is not three topics but one test applied three ways. The test is stability, $Y = y$, asked of a cell. Seat 8.1 asked it of the memory column and found the bit surviving on feedback alone; seat 8.2 asked it of a transition and found the order mattering; seat 8.3 asked it of every column and found the ledger. Notice, too, how the cures sort themselves into exactly two families. It is a sorting worth memorising before the honest-trades recap makes it official. The structural cures change the logic without touching time: keep the $y$ term in the excitation so the memory can hold, re-code the states so every required hop sits at Hamming distance 1, add the consensus term that is redundant to the truth table but bridges the transient gap. The temporal cures leave the logic alone and discipline the delays instead: the 3-vs-1 ordering that saves the essential-hazard machine. Nothing else in the unit: every defect is cured one of these two ways or not at all, and the oscillator — the witness with no stable cell anywhere — is the case no cure reaches intact, because its excitation has burned the memory out; the repair is to change the function, which is the structural cure in its purest form." },
  { kind: 'callout', tone: 'insight', title: 'Count first, conclude second — the unit’s one habit', text: "Every verdict in this unit's three seats was established the same way: the full census was counted — 8 total states for the SR latch, 8 rows for the gated-D law, 16 total states for the two-input, two-secondary example, 8 total states for the $Y = S + Ey$ flagship — and only then was the conclusion printed. The habit is older than the chapter: 2.4's gate census and 7.1's 32-row mux-law census taught it, and the engine that graded this unit enforced it, verifying every flagship cell by cell before a word of it reached you. That is the discipline to carry into the examination hall: never assert a property of a machine you have not counted, cell by cell." },
  { kind: 'heading', text: 'The Concept Map: Walk Edge by Edge' },
  { kind: 'para', text: "A census lists what the unit proved; a map shows how the proofs lean on each other. The map is a walk of five nodes joined by four edges, and the edges — not the nodes — carry the meaning: each is named for the question it transports. The walk starts at the clocked flip-flop of 6.1, where this book's sequential story began: a manufactured memory cell, disciplined out of the race-around condition by three cures — pulse-width discipline, the master–slave pair, the edge trigger — so that changes arrive batched and nothing commits between edges. Edge 1, remove the clock, carries the memory question: what 6.1 built as a component, 8.1 dissolves into the loop — memory becomes the delay $\\Delta t$, and stability stops being a property of the cell and becomes a per-cell test, $Y = y$, asked of every entry in the table. Edge 2, loops in motion, carries the instability question: with several secondaries, one transition may command several simultaneous changes, and the result is the race problem of 8.2 — non-critical when both orders land together, critical when the order picks the basin, and beyond the races the essential hazard, where even a single input change arrives twice through unequal paths." },
  { kind: 'para', text: "Edge 3, from disease to discipline, carries the audit question: 8.3's six-step procedure — 6.2's four instruments wearing async clothes — turns hazard-spotting from an art into a checklist: label the loops, write the excitations, plot the table, circle the stable cells, name the states, write the outputs. The five-leg walk shows the audit closing on a real machine and returning a stability ledger. Edge 4, the audit looks back, carries the verdict, and it is the unit's honest conclusion rather than a cheer for either side: walking the censuses makes plain what the clock was buying all along. The clocked machine is correct by construction — it batches changes so secondaries never race, and it samples only settled wires so glitches never commit — and it pays for that correctness in speed and idle power, the trade the recap section ahead tabulates. The clockless machine earns the opposite side of the ledger: it reacts the moment its gates settle, but it must be right at every instant, because every transient is a real event. Neither column of that ledger is free, and the map ends where the unit ends: knowing exactly what each side pays." },
  { kind: 'figure', caption: "The concept map as a five-node walk, every edge labelled with what it carries: the clocked flip-flop (6.1) — memory manufactured, changes batched — over edge 1, remove the clock (memory = delay, stability per cell, $Y = y$), to the async view (8.1); over edge 2, loops in motion (simultaneous secondary changes), to the race problem (8.2); over edge 3, from disease to discipline (the six-step audit), to the analysis discipline (8.3); over edge 4, the audit looks back (batching = correctness-by-construction), to the honest verdict.", svg: dld8RMapSvg() },
  { kind: 'para', text: "Use the map the way you would use any map: to re-derive, not to memorise. Cover the right half and ask what each edge must carry — the memory question, the instability question, the audit question, the verdict — then check yourself against the drawing; the sections ahead hang the unit's bloodlines on exactly this spine, and the self-test ladder grades your answers against the pinned witnesses. Two of the edges also mark where the story leaves this book. The race problem and its essential hazard walk straight into Computer Organization's arbiter problem — two requests arriving at one resource is a simultaneous-change question wearing a different badge — and handshaking protocols are pulse mode's two-signal contract in the wild. The verdict edge, meanwhile, explains why chapter 9 exists as it does: the HDL synthesis flow takes the audit off your desk, inserting hazard covers and auditing races by construction, which is the clocked habit — correctness by construction — rebuilt in software. For the GATE examination, the map is the fastest revision device there is: hazards, races and flow tables are repeat marks across the papers, and each of the five nodes above is one of them in disguise." },
  { kind: 'terms', items: [
    { term: 'Fundamental mode', def: "the two-assumption contract under which asynchronous circuits are analysed: only one input changes at a time, and the change is made only from a stable cell — so every legal move is a single-input walk between neighbouring columns of the flow table." },
    { term: 'Total state', def: "the pair (input vector, secondary vector) — one cell of the $2^n \\times 2^m$ census. Stability is a property of the cell, not of the circuit: the same wiring rests at one input value and races at another." },
    { term: 'Race', def: "a transition that commands two or more secondaries to change simultaneously; critical when the final state depends on the order they flip — cured by re-coding the states so every required transition sits at Hamming distance 1." },
    { term: 'Essential hazard', def: "a spurious double transition caused by one input change reaching the machine through unequal delays — the $0 \\to 1 \\to 0$ witness; cured by delay ordering (3 vs 1), never by adding logic." },
    { term: 'Static-1 hazard', def: "a 0-glitch on a wire that should hold 1 across an input change — the $f = xy + x'z$ witness with $y = z = 1$ and census $[1, 0, 1]$; the static-0 dual is a 1-glitch on a should-stay-0 wire." },
    { term: 'Consensus term', def: "a redundant product added to a two-level function so some term holds the output steady through a transient gap: $yz$ in $f = xy + x'z + yz$, redundant on all 8 rows; and the factor $(y + z)$ in the static-0 dual $g = (x + y)(x' + z)$." },
  ] },
]

// ==================== seat 8R — part-dld8R-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.R — part B (spec sections 3-4): the MIDDLE third of the Unit 8
// Completion Review. Section 3 walks THE BLOODLINES — three threads traced
// from their chapter-6 seeds through the unit's nodes to the book's doors:
// INSTABILITY (6.1's race-around → 8.1's oscillator → 8.2's essential
// hazard → COA's arbiter), CODING (6.3's assignment orbits → 8.2's race-free
// adjacency → ch.9's state encodings), CENSUS (6.2's four instruments →
// 8.3's six steps → the whole-chapter verifier pattern). Section 4 is THE
// HONEST TRADES RECAP — clocked versus clockless, fundamental versus pulse
// mode, race-free coding versus delay control — closing with the numbered
// mini-review (the graded quiz belongs to part c). Carries the part-B SVG
// builder:
//   dld8RLadderSvg — the bloodline ladder: the three threads as three
//     vertical strands through the unit's nodes, tied by dashed rungs at the
//     shared stations (ch.6 seeds, ch.8 machines, ch.8 hazards, beyond).
// Parts a/c own dld8RCensusSvg/dld8RMapSvg/dld8RScheduleSvg; this file does
// NOT redefine them — it only calls its own builder. CS RUN 31 swarm.
// ---------------------------------------------------------------------------

export function dld8RLadderSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const danger = '#dc2626'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 660 448" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The bloodline ladder: three threads of the unit drawn as three vertical strands tied by dashed rungs at four shared stations. The instability strand in red runs from 6.1's race-around condition through 8.1's oscillator and 8.2's essential hazard to the arbiter problem of computer organization. The coding strand in blue runs from 6.3's assignment orbits through 8.2's race-free adjacency to chapter 9's state encodings. The census strand in violet runs from 6.2's four instruments through 8.3's six steps to the whole-chapter verifier pattern. Each strand ends in a downward arrow: every thread leaves the book still running.">`
  s += `<text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the bloodline ladder — three threads through the unit’s nodes</text>`
  s += `<text x="330" y="42" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each strand runs from its chapter-6 seed through the unit’s stations to where the book is going</text>`
  // the rungs first, so every strand and node draws over them
  const rungs = [126, 210, 290, 370]
  for (const ry of rungs) {
    s += `<line x1="150" y1="${ry}" x2="570" y2="${ry}" stroke="${grid}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  // station names in the left gutter, two short lines each
  const stations = [
    { y: 126, a: 'ch.6', b: 'the seeds' },
    { y: 210, a: 'ch.8', b: 'the machines' },
    { y: 290, a: 'ch.8', b: 'the hazards' },
    { y: 370, a: 'beyond', b: 'COA and ch.9' },
  ]
  for (const st of stations) {
    s += `<text x="106" y="${st.y - 4}" text-anchor="end" font-size="9.5" font-weight="600" fill="${muted}" ${halo}>${st.a}</text>`
    s += `<text x="106" y="${st.y + 7}" text-anchor="end" font-size="9" font-style="italic" fill="${muted}" ${halo}>${st.b}</text>`
  }
  // the three threads: header pills, vertical strands, direction arrows
  const threads = [
    { x: 150, c: danger, label: 'the INSTABILITY thread' },
    { x: 360, c: accent, label: 'the CODING thread' },
    { x: 570, c: accent2, label: 'the CENSUS thread' },
  ]
  for (const t of threads) {
    s += `<rect x="${t.x - 75}" y="52" width="150" height="22" rx="11" fill="${t.c}" fill-opacity="0.12" stroke="${t.c}" stroke-width="1.2"></rect>`
    s += `<text x="${t.x}" y="67" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${t.label}</text>`
    s += `<line x1="${t.x}" y1="80" x2="${t.x}" y2="408" stroke="${t.c}" stroke-width="1.6"></line>`
    s += `<polygon points="${t.x - 4.5},408 ${t.x + 4.5},408 ${t.x},420" fill="${t.c}"></polygon>`
    for (const ay of [174, 254, 334]) {
      s += `<polygon points="${t.x - 3.5},${ay} ${t.x + 3.5},${ay} ${t.x},${ay + 7}" fill="${t.c}" fill-opacity="0.7"></polygon>`
    }
  }
  // the nodes — one circle plus a two-line label per milestone
  const nodes = [
    { x: 150, y: 126, c: danger, l1: '6.1 — the race-around', l2: 'level JK toggles every Δt' },
    { x: 150, y: 210, c: danger, l1: '8.1 — the oscillator', l2: 'a loop with no stable cell' },
    { x: 150, y: 290, c: danger, l1: '8.2 — the essential hazard', l2: 'one change read twice: 0 → 1 → 0' },
    { x: 150, y: 370, c: danger, l1: 'COA — the arbiter problem', l2: 'two requests, one grant' },
    { x: 360, y: 126, c: accent, l1: '6.3 — assignment orbits', l2: 'the coding is the logic' },
    { x: 360, y: 290, c: accent, l1: '8.2 — race-free adjacency', l2: 'every required arc at distance 1' },
    { x: 360, y: 370, c: accent, l1: 'ch.9 — state encodings', l2: 'synthesis wears the census' },
    { x: 570, y: 126, c: accent2, l1: '6.2 — four instruments', l2: 'four costumes, one machine' },
    { x: 570, y: 210, c: accent2, l1: '8.3 — the six steps', l2: 'from loops to the flow table' },
    { x: 570, y: 370, c: accent2, l1: 'the verifier pattern', l2: 'every cell checked, every chapter' },
  ]
  for (const n of nodes) {
    s += `<circle cx="${n.x}" cy="${n.y}" r="8" fill="${n.c}" fill-opacity="0.16" stroke="${n.c}" stroke-width="1.8"></circle>`
    s += `<text x="${n.x}" y="${n.y + 22}" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>${n.l1}</text>`
    s += `<text x="${n.x}" y="${n.y + 36}" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>${n.l2}</text>`
  }
  s += `<text x="330" y="434" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>read downward: each seed grows into the unit’s result and hands it forward — to COA, to ch.9, to the verifier habit</text>`
  s += `</svg>`
  return s
}

export const blocks8Rb: Block[] = [
  // ============ SECTION 3 — THE BLOODLINES (three threads) ============
  { kind: 'heading', text: 'The bloodlines — three threads through the unit' },
  { kind: 'para', text: "The unit census answered *what* — three seats, three engine-verified flagships — and the concept map answered *how* each idea hands the next one its tools. This section answers the question a review exists for: *why did the unit have to look exactly like this?* Because chapter 8 is not three topics stapled together; it is three long conversations the book has been holding since chapter 6, continued here with the clock removed. Call them bloodlines. A bloodline is a single thread of one idea that starts at a chapter-6 seed, runs through this unit's nodes, and leaves the book through one of its two doors: Computer Organization and Architecture on one side, chapter 9's programmable logic on the other. The instability bloodline is about timing: what feedback does when nobody schedules it. The coding bloodline is about structure: how the names pasted on the states become the roads the machine must physically travel between them. The census bloodline is about verification: the enumerate-and-check habit that has closed every flagship in this book so far. The ladder below draws all three as vertical strands through the unit's stations; walk each strand in the figure first, then read the three paragraphs that follow — one per strand." },
  { kind: 'figure', caption: "The bloodline ladder — three threads as three vertical strands through the unit's nodes. The INSTABILITY strand: 6.1's race-around → 8.1's oscillator → 8.2's essential hazard → COA's arbiter problem. The CODING strand: 6.3's assignment orbits → 8.2's race-free adjacency → ch.9's state encodings. The CENSUS strand: 6.2's four instruments → 8.3's six steps → the whole-chapter verifier pattern. The dashed rungs are the shared stations — the chapter-6 seeds, the chapter-8 machine and hazard stations, and the beyond-the-book doors; each strand ends in an arrow, because every thread leaves the book still running.", svg: dld8RLadderSvg() },
  { kind: 'para', text: "The INSTABILITY strand is timing's revenge for the clock's retirement. Its seed is 6.1's race-around condition: a level-triggered JK loaded with $J = K = 1$ and held on a high clock level complements itself once per propagation delay $\\Delta t$ — the fresh output feeds straight back through input gates that are still open, so the output races and never settles. Chapter 6 cured the race-around three ways — pulse-width discipline, master-slave, edge triggering — and every one of those cures works the same trick: refuse to look except at chosen instants. Strip the clock away and the disease needs no JK to appear. 8.1's oscillator is a single loop whose excitation, held at one input level, reads as the complement of the secondary on both rows of the census: no stable cell exists, and the loop complements itself once every gate delay — a square wave at the gate-delay period, a property of the gate family (1.7's census), not of any schedule. The race-around with nothing wrapped around it. One seat later the disease goes sequential. 8.2's essential hazard is a machine whose excitation equations are correct at every stable total state, whose coding is race-free, and which still walks $0 \\to 1 \\to 0$ from one intended $0 \\to 1$ — because two paths from the same input, the fan-out that 2.4's gate census priced gate by gate, deliver their views in the wrong order: the state row flips on the short path at delay 1 while the input's own stale view lags behind at delay 3. The cure — make the affected path the longest, the enforced order 3 vs 1 — is pure delay control. No gate is added, because nothing in the logic was wrong. And the strand leaves the book through COA's door: the arbiter problem — two requesters, one grant, and no clock on hand to serialize them — is the same disease at system scale, the two-law contract's ban on simultaneous changes confronting physics, and the delay-ordering discipline you learned on this unit's small witness is the honest tool there too." },
  { kind: 'para', text: "The CODING strand is the unit's structural conscience, and its seed is 6.3's assignment-orbit census. There the book counted the essentially different codings a state machine can wear — the orbits of assignments under complementing and permuting flip-flops — and priced each orbit's excitation logic, and the verdict was blunt: the coding is the logic. Two machines with the same state diagram but different codings are two different machines. But chapter 6's clock walked every sequence for us. So the orbit choice there was an economy — it priced the gates and nothing more. Chapter 8 removes the clock, and the same census turns from a cost table into a safety table. 8.2's race-free adjacency requirement demands that every required transition of the state diagram sit at Hamming distance 1, so exactly one secondary variable changes per move. On this unit's four-state cycle, $a \\to b \\to d \\to c \\to a$, the codes $a = 00$, $b = 01$, $d = 11$, $c = 10$ put all four required arcs at distance 1 — single-variable moves, no race possible — while the lazy pair $a = 00$, $b = 11$ parks that one arc at distance 2, orders both secondaries to flip at once, and manufactures a race out of pure naming. The strand leaves through chapter 9's door: the synthesis flow's encoding step is this census wearing a tool badge. Where the target machine is clocked, the tool prices orbits for gate count and lets the edge tame whatever races remain; where the target must be race-free, the adjacency requirement rides along as a constraint, and the state encodings of chapter 9's programmable designs inherit, mechanically, the rule this unit derived by hand." },
  { kind: 'para', text: "The CENSUS strand is the book's oldest habit, and this review is where it finally gets named. Its seed is 6.2's four instruments — the state table, the state diagram, the state equations and the flip-flop input functions — four costumes for one machine, with the census law fixing every costume's size before a single row is drawn. Chapter 8 keeps the habit and swaps the costume: 8.3's six-step procedure — label each feedback path with its excitation $Y_i$ and secondary $y_i$; write the excitation equations; plot the transition table; circle the stable cells, the ones where $Y = y$; name the states and draw the flow table; write the output equations — is the four-instrument discipline re-derived for loops instead of flip-flops, the same disciplined census spirit as 4.1's procedure. The flagship ran it on $Y = S + Ey$: four input columns against two secondary rows, $4 \\times 2 = 8$ total states, the enabled-hold column $(S,E) = (0,1)$ stable at both rows, and a five-leg walk the census confirmed leg by leg — ending in the stability ledger's clean verdict that every column owns at least one stable cell, which is exactly the property the oscillator's column lacks. The strand then exits through the widest door of all: the whole-chapter verifier pattern. Every flagship in this book — from the register censuses of chapter 7 to this unit's three — has ended the same way: enumerate the object's cells, all 8 rows of the gated-D census, all 16 total states of the two-input two-secondary machine, all three instants $[1, 0, 1]$ of the static-1 witness, and check every one, then print the verdict. The engine that pinned this unit's witnesses is the habit mechanized; the GATE paper's flow-table questions are the habit examined." },
  { kind: 'callout', tone: 'insight', title: 'One story, told three times', text: "The three bloodlines are not three subjects; they are one subject under three lights. Timing asks what feedback does when nobody schedules it — the race-around, the oscillator, the essential hazard, the arbiter. Structure asks how to constrain the machine so that unscheduled timing cannot hurt it — the assignment orbits hardening into the race-free adjacency requirement. Verification asks how to certify the result — the four instruments growing into the six steps and the whole-chapter verifier pattern. Every asynchronous design decision sits somewhere on the ladder, and the unit's exam-favourite questions sit at the crossings: which defect takes which cure, and why the clocked world never had to ask. Constrain the structure first, then check every cell — climb the strands in that order and the whole chapter collapses into one sentence." },
  { kind: 'terms', items: [
    { term: 'Bloodline', def: "A thread of one idea traced from its chapter-6 seed through this unit's nodes to the book's doors: instability from 6.1's race-around to COA's arbiter problem, coding from 6.3's assignment orbits to chapter 9's state encodings, census from 6.2's four instruments to the whole-chapter verifier pattern." },
    { term: 'Correctness-by-construction', def: "The clocked family's guarantee: storage reads only at clock edges, so any transient that settles before the edge never happened. Races and hazards become setup-and-hold margin questions instead of design questions." },
    { term: 'The two-law contract', def: "Fundamental mode's operating assumptions: only one input changes at a time, and the change is made only when the circuit is stable. Break either law and the flow table stops describing the machine." },
    { term: 'The verifier pattern', def: "The whole-chapter habit this unit completes: enumerate every cell of a design's census — every total state, every instant of a transition — and check each one against the specification before printing a verdict." },
  ] },

  // ============ SECTION 4 — THE HONEST TRADES RECAP ============
  { kind: 'heading', text: 'The honest trades recap' },
  { kind: 'para', text: "A trade is only honest when both columns of the ledger are printed, and the unit's largest trade is the one its title announces: clocked versus clockless. What the clock buys is correctness-by-construction. A flip-flop reads its inputs only at edges, so every transient that settles before an edge never happened: the race-around cannot run, because the input gates are dead between edges; the oscillator cannot even form, because in the clocked family every feedback path is cut by an edge-triggered device; the static-1 glitch on $f = xy + x'z$ is filed as a non-event, invisible between one edge and the next; even the essential hazard's spurious $0 \\to 1 \\to 0$ walk has no clocked stage to run on, because clocked state changes are scheduled, never propagated. Chapters 6 and 7 spent their best constructions making that sampling discipline physical — pulse-width discipline, master-slave, edge triggering — and 7.5's timing budget turned what timing worry remained into margin arithmetic, setup and hold against a period. The asynchronous machine refuses the purchase. It responds the moment its gates settle — no period to wait out, no skew to budget, no clock tree to feed — and in exchange it agrees to be right at every instant, because with no edges there is no 'between' for a glitch to hide in." },
  { kind: 'para', text: "What the clock costs is the other column, and the unit's seats named both entries of it. Speed first: the period is set by the slowest path — 7.2's ripple-versus-synchronous trade was exactly this bill, the whole machine waiting for its slowest traveler on every pulse — and the skew of a wide clock network is a timing problem the clockless design simply does not have. Power second: idle power. A clocked machine burns its clock tree continuously, toggling wires by the thousand while polling a flag that changes once a second, while the asynchronous waiter sits perfectly still until the request arrives — which is why the low-power wait is one of async's honest corners, alongside the arbiter corner and the handshake interface. And the clockless machine's own bill is verification: its races, essential hazards and static glitches must be cured by hand, one adjacency coding, one delay order, one consensus cover at a time, because no edge will sample the mess away. The honest verdict, printed at 8.2's close and repeated here: neither column sweeps. Read both before choosing, and expect to find both in the same system — a clocked core with clockless handshakes at its edges, which is exactly how the machines of Computer Organization are built." },
  { kind: 'para', text: "The second trade is internal to the clockless family: fundamental versus pulse mode — levels versus pulses. Fundamental mode lets inputs be levels, held as long as the world pleases, and pays for that freedom with the two-law contract: only one input changes at a time, and the change is made only when the circuit is stable. The contract is not politeness; it is what makes the flow table meaningful. A simultaneous pair of changes is physically a fiction at gate scale — wires have different lengths, so the circuit receives one change then the other in an order nobody chose — and a change launched from an unsettled cell departs from a state with no name. Pulse mode polices the inputs' very shape instead: inputs arrive as pulses, never two at once; the state changes only on a pulse; and the circuit is stable between pulses. What the shape discipline buys is a peace fundamental mode must forever watch for: since a pulse is assumed over before a new state can circulate around the loops, an input level and its answering output never contest the same wire at the same time. The ancestry is honest on both sides — 6.1's pulse-width cure for the race-around was pulse-mode discipline wearing a clocked badge, the door held open for less than the loop delay; and COA's request/acknowledge handshake is the same contract at protocol scale, two signals agreeing never to be simultaneous. The ledger prints cleanly: levels buy instant response and pay the two laws; pulses buy wire peace and pay the shaping — the world as it arrives, against the world as a disciplined machine would like it to knock." },
  { kind: 'para', text: "The third trade is the unit's sharpest, and the review states it exactly: race-free coding versus delay control — the two cures for the two hazard families. Family one is the race family: simultaneous secondary changes. The critical-race witness — from $y_1y_0 = 00$ with both excitations reading $Y_1Y_0 = 11$, the $y_1$-first order settles $00 \\to 10$ in one basin while the $y_0$-first order settles $00 \\to 01$ in the other — is a defect of structure, and the cure lives in structure: re-code the assignment so every required arc sits at Hamming distance 1, the four-step cycle on $a = 00$, $b = 01$, $d = 11$, $c = 10$, and the race starves, because a single variable cannot race against itself. The non-critical witness — both orders reaching the stable 11, through $00 \\to 10 \\to 11$ or $00 \\to 01 \\to 11$ — shows the family's benign face, but the audit does not trouble itself with faces: make the coding race-free and both faces are gone. Family two is the hazard family, and its serious member is a defect of timing. The essential hazard strikes a machine whose logic is already right — the equations hold at every stable total state — so the cure is delay ordering: make the affected path the longest, the enforced 3 vs 1, and never add logic, because no gate can fix an arrival order. The honest wrinkle inside this family is pinned: the combinational cousins take the logic cure. The static-1 witness $f = xy + x'z$ with $y = z = 1$ must hold 1, walks $[1, 0, 1]$ in the two-level delay model, and is bridged by the consensus term $yz$ — redundant on all 8 rows, yet holding the wire at 1 through the gap; the static-0 dual takes the consensus factor $(y + z)$. So the exam-clean summary: races take the coding cure, essential hazards take the delay cure, static hazards take the cover cure. Restructure the assignment, order the delays, or bridge the cover — and the numbered mini-review below walks the unit's load-bearing facts one last time, cold, before part c turns them into the graded ladder." },
  { kind: 'table', caption: "The three honest trades — what each side buys, what it pays, and the unit's witness that proves the entry.", head: ['The trade', 'What you buy', 'What you pay', "The unit's witness"], rows: [
    ['Clocked vs clockless', 'correctness-by-construction — edges sample settled values, so transients never happened', 'the period of the slowest path, plus the clock network’s skew and idle power', "the essential hazard's $0 \\to 1 \\to 0$ walk: the clock would have sampled it away; the clockless machine must cure it with the delay order 3 vs 1"],
    ['Fundamental vs pulse mode', 'levels held as long as the world pleases, with instant response', 'the two-law contract — one input at a time, and only from stability', 'the pulse-mode census: never two pulses at once, state changes only on a pulse, stable between pulses'],
    ['Race-free coding vs delay control', 'races made structurally impossible — every required arc at Hamming distance 1', 'adjacency is scarce: grow a secondary or route through transient stops; ordered delays spend speed', 'the cycle coded $a = 00$, $b = 01$, $d = 11$, $c = 10$, every arc at distance 1, against the lazy pair $a = 00$, $b = 11$ at distance 2'],
  ] },
  { kind: 'list', marker: 'decimal', items: [
    "**Why does removing the clock expose hazards that chapters 6 and 7 never showed?** Because the clock's edges were the medicine: storage read only at instants, so every transient that settled before an edge never happened. Take the sampler away and the machine must be right at every instant — the race-around's sea, the oscillator's empty column and the essential hazard's double walk all become live design questions.",
    "**Name fundamental mode's two laws, and say why each is needed.** Only one input changes at a time — simultaneous changes are a fiction at gate scale, the circuit receiving them in an order nobody chose. And the change is made only when the circuit is stable — a change launched from an unsettled cell departs from a state with no name.",
    "**Classify the two race witnesses.** Non-critical: from $y_1y_0 = 00$ with $Y_1Y_0 = 11$, the orders $00 \\to 10 \\to 11$ and $00 \\to 01 \\to 11$ both reach the stable 11 — order does not matter. Critical: the same start, but the $y_1$-first order settles $00 \\to 10$ in one basin and the $y_0$-first order settles $00 \\to 01$ in the other — the final state depends on the order.",
    "**Walk the essential hazard and name its cure.** One input change, intended move $0 \\to 1$. The state row flips on the short path at delay 1 while the input's own view lags on the long path at delay 3; the logic computes on the stale mix and the secondary walks $0 \\to 1 \\to 0$. The cure is delay ordering — make the affected path the longest, 3 vs 1 — never added logic, because the equations were already correct at every stable point.",
    "**Give the static-1 census and its cure.** $f = xy + x'z$ with $y = z = 1$ must hold 1 through an $x$ change; the two-level network drops the $xy$ term before the $x'z$ term rises, so the wire walks $[1, 0, 1]$. The consensus term $yz$ is redundant on all 8 rows yet bridges the gap; the static-0 dual takes the consensus factor $(y + z)$.",
    "**Certify a coding race-free on this unit's cycle.** For $a \\to b \\to d \\to c \\to a$, the codes $a = 00$, $b = 01$, $d = 11$, $c = 10$ put all four arcs at Hamming distance 1 — one secondary moves per transition, so no race can form. The lazy pair $a = 00$, $b = 11$ sits at distance 2 and manufactures the race the good coding eliminates.",
    "**Run the six steps on the flagship and read the ledger.** $Y = S + Ey$ over four input columns and two secondary rows gives $4 \\times 2 = 8$ total states; the five-leg walk — set through $(S,E) = (1,0)$, the no-hold drop to $(0,0)$, the raise of $E$ holding 0, the set through the gate at $(1,1)$, and the hold of 1 back at $(0,1)$ — lands exactly where the census says; and every column owns a stable cell, which is precisely the property the oscillator's column lacks.",
    "**State the clockless machine's bill for its speed.** Verification: the machine must be right at every instant, and its defects are cured by hand — one adjacency coding, one delay order, one consensus cover at a time — while the clocked machine pays instead in the period of its slowest path and the idle power of its clock tree.",
  ] },
]

// ==================== seat 8R — part-dld8R-c.ts ====================

// CS RUN 31 · seat 8.R 'Unit 8 Completion Review' · PART c
// Sections 5-7 + the quiz block (V-DLD8R pinned key [4, 3, 2, 1, 0]) + the exercises block.
// Builder assigned by the orchestrator: dld8RScheduleSvg() (the week strip).
// Sibling builders dld8RCensusSvg(), dld8RMapSvg(), dld8RLadderSvg() live in parts a and b — called there only.


/* ------------------------------------------------------------------ */
/* Solution-figure builder (part-c registry name — must match)        */
/* ------------------------------------------------------------------ */

/**
 * The unit-8 spaced-repetition strip. Four day columns — day 1 the reread
 * of 8.1 + 8.2, day 3 the cold self-test, day 5 the L3 designs, day 7 the
 * concept map from memory — above a drill band carrying the two
 * forgettables (the race taxonomy and the essential-hazard cause,
 * re-derived weekly) and a keep band carrying the two keepers (the
 * stability census and the six-step procedure, kept warm by use).
 */
export function dld8RScheduleSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const days: Array<[number, string, string, string, string]> = [
    [32, '#2563eb', 'DAY 1', 'Reread 8.1 + 8.2', 'census + races'],
    [193, '#7c3aed', 'DAY 3', 'Self-test cold', 'all ten rungs'],
    [354, '#d97706', 'DAY 5', 'The L3 designs', 'code, audit, cure'],
    [515, '#059669', 'DAY 7', 'The concept map', 'drawn from memory'],
  ]
  let s = `<svg viewBox="0 0 680 400" role="img" aria-label="The unit-8 spaced-repetition strip. Four day columns: day 1 reread 8.1 and 8.2, day 3 the self-test cold, day 5 the L3 designs, day 7 the concept map from memory. Below them a drill band holds the two forgettables — the race taxonomy and the essential-hazard cause, re-derived weekly — and a keep band holds the two keepers — the stability census and the six-step procedure.">`
  s += `<text x="32" y="30" ${font} font-size="14" font-weight="600" fill="${ink}">The unit-8 week strip — four spaced passes over the forgettables</text>`
  for (const [x, color, day, task, sub] of days) {
    s += `<rect x="${x}" y="50" width="149" height="118" rx="6" fill="${color}" opacity="0.10"/>`
    s += `<rect x="${x}" y="50" width="149" height="118" rx="6" fill="none" stroke="${color}" stroke-width="1.5"/>`
    s += `<text x="${x + 12}" y="74" ${font} font-size="12" font-weight="700" fill="${color}" ${halo}>${day}</text>`
    s += `<text x="${x + 12}" y="100" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${task}</text>`
    s += `<text x="${x + 12}" y="122" ${font} font-size="12" fill="${ink}" ${halo}>${sub}</text>`
  }
  s += `<line x1="32" y1="188" x2="654" y2="188" stroke="${muted}" stroke-width="1" stroke-dasharray="5 4"/>`
  s += `<polygon points="664,188 653,184 653,192" fill="${muted}"/>`
  s += `<text x="348" y="208" text-anchor="middle" ${font} font-size="11" fill="${muted}">the gaps between the passes do the work — spacing, not rereading</text>`
  s += `<rect x="32" y="222" width="632" height="72" rx="6" fill="#dc2626" opacity="0.10"/>`
  s += `<rect x="32" y="222" width="632" height="72" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5"/>`
  s += `<text x="48" y="246" ${font} font-size="12" font-weight="700" fill="#dc2626" ${halo}>DRILL WEEKLY — the forgettables</text>`
  s += `<text x="48" y="268" ${font} font-size="12" fill="${ink}" ${halo}>the race taxonomy — does the final state depend on the order the secondaries flip?</text>`
  s += `<text x="48" y="288" ${font} font-size="12" fill="${ink}" ${halo}>the essential-hazard cause — unequal delays along two paths from one input</text>`
  s += `<rect x="32" y="306" width="632" height="72" rx="6" fill="#059669" opacity="0.10"/>`
  s += `<rect x="32" y="306" width="632" height="72" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>`
  s += `<text x="48" y="330" ${font} font-size="12" font-weight="700" fill="#059669" ${halo}>KEEP WARM — the keepers, kept by use</text>`
  s += `<text x="48" y="352" ${font} font-size="12" fill="${ink}" ${halo}>the stability census — grade every cell by the one test Y = y</text>`
  s += `<text x="48" y="372" ${font} font-size="12" fill="${ink}" ${halo}>the six-step procedure — label, excite, plot, circle, name, output</text>`
  s += `</svg>`
  return s
}

/* ------------------------------------------------------------------ */
/* Blocks — section 5 (self-test ladder), 6 (schedule), 7 (doorstep),   */
/* then the quiz and the exercises                                     */
/* ------------------------------------------------------------------ */

export const blocks8Rc: Block[] = [
  { kind: 'heading', text: 'The self-test ladder — ten questions, cold' },

  {
    kind: 'para',
    text: "This is the point in the review where the book stops talking and you start answering. Take the ladder **cold** — no notes, no scroll-back — and read each rung with the answer half covered: answer aloud, in full sentences, then uncover and grade yourself against the pinned witness. The ladder is honestly laddered. Four rungs of **L1 recall** — the laws, the taxonomy, the cause, the procedure — the things you must be able to recite on demand. Three rungs of **L2 combine** — build a census, classify a race, apply a cure — the things you must be able to do on a blank sheet. Three rungs of **L3 synthesize** — design a coding, audit a table, explain a cure — the things the unit was secretly teaching all along, because designing without the clock is exactly these three moves. Score it honestly: nine or ten right, the doorstep below is yours; seven or eight, re-walk the seat the missed rung came from; six or fewer, return to the census banner of section 1 and take the week plan of section 6 seriously.",
  },
  {
    kind: 'table',
    caption: 'The ladder map — which rung asks what, and the pinned witness that grades it.',
    head: ['Rung', 'Level', 'The ask', 'Graded against'],
    rows: [
      ['Q1', 'L1', 'the two fundamental-mode laws', 'the 8.1 assumptions census'],
      ['Q2', 'L1', 'critical versus non-critical races', 'the two race witnesses of 8.2'],
      ['Q3', 'L1', "the essential hazard's cause and cure", 'the 0 → 1 → 0 witness'],
      ['Q4', 'L1', 'the six-step procedure, in order', 'the 8.3 analysis census'],
      ['Q5', 'L2', 'the stability census of a given excitation', 'the SR-latch census of 8.1'],
      ['Q6', 'L2', 'classify a race from its two orders', 'the critical-race witness of 8.2'],
      ['Q7', 'L2', 'the consensus cure on a 2-level function', 'the $[1, 0, 1]$ census of 8.2'],
      ['Q8', 'L3', 'a race-free coding for a given cycle', 'the four-step cycle witness'],
      ['Q9', 'L3', 'audit a flow table for oscillation', "the $Y = xy'$ oscillator of 8.1"],
      ['Q10', 'L3', 'master-slave as a cure for an async disease', 'the race-around cures of 6.1'],
    ],
  },
  {
    kind: 'para',
    text: "**Q1 (L1).** State the two laws of fundamental-mode operation, and give the reason each one exists. **A.** Law 1: only one input changes at a time — because two simultaneous changes make the next state depend on the order they arrive, an order the transition table never recorded: a race by construction. Law 2: an input changes only when the circuit is stable — because a change delivered while the loop is still in motion asks the logic to answer a question whose previous answer has not yet landed, and the census would be grading a moving target. Together the two laws guarantee that every input event has exactly one next state to find. The pulse-mode contract is the same discipline in pulse dress: inputs arrive as pulses, never two together, state changes only on a pulse, and the machine is stable between pulses.",
  },
  {
    kind: 'para',
    text: "**Q2 (L1).** A race is two or more secondary variables changing at once after a single input change. What separates the critical kind from the non-critical kind, and what is the pinned witness for each? **A.** The separator is the final state, not the ride. Non-critical: both orders end in the same place — the witness starts at $y = 00$ with both excitations reading $Y = 11$, and the $y_1$-first order walks $00 \\to 10 \\to 11$ while the $y_0$-first order walks $00 \\to 01 \\to 11$; both settle at the stable 11, so the order is a curiosity. Critical: the two orders end in different places — the witness starts at $y = 00$ with $Y = 11$, and the $y_1$-first order settles $00 \\to 10$ in basin A while the $y_0$-first order settles $00 \\to 01$ in basin B; one start, two homes, and physics — not logic — picks. The cure for the critical kind is the race-free assignment: re-code so every required transition sits at Hamming distance 1.",
  },
  {
    kind: 'para',
    text: "**Q3 (L1).** What causes an essential hazard, what does the machine do about it, and what is the cure? **A.** The cause is unequal delays along two paths from one and the same input: the state-row flip travels the short path while the old input view is still in flight on the long path, so the machine briefly believes two different things about one signal. The behavior: a change that should move a secondary from 0 to 1 once instead produces the walk $0 \\to 1 \\to 0$ — a spurious double transition from a single intended change. The cure is delay ordering, not logic: make the affected path the longest (the pinned enforcement is 3 versus 1), so both views arrive in the safe order and the single transition survives. No added gate helps — that is the line separating this defect from the static hazards, whose cure is exactly an added gate.",
  },
  {
    kind: 'para',
    text: "**Q4 (L1).** Recite the six-step analysis procedure, one line per step, in order. **A.** (1) Label each feedback path — excitation $Y_i$ out, secondary $y_i$ back. (2) Write the excitation equations $Y = f(\\text{inputs}, y)$. (3) Plot the transition table over inputs $\\times$ secondaries. (4) Circle the stable cells — the cells where $Y = y$. (5) Name the stable states and draw the flow table. (6) Write the output equations $z = f(\\text{inputs}, y)$. The order is not decoration: you cannot circle what you have not plotted, you cannot name what you have not circled, and the output equations come last because they read the state names the flow table just handed them. It is the same disciplined census spirit as the six-step design procedure of 4.1 — analysis is design run backwards, with the circuit standing where the requirements used to be.",
  },
  {
    kind: 'para',
    text: "**Q5 (L2).** Build the stability census for the excitation $Y = S + R'y$ — every column, every stable cell, and the total-state count. **A.** Two inputs, one secondary: the total-state law $2^n \\times 2^m$ gives $2^2 \\times 2^1 = 8$ cells — four columns, two rows. Column $(S, R) = (0, 0)$: $Y = 0 + 1 \\cdot y = y$, so both rows are stable — the memory column, the bit held by the feedback. Column $(1, 0)$: $Y = 1 + 1 \\cdot y = 1$, so the column settles at $y = 1$ — set. Column $(0, 1)$: $Y = 0 + 0 \\cdot y = 0$ — settles at $y = 0$ — clear. Column $(1, 1)$: $Y = 1 + 0 \\cdot y = 1$ — settles at $y = 1$ in the single-output idealization, the forbidden pair showing only in the two-output cross-coupled model of 6.1. The ledger: five stable cells of eight, at least one per column — no oscillation anywhere in this census.",
  },
  {
    kind: 'para',
    text: "**Q6 (L2).** A machine rests at $y = 00$ when both excitations read $Y = 11$. The $y_1$-first order walks $00 \\to 10$ and settles; the $y_0$-first order walks $00 \\to 01$ and settles. Classify the race, name the contrast case, and prescribe the cure. **A.** Critical — the two orders settle in different basins, 10 in basin A and 01 in basin B, so the final state depends on the race order: that is the definition. The contrast case is the non-critical witness of Q2, where the two orders reconverge on 11 — same start, same excitations, and the only difference is that there the two intermediates drain into one home while here they drain into two. The cure is re-coding, not delay control: assign the states so every required transition changes exactly one secondary — Hamming distance 1 — and no race is possible on any move the table asks for. Delay control is the other family's cure; it belongs to the essential hazard, where the two racing things are two views of one input, not two secondaries.",
  },
  {
    kind: 'para',
    text: "**Q7 (L2).** A two-level network realizes $f = xy + x'z$, and $y = z = 1$ is pinned. Apply the consensus cure: name the defect, give the three-instant census, add the cover, and prove the cover is free. **A.** With $y = z = 1$ the steady-state function is $x + x' = 1$ — the wire owes a constant 1 through any change of $x$. The defect: as $x$ falls, the $xy$ gate drops after one gate delay while the $x'z$ path — waiting behind the inverter — has not yet answered; sampled at the three instants, the census reads $[1, 0, 1]$, a static-1 hazard: a 0-glitch on a constant-1 function. The cover: add the consensus term $yz$ — the product of the literals the two terms share — giving $f = xy + x'z + yz$. Freeness: $yz$ reads 1 only where $y = z = 1$, and on those rows an original term already reads 1, so the two function columns agree on all 8 rows. In motion, the $yz$ gate holds 1 for both values of $x$ and bridges the gap. The dual — the factor $(y + z)$ on $g = (x + y)(x' + z)$ — is the same cure in POS dress.",
  },
  {
    kind: 'para',
    text: "**Q8 (L3).** A machine must walk the four-step cycle $a \\to b \\to d \\to c \\to a$. Design a race-free 2-bit coding, prove it edge by edge, and show exactly how a careless coding fails. **A.** The required transitions are the pairs (a, b), (b, d), (d, c) and (c, a). Put the four states on the Gray ring — $a = 00$, $b = 01$, $d = 11$, $c = 10$ — and check the distances: $a$ to $b$ is 00 against 01, one flip; $b$ to $d$ is 01 against 11, one flip; $d$ to $c$ is 11 against 10, one flip; $c$ to $a$ is 10 against 00, one flip. Every required move changes exactly one secondary, so no required move can race — that is the definition of a race-free assignment. The careless coding is the pinned racing witness: assign $a = 00$ and $b = 11$, and the (a, b) transition sits at Hamming distance 2 — both secondaries must change at once, and whichever wins the race decides which intermediate state the machine visits; the table authorized one move and the metal executes two. One flip per required edge is the whole law; edges you never traverse may sit at any distance.",
  },
  {
    kind: 'para',
    text: "**Q9 (L3).** Audit the flow table of the excitation $Y = xy'$ for oscillation columns. Which column fails, why, and what is the general audit rule? **A.** The audit rule first, because it is the stability ledger of 8.3: a column is safe if at least one of its cells is stable, $Y = y$; a column with no stable cell is an oscillator, and no delay tuning repairs it — a slower loop only rings slower. Now the table. With $x = 0$: $Y = 0 \\cdot y' = 0$, so the cell at $y = 0$ is stable and the column passes. With $x = 1$: $Y = y'$, so $y^+ = \\lnot y$ on both rows — the excitation contradicts the secondary everywhere, no cell satisfies $Y = y$, and the column fails. The two total states $(1, 0)$ and $(1, 1)$ form a closed two-cell cycle: the secondary toggles once every loop delay, the machine oscillates at the gate-delay period — 6.1's race-around condition with the clock deleted. The contrast is the flagship of 8.3, $Y = S + Ey$, where every column owns at least one stable cell and the enabled-hold column (0, 1) even owns two. That is the whole audit: walk the columns, demand a stable cell in each, and read an empty column as a diagnosis, not a delay problem.",
  },
  {
    kind: 'para',
    text: "**Q10 (L3).** The master-slave construction is clocked hardware, yet it is a cure for an asynchronous disease. Explain the disease and the cure. **A.** The disease is 6.1's race-around condition: a level-sensitive storage loop — the JK pair with $J = K = 1$ — feeds its own output back through a still-open input window; the moment the state changes, the new value is already at the gate as a fresh input, and the loop races around for exactly as long as the level stays up. It is the oscillator of 8.1 with a pulse for a shore. The cure is architectural: split the storage into a master and a slave driven in opposite phases, so the loop is never end-to-end open — while the master is transparent the slave is locked, and the feedback returns the old, settled value; when the slave opens to commit, the master has locked and cannot hear the just-committed change until the next phase. The two doors are never open together, so the loop can never see its own consequences — the second fundamental-mode law, enforced by wiring instead of by discipline. Of the three cures of 6.1 — pulse-width discipline, master-slave, edge triggering — it is the one that scales: clock every master-slave pair and you have built the synchronous mind of chapter 7.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What a miss means',
    text: "Grade the ladder by level, not by count alone. A miss on Q1 through Q4 is a recall miss — the pinned verdicts did not survive the week, and the seat the rung came from goes back on the reread list. A miss on Q5 through Q7 is a practice miss — you knew the facts but could not run them; redo the worked exercises of 8.1 and 8.2 with the solutions covered. A miss on Q8 through Q10 is a synthesis miss, and those are the rungs that matter most, because designing without the clock *is* those three moves: coding, auditing, curing. Take day 5 of the week plan before you touch the doorstep, and do not reread your way past it — rebuild the answer from a blank page, which is the only proof of synthesis there is.",
  },

  { kind: 'heading', text: 'The spaced-repetition schedule — drill the forgettables, keep the keepers' },

  {
    kind: 'para',
    text: "Not everything in this unit decays at the same rate, and an honest schedule admits it. The two **forgettables** are the race taxonomy and the essential-hazard cause, and they are forgettable for identifiable reasons. The taxonomy is a classification pair whose two members differ only in their ending — both witnesses start at $y = 00$ with $Y = 11$, and one reconverges on 11 while the other splits into basins A and B; memory keeps the start and drops the differentiator. The essential-hazard cause carries a cure with a *not* in it — delay ordering, not added logic — and the *not* is always the first thing the memory loses. So these two go on a weekly re-derivation loop, and the verb matters: not reread but **re-derive**. Rebuild both race witnesses from the one shared start and let the endings differ; restate the hazard's cause (unequal delays along two paths from one input), its walk ($0 \\to 1 \\to 0$), its cure (make the affected path the longest, 3 versus 1) and its *not* (no added gate helps). If you can produce those from nothing, weekly, the pair is yours.",
  },
  {
    kind: 'para',
    text: "The two **keepers** need no drill, and pretending otherwise wastes the week. The stability census — the one test $Y = y$, applied cell by cell until every column is graded — and the six-step procedure recur everywhere: every analysis of 8.3 is the procedure in motion, every audit of a flow table is the census in motion, and both return in chapter 9, where the synthesis flow's race and hazard audits hand you reports written in exactly this vocabulary. Items you use that often are kept warm by the using; the schedule leans on them daily without ever scheduling them. That asymmetry is the design principle of the whole week: drill what decays, trust what recurs.",
  },
  {
    kind: 'para',
    text: "So the week. **Day 1** — reread 8.1 + 8.2, the ground floor: the latch census with its memory column, the gated-D census, the race witnesses and the hazard taxonomy, read with a pencil, re-deriving each census cell by cell rather than skimming. **Day 3** — take the ten-rung self-test cold, above, and grade it honestly; a cold attempt two days after the reread is where spacing starts paying. **Day 5** — the L3 designs, rebuilt from a blank page: the race-free ring for the four-step cycle, the oscillation audit of the $Y = xy'$ table, the master-slave explanation. **Day 7** — the concept map from memory: draw the five-node walk of section 2 on a blank sheet — clocked flip-flop, the async view, the race problem, the analysis discipline, the honest verdict — and name what each edge carries. Then the loop closes: once a week, re-derive the two forgettables, and if either fails, the next day-1 slot reopens the seat it came from. The gaps between passes are where the memory consolidates; rereading on day 1 and day 2 feels more diligent and works worse.",
  },

  { kind: 'heading', text: 'The doorstep — chapter 9, computer organization, and the GATE radar' },

  {
    kind: 'para',
    text: "The next door opens onto **chapter 9, Programmable and Modern Logic**, and the asynchronous burden you have carried by hand gets a carrier. In the HDL and synthesis flow you describe behavior — a state machine, a datapath — and the tool maps it onto gates. Everything this unit did by hand, the modern flow does by construction: the synthesizer inserts hazard covers, so the consensus term you added yourself on the $[1, 0, 1]$ witness appears in the netlist because the tool put it there; static timing analysis walks the delay paths the essential hazard warned about, and reports the ones that race; the state-assignment tools hunt for encodings with the race-free property — required transitions at Hamming distance 1 — before the first gate is drawn. None of this retires you, because the tool's reports are written in this unit's vocabulary. You cannot audit what the tool inserted — you cannot even read the line that says a cover was added — if you cannot name the defect the cover cures. The burden shifts from hand-cured to tool-audited; the literacy requirement does not shift at all.",
  },
  {
    kind: 'para',
    text: "The second door is **computer organization and architecture**, and it is the more surprising one: async thinking does not stay in the async chapter. A handshake — a request and an acknowledge crossing between two clock domains that no single clock governs — is a fundamental-mode contract in miniature, and its correctness argument is a stability argument. The arbiter problem — two requesters, one resource, and no clock on hand to serialize the requests — is decided in fundamental mode by exactly the machinery of 8.1 and 8.2: the metastability corner, where two paths race and neither view wins promptly, is the critical race and the essential hazard wearing real-world clothes. When COA asks you to reason about a two-phase handshake or a fair arbiter, the census and the race taxonomy are the working tools.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE radar for this unit',
    text: "Hazards, races and flow tables are repeat marks across the papers, and the asks come in four shapes. The census ask: a transition table is handed over — circle the stable cells ($Y = y$), count the total states ($2^n \\times 2^m$, the pinned $4 \\times 4 = 16$ for the two-input two-secondary witness), or spot the memory column with its two stable cells. The taxonomy ask, always with matched cures: critical race — race-free assignment, one flip per required edge; essential hazard — delay ordering, make the affected path the longest; static-1 — the consensus term; static-0 — the consensus factor. The census-walk ask: the $[1, 0, 1]$ three-instant sampling, and why the cover is free on all 8 rows. The procedure ask: the six steps in order, and what each step needs from the one before. The favorite trap stays the classification one — a glitch is not a race: races run between secondaries inside the feedback machine, hazards live in the combinational cloud.",
  },
  {
    kind: 'para',
    text: "Which closes the unit. Chapter 8 removed the clock, and the removal was not a simplification but a disclosure: the memory fell into the feedback delay, the races and hazards the clock had been quietly absorbing surfaced one by one, and the discipline that tamed them — the two laws, the census, the race-free coding, the delay order, the consensus cover, the six steps — turned out to be the vocabulary the rest of the field uses whenever a clock cannot reach. You now hold the census banner, the concept map, the bloodlines, the honest trades, and a week plan that keeps them alive. The doorstep swings open onto chapter 9, where the tools take over the curing and leave you the auditing — and the audit is exactly what this unit taught. Walk through.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Fundamental-mode operation rests on two pinned laws about input changes. Which option states the pair correctly?',
        options: [
          'At most two inputs may change together, provided the circuit is stable',
          'Inputs arrive as narrow pulses, and state may change between the pulses',
          'Only one input changes at a time, and it may change while the circuit is unstable',
          'Inputs change only at sampling instants set by a common clock',
          'Only one input changes at a time, and it changes only while the circuit is stable',
        ],
        answer: 4,
        explain:
          "Correct is the last option: law 1 — only one input changes at a time; law 2 — the change is made only while the circuit is stable. Law 1 exists because two simultaneous changes make the next state depend on an arrival order the transition table never recorded — a race by construction; law 2 exists because an event delivered mid-motion asks the logic to answer while the previous response is still in flight. The first option doubles the allowance — two simultaneous changes are exactly what law 1 forbids, stable or not. The second option is the pulse-mode contract in fundamental-mode clothes, and it misstates even pulse mode: a pulse-mode machine changes state only on a pulse and is stable between pulses. The third option keeps law 1 but deletes law 2 — changing while unstable is precisely the freedom fundamental mode cannot afford. The fourth option describes a synchronous machine; the clock is exactly what this chapter removed.",
      },
      {
        q: "From $y = 00$ with both excitations reading $Y = 11$, the $y_1$-first order settles at 10 (basin A) while the $y_0$-first order settles at 01 (basin B). Name the defect and its cure.",
        options: [
          'A non-critical race — both orders end in the same state, so no cure is needed',
          'An essential hazard — the cure is delay ordering, making the affected path the longest',
          'A static-1 hazard — the cure is adding the consensus term',
          'A critical race — the cure is a race-free assignment, one flip per required transition',
          'An oscillation — the cure is widening the clock period',
        ],
        answer: 3,
        explain:
          "Correct is the fourth option: the final state depends on the order the secondaries flip — the definition of a critical race — and the cure is the race-free assignment, re-coding so every required transition sits at Hamming distance 1 and only one secondary ever changes on a required move. The first option describes the other witness: in the non-critical case both orders reconverge on the stable 11; here they diverge into basins A and B. The second option names the wrong family — the essential hazard comes from unequal delays along two paths from one input, not from two secondaries racing, and its delay-order cure does nothing for a state-assignment defect. The third option moves to the combinational cloud — static hazards are 0-glitches on constant wires, witnessed by the $[1, 0, 1]$ census and cured by a redundant term, which cannot touch a coding. The fifth option is doubly wrong: fundamental mode has no clock to widen, and nothing here oscillates — the machine settles, just into whichever basin physics picks.",
      },
      {
        q: 'In the six-step analysis procedure, what happens immediately after the transition table is plotted?',
        options: [
          'The output equations $z = f(\\text{inputs}, y)$ are written',
          'The stable states are named and the flow table is drawn',
          'The stable cells — the ones where $Y = y$ — are circled',
          'Each feedback path is labelled with its excitation and secondary',
          'The excitation equations $Y = f(\\text{inputs}, y)$ are written',
        ],
        answer: 2,
        explain:
          "Correct is the third option: circling the stable cells is step 4, and it is the step that turns a table of next-state values into a state machine — a cell is stable exactly when the excitation equals the secondary, $Y = y$. The first option is step 6, the last step, because the output equations read the state names the flow table hands them. The second option is step 5, which cannot run before the circling — naming the states is naming the circled cells. The fourth option is step 1, the labelling of the feedback paths, which precedes any equation. The fifth option is step 2, the excitation equations, which precede the plot itself. The order is the discipline — label, excite, plot, circle, name, output — and you cannot name what you have not circled.",
      },
      {
        q: "One intended input change should move a secondary from 0 to 1 once. Instead the machine walks $0 \\to 1 \\to 0$. What is the defect, and what is the cure?",
        options: [
          'A critical race — cure it with a race-free assignment',
          'An essential hazard — cure it by making the affected path the longest',
          'A dynamic hazard — cure it with a consensus term',
          'A static-1 hazard — cure it with the consensus term $yz$',
          'An oscillation — cure it by removing the feedback loop',
        ],
        answer: 1,
        explain:
          "Correct is the second option: the double move $0 \\to 1 \\to 0$ from a single intended change is the essential-hazard witness — unequal delays along two paths from the same input deliver the state-row flip on the short path while the old input view is still in flight on the long path — and the cure is delay ordering: enforce the order and make the affected path the longest (the pinned enforcement is 3 versus 1); no added gate helps. The first option misreads the witness: a critical race needs two secondaries changing at once, not one secondary moving twice from a delay accident. The third option stays in the combinational cloud — a dynamic hazard is three transitions where one was intended, on an output wire, and it resists the one-gate consensus fix anyway. The fourth option names the static-1 witness, the $[1, 0, 1]$ dip on a constant-1 wire; the term $yz$ cures that dip, not a sequential double move. The fifth option is wrong twice — the machine settles, at 0, the wrong home; and removing the feedback would remove the memory, which is to say the machine.",
      },
      {
        q: "In the SR-latch fundamental-mode census of $Y = S + R'y$, which column is the memory column, and why?",
        options: [
          '$(S, R) = (0, 0)$: $Y = y$ there, so both $y = 0$ and $y = 1$ are stable — the bit is held by the feedback',
          '$(S, R) = (1, 0)$: the set column, which is what remembering looks like',
          '$(S, R) = (0, 1)$: the clear column holds the cleared bit',
          '$(S, R) = (1, 1)$: both inputs active is the strongest hold',
          'There is no memory column — every column settles to a unique state',
        ],
        answer: 0,
        explain:
          "Correct is the first option: with $S = R = 0$ the excitation collapses to $Y = 0 + 1 \\cdot y = y$, so each row is its own next state — two stable cells in one column — and the bit survives the command's departure because the feedback, not the input, supplies the 1. The set column does command $y = 1$, since $Y = 1 + 1 \\cdot y = 1$, but a command is not a hold: it overwrites whatever was there, and the remembering happens only after the inputs return to the quiet column. The clear column makes the symmetric error — it forces $y = 0$ and holds nothing on its own. The $(1, 1)$ column settles $y = 1$ in the single-output idealization, but it is the forbidden pair of the two-output cross-coupled model of 6.1 — the column you never command, not a hold. And the last option denies the census itself: two rows, two stable cells, one column — that double stability is the entire point of a latch; a machine whose every column settled uniquely would be a wire, not a memory.",
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the two laws of fundamental-mode operation and the pulse-mode contract, and name the requirement the two modes share.',
            solution: [
              'Take the fundamental-mode laws as a pair of promises about input events: the first bans multiplicity, the second bans impatience.',
              "So, law 1 — only one input changes at a time: two simultaneous changes would make the next state depend on an arrival order the transition table never recorded, which is a race by construction.",
              "Now, law 2 — the change is made only while the circuit is stable: an input event delivered mid-motion asks the logic to respond while the previous response is still in flight, so no next state can be assigned honestly.",
              'Check the pulse-mode contract: inputs arrive as pulses, never two together; state changes only on a pulse; and the circuit is stable between pulses — the level-versus-pulse contrast pinned in 8.1.',
              'Hence the shared spine: never two input events at once — fundamental mode enforces it by law on levels, pulse mode by pulse discipline on events; both exist so that one event has exactly one next state.',
            ],
            answer:
              'Law 1 — one input at a time; law 2 — change only when stable; pulse mode — pulse inputs, never two together, change only on a pulse, stable between pulses; the shared spine is single-event discipline.',
          },
          {
            q: "Sort the unit's four central artifacts — the race taxonomy, the essential-hazard cause, the stability census, the six-step procedure — into forgettables and keepers, and lay out the week plan that drills the first pair and leans on the second.",
            solution: [
              'Take the four artifacts and ask one question of each: does ordinary use keep it warm, or does the memory drop it on its own?',
              'So, the forgettables are the race taxonomy and the essential-hazard cause — a classification pair whose two members differ only in their ending, and a cause whose cure carries the word *not* (delay ordering, not added logic) that memory drops first; both go on the weekly re-derivation loop.',
              'Now, the keepers are the stability census and the six-step procedure — the census test $Y = y$ and the step order recur in every analysis, every audit, and again in the synthesis reports of chapter 9, so use itself is the drill.',
              'Check the week plan: day 1 reread 8.1 + 8.2; day 3 take the ten-rung self-test cold; day 5 redo the L3 designs from a blank page; day 7 draw the concept map from memory.',
              'Hence two items drilled weekly, two items kept warm by use, and four spaced passes — reading, recall, design, map — that never ask the same thing twice.',
            ],
            answer:
              'Forgettables: the race taxonomy and the essential-hazard cause, re-derived weekly. Keepers: the stability census and the six-step procedure, kept warm by use. The week: day 1 reread 8.1 + 8.2, day 3 the self-test cold, day 5 the L3 designs, day 7 the map from memory.',
            figures: [
              {
                caption:
                  'the week strip — day 1 the reread of 8.1 + 8.2, day 3 the cold self-test, day 5 the L3 designs, day 7 the map from memory; the drill band below carries the two forgettables, the keep band the two keepers',
                svg: dld8RScheduleSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Build the stability census for the SR-latch excitation $Y = S + R'y$: give the total-state count, grade every column, and read the stability ledger.",
            solution: [
              "Take the census frame: two inputs $(S, R)$ and one secondary $y$, so the total-state law $2^n \\times 2^m$ gives $2^2 \\times 2^1 = 8$ cells — four columns, two rows.",
              "So, the quiet column $(0, 0)$: $Y = 0 + 1 \\cdot y = y$ — both rows stable, the memory column; the bit is held by the feedback, not by the inputs.",
              "Now, the command columns: $(1, 0)$ gives $Y = 1 + 1 \\cdot y = 1$ and settles at $y = 1$ (set); $(0, 1)$ gives $Y = 0 + 0 \\cdot y = 0$ and settles at $y = 0$ (clear); $(1, 1)$ gives $Y = 1 + 0 \\cdot y = 1$ and settles at $y = 1$ in the single-output idealization — the forbidden pair lives in the two-output cross-coupled model of 6.1.",
              'Check the cell count: two stable cells in the memory column plus one in each of the other three columns — five stable cells of eight.',
              "Hence the ledger: every column owns at least one stable state — no oscillation anywhere in this census, unlike the $x = 1$ column of the oscillator of 8.1, which owns none.",
            ],
            answer:
              '8 total states; stable cells: (0, 0) at both y (the memory column), (1, 0) and (1, 1) at y = 1, (0, 1) at y = 0 — five stable cells of eight, every column owned, no oscillation.',
          },
          {
            q: "The wire of $f = xy + x'z$ with $y = z = 1$ is sampled at three instants as $x$ falls from 1 to 0. Give the census, name the defect, apply the cure, and prove the cure is free.",
            solution: [
              "Take the steady state first: with $y = z = 1$ the function collapses to $x + x' = 1$ — the wire owes a constant 1 across the change, so any dip is a defect.",
              "So, the three instants: before the fall the $xy$ gate holds the wire at 1; inside the gap the $xy$ gate has dropped while the $x'z$ path — waiting behind the inverter — has not yet answered, so both product gates read 0; after the slow path answers the wire returns to 1 — the census $[1, 0, 1]$, a static-1 hazard.",
              "Now, the cure: add the consensus term $yz$, the product of the literals the two terms share, giving $f = xy + x'z + yz$.",
              'Check freeness: $yz$ reads 1 only on the rows with $y = z = 1$, and on those rows an original term already reads 1, so the two function columns agree on all 8 rows — the cover changes nothing at rest.',
              "Hence the bridge: with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$ and never blinks while the two original gates swap, so the OR reads $0 + 0 + 1 = 1$ through the gap — the hazard is gone and the function never knew.",
            ],
            answer:
              "Census $[1, 0, 1]$ — a static-1 hazard; the consensus term $yz$ is redundant on all 8 rows and holds the wire at 1 through the gap.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A machine must walk the four-step cycle $a \\to b \\to d \\to c \\to a$. Design a race-free 2-bit coding, prove it edge by edge, and show how the coding that assigns $a = 00$ and $b = 11$ fails.',
            solution: [
              'Take the required transitions as pairs: (a, b), (b, d), (d, c) and (c, a) — four moves, and each must change exactly one secondary for the coding to be race-free.',
              'So, place the four states on the Gray ring: $a = 00$, $b = 01$, $d = 11$, $c = 10$.',
              'Now, check the edges: $a$ to $b$ is 00 against 01 (one flip); $b$ to $d$ is 01 against 11 (one flip); $d$ to $c$ is 11 against 10 (one flip); $c$ to $a$ is 10 against 00 (one flip) — every required move is a single-variable transition, so no race is possible on any move the table asks for.',
              'Check the racing coding: $a = 00$ against $b = 11$ sits at Hamming distance 2, so the (a, b) move demands both secondaries at once — whichever flips first chooses the intermediate state, which is precisely the race the ring eliminates.',
              'Hence the assignment is the pinned race-free witness — one flip per required edge — and the general law: required transitions at Hamming distance 1; edges never traversed may sit at any distance.',
            ],
            answer:
              'a = 00, b = 01, d = 11, c = 10 — all four cycle edges at Hamming distance 1; the a = 00, b = 11 coding puts the (a, b) move at distance 2 and races.',
          },
          {
            q: "Audit the flow table of the excitation $Y = xy'$ for oscillation columns: state the audit rule, grade both columns, and give the verdict.",
            solution: [
              'Take the audit rule from the stability ledger of 8.3: a column passes if at least one of its cells satisfies $Y = y$; a column with no stable cell is an oscillator, and no delay value repairs it — a slower loop only rings slower.',
              "So, grade the $x = 0$ column first: $Y = 0 \\cdot y' = 0$ on both rows, so the cell at $y = 0$ is stable and the column passes — the machine can rest there.",
              "Now, the $x = 1$ column: $Y = 1 \\cdot y' = y'$, so $y^+ = \\lnot y$ on both rows — the excitation contradicts the secondary everywhere, no cell satisfies $Y = y$, and the column fails.",
              'Check the consequence: the two total states $(1, 0)$ and $(1, 1)$ form a closed two-cell cycle — the secondary toggles once every loop delay and the circuit oscillates at the gate-delay period, which is the race-around condition of 6.1 with the clock deleted.',
              "Hence the verdict: one safe column, one oscillator column — the machine is usable only while $x = 0$, and the repair is structural: change the excitation so agreement becomes possible, exactly as the SR law $Y = S + R'y$ does by keeping its $y$ term alive.",
            ],
            answer:
              'The x = 0 column owns a stable cell; the x = 1 column owns none — $y^+ = \\lnot y$ on both rows, a closed two-cell cycle oscillating at the gate-delay period.',
          },
          {
            q: 'A classmate keeps swapping the critical-race witness and the essential-hazard witness on every cold attempt. Design the seven-day drill that separates them for good, using the pinned week plan as the skeleton.',
            solution: [
              'Take the confusion at its root: both witnesses are order-sensitivities, so the drill must force the one difference weekly — a race is the order two secondaries flip; an essential hazard is the order two views of one input arrive.',
              'So, day 1 — reread 8.1 + 8.2 with one question in hand: for each witness, what exactly is racing? The race witnesses race secondaries ($00 \\to 10$ versus $00 \\to 01$, the basins A and B split); the essential hazard races delays (the short-path row flip versus the late old-input view).',
              'Now, day 3 — the cold self-test, where rungs Q2 and Q3 grade exactly this pair against the pinned verdicts: the basin split for the race, the $0 \\to 1 \\to 0$ double move for the hazard.',
              'Check day 5 — the L3 designs: re-derive the race-free ring (the cure for the race family: one flip per required edge) and the delay-order cure (make the affected path the longest, 3 versus 1); matching each cure to its defect is the real separation, because the two cures share nothing.',
              'Hence day 7 — the map from memory: the two witnesses sit on different edges of the concept map, the race problem and the analysis discipline; drawing them apart closes the week, and the loop repeats weekly until both re-derivations land cold two weeks running.',
            ],
            answer:
              'Day 1 the witnesses reread with the what-races question in hand; day 3 rungs Q2 and Q3 taken cold; day 5 the two cures re-derived and matched; day 7 the map drawn with each witness on its own edge — repeated weekly.',
            figures: [
              {
                caption:
                  'the drill bands of the week strip — the race taxonomy and the essential-hazard cause on the weekly re-derivation band, the stability census and the six-step procedure kept warm below',
                svg: dld8RScheduleSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 8.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson8R: Lesson = {
  id: 'dld-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: ['the unit census: three seats, three engine-verified flagships', 'the concept map: clocked flip-flop to the async view to the race problem to the analysis discipline to the honest verdict', 'the three bloodlines: instability, coding, census', 'the honest trades recap: clocked versus clockless, fundamental versus pulse, coding versus delay control', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: forgettables against keepers', 'the doorstep: programmable logic, handshakes and arbiters'],
  objectives: ['recite the unit census and match each flagship to its engine verdict', 'walk the concept map edge by edge and name the bridge each edge carries', 'trace the three bloodlines through the unit and into the shelf', 'take the ten-question self-test cold and grade against the pinned witnesses', 'schedule the week: drill the race taxonomy and the essential-hazard cause, keep the censuses'],
  prerequisites: ['dld-designing-without-the-clock', 'dld-races-essential-hazards', 'dld-analysis-fundamental-mode'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-async-census'],
  blocks: [...blocks8Ra, ...blocks8Rb, ...blocks8Rc],
}

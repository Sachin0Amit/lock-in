import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: "A review lesson owes you two things: an honest inventory of what the unit actually established, and a map you can carry away. This lesson delivers both, then adds the bloodlines, the trades recap and the self-test ladder in the sections that follow. The inventory comes first, and it is a census in the strict sense this book has used since 2.4's gate census: not a summary of impressions but a counted list, every entry engine-verified before it was printed. Three seats took the clock away in three different ways. Seat 8.1 asked what remains of a sequential machine when the clock is deleted, and answered with the SR latch's fundamental-mode census, the gated-D census and the oscillator that refuses to rest. Seat 8.2 asked what breaks when several loops must move at once, and answered with the two race witnesses, the race-free coding and the hazard census with its consensus cures. Seat 8.3 asked how any such circuit can be audited, and answered with the six-step procedure walked on the $Y = S + Ey$ flagship. The banner below gathers the three verdicts side by side — read it as the unit's table of contents, proved true." },
  { kind: 'figure', caption: "The unit census banner — three columns, one per seat, each carrying its engine-verified flagships: 8.1 the memory column of the SR-latch census, the gated-D law $Y = DE + yE'$, the oscillation witness and the 16-total-state census; 8.2 the two race witnesses, the race-free coding a = 00, b = 01, d = 11, c = 10 against the distance-2 trap, the essential-hazard cure by delay order 3 vs 1, and the static-1 census $[1, 0, 1]$ with its consensus cure; 8.3 the six-step procedure, the $Y = S + Ey$ census and the five-leg walk with its stability ledger.", svg: dld8RCensusSvg() },
  { kind: 'para', text: "Seat 8.1, designing without the clock, began where chapter 6 left the matter: the flip-flop was a manufactured component, a device built to hold a bit against the passage of time, and the clock was the contract that kept it honest. Remove both and what remains is startlingly little — a combinational circuit with feedback, the gates of chapters 2 through 4 wired so that some outputs fold back into their own inputs. The memory is not a component any more; it is the loop delay $\\Delta t$ itself, and the whole analysis stands on one named pair: the excitation $Y$ the logic computes now, the secondary $y$ the loop holds from one trip ago, and the loop law $y(t + \\Delta t) = Y(t)$ binding them. On that spine the seat ran its censuses. The SR-latch excitation $Y = S + R'y$ over the four input columns in Gray order gave the fundamental-mode census: the $(0,0)$ column holds both rows — the memory column, the bit kept by feedback alone — while $(1,0)$ sets to $y = 1$, $(0,1)$ clears to $y = 0$, and $(1,1)$ settles at $y = 1$ in the single-output idealization: five stable cells, three in motion. The gated-D excitation $Y = DE + yE'$ counted 8 rows and showed 7.1's mux law returning without a clock: $E = 1$ writes $D$, $E = 0$ holds $y$. And the oscillator — $Y = xy'$ held at $x = 1$ — produced the failure mode: $y^+ = \\lnot y$ on both rows, no circled cell anywhere in the column, a square wave at the gate-delay period, which is 6.1's race-around condition with the clock deleted. The bookkeeping that kept all three honest is the total-state census, $2^n \\times 2^m$ cells: the two-input, two-secondary example counts $4 \\times 4 = 16$ total states, every one examined." },
  { kind: 'equation', latex: "Y = S + R'y \\qquad Y = DE + yE'", note: "The unit's two memory excitations side by side. The SR latch keeps its bit because the excitation retains a $y$ term, so once the loop rests the feedback alone can hold it; the gated-D latch builds the same hold into $Y = DE + yE'$ — $E = 1$ writes, $E = 0$ holds. Burn the $y$ term out, as the oscillator does, and the memory burns down with it." },
  { kind: 'formula', name: 'The total-state census', latex: '2^n \\times 2^m', note: "$n$ input variables give $2^n$ columns and $m$ secondary variables give $2^m$ rows; the unit's running example — two inputs, two secondaries — counts $4 \\times 4 = 16$ total states, and each of the 16 must face the stability test $Y = y$ before the circuit is trusted." },
  { kind: 'para', text: "Seat 8.2 inherited the instability and dissected it. A transition is a race when it commands two or more secondaries to change at once, and the seat pinned both species of witness from the same starting cell, $y = 00$ with both excitations commanded $Y = 11$. In the non-critical witness, the y1-first order walks $00 \\to 10 \\to 11$ while the y0-first order walks $00 \\to 01 \\to 11$ — both orders land on the same stable 11, so the order does not matter. In the critical witness the middle states are stable traps: the y1-first order settles at 10 in basin A while the y0-first order settles at 01 in basin B, and the final state depends on the race order — order-sensitivity is the entire disease. The structural cure is the coding: a = 00, b = 01, d = 11, c = 10 puts every hop of the four-step cycle a-b, b-d, d-c, c-a at Hamming distance 1, a single-variable transition in which no race is possible, while the racing coding a = 00, b = 11 sits at distance 2 and forces both secondaries to move together. Not every defect yields to structure. The essential hazard — one input change that should move a secondary $0 \\to 1$ once, arriving through unequal paths so the machine executes $0 \\to 1 \\to 0$ — is cured by ordering the delays, making the affected path the longest, 3 vs 1, not by adding logic. And the combinational cousins closed the seat: $f = xy + x'z$ with $y = z = 1$ should hold 1 for both values of $x$, yet the two-level network walks $1 \\to 0 \\to 1$, the census $[1, 0, 1]$; the consensus term $yz$ is redundant on all 8 rows yet bridges the gap, and the static-0 dual $g = (x + y)(x' + z)$ with $y = z = 0$ takes the consensus factor $(y + z)$." },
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
  { kind: 'para', text: "Read down the census table and the unit's real shape emerges: it is not three topics but one test applied three ways. The test is stability, $Y = y$, asked of a cell. Seat 8.1 asked it of the memory column and found the bit surviving on feedback alone; seat 8.2 asked it of a transition and found the order mattering; seat 8.3 asked it of every column and found the ledger. Notice, too, how the cures sort themselves into exactly two families — a sorting worth memorising before the honest-trades recap makes it official. The structural cures change the logic without touching time: keep the $y$ term in the excitation so the memory can hold, re-code the states so every required hop sits at Hamming distance 1, add the consensus term that is redundant to the truth table but bridges the transient gap. The temporal cures leave the logic alone and discipline the delays instead: the 3-vs-1 ordering that saves the essential-hazard machine. Nothing else in the unit: every defect is cured one of these two ways or not at all, and the oscillator — the witness with no stable cell anywhere — is the case no cure reaches intact, because its excitation has burned the memory out; the repair is to change the function, which is the structural cure in its purest form." },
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

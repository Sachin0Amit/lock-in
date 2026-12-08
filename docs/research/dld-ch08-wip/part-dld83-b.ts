import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 8.3 — part B (spec sections 3-4 of the arc): the analysis walk — the
// census of the set-dominant gated cell Y = S + Ey read as a machine, five
// legs from the idle home cell to the enabled memory column, with the walk
// table as the section's spine and Illustration 2, the five-leg walk
// narrated; then the step from transition table to flow table — naming the
// five stable states a through e, the primitive flow table, the merge step
// (6.3's reduction lesson returning at async level), and the output map with
// the Mealy/Moore honesty at async level (outputs must also be hazard-free).
// CS RUN 31 swarm. Carries the two part-B SVG builders:
//   dld83TransitionSvg — the 4x2 transition table, stable cells circled,
//     the walk's five legs arrowed (dashed input hops, solid state motions);
//   dld83FlowTableSvg — the primitive five-row flow table, the compatibility
//     brackets, and the merged two-row named-state flow table.
// Parts a/c import nothing from here; they only CALL these builders.
// ---------------------------------------------------------------------------

export function dld83TransitionSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const colX = [210, 330, 450, 570]
  const rowCy = [144, 244]
  const cell = [
    ['0', '0', '1', '1'],
    ['0', '1', '1', '1'],
  ]
  const stable = [
    [true, true, false, false],
    [false, true, true, true],
  ]
  let s = ''
  s += `<svg viewBox="0 0 700 380" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The flagship transition table for the set-dominant gated cell, excitation Y = S plus E times y, with the five-leg analysis walk drawn over it. A grid of four input columns labelled 00, 01, 10, 11 for the pair S E and two secondary rows y = 0 and y = 1. Each cell prints the excitation: row y = 0 reads 0, 0, 1, 1 across the four columns; row y = 1 reads 0, 1, 1, 1. Five cells are stable and circled: row y = 0 in columns 00 and 01, row y = 1 in columns 01, 10 and 11; the three amber digits are unstable cells. Five numbered legs: dashed violet input hops and solid blue state motions. Leg 1 hops row y = 0 from column 00 to column 10, then moves down to y = 1. Leg 2 hops row y = 1 from column 10 to column 00, then moves up to y = 0. Leg 3 hops row y = 0 to column 01 and stays at 0. Leg 4 hops row y = 0 from column 01 to column 11, then moves down to y = 1. Leg 5 hops row y = 1 back to column 01 and stays at 1.">`
  s += `<text x="350" y="26" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the transition table under the five-leg walk — Y = S + E·y</text>`
  s += `<text x="350" y="45" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>columns = the input pair (S, E) · rows = the secondary y · each cell prints the excitation Y = S + E·y</text>`
  // header band and labels
  s += `<rect x="150" y="62" width="480" height="32" fill="${ink}" fill-opacity="0.06"></rect>`
  const heads = ['00', '01', '10', '11']
  for (let c = 0; c < 4; c++) {
    s += `<text x="${colX[c]}" y="82" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${heads[c]}</text>`
  }
  s += `<text x="138" y="82" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>(S, E)</text>`
  s += `<text x="138" y="149" text-anchor="end" font-size="12" fill="${ink}" ${halo}>y = 0</text>`
  s += `<text x="138" y="249" text-anchor="end" font-size="12" fill="${ink}" ${halo}>y = 1</text>`
  // cells: circled digits are stable (Y = y), amber digits are unstable
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const x = colX[c]
      const cy = rowCy[r]
      if (stable[r][c]) {
        s += `<circle cx="${x}" cy="${cy}" r="13" fill="none" stroke="${accent}" stroke-width="1.8"></circle>`
        s += `<text x="${x}" y="${cy + 4.5}" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>${cell[r][c]}</text>`
      } else {
        s += `<text x="${x}" y="${cy + 4.5}" text-anchor="middle" font-size="13" font-weight="600" fill="${warn}" ${halo}>${cell[r][c]}</text>`
      }
    }
  }
  // dashed input hops (one input changes, y waits): legs 1, 2, 3, 4, 5 horizontal halves
  s += `<line x1="224" y1="176" x2="433" y2="176" stroke="${accent2}" stroke-width="1.5" stroke-dasharray="5 3"></line>`
  s += `<polygon points="433,172.5 433,179.5 440,176" fill="${accent2}"></polygon>`
  s += `<line x1="224" y1="112" x2="311" y2="112" stroke="${accent2}" stroke-width="1.5" stroke-dasharray="5 3"></line>`
  s += `<polygon points="311,108.5 311,115.5 318,112" fill="${accent2}"></polygon>`
  s += `<text x="272" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="${accent2}" ${halo}>3</text>`
  s += `<line x1="342" y1="104" x2="569" y2="104" stroke="${accent2}" stroke-width="1.5" stroke-dasharray="5 3"></line>`
  s += `<polygon points="569,100.5 569,107.5 576,104" fill="${accent2}"></polygon>`
  s += `<line x1="446" y1="276" x2="249" y2="276" stroke="${accent2}" stroke-width="1.5" stroke-dasharray="5 3"></line>`
  s += `<polygon points="249,272.5 249,279.5 242,276" fill="${accent2}"></polygon>`
  s += `<line x1="556" y1="224" x2="351" y2="224" stroke="${accent2}" stroke-width="1.5" stroke-dasharray="5 3"></line>`
  s += `<polygon points="351,220.5 351,227.5 344,224" fill="${accent2}"></polygon>`
  s += `<text x="500" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="${accent2}" ${halo}>5</text>`
  // solid state motions (y catches up with Y): legs 1, 2, 4 vertical halves
  s += `<line x1="450" y1="170" x2="450" y2="207" stroke="${accent}" stroke-width="2"></line>`
  s += `<polygon points="446,207 454,207 450,214" fill="${accent}"></polygon>`
  s += `<text x="466" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}" ${halo}>1</text>`
  s += `<line x1="210" y1="218" x2="210" y2="175" stroke="${accent}" stroke-width="2"></line>`
  s += `<polygon points="206,175 214,175 210,168" fill="${accent}"></polygon>`
  s += `<text x="226" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}" ${halo}>2</text>`
  s += `<line x1="570" y1="170" x2="570" y2="207" stroke="${accent}" stroke-width="2"></line>`
  s += `<polygon points="566,207 574,207 570,214" fill="${accent}"></polygon>`
  s += `<text x="586" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}" ${halo}>4</text>`
  // grid: column separators, row boundaries, outer frame
  for (const gx of [270, 390, 510]) {
    s += `<line x1="${gx}" y1="94" x2="${gx}" y2="294" stroke="${grid}" stroke-width="0.7"></line>`
  }
  for (const gy of [94, 194]) {
    s += `<line x1="150" y1="${gy}" x2="630" y2="${gy}" stroke="${grid}" stroke-width="0.7"></line>`
  }
  s += `<rect x="150" y="62" width="480" height="232" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  // footnotes
  s += `<text x="350" y="318" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>circled digits = the five stable cells (Y = y) · amber digits = the three unstable cells — the loop must move</text>`
  s += `<text x="350" y="336" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>dashed violet = the input hop, one input changes while y waits · solid blue = the state motion, y catches up with Y</text>`
  s += `<text x="350" y="354" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>the five legs: 1 set with the gate closed · 2 the pulse forgotten · 3 the enabled hold of 0 · 4 set through the open gate · 5 holds 1</text>`
  s += `</svg>`
  return s
}

export function dld83FlowTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const lpCol = [190, 250, 310, 370]
  const rpCol = [674, 710, 746, 782]
  // primitive rows: name, identity (y then SE), entries, index of the stable column
  const prim = [
    { name: 'a', id: '0 · 00', entries: ['a', 'b', 'd', 'e'], stableCol: 0 },
    { name: 'b', id: '0 · 01', entries: ['a', 'b', 'd', 'e'], stableCol: 1 },
    { name: 'c', id: '1 · 01', entries: ['a', 'c', 'd', 'e'], stableCol: 1 },
    { name: 'd', id: '1 · 10', entries: ['a', 'c', 'd', 'e'], stableCol: 2 },
    { name: 'e', id: '1 · 11', entries: ['a', 'c', 'd', 'e'], stableCol: 3 },
  ]
  // merged rows: name, secondary, entry letters, per-column stability
  const merged = [
    { name: 'p', id: 'y = 0', cy: 130, entries: ['a', 'b', 'd', 'e'], stable: [true, true, false, false] },
    { name: 'q', id: 'y = 1', cy: 240, entries: ['a', 'c', 'd', 'e'], stable: [false, true, true, true] },
  ]
  let s = ''
  s += `<svg viewBox="0 0 840 400" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="From transition table to flow table for the set-dominant cell. Left: the primitive flow table with five rows, one per stable state — a, stable at y = 0 in column 00; b, y = 0 column 01; c, y = 1 column 01; d, y = 1 column 10; e, y = 1 column 11 — with the four input columns 00, 01, 10, 11 and entries naming the next state, circled where stable. Middle: compatibility brackets group a with b and c with d and e, each group agreeing in every column, with arrows into the merged table. Right: the merged two-row flow table — row p carries a and b and is the y = 0 row, with stable entries a and b; row q carries c, d and e and is the y = 1 row, with stable entries c, d and e. The merge recovers the transition table encoding.">`
  s += `<text x="420" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the flow table — name the stable states, then merge the compatible rows</text>`
  s += `<text x="420" y="43" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>left: the primitive flow table, one row per stable state · middle: the compatibility classes · right: the merged two-row table</text>`
  // ---- left: primitive flow table ----
  s += `<rect x="70" y="58" width="330" height="248" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  s += `<rect x="70" y="58" width="330" height="28" fill="${ink}" fill-opacity="0.06"></rect>`
  s += `<text x="92" y="76" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>st</text>`
  s += `<text x="130" y="76" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>y · SE</text>`
  const heads = ['00', '01', '10', '11']
  for (let c = 0; c < 4; c++) {
    s += `<text x="${lpCol[c]}" y="76" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>${heads[c]}</text>`
  }
  for (let i = 0; i < prim.length; i++) {
    const r = prim[i]
    const cy = 108 + 44 * i
    s += `<text x="92" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}" ${halo}>${r.name}</text>`
    s += `<text x="130" y="${cy + 3}" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>${r.id}</text>`
    for (let c = 0; c < 4; c++) {
      if (c === r.stableCol) {
        s += `<circle cx="${lpCol[c]}" cy="${cy}" r="11" fill="none" stroke="${accent}" stroke-width="1.8"></circle>`
        s += `<text x="${lpCol[c]}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${r.entries[c]}</text>`
      } else {
        s += `<text x="${lpCol[c]}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${warn}" ${halo}>${r.entries[c]}</text>`
      }
    }
  }
  for (const gx of [160, 220, 280, 340]) {
    s += `<line x1="${gx}" y1="86" x2="${gx}" y2="306" stroke="${grid}" stroke-width="0.7"></line>`
  }
  for (let i = 0; i < 5; i++) {
    const gy = 86 + 44 * i
    s += `<line x1="70" y1="${gy}" x2="400" y2="${gy}" stroke="${grid}" stroke-width="0.7"></line>`
  }
  // ---- middle: the compatibility brackets ----
  s += `<path d="M 410,90 L 404,90 L 404,170 L 410,170" fill="none" stroke="${accent}" stroke-width="1.5"></path>`
  s += `<text x="416" y="126" font-size="10.5" font-weight="700" fill="${ink}" ${halo}>{a, b}</text>`
  s += `<text x="416" y="142" font-size="9" fill="${muted}" ${halo}>agrees in every column</text>`
  s += `<line x1="510" y1="130" x2="586" y2="130" stroke="${accent}" stroke-width="1.5"></line>`
  s += `<polygon points="586,126.5 586,133.5 594,130" fill="${accent}"></polygon>`
  s += `<path d="M 410,178 L 404,178 L 404,302 L 410,302" fill="none" stroke="${accent}" stroke-width="1.5"></path>`
  s += `<text x="416" y="236" font-size="10.5" font-weight="700" fill="${ink}" ${halo}>{c, d, e}</text>`
  s += `<text x="416" y="252" font-size="9" fill="${muted}" ${halo}>agrees in every column</text>`
  s += `<line x1="510" y1="240" x2="586" y2="240" stroke="${accent}" stroke-width="1.5"></line>`
  s += `<polygon points="586,236.5 586,243.5 594,240" fill="${accent}"></polygon>`
  // ---- right: the merged two-row flow table ----
  s += `<rect x="600" y="58" width="200" height="248" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  s += `<rect x="600" y="58" width="200" height="28" fill="${ink}" fill-opacity="0.06"></rect>`
  s += `<text x="614" y="76" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>st</text>`
  s += `<text x="640" y="76" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>y</text>`
  for (let c = 0; c < 4; c++) {
    s += `<text x="${rpCol[c]}" y="76" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${heads[c]}</text>`
  }
  for (const m of merged) {
    s += `<text x="614" y="${m.cy + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}" ${halo}>${m.name}</text>`
    s += `<text x="640" y="${m.cy + 3}" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>${m.id}</text>`
    for (let c = 0; c < 4; c++) {
      if (m.stable[c]) {
        s += `<circle cx="${rpCol[c]}" cy="${m.cy}" r="11" fill="none" stroke="${accent}" stroke-width="1.8"></circle>`
        s += `<text x="${rpCol[c]}" y="${m.cy + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>${m.entries[c]}</text>`
      } else {
        s += `<text x="${rpCol[c]}" y="${m.cy + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${warn}" ${halo}>${m.entries[c]}</text>`
      }
    }
  }
  for (const gx of [656, 692, 728, 764]) {
    s += `<line x1="${gx}" y1="86" x2="${gx}" y2="306" stroke="${grid}" stroke-width="0.7"></line>`
  }
  s += `<line x1="600" y1="86" x2="800" y2="86" stroke="${grid}" stroke-width="0.7"></line>`
  s += `<line x1="600" y1="174" x2="800" y2="174" stroke="${grid}" stroke-width="0.7"></line>`
  // ---- punchline box under the merged table ----
  s += `<rect x="596" y="322" width="228" height="62" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.2"></rect>`
  s += `<text x="710" y="341" text-anchor="middle" font-size="10" font-weight="600" fill="${ink}" ${halo}>the merge recovers the encoding</text>`
  s += `<text x="710" y="357" text-anchor="middle" font-size="9.5" fill="${ink}" ${halo}>row p = {a, b} is the y = 0 row</text>`
  s += `<text x="710" y="373" text-anchor="middle" font-size="9.5" fill="${ink}" ${halo}>row q = {c, d, e} is the y = 1 row</text>`
  // ---- footnotes under the primitive table ----
  s += `<text x="235" y="322" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>one row per stable state — the gutter prints its identity: secondary y, then the input pair SE</text>`
  s += `<text x="235" y="338" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the walk in flow dress: a → d → a → b → e → c — all five letters visited</text>`
  s += `</svg>`
  return s
}

export const blocks83b: Block[] = [
  // ============ SECTION 3 — the analysis walk ============
  { kind: 'heading', text: 'The analysis walk — the census read as a machine' },
  { kind: 'para', text: "The census of Section 2 is a photograph: every cell of the set-dominant gated cell’s transition table exposed at once, the stable ones circled, $4 \\times 2 = 8$ total states on a single page. A photograph cannot tell you what the machine *does* — for that you have to drive it. This section runs the census as a machine. We place the circuit in a stable cell, change exactly one input, let the secondary finish responding, then change the next input — and we watch where the walk goes. The rules of the road are 8.1’s two fundamental-mode laws, and the walk is where they earn their keep: only one input changes at a time, and it changes only from rest, so every leg of the walk starts on a circled cell and asks one well-posed question. The starting point is the circuit’s natural home — the stable total state $y = 0$ under $(S,E) = (0,0)$, where the excitation reads $Y = 0 + 0 \\cdot 0 = 0 = y$ and nothing moves. From that rest the walk will run five legs, and by the end of the fifth it will have touched every cell the census photographed." },
  { kind: 'para', text: "Leg 1 pulses the set line with the gate closed. The inputs hop to $(S,E) = (1,0)$ while $y$ waits at 0, and the walk lands on a cell Section 2 did not circle: row $y = 0$, column $(1,0)$, excitation $Y = 1 + 0 \\cdot 0 = 1$. Since $Y \\ne y$ the cell is unstable — the loop cannot stay put — and within one loop delay $\\Delta t$ the secondary obeys the excitation, $y \\leftarrow 1$. The walk now rests at row $y = 1$ of the same column, where $Y = 1 + 0 \\cdot 1 = 1 = y$: stable, and leg 1 is complete. The lesson is already on the table — the set term $S$ walks straight into the OR gate without asking the enable, which is what *set-dominant* means. Leg 2 then drops $S$ back to $(S,E) = (0,0)$ with the bit supposedly aboard, and the arrival cell — row $y = 1$, column $(0,0)$ — reads $Y = 0 + 0 \\cdot 1 = 0 \\ne 1$: unstable again, so $y$ falls and the walk rests back at $y = 0$, exactly where it started. The pulse was forgotten. 8.1’s SR latch would have kept this bit — its $(0,0)$ column is stable at both rows — but this cell’s $(0,0)$ column is stable only at $y = 0$, because with $E = 0$ the feedback term $Ey$ is dead and there is nothing to hold with. No hold without the enable." },
  { kind: 'para', text: "So the walk retries the experiment with the gate open. Leg 3 raises $E$ alone from the home cell: the inputs hop to $(0,1)$ at $y = 0$, and the arrival cell reads $Y = 0 + 1 \\cdot 0 = 0 = y$ — stable on arrival, zero motion, the enabled column simply holding the 0 it was given. Leg 4 now pulses $S$ with $E$ still high: the hop goes to $(1,1)$ at $y = 0$, the cell reads $Y = 1 + 1 \\cdot 0 = 1 \\ne 0$, the secondary rises, and the walk rests at row $y = 1$ of column $(1,1)$ — a set written through the open gate. Leg 5 drops $S$ back to $(0,1)$ with the bit aboard, and the arrival cell reads $Y = 0 + 1 \\cdot 1 = 1 = y$ — stable on arrival, zero motion again. The bit survives. Set leg 5 against leg 2 and the whole point of this circuit stands up: the same set pulse, delivered once with the gate closed and once with it open, died once and lived once, and the only difference was the enable. Memory here is not a property of the set line; it is a property of the enabled column $(0,1)$ — this cell’s own memory column, the exact analog of the SR latch’s $(S,R) = (0,0)$. When 7.1’s registers hold a bit between loads, the element doing the holding is a column like this one; Section 6 will make that kinship exact." },
  { kind: 'figure', caption: "The flagship transition table with the five-leg walk drawn over it. Columns are the input pair $(S,E)$ — 00, 01, 10, 11 left to right — rows are the secondary $y$, and each cell prints the excitation $Y = S + Ey$; the five stable cells ($Y = y$) are circled, the three unstable cells print in amber. Dashed violet arrows are the input hops (one input changes while $y$ waits), solid blue arrows the state motions ($y$ catching up with $Y$), and the numbers 1–5 mark the five legs: set with the gate closed, the pulse forgotten, the enabled hold of 0, the set through the open gate, and the hold of 1.", svg: dld83TransitionSvg() },
  { kind: 'para', text: "The figure prints the census with the whole walk drawn over it, and its two arrow species are the two halves of every leg. The dashed violet arrows are the *input hops*: one input changes, the column changes with it, and the secondary waits — the horizontal move inside a row, which costs nothing but time. The solid blue arrows are the *state motions*: the column now fixed, the secondary climbs or falls toward the excitation it finds there — the vertical move inside a column, one loop delay $\\Delta t$ deep, which is the only place time is actually spent. Three legs need both halves; legs 3 and 5 need only the hop, because they arrive on stable cells and never move the state at all — the zero-motion leg is the enabled memory column made visible, holding whatever it was given. Trace the numbered arrows and count what they touch: the walk rested in the five circled cells and was carried through the three cells without circles, every one of the $4 \\times 2 = 8$ total states — which is why the walk table below can honestly claim to be this section’s spine." },
  { kind: 'table', caption: "The five-leg analysis walk — the engine-verified spine of this section. Every leg starts from a stable cell (the fundamental-mode contract of 8.1), changes exactly one input, and either settles through an unstable cell (legs 1, 2, 4) or arrives already stable (legs 3, 5 — zero motion). The five $(S,E,y^+)$ tuples the engine pinned, in order: $(1,0,1)$, $(0,0,0)$, $(0,1,0)$, $(1,1,1)$, $(0,1,1)$.", head: ['Leg', 'Starts stable at', 'One input changes', 'The census cell says', 'The walk settles', 'What the leg proves'], rows: [
    ['1', '$y = 0$ at $(S,E) = (0,0)$', 'raise $S$ → $(1,0)$', '$Y = 1 + 0 \\cdot 0 = 1 \\ne y$ — unstable', 'rises to $y = 1$ in column $(1,0)$', 'set lands with the gate closed — $S$ dominates'],
    ['2', '$y = 1$ at $(S,E) = (1,0)$', 'drop $S$ → $(0,0)$', '$Y = 0 + 0 \\cdot 1 = 0 \\ne y$ — unstable', 'falls to $y = 0$ in column $(0,0)$', 'no hold without $E$ — the pulse is forgotten'],
    ['3', '$y = 0$ at $(S,E) = (0,0)$', 'raise $E$ → $(0,1)$', '$Y = 0 + 1 \\cdot 0 = 0 = y$ — stable on arrival', 'no motion — still $y = 0$', 'the enabled hold of 0'],
    ['4', '$y = 0$ at $(S,E) = (0,1)$', 'raise $S$ → $(1,1)$', '$Y = 1 + 1 \\cdot 0 = 1 \\ne y$ — unstable', 'rises to $y = 1$ in column $(1,1)$', 'a set written through the open gate'],
    ['5', '$y = 1$ at $(S,E) = (1,1)$', 'drop $S$ → $(0,1)$', '$Y = 0 + 1 \\cdot 1 = 1 = y$ — stable on arrival', 'no motion — still $y = 1$', 'the enabled memory column holds the 1'],
  ] },
  { kind: 'example', title: 'Illustration 2. The five-leg walk narrated — two experiments, one enable', steps: [
    "Take the cell where Section 2’s census left it: idle in the stable total state $y = 0$ under $(S,E) = (0,0)$, where the excitation reads $Y = 0 + 0 \\cdot 0 = 0 = y$. Nothing moves until an input does — and 8.1’s contract says one input at a time, only from rest.",
    "Now pulse the set line alone: the inputs hop to $(S,E) = (1,0)$ while $y$ waits at 0. The census cell — column $(1,0)$, row $y = 0$ — reads $Y = 1 + 0 \\cdot 0 = 1 \\ne 0$: unstable, so the loop cannot stay. After one loop delay $\\Delta t$, $y \\leftarrow Y = 1$.",
    "So the walk rests at column $(1,0)$, row $y = 1$: there $Y = 1 + 0 \\cdot 1 = 1 = y$, stable. The set landed with the gate closed — the $S$ term reaches the OR gate without asking the enable — and the $\\Delta t$ it cost is a property of the gate family (1.7’s census of families), not of any schedule.",
    "Now drop $S$ back to $(S,E) = (0,0)$ with $y = 1$. The new cell reads $Y = 0 + 0 \\cdot 1 = 0 \\ne 1$: unstable, so $y$ falls, and the walk rests at $y = 0$ — the exact cell it started from. The pulse is forgotten: without $E$ the feedback term $Ey$ is dead, and this cell’s $(0,0)$ column is stable only at $y = 0$. The first experiment’s verdict: no hold without the enable.",
    "Now raise $E$ with $S = 0$: the inputs hop to $(0,1)$ at $y = 0$, and the cell reads $Y = 0 + 1 \\cdot 0 = 0 = y$ — stable on arrival, zero motion. The enabled column holds the 0 it was given.",
    "Now pulse $S$ with $E$ still high: hop to $(1,1)$ at $y = 0$. The cell reads $Y = 1 + 1 \\cdot 0 = 1 \\ne 0$: unstable, $y$ rises, and the walk rests at column $(1,1)$, row $y = 1$ — the set written through the open gate.",
    "Now drop $S$ back to $(0,1)$ with $y = 1$. The cell reads $Y = 0 + 1 \\cdot 1 = 1 = y$: stable on arrival. The bit survives — the enabled memory column holds the 1, exactly as the census promised, and the leg costs zero motion.",
    "Check the two experiments against each other: the same set pulse, delivered once with the gate closed (leg 1) and once with it open (leg 4), was lost once (leg 2 undid it) and kept once (leg 5 held it). The only difference was the enable.",
    "Hence the walk’s verdict: $S$ writes the bit, $E$ decides whether the write survives, and the engine pinned every tuple of the ride — $(1,0,1)$, $(0,0,0)$, $(0,1,0)$, $(1,1,1)$, $(0,1,1)$, all five legs in order.",
  ], answer: "Five legs, two experiments, one law: the set-dominant cell forgets a write made at $E = 0$ and keeps a write made at $E = 1$ — memory lives in the enable, and the walk proved it cell by cell." },
  { kind: 'callout', tone: 'insight', title: 'A walk audits a census', text: "Count what the five legs touched. They rested in the five stable cells — the home cell twice, the enabled-hold column at both of its rows — and they were carried through all three unstable ones: $y = 0$ under $(1,0)$ and $(1,1)$, and $y = 1$ under $(0,0)$. That is $5 + 3 = 8$ total states, the census’s whole bill, with every cell either rested in or crossed. An analysis walk done right is therefore not a story about some of the circuit — it is a completeness audit, and the engine verified exactly this before pinning the walk. When you analyse a circuit of your own, keep walking until the same arithmetic closes: a cell your walk never reaches is a cell whose behaviour you have asserted but never witnessed." },

  // ============ SECTION 4 — from transition table to flow table ============
  { kind: 'heading', text: 'From transition table to flow table' },
  { kind: 'para', text: "Bits are honest but mute. The census answers *where the circuit can rest*; it does not yet say *what a resting circuit means*, and step 5 of the six-step census exists to fix that — the step Section 1 quoted as “name the stable states and draw the flow table”. The fix is notation with intent. Name the five circled cells: $a$ for $y = 0$ in column $(0,0)$, $b$ for $y = 0$ in $(0,1)$, $c$ for $y = 1$ in $(0,1)$, $d$ for $y = 1$ in $(1,0)$, $e$ for $y = 1$ in $(1,1)$ — secondary first, then the column the state is stable in. Then rebuild the table with states as rows: the *primitive flow table* carries one row per stable state, the input pair $(S,E)$ as its columns, and in each cell the state the circuit would settle at if it sat in this row’s state while the inputs moved to this column — with the entries where it settles marked, exactly as the circles marked them before. What changes is the reader’s posture, not the data: 6.2’s state table read “present state, present input, next state” on the clock’s rhythm, and the flow table reads the same triple with the clock column deleted and stability decided per cell. Flow-table reading and stable-cell circling are repeat marks in the GATE examination’s Digital Logic section, and the primitive table is the form the examiner expects you to build first." },
  { kind: 'para', text: "Building the rows is mechanical once the rule is stated, so narrate one and let the figure carry the rest. Row $a$ sits at $y = 0$ and is stable in column $(0,0)$. Stay in column $(0,0)$ and the cell is $a$’s own — entry $a$, circled. Move to $(0,1)$ and the census holds $Y = 0$ at $y = 0$, so the circuit would rest in that column’s $y = 0$ stable cell — entry $b$. Move to $(1,0)$ and the cell reads $Y = 1$, so the circuit would climb to $y = 1$ and rest in that column’s stable cell — entry $d$; column $(1,1)$ gives $e$ the same way. Row $a$ reads $(a), b, d, e$, and the other four rows build identically. Now squint: five rows to describe a machine with one secondary variable smells of redundancy, and 6.3’s reduction lesson smells it too. At async level the test is *compatibility* — two rows merge when no column claims two different stable states. It is a gentler test than 6.3’s full equivalence: an unstable entry that points where its partner already rests costs nothing, and a merged row is allowed to hold several stable states, one per column. Row $a$ and row $b$ agree everywhere — their circles sit in different columns, and every other entry matches — so they merge. Rows $c$, $d$ and $e$ agree pairwise the same way, so they merge into one class. But $a$ against $c$ fails the test: column $(0,1)$ cannot both “send me to $b$” and “rest at $c$”. Two classes survive the merge — $\\{a, b\\}$ and $\\{c, d, e\\}$ — and 6.3’s lesson has returned at the asynchronous level." },
  { kind: 'figure', caption: "From transition table to flow table. Left: the primitive flow table — one row per stable state, named $a$ through $e$, the gutter printing each state’s identity (secondary, then the input pair it is stable in); entries are next states, circled where stable. Middle: the compatibility brackets — $a$ agrees with $b$ in every column, and $c$, $d$, $e$ agree pairwise. Right: the merged two-row flow table — row $p$ carries $a$ and $b$ (it is the $y = 0$ row), row $q$ carries $c$, $d$, $e$ (the $y = 1$ row): the merge recovers the transition table’s own encoding.", svg: dld83FlowTableSvg() },
  { kind: 'para', text: "The merged table sits on the right of the figure, and its punchline deserves a slow reading. Call the two rows $p$, carrying $a$ and $b$, and $q$, carrying $c$, $d$ and $e$; entries keep their original letters, circled wherever the class rests. Now look at what each class is made of. Every state in $p$ — $a$ in column $(0,0)$, $b$ in $(0,1)$ — lives at secondary $y = 0$, and every state in $q$ lives at $y = 1$. The merge did not discover new states; it recovered the encoding: the two compatibility classes are exactly the two rows of the transition table, so the merged flow table *is* the transition table wearing letters — one secondary variable, two rows, no redundancy left. That is the analysis-direction echo of 8.2’s synthesis problem: 8.2 had to choose a race-free encoding for its stable states before wiring anything, and here the merge quietly reveals the encoding the circuit already owned. The walk translates without a single new fact: $a \\to d \\to a \\to b \\to e \\to c$ in primitive letters, $p \\to q \\to p \\to p \\to q \\to q$ in merged ones — the same five legs, now legible as a story about two named states." },
  { kind: 'para', text: "One census step remains, and it is the one practitioners skip at their peril: step 6, the output equations $z = f(\\text{inputs}, y)$. This cell’s whole purpose is to store a bit, so the natural map is the honest one — $z = y$, the stored bit itself — and that choice is Moore in exactly 6.2’s sense: the output is a function of the state alone, one output value per flow-table row, with $p$ printing 0 and $q$ printing 1. The Mealy temptation sits one gate earlier: tap the excitation itself, $z = Y = S + Ey$. At every stable cell the two reads agree — $Y = y$ is the definition of stability — but off stability the Mealy read *leads* the state, and in the asynchronous world that lead is expensive. An output here is not a display; it is a wire into whatever listens next, and whatever listens — another fundamental-mode circuit, a handshake line, the arbiter of a computer-architecture course — cannot tell a twitch from a transition. So the output map owes the same audit the excitation passed, and 8.2’s static-hazard census is that audit: the wire walk $1 \\to 0 \\to 1$ that 8.2 caught on $f = xy + x'z$ is exactly the disease an output map must be proven free of. This flagship passes cheaply — $S$ lives only in the first product term and $E$ only in the second, so no single input change can drop both terms at once — but cheap is not free, and the audit is not optional." },
  { kind: 'table', caption: "The output map — step 6 of the analysis census — in its two readings. Both agree at every stable cell; they differ during the settling interval, where the Mealy read can lead the state, and wherever the output is live logic the hazard audit of 8.2 applies to it as much as to the excitation.", head: ['Read', 'Output equation', 'Output depends on', 'At a stable cell', 'The async duty'], rows: [
    ['Moore', '$z = y$', 'the state alone — one output per flow-table row', 'the output is the stored bit itself', 'moves only when the state moves — the safe default'],
    ['Mealy', '$z = Y = S + Ey$', 'inputs and state together', 'agrees with $z = y$, since $Y = y$ at stability', 'live logic — must pass 8.2’s hazard audit'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'Outputs are signals too', text: "In a clocked chapter a glitching output was an embarrassment; in this chapter it is an event. Whatever reads an async output — another fundamental-mode circuit, a handshake line, COA’s arbiter — cannot tell a glitch from a transition, so the Mealy read $z = Y$ hands 8.2’s static hazard a place to escape into the wild. The Moore read $z = y$ is the safe default precisely because the secondary moves only when the state does, and by exactly one leg of a walk you have already audited. But safe by construction is still not safe by exemption: whichever read you choose, the output equation is live logic and owes the same hazard audit the excitation already passed. This flagship’s map $S + Ey$ pays cheaply — each input feeds exactly one product term — yet the audit is a duty, never a courtesy." },
  { kind: 'terms', items: [
    { term: 'analysis walk', def: "A narrated drive through a transition table: from a stable cell, change one input at a time — 8.1’s fundamental-mode contract — and trace the circuit as it hops to a new column, then either rests immediately or moves through unstable cells to the stable one. A complete walk touches every cell of the census." },
    { term: 'flow table', def: "The transition table with state names in place of secondary bits: rows are states, columns are input pairs, every entry is the next state, and the entries where the circuit rests are circled. It is 6.2’s state table with the clock column deleted and stability decided per cell." },
    { term: 'primitive flow table', def: "The flow table drawn with one row per stable state — five rows for the flagship, named $a$ through $e$. It is deliberately uneconomical; the merge step is what shrinks it, and it is the form in which asynchronous analysis stays honest about every total state." },
    { term: 'row merge', def: "The async descendant of 6.3’s state reduction: two rows of a primitive flow table merge when no column claims two different stable states. Compatibility, not equivalence — a merged row may hold several stable states, one per column, and the entries must simply never disagree." },
    { term: 'output map', def: "Step 6 of the analysis census: the output equations $z = f(\\text{inputs}, y)$. The flagship’s natural map is $z = y$ — the Moore read, one output value per flow-table row; the Mealy read taps the excitation instead and owes a hazard audit." },
  ] },
  { kind: 'para', text: "Step back and read the walk’s ledger line. Every one of the five legs ended on a circled cell: each of the four columns of the census holds at least one stable state, so this circuit always has somewhere to stop, and the oscillator of 8.1 — the loop whose column held no stable cell at all — is a disease this flagship does not have. But “the walk happened to find rest five times” is an anecdote; “every column holds a circled cell” is a fact of a different shape, and it wants the cell-by-cell audit — the *stability ledger* — that Section 5 opens. It is also the fact the design world pays money for: ch.9’s synthesis tools re-run this exact census before trusting a generated circuit, because a flow table with an empty column is a machine that cannot stop. The walk you just drove is the smallest instance of the audit every asynchronous circuit must pass — and it obeys the same discipline 4.1 taught at the combinational level: never assert a behaviour you have not witnessed on the bench." },
]


// ==================== seat 83 — part-dld83-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.3 — part A (sections 1-2): the analysis spine retuned for a
// clockless world — stability judged per cell, memory living in the loop
// delays — the six-step procedure census; then the flagship analysis of the
// set-dominant gated cell Y = S + E·y: the 4-column × 2-row grid, the
// 8 total states, and every next-secondary read straight off the excitation.
// CS RUN 31 swarm.
// ---------------------------------------------------------------------------

// The procedure ladder: the six-step analysis census drawn as a pipeline
// from the drawn circuit at the top to the flow table at the bottom. Each
// rung is a numbered step with its one-line description; the right rail
// carries the artifact that step produces — the cut loop, the excitation
// equation, the total-state grid, the circled stable cells, the named flow
// table, and the output equation.
export function dld83ProcedureSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const good = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  // arrowhead: a filled triangle whose tip lands at (x, y) pointing along (dx, dy)
  const head = (x: number, y: number, dx: number, dy: number, c: string): string => {
    const l = Math.hypot(dx, dy) || 1
    const ux = dx / l
    const uy = dy / l
    const px = -uy
    const py = ux
    const s = 5
    const a = `${f(x)},${f(y)}`
    const b = `${f(x - ux * s + px * s * 0.55)},${f(y - uy * s + py * s * 0.55)}`
    const d = `${f(x - ux * s - px * s * 0.55)},${f(y - uy * s - py * s * 0.55)}`
    return `<polygon points="${a} ${b} ${d}" fill="${c}"></polygon>`
  }
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.4): string =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"></line>`

  const rows: Array<[string, string]> = [
    ['Label every feedback path', 'cut each loop: excitation Y (gate side), secondary y (delayed)'],
    ['Write the excitation equations', 'Y = f(inputs, y) — one Boolean equation per loop'],
    ['Plot the transition table', 'one column per input value, one row per secondary value'],
    ['Circle the stable cells', 'stable where Y = y — the rest are commands to move'],
    ['Name the states, draw the flow table', 'stable cells become named rows; entries are next states'],
    ['Write the output equations', 'z = f(inputs, y) — Moore on y alone, Mealy if inputs appear'],
  ]

  let s = ''
  s += `<svg viewBox="0 0 780 594" role="img" aria-label="The six-step analysis ladder for a fundamental-mode circuit, drawn as a pipeline from the drawn circuit to the flow table: step 1 label every feedback path with the excitation Y and the secondary y; step 2 write the excitation equations Y as a function of the inputs and y; step 3 plot the transition table with one column per input value and one row per secondary value; step 4 circle the stable cells where Y equals y; step 5 name the stable states and draw the flow table; step 6 write the output equations z as a function of the inputs and y.">`
  s += `<text x="390" y="27" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>The analysis procedure: a six-step ladder from circuit to flow table</text>`
  s += `<text x="390" y="47" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>fundamental mode — the ladder is 6.2's four instruments wearing async clothes</text>`
  s += `<text x="100" y="69" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>start: a drawn fundamental-mode circuit (feedback loops and all)</text>`

  rows.forEach((r, i) => {
    const top = 80 + i * 82
    // rung box + texts
    s += `<rect x="96" y="${f(top)}" width="382" height="64" rx="9" fill="#2563eb" fill-opacity="0.05" stroke="${ink}" stroke-width="1.4"></rect>`
    s += `<text x="112" y="${f(top + 26)}" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${r[0]}</text>`
    s += `<text x="112" y="${f(top + 47)}" ${font} font-size="10.5" fill="${muted}" ${halo}>${r[1]}</text>`
    // number chip
    s += `<circle cx="64" cy="${f(top + 32)}" r="17" fill="#2563eb" fill-opacity="0.1" stroke="${accent}" stroke-width="1.6"></circle>`
    s += `<text x="64" y="${f(top + 36.5)}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${i + 1}</text>`
    // spine arrow to the next rung
    if (i < 5) {
      s += line(64, top + 51, 64, top + 88, accent, 1.6)
      s += head(64, top + 95, 0, 1, accent)
    }
    // artifact glyph on the right rail
    if (i === 0) {
      // the cut loop: a logic block, its excitation Y, and the dashed delayed return y
      s += `<rect x="560" y="${f(top + 12)}" width="88" height="32" rx="4" fill="#7c3aed" fill-opacity="0.08" stroke="${ink}" stroke-width="1.4"></rect>`
      s += `<text x="604" y="${f(top + 32)}" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>logic</text>`
      s += line(648, top + 28, 688, top + 28, ink)
      s += `<text x="693" y="${f(top + 32)}" ${font} font-size="12" font-style="italic" font-weight="600" fill="${ink}" ${halo}>Y</text>`
      s += `<path d="M 688 ${f(top + 28)} L 688 ${f(top + 54)} L 604 ${f(top + 54)} L 604 ${f(top + 48)}" fill="none" stroke="${accent2}" stroke-width="1.4" stroke-dasharray="4 3"></path>`
      s += head(604, top + 43, 0, -1, accent2)
      s += `<text x="592" y="${f(top + 57)}" text-anchor="end" ${font} font-size="11" font-style="italic" font-weight="600" fill="${accent2}" ${halo}>y</text>`
    } else if (i === 1) {
      s += `<rect x="560" y="${f(top + 16)}" width="150" height="32" rx="16" fill="#2563eb" fill-opacity="0.06" stroke="${accent}" stroke-width="1.4"></rect>`
      s += `<text x="635" y="${f(top + 36)}" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>Y = f(inputs, y)</text>`
    } else if (i === 2 || i === 3) {
      // the 4 x 2 total-state grid; on rung 4 two stable cells of one column circled
      s += `<rect x="602" y="${f(top + 16)}" width="52" height="26" fill="none" stroke="${muted}" stroke-width="1.1"></rect>`
      s += line(615, top + 16, 615, top + 42, muted, 1.1)
      s += line(628, top + 16, 628, top + 42, muted, 1.1)
      s += line(641, top + 16, 641, top + 42, muted, 1.1)
      s += line(602, top + 29, 654, top + 29, muted, 1.1)
      if (i === 3) {
        s += `<ellipse cx="621.5" cy="${f(top + 22.5)}" rx="7" ry="5.2" fill="#059669" fill-opacity="0.12" stroke="${good}" stroke-width="1.5"></ellipse>`
        s += `<ellipse cx="621.5" cy="${f(top + 35.5)}" rx="7" ry="5.2" fill="#059669" fill-opacity="0.12" stroke="${good}" stroke-width="1.5"></ellipse>`
        s += `<text x="628" y="${f(top + 56)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>stable: Y = y</text>`
      } else {
        s += `<text x="628" y="${f(top + 56)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>the total-state grid</text>`
      }
    } else if (i === 4) {
      // the flow table: state-name column, input columns, next-state entries
      s += `<rect x="588" y="${f(top + 12)}" width="88" height="40" fill="none" stroke="${ink}" stroke-width="1.2"></rect>`
      s += line(620, top + 12, 620, top + 52, ink, 1.2)
      s += line(588, top + 32, 676, top + 32, ink, 1.2)
      s += `<text x="604" y="${f(top + 26)}" text-anchor="middle" ${font} font-size="10" font-style="italic" font-weight="600" fill="${ink}" ${halo}>a</text>`
      s += `<text x="604" y="${f(top + 46)}" text-anchor="middle" ${font} font-size="10" font-style="italic" font-weight="600" fill="${ink}" ${halo}>b</text>`
      s += `<text x="636" y="${f(top + 26)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>a</text>`
      s += `<text x="656" y="${f(top + 26)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>a</text>`
      s += `<text x="636" y="${f(top + 46)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>b</text>`
      s += `<text x="656" y="${f(top + 46)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>b</text>`
      s += `<text x="632" y="${f(top + 63)}" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>named states</text>`
    } else {
      s += `<rect x="560" y="${f(top + 16)}" width="150" height="32" rx="16" fill="#7c3aed" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
      s += `<text x="635" y="${f(top + 36)}" text-anchor="middle" ${font} font-size="11.5" fill="${ink}" ${halo}>z = f(inputs, y)</text>`
    }
  })

  s += `<text x="390" y="580" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>delivered: stable cells circled, states named, outputs written — the flow table</text>`
  s += `</svg>`
  return s
}

// The circuit panel: the set-dominant gated cell wired for analysis. The set
// input S drives the OR gate directly; the AND gate multiplies the enable E
// by the secondary y; the OR output is the excitation Y, which loops back
// through the loop delay to become y at the AND gate's lower input; the
// output z is tapped from the y rail, so z = y.
export function dld83CircuitPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const head = (x: number, y: number, dx: number, dy: number, c: string): string => {
    const l = Math.hypot(dx, dy) || 1
    const ux = dx / l
    const uy = dy / l
    const px = -uy
    const py = ux
    const s = 5
    const a = `${f(x)},${f(y)}`
    const b = `${f(x - ux * s + px * s * 0.55)},${f(y - uy * s + py * s * 0.55)}`
    const d = `${f(x - ux * s - px * s * 0.55)},${f(y - uy * s - py * s * 0.55)}`
    return `<polygon points="${a} ${b} ${d}" fill="${c}"></polygon>`
  }
  const wire = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${ink}" stroke-width="1.6"></line>`

  let s = ''
  s += `<svg viewBox="0 0 660 360" role="img" aria-label="The set-dominant gated cell wired for analysis: the set input S drives the upper input of an OR gate; the enable E and the secondary y drive an AND gate whose output drives the OR gate's lower input; the OR output is the excitation Y, which is fed back through a loop-delay box to become the secondary y at the AND gate's lower input; the output z is tapped from the y rail, so z equals y.">`
  s += `<text x="330" y="26" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>The set-dominant gated cell: Y = S + E·y</text>`
  s += `<text x="330" y="46" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>the OR makes S dominate; the AND gates the hold; the loop's delay is the memory</text>`

  // set input S
  s += wire(74, 116, 404, 116)
  s += `<text x="66" y="121" text-anchor="end" ${font} font-size="13" font-style="italic" font-weight="600" fill="${ink}" ${halo}>S</text>`
  s += `<text x="74" y="134" ${font} font-size="9.5" fill="${muted}" ${halo}>set — dominates</text>`
  // enable input E
  s += wire(74, 160, 248, 160)
  s += `<text x="66" y="165" text-anchor="end" ${font} font-size="13" font-style="italic" font-weight="600" fill="${ink}" ${halo}>E</text>`
  s += `<text x="74" y="178" ${font} font-size="9.5" fill="${muted}" ${halo}>enable — gates the hold</text>`

  // AND gate: E on the upper input, y on the lower input
  s += `<path d="M 244 146 H 276 A 32 32 0 0 1 276 210 H 244 Z" fill="#7c3aed" fill-opacity="0.07" stroke="${ink}" stroke-width="1.8"></path>`
  s += `<text x="262" y="181.5" text-anchor="middle" ${font} font-size="9.5" fill="${ink}" ${halo}>AND</text>`
  // AND output routed up into the OR gate's lower input
  s += wire(308, 178, 348, 178)
  s += wire(348, 178, 348, 156)
  s += wire(348, 156, 404, 156)
  // the secondary y entering the AND gate's lower input
  s += wire(140, 196, 248, 196)
  s += `<text x="204" y="190" ${font} font-size="12" font-style="italic" font-weight="600" fill="${accent2}" ${halo}>y</text>`

  // OR gate: S on the upper input, the AND term on the lower input
  s += `<path d="M 396 96 Q 432 96 492 136 Q 432 176 396 176 Q 414 136 396 96 Z" fill="#2563eb" fill-opacity="0.07" stroke="${ink}" stroke-width="1.8"></path>`
  s += `<text x="446" y="140" text-anchor="middle" ${font} font-size="10" fill="${ink}" ${halo}>OR</text>`

  // OR output: the excitation Y, and the feedback take-off node
  s += wire(492, 136, 540, 136)
  s += `<text x="514" y="127" text-anchor="middle" ${font} font-size="13" font-style="italic" font-weight="600" fill="${ink}" ${halo}>Y</text>`
  s += `<circle cx="540" cy="136" r="3.4" fill="${ink}"></circle>`
  // feedback: down, left through the delay box, up the riser, into the AND gate
  s += wire(540, 136, 540, 286)
  s += head(540, 210, 0, 1, ink)
  s += wire(540, 286, 404, 286)
  s += `<rect x="312" y="272" width="92" height="28" rx="5" fill="#7c3aed" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="358" y="290" text-anchor="middle" ${font} font-size="11" fill="${ink}" ${halo}>loop delay</text>`
  s += wire(312, 286, 140, 286)
  s += head(200, 286, -1, 0, ink)
  s += wire(140, 286, 140, 196)
  s += head(140, 224, 0, -1, ink)

  // the output tap on the y rail: z = y
  s += wire(140, 246, 100, 246)
  s += `<circle cx="94" cy="246" r="4.5" fill="none" stroke="${ink}" stroke-width="1.6"></circle>`
  s += `<text x="84" y="250" text-anchor="end" ${font} font-size="12" font-style="italic" font-weight="600" fill="${ink}" ${halo}>z = y</text>`

  // annotations
  s += `<text x="358" y="316" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>the secondary y — the excitation Y delayed by the loop</text>`
  s += `<text x="330" y="342" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>read it: S = 1 forces Y = 1 · S = 0, E = 1 holds Y = y · S = 0, E = 0 drains to Y = 0</text>`
  s += `</svg>`
  return s
}

export const blocks83a: Block[] = [
  // ------------------------------------------------------------------
  // Section 1 — Opening: the same spine, two new twists, six steps.
  // ------------------------------------------------------------------
  {
    kind: 'heading',
    text: 'From four clocked instruments to six async steps',
  },
  {
    kind: 'para',
    text: "Section 6.2 handed us a clocked sequential circuit and four instruments for taking it apart: the state table, the state diagram, the characteristic equations, and the minterm-level excitation reasoning that tied the equations to the table. The clock quietly did half of the analytical work. It chopped time into edges and rest gaps, so a state row could be read as a simple prediction — what the circuit becomes at the next active edge — and between edges nothing at all could happen, by construction. Chapter 8 removes the clock and inherits every question the clock was suppressing. Under the fundamental-mode contract of 8.1 — inputs change one at a time, and only while the circuit is at rest — we must now ask, for every combination of inputs and state, whether the circuit stays where it is; and if not, where it goes, and how urgently. What survives the removal is the encouraging part: the spine of the analysis is unchanged. Name the state-holding signals, write what the combinational logic computes, tabulate the results, read the behaviour off the table.",
  },
  {
    kind: 'para',
    text: "The first twist is that stability stops being a property of a state row and becomes a property of a **cell**. In a clocked state table every present-state row is effectively stable: the flip-flops hold their value until the next edge, and the table's entries are predictions sampled at that edge, never live commands. Remove the edge and the question — does the circuit stay here? — must be asked separately for every **total state**, one fixed input combination crossed with one fixed secondary combination. The judgment is per-cell: if the excitation the logic computes equals the secondary already present, the loop is content and the circuit rests; if not, the secondary is commanded to change immediately, without anyone's permission and with no edge to wait for. An async table therefore has geography — resting cells and restless cells — and the analyst's first reading habit is to see the table not as a schedule of next states but as a map of where the circuit can and cannot stand still.",
  },
  {
    kind: 'para',
    text: "The second twist is that the memory moves out of the flip-flops and into the delays. In 6.2 the state lived in named storage elements, and their outputs were the state variables by definition. In a fundamental-mode circuit there is no named storage element anywhere on the schematic. The state variable — the **secondary**, written $y$ — is nothing more than the excitation $Y$ returned to the input side of the loop after the loop's own propagation delay. A wire that takes time is a one-bit memory for one delay: that is the entire storage mechanism, and it is why the analyst's first act is to cut the loop and give the two sides of the cut different names. 8.1's cross-coupled pair was the purest instance — two loops, two gates, one bit — and its gated D latch was the same idea with a write gate bolted on. Every circuit in this section is opened the same way: mark the cut, label $Y$ on the gate side and $y$ on the delayed side, and the state variables declare themselves.",
  },
  {
    kind: 'para',
    text: "The full procedure is a census of **six steps**, and it deserves to be read as one motion rather than six chores. We label the feedback paths, write the excitation equations, plot the transition table over inputs × secondaries, circle the stable cells, name the stable states into a flow table, and close with the output equations. If that rhythm feels familiar, it should: chapter 4 disciplined combinational analysis into steps, 6.2 repeated the discipline for clocked circuits, and the async ladder is the same instinct — fix an order, exhaust every case, leave nothing unread — applied to a circuit whose storage is a loop. The algorithm block below states the census formally; the figure draws it as the pipeline it is, from the drawn circuit at the top to the flow table at the bottom.",
  },
  {
    kind: 'algorithm',
    title: 'The six-step analysis census (fundamental mode)',
    lines: [
      {
        code: 'label every feedback path',
        note: 'Cut each loop where it re-enters the logic: the gate-side signal is the excitation Y, the delayed return is the secondary y — one Y/y pair per loop, and nothing else is a state variable.',
      },
      {
        code: 'write the excitation equations  Y = f(inputs, y)',
        note: 'One Boolean equation per loop — 6.2\u2019s characteristic-equation step with the flip-flop removed.',
      },
      {
        code: 'plot the transition table over inputs \u00d7 secondaries',
        note: 'One column per input value, one row per secondary value; each crossing is a total state and each cell holds the next secondary.',
      },
      {
        code: 'circle the stable cells',
        note: 'A cell is stable exactly where Y = y — the loop is content and the circuit rests there; every other cell is a command to move.',
      },
      {
        code: 'name the stable states, draw the flow table',
        note: 'Give each stable total state a name (a, b, c, \u2026); the flow table lists states as rows and inputs as columns, with next states as entries.',
      },
      {
        code: 'write the output equations  z = f(inputs, y)',
        note: 'The output story is told after the state story — Moore if y alone appears, Mealy if the inputs appear too.',
      },
    ],
    note: 'Steps 2, 3, 5 and 6 are 6.2\u2019s four instruments in async dress; steps 1 and 4 are the new work — the clock\u2019s old jobs, handed to the analyst.',
  },
  {
    kind: 'figure',
    caption: 'The six-step analysis ladder, drawn as a pipeline from the drawn circuit to the flow table: label every feedback path with its excitation $Y$ and secondary $y$, write the excitation equations, plot the transition table over inputs × secondaries, circle the stable cells where $Y = y$, name the stable states into the flow table, and write the output equations $z = f(\\text{inputs}, y)$.',
    svg: dld83ProcedureSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest note: four instruments, six steps',
    text: "Count the steps and the borrowing shows. Step 2 is 6.2's characteristic-equation instrument; step 3 is the state table re-indexed by total state; step 5 is the state diagram flattened back into a table; step 6 is the output equation we have written since our first Mealy example. Only steps 1 and 4 do genuinely new work — and they are the clock's old jobs, naming the storage and holding the state, handed to the analyst because with the clock gone nobody else is doing them. The procedure is not a new subject; it is 6.2 wearing async clothes.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Excitation equation',
        def: 'The Boolean equation $Y = f(\\text{inputs}, y)$ computed by a fundamental-mode circuit\u2019s combinational logic on the gate side of a cut feedback path; the secondary $y$ that appears in it is the excitation\u2019s own delayed return.',
      },
      {
        term: 'Transition table',
        def: 'The grid with one column per input value and one row per secondary value; each cell records the next secondary $Y$ for that total state — $2^n \\times 2^m$ cells for $n$ inputs and $m$ feedback paths.',
      },
      {
        term: 'Stable cell',
        def: 'A cell of the transition table where the computed excitation equals the secondary already present, $Y = y$; the loop is content, so the circuit rests in that total state until an input changes.',
      },
      {
        term: 'Flow table',
        def: 'The transition table renamed for reading: each stable total state receives a state name (a, b, c, …) and becomes a row; columns are inputs, entries are next states, and stable destinations are marked.',
      },
      {
        term: 'Output equation',
        def: 'The equation $z = f(\\text{inputs}, y)$ written after the state story — a Moore output depends on $y$ alone, a Mealy output lets the inputs in, and at async level both must also be hazard-free.',
      },
    ],
  },

  // ------------------------------------------------------------------
  // Section 2 — The flagship analysis: the set-dominant gated cell.
  // ------------------------------------------------------------------
  {
    kind: 'heading',
    text: 'The flagship: a set-dominant gated cell',
  },
  {
    kind: 'para',
    text: "Our flagship is a circuit of two gates and one loop, chosen because its entire census fits on one line and still displays every twist this lesson owns. The excitation is $Y = S + E\\,y$: an OR gate whose upper input is the set line $S$ and whose lower input is the AND of the enable $E$ with the secondary $y$; the OR output $Y$ is fed back through the loop to become $y$ again. Read the equation aloud and the behaviour is already on the table. With $S = 1$ the OR outputs 1 no matter what the AND says — **set dominates**. With $S = 0$ and $E = 1$ the AND passes $y$ through unchanged, so $Y = y$ and whatever the loop holds, it keeps — the hold, gated on. With $S = 0$ and $E = 0$ the AND term dies, $Y = 0$, and the loop is drained — reset by neglect rather than by command. The figure shows the wiring: one OR, one AND, and the feedback path that carries $Y$ out and $y$ home.",
  },
  {
    kind: 'equation',
    latex: 'Y = S + E\\,y',
    note: 'The set-dominant gated cell: $S$ forces the excitation high, $E$ gates the loop\u2019s hold, and with both inputs low the excitation falls to 0 — the loop drains.',
  },
  {
    kind: 'figure',
    caption: 'The set-dominant gated cell wired for analysis: $S$ drives the OR gate directly, the AND gate multiplies the enable $E$ by the secondary $y$, the OR output is the excitation $Y$, and the feedback path carries $Y$ back through the loop delay as $y$ — the output $z$ is tapped from the $y$ rail, so $z = y$.',
    svg: dld83CircuitPanelSvg(),
  },
  {
    kind: 'para',
    text: "Set the census up exactly as step 3 prescribes. The flagship has two inputs, $S$ and $E$, so the transition table gets four columns — $(S,E) = (0,0), (0,1), (1,0), (1,1)$ — and one secondary, $y$, so it gets two rows. Four columns across two rows gives $4 \\times 2 = 8$ total states, exactly the census 8.1 generalised: $2^n \\times 2^m$ cells for $n$ inputs and $m$ feedback paths. Note what the table does not have — no edge column, no clock trace, no assumption that anybody samples anything: the inputs are free variables, the rows are live wires, and each of the eight cells asks the same bare question. Given these inputs and this present secondary, what does $Y = S + E\\,y$ compute? Each answer is read straight off the excitation, one substitution per cell, and the equation is the whole machine.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. the flagship census built cell by cell',
    steps: [
      'Take the excitation $Y = S + E\\,y$ and lay out the grid: four input columns $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$ against two secondary rows $y = 0$ and $y = 1$ — eight cells, each asking what the logic computes.',
      'Now the $(S,E) = (0,0)$ column: $Y = 0 + 0\\,y = 0$ on both rows. At $y = 0$ the excitation matches the secondary, so that cell is stable; at $y = 1$ the cell commands $Y = 0$ against a present $y = 1$ — unstable, and the secondary is driven down to 0. The column rests only at $y = 0$.',
      'Next the $(0,1)$ column: $Y = 0 + 1\\,y = y$, the identity. Both rows satisfy $Y = y$, so the cell at $y = 0$ and the cell at $y = 1$ are both stable — the enabled-hold column: while $E = 1$ and $S = 0$, whatever the loop holds, it keeps.',
      'The $(1,0)$ column: $Y = 1 + 0\\,y = 1$. At $y = 0$ the cell is unstable — the excitation says 1 while the secondary says 0 — so the secondary rises to 1; at $y = 1$ the cell is stable. The column settles at $y = 1$: set wins with the gate shut.',
      'The $(1,1)$ column: $Y = 1 + 1\\,y = 1$ — the same story, so the column settles at $y = 1$ again. The set line dominates the open gate exactly as it dominated the shut one; that is what set-dominant means.',
      'Check the tally: four columns and two rows gave $4 \\times 2 = 8$ total states, of which five are stable — one in $(0,0)$, two in $(0,1)$, one in $(1,0)$, one in $(1,1)$ — and three are unstable commands to move. Every column owns at least one stable cell, which is precisely the ledger that rules out oscillation: 8.1\u2019s oscillator, a circuit whose excitation complemented its secondary, had a column with no stable cell at all.',
      'Hence the census, printed column by column: $(0,0)$ rests at $y = 0$; $(0,1)$ holds both $y = 0$ and $y = 1$; $(1,0)$ and $(1,1)$ both settle at $y = 1$. That one line is the complete behavioural dossier of the circuit — every next-secondary value read straight off the excitation, with no clock ever consulted.',
    ],
    answer:
      'Stable at $y = 0$ in column $(0,0)$; stable at both $y = 0$ and $y = 1$ in column $(0,1)$ — the enabled-hold column, memory while $E = 1$; settling to $y = 1$ in columns $(1,0)$ and $(1,1)$, because the set input dominates the gate. Eight total states, five stable cells, three unstable.',
  },
  {
    kind: 'table',
    caption: "The flagship census as a ledger: every cell's next secondary, read straight off the excitation $Y = S + E\\,y$.",
    head: ['Column $(S, E)$', 'Cell at $y = 0$', 'Cell at $y = 1$', 'Column verdict'],
    rows: [
      ['$(0, 0)$', '$Y = 0$ — stable', '$Y = 0$ — unstable, falls to $y = 0$', 'one stable cell: the drained rest'],
      ['$(0, 1)$', '$Y = 0$ — stable', '$Y = 1$ — stable', 'both stable: the enabled-hold column'],
      ['$(1, 0)$', '$Y = 1$ — unstable, rises to $y = 1$', '$Y = 1$ — stable', 'settles at $y = 1$: set wins'],
      ['$(1, 1)$', '$Y = 1$ — unstable, rises to $y = 1$', '$Y = 1$ — stable', 'settles at $y = 1$: set dominates $E$'],
    ],
  },
  {
    kind: 'para',
    text: "Read the ledger once more and both twists of the opening are visible in miniature. The per-cell stability judgment appears as the three unstable cells — places where the circuit cannot rest, where the secondary is commanded to move the moment the total state is entered; a clocked table would have sampled these same values politely at the next edge, but here they are live wires. The delay-memory appears as the $(0,1)$ column: two stable cells in one input column means the circuit can hold either 0 or 1 while $E = 1$ and $S = 0$, and nothing on the schematic stores that bit except the loop's own propagation. Compare 8.1's symmetric SR latch, where the memory column was $(S,R) = (0,0)$ and the $(1,1)$ column was the forbidden pair: our cell is that latch's set-dominant cousin, made safe by construction — the OR gate lets $S = 1$ win in every column, because when $S$ is high the excitation simply ignores the AND term. What the forbidden pair cost the symmetric latch, the dominance buys back.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Where the bit actually lives',
    text: "Ask of the $(0,1)$ column the examination question: with $S = 0$ and $E = 1$, which component stores the 1? None, and all of them. The AND gate re-supplies the excitation from the secondary, the loop's delay carries the secondary from the previous excitation, and the bit is the pair of them in flight — $Y$ becomes $y$, $y$ becomes $Y$. Cut the loop anywhere and the memory dies instantly; there is no flip-flop to fall back on. This is why step 1 insists on labelling the cut before anything else: the $Y$/$y$ pair is not notation, it is the storage element.",
  },
  {
    kind: 'para',
    text: "Step 6 closes the census with the output equations $z = f(\\text{inputs}, y)$. For the flagship we make the honest Moore choice: the stored bit is the message, so $z = y$, tapped where the loop delivers the secondary rather than at the raw excitation — after the loop's delay, the value that is actually being held. A Mealy variant would let the inputs into the output expression as well, and nothing in the six steps forbids it; but at async level the output story carries a warning the clocked chapters could defer. An output that depends directly on inputs must itself be free of hazards — 8.2's static-hazard census showed why — because there is no edge at which to sample it safely. The output map, the flow table it decorates, and that Mealy/Moore honesty are the business of the middle third of this lesson.",
  },
  {
    kind: 'equation',
    latex: 'z = y',
    note: "The flagship's output equation — the Moore reading: the stored bit itself, read from the secondary rail one loop-delay after the excitation produced it.",
  },
  {
    kind: 'para',
    text: "What the census buys us is a machine waiting to be run. The transition table now knows where the circuit rests and where it cannot, and the next question is the dynamic one: if we walk the inputs through a real sequence — set, drop the set, raise the enable, set through the gate, release — which cells does the circuit visit, and does it end where the table predicts? That five-leg walk is the subject of the next third of this lesson, and it turns this static ledger into a journey that ends in the enabled-hold column holding a 1 with no flip-flop in sight. Analysis before design, as the chapter's discipline demands: first read what a circuit is, then argue about what it ought to be.",
  },
]

// ==================== seat 83 — part-dld83-b.ts ====================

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
  { kind: 'para', text: "The census of Section 2 is a photograph: every cell of the set-dominant gated cell’s transition table exposed at once, the stable ones circled, $4 \\times 2 = 8$ total states on a single page. A photograph cannot tell you what the machine *does*. For that, you have to drive it. This section runs the census as a machine. We place the circuit in a stable cell, change exactly one input, let the secondary finish responding, then change the next input — and we watch where the walk goes. In five-year-old words: it is hopscotch for a circuit — one hop at a time, and you watch where the stone lands. The rules of the road are 8.1’s two fundamental-mode laws, and the walk is where they earn their keep. Only one input changes at a time. It changes only from rest. So every leg of the walk starts on a circled cell and asks one well-posed question. The starting point is the circuit’s natural home — the stable total state $y = 0$ under $(S,E) = (0,0)$. There the excitation reads $Y = 0 + 0 \\cdot 0 = 0 = y$ and nothing moves. From that rest the walk will run five legs, and by the end of the fifth it will have touched every cell the census photographed." },
  { kind: 'para', text: "Leg 1 pulses the set line with the gate closed. The inputs hop to $(S,E) = (1,0)$ while $y$ waits at 0, and the walk lands on a cell Section 2 did not circle: row $y = 0$, column $(1,0)$, excitation $Y = 1 + 0 \\cdot 0 = 1$. Since $Y \\ne y$ the cell is unstable — the loop cannot stay put. Within one loop delay $\\Delta t$, the secondary obeys the excitation: $y \\leftarrow 1$. The walk now rests at row $y = 1$ of the same column, where $Y = 1 + 0 \\cdot 1 = 1 = y$: stable, and leg 1 is complete. The lesson is already on the table. The set term $S$ walks straight into the OR gate without asking the enable — which is what *set-dominant* means. Leg 2 then drops $S$ back to $(S,E) = (0,0)$ with the bit supposedly aboard, and the arrival cell — row $y = 1$, column $(0,0)$ — reads $Y = 0 + 0 \\cdot 1 = 0 \\ne 1$: unstable again, so $y$ falls and the walk rests back at $y = 0$, exactly where it started. The pulse was forgotten. 8.1’s SR latch would have kept this bit — its $(0,0)$ column is stable at both rows — but this cell’s $(0,0)$ column is stable only at $y = 0$, because with $E = 0$ the feedback term $Ey$ is dead and there is nothing to hold with. In five-year-old words: the enable is the hand that holds the door shut — drop the hand and the door swings back. No hold without the enable." },
  { kind: 'para', text: "So the walk retries the experiment with the gate open. Leg 3 raises $E$ alone from the home cell: the inputs hop to $(0,1)$ at $y = 0$, and the arrival cell reads $Y = 0 + 1 \\cdot 0 = 0 = y$ — stable on arrival, zero motion, the enabled column simply holding the 0 it was given. Leg 4 now pulses $S$ with $E$ still high: the hop goes to $(1,1)$ at $y = 0$, the cell reads $Y = 1 + 1 \\cdot 0 = 1 \\ne 0$, the secondary rises, and the walk rests at row $y = 1$ of column $(1,1)$ — a set written through the open gate. Leg 5 drops $S$ back to $(0,1)$ with the bit aboard, and the arrival cell reads $Y = 0 + 1 \\cdot 1 = 1 = y$ — stable on arrival, zero motion again. The bit survives. Set leg 5 against leg 2 and the whole point of this circuit stands up. The same set pulse, delivered once with the gate closed and once with it open, died once and lived once. The only difference was the enable. Memory here is not a property of the set line; it is a property of the enabled column $(0,1)$ — this cell’s own memory column, the exact analog of the SR latch’s $(S,R) = (0,0)$. When 7.1’s registers hold a bit between loads, the element doing the holding is a column like this one; Section 6 will make that kinship exact." },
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
  { kind: 'para', text: "Bits are honest but mute. The census answers *where the circuit can rest*; it does not yet say *what a resting circuit means*, and step 5 of the six-step census exists to fix that — the step Section 1 quoted as “name the stable states and draw the flow table”. The fix is notation with intent. In five-year-old words: give every resting spot a nickname, then tell the trip using nicknames. Name the five circled cells: $a$ for $y = 0$ in column $(0,0)$, $b$ for $y = 0$ in $(0,1)$, $c$ for $y = 1$ in $(0,1)$, $d$ for $y = 1$ in $(1,0)$, $e$ for $y = 1$ in $(1,1)$ — secondary first, then the column the state is stable in. Then rebuild the table with states as rows: the *primitive flow table* carries one row per stable state, the input pair $(S,E)$ as its columns, and in each cell the state the circuit would settle at if it sat in this row’s state while the inputs moved to this column — with the entries where it settles marked, exactly as the circles marked them before. What changes is the reader’s posture, not the data. 6.2’s state table read “present state, present input, next state” on the clock’s rhythm. The flow table reads the same triple with the clock column deleted and stability decided per cell. Flow-table reading and stable-cell circling are repeat marks in the GATE examination’s Digital Logic section, and the primitive table is the form the examiner expects you to build first." },
  { kind: 'para', text: "Building the rows is mechanical once the rule is stated, so narrate one and let the figure carry the rest. Row $a$ sits at $y = 0$ and is stable in column $(0,0)$. Stay in column $(0,0)$ and the cell is $a$’s own — entry $a$, circled. Move to $(0,1)$ and the census holds $Y = 0$ at $y = 0$, so the circuit would rest in that column’s $y = 0$ stable cell — entry $b$. Move to $(1,0)$ and the cell reads $Y = 1$, so the circuit would climb to $y = 1$ and rest in that column’s stable cell — entry $d$; column $(1,1)$ gives $e$ the same way. Row $a$ reads $(a), b, d, e$, and the other four rows build identically. Now squint: five rows to describe a machine with one secondary variable smells of redundancy, and 6.3’s reduction lesson smells it too. At async level the test is *compatibility* — two rows merge when no column claims two different stable states. It is a gentler test than 6.3’s full equivalence. An unstable entry that points where its partner already rests costs nothing. A merged row is allowed to hold several stable states, one per column. Row $a$ and row $b$ agree everywhere — their circles sit in different columns, and every other entry matches — so they merge. Rows $c$, $d$ and $e$ agree pairwise the same way, so they merge into one class. But $a$ against $c$ fails the test: column $(0,1)$ cannot both “send me to $b$” and “rest at $c$”. Two classes survive the merge — $\\{a, b\\}$ and $\\{c, d, e\\}$ — and 6.3’s lesson has returned at the asynchronous level." },
  { kind: 'figure', caption: "From transition table to flow table. Left: the primitive flow table — one row per stable state, named $a$ through $e$, the gutter printing each state’s identity (secondary, then the input pair it is stable in); entries are next states, circled where stable. Middle: the compatibility brackets — $a$ agrees with $b$ in every column, and $c$, $d$, $e$ agree pairwise. Right: the merged two-row flow table — row $p$ carries $a$ and $b$ (it is the $y = 0$ row), row $q$ carries $c$, $d$, $e$ (the $y = 1$ row): the merge recovers the transition table’s own encoding.", svg: dld83FlowTableSvg() },
  { kind: 'para', text: "The merged table sits on the right of the figure, and its punchline deserves a slow reading. Call the two rows $p$, carrying $a$ and $b$, and $q$, carrying $c$, $d$ and $e$; entries keep their original letters, circled wherever the class rests. Now look at what each class is made of. Every state in $p$ — $a$ in column $(0,0)$, $b$ in $(0,1)$ — lives at secondary $y = 0$, and every state in $q$ lives at $y = 1$. The merge did not discover new states. It recovered the encoding: the two compatibility classes are exactly the two rows of the transition table, so the merged flow table *is* the transition table wearing letters — one secondary variable, two rows, no redundancy left. That is the analysis-direction echo of 8.2’s synthesis problem: 8.2 had to choose a race-free encoding for its stable states before wiring anything, and here the merge quietly reveals the encoding the circuit already owned. The walk translates without a single new fact: $a \\to d \\to a \\to b \\to e \\to c$ in primitive letters, $p \\to q \\to p \\to p \\to q \\to q$ in merged ones — the same five legs, now legible as a story about two named states." },
  { kind: 'para', text: "One census step remains, and it is the one practitioners skip at their peril: step 6, the output equations $z = f(\\text{inputs}, y)$. This cell’s whole purpose is to store a bit, so the natural map is the honest one — $z = y$, the stored bit itself — and that choice is Moore in exactly 6.2’s sense: the output is a function of the state alone, one output value per flow-table row, with $p$ printing 0 and $q$ printing 1. The Mealy temptation sits one gate earlier: tap the excitation itself, $z = Y = S + Ey$. At every stable cell the two reads agree — $Y = y$ is the definition of stability — but off stability the Mealy read *leads* the state, and in the asynchronous world that lead is expensive. An output here is not a display; it is a wire into whatever listens next, and whatever listens — another fundamental-mode circuit, a handshake line, the arbiter of a computer-architecture course — cannot tell a twitch from a transition. So the output map owes the same audit the excitation passed. And 8.2’s static-hazard census is that audit: the wire walk $1 \\to 0 \\to 1$ that 8.2 caught on $f = xy + x'z$ is exactly the disease an output map must be proven free of. This flagship passes cheaply — $S$ lives only in the first product term and $E$ only in the second, so no single input change can drop both terms at once — but cheap is not free, and the audit is not optional." },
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

// ==================== seat 83 — part-dld83-c.ts ====================

// CS RUN 31 · seat 8.3 Analysis of Fundamental-Mode Circuits · PART c
// Sections 5-7 + the quiz block (V-DLD83) + the exercises block.
// Builders assigned by the orchestrator: dld83WalkSvg(), dld83LatchSubsetSvg().


/* ------------------------------------------------------------------ */
/* Solution-figure builders (part-c registry names — must match)      */
/* ------------------------------------------------------------------ */

/**
 * The walk strip. The five pinned legs of the analysis walk of the
 * set-dominant cell Y = S + Ey′, one input move per leg: a moving leg
 * shows its unstable start value, the move arrow, and the ringed settle
 * value; a hold leg shows the ringed value with no move at all.
 */
export function dld83WalkSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const legs = [
    { tag: '(S,E) = (1,0)', from: 'y = 0', to: 'y = 1', hold: false, verdict: 'set — settles at 1' },
    { tag: '(S,E) = (0,0)', from: 'y = 1', to: 'y = 0', hold: false, verdict: 'no hold without E' },
    { tag: '(S,E) = (0,1)', from: 'y = 0', to: 'y = 0', hold: true, verdict: 'holds 0 (enabled)' },
    { tag: '(S,E) = (1,1)', from: 'y = 0', to: 'y = 1', hold: false, verdict: 'set through the gate' },
    { tag: '(S,E) = (0,1)', from: 'y = 1', to: 'y = 1', hold: true, verdict: 'holds 1 — memory' },
  ]
  let s = `<svg viewBox="0 0 780 250" ${font} role="img" aria-label="The five-leg walk of the set-dominant cell Y = S plus E y prime. Five panels, one per leg. Leg one: input S comma E equals one comma zero, y moves from 0 to 1, set. Leg two: S comma E equals zero comma zero, y falls from 1 to 0, no hold without E. Leg three: S comma E equals zero comma one, y holds 0. Leg four: S comma E equals one comma one, y moves from 0 to 1, set through the gate. Leg five: S comma E equals zero comma one, y holds 1, the enabled memory. Ringed values are stable cells where Y equals y.">`
  s += `<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">The five-leg walk of the set-dominant cell Y = S + Ey′</text>`
  legs.forEach((leg, i) => {
    const x0 = 12 + i * 156
    const cx = x0 + 66
    s += `<text x="${cx}" y="48" text-anchor="middle" font-size="11" font-weight="600" fill="${muted}">leg ${i + 1}</text>`
    s += `<rect x="${x0}" y="56" width="132" height="120" rx="8" fill="${accent}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`
    s += `<text x="${cx}" y="78" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${leg.tag}</text>`
    if (leg.hold) {
      s += `<ellipse cx="${cx}" cy="118" rx="20" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${cx}" y="122" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${leg.to}</text>`
      s += `<text x="${cx}" y="149" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>no move — Y = y</text>`
    } else {
      s += `<text x="${cx}" y="103" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>${leg.from}</text>`
      s += `<line x1="${cx}" y1="110" x2="${cx}" y2="125" stroke="${accent}" stroke-width="1.5"/>`
      s += `<path d="M ${cx} 132 L ${cx - 4.5} 124.5 L ${cx + 4.5} 124.5 Z" fill="${accent}"/>`
      s += `<ellipse cx="${cx}" cy="146" rx="20" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${cx}" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${leg.to}</text>`
    }
    s += `<text x="${cx}" y="168" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${leg.verdict}</text>`
    if (i < 4) {
      const gx = x0 + 132
      s += `<line x1="${gx + 3}" y1="116" x2="${gx + 14}" y2="116" stroke="${muted}" stroke-width="1.2"/>`
      s += `<path d="M ${gx + 21} 116 L ${gx + 14} 112.5 L ${gx + 14} 119.5 Z" fill="${muted}"/>`
    }
  })
  s += `<ellipse cx="56" cy="222" rx="13" ry="8.5" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
  s += `<text x="78" y="226" font-size="11" fill="${muted}">ringed = stable cell (Y = y)</text>`
  s += `<line x1="300" y1="212" x2="300" y2="224" stroke="${accent}" stroke-width="1.5"/>`
  s += `<path d="M 300 230 L 295.5 222.5 L 304.5 222.5 Z" fill="${accent}"/>`
  s += `<text x="316" y="226" font-size="11" fill="${muted}">the move: the secondary alone changes — the input holds still</text>`
  s += `</svg>`
  return s
}

/**
 * The latch-subset panel. Top: the gated D latch Y = DE + yE′ run
 * through the six steps — the 8-total-state census over the four input
 * columns, six cells ringed stable, the two unstable cells showing
 * their named moves. Bottom: the two uses — a latch alone is honest
 * temporary storage; a latch closed in a feedback loop with E held at
 * 1 is the 6.1 race-around, cured only by bounded windows.
 */
export function dld83LatchSubsetSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = `<svg viewBox="0 0 760 352" ${font} role="img" aria-label="The gated D latch Y = D E plus y E prime as a fundamental-mode census. A four-column by two-row table over input columns D comma E equals zero zero, zero one, one zero, one one, and secondary rows y equals zero and y equals one. The E equals zero columns hold on both rows; the E equals one columns write — six cells ringed stable, two unstable cells showing their moves. Below, two panels: a latch alone is honest temporary storage; a latch closed in a feedback loop with E held at one is the 6.1 race-around, cured by pulse-width discipline, master-slave, or edge triggering.">`
  s += `<text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">The gated D latch is a fundamental-mode circuit — Y = DE + yE′</text>`
  s += `<text x="182" y="46" text-anchor="end" font-size="11" fill="${muted}">columns (D, E)</text>`
  s += `<rect x="190" y="50" width="400" height="24" fill="${accent}" fill-opacity="0.06"/>`
  const colX = [240, 340, 440, 540]
  const heads = ['(0,0)', '(0,1)', '(1,0)', '(1,1)']
  heads.forEach((h, i) => {
    s += `<text x="${colX[i]}" y="66" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${h}</text>`
  })
  s += `<rect x="190" y="74" width="400" height="68" fill="none" stroke="${ink}" stroke-width="1.2"/>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${190 + i * 100}" y1="74" x2="${190 + i * 100}" y2="142" stroke="${ink}" stroke-width="1"/>`
  }
  s += `<line x1="190" y1="108" x2="590" y2="108" stroke="${ink}" stroke-width="1"/>`
  s += `<text x="182" y="95" text-anchor="end" font-size="12" fill="${ink}">y = 0</text>`
  s += `<text x="182" y="129" text-anchor="end" font-size="12" fill="${ink}">y = 1</text>`
  const stable0 = [true, true, true, false]
  const stable1 = [true, false, true, true]
  const val0 = ['0', '0', '0', '1']
  const val1 = ['1', '0', '1', '1']
  for (let c = 0; c < 4; c++) {
    if (stable0[c]) {
      s += `<ellipse cx="${colX[c]}" cy="91" rx="16" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${colX[c]}" y="95" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${val0[c]}</text>`
    } else {
      s += `<text x="${colX[c]}" y="95" text-anchor="middle" font-size="12.5" fill="${muted}" ${halo}>${val0[c]} ↓</text>`
    }
  }
  for (let c = 0; c < 4; c++) {
    if (stable1[c]) {
      s += `<ellipse cx="${colX[c]}" cy="125" rx="16" ry="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"/>`
      s += `<text x="${colX[c]}" y="129" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${val1[c]}</text>`
    } else {
      s += `<text x="${colX[c]}" y="129" text-anchor="middle" font-size="12.5" fill="${muted}" ${halo}>${val1[c]} ↑</text>`
    }
  }
  const verdicts = ['hold', 'write 0', 'hold', 'write 1']
  const vcol = [success, accent, success, accent]
  verdicts.forEach((v, i) => {
    s += `<text x="${colX[i]}" y="160" text-anchor="middle" font-size="11.5" font-weight="600" fill="${vcol[i]}">${v}</text>`
  })
  s += `<text x="380" y="178" text-anchor="middle" font-size="11" fill="${muted}">8 total states — 6 ringed stable (Y = y); the two unringed cells name their next secondary</text>`
  s += `<text x="380" y="193" text-anchor="middle" font-size="11" fill="${muted}">↓ moves to y = 1, ↑ moves to y = 0 · E = 1 writes D, E = 0 holds y</text>`
  // Panel A — the honest use
  s += `<rect x="16" y="206" width="352" height="128" rx="8" fill="${success}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="192" y="228" text-anchor="middle" font-size="12" font-weight="600" fill="${success}">The honest use — temporary storage</text>`
  s += `<line x1="96" y1="265" x2="180" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 186 265 L 178 261.5 L 178 268.5 Z" fill="${ink}"/>`
  s += `<text x="88" y="269" text-anchor="middle" font-size="11" fill="${ink}">D</text>`
  s += `<rect x="190" y="248" width="72" height="34" rx="4" fill="${success}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.2"/>`
  s += `<text x="226" y="269" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>latch</text>`
  s += `<line x1="262" y1="265" x2="286" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 292 265 L 284 261.5 L 284 268.5 Z" fill="${ink}"/>`
  s += `<text x="302" y="269" text-anchor="middle" font-size="11" fill="${ink}">Q</text>`
  s += `<line x1="226" y1="296" x2="226" y2="287" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 226 282 L 222.5 289 L 229.5 289 Z" fill="${ink}"/>`
  s += `<text x="240" y="300" text-anchor="middle" font-size="10.5" fill="${muted}">E</text>`
  s += `<text x="192" y="322" text-anchor="middle" font-size="10.5" fill="${muted}">E = 1: Q follows D · E = 0: Q holds — no loop</text>`
  // Panel B — the forbidden use
  s += `<rect x="392" y="206" width="352" height="128" rx="8" fill="${danger}" fill-opacity="0.06" stroke="${muted}" stroke-width="1"/>`
  s += `<text x="568" y="228" text-anchor="middle" font-size="12" font-weight="600" fill="${danger}">The forbidden use — a latch in a feedback path</text>`
  s += `<line x1="420" y1="265" x2="484" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 490 265 L 482 261.5 L 482 268.5 Z" fill="${ink}"/>`
  s += `<text x="411" y="269" text-anchor="middle" font-size="11" fill="${ink}">D</text>`
  s += `<circle cx="446" cy="265" r="2.6" fill="${danger}"/>`
  s += `<rect x="492" y="248" width="72" height="34" rx="4" fill="${danger}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.2"/>`
  s += `<text x="528" y="269" text-anchor="middle" font-size="11" font-weight="600" fill="${ink}" ${halo}>latch</text>`
  s += `<line x1="564" y1="265" x2="592" y2="265" stroke="${ink}" stroke-width="1.3"/>`
  s += `<text x="602" y="269" text-anchor="middle" font-size="11" fill="${ink}">Q</text>`
  s += `<path d="M 594 265 H 608 Q 614 265 614 258 V 244 Q 614 237 607 237 H 453 Q 446 237 446 244 V 254" fill="none" stroke="${danger}" stroke-width="1.5"/>`
  s += `<path d="M 446 260 L 442.5 252.5 L 449.5 252.5 Z" fill="${danger}"/>`
  s += `<line x1="528" y1="296" x2="528" y2="287" stroke="${ink}" stroke-width="1.3"/>`
  s += `<path d="M 528 282 L 524.5 289 L 531.5 289 Z" fill="${ink}"/>`
  s += `<text x="544" y="300" text-anchor="start" font-size="10.5" fill="${danger}">E held at 1 — the race-around</text>`
  s += `<text x="568" y="322" text-anchor="middle" font-size="10.5" fill="${muted}">6.1’s cures: pulse-width · master-slave · edge-trigger</text>`
  s += `</svg>`
  return s
}

/* ------------------------------------------------------------------ */
/* Blocks — sections 5, 6, 7, then the quiz and the exercises          */
/* ------------------------------------------------------------------ */

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The stability ledger — every cell owes a verdict' },

  {
    kind: 'para',
    text: 'A transition table is a static picture; a circuit is a motion. The **stability ledger** is the bridge between them: an accounting that extends the circled flow table of the previous section with a verdict for every cell of the census. The ledger’s first clause is pure bookkeeping: every unstable cell specifies **exactly one** next secondary. The excitation $Y$ is a single-valued function of the inputs and the present secondary — one cell, one computed value — so an unstable entry never offers a choice of destinations. It names one row, the machine moves there, and, if a stable state exists in that column, the walk ends on it. Move-and-settle is the ordinary fate of an unstable cell. Nothing in the arithmetic forces the settling half of that sentence to hold, and the exception is important enough to own a name of its own — but first, the bookkeeping.',
  },
  {
    kind: 'para',
    text: 'Enter the flagship’s ledger line by line. The census shape is 4 columns × 2 rows = 8 total states. The column $(S,E) = (0,0)$ computes $Y = 0$: the row $y = 0$ satisfies $Y = y$ and is circled, while the row $y = 1$ is unstable and names the next secondary $0$. The column $(0,1)$ computes $Y = y$: both rows circled — the enabled-hold column, memory while $E = 1$, the two cells that legs 3 and 5 of the analysis walk came to rest on. The columns $(1,0)$ and $(1,1)$ both compute $Y = 1$: each circles $y = 1$ and leaves its $y = 0$ cell unstable, naming $1$ — set dominates in both, with or without the enable. Five circled cells, three unstable cells, and every one of the three names its next secondary in a single syllable.',
  },
  {
    kind: 'table',
    caption:
      'The stability ledger of the set-dominant cell — $4 \\times 2 = 8$ total states: 5 circled, 3 unstable, and every unstable cell names exactly one next secondary.',
    head: ['Input column $(S,E)$', 'Secondary $y$', 'Excitation $Y$', 'Verdict', 'What the circuit does'],
    rows: [
      ['$(0,0)$', '$0$', '$0$', 'stable — circled', 'rests at $y = 0$'],
      ['$(0,0)$', '$1$', '$0$', 'unstable', 'names next secondary $0$ — moves and rests'],
      ['$(0,1)$', '$0$', '$0$', 'stable — circled', 'holds 0 (enabled memory)'],
      ['$(0,1)$', '$1$', '$1$', 'stable — circled', 'holds 1 (enabled memory)'],
      ['$(1,0)$', '$0$', '$1$', 'unstable', 'names next secondary $1$ — moves and rests (set)'],
      ['$(1,0)$', '$1$', '$1$', 'stable — circled', 'rests at $y = 1$'],
      ['$(1,1)$', '$0$', '$1$', 'unstable', 'names next secondary $1$ — moves and rests (set dominates)'],
      ['$(1,1)$', '$1$', '$1$', 'stable — circled', 'rests at $y = 1$'],
    ],
  },
  {
    kind: 'para',
    text: 'The ledger’s second reading is temporal: the **unstable-cell walk**. Fundamental mode’s promises — only one input changes at a time, and only from a stable cell, 8.1’s two laws — mean that once an input change has landed the machine somewhere unstable, the input vector is frozen: it is the walker’s ground. The total state moves by changing only its secondary half. The unstable entry names exactly one next secondary; the machine goes there, re-tests $Y = y$, and either rests on a ring or takes another step. The flagship’s three walks are each one cell long: $((1,0), y = 0)$ steps to $y = 1$ and rests; $((1,1), y = 0)$ steps to $y = 1$ and rests; $((0,0), y = 1)$ steps down to $y = 0$ and rests. With several secondaries a walk can cross several cells — 8.2’s races are precisely the walks in which the crossing order matters — but the discipline never changes: the state changes, the input does not, until stability.',
  },
  {
    kind: 'para',
    text: 'One question of the ledger is asked per column, not per cell: the **oscillation audit**. Does this input column contain at least one circled cell? If it does, every walk inside the column has a resting place, and the worst the column can do is make the machine move first. If it does not, the column is a trapdoor: every visit leaves immediately, because stability is the only exit and the column offers none — the machine is an **oscillator**. This is 8.1’s witness returning with its proof in hand: hold $Y = xy’$ at $x = 1$ and the excitation collapses to $Y = y’$, which fails the test $Y = y$ on both rows; the two cells of the column point at each other, $y^+ = \\lnot y$, and the secondary toggles once per gate delay — a full cycle every two — for as long as power holds. The flagship’s audit comes back clean: $(0,0)$ owns its ring at $y = 0$, $(0,1)$ owns two, $(1,0)$ and $(1,1)$ own theirs at $y = 1$ — no oscillation anywhere in the flagship, the pinned verdict.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. the oscillation audit on both pinned circuits',
    steps: [
      'Take the two circuits side by side: the flagship set-dominant cell $Y = S + Ey$, and 8.1’s witness $Y = xy’$ with the input held at $x = 1$.',
      "So, compute each column's excitation: the flagship's four columns read $Y = 0$, $Y = y$, $Y = 1$, $Y = 1$; the witness's held column reads $Y = y'$ — an inverter fed its own output.",
      'Now, test every cell: the flagship fails $Y = y$ on exactly three cells — $((0,0), y = 1)$, $((1,0), y = 0)$, $((1,1), y = 0)$ — and passes on five; the witness fails on both rows of its column.',
      'Check the column audit: each flagship column owns at least one circled cell, so every unstable walk in the machine has a resting place; the witness’s column owns none at all.',
      'Hence the two verdicts: the flagship is a memory — every walk settles and the ledger is clean; the witness is an oscillator — no walk can end, and the secondary sings at the gate-delay period.',
      'Hence the analyst’s rule of order: circle cell by cell, then audit column by column — the per-cell test finds the walks, and only the per-column test can find the machine that never stops walking.',
    ],
    answer:
      'Every column of the flagship owns a stable state — no oscillation; the witness’s held column owns none — oscillation at the gate-delay period. The audit is one question per column: does a circled cell exist?',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The stability ledger law',
    text: 'Every unstable cell specifies exactly one next secondary — the excitation is single-valued, so an unstable entry names one destination, never a choice. During the resulting walk the input vector holds still; only the secondary half of the total state moves, cell by cell, until a circled cell ends the walk. And the oscillation audit is column-wide: a column that owns at least one circled cell ends every walk that enters it; a column that owns none is an oscillator — every visit leaves immediately, and the machine rings at the gate-delay period. Cell by cell, then column by column: that is the whole ledger.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Stability ledger',
        def: 'The accounting that extends a circled transition table with a verdict for every total state: each cell is either stable (circled, $Y = y$) or unstable with exactly one named next secondary.',
      },
      {
        term: 'Unstable-cell walk',
        def: 'The motion that follows an input change onto an unstable cell: the input vector holds still while the secondary alone changes, cell by cell, until the machine reaches a circled cell.',
      },
      {
        term: 'Oscillation audit',
        def: 'The per-column stability question: a column owning at least one circled cell ends every walk in it; a column owning none makes the machine an oscillator, ringing at the gate-delay period.',
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The stable-cell test',
    latex: 'Y = y',
    note: 'A total-state cell — one input column, one secondary row — is stable exactly when the excitation the logic computes equals the secondary the loop already holds; step 4 circles these, and a column containing no such cell is an oscillator.',
  },

  { kind: 'heading', text: 'Latches are the honest async subset' },

  {
    kind: 'para',
    text: 'Section 8.1 took a census of what fundamental-mode circuits actually get built as, and every entry on the list was a latch: the SR latch $Y = S + R’y$ with its double-stable memory column at $(S,R) = (0,0)$, and the gated D latch $Y = DE + yE’$. That is not a coincidence of notation; it is the honest statement of the relationship: **every latch is a fundamental-mode circuit** — feedback, delay memory, excitation and secondary, stable cells and unstable cells, the whole apparatus of this lesson — which means the six steps were never an exotic procedure. They are latch analysis, generalized. Run them on the gated D latch and watch the datasheet fall out of the census: label the feedback path ($Y$ the excitation, $y = Q$ the secondary), write the excitation $Y = DE + yE’$, and lay out $2^2 \\times 2^1 = 8$ total states — 4 columns $(D,E)$ crossed with 2 rows $y$.',
  },
  {
    kind: 'table',
    caption:
      'The gated D latch census — $2^2 \\times 2^1 = 8$ total states, 6 circled, 2 unstable; $E = 1$ writes $D$, $E = 0$ holds $y$ (8.1’s census, the 7.1 mux law without a clock).',
    head: ['Input column $(D,E)$', 'Excitation $Y$', 'Circled cells', 'Column verdict'],
    rows: [
      ['$(0,0)$', '$Y = y$', 'both rows — $y = 0$ and $y = 1$', 'hold: the loop keeps its bit'],
      ['$(0,1)$', '$Y = 0$', '$y = 0$', 'write 0: the $y = 1$ cell moves to $y = 0$'],
      ['$(1,0)$', '$Y = y$', 'both rows — $y = 0$ and $y = 1$', 'hold: the loop keeps its bit'],
      ['$(1,1)$', '$Y = 1$', '$y = 1$', 'write 1: the $y = 0$ cell moves to $y = 1$'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the census the way the datasheet does. The $E = 0$ columns — $(0,0)$ and $(1,0)$ — compute $Y = y$ on both rows and circle both: whatever the loop holds, it keeps, and the data line $D$ is not even listened to. The $E = 1$ columns compute $Y = D$: $(0,1)$ circles $y = 0$ and leaves $((0,1), y = 1)$ unstable, naming $0$ — write 0; $(1,1)$ circles $y = 1$ and leaves $((1,1), y = 0)$ unstable, naming $1$ — write 1. Six circled cells of eight, two unstable cells that are both one-step walks, and an audit that comes back clean. The structure should look familiar, too: the enable selects between the data path and the feedback path, exactly the 2-to-1 selection of 7.1’s mux law — $Y = DE + yE’$ is a mux wearing an enable, the strongest hint that this chapter and chapter 7 are one subject wearing two clocks, or rather one clock and none.',
  },
  {
    kind: 'para',
    text: 'Now the engineering warning, which is 6.1’s returning with its serial number visible. A level-sensitive latch is **transparent** while its enable is asserted — $E = 1$ makes $Y = D$, so the output follows the input through the gate delays — and that transparency is exactly what makes the latch the right tool for **temporary storage**: a level that arrives on its own schedule, with no clock to time an edge to, is captured by simply opening the door and closing it. But close the same element inside a feedback path and the transparency becomes a disease: while $E = 1$ the loop sees its own output come back around and writes on it again — once per gate delay, for exactly as long as the enable stays up. That is the race-around condition of 6.1, which is 8.1’s oscillator with a designer’s fingerprints on it. Hence the standing rule, in two halves: latches for temporary storage; never a latch alone in a feedback path.',
  },
  {
    kind: 'para',
    text: 'When feedback is the point — when you are building the register bank of 7.1 — the constructions of chapter 6 stand between the latch and its disease. The **master-slave pair** is two latches operated in opposite phases: while the master is transparent the slave holds, and while the slave is transparent the master holds, so no instant exists at which a signal can race clean through the pair — the loop’s view of itself is always broken somewhere. **Edge triggering** shrinks the transparent window to the edge itself: one sampling decision per edge, and a feedback window bounded to a single instant, so the level that caused the race-around can never stay asserted long enough to be seen twice. And **pulse-width discipline** is the same cure taken by hand: keep the enable narrower than the loop’s propagation delay, so the echo returns after the door has closed. All three are synchronous constructions for asynchronous diseases, and every one of them is the same move — bound the feedback window. This is the full circle of chapter 6, closed: 6.1 diagnosed the race-around in clocked clothing, 8.1 met the same law undressed, and the master-slave and edge-triggered registers of 6.3’s assignment orbits are precisely the bounded-window machines that survive it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The full circle of chapter 6',
    text: '6.1 met the race-around as a clocked annoyance: a level-triggered element toggling repeatedly inside one over-wide pulse. 8.1 then met the same law undressed — $y^+ = \\lnot y$, an inverter chasing its tail, no clock anywhere. And the constructions that ended the disease were synchronous all along: pulse-width discipline bounds the window by hand, the master-slave pair guarantees the loop never sees itself while enabled to act, and edge triggering shrinks the window to a single instant per edge. Every cure is one move — bound the feedback window. Chapter 8’s contribution is to show the disease whole; chapter 6’s was to sell the cure. Read together they close: the clocked machines of chapter 7 are built out of the asynchronous elements of chapter 8, wrapped in the bounded windows of chapter 6.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Level-sensitive latch',
        def: 'A storage element transparent while its enable is asserted: with $E = 1$ the excitation is $Y = D$ (output follows input); with $E = 0$ it is $Y = y$ (hold). Right for temporary storage; never alone in a feedback path.',
      },
      {
        term: 'Master-slave pair',
        def: 'Two level-sensitive latches operated in opposite phases: while the master is transparent the slave holds, and vice versa, so no instant exists at which a signal can pass clean through — 6.1’s cure for the race-around.',
      },
      {
        term: 'Edge-triggered element',
        def: 'A storage element whose transparent window is shrunk to the clock edge itself — one sampling decision per edge; the feedback window is bounded to an instant, so the loop can never see its own consequences.',
      },
    ],
  },

  { kind: 'heading', text: 'Close — analysis before design' },

  {
    kind: 'para',
    text: 'The discipline this lesson leaves you with is **analysis before design**. The six steps take any circuit with feedback — anyone else’s netlist, your own draft, an exam paper’s mystery cell — and return a machine you can interrogate: where it rests, where it moves, what it writes, whether it sings. Design runs the other direction, from a flow table to a realization, and 8.2 has already itemized its dangers: critical races that demand race-free assignment, essential hazards that demand delay ordering, static hazards that demand consensus covers. Nobody meets those duties who cannot first run this checklist cold — the same relationship 4.1’s six-step combinational discipline bears to combinational design, reborn one level up with the clock deleted. The flow table is the deliverable, and the circles are the contract: an entry you have not tested against $Y = y$ is a promise you have not made.',
  },
  {
    kind: 'para',
    text: 'Three doors open off this lesson. **Chapter 9 — programmable logic**: you will describe behavior in an HDL and hand it to the synthesis flow, and the tool will map, fit, time and audit — hazards covered, races checked — in machine time; but the transition-table reading stays yours, because the tool’s timing report is this lesson’s ledger in another typewriter, and a designer who cannot read it cannot argue with the tool either. **Computer organization — the arbiter**: two requesters, one resource, and no clock to serialize them; the arbiter’s analysis is a flow table, its metastability is 8.1’s oscillator seen from the protocol side, and its request-acknowledge handshakes are fundamental mode promoted to a protocol. **The GATE lens**: transition-table reading and stable-cell circling are repeat marks in the Digital Logic section — the exam hands you a table and asks for circles, counts, walks or an oscillator verdict, and every one of those questions is one line of this lesson’s law.',
  },
  {
    kind: 'list',
    items: [
      'Circle where $Y = y$ — the whole of step 4 is this one test, applied cell by cell.',
      'Count before you read: $n$ inputs and $m$ secondaries give $2^n \\times 2^m$ total states — the flagship’s $4 \\times 2 = 8$, the two-secondary example’s $4 \\times 4 = 16$.',
      'Read an unstable cell as a command: exactly one named next secondary, then move-and-settle — provided the column owns a ring.',
      'Audit every column: no circled cell anywhere in a column means an oscillator — $y^+ = \\lnot y$ at the gate-delay period.',
      'Trust a latch alone, never a latch in a loop: transparency is storage in the open and the race-around in a feedback path; the master-slave pair and edge triggering are the bounded-window cures.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — the table is the question',
    text: 'The recurring pattern: a transition table is handed over, and the asks are always drawn from this lesson. Circle the stable cells — the test is $Y = y$, and the trap is a double-stable column (the flagship’s $(0,1)$ circles two; the SR latch’s $(0,0)$ circles two): circle both or lose the memory row. Count the total states — $2^n \\times 2^m$ before reading a single entry, because a table with the wrong count was mistranscribed. Say what an unstable cell does — it names exactly one next secondary and settles, since its column owns a ring; the option that says “oscillates” is the planted distractor, reserved for the column that owns none. And the latch questions are this same analysis in small letters: $E = 1$ writes $D$, $E = 0$ holds, and no latch alone in a feedback path — 6.1’s warning is a repeat mark too.',
  },

  /* ================================================================== */
  /* THE QUIZ — V-DLD83, key [1, 2, 4, 0, 3]                             */
  /* ================================================================== */
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The set-dominant cell $Y = S + Ey$ sits at the total state $(S,E) = (0,0)$ with $y = 1$. What does the stability ledger say happens?',
        options: [
          'The column has no stable cell, so the circuit oscillates at the gate-delay period.',
          'The cell is unstable and names exactly one next secondary, $y = 0$ — the machine moves there and rests, because the column owns a circled cell.',
          'The cell holds $y = 1$ — this is the enabled-hold column.',
          'The cell is unstable and names the next secondary $y = 1$, so the machine re-enters the same cell forever.',
          'Both $y = 0$ and $y = 1$ are stable in this column — the memory column.',
        ],
        answer: 1,
        explain:
          "Correct — at $(0,0)$ the excitation reads $Y = 0 + 0 \\cdot 1 = 0$, which fails the test $Y = y$ on the row $y = 1$: the cell is unstable, and because the excitation is single-valued it names exactly one next secondary, $0$. The input vector holds still (fundamental mode changes inputs only from stable cells), the secondary alone falls to $y = 0$, and the landing cell $((0,0), y = 0)$ satisfies $Y = y$ — circled, at rest: the move-and-settle rule. Option 0 is the oscillator's diagnosis, but this column owns a stable cell at $y = 0$ — oscillation needs a column with none, like 8.1's $Y = xy'$ held at $x = 1$. Option 2 names the wrong column: the enabled-hold is $(0,1)$, where $Y = y$ on both rows; without the enable there is no hold, which is exactly leg 2 of the walk. Option 3 has the arithmetic backwards — the excitation reads 0, not 1, so the named secondary is 0. Option 4 describes the double-stable columns — the SR latch's $(0,0)$ and this cell's $(0,1)$ — not this one.",
      },
      {
        q: 'The oscillation audit asks one question of every input column of a transition table. Which question, and what answer condemns the circuit?',
        options: [
          'Does any cell of the column change value while the input is held? — a changing cell means oscillation.',
          'Does the column contain an unstable cell? — any unstable cell anywhere condemns the machine.',
          'Does the column contain at least one stable cell ($Y = y$)? — a column with none is an oscillator: every visit leaves immediately.',
          'Does the output $z$ depend on the inputs in that column? — dependence means oscillation.',
          'Does the column hold exactly one stable cell? — two stable cells in one column mean the machine rings.',
        ],
        answer: 2,
        explain:
          "Correct — the audit is per-column, not per-cell: stability is defined cell by cell ($Y = y$), but oscillation is a column property, because the unstable-cell walk stays inside one column while the input vector is frozen. A column that owns at least one circled cell gives every walk a resting place; a column that owns none — 8.1's witness $Y = xy'$ held at $x = 1$, where $Y = y'$ fails the test on both rows — leaves every visit immediately, and the secondary toggles at the gate-delay period: $y^+ = \\lnot y$ with nowhere to stop. Option 1 confuses the diagnosis: unstable cells are normal — the flagship owns three and never oscillates, because each sits in a column that also owns a ring. Option 0 invents a dynamical test; the table is static algebra, and the verdict is read off the rings, not off watching values move. Option 3 drags the output into it — outputs are step 6, functions of the state; they neither cause nor signal oscillation. Option 4 has it exactly backwards: two stable cells in one column is memory, not ringing — the SR latch's $(0,0)$ column and the flagship's $(0,1)$ column each hold two.",
      },
      {
        q: "Apply the six steps to the gated D latch $Y = DE + yE'$. At the total state $(D,E) = (1,1)$ with $y = 0$, what is the verdict?",
        options: [
          'The cell holds — the hold columns keep $Y = y$.',
          'The column has no stable cell, so the latch oscillates.',
          'The input pair $(1,1)$ is forbidden, exactly as in the SR latch.',
          'The cell is unstable and names the next secondary $y = 0$, so the machine settles at 0.',
          'The cell is unstable and names the next secondary $y = 1$, so the machine moves and rests — a clean write of 1, and the D latch owns no forbidden input.',
        ],
        answer: 4,
        explain:
          "Correct — with $E = 1$ the excitation collapses to $Y = D \\cdot 1 + y \\cdot 0 = D = 1$, which fails $Y = y$ on the row $y = 0$: unstable, naming exactly one next secondary, $1$. The input pair holds still, the secondary rises to $y = 1$, and the landing cell $((1,1), y = 1)$ is circled — the write of 1, one gate delay wide. Option 0 misremembers which columns hold: the hold columns are the $E = 0$ pair, $(0,0)$ and $(1,0)$, where $Y = y$ on both rows; with $E = 1$ the latch writes. Option 1 is the oscillator's verdict, but this column owns its ring at $y = 1$ — the audit passes. Option 2 imports the SR latch's disease: the forbidden pair belongs to $Y = S + R'y$ read in the two-output cross-coupled model of 6.1; the D latch decodes that pair into one input, so every column is honest — the 8-row census circles 6 of 8 cells and leaves no forbidden input. Option 3 has the arithmetic backwards — the excitation reads 1, so the named secondary is 1.",
      },
      {
        q: 'Why is a level-sensitive latch used for temporary storage but never closed alone in a feedback path — and what are the standard cures when feedback is unavoidable?',
        options: [
          "While the enable is high the loop would re-write itself every gate delay — 6.1's race-around; the cures are pulse-width discipline, the master-slave pair, and edge triggering.",
          'Latches are too slow to serve inside any sequential structure, so faster elements replace them.',
          'A latch cannot hold a level once its enable falls, so feedback starves it.',
          'Feedback paths need the cross-coupled NOR form, and NAND-based latches cannot loop.',
          'The enable dissipates too much power in a loop, so the clock saves energy.',
        ],
        answer: 0,
        explain:
          "Correct — this is 6.1's warning returning at async level: a level-sensitive element is transparent while its enable is asserted, so a latch closed inside a feedback loop sees its own output come back around and writes on it again, once per gate delay, for exactly as long as the enable stays up — the race-around condition, which is 8.1's oscillator with a designer's fingerprints on it. Alone, with no loop, the same transparency is a virtue: the latch captures a level that arrives on its own schedule — honest temporary storage. When feedback is unavoidable, the cures are 6.1's three, and all are synchronous answers to an asynchronous disease: pulse-width discipline bounds the window by hand, the master-slave pair never lets both elements be transparent at once, and edge triggering shrinks the window to the edge itself. Option 1 inverts the record — the latch is the fastest storage element we own; it is excluded from loops for correctness, not speed. Option 2 states the opposite of the truth: the hold begins exactly when the enable falls, since $E = 0$ gives $Y = y$. Option 3 invents a family restriction — 2.4's census built the same functions in every family, and both cross-coupled forms loop perfectly well; that is precisely the problem. Option 4 reaches for power, a real clocking cost but not the reason loops are forbidden — the loop is forbidden because it cannot stop writing.",
      },
      {
        q: 'The unstable-cell walk: from the moment an input change lands the machine on an unstable cell, what moves and what holds still?',
        options: [
          'The input vector changes again at once, steering the machine toward a stable column.',
          'Both halves of the total state change together — the machine jumps directly to its resting cell.',
          'Nothing moves — an unstable cell is a resting cell with a pessimistic name.',
          'The secondary alone changes, cell by cell, while the input vector holds still — the machine walks within one column until it reaches a circled cell.',
          'The output $z$ moves first and the secondary follows it.',
        ],
        answer: 3,
        explain:
          "Correct — fundamental mode's second promise (8.1's two laws) is that inputs change only while the circuit is stable, so once a change has landed, the input vector is frozen until the machine rests: the walk is a walk of the secondary half alone. Each unstable cell's entry names exactly one next secondary, the machine moves there, re-tests $Y = y$, and stops at the first circled cell — the flagship's three unstable cells each walk exactly one cell to their rings. Option 0 breaks the contract: a second input change launched before stability departs from a state with no name, and the flow table has no arrow for it. Option 1 double-counts: the input half of the total state is the walker's fixed ground, not part of the walk — only the designer moves inputs. Option 2 misreads the definition: unstable means $Y \\ne y$ — the loop is actively commanded to move, and it obeys. Option 4 inverts the data flow: outputs are step 6, functions of the state, and never lead it.",
      },
    ],
  },

  /* ================================================================== */
  /* THE EXERCISES                                                       */
  /* ================================================================== */
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Walk the set-dominant cell $Y = S + Ey$ through the five pinned legs, starting at rest at $(S,E) = (0,0)$ with $y = 0$: (i) pulse the set input, $(S,E) = (1,0)$; (ii) drop back to $(0,0)$; (iii) raise the enable with $S = 0$; (iv) pulse $(S,E) = (1,1)$; (v) return to $(0,1)$. Give the settled value of $y$ after each leg and name the two legs that hold.",
            solution: [
              'Take the rest state: at $(S,E) = (0,0)$ with $y = 0$ the excitation is $Y = 0 + 0 \\cdot y = 0 = y$ — a circled cell, so the machine is at rest and fundamental mode permits the first input change.',
              'So, leg (i): the input moves to $(1,0)$ with $y = 0$; now $Y = 1 + 0 \\cdot y = 1 \\ne 0$, the cell is unstable and names the next secondary $1$; the secondary alone moves, and at $((1,0), y = 1)$, $Y = 1 = y$ — settled at 1 (set).',
              'Now, leg (ii): back to $(0,0)$ carrying $y = 1$: $Y = 0 + 0 \\cdot 1 = 0 \\ne 1$ — unstable again, the secondary falls to $0$, and the machine rests at $y = 0$: no hold without the enable.',
              'Check leg (iii): at $(0,1)$ with $y = 0$: $Y = 0 + 1 \\cdot 0 = 0 = y$ — circled on arrival; the machine holds 0 with no move at all (the enabled-hold column).',
              'Now, leg (iv): pulse $(1,1)$ with $y = 0$: $Y = 1 + y = 1 \\ne 0$ — unstable, the secondary rises to $1$, and $((1,1), y = 1)$ is circled — set through the gate.',
              'Hence leg (v): back to $(0,1)$ carrying $y = 1$: $Y = y = 1$ — circled again; the machine holds 1 in the same column that held 0 in leg (iii) — the enabled memory, and the hold legs are (iii) and (v).',
            ],
            answer:
              'The legs settle at $y = 1, 0, 0, 1, 1$; legs (i), (ii) and (iv) move, legs (iii) and (v) hold — both holds in the enabled-hold column $(0,1)$.',
            figures: [
              {
                caption:
                  'the walk strip — the five pinned legs, one input move per leg, with the resting value ringed stable at the end of each leg',
                svg: dld83WalkSvg(),
              },
            ],
          },
          {
            q: 'Build the full stability ledger of $Y = S + Ey$: enumerate the 8 total states, mark the circled cells, give each unstable cell’s named next secondary, and run the oscillation audit on the four columns.',
            solution: [
              'Take the census shape first: 2 inputs and 1 secondary give $2^2 \\times 2^1 = 8$ total states — 4 input columns $(S,E)$ crossed with 2 secondary rows $y$.',
              'So, write the excitation per column: $(0,0)$ gives $Y = 0$; $(0,1)$ gives $Y = y$; $(1,0)$ gives $Y = 1$; $(1,1)$ gives $Y = 1$.',
              'Now, circle the stable cells: $(0,0)$ circled at $y = 0$ only; $(0,1)$ circled at both $y = 0$ and $y = 1$; $(1,0)$ and $(1,1)$ circled at $y = 1$ only — five rings of eight cells.',
              'Check the unstable cells: $((0,0), y = 1)$ names the next secondary $0$; $((1,0), y = 0)$ names $1$; $((1,1), y = 0)$ names $1$ — each unstable cell names exactly one next secondary, so each is a move, not a mystery.',
              'Hence the audit: each of the four columns owns at least one circled cell — $(0,0)$ at $y = 0$, $(0,1)$ at both rows, $(1,0)$ and $(1,1)$ at $y = 1$ — so no walk can be trapped, and the flagship never oscillates.',
            ],
            answer:
              '8 total states — 5 circled: $((0,0),0)$, $((0,1),0)$, $((0,1),1)$, $((1,0),1)$, $((1,1),1)$; 3 unstable cells naming next secondaries $0$, $1$, $1$; every column owns a ring, so the audit is clean — no oscillation.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Run the same audit on 8.1's witness $Y = xy'$ with the input held at $x = 1$. Show the audit fails, state what the machine does instead of settling, and give the one-line reason no delay adjustment can save it.",
            solution: [
              'Take the held column: with $x = 1$ the excitation collapses to $Y = y’$ — the loop is an inverter fed its own output.',
              'So, test the row $y = 0$: $Y = 1 \\ne 0$ — unstable, naming the next secondary $1$.',
              'Now, test the row $y = 1$: $Y = 0 \\ne 1$ — unstable, naming the next secondary $0$.',
              'Check the audit: the column owns zero circled cells — no row satisfies $Y = y$ — so every walk leaves immediately: the total states $(1,0)$ and $(1,1)$ point at each other in a closed two-cell cycle.',
              'Hence the machine never settles: the secondary toggles once per gate delay, $y^+ = \\lnot y$, a full cycle every two delays — and no delay value can save it, because a slower loop only rings slower; the defect is structural, and only a changed excitation — one that keeps a $y$ term alive, as $Y = S + R’y$ does — can make agreement possible.',
            ],
            answer:
              'The $x = 1$ column has no stable cell — $Y = y’$ fails on both rows — so the machine oscillates at the gate-delay period; the cure is structural (a $y$-keeping excitation), never a delay value.',
          },
          {
            q: "Run the six-step analysis on the gated D latch $Y = DE + yE'$: give the census shape, circle the stable cells, name the two unstable cells and their next secondaries, and read off the column verdicts.",
            solution: [
              'Take the census shape: 2 inputs $(D,E)$ and 1 secondary give $2^2 \\times 2^1 = 8$ total states — 4 columns crossed with 2 rows.',
              "So, write the excitation per column: $E = 0$ gives $Y = y$ on both $(0,0)$ and $(1,0)$; $E = 1$ gives $Y = D$, so $(0,1)$ gives $Y = 0$ and $(1,1)$ gives $Y = 1$.",
              'Now, circle: $(0,0)$ and $(1,0)$ circle both rows ($Y = y$ — hold); $(0,1)$ circles $y = 0$; $(1,1)$ circles $y = 1$ — six rings of eight.',
              'Check the unstable cells: $((0,1), y = 1)$ names the next secondary $0$ (write 0); $((1,1), y = 0)$ names $1$ (write 1) — both sit in columns that own their rings, so both are moves, not oscillations.',
              'Hence the column verdicts: $E = 1$ writes $D$ — the transparent columns; $E = 0$ holds $y$ — the memory columns; the latch is the 7.1 mux law without a clock, and the audit is clean — every column owns a ring.',
            ],
            answer:
              '8 total states — 6 circled (both rows of $(0,0)$ and $(1,0)$, plus $((0,1),0)$ and $((1,1),1)$); 2 unstable cells naming $0$ and $1$; $E = 1$ writes $D$, $E = 0$ holds.',
            figures: [
              {
                caption:
                  'the latch-subset panel — the 8-total-state census with its 6 rings, and the two uses: honest storage alone, the 6.1 race-around in a loop',
                svg: dld83LatchSubsetSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "The ledger on a double-stable column. Run the stability audit on the SR latch $Y = S + R'y$ (8.1's census): give each column's stable cells and unstable cells' named next secondaries, state the audit verdict, and explain why the $(1,1)$ column's honesty depends on the model.",
            solution: [
              'Take the census shape: 2 inputs $(S,R)$ and 1 secondary give $2^2 \\times 2^1 = 8$ total states — 4 columns crossed with 2 rows.',
              "So, evaluate per column: $(0,0)$ gives $Y = y$ — circled on both rows, the memory column; $(1,0)$ gives $Y = 1$ — circled at $y = 1$, with $((1,0), y = 0)$ naming $1$ (set); $(0,1)$ gives $Y = 0$ — circled at $y = 0$, with $((0,1), y = 1)$ naming $0$ (clear).",
              'Now, the $(1,1)$ column: $Y = 1 + 0 \\cdot y = 1$ — circled at $y = 1$, with $((1,1), y = 0)$ naming $1$; every column owns a ring, so the audit is clean: the single-output idealization never oscillates.',
              'Check the model’s honesty: the cross-coupled pair of 6.1 keeps two outputs, and on the $(1,1)$ input both outputs are driven low — the pair is no longer complementary; the single-output census hides this by reporting only the feedback variable, which is why $(1,1)$ is called forbidden: not because it rings (it does not), but because the two-output machine it models has no consistent pair to settle into.',
              'Hence the ledger’s honest scope: the audit answers oscillation questions for the single-output model; forbidden-input questions belong to the two-output model — the analysis must say which model it is reading.',
            ],
            answer:
              'Columns: $(0,0)$ circled on both rows (memory); $(1,0)$ circled at $y = 1$; $(0,1)$ circled at $y = 0$; $(1,1)$ circled at $y = 1$ in the single-output idealization — the audit is clean, no oscillation; the $(1,1)$ pair is forbidden in the two-output cross-coupled model, where both outputs are driven low.',
          },
          {
            q: 'The full-circle question. A designer must store a level that arrives on its own schedule (no clock is available at the sensor), and later must build a clocked register bank from level-sensitive latches. Explain (a) why the latch is the right tool for the first job, (b) why the same latch may not be closed alone in a feedback path, and (c) how the master-slave and edge-trigger constructions let clocked registers use latches anyway — naming the async disease each construction cures.',
            solution: [
              'Take (a): the sensor’s level arrives on its own schedule, so nothing can time a sampling edge to it — but a level-sensitive latch needs no edge: while $E = 1$ the excitation is $Y = D$ (the latch follows the level), and when $E$ falls the excitation becomes $Y = y$ (the loop holds) — the six-step census of this lesson, read as a datasheet.',
              'So, (b): close that same element inside a feedback loop with the enable held high, and the loop re-writes itself once per gate delay — 6.1’s race-around, which is 8.1’s oscillator with a designer’s fingerprints on it; the audit’s diagnosis is the same at both scales: a loop whose excitation keeps answering its own consequences.',
              'Now, (c), the master-slave cure: two latches in opposite phases — while the master is transparent the slave holds, and while the slave is transparent the master holds; no instant exists at which a signal can race clean through, so the loop’s view of itself is always broken — the race-around is cured by construction.',
              'Check (c), the edge-trigger cure: shrink the transparent window to the edge itself, and the feedback window is bounded to one instant per edge — the level that caused 6.1’s disease can never stay asserted long enough to be seen twice.',
              'Check the pulse-width cure, for completeness: bound the window by hand — keep the enable narrower than the loop’s propagation delay, so the echo returns after the door has closed.',
              'Hence the full circle of chapter 6: the constructions that saved the clocked machines — master-slave, edge triggering — are the synchronous answers to the asynchronous diseases this chapter audits by hand; the register bank of 7.1 stands on latches precisely because the constructions guarantee no latch is ever transparent into a loop that can see itself.',
            ],
            answer:
              '(a) transparency plus hold is storage without an edge; (b) transparency in a loop is the race-around — the oscillator, man-made; (c) master-slave breaks the loop’s self-view by phases, edge triggering bounds it to the edge — 6.1’s cures are the sync answers to the async diseases.',
            figures: [
              {
                caption:
                  'the bottom panels — the honest use (a latch alone, temporary storage) against the forbidden use (a latch in a feedback loop, the 6.1 race-around), with the three cures listed',
                svg: dld83LatchSubsetSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 8.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson83: Lesson = {
  id: 'dld-analysis-fundamental-mode',
  number: '8.3',
  title: 'Analysis of Fundamental-Mode Circuits',
  concepts: ['the six-step analysis procedure: from labelled loops to the flow table', 'the flagship analysis: Y = S + Ey, the set-dominant gated cell', 'the stability census: the enabled-hold column with two stable states', 'the five-leg analysis walk read straight off the census', 'from transition table to flow table: naming states and merging rows', 'the output map and the Mealy/Moore honesty at async level', 'latches as the honest async subset: the sync cures for async diseases'],
  objectives: ['recite the six steps and map them to 6.2’s four instruments', 'build a transition table from an excitation equation and circle the stable cells', 'walk a census leg by leg and read each settlement', 'merge equivalent rows into a named flow table', 'audit a flow table for oscillation columns', 'explain why level-sensitive latches never belong in feedback paths'],
  prerequisites: ['dld-designing-without-the-clock', 'dld-races-essential-hazards', 'dld-analysis-sequential-circuits'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-async-census'],
  blocks: [...blocks83a, ...blocks83b, ...blocks83c],
}

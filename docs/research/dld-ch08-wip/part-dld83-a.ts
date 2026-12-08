import type { Block } from '../../../src/data/library/types'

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
